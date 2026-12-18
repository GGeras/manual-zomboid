'use client'
// Seções da página em abas presas embaixo do cabeçalho (guia, perfil). A aba do trecho na tela fica acesa e rola para a
// vista; tocar leva à seção descontando o cabeçalho e o próprio trilho. Seção que não está na página (componente que
// ainda não carregou ou não aparece para quem está vendo) não vira aba.
import { useEffect, useRef, useState } from 'react'
import { cx } from '@/lib/util'

export type Secao = { id: string; texto: string }

export function TrilhoSecoes({ secoes, rotulo, className, largura = 'max-w-3xl' }: { secoes: Secao[]; rotulo: string; className?: string; largura?: string }) {
  const nav = useRef<HTMLElement>(null)
  const trilho = useRef<HTMLDivElement>(null)
  const [atual, setAtual] = useState<string | null>(null)
  const [presentes, setPresentes] = useState<string[]>(() => secoes.map((s) => s.id))

  useEffect(() => {
    let pedido = 0
    const ver = () => {
      pedido = 0
      const alvos = secoes.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
      const ids = alvos.map((h) => h.id)
      setPresentes((p) => (p.join() === ids.join() ? p : ids))
      const limite = innerHeight * 0.35
      let id: string | null = null
      for (const h of alvos) if (h.getBoundingClientRect().top < limite) id = h.id
      setAtual(id)
    }
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(ver) }
    ver()
    // seções de componentes do cliente aparecem depois: confere de novo quando a página muda
    const obs = new MutationObserver(pedir)
    obs.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true })
    addEventListener('scroll', pedir, { passive: true })
    addEventListener('resize', pedir)
    return () => { obs.disconnect(); removeEventListener('scroll', pedir); removeEventListener('resize', pedir); cancelAnimationFrame(pedido) }
  }, [secoes])

  useEffect(() => {
    if (!trilho.current) return
    if (!atual) { trilho.current.scrollTo({ left: 0, behavior: 'smooth' }); return }
    const aba = trilho.current.querySelector<HTMLElement>(`[data-secao="${atual}"]`)
    if (aba) trilho.current.scrollTo({ left: aba.offsetLeft - 12, behavior: 'smooth' })
  }, [atual])

  function ir(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const alvo = document.getElementById(id)
    if (!alvo || !nav.current) return
    e.preventDefault()
    const topo = nav.current.getBoundingClientRect().bottom + 12
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollTo({ top: scrollY + alvo.getBoundingClientRect().top - topo, behavior: reduz ? 'auto' : 'smooth' })
    history.replaceState(null, '', `#${id}`)
    if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1')
    alvo.focus({ preventScroll: true })
  }

  const visiveis = secoes.filter((s) => presentes.includes(s.id))
  if (visiveis.length < 2) return null
  return (
    <nav ref={nav} aria-label={rotulo} className={cx('sticky top-[calc(var(--cabecalho)+env(safe-area-inset-top))] z-30 border-b border-white/[.06] bg-[#0e0e10]/92 backdrop-blur-md', className)}>
      <div ref={trilho} className={cx('trilho mx-auto flex gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6', largura)}>
        {visiveis.map((s) => (
          <a key={s.id} href={`#${s.id}`} data-secao={s.id} onClick={(e) => ir(e, s.id)} aria-current={atual === s.id ? 'location' : undefined}
            className={cx('inline-flex min-h-9 shrink-0 items-center rounded-full border px-3.5 text-[.8rem] font-semibold transition-colors active:scale-95',
              atual === s.id ? 'border-osso bg-osso text-noite' : 'border-white/10 text-osso-2 hover:border-white/25 hover:text-osso')}>
            {s.texto}
          </a>
        ))}
      </div>
    </nav>
  )
}
