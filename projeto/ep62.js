// EP 62 — Flexão não dá fôlego — cenas 3D. Roteiro: roteiros/ep62-exercicio-certo.md; decupagem: ep62.tomadas.json (11 tomadas).
// Lugar: a academia do Sandbox. T0–T8: ele treina no salão, com a porta dupla da entrada fechada e zumbis do lado de fora.
// T9 (dia seguinte, com Distensão): abre a porta, luta devagar e recua. T10: fecha a porta; hoje treina menos.
import { THREE, PZ, S, scene, U } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue, moscas } from './animacoes.js';
import { montarSandbox, PAREDES } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, som, cenario, quem, sm, mundoDoJogo, zumbiEm, zumbiAnda, aceno, expr, PLANO, CLIPES_HORDA } from './tomada.js';
import { horda as grupo, fundo } from './combate.js';
import { horda } from './tomada.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara(CLIPES_HORDA, 's_emotetiredstretch2h', 's_pushup_in', 's_pushup_loop', 's_pushup_loop02', 's_pushup_out', 's_squat_in', 's_squatloop', 's_squatloop02', 's_squat_out', 's_idle_heavybreathing_bat', 's_lootlow',
  's_idle', 's_idlebat', 's_walk', 's_run', 's_attackbat', 's_attackbat02_hit', 's_shove_bat', 's_walkbat', 's_emoteno', 's_emoteyes', 's_emotewipebrow', 's_emotewavebye',
  's_idle_dumbbellpress_rhand', 's_idle_dumbbellpress_rhand02', 's_walklightlimpl', 's_walklightlimpl_bat', 's_walkbwdaimbat', 's_walkbwdaimbatslow', 's_painleg', 's_painarm', 's_lootlow', 's_emotepainleftarm');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/academia.cena.json');
delete CENA.clima;
// um piso só na sala
CENA.pisos.forEach(p => { if (p.x >= 17 && p.x < 30 && p.z >= 10 && p.z < 18) p.tex = 'tabuas_largas'; });
// sala de musculação fechada (ladrilhos x 17–29, z 10–17), arrumada por zonas: espelhos e halteres na parede do fundo, bancos com barra a noroeste,
// esteiras na parede leste, armários na oeste; o meio fica livre para o treino (z ≤ 14,4: a parede sul alta esconde o que passa disso)
const gente = o => /^(personagem|zumbi)\./.test(o.item);
CENA.objetos = CENA.objetos.filter(o => !gente(o) && !(o.x > 8.5 && o.x < 29.9 && o.z > 2.5 && o.z < 18) && !(o.item === 'objeto.poste_rua' && o.x === 28)
  && !(o.item === 'movel.furniture_storage_02_0' && o.x < 8));
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
// parede do fundo: dois painéis de espelho (esquerdo, meio, direito) e, entre eles, duas mesas baixas com 3 halteres cada
[18, 19, 20, 24, 25, 26].forEach((x, i) => novo('e62esp' + x, 'movel.recreational_sports_01_' + [74, 76, 75][i % 3], x, 10));
[22, 28].forEach(x => { novo('e62mesa' + x, 'movel.furniture_tables_low_01_3', x, 10); [-.24, 0, .24].forEach((d, i) => novo('e62r' + x + i, 'objeto.dumbbell', x + d, 9.95, { y: .34 })); });
// bancos com a barra no apoio, encostados a noroeste, com 2 ladrilhos entre eles
[18.4, 20.6].forEach((x, i) => { novo('e62banco' + i, 'movel.recreational_sports_01_41', x, 11.2, { d: 2 }); });
novo('e62barra', 'objeto.barbell', 19.5, 12.5);
[11.6, 13.1, 14.6].forEach((z, i) => novo('e62maq' + i, 'movel.recreational_sports_01_39', 28.5, z, { rot: 3 }));
[12.6, 13.6, 14.6].forEach((z, i) => novo('e62arm' + i, 'movel.furniture_storage_02_0', 17, z, { rot: 3 }));
novo('e62planta', 'movel.vegetation_indoor_01_9', 29, 10);
// colchonetes: o dele (no centro) e um reserva ao lado
novo('e62mat0', 'movel.recreational_sports_01_35', 22.5, 12.35, { d: 2 });   // o desenho fica +0,5/+1 da origem: centrado sob o corpo
novo('e62mat1', 'movel.recreational_sports_01_35', 20.6, 13.4, { d: 2 });
// coisas de quem treina, juntas perto dos armários
novo('e62bolsa', 'objeto.duffelbag_ground', 18.1, 14.3);
novo('e62cantil', 'objeto.canteenclay_ground', 18.6, 14.5);
novo('e62bola', 'objeto.soccerball', 26.9, 11.2);
novo('e62bat', 'objeto.baseballbat', 23.47, 13.78);
novo('e62d1', 'objeto.dumbbell', 24.32, 14.03);
// paredes altas nos quatro lados; a porta dupla (moldura do jogo sem pilar no meio) fica na parede sul
PAREDES.tijolo_dd1 = { ...PAREDES.tijolo, pn: 'walls_exterior_house_01_dd1' };
PAREDES.tijolo_dd2 = { ...PAREDES.tijolo, pn: 'walls_exterior_house_01_dd2' };
const parede = (x, z, lado, o = {}) => ({ x, z, andar: 0, lado, tex: 'tijolo', ...o });
CENA.paredes = CENA.paredes.filter(p => !(p.z === 18 && p.lado === 'n' && p.x >= 17) && !(p.x === 30 && p.lado === 'o'));
for (let x = 17; x < 30; x++) {
  CENA.paredes.push(parede(x, 10, 'n'));
  CENA.paredes.push(parede(x, 18, 'n', x === 25 || x === 26 ? { abertura: 'porta', tex: x === 25 ? 'tijolo_dd1' : 'tijolo_dd2' } : [19, 22].includes(x) ? { abertura: 'janela' } : {}));
}
for (let z = 10; z < 18; z++) { CENA.paredes.push(parede(17, z, 'o', z === 11 || z === 16 ? { abertura: 'janela' } : {})); CENA.paredes.push(parede(30, z, 'o')); }
// folhas com a dobradiça nas pontas de fora e as duas maçanetas juntas no meio
novo('e62p1', 'cenario.porta_casa_d', 25.11, 17.5);
novo('e62p2', 'cenario.porta_casa_e', 25.89, 17.5);
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z) => new THREE.Vector3(X0 + x, 0, Z0 + z);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
// colchonete rente ao chão (no jogo é desenho do piso, por cima dele se pisa e deita): sem isso o corpo entrava na caixa
['e62mat0', 'e62mat1'].forEach(u => { const o = porUid(u); if (o) o.scale.y = .2; });
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
cenario(MAPA.C.G);
luz({ metade: 14, estacao: 'primavera', sol: .72, solForte: true });
// ---------- zumbis: lá fora (porta e estacionamento) e os corpos ----------
const GATE = await grupo(['zumbi.traje_streetsports_m', 'zumbi.traje_fitnessinstructor_f', 'zumbi.traje_varsity_m', 'zumbi.traje_officeworker_m', 'zumbi.traje_generic02_f', 'zumbi.traje_boxingred_m'], { seed: 62 });
const CORPOS = await grupo(['zumbi.traje_farmer_m', 'zumbi.traje_police_m', 'zumbi.traje_nurse_f'], { seed: 6 });
const rota = (ax, az, bx, bz, t0 = 0, bate = 'z_doorbang') => ({ de: P(ax, az), ate: P(bx, bz), t0, bate });
const ROTAS = [rota(25.4, 19.8, 25.6, 18.42), rota(26.7, 20.3, 26.45, 18.42), rota(21, 22.5, 23.2, 18.45, 60, 'z_doorclaw'), rota(30, 22, 28.4, 18.45, 120, 'z_doorclaw'),
  rota(19, 20.5, 21.5, 19.6, 200, 'z_idle'), rota(24, 25, 25, 21.8, 400, 'z_idle')];
const MOSCAS = moscas(30);
const LUGAR_CORPO = [[P(22.4, 21.8), .6, 'z_death'], [P(29, 20.4), 2.4, 'z_deathleft'], [P(28.4, 23.6), -1.1, 'z_death']];
LUGAR_CORPO.forEach(([p], i) => { const g = pocaSangue(p.x, p.z, 1.1); g.rotation.y = i * 1.3; umaLuz(g); g.crescer(1); });
const corpos = f => LUGAR_CORPO.forEach(([p, ry, clip], i) => { zumbiEm(CORPOS[i], p, ry, [[-90, clip]], { fundo: true }); MOSCAS(p.x, p.z, f + i * 37, 6, .6); });

// ---------- pontos ----------
const FRENTE = Math.PI / 4, SUL = 0, NORTE = Math.PI;
const MAT = P(23, 13.5), H = P(23.85, 13.75), D = P(25.2, 13.8);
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
const objetos = (o = {}) => { esconde('e62d1', !o.haltere); esconde('e62bat', !o.taco); };
const base = f => { objetos(); fundo(GATE, f, ROTAS, { vel: .025 }); corpos(f); };
// zumbis do dia seguinte (T8–T10), sem salto entre as tomadas: onde esperam, onde param na luta e onde ficam depois
const DE = [P(25.8, 22.4), P(28.4, 22), P(23, 23.2), P(27, 24.8), P(20.6, 21), P(24.4, 26)];   // longe dos corpos (ninguém pisa em quem caiu)
const PARA = [P(26, 20.55), P(27.1, 20.1), P(24, 21), P(28, 22.6), P(22.4, 20.4), P(25, 24.4)];

const andando = (i, a, b, lf, dur) => { const D = a.distanceTo(b); if (lf < dur && D > .15) zumbiAnda(GATE[i], a, b, lf, D / dur, i); else zumbiEm(GATE[i], b, rumoDe(a, b), [], { fundo: true }); };

// a luta da T9 (horda do kit): chega mancando até a porta e golpeia na palavra, recuando
const L9 = horda({ tomadas: [9], p0: P(26, 17.3), rumo: SUL, pista: SUL, vr: .012, leque: .02, zumbis: () => GATE.slice(0, 5),
  chega: ({ q }) => ({ clip: 's_walklightlimpl_bat', ate: q(9, 'braço') - 12, v: .038 }),
  golpes: ({ q }) => [[q(9, 'braço') + 6, 'bate', { ang: -.75 }], [q(9, 'luta') + 14, 'empurra', { ang: .75 }], [q(9, 'treine') - 4, 'volta', { ang: -.65 }]],
  sons: (g, l, z) => { som('batSwing', { q: Math.max(0, l - 4), causa: 'S', motivo: 'o taco corta o ar', db: -22 }); som(g.tipo === 'empurra' ? 'zombieImpact' : 'bathit', { q: l, causa: g.tipo === 'chao' ? 'S' : z.g, motivo: 'o golpe acerta o zumbi', db: -16 }); } });
const LEN9 = () => L9.plano().FIM;

// cada tomada: UMA ação clara (no máximo duas), num clipe que se repete tempo bastante para se ver, com a câmera perto
const TOMADAS = [
  // T0 gancho: flexões sem parar; a câmera sai da sala (porta e zumbis) e fecha nele; em "Não", a cabeça faz que não
  (lf, f, len, c) => { hora(8, 8.05); base(f); const k = sm(lf / 90);
    window.__dbg = { S, THREE, PZ };
    const up = len - Math.ceil(PZ.clipLen('s_pushup_out') / 1.5) - 2;   // levanta nos últimos quadros: a T1 começa de pé, no mesmo lugar e no mesmo plano
    seq(lf, f, MAT, SUL, [[0, 's_pushup_loop', { loop: true, vel: .8 }], [up, 's_pushup_out', { vel: 1.5, mis: 8 }]], { novo: true, semGesto: true });
    for (let q = 6; q < up; q += 45) gemer(q); [14, 50].forEach((q, i) => batida(q, -22, 2 + i));
    camera(c, lerp(MAT.x + 1.3, MAT.x, k), lerp(MAT.z + 1.6, MAT.z + .5, k), zoom(lf, 100, GE, ME)); },
  // T1: já de pé (saiu da flexão), pega o taco no chão, dois golpes no lugar (Força) e respira (Aptidão Física)
  (lf, f, len, c) => { hora(8.1, 8.2); base(f);
    const tg = Math.max(56, palavra(1, 'golpe') - 8), tp = Math.max(tg + 44, palavra(1, 'peso') - 8), tem = lf >= 35, k = sm(lf / 45);
    seq(lf, f, MAT, lerp(SUL, FRENTE, sm(lf / 14)), [[0, 's_idle'], [4, 's_lootlow', { vel: 1, mis: 8 }], [46, 's_idlebat', { mis: 12 }], [tg, 's_attackbat', { vel: .7 }], [tg + 40, 's_idlebat'], [tp, 's_attackbat', { vel: .7 }], [Math.max(tp + 40, palavra(1, 'Aptidão') - 6), 's_idle_heavybreathing_bat', { loop: true, mis: 14 }]], { novo: true, semGesto: true });
    objetos({ taco: tem }); maos({ R: tem ? 'baseballbat' : null });
    [tg, tp].forEach(q => som('batSwing', { q: q + 8, causa: 'S', motivo: 'o taco corta o ar', db: -22 }));
    camera(c, MAT.x, lerp(MAT.z + .5, MAT.z, k), lerp(ME, zoom(lf, len, AB * .95, AB * .85), k)); },
  // T2: só flexão, de perto, no mesmo ritmo do contador
  (lf, f, len, c) => { hora(8.3, 8.4); base(f);
    seq(lf, f, MAT, SUL, [[0, 's_pushup_loop', { loop: true, vel: .8 }]], { novo: true, semGesto: true });
    for (let q = 20; q < len; q += 45) gemer(q); camera(c, MAT.x, MAT.z + .45, zoom(lf, len, FE * 1.2, FE)); },
  // T3: só agachamento
  (lf, f, len, c) => { hora(8.55, 8.65); base(f);
    seq(lf, f, MAT, FRENTE, [[0, 's_squatloop', { loop: true, vel: .75 }]], { novo: true, semGesto: true });
    for (let q = 30; q < len; q += 50) gemer(q); camera(c, MAT.x, MAT.z, zoom(lf, len, ME * 1.45, ME * 1.3)); },
  // T4: de pé enquanto as telas mostram o caminho; no Ok, começa o exercício escolhido (agachamento)
  (lf, f, len, c) => { hora(8.9, 9); base(f); const tok = Math.min(palavra(4, 'Ali') + 74, len - 45) + 7;
    seq(lf, f, MAT, FRENTE, [[0, 's_idle'], [tok, 's_squatloop', { loop: true, vel: 1.3, mis: 8 }]], { novo: true, semGesto: true });
    camOn(c, MAT.x, MAT.z, zoom(lf, len, ME * 1.05, ME), .34); },
  // T5: pega o Haltere do chão, devagar, e faz o desenvolvimento até o fim
  (lf, f, len, c) => { hora(9.15, 9.25); base(f); const ta = palavra(5, 'achar') - 4, th = ta + 44;
    seq(lf, f, H, FRENTE, [[0, 's_idle'], [ta, 's_lootlow', { vel: 1 }], [th, 's_idle_dumbbellpress_rhand', { loop: true, vel: 1.35, mis: 14 }]], { novo: true, semGesto: true });
    const tem = lf >= ta + 31; objetos({ haltere: tem }); maos({ R: tem ? 'dumbbell' : null }); camera(c, H.x, H.z, zoom(lf, len, ME, FE * 1.25)); },
  // T6 virada: flexões com o Haltere largado ao lado
  (lf, f, len, c) => { hora(9.5, 9.6); base(f);
    seq(lf, f, MAT, SUL, [[0, 's_pushup_loop', { loop: true, vel: .8 }]], { novo: true, semGesto: true });
    batida(30, -20, 4); camera(c, MAT.x + .5, MAT.z + .5, zoom(lf, len, AB * 1.35, AB * 1.2)); },
  // T7: levanta, enxuga a testa; em "só começa" as 12 horas passam na luz e o braço começa a doer
  (lf, f, len, c) => { const tw = Math.max(36, palavra(7, 'Distensão') - 4), ts = palavra(7, 'só') - 6, k = sm((lf - ts) / Math.max(1, len - ts - 12));
    hora(9.75 + 8.3 * k); base(f);
    seq(lf, f, MAT, FRENTE, [[0, 's_pushup_out'], [tw, 's_emotewipebrow', { fica: true }], [tw + 46, 's_idle']], { novo: true, semGesto: true });
    camera(c, MAT.x, MAT.z, zoom(lf, len, ME * .95, FE * 1.1)); },
  // T8: dia seguinte: dois passos mancando; mão na perna e depois no braço
  (lf, f, len, c) => { hora(9.8, 9.84); objetos({}); corpos(f); const tp = palavra(8, 'pernas') - 6, tb = palavra(8, 'braços') - 6;
    DE.forEach((d, i) => { const zs = L9.plano().ZS[i], q = zs ? zs.S(0) : d; zumbiEm(GATE[i], new THREE.Vector3(q.x, 0, q.z), rumoDe(q, D), [], { fundo: true }); });
    const { p, ry } = trilho(lf, [[0, MAT, FRENTE], [Math.max(50, tp), D], [len, D, FRENTE]]);
    seq(lf, f, p, ry, [[0, 's_walklightlimpl', { loop: true }], [Math.max(50, tp), 's_painleg', { mis: 14 }], [Math.max(96, tb), 's_painarm', { mis: 14 }]], { novo: true, semGesto: true });
    camera(c, p.x, p.z, zoom(lf, len, AB * 1.1, AB * .9)); },
  // T9: a porta dupla abre, ele sai mancando e luta recuando (nunca parado ao lado do zumbi)
  (lf, f, len, c) => { hora(9.88, 9.95); corpos(f); objetos({ taco: true }); const ab = Math.min(1, lf / 14); porta(1.15 * ab * ab * (3 - 2 * ab));   // abre na hora, no ângulo do jogo
    L9.cena(lf, f); maos({ R: 'baseballbat' });
    // os outros vêm de longe e param a mais de 2 m dos corpos
    [[2, P(23.9, 23)], [3, P(26.6, 23.1)], [4, P(21, 22.9)]].forEach(([i, al]) => andando(i, DE[i], al, lf, 140));
    if (lf === 0) som('thumpsqueak1', { q: 2, causa: porUid('e62p1'), motivo: 'a porta abre', db: -22 });
    GATE.slice(5).forEach(z => zumbiEm(z, DE[5], rumoDe(DE[5], D), [], { fundo: true }));
    const m = L9.centro(lf, .9); camera(c, m.x, m.z, zoom(lf, len, AB * .9, ME * 1.1)); },
  // T10: porta fechada de novo, ele agacha (fôlego) e, em "Manda", levanta e acena; os zumbis batem na porta
  (lf, f, len, c) => { hora(10, 10.1); corpos(f); objetos({}); L9.corpos();
    const tm = palavra(10, 'Manda') - 6, P9 = L9.plano();
    const ta = palavra(10, 'agachamento') - 6;
    seq(lf, f, MAT, FRENTE, [[0, 's_pushup_loop', { loop: true, vel: .9 }], [ta - 20, 's_pushup_out', { vel: 2, mis: 8 }], [ta + 8, 's_squatloop', { loop: true, vel: .9, mis: 10 }], [cabe(tm, 's_emotewavebye', len), 's_emotewavebye', { mis: 18 }]], { novo: true, semGesto: true });
    if (lf >= tm) aceno();
    [[3, P(26.45, 18.42)], [4, P(25.6, 18.42)], [5, P(24.7, 18.45)]].forEach(([i, al]) => zumbiEm(GATE[i], al, NORTE, [[-20, 'z_doorbang'], [60, 'z_doorbang'], [140, 'z_doorbang'], [200, 'z_doorbang']], { fundo: true }));
    camera(c, MAT.x, MAT.z + .4, lf < len - 70 ? zoom(lf, len, FE * 1.3, ME) : lerp(zoom(len - 70, len, FE * 1.3, ME), AB * 1.5, sm((lf - len + 70) / 60))); },
];
rodar(TOMADAS, { antes: f => { nG = 0; MOSCAS.zera(); porta(0); GATE.concat(CORPOS).forEach(z => { z.g.visible = false; }); MAPA.atualizar?.(f); } });
window.__E62 = { L9, P, porUid, THREE, S, GATE, scene, PZ, MAPA };
