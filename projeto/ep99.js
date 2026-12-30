// EP 99 (promo) — Sorteio de 2 Project Zomboid. Dupla: o sobrevivente do canal e um amigo, noite na mata (acampamentoMata, aprovado).
// Ao fundo: zumbis vivendo sozinhos (vida), fogueira, lampiões e um guaxinim. Roteiro: roteiros/promo-sorteio.md.
import { THREE, PZ, S, Z, scene, U, lamps, pose, cam } from './engine.js';
import { camOn, sombras, umaLuz, enfeita } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, prepara, seq as seqKit, maos, hora, luz, som, cenario, sm, mundoDoJogo, zumbiEm, zumbiAnda, impacto, poe, bichoDoJogo, lampiao, expr, ESC, TAM_K, tamanho, PLANO, encosta } from './tomada.js';
import { firme, cabeca } from './firme.js';
import { vida, preparaElenco } from './elenco.js';
import { zumbiDoTraje, vestidoCom } from './extra/zumbis.js';
import { acao } from './edicao.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
const CLIPES = ['s_idle', 's_walk', 's_walkbat', 's_idlebat', 's_attackbat', 's_idleaimbat', 's_runbat', 's_idle_heavybreathing_bat', 's_breath', 's_satchairin', 's_thumbsup', 's_emotecomehere', 's_emotewavehi', 's_emoteyes', 's_emoteclap', 's_lootmid', 's_lootlow'];
prepara(...CLIPES);
await preparaElenco(...CLIPES);
await PZ.addClips('z_idle', 'z_walk', 'z_walk2', 'z_walk3', 'z_hit', 'z_bite_start', 'z_shovestagger_2m', 'z_death');

// ---------- lugar (mesmo do EP73) ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/acampamentoMata.cena.json');
delete CENA.camera; delete CENA.clima; CENA.encaixe = true; CENA.paredes = [];
CENA.objetos = CENA.objetos.filter(o => !(/^vegetacao\.arvore/.test(o.item) && o.x + o.z > 36));
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['g4', 'g7', 'g8', 'g9', 'g10', 'g16', 'g27', 'g74', 'g81', 'g90'].includes(o.uid));
CENA.objetos.forEach(o => { if (o.uid === 'g12') Object.assign(o, { x: 19.0, z: 19.6 }); if (o.uid === 'g3') Object.assign(o, { x: 17.2, z: 15.2 }); if (o.item === 'objeto.mug_metal') Object.assign(o, { x: 19.3, z: 20.1 }); });
[['objeto.largebranch', 15.3, 23.6, 0], ['objeto.largebranch', 18.2, 24.6, 70], ['objeto.largebranch', 13.4, 18.6, 140], ['objeto.flatstone', 16.0, 24.2, 0], ['objeto.flatstone', 15.0, 19.4, 30], ['objeto.twologsstack', 13.0, 24.2, 20]]
  .forEach(([item, x, z, g], i) => CENA.objetos.push({ uid: 'amb' + i, item, categoria: 'objeto', x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, g, 0] }));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);
C.G.updateMatrixWorld(true);
enfeita(C, [X0 + 9, Z0 + 17, X0 + 25, Z0 + 28], { n: 260, seed: 99, esc: null, livre: (i, j) => { const x = i - X0, z = j - Z0; return Math.hypot(x - 16.6, z - 21.6) < 1.8 || Math.hypot(x - 19.4, z - 22.6) < 2.2; } });
C.G.updateMatrixWorld(true);

// ---------- elenco ----------
const AM = await vestidoCom(['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_ArmyBoots'], scene, { hair: 'short', hairColor: '#171310' });
const ELENCO = [['Fisherman_M', 31], ['Hobbo_F', 12], ['Woodcut_M', 7], ['Ranger_F', 23], ['Fisherman_M', 5]];
const VZ = await Promise.all(ELENCO.map(([t, seed]) => zumbiDoTraje(t, scene, { seed })));
const [ZA, ZB, ...FUNDO] = VZ;
for (const h of [AM, ...VZ]) { h.g.visible = false; umaLuz(h.g); sombras(h.g); }
const GUAX = bichoDoJogo('A_raccoon'); umaLuz(GUAX);

// taco e lata do amigo: malhas do jogo presas na mão dele
const IDX = (await import('./assets/pz/itens/_index.js')).default;
for (const c of new Set(['baseballbat', 'canopen'].map(n => IDX[n]?.cat).filter(Boolean))) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
await PZ.addModelos((await import('./assets/pz/armas_mao.js')).default);
const naMaoAm = nome => { const me = PZ.propMesh(nome); if (PZ.desvira) me.geometry = PZ.desvira(me.geometry); me.geometry.computeBoundingBox(); const s = me.geometry.boundingBox.getSize(new THREE.Vector3());
  me.scale.multiplyScalar(tamanho(nome) / Math.max(s.x, s.y, s.z) / 1.94); const g = new THREE.Group(); g.add(me); PZ.attach(AM, 'Bip01_Prop1', g); g.visible = false; return g; };
const AM_TACO = naMaoAm('baseballbat'), AM_LATA = naMaoAm('canopen');
const segura = o => { AM_TACO.visible = o === 'taco'; AM_LATA.visible = o === 'lata'; };

umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g); mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G);
luz({ estacao: 'outono', ganho: 2.1 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
const porUid = u => { let a = null; scene.traverse(o => { if (!a && o.userData.uid === u) a = o; }); return a; };
const FOGO = porUid('g11'), LAMPIAO = porUid('g6');
if (FOGO) lampiao(FOGO, { item: 'fogueira', raio: 6, brilho: { x: P(19.6, 20.6).x, y: .35, z: P(19.6, 20.6).z, tam: .9 } });
if (LAMPIAO) lampiao(LAMPIAO, { id: 'objeto.lantern_hurricane', desde: 19 });
// lampiões no chão: rosto e roupa legíveis à noite
const LAMPS = [[17.2, 23.8], [14.2, 22.8], [21.8, 23.6]].map(([x, z], i) => { const m = PZ.itemModel('lantern_hurricane', 'lantern_hurricane'), g = new THREE.Group(); const t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()); m.scale.multiplyScalar(tamanho('lantern_hurricane') * TAM_K / Math.max(t.x, t.y, t.z)); g.add(m); scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true); g.position.y -= new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = 'lamp' + i; umaLuz(g); sombras(g); lampiao(g, { id: 'lamp' + i, desde: 19 }); return g; });
if (!LAMPS.length) throw new Error('sem lampião');

// ---------- ajudas ----------
const FE = PLANO.fechado, FR = Math.PI * .62;
const de = (p, a, d) => p.clone().addScaledVector(new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), d);
const ry = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
// perto o bastante para ler rosto e golpe (retenção): PERTO aperta todos os planos
const PERTO = .78, camera = (c, p, h, sy = .5, k = 0) => camOn(c, p.x - k, p.z + k, h * PERTO, sy);
const toca = (id, q, causa, motivo, db = -15) => som(id, { q, causa, motivo, db });
const fogo = q => toca('campfire', q, FOGO || 'fogueira', 'fogueira acesa', -20);
// amigo: trechos [quadro, clipe, {vel, loop}] com mistura de 8 quadros
const amigo = (lf, p, r, segs) => { let i = segs.length - 1; while (i > 0 && segs[i][0] > lf) i--;
  const q = ([t, clip, o = {}], l) => { const n = PZ.clipLen(clip) || 30, v = (l - t) * (o.vel ?? .8); return o.loop ? ((v % (n - 1)) + n - 1) % (n - 1) : clamp(v, 0, n - 1); };
  const s = segs[i], w = i ? sm((lf - s[0]) / 8) : 1, c = [s[1], q(s, lf), !!s[2]?.loop];
  if (w < 1) c.push(null, [segs[i - 1][1], q(segs[i - 1], lf), !!segs[i - 1][2]?.loop, 1 - w, 0]);
  AM.posClip = null; pose(AM, { x: p.x, z: p.z, ry: r, clip: c }); AM.g.scale.setScalar(ESC); AM.g.visible = true; PZ.apoiar(AM, 0); };
const L = { loop: true };
const guax = (lf, a, b, len) => { const p = a.clone().lerp(b, clamp(lf / len)); poe(GUAX, p, ry(a, b), 'raccoon_walk', lf * .9); };
// zumbis ao fundo, vivendo sozinhos o vídeo inteiro (relógio do vídeo)
const fundo = (lf, f, area, longe) => vida(lf, f, { zumbis: FUNDO, semente: 9, area: { x0: P(area[0], 0).x, x1: P(area[1], 0).x, z0: P(0, area[2]).z, z1: P(0, area[3]).z }, longe });

const F = P(16.6, 21.6), ZF = de(F, FR, .98), H0 = de(F, FR + Math.PI, .7), HB = de(H0, FR + Math.PI, .95);
const AREA = [11.0, 14.0, 16.5, 20.0], LONGE = { x: F.x, z: F.z, r: 3 };
const FOGO_S = P(18.7, 22.4), FOGO_A = P(19.9, 23.0), FIM_A = P(19.7, 21.3), BANCO = P(21.38, 22.55);
const AREA2 = AREA, LONGE2 = { x: FOGO_A.x, z: FOGO_A.z, r: 3.4 };
const TACO = { R: 'baseballbat' };

const TOMADAS = [
  // T0 gancho: golpe logo no 1º segundo; o amigo chega correndo e acerta o que vinha por trás
  (lf, f, len, c) => { const h1 = 14, h3 = 48, h2 = 62;
    zumbiEm(ZA, ZF, ry(ZF, F), [[-20, 'z_bite_start'], [h1, 'z_shovestagger_2m'], [h3, 'z_shovestagger_2m']], { fundo: true, recua: .3 });
    seqKit(lf, f, F, FR, [[-12, 's_idle', L], [h1 - 7, 's_attackbat', { vel: .9, mis: 14 }], [h1 + 18, 's_idle', { loop: true, mis: 18 }], [h3 - 9, 's_attackbat', { vel: .8, mis: 26 }], [h3 + 18, 's_idle', { loop: true, mis: 18 }]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos(TACO); segura('taco');
    const a0 = P(13.2, 23.4), t = 40, pa = a0.clone().lerp(H0, clamp(lf / t));
    amigo(lf, pa, lf < t ? ry(a0, H0) : lerp(ry(a0, H0), FR - Math.PI, sm((lf - t) / 10)), [[0, 's_runbat', L], [t, 's_idlebat', L], [h2 - 9, 's_attackbat', { vel: .9 }], [h2 + 18, 's_idlebat', L]]);
    if (lf < h2) zumbiAnda(ZB, de(HB, FR + Math.PI, .9), HB, lf, .9 / h2, 1); else zumbiEm(ZB, HB, FR, [[h2, 'z_death']]);
    fundo(lf, f, AREA, LONGE);
    toca('batSwing', h3 - 5, 'S', 'taco'); toca('zombiehit1', h3 + 1, ZA.g, 'acerta de novo', -12); toca('batSwing', h1 - 5, 'S', 'taco'); toca('zombiehit1', h1 + 1, ZA.g, 'acerta', -12); toca('batSwing', h2 - 5, AM.g, 'taco do amigo'); toca('zombiehit1', h2 + 1, ZB.g, 'o amigo acerta', -12); fogo(2);
    const k = impacto(lf, [h1, h3], ZF, { dir: FR }) * impacto(lf, h2, HB, { dir: FR + Math.PI });
    camera(c, meio(F, ZF, .5).lerp(H0, sm((lf - 20) / 55) * .4), lerp(FE * 1.6, FE * 1.5, sm(lf / 30)) * k, .52); },
  // T1: costas com costas, golpes alternados
  (lf, f, len, c) => { const hs = [16, 76], ha = [32, 70, 108];
    zumbiEm(ZA, ZF, ry(ZF, F), [[hs[0], 'z_shovestagger_2m'], [hs[1], 'z_death']]);
    zumbiEm(ZB, HB, FR, [[ha[0], 'z_shovestagger_2m'], [ha[1], 'z_shovestagger_2m'], [ha[2], 'z_death']]);
    seqKit(lf, f, F, FR, [[0, 's_idle', L], ...hs.flatMap(h => [[h - 9, 's_attackbat', { vel: .8, mis: 26 }], [h + 24, 's_idle', { loop: true, mis: 20 }]])], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos(TACO); segura('taco');
    amigo(lf, H0, FR - Math.PI, [[0, 's_idlebat', L], ...ha.flatMap(h => [[h - 9, 's_attackbat', { vel: .9 }], [h + 18, 's_idlebat', L]])]);
    fundo(lf, f, AREA, LONGE);
    hs.forEach(t => { toca('batSwing', t - 5, 'S', 'taco'); toca('zombiehit1', t + 1, ZA.g, 'acerta', -12); }); ha.forEach(t => { toca('batSwing', t - 5, AM.g, 'taco do amigo'); toca('zombiehit1', t + 1, ZB.g, 'acerta', -12); });
    const k = impacto(lf, hs, ZF, { dir: FR }) * impacto(lf, ha, HB, { dir: FR + Math.PI });
    acao(lf, 4, len - 4, { contatos: [...hs, ...ha].sort((a, b) => a - b) });
    camera(c, meio(F, H0, .5), zoom(lf, len, FE * 1.5, FE * 1.45) * k, .5); },
  // T2: os dois andam até a fogueira
  (lf, f, len, c) => { const t = len - 26, a = P(15.6, 22.6), b = P(16.5, 21.5), ps = a.clone().lerp(FOGO_S, clamp(lf / t)), pa = b.clone().lerp(FIM_A, clamp(lf / t));
    seqKit(lf, f, ps, lf < t ? ry(a, FOGO_S) : lerp(ry(a, FOGO_S), ry(FOGO_S, FIM_A), sm((lf - t) / 14)), [[-31, 's_walk', { loop: true, vel: .75 }], [t, 's_idle', { loop: true, mis: 14 }]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos({}); segura('taco');
    amigo(lf, pa, lf < t ? ry(b, FIM_A) : lerp(ry(b, FIM_A), ry(FIM_A, FOGO_S), sm((lf - t) / 14)), [[-20, 's_walk', L], [t, 's_idle', L]]);
    fundo(lf, f, AREA2, LONGE2); fogo(2);
    camera(c, meio(ps, pa, .5).lerp(P(19.4, 21.8), .1), zoom(lf, len, FE * 2.75, FE * 2.6), .5); },
  // T3: ele senta no tronco; o amigo chama para a câmera e acena
  (lf, f, len, c) => { seqKit(lf, f, BANCO, Math.PI / 2, [[0, 's_satchairin', { vel: .9 }]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos({}); segura(null); const p = P(20.75, 23.15);
    amigo(lf, p, Math.PI / 4, [[0, 's_idle', L], [24, 's_emotecomehere', { vel: .8 }], [70, 's_emotewavehi', { vel: .8 }]]);
    fundo(lf, f, AREA2, LONGE2); guax(lf, P(22.2, 23.9), P(22.7, 23.4), len); fogo(2); expr({ olha: 'camera', peso: .8 });
    camera(c, meio(BANCO, p, .5), zoom(lf, len, FE * 1.32, FE * 1.24), .52); },
  // T4: um pra cada: os dois de lata na mão, joinha e palmas
  (lf, f, len, c) => { const ps = P(19.75, 22.85), pa = P(20.4, 22.2);
    seqKit(lf, f, ps, Math.PI / 4, [[0, 's_idle', L], [30, 's_thumbsup', { vel: .8 }]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos({ L: 'canopen' }); segura('lata');
    amigo(lf, pa, Math.PI / 4, [[0, 's_idle', L], [46, 's_emoteyes', { vel: .8 }]]);
    fundo(lf, f, AREA2, LONGE2); fogo(2); expr({ olha: 'camera', peso: .9 });
    camera(c, meio(ps, pa, .5), zoom(lf, len, FE * .95, FE * .9), .56); },
  // T5: o amigo cuida da fogueira, ele vigia a mata
  (lf, f, len, c) => { const ps = P(18.9, 21.9), pa = P(20.0, 21.3); // vigia de 3/4 para a câmera
    seqKit(lf, f, ps, 0, [[0, 's_idlebat', L]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos(TACO); segura(null);
    amigo(lf, pa, ry(pa, P(19.6, 20.6)), [[0, 's_lootlow', L]]);
    fundo(lf, f, AREA2, LONGE2); fogo(2);
    camera(c, meio(ps, pa, .5), zoom(lf, len, FE * 1.82, FE * 1.74), .5); },
  // T6: os zumbis voltam; os dois se armam e o quadro termina como o 1º (loop)
  (lf, f, len, c) => { const t = len - 34, h = len - 44, z0 = de(F, FR, 2.8);
    if (lf < t) zumbiAnda(ZA, z0, ZF, lf, 1.75 / t, 0); else zumbiEm(ZA, ZF, ry(ZF, F), [[h, 'z_shovestagger_2m']], { fundo: true, recua: .3 });
    seqKit(lf, f, F, FR, [[0, 's_idle', L], [30, 's_breath', { loop: true, mis: 16 }], [h - 9, 's_attackbat', { vel: .8, mis: 26 }], [h + 22, 's_idle', { loop: true, mis: 20 }]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos(TACO); segura('taco');
    const a0 = P(13.2, 23.4), pa = H0.clone().lerp(a0, sm((lf - len + 36) / 36));
    amigo(lf, pa, lf < len - 36 ? FR - Math.PI : ry(a0, H0), [[0, 's_idlebat', L], [len - 36, 's_runbat', L]]);
    fundo(lf, f, AREA, LONGE); toca('batSwing', h - 5, 'S', 'taco'); toca('zombiehit1', h + 1, ZA.g, 'acerta', -12); toca('zombierand2', 6, ZA.g, 'gemido', -18); fogo(2);
    camera(c, meio(F, ZF, .5), lerp(FE * 1.62, FE * 1.55, sm((lf - len + 60) / 58)), .52); },
];
const HORAS = [[21.5, 21.52], [21.53, 21.56], [21.58, 21.61], [21.63, 21.66], [21.68, 21.7], [21.72, 21.74], [21.76, 21.78]];
rodar(TOMADAS.map((fn, k) => (lf, f, len, c) => { hora(...HORAS[k]); cabeca([{ de: -99, ate: 9999, cima: 5 }], lf); fn(lf, f, len, c); }), {
  antes: () => { MAPA.atualizar?.(); C.show?.(); Z.forEach(z => z.g.visible = false); VZ.forEach(v => v.g.visible = false); AM.g.visible = false; GUAX.visible = false; segura(null); } });
window.__E99 = { cam, THREE, S, scene, PZ, MAPA, AM };
