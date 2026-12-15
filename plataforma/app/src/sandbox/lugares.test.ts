import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { bordasDoChao } from './bordas'
import { lerCena } from './cena'
import { CERCAS, TEXTURAS_PAREDE, TEXTURAS_PISO, mouroes } from './montador'

// os 9 lugares do catálogo (projeto/pipeline/cenarios_sandbox.py) abrem na Central sem perder peça
const LUGARES = ['academia', 'casaDentro', 'estrada', 'fazenda', 'floresta', 'horta', 'lago', 'oficinaMetal', 'rua']

describe('lugares do catálogo na Sandbox', () => {
  it.each(LUGARES)('%s abre inteiro', (nome) => {
    const txt = readFileSync(`../../projeto/assets/sandbox/${nome}.cena.json`, 'utf8')
    const bruto = JSON.parse(txt), c = lerCena(txt)
    expect(c.encaixe).toBe(true)
    expect(c.pisos.length).toBe(bruto.pisos.length)
    expect(c.paredes.length).toBe(bruto.paredes.length)
    expect(c.paredes.filter((p) => p.corte).length).toBe(bruto.paredes.filter((p: { corte?: boolean }) => p.corte).length)
    const ficou = new Set(c.objetos.map((o) => o.uid))
    expect(bruto.objetos.filter((o: { uid: string }) => !ficou.has(o.uid)).map((o: { item: string; x: number; z: number }) => `${o.item} ${o.x},${o.z}`)).toEqual([])
    for (const p of c.pisos) expect(TEXTURAS_PISO[p.tex], p.tex).toBeDefined()
    for (const p of c.paredes) expect(TEXTURAS_PAREDE[p.tex], p.tex).toBeDefined()
    if (nome !== 'casaDentro') expect(bordasDoChao(c, (t) => t in CERCAS).size).toBeGreaterThan(0)   // na casa, a grama só encosta em concreto e parede
  })
  it('cerca tem mourão só em quina e ponta', () => {
    const p = (x: number, z: number, lado: 'n' | 'o') => ({ x, z, andar: 0, lado, tex: 'cerca_ripada' })
    expect(mouroes([p(0, 0, 'n'), p(1, 0, 'n'), p(2, 0, 'o')]).map((m) => `${m.x},${m.z}`).sort()).toEqual(['0,0', '2,0', '2,1'])
  })
})
