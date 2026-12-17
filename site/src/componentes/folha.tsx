'use client'
// Folha de ações: no celular sobe de baixo (com alça; arrastar para baixo fecha), no computador é um painel no centro.
// Vai para o <body> (portal): nada de rolagem, transform ou backdrop-filter do pai a corta. Foco preso, Esc e toque fora fecham,
// a rolagem da página fica travada e o foco volta para onde estava. Uma folha pode abrir outra (Denunciar dentro das ações).
import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '@/lib/util'

let abertas = 0 // folhas abertas ao mesmo tempo: só destrava a rolagem quando a última fecha

const FOCAVEIS = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Folha({ aberto, fechar, titulo, tituloVisivel = true, children, className }: {
  aberto: boolean; fechar: () => void; titulo: string; tituloVisivel?: boolean; children: React.ReactNode; className?: string
}) {
  const painel = useRef<HTMLDivElement>(null)
  const id = useId()
  const [arrasto, setArrasto] = useState(0)
  const inicio = useRef<number | null>(null)
  const abriuEm = useRef(0) // toque fantasma: o clique que abriu a folha não pode cair no fundo e fechá-la

  useEffect(() => {
    if (!aberto) return
    const antes = document.activeElement as HTMLElement | null
    abriuEm.current = performance.now()
    abertas++
    document.documentElement.style.overflow = 'hidden'
    const p = painel.current
    // foca o primeiro item, sem rolar a página por baixo
    requestAnimationFrame(() => (p?.querySelector<HTMLElement>('[data-foco]') ?? p)?.focus({ preventScroll: true }))
    return () => {
      abertas--
      if (!abertas) document.documentElement.style.overflow = ''
      antes?.focus?.({ preventScroll: true })
    }
  }, [aberto])

  if (!aberto || typeof document === 'undefined') return null

  function tecla(e: React.KeyboardEvent) {
    if (e.key === 'Escape') { e.stopPropagation(); fechar(); return }
    if (e.key !== 'Tab' || !painel.current) return
    const l = [...painel.current.querySelectorAll<HTMLElement>(FOCAVEIS)].filter((x) => x.offsetParent !== null)
    if (!l.length) return
    const a = l[0], z = l[l.length - 1]
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
  }
  // alça: arrastar para baixo fecha (mais de 90 px)
  const descer = (e: React.PointerEvent) => { inicio.current = e.clientY; (e.target as HTMLElement).setPointerCapture(e.pointerId) }
  const mover = (e: React.PointerEvent) => { if (inicio.current != null) setArrasto(Math.max(0, e.clientY - inicio.current)) }
  const soltar = () => { if (inicio.current == null) return; inicio.current = null; if (arrasto > 90) fechar(); setArrasto(0) }

  return createPortal(
    <div className="folha-fundo" onKeyDown={tecla} onClick={(e) => { if (e.target === e.currentTarget && performance.now() - abriuEm.current > 400) fechar() }}>
      <div ref={painel} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}
        style={arrasto ? { transform: `translateY(${arrasto}px)`, transition: 'none' } : undefined}
        className={cx('folha', className)}>
        <div className="folha-alca md:hidden" onPointerDown={descer} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar} aria-hidden><i /></div>
        <h2 id={id} className={tituloVisivel ? 'px-5 pb-2 pt-1 text-sm font-bold text-apagado md:pt-5' : 'sr-only'}>{titulo}</h2>
        {children}
      </div>
    </div>,
    document.body,
  )
}

/** linha de uma folha: ícone + texto, alvo de toque de 52 px */
export const classeLinha = 'flex min-h-[3.25rem] w-full items-center gap-3.5 rounded-xl px-4 text-left text-[.95rem] font-semibold text-osso hover:bg-white/[.05] focus-visible:bg-white/[.07] active:bg-white/[.08]'
