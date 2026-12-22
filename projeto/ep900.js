// EP 900 — laboratório de movimento (ver ep900.cfg.js)
import { THREE, S, scene, PZ } from './engine.js';
import { camOn } from './cenarios.js';
import * as K from './tomada.js';
const { rodar, prepara, seq, hora, luz, corpo, junto, maos } = K, V = (x, z) => new THREE.Vector3(x, 0, z), LESTE = Math.PI / 2;
window.__TILES.push((async () => { const m = (await import('./assets/pz/itens/SportsWeapon.js')).default; await PZ.addModelos(m); })());
prepara('s_idle', 's_walk', 's_run', 's_sitground', 's_eatcan', 's_idlebat', 's_runbat', 's_attackbat01_hitb', 's_lootlow', 's_asleep', 's_deadbody_onback');
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
const CHAO = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshLambertMaterial({ color: '#8d9a78' })); CHAO.rotation.x = -Math.PI / 2; CHAO.receiveShadow = true; scene.add(CHAO);
luz({ sol: .72, solForte: true });
const reta = (lf, a, b, t0, t1) => { const u = Math.max(0, Math.min(1, (lf - t0) / (t1 - t0))); return V(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u); };
const cena = (c, x, z) => { hora(9); camOn(c, x, z, 7); };
rodar([
  (lf, f, len, c) => { seq(lf, f, reta(lf, V(-1.5, 0), V(1.5, 0), 50, 130), LESTE, [[0, 's_idle'], [50, 's_walk'], [130, 's_idle']], { novo: true, semGesto: true }); cena(c, 0, 0); },
  (lf, f, len, c) => { seq(lf, f, reta(lf, V(-2.5, 0), V(2.5, 0), 45, 95), LESTE, [[0, 's_idle'], [45, 's_run'], [95, 's_idle']], { novo: true, semGesto: true }); cena(c, 0, 0); },
  (lf, f, len, c) => { seq(lf, f, V(0, 0), LESTE / 2, [[0, 's_idle'], [100, 's_sitground'], [220, 's_idle']], { novo: true, semGesto: true }); cena(c, 0, 0); },
  (lf, f, len, c) => { corpo({ frio: true }); seq(lf, f, V(0, 0), LESTE / 2, [[0, 's_idle']], { novo: true }); cena(c, 0, 0); },
  (lf, f, len, c) => { seq(lf, f, reta(lf, V(-2.5, 0), V(2.5, 0), 20, 160), LESTE, [[0, 's_idle'], [20, 's_walk'], [160, 's_idle']], { novo: true, semGesto: true }); if (window.EP.fluido) junto('s_eatcan', 40, 150, { parte: 'bracos' }); cena(c, 0, 0); },
  (lf, f, len, c) => { seq(lf, f, reta(lf, V(-2.5, 0), V(1.5, 0), 40, 85), LESTE, [[0, 's_idlebat'], [40, 's_runbat'], [85, 's_idlebat'], [130, 's_attackbat01_hitb', { vel: 1 }], [175, 's_idlebat']], { novo: true, semGesto: true }); maos({ R: 'baseballbat' }); cena(c, 0, 0); },
  (lf, f, len, c) => { seq(lf, f, V(0, 0), LESTE, [[0, 's_deadbody_onback'], [110, 's_idle']], { novo: true, semGesto: true }); cena(c, 0, 0); },
]);
