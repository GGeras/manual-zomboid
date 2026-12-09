// EP 41 — Cerâmica e vidro — cenas (RASCUNHO v3, 09/12/2026). Lugar: oficinaMetal() SEM alteração (olaria incluída).
// v3 (pedido do Jose): cada take tem objetos 3D na bancada/chão, animação própria, modal do menu (cfg) e o personagem ANDA do take anterior
// até a bancada (corrida nos trechos longos, câmera acompanha). Extras montados só aqui, sprites do jogo, na ligação forja → olaria:
// Fornalha Primitiva, 2ª Fornalha Simples, Fornalha Avançada (Blast_Furnace) e Forno Abobadado (Dome_Kiln).
import { run } from './ep3d.js';
import { S, pose, flashAt, puff, U, PZ } from './engine.js';
import { oficinaMetal, camOn, rota } from './cenarios.js';
import { aberturaZumbi, iconeChao, noChao } from './animacoes.js';
const { clamp, lerp } = U;
window.EP.abertura = aberturaZumbi;

const { C } = oficinaMetal(40, 40);
const T = (n, i, j) => C.obj(n, i, j, { w: 1, d: 1, solida: true });
T('crafted_01_112', 15, 1);                                                                                     // Fornalha Primitiva (face S)
T('crafted_01_16', 17, 1);                                                                                      // 2ª Fornalha Simples (face S)
T('crafted_02_11', 14, 4); T('crafted_02_9', 15, 4); T('crafted_02_8', 14, 5); T('crafted_02_10', 15, 5);       // Fornalha Avançada
T('crafted_01_81', 17, 4); T('crafted_01_83', 18, 4); T('crafted_01_80', 17, 5); T('crafted_01_82', 18, 5);     // Forno Abobadado

const P = (i, j) => C.at(i, j), PI = Math.PI, sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ang = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };

// ---------- objetos 3D dos takes (ícones do jogo sobre mesas e chão; cada um liga/desliga por take) ----------
const POOL = {};
const obj = (nome, k, s = .5) => POOL[nome + '#' + k] ??= iconeChao(nome, s);
const ponha = (nome, k, i, j, y, on = true, s) => noChao(obj(nome, k, s), C, i, j, y, on ? 1 : 0);

// ---------- personagem: anda pelo caminho (pts em ladrilhos) e trabalha na bancada; mistura sem troca seca ----------
// work = clipe da bancada; work2 (opcional) assume a partir de `troca` (fração do take). Longe = corrida (chega em `frac` do take).
function personagem(pts, lf, len, work, ry, o = {}) {
  const nd = pts.map(([i, j]) => { const p = P(i, j); return [p.x, p.z]; }); if (nd.length < 2) nd.push([nd[0][0] + 1e-3, nd[0][1]]);
  let L = 0; for (let k = 0; k + 1 < nd.length; k++) L += Math.hypot(nd[k + 1][0] - nd[k][0], nd[k + 1][1] - nd[k][1]);
  const v = clamp(L / ((len / 30) * (o.frac || .5)), 1.35, 4.6), correr = v > 2.6, r = rota(nd, lf / 30, v), chega = L / v * 30, w = r.fim ? sm((lf - chega) / 12) : 0;
  const mov = correr ? ['s_sprint', lf * (v / 3.4), true] : ['s_walk', lf * 1.45 * (v / 1.35), true];
  const w2 = o.work2 ? sm((lf / len - (o.troca || .55)) / .06) : 0, f2 = o.work2 && w2 > 0 && w >= 1;
  const clip = f2 ? [work, lf, true, null, [o.work2, lf, true, w2]] : [mov[0], mov[1], true, null, [work, lf, true, w]];
  pose(S, { x: r.x, z: r.z, ry: r.ry + ang(r.ry, ry) * w, clip }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
  return { x: r.x, z: r.z, chegou: r.fim };
}
const brasa = (i, j, f, k = 1) => { const p = P(i, j); flashAt(p.x, 1.1, p.z + .5, '#ff8a30', 7 * k * (.85 + .15 * Math.sin(f * .7)), 7); };
const fumaca = (i, j, f, y = 2.6) => { const p = P(i, j); for (let n = 0; n < 4; n++) puff(p.x, y, p.z, (f + n * 17) % 68, { n: 2, seed: n + 3, life: 68, size: .28, rise: .9, color: '#8d8a84', op: .3 }); };
const cena = (ctx, c, h = 7.2) => { C.show(); camOn(ctx, c.x, c.z, h, .65); };
const GL = 'Item_Glass_Broken', CH = 'Item_Charcoal', CF = 'Item_Ceramic_Crucible_Fired', CM = 'Item_Ceramic_Crucible_Fired_Molten', CI = 'Item_Ceramic_Crucible_MoltenIron';

const LIG = [16.1, 2.9], FS = [17.1, 2.5], PR = [16.1, 2.5];    // ligação: entre as fornalhas / frente da Simples
const shots = [];
// 0 — recolhe os cacos do chão da ligação (entra andando)
shots[0] = (lf, f, len, ctx) => { const c = personagem([[12.8, 2.5], LIG], lf, len, 's_lootlow', 0, { frac: .35 }); cena(ctx, c, 6.2);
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
shots[3] = (lf, f, len, ctx) => { const c = personagem([PR, [15.1, 2.5]], lf, len, 's_hammer_low', PI, { frac: .3 }); cena(ctx, c, 8.4);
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
shots[7] = (lf, f, len, ctx) => { const c = personagem([[20.1, 11.4], [21.5, 11.4]], lf, len, 's_hammer', PI, { frac: .3 }); cena(ctx, c, 8.4);
  for (let k = 0; k < 6; k++) ponha('Item_ClayBrick_Fired', 'h' + k, 19.2 + (k % 3) * .45, 10.7 + Math.floor(k / 3) * .3, .3, lf / len > .35 + k * .02);
  for (let k = 0; k < 3; k++) ponha('Item_ClayBrick_Fired', 'h2' + k, 22.6 + k * .4, 10.7, .3, lf / len > .7); ponha('Item_Clay', 'h', 21.5, 10.4, .3);
  brasa(20, 10, f); brasa(23, 9.6, f, .7); fumaca(20, 9, f, 3); fumaca(23, 9, f, 2.4); };
// 8 — bancada de cerâmica: tubo de sopro
shots[8] = (lf, f, len, ctx) => { const c = personagem([[21.5, 11.4], [21.5, 14.5], [20.1, 14.5]], lf, len, 's_making', PI, { frac: .45 }); cena(ctx, c);
  ponha('Item_Clay', 'i', 20, 12.2, 1.0, lf / len < .55); ponha('Item_Clay', 'i2', 20, 12.8, 1.0, lf / len < .55); ponha('Item_Bucket_Water', 'i', 21.2, 13.6, .3);
  ponha('Item_Ceramic_Glasspipe_Unfired', 'i', 20, 12.5, 1.0, lf / len >= .55 && lf / len < .8); ponha('Item_Ceramic_Glasspipe_Fired', 'i', 20, 12.5, 1.0, lf / len >= .8); };
// 9 — sopra o vidro (mesa de modelagem)
shots[9] = (lf, f, len, ctx) => { const c = personagem([[20.1, 14.5], [17.5, 14.5], [17.5, 13.4]], lf, len, 's_smoke', PI, { frac: .4 }); cena(ctx, c);
  ponha('Item_Ceramic_Glasspipe_Fired', 'j', 16.8, 12.2, 1.0); ponha(CM, 'j', 18.3, 12.2, 1.0);
  [['Item_DrinkingGlass', .42], ['Item_GlassBottle', .52], ['Item_GlassJar', .62], ['Item_Glass_HurricanLantern', .72], ['Item_GlassWine', .82]].forEach(([n, t], k) => ponha(n, 'j', 16.9 + k * .35, 11.9, 1.0, lf / len > t, .4)); };
// 10 — vidraça e espelho (mesa de secagem)
shots[10] = (lf, f, len, ctx) => { const c = personagem([[17.5, 13.4], [17.5, 14.5], [17.5, 17.2], [19.6, 17.2]], lf, len, 's_takerack', PI, { frac: .55 }); cena(ctx, c);
  ponha('Item_ClayMold_GlassPane_Fired', 'k', 19.1, 15.9, 1.0); ponha('Item_MetalSheetSmall', 'k', 20.3, 16.1, 1.0, lf / len < .75); ponha('Item_GlassPane', 'k', 19.7, 15.9, 1.0, lf / len > .4); ponha('Item_Mirror', 'k', 20.3, 15.9, 1.0, lf / len > .75); };
// 11 — ferro no cadinho, depois a barra (volta à ligação, corrida)
shots[11] = (lf, f, len, ctx) => { const c = personagem([[19.6, 17.2], [17.5, 17.2], [17.5, 14.5], [16.2, 14.5], [16.2, 3.6], FS], lf, len, 's_making', PI, { frac: .55 }); cena(ctx, c);
  for (let k = 0; k < 4; k++) { ponha(CH, 'l' + k, 16.3 + k * .45, 2.0, .3, lf / len < .55); ponha(CI, 'l' + k, 16.3 + k * .45, 2.2, .35, lf / len >= .62); }
  ponha('Item_IronScrap', 'l', 17, 1.75, .95, lf / len < .55); ponha('Item_CeramicCast_LongBar_Fired', 'l', 18.9, 2.1, .3, lf / len > .7); ponha('Item_IronBar_Whole', 'l', 18.9, 1.7, .95, lf / len > .88);
  brasa(17, 1, f, 1.2); fumaca(17, 1, f); };
// 12 — coque no forno abobadado, aço na fornalha avançada
shots[12] = (lf, f, len, ctx) => { const c = personagem([FS, [16.2, 3.4], [16.1, 6.6]], lf, len, 's_lootlow', PI, { work2: 's_fillpot', troca: .5, frac: .3 }); cena(ctx, c, 9);
  for (let k = 0; k < 4; k++) { ponha(CH, 'm' + k, 17.3 + (k % 2) * .4, 6.2 + Math.floor(k / 2) * .35, .3, lf / len < .55); ponha('Item_CokeCoal', 'm' + k, 17.3 + (k % 2) * .4, 6.2 + Math.floor(k / 2) * .35, .3, lf / len >= .55); }
  ponha('Item_Limestone', 'm', 14.5, 6.2, .3); ponha('Item_CokeCoal', 'm9', 15.0, 6.2, .3, lf / len > .3); ponha('Item_SteelChunk', 'm', 14.8, 5.9, .35, lf / len > .85);
  brasa(17.5, 5, f); brasa(14.5, 5, f); fumaca(17.5, 4, f, 3); fumaca(14.5, 4, f, 3.2); };
// 13 — a bigorna: corre até a bigorna de ferreiro e malha
shots[13] = (lf, f, len, ctx) => { const c = personagem([[16.1, 6.6], [13, 5.4], [5.2, 5.0], [5.1, 3.1]], lf, len, 's_idle', PI / 2, { work2: 's_smith', troca: .62, frac: .5 }); cena(ctx, c, 7.6);
  for (let k = 0; k < 8; k++) ponha(CI, 'n' + k, 2.7 + (k % 4) * .6, k < 4 ? 3.75 : 4.2, 1.0, lf / len > .12 + k * .06, .4);
  ponha('Item_Ceramic_Anvil_Fired', 'n', 7.3, 3.2, .3, lf / len < .7); brasa(6, 1, f, .5); };
// 14 — livros de Cerâmica e Vidraria
shots[14] = (lf, f, len, ctx) => { const c = personagem([[5.1, 3.1], [5.2, 5.0], [8.5, 5.4]], lf, len, 's_read', PI, { frac: .45 }); cena(ctx, c);
  ponha('Item_Book_Generic', 'o', 8.3, 3.8, 1.0); ponha('Item_Book_Generic', 'o2', 9.1, 4.1, 1.0); };
// 15 — fecho: espelho e bigorna
shots[15] = (lf, f, len, ctx) => { const c = personagem([[8.5, 5.4], [7.1, 5.4], [7.3, 3.4]], lf, len, 's_thumbsup', PI / 4, { frac: .5 }); cena(ctx, c, 7);
  ponha('Item_Mirror', 'p', 11.3, 3.9, 1.0, true, .6); brasa(6, 1, f, .4); };

run(shots);
