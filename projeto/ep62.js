// EP 62 — Flexão não dá fôlego — cenas 3D. Roteiro: roteiros/ep62-exercicio-certo.md; decupagem: ep62.tomadas.json (11 tomadas).
// Lugar: a academia do Sandbox. T0–T8: ele treina no salão, com a porta dupla da entrada fechada e zumbis do lado de fora.
// T9 (dia seguinte, com Distensão): abre a porta, luta devagar e recua. T10: fecha a porta; hoje treina menos.
import { THREE, PZ, S, scene, U } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue, moscas } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, som, cenario, quem, sm, mundoDoJogo, zumbiEm, aceno, expr, PLANO } from './tomada.js';
import { horda, fundo } from './combate.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara('s_pushup_in', 's_pushup_loop', 's_pushup_loop02', 's_pushup_out', 's_squat_in', 's_squatloop', 's_squatloop02', 's_squat_out',
  's_idle', 's_walk', 's_run', 's_attackbat', 's_attackbat_2', 's_shove_bat', 's_walkbat', 's_emoteno', 's_emoteyes', 's_emotewipebrow', 's_emotewavebye',
  's_idle_dumbbellpress_rhand', 's_idle_dumbbellpress_rhand02', 's_walklightlimpl', 's_walklightlimpl_bat', 's_walkbwdaimbat', 's_walkbwdaimbatslow', 's_painleg', 's_painarm');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/academia.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item) && o.item !== 'objeto.dumbbell');
delete CENA.clima;
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
// canto de treino no salão (área livre entre o ringue e a recepção): colchonete, banco e pesos no chão
novo('e62mat', 'movel.recreational_sports_01_35', 20, 13, { d: 2 });
novo('e62banco', 'movel.recreational_sports_01_41', 17.6, 12.4, { d: 2 });
novo('e62d1', 'objeto.dumbbell', 21.6, 13.8);
novo('e62d2', 'objeto.dumbbell', 21.8, 14.3);
novo('e62d3', 'objeto.dumbbell', 18.8, 13.2);
novo('e62bb', 'objeto.barbell', 18.6, 15.2);
novo('e62taco', 'objeto.baseballbat', 21.7, 15.2);
// porta dupla do jogo no vão da entrada: segura os zumbis lá fora
CENA.paredes = CENA.paredes.concat([25, 26].map(x => ({ x, z: 18, andar: 0, lado: 'n', tex: 'tijolo', abertura: 'porta', corte: true })));
novo('e62p1', 'cenario.porta_casa_e', 25, 18);
novo('e62p2', 'cenario.porta_casa_d', 26, 18);
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z) => new THREE.Vector3(X0 + x, 0, Z0 + z);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
cenario(MAPA.C.G);
luz({ metade: 14, estacao: 'primavera', sol: .62, solForte: true });
// ---------- zumbis: lá fora (porta e estacionamento) e os corpos ----------
const GATE = await horda(['zumbi.traje_streetsports_m', 'zumbi.traje_fitnessinstructor_f', 'zumbi.traje_varsity_m', 'zumbi.traje_officeworker_m', 'zumbi.traje_generic02_f', 'zumbi.traje_boxingred_m'], { seed: 62 });
const CORPOS = await horda(['zumbi.traje_farmer_m', 'zumbi.traje_police_m', 'zumbi.traje_nurse_f'], { seed: 6 });
const rota = (ax, az, bx, bz, t0 = 0, bate = 'z_doorbang') => ({ de: P(ax, az), ate: P(bx, bz), t0, bate });
const ROTAS = [rota(25.4, 19.6, 25.5, 18.55), rota(26.6, 20, 26.5, 18.55), rota(21, 22.5, 24.2, 19.4, 60, 'z_doorclaw'), rota(30, 22, 27.6, 19.3, 120, 'z_doorclaw'),
  rota(19, 20.5, 22.5, 20, 200, 'z_idle'), rota(24, 25, 26, 21.5, 400, 'z_idle')];
const MOSCAS = moscas(30);
const LUGAR_CORPO = [[P(22.4, 21.8), .6, 'z_death'], [P(29, 20.4), 2.4, 'z_deathleft'], [P(28.4, 23.6), -1.1, 'z_death']];
LUGAR_CORPO.forEach(([p], i) => { const g = pocaSangue(p.x, p.z, 1.1); g.rotation.y = i * 1.3; umaLuz(g); g.crescer(1); });
const corpos = f => LUGAR_CORPO.forEach(([p, ry, clip], i) => { zumbiEm(CORPOS[i], p, ry, [[-90, clip]], { fundo: true }); MOSCAS(p.x, p.z, f + i * 37, 6, .6); });

// ---------- pontos ----------
const FRENTE = Math.PI / 4, SUL = 0, NORTE = Math.PI;
const MAT = P(20.5, 14), PORTA = P(25.5, 17.4);
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const camera = (c, x, z, h) => camOn(c, x, z, h, .45);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const batida = (q, db = -20) => som('thump1', { q, causa: GATE[0].g, motivo: 'mão do zumbi na porta', db });
let nG = 0; const gemer = q => som(['JL_MalePlayer_ExerciseGrunts_01', 'JL_MalePlayer_ExerciseGrunts_02'][nG++ % 2], { q, causa: 'S', motivo: 'esforço dele na repetição', db: -20 });
const esconde = (uid, v) => { const o = porUid(uid); if (o) o.visible = v; };
const passo = (p, q, lf, t0, t1) => { const k = sm((lf - t0) / Math.max(1, t1 - t0)); return new THREE.Vector3(lerp(p.x, q.x, k), 0, lerp(p.z, q.z, k)); };
const rumoDe = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const porta = k => ['e62p1', 'e62p2'].forEach((u, i) => porUid(u)?.userData.abrir?.((i ? -1 : 1) * 1.5 * k));
// itens do chão: o que está na mão some do chão
const objetos = (o = {}) => { esconde('e62taco', !o.taco); esconde('e62d1', !o.haltere); };
const base = f => { objetos(); fundo(GATE, f, ROTAS, { vel: .025 }); corpos(f); };

const TOMADAS = [
  // T0 gancho: do alto (porta fechada e zumbis no quadro) desce até a flexão; em "Não", olha a câmera
  (lf, f, len, c) => { hora(8, 8.05); base(f); const tn = palavra(0, 'Não') - 4, k = sm(lf / 80);
    seq(lf, f, MAT, SUL, [[0, 's_pushup_loop', { loop: true, vel: .9 }]], { novo: true, semGesto: true });
    if (lf >= tn) expr({ olha: 'camera', peso: .6 });
    for (let q = 6; q < len; q += 40) gemer(q); [14, 50].forEach(q => batida(q, -22));
    camera(c, lerp(MAT.x + 2.5, MAT.x, k), lerp(MAT.z + 2.5, MAT.z + .5, k), zoom(lf, 100, GE * 1.2, ME * 1.25)); },
  // T1: levanta; golpe de ensaio em "golpe", carrega em "peso", corre em "Aptidão" e volta andando em "devagar"
  (lf, f, len, c) => { hora(8.1, 8.2); base(f);
    const tg = palavra(1, 'golpe') - 6, tp = palavra(1, 'peso') - 4, ta = palavra(1, 'Aptidão') - 4, td = palavra(1, 'devagar') - 4;
    const PE = P(21.2, 14.9), A = P(19, 15.8), B = P(19.8, 14.4);
    const p = lf < tg ? MAT : lf < tp ? PE : lf < ta ? passo(PE, P(21.2, 15.6), lf, tp, ta) : lf < td ? passo(P(21.2, 15.6), A, lf, ta, td) : passo(A, B, lf, td, len);
    const ry = lf < tg ? SUL : lf < tp ? FRENTE : lf < ta ? SUL : lf < td ? rumoDe(P(21.2, 15.6), A) : rumoDe(A, B);
    seq(lf, f, p, ry, [[0, 's_pushup_out'], [tg, 's_attackbat'], [tp, 's_walkbat', { loop: true }], [ta, 's_run', { loop: true }], [td, 's_walk', { loop: true }]], { semGesto: true });
    const comTaco = lf >= tg && lf < ta; objetos({ taco: comTaco }); maos({ R: comTaco ? 'baseballbat' : null });
    if (lf === tg) som('batSwing', { q: tg + 6, causa: 'S', motivo: 'o taco corta o ar', db: -22 });
    camera(c, p.x, p.z, zoom(lf, len, AB, AB * .92)); },
  // T2: flexão, o contador (perto)
  (lf, f, len, c) => { hora(8.3, 8.4); base(f); const tf = palavra(2, 'flexão') - 4, ts = palavra(2, 'seis') - 6;
    seq(lf, f, MAT, SUL, [[0, 's_pushup_in'], [tf, 's_pushup_loop02', { loop: true }], [ts, 's_pushup_loop', { loop: true }]], { semGesto: true });
    for (let q = 10; q < len; q += 40) gemer(q); camera(c, MAT.x, MAT.z + .4, zoom(lf, len, ME * .95, FE * 1.15)); },
  // T3: agachamento (corpo inteiro)
  (lf, f, len, c) => { hora(8.55, 8.65); base(f); const ta = palavra(3, 'agachamento') - 4, tq = palavra(3, 'quatro') - 6;
    seq(lf, f, MAT, FRENTE, [[0, 's_squat_in'], [ta, 's_squatloop', { loop: true }], [tq, 's_squatloop02', { loop: true }]], { semGesto: true, novo: true });
    for (let q = 20; q < len; q += 45) gemer(q); camera(c, MAT.x, MAT.z, zoom(lf, len, ME * 1.2, ME * 1.1)); },
  // T4: de frente: onde se treina; em "escolha" começa
  (lf, f, len, c) => { hora(8.9, 9); base(f); const te = palavra(4, 'Exercitar-se') - 4, tes = palavra(4, 'escolha') - 4;
    seq(lf, f, MAT, FRENTE, [[0, 's_squat_out'], [te, 's_emoteyes'], [cabe(tes, 's_squat_in', len), 's_squat_in']], { semGesto: true });
    camera(c, MAT.x, MAT.z, zoom(lf, len, FE * 1.25, FE)); },
  // T5: pega o Haltere ao lado e faz o desenvolvimento
  (lf, f, len, c) => { hora(9.15, 9.25); base(f); const ta = palavra(5, 'achar') - 4, th = palavra(5, 'Haltere') - 2, tc = palavra(5, 'cansa') - 6, H = P(21.4, 14.1);
    const p = lf < ta ? MAT : passo(MAT, H, lf, ta, th), ry = lf < ta ? FRENTE : lf < th ? rumoDe(MAT, H) : FRENTE;
    seq(lf, f, p, ry, [[0, 's_idle'], [ta, 's_walk', { loop: true }], [th, 's_idle_dumbbellpress_rhand', { loop: true }], [tc, 's_idle_dumbbellpress_rhand02', { loop: true }]], { semGesto: true });
    const tem = lf >= th; objetos({ haltere: tem }); maos({ R: tem ? 'dumbbell' : null }); camera(c, p.x, p.z, zoom(lf, len, ME * 1.3, ME * 1.05)); },
  // T6 virada: do alto, os Halteres parados ao lado e a porta embaixo
  (lf, f, len, c) => { hora(9.5, 9.6); base(f); const tf = palavra(6, 'flexão') - 6, th = palavra(6, 'Haltere') - 4;
    seq(lf, f, MAT, SUL, [[0, 's_pushup_in'], [tf, 's_pushup_loop', { loop: true }], [th, 's_pushup_loop02', { loop: true }]], { novo: true, semGesto: true });
    for (let q = 8; q < len; q += 40) gemer(q); batida(20); camera(c, MAT.x + 1.2, MAT.z + 1.2, zoom(lf, len, AB * 1.35, AB * 1.15)); },
  // T7: fim do treino, pega a toalha e enxuga a testa
  (lf, f, len, c) => { hora(9.7, 9.75); base(f); const tw = palavra(7, 'Distensão') - 4, td = palavra(7, 'doze') - 4, T = P(19.7, 13.1);
    const t1 = Math.max(20, tw - 30), p = lf < t1 ? MAT : passo(MAT, T, lf, t1, tw);
    seq(lf, f, p, lf < t1 ? SUL : lf < tw ? rumoDe(MAT, T) : FRENTE, [[0, 's_pushup_out'], [t1, 's_walk', { loop: true }], [tw, 's_emotewipebrow', { fica: true }], [td, 's_idle']], { semGesto: true });
    camera(c, p.x, p.z, zoom(lf, len, ME, FE * 1.1)); },
  // T8: dia seguinte, a dor nas pernas e nos braços
  (lf, f, len, c) => { hora(9.8, 9.84); base(f); const tp = palavra(8, 'pernas') - 6, tb = palavra(8, 'braços') - 6, A = P(19.4, 12.6), B = P(21.4, 14.4);
    const p = passo(A, B, lf, 0, tp);
    seq(lf, f, p, lf < tp ? rumoDe(A, B) : FRENTE, [[0, 's_walklightlimpl', { loop: true }], [tp, 's_painleg'], [tb, 's_painarm']], { novo: true, semGesto: true });
    camera(c, B.x, B.z, zoom(lf, len, AB * .85, ME * 1.05)); },
  // T9: abre a porta e sai; golpeia devagar, empurra e recua (nunca parado ao lado)
  (lf, f, len, c) => { hora(9.88, 9.95); objetos({ taco: true }); corpos(f);
    const tt = 24, tbr = palavra(9, 'braço') - 8, tl = palavra(9, 'luta') - 4, tv = palavra(9, 'Vai') - 6;
    porta(sm((lf - 4) / 18));
    const R0 = P(25.5, 20.2), R1 = P(25.5, 18.9), p = lf < tt ? PORTA : lf < tv + 20 ? passo(PORTA, R0, lf, tt, tbr) : passo(R0, R1, lf, tv + 20, len);
    seq(lf, f, p, SUL, [[0, 's_walklightlimpl_bat', { loop: true }], [tbr, 's_attackbat', { vel: .7 }], [tl, 's_attackbat_2', { vel: .7 }], [tv, 's_shove_bat'], [tv + 30, 's_walkbwdaimbatslow', { loop: true }]], { novo: true, semGesto: true });
    maos({ R: 'baseballbat' });
    const g1 = tbr + 12, g2 = tl + 12, gv = tv + 10, de = [P(25.6, 23.6), P(28, 22.6), P(23.2, 23.8), P(27, 25), P(21.8, 22), P(24.5, 26)];
    zumbiEm(GATE[0], passo(de[0], P(25.5, 21.4), lf, 0, g1), NORTE, [[g1, 'z_hit'], [g2, 'z_death']]);
    zumbiEm(GATE[1], passo(de[1], P(26.5, 21), lf, 0, gv), rumoDe(de[1], P(26.5, 21)), [[gv, 'z_shovefall']]);
    for (let i = 2; i < 6; i++) { const q = passo(de[i], P([22.8, 27.8, 22, 25][i - 2], [23.2, 23.6, 22.8, 25][i - 2]), lf, 0, len); zumbiEm(GATE[i], q, rumoDe(q, p), [], { fundo: true }); }
    [g1, g2].forEach(q => som('bathit', { q, causa: GATE[0].g, motivo: 'taco no zumbi', db: -15 }));
    camera(c, p.x, p.z + .6, zoom(lf, len, AB * .95, AB * .85)); },
  // T10: volta para dentro, a porta fecha e os zumbis ficam lá fora; acena com a mão livre
  (lf, f, len, c) => { hora(10, 10.1); objetos({ taco: true }); corpos(f);
    const tg = palavra(10, 'agachamento') - 4, tm = palavra(10, 'Manda') - 6, R0 = P(25.5, 18.9), R1 = P(24.4, 16);
    const p = lf < tg ? passo(R0, R1, lf, 0, tg) : R1;
    seq(lf, f, p, lf < tg ? SUL : FRENTE, [[0, 's_walkbwdaimbat', { loop: true }], [tg, 's_idle'], [cabe(tm, 's_emotewavebye', len), 's_emotewavebye']], { semGesto: true });
    porta(1 - sm((lf - tg + 20) / 16));
    maos({ R: 'baseballbat' }); if (lf >= tm) aceno();
    som('thump1', { q: tg + 10, causa: GATE[2].g, motivo: 'a porta fecha', db: -18 });
    [[25.4, 18.6], [26.4, 18.6]].forEach(([x, z], i) => zumbiEm(GATE[2 + i], passo(P(x, z + 2.4), P(x, z), lf, 0, tg + 20), NORTE, [[tg + 24, 'z_doorbang']], { fundo: true }));
    [4, 5].forEach(i => zumbiEm(GATE[i], passo(P(20 + i, 23), P(21 + i, 20.5), lf, 0, len), NORTE, [], { fundo: true }));
    camera(c, p.x, p.z + .6, lf < len - 70 ? zoom(lf, len, ME * 1.2, AB) : lerp(AB, AB * 1.7, sm((lf - len + 70) / 55))); },
];
rodar(TOMADAS, { antes: f => { nG = 0; MOSCAS.zera(); porta(0); GATE.concat(CORPOS).forEach(z => { z.g.visible = false; }); MAPA.atualizar?.(f); } });
window.__E62 = { P, porUid, THREE, S, GATE, scene, PZ, MAPA };
