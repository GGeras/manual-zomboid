// Tipos da cópia de projeto/ceu.js (céu 360° pintado em código; ver o cabeçalho de lá).
import type * as THREE from 'three'
export type Ceu = {
  nome: string; uso: string; topo: string; horizonte: string; chao: string; curva: number
  sol: { azim: number; elev: number; cor: string; disco: number; brilho: number; halo: number; lua?: boolean }
  nuvens: { cobertura: number; cor: string; sombra: string; escala: number; maciez: number }
  estrelas: number
  bruma: { cor: string; altura: number; forca: number }
}
export const CEUS: Record<string, Ceu>
export function direcao(azim: number, elev: number): [number, number, number]
export function pintarCeu(tela: HTMLCanvasElement, c: Ceu, op?: { largura?: number; sol?: { azim: number; elev: number } }): HTMLCanvasElement
export function texturaCeu(three: typeof THREE, id: string | Ceu, op?: { largura?: number; sol?: { azim: number; elev: number }; tela?: HTMLCanvasElement }): THREE.CanvasTexture
export function aplicarCeu(three: typeof THREE, scene: THREE.Scene, id: string | Ceu, op?: { largura?: number; sol?: { azim: number; elev: number } }): THREE.CanvasTexture
