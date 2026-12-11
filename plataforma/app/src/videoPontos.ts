// Pontos de configuração dos vídeos 3D (aba Câmeras). O texto vem de canal/video3d-pontos.json, que entra no catálogo
// (categoria `camera`, texto em `parametros`); a definição escrita no site vira anotação, e aprovar = definido.
import type { ItemCatalogo } from './tipos'

export const AREAS = ['Câmeras', 'Imagem', 'Cenário', 'Personagem', 'Ação e efeitos', 'Áudio', 'Texto e telas', 'Entrega']

export const SITUACOES = ['a definir', 'a confirmar', 'em trabalho', 'conferir', 'definido'] as const
export type Situacao = (typeof SITUACOES)[number]

export type Ponto = { item: ItemCatalogo; nome: string; area: string; pergunta: string; definicao: string; situacao: Situacao }

/** Situação do ponto, a partir da etapa da revisão e de haver ou não definição escrita. */
export function situacaoDe(etapa: ItemCatalogo['etapa'], definicao: string): Situacao {
  if (etapa === 'anotado') return 'em trabalho'
  if (etapa === 'sem render' || etapa === 'para conferir') return 'conferir'   // texto mudou depois da anotação
  if (etapa === 'aprovado' && definicao) return 'definido'
  return definicao ? 'a confirmar' : 'a definir'
}

export function pontosDoCatalogo(itens: ItemCatalogo[]): Ponto[] {
  return itens.filter((i) => i.categoria === 'camera').flatMap((item) => {
    let d: { area?: string; pergunta?: string; definicao?: string }
    try { d = JSON.parse(item.parametros) as typeof d } catch { return [] }
    const definicao = d.definicao ?? ''
    return [{ item, nome: item.nome.replace(/^Vídeo 3D:\s*/, ''), area: d.area ?? 'Outros', pergunta: d.pergunta ?? '', definicao, situacao: situacaoDe(item.etapa, definicao) }]
  }).sort((a, b) => AREAS.indexOf(a.area) - AREAS.indexOf(b.area) || a.nome.localeCompare(b.nome, 'pt-BR'))
}
