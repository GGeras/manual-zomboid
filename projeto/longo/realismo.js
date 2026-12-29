// longo/realismo.js (kit) — NADA SOLTO NO CENÁRIO (29/12: "elementos sem gerar sombra e receber iluminação, parecendo soltos";
// "personagem anda e continua no mesmo lugar"; "guaxinim deslizando").
// 1) contato(): sombra de contato macia sob móvel, carro, item e bicho; segue(): a mesma sombra acompanhando um corpo.
// 2) NATURAL + passada(): o quadro de quem anda sai da DISTÂNCIA percorrida, nunca do relógio: o pé não patina e quem não anda não pedala.
import { THREE } from '../engine.js';

// metros por segundo que cada clipe anda tocado a 30 fps (medido no pé de apoio do próprio boneco/bicho)
export const NATURAL = { s_walk: 2.35, s_run: 4.17, s_walksneak: 2.15, z_walk: 1.46, raccoon_walk: .6, doe_walk: 1.58, rat_walk: .57 };

// distância andada até s e velocidade agora, para um ator fn(x) -> { p, clip }
export function passada(fn, s) {
  const h = 1 / 15, n = Math.ceil(s / h); let dist = 0, ant = fn(0).p;
  for (let i = 1; i <= n; i++) { const p = fn(Math.min(s, i * h)).p; dist += Math.hypot(p.x - ant.x, p.z - ant.z); ant = p; }
  const a = fn(Math.max(0, s - .05)).p, b = fn(Math.max(0, s - .05) + .1).p;
  return { dist, vel: Math.hypot(b.x - a.x, b.z - a.z) / .1 };
}

let TEX = null;
function textura() {
  if (TEX) return TEX;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.filter = 'blur(13px)'; x.fillStyle = '#000'; x.beginPath(); x.roundRect(27, 27, 74, 74, 28); x.fill();
  return (TEX = new THREE.CanvasTexture(c));
}
const GEO = () => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); return g; };
let geo = null;
function mancha(op) {
  const m = new THREE.Mesh((geo ??= GEO()), new THREE.MeshBasicMaterial({ color: '#000', map: textura(), transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.userData.semLuz = true; m.userData.contato = true; m.renderOrder = 1; return m;
}

// sombra presa embaixo do objeto (gira e anda com ele). chao: só se o objeto estiver apoiado no chão (mapa); max: peça maior que isso é cenário, não objeto
const CX = new THREE.Box3(), T = new THREE.Vector3(), E = new THREE.Vector3(), P = new THREE.Vector3();
export function contato(o, { op = .5, chao = false, max = 7 } = {}) {
  if (!o || o.userData.comContato) return;
  const giro = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateWorldMatrix(true, true);
  CX.makeEmpty(); o.traverse(m => { if (!m.isMesh || m.userData.contato || m.userData.semLuz) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); CX.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); });
  o.getWorldPosition(P); o.getWorldScale(E); o.rotation.copy(giro); o.updateWorldMatrix(true, true);
  if (CX.isEmpty()) return; CX.getSize(T);
  if (T.x > max || T.z > max || T.y < .06 || chao && CX.min.y > .25) return;
  const m = mancha(op);
  m.position.set(((CX.min.x + CX.max.x) / 2 - P.x) / E.x, (CX.min.y - P.y + .009) / E.y, ((CX.min.z + CX.max.z) / 2 - P.z) / E.z);
  m.scale.set((T.x * 1.3 + .08) / Math.abs(E.x), 1, (T.z * 1.3 + .08) / Math.abs(E.z));
  o.userData.comContato = true; o.add(m);
}

// sombra de contato de um corpo (personagem, zumbi): cobre os ossos, de pé ou caído
export function sombraDeCorpo(scene, op = .42) {
  const m = mancha(op); m.visible = false; scene.add(m);
  return (h) => {
    if (!h) { m.visible = false; return; }
    h.g.updateMatrixWorld(true); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const nome of ['Bip01_Pelvis', 'Bip01_Head', 'Bip01_L_Foot', 'Bip01_R_Foot']) { const b = h.pz.bones[nome]; if (!b) continue; b.getWorldPosition(T); x0 = Math.min(x0, T.x); x1 = Math.max(x1, T.x); z0 = Math.min(z0, T.z); z1 = Math.max(z1, T.z); }
    if (x0 > x1) { m.visible = false; return; }
    m.visible = true; m.position.set((x0 + x1) / 2, .013, (z0 + z1) / 2); m.scale.set(x1 - x0 + .55, 1, z1 - z0 + .55);
  };
}
