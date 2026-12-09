import { describe, expect, it } from 'vitest'
import { alternarNicho, chaveNicho, limparNicho, NICHOS_BASE, opcoesNichos } from './nichos'

describe('nichos', () => {
  it('compara sem acento nem caixa', () => expect(chaveNicho(' Cerâmica e Vidro ')).toBe('ceramica e vidro'))
  it('limpa o texto digitado', () => { expect(limparNicho('  Vidro   soprado ')).toBe('Vidro soprado'); expect(limparNicho('   ')).toBeNull() })
  it('opções: base + usados, sem repetir', () => {
    const o = opcoesNichos([['ceramica e vidro', 'Fundição'], ['Fundição']])
    expect(o.filter((n) => chaveNicho(n) === 'ceramica e vidro')).toHaveLength(1)
    expect(o).toContain('Fundição'); expect(o.filter((n) => n === 'Fundição')).toHaveLength(1)
    expect(o.slice(0, NICHOS_BASE.length)).toEqual(NICHOS_BASE)
  })
  it('alterna', () => {
    expect(alternarNicho(['Pesca'], 'Couro')).toEqual(['Pesca', 'Couro'])
    expect(alternarNicho(['Pesca', 'Couro'], 'pesca')).toEqual(['Couro'])
  })
})
