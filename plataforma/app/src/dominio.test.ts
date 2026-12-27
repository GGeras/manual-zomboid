import { describe, expect, it } from 'vitest'
import { contarPorStatus, filaDePostagem, ordenar, proximasPostagens, rotulo } from './dominio'
import type { Episodio } from './tipos'

const ep = (slug: string, numero: number | null, status: Episodio['status'], serie: Episodio['serie'] = 'shorts'): Episodio => ({
  slug, ep: numero === null ? slug.slice(0, 8) : String(numero).padStart(2, '0'), numero, serie, tema: slug, responsavel: 'jose',
  status, build: null, fatos: [], titulo: null, youtube_id: null, arquivo: `roteiros/${slug}.md`, commit_sha: null, sincronizado_em: '',
})

describe('proximasPostagens', () => {
  const marcas = (r: Date[]) => r.map((d) => [d.getDate(), d.getHours(), d.getMinutes()])
  it('de manhã: 12h e 18h30 de hoje, depois amanhã', () => {
    expect(marcas(proximasPostagens(new Date(2026, 10, 23, 10, 0), 3))).toEqual([[23, 12, 0], [23, 18, 30], [24, 12, 0]])
  })
  it('entre os dois horários: começa às 18h30', () => {
    expect(marcas(proximasPostagens(new Date(2026, 10, 23, 13, 0), 1))).toEqual([[23, 18, 30]])
  })
  it('de noite: amanhã, inclusive fim de semana', () => {
    expect(marcas(proximasPostagens(new Date(2026, 10, 27, 19, 0), 2))).toEqual([[28, 12, 0], [28, 18, 30]])
  })
})

describe('ordenar e fila', () => {
  const eps = [ep('bases-01-quartel', null, 'final', 'bases'), ep('ep10-gerador', 10, 'final'), ep('ep09-agua', 9, 'publicado'), ep('ep07-carros', 7, 'final')]
  it('shorts pelo número, séries gravadas no fim', () => {
    expect(ordenar(eps).map((e) => e.slug)).toEqual(['ep07-carros', 'ep09-agua', 'ep10-gerador', 'bases-01-quartel'])
  })
  it('fila só com finais', () => {
    expect(filaDePostagem(eps).map((e) => e.slug)).toEqual(['ep07-carros', 'ep10-gerador', 'bases-01-quartel'])
  })
  it('contagem por status', () => {
    expect(contarPorStatus(eps)).toMatchObject({ final: 3, publicado: 1, rascunho: 0 })
  })
  it('rótulo curto da série gravada', () => {
    expect(rotulo({ ep: 'bases-01', serie: 'bases' })).toBe('B01')
  })
})
