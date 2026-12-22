// EP 61 — O nível que vale dez — cenas 3D. Roteiro: roteiros/ep61-xp-por-nivel.md; decupagem: ep61.tomadas.json (11 tomadas).
// Tudo pelo kit projeto/tomada.js; aqui só o lugar, os pontos, os zumbis e os tempos, presos à palavra (palavra()) e ao fim da tomada (cabe()).
// Lugar: a estrada do Sandbox (assets/sandbox/estrada.cena.json): engavetamento (T0–T2), acostamento com a bolsa (T3–T7), barreira policial (T8–T10).
import { THREE, PZ, S, Z, scene, U } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
import * as CL2 from './extra/clima2.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, som, cenario, quem, maoEm, malhaDaMao, sm, CAMV, mundoDoJogo, zumbiEm, bichoDoJogo, andaBicho, poe, PLANO, pontaPara } from './tomada.js';
const { lerp, face, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara('s_attackbat', 's_attackbat_2', 's_attackbat02_hit', 's_attackbat01_hitb', 's_idlebat', 's_walk', 's_walk_bag', 's_idle_bag', 's_idle', 's_lootlow',
  's_emoteheavybreathing', 's_thumbsup', 's_emoteno', 's_emotewipebrow', 's_emoteyes', 's_emotewavebye', 'z_idle', 'z_walk', 'z_hit', 'z_deathleft', 'z_death');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/estrada.cena.json');
// fora deste episódio: l225/l226 armário solto na estrada com a caixa de cartuchos; l300, l256, l271, l306, l259 árvores entre a câmera e ele (primeiro plano > 12%)
const FORA = new Set(['l255', 'l224', 'l225', 'l226', 'l300', 'l256', 'l271', 'l306', 'l259']);
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item) && !FORA.has(o.uid));   // l255: guaxinim parado do mapa; aqui ele corre (T3)
delete CENA.clima;
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
// outono: folhas secas do jogo no acostamento, em manchas (sorteio fixo), sem tocar no que o mapa já tem
{ let sem = 6101; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  let n = 0; for (let x = 14; x <= 52; x++) for (const z of [9, 10, 19, 20]) { if (rnd() > (Math.sin(x * .9 + z) > 0 ? .55 : .18)) continue;
    const it = 'vegetacao.d_floorleaves_1_' + Math.floor(rnd() * 4); if (catalogo[it] && Math.hypot(x - 21.4, z - 19.2) > 1.5) novo('fl' + n++, it, x, z);   // sem folha em volta do coelho (T5): marrom no marrom sumia
  } }
// asfalto velho: rachaduras do jogo espalhadas nos dois trechos que aparecem, sem tocar nas faixas pintadas nem no que já está no ladrilho
{ let sem = 611; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  const tem = new Set(CENA.objetos.map(o => Math.round(o.x) + ',' + Math.round(o.z))); let n = 0, ant = -1;
  for (let x = 12; x <= 46; x++) for (const z of [12, 13, 14, 16, 17]) { const r = rnd(), t = Math.floor(rnd() * 10); if ((x + z) % 2 || r > .7 || tem.has(x + ',' + z) || t === ant) continue; ant = t;
    novo('rc' + n++, 'vegetacao.d_streetcracks_1_' + t, x, z); } }
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
window.__TILES.push((async () => { for (const c of ['SportsWeapon', 'Bag', 'Roupa']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default); [S.g, Z[2].g, Z[5].g].forEach(o => umaLuz(o)); })());
cenario(MAPA.C.G);
// amanhecer de outono: a tabela de luz do jogo pela hora (kit)
luz({ metade: 18, estacao: 'outono' });

// ---------- pontos ----------
const para = (p, q) => face(p.x, p.z, q.x, q.z);
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
// medido no mapa (22/12): carro batido x 15–20 z 11–13,5; SUV x 22–25,5 z 11,5–13,5; perua x 25,5–30 z 15,5–18; viatura x 40–45 z 12,5–16; vão da
// barreira z 13,5–15,3. A luta e a bolsa ficam a oeste da perua, com a pista livre na frente (nada a mais de 1 m entre ele e a câmera)
const DIR = { x: Math.SQRT1_2, z: -Math.SQRT1_2 };   // para a direita da tela
const LUTA = W(18.2, 15.9), BOLSA = W(21.7, 16.2), BARR = W(35.9, 14.75), ANDA0 = W(37, 15.25), VIAT = W(40.4, 14.8);
const RY_DIR = Math.atan2(DIR.x, DIR.z), GOLPE = .95;   // de perfil, virado para o zumbi à direita; GOLPE = distância do corpo a corpo
const lado = (p, d) => new THREE.Vector3(p.x + DIR.x * d, 0, p.z + DIR.z * d);
const mid = (a, b, k) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
const TACO = 'baseballbat', BAG = 'roupa_bag_duffelbag_rhand', BAG_CHAO = 'duffelbag_ground';
// a mão direita do s_lootlow (contato.json) diz onde o taco e a bolsa ficam no chão
const adiante = (p, ry, d) => new THREE.Vector3(p.x + Math.sin(ry) * d, 0, p.z + Math.cos(ry) * d);   // o item cai um palmo à frente do pé
const RY_PEGA = CAMV + .3;   // agacha em 3/4 para a câmera: rosto e item à vista
const RY_BOLSA = para(LUTA, BOLSA), MAO_TACO = maoEm('s_lootlow', BOLSA, RY_PEGA, 'R'), CHAO_TACO = adiante(MAO_TACO, RY_PEGA, .42);   // a mão desce até ~30 cm; o item cai o resto
const RY_VIAT = para(ANDA0, VIAT), MAO_BAG = maoEm('s_lootlow', VIAT, RY_PEGA, 'R'), CHAO_BAG = adiante(MAO_BAG, RY_PEGA, .42);
const LARGA_TACO = q => ({ q, mao: 'R', larga: TACO, onde: CHAO_TACO, chao: TACO, giro: RY_BOLSA + 1.3, cai: q > 0 ? 4 : 0 });
const PASSO = 1.35 / 30;   // s_walk do jogo: 1,35 m/s
const nq = c => PZ.clipLen(c), IMP = 6;   // quadro do impacto do golpe com o taco (medido no EP45)
// voo: chaves [quadro, ponto, altura]; o enquadramento (título, modais, borda) é do kit
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0] = ch[k], [t1, b, h1] = ch[Math.min(k + 1, ch.length - 1)], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0); camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, .45); };

// golpes dele: [quadro do impacto, clipe]; entre golpes, guarda com o taco (s_idlebat)
const luta = (lf, f, p, golpes, o = {}) => { const segs = [[0, 's_idlebat']]; golpes.forEach(([t, clip]) => { const t0 = Math.max(0, t - IMP); segs.push([t0, clip, { vel: 1, mis: 5 }], [t0 + nq(clip) - 8, 's_idlebat', { mis: 10 }]); });
  return seq(lf, f, p, RY_DIR, segs.concat(o.mais || []), { semGesto: true, ...o }); };
const sonsGolpe = (golpes, z) => golpes.forEach(([t]) => { som('batSwing', { q: Math.max(0, t - 4), causa: malhaDaMao('R'), motivo: 'o taco corta o ar', db: -20 }); som('bathit', { q: t, causa: z.g, motivo: 'o taco acerta o zumbi', db: -15 }); });
const passos = (t0, t1) => { for (let q = t0 + 6; q < t1; q += 11) som('PZ_FootSteps_Concrete_01', { q, causa: 'S', motivo: 'passo dele no asfalto', db: -20 }); };
const ZL = lado(LUTA, GOLPE), ZB = lado(BARR, GOLPE), RY_Z = RY_DIR + Math.PI;

// ---------- vida do lugar ----------
// vento leve do jogo no mato e nas árvores; o corpo do zumbi fica onde caiu; guaxinim fuça perto dele e foge correndo pela pista, por trás, quando o sobrevivente anda;
// coelho come no acostamento na tomada calma (T5; T7 no mesmo lugar). Só isso: o assunto continua sendo ele e as modais.
const GUAX = bichoDoJogo('A_raccoon'), COELHO = bichoDoJogo('A_rabbit', 'cottontail');
const ROTA_GUAX = [W(19.45, 13.9), W(18.8, 13.9), W(17.4, 14.4), W(14.5, 14.6), W(9, 14.8)], P_COELHO = W(21.4, 19.2);
const corpo = () => zumbiEm(Z[2], ZL, RY_Z, [[-90, 'z_death']], { fundo: true });
const corpo2 = () => zumbiEm(Z[5], ZB, RY_Z, [[-90, 'z_deathleft']], { fundo: true });   // o da barreira também fica (T9, T10)
const coelho = f => poe(COELHO, P_COELHO, 1.2, 'rabbit_eat', f);

const TOMADAS = [
  // T0 gancho — do alto, a estrada parada; desce até ele batendo no zumbi: um golpe na abertura e um em "Machados"
  (lf, f, len, c) => { hora(6.6, 6.65); const G = [[26, 's_attackbat'], [palavra(0, 'levar'), 's_attackbat']];
    luta(lf, f, LUTA, G, { novo: true }); maos({ R: TACO }); zumbiEm(Z[2], ZL, RY_Z, G.map(([t]) => [t, 'z_hit'])); sonsGolpe(G, Z[2]);
    const P = mid(LUTA, ZL, .5); voo(c, lf, [[0, P, GE * 1.2], [45, P, GE * 1.15], [130, P, GE * 1.02], [len, P, GE]]); },
  // T1 — a mesma luta, de perfil: o golpe cai em "bater"
  (lf, f, len, c) => { hora(6.7, 6.75); const G = [[palavra(1, 'bater'), 's_attackbat_2'], [palavra(1, 'lutar'), 's_attackbat_2']];
    luta(lf, f, LUTA, G); maos({ R: TACO }); zumbiEm(Z[2], ZL, RY_Z, G.map(([t]) => [t, 'z_hit'])); sonsGolpe(G, Z[2]);
    const P = mid(LUTA, ZL, .45); voo(c, lf, [[0, P, AB * 1.02], [len, P, AB]]); },
  // T2 — o golpe que derruba, em "fazendo"
  (lf, f, len, c) => { hora(6.78, 6.82); const G = [[palavra(2, 'fazendo'), 's_attackbat02_hit']];
    luta(lf, f, LUTA, G, { mais: [[cabe(G[0][0] + 50, 's_emoteyes', len), 's_emoteyes', { volta: 's_idlebat' }]] }); maos({ R: TACO }); zumbiEm(Z[2], ZL, RY_Z, [[G[0][0], 'z_death']]); sonsGolpe(G, Z[2]);
    const P = mid(LUTA, ZL, .4), P2 = mid(LUTA, ZL, .75); voo(c, lf, [[0, P, ME * 1.02], [G[0][0], P, ME * 1.02], [G[0][0] + 45, P2, ME], [len, P2, ME]]); },
  // T3 — anda até a bolsa e pousa o taco no chão (mão medida no s_lootlow)
  (lf, f, len, c) => { hora(6.85, 6.95); const t0 = 6, L = Math.hypot(BOLSA.x - LUTA.x, BOLSA.z - LUTA.z), tw = t0 + Math.round(L / PASSO), tl = tw + 6, k = clamp((lf - t0) / (tw - t0)), p = new THREE.Vector3(lerp(LUTA.x, BOLSA.x, k), 0, lerp(LUTA.z, BOLSA.z, k));
    seq(lf, f, p, lerp(RY_BOLSA, RY_PEGA, sm((lf - tw + 4) / 16)), [[0, 's_idlebat'], [t0, 's_walk', { q0: 18, vel: 1 }], [tw, 's_idle', { mis: 6 }], [tl, 's_lootlow', { q0: 0, vel: .6, alvo: MAO_TACO, mao: 'R', mis: 14 }], [tl + 43, 's_idle', { mis: 16 }]], { semGesto: true, ancora: true });
    if (lf < tl + 32) pontaPara(adiante(p, RY_BOLSA, 3));   // taco apontado para a frente, longe do rosto
    maos({ R: TACO }, [LARGA_TACO(tl + 32)]); passos(t0, tw); corpo();
    andaBicho(GUAX, ROTA_GUAX, lf - 8, 'raccoon_run', { ry0: para(ROTA_GUAX[0], ZL), parado: 'raccoon_idle2' }); 
    voo(c, lf, [[0, mid(LUTA, BOLSA, .2), AB], [tw, mid(LUTA, BOLSA, .85), AB], [len, BOLSA, AB]]); },
  // T4 — levanta, vem de frente e ofega em "fôlego"
  (lf, f, len, c) => { hora(7.15, 7.25); const t = cabe(palavra(4, 'fôlego') - 8, 's_emoteheavybreathing', len);
    seq(lf, f, BOLSA, CAMV, [[0, 's_idle'], [t, 's_emoteheavybreathing', { loop: true, fica: true }], [len - 26, 's_idle', { mis: 16 }]], { ryDe: RY_PEGA, semGesto: true }); maos({}, [LARGA_TACO(-1)]); corpo();
    voo(c, lf, [[0, BOLSA, ME], [len, BOLSA, ME * .95]]); },
  // T5 — respiro do alto: joinha em "boa notícia"
  (lf, f, len, c) => { hora(7.35, 7.45); const t = cabe(palavra(5, 'notícia') - 6, 's_thumbsup', len);
    seq(lf, f, BOLSA, CAMV, [[0, 's_idle'], [t, 's_thumbsup'], [cabe(palavra(5, 'cinco') - 6, 's_emoteyes', len, 1), 's_emoteyes', { vel: 1 }]], { semGesto: true }); maos({}, [LARGA_TACO(-1)]); corpo(); coelho(f);
    voo(c, lf, [[0, mid(BOLSA, LUTA, .3), GE * 1.03], [len, mid(BOLSA, LUTA, .25), GE]]); },
  // T6 VIRADA — fecha no rosto: nega em "não é"
  (lf, f, len, c) => { hora(7.5, 7.55); const t = cabe(palavra(6, 'não é') - 14, 's_emoteno', len);
    seq(lf, f, BOLSA, CAMV, [[0, 's_idle'], [t, 's_emoteno']], { novo: true, semGesto: true }); maos({}, [LARGA_TACO(-1)]); corpo();
    voo(c, lf, [[0, BOLSA, FE], [len, BOLSA, FE * .95]]); },
  // T7 — agacha e pega o taco
  (lf, f, len, c) => { hora(7.6, 7.65); const tl = 20, tc = tl + 19;
    seq(lf, f, BOLSA, RY_PEGA, [[0, 's_idle'], [tl, 's_lootlow', { q0: 0, vel: 1, alvo: MAO_TACO, mao: 'R', mis: 16 }], [tl + 74, 's_idle', { mis: 16 }]], { ryDe: CAMV, semGesto: true }); corpo(); coelho(f);
    maos({}, lf < tc ? [LARGA_TACO(-1), { q: tc, mao: 'R', pega: TACO }] : [{ q: tc, mao: 'R', pega: TACO }]); if (lf >= tc) pontaPara(adiante(BOLSA, RY_PEGA + 1, 3));
    voo(c, lf, [[0, BOLSA, ME], [len, BOLSA, ME * .98]]); },
  // T8 — barreira policial, do alto: o golpe em "Acertar"; vira para a câmera e balança a cabeça
  (lf, f, len, c) => { hora(7.8, 7.85); const G = [[palavra(8, 'Acertar') + 4, 's_attackbat01_hitb']], t = cabe(palavra(8, 'Força') - 8, 's_emoteno', len, 1);
    luta(lf, f, BARR, G, { novo: true, mais: [[t, 's_emoteno', { vel: 1, volta: 's_idlebat' }]] }); maos({ R: TACO }); zumbiEm(Z[5], ZB, RY_Z, [[G[0][0], 'z_deathleft']]); sonsGolpe(G, Z[5]);
    const P = mid(BARR, ZB, .4); voo(c, lf, [[0, P, GE * .98], [len, P, GE * .9]]); },
  // T9 — anda com a bolsa na mão pelo vão da barreira
  (lf, f, len, c) => { hora(8.0, 8.1); const k = clamp((lf - 8) * PASSO / Math.hypot(VIAT.x - ANDA0.x, VIAT.z - ANDA0.z)), p = new THREE.Vector3(lerp(ANDA0.x, VIAT.x, k), 0, lerp(ANDA0.z, VIAT.z, k));
    seq(lf, f, p, RY_VIAT, [[0, 's_idle_bag', { loop: true }], [8, 's_walk_bag', { q0: 18, vel: 1, loop: true }], [8 + Math.round(Math.hypot(VIAT.x - ANDA0.x, VIAT.z - ANDA0.z) / PASSO), 's_idle_bag', { loop: true, mis: 8 }]], { novo: true, semGesto: true }); maos({ R: BAG }); passos(0, Math.min(len - 12, Math.hypot(VIAT.x - ANDA0.x, VIAT.z - ANDA0.z) / PASSO)); corpo2();
    voo(c, lf, [[0, ANDA0, ME * 1.18], [Math.min(len, Math.hypot(VIAT.x - ANDA0.x, VIAT.z - ANDA0.z) / PASSO + 40), VIAT, ME * 1.18], [len + 1, VIAT, ME * 1.18]]); },
  // T10 — pousa a bolsa, pergunta de frente e acena em "Manda"; a câmera sobe no fim
  (lf, f, len, c) => { hora(8.15, 8.25); corpo2(); const tl = 14, tw = cabe(palavra(10, 'Manda') - 8, 's_emotewavebye', len - 6, .9);
    seq(lf, f, VIAT, lf < tl + 50 ? lerp(RY_VIAT, RY_PEGA, sm(lf / 18)) : lerp(RY_PEGA, CAMV, sm((lf - tl - 50) / 20)), [[0, 's_idle_bag', { loop: true }], [tl, 's_lootlow', { q0: 0, vel: .6, alvo: MAO_BAG, mao: 'R', mis: 14 }], [tl + 50, 's_idle', { mis: 16 }], [tw, 's_emotewavebye', { vel: .9 }]], { semGesto: true, ancora: true });
    maos({ R: BAG }, [{ q: tl + 32, mao: 'R', larga: BAG, onde: CHAO_BAG, chao: BAG_CHAO, chaoTex: BAG, giro: RY_VIAT, cai: 5 }]);
    voo(c, lf, [[0, VIAT, AB * 1.12], [len - 75, VIAT, AB * 1.12], [len - 25, mid(VIAT, BARR, .2), AB * 1.72], [len, mid(VIAT, BARR, .2), AB * 1.72]]); },
];
rodar(TOMADAS, { antes: f => { MAPA.atualizar?.(f); CL2.vento(f, .45, { C: [MAPA.C, MAPA.lugar].filter(Boolean), nuvens: false }); GUAX.visible = COELHO.visible = false; Z.forEach(z => { z.g.visible = false; }); } });
window.__E61 = { W, porUid, S, Z, scene, THREE, PZ, CHAO_TACO, CHAO_BAG, GUAX, COELHO, CL2, MAPA };
