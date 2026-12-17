// Leitura das tierlists no servidor: Supabase `manual-zomboid-comunidade` (migrações *_tierlists*.sql), com a chave pública + RLS.
// No servidor o placar vem SEM nomes (view tierlist_placar); quem votou é buscado no navegador, só com login (tierlist_votantes).
import { CONFIG } from '@/config/publico'
import type { Perfil } from '../comunidade/tipos'
import { lerPlacar, lerPlacares } from './ler-placar'
import { OFICIAIS } from './oficiais'
import type { ComentarioTier, Tierlist, VotoTier } from './tipos'

export interface FonteTierlist {
  oficiais(): Promise<Tierlist[]>
  sugestoes(): Promise<Tierlist[]>
  uma(slug: string): Promise<Tierlist | null>
  votos(slug: string): Promise<VotoTier[]>
  /** placar de várias listas numa consulta só */
  votosDe(slugs: string[]): Promise<Map<string, VotoTier[]>>
  comentarios(slug: string): Promise<ComentarioTier[]>
}

type Linha = Record<string, unknown>
/** a página traz no máximo os últimos N comentários (lista popular não vira um HTML gigante) */
export const COMENTARIOS_MAX = 300
// um cliente por processo (só leitura com a chave pública: não guarda sessão de ninguém)
let unico: Promise<import('@supabase/supabase-js').SupabaseClient> | null = null
function cliente() {
  return (unico ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(CONFIG.comunidade.supabaseUrl!, CONFIG.comunidade.supabaseChavePublica!, { auth: { persistSession: false } })))
}
const perfilDe = (p: Linha | null): Perfil | null => (p ? { usuario: String(p.usuario), nome: String(p.nome ?? p.usuario), avatar: (p.avatar_url as string) ?? null, bio: String(p.bio ?? ''), papel: p.papel as Perfil['papel'], criadoEm: String(p.criado_em), pioneiro: (p.pioneiro_n as number | null) ?? null } : null)
const SELECT = 'slug,titulo,descricao,tipo,apoios,comentarios,votos,criado_em,autor:perfis(usuario,nome,avatar_url,bio,papel,criado_em,pioneiro_n),itens:tierlist_itens(id,nome,icone,ordem)'
const tierlistDe = (r: Linha): Tierlist => ({
  slug: String(r.slug), titulo: String(r.titulo), descricao: String(r.descricao ?? ''), tipo: r.tipo as Tierlist['tipo'], autor: perfilDe(r.autor as Linha | null),
  itens: ((r.itens as Linha[]) ?? []).sort((a, b) => Number(a.ordem) - Number(b.ordem)).map((i) => ({ id: String(i.id), nome: String(i.nome), icone: (i.icone as string) ?? null })),
  apoios: Number(r.apoios), comentarios: Number(r.comentarios), votos: Number(r.votos), criadoEm: String(r.criado_em),
})
const real: FonteTierlist = {
  async oficiais() {
    const { data } = await (await cliente()).from('tierlists').select(SELECT).eq('tipo', 'oficial').eq('estado', 'publicado').order('criado_em')
    return data?.length ? (data as Linha[]).map(tierlistDe) : OFICIAIS
  },
  async sugestoes() {
    const { data } = await (await cliente()).from('tierlists').select(SELECT).eq('tipo', 'sugestao').eq('estado', 'publicado').order('apoios', { ascending: false }).limit(50)
    return ((data as Linha[]) ?? []).map(tierlistDe)
  },
  async uma(slug) {
    const { data } = await (await cliente()).from('tierlists').select(SELECT).eq('slug', slug).maybeSingle()
    return data ? tierlistDe(data as Linha) : null
  },
  async votos(slug) {
    return lerPlacar(await cliente(), slug).catch(() => [])
  },
  async votosDe(slugs) {
    return lerPlacares(await cliente(), slugs).catch(() => new Map(slugs.map((s) => [s, []])))
  },
  async comentarios(slug) {
    const { data } = await (await cliente()).from('tierlist_comentarios').select('id,tierlist,pai,corpo,apoios,criado_em,autor:perfis(usuario,nome,avatar_url,bio,papel,criado_em,pioneiro_n)').eq('tierlist', slug).eq('estado', 'publicado').order('criado_em', { ascending: false }).limit(COMENTARIOS_MAX)
    return ((data as Linha[]) ?? []).reverse().map((r) => ({ id: String(r.id), tierlist: String(r.tierlist), pai: (r.pai as string) ?? null, autor: perfilDe(r.autor as Linha) ?? { usuario: 'conta-apagada', nome: '[conta apagada]', avatar: null, bio: '', papel: 'usuario', criadoEm: '' }, corpo: String(r.corpo), apoios: Number(r.apoios), criadoEm: String(r.criado_em) }))
  },
}

export const tierlists: FonteTierlist = real
