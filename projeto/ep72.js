// EP 72 — Bolsa dentro da mochila — cenas 3D. Roteiro: roteiros/ep72-bolsa-na-mochila.md; decupagem: ep72.tomadas.json (14 tomadas).
// Lugar: casaDentro() (nicho "Interior da casa"), manhã de verão. Mesa de jantar da cozinha (7..8; 4) com a Mochila Militar e a Bolsa de Viagem.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { casaDentro, solto, camOn, clima, sombras, semSombraSol, umaLuz } from './cenarios.js';
import { rodar, palavra, prepara, seq as seqKit, maos, hora, luz, som, cenario, sm, mundoDoJogo, tamanho, TAM_K, PLANO } from './tomada.js';
import { firme, cabeca } from './firme.js';
const { lerp, clamp } = U;

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_walkslow', 's_lootmid', 's_lootlow', 's_emoteno', 's_thumbsup', 's_emoteshrug', 's_emotewipebrow');

// ---------- itens (malhas do jogo) ----------
const LOTES = { Food: ['canclosedcorn'], Roupa: ['roupa_bag_duffelbag_rhand'], Container: ['waterbottle'], Memento: ['toybear'], };
for (const [l, n] of Object.entries(LOTES)) { try { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); } catch (e) { console.warn('EP72 lote', l, e.message); } }

// ---------- lugar ----------
const CASA = casaDentro(-60, 80, { quarto: false, jantar: false, enfeites: false, utensilios: false, quadros: false, estante3d: true, tv: false, poltronas: false, estanteCheia: false }), KC = CASA.C, K = KC.at;
// cadeiras da mesa (atrás e na ponta de lá: não tapam o personagem) e caixotes: a cozinha não fica de chão liso (R23)
[[9.0, 4.0, 'furniture_seating_indoor_01_58'], [8.8, 5.2, 'furniture_seating_indoor_01_59'], [5.0, 6.3, 'furniture_seating_indoor_01_59']].forEach(([x, z, n]) => KC.obj(n, x, z, { m3d: true, w: 1, d: 1 }));
// a mesa do jogo em 3D (2 tampos de 1 ladrilho), sem as cadeiras: nada tapa as bolsas
const MESAS = [7.27, 7.81, 8.35].map(i => KC.obj('furniture_tables_high_01_12', i, 4, { m3d: true, w: 1, d: 1 }));
const P = (x, z) => { const v = K(x, z); return new THREE.Vector3(v.x, 0, v.z); };
KC.obj('furniture_tables_high_01_12', .7, 2.9, { m3d: true, w: 1, d: 1 });   // aparador do corredor (o trecho janela→porta não fica vazio)
KC.show(); KC.G.updateMatrixWorld(true);
const Y = new THREE.Box3().setFromObject(MESAS[0], true).max.y;   // tampo medido na malha
// loot miúdo do chão da casa (rádio, garrafa, livro, latas vazias): aqui só disputa o olho com as duas bolsas
const some = () => KC.G.traverse(o => { if (/radio|book_coffee|beerbottle|tincanempty/i.test(String(o.userData.uid || o.userData.item || ''))) o.visible = false; });
const ITENS = {};
const peca = (uid, me, x, y, z, ry = 0) => { if (!me) return null; const g = solto(KC, me, x, y, z, { ry, sobre: undefined }); g.userData.uid = uid; g.userData.item = uid; umaLuz(g); g.visible = false; ITENS[uid] = g; return g; };
const malha = (n, t) => { try { return PZ.itemModel(n, t); } catch (e) { try { return PZ.propMesh(n, t); } catch (e2) { console.warn('EP72 sem malha', n); return null; } } };
const tam = (me, alvo) => { if (!me) return me; const s = new THREE.Box3().setFromObject(me, true).getSize(new THREE.Vector3()); me.scale.multiplyScalar(alvo / Math.max(s.x, s.y, s.z)); return me; };
const bolsa = n => tam(PZ.propMesh(n, n === 'bag_alice' ? 'alicepack_green' : 'duffelbaggreen'), n === 'bag_alice' ? .5 : .55);
peca('mochila', bolsa('bag_alice'), 7.2, Y, 3.73, Math.PI * .75);
peca('duffel', bolsa('bag_duffel'), 7.15, Y, 4.3, Math.PI / 2 + .2);
[[7.65, 3.78], [7.85, 4.0], [7.7, 4.3], [8.15, 3.9]].forEach(([x, z], i) => peca('lata' + i, tam(malha('canclosedcorn'), .11), x, Y, z, i));
peca('garrafa', tam(malha('waterbottle', 'waterbottle'), .22), 8.4, Y, 4.2);
// no chão, baixos (não encostam na cabeça no quadro) e sempre visíveis: o meio da cozinha não fica de chão liso (R23)
const CHAO72 = [['chao_martelo', 'hammer', 5.0, 2.4, .36], ['chao_caixa', 'tacklebox', 4.2, 2.7, .42]].map(([u, m, x, z, t]) => { peca(u, tam(malha(m), t), x, 0, z, x); return u; });
const repoe = () => { const d = ITENS.duffel, B = d?.userData.boca; if (B) { d.position.copy(B.p); d.scale.copy(B.s); } };
const mostra = (...l) => { repoe(); const on = new Set([...l.flat(), 'garrafa', ...CHAO72]); for (const [k, g] of Object.entries(ITENS)) g.visible = on.has(k); };
const LATAS = ['lata0', 'lata1', 'lata2', 'lata3'];
const gordura = k => { const g = ITENS.mochila; if (g) g.scale.set(1 + .22 * k, 1 + .12 * k, 1 + .22 * k); };

// ---------- mochila nas costas (malha com pele do jogo) ----------
const COSTAS = PZ.vestir(S, 'alice', 'M_alicepack', 'alicepack_green');
if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
let NAS = false; const costas = v => { NAS = v; COSTAS.visible = v; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; };
const BOLSA = 'roupa_bag_duffelbag_rhand';

umaLuz(KC.G); sombras(KC.G); umaLuz(S.g); semSombraSol(S.g);   // interior: o corpo não faz sombra de sol
mundoDoJogo(KC.G, [], {}); cenario(KC.G); luz({ estacao: 'verão', sol: .7, ganho: 1.3 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// ---------- ajudas ----------
const CAM = Math.PI / 4;
// alturas fixas por classe (D3: o mesmo plano no máximo 2×; G2: cada corte muda ≥ 25%)
const PERTO = 5.25, MEIO = 7.6, ABERTO = 10.4;
const camera = (c, p, h, sy = .5, y = 1) => camOn(c, p.x, p.z, h, sy, y);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const PARADO = [0, 's_idle', { loop: true }];
const IDLE = (q, mis = 18) => [q, 's_idle', { loop: true, mis }];
firme({ s_lootmid: 4, s_emoteshrug: 2, s_thumbsup: 2 }, { s_lootmid: .4 }, []);
const seq = (lf, f, p, r, segs) => seqKit(lf, f, p, r, segs.filter((x, i) => !(x[1] === 's_idle' && segs[i + 1] && segs[i + 1][0] <= x[0] + 10)), { novo: true, semGesto: true, semGiro: true, ancora: true });
const na = (k, w) => palavra(k, w);
const ang = (a, b, u) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;
const rumoDe = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

const MESA = P(6.45, 4.0), FOCO = P(6.55, 4.35), ALTO = P(6.55, 4.35), C9 = P(2.9, 2.05), DE = Math.PI / 2;
const FORA = P(6.08, 4.6), JAN = P(3.2, 1.7), ENT = P(2.45, 2.4), PORTA = P(1.7, 5.3);
// sai da mesa e volta (a tomada começa e termina no mesmo lugar e rumo: corte sem salto); passo do clipe, giro suave
const vaiVolta = (lf, f, t0, dur, t1, segsAntes, vel = .7) => { const andar = 's_walk';
  const u = lf < t1 ? clamp((lf - t0) / dur) : 1 - clamp((lf - t1) / dur), p = MESA.clone().lerp(FORA, u);
  let r = ang(DE, rumoDe(MESA, FORA), sm((lf - t0 + 6) / 14));
  r = ang(r, rumoDe(FORA, MESA), sm((lf - t1 + 10) / 16));
  r = ang(r, DE, sm((lf - t1 - dur + 4) / 16));
  seq(lf, f, p, r, [...segsAntes, [t0, 's_walk', { loop: true, vel, mis: 36 }], IDLE(t0 + dur, 24), [t1, 's_walk', { loop: true, vel, mis: 36 }], IDLE(t1 + dur, 14)]); };
// anda de a até b (tomadas sem volta)
const anda = (lf, f, a, b, dur, fim, clip = 's_walk', vel = .85) => { const u = clamp(lf / dur), p = a.clone().lerp(b, u);
  seq(lf, f, p, ang(rumoDe(a, b), fim, sm((lf - dur) / 18)), [[0, clip, { loop: true, vel }], IDLE(dur, 16)]); return p; };

const TOMADAS = [
  // T0 gancho: empurra a bolsa para dentro da mochila, que estufa; nega
  (lf, f, len, c) => { hora(10.0, 10.04); const q = Math.max(30, na(0, 'engoliu')); const dentro = lf >= q; costas(false);
    mostra('mochila', LATAS); gordura(sm((lf - q + 4) / 10));
    seq(lf, f, MESA, DE, [[-10, 's_lootmid', { vel: 1, mis: 6 }], [Math.min(len - 90, na(0, 'você') - 6), 's_emoteno', { vel: 1.1, mis: 16 }], IDLE(len - 30)]);
    maos({});
    // a bolsa gorda já na boca da mochila: afunda e some dentro dela quando a voz diz "engoliu"
    const d = ITENS.duffel, u = sm((lf - q + 9) / 9); d.userData.boca ||= { p: d.position.clone(), s: d.scale.clone(), m: ITENS.mochila.position.clone() };
    const B = d.userData.boca, topo = new THREE.Box3().setFromObject(ITENS.mochila, true).max.y;
    d.visible = !dentro; d.position.set(B.m.x, topo - .008 - .25 * u, B.m.z); d.scale.copy(B.s).multiplyScalar(1 - .45 * u);
    som('PZ_PutInBag', { q: q - 8, causa: 'S', motivo: 'a bolsa sendo empurrada na mochila', db: -12 });
    camera(c, FOCO, zoom(lf, 40, 5.5, 4.9)); },
  // T1: mochila nas costas, abre a bolsa na mesa
  (lf, f, len, c) => { hora(10.06, 10.1); costas(true); mostra('duffel', LATAS); gordura(0);
    seq(lf, f, MESA, DE, [PARADO, [14, 's_lootmid', { vel: .9, mis: 16 }], IDLE(66), [len - 90, 's_lootmid', { vel: .9, mis: 16 }], IDLE(len - 34)]);
    maos({});
    som('PZ_OpenBag', { q: 24, causa: 'S', motivo: 'a bolsa sendo aberta', db: -16 });
    camera(c, ALTO, ABERTO); },
  // T2: o limite de peso: dá a volta pela cozinha com a mochila e volta à mesa
  (lf, f, len, c) => { hora(10.12, 10.16); costas(true); mostra('duffel', LATAS);
    const t0 = Math.max(52, na(2, 'limite') + 14); vaiVolta(lf, f, t0, 24, t0 + 32, [PARADO, [14, 's_lootmid', { vel: 1, mis: 14 }], IDLE(42, 14)]);
    maos({});
    camera(c, ALTO, ABERTO); },
  // T3: a bolsa cheia
  (lf, f, len, c) => { hora(10.18, 10.22); costas(true); mostra('duffel', LATAS);
    seq(lf, f, MESA, DE, [PARADO, [Math.max(10, na(3, 'dezoito') - 20), 's_lootmid', { vel: 1, mis: 16 }], IDLE(len - 44)]);
    maos({});
    som('PZ_OpenBag', { q: 12, causa: 'S', motivo: 'a bolsa sendo aberta', db: -18 });
    camera(c, ALTO, ABERTO); },
  // T4: pega a bolsa pela alça, anda com ela e volta
  (lf, f, len, c) => { hora(10.24, 10.28); const q = 20; costas(true); mostra(lf < q ? ['duffel'] : [], LATAS);
    vaiVolta(lf, f, q + 18, 27, len - 42, [PARADO, [12, 's_lootmid', { vel: 1.3, mis: 10 }], IDLE(q + 14, 10)]);
    maos({}, [{ q, mao: 'R', pega: BOLSA }]);
    camera(c, ALTO, ABERTO); },
  // T5: põe a bolsa no tampo, tira a mochila e põe ao lado
  (lf, f, len, c) => { hora(10.3, 10.34); const q1 = 22, q2 = Math.max(q1 + 30, na(5, 'dentro')), q3 = Math.min(len - 16, q2 + 24);
    costas(lf < q2); mostra(lf >= q1 ? ['duffel'] : [], lf >= q3 ? ['mochila'] : [], LATAS); gordura(0);
    seq(lf, f, MESA, DE, [PARADO, [12, 's_lootmid', { vel: 1, mis: 12 }], [q2 - 14, 's_lootmid', { vel: 1, mis: 14 }], IDLE(Math.min(len - 22, q3 + 14), 14)]);
    maos({ R: BOLSA }, [{ q: q1, mao: 'R', larga: BOLSA }]);
    som('PZ_OpenBag', { q: q3, causa: 'S', motivo: 'a mochila sendo aberta na mesa', db: -16 });
    camera(c, ALTO, MEIO); },
  // T6: enfia a bolsa na mochila, que estufa; nega
  (lf, f, len, c) => { hora(10.36, 10.4); const q1 = 20, q2 = Math.max(q1 + 40, na(6, 'dezenove')), qn = Math.min(len - 60, na(6, 'não aumenta') - 6); costas(false);
    mostra('mochila', lf < q1 ? ['duffel'] : [], LATAS); gordura(sm((lf - q2 + 4) / 12));
    seq(lf, f, MESA, DE - .4 * sm(lf / 20) * (1 - sm((lf - len + 30) / 22)), [PARADO, [12, 's_lootmid', { vel: 1, mis: 12 }], IDLE(q1 + 14, 14), [q2 - 8, 's_lootmid', { vel: .9, mis: 10 }], [qn, 's_emoteno', { vel: 1.1, mis: 16 }], IDLE(len - 30)]);
    maos({}, [{ q: q1, mao: 'R', pega: BOLSA }, { q: q2, mao: 'R', larga: BOLSA }]);
    som('PZ_PutInBag', { q: q2 - 6, causa: 'S', motivo: 'a bolsa entrando na mochila', db: -12 });
    camera(c, ALTO, MEIO); },
  // T7: convite
  (lf, f, len, c) => { hora(10.42, 10.46); costas(false); mostra('mochila', LATAS); gordura(1);
    const g = Math.max(8, na(7, 'Segue') + 4);
    seq(lf, f, MESA, ang(DE, CAM, sm(lf / 22) * (1 - sm((lf - len + 30) / 22))), [PARADO, [g, 's_emotewavehi', { vel: 1.1, mis: 16 }], IDLE(g + 75), [len - 80, 's_emotewipebrow', { vel: 1, mis: 16 }], IDLE(len - 30)]);
    maos({});
    camera(c, ALTO, MEIO); },
  // T8: tira a bolsa de dentro, veste a mochila e segura a bolsa
  (lf, f, len, c) => { hora(10.48, 10.52); const q1 = 22, q1b = q1 + 26, q2 = Math.max(q1b + 24, na(8, 'mochila')), q3 = Math.min(len - 20, Math.max(q2 + 34, na(8, 'segure')));
    costas(lf >= q2); mostra(lf < q2 ? ['mochila'] : [], lf >= q1b && lf < q3 ? ['duffel'] : [], LATAS); gordura(1 - sm((lf - q1 + 4) / 10));
    seq(lf, f, MESA, DE, [PARADO, [12, 's_lootmid', { vel: 1, mis: 12 }], [q2 - 20, 's_lootmid', { vel: 1, mis: 14 }], [q3 - 20, 's_lootmid', { vel: 1.6, mis: 12 }], IDLE(Math.min(len - 10, q3 + 16), 16)]);
    maos({}, [{ q: q1, mao: 'R', pega: BOLSA }, { q: q1b, mao: 'R', larga: BOLSA }, { q: q3, mao: 'R', pega: BOLSA }]);
    som('PZ_OpenBag', { q: q1, causa: 'S', motivo: 'a alça da mochila', db: -16 });
    camera(c, ALTO, MEIO); },
  // T9: vai até a janela
  (lf, f, len, c) => { hora(10.54, 10.58); costas(true); mostra();
    const p = anda(lf, f, ENT, JAN, 30, CAM);
    maos({ R: BOLSA });
    camera(c, C9, ABERTO); },
  // T10: o peso no ombro
  (lf, f, len, c) => { hora(10.6, 10.64); costas(true); mostra();
    const g = Math.max(12, na(10, 'peso') - 8);
    seq(lf, f, JAN, CAM, [PARADO, [g, 's_emotewipebrow', { vel: 1, mis: 16 }], IDLE(g + 60), [len - 85, 's_emoteshrug', { vel: 1, mis: 16 }], IDLE(len - 30)]);
    maos({ R: BOLSA });
    camera(c, C9, ABERTO); },
  // T11: atravessa devagar com a bolsa
  (lf, f, len, c) => { hora(10.66, 10.7); costas(true); mostra();
    const u = clamp(lf / (len - 8)), p = JAN.clone().lerp(PORTA, u);
    seq(lf, f, p, ang(ang(CAM, rumoDe(JAN, PORTA), sm(lf / 16)), CAM, sm((lf - len + 30) / 20)), [[0, 's_walk', { loop: true, vel: .72, mis: 36 }], IDLE(len - 8, 16)]);
    maos({ R: BOLSA });
    camera(c, JAN.clone().lerp(PORTA, .17 + .66 * sm(lf / len)), MEIO); },
  // T12: resumo na porta
  (lf, f, len, c) => { hora(10.72, 10.76); costas(true); mostra();
    const g = Math.max(10, na(12, 'na mão') - 24);
    seq(lf, f, PORTA, CAM, [PARADO, [12, 's_emoteshrug', { vel: 1, mis: 16 }], IDLE(62), [Math.max(78, g), 's_emotewavehi', { vel: 1.1, mis: 16 }], IDLE(Math.max(78, g) + 70)]);
    maos({ R: BOLSA });
    camera(c, PORTA, ABERTO); },
  // T13: volta ao quadro 0: a bolsa na mão, na boca da mochila (loop)
  (lf, f, len, c) => { hora(10.78, 10.82); costas(false); mostra('mochila', LATAS); gordura(0);
    seq(lf, f, MESA, DE, [PARADO, [14, 's_emotewipebrow', { vel: 1, mis: 16 }], IDLE(70)]);
    maos({ R: BOLSA });
    som('PZ_OpenBag', { q: 14, causa: 'S', motivo: 'a alça da bolsa', db: -18 });
    camera(c, FOCO, zoom(Math.max(0, lf - 40), len - 40, ABERTO, 4.9)); },
];
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { cabeca([{ de: -99, ate: 9999, cima: 6 }], lf); fn(lf, f, len, c); costas(NAS); }), {
  semEnquadra: true, semBalanco: true, antes: () => { KC.show(); some(); clima('', 0); mostra(); costas(false); gordura(0); } });
window.__E72 = { THREE, S, scene, PZ, KC, P, ITENS };
