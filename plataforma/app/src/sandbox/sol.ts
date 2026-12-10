/**
 * Sol da Sandbox: a hora do dia define direção, altura, cor e força da luz.
 * Nasce no leste, passa pelo sul ao meio-dia e se põe no oeste; à noite fica a lua (fraca, azulada, do lado oposto).
 * `rumo` gira a bússola do cenário (graus): 0 = leste no +x do grid.
 * Cores e forças são escolha visual da Sandbox (não são números do jogo).
 */
import type { Luz } from './cena'

export const NASCER = 6
export const POR = 20
const ALTURA_MAX = 62   // graus, ao meio-dia solar

type Quadro = { h: number; sol: string; forca: number; ceu: string; chao: string; amb: number; tom: string; fundo: string }
/** Paleta ao longo do dia (interpolada entre quadros). */
const QUADROS: Quadro[] = [
  { h: 0, sol: '#8fa4d8', forca: 0.55, ceu: '#2a3858', chao: '#101016', amb: 0.5, tom: '#5c6688', fundo: '#0a0b10' },
  { h: 4.5, sol: '#8fa4d8', forca: 0.5, ceu: '#2c3858', chao: '#101016', amb: 0.5, tom: '#626c8c', fundo: '#0c0d12' },
  { h: 6, sol: '#ff9a5a', forca: 0.9, ceu: '#c08a78', chao: '#2e2620', amb: 0.6, tom: '#d8b0a0', fundo: '#1a1513' },
  { h: 8, sol: '#ffd6a8', forca: 1.8, ceu: '#c8d8e8', chao: '#4a4236', amb: 0.95, tom: '#f2e6d8', fundo: '#181716' },
  { h: 13, sol: '#fff6e8', forca: 2.3, ceu: '#d4e4f4', chao: '#5a5040', amb: 1.1, tom: '#ffffff', fundo: '#191816' },
  { h: 18, sol: '#ffcf96', forca: 1.9, ceu: '#d8c4a8', chao: '#4a3e30', amb: 0.9, tom: '#f4dcc0', fundo: '#1b1714' },
  { h: 20, sol: '#ff8a4a', forca: 0.9, ceu: '#b07868', chao: '#2a221e', amb: 0.55, tom: '#d0a088', fundo: '#1a1412' },
  { h: 21.5, sol: '#8fa4d8', forca: 0.55, ceu: '#303c5a', chao: '#101016', amb: 0.52, tom: '#667090', fundo: '#0c0d12' },
  { h: 24, sol: '#8fa4d8', forca: 0.55, ceu: '#2a3858', chao: '#101016', amb: 0.5, tom: '#5c6688', fundo: '#0a0b10' },
]

const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16))
const mistura = (a: string, b: string, t: number) =>
  '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('')

export type EstadoSol = Omit<Quadro, 'h'> & {
  /** Direção DE ONDE vem a luz (unitária, y para cima). */
  dir: [number, number, number]
  /** Altura em graus (lua quando noite). */
  altura: number
  noite: boolean
}

export const normalizarHora = (h: number) => ((h % 24) + 24) % 24

export function estadoSol(hora: number, rumo = 0): EstadoSol {
  const h = normalizarHora(hora)
  const i = QUADROS.findIndex((q) => q.h > h)
  const a = QUADROS[i - 1], b = QUADROS[i]
  const t = (h - a.h) / (b.h - a.h)
  const q = {
    sol: mistura(a.sol, b.sol, t), ceu: mistura(a.ceu, b.ceu, t), chao: mistura(a.chao, b.chao, t),
    tom: mistura(a.tom, b.tom, t), fundo: mistura(a.fundo, b.fundo, t),
    forca: a.forca + (b.forca - a.forca) * t, amb: a.amb + (b.amb - a.amb) * t,
  }
  const noite = h < NASCER || h > POR
  // fração do arco (sol de dia; lua à noite, do POR ao NASCER seguinte)
  const f = noite ? normalizarHora(h - POR) / (24 - (POR - NASCER)) : (h - NASCER) / (POR - NASCER)
  const altura = Math.max(noite ? 20 : 4, Math.sin(Math.PI * f) * (noite ? 45 : ALTURA_MAX))
  // azimute: leste (0°) → sul (90°) → oeste (180°); a bússola gira com o rumo
  const az = ((f * 180 + rumo) * Math.PI) / 180
  const el = (altura * Math.PI) / 180
  const dir: [number, number, number] = [Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)]
  return { ...q, dir, altura, noite }
}

/** Nome do período, para quem lê `luz` (versões antigas, render). */
export function luzDaHora(hora: number): Luz {
  const h = normalizarHora(hora)
  if (h < NASCER - 0.5 || h >= POR + 1) return 'noite'
  if (h >= POR - 2.5 || h < NASCER + 1.5) return 'entardecer'
  return 'dia'
}
/** Hora padrão dos cenários antigos (só tinham `luz`). */
export const HORA_DA_LUZ: Record<Luz, number> = { dia: 13, entardecer: 18.75, noite: 23 }

export const formatarHora = (h: number) => {
  const m = Math.round(normalizarHora(h) * 60) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}
