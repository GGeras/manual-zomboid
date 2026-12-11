import { describe, expect, it } from 'vitest'
import { buscar } from './busca'
import type { Episodio, ItemCatalogo } from '../tipos'

const ep = { slug: 'ep14-fome', ep: 'EP14', titulo: 'Fome e sede', tema: 'fome', status: 'publicado' } as Episodio
const itens = [
  { id: 'movel.geladeira', nome: 'Geladeira', etapa: 'aprovado', mapa: null },
  { id: 'cenario.casa', nome: 'Casa da Fazenda', etapa: 'aprovado', mapa: {} },
] as unknown as ItemCatalogo[]

describe('busca rápida', () => {
  it('vazio lista os módulos', () => expect(buscar('', [ep], itens).every((r) => r.tipo === 'Módulo')).toBe(true))
  it('acha episódio, item e mapa sem acento', () => {
    expect(buscar('fome', [ep], itens)[0]).toMatchObject({ tipo: 'Episódio', para: '/episodios/ep14-fome' })
    expect(buscar('GELADEIRA', [ep], itens)[0]).toMatchObject({ tipo: 'Item', para: '/catalogo?id=movel.geladeira&cat=todas&prev=0' })
    expect(buscar('casa fazenda', [ep], itens)[0]).toMatchObject({ tipo: 'Mapa', para: '/mapas/cenario.casa' })
    expect(buscar('catalogo', [], [])[0]).toMatchObject({ tipo: 'Módulo', para: '/catalogo' })
  })
})
