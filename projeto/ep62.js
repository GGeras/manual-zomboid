// EP 62 — Flexão não dá fôlego — cenas 3D. Roteiro: roteiros/ep62-exercicio-certo.md; decupagem: ep62.tomadas.json (11 tomadas).
// Lugar: a academia do Sandbox (assets/sandbox/academia.cena.json), no vão da entrada: ele treina dentro com o portão de cerca segurando a
// horda (T0–T8); na T9 o portão cede e ele luta recuando; na T10 derruba o que vinha na frente e se afasta acenando.
import { THREE, PZ, S, scene, U } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue, moscas } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, som, cenario, quem, sm, mundoDoJogo, zumbiEm, guardaRoupa, roupa, aceno, expr, PLANO } from './tomada.js';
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
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item));
delete CENA.clima;
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
novo('e62mat', 'movel.recreational_sports_01_35', 25, 15);
novo('e62g1', 'movel.fixtures_doors_fences_01_128', 25, 18);
novo('e62g2', 'movel.fixtures_doors_fences_01_128', 26, 18);
novo('e62d1', 'objeto.dumbbell', 24, 14);
novo('e62d2', 'objeto.dumbbell', 26, 15);
novo('e62bb', 'objeto.barbell', 23.7, 15.3);
novo('e62bola', 'objeto.soccerball', 23.8, 13.7);
novo('e62taco', 'objeto.baseballbat', 24.2, 15);
novo('e62toalha', 'objeto.bathtowel_hand', 24.4, 13.6);
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z) => new THREE.Vector3(X0 + x, 0, Z0 + z);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
cenario(MAPA.C.G);
luz({ metade: 14, estacao: 'primavera', sol: .62, solForte: true });

// ---------- roupa de treino (P20): short e camiseta esportiva do jogo ----------
await PZ.addModelos((await import('./assets/pz/itens/Roupa.js')).default);
guardaRoupa({ treino: { casaco: false, corpo: [['clothingjeanstint', '#22252e'], ['tshirt_white', '#b9c2c9'], 'trainers_white'] } });

// ---------- zumbis: os do portão (luta depois) e os corpos de fora ----------
const GATE = await horda(['zumbi.traje_streetsports_m', 'zumbi.traje_fitnessinstructor_f', 'zumbi.traje_varsity_m', 'zumbi.traje_officeworker_m', 'zumbi.traje_generic02_f', 'zumbi.traje_boxingred_m'], { seed: 62 });
const CORPOS = await horda(['zumbi.traje_farmer_m', 'zumbi.traje_police_m', 'zumbi.traje_nurse_f'], { seed: 6 });
// rotas até a grade (vêm de longe no começo e passam a bater)
const rota = (ax, az, bx, bz, t0 = 0, bate = 'z_doorbang') => ({ de: P(ax, az), ate: P(bx, bz), t0, bate });
const ROTAS = [rota(25.2, 19.4, 25.3, 18.6), rota(26.2, 19.6, 26.3, 18.6, 0, 'z_doorbang'), rota(24.3, 22.5, 24.4, 18.7, 60), rota(27.2, 22, 27, 18.7, 120),
  rota(23.4, 21, 23.6, 18.8, 200), rota(25.8, 21.5, 25.8, 19.3, 400)];
const MOSCAS = moscas(30);
const LUGAR_CORPO = [[P(23.3, 19.6), .6, 'z_death'], [P(27.7, 19.4), 2.4, 'z_deathleft'], [P(28.4, 21.6), -1.1, 'z_death']];
const POCAS = LUGAR_CORPO.map(([p], i) => { const g = pocaSangue(p.x, p.z, 1.1); g.rotation.y = i * 1.3; umaLuz(g); g.crescer(1); return g; });
const corpos = f => LUGAR_CORPO.forEach(([p, ry, clip], i) => { zumbiEm(CORPOS[i], p, ry, [[-90, clip]], { fundo: true }); MOSCAS(p.x, p.z, f + i * 37, 6, .6); });

// ---------- pontos ----------
const PERFIL = 3 * Math.PI / 4, FRENTE = Math.PI / 4, SUL = 0, NORTE = Math.PI;
const MAT = P(25.5, 15.3), FUNDO_SALA = P(24.8, 13.8), PERTO_TACO = P(24.8, 15.2);
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const camera = (c, x, z, h) => camOn(c, x, z, h, .45);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const somGrade = q => som('metal_hit', { q, causa: GATE[0].g, motivo: 'mão do zumbi no portão', db: -22 });
const gemer = q => som('exercisegrunts', { q, causa: 'S', motivo: 'esforço dele na repetição', db: -20 });
const esconde = (uid, v) => { const o = porUid(uid); if (o) o.visible = v; };
const passo = (p, q, lf, t0, t1) => { const k = sm((lf - t0) / Math.max(1, t1 - t0)); return new THREE.Vector3(lerp(p.x, q.x, k), 0, lerp(p.z, q.z, k)); };
const rumoDe = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// gate zombies (T0–T8): batem na grade ou chegam andando, tempo absoluto do vídeo
const portao = f => { fundo(GATE, f, ROTAS, { vel: .025 }); corpos(f); };
const base = (lf, f, n = 36) => { roupa('treino'); esconde('e62taco', true); esconde('e62toalha', true); esconde('e62d1', true); portao(f); for (let q = 12; q < 400; q += n) somGrade(q); };

// ---------- T9/T10: o portão cede ----------
const abre = k => ['e62g1', 'e62g2'].forEach((u, i) => { const o = porUid(u); if (!o) return; o.userData.y0 ??= o.rotation.y; o.rotation.y = o.userData.y0 + (i ? -1 : 1) * 1.35 * k; });

const TOMADAS = [
  // T0 gancho: do alto, flexão sem pausa, a grade batendo; em "Não", a cabeça nega
  (lf, f, len, c) => { hora(8, 8.05); base(lf, f); const tn = palavra(0, 'Não') - 4;
    seq(lf, f, MAT, PERFIL, [[0, 's_pushup_loop', { loop: true, vel: .9 }]], { novo: true, semGesto: true });
    if (lf >= tn) expr({ olha: 'camera', peso: .6 });
    for (let q = 6; q < len; q += 40) gemer(q); camera(c, MAT.x, MAT.z + .6, zoom(lf, 90, GE * 1.15, AB * .9)); },
  // T1: levanta, golpe de ensaio em "golpe", carrega em "peso", corre em "Aptidão" e volta em "devagar"
  (lf, f, len, c) => { hora(8.1, 8.2); base(lf, f);
    const tg = palavra(1, 'golpe') - 6, tp = palavra(1, 'peso') - 4, ta = palavra(1, 'Aptidão') - 4, td = palavra(1, 'devagar') - 4, pe = PERTO_TACO;
    const p = lf < ta ? (lf < tg ? MAT : pe) : lf < td ? passo(pe, FUNDO_SALA, lf, ta, td) : passo(FUNDO_SALA, MAT, lf, td, len);
    const ry = lf < ta ? (lf < tg ? PERFIL : FRENTE) : lf < td ? rumoDe(pe, FUNDO_SALA) : rumoDe(FUNDO_SALA, MAT);
    seq(lf, f, p, ry, [[0, 's_pushup_out'], [tg, 's_attackbat'], [tp, 's_walkbat', { loop: true }], [ta, 's_run', { loop: true }], [td, 's_walk', { loop: true }]], { semGesto: true });
    const comTaco = lf >= tg && lf < ta; esconde('e62taco', !comTaco); maos({ R: comTaco ? 'baseballbat' : null });
    if (lf === tg) som('batSwing', { q: tg + 6, causa: 'S', motivo: 'o taco corta o ar', db: -22 });
    camera(c, p.x, p.z, zoom(lf, len, AB, AB * .95)); },
  // T2: flexão, o contador
  (lf, f, len, c) => { hora(8.3, 8.4); base(lf, f); const tf = palavra(2, 'flexão') - 4, ts = palavra(2, 'seis') - 6;
    seq(lf, f, MAT, PERFIL, [[0, 's_pushup_in'], [tf, 's_pushup_loop02', { loop: true }], [ts, 's_pushup_loop', { loop: true }]], { semGesto: true });
    for (let q = 10; q < len; q += 40) gemer(q); camera(c, MAT.x, MAT.z + .2, zoom(lf, len, ME, ME * .9)); },
  // T3: agachamento
  (lf, f, len, c) => { hora(8.55, 8.65); base(lf, f); const ta = palavra(3, 'agachamento') - 4, tq = palavra(3, 'quatro') - 6;
    seq(lf, f, MAT, PERFIL, [[0, 's_squat_in'], [ta, 's_squatloop', { loop: true }], [tq, 's_squatloop02', { loop: true }]], { semGesto: true, novo: true });
    for (let q = 20; q < len; q += 45) gemer(q); camera(c, MAT.x, MAT.z, zoom(lf, len, ME * 1.1, ME * 1.02)); },
  // T4: de frente, perto: onde se treina; em "escolha" começa
  (lf, f, len, c) => { hora(8.9, 9); base(lf, f); const te = palavra(4, 'Exercitar-se') - 4, tes = palavra(4, 'escolha') - 4;
    seq(lf, f, MAT, FRENTE, [[0, 's_squat_out'], [te, 's_emoteyes'], [cabe(tes, 's_squat_in', len), 's_squat_in']], { novo: true, semGesto: true });
    camera(c, MAT.x, MAT.z, zoom(lf, len, ME, FE * 1.1)); },
  // T5: o Haltere
  (lf, f, len, c) => { hora(9.15, 9.25); base(lf, f); const ta = palavra(5, 'achar') - 4, th = palavra(5, 'Haltere') - 2, tc = palavra(5, 'cansa') - 6, H = P(24.8, 14.5);
    const p = lf < ta ? MAT : passo(MAT, H, lf, ta, th), ry = lf < ta ? PERFIL : lf < th ? rumoDe(MAT, H) : PERFIL;
    seq(lf, f, p, ry, [[0, 's_squat_out'], [ta, 's_walk', { loop: true }], [th, 's_idle_dumbbellpress_rhand', { loop: true }], [tc, 's_idle_dumbbellpress_rhand02', { loop: true }]], { novo: true, semGesto: true });
    const tem = lf >= th; esconde('e62d1', !tem); maos({ R: tem ? 'dumbbell' : null }); camera(c, p.x, p.z, zoom(lf, len, ME * 1.1, ME)); },
  // T6 virada: do alto, os Halteres no chão ao lado
  (lf, f, len, c) => { hora(9.5, 9.6); base(lf, f); const tf = palavra(6, 'flexão') - 6, th = palavra(6, 'Haltere') - 4;
    seq(lf, f, MAT, PERFIL, [[0, 's_pushup_in'], [tf, 's_pushup_loop', { loop: true }], [th, 's_pushup_loop02', { loop: true }]], { novo: true, semGesto: true });
    for (let q = 8; q < len; q += 40) gemer(q); camera(c, MAT.x, MAT.z, zoom(lf, len, AB, AB * .92)); },
  // T7: fim do treino, enxuga a testa; volta em "doze"
  (lf, f, len, c) => { hora(9.7, 9.75); base(lf, f); const tw = palavra(7, 'Distensão') - 4, td = palavra(7, 'doze') - 4, T = P(24.9, 13.9);
    const t1 = Math.max(20, tw - 24), p = lf < t1 ? MAT : lf < td ? passo(MAT, T, lf, t1, tw) : passo(T, MAT, lf, td, len);
    const ry = lf < tw ? (lf < t1 ? PERFIL : rumoDe(MAT, T)) : lf < td ? FRENTE : rumoDe(T, MAT);
    seq(lf, f, p, ry, [[0, 's_pushup_out'], [t1, 's_walk', { loop: true }], [tw, 's_emotewipebrow', { fica: true }], [td, 's_walk', { loop: true }]], { novo: true, semGesto: true });
    const tem = lf >= tw && lf < td; esconde('e62toalha', !(lf >= tw)); maos({ R: tem ? 'bathtowel_hand' : null });
    camera(c, p.x, p.z, zoom(lf, len, ME, FE * 1.15)); },
  // T8: no dia seguinte, mancando
  (lf, f, len, c) => { hora(9.8, 9.84); base(lf, f); const tp = palavra(8, 'pernas') - 6, tb = palavra(8, 'braços') - 6, A = P(25.6, 14), B = P(25.2, 15.6);
    const p = passo(A, B, lf, 0, tp), q = lf < tb + 36 ? p : passo(B, PERTO_TACO, lf, tb + 36, len);
    seq(lf, f, q, lf < tp ? rumoDe(A, B) : FRENTE, [[0, 's_walklightlimpl', { loop: true }], [tp, 's_painleg'], [tb, 's_painarm'], [tb + 40, 's_walklightlimpl', { loop: true }]], { novo: true, semGesto: true });
    camera(c, q.x, q.z + .2, zoom(lf, len, AB * .9, ME * 1.1)); },
  // T9: o portão cede; pega o taco e recua lutando
  (lf, f, len, c) => { hora(9.88, 9.95); roupa('treino'); corpos(f); esconde('e62toalha', true); esconde('e62d1', true);
    const tt = 14, td = palavra(9, 'devagar') - 6, tbr = palavra(9, 'braço') - 8, tl = palavra(9, 'luta') - 4, tv = palavra(9, 'Vai') - 6, tm = palavra(9, 'menos') - 4;
    abre(sm((lf - 6) / 20));
    const Z0_ = [P(25.3, 18.6), P(26.3, 18.8), P(25.6, 19.7), P(24.8, 19.8), P(26.8, 20), P(23.8, 20.2)], R0 = P(25.4, 15.6), R1 = P(25.4, 14.6);
    const p = lf < tt ? PERTO_TACO : lf < td ? passo(PERTO_TACO, R0, lf, tt, td) : lf < tv + 20 ? R0 : passo(R0, R1, lf, tv + 20, len);
    seq(lf, f, p, SUL, [[0, 's_walklightlimpl', { loop: true }], [tt, 's_walklightlimpl_bat', { loop: true }], [tbr, 's_attackbat'], [tl, 's_attackbat_2'], [tv, 's_shove_bat'], [tv + 30, 's_walkbwdaimbatslow', { loop: true }]], { novo: true, semGesto: true });
    const tem = lf >= tt; esconde('e62taco', !tem); maos({ R: tem ? 'baseballbat' : null });
    const g1 = tbr + 8, g2 = tl + 8, gv = tv + 10;
    const em = (i, alvo, ate, golpes = []) => { const q = passo(Z0_[i], alvo, lf, 8, ate); zumbiEm(GATE[i], q, NORTE, golpes); };
    em(0, P(25.4, 16.6), g1, [[g1, 'z_hit'], [g2, 'z_death']]);
    em(1, P(26.1, 16.4), gv, [[gv, 'z_shovefall']]);
    for (let i = 2; i < 6; i++) em(i, P([25.7, 24.8, 26.6, 24.2][i - 2], [17.4, 17.9, 18.2, 18.4][i - 2]), len);
    [g1, g2].forEach(q => som('bathit', { q, causa: GATE[0].g, motivo: 'taco no zumbi', db: -15 })); som('metal_hit', { q: 8, causa: porUid('e62g1'), motivo: 'o portão cede', db: -16 });
    camera(c, p.x, p.z + .9, zoom(lf, len, AB * .95, AB)); },
  // T10: derruba o terceiro, afasta e acena com a mão livre; a câmera sobe
  (lf, f, len, c) => { hora(10, 10.1); roupa('treino'); corpos(f); esconde('e62toalha', true); esconde('e62d1', true); esconde('e62taco', false); abre(1);
    const ta = 10, tg = palavra(10, 'agachamento') - 4, tq = palavra(10, 'Qual') - 4, tm = palavra(10, 'Manda') - 6, R0 = P(25.4, 14.6), R1 = P(25.4, 13.4);
    const p = lf < tg ? R0 : passo(R0, R1, lf, tg, tm);
    seq(lf, f, p, lf < tm ? SUL : FRENTE, [[0, 's_attackbat'], [tg, 's_walkbwdaimbat', { loop: true }], [tq, 's_walkbwdaimbatslow', { loop: true }], [cabe(tm, 's_emotewavebye', len), 's_emotewavebye']], { novo: true, semGesto: true });
    maos({ R: 'baseballbat' }); if (lf >= tm) aceno();
    zumbiEm(GATE[0], P(25.4, 16.6), NORTE, [[-90, 'z_death']], { fundo: true }); zumbiEm(GATE[1], P(26.1, 16.4), NORTE, [[-90, 'z_shovefall']], { fundo: true });
    zumbiEm(GATE[2], P(25.6, 15.8), NORTE, [[ta + 8, 'z_death']]);
    [3, 4, 5].forEach((i, k) => zumbiEm(GATE[i], passo(P([24.8, 26.6, 24.4][k], 17.6 + k * .3), P([25, 26.2, 24.6][k], 16.4 + k * .3), lf, 0, len), NORTE, []));
    som('bathit', { q: ta + 8, causa: GATE[2].g, motivo: 'taco no zumbi', db: -15 });
    camera(c, p.x, p.z + .8, lf < len - 70 ? zoom(lf, len, AB, AB * 1.05) : lerp(AB * 1.05, AB * 1.7, sm((lf - len + 70) / 55))); },
];
rodar(TOMADAS, { antes: f => { MOSCAS.zera(); abre(0); GATE.concat(CORPOS).forEach(z => { z.g.visible = false; }); MAPA.atualizar?.(f); } });
window.__E62 = { P, porUid, S, GATE, scene, THREE, PZ, MAPA };
