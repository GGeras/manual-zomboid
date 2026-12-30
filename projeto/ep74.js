// EP 74 — Dois zumbis, três vezes mais mordida — cenas 3D. Roteiro: roteiros/ep74-arranhao-corte-mordida.md; decupagem: ep74.tomadas.json (13 tomadas).
// Lugar: a praça do mapa da rua do Sandbox (calçada, caminho, banco e mesa). Tarde de verão, 17 h 00 a 17 h 15.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq as seqKit, maos, hora, luz, som, cenario, sm, mundoDoJogo, zumbiEm, zumbiAnda, impacto, quem, tamanho, TAM_K, ESC, PLANO } from './tomada.js';
import { horda } from './combate.js';
import { acao } from './edicao.js';
import { firme, cabeca } from './firme.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idlebat', 's_walkbwdnoaimbat', 's_walknoaimbat', 's_idleaimbat', 's_walkbwdaimbatslow', 's_shove_bat', 's_walkbwdaimbat', 's_walkaimbat', 's_hitreact_01', 's_attackbat', 's_emotepainleftarm', 's_emotewipeleftarm', 's_emoteno', 's_emoteshrug', 's_turn180r', 's_runbat', 's_thumbsup', 's_painarm', 'MedicalCheck');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/rua.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;
// saem gente e bichos (entram pelo kit) e a mesa de acampamento (a ficha pede a mesa de carpintaria)
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && o.uid !== 'l236' && !(/furniture_storage_01_(52|9)$|television/.test(o.item) && (o.z === 12 || o.z === 13)));
// árvores grandes entre a câmera e a ação (a praça continua arborizada atrás dele)
// e o que colava na cabeça, tapava o plano ou pixelava de perto
const FORA = new Set(['l191', 'l250', 'l268', 'l270', 'l297', 'l299', 'l329', 'l334', 'l378', 'l389', 'l249', 'l251', 'l254', 'l257', 'l266', 'l267', 'l271', 'l277']);
CENA.objetos = CENA.objetos.filter(o => !FORA.has(o.uid));
for (let x = -12; x < CENA.largura + 4; x++) for (let z = 0; z < CENA.profundidade + 14; z++) if (x < 0 || x >= CENA.largura || z >= CENA.profundidade) CENA.pisos.push({ x, z, andar: 0, tex: 'grama' });
// tufos do jogo na grama em volta dos pontos da luta (o chão nunca fica liso)
const GRAMA = new Set(CENA.pisos.filter(q => /grama|blends_natural|vegetation/.test(q.tex || '')).map(q => q.x + ',' + q.z));
const TUFOS = ['vegetacao.d_generic_1_34', 'vegetacao.d_plants_1_45', 'vegetacao.d_plants_1_21'], SPOTS = [[24, 35], [28, 35.5], [27.5, 37.5], [17, 37], [20, 37], [31, 35]];
for (let x = 14, i = 0; x < 36; x += 1.6) for (let z = 30; z < 43; z += 1.6, i++) { const jx = x + ((i * 37) % 11) / 16, jz = z + ((i * 53) % 13) / 18;
  if ([-.45, .45].every(dx => [-.45, .45].every(dz => GRAMA.has(Math.round(jx + dx) + ',' + Math.round(jz + dz)))) && SPOTS.some(([a, b]) => Math.hypot(jx - a, jz - b) < 5) && // nem perto, nem no eixo da câmera (tapava o pé ou colava na cabeça)
    SPOTS.every(([a, b]) => { const u = -(jx - a + jz - b) / Math.SQRT2, v = (jx - a - (jz - b)) / Math.SQRT2; return Math.hypot(jx - a, jz - b) > 1.4 && !(Math.abs(v) < 1.3 && u > -2.5 && u < 5); }))
    if (![29, 54, 55].includes(i)) CENA.objetos.push({ uid: 'tufo' + i, item: TUFOS[i % 3], categoria: 'vegetacao', x: jx, z: jz, andar: 0, rot: 0, w: 1, d: 1 }); }
// moitas e tufos na grama do outro lado da calçada do gancho (o quadro 0 e a volta têm lugar)
[[22.3, 32.6], [25.1, 36.9], [21.3, 33.2], [27.4, 34.6]].forEach(([x, z], i) => CENA.objetos.push({ uid: 'moita' + i, item: i % 2 ? 'vegetacao.d_generic_1_34' : 'vegetacao.f_bushes_1_73', categoria: 'vegetacao', x, z, andar: 0, rot: 0, w: 1, d: 1 }));
CENA.objetos.push({ uid: 'mesa', item: 'movel.carpentry_01_32', categoria: 'movel', x: 14, z: 32, andar: 0, rot: 0, w: 1, d: 1 });
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);
C.G.updateMatrixWorld(true);
const RAIO = new THREE.Raycaster();
const topo = (x, z, max = 1.3) => { RAIO.set(P(x, z, max), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(C.G, true).find(i => i.object.visible && i.object.isMesh); return h ? Math.max(0, h.point.y) : 0; };

// ---------- itens sobre a mesa (malhas do jogo) ----------
const LOTES = { Container: ['firstaidkit_camping'], FirstAid: ['bandage'] };
for (const [l, n] of Object.entries(LOTES)) { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = t => Object.fromEntries(n.filter(k => t && k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh), tex: so(o.tex) }); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = [];
const poeItem = (uid, malha, x, z, giro = 0) => { let m; try { m = PZ.itemModel(malha); } catch (e) { console.warn('EP74 sem malha', malha); return; }
  const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z);
  if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else { const alvo = TAM.itens[malha] || TAM.models[malha]; if (alvo) m.scale.setScalar(alvo / mx); }
  g.add(m); g.rotation.y = giro * Math.PI / 180; scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true);
  g.position.y += topo(x, z) - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); ITENS.push(g); };
poeItem('estojo', 'firstaidkit_camping', 14.25, 32, 20); poeItem('atadura', 'bandage', 13.8, 32.1);

// ---------- zumbis (um papel por zumbi) ----------
const IDS = ['00', '02', '05', '06', '07', '08', '10', '12', '13', '14'];
const lista = await horda(IDS.map(i => 'zumbi.' + i), { seed: 74 });
const Z = Object.fromEntries(IDS.map((i, k) => [i, lista[k]]));
await PZ.addClips('z_idle', 'z_walk', 'z_walk2', 'z_walk3', 'z_hit', 'z_bite_start', 'z_bite_defended', 'z_shovestagger_2m', 'z_death', 'z_getup');

umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: 1.25 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// ---------- ajudas ----------
const CAM = Math.PI / 4, FR = Math.PI * .66;   // ele olha para a direita da tela, um pouco para a câmera
const { fechado: FE } = PLANO;
// k: quanto o assunto vai para a direita do quadro (a ficha lateral fica à esquerda)
const camera = (c, p, h, k = .3, sy = .5) => camOn(c, p.x - k, p.z + k, h, sy);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const PERTO = FE * 1.05, MEIO = FE * 1.3, ABERTO = FE * 1.55, ALTO = FE * 1.9;
const GANCHO = [4.535 / ESC, 3.8 / ESC];
const dir = a => new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
const de = (p, a, d) => p.clone().addScaledVector(dir(a), d);
const olha = (de_, para) => Math.atan2(para.x - de_.x, para.z - de_.z);
const PARADO = [0, 's_idlebat', { loop: true }];
const seq = (lf, f, p, r, segs, o = {}) => seqKit(lf, f, p, r, segs, { novo: true, semGesto: true, semGiro: true, ancora: true, ...o });
const na = (k, w) => palavra(k, w);
const BAT = { R: 'baseballbat' };
const ARMA = () => maos(BAT);
firme({ s_shove_bat: 2, s_attackbat: 2, s_emoteno: 2, s_thumbsup: 2 }, {}, []);
const grita = (id, q, z, motivo, db = -16) => som(id, { q, causa: z.g, motivo, db });

// pontos de pé (ficha): a praça; cada luta num trecho diferente dela
const CALCADA = P(24, 35), CAMINHO = P(25.5, 32.4), BANCO = P(21, 35), MESA = P(14, 33.2);
const AIM = 's_walkbwdnoaimbat', V = .011;   // recuo dele e passo dos zumbis (m por quadro): nunca parado ao lado de zumbi
const VZ = .012;
// zumbi que vem andando até `t0` (quadro do golpe dele) e dali reage no lugar onde chegou
const vem = (zb, a, r, lf, t, golpes, o = {}, v = VZ, i = 0) => { const f = de(a, r, v * Math.max(0, t));
  if (lf < t) zumbiAnda(zb, a, de(a, r, v * t), lf, v, i); else zumbiEm(zb, f, r, golpes, o); };
const recua = (p0, ry, lf, v = V) => de(p0, ry, -v * Math.max(0, lf));
const ANDA = [-20, AIM, { loop: true, vel: .7 }];
const volta = t => [t, AIM, { loop: true, vel: .7, mis: 22 }];

// no gancho o enquadramento é pela cabeça e pelos pés dos zumbis (a caixa inteira da malha abria a câmera além do gancho)
const pontos = p => quem(new THREE.Vector3(p.x, 1.2, p.z), new THREE.Vector3(p.x, .05, p.z));
// folga para a ficha lateral (à esquerda): um ponto `d` metros à esquerda dele na tela entra no enquadramento do kit
const margem = (p, d = .92) => quem(new THREE.Vector3(p.x - d * .71, 1.2, p.z + d * .71));
// o 1º zumbi do gancho, colado no taco (usado em T0 e na volta do loop, T12)
const Z2P = de(CALCADA, FR + .1, .98);

const TOMADAS = [
  // T0 gancho (29/12, Klistro: "sem lógica"): guarda → taco acerta o 1º zumbi → recua em guarda com os dois vindo → 2º golpe derruba o 1º.
  // Só clipes limpos do jogo: guarda, golpe, recuo
  (lf, f, len, c) => { hora(17.0, 17.02); const q = na(0, 'segundo'), H1 = 18, H2 = 84;
    const p = de(CALCADA, FR, -V * (Math.max(0, Math.min(lf, H2 - 8) - (H1 + 14)) + Math.max(0, lf - (H2 + 16)))), z1 = de(Z2P, FR, -.42 * sm((lf - H1 - 26) / 34));
    zumbiEm(Z['02'], z1, olha(z1, CALCADA), [[-24, 'z_bite_start'], [H1, 'z_shovestagger_2m'], [H2, 'z_death']], { fundo: true }); pontos(z1);
    const chega = de(CALCADA, FR + 1.05, 1.15), longe = de(chega, FR + 1.05, .6);
    if (lf >= q - 2) { if (lf < q + 30) zumbiAnda(Z['08'], longe, chega, lf - (q - 2), .02, 1); else if (lf < H2) zumbiEm(Z['08'], chega, olha(chega, p), [[q + 40, 'z_bite_start']], { fundo: true }); else zumbiAnda(Z['08'], chega, de(chega, olha(chega, p), 1), lf - H2, V, 1); }
    seq(lf, f, p, FR, [[-12, 's_idleaimbat', { loop: true }], [H1 - 7, 's_attackbat', { vel: .9, mis: 5 }], [H1 + 14, 's_walkbwdaimbatslow', { loop: true, mis: 12 }], [H2 - 7, 's_attackbat', { vel: .9, mis: 8 }], [H2 + 16, 's_walkbwdaimbatslow', { loop: true, mis: 14 }]]); ARMA();
    grita('zombierand1', 2, Z['02'], 'zumbi.02 dá o bote'); grita('fzombierand1', q, Z['08'], 'zumbi.08 chega andando');
    [[H1, 'zumbi.02'], [H2, 'zumbi.02 cai']].forEach(([t, m]) => { som('batSwing', { q: t - 5, causa: 'S', motivo: 'o taco desce', db: -18 }); som('bathit', { q: t, causa: Z['02'].g, motivo: 'o taco acerta o ' + m, db: -15 }); });
    acao(lf, H1 - 10, H1 + 12, { contatos: [H1] }); acao(lf, H2 - 10, H2 + 18, { contatos: [H2] });
    const k = impacto(lf, [H1, H2], Z2P);
    camera(c, meio(p, Z2P, .5), lerp(GANCHO[0], GANCHO[1], sm(lf / 36)) * .9 * lerp(1, 1.18, sm((lf - 36) / 66)) * k, .4, .5); },
  // T1: um zumbi: arranha, é empurrado e leva o taco
  (lf, f, len, c) => { hora(17.02, 17.04); const qa = na(1, 'arranhão'), qc = na(1, 'corte'), qv = na(1, 'vírus');
    const ry = FR, p = recua(CAMINHO, ry, lf, .0025), z = de(CAMINHO, ry, .95);
    zumbiEm(Z['08'], z, olha(z, p), [[qa - 12, 'z_bite_start'], [qc + 6, 'z_shovestagger_2m'], [qv + 10, 'z_death']]);
    seq(lf, f, p, ry, [ANDA, [qa, 's_hitreact_01', { mis: 8 }], [qa + 18, 's_painarm', { mis: 12, ate: .5 }], [qc, 's_shove_bat', { mis: 10 }], [Math.min(qv, len - 40), 's_attackbat', { mis: 16 }]]); ARMA(); quem(de(z, ry, .9).setY(.2), de(z, ry, -.1).setY(1.9)); margem(p, .9);
    acao(lf, qa - 10, qa + 18, { contatos: [qa] }); acao(lf, qc, qv + 26, { contatos: [qc + 6, qv + 10] });
    grita('zombiescratch', qa, Z['08'], 'zumbi.08 acerta o antebraço'); som('batSwing', { q: qv + 4, causa: 'S', motivo: 'o taco desce', db: -18 }); som('bathit', { q: qv + 10, causa: 'S', motivo: 'o taco acerta o zumbi.08', db: -15 });
    camera(c, meio(p, z, .5), zoom(lf, len, MEIO * 1.26, MEIO * 1.22), .7); },
  // T2: no banco, olha o antebraço; o taco fica encostado e o zumbi vem longe
  (lf, f, len, c) => { hora(17.05, 17.07); const qa = na(2, 'arranhão'), qc = na(2, 'corte');
    const p = BANCO, a = P(24.2, 33.6);
    zumbiAnda(Z['13'], a, P(22.8, 34.2), lf, .0058, 2);
    seq(lf, f, p, CAM + .1, [[0, 's_idle', { loop: true }], [qa - 12, 's_emotepainleftarm', { mis: 12 }], [qc - 14, 's_emotewipeleftarm', { mis: 14, vel: 1.1 }]], { semExpr: true }); maos({});
    camera(c, meio(p, P(19, 34.4), .2), zoom(lf, len, PERTO * 1.14, PERTO), 0); },
  // T3: na mesa, o estojo não resolve o vírus
  (lf, f, len, c) => { hora(17.07, 17.09); const qs = na(3, 'Saúde'), qc = na(3, 'cura');
    seq(lf, f, MESA, CAM, [[0, 's_idle', { loop: true }], [Math.max(2, qc - 6), 's_emoteno', { mis: 12, vel: 1.3 }], [Math.min(Math.max(qc + 34, qs - 14), len - 66), 'MedicalCheck', { mis: 12, vel: 1.35 }]]); maos({});
    camera(c, meio(MESA, P(14, 32), .45), zoom(lf, len, MEIO, MEIO * .9)); },
  // T4: avança em guarda, vê o segundo e recua
  (lf, f, len, c) => { hora(17.1, 17.12); const q = na(4, 'quantos');
    const ry = FR, a = P(21.6, 35.8), av = Math.min(lf, q) * .012, p = de(a, ry, av - Math.max(0, lf - q) * V);
    const z1 = de(a, ry, q * .012 + 2.0);
    zumbiAnda(Z['05'], de(z1, ry, q * .006), a, lf, .006, 0);
    if (lf >= q - 75) zumbiAnda(Z['12'], de(z1, ry - .8, 1.0), de(a, ry - .2, .5), lf - (q - 75), .012, 1);
    seq(lf, f, p, ry, [[0, 's_walknoaimbat', { loop: true, vel: .8 }], [q, AIM, { loop: true, vel: .7, mis: 14 }]]); ARMA();
    for (let t = q; t < len - 12; t += 16) som('PZ_FootSteps_Concrete_01', { q: t, causa: Z['12'].g, motivo: 'passo do zumbi.12', db: -22 });
    camera(c, meio(p, z1, .4), zoom(lf, len, ABERTO * 1.34, ABERTO * 1.42), .55); },
  // T5 virada: os três no quadro, do alto
  (lf, f, len, c) => { hora(17.12, 17.14); const q14 = na(5, 'catorze'), qd = na(5, 'dois'), q44 = na(5, 'quarenta');
    const ry = FR, a = P(29.5, 36.6), p = recua(a, ry, Math.min(lf, q14), .006), b = recua(a, ry, q14, .006), z1 = de(b, ry + .15, 1.0), z2 = de(b, ry + 1.05, 1.4);
    zumbiEm(Z['05'], z1, olha(z1, b), [[q14 - 14, 'z_bite_start'], [q14 + 2, 'z_shovestagger_2m'], [q44 + 8, 'z_death']]);
    zumbiEm(Z['12'], z2, olha(z2, b), [[q14 - 10, 'z_bite_start'], [qd + 8, 'z_shovestagger_2m']], { recua: .55 });
    seq(lf, f, p, ry, [ANDA, [q14 - 8, 's_shove_bat', { mis: 14 }], [qd, 's_shove_bat', { mis: 10 }], [q44, 's_attackbat', { mis: 18 }]]); ARMA();
    acao(lf, q14 - 12, q44 + 26, { contatos: [q14 + 2, qd + 8, q44 + 8] });
    grita('zombierand3', q14 - 12, Z['05'], 'zumbi.05 dá o bote'); som('batSwing', { q: q44 + 3, causa: 'S', motivo: 'o taco desce', db: -18 }); som('bathit', { q: q44 + 8, causa: 'S', motivo: 'o taco acerta o zumbi.05', db: -15 });
    camera(c, meio(b, z1, .5), zoom(lf, len, ALTO, ALTO * .92)); },
  // T6: três juntos: recua, vira e corre
  (lf, f, len, c) => { hora(17.15, 17.17); const q3 = na(6, 'três'), qj = na(6, 'juntos');
    const ry = Math.PI * .1, corre = Math.max(0, lf - qj - 8) * .023, A6 = P(26.5, 35.0), p = de(A6, ry, -V * Math.min(lf, qj + 8) - corre);
    [['14', -.35], ['10', .1], ['13', .5]].forEach(([id, a], i) => { const b = de(A6, ry + a, 2.6); zumbiAnda(Z[id], b, de(A6, ry + a * .3, -1.5), lf, .012, i); });
    seq(lf, f, p, lf < q3 ? ry : lerp(ry, ry + Math.PI, sm((lf - q3) / Math.max(36, qj - q3 + 8))), [ANDA, [qj + 10, 's_walknoaimbat', { loop: true, vel: 1, mis: 24 }]]); ARMA();
    grita('zombierand1', 6, Z['14'], 'zumbi.14 avança');
    camera(c, meio(A6, p, .4), zoom(lf, len, ALTO * 1.32, ALTO * 1.4)); },
  // T7: convite, no banco: joinha
  (lf, f, len, c) => { hora(17.17, 17.19); const qp = na(7, 'profissão');
    const g = Math.max(8, qp - 20); seq(lf, f, BANCO, CAM, [PARADO, [g, 's_emoteyes', { mis: 14 }], [g + 52, PARADO[1], { ...PARADO[2], mis: 14 }]]); ARMA();
    camera(c, de(BANCO, CAM - Math.PI / 2, -.45 + .9 * sm(lf / len)), zoom(lf, len, ALTO * 1.4, ALTO * 1.32), .3); },
  // T8: empurra antes que o outro chegue
  (lf, f, len, c) => { hora(17.2, 17.21); const q = na(8, 'empurre');
    const ry = FR, a0 = P(31, 35), p = recua(a0, ry, Math.min(lf, q), .006), a = recua(a0, ry, q, .006);
    vem(Z['00'], de(a, ry, 1.0 + VZ * (q + 8)), ry + Math.PI, lf, q + 8, [[q + 8, 'z_shovestagger_2m']], { recua: .7 });
    zumbiAnda(Z['06'], de(a, ry - .5, 2.4), a, lf, .004, 2);
    seq(lf, f, p, ry, [ANDA, [q, 's_shove_bat', { mis: 16 }]]); ARMA(); margem(p, 1.35);
    acao(lf, q - 8, q + 30, { contatos: [q + 8] });
    grita('zombierand1', 30, Z['00'], 'zumbi.00 chega andando');
    camera(c, meio(a, de(a, ry, 1.2), .6), zoom(lf, len, MEIO * 1.1, MEIO * 1.05), 1.1); },
  // T9: o segundo empurrão derruba
  (lf, f, len, c) => { hora(17.22, 17.23); const q = na(9, 'derruba');
    const ry = FR, q0 = Math.max(2, q - 45), a0 = P(29.3, 37.0), p = recua(a0, ry, Math.min(lf, q0 - 8), .006), a = recua(a0, ry, q0 - 8, .006), z1 = de(a, ry, 1.15);
    zumbiEm(Z['00'], z1, ry + Math.PI, [[q0 + 8, 'z_death']]);
    zumbiAnda(Z['06'], de(a, ry - .5, 3.6), de(a, ry - .5, 1.6), lf, .006, 2);
    seq(lf, f, lf < q0 + 28 ? p : recua(a, ry, lf - q0 - 28), ry, [ANDA, [q0, 's_shove_bat', { mis: 16 }], volta(q0 + 28)]); ARMA();
    acao(lf, q0 - 4, q0 + 30, { contatos: [q0 + 8] });
    const e = recua(a0, ry, Math.max(2, q - 14) - 8, .006); camera(c, meio(e, de(e, ry, 1.15), .7), zoom(lf, len, ALTO * 1.34, ALTO * 1.42)); },
  // T10: bate em um e vira para as costas (o de trás chega pelo outro lado, com o rosto dele à vista nos dois momentos)
  (lf, f, len, c) => { hora(17.23, 17.25); const qb = na(10, 'bata'), qv = na(10, 'Vigie');
    const r0 = -.15 * Math.PI, r1 = .65 * Math.PI, a = P(17, 37), p = de(a, r0, -V * Math.min(lf, qv)), z1 = de(a, r0, 1.05);
    zumbiEm(Z['07'], z1, r0 + Math.PI, [[qb + 8, 'z_death']]);
    const tras = de(p, r1, 1.35);
    zumbiAnda(Z['06'], de(p, r1, 2.6), tras, lf, .009, 2); if (lf > qv - 20) { pontos(tras); pontos(de(p, r1, 1.85)); }
    seq(lf, f, lf < qv + 48 ? p : de(p, r1, -.005 * (lf - qv - 48)), lf < qv ? r0 : lerp(r0, r1, sm((lf - qv - 4) / 54)), [ANDA, [qb, 's_attackbat', { mis: 14 }], [qb + 36, AIM, { loop: true, vel: .7, mis: 24 }]]); ARMA();
    acao(lf, qb - 6, qb + 30, { contatos: [qb + 8] });
    som('batSwing', { q: qb + 3, causa: 'S', motivo: 'o taco desce', db: -18 }); som('bathit', { q: qb + 8, causa: 'S', motivo: 'o taco acerta o zumbi.07', db: -15 });
    camera(c, meio(a, p, .6), zoom(lf, len, ABERTO * .93, ABERTO), .3, .45); },
  // T11: resumo: empurra um, o outro ainda longe
  (lf, f, len, c) => { hora(17.27, 17.29); const qd = na(11, 'dupla'), qt = na(11, 'deixe');
    const ry = FR, a0 = P(20, 37), p = recua(a0, ry, clamp(lf - 32, 0, Math.max(0, qd - 30)), .006), a = recua(a0, ry, Math.max(0, qd - 30), .006);
    const longe = de(a0, ry, 2.1), t11 = Math.max(20, qd - 24);
    if (lf < 30) zumbiEm(Z['02'], longe, ry + Math.PI, []); else vem(Z['02'], longe, ry + Math.PI, lf - 30, t11, [[t11, 'z_shovestagger_2m']], { recua: .35 }, longe.distanceTo(de(a, ry, 1.0)) / t11);
    zumbiAnda(Z['08'], de(a0, ry - .4, 2.25), a, lf, .002, 1);
    seq(lf, f, p, lf < qt ? ry : lerp(ry, CAM, sm((lf - qt) / 18)), [[0, 's_emoteno', { vel: 1.5 }], [32, AIM, { loop: true, vel: .7, mis: 16 }], [qd - 10, 's_shove_bat', { mis: 22 }]]); ARMA(); margem(p, 1.2);
    acao(lf, qd - 10, qd + 30, { contatos: [t11 + 30] });
    grita('zombierand1', 52, Z['02'], 'zumbi.02 chega andando', -20);
    camera(c, meio(a, de(a, ry, 1.0), .6), zoom(lf, len, PERTO * 1.42, PERTO * 1.36), 1.05); },
  // T12: pergunta; o zumbi.02 avança, ele recua em guarda e para na pose do quadro 0, com o bote
  (lf, f, len, c) => { hora(17.3, 17.31); cabeca([{ de: -99, ate: 9999, cima: 34 }], lf);
    const t = len - 30, off = .003 * Math.max(0, t - lf), p = de(CALCADA, FR, off), z = de(Z2P, FR, off);
    if (lf < t) zumbiAnda(Z['02'], de(Z2P, FR, .003 * t), Z2P, lf, .003, 0); else zumbiEm(Z['02'], Z2P, olha(Z2P, CALCADA), [[t - 4, 'z_bite_start']], { fundo: true });
    pontos(z); margem(CALCADA);
    seq(lf, f, p, FR, [[-12, 's_walkbwdaimbatslow', { loop: true }], [t, 's_idleaimbat', { loop: true, mis: 14 }]]); ARMA();
    grita('zombierand1', 8, Z['02'], 'zumbi.02 avança');
    camera(c, meio(CALCADA, Z2P, .5), GANCHO[0] * .9, .4, .5); },
];
rodar(TOMADAS.map(fn => (lf, f, len, c) => { cabeca([{ de: -99, ate: 9999, cima: 4 }], lf); fn(lf, f, len, c); }), {
  antes: f => { MAPA.atualizar?.(f); lista.forEach(z => { z.g.visible = false; }); } });
window.__E74 = { THREE, S, scene, PZ, MAPA, P, ITENS, Z };
