// EP 47 — Corte Ruim — cenas 3D (rascunho v2, 14/12/2026: ele inteiro no quadro, Faca de Caça na mão). Lugar: fazenda() (nicho "Abate e esquartejar").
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
  // a carne tirada fica do outro lado do corpo (acima dele na tela): nem ele nem as modais cobrem
  [[-.5, .2], [-.05, 1.1], [.4, 2.0]].forEach(([t, ry], n) => poe('c' + n, n === 1 ? 'beef' : 'steak', VX + .6 + .81 * t - .86, VZ - .15 - .59 * t - 1.17, ry)); })());
const mostra = (...ns) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = ns.includes(n); });

const fora = () => { clima('', 0); clarao(0); light('day'); KC.show(); tileLuz('#ffffff'); Z.forEach(z => { z.g.visible = false; }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; };
// corpo da vaca: deitado na diagonal (+x, −z), centro medido em (−.3, .85). Ele fica na ponta do corpo, de perfil para a câmera (não de costas, não na frente da vaca)
const CAMV = Math.PI / 4, EIXO = [.81, -.59], CEN = [VX + .6, VZ - .15], P = K(CEN[0] - EIXO[0] * 1.55, CEN[1] - EIXO[1] * 1.55), RY_V = Math.atan2(EIXO[0], EIXO[1]);
const MEIO = K(CEN[0] - EIXO[0] * .7, CEN[1] - EIXO[1] * .7);   // centro do quadro: entre ele e o corpo
const CN = n => { const c = PZ.MODELS.clips[n]; return c ? (c.n || 60) : 60; };
let FACA = null;                                   // Faca de Caça = malha do jogo presa ao osso da mão (não fica solta no chão)
const ele = (lf, ry, clip, sp = .8, loop = true) => { pose(S, { x: P.x, z: P.z, ry, clip: [clip, loop ? lf * sp : Math.min(lf * sp, CN(clip) - 1), loop] }); PZ.apoiar(S, 0);
  if (!FACA && PZ.MODELS.mesh.w_knife) FACA = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')); };
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
// enquadramento único: ele inteiro no meio da tela (pés acima da faixa das modais), o corpo da vaca e a carne ao lado
const SY = .45, foco = (c, lf, len, h0, h1, dx = 0, dz = 0) => camOn(c, MEIO.x + EIXO[0] * dx, MEIO.z + EIXO[1] * dx, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);

const TOMADAS = [
  // 0 gancho: agachado esquartejando a vaca no chão
  (lf, f, len, c) => { mostra(); ele(lf, RY_V, 's_makinglow'); foco(c, lf, len, 6.5, 6.0, -0.1); },
  // 1 os três cortes: a carne tirada ao lado do corpo
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, vira(lf, RY_V, CAMV, 14), 's_idle'); foco(c, lf, len, 5.8, 5.3, -0.05); },
  // 2 a fome de cada corte
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 5.8, 5.5, -0.05); },
  // 3 nível de Abate: ele olha o corpo
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, vira(lf, CAMV, RY_V, 14), 's_idle'); foco(c, lf, len, 6.3, 5.8, -0.1); },
  // 4 animal maior e com mais carne: plano aberto, o corpo inteiro da vaca
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, RY_V, 's_idle'); foco(c, lf, len, 7.2, 6.5, 0); },
  // 5 mais nível, mais carne
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, vira(lf, RY_V, CAMV, 14), 's_idle'); foco(c, lf, len, 6.0, 5.6, -0.05); },
  // 6 esquartejando: o gesto do jogo
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, RY_V, 's_makinglow'); foco(c, lf, len, 6.3, 5.8, -0.1); },
  // 7 XP: nobre × ruim
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, vira(lf, RY_V, CAMV, 14), 's_idle'); foco(c, lf, len, 5.8, 5.5, -0.05); },
  // 8 conselho: joinha
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, CAMV, lf < 24 ? 's_idle' : 's_thumbsup', .8, lf < 24); foco(c, lf, len, 6.5, 6.0, 0); },
  // 9 fecho
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 6.0, 5.7, 0); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(); fn(lf, f, len, c); }));
