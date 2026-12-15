// As tierlists oficiais do canal (reserva quando o banco não responde). Itens = todos os do jogo, com ícone,
// gerados de referencias/dados-do-jogo por ferramentas/dados_jogo/tierlists_site.py (jogo.json + migração *_tierlists_jogo.sql).
import { listaDoJogo } from './jogo'
import type { Tierlist } from './tipos'

const base = { tipo: 'oficial' as const, autor: null, apoios: 0, comentarios: 0, votos: 0, criadoEm: '2026-11-25T12:00:00Z' }
const itens = (slug: string) => (listaDoJogo(slug)?.itens ?? []).map(({ id, nome, icone }) => ({ id, nome, icone }))

export const OFICIAIS: Tierlist[] = [
  { ...base, slug: 'armas-corpo-a-corpo', titulo: 'Melhor arma corpo a corpo', descricao: 'Todas as armas corpo a corpo do jogo, por tipo, com mãos, peso e dano. Qual você leva quando a horda chega?', itens: itens('armas-corpo-a-corpo') },
  { ...base, slug: 'armas-de-fogo', titulo: 'Melhor arma de fogo', descricao: 'Todas as armas de fogo, com dano, peso, alcance e barulho. Qual vale a munição?', itens: itens('armas-de-fogo') },
  { ...base, slug: 'mochilas', titulo: 'Melhor mochila ou bolsa', descricao: 'Capacidade, redução de peso e peso de cada uma. Qual merece as suas costas?', itens: itens('mochilas') },
  { ...base, slug: 'profissoes', titulo: 'Melhor profissão (build)', descricao: 'O que cada profissão dá: pontos, habilidades, traços e receitas. Com qual você sobrevive mais?', itens: itens('profissoes') },
  { ...base, slug: 'tracos', titulo: 'Traços que valem os pontos', descricao: 'Todos os traços da criação de personagem, com o custo e o texto do jogo. Quais valem os pontos?', itens: itens('tracos') },
]
