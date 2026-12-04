import type { MapaMeta } from './tipos'

/** Pixel do mapa emendado -> ladrilho do lugar (chão, y = 0). Fórmula de pipeline/mapa_catalogo.mjs. */
export function pixelParaLadrilho(m: MapaMeta, px: number, py: number) {
  const P = [0, 1, 2].map((k) => m.O[k] + (m.R[k] * px) / m.ppu - (m.U[k] * py) / m.ppu)
  const t = -P[1] / m.D[1]
  return { x: P[0] + m.D[0] * t, z: P[2] + m.D[2] * t }
}
