'use client'
// Leitura do guia com cara de app: barra de progresso fina embaixo do cabeçalho e as seções do guia em abas presas no
// topo (a do trecho que está na tela fica acesa e rola para a vista). Tocar numa aba leva à seção.
import { useEffect, useRef } from 'react'
import { TrilhoSecoes } from './trilho-secoes'

export function LeituraGuia({ secoes }: { secoes: { id: string; texto: string }[] }) {
  const barra = useRef<HTMLSpanElement>(null)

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

  return (
    <>
      <span aria-hidden className="fixed inset-x-0 top-[calc(var(--cabecalho)+env(safe-area-inset-top))] z-40 h-[3px] bg-transparent">
        <span ref={barra} className="block h-full origin-left bg-sangue" style={{ transform: 'scaleX(0)' }} />
      </span>
      <TrilhoSecoes secoes={secoes} rotulo="Seções do guia" className="mt-6" />
    </>
  )
}
