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
const CAMV = Math.PI / 4;
const vira = (lf, a, b, n = 12) => lerp(a, b, sm(lf / n));
// v2 (16/12, Bruno): de frente para a câmera quando parado e reações do jogo presas à palavra da fala. Base = parado; cada gesto entra por
// mistura (7 quadros) e sai para o parado (9), então não há salto de pose entre gestos nem entre takes
window.__TILES.push(PZ.addClips('s_painarm', 's_band_larm', 's_fillpot', 's_thumbsup', 's_emoteno', 's_emoteyes', 's_emoteshrug', 's_emoteclap',
  's_emotewipebrow', 's_emotethumbsdown', 's_emotestop', 's_emotepainleftarm', 's_emotewipeleftarm', 's_emotewavehi', 's_emoteundecided', 's_idlescrubclothwithsoap'));
const NE = 3 * Math.PI / 4;   // de perfil para a câmera, voltado para a bancada (gesto na pia sem dar as costas)
// quadro em que a palavra é dita, dentro do take (E.PAL, medido no áudio; sem ele, proporcional)
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
// atua: [[quadro, clipe, laço, duração]] em ordem; o gesto seguinte corta o anterior
const atua = (lf, f, len, pos, ry, gestos = []) => { let mix;
  gestos.forEach(([t0, nome, loop = false, dur], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : len;
    const fim = Math.min(t0 + (dur || (loop ? len : n / .8)), prox, len); if (lf < t0 || lf >= fim) return;
    const t = (lf - t0) * .8; mix = [nome, loop ? t % n : Math.min(t, n - 1), loop, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  pose(S, { x: pos.x, z: pos.z, ry, clip: ['s_idle', f * .8, true, undefined, mix] }); PZ.apoiar(S, .02); };
const SETA = setaObjeto();
// seta no item citado: [[quadro, nome em OBJ]]
const aponta = (lf, ...passos) => { let o, t = 0; passos.forEach(([t0, n]) => { if (lf >= t0) { o = OBJ[n]; t = t0; } }); SETA(o, lf - t); };
const alvo = (c, a, b, t, h, sy = .52) => { const x = lerp(a.x, b.x, t), z = lerp(a.z, b.z, t); camOn(c, x, z, h, sy); pesAcimaModais(); };   // antes da seta: ela se posiciona pela câmera já ajustada
const quarto = (c, lf, len, h0, h1, t = .5) => alvo(c, PQ, CQ, t, lerp(h0, h1, sm(lf / Math.max(len, 1))));
const cozinha = (c, lf, len, h0, h1, t = .5) => alvo(c, PK, CK, t, lerp(h0, h1, sm(lf / Math.max(len, 1))));

const TOMADAS = [
  // 0 gancho: dor no braço; em "Mas arrancar" balança a cabeça que não
  (lf, f, len, c) => { const w = x => na(0, x, len); mostra('suja'); atua(lf, f, len, PQ, CAMV, [[0, 's_painarm'], [w('Mas'), 's_emoteno']]); quarto(c, lf, len, 5.8, 4.8, .6); aponta(lf, [w('Curativo'), 'suja']); },
  // 1 sente o braço → enfaixa
  (lf, f, len, c) => { const w = x => na(1, x, len); mostra('bandagem'); atua(lf, f, len, PQ, CAMV, [[0, 's_emotepainleftarm'], [w('No arranhão'), 's_band_larm']]); quarto(c, lf, len, 4.3, 4.0, .2); aponta(lf, [w('o curativo'), 'bandagem']); },
  // 2 comemora os multiplicadores
  (lf, f, len, c) => { const w = x => na(2, x, len); mostra('bandagem', 'anti'); atua(lf, f, len, PQ, CAMV, [[w('o arranhão'), 's_emoteyes'], [w('O corte'), 's_emoteclap']]); quarto(c, lf, len, 5.4, 5.0, .4); },
  // 3 (corte, passa o tempo) limpa o braço, depois o polegar para baixo no "quatro vezes"
  (lf, f, len, c) => { const w = x => na(3, x, len); mostra('bandagem', 'suja'); atua(lf, f, len, PQ, CAMV, [[2, 's_emotewipeleftarm'], [w('quatro'), 's_emotethumbsdown']]); quarto(c, lf, len, 4.3, 4.0, .3); aponta(lf, [w('curativo suja'), 'suja'], [w('limpo'), 'bandagem']); },
  // 4 "Calma" (mão para parar), "não a do zumbi" (não), "tem tratamento" (sim)
  (lf, f, len, c) => { const w = x => na(4, x, len); mostra('anti', 'desinf'); atua(lf, f, len, PQ, CAMV, [[0, 's_emotestop'], [w('não a do'), 's_emoteno'], [w('Essa tem'), 's_emoteyes']]); quarto(c, lf, len, 5.2, 4.9, .5); aponta(lf, [w('Essa tem'), 'anti']); },
  // 5 o erro: não; dor no braço; limpa o suor
  (lf, f, len, c) => { const w = x => na(5, x, len); mostra('suja'); atua(lf, f, len, PQ, CAMV, [[0, 's_emoteno'], [w('O arranhão'), 's_painarm'], [w('quinze'), 's_emotewipebrow']]); quarto(c, lf, len, 4.2, 3.9, .2); },
  // 6 dá de ombros → enfaixa de novo com o sujo → joinha
  (lf, f, len, c) => { const w = x => na(6, x, len); mostra('suja'); atua(lf, f, len, PQ, CAMV, [[0, 's_emoteshrug'], [w('deixa'), 's_band_larm'], [w('ainda cura'), 's_thumbsup']]); quarto(c, lf, len, 5.1, 4.7, .3); aponta(lf, [w('deixa'), 'suja']); },
  // 7 cozinha (corte): de frente para a câmera
  (lf, f, len, c) => { const w = x => na(7, x, len); mostra('kPano', 'kBand'); atua(lf, f, len, PK, CAMV, [[w('o esterilizado'), 's_emoteyes'], [w('o risco'), 's_thumbsup']]); cozinha(c, lf, len, 5.6, 4.8, .5); aponta(lf, [w('esterilizado'), 'kPano']); },
  // 8 vira para a pia e enche a panela → volta de frente e dá de ombros ("também servem")
  (lf, f, len, c) => { const w = x => na(8, x, len), v = w('Álcool'); mostra('kPano', 'kVodka', 'kUisque');
    atua(lf, f, len, PK, lf < v ? vira(lf, CAMV, NE, 14) : vira(lf - v, NE, CAMV, 14), [[w('um pano'), 's_fillpot', false, v - w('um pano')], [w('também'), 's_emoteshrug']]); cozinha(c, lf, len, 4.6, 4.3, .2); aponta(lf, [w('um pano'), 'kPano'], [w('vodka'), 'kVodka'], [w('uísque'), 'kUisque']); },
  // 9 "não serve direto" → esfrega o pano junto da pia (perfil)
  (lf, f, len, c) => { const w = x => na(9, x, len), v = w('Lave'); mostra('kPanoSujo', 'kPano');
    atua(lf, f, len, PK, vira(lf - v + 10, CAMV, NE, 12), [[0, 's_emotethumbsdown'], [v, 's_idlescrubclothwithsoap', true]]); cozinha(c, lf, len, 5.2, 4.8, .25); aponta(lf, [0, 'kPanoSujo'], [w('esterilize'), 'kPano']); },
  // 10 quarto (corte): não basta; indeciso; joinha na bandagem
  (lf, f, len, c) => { const w = x => na(10, x, len); mostra('pano', 'bandagem'); atua(lf, f, len, PQ, CAMV, [[0, 's_emoteno'], [w('no começo'), 's_emoteundecided'], [w('A bandagem'), 's_thumbsup']]); quarto(c, lf, len, 4.2, 3.9, .6); aponta(lf, [w('um pano'), 'pano'], [w('A bandagem'), 'bandagem']); },
  // 11 olha o braço → troca o curativo
  (lf, f, len, c) => { const w = x => na(11, x, len); mostra('bandagem'); atua(lf, f, len, PQ, CAMV, [[0, 's_emotewipeleftarm'], [w('Troque'), 's_band_larm']]); quarto(c, lf, len, 5.2, 4.6, .2); aponta(lf, [w('Troque'), 'bandagem']); },
  // 12 resumindo: sim e palmas; a câmera abre
  (lf, f, len, c) => { const w = x => na(12, x, len); mostra('pano', 'bandagem', 'panoSujo'); atua(lf, f, len, PQ, CAMV, [[w('deixe'), 's_emoteyes'], [w('só tire'), 's_emoteclap']]); quarto(c, lf, len, 4.2, 5.8, .5); aponta(lf, [w('panos'), 'pano']); },
  // 13 fecho: acena e faz joinha
  (lf, f, len, c) => { const w = x => na(13, x, len); mostra(); atua(lf, f, len, PQ, CAMV, [[0, 's_emotewavehi'], [w('sai'), 's_thumbsup']]); quarto(c, lf, len, 5.0, 5.4, .5); },
];
// lampião aceso na cabeceira (cena do quarto) e luz do cômodo na cozinha; mesma luz do jogo (luz.js), sem luz extra só nos modelos
run(TOMADAS.map((fn, k) => (lf, f, len, c) => { dentro(); SETA(null, 0); const naCozinha = k >= 7 && k <= 9; LAMP.set(f, ...(naCozinha ? [CK.x, CK.z, .6] : [CQ.x, CQ.z, 1])); fn(lf, f, len, c); }));
