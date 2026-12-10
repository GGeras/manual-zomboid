// RASCUNHO de análise (10/12): o cenário do jogo (sprites de Tiles2x/JumboTreesBigs2x) em primeira pessoa. Não é episódio.
// tiles.js em modoFP: paredes com espessura, vão de porta do jogo com a porta 3D, árvores grandes do B42 que giram para a câmera.
// Ele anda na calçada da rua(), vira no caminho da casa, abre a porta e se vira para a rua olhando as árvores.
import { THREE, U, PZ, S, scene, cam, pose, frame, draw, sun } from './engine.js';
import { modoFP, fpCamera, tileLuz } from './tiles.js';
import { rua } from './cenarios.js';
const { clamp, lerp } = U;
const PI = Math.PI, sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };

const FOV = 72, NEAR = .11, FAR = 160;
function perspectiva() {
  const top = NEAR * Math.tan((FOV * PI / 180) / 2), right = top * 1080 / 1920;
  cam.projectionMatrix.makePerspective(-right, right, top, -top, NEAR, FAR);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

const BASE = [...scene.children];   // chão, rua e casas genéricas do motor: escondidos (aqui só entra o cenário do jogo)
modoFP(true);
// casas da rua com o vão de porta do jogo (DoorWallN) e a porta 3D no vão; caminhos da calçada em i = -6 e i = 5
const R = rua(0, 0, 'verao', { bairro: true, casas: [
  [-11, -2, { parede: 'siding', janelas: [-9, -4, 'w-7', 'w-10'], vao: -6, porta3d: 'casa_se', fechada: true, cortina: 'fixtures_windows_curtains_01_26' }],
  [2, 10, { parede: 'tijolo', janelas: [3, 8, 'w-8'], vao: 5, porta3d: 'casa_se', fechada: true, cortina: 'fixtures_windows_curtains_01_10' }]] });
const C = R.C, [PORTA1, PORTA] = C.portas;   // casa de siding, casa de tijolo (a que ele abre)
C.chao('floors_interior_tilesandwood_01_42', 2, -12, 10, -5, { y: .03 });   // piso de dentro da casa de tijolo (visto pelo vão)
const CENA = [C.G];
const CABECA = S.g.getObjectByName('Bip01_Head');
const CEU = '#a9c6dc';

// ---------- roteiro (30 fps) ----------
// calçada da frente: j = 2 (z = 2); caminho até a porta da casa de tijolo: i = 5 (x = 5), parede da fachada em z = -4,5
const XA = -12, XB = 4.98, ZC = 2.15, ZP = -2.95;
function estado(f) {
  if (f < 50) return { x: XA, z: ZC, ry: PI / 2, clip: ['s_idle', f, true], yaw: lerp(-.9, .5, sm(f / 50)), pitch: -.05 };
  if (f < 250) { const t = (f - 50) / 200, x = lerp(XA, XB, t * .9 + sm(t) * .1);
    const yaw = f < 140 ? .85 : f < 165 ? lerp(.85, -.85, sm((f - 140) / 25)) : f < 215 ? -.85 : lerp(-.85, .3, sm((f - 215) / 30));   // casas (esquerda) → árvores e carro (direita)
    return { x, z: ZC, ry: PI / 2, clip: ['s_walk', f, true], yaw: yaw + Math.sin(f / 22) * .05, pitch: f < 140 ? .05 : -.08 }; }
  if (f < 280) return { x: XB, z: ZC, ry: lerp(PI / 2, PI, sm((f - 250) / 30)), clip: ['s_idle', f, true], yaw: 0, pitch: -.04 };
  if (f < 400) { const t = (f - 280) / 120; return { x: XB, z: lerp(ZC, ZP, t * .9 + sm(t) * .1), ry: PI, clip: ['s_walk', f, true], yaw: Math.sin(f / 26) * .12, pitch: f < 340 ? .12 : -.02 }; }
  if (f < 470) return { x: XB, z: ZP, ry: PI, clip: ['s_idle', f, true], yaw: f < 440 ? .45 : 0, pitch: f < 440 ? -.25 : 0 };   // olha a quina da parede e a porta abrindo
  return { x: XB, z: ZP + .1, ry: lerp(PI, 0, sm((f - 470) / 50)), clip: ['s_idle', f, true], yaw: f < 530 ? 0 : lerp(0, .22, sm((f - 530) / 40)), pitch: f < 520 ? 0 : .2 };   // mira a árvore grande do jardim (7, 6)   // vira para a rua: árvores grandes
}
const _olhar = [];
function olhar(f) {
  if (!_olhar.length) { let y = estado(0).ry + estado(0).yaw, p = estado(0).pitch, vy = 0, vp = 0; const w = 6, dt = 1 / 30;
    for (let i = 0; i <= 700; i++) { const s = estado(i), ay = s.ry + s.yaw; vy += (w * w * (ay - y) - 2 * w * vy) * dt; y += vy * dt; vp += (w * w * (s.pitch - p) - 2 * w * vp) * dt; p += vp * dt; _olhar.push({ yaw: y, pitch: p }); } }
  return _olhar[clamp(f, 0, _olhar.length - 1)];
}

let DOMO = null;
const _ceu = window.CEU_IMG ? new THREE.TextureLoader().loadAsync(window.CEU_IMG).then(tx => {
  tx.magFilter = THREE.NearestFilter; tx.minFilter = THREE.NearestFilter; tx.generateMipmaps = false; tx.colorSpace = THREE.SRGBColorSpace;
  DOMO = new THREE.Mesh(new THREE.SphereGeometry(150, 48, 24, 0, 2 * PI, 0, PI / 2), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false }));
  DOMO.renderOrder = -1; DOMO.rotation.y = PI; scene.add(DOMO); }) : Promise.resolve();

function render(t) {
  const f = Math.round(t * 30); frame(f); scene.background.set(CEU); scene.fog.color.set(CEU); scene.fog.near = 30; scene.fog.far = 110;
  BASE.forEach(o => { if (o !== S.g && !o.isLight && !o.isCamera) o.visible = false; });
  for (const o of CENA) o.visible = true; tileLuz('#ffffff');
  const s = estado(f); pose(S, { x: s.x, z: s.z, ry: s.ry, clip: s.clip });
  S.bat.visible = false;
  if (PORTA) PORTA.userData.abrir(-1.3 * sm((f - 420) / 40));   // abre quando ele chega
  if (PORTA1) PORTA1.userData.abrir(0);
  const { yaw, pitch } = olhar(f);
  PZ.syncAll(); S.g.updateMatrixWorld(true);
  const cab = CABECA.getWorldPosition(new THREE.Vector3());
  const fw = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  const olho = cab.clone().add(new THREE.Vector3(0, .09, 0)).add(new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(.15));
  cam.position.copy(olho); cam.lookAt(olho.clone().add(fw)); cam.updateMatrixWorld(true); perspectiva(); fpCamera(cam);
  if (DOMO) DOMO.position.copy(cam.position).setY(cam.position.y - 6);
  sun.position.set(s.x - 6, 12, s.z + 9); sun.target.position.set(s.x, 0, s.z); sun.target.updateMatrixWorld();
  draw();
}
window.__seek = t => render(t);
Promise.all([...(window.__TILES || []), _ceu]).then(() => { render(0); window.__done = true; window.__pronto(); });
