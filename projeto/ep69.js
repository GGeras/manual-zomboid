// EP 69 — O ovo que nunca vira pintinho — cenas 3D. Roteiro: roteiros/ep69-ovo-pintinho.md; decupagem: ep69.tomadas.json (13 tomadas).
// Lugar: o mapa da fazenda do Sandbox — cercado das aves (x 36–44, z 25–32), roça (x 38–52, z 3–15) e cozinha da casa (x 8–15, z 2–10). Manhã de verão.
import { THREE, PZ, S, scene, U } from './engine.js';
import { lamps } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { horda as grupo } from './combate.js';
import { rodar, palavra, prepara, seq as seqKit, encosta, maos, mostra as palma, hora, luz, som, cenario, sm, mundoDoJogo, poe, lampiao, bichoDoJogo, zumbiAnda, zumbiEm, tamanho, TAM_K, PLANO } from './tomada.js';
import { firme, contatos, cabeca } from './firme.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_lootmid', 's_lootlow', 's_loothigh', 's_forage', 's_petchicken', 's_petchicken_chick', 's_emoteundecided', 's_emoteyes', 's_emotespooked', 's_emotefollowme', 's_emoteno', 's_thumbsup', 's_emotewavehi', 'z_walk2', 'z_fenceclaw', 'z_doorbang', 'z_idle');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/fazenda.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;
// saem os bichos (entram pelo kit), o peru, os ovos soltos, a caixa de ovos e o mato de dentro da cozinha
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['l22', 'l23', 'l152', 'l153', 'l410'].includes(o.uid) && !/furniture_shelving_01_42|furniture_storage_01_54/.test(o.item));
// bancadas de desenho viram mesa 3D (item em cima assenta no tampo, como no EP68); o cesto sai de trás dele na roça
CENA.objetos.forEach(o => { if (['l9', 'l10', 'l14'].includes(o.uid)) o.item = 'movel.carpentry_02_21'; if (o.uid === 'l253') Object.assign(o, { x: 43.6, z: 13.4 }); });
// lenha e peças soltas na frente da cozinha, e o que ficava na mesa sem tampo
CENA.objetos = CENA.objetos.filter(o => !['l5', 'l6', 'l7', 'l31', 'l33', 'l34', 'l20', 'l21', 'l257'].includes(o.uid) && !(/lantern_hurricane/.test(o.item) && o.x <= 20));
CENA.objetos.forEach(o => { if (o.item === 'vegetacao.plantio_Potatoes_6') o.item = 'vegetacao.plantio_Potatoes_4'; });
const extra = (uid, item, x, z) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1 });
extra('e69fardo', 'objeto.haybale_ground', 43.4, 26.4);
extra('e69janela', 'movel.fixtures_windows_01_24', 12, 2); CENA.objetos.at(-1).rot = 1;
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);
C.G.updateMatrixWorld(true);
// pilhas de fardo de longe: liam como item solto
C.G.traverse(o => { const n = String(o.userData.item || o.name); if (n === 'haybale_ground' && new THREE.Box3().setFromObject(o, true).max.x - X0 < 40) o.visible = false;  });
const RAIO = new THREE.Raycaster();
const topo = (x, z, max = 1.3) => { RAIO.set(P(x, z, max), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(C.G, true).find(i => i.object.visible && i.object.isMesh); return h ? Math.max(0, h.point.y) : 0; };

// ---------- itens (malhas do jogo) ----------
const LOTES = { Food: ['haytuft'], Memento: ['doll', 'photo_old1'], Container: ['cookiejar'], Household: ['alarmclock'], Avulso: ['lamp'], Duck: ['keyring_rubberduck'], AnimalPart: ['chicken_feather'] };
for (const [l, n] of Object.entries(LOTES)) { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {};
const poeItem = (uid, malha, x, z, o = {}) => { const m = PZ.itemModel(malha);
  const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z);
  if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else { const alvo = TAM.itens[malha] || TAM.models[malha]; if (alvo) m.scale.setScalar(alvo / mx); }
  g.add(m); g.rotation.y = (o.giro || 0) * Math.PI / 180; scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true);
  const y = o.y ?? topo(x, z); g.position.y += y - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); g.visible = false; ITENS[uid] = g; return g; };
// cercado
poeItem('ovoVelho', 'egg', 39.9, 27.4, { y: 0 }); poeItem('ovoChao', 'egg', 41.2, 27.4, { y: 0 }); poeItem('ovoSo', 'egg', 42.6, 28.8, { y: 0 });
poeItem('ninho1', 'egg', 37, 26.6, { y: .04 }); poeItem('ninho2', 'egg', 37.1, 26.6, { y: .04 });
poeItem('pena1', 'chicken_feather', 37.8, 28.6, { y: 0, giro: 40 }); poeItem('pena2', 'chicken_feather', 39.4, 28.2, { y: 0, giro: 130 }); poeItem('pena3', 'chicken_feather', 40.2, 27.8, { y: 0, giro: 250 });
poeItem('feno', 'haytuft', 43.2, 26.9, { y: 0 }); poeItem('fenoNinho', 'haytuft', 37.4, 27.6, { y: 0, giro: 70 }); poeItem('fenoCocho', 'haytuft', 41, 26.2); ITENS.fenoCocho.position.y += .04;
poeItem('boneca', 'doll', 43.4, 26.4, { giro: 30 }); ITENS.boneca.position.y -= .06;
// cozinha
poeItem('pote', 'cookiejar', 10.9, 2.1); poeItem('lamp', 'lamp', 10.3, 2); poeItem('chaveiro', 'keyring_rubberduck', 11.2, 2.3);
poeItem('relogio', 'alarmclock', 12.3, 5.9); poeItem('foto', 'photo_old1', 11.8, 6.2, { giro: 20 });
const COZ = ['pote', 'lamp', 'chaveiro', 'relogio', 'foto'], BASE = [...COZ];
const PENAS = ['pena1', 'pena2', 'pena3'];
// o que fica no cercado em toda tomada de fora (continuidade)
const CERC = [...PENAS, 'fenoNinho', 'boneca'];
const mostra = (...l) => { const V = new Set(l.flat()); for (const [k, g] of Object.entries(ITENS)) g.visible = V.has(k); };

// contorno da Zona de Criação (marca de vídeo, T2): quatro faixas no chão, por dentro da tela
const ZONA = new THREE.Group(), MZ = new THREE.MeshBasicMaterial({ color: '#f2c94c', transparent: true, opacity: 0, depthWrite: false });
[[40, 25.2, 7.8, .14], [40, 32, 7.8, .14], [36.1, 28.6, .14, 6.8], [43.9, 28.6, .14, 6.8]].forEach(([x, z, w, d]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), MZ); m.rotation.x = -Math.PI / 2; m.position.copy(P(x - .5, z - .5, .03)); ZONA.add(m); });
scene.add(ZONA); ZONA.userData.uid = 'efeito.zona';

// ---------- bichos ----------
const bicho = (m, raca) => { const g = bichoDoJogo(m, raca); umaLuz(g); return g; };
const H1 = bicho('A_hen'), H2 = bicho('A_hen', 'leghorn'), GALO = bicho('A_rooster'), P1 = bicho('A_chick'), P2 = bicho('A_chick'), P3 = bicho('A_chick');
const BICHOS = [H1, H2, GALO, P1, P2, P3];
const ry = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// bicho parado, ciscando, olhando para um ponto
const cisca = (g, tipo, x, z, olha, lf, k = 0) => poe(g, P(x, z), ry(P(x, z), olha), tipo + (Math.floor((lf + k) / 75) % 2 ? '_idle' : '_eat'), (lf + k) * .7);
// bicho andando de a até b entre t0 e t1; depois cisca
const vai = (g, tipo, a, b, t0, t1, lf) => { const k = clamp((lf - t0) / (t1 - t0)), p = a.clone().lerp(b, k); poe(g, p, ry(a, b), tipo + (k > 0 && k < 1 ? '_walk' : '_eat'), lf * .8); };

// ---------- zumbis ----------
const CERCA = await grupo(['zumbi.traje_farmer_m', 'zumbi.05', 'zumbi.traje_redneck_f'], { seed: 69 });
const CERCA2 = await grupo(['zumbi.02', 'zumbi.10'], { seed: 70 });
const JANELA = await grupo(['zumbi.traje_farmer_m', 'zumbi.11'], { seed: 71 });
// chegam andando do lado de fora da tela sul e arranham
const naTela = (Z, lf, k0 = 0) => Z.forEach((z, i) => { const x = 37.6 + i * 2.6, chega = 40 + i * 25, t = k0 + lf;
  if (t < chega) zumbiAnda(z, P(x, 34.2 + (chega - t) * .02), P(x, 33.6), 0, .02, i); else zumbiEm(z, P(x, 33.6), Math.PI, [[-k0, 'z_fenceclaw']], { fundo: true }); });
const naJanela = lf => { zumbiEm(JANELA[0], P(11.7, .7), 0, [[-20, 'z_doorbang'], [70, 'z_doorbang'], [160, 'z_doorbang']], { fundo: true }); zumbiEm(JANELA[1], P(12.5, .6), 0, [[30, 'z_doorbang'], [120, 'z_doorbang']], { fundo: true }); };

umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: .95 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
lampiao(ITENS.lamp, { id: 'objeto.lamp', desde: 0 });

// ---------- ajudas ----------
const SOIS = scene.children.filter(l => l.isDirectionalLight), dentro = () => SOIS.forEach(l => { l.castShadow = false; });
const FRENTE = Math.PI / 4, { fechado: FE } = PLANO;
const PERTO = FE, MEIO = FE * 1.35, ABERTO = FE * 1.8, LONGE = FE * 2.5;
// salto de tomada deixava a malha do personagem com o esqueleto do quadro anterior (sumia no 1º quadro): atualizar antes de desenhar
const camera = (c, p, h, sy = .46) => { camOn(c, p.x, p.z, h, sy); S.g.updateMatrixWorld(true); S.g.traverse(o => { if (o.isSkinnedMesh) { o.computeBoundingSphere?.(); o.skeleton.update(); } }); };
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const vira = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(clamp(k));
const PE = (clip, x, z, y, r, mao) => encosta(clip, P(x, z, y), { ry: r, mao }).p;
const CONT = { Loot: [64, 's_lootmid'], 'Loot:low': [19, 's_lootlow'] };
firme({ s_lootmid: 4, s_lootlow: 3, s_forage: 3, s_emoteyes: 2, s_emoteno: 2, s_thumbsup: 2, s_emotewavehi: 2, s_emotespooked: 2 }, { s_lootmid: .4, s_lootlow: .4 }, []);
const seq = (lf, f, p, r, segs) => { const L = []; segs.forEach(([t, n, op = {}]) => { if (op.alvo) { const [k, clip] = CONT[n]; L.push({ q: t + (k - (op.q0 || 0)) / op.vel, clip, mao: op.mao, alvo: op.alvo, antes: op.antes ?? 24, fica: op.fica ?? 8, depois: op.depois ?? 20 }); } }); contatos(L, lf);
  const S2 = segs.filter((x, i) => !(x[1] === 's_idle' && segs[i + 1] && segs[i + 1][0] <= x[0] + 10));
  return seqKit(lf, f, p, r, S2, { novo: true, semGesto: true, semGiro: true, ancora: true }); };
const pega = (n, q, alvo, mao, o = {}) => { const vel = o.vel ?? 1, q0 = o.q0 ?? (n === 'Loot:low' ? 0 : 30); return [[Math.max(0, Math.round(q - (CONT[n][0] - q0) / vel)), n, { vel, q0, mis: n === 'Loot:low' ? 26 : 16, alvo, mao, depois: 26, ...o }], [q + (o.segura ?? 14), 's_idle', { mis: 24, loop: true }]]; };
const PARADO = [0, 's_idle', { loop: true }];
// anda de a até b entre 0 e t1; a direção final é `fim`
const passo = (lf, a, b, t1, fim) => ({ p: a.clone().lerp(b, clamp(lf / t1)), r: lf < t1 ? ry(a, b) : vira(ry(a, b), fim, (lf - t1) / 16) });
const ANDA = [0, 's_walk', { loop: true, vel: .9 }];
// balança o ovo perto do ouvido (T0, T8): a palma sobe e treme
const sacode = (lf, de, ate, alto = .18) => { const w = sm((lf - de) / 10) * sm((ate - lf) / 10); palma({ mao: 'L', alt: alto * w + Math.sin(lf * .9) * .025 * w, lado: .36 + .06 * w, frente: .14 - .08 * w }); };
const na = (k, w) => palavra(k, w);
const olhaOvo = P(37.7, 28.6);

const TOMADAS = [
  // T0 gancho: ovo na palma, sacode perto do ouvido; galinha e galo atrás
  (lf, f, len, c) => { hora(7.2, 7.25); const t = na(0, 'galinha'), a = P(37.7, 28.8), b = P(37.95, 28.3);
    mostra(BASE, PENAS, 'ninho1', 'ninho2', 'fenoNinho'); const E = { p: meio(a, b, sm((lf - t) / 30)), r: vira(FRENTE, ry(a, P(38.4, 27.4)), (lf - na(0, 'E o erro')) / 24) };
    if (lf < 36) sacode(lf, -12, 36, .18); else palma({ mao: 'L' });
    seq(lf, f, E.p, E.r, [[0, 's_emoteundecided', { vel: .9 }], [t, 's_walk', { loop: true, vel: .5 }], [t + 30, 's_idle', { loop: true, mis: 14 }]]);
    maos({ L: 'egg' });
    vai(H1, 'hen', P(39, 26.9), P(38.4, 27.5), 0, len, lf); vai(GALO, 'rooster', P(36.2, 27.8), P(36.8, 27.2), 0, len, lf); vai(H2, 'hen', P(40.4, 26.2), P(39.4, 26.4), 0, len, lf);
    camera(c, meio(E.p, P(37.9, 28), .2 * sm(lf / len)), zoom(lf, len, PERTO * .6, PERTO * 1.12), .48); },
  // T1: guarda o ovo, coleta um do ninho; galinha sozinha × galinha com galo
  (lf, f, len, c) => { hora(7.35, 7.4); const g = 20, q = Math.max(g + 40, na(1, 'galinha') + 16), ts = na(1, 'cruzou') - 8, p = PE('s_lootmid', 37.0, 27.45, .72, Math.PI * .75, 'R');
    mostra(BASE, CERC, lf < q ? ['ninho1'] : [], 'ninho2');
    if (lf > q + 16 && lf < q + 70) palma({ mao: 'R', peso: sm((lf - q - 16) / 12) * sm((q + 70 - lf) / 12), alt: .2 });
    seq(lf, f, p, lf < q ? vira(FRENTE, Math.PI * .75, (lf - q + 42) / 14) : vira(Math.PI * .75, FRENTE, (lf - q - 14) / 20), [PARADO, ...pega('Loot', q, P(37.0, 27.45, .72), 'R', { q0: 40, segura: 14 }), [q + 34, 's_emoteundecided', { vel: 1, mis: 14 }], [Math.min(Math.max(q + 70, ts), len - 64), 's_emoteyes', { vel: 1.1, mis: 14 }]]);
    maos({ L: 'egg' }, [{ q: g, mao: 'L', larga: 'egg' }, { q, mao: 'R', pega: 'egg' }]);
    cisca(H2, 'hen', 36.9, 29.3, P(36, 31), lf); cisca(H1, 'hen', 38.8, 28.5, P(39.6, 27.6), lf, 40); cisca(GALO, 'rooster', 39.5, 27.6, P(38.8, 28.5), lf, 20);
    som('player_farming_grab_eggs_start_01', { q, causa: 'S', motivo: 'coleta o ovo do ninho', db: -16 });
    camera(c, meio(p, P(39, 28.4), .45), zoom(lf, len, ABERTO * 1.04, ABERTO)); },
  // T2: atravessa o cercado, o contorno da zona acende, acaricia o galo (visto do alto)
  (lf, f, len, c) => { hora(7.5, 7.55); const t1 = 58, a = P(37.8, 28.8), galo = P(40.2, 29.2), b = P(39.35, 29.2), E = passo(lf, a, b, t1, ry(b, galo));
    mostra(BASE, CERC, 'ninho2'); const g = na(2, 'mesma'); cabeca([{ de: t1, ate: 9999, cima: 22 }], lf);
    seq(lf, f, E.p, E.r, [ANDA, [t1 - 20, 's_petchicken', { loop: true, mis: 30, vel: .9 }]]);
    maos({ R: 'egg' }, [{ q: Math.min(g, t1 - 10), mao: 'R', larga: 'egg' }]);
    poe(GALO, galo, ry(galo, b), 'rooster_idle', lf * .6); cisca(H1, 'hen', 41.3, 28.3, galo, lf); cisca(H2, 'hen', 38.6, 30.4, galo, lf, 40);
    MZ.opacity = .85 * sm((lf - na(2, 'Zona de Criação') + 6) / 12);
    naTela(CERCA, lf);
    som('player_pet_chicken_02', { q: t1 + 20, causa: 'S', motivo: 'o carinho no galo', db: -16 }); 
    camera(c, P(40, 29.4), zoom(lf, len, LONGE * 1.22, LONGE * 1.18), .57); },
  // T3: pega feno no fardo, leva ao cocho, olha o ovo velho
  (lf, f, len, c) => { hora(7.75, 7.82); const q1 = 30, q2 = 132, w0 = 52, w1 = q2 - 15, t3 = 196;
    const hay = P(43.2, 26.9), A = P(42.65, 27.2), B = P(40.35, 26.7), D = P(41.5, 27.9), OLHA = P(39.9, 27.4), rA = ry(A, hay), rB = ry(B, P(41.1, 26.3));
    cabeca([{ de: -9, ate: 70, cima: 22 }], lf);
    mostra(BASE, CERC, lf < q1 ? ['feno'] : [], lf >= q2 ? ['fenoCocho'] : [], 'ninho2', 'ovoVelho', 'ovoChao');
    let p = A, r = vira(rA, FRENTE, (lf - q1 - 4) / 18);
    if (lf >= w0) { p = meio(A, B, sm((lf - w0) / (w1 - w0 - 2))); r = lf < w1 ? vira(FRENTE, ry(A, B), (lf - w0) / 14) : vira(ry(A, B), rB, (lf - w1) / 14); }
    if (lf >= t3) r = vira(rB, ry(B, OLHA), (lf - t3) / 18);
    seq(lf, f, p, r, [[-10, 's_forage', { loop: true, vel: .9 }], [w0, 's_walk', { loop: true, vel: .9, mis: 24 }],
      [w1, 's_lootlow', { mis: 28 }], [q2 + 16, 's_idle', { loop: true, mis: 30 }]]);
    maos({}, [{ q: q1, mao: 'R', pega: 'haytuft' }, { q: q2, mao: 'R', larga: 'haytuft' }]);
    cisca(GALO, 'rooster', 41.45, 25.6, P(41, 26), lf); cisca(H1, 'hen', 42.1, 26.6, P(41, 26), lf, 40); H2.visible = false;
    naTela(CERCA, lf, 200); zumbiAnda(CERCA[0], P(45.3, 24.6), P(45.3, 29.4), lf, .02, 0);
    som('animal_chicken_foley_idle_peck_02', { q: q2 + 46, causa: GALO, motivo: 'as aves comem', db: -18 });
    camera(c, meio(p, P(41.5, 27.6), .35), zoom(lf, len, ABERTO * .91, ABERTO * .91)); },
  // T4: pega o ovo do chão e examina contra o sol
  (lf, f, len, c) => { hora(7.98, 8.03); const q = 30, p = P(39.9, 27.95), r0 = ry(p, P(39.9, 27.4)), ts = len + 30;
    mostra(BASE, CERC, lf < q ? ['ovoVelho'] : [], 'ovoChao', 'ninho2');
    const E = lf < ts ? { p, r: vira(r0, FRENTE, (lf - q - 14) / 20) } : { p: meio(p, P(38.6, 28.3), sm((lf - ts) / 36)), r: vira(FRENTE, ry(p, P(38.6, 28.3)), (lf - ts) / 14) };
    if (lf > q + 18 && lf < ts) palma({ mao: 'R', peso: sm((lf - q - 18) / 14) * sm((ts - lf) / 12), alt: .22 });
    seq(lf, f, E.p, E.r, [[-10, 's_forage', { loop: true, vel: .9 }], [q + 4, 's_idle', { loop: true, mis: 22 }], [q + 40, 's_emoteundecided', { vel: .9, mis: 14 }], [ts, 's_walk', { loop: true, vel: .8, mis: 14 }]]);
    maos({}, [{ q, mao: 'R', pega: 'egg' }]);
    cisca(H1, 'hen', 40.5, 27.3, p, lf); vai(H2, 'hen', P(39.5, 26.4), P(38.3, 26.8), 30, len, lf); cisca(GALO, 'rooster', 39, 26.2, p, lf, 20);
    naTela(CERCA, lf, 260);
    camera(c, meio(E.p, P(40.2, 28), .25), zoom(lf, len, PERTO * 1.04, PERTO * 1.08)); },
  // T5: passa pelo ninho e pelo ovo do chão, guarda o da mão: o tempo corre sozinho
  (lf, f, len, c) => { hora(8.2, 8.25); const a = P(38.2, 28.3), b = P(41.1, 28.3), t1 = na(5, 'com você') - 10, t2 = t1 + 34;
    mostra(BASE, CERC, 'ninho1', 'ninho2', 'ovoChao');
    const E = lf < t1 ? passo(lf, a, b, t1, ry(a, b)) : lf < t2 ? { p: b, r: vira(ry(a, b), FRENTE, (lf - t1) / 14) } : { p: meio(b, P(40.1, 28.7), sm((lf - t2) / (len - t2))), r: vira(FRENTE, ry(b, P(40.1, 28.7)), (lf - t2) / 14) };
    if (lf < t1 + 16) palma({ mao: 'R', peso: .6 * sm((t1 + 16 - lf) / 14) });
    seq(lf, f, E.p, E.r, [[0, 's_walk', { loop: true, vel: 1 }], [t1, 's_idle', { loop: true, mis: 14 }], [t2, 's_walk', { loop: true, vel: .7, mis: 18 }]]);
    maos({ R: 'egg' }, [{ q: t1 + 20, mao: 'R', larga: 'egg' }]);
    vai(H1, 'hen', P(42, 26.9), P(40.6, 26.9), 0, len, lf); cisca(H2, 'hen', 37.6, 27, P(40, 31), lf); cisca(GALO, 'rooster', 39.4, 26, P(38, 31), lf, 40);
    naTela(CERCA, lf, 320);
    som('animal_chicken_foley_idle_peck_02', { q: 50, causa: H1, motivo: 'a galinha cisca ao lado do ovo', db: -18 });
    camera(c, meio(E.p, P(39.6, 27), .5), zoom(lf, len, LONGE * .85, LONGE * .83), .62); },
  // T6: põe o ovo na geladeira ligada e recua assustado
  (lf, f, len, c) => { hora(8.5, 8.57); const p = PE('s_lootmid', 13.85, 2.7, .85, Math.PI / 2 + .25, 'L'), g = 14, q = Math.max(g + 42, na(6, 'geladeira') + 20), ts = Math.max(q + 16, Math.min(na(6, 'fertilização') - 6, len - 60));
    dentro(); mostra(COZ); const E = { p: meio(p, p.clone().add(new THREE.Vector3(-.5, 0, .2)), sm((lf - ts + 8) / 24)), r: Math.PI / 2 + .25 };
    seq(lf, f, E.p, E.r, [PARADO, ...pega('Loot', q, P(13.85, 2.7, .85), 'R', { q0: 36, segura: 14 }), [ts, 's_emotespooked', { vel: 1.6, mis: 14 }]]);
    maos({}, [{ q: g, mao: 'R', pega: 'egg' }, { q, mao: 'R', larga: 'egg' }]);
    BICHOS.forEach(b => b.visible = false); naJanela(lf);
    som('object_container_fridge_door_open_01', { q: q - 8, causa: 'S', motivo: 'abre a geladeira', db: -14 }); 
    camera(c, meio(E.p, P(13.2, 2.4), .4), zoom(lf, len, MEIO * .82, MEIO * .8)); },
  // T7: convite na roça
  (lf, f, len, c) => { hora(8.7, 8.75); const a = P(45.6, 17.6), b = P(45.6, 16.3), t0 = 64, t1 = t0 + 58, ts = Math.max(t1 + 14, na(7, 'agosto') - 4);
    mostra([]);
    const E = lf < t0 ? { p: a, r: FRENTE } : lf < t1 ? { p: meio(a, b, (lf - t0) / (t1 - t0)), r: vira(FRENTE, ry(a, b), (lf - t0) / 12) } : { p: b, r: vira(ry(a, b), lf < ts ? Math.PI - .4 : ry(b, P(45, 6)), lf < ts ? (lf - t1) / 14 : (lf - ts) / 16) };
    seq(lf, f, E.p, E.r, [[0, 's_emotefollowme', { vel: 1.2 }], [t0, 's_walk', { loop: true, vel: .85, mis: 12 }], [t1, 's_forage', { loop: true, mis: 18, vel: .9 }], [ts, 's_idle', { loop: true, mis: 20 }]]);
    maos({}); BICHOS.forEach(b => b.visible = false);
    zumbiAnda(CERCA[1], P(42, 1.4), P(50, 1.4), lf, .02, 1); zumbiAnda(CERCA[2], P(46, 1), P(52, 1), lf, .018, 2);
    camera(c, meio(P(46, 12), E.p, sm(lf / len)), zoom(lf, len, LONGE * 1.28, ABERTO)); },
  // T8: freezer e geladeira: tira o ovo, nega, sacode perto do ouvido
  (lf, f, len, c) => { hora(8.9, 8.95); const p = PE('s_lootmid', 13.85, 2.7, .85, Math.PI / 2 + .25, 'L'), q0 = 22, q = Math.max(q0 + 46, na(8, 'tirar') + 4), tn = na(8, 'resolve'), tv = na(8, 'nunca') - 6;
    dentro(); mostra(COZ); const r = vira(Math.PI / 2 + .25, FRENTE, (lf - q - 16) / 20);
    if (lf > Math.max(q + 50, tv)) sacode(lf, Math.max(q + 50, tv), len + 30); else if (lf > q + 14) palma({ mao: 'L', peso: sm((lf - q - 14) / 12) });
    seq(lf, f, p, r, [[0, 's_loothigh', { loop: true }], ...pega('Loot', q, P(13.85, 2.7, .85), 'L', { q0: 36, segura: 8 }), [Math.max(q + 18, tn), 's_emoteno', { vel: 1.2, mis: 12 }], [Math.max(q + 50, tv), 's_idle', { loop: true, mis: 14 }]]);
    maos({}, [{ q, mao: 'L', pega: 'egg' }]);
    BICHOS.forEach(b => b.visible = false); naJanela(lf);
    som('object_container_fridge_door_open_02', { q: q0, causa: 'S', motivo: 'abre o freezer', db: -14 });
    camera(c, meio(p, P(13.2, 2.4), .3), zoom(lf, len, MEIO * .84, MEIO * .76)); },
  // T9: ovo de comer na geladeira; o de chocar fica com ele
  (lf, f, len, c) => { hora(9.0, 9.05); const p = PE('s_lootmid', 13.85, 2.7, .85, Math.PI / 2 + .25, 'L'), q = 34, g = Math.max(q + 30, na(9, 'chocar') - 14), k = len + 30;
    dentro(); mostra(COZ);
    if (lf > g) palma({ mao: 'R', peso: sm((lf - g) / 14), alt: .14 });
    seq(lf, f, p, vira(Math.PI / 2 + .25, FRENTE, (lf - q - 14) / 18), [PARADO, ...pega('Loot', q, P(13.85, 2.7, .85), 'L', { q0: 36, segura: 8 }), [g + 20, 's_emoteundecided', { vel: .9, mis: 14 }]]);
    maos({ L: 'egg' }, [{ q, mao: 'L', larga: 'egg' }, { q: g, mao: 'R', pega: 'egg' }, { q: k, mao: 'R', larga: 'egg' }]);
    BICHOS.forEach(b => b.visible = false); naJanela(lf + 40);
    som('object_container_fridge_transfer_items_01', { q, causa: 'S', motivo: 'o ovo entra na geladeira', db: -16 });
    camera(c, meio(p, P(13.2, 2.4), .35), zoom(lf, len, MEIO * 1.22, MEIO * 1.2), .52); },
  // T10: nasceu: acaricia o pintinho, os outros chegam
  (lf, f, len, c) => { hora(9.2, 9.25); const t1 = 40, a = P(40.15, 28.3), pin = P(41.2, 27.5), b = P(40.75, 27.8), E = passo(lf, a, b, t1, ry(b, pin));
    mostra(BASE, CERC, 'ninho1'); cabeca([{ de: t1, ate: 9999, cima: 22 }], lf);
    seq(lf, f, E.p, E.r, [ANDA, [t1 - 10, 's_petchicken_chick', { loop: true, mis: 28, vel: .9 }]]);
    maos({});
    poe(P1, pin, ry(pin, b), 'chick_idle', lf * .7); cisca(P2, 'chick', 41.6, 26.9, pin, lf, 30); cisca(P3, 'chick', 41.8, 28.1, pin, lf, 55);
    cisca(H1, 'hen', 39.6, 26.4, pin, lf); H2.visible = GALO.visible = false;
    naTela(CERCA2, lf, 120); zumbiAnda(CERCA2[0], P(45.3, 24.8), P(45.3, 29.6), lf, .02, 0);
    som('player_pet_chicken_02', { q: t1 + 24, causa: 'S', motivo: 'o carinho no pintinho', db: -18 });
    camera(c, meio(E.p, pin, .42), zoom(lf, len, PERTO * 1.2, PERTO * 1.12), .56); },
  // T11: anda com os pintinhos atrás, passa pelo galo, chega ao galinheiro e dá positivo
  (lf, f, len, c) => { hora(9.35, 9.4); const a = P(38.4, 28.2), b = P(40.8, 29.1), t1 = 100, E = passo(lf, a, b, t1, FRENTE);
    mostra(BASE, CERC, 'ninho1', 'ninho2');
    seq(lf, f, E.p, E.r, [ANDA, [t1, 's_idle', { loop: true, mis: 14 }], [Math.min(na(11, 'longe') - 4, len - 56), 's_thumbsup', { vel: 1, mis: 14 }]]);
    maos({});
    [[P1, [41.2, 27.5], [40.1, 29.3]], [P2, [41.6, 26.9], [40.6, 29.8]], [P3, [41.8, 28.1], [41.3, 29.5]]].forEach(([g, de, ate], i) => vai(g, 'chick', P(...de), P(...ate), i * 8, t1 + 40 + i * 8, lf));
    poe(GALO, P(40.8, 27.6), ry(P(40.8, 27.6), E.p), 'rooster_idle', lf * .6); cisca(H1, 'hen', 37.6, 29.6, b, lf); cisca(H2, 'hen', 39.4, 30.4, b, lf, 40);
    naTela(CERCA2, lf, 220);

    camera(c, meio(E.p, P(39, 28.4), .4), zoom(lf, len, LONGE * 1.22, LONGE * 1.18)); },
  // T12: acena, tira um ovo do bolso e volta à pose do 1º quadro; a câmera sobe
  (lf, f, len, c) => { hora(9.5, 9.55); const p = P(37.7, 28.8), q = Math.max(36, na(12, 'gelou') - 10);
    mostra(BASE, CERC, 'ninho1', 'ninho2');
    if (lf > q + 34) sacode(lf, q + 34, len + 30); else if (lf > q) palma({ mao: 'L', peso: sm((lf - q) / 14) });
    seq(lf, f, p, FRENTE, [[0, 's_emotewavehi', { vel: 1.2 }], [q - 4, 's_idle', { loop: true, mis: 12 }]]);
    maos({}, [{ q, mao: 'L', pega: 'egg' }]);
    cisca(H1, 'hen', 38.6, 27.4, p, lf); cisca(GALO, 'rooster', 36.7, 27.3, p, lf, 30); [[P1, 38.8, 28], [P2, 39.3, 28.4], [P3, 38.9, 27.6]].forEach(([g, x, z], i) => poe(g, P(x, z), ry(P(x, z), p), 'chick_idle', lf + i * 20)); cisca(H2, 'hen', 39.8, 27, p, lf, 50);
    naTela(CERCA2, lf, 320);
    som('animal_chicken_foley_idle_peck_01', { q: 20, causa: H1, motivo: 'a galinha cisca', db: -20 });
    // fecha no enquadramento do 1º quadro (loop)
    const k = sm((lf - len * .1) / (len * .88)); camera(c, meio(meio(p, P(38.2, 30.4), .6), p, k), PERTO * 3.0 * Math.pow(.68 / 3.0, k), .48); },
];
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { cabeca([{ de: -99, ate: 9999, cima: 6 }], lf); fn(lf, f, len, c); }), {
  antes: f => { MAPA.atualizar?.(f); SOIS.forEach(l => { l.castShadow = true; }); mostra([]); MZ.opacity = 0; BICHOS.forEach(b => b.visible = false); CERCA.concat(CERCA2, JANELA).forEach(z => z.g.visible = false); } });
window.__E69 = { THREE, S, scene, PZ, MAPA, P, ITENS, topo };
