// Capas v3: cena 3D isolada (sem chão), fundo preto/branco para recorte por diferença (?c=07&bg=0|1)
import './capas/roupa63.js';   // antes do engine: roupa do EP63
import './capas/roupa64.js';   // e a do EP64
import './capas/roupa65.js';   // e a do EP65
import './capas/roupa66.js';   // e a do EP66
import './capas/roupa68.js';   // e a do EP68
import './capas/roupa69.js';   // e a do EP69
import './capas/roupa70.js';   // e a do EP70
import './capas/roupa74.js';   // e a do EP74
import './capas/roupa75.js';   // e a do EP75
import { THREE, PZ, scene, cam, setCam, frame, draw, pose, S, Z, light, puff, sparks, burst, hitFx, waves, gen, dust, strike, swoosh, flashAt, prop, box, U } from './engine.js';
import { cena } from './tiles.js';
import { fire, potAt, pot, FIRE as FIRE_, inHand, rain } from './sets.js';
import { moscas, cheiro } from './animacoes.js';
import { ik, gira } from './empunhar.js';
const { R, clamp, lerp } = U;
const q = new URLSearchParams(location.search), SW = +(q.get('sw') || .15), C = q.get('c') || '08', BG = q.get('bg') === '1' ? '#ffffff' : '#000000';
const LX = -150, LZ = 150;                              // longe de tudo: nada do mundo aparece
const A = (x, z) => [LX + x, LZ + z];
// recebe sombra (só a sombra aparece)
const catcher = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .42 }));
catcher.rotation.x = -Math.PI / 2; catcher.position.set(LX, .005, LZ); catcher.receiveShadow = true; scene.add(catcher);
const hand = (h = S) => { h.g.updateMatrixWorld(true); return new THREE.Vector3(0, h.pz ? -h.pz.hand : -.36, .05).applyMatrix4(h.aR.el.matrixWorld); };
const OFF = (a, b, c) => { const o = new URLSearchParams(location.search).get('o'); return o ? o.split(',').map(Number) : [a, b, c]; };
const icon = (n, s) => { const o = prop(PZ.icon3d(n, s)); scene.add(o); return o; };
const face = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz);
// planta de tomate (mesmo desenho do ep12)
const leafGeo = new THREE.IcosahedronGeometry(.2, 0), fruitGeo = new THREE.SphereGeometry(.075, 10, 8);
function plant(x, z, seed, fruit = 1) { const g = prop(new THREE.Group()), m = new THREE.MeshLambertMaterial({ color: '#4f8a2e', flatShading: true });
  for (let i = 0; i < 6; i++) { const piv = new THREE.Group(); piv.rotation.y = i / 6 * 6.283 + R(seed + i); const l = new THREE.Mesh(leafGeo, m); l.scale.set(1.3, .35, .7); l.position.set(.17, .12 + (i % 2) * .08, 0); l.castShadow = true; piv.add(l); g.add(piv); }
  const fm = new THREE.MeshLambertMaterial({ color: '#d8261c' });
  for (let i = 0; i < 4 * fruit; i++) { const f = new THREE.Mesh(fruitGeo, fm); f.position.set(Math.cos(i * 1.7) * .17, .22 + (i % 2) * .1, Math.sin(i * 1.7) * .17); f.castShadow = true; g.add(f); }
  g.visible = true; g.position.set(x, .06, z); g.scale.setScalar(1.25); return g; }

// enquadra automaticamente: humanos (pontos do corpo) + objetos (caixa) ocupando ~fill da tela
function fit(list, fill = .94, dy = 0) { const P = [];
  for (const o of list) { if (o.g && o.neck) { o.g.updateMatrixWorld(true); const p = o.g.position, hd = o.neck.getWorldPosition(new THREE.Vector3());
      for (const [a, b] of [[.6, 0], [-.6, 0], [0, .6], [0, -.6]]) { P.push(new THREE.Vector3(p.x + a, 0, p.z + b)); P.push(new THREE.Vector3(hd.x + a, hd.y + .35, hd.z + b)); } }
    else { const bx = new THREE.Box3().setFromObject(o); if (!bx.isEmpty()) for (let i = 0; i < 8; i++) P.push(new THREE.Vector3(i & 1 ? bx.max.x : bx.min.x, i & 2 ? bx.max.y : bx.min.y, i & 4 ? bx.max.z : bx.min.z)); } }
  const c = new THREE.Box3().setFromPoints(P).getCenter(new THREE.Vector3());
  setCam(c.x, c.z, 10, c.y, { still: 1 }); cam.updateMatrixWorld(true);
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9; P.forEach(p => { const v = p.clone().project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); });
  const h = 10 * Math.max(y1 - y0, (x1 - x0) * .92) / (2 * fill);
  const r = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), u = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
  const w0 = 10 * .86 * 1080 / 1920, h0 = 10 * .86, t = c.clone().addScaledVector(r, (x0 + x1) / 2 * w0 / 2).addScaledVector(u, (y0 + y1) / 2 * h0 / 2 - dy * h * .86);
  setCam(t.x, t.z, h, t.y, { still: 1 }); cam.updateMatrixWorld(true); let a = 9, b = -9; P.forEach(p => { const v = p.clone().project(cam); a = Math.min(a, v.x); b = Math.max(b, v.x); }); console.warn('fit', x0.toFixed(2), x1.toFixed(2), '->', a.toFixed(2), b.toFixed(2)); }


// parede com janela e tábuas (EP02)
const WALL = prop(new THREE.Group());
{ const c = '#c9b48a'; const add = (w, h, d, col, px, py, pz) => { const b = box(w, h, d, col); b.position.set(px, py, pz); b.castShadow = true; b.receiveShadow = true; WALL.add(b); };
  add(.75, 2.4, .2, c, -1.05, 1.2, 0); add(.75, 2.4, .2, c, 1.05, 1.2, 0); add(1.35, .9, .2, c, 0, .45, 0); add(1.35, .5, .2, c, 0, 2.15, 0);
  add(1.35, 1.0, .05, '#1a1d22', 0, 1.4, -.05);
  [[1.55, .12], [1.5, -.1]].forEach(([y, r], i) => { const p = box(1.7, .2, .07, '#9a6a3a'); p.position.set(0, y - i * .38, .14); p.rotation.z = r; p.castShadow = true; WALL.add(p); }); }
WALL.rotation.y = Math.PI / 4;
const PLK2 = new THREE.Group(); WALL.add(PLK2); PLK2.visible = false;
[[1.78, -.06], [1.02, .08]].forEach(([y, r]) => { const p = box(1.7, .2, .07, '#8a5e34'); p.position.set(0, y, .16); p.rotation.z = r; p.castShadow = true; PLK2.add(p); });
// cocho com ração e cocho com água + cerca (EP16)
const TROUGH = prop(new THREE.Group());
{ [[0, 0, '#c9a35a'], [1.2, .5, '#4a86b8']].forEach(([px, pz, c]) => { const t = box(1, .35, .45, '#5a4028'); t.position.set(px, .18, pz); t.castShadow = true; TROUGH.add(t); const f = box(.9, .04, .36, c); f.position.set(px, .36, pz); TROUGH.add(f); });
  for (let i = 0; i < 6; i++) { const p = box(.1, .9, .1, '#6a4a2a'); p.position.set(-.8 + i * .55, .45, -.9); p.castShadow = true; TROUGH.add(p); }
  [.35, .75].forEach(y => { const r = box(2.85, .06, .05, '#7a5a34'); r.position.set(.57, y, -.9); TROUGH.add(r); }); TROUGH.rotation.y = .3; }
// geladeira simples (EP06)
const FRIDGE = prop(new THREE.Group());
{ const b = box(.8, 1.8, .7, '#e8e6de'); b.position.y = .9; b.castShadow = true; FRIDGE.add(b); const l = box(.82, .03, .72, '#b8b6ae'); l.position.y = 1.3; FRIDGE.add(l);
  [[.5, 1.55], [.5, .95]].forEach(([h, y]) => { const hd = box(.04, h * .5, .05, '#8a8a8a'); hd.position.set(.3, y, .37); FRIDGE.add(hd); }); }
const CAN = prop(PZ.itemModel('gascan')); scene.add(CAN);
const CAPA43_RY = +(new URLSearchParams(location.search).get('ry') ?? 3.0);
const SC = {
  // 76 Apocalipse ou Surto: roupa de inverno do vídeo, golpe de Taco de Beisebol do jogo e dois zumbis juntos (o Surto acerta até dois)
  '76': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_attackbat');
    PZ.vestir(S, 'capa76_c', 'M_jacket', 'jacket_sheepskin', {}); PZ.chapeu(S, 'capa76_h', 'woolyhat', 'woolyhat_white', '#a8443a');
    const pele = S.pz.meshes.body.material, roupa = PZ.corpo(S, [['clothingjeanstint', '#2b3040'], ['tshirt_white', '#d9d4c5'], 'armyboots'], ['leftarm', 'rightarm']);
    if (pele.emissiveMap === pele.map) pele.emissiveMap = roupa; pele.map = roupa; pele.needsUpdate = true; if (S.pz.meshes.wear0) S.pz.meshes.wear0.visible = false; if (S.pz.meshes.hair) S.pz.meshes.hair.visible = false;
    const bt = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_bat', 'baseballbat')); bt.visible = true;
    const ax = x + N('ax', 1.45), az = z + N('az', -.35), bx = x + N('bx', -.35), bz = z + N('bz', 1.45);
    pose(S, { x, z, ry: N('ry', face(x, z, (ax + bx) / 2, (az + bz) / 2)), clip: ['s_attackbat', N('f', 4), false] }); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    pose(Z[1], { x: ax, z: az, ry: face(ax, az, x, z), ph: .4, amp: .3, attack: .45 });
    pose(Z[4], { x: bx, z: bz, ry: face(bx, bz, x, z), ph: 2.1, amp: .3, attack: .35 });
    fit([S, Z[1], Z[4]], N('fill', .84)); },
  // 75 Nenhum traço dá Soldagem: roupa do vídeo, de perfil, Maçarico do jogo na mão soldando a Chapa de Aço do jogo
  '75': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_blowtorch'); window.__JOGO = true;
    const o = (await import('./assets/pz/itens/Material.js')).default; await PZ.addModelos({ mesh: { metalsheet: o.mesh.metalsheet }, tex: o.tex.metalsheet ? { metalsheet: o.tex.metalsheet } : {} });
    const ry = N('ry', -.55), W = THREE.Vector3;
    const tc = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_blowtorch')); tc.visible = true;
    pose(S, { x, z, ry, clip: ['s_blowtorch', N('f', 12), true] }); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    const me = PZ.propMesh('metalsheet'), sh = new THREE.Group(), g = new THREE.Group(); sh.add(me); g.add(sh); me.visible = true; scene.add(g);
    let s = new THREE.Box3().setFromObject(sh, true).getSize(new W());
    if (s.y <= s.x && s.y <= s.z) sh.rotation.x = Math.PI / 2; else if (s.x <= s.z) sh.rotation.y = Math.PI / 2;
    s = new THREE.Box3().setFromObject(sh, true).getSize(new W()); g.scale.setScalar(N('cm', 1.05) / Math.max(s.x, s.y));
    g.rotation.y = ry; const d = N('d', .62); g.position.set(x + Math.sin(ry) * d, 0, z + Math.cos(ry) * d);
    const c = new THREE.Box3().setFromObject(g, true).getCenter(new W()); g.position.y += N('h', 1.05) - c.y; g.updateMatrixWorld(true);
    S.g.updateMatrixWorld(true); const tip = new THREE.Box3().setFromObject(tc, true).getCenter(new W()); tip.x += Math.sin(ry) * .12; tip.z += Math.cos(ry) * .12;
    const fag = new THREE.Vector3(g.position.x - Math.sin(ry) * .04, tip.y + N('sh', .05), g.position.z - Math.cos(ry) * .04);
    for (let i = 0; i < 46; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.008, .008, .06), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ffc04a' : '#fff6c8' })); const a = i * 2.4, r = .04 + (i % 9) * .022, up = Math.sin(i * 1.7) * r;
      m.position.set(fag.x + Math.cos(a) * r * .6 - Math.sin(ry) * r * .4, fag.y + up, fag.z + Math.sin(a) * r * .6 - Math.cos(ry) * r * .4); m.lookAt(fag); scene.add(m); }
    flashAt(fag.x - Math.sin(ry) * .1, fag.y, fag.z - Math.cos(ry) * .1, '#bfe0ff', N('fl', 2.4), 4);
    fit([S, g], N('fill', .9)); },
  // 74 Outro zumbi, mordida tripla: roupa do vídeo, golpe de taco no meio do arco e dois zumbis juntos à frente
  '74': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_attackbat');
    const bt = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_bat', 'baseballbat')); bt.visible = true;
    const ax = x + N('ax', 1.45), az = z + N('az', -.35), bx = x + N('bx', -.35), bz = z + N('bz', 1.45);
    pose(S, { x, z, ry: N('ry', face(x, z, (ax + bx) / 2, (az + bz) / 2)), clip: ['s_attackbat', N('f', 4), false] }); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    pose(Z[1], { x: ax, z: az, ry: face(ax, az, x, z), ph: .4, amp: .3, attack: .45 });
    pose(Z[4], { x: bx, z: bz, ry: face(bx, bz, x, z), ph: 2.1, amp: .3, attack: .35 });
    fit([S, Z[1], Z[4]], N('fill', .84)); },
  // 73 Dois ícones, um quarto do golpe (B42.22): roupa do vídeo, golpe de Taco de Beisebol do jogo no meio do arco
  '73': async () => { const [x, z] = A(0, 0), cl = q.get('clip') || 's_attackbat'; await PZ.addClips(cl);
    const bt = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_bat', 'baseballbat')); bt.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .5), clip: [cl, +(q.get('f') || 4), false] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    fit([S], +(q.get('fill') ?? .82)); },
  // 70 Batata de julho (B42.22): roupa de horta do vídeo (capas/roupa70.js), mostrando o Pacote de Sementes de Batata do jogo
  '70': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_idleeating1hand'); window.__JOGO = true;
    await PZ.addModelos((await import('./assets/pz/itens/Gardening.js')).default); const { umaLuz, sombras } = await import('./cenarios.js');
    const ESC = PZ.fatorJogo(), k = 1.47 / 1.78 * ESC, W = THREE.Vector3, caixa = o => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o, true); };
    pose(S, { x, z, ry: N('ry', .55), clip: ['s_idleeating1hand', N('fr', 150), true] }); S.g.scale.setScalar(ESC); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    // pacote em pé entre os dedos: gira o item, nunca o punho
    const me = PZ.propMesh('potatoseedbag_ground'), g = new THREE.Group(); g.add(me); me.visible = true; scene.add(g); { const s = caixa(g).getSize(new W()); me.scale.multiplyScalar(.26 * k * N('cm', 1.3) / Math.max(s.x, s.y, s.z)); }
    S.g.updateMatrixWorld(true); const B = S.pz.bones, m = new W(), d = ['Bip01_L_Finger0', 'Bip01_L_Finger1'].filter(n => B[n]); d.forEach(n => m.add(B[n].getWorldPosition(new W()))); if (d.length) m.divideScalar(d.length); else B.Bip01_L_Hand.getWorldPosition(m);
    g.rotation.set(N('gx', 0), N('gy', .8), N('gz', 0)); g.position.add(m.sub(caixa(g).getCenter(new W()))).add(new W(N('mx', 0), N('my', .05), N('mz', 0)));
    umaLuz(S.g); sombras(S.g); umaLuz(g); sombras(g);
    fit([S, g], N('fill', .95)); },
  // 69 Ovo que não vira pintinho (B42.22): roupa do vídeo (capas/roupa69.js), o Ovo do jogo erguido na palma e o Pintinho do jogo no chão ao lado
  '69': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_idleeating1hand'); window.__JOGO = true;
    await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default); const { umaLuz, sombras } = await import('./cenarios.js');
    const ESC = PZ.fatorJogo(), k = 1.47 / 1.78 * ESC, W = THREE.Vector3, caixa = o => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o, true); };
    pose(S, { x, z, ry: N('ry', .55), clip: ['s_idleeating1hand', N('fr', 150), true] }); S.g.scale.setScalar(ESC); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    // ovo entre os dedos: gira o item, nunca o punho
    const me = PZ.propMesh('egg'), g = new THREE.Group(); g.add(me); me.visible = true; scene.add(g); { const s = caixa(g).getSize(new W()); me.scale.multiplyScalar(.14 * k * N('cm', 1.7) / Math.max(s.x, s.y, s.z)); }
    S.g.updateMatrixWorld(true); const B = S.pz.bones, m = new W(), d = ['Bip01_L_Finger0', 'Bip01_L_Finger1'].filter(n => B[n]); d.forEach(n => m.add(B[n].getWorldPosition(new W()))); if (d.length) m.divideScalar(d.length); else B.Bip01_L_Hand.getWorldPosition(m);
    g.rotation.set(N('gx', 0), N('gy', .8), N('gz', 0)); g.position.add(m.sub(caixa(g).getCenter(new W()))).add(new W(N('mx', 0), N('my', .06), N('mz', 0)));
    const pt = PZ.animalPZ('A_chick', 1.94 * .74 * N('pe', 2.2)); scene.add(pt); pt.position.set(x + N('px', .75), 0, z - N('pz', .35)); pt.rotation.y = N('py', -.3); PZ.animalClip(pt, 'chick_idle', 10); pt.updateMatrixWorld(true); pt.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); });
    umaLuz(S.g); sombras(S.g); umaLuz(g); sombras(g); umaLuz(pt); sombras(pt);
    fit([S, g, pt], N('fill', .95)); },
  // 68 Conserva que nasce podre (B42.22): roupa de horta do vídeo (capas/roupa68.js), erguendo o Pote de Tomates do jogo
  '68': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_idleeating1hand'); window.__JOGO = true;
    await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default); const { umaLuz, sombras } = await import('./cenarios.js');
    const ESC = PZ.fatorJogo(), k = 1.47 / 1.78 * ESC, W = THREE.Vector3, caixa = o => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o, true); };
    pose(S, { x, z, ry: N('ry', .55), clip: ['s_idleeating1hand', N('fr', 150), true] }); S.g.scale.setScalar(ESC); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    // pote em pé entre os dedos: gira o item, nunca o punho
    const me = PZ.propMesh('jarfoodtomatoes_ground'), g = new THREE.Group(); g.add(me); me.visible = true; scene.add(g); { const s = caixa(g).getSize(new W()); me.scale.multiplyScalar(.26 * k * N('cm', 1.3) / Math.max(s.x, s.y, s.z)); }
    S.g.updateMatrixWorld(true); const B = S.pz.bones, m = new W(), d = ['Bip01_L_Finger0', 'Bip01_L_Finger1'].filter(n => B[n]); d.forEach(n => m.add(B[n].getWorldPosition(new W()))); if (d.length) m.divideScalar(d.length); else B.Bip01_L_Hand.getWorldPosition(m);
    g.rotation.set(N('gx', 0), N('gy', .8), N('gz', 0)); g.position.add(m.sub(caixa(g).getCenter(new W()))).add(new W(N('mx', 0), N('my', .05), N('mz', 0)));
    umaLuz(S.g); sombras(S.g); umaLuz(g); sombras(g);
    fit([S, g], N('fill', .95)); },
  // 66 Quarenta carnes no freezer (B42.22): geladeira do jogo com o freezer aberto e cheio de Carne Bovina, como no EP66 (mesma caixa oca), e ele
  // tirando uma carne (Loot:high); roupa do vídeo (capas/roupa66.js)
  '66': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_idleeating1hand'); window.__JOGO = true;
    await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default); const { umaLuz, sombras } = await import('./cenarios.js');
    const M3 = await (await fetch('./assets/tiles/moveis3d.json')).json(), GELA = 'appliances_refrigeration_01_0', MD = M3.modelos[GELA], ESC = PZ.fatorJogo(), Y0 = .06, YD = 1.075, Y1 = 1.52, F0 = MD.caixas[0][6], W = .9, H = Y1 - YD, e = .04;
    const tex = await new THREE.TextureLoader().loadAsync(MD.tex); tex.colorSpace = THREE.SRGBColorSpace; const mt = (c, o) => new THREE.MeshBasicMaterial({ color: c, map: tex, side: THREE.DoubleSide, ...o }), mat = mt('#b8b8b8', { alphaTest: .5 }), claro = mt('#dfe9ee');
    const g = new THREE.Group(), cx = (gr, m, [w, h, p, a, b, c, faces]) => { const geo = new THREE.BoxGeometry(w, h, p).translate(a, b, c), uv = geo.attributes.uv; faces.forEach(([u0, v0, u1, v1], f) => { for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0)); }); gr.add(new THREE.Mesh(geo, m)); };
    const corta = (y0, y1) => F0.map((f, i) => i === 2 || i === 3 ? f : [f[0], f[1] + (y0 - Y0) / (Y1 - Y0) * (f[3] - f[1]), f[2], f[1] + (y1 - Y0) / (Y1 - Y0) * (f[3] - f[1])]), up = corta(YD, Y1), ym = YD + (H - e) / 2;
    cx(g, mat, [.9, YD - Y0, .72, 0, (YD + Y0) / 2, -.08, corta(Y0, YD)]); cx(g, mat, MD.caixas[1]); cx(g, mat, [W, e, .66, 0, Y1 - e / 2, -.11, up]); cx(g, mat, [e, H - e, .66, -W / 2 + e / 2, ym, -.11, up]); cx(g, mat, [e, H - e, .66, W / 2 - e / 2, ym, -.11, up]); cx(g, mat, [W, H - e, e, 0, ym, -.42, up]);
    for (const c of [[W - 2 * e, H - e, .01, 0, ym, -.395], [.01, H - e, .6, -W / 2 + e + .006, ym, -.1], [.01, H - e, .6, W / 2 - e - .006, ym, -.1], [W - 2 * e, .01, .6, 0, YD + .006, -.1]]) cx(g, claro, [...c, Array(6).fill(up[0])]);
    const po = new THREE.Group(); cx(po, mat, [W, H, .06, -.45, YD + H / 2, 0, up]); cx(po, claro, [W - .1, H - .08, .012, -.45, YD + H / 2, -.034, Array(6).fill(up[0])]); po.position.set(.45, 0, .25); po.rotation.y = N('porta', 152) * Math.PI / 180; g.add(po);
    const carne = lado => { const m = PZ.itemModel('beef'), s = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()); m.scale.multiplyScalar(lado / Math.max(s.x, s.y, s.z)); const c = new THREE.Group(); c.add(m); return c; };
    for (const [y, l] of [[0, 6], [1, 5], [2, 4]]) for (let i = 0; i < l; i++) { const c = carne(.29); c.rotation.y = (80 + ((i * 37 + y * 53) % 50) - 25) * Math.PI / 180; g.add(c); c.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c, true); c.position.set(-.26 + (i % 3) * .26 + (y % 2) * .05, YD + .012 + y * .098 - b.min.y, -.27 + Math.floor(i / 3) * .27); }
    g.position.set(x + N('gx', .55), 0, z + N('gz', -.66)); scene.add(g);
    pose(S, { x, z, ry: N('ry', .85), clip: ['s_idleeating1hand', N('fr', 112), true] }); S.g.scale.setScalar(ESC); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0); PZ.sync(S); S.g.updateMatrixWorld(true);
    const B = S.pz.bones, d = ['Bip01_L_Finger0', 'Bip01_L_Finger1'].filter(n => B[n]), m = d.reduce((p, n) => p.add(B[n].getWorldPosition(new THREE.Vector3())), new THREE.Vector3()).divideScalar(d.length || 1), c = carne(N('cm', .23)); c.rotation.set(N('cx', 0), N('cy', .6), N('cz', 0)); scene.add(c); c.updateMatrixWorld(true); m.sub(new THREE.Box3().setFromObject(c, true).getCenter(new THREE.Vector3())); c.position.add(m).add(new THREE.Vector3(N('mx', 0), N('my', .09), N('mz', 0)));
    umaLuz(g); sombras(g); sombras(S.g); umaLuz(S.g); umaLuz(c); sombras(c); fit([g, S], N('fill', .92)); },
  // 64 Quatro em dez com veneno (B42.22): prestes a morder o cogumelo (Eat do jogo, o mesmo da T3), no toco com os outros tipos colhidos; roupa do vídeo
  // (capas/roupa64.js); cogumelos do jogo na medida real do corpo, como no EP64 (tamanhoReal)
  '64': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v), ry = N('ry', .785); await PZ.addClips('s_idleeating1hand'); window.__JOGO = true;
    await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default);
    const { montarSandbox } = await import('./cena.js'), { umaLuz, sombras } = await import('./cenarios.js');
    const cat = Object.fromEntries((await (await fetch('./catalogo/catalogo.json')).json()).itens.map(i => [i.id, i])), W = THREE.Vector3;
    const obj = (uid, item, ox = 0, oz = 0, rot = 0) => ({ uid, item, categoria: item.split('.')[0], x: ox, z: oz, andar: 0, rot, w: 1, d: 1 });
    const bx = x + N('tx', .72), bz = z + N('tz', -.1), COG = [['mushroomgeneric1', -.16, .12, .17], ['mushroomgeneric4', .17, .1, .15], ['mushroomgeneric5', .02, -.16, .18], ['mushroomgeneric7', .0, .24, .15]];
    const M = await montarSandbox({ pisos: [], paredes: [], objetos: [obj('toco', 'vegetacao.e_stumps_JUMBOXXL_11'), ...COG.map(([m], i) => obj('g' + i, 'objeto.' + m, 0, 0, i * 70))] }, cat, { x: bx - .5, z: bz - .5 });
    const O = u => M.C.G.children.find(o => o.userData.uid === u), caixa = o => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o, true); }, ESC = PZ.fatorJogo(), toco = O('toco');
    toco.scale.multiplyScalar(ESC * N('te', .8)); toco.position.y -= caixa(toco).min.y; const topo = caixa(toco).max.y - N('tq', .03), k = 1.47 / 1.78 * ESC;   // metros reais → mundo da capa
    COG.forEach(([, dx, dz, m], i) => { const o = O('g' + i), s = caixa(o).getSize(new W()); o.scale.multiplyScalar(m * k * N('cg', 1) / Math.max(s.x, s.y, s.z)); const b = caixa(o), c = b.getCenter(new W()); o.position.add(new W(bx + dx - c.x, topo - b.min.y, bz + dz - c.z)); });
    pose(S, { x, z, ry, clip: ['s_idleeating1hand', N('fr', 112), true] }); S.g.scale.setScalar(ESC); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    // cogumelo entre os dedos, chapéu para cima e à frente da boca; gira o item, nunca o punho
    const me = PZ.propMesh('mushroomgeneric1_hand'), g = new THREE.Group(); g.add(me); me.visible = true; me.material.side = THREE.DoubleSide; scene.add(g); { const s = caixa(g).getSize(new W()); me.scale.multiplyScalar(.18 * k * N('cm', 1) / Math.max(s.x, s.y, s.z)); }
    S.g.updateMatrixWorld(true); const B = S.pz.bones, d = ['Bip01_L_Finger0', 'Bip01_L_Finger1'].filter(n => B[n]), m = d.reduce((p, n) => p.add(B[n].getWorldPosition(new W())), new W()).divideScalar(d.length || 1); if (!d.length) B.Bip01_L_Hand.getWorldPosition(m);
    g.rotation.set(N('gx', 0), N('gy', 0), N('gz', 0)); const c = caixa(g).getCenter(new W()); g.position.add(m.sub(c)).add(new W(N('mx', 0), N('my', .05), N('mz', 0)));
    umaLuz(M.C.G); sombras(M.C.G); sombras(S.g); umaLuz(S.g); sombras(g);
    fit([toco, S], N('fill', .95)); },
  // 65 Ensopado que deixa triste (B42.22): roupa de cozinha do vídeo (capas/roupa65.js), Lata de Milho (Aberta) do jogo erguida na mão esquerda
  // (clipe s_idleeating1hand), Panela de Sopa do jogo no Fogão Antigo ao lado dele
  '65': async () => { const [x, z] = A(0, 0), N = (k, v) => +(q.get(k) ?? v); await PZ.addClips('s_idleeating1hand'); window.__JOGO = true;
    for (const c of ['Food', 'Cooking']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    const { montarSandbox } = await import('./cena.js'), { umaLuz, sombras } = await import('./cenarios.js');
    const cat = Object.fromEntries((await (await fetch('./catalogo/catalogo.json')).json()).itens.map(i => [i.id, i])), W = THREE.Vector3;
    const obj = (uid, item) => ({ uid, item, categoria: item.split('.')[0], x: 0, z: 0, andar: 0, rot: 0, w: 1, d: 1 });
    const bx = x + N('tx', .6), bz = z + N('tz', -.1);
    const M = await montarSandbox({ pisos: [], paredes: [], objetos: [obj('fogao', 'movel.appliances_cooking_01_17'), obj('panela', 'objeto.cookingpotsoup_ground')] }, cat, { x: bx - .5, z: bz - .5 });
    const O = u => M.C.G.children.find(o => o.userData.uid === u), caixa = o => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o, true); }, ESC = PZ.fatorJogo(), k = 1.47 / 1.78 * ESC;
    const poe = (o, y, cx, cz) => { const b = caixa(o), c = b.getCenter(new W()); o.position.add(new W(cx - c.x, y - b.min.y, cz - c.z)); }, fogao = O('fogao'), panela = O('panela');
    fogao.scale.multiplyScalar(ESC * N('fe', .75)); poe(fogao, 0, bx, bz); { const s = caixa(panela).getSize(new W()); panela.scale.multiplyScalar(N('pm', .5) * k / Math.max(s.x, s.y, s.z)); } panela.rotation.y = N('pr', 2.4); const px = bx + N('px', -.19), pz = bz + N('pz', -.23);
    // a malha do fogão é a caixa da figura inteira (com a chaminé): o tampo fica a py da altura dela, e a panela é desenhada por cima
    poe(panela, caixa(fogao).max.y * N('py', .25), px, pz); let limpo = false; panela.traverse(o => { if (o.isMesh) { o.renderOrder = 5; if (!limpo) { limpo = true; o.onBeforeRender = r => r.clearDepth(); } } });
    pose(S, { x, z, ry: N('ry', .95), clip: ['s_idleeating1hand', N('fr', 150), true] }); S.g.scale.setScalar(ESC); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0); PZ.sync(S);
    // lata em pé entre os dedos: gira o item, nunca o punho
    const me = PZ.propMesh('canopencorn'), g = new THREE.Group(); g.add(me); me.visible = true; me.material.side = THREE.DoubleSide; scene.add(g); { const s = caixa(g).getSize(new W()); me.scale.multiplyScalar(.17 * k * N('cm', 1.3) / Math.max(s.x, s.y, s.z)); }
    S.g.updateMatrixWorld(true); const B = S.pz.bones, m = new W(), d = ['Bip01_L_Finger0', 'Bip01_L_Finger1'].filter(n => B[n]); d.forEach(n => m.add(B[n].getWorldPosition(new W()))); if (d.length) m.divideScalar(d.length); else B.Bip01_L_Hand.getWorldPosition(m);
    g.rotation.set(N('gx', 0), N('gy', .8), N('gz', 0)); g.position.add(m.sub(caixa(g).getCenter(new W()))).add(new W(N('mx', 0), N('my', .03), N('mz', 0)));
    umaLuz(M.C.G); sombras(M.C.G); sombras(S.g); umaLuz(S.g); sombras(g); panela.traverse(o => { o.castShadow = false; });
    fit([fogao, panela, S], N('fill', .95)); },
  // 63 A revista vale um nível (B42.22): roupa de ferreiro do vídeo (capas/roupa63.js), Martelo de Ferreiro do jogo erguido no clipe de forja do
  // jogo (s_idlehammer_surface), Revista do jogo na mão esquerda na pega da leitura (s_read), bigorna no toco com a Sucata de Ferro, como no EP63
  '63': async () => { const [x, z] = A(0, 0), cl = q.get('clip') || 's_idlehammer_surface'; await PZ.addClips(cl, 's_read'); window.__JOGO = true;   // pega do jogo no osso da mão (pose_jogo.json)
    for (const c of ['ToolWeapon', 'RecipeResource']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    const { montarSandbox } = await import('./cena.js'), { umaLuz, sombras } = await import('./cenarios.js');
    const cat = Object.fromEntries((await (await fetch('./catalogo/catalogo.json')).json()).itens.map(i => [i.id, i]));
    const N = (k, v) => +(q.get(k) ?? v), ry = N('ry', 1.57), d = N('d', .62), l = N('l', .08), bx = x + Math.sin(ry) * d + Math.cos(ry) * l, bz = z + Math.cos(ry) * d - Math.sin(ry) * l;
    const obj = (uid, item, o = {}) => ({ uid, item, categoria: item.split('.')[0], x: 0, z: 0, andar: 0, rot: 0, w: 1, d: 1, ...o });
    const M = await montarSandbox({ pisos: [], paredes: [], objetos: [obj('toco', 'vegetacao.e_stumps_JUMBOXXL_11'), obj('big', 'objeto.blacksmithanvil', { y: .465 }), obj('suc', 'objeto.ironscrap', { y: .94 })] }, cat, { x: bx - .5, z: bz - .5 });
    const O = u => M.C.G.children.find(o => o.userData.uid === u), toco = O('toco'), big = O('big'), suc = O('suc'); // escala do jogo (1,5): objeto do mapa × ESC, como o personagem; base de cada um no topo do outro
    const ESC = PZ.fatorJogo(), topo = o => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o).max.y; }, poeEm = (o, y) => { o.updateMatrixWorld(true); o.position.y += y - new THREE.Box3().setFromObject(o).min.y; };
    toco.scale.multiply(new THREE.Vector3(.74, N('ty', .4), .8)).multiplyScalar(ESC); [big, suc].forEach(o => o.scale.multiplyScalar(ESC)); big.rotation.y += N('br', 0); poeEm(toco, 0); poeEm(big, topo(toco)); poeEm(suc, topo(big) - .003);
    const W = THREE.Vector3, Qt = THREE.Quaternion, ESQ = ['Bip01_L_Clavicle', 'Bip01_L_UpperArm', 'Bip01_L_Forearm', 'Bip01_L_Hand', 'Bip01_Prop2', ...S.pz.order.filter ? S.pz.order.filter(n => /L_Finger/.test(n)) : []];
    // malha dos lotes na referência 1,94: na mão (osso na escala 1,5 do jogo) entra ÷ 1,94, como o malhaMao do kit (martelo 0,38 m, revista aberta 0,34 m)
    const mao = (n, osso) => { const me = PZ.propMesh(n), g = new THREE.Group(); g.add(me); me.material.side = THREE.DoubleSide; me.scale.multiplyScalar(1 / 1.94); PZ.attach(S, osso, g); g.visible = me.visible = true; return g; };
    const mt = mao('smithinghammer', 'Bip01_Prop1'), rv = mao('magazine', 'Bip01_Prop2');
    // braço esquerdo da leitura do jogo por cima do clipe de forja; só o pescoço e a cabeça viram para a câmera
    const B = S.pz.bones; pose(S, { x, z, ry, clip: ['s_read', N('fr', 40), true] }); PZ.sync(S); const G = Object.fromEntries(ESQ.filter(n => B[n]).map(n => [n, [B[n].quaternion.clone(), B[n].position.clone()]]));
    S.posClip = h => { if (q.get('esq') !== '0') for (const n in G) { B[n].quaternion.copy(G[n][0]); B[n].position.copy(G[n][1]); }
      const vira = (o, k) => { h.g.updateMatrixWorld(true); const fr = new W(0, 0, 1).applyQuaternion(B.Bip01_Head.getWorldQuaternion(new Qt())), al = cam.getWorldDirection(new W()).negate(); al.y = N('ay', .1); al.normalize();
        const g = new Qt().slerp(new Qt().setFromUnitVectors(fr.normalize(), al), k), w = o.getWorldQuaternion(new Qt()), pw = o.parent.getWorldQuaternion(new Qt()); o.quaternion.copy(pw.invert().multiply(g).multiply(w)); h.g.updateMatrixWorld(true); };
      vira(B.Bip01_Neck, N('kn', .4)); vira(B.Bip01_Head, N('kh', .7)); };
    fit([toco, big], .8);
    pose(S, { x, z, ry, clip: [cl, N('f', 6), true] }); S.g.scale.setScalar(PZ.fatorJogo()); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, 0);
    // revista pousada na palma: o centro dela vai para cima dos dedos e a página inclina para quem vê (gira o item, nunca o punho)
    { PZ.sync(S); S.g.updateMatrixWorld(true); const pai = rv.parent, me = rv.children[0], wq = me.getWorldQuaternion(new Qt()), t = new Qt().setFromAxisAngle(new W(1, 0, 0).applyQuaternion(cam.quaternion), N('mi', .45));
      const pq = me.parent.getWorldQuaternion(new Qt()); me.quaternion.copy(pq.invert().multiply(t).multiply(wq)); rv.updateMatrixWorld(true);
      const c = new THREE.Box3().setFromObject(rv, true).getCenter(new W()), m = B.Bip01_L_Hand.getWorldPosition(new W()), alvo = m.add(new W(N('mx', .02), N('my', .14), N('mz', -.02)));
      const p = rv.getWorldPosition(new W()).add(alvo.sub(c)); rv.position.copy(pai.worldToLocal(p)); rv.updateMatrixWorld(true); }
    umaLuz(M.C.G); sombras(M.C.G); sombras(S.g); umaLuz(S.g);
    fit([toco, big, S], N('fill', .95)); },
  // 62 Flexão não dá fôlego (B42.22): flexão do jogo (s_pushup_loop) no Colchonete de Ginástica do jogo, rosto para a câmera, Haltere do jogo no
  // chão à frente; roupa de treino do vídeo (EP.visual no capa3d.html). Mão e colchonete como no EP62: corpo na escala do jogo, colchonete rente ao chão
  '62': async () => { const cl = 's_pushup_loop'; await PZ.addClips(cl);
    const { montarSandbox } = await import('./cena.js'), { umaLuz, sombras } = await import('./cenarios.js');
    const cat = Object.fromEntries((await (await fetch('./catalogo/catalogo.json')).json()).itens.map(i => [i.id, i]));
    const X0 = -173, Z0 = 136, x = X0 + 23, z = Z0 + 13.5;   // MAT do ep62.js
    const obj = (uid, item, ox, oz, o = {}) => ({ uid, item, categoria: item.split('.')[0], x: ox, z: oz, andar: 0, rot: 0, w: 1, d: 1, ...o });
    const M = await montarSandbox({ pisos: [], paredes: [], objetos: [obj('cmat', 'movel.recreational_sports_01_35', 22.5, 12.35, { d: 2 }),
      obj('cdb', 'objeto.dumbbell', +(q.get('hx') ?? 23.9), +(q.get('hz') ?? 13.65))] }, cat, { x: X0, z: Z0 });
    const mat = M.C.G.children.find(o => o.userData.uid === 'cmat'), db = M.C.G.children.find(o => o.userData.uid === 'cdb');
    // o colchonete é desenho de piso no jogo: vai inteiro, sem achatar, e sempre por baixo do corpo (não grava profundidade)
    mat.traverse(o => { if (o.isMesh) { o.renderOrder = -2; o.material.depthWrite = false; o.material.depthTest = false; o.castShadow = false; } });
    // haltere deitado no chão (a malha nasce em pé), de flanco para a câmera
    db.rotation.order = 'YXZ'; db.rotation.set(0, +(q.get('hr') ?? .785), Math.PI / 2); db.updateMatrixWorld(true); db.position.y -= new THREE.Box3().setFromObject(db, true).min.y - .008;
    // rosto para a câmera: só o pescoço e a cabeça giram, por cima do clipe (eixo do rosto = z local do Bip01_Head)
    const V = THREE.Vector3, Q = THREE.Quaternion, kn = +(q.get('kn') ?? .45), kh = +(q.get('kh') ?? .8);
    S.posClip = h => { const B = h.pz.bones; const vira = (osso, k) => { h.g.updateMatrixWorld(true); const fr = new V(0, 0, 1).applyQuaternion(B.Bip01_Head.getWorldQuaternion(new Q()));
        const alvo = cam.getWorldDirection(new V()).negate(); alvo.y = +(q.get('ay') ?? .1); alvo.normalize();
        const d = new Q().slerp(new Q().setFromUnitVectors(fr.normalize(), alvo), k), w = osso.getWorldQuaternion(new Q()), pw = osso.parent.getWorldQuaternion(new Q());
        osso.quaternion.copy(pw.invert().multiply(d).multiply(w)); h.g.updateMatrixWorld(true); };
      if (B.Bip01_Neck) vira(B.Bip01_Neck, kn); vira(B.Bip01_Head, kh); };
    fit([mat, db], .8);   // primeiro enquadro: a câmera define para onde o rosto vira
    pose(S, { x, z, ry: +(q.get('ry') ?? 0), clip: [cl, +(q.get('f') || 8), true] }); S.g.scale.setScalar(PZ.fatorJogo()); S.bat.visible = false; S.hammer.visible = false;
    if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; PZ.apoiar(S, +(q.get('base') ?? .012));
    umaLuz(M.C.G); sombras(db); sombras(S.g); umaLuz(S.g);
    fit([mat, db, S], +(q.get('fill') ?? 1.12)); },
  // 61 O nível que vale dez (B42.22): roupa do vídeo (EP.visual no capa3d.html), Machado de Bombeiro do jogo no clipe de golpe do jogo, o zumbi chegando
  '61': async () => { const [x, z] = A(0, 0), cl = q.get('clip') || 's_attackbat'; await PZ.addClips(cl); const ax = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_axe', 'fireaxe')); ax.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .1), clip: [cl, +(q.get('f') || 4), false] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const zb = Z[+(q.get('zi') || 3)], zx = x + +(q.get('zx') ?? -.7), zz = z + +(q.get('zz') ?? .6); zb.g.visible = q.get('zb') !== '0';
    pose(zb, { x: zx, z: zz, ry: face(zx, zz, x, z), clip: ['z_walk', +(q.get('zf') || 12), true] }); PZ.apoiar(zb, 0);
    fit(zb.g.visible ? [S, zb] : [S], .76); },
  // Bases 01 Quartel de Bombeiros de Rosewood (vídeo gravado, B42) — Machado de Bombeiro do jogo (malha w_axe, textura fireaxe) na mão, em guarda
  'bases01': () => { const [x, z] = A(0, 0); const ax = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_axe', 'fireaxe')); ax.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_idlebat', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S], .82); },
  // 55 Abate: o relógio do corpo (B42.22) — faca de caça na mão, o cervo morto do jogo no chão ao lado, olhando para ele
  '55': () => { const [x, z] = A(0, 0);
    const fk = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')); fk.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_idle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const cv = PZ.animalPZ('A_deer', 1.94 * .65); scene.add(cv); cv.position.set(x + 1.75, 0, z - .7); cv.rotation.y = +(q.get('dy') ?? -.8);
    PZ.animalClip(cv, 'deer_dead', 1, false); cv.updateMatrixWorld(true); cv.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); });
    cv.position.y -= new THREE.Box3().setFromObject(cv, true).min.y;
    fit([S, cv], .9); },
  // 54 Barricada (B42.22) — de frente, Tábua numa mão e Martelo na outra (malhas do jogo, roupa de obra do vídeo)
  '54': async () => { const [x, z] = A(0, 0);
    for (const c of ['ToolWeapon', 'MaterialWeapon']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    const mt = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); mt.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_idle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    // tábua em pé no chão, encostada ao lado dele
    const tb = new THREE.Group(), me = PZ.propMesh('plank', 'plank'); me.visible = true; tb.add(me); scene.add(tb);
    const tam = new THREE.Box3().setFromObject(me).getSize(new THREE.Vector3()); tb.scale.setScalar(1.55 / Math.max(tam.x, tam.y, tam.z));
    tb.rotation.set(Math.PI / 2, +(q.get('tr') ?? .75), 0, 'YXZ'); tb.position.set(x + .36, 0, z - .34); tb.updateMatrixWorld(true); tb.position.y -= new THREE.Box3().setFromObject(tb, true).min.y;
    fit([S, tb], .84); },
  // 53 Batata (B42.22) — de pé com uma batata na mão e o cesto de jardim cheio ao lado, no tamanho do jogo (assets/pz/tamanho_jogo.json)
  '53': async () => { const [x, z] = A(0, 0), TAM = await (await fetch('./assets/pz/tamanho_jogo.json')).json();
    for (const c of ['Food', 'Bag']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    const lado = o => { o.updateMatrixWorld(true); const v = new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3()); return Math.max(v.x, v.y, v.z); };
    const me = PZ.propMesh('potato_ground'), mao = new THREE.Group(); mao.add(me); mao.scale.setScalar(TAM.potato_ground / 1.94 / lado(me)); PZ.attach(S, 'Bip01_Prop1', mao).visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .55), clip: ['s_idle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const item = (n, px, py, pz, ry, deitado) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it); if (deitado) it.rotation.z = Math.PI / 2;
      it.scale.multiplyScalar(TAM[n] / lado(it)); g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(it), m = b.getCenter(new THREE.Vector3()); it.position.x -= m.x; it.position.z -= m.z; it.position.y -= b.min.y;
      g.position.set(px, py, pz); g.rotation.y = ry; g.traverse(o => { o.castShadow = true; }); scene.add(g); return g; };
    const cx = x + .7, cz = z - .15, cesta = item('gardenbasket_ground', cx, 0, cz, .4);
    const bs = []; for (let n = 0; n < 9; n++) { const a = n * 2.4, r = n < 6 ? .12 : .06; bs.push(item('potato_ground', cx + Math.cos(a) * r, n < 6 ? .07 : .15, cz + Math.sin(a) * r, a, true)); }
    fit([S, cesta], .84); },
  // 58 30% lido é nada (B42.22): de pé lendo o livro do jogo (malha w_bookhand na mão esquerda, como no EP58), martelo do jogo no chão ao lado
  '58': async () => { const [x, z] = A(0, 0);
    for (const c of ['ToolWeapon', 'Literature']) { try { await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default); } catch (e) {} }
    const G = new THREE.Group(), me = PZ.propMesh('w_bookhand', PZ.hasTex?.('bookbrown') ? 'bookbrown' : 'bookred'); me.material.side = THREE.DoubleSide;
    me.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1)));
    G.add(me); PZ.attach(S, 'Bip01_Prop2', G); G.visible = me.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_read', +(q.get('f') || 20), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const mt = PZ.propMesh('w_hammer', 'hammer'), g = new THREE.Group(); g.add(mt); mt.visible = true; scene.add(g); const v = new THREE.Vector3();
    new THREE.Box3().setFromObject(mt).getSize(v); g.scale.setScalar(.34 / Math.max(v.x, v.y, v.z, .001)); g.rotation.set(Math.PI / 2, 0, .6); g.position.set(x + .9, 0, z + .1);
    g.updateMatrixWorld(true); g.position.y -= new THREE.Box3().setFromObject(g, true).min.y;
    fit([S, g], .88); },
  // 59 A vaca pede o dobro (B42.22): de pé fazendo carinho na vaca Holstein do jogo (s_petcow, como na T5), o bezerro do jogo do outro lado dela
  '59': async () => { await PZ.addClips('s_petcow'); const [x, z] = A(0, 0), chao = o => { o.updateMatrixWorld(true); o.traverse(m => { if (m.isSkinnedMesh) m.skeleton.update(); }); o.position.y -= new THREE.Box3().setFromObject(o, true).min.y; };
    // vaca de perfil (cabeça para a esquerda da tela), ele na cabeça dela, de 3/4 para a câmera, o corpo inteiro à vista; o bezerro atrás, olhando a câmera
    const vc = PZ.animalPZ('A_cow', 1.94 * .74, 'holstein'); scene.add(vc); vc.position.set(x + 1.28, 0, z - .92); vc.rotation.y = +(q.get('dy') ?? -.785); PZ.animalClip(vc, 'cow_pet', 20); chao(vc);
    const bz = PZ.animalPZ('A_calf', 1.94 * .74, 'holstein'); scene.add(bz); bz.position.set(x + 2.5, 0, z - 2.1); bz.rotation.y = +(q.get('by') ?? .6); PZ.animalClip(bz, 'calf_idle', 10); chao(bz);
    pose(S, { x, z, ry: +(q.get('ry') ?? face(x, z, x + .57, z - .21)), clip: ['s_petcow', +(q.get('f') || 40), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S, vc, bz], .86); },
  // 60 O peixe que valia 60 (B42.22): parado de pesca do jogo (s_fishidle, como o EP49) com a Vara de Pesca do jogo FECHADA na mão direita (o
  // cabo logo acima do molinete na palma) e o robalo do jogo (largemouthbass_hand_medium, tamanho de mão do kit) seguro pela boca na esquerda,
  // pendurado de flanco para a câmera, braço afastado do lado oposto ao da vara (o mostra do kit tomada.js, por cima do clipe; Prop1/Prop2 seguem a mão)
  '60': async () => { const [x, z] = A(0, 0), cl = q.get('clip') || 's_fishidle'; await PZ.addClips(cl);
    for (const c of ['FishingWeapon', 'Fishing', 'Avulso']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    const V = THREE.Vector3, wp = (B, n) => new V().setFromMatrixPosition(B[n].matrixWorld), UP = new V(0, 1, 0);
    const naMao = (nome, t, osso, p, qt) => { const me = PZ.propMesh(nome); me.geometry.computeBoundingBox(); const v = me.geometry.boundingBox.getSize(new V());
      me.scale.multiplyScalar(t / Math.max(v.x, v.y, v.z) / 1.94); const g = new THREE.Group(); g.add(me); if (p) { g.position.fromArray(p); g.quaternion.fromArray(qt); }
      PZ.attach(S, osso, g); g.visible = me.visible = true; return [g, me]; };
    const ROD_P = [.0655, -.0649, -.0605], ROD_Q = [.2025, .1487, .525, .8132];
    const [rod, vara] = naMao('fishingrod_modern', 1.354, 'Bip01_Prop1', ROD_P, ROD_Q);
    const [bass, peixe] = naMao('largemouthbass_hand_medium', .539, 'Bip01_Prop2');
    // eixo longo da malha (k) e o resto; a pega da vara: no eixo, logo acima do molinete (a malha vai do pé, x 0, ao molinete em x 0,06–0,23)
    const eixoK = (me, maior) => { const s = me.geometry.boundingBox.getSize(new V()); return maior ? (s.x >= s.y && s.x >= s.z ? 'x' : s.y >= s.z ? 'y' : 'z') : (s.x <= s.y && s.x <= s.z ? 'x' : s.y <= s.z ? 'y' : 'z'); };
    const PEGA = new V(+(q.get('pega') ?? .27), 0, 0);
    // peixe pela boca: a ponta do eixo longo mais longe da origem (a malha nasce no rabo) vai para a mão, 6% para dentro, no meio da espessura
    { const bb = peixe.geometry.boundingBox, k = eixoK(peixe, true), ln = bb.max[k] - bb.min[k], cm = bb.getCenter(new V()), boca = Math.abs(bb.max[k]) > Math.abs(bb.min[k]) ? bb.max[k] - ln * .06 : bb.min[k] + ln * .06;
      cm[k] = boca; peixe.updateMatrix(); peixe.position.sub(cm.applyMatrix4(peixe.matrix)); }
    const RT = new V(1, 0, -1).normalize(), FR = new V(1, 0, 1).normalize(), CD = new V(-1, -.8, -1).normalize();
    const eixo = maior => { const v = new V(); v[eixoK(peixe, maior)] = 1; return v.transformDirection(peixe.matrixWorld); };
    const lado = +(q.get('lado') ?? .42), frente = +(q.get('fr') ?? .18), alt = +(q.get('alt') ?? .22), desce = +(q.get('desce') ?? 78) * Math.PI / 180;
    S.posClip = h => { const B = h.pz.bones, hb = B.Bip01_L_Hand, pr = B.Bip01_Prop2; if (!hb || !pr) return;
      // 22/12 (Bruno: "os personagens está com os braços bugados"): o PUNHO fica como no clipe (P29): os braços só dobram o cotovelo,
      // como quem mostra o que pescou, e quem gira é o ITEM (vara e peixe), nunca a mão
      const braco = (L, fora, sobe, frente) => { const omb = wp(B, `Bip01_${L}_UpperArm`), ombO = wp(B, `Bip01_${L === 'L' ? 'R' : 'L'}_UpperArm`), cot = wp(B, `Bip01_${L}_Forearm`), mao = wp(B, `Bip01_${L}_Hand`);
        const lat = omb.clone().sub(ombO).setY(0).normalize(), U = cot.distanceTo(omb), F = mao.distanceTo(cot), fw = new V(Math.sin(h.g.rotation.y), 0, Math.cos(h.g.rotation.y));
        const c1 = omb.clone().addScaledVector(lat, U * .35).addScaledVector(fw, U * .15); c1.y -= U * .9;
        const alvo = c1.clone().addScaledVector(fw, F * frente).addScaledVector(lat, F * fora); alvo.y += F * sobe;
        ik(B, L, alvo, c1.sub(omb)); };
      const seg = (L, m0, p0) => { const hh = B[`Bip01_${L}_Hand`], pp = B[L === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1'], mw = hh.matrixWorld.clone().multiply(m0.clone().invert()).multiply(p0);
        pp.matrix.copy(pp.parent.matrixWorld.clone().invert()).multiply(mw); pp.matrix.decompose(pp.position, pp.quaternion, pp.scale); pp.matrixWorld.copy(mw); pp.children.forEach(c => c.updateMatrixWorld(true)); };
      const mL = hb.matrixWorld.clone(), pL = pr.matrixWorld.clone(), mR = B.Bip01_R_Hand.matrixWorld.clone(), pR = B.Bip01_Prop1.matrixWorld.clone();
      braco('L', +(q.get('foraL') ?? .5), +(q.get('sobeL') ?? .55), +(q.get('frL') ?? .7)); seg('L', mL, pL);
      braco('R', +(q.get('foraR') ?? .3), +(q.get('sobeR') ?? .15), +(q.get('frR') ?? .9)); seg('R', mR, pR);
      // vara: ponta para cima e para fora do lado da mão direita; a pega (logo acima do molinete) na palma
      rod.position.fromArray(ROD_P); rod.quaternion.fromArray(ROD_Q); rod.updateMatrixWorld(true);
      const DR = RT.clone().multiplyScalar(-+(q.get('vl') ?? -.5)).addScaledVector(UP, +(q.get('vu') ?? .85)).addScaledVector(FR, +(q.get('vf') ?? .3)).normalize();
      const rh = wp(B, 'Bip01_R_Hand'), palma = B.Bip01_R_Finger1 ? rh.clone().lerp(wp(B, 'Bip01_R_Finger1'), +(q.get('pm') ?? 1.1)) : rh;
      const dW = new V(1, 0, 0).transformDirection(vara.matrixWorld);
      const qw = new THREE.Quaternion().setFromUnitVectors(dW, DR).multiply(rod.getWorldQuaternion(new THREE.Quaternion()));
      rod.quaternion.copy(rod.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(qw)); rod.updateMatrixWorld(true);
      const gW = vara.localToWorld(PEGA.clone()), alvoR = rod.getWorldPosition(new V()).add(palma.clone().sub(gW)); rod.position.copy(rod.parent.worldToLocal(alvoR)); rod.updateMatrixWorld(true);
      // peixe: da boca (na mão) ao rabo para baixo, flanco para a câmera
      const lh = wp(B, 'Bip01_L_Hand'), boca = B.Bip01_L_Finger1 ? lh.clone().lerp(wp(B, 'Bip01_L_Finger1'), .9) : lh;
      const roda = qd => { const w = qd.multiply(bass.getWorldQuaternion(new THREE.Quaternion())); bass.quaternion.copy(bass.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(w)); bass.updateMatrixWorld(true); };
      const poeBoca = () => { bass.position.copy(bass.parent.worldToLocal(boca.clone())); bass.updateMatrixWorld(true); };
      poeBoca(); const D = RT.clone().multiplyScalar(Math.cos(desce)).addScaledVector(UP, -Math.sin(desce)).normalize();
      const c = new THREE.Box3().setFromObject(peixe).getCenter(new V()), a = eixo(true); if (a.dot(c.sub(boca)) < 0) a.negate(); roda(new THREE.Quaternion().setFromUnitVectors(a.normalize(), D)); poeBoca();
      const n = eixo(false), nP = n.addScaledVector(D, -n.dot(D)).normalize(), tc = CD.clone().negate(), cP = tc.addScaledVector(D, -tc.dot(D)).normalize();
      if (nP.dot(cP) < 0) cP.negate(); roda(new THREE.Quaternion().setFromAxisAngle(D, Math.atan2(new V().crossVectors(nP, cP).dot(D), nP.dot(cP)))); poeBoca(); };
    pose(S, { x, z, ry: +(q.get('ry') ?? .55), clip: [cl, +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S, rod, bass], .86); },
  // 57 A isca some (B42.22): de pé com a cenoura do jogo na mão, olhando a Armadilha de Gaiola do jogo (malha do item) vazia no chão
  '57': async () => { const [x, z] = A(0, 0);
    for (const c of ['Food', 'Avulso']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    const chao = o => { o.updateMatrixWorld(true); o.position.y -= new THREE.Box3().setFromObject(o, true).min.y; }, v = new THREE.Vector3();
    const cn = PZ.propMesh('carrots_hand', (PZ.MODELS.mesh.carrots_hand || {}).tex || 'carrots_hand'), gc = new THREE.Group(); gc.add(cn); gc.updateMatrixWorld(true);
    new THREE.Box3().setFromObject(cn).getSize(v); gc.scale.setScalar(.34 / 1.94 / Math.max(v.x, v.y, v.z, .001)); PZ.attach(S, 'Bip01_Prop1', gc); gc.visible = cn.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_idle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const me = PZ.propMesh('trapcage', (PZ.MODELS.mesh.trapcage || {}).tex || 'trapcage'), g = new THREE.Group(); g.add(me); me.visible = true; scene.add(g);
    new THREE.Box3().setFromObject(me).getSize(v); g.scale.setScalar(.62 / Math.max(v.x, v.y, v.z, .001)); g.position.set(x + 1.1, 0, z - .7); g.rotation.y = +(q.get('gy') ?? .5); chao(g);
    fit([S, g], .88); },
  // 56 Podre vira minhoca (B42.22): de pé com o tomate podre do jogo na mão, olhando para duas minhocas do jogo (ampliadas) no chão
  '56': async () => { const [x, z] = A(0, 0);
    await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default);
    const chao = o => { o.updateMatrixWorld(true); o.position.y -= new THREE.Box3().setFromObject(o, true).min.y; };
    const tm = PZ.propMesh('tomato_groundrotten', (PZ.MODELS.mesh.tomato_groundrotten || {}).tex || 'tomato_groundrotten'), gt = new THREE.Group(), v = new THREE.Vector3(); gt.add(tm); gt.updateMatrixWorld(true);
    new THREE.Box3().setFromObject(tm).getSize(v); gt.scale.setScalar(.126 / 1.94 / Math.max(v.x, v.y, v.z, .001)); PZ.attach(S, 'Bip01_Prop1', gt); gt.visible = tm.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_idle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const minhoca = (dx, dz, ry) => { const me = PZ.propMesh('worm_ground', (PZ.MODELS.mesh.worm_ground || {}).tex || 'worm_ground'), g = new THREE.Group(); g.add(me); me.visible = true; scene.add(g);
      const t = new THREE.Box3().setFromObject(me).getSize(new THREE.Vector3()); g.scale.setScalar(.62 / Math.max(t.x, t.y, t.z)); g.position.set(x + dx, 0, z + dz); g.rotation.y = ry; chao(g); return g; };
    const m1 = minhoca(1.0, -.15, .5), m2 = minhoca(1.35, .55, -.35);
    fit([S, m1, m2], .88); },
  // 52 Armadilha (B42.22) — agachado pondo a isca na Armadilha de Caixa (malha do jogo), o coelho do jogo ao lado esperando ele sair
  '52': async () => { const [x, z] = A(0, 0);
    const IDX = (await import('./assets/pz/itens/_index.js')).default; await PZ.addModelos((await import('./assets/pz/itens/' + IDX.trapbox.cat + '.js')).default);
    pose(S, { x, z, ry: +(q.get('ry') ?? 1.25), clip: ['s_lootlow', +(q.get('f') || 14), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const chao = o => { o.updateMatrixWorld(true); o.position.y -= new THREE.Box3().setFromObject(o, true).min.y; };
    const me = PZ.propMesh('trapbox', (PZ.MODELS.mesh.trapbox || {}).tex || 'trapbox'), cx = new THREE.Group(); cx.add(me); me.visible = true; scene.add(cx);
    const tam = new THREE.Box3().setFromObject(me).getSize(new THREE.Vector3()); cx.scale.setScalar(.8 / Math.max(tam.x, tam.y, tam.z));
    cx.position.set(x + .62, 0, z + .2); cx.rotation.y = .5; chao(cx);
    const co = PZ.animalPZ('A_rabbit', 1.94 * .74 * 1.25); scene.add(co); co.position.set(x + .5, 0, z - .75); co.rotation.y = -.5; PZ.animalClip(co, 'rabbit_idle', 6); chao(co);
    fit([S, cx, co], .84); },
  // 51 Curativo sujo (B42.22) — de frente, segurando o braço ferido (s_painarm do jogo); curativo sujo, panela e chip na arte
  '51': async () => { const [x, z] = A(0, 0); await PZ.addClips('s_painarm');
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_painarm', +(q.get('f') || 20), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S], .82); },
  // 49 Pesca na chuva (B42.22) — Vara de Pesca do jogo (fishingrod_modern) no encaixe do jogo (Prop2 rotate 0 −85,274 0, medido no Prop1 como no ep49.js), parado de pesca do jogo (s_fishidle)
  // 50 Couro no Frio (B42.22) — de frente, tremendo de frio (s_shiver, clipe do jogo, o mesmo do vídeo); suporte com couro, moodle de frio e chip na arte
  '50': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: +(q.get('ry') ?? .55), clip: ['s_shiver', +(q.get('f') || 12), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S], .82); },
  '49': async () => { const [x, z] = A(0, 0);
    for (const c of ['FishingWeapon', 'Fishing']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    const rod = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('fishingrod_modern')); rod.visible = true;
    rod.position.set(.0655, -.0649, -.0605); rod.quaternion.set(.2025, .1487, .525, .8132);
    pose(S, { x, z, ry: +(q.get('ry') ?? .55), clip: ['s_fishidle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S, rod], .86); },
  // 48 Sementes (B42.22) — de pé, de frente (s_idle; o s_read sem o livro na mão ficou curvado e de mãos vazias); pacote, repolho e chip na arte
  '48': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: +(q.get('ry') ?? .55), clip: ['s_idle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S], .82); },
  // 47 Corte Ruim (B42.22) — Faca de Caça do jogo na mão, de frente (como no vídeo); os ícones dos animais e o chip ficam na arte
  '47': () => { const [x, z] = A(0, 0); const fc = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')); fc.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .55), clip: ['s_idle', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S], .82); },
  // 45 Arma corpo a corpo (B42.22) — Pé de Cabra do jogo na mão, em guarda (s_idlebat: o osso Prop1 vai à mão como nos clipes de arma)
  '45': () => { const [x, z] = A(0, 0); const cb = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_crowbar', 'w_crowbar')); cb.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .75), clip: ['s_idlebat', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    fit([S], .82); },
  // 43 Mochila (B42.22) — Mochila Militar (ALICE) do jogo nas costas, de 3/4 de costas para a mochila aparecer; sem a mochila padrão do SOBREVIVENTE
  '43': () => { const [x, z] = A(0, 0); const v = PZ.vestir(S, 'alice', 'M_alicepack', 'alicepack_green'); v.visible = true;
    if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
    pose(S, { x, z, ry: CAPA43_RY, clip: ['s_idle', 10, true] }); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
    fit([S], .82); },
  // 42 Armadura completa (B42.22) — conjunto de metal do jogo vestido (placas, capacete, gorjal, braçais, caneleiras), malhas e texturas originais; sem mochila
  '42': () => { const [x, z] = A(0, 0), est = (o, m, t) => { const g = PZ.attach(S, o, PZ.propMesh(m, t)); g.visible = true; return g; };
    const v = PZ.vestir(S, 'cuirassfull', 'M_cuirassfull', 'cuirass_coatofplates', { folga: [1.12, 1.18] }); v.visible = true;
    const gj = PZ.vestir(S, 'gorget', 'M_gorget', 'gorget_metal', { folga: [1.15, 1.2] }); gj.visible = true;
    est('Bip01_Head', 'metalhelmet', 'metalhelmet'); est('Bip01_L_Forearm', 'vambrace_l', 'vambrace'); est('Bip01_R_Forearm', 'vambrace_r', 'vambrace');
    est('Bip01_L_Calf', 'greave_l', 'greaves_left'); est('Bip01_R_Calf', 'greave_r', 'greaves_right');
    pose(S, { x, z, ry: .75, clip: ['s_idle', 10, true] }); S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
    fit([S], .82); },
  // 40 Ferraria (B42.22) — martelo do jogo numa mão e a Pinça de Ferreiro na outra (attachment Bip01_Prop2 do models_items.txt), bigorna de ferreiro ao lado com o pedaço de ferro
  '40': async () => { const [x, z] = A(0, 0), d = Math.PI / 180;
    { const IDX = (await import('./assets/pz/itens/_index.js')).default; if (IDX.tongs) await PZ.addModelos((await import('./assets/pz/itens/' + IDX.tongs.cat + '.js')).default); }   // malha da Pinça de Ferreiro (add_worlditems)
    const mt = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); mt.visible = true;
    const me = PZ.propMesh('tongs', (PZ.MODELS.mesh.tongs || {}).tex || 'tongs'), e = .4 * .805;
    me.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(-.014, .0785, .002), new THREE.Quaternion().setFromEuler(new THREE.Euler(-2.1057 * d, 78.4997 * d, 89.1354 * d, 'XYZ')), new THREE.Vector3(e, e, e)));
    me.material.side = THREE.DoubleSide; const tg = new THREE.Group(); tg.add(me); PZ.attach(S, 'Bip01_Prop2', tg); tg.visible = true;
    pose(S, { x, z, ry: .75, clip: ['s_smith', +(q.get('f') || 10), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const an = icon('Item_Anvil_Forged', .56); an.visible = true; an.position.set(x + 1.15, .28, z + .55);
    fit([S, an], .82); },
  // 38 Abate (B42.22) — faca do jogo na mão, olhando o bife que o gancho rende (a faca é o requisito do menu)
  '38': () => { const [x, z] = A(0, 0);
    const fk = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')); fk.visible = true;
    pose(S, { x, z, ry: .75, clip: ['s_idle', +(q.get('f') || 6), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const bf = icon('Item_Steak', .5); bf.visible = true; bf.position.set(x + .85, .5, z - .55);
    fit([S, bf], .82); },
  // 36 Armadilhas (B42.22) — ele indo embora; atrás, a gaiola do jogo e o coelho chegando (a armadilha só pega com você longe)
  '36': () => { const [x, z] = A(0, 0), ry = face(x, z, x - 1, z + .55);
    pose(S, { x: x - .45, z: z + .3, ry, clip: ['s_walk', +(q.get('f') || 8), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    const gl = icon('Item_TrapCage', .78); gl.visible = true; gl.position.set(x + .55, .36, z - .5);
    const co = icon('Item_Rabbit', .46); co.visible = true; co.position.set(x + 1.15, .24, z - 1.05);
    fit([S, gl, co], .82); },
  // 34 Sementes (B42.22) — o tomate podre na mão, erguido: ele olha o que ainda dá semente
  '34': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: .75, ph: 0, amp: 0, hold: .9, look: -.22 }); S.bat.visible = false; S.hammer.visible = false;
    const tp = icon('Item_TomatoRotten', .3); tp.visible = true; tp.position.copy(hand()).add(new THREE.Vector3(.02, .1, .03));
    fit([S, tp], .8); },
  // 46 Pote aberto (B42.22) — o Pote de Tomates aberto do jogo (malha JarFoodRed_Open) erguido na mão: ele olha o prazo que acabou de cair
  '46': async () => { const [x, z] = A(0, 0); await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default);
    // mesmo jeito do vídeo (ep46.js): malha de mão do jogo no osso da mão esquerda (Prop2) no s_drink, no tamanho do pote da bancada
    const pt = PZ.attach(S, 'Bip01_Prop2', PZ.propMesh('jarfoodred_open', (PZ.MODELS.mesh.jarfoodred_open || {}).tex || 'jarfoodred_open')); pt.visible = true;
    pose(S, { x, z, ry: +(q.get('ry') ?? .5), clip: ['s_drink', +(q.get('f') || 8), false] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    pt.updateMatrixWorld(true); const v = new THREE.Box3().setFromObject(pt).getSize(new THREE.Vector3()); pt.scale.multiplyScalar(+(q.get('s') || .26) / Math.max(v.x, v.y, v.z));
    fit([S], .82); },
  // 35 Conservas (B42.22) — o repolho podre na mão, erguido: ele olha a colheita perdida
  '35': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: .75, ph: 0, amp: 0, hold: .9, look: -.22 }); S.bat.visible = false; S.hammer.visible = false;
    const rp = icon('Item_CabbageRotten', .28); rp.visible = true; rp.position.copy(hand()).add(new THREE.Vector3(.02, .1, .03));
    fit([S, rp], .8); },
  // 33 Cadáveres (B42.22) — pá na mão, tossindo com o cheiro; a pilha de zumbis mortos ao lado, moscas e nuvens do cheiro
  '33': () => { const [x, z] = A(0, 0), px = x + .75, pz_ = z + .05;
    const pa = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_shovel', 'w_shovel')); pa.visible = true;
    const mortos = [[0, 0, .3], [.55, .5, 2.2], [-.35, .75, -1.2], [.45, -.5, 1.5], [.1, .35, -2.6]].map(([dx, dz, ry], i) => {
      pose(Z[i], { x: px + dx, z: pz_ + dz, ry, clip: ['z_floorback', i * 9, false] }); PZ.apoiar(Z[i], 0); return Z[i]; });
    const sx = x - 1.05, sz = z - .25;
    pose(S, { x: sx, z: sz, ry: face(sx, sz, px, pz_ + .6), clip: ['s_cough', +(q.get('f') || 20), true] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
    cheiro(puff, { x: px, z: pz_ }, { x: sx + .4, z: sz + .1 }, 30, 1);
    const M = moscas(30); M.zera(); M(px, pz_, 40, 22, .85);
    scene.traverse(o => { if (o.visible && o.geometry && o.geometry.type === 'SphereGeometry' && o.geometry.parameters.radius === .013) o.scale.setScalar(1.5); });
    const guia = [[-1.15, .1], [1.45, -.2]].map(([dx, dz]) => { const o = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3)); o.visible = false; o.position.set(px + dx, .15, pz_ + dz); scene.add(o); return o; });   // pés e mãos dos caídos dentro do quadro
    fit([S, ...mortos, ...guia], .74); },
  // 32 Fogo (B42.22) — o fogão do jogo pegando fogo e ele recuando, olhando as chamas
  '32': () => { const [x, z] = A(0, 0); const FG = cena(LX, LZ); const st = FG.obj('appliances_cooking_01_13', 1, 0, { w: .9, d: .9 }); FG.show(); FG.G.updateMatrixWorld(true);
    const cone = (px, py, pz, k) => { for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(.1 * k, .5 * k, 7), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffb020' : '#ff5a1a' })); m.position.set(px + Math.cos(i * 2.4) * .15 * k, py + (.2 + (i % 3) * .05) * k, pz + Math.sin(i * 2.4) * .15 * k); scene.add(m); } };
    cone(x + 1, 1.0, z, 1.25); cone(x + 1.15, 0, z + .75, .8); cone(x + .35, 0, z - .25, .65);
    pose(S, { x: x - .1, z: z + .7, ry: face(x - .1, z + .7, x + 1, z), ph: 0, amp: 0, lean: -.16, look: -.05 }); S.bat.visible = false;
    S.aR.a.rotation.set(-.85, 0, -.35); S.aR.el.rotation.x = -1.6; S.aL.a.rotation.set(-.85, 0, .35); S.aL.el.rotation.x = -1.6;
    flashAt(x + .8, 1.2, z + .5, '#ff9a40', 2.2, 6);
    fit([S, st], .84); },
  // 22 Fadiga Muscular — erguendo o machado, exausto (AJUSTAR no PC: machado com as duas mãos, cabeça do machado para a frente)
  '22': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .5, ph: 0, amp: 0, lean: .25, guard: 1, swing: .15, look: -.2 }); S.bat.visible = true;
    fit([S], .8); },
  // 23 Carga e Peso — curvado sob a mochila, andando devagar
  '23': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI / 2, ph: .25, amp: .35, lean: .42, crouch: .25, look: -.15 }); S.bat.visible = false;
    fit([S], .8); },
  // 24 Pânico e Estresse — mira tremendo, zumbis chegando
  '24': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .5, ph: 0, amp: 0, aim: 1 }); S.bat.visible = false; S.gun.visible = true; S.gun.rotation.x = Math.PI / 2; S.flash.visible = false;
    S.aL.a.rotation.set(-.05, 0, .08); S.aL.el.rotation.x = -.35;
    [[2.1, 0, 1], [3.1, .9, 4]].forEach(([dx, dz, i], k) => pose(Z[i], { x: x + dx, z: z + dz, ry: face(x + dx, z + dz, x, z), ph: k * 1.9, amp: .55 }));
    fit([S, Z[1], Z[4]], .84); },
  // 25 Tédio e Tristeza — sentado no chão, cabisbaixo, olhando o nada
  '25': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: 1.7, ph: 0, amp: 0, sit: 1, slump: 1, look: -.6 }); S.bat.visible = false;
    const pe = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3)); pe.visible = false; pe.position.set(x + Math.sin(1.7) * 1.1, .1, z + Math.cos(1.7) * 1.1); scene.add(pe);
    fit([S, pe], .8); },
  // 26 Fome e Peso do Corpo — magro, curvado, braços relaxados (mão na barriga dá bug de mão)
  '26': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .6, ph: 0, amp: 0, lean: .3, look: -.25 }); S.bat.visible = false;
    S.aR.a.rotation.set(-.05, 0, -.08); S.aR.el.rotation.x = -.35; S.aL.a.rotation.set(-.05, 0, .16); S.aL.el.rotation.x = -.25;
    fit([S], .8); },
  // 27 Resfriado — espirro na hora errada: curvado, braços pendendo à frente, zumbis virando
  '27': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI / 2, ph: 0, amp: 0, lean: .5, crouch: .3, look: -.3 }); S.bat.visible = false;
    S.aR.a.rotation.set(-.55, 0, -.1); S.aR.el.rotation.x = -.35; S.aL.a.rotation.set(-.55, 0, .1); S.aL.el.rotation.x = -.35;
    [[2.4, .4, 1], [3.4, -.8, 4]].forEach(([dx, dz, i], k) => pose(Z[i], { x: x + dx, z: z + dz, ry: face(x + dx, z + dz, x, z), ph: k * 1.9, amp: .55 }));
    fit([S, Z[1], Z[4]], .84); },
  // 29 Animais (produção) — "elas podem morrer": de pé, ombros caídos, olhando para baixo (ovo, leite e galinha entram como ícones do jogo)
  '29': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .5, ph: 0, amp: 0, lean: .18, hold: .9, look: -.3 }); S.bat.visible = false;
    const bk = icon('Item_Bucket_Milk', .46); bk.visible = true; bk.position.copy(hand()).add(new THREE.Vector3(...OFF(0, .05, .3)));
    fit([S, bk], .8); },
  // 30 Pesca — "o peixe não vai morder": de pé, vara do jogo (ícone) na mão, olhando para a água
  '30': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .55, ph: 0, amp: 0, lean: .12, hold: .9, look: -.3 }); S.bat.visible = false;
    const vr = icon('Item_FishingRod', .62); vr.visible = true; vr.position.copy(hand()).add(new THREE.Vector3(...OFF(.1, .3, -.2)));
    fit([S, vr], .8); },
  // 31 Helicóptero (B42.22) — invisível: só o barulho. De pé, cabeça erguida para o céu, zumbis ao fundo virando para o som (o helicóptero nunca aparece em 3D)
  '31': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .5, ph: 0, amp: 0, lean: -.1, look: .6 }); S.bat.visible = false;
    S.aR.a.rotation.set(-.05, 0, -.08); S.aR.el.rotation.x = -.3; S.aL.a.rotation.set(-.05, 0, .1); S.aL.el.rotation.x = -.25;
    [[1.9, .55, 1], [2.5, -.7, 4]].forEach(([dx, dz, i], k) => pose(Z[i], { x: x + dx, z: z + dz, ry: face(x + dx, z + dz, x, z), ph: k * 1.9, amp: .55, look: .35 }));
    fit([S, Z[1], Z[4]], .84); },
  // 20 Sono — sentado no chão, caindo de sono (dormir no chão: dorme mais e acorda com dor)
  '20': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: 2.25, ph: 0, amp: 0, sit: 1, slump: .7, look: -.35 }); S.bat.visible = false;
    const pe = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3)); pe.visible = false; pe.position.set(x + Math.sin(2.25) * 1.1, .1, z + Math.cos(2.25) * 1.1); scene.add(pe);   // marca os pés (pernas esticadas)
    fit([S, pe], .8); },
  // 18 Frio e Calor — sem zumbi nenhum: encolhido de frio, molhado na chuva
  '18': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .3, ph: 0, amp: 0, slump: .3, look: -.15 }); S.bat.visible = false;
    { const V = [[-.35, .6, -.15, -1.7], [-.5, .9, -.1, -1.5], [-.25, 1.1, .05, -1.8], [-.6, .5, -.3, -1.9]][+(q.get('v') || 2)];
      S.aR.a.rotation.set(V[0], -V[1], -V[2]); S.aR.el.rotation.x = V[3]; S.aL.a.rotation.set(V[0], V[1], V[2]); S.aL.el.rotation.x = V[3]; }   // braços cruzados: frio
    fit([S], .8); },
  // 17 Barricadas — janela toda tapada, zumbis batendo; personagem de martelo ao lado
  '17': () => { const [x, z] = A(0, 0); WALL.visible = true; WALL.position.set(x, 0, z - .9); WALL.rotation.y = 0; PLK2.visible = true;
    pose(Z[2], { x: x - .15, z: z + .05, ry: Math.PI, ph: .3, amp: .25, attack: .55 });
    pose(Z[7], { x: x + .75, z: z + .35, ry: Math.PI * 1.08, ph: 1.4, amp: .25, attack: .3 });
    pose(Z[11], { x: x + .25, z: z + 1.25, ry: Math.PI * .95, ph: 2.6, amp: .5 });
    pose(S, { x: x - 2.0, z: z + .4, ry: Math.PI * .4, ph: 0, amp: 0, look: .6 }); S.bat.visible = false; S.hammer.visible = true;
    fit([S, WALL, Z[2], Z[7], Z[11]], .84); },

  // 01 Dia 1 — correndo cansado e em pânico, zumbis atrás
  '01': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .28, ph: 1.2, amp: .95, slump: .35 }); S.bat.visible = false;
    [[-1.6, -1.9, 2], [-.4, -2.9, 5], [-2.7, -.9, 8]].forEach(([dx, dz, i], k) => pose(Z[i], { x: x + dx, z: z + dz, ry: face(x + dx, z + dz, x, z), ph: k * 2.1, amp: .55 }));
    fit([S, Z[2], Z[5], Z[8]], .84); },
  // 02 Dia 2 — pregando tábua na janela
  '02': () => { const [x, z] = A(0, 0); PLK2.visible = false; WALL.visible = true; WALL.position.set(x, 0, z - .9); WALL.rotation.y = 0;
    pose(S, { x: x - .95, z: z - .25, ry: Math.PI * .85, ph: 0, amp: 0 }); S.bat.visible = false; S.hammer.visible = true;
    S.aR.a.rotation.set(-2.3, 0, -.1); S.aR.el.rotation.x = -.7; S.aL.a.rotation.set(-1.3, 0, .2); S.aL.el.rotation.x = -.4;
    fit([S, WALL], .84); },
  // 03 Barulho — alarme de carro chamando a vizinhança
  '03': () => { const [x, z] = A(0, 0); const car = prop(PZ.vehicle('normal', '#3a5f8a')); car.visible = true; car.position.set(x + .8, 0, z - .8); car.userData.lm.emissiveIntensity = 1;
    waves(x + .8, z - .8, 30, { period: 9, life: 34, maxR: 6, color: '#ff3d55' });
    pose(S, { x: x - 1.4, z: z + 1.3, ry: face(x - 1.4, z + 1.3, x + .8, z - .8) + .3, ph: 0, amp: 0, look: .5 }); S.bat.visible = true;
    [[3.0, 1.4, 3], [1.6, -3.0, 6], [3.8, -1.6, 13]].forEach(([dx, dz, i], k) => pose(Z[i], { x: x + dx, z: z + dz, ry: face(x + dx, z + dz, x + .8, z - .8), ph: k * 1.7, amp: .55 }));
    fit([S, car, Z[3], Z[6], Z[13]], .84); },
  // 04 Ferimentos — braço enfaixado, zumbi avançando
  '04': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI / 2, ph: 0, amp: 0, guard: 1, band: true }); S.bat.visible = true; S.band.scale.setScalar(.65);
    pose(Z[10], { x: x + 1.55, z: z + .1, ry: -Math.PI / 2, ph: .4, amp: .3, attack: .5 });
    fit([S, Z[10]], .8); },
  // 05 Furtividade — agachado atrás do zumbi
  '05': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .5, ph: 0, amp: 0, crouch: .9 }); S.bat.visible = false;
    pose(Z[4], { x: x + 1.5, z: z - .35, ry: Math.PI * .55, ph: 1, amp: .35 });
    pose(Z[12], { x: x + 1.9, z: z - 2.0, ry: Math.PI * .7, ph: 3, amp: .35 });
    fit([S, Z[4], Z[12]], .84); },
  // 06 Comida — passando mal perto da geladeira
  '06': () => { const [x, z] = A(0, 0); FRIDGE.visible = true; FRIDGE.position.set(x + 1.0, 0, z - .7); FRIDGE.rotation.y = -.2;
    pose(S, { x: x - .2, z: z + .4, ry: Math.PI * .35, ph: 0, amp: 0, slump: .7 }); S.bat.visible = false;
    fit([S, FRIDGE], .84); },
  // 13 Traços e Profissões — o personagem montado; zumbi por trás (Surdo)
  '13': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .25, ph: 0, amp: 0, guard: .6 }); S.bat.visible = true;
    pose(Z[14], { x: x - 1.6, z: z - 1.6, ry: face(x - 1.6, z - 1.6, x, z), ph: 1.5, amp: .55 });
    fit([S, Z[14]], .8); },
  // 14 Cozinhar — mexendo a panela na fogueira
  '14': () => { const [x, z] = A(0, 0); fire(x + .75, z - .3, 18); potAt(x + .75, .45, z - .3, .7, 0);
    pose(S, { x: x - .35, z: z + .45, ry: face(x - .35, z + .45, x + .75, z - .3), ph: 0, amp: 0, hold: .7, lean: .12 }); S.bat.visible = false;
    for (let n = 0; n < 2; n++) puff(x + .75, .75, z - .3, 12 + n * 10, { n: 2, seed: n + 4, life: 30, size: .16, rise: .9, color: '#ffffff', op: .4 });
    fit([S, FIRE_, pot], .84); },
  // 15 Medicina — sentado, enfaixando o braço
  '15': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: 2.25, ph: 0, amp: 0, sit: 1, band: true }); S.bat.visible = false; S.band.scale.setScalar(.65);
    pose(Z[1], { x: x + 2.2, z: z - 1.0, ry: 1.2, ph: 0, amp: 0, dead: 60, deadStyle: 0 });
    fit([S, Z[1]], .8); },
  // 16 Animais — cocho no cercado, zumbi rondando (animais entram como ícones originais na arte)
  '16': () => { const [x, z] = A(0, 0); TROUGH.visible = true; TROUGH.position.set(x + .5, 0, z - .4);
    pose(S, { x: x - .2, z: z + .45, ry: face(x - .2, z + .45, x + .5, z - .4), ph: 0, amp: 0, crouch: .5, lean: .1 }); S.bat.visible = false;
    pose(Z[5], { x: x + 1.2, z: z - 2.6, ry: face(x + 1.2, z - 2.6, x, z), ph: 2, amp: .55 });
    fit([S, Z[5], TROUGH], .84); },
  '07': () => { const [x, z] = A(0, 0); const car = prop(PZ.vehicle('normal', '#7a1f1c')); car.visible = true; car.position.set(x, 0, z); car.rotation.y = 0;
    pose(S, { x: x - 1.2, z: z + 1.75, ry: Math.PI * .3, ph: 0, amp: 0, look: -.55 }); S.bat.visible = true;
    pose(Z[3], { x: x + 3.6, z: z + 2.6, ry: face(x + 3.6, z + 2.6, x - 1.2, z + 1.75), ph: 2.1, amp: .55 });
    fit([S, Z[3], car], .84); },
  // 08 Combate — golpe no 1º, o 2º chegando, o 3º atrás
  '08': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI / 2, ph: 0, amp: 0, guard: 1, swing: SW });
    pose(Z[0], { x: x + 1.5, z: z + .1, ry: -Math.PI / 2, ph: .4, amp: .3, attack: .45 });
    pose(Z[6], { x: x + 2.6, z: z - 1.5, ry: face(x + 2.6, z - 1.5, x, z), ph: 1.3, amp: .55 });
    pose(Z[9], { x: x + 1.0, z: z - 2.7, ry: face(x + 1.0, z - 2.7, x, z), ph: 3.7, amp: .55 });
    fit([S, Z[0], Z[6], Z[9]], .84); },
  // 11 Armas de fogo — um tiro e todo zumbi do raio vem
  '11': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .5, ph: 0, amp: 0, aim: 1 }); S.bat.visible = false; S.gun.visible = true; S.gun.rotation.x = Math.PI / 2; S.flash.visible = false;
    S.aL.a.rotation.set(-.05, 0, .08); S.aL.el.rotation.x = -.35;            // mão livre baixa (mira com uma mão: sem mão flutuando)
    [[3.0, .7, 1], [3.5, -1.3, 4], [1.9, -2.4, 7], [4.4, 1.9, 11]].forEach(([dx, dz, i], k) => pose(Z[i], { x: x + dx, z: z + dz, ry: face(x + dx, z + dz, x, z), ph: k * 1.9, amp: .55 }));
    fit([S, Z[1], Z[4], Z[7], Z[11]], .84); },
  // 09 Água — o jogo não avisa: fervendo água na fogueira
  '09': () => { const [x, z] = A(0, 0); fire(x + .7, z - .3, 12); potAt(x + .7, .45, z - .3, .8);
    pose(S, { x: x - .45, z: z + .5, ry: face(x - .45, z + .5, x + .7, z - .3), ph: 0, amp: 0, crouch: .55, lean: .15 }); S.bat.visible = false;
    for (let n = 0; n < 3; n++) puff(x + .7, .75, z - .3, 10 + n * 9, { n: 2, seed: n + 2, life: 30, size: .18, rise: .9, color: '#ffffff', op: .45 });
    fit([S, FIRE_, pot], .84); },
  // 10 Gerador — abaixo de 20% pode explodir
  '10': () => { const [x, z] = A(0, 0); gen.visible = true; gen.position.set(x + .95, 0, z - .45); gen.rotation.set(0, -.3, 0);
    pose(S, { x: x - .5, z: z + .45, ry: face(x - .5, z + .45, x + .95, z - .45), ph: 0, amp: 0, look: .1 }); S.bat.visible = false;
    S.aR.a.rotation.set(-.12, 0, -.12); S.aR.el.rotation.x = -.25;            // braço solto segurando o galão
    inHand(S, CAN, 1); CAN.rotation.y += Math.PI / 2;
    fit([S, gen], .84); },
  // 12 Agricultura — a culpa não é dos zumbis (horta + tomate na mão)
  '12': () => { const [x, z] = A(0, 0); const PLS = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) PLS.push(plant(x + .7 + c * .95, z - 1.0 + r * .85, r * 3 + c + 1));
    pose(S, { x: x - .5, z: z + .45, ry: face(x - .5, z + .45, x + 1.2, z - .6), ph: 0, amp: 0, hold: .9, look: .2 }); S.bat.visible = false;
    const tom = icon('Item_Tomato', .32); tom.visible = true; tom.position.copy(hand()).add(new THREE.Vector3(0, .02, 0));
    fit([S, ...PLS], .84); },
  // 28 Agricultura (B42.22) — agachado, regador do jogo na mão, olhando para baixo (horta morrendo); sem planta 3D genérica: as plantas entram como ícones na capa
  '28': () => { const [x, z] = A(0, 0);
    pose(S, { x, z, ry: Math.PI * .5, ph: 0, amp: 0, crouch: .45, lean: .3, hold: .9, look: -.35 }); S.bat.visible = false;
    const rg = icon('Item_WateringCan', .42); rg.visible = true; rg.position.copy(hand()).add(new THREE.Vector3(.04, -.02, 0));
    fit([S, rg], .8); },
  // TEASER Diário de sobrevivente (10/12) — lendo o diário (w_bookhand) com o isqueiro do jogo aceso (w_lighter), horda chegando por trás
  'diario': () => { const [x, z] = A(0, 0), ry = Math.PI * .5;
    pose(S, { x, z, ry, ph: 0, amp: 0, clip: ['s_idle', 0, true, ['s_read', 24, true]] }); S.bat.visible = false; PZ.apoiar && PZ.apoiar(S, 0);
    const bk = PZ.propMesh('w_bookhand', 'bookred'); bk.material.side = THREE.DoubleSide;
    bk.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1)));
    const BK = new THREE.Group(); BK.add(bk); PZ.attach(S, 'Bip01_Prop2', BK);
    const IQ = PZ.itemModel('w_lighter', 'lighterdisposable'); IQ.scale.setScalar(1 / 1.94); const IG = new THREE.Group(); IG.add(IQ); PZ.attach(S, 'Bip01_Prop1', IG);
    PZ.sync && PZ.sync(S); scene.updateMatrixWorld(true);
    let me; IQ.traverse(o => { if (o.isMesh) me = o; }); me.geometry.computeBoundingBox(); const gb = me.geometry.boundingBox;
    const tip = me.localToWorld(new THREE.Vector3(gb.max.x, (gb.min.y + gb.max.y) / 2, (gb.min.z + gb.max.z) / 2));
    const fl = new THREE.Mesh(new THREE.ConeGeometry(.012, .05, 10), new THREE.MeshBasicMaterial({ color: '#ffb347' })); fl.position.copy(tip).add(new THREE.Vector3(0, .03, 0)); scene.add(fl);
    const fc = new THREE.Mesh(new THREE.ConeGeometry(.006, .026, 8), new THREE.MeshBasicMaterial({ color: '#fff3c4' })); fc.position.copy(tip).add(new THREE.Vector3(0, .022, 0)); scene.add(fc);
    const lz = new THREE.PointLight('#ff7a1e', 2.2, 3, 1.4); lz.position.copy(tip).add(new THREE.Vector3(0, .06, 0)); scene.add(lz);
    pose(Z[3], { x: x - 1.5, z: z - 1.0, ry: face(x - 1.5, z - 1.0, x, z), ph: .8, amp: .55 });
    pose(Z[8], { x: x - 1.9, z: z + .2, ry: face(x - 1.9, z + .2, x, z), ph: 2.6, amp: .55 });
    fit([S, Z[3], Z[8], BK], .8); },
};

frame(40); light('day'); dust.visible = false;
scene.background = new THREE.Color(BG); scene.fog = null;
await SC[C](); await Promise.all(window.__TILES || []); draw();
// cabeças no tamanho real da foto (o canvas; o motor não usa __PR, então não multiplicar por 2)
{ const cvW = document.querySelector('canvas').width, cvH = document.querySelector('canvas').height, out = []; [['S', S], ...Z.map((z, i) => ['Z' + i, z])].forEach(([n, h]) => { if (!h.g.visible) return; const v = h.neck.getWorldPosition(new THREE.Vector3()); v.y += .45; v.project(cam); out.push(n + ':' + Math.round((v.x + 1) / 2 * cvW) + ',' + Math.round((1 - v.y) / 2 * cvH)); }); console.warn('HEADS ' + out.join(' ')); }
if (q.get('dbg')) { const sp = S.g.position; scene.traverse(o => { if (!o.isMesh) return; let v = true; for (let p = o; p; p = p.parent) if (!p.visible) v = false; if (!v) return; const w = o.getWorldPosition(new THREE.Vector3()); if (Math.hypot(w.x - sp.x, w.z - sp.z) < 1.2 && w.y > .9) console.warn('M', o.geometry.type, w.x.toFixed(2), w.y.toFixed(2), w.z.toFixed(2), o.material.color && o.material.color.getHexString(), o.parent && o.parent.type); }); }
window.__done = true;
