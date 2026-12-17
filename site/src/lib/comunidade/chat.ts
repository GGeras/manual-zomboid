'use client'
// Chat da Comunidade (migração 20261215120000_chat.sql): ler é público, escrever só com conta pela função enviar_chat.
// Tempo real pelo Supabase Realtime: mensagem nova (INSERT em chat_mensagens, a RLS só manda as publicadas) e
// mensagem tirada do ar (INSERT em chat_remocoes). "Quem está aqui" pelo Presence, sem guardar nada.
import { supabase, traduzir } from './cliente-real'

import type { Sala } from './chat-salas'
export type { Sala } from './chat-salas'

export interface MensagemChat { id: number; sala: Sala; usuario: string; papel: 'usuario' | 'moderador' | 'admin'; texto: string; criado_em: string; avatar?: string | null; /** selo Dia 1 */ pioneiro?: number | null; /** chegou pelo tempo real (ainda sem reação) */ aoVivo?: boolean }

const COLUNAS = 'id,sala,usuario,papel,texto,criado_em'

/** últimas mensagens da sala (mais antiga primeiro); `antes` = id para carregar as anteriores */
export async function mensagens(sala: Sala, antes?: number, limite = 60): Promise<MensagemChat[]> {
  let q = supabase().from('chat_mensagens').select(COLUNAS).eq('sala', sala).order('id', { ascending: false }).limit(limite)
  if (antes) q = q.lt('id', antes)
  const { data, error } = await q
  if (error) throw new Error(traduzir(error.message))
  return comAvatar(((data ?? []) as MensagemChat[]).reverse())
}

// foto de perfil e selo Dia 1: busca uma vez por usuário e guarda
const avatares = new Map<string, { avatar: string | null; pioneiro: number | null }>()
export async function comAvatar(lista: MensagemChat[]): Promise<MensagemChat[]> {
  const faltam = [...new Set(lista.map((m) => m.usuario))].filter((u) => !avatares.has(u))
  if (faltam.length) {
    const { data } = await supabase().from('perfis').select('usuario,avatar_url,pioneiro_n').in('usuario', faltam)
    for (const u of faltam) avatares.set(u, { avatar: null, pioneiro: null })
    for (const p of data ?? []) avatares.set(p.usuario, { avatar: p.avatar_url, pioneiro: p.pioneiro_n ?? null })
  }
  return lista.map((m) => ({ ...m, avatar: avatares.get(m.usuario)?.avatar ?? null, pioneiro: avatares.get(m.usuario)?.pioneiro ?? null }))
}

export async function enviar(sala: Sala, texto: string): Promise<{ id: number; estado: string }> {
  const { data, error } = await supabase().rpc('enviar_chat', { p_sala: sala, p_texto: texto })
  if (error) throw new Error(traduzir(error.message))
  return data
}

let n = 0
/** assina a sala; devolve a função que sai do canal */
export function ouvir(sala: Sala, eventos: { nova: (m: MensagemChat) => void; removida: (id: number) => void; presentes: (n: number) => void; conectado: (ok: boolean) => void }, eu?: string) {
  const sb = supabase()
  const chave = eu ?? `anon-${Math.random().toString(36).slice(2, 10)}`
  const canal = sb.channel(`chat-${sala}-${Date.now().toString(36)}${++n}`, { config: { presence: { key: chave } } })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_mensagens', filter: `sala=eq.${sala}` }, (p) => {
      comAvatar([p.new as MensagemChat]).then(([m]) => eventos.nova({ ...m, aoVivo: true }))
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_remocoes' }, (p) => eventos.removida(Number((p.new as { mensagem: number }).mensagem)))
    .on('presence', { event: 'sync' }, () => eventos.presentes(Object.keys(canal.presenceState()).length))
    .subscribe((estado) => {
      eventos.conectado(estado === 'SUBSCRIBED')
      if (estado === 'SUBSCRIBED') canal.track({ em: Date.now() }).catch(() => {})
    })
  return () => { sb.removeChannel(canal) }
}
