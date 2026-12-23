// EP 62 — Flexão não dá fôlego — cenas 3D. Roteiro: roteiros/ep62-exercicio-certo.md; decupagem: ep62.tomadas.json (11 tomadas).
// Lugar: a academia do Sandbox. T0–T8: ele treina no salão, com a porta dupla da entrada fechada e zumbis do lado de fora.
// T9 (dia seguinte, com Distensão): abre a porta, luta devagar e recua. T10: fecha a porta; hoje treina menos.
import { THREE, PZ, S, scene, U } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue, moscas } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, som, cenario, quem, sm, mundoDoJogo, zumbiEm, zumbiAnda, aceno, expr, PLANO, CLIPES_HORDA } from './tomada.js';
import { horda as grupo, fundo } from './combate.js';
import { horda } from './tomada.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara(CLIPES_HORDA, 's_emotetiredstretch2h', 's_pushup_in', 's_pushup_loop', 's_pushup_loop02', 's_pushup_out', 's_squat_in', 's_squatloop', 's_squatloop02', 's_squat_out',
  's_idle', 's_walk', 's_run', 's_attackbat', 's_attackbat02_hit', 's_shove_bat', 's_walkbat', 's_emoteno', 's_emoteyes', 's_emotewipebrow', 's_emotewavebye',
  's_idle_dumbbellpress_rhand', 's_idle_dumbbellpress_rhand02', 's_walklightlimpl', 's_walklightlimpl_bat', 's_walkbwdaimbat', 's_walkbwdaimbatslow', 's_painleg', 's_painarm', 's_lootlow', 's_emotepainleftarm');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/academia.cena.json');
delete CENA.clima;
// um piso só na sala
CENA.pisos.forEach(p => { if (p.x >= 17 && p.x < 30 && p.z >= 10 && p.z < 18) p.tex = 'concreto_escuro'; });
// sala de musculação fechada (ladrilhos x 17–29, z 10–17): o que havia no meio do salão sai; o maquinário da ala de pesos do mapa vem para cá
const gente = o => /^(personagem|zumbi)\./.test(o.item);
const ALA = CENA.objetos.filter(o => !gente(o) && o.x >= 9 && o.x <= 21.5 && o.z >= 2.9 && o.z <= 6.2);
CENA.objetos = CENA.objetos.filter(o => !gente(o) && !(o.x > 8.5 && o.x < 29.9 && o.z > 2.5 && o.z < 18));
ALA.forEach((o, i) => CENA.objetos.push({ ...o, uid: 'e62a' + i, x: o.x + 8, z: o.z + (o.z < 3.5 ? 7 : 6) }));
CENA.objetos = CENA.objetos.filter(o => !(o.item === 'objeto.poste_rua' && o.x === 28));
// armários do outro lado do prédio ficaram sem parede; dos halteres da ala, só 5 e nenhum dentro de mesa
CENA.objetos = CENA.objetos.filter(o => !(o.item === 'movel.furniture_storage_02_0' && o.x < 8));
const MESAS = CENA.objetos.filter(o => /tables_low/.test(o.item)); let nH = 0;
CENA.objetos = CENA.objetos.filter(o => o.item !== 'objeto.dumbbell' || (!MESAS.some(m => Math.abs(m.x - o.x) < .8 && Math.abs(m.z - o.z) < .8) && ++nH <= 5));
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
[[23, 13], [21, 14], [19, 14]].forEach(([x, z], i) => novo('e62mat' + i, 'movel.recreational_sports_01_35', x, z, { d: 2 }));
[12, 13, 14].forEach(z => novo('e62arm' + z, 'movel.furniture_storage_02_0', 17, z, { rot: 3 }));
[13, 15].forEach(z => novo('e62maq' + z, 'movel.recreational_sports_01_39', 28.4, z, { rot: 3 }));
novo('e62planta', 'movel.vegetation_indoor_01_9', 29, 10);
novo('e62balde', 'objeto.bucket_ground', 18.2, 16.3);
novo('e62bolsa', 'objeto.duffelbag_ground', 19.6, 11.4);
novo('e62cantil', 'objeto.canteenclay_ground', 24.7, 13.1);
novo('e62bola', 'objeto.soccerball', 27.4, 15.8);
novo('e62d1', 'objeto.dumbbell', 24.75, 14.05);
novo('e62d2', 'objeto.dumbbell', 24.9, 14.5);
novo('e62bb', 'objeto.barbell', 19.4, 16.4);
novo('e62taco', 'objeto.baseballbat', 22.55, 15.3);
novo('e62taco2', 'objeto.baseballbat', 26.05, 16.25);
// paredes: inteiras ao fundo (norte e oeste, com janelas), paredes altas também na frente: o treino fica a 4 m ou mais da parede sul, para a câmera ver por cima
const parede = (x, z, lado, o = {}) => ({ x, z, andar: 0, lado, tex: 'tijolo', ...o });
CENA.paredes = CENA.paredes.filter(p => !(p.z === 18 && p.lado === 'n' && p.x >= 17) && !(p.x === 30 && p.lado === 'o'));
for (let x = 17; x < 30; x++) {
  CENA.paredes.push(parede(x, 10, 'n', [19, 22, 25, 28].includes(x) ? { abertura: 'janela' } : {}));
  CENA.paredes.push(parede(x, 18, 'n', x === 25 || x === 26 ? { abertura: 'porta' } : [19, 22].includes(x) ? { abertura: 'janela' } : {}));
}
for (let z = 10; z < 18; z++) { CENA.paredes.push(parede(17, z, 'o', z === 11 || z === 15 ? { abertura: 'janela' } : {})); CENA.paredes.push(parede(30, z, 'o')); }
novo('e62p1', 'cenario.porta_casa_e', 25, 17.5);
novo('e62p2', 'cenario.porta_casa_d', 26, 17.5);
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z) => new THREE.Vector3(X0 + x, 0, Z0 + z);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
cenario(MAPA.C.G);
luz({ metade: 14, estacao: 'primavera', sol: .72, solForte: true });
// ---------- zumbis: lá fora (porta e estacionamento) e os corpos ----------
const GATE = await grupo(['zumbi.traje_streetsports_m', 'zumbi.traje_fitnessinstructor_f', 'zumbi.traje_varsity_m', 'zumbi.traje_officeworker_m', 'zumbi.traje_generic02_f', 'zumbi.traje_boxingred_m'], { seed: 62 });
const CORPOS = await grupo(['zumbi.traje_farmer_m', 'zumbi.traje_police_m', 'zumbi.traje_nurse_f'], { seed: 6 });
const rota = (ax, az, bx, bz, t0 = 0, bate = 'z_doorbang') => ({ de: P(ax, az), ate: P(bx, bz), t0, bate });
const ROTAS = [rota(25.4, 19.8, 25.5, 18.6), rota(26.7, 20.3, 26.5, 18.6), rota(21, 22.5, 23.2, 18.8, 60, 'z_doorclaw'), rota(30, 22, 28.4, 18.8, 120, 'z_doorclaw'),
  rota(19, 20.5, 21.5, 19.6, 200, 'z_idle'), rota(24, 25, 25, 21.8, 400, 'z_idle')];
const MOSCAS = moscas(30);
const LUGAR_CORPO = [[P(22.4, 21.8), .6, 'z_death'], [P(29, 20.4), 2.4, 'z_deathleft'], [P(28.4, 23.6), -1.1, 'z_death']];
LUGAR_CORPO.forEach(([p], i) => { const g = pocaSangue(p.x, p.z, 1.1); g.rotation.y = i * 1.3; umaLuz(g); g.crescer(1); });
const corpos = f => LUGAR_CORPO.forEach(([p, ry, clip], i) => { zumbiEm(CORPOS[i], p, ry, [[-90, clip]], { fundo: true }); MOSCAS(p.x, p.z, f + i * 37, 6, .6); });

// ---------- pontos ----------
const FRENTE = Math.PI / 4, SUL = 0, NORTE = Math.PI;
const MAT = P(23.5, 14), H = P(24.3, 14), D = P(25.6, 14.8), VAO = P(26, 17.5), FORA = P(26, 19.4);
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const camera = (c, x, z, h) => camOn(c, x, z, h, .45);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const batida = (q, db = -20, n = 1) => som(['thump1', 'thump2', 'thumpa1'][n % 3], { q, causa: GATE[0].g, motivo: 'mão do zumbi na porta', db });
let nG = 0; const gemer = q => som(['JL_MalePlayer_ExerciseGrunts_01', 'JL_MalePlayer_ExerciseGrunts_02'][nG++ % 2], { q, causa: 'S', motivo: 'esforço dele na repetição', db: -20 });
const esconde = (uid, v) => { const o = porUid(uid); if (o) o.visible = v; };
const rumoDe = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const porta = k => ['e62p1', 'e62p2'].forEach((u, i) => porUid(u)?.userData.abrir?.((i ? 1 : -1) * 1.5 * k));
const pos = (a, b, k) => new THREE.Vector3(lerp(a.x, b.x, k), 0, lerp(a.z, b.z, k));
// trilho contínuo: chaves [quadro, ponto, rumo?]; sem rumo, olha para onde anda; o giro é limitado (nunca vira de um quadro para o outro)
const trilho = (lf, K) => {
  const em = t => { let i = 0; while (i + 1 < K.length && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1] || a;
    const p = pos(a[1], b[1], clamp((t - a[0]) / Math.max(1, b[0] - a[0])));
    const anda = a[1].distanceTo(b[1]) > .05; return { p, ry: b[2] ?? (anda ? rumoDe(a[1], b[1]) : a[2] ?? null) }; };
  let r = em(0).ry ?? K.find(k => k[2] != null)?.[2] ?? SUL;
  for (let t = 1; t <= lf; t++) { const d = em(t).ry; if (d != null) r += clamp((Math.atan2(Math.sin(d - r), Math.cos(d - r)) + .2) / .4) * .4 - .2; }
  return { p: em(lf).p, ry: r };
};
// itens do chão: o que está na mão some do chão
const objetos = (o = {}) => { esconde('e62taco', !o.taco); esconde('e62d1', !o.haltere); esconde('e62taco2', !o.taco2); };
const base = f => { objetos(); fundo(GATE, f, ROTAS, { vel: .025 }); corpos(f); };
// zumbis do dia seguinte (T8–T10), sem salto entre as tomadas: onde esperam, onde param na luta e onde ficam depois
const DE = [P(25.8, 22.4), P(28.4, 22), P(23, 23.2), P(27.4, 24.6), P(21.6, 21.6), P(24.4, 26)];
const PARA = [P(26, 20.55), P(27.1, 20.1), P(24, 21), P(28, 22.6), P(22.4, 20.4), P(25, 24.4)];

const andando = (i, a, b, lf, dur) => { const D = a.distanceTo(b); if (lf < dur && D > .15) zumbiAnda(GATE[i], a, b, lf, D / dur, i); else zumbiEm(GATE[i], b, rumoDe(a, b), [], { fundo: true }); };

// a luta da T9 (horda do kit): chega mancando até a porta e golpeia na palavra, recuando
const L9 = horda({ tomadas: [9], p0: P(25.8, 17.3), rumo: SUL, pista: SUL, vr: .012, leque: .02, zumbis: () => GATE.slice(0, 5),
  chega: ({ q }) => ({ clip: 's_walklightlimpl_bat', ate: q(9, 'braço') - 12, v: .038 }),
  golpes: ({ q, fim }) => [[q(9, 'braço') + 6, 'bate'], [q(9, 'luta') + 14, 'empurra'], [q(9, 'luta') + 52, 'chao'], [q(9, 'treine') - 4, 'volta'], [fim + 40, 'mata'], [fim + 100, 'mata'], [fim + 160, 'mata']],
  sons: (g, l, z) => { som('batSwing', { q: Math.max(0, l - 4), causa: 'S', motivo: 'o taco corta o ar', db: -22 }); som(g.tipo === 'empurra' ? 'zombieImpact' : 'bathit', { q: l, causa: g.tipo === 'chao' ? 'S' : z.g, motivo: 'o golpe acerta o zumbi', db: -16 }); } });
const LEN9 = () => L9.plano().FIM, fim9 = () => { const q = L9.plano().em(LEN9()); return new THREE.Vector3(q.x, 0, q.z); };

const TOMADAS = [
  // T0 gancho: a sala fechada, zumbis na porta; desce até a flexão; em "Não", olha a câmera
  (lf, f, len, c) => { hora(8, 8.05); base(f); const tn = palavra(0, 'Não') - 4, k = sm(lf / 80);
    seq(lf, f, MAT, SUL, [[0, 's_pushup_loop', { loop: true, vel: .9 }], [Math.max(40, tn - 34), 's_pushup_out'], [Math.max(74, tn), 's_emoteno']], { novo: true, semGesto: true });
    for (let q = 6; q < len; q += 40) gemer(q); [14, 50].forEach((q, i) => batida(q, -22, 2 + i));
    camera(c, lerp(MAT.x + 1.6, MAT.x, k), lerp(MAT.z + 1.2, MAT.z + .5, k), zoom(lf, 100, GE, ME * 1.25)); },
  // T1: levanta, pega o taco do lado; golpe em "golpe", carrega em "peso", corre em "Aptidão", volta andando em "devagar" e larga o taco
  (lf, f, len, c) => { hora(8.1, 8.2); base(f);
    const tg = palavra(1, 'golpe') - 6, tp = tg + 34, ta = palavra(1, 'Aptidão') - 6, td = ta + 50, tl = len - 30;
    const PE = P(22.95, 15.2), W = P(21.4, 14.7), V = P(21.6, 16.2), Z = P(23.1, 14.3);
    const { p, ry } = trilho(lf, [[0, MAT, SUL], [30, MAT, SUL], [44, PE], [tg, PE, FRENTE], [tp, PE, FRENTE], [ta, W], [ta + 22, V], [td, P(22.6, 15.6)], [tl, Z], [len, Z, FRENTE]]);
    seq(lf, f, p, ry, [[0, 's_idle'], [30, 's_walk', { loop: true }], [44, 's_lootlow', { vel: 1.4 }], [tg, 's_attackbat'], [tp, 's_walkbat', { loop: true }], [ta, 's_run', { loop: true }], [td, 's_walk', { loop: true }], [tl, 's_lootlow', { vel: 1.4 }]], { semGesto: true });
    const comTaco = lf >= tg - 8 && lf < len - 14; objetos({ taco: comTaco }); maos({ R: comTaco ? 'baseballbat' : null });
    if (lf === tg) som('batSwing', { q: tg + 6, causa: 'S', motivo: 'o taco corta o ar', db: -22 });
    camera(c, p.x, p.z, zoom(lf, len, AB, AB * .92)); },
  // T2: volta ao colchonete e flexiona (o contador)
  (lf, f, len, c) => { hora(8.3, 8.4); base(f); const tf = palavra(2, 'flexão') - 4, ts = palavra(2, 'seis') - 6;
    seq(lf, f, MAT, SUL, [[0, 's_pushup_in'], [tf + 20, 's_pushup_loop02', { loop: true }], [ts, 's_pushup_loop', { loop: true }]], { semGesto: true });
    for (let q = 30; q < len; q += 40) gemer(q); camera(c, MAT.x, MAT.z + .4, zoom(lf, len, ME * .95, FE * 1.15)); },
  // T3: levanta da flexão e agacha
  (lf, f, len, c) => { hora(8.55, 8.65); base(f); const ta = Math.max(36, palavra(3, 'agachamento') - 4), tq = palavra(3, 'quatro') - 6;
    seq(lf, f, MAT, FRENTE, [[0, 's_pushup_out'], [ta, 's_squat_in'], [ta + 24, 's_squatloop', { loop: true }], [tq, 's_squatloop02', { loop: true }]], { semGesto: true });
    for (let q = ta + 30; q < len; q += 45) gemer(q); camera(c, MAT.x, MAT.z, zoom(lf, len, ME * 1.2, ME * 1.1)); },
  // T4: fica de pé e explica; em "escolha", confirma
  (lf, f, len, c) => { hora(8.9, 9); base(f); const te = palavra(4, 'Exercitar-se') - 4, tes = palavra(4, 'escolha') - 4;
    seq(lf, f, MAT, FRENTE, [[0, 's_squat_out'], [34, 's_emotetiredstretch2h'], [te, 's_emoteyes'], [cabe(tes, 's_squat_in', len), 's_squat_in']], { semGesto: true });
    camera(c, MAT.x, MAT.z, zoom(lf, len, FE * 1.25, FE)); },
  // T5: dá um passo, pega o Haltere do chão, faz o desenvolvimento e devolve ao chão
  (lf, f, len, c) => { hora(9.15, 9.25); base(f); const ta = palavra(5, 'achar') - 4, th = ta + 42, tc = palavra(5, 'cansa') - 6, tb = len - 34;
    const { p, ry } = trilho(lf, [[0, MAT, FRENTE], [ta, MAT, FRENTE], [ta + 18, H], [len, H, FRENTE]]);
    seq(lf, f, p, ry, [[0, 's_squat_out'], [ta, 's_walk', { loop: true }], [ta + 18, 's_lootlow', { vel: 1.4 }], [th, 's_idle_dumbbellpress_rhand', { loop: true }], [tc, 's_idle_dumbbellpress_rhand02', { loop: true }], [tb, 's_lootlow', { vel: 1.4, mis: 14 }]], { semGesto: true });
    const tem = lf >= ta + 30 && lf < len - 16; objetos({ haltere: tem }); maos({ R: tem ? 'dumbbell' : null }); camera(c, p.x, p.z, zoom(lf, len, ME * 1.3, ME * 1.05)); },
  // T6 virada: do alto, volta ao colchonete e flexiona; o Haltere fica no chão
  (lf, f, len, c) => { hora(9.5, 9.6); base(f); const th = palavra(6, 'Haltere') - 4;
    const { p, ry } = trilho(lf, [[0, H, FRENTE], [20, MAT], [len, MAT, SUL]]);
    seq(lf, f, p, ry, [[0, 's_walk', { loop: true }], [20, 's_pushup_in'], [Math.max(48, th), 's_pushup_loop02', { loop: true }]], { semGesto: true });
    batida(30, -20, 4); camera(c, MAT.x + .8, MAT.z + .8, zoom(lf, len, AB * 1.25, AB * 1.1)); },
  // T7: fim do treino: levanta, enxuga a testa; em "só começa" as 12 horas passam na luz, a sala escurece e o braço começa a doer
  (lf, f, len, c) => { const tw = Math.max(36, palavra(7, 'Distensão') - 4), ts = palavra(7, 'só') - 6, k = sm((lf - ts) / Math.max(1, len - ts - 12));
    hora(9.75 + 9.5 * k); base(f);
    seq(lf, f, MAT, FRENTE, [[0, 's_pushup_out'], [tw, 's_emotewipebrow', { fica: true }], [tw + 46, 's_idle'], [cabe(ts + 20, 's_emotepainleftarm', len), 's_emotepainleftarm']], { semGesto: true });
    camera(c, MAT.x, MAT.z, zoom(lf, len, ME, FE * 1.1)); },
  // T8: dia seguinte: manca até perto da porta; dor nas pernas e nos braços
  (lf, f, len, c) => { hora(9.8, 9.84); objetos({}); corpos(f); const tp = palavra(8, 'pernas') - 6, tb = palavra(8, 'braços') - 6;
    DE.forEach((d, i) => { const q = i < 5 ? L9.plano().ZS[i].S(0) : d; zumbiEm(GATE[i], new THREE.Vector3(q.x, 0, q.z), rumoDe(q, D), [], { fundo: true }); });
    const { p, ry } = trilho(lf, [[0, MAT, FRENTE], [8, MAT], [Math.max(50, tp), D], [len, D, SUL]]);
    seq(lf, f, p, ry, [[0, 's_walklightlimpl', { loop: true }], [Math.max(50, tp), 's_painleg'], [Math.max(90, tb), 's_painarm']], { novo: true, semGesto: true });
    camera(c, p.x, p.z, zoom(lf, len, AB * .85, ME * 1.05)); },
  // T9: a porta abre, ele sai mancando e luta recuando de volta para a porta (nunca parado ao lado do zumbi)
  (lf, f, len, c) => { hora(9.88, 9.95); corpos(f); objetos({ taco2: true }); porta(1);
    L9.cena(lf, f); maos({ R: 'baseballbat' });
    if (lf === 0) som('thumpsqueak1', { q: 2, causa: porUid('e62p1'), motivo: 'a porta abre', db: -22 });
    GATE.slice(5).forEach(z => zumbiEm(z, DE[5], rumoDe(DE[5], D), [], { fundo: true }));
    const m = L9.centro(lf, .9); camera(c, m.x, m.z, zoom(lf, len, AB, ME * 1.1)); },
  // T10: recua para dentro, a porta fecha; larga o taco, agacha no "agachamento" e acena
  (lf, f, len, c) => { hora(10, 10.1); corpos(f); L9.corpos();
    const tg = Math.max(70, palavra(10, 'agachamento') - 36), tm = Math.max(tg + 70, palavra(10, 'Manda') - 6), R1 = P(25.2, 14.2), P9 = L9.plano(), fim = fim9();
    const { p, ry } = trilho(lf, [[0, fim, SUL], [30, P(26, 17.4), SUL], [tg - 4, R1, SUL], [len, R1, FRENTE]]);
    seq(lf, f, p, ry, [[0, 's_walkbwdaimbat', { loop: true }], [tg - 4, 's_lootlow', { vel: 1.4 }], [tg + 26, 's_squat_in', { mis: 14 }], [tg + 46, 's_squatloop', { loop: true }], [cabe(tm, 's_emotewavebye', len), 's_emotewavebye', { mis: 16 }]], { semGesto: true });
    porta(1 - sm((lf - 40) / 18));
    const comTaco = lf < tg + 12; objetos({ taco2: comTaco }); maos({ R: comTaco ? 'baseballbat' : null }, []); if (lf >= tm) aceno();
    som('thumpsqueak1', { q: 58, causa: porUid('e62p1'), motivo: 'a porta fecha', db: -18 });
    [[3, P(26.5, 18.75)], [4, P(25.4, 18.75)], [5, P(24.6, 19.4)]].forEach(([i, al]) => { const q = i < 5 ? P9.ZS[i].S(LEN9()) : DE[5], de = new THREE.Vector3(q.x, 0, q.z);
      if (lf < 100) andando(i, de, al, Math.max(0, lf - 20), 80); else zumbiEm(GATE[i], al, NORTE, [[100, 'z_doorbang'], [150, 'z_doorbang'], [200, 'z_doorbang']], { fundo: true }); });
    [108, 158].forEach((q, i) => batida(q, -22, 1 + i));
    camera(c, p.x, p.z + .6, lf < len - 70 ? zoom(lf, len, ME * 1.2, AB) : lerp(zoom(len - 70, len, ME * 1.2, AB), AB * 1.6, sm((lf - len + 70) / 60))); },
];
rodar(TOMADAS, { antes: f => { nG = 0; MOSCAS.zera(); porta(0); GATE.concat(CORPOS).forEach(z => { z.g.visible = false; }); MAPA.atualizar?.(f); } });
window.__E62 = { L9, P, porUid, THREE, S, GATE, scene, PZ, MAPA };
