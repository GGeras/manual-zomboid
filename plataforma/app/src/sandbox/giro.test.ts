import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { ladoVisivel, orientarSprites, quadrante } from './giro'

const S = 0, E = 1, N = 2, W = 3

describe('móvel nas 4 direções', () => {
  it('quadrante pela posição da câmera', () => {
    expect(quadrante(1, 1)).toBe(0)
    expect(quadrante(1, -1)).toBe(1)
    expect(quadrante(-1, -1)).toBe(2)
    expect(quadrante(-1, 1)).toBe(3)
  })
  it('girar o objeto troca o lado desenhado', () => {
    expect([0, 1, 2, 3].map((rot) => ladoVisivel(S, -rot * Math.PI / 2, 0))).toEqual([S, W, N, E])
  })
  it('girar a vista também: dando a volta aparecem as costas', () => {
    expect(ladoVisivel(S, 0, 2)).toBe(N)
    expect(ladoVisivel(E, 0, 2)).toBe(W)
  })
  it('mostra um só filho e vira a caixa para a câmera', () => {
    const movel = new THREE.Group()
    movel.userData.giros = { base: S }
    movel.add(new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group())
    const obj = new THREE.Group()
    obj.rotation.y = -Math.PI / 2
    obj.add(movel)
    orientarSprites(obj, 1)
    expect(movel.children.map((c) => c.visible)).toEqual([false, false, true, false])
    expect(movel.rotation.y + obj.rotation.y).toBeCloseTo(Math.PI / 2)
  })
})
