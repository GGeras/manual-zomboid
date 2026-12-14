// Service worker do Manual Zomboid: só o básico para o app instalável funcionar sem internet.
// - páginas: rede primeiro; sem rede, a cópia guardada ou /offline;
// - arquivos estáticos do site (/_next/static, /jogo): cache primeiro (têm nome com versão ou não mudam);
// - nada de Supabase, API ou outro domínio (dados sempre frescos, login nunca em cache).
const VERSAO = 'mz-v1'
const OFFLINE = '/offline'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.add(OFFLINE)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET') return
  const url = new URL(r.url)
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r).then((resp) => {
        if (resp.ok) { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(r, copia)) }
        return resp
      }).catch(() => caches.match(r).then((x) => x || caches.match(OFFLINE))),
    )
    return
  }
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/jogo/') || url.pathname.startsWith('/icone-')) {
    e.respondWith(caches.match(r).then((x) => x || fetch(r).then((resp) => {
      if (resp.ok) { const copia = resp.clone(); caches.open(VERSAO).then((c) => c.put(r, copia)) }
      return resp
    })))
  }
})
