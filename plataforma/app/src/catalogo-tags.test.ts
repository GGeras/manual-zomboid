import { describe, expect, it } from 'vitest'
import { ERROS, comTag, lerErro, lerTag, tagDoErro } from './catalogo-tags'

describe('erros comuns', () => {
  it('todo erro aponta para uma etiqueta que existe', () => {
    for (const e of ERROS) expect(tagDoErro(e), e.id).not.toBeNull()
  })
  it('a nota do erro volta a ser lida como etiqueta + erro', () => {
    const e = ERROS.find((x) => x.id === 'anim-fraca')!
    const nota = comTag(tagDoErro(e), `${e.texto}. Golpe sem peso.`)
    expect(nota).toBe('[Animação] Animação certa, mas fraca. Golpe sem peso.')
    expect(lerTag(nota).tag?.id).toBe('animacao')
    expect(lerErro(nota)?.id).toBe('anim-fraca')
  })
  it('"Animação errada" não é confundida com "certa, mas fraca"', () => {
    expect(lerErro('[Animação] Animação errada: era chute')?.id).toBe('anim-errada')
  })
  it('nota livre não tem erro', () => {
    expect(lerErro('[Pés / chão] sobe 2 cm')).toBeNull()
  })
})
