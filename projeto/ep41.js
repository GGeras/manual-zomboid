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
const T = (n, i, j, h) => C.obj(n, i, j, { w: 1, d: 1, solida: true, ...(h ? { h } : {}) });   // h: caixa mais alta revela o topo do sprite (Jose: faltava pixel no topo das fornalhas)
T('crafted_01_112', 15, 1, 3.2);                                                                                     // Fornalha Primitiva (face S)
T('crafted_01_16', 17, 1, 3.2);                                                                                      // 2ª Fornalha Simples (face S)
T('crafted_02_11', 14, 4); T('crafted_02_9', 15, 4); T('crafted_02_8', 14, 5); T('crafted_02_10', 15, 5);       // Fornalha Avançada
T('crafted_01_81', 17, 4); T('crafted_01_83', 18, 4); T('crafted_01_80', 17, 5); T('crafted_01_82', 18, 5);     // Forno Abobadado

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
  Item_Ceramic_Anvil_Fired: ['clayblacksmithanvilmold', 1.2], Item_Book_Generic: ['bookfancyclosed', 1.8], Item_IronBar_Whole: ['ironbarstockpiece', 1.8] };
const LOTES = [...new Set(Object.values(MALHA).map(m => m[0]))];
window.__TILES.push((async () => { try { const IDX = (await import('./assets/pz/itens/_index.js')).default;
  for (const c of [...new Set(LOTES.map(n => IDX[n] && IDX[n].cat).filter(Boolean))]) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  window.__ML = PZ.hasMesh('bookfancyclosed'); } catch (e) { console.warn('ep41 malhas:', e); } })());
const MESH = {};
const malha = (nome, k) => { const id = nome + '#' + k; if (id in MESH) return MESH[id]; const m = MALHA[nome];
  if (!m || !PZ.hasMesh(m[0])) return null;
  const it = PZ.itemModel(m[0], (PZ.MODELS.mesh[m[0]] || {}).tex || m[0], 1.94 * m[1]), g = new THREE.Group(); g.add(it); scene.add(g); return (MESH[id] = g); };
const ponha = (nome, k, i, j, y, on = true, s) => { const g = malha(nome, k);
  if (g) { const q = C.at(i, j); g.visible = on; g.position.set(q.x, y - .2, q.z).add(PARA_CAM); g.rotation.y = (k.length * 1.7 + i * 2.3 + j) % 6.28; return g; }
  return noChao(obj(nome, k, s), C, i, j, y, on ? 1 : 0); };
// livro na mão (malha do jogo presa ao osso da mão, como no jogo)
const LIVRO = new THREE.Group(); LIVRO.visible = false; LIVRO.scale.setScalar(1.8);
window.__TILES.push((async () => { try { await new Promise(r => setTimeout(r, 0)); const t0 = Date.now(); while (!window.__ML && Date.now() - t0 < 8000) await new Promise(r => setTimeout(r, 50));
  if (PZ.hasMesh('bookfancyclosed')) { const m = PZ.propMesh('bookfancyclosed', (PZ.MODELS.mesh.bookfancyclosed || {}).tex || 'bookfancyclosed'); LIVRO.add(m); PZ.attach(S, 'Bip01_Prop2', LIVRO); } } catch (e) { console.warn('ep41 livro:', e); } })());

// ---------- personagem: anda pelo caminho (pts em ladrilhos) e trabalha na bancada; mistura sem troca seca ----------
// work = clipe da bancada; work2 (opcional) assume a partir de `troca` (fração do take). Longe = corrida (chega em `frac` do take).
function personagem(pts, lf, len, work, ry, o = {}) {
  const nd = pts.map(([i, j]) => { const p = P(i, j); return [p.x, p.z]; }); if (nd.length < 2) nd.push([nd[0][0] + 1e-3, nd[0][1]]);
  let L = 0; for (let k = 0; k + 1 < nd.length; k++) L += Math.hypot(nd[k + 1][0] - nd[k][0], nd[k + 1][1] - nd[k][1]);
  // calibrado com o projeto: s_walk a 1,35 u/s e s_sprint a 2,8 u/s com o quadro = lf (sem multiplicar) -> pé não desliza; só varia ±15%
  const need = L / ((len / 30) * (o.frac || .5)), correr = need > 1.7, v = correr ? clamp(need, 2.45, 3.2) : clamp(need, 1.2, 1.55), base = correr ? 2.8 : 1.35;
  const r = rota(nd, lf / 30, v), chega = L / v * 30, w = r.fim ? sm((lf - chega) / 14) : 0;
  const mov = [correr ? 's_sprint' : 's_walk', lf * (v / base), true];
  const w2 = o.work2 ? sm((lf / len - (o.troca || .55)) / .06) : 0, f2 = o.work2 && w2 > 0 && w >= 1;
  const clip = f2 ? [work, lf, true, null, [o.work2, lf, true, w2]] : [mov[0], mov[1], true, null, [work, lf, true, w]];
  pose(S, { x: r.x, z: r.z, ry: r.ry + ang(r.ry, ry) * w, clip }); S.bat.visible = false; S.hammer.visible = !!o.martelo && w > .5; LIVRO.visible = !!o.livro; PZ.apoiar(S, 0);
  return { x: r.x, z: r.z, chegou: r.fim };
}
const brasa = () => {}, fumaca = () => {};   // 09/12 (Jose: fogo/faísca/fumaça "MUITO RUIM"): sem efeito de fogo nem solda
// LUZ (09/12, Jose: "tudo claro, brilho no máximo, nada tem contraste"): os sprites do jogo não recebem luz 3D, então o contraste vem de
// (1) sprites escurecidos e esquentados (tileLuz), (2) sol baixo e quente + céu fraco nas malhas e no personagem (sombra mais dura),
// (3) vinheta multiplicada (bordas escuras) e (4) poça de luz quente no centro, onde está o trabalho.
const gl0 = document.getElementById('gl'), cam = css => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;' + css; gl0.parentNode.insertBefore(d, gl0.nextSibling); return d; };
cam('mix-blend-mode:multiply;background:radial-gradient(ellipse 60% 44% at 50% 56%, rgba(255,255,255,1) 0%, rgba(206,190,170,1) 60%, rgba(112,98,84,1) 100%)');
cam('mix-blend-mode:soft-light;opacity:.8;background:radial-gradient(circle at 50% 58%, rgba(255,176,96,.9) 0%, rgba(255,150,70,.35) 32%, rgba(0,0,0,0) 62%)');
const luz = dia => { scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = dia ? 1.6 : 1.25; o.color.set(dia ? '#c8cfdc' : '#b8a68a'); o.groundColor.set('#241c14'); }
  if (o.isDirectionalLight) { o.intensity = dia ? 3 : 3.6; o.color.set(dia ? '#ffe2b8' : '#ffbf80'); } }); tileLuz(dia ? '#d6ccba' : '#c6baa4'); };
const cena = (ctx, c, h = 7.2, tom = 'dawn') => { light(tom); C.show(); luz(tom === 'dia'); camOn(ctx, c.x, c.z, h, .65); };
const GL = 'Item_Glass_Broken', CH = 'Item_Charcoal', CF = 'Item_Ceramic_Crucible_Fired', CM = 'Item_Ceramic_Crucible_Fired_Molten', CI = 'Item_Ceramic_Crucible_MoltenIron';

const LIG = [16.1, 2.9], FS = [17.1, 2.5], PR = [16.1, 2.5];    // ligação: entre as fornalhas / frente da Simples
const shots = [];
// 0 — recolhe os cacos do chão da ligação (entra andando)
shots[0] = (lf, f, len, ctx) => { const c = personagem([[11.4, 2.5], LIG], lf, len, 's_lootlow', 0, { frac: .7 }); cena(ctx, c, 6.2, 'dia');
  [[15.2, 3.7], [15.8, 3.6], [16.5, 3.7], [17.1, 3.6], [17.7, 3.7], [16.2, 3.9]].forEach(([i, j], k) => ponha(GL, 'a' + k, i, j, .3, lf < len * (.5 + k * .07))); };
// 1 — seis cacos + carvão no cadinho, Fornalha Simples
shots[1] = (lf, f, len, ctx) => { const c = personagem([LIG, FS], lf, len, 's_lootlow', PI, { work2: 's_making', troca: .35, frac: .2 }); cena(ctx, c);
  ponha(GL, 'b', 16.5, 2.0, .3, f > 0 && lf / len < .55); ponha(GL, 'b2', 16.8, 2.1, .3, lf / len < .55); ponha(CH, 'b', 17.8, 2.0, .3, lf / len < .55);
  ponha(lf / len < .6 ? CF : CM, 'b', 17, 1.75, .95); brasa(17, 1, f); fumaca(17, 1, f); };
// 2 — primitiva × simples: quem funde vidro
shots[2] = (lf, f, len, ctx) => { const c = personagem([FS, PR], lf, len, 's_wipe', PI, { frac: .3 }); cena(ctx, c, 8.4);
  ponha('Item_IronScrap', 'c', 15, 1.8, .3); ponha('Item_IronScrap', 'c2', 17.5, 1.9, .3); ponha(GL, 'c', 16.6, 2.0, .3); ponha(CM, 'c', 17, 1.75, .95, lf / len > .4);
  brasa(17, 1, f); brasa(15, 1, f, .6); fumaca(17, 1, f); fumaca(15, 1, f); };
// 3 — o que cada uma leva (anda até a primitiva e constrói)
shots[3] = (lf, f, len, ctx) => { const c = personagem([PR, [15.1, 2.5]], lf, len, 's_hammer_low', PI, { frac: .3, martelo: true }); cena(ctx, c, 8.4);
  [0, 1, 2].forEach(k => ponha('Item_RoughBlock', 'd' + k, 17.9 + k * .35, 2.1, .3)); ponha('Item_Clay', 'd', 14.2, 2.1, .3); ponha('Item_Clay', 'd2', 14.55, 2.2, .3); ponha('Item_Rock', 'd', 13.9, 2.3, .3); brasa(15, 1, f, .6); };
// 4 — areia no lugar do caco (volta à Simples)
shots[4] = (lf, f, len, ctx) => { const c = personagem([[15.1, 2.5], FS], lf, len, 's_fillpot', PI, { frac: .35 }); cena(ctx, c);
  ponha('Item_Sandbag', 'e', 16.5, 2.0, .3, lf / len < .5); ponha(CH, 'e', 17.8, 2.0, .3, lf / len < .5); ponha(CH, 'e2', 18.2, 2.1, .3, lf / len < .5);
  ponha(lf / len < .6 ? CF : CM, 'e', 17, 1.75, .95); brasa(17, 1, f); fumaca(17, 1, f); };
// 5 — torno de oleiro (corre da ligação até a olaria)
shots[5] = (lf, f, len, ctx) => { const c = personagem([FS, [16.2, 3.6], [16.2, 14.5], [15.2, 14.5]], lf, len, 's_makinglow', PI, { frac: .55 }); cena(ctx, c);
  ponha('Item_Clay', 'f', 15, 13.0, 1.0, lf / len < .6); ponha('Item_Sandbag', 'f', 17, 12.3, 1.0); ponha('Item_Ceramic_Crucible_Unfired', 'f', 15, 12.3, 1.0, lf / len >= .6); };
// 6 — forno avançado: cadinho cru, tronco, fogo
shots[6] = (lf, f, len, ctx) => { const c = personagem([[15.2, 14.5], [16.2, 14.5], [16.2, 11.4], [20.1, 11.4]], lf, len, 's_lootlow', PI, { work2: 's_lightfire', troca: .5, frac: .5 }); cena(ctx, c);
  ponha(lf / len < .6 ? 'Item_Ceramic_Crucible_Unfired' : CF, 'g', 20, 10.7, 1.0); ponha('Item_Logs', 'g', 19.2, 11.0, .3, lf / len < .55); ponha(CH, 'g', 19.6, 11.1, .3, lf / len < .55);
  brasa(20, 10, f); fumaca(20, 9, f, 3); };
// 7 — os dois fornos: 6 e 3 tijolos
shots[7] = (lf, f, len, ctx) => { const c = personagem([[20.1, 11.4], [21.5, 11.4]], lf, len, 's_hammer', PI, { frac: .3, martelo: true }); cena(ctx, c, 8.4);
  for (let k = 0; k < 6; k++) ponha('Item_ClayBrick_Fired', 'h' + k, 19.2 + (k % 3) * .45, 10.7 + Math.floor(k / 3) * .3, .3, lf / len > .35 + k * .02);
  for (let k = 0; k < 3; k++) ponha('Item_ClayBrick_Fired', 'h2' + k, 22.6 + k * .4, 10.7, .3, lf / len > .7); ponha('Item_Clay', 'h', 21.5, 10.4, .3);
  brasa(20, 10, f); brasa(23, 9.6, f, .7); fumaca(20, 9, f, 3); fumaca(23, 9, f, 2.4); };
// 8 — bancada de cerâmica: tubo de sopro
shots[8] = (lf, f, len, ctx) => { const c = personagem([[21.5, 11.4], [22.3, 12.0], [22.3, 15.1], [20.1, 15.1]], lf, len, 's_making', PI, { frac: .45 }); cena(ctx, c);
  ponha('Item_Clay', 'i', 20, 12.2, 1.0, lf / len < .55); ponha('Item_Clay', 'i2', 20, 12.8, 1.0, lf / len < .55); ponha('Item_Bucket_Water', 'i', 21.2, 13.6, .3);
  ponha('Item_Ceramic_Glasspipe_Unfired', 'i', 20, 12.5, 1.0, lf / len >= .55 && lf / len < .8); ponha('Item_Ceramic_Glasspipe_Fired', 'i', 20, 12.5, 1.0, lf / len >= .8); };
// 9 — sopra o vidro (mesa de modelagem)
shots[9] = (lf, f, len, ctx) => { const c = personagem([[20.1, 15.1], [17.5, 15.1], [17.5, 13.6]], lf, len, 's_smoke', PI, { frac: .4 }); cena(ctx, c);
  ponha('Item_Ceramic_Glasspipe_Fired', 'j', 16.8, 12.2, 1.0); ponha(CM, 'j', 18.3, 12.2, 1.0);
  [['Item_DrinkingGlass', .42], ['Item_GlassBottle', .52], ['Item_GlassJar', .62], ['Item_Glass_HurricanLantern', .72], ['Item_GlassWine', .82]].forEach(([n, t], k) => ponha(n, 'j', 16.9 + k * .35, 11.9, 1.0, lf / len > t, .4)); };
// 10 — vidraça e espelho (mesa de secagem)
shots[10] = (lf, f, len, ctx) => { const c = personagem([[17.5, 13.6], [17.5, 15.1], [17.5, 17.2], [19.6, 17.2]], lf, len, 's_takerack', PI, { frac: .55 }); cena(ctx, c);
  ponha('Item_ClayMold_GlassPane_Fired', 'k', 19.1, 15.9, 1.0); ponha('Item_MetalSheetSmall', 'k', 20.3, 16.1, 1.0, lf / len < .75); ponha('Item_GlassPane', 'k', 19.7, 15.9, 1.0, lf / len > .4); ponha('Item_Mirror', 'k', 20.3, 15.9, 1.0, lf / len > .75); };
// 11 — ferro no cadinho, depois a barra (volta à ligação, corrida)
shots[11] = (lf, f, len, ctx) => { const c = personagem([[19.6, 17.2], [17.5, 17.2], [17.5, 15.1], [16.2, 15.1], [16.2, 3.6], FS], lf, len, 's_making', PI, { frac: .55 }); cena(ctx, c);
  for (let k = 0; k < 4; k++) { ponha(CH, 'l' + k, 16.3 + k * .45, 2.0, .3, lf / len < .55); ponha(CI, 'l' + k, 16.3 + k * .45, 2.2, .35, lf / len >= .62); }
  ponha('Item_IronScrap', 'l', 17, 1.75, .95, lf / len < .55); ponha('Item_CeramicCast_LongBar_Fired', 'l', 18.9, 2.1, .3, lf / len > .7); ponha('Item_IronBar_Whole', 'l', 18.9, 1.7, .95, lf / len > .88);
  brasa(17, 1, f, 1.2); fumaca(17, 1, f); };
// 12 — coque no forno abobadado, aço na fornalha avançada
shots[12] = (lf, f, len, ctx) => { const c = personagem([FS, [16.2, 3.4], [16.1, 6.6]], lf, len, 's_lootlow', PI, { work2: 's_fillpot', troca: .5, frac: .3 }); cena(ctx, c, 9);
  for (let k = 0; k < 4; k++) { ponha(CH, 'm' + k, 17.3 + (k % 2) * .4, 6.2 + Math.floor(k / 2) * .35, .3, lf / len < .55); ponha('Item_CokeCoal', 'm' + k, 17.3 + (k % 2) * .4, 6.2 + Math.floor(k / 2) * .35, .3, lf / len >= .55); }
  ponha('Item_Limestone', 'm', 14.5, 6.2, .3); ponha('Item_CokeCoal', 'm9', 15.0, 6.2, .3, lf / len > .3); ponha('Item_SteelChunk', 'm', 14.8, 5.9, .35, lf / len > .85);
  brasa(17.5, 5, f); brasa(14.5, 5, f); fumaca(17.5, 4, f, 3); fumaca(14.5, 4, f, 3.2); };
// 13 — a bigorna: corre até a bigorna de ferreiro e malha
shots[13] = (lf, f, len, ctx) => { const c = personagem([[16.1, 6.6], [13, 5.4], [5.2, 5.0], [5.1, 3.1]], lf, len, 's_idle', PI / 2, { work2: 's_smith', troca: .62, frac: .5, martelo: true }); cena(ctx, c, 7.6);
  for (let k = 0; k < 8; k++) ponha(CI, 'n' + k, 2.7 + (k % 4) * .6, k < 4 ? 3.75 : 4.2, 1.0, lf / len > .12 + k * .06, .4);
  ponha('Item_Ceramic_Anvil_Fired', 'n', 7.3, 3.2, .3, lf / len < .7); brasa(6, 1, f, .5); };
// 14 — livros de Cerâmica e Vidraria
shots[14] = (lf, f, len, ctx) => { const c = personagem([[5.1, 3.1], [5.2, 5.0], [8.5, 5.4]], lf, len, 's_read', PI, { frac: .45, livro: true }); cena(ctx, c, 7.2, 'dia');
  ponha('Item_Book_Generic', 'o', 8.3, 3.8, 1.0); ponha('Item_Book_Generic', 'o2', 9.1, 4.1, 1.0); };
// 15 — fecho: espelho e bigorna
shots[15] = (lf, f, len, ctx) => { const c = personagem([[8.5, 5.4], [7.1, 5.4], [7.3, 3.4]], lf, len, 's_thumbsup', PI / 4, { frac: .5 }); cena(ctx, c, 7);
  ponha('Item_Mirror', 'p', 11.3, 3.9, 1.0, true, .6); brasa(6, 1, f, .4); };

run(shots);
