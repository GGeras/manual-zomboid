import { useSyncExternalStore } from 'react'

// Espaços de trabalho da Central: jogo + formato. Dicas = câmera de cima, como no jogo; Cinema = 3D (curtas, teasers).
// O espaço filtra o trilho, os episódios e as regras. Catálogo, mapas e Sandbox são a biblioteca comum do Zomboid.

export type EspacoId = 'dicas' | 'cinema' | 'minecraft'
export type Escopo = 'geral' | 'zomboid' | 'dicas' | 'cinema' | 'minecraft'

export const ESPACOS: { id: EspacoId; jogo: 'Zomboid' | 'Minecraft'; nome: string; curto: string; camera: string; cor: string }[] = [
  { id: 'dicas', jogo: 'Zomboid', nome: 'Dicas', curto: 'PZ · Dicas', camera: 'Câmera de cima, como no jogo', cor: '#8fe04a' },
  { id: 'cinema', jogo: 'Zomboid', nome: 'Cinema', curto: 'PZ · Cinema', camera: '3D, câmera livre: curtas e cinemáticas', cor: '#ffb020' },
  { id: 'minecraft', jogo: 'Minecraft', nome: 'Minecraft', curto: 'Minecraft', camera: 'Ainda sem conteúdo', cor: '#6aa0d8' },
]
export const espaco = (id: EspacoId) => ESPACOS.find((e) => e.id === id)!

export const ESCOPOS: Record<Escopo, string> = { geral: 'Geral', zomboid: 'Zomboid', dicas: 'PZ · Dicas', cinema: 'PZ · Cinema', minecraft: 'Minecraft' }

/** A regra vale no espaço? Geral vale em todos; "zomboid" vale em Dicas e Cinema. */
export const vale = (escopo: Escopo, id: EspacoId) => escopo === 'geral' || escopo === id || (escopo === 'zomboid' && id !== 'minecraft')

/** Formato do episódio pelo nome do roteiro: curta-* e teaser-* são 3D. */
export const formatoDe = (slug: string): 'dicas' | 'cinema' => (/^(curta|teaser)-/.test(slug) ? 'cinema' : 'dicas')

const CHAVE = 'mz:espaco'
const ler = (): EspacoId => {
  try {
    const v = localStorage.getItem(CHAVE)
    if (ESPACOS.some((e) => e.id === v)) return v as EspacoId
  } catch { /* sem armazenamento: só nesta sessão */ }
  return 'dicas'
}
let atual: EspacoId | null = null
const ouvintes = new Set<() => void>()
const pegar = () => (atual ??= ler())
export function mudarEspaco(id: EspacoId) {
  if (pegar() === id) return
  atual = id
  try { localStorage.setItem(CHAVE, id) } catch { /* idem */ }
  ouvintes.forEach((f) => f())
}
export const useEspaco = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }, pegar)
