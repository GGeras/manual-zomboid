import { describe, expect, it } from 'vitest'
import { arvore, lugarDoItem, procura } from './grupos'

const cadeira = { id: 'movel.furniture_seating_indoor_01_8', nome: 'Móvel (sprite do jogo): furniture_seating_indoor_01_8', categoria: 'movel' }
const presunto = { id: 'objeto.ham', nome: 'Objeto do jogo: Presunto', categoria: 'objeto' }
const novo = { id: 'objeto.inventado', nome: 'Objeto do jogo: Coisa', categoria: 'objeto' }

describe('grupos da Sandbox', () => {
  it('lê grupo e subgrupo do mapa; o que for novo cai em Outros', () => {
    expect(lugarDoItem(cadeira)).toEqual(['Móveis', 'Assentos'])
    expect(lugarDoItem(presunto)).toEqual(['Comida e bebida', 'Carnes, peixes e ovos'])
    expect(lugarDoItem(novo)).toEqual(['Outros', 'objeto'])
  })
  it('monta a árvore na ordem dos grupos', () => {
    expect(arvore([novo, presunto, cadeira]).map((g) => [g.grupo, g.n])).toEqual([['Móveis', 1], ['Comida e bebida', 1], ['Outros', 1]])
  })
  it('a busca acha pelo grupo', () => {
    expect(procura(cadeira, 'assentos')).toBe(true)
    expect(procura(presunto, 'carnes presunto')).toBe(true)
    expect(procura(presunto, 'cadeira')).toBe(false)
  })
})
