'use client'
// Leituras e controles do painel de moderação (migração 20261215100000_painel_moderacao.sql).
// O banco confere o papel em cada função: moderador/admin lê; os Ajustes só o admin muda.
import { supabase, traduzir, type Metricas } from './cliente-real'

async function chamar<T>(nome: string, args: Record<string, unknown> = {}): Promise<T> {
  const { data, error } = await supabase().rpc(nome, args)
  if (error) throw new Error(traduzir(error.message))
  return data as T
}

export type Par = { nome: string; n: number }
export interface Dia { dia: string; visitas: number; visitantes: number; contas: number; posts: number; votos: number }
export interface Resumo {
  dias: number; contas: number; contas_novas: number; contas_hoje: number; ativos_1d: number; ativos_7d: number; ativos_30d: number; escreveram: number
  suspensos: number; equipe: number; topicos: number; topicos_periodo: number; topicos_canal: number; comentarios: number; comentarios_periodo: number
  brabos: number; brabos_periodo: number; votos_tier: number; votos_tier_periodo: number; coment_tier: number; chat_periodo: number; denuncias_abertas: number; em_revisao: number
  visitas: number; visitantes: number; sessoes: number; visitas_hoje: number; visitantes_hoje: number; online: number; serie: Dia[]
  funil: { visitantes: number; comunidade: number; abriram_entrar: number; criaram_conta: number; escreveram_ou_votaram: number }
  metas: Metricas
}
export interface Pagina { caminho: string; titulo: string | null; visitas: number; visitantes: number; segundos: number | null; rolagem: number | null }
export interface Acessos {
  visitas: number; visitantes: number; novos: number; recorrentes: number; sessoes: number; paginas_por_sessao: number | null; rejeicao: number | null
  duracao_sessao: number | null; tempo_pagina: number | null; rolagem: number | null; logados: number | null; app: number | null
  paginas: Pagina[]; secoes: { nome: string; visitas: number; visitantes: number; segundos: number | null }[]
  entradas: { caminho: string; n: number }[]; saidas: { caminho: string; n: number }[]; origens: Par[]; sites: Par[]
  dispositivos: Par[]; navegadores: Par[]; sistemas: Par[]; idiomas: Par[]; fusos: Par[]; telas: Par[]
  horas: { hora: number; n: number }[]; semana: { dia: number; n: number }[]; eventos: Record<string, number>
  buscas: Par[]; links_externos: Par[]; compartilhados: Par[]
  agora: { caminho: string; origem: string; dispositivo: string | null; conta: boolean; visto_em: string }[]
  ultimos: { caminho: string; origem: string; dispositivo: string | null; navegador: string | null; sistema: string | null; fuso: string | null; conta: boolean; segundos: number | null; criado_em: string }[]
}
export interface TopicoTop { id: string; titulo: string; categoria: string; canal: boolean; votos: number; comentarios: number; criado_em: string; autor: string | null; visitas: number }
export interface Comunidade {
  categorias: { slug: string; nome: string; cor: string; topicos: number; topicos_periodo: number; respostas_periodo: number; visitas: number }[]
  topicos_top: TopicoTop[]; sem_resposta: { id: string; titulo: string; categoria: string; criado_em: string; autor: string | null }[]
  primeira_resposta_min: number | null
  autores: { usuario: string; papel: string; topicos: number; respostas: number; escritos: number; brabos: number; melhores: number }[]
  votantes: { usuario: string; brabos: number; tier: number; total: number }[]
  tierlists: { slug: string; titulo: string; tipo: string; estado: string; votos: number; comentarios: number; apoios: number; votantes: number; votos_periodo: number; anonimos: number; visitas: number; lideres: { nome: string; tier: string; votos: number }[] }[]
  horas_post: { hora: number; n: number }[]; com_imagem: number; resolvidos: number; fixados: { id: string; titulo: string }[]; travados: { id: string; titulo: string }[]
}
export interface PainelModeracao {
  denuncias_periodo: number; por_motivo: Par[]; por_estado: Record<string, number>; resolucao_horas: number | null; aberta_mais_antiga: string | null
  acoes_moderador: { quem: string; total: number; acoes: Record<string, number> }[]; acoes_tipo: Par[]
  mais_denunciados: { usuario: string; n: number; procedentes: number; suspenso_ate: string | null }[]
  denunciantes: { usuario: string; n: number; improcedentes: number }[]
  suspensos: { usuario: string; suspenso_ate: string; motivo: string | null }[]; equipe: { usuario: string; papel: string }[]
  palavras: { termo: string; n: number }[]; revisao: Record<'topicos' | 'respostas' | 'comentarios_tierlist' | 'sugestoes' | 'chat', number>; ocultos: number
  suspeitas: { usuario: string; criado_em: string; acoes: number; com_link: number; denuncias: number }[]
}
export interface Sistema {
  banco_bytes: number; tabelas: { nome: string; linhas: number; bytes: number }[]; arquivos: { n: number; bytes: number }
  jobs: { nome: string; quando: string; ativo: boolean; ultima: { status: string; inicio: string; segundos: number; msg: string } | null; falhas_7d: number }[]
  logins: { senha: number; outros: number; entraram_24h: number; entraram_7d: number }
  ajustes: { pausada: boolean; cadastro_fechado: boolean; aviso: string | null; webhook_discord: boolean; chat_fechado: boolean; chat_intervalo: number }
  ultimo_video: string | null; erros: { msg: string; caminho: string | null; n: number; ultimo: string }[]
}
export interface UsuarioLinha {
  usuario: string | null; nome: string; papel: 'usuario' | 'moderador' | 'admin'; criado_em: string; suspenso_ate: string | null; avatar_url: string | null
  topicos: number; respostas: number; chat: number; votos: number; brabos: number; denunciado: number; notas: number; ultima: string | null; ultimo_login: string | null
}
export interface UsuarioFicha {
  usuario: string; nome: string; papel: UsuarioLinha['papel']; bio: string | null; avatar_url: string | null; criado_em: string; suspenso_ate: string | null
  login: string; ultimo_login: string | null; selos: unknown
  numeros: Record<'topicos' | 'respostas' | 'coment_tier' | 'brabos_dados' | 'votos_tier' | 'brabos_recebidos' | 'denuncias_feitas' | 'chat', number>
  conteudo: { alvo: string; tipo: string; texto: string; estado: string; votos: number; criado_em: string; link: string }[]
  denuncias: { motivo: string; estado: string; criado_em: string; alvo: string; por: string | null }[]
  historico: { quem: string | null; acao: string; alvo: string; motivo: string | null; quando: string }[]
  notas: { texto: string; criado_em: string; autor: string | null }[]
}
export interface ConteudoLinha {
  alvo: string; tipo: string; titulo: string | null; texto: string; estado: string; votos: number; respostas: number | null
  fixado: boolean | null; travado: boolean | null; canal: boolean; criado_em: string; autor: string | null; link: string; denuncias: number
}

export const painelResumo = (dias: number) => chamar<Resumo>('painel_resumo', { p_dias: dias })
export const painelAcessos = (dias: number) => chamar<Acessos>('painel_acessos', { p_dias: dias })
export const painelComunidade = (dias: number) => chamar<Comunidade>('painel_comunidade', { p_dias: dias })
export const painelModeracao = (dias: number) => chamar<PainelModeracao>('painel_moderacao', { p_dias: dias })
export const painelSistema = () => chamar<Sistema>('painel_sistema')
export const usuariosAdmin = (busca: string, ordem: string, limite = 50, offset = 0) =>
  chamar<{ total: number; itens: UsuarioLinha[] }>('usuarios_admin', { p_busca: busca || null, p_ordem: ordem, p_limite: limite, p_offset: offset })
export const usuarioDetalhe = (usuario: string) => chamar<UsuarioFicha>('usuario_detalhe', { p_usuario: usuario })
export const conteudoAdmin = (tipo: string, estado: string, busca: string, limite = 60) =>
  chamar<ConteudoLinha[]>('conteudo_admin', { p_tipo: tipo, p_estado: estado, p_busca: busca || null, p_limite: limite })
export const anotar = (usuario: string, texto: string) => chamar<void>('anotar', { p_usuario: usuario, p_texto: texto })
export const advertir = (usuario: string, texto: string) => chamar<void>('advertir', { p_usuario: usuario, p_texto: texto })
export const limparUsuario = (usuario: string, acao: 'ocultar' | 'apagar', motivo?: string) =>
  chamar<number>('limpar_usuario', { p_usuario: usuario, p_acao: acao, p_motivo: motivo ?? null })
export type ChaveAjuste = 'comunidade_pausada' | 'cadastro_fechado' | 'aviso_comunidade' | 'discord_webhook' | 'chat_fechado' | 'chat_intervalo'
export const definirAjuste = (chave: ChaveAjuste, valor: string) =>
  chamar<void>('definir_ajuste', { p_chave: chave, p_valor: valor })

// ---- chat (migração 20261215120000_chat.sql) ----
export interface PainelChat {
  mensagens: number; pessoas: number; hoje: number; ultima_hora: number; revisao: number; ocultas: number; denuncias: number
  salas: Par[]; horas: { hora: number; n: number }[]; falantes: { usuario: string; n: number; tiradas: number; ultima: string }[]
}
export interface MensagemAdmin { id: number; sala: string; usuario: string; papel: string; texto: string; estado: string; criado_em: string; denuncias: number }
export const painelChat = (dias: number) => chamar<PainelChat>('painel_chat', { p_dias: dias })
export const chatAdmin = (sala: string, estado: string, busca: string) => chamar<MensagemAdmin[]>('chat_admin', { p_sala: sala || null, p_estado: estado, p_busca: busca || null, p_limite: 200 })

// ---- avaliações (migração 20261215130000_perfil_avaliacao_tags.sql) ----
export interface AvaliacaoAdmin { usuario: string; nota: number; marcas: string[]; em: string; conta_criada?: string }
export const avaliacoesAdmin = (usuario: string) =>
  chamar<{ resumo: { total: number; media: number | null; tags: string[]; marcas: Record<string, number> }; recebidas: AvaliacaoAdmin[]; feitas: AvaliacaoAdmin[] }>('avaliacoes_admin', { p_usuario: usuario })
export const apagarAvaliacao = (de: string, para: string, motivo?: string) => chamar<void>('apagar_avaliacao', { p_de: de, p_para: para, p_motivo: motivo ?? null })
