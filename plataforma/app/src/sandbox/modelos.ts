/**
 * Malha original do jogo para a Sandbox (regra 14): objetos de `assets/pz/itens/<Cat>.js#<malha>`.
 * O arquivo da categoria vem do bucket 'catalogo' (modelos/itens/<Cat>.json, subido por
 * plataforma/scripts/sandbox_modelos.py). Monta igual ao `itemModel` do projeto/pz.js:
 * textura do jogo, matriz `frame`, x espelhado e escala 1,94, pousado no chão e centrado.
 * Tamanho: o maior lado vai para o de tamanhos.json (projeto/pipeline/pz/tamanhos_jogo.py: conta do jogo + curva calibrada),
 * esticando igual nos 3 eixos (sem distorcer).
 */
import * as THREE from 'three'
import { modeloLocal } from '../memoria'
import type { SpriteTile } from './projecao'
import { materialIluminado } from './luzes'
import TAMANHOS from './tamanhos.json'

type Malha = { pos: number[]; nrm?: number[]; uv?: number[]; idx: number[] | number; frame?: number[] | null; rot?: [number, number, number] }
type Arquivo = { mesh: Record<string, Malha>; tex: Record<string, string>; partes?: Record<string, number> }

const ESCALA = 1.94
const RE = /^assets\/pz\/itens\/(\w+)\.js#(.+)$/
// objetos cuja malha mora em models.js: o sandbox_modelos.py junta só as usadas em itens/_models.json
const RE_MODELS = /^assets\/pz\/models\.js#(.+)$/

/** Maior lado do objeto no chão, em tiles (1 tile = 1 m), como o jogo desenha; null = fica a medida do arquivo. */
export function tamanhoDoJogo(f: { cat: string; malha: string }): number | null {
  const t = (f.cat === '_models' ? TAMANHOS.models : TAMANHOS.itens) as Record<string, number>
  return t[f.malha] ?? null
}

/** Fonte da malha de um item do catálogo, ou null (fica o marcador). */
export function fonteDoItem(arquivo: string | undefined): { cat: string; malha: string } | null {
  const m = arquivo ? RE.exec(arquivo) : null
  if (m) return { cat: m[1], malha: m[2] }
  const n = arquivo ? RE_MODELS.exec(arquivo) : null
  return n ? { cat: '_models', malha: n[1] } : null
}

const arquivos = new Map<string, Promise<Arquivo | null>>()
function baixar(cat: string): Promise<Arquivo | null> {
  let p = arquivos.get(cat)
  if (!p) {
    // do aparelho se o hash bate (memoria.ts); ainda não subido: marcador
    p = baixarJSON<Arquivo>(`itens/${cat}.json`)
    arquivos.set(cat, p)
  }
  return p
}
/** Arquivo que tem a malha: categoria grande (acima de 20 MB, ex. Roupa) sobe em partes, <Cat>.json é o índice {partes: {malha: n}}, as malhas em <Cat>-pN.json. */
function baixarDaMalha(cat: string, malha: string): Promise<Arquivo | null> {
  return baixar(cat).then((a) => {
    const n = a?.partes?.[malha]
    return n ? baixar(`${cat}-p${n}`) : a
  })
}

const texturas = new Map<string, THREE.Texture>()
function textura(src: string, nitida = false) {
  let t = texturas.get(src)
  if (!t) {
    t = new THREE.TextureLoader().load(src)
    t.colorSpace = THREE.SRGBColorSpace
    if (nitida) {   // desenho do jogo (pixel art): sem borrar
      t.generateMipmaps = false
      t.minFilter = t.magFilter = THREE.NearestFilter
    }
    texturas.set(src, t)
  }
  return t
}

/** Molde pronto por malha; cada uso é um clone (geometria e material compartilhados). */
const moldes = new Map<string, Promise<THREE.Object3D | null>>()

export function carregarModelo(arquivo: string | undefined): Promise<THREE.Object3D | null> {
  const f = fonteDoItem(arquivo)
  if (!f) return Promise.resolve(null)
  const k = `${f.cat}#${f.malha}`
  let p = moldes.get(k)
  if (!p) {
    p = baixarDaMalha(f.cat, f.malha).then((a) => {
      const m = a?.mesh?.[f.malha]
      if (!m) return null
      const g = new THREE.BufferGeometry()
      g.userData.compartilhado = true   // o visor não descarta: os clones usam a mesma
      g.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3))
      if (m.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2))
      g.setIndex(typeof m.idx === 'number' ? Array.from({ length: m.idx }, (_, i) => i) : m.idx)
      if (m.nrm) g.setAttribute('normal', new THREE.Float32BufferAttribute(m.nrm, 3))
      else g.computeVertexNormals()
      const src = a!.tex[f.malha]
      const map = src ? textura(src) : null
      const mat = materialIluminado({ map, color: map ? '#ffffff' : '#999999', alphaTest: 0.5, side: THREE.DoubleSide })
      const me = new THREE.Mesh(g, mat)
      if (m.frame) me.applyMatrix4(new THREE.Matrix4().fromArray(m.frame))
      me.castShadow = me.receiveShadow = true
      const k2 = new THREE.Group()
      k2.scale.set(-ESCALA, ESCALA, ESCALA)   // x espelhado: desfaz o espelhamento do formato do jogo
      const r = new THREE.Group()
      if (m.rot) r.rotation.set(...m.rot)   // pose de chão (pz.js ITEM_ROT)
      r.add(me)
      k2.add(r)
      const raiz = new THREE.Group()
      raiz.add(k2)
      raiz.updateMatrixWorld(true)
      let bb = new THREE.Box3().setFromObject(raiz)
      const alvo = tamanhoDoJogo(f), lado = Math.max(...bb.getSize(new THREE.Vector3()).toArray())
      if (alvo && lado > 1e-6) {   // mesmo fator nos 3 eixos: muda o tamanho, não a forma
        k2.scale.multiplyScalar(alvo / lado)
        raiz.updateMatrixWorld(true)
        bb = new THREE.Box3().setFromObject(raiz)
      }
      k2.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2)
      return raiz
    })
    moldes.set(k, p)
  }
  return p.then((o) => (o ? o.clone() : null))
}

// ---------- comum ----------
// Tudo de modelos/ passa pela memória local (memoria.ts): a 2ª vez abre do aparelho, sem rede, enquanto o hash for o mesmo.
/** PNG de sprite do jogo (miniaturas de móveis, pisos e paredes), do aparelho ou da rede. */
export const blobSprite = (nome: string) => modeloLocal(`tiles/${nome}.png`)
/** Nome do sprite de um móvel do catálogo (`assets/tiles/orient.js#<sprite>`). */
export const spriteDoItem = (i: { categoria: string; arquivo?: string }) => (i.categoria === 'movel' && i.arquivo?.includes('#') ? i.arquivo.split('#')[1] : null)

const jsons = new Map<string, Promise<unknown>>()
function baixarJSON<T>(caminho: string): Promise<T | null> {
  let p = jsons.get(caminho)
  if (!p) {
    p = modeloLocal(caminho).then(async (b) => (b ? JSON.parse(await b.text()) : null)).catch(() => null)
    jsons.set(caminho, p)
  }
  return p as Promise<T | null>
}
/** Imagem de modelos/ (blob local: mesma origem, o canvas pode ler os pixels). */
function imagem(caminho: string): Promise<HTMLImageElement | null> {
  return modeloLocal(caminho).then((b) => !b ? null : new Promise<HTMLImageElement | null>((res) => {
    const u = URL.createObjectURL(b)
    const im = new Image()
    im.onload = () => { URL.revokeObjectURL(u); res(im) }
    im.onerror = () => { URL.revokeObjectURL(u); res(null) }
    im.src = u
  })).catch(() => null)
}
/** Adianta o que toda cena usa (índice dos hashes, medidas dos sprites, índice dos móveis 3D) assim que a Sandbox abre. */
export function aquecer() {
  baixarJSON('tiles/meta.json')
  baixarJSON('tiles/moveis3d.json')
}
/** Pousa no chão e centra em x/z. */
function pousar(filho: THREE.Object3D): THREE.Group {
  const raiz = new THREE.Group()
  raiz.add(filho)
  raiz.updateMatrixWorld(true)
  const bb = new THREE.Box3().setFromObject(raiz)
  filho.position.x -= (bb.min.x + bb.max.x) / 2
  filho.position.y -= bb.min.y
  filho.position.z -= (bb.min.z + bb.max.z) / 2
  return raiz
}
function memo(chave: string, f: () => Promise<THREE.Object3D | null>): Promise<THREE.Object3D | null> {
  let p = moldes.get(chave)
  if (!p) { p = f().catch(() => null); moldes.set(chave, p) }
  return p.then((o) => (o ? o.clone() : null))
}

// ---------- móveis: modelo em caixas com a textura do jogo (projeto/pipeline/pz/moveis3d.py) ----------
/** meta.js: [x0, y0, x1, y1, largura, altura] do sprite */
type Meta = Record<string, [number, number, number, number, number, number]>
/** [largura, altura, fundo, x, y, z, [u0, v0, u1, v1] de cada face na ordem do BoxGeometry] */
type CaixaMovel = [number, number, number, number, number, number, [number, number, number, number][]]
/** malha lisa (projeto/pipeline/pz/malhas3d.py): p = posições em milésimos, u = UV em 1/10000, i = triângulos; vence as caixas */
type MalhaLisa = { p: number[]; u: number[]; i: number[]; tex: string }
type ModeloMovel = { caixas: CaixaMovel[]; malha?: MalhaLisa; tex: string; pe?: [number, number] }
/** Índice (tiles/moveis3d.json): sprite → modelo, lado da frente no desenho (0..3 = S, E, N, W) e pacote da família. */
type Moveis = {
  itens: Record<string, { m: string; base: number; c?: [number, number]; p?: string }>
  /** formato antigo (tudo num arquivo só); o novo traz os modelos em tiles/moveis3d/<p>.json, baixado só quando a cena usa */
  modelos?: Record<string, ModeloMovel>
}

function modeloMovel(nome: string, m: ModeloMovel) {
  return memo(`movel3d#${nome}`, async () => {
    const mat = materialIluminado({ map: textura((m.malha ?? m).tex, true), alphaTest: 0.5, side: THREE.DoubleSide })
    const raiz = new THREE.Group()
    if (m.malha) {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(m.malha.p.map((v) => v / 1000), 3))
      g.setAttribute('uv', new THREE.Float32BufferAttribute(m.malha.u.map((v) => v / 10000), 2))
      g.setIndex(m.malha.i)
      g.computeVertexNormals()
      g.userData.compartilhado = true
      const me = new THREE.Mesh(g, mat)
      me.castShadow = me.receiveShadow = true
      raiz.add(me)
      return raiz
    }
    for (const [w, h, d, x, y, z, faces] of m.caixas) {
      const g = new THREE.BoxGeometry(w, h, d).translate(x, y, z)
      const uv = g.attributes.uv as THREE.BufferAttribute
      faces.forEach(([u0, v0, u1, v1], f) => {
        for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0))
      })
      g.userData.compartilhado = true
      const me = new THREE.Mesh(g, mat)
      me.castShadow = me.receiveShadow = true
      raiz.add(me)
    }
    return raiz
  })
}

async function moveis(sprite: string) {
  const dados = await baixarJSON<Moveis>('tiles/moveis3d.json')
  const item = dados?.itens[sprite]
  const pacote = item?.p ? (await baixarJSON<{ modelos: Record<string, ModeloMovel> }>(`tiles/moveis3d/${item.p}.json`))?.modelos : dados?.modelos
  const m = item && pacote?.[item.m]
  const modelo = item && m && (await modeloMovel(item.m, m))
  if (!item || !modelo) return null
  // o modelo olha para +z; o item do catálogo pode ser o desenho de outro lado
  modelo.rotation.y = item.base * (Math.PI / 2)
  return new THREE.Group().add(modelo)
}

// ---------- pisos e paredes: sprites do jogo, acesso síncrono para o montador ----------
const spritesProntos = new Map<string, SpriteTile | null>()
const ouvintes = new Set<() => void>()
/** Avisa quando algum sprite de piso/parede termina de carregar (o visor remonta a cena). */
export function aoCarregarSprite(f: () => void) { ouvintes.add(f); return () => { ouvintes.delete(f) } }

/** Estica as bordas do desenho 3 px para fora: na quina do ladrilho não sobra pixel transparente nem franja clara. */
function sangrar(im: HTMLImageElement) {
  const c = document.createElement('canvas')
  c.width = im.width; c.height = im.height
  const x = c.getContext('2d', { willReadFrequently: true })!
  x.drawImage(im, 0, 0)
  const D = x.getImageData(0, 0, c.width, c.height), d = D.data, W = c.width, H = c.height
  const cheio = new Uint8Array(W * H)
  for (let i = 0; i < W * H; i++) cheio[i] = d[i * 4 + 3] > 200 ? 1 : 0
  for (let passo = 0; passo < 3; passo++) {
    const antes = cheio.slice()
    for (let i = 0; i < W * H; i++) {
      if (antes[i]) continue
      const col = i % W
      const j = [col > 0 ? i - 1 : -1, col < W - 1 ? i + 1 : -1, i - W, i + W].find((v) => v >= 0 && v < W * H && antes[v])
      if (j === undefined) continue
      d.copyWithin(i * 4, j * 4, j * 4 + 3)
      d[i * 4 + 3] = 255
      cheio[i] = 1
    }
  }
  x.putImageData(D, 0, 0)
  return c
}

/** Sprite já carregado, ou null (e começa a baixar). O montador usa a cor de teste enquanto isso. */
export function spriteTile(nome: string): SpriteTile | null {
  if (spritesProntos.has(nome)) return spritesProntos.get(nome) ?? null
  spritesProntos.set(nome, null)
  ;(async () => {
    const meta = await baixarJSON<Meta>('tiles/meta.json')
    const m = meta?.[nome]
    const im = m ? await imagem(`tiles/${nome}.png`) : null
    if (!m || !im) return
    const t = new THREE.Texture(sangrar(im))
    t.colorSpace = THREE.SRGBColorSpace
    t.generateMipmaps = false
    t.minFilter = t.magFilter = THREE.LinearFilter
    t.needsUpdate = true
    spritesProntos.set(nome, { tex: t, w: m[4], h: m[5] })
    for (const f of ouvintes) f()
  })().catch(() => undefined)
  return null
}

// ---------- veículos: malha + skin do jogo, pintura como vehicle_multiuv.frag ----------
type Skin = { s: string; a: string | null; l: string | null; n?: number }
type Veic = { rodas: [number, number, number][]; rr: number; skins: Skin[] }
type IndiceVeic = { veiculos: Record<string, Veic>; roda: { pos: number[]; nrm: number[]; uv: number[]; idx: number[] } }
const COR_PADRAO = { h: 0.015, s: 0.925, v: 0.7 }   // "vermelho" da paleta do jogo (pz.js PALETA_VEICULO)

function pintar(shell: HTMLImageElement, mascara: HTMLImageElement | null, cor = COR_PADRAO) {
  const c = document.createElement('canvas')
  c.width = shell.width; c.height = shell.height
  const x = c.getContext('2d')!
  x.drawImage(shell, 0, 0)
  if (mascara) {
    const D = x.getImageData(0, 0, c.width, c.height), d = D.data
    const m = document.createElement('canvas')
    m.width = c.width; m.height = c.height
    const mx = m.getContext('2d')!
    mx.drawImage(mascara, 0, 0, c.width, c.height)
    const A = mx.getImageData(0, 0, c.width, c.height).data
    for (let i = 0; i < d.length; i += 4) {
      const a = A[i] / 255
      if (a >= 1) continue
      const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, M = Math.max(r, g, b), n = Math.min(r, g, b)
      const S = Math.min(Math.max((M ? (M - n) / M : 0) + cor.s - 0.5, 0), 0.9999), V = Math.min(Math.max(M + cor.v - 0.5, 0), 0.9999)
      const h6 = cor.h * 6, f = h6 - Math.floor(h6), p = V * (1 - S), q = V * (1 - S * f), t = V * (1 - S * (1 - f))
      const [R, G, B] = [[V, t, p], [q, V, p], [p, V, t], [p, q, V], [t, p, V], [V, p, q]][Math.floor(h6) % 6]
      d[i] = (r + (R - r) * (1 - a)) * 255; d[i + 1] = (g + (G - g) * (1 - a)) * 255; d[i + 2] = (b + (B - b) * (1 - a)) * 255
    }
    x.putImageData(D, 0, 0)
  }
  const T = new THREE.CanvasTexture(c)
  T.flipY = false
  T.colorSpace = THREE.SRGBColorSpace
  return T
}

function veiculo(chave: string, skinPedida: string | null) {
  return memo(`veic#${chave}#${skinPedida ?? ''}`, async () => {
    const [ind, arq] = await Promise.all([baixarJSON<IndiceVeic>('veiculos/_index.json'), baixarJSON<Arquivo>(`veiculos/${chave}.json`)])
    const V = ind?.veiculos[chave], m = arq?.mesh[chave]
    if (!V || !m || !ind) return null
    const sk = (skinPedida && V.skins.find((x) => x.s === skinPedida || x.s === `vehicle_${skinPedida}` || x.s === `vehicles_${skinPedida}`)) || V.skins[0]
    const [shell, masc] = await Promise.all([imagem(`veiculos/skins/${sk.s}.png`), !sk.n && sk.a ? imagem(`veiculos/skins/${sk.a}.png`) : Promise.resolve(null)])
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3))
    if (m.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2))
    g.setIndex(typeof m.idx === 'number' ? Array.from({ length: m.idx }, (_, i) => i) : m.idx)
    if (m.nrm) g.setAttribute('normal', new THREE.Float32BufferAttribute(m.nrm, 3)); else g.computeVertexNormals()
    g.userData.compartilhado = true
    const corpo = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: shell ? pintar(shell, masc) : null, color: shell ? '#ffffff' : '#7a1f1c', side: THREE.DoubleSide }))
    corpo.castShadow = corpo.receiveShadow = true
    const v = new THREE.Group()
    v.rotation.y = Math.PI   // frente do jogo (+z) -> frente da Sandbox (-z)
    v.add(corpo)
    const R = ind.roda, rg = new THREE.BufferGeometry()
    rg.setAttribute('position', new THREE.Float32BufferAttribute(R.pos, 3))
    rg.setAttribute('normal', new THREE.Float32BufferAttribute(R.nrm, 3))
    rg.setIndex(R.idx)
    rg.userData.compartilhado = true
    rg.setAttribute('uv', new THREE.Float32BufferAttribute(R.uv, 2))
    const calota = await imagem('veiculos/roda.png')
    const mapa = calota ? new THREE.Texture(calota) : null
    if (mapa) { mapa.flipY = false; mapa.colorSpace = THREE.SRGBColorSpace; mapa.needsUpdate = true }
    const rm = new THREE.MeshLambertMaterial(mapa ? { map: mapa } : { color: '#202020' })
    for (const [x, y, z] of V.rodas) {
      const w = new THREE.Mesh(rg, rm)
      w.position.set(x, y, z)
      w.scale.setScalar(V.rr)
      if (x < 0) w.rotation.y = Math.PI
      w.castShadow = true
      v.add(w)
    }
    return pousar(v)
  })
}

// ---------- animais, zumbis e personagem: malha com pele e ossos por quadro, do código do vídeo (projeto/figuras.js) ----------
type Parte = {
  pos: number[]; uv?: number[]; cor?: number[]; idx: number[]; tex?: string; flip?: boolean; tinta: string; luz: boolean
  espelho: boolean; ossos: string[]; inv: number[]; si: number[]; sw: number[]
}
type Figura = { esq: string; anim: string; anims: string[]; partes: Parte[] }
/** Peça parada: sem esqueleto, texturas repetidas uma vez só; `gira` = placa (árvore, mato) que fica de frente para a câmera. */
type ParteParada = Pick<Parte, 'pos' | 'uv' | 'cor' | 'idx' | 'flip' | 'tinta' | 'luz'> & { t?: number; op?: number; add?: boolean; gira?: [number, number, number]; copa?: boolean }
type Parada = { texs: string[]; partes: ParteParada[] }
/** d: base64 int16 [quadros][ossos][12] (3x3 ×16000 e posição ×4000); periodo e passo em quadros de 30 por segundo */
type Clipe = { periodo: number; passo: number; ossos: string[]; d: string }
const FIGURAS = new Set(['animal', 'zumbi', 'personagem'])
/** Efeito numa pessoa, 18/12: marca do jogo no corpo (sobrevivente ou zumbi com a marca) e clarão/traçante (sobrevivente atirando; o clarão fica só no vídeo). Vão como figura. */
export const efeitoNaPessoa = (arquivo?: string) => /^extra\/(marcas\.js#(?!sangue\.arma$)|fx\.js#(clarao|tracante):)/.test(arquivo ?? '')
const fichas = new Map<string, Promise<(Figura & Partial<Parada>) | null>>()
const ficha = (id: string) => {
  let p = fichas.get(id)
  if (!p) { p = baixarJSON<Figura>(`figuras/v3/${id}.json`).catch(() => null); fichas.set(id, p!) }
  return p
}
/** Animações do jogo que a figura sabe fazer (a primeira é a de ficar parada). */
export async function animacoesDaFigura(id: string): Promise<string[]> {
  const f = await ficha(id)
  return f?.anim ? [f.anim, ...f.anims.filter((a) => a !== f.anim)] : []
}

const animadores = new WeakMap<THREE.Skeleton, (segundos: number) => void>()
/** O que se mexe numa cena: ossos das figuras (mudam a sombra) e partículas do clima (não mudam). */
export type Movimento = { ossos: ((s: number) => void)[]; clima: ((s: number) => void)[] }
/** Junta o que se mexe (uma passada; o visor chama só quando a cena muda, não a cada quadro). */
export function coletarMovimento(...raizes: THREE.Object3D[]): Movimento {
  const ossos = new Set<(s: number) => void>(), clima = new Set<(s: number) => void>()
  for (const raiz of raizes) raiz.traverse((o) => {
    if (o.userData.mover) clima.add(o.userData.mover as (s: number) => void)   // chuva e neve
    const f = o instanceof THREE.SkinnedMesh ? animadores.get(o.skeleton) : undefined
    if (f) ossos.add(f)
  })
  return { ossos: [...ossos], clima: [...clima] }
}
/** Põe os ossos de tudo que está na cena no instante pedido; false = nada se mexe. */
export function animar(raiz: THREE.Object3D, segundos: number) {
  const m = coletarMovimento(raiz)
  for (const f of [...m.ossos, ...m.clima]) f(segundos)
  return m.ossos.length + m.clima.length > 0
}

function ossosDoClipe(c: Clipe) {
  const bytes = Uint8Array.from(atob(c.d), (x) => x.charCodeAt(0))
  const d = new Int16Array(bytes.buffer), n = d.length / (c.ossos.length * 12)
  const bones = new Map<string, THREE.Bone>([['', new THREE.Bone()]])
  const lista = c.ossos.map((nome) => { const b = new THREE.Bone(); bones.set(nome, b); return b })
  const mover = (segundos: number) => {
    const q = ((segundos * 30) % c.periodo) / c.passo, i = Math.floor(q) % n, j = (i + 1) % n, k = q - Math.floor(q)
    lista.forEach((b, o) => {
      const a = (i * c.ossos.length + o) * 12, z = (j * c.ossos.length + o) * 12
      const v = (e: number) => (d[a + e] + (d[z + e] - d[a + e]) * k) / (e < 9 ? 16000 : 4000)
      b.matrixWorld.set(v(0), v(3), v(6), v(9), v(1), v(4), v(7), v(10), v(2), v(5), v(8), v(11), 0, 0, 0, 1)
    })
  }
  if (n) mover(0)
  return { bones, mover }
}

function montarParada(f: Parada) {
  const raiz = new THREE.Group()
  const maps = new Map<string, THREE.Texture>()
  for (const p of f.partes) {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(p.pos, 3))
    if (p.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(p.uv, 2))
    if (p.cor) g.setAttribute('color', new THREE.Float32BufferAttribute(p.cor, 3))
    g.setIndex(p.idx)
    g.computeVertexNormals()
    g.userData.compartilhado = true
    let map: THREE.Texture | null = null
    if (p.t !== undefined) {
      const chave = `${p.t}|${p.flip ?? true}`
      map = maps.get(chave) ?? null
      if (!map) {
        map = textura(f.texs[p.t])
        map.flipY = p.flip ?? true
        maps.set(chave, map)
      }
    }
    const vazado = p.op !== undefined || p.add
    const base = {
      map, color: p.tinta, vertexColors: !!p.cor, side: THREE.DoubleSide,
      ...(vazado ? { transparent: true, opacity: p.op ?? 1, depthWrite: false, blending: p.add ? THREE.AdditiveBlending : THREE.NormalBlending } : { alphaTest: 0.5 }),
    }
    // fogo/brilho (aditivo) continua aceso sozinho; o resto recebe luz e sombra
    const me = new THREE.Mesh(g, p.add ? new THREE.MeshBasicMaterial(base) : p.luz ? new THREE.MeshLambertMaterial(base) : materialIluminado(base))
    me.receiveShadow = true
    me.castShadow = !vazado
    if (p.gira) { me.position.set(...p.gira); me.userData.gira = true; raiz.userData.placa = true }
    // árvore em caixas (projeto/pipeline/pz/arvores3d.py): a copa não pega o clique; a peça ocupa só o ladrilho do tronco
    if (p.copa) { me.userData.copa = true; raiz.userData.tronco = true }
    raiz.add(me)
  }
  return raiz
}

/** Placas (árvores, matos) que ficam de frente para a câmera. */
export function coletarPlacas(...raizes: THREE.Object3D[]): THREE.Object3D[] {
  const l: THREE.Object3D[] = []
  for (const raiz of raizes) raiz.traverse((o) => { if (o.userData.gira) l.push(o) })
  return l
}
const _d = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ')
/** Vira as placas da lista de frente para a câmera; true = alguma girou (a sombra muda). */
export function virarLista(placas: THREE.Object3D[], camera: THREE.Camera) {
  if (!placas.length) return false
  camera.getWorldDirection(_d)
  const alvo = Math.atan2(-_d.x, -_d.z)
  let girou = false
  for (const o of placas) {
    if (!o.parent) continue
    _e.setFromQuaternion(o.parent.getWorldQuaternion(_q))
    const y = alvo - _e.y
    if (Math.abs(o.rotation.y - y) > 1e-4) { o.rotation.y = y; girou = true }
  }
  return girou
}
/** Vira as placas (árvores, matos) de frente para a câmera; chamar antes de desenhar. */
export function virarPlacas(raiz: THREE.Object3D, camera: THREE.Camera) {
  virarLista(coletarPlacas(raiz), camera)
}

/** Lugar pronto dos episódios (rua, floresta…): vem com o centro no ladrilho (0, 0). */
export function carregarLugar(nome: string): Promise<THREE.Object3D | null> {
  return memo(`lugar#${nome}`, async () => {
    const f = await baixarJSON<Parada>(`figuras/v3/lugar/${nome}.json`)
    return f ? montarParada(f) : null
  })
}

function figura(id: string, anim?: string) {
  return memo(`figura#${id}#${anim ?? ''}`, async () => {
    const f = await ficha(id)
    if (!f) return null
    if (f.texs) return montarParada(f as unknown as Parada)
    const clip = anim?.replace(/^animacao\./, '')
    const c = await baixarJSON<Clipe>(`figuras/v3/anim/${f.esq}/${clip && f.anims.includes(clip) ? clip : f.anim}.json`)
    if (!c) return null
    const { bones, mover } = ossosDoClipe(c)
    const raiz = new THREE.Group()
    for (const p of f.partes) {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(p.pos, 3))
      g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(p.si, 4))
      g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(p.sw, 4))
      if (p.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(p.uv, 2))
      if (p.cor) g.setAttribute('color', new THREE.Float32BufferAttribute(p.cor, 3))
      g.setIndex(p.idx)
      g.computeVertexNormals()
      if (p.espelho) g.setIndex(p.idx.map((_, i) => p.idx[i - (i % 3) + [0, 2, 1][i % 3]]))
      g.userData.compartilhado = true
      const map = p.tex ? textura(p.tex) : null
      if (map) map.flipY = p.flip ?? true
      const base = { map, color: p.tinta, vertexColors: !!p.cor, alphaTest: 0.5, side: THREE.DoubleSide }
      const me = new THREE.SkinnedMesh(g, p.luz ? new THREE.MeshLambertMaterial(base) : materialIluminado(base))
      // ossos fora da cena (posição pronta por quadro): o modo "detached" deixa o objeto girar e andar normalmente
      me.bindMode = THREE.DetachedBindMode
      me.bind(new THREE.Skeleton(p.ossos.map((n) => bones.get(n) ?? bones.get('')!), p.ossos.map((_, i) => new THREE.Matrix4().fromArray(p.inv, i * 16))), new THREE.Matrix4())
      animadores.set(me.skeleton, mover)
      me.frustumCulled = false
      me.castShadow = me.receiveShadow = true
      raiz.add(me)
    }
    return raiz
  })
}

// ---------- vegetação: plantio da horta e folhas em pé, o desenho do jogo em placas cruzadas (projeto/vegetacao.js cruzadas, cenarios.js arbusto3d) ----------
type Vegetacao = { plantio: Record<string, { nome: string; estados: Record<string, string[]> }>; grupos: Record<string, { sprites: [string, string][] }> }
// grupos em pé = VEG3D de projeto/vegetacao.js (o resto é chão, parede, varal, lixo: não se coloca)
// 17/12 (1 elemento por item): plantio.<cultura>.<estágio> e grupos.<grupo>.<sprite>; sem o 3º pedaço = item antigo (cultura ou tileset inteiro)
const RE_VEG = /^assets\/tiles\/vegetacao\.js#(plantio|grupos)\.(\w+)(?:\.([\w&]+))?$/
const VEG3D = new Set(['f_bushes_1', 'f_bushes_2', 'f_flowerbed_1', 'jardinagem', 'plantio_outros', 'vegetation_foliage_01', 'vegetation_ornamental_01', 'd_plants_1', 'tocos'])
const ESTADO: Record<string, string> = { saudavel: 'saudável', doente: 'doente', morrendo: 'morrendo', morto: 'morta', pisoteado: 'pisoteada' }
// tiles.js: 1 px do sprite = K de largura e PX_Y de altura; âncora (w/2, h-32) no chão
const K_PX = Math.SQRT2 / 128
const PX_Y = (() => { const D = new THREE.Vector3(1, 0.82, 1).normalize(); return K_PX / new THREE.Vector3(0, 1, 0).addScaledVector(D, -D.y).normalize().y })()
/** Item de vegetação que vira placa cruzada (cultura da horta ou folha em pé). */
export const vegetal = (arquivo?: string) => { const m = RE_VEG.exec(arquivo ?? ''); return !!m && (m[1] === 'plantio' || VEG3D.has(m[2])) }
/** Desenhos do item: [sprite, rótulo]; o 1º é o padrão (plantio: saudável no último estágio). */
export async function variantesVegetal(arquivo?: string): Promise<[string, string][]> {
  const m = RE_VEG.exec(arquivo ?? ''), V = m && (await baixarJSON<Vegetacao>('tiles/vegetacao.json'))
  if (!m || !V) return []
  if (m[1] === 'plantio') {
    const P = V.plantio[m[2]]
    if (!P) return []
    if (m[3]) {   // um estágio: o estado (saudável, doente, morrendo, morta, pisoteada) é a opção do objeto
      const k = Number(m[3]) - 1
      return Object.entries(P.estados).flatMap(([e, ss]): [string, string][] => (ss[k] ? [[ss[k], ESTADO[e] ?? e]] : []))
    }
    const l = Object.entries(P.estados).flatMap(([e, ss]) => ss.map((s, k): [string, string] => [s, `${ESTADO[e] ?? e} · estágio ${k + 1}`]))
    const pad = P.estados.saudavel?.length ? P.estados.saudavel.length - 1 : 0
    return [l[pad], ...l.filter((_, k) => k !== pad)]
  }
  if (m[3]) return [[m[3], m[3]]]   // um desenho do tileset: sem opção
  return (V.grupos[m[2]]?.sprites ?? []).map(([s], k) => [s, `desenho ${k + 1}`])
}
function cruzadaVegetal(arquivo: string, anim?: string) {
  return memo(`veg#${arquivo}#${anim ?? ''}`, async () => {
    const vs = await variantesVegetal(arquivo)
    const nome = (anim && vs.find(([s]) => s === anim)?.[0]) || vs[0]?.[0]
    const m3 = nome ? await moveis(nome) : null   // 16/12: arbustos grandes e tocos têm modelo 3D (moveis3d.py, família veg3d)
    if (m3) return m3
    const meta = nome ? await baixarJSON<Meta>('tiles/meta.json') : null
    const md = nome && meta?.[nome]
    const im = md ? await imagem(`tiles/${nome}.png`) : null
    if (!md || !im) return null
    const t = new THREE.Texture(im)
    t.colorSpace = THREE.SRGBColorSpace
    t.generateMipmaps = false
    t.minFilter = t.magFilter = THREE.NearestFilter
    t.needsUpdate = true
    const [w, h] = [md[4], md[5]], n = arquivo.includes('#plantio.') ? 2 : 3   // planta({ d3 }) = 2 placas; arbusto3d = 3
    const mat = materialIluminado({ map: t, alphaTest: 0.45, side: THREE.DoubleSide })
    const g = new THREE.PlaneGeometry(w * K_PX, h * PX_Y).translate(0, (h / 2 - 32) * PX_Y, 0)
    g.userData.compartilhado = true
    const raiz = new THREE.Group()
    for (let k = 0; k < n; k++) {
      const me = new THREE.Mesh(g, mat)
      me.rotation.y = k * Math.PI / n
      me.castShadow = me.receiveShadow = true
      raiz.add(me)
    }
    raiz.userData.placa = true   // a folha passa do tile: ocupa 1
    return raiz
  })
}

/** Portas, objetos parados, roupa/cabelo solto e peças montadas por código (árvores do jogo incluídas): vão assados, sem esqueleto. */
export const pecaParada = (arquivo?: string) =>
  /^(assets\/pz\/(portas\.js#porta_|isoobjetos\.js#|models\.js#[MF]_(?!body$))|extra\/cabelos\.js#|cenarios\.js#(arvore|ARBUSTO|arbustoFruta|cochoCheio|cocho_\w+|porteira\w+|galinheiro|abrigo_animal|fogueira|lenha_empilhada|placa_pare|placa_curva|poste_rua|caixa_correio|caixa_correio_azul|hidrante|cone_transito|barril_transito|barreira_concreto|bueiro|faixa_rua(_\d)?)$|assets\/tiles\/vegetacao\.js#(arvores\.\w+|grupos\.(d_generic_1|d_floorleaves_1|d_streetcracks_1|d_trash_1|trash_01|vegetation_farm_01|overlay_grime_floor_01|blood_floor|vegetation_drying_0[12]|crafted_skins_drying_01|f_wallvines_1|d_wallcracks_1|overlay_grime_wall_01|overlay_messages_wall_01|trash_walls_01|trash_junk_01)(\.[\w&]+)?)$|sets\.js#(collector|bottle|itPlanks|itBags)$)/.test(arquivo ?? '')

/** Malha do jogo para um item do catálogo; null = marcador. */
export function modeloDoItem(i: { id: string; categoria: string; arquivo?: string }, anim?: string): Promise<THREE.Object3D | null> {
  if (vegetal(i.arquivo)) return cruzadaVegetal(i.arquivo!, anim)
  // anim numa peça parada = variação (cena antiga: tamanho da árvore, desenho no chão); sem o arquivo dela, a padrão. 17/12: cada tamanho e desenho é um item
  if (pecaParada(i.arquivo)) return anim ? figura(`${i.id}@${anim}`).then((m) => m ?? figura(i.id)) : figura(i.id)
  if (i.categoria === 'movel') {
    const s = i.arquivo?.split('#')[1]
    return s ? moveis(s) : Promise.resolve(null)
  }
  if (i.categoria === 'veiculo') {
    const m = /^veiculo\.(car_[^-]+)(?:-(.+))?$/.exec(i.id)
    return m ? veiculo(m[1], m[2] ?? null) : Promise.resolve(null)
  }
  if (FIGURAS.has(i.categoria) || efeitoNaPessoa(i.arquivo)) return figura(i.id, anim)
  return carregarModelo(i.arquivo)
}

/** Tiles que a malha ocupa (arredonda para cima, mínimo 1); escala = tamanho escolhido na Sandbox. */
export function tamanhoDoModelo(o: THREE.Object3D, escala = 1): [number, number] {
  if (o.getObjectByProperty('type', 'Mesh') && [o, ...o.children].some((c) => c.userData.placa || c.userData.tronco)) return [1, 1]   // árvore: a copa passa do tile
  const s = new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3()).multiplyScalar(escala)
  return [Math.max(1, Math.ceil(s.x - 0.05)), Math.max(1, Math.ceil(s.z - 0.05))]
}
