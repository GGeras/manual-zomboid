// EP 40 — Ferraria (B42.22) — RASCUNHO v1 (08/12): cenas de roteiros/ep40-ferraria.md. Lugar fixo fazenda() (faixa ao lado do celeiro), pátio da forja.
// Elementos do jogo: forjas e poço de carvão (sprites crafted_01_*/02_*), bigorna no toco, malhas de ferro/carvão/pinças (add_worlditems) e o clipe Bob_IdleSmithingHammer.
// 0 pinça errada · 1 carvão · 2 três forjas · 3 construir · 4 sucata→pedaço · 5 barra · 6 quarto de barra · 7 só nisso · 8 pinça · 9 chapa · 10 livros · 11 traço · 12 CTA
import { THREE, PZ, pose, S, Z, light, puff, flashAt, prop, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { oficinaMetal, PISO, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

// ---------- oficina de metal (lugar fixo novo, cenarios.js): barracão de tijolo, três forjas, bigorna no toco, poço de carvão lá fora ----------
const OF = oficinaMetal(-150, 20), C = OF.C, W = (i, j) => C.at(i, j), EO = OF.E;
S.g.traverse(o => { o.renderOrder = 2; });
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };
const p01 = (lf, len) => lf / Math.max(len, 1), pop = (lf, ini, dur = 8) => clamp((lf - ini) / dur);
const A = (lf, len, i, frag, d = 9) => easeOut(pop(lf, len * fr(i, frag), d));   // 0→1 a partir da palavra da voz
const na = (lf, len, i, frag) => lf >= len * fr(i, frag);
const AI = EO.bigorna.i, AJ = EO.bigorna.j, ANV = OF.ANV, TOPO = ANV.userData.h * .95, TM = OF.MF[0].userData.h * .93, TT = OF.MT[0].userData.h * .93, TL = OF.ML[0].userData.h * .93;   // topo da bigorna e das mesas

// ---------- malhas do jogo (add_worlditems): ferro, carvão, pinças, pedras e ferramentas, carregadas antes do 1º quadro ----------
const MESH = {};   // nome → Group pronto (escala do personagem)
const ITENS = ['ironscrap', 'ironchunk', 'ironbarstockquarter', 'charcoal_ground', 'log', 'tongs', 'tongs_twine', 'stoneblock', 'stone', 'metalsheetsmall', 'steelchunk'];
const MAO = { tongs: null, twig: null }; let BOOKM = null;
const esc = { ironscrap: 3.2, ironchunk: 3, ironbarstockquarter: 2.4, charcoal_ground: 2, log: 1.3, tongs: .6, tongs_twine: .6, stoneanvil: 1.2, stoneblock: 1.6, stone: 1.6, metalsheetsmall: 2.4, steelchunk: 3, blacksmithanvil: 1.2 };
const modelo = (n, i, y, j, ry = 0) => { if (!MESH[n]) { const g = new THREE.Group(); g.visible = false; g.userData.n = n; C.G.add(g); MESH[n] = g; }
  const g = MESH[n]; if (!g.userData.ok) return g; g.position.set(i, y, j); g.rotation.y = ry; return g; };
window.__TILES.push((async () => { try { const IDX = (await import('./assets/pz/itens/_index.js')).default, cats = [...new Set(ITENS.map(n => IDX[n] && IDX[n].cat).filter(Boolean))];
  for (const c of cats) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  { const it = PZ.itemModel('w_bookhand', 'bookred', 1.94 * 1.0), q = new THREE.Group(); const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; q.add(it); BOOKM = q; }
  ITENS.forEach(n => { if (!PZ.hasMesh(n)) { console.warn('ep40: sem malha', n); return; } const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94 * (esc[n] || 1)), g = MESH[n] || (() => { const q = new THREE.Group(); q.visible = false; C.G.add(q); return q; })();
    const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; g.add(it); g.userData.ok = true; MESH[n] = g; });
  DECOR.forEach(([n, i, y, j, ry], k) => { const src = n === 'book' ? BOOKM : MESH[n]; if (!src) return; const g = src.clone(true); g.visible = true; g.position.set(i, YM[y] + (n === 'book' ? (k % 2) * .04 : 0), j); g.rotation.y = ry; g.scale.setScalar(n === 'charcoal_ground' ? .4 : n === 'tongs' ? .8 : 1); C.G.add(g); });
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
const DECOR = [['ironscrap', EO.mesaFerro.i, 'TM', EO.mesaFerro.j - .15, .3], ['ironchunk', EO.mesaFerro.i + .5, 'TM', EO.mesaFerro.j + .2, 1], ['ironchunk', EO.mesaFerro.i + .75, 'TM', EO.mesaFerro.j - .1, 2], ['charcoal_ground', EO.mesaFerro.i + 1.3, 'TM', EO.mesaFerro.j + .1, 0], ['charcoal_ground', EO.mesaFerro.i + 1.5, 'TM', EO.mesaFerro.j - .2, 1],
  ['ironbarstockquarter', EO.mesaTrabalho.i + .3, 'TT', EO.mesaTrabalho.j, .4], ['ironbarstockquarter', EO.mesaTrabalho.i + .6, 'TT', EO.mesaTrabalho.j + .2, 1.2], ['tongs', EO.mesaTrabalho.i + 1.3, 'TT', EO.mesaTrabalho.j, 1.8], ['steelchunk', EO.mesaTrabalho.i + 1.6, 'TT', EO.mesaTrabalho.j + .2, 0],
  ['book', EO.mesaLivros.i + 2.1, 'TL', EO.mesaLivros.j - .1, .3], ['book', EO.mesaLivros.i + 2.3, 'TL', EO.mesaLivros.j + .2, 1.4], ['book', EO.mesaLivros.i + 3.2, 'TL', EO.mesaLivros.j, 2.6], ['book', EO.mesaLivros.i + 3.3, 'TL', EO.mesaLivros.j, 2.6]];
const YM = { TM, TT, TL };
const MART = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); MART.visible = false;
const mostra = (n, i, y, j, ry = 0, k = 1) => { const g = modelo(n, i, y, j, ry); g.visible = k > 0 && !!g.userData.ok; g.scale.setScalar(Math.max(k, .001)); return g; };
const esconde = () => { Object.values(MESH).forEach(g => { g.visible = false; }); };

// ---------- personagem ----------
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false;
  MART.visible = !!o.martelo; BOOK.visible = !!o.book; if (MAO.tongs) MAO.tongs.visible = o.mao === 'ferreiro'; if (MAO.twig) MAO.twig.visible = o.mao === 'madeira'; PZ.apoiar(S, 0); };
const lado = (st, d = 1.0, dx = 0) => { const x = st.x + dx, z = st.z - d; return { x, z, ry: face(x, z, st.x, st.z) }; };   // do lado −j da estação, virado para ela (três quartos para a câmera)
const SY = .64;
const limpa = () => { clima('', 0); clarao(0); esconde(); };
const fora = () => { limpa(); light('day'); tileLuz('#ffffff'); C.show(); };
const brasa = (x, z, lf, k = 1) => { flashAt(x, .55, z, '#ff9a3c', (1.3 + Math.sin(lf * .5) * .35) * k, 3.2); puff(x, .5, z, lf % 20, { n: 3, seed: 5, life: 20, size: .07, rise: .5, color: '#ff8a2a', op: .65 }); };
const faisca = (x, y, z, lf, ini) => { const a = lf - ini; if (a >= 0 && a < 9) { flashAt(x, y, z, '#ffd9a0', 2.2 - a * .22, 2.6); puff(x, y, z, a, { n: 6, seed: 11 + ini, life: 9, size: .05, rise: .35, color: '#ffc060', op: .9 }); } };
const cam = (c, st, z0, z1, lf, len, dz = 0, dx = 0) => camOn(c, st.x + dx, st.z + dz, lerp(z0, z1, easeOut(p01(lf, len))), SY);

const PI = EO.poco.i, PJ = EO.poco.j, E = { poco: W(PI + .5, PJ + .5), f1: W(EO.f1.i, EO.f1.j), f2: W(EO.f2.i, EO.f2.j), f3: W(EO.f3.i, EO.f3.j), anv: W(AI, AJ), mesa: W(EO.mesaLivros.i + 3, EO.mesaLivros.j) };
const vista = (c, x, z, h0, h1, lf, len) => camOn(c, x, z, lerp(h0, h1, easeOut(p01(lf, len))), SY);   // câmera aberta: mostra o cenário, o personagem é parte dele

// martela na bigorna (lado −j do toco), com martelo + pinça de ferreiro: golpes a cada ~18 quadros
const forja = (lf, golpe0 = 0, mao = 'ferreiro') => { const L = lado(E.anv, 1.1, -.2); clip('s_smith', lf, { x: L.x, z: L.z, ry: L.ry, martelo: true, mao }); faisca(E.anv.x, TOPO, E.anv.z, lf, golpe0 + 8 + Math.floor((lf - golpe0) / 18) * 18); };
const brasaF = (lf, k = 1, ativa = 1) => { brasa(E.f1.x, E.f1.z + .2, lf, .5 * k * (ativa === 0 ? 1.6 : 1)); brasa(E.f2.x, E.f2.z + .2, lf, .5 * k * (ativa === 1 ? 1.6 : 1)); brasa(E.f3.x, E.f3.z + .2, lf, .5 * k * (ativa === 2 ? 1.6 : 1)); };

// ---------- cenas (câmera aberta: o cenário aparece inteiro; oficinaMetal em cenarios.js) ----------
const TOMADAS = [
  // 0 — pinça errada: plano geral do barracão; a pinça de madeira não pega a sucata na bigorna
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.1, -.2); clip('s_making', lf, { x: L.x, z: L.z, ry: L.ry, mao: 'madeira' }); mostra('ironscrap', AI, TOPO, AJ, .5); brasaF(lf, .8, 1); vista(c, W(7, 4.2).x, W(7, 4.2).z, 13.5, 11.5, lf, len); },
  // 1 — carvão: terreiro separado, lá embaixo; dois troncos no poço rendem doze carvões
  (lf, f, len, c) => { fora(); tileLuz(new THREE.Color(1.8, 1.8, 1.8)); const L = lado(E.poco, 2.3, -.5); clip(na(lf, len, 1, 'rendem') ? 's_idle' : 's_lightfire', lf, { x: L.x, z: L.z, ry: L.ry });
    const t1 = A(lf, len, 1, 'Dois troncos'); mostra('log', PI - .3, 0.25, PJ + .3, .4, t1); mostra('log', PI - .1, 0.25, PJ + .9, -.4, t1);
    const n = Math.round(12 * A(lf, len, 1, 'doze', 18)); for (let k = 0; k < 12; k++) mostra('charcoal_ground', PI + .2 + (k % 6) * .3, 0.05, PJ + 2.1 + Math.floor(k / 6) * .3 + (k % 2) * .06, k, k < n ? 1 : 0);
    if (t1 > .5) brasa(E.poco.x, E.poco.z, lf); vista(c, E.poco.x + .3, E.poco.z - .8, 10.5, 9.0, lf, len); },
  // 2 — três forjas: a câmera percorre primitiva → simples → avançada, sempre as três juntas na parede
  (lf, f, len, c) => { fora(); const a = A(lf, len, 2, 'simples', 14), b = A(lf, len, 2, 'avançada', 14), k = b > .5 ? 2 : a > .5 ? 1 : 0, x = E.f1.x + (E.f2.x - E.f1.x) * a + (E.f3.x - E.f2.x) * b;
    brasaF(lf, 1, k); const L = { x: x + 1.3, z: E.f2.z + 1.1 }; clip('s_idle', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, L.x + 3, L.z + 3) }); camOn(c, x, E.f2.z + 1.0, 11, SY); },
  // 3 — como construir: pedras para a primitiva; blocos para a simples
  (lf, f, len, c) => { fora(); const sim = na(lf, len, 3, 'A simples'), alvo = sim ? E.f2 : E.f1, aI = sim ? EO.f2.i : EO.f1.i; const P = W(aI + .1, EO.f1.j + 1.5), L = { x: P.x + 1.3, z: P.z - .4 }; clip('s_makinglow', lf, { x: L.x, z: L.z, ry: face(L.x, L.z, P.x, P.z) });
    if (!sim) for (let k = 0; k < 10; k++) mostra('stone', aI - .3 + (k % 5) * .25, 0.05, EO.f1.j + 1.2 + Math.floor(k / 5) * .3, k, A(lf, len, 3, 'dez pedras', 18) > k / 10 ? 1 : 0);
    else for (let k = 0; k < 6; k++) mostra('stoneblock', aI - .3 + (k % 3) * .35, 0.05, EO.f2.j + 1.2 + Math.floor(k / 3) * .35, k * .3, A(lf, len, 3, 'trinta', 14) > k / 6 ? 1 : 0);
    brasaF(lf, .8, sim ? 1 : 0); camOn(c, alvo.x, alvo.z + 1.0, lerp(11.5, 10.5, easeOut(p01(lf, len))), SY); },
  // 4 — sucata → pedaço na forja: martelo + pinça de ferreiro
  (lf, f, len, c) => { fora(); forja(lf, 0); const t = A(lf, len, 4, 'pedaço'); mostra('ironscrap', AI, TOPO, AJ, .5, t < .5 ? 1 : 0); mostra('ironchunk', AI, TOPO, AJ, .5, t >= .5 ? 1 : 0);
    brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z - .6, 11.2, 10, lf, len); },
  // 5 — quatro pedaços e quatro carvões fazem uma barra (a barra aparece no HUD: sem malha de Barra de Ferro no catálogo)
  (lf, f, len, c) => { fora(); forja(lf, 4); const n = Math.round(4 * A(lf, len, 5, 'Quatro pedaços', 24)), fim = na(lf, len, 5, 'uma barra');
    for (let k = 0; k < 4; k++) mostra('ironchunk', AI - .25 + (k % 2) * .28, TOPO, AJ - .25 + Math.floor(k / 2) * .28, k, !fim && k < n ? 1 : 0);
    for (let k = 0; k < 4; k++) mostra('charcoal_ground', AI - .6 + k * .2, 0.05, AJ + .9, k, k < n ? 1 : 0); brasaF(lf, fim ? 1.3 : 1, 1); vista(c, E.anv.x, E.anv.z - .6, 11.2, 10, lf, len); },
  // 6 — quarto de barra: a pinça de madeira serve
  (lf, f, len, c) => { fora(); forja(lf, 0, 'madeira'); const fim = na(lf, len, 6, 'quarto'); mostra('ironchunk', AI - .15, TOPO, AJ - .1, 0, fim ? 0 : 1); mostra('ironbarstockquarter', AI, TOPO, AJ, .3, fim ? 1 : 0);
    brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z - .6, 11.2, 10, lf, len); },
  // 7 — só nisso: a pinça de madeira fica de lado; a de ferreiro ele forja
  (lf, f, len, c) => { fora(); const forjando = na(lf, len, 7, 'A pinça de ferreiro'); const L = lado(E.anv, 1.1, -.2); clip(forjando ? 's_smith' : 's_idle', lf, { x: L.x, z: L.z, ry: L.ry, martelo: forjando, mao: forjando ? 'ferreiro' : 'madeira' });
    mostra('tongs_twine', EO.mesaFerro.i + .5, TM, EO.mesaFerro.j + .1, .6, forjando ? 1 : 0); mostra('ironbarstockquarter', AI, TOPO, AJ, .3, forjando ? 1 : 0); if (forjando) faisca(E.anv.x, TOPO, E.anv.z, lf, Math.round(len * fr(7, 'A pinça de ferreiro')) + 8);
    brasaF(lf, 1, 1); vista(c, E.anv.x + 1.2, E.anv.z - .4, 11.6, 10.4, lf, len); },
  // 8 — pinça de ferreiro pronta: ele a ergue (Ferraria 1; no nível 3 o jogo ensina sozinho)
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.3, -.2); clip('s_idle', lf, { x: L.x, z: L.z, ry: L.ry, mao: 'ferreiro' }); const antes = !na(lf, len, 8, 'No nível');
    mostra('ironbarstockquarter', AI - .15, TOPO, AJ - .2, .3, antes ? 1 : 0); mostra('ironbarstockquarter', AI + .1, TOPO, AJ + .2, 1.0, antes ? 1 : 0); brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z - .6, 10.8, 9.8, lf, len); },
  // 9 — chapa de aço: Ferraria 4; a chapa pequena é a base das armaduras
  (lf, f, len, c) => { fora(); forja(lf, 2); const depois = na(lf, len, 9, 'A chapa'); mostra('steelchunk', AI, TOPO, AJ, .4, depois ? 0 : 1); mostra('metalsheetsmall', AI, TOPO, AJ, .4, depois ? 1 : 0);
    brasaF(lf, 1, 1); vista(c, E.anv.x, E.anv.z - .6, 11.2, 10, lf, len); },
  // 10 — livros: ele lê o livro, em pé junto da bancada (livro na mão)
  (lf, f, len, c) => { fora(); const P = W(EO.mesaLivros.i + 1.0, EO.mesaLivros.j + .1); clip('s_read', lf, { x: P.x, z: P.z, ry: face(P.x, P.z, E.mesa.x, E.mesa.z), book: true }); brasaF(lf, .8, 1); vista(c, (P.x + E.mesa.x) / 2 - .6, P.z - 1.3, 11.8, 10.6, lf, len); },
  // 11 — traço Conhecimento em Ferraria: ele de frente, pronto para forjar
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.5, -.3); clip('s_idle', lf, { x: L.x, z: L.z, ry: L.ry + .5, mao: 'ferreiro' }); brasaF(lf, 1, 1); vista(c, E.anv.x - .2, E.anv.z - .8, 11.2, 10, lf, len); },
  // 12 — CTA: pinça e chapa na bigorna, ele de braços para a câmera
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.5, -.3); clip('s_idle', lf, { x: L.x, z: L.z, ry: L.ry + .5, mao: 'ferreiro' }); mostra('metalsheetsmall', AI, TOPO, AJ, .4, 1); mostra('tongs', AI - .3, TOPO, AJ - .3, 1.2, 1); brasaF(lf, 1, 1); vista(c, E.anv.x - .2, E.anv.z - .8, 11.2, 10.2, lf, len); }
];
// transição: cada cena entra e sai de um escurecer curto — exceto a 0 (abertura) e a última na saída
const COM_FADE = TOMADAS.map((t, i) => (lf, f, len, c) => { t(lf, f, len, c); const a = i === 0 ? 0 : 1 - clamp(lf / 7), b = i === TOMADAS.length - 1 ? 0 : clamp((lf - (len - 6)) / 6); clarao(Math.max(a, b) * .85, '#050806'); });
window.EP.abertura = aberturaZumbi;
run(COM_FADE);
