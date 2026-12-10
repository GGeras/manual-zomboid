import { describe, expect, it } from 'vitest'
import { combina, comRecente, grupoDoItem, nomeCurto } from './catalogo'

const movel = { id: 'movel.furniture_tables_high_01_8', nome: 'Móvel (sprite do jogo): furniture_tables_high_01_8', categoria: 'movel', arquivo: 'assets/tiles/orient.js#furniture_tables_high_01_8' }
const bala = { id: 'objeto.bullets', nome: 'Objeto do jogo: Munição 9mm', categoria: 'objeto', arquivo: 'assets/pz/itens/Ammo.js#bullets' }

describe('catálogo na Sandbox', () => {
  it('encurta o nome', () => {
    expect(nomeCurto(movel)).toBe('Mesa alta · 8')
    expect(nomeCurto(bala)).toBe('Munição 9mm')
    expect(nomeCurto({ id: 'animal.cow', nome: 'Animal: cow', categoria: 'animal' })).toBe('Cow')
  })
  it('separa em grupos', () => {
    expect(grupoDoItem(movel)).toBe('Mesa alta')
    expect(grupoDoItem(bala)).toBe('Armas e munição')
    expect(grupoDoItem({ id: 'v', nome: 'Veículo do jogo: Carro (skin a1)', categoria: 'veiculo' })).toBe('Pinturas')
    expect(grupoDoItem({ id: 'z', nome: 'Zumbi: x', categoria: 'zumbi' })).toBeNull()
  })
  it('busca sem acento e por várias palavras', () => {
    expect(combina(bala, 'municao 9mm')).toBe(true)
    expect(combina(movel, 'mesa 8')).toBe(true)
    expect(combina(bala, 'mesa')).toBe(false)
  })
  it('recentes: o último usado vai para o começo, sem repetir', () => {
    expect(comRecente(['a', 'b'], 'b')).toEqual(['b', 'a'])
  })
})
