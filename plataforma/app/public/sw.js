// Service worker da Central (PWA). Abre como programa e sem rede mostra a última versão da casca.
// Dados (Supabase) nunca passam pelo cache: sempre da rede, com o login de sempre.
// Caches mz-* são da memória local da tela (src/memoria.ts: prévias, modelos e últimas respostas): o worker não mexe neles.
const CASCA = 'central-casca-v1'
const ARQUIVOS = 'central-arquivos-v1'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CASCA).then((c) => c.addAll(['/', '/manifest.webmanifest', '/favicon.svg', '/icone-192.png'])))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CASCA && k !== ARQUIVOS && !k.startsWith('mz-')).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})

// a tela pede para trocar de versão (botão "Atualizar" na barra de status)
self.addEventListener('message', (e) => { if (e.data === 'atualizar') self.skipWaiting() })

self.addEventListener('fetch', (e) => {
  const r = e.request
  const url = new URL(r.url)
  if (r.method !== 'GET' || url.origin !== self.location.origin) return
  // navegação (SPA): rede primeiro; sem rede, a casca guardada
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((res) => {
      const copia = res.clone()
      caches.open(CASCA).then((c) => c.put('/', copia))
      return res
    }).catch(() => caches.match('/')))
    return
  }
  // arquivos com hash no nome (/assets/*) não mudam: cache primeiro
  if (url.pathname.startsWith('/assets/')) {
    e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(ARQUIVOS).then((c) => c.put(r, copia)) }
      return res
    })))
  }
})
