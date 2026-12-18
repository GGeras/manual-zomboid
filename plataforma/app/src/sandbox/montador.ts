/**
 * Montador: Cena (JSON) -> Three.js. Sem DOM: serve ao editor e, depois, ao render.
 * Itens do catálogo entram por `modelo(obj)`; sem modelo, caixa no tamanho ocupado (marcador provisório).
 */
import paletas from './paletas.json'
import { montarClima } from './clima'
import * as THREE from 'three'
import type { Cena, Objeto, Parede } from './cena'
import { tamanhoGirado } from './cena'
import { estadoSol } from './sol'
import { SOMBRAS_MAX, ceuEm, criarLuz, definirCeu, fonteDeLuz, materialIluminado } from './luzes'
import { ALTURA_PAREDE_JOGO, projetarUV, uvParede, uvPiso, type SpriteTile } from './projecao'
import { bordasDoChao } from './bordas'
import { chaveBorda, ehPorta, encaixarPorta, type Encaixe, type Vao } from './portas'

/** Andar = altura de uma parede do jogo, como no tiles.js (2º andar em WALL_H). */
export const ALTURA_PAREDE = ALTURA_PAREDE_JOGO
export const ALTURA_ANDAR = ALTURA_PAREDE_JOGO
export const ESPESSURA_PAREDE = 0.06
/** Vão da ferramenta Porta (parede aberta sem porta do catálogo). Com porta do catálogo, o vão sai da malha (portas.ts). */
const PORTA: Vao = { largura: 0.8, topo: 2.05 }
/** Topo do chão do andar (o desenho do piso fica nessa altura): porta encaixada pisa aqui. */
export const PISO_TOPO = 0.012

type Textura = { nome: string; cor: string; grupo: string; sprites: string[] }
/**
 * Chãos e paredes-base do jogo: gerados por projeto/pipeline/pz/tiles_bases.py --aplicar (lista em tiles_bases.json).
 * Piso: vários sprites = variação por ladrilho. Parede: [W, N, canto (sem uso), janela W, janela N]; '' = o jogo não tem.
 * `cor` = tom enquanto o sprite não carrega (ou sem as malhas subidas).
 */
export const TEXTURAS_PISO: Record<string, Textura> = paletas.pisos
export const TEXTURAS_PAREDE: Record<string, Textura> = Object.fromEntries(
  Object.entries(paletas.paredes).map(([id, p]) => [id, { nome: p.nome, cor: p.cor, grupo: p.grupo, sprites: [p.w, p.n, '', p.jw ?? '', p.jn ?? ''] }]),
)
/** Cerca do jogo: desenho vazado (2 faces, sem miolo) e mourão na quina e na ponta. */
export const CERCAS: Record<string, string> = Object.fromEntries(
  Object.entries(paletas.paredes as Record<string, { cerca?: number; poste?: string }>).filter(([, p]) => p.cerca).map(([id, p]) => [id, p.poste ?? '']),
)
/** Altura da parede cortada (igual ao CORTE do projeto/cena.js). */
export const ALTURA_CORTE = 0.32
/** Tom dos sprites (já vêm iluminados pelo jogo), como tileLuz() do tiles.js. */

/** Cor e altura do marcador provisório por categoria do catálogo. */
export const MARCADOR: Record<string, { cor: string; altura: number }> = {
  movel: { cor: '#b08850', altura: 0.9 },
  objeto: { cor: '#c9b46a', altura: 0.4 },
  veiculo: { cor: '#5a7fa8', altura: 1.5 },
  animal: { cor: '#a8785a', altura: 0.8 },
  personagem: { cor: '#6f8f4a', altura: 1.8 },
  zumbi: { cor: '#7d8f6a', altura: 1.8 },
  efeito: { cor: '#a05050', altura: 1.8 },   // só as marcas no corpo (painel.tsx): pessoa com ferimento, curativo, sangue ou dano de zumbi
  modelo: { cor: '#9a8fb0', altura: 1 },
  vegetacao: { cor: '#5f8a3e', altura: 0.8 },   // árvores por espécie, horta e folhas em pé (modelos.ts); o resto (chão, parede) fica fora
  cenario: { cor: '#8a7a66', altura: 1.8 },   // só portas e portões (modelos.ts pecaParada)
}
const marcador = (cat: string) => MARCADOR[cat] ?? { cor: '#999999', altura: 0.6 }

export type OpcoesMontagem = {
  /** Andar em edição: os de cima somem, os de baixo ficam. */
  andarVisivel?: number
  /** Mesh do catálogo; null = marcador. */
  modelo?: (o: Objeto) => THREE.Object3D | null
  /** Sprite de piso/parede do jogo, se já carregado; null = cor de teste. */
  sprite?: (nome: string) => SpriteTile | null
  lugar?: (nome: string) => THREE.Object3D | null
  selecionado?: string | null
  /** Paredes da montagem anterior (o visor guarda): a que não mudou volta pronta, sem refazer geometria. */
  paredes?: CacheParedes
}
/** Parede montada por chave (lugar, textura, abertura, desenho carregado, visível). Geometria marcada como compartilhada: quem tira do cache libera. */
export type CacheParedes = Map<string, { g: THREE.Object3D }>

function chaveDaParede(p: Parede, sprite: ((n: string) => SpriteTile | null) | undefined, visivel: boolean, vao?: Vao) {
  const def = TEXTURAS_PAREDE[p.tex]
  const n = p.lado === 'o' ? 0 : 1
  const janela = p.abertura === 'janela' ? def?.sprites[n + 3] : ''
  const nome = def ? janela || def.sprites[n] : null
  const s = nome ? sprite?.(nome) ?? null : null
  return `${p.andar}|${p.x}|${p.z}|${p.lado}|${p.tex}|${p.abertura ?? ''}${p.corte ? 'c' : ''}|${s ? s.tex.uuid : '-'}|${visivel ? 1 : 0}|${vao ? `${vao.largura.toFixed(4)}x${vao.topo.toFixed(4)}` : ''}`
}

const cacheSprite = new Map<string, THREE.Material>()
/** Desenho do jogo no piso/parede: recebe sombra, luzes da cena, tom da hora e céu (luzes.ts). */
function materialSprite(s: SpriteTile) {
  const k = s.tex.uuid
  let m = cacheSprite.get(k)
  if (!m) { m = materialIluminado({ map: s.tex, alphaTest: 0.45, side: THREE.DoubleSide }); cacheSprite.set(k, m) }
  return m
}
/** Andar de cima escondido continua fazendo sombra (teto): não aparece, não é clicável, só tapa o sol. */
const FANTASMA = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide })
function fantasma(o: THREE.Object3D) {
  o.traverse((m) => {
    if (!(m as THREE.Mesh).isMesh) return
    const me = m as THREE.Mesh
    me.material = FANTASMA
    me.castShadow = true
    me.receiveShadow = false
    me.raycast = () => {}
  })
  o.userData = { fantasma: true }
  return o
}
/** Variação estável por ladrilho (mesma conta do tiles.js chao()). */
const variacao = (lista: string[], x: number, z: number) => lista[Math.abs((x * 7349 + z * 1931) % lista.length)]

const cacheMat = new Map<string, THREE.Material>()
function material(cor: string) {
  let m = cacheMat.get(cor)
  if (!m) { m = materialIluminado({ color: cor }); cacheMat.set(cor, m) }
  return m
}

export function montarCena(c: Cena, op: OpcoesMontagem = {}): THREE.Group {
  const raiz = new THREE.Group()
  raiz.name = 'cena'
  const topo = op.andarVisivel ?? c.andares - 1

  // pisos: um InstancedMesh por sprite (ou cor de teste) e andar
  // céu por ladrilho (teto + paredes escurecem dentro) e tom da hora: valem para todos os materiais iluminados
  const ceu = definirCeu(c, estadoSol(c.hora, c.rumo).tom, ALTURA_ANDAR)
  const grupos = new Map<string, { andar: number; sprite: SpriteTile | null; cor: string; tiles: { x: number; z: number }[] }>()
  for (const p of c.pisos) {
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
      geo = uvPiso(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), g.sprite)
      mat = materialSprite(g.sprite)
    } else {
      geo = new THREE.BoxGeometry(1, 0.05, 1).translate(0, -0.013, 0)
      mat = material(g.cor)
    }
    const im = new THREE.InstancedMesh(geo, mat, g.tiles.length)
    g.tiles.forEach((t, i) => im.setMatrixAt(i, m4.makeTranslation(t.x + 0.5, g.andar * ALTURA_ANDAR + 0.012, t.z + 0.5)))
    im.receiveShadow = true
    im.castShadow = g.andar > 0   // piso de cima = teto do de baixo
    im.renderOrder = -1
    im.name = `piso:${k}`
    raiz.add(g.andar > topo ? fantasma(im) : im)
  }

  if (c.encaixe) for (const [nome, b] of bordasDoChao(c, (t) => t in CERCAS)) {
    const s = op.sprite?.(nome)
    if (!s) continue
    const im = new THREE.InstancedMesh(uvPiso(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), s), materialSprite(s), b.tiles.length)
    b.tiles.forEach(([x, z], i) => im.setMatrixAt(i, m4.makeTranslation(x + 0.5, 0.0145 + b.ordem * 0.0006, z + 0.5)))
    im.receiveShadow = true
    im.renderOrder = -1
    im.name = `borda:${nome}`
    raiz.add(im)
  }

  // portas do catálogo: medem a malha, vão para a borda do ladrilho e abrem na parede um vão do tamanho delas
  const reais = new Map<string, THREE.Object3D | null>()
  const portas = new Map<string, Encaixe>()
  const vaos = new Map<string, Vao>()
  for (const o of c.objetos) {
    if (o.andar > topo) continue
    const real = op.modelo?.(o) ?? null
    reais.set(o.uid, real)
    if (!real || !ehPorta(o.item)) continue
    real.removeFromParent()
    real.position.set(0, 0, 0)
    real.rotation.set(0, 0, 0)
    real.scale.setScalar(o.escala ?? 1)
    real.updateMatrixWorld(true)
    const b = new THREE.Box3().setFromObject(real)
    if (b.isEmpty()) continue
    const e = encaixarPorta(o, { min: b.min.toArray(), max: b.max.toArray() }, o.andar * ALTURA_ANDAR, PISO_TOPO)
    portas.set(o.uid, e)
    vaos.set(chaveBorda(e.parede.x, e.parede.z, o.andar, e.parede.lado), e.vao)
  }

  // paredes (com cache: só a que mudou é refeita; as que saíram da cena são liberadas)
  const usadas = new Set<string>()
  for (const p of c.paredes) {
    const visivel = p.andar <= topo
    const vao = vaos.get(chaveBorda(p.x, p.z, p.andar, p.lado))
    if (!op.paredes) { raiz.add(visivel ? montarParede(p, op.sprite, vao) : fantasma(montarParede(p, undefined, vao))); continue }
    const k = chaveDaParede(p, visivel ? op.sprite : undefined, visivel, vao)
    let e = op.paredes.get(k)
    if (!e) {
      const g = visivel ? montarParede(p, op.sprite, vao) : fantasma(montarParede(p, undefined, vao))
      g.traverse((m) => { const g2 = (m as THREE.Mesh).geometry; if (g2) g2.userData.compartilhado = true })
      e = { g }
      op.paredes.set(k, e)
    }
    usadas.add(k)
    raiz.add(e.g)
  }
  if (op.paredes) for (const [k, e] of op.paredes) if (!usadas.has(k)) {
    e.g.removeFromParent()
    e.g.traverse((m) => (m as THREE.Mesh).geometry?.dispose())
    op.paredes.delete(k)
  }

  for (const m of mouroes(c.paredes)) {
    const s = m.andar <= topo ? op.sprite?.(m.poste) : null
    if (!s) continue
    const geo = projetarUV(new THREE.BoxGeometry(0.16, 1.02, 0.16).translate(-0.42, 0.51, -0.42), s)
    const me = new THREE.Mesh(geo, materialSprite(s))
    me.position.set(m.x + 0.5, m.andar * ALTURA_ANDAR, m.z + 0.5)
    me.castShadow = me.receiveShadow = true
    raiz.add(me)
  }

  // lugar pronto (episódios), no centro do terreno
  const lugar = c.lugar ? op.lugar?.(c.lugar) : null
  if (lugar) {
    lugar.position.set(Math.floor(c.largura / 2) + 0.5, 0.005, Math.floor(c.profundidade / 2) + 0.5)
    raiz.add(lugar)
  }

  const tempo = c.clima ? montarClima(c.clima, c.largura, c.profundidade) : null
  if (tempo) raiz.add(tempo)

  // objetos (fontes de luz acesas somam com o sol/lua; só as primeiras projetam sombra)
  const fontes: { g: THREE.Group; f: NonNullable<ReturnType<typeof fonteDeLuz>>; altura: number; ceu: number }[] = []
  for (const o of c.objetos) {
    if (o.andar > topo) continue
    const g = new THREE.Group()
    g.name = `obj:${o.uid}`
    g.userData = { uid: o.uid }
    posicionar(g, o, o.andar * ALTURA_ANDAR)
    const real = reais.get(o.uid) ?? null
    const porta = portas.get(o.uid)
    if (porta) { g.position.set(...porta.pos); g.rotation.set(0, -o.rot * (Math.PI / 2), 0) }   // porta: reta na parede, sem giro livre
    let altura = marcador(o.categoria).altura
    if (real) {
      real.scale.setScalar(o.escala ?? 1)   // tamanho escolhido na Sandbox, igual nos 3 eixos (a base continua no chão)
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
    g.userData.altura = altura   // contorno da seleção (visor)
    const fonte = !o.apagada ? fonteDeLuz(o.item) : null
    if (fonte) fontes.push({ g, f: fonte, altura, ceu: ceuEm(ceu, c, o.x + o.w / 2, o.z + o.d / 2, o.andar) })
    if (o.uid === op.selecionado) g.add(contorno(o, altura))
    raiz.add(g)
  }
  // sombra primeiro para as fontes dentro de casa: assim a luz não atravessa a parede para fora
  fontes.sort((a, b) => a.ceu - b.ceu).forEach((l, i) => l.g.add(criarLuz(l.f, l.altura, i < SOMBRAS_MAX)))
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
 * Janela = sprite de janela do jogo; porta = vão recortado na parede: `vao` = medida da porta do catálogo encaixada nela
 * (portas.ts); sem porta do catálogo, o vão padrão da ferramenta Porta.
 * Geometria relativa ao centro do ladrilho (é a referência da projeção).
 */
/** Vértices de cerca que são quina, cruzamento ou ponta: ganham o mourão do jogo. */
export function mouroes(paredes: Parede[]) {
  const v = new Map<string, { x: number; z: number; andar: number; poste: string; lados: string }>()
  const marca = (x: number, z: number, p: Parede, l: string) => {
    const k = `${x},${z},${p.andar}`
    if (!v.has(k)) v.set(k, { x, z, andar: p.andar, poste: CERCAS[p.tex], lados: '' })
    v.get(k)!.lados += l
  }
  for (const p of paredes) {
    if (!CERCAS[p.tex]) continue
    if (p.lado === 'o') { marca(p.x, p.z, p, 's'); marca(p.x, p.z + 1, p, 'n') } else { marca(p.x, p.z, p, 'e'); marca(p.x + 1, p.z, p, 'o') }
  }
  return [...v.values()].filter((q) => !['eo', 'oe', 'ns', 'sn'].includes(q.lados))
}

export function montarParede(p: Parede, sprite?: (n: string) => SpriteTile | null, vao?: Vao): THREE.Group {
  const g = new THREE.Group()
  g.name = `parede:${p.andar}:${p.x}:${p.z}:${p.lado}`
  g.userData = { parede: { x: p.x, z: p.z, lado: p.lado, andar: p.andar } }
  const def = TEXTURAS_PAREDE[p.tex]
  const n = p.lado === 'o' ? 0 : 1
  const janela = p.abertura === 'janela' ? def?.sprites[n + 3] : ''   // sem janela no jogo: parede lisa com o vidro
  const nome = def ? janela || def.sprites[n] : null
  const s = nome ? sprite?.(nome) ?? null : null
  const mat = s ? materialSprite(s) : material(def?.cor ?? '#888888')
  // peças ao longo da borda: u de 0 a 1
  const pecas: { u0: number; u1: number; y0: number; y1: number }[] = []
  if (p.tex in CERCAS) {
    if (!s) return posta(g, p)
    const geo = new THREE.PlaneGeometry(1, ALTURA_PAREDE)
    if (p.lado === 'o') geo.rotateY(Math.PI / 2)
    geo.translate(p.lado === 'n' ? 0 : -0.5, ALTURA_PAREDE / 2, p.lado === 'n' ? -0.5 : 0)
    const m = new THREE.Mesh(uvParede(geo, s, p.lado, ALTURA_PAREDE), mat)
    m.castShadow = m.receiveShadow = true
    g.add(m)
    return posta(g, p)
  }
  if (p.corte) {
    if (p.abertura !== 'porta' && !vao) pecas.push({ u0: 0, u1: 1, y0: 0, y1: ALTURA_CORTE })
  }
  const v = p.corte ? null : vao ?? (p.abertura === 'porta' ? PORTA : null)
  if (v) {
    const a = (1 - v.largura) / 2, b = a + v.largura
    if (a > 0) pecas.push({ u0: 0, u1: a, y0: 0, y1: ALTURA_PAREDE }, { u0: b, u1: 1, y0: 0, y1: ALTURA_PAREDE })
    if (v.topo < ALTURA_PAREDE) pecas.push({ u0: Math.max(0, a), u1: Math.min(1, b), y0: v.topo, y1: ALTURA_PAREDE })
  } else if (!p.corte) pecas.push({ u0: 0, u1: 1, y0: 0, y1: ALTURA_PAREDE })
  for (const q of pecas) {
    const geo = new THREE.BoxGeometry(q.u1 - q.u0, q.y1 - q.y0, ESPESSURA_PAREDE)
    if (p.lado === 'o') geo.rotateY(Math.PI / 2)
    const meio = -0.5 + (q.u0 + q.u1) / 2
    geo.translate(p.lado === 'n' ? meio : -0.5, (q.y0 + q.y1) / 2, p.lado === 'n' ? -0.5 : meio)
    if (s) uvParede(geo, s, p.lado, ALTURA_PAREDE)
    // as duas faces grandes levam o sprite; topo e quinas, cor lisa (o desenho esticado virava risco e buraco)
    const m = new THREE.Mesh(geo, s ? facesDaParede(mat, material(def?.cor ?? '#888888')) : mat)
    m.castShadow = m.receiveShadow = true
    g.add(m)
  }
  if (p.abertura === 'janela' && !p.corte && (!s || !janela)) {
    const vidro = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.1, 0.02), new THREE.MeshStandardMaterial({ color: '#9fc4d8', transparent: true, opacity: 0.35 }))
    if (p.lado === 'o') vidro.rotation.y = Math.PI / 2
    vidro.position.set(p.lado === 'n' ? 0 : -0.5, 1.45, p.lado === 'n' ? -0.5 : 0)
    g.add(vidro)
  }
  return posta(g, p)
}
function posta(g: THREE.Group, p: Parede) {
  g.position.set(p.x + 0.5, p.andar * ALTURA_ANDAR, p.z + 0.5)
  return g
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

/** Posição e giro do objeto: centro da base, altura sobre o piso e giro livre nos 3 eixos (ordem Y, X, Z: primeiro vira, depois inclina). */
export function posicionar(g: THREE.Object3D, o: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot' | 'y' | 'giro'>, piso: number) {
  const { w, d } = tamanhoGirado(o)
  const [gx, gy, gz] = (o.giro ?? [0, 0, 0]).map((v) => (v * Math.PI) / 180)
  g.position.set(o.x + w / 2, piso + 0.05 + (o.y ?? 0), o.z + d / 2)
  g.rotation.set(gx, -o.rot * (Math.PI / 2) + gy, gz, 'YXZ')
}
