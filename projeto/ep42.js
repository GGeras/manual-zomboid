// EP 42 — Armadura completa — cenas 3D (rascunho v1, 10/12/2026). Lugar: oficinaMetal() (nicho "Armaduras").
// Armaduras = malhas e texturas originais do jogo (clothingItems: Cuirass_Metal, Cuirass_CoatOfPlates, Gorget_Metal com pele; Hat_MetalHelmet, Vambrace, Greave estáticas no osso do jogo).
// Personagem anda entre as estações (bigorna → mesa de ferro → mesa de trabalho); objetos sobre as mesas (chapa pequena, fivela, tiras de couro: malhas do jogo).
import { S, Z, pose, sparks, THREE, PZ, scene } from './engine.js';
import { oficinaMetal, camOn, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
import { run } from './ep3d.js';

window.EP.abertura = aberturaZumbi;
const X0 = 40, Z0 = 40, { C: OF, E } = oficinaMetal(X0, Z0);   // OF.G é prop: frame() esconde, cada take mostra
const PI = Math.PI, N = PI / 4 - PI / 2;   // de lado para a estação, rosto e peito para a câmera (a câmera fica em +x +z)
const W = (i, j) => [X0 + i, Z0 + j];

// ---------- armaduras no personagem (malhas do jogo) ----------
const A = {
  metal: PZ.vestir(S, 'cuirass', 'M_cuirass', 'cuirass_metal', { folga: [1.12, 1.18] }),
  placas: PZ.vestir(S, 'cuirassfull', 'M_cuirassfull', 'cuirass_coatofplates', { folga: [1.12, 1.18] }),
  gorjal: PZ.vestir(S, 'gorget', 'M_gorget', 'gorget_metal', { folga: [1.15, 1.2] }),
  capacete: PZ.attach(S, 'Bip01_Head', PZ.propMesh('metalhelmet', 'metalhelmet')),
  bracalE: PZ.attach(S, 'Bip01_L_Forearm', PZ.propMesh('vambrace_l', 'vambrace')),
  bracalD: PZ.attach(S, 'Bip01_R_Forearm', PZ.propMesh('vambrace_r', 'vambrace')),
  canE: PZ.attach(S, 'Bip01_L_Calf', PZ.propMesh('greave_l', 'greaves_left')),
  canD: PZ.attach(S, 'Bip01_R_Calf', PZ.propMesh('greave_r', 'greaves_right'))
};
const MARTELO = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer'));   // martelo na mão só no take da bigorna
const veste = (...k) => { MARTELO.visible = false; return veste0(...k); };
const veste0 = (...k) => { Object.entries(A).forEach(([n, m]) => m.visible = k.includes(n)); S.bat.visible = false; };
const TUDO = ['placas', 'gorjal', 'capacete', 'bracalE', 'bracalD', 'canE', 'canD'];

// ---------- objetos sobre as mesas (malhas do jogo, lote Material) ----------
const MESA_Y = .62;   // tampo da Mesa de Troncos (altura do desenho do jogo)
const pilhas = { f8: [], f12: [], extra: [] };
window.__TILES.push((async () => {
  await PZ.addModelos((await import('./assets/pz/itens/Material.js')).default);
  const put = (name, x, z, y = MESA_Y, ry = 0) => { const m = PZ.itemModel(name); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m; };
  const [mx, mz] = W(E.mesaFerro.i + .5, E.mesaFerro.j);
  for (let k = 0; k < 12; k++) { const m = put('metalsheetsmall', mx - .35 + (k >= 8 ? .55 : 0), mz - .05, MESA_Y + (k % 8) * .012, .1 * (k % 3)); (k < 8 ? pilhas.f8 : pilhas.f12).push(m); }
  pilhas.extra.push(put('leatherstrips', mx + .45, mz + .12), put('buckle', mx + .2, mz + .2), put('buckle', mx + .28, mz + .14));
})());
const pilha12 = on => pilhas.f12.forEach(m => m.visible = on);

// ---------- lugares (diante de cada estação, ao alcance da mão) ----------
const P = {
  bigorna: W(E.bigorna.i + .15, E.bigorna.j + 1.35),
  malhar: W(E.bigorna.i - 1.05, E.bigorna.j + .05),   // a oeste da bigorna, virado para ela (perfil para a câmera)
  bigornaTopo: W(E.bigorna.i, E.bigorna.j),
  mesaFerro: W(E.mesaFerro.i + .5, E.mesaFerro.j + 1.4),
  forja: W(E.f2.i - 1.05, E.f2.j + 1.1),
  mesaLivros: W(E.mesaLivros.i + .5, E.mesaLivros.j + 1.4),
  mesaTrab: W(E.mesaTrabalho.i + .5, E.mesaTrabalho.j + 1.4)
};
const parado = (p, ry, clip = 's_idle', t = 0, loop = true) => pose(S, { x: p[0], z: p[1], ry, clip: [clip, t, loop] });
const anda = (pts, t, clip = 's_walk') => { const r = rota(pts, t / 30, VEL[clip] || VEL.s_walk); pose(S, { x: r.x, z: r.z, ry: r.ry, clip: [r.fim ? 's_idle' : clip, t, true] }); return r; };
const foco = (c, p, h = 4.2) => camOn(c, p[0], p[1], 6.6, .63);   // altura fixa (mesmo tamanho em todos os takes); personagem acima da faixa da descrição do app (pés ≤ 1580 px)

const shots = [
  // 0 gancho: armadura de placas vestida, diante da bigorna
  (t, f, n, c) => { veste('placas'); parado(P.bigorna, N, 's_idle', t); foco(c, P.bigorna, 3.6); },
  // 1 mesma defesa: de Metal
  (t, f, n, c) => { veste('metal'); parado(P.bigorna, N, 's_lookleft', t, false); foco(c, P.bigorna, 3.8); },
  // 2 receita de Metal: anda até a mesa de ferro e pega as chapas
  (t, f, n, c) => { veste(); pilha12(false); const r = anda([P.bigorna, [P.bigorna[0], P.mesaFerro[1]], P.mesaFerro], t);
    if (r.fim) pose(S, { x: P.mesaFerro[0], z: P.mesaFerro[1], ry: N, clip: ['s_lootmid', t, true] }); foco(c, [S.g.position.x, S.g.position.z]); },
  // 3 receita de Placas: a pilha já tem 12
  (t, f, n, c) => { veste(); pilha12(true); parado(P.mesaFerro, N, 's_lootmid', t); foco(c, P.mesaFerro, 4); },
  // 4 corpo: de Placas, anda até a mesa dos livros
  (t, f, n, c) => { veste('placas'); pilha12(true); anda([P.mesaFerro, [P.mesaFerro[0] + 2, P.mesaFerro[1] + .25], P.mesaLivros], t); foco(c, [S.g.position.x, S.g.position.z], 4.6); },
  // 5 aprender: diante da mesa dos livros
  (t, f, n, c) => { veste('placas'); parado(P.mesaLivros, N, 's_lootmid', t); foco(c, P.mesaLivros, 4); },
  // 6 capacete: junto da forja simples
  (t, f, n, c) => { veste('placas', 'capacete'); parado(P.forja, N, 's_lookright', t, false); foco(c, P.forja, 3.4); },
  // 7 gorjal: martelando na bigorna
  (t, f, n, c) => { veste('placas', 'capacete', 'gorjal'); MARTELO.visible = true; parado(P.malhar, PI / 2, 's_hammer', t); { const a = (t % 20) - 8; if (a >= 0) sparks(P.bigornaTopo[0], .78, P.bigornaTopo[1], a, 10, t - a); } foco(c, P.malhar, 3.6); },
  // 8 braçal e caneleira: anda até a mesa de trabalho já com elas
  (t, f, n, c) => { veste(...TUDO); anda([P.bigorna, [P.bigorna[0], P.mesaTrab[1]], P.mesaTrab], t); foco(c, [S.g.position.x, S.g.position.z], 4.4); },
  // 9 couro × metal
  (t, f, n, c) => { veste('metal'); parado(P.mesaTrab, N, 's_idle', t); foco(c, P.mesaTrab, 4); },
  // 10 tanque? conjunto inteiro
  (t, f, n, c) => { veste(...TUDO); parado(P.mesaTrab, 0, 's_idle', t); foco(c, P.mesaTrab, 3.4); },
  // 11 Desconforto Extremo: incomodado
  (t, f, n, c) => { veste(...TUDO); parado(P.mesaTrab, 0, 's_painarm', t); foco(c, P.mesaTrab, 3.8); },
  // 12 braçal: perto, só os braçais
  (t, f, n, c) => { veste('bracalE', 'bracalD'); parado(P.mesaTrab, 0, 's_lookleft', t, false); foco(c, P.mesaTrab, 2.8); },
  // 13 cuidado: gorjal e caneleiras, andando devagar
  (t, f, n, c) => { veste('gorjal', 'canE', 'canD'); anda([P.mesaTrab, [P.mesaTrab[0] - 3, P.mesaTrab[1] + .6]], t, 's_walkslow'); foco(c, [S.g.position.x, S.g.position.z], 3.8); },
  // 14 Dessensibilização: conjunto inteiro, tranquilo
  (t, f, n, c) => { veste(...TUDO); parado(P.bigorna, 0, 's_idle', t); foco(c, P.bigorna, 3.6); },
  // 15 fecho: zumbi morde o braçal, faísca no metal
  (t, f, n, c) => { veste(...TUDO); const z = Z[2], zx = P.bigorna[0] - .8, zz = P.bigorna[1] - .1;   // zumbi à esquerda: os dois de lado para a câmera
    pose(S, { x: P.bigorna[0], z: P.bigorna[1], ry: Math.atan2(zx - P.bigorna[0], zz - P.bigorna[1]), clip: ['s_bitedefend', Math.min(t, PZ.clipLen('s_bitedefend') - 1), false] });
    pose(z, { x: zx, z: zz, ry: Math.atan2(P.bigorna[0] - zx, P.bigorna[1] - zz), clip: ['z_bite', Math.min(t, PZ.clipLen('z_bite') - 1), false] });
    if (t >= 14 && t < 24) sparks(P.bigorna[0] - .4, 1.15, P.bigorna[1] - .05, t - 14, 14, 7); foco(c, P.bigorna, 3.4); }
];
run(shots.map(fn => (t, f, n, c) => { OF.G.visible = true; fn(t, f, n, c); }));
