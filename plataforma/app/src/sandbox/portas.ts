/**
 * Porta do catálogo na parede: a porta vai para a borda do ladrilho (lado do giro) e a parede abre um vão
 * do tamanho da própria malha (caixa medida do modelo, nada de número fixo). Puro: só contas.
 */
import type { Lado, Objeto } from './cena'

/** Portas 3D do jogo (assets/pz/portas.js); portões de cerca ficam de fora (não entram em parede). */
export const ehPorta = (item: string) => /^cenario\.porta_(?!cerca)/.test(item)

/** Caixa da malha no espaço dela (já na escala escolhida), sem giro. */
export type Caixa = { min: [number, number, number]; max: [number, number, number] }
/** Vão na parede: largura ao longo da borda (centrada) e topo acima da base da parede. */
export type Vao = { largura: number; topo: number }
export type Encaixe = {
  parede: { x: number; z: number; lado: Lado }
  vao: Vao
  /** posição do grupo do objeto (centro da malha no meio da borda, base rente ao piso) */
  pos: [number, number, number]
}

/**
 * Onde a porta encaixa. Costas da malha (lado fino, -z ou -x da malha) giradas pelo rot dizem a borda:
 * rot 0 = norte (borda z do ladrilho), 1 = leste (x+1), 2 = sul (z+1), 3 = oeste (x). `piso` = topo do chão do andar.
 */
export function encaixarPorta(o: Pick<Objeto, 'x' | 'z' | 'rot' | 'andar'>, c: Caixa, base: number, piso: number): Encaixe {
  const sx = c.max[0] - c.min[0], sy = c.max[1] - c.min[1], sz = c.max[2] - c.min[2]
  const cx = (c.min[0] + c.max[0]) / 2, cz = (c.min[2] + c.max[2]) / 2
  const t = (-o.rot * Math.PI) / 2
  const cos = Math.round(Math.cos(t)), sin = Math.round(Math.sin(t))
  const gira = (x: number, z: number): [number, number] => [x * cos + z * sin, -x * sin + z * cos]
  const larguraLocal = sx >= sz
  const [dx, dz] = gira(larguraLocal ? 0 : -1, larguraLocal ? -1 : 0)
  const largura = larguraLocal ? sx : sz
  let parede: Encaixe['parede'], ex: number, ez: number
  if (dz !== 0) { parede = { x: o.x, z: o.z + (dz > 0 ? 1 : 0), lado: 'n' }; ex = o.x + 0.5; ez = parede.z }
  else { parede = { x: o.x + (dx > 0 ? 1 : 0), z: o.z, lado: 'o' }; ex = parede.x; ez = o.z + 0.5 }
  const [ox, oz] = gira(cx, cz)
  return { parede, vao: { largura, topo: piso + sy }, pos: [ex - ox, base + piso - c.min[1], ez - oz] }
}

export const chaveBorda = (x: number, z: number, andar: number, lado: Lado) => `${andar}|${x}|${z}|${lado}`
