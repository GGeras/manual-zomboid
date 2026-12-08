// EP 40 — Ferraria (B42.22) — RASCUNHO v2 (08/12, revisão do Bruno): cenas de roteiros/ep40-ferraria.md. Lugar fixo oficinaMetal() (ferraria primitiva de muro de pedra no mato).
// v2: o ferreiro ANDA entre as estações (andar do jogo, 1,45×, sem patinar) em vez de aparecer no lugar; fica ao lado da bigorna (nunca dentro da forja).
// Elementos do jogo: forjas e poço de carvão (sprites crafted_01_*/02_*), bigorna no toco, malhas de ferro/carvão/pinças (add_worlditems) e o clipe Bob_IdleSmithingHammer.
// 0 pinça errada · 1 carvão · 2 três forjas · 3 construir · 4 sucata→pedaço · 5 barra · 6 quarto de barra · 7 só nisso · 8 pinça · 9 chapa · 10 livros · 11 traço · 12 CTA
import { THREE, PZ, pose, S, Z, light, puff, flashAt, prop, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { oficinaMetal, PISO, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

// ---------- oficina de metal (lugar fixo, cenarios.js): muro de pedra, três forjas, bigorna no toco, poço de carvão no terreiro ----------
const OF = oficinaMetal(-150, 20), C = OF.C, W = (i, j) => C.at(i, j), EO = OF.E;
S.g.traverse(o => { o.renderOrder = 2; });
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };
const p01 = (lf, len) => lf / Math.max(len, 1), pop = (lf, ini, dur = 8) => clamp((lf - ini) / dur);
const A = (lf, len, i, frag, d = 9) => easeOut(pop(lf, len * fr(i, frag), d));   // 0→1 a partir da palavra da voz
const na = (lf, len, i, frag) => lf >= len * fr(i, frag);
const AI = EO.bigorna.i, AJ = EO.bigorna.j, ANV = OF.ANV, TOPO = ANV.userData.h + .005, TM = OF.MF[0].userData.h * .93, TT = OF.MT[0].userData.h * .93, TL = OF.ML[0].userData.h * .93;   // topo da bigorna e das mesas

// ---------- malhas do jogo (add_worlditems): ferro, carvão, pinças, pedras e ferramentas, carregadas antes do 1º quadro ----------
const MESH = {};   // nome → Group pronto (escala do personagem)
const ITENS = ['ironscrap', 'ironchunk', 'ironbarstockquarter', 'charcoal_ground', 'log', 'tongs', 'tongs_twine', 'stoneblock', 'stone', 'metalsheetsmall', 'steelchunk', 'bookfancyclosed'];
const MAO = { tongs: null, twig: null }; let BOOKM = null;
const esc = { ironscrap: 3.2, ironchunk: 3, ironbarstockquarter: 2.4, charcoal_ground: 2, log: .45, tongs: .6, tongs_twine: .6, stoneanvil: 1.2, stoneblock: 1.6, stone: 1.6, metalsheetsmall: 1.35, steelchunk: 3, blacksmithanvil: 1.2, bookfancyclosed: 1 };
const modelo = (n, i, y, j, ry = 0) => { if (!MESH[n]) { const g = new THREE.Group(); g.visible = false; g.userData.n = n; C.G.add(g); MESH[n] = g; }
  const g = MESH[n]; if (!g.userData.ok) return g; g.position.set(i, y, j); g.rotation.y = ry; return g; };
window.__TILES.push((async () => { try { const IDX = (await import('./assets/pz/itens/_index.js')).default, cats = [...new Set(ITENS.map(n => IDX[n] && IDX[n].cat).filter(Boolean))];
  for (const c of cats) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  { const it = PZ.itemModel('w_bookhand', 'bookred', 1.94 * 1.0), q = new THREE.Group(); const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; q.add(it); BOOKM = q; }
  ITENS.forEach(n => { if (!PZ.hasMesh(n)) { console.warn('ep40: sem malha', n); return; } const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94 * (esc[n] || 1)), g = MESH[n] || (() => { const q = new THREE.Group(); q.visible = false; C.G.add(q); return q; })();
    const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; g.add(it); g.userData.ok = true; MESH[n] = g; });
  DECOR.forEach(([n, i, y, j, ry], k) => { const src = n === 'book' ? BOOKM : MESH[n]; if (!src) return; const g = src.clone(true); g.visible = true; g.position.set(i, YM[y] + (k === 10 ? .045 : 0), j); g.rotation.y = ry; g.scale.setScalar(n === 'charcoal_ground' ? .55 : n === 'tongs' ? .9 : n === 'bookfancyclosed' ? 2.2 : 1.5);   /* na mesa, um pouco maior que no chão: lê no vídeo */ C.G.add(g); });
  // pinças na mão como no jogo (models_items.txt: Tongs scale 0.4, attachment Bip01_Prop2 offset/rotate/scale 0.805; Tongs_Twine scale 0.1)
  const naMao = (nome, esc) => { const me = PZ.propMesh(nome, (PZ.MODELS.mesh[nome] || {}).tex || nome), d = Math.PI / 180;
    me.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(-.014, .0785, .002), new THREE.Quaternion().setFromEuler(new THREE.Euler(-2.1057 * d, 78.4997 * d, 89.1354 * d, 'XYZ')), new THREE.Vector3(esc, esc, esc)));
    me.material.side = THREE.DoubleSide; const g = new THREE.Group(); g.add(me); g.visible = false; PZ.attach(S, 'Bip01_Prop2', g); return g; };
  if (PZ.hasMesh('tongs')) MAO.tongs = naMao('tongs', .4 * .805);
  if (PZ.hasMesh('tongs_twine')) MAO.twig = naMao('tongs_twine', .1 * .805);
  } catch (e) { console.warn('ep40 malhas:', e); } })());
const BOOK = new THREE.Group();
{ const me = PZ.propMesh('w_bookhand', 'bookred'); me.material.side = THREE.DoubleSide;   // livro na mão (models_items.txt: Book, attachment Bip01_Prop2)
  me.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1))); BOOK.add(me); }
PZ.attach(S, 'Bip01_Prop2', BOOK); BOOK.visible = false;
// objetos de cena (fixos nas mesas): clones das malhas carregadas
const MFi = EO.mesaFerro.i, MFj = EO.mesaFerro.j, MTi = EO.mesaTrabalho.i, MTj = EO.mesaTrabalho.j, MLi = EO.mesaLivros.i, MLj = EO.mesaLivros.j;   // mesas: 2 ladrilhos (i, i+1)
const DECOR = [['ironscrap', MFi - .1, 'TM', MFj - .05, .3], ['ironchunk', MFi + .45, 'TM', MFj + .12, 1], ['ironchunk', MFi + .7, 'TM', MFj - .1, 2], ['charcoal_ground', MFi + 1.1, 'TM', MFj + .08, 0], ['charcoal_ground', MFi + 1.3, 'TM', MFj - .1, 1],
  ['ironbarstockquarter', MTi - .1, 'TT', MTj - .05, .4], ['ironbarstockquarter', MTi + .2, 'TT', MTj + .12, 1.2], ['tongs', MTi + .8, 'TT', MTj, 1.8], ['steelchunk', MTi + 1.25, 'TT', MTj + .05, 0],
  ['bookfancyclosed', MLi + .05, 'TL', MLj - .02, .3], ['bookfancyclosed', MLi + .05, 'TL', MLj - .02, .5], ['bookfancyclosed', MLi + .9, 'TL', MLj + .05, 2.6]];
const YM = { TM, TT, TL };
const MART = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); MART.visible = false;
const mostra = (n, i, y, j, ry = 0, k = 1) => { const g = modelo(n, i, y, j, ry); g.visible = k > 0 && !!g.userData.ok; g.scale.setScalar(Math.max(k, .001)); return g; };
const esconde = () => { Object.values(MESH).forEach(g => { g.visible = false; }); };

// ---------- personagem ----------
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false;
  MART.visible = !!o.martelo; BOOK.visible = !!o.book; if (MAO.tongs) MAO.tongs.visible = o.mao === 'ferreiro'; if (MAO.twig) MAO.twig.visible = o.mao === 'madeira'; PZ.apoiar(S, 0); };
const lado = (st, d = 1.0, dx = 0) => { const x = st.x + dx, z = st.z - d; return { x, z, ry: face(x, z, st.x, st.z) }; };   // do lado −j da estação, virado para ela (três quartos para a câmera)
const SY = .64;
// andar entre estações: andar do jogo (s_walk) tocado a 1,45× e o corpo andando na mesma velocidade (não patina, não parece bugado)
const KA = 1.45, VA = VEL.s_walk * KA, TURN = 7;
const giro = (a, b, k) => a + ((((b - a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI) * k;
// anda(lf, pts, t0, ryFim): parte de pts[0] no quadro t0 e segue a rota; na chegada vira para ryFim em TURN quadros. Devolve { x, z, ry, andando, t (quadros desde a chegada) }
const anda = (lf, pts, t0 = 0, ryFim) => { let L = 0; for (let i = 0; i + 1 < pts.length; i++) L += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  const dur = L / VA * 30, a = lf - t0; if (pts.length < 2 || L < .01) return { x: pts[0][0], z: pts[0][1], ry: ryFim ?? 0, andando: false, t: a };
  if (a < 0) { const p = rota(pts, 0, VA); return { x: p.x, z: p.z, ry: p.ry, andando: false, t: a }; }
  const p = rota(pts, a / 30, VA); if (a < dur) return { x: p.x, z: p.z, ry: p.ry, andando: true, t: a - dur };
  return { x: p.x, z: p.z, ry: ryFim === undefined ? p.ry : giro(p.ry, ryFim, clamp((a - dur) / TURN)), andando: false, t: a - dur }; };
// vai(lf, pts, t0, ryFim, nome, o): anda e, ao chegar, faz o clipe da estação (o.lf = quadro do clipe; padrão: quadros desde a chegada)
const vai = (lf, pts, t0, ryFim, nome, o = {}) => { const p = anda(lf, pts, t0, ryFim);
  if (p.andando) clip('s_walk', lf * KA, { x: p.x, z: p.z, ry: p.ry, mao: o.mao, book: false, martelo: false });
  else clip(nome, o.lf ?? Math.max(0, p.t), Object.assign({}, o, { x: p.x, z: p.z, ry: p.ry })); return p; };
const limpa = () => { clima('', 0); clarao(0); esconde(); };
const fora = () => { limpa(); light('day'); tileLuz(new THREE.Color(1.18, 1.18, 1.18)); C.show(); };   // v2: o muro de pedra é mais escuro que o tijolo; um pouco mais de luz (regra 4.5)
const brasa = (x, z, lf, k = 1) => { flashAt(x, .55, z, '#ff9a3c', (1.3 + Math.sin(lf * .5) * .35) * k, 3.2); puff(x, .5, z, lf % 20, { n: 3, seed: 5, life: 20, size: .07, rise: .5, color: '#ff8a2a', op: .65 }); };
const faisca = (x, y, z, lf, ini) => { const a = lf - ini; if (a >= 0 && a < 9) { flashAt(x, y, z, '#ffd9a0', 2.2 - a * .22, 2.6); puff(x, y, z, a, { n: 6, seed: 11 + ini, life: 9, size: .05, rise: .35, color: '#ffc060', op: .9 }); } };
const cam = (c, st, z0, z1, lf, len, dz = 0, dx = 0) => camOn(c, st.x + dx, st.z + dz, lerp(z0, z1, easeOut(p01(lf, len))), SY);

const PI = EO.poco.i, PJ = EO.poco.j, E = { poco: W(PI + .5, PJ + .5), f1: W(EO.f1.i, EO.f1.j), f2: W(EO.f2.i, EO.f2.j), f3: W(EO.f3.i, EO.f3.j), anv: W(AI, AJ), mesa: W(MLi + .5, MLj) };
// lugares do ferreiro (x, z do mundo): SM = à esquerda da bigorna, de frente para ela (nunca atrás, dentro da forja); LIV = ponta oeste da mesa dos livros;
// S0/S1/S2 = diante de cada forja (cena 2); ENTRA = de onde ele chega do carvão; B1/B2 = onde ele monta a forja primitiva/simples; POC = junto do poço de carvão
const xy = (i, j) => { const w = W(i, j); return [w.x, w.z]; };
const SM = xy(AI - .62, AJ + .25), RY_SM = face(SM[0], SM[1], E.anv.x, E.anv.z), LIV = xy(MLi - 1.0, MLj + .2), RY_LIV = face(LIV[0], LIV[1], E.mesa.x, E.mesa.z);
const S0 = xy(EO.f1.i + 1.3, 2.35), S1 = xy(EO.f2.i + 1.3, 2.35), S2 = xy(EO.f3.i - 1.9, 2.45), B1 = xy(EO.f1.i + 1.4, 2.15), B2 = xy(EO.f2.i + 1.4, 2.15), BF = xy(EO.fornalha.i + .3, 2.45), POC = xy(PI, PJ - 1.8), TRILHA = xy(PI + 1.9, PJ - 1.3), ENTRA = xy(AI - 1.9, 2.6);
const vista = (c, x, z, h0, h1, lf, len) => camOn(c, x, z, lerp(h0, h1, easeOut(p01(lf, len))), SY);   // câmera aberta: mostra o cenário, o personagem é parte dele

// martela na bigorna (lado −j do toco), com martelo + pinça de ferreiro: golpes a cada ~18 quadros
const forja = (lf, golpe0 = 0, mao = 'ferreiro', de = null) => { const p = vai(lf, de ? [de, SM] : [SM], 0, RY_SM, 's_smith', { martelo: true, mao });
  if (!p.andando) faisca(E.anv.x, TOPO, E.anv.z, p.t, golpe0 + 8 + Math.floor((p.t - golpe0) / 18) * 18); };
const noSM = (lf, nome, o = {}) => clip(nome, lf, Object.assign({ x: SM[0], z: SM[1], ry: RY_SM }, o));
const brasaF = (lf, k = 1, ativa = 1) => { brasa(E.f1.x, E.f1.z + .2, lf, .5 * k * (ativa === 0 ? 1.6 : 1)); brasa(E.f2.x, E.f2.z + .2, lf, .5 * k * (ativa === 1 ? 1.6 : 1)); brasa(E.f3.x, E.f3.z + .2, lf, .5 * k * (ativa === 2 ? 1.6 : 1)); };

// ---------- cenas (câmera aberta: o cenário aparece inteiro; oficinaMetal em cenarios.js) ----------
const TOMADAS = [
  // 0 — pinça errada: plano geral da oficina; a pinça de madeira não pega a sucata na bigorna
  (lf, f, len, c) => { fora(); noSM(lf, 's_making', { mao: 'madeira' }); mostra('ironscrap', AI, TOPO, AJ, .5); brasaF(lf, .8, 1); vista(c, W(7, 4.2).x, W(7, 4.2).z, 13.5, 11.5, lf, len); },
  // 1 — carvão: terreiro separado, descendo a trilha; ele chega andando ao poço; dois troncos no poço rendem doze carvões
  (lf, f, len, c) => { fora(); tileLuz(new THREE.Color(1.2, 1.2, 1.2));   /* cascalho claro: luz menor que na grama */ const ry = face(POC[0], POC[1], E.poco.x, E.poco.z);
    vai(lf, [TRILHA, POC], 0, ry, na(lf, len, 1, 'rendem') ? 's_idle' : 's_lightfire');
    const t1 = A(lf, len, 1, 'Dois troncos'); mostra('log', PI - .55, 0.02, PJ + .55, .5, t1); mostra('log', PI - .35, 0.02, PJ + 1.05, .35, t1);   /* troncos no chão, na beira do poço (antes boiavam por cima) */
    const n = Math.round(12 * A(lf, len, 1, 'doze', 18)); for (let k = 0; k < 12; k++) mostra('charcoal_ground', PI + .2 + (k % 6) * .3, 0.05, PJ + 2.1 + Math.floor(k / 6) * .3 + (k % 2) * .06, k, k < n ? 1 : 0);
    if (t1 > .5) brasa(E.poco.x, E.poco.z, lf); vista(c, E.poco.x + .3, E.poco.z - .8, 10.5, 9.0, lf, len); },
  // 2 — três forjas: ele volta do carvão e anda junto da câmera: primitiva → simples → avançada, olhando para cada uma
  (lf, f, len, c) => { fora(); const a = A(lf, len, 2, 'simples', 14), b = A(lf, len, 2, 'avançada', 14), k = b > .5 ? 2 : a > .5 ? 1 : 0, x = E.f1.x + (E.f2.x - E.f1.x) * a + (E.f3.x - E.f2.x) * b;
    const ta = Math.round(len * fr(2, 'simples')), tb = Math.round(len * fr(2, 'avançada')), f0 = (P, F) => face(P[0], P[1], F.x, F.z + .2);
    if (lf < ta) vai(lf, [ENTRA, S0], 0, f0(S0, E.f1), 's_idle'); else if (lf < tb) vai(lf, [S0, S1], ta, f0(S1, E.f2), 's_idle'); else vai(lf, [S1, S2], tb, f0(S2, E.f3), 's_idle');
    brasaF(lf, 1, k); camOn(c, x, E.f2.z + 1.0, 11, SY); },
  // 3 — como construir: primitiva (pedras) → simples (blocos + bigorna) → FORNALHA SIMPLES (40 blocos, sem bigorna; o traço Alvenaria já ensina) — ele anda de uma à outra
  (lf, f, len, c) => { fora(); const t2 = Math.round(len * fr(3, 'A simples')), t3 = Math.round(len * fr(3, 'Já a fornalha')), fase = lf < t2 ? 0 : lf < t3 ? 1 : 2;
    const P1 = W(EO.f1.i + .1, EO.f1.j + 1.5), P2 = W(EO.f2.i + .1, EO.f2.j + 1.5), PF = W(EO.fornalha.i, EO.fornalha.j + .5), r1 = face(B1[0], B1[1], P1.x, P1.z), r2 = face(B2[0], B2[1], P2.x, P2.z), rF = face(BF[0], BF[1], PF.x, PF.z);
    const p = fase === 0 ? vai(lf, [S2, xy(EO.f2.i + .4, 2.25), B1], 0, r1, 's_makinglow') : fase === 1 ? vai(lf, [B1, B2], t2, r2, 's_makinglow')
      : vai(lf, [B2, xy(EO.f1.i + 1.6, 2.4), BF], t3, rF, na(lf, len, 3, 'Alvenaria') ? 's_idle' : 's_makinglow');
    if (fase === 0) for (let k = 0; k < 10; k++) mostra('stone', EO.f1.i - .3 + (k % 5) * .25, 0.05, EO.f1.j + 1.2 + Math.floor(k / 5) * .3, k, A(lf, len, 3, 'dez pedras', 18) > k / 10 ? 1 : 0);
    else if (fase === 1) for (let k = 0; k < 6; k++) mostra('stoneblock', EO.f2.i - .3 + (k % 3) * .35, 0.05, EO.f2.j + 1.2 + Math.floor(k / 3) * .35, k * .3, A(lf, len, 3, 'trinta', 14) > k / 6 ? 1 : 0);
    else for (let k = 0; k < 6; k++) mostra('stoneblock', EO.fornalha.i + .55 + (k % 3) * .33, 0.05, EO.fornalha.j + 1.15 + Math.floor(k / 3) * .33, k * .4, A(lf, len, 3, 'quarenta', 14) > k / 6 ? 1 : 0);
    brasaF(lf, .8, fase === 1 ? 1 : 0); const alvoZ = fase === 0 ? E.f1.z : fase === 1 ? E.f2.z : PF.z - .5;
    camOn(c, p.x - (fase === 2 ? .2 : 1.4), alvoZ + 1.0, lerp(11.5, 10.5, easeOut(p01(lf, len))), SY); },   // a câmera acompanha o ferreiro
  // 4 — sucata → pedaço na forja: ele sai da fornalha, vai até a bigorna e martela (martelo + pinça de ferreiro)
  (lf, f, len, c) => { fora(); const p = anda(lf, [xy(AI - 2.3, 2.5), xy(AI - 1.2, 2.5), SM], 0, RY_SM);   /* entra já no quadro (vem da fornalha, depois do corte) */
    if (p.andando) clip('s_walk', lf * KA, { x: p.x, z: p.z, ry: p.ry, mao: 'ferreiro' }); else forja(p.t, 0);
    const t = A(lf, len, 4, 'pedaço'); mostra('ironscrap', AI, TOPO, AJ, .5, t < .5 ? 1 : 0); mostra('ironchunk', AI, TOPO, AJ, .5, t >= .5 ? 1 : 0);
    brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z + .4, 11.2, 10, lf, len); },
  // 5 — quatro pedaços e quatro carvões fazem uma barra (a barra aparece no HUD: sem malha de Barra de Ferro no jogo)
  (lf, f, len, c) => { fora(); forja(lf, 4); const n = Math.round(4 * A(lf, len, 5, 'Quatro pedaços', 24)), fim = na(lf, len, 5, 'uma barra');
    for (let k = 0; k < 4; k++) mostra('ironchunk', AI - .12 + (k % 2) * .2, TOPO, AJ - .08 + Math.floor(k / 2) * .16, k, !fim && k < n ? 1 : 0);
    for (let k = 0; k < 4; k++) mostra('charcoal_ground', AI - .3 + k * .2, 0.03, AJ + .75, k, k < n ? 1 : 0); brasaF(lf, fim ? 1.3 : 1, 1); vista(c, E.anv.x, E.anv.z + .4, 11.2, 10, lf, len); },
  // 6 — quarto de barra: a pinça de madeira serve
  (lf, f, len, c) => { fora(); forja(lf, 0, 'madeira'); const fim = na(lf, len, 6, 'quarto'); mostra('ironchunk', AI, TOPO, AJ, 0, fim ? 0 : 1); mostra('ironbarstockquarter', AI, TOPO, AJ, .3, fim ? 1 : 0);
    brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z + .4, 11.2, 10, lf, len); },
  // 7 — só nisso: a pinça de madeira fica na mesa do ferro; a de ferreiro ele forja
  (lf, f, len, c) => { fora(); const forjando = na(lf, len, 7, 'A pinça de ferreiro'), t0 = Math.round(len * fr(7, 'A pinça de ferreiro'));
    if (forjando) forja(lf - t0, 0); else noSM(lf, 's_idle', { mao: 'madeira' });
    mostra('tongs_twine', MFi + .35, TM, MFj + .1, .6, forjando ? 1 : 0); mostra('ironbarstockquarter', AI, TOPO, AJ, .3, forjando ? 1 : 0);
    brasaF(lf, 1, 1); vista(c, E.anv.x + .6, E.anv.z + .5, 11.6, 10.4, lf, len); },
  // 8 — pinça de ferreiro pronta: ele a segura (Ferraria 1; no nível 3 o jogo ensina sozinho)
  (lf, f, len, c) => { fora(); noSM(lf, 's_idle', { mao: 'ferreiro' }); const antes = !na(lf, len, 8, 'No nível');
    mostra('ironbarstockquarter', AI - .08, TOPO, AJ - .05, .3, antes ? 1 : 0); mostra('ironbarstockquarter', AI + .08, TOPO, AJ + .08, 1.0, antes ? 1 : 0); brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z + .4, 10.8, 9.8, lf, len); },
  // 9 — chapa de aço: Ferraria 4; a chapa pequena é a base das armaduras
  (lf, f, len, c) => { fora(); forja(lf, 2); const depois = na(lf, len, 9, 'A chapa'); mostra('steelchunk', AI, TOPO, AJ, .4, depois ? 0 : 1); mostra('metalsheetsmall', AI, TOPO, AJ, .4, depois ? 1 : 0);
    brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z + .4, 11.2, 10, lf, len); },
  // 10 — livros: ele larga a bigorna, anda até a mesa dos livros e lê em pé (livro na mão)
  (lf, f, len, c) => { fora(); vai(lf, [SM, xy(AI - .6, AJ + 1.1), LIV], 0, RY_LIV, 's_read', { book: true }); brasaF(lf, .8, 1); vista(c, (LIV[0] + E.mesa.x) / 2 - .4, LIV[1] - 1.2, 11.8, 10.6, lf, len); },
  // 11 — traço Conhecimento em Ferraria: volta andando para a bigorna, pronto para forjar
  (lf, f, len, c) => { fora(); vai(lf, [LIV, xy(AI - .6, AJ + 1.1), SM], 0, RY_SM + .5, 's_idle', { mao: 'ferreiro' }); brasaF(lf, 1, 1); vista(c, E.anv.x - .2, E.anv.z + .2, 11.2, 10, lf, len); },
  // 12 — CTA: pinça e chapa na bigorna, ele virado para a câmera
  (lf, f, len, c) => { fora(); noSM(lf, 's_idle', { ry: RY_SM + .5, mao: 'ferreiro' }); mostra('metalsheetsmall', AI, TOPO, AJ, .4, 1); brasaF(lf, 1, 1); vista(c, E.anv.x - .2, E.anv.z + .2, 11.2, 10.2, lf, len); }
];
// transição: cada cena entra e sai de um escurecer curto — exceto a 0 (abertura) e a última na saída
const COM_FADE = TOMADAS.map((t, i) => (lf, f, len, c) => { t(lf, f, len, c); const a = i === 0 ? 0 : 1 - clamp(lf / 7), b = i === TOMADAS.length - 1 ? 0 : clamp((lf - (len - 6)) / 6); clarao(Math.max(a, b) * .85, '#050806'); });
window.EP.abertura = aberturaZumbi;
run(COM_FADE);
