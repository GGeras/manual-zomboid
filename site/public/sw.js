// Service worker do Manual Zomboid: só o básico para o app instalável funcionar sem internet.
// - páginas: rede primeiro; sem rede, a cópia guardada ou /offline (no máximo PAGINAS_MAX páginas guardadas);
// - /_next/static: cache primeiro (o nome do arquivo muda a cada versão);
// - /jogo e ícones: a cópia guardada na hora e atualiza por trás (o arquivo pode mudar sem mudar de nome);
// - nada de Supabase, API ou outro domínio (dados sempre frescos, login nunca em cache).
const VERSAO = 'mz-v2'
const OFFLINE = '/offline'
const PAGINAS = VERSAO + '-paginas'
const PAGINAS_MAX = 30

self.addEventListener('install', (e) => {
  // /offline é obrigatória; a página inicial entra se der (falhar não impede a instalação)
  e.waitUntil(caches.open(VERSAO).then((c) => c.add(OFFLINE).then(() => c.add('/').catch(() => {}))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO && k !== PAGINAS).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})

/** chave da página sem os parâmetros de rastreio (?origem=app etc.): a mesma página não vira várias cópias */
function chavePagina(url) {
  const u = new URL(url)
  u.searchParams.delete('origem')
  for (const k of [...u.searchParams.keys()]) if (k.startsWith('utm_')) u.searchParams.delete(k)
  u.hash = ''
  return u.toString()
}
/** guarda a página e apaga as mais antigas além do limite */
async function guardarPagina(chave, resp) {
  const c = await caches.open(PAGINAS)
  await c.put(chave, resp)
  const ks = await c.keys()
  await Promise.all(ks.slice(0, Math.max(0, ks.length - PAGINAS_MAX)).map((k) => c.delete(k)))
}

self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET') return
  const url = new URL(r.url)
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return

  if (r.mode === 'navigate') {
    const chave = chavePagina(r.url)
    e.respondWith(
      fetch(r).then((resp) => {
        if (resp.ok && resp.type === 'basic') e.waitUntil(guardarPagina(chave, resp.clone()))
        return resp
      }).catch(() => caches.match(chave).then((x) => x || caches.match(OFFLINE))),
    )
    return
  }

  if (url.pathname.startsWith('/_next/static/')) {
    e.respondWith(caches.match(r).then((x) => x || fetch(r).then((resp) => {
      if (resp.ok) { const copia = resp.clone(); e.waitUntil(caches.open(VERSAO).then((c) => c.put(r, copia))) }
      return resp
    })))
    return
  }

  if (url.pathname.startsWith('/jogo/') || url.pathname.startsWith('/icone-')) {
    e.respondWith(caches.open(VERSAO).then((c) => c.match(r).then((guardada) => {
      const rede = fetch(r).then((resp) => {
        if (resp.ok) { const copia = resp.clone(); e.waitUntil(c.put(r, copia)) }
        return resp
      })
      if (guardada) { e.waitUntil(rede.catch(() => {})); return guardada }
      return rede
    })))
  }
})
