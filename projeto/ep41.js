// EP 41 — Cerâmica e vidro — cenas (RASCUNHO v2, 09/12/2026). Lugar: oficinaMetal() (nicho "Cerâmica e vidro"), olaria incluída.
// Só sprites/malhas do jogo. Elementos extras montados aqui (sem mexer em oficinaMetal): Fornalha Primitiva, 2ª Fornalha Simples,
// Fornalha Avançada e Forno Abobadado na ligação forja→olaria.
import { run } from './ep3d.js';
import { S, pose, flashAt, puff, U, PZ } from './engine.js';
import { oficinaMetal, camOn, rota } from './cenarios.js';
import { aberturaZumbi, iconeChao, noChao } from './animacoes.js';
const { clamp, lerp } = U;
window.EP.abertura = aberturaZumbi;

const { C, ANV } = oficinaMetal(40, 40);
const T = (n, i, j) => C.obj(n, i, j, { w: 1, d: 1, solida: true });
T('crafted_01_112', 15, 1);                                   // Fornalha Primitiva (Primitive_Furnace, face S)
T('crafted_01_16', 17, 1);                                    // 2ª Fornalha Simples (Smelting_Furnace, face S)
T('crafted_02_11', 14, 4); T('crafted_02_9', 15, 4); T('crafted_02_8', 14, 5); T('crafted_02_10', 15, 5);   // Fornalha Avançada (Blast_Furnace)
T('crafted_01_81', 17, 4); T('crafted_01_83', 18, 4); T('crafted_01_80', 17, 5); T('crafted_01_82', 18, 5); // Forno Abobadado (Dome_Kiln, face S)

const P = (i, j) => C.at(i, j), PI = Math.PI;
const cacos = [[15.3, 2.9], [16, 3.2], [16.7, 2.8], [17.3, 3.2], [17.9, 2.9], [16.3, 3.6]].map(() => iconeChao('Item_Glass_Broken', .5));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };

// personagem: clipe do jogo, pés no chão, sem arma
function em(x, z, ry, clip, f, o = {}) {
  pose(S, { x, z, ry, clip: o.para ? [clip, f, true, null, [o.para, f, true, o.w]] : [clip, f, true] });
  S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
}
// anda por pts e, ao chegar, mistura para o clipe de trabalho
function vai(pts, lf, clip, o = {}) {
  const r = rota(pts, Math.max(0, lf - (o.atraso || 0)) / 30, 1.35);
  const fim = r.fim ? 1 : 0;
  pose(S, { x: r.x, z: r.z, ry: fim ? (o.ry ?? r.ry) : r.ry, clip: ['s_walk', lf * 1.45, true, null, [clip, lf, true, fim ? sm((lf - o.chega) / 10) : 0]] });
  S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); return r;
}
const brasa = (i, j, f, k = 1) => { const p = P(i, j); flashAt(p.x, 1.1, p.z + .5, '#ff8a30', 7 * k * (.85 + .15 * Math.sin(f * .7)), 7); };
const fumaca = (i, j, f, y = 2.6) => { const p = P(i, j); for (let n = 0; n < 4; n++) puff(p.x, y, p.z, (f + n * 17) % 68, { n: 2, seed: n + 3, life: 68, size: .28, rise: .9, color: '#8d8a84', op: .3 }); };
const posto = (ctx, x, z, h = 7.2) => { C.show(); camOn(ctx, x, z, h, .65); };

const shots = [];
// 0 — recolhe os cacos do chão
shots[0] = (lf, f, len, ctx) => { const q = P(16.5, 4.2); posto(ctx, q.x, q.z, 5.8); em(q.x, q.z, PI, 's_lootlow', lf * .8);
  cacos.forEach((m, k) => { const [i, j] = [[15.3, 2.9], [16, 3.2], [16.7, 2.8], [17.3, 3.2], [17.9, 2.9], [16.3, 3.6]][k]; noChao(m, C, i, j, .3, lf < 14 + k * 11 ? 1 : 0); }); };
// 1 — fornalha simples original: cacos + carvão no cadinho
shots[1] = (lf, f, len, ctx) => { const q = P(1.1, 2.5); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_making', lf); brasa(1, 1, f); fumaca(1, 1, f); };
// 2 — primitiva × simples, lado a lado
shots[2] = (lf, f, len, ctx) => { const q = P(16, 2.6); posto(ctx, q.x, q.z, 8.4); em(q.x, q.z, PI, 's_idle', lf); brasa(17, 1, f); brasa(15, 1, f, .6); fumaca(17, 1, f); };
// 3 — o que cada uma leva: anda da primitiva à simples
shots[3] = (lf, f, len, ctx) => { const a = P(15.2, 2.6), b = P(16.8, 2.6); posto(ctx, lerp(a.x, b.x, sm(lf / 60)), a.z, 8.4);
  vai([[a.x, a.z], [b.x, b.z]], lf, 's_making', { atraso: 20, chega: 20 + 36, ry: PI }); brasa(17, 1, f); brasa(15, 1, f, .6); };
// 4 — torno de oleiro: cadinho cru
shots[4] = (lf, f, len, ctx) => { const q = P(15.2, 14.5); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_making', lf); };
// 5 — forno avançado: queima
shots[5] = (lf, f, len, ctx) => { const q = P(20.1, 11.4); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_lightfire', lf); brasa(20, 10, f); fumaca(20, 9, f, 3); };
// 6 — forno pequeno e grande
shots[6] = (lf, f, len, ctx) => { const q = P(21.5, 11.4); posto(ctx, q.x, q.z, 8.4); em(q.x, q.z, PI, 's_idle', lf); brasa(20, 10, f); brasa(23, 9.6, f, .7); fumaca(20, 9, f, 3); fumaca(23, 9, f, 2.4); };
// 7 — areia no lugar do caco
shots[7] = (lf, f, len, ctx) => { const q = P(17.1, 2.5); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_making', lf); brasa(17, 1, f); fumaca(17, 1, f); };
// 8 — bancada de cerâmica: tubo de sopro
shots[8] = (lf, f, len, ctx) => { const q = P(20.1, 14.5); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_making', lf); };
// 9 — sopra o vidro
shots[9] = (lf, f, len, ctx) => { const q = P(17.1, 2.5); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_making', lf * .8); brasa(17, 1, f); };
// 10 — molde de chapa: vidraça e espelho
shots[10] = (lf, f, len, ctx) => { const q = P(17.5, 13.5); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_making', lf); };
// 11 — ferro no cadinho: fornalha simples original
shots[11] = (lf, f, len, ctx) => { const q = P(1.1, 2.5); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_making', lf); brasa(1, 1, f, 1.2); fumaca(1, 1, f); };
// 12 — coque no forno abobadado, aço na fornalha avançada
shots[12] = (lf, f, len, ctx) => { const q = P(16, 6.6); posto(ctx, q.x, q.z, 9.2); em(q.x, q.z, PI, 's_making', lf); brasa(17.5, 5, f); brasa(14.5, 5, f); fumaca(17.5, 4, f, 3); fumaca(14.5, 4, f, 3.2); };
// 13 — a bigorna: fornalha → bigorna do EP40
shots[13] = (lf, f, len, ctx) => { const a = P(1.1, 2.5), b = P(2.6, 2.5), c = P(5.2, 3.4), k = sm((lf - len * .5) / (len * .4));
  posto(ctx, lerp(a.x, c.x, k), lerp(a.z, c.z, k), 7.6);
  if (lf < len * .5) { em(a.x, a.z, PI, 's_making', lf); brasa(1, 1, f, 1.2); fumaca(1, 1, f); }
  else { const r = rota([[a.x, a.z], [b.x, b.z], [c.x, c.z]], (lf - len * .5) / 30, 1.35); pose(S, { x: r.x, z: r.z, ry: r.fim ? PI / 2 : r.ry, clip: ['s_walk', lf * 1.45, true, null, ['s_idle', lf, true, r.fim ? 1 : 0]] });
    S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); brasa(2, 1, f, .5); } };
// 14 — livros de cerâmica e vidraria
shots[14] = (lf, f, len, ctx) => { const q = P(8.9, 5.4); posto(ctx, q.x, q.z); em(q.x, q.z, PI, 's_read', lf); };
// 15 — fecho
shots[15] = (lf, f, len, ctx) => { const q = P(7.3, 3.3); posto(ctx, q.x, q.z, 7); em(q.x, q.z, PI / 4, 's_thumbsup', lf); };

run(shots);
