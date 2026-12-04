import { describe, expect, it } from 'vitest'
import { pixelParaLadrilho } from './mapa'

describe('pixelParaLadrilho', () => {
  it('anda pelo raio da câmera até o chão', () => {
    // câmera olhando reto para baixo: R = +x, U = -z (cima da tela = -z), D = -y; O = (0, 5, 0)
    const m = { largura: 100, altura: 100, ppu: 10, O: [0, 5, 0], R: [1, 0, 0], U: [0, 0, -1], D: [0, -1, 0] } as const
    expect(pixelParaLadrilho({ ...m, O: [...m.O], R: [...m.R], U: [...m.U], D: [...m.D] }, 30, 20)).toEqual({ x: 3, z: 2 })
  })
})
