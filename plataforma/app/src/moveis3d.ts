import FAIXAS from './sandbox/faixas.json'

// Nota do móvel 3D: quanto o contorno do modelo em caixas bate com o desenho do jogo (0..1), medida por
// projeto/pipeline/pz/moveis3d.py e gravada em sandbox/faixas.json ([de, até, nota]).
const F = FAIXAS as unknown as Record<string, number[]>

/** Abaixo disso o Catálogo marca o móvel para revisão. */
export const NOTA_REVISAR = 0.8

/** Nota do móvel 3D do item, ou null (não é móvel ou não tem modelo 3D). */
export function nota3d(id: string): number | null {
  if (!id.startsWith('movel.')) return null
  return F[id.slice(6)]?.[2] ?? null
}

export const textoNota = (n: number) => n.toFixed(2).replace('.', ',')
