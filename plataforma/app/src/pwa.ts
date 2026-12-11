// PWA: registra o service worker (public/sw.js), guarda o pedido de instalação do navegador e avisa versão nova.
import { useSyncExternalStore } from 'react'

type PedidoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

type Estado = { pedido: PedidoInstalar | null; instalado: boolean; nova: ServiceWorker | null; online: boolean }
let estado: Estado = {
  pedido: null,
  instalado: typeof window !== 'undefined' && (matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: window-controls-overlay)').matches),
  nova: null,
  online: typeof navigator === 'undefined' ? true : navigator.onLine,
}
const ouvintes = new Set<() => void>()
const mudar = (m: Partial<Estado>) => { estado = { ...estado, ...m }; ouvintes.forEach((f) => f()) }

export function iniciarPWA() {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); mudar({ pedido: e as PedidoInstalar }) })
  addEventListener('appinstalled', () => mudar({ pedido: null, instalado: true }))
  addEventListener('online', () => mudar({ online: true }))
  addEventListener('offline', () => mudar({ online: false }))
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return
  navigator.serviceWorker.register('/sw.js').then((reg) => {
    const ver = (w: ServiceWorker | null) => {
      if (!w) return
      const pronto = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) mudar({ nova: w }) }
      pronto()
      w.addEventListener('statechange', pronto)
    }
    ver(reg.waiting)
    reg.addEventListener('updatefound', () => ver(reg.installing))
    setInterval(() => reg.update().catch(() => undefined), 30 * 60_000)   // programa aberto o dia todo: procura versão nova a cada 30 min
  }).catch(() => undefined)
  let recarregou = false
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!recarregou) { recarregou = true; location.reload() } })
}

export function usePWA() {
  const e = useSyncExternalStore((f) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }, () => estado)
  return {
    ...e,
    podeInstalar: !!e.pedido && !e.instalado,
    instalar: async () => {
      if (!e.pedido) return false
      await e.pedido.prompt()
      const { outcome } = await e.pedido.userChoice
      mudar({ pedido: null, instalado: outcome === 'accepted' || estado.instalado })
      return outcome === 'accepted'
    },
    atualizar: () => e.nova?.postMessage('atualizar'),
  }
}
