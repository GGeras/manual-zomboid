import { describe, expect, it } from 'vitest'
import arquivo from '../../../canal/video3d-pontos.json'
import { AREAS, pontosDoCatalogo, situacaoDe } from './videoPontos'
import type { ItemCatalogo } from './tipos'

const item = (id: string, area: string, definicao: string, etapa = 'a revisar') =>
  ({ id: `camera.${id}`, nome: `Vídeo 3D: ${id}`, categoria: 'camera', etapa, parametros: JSON.stringify({ area, pergunta: '?', definicao }) }) as unknown as ItemCatalogo

describe('pontos do vídeo 3D', () => {
  it('situação pela revisão e pela definição', () => {
    expect(situacaoDe('a revisar', '')).toBe('a definir')
    expect(situacaoDe('a revisar', 'x')).toBe('a confirmar')
    expect(situacaoDe('anotado', 'x')).toBe('em trabalho')
    expect(situacaoDe('sem render', 'x')).toBe('conferir')
    expect(situacaoDe('aprovado', 'x')).toBe('definido')
    expect(situacaoDe('aprovado', '')).toBe('a definir')
  })
  it('monta na ordem das áreas e ignora outras categorias', () => {
    const outro = { id: 'objeto.x', categoria: 'objeto', parametros: '' } as ItemCatalogo
    expect(pontosDoCatalogo([item('b', 'Entrega', 'ok'), outro, item('a', 'Câmeras', '')]).map((p) => [p.nome, p.situacao]))
      .toEqual([['a', 'a definir'], ['b', 'a confirmar']])
  })
  it('o arquivo do canal só usa áreas conhecidas e ids únicos', () => {
    expect(arquivo.every((a) => AREAS.includes(a.area))).toBe(true)
    const ids = arquivo.flatMap((a) => a.pontos.map((p) => p.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
})
