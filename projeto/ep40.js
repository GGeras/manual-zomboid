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
const AI = EO.bigorna.i, AJ = EO.bigorna.j, ANV = OF.ANV, TOPO = ANV.userData.h * .95;

// ---------- malhas do jogo (add_worlditems): ferro, carvão, pinças, pedras e ferramentas, carregadas antes do 1º quadro ----------
const MESH = {};   // nome → Group pronto (escala do personagem)
const ITENS = ['ironscrap', 'ironchunk', 'ironbarstockquarter', 'charcoal_ground', 'log', 'tongs', 'tongs_twine', 'stoneanvil', 'stoneblock', 'stone', 'metalsheetsmall', 'steelchunk', 'blacksmithanvil'];
const MAO = { tongs: null, twig: null };
const esc = { ironscrap: 3.2, ironchunk: 3, ironbarstockquarter: 2.4, charcoal_ground: 2, log: 1.3, tongs: 2.2, tongs_twine: 2.2, stoneanvil: 1.2, stoneblock: 1.6, stone: 1.6, metalsheetsmall: 2.4, steelchunk: 3, blacksmithanvil: 1.2 };
const modelo = (n, i, y, j, ry = 0) => { if (!MESH[n]) { const g = new THREE.Group(); g.visible = false; g.userData.n = n; C.G.add(g); MESH[n] = g; }
  const g = MESH[n]; if (!g.userData.ok) return g; g.position.set(i, y, j); g.rotation.y = ry; return g; };
window.__TILES.push((async () => { try { const IDX = (await import('./assets/pz/itens/_index.js')).default, cats = [...new Set(ITENS.map(n => IDX[n] && IDX[n].cat).filter(Boolean))];
  for (const c of cats) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  ITENS.forEach(n => { if (!PZ.hasMesh(n)) { console.warn('ep40: sem malha', n); return; } const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94 * (esc[n] || 1)), g = MESH[n] || (() => { const q = new THREE.Group(); q.visible = false; C.G.add(q); return q; })();
    const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; g.add(it); g.userData.ok = true; MESH[n] = g; });
  if (PZ.hasMesh('tongs')) { MAO.tongs = PZ.attach(S, 'Bip01_Prop2', PZ.propMesh('tongs', (PZ.MODELS.mesh.tongs || {}).tex || 'tongs')); MAO.tongs.visible = false; }
  if (PZ.hasMesh('tongs_twine')) { MAO.twig = PZ.attach(S, 'Bip01_Prop2', PZ.propMesh('tongs_twine', (PZ.MODELS.mesh.tongs_twine || {}).tex || 'tongs_twine')); MAO.twig.visible = false; }
  } catch (e) { console.warn('ep40 malhas:', e); } })());
const MART = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); MART.visible = false;
const mostra = (n, i, y, j, ry = 0, k = 1) => { const g = modelo(n, i, y, j, ry); g.visible = k > 0 && !!g.userData.ok; g.scale.setScalar(Math.max(k, .001)); return g; };
const esconde = () => { Object.values(MESH).forEach(g => { g.visible = false; }); };

// ---------- personagem ----------
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false;
  MART.visible = !!o.martelo; if (MAO.tongs) MAO.tongs.visible = o.mao === 'ferreiro'; if (MAO.twig) MAO.twig.visible = o.mao === 'madeira'; PZ.apoiar(S, 0); };
const lado = (st, d = 1.0, dx = 0) => { const x = st.x + dx, z = st.z - d; return { x, z, ry: face(x, z, st.x, st.z) }; };   // do lado −j da estação, virado para ela (três quartos para a câmera)
const SY = .64;
const limpa = () => { clima('', 0); clarao(0); esconde(); };
const fora = () => { limpa(); light('day'); tileLuz('#ffffff'); C.show(); };
const brasa = (x, z, lf, k = 1) => { flashAt(x, .55, z, '#ff9a3c', (1.3 + Math.sin(lf * .5) * .35) * k, 3.2); puff(x, .5, z, lf % 20, { n: 3, seed: 5, life: 20, size: .07, rise: .5, color: '#ff8a2a', op: .65 }); };
const faisca = (x, y, z, lf, ini) => { const a = lf - ini; if (a >= 0 && a < 9) { flashAt(x, y, z, '#ffd9a0', 2.2 - a * .22, 2.6); puff(x, y, z, a, { n: 6, seed: 11 + ini, life: 9, size: .05, rise: .35, color: '#ffc060', op: .9 }); } };
const cam = (c, st, z0, z1, lf, len, dz = 0, dx = 0) => camOn(c, st.x + dx, st.z + dz, lerp(z0, z1, easeOut(p01(lf, len))), SY);

const PI = EO.poco.i, PJ = EO.poco.j, E = { poco: W(PI + .5, PJ + .5), f1: W(EO.f1.i, EO.f1.j), f2: W(EO.f2.i, EO.f2.j), f3: W(EO.f3.i, EO.f3.j), anv: W(AI, AJ) };

// martela na bigorna (lado −j do toco), com martelo + pinça de ferreiro: golpes a cada ~18 quadros
const forja = (lf, golpe0 = 0, mao = 'ferreiro') => { const L = lado(E.anv, 1.1, -.2); clip('s_smith', lf, { x: L.x, z: L.z, ry: L.ry, martelo: true, mao }); faisca(E.anv.x, TOPO, E.anv.z, lf, golpe0 + 8 + Math.floor((lf - golpe0) / 18) * 18 - 0); };

// ---------- cenas ----------
const TOMADAS = [
  // 0 — pinça errada: sucata na bigorna, a pinça de madeira não pega
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.1, -.2); clip('s_making', lf, { x: L.x, z: L.z, ry: L.ry, mao: 'madeira' }); mostra('ironscrap', AI + 0.0, TOPO, AJ + 0.0, .5); brasa(E.f2.x, E.f2.z - .4, lf, .6); cam(c, E.anv, 4.6, 3.6, lf, len, -.3); },
  // 1 — carvão: dois troncos no poço rendem doze carvões
  (lf, f, len, c) => { fora(); tileLuz(new THREE.Color(1.3, 1.3, 1.3)); const L = lado(E.poco, 2.0, -.4); clip(na(lf, len, 1, 'rendem') ? 's_idle' : 's_lightfire', lf, { x: L.x, z: L.z, ry: L.ry });
    const t1 = A(lf, len, 1, 'Dois troncos'); mostra('log', PI - .1, 0.25, PJ + .2, .4, t1); mostra('log', PI + .1, 0.25, PJ + .8, -.4, t1);
    const n = Math.round(12 * A(lf, len, 1, 'doze', 18)); for (let k = 0; k < 12; k++) mostra('charcoal_ground', PI + 1.1 + (k % 4) * .28, 0.05, PJ + .2 + Math.floor(k / 4) * .3 + (k % 2) * .06, k, k < n ? 1 : 0);
    if (t1 > .5) brasa(E.poco.x, E.poco.z, lf); camOn(c, E.poco.x - .3, E.poco.z - .5, lerp(7.0, 6.0, easeOut(p01(lf, len))), SY); },
  // 2 — três forjas: a câmera percorre primitiva → simples → avançada
  (lf, f, len, c) => { fora(); const k = Math.min(2, (na(lf, len, 2, 'simples') ? 1 : 0) + (na(lf, len, 2, 'avançada') ? 1 : 0)), alvo = [E.f1, E.f2, E.f3][k]; const P = { x: lerp(E.f1.x, alvo.x, 1) , z: alvo.z };
    brasa(E.f1.x, E.f1.z - .3, lf, k === 0 ? 1 : .35); brasa(E.f2.x, E.f2.z - .3, lf, k === 1 ? 1 : .35); brasa(E.f3.x, E.f3.z - .3, lf, k === 2 ? 1 : .35);
    const L = lado(alvo, 1.6, .2); clip('s_idle', lf, { x: L.x, z: L.z, ry: L.ry }); camOn(c, (alvo.x + L.x) / 2, (alvo.z + L.z) / 2, 5.6, SY); },
  // 3 — como construir: pedras e bigorna de pedra para a primitiva; blocos e bigorna de ferreiro para a simples
  (lf, f, len, c) => { fora(); const sim = na(lf, len, 3, 'A simples'); const alvo = sim ? E.f2 : E.f1; const L = lado(alvo, 1.2, .1); clip('s_makinglow', lf, { x: L.x, z: L.z, ry: L.ry });
    if (!sim) { for (let k = 0; k < 10; k++) mostra('stone', EO.f1.i + .5 + (k % 5) * .22, 0.05, EO.f1.j + 1.4 + Math.floor(k / 5) * .25, k, A(lf, len, 3, 'dez pedras', 18) > k / 10 ? 1 : 0); mostra('stoneanvil', EO.f1.i + .9, 0.05, EO.f1.j + 2.4, .6, A(lf, len, 3, 'bigorna de pedra')); }
    else { for (let k = 0; k < 6; k++) mostra('stoneblock', EO.f2.i - .4 + (k % 3) * .3, 0.05, EO.f2.j + 1.2 + Math.floor(k / 3) * .3, k * .3, A(lf, len, 3, 'trinta', 14) > k / 6 ? 1 : 0); mostra('blacksmithanvil', EO.f2.i + .9, 0.05, EO.f2.j + 1.5, .3, A(lf, len, 3, 'uma bigorna de ferreiro')); }
    brasa(alvo.x, alvo.z - .3, lf, .7); camOn(c, (alvo.x + L.x) / 2, (alvo.z + L.z) / 2, lerp(5.2, 4.4, easeOut(p01(lf, len))), SY); },
  // 4 — sucata → pedaço na forja: martelo + pinça de ferreiro
  (lf, f, len, c) => { fora(); forja(lf, 0); const t = A(lf, len, 4, 'pedaço'); mostra('ironscrap', AI + 0.0, TOPO, AJ + 0.0, .5, t < .5 ? 1 : 0); mostra('ironchunk', AI + 0.0, TOPO, AJ + 0.0, .5, t >= .5 ? 1 : 0);
    brasa(E.f2.x, E.f2.z - .4, lf); cam(c, E.anv, 4.4, 3.5, lf, len, -.4); },
  // 5 — quatro pedaços e quatro carvões fazem uma barra (a barra aparece no HUD: sem malha de Barra de Ferro no catálogo)
  (lf, f, len, c) => { fora(); forja(lf, 4); const n = Math.round(4 * A(lf, len, 5, 'Quatro pedaços', 24)), fim = na(lf, len, 5, 'uma barra');
    for (let k = 0; k < 4; k++) mostra('ironchunk', AI + -0.25 + (k % 2) * .28, TOPO, AJ + -0.25 + Math.floor(k / 2) * .28, k, !fim && k < n ? 1 : 0);
    for (let k = 0; k < 4; k++) mostra('charcoal_ground', AI + -0.6 + k * .2, 0.05, AJ - .1, k, k < n ? 1 : 0); brasa(E.f2.x, E.f2.z - .4, lf, fim ? 1.4 : 1); cam(c, E.anv, 4.4, 3.5, lf, len, -.4); },
  // 6 — quarto de barra: a pinça de madeira serve
  (lf, f, len, c) => { fora(); forja(lf, 0, 'madeira'); const fim = na(lf, len, 6, 'quarto'); mostra('ironchunk', AI + -0.15, TOPO, AJ + -0.1, 0, fim ? 0 : 1); mostra('ironbarstockquarter', AI + 0.0, TOPO, AJ + 0.0, .3, fim ? 1 : 0);
    brasa(E.f2.x, E.f2.z - .4, lf); cam(c, E.anv, 4.4, 3.5, lf, len, -.4); },
  // 7 — só nisso: a pinça de madeira fica de lado; a de ferreiro ele forja
  (lf, f, len, c) => { fora(); const forjando = na(lf, len, 7, 'A pinça de ferreiro'); const L = lado(E.anv, 1.1, -.2); clip(forjando ? 's_smith' : 's_idle', lf, { x: L.x, z: L.z, ry: L.ry, martelo: forjando, mao: forjando ? 'ferreiro' : 'madeira' });
    mostra('tongs_twine', EO.mesa.i, 1.05, EO.mesa.j, .6, forjando ? 1 : 0); mostra('ironbarstockquarter', AI + 0.0, TOPO, AJ + 0.0, .3, forjando ? 1 : 0); if (forjando) faisca(E.anv.x, TOPO, E.anv.z, lf, Math.round(len * fr(7, 'A pinça de ferreiro')) + 8);
    brasa(E.f2.x, E.f2.z - .4, lf, .8); cam(c, E.anv, 4.4, 3.4, lf, len, -.4); },
  // 8 — pinça de ferreiro pronta: ele a ergue (Ferraria 1; no nível 3 o jogo ensina sozinho)
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.3, -.2); clip('s_idle', lf, { x: L.x, z: L.z, ry: L.ry, mao: 'ferreiro' }); mostra('ironbarstockquarter', AI + -0.1, TOPO, AJ + -0.25, .3, na(lf, len, 8, 'No nível') ? 0 : 1); mostra('ironbarstockquarter', AI + 0.1, TOPO, AJ + 0.25, 1.0, na(lf, len, 8, 'No nível') ? 0 : 1);
    brasa(E.f2.x, E.f2.z - .4, lf, .6); camOn(c, (E.anv.x + L.x) / 2, (E.anv.z + L.z) / 2, lerp(4.4, 3.6, easeOut(p01(lf, len))), SY); },
  // 9 — chapa de aço: Ferraria 4; a chapa pequena é a base das armaduras
  (lf, f, len, c) => { fora(); forja(lf, 2); mostra('steelchunk', AI + 0.0, TOPO, AJ + 0.0, .4, na(lf, len, 9, 'A chapa') ? 0 : 1); mostra('metalsheetsmall', AI + 0.0, TOPO, AJ + 0.0, .4, na(lf, len, 9, 'A chapa') ? 1 : 0);
    brasa(E.f2.x, E.f2.z - .4, lf); cam(c, E.anv, 4.4, 3.5, lf, len, -.4); },
  // 10 — livros: ele lê junto da forja
  (lf, f, len, c) => { fora(); const L = lado(E.f2, 1.3, -1.0); clip('s_read', lf, { x: L.x, z: L.z, ry: L.ry }); brasa(E.f2.x, E.f2.z - .4, lf, .6); camOn(c, (E.f2.x + L.x) / 2, (E.f2.z + L.z) / 2 - .2, lerp(5.4, 4.6, easeOut(p01(lf, len))), SY); },
  // 11 — traço Conhecimento em Ferraria: ele de frente, pronto para forjar
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.5, -.3); clip('s_idle', lf, { x: L.x, z: L.z, ry: L.ry + .5, mao: 'ferreiro' }); mostra('blacksmithanvil', AI + 0.0, .0, AJ + 0.0, .3, 1); brasa(E.f2.x, E.f2.z - .4, lf, .6); camOn(c, (E.anv.x + L.x) / 2, (E.anv.z + L.z) / 2, lerp(4.6, 3.8, easeOut(p01(lf, len))), SY); },
  // 12 — CTA: pinça e chapa na bigorna, ele de braços para a câmera
  (lf, f, len, c) => { fora(); const L = lado(E.anv, 1.5, -.3); clip('s_idle', lf, { x: L.x, z: L.z, ry: L.ry + .5, mao: 'ferreiro' }); mostra('metalsheetsmall', AI + 0.0, TOPO, AJ + 0.0, .4, 1); mostra('tongs', AI + -0.1, TOPO, AJ + -0.3, 1.2, 1); brasa(E.f2.x, E.f2.z - .4, lf, .8); camOn(c, (E.anv.x + L.x) / 2, (E.anv.z + L.z) / 2, lerp(4.8, 4.2, easeOut(p01(lf, len))), SY); }
];
// transição: cada cena entra e sai de um escurecer curto — exceto a 0 (abertura) e a última na saída
const COM_FADE = TOMADAS.map((t, i) => (lf, f, len, c) => { t(lf, f, len, c); const a = i === 0 ? 0 : 1 - clamp(lf / 7), b = i === TOMADAS.length - 1 ? 0 : clamp((lf - (len - 6)) / 6); clarao(Math.max(a, b) * .85, '#050806'); });
window.EP.abertura = aberturaZumbi;
run(COM_FADE);
