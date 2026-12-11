import { describe, expect, it } from 'vitest'
import { estadoNota, lerTagRegra } from './regras'

describe('notas das regras', () => {
  it('lê a etiqueta', () => {
    expect(lerTagRegra('[Caro] resumir a seção 4')).toMatchObject({ tag: { id: 'caro' }, texto: 'resumir a seção 4' })
    expect(lerTagRegra('sem etiqueta').tag).toBeNull()
  })
  it('estado: aberta enquanto a seção não muda; mudou depois; resolvida', () => {
    const h = (a: string) => ({ 'CLAUDE.md#x': 'novo' } as Record<string, string>)[a]
    expect(estadoNota({ alvo: 'CLAUDE.md#x', hash: 'novo', resolvida: false }, h)).toBe('aberta')
    expect(estadoNota({ alvo: 'CLAUDE.md#x', hash: 'velho', resolvida: false }, h)).toBe('mudou')
    expect(estadoNota({ alvo: 'CLAUDE.md#x', hash: 'velho', resolvida: true }, h)).toBe('resolvida')
  })
})
