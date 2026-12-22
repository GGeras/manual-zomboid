import { describe, expect, it } from 'vitest'
import { formatoDe, vale } from './espacos'

describe('espaços', () => {
  it('curta e teaser são cinema; o resto é dicas', () => {
    expect(['curta-site', 'teaser-diario', 'ep14-cozinhar', 'bases-01-quartel'].map(formatoDe)).toEqual(['cinema', 'cinema', 'dicas', 'dicas'])
  })
  it('escopo da regra por espaço', () => {
    expect(vale('geral', 'minecraft')).toBe(true)
    expect(vale('zomboid', 'cinema')).toBe(true)
    expect(vale('zomboid', 'minecraft')).toBe(false)
    expect(vale('dicas', 'cinema')).toBe(false)
  })
})
