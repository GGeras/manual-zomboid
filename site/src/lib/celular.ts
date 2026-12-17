'use client'
// Tela de celular (abaixo de md, 768 px): os menus viram folhas que sobem de baixo, como num app.
import { useSyncExternalStore } from 'react'

const CONSULTA = '(max-width: 767px)'
const assinar = (f: () => void) => {
  const m = matchMedia(CONSULTA)
  m.addEventListener('change', f)
  return () => m.removeEventListener('change', f)
}
export const useCelular = () => useSyncExternalStore(assinar, () => matchMedia(CONSULTA).matches, () => false)
