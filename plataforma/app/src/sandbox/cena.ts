/**
 * Sandbox de cenários: formato da cena (JSON) e as regras do grid.
 * Puro (sem Three.js nem React): o mesmo arquivo serve ao editor da Central e, depois, ao render.
 *
 * Grid como no jogo: 1 tile = 1 unidade. Tile (x, z) ocupa [x, x+1) × [z, z+1).
 * Parede mora na BORDA do tile: lado 'n' = borda z (de x a x+1); lado 'o' = borda x (de z a z+1).
 * Assim cada borda tem um dono só; a última fileira usa x = largura ou z = profundidade.
 */

import FAIXAS from './faixas.json'
import ANTIGOS from './ids-antigos.json'

export const VERSAO_CENA = 1

export type Rot = 0 | 1 | 2 | 3
export type Lado = 'n' | 'o'
export type Abertura = 'porta' | 'janela'
import { HORA_DA_LUZ, luzDaHora, normalizarHora } from './sol'

export type Luz = 'dia' | 'entardecer' | 'noite'
export type V3 = [number, number, number]

export type Piso = { x: number; z: number; andar: number; tex: string }
export type Parede = { x: number; z: number; andar: number; lado: Lado; tex: string; abertura?: Abertura; corte?: true }   // corte: parede da frente baixa, como o jogo mostra por dentro
export type Objeto = {
  uid: string
  /** id do item no catálogo */
  item: string
  categoria: string
  x: number
  z: number
  andar: number
  rot: Rot
  /** ocupação em tiles com rot 0 (largura em x, fundo em z) */
  w: number
  d: number
  /** id da animação no catálogo (personagem, zumbi ou animal) */
  anim?: string
  /** altura acima do piso do andar (tiles; objeto sobre a bancada, quadro na parede) */
  y?: number
  /** giro livre em graus nos 3 eixos [x, y, z], somado ao rot (como no jogo, o objeto pode virar para qualquer lado) */
  giro?: V3
  /** fonte de luz (fogueira, lanterna, vela, luminária) apagada; sem o campo = acesa */
  apagada?: boolean
  /** tamanho em relação ao do jogo (1 = como o jogo desenha), igual nos 3 eixos: não distorce */
  escala?: number
}
export type Camera = { pos: V3; alvo: V3; fov: number }

export type Cena = {
  versao: typeof VERSAO_CENA
  nome: string
  nicho: string | null
  /** Emenda do terreno com a borda do próprio jogo (lugares de projeto/pipeline/cenarios_sandbox.py). */
  encaixe?: true
  /** Lugar pronto dos episódios (cenarios.js) no centro do terreno. */
  lugar?: string
  clima?: Clima
  /** Céu 360° dos vídeos 3D (id de ceu.js); sem o campo = fundo liso da hora. */
  ceu?: string
  /** Filtro de cinema (id de cinema/looks.json); sem o campo = sem filtro. */
  look?: string
  largura: number
  profundidade: number
  andares: number
  /** Período (derivado de `hora`; mantido para quem só lê o nome). */
  luz: Luz
  /** Hora do dia, 0–24: define direção, altura e cor do sol. */
  hora: number
  /** Bússola do cenário em graus: para onde fica o leste (0 = +x do grid). */
  rumo: number
  pisos: Piso[]
  paredes: Parede[]
  objetos: Objeto[]
  camera: Camera | null
}

/** Hora + o período que combina com ela. */
export const comHora = (hora: number) => ({ hora: normalizarHora(hora), luz: luzDaHora(hora) })

/** 18/12: vento, tempestade e incêndio do jogo (projeto/extra/clima2.js). Incêndio: o fogo nasce no meio do terreno e passa de ladrilho em ladrilho. */
export const CLIMAS = { chuva: 'Chuva', neve: 'Neve', neblina: 'Neblina', calor: 'Calor', vento: 'Vento', tempestade: 'Tempestade', incendio: 'Incêndio' } as const
export type Clima = keyof typeof CLIMAS

/** Lugares prontos dos episódios (funções de projeto/cenarios.js). */
export const LUGARES: Record<string, string> = {
  rua: 'Rua de bairro', fazenda: 'Fazenda', casaDentro: 'Dentro da casa', floresta: 'Floresta', horta: 'Horta',
  academia: 'Academia', estrada: 'Estrada', lago: 'Lago', oficinaMetal: 'Oficina de metal',
}
/** Terreno mínimo para o lugar pronto caber. */
export const TERRENO_LUGAR = { largura: 34, profundidade: 30 }

export const LIMITE_TERRENO = 100
export const LIMITE_ANDARES = 4

export function novaCena(nome = 'Cenário sem nome', largura = 20, profundidade = 20): Cena {
  return {
    versao: VERSAO_CENA, nome, nicho: null,
    largura: limitar(largura, 1, LIMITE_TERRENO), profundidade: limitar(profundidade, 1, LIMITE_TERRENO),
    andares: 1, luz: 'dia', hora: 13, rumo: 0, pisos: [], paredes: [], objetos: [], camera: null,
  }
}

const limitar = (v: number, a: number, b: number) => Math.max(a, Math.min(b, Math.round(v)))

// ---------- chaves ----------
export const chavePiso = (x: number, z: number, andar: number) => `${andar}:${x}:${z}`
export const chaveParede = (x: number, z: number, andar: number, lado: Lado) => `${andar}:${x}:${z}:${lado}`

export function dentro(c: Cena, x: number, z: number) {
  return x >= 0 && z >= 0 && x < c.largura && z < c.profundidade
}
/** Borda válida: 'n' vai de x a x+1 na linha z (0..profundidade); 'o' de z a z+1 na coluna x (0..largura). */
export function bordaValida(c: Cena, x: number, z: number, lado: Lado) {
  return lado === 'n'
    ? x >= 0 && x < c.largura && z >= 0 && z <= c.profundidade
    : z >= 0 && z < c.profundidade && x >= 0 && x <= c.largura
}
const andarValido = (c: Cena, andar: number) => Number.isInteger(andar) && andar >= 0 && andar < c.andares

// ---------- pisos ----------
/** Pinta o retângulo entre dois tiles (inclusive). tex null apaga. */
export function pintarPiso(c: Cena, a: { x: number; z: number }, b: { x: number; z: number }, andar: number, tex: string | null): Cena {
  if (!andarValido(c, andar)) return c
  const x0 = Math.max(0, Math.min(a.x, b.x)), x1 = Math.min(c.largura - 1, Math.max(a.x, b.x))
  const z0 = Math.max(0, Math.min(a.z, b.z)), z1 = Math.min(c.profundidade - 1, Math.max(a.z, b.z))
  const mapa = new Map(c.pisos.map((p) => [chavePiso(p.x, p.z, p.andar), p]))
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
    const k = chavePiso(x, z, andar)
    if (tex) mapa.set(k, { x, z, andar, tex })
    else mapa.delete(k)
  }
  return { ...c, pisos: [...mapa.values()] }
}

// ---------- paredes ----------
/** Bordas de uma linha reta entre dois vértices do grid. Diagonal vira o eixo mais longo. */
export function bordasDaLinha(a: { x: number; z: number }, b: { x: number; z: number }): { x: number; z: number; lado: Lado }[] {
  const dx = Math.abs(b.x - a.x), dz = Math.abs(b.z - a.z)
  const out: { x: number; z: number; lado: Lado }[] = []
  if (dx === 0 && dz === 0) return out
  if (dx >= dz) {
    for (let x = Math.min(a.x, b.x); x < Math.max(a.x, b.x); x++) out.push({ x, z: a.z, lado: 'n' })
  } else {
    for (let z = Math.min(a.z, b.z); z < Math.max(a.z, b.z); z++) out.push({ x: a.x, z, lado: 'o' })
  }
  return out
}

/** Ergue (tex) ou derruba (null) a parede numa linha de vértices. */
export function linhaParede(c: Cena, a: { x: number; z: number }, b: { x: number; z: number }, andar: number, tex: string | null): Cena {
  if (!andarValido(c, andar)) return c
  const mapa = new Map(c.paredes.map((p) => [chaveParede(p.x, p.z, p.andar, p.lado), p]))
  for (const e of bordasDaLinha(a, b)) {
    if (!bordaValida(c, e.x, e.z, e.lado)) continue
    const k = chaveParede(e.x, e.z, andar, e.lado)
    if (tex) mapa.set(k, semUndefined({ ...e, andar, tex, abertura: mapa.get(k)?.abertura, corte: mapa.get(k)?.corte }))
    else mapa.delete(k)
  }
  return { ...c, paredes: [...mapa.values()] }
}

/** Porta/janela numa parede existente; a mesma abertura de novo tira (alterna). */
export function abrirParede(c: Cena, x: number, z: number, andar: number, lado: Lado, abertura: Abertura | null): Cena {
  const k = chaveParede(x, z, andar, lado)
  let achou = false
  const paredes = c.paredes.map((p) => {
    if (chaveParede(p.x, p.z, p.andar, p.lado) !== k) return p
    achou = true
    const nova = abertura && p.abertura !== abertura ? abertura : undefined
    return semUndefined({ ...p, abertura: nova })
  })
  return achou ? { ...c, paredes } : c
}

function semUndefined<T extends object>(o: T): T {
  for (const k of Object.keys(o) as (keyof T)[]) if (o[k] === undefined) delete o[k]
  return o
}

// ---------- objetos ----------
export function tamanhoGirado(o: Pick<Objeto, 'w' | 'd' | 'rot'>) {
  return o.rot % 2 === 0 ? { w: o.w, d: o.d } : { w: o.d, d: o.w }
}
/** Tiles que o objeto cobre. Posição livre (x, z com fração): os tiles que a base toca. */
export function tilesDoObjeto(o: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot'>) {
  const { w, d } = tamanhoGirado(o)
  const out: { x: number; z: number }[] = []
  const x0 = Math.floor(o.x + 1e-6), z0 = Math.floor(o.z + 1e-6), x1 = Math.ceil(o.x + w - 1e-6), z1 = Math.ceil(o.z + d - 1e-6)
  for (let x = x0; x < x1; x++) for (let z = z0; z < z1; z++) out.push({ x, z })
  return out
}

export function ocupacao(c: Cena, andar: number, ignorar?: string) {
  const m = new Map<string, string>()
  for (const o of c.objetos) {
    if (o.andar !== andar || o.uid === ignorar) continue
    for (const t of tilesDoObjeto(o)) m.set(`${t.x}:${t.z}`, o.uid)
  }
  return m
}

// ---------- convivência dos móveis ----------
/** Altura que cada móvel ocupa acima do piso [de, até], em tiles, medida no modelo 3D (projeto/pipeline/pz/moveis3d.py). */
const FAIXA = FAIXAS as unknown as Record<string, [number, number, number?]>
/** Móvel sem modelo 3D: do chão até a altura de um balcão. */
export const FAIXA_PADRAO: [number, number] = [0, 1]
/** Sobra de altura que dois móveis podem dividir (pia encaixada no tampo, micro-ondas apoiado no balcão). */
export const FOLGA_ALTURA = 0.15
const FOLGA_PLANTA = 0.05

/** Faixa de altura do móvel na cena (com a altura livre `y`); null = não ocupa espaço (objeto solto, figura, veículo). */
export function faixaDoObjeto(o: Pick<Objeto, 'item' | 'categoria' | 'y'>): [number, number] | null {
  if (o.categoria !== 'movel') return null
  const [a, b] = FAIXA[o.item.replace(/^movel\./, '')] ?? FAIXA_PADRAO
  const y = o.y ?? 0
  return [a + y, b + y]
}

/** Primeiro móvel que já ocupa o mesmo espaço (planta e altura se cruzam), ou null. */
export function moveisNoCaminho(c: Cena, o: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot' | 'andar' | 'item' | 'categoria' | 'y'>, ignorar?: string): Objeto | null {
  const fa = faixaDoObjeto(o)
  if (!fa) return null
  const a = tamanhoGirado(o)
  for (const b of c.objetos) {
    if (b.uid === ignorar || b.andar !== o.andar) continue
    const fb = faixaDoObjeto(b)
    if (!fb || Math.min(fa[1], fb[1]) - Math.max(fa[0], fb[0]) <= FOLGA_ALTURA) continue
    const g = tamanhoGirado(b)
    const sx = Math.min(o.x + a.w, b.x + g.w) - Math.max(o.x, b.x)
    const sz = Math.min(o.z + a.d, b.z + g.d) - Math.max(o.z, b.z)
    if (sx > FOLGA_PLANTA && sz > FOLGA_PLANTA) return b
  }
  return null
}

/**
 * Motivo de não caber, ou null. Objetos soltos, figuras e veículos dividem o tile à vontade (posição livre).
 * Móveis, como no jogo, não entram um dentro do outro: fogão e geladeira não dividem o ladrilho, mas o armário de parede
 * (no alto) divide com o balcão, e a pia ou o micro-ondas apoiam no tampo. O centro do objeto precisa estar no terreno.
 */
export function conflito(c: Cena, o: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot' | 'andar'> & Partial<Pick<Objeto, 'item' | 'categoria' | 'y'>>, ignorar?: string): string | null {
  if (!andarValido(c, o.andar)) return 'Andar não existe'
  const { w, d } = tamanhoGirado(o)
  const cx = o.x + w / 2, cz = o.z + d / 2
  if (cx < 0 || cz < 0 || cx > c.largura || cz > c.profundidade) return 'Fora do terreno'
  if (o.item && o.categoria && moveisNoCaminho(c, { ...o, item: o.item, categoria: o.categoria }, ignorar))
    return 'Já tem um móvel nesse espaço, na mesma altura (suba com PgUp ou mude de lugar)'
  return null
}

export type Encaixe = { texto: string; x: number; z: number; y: number }

/**
 * Onde o móvel que não coube pode ir: em cima do que está no caminho (sobe até a altura livre) ou no lugar livre mais perto
 * ao lado (direita, frente, esquerda, trás, depois as diagonais). Vazio = nada perto serve.
 */
export function encaixes(c: Cena, o: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot' | 'andar' | 'item' | 'categoria' | 'y'>, ignorar?: string): Encaixe[] {
  const out: Encaixe[] = []
  const fa = faixaDoObjeto(o)
  if (!fa) return out
  let y = o.y ?? 0
  for (let i = 0; i < 6; i++) {
    const b = moveisNoCaminho(c, { ...o, y }, ignorar)
    if (!b) break
    y = r3(faixaDoObjeto(b)![1] - fa[0] + (o.y ?? 0) - FOLGA_ALTURA * 0.99)
    if (y > 10) break
    if (!conflito(c, { ...o, y }, ignorar)) {
      out.push({ texto: `Em cima (altura ${y.toFixed(2).replace('.', ',')})`, x: o.x, z: o.z, y })
      break
    }
  }
  const { w, d } = tamanhoGirado(o)
  const passos: [number, number][] = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]
  for (const dist of [1, 2]) {
    const l = passos.map(([a, b]) => ({ x: r3(o.x + a * w * dist), z: r3(o.z + b * d * dist) })).find((q) => !conflito(c, { ...o, ...q }, ignorar))
    if (l) { out.push({ texto: 'Ao lado', ...l, y: o.y ?? 0 }); break }
  }
  return out
}

/** Pares de móveis que dividem o mesmo espaço (cena salva antes da regra de convivência). Cada um aparece uma vez. */
export function sobrepostos(c: Cena): [Objeto, Objeto][] {
  const out: [Objeto, Objeto][] = []
  const visto = new Set<string>()
  for (const a of c.objetos) {
    if (a.categoria !== 'movel') continue
    visto.add(a.uid)
    const outra = { ...c, objetos: c.objetos.filter((b) => !visto.has(b.uid)) }
    const b = moveisNoCaminho(outra, a, a.uid)
    if (b) out.push([a, b])
  }
  return out
}

export function objetoNoTile(c: Cena, x: number, z: number, andar: number): Objeto | null {
  const uid = ocupacao(c, andar).get(`${x}:${z}`)
  return uid ? c.objetos.find((o) => o.uid === uid) ?? null : null
}

const r3 = (n: number) => Math.round(n * 1000) / 1000
let contador = 0
export function novoUid() {
  contador = (contador + 1) % 1e6
  return `o${Date.now().toString(36)}${contador.toString(36)}`
}

export type Resultado = { cena: Cena; erro: string | null; uid?: string }
export type NovoObjeto = Omit<Objeto, 'uid'> & { uid?: string }

/** aoLer: cena guardada entra como está (móveis já sobrepostos não somem). */
export function colocar(c: Cena, o: NovoObjeto, aoLer = false): Resultado {
  const erro = conflito(c, aoLer ? { ...o, categoria: undefined } : o)
  if (erro) return { cena: c, erro }
  const uid = o.uid ?? novoUid()
  return { cena: { ...c, objetos: [...c.objetos, { ...o, uid }] }, erro: null, uid }
}

export function mover(c: Cena, uid: string, x: number, z: number): Resultado {
  return alterarObjeto(c, uid, (o) => ({ ...o, x: r3(x), z: r3(z) }))
}
/** Posição, altura e giro de uma vez (a alça 3D do visor). */
export function posicionarObjeto(c: Cena, uid: string, m: { x: number; z: number; y: number; giro: V3 }): Resultado {
  return alterarObjeto(c, uid, ({ y: _y, giro: _g, ...o }) => ({
    ...o, x: r3(m.x), z: r3(m.z),
    ...(Math.abs(m.y) > 1e-4 ? { y: r3(Math.max(-1, Math.min(10, m.y))) } : {}),
    ...(m.giro.some((v) => v !== 0) ? { giro: m.giro } : {}),
  }))
}
/** Altura acima do piso (0 = no chão). */
export function elevar(c: Cena, uid: string, y: number): Resultado {
  return alterarObjeto(c, uid, ({ y: _, ...o }) => (Math.abs(y) > 1e-4 ? { ...o, y: r3(Math.max(-1, Math.min(10, y))) } : o))
}
/** Giro livre num eixo (0 = x, 1 = y, 2 = z), em graus, entre -180 e 180. Somar = true soma ao atual. */
export function girarEixo(c: Cena, uid: string, eixo: 0 | 1 | 2, graus: number, somar = false): Resultado {
  return alterarObjeto(c, uid, ({ giro, ...o }) => {
    const g: V3 = [...(giro ?? [0, 0, 0])] as V3
    g[eixo] = Math.round(((((somar ? g[eixo] + graus : graus) + 180) % 360 + 360) % 360 - 180) * 10) / 10
    return g.some((v) => v !== 0) ? { ...o, giro: g } : o
  })
}
export function girar(c: Cena, uid: string): Resultado {
  return alterarObjeto(c, uid, (o) => ({ ...o, rot: ((o.rot + 1) % 4) as Rot }))
}
/** Acende/apaga a fonte de luz do objeto (lanterna, fogueira…). */
export function alternarLuz(c: Cena, uid: string): Resultado {
  return alterarObjeto(c, uid, ({ apagada, ...o }) => (apagada ? o : { ...o, apagada: true }))
}
/** Animação do jogo de um animal, zumbi ou personagem (id do catálogo `animacao.<clipe>`); sem anim, fica parado. */
export function definirAnimacao(c: Cena, uid: string, anim: string | undefined): Resultado {
  return alterarObjeto(c, uid, ({ anim: _, ...o }) => (anim ? { ...o, anim } : o))
}
export const LIMITE_ESCALA: [number, number] = [0.1, 5]
/** Tamanho em relação ao do jogo (1 = original), igual nos 3 eixos. w e d: tiles que o objeto passa a ocupar (opcional). */
export function escalar(c: Cena, uid: string, escala: number, ocupa?: { w: number; d: number }): Resultado {
  const e = Math.round(Math.max(LIMITE_ESCALA[0], Math.min(LIMITE_ESCALA[1], escala)) * 100) / 100
  return alterarObjeto(c, uid, ({ escala: _, ...o }) => ({
    ...o, ...(ocupa ? { w: limitar(ocupa.w, 1, 20), d: limitar(ocupa.d, 1, 20) } : {}), ...(e !== 1 ? { escala: e } : {}),
  }))
}
/** Leva o canto da base para o vértice do grid mais perto (objeto preso ao tile). */
export function prenderAoTile(c: Cena, uid: string): Resultado {
  return alterarObjeto(c, uid, (o) => ({ ...o, x: Math.round(o.x), z: Math.round(o.z) }))
}
export function redimensionar(c: Cena, uid: string, w: number, d: number): Resultado {
  return alterarObjeto(c, uid, (o) => ({ ...o, w: limitar(w, 1, 20), d: limitar(d, 1, 20) }))
}
export function remover(c: Cena, uid: string): Cena {
  return { ...c, objetos: c.objetos.filter((o) => o.uid !== uid) }
}
/** Cópia no primeiro lugar livre ao lado (direita, baixo, esquerda, cima). */
export function duplicar(c: Cena, uid: string): Resultado {
  const o = c.objetos.find((x) => x.uid === uid)
  if (!o) return { cena: c, erro: 'Objeto não existe' }
  const { w, d } = tamanhoGirado(o)
  for (const [dx, dz] of [[w, 0], [0, d], [-w, 0], [0, -d], [0, 0]]) {
    const r = colocar(c, { ...o, uid: undefined, x: o.x + dx, z: o.z + dz })
    if (!r.erro) return r
  }
  return { cena: c, erro: 'Sem espaço ao lado' }
}

function alterarObjeto(c: Cena, uid: string, f: (o: Objeto) => Objeto): Resultado {
  const o = c.objetos.find((x) => x.uid === uid)
  if (!o) return { cena: c, erro: 'Objeto não existe' }
  const novo = f(o)
  const erro = conflito(c, novo, uid)
  if (erro) return { cena: c, erro }
  return { cena: { ...c, objetos: c.objetos.map((x) => (x.uid === uid ? novo : x)) }, erro: null, uid }
}

// ---------- terreno e andares ----------
/** Muda o tamanho; o que fica fora some. */
export function redimensionarTerreno(c: Cena, largura: number, profundidade: number): Cena {
  const n = { ...c, largura: limitar(largura, 1, LIMITE_TERRENO), profundidade: limitar(profundidade, 1, LIMITE_TERRENO) }
  return {
    ...n,
    pisos: n.pisos.filter((p) => dentro(n, p.x, p.z)),
    paredes: n.paredes.filter((p) => bordaValida(n, p.x, p.z, p.lado)),
    objetos: n.objetos.filter((o) => tilesDoObjeto(o).every((t) => dentro(n, t.x, t.z))),
  }
}
export function definirAndares(c: Cena, andares: number): Cena {
  const n = limitar(andares, 1, LIMITE_ANDARES)
  return {
    ...c, andares: n,
    pisos: c.pisos.filter((p) => p.andar < n),
    paredes: c.paredes.filter((p) => p.andar < n),
    objetos: c.objetos.filter((o) => o.andar < n),
  }
}

// ---------- histórico ----------
export type Historico = { passado: Cena[]; atual: Cena; futuro: Cena[] }
export const LIMITE_HISTORICO = 200

export function iniciarHistorico(c: Cena): Historico {
  return { passado: [], atual: c, futuro: [] }
}
export function registrar(h: Historico, c: Cena): Historico {
  if (c === h.atual) return h
  return { passado: [...h.passado, h.atual].slice(-LIMITE_HISTORICO), atual: c, futuro: [] }
}
export function desfazer(h: Historico): Historico {
  const ant = h.passado.at(-1)
  return ant ? { passado: h.passado.slice(0, -1), atual: ant, futuro: [h.atual, ...h.futuro] } : h
}
export function refazer(h: Historico): Historico {
  const prox = h.futuro[0]
  return prox ? { passado: [...h.passado, h.atual], atual: prox, futuro: h.futuro.slice(1) } : h
}

// ---------- modelo: cena pronta (cozinha, quarto) inserida em outra ----------
/**
 * Copia pisos, paredes e objetos de `m` para `c`, com o canto do que tem em `m` no ladrilho (x, z) e o térreo dela no `andar`.
 * O que não cabe (fora do terreno, andar que não existe, móvel no caminho) fica de fora e é contado em `faltaram`.
 */
export function inserirModelo(c: Cena, m: Cena, x: number, z: number, andar: number): { cena: Cena; faltaram: number; uids: string[] } {
  const xs = [...m.pisos, ...m.paredes, ...m.objetos].map((o) => Math.floor(o.x))
  const zs = [...m.pisos, ...m.paredes, ...m.objetos].map((o) => Math.floor(o.z))
  if (!xs.length) return { cena: c, faltaram: 0, uids: [] }
  const dx = x - Math.min(...xs), dz = z - Math.min(...zs)
  let cena = c, faltaram = 0
  const uids: string[] = []
  for (const p of m.pisos) {
    const a = { x: p.x + dx, z: p.z + dz }, n = p.andar + andar
    if (dentro(c, a.x, a.z) && andarValido(c, n)) cena = pintarPiso(cena, a, a, n, p.tex)
    else faltaram++
  }
  for (const p of m.paredes) {
    const a = { x: p.x + dx, z: p.z + dz }, n = p.andar + andar
    if (!bordaValida(c, a.x, a.z, p.lado) || !andarValido(c, n)) { faltaram++; continue }
    cena = linhaParede(cena, a, p.lado === 'n' ? { x: a.x + 1, z: a.z } : { x: a.x, z: a.z + 1 }, n, p.tex)
    if (p.abertura) cena = abrirParede(cena, a.x, a.z, n, p.lado, p.abertura)
  }
  for (const { uid: _, ...o } of m.objetos) {
    const r = colocar(cena, { ...o, x: r3(o.x + dx), z: r3(o.z + dz), andar: o.andar + andar })
    if (r.erro) faltaram++
    else { cena = r.cena; uids.push(r.uid!) }
  }
  return { cena, faltaram, uids }
}

// ---------- JSON ----------
export function paraJSON(c: Cena): string {
  return JSON.stringify(c, null, 1)
}

/** Lê e confere um JSON de cena; o que não passar nas regras do grid fica de fora. Lança Error com o motivo. */
type Antigos = { tamanhos: string[]; arvores: Record<string, string>; grupos: Record<string, string>; plantio: Record<string, string[][]>; faixas: number }
/** 17/12 (1 elemento por item): o item antigo que juntava vários (árvore com 5 tamanhos, tileset inteiro, cultura com todos os estágios,
 *  faixa com 7 pinturas) vira o item de 1 elemento; o anim que escolhia o elemento sai (no plantio fica o estado). Mesma regra de
 *  projeto/pipeline/ids_antigos.py, que gera ids-antigos.json. */
export function migrarItem(item: string, anim?: string): { item: string; anim?: string } {
  const A = ANTIGOS as Antigos
  let m = /^vegetacao\.arvore_(\w+)$/.exec(item)
  if (m && A.arvores[m[1]]) return { item: `${item}_${anim && A.tamanhos.includes(anim) ? anim : A.arvores[m[1]]}` }
  m = /^vegetacao\.plantio_(\w+)$/.exec(item)
  if (m && A.plantio[m[1]]) {
    const P = A.plantio[m[1]], k = anim ? P.findIndex((l) => l.includes(anim)) : -1
    if (k < 0) return { item: `${item}_${P.length}` }
    return { item: `${item}_${k + 1}`, ...(anim !== P[k][0] ? { anim } : {}) }
  }
  m = /^vegetacao\.(\w+)$/.exec(item)
  if (m && A.grupos[m[1]]) return { item: 'vegetacao.' + (anim ?? A.grupos[m[1]]).replace(/\W/g, '_') }
  if (item === 'objeto.faixa_rua') return { item: `objeto.faixa_rua_${((Number(anim) || 0) % A.faixas) + 1}` }
  return anim === undefined ? { item } : { item, anim }
}

export function lerCena(texto: string): Cena {
  let d: unknown
  try { d = JSON.parse(texto) } catch { throw new Error('Arquivo não é JSON') }
  if (!d || typeof d !== 'object') throw new Error('Cena vazia')
  const c = d as Partial<Cena>
  if (c.versao !== VERSAO_CENA) throw new Error(`Versão de cena desconhecida: ${String(c.versao)}`)
  const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
  if (!num(c.largura) || !num(c.profundidade) || !num(c.andares)) throw new Error('Terreno inválido')
  if (!Array.isArray(c.pisos) || !Array.isArray(c.paredes) || !Array.isArray(c.objetos)) throw new Error('Listas ausentes')
  let cena: Cena = {
    ...novaCena(String(c.nome ?? 'Cenário'), c.largura, c.profundidade),
    nicho: typeof c.nicho === 'string' ? c.nicho : null,
    ...comHora(num(c.hora) ? c.hora : HORA_DA_LUZ[c.luz === 'noite' || c.luz === 'entardecer' ? c.luz : 'dia']),
    rumo: num(c.rumo) ? ((c.rumo % 360) + 360) % 360 : 0,
    camera: lerCamera(c.camera),
    ...(typeof c.lugar === 'string' && c.lugar in LUGARES ? { lugar: c.lugar } : {}),
    ...(c.encaixe === true ? { encaixe: true as const } : {}),
    ...(typeof c.clima === 'string' && c.clima in CLIMAS ? { clima: c.clima } : {}),
    ...(typeof c.ceu === 'string' && /^[\w-]{1,40}$/.test(c.ceu) ? { ceu: c.ceu } : {}),
    ...(typeof c.look === 'string' && /^[\w-]{1,40}$/.test(c.look) ? { look: c.look } : {}),
  }
  cena = definirAndares(cena, c.andares)
  for (const p of c.pisos) if (num(p?.x) && num(p.z) && typeof p.tex === 'string') cena = pintarPiso(cena, p, p, p.andar ?? 0, p.tex)
  for (const p of c.paredes) {
    if (!num(p?.x) || !num(p.z) || (p.lado !== 'n' && p.lado !== 'o') || typeof p.tex !== 'string') continue
    const b = p.lado === 'n' ? { x: p.x + 1, z: p.z } : { x: p.x, z: p.z + 1 }
    cena = linhaParede(cena, p, b, p.andar ?? 0, p.tex)
    if (p.abertura === 'porta' || p.abertura === 'janela') cena = abrirParede(cena, p.x, p.z, p.andar ?? 0, p.lado, p.abertura)
    if (p.corte === true) { const k = chaveParede(p.x, p.z, p.andar ?? 0, p.lado); cena = { ...cena, paredes: cena.paredes.map((q) => (chaveParede(q.x, q.z, q.andar, q.lado) === k ? { ...q, corte: true as const } : q)) } }
  }
  for (const o of c.objetos) {
    if (typeof o?.item !== 'string' || !num(o.x) || !num(o.z)) continue
    const mg = migrarItem(o.item, typeof o.anim === 'string' ? o.anim : undefined)
    cena = colocar(cena, {
      uid: typeof o.uid === 'string' ? o.uid : undefined, item: mg.item, categoria: String(o.categoria ?? 'objeto'),
      x: o.x, z: o.z, andar: o.andar ?? 0, rot: (((o.rot ?? 0) % 4 + 4) % 4) as Rot, w: o.w ?? 1, d: o.d ?? 1,
      ...(mg.anim !== undefined ? { anim: mg.anim } : {}),
      ...(num(o.y) && o.y !== 0 ? { y: o.y } : {}),
      ...(Array.isArray(o.giro) && o.giro.length === 3 && o.giro.every(num) ? { giro: o.giro as V3 } : {}),
      ...(o.apagada === true ? { apagada: true } : {}),
      ...(num(o.escala) && o.escala > 0 && o.escala !== 1 ? { escala: Math.max(LIMITE_ESCALA[0], Math.min(LIMITE_ESCALA[1], o.escala)) } : {}),
    }, true).cena
  }
  return cena
}

function lerCamera(v: unknown): Camera | null {
  const c = v as Camera | null
  const v3 = (a: unknown) => Array.isArray(a) && a.length === 3 && a.every((n) => typeof n === 'number' && Number.isFinite(n))
  return c && v3(c.pos) && v3(c.alvo) && typeof c.fov === 'number' ? { pos: c.pos, alvo: c.alvo, fov: c.fov } : null
}

// ---------- avisos (regras do canal) ----------
export type Aviso = { tipo: 'nicho' | 'nao-aprovado' | 'fora-do-catalogo' | 'sobreposto'; texto: string; uid?: string }

/** etapaDoItem: etapa do item no catálogo, ou undefined se o item saiu do catálogo. */
export function avisos(c: Cena, etapaDoItem: (id: string) => string | undefined): Aviso[] {
  const out: Aviso[] = []
  if (!c.nicho) out.push({ tipo: 'nicho', texto: 'Cenário sem nicho' })
  for (const o of c.objetos) {
    const e = etapaDoItem(o.item)
    if (e === undefined) out.push({ tipo: 'fora-do-catalogo', texto: `${o.item} saiu do catálogo`, uid: o.uid })
    else if (e !== 'aprovado') out.push({ tipo: 'nao-aprovado', texto: `${o.item} não aprovado (${e})`, uid: o.uid })
  }
  for (const [a, b] of sobrepostos(c))
    out.push({ tipo: 'sobreposto', texto: `${a.item} e ${b.item} no mesmo espaço (cena antiga: mude um de lugar)`, uid: a.uid })
  return out
}
