// EP 41 — Cerâmica e vidro — cenas (RASCUNHO v3, 09/12/2026). Lugar: oficinaMetal() SEM alteração (olaria incluída).
// v3 (pedido do Jose): cada take tem objetos 3D na bancada/chão, animação própria, modal do menu (cfg) e o personagem ANDA do take anterior
// até a bancada (corrida nos trechos longos, câmera acompanha). Extras montados só aqui, sprites do jogo, na ligação forja → olaria:
// Fornalha Primitiva, 2ª Fornalha Simples, Fornalha Avançada (Blast_Furnace) e Forno Abobadado (Dome_Kiln).
import { run } from './ep3d.js';
import { S, pose, flashAt, puff, sparks, light, scene, THREE, U, PZ } from './engine.js';
import { oficinaMetal, camOn, rota } from './cenarios.js';
import { tileLuz } from './tiles.js';
import { aberturaZumbi, iconeChao, noChao, PARA_CAM } from './animacoes.js';
const { clamp, lerp } = U;
window.EP.abertura = aberturaZumbi;

const { C } = oficinaMetal(40, 40);
const T = (n, i, j, h) => C.obj(n, i, j, { w: 1, d: 1, solida: true, h: h || 3.2 });   // h: caixa mais alta revela o topo do sprite (Jose: faltava pixel no topo das fornalhas)
T('crafted_01_112', 15, 1, 3.2);                                                                                     // Fornalha Primitiva (face S)
T('crafted_01_16', 17, 1, 3.2);                                                                                      // 2ª Fornalha Simples (face S)
T('crafted_02_11', 14, 4); T('crafted_02_9', 15, 4); T('crafted_02_8', 14, 5); T('crafted_02_10', 15, 5);       // Fornalha Avançada
T('crafted_01_81', 17, 4); T('crafted_01_83', 18, 4); T('crafted_01_80', 17, 5); T('crafted_01_82', 18, 5);     // Forno Abobadado

// topo das fornalhas do jogo (Jose: "falta textura no topo"): a caixa automática é baixa e o alto do desenho cai na face de cima, deixando furos; sobe a caixa
['crafted_01_61', 'crafted_01_20', 'crafted_01_42', 'crafted_01_116', 'crafted_01_38', 'crafted_02_26', 'crafted_02_27', 'crafted_02_33', 'crafted_01_35', 'crafted_01_55', 'crafted_01_16', 'crafted_01_120', 'crafted_01_18'].forEach(nm =>
  C.G.children.filter(o => o.userData.tile === nm && o.userData.h && o.visible && o.geometry && o.geometry.parameters).forEach(o => { const g = o.geometry.parameters; o.visible = false;
    C.obj(nm, o.position.x, o.position.z, { w: g.width, d: g.depth, h: o.userData.h + 2.6, ...(['crafted_02_33', 'crafted_01_18', 'crafted_01_16', 'crafted_01_120'].includes(nm) ? {} : { solida: true }) }); }));
const P = (i, j) => C.at(i, j), PI = Math.PI, sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ang = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };

// ---------- objetos 3D dos takes (ícones do jogo sobre mesas e chão; cada um liga/desliga por take) ----------
const POOL = {};
const obj = (nome, k, s = .5) => POOL[nome + '#' + k] ??= iconeChao(nome, s);
// malhas ORIGINAIS do jogo (assets/pz/itens/*.js, textura do jogo) no lugar dos ícones planos: ícone só quando o jogo não tem malha (vidraça já pronta, espelho...)
const MALHA = { Item_Ceramic_Crucible_Fired: ['ceramiccruciblesmall', 1.7], Item_Ceramic_Crucible_Fired_Molten: ['ceramiccrucibleglass', 1.7], Item_Ceramic_Crucible_MoltenIron: ['ceramiccruciblesmall_iron', 1.7],
  Item_Ceramic_Crucible_Unfired: ['ceramiccrucibleunfired', 1.5], Item_Sandbag: ['sandbag', .6], Item_Clay: ['clay', 1.8], Item_ClayBrick_Fired: ['claybrick', 1.8], Item_CokeCoal: ['coke', 1.8],
  Item_Limestone: ['limestone', 1.8], Item_Charcoal: ['charcoal_ground', 1.8], Item_Ceramic_Glasspipe_Fired: ['glassblowingpipefired', 1.4], Item_Ceramic_Glasspipe_Unfired: ['glassblowingpipeunfired', 1.4],
  Item_ClayMold_GlassPane_Fired: ['moldglass_fired', 1.6], Item_DrinkingGlass: ['drinkingglass', 2], Item_GlassJar: ['jarglass_ground', 1.8], Item_GlassWine: ['glasswine_ground', 2], Item_Glass_HurricanLantern: ['lanternglass', 1.8],
  Item_GlassPane: ['glasspanel', 1.4], Item_Logs: ['log', .55], Item_SteelChunk: ['steelchunk', 1.8], Item_IronScrap: ['ironscrap', 1.8], Item_CeramicCast_LongBar_Fired: ['claybarstockmold', 1.6],
  Item_Ceramic_Anvil_Fired: ['clayblacksmithanvilmold', 1.2], Item_Book_Generic: ['bookfancyclosed', 1.8], Item_IronBar_Whole: ['ironbarstockpiece', 1.8], Item_RoughBlock: ['stoneblock', 1.6], Item_Rock: ['stone', 1.6], Item_Bucket_Water: ['bucket_ground', .55], Item_GlassBottle: ['bottlecrafted_ground', 1.8], Item_MetalSheetSmall: ['metalsheetsmall', 1.6] };
const LOTES = [...new Set(Object.values(MALHA).map(m => m[0]))];
window.__TILES.push((async () => { try { const IDX = (await import('./assets/pz/itens/_index.js')).default;
  for (const c of [...new Set(LOTES.map(n => IDX[n] && IDX[n].cat).filter(Boolean))]) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  window.__ML = PZ.hasMesh('bookfancyclosed'); } catch (e) { console.warn('ep41 malhas:', e); } })());
const MESH = {};
const malha = (nome, k) => { const id = nome + '#' + k; if (id in MESH) return MESH[id]; const m = MALHA[nome];
  if (!m || !PZ.hasMesh(m[0])) return null;
  const it = PZ.itemModel(m[0], (PZ.MODELS.mesh[m[0]] || {}).tex || m[0], 1.94 * m[1]), g = new THREE.Group(); g.add(it); scene.add(g); return (MESH[id] = g); };
// ordem de desenho: cenário → ícone/objeto → personagem. O empurrão para a câmera (PARA_CAM) tirava o objeto de baixo do sprite da bancada, mas no chão ele passava
// na frente do corpo: no chão o empurrão é mínimo (fica na profundidade real, o personagem cobre), só em cima de mesa (y > .6) vai inteiro.
const ponha = (nome, k, i, j, y, on = true, s) => { const g = malha(nome, k), q = C.at(i, j), mesa = y > .6, push = mesa ? .1 : .22;
  if (g) { g.visible = on; g.position.set(q.x, mesa ? .9 : y - .2 + PARA_CAM.y * push, q.z).addScaledVector(new THREE.Vector3(PARA_CAM.x, 0, PARA_CAM.z), push); g.rotation.y = (k.length * 1.7 + i * 2.3 + j) % 6.28; return g; }
  const m = obj(nome, k, s); m.visible = on; m.position.set(q.x, mesa ? 1.1 : y, q.z).addScaledVector(PARA_CAM, push); m.material.opacity = on ? 1 : 0; m.material.transparent = true; return m; };
// livro na mão (malha do jogo presa ao osso da mão, como no jogo)
let FECHADO = null, ABERTO = null, MART = null, CANO = null; const POSE_LIVRO = [.5, -Math.PI / 2, 0, 0, 0, 0];   // aberto na mão, páginas para o rosto
const LIVRO = new THREE.Group(); LIVRO.visible = false; LIVRO.scale.setScalar(2);
window.__TILES.push((async () => { try { await new Promise(r => setTimeout(r, 0)); const t0 = Date.now(); while (!window.__ML && Date.now() - t0 < 8000) await new Promise(r => setTimeout(r, 50));
  if (PZ.hasMesh('bookfancyclosed')) { const m = PZ.propMesh('bookfancyclosed', (PZ.MODELS.mesh.bookfancyclosed || {}).tex || 'bookfancyclosed'); LIVRO.add(m); FECHADO = m;
    // livro ABERTO (o jogo só tem a malha fechada): capa e páginas procedurais nas medidas da malha do jogo, dobradas na lombada; abre ao ler
    const bb = new THREE.Box3().setFromObject(m), d = bb.getSize(new THREE.Vector3()), eixo = [d.x, d.y, d.z].map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
    const [t, w, h] = eixo.map(e => e[0]), E = i => new THREE.Vector3(i === 0, i === 1, i === 2), ew = E(eixo[1][1]), eh = E(eixo[2][1]), et = E(eixo[0][1]);
    if (new THREE.Matrix4().makeBasis(ew, eh, et).determinant() < 0) ew.negate();
    const base = new THREE.Group(); base.matrixAutoUpdate = false; base.matrix.makeBasis(ew, eh, et); base.matrix.setPosition(bb.getCenter(new THREE.Vector3())); base.matrixWorldNeedsUpdate = true;
    const capa = new THREE.MeshStandardMaterial({ color: '#5a2a22', roughness: .8, side: THREE.DoubleSide }), pag = new THREE.MeshStandardMaterial({ color: '#e6dcc2', roughness: .95, side: THREE.DoubleSide });
    const metade = () => { const g = new THREE.Group(), c = new THREE.Mesh(new THREE.BoxGeometry(w, h, t * .16), capa), p2 = new THREE.Mesh(new THREE.BoxGeometry(w * .94, h * .94, t * .6), pag);
      c.position.set(w / 2, 0, -t * .3); p2.position.set(w / 2, 0, 0); g.add(c, p2); return g; };
    const dir = metade(), esq = new THREE.Group(), e1 = metade(); e1.scale.x = -1; e1.position.x = 0; esq.add(e1);   // esquerda espelhada, presa à lombada
    ABERTO = new THREE.Group(); ABERTO.add(dir, esq); ABERTO.userData.esq = esq; base.add(ABERTO); ABERTO.position.x = -w * .5 * 0; LIVRO.add(base); ABERTO.visible = false; PZ.attach(S, 'Bip01_Prop2', LIVRO); }
  if (PZ.hasMesh('w_hammer')) { MART = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); MART.visible = false; }
  if (PZ.hasMesh('glassblowingpipefired')) { CANO = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('glassblowingpipefired', (PZ.MODELS.mesh.glassblowingpipefired || {}).tex || 'glassblowingpipefired')); CANO.scale.setScalar(1.6); CANO.visible = false; } } catch (e) { console.warn('ep41 livro:', e); } })());

// ---------- personagem: anda pelo caminho (pts em ladrilhos) e trabalha na bancada; mistura sem troca seca ----------
// work = clipe da bancada; work2 (opcional) assume a partir de `troca` (fração do take). Longe = corrida (chega em `frac` do take).
function personagem(pts, lf, len, work, ry, o = {}) {
  const nd = pts.map(([i, j]) => { const p = P(i, j); return [p.x, p.z]; }); if (nd.length < 2) nd.push([nd[0][0] + 1e-3, nd[0][1]]);
  let L = 0; for (let k = 0; k + 1 < nd.length; k++) L += Math.hypot(nd[k + 1][0] - nd[k][0], nd[k + 1][1] - nd[k][1]);
  // calibrado com o projeto: s_walk a 1,35 u/s e s_sprint a 2,8 u/s com o quadro = lf (sem multiplicar) -> pé não desliza; só varia ±15%
  const need = L / ((len / 30) * (o.frac || .5)), correr = need > 1.7, v = correr ? clamp(need, 2.45, 3.6) : clamp(need, 1.2, 1.55), base = correr ? 2.8 : 1.35;
  const r = rota(nd, lf / 30, v), chega = L / v * 30, w = r.fim ? sm((lf - chega) / 14) : 0;
  const mov = [correr ? 's_sprint' : 's_walk', lf * (v / base), true];
  const w2 = o.work2 ? sm((lf / len - (o.troca || .55)) / .06) : 0, f2 = o.work2 && w2 > 0 && w >= 1;
  const clip = f2 ? [work, lf, true, null, [o.work2, lf, true, w2]] : [mov[0], mov[1], true, null, [work, lf, true, w]];
  pose(S, { x: r.x, z: r.z, ry: r.ry + ang(r.ry, ry) * w, clip }); S.bat.visible = false; S.hammer.visible = false; if (MART) MART.visible = !!o.martelo && w > .5; if (CANO) CANO.visible = !!o.cano && w > .5; LIVRO.visible = !!o.livro; if (o.livro && ABERTO) { const k = sm((lf - chega - 4) / 26); FECHADO.visible = k < .02; ABERTO.visible = k >= .02; ABERTO.userData.esq.rotation.y = Math.PI * .96 * (1 - k) + .12; const q = window.__LR || POSE_LIVRO; ABERTO.rotation.set(q[0], q[1], q[2]); ABERTO.position.set(q[3], q[4], q[5]); } PZ.apoiar(S, 0);
  return { x: r.x, z: r.z, chegou: r.fim, chega };
}
const brasa = () => {}, fumaca = () => {};   // 09/12 (Jose: fogo/faísca/fumaça "MUITO RUIM"): sem efeito de fogo nem solda
// LUZ v6 (09/12, Jose: "natural, entardecer, luz perto das fornalhas acesas, leve, ambiente levemente escuro" — sem filtro sépia): ambiente de fim de tarde =
// sprites levemente escurecidos e neutros-frios (tileLuz), céu azulado fraco + sol baixo alaranjado nas malhas e no personagem, vinheta NEUTRA bem leve;
// a cor quente fica SÓ perto das fornalhas acesas: poça de luz aditiva no chão à frente da boca + luz pontual que alcança o personagem (fixa, sem pulsar).
const gl0 = document.getElementById('gl');
const camada = css => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;' + css; gl0.parentNode.insertBefore(d, gl0.nextSibling); return d; };
camada('mix-blend-mode:multiply;background:radial-gradient(ellipse 70% 52% at 50% 56%, rgba(255,255,255,1) 0%, rgba(226,226,234,1) 62%, rgba(150,152,168,1) 100%)');
const GLOW = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,170,90,1)'); r.addColorStop(.35, 'rgba(255,130,50,.5)'); r.addColorStop(1, 'rgba(255,110,30,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const POCAS = {}; let PONTO = null;
const poca = (i, j, k) => POCAS[i + ',' + j] ??= (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3), new THREE.MeshBasicMaterial({ map: GLOW, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 2; scene.add(m); return m; })();
const luz = (dia, acesas = []) => { scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = dia ? 1.9 : 1.35; o.color.set(dia ? '#d4d8e2' : '#98a4bf'); o.groundColor.set('#2c2a28'); }
    if (o.isDirectionalLight) { o.intensity = dia ? 2.7 : 2.5; o.color.set(dia ? '#ffe6c4' : '#ffa868'); } });
  tileLuz(dia ? '#e4e0d8' : '#c2c6d2');
  Object.values(POCAS).forEach(m => { m.visible = false; });
  acesas.forEach(([i, j]) => { const m = poca(i, j), p = P(i, j + .9); m.visible = true; m.position.set(p.x, .07, p.z); m.material.opacity = .62; });
  PONTO ??= (() => { const l = new THREE.PointLight('#ff8a42', 0, 7, 1.6); scene.add(l); return l; })();
  if (acesas.length) { const p = P(acesas[0][0], acesas[0][1] + .8); PONTO.position.set(p.x, 1.3, p.z); PONTO.intensity = 7; } else PONTO.intensity = 0; };
const cena = (ctx, c, h = 7.2, acesas = [], dia = false) => { light('dawn'); C.show(); luz(dia, acesas); camOn(ctx, c.x, c.z, h, .76); };
const GL = 'Item_Glass_Broken', CH = 'Item_Charcoal', CF = 'Item_Ceramic_Crucible_Fired', CM = 'Item_Ceramic_Crucible_Fired_Molten', CI = 'Item_Ceramic_Crucible_MoltenIron';

const LIG = [16.1, 2.9], FS = [17.1, 2.5], PR = [16.1, 2.5];    // ligação: entre as fornalhas / frente da Simples
const shots = [];
// 0 — recolhe os cacos do chão da ligação (entra andando)
shots[0] = (lf, f, len, ctx) => { const c = personagem([[13.4, 2.8], LIG], lf, len, 's_lootlow', 0, { frac: .7 }); cena(ctx, c, 6.2, [], true);
  [[15.2, 3.7], [15.8, 3.6], [16.5, 3.7], [17.1, 3.6], [17.7, 3.7], [16.2, 3.9]].forEach(([i, j], k) => ponha(GL, 'a' + k, i, j, .3, lf < len * (.5 + k * .07))); };
// 1 — seis cacos + carvão no cadinho, Fornalha Simples
shots[1] = (lf, f, len, ctx) => { const c = personagem([LIG, FS], lf, len, 's_lootlow', PI, { work2: 's_making', troca: .35, frac: .2 }); cena(ctx, c, 7.2, [[17,1]]);
  ponha(GL, 'b', 16.5, 2.0, .3, f > 0 && lf / len < .55); ponha(GL, 'b2', 16.8, 2.1, .3, lf / len < .55); ponha(CH, 'b', 17.8, 2.0, .3, lf / len < .55);
  ponha(lf / len < .6 ? CF : CM, 'b', 17, 1.75, .95); brasa(17, 1, f); fumaca(17, 1, f); };
// 2 — primitiva × simples: quem funde vidro
shots[2] = (lf, f, len, ctx) => { const c = personagem([FS, PR], lf, len, 's_wipe', PI, { frac: .3 }); cena(ctx, c, 8.4, [[17,1],[15,1]]);
  ponha('Item_IronScrap', 'c', 15, 1.8, .3); ponha('Item_IronScrap', 'c2', 17.5, 1.9, .3); ponha(GL, 'c', 16.6, 2.0, .3); ponha(CM, 'c', 17, 1.75, .95, lf / len > .4);
  brasa(17, 1, f); brasa(15, 1, f, .6); fumaca(17, 1, f); fumaca(15, 1, f); };
// 3 — o que cada uma leva (anda até a primitiva e constrói)
shots[3] = (lf, f, len, ctx) => { const c = personagem([PR, [15.1, 2.5]], lf, len, 's_hammer_low', PI, { frac: .3, martelo: true }); cena(ctx, c, 8.4, [[15,1]]);
  [0, 1, 2].forEach(k => ponha('Item_RoughBlock', 'd' + k, 17.9 + k * .35, 2.1, .3)); ponha('Item_Clay', 'd', 14.2, 2.1, .3); ponha('Item_Clay', 'd2', 14.55, 2.2, .3); ponha('Item_Rock', 'd', 13.9, 2.3, .3); brasa(15, 1, f, .6); };
// 4 — areia no lugar do caco (volta à Simples)
shots[4] = (lf, f, len, ctx) => { const c = personagem([[15.1, 2.5], FS], lf, len, 's_fillpot', PI, { frac: .35 }); cena(ctx, c, 7.2, [[17,1]]);
  ponha('Item_Sandbag', 'e', 16.5, 2.0, .3, lf / len < .5); ponha(CH, 'e', 17.8, 2.0, .3, lf / len < .5); ponha(CH, 'e2', 18.2, 2.1, .3, lf / len < .5);
  ponha(lf / len < .6 ? CF : CM, 'e', 17, 1.75, .95); brasa(17, 1, f); fumaca(17, 1, f); };
// 5 — torno de oleiro (corre da ligação até a olaria)
shots[5] = (lf, f, len, ctx) => { const c = personagem([FS, [16.2, 3.6], [16.2, 14.5], [15.3, 14.5]], lf, len, 's_makinglow', PI, { frac: .42 }); cena(ctx, c, 7.2, []);
  ponha('Item_Clay', 'f', 15, 13.0, 1.0, lf / len < .6); ponha('Item_Sandbag', 'f', 17, 12.3, 1.0); ponha('Item_Ceramic_Crucible_Unfired', 'f', 15, 12.3, 1.0, lf / len >= .6); };
// 6 — forno avançado: cadinho cru, tronco, fogo
shots[6] = (lf, f, len, ctx) => { const c = personagem([[15.2, 14.5], [16.2, 14.5], [16.2, 11.4], [20.1, 11.4]], lf, len, 's_lootlow', PI, { work2: 's_lightfire', troca: .5, frac: .5 }); cena(ctx, c, 7.2, [[20,9]]);
  ponha(lf / len < .6 ? 'Item_Ceramic_Crucible_Unfired' : CF, 'g', 20, 10.7, 1.0); ponha('Item_Logs', 'g', 19.2, 11.0, .3, lf / len < .55); ponha(CH, 'g', 19.6, 11.1, .3, lf / len < .55);
  brasa(20, 10, f); fumaca(20, 9, f, 3); };
// 7 — os dois fornos: 6 e 3 tijolos
shots[7] = (lf, f, len, ctx) => { const c = personagem([[20.1, 11.4], [21.5, 11.4]], lf, len, 's_hammer', PI, { frac: .3, martelo: true }); cena(ctx, c, 8.4, [[20,9],[23,9]]);
  for (let k = 0; k < 6; k++) ponha('Item_ClayBrick_Fired', 'h' + k, 19.2 + (k % 3) * .45, 10.7 + Math.floor(k / 3) * .3, .3, lf / len > .35 + k * .02);
  for (let k = 0; k < 3; k++) ponha('Item_ClayBrick_Fired', 'h2' + k, 22.6 + k * .4, 10.7, .3, lf / len > .7); ponha('Item_Clay', 'h', 21.5, 10.4, .3);
  brasa(20, 10, f); brasa(23, 9.6, f, .7); fumaca(20, 9, f, 3); fumaca(23, 9, f, 2.4); };
// 8 — bancada de cerâmica: tubo de sopro
shots[8] = (lf, f, len, ctx) => { const c = personagem([[21.5, 11.4], [19.0, 10.95], [19.0, 12.6]], lf, len, 's_making', PI / 2, { frac: .4 }); cena(ctx, c, 7.2, []);
  ponha('Item_Clay', 'i', 20, 12.1, 1.0, lf / len < .55); ponha('Item_Clay', 'i2', 20.15, 12.55, 1.0, lf / len < .55); ponha('Item_Bucket_Water', 'i', 19.85, 13.05, 1.0);
  ponha('Item_Ceramic_Glasspipe_Unfired', 'i', 20.05, 12.6, 1.0, lf / len >= .55 && lf / len < .8); ponha('Item_Ceramic_Glasspipe_Fired', 'i', 20.05, 12.6, 1.0, lf / len >= .8); };
// 9 — sopra o vidro (mesa de modelagem): o tubo de sopro na mão, na boca
shots[9] = (lf, f, len, ctx) => { const c = personagem([[19.0, 12.6], [19.0, 13.5], [17.5, 13.5]], lf, len, 's_smoke', PI, { frac: .4, cano: true }); cena(ctx, c, 7.2, []);
  ponha(CM, 'j', 18.2, 12.0, 1.0);
  [['Item_DrinkingGlass', .42], ['Item_GlassBottle', .52], ['Item_GlassJar', .62], ['Item_Glass_HurricanLantern', .72], ['Item_GlassWine', .82]].forEach(([n, t], k) => ponha(n, 'j', 16.9 + k * .32, 11.95, 1.0, lf / len > t, .4)); };
// 10 — vidraça e espelho (mesa de secagem, i 18,5–20,5 · j 15,5–16,5)
shots[10] = (lf, f, len, ctx) => { const c = personagem([[17.5, 13.5], [17.5, 17.2], [19.6, 17.2]], lf, len, 's_takerack', PI, { frac: .55 }); cena(ctx, c, 7.2, []);
  ponha('Item_ClayMold_GlassPane_Fired', 'k', 19.1, 16.0, 1.0); ponha('Item_MetalSheetSmall', 'k', 20.1, 16.0, 1.0, lf / len < .75); ponha('Item_GlassPane', 'k', 19.6, 16.0, 1.0, lf / len > .4); ponha('Item_Mirror', 'k', 20.1, 16.0, 1.0, lf / len > .75); };
// 11 — ferro no cadinho, depois a barra (volta à ligação, corrida)
shots[11] = (lf, f, len, ctx) => { const c = personagem([[19.6, 17.2], [17.5, 17.2], [17.5, 15.0], [16.2, 15.0], [16.2, 3.6], FS], lf, len, 's_making', PI, { frac: .55 }); cena(ctx, c, 7.2, [[17,1]]);
  for (let k = 0; k < 4; k++) { ponha(CH, 'l' + k, 16.3 + k * .45, 2.0, .3, lf / len < .55); ponha(CI, 'l' + k, 16.3 + k * .45, 2.2, .35, lf / len >= .62); }
  ponha('Item_IronScrap', 'l', 17, 1.75, .95, lf / len < .55); ponha('Item_CeramicCast_LongBar_Fired', 'l', 18.9, 2.1, .3, lf / len > .7); ponha('Item_IronBar_Whole', 'l', 18.9, 1.7, .95, lf / len > .88);
  brasa(17, 1, f, 1.2); fumaca(17, 1, f); };
// 12 — coque no forno abobadado, aço na fornalha avançada
shots[12] = (lf, f, len, ctx) => { const c = personagem([FS, [16.2, 3.4], [16.1, 6.6]], lf, len, 's_lootlow', PI, { work2: 's_fillpot', troca: .5, frac: .3 }); cena(ctx, c, 9, [[17.5,4],[14.5,4]]);
  for (let k = 0; k < 4; k++) { ponha(CH, 'm' + k, 17.3 + (k % 2) * .4, 6.2 + Math.floor(k / 2) * .35, .3, lf / len < .55); ponha('Item_CokeCoal', 'm' + k, 17.3 + (k % 2) * .4, 6.2 + Math.floor(k / 2) * .35, .3, lf / len >= .55); }
  ponha('Item_Limestone', 'm', 14.5, 6.2, .3); ponha('Item_CokeCoal', 'm9', 15.0, 6.2, .3, lf / len > .3); ponha('Item_SteelChunk', 'm', 14.8, 5.9, .35, lf / len > .85);
  brasa(17.5, 5, f); brasa(14.5, 5, f); fumaca(17.5, 4, f, 3); fumaca(14.5, 4, f, 3.2); };
// 13 — a bigorna: corre até a bigorna de ferreiro e malha
shots[13] = (lf, f, len, ctx) => { const c = personagem([[16.1, 6.6], [13, 5.4], [5.2, 5.0], [5.1, 3.1]], lf, len, 's_idle', PI / 2, { work2: 's_smith', troca: .62, frac: .5, martelo: true }); cena(ctx, c, 7.6, [[6,1]]);
  for (let k = 0; k < 8; k++) ponha(CI, 'n' + k, 2.7 + (k % 4) * .6, k < 4 ? 3.75 : 4.2, 1.0, lf / len > .12 + k * .06, .4);
  ponha('Item_Ceramic_Anvil_Fired', 'n', 7.3, 3.2, .3, lf / len < .7); brasa(6, 1, f, .5); };
// 14 — livros de Cerâmica e Vidraria
shots[14] = (lf, f, len, ctx) => { const c = personagem([[5.1, 3.1], [5.2, 5.0], [8.5, 5.4]], lf, len, 's_read', PI, { frac: .45, livro: true }); cena(ctx, c, 7.2, [], true);
  ponha('Item_Book_Generic', 'o', 8.3, 3.8, 1.0); ponha('Item_Book_Generic', 'o2', 9.1, 4.1, 1.0); };
// 15 — fecho: espelho e bigorna
shots[15] = (lf, f, len, ctx) => { const c = personagem([[8.5, 5.4], [7.1, 5.4], [7.3, 3.4]], lf, len, 's_thumbsup', PI / 4, { frac: .5 }); cena(ctx, c, 7, []);
  ponha('Item_Mirror', 'p', 11.3, 3.9, 1.0, true, .6); brasa(6, 1, f, .4); };

run(shots);
