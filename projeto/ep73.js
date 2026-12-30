// EP 73 — Dois ícones, um quarto do golpe — cenas 3D. Roteiro: roteiros/ep73-moodle-limiar.md; decupagem: ep73.tomadas.json (12 tomadas).
// Lugar: o acampamento na mata do Sandbox: fogueira (19,6; 20,6), mesa e cama do abrigo, banco de tronco (21; 22). Noite de outono.
import { THREE, PZ, S, Z, scene, U, lamps, pose, cam } from './engine.js';
import { camOn, sombras, umaLuz, enfeita } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq as seqKit, encosta, maos, hora, luz, som, cenario, sm, mundoDoJogo, zumbiEm, zumbiAnda, impacto, poe, bichoDoJogo, lampiao, maoEm, tamanho, TAM_K, expr, ESC, PLANO } from './tomada.js';
import { firme, contatos, cabeca } from './firme.js';
import { zumbiDoTraje } from './extra/zumbis.js';
import { acao, marcar } from './edicao.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());
const DEC = (await ler('./ep73.tomadas.json')).tomadas;

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_drink', 's_idle', 's_walk', 's_walkbat', 's_idlebat', 's_walkbwdnoaimbat', 's_walkbwdaimbatslow', 's_attackbat', 's_idleaimbat', 's_walkbwdaimbat', 's_attackbat01_hitb', 's_attackbat02_hit', 's_attackbat03_hit', 's_attackfloorbat', 's_shove_bat',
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
CENA.objetos.forEach(o => { if (o.uid === 'g12') Object.assign(o, { x: 19.0, z: 19.6 }); if (o.uid === 'g3') Object.assign(o, { x: 17.2, z: 15.2 }); if (o.item === 'objeto.mug_metal') Object.assign(o, { x: 19.3, z: 20.1 }); });   // cadeira fora da frente dele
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
const VZ = await Promise.all(ELENCO.map(([t, seed]) => zumbiDoTraje(t, scene, { seed })));
VZ.forEach(v => { v.g.visible = false; umaLuz(v.g); sombras(v.g); });
const [PESC, ANDA_Z, LENH, GUARDA] = VZ, Z05 = Z[5];
const GUAX = bichoDoJogo('A_raccoon'); umaLuz(GUAX);
const guax = (lf, x, z) => poe(GUAX, P(x, z), -1.2, 'raccoon_idle', lf * .7);
const ry = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// caído e morto ficam no chão (a reação do kit volta ao parado quando o clipe acaba)
const caido = (z, p, r, clip, u = 999) => { const n = PZ.clipLen(clip) || 30; pose(z, { x: p.x, z: p.z, ry: r, clip: [clip, Math.max(0, Math.min(u, n - 1)), false] }); z.g.scale.setScalar(ESC); z.g.visible = true; PZ.apoiar(z, 0); };

await PZ.addClips('z_idle', 'z_walk', 'z_walk2', 'z_walk3', 'z_hit', 'z_hitleft', 'z_bite_start', 'z_shovestagger_2m', 'z_death');
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g); mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G);
luz({ estacao: 'outono', ganho: 2 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
const porUid = u => { let a = null; scene.traverse(o => { if (!a && o.userData.uid === u) a = o; }); return a; };
const FOGO = porUid('g11'), LAMPIAO = porUid('g6');
if (FOGO) lampiao(FOGO, { item: 'fogueira', raio: 5, brilho: { x: P(19.6, 20.6).x, y: .35, z: P(19.6, 20.6).z, tam: .8 } });
if (LAMPIAO) lampiao(LAMPIAO, { id: 'objeto.lantern_hurricane', desde: 19 });
for (const k of ['lamp1', 'lamp2', 'lamp3']) lampiao(ITENS[k], { id: k, desde: 19 });

// móveis na altura de sentar (medido: cama .76, tronco .40; a nádega do personagem senta em .36): sem isso ele sentava no ar, ao lado
for (const [uid, f] of [['g1', .48], ['g15', .92]]) { const o = porUid(uid); if (o) { o.scale.y *= f; o.updateMatrixWorld(true); } }

// ---------- ajudas ----------
const { fechado: FE } = PLANO, PERTO = FE * 1.12, MEIO = FE * 1.5, ALTO = FE * 2.2, GANCHO = [4.7 / ESC, 3.9 / ESC];
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
// faixa estreita de altura (Klistro, 29/12: saltos de tamanho entre cortes davam tontura): aproxima e afasta pela metade
const faixa = h => PLANO.fechado * (1.55 + (clamp(h / PLANO.fechado, 1, 3) - 2) * .28);
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
// k: quanto o assunto vai para a direita do quadro (a ficha lateral fica à esquerda)
const camera = (c, p, h, sy = .46, k = 0) => camOn(c, p.x - k, p.z + k, h, sy);
const CONT = { Loot: [64, 's_lootmid'], 'Loot:low': [19, 's_lootlow'] };
firme({ s_lootmid: 4, s_lootlow: 3, s_shove_bat: 2 }, { s_lootmid: .4, s_lootlow: .4 }, ['canopen', 'waterbottle', 'twigsbundle', 'baseballbat']);
const seq = (lf, f, p, r, segs) => { const L = []; segs.forEach(([t, n, op = {}]) => { if (op.alvo) { const [k, clip] = CONT[n]; L.push({ q: t + (k - (op.q0 || 0)) / (op.vel ?? 1), clip, mao: op.mao, alvo: op.alvo, antes: op.antes ?? 24, fica: op.fica ?? 8, depois: op.depois ?? 20 }); } }); contatos(L, lf);
  return seqKit(lf, f, p, r, segs, { novo: true, semGesto: true, semGiro: true, ancora: true }); };
// ação com a mão em q sobre o alvo
const pega = (n, q, alvo, mao, o = {}) => { const vel = o.vel ?? 1, q0 = o.q0 ?? (n === 'Loot:low' ? 0 : 30); return [Math.max(0, Math.round(q - (CONT[n][0] - q0) / vel)), n, { vel, q0, mis: n === 'Loot:low' ? 22 : 16, alvo, mao, depois: 24, ...o }]; };
const na = (k, w) => palavra(k, w);
const toca = (id, q, causa, motivo, db = -16) => som(id, { q, causa, motivo, db });
const fogo = q => toca('campfire', q, FOGO || 'fogueira', 'fogueira acesa no quadro', -20);
const horas = k => hora(...DEC[k].hora);

// pontos de pé
// FR: ele olha para a direita da tela, um pouco para a câmera: o taco fica atrás da cabeça, não na frente do rosto (29/12)
const FR = Math.PI * .56, de = (p, a, d) => p.clone().addScaledVector(new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), d);
const BANCO = P(21.3, 22.52), F = P(16.6, 21.6), ZF = de(F, FR, 1.02), V = .009, ANDA = 's_walkbwdnoaimbat', BAT = { R: 'baseballbat' };
const TR = P(19.4, 22.9), RT = Math.PI / 2;
const AM = (() => { const p = encosta('s_lootmid', P(15.65, 14.1, MESA_Y + .06), { ry: Math.PI / 2, mao: 'R' }).p; p.y = 0; p.x = Math.min(p.x, X0 + .5 + 15.22); return p; })();
const emBaixo = (p, ry) => { const m = maoEm('s_lootlow', p, ry, 'R'); return { x: m.x - X0 - .5, z: m.z - Z0 - .5, v: new THREE.Vector3(m.x, Math.max(.1, m.y - .1), m.z) }; };
const BM = emBaixo(AM, Math.PI / 2), BT = emBaixo(TR, RT), GT = emBaixo(TR, RT + .6);
poeItem('tacoMesa', 'baseballbat', BM.x, BM.z, { y: 0, giro: 20 }); poeItem('tacoTronco', 'baseballbat', BT.x, BT.z + .7, { y: 0, giro: 0 }); poeItem('gravetos', 'twigsbundle', GT.x, GT.z, { y: 0 });
const CAMA = P(13.68, 16.3);

const olha = () => expr({ olha: 'camera', peso: .8 });
const TOMADAS = [
  // T0 gancho: taco baixo → golpe 1 (o zumbi cambaleia e não cai) → golpe 2 (segue de pé)
  (lf, f, len, c) => { const h1 = 16, h2 = Math.min(len - 40, Math.max(48, na(0, 'golpe')));
    zumbiEm(Z05, ZF, ry(ZF, F), [[-24, 'z_bite_start'], [h1, 'z_shovestagger_2m'], [h2, 'z_shovestagger_2m']], { fundo: true, recua: .3 });
    seq(lf, f, F, FR, [[-12, 's_idleaimbat', { loop: true }], [h1 - 7, 's_attackbat', { vel: .9, mis: 10 }], [h1 + 16, 's_idleaimbat', { loop: true, mis: 14 }], [h2 - 7, 's_attackbat', { vel: .9, mis: 10 }], [Math.min(len - 10, h2 + 12), 's_idleaimbat', { loop: true, mis: 14 }]]);
    acao(lf, 8, h2 + 22, { contatos: [h1, h2 + 2] });
    maos(BAT);
    [h1, h2].forEach((t, i) => { toca('batSwing', t - 5, 'S', 'taco na descida do golpe ' + (i + 1)); toca('zombiehit1', t + 1, Z05.g, 'o taco acerta o zumbi, que fica de pé', -13); });
    const k = impacto(lf, [h1, h2 + 2], ZF, { dir: FR });
    camera(c, meio(F, ZF, .74), lerp(GANCHO[0], GANCHO[1], sm(lf / 36)) * 1.0 * lerp(1, 1.18, sm((lf - 36) / 66)) * k, .5, .12); },
  // T1: empurra e derruba, recua com o taco baixo e para
  (lf, f, len, c) => { const q = 8, ini = q + 44, p = F.clone().lerp(de(F, FR, -.8), clamp((lf - ini) / 34));
    zumbiEm(Z05, ZF, ry(ZF, F), [[q + 8, 'z_death']]);
    seq(lf, f, p, FR, [[0, 's_idleaimbat', { loop: true }], [q, 's_shove_bat', { mis: 22, vel: .9 }], [q + 40, 's_idle', { loop: true, mis: 16 }], [ini, 's_walkbwdaimbatslow', { loop: true, mis: 12 }], [Math.max(ini + 34, na(1, 'personagem')), 's_breath', { loop: true, mis: 16 }]]);
    maos(BAT); acao(lf, 0, q + 34, { contatos: [q + 6] });
    toca('zombieimpact', q + 6, Z05.g, 'empurrão no zumbi', -13); toca('outofbreath', Math.min(len - 20, na(1, 'personagem')), 'S', 'personagem puxa o ar'); olha();
    camera(c, meio(p, ZF, .2).add(new THREE.Vector3(1.2, 0, -.6)), faixa(zoom(lf, len, FE * 3, FE * 2.9)), .46, .9); },
  // T2: anda até a mesa; um zumbi ao longe
  (lf, f, len, c) => { const a = P(11.3, 14.3), t1 = len - 30, p = a.clone().lerp(AM, clamp(lf / t1));
    zumbiEm(PESC, P(11.5 + lf * .006, 19.5), 1.9, [], { fundo: true });
    seq(lf, f, p, lf < t1 ? ry(a, AM) : lerp(ry(a, AM), Math.PI / 2, sm((lf - t1) / 16)), [[-20, 's_walk', { loop: true, vel: .7 }], [t1, 's_idle', { loop: true, mis: 18 }]]);
    mostra(MESA, 'gravetos'); maos({}); olha();
    camera(c, meio(p, AM, .35), faixa(zoom(lf, len, ALTO * .95, ALTO * .9))); },
  // T3: na mesa: pega a lata, come e bebe
  (lf, f, len, c) => { const a = na(3, 'primeiro'), q1 = Math.max(26, a), q2 = q1 + 34, q3 = Math.max(q2 + 30, na(3, 'Sede Leve')), q4 = Math.max(q3 + 60, na(3, 'beba') + 30), q5 = Math.min(len - 18, Math.max(q4 + 36, na(3, 'logo')));
    mostra('lamp1', 'lamp2', 'lamp3', 'livro', lf >= q2 && lf < q4 ? [] : ['lata'], lf >= q4 && lf < q5 - 8 ? [] : ['garrafa']);
    seq(lf, f, AM, Math.PI / 2, [[0, 's_idle', { loop: true }], pega('Loot', q2, P(15.65, 14.1, MESA_Y + .08), 'R', { q0: 40 }),
      [q2 + 8, 'Eat:can', { mis: 30, vel: .9 }], [q3 + 20, 'Drink', { vel: 1.5, mis: 24 }], [q5 + 16, 's_idle', { loop: true, mis: 14 }]]);
    maos({}, [{ q: q2, mao: 'R', pega: 'canopen' }, { q: q4, mao: 'R', larga: 'canopen' }, { q: q4 + 1, mao: 'R', pega: 'waterbottle' }, { q: q5 - 8, mao: 'R', larga: 'waterbottle' }]);
    toca('eating', q2 + 20, 'S', 'come da lata'); toca('drinking', q3 + 34, 'S', 'bebe da garrafa');
    camera(c, meio(AM, P(16, 14.3), .6), faixa(zoom(lf, len, PERTO * 1.02, PERTO * .96)), .46, .5); },
  // T4: segundo nível: carrega o feixe de gravetos, devagar, e para
  (lf, f, len, c) => { const t1 = Math.max(60, na(4, 'menos')), a = P(17.8, 23.4), p = a.clone().lerp(TR, clamp(lf / t1));
    mostra('lamp1', 'lamp2', 'lamp3');
    seq(lf, f, p, lf < t1 ? ry(a, TR) : lerp(ry(a, TR), Math.PI / 4, sm((lf - t1) / 20)), [[-20, 's_walk', { loop: true, vel: .5 }], [t1, 's_idle', { loop: true, mis: 18 }]]);
    maos({ R: 'twigsbundle' });
    fogo(2); zumbiEm(ANDA_Z, P(13 + lf * .008, 24), 1.8, [], { fundo: true });
    toca('zombierand2', 30, ANDA_Z.g, 'zumbis saem da mata', -24); olha();
    camera(c, meio(p, P(19.6, 20.6), .3), faixa(zoom(lf, len, FE * 2.0, FE * 1.92))); },
  // T5: golpe que não derruba, recua e para sem fôlego
  (lf, f, len, c) => { const qg = na(5, 'golpe'), zp = de(F, FR, 1.02);
    if (lf < qg - 4) zumbiAnda(ANDA_Z, de(F, FR, 2.3), zp, lf, 1.28 / (qg - 4), 1); else zumbiEm(ANDA_Z, zp, ry(zp, F), [[qg + 8, 'z_shovestagger_2m']], { recua: .3 }); zumbiEm(LENH, P(13.5 + lf * .005, 24), 2.0, [], { fundo: true });
    seq(lf, f, F, FR, [[0, 's_idle', { loop: true }], [24, 's_breath', { loop: true, mis: 16 }], [qg - 18, 's_idleaimbat', { loop: true, mis: 14 }], [qg, 's_attackbat', { vel: .9, mis: 12 }], [qg + 21, 's_idleaimbat', { loop: true, mis: 12 }]]);
    maos(BAT);
    acao(lf, qg - 20, qg + 34, { z: 1.12, contatos: [qg + 8] });
    toca('outofbreath', 8, 'S', 'personagem puxa o ar'); toca('batSwing', qg + 2, 'S', 'taco na descida'); toca('zombiehit2', qg + 8, ANDA_Z.g, 'acerta a andarilha, que fica de pé', -13); fogo(2); olha();
    camera(c, meio(F, zp, .4), faixa(zoom(lf, len, FE * 2.34, FE * 2.26))); },
  // T6 virada: golpe, golpe (cambaleia) e empurrão que derruba
  (lf, f, len, c) => { const q1 = Math.max(16, na(6, 'golpe') - 8), q3 = Math.min(len - 44, Math.max(q1 + 70, na(6, 'quarto') - 8)), zp = de(F, FR, 1.02);
    zumbiEm(GUARDA, zp, ry(zp, F), [[q1 + 8, 'z_hitleft'], [q3 + 8, 'z_death']]);
    seq(lf, f, F, FR, [[0, 's_idleaimbat', { loop: true }], [q1, 's_attackbat', { vel: .9, mis: 12 }], [q1 + 21, 's_idleaimbat', { loop: true, mis: 12 }], [q3, 's_attackbat', { vel: .9, mis: 12 }], [q3 + 21, 's_idleaimbat', { loop: true, mis: 14 }]]);
    maos(BAT);
    acao(lf, q1 - 6, q1 + 30, { z: 1.12, contatos: [q1 + 9] }); acao(lf, q3 - 8, q3 + 36, { z: 1.12, contatos: [q3 + 8] });
    toca('zombierand3', 2, GUARDA.g, 'a zumbi avança', -18); toca('batSwing', q1 + 3, 'S', '1º golpe'); toca('zombiehit1', q1 + 9, GUARDA.g, '1º golpe, de pé', -13); toca('zombieimpact', q3 + 6, GUARDA.g, 'empurrão derruba', -13);
    camera(c, meio(F, zp, .5), faixa(zoom(lf, len, FE * 1.58, FE * 1.52)), .46, .7); },
  // T7: convite: examina o antebraço
  (lf, f, len, c) => { caido(GUARDA, de(F, FR, 1.5), 1.2, 'z_floorback'); caido(Z05, de(F, FR + .9, 1.6), .4, 'z_floorback');
    seq(lf, f, F, lerp(FR, Math.PI / 4, sm(lf / 30)), [[0, 's_idle', { loop: true }], [Math.max(10, Math.min(na(7, 'arranhão') - 20, len - 110)), 'MedicalCheck', {}]]);
    maos({}); toca('outofbreath', 6, 'S', 'puxa o ar depois da luta'); fogo(2);
    camera(c, meio(F, P(19, 21), .4), faixa(zoom(lf, len, FE * 2.4, FE * 2.3))); },
  // T8: vai até a cama, boceja e senta na beirada
  (lf, f, len, c) => { const a = P(15.3, 17.7), t1 = Math.max(60, na(8, 'sono') - 4), qs = Math.max(t1 + 50, na(8, 'cama') - 10), p = a.clone().lerp(CAMA, clamp(lf / (t1 + 10)));
    guax(lf, 20.8, 19);
    seq(lf, f, p, lf < t1 ? ry(a, CAMA) : lerp(ry(a, CAMA), Math.PI / 2, sm((lf - t1) / 20)), [[-20, 's_walk', { loop: true, vel: .68 }], [t1, 's_yawn', { mis: 24 }], [qs, 's_satchairin', { vel: .9, mis: 14 }]]);
    mostra('lamp1', 'lamp2', 'lamp3', 'livro'); maos({});
    marcar(lf, t1 - 30, qs, CAMA); acao(lf, qs - 8, qs + 54, { z: 1.3, alvo: 'corpo' });
    camera(c, meio(p, CAMA, .35), faixa(zoom(lf, len, MEIO * 1.12, MEIO * 1.02))); },
  // T9: anda até o banco de tronco, respira em pé e senta nele
  (lf, f, len, c) => { const t1 = 48, qb = Math.max(t1 + 20, na(9, 'pé') - 10), qs = Math.max(qb + 50, na(9, 'Sentado') - 6), a = P(22.6, 23.4), p = a.clone().lerp(BANCO, clamp(lf / (t1 + 8)));
    mostra('lamp1', 'lamp2', 'lamp3', 'gravetos', 'tacoTronco'); guax(lf, 25.4, 20);
    seq(lf, f, p, lf < t1 ? ry(a, BANCO) : lerp(ry(a, BANCO), 0, sm((lf - t1) / 26)), [[-20, 's_walk', { loop: true, vel: .6 }], [t1, 's_idle', { loop: true, mis: 18 }], [qb, 's_breath', { loop: true, mis: 16 }], [qs, 's_satchairin', { vel: .9, mis: 20 }]]);
    maos({});
    marcar(lf, qb, qs, BANCO); acao(lf, qs - 8, qs + 54, { z: 1.3, alvo: 'corpo' });
    toca('outofbreath', qb + 4, 'S', 'em pé puxa o ar'); toca('sigh', qs + 30, 'S', 'senta e solta o ar'); fogo(2);
    camera(c, meio(p, P(19.8, 21.3), .2), faixa(zoom(lf, len, FE * 1.62, FE * 1.5)), .5); },
  // T10: segue sentado no banco (descansar é o conselho)
  (lf, f, len, c) => { mostra('lamp1', 'lamp2', 'lamp3', 'gravetos', 'tacoTronco');
    seq(lf, f, BANCO, 0, [[-200, 's_satchairin', { vel: .9 }]]);
    maos({});
    const b0 = 24, b1 = Math.min(len - 20, b0 + 96), bebe = lf >= b0 && lf < b1;
    maos(bebe ? { R: 'waterbottle' } : {});
    if (bebe) { pose(S, { x: BANCO.x, z: BANCO.z, ry: 0, clip: ['s_satchairin', PZ.clipLen('s_satchairin') - 1, false, ['s_drink', (lf - b0) * 1.1, false]] }); PZ.apoiar(S, 0); }
    fogo(2); olha();
    camera(c, meio(BANCO, P(19.8, 21.3), .15), faixa(zoom(lf, len, FE * 1.05, FE * 1.0))); },
  // T11: o zumbi volta; termina na pose e na câmera do quadro 0 (loop)
  (lf, f, len, c) => { const t = len - 26, z0 = de(F, FR, 2.6);
    if (lf < t) zumbiAnda(Z05, z0, ZF, lf, 1.58 / t, 0); else zumbiEm(Z05, ZF, ry(ZF, F), [[len - 24, 'z_bite_start']], { fundo: true });
    seq(lf, f, F, FR, [[0, 's_idle', { loop: true }], [40, 's_breath', { loop: true, mis: 16 }], [t, 's_idleaimbat', { loop: true, mis: 18 }]]);
    maos(BAT);
    toca('zombierand2', 8, Z05.g, 'o zumbi volta a se aproximar', -20); fogo(2);
    camera(c, meio(F, ZF, .74), lerp(PERTO, GANCHO[0], sm((lf - len + 60) / 50)), .5, .34); },
];
rodar(TOMADAS.map((fn, k) => (lf, f, len, c) => { horas(k); cabeca([{ de: -99, ate: 9999, cima: 4 }], lf); fn(lf, f, len, c); }), {
  antes: f => { MAPA.atualizar?.(f); C.show?.(); mostra('lamp1', 'lamp2', 'lamp3', 'gravetos'); Z.forEach(z => z.g.visible = false); VZ.forEach(v => v.g.visible = false); GUAX.visible = false; } });
window.__E73 = { cam, THREE, S, scene, PZ, MAPA, C, P, ITENS, topo, FOGO, LAMPIAO };
