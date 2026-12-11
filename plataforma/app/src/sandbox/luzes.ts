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

/**
 * Material de desenho do jogo (piso, parede, móvel 3D, boneco) que recebe luz e sombra.
 * O desenho já vem iluminado pelo jogo: uma parte fica acesa sozinha no tom da hora (`tom`), o resto vem das luzes da cena.
 * Assim a sombra aparece, a noite escurece e a fogueira/lanterna clareia o que está perto.
 */
export const PROPRIA = 0.35
export const RECEBIDA = 0.72
export function materialIluminado(p: THREE.MeshLambertMaterialParameters & { tom?: THREE.ColorRepresentation }) {
  const { tom = '#ffffff', ...resto } = p
  if (resto.vertexColors) return new THREE.MeshLambertMaterial(resto)   // a parte acesa ignoraria a cor por vértice
  const base = new THREE.Color(resto.color ?? '#ffffff')
  return new THREE.MeshLambertMaterial({
    ...resto,
    color: base.clone().multiplyScalar(RECEBIDA),
    emissive: base.clone().multiply(new THREE.Color(tom)).multiplyScalar(PROPRIA),
    ...(resto.map ? { emissiveMap: resto.map } : {}),
  })
}
