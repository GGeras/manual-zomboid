/**
 * Luzes da Sandbox: tudo recebe luz e sombra (sol/lua, fogueira, lanterna, lampião, vela, luminária), e as fontes somam entre si.
 *
 * Números das fontes = os do jogo, os mesmos do vídeo (projeto/luz.js):
 *  • item aceso (IsoGameCharacter$TorchInfo): cor (1; 0,8235; 0,7059); alcance, força, cone e abertura de luzes-jogo.json
 *    (cópia de projeto/assets/luzes.js, gerado de scripts/generated/items por pipeline/pz/luzes_itens.py).
 *  • fogueira (IsoFire/SCampfireGlobalObject): cor (0,61; 0,175; 0); raio 10 ao ar livre com 6 h de lenha.
 *  • luminária de móvel (IsoLightSwitch): o raio do jogo mora no .tiles, ainda não extraído → PROVISÓRIO (cor do item, raio 8).
 * Converter para o motor (intensidade, queda) é escolha visual, como no vídeo (GANHO do luz.js).
 */
import * as THREE from 'three'
import JOGO from './luzes-jogo.json'

type ItemLuz = { dist: number; forca: number; cone: boolean; dot: number }
const ITENS = JOGO as Record<string, ItemLuz>

export type Fonte = { tipo: 'item'; item: string } | { tipo: 'fogueira' } | { tipo: 'luminaria' }

const COR_ITEM = new THREE.Color(1, 0.8235, 0.7059)
const COR_FOGO = new THREE.Color(0.61, 0.175, 0)
const GANHO = 2.2                  // projeto/luz.js: força 1 do jogo no centro do ladrilho
const RAIO_FOGUEIRA = 10           // raioFogueira(360, fora) do luz.js
const RAIO_LUMINARIA = 8           // PROVISÓRIO: falta o LightRadius do .tiles do jogo
const INTENSIDADE = Math.PI * 1.6  // motor: luz × π = 1 no material (Lambert); 1,6 = queda decay 1 alcança o ladrilho vizinho
/** Sombras de fonte custam 6 passadas (ponto) ou 1 (cone): só as primeiras projetam. */
export const SOMBRAS_MAX = 4

/** Item do catálogo → fonte de luz do jogo (id do item do jogo, fogueira ou luminária). */
const POR_ID: Record<string, Fonte> = {
  'objeto.candleground': { tipo: 'item', item: 'Base.CandleLit' },
  'movel.constructedobjects_01_0': { tipo: 'item', item: 'Base.CandleLit' },
  'movel.constructedobjects_01_1': { tipo: 'item', item: 'Base.CandleLit' },
  'objeto.flashlight_anglehead_ground': { tipo: 'item', item: 'Base.FlashLight_AngleHead' },
  'objeto.flashlight_anglehead_army_ground': { tipo: 'item', item: 'Base.FlashLight_AngleHead_Army' },
  'objeto.flashlight_improvised': { tipo: 'item', item: 'Base.Flashlight_Crafted' },
  'objeto.flashlightground': { tipo: 'item', item: 'Base.Torch' },
  'objeto.handgun_light_ground': { tipo: 'item', item: 'Base.GunLight' },
  'objeto.handtorchground': { tipo: 'item', item: 'Base.HandTorch' },
  'objeto.penlight': { tipo: 'item', item: 'Base.PenLight' },
  'objeto.lantern_hurricane': { tipo: 'item', item: 'Base.Lantern_HurricaneLit' },
  'objeto.lantern_hurricane_copper': { tipo: 'item', item: 'Base.Lantern_Hurricane_CopperLit' },
  'objeto.lantern_hurricane_forged': { tipo: 'item', item: 'Base.Lantern_Hurricane_ForgedLit' },
  'objeto.lantern_hurricane_gold': { tipo: 'item', item: 'Base.Lantern_Hurricane_GoldLit' },
  'objeto.lantern_hurricane_silver': { tipo: 'item', item: 'Base.Lantern_Hurricane_SilverLit' },
  'objeto.lantern_improvised': { tipo: 'item', item: 'Base.Lantern_CraftedElectric' },
  'objeto.lantern_propane': { tipo: 'item', item: 'Base.Lantern_Propane' },
  'objeto.zippoground': { tipo: 'item', item: 'Base.Lighter' },
  'objeto.w_lighter': { tipo: 'item', item: 'Base.Lighter' },
  'objeto.lighterdisposable': { tipo: 'item', item: 'Base.LighterDisposable' },
  'objeto.lighterbbq': { tipo: 'item', item: 'Base.LighterBBQ' },
  'modelo.campfirematerials': { tipo: 'fogueira' },
  'efeito.fire': { tipo: 'fogueira' },
  'movel.carpentry_02_59': { tipo: 'luminaria' },
}

export function fonteDeLuz(itemId: string): Fonte | null {
  const f = POR_ID[itemId]
  if (f) return f.tipo === 'item' && !ITENS[f.item] ? null : f
  return /^movel\.lighting_(indoor|outdoor)_/.test(itemId) ? { tipo: 'luminaria' } : null
}

/** Dados da fonte já no motor: cor, alcance (ladrilhos), força, cone (meio-ângulo em rad; 0 = luz em volta), fogo tremula. */
export function dadosDaFonte(f: Fonte) {
  if (f.tipo === 'fogueira') return { cor: COR_FOGO, raio: RAIO_FOGUEIRA, forca: GANHO, cone: 0, fogo: true }
  if (f.tipo === 'luminaria') return { cor: COR_ITEM, raio: RAIO_LUMINARIA, forca: GANHO, cone: 0, fogo: false }
  const it = ITENS[f.item]
  // vela e lampião: brilho do luz.js (Jose, 10/12: "forte demais")
  const forca = /Candle/.test(f.item) ? 0.8 : /Lantern/.test(f.item) ? 1.25 : Math.min(1, it.forca) * GANHO
  return { cor: COR_ITEM, raio: it.dist, forca, cone: it.cone ? Math.acos(it.dot) : 0, fogo: /Candle/.test(f.item) || /Lighter/.test(f.item) }
}

/**
 * Luz do objeto, já no lugar (filho do grupo do objeto): em volta (ponto) ou em cone para a frente (-z, como o marcador).
 * altura = topo do modelo; a luz sai um pouco abaixo (chama, lâmpada). sombra = esta fonte projeta sombra.
 */
export function criarLuz(f: Fonte, altura: number, sombra: boolean): THREE.Object3D {
  const d = dadosDaFonte(f)
  const y = Math.max(0.15, f.tipo === 'luminaria' ? altura * 0.85 : altura * 0.7)
  let luz: THREE.PointLight | THREE.SpotLight
  if (d.cone) {
    const s = new THREE.SpotLight(d.cor, d.forca * INTENSIDADE, d.raio, d.cone, 0.35, 1)
    s.position.set(0, y, 0)
    s.target.position.set(0, y * 0.6, -3)
    s.add(s.target)
    s.target.position.sub(s.position)
    luz = s
  } else {
    luz = new THREE.PointLight(d.cor, d.forca * INTENSIDADE, d.raio, 1)
    luz.position.set(0, y, 0)
  }
  luz.name = 'luz-objeto'
  luz.castShadow = sombra
  if (sombra) {
    luz.shadow.mapSize.set(512, 512)
    luz.shadow.bias = -0.002
    luz.shadow.normalBias = 0.03
    luz.shadow.camera.near = 0.05
  }
  if (d.fogo) {   // fogo tremula de leve (mesma onda do luz.js); luz de pilha não
    const base = luz.intensity
    luz.userData.mover = (t: number) => { luz.intensity = base * (0.9 + 0.06 * Math.sin(t * 27) + 0.04 * Math.sin(t * 69 + 1.7)) }
  }
  return luz
}

// ---------- luz do céu dentro de casa ----------
/** Quanto do céu chega a cada ladrilho: 1 ao ar livre; com teto (piso de andar acima) a luz entra pelos lados abertos,
 *  portas e janelas e cai a cada ladrilho; cômodo fechado (teto + paredes) = 0. Escolha visual, como o GANHO. */
export const QUEDA_CEU = 0.62
export const PASSA = { livre: 1, porta: 0.8, janela: 0.55 } as const
/** Escuro mínimo de um cômodo fechado (só não some de vez). */
export const CEU_MIN = 0.06

type CenaCeu = { largura: number; profundidade: number; andares: number; pisos: { x: number; z: number; andar: number }[]
  paredes: { x: number; z: number; andar: number; lado: 'n' | 'o'; abertura?: 'porta' | 'janela' }[] }

/** Céu por ladrilho, andar a andar (linha = andar × profundidade + z). */
export function mapaCeu(c: CenaCeu): Float32Array {
  const L = c.largura, P = c.profundidade, A = Math.max(1, c.andares)
  const v = new Float32Array(L * P * A)
  const teto = new Set<string>()
  for (const p of c.pisos) for (let a = 0; a < p.andar; a++) teto.add(`${a}:${p.x}:${p.z}`)
  const borda = new Map<string, number>()   // aresta → quanto passa
  for (const w of c.paredes) borda.set(`${w.andar}:${w.x}:${w.z}:${w.lado}`, w.abertura ? PASSA[w.abertura] : 0)
  const passa = (a: number, x: number, z: number, l: 'n' | 'o') => borda.get(`${a}:${x}:${z}:${l}`) ?? PASSA.livre
  for (let a = 0; a < A; a++) {
    const i0 = a * P * L
    const coberto: boolean[] = []
    for (let z = 0; z < P; z++) for (let x = 0; x < L; x++) { const k = z * L + x; coberto[k] = teto.has(`${a}:${x}:${z}`); v[i0 + k] = coberto[k] ? 0 : 1 }
    const ler = (x: number, z: number) => (x < 0 || z < 0 || x >= L || z >= P ? 1 : v[i0 + z * L + x])
    // relaxa até parar (grid pequeno); cada passo leva a luz um ladrilho adiante
    for (let mudou = true, n = 0; mudou && n < L + P + 4; n++) {
      mudou = false
      for (let z = 0; z < P; z++) for (let x = 0; x < L; x++) {
        const k = z * L + x
        if (!coberto[k]) continue
        const m = Math.max(
          ler(x, z - 1) * passa(a, x, z, 'n'), ler(x, z + 1) * passa(a, x, z + 1, 'n'),
          ler(x - 1, z) * passa(a, x, z, 'o'), ler(x + 1, z) * passa(a, x + 1, z, 'o')) * QUEDA_CEU
        if (m > v[i0 + k] + 1e-4) { v[i0 + k] = m; mudou = true }
      }
    }
  }
  return v
}

/** Uniformes únicos de todos os materiais iluminados (há um só visor 3D na Central). */
const CEU = {
  mzCeu: { value: new THREE.DataTexture(new Uint8Array([255]), 1, 1, THREE.RedFormat) as THREE.DataTexture },
  mzTam: { value: new THREE.Vector3(1, 1, 1) },     // largura, profundidade, andares
  mzAndar: { value: 1 },
  mzTom: { value: new THREE.Color('#ffffff') },
}
CEU.mzCeu.value.needsUpdate = true

/** Liga o mapa de céu e o tom da hora da cena montada em todos os materiais iluminados. */
export function definirCeu(c: CenaCeu, tom: THREE.ColorRepresentation, alturaAndar: number) {
  const f = mapaCeu(c)
  const px = new Uint8Array(f.length)
  for (let i = 0; i < f.length; i++) px[i] = Math.round((CEU_MIN + (1 - CEU_MIN) * f[i]) * 255)
  const t = new THREE.DataTexture(px, c.largura, c.profundidade * Math.max(1, c.andares), THREE.RedFormat)
  t.magFilter = t.minFilter = THREE.NearestFilter   // nítido: a luz de fora não vaza por baixo da parede
  t.needsUpdate = true
  CEU.mzCeu.value.dispose()
  CEU.mzCeu.value = t
  CEU.mzTam.value.set(c.largura, c.profundidade, Math.max(1, c.andares))
  CEU.mzAndar.value = alturaAndar
  CEU.mzTom.value.set(tom)
  return f
}
/** Céu (0–1) de um ponto, para escolher quem projeta sombra. */
export const ceuEm = (f: Float32Array, c: { largura: number; profundidade: number }, x: number, z: number, andar: number) => {
  const xi = Math.min(c.largura - 1, Math.max(0, Math.floor(x))), zi = Math.min(c.profundidade - 1, Math.max(0, Math.floor(z)))
  return f[(andar * c.profundidade + zi) * c.largura + xi] ?? 1
}

/** Céu e tom da hora no shader: luz ambiente (hemisfério) e a parte acesa do desenho caem dentro de casa. */
function comCeu(m: THREE.MeshLambertMaterial) {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, CEU)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMz;')
      .replace('#include <project_vertex>', `#include <project_vertex>
  vec4 mzP = vec4(transformed, 1.0);
  vec3 mzN = objectNormal;
  #ifdef USE_INSTANCING
    mzP = instanceMatrix * mzP; mzN = mat3(instanceMatrix) * mzN;
  #endif
  // um pouco para fora da face: cada lado da parede lê o próprio ladrilho
  vMz = (modelMatrix * mzP).xyz + normalize(mat3(modelMatrix) * mzN) * 0.2;`)
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vMz;
uniform sampler2D mzCeu; uniform vec3 mzTam; uniform float mzAndar; uniform vec3 mzTom;
float mzLerCeu() {
  float a = clamp(floor((vMz.y + 0.05) / mzAndar), 0.0, mzTam.z - 1.0);
  vec2 t = clamp(vMz.xz, vec2(0.0), mzTam.xy - 0.001);
  return texture2D(mzCeu, vec2((floor(t.x) + 0.5) / mzTam.x, (a * mzTam.y + floor(t.y) + 0.5) / (mzTam.y * mzTam.z))).r;
}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  float mzC = mzLerCeu();\n  totalEmissiveRadiance *= mzTom * mzC;')
      .replace('#include <lights_fragment_end>', '  irradiance *= mzC;\n#include <lights_fragment_end>')
  }
  m.customProgramCacheKey = () => 'mz-ceu'
  return m
}

/**
 * Material de desenho do jogo (piso, parede, móvel 3D, boneco) que recebe luz e sombra.
 * O desenho já vem iluminado pelo jogo: uma parte fica acesa sozinha no tom da hora (`tom`), o resto vem das luzes da cena.
 * Assim a sombra aparece, a noite escurece e a fogueira/lanterna clareia o que está perto.
 */
export const PROPRIA = 0.35
export const RECEBIDA = 0.72
export function materialIluminado(p: THREE.MeshLambertMaterialParameters) {
  if (p.vertexColors) return comCeu(new THREE.MeshLambertMaterial(p))   // a parte acesa ignoraria a cor por vértice
  const base = new THREE.Color(p.color ?? '#ffffff')
  return comCeu(new THREE.MeshLambertMaterial({
    ...p,
    color: base.clone().multiplyScalar(RECEBIDA),
    emissive: base.clone().multiplyScalar(PROPRIA),   // × tom da hora e × céu no shader (comCeu)
    ...(p.map ? { emissiveMap: p.map } : {}),
  }))
}
