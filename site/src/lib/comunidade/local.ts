'use client'
// Estado do navegador da Comunidade.
// A conta vem do Supabase (cliente-real.ts); aqui fica só o cache da conta e dos votos para a tela responder na hora.
import { useSyncExternalStore } from 'react'
import type { ComentarioTier, Tier, Tierlist, Visibilidade } from '../tierlist/tipos'
import { apagarRascunhos } from './rascunho'
import type { Comentario, Perfil, Topico } from './tipos'

interface Estado {
  conta: Perfil | null; votos: Record<string, true>
  /** modo real: Brabos que o servidor já conta (vindos do banco no login). O número na tela = servidor − base + votos. */
  base: Record<string, true>; topicos: Topico[]; comentarios: Comentario[]; melhores: Record<string, string>; denuncias: Record<string, true>
  // tierlists: voto da pessoa por item (chave "slug::item"), visibilidade padrão do voto, conversas e sugestões feitas no modo prévia
  tlVotos: Record<string, { tier: Tier; anonimo: boolean }>; visibilidade: Visibilidade; tlComentarios: ComentarioTier[]; tlSugestoes: Tierlist[]
  /** ids de comentários de tierlist apagados agora (a página vem do cache por até 2 min) */
  tlApagados?: string[]
}
const CHAVE = 'mz-comunidade-v1'
const VAZIO: Estado = { conta: null, votos: {}, base: {}, topicos: [], comentarios: [], melhores: {}, denuncias: {}, tlVotos: {}, visibilidade: 'perguntar', tlComentarios: [], tlSugestoes: [] }

let estado: Estado = VAZIO
let carregado = false
const ouvintes = new Set<() => void>()

function carregar() {
  if (carregado || typeof window === 'undefined') return
  carregado = true
  try { estado = { ...VAZIO, ...JSON.parse(localStorage.getItem(CHAVE) ?? '{}') } } catch { estado = VAZIO }
  window.addEventListener('storage', (e) => { if (e.key === CHAVE) { carregado = false; carregar(); ouvintes.forEach((f) => f()) } })
}

export class ErroEspaco extends Error {}
export function mudar(f: (e: Estado) => Estado) {
  carregar()
  const novo = f(estado)
  try { localStorage.setItem(CHAVE, JSON.stringify(novo)) } catch { throw new ErroEspaco('Sem espaço no navegador. Libere espaço e tente de novo.') }
  estado = novo
  ouvintes.forEach((o) => o())
}

const assinar = (f: () => void) => { carregar(); ouvintes.add(f); return () => { ouvintes.delete(f) } }
export function useLocal<T>(sel: (e: Estado) => T, servidor: T): T {
  return useSyncExternalStore(assinar, () => { carregar(); return sel(estado) }, () => servidor)
}

export const useConta = () => useLocal((e) => e.conta, null)
/** contador de Brabo sem contar duas vezes o voto que o servidor já tem */
export function useTotalVoto(alvo: string, servidor: number) {
  const votei = useLocal((e) => Boolean(e.votos[alvo]), false)
  const base = useLocal((e) => Boolean(e.base?.[alvo]), false)
  return { votei, total: servidor - (base ? 1 : 0) + (votei ? 1 : 0) }
}

export function criarContaTeste(usuario: string): Perfil {
  const conta: Perfil = { usuario, nome: usuario, avatar: null, bio: '', papel: 'usuario', criadoEm: new Date().toISOString() }
  mudar((e) => ({ ...e, conta }))
  return conta
}
/** conta aberta: se for outra pessoa, nada da anterior fica (votos, denúncias, escolhas) */
export const entrarLocal = (conta: Perfil, brabos: Record<string, true>, visibilidade: Visibilidade) =>
  mudar((e) => ({ ...(e.conta?.usuario === conta.usuario ? e : VAZIO), conta, votos: brabos, base: brabos, visibilidade }))
/** sem conta: limpa tudo que é da pessoa neste navegador. `rascunhos` = apaga também os textos não publicados (quando ela clica em Sair). */
export function sairLocal(rascunhos = true) {
  mudar(() => VAZIO)
  if (rascunhos) apagarRascunhos()
}

export const USUARIO_OK = /^[A-Za-z0-9_]{3,20}$/
export const novoId = () => `local-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
