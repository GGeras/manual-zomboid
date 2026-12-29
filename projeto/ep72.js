// EP 72 — Bolsa dentro da mochila — cenas 3D. Roteiro: roteiros/ep72-bolsa-na-mochila.md; decupagem: ep72.tomadas.json (14 tomadas).
// Lugar: cozinha da casaSuburbio (lugares/cozinhaSub.js), manhã de verão. Mesa da cozinha com a Mochila Militar e a Bolsa de Viagem.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { camOn, clima, sombras, semSombraSol, umaLuz } from './cenarios.js';
import { cozinhaSub } from './lugares/cozinhaSub.js';
import { rodar, palavra, prepara, seq as seqKit, maos, hora, luz, som, cenario, sm, mundoDoJogo, tamanho, TAM_K, PLANO } from './tomada.js';
import { firme, cabeca } from './firme.js';
const { lerp, clamp } = U;

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_walkslow', 's_lootmid', 's_lootlow', 's_emoteno', 's_thumbsup', 's_emoteshrug', 's_emotewipebrow', 's_emoteyes');

// ---------- itens (malhas do jogo) ----------
const LOTES = { Food: ['canclosedcorn'], Roupa: ['roupa_bag_duffelbag_rhand'], Container: ['waterbottle'], Memento: ['toybear'], Teddy: ['toybear'], ToolWeapon: ['hammer'], };
for (const [l, n] of Object.entries(LOTES)) { try { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); } catch (e) { console.warn('EP72 lote', l, e.message); } }

// ---------- lugar ----------
// Klistro 29/12 ("cenário horrível"): sai a casaDentro vazia, entra a cozinha mobiliada da casaSuburbio (paredes, janela, bancadas, geladeira, estante)
const K72 = await cozinhaSub({ sem: /seating_indoor_02_56|f_flowerbed/ }), KC = K72.C, P = (x, z) => K72.P(x, z);
// a mesa é da ação: saem os enfeites que ficavam em cima dela
for (const [u, g] of Object.entries(K72.ITENS)) if (['d_pao', 'd_copo', 'd_jogo', 'd_remedio', 'd_revista', 'd_giz', 'd_bola', 'd_jornal'].includes(u)) g.visible = false;
for (const g of Object.values(K72.ITENS)) if (/pineapple|potato|producebox|magazine|canclosedcorn/i.test(String(g?.userData.item))) g.visible = false;
const Y = K72.T_MESA;
const ITENS = {};
const peca = (uid, me, x, y, z, ry = 0) => { if (!me) return null; const g = new THREE.Group(); g.add(me); g.rotation.y = ry; KC.G.add(g); KC.G.updateMatrixWorld(true); g.position.copy(KC.G.worldToLocal(P(x, z))); g.updateMatrixWorld(true);
  g.position.y += y - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = uid; me.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); umaLuz(g); g.visible = false; ITENS[uid] = g; return g; };
const malha = (n, t) => { try { return PZ.itemModel(n, t); } catch (e) { try { return PZ.propMesh(n, t); } catch (e2) { console.warn('EP72 sem malha', n); return null; } } };
const tam = (me, alvo) => { if (!me) return me; const s = new THREE.Box3().setFromObject(me, true).getSize(new THREE.Vector3()); me.scale.multiplyScalar(alvo / Math.max(s.x, s.y, s.z)); return me; };
// a bolsa na mesa é a MESMA malha da mão (revisores: verde na mesa e azul na mão pareciam 2 itens), deitada: o menor lado fica em y
const BOLSA = 'roupa_bag_duffelbag_rhand';
const deitada = () => { const me = PZ.propMesh(BOLSA); if (PZ.desvira) me.geometry = PZ.desvira(me.geometry); me.geometry.computeBoundingBox();
  const v = me.geometry.boundingBox.getSize(new THREE.Vector3()), k = [v.x, v.y, v.z].indexOf(Math.min(v.x, v.y, v.z)), g = new THREE.Group(); me.position.set(0, 0, 0); me.rotation.set(k === 2 ? -Math.PI / 2 : 0, 0, k === 0 ? Math.PI / 2 : 0); g.add(me);
  return tam(g, tamanho(BOLSA) * TAM_K); };
peca('mochila', tam(PZ.propMesh('bag_alice', 'alicepack_green'), .5), 8.2, Y, 20.05, Math.PI * .1);
peca('duffel', deitada(), 8.3, Y, 19.62, -.5);
[[7.45, 19.55], [7.65, 19.5], [7.5, 20.1], [7.75, 20.12]].forEach(([x, z], i) => peca('lata' + i, tam(malha('canclosedcorn'), .11), x, Y, z, i));
const CHAO72 = [];
// posição de partida de cada peça (centro no mundo): quem se mexe volta para ela no começo de cada quadro
KC.G.updateMatrixWorld(true);
for (const g of Object.values(ITENS)) { const c = new THREE.Box3().setFromObject(g, true).getCenter(new THREE.Vector3()); g.userData.base = { c, p: g.position.clone(), s: g.scale.clone(), off: c.clone().sub(g.getWorldPosition(new THREE.Vector3())) }; }
const repoe = () => { for (const g of Object.values(ITENS)) { const B = g.userData.base; if (B) { g.position.copy(B.p); g.scale.copy(B.s); } } };
const poeEm = (g, w) => { g.parent.updateMatrixWorld(true); g.position.copy(g.parent.worldToLocal(w.clone().sub(g.userData.base.off))); };
const osso = n => { S.g.updateMatrixWorld(true); return S.pz.bones[n].getWorldPosition(new THREE.Vector3()); };
const caminho = (lf, pts) => { if (lf <= pts[0][0]) return pts[0][1](); for (let i = 1; i < pts.length; i++) if (lf <= pts[i][0]) return pts[i - 1][1]().lerp(pts[i][1](), sm((lf - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]))); return pts[pts.length - 1][1](); };
const mao = (n, f = .16) => () => osso('Bip01_' + n).add(new THREE.Vector3(f, 0, 0)), aFrente = () => osso('Bip01_Spine1').add(new THREE.Vector3(Math.sin(S.g.rotation.y) * .45, .05, Math.cos(S.g.rotation.y) * .45)), noTampo = g => () => g.userData.base.c.clone();
// ENFIA (P39): a bolsa sai da mão, vai até a boca da mochila, afunda nela; a mochila estufa e treme. A mão solta em qa (larga no mesmo quadro)
const enfia = (lf, qa) => { const d = ITENS.duffel, m = ITENS.mochila, boca = () => { const b = m.userData.base.c.clone(); b.y += .24; return b; };
  if (lf >= qa && lf < qa + 16) { d.visible = true; const u = sm((lf - qa - 9) / 7); poeEm(d, caminho(lf, [[qa, mao('R_Hand')], [qa + 9, boca], [qa + 16, () => boca().setY(boca().y - .3)]])); d.scale.copy(d.userData.base.s).multiplyScalar(1 - .5 * u); }
  else if (lf >= qa + 16) d.visible = false;
  const k = sm((lf - qa - 8) / 8), t = lf - qa - 12; gordura(k * (1 + (t > 0 ? .5 * Math.exp(-t / 6) * Math.sin(t * 1.3) : 0))); };
const mostra = (...l) => { repoe(); const on = new Set([...l.flat(), ...CHAO72]); for (const [k, g] of Object.entries(ITENS)) g.visible = on.has(k); };
const LATAS = ['lata0', 'lata1', 'lata2', 'lata3'];
const gordura = k => { const g = ITENS.mochila; if (g) g.scale.set(1 + .22 * k, 1 + .12 * k, 1 + .22 * k); };

// ---------- mochila nas costas (malha com pele do jogo) ----------
const COSTAS = PZ.vestir(S, 'alice', 'M_alicepack', 'alicepack_green');
if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
let NAS = false; const costas = v => { NAS = v; COSTAS.visible = v; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; };

umaLuz(KC.G); sombras(KC.G); umaLuz(S.g); semSombraSol(S.g);   // interior: o corpo não faz sombra de sol
mundoDoJogo(KC.G, K72.CENA.objetos, K72.catalogo); cenario(KC.G); luz({ estacao: 'verão', sol: .7, ganho: 1.3 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// ---------- ajudas ----------
const CAM = Math.PI / 4;
// alturas fixas por classe (D3: o mesmo plano no máximo 2×; G2: cada corte muda ≥ 25%)
const PERTO = 5.9, MEIO = 8.2;
let LF = 0, LEN = 1, IDA = 1;   // movimento lento em toda tomada (vídeo parado = reprovado, Klistro 29/12)
const PL = [   // [1ª tomada, última, altura no começo, no fim, alvo]
  [0, 0, 4.7, 4.7, 'F'], [1, 3, 8.8, 8.6, 'M'], [4, 6, 6.4, 6.5, 'M'], [7, 8, 8.8, 8.6, 'M'], [9, 11, 6.4, 6.6, 'L'], [12, 13, 8.8, 8.6, 'N']];
let TI = 0;
const camera = c => { const T = window.EP.T, END = window.EP.END, [a, b, h0, h1, al] = PL.find(q => TI >= q[0] && TI <= q[1]);
  const t = T[TI] + LF / 30, t0 = T[a], t1 = b + 1 < T.length ? T[b + 1] : END, u = clamp((t - t0) / (t1 - t0));
  const alvo = { F: FOCO0, M: ALTO, L: LESTE, N: NORTE }[al]; const bp = osso('Bip01_Spine1'); let h = lerp(h0, h1, u), p = al === 'L' ? alvo.clone().lerp(new THREE.Vector3(bp.x, 0, bp.z), .3) : alvo;
  if (TI === 0) h = LF < 45 ? lerp(5.8, 4.9, sm(LF / 40)) : lerp(4.9, 6.4, sm((LF - 45) / 30));   // gancho: abre entre 1,5 e 2,5 s
  if (TI === 13) { const v = sm((LF - LEN + 50) / 44); h = lerp(h, 5.8, v); p = alvo.clone().lerp(FOCO0, v); }   // fecho volta ao 1º quadro (loop)
  camOn(c, p.x, p.z, h, .515, 1); };
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
// RETENÇÃO (Klistro, 29/12): a câmera chega perto na virada e volta antes do corte (o plano muda sem cortar)
const chega = (lf, len, q, h, k = .25, dura = 70) => h * (1 - k * sm((lf - q) / 22) * (1 - sm((lf - Math.max(q + 34, Math.min(q + dura, len - 26))) / 22)));
const PARADO = [0, 's_idle', { loop: true }];
const IDLE = (q, mis = 18) => [q, 's_idle', { loop: true, mis }];
firme({ s_lootmid: 4, s_emoteshrug: 2, s_thumbsup: 2 }, { s_lootmid: .4 }, []);
const seq = (lf, f, p, r, segs) => seqKit(lf, f, p, r, segs.filter((x, i) => !(x[1] === 's_idle' && segs[i + 1] && segs[i + 1][0] <= x[0] + 10)), { novo: true, semGesto: true, semGiro: true, ancora: true });
const na = (k, w) => palavra(k, w);
const ang = (a, b, u) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * u;
const rumoDe = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

// ele fica na ponta leste da mesa (nada entre ele e a câmera), de frente para os itens (perfil/3-4)
const MESA = P(9.35, 19.55), ALTO = P(9.3, 19.5), FOCO0 = P(9.0, 19.7), DE = -.15;
const FORA = P(9.8, 19.1), A = P(10.2, 18.85), B = P(10.05, 19.85);
const LESTE = P(9.7, 19.2), NORTE = P(9.3, 19.4);
// sai da mesa e volta (a tomada começa e termina no mesmo lugar e rumo: corte sem salto); passo do clipe, giro suave
const vaiVolta = (lf, f, t0, dur, t1, segsAntes, vel = .7) => { const andar = 's_walk';
  const u = lf < t1 ? clamp((lf - t0) / dur) : 1 - clamp((lf - t1) / dur), p = MESA.clone().lerp(FORA, u);
  let r = ang(DE, rumoDe(MESA, FORA), sm((lf - t0 + 6) / 14));
  r = ang(r, rumoDe(FORA, MESA), sm((lf - t1 + 10) / 16));
  r = ang(r, DE, sm((lf - t1 - dur + 4) / 16));
  seq(lf, f, p, r, [...segsAntes, [t0, 's_walk', { loop: true, vel, mis: 14 }], IDLE(t0 + dur, 24), [t1, 's_walk', { loop: true, vel, mis: 14 }], IDLE(t1 + dur, 14)]); };
// anda de a até b (tomadas sem volta)
const anda = (lf, f, a, b, dur, fim, clip = 's_walk', vel = .85) => { const u = clamp(lf / dur), p = a.clone().lerp(b, u);
  seq(lf, f, p, ang(rumoDe(a, b), fim, sm((lf - dur) / 18)), [[0, clip, { loop: true, vel }], IDLE(dur, 16)]); return p; };

const TOMADAS = [
  // T0 gancho: a bolsa na mão vai para dentro da mochila, que estufa e treme; nega
  (lf, f, len, c) => { hora(10.0, 10.04); const qa = Math.max(20, na(0, 'engoliu') - 10); costas(false);
    mostra('mochila', LATAS);
    seq(lf, f, MESA, DE, [[-10, 's_lootmid', { vel: 1, mis: 6 }], [Math.min(len - 90, na(0, 'você') - 6), 's_emoteno', { vel: 1.1, mis: 16 }], IDLE(len - 30)]);
    maos({ R: BOLSA }, [{ q: qa, mao: 'R', larga: BOLSA }]);
    enfia(lf, qa);
    som('PZ_PutInBag', { q: qa + 6, causa: 'S', motivo: 'a bolsa sendo empurrada na mochila', db: -12 });
    const u = sm((lf - 45) / 26) * (1 - sm((lf - len + 34) / 26));
    camera(c); },
  // T1: mochila nas costas, abre a bolsa na mesa
  (lf, f, len, c) => { hora(10.06, 10.1); costas(true); mostra('duffel', LATAS); gordura(0);
    seq(lf, f, MESA, DE, [PARADO, [14, 's_lootmid', { vel: .9, mis: 22 }], IDLE(70, 26), [len - 90, 's_lootmid', { vel: .9, mis: 16 }], IDLE(len - 34)]);
    maos({});
    som('PZ_OpenBag', { q: 24, causa: 'S', motivo: 'a bolsa sendo aberta', db: -16 });
    camera(c); },
  // T2: o limite de peso: dá a volta pela cozinha com a mochila e volta à mesa
  (lf, f, len, c) => { hora(10.12, 10.16); costas(true); mostra('duffel', LATAS);
    const t0 = 46; vaiVolta(lf, f, t0, 28, t0 + 34, [PARADO, [14, 's_lootmid', { vel: 1, mis: 14 }], IDLE(42, 14)]);
    maos({});
    camera(c); },
  // T3: a bolsa cheia
  (lf, f, len, c) => { hora(10.18, 10.22); costas(true); mostra('duffel', LATAS);
    seq(lf, f, MESA, DE, [[-28, 's_idle', { loop: true }], [Math.max(10, na(3, 'dezoito') - 20), 's_lootmid', { vel: 1, mis: 16 }], IDLE(len - 44)]);
    const q = Math.max(30, na(3, 'dezoito') - 6); if (lf >= q && lf < q + 45) ITENS.lata0.visible = false;
    maos({}, [{ q, mao: 'R', pega: 'canclosedcorn' }, { q: q + 45, mao: 'R', larga: 'canclosedcorn' }]);
    som('PZ_OpenBag', { q: 12, causa: 'S', motivo: 'a bolsa sendo aberta', db: -18 });
    camera(c); },
  // T4: pega a bolsa pela alça, anda com ela e volta
  (lf, f, len, c) => { hora(10.24, 10.28); const q = 20; costas(true); mostra(lf < q ? ['duffel'] : [], LATAS);
    vaiVolta(lf, f, q + 16, 28, len - 48, [PARADO, [12, 's_lootmid', { vel: 1.3, mis: 10 }], IDLE(q + 14, 10)]);
    maos({}, [{ q, mao: 'R', pega: BOLSA }]);
    camera(c); },
  // T5: põe a bolsa no tampo, tira a mochila e põe ao lado
  (lf, f, len, c) => { hora(10.3, 10.34); const q1 = 22, q2 = Math.max(q1 + 30, na(5, 'dentro')), q3 = Math.min(len - 12, q2 + 20);
    costas(lf < q2); mostra(lf >= q1 ? ['duffel'] : [], lf >= q2 ? ['mochila'] : [], LATAS); gordura(0);
    seq(lf, f, MESA, DE, [PARADO, [12, 's_lootmid', { vel: 1, mis: 12 }], [q2 - 14, 's_lootmid', { vel: 1, mis: 14 }], IDLE(Math.min(len - 22, q3 + 14), 14)]);
    maos({ R: BOLSA }, [{ q: q1, mao: 'R', larga: BOLSA }]);
    if (lf >= q2 && lf < q3) poeEm(ITENS.mochila, caminho(lf, [[q2, aFrente], [q2 + 8, mao('R_Hand', .3)], [q3, noTampo(ITENS.mochila)]]));
    som('PZ_OpenBag', { q: q3, causa: 'S', motivo: 'a mochila sendo aberta na mesa', db: -16 });
    camera(c); },
  // T6: enfia a bolsa na mochila, que estufa; nega
  (lf, f, len, c) => { hora(10.36, 10.4); const q1 = 20, q2 = Math.max(q1 + 40, na(6, 'dezenove') - 10), qn = Math.min(len - 60, na(6, 'não aumenta') - 6); costas(false);
    mostra('mochila', lf < q1 ? ['duffel'] : [], LATAS);
    seq(lf, f, MESA, DE - .4 * sm(lf / 20) * (1 - sm((lf - len + 30) / 22)), [PARADO, [12, 's_lootmid', { vel: 1, mis: 12 }], IDLE(q1 + 14, 14), [q2 - 8, 's_lootmid', { vel: .9, mis: 10 }], [q2 + 22, 's_emotewipebrow', { vel: 1.1, mis: 16 }], [qn, 's_emoteno', { vel: 1.1, mis: 16 }], IDLE(len - 30)]);
    maos({}, [{ q: q1, mao: 'R', pega: BOLSA }, { q: q2, mao: 'R', larga: BOLSA }]);
    enfia(lf, q2); if (lf < q1) { ITENS.duffel.visible = true; repoe(); }
    som('PZ_PutInBag', { q: q2 + 6, causa: 'S', motivo: 'a bolsa entrando na mochila', db: -12 });
    camera(c); },
  // T7: convite
  (lf, f, len, c) => { hora(10.42, 10.46); costas(false); mostra('mochila', LATAS); gordura(1);
    const g = Math.max(8, na(7, 'Segue') + 4);
    seq(lf, f, MESA, ang(DE, CAM, sm(lf / 22) * (1 - sm((lf - len + 30) / 22))), [PARADO, [g, 's_emotewavehi', { vel: 1.1, mis: 16 }], IDLE(g + 62)]);
    maos({});
    camera(c); },
  // T8: tira a bolsa de dentro, veste a mochila e segura a bolsa
  (lf, f, len, c) => { hora(10.48, 10.52); const q1 = 22, q1b = q1 + 26, q2 = Math.max(q1b + 24, na(8, 'mochila')), q3 = Math.min(len - 20, Math.max(q2 + 34, na(8, 'segure')));
    costas(lf >= q2 + 10); mostra(lf < q2 + 10 ? ['mochila'] : [], lf >= q1b && lf < q3 ? ['duffel'] : [], LATAS); gordura(1 - sm((lf - q1 + 4) / 10));
    seq(lf, f, MESA, DE, [PARADO, [12, 's_lootmid', { vel: 1, mis: 12 }], [q2 - 20, 's_lootmid', { vel: 1, mis: 14 }], [q3 - 20, 's_lootmid', { vel: 1.6, mis: 12 }], IDLE(Math.min(len - 10, q3 + 16), 16)]);
    maos({}, [{ q: q1, mao: 'R', pega: BOLSA }, { q: q1b, mao: 'R', larga: BOLSA }, { q: q3, mao: 'R', pega: BOLSA }]);
    if (lf >= q2 - 6 && lf < q2 + 10) poeEm(ITENS.mochila, caminho(lf, [[q2 - 6, noTampo(ITENS.mochila)], [q2 + 1, mao('R_Hand', .3)], [q2 + 10, aFrente]]));
    som('PZ_OpenBag', { q: q1, causa: 'S', motivo: 'a alça da mochila', db: -16 });
    camera(c); },
  // T9: sai da mesa com a bolsa na mão
  (lf, f, len, c) => { hora(10.54, 10.58); costas(true); mostra();
    seq(lf, f, MESA.clone().lerp(A, clamp((lf - 8) / 40)), ang(ang(DE, rumoDe(MESA, A), sm(lf / 16)), CAM, sm((lf - 46) / 18)), [PARADO, [8, 's_walk', { loop: true, vel: .9, mis: 12 }], IDLE(48, 18)]);
    maos({ R: BOLSA });
    camera(c); },
  // T10: o peso no ombro
  (lf, f, len, c) => { hora(10.6, 10.64); costas(true); mostra();
    const g = Math.max(12, na(10, 'peso') - 8);
    seq(lf, f, A, CAM, [PARADO, [g, 's_emoteno', { vel: 1, mis: 16 }], [g + 52, 's_emotewipebrow', { vel: 1.2, mis: 16 }], IDLE(g + 108), [len - 70, 's_emoteshrug', { vel: 1.3, mis: 14 }], IDLE(len - 14, 12)]);
    maos({ R: BOLSA });
    camera(c); },
  // T11: atravessa devagar com a bolsa
  (lf, f, len, c) => { hora(10.66, 10.7); costas(true); mostra();
    const u = clamp((lf - 8) / (len - 16)), p = A.clone().lerp(B, u);
    seq(lf, f, p, ang(ang(CAM, rumoDe(A, B), sm(lf / 16)), CAM, sm((lf - len + 30) / 20)), [[-14, 's_idle', { loop: true }], [8, 's_walk', { loop: true, vel: .65, mis: 36 }], IDLE(len - 8, 16)]);
    maos({ R: BOLSA });
    camera(c); },
  // T12: resumo
  (lf, f, len, c) => { hora(10.72, 10.76); costas(true); mostra();
    seq(lf, f, B, CAM, [PARADO, [14, 's_emoteyes', { vel: 1, mis: 16 }], IDLE(60), [66, 's_emotewavehi', { vel: 1.1, mis: 16 }], IDLE(len - 14)]);
    maos({ R: BOLSA });
    camera(c); },
  // T13: volta à mesa, tira a mochila e termina na pose e no quadro do gancho (loop)
  (lf, f, len, c) => { hora(10.78, 10.82); const t = 34, q = t + 10; costas(lf < q); mostra(lf >= q ? ['mochila'] : [], LATAS); gordura(0);
    const u = clamp((lf - 8) / (t - 8)), p = B.clone().lerp(MESA, u);
    seq(lf, f, p, ang(ang(CAM, rumoDe(B, MESA), sm(lf / 14)), DE, sm((lf - t + 6) / 16)), [[-14, 's_idle', { loop: true }], [8, 's_walk', { loop: true, vel: .85, mis: 24 }], IDLE(t, 14), [t + 4, 's_lootmid', { vel: 1.2, mis: 12 }], IDLE(Math.min(len - 14, t + 30), 14)]);
    maos({ R: BOLSA });
    if (lf >= q && lf < q + 18) poeEm(ITENS.mochila, caminho(lf, [[q, aFrente], [q + 8, mao('L_Hand', .3)], [q + 18, noTampo(ITENS.mochila)]]));
    som('PZ_OpenBag', { q, causa: 'S', motivo: 'a mochila indo para a mesa', db: -16 });
    camera(c); },
];
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { cabeca([{ de: -99, ate: 9999, cima: 13 }], lf); LF = lf; LEN = len; TI = i; fn(lf, f, len, c); costas(NAS); }), {
  semEnquadra: true, semBalanco: true, antes: f => { K72.MAPA.atualizar?.(f); clima('', 0); mostra(); costas(false); gordura(0); } });
window.__E72 = { THREE, S, scene, PZ, KC, P, ITENS, K72 };
