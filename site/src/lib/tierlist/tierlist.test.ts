import { describe, expect, it } from 'vitest'
import { comMudanca, comVotoLocal, filtrar, placar, porTipo, quadro, tierDaMedia } from './placar'
import { OFICIAIS } from './oficiais'
import { comDadosDoJogo } from './jogo'
import type { Tier, VotoTier } from './tipos'

const v = (item: string, tier: VotoTier['tier'], usuario: string | null = null): VotoTier => ({ item, tier, usuario, criadoEm: '' })
const itens = [{ id: 'a', nome: 'Alfa', icone: null }, { id: 'b', nome: 'Beta', icone: null }, { id: 'c', nome: 'Gama', icone: null }]

describe('placar das tierlists', () => {
  it('média vira o tier mais próximo', () => {
    expect(tierDaMedia(6)).toBe('S+'); expect(tierDaMedia(5.5)).toBe('S+'); expect(tierDaMedia(5.49)).toBe('S')
    expect(tierDaMedia(1.2)).toBe('D'); expect(tierDaMedia(3.5)).toBe('A')
  })
  it('conta votos por tier, separa visíveis de anônimos e deixa item sem voto fora das linhas', () => {
    const l = placar(itens, [v('a', 'S+', 'ana'), v('a', 'S'), v('a', 'S', 'bia'), v('b', 'D')])
    expect(l[0]).toMatchObject({ votos: 3, tier: 'S', anonimos: 1, visiveis: { 'S+': ['ana'], S: ['bia'] } })
    expect(l[0].porTier.S).toBe(2)
    const q = quadro(l)
    expect(q.tiers.find((t) => t.id === 'S')!.itens.map((x) => x.item.id)).toEqual(['a'])
    expect(q.semVotos.map((x) => x.item.id)).toEqual(['c'])
  })
  it('voto anônimo nunca expõe o nome', () => {
    const l = placar(itens, comVotoLocal([], { 'x::a': { tier: 'A', anonimo: true } }, 'eu', 'x'))
    expect(l[0].visiveis).toEqual({}); expect(l[0].anonimos).toBe(1)
  })
  it('o voto local da pessoa substitui o voto dela que veio do servidor (não conta duas vezes)', () => {
    const l = placar(itens, comVotoLocal([v('a', 'D', 'eu'), v('a', 'S', 'ana')], { 'x::a': { tier: 'S+', anonimo: false } }, 'eu', 'x'))
    expect(l[0].votos).toBe(2); expect(l[0].visiveis['S+']).toEqual(['eu'])
  })
  it('oficiais: ids únicos e nada de item repetido', () => {
    for (const t of OFICIAIS) expect(new Set(t.itens.map((i) => i.id)).size).toBe(t.itens.length)
  })
  it('oficiais: todo item tem ícone e grupo do jogo', () => {
    for (const t of OFICIAIS) {
      expect(t.itens.length).toBeGreaterThan(15)
      for (const i of t.itens) expect(i.icone, `${t.slug}/${i.id}`).toBeTruthy()
      const c = comDadosDoJogo(t)
      for (const i of c.itens) expect(c.grupos!.some((g) => g.id === i.grupo), `${t.slug}/${i.id}`).toBe(true)
    }
  })
})

describe('placar depois do meu voto (banco real)', () => {
  const v = (item: string, tier: Tier) => ({ item, tier, usuario: null, criadoEm: '' })
  it('voto novo entra na conta', () => {
    expect(comMudanca([v('a', 'S')], {}, { a: 'D' }).map((x) => x.tier).sort()).toEqual(['D', 'S'])
  })
  it('voto trocado sai de um tier e entra no outro, sem mudar o total', () => {
    expect(comMudanca([v('a', 'S'), v('a', 'B')], { a: 'S' }, { a: 'D' }).map((x) => x.tier).sort()).toEqual(['B', 'D'])
  })
  it('voto tirado sai; voto igual não muda nada', () => {
    expect(comMudanca([v('a', 'S'), v('b', 'A')], { a: 'S', b: 'A' }, { b: 'A' })).toEqual([v('b', 'A')])
  })
  it('placar agregado do banco (n votos por linha) dá o mesmo resultado que voto a voto', () => {
    const um = placar(itens, [v('a', 'S+'), v('a', 'S+'), v('a', 'D'), v('b', 'A')])
    const ag = placar(itens, [{ ...v('a', 'S+'), n: 2 }, v('a', 'D'), { ...v('b', 'A'), n: 1 }])
    expect(ag.map((l) => [l.votos, l.media, l.tier, l.anonimos, l.porTier['S+']])).toEqual(um.map((l) => [l.votos, l.media, l.tier, l.anonimos, l.porTier['S+']]))
  })
  it('mudança da pessoa tira 1 da linha agregada sem apagar os outros votos', () => {
    const r = comMudanca([{ ...v('a', 'S'), n: 3 }], { a: 'S' }, { a: 'D' })
    expect(r).toEqual([{ ...v('a', 'S'), n: 2 }, v('a', 'D')])
  })
})

describe('tela de voto', () => {
  const lista = [
    { id: 'm', nome: 'Machado de Bombeiro', icone: null, grupo: 'machados' },
    { id: 'n', nome: 'Faca de Cozinha', icone: null, grupo: 'laminas' },
    { id: 'o', nome: 'Faca de Caça', icone: null, grupo: 'laminas' },
    { id: 'p', nome: 'Sem tipo', icone: null },
  ]
  const l = placar(lista, [])
  const ids = (x: typeof l) => x.map((y) => y.item.id)
  it('busca sem acento, com as palavras em qualquer ordem', () => {
    expect(ids(filtrar(l, { busca: 'caca faca' }))).toEqual(['o'])
    expect(ids(filtrar(l, { busca: '  ' }))).toEqual(['m', 'n', 'o', 'p'])
  })
  it('filtra por tipo e por já ter votado', () => {
    const votei = (id: string) => id === 'n'
    expect(ids(filtrar(l, { grupo: 'laminas', status: 'falta' }, votei))).toEqual(['o'])
    expect(ids(filtrar(l, { status: 'votei' }, votei))).toEqual(['n'])
  })
  it('separa por tipo na ordem da lista, em ordem alfabética, sem tipo vazio e sem perder item', () => {
    const b = porTipo(l, [{ id: 'laminas', nome: 'Lâminas' }, { id: 'lancas', nome: 'Lanças' }, { id: 'machados', nome: 'Machados' }])
    expect(b.map((g) => [g.nome, ids(g.itens)])).toEqual([['Lâminas', ['o', 'n']], ['Machados', ['m']], ['', ['p']]])
  })
})
