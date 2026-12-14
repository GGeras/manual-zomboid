// EP 46 — Pote aberto — cenas 3D (rascunho v5, 14/12/2026: faca assentada no meio do tampo, geladeira e congelador nas cenas 5–7, come do pote com a animação do jogo sem talher: s_drink). Lugar: casaDentro(), a COZINHA (bancadas em i 6 e 7, fogão em i 8, geladeira em i 9, linha j 0).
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
// a faca do cenário (casaDentro) ficava afundada no móvel: neste episódio ela sai e a MESMA faca do jogo vai assentada no meio do tampo, paralela à borda, com sombra
{ const fa = KC.G.children.find(g => g.children[0] && g.children[0].children[0] && g.children[0].children[0].userData.len);
  if (fa) { KC.G.remove(fa); solto(KC, PZ.weapon('w_kitchenknife', 'w_kitchenknife'), 7.15, TAMPO, .18, { deita: true, ry: Math.PI / 2 }); } }
const OBJ = window.__OBJ46 = {}, MX = 6.7, MZ = .12;   // MX, MZ = onde fica o pote do exemplo: recuado da borda, à esquerda da faca (faca: x 6,92–7,38, z 0,18) 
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
  poe('fechado', 'jarfoodtomatoes_ground', MX, MZ, .3); poe('aberto', 'jarfoodred_open', MX, MZ, .3); poe('tomate', 'tomato_ground', 7.1, -.03, 1.1);
  poe('tampa', 'lidjar', 7.1, -.04, 0); poe('vazio', 'jarglass_ground', MX, MZ, 0);   // tampa no meio do tampo, entre a fileira e a faca; o pote vazio volta no lugar do pote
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
let NA_MAO = null;                                 // pote aberto na mão dele (malha do jogo presa ao osso da mão)
// ele(lf, ry, clip, sp, loop, mao, pos): pos = {x, z} no mundo (padrão: na frente da bancada)
const ele = (lf, ry, clip, sp = .8, loop = true, mao = false, pos = P) => { pose(S, { x: pos.x, z: pos.z, ry, clip: [clip, loop ? lf * sp : Math.min(lf * sp, CN(clip) - 1), loop] }); PZ.apoiar(S, .02);
  if (!NA_MAO && PZ.MODELS.mesh.jarfoodred_open && OBJ.aberto) { NA_MAO = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('jarfoodred_open', (PZ.MODELS.mesh.jarfoodred_open || {}).tex || 'jarfoodred_open'));
    // a malha de mão vem menor (~0,10 m) que a da bancada (~0,28 m): o mesmo pote, no mesmo tamanho, na mão e na bancada
    const tam = g => { g.updateMatrixWorld(true); const v = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()); return Math.max(v.x, v.y, v.z); }, vis = OBJ.aberto.visible; OBJ.aberto.visible = true;
    NA_MAO.scale.multiplyScalar(tam(OBJ.aberto) / tam(NA_MAO)); OBJ.aberto.visible = vis; NA_MAO.rotation.set(...ROT_MAO); }
  // s_drink (o comer do jogo sem talher) leva a MÃO ESQUERDA à boca: o pote vai no osso dela (Prop2); nos outros gestos, na direita (Prop1)
  if (NA_MAO) { const osso = S.pz.bones[clip === 's_drink' ? 'Bip01_Prop2' : 'Bip01_Prop1']; if (NA_MAO.parent !== osso) osso.add(NA_MAO); NA_MAO.visible = mao; } };
const ROT_MAO = [0, 0, 0];                         // a malha de mão do jogo já vem em pé no osso (conferido no s_drink: boca do pote para a boca dele)
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
// enquadramento único: o quadro centrado nos potes (ele inteiro ao lado, pés acima da faixa das modais); só a distância muda, devagar
const SY = .42;
// geladeira do cenário (i 9, j 0): ele na frente dela, a câmera centrada entre ele e a porta
const GX = 9.0, G = K(GX, 1.0), MG = K(8.95, .55), RY_G = Math.PI, RY_D = Math.PI / 2, RY_E = -Math.PI / 2;
const ANDA = Math.round((GX - PX) / 1.3 * 30);      // quadros de caminhada (~1,3 m/s)
const entre = (a, b, t) => ({ x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t) });
// caminhada de A até B começando no quadro q0 (vira antes, 7 quadros a cada 45°): devolve {pos, ry, clip, anda}
const caminho = (lf, q0, A, B, ry0, ryAnda, ry1, nv = 8) => { const t = clamp((lf - q0 - nv) / ANDA), fim = q0 + nv + ANDA;
  if (lf < q0) return { pos: A, ry: ry0, anda: false };
  if (lf < q0 + nv) return { pos: A, ry: vira(lf - q0, ry0, ryAnda, nv), anda: false };
  if (lf < fim) return { pos: entre(A, B, t), ry: ryAnda, anda: true };
  return { pos: B, ry: vira(lf - fim, ryAnda, ry1, 14), anda: false, fim }; };
const focoEm = (c, a, b, t, h) => { const q = entre(a, b, sm(t)); camOn(c, q.x, q.z, h, lerp(SY, SYG, a === M ? sm(t) : 1 - sm(t))); };
const SYG = .36;   // na geladeira o chão sobe no quadro: pés acima das modais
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
  // 5 geladeira: ele pega o pote aberto e leva até a geladeira (a câmera acompanha)
  (lf, f, len, c) => { const w = caminho(lf, 6, P, G, CAMV, RY_D, RY_G); mostra(...FILA);
    ele(lf, w.ry, w.anda ? 's_walk' : 's_idle', w.anda ? 1 : .8, true, true, w.pos); focoEm(c, M, MG, clamp((lf - 6) / (ANDA + 14)), lerp(4.8, 4.6, sm(lf / len))); },
  // 6 guarda o pote na geladeira (o pote sai da mão no meio do gesto)
  (lf, f, len, c) => { mostra(...FILA); ele(lf, RY_G, lf < 110 ? 's_lootmid' : 's_idle', .8, lf >= 110, lf < 46, G); camOn(c, MG.x, MG.z, lerp(4.6, 4.5, sm(lf / len)), SYG); },
  // 7 congelador (em cima): gesto alto, depois vira para a câmera
  (lf, f, len, c) => { mostra(...FILA); const q = 110; ele(lf, lf < q ? RY_G : vira(lf - q, RY_G, CAMV, 21), lf < q ? 's_loothigh' : 's_idle', .8, lf >= q, false, G); camOn(c, MG.x, MG.z, lerp(4.5, 4.4, sm(lf / len)), SYG); },
  // 8 come do pote (sem talher o jogo usa a animação de beber: EatType Candrink → FoodType drink) e volta para a bancada
  (lf, f, len, c) => { mostra(...FILA, 'tomate'); const q = 118; if (lf < q) { ele(lf, CAMV, 's_drink', .8, false, true, G); camOn(c, MG.x, MG.z, 4.5, SYG); return; }
    const w = caminho(lf, q, G, P, CAMV, RY_E, RY_E, 21); ele(lf, w.ry, w.anda ? 's_walk' : 's_idle', w.anda ? 1 : .8, true, false, w.pos); focoEm(c, MG, M, clamp((lf - q - 21) / ANDA), lerp(4.5, 5.2, sm((lf - q) / (len - q)))); },
  // 9 um por vez: de volta à bancada, vira para a câmera e faz joinha, a fileira fechada atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, vira(lf, RY_E + 2 * Math.PI, CAMV + 2 * Math.PI, 21), lf < 26 ? 's_idle' : 's_thumbsup', .8, lf < 26); foco(c, lf, len, 5.4, 5.2); },
  // 10 tampa e pote vazio
  (lf, f, len, c) => { mostra(...FILA, 'tampa', 'vazio'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 4.7, 4.5); },
  // 11 a tampa
  (lf, f, len, c) => { mostra(...FILA, 'tampa', 'vazio'); ele(lf, vira(lf, CAMV, RY_B, 14), 's_idle'); foco(c, lf, len, 4.5, 4.3); },
  // 12 o fogão ao lado, o pote fechado na bancada
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, RY_B, 's_idle'); foco(c, lf, len, 5.6, 5.2); },
  // 13 fecho: ele de frente, a fileira atrás
  (lf, f, len, c) => { mostra(...FILA, 'fechado'); ele(lf, CAMV, 's_idle'); foco(c, lf, len, 5.4, 5.0); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(); fn(lf, f, len, c); }));
