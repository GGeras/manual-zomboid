'use client'
// Login e escrita direto no Supabase `manual-zomboid-comunidade`, protegidos por RLS e pelos limites no banco
// (site/supabase/migrations). Carregado sob demanda: só baixa quando a pessoa entra ou escreve.
// Banco: migrações em site/supabase/migrations (aplicadas no projeto). Escrita só por função (RPC); o banco confere tudo.
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { CONFIG, imagensNoR2 } from '@/config/publico'
import { lerPlacar } from '../tierlist/ler-placar'
import type { Imagem, Perfil } from './tipos'

let sb: SupabaseClient | null = null
export function supabase() {
  sb ??= createClient(CONFIG.comunidade.supabaseUrl!, CONFIG.comunidade.supabaseChavePublica!, { auth: { persistSession: true, flowType: 'pkce' } })
  return sb
}

const volta = () => `${location.origin}/comunidade/entrar/callback?para=${encodeURIComponent(location.pathname + location.search)}`
export const entrarCom = (provider: 'discord' | 'google') => supabase().auth.signInWithOAuth({ provider, options: { redirectTo: volta() } })
export const entrarEmail = (email: string, captchaToken?: string) =>
  supabase().auth.signInWithOtp({ email, options: { emailRedirectTo: volta(), captchaToken, shouldCreateUser: true } })
export const sair = () => supabase().auth.signOut()

// ---- usuário e senha (migração 20261214170000_login_usuario_senha.sql) ----
// O Supabase só entra por e-mail: cada conta usa um e-mail interno tirado do nome (nunca recebe nada).
// O e-mail de verdade vai para public.contatos (só o dono lê).
const DOMINIO_CONTAS = 'usuarios.manualzomboid.site'
const emailInterno = (usuario: string) => `${usuario.toLowerCase()}@${DOMINIO_CONTAS}`
export const SENHA_MIN = 8

export async function usuarioLivre(usuario: string) {
  const { data, error } = await supabase().rpc('usuario_livre', { p_usuario: usuario })
  if (error) throw new Error(traduzir(error.message))
  return data === true
}
export async function criarContaSenha(usuario: string, email: string, senha: string, captchaToken?: string) {
  if (!(await usuarioLivre(usuario))) throw new Error('Esse nome já tem dono. Tente outro.')
  const { data, error } = await supabase().auth.signUp({ email: emailInterno(usuario), password: senha, options: { captchaToken, data: { usuario, email_contato: email.trim() } } })
  if (error) throw new Error(erroLogin(error.message))
  if (!data.session) throw new Error('Conta criada, mas não deu para entrar agora. Tente entrar com o usuário e a senha.')
}
/** login: nome de usuário ou o e-mail do cadastro (migração 20261223120000_login_por_email.sql) */
export async function entrarSenha(login: string, senha: string, captchaToken?: string) {
  let email = emailInterno(login)
  if (login.includes('@')) {
    const r = await supabase().rpc('email_de_login', { p_email: login.trim(), p_senha: senha })
    if (r.error) throw new Error(erroLogin(r.error.message))
    if (!r.data) throw new Error('E-mail ou senha errados.')
    email = r.data as string
  }
  const { error } = await supabase().auth.signInWithPassword({ email, password: senha, options: { captchaToken } })
  if (error) throw new Error(erroLogin(error.message))
}
function erroLogin(m: string) {
  const x = m.toLowerCase()
  if (x.includes('invalid login')) return 'Usuário ou senha errados.'
  if (x.includes('captcha')) return 'A verificação anti-robô falhou. Tente de novo.'
  if (x.includes('already registered') || x.includes('usuario_em_uso') || x.includes('database error saving')) return 'Esse nome já tem dono. Tente outro.'
  if (x.includes('password') && (x.includes('least') || x.includes('weak') || x.includes('short'))) return `A senha precisa de pelo menos ${SENHA_MIN} caracteres.`
  if (x.includes('rate limit') || x.includes('too many') || x.includes('muitas_tentativas')) return 'Muitas tentativas seguidas. Espere uns minutos e tente de novo.'
  return 'A conexão caiu como a energia no dia 7. Tente de novo.'
}

/** e-mail da própria conta; revisado = false nas contas antigas até salvar de novo (pede o aviso no perfil) */
export async function meuEmail() {
  const uid = (await supabase().auth.getSession()).data.session?.user.id
  if (!uid) return null
  const { data, error } = await supabase().from('contatos').select('email,revisado_em').eq('id', uid).maybeSingle()
  if (error) return null
  return { email: (data?.email as string | undefined) ?? '', revisado: Boolean(data?.revisado_em) }
}
export async function salvarEmail(email: string, senha: string) {
  const { data, error } = await supabase().rpc('salvar_email', { p_email: email.trim(), p_senha: senha })
  if (error) throw new Error(error.message.includes('email_invalido') ? 'Confira o e-mail.' : erroLogin(error.message))
  if (data !== true) throw new Error('Senha errada.')
}

export async function definirUsuario(usuario: string) {
  const { error } = await supabase().rpc('definir_usuario', { novo: usuario })
  if (error) throw new Error(/duplicate|usuario_em_uso/.test(error.message) ? 'Esse nome já tem dono ou é reservado. Tente outro.' : traduzir(error.message))
}

export interface NovoTopico { categoria: string; titulo: string; corpo: string; imagens: Imagem[]; build: string | null; dia: number | null; episodio: string | null }
export async function criarTopico(t: NovoTopico) {
  const { data, error } = await supabase().rpc('criar_topico', { dados: t })
  if (error) throw new Error(traduzir(error.message))
  return data as string
}
/** true quando o filtro de palavras segurou o post (estado 'revisao'): o autor lê a própria linha pela RLS. */
export async function emRevisao(tabela: 'topicos' | 'comentarios' | 'tierlist_comentarios', id: string) {
  const { data } = await supabase().from(tabela).select('estado').eq('id', id).maybeSingle()
  return data?.estado === 'revisao'
}
export const AVISO_REVISAO = 'Seu post foi para a revisão da equipe antes de aparecer (tem uma palavra que o filtro segura).'
export async function comentar(topico: string, corpo: string, pai: string | null, imagens: Imagem[] = []) {
  const { data, error } = await supabase().rpc('comentar', { p_topico: topico, p_corpo: corpo, p_pai: pai, p_imagens: imagens })
  if (error) throw new Error(traduzir(error.message))
  return data as string
}
export async function votar(alvo: { topico?: string; comentario?: string }, ligar: boolean) {
  const { error } = await supabase().rpc('votar', { p_topico: alvo.topico ?? null, p_comentario: alvo.comentario ?? null, ligar })
  if (error) throw new Error(traduzir(error.message))
}
export async function marcarMelhor(comentario: string) {
  const { error } = await supabase().rpc('marcar_melhor', { p_comentario: comentario })
  if (error) throw new Error(traduzir(error.message))
}
/** alvo: 't:<id>' tópico, 'c:<id>' resposta, 'm:<id>' chat, 'tl:<slug>' sugestão de tierlist, 'tc:<id>' comentário de tierlist, 'r:<id>' recado */
export async function denunciar(alvo: string, motivo: string) {
  const { error } = await supabase().rpc('denunciar', { p_alvo: alvo, p_motivo: motivo })
  if (error) throw new Error(traduzir(error.message))
}

// ---------- editar e apagar (só o autor; moderador apaga pelo mesmo caminho) ----------
export async function editarTopico(id: string, dados: { titulo?: string; corpo?: string; categoria?: string }) {
  const { error } = await supabase().rpc('editar_topico', { p_id: id, dados })
  if (error) throw new Error(traduzir(error.message))
}
export async function editarComentario(id: string, corpo: string) {
  const { error } = await supabase().rpc('editar_comentario', { p_id: id, p_corpo: corpo })
  if (error) throw new Error(traduzir(error.message))
}
/** alvo: 't:<id>', 'c:<id>' ou 'tc:<id>' (comentário de tierlist) */
export async function apagar(alvo: string) {
  const { error } = await supabase().rpc('apagar', { p_alvo: alvo })
  if (error) throw new Error(traduzir(error.message))
}

// ---------- conta ----------
export async function editarPerfil(nome: string, bio: string) {
  const { error } = await supabase().rpc('editar_perfil', { p_nome: nome, p_bio: bio })
  if (error) throw new Error(traduzir(error.message))
}
/** arquivos da pasta da pessoa no Storage (o banco não apaga arquivo: tem que ser pela API) */
async function apagarMinhasImagens() {
  const uid = (await supabase().auth.getSession()).data.session?.user.id
  if (!uid) return
  const pasta = supabase().storage.from('imagens')
  for (let volta = 0; volta < 100; volta++) {
    const { data, error } = await pasta.list(uid, { limit: 100 })
    if (!error && !data?.length) return
    const r = error ? null : await pasta.remove(data!.map((a) => `${uid}/${a.name}`))
    if (error || r?.error || !r?.data?.length) throw new Error('Não deu para apagar suas imagens agora. Tente de novo.')
  }
}
/** LGPD: apaga imagens, login, perfil e votos; posts ficam como "[conta apagada]". */
export async function apagarConta() {
  await apagarMinhasImagens()
  const { error } = await supabase().rpc('apagar_conta')
  if (error) throw new Error(traduzir(error.message))
  await supabase().auth.signOut().catch(() => {})
}

// ---------- sino ----------
export interface Notificacao { id: number; tipo: 'resposta' | 'melhor' | 'mencao' | 'moderacao' | 'reacao' | 'recado' | 'jogar' | 'email'; lida: boolean; criado_em: string; topico: string | null; titulo: string | null; comentario: string | null; de: string | null; texto: string | null; tierlist?: string | null; /** sala do chat (reação numa mensagem do chat) */ sala?: string | null }
export async function notificacoes(): Promise<Notificacao[]> {
  const { data } = await supabase().rpc('minhas_notificacoes', { p_limite: 30 })
  return (data ?? []) as Notificacao[]
}
export async function marcarLidas(ids?: number[]) { await supabase().rpc('marcar_lidas', { p_ids: ids ?? null }) }
/** tempo real: chama `aviso` quando chega notificação nova (o banco só manda as da própria pessoa, pela RLS) */
let canais = 0
const novoCanal = () => `${Date.now().toString(36)}${++canais}`
export async function ouvirNotificacoes(aviso: () => void) {
  const { data } = await supabase().auth.getSession()
  const uid = data.session?.user.id
  if (!uid) return () => {}
  // nome único: o sino pode montar 2x (modo dev, 2 abas do cabeçalho) e o Supabase devolve o canal já assinado com o mesmo nome
  const canal = supabase().channel(`sino-${uid}-${novoCanal()}`).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notificacoes', filter: `para=eq.${uid}` }, aviso).subscribe()
  return () => { supabase().removeChannel(canal) }
}

// ---------- moderação (moderador e admin; o banco confere o papel) ----------
export interface ItemFila { alvo: string; tipo: string; texto: string; estado: string; autor: string | null; suspenso: boolean | null; link: string; criado_em: string; fixado?: boolean; travado?: boolean; denuncias: string[] }
export async function filaModeracao(): Promise<ItemFila[]> {
  const { data, error } = await supabase().rpc('fila_moderacao')
  if (error) throw new Error(traduzir(error.message))
  return (data ?? []) as ItemFila[]
}
export type AcaoModeracao = 'publicar' | 'ocultar' | 'apagar' | 'fixar' | 'desafixar' | 'travar' | 'destravar' | 'ignorar'
export async function moderar(alvo: string, acao: AcaoModeracao, motivo?: string) {
  const { error } = await supabase().rpc('moderar', { p_alvo: alvo, p_acao: acao, p_motivo: motivo ?? null })
  if (error) throw new Error(traduzir(error.message))
}
export async function suspender(usuario: string, dias: number, motivo?: string) {
  const { error } = await supabase().rpc('suspender', { p_usuario: usuario, p_dias: dias, p_motivo: motivo ?? null })
  if (error) throw new Error(traduzir(error.message))
}
export async function definirPapel(usuario: string, papel: Perfil['papel']) {
  const { error } = await supabase().rpc('definir_papel', { p_usuario: usuario, p_papel: papel })
  if (error) throw new Error(traduzir(error.message))
}
export async function logModeracao() {
  const { data } = await supabase().rpc('log_recente', { p_limite: 50 })
  return (data ?? []) as { quem: string | null; acao: string; alvo: string; motivo: string | null; quando: string }[]
}
/** Métricas do lançamento (site.md §7). Percentuais 0–100; null = ainda sem base para medir. */
export interface Metricas { dias: number; contas_novas: number; postam_7d: number | null; topicos_semana: number; resposta_24h: number | null; voltam_7d: number | null; base: { contas: number; topicos: number; respostas: number; tierlist_votos: number }; metas: Record<'postam_7d' | 'topicos_semana' | 'resposta_24h' | 'voltam_7d', number> }
export async function metricas(dias = 30): Promise<Metricas> {
  const { data, error } = await supabase().rpc('metricas', { p_dias: dias })
  if (error) throw new Error(traduzir(error.message))
  return data as Metricas
}
export async function palavrasBloqueadas() {
  const { data } = await supabase().from('palavras_bloqueadas').select('termo').order('termo')
  return ((data ?? []) as { termo: string }[]).map((p) => p.termo)
}
export async function mudarPalavra(termo: string, ligar: boolean) {
  const q = ligar ? supabase().from('palavras_bloqueadas').insert({ termo }) : supabase().from('palavras_bloqueadas').delete().eq('termo', termo)
  const { error } = await q
  if (error) throw new Error(traduzir(error.message))
}

/** Sobe uma imagem já comprimida (WebP, sem EXIF). R2 pelo Worker do site quando configurado; senão o Storage do Supabase
 *  (bucket público "imagens": cada pessoa só grava na própria pasta, máx. 4 MB, só WebP; regras no banco). */
export async function subirImagem(arquivo: Blob, alt: string, w: number, h: number): Promise<Imagem> {
  const { data } = await supabase().auth.getSession()
  if (!imagensNoR2) {
    const uid = data.session?.user.id
    if (!uid) throw new Error('Entre de novo para enviar imagens.')
    const caminho = `${uid}/${crypto.randomUUID()}.webp`
    const { error } = await supabase().storage.from('imagens').upload(caminho, arquivo, { contentType: 'image/webp', cacheControl: '31536000', upsert: false })
    if (error) throw new Error(error.message.includes('size') ? 'Imagem grande demais.' : /row-level|policy/i.test(error.message) ? 'Não deu para enviar: limite de 60 imagens por dia, Comunidade em pausa ou conta suspensa.' : 'A conexão caiu como a energia no dia 7. Tente de novo.')
    return { url: supabase().storage.from('imagens').getPublicUrl(caminho).data.publicUrl, alt, w, h }
  }
  const r = await fetch('/api/imagens', { method: 'POST', body: arquivo, headers: { 'content-type': 'image/webp', authorization: `Bearer ${data.session?.access_token ?? ''}` } })
  if (!r.ok) throw new Error(r.status === 413 ? 'Imagem grande demais.' : 'A conexão caiu como a energia no dia 7. Tente de novo.')
  const { url } = (await r.json()) as { url: string }
  return { url, alt, w, h }
}

// mensagens do banco (RAISE EXCEPTION) -> texto curto para a pessoa
export function traduzir(m: string) {
  if (m.includes('limite_topicos')) return 'Calma, sobrevivente: você chegou no limite de tópicos por hoje.'
  if (m.includes('limite_comentarios')) return 'Muitos comentários em pouco tempo. Respira e tenta daqui a pouco.'
  if (m.includes('links_conta_nova')) return 'Contas com menos de 1 dia ainda não podem postar links.'
  if (m.includes('suspenso')) return 'Sua conta está suspensa.'
  if (m.includes('travado')) return 'Este tópico foi travado por um moderador.'
  if (m.includes('sem_permissao') || m.includes('permission denied')) return 'Você não tem permissão para isso.'
  if (m.includes('imagem_de_fora')) return 'Imagem precisa ser enviada pelo site.'
  if (m.includes('sem_usuario')) return 'Escolha seu nome de usuário primeiro.'
  if (m.includes('nome_grande')) return 'Nome grande demais (máx. 40).'
  if (m.includes('topico_inexistente')) return 'Esse tópico não existe mais.'
  if (m.includes('duplicate')) return 'Isso já existe.'
  if (m.includes('comunidade_pausada')) return 'A Comunidade está em pausa: dá para ler, mas não postar agora.'
  if (m.includes('cadastro_fechado')) return 'Cadastro fechado no momento.'
  if (m.includes('webhook_invalido')) return 'Link de webhook inválido (precisa ser https://discord.com/api/webhooks/…).'
  if (m.includes('usuario_inexistente')) return 'Não existe conta com esse nome.'
  if (m.includes('texto_invalido')) return 'Texto curto ou longo demais (3 a 500 caracteres).'
  if (m.includes('ajuste_invalido')) return 'Valor inválido para esse ajuste.'
  if (m.includes('alvo_invalido')) return 'Isso não existe mais ou não dá para fazer aqui.'
  if (m.includes('tierlist_inexistente')) return 'Essa tierlist não está mais no ar.'
  if (m.includes('nivel_maximo')) return 'Esse comentário não aceita mais resposta.'
  if (m.includes('sem_conta')) return 'Entre na sua conta primeiro.'
  if (m.includes('acao_invalida')) return 'Ação inválida.'
  if (m.includes('avaliar_si')) return 'Você não pode avaliar a si mesmo.'
  if (m.includes('avaliar_conta_nova')) return 'Contas com menos de 1 dia ainda não avaliam outros sobreviventes.'
  if (m.includes('avaliacao_invalida')) return 'Avaliação inválida: nota de 1 a 5 e até 3 marcas (negativo não combina com respeitoso ou prestativo).'
  if (m.includes('limite_avaliacoes')) return 'Você chegou no limite de avaliações por hoje.'
  if (m.includes('chat_devagar')) return 'Devagar, sobrevivente: espere uns segundos antes da próxima mensagem.'
  if (m.includes('chat_repetido')) return 'Você já mandou essa mensagem agora há pouco.'
  if (m.includes('chat_fechado')) return 'O chat está fechado no momento.'
  if (m.includes('sala_invalida')) return 'Sala inválida.'
  if (m.includes('reagir_si')) return 'Você não pode reagir ao próprio comentário.'
  if (m.includes('reacao_invalida')) return 'Reação inválida.'
  if (m.includes('limite_reacoes')) return 'Muitas reações em pouco tempo. Tente daqui a pouco.'
  if (m.includes('recado_si')) return 'Você não pode deixar recado no próprio perfil.'
  if (m.includes('recado_invalido')) return 'Recado curto ou longo demais (2 a 500 caracteres).'
  if (m.includes('recado_devagar')) return 'Devagar, sobrevivente: espere uns segundos antes do próximo recado.'
  if (m.includes('tags_demais')) return 'Escolha no máximo 3 tags.'
  if (m.includes('chamado_invalido')) return 'Confira as opções do chamado.'
  if (m.includes('limite_chamados')) return 'Você chegou no limite de 6 chamados por dia.'
  if (m.includes('chamado_encerrado')) return 'Esse chamado já acabou.'
  if (m.includes('chamado_seu')) return 'Esse chamado é seu.'
  if (m.includes('chamado_cheio')) return 'As vagas desse chamado já encheram.'
  if (m.includes('anuncio_sem_dia')) return 'Escolha pelo menos um dia.'
  if (m.includes('anuncio_data')) return 'Escolha uma data de hoje até 90 dias para frente.'
  if (m.includes('anuncio_invalido')) return 'Confira o dia e o horário do cadastro.'
  if (m.includes('anuncio_devagar')) return 'Espere alguns segundos antes de salvar de novo.'
  if (m.includes('anuncio_encerrado')) return 'Esse cadastro não está mais na lista.'
  if (m.includes('anuncio_seu')) return 'Esse cadastro é seu.'
  if (m.includes('ja_chamou')) return 'Você já chamou essa pessoa hoje. Ela recebeu o aviso.'
  if (m.includes('limite_chamadas')) return 'Você chegou no limite de 15 chamadas por dia.'
  if (m.includes('mural_fechado')) return 'O dono fechou o mural para recados novos.'
  if (m.includes('limite_recados')) return 'Você chegou no limite de recados por hoje (20 no total, 3 por perfil).'
  return 'A conexão caiu como a energia no dia 7. Tente de novo.'
}

/** Sessão do Supabase -> conta na tela (o resto do site lê a conta do estado em local.ts). */
export async function sincronizarConta(): Promise<import('./tipos').Perfil | null> {
  const { data, error: e1 } = await supabase().auth.getSession()
  if (e1) throw e1 // sem rede não é "sem conta"
  const uid = data.session?.user.id
  if (!uid) return null
  const { data: p, error } = await supabase().from('perfis').select('usuario,nome,avatar_url,bio,papel,criado_em,pioneiro_n').eq('id', uid).maybeSingle()
  if (error) throw error
  if (!p) return null
  return { usuario: p.usuario ?? '', nome: p.nome ?? '', avatar: p.avatar_url, bio: p.bio ?? '', papel: p.papel, criadoEm: p.criado_em, pioneiro: p.pioneiro_n ?? null }
}
/** como os votos da pessoa aparecem. Antes da migração 20261215160000 a função não existe: lê a coluna. */
export async function minhaVisibilidade(): Promise<import('../tierlist/tipos').Visibilidade> {
  const r = await supabase().rpc('minha_visibilidade')
  if (!r.error) return r.data ?? 'perguntar'
  const uid = (await supabase().auth.getSession()).data.session?.user.id
  const { data } = await supabase().from('perfis').select('voto_visibilidade').eq('id', uid ?? '').maybeSingle()
  return data?.voto_visibilidade ?? 'perguntar'
}
/** Brabos que a pessoa já deu (o contador do servidor já conta com eles): 't:<id>', 'c:<id>', 'tl:<slug>', 'tc:<id>' */
export async function meusBrabos(): Promise<Record<string, true>> {
  const { data } = await supabase().from('votos').select('topico,comentario').limit(2000)
  const r: Record<string, true> = {}
  for (const v of (data ?? []) as { topico: string | null; comentario: string | null }[]) r[v.topico ? `t:${v.topico}` : `c:${v.comentario}`] = true
  const { data: ap } = await supabase().from('tierlist_apoios').select('alvo').limit(2000)
  for (const a of (ap ?? []) as { alvo: string }[]) r[a.alvo] = true
  return r
}

// ---------- tierlists (migração 20261125000000_tierlists.sql) ----------
type TierRpc = import('../tierlist/tipos').Tier
export async function votarTier(tierlist: string, item: string, tier: TierRpc | null, anonimo: boolean) {
  const { error } = await supabase().rpc('votar_tier', { p_tierlist: tierlist, p_item: item, p_tier: tier, p_anonimo: anonimo })
  if (error) throw new Error(traduzir(error.message))
}
export async function definirVisibilidade(valor: import('../tierlist/tipos').Visibilidade, aplicarAosAntigos: boolean) {
  const { error } = await supabase().rpc('definir_visibilidade_voto', { p_valor: valor, p_aplicar_aos_antigos: aplicarAosAntigos })
  if (error) throw new Error(traduzir(error.message))
}
export async function sugerirTierlist(dados: { titulo: string; descricao: string; itens: string[] }) {
  const { data, error } = await supabase().rpc('sugerir_tierlist', { dados })
  if (error) throw new Error(traduzir(error.message))
  return data as string
}
export async function comentarTierlist(tierlist: string, corpo: string, pai: string | null) {
  const { data, error } = await supabase().rpc('comentar_tierlist', { p_tierlist: tierlist, p_corpo: corpo, p_pai: pai })
  if (error) throw new Error(traduzir(error.message))
  return data as string
}
export async function apoiarTierlist(alvo: string, ligar: boolean) {
  const { error } = await supabase().rpc('apoiar_tierlist', { p_alvo: alvo, ligar })
  if (error) throw new Error(traduzir(error.message))
}
/** quem votou num item (só votos visíveis; a view só responde para quem está logado). Por item: a lista inteira passaria do limite de 1000 linhas da API */
export async function votantes(tierlist: string, item: string) {
  const { data, error } = await supabase().from('tierlist_votantes').select('item,tier,usuario,criado_em').eq('tierlist', tierlist).eq('item', item).limit(1000)
  if (error) throw new Error(traduzir(error.message))
  return (data ?? []) as { item: string; tier: TierRpc; usuario: string; criado_em: string }[]
}
/** placar de agora (a página vem do cache e pode ainda não contar o voto da pessoa) */
export const placarAgora = (tierlist: string) => lerPlacar(supabase(), tierlist)
export async function meusVotos(tierlist: string) {
  const { data } = await supabase().from('tierlist_votos').select('item,tier,anonimo').eq('tierlist', tierlist)
  return (data ?? []) as { item: string; tier: TierRpc; anonimo: boolean }[]
}

// ---------- perfil: foto, avaliação e tags (migração 20261215130000_perfil_avaliacao_tags.sql) ----------
export type Marca = 'respeitoso' | 'inteligente' | 'prestativo' | 'negativo'
export interface AvaliacaoPerfil {
  total: number; media: number | null; notas: Record<'1' | '2' | '3' | '4' | '5', number>; marcas: Record<Marca, number>; tags: string[]
  minha: { nota: number; marcas: Marca[] } | null
}
export async function definirAvatar(url: string | null) {
  const { error } = await supabase().rpc('definir_avatar', { p_url: url })
  if (error) throw new Error(traduzir(error.message))
}
export async function avaliacaoPerfil(usuario: string): Promise<AvaliacaoPerfil | null> {
  const { data, error } = await supabase().rpc('avaliacao_perfil', { p_usuario: usuario })
  if (error) throw new Error(traduzir(error.message))
  return data
}
export async function avaliar(usuario: string, nota: number, marcas: Marca[]) {
  const { error } = await supabase().rpc('avaliar', { p_usuario: usuario, p_nota: nota, p_marcas: marcas })
  if (error) throw new Error(traduzir(error.message))
}
export async function tirarAvaliacao(usuario: string) {
  const { error } = await supabase().rpc('tirar_avaliacao', { p_usuario: usuario })
  if (error) throw new Error(traduzir(error.message))
}

// ---------- reações e recados (migração 20261217200000_reacoes_recados.sql) ----------
export type Reacao = 'curti' | 'valeu' | 'kkk' | 'aprendi' | 'sinistro'
export interface ReacoesDe { total: Record<string, Partial<Record<Reacao, number>>>; minhas: Record<string, Reacao> }
/** alvos 'c:<id>' (resposta) ou 'tc:<id>' (comentário de tierlist); com sessão, traz também a reação da pessoa */
export async function reacoesDe(alvos: string[]): Promise<ReacoesDe> {
  const { data, error } = await supabase().rpc('reacoes_de', { p_alvos: alvos })
  if (error) throw new Error(traduzir(error.message))
  return data as ReacoesDe
}
/** reacao null tira */
export async function reagir(alvo: string, reacao: Reacao | null) {
  const { error } = await supabase().rpc('reagir', { p_alvo: alvo, p_reacao: reacao })
  if (error) throw new Error(traduzir(error.message))
}
export interface Recado { id: number; texto: string; estado: 'publicado' | 'revisao'; criado_em: string; autor: Pick<Perfil, 'usuario' | 'avatar' | 'papel' | 'pioneiro'>; pode_apagar: boolean }
export interface Mural { total: number; mais: boolean; lista: Recado[]; /** dono fechou para recados novos (migração 20261217210000) */ fechado?: boolean }
export async function recadosDe(usuario: string, antes?: number): Promise<Mural> {
  const { data, error } = await supabase().rpc('recados_de', { p_usuario: usuario, p_antes: antes ?? null })
  if (error) throw new Error(traduzir(error.message))
  return data as Mural
}
export async function deixarRecado(usuario: string, texto: string) {
  const { data, error } = await supabase().rpc('deixar_recado', { p_usuario: usuario, p_texto: texto })
  if (error) throw new Error(traduzir(error.message))
  return data as { id: number; estado: 'publicado' | 'revisao' }
}
/** dono abre (false) ou fecha (true) o próprio mural para recados novos */
export async function fecharMural(fechar: boolean) {
  const { error } = await supabase().rpc('fechar_mural', { p_fechar: fechar })
  if (error) throw new Error(traduzir(error.message))
}

// ---- tags nas mensagens (migração 20261217220000_chat_reacoes_tags_visitas.sql) ----
export type TagMsg = 'pioneiro' | 'ativo' | 'bem_avaliado' | 'respeitoso' | 'inteligente' | 'prestativo'
export async function minhasTagsMsg(): Promise<{ escolhidas: TagMsg[]; ganhas: TagMsg[] }> {
  const { data, error } = await supabase().rpc('minhas_tags_msg')
  if (error) throw new Error(traduzir(error.message))
  return data ?? { escolhidas: [], ganhas: [] }
}
export async function escolherTagsMsg(tags: TagMsg[]) {
  const { error } = await supabase().rpc('escolher_tags_msg', { p_tags: tags })
  if (error) throw new Error(traduzir(error.message))
}

// ---- quem viu seu perfil: só conta visita de quem está logado; só o dono lê ----
export async function registrarVisita(usuario: string) { await supabase().rpc('registrar_visita', { p_usuario: usuario }) }
export interface Visitas { semana: number; total: number; mais: boolean; lista: (Pick<Perfil, 'usuario' | 'avatar' | 'papel' | 'pioneiro'> & { visto_em: string })[] }
export async function quemViuPerfil(antes?: string): Promise<Visitas> {
  const { data, error } = await supabase().rpc('quem_viu_perfil', { p_antes: antes ?? null })
  if (error) throw new Error(traduzir(error.message))
  return data ?? { semana: 0, total: 0, mais: false, lista: [] }
}
export async function apagarRecado(id: number) {
  const { error } = await supabase().rpc('apagar_recado', { p_id: id })
  if (error) throw new Error(traduzir(error.message))
}
