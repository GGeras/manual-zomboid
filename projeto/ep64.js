// EP 64 — Cogumelo venenoso: 4 em 10 — cenas 3D. Roteiro: roteiros/ep64-cogumelo-venenoso.md; decupagem: ep64.tomadas.json (10 tomadas).
// Lugar: a floresta do Sandbox, manhã de outono. Canteiro (T0, T8), toco (T1), outro canteiro (T2), tronco do acampamento (T3) e mesa (T4–T7, T9).
// Na mesa ele fica na ponta esquerda, de 3/4 para a câmera: o tampo sai para a direita do quadro e nada tapa o corpo.
import { THREE, PZ, S, scene, U } from './engine.js';
import { camOn, sombras, umaLuz, neblina } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, som, cenario, junto, sm, mundoDoJogo, bichoDoJogo, poe, zumbiAnda, aceno, encosta, PLANO, CLIPES_HORDA } from './tomada.js';
import { horda as grupo } from './combate.js';
import { passa } from './passante.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara(CLIPES_HORDA, 's_idle', 's_forage', 's_lootlow', 's_lootmid', 's_making', 's_read', 's_idleeating1hand', 's_emotepainstomach', 's_emoteno', 's_emotewavehi');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/floresta.cena.json');
delete CENA.clima;
// sem bicho nem gente soltos do mapa; a faca, a carne e a bússola saem do tampo para dar lugar à cesta, à tigela e à revista
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['l6', 'l7', 'l8'].includes(o.uid));
// o que tapa o assunto do lado da câmera (+x+z) sai em volta de cada ponto (só vegetação; o fundo da mata fica)
const FICA_VEG = ['l439', 'l39', 'l17'];
const limpa = (cx, cz, a = 1.2, b = 5) => { CENA.objetos = CENA.objetos.filter(o => FICA_VEG.includes(o.uid) || !(/^vegetacao\.(arvore|f_|e_)/.test(o.item) && o.x > cx - a && o.x < cx + b && o.z > cz - a && o.z < cz + b)); };
[[20.4, 28.6], [21.4, 33.9], [8.5, 15.7], [17.8, 24.2], [20, 17]].forEach(([x, z]) => limpa(x, z));
const mexe = (uid, x, z) => { const o = CENA.objetos.find(q => q.uid === uid); if (o) { o.x = x; o.z = z; } };
mexe('l46', 20.8, 29); mexe('l47', 8.5, 15.3); mexe('l158', 8, 14.6);
const TAMPO = .78;
const novo = (uid, item, x, z, giro = 0, y = 0) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, giro, 0], ...(y ? { y } : {}) });
novo('c4', 'objeto.mushroomgeneric4', 20, 29.4, 40);
if (catalogo['vegetacao.d_floorleaves_1_11']) novo('cfolhas', 'vegetacao.d_floorleaves_1_11', 20.9, 28.4);
// toco: quatro tipos bem diferentes lado a lado
const TOCO = .42;
novo('t1', 'objeto.mushroomgeneric1', 20.8, 33.8, 20, TOCO); novo('t4', 'objeto.mushroomgeneric4', 21.1, 33.8, 200, TOCO); novo('t5', 'objeto.mushroomgeneric5', 20.9, 34.1, 90, TOCO); novo('t7', 'objeto.mushroomgeneric7', 21.2, 34.1, 300, TOCO);
// mesa: a cesta na ponta dele, com os cogumelos já colhidos; o ponto de trabalho ao lado
const CX = 19.85, CZ = 17.22, TX = 19.7, TZ = 16.78;
novo('mcesta', 'objeto.gardenbasket_ground', CX, CZ, 0, TAMPO);
novo('mc4', 'objeto.mushroomgeneric4', CX + .06, CZ - .03, 30, TAMPO + .06); novo('mc1', 'objeto.mushroomgeneric1', CX - .08, CZ + .05, 150, TAMPO + .06);
novo('mm1', 'objeto.mushroomgeneric1', TX, TZ, 60, TAMPO);
novo('mrev0', 'objeto.survivalmag1', 20.5, 17.15, 25, TAMPO); novo('mrev1', 'objeto.survivalmag1', 19.85, 16.72, 80, TAMPO);
novo('mtig', 'objeto.bowlground', TX, TZ, 0, TAMPO); novo('msal', 'objeto.bowlsalad_ground', TX, TZ, 0, TAMPO); novo('msal9', 'objeto.bowlsalad_ground', 20.4, 17.1, 0, TAMPO);

// chão da mata: miúdos 3D do jogo em volta de cada ponto, sorteio fixo, longe dos alvos e dos pés
{ let sem = 6401; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  const LIVRE = [[20.4, 28.2], [20.4, 29], [20.8, 29], [20, 29.4], [21.9, 33.8], [21, 34], [8.5, 16.1], [8.5, 15.3], [17.8, 24.2], [17, 25], [16, 24], [19, 22], [19.3, 16.9], [18.6, 18.4], [18.5, 20], [18, 20]];
  const longe = (x, z, r) => LIVRE.every(([a, b]) => Math.hypot(a - x, b - z) > r) && !(x > 19 && x < 22 && z > 16 && z < 18);
  const MIUDO = [['objeto.grasstuft', 10], ['objeto.treebranch', 2], ['objeto.stone', 2], ['objeto.flatstone', 1], ['objeto.pinecone', 3], ['objeto.dandelion_ground', 1], ['objeto.nettles_ground', 2]].flatMap(([i, k]) => Array(k).fill(i)).filter(i => catalogo[i]);
  let n = 0; [[20.4, 28.6, 3.2, 24], [21.4, 33.6, 2.8, 18], [8.5, 15.8, 3.2, 24], [17.6, 24.2, 2.6, 14], [19.4, 17.2, 3, 16]].forEach(([cx, cz, r, k]) => {
    for (let t = 0; t < k * 8 && k > 0; t++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (!longe(x, z, .75)) continue;
      novo('chao' + n++, MIUDO[Math.floor(rnd() * MIUDO.length)], +x.toFixed(2), +z.toFixed(2), Math.round(rnd() * 360)); k--; } }); }

const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x, y, Z0 + z);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default);
await PZ.addModelos((await import('./assets/pz/itens/RecipeResource.js')).default);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
cenario(MAPA.C.G);
luz({ metade: 14, estacao: 'outono', sol: .72, solForte: true });
// ---------- vida ao fundo ----------
const ZS = await grupo(['zumbi.03', 'zumbi.traje_hunter_m', 'zumbi.traje_redneck_m', 'zumbi.traje_camper_m'], { seed: 64 });
const COELHO = bichoDoJogo('A_rabbit'), GUAX = bichoDoJogo('A_raccoon'), CORCA = bichoDoJogo('A_doe');
[COELHO, GUAX, CORCA].forEach(g => { umaLuz(g); sombras(g); });

// ---------- pontos ----------
const FRENTE = Math.PI / 4, LESTE = Math.PI / 2;
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const camera = (c, x, z, h, sy = .45) => camOn(c, x, z, h, sy);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const mostra = (uid, v) => { const o = porUid(uid); if (o) o.visible = v; };
const SOLTOS = ['mcesta', 'mc4', 'mc1', 'mm1', 'mrev0', 'mrev1', 'mtig', 'msal', 'msal9', 't1', 't4', 't5', 't7'];
const cena = (...l) => { SOLTOS.forEach(u => mostra(u, l.includes(u))); ['l45', 'l46', 'l47', 'c4'].forEach(u => mostra(u, true)); };
const C1 = P(20.4, 29, .2), C8 = P(20.8, 29, .2), C2 = P(8.5, 15.3, .2);
const E0 = encosta('s_lootlow', C1, { mao: 'R' }), E8 = encosta('s_lootlow', C8, { mao: 'R' }), E2 = encosta('s_lootlow', C2, { mao: 'R' });
const T1A = P(20.8, 33.8, TOCO), T1B = P(21.1, 33.8, TOCO), E1 = encosta('s_lootlow', P(20.98, 33.8, TOCO), { mao: 'R' });
const MESA = P(19.32, 16.9), CESTA = P(CX - .08, CZ - .04, TAMPO + .12), TRAB = P(TX, TZ, TAMPO + .05), REV = P(19.85, 16.72, TAMPO);
const COGR = 'mushroomgeneric1_hand';
// começo do clipe para a mão tocar o alvo no quadro q (contato = quadro medido do clipe)
const toca = (q, contato, vel, q0 = 0) => Math.max(0, Math.round(q - (contato - q0) / vel));
const LOW = 19, MID = 64;
const nevoa = (f, k, p) => neblina(f, k, { at: [p.x, 1, p.z], raio: 520 });
// procurar e colher (T0, T2, T8): agachado o tempo todo; em `q` a mão direita pega o cogumelo do chão
const colhe = (lf, f, E, alvo, uid, q) => { const t = toca(q, LOW, .8);
  seq(lf, f, E.p, E.ry, [[0, 'Forage', { vel: 1, q0: 100, loop: true }], [t, 'Loot:low', { vel: .8, mis: 14, alvo, mao: 'R' }]], { novo: true, semGesto: true, semGiro: true });
  if (lf >= q) mostra(uid, false); maos({}, [{ q, mao: 'R', pega: COGR }]);
  [42, 200].forEach(k => { if (k < t - 6) som('bushes1', { q: k, causa: 'S', motivo: 'a mão afasta as folhas', db: -22 }); }); };

const TOMADAS = [
  // T0 gancho: procura e colhe; a câmera desce do alto até perto; dois zumbis longe
  (lf, f, len, c) => { hora(8, 8.05); cena(); colhe(lf, f, E0, C1, 'l45', palavra(0, 'cogumelo'));
    zumbiAnda(ZS[0], P(14.5, 20.5), P(18.6, 16.6), lf, .02, 0); zumbiAnda(ZS[1], P(12, 23), P(15.2, 19.8), lf, .018, 1);
    const k = sm(lf / 110); nevoa(f, .2, E0.p); camera(c, lerp(E0.p.x - 1.2, E0.p.x, k), lerp(E0.p.z - 1.2, E0.p.z + .2, k), zoom(lf, 110, GE, ME)); },
  // T1: no toco, troca um tipo por outro
  (lf, f, len, c) => { hora(8.1, 8.15); const q1 = Math.max(22, palavra(1, 'olhar') + 8), q2 = palavra(1, 'tipos');
    cena('t5', 't7', ...(lf >= q1 ? ['t1'] : []), ...(lf < q2 ? ['t4'] : []));
    seq(lf, f, E1.p, E1.ry, [[0, 'Loot:low', { vel: 1, alvo: T1A, mao: 'R' }], [toca(q2, LOW, .8), 'Loot:low', { vel: .8, mis: 14, alvo: T1B, mao: 'R' }]], { novo: true, semGesto: true, semGiro: true });
    maos({ R: COGR }, [{ q: q1, mao: 'R', larga: COGR }, { q: q2, mao: 'R', pega: 'mushroomgeneric4_hand' }]);
    if (lf >= q1 + 8 && lf < q1 + 60) junto('s_emoteno', q1 + 8, q1 + 56, { parte: 'cabeca', vel: 1 });
    passa(COELHO, lf, 'rabbit_run', { ref: E1.p, tras: [2, 5], meia: 4, desde: 30 });
    nevoa(f, .17, E1.p); camera(c, E1.p.x - .3, E1.p.z, zoom(lf, len, FE * 1.2, FE * 1.08)); },
  // T2: outro canteiro; a corça pasta ao fundo
  (lf, f, len, c) => { hora(8.4, 8.5); cena(); colhe(lf, f, E2, C2, 'l47', palavra(2, 'sorteia'));
    poe(CORCA, P(5, 12.4), 2.2, 'doe_eat', f);
    nevoa(f, .14, E2.p); camera(c, E2.p.x, E2.p.z - .1, zoom(lf, len, ME * 1.05, ME * .92)); },
  // T3: come e passa mal
  (lf, f, len, c) => { hora(8.7, 8.9); cena(); const te = Math.max(0, palavra(3, 'comer') - 18), tm = palavra(3, 'Mal-estar') - 6, some = te + 62;
    seq(lf, f, P(17.8, 24.2), FRENTE, [[0, 'Eat', { vel: .8 }], [tm, 's_emotepainstomach', { vel: .8, mis: 14, fica: true }]], { novo: true, semGesto: true, semGiro: true });
    maos({ R: COGR }, [{ q: some, mao: 'R', larga: COGR }]);
    som('PZ_Eating', { q: some - 4, causa: 'S', motivo: 'a mordida', db: -18 });
    passa(GUAX, lf, 'raccoon_walk', { ref: { x: X0 + 17.8, z: Z0 + 24.2 }, tras: [2.4, 6], meia: 4, desde: 10 });
    nevoa(f, .1, P(17.8, 24.2)); camera(c, X0 + 17.8, Z0 + 24.2, zoom(lf, len, FE * 1.15, FE * 1.04)); },
  // T4: pega o cogumelo da mesa, olha e guarda na cesta
  (lf, f, len, c) => { hora(9, 9.1); const q1 = Math.max(34, palavra(4, 'qual')), q2 = palavra(4, 'itens') + 4;
    cena('mcesta', 'mc4', 'mrev0', ...(lf < q1 ? ['mm1'] : []), ...(lf >= q2 ? ['mc1'] : []));
    seq(lf, f, MESA, LESTE, [[0, 's_idle', { loop: true }], [toca(q1, MID, 1, 30), 'Loot', { vel: 1, q0: 30, alvo: TRAB, mao: 'L' }], [q1 + 22, 's_idle', { mis: 16, loop: true }], [toca(q2, MID, .9, 30), 'Loot', { vel: .9, q0: 30, mis: 14, alvo: CESTA, mao: 'L' }], [q2 + 24, 's_idle', { mis: 16, loop: true }]], { novo: true, semGesto: true, semGiro: true });
    maos({}, [{ q: q1, mao: 'L', pega: COGR }, { q: q2, mao: 'L', larga: COGR }]);
    passa(COELHO, lf, 'rabbit_run', { ref: MESA, tras: [2, 5], meia: 4, desde: 90 });
    nevoa(f, .08, MESA); camera(c, MESA.x + .3, MESA.z, zoom(lf, len, ME * 1.05, ME * .95)); },
  // T5: lê a revista
  (lf, f, len, c) => { hora(9.2, 9.4); cena('mcesta', 'mc4', 'mc1');
    seq(lf, f, MESA, lerp(LESTE, FRENTE, .6), [[0, 'Read:book', { vel: .7, q0: 20, loop: true }]], { novo: true, semGesto: true, semGiro: true });
    maos({ L: 'magazine' }); som('player_reading_book_page_flip_01', { q: 124, causa: 'S', motivo: 'vira a página', db: -18 });
    nevoa(f, .06, MESA); camera(c, MESA.x, MESA.z, zoom(lf, len, FE * 1.12, FE * 1.02)); },
  // T6: do alto: tira da cesta, vê e devolve
  (lf, f, len, c) => { hora(9.45, 9.5); const q1 = Math.max(34, palavra(6, 'venenoso')), q2 = palavra(6, 'guardados');
    cena('mcesta', 'mc1', 'mrev1', ...(lf < q1 || lf >= q2 ? ['mc4'] : []));
    seq(lf, f, MESA, LESTE, [[0, 'Loot', { vel: 1, q0: 30, alvo: CESTA, mao: 'L' }], [q1 + 22, 's_idle', { mis: 16, loop: true }], [toca(q2, MID, .9, 30), 'Loot', { vel: .9, q0: 30, mis: 14, alvo: CESTA, mao: 'L' }]], { novo: true, semGesto: true, semGiro: true });
    maos({}, [{ q: q1, mao: 'L', pega: 'mushroomgeneric4_hand' }, { q: q2, mao: 'L', larga: 'mushroomgeneric4_hand' }]);
    som('PZ_OpenBag', { q: 8, causa: porUid('mcesta'), motivo: 'a mão entra na cesta', db: -20 });
    nevoa(f, .05, MESA); camera(c, MESA.x + .5, MESA.z + .1, ME * 1.22, .5); },
  // T7: monta a salada na tigela e recusa
  (lf, f, len, c) => { hora(9.6, 9.7); const qm = palavra(7, 'Monte'), qs = palavra(7, 'tigela') + 6, tn = cabe(palavra(7, 'não') - 10, 's_emoteno', len, 1.1), q1 = qs - 40;
    cena('mcesta', 'mc4', 'mc1', lf >= qs ? 'msal' : 'mtig');
    seq(lf, f, MESA, LESTE, [[0, 's_idle', { loop: true }], [Math.max(4, qm - 10), 'Craft', { vel: .7, mis: 14, loop: true, alvo: TRAB, mao: 'R' }], [Math.min(qs + 16, tn - 14), 's_idle', { mis: 14, loop: true }], [tn, 's_emoteno', { vel: 1.1, mis: 14 }]], { novo: true, semGesto: true, semGiro: true });
    maos({ R: 'mushroomgeneric5_hand' }, [{ q: q1, mao: 'R', larga: 'mushroomgeneric5_hand' }]);
    som('player_cooking_add_item_in_recipe_01', { q: q1, causa: porUid('mtig'), motivo: 'o cogumelo entra na tigela', db: -18 });
    passa(COELHO, lf, 'rabbit_run', { ref: MESA, tras: [2, 5], meia: 4, desde: 60, dir: -1 });
    nevoa(f, .04, MESA); camera(c, MESA.x + .12, MESA.z, zoom(lf, len, FE * 1.18, FE * 1.04)); },
  // T8: de volta ao canteiro: cada achado treina a Coleta
  (lf, f, len, c) => { hora(9.8, 9.85); cena(); mostra('l45', false); colhe(lf, f, E8, C8, 'l46', palavra(8, 'achado'));
    passa(COELHO, lf, 'rabbit_run', { ref: E8.p, tras: [2, 5], meia: 4, desde: 110 });
    nevoa(f, .03, E8.p); camera(c, E8.p.x, E8.p.z + .1, zoom(lf, len, ME * 1.05, ME * .92)); },
  // T9: pousa a revista, pergunta e acena; a câmera sobe até o acampamento inteiro
  (lf, f, len, c) => { hora(9.95, 10); const q1 = Math.max(36, palavra(9, 'antes')), tm = cabe(palavra(9, 'Manda') - 6, 's_emotewavehi', len);
    cena('mcesta', 'mc4', 'mc1', 'msal9', ...(lf >= q1 ? ['mrev1'] : []));
    seq(lf, f, MESA, lerp(LESTE, FRENTE, sm((lf - q1 - 20) / 26)), [[0, 's_read', { vel: .6, q0: 60, loop: true }], [toca(q1, MID, 1, 30), 'Loot', { vel: 1, q0: 30, mis: 12, alvo: REV, mao: 'L' }], [q1 + 20, 's_idle', { mis: 16, loop: true }], [tm, 's_emotewavehi', { mis: 16 }]], { novo: true, semGesto: true, semGiro: true });
    maos({ L: 'magazine' }, [{ q: q1, mao: 'L', larga: 'magazine' }]);
    if (lf >= tm) aceno();
    zumbiAnda(ZS[2], P(13, 12), P(16.4, 8.6), lf, .02, 2); zumbiAnda(ZS[3], P(16, 9), P(12.5, 12.5), lf, .018, 0);
    neblina(f, 0); camera(c, MESA.x + .2, MESA.z + .1, lf < len - 80 ? zoom(lf, len, FE * 1.3, ME * .95) : lerp(zoom(len - 80, len, FE * 1.3, ME * .95), GE * .95, sm((lf - len + 80) / 66))); },
];
rodar(TOMADAS, { antes: f => { ZS.forEach(z => { z.g.visible = false; }); [COELHO, GUAX, CORCA].forEach(g => { g.visible = false; }); MAPA.atualizar?.(f); } });
window.__E64 = { P, porUid, THREE, S, scene, PZ, MAPA, E0, E1, E2, E8, MESA };
