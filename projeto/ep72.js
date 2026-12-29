// EP 72 — Bolsa dentro da mochila — cenas 3D. Roteiro: roteiros/ep72-bolsa-na-mochila.md; decupagem: ep72.tomadas.json (14 tomadas).
// Lugar: casaDentro() (nicho "Interior da casa"), manhã de verão. Mesa de jantar da cozinha (7..8; 4) com a Mochila Militar e a Bolsa de Viagem.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { casaDentro, solto, camOn, clima, sombras, semSombraSol, umaLuz } from './cenarios.js';
import { rodar, palavra, prepara, seq as seqKit, maos, hora, luz, som, cenario, sm, mundoDoJogo, tamanho, TAM_K, PLANO } from './tomada.js';
import { firme, cabeca } from './firme.js';
const { lerp, clamp } = U;

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_walkslow', 's_lootmid', 's_lootlow', 's_emoteno', 's_thumbsup', 's_emoteshrug', 's_emotewipebrow', 's_emoteyes');

// ---------- itens (malhas do jogo) ----------
const LOTES = { Food: ['canclosedcorn'], Roupa: ['roupa_bag_duffelbag_rhand'], Container: ['waterbottle'], Memento: ['toybear'], Teddy: ['toybear'], ToolWeapon: ['hammer'], };
for (const [l, n] of Object.entries(LOTES)) { try { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); } catch (e) { console.warn('EP72 lote', l, e.message); } }

// ---------- lugar ----------
// casa COMPLETA (dono, 29/12: "cenário horrível"): móveis, TV, estante cheia, enfeites, utensílios; a mesa sobe para junto da bancada (DZ)
const CASA = casaDentro(-60, 80, { jantar: false, estante3d: true, quarto: false, pia: false, quadros: false, enfeites: false }), KC = CASA.C, K = KC.at;
const DZ = -2.1;
// cadeiras da mesa (atrás e na ponta de lá: não tapam o personagem) e caixotes: a cozinha não fica de chão liso (R23)
[[9.4, 4.0 + DZ, 'furniture_seating_indoor_01_58'], [5.0, 6.3, 'furniture_seating_indoor_01_59']].forEach(([x, z, n]) => KC.obj(n, x, z, { m3d: true, w: 1, d: 1 }));
// a mesa do jogo em 3D (2 tampos de 1 ladrilho), sem as cadeiras: nada tapa as bolsas
const MESAS = [7.27, 7.81, 8.35].map(i => KC.obj('furniture_tables_high_01_12', i, 4 + DZ, { m3d: true, w: 1, d: 1 }));
const P = (x, z) => { const v = K(x, z); return new THREE.Vector3(v.x, 0, v.z); };
// loot miúdo do chão da sala: disputa o olho com as bolsas
const some = () => KC.G.traverse(o => { if (/radio|book_coffee|beerbottle|tincanempty/i.test(String(o.userData.uid || o.userData.item || ''))) o.visible = false; });
// loot largado na sala (malhas do jogo), dos lados do caminho: o tapete liso parecia cenário vazio (dono, 29/12)
[['waterbottle', 1.7, 2.6, .3], ['waterbottle', 1.85, 2.75, 1.4], ['waterbottle', 4.7, 1.5, 2.2], ['cigarettepack', 3.1, 2.9, .8], ['cigarettepack', 3.3, 3.0, 2.0],
  ['waterbottle', 4.8, 3.3, .5], ['cigarettepack', 2.0, 4.6, 2.6], ['waterbottle', 3.4, 5.0, 1.1], ['waterbottle', 1.6, 1.2, .4]].forEach(([n, x, z, ry]) => {
  const g = n === 'waterbottle' ? PZ.itemModel(n, n) : PZ.propMesh(n === 'carddeck' ? n : 'cigpack', n); g.position.copy(P(x, z)); g.position.y = .045; g.rotation.y = ry; KC.G.add(g); });
KC.show(); KC.G.updateMatrixWorld(true);
const Y = new THREE.Box3().setFromObject(MESAS[0], true).max.y;   // tampo medido na malha
const ITENS = {};
const peca = (uid, me, x, y, z, ry = 0) => { if (!me) return null; const g = solto(KC, me, x, y, z, { ry, sobre: undefined }); g.userData.uid = uid; g.userData.item = uid; umaLuz(g); g.visible = false; ITENS[uid] = g; return g; };
const malha = (n, t) => { try { return PZ.itemModel(n, t); } catch (e) { try { return PZ.propMesh(n, t); } catch (e2) { console.warn('EP72 sem malha', n); return null; } } };
const tam = (me, alvo) => { if (!me) return me; const s = new THREE.Box3().setFromObject(me, true).getSize(new THREE.Vector3()); me.scale.multiplyScalar(alvo / Math.max(s.x, s.y, s.z)); return me; };
// a bolsa na mesa é a MESMA malha da mão (revisores: verde na mesa e azul na mão pareciam 2 itens), deitada: o menor lado fica em y
const BOLSA = 'roupa_bag_duffelbag_rhand';
const deitada = () => { const me = PZ.propMesh(BOLSA); if (PZ.desvira) me.geometry = PZ.desvira(me.geometry); me.geometry.computeBoundingBox();
  const v = me.geometry.boundingBox.getSize(new THREE.Vector3()), k = [v.x, v.y, v.z].indexOf(Math.min(v.x, v.y, v.z)), g = new THREE.Group(); me.position.set(0, 0, 0); me.rotation.set(k === 2 ? -Math.PI / 2 : 0, 0, k === 0 ? Math.PI / 2 : 0); g.add(me);
  return tam(g, tamanho(BOLSA) * TAM_K * 1.15); };
peca('mochila', tam(PZ.propMesh('bag_alice', 'alicepack_green'), .6), 7.2, Y, 3.73 + DZ, Math.PI * .75);
peca('duffel', deitada(), 7.15, Y, 4.3 + DZ, Math.PI / 2 + .2);
[[7.65, 3.78], [7.85, 4.0], [7.7, 4.3], [8.15, 3.9]].forEach(([x, z], i) => peca('lata' + i, tam(malha('canclosedcorn'), .11), x, Y, z + DZ, i));
peca('garrafa', tam(malha('waterbottle', 'waterbottle'), .22), 8.4, Y, 4.2 + DZ);
// no chão, baixos (não encostam na cabeça no quadro) e sempre visíveis: o meio da cozinha não fica de chão liso (R23)
peca('urso', tam(malha('toybear'), .3), 8.5, Y, 3.8 + DZ, -.8);
const CHAO72 = [].map(([u, m, x, z, t]) => { peca(u, tam(malha(m), t), x, 0, z, x); return u; });
// posição de partida de cada peça (centro no mundo): quem se mexe volta para ela no começo de cada quadro
KC.G.updateMatrixWorld(true);
for (const g of Object.values(ITENS)) { const c = new THREE.Box3().setFromObject(g, true).getCenter(new THREE.Vector3()); g.userData.base = { c, p: g.position.clone(), s: g.scale.clone(), off: c.clone().sub(g.getWorldPosition(new THREE.Vector3())) }; }
const repoe = () => { for (const g of Object.values(ITENS)) { const B = g.userData.base; if (B) { g.position.copy(B.p); g.scale.copy(B.s); } } };
const poeEm = (g, w) => { g.parent.updateMatrixWorld(true); g.position.copy(g.parent.worldToLocal(w.clone().sub(g.userData.base.off))); };
const osso = n => { S.g.updateMatrixWorld(true); return S.pz.bones[n].getWorldPosition(new THREE.Vector3()); };
const caminho = (lf, pts) => { if (lf <= pts[0][0]) return pts[0][1](); for (let i = 1; i < pts.length; i++) if (lf <= pts[i][0]) return pts[i - 1][1]().lerp(pts[i][1](), sm((lf - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]))); return pts[pts.length - 1][1](); };
const mao = (n, f = .16) => () => osso('Bip01_' + n).add(new THREE.Vector3(f, 0, 0)), aFrente = () => osso('Bip01_Spine1').add(new THREE.Vector3(.42, .05, 0)), noTampo = g => () => g.userData.base.c.clone();
// ENFIA (P39): a bolsa sai da mão, vai até a boca da mochila, afunda nela; a mochila estufa e treme. A mão solta em qa (larga no mesmo quadro)
const enfia = (lf, qa) => { const d = ITENS.duffel, m = ITENS.mochila, boca = () => { const b = m.userData.base.c.clone(); b.y += .24; return b; };
  if (lf >= qa && lf < qa + 16) { d.visible = true; const u = sm((lf - qa - 9) / 7); poeEm(d, caminho(lf, [[qa, mao('R_Hand')], [qa + 9, boca], [qa + 16, () => boca().setY(boca().y - .3)]])); d.scale.copy(d.userData.base.s).multiplyScalar(1 - .5 * u); }
  else if (lf >= qa + 16) d.visible = false;
  const k = sm((lf - qa - 8) / 8), t = lf - qa - 12; gordura(k * (1 + (t > 0 ? .5 * Math.exp(-t / 6) * Math.sin(t * 1.3) : 0))); };
const mostra = (...l) => { repoe(); const on = new Set([...l.flat(), 'garrafa', ...CHAO72]); for (const [k, g] of Object.entries(ITENS)) g.visible = on.has(k); };
const LATAS = ['lata0', 'lata1', 'lata2', 'lata3'];
const gordura = k => { const g = ITENS.mochila; if (g) g.scale.set(1 + .22 * k, 1 + .12 * k, 1 + .22 * k); };

// ---------- mochila nas costas (malha com pele do jogo) ----------
const COSTAS = PZ.vestir(S, 'alice', 'M_alicepack', 'alicepack_green');
if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
let NAS = false; const costas = v => { NAS = v; COSTAS.visible = v; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; };

umaLuz(KC.G); sombras(KC.G); umaLuz(S.g); semSombraSol(S.g);   // interior: o corpo não faz sombra de sol
mundoDoJogo(KC.G, [], {}); cenario(KC.G); luz({ estacao: 'verão', sol: .7, ganho: 1.3 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// ---------- ajudas ----------
const CAM = Math.PI / 4;
// alturas fixas por classe (D3: o mesmo plano no máximo 2×; G2: cada corte muda ≥ 25%)
const PERTO = 5.2, MEIO = 6.6, ABERTO = 8.4;   // mais perto (dono, 29/12: "vídeo morto"): o personagem e as bolsas grandes
const camera = (c, p, h, sy = .5, y = 1) => camOn(c, p.x, p.z, h, sy, y);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
// RETENÇÃO (Klistro, 29/12): a câmera chega perto na virada e volta antes do corte (o plano muda sem cortar)
const chega = (lf, len, q, h, k = .25, dura = 70) => h * (1 - k * sm((lf - q) / 22) * (1 - sm((lf - Math.max(q + 34, Math.min(q + dura, len - 26))) / 22)));
const PARADO = [0, 's_idle', { loop: true }];
const IDLE = (q, mis = 18) => [q, 's_idle', { loop: true, mis }];
firme({ s_lootmid: 4, s_emoteshrug: 2, s_thumbsup: 2 }, { s_lootmid: .4 }, []);
const seq = (lf, f, p, r, segs) => seqKit(lf, f, p, r, segs.filter((x, i) => !(x[1] === 's_idle' && segs[i + 1] && segs[i + 1][0] <= x[0] + 10)), { novo: true, semGesto: true, semGiro: true, ancora: true });
// nunca parado: parado na mesa = mexendo nas bolsas (ação de transferir do jogo)
const TRAB = (q, mis = 16, vel = .85) => [q, 's_lootmid', { loop: true, vel, mis }];
const SEGURA = (q, mis = 14) => [q, 's_idle', { loop: true, mis }];
const naMesa = (lf, f, len, ry, segs) => seq(lf, f, MESA, ry, [[0, 's_idle', { loop: true }], ...segs.map(x => x[0] === 0 ? [11, x[1], { ...x[2], mis: 14 }] : x), [len - 13, 's_idle', { loop: true, mis: 11 }]]);
const na = (k, w) => palavra(k, w);
const ang = (a, b, u) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;
const rumoDe = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

const MESA = P(6.45, 4.0 + DZ), ALTO = P(6.75, 4.15 + DZ), DE = Math.PI / 2;
const FOCO0 = P(6.75, 4.15 + DZ);
const FORA = P(5.6, 3.3), BANC = P(5.6, 0.95), JAN = P(3.4, 1.2), ENT = P(2.45, 1.7), PORTA = P(2.5, 3.4), SALA = P(3.8, 2.2), E10 = P(3.9, 3.3), E11 = P(3.2, 4.6), E12 = P(4.6, 3.9);
// vai da mesa até um ponto e volta (a tomada começa e termina na mesa: corte sem salto), mexendo nas coisas nas duas pontas
const vaiVolta = (lf, f, t0, dur, t1, segsAntes, vel = .75, b = FORA, ponta = TRAB) => {
  const u = lf < t1 ? clamp((lf - t0) / dur) : 1 - clamp((lf - t1) / dur), p = MESA.clone().lerp(b, u);
  let r = ang(DE, rumoDe(MESA, b), sm((lf - t0 + 6) / 14));
  r = ang(r, rumoDe(b, MESA), sm((lf - t1 + 10) / 16));
  r = ang(r, DE, sm((lf - t1 - dur + 4) / 16));
  seq(lf, f, p, r, [...segsAntes, [t0, 's_walk', { loop: true, vel, mis: 14 }], ponta(t0 + dur, 14), [t1, 's_walk', { loop: true, vel, mis: 14 }], ponta(t1 + dur, 14)]);
  return p; };
// caminho por marcas [[quadro, ponto]]: anda o tempo todo; marcas iguais = parado de frente para a câmera. O giro em cada marca leva 14 quadros;
// r0 = rumo em que a tomada anterior terminou
const trilha = (lf, pts, r0) => { let k = 0; while (k + 1 < pts.length - 1 && lf >= pts[k + 1][0]) k++;
  const rumo = i => pts[i][1].distanceTo(pts[i + 1][1]) < .01 ? CAM : rumoDe(pts[i][1], pts[i + 1][1]);
  const [a, A] = pts[k], [b, B] = pts[k + 1], antes = k ? rumo(k - 1) : (r0 ?? rumo(0));
  return { p: A.clone().lerp(B, clamp((lf - a) / (b - a))), r: ang(antes, rumo(k), sm((lf - a) / 14)) }; };
// a câmera nunca para: cada tomada aproxima ou afasta devagar (dono, 29/12: "vídeo morto")
const media = (lf, pts, r0) => { const v = P(0, 0).set(0, 0, 0); for (let k = -24; k <= 24; k += 6) v.add(trilha(Math.max(0, lf + k), pts, r0).p); return v.multiplyScalar(1 / 9); };
const vai = (c, alvo, lf, len, a, b) => camera(c, alvo, zoom(lf, len, a, b));

const ida = (lf, len) => sm(lf / 34) * (1 - sm((lf - len + 40) / 34));
const para = (p, u) => ALTO.clone().lerp(p, u);
const TOMADAS = [
  // T0 gancho: a bolsa na mão vai para dentro da mochila, que estufa e treme; nega
  (lf, f, len, c) => { hora(10.0, 10.04); const qa = Math.max(20, na(0, 'engoliu') - 10); costas(false);
    mostra('mochila', LATAS);
    const n = Math.min(len - 70, na(0, 'você') - 6);
    seq(lf, f, MESA, DE, [[-10, 's_lootmid', { vel: 1, mis: 6 }], [n, 's_emoteno', { vel: 1.1, mis: 16 }]]);
    maos({ R: BOLSA }, [{ q: qa, mao: 'R', larga: BOLSA }]);
    enfia(lf, qa);
    som('PZ_PutInBag', { q: qa + 6, causa: 'S', motivo: 'a bolsa sendo empurrada na mochila', db: -12 });
    camera(c, FOCO0, lerp(zoom(lf, 40, 5.6, 4.9), 5.8, sm((lf - 50) / (len - 60)))); },
  // T1: chega da sala até a mesa com a mochila nas costas e abre a bolsa
  (lf, f, len, c) => { hora(10.06, 10.1); costas(true); mostra('duffel', LATAS); gordura(0);
    naMesa(lf, f, len, DE, [TRAB(0, 1, 1)]);
    maos({});
    som('PZ_OpenBag', { q: 24, causa: 'S', motivo: 'a bolsa sendo aberta', db: -16 });
    vai(c, ALTO, lf, len, 5.8, 6.6); },
  // T2: o limite de peso: busca uma lata na bancada e põe na bolsa
  (lf, f, len, c) => { hora(10.12, 10.16); costas(true); mostra('duffel', LATAS);
    const dur = 38, t0 = Math.min(len - 2 * dur - 30, na(2, 'limite') + 20), t1 = Math.min(len - dur - 14, t0 + dur + 16);
    vaiVolta(lf, f, t0, dur, t1, [SEGURA(0, 1), TRAB(11, 12)], .72, BANC, (q, mis) => q > len / 2 ? SEGURA(q, mis) : TRAB(q, mis));
    maos({}, [{ q: t0 + dur + 6, mao: 'R', pega: 'canclosedcorn' }, { q: t1 + dur + 8, mao: 'R', larga: 'canclosedcorn' }]);
    som('PZ_PutInBag', { q: t1 + dur + 8, causa: 'S', motivo: 'a lata entrando na bolsa', db: -16 });
    vai(c, para(P(6.4, 2.2), ida(lf, len)), lf, len, 6.6, 7.2); },
  // T3: a bolsa cheia: mexe dentro e levanta uma lata
  (lf, f, len, c) => { hora(10.18, 10.22); costas(true); mostra('duffel', LATAS);
    naMesa(lf, f, len, DE, [TRAB(0, 1, 1.1)]);
    const q = Math.max(30, na(3, 'dezoito') - 6); if (lf >= q && lf < q + 45) ITENS.lata0.visible = false;
    maos({}, [{ q, mao: 'R', pega: 'canclosedcorn' }, { q: q + 45, mao: 'R', larga: 'canclosedcorn' }]);
    som('PZ_OpenBag', { q: 12, causa: 'S', motivo: 'a bolsa sendo aberta', db: -18 });
    vai(c, ALTO, lf, len, 7.2, 5.8); },
  // T4: pega a bolsa pela alça, anda com ela e volta
  (lf, f, len, c) => { hora(10.24, 10.28); const q = 16; costas(true); mostra(lf < q ? ['duffel'] : [], LATAS);
    const t0 = q + 8, dur = Math.floor((len - 22 - t0) / 2), t1 = t0 + dur;
    const p = vaiVolta(lf, f, t0, dur, t1, [SEGURA(0, 1), TRAB(11, 12, 1.3)], .7, P(5.85, 2.75), SEGURA);
    maos({}, [{ q, mao: 'R', pega: BOLSA }]);
    vai(c, para(p, .7 * ida(lf, len)), lf, len, 5.8, 6.8); },
  // T5: põe a bolsa no tampo, tira a mochila e põe ao lado
  (lf, f, len, c) => { hora(10.3, 10.34); const q1 = 22, q2 = Math.max(q1 + 30, na(5, 'dentro')), q3 = Math.min(len - 14, q2 + 20);
    costas(lf < q2); mostra(lf >= q1 ? ['duffel'] : [], lf >= q2 ? ['mochila'] : [], LATAS); gordura(0);
    naMesa(lf, f, len, DE, [SEGURA(0, 1), TRAB(q1 - 12, 10, 1)]);
    maos({ R: BOLSA }, [{ q: q1, mao: 'R', larga: BOLSA }]);
    if (lf >= q2 && lf < q3) poeEm(ITENS.mochila, caminho(lf, [[q2, aFrente], [q2 + 8, mao('R_Hand', .3)], [q3, noTampo(ITENS.mochila)]]));
    som('PZ_OpenBag', { q: q3, causa: 'S', motivo: 'a mochila sendo aberta na mesa', db: -16 });
    vai(c, ALTO, lf, len, 6.8, 5.7); },
  // T6: enfia a bolsa na mochila, que estufa; nega
  (lf, f, len, c) => { hora(10.36, 10.4); const q1 = 20, q2 = Math.max(q1 + 40, na(6, 'dezenove') - 10), qn = Math.min(len - 60, na(6, 'não aumenta') - 6); costas(false);
    mostra('mochila', lf < q1 ? ['duffel'] : [], LATAS);
    naMesa(lf, f, len, DE - .4 * sm(lf / 20) * (1 - sm((lf - len + 30) / 22)), [SEGURA(0, 1), [12, 's_lootmid', { vel: 1, mis: 12 }], SEGURA(q1 + 14, 14), TRAB(q2 - 8, 10, 1.2), [qn, 's_emoteno', { vel: 1.1, mis: 16 }]]);
    maos({}, [{ q: q1, mao: 'R', pega: BOLSA }, { q: q2, mao: 'R', larga: BOLSA }]);
    enfia(lf, q2); if (lf < q1) { ITENS.duffel.visible = true; repoe(); }
    som('PZ_PutInBag', { q: q2 + 6, causa: 'S', motivo: 'a bolsa entrando na mochila', db: -12 });
    vai(c, ALTO, lf, len, 5.7, 6.8); },
  // T7: convite: acena e volta a arrumar
  (lf, f, len, c) => { hora(10.42, 10.46); costas(false); mostra('mochila', LATAS); gordura(1);
    const g = Math.max(36, na(7, 'Segue') + 4);
    naMesa(lf, f, len, ang(DE, CAM, sm(lf / 22) * (1 - sm((lf - g - 44) / 18))), [TRAB(0, 1), [g, 's_emotewavehi', { vel: 1.1, mis: 16 }]]);
    maos({});
    vai(c, ALTO, lf, len, 6.8, 5.7); },
  // T8: tira a bolsa de dentro, veste a mochila e segura a bolsa
  (lf, f, len, c) => { hora(10.48, 10.52); const q1 = 22, q1b = q1 + 26, q2 = Math.max(q1b + 24, na(8, 'mochila')), q3 = Math.min(len - 20, Math.max(q2 + 34, na(8, 'segure')));
    costas(lf >= q2 + 10); mostra(lf < q2 + 10 ? ['mochila'] : [], lf >= q1b && lf < q3 ? ['duffel'] : [], LATAS); gordura(1 - sm((lf - q1 + 4) / 10));
    naMesa(lf, f, len, DE, [TRAB(0, 1, 1), SEGURA(q1 + 4, 8), TRAB(q1b + 4, 10, 1), TRAB(q3 - 20, 12, 1.6), SEGURA(q3 + 10, 10)]);
    maos({}, [{ q: q1, mao: 'R', pega: BOLSA }, { q: q1b, mao: 'R', larga: BOLSA }, { q: q3, mao: 'R', pega: BOLSA }]);
    if (lf >= q2 - 6 && lf < q2 + 10) poeEm(ITENS.mochila, caminho(lf, [[q2 - 6, noTampo(ITENS.mochila)], [q2 + 1, mao('R_Hand', .3)], [q2 + 10, aFrente]]));
    som('PZ_OpenBag', { q: q1, causa: 'S', motivo: 'a alça da mochila', db: -16 });
    vai(c, ALTO, lf, len, 5.7, 6.6); },
  // T9: com a mochila livre, leva a bolsa na mão pela sala
  (lf, f, len, c) => { hora(10.54, 10.58); costas(true); mostra();
    const PTS = [[0, ENT], [Math.round(len * .46), JAN], [len, SALA]], R0 = undefined;
    const w = trilha(lf, PTS, R0);
    seq(lf, f, w.p, w.r, [[0, 's_walk', { loop: true, vel: .8 }]]);
    maos({ R: BOLSA });
    vai(c, media(lf, PTS, R0), lf, len, 7.0, 6.0); },
  // T10: o peso no ombro: anda, para e reclama, anda de novo
  (lf, f, len, c) => { hora(10.6, 10.64); costas(true); mostra();
    const g = Math.max(60, Math.min(len - 130, na(10, 'peso') + 20));
    const PTS = [[0, SALA], [g - 4, PORTA], [g + 48, PORTA], [len, E10]], R0 = rumoDe(JAN, SALA);
    const w = trilha(lf, PTS, R0);
    seq(lf, f, w.p, w.r, [[0, 's_walk', { loop: true, vel: .7 }], [g, 's_emoteno', { vel: 1, mis: 12 }], [g + 48, 's_walk', { loop: true, vel: .7, mis: 14 }]]);
    maos({ R: BOLSA });
    vai(c, media(lf, PTS, R0), lf, len, 6.0, 7.0); },
  // T11: atravessa devagar com a bolsa
  (lf, f, len, c) => { hora(10.66, 10.7); costas(true); mostra();
    const PTS = [[0, E10], [len, E11]], R0 = rumoDe(PORTA, E10);
    const w = trilha(lf, PTS, R0);
    seq(lf, f, w.p, w.r, [[0, 's_walk', { loop: true, vel: .66 }]]);
    maos({ R: BOLSA });
    vai(c, media(lf, PTS, R0), lf, len, 7.0, 6.0); },
  // T12: resumo: volta andando e acena
  (lf, f, len, c) => { hora(10.72, 10.76); costas(true); mostra();
    const g = Math.max(40, Math.min(len - 52, na(12, 'na mão') - 24));
    const PTS = [[0, E11], [g - 4, E12], [len, E12]], R0 = rumoDe(E10, E11);
    const w = trilha(lf, PTS, R0);
    seq(lf, f, w.p, w.r, [[0, 's_walk', { loop: true, vel: .8 }], [g, 's_emotewavehi', { vel: 1.1, mis: 12 }]]);
    maos({ R: BOLSA });
    vai(c, media(lf, PTS, R0), lf, len, 6.0, 6.8); },
  // T13: tira a mochila, põe na mesa e chega com a bolsa: termina na pose e no quadro do gancho (loop)
  (lf, f, len, c) => { hora(10.78, 10.82); const q = 20; costas(lf < q); mostra(lf >= q ? ['mochila'] : [], LATAS); gordura(0);
    seq(lf, f, MESA, DE, [SEGURA(0, 1), [10, 's_lootmid', { vel: 1.2, mis: 12 }], SEGURA(q + 24), [len - 12, 's_lootmid', { vel: 1, mis: 10 }]]);
    maos({ R: BOLSA });
    if (lf >= q && lf < q + 18) poeEm(ITENS.mochila, caminho(lf, [[q, aFrente], [q + 8, mao('L_Hand', .3)], [q + 18, noTampo(ITENS.mochila)]]));
    som('PZ_OpenBag', { q, causa: 'S', motivo: 'a mochila indo para a mesa', db: -16 });
    camera(c, ALTO.clone().lerp(FOCO0, sm((lf - 40) / (len - 40))), zoom(lf, len, 7.0, 5.6)); },
];
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { cabeca([{ de: -99, ate: 9999, cima: 6 }], lf); fn(lf, f, len, c); costas(NAS); }), {
  semEnquadra: true, semBalanco: true, antes: () => { KC.show(); some(); clima('', 0); mostra(); costas(false); gordura(0); } });
window.__E72 = { THREE, S, scene, PZ, KC, P, ITENS };
