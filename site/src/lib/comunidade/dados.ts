// Leitura da Comunidade no servidor: Supabase `manual-zomboid-comunidade` (migrações em site/supabase/migrations),
// lendo com a chave pública + RLS.
import { CONFIG, USUARIO_CANAL } from '@/config/publico'
import { episodio as episodioDoRepo, episodioDoVideo } from '../repo'
import { arvore, buscar, ordenar } from './quente'
import type { Comentario, Filtro, Numeros, Perfil, Topico } from './tipos'

export interface FonteComunidade {
  topicos(f?: Filtro): Promise<Topico[]>
  topico(id: string): Promise<Topico | null>
  comentarios(topico: string): Promise<ReturnType<typeof arvore>>
  perfil(usuario: string): Promise<Perfil | null>
  contagem(): Promise<{ topicos: number; comentarios: number; pessoas: number }>
  numeros(usuario: string): Promise<Numeros | null>
}

type Linha = Record<string, unknown>
const SELECT_TOPICO = 'id,categoria,titulo,corpo,imagens,build,dia,episodio,votos,comentarios,fixado,travado,resolvido,criado_em,editado_em,canal,video,autor:perfis(usuario,nome,avatar_url,bio,papel,criado_em,pioneiro_n)'
/** autor dos tópicos automáticos de cada Short */
export const PERFIL_CANAL: Perfil = { usuario: USUARIO_CANAL, nome: 'Manual Zomboid', avatar: null, bio: 'O canal. Cada Short novo abre a discussão aqui sozinho.', papel: 'admin', criadoEm: '2026-11-23T12:00:00Z' }
const perfilDe = (p: Linha): Perfil => ({ usuario: String(p.usuario), nome: String(p.nome ?? p.usuario), avatar: (p.avatar_url as string) ?? null, bio: String(p.bio ?? ''), papel: p.papel as Perfil['papel'], criadoEm: String(p.criado_em), pioneiro: (p.pioneiro_n as number | null) ?? null })
const autorOu = (p: unknown): Perfil => (p ? perfilDe(p as Linha) : { usuario: 'conta-apagada', nome: '[conta apagada]', avatar: null, bio: '', papel: 'usuario', criadoEm: '' })
const topicoDe = (r: Linha): Topico => ({
  id: String(r.id), autor: r.canal ? PERFIL_CANAL : autorOu(r.autor), categoria: String(r.categoria), titulo: String(r.titulo), corpo: String(r.corpo),
  imagens: (r.imagens as Topico['imagens']) ?? [], build: (r.build as string) ?? null, dia: (r.dia as number) ?? null,
  // Short do canal: liga ao episódio do repo pelo id do vídeo (ou pelo título)
  episodio: (r.episodio as string) ?? (r.video ? episodioDoVideo(String(r.video), String(r.titulo).replace(/^Discussão: /, ''))?.nn ?? null : null),
  canal: Boolean(r.canal), video: (r.video as string) ?? null,
  votos: Number(r.votos), comentarios: Number(r.comentarios), fixado: Boolean(r.fixado), travado: Boolean(r.travado), resolvido: Boolean(r.resolvido),
  criadoEm: String(r.criado_em), editadoEm: (r.editado_em as string) ?? null,
})

// um cliente por módulo (sem sessão: só leitura pública), criado na 1ª leitura
let clienteP: Promise<import('@supabase/supabase-js').SupabaseClient> | null = null
function cliente() {
  clienteP ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(CONFIG.comunidade.supabaseUrl!, CONFIG.comunidade.supabaseChavePublica!, { auth: { persistSession: false } }))
  return clienteP
}
// números da lateral mudam devagar: guarda por 2 min no processo (não depende do cache do Next)
const TTL_CONTAGEM = 120_000
let contagemCache: { ate: number; valor: Promise<{ topicos: number; comentarios: number; pessoas: number }> } | null = null

const real: FonteComunidade = {
  async topicos(f = {}) {
    const sb = await cliente()
    const limite = f.limite ?? 50, pular = Math.max(0, f.pular ?? 0)
    let q = sb.from('topicos').select(SELECT_TOPICO).eq('estado', 'publicado').range(pular, pular + limite - 1)
    if (f.categoria) q = q.eq('categoria', f.categoria)
    if (f.semShorts) q = q.neq('categoria', 'videos')
    if (f.build) q = q.eq('build', f.build)
    if (f.episodio) {
      // tópico do Short do canal guarda o id do vídeo; os das pessoas, o NN
      const yt = episodioDoRepo(f.episodio)?.youtube
      q = yt ? q.or(`episodio.eq.${f.episodio},video.eq.${yt}`) : q.eq('episodio', f.episodio)
    }
    if (f.autor?.toLowerCase() === USUARIO_CANAL) q = q.eq('canal', true)
    else if (f.autor) { const { data: p } = await sb.from('perfis').select('id').ilike('usuario', f.autor.replace(/_/g, '\\_')).maybeSingle(); q = q.eq('autor', (p?.id as string) ?? '00000000-0000-0000-0000-000000000000') }
    if (f.q) q = q.textSearch('busca', f.q, { type: 'websearch', config: 'portuguese_unaccent' })
    if (f.ordem === 'novos') q = q.order('criado_em', { ascending: false })
    else if (f.ordem === 'semana') q = q.gte('criado_em', new Date(Date.now() - 7 * 864e5).toISOString()).order('votos', { ascending: false })
    else if (f.ordem === 'sem-resposta') q = q.eq('comentarios', 0).order('criado_em', { ascending: false })
    else q = q.order('fixado', { ascending: false }).order('quente', { ascending: false })
    const { data, error } = await q
    if (error) throw error
    const lista = (data as Linha[]).map(topicoDe)
    return f.autor ? lista.filter((t) => t.autor.usuario.toLowerCase() === f.autor!.toLowerCase()) : lista
  },
  async topico(id) {
    const sb = await cliente()
    const { data } = await sb.from('topicos').select(SELECT_TOPICO).eq('id', id).maybeSingle()
    return data ? topicoDe(data as Linha) : null
  },
  async comentarios(topico) {
    const sb = await cliente()
    const { data, error } = await sb.from('comentarios').select('id,topico,pai,corpo,imagens,votos,melhor,criado_em,editado_em,autor:perfis(usuario,nome,avatar_url,bio,papel,criado_em,pioneiro_n)').eq('topico', topico).eq('estado', 'publicado')
    if (error) throw error
    return arvore((data as Linha[]).map((r): Comentario => ({
      id: String(r.id), topico: String(r.topico), pai: (r.pai as string) ?? null, autor: autorOu(r.autor), corpo: String(r.corpo),
      imagens: (r.imagens as Comentario['imagens']) ?? [], votos: Number(r.votos), melhor: Boolean(r.melhor), criadoEm: String(r.criado_em), editadoEm: (r.editado_em as string) ?? null,
    })))
  },
  async perfil(usuario) {
    if (usuario.toLowerCase() === USUARIO_CANAL) return PERFIL_CANAL
    const sb = await cliente()
    const { data } = await sb.from('perfis').select('usuario,nome,avatar_url,bio,papel,criado_em,pioneiro_n').ilike('usuario', usuario.replace(/_/g, '\\_')).maybeSingle()
    return data ? perfilDe(data as Linha) : null
  },
  contagem() {
    if (contagemCache && contagemCache.ate > Date.now()) return contagemCache.valor
    const valor = (async () => {
      const sb = await cliente()
      const { data, error } = await sb.from('comunidade_numeros').select('*').maybeSingle()
      if (error) contagemCache = null // erro não fica guardado
      const d = (data ?? {}) as Linha
      return { topicos: Number(d.topicos ?? 0), comentarios: Number(d.comentarios ?? 0), pessoas: Number(d.pessoas ?? 0) }
    })()
    contagemCache = { ate: Date.now() + TTL_CONTAGEM, valor }
    valor.catch(() => { contagemCache = null })
    return valor
  },
  async numeros(usuario) {
    const sb = await cliente()
    const { data } = await sb.rpc('selos', { p_usuario: usuario })
    return (data as Numeros | null) ?? null
  },
}

export const comunidade: FonteComunidade = real
