/// <reference types="node" />
import { describe, expect, it, vi } from 'vitest'
vi.mock('../supabase', () => ({ supabase: {} }))
import { arquivoDoTake, briefing, mover, pastaDoRoteiro, type Roteiro, type Take } from './roteiros'

const r: Roteiro = { id: 'r1', titulo: 'Perdido na Mata', ideia: 'Ele se perde.', status: 'rascunho', atualizado_em: '', criado_em: '' }
const take = (id: string, ordem: number, nome: string, extra: Partial<Take> = {}): Take => ({ id, nome, ordem, nota: null, miniatura: null, origem_id: null, atualizado_em: '', ...extra })

describe('roteiros', () => {
  it('mover troca com o vizinho e ignora fora dos limites', () => {
    expect(mover(['a', 'b', 'c'], 0, 1)).toEqual(['b', 'a', 'c'])
    expect(mover(['a', 'b', 'c'], 2, -1)).toEqual(['a', 'c', 'b'])
    expect(mover(['a', 'b'], 0, -1)).toEqual(['a', 'b'])
    expect(mover(['a', 'b'], 1, 1)).toEqual(['a', 'b'])
  })
  it('nomes de pasta e arquivo sem acento, numerados', () => {
    expect(pastaDoRoteiro(r)).toBe('projeto/roteiros-3d/perdido-na-mata')
    expect(arquivoDoTake({ nome: 'Clareira à noite' }, 2)).toBe('take-02-clareira-a-noite.cena.json')
  })
  it('briefing segue a ordem, diz a origem e marca take sem nota', () => {
    const b = briefing(r, [take('t2', 2, 'Rio', { nota: 'Atravessa o rio.' }), take('t1', 1, 'Trilha', { origem_id: 'base' })], (id) => (id === 'base' ? 'Mata base' : undefined))
    expect(b.indexOf('Take 1 — Trilha')).toBeLessThan(b.indexOf('Take 2 — Rio'))
    expect(b).toContain('cópia de "Mata base"')
    expect(b).toContain('take-01-trilha.cena.json')
    expect(b).toContain('Atravessa o rio.')
    expect(b).toContain('(sem nota')
  })
})

// o mesmo texto sai do sandbox_roteiro.py (roteiro.md); exemplo gerado por ele
import { readFileSync } from 'node:fs'
describe('briefing igual ao do sandbox_roteiro.py', () => {
  it('confere com briefing.exemplo.md', () => {
    const esperado = readFileSync(new URL('./briefing.exemplo.md', import.meta.url), 'utf-8').replace(/\r\n/g, '\n')
    const b = briefing(r, [take('a', 1, 'Trilha', { origem_id: 'base' }), take('b', 2, 'Rio', { nota: 'Atravessa o rio.' })], (id) => (id === 'base' ? 'Mata base' : undefined))
    expect(b).toBe(esperado)
  })
})

import { proximoPasso } from './roteiros'
describe('próximo passo', () => {
  it('segue as etapas', () => {
    expect(proximoPasso({ status: 'rascunho', takes: [] }).acao).toBe('novo-take')
    expect(proximoPasso({ status: 'rascunho', takes: [take('a', 1, 'A', { nota: 'x' }), take('b', 2, 'B')] }).texto).toBe('Escrever o que acontece no take 2')
    expect(proximoPasso({ status: 'rascunho', takes: [take('a', 1, 'A', { nota: 'x' })] }).acao).toBe('pronto')
    expect(proximoPasso({ status: 'pronto', takes: [] }).acao).toBe('entregar')
  })
})
