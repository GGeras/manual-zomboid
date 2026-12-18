'use client'
// Trilho de categorias no celular: ao abrir uma categoria do fim da lista (Mapa, Off-topic…), o chip ativo ficava
// fora da tela. Ao montar, rola só o trilho (não a página) até deixar o chip ativo à vista.
import { useEffect } from 'react'

export function RolarAtivo({ trilho }: { trilho: string }) {
  useEffect(() => {
    const ul = document.getElementById(trilho)
    const ativo = ul?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!ul || !ativo || ul.scrollWidth <= ul.clientWidth) return
    const a = ativo.getBoundingClientRect(), u = ul.getBoundingClientRect()
    const alvo = ul.scrollLeft + a.left - u.left - (ul.clientWidth - a.width) / 2
    ul.scrollTo({ left: Math.max(0, alvo), behavior: 'instant' })
  }, [trilho])
  return null
}
