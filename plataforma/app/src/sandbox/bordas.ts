/**
 * Emenda do terreno como no mapa do jogo: o piso natural de cima invade a borda do vizinho com o desenho do próprio jogo
 * (blends_natural: base + 1..4 = canto, + 8..15 = beira em 2 versões). Mesma conta do projeto/cena.js bordasDoChao().
 */
import type { Cena } from './cena'

const BORDA: Record<string, [string, number]> = {
  terra_batida: ['01', 96], terra: ['01', 64], terra_escura: ['01', 64], tx_terra_grama_0: ['01', 80],
  areia: ['01', 0], agua: ['02', 0], grama_seca: ['01', 48], grama: ['01', 16],
}
const ORDEM = Object.keys(BORDA)
const RECEBE = new Set([...ORDEM, 'asfalto', 'cascalho'])

export function bordasDoChao(c: Pick<Cena, 'pisos' | 'paredes'>, ehCerca: (tex: string) => boolean) {
  const piso = new Map(c.pisos.filter((p) => p.andar === 0).map((p) => [`${p.x},${p.z}`, p.tex]))
  const muro = new Set(c.paredes.filter((p) => p.andar === 0 && !ehCerca(p.tex)).map((p) => `${p.x},${p.z},${p.lado}`))
  const usos = new Map<string, { ordem: number; tiles: [number, number][] }>()
  for (const [q, tex] of piso) {
    if (!RECEBE.has(tex)) continue
    const [x, z] = q.split(',').map(Number)
    const viz = new Map<string, Set<string>>()
    const lados: [string, number, number, string][] = [['N', 0, -1, `${x},${z},n`], ['W', -1, 0, `${x},${z},o`], ['E', 1, 0, `${x + 1},${z},o`], ['S', 0, 1, `${x},${z + 1},n`]]
    for (const [l, dx, dz, m] of lados) {
      const t = piso.get(`${x + dx},${z + dz}`)
      if (!t || !BORDA[t] || ORDEM.indexOf(t) <= ORDEM.indexOf(tex) || muro.has(m) || String(BORDA[t]) === String(BORDA[tex])) continue
      if (!viz.has(t)) viz.set(t, new Set())
      viz.get(t)!.add(l)
    }
    for (const [t, v] of viz) {
      const [folha, base] = BORDA[t], ordem = ORDEM.indexOf(t)
      const canto = v.size === 2 ? ([[1, 'N', 'W'], [2, 'S', 'E'], [3, 'W', 'S'], [4, 'N', 'E']] as const).find(([, a, b]) => v.has(a) && v.has(b)) : undefined
      const quais: number[] = canto ? [canto[0]] : ([[8, 'N'], [9, 'W'], [10, 'E'], [11, 'S']] as const).filter(([, l]) => v.has(l)).map(([k]) => k + ((x * 7 + z * 13) % 2) * 4)
      for (const k of quais) {
        const nome = `blends_natural_${folha}_${base + k}`
        if (!usos.has(nome)) usos.set(nome, { ordem, tiles: [] })
        usos.get(nome)!.tiles.push([x, z])
      }
    }
  }
  return usos
}
