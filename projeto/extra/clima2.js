// clima2.js (15/12, frente "clima" do catálogo): VENTO, TEMPESTADE e INCÊNDIO como o jogo faz, com os sprites e sons do jogo (regra 14).
// Assets: python -X utf8 pipeline/pz/add_clima.py "<media>"  ->  assets/clima/*.png (+ sons em assets/sfx/Ambiente e Clima/).
//
// Como o jogo faz (lido no projectzomboid.jar, B42):
//  - VENTO  ClimateManager.windIntensity 0..1 e windAngleIntensity -1..1. O que se vê: a vegetação balança (ObjectRenderEffects: o jogo desloca os
//           cantos de cima do desenho da árvore/arbusto, em rajadas e "rustles"), a chuva e a neve inclinam (IsoWeatherFX.windAngle) e a sombra das
//           nuvens (WeatherFx.pack clouds_0..5, CloudParticle) corre pelo chão. O jogo NÃO tem partícula própria de vento (folha, poeira): não criamos.
//  - CHUVA  RainParticle: riscos (Tiles2x.pack Rain_00_0) na direção do vento + respingo no chão (RainSplash_00_0..3).
//  - TEMPESTADE  WeatherPeriod de tempestade = chuva forte + vento forte + ThunderStorm (clarão que soma na luz global + trovão) + luz do dia escura.
//  - INCÊNDIO  IsoFire: um fogo por ladrilho, 30 quadros (NUM_FRAMES_FIRE), estágios de vida (setLifeStage):
//           0 Fire_01 · 1 Smoke_02 + Fire_02 · 2 Smoke_03 + Fire_03 · 3 Smoke_02 + Fire_02 · 4 Smoke_01 (só fumaça). Spread(): passa para um ladrilho
//           vizinho (8 direções). Fumaça com smokeTintMod (0.5, 0.5, 0.5). Luz LIGHT_R/G/B = 0.61 / 0.175 / 0. Ladrilho queimado: floors_burnt_01_*.
//
// Uso (a cada quadro f, depois de frame(f)/light() e do show() da cena):
//   import * as CL2 from './extra/clima2.js';
//   CL2.vento(f, .8, { C });                         // k 0..1; C = cena(s) de tiles.js cuja vegetação balança; devolve a inclinação para a chuva
//   CL2.chuva(x, z, f, 1);                           // chuva do jogo em volta de (x, z), inclinada pelo último vento()
//   CL2.tempestade(f, { C, at: [x, z], raios: [18, 78] });   // tudo junto: céu escuro + vento forte + chuva forte + clarões
//   const fogo = CL2.incendio({ C, i: 2, j: 1 }, { raio: 2, passo: 20 });   // uma vez, ao montar a cena
//   fogo.update(f);                                  // a cada quadro: o fogo nasce no alvo e passa de ladrilho em ladrilho
//   CL2.desligar();                                  // apaga vento, chuva e céu de tempestade (o incêndio: fogo.off())
// Som (não toca no render; entra no cfg do episódio): CL2.SONS e CL2.sonsTempestade(raios).
import { THREE, scene, cam, prop, W, H } from '../engine.js';
import * as CEN from '../cenarios.js';

const BASE = new URL('../assets/clima/', import.meta.url).href;
const K = Math.SQRT2 / 128;                                   // = tiles.js: unidades de mundo por pixel do sprite
const D = new THREE.Vector3(1, .82, 1).normalize();           // direção da câmera do jogo (engine.js DIR)
const RT = new THREE.Vector3(1, 0, -1).normalize();           // direita da tela
const UP = new THREE.Vector3(0, 1, 0).addScaledVector(D, -D.y).normalize();   // cima da tela
const BASIS = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(RT, UP, D));
const R = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

// ---------- texturas do jogo ----------
const img = n => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('clima2: falta assets/clima/' + n + '.png (rode pipeline/pz/add_clima.py)'); res(null); }; im.src = BASE + n + '.png'; });
const NOMES = ['fire_01', 'fire_02', 'fire_03', 'smoke_01', 'smoke_02', 'smoke_03', 'rain_00_0', 'rainsplash_00', 'clouds_0', 'clouds_1', 'clouds_2', 'clouds_3', 'clouds_4', 'clouds_5'];
const IMG = Object.fromEntries(await Promise.all(NOMES.map(async n => [n, await img(n)])));
const tex = (n, nearest) => { const t = new THREE.Texture(IMG[n] || undefined); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = nearest ? THREE.NearestFilter : THREE.LinearFilter; t.needsUpdate = !!IMG[n]; return t; };
export const pronto = NOMES.every(n => IMG[n]);              // false = faltam sprites (rodar add_clima.py)

// camadas 2D por cima do canvas (mesmo esquema de cenarios.js)
const LAYER = {};
function layer(k, css = '') { if (LAYER[k]) return LAYER[k]; const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0;' + css;
  const gl = document.getElementById('gl'); gl.parentNode.insertBefore(d, gl.nextSibling); return LAYER[k] = d; }

// =====================================================================================================================
// VENTO
// =====================================================================================================================
const VEG = /^(e_(?!newgrassbase)|f_|d_|vegetation_)/;       // árvores (e_*), arbustos e flores (f_*), plantas (d_*, vegetation_*); o piso de grama fica de fora
const nomeDe = m => { if (m.userData && m.userData.tile) return m.userData.tile; const im = m.material && m.material.map && m.material.map.image, s = im && im.src;
  return s ? decodeURIComponent(s.slice(s.lastIndexOf('/') + 1).replace(/\.png.*$/, '')) : ''; };
const VCACHE = new WeakMap(), MEXIDOS = new Set(), _m = new THREE.Matrix4(), _sh = new THREE.Matrix4();
let VENTO = { k: 0, dir: 1, inc: 0 };
/** Vegetação de uma cena (filhos diretos de C.G com sprite de planta). `vegetacao(C, true)` refaz a lista (depois de pôr planta nova). */
export function vegetacao(C, refazer) { if (!refazer && VCACHE.has(C)) return VCACHE.get(C);
  const l = C.G.children.filter(m => !m.isInstancedMesh && VEG.test(nomeDe(m))); if (l.length) VCACHE.set(C, l); return l; }
/** Balanço do vento no ponto (x, z) do mundo, no quadro f: rajada que atravessa o lugar + tremor curto. Devolve -1..1 (já com o sentido). */
export function rajada(x, z, f, k = 1, dir = 1) { const fase = f * .07 - dir * (x - z) * .22;   // a rajada anda na direção do vento (direita da tela = x - z)
  const g = .5 + .5 * Math.sin(fase) * Math.sin(fase * .37 + 1.3), tremor = Math.sin(f * .55 + x * 1.9 + z * 2.3) * .5 + Math.sin(f * .93 + x * .7) * .5;
  return dir * k * (.3 + .7 * g) + tremor * .16 * k; }
/**
 * vento(f, k, o): k = intensidade 0..1 (ClimateManager.windIntensity). vento(f, 0) desliga.
 *   o.C     cena (ou lista de cenas) de tiles.js: árvores, arbustos e plantas balançam (o topo do desenho anda, o pé fica preso, como no jogo)
 *   o.dir   sentido: +1 = para a direita da tela (padrão), -1 = para a esquerda (windAngleIntensity)
 *   o.alvos malhas extras para balançar (ex.: arvore3d, planta criada à parte)
 *   o.nuvens  sombra das nuvens do jogo correndo no chão (padrão: ligada; false desliga; número = força 0..1)
 *   o.amp   quanto o topo anda (padrão .085 = cerca de 16 px numa árvore do jogo com vento máximo)
 * Devolve { k, dir, inc }: inc = inclinação para a chuva()/neve.
 */
export function vento(f, k = 1, o = {}) { k = clamp(k); const dir = o.dir === -1 ? -1 : 1, amp = o.amp ?? .085;
  const cenas = o.C ? [].concat(o.C) : [], lista = cenas.flatMap(C => vegetacao(C)).concat(o.alvos || []);
  if (k <= .005) { parar(); nuvens(f, 0); return VENTO = { k: 0, dir, inc: 0 }; }
  for (const m of lista) { if (!m.visible) continue; const p = m.parent, px = (p ? p.position.x : 0) + m.position.x, pz = (p ? p.position.z : 0) + m.position.z;
    const s = rajada(px, pz, f, k, dir) * amp;
    // cisalha no plano da tela: cada ponto anda para a direita da tela na proporção da altura dele (o pé, em y = 0, não sai do lugar)
    m.updateMatrix(); _sh.set(1, RT.x * s, 0, 0, 0, 1, 0, 0, 0, RT.z * s, 1, 0, 0, 0, 0, 1);
    m.matrixAutoUpdate = false; m.matrix.premultiply(_sh); m.matrixWorldNeedsUpdate = true; MEXIDOS.add(m); }
  nuvens(f, o.nuvens === false ? 0 : (typeof o.nuvens === 'number' ? o.nuvens : 1) * k, dir);
  return VENTO = { k, dir, inc: dir * k * .55 }; }
function parar() { MEXIDOS.forEach(m => { m.matrixAutoUpdate = true; m.updateMatrix(); m.matrixWorldNeedsUpdate = true; }); MEXIDOS.clear(); }

// sombra das nuvens (WeatherFx.pack clouds_0..5): manchas escuras e macias que correm com o vento por cima do mundo
let NUV = null;
function nuvens(f, k, dir = 1) { if (k <= .01) { if (NUV) NUV.d.style.opacity = 0; return; }
  if (!NUV) { const d = layer('c2nuvens', 'mix-blend-mode:multiply;'), c = document.createElement('canvas'); c.width = W / 2; c.height = H / 2; c.style.cssText = 'width:100%;height:100%;display:block'; d.appendChild(c); NUV = { d, c, x: c.getContext('2d') }; }
  const { x, c } = NUV; NUV.d.style.opacity = 1; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  const vel = (2.2 + 5.5 * k) * dir, cam2 = (n, esc, ox, oy, a) => { const im = IMG[n]; if (!im) return; const pt = x.createPattern(im, 'repeat'); pt.setTransform(new DOMMatrix().translate(ox, oy).scale(esc, esc * .62)); x.globalAlpha = a; x.fillStyle = pt; x.fillRect(0, 0, c.width, c.height); };
  cam2('clouds_0', 2.4, f * vel, f * vel * .12, .26 * k); cam2('clouds_3', 3.3, f * vel * .7 + 190, f * vel * .1 + 120, .2 * k); x.globalAlpha = 1; }

// =====================================================================================================================
// CHUVA do jogo, inclinada pelo vento
// =====================================================================================================================
const GOTAS = 1500, RESP = 160;
let CH = null;
export const malhasDaChuva = () => CH ? [CH.risco, ...CH.resp] : [];   // mundo.js: a chuva não cai dentro do cômodo fechado
function montarChuva() { const g = new THREE.PlaneGeometry(1, 1).translate(0, .5, 0);   // risco: base (a ponta da gota, parte mais forte do Rain_00_0) na origem
  const risco = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: tex('rain_00_0'), transparent: true, depthWrite: false, opacity: .75, side: THREE.DoubleSide, color: '#dfe8f2' }), GOTAS);
  risco.frustumCulled = false; risco.renderOrder = 6; prop(risco);
  // respingo: 4 quadros do RainSplash_00 (folha 4 x 1): uma malha por quadro, cada respingo entra na malha do quadro em que está
  const resp = [0, 1, 2, 3].map(q => { const t = tex('rainsplash_00', true); t.repeat.set(.25, 1); t.offset.set(q * .25, 0);
    const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(16 * K * 1.6, 8 * K * 1.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: .8 }), RESP); m.frustumCulled = false; m.renderOrder = 5; return prop(m); });
  return { risco, resp }; }
const _p = new THREE.Vector3(), _d = new THREE.Vector3(), _l = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _b = new THREE.Matrix4(), _M = new THREE.Matrix4();
/**
 * chuva(cx, cz, f, k, o): chuva do jogo em volta de (cx, cz). k 0..1 (0 desliga; 1 = chuva forte de tempestade).
 *   o.inc   inclinação (-1..1; padrão: a do último vento()). o.area lado da caixa de chuva (padrão 16). o.respingo false tira os respingos do chão.
 */
export function chuva(cx, cz, f, k = 1, o = {}) { if (!CH) { if (k <= .02) return; CH = montarChuva(); }
  const on = k > .02; CH.risco.visible = on; CH.resp.forEach(m => { m.visible = on && o.respingo !== false; }); if (!on) return;
  const inc = o.inc ?? VENTO.inc, A = o.area || 16, alto = 8, n = Math.round(GOTAS * clamp(.25 + .75 * k)), vel = .5 + .45 * k;
  _d.set(0, -1, 0).addScaledVector(RT, inc).normalize();                       // para onde a gota cai: para baixo + empurrada pelo vento na tela
  _l.crossVectors(_d, D).normalize();                                          // largura do risco, de frente para a câmera
  _b.makeBasis(_l, _d.clone().negate(), new THREE.Vector3().crossVectors(_d, _l).normalize()); _q.setFromRotationMatrix(_b);
  for (let i = 0; i < n; i++) { const perto = R(i + 33), y = alto - ((f * vel * (.8 + perto * .5) + R(i + 400) * alto) % alto), len = (.5 + perto * .7) * (.7 + .6 * k);
    // o ponto do chão onde a gota cai é o mesmo com ou sem vento; no alto, ela vem de onde o vento sopra
    _p.set(cx + (R(i) - .5) * A + _d.x / _d.y * y, y, cz + (R(i + 900) - .5) * A + _d.z / _d.y * y);
    _s.set(.012 + perto * .012, len, 1); CH.risco.setMatrixAt(i, _M.compose(_p, _q, _s)); }
  CH.risco.count = n; CH.risco.instanceMatrix.needsUpdate = true; CH.risco.material.opacity = .35 + .4 * k;
  const cont = [0, 0, 0, 0], nr = Math.round(RESP * clamp(.3 + .7 * k)); _s.set(1, 1, 1);
  for (let i = 0; i < nr; i++) { const per = 6 + R(i + 70) * 4, t = f + R(i + 71) * per, ciclo = Math.floor(t / per), a = (t % per) / per, q = Math.min(3, Math.floor(a * 4)), sd = i * 7 + ciclo * 13;
    _p.set(cx + (R(sd) - .5) * A * .85, .03, cz + (R(sd + 1) - .5) * A * .85).addScaledVector(D, .05); CH.resp[q].setMatrixAt(cont[q]++, _M.compose(_p, BASIS, _s)); }
  CH.resp.forEach((m, q) => { m.count = cont[q]; m.instanceMatrix.needsUpdate = true; }); }

// =====================================================================================================================
// TEMPESTADE
// =====================================================================================================================
// Sons do jogo (media/sound, copiados por add_clima.py para assets/sfx/Ambiente e Clima/). No B42 o jogo toca os eventos pelo banco FMOD
// (Thunder / RumbleThunder = World/Weather/Thunder; Fire = World/Ambient/Fire); estes são os arquivos soltos que vêm na pasta do jogo.
const SFX = './assets/sfx/Ambiente e Clima/';
export const SONS = {
  vento: { dia: SFX + 'ambientOutsideWindyDay.ogg', noite: SFX + 'ambientOutsideWindyNight.ogg', dentro: SFX + 'ambientInsideWind.ogg', dentroChuva: SFX + 'ambientInsideWindRain.ogg' },
  tempestade: { fundo: SFX + 'ambientOutsideRainWindThunder.ogg', chuvaForte: SFX + 'ambientOutsideHeavyRain.ogg', chuvaForte2: SFX + 'HeavyRainFall.ogg', chuvaForte3: SFX + 'heavyRain.wav', chuva: SFX + 'rain.ogg', chuvaMata: SFX + 'ambientOutsideLightRainWoods.ogg' },
  trovao: [SFX + 'thunder1.wav', SFX + 'thunder2.wav', SFX + 'thunder3.wav', SFX + 'thunder.ogg', SFX + 'thundereffect.ogg'],
  trovaoLonge: [SFX + 'rumbleThunder1.wav', SFX + 'rumbleThunder2.wav', SFX + 'rumbleThunder3.wav'],
  fogo: { incendio: SFX + 'PZ_Fire.wav', fogueira: SFX + 'campfire.wav' },
};
/** Lista de sons de uma tempestade para o cfg do episódio: fundo (chuva + vento + trovão) e um trovão no quadro de cada clarão (som no mesmo quadro, regra 17). */
export function sonsTempestade(raios = [18, 78], fps = 30) {
  return [{ t: 0, arquivo: SONS.tempestade.fundo, evento: 'fundo', loop: true }].concat(raios.map((r, n) => ({ t: +(r / fps).toFixed(3), arquivo: SONS.trovao[n % 3], evento: 'Thunder' }))); }
/**
 * tempestade(f, o): céu escuro + vento forte + chuva forte + clarões de relâmpago. Chamar a cada quadro, depois do show() da cena.
 *   o.at [x, z] centro da chuva (padrão: para onde a câmera olha não é conhecido: passar). o.C cena(s) para a vegetação balançar.
 *   o.k força 0..1 (padrão 1). o.raios quadros dos clarões (padrão [18, 78]; [] = sem raio). o.escuro 0..1 (padrão .6). o.dir sentido do vento.
 * Devolve { clarao, vento } (clarao 0..1 no quadro: serve para acender luz de personagem junto).
 */
export function tempestade(f, o = {}) { const k = clamp(o.k ?? 1), [x, z] = o.at || [0, 0], raios = o.raios || [18, 78];
  CEN.clima('chuva', .55 + .45 * k);                                                   // a camada de chuva do canal (esfria e apaga a cor)
  const E = layer('c2tempestade', 'mix-blend-mode:multiply;background:linear-gradient(180deg, #3a4354 0%, #4a5262 45%, #5e6573 100%);'); E.style.opacity = (o.escuro ?? .6) * k;   // luz do dia de tempestade: escura e fria
  const v = vento(f, o.vento ?? (.55 + .45 * k), { C: o.C, dir: o.dir, alvos: o.alvos, nuvens: .6 });
  chuva(x, z, f, .6 + .4 * k, { area: o.area });
  const c = raios.length ? Math.max(...raios.map(r => CEN.raio(f, r))) : 0; CEN.clarao(c);   // relâmpago do jogo: piscos que decaem, somando na luz (cenarios.js)
  return { clarao: c, vento: v }; }
/** Desliga vento, chuva, sombra de nuvens e o céu de tempestade (o clima('chuva') de cenarios.js também). */
export function desligar() { parar(); nuvens(0, 0); VENTO = { k: 0, dir: 1, inc: 0 }; if (CH) { CH.risco.visible = false; CH.resp.forEach(m => { m.visible = false; }); }
  if (LAYER.c2tempestade) LAYER.c2tempestade.style.opacity = 0; CEN.clima('', 0); CEN.clarao(0); }

// =====================================================================================================================
// INCÊNDIO
// =====================================================================================================================
// estágios do IsoFire.setLifeStage: [folha do fogo, folha da fumaça]
const ESTAGIO = [['fire_01', null], ['fire_02', 'smoke_02'], ['fire_03', 'smoke_03'], ['fire_02', 'smoke_02'], [null, 'smoke_01']];
const FW = 128, FH = 256, COLS = 10, LIN = 3, NQ = 30;      // quadro 128 x 256, folha 10 x 3, 30 quadros (NUM_FRAMES_FIRE / NUM_FRAMES_SMOKE)
const MATF = {}; const matFolha = (n, fumaca, op) => { const k = n + '|' + op; if (MATF[k]) return MATF[k];
  return MATF[k] = new THREE.MeshBasicMaterial({ map: tex(n), transparent: true, depthWrite: false, opacity: op, color: fumaca ? new THREE.Color(.5, .5, .5) : new THREE.Color(1, 1, 1), side: THREE.DoubleSide }); };   // smokeTintMod (0.5, 0.5, 0.5); FIRE_TINT_MOD (1, 1, 1)
function quadroUV(geo, q) { const c = q % COLS, l = Math.floor(q / COLS), u0 = c / COLS, u1 = (c + 1) / COLS, v1 = 1 - l / LIN, v0 = 1 - (l + 1) / LIN, uv = geo.attributes.uv;
  uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0); uv.needsUpdate = true; }
let _brilho = null; const brilhoTex = () => { if (_brilho) return _brilho; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return _brilho = new THREE.CanvasTexture(c); };
const LUZ_FOGO = new THREE.Color(.61, .175, 0);              // IsoFire.LIGHT_R / LIGHT_G / LIGHT_B
const VIZ = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
/**
 * incendio(alvo, o): fogo do jogo que nasce num ladrilho e passa para os vizinhos, com fumaça e piso queimado. Montar UMA vez; depois fogo.update(f).
 *   alvo  { C, i, j }                   C = cena de tiles.js; (i, j) = ladrilho onde começa
 *         { C, i, j, tiles: [[i, j]...] }  só estes ladrilhos podem pegar fogo (ex.: os da casa, a fileira de arbustos); sem tiles: o.raio em volta
 *   o.raio    até onde espalha, em ladrilhos (padrão 2)            o.max     limite de ladrilhos em chamas (padrão 40)
 *   o.f0      quadro em que o primeiro ladrilho acende (padrão 0)   o.passo   quadros, em média, para passar ao vizinho (padrão 22)
 *   o.estagio quadros em cada estágio de vida (padrão 26)           o.vida    true = o fogo de cada ladrilho segue até o fim (estágios 3 e 4, só fumaça, e apaga);
 *                                                                              padrão false = cresce até o estágio 2 (Fire_03 + Smoke_03) e fica
 *   o.fumaca  opacidade da fumaça (padrão .55)   o.queimado false = não põe o piso queimado   o.brilho false = sem o clarão laranja no chão
 *   o.vel     quadros do sprite por quadro do vídeo (padrão 1: os 30 quadros dão a volta em 1 s)   o.seed  muda a ordem do espalhamento
 * Devolve { tiles: [{ i, j, f0 }], update(f), estagioDe(i, j, f), ativos(f), centro(f), fim, off() }.
 */
export function incendio(alvo, o = {}) { const C = alvo.C, raio = o.raio ?? 2, passo = o.passo ?? 22, est = o.estagio ?? 26, seed = o.seed ?? 1, f0 = o.f0 ?? 0, vel = o.vel ?? 1;
  const chave = (i, j) => i + ',' + j, pode = alvo.tiles ? new Set(alvo.tiles.map(([i, j]) => chave(i, j))) : null;
  const dentro = (i, j) => pode ? pode.has(chave(i, j)) : Math.max(Math.abs(i - alvo.i), Math.abs(j - alvo.j)) <= raio;
  // ordem do espalhamento (determinística): cada ladrilho aceso tenta um vizinho por vez, como o Spread() do jogo, com um atraso sorteado
  const T = [{ i: alvo.i, j: alvo.j, f0 }], tem = new Set([chave(alvo.i, alvo.j)]), fila = [T[0]]; let n = 0;
  while (fila.length && T.length < (o.max ?? 40)) { fila.sort((a, b) => a.f0 - b.f0); const t = fila.shift(); let k = 0;
    const ordem = VIZ.map((v, q) => [R(seed * 31 + t.i * 7.3 + t.j * 13.1 + q * 3.7), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    for (const [di, dj] of ordem) { const i = t.i + di, j = t.j + dj; if (tem.has(chave(i, j)) || !dentro(i, j)) continue; k++;
      const novo = { i, j, f0: Math.round(t.f0 + passo * k * (.6 + .8 * R(seed * 17 + (n++) * 5.1))) }; tem.add(chave(i, j)); T.push(novo); fila.push(novo); if (T.length >= (o.max ?? 40)) break; } }
  T.sort((a, b) => a.f0 - b.f0);
  const G = new THREE.Group(); C.G.add(G);
  const plano = (ordem, fz) => { const g = new THREE.PlaneGeometry(FW * K, FH * K), m = new THREE.Mesh(g, matFolha('fire_01', false, 1)); m.quaternion.copy(BASIS); m.renderOrder = ordem; m.visible = false; m.userData.fz = fz; G.add(m); return m; };
  const pos = (m, t) => m.position.set(t.i, 0, t.j).addScaledVector(UP, (FH / 2 - 32) * K).addScaledVector(D, m.userData.fz);   // âncora do ladrilho do jogo (centro em x, base a 32 px do pé), como C.placa
  const pega = fn => { const antes = new Set(C.G.children); fn(); return C.G.children.filter(m => !antes.has(m)); };
  T.forEach((t, q) => { t.fase = Math.floor(R(seed + q * 9.7) * NQ); t.fumaca = plano(3, .5); t.fogo = plano(4, .62); pos(t.fumaca, t); pos(t.fogo, t);
    if (o.brilho !== false) { t.brilho = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: brilhoTex(), color: LUZ_FOGO, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      t.brilho.position.set(t.i, .05, t.j); t.brilho.renderOrder = 2; t.brilho.visible = false; G.add(t.brilho); }
    if (o.queimado !== false) { t.queimado = pega(() => C.chao(q % 2 ? 'floors_burnt_01_2' : 'floors_burnt_01_1', t.i, t.j, t.i, t.j, { y: .04, decalque: 1.5 })); t.queimado.forEach(m => { m.visible = false; }); } });
  const fim = o.vida ? Math.max(...T.map(t => t.f0)) + est * 5 : Infinity;
  const estagioDe = (t, f) => { const a = f - t.f0; if (a < 0) return -1; const e = Math.floor(a / est); return o.vida ? (e > 4 ? 5 : e) : Math.min(2, e); };   // -1 = ainda não pegou; 5 = apagou (só o piso queimado)
  const F = { tiles: T, fim, G,
    estagioDe: (i, j, f) => { const t = T.find(x => x.i === i && x.j === j); return t ? estagioDe(t, f) : -1; },
    ativos: f => T.filter(t => { const e = estagioDe(t, f); return e >= 0 && e < 4; }),
    centro(f) { const a = F.ativos(f); if (!a.length) return null; return { x: C.x(a.reduce((s, t) => s + t.i, 0) / a.length), z: C.z(a.reduce((s, t) => s + t.j, 0) / a.length), n: a.length }; },
    update(f) { G.visible = true;
      for (const t of T) { const e = estagioDe(t, f), a = f - t.f0, vivo = e >= 0 && e <= 4, [sf, ss] = vivo ? ESTAGIO[e] : [null, null], q = ((Math.floor(a * vel) + t.fase) % NQ + NQ) % NQ;
        const entra = clamp(a / 8), sai = o.vida && e === 4 ? clamp(1 - (a - est * 4) / est * 1.0 + .25) : 1;   // acende em 8 quadros; a última fumaça some aos poucos
        t.fogo.visible = !!sf; if (sf) { t.fogo.material = matFolha(sf, false, 1); quadroUV(t.fogo.geometry, q); t.fogo.scale.setScalar(e === 0 ? .6 + .4 * entra : 1); }
        t.fumaca.visible = !!ss; if (ss) { t.fumaca.material = matFolha(ss, true, +(Math.round((o.fumaca ?? .55) * sai * 10) / 10).toFixed(1)); quadroUV(t.fumaca.geometry, (q + 11) % NQ); }
        if (t.brilho) { t.brilho.visible = !!sf; if (sf) t.brilho.material.opacity = (.28 + .14 * [1, 2, 3, 2][e]) * entra * (.85 + .15 * Math.sin(f * .9 + t.fase)); }   // luz que oscila (lightOscillator)
        if (t.queimado) t.queimado.forEach(m => { m.visible = e >= 1; }); }
      return F; },
    off() { G.visible = false; T.forEach(t => t.queimado && t.queimado.forEach(m => { m.visible = false; })); return F; } };
  return F; }

// CHAMA da fogueira acesa (SCampfireGlobalObject.lua: IsoFire com AttachAnim 'Fire' '01', 30 quadros, sobre o desenho camping_01_5): um plano que toca a folha Fire_01.
// chama(): malha solta; quem usa põe a posição do ladrilho em chama.em(x, y, z) e o quadro em chama.set(f)
export function chama(fase = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(FW * K, FH * K), matFolha('fire_01', false, 1)); m.quaternion.copy(BASIS); m.renderOrder = 4; m.userData.tile = 'fire_01'; m.userData.chama = true;
  return { m, em(x, y, z) { m.position.set(x, y, z).addScaledVector(UP, (FH / 2 - 32) * K).addScaledVector(D, .62); }, set(f) { quadroUV(m.geometry, ((Math.floor(f) + fase) % NQ + NQ) % NQ); } }; }
