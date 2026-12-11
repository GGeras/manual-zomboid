import { describe, expect, it } from 'vitest'
import { ERROS, comTag, errosDa, lerErro, lerMarca, lerTag, notaDeMarca, tagDoErro, tagsDa, partesDa, comParte, lerParte } from './catalogo-tags'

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

describe('etiquetas por categoria', () => {
  it('objeto não tem animação nem velocidade', () => {
    const ids = tagsDa('objeto').map((t) => t.id)
    expect(ids).not.toContain('animacao')
    expect(ids).not.toContain('velocidade')
    expect(errosDa('objeto').map((e) => e.id)).not.toContain('anim-errada')
  })
  it('textura tem malha/textura e ambientação, sem animação nem posição', () => {
    const ids = tagsDa('textura').map((t) => t.id)
    expect(ids).toContain('malha')
    expect(ids).toContain('ambiente')
    expect(ids).not.toContain('animacao')
    expect(ids).not.toContain('posicao')
    expect(errosDa('textura').map((e) => e.id)).toContain('textura')
  })
  it('som tem volume e não tem pose', () => {
    const ids = tagsDa('som').map((t) => t.id)
    expect(ids).toContain('volume')
    expect(ids).not.toContain('pose')
  })
  it('todo erro de uma categoria aponta para etiqueta da mesma categoria', () => {
    for (const c of ['personagem', 'zumbi', 'animal', 'animacao', 'acao', 'efeito', 'cenario', 'textura', 'clima', 'objeto', 'veiculo', 'modelo', 'movel', 'vegetacao', 'tela', 'som']) {
      const tags = tagsDa(c).map((t) => t.id)
      for (const e of errosDa(c)) expect(tags, `${c}/${e.id}`).toContain(e.tag)
    }
  })
})

describe('marcas duplicado / ruído', () => {
  it('duplicado volta com o item e o porquê', () => {
    const nota = notaDeMarca('duplicado', 'animal.cow', 'mesma malha')
    expect(nota).toBe('[Duplicado] de animal.cow — mesma malha')
    expect(lerMarca(nota)).toEqual({ marca: 'duplicado', alvo: 'animal.cow', porque: 'mesma malha' })
  })
  it('ruído sem detalhe', () => {
    expect(lerMarca(notaDeMarca('ruido', 'Sobra de teste', ''))).toEqual({ marca: 'ruido', alvo: 'Sobra de teste', porque: '' })
  })
  it('ajuste comum não é marca', () => {
    expect(lerMarca('[Escala] maior')).toBeNull()
  })
})

describe('móvel 3D e partes por tipo', () => {
  it('móvel tem forma 3D, face e apoio; objeto não', () => {
    const m = tagsDa('movel').map((t) => t.id)
    expect(m).toEqual(expect.arrayContaining(['forma3d', 'face', 'apoio', 'ocupacao']))
    expect(tagsDa('objeto').map((t) => t.id)).not.toContain('forma3d')
    expect(errosDa('movel').some((e) => e.id === 'esticada')).toBe(true)
  })
  it('parte entra no fim, troca e sai com o mesmo clique', () => {
    expect(partesDa('movel')).toContain('Tampo / cima')
    expect(partesDa('som')).not.toContain('Tampo / cima')
    let t = comParte('Textura esticada.', 'Lado')
    expect(t).toBe('Textura esticada. Parte: Lado.')
    t = comParte(t, 'Tampo / cima')
    expect(t).toBe('Textura esticada. Parte: Tampo / cima.')
    expect(lerParte(t)).toBe('Tampo / cima')
    expect(comParte(t, 'Tampo / cima')).toBe('Textura esticada.')
  })
})
