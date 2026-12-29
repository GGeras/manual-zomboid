// EP 73 — Dois ícones, um quarto do golpe — cenas 3D. Roteiro: roteiros/ep73-moodle-limiar.md; decupagem: ep73.tomadas.json (12 tomadas).
// Lugar: o acampamento na mata do Sandbox: fogueira (19,6; 20,6), mesa e cama do abrigo, banco de tronco (21; 22). Noite de outono.
import { THREE, PZ, S, Z, scene, U, lamps, pose, cam } from './engine.js';
import { camOn, sombras, umaLuz, enfeita } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq as seqKit, encosta, maos, hora, luz, som, cenario, sm, mundoDoJogo, zumbiEm, impacto, poe, bichoDoJogo, lampiao, maoEm, tamanho, TAM_K, expr, ESC, PLANO } from './tomada.js';
import { firme, contatos, cabeca } from './firme.js';
import { zumbiDoTraje } from './extra/zumbis.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());
const DEC = (await ler('./ep73.tomadas.json')).tomadas;

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_walkbat', 's_idleaimbat', 's_walkbwdaimbat', 's_attackbat01_hitb', 's_attackbat02_hit', 's_attackbat03_hit', 's_attackfloorbat', 's_shove_bat',
  's_idle_heavybreathing_bat', 's_breath', 's_yawn', 's_satchairin', 's_sitground_in', 's_sitground_warmhands', 's_sitground_rubhands', 's_sitground_out', 's_lootmid', 's_lootlow', 'Loot', 'Loot:low', 'Eat:can', 'Drink', 'MedicalCheck');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/acampamentoMata.cena.json');
delete CENA.camera; delete CENA.clima; CENA.encaixe = true;
// ficha: acampamento aberto (sem paredes); os bichos e o personagem entram pelo kit; mochila e bolsa ficam fora; lata, garrafa e gravetos entram por estado (pegos na mão)
CENA.paredes = [];
// árvores do lado da câmera tapavam o zumbi e a luta: saem
CENA.objetos = CENA.objetos.filter(o => !(/^vegetacao\.arvore/.test(o.item) && o.x + o.z > 36));
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['g4', 'g7', 'g8', 'g9', 'g10', 'g16', 'g27', 'g74', 'g81', 'g90'].includes(o.uid));
CENA.objetos.forEach(o => { if (o.uid === 'g3') Object.assign(o, { x: 17.2, z: 15.2 }); if (o.item === 'objeto.mug_metal') Object.assign(o, { x: 19.3, z: 20.1 }); });   // cadeira fora da frente dele
// chão da mata (R23): galhos e pedras do jogo em volta da luta e do caminho
[['objeto.largebranch', 15.3, 20.6, 0], ['objeto.largebranch', 18.2, 23.6, 70], ['objeto.largebranch', 14.4, 18.6, 140], ['objeto.flatstone', 16.0, 23.2, 0], ['objeto.flatstone', 19.4, 23.4, 90], ['objeto.flatstone', 15.0, 21.8, 30], ['objeto.twologsstack', 14.0, 24.2, 20]]
  .forEach(([item, x, z, g], i) => CENA.objetos.push({ uid: 'amb' + i, item, categoria: 'objeto', x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, g, 0] }));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);
C.G.updateMatrixWorld(true);
// capim e folhas rasteiras nas bordas (R23) que balançam no vento (P33); o abrigo, a fogueira e o caminho ficam livres
enfeita(C, [X0 + 9, Z0 + 17, X0 + 25, Z0 + 28], { n: 260, seed: 73, esc: null, livre: (i, j) => { const x = i - X0, z = j - Z0; return (x > 12.5 && x < 19 && z > 12 && z < 19) || Math.hypot(x - 18.6, z - 21.6) < 2.3 || Math.hypot(x - 21, z - 22.5) < 1.4; } });
C.G.updateMatrixWorld(true);
const RAIO = new THREE.Raycaster();
const topo = (x, z, max = 1.3) => { RAIO.set(P(x, z, max), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(C.G, true).find(i => i.object.visible && i.object.isMesh); return h ? Math.max(0, h.point.y) : 0; };

// ---------- itens (malhas do jogo) ----------
const IDX = (await import('./assets/pz/itens/_index.js')).default;
const NOMES = ['baseballbat', 'canopen', 'waterbottle', 'twigsbundle', 'bookbrown', 'lantern_hurricane'];
for (const c of new Set(NOMES.map(n => IDX[n]?.cat).filter(Boolean))) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
const ITENS = {};
const poeItem = (uid, malha, x, z, o = {}) => { if (!PZ.hasMesh(malha)) { console.warn('EP73 sem malha', malha); return; }
  const m = PZ.itemModel(malha, (PZ.MODELS.mesh[malha] || {}).tex || malha), g = new THREE.Group(); const t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()); if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / Math.max(t.x, t.y, t.z)); g.add(m); g.rotation.set(o.rx || 0, (o.giro || 0) * Math.PI / 180, o.rz || 0);
  scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true); g.position.y += (o.y ?? topo(x, z)) - new THREE.Box3().setFromObject(g, true).min.y;
  g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); g.visible = false; ITENS[uid] = g; return g; };
const MESA_Y = .82;   // tampo da mesa do abrigo (medido: o lampião apoia em 0,82)
poeItem('lata', 'canopen', 15.65, 14.1, { y: MESA_Y }); poeItem('garrafa', 'waterbottle', 15.65, 13.75, { y: MESA_Y }); poeItem('livro', 'bookbrown', 16.2, 14.1, { y: MESA_Y });
// lampiões do jogo no chão: a luz laranja do fogo sozinha deixava o personagem escuro (L9)
poeItem('lamp1', 'lantern_hurricane', 19.0, 20.5, { y: 0 }); poeItem('lamp2', 'lantern_hurricane', 13.4, 18.6, { y: 0 }); poeItem('lamp3', 'lantern_hurricane', 22.0, 23.3, { y: 0 });
const mostra = (...l) => { const V = new Set(l.flat()); for (const [k, g] of Object.entries(ITENS)) g.visible = V.has(k); };
const MESA = ['lata', 'garrafa', 'livro', 'lamp1', 'lamp2', 'lamp3'];

// ---------- zumbis e guaxinim ----------
const ELENCO = [['Fisherman_M', 31], ['Hobbo_F', 12], ['Woodcut_M', 7], ['Ranger_F', 23]];
const V = await Promise.all(ELENCO.map(([t, seed]) => zumbiDoTraje(t, scene, { seed })));
V.forEach(v => { v.g.visible = false; umaLuz(v.g); sombras(v.g); });
const [PESC, ANDA, LENH, GUARDA] = V, Z05 = Z[5];
const GUAX = bichoDoJogo('A_raccoon'); umaLuz(GUAX);
const guax = (lf, x, z) => poe(GUAX, P(x, z), -1.2, 'raccoon_idle', lf * .7);
const ry = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// caído e morto ficam no chão (a reação do kit volta ao parado quando o clipe acaba)
const caido = (z, p, r, clip, u = 999) => { const n = PZ.clipLen(clip) || 30; pose(z, { x: p.x, z: p.z, ry: r, clip: [clip, Math.max(0, Math.min(u, n - 1)), false] }); z.g.scale.setScalar(ESC); z.g.visible = true; PZ.apoiar(z, 0); };

umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g); mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G);
luz({ estacao: 'outono', ganho: 2 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
const porUid = u => { let a = null; scene.traverse(o => { if (!a && o.userData.uid === u) a = o; }); return a; };
const FOGO = porUid('g11'), LAMPIAO = porUid('g6');
if (FOGO) lampiao(FOGO, { item: 'fogueira', raio: 5, brilho: { x: P(19.6, 20.6).x, y: .35, z: P(19.6, 20.6).z, tam: .8 } });
if (LAMPIAO) lampiao(LAMPIAO, { id: 'objeto.lantern_hurricane', desde: 19 });
for (const k of ['lamp1', 'lamp2', 'lamp3']) lampiao(ITENS[k], { id: k, desde: 19 });

// ---------- ajudas ----------
const { fechado: FE } = PLANO, PERTO = FE * 1.12, MEIO = FE * 1.5, ALTO = FE * 2.2, GANCHO = [4.7 / ESC, 3.9 / ESC];
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const camera = (c, p, h, sy = .46) => camOn(c, p.x, p.z, h, sy);
const CONT = { Loot: [64, 's_lootmid'], 'Loot:low': [19, 's_lootlow'] };
firme({ s_lootmid: 4, s_lootlow: 3 }, { s_lootmid: .4, s_lootlow: .4 }, ['canopen', 'waterbottle', 'twigsbundle', 'baseballbat']);
const seq = (lf, f, p, r, segs) => { const L = []; segs.forEach(([t, n, op = {}]) => { if (op.alvo) { const [k, clip] = CONT[n]; L.push({ q: t + (k - (op.q0 || 0)) / (op.vel ?? 1), clip, mao: op.mao, alvo: op.alvo, antes: op.antes ?? 24, fica: op.fica ?? 8, depois: op.depois ?? 20 }); } }); contatos(L, lf);
  return seqKit(lf, f, p, r, segs, { novo: true, semGesto: true, semGiro: true, ancora: true }); };
// ação com a mão em q sobre o alvo
const pega = (n, q, alvo, mao, o = {}) => { const vel = o.vel ?? 1, q0 = o.q0 ?? (n === 'Loot:low' ? 0 : 30); return [Math.max(0, Math.round(q - (CONT[n][0] - q0) / vel)), n, { vel, q0, mis: n === 'Loot:low' ? 22 : 16, alvo, mao, depois: 24, ...o }]; };
const na = (k, w) => palavra(k, w);
const toca = (id, q, causa, motivo, db = -16) => som(id, { q, causa, motivo, db });
const fogo = q => toca('campfire', q, FOGO || 'fogueira', 'fogueira acesa no quadro', -20);
const horas = k => hora(...DEC[k].hora);

// pontos de pé
const F = P(17.8, 21.2), ZF = P(17.55, 22.2);
const TR = P(19.4, 22.9), RT = Math.PI / 2;
const AM = (() => { const p = encosta('s_lootmid', P(15.65, 14.1, MESA_Y + .06), { ry: Math.PI / 2, mao: 'R' }).p; p.y = 0; p.x = Math.min(p.x, X0 + .5 + 15.1); return p; })();
const emBaixo = (p, ry) => { const m = maoEm('s_lootlow', p, ry, 'R'); return { x: m.x - X0 - .5, z: m.z - Z0 - .5, v: new THREE.Vector3(m.x, Math.max(.1, m.y - .1), m.z) }; };
const BM = emBaixo(AM, Math.PI / 2), BT = emBaixo(TR, RT), GT = emBaixo(TR, RT + .6);
poeItem('tacoMesa', 'baseballbat', BM.x, BM.z, { y: 0, giro: 20 }); poeItem('tacoTronco', 'baseballbat', BT.x, BT.z + .7, { y: 0, giro: 0 }); poeItem('gravetos', 'twigsbundle', GT.x, GT.z, { y: 0 });
const CAMA = P(13.9, 16.3);
const RF = ry(F, ZF);

const gancho = (c, lf, a, b, len) => camera(c, meio(F, ZF, .5), lerp(a, b, sm(lf / len)), .47);
const olha = () => expr({ olha: 'camera', peso: .8 });
const TOMADAS = [
  // T0 gancho (29/12, Klistro: "sem lógica"): dois golpes limpos e o zumbi não cai: cambaleia, volta andando e continua de pé
  (lf, f, len, c) => { const h1 = 13, h2 = Math.max(52, na(0, 'golpe'));
    zumbiEm(Z05, ZF, ry(ZF, F), [[h1, 'z_shovestagger_2m'], [h2, 'z_shovestagger_2m']], { fundo: true, recua: .4 });
    const p = F.clone().add(new THREE.Vector3(-Math.sin(RF), 0, -Math.cos(RF)).multiplyScalar(.28 * (sm((lf - h1 - 18) / 26) - sm((lf - h2 + 7) / 16))));
    seq(lf, f, p, RF, [[-12, 's_idleaimbat', { loop: true }], [h1 - 7, 's_attackbat', { vel: .9, mis: 5 }], [h1 + 18, 's_walkbwdaimbatslow', { loop: true, mis: 12 }], [h2 - 7, 's_attackbat', { vel: .9, mis: 8 }], [h2 + 18, 's_idleaimbat', { loop: true, mis: 14 }]]);
    maos({ R: 'baseballbat' });
    [h1, h2].forEach((t, i) => { toca('batSwing', t - 5, 'S', 'taco na descida do golpe ' + (i + 1)); toca('zombiehit1', t + 1, Z05.g, 'o taco acerta o zumbi, que fica de pé', -13); });
    const k = impacto(lf, [h1, h2], ZF, { dir: RF });
    camera(c, meio(p, ZF, .58), lerp(GANCHO[0], GANCHO[1], sm(lf / 36)) * .9 * k, .47); },
  // T1: empurra (o zumbi cai vivo), recua e puxa o ar curvado
  (lf, f, len, c) => { const q = 8, r = na(1, 'moodle'), p = F.clone().lerp(P(18.3, 20.9), sm((lf - r) / 40));
    if (lf < q + 6) zumbiEm(Z05, ZF, ry(ZF, F)); else caido(Z05, ZF, ry(ZF, F), 'z_shovefall', lf - q - 6);
    seq(lf, f, p, RF, [[0, 's_idleaimbat', { loop: true }], [q, 's_shove_bat', { vel: 1, mis: 8 }], [r, 's_walkbwdaimbat', { loop: true, vel: .8, mis: 14 }], [na(1, 'personagem'), 's_idle_heavybreathing_bat', { loop: true, mis: 16 }]]);
    maos({ R: 'baseballbat' });
    toca('zombieimpact', q + 6, Z05.g, 'empurrão no zumbi', -13); toca('outofbreath', Math.min(len - 20, na(1, 'personagem')), 'S', 'personagem puxa o ar'); olha();
    camera(c, meio(p, ZF, .2).add(new THREE.Vector3(1.2, 0, -.6)), zoom(lf, len, ALTO * .9, ALTO * .86)); },
  // T2: anda do fogo para o abrigo (termina onde a T3 começa); um zumbi ao longe
  (lf, f, len, c) => { const W = [P(18.3, 20.9), P(16.2, 19.8), P(14.9, 17.2), AM], D = W.slice(1).map((w, i) => w.distanceTo(W[i])), tot = D.reduce((x, y) => x + y), t1 = len - 20;
    let d = tot * clamp(lf / t1), i = 0; while (i < D.length - 1 && d > D[i]) d -= D[i++];
    const p = W[i].clone().lerp(W[i + 1], clamp(d / D[i]));
    zumbiEm(PESC, P(11.5 + lf * .006, 21.5), 1.9, [], { fundo: true });
    seq(lf, f, p, lf < 16 ? lerp(RF, ry(W[0], W[1]), sm(lf / 16)) : lf < t1 ? ry(W[i], W[i + 1]) : lerp(ry(W[2], AM), Math.PI / 2, sm((lf - t1) / 16)), [[0, 's_walk', { loop: true, vel: .9 }], [t1, 's_idle', { loop: true, mis: 18 }]]);
    mostra(MESA, 'gravetos'); maos({}); if (lf > na(2, 'ícone') - 20) olha();
    camera(c, p, zoom(lf, len, MEIO * .92, MEIO * .88)); },
  // T3: na mesa: pega a lata, come e bebe
  (lf, f, len, c) => { const a = na(3, 'primeiro'), q1 = Math.max(26, a), q2 = q1 + 34, q3 = Math.max(q2 + 30, na(3, 'Sede Leve')), q4 = Math.max(q3 + 60, na(3, 'beba') + 30), q5 = Math.min(len - 18, Math.max(q4 + 36, na(3, 'logo')));
    mostra('lamp1', 'lamp2', 'lamp3', 'livro', lf >= q2 && lf < q4 ? [] : ['lata'], lf >= q4 && lf < q5 - 8 ? [] : ['garrafa']);
    seq(lf, f, AM, Math.PI / 2, [[0, 's_idle', { loop: true }], pega('Loot', q2, P(15.65, 14.1, MESA_Y + .08), 'R', { q0: 40 }),
      [q2 + 8, 'Eat:can', {}], [q3 + 20, 'Drink', { vel: 1.5 }], [q5 + 16, 's_idle', { loop: true, mis: 14 }]]);
    maos({}, [{ q: q2, mao: 'R', pega: 'canopen' }, { q: q4, mao: 'R', larga: 'canopen' }, { q: q4 + 1, mao: 'R', pega: 'waterbottle' }, { q: q5 - 8, mao: 'R', larga: 'waterbottle' }]);
    toca('eating', q2 + 20, 'S', 'come da lata'); toca('drinking', q3 + 34, 'S', 'bebe da garrafa'); 
    camera(c, meio(AM, P(16, 14.3), .6), zoom(lf, len, PERTO * 1.02, PERTO * .96)); },
  // T4: segundo nível: levanta o feixe de gravetos e devolve
  (lf, f, len, c) => { const q1 = Math.max(24, na(4, 'segundo')), q2 = Math.max(q1 + 32, na(4, 'carrega')), q3 = Math.max(q2 + 30, na(4, 'menos') + 6), q4 = Math.min(len - 16, q3 + 30);
    mostra('lamp1', 'lamp2', 'lamp3', lf >= q2 && lf < q3 ? [] : ['gravetos']);
    seq(lf, f, TR, RT, [[0, 's_idle', { loop: true }], pega('Loot:low', q2, GT.v, 'R'), pega('Loot:low', q3, GT.v, 'R'), [q3 + 24, 's_idle', { loop: true, mis: 14 }]]);
    maos({}, [{ q: q2, mao: 'R', pega: 'twigsbundle' }, { q: q3, mao: 'R', larga: 'twigsbundle' }]);
    fogo(2); zumbiEm(ANDA, P(13 + lf * .008, 24), 1.8, [], { fundo: true });
    toca('zombierand2', 30, ANDA.g, 'zumbis saem da mata', -24);
    camera(c, meio(TR, P(19.6, 20.6), .4), zoom(lf, len, ALTO, ALTO * .94)); },
  // T5: puxa o ar, golpe que não derruba, recua e boceja
  (lf, f, len, c) => { const qg = na(5, 'golpe'), qn = Math.max(qg + 26, na(5, 'nível')), qy = na(5, 'Sonolência') - 6, zp = P(16.75, 21.9), p = F.clone().lerp(P(18.35, 20.85), sm((lf - qn) / 40));
    if (lf < qg - 4) zumbiEm(ANDA, P(14.6, 23.6).lerp(zp, clamp(lf / (qg - 4))), ry(P(14.6, 23.6), zp), []); else zumbiEm(ANDA, zp, ry(zp, F), [[qg + 6, 'z_hitleft']]); zumbiEm(LENH, P(13.5 + lf * .005, 24), 2.0, [], { fundo: true });
    seq(lf, f, p, ry(F, zp), [[0, 's_idle_heavybreathing_bat', { loop: true }], [qg, 's_attackbat03_hit', { vel: 1, mis: 8 }], [qn, 's_walkbwdaimbat', { loop: true, vel: .8, mis: 12 }], [qy, 's_yawn', { mis: 16 }]]);
    maos({ R: 'baseballbat' });
    toca('outofbreath', 8, 'S', 'personagem puxa o ar'); toca('batSwing', qg + 2, 'S', 'taco na descida'); toca('zombiehit2', qg + 7, ANDA.g, 'acerta a andarilha, que fica de pé', -13); fogo(2);
    camera(c, meio(p, zp, .4), zoom(lf, len, ALTO * 1.15, ALTO * 1.1)); },
  // T6: virada: golpe, golpe, empurrão (cai) e golpe no chão
  (lf, f, len, c) => { const q1 = Math.max(6, na(6, 'golpe') - 8), q2 = Math.max(q1 + 40, na(6, 'metade')), q3 = Math.max(q2 + 34, na(6, 'Juntos')), q4 = Math.min(len - 30, Math.max(q3 + 36, na(6, 'quarto') - 8)), zp = P(16.8, 21.9), r = ry(F, zp);
    if (lf < q1) zumbiEm(GUARDA, P(15.4, 23.2).lerp(zp, clamp(lf / q1)), ry(P(15.4, 23.2), zp), []); else if (lf < q3 + 6) zumbiEm(GUARDA, zp, ry(zp, F), [[q1 + 9, 'z_hit'], [q2 + 8, 'z_hitleft']]);
    else if (lf < q4 + 12) caido(GUARDA, zp, ry(zp, F), 'z_shovefall', lf - q3 - 6); else caido(GUARDA, zp, ry(zp, F), 'z_floorback');
    seq(lf, f, F, r, [[0, 's_idleaimbat', { loop: true }], [q1, 's_attackbat01_hitb', { vel: 1, mis: 8 }], [q1 + 30, 's_walkbwdaimbat', { loop: true, vel: .5, mis: 8 }], [q2, 's_attackbat02_hit', { vel: 1, mis: 8 }], [q3, 's_shove_bat', { vel: 1, mis: 8 }], [q4, 's_attackfloorbat', { vel: 1, mis: 10 }]]);
    maos({ R: 'baseballbat' });
    toca('zombierand3', 2, GUARDA.g, 'a zumbi avança', -18); toca('batSwing', q1 + 3, 'S', '1º golpe'); toca('zombiehit1', q1 + 10, GUARDA.g, '1º golpe, de pé', -13); toca('batSwing', q2 + 3, 'S', '2º golpe'); toca('zombiehit2', q2 + 9, GUARDA.g, '2º golpe, cambaleia', -13); toca('zombieimpact', q3 + 6, GUARDA.g, 'empurrão derruba', -13); toca('batSwing', q4 + 5, 'S', 'golpe no chão'); toca('zombiehit3', q4 + 13, GUARDA.g, 'golpe no chão', -12);
    camera(c, meio(F, zp, .5), zoom(lf, len, PERTO, PERTO * .92)); },
  // T7: convite: examina o antebraço
  (lf, f, len, c) => { caido(GUARDA, P(16.8, 21.9), 1.2, 'z_floorback'); caido(Z05, ZF.clone().add(new THREE.Vector3(-.4, 0, 1.1)), .4, 'z_floorback');
    seq(lf, f, F, Math.PI / 4, [[0, 's_idle', { loop: true }], [Math.max(10, na(7, 'arranhão') - 20), 'MedicalCheck', {}]]);
    maos({}); toca('outofbreath', 6, 'S', 'puxa o ar depois da luta'); fogo(2);
    camera(c, meio(F, P(19, 21), .4), zoom(lf, len, ALTO * 1.55, ALTO * 1.45)); },
  // T8: vai até a cama, boceja e senta na beirada
  (lf, f, len, c) => { const a = P(15.8, 18), t1 = Math.max(60, na(8, 'sono') - 4), qs = Math.max(t1 + 50, na(8, 'cama') - 10), p = a.clone().lerp(CAMA, clamp(lf / t1));
    guax(lf, 20.8, 19); 
    seq(lf, f, p, lf < t1 ? ry(a, CAMA) : lerp(ry(a, CAMA), Math.PI / 2, sm((lf - t1) / 20)), [[0, 's_walk', { loop: true, vel: .8 }], [t1, 's_yawn', { mis: 16 }], [qs, 's_satchairin', { vel: .9, mis: 14 }]]);
    mostra('lamp1', 'lamp2', 'lamp3', 'livro'); maos({});
    camera(c, meio(p, CAMA, .35), zoom(lf, len, MEIO * 1.12, MEIO * 1.02)); },
  // T9: encosta o taco, puxa o ar em pé, senta no chão e esquenta as mãos
  (lf, f, len, c) => { const t1 = 40, q1 = Math.max(t1 + 24, na(9, 'pare')), qb = Math.max(q1 + 20, na(9, 'pé') - 10), qs = Math.max(qb + 40, na(9, 'Sentado') - 6), a = P(18.8, 22.8), p = a.clone().lerp(TR, clamp(lf / t1));
    mostra('lamp1', 'lamp2', 'lamp3', 'gravetos', 'tacoTronco'); guax(lf, 25.4, 20);
    seq(lf, f, p, lf < t1 ? ry(a, TR) : lerp(ry(a, TR), RT, sm((lf - t1) / 16)), [[0, 's_walk', { loop: true, vel: .8 }], [t1, 's_idle', { loop: true, mis: 14 }], [qb, 's_breath', { loop: true, mis: 14 }], [qs, 's_sitground_in', { vel: 1, mis: 16 }], [qs + 70, 's_sitground_warmhands', { loop: true, mis: 14 }]]);
    maos({});
    toca('outofbreath', qb + 4, 'S', 'em pé puxa o ar'); toca('sigh', qs + 30, 'S', 'senta e solta o ar'); fogo(2);
    camera(c, meio(p, P(19.8, 21.3), .35), zoom(lf, len, PERTO * 1.3, PERTO * 1.16), .5); },
  // T10: sentado esfrega as mãos, levanta, pega o taco e volta para o lado do fogo
  (lf, f, len, c) => { const qo = Math.max(40, na(10, 'descanse') - 8), qp = Math.max(qo + 60, na(10, 'golpe') - 20), t0 = qp + 18, p = TR.clone().lerp(F, .25 * sm(clamp((lf - t0) / Math.max(30, len - t0))));
    mostra('lamp1', 'lamp2', 'lamp3', 'gravetos', lf < qp ? ['tacoTronco'] : []);
    seq(lf, f, p, lf < t0 ? RT : ry(TR, F), [[0, 's_sitground_rubhands', { loop: true }], [qo, 's_sitground_out', { vel: 1, mis: 14 }], pega('Loot:low', qp, BT.v.clone().add(new THREE.Vector3(0, 0, .7)), 'R'), [t0, 's_walkbat', { loop: true, vel: .9, mis: 16 }]]);
    maos({}, [{ q: qp, mao: 'R', pega: 'baseballbat' }]);
    fogo(2);
    camera(c, meio(p, P(19.6, 21), .3), zoom(lf, len, ALTO * .7, ALTO * .66)); },
  // T11: o zumbi volta; o último golpe termina na pose do quadro 0 (loop)
  (lf, f, len, c) => { const t = len - 6, k = sm(clamp(lf / (len - 26))), z0 = P(15.3, 23.0), zp = z0.clone().lerp(ZF, k);
    if (lf < len - 26) zumbiEm(Z05, zp, ry(zp, F)); else zumbiEm(Z05, ZF, ry(ZF, F));
    seq(lf, f, F, RF, [[0, 's_walkbwdaimbat', { loop: true, vel: .15 }], [t, 's_attackbat01_hitb', { q0: 0, vel: .9, mis: 6 }]]);
    maos({ R: 'baseballbat' });
    toca('zombierand2', 8, Z05.g, 'o zumbi volta a se aproximar', -20); toca('batSwing', len - 12, 'S', 'taco armando o golpe da T0'); fogo(2);
    gancho(c, lf - (len - 40), PERTO, GANCHO[0], 36); },
];
rodar(TOMADAS.map((fn, k) => (lf, f, len, c) => { horas(k); cabeca([{ de: -99, ate: 9999, cima: 4 }], lf); fn(lf, f, len, c); }), {
  antes: f => { MAPA.atualizar?.(f); C.show?.(); mostra('lamp1', 'lamp2', 'lamp3', 'gravetos'); Z.forEach(z => z.g.visible = false); V.forEach(v => v.g.visible = false); GUAX.visible = false; } });
window.__E73 = { cam, THREE, S, scene, PZ, MAPA, C, P, ITENS, topo, FOGO, LAMPIAO };
