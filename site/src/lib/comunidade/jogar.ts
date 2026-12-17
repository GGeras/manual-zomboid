// Sala "Jogar junto" (migração 20261217230000_jogar_junto.sql): chamado "jogar agora" e cadastro "procurando parceiro".
// Ler é público (rpcPublico); escrever só com conta. As regras (limites, validade, filtro) ficam no banco.
import { rpcPublico } from '@/lib/medidor'
import { supabase, traduzir } from './cliente-real'
import type { Perfil } from './tipos'

export type Versao = 'b42' | 'b41' | 'qualquer'
export type Modo = 'coop' | 'servidor' | 'qualquer'
export type Mods = 'vanilla' | 'com_mods' | 'tanto_faz'
type Autor = Pick<Perfil, 'usuario' | 'avatar' | 'papel' | 'pioneiro'>

export const VERSOES: { id: Versao; nome: string }[] = [{ id: 'b42', nome: 'Build 42' }, { id: 'b41', nome: 'Build 41' }, { id: 'qualquer', nome: 'Tanto faz' }]
export const MODOS: { id: Modo; nome: string; dica: string }[] = [
  { id: 'coop', nome: 'Co-op', dica: 'Alguém hospeda, o resto entra' },
  { id: 'servidor', nome: 'Servidor', dica: 'Servidor dedicado ou público' },
  { id: 'qualquer', nome: 'Tanto faz', dica: '' },
]
export const MODS: { id: Mods; nome: string }[] = [{ id: 'vanilla', nome: 'Sem mods' }, { id: 'com_mods', nome: 'Com mods' }, { id: 'tanto_faz', nome: 'Tanto faz' }]
export const ESTILOS = [
  { id: 'tranquilo', nome: 'Tranquilo' }, { id: 'hardcore', nome: 'Hardcore' }, { id: 'base', nome: 'Construir base' }, { id: 'explorar', nome: 'Explorar e saquear' },
  { id: 'roleplay', nome: 'Roleplay' }, { id: 'fazenda', nome: 'Fazenda e animais' }, { id: 'iniciante', nome: 'Sou iniciante' }, { id: 'veterano', nome: 'Sou veterano' },
  { id: 'ensinar', nome: 'Gosto de ensinar' }, { id: 'voz', nome: 'Com voz' }, { id: 'sem_voz', nome: 'Só texto' }, { id: 'longo', nome: 'Mundo longo' },
] as const
export type Estilo = (typeof ESTILOS)[number]['id']
export const MAX_ESTILO = 6
/** 0 = domingo (igual ao Date.getDay e ao Postgres) */
export const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
export const DIAS_LONGOS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

// nos cartões e no resumo, "Tanto faz" sozinho não diz do quê
export const nomeVersao = (v: Versao) => (v === 'qualquer' ? 'Qualquer versão' : VERSOES.find((x) => x.id === v)!.nome)
export const nomeModo = (m: Modo) => (m === 'qualquer' ? 'Co-op ou servidor' : MODOS.find((x) => x.id === m)!.nome)
export const nomeMods = (m: Mods) => (m === 'tanto_faz' ? 'Mods: tanto faz' : MODS.find((x) => x.id === m)!.nome)
export const nomeEstilo = (e: string) => ESTILOS.find((x) => x.id === e)?.nome ?? e

/** dia da semana e data de hoje em Brasília (os horários do cadastro são de Brasília) */
export function hojeBrasilia() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date())
  const v = (t: string) => p.find((x) => x.type === t)!.value
  return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v('weekday')), data: `${v('year')}-${v('month')}-${v('day')}` }
}

// ---------- chamado "jogar agora" ----------
export interface Chamado { id: number; versao: Versao; modo: Modo; mods: Mods; vagas: number; ate: string; criado_em: string; mensagem: number | null; autor: Autor; dentro: string[]; eu_dentro: boolean; meu: boolean }
export async function chamados(logado: boolean): Promise<Chamado[]> {
  if (!logado) return (await rpcPublico<Chamado[]>('chamados_abertos', {})) ?? []
  const { data, error } = await supabase().rpc('chamados_abertos')
  if (error) throw new Error(traduzir(error.message))
  return data ?? []
}
export async function chamarParaJogar(c: { versao: Versao; modo: Modo; mods: Mods; vagas: number; minutos: number; texto: string }): Promise<{ id: number; estado: string }> {
  const { data, error } = await supabase().rpc('chamar_para_jogar', { p_versao: c.versao, p_modo: c.modo, p_mods: c.mods, p_vagas: c.vagas, p_minutos: c.minutos, p_texto: c.texto })
  if (error) throw new Error(traduzir(error.message))
  return data
}
export async function entrarChamado(id: number, entrar: boolean) {
  const { error } = await supabase().rpc('entrar_chamado', { p_id: id, p_entrar: entrar })
  if (error) throw new Error(traduzir(error.message))
}
export async function fecharChamado(id: number) {
  const { error } = await supabase().rpc('fechar_chamado', { p_id: id })
  if (error) throw new Error(traduzir(error.message))
}

// ---------- cadastro "procurando parceiro" ----------
export interface DadosAnuncio {
  quando: 'semana' | 'data'; dias: number[]; data: string | null; hora_ini: string; hora_fim: string
  versao: Versao; modo: Modo; mods: Mods; mods_texto: string; estilo: Estilo[]; contato: string; sobre: string
}
export interface Anuncio extends DadosAnuncio { id: number; estado: 'publicado' | 'revisao' | 'oculto' | 'apagado'; contato: string; atualizado_em: string; expira_em: string; autor: Autor; meu: boolean }
export async function anuncios(logado: boolean): Promise<Anuncio[]> {
  if (!logado) return (await rpcPublico<Anuncio[]>('anuncios_jogar', {})) ?? []
  const { data, error } = await supabase().rpc('anuncios_jogar')
  if (error) throw new Error(traduzir(error.message))
  return data ?? []
}
export async function meuAnuncio(): Promise<Anuncio | null> {
  const { data, error } = await supabase().rpc('meu_anuncio')
  if (error) throw new Error(traduzir(error.message))
  return data ?? null
}
export async function salvarAnuncio(d: DadosAnuncio): Promise<{ id: number; estado: string }> {
  const { data, error } = await supabase().rpc('salvar_anuncio', { d })
  if (error) throw new Error(traduzir(error.message))
  return data
}
export async function apagarAnuncio() {
  const { error } = await supabase().rpc('apagar_anuncio')
  if (error) throw new Error(traduzir(error.message))
}
export async function chamarAnuncio(id: number) {
  const { error } = await supabase().rpc('chamar_anuncio', { p_id: id })
  if (error) throw new Error(traduzir(error.message))
}
