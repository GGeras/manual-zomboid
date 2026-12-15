export type Papel = 'usuario' | 'moderador' | 'admin'
export type Ordem = 'quente' | 'novos' | 'semana' | 'sem-resposta'

export interface Perfil {
  usuario: string
  nome: string
  avatar: string | null
  bio: string
  papel: Papel
  criadoEm: string
}
export interface Imagem { url: string; alt: string; w: number; h: number }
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
export interface Filtro { ordem?: Ordem; categoria?: string; q?: string; build?: string; autor?: string; limite?: number; /** quantos pular (página seguinte do feed) */ pular?: number; /** NN do episódio do canal */ episodio?: string }
/** Números do perfil e selos (site.md §4 v2): Sobrevivente = 1º post · Veterano = 30 dias · Resolveu = 10 melhores respostas */
export interface Numeros { topicos: number; comentarios: number; melhores: number; dias: number }
export function selosDe(n: Numeros | null) {
  if (!n) return []
  const s: { id: string; nome: string; dica: string }[] = []
  if (n.topicos + n.comentarios > 0) s.push({ id: 'sobrevivente', nome: 'Sobrevivente', dica: 'Fez o primeiro post' })
  if (n.dias >= 30) s.push({ id: 'veterano', nome: 'Veterano', dica: '30 dias de Comunidade' })
  if (n.melhores >= 10) s.push({ id: 'resolveu', nome: 'Resolveu', dica: '10 melhores respostas' })
  return s
}
