// EP 62 — Flexão não dá fôlego — cenas 3D. Roteiro: roteiros/ep62-exercicio-certo.md; decupagem: ep62.tomadas.json (11 tomadas).
// Tudo pelo kit projeto/tomada.js. Lugar: a entrada da academia do Sandbox (assets/sandbox/academia.cena.json), com o portão de cerca do jogo no vão.
// Ele treina virado para o portão, com os zumbis batendo do lado de fora; na T7 a luz corre 12 horas; na T9 eles entram e ele luta com dor.
import { THREE, PZ, S, Z, scene, U, burst, cam } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue } from './animacoes.js';
import { zumbiDoTraje } from './extra/zumbis.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq, maos, hora, luz, som, cenario, sm, mundoDoJogo, horda, zumbiAnda, zumbiClipe, CLIPES_HORDA, PLANO, lampiao, quem } from './tomada.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara(...CLIPES_HORDA, 's_pushup_loop', 's_pushup_loop02', 's_pushup_out', 's_pushup_in', 's_squat_in', 's_squatloop', 's_squatloop02', 's_squat_out', 's_idle_dumbbellpress_rhand', 's_idle_dumbbellpress_rhand02', 's_emotetiredstretch2h', 's_emotewipebrow', 's_emotepainleftarm', 's_emotepainleftleg', 's_walklightlimpl', 's_walklightlimpl_bat', 's_runbat', 's_emotewavebye', 'z_doorclaw', 'z_door');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/academia.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
Object.assign(CENA.objetos.find(o => o.uid === 'l145'), { x: 21 });   // o poste ficava na frente do portão e tapava os zumbis
// o portão do jogo tem 4 desenhos: _128/_129 fechado (oeste/norte) e _130/_131 aberto; o vão da entrada é uma borda norte
const PT = 'movel.fixtures_doors_fences_01_'; for (const n of [129, 131]) catalogo[PT + n] ??= { ...catalogo[PT + '128'], id: PT + n, cena: { ...catalogo[PT + '128'].cena, sprite: 'fixtures_doors_fences_01_' + n } };
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
novo('n1', 'movel.recreational_sports_01_35', 25.5, 15);
novo('f1', PT + '129', 25, 18); novo('f2', PT + '129', 26, 18); novo('a1', PT + '131', 25, 18); novo('a2', PT + '131', 26, 18);
novo('n3', 'objeto.lantern_hurricane', 26.9, 14); novo('n4', 'objeto.dumbbell', 24.6, 14.9); novo('n5', 'objeto.dumbbell', 26.7, 15.9); novo('n6', 'objeto.soccerball', 24.3, 14.2); novo('n7', 'objeto.barbell', 28.9, 13.9);
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
const G1 = { sangue: { chest: 1, neck: .8, larmr: .6 }, sujeira: .8 }, G2 = { sangue: { back: 1, head: .7, uarml: .8 }, sujeira: .9 }, G3 = { sangue: { neck: 1, uarmr: .7, ulegr: .6 }, sujeira: 1 };
// gente da academia e da rua, nenhum traje repetido: Z[1..12]
const ELENCO = [['StreetSports_M', 3, G1], ['FitnessInstructor_F', 5, G3], ['BoxingRed_M', 4, G2], ['Varsity_M', 9, G1], ['OfficeWorker_M', 2, G3], ['Generic02_F', 6, G2], ['BoxingBlue_M', 7, G1], ['Cyclist_M', 14, G3], ['Nurse_F', 15, G2], ['Golfer_M', 16, G1], ['Waiter_Diner_F', 17, G2], ['Postal_M', 18, G3]];
window.__TILES.push((async () => { for (const c of ['SportsWeapon', 'Household', 'LightSource']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const V = await Promise.all(ELENCO.map(([t, seed, g]) => zumbiDoTraje(t, scene, { seed, extra: { gasto: g } }))); V.forEach((v, k) => { const i = k + 1; if (Z[i]) Z[i].g.visible = false; Z[i] = v; v.g.visible = false; umaLuz(v.g); }); umaLuz(S.g); })());
cenario(MAPA.C.G);
luz({ metade: 18, estacao: 'primavera', sol: .72, solForte: true });
lampiao(porUid('n3'));

// ---------- pontos ----------
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const M = W(25.5, 15), FX = W(25.5, 15.75) /* flexão: o corpo fica para trás do ponto; assim cabe no colchonete */, SUL = 0;   // o colchonete tem 2 ladrilhos no sentido do portão; SUL = virado para o portão (rosto para a câmera)
const TACO = 'baseballbat', HALTER = 'dumbbell', TOALHA = 'bathtowel_hand';
const camera = (c, p, h) => camOn(c, p.x, p.z, h, .45);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (p, k) => ({ x: lerp(M.x, p.x, k), z: lerp(M.z, p.z, k) }), GRADE = W(25.5, 18);
const portao = aberto => { for (const [u, a] of [['f1', 0], ['f2', 0], ['a1', 1], ['a2', 1]]) { const o = porUid(u); if (o) o.visible = !!a === aberto; } };
const some = (...l) => l.forEach(u => { const o = porUid(u); if (o) o.visible = false; });

// ---------- zumbis no portão ----------
// cada um chega andando e bate na grade; o som da mão no portão cai no meio da batida
const NORTE = Math.PI, GRUPO = [[1, 24.95, 18.1, 'z_doorclaw', .62], [2, 25.75, 18.05, 'z_door', .5], [3, 26.45, 18.15, 'z_doorclaw', .55], [6, 25.35, 18.95, 'z_doorclaw', .5]];
const noPortao = (lf, f, len, extra = []) => { GRUPO.forEach(([i, x, z, clip, v]) => zumbiClipe(Z[i], W(x, z), NORTE + (i % 3 - 1) * .12, clip, f + i * 37, v));
  extra.forEach(([i, a, b, v]) => zumbiAnda(Z[i], a, b, lf, v ?? .02, i));
  for (let q = 14; q < len - 20; q += 74) som('object_barricade_metal_hit_01', { q, causa: Z[2].g, motivo: 'mão do zumbi no portão', db: -26 });
  if (len > 90) som('PZ_MaleZombie_01', { q: 30, causa: Z[1].g, motivo: 'zumbi no portão', db: -29 }); };
const rua = k => [[8, W(20 + k, 21.6), W(34, 21.2), .02], [9, W(31 - k, 20.4), W(18, 20.8), .018]];
const esforco = (...qs) => qs.forEach((q, i) => som('JL_MalePlayer_ExerciseGrunts_0' + (i % 2 + 1), { q, causa: 'S', motivo: 'esforço da repetição', db: -24, fixo: true }));

// ---------- a luta (T9): chega mancando, e luta recuando ----------
const POCAS = {}, MEDIDO = {};
for (let i = 1; i <= 12; i++) POCAS[i] = [.95, 1.3, 1].map((k, j) => { const g = pocaSangue(0, 0, k); g.rotation.y = i * 1.3 + j * 2; umaLuz(g); g.visible = false; g.children.forEach(m => m.material.color.set('#6e6a6a')); return g; });
const morto = (z, u, i, final) => { const n = Z.indexOf(z), V = MEDIDO[n] ??= (() => { final(); z.g.updateMatrixWorld(true); PZ.sync(z); z.g.updateMatrixWorld(true); return ['Bip01_Head', 'Bip01_Spine1', 'Bip01_Pelvis'].map(b => z.pz.bones[b].getWorldPosition(new THREE.Vector3())); })();
  POCAS[n].forEach((g, k) => { const c = clamp((u - 22 - k * 6) / 60); g.visible = c > 0; g.position.set(V[k].x, 0, V[k].z); g.crescer(c); }); };
const passos = (len, de = 0, cada = 15) => { for (let q = de; q < len - 14; q += cada) som('PZ_FootSteps_Concrete_01', { q, causa: 'S', motivo: 'passo dele no piso', db: -23 }); };
const L9 = horda({ tomadas: [9], p0: W(25.5, 14.9), rumo: SUL, pista: SUL, vr: .012, leque: .02, zumbis: () => [1, 2, 3, 4, 5, 6, 7, 10, 11, 12].map(i => Z[i]), morto,
  chega: ({ q }) => ({ clip: 's_walklightlimpl_bat', ate: q(9, 'devagar') + 14, v: .0125 }),
  golpes: ({ q, fim }) => [[q(9, 'braço'), 'bate'], [q(9, 'pior'), 'empurra'], [q(9, 'pior') + 38, 'chao'], [q(9, 'amanhã') + 8, 'volta'], [q(9, 'Treine') + 10, 'mata'], [fim + 40, 'mata'], [fim + 100, 'mata'], [fim + 160, 'mata']],
  sangue: (g, u, E, ry) => { if (g.tipo !== 'empurra') burst(E.x, g.tipo === 'chao' ? .2 : 1.05, E.z, u, 12, 3 + g.t % 37, ry, .45); },
  sons: (g, l, z) => { som('batSwing', { q: Math.max(0, l - 4), causa: 'S', motivo: 'o taco corta o ar', db: -22 }); som(g.tipo === 'empurra' ? 'zombieImpact' : 'bathit', { q: l, causa: g.tipo === 'chao' ? 'S' : z.g, motivo: 'o golpe acerta o zumbi', db: -16 }); } });

// ---------- tomadas ----------
// corrida em volta do colchonete (T1): elipse livre de móveis, começa onde ele golpeou
const VOLTA = d => { const cx = 26.4, cz = 15.5, rx = 1.55, rz = .95; const a = d / 1.27; return { p: W(cx - rx * Math.cos(a), cz + rz * Math.sin(a)), ry: Math.atan2(rx * Math.sin(a), rz * Math.cos(a)) }; };
const TOMADAS = [
  // T0 gancho: flexão atrás de flexão, os zumbis batendo no portão na frente dele; em "Por quê" ele levanta
  (lf, f, len, c) => { hora(8, 8.05); portao(false); noPortao(lf, f, len, rua(0)); maos({});
    seq(lf, f, FX, SUL, [[0, 's_pushup_loop', { loop: true, vel: 1 }], [palavra(0, 'Por quê') - 6, 's_pushup_out', { vel: 1.1 }]], { novo: true, semGesto: true, semGiro: true }); esforco(20, 92); camera(c, meio(GRADE, .45), zoom(lf, Math.min(len, 110), GE, AB)); },
  // T1: Força = golpe com o taco; Aptidão Física = fôlego, ele corre em volta sem parar
  (lf, f, len, c) => { hora(8.1, 8.2); portao(false); noPortao(lf, f, len, rua(2)); maos({ R: TACO });
    const a = palavra(1, 'Aptidão') - 6, v = .088, u = Math.max(0, lf - a), { p, ry } = VOLTA(u < 12 ? v * u * u / 24 : v * (u - 6));
    seq(lf, f, p, ry, [[0, 's_idleaimbat', { loop: true }], [palavra(1, 'Força') - 6, 's_attackbat02_hit', { vel: 1 }], [palavra(1, 'golpe') - 6, 's_attackbat', { vel: 1 }], [palavra(1, 'golpe') + 26, 's_idleaimbat', { loop: true, mis: 8 }], [a, 's_runbat', { loop: true, mis: 8 }]], { semGesto: true, semGiro: true });
    for (const w of ['Força', 'golpe']) som('batSwing', { q: palavra(1, w) - 2, causa: 'S', motivo: 'o taco corta o ar', db: -20 }); passos(len, a + 4, 10); camera(c, W(26, 15.9), zoom(lf, len, ME * 1.1, AB)); },
  // T2: perto, a repetição em "seis"
  (lf, f, len, c) => { hora(8.4, 8.45); portao(false); noPortao(lf, f, len); maos({}); seq(lf, f, FX, SUL, [[0, 's_pushup_loop', { loop: true, vel: 1 }]], { novo: true, semGesto: true, semGiro: true }); esforco(palavra(2, 'seis')); camera(c, meio(GRADE, .3), zoom(lf, len, ME * 1.05, ME * .92)); },
  // T3: agachamento, de frente
  (lf, f, len, c) => { hora(8.7, 8.76); portao(false); noPortao(lf, f, len, rua(4)); maos({}); seq(lf, f, M, SUL + .35, [[0, 's_squatloop', { loop: true, vel: 1.1 }]], { novo: true, semGesto: true, semGiro: true }); esforco(palavra(3, 'quatro')); camera(c, meio(GRADE, .35), zoom(lf, len, AB, ME * 1.1)); },
  // T4: perto; alonga e, em "Exercitar-se", começa a série
  (lf, f, len, c) => { hora(8.8, 8.84); portao(false); noPortao(lf, f, len); maos({}); seq(lf, f, M, SUL + .35, [[0, 's_emotetiredstretch2h', { vel: 1 }], [palavra(4, 'Exercitar') - 10, 's_squat_in', { vel: 1 }], [palavra(4, 'Exercitar') + 24, 's_squatloop', { loop: true, vel: 1.1 }]], { semGesto: true, semGiro: true }); camera(c, meio(GRADE, .15), zoom(lf, len, ME, FE * 1.12)); },
  // T5: Haltere na direita; em "cansa" a repetição pesada do jogo
  (lf, f, len, c) => { hora(9.1, 9.17); portao(false); noPortao(lf, f, len, rua(6)); some('n4'); maos({ R: HALTER }); seq(lf, f, M, SUL + .3, [[0, 's_idle_dumbbellpress_rhand', { loop: true, vel: .9 }], [palavra(5, 'cansa') - 8, 's_idle_dumbbellpress_rhand02', { loop: true, vel: .8, mis: 10 }]], { novo: true, semGesto: true, semGiro: true }); esforco(palavra(5, 'sete'), palavra(5, 'cansa')); camera(c, meio(GRADE, .28), zoom(lf, len, ME * 1.05, ME * .95)); },
  // T6 virada: do alto, a flexão com os Halteres no chão ao lado
  (lf, f, len, c) => { hora(9.4, 9.45); portao(false); noPortao(lf, f, len, rua(1)); maos({}); seq(lf, f, FX, SUL, [[0, 's_pushup_loop', { loop: true, vel: 1.15 }]], { novo: true, semGesto: true, semGiro: true }); esforco(palavra(6, 'flexão')); camera(c, meio(GRADE, .5), zoom(lf, len, GE, AB * .95)); },
  // T7: enxuga o rosto; em "doze horas depois" o dia corre das 9 h 45 às 21 h 45 e a dor começa
  (lf, f, len, c) => { const a = palavra(7, 'só começa'), b = len - 34; hora(9.75 + 12 * sm((lf - a) / (b - a))); portao(false); noPortao(lf, f, len); maos({ R: TOALHA });
    seq(lf, f, M, SUL + .35, [[0, 's_emotewipebrow', { vel: .9 }], [b - 26, 's_emotepainleftarm', { vel: 1 }]], { novo: true, semGesto: true, semGiro: true }); camera(c, meio(GRADE, .2), zoom(lf, len, ME, FE * 1.15)); },
  // T8: manhã seguinte: chega mancando, segura a perna em "pernas" e o braço em "braços"
  (lf, f, len, c) => { hora(8, 8.06); portao(false); noPortao(lf, f, len, rua(3)); maos({}); const t = palavra(8, 'Do agachamento'), v = .0125, z = 15 - v * Math.max(0, t - lf);
    seq(lf, f, W(25.5, z), SUL + .1, [[0, 's_walklightlimpl', { loop: true }], [palavra(8, 'pernas') - 18, 's_emotepainleftleg', { vel: 1.1, fica: true }], [palavra(8, 'braços') - 14, 's_emotepainleftarm', { vel: 1.1 }]], { novo: true, semGesto: true, semGiro: true }); passos(t, 4, 18); camera(c, meio(GRADE, .3), zoom(lf, len, AB, ME)); },
  // T9: os zumbis abrem o portão; ele chega mancando e luta com dor
  (lf, f, len, c) => { hora(8.1, 8.16); portao(true); L9.cena(lf, f); maos({ R: TACO }); som('object_barricade_metal_place_01', { q: 4, causa: Z[1].g, motivo: 'o portão cede', db: -20 }); passos(palavra(9, 'devagar'), 6, 18); camera(c, L9.centro(lf, .9), zoom(lf, len, AB, ME * 1.1)); },
  // T10: resumo com o corpo: flexão, agachamento e o aceno; os que ele derrubou no chão, o resto da rua chegando
  (lf, f, len, c) => { hora(8.3, 8.36); portao(false); L9.corpos(); [[8, 25, 19.2, 'z_doorclaw', .6], [9, 26.2, 18.2, 'z_door', .5], [12, 24.9, 18.2, 'z_doorclaw', .55]].forEach(([i, x, z, k, v]) => zumbiClipe(Z[i], W(x, z), NORTE, k, f + i * 31, v)); maos({});
    const P = W(25.5, 14.4); seq(lf, f, P, SUL, [[0, 's_pushup_loop', { loop: true, vel: 1 }], [palavra(10, 'Força') + 4, 's_pushup_out', { vel: 1.6 }], [palavra(10, 'fôlego') - 14, 's_squatloop', { loop: true, vel: 1.2, mis: 12 }], [palavra(10, 'Manda') - 4, 's_emotewavebye', { vel: 1, mis: 12 }]], { novo: true, semGesto: true }); esforco(14); camera(c, meio(GRADE, .3), lf < len - 70 ? AB : lerp(AB, GE, sm((lf - len + 70) / 60))); },
];
rodar(TOMADAS, { antes: f => { Object.values(POCAS).flat().forEach(g => { g.visible = false; }); MAPA.atualizar?.(f); ['n4', 'n5', 'n6', 'n7'].forEach(u => { const o = porUid(u); if (o) o.visible = true; }); Z.forEach(z => { z.g.visible = false; }); } });
window.__E62 = { cam, W, porUid, S, Z, scene, THREE, PZ, L9, MAPA };
