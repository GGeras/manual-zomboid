/**
 * Montador: Cena (JSON) -> Three.js. Sem DOM: serve ao editor e, depois, ao render.
 * Itens do catálogo entram por `modelo(obj)`; sem modelo, caixa no tamanho ocupado (marcador provisório).
 */
import * as THREE from 'three'
import type { Cena, Luz, Objeto, Parede } from './cena'
import { tamanhoGirado } from './cena'

export const ALTURA_ANDAR = 3
export const ALTURA_PAREDE = 2.7
export const ESPESSURA_PAREDE = 0.12
const PORTA = { base: 0, topo: 2.1, largura: 0.8 }
const JANELA = { base: 0.9, topo: 2.0, largura: 0.8 }

/** Texturas de teste (cor chapada). As do jogo entram depois, pelo mesmo id. */
export const TEXTURAS_PISO: Record<string, { nome: string; cor: string }> = {
  grama: { nome: 'Grama', cor: '#4f6b34' },
  terra: { nome: 'Terra', cor: '#6b5236' },
  asfalto: { nome: 'Asfalto', cor: '#3a3a3c' },
  concreto: { nome: 'Concreto', cor: '#8b8a85' },
  madeira: { nome: 'Madeira', cor: '#8a6440' },
  ladrilho: { nome: 'Ladrilho', cor: '#c9c3b4' },
}
export const TEXTURAS_PAREDE: Record<string, { nome: string; cor: string }> = {
  tijolo: { nome: 'Tijolo', cor: '#8c4a36' },
  reboco: { nome: 'Reboco', cor: '#d8d0bd' },
  madeira: { nome: 'Madeira', cor: '#7a5a3a' },
  cerca: { nome: 'Cerca', cor: '#6f6a5f' },
}
/** Cor e altura do marcador provisório por categoria do catálogo. */
export const MARCADOR: Record<string, { cor: string; altura: number }> = {
  movel: { cor: '#b08850', altura: 0.9 },
  objeto: { cor: '#c9b46a', altura: 0.4 },
  veiculo: { cor: '#5a7fa8', altura: 1.5 },
  animal: { cor: '#a8785a', altura: 0.8 },
  personagem: { cor: '#6f8f4a', altura: 1.8 },
  zumbi: { cor: '#7d8f6a', altura: 1.8 },
  modelo: { cor: '#9a8fb0', altura: 1 },
}
const marcador = (cat: string) => MARCADOR[cat] ?? { cor: '#999999', altura: 0.6 }

export type OpcoesMontagem = {
  /** Andar em edição: os de cima somem, os de baixo ficam. */
  andarVisivel?: number
  /** Mesh do catálogo; null = marcador. */
  modelo?: (o: Objeto) => THREE.Object3D | null
  selecionado?: string | null
}

const cacheMat = new Map<string, THREE.MeshStandardMaterial>()
function material(cor: string) {
  let m = cacheMat.get(cor)
  if (!m) { m = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.9 }); cacheMat.set(cor, m) }
  return m
}

export function montarCena(c: Cena, op: OpcoesMontagem = {}): THREE.Group {
  const raiz = new THREE.Group()
  raiz.name = 'cena'
  const topo = op.andarVisivel ?? c.andares - 1

  // pisos: um InstancedMesh por textura e andar
  const grupos = new Map<string, { andar: number; tex: string; tiles: { x: number; z: number }[] }>()
  for (const p of c.pisos) {
    if (p.andar > topo) continue
    const k = `${p.andar}|${p.tex}`
    if (!grupos.has(k)) grupos.set(k, { andar: p.andar, tex: p.tex, tiles: [] })
    grupos.get(k)!.tiles.push(p)
  }
  const geoPiso = new THREE.BoxGeometry(1, 0.05, 1)
  const m4 = new THREE.Matrix4()
  for (const g of grupos.values()) {
    const cor = TEXTURAS_PISO[g.tex]?.cor ?? '#777777'
    const im = new THREE.InstancedMesh(geoPiso, material(cor), g.tiles.length)
    g.tiles.forEach((t, i) => im.setMatrixAt(i, m4.makeTranslation(t.x + 0.5, g.andar * ALTURA_ANDAR + 0.025, t.z + 0.5)))
    im.receiveShadow = true
    im.name = `piso:${g.andar}:${g.tex}`
    raiz.add(im)
  }

  // paredes
  for (const p of c.paredes) if (p.andar <= topo) raiz.add(montarParede(p))

  // objetos
  for (const o of c.objetos) {
    if (o.andar > topo) continue
    const g = new THREE.Group()
    g.name = `obj:${o.uid}`
    g.userData = { uid: o.uid }
    const { w, d } = tamanhoGirado(o)
    g.position.set(o.x + w / 2, o.andar * ALTURA_ANDAR + 0.05, o.z + d / 2)
    g.rotation.y = -o.rot * (Math.PI / 2)
    const real = op.modelo?.(o)
    let altura = marcador(o.categoria).altura
    if (real) {
      g.add(real)
      altura = new THREE.Box3().setFromObject(real).max.y
    } else {
      const mk = marcador(o.categoria)
      const caixa = new THREE.Mesh(new THREE.BoxGeometry(o.w * 0.9, mk.altura, o.d * 0.9), material(mk.cor))
      caixa.position.y = mk.altura / 2
      caixa.castShadow = caixa.receiveShadow = true
      // frente (rot 0 = -z) marcada, para ver o giro
      const frente = new THREE.Mesh(new THREE.BoxGeometry(o.w * 0.5, 0.06, 0.06), material('#efe5cf'))
      frente.position.set(0, mk.altura + 0.03, -o.d * 0.45)
      g.add(caixa, frente)
    }
    if (o.uid === op.selecionado) g.add(contorno(o, altura))
    raiz.add(g)
  }
  return raiz
}

function contorno(o: Objeto, h: number) {
  const box = new THREE.Box3(new THREE.Vector3(-o.w / 2, 0, -o.d / 2), new THREE.Vector3(o.w / 2, h + 0.1, o.d / 2))
  const helper = new THREE.Box3Helper(box, new THREE.Color('#ff3d55'))
  helper.name = 'selecao'
  return helper
}

/** Parede numa borda; porta/janela = peças em volta do vão. */
export function montarParede(p: Parede): THREE.Group {
  const g = new THREE.Group()
  g.name = `parede:${p.andar}:${p.x}:${p.z}:${p.lado}`
  g.userData = { parede: { x: p.x, z: p.z, lado: p.lado, andar: p.andar } }
  const mat = material(TEXTURAS_PAREDE[p.tex]?.cor ?? '#888888')
  const y0 = p.andar * ALTURA_ANDAR
  // peças no eixo local x (comprimento 1), depois gira para 'o'
  const pecas: { x0: number; x1: number; y0: number; y1: number }[] = []
  const vao = p.abertura === 'porta' ? PORTA : p.abertura === 'janela' ? JANELA : null
  if (!vao) pecas.push({ x0: 0, x1: 1, y0: 0, y1: ALTURA_PAREDE })
  else {
    const a = (1 - vao.largura) / 2, b = a + vao.largura
    pecas.push({ x0: 0, x1: a, y0: 0, y1: ALTURA_PAREDE }, { x0: b, x1: 1, y0: 0, y1: ALTURA_PAREDE })
    pecas.push({ x0: a, x1: b, y0: vao.topo, y1: ALTURA_PAREDE })
    if (vao.base > 0) pecas.push({ x0: a, x1: b, y0: 0, y1: vao.base })
  }
  for (const q of pecas) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(q.x1 - q.x0, q.y1 - q.y0, ESPESSURA_PAREDE), mat)
    m.position.set((q.x0 + q.x1) / 2, (q.y0 + q.y1) / 2, 0)
    m.castShadow = m.receiveShadow = true
    g.add(m)
  }
  if (p.abertura === 'janela') {
    const vidro = new THREE.Mesh(
      new THREE.BoxGeometry(JANELA.largura, JANELA.topo - JANELA.base, 0.02),
      new THREE.MeshStandardMaterial({ color: '#9fc4d8', transparent: true, opacity: 0.35 }),
    )
    vidro.position.set(0.5, (JANELA.base + JANELA.topo) / 2, 0)
    g.add(vidro)
  }
  g.position.set(p.x, y0, p.z)
  if (p.lado === 'o') g.rotation.y = -Math.PI / 2
  return g
}

/** Luzes do ambiente (dia, entardecer, noite). Sombra do sol cobre o terreno. */
export function montarLuz(c: Pick<Cena, 'luz' | 'largura' | 'profundidade'>): THREE.Group {
  const cfg: Record<Luz, { ceu: string; chao: string; amb: number; sol: string; forca: number; alt: number }> = {
    dia: { ceu: '#cfe0f0', chao: '#5a5040', amb: 1.1, sol: '#fff4e0', forca: 2.2, alt: 1.4 },
    entardecer: { ceu: '#e0a878', chao: '#3a3028', amb: 0.7, sol: '#ffb070', forca: 1.8, alt: 0.35 },
    noite: { ceu: '#24304a', chao: '#0c0c10', amb: 0.35, sol: '#9fb0d8', forca: 0.5, alt: 1.0 },
  }
  const l = cfg[c.luz]
  const g = new THREE.Group()
  g.name = 'luz'
  g.add(new THREE.HemisphereLight(l.ceu, l.chao, l.amb))
  const sol = new THREE.DirectionalLight(l.sol, l.forca)
  const r = Math.max(c.largura, c.profundidade)
  sol.position.set(c.largura / 2 - r * 0.6, r * l.alt, c.profundidade / 2 - r * 0.4)
  sol.target.position.set(c.largura / 2, 0, c.profundidade / 2)
  sol.castShadow = true
  sol.shadow.mapSize.set(2048, 2048)
  Object.assign(sol.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 0.5, far: r * 4 })
  sol.shadow.bias = -0.0005
  g.add(sol, sol.target)
  return g
}

export const COR_FUNDO: Record<Luz, string> = { dia: '#191816', entardecer: '#1d1714', noite: '#0b0c10' }
