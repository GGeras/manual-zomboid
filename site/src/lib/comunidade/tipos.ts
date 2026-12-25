export type Papel = 'usuario' | 'moderador' | 'admin'
export type Ordem = 'quente' | 'novos' | 'semana' | 'sem-resposta'

export interface Perfil {
  usuario: string
  nome: string
  avatar: string | null
  bio: string
  papel: Papel
  criadoEm: string
  /** selo Dia 1: número de chegada (as primeiras contas); null/ausente = sem selo */
  pioneiro?: number | null
}
/** mini: miniatura do feed (WebP menor), só na 1ª imagem de tópicos novos */
export interface Imagem { url: string; alt: string; w: number; h: number; mini?: string }

/** Endereço para o feed: a miniatura, se vier do mesmo servidor da original (o banco só confere a url principal). */
export function srcFeed(i: Imagem) {
  if (!i.mini) return i.url
  try { return new URL(i.mini).origin === new URL(i.url).origin ? i.mini : i.url } catch { return i.url }
}
export interface Topico {
  id: string
  autor: Perfil
  categoria: string
  titulo: string
  corpo: string
  imagens: Imagem[]
  build: string | null
  dia: number | null
  episodio: string | null
  votos: number
  comentarios: number
  fixado: boolean
  travado: boolean
  resolvido: boolean
  criadoEm: string
  editadoEm: string | null
  /** tópico aberto sozinho pelo canal para um Short novo (id do vídeo no YouTube) */
  canal?: boolean
  video?: string | null
}
export interface Comentario {
  id: string
  topico: string
  pai: string | null
  autor: Perfil
  corpo: string
  imagens: Imagem[]
  votos: number
  melhor: boolean
  criadoEm: string
  editadoEm: string | null
}
export interface Filtro { ordem?: Ordem; categoria?: string; q?: string; build?: string; autor?: string; limite?: number; /** quantos pular (página seguinte do feed) */ pular?: number; /** NN do episódio do canal */ episodio?: string; /** tira os tópicos automáticos dos Shorts (feed principal e home: eles ficam só na aba Shorts) */ semShorts?: boolean }
/** Números do perfil e selos (site.md §4 v2): Sobrevivente = 1º post · Veterano = 30 dias · Resolveu = 10 melhores respostas */
export interface Numeros { topicos: number; comentarios: number; melhores: number; dias: number; /** selo Dia 1 (migração 20261217180000) */ dia1?: number | null }
export function selosDe(n: Numeros | null) {
  if (!n) return []
  const s: { id: string; nome: string; dica: string; n?: number }[] = []
  if (n.dia1) s.push({ id: 'dia1', nome: `Dia 1 · nº ${n.dia1}`, dica: 'Uma das primeiras contas da Comunidade', n: n.dia1 })
  if (n.topicos + n.comentarios > 0) s.push({ id: 'sobrevivente', nome: 'Sobrevivente', dica: 'Fez o primeiro post' })
  if (n.dias >= 30) s.push({ id: 'veterano', nome: 'Veterano', dica: '30 dias de Comunidade' })
  if (n.melhores >= 10) s.push({ id: 'resolveu', nome: 'Resolveu', dica: '10 melhores respostas' })
  return s
}
