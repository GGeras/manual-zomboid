// EP 32 — Fogo e Incêndio (B42.22) — cenas à mão (03/12): sai o rascunho automático do auto3d.js.
// 0 cozinha: fogão aceso, a chama sobe · 1 o fogo passa de quadrado em quadrado · 2 ele vai até o fogão e desliga
// 3 quintal: zumbi em chamas anda e deixa fogo no caminho · 4 cozinha: o fogo apaga · 5 foco no chão (materiais na tela)
// 6 quintal: 3 pedras aparecem uma a uma, depois o fogo · 7 fogueira longe da casa
import { THREE, PZ, pose, S, Z, light, prop, puff, flashAt, U } from './engine.js';
import { run } from './ep3d.js';
import { PISO, arvore, casaFora, casaDentro, luzInterior, camOn, clima, clarao, tileLuz, rota, VEL } from './cenarios.js';
import { cena, WALL_H } from './tiles.js';
const { clamp, lerp, easeOut, face } = U;

const CASA = casaDentro(-60, 80, { completa: true, pia: 'fixtures_sinks_01_9', rackTV: true, tvI: 4, estanteCheia: true }), KC = CASA.C, K = KC.at;
KC.parede('N', 'carpentry_01_13', 3, 0, { off: .05 }); KC.parede('W', 'carpentry_01_12', 0, 3, { off: .05 });   // janelas tapadas (herança da casa)
KC.G.children.filter(m => m.userData.tile === 'appliances_refrigeration_01_1').forEach(m => KC.G.remove(m));
KC.obj('appliances_refrigeration_01_0', 9, 0, { w: .85, d: .85 });
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], abajur: [0, 1], hora: 'tarde', frestas: true });

const Q = cena(100, 100), Qa = Q.at;
Q.chao(PISO.grama, -14, -12, 20, 18, { seed: 3 });
casaFora(Q, -6, 1, -6, -2, { janelas: [-3, 0], porta: -5, fechada: true });
// telhado de 4 águas sobre a casa (só no EP32): telhas escuras em fiadas, com beiral e cumeeira
{ const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  for (let r = 0; r < 8; r++) for (let c = -1; c < 8; c++) { g.fillStyle = ['#5a4038', '#664a40', '#503832'][(r * 3 + c + 6) % 3]; g.fillRect(c * 18 + (r % 2) * 9, r * 16, 17, 15); g.fillStyle = '#2e211d'; g.fillRect(c * 18 + (r % 2) * 9, r * 16 + 13, 18, 3); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  const x0 = -6.8, x1 = 1.8, z0 = -6.8, z1 = -1.2, zm = (z0 + z1) / 2, d = (z1 - z0) / 2, y = WALL_H, h = 1.5;
  const A = [x0, y, z1], B = [x1, y, z1], C1 = [x1, y, z0], D1 = [x0, y, z0], E = [x0 + d, y + h, zm], F = [x1 - d, y + h, zm];
  [[[A, B, F, E], '#ffffff', 0], [[B, C1, F], '#c9c0ba', 2], [[C1, D1, E, F], '#b0a8a4', 0], [[D1, A, E], '#a8a09c', 2]].forEach(([p, cor, eixo]) => {
    const v = p.length === 4 ? [p[0], p[1], p[2], p[0], p[2], p[3]] : p, geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v.flat(), 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(v.flatMap(q => [q[eixo] / 1.6, (q[1] - y) / h * 1.4]), 2));
    Q.G.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, color: cor, side: THREE.DoubleSide }))); });
  const cume = new THREE.Mesh(new THREE.BoxGeometry(F[0] - E[0] + .2, .12, .18), new THREE.MeshBasicMaterial({ color: '#2e211d' })); cume.position.set((E[0] + F[0]) / 2, y + h, zm); Q.G.add(cume); }

// quintal com sprites do jogo: mata ao fundo, cerca, capim, moitas, terra batida, lenha e barraca (nada alto na frente da ação)
[[-10, -4], [-8, -9], [-2, -10], [4, -9], [7, -7], [10, -8], [13, -4], [-11, 2], [-10, 8], [14, -1]].forEach(([i, j], k) => k % 2 ? arvore(Q, i, j, 'verao', k) : Q.placa(k % 4 ? 'e_canadianhemlock_1_3' : 'e_virginiapine_1_3', i, j));
[[2, -6], [5, -4], [8, -5], [11, -2], [-8, 0], [-8, 4], [3, -7], [9, -3]].forEach(([i, j], k) => Q.placa(['f_bushes_1_101', 'f_bushes_1_108', 'f_bushes_1_64', 'f_bushes_1_67'][k % 4], i, j, { fz: .2 }));
for (let i = 3; i <= 12; i++) if (i !== 7) Q.parede('N', 'fencing_01_5', i, -2);
Q.chao(PISO.terra, 3, 2, 5, 4, { y: .016, seed: 5 });
for (let n = 0; n < 90; n++) { const i = -8 + (n * 37 % 220) / 10, k = -1 + (n * 53 % 120) / 10; if ((Math.abs(i - 4) < 2.2 && Math.abs(k - 3) < 2.2) || Math.abs(i + 5) < .8) continue;
  Q.placa(['e_newgrass_1_40', 'e_newgrass_1_41', 'e_newgrass_1_64', 'd_plants_1_29', 'd_generic_1_21', 'e_newgrass_1_65'][n % 6], i, k, { fz: .15 }); }
// entorno da casa: caminho de laje até a porta, jardim junto das paredes, caixa de correio, lixeiras e mata fechando o fundo
// (sem pilhas de tronco nem barraca: são peças de 2 quadrados e soltas ficam montadas errado)
Q.chao('floors_exterior_tilesandstone_01_0', -5, -1, -5, 5, { y: .02 });
[-6, -4, -3, -2, -1, 0, 1].forEach((i, k) => Q.placa(['f_bushes_1_105', 'd_plants_1_32', 'f_bushes_1_64', 'd_plants_1_33', 'f_bushes_1_96', 'd_plants_1_32', 'f_bushes_1_67'][k], i, -.7, { fz: .25 }));
[-5, -4, -3].forEach((n, k) => Q.placa(k % 2 ? 'd_plants_1_33' : 'd_plants_1_32', 2.1, n, { fz: .25 }));
Q.placa('trashcontainers_01_16', 2.5, -2.2, { fz: .3 }); Q.placa('trashcontainers_01_16', 3.1, -2.4, { fz: .3 });
Q.placa('street_decoration_01_18', -3.8, 4.6, { fz: .3 });
Q.placa('trash_01_18', -2.5, 5.5, { fz: .1 }); Q.placa('trash_01_18', 8, .5, { fz: .1 });
for (let n = 0; n < 26; n++) { const i = -13 + n * 1.15, k = -9 - (n * 7 % 4); n % 3 ? arvore(Q, i, k, 'verao', n) : Q.placa(n % 2 ? 'e_canadianhemlock_1_3' : 'e_virginiapine_1_3', i, k); }
[[-9, -5], [-10, -2], [-9, 1], [-11, 5], [6, -6], [9, -5], [12, -1], [11, 5]].forEach(([i, k], n) => n % 2 ? arvore(Q, i, k, 'verao', n) : Q.placa('e_virginiapine_1_3', i, k));
[[-8, -3], [-8, -1], [-7, 3], [4, -4], [7, -3], [10, 1], [9, 6], [-6, 6]].forEach(([i, k], n) => Q.placa(['f_bushes_1_105', 'f_bushes_1_96', 'f_bushes_1_108', 'f_bushes_1_101'][n % 4], i, k, { fz: .2 }));
const FOGUEIRA = Q.placa('camping_01_4', 4, 3);   // fogueira original do jogo (pedras + lenha acesa)

// chamas (sem o anel de pedras do sets.fire): cones + brasa de luz + fumaça
const flame = () => { const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.1, .44, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffb020' : '#ff5a1a', transparent: true, opacity: .9 })); m.position.set(Math.cos(i * 2.4) * .14, .22, Math.sin(i * 2.4) * .14); g.add(m); } return prop(g); };
const FL = Array.from({ length: 24 }, flame);
let nf = 0;
const chama = (x, z, f, k = 1, y = 0) => { if (k <= .03) return; const g = FL[nf++]; if (!g) return; g.visible = true; g.position.set(x, y, z);
  g.children.forEach((m, i) => { const s = k * (1 + Math.sin(f * .7 + i * 1.7 + nf) * .3); m.scale.set(k, s, k); m.position.y = .22 * s; });
  puff(x, y + .6 * k, z, (f + nf * 7) % 30, { n: 2, seed: nf, life: 30, size: .16 * k, rise: 1.3, color: '#4a423a', op: .45 }); };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: Math.PI / 2, clip: [name, lf, o.loop !== false] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const zClip = (z, name, lf, o = {}) => { pose(z, Object.assign({ clip: [name, lf, true] }, o)); PZ.apoiar(z, 0); };
const semS = () => { S.g.visible = false; };
const cozinha = f => { light('dawn'); clima('', 0); KC.show(); TARDE.set(f); clarao(0); tileLuz('#fff2e0'); };
const quintal = (k = 'day') => { TARDE.off(); FOGUEIRA.visible = false; light(k); clima('', 0); Q.show(); clarao(0); tileLuz(k === 'dawn' ? '#ffe6cc' : '#ffffff'); };
const FOG = K(8, .15), TOPO = 1.0;                       // boca do fogão (sprite appliances_cooking_01_13 em (8, 0))
const ESPALHA = [[8, 1], [7.2, .8], [8.9, 1.2], [7.6, 1.8], [8.6, 2.2], [6.6, 1.5], [9, 3], [6.8, 2.6]];
const z32 = (f, lf) => lf / Math.max(f, 1);

const TOMADAS = [
  // 0 — gancho: fogão aceso; a chama cresce e passa para o chão
  (lf, f, len, c) => { cozinha(f); const k = z32(len, lf); semS();
    chama(FOG.x, FOG.z, f, lerp(.35, 1.2, easeOut(k)), TOPO);
    if (k > .55) chama(K(8, 1).x, K(8, 1).z, f, clamp((k - .55) * 2.5));
    flashAt(FOG.x, 1.3, FOG.z + .4, '#ff9a40', 1.4 + Math.sin(f * .9) * .25, 5);
    camOn(c, FOG.x, FOG.z + .35, lerp(5.6, 4.8, easeOut(k)), .56); },
  // 1 — se espalha: um quadrado de cada vez
  (lf, f, len, c) => { cozinha(f); semS(); const k = z32(len, lf);
    chama(FOG.x, FOG.z, f, 1.2, TOPO);
    ESPALHA.forEach(([i, j], n) => { const p = K(i, j); chama(p.x, p.z, f, clamp((k - n * .105) * 7)); });
    flashAt(K(7.8, 1.4).x, 1.2, K(7.8, 1.4).z, '#ff7a2a', 1.8 + Math.sin(f * .9) * .3, 7);
    camOn(c, K(7.9, 1.4).x, K(7.9, 1.4).z, lerp(6.4, 7.6, easeOut(k)), .56); },
  // 2 — o aviso do jogo: ele anda até o fogão e a chama apaga quando chega
  (lf, f, len, c) => { cozinha(f); const a = K(6.2, 1.8), b = K(7.1, 1.0), q = rota([[a.x, a.z], [b.x, b.z]], lf / 30, VEL.s_walk);
    if (q.fim) clip('s_idle', lf, { x: q.x, z: q.z, ry: face(q.x, q.z, FOG.x, FOG.z) }); else clip('s_walk', lf, { x: q.x, z: q.z, ry: q.ry });
    chama(FOG.x, FOG.z, f, .6 * (1 - clamp((lf - len * .62) / 14)), TOPO);
    puff(FOG.x, 1.1, FOG.z, lf - Math.round(len * .62), { n: 5, seed: 4, life: 34, size: .14, rise: .8, color: '#9a958c' });
    camOn(c, K(7.4, .9).x, K(7.4, .9).z, lerp(6.8, 6.0, easeOut(z32(len, lf))), .56); },
  // 3 — zumbi em chamas anda e deixa fogo no caminho; outro zumbi vem atrás
  (lf, f, len, c) => { quintal('dawn'); semS(); const a = Qa(6, 2), V = .55, x = a.x - V * lf / 30;
    zClip(Z[0], 'z_walk', f * (V / .85), { x, z: a.z, ry: -Math.PI / 2 });
    chama(x, a.z + .1, f, .8, .45); chama(x + .05, a.z - .05, f, .55, 1.05);
    for (let n = 0; n < 6; n++) { const t0 = n * 24 - 30; if (lf > t0) chama(a.x - V * t0 / 30 + .25, a.z + (n % 2 ? .12 : -.12), f, .7 * clamp((lf - t0) / 18)); }
    [[2, 3.6, -1.2], [3, 6.5, -.4], [4, -1.5, 3.2]].forEach(([n, dx, dz]) => zClip(Z[n], 'z_walk', f * (V / .85) + n * 11, { x: x + dx, z: a.z + dz, ry: -Math.PI / 2 }));
    zClip(Z[1], 'z_walk2', f * (V / .85) + 17, { x: x + 2.4, z: a.z + .9, ry: -Math.PI / 2 });
    flashAt(x, 1.2, a.z, '#ff8a30', 1.8, 6);
    camOn(c, x + .6, a.z, lerp(6.8, 5.8, easeOut(z32(len, lf))), .62); },
  // 4 — extintor: de frente para o fogo; a fumaça branca sobe e as chamas somem
  (lf, f, len, c) => { cozinha(f); const p = K(6.9, 1.6), alvo = K(8, 1.1), t0 = Math.round(len * .52), fim = clamp((lf - t0) / 50);
    clip('s_idle', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, alvo.x, alvo.z) });
    [[8, 1], [8.7, 1.4], [7.9, 1.9]].forEach(([i, j]) => { const q = K(i, j); chama(q.x, q.z, f, .85 * (1 - fim)); });
    if (lf > t0) for (let n = 0; n < 4; n++) puff(alvo.x + n * .2 - .3, .25, alvo.z + (n % 2) * .4, (lf - t0 + n * 7) % 28, { n: 3, seed: n + 11, life: 28, size: .24, rise: .6, color: '#eef2f4', op: .8 * (1 - clamp((lf - t0 - 60) / 20)) });
    camOn(c, K(7.7, 1.2).x, K(7.7, 1.2).z, lerp(6.4, 5.8, easeOut(z32(len, lf))), .55); },
  // 5 — sem extintor: foco no chão, ele parado diante do fogo; os materiais entram na tela
  (lf, f, len, c) => { cozinha(f); const p = K(6.9, 1.6), alvo = K(8, 1.3);
    clip('s_idle', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, alvo.x, alvo.z) });
    chama(alvo.x, alvo.z, f, .75); chama(alvo.x + .5, alvo.z + .4, f, .55);
    flashAt(alvo.x, 1, alvo.z, '#ff9a40', 1.2, 5);
    camOn(c, K(7.6, 1.3).x, K(7.6, 1.3).z, lerp(5.8, 6.6, easeOut(z32(len, lf))), .55); },
  // 6 — fogueira: 3 pedras, uma a uma; depois acende
  (lf, f, len, c) => { quintal('dawn'); const p = Qa(4, 3), k = z32(len, lf);
    clip('s_sneakidle', lf, { x: p.x - 1.0, z: p.z + .3, ry: face(p.x - 1.0, p.z + .3, p.x, p.z) });
    if (k > .3) { FOGUEIRA.visible = true; flashAt(p.x, .6, p.z, '#ff9a40', 1.3 + Math.sin(f * .9) * .3, 5); puff(p.x, .45, p.z, f % 30, { n: 2, seed: 9, life: 30, size: .12, rise: 1.2, color: '#6d665d', op: .35 }); }
    camOn(c, p.x - .4, p.z + .1, lerp(4.8, 3.8, easeOut(k)), .55); },
  // 7 — fecho: a câmera abre e mostra a fogueira longe da casa
  (lf, f, len, c) => { quintal('dawn'); const p = Qa(4, 3), k = easeOut(z32(len, lf));
    clip('s_idle', lf, { x: p.x - 1.1, z: p.z + .4, ry: face(p.x - 1.1, p.z + .4, p.x, p.z) });
    FOGUEIRA.visible = true; flashAt(p.x, .6, p.z, '#ff9a40', 1.3 + Math.sin(f * .9) * .3, 5); puff(p.x, .45, p.z, f % 30, { n: 2, seed: 9, life: 30, size: .12, rise: 1.2, color: '#6d665d', op: .35 });
    camOn(c, lerp(p.x - .5, p.x - 2.6, k), lerp(p.z, p.z - 2.2, k), lerp(5.6, 13.5, k), lerp(.52, .5, k)); },
];
run(TOMADAS.map(fn => (...a) => { nf = 0; return fn(...a); }));
