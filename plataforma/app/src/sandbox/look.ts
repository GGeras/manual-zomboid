/**
 * Filtro de cinema ao vivo (Sandbox e Catálogo): aproximação em WebGL dos looks de projeto/cinema/looks.json.
 * O vídeo usa a mesma receita no ffmpeg (pipeline/cinema.py → grade): halo nas luzes, curva base, colorbalance,
 * saturação/contraste, aberração, vinheta, curva de celular, grão. As curvas aqui são lineares entre os pontos
 * (no ffmpeg são suaves): a prévia serve para escolher o look, o final sai do pos.py.
 */
import * as THREE from 'three'
import DADOS from './looks.json'

export type Look = {
  nome: string; desc: string; halo: number; base: string | null; cor: string | null
  sat: number; contraste: number; aberracao: number; vinheta: number; grao: number; extra?: string
}
export const LOOKS = DADOS.looks as Record<string, Look>
export const CELULAR = DADOS.celular

const MAXP = 8
/** "0/0 0.2/0.22 …" → pontos x,y (até 8) para o shader. */
function curva(txt: string | null): { pts: THREE.Vector2[]; n: number } {
  const pts = (txt ?? '0/0 1/1').trim().split(/\s+/).slice(0, MAXP).map((p) => { const [x, y] = p.split('/').map(Number); return new THREE.Vector2(x, y) })
  const n = pts.length
  while (pts.length < MAXP) pts.push(pts[n - 1].clone())
  return { pts, n }
}
/** "rs=-0.04:bs=0.05:…" → sombras, meios e altas (r, g, b cada). */
function balanco(txt: string | null) {
  const v: Record<string, number> = {}
  for (const p of (txt ?? '').split(':')) { const [k, x] = p.split('='); if (k && x) v[k] = Number(x) }
  const g = (k: string) => v[k] ?? 0
  return [new THREE.Vector3(g('rs'), g('gs'), g('bs')), new THREE.Vector3(g('rm'), g('gm'), g('bm')), new THREE.Vector3(g('rh'), g('gh'), g('bh'))]
}

const VERT = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`
const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tImg;
uniform vec2 uRes;
uniform float uTempo, uHalo, uSat, uContraste, uAberr, uVinheta, uGrao, uMacio, uLinear, uCorte;
uniform vec2 uBase[${MAXP}]; uniform int uNBase;
uniform vec2 uCel[${MAXP}]; uniform int uNCel;
uniform vec3 uSombra, uMeio, uAlta;

float curva(float x, vec2 p[${MAXP}], int n) {
  if (x <= p[0].x) return p[0].y;
  for (int i = 1; i < ${MAXP}; i++) {
    if (i >= n) break;
    if (x <= p[i].x) { float t = (x - p[i-1].x) / max(1e-5, p[i].x - p[i-1].x); return mix(p[i-1].y, p[i].y, t); }
  }
  return p[n-1].y;
}
vec3 curvas(vec3 c, vec2 p[${MAXP}], int n) { return vec3(curva(c.r, p, n), curva(c.g, p, n), curva(c.b, p, n)); }
// o look trabalha na imagem em sRGB (como o ffmpeg no vídeo pronto); a cena chega linear
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
vec3 tex(vec2 uv) { vec3 c = texture2D(tImg, uv).rgb; return uLinear > 0.5 ? srgb(c) : c; }
float acaso(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 px = 1.0 / uRes;
  // aberração (rgbashift): vermelho para um lado, azul para o outro
  vec3 c = vec3(tex(vUv - vec2(uAberr * px.x, 0.0)).r, tex(vUv).g, tex(vUv + vec2(uAberr * px.x, 0.0)).b);
  // gblur leve (lembrança)
  if (uMacio > 0.0) {
    vec3 s = c; float r = uMacio;
    s += tex(vUv + vec2(r, 0.0) * px) + tex(vUv - vec2(r, 0.0) * px);
    s += tex(vUv + vec2(0.0, r) * px) + tex(vUv - vec2(0.0, r) * px);
    c = s / 5.0;
  }
  // halo (halation): só as luzes acima de 60%, borradas e quentes, somadas em "screen"
  if (uHalo > 0.0) {
    vec3 h = vec3(0.0); float raio = 26.0 * uRes.y / 1920.0;
    for (int i = 0; i < 12; i++) {
      float a = float(i) * 0.5236; vec2 d = vec2(cos(a), sin(a));
      for (int k = 1; k <= 2; k++) {
        vec3 s = tex(vUv + d * raio * float(k) * 0.5 * px);
        h += max(vec3(0.0), (s - 0.6) / 0.4);
      }
    }
    h = h / 24.0 * vec3(1.0, 0.6, 0.42);
    c = 1.0 - (1.0 - c) * (1.0 - h * uHalo);
  }
  c = curvas(c, uBase, uNBase);
  // colorbalance: sombras, meios e altas
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  float ws = 1.0 - smoothstep(0.0, 0.5, l), wh = smoothstep(0.5, 1.0, l), wm = 1.0 - ws - wh;
  c += uSombra * ws + uMeio * wm + uAlta * wh;
  // eq: contraste e saturação
  c = (c - 0.5) * uContraste + 0.5;
  l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uSat);
  // vinheta
  vec2 q = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float r = length(q) / length(vec2(0.5 * uRes.x / uRes.y, 0.5));
  c *= pow(cos(clamp(r * uVinheta, 0.0, 1.5)), 4.0);
  // curva de celular + saturação final do pos.py
  c = curvas(clamp(c, 0.0, 1.0), uCel, uNCel);
  l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, 1.08);
  // grão que anda com o tempo
  c += (acaso(gl_FragCoord.xy + fract(uTempo) * 97.0) - 0.5) * 2.0 * uGrao / 255.0;
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
  if (vUv.x < uCorte) gl_FragColor = vec4(tex(vUv), 1.0);   // antes × depois (Catálogo)
}`

/** Material do filtro para uma textura (imagem do quadro já em sRGB). */
export function materialLook(look: Look, img: THREE.Texture | null, linear = true): THREE.ShaderMaterial {
  const b = curva(look.base), cel = curva(CELULAR), [s, m, h] = balanco(look.cor)
  const macio = /gblur=sigma=([\d.]+)/.exec(look.extra ?? '')
  return new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false,
    uniforms: {
      tImg: { value: img }, uRes: { value: new THREE.Vector2(1, 1) }, uTempo: { value: 0 },
      uHalo: { value: look.halo }, uSat: { value: look.sat }, uContraste: { value: look.contraste },
      uAberr: { value: look.aberracao }, uVinheta: { value: look.vinheta }, uGrao: { value: look.grao },
      uMacio: { value: macio ? Number(macio[1]) * 1.5 : 0 }, uLinear: { value: linear ? 1 : 0 }, uCorte: { value: 0 },
      uBase: { value: b.pts }, uNBase: { value: b.n }, uCel: { value: cel.pts }, uNCel: { value: cel.n },
      uSombra: { value: s }, uMeio: { value: m }, uAlta: { value: h },
    },
  })
}

/**
 * Passe final do visor: a cena vai para uma textura (linear) e o filtro desenha na tela já em sRGB.
 * Sem look: desenho direto (custo zero).
 */
export class PosLook {
  private alvo: THREE.WebGLRenderTarget | null = null
  private mat: THREE.ShaderMaterial | null = null
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
  private cenaQuad = new THREE.Scene()
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  look: string | null = null

  constructor(private renderer: THREE.WebGLRenderer) {
    this.quad.frustumCulled = false
    this.cenaQuad.add(this.quad)
  }

  usar(id: string | null) {
    const L = id ? LOOKS[id] : null
    this.look = L ? id : null
    this.mat?.dispose()
    this.mat = L ? materialLook(L, null) : null
    if (this.mat) this.quad.material = this.mat
    if (!L) { this.alvo?.dispose(); this.alvo = null }
  }

  render(scene: THREE.Scene, camera: THREE.Camera, tempo = 0) {
    const r = this.renderer
    if (!this.mat) { r.render(scene, camera); return }
    const tam = r.getDrawingBufferSize(new THREE.Vector2())
    if (!this.alvo || this.alvo.width !== tam.x || this.alvo.height !== tam.y) {
      this.alvo?.dispose()
      // linear em meia precisão (sem faixas nas sombras); o shader passa para sRGB antes do look
      this.alvo = new THREE.WebGLRenderTarget(tam.x, tam.y, { samples: 4, type: THREE.HalfFloatType })
    }
    r.setRenderTarget(this.alvo)
    r.render(scene, camera)
    r.setRenderTarget(null)
    this.mat.uniforms.tImg.value = this.alvo.texture
    this.mat.uniforms.uRes.value.set(tam.x, tam.y)
    this.mat.uniforms.uTempo.value = tempo
    r.render(this.cenaQuad, this.cam)
  }

  descartar() { this.alvo?.dispose(); this.mat?.dispose(); this.quad.geometry.dispose() }
}
