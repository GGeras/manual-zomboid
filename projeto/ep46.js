// EP 46 — Pote aberto — cenas 3D (rascunho v3, 14/12/2026: potes no meio do tampo livre da bancada e no centro do quadro, ele ao lado ao alcance da mão, pés acima das modais, pote da mão no tamanho do da bancada). Lugar: casaDentro(), a COZINHA (bancadas em i 6 e 7, fogão em i 8, geladeira em i 9, linha j 0).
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
const OBJ = window.__OBJ46 = {}, MX = 6.7, MZ = .12;   // MX, MZ = onde fica o pote do exemplo: recuado da borda, à esquerda da faca (a faca do cenário passa em diagonal de (6,95; −0,14) a (7,31; 0,15): nada encosta nela)
window.__TILES.push((async () => { for (const c of ['Food', 'Cooking']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = n => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94);
  // frente: o desenho da bancada não cobre a base (o pote assenta no tampo, nunca entra no móvel)
  // só onde o desenho cobriria (atrás do meio do móvel); na frente fica sem 'frente' e mantém a sombra no tampo (sem sombra parece voar)
  const poe = (nome, malha, x, z, ry = 0) => { const cobre = ((7 - x) + (0 - z)) / Math.SQRT2 > -.1;
    OBJ[nome] = solto(KC, it(malha), x, TAMPO, z, cobre ? { ry, frente: [7, 0] } : { ry }); OBJ[nome].visible = false; };
  // tudo no tampo LIVRE da bancada (i 7: x 6,55–7,45, z −0,45–0,45; a pia ocupa o i 6), centrado em x 7,0. Cada pote mede ~0,25 m: cabem 3 no fundo
  // fileira de potes fechados no fundo (frase 1 e fecho): repolho, cenouras, batatas; o de tomates é o do exemplo, na frente
  ['jarfoodcabbage_ground', 'jarfoodcarrots_ground', 'jarfoodpotatoes_ground'].forEach((m, n) => poe('fila' + n, m, [6.82, 7.08, 7.33][n], -.3, n * .7));
  // o pote do exemplo e o que sai dele ficam no MEIO da frente do tampo, à vista: lê separado da fileira
  poe('fechado', 'jarfoodtomatoes_ground', MX, MZ, .3); poe('aberto', 'jarfoodred_open', MX, MZ, .3); poe('tomate', 'tomato_ground', 7.08, .23, 1.1);
  poe('tampa', 'lidjar', 7.08, .23, 0); poe('vazio', 'jarglass_ground', MX, MZ, 0);   // o pote vazio volta no lugar do pote; a tampa ao lado
  // as malhas do jogo vêm em escalas diferentes: pote aberto e pote vazio na ALTURA do pote fechado, tampa na LARGURA dele (mesmo pote em todos os estados)
  const tam = g => new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()), ref = tam(OBJ.fechado);
  for (const n of ['aberto', 'vazio']) OBJ[n].scale.multiplyScalar(ref.y / tam(OBJ[n]).y);
  OBJ.tampa.scale.multiplyScalar(Math.max(ref.x, ref.z) * .9 / Math.max(tam(OBJ.tampa).x, tam(OBJ.tampa).z)); })());
const FILA = [0, 1, 2].map(n => 'fila' + n);
const mostra = (...ns) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = ns.includes(n); });

const dentro = () => { clima('', 0); clarao(0); light('dawn'); KC.show();
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 2.0; o.color.set('#c8d0dc'); o.groundColor.set('#34302c'); } if (o.isDirectionalLight) { o.intensity = 2.6; o.color.set('#ffe2b8'); } });
  tileLuz('#f0f0f0'); Z.forEach(z => { z.g.visible = false; }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; };
const PX = 6.55, PZ0 = .92, P = K(PX, PZ0);       // ele em frente à bancada, ao lado do pote (a ~0,85 m, ao alcance da mão), fora da caixa do móvel (regra 4.6)
const M = K(PX + (7.0 - PX) * .8, PZ0 + (.2 - PZ0) * .8);   // centro do quadro puxado para o pote: os potes no meio da tela, ele inteiro ao lado
const CAMV = Math.PI / 4, RY_B = Math.atan2(K(MX, MZ).x - P.x, K(MX, MZ).z - P.z);   // de frente para a câmera · virado para o pote
const CN = n => PZ.MODELS.clips[n] ? PZ.MODELS.clips[n].n || PZ.MODELS.clips[n].frames || 60 : 60;
let NA_MAO = null;                                 // pote aberto na mão dele (malha do jogo presa ao osso da mão), só enquanto come
const ele = (lf, ry, clip, sp = .8, loop = true, mao = false) => { pose(S, { x: P.x, z: P.z, ry, clip: [clip, loop ? lf * sp : Math.min(lf * sp, CN(clip) - 1), loop] }); PZ.apoiar(S, .02);
  if (!NA_MAO && PZ.MODELS.mesh.jarfoodred_open && OBJ.aberto) { NA_MAO = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('jarfoodred_open', (PZ.MODELS.mesh.jarfoodred_open || {}).tex || 'jarfoodred_open'));
    // a malha de mão vem menor (~0,10 m) que a da bancada (~0,28 m): o mesmo pote, no mesmo tamanho, na mão e na bancada
    const tam = g => { g.updateMatrixWorld(true); const v = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()); return Math.max(v.x, v.y, v.z); }, vis = OBJ.aberto.visible; OBJ.aberto.visible = true;
    NA_MAO.scale.multiplyScalar(tam(OBJ.aberto) / tam(NA_MAO)); OBJ.aberto.visible = vis; }
  if (NA_MAO) NA_MAO.visible = mao; };
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
// enquadramento único: o quadro centrado nos potes (ele inteiro ao lado, pés acima da faixa das modais); só a distância muda, devagar
const SY = .42;
const foco = (c, lf, len, h0, h1) => camOn(c, M.x, M.z, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);

const TOMADAS = [
  // 0 gancho: o pote fechado na bancada, ele ao alcance da mão
  (lf, f, len, c) => { mostra('fechado'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 4.9, 4.6); },
  // 1 a fileira de potes: ele olha a bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, vira(lf, CAMV, RY_B, 16), 's_idle'); foco(c, lf, len, 5.6, 5.2); },
  // 2 pega o pote: gesto do jogo na altura da bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, RY_B, 's_lootmid'); foco(c, lf, len, 4.8, 4.5); },
  // 3 pote aberto na bancada
  (lf, f, len, c) => { mostra(...FILA, 'aberto'); ele(lf, vira(lf, RY_B, CAMV, 14), 's_idle'); foco(c, lf, len, 4.7, 4.4); },
  // 4 tomate cru ao lado do pote aberto
  (lf, f, len, c) => { mostra(...FILA, 'aberto', 'tomate'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 4.6, 4.4); },
  // 5 come do pote: o pote aberto sai da bancada e vai para a mão
  (lf, f, len, c) => { mostra(...FILA, 'tomate'); ele(lf, CAMV, 's_eatcan', .8, true, true); foco(c, lf, len, 4.6, 4.3); },
  // 6 um por vez: joinha, a fileira fechada atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, CAMV, lf < 20 ? 's_idle' : 's_thumbsup', .8, lf < 20); foco(c, lf, len, 5.6, 5.3); },
  // 7 tampa e pote vazio lado a lado
  (lf, f, len, c) => { mostra(...FILA, 'tampa', 'vazio'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 4.7, 4.5); },
  // 8 a tampa
  (lf, f, len, c) => { mostra(...FILA, 'tampa', 'vazio'); ele(lf, vira(lf, CAMV, RY_B, 14), 's_idle'); foco(c, lf, len, 4.5, 4.3); },
  // 9 o fogão ao lado, o pote fechado na bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, RY_B, 's_idle'); foco(c, lf, len, 5.6, 5.2); },
  // 10 fecho: ele de frente, a fileira atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 5.4, 5.0); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(); fn(lf, f, len, c); }));
