// EP 61 — O nível que vale dez — cenas 3D. Roteiro: roteiros/ep61-xp-por-nivel.md; decupagem: ep61.tomadas.json (11 tomadas).
// Tudo pelo kit projeto/tomada.js; aqui só o lugar, os pontos, os zumbis e os tempos, presos à palavra (palavra()) e ao fim da tomada (cabe()).
// Lugar: a estrada do Sandbox (assets/sandbox/estrada.cena.json): engavetamento (T0–T4), barreira policial (T5–T8), de volta ao engavetamento (T9, T10).
// Bruno 22/12: luta de verdade o vídeo inteiro (horda() do kit): ele recua e derruba um atrás do outro; nunca parado ao lado de zumbi.
import { THREE, PZ, S, Z, scene, U, burst, cam } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue, moscas } from './animacoes.js';
import { zumbiDoTraje } from './extra/zumbis.js';
import * as CL2 from './extra/clima2.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, som, cenario, quem, maoEm, malhaDaMao, sm, CAMV, mundoDoJogo, zumbiEm, bichoDoJogo, andaBicho, horda, ritmo, zumbiAnda, CLIPES_HORDA, punhoNoChao, PLANO, pontaPara, ESC } from './tomada.js';
const { lerp, face, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara(...CLIPES_HORDA, 's_idlebat', 's_walk_bag', 's_idle_heavybreathing_bat');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/estrada.cena.json');
// fora deste episódio: l225/l226 armário solto na estrada com a caixa de cartuchos; l300, l256, l271, l306, l259 árvores entre a câmera e ele (primeiro plano > 12%)
const FORA = new Set(['l185', 'l183', 'l196', 'l255', 'l224', 'l225', 'l226', 'l300', 'l256', 'l271', 'l306', 'l259']);
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item) && !FORA.has(o.uid));   // l255: guaxinim parado do mapa; aqui ele corre (T3)
delete CENA.clima;
// viatura ao longo da barreira (era atravessada na frente do vão: a horda passa por ali); l185 e l183 (queimados) tapavam a pista onde ele recua
Object.assign(CENA.objetos.find(o => o.uid === 'l207'), { x: 43, z: 11.6, rot: 1 });
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
// outono: folhas secas do jogo no acostamento, em manchas (sorteio fixo), sem tocar no que o mapa já tem
{ let sem = 6101; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  let n = 0; for (let x = 14; x <= 52; x++) for (const z of [9, 10, 19, 20]) { if (rnd() > (Math.sin(x * .9 + z) > 0 ? .55 : .18)) continue;
    const it = 'vegetacao.d_floorleaves_1_' + Math.floor(rnd() * 4); if (catalogo[it] && Math.hypot(x - 18.9, z - 18.1) > 1.5) novo('fl' + n++, it, x, z);   // sem folha em volta do coelho (T5): marrom no marrom sumia
  } }
// asfalto velho: rachaduras do jogo espalhadas nos dois trechos que aparecem, sem tocar nas faixas pintadas nem no que já está no ladrilho
{ let sem = 611; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  const tem = new Set(CENA.objetos.map(o => Math.round(o.x) + ',' + Math.round(o.z))); let n = 0, ant = -1;
  for (let x = 12; x <= 46; x++) for (const z of [12, 13, 14, 16, 17]) { const r = rnd(), t = Math.floor(rnd() * 10); if ((x + z) % 2 || r > .7 || tem.has(x + ',' + z) || t === ant) continue; ant = t;
    novo('rc' + n++, 'vegetacao.d_streetcracks_1_' + t, x, z); } }
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid); porUid('l215').position.z -= 1.2; /* cone fora do recuo da T5 */
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
window.__TILES.push((async () => { for (const c of ['ToolWeapon', 'Bag', 'Roupa']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default); // gente do lugar: quem ficou no engavetamento e na barreira, cada um com o traje do jogo (nenhum repetido); roupa suja, furada e com sangue
  const V = await Promise.all(ELENCO.map(([t, seed, g]) => zumbiDoTraje(t, scene, { seed, extra: { gasto: g } }))); V.forEach((v, k) => { const i = k + 1; if (Z[i]) Z[i].g.visible = false; Z[i] = v; V[k].g.visible = false; umaLuz(V[k].g); });
  umaLuz(S.g);
  // a mesma Bolsa de Viagem do acostamento até a mão dele: azul-marinho em todas as tomadas
  const o = porUid('l199'), m = PZ.itemModel('duffelbag_ground', BAG, 1.94); let t = null; m.traverse(x => { if (x.isMesh && !t) t = x.material; }); if (o && t) o.traverse(x => { if (x.isMesh) x.material = t; });
 })());
cenario(MAPA.C.G);
// amanhecer de outono: a tabela de luz do jogo pela hora (kit)
luz({ metade: 18, estacao: 'outono', sol: .72, solForte: true });

// ---------- pontos ----------
const para = (p, q) => face(p.x, p.z, q.x, q.z);
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
// medido no mapa (22/12): carro batido x 15–20 z 11–13,5; SUV x 22–25,5 z 11,5–13,5; perua x 25,5–30 z 15,5–18; viatura x 40–45 z 12,5–16; vão da
// barreira z 13,5–15,3. A luta e a bolsa ficam a oeste da perua, com a pista livre na frente (nada a mais de 1 m entre ele e a câmera)
// a horda da A e da B vem do lado do sol (LESTE − 0,2): a sombra de quem está na frente cai em cima dele
const LESTE = Math.PI / 2, ESQ = Math.atan2(-.85, .5);   // de onde a horda vem: do leste pela pista; na T10, do acostamento (esquerda da tela)
const LANE = 17.1, BOLSA0 = W(14.2, LANE), BOLSA1 = W(21.6, LANE), CHAO_BAG = W(23.6, 17.6);
const G1 = { sangue: { chest: 1, neck: .8, stomach: .7, larmr: .6, ulegl: .5 }, sujeira: .8 }, G2 = { sangue: { back: 1, head: .7, uarml: .8, llegr: .8 }, sujeira: .9 }, G3 = { sangue: { neck: 1, uarmr: .7, handl: .8, ulegr: .6 }, sujeira: 1 };
// [traje do jogo, sorteio, desgaste]: Z[1..22] vivos (nenhum repetido), Z[23..28] corpos de quem ficou no engavetamento
const ELENCO = [['Farmer_M', 3, G1], ['Police_M', 5, G1], ['Waiter_Diner_F', 4, G2], ['Biker_M', 9, G1], ['Nurse_F', 2, G3], ['Fireman_M', 6, G2], ['Chef_M', 7, G1], ['Bathrobe_F', 14, G3], ['Golfer_M', 15, G2], ['HonorStudent_F', 16, G1], ['Cook_Spiffos_M', 17, G3], ['Hunter_M', 18, G2], ['GigaMart_Employee_F', 19, G1], ['Classy_M', 20, G3],
  ['Cyclist_M', 21, G1], ['DressNormal_F', 22, G2], ['Fossoil_M', 23, G3], ['Hobbo_M', 24, G2], ['Detective_M', 25, G1], ['HospitalPatient_F', 26, G3], ['BaseballFan_KY_M', 27, G2], ['ClubGoer_F', 28, G1],
  ['Trucker_M', 8, G2], ['Postal_M', 6, G2], ['ConstructionWorker_M', 7, G2], ['PoliceState_F', 11, G1], ['Camper_F', 12, G2], ['Doctor_M', 13, G1]];
const MACHADO = 'fireaxe', BAG = 'roupa_bag_duffelbag_rhand';
const fila = (...l) => () => l.map(i => Z[i]);
// câmera: foco (x, z) e altura; o enquadramento (título, modais, borda) é do kit
const camera = (c, p, h) => camOn(c, p.x, p.z, h, .45);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));

// ---------- sangue, moscas e sons ----------
const MOSCAS = moscas(70), POCAS = {}, MEDIDO = {};
for (let i = 1; i <= 28; i++) POCAS[i] = [.95, 1.35, 1].map((k, j) => { const g = pocaSangue(0, 0, k); g.rotation.y = i * 1.3 + j * 2; umaLuz(g); g.visible = false; g.children.forEach(m => m.material.color.set('#6e6a6a')); return g; });   // no carregamento: a poça vale desde o 1º quadro de cada parte do render
// poça embaixo da cabeça, do peito e do quadril de quem caiu, crescendo; o lugar sai da pose final do corpo (medida uma vez por luta)
const poca = (z, i, chave, u, final, agora) => { const V = MEDIDO[chave] ??= (() => { final(); z.g.updateMatrixWorld(true); PZ.sync(z); z.g.updateMatrixWorld(true); const r = ['Bip01_Head', 'Bip01_Spine1', 'Bip01_Pelvis'].map(n => z.pz.bones[n].getWorldPosition(new THREE.Vector3())); agora?.(); return r; })();
  POCAS[i].forEach((g, k) => { const c = clamp((u - 22 - k * 6) / 60); g.visible = c > 0; g.position.set(V[k].x, 0, V[k].z); g.crescer(c); }); return V[1]; };
const sangue = (g, u, E, ry) => { if (g.tipo !== 'empurra') burst(E.x, g.tipo === 'chao' ? .2 : 1.05, E.z, u, g.tipo === 'bate' ? 8 : 15, 3 + g.t % 37, ry, .45); };
const sons = (g, l, z) => { if (g.tipo === 'empurra') return som('melee_whoosh_axe_heavy_01', { q: l, causa: 'S', motivo: 'empurrão com o cabo', db: -24 });
  som('melee_whoosh_axe_heavy_01', { q: Math.max(0, l - 4), causa: 'S', motivo: 'o machado corta o ar', db: -21 }); som('melee_hit_2h_axe_heavy_01', { q: l, causa: g.tipo === 'chao' ? 'S' : z.g, motivo: 'o machado acerta o zumbi', db: -16 }); };
const passos = len => { for (let q = 0; q < len - 14; q += 6) som('PZ_FootSteps_Concrete_01', { q, causa: 'S', motivo: 'passo dele no asfalto', db: -22 }); };
const morto = nome => (z, u, i, final) => { const k = Z.indexOf(z); poca(z, k, nome + k, u, final); };

// ---------- as três lutas (horda do kit) ----------
// A: engavetamento, T0–T4, uma luta só; no "fôlego" ele ofega com a pista limpa e o próximo já vem
const A = horda({ tomadas: [0, 1, 2, 3, 4], p0: W(22.6, 14.7), rumo: LESTE - .28, pista: LESTE, zumbis: fila(...Array.from({ length: 22 }, (_, i) => i + 1)), sangue, sons, morto: morto('A'),
  golpes: ({ q, fim }) => { const fo = q(4, 'fôlego'), L = ritmo(16, fim + 200, [q(0, 'levar'), q(1, 'bater'), q(1, 'lutar'), q(2, 'fazendo'), q(2, 'sobe'), q(3, 'recomeça'), fo - 24, fo + 84, fim - 34], 58, [[fo - 24, fo + 84]]);
    const T = ['mata', 'mata', 'bate', 'mata', 'volta', 'mata', 'mata', 'bate', 'volta', 'mata', 'mata', 'bate', 'mata', 'volta', 'mata', 'mata', 'mata']; let i = 0; return L.map(t => [t, t > fim ? 'mata' : t > fo - 90 ? 'mata' : T[i++ % T.length]]); },
  extras: [({ q }) => [q(4, 'fôlego') - 4, 's_idle_heavybreathing_bat', { mis: 10, loop: true, vel: .6 }]] });
// B: barreira policial, T5–T8; o golpe da T8 cai em "Acertar"
const B = horda({ tomadas: [5, 6, 7, 8], p0: W(38.7, 14.5), rumo: LESTE - .28, pista: LESTE, leque: .03, zumbis: fila(15, 16, 17, 18, 19, 20, 21, 22, 1, 2, 3, 4, 5, 6, 7, 8), sangue, sons, morto: morto('B'),
  golpes: ({ q, fim }) => { const L = ritmo(20, fim + 180, [q(5, 'notícia'), q(6, 'não é'), q(7, 'trinta'), q(8, 'Acertar') + 4], 60), T = ['mata', 'bate', 'mata', 'volta', 'bate', 'mata', 'mata', 'volta'], ch = L.findIndex(t => t > q(8, 'Acertar') + 30); let i = 0; return L.map((t, k) => [t, k === ch ? 'empurra' : k === ch + 1 ? 'chao' : t > fim - 150 ? 'mata' : T[i++ % T.length]]); /* golpe no chão na T8, à vista */ } });
// C: T10, de volta ao engavetamento: a bolsa no chão, o machado na mão e a horda que vinha atrás dele chegando
const C = horda({ tomadas: [10], p0: W(21.2, 17), rumo: ESQ, zumbis: fila(15, 16, 17, 18, 19, 20, 21, 22), vr: .02, sangue, sons, morto: morto('C'),
  golpes: ({ q, fim }) => ritmo(q(10, 'lute') - 58, fim + 120, [q(10, 'lute')], 54).map(t => [t, 'mata']) });

// ---------- vida do lugar ----------
// vento leve do jogo no mato e nas árvores; o guaxinim foge da luta correndo pela beira da pista (T3); moscas em volta de quem já caiu
const GUAX = bichoDoJogo('A_raccoon'), ROTA_GUAX = [W(25, 17.4), W(18, 17.2), W(8, 17.6)];
const MORTOS = [[23, W(14.8, 18.8), .6, 'z_death'], [24, W(26.2, 14.6), 2.4, 'z_deathleft'], [25, W(12.2, 14.4), -1.1, 'z_deathleft'], [26, W(38.6, 12.4), 2.1, 'z_death'], [27, W(38.9, 17), .3, 'z_deathleft'], [28, W(44, 17.4), -2, 'z_death']];
const mortos = f => MORTOS.forEach(([i, p, ry, clip]) => { const final = () => zumbiEm(Z[i], p, ry, [[-90, clip]], { fundo: true }); final(); const v = poca(Z[i], i, 'M' + i, 200, final); MOSCAS(v.x, v.z, f + i * 37, 8, .7); });

// a Bolsa de Viagem é uma só: no acostamento até a T8, na mão na T9, no chão ao lado dele na T10
const BOLSA_MAPA = porUid('l199'), BOLSA_P = BOLSA_MAPA.position.clone(), bolsa = p => { BOLSA_MAPA.visible = !!p; if (p) { BOLSA_MAPA.position.x = p.x - MAPA.C.G.position.x; BOLSA_MAPA.position.z = p.z - MAPA.C.G.position.z; } };
const TOMADAS = [
  // T0 gancho: do alto, a horda vindo pela estrada e ele no meio, recuando e batendo; desce até o plano médio
  (lf, f, len, c) => { hora(7.3, 7.32); A.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, A.centro(lf, 1.1), lf < 100 ? zoom(lf, 100, GE * 1.32, GE) : GE); },
  // T1: a mesma luta, mais perto; golpe em "bater" e em "lutar"
  (lf, f, len, c) => { hora(7.34, 7.37); A.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, A.centro(lf, .8), zoom(lf, len, AB * 1.05, AB * 1.03)); },
  // T2: perto; um cai em "fazendo", outro em "sobe"
  (lf, f, len, c) => { hora(7.38, 7.4); A.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, A.centro(lf, .6), zoom(lf, len, ME * 1.04, ME * .96)); },
  // T3: aberto; o guaxinim foge da luta pela beira da pista
  (lf, f, len, c) => { hora(7.41, 7.46); A.cena(lf, f); maos({ R: MACHADO }); passos(len); andaBicho(GUAX, ROTA_GUAX, lf, 'raccoon_run', {}); camera(c, A.centro(lf, .9), zoom(lf, len, AB * 1.05, AB * 1.1)); },
  // T4: em "fôlego" ele ofega (pista limpa por 2 s), e volta a lutar
  (lf, f, len, c) => { hora(7.55, 7.59); A.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, A.centro(lf, .6), zoom(lf, len, ME * 1.12, ME * 1.02)); },
  // T5: barreira policial, do alto: a horda passa pelo vão
  (lf, f, len, c) => { hora(7.64, 7.68); B.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, B.centro(lf, 1.4), zoom(lf, len, GE * 1.05, GE)); },
  // T6 VIRADA: o mais perto; golpe em "não é"
  (lf, f, len, c) => { hora(7.71, 7.73); B.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, B.centro(lf, .45), zoom(lf, len, FE * 1.12, FE)); },
  // T7: médio; golpe em "trinta"
  (lf, f, len, c) => { hora(7.75, 7.77); B.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, B.centro(lf, .7), zoom(lf, len, ME * 1.05, ME * 1.1)); },
  // T8: o golpe em "Acertar"
  (lf, f, len, c) => { hora(7.84, 7.86); B.cena(lf, f); maos({ R: MACHADO }); passos(len); camera(c, B.centro(lf, .9), zoom(lf, len, AB, AB * 1.08)); },
  // T9: anda com a Bolsa de Viagem pela pista, a horda atrás, passando por quem ele derrubou
  (lf, f, len, c) => { hora(7.93, 7.97); const k = lf / (len - 1), p = new THREE.Vector3(lerp(BOLSA0.x, BOLSA1.x, k), 0, lerp(BOLSA0.z, BOLSA1.z, k));
    seq(lf, f, p, LESTE, [[0, 's_walk_bag', { loop: true }]], { novo: true, semGesto: true, semGiro: true }); maos({ R: BAG }); bolsa(null); passos(len); A.corpos();
    [[15, 12.1, 16.7], [16, 11.6, 17.9], [17, 10.9, 17.1], [18, 10.2, 18.4], [19, 10, 16.2], [20, 9.1, 17.5], [21, 8.6, 16.6]].forEach(([i, x, z]) => zumbiAnda(Z[i], W(x, z), W(x + 14, z - .4), lf, .036, i));
    camera(c, { x: p.x - 1.3, z: p.z }, zoom(lf, len, AB * .95, AB * 1.08)); },
  // T10: a bolsa no chão, o machado na mão, a horda chegando; "lute" num golpe; a câmera sobe e mostra a estrada cheia
  (lf, f, len, c) => { hora(8, 8.04); A.corpos(); C.cena(lf, f); maos({ R: MACHADO }); bolsa(CHAO_BAG); passos(len);
    const h = lf < len - 80 ? zoom(lf, len, ME * .98, ME * 1.04) : lerp(ME * 1.04, AB * 1.6, sm((lf - len + 80) / 60)); camera(c, C.centro(lf, .8), h); },
];
rodar(TOMADAS.map(fn => (lf, f, len, c) => { fn(lf, f, len, c); mortos(f); }), { antes: f => { MOSCAS.zera(); Object.values(POCAS).flat().forEach(g => { g.visible = false; }); MAPA.atualizar?.(f); CL2.vento(f, .45, { C: [MAPA.C, MAPA.lugar].filter(Boolean), nuvens: false }); GUAX.visible = false; BOLSA_MAPA.visible = true; BOLSA_MAPA.position.copy(BOLSA_P); Z.forEach(z => { z.g.visible = false; }); } });
window.__E61 = { cam, W, porUid, S, Z, scene, THREE, PZ, CHAO_BAG, GUAX, A, B, C, CL2, MAPA };
