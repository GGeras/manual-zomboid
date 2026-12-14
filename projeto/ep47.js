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
const OBJ = window.__OBJ47 = {}; window.__VACA47 = VACA;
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
// v3: clipe em loop pelo quadro GLOBAL (f), para a pose continuar igual de uma tomada para a outra; troca de gesto sempre MISTURADA
// (agachar/levantar 10 quadros, joinha entra em 6 e sai em 10) e giro com passinho do jogo (s_walkslow) no meio da virada
const ele = (f, ry, base = 's_idle', mix) => { pose(S, { x: P.x, z: P.z, ry, clip: [base, f * .8, true, undefined, mix] }); PZ.apoiar(S, 0);
  if (!FACA && PZ.MODELS.mesh.w_knife) FACA = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')); };
const GIRO = 14;                                   // ~80° (corpo da vaca ↔ câmera): 7 quadros a cada 45°
const agacha = (f, w) => ['s_makinglow', f * .8, true, sm(w), 0];   // w 0..1 = peso do gesto de esquartejar
const passo = (f, k) => ['s_walkslow', f * .9, true, .5 * Math.sin(Math.PI * clamp(k)), 0];
// gira de a para b entre os quadros t0 e t0+GIRO (pelo lado curto: a diferença é < 180°)
const gira = (f, lf, t0, a, b, mix) => { const k = clamp((lf - t0) / GIRO); ele(f, lerp(a, b, sm(k)), 's_idle', mix || (k > 0 && k < 1 ? passo(f, k) : undefined)); };
// enquadramento único: ele inteiro, o corpo inteiro da vaca e a carne tirada dentro da tela (pés acima da faixa das modais)
// dx > 0 leva a câmera para o lado da vaca (medido no quadro: antes ela e a 3ª carne saíam pela direita)
const SY = .45, foco = (c, lf, len, h0, h1, dx = .26) => camOn(c, MEIO.x + EIXO[0] * dx, MEIO.z + EIXO[1] * dx, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);

const TOMADAS = [
  // 0 gancho: agachado esquartejando a vaca no chão
  (lf, f, len, c) => { mostra(); ele(f, RY_V, 's_makinglow'); foco(c, lf, len, 8.1, 7.6); },
  // 1 os três cortes: ele se levanta (10 quadros) e vira para a câmera; a carne tirada atrás do corpo
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); gira(f, lf, 8, RY_V, CAMV, lf < 10 ? agacha(f, 1 - lf / 10) : undefined); foco(c, lf, len, 7.7, 7.1); },
  // 2 a fome de cada corte
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(f, CAMV); foco(c, lf, len, 7.7, 7.2); },
  // 3 nível de Abate: ele vira e olha o corpo
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); gira(f, lf, 0, CAMV, RY_V); foco(c, lf, len, 8.1, 7.7); },
  // 4 animal maior e com mais carne: plano aberto, o corpo inteiro da vaca
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(f, RY_V); foco(c, lf, len, 8.8, 8.2, .3); },
  // 5 mais nível, mais carne: vira para a câmera e, no fim, volta para o corpo (vai esquartejar)
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); if (lf < len - GIRO - 2) gira(f, lf, 0, RY_V, CAMV); else gira(f, lf, len - GIRO - 2, CAMV, RY_V); foco(c, lf, len, 7.9, 7.4); },
  // 6 esquartejando: o gesto do jogo (agacha em 10 quadros)
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(f, RY_V, 's_idle', agacha(f, lf / 10)); foco(c, lf, len, 8.1, 7.7); },
  // 7 XP: nobre × ruim — levanta (10 quadros) e vira para a câmera
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); gira(f, lf, 8, RY_V, CAMV, lf < 10 ? agacha(f, 1 - lf / 10) : undefined); foco(c, lf, len, 7.7, 7.2); },
  // 8 conselho: joinha do jogo (entra em 6 quadros, sai em 10 ao fim do clipe)
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); const t = lf - 24, n = CN('s_thumbsup') / .8;
    ele(f, CAMV, 's_idle', t > 0 ? ['s_thumbsup', Math.min(t * .8, CN('s_thumbsup') - 1), false, sm(clamp(Math.min(t / 6, (n - t) / 10))), 0] : undefined); foco(c, lf, len, 8.3, 7.9); },
  // 9 fecho
  (lf, f, len, c) => { mostra('c0', 'c1', 'c2'); ele(f, CAMV); foco(c, lf, len, 7.9, 7.6); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(); fn(lf, f, len, c); }));
