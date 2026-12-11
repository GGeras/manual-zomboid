/**
 * Projeção dos sprites do jogo (igual ao projeto/tiles.js): a câmera do jogo olha de (1, .82, 1);
 * cada sprite é "pintado" numa forma 3D com UV = posição do vértice na tela do jogo.
 * Piso e parede são planos: a projeção vira um mapeamento afim e fica certa de qualquer ângulo.
 */
import * as THREE from 'three'

export const K = Math.SQRT2 / 128                                    // mundo por pixel do sprite
export const DIR_JOGO = new THREE.Vector3(1, 0.82, 1).normalize()    // = DIR do engine.js
export const RT = new THREE.Vector3(1, 0, -1).normalize()            // direita da tela
export const UP = new THREE.Vector3(0, 1, 0).addScaledVector(DIR_JOGO, -DIR_JOGO.y).normalize()   // cima da tela
/** Altura de uma parede do jogo (tiles.js WALL_H ≈ 2,45). */
export const ALTURA_PAREDE_JOGO = (192 * K) / UP.y

export type SpriteTile = { tex: THREE.Texture; w: number; h: number }

/** UV da projeção do jogo; posições relativas ao centro do ladrilho, no chão. */
export function projetarUV(g: THREE.BufferGeometry, s: Pick<SpriteTile, 'w' | 'h'>) {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2), v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    uv[i * 2] = (s.w / 2 + v.dot(RT) / K) / s.w
    uv[i * 2 + 1] = 1 - (s.h - 32 - v.dot(UP) / K) / s.h
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  return g
}

/** Altura da caixa para caber o desenho inteiro (tiles.js autoH). */
export function alturaCaixa(y0: number, h: number, w = 0.9, d = 0.9) {
  const back = new THREE.Vector3(-w / 2, 0, -d / 2).dot(UP)
  return Math.max(0.04, ((h - 32 - y0) * K - back) / UP.y + 0.03)
}

// ---------- piso e parede: pela repetição do desenho do jogo ----------
// No sprite (128×256) o piso se repete a cada 128×64 px, centrado em (63, 224). A face de uma parede tem 64 px
// de largura: x 60→124 na borda N, x 66→2 na W (o que passa disso é a espessura), com 193,5 px de altura.
// Mapear a repetição no ladrilho faz o desenho de um tile continuar no do lado, sem degrau nem fresta.
const PE = 195, QUEDA = 32, ALTO = 193.5
const gravar = (g: THREE.BufferGeometry, s: Pick<SpriteTile, 'w' | 'h'>, px: (v: THREE.Vector3) => [number, number]) => {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2), v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    const [x, y] = px(v.fromBufferAttribute(p, i))
    uv[i * 2] = x / s.w
    uv[i * 2 + 1] = 1 - y / s.h
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  return g
}

/** Piso: ladrilho de 1×1 centrado na origem. */
export const uvPiso = (g: THREE.BufferGeometry, s: Pick<SpriteTile, 'w' | 'h'>) =>
  gravar(g, s, (v) => [63 + (v.x - v.z) * 64, 224 + (v.x + v.z) * 32])

/** Parede na borda N ('n') ou W ('o'), posições relativas ao centro do ladrilho; `altura` = altura da parede inteira. */
export const uvParede = (g: THREE.BufferGeometry, s: Pick<SpriteTile, 'w' | 'h'>, lado: 'n' | 'o', altura: number) =>
  gravar(g, s, (v) => {
    const u = (lado === 'n' ? v.x : v.z) + 0.5
    return [lado === 'n' ? 60 + u * 64 : 66 - u * 64, PE + u * QUEDA - (v.y / altura) * ALTO]
  })

