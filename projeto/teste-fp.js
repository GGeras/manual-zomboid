// RASCUNHO de teste (10/12): primeira pessoa. O sobrevivente anda pela rua, olha a picape, faz carinho na vaca e enfrenta um zumbi.
// A câmera é a do motor (ortográfica) com a projeção trocada por perspectiva só nesta página: o engine.js não muda.
import { THREE, U, PZ, S, Z, scene, cam, pose, frame, draw, strike, burst, hitFx, sun } from './engine.js';
const { clamp, lerp } = U;
const PI = Math.PI, sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const face = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz);
const angLerp = (a, b, t) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return a + d * t; };

// ---------- perspectiva (vertical 9:16) ----------
const FOV = 72, NEAR = .11, FAR = 160;
function perspectiva() {
  const top = NEAR * Math.tan((FOV * PI / 180) / 2), right = top * 1080 / 1920;
  cam.projectionMatrix.makePerspective(-right, right, top, -top, NEAR, FAR);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
}

// ---------- elenco (malhas do jogo) ----------
const PICAPE = PZ.vehicle('pickup', '#7a2a22'); PICAPE.position.set(3.2, 0, -1.15); scene.add(PICAPE);   // = car() do engine (frente +x)
const VACA = PZ.animalPZ('A_cow', 1.94 * .74); VACA.position.set(2.6, 0, 6.4); VACA.rotation.y = -2.3; scene.add(VACA);
const GALINHA = PZ.animalPZ('A_hen', 1.94); GALINHA.position.set(.6, 0, 6.9); GALINHA.rotation.y = .8; scene.add(GALINHA);
const ZB = Z[3];
// porta 3D do jogo (PZ.porta, 10/12: add_portas.py, models_X/IsoObject): fica à direita da rua; abre enquanto ele olha em volta
const PORTA = PZ.porta('madeira'); PORTA.position.set(3.0, 0, 2.15); PORTA.rotation.y = PI / 2; scene.add(PORTA);

// altura dos olhos pelo tamanho do personagem do jogo
const CABECA = S.g.getObjectByName('Bip01_Head');
// céu de dia (a câmera isométrica nunca mostra o céu; em primeira pessoa aparece)
const CEU = '#a9c6dc';

// ---------- roteiro (quadros, 30 fps) ----------
const A = [-10, 1], B = [-1.2, 1], C = [1.2, 4.6], D = [1.6, 3.2];
const HIT = 560;                       // quadro do golpe no zumbi
function estado(f) {
  // posição, direção do corpo, clipe, direção do olhar (yaw relativo e pitch)
  if (f < 150) { const t = f / 150; return { x: lerp(A[0], B[0], t), z: lerp(A[1], B[1], t), ry: PI / 2, clip: ['s_walk', f, true], yaw: Math.sin(f / 22) * .06 + sm((f - 95) / 55) * .55, pitch: -.04, anda: 1 }; }
  if (f < 270) { const t = (f - 150) / 120; return { x: B[0], z: B[1], ry: PI / 2, clip: ['s_idle', f, true], yaw: lerp(.55, -.25, sm(t)) + .5 * Math.sin(t * PI) * .5, pitch: lerp(-.04, -.18, Math.sin(t * PI)), anda: 0 }; }
  if (f < 360) { const t = sm((f - 270) / 90), ry = angLerp(PI / 2, face(B[0], B[1], C[0], C[1]), clamp((f - 270) / 20));
    return { x: lerp(B[0], C[0], t), z: lerp(B[1], C[1], t), ry, clip: ['s_walk', f, true], yaw: 0, pitch: lerp(-.06, -.35, t), anda: 1 }; }
  if (f < 440) return { x: C[0], z: C[1], ry: face(C[0], C[1], VACA.position.x, VACA.position.z), clip: ['s_petcow', f - 360, true], yaw: Math.sin((f - 360) / 30) * .08, pitch: -.42, anda: 0 };
  // zumbi: vira para a rua, recua um pouco e acerta com o taco
  const ryZ = face(D[0], D[1], 9, 1), t = sm((f - 440) / 40);
  return { x: lerp(C[0], D[0], t), z: lerp(C[1], D[1], t), ry: angLerp(face(C[0], C[1], VACA.position.x, VACA.position.z), ryZ, t), clip: null, yaw: 0, pitch: -.08, anda: f < 480 ? 1 : 0 };
}
function zpos(f) {
  if (f < 430) return null;
  const s = estado(f), dir = new THREE.Vector3(Math.sin(s.ry), 0, Math.cos(s.ry));
  const alvo = new THREE.Vector3(s.x, 0, s.z).addScaledVector(dir, 1.45);   // distância do taco (README)
  const ini = new THREE.Vector3(12, 0, 1), chega = HIT - 8, t = clamp((f - 430) / (chega - 430));
  return f < chega ? ini.clone().lerp(alvo, t) : alvo;
}
function zumbi(f) {
  const p = zpos(f); if (!p) { ZB.g.visible = false; return null; }
  const s = estado(f), chega = HIT - 8, ry = face(p.x, p.z, s.x, s.z);
  if (f < chega) pose(ZB, { x: p.x, z: p.z, ry, clip: ['z_walk', f, true] });
  else if (f < HIT) pose(ZB, { x: p.x, z: p.z, ry, attack: (f - chega) / 8 });
  else pose(ZB, { x: p.x, z: p.z, ry, dead: f - HIT, deadStyle: 0 });
  return p;
}

// ---------- olhar ----------
// alvo cru: para onde a cabeça quer olhar em cada quadro
function alvoOlhar(f) {
  const s = estado(f); let yaw = s.ry + s.yaw, pitch = s.pitch;
  if (f >= 40 && f < 85) pitch -= .75 * Math.sin(PI * (f - 40) / 45);          // olha os próprios pés andando
  if (f >= 440) { const p = zpos(f);
    if (f < 478) { yaw = s.ry + .25; pitch = -.95; }                            // olha o taco na mão
    else if (p) { yaw = face(s.x, s.z, p.x, p.z); pitch = f >= HIT + 4 ? -.75 : -.05; } }
  return { yaw, pitch };
}
// mola criticamente amortecida: o olhar chega devagar, sem tranco (igual em qualquer seek)
const _olhar = [];
function olhar(f) {
  if (!_olhar.length) { let y = alvoOlhar(0).yaw, p = alvoOlhar(0).pitch, vy = 0, vp = 0; const w = 7, dt = 1 / 30;
    for (let i = 0; i <= 720; i++) { const a = alvoOlhar(i); let dy = (a.yaw - y) % (2 * PI); if (dy > PI) dy -= 2 * PI; if (dy < -PI) dy += 2 * PI;
      vy += (w * w * dy - 2 * w * vy) * dt; y += vy * dt; vp += (w * w * (a.pitch - p) - 2 * w * vp) * dt; p += vp * dt; _olhar.push({ yaw: y, pitch: p }); } }
  return _olhar[clamp(f, 0, _olhar.length - 1)];
}

// ---------- quadro ----------
// take de céu: window.CEU_IMG = png 360° (equiretangular, só a metade de cima); TAKE_CEU = giro parado olhando o céu
let DOMO = null;
const _ceuPronto = window.CEU_IMG ? new THREE.TextureLoader().loadAsync(window.CEU_IMG).then(tx => {
  tx.magFilter = THREE.NearestFilter; tx.minFilter = THREE.NearestFilter; tx.generateMipmaps = false; tx.colorSpace = THREE.SRGBColorSpace;
  DOMO = new THREE.Mesh(new THREE.SphereGeometry(150, 48, 24, 0, 2 * PI, 0, PI / 2), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false }));
  DOMO.renderOrder = -1; DOMO.rotation.y = window.CEU_GIRO ?? PI; scene.add(DOMO); }) : Promise.resolve();
let _t = 0;
function render(t) {
  const f = window.TAKE_CEU ? 200 : Math.round(t * 30); frame(f); scene.background.set(CEU); scene.fog.color.set(CEU); scene.fog.near = 35; scene.fog.far = 120;   // light() do motor muda a cor no lugar: reaplica depois
  const s = estado(f), pz = zumbi(f);
  if (f < 440) pose(S, { x: s.x, z: s.z, ry: s.ry, clip: s.clip });
  else pose(S, { x: s.x, z: s.z, ry: s.ry, guard: 1, swing: strike(f - (HIT - 14), 14) });
  if (f >= 360 && f < 440) PZ.animalClip(VACA, 'cow_pet', f - 360, true); else PZ.animalClip(VACA, f < 360 ? 'cow_eat' : 'cow_idle', f, true);
  PORTA.userData.abrir(-1.5 * sm((f - 190) / 60));
  PZ.animalClip(GALINHA, f < 300 ? 'hen_eat' : 'hen_walk', f + 11, true); if (f >= 300) GALINHA.position.set(.6 + (f - 300) * .006, 0, 6.9 + (f - 300) * .004);

  // olhar: segue o corpo; no zumbi, mira a cabeça dele
  let { yaw, pitch } = olhar(f);
  if (window.TAKE_CEU) { yaw = PI / 2 - 1.1 + t * .55; pitch = .05 + .35 * Math.sin(PI * t / window.__duration); }
  // olho = na frente da cabeça do esqueleto do jogo (acompanha o balanço do andar e o corpo no golpe; a cabeça fica atrás da câmera)
  S.bat.visible = f >= 440;
  PZ.syncAll(); S.g.updateMatrixWorld(true);
  const cab = CABECA.getWorldPosition(new THREE.Vector3());
  // corpo visível: some só com a cabeça (osso em escala ~0); olho fica no lugar dos olhos
  // (cabeça fica; o plano de corte próximo esconde o rosto)
  const tranco = f >= HIT && f < HIT + 8 ? (1 - (f - HIT) / 8) * .05 : 0;
  const fw = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  const olho = cab.clone().add(new THREE.Vector3(0, .09, 0)).add(new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(.15));
  olho.x += (Math.sin(f * 7.1) * tranco); olho.y += Math.cos(f * 5.3) * tranco;
  cam.position.copy(olho); cam.lookAt(olho.clone().add(fw)); cam.updateMatrixWorld(true);
  perspectiva();
  if (DOMO) DOMO.position.copy(cam.position).setY(cam.position.y - 6);

  if (pz && f >= HIT && f < HIT + 14) { hitFx(pz.x, 1.55, pz.z, f - HIT, 0); burst(pz.x, 1.5, pz.z, f - HIT, 14, 3, yaw); }
  // sol acompanha o personagem (sombra no quadro)
  sun.position.set(s.x - 6, 12, s.z + 9); sun.target.position.set(s.x, 0, s.z); sun.target.updateMatrixWorld();
  PICAPE.visible = true; PORTA.visible = true;
  draw();
}
window.__seek = t => render(_t = t);
Promise.all([...(window.__TILES || []), _ceuPronto]).then(() => { render(0); window.__done = true; window.__pronto(); });
