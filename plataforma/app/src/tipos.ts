export const STATUS = ['rascunho', 'validado', 'aprovado', 'final', 'publicado'] as const
export type Status = (typeof STATUS)[number]

export type Membro = {
  id: number
  nome: string
  github: string
  papel: 'dono' | 'socio'
}

export type Episodio = {
  slug: string
  ep: string
  numero: number | null
  serie: 'shorts' | 'bases'
  tema: string
  responsavel: string | null
  status: Status
  build: string | null
  fatos: string[]
  titulo: string | null
  youtube_id: string | null
  arquivo: string
  commit_sha: string | null
  sincronizado_em: string
}

export type Fato = {
  id: string
  texto: string
  build: string | null
  fonte: string | null
  eps: string[]
}

export type Entrega = {
  id: string
  slug: string | null
  ep: string
  tipo: 'previa' | 'final'
  versao: number | null
  link_video: string | null
  link_capa: string | null
  autor: string | null
  duracao: string | null
  resumo: string | null
  criado_em: string
}

/** Etapa do item no catálogo (view `catalogo`), da que pede mais ação para a que pede menos. */
export const ETAPAS = ['anotado', 'sem render', 'para conferir', 'a revisar', 'aprovado'] as const
export type Etapa = (typeof ETAPAS)[number]

/** Estado de uma anotação (view `catalogo_notas`). */
export type EstadoNota = 'anotada' | 'sem render' | 'para conferir' | 'resolvida'

/** Linha da view `catalogo`: item do repo + resumo das anotações. */
export type ItemCatalogo = {
  id: string
  nome: string
  categoria: string
  arquivo: string
  parametros: string
  episodios: string[]
  hash: string
  versao: number
  previa: 'imagem' | 'video' | 'audio'
  previa_path: string | null
  previa_hash: string | null
  /** Último sync da main que trouxe o item; ficou para trás = saiu do catalogo.json (ver foraDoCatalogo). */
  sincronizado_em: string
  notas_total: number
  notas_abertas: number
  notas_anotadas: number
  notas_sem_render: number
  notas_para_conferir: number
  nota_ultima_em: string | null
  etapa: Etapa
  aprovado_em: string | null
  aprovado_por: string | null
  /** Só cenários: dados do lugar (registro de lugares de gravação) e elementos do catálogo que ele usa. */
  lugar: LugarInfo | null
  /** Só cenários com mapa renderizado: conversão pixel -> mundo. */
  mapa: MapaMeta | null
}

export type LugarInfo = { lugar?: string; codigo?: string; episodios?: string; status?: string; proximo?: string; usa: string[] }
export type V3 = [number, number, number]
/** pipeline/mapa_catalogo.mjs: pixel (px, py) -> P = O + R*px/ppu - U*py/ppu; chão em P + D*t, t = -P.y/D.y. */
export type MapaMeta = { largura: number; altura: number; ppu: number; O: V3; R: V3; U: V3; D: V3
  /** Luz do ambiente (10/12): caminhos no storage das versões noite e sol baixo (a prévia principal é o sol alto). */
  luz?: { noite?: string; solBaixo?: string } }
/** Ponto de uma anotação no mapa: pixel do mapa e ladrilho do lugar. */
export type PontoMapa = { px: number; py: number; x: number; z: number }

export type NotaCatalogo = {
  id: string
  item_id: string
  hash: string
  versao: number
  nota: string
  tempo: number | null
  criado_em: string
  resolvida: boolean
  resolvida_em: string | null
  autor_nome: string
  resolvida_por_nome: string | null
  estado: EstadoNota
  sessao_id: string | null
  ponto: PontoMapa | null
}

/** Sessão de revisão do catálogo (tabela `catalogo_sessoes`). */
export type SessaoRevisao = {
  id: string
  autor: number
  titulo: string
  iniciada_em: string
  encerrada_em: string | null
  membros: { nome: string } | null
}
