import { describe, expect, it } from 'vitest'
import { encaixarPorta, ehPorta } from './portas'

// porta_casa_e do jogo: 0,78 de largura, 1,93 de altura, 0,057 de espessura, centrada na origem
const casa = { min: [-0.3917, 0, -0.0287] as [number, number, number], max: [0.3917, 1.9272, 0.0287] as [number, number, number] }

describe('portas do catálogo na parede', () => {
  it('só portas de casa (não portões de cerca)', () => {
    expect(ehPorta('cenario.porta_casa_e')).toBe(true)
    expect(ehPorta('cenario.porta_cerca_12')).toBe(false)
    expect(ehPorta('movel.carpentry_01_48')).toBe(false)
  })
  it('vão do tamanho da malha e porta no meio da borda, nos 4 sentidos', () => {
    const casos = [
      { rot: 0, parede: { x: 3, z: 5, lado: 'n' }, centro: [3.5, 5] },
      { rot: 1, parede: { x: 4, z: 5, lado: 'o' }, centro: [4, 5.5] },
      { rot: 2, parede: { x: 3, z: 6, lado: 'n' }, centro: [3.5, 6] },
      { rot: 3, parede: { x: 3, z: 5, lado: 'o' }, centro: [3, 5.5] },
    ] as const
    for (const k of casos) {
      const e = encaixarPorta({ x: 3, z: 5, rot: k.rot, andar: 0 }, casa, 0, 0.012)
      expect(e.parede).toEqual(k.parede)
      expect(e.vao.largura).toBeCloseTo(0.7834)
      expect(e.vao.topo).toBeCloseTo(1.9392)
      expect(e.pos[0]).toBeCloseTo(k.centro[0])
      expect(e.pos[1]).toBeCloseTo(0.012)
      expect(e.pos[2]).toBeCloseTo(k.centro[1])
    }
  })
  it('malha fora do centro e deitada no eixo z (lado W) também encaixa', () => {
    const w = { min: [0.1, -0.2, -0.5] as [number, number, number], max: [0.16, 1.8, 0.4] as [number, number, number] }
    const e = encaixarPorta({ x: 0, z: 0, rot: 0, andar: 1 }, w, 2.9, 0.012)
    expect(e.parede).toEqual({ x: 0, z: 0, lado: 'o' })
    expect(e.vao.largura).toBeCloseTo(0.9)
    expect(e.vao.topo).toBeCloseTo(2.012)
    // centro da malha (0.13, -0.05) cai em (0, 0.5); base no piso do andar
    expect(e.pos[0] + 0.13).toBeCloseTo(0)
    expect(e.pos[2] - 0.05).toBeCloseTo(0.5)
    expect(e.pos[1] - 0.2).toBeCloseTo(2.912)
  })
})
