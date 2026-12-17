'use client'
// Leitura do guia com cara de app: barra de progresso fina embaixo do cabeçalho e as seções do guia em abas presas no
// topo (a do trecho que está na tela fica acesa e rola para a vista). Tocar numa aba leva à seção.
import { useEffect, useRef, useState } from 'react'
import { cx } from '@/lib/util'

export function LeituraGuia({ secoes }: { secoes: { id: string; texto: string }[] }) {
  const barra = useRef<HTMLSpanElement>(null)
  const trilho = useRef<HTMLDivElement>(null)
  const [atual, setAtual] = useState<string | null>(null)

  // progresso: quanto do artigo já passou (sem re-render; mexe só na largura)
  useEffect(() => {
    const artigo = barra.current?.closest('article')
    if (!artigo) return
    let pedido = 0
    const medir = () => {
      pedido = 0
      const r = artigo.getBoundingClientRect()
      const total = r.height - innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1
      if (barra.current) barra.current.style.transform = `scaleX(${p})`
    }
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(medir) }
    medir()
    addEventListener('scroll', pedir, { passive: true })
    addEventListener('resize', pedir)
    return () => { removeEventListener('scroll', pedir); removeEventListener('resize', pedir); cancelAnimationFrame(pedido) }
  }, [])

  // seção na tela: a última cujo título já passou do topo
  useEffect(() => {
    if (secoes.length < 2) return
    const titulos = secoes.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    let pedido = 0
    const ver = () => {
      pedido = 0
      const limite = innerHeight * 0.35
      let id: string | null = null
      for (const h of titulos) if (h.getBoundingClientRect().top < limite) id = h.id
      setAtual(id)
    }
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(ver) }
    ver()
    addEventListener('scroll', pedir, { passive: true })
    return () => { removeEventListener('scroll', pedir); cancelAnimationFrame(pedido) }
  }, [secoes])

  // a aba acesa rola para dentro do trilho
  useEffect(() => {
    if (!trilho.current) return
    if (!atual) { trilho.current.scrollTo({ left: 0, behavior: 'smooth' }); return }
    const aba = trilho.current.querySelector<HTMLElement>(`[data-secao="${atual}"]`)
    if (aba) trilho.current.scrollTo({ left: aba.offsetLeft - 12, behavior: 'smooth' })
  }, [atual])

  return (
    <>
      <span aria-hidden className="fixed inset-x-0 top-[calc(var(--cabecalho)+env(safe-area-inset-top))] z-40 h-[3px] bg-transparent">
        <span ref={barra} className="block h-full origin-left bg-sangue" style={{ transform: 'scaleX(0)' }} />
      </span>
      {secoes.length >= 2 && (
        <nav aria-label="Seções do guia" className="sticky top-[calc(var(--cabecalho)+env(safe-area-inset-top))] z-30 mt-6 border-b border-white/[.06] bg-[#0e0e10]/92 backdrop-blur-md">
          <div ref={trilho} className="trilho mx-auto flex max-w-3xl gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6">
            {secoes.map((s) => (
              <a key={s.id} href={`#${s.id}`} data-secao={s.id} aria-current={atual === s.id ? 'location' : undefined}
                className={cx('inline-flex min-h-9 shrink-0 items-center rounded-full border px-3.5 text-[.8rem] font-semibold transition-colors active:scale-95',
                  atual === s.id ? 'border-osso bg-osso text-noite' : 'border-white/10 text-osso-2 hover:border-white/25 hover:text-osso')}>
                {s.texto}
              </a>
            ))}
          </div>
        </nav>
      )}
    </>
  )
}
