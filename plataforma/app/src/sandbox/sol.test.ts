import { describe, expect, it } from 'vitest'
import { estadoSol, formatarHora, luzDaHora } from './sol'
import { lerCena, novaCena } from './cena'

describe('sol', () => {
  it('nasce no leste, passa pelo sul e se põe no oeste', () => {
    expect(estadoSol(6.2).dir[0]).toBeGreaterThan(0.9)        // leste = +x
    expect(estadoSol(13).dir[2]).toBeGreaterThan(0.4)         // sul = +z
    expect(estadoSol(19.8).dir[0]).toBeLessThan(-0.9)         // oeste = -x
  })
  it('meio-dia é mais alto e mais forte que o amanhecer', () => {
    expect(estadoSol(13).altura).toBeGreaterThan(estadoSol(7).altura)
    expect(estadoSol(13).forca).toBeGreaterThan(estadoSol(6.5).forca)
  })
  it('à noite fica a lua, fraca', () => {
    const n = estadoSol(23)
    expect(n.noite).toBe(true)
    expect(n.forca).toBeLessThan(estadoSol(13).forca / 3)
  })
  it('rumo gira a direção', () => {
    const [x, , z] = estadoSol(6.2, 90).dir
    expect(Math.abs(x)).toBeLessThan(0.2)
    expect(z).toBeGreaterThan(0.9)
  })
  it('período e hora formatada', () => {
    expect(luzDaHora(13)).toBe('dia')
    expect(luzDaHora(19.5)).toBe('entardecer')
    expect(luzDaHora(2)).toBe('noite')
    expect(formatarHora(18.75)).toBe('18:45')
  })
  it('cena antiga (só luz) ganha hora; nova guarda hora e rumo', () => {
    const velha = { ...novaCena(), luz: 'noite' } as Record<string, unknown>
    delete velha.hora; delete velha.rumo
    expect(lerCena(JSON.stringify(velha)).hora).toBe(23)
    const c = lerCena(JSON.stringify({ ...novaCena(), hora: 7.5, rumo: 450 }))
    expect([c.hora, c.rumo, c.luz]).toEqual([7.5, 90, 'dia'])
  })
})
