'use client'
// Teclado do celular aberto: marca <html data-teclado> (a barra de baixo some, como num app) e passa o tamanho da área visível
// (--vv-h e --vv-top) para quem precisa caber acima do teclado (o chat). Conta só campo de texto e tela de toque.
import { useEffect } from 'react'

const TEXTO = 'textarea, [contenteditable="true"], input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit]):not([type=file]):not([type=color])'

export function Teclado() {
  useEffect(() => {
    const html = document.documentElement
    const vv = window.visualViewport
    const toque = matchMedia('(pointer: coarse)')
    const medir = () => {
      html.style.setProperty('--vv-h', `${vv ? vv.height : innerHeight}px`)
      html.style.setProperty('--vv-top', `${vv ? vv.offsetTop : 0}px`)
    }
    const entrou = (e: FocusEvent) => { if (toque.matches && (e.target as Element)?.matches?.(TEXTO)) { html.dataset.teclado = ''; medir() } }
    // o foco pode ir de um campo a outro: espera um instante antes de tirar a marca
    const saiu = () => setTimeout(() => { if (!document.activeElement?.matches?.(TEXTO)) delete html.dataset.teclado }, 60)
    medir()
    document.addEventListener('focusin', entrou)
    document.addEventListener('focusout', saiu)
    vv?.addEventListener('resize', medir)
    vv?.addEventListener('scroll', medir)
    return () => {
      document.removeEventListener('focusin', entrou); document.removeEventListener('focusout', saiu)
      vv?.removeEventListener('resize', medir); vv?.removeEventListener('scroll', medir)
    }
  }, [])
  return null
}
