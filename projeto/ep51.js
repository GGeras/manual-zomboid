// EP 51 — Curativo sujo — cenas 3D (rascunho v1, 15/12/2026). Roteiro v4: roteiros/ep51-curativo-sujo.md.
// Lugar: casaDentro (quarto: criado-mudo com lampião aceso; cozinha: bancada, pia e fogão), noite, luz do lampião / do cômodo.
// Objetos = malhas do jogo do catálogo (bandage, bandagedirty, rippedsheets, rippedsheetsdirty, antibiotics, disinfectant, vodkabottle, whiskeybottleground).
// Personagem padrão, sem peça extra. Cada take começa onde o anterior parou; troca de lugar = corte com motivo (muda o cômodo).
import { THREE, PZ, pose, S, Z, light, scene, U, sun, cam } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, solto, tileLuz, camOn, clima, clarao } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, luzSandbox, setaObjeto, pesAcimaModais } from './animacoes.js';
import { luz } from './luz.js';
const { clamp, lerp } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const CASA = casaDentro(-60, 80, { preparado: false }), KC = CASA.C, K = KC.at;
const BANC = KC.G.children.filter(m => m.userData.tile === 'fixtures_counters_01_45' && m.userData.h), TAMPO = BANC[0] ? BANC[0].userData.h : .87;
const CRIADO = KC.G.children.find(m => m.userData.tile === 'furniture_storage_01_48'), TOPO_C = CRIADO && CRIADO.userData.h ? CRIADO.userData.h : .6;
const OBJ = window.__OBJ51 = {};

// itens do jogo (malha + textura do jogo, regra 14): cada um assentado pela base na superfície; some/aparece só pelo corte (mostra())
const LUZ_ITEM = 'Base.Lantern_HurricaneLit', LAMP = luz(LUZ_ITEM);
window.__TILES.push((async () => { for (const c of ['FirstAid', 'Household', 'Food', 'Cooking', 'LightSource']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = n => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94);
  const medida = (g, lado) => { const b = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()); g.scale.multiplyScalar(lado / Math.max(b.x, b.y, b.z)); };
  // quarto (criado-mudo, tampo em TOPO_C): lampião no fundo, curativos na frente
  const poeQ = (nome, malha, x, z, lado, ry = 0) => { if (!PZ.hasMesh(malha)) return; const g = it(malha); medida(g, lado); OBJ[nome] = solto(KC, g, x, TOPO_C, z, { ry }); OBJ[nome].visible = false; };
  poeQ('lampiao', 'lantern_hurricane', .8, 7.86, .3, 0); poeQ('bandagem', 'bandage', 1.18, 7.98, .2, .4); poeQ('suja', 'bandagedirty', 1.0, 8.2, .2, -.5);
  poeQ('pano', 'rippedsheets', 1.2, 8.2, .24, .2); poeQ('panoSujo', 'rippedsheetsdirty', .8, 8.2, .24, 1);
  poeQ('anti', 'antibiotics', 1.12, 7.86, .16, .3); poeQ('desinf', 'disinfectant', 1.3, 8.0, .22, 0);
  // cozinha (tampo da bancada)
  const poeC = (nome, malha, x, z, lado, ry = 0) => { if (!PZ.hasMesh(malha)) return; const g = it(malha); medida(g, lado); OBJ[nome] = solto(KC, g, x, TAMPO, z, { ry }); OBJ[nome].visible = false; };
  poeC('kPano', 'rippedsheets', 7.0, .2, .26, .3); poeC('kBand', 'bandage', 7.3, .2, .2, -.4); poeC('kPanoSujo', 'rippedsheetsdirty', 7.0, -.15, .26, 1);
  poeC('kVodka', 'vodkabottle', 7.3, -.3, .3); poeC('kUisque', 'whiskeybottleground', 7.5, -.3, .28); })());
const mostra = (...ns) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = n === 'lampiao' ? !/^k/.test(ns[0] || '') : ns.includes(n); });

const NOITE = () => { light('night'); tileLuz('#ffffff'); luzSandbox(KC.G, { ceu: .12 }); };
const dentro = () => { clima('', 0); clarao(0); KC.show(); NOITE(); Z.forEach(z => { z.g.visible = false; }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; };

// posições (coordenadas do cenário): quarto, ao sul do criado-mudo (1, 8); cozinha, junto da bancada (pia i 6, fogão i 8)
const PQ = K(1.0, 9.15), CQ = K(1.0, 8.4), PK = K(6.9, 1.35), CK = K(7.0, 0);
const CAMV = Math.PI / 4, RY_Q = Math.atan2(CQ.x - PQ.x, CQ.z - PQ.z), RY_K = Math.atan2(CK.x - PK.x, CK.z - PK.z);
const CN = n => PZ.MODELS.clips[n] ? PZ.MODELS.clips[n].n || PZ.MODELS.clips[n].frames || 60 : 60;
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
// ele(lf, pos, ry, clip, loop): gesto do jogo tocado uma vez (não em laço) e depois o parado, sem salto de pose
const ele = (lf, pos, ry, clip = 's_idle', loop = true) => { pose(S, { x: pos.x, z: pos.z, ry, clip: [clip, loop ? lf * .8 : Math.min(lf * .8, CN(clip) - 1), loop] }); PZ.apoiar(S, .02); };
const gesto = (lf, pos, ry, clip) => ele(lf, pos, ry, lf * .8 < CN(clip) - 1 ? clip : 's_idle', lf * .8 >= CN(clip) - 1);
const alvo = (c, a, b, t, h, sy = .52) => { const x = lerp(a.x, b.x, t), z = lerp(a.z, b.z, t); camOn(c, x, z, h, sy); };
const quarto = (c, lf, len, h0, h1, t = .5) => alvo(c, PQ, CQ, t, lerp(h0, h1, sm(lf / Math.max(len, 1))));
const cozinha = (c, lf, len, h0, h1, t = .5) => alvo(c, PK, CK, t, lerp(h0, h1, sm(lf / Math.max(len, 1))));

const TOMADAS = [
  // 0 gancho: quarto, segura o braço com dor; bandagem suja na cabeceira, lampião aceso
  (lf, f, len, c) => { mostra('suja'); gesto(lf, PQ, CAMV, 's_painarm'); quarto(c, lf, len, 5.8, 4.8, .6); },
  // 1 enfaixa o braço (s_band_larm), perto do braço
  (lf, f, len, c) => { mostra('bandagem'); gesto(lf, PQ, CAMV, 's_band_larm'); quarto(c, lf, len, 4.6, 4.2, .2); },
  // 2 termina de enfaixar, baixa o braço (parado depois do gesto)
  (lf, f, len, c) => { mostra('bandagem', 'anti'); ele(lf, PQ, CAMV, 's_idle'); quarto(c, lf, len, 5.2, 5.0, .4); },
  // 3 corte (passa o tempo): confere o braço; bandagem e bandagem suja lado a lado, de cima da cabeceira
  (lf, f, len, c) => { mostra('bandagem', 'suja'); ele(lf, PQ, RY_Q, 's_idle'); quarto(c, lf, len, 4.6, 4.3, .3); },
  // 4 sem ação: de frente, a fala separa as duas infecções; antibióticos e desinfetante na cabeceira
  (lf, f, len, c) => { mostra('anti', 'desinf'); ele(lf, PQ, vira(lf, RY_Q, CAMV, 14), 's_idle'); quarto(c, lf, len, 4.8, 4.5, .5); },
  // 5 braço sem curativo, dor; bandagem suja na cabeceira (corte: muda o estado)
  (lf, f, len, c) => { mostra('suja'); gesto(lf, PQ, CAMV, 's_painarm'); quarto(c, lf, len, 4.4, 4.0, .2); },
  // 6 enfaixa de novo com o sujo (s_band_larm)
  (lf, f, len, c) => { mostra('suja'); gesto(lf, PQ, CAMV, 's_band_larm'); quarto(c, lf, len, 4.8, 4.5, .3); },
  // 7 cozinha (corte: muda o lugar): em pé junto da bancada; pano, bandagem e panela
  (lf, f, len, c) => { mostra('kPano', 'kBand'); ele(lf, PK, vira(lf, CAMV, RY_K, 16), 's_idle'); cozinha(c, lf, len, 5.6, 4.8, .5); },
  // 8 enche a panela na pia (s_fillpot); depois álcool, vodka e uísque na bancada
  (lf, f, len, c) => { mostra('kPano', 'kVodka', 'kUisque'); gesto(lf, PK, RY_K, 's_fillpot'); cozinha(c, lf, len, 4.8, 4.4, .5); },
  // 9 esfrega o pano (s_making) junto da pia, de cima
  (lf, f, len, c) => { mostra('kPanoSujo', 'kPano'); gesto(lf, PK, RY_K, 's_making'); cozinha(c, lf, len, 4.6, 4.2, .5); },
  // 10 quarto (corte): pano e bandagem na cabeceira, compara os dois
  (lf, f, len, c) => { mostra('pano', 'bandagem'); ele(lf, PQ, RY_Q, 's_idle'); quarto(c, lf, len, 4.4, 4.0, .6); },
  // 11 troca o curativo (s_band_larm), chega no braço
  (lf, f, len, c) => { mostra('bandagem'); gesto(lf, PQ, CAMV, 's_band_larm'); quarto(c, lf, len, 5.0, 4.2, .2); },
  // 12 resumindo: de pé junto da cabeceira, três panos e a bandagem; a câmera abre para o quarto
  (lf, f, len, c) => { mostra('pano', 'bandagem', 'panoSujo'); ele(lf, PQ, vira(lf, CAMV, RY_Q, 12), 's_idle'); quarto(c, lf, len, 4.2, 5.8, .5); },
  // 13 fecho: de frente, joinha do jogo
  (lf, f, len, c) => { mostra(); ele(lf, PQ, CAMV, lf < 8 ? 's_idle' : 's_thumbsup', lf < 8); quarto(c, lf, len, 5.6, 5.2, .5); },
];
// lampião aceso na cabeceira (cena do quarto) e luz do cômodo na cozinha; mesma luz do jogo (luz.js), sem luz extra só nos modelos
const seta0 = setaObjeto();
run(TOMADAS.map((fn, k) => (lf, f, len, c) => { dentro(); const naCozinha = k >= 7 && k <= 9; LAMP.set(f, ...(naCozinha ? [CK.x, CK.z, .6] : [CQ.x, CQ.z, 1])); fn(lf, f, len, c); pesAcimaModais(); seta0(null, lf); }));
