/**
 * Montador: Cena (JSON) -> Three.js. Sem DOM: serve ao editor e, depois, ao render.
 * Itens do catálogo entram por `modelo(obj)`; sem modelo, caixa no tamanho ocupado (marcador provisório).
 */
import * as THREE from 'three'
import { orientarSprites } from './giro'
import type { Cena, Objeto, Parede } from './cena'
import { tamanhoGirado } from './cena'
import { estadoSol } from './sol'
import { ALTURA_PAREDE_JOGO, projetarUV, type SpriteTile } from './projecao'

/** Andar = altura de uma parede do jogo, como no tiles.js (2º andar em WALL_H). */
export const ALTURA_PAREDE = ALTURA_PAREDE_JOGO
export const ALTURA_ANDAR = ALTURA_PAREDE_JOGO
export const ESPESSURA_PAREDE = 0.06
const PORTA = { base: 0, topo: 2.05, largura: 0.8 }

const n4 = (p: string, ids: number[]) => ids.map((i) => p + i)
/**
 * Pisos do jogo: mesma paleta do projeto/cenarios.js (PISO). Vários sprites = variação por ladrilho.
 * `cor` = tom enquanto o sprite não carrega (ou sem as malhas subidas).
 */
export const TEXTURAS_PISO: Record<string, { nome: string; cor: string; sprites: string[] }> = {
  grama: { nome: 'Grama', cor: '#4f6b34', sprites: n4('blends_natural_01_', [16, 21, 22, 23]) },
  terra: { nome: 'Terra', cor: '#6b5236', sprites: n4('blends_natural_01_', [64, 69, 70, 71]) },
  asfalto: { nome: 'Asfalto', cor: '#3a3a3c', sprites: n4('floors_exterior_street_01_', [0, 1, 2, 3, 4, 5]) },
  calcada: { nome: 'Calçada', cor: '#8b8a85', sprites: n4('floors_exterior_tilesandstone_01_', [0, 1, 2]) },
  madeira: { nome: 'Madeira', cor: '#8a6440', sprites: ['floors_interior_tilesandwood_01_42'] },
  cozinha: { nome: 'Piso de cozinha', cor: '#c9c3b4', sprites: ['floors_interior_tilesandwood_01_0'] },
}
/** Paredes do jogo: paleta PAR do projeto/cenarios.js — [W, N, canto, janela W, janela N]. */
export const TEXTURAS_PAREDE: Record<string, { nome: string; cor: string; sprites: string[] }> = {
  siding: { nome: 'Tábuas (fachada)', cor: '#d8d0bd', sprites: [32, 33, 34, 40, 41].map((i) => 'walls_exterior_house_01_' + i) },
  tijolo: { nome: 'Tijolo', cor: '#8c4a36', sprites: [4, 5, 6, 12, 13].map((i) => 'walls_exterior_house_01_' + i) },
  bege: { nome: 'Interna bege', cor: '#cdbb98', sprites: [36, 37, 38, 44, 45].map((i) => 'walls_interior_house_01_' + i) },
  tora: { nome: 'Toras', cor: '#7a5a3a', sprites: [0, 1, 2, 8, 9].map((i) => 'walls_logs_' + i) },
}
/** Tom dos sprites (já vêm iluminados pelo jogo), como tileLuz() do tiles.js. */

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
  /** de que lado a câmera olha (0 = vista do jogo), ver giro.ts */
  quadrante?: number
  /** Andar em edição: os de cima somem, os de baixo ficam. */
  andarVisivel?: number
  /** Mesh do catálogo; null = marcador. */
  modelo?: (o: Objeto) => THREE.Object3D | null
  /** Sprite de piso/parede do jogo, se já carregado; null = cor de teste. */
  sprite?: (nome: string) => SpriteTile | null
  selecionado?: string | null
}

const cacheSprite = new Map<string, THREE.MeshBasicMaterial>()
function materialSprite(s: SpriteTile, tom: string) {
  const k = `${s.tex.uuid}|${tom}`
  let m = cacheSprite.get(k)
  if (!m) { m = new THREE.MeshBasicMaterial({ map: s.tex, color: tom, alphaTest: 0.45, side: THREE.DoubleSide }); cacheSprite.set(k, m) }
  return m
}
/** Variação estável por ladrilho (mesma conta do tiles.js chao()). */
const variacao = (lista: string[], x: number, z: number) => lista[Math.abs((x * 7349 + z * 1931) % lista.length)]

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

  // pisos: um InstancedMesh por sprite (ou cor de teste) e andar
  const tom = estadoSol(c.hora, c.rumo).tom
  const grupos = new Map<string, { andar: number; sprite: SpriteTile | null; cor: string; tiles: { x: number; z: number }[] }>()
  for (const p of c.pisos) {
    if (p.andar > topo) continue
    const def = TEXTURAS_PISO[p.tex]
    const nome = def ? variacao(def.sprites, p.x, p.z) : ''
    const s = nome ? op.sprite?.(nome) ?? null : null
    const k = `${p.andar}|${s ? nome : 'cor:' + (def?.cor ?? '#777777')}`
    if (!grupos.has(k)) grupos.set(k, { andar: p.andar, sprite: s, cor: def?.cor ?? '#777777', tiles: [] })
    grupos.get(k)!.tiles.push(p)
  }
  const m4 = new THREE.Matrix4()
  for (const [k, g] of grupos) {
    let geo: THREE.BufferGeometry, mat: THREE.Material
    if (g.sprite) {
      // UV um pouco para dentro (0,955): sem fresta entre ladrilhos, como no tiles.js
      geo = new THREE.PlaneGeometry(1.01, 1.01).rotateX(-Math.PI / 2)
      geo.setAttribute('uv', projetarUV(new THREE.PlaneGeometry(0.955, 0.955).rotateX(-Math.PI / 2), g.sprite).attributes.uv)
      mat = materialSprite(g.sprite, tom)
    } else {
      geo = new THREE.BoxGeometry(1, 0.05, 1).translate(0, -0.013, 0)
      mat = material(g.cor)
    }
    const im = new THREE.InstancedMesh(geo, mat, g.tiles.length)
    g.tiles.forEach((t, i) => im.setMatrixAt(i, m4.makeTranslation(t.x + 0.5, g.andar * ALTURA_ANDAR + 0.012, t.z + 0.5)))
    im.receiveShadow = true
    im.renderOrder = -1
    im.name = `piso:${k}`
    raiz.add(im)
  }

  // paredes
  for (const p of c.paredes) if (p.andar <= topo) raiz.add(montarParede(p, op.sprite, tom))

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
      orientarSprites(g, op.quadrante ?? 0) // móvel: o desenho do lado que a câmera vê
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

/**
 * Parede na borda N ('n') ou W ('o') do ladrilho (x, z), com o sprite do jogo projetado como no tiles.js.
 * Janela = sprite de janela do jogo; porta = vão recortado na parede.
 * Geometria relativa ao centro do ladrilho (é a referência da projeção).
 */
export function montarParede(p: Parede, sprite?: (n: string) => SpriteTile | null, tom = '#ffffff'): THREE.Group {
  const g = new THREE.Group()
  g.name = `parede:${p.andar}:${p.x}:${p.z}:${p.lado}`
  g.userData = { parede: { x: p.x, z: p.z, lado: p.lado, andar: p.andar } }
  const def = TEXTURAS_PAREDE[p.tex]
  const n = p.lado === 'o' ? 0 : 1
  const nome = def ? (p.abertura === 'janela' ? def.sprites[n + 3] : def.sprites[n]) : null
  const s = nome ? sprite?.(nome) ?? null : null
  const mat = s ? materialSprite(s, tom) : material(def?.cor ?? '#888888')
  // peças ao longo da borda: u de 0 a 1
  const pecas: { u0: number; u1: number; y0: number; y1: number }[] = []
  if (p.abertura === 'porta') {
    const a = (1 - PORTA.largura) / 2, b = a + PORTA.largura
    pecas.push({ u0: 0, u1: a, y0: 0, y1: ALTURA_PAREDE }, { u0: b, u1: 1, y0: 0, y1: ALTURA_PAREDE }, { u0: a, u1: b, y0: PORTA.topo, y1: ALTURA_PAREDE })
  } else pecas.push({ u0: 0, u1: 1, y0: 0, y1: ALTURA_PAREDE })
  for (const q of pecas) {
    const geo = new THREE.BoxGeometry(q.u1 - q.u0, q.y1 - q.y0, ESPESSURA_PAREDE)
    if (p.lado === 'o') geo.rotateY(Math.PI / 2)
    const meio = -0.5 + (q.u0 + q.u1) / 2
    geo.translate(p.lado === 'n' ? meio : -0.5, (q.y0 + q.y1) / 2, p.lado === 'n' ? -0.5 : meio)
    if (s) projetarNaBorda(geo, s, p.lado)
    // as duas faces grandes levam o sprite; topo e quinas, cor lisa (o desenho esticado virava risco e buraco)
    const m = new THREE.Mesh(geo, s ? facesDaParede(mat, material(def?.cor ?? '#888888')) : mat)
    m.castShadow = m.receiveShadow = true
    g.add(m)
  }
  if (p.abertura === 'janela' && !s) {
    const vidro = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.1, 0.02), new THREE.MeshStandardMaterial({ color: '#9fc4d8', transparent: true, opacity: 0.35 }))
    if (p.lado === 'o') vidro.rotation.y = Math.PI / 2
    vidro.position.set(p.lado === 'n' ? 0 : -0.5, 1.45, p.lado === 'n' ? -0.5 : 0)
    g.add(vidro)
  }
  g.position.set(p.x + 0.5, p.andar * ALTURA_ANDAR, p.z + 0.5)
  return g
}

/** UV das duas faces da parede calculada no plano da borda: frente e verso mostram o mesmo desenho, sem deslocar pela espessura. */
function projetarNaBorda(geo: THREE.BufferGeometry, s: SpriteTile, lado: Parede['lado']) {
  const plano = geo.clone(), pos = plano.attributes.position
  for (let i = 0; i < pos.count; i++) {
    // o desenho do jogo não é centrado no ladrilho (começa antes e termina antes, ver tiles.js): amostrar só a parte cheia fecha as frestas
    if (lado === 'n') pos.setXYZ(i, pos.getX(i) * 0.97 - 0.05, pos.getY(i), -0.5)
    else pos.setXYZ(i, -0.5, pos.getY(i), pos.getZ(i) * 0.97 - 0.016)
  }
  geo.setAttribute('uv', projetarUV(plano, s).attributes.uv)
  plano.dispose()
}

/** Ordem das faces do BoxGeometry: +x, -x, +y, -y, +z, -z. A parede 'o' já vem girada 90°, então as faces grandes são sempre +z e -z. */
function facesDaParede(sprite: THREE.Material, liso: THREE.Material) {
  return [liso, liso, liso, liso, sprite, sprite]
}

/** Luzes do ambiente (dia, entardecer, noite). Sombra do sol cobre o terreno. */
/** Luz do cenário: céu/chão (hemisfério) + sol (ou lua) na direção da hora; a sombra acompanha. */
export function montarLuz(c: Pick<Cena, 'hora' | 'rumo' | 'largura' | 'profundidade'>): THREE.Group {
  const s = estadoSol(c.hora, c.rumo)
  const g = new THREE.Group()
  g.name = 'luz'
  g.add(new THREE.HemisphereLight(s.ceu, s.chao, s.amb))
  const sol = new THREE.DirectionalLight(s.sol, s.forca)
  const r = Math.max(c.largura, c.profundidade)
  const alvo = new THREE.Vector3(c.largura / 2, 0, c.profundidade / 2)
  sol.position.copy(alvo).addScaledVector(new THREE.Vector3(...s.dir), r * 1.5)
  sol.target.position.copy(alvo)
  sol.castShadow = true
  sol.shadow.mapSize.set(2048, 2048)
  const m = r * 0.9
  Object.assign(sol.shadow.camera, { left: -m, right: m, top: m, bottom: -m, near: 0.5, far: r * 4 })
  sol.shadow.bias = -0.0005
  sol.shadow.normalBias = 0.02
  g.add(sol, sol.target)
  g.userData.fundo = s.fundo
  return g
}
