// EP 50 — Couro no frio — cenas 3D v2 (15/12/2026, roteiro v4: 14 falas). Roteiro: roteiros/ep50-couro-frio.md. RASCUNHO: montagem nova, ainda sem conferência de quadros.
// Lugares: pátio do couro da `fazenda` (patioAbate, neve → chuva) e um cômodo da `casaDentro` (lado de dentro). Lugar travado: nada muda nos cenários.
// Luz: sol baixo de inverno no pátio (neve/chuva = camadas de clima), cômodo com a luz acesa (luzSandbox); fala 7: só o lampião (luz('Base.Lantern_HurricaneLit')).
// Elenco: PZ.SOBREVIVENTE sem mochila; suportes crafted_05_74 (médio, já no pátio), crafted_05_108 e crafted_05_81 (os outros tamanhos; NÃO aprovados: ok do Jose pendente);
// couro esticado crafted_05_132; couro na mão = malha leather_brown_medium; lampião = malha lantern_hurricane; gerador = malha generator (se existir no jogo).
// Ações (folha de takes): s_shiver (frio), s_holding, s_takerack → s_tying (pendurar/amarrar), s_making (conferir o couro), s_walk, s_thumbsup. "sem ação" nas falas 3, 8 e 9 (ver roteiro).
import { THREE, PZ, pose, S, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, patioAbate, casaDentro, tileLuz, camOn, clima, clarao, neve } from './cenarios.js';
import { rain } from './sets.js';
import { luz } from './luz.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais, luzSandbox } from './animacoes.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;

// ---------- lugares ----------
const FZ = fazenda(-10, 75), PA = patioAbate(FZ), { C, W, JS, ST } = PA;                 // pátio (fora)
const CASA = casaDentro(-60, 140, { preparado: false }), KC = CASA.C, K = KC.at;           // cômodo (dentro)
// SUPORTES (16/12, Bruno: "a armação passa por cima do couro" e "construção pela metade"): no jogo o médio ocupa 2 ladrilhos e o grande 4
// (entity_leather_prep.txt, SpriteConfig) e o couro é uma camada desenhada POR CIMA (SpriteOverlayConfig). C.junto monta armação + couro
// numa peça só, como o jogo. Molhado = progress 0, seco = progress 100 do estilo de couro marrom (Small/Medium/LargeLeather).
const CF = n => 'crafted_05_' + n, SK = n => 'crafted_skins_drying_01_' + n;
const BASE = { P: [[CF(74), 0, 0]], M: [[CF(108), 0, 0], [CF(109), 1, 0]], G: [[CF(81), 0, 0], [CF(83), 1, 0], [CF(80), 0, 1], [CF(82), 1, 1]] };
const COURO = { P: { molhado: [[CF(132), 0, 0]], seco: [[SK(92), 0, 0]] }, M: { molhado: [[CF(124), 0, 0], [CF(125), 1, 0]], seco: [[SK(84), 0, 0], [SK(85), 1, 0]] },
  G: { molhado: [[CF(104), 0, 1], [CF(105), 1, 1]], seco: [[SK(64), 0, 1], [SK(65), 1, 1]] } };
const suporte = (c, tam, i, j) => { const o = { vazio: c.junto(BASE[tam], i, j) }; for (const e of ['molhado', 'seco']) o[e] = c.junto([...BASE[tam], ...COURO[tam][e]], i, j);
  o.ver = est => ['vazio', 'molhado', 'seco'].forEach(e => { o[e].visible = e === est; }); o.ver('vazio'); return o; };
// o suporte vazio que o patioAbate já põe no mesmo lugar sai só neste episódio (o cenário não muda)
C.G.children.filter(o => o.userData.tile === CF(74)).forEach(o => { o.visible = false; });
// ordem na tela, da esquerda para a direita (16/12, Bruno): pequeno, médio, grande
const JP = 9.8, ST_P = W(-3, JP);
const SUP = suporte(C, 'P', -3, JP), SUP_M = suporte(C, 'M', -3, 7.8), SUP_G = suporte(C, 'G', -2.2, 5.1);
// lenha do pátio (16/12, "metades em direção errada"): o patioAbate põe duas FRENTES lado a lado; a pilha do jogo é fundo (33) + frente (32) em 2 ladrilhos
// (a placa não guarda o nome do sprite: acha pelo material, que é o mesmo para o mesmo desenho)
for (const n of ['camping_01_32', 'camping_01_34']) { const m = C.placa(n, 0, 0), mt = m.material; C.G.remove(m); C.G.children.filter(o => o.material === mt && o.position.z > 8).forEach(o => { o.visible = false; }); }
const PILHA = C.junto([['camping_01_33', 0, 0], ['camping_01_32', 0, 1]], -.4, 9.6);
const CT = W(-2, 7.6);   // centro dos três suportes (enquadramento aberto)
// suporte dentro de casa (posição em ladrilhos do cômodo)
const DI = 1.6, DJ = 1.4;
const SUP_I = suporte(KC, 'P', DI, DJ);

// malhas do jogo (assíncronas, como o couro na mão do EP39)
const malha = async (n, esc) => { const IDX = (await import('./assets/pz/itens/_index.js')).default; if (!IDX[n]) return null;
  await PZ.addModelos((await import('./assets/pz/itens/' + IDX[n].cat + '.js')).default); if (!PZ.hasMesh(n)) return null;
  return PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, esc); };
let NAMAO = null, LAMP = null, GER = null;
window.__TILES.push((async () => { const g = await malha('leather_brown_medium', 1.94 * .6); if (g) { NAMAO = PZ.attach(S, 'Bip01_Prop1', g); NAMAO.visible = false; } })());
window.__TILES.push((async () => { const g = await malha('lantern_hurricane', 1.94); if (g) { LAMP = g; KC.G.add(g); g.visible = false; } })());
window.__TILES.push((async () => { const g = await malha('generator', 1.94); if (g) { GER = g; scene.add(g); g.visible = false; } })());

// ---------- personagem ----------
const P_FORA = W(-2.25, JP - .65), PARA_SUP = face(P_FORA.x, P_FORA.z, ST_P.x, ST_P.z), CAMV = Math.PI / 4;
const P_DENTRO = K(DI + .8, DJ - .7), PARA_DENTRO = face(P_DENTRO.x, P_DENTRO.z, K(DI, DJ).x, K(DI, DJ).z);
const ele = (p, ry, f, clip, mix) => { pose(S, { x: p.x, z: p.z, ry, clip: [clip || 's_idle', f * .8, true, undefined, mix] }); PZ.apoiar(S, 0);
  if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; if (NAMAO) NAMAO.visible = false; };
// clipe único com entrada/saída suaves (ponte = mistura de 6–10 quadros), t em quadros desde o início do gesto
const gesto = (t, nome, ent = 6, sai = 10) => { const n = PZ.clipLen(nome) / .8; return t > 0 && t < n ? [nome, Math.min(t * .8, PZ.clipLen(nome) - 1), false, sm(clamp(Math.min(t / ent, (n - t) / sai))), 0] : undefined; };

// ---------- câmera ----------
const SY = .45, cam = (c, p, lf, len, h0, h1, ctx) => camOn(c, p.x, p.z, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);
const entre = (...ps) => ({ x: ps.reduce((s, p) => s + p.x, 0) / ps.length, z: ps.reduce((s, p) => s + p.z, 0) / ps.length });
// quadro do take em que a palavra é dita (o take começa 3 quadros antes da fala): cortes e mudanças na palavra
const na = (i, frag) => 3 + Math.round(window.quando(i, frag) * 30);

// ---------- estados de lugar ----------
const todos = (v, ...o) => o.forEach(x => { if (x) x.visible = v; });
const reset = () => { clima('', 0); clarao(0); neve(0, 0, 0, 0); rain(0, 0, 0, 0); todos(false, LAMP, GER); SUP.ver('molhado'); SUP_M.ver(''); SUP_G.ver(''); PILHA.visible = false; };
const FORA = (c = {}) => { reset(); C.show(); KC.hide && KC.hide(); light(c.luz || 'day'); tileLuz(c.tile || '#e6e9ee'); SUP.ver(c.pele || 'molhado');
  if (c.neve) { clima('neve', .8); neve(P_FORA.x, P_FORA.z, c.f || 0, 1); } if (c.chuva) { clima('chuva', .8); rain(P_FORA.x, P_FORA.z, c.f || 0, 1); } if (c.tres) { PILHA.visible = true; SUP_M.ver(c.pele || 'molhado'); SUP_G.ver(c.pele || 'molhado'); } };
let LZ = null;
const PL = new THREE.PointLight('#ffb35c', 5, 7, 1.6); PL.visible = false; scene.add(PL);   // brilho do lampião (luz do próprio item)
const DENTRO = (c = {}) => { reset(); C.hide && C.hide(); KC.show && KC.show(); SUP_I.ver(c.pele || 'molhado');
  light(c.apagada ? 'dark' : 'day'); tileLuz(c.apagada ? '#6a6f86' : '#ffffff'); luzSandbox(KC.G, { ceu: c.apagada ? .08 : .42 });
  PL.visible = false;
  if (c.lampiao && LAMP) { const p = K(DI - .9, DJ + .5); LAMP.visible = true; LAMP.position.set(p.x, .03, p.z); LZ = LZ || luz('Base.Lantern_HurricaneLit'); LZ.set(c.f || 0, p.x, p.z, 1, 0);
    PL.visible = true; PL.position.set(p.x, .9, p.z); PL.intensity = 7 + .4 * Math.sin((c.f || 0) * .7); }
  if (c.neveJanela) { clima('neve', .35); } };

// pátio visto da rua: quadro-chave de cada fala. `lf` = quadro dentro do take, `f` = quadro global
const TOMADAS = [
  // 0 gancho: pátio com neve, ele treme (s_shiver) ao lado do couro; em "Dentro" corta para o cômodo (câmera aberta → média)
  (lf, f, len, c) => { if (lf < na(0, 'Dentro') - 2) { FORA({ neve: true, f, luz: 'dawn', tile: '#cfd9ea' }); ele(P_FORA, PARA_SUP, f, 's_shiver'); cam(c, entre(P_FORA, ST_P), lf, len, 7, 6.4); }
    else { DENTRO({ f }); ele(P_DENTRO, PARA_DENTRO, f); cam(c, entre(P_DENTRO, K(DI, DJ)), lf, len, 5.4, 5); } },
  // 1 pátio sem neve: couro molhado na mão (s_holding); dia nublado
  (lf, f, len, c) => { FORA({ f, tile: '#d8dbe0' }); SUP.ver('vazio'); ele(P_FORA, PARA_SUP, f, 's_holding'); if (NAMAO) NAMAO.visible = true; const k = na(1, 'Mas a pele'); if (lf >= k) SUP.ver('molhado'); if (lf < k) cam(c, entre(P_FORA, ST_P), lf, len, 6, 5.6); else cam(c, entre(P_FORA, ST_P), lf - k, len - k, 5.2, 4.9); },
  // 2 pendura e amarra (s_takerack → s_tying); no fim a câmera abre para os três suportes
  (lf, f, len, c) => { const t3 = na(2, 'São três') - 3; FORA({ f, tres: lf >= t3, tile: '#d8dbe0' }); SUP.ver(lf > t3 * .7 ? 'molhado' : 'vazio');
    ele(P_FORA, PARA_SUP, f, 's_idle', gesto(lf - 4, lf < t3 * .55 ? 's_takerack' : 's_tying', 6, 10)); if (lf < t3) cam(c, entre(P_FORA, ST_P), lf, t3, 5.2, 4.8); else cam(c, CT, lf - t3, len - t3, 12.5, 14); },
  // 3 sem ação: espera junto do couro; câmera chega devagar
  (lf, f, len, c) => { const k = na(3, 'Com vinte') - 3; FORA({ f, tres: lf < k, tile: '#d8dbe0' }); ele(P_FORA, PARA_SUP, f); if (lf < k) cam(c, CT, lf, k, 14, 13); else cam(c, entre(P_FORA, ST_P), lf - k, len - k, 5.6, 4.8); },
  // 4 neve chega em "zero" (corte); ele se encolhe (s_shiver); câmera de cima desce
  (lf, f, len, c) => { const z = lf >= na(4, 'E a zero') - 2; FORA({ f, neve: z, tres: true, luz: z ? 'dawn' : 'day', tile: z ? '#cfd9ea' : '#d8dbe0' }); ele(P_FORA, PARA_SUP, f, z ? 's_shiver' : 's_idle'); cam(c, CT, lf, len, 14, 13); },
  // 5 cômodo: amarra o couro (s_tying), neve na janela, luz acesa
  (lf, f, len, c) => { DENTRO({ f, neveJanela: true }); ele(P_DENTRO, PARA_DENTRO, f, 's_idle', gesto(lf - 8, 's_tying')); const k = na(5, 'todo cômodo') - 3; if (lf < k) cam(c, entre(P_DENTRO, K(DI, DJ)), lf, k, 7.2, 6.6); else cam(c, entre(P_DENTRO, K(DI, DJ)), lf - k, len - k, 5, 4.6); },
  // 6 toca o couro para conferir (s_making); couro já mais seco
  (lf, f, len, c) => { const k = na(6, 'Lá') - 3; DENTRO({ f, pele: lf < na(6, 'seca') ? 'molhado' : 'seco' }); ele(P_DENTRO, PARA_DENTRO, f, 's_idle', gesto(lf - 8, 's_making')); if (lf < k) cam(c, entre(P_DENTRO, K(DI, DJ)), lf, k, 6.4, 6); else cam(c, entre(P_DENTRO, K(DI, DJ)), lf - k, len - k, 4.8, 4.4); },
  // 7 a luz apaga em "acaba"; só o lampião; ele treme (s_shiver); a câmera abre até o gerador lá fora
  (lf, f, len, c) => { const ap = lf >= na(7, 'acaba'); DENTRO({ f, apagada: ap, lampiao: ap, pele: 'seco' }); ele(P_DENTRO, PARA_DENTRO, f, ap ? 's_shiver' : 's_idle');
    if (GER) { const g = K(DI + 4, DJ + 6); GER.visible = true; GER.position.set(g.x, 0, g.z); } cam(c, entre(P_DENTRO, K(DI, DJ)), lf, len, 5.6, 7); },
  // 8 sem ação: de frente para o couro, lampião perto, janela com neve ao fundo
  (lf, f, len, c) => { DENTRO({ f, apagada: true, lampiao: true, neveJanela: true, pele: 'seco' }); ele(P_DENTRO, PARA_DENTRO, f); const k = na(8, 'Com zero') - 3; if (lf < k) cam(c, entre(P_DENTRO, K(DI, DJ)), lf, k, 6.4, 6); else cam(c, entre(P_DENTRO, K(DI, DJ)), lf - k, len - k, 5, 4.6); },
  // 9 pátio na chuva: ele olha o couro encharcado (sem ação: nada a fazer na chuva)
  (lf, f, len, c) => { const k = na(9, 'Ela para') - 3; FORA({ f, chuva: true, tres: lf < k, luz: 'dawn', tile: '#aeb6c2', pele: 'molhado' }); ele(P_FORA, PARA_SUP, f); if (lf < k) cam(c, CT, lf, k, 14, 13); else cam(c, entre(P_FORA, ST_P), lf - k, len - k, 5.6, 5); },
  // 10 a chuva parou; toca o couro pingando (s_making); sol baixo
  (lf, f, len, c) => { FORA({ f, tile: '#f0dcc0', pele: 'molhado' }); ele(P_FORA, PARA_SUP, f, 's_idle', gesto(lf - 8, 's_making')); const k = na(10, 'A vinte') - 3; if (lf < k) cam(c, entre(P_FORA, ST_P), lf, k, 6, 5.6); else cam(c, entre(P_FORA, ST_P), lf - k, len - k, 5.1, 4.8); },
  // 11 sai andando do cômodo (s_walk); em "Longe", o couro sozinho; câmera de cima afasta
  (lf, f, len, c) => { const lg = lf >= na(11, 'Longe') - 2, t = clamp(lf / na(11, 'Longe'));
    if (!lg) { DENTRO({ f, pele: 'seco' }); const p = { x: lerp(P_DENTRO.x, K(DI + 4, DJ + 1).x, sm(t)), z: lerp(P_DENTRO.z, K(DI + 4, DJ + 1).z, sm(t)) }; ele(p, face(P_DENTRO.x, P_DENTRO.z, K(DI + 4, DJ + 1).x, K(DI + 4, DJ + 1).z), f, 's_walk'); cam(c, entre(p, K(DI, DJ)), lf, len, 6, 8); }
    else { DENTRO({ f, pele: 'seco' }); S.g && (S.g.visible = false); cam(c, K(DI, DJ), lf, len, 7, 8); } },
  // 12 de volta ao cômodo, ajeita o couro (s_tying); câmera abre para os três suportes (os três ficam lado a lado no pátio da cena anterior: aqui só o do cômodo)
  (lf, f, len, c) => { DENTRO({ f, pele: 'seco' }); ele(P_DENTRO, PARA_DENTRO, f, 's_idle', gesto(lf - 8, 's_tying')); cam(c, entre(P_DENTRO, K(DI, DJ)), lf, len, 5.4, 7); },
  // 13 chamada: de frente, joinha do jogo (s_thumbsup), giro para a câmera
  (lf, f, len, c) => { const k = clamp(lf / 14); DENTRO({ f, pele: 'seco' }); ele(P_DENTRO, lerp(PARA_DENTRO, CAMV, sm(k)), f, 's_idle', gesto(lf - 16, 's_thumbsup')); cam(c, entre(P_DENTRO, K(DI, DJ)), lf, len, 5.6, 5.2); },
];
window.__OBJ50 = { SUP, SUP_I, SUP_M, SUP_G, P_FORA, P_DENTRO, KC, C };
run(TOMADAS.map(fn => (lf, f, len, c) => { fn(lf, f, len, c); pesAcimaModais(); }));
