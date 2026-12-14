// Personagens do canal (Klistro e o parceiro do fone JBL) com malhas e texturas do jogo
// ?i=0|1 personagem · ?v=corpo|rosto · ?ry=giro (rad)
import { THREE, PZ, scene, cam, setCam, frame, draw, pose, light, S, Z } from './engine.js';
import { PERSONAGENS } from './personagens.cfg.js';
const q = new URLSearchParams(location.search), V = q.get('v') || 'corpo', I = +(q.get('i') || 0), ry = +(q.get('ry') || .5);
const LX = -150, LZ = 150;
frame(40); light('day'); scene.background = new THREE.Color('#201d19'); scene.fog = null; S.g.visible = false; Z.forEach(z => z.g.visible = false);
const catcher = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .5 })); catcher.rotation.x = -Math.PI / 2; catcher.position.set(LX, .005, LZ); catcher.receiveShadow = true; scene.add(catcher);
const cfg = { ...PERSONAGENS[I].cfg, bat: false }; if (q.get('ph')) { const a = q.get('ph').split(',').map(Number); cfg.phones = { ...cfg.phones, p: a.slice(0, 3), r: a.slice(3, 6), s: a[6] || 1, perm: q.get('perm') !== '0' }; } if (q.get('hair')) cfg.hair = q.get('hair'); if (q.get('hl')) cfg.phones = { ...cfg.phones, osso: q.get('hl') };
const h = PZ.humanPZ(cfg, scene);
if (q.get('clip') === '0') pose(h, { x: LX, z: LZ, ry, ph: 0, amp: 0, look: +(q.get('look') || 0) }); else pose(h, { x: LX, z: LZ, ry, clip: ['s_idle', 6, true] }); PZ.apoiar(h, 0);
if (V === 'rosto') { const p = h.neck.getWorldPosition(new THREE.Vector3()); setCam(p.x, p.z, +(q.get('h') || .8), p.y + .08, { still: 1 }); } else setCam(LX, LZ, 2.5, 0.95, { still: 1 });
draw(); window.__done = true;
