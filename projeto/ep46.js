// EP 46 — Pote aberto — cenas 3D (rascunho v1, 14/12/2026). Lugar: casaDentro(), a COZINHA (bancadas em i 6 e 7, fogão em i 8, geladeira em i 9, linha j 0).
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
  poe('fechado', 'jarfoodtomatoes_ground', 7.15, .14, .3); poe('aberto', 'jarfoodred_open', 7.15, .14, .3); OBJ.aberto.scale.multiplyScalar(2.5); poe('tomate', 'tomato_ground', 7.48, .18, 1.1);
  poe('tampa', 'lidjar', 6.95, .2, 0); poe('vazio', 'jarglass_ground', 7.3, .14, 0); })());
const FILA = [0, 1, 2, 3, 4, 5].map(n => 'fila' + n);
const mostra = (...ns) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = ns.includes(n); });

const dentro = () => { clima('', 0); clarao(0); light('dawn'); KC.show();
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 2.0; o.color.set('#c8d0dc'); o.groundColor.set('#34302c'); } if (o.isDirectionalLight) { o.intensity = 2.6; o.color.set('#ffe2b8'); } });
  tileLuz('#f0f0f0'); Z.forEach(z => { z.g.visible = false; }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; };
const CAMV = Math.PI / 4, RY_B = Math.PI;        // de frente para a câmera · virado para a bancada (−z)
const P = K(6.15, 1.0), ALVO = K(7.15, .14);       // ele em frente à bancada da direita; o pote do exemplo
const CN = n => PZ.MODELS.clips[n] ? PZ.MODELS.clips[n].n || PZ.MODELS.clips[n].frames || 60 : 60;
const ele = (lf, ry, clip, sp = .8, loop = true) => { pose(S, { x: P.x, z: P.z, ry, clip: [clip, loop ? lf * sp : Math.min(lf * sp, CN(clip) - 1), loop] }); PZ.apoiar(S, .02); };
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
const foco = (c, p, lf, len, h0, h1, dx = 0, dz = 0) => camOn(c, p.x + dx, p.z + dz, lerp(h0, h1, sm(lf / Math.max(len, 1))), .64);

const TOMADAS = [
  // 0 gancho: plano fechado no pote fechado; ele parado ao alcance da mão
  (lf, f, len, c) => { mostra('fechado'); ele(lf, CAMV, 's_idle'); foco(c, K(6.7, .5), lf, len, 3.6, 3.2); },
  // 1 a fileira de potes: ele olha a bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, vira(lf, CAMV, RY_B, 16), 's_idle'); foco(c, K(6.8, .5), lf, len, 5.4, 4.8); },
  // 2 pega o pote: gesto do jogo na altura da bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, RY_B, 's_lootmid'); foco(c, P, lf, len, 5.0, 4.4, -.1, -.3); },
  // 3 pote aberto na bancada
  (lf, f, len, c) => { mostra(...FILA, 'aberto'); ele(lf, vira(lf, RY_B, CAMV, 14), 's_idle'); foco(c, K(6.75, .5), lf, len, 3.8, 3.3); },
  // 4 tomate cru ao lado do pote aberto
  (lf, f, len, c) => { mostra('aberto', 'tomate'); ele(lf, CAMV, 's_idle'); foco(c, K(6.85, .5), lf, len, 3.5, 3.1); },
  // 5 come do pote
  (lf, f, len, c) => { mostra(...FILA, 'aberto'); ele(lf, CAMV, 's_eatcan'); foco(c, P, lf, len, 4.6, 4.1); },
  // 6 um por vez: joinha, a fileira fechada atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, CAMV, lf < 20 ? 's_idle' : 's_thumbsup', .8, lf < 20); foco(c, K(6.8, .7), lf, len, 5.4, 5.0); },
  // 7 tampa e pote vazio lado a lado
  (lf, f, len, c) => { mostra('tampa', 'vazio'); ele(lf, CAMV, 's_idle'); foco(c, K(6.75, .5), lf, len, 3.5, 3.1); },
  // 8 a tampa em plano fechado
  (lf, f, len, c) => { mostra('tampa'); ele(lf, vira(lf, CAMV, RY_B, 14), 's_idle'); foco(c, K(6.65, .5), lf, len, 3.3, 2.9); },
  // 9 o fogão ao fundo, o pote fechado na bancada
  (lf, f, len, c) => { mostra('fechado'); ele(lf, RY_B, 's_idle'); foco(c, K(7.5, .4), lf, len, 5.0, 4.5); },
  // 10 fecho: ele de frente, a fileira atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, CAMV, 's_idle'); foco(c, P, lf, len, 5.2, 4.8); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(); fn(lf, f, len, c); }));
