// EP 46 — Pote aberto — cenas 3D (rascunho v2, 14/12/2026: ele inteiro no quadro, fora da caixa da bancada, pote na mão ao comer). Lugar: casaDentro(), a COZINHA (bancadas em i 6 e 7, fogão em i 8, geladeira em i 9, linha j 0).
// Objetos = malhas do jogo do catálogo (objeto.jarfood*_ground, jarfoodred_open, tomato_ground, lidjar, jarglass_ground), na altura do tampo da bancada.
// Personagem padrão, sem peça extra. Cada cena começa onde a anterior parou (ele não sai da frente da bancada).
import { THREE, PZ, pose, S, Z, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, solto, tileLuz, camOn, clima, clarao } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
const { clamp, lerp } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const CASA = casaDentro(-60, 80, { preparado: false }), KC = CASA.C, K = KC.at;
const BANC = KC.G.children.filter(m => m.userData.tile === 'fixtures_counters_01_45' && m.userData.h), TAMPO = BANC[0] ? BANC[0].userData.h : .87;
const OBJ = window.__OBJ46 = {};
window.__TILES.push((async () => { for (const c of ['Food', 'Cooking']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = n => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94);
  const poe = (nome, malha, x, z, ry = 0) => { OBJ[nome] = solto(KC, it(malha), x, TAMPO, z, { ry }); OBJ[nome].visible = false; };
  // fileira de potes fechados nas duas bancadas (frase 1 e fecho)
  ['jarfoodtomatoes_ground', 'jarfoodcabbage_ground', 'jarfoodcarrots_ground', 'jarfoodpotatoes_ground', 'jarfoodtomatoes_ground', 'jarfoodcabbage_ground'].forEach((m, n) => poe('fila' + n, m, 6.25 + n * .25, -.24, n * .7));
  // o pote do exemplo e o que sai dele ficam na BORDA da frente da bancada (a fileira fechada fica no fundo): lê separado
  poe('fechado', 'jarfoodtomatoes_ground', 6.9, .3, .3); poe('aberto', 'jarfoodred_open', 6.9, .3, .3); poe('tomate', 'tomato_ground', 7.18, .32, 1.1);
  poe('tampa', 'lidjar', 6.68, .34, 0); poe('vazio', 'jarglass_ground', 7.02, .3, 0);
  // as malhas do jogo vêm em escalas diferentes: pote aberto e pote vazio na ALTURA do pote fechado, tampa na LARGURA dele (mesmo pote em todos os estados)
  const tam = g => new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()), ref = tam(OBJ.fechado);
  for (const n of ['aberto', 'vazio']) OBJ[n].scale.multiplyScalar(ref.y / tam(OBJ[n]).y);
  OBJ.tampa.scale.multiplyScalar(Math.max(ref.x, ref.z) * .9 / Math.max(tam(OBJ.tampa).x, tam(OBJ.tampa).z)); })());
const FILA = [0, 1, 2, 3, 4, 5].map(n => 'fila' + n);
const mostra = (...ns) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = ns.includes(n); });

const dentro = () => { clima('', 0); clarao(0); light('dawn'); KC.show();
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 2.0; o.color.set('#c8d0dc'); o.groundColor.set('#34302c'); } if (o.isDirectionalLight) { o.intensity = 2.6; o.color.set('#ffe2b8'); } });
  tileLuz('#f0f0f0'); Z.forEach(z => { z.g.visible = false; }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; };
const CAMV = Math.PI / 4, RY_B = Math.PI;        // de frente para a câmera · virado para a bancada (−z)
const P = K(6.15, 1.22);                           // ele em frente à bancada, ao alcance da mão, fora da caixa do móvel (regra 4.6)
const CN = n => PZ.MODELS.clips[n] ? PZ.MODELS.clips[n].n || PZ.MODELS.clips[n].frames || 60 : 60;
let NA_MAO = null;                                 // pote aberto na mão dele (malha do jogo presa ao osso da mão), só enquanto come
const ele = (lf, ry, clip, sp = .8, loop = true, mao = false) => { pose(S, { x: P.x, z: P.z, ry, clip: [clip, loop ? lf * sp : Math.min(lf * sp, CN(clip) - 1), loop] }); PZ.apoiar(S, .02);
  if (!NA_MAO && PZ.MODELS.mesh.jarfoodred_open) NA_MAO = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('jarfoodred_open', (PZ.MODELS.mesh.jarfoodred_open || {}).tex || 'jarfoodred_open')); if (NA_MAO) NA_MAO.visible = mao; };
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
// enquadramento único: ele inteiro no meio da tela (pés acima da faixa das modais), a bancada e os objetos ao lado; dx desloca o olhar para a direita da tela (ao longo da bancada), sem subir nem descer o quadro
const SY = .47;
const foco = (c, lf, len, h0, h1, dx = 0) => camOn(c, P.x + dx * .5, P.z - dx * .5, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);

const TOMADAS = [
  // 0 gancho: o pote fechado na bancada, ele ao alcance da mão
  (lf, f, len, c) => { mostra('fechado'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 4.9, 4.6, .8); },
  // 1 a fileira de potes: ele olha a bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, vira(lf, CAMV, RY_B, 16), 's_idle'); foco(c, lf, len, 5.6, 5.2, .7); },
  // 2 pega o pote: gesto do jogo na altura da bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, RY_B, 's_lootmid'); foco(c, lf, len, 4.8, 4.5, .2); },
  // 3 pote aberto na bancada
  (lf, f, len, c) => { mostra(...FILA, 'aberto'); ele(lf, vira(lf, RY_B, CAMV, 14), 's_idle'); foco(c, lf, len, 4.7, 4.4, .85); },
  // 4 tomate cru ao lado do pote aberto
  (lf, f, len, c) => { mostra(...FILA, 'aberto', 'tomate'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 4.6, 4.4, .9); },
  // 5 come do pote: o pote aberto sai da bancada e vai para a mão
  (lf, f, len, c) => { mostra(...FILA, 'tomate'); ele(lf, CAMV, 's_eatcan', .8, true, true); foco(c, lf, len, 4.6, 4.3, .1); },
  // 6 um por vez: joinha, a fileira fechada atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, CAMV, lf < 20 ? 's_idle' : 's_thumbsup', .8, lf < 20); foco(c, lf, len, 5.6, 5.3, .7); },
  // 7 tampa e pote vazio lado a lado
  (lf, f, len, c) => { mostra(...FILA, 'tampa', 'vazio'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 4.7, 4.5, .85); },
  // 8 a tampa
  (lf, f, len, c) => { mostra(...FILA, 'tampa', 'vazio'); ele(lf, vira(lf, CAMV, RY_B, 14), 's_idle'); foco(c, lf, len, 4.5, 4.3, .8); },
  // 9 o fogão ao lado, o pote fechado na bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, RY_B, 's_idle'); foco(c, lf, len, 5.6, 5.2, .9); },
  // 10 fecho: ele de frente, a fileira atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 5.4, 5.0, .6); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(); fn(lf, f, len, c); }));
