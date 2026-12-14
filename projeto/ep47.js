// EP 47 — Corte Ruim — cenas 3D (rascunho v1, 14/12/2026). Lugar: fazenda() (nicho "Abate e esquartejar").
// Vaca = modelo e clipes do jogo (A_cow: cow_dead no chão; as do cercado A vêm do próprio lugar). Faca de Caça, Bife e Carne Bovina = malhas do jogo
// do catálogo (objeto.huntingknife, objeto.steak, objeto.beef), no chão ao lado do corpo. Ele esquarteja agachado (gesto do jogo, s_makinglow).
import { THREE, PZ, pose, S, Z, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, solto, tileLuz, camOn, clima, clarao } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
const { clamp, lerp } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const FZ = fazenda(-60, 80), KC = FZ.C, K = KC.at;
const VX = -.9, VZ = 1.0;                          // onde a vaca abatida fica (ladrilhos do lugar): faixa livre ao lado do celeiro
const VACA = PZ.animalPZ('A_cow', 1.94 * .74); VACA.position.set(VX, 0, VZ); VACA.rotation.y = 2.2; KC.G.add(VACA);
PZ.animalClip(VACA, 'cow_dead', 200, false); VACA.updateMatrixWorld(true); VACA.traverse(m => { if (m.isSkinnedMesh) m.skeleton.update(); });
VACA.position.y += .02 - new THREE.Box3().setFromObject(VACA, true).min.y;
const OBJ = window.__OBJ47 = {};
window.__TILES.push((async () => { for (const c of ['Food', 'Weapon']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = n => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94);
  const poe = (nome, malha, x, z, ry = 0) => { OBJ[nome] = solto(KC, it(malha), x, .03, z, { ry }); OBJ[nome].visible = false; };
  poe('faca', 'huntingknife', VX + 1.0, VZ + 1.35, .8); OBJ.faca.scale.multiplyScalar(.55);
  poe('c0', 'steak', VX + 1.5, VZ + .2, .2); poe('c1', 'beef', VX + 1.85, VZ + .5, 1.1); poe('c2', 'steak', VX + 2.15, VZ + .85, 2.0); })());
const mostra = (...ns) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = ns.includes(n); });

const fora = () => { clima('', 0); clarao(0); light('day'); KC.show(); tileLuz('#ffffff'); Z.forEach(z => { z.g.visible = false; }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; };
const CAMV = Math.PI / 4, P = K(VX + .75, VZ + 1.0), RY_V = Math.atan2(K(VX, VZ).x - P.x, K(VX, VZ).z - P.z);   // ele ao lado do corpo, virado para ele
const CN = n => { const c = PZ.MODELS.clips[n]; return c ? (c.n || 60) : 60; };
const ele = (lf, p, ry, clip, sp = .8, loop = true) => { pose(S, { x: p.x, z: p.z, ry, clip: [clip, loop ? lf * sp : Math.min(lf * sp, CN(clip) - 1), loop] }); PZ.apoiar(S, 0); };
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
const foco = (c, p, lf, len, h0, h1, dx = 0, dz = 0) => camOn(c, p.x + dx, p.z + dz, lerp(h0, h1, sm(lf / Math.max(len, 1))), .64);
const MEIO = K(VX + .5, VZ + .6), PASTO = FZ.A;

const TOMADAS = [
  // 0 gancho: agachado esquartejando a vaca no chão
  (lf, f, len, c) => { mostra('faca'); ele(lf, P, RY_V, 's_makinglow'); foco(c, MEIO, lf, len, 5.2, 4.6); },
  // 1 os três cortes: a carne tirada ao lado do corpo
  (lf, f, len, c) => { mostra('faca', 'c0', 'c1', 'c2'); ele(lf, P, vira(lf, RY_V, CAMV, 14), 's_idle'); foco(c, K(VX + 1.4, VZ + .7), lf, len, 4.6, 4.0); },
  // 2 a fome de cada corte
  (lf, f, len, c) => { mostra('faca', 'c0', 'c1', 'c2'); ele(lf, P, CAMV, 's_idle'); foco(c, K(VX + 1.7, VZ + .6), lf, len, 3.6, 3.2); },
  // 3 nível de Abate: ele olha o corpo
  (lf, f, len, c) => { mostra('faca'); ele(lf, P, vira(lf, CAMV, RY_V, 14), 's_idle'); foco(c, MEIO, lf, len, 5.4, 4.8); },
  // 4 animal maior e com mais carne: as vacas vivas no cercado
  (lf, f, len, c) => { mostra(); ele(lf, P, RY_V, 's_idle'); foco(c, PASTO, lf, len, 8.4, 7.4); },
  // 5 mais nível, mais carne
  (lf, f, len, c) => { mostra('faca', 'c0', 'c1', 'c2'); ele(lf, P, CAMV, 's_idle'); foco(c, MEIO, lf, len, 5.6, 5.0); },
  // 6 esquartejando: o gesto do jogo
  (lf, f, len, c) => { mostra('c0'); ele(lf, P, RY_V, 's_makinglow'); foco(c, MEIO, lf, len, 4.6, 4.0); },
  // 7 XP: nobre × ruim
  (lf, f, len, c) => { mostra('faca', 'c0', 'c1'); ele(lf, P, CAMV, 's_idle'); foco(c, MEIO, lf, len, 5.2, 4.8); },
  // 8 conselho: ele olha o pasto e faz joinha
  (lf, f, len, c) => { mostra('faca'); ele(lf, P, CAMV, lf < 24 ? 's_idle' : 's_thumbsup', .8, lf < 24); foco(c, MEIO, lf, len, 6.4, 5.8); },
  // 9 fecho
  (lf, f, len, c) => { mostra('faca'); ele(lf, P, CAMV, 's_idle'); foco(c, P, lf, len, 5.4, 5.0); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(); fn(lf, f, len, c); }));
