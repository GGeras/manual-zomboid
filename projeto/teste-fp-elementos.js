// RASCUNHO de análise (10/12): elementos 3D novos do jogo vistos em primeira pessoa. Não é episódio.
// Ele anda no gramado: à esquerda os 13 tipos de portão de cerca (abrem quando ele passa), à direita as portas 3D;
// para na lavanderia e arromba uma porta com o pé de cabra do jogo (clipes s_crowbar_l_*).
// Câmera = a do teste-fp (perspectiva trocada só nesta página, olho no osso Bip01_Head, olhar com mola).
import { THREE, U, PZ, S, scene, cam, pose, frame, draw, sun } from './engine.js';
const { clamp, lerp } = U;
const PI = Math.PI, sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };

const FOV = 72, NEAR = .11, FAR = 160;
function perspectiva() {
  const top = NEAR * Math.tan((FOV * PI / 180) / 2), right = top * 1080 / 1920;
  cam.projectionMatrix.makePerspective(-right, right, top, -top, NEAR, FAR);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

await PZ.loadIso();
const CENA = [];   // tudo que é nosso: o frame() do motor esconde o resto, reacendemos aqui
const pos = (o, x, z, ry = 0) => { o.position.set(x, 0, z); o.rotation.y = ry; scene.add(o); CENA.push(o); return o; };
const largura = g => { g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g); return [b.min.x, b.max.x]; };

// ---------- esquerda (z = 7): portões de cerca, um de cada tipo (lado N do jogo) ----------
const ZP = 7.0, PORTOES = [];
{ let x = -9;
  for (const k of ['cerca_0', 'cerca_4', 'cerca_8', 'cerca_12', 'cerca_16', 'cerca_24', 'cerca_28', 'cerca_33', 'cerca_49', 'cerca_65', 'cerca_81', 'cerca_97', 'cerca_128']) {
    const g = PZ.porta(k), [a, b] = largura(g); pos(g, x - a, ZP); PORTOES.push([g, x - a]); x += b - a + .35; } }
// ---------- direita (z = 3,1): portas 3D ----------
const ZD = 3.1, PORTAS = [];
{ let x = -3;
  for (const k of ['madeira', 'casa_se', 'banheiro', 'baixa', 'casa_e', 'casa_d']) {
    const g = PZ.porta(k), [a, b] = largura(g); pos(g, x - a, ZD, 0); PORTAS.push([g, x - a]); x += b - a + (k === 'casa_e' ? .02 : .5); } }
// ---------- fim: lavanderia e a porta do arrombamento ----------
const LAV = pos(PZ.objetoIso('lavanderia'), 8.0, 6.7, -PI / 2);
const ALVO = pos(PZ.porta('casa_se'), 0, 0, PI / 2);   // folha no plano YZ, de frente para quem chega por +x (lugar: MAO, abaixo)
const PE = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_crowbar', 'w_crowbar'));   // pé de cabra do jogo na mão

const CABECA = S.g.getObjectByName('Bip01_Head');
// onde fica a ponta do pé de cabra no meio do clipe do jogo: a borda livre da porta vai ali e o olhar mira ali
const MAO = (() => { pose(S, { x: 7.85, z: 5.0, ry: PI / 2, clip: ['s_crowbar_l_loop', 12, false] }); PZ.syncAll(); S.g.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(PE), c = b.getCenter(new THREE.Vector3()); return c; })();
ALVO.position.set(MAO.x + .12, 0, MAO.z - .78);   // dobradiça longe; borda livre (z + 0,8) encosta no pé de cabra
const CEU = '#a9c6dc';

// ---------- roteiro (30 fps) ----------
const X0 = -10, X1 = 7.6, ZW = 5.1, A0 = 60, A1 = 430;     // caminhada
const CB = 500;                                             // início do arrombamento
const CLIPES = [['s_crowbar_l_in', 36], ['s_crowbar_l_loop', 26], ['s_crowbar_l_loop', 26], ['s_crowbar_l_ok', 52]];
function crowbar(f) { let t = f - CB; for (const [c, n] of CLIPES) { if (t < n) return [c, t, false]; t -= n; } return ['s_idle', t, true]; }
const FIM_CB = CB + CLIPES.reduce((s, [, n]) => s + n, 0);
function estado(f) {
  const xa = lerp(X0, X1, sm((f - A0) / (A1 - A0)) * .15 + clamp((f - A0) / (A1 - A0)) * .85);
  if (f < A0) return { x: X0, z: ZW, ry: PI / 2, clip: ['s_idle', f, true], yaw: -.55 * sm(f / A0), pitch: -.08 };
  if (f < A1) { const lado = f < 245 ? -.95 : f < 265 ? lerp(-.95, .95, sm((f - 245) / 20)) : .95;   // esquerda = portões; direita = portas
    return { x: xa, z: ZW, ry: PI / 2, clip: ['s_walk', f, true], yaw: lado + Math.sin(f / 22) * .05, pitch: -.12 }; }
  if (f < CB) { const t = sm((f - A1) / 50);   // lavanderia: olha para baixo, depois vira para a porta
    return { x: X1 + .25 * t, z: lerp(ZW, 5.0, t), ry: lerp(PI / 2, PI / 2, t), clip: ['s_idle', f, true], yaw: f < 470 ? -1.15 : lerp(-1.15, 0, sm((f - 470) / 25)), pitch: f < 470 ? -.55 : lerp(-.55, -.1, sm((f - 470) / 25)) }; }
  const e = { x: X1 + .25, z: 5.0 }, dx = MAO.x - e.x, dz = MAO.z - e.z, dy = MAO.y - 1.65;   // olha a ponta do pé de cabra
  return { ...e, ry: PI / 2, clip: crowbar(f), yaw: Math.atan2(dx, dz) - PI / 2, pitch: f < FIM_CB ? Math.atan2(dy, Math.hypot(dx, dz)) : -.08 };
}
const _olhar = [];
function olhar(f) {
  if (!_olhar.length) { let y = estado(0).ry + estado(0).yaw, p = estado(0).pitch, vy = 0, vp = 0; const w = 6, dt = 1 / 30;
    for (let i = 0; i <= 900; i++) { const s = estado(i), ay = s.ry + s.yaw; vy += (w * w * (ay - y) - 2 * w * vy) * dt; y += vy * dt; vp += (w * w * (s.pitch - p) - 2 * w * vp) * dt; p += vp * dt; _olhar.push({ yaw: y, pitch: p }); } }
  return _olhar[clamp(f, 0, _olhar.length - 1)];
}

let DOMO = null;
const _ceu = window.CEU_IMG ? new THREE.TextureLoader().loadAsync(window.CEU_IMG).then(tx => {
  tx.magFilter = THREE.NearestFilter; tx.minFilter = THREE.NearestFilter; tx.generateMipmaps = false; tx.colorSpace = THREE.SRGBColorSpace;
  DOMO = new THREE.Mesh(new THREE.SphereGeometry(150, 48, 24, 0, 2 * PI, 0, PI / 2), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false }));
  DOMO.renderOrder = -1; DOMO.rotation.y = PI; scene.add(DOMO); }) : Promise.resolve();

function render(t) {
  const f = Math.round(t * 30); frame(f); scene.background.set(CEU); scene.fog.color.set(CEU); scene.fog.near = 35; scene.fog.far = 120;
  for (const o of CENA) o.visible = true;
  const s = estado(f); pose(S, { x: s.x, z: s.z, ry: s.ry, clip: s.clip });
  S.bat.visible = false; PE.visible = f >= CB - 20;
  // portões e portas abrem quando ele passa (a folha gira para longe do caminho)
  for (const [g, gx] of PORTOES) g.userData.abrir(1.25 * sm((s.x - gx + 1.2) / 1.6));
  for (const [g, gx] of PORTAS) g.userData.abrir(-1.25 * sm((s.x - gx + .6) / 1.6));
  ALVO.userData.abrir(f < CB + 98 ? -.04 * Math.max(0, Math.sin((f - CB - 36) / 4)) * (f > CB + 36 ? 1 : 0) : -1.4 * sm((f - CB - 98) / 40));   // range no loop, abre no sucesso
  const { yaw, pitch } = olhar(f);
  PZ.syncAll(); S.g.updateMatrixWorld(true);
  const cab = CABECA.getWorldPosition(new THREE.Vector3());
  const fw = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  const olho = cab.clone().add(new THREE.Vector3(0, .09, 0)).add(new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(.15));
  cam.position.copy(olho); cam.lookAt(olho.clone().add(fw)); cam.updateMatrixWorld(true); perspectiva();
  if (DOMO) DOMO.position.copy(cam.position).setY(cam.position.y - 6);
  sun.position.set(s.x - 6, 12, s.z + 9); sun.target.position.set(s.x, 0, s.z); sun.target.updateMatrixWorld();
  draw();
}
window.__seek = t => render(t);
Promise.all([...(window.__TILES || []), _ceu]).then(() => { render(0); window.__done = true; window.__pronto(); });
