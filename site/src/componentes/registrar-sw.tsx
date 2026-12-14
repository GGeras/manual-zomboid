'use client'
// Liga o service worker (public/sw.js) só no site publicado: no `npm run dev` ele atrapalharia o recarregamento.
import { useEffect } from 'react'

export function RegistrarSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return
    const ligar = () => navigator.serviceWorker.register('/sw.js').catch(() => {})
    if (document.readyState === 'complete') ligar(); else window.addEventListener('load', ligar, { once: true })
  }, [])
  return null
}
