// EP 42 — Armadura completa — cenas 3D (rascunho v2, 10/12/2026). Lugar: oficinaMetal() (nicho "Armaduras").
// v2 (Jose, 10/12): sem zumbi no fim; nada de animação que "senta no nada" (só s_idle, s_walk, s_walkslow, s_smith); desfile de peças vestidas;
// SEM MOCHILA neste vídeo; parado = olhando para a câmera (quebra a quarta parede); luz do EP41 (fim de tarde, luz quente só perto da forja acesa).
// Armaduras = malhas e texturas originais do jogo (clothingItems): com pele = PZ.vestir; estáticas = PZ.attach no osso do m_AttachBone.
import { S, pose, sparks, THREE, PZ, scene, light, cam } from './engine.js';
import { oficinaMetal, camOn, rota, VEL } from './cenarios.js';
import { tileLuz } from './tiles.js';
import { aberturaZumbi } from './animacoes.js';
import { run } from './ep3d.js';

window.EP.abertura = aberturaZumbi;
const X0 = 40, Z0 = 40, { C: OF, E, ANV } = oficinaMetal(X0, Z0);   // OF.G é prop: frame() esconde, cada take mostra
const PI = Math.PI, CAM = PI / 4;   // CAM = de frente para a câmera (ela fica em +x +z)
const W = (i, j) => [X0 + i, Z0 + j];

// ---------- armaduras no personagem (malhas do jogo) ----------
const est = (osso, malha, tex) => PZ.attach(S, osso, PZ.propMesh(malha, tex));
const A = {
  metal: PZ.vestir(S, 'cuirass', 'M_cuirass', 'cuirass_metal', { folga: [1.12, 1.18] }),
  placas: PZ.vestir(S, 'cuirassfull', 'M_cuirassfull', 'cuirass_coatofplates', { folga: [1.12, 1.18] }),
  gorjal: PZ.vestir(S, 'gorget', 'M_gorget', 'gorget_metal', { folga: [1.15, 1.2] }),
  coquilha: PZ.vestir(S, 'codpiece', 'M_codpiece', 'codpiece_metal', { folga: [1.08, 1.12] }),
  capacete: est('Bip01_Head', 'metalhelmet', 'metalhelmet'),
  bracalE: est('Bip01_L_Forearm', 'vambrace_l', 'vambrace'), bracalD: est('Bip01_R_Forearm', 'vambrace_r', 'vambrace'),
  canE: est('Bip01_L_Calf', 'greave_l', 'greaves_left'), canD: est('Bip01_R_Calf', 'greave_r', 'greaves_right'),
  coxE: est('Bip01_L_Thigh', 'thighmetal_l', 'thighmetal_l'), coxD: est('Bip01_R_Thigh', 'thighmetal_r', 'thighmetal_r'),
  ombE: est('Bip01_L_UpperArm', 'shoulderpad_l', 'metalshoulderpads'), ombD: est('Bip01_R_UpperArm', 'shoulderpad_r', 'metalshoulderpads'),
  bcE: est('Bip01_L_Forearm', 'vambracefull_l', 'vambracefullmetal'), bcD: est('Bip01_R_Forearm', 'vambracefull_r', 'vambracefullmetal')
};
const MARTELO = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer'));   // martelo na mão só no take da bigorna
// sem mochila neste vídeo (Jose, 10/12)
const veste = (...k) => { Object.entries(A).forEach(([n, m]) => m.visible = k.includes(n)); MARTELO.visible = false; S.bat.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; };
const BASE = ['placas', 'capacete', 'gorjal', 'bracalE', 'bracalD', 'canE', 'canD'];
const TUDO = [...BASE.filter(n => !n.startsWith('bracal')), 'coxE', 'coxD', 'ombE', 'ombD', 'bcE', 'bcD', 'coquilha'];

// ---------- objetos sobre as mesas (malhas do jogo, lote Material) ----------
const MESA_Y = .62;   // tampo da Mesa de Troncos (altura do desenho do jogo)
const pilhas = { f12: [] };
window.__TILES.push((async () => {
  await PZ.addModelos((await import('./assets/pz/itens/Material.js')).default);
  const put = (name, x, z, y = MESA_Y, ry = 0) => { const m = PZ.itemModel(name); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m; };
  const [mx, mz] = W(E.mesaFerro.i + .5, E.mesaFerro.j);
  for (let k = 0; k < 12; k++) { const m = put('metalsheetsmall', mx - .35 + (k >= 8 ? .55 : 0), mz - .05, MESA_Y + (k % 8) * .012, .1 * (k % 3)); if (k >= 8) pilhas.f12.push(m); }
  put('leatherstrips', mx + .45, mz + .12); put('buckle', mx + .2, mz + .2); put('buckle', mx + .28, mz + .14);
})());
const pilha12 = on => pilhas.f12.forEach(m => m.visible = on);

// ---------- luz do EP41 (fim de tarde; quente só junto da forja acesa, fixa, sem pulsar) ----------
const gl0 = document.getElementById('gl');
{ const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(ellipse 70% 52% at 50% 56%, rgba(255,255,255,1) 0%, rgba(226,226,234,1) 62%, rgba(150,152,168,1) 100%)'; gl0.parentNode.insertBefore(d, gl0.nextSibling); }
const FOGO = [];
// as três forjas acesas (primitiva, simples, avançada): luz pontual DENTRO da boca de cada forja, queda física (decay 2),
// sem plano pintado no chão (v3.1: as poças aditivas viravam manchas laranja soltas no piso). Luz fixa, sem pulsar.
[[E.f1.i, E.f1.j], [5, E.f2.j], [9, E.f3.j]].forEach(([fi, fj]) => { const [x, z] = W(fi, fj + .55);
  const l = new THREE.PointLight('#ff9550', 5.5, 6.5, 2); l.position.set(x, .45, z); scene.add(l); FOGO.push(l); });
const luz = () => { light('dawn');
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 1.75; o.color.set('#b4bccd'); o.groundColor.set('#2c2a28'); } if (o.isDirectionalLight) { o.intensity = 2.9; o.color.set('#ffb070'); } });
  tileLuz('#d2d4dc'); FOGO.forEach(o => o.visible = true); };

// ---------- lugares (diante de cada estação, ao alcance da mão, sem atravessar móvel) ----------
const P = {
  bigorna: W(E.bigorna.i + .15, E.bigorna.j + 1.35),
  malhar: W(E.bigorna.i - .62, E.bigorna.j + .25), bigornaTopo: W(E.bigorna.i, E.bigorna.j),
  mesaFerro: W(E.mesaFerro.i + .5, E.mesaFerro.j + 1.4),
  forja: W(3.8, E.f2.j + 1.6),
  mesaLivros: W(E.mesaLivros.i + .5, E.mesaLivros.j + 1.4),
  mesaTrab: W(E.mesaTrabalho.i + .5, E.mesaTrabalho.j + 1.4),
  palco: W(E.bigorna.i + 2.2, E.bigorna.j + 2.6)   // chão livre entre as estações: desfile
};
// parado = olhando para a câmera; vira suave do rumo da chegada (ry0) para a câmera nos primeiros quadros
// gestos (v3.1, Jose 11/12: personagem não fica estático): clipes genéricos do jogo misturados com o s_idle, entrada e saída em 8 quadros
let GESTOS = [];   // [[clipe, quadro de início do take], ...] do take atual
const gesto = t => { for (const [n, a] of GESTOS) { const g = t - a, L = PZ.clipLen(n) - 1; if (g >= 0 && g <= L) { const w = Math.min(1, g / 8, (L - g) / 8); return ['s_idle', t, true, null, [n, g, false, w * w * (3 - 2 * w)]]; } } return ['s_idle', t, true]; };
const parado = (p, t = 0, ry0 = CAM) => { const k = Math.min(1, t / 10); pose(S, { x: p[0], z: p[1], ry: ry0 + (CAM - ry0) * k * k * (3 - 2 * k), clip: gesto(t) }); };
// anda e, ao chegar, vira para a câmera
const vaiE = (pts, t, clip = 's_walk') => { const v = VEL[clip] || VEL.s_walk, L = pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0), tf = L / v * 30;
  if (t < tf) { const r = rota(pts, t / 30, v); pose(S, { x: r.x, z: r.z, ry: r.ry, clip: [clip, t, true] }); return; }
  const n = pts.length; parado(pts[n - 1], t - tf, Math.atan2(pts[n - 1][0] - pts[n - 2][0], pts[n - 1][1] - pts[n - 2][1])); };
const foco = (c, p) => camOn(c, p[0], p[1], 6.6, .63);   // altura fixa (mesmo tamanho em todos os takes); pés acima da faixa da descrição do app
const aqui = () => [S.g.position.x, S.g.position.z];

const shots = [
  // 0 gancho: de Placas diante da bigorna, olhando para a câmera
  (t, f, n, c) => { veste('placas'); parado(P.bigorna, t); foco(c, P.bigorna); },
  // 1 mesma defesa: de Metal
  (t, f, n, c) => { veste('metal'); parado(P.bigorna, t); foco(c, P.bigorna); },
  // 2 receita de Metal: anda até a mesa de ferro (8 chapas) e vira para a câmera
  (t, f, n, c) => { veste(); pilha12(false); vaiE([P.bigorna, [P.bigorna[0], P.mesaFerro[1]], P.mesaFerro], t); foco(c, aqui()); },
  // 3 receita de Placas: a pilha já tem 12
  (t, f, n, c) => { veste(); pilha12(true); parado(P.mesaFerro, t); foco(c, P.mesaFerro); },
  // 4 corpo: de Placas, anda até a mesa dos livros
  (t, f, n, c) => { veste('placas'); vaiE([P.mesaFerro, P.mesaLivros], t); foco(c, aqui()); },
  // 5 aprender: diante da mesa dos livros
  (t, f, n, c) => { veste('placas'); parado(P.mesaLivros, t); foco(c, P.mesaLivros); },
  // 6 capacete: junto da forja acesa
  (t, f, n, c) => { veste('placas', 'capacete'); parado(P.forja, t); foco(c, P.forja); },
  // 7 gorjal: martelando na bigorna (perfil: é o trabalho), faísca a cada batida
  (t, f, n, c) => { veste('placas', 'capacete', 'gorjal'); MARTELO.visible = true; pose(S, { x: P.malhar[0], z: P.malhar[1], ry: Math.atan2(P.bigornaTopo[0] - P.malhar[0], P.bigornaTopo[1] - P.malhar[1]), clip: ['s_smith', t, true] });
    { const a = (t % 20) - 8; if (a >= 0) sparks(P.bigornaTopo[0], ANV.userData.h + .01, P.bigornaTopo[1], a, 10, t - a); } foco(c, P.malhar); },
  // 8 braçal e caneleira: sai de onde o take 7 terminou (junto da bigorna) e anda até o palco já com elas (cenário contínuo)
  (t, f, n, c) => { veste(...BASE); vaiE([P.malhar, [P.bigorna[0], P.bigorna[1]], [P.bigorna[0], P.palco[1]], P.palco], t); foco(c, aqui()); },
  // 9 desfile: cada peça nova entra num quarto da fala (junto do cartão do item)
  (t, f, n, c) => { const q = Math.min(3, Math.floor(t / (n / 4))), add = [['coxE', 'coxD'], ['ombE', 'ombD'], ['bcE', 'bcD'], ['coquilha']].slice(0, q + 1).flat();
    veste('placas', 'capacete', ...add); parado(P.palco, t); foco(c, P.palco); },
  // 10 couro × metal
  (t, f, n, c) => { veste('metal'); parado(P.palco, t); foco(c, P.palco); },
  // 11 tanque? conjunto inteiro
  (t, f, n, c) => { veste(...TUDO); parado(P.palco, t); foco(c, P.palco); },
  // 12 Desconforto Extremo
  (t, f, n, c) => { veste(...TUDO); parado(P.palco, t); foco(c, P.palco); },
  // 13 braçal: só os braçais
  (t, f, n, c) => { veste('bracalE', 'bracalD'); parado(P.palco, t); foco(c, P.palco); },
  // 14 cuidado: gorjal e caneleiras, anda devagar até a mesa de trabalho
  (t, f, n, c) => { veste('gorjal', 'canE', 'canD'); vaiE([P.palco, [P.mesaTrab[0], P.palco[1]], P.mesaTrab], t, 's_walkslow'); foco(c, aqui()); },
  // 15 Dessensibilização: conjunto inteiro, tranquilo
  (t, f, n, c) => { veste(...TUDO); parado(P.mesaTrab, t); foco(c, P.mesaTrab); },
  // 16 fecho: conjunto inteiro diante da bigorna, olhando para a câmera
  (t, f, n, c) => { veste(...TUDO); parado(P.bigorna, t); foco(c, P.bigorna); }
];
// sombra em disco do personagem sempre sob os pés (o clipe desloca o corpo e o disco ficava para trás, "bugando")
const PES = new THREE.Vector3(), PELVE = S.pz.bones.Bip01_Pelvis || S.pz.bones.Bip01;
const sombraNosPes = () => { if (!S.shadow || !PELVE) return; S.g.updateMatrixWorld(true); PELVE.getWorldPosition(PES); S.g.worldToLocal(PES); S.shadow.position.x = PES.x; S.shadow.position.z = PES.z; S.shadow.position.y = .045; };   // piso de lajes fica em y .02: o disco em .015 sumia dentro da oficina
// gestos por take (quadro = desde o início do take; takes de caminhada sem gesto)
const GT = {0: [['s_lookleft', 25]], 1: [['s_lookright', 30]], 3: [['s_lookleft', 15]], 5: [['s_lookleft', 20], ['s_lookright', 110]], 6: [['s_lookright', 30]], 9: [['s_lookleft', 10], ['s_stretch', 120]], 10: [['s_lookright', 40]], 11: [['s_lookleft', 15], ['s_shout', 90]], 12: [['s_wipe', 30], ['s_breath', 150]], 13: [['s_thumbsup', 60]], 15: [['s_stretch', 30]], 16: [['s_shout', 20]]};
// peças tiradas ficam deitadas na mesa mais perto do palco (v3.3, Jose 11/12): malhas e texturas do jogo, estáticas.
// Na mesa = já vestida num take anterior e não vestida agora (a ordem dos takes é fixa, então o estado é o mesmo em qualquer quadro).
const VESTE = [['placas'], ['metal'], [], [], ['placas'], ['placas'], ['placas', 'capacete'], ['placas', 'capacete', 'gorjal'], BASE,
  ['placas', 'capacete', 'coxE', 'coxD', 'ombE', 'ombD', 'bcE', 'bcD', 'coquilha'], ['metal'], TUDO, TUDO, ['bracalE', 'bracalD'], ['gorjal', 'canE', 'canD'], TUDO, TUDO];
const MALHA = { metal: ['M_cuirass', 'cuirass_metal'], placas: ['M_cuirassfull', 'cuirass_coatofplates'], gorjal: ['M_gorget', 'gorget_metal'], coquilha: ['M_codpiece', 'codpiece_metal'],
  capacete: ['metalhelmet', 'metalhelmet'], bracalE: ['vambrace_l', 'vambrace'], bracalD: ['vambrace_r', 'vambrace'], canE: ['greave_l', 'greaves_left'], canD: ['greave_r', 'greaves_right'],
  coxE: ['thighmetal_l', 'thighmetal_l'], coxD: ['thighmetal_r', 'thighmetal_r'], ombE: ['shoulderpad_l', 'metalshoulderpads'], ombD: ['shoulderpad_r', 'metalshoulderpads'],
  bcE: ['vambracefull_l', 'vambracefullmetal'], bcD: ['vambracefull_r', 'vambracefullmetal'] };
const MESA = (() => { let m = null, d = 1e9; for (const k of ['mesaFerro', 'mesaLivros', 'mesaTrabalho']) { const [x, z] = W(E[k].i + .5, E[k].j), dd = Math.hypot(x - P.palco[0], z - P.palco[1]); if (dd < d) { d = dd; m = [x, z]; } } return m; })();
const NA_MESA = {}, TAMPO = .865;   // topo da caixa 3D da mesa (o sprite cobre a caixa: abaixo disso a peça some dentro dela)
{ const escDe = (n, g) => { const o = A[n], v = o.visible, med = x => { x.updateMatrixWorld(true); bb.setFromObject(x); const t = bb.getSize(new THREE.Vector3()); return Math.max(t.x, t.y, t.z); };   // v3.5: mesmo tamanho da peça vestida (maior medida igual)
    o.visible = true; const a = med(o); o.visible = v; scene.add(g); const b = med(g); return a / b; };
  const ordem = ['metal', 'placas', 'capacete', 'gorjal', 'bracalE', 'bracalD', 'canE', 'canD'], esc = S.g.scale.x, bb = new THREE.Box3();
  ordem.forEach((n, i) => { const [malha, tx] = MALHA[n], g = new THREE.Group(), m = PZ.propMesh(malha, tx); m.material = m.material.clone(); m.material.skinning = false;
    g.add(m); g.scale.setScalar(escDe(n, g)); scene.add(g);
    // deitada: das rotações possíveis, a que deixa a peça mais baixa (a maior face para cima, nunca em pé)
    const giro = (i % 2 ? .25 : -.2); let melhor = null;
    for (const r of [[-PI / 2, 0, 0], [PI / 2, 0, 0], [0, 0, PI / 2], [0, 0, 0]]) { g.rotation.set(r[0], giro, r[2]); g.updateMatrixWorld(true); bb.setFromObject(g); const h = bb.max.y - bb.min.y; if (!melhor || h < melhor[0] - .005) melhor = [h, r]; }
    g.rotation.set(melhor[1][0], giro, melhor[1][2]);
    // tamanho real: corporais lado a lado atrás, peças menores numa fila na frente (tampo 2 × 1 ladrilhos)
    if (i < 2) g.position.set(MESA[0] - .3 + i * .62, 0, MESA[1] - .12); else g.position.set(MESA[0] - .95 + (i - 2) * .27, 0, MESA[1] + .25);
    // centro da malha (não a origem do osso) no lugar marcado; fundo da malha encostado no tampo (não atravessa)
    g.updateMatrixWorld(true); bb.setFromObject(g); const ct = bb.getCenter(new THREE.Vector3()); g.position.x += g.position.x - ct.x; g.position.z += g.position.z - ct.z; g.position.y += TAMPO + .005 - bb.min.y;
    g.userData.p0 = g.position.clone(); g.visible = false; NA_MESA[n] = g; }); }
const VD = new THREE.Vector3();
const mesa = k => { cam.getWorldDirection(VD); for (const g of Object.values(NA_MESA)) g.position.copy(g.userData.p0).addScaledVector(VD, -.6);
  const ja = new Set(VESTE.slice(0, k).flat()), agora = new Set(VESTE[k]); for (const [n, g] of Object.entries(NA_MESA)) g.visible = ja.has(n) && !agora.has(n); };
run(shots.map((fn, k) => (t, f, n, c) => { OF.G.visible = true; luz(); GESTOS = GT[k] || []; mesa(k); fn(t, f, n, c); sombraNosPes(); }));
