'use client'
import { useEffect, useRef } from 'react'

/** Luz quente que segue o ponteiro (ou o dedo) sobre a página de links. Só CSS vars, uma vez por quadro: sem re-render.
 *  Movimento reduzido: a luz fica parada no lugar padrão. */
export function Lanterna() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current?.parentElement
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, x = 0, y = 0
    const mover = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const r = el.getBoundingClientRect()
        el.style.setProperty('--lx', `${((x - r.left) / r.width) * 100}%`)
        el.style.setProperty('--ly', `${((y - r.top) / r.height) * 100}%`)
      })
    }
    el.addEventListener('pointermove', mover, { passive: true })
    return () => { el.removeEventListener('pointermove', mover); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} className="lanterna" aria-hidden />
}
