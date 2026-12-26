// EP 68 — Conserva que nasce podre — cenas 3D. Roteiro: roteiros/ep68-conserva-podre.md; decupagem: ep68.tomadas.json (13 tomadas).
// Lugar: o mapa da horta do Sandbox — mesa de piquenique do quintal (z 15), fileira de tomate (z 21) e a cozinha da casa (z 2–6). Fim de tarde de verão.
// Os três potes nunca trocam de lugar na mesa: C (podre) x 5,4 · B (2 dias) x 5,62 · A (do dia) x 5,84.
import { THREE, PZ, S, scene, U, puff } from './engine.js';
import { lamps } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq as seqKit, maoEm, encosta, maos, hora, luz, som, cenario, sm, mundoDoJogo, aceno, poe, lampiao, bichoDoJogo, velDoClipe, tamanho, TAM_K, PLANO } from './tomada.js';
import { firme, contatos, cabeca } from './firme.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_lootmid', 's_lootlow', 's_emotesmellbad', 's_emotethumbsdown', 's_emoteshrug', 's_thumbsup', 's_emoteyes', 's_emotewavehi', 's_emoteno', 's_lookdown', 's_idlemixingbowl');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/horta.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;
// saem os bichos (entram pelo kit), as duas maçãs da mesa do quintal (ficha) e o corniso l209, que fica entre a câmera e a mesa
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['l204', 'l205', 'l209', 'l11', 'l12', 'l13', 'l14', 'l15'].includes(o.uid));
// mesa do quintal sem bancos (a de piquenique deixava a mão do clipe a quase 1 m do que ele pega e os bancos tapavam os pés)
CENA.objetos.forEach(o => { if (['l5', 'l6', 'l7'].includes(o.uid)) o.item = 'movel.carpentry_02_21'; });
// bancada da cozinha: balcão artesanal (tampo do jogo 0,92), que apoia de verdade o que está em cima
CENA.objetos.forEach(o => { if (['l5', 'l6', 'l7'].includes(o.uid)) o.item = 'movel.carpentry_02_21'; });
CENA.objetos.forEach(o => { if (o.uid === 'l203') Object.assign(o, { item: 'movel.carpentry_01_32', w: 2, d: 1, z: o.z + .08 }); });
// o barril ficava no lugar onde ele para na frente da geladeira
CENA.objetos = CENA.objetos.filter(o => !['l30', 'l17', 'l26'].includes(o.uid));
// quintal (26/12): saem as árvores grandes de perto (pixeladas no quadro), dois tufos na frente e as cadeiras que apareciam ao fundo
CENA.objetos = CENA.objetos.filter(o => !['l211', 'l218', 'l246', 'l293', 'l17', 'l18', 'l19'].includes(o.uid));
// ambientação (26/12, pedido do Bruno): quintal e cozinha cheios, só com itens do catálogo aprovado. Alto fica atrás ou do lado da mesa;
// na frente da câmera só coisa baixa; os caminhos dele ficam livres
const AMB = [
  ['movel.fixtures_windows_01_24', 11, 2, 0, 1],
  // quintal: atrás e dos lados da mesa
  ['movel.carpentry_02_52', 2.6, 12.6], ['movel.industry_01_23', 1.8, 13.8], ['objeto.fourlogsstack', 8.4, 12.9], ['objeto.lenha_empilhada', 9.2, 13.7],
  ['objeto.bucketlargewood', 2.1, 14.6], ['objeto.crate_advanced', 7.45, 12.0], ['objeto.bag_gunny_ground', 8.1, 13.9, 30], ['objeto.compostbag', 2.9, 15.2, 70],
  // quintal: baixo, na frente e à esquerda
  ['objeto.pumpkin_ground', 3.4, 16.1], ['objeto.pumpkin_ground', 3.8, 16.5, 120], ['objeto.piepumpkin', 3.1, 16.7], ['objeto.rake', 2.6, 17.6, 40], ['objeto.gardenhoe', 4.3, 17.9, 110],
  ['objeto.boxofjars', 6.6, 16.5, 25], ['objeto.pumpkin_ground', 7.3, 16.1, 60], ['objeto.cauliflower_ground', 7.7, 16.6], ['objeto.onion_ground', 8.1, 16.2], ['objeto.onion_ground', 8.35, 16.45, 90],
  ['objeto.picnicbasket_ground', 8.6, 15.2, 200], ['objeto.bag_gunny_ground', 6.9, 17.6, 150], ['objeto.clayjar', 5.6, 16.9], ['objeto.kettleground', 5.1, 17.3, 30],
  ['objeto.bucketwood', 8.9, 17.4], ['objeto.broom_twig', 6.2, 18.4, 75], ['objeto.herbrosemary_ground', 4.6, 16.9]];
// cozinha (26/12, pedido do Klistro, repensada): cozinha em uso. Parede norte = bancada, fogão, pia e geladeira, com o que se usa em cima;
// canto da lenha junto do fogão; despensa na parede oeste; mesa posta; o meio do chão livre para ele andar e nada alto na frente da câmera.
// [item, x, z, altura, giro em graus, rot do móvel]
const COZINHA = [
  // parede norte: relógio e, em cima da bancada (tampo 0,92), o que se usa
  ['movel.walls_decoration_01_105', 12, 2, 0],
  ['objeto.jarfoodtomatoes_ground', 8.75, 2.15, .92], ['objeto.jarfoodcarrots_ground', 9.0, 2.2, .92], ['objeto.jarfoodcabbage_ground', 9.25, 2.1, .92],
  ['objeto.cuttingboard_wood_ground', 10.05, 2.2, .94, 10], ['objeto.carrots_ground', 10.05, 2.2, .96], ['objeto.breadknife', 10.3, 2.3, .95, 70],
  // canto da lenha, ao lado do fogão
  ['objeto.lenha_empilhada', 8.15, 2.6, 0, 90], ['objeto.broom', 8.15, 3.5, 0, 15],
  // despensa na parede oeste (o vão da porta é em z 6)
  ['movel.furniture_shelving_01_19', 8, 4, 0, 0, 1], ['objeto.boxofjars', 8.15, 3.2, 0, 90], ['objeto.bag_gunny_ground', 8.15, 4.8, 0, 60], ['objeto.bucketwood', 8.15, 5.2, 0],
  // fundo
  ['objeto.pumpkin_ground', 8.3, 7.4, 0], ['objeto.pumpkin_ground', 8.45, 7.75, 0, 140], ['movel.trashcontainers_01_20', 8, 8, 0],
  // mesa: o ovo é o assunto, o resto na ponta de lá
  ['objeto.bread', 10.3, 6.15, .85, 30]];
CENA.objetos = CENA.objetos.filter(o => !['l26', 'l31'].includes(o.uid));
CENA.objetos.push(...COZINHA.map(([item, x, z, y, g = 0, rot = 0], i) => ({ uid: 'coz' + i, item, categoria: item.split('.')[0], x, z, y, andar: 0, rot, w: 1, d: 1, giro: [0, g, 0] })));
CENA.objetos.push(...AMB.map(([item, x, z, g = 0, rot = 0], i) => ({ uid: 'amb' + i, item, categoria: item.split('.')[0], x, z, andar: 0, rot, w: 1, d: 1, giro: [0, g, 0] })));
CENA.pisos.forEach(p => { if (p.tex === 'grama_seca') p.tex = 'grama'; });
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);
C.G.updateMatrixWorld(true);
// altura do tampo ou do chão debaixo do ponto (mesa, fogão, bancada do mapa): raio de cima para baixo
const RAIO = new THREE.Raycaster();
const topo = (x, z, max = 1.3) => { RAIO.set(P(x, z, max), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(C.G, true).find(i => i.object.visible && i.object.isMesh); return h ? Math.max(0, h.point.y) : 0; };

// ---------- itens (malhas do jogo) ----------
const LOTES = { Food: ['tomato_ground', 'jarfoodtomatoes_ground', 'vinegar', 'salt', 'potato_ground', 'carrots_ground', 'cabbage_groundrotten', 'egg'],
  Cooking: ['jarglass_ground', 'lidjar'], Avulso: ['craftingbowl'], CookingWeapon: ['spoon'], Memento: ['doll', 'dice_20'], Junk: ['blackchesspieces'], Frog: ['frog_ground'],
  Household: null, LightSource: ['lantern_hurricane'], WaterContainer: ['bucket_ground'], Bag: ['gardenbasket_ground'] };
for (const [l, n] of Object.entries(LOTES)) { if (!n) continue; const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {};
const poeItem = (uid, malha, x, z, o = {}) => { let m; try { m = PZ.itemModel(malha); } catch (e) { console.warn('EP68 sem malha', malha); return null; }
  const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z);
  if (o.tam) m.scale.multiplyScalar(o.tam / mx); else if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else { const alvo = TAM.itens[malha] || TAM.models[malha]; if (alvo) m.scale.setScalar(alvo / mx); }
  g.add(m); g.rotation.y = (o.giro || 0) * Math.PI / 180; scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true);
  const y = o.y ?? topo(x, z); g.position.y += y - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); g.visible = false; ITENS[uid] = g; return g; };
// mesa do quintal: na fileira da frente (z 14,73) o que ele pega; atrás o resto
poeItem('potec', 'jarfoodtomatoes_ground', 5.4, 14.62); poeItem('poteb', 'jarfoodtomatoes_ground', 5.62, 14.62); poeItem('potea', 'jarfoodtomatoes_ground', 5.82, 14.62);
[[4.75, 14.64], [4.91, 14.64], [5.08, 14.62], [6.0, 14.62], [6.14, 14.9]].forEach(([x, z], i) => poeItem('tom' + i, 'tomato_ground', x, z, { giro: i * 67 }));
poeItem('tomhoje', 'tomato_ground', 6.3, 14.62, { giro: 30 }); poeItem('repolhop', 'cabbage_groundrotten', 6.54, 14.62);
poeItem('vinagre', 'vinegar', 4.72, 15.22); poeItem('vazio', 'jarglass_ground', 4.9, 15.22); poeItem('sal', 'salt', 5.07, 15.20); poeItem('tampa', 'lidjar', 5.2, 15.24);
poeItem('xadrez', 'blackchesspieces', 5.42, 15.20); poeItem('dado', 'dice_20', 5.6, 15.18); poeItem('batata', 'potato_ground', 5.95, 15.15); poeItem('cenoura', 'carrots_ground', 6.18, 15.18);
poeItem('boneca', 'doll', 6.42, 15.22, { giro: 20 }); poeItem('lampiao', 'lantern_hurricane', 6.66, 15.20);
poeItem('tigela', 'craftingbowl', 5.84, 14.98); poeItem('colher', 'spoon', 5.84, 14.72, { giro: 70 });
poeItem('sapo', 'frog_ground', 25.5, 21.6, { y: 0, giro: 40 });
// pontos onde a mão do clipe cai (o personagem fica onde o kit encosta)
const PE = (clip, x, z, y, ry, mao) => { const p = encosta(clip, P(x, z, y), { ry, mao }).p; if ((z > 14.5 && z < 15.5) || (z > 5.4 && z < 6.5)) p.z -= .18; return p; };   // recua do tampo (quintal e cozinha): o peito não entra na mesa
const meioDe = (...l) => l.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / l.length);
// balde onde a mão baixa cai, virado para leste a partir da mesa
const MESA_T2 = meioDe(PE('s_lootmid', 6.3, 14.62, .92, .2, 'R'), PE('s_lootmid', 6.54, 14.62, .92, .2, 'R'));
const BAL = maoEm('s_lootlow', MESA_T2, Math.PI / 2, 'R');
poeItem('balde', 'bucket_ground', BAL.x - X0 - .5, BAL.z - Z0 - .5, { y: 0 }); poeItem('repolhob', 'cabbage_groundrotten', BAL.x - X0 - .5, BAL.z - Z0 - .5, { y: .05 });
// cestos da colheita (T1 e T11), onde a mão baixa cai
const FIL = meioDe(PE('s_lootmid', 24.3, 21.35, .85, 0, 'R'), PE('s_lootmid', 24.6, 21.35, .85, 0, 'R')), FIL2 = PE('s_lootmid', 27, 21.35, .85, 0, 'R');
const CESTO1 = maoEm('s_lootlow', FIL, 0, 'R'), CESTO2 = maoEm('s_lootlow', FIL2, 0, 'R');
poeItem('cesto1', 'gardenbasket_ground', CESTO1.x - X0 - .5, CESTO1.z - Z0 - .5, { y: 0 }); poeItem('cesto2', 'gardenbasket_ground', CESTO2.x - X0 - .5, CESTO2.z - Z0 - .5, { y: 0 });
// cozinha: pote A já no fogo, pote B que entra, ovo na mesa
poeItem('ovo', 'egg', 10.85, 5.75);
poeItem('fogoa', 'jarfoodtomatoes_ground', 10.85, 2.3, { y: .92 }); poeItem('fogob', 'jarfoodtomatoes_ground', 11.2, 2.3, { y: .92 });
// potes no fogo: o tampo do fogão do jogo não entra no raio do portão (a caixa dele sobe até o cano), apoio declarado
if (ITENS.fogoa) ITENS.fogoa.userData.semApoio = 'em cima do fogão'; if (ITENS.fogob) ITENS.fogob.userData.semApoio = 'em cima do fogão';

// o que está à vista em cada tomada (quadro lf), por uid. Fora daqui, escondido.
const BASE = ['tom0', 'tom1', 'tom2', 'tom3', 'tom4', 'vinagre', 'sal', 'vazio', 'tampa', 'xadrez', 'dado', 'boneca', 'lampiao', 'sapo', 'cesto1', 'cesto2'];
const MESA = [...BASE, 'batata', 'cenoura', 'balde'];   // entram na T2; a tigela entra na T3
const COZ = ['ovo', 'fogoa'];
let VIS = new Set();
const mostra = (...l) => { VIS = new Set(l.flat()); for (const [k, g] of Object.entries(ITENS)) g.visible = VIS.has(k); };

// ---------- bichos ----------
const bicho = m => { const g = bichoDoJogo(m); umaLuz(g); return g; };
const H1 = bicho('A_hen'), H2 = bicho('A_hen'), COE = bicho('A_rabbit');
COE.scale.setScalar(1.3);
const galinhas = (lf, k = 0) => { poe(H1, P(14 - k * .6, 21 - k * .5), -2.2, 'hen_eat', lf * .8); poe(H2, P(3.1 + Math.sin(lf / 60) * .3, 17.3), 1.2, 'hen_walk', lf * .5); };
const coelho = lf => poe(COE, P(16, 22), 1.6, 'rabbit_eat', lf * .8);

umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: 1.25 });
// as 3 lâmpadas antigas do motor não têm fonte na cena
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
// fontes do jogo: o fogão a lenha aceso (T6, T7, T10) e o lampião, que só acende perto do pôr do sol (T12)
const porUid = u => { let a = null; scene.traverse(o => { if (!a && o.userData.uid === u) a = o; }); return a; };
const FOGAO = porUid('l8');
if (FOGAO) FOGAO.name = 'fogao_a_lenha';
if (FOGAO) lampiao(FOGAO, { item: 'fogueira', raio: 2.5, desde: 16.9, brilho: { x: P(11, 2.45).x, y: .45, z: P(11, 2.45).z, tam: .5 } });
lampiao(ITENS.lampiao, { id: 'objeto.lantern_hurricane', desde: 17.34 });

// ---------- ajudas ----------
const FRENTE = Math.PI / 4, { fechado: FE } = PLANO;
const camera = (c, p, h, sy = .46) => camOn(c, p.x, p.z, h, sy);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const ry = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const vira = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(clamp(k));
const PARADO = [0, 's_idle', { loop: true }];
const CONT = { Loot: [64, 's_lootmid'], 'Loot:low': [19, 's_lootlow'] };
firme({ s_lootmid: 4, s_lootlow: 3, s_emoteshrug: 2, s_emotewavehi: 2, s_emoteyes: 2, s_emotethumbsdown: 2, s_thumbsup: 2, s_emotesmellbad: 2 }, { s_lootmid: .4, s_lootlow: .4 }, ['jarfoodtomatoes_ground', 'tomato_ground', 'egg', 'spoon']);
// ponto da mão sobre um item (um pouco acima do topo dele)
const EM = (uid, dy = .04) => { const b = new THREE.Box3().setFromObject(ITENS[uid], true), p = b.getCenter(new THREE.Vector3()); p.y = b.max.y + dy; return p; };
// ação com alvo: contato no quadro q; a mão chega por cima do clipe do jogo (firme.js)
const seq = (lf, f, p, r, segs) => { const L = []; segs.forEach(([t, n, op = {}]) => { if (op.alvo) { const [k, clip] = CONT[n]; L.push({ q: t + (k - (op.q0 || 0)) / op.vel, clip, mao: op.mao, alvo: op.alvo, antes: op.antes ?? 24, fica: op.fica ?? 8, depois: op.depois ?? 20 }); } }); contatos(L, lf);
  // ação seguinte que começa em cima da volta ao parado: a volta sai (a ordem trocada jogava a mão 40 cm num quadro)
  const S2 = segs.filter((x, i) => !(x[1] === 's_idle' && segs[i + 1] && segs[i + 1][0] <= x[0] + 10));
  return seqKit(lf, f, p, r, S2, { novo: true, semGesto: true, semGiro: true, ancora: true }); };
// uma ação com contato em q, saindo do parado e voltando a ele
const pega = (n, q, alvo, mao, o = {}) => { const vel = o.vel ?? 1, q0 = o.q0 ?? (n === 'Loot:low' ? 0 : 30); return [[Math.max(0, Math.round(q - (CONT[n][0] - q0) / vel)), n, { vel, q0, mis: n === 'Loot:low' ? 26 : 16, alvo, mao, depois: 26, ...o }], [q + (o.segura ?? 14), 's_idle', { mis: 24, loop: true }]]; };
// anda de a até b até o quadro t1, depois segs
const andar = (lf, f, a, b, t1, fim, depois = []) => { const p = a.clone().lerp(b, clamp(lf / t1)), r = lf < t1 ? ry(a, b) : vira(ry(a, b), fim, (lf - t1) / 14);
  return seq(lf, f, p, r, [[0, 's_walk', { loop: true, vel: .9 }], [t1, 's_idle', { loop: true, mis: 14 }], ...depois]); };

// pontos de pé da cozinha
const FOG = PE('s_lootmid', 11.2, 3.1, .85, Math.PI / 2 + .2, 'L'), MCOZ = PE('s_lootmid', 10.85, 5.75, .9, .25, 'L'), GEL = PE('s_lootmid', 13, 3.08, .85, Math.PI / 2 + .2, 'R');
// pontos das tomadas da mesa: cada uma começa onde a anterior terminou
const P3 = PE('s_lootmid', 5.84, 14.62, .92, .2, 'R');
const P8 = PE('s_lootmid', 5.82, 14.62, .95, .2, 'L');
// tamanhos de plano: cada um em no máximo 2 tomadas da mesa
const PERTO = FE, MEIO = FE * 1.32, ABERTO = FE * 1.75, LONGE = FE * 2.3;
const na = (k, w) => palavra(k, w);
const mesa = (extra = [], menos = []) => [...MESA, ...extra].filter(u => !menos.includes(u));

const TOMADAS = [
  // T0 gancho: o pote podre na mão, nojo; a direita ergue o tomate
  (lf, f, len, c) => { hora(16.0, 16.05); const q = na(0, 'tomate') - 4, p = PE('s_lootmid', 5.08, 14.62, .92, .3, 'R');
    mostra([...BASE, 'poteb'].filter(u => !(lf >= q && u === 'tom2')), COZ);
    seq(lf, f, p, .3, [[-10, 's_emoteno', { vel: .9, mis: 14 }], ...pega('Loot', q, EM('tom2'), 'R', { vel: 1.3, q0: 24, segura: 20 })]);
    maos({ L: 'jarfoodtomatoes_ground' }, [{ q, mao: 'R', pega: 'tomato_ground' }]); galinhas(lf);
    camera(c, meio(p, P(5.3, 14.8), .4), zoom(lf, len, PERTO * 1.04, PERTO * .96)); },
  // T1: colhe o tomate, põe no cesto e colhe o pé ao lado
  (lf, f, len, c) => { hora(16.1, 16.15); mostra(BASE, COZ);
    const q1 = 24, q2 = Math.max(q1 + 44, na(1, 'Depois') + 6), q3 = Math.max(q2 + 48, na(1, 'apodrece') + 4);
    seq(lf, f, FIL, 0,
      [...pega('Loot', q1, P(24.3, 21.35, .85), 'R', { q0: 40 }), ...pega('Loot', q2, CESTO1.clone().setY(.5), 'R', { q0: 40, segura: 14 }), ...pega('Loot', q3, P(24.3, 21.35, .85), 'R', { q0: 40, segura: 30 })]);
    maos({}, [{ q: q1, mao: 'R', pega: 'tomato_ground' }, { q: q2, mao: 'R', larga: 'tomato_ground' }, { q: q3, mao: 'R', pega: 'tomato_ground' }]);
    coelho(lf); som('pz_openbag', { q: q2, causa: 'S', motivo: 'o tomate cai no cesto', db: -16 });
    camera(c, meio(FIL, CESTO1, .4), zoom(lf, len, ABERTO, ABERTO * .94)); },
  // T2: chega à mesa, põe o tomate ao lado do pote vazio; o repolho podre vai para o balde
  (lf, f, len, c) => { hora(16.2, 16.25); const t1 = 48, q1 = Math.max(t1 + 40, na(2, 'aceita') + 6), q2 = Math.max(q1 + 42, na(2, 'recusa')), q3 = Math.max(q2 + 40, na(2, 'podre') + 4);
    mostra(mesa(['potec', 'poteb', ...(lf >= q1 ? ['tomhoje'] : []), ...(lf < q2 ? ['repolhop'] : []), ...(lf >= q3 ? ['repolhob'] : [])]), COZ);
    const a = P(4.75, 13.85), p = a.clone().lerp(MESA_T2, clamp(lf / t1)), r = lf < t1 ? ry(a, MESA_T2) : lf < q2 + 10 ? vira(ry(a, MESA_T2), .2, (lf - t1) / 14) : vira(.2, Math.PI / 2, (lf - q2 - 10) / 18);
    seq(lf, f, p, r, [[0, 's_walk', { loop: true, vel: .9 }], ...pega('Loot', q1, EM('tomhoje'), 'R', { q0: 36 }), ...pega('Loot', q2, EM('repolhop'), 'R', { q0: 40 }), ...pega('Loot:low', q3, BAL.clone().setY(.34), 'R', { segura: 16 })]);
    maos({ R: 'tomato_ground' }, [{ q: q1, mao: 'R', larga: 'tomato_ground' }, { q: q2, mao: 'R', pega: 'cabbage_groundrotten' }, { q: q3, mao: 'R', larga: 'cabbage_groundrotten' }]);
    galinhas(lf, 1); som('player_cooking_add_item_in_recipe_01', { q: q1, causa: 'S', motivo: 'o tomate encosta no tampo', db: -16 });
    camera(c, P(5.9, 14.64), zoom(lf, len, ABERTO * 1.03, ABERTO * .97)); },
  // T3: mexe na tigela com a colher; larga a colher
  (lf, f, len, c) => { hora(16.3, 16.35); const q = Math.max(70, na(3, 'idade') - 6), t1 = 34, D = ry(MESA_T2, P3);
    const E = { p: meio(MESA_T2, P3, clamp((lf - 10) / (t1 - 10))), r: lf < t1 ? vira(Math.PI / 2, D, lf / 12) : vira(D, .2, (lf - t1) / 18) };
    mostra(mesa(['potec', 'poteb', 'tomhoje', 'repolhob', 'tigela', ...(lf >= q ? ['colher'] : [])]), COZ);
    seq(lf, f, E.p, E.r, [[-10, 's_walk', { loop: true, vel: .8 }], [t1, 's_idlemixingbowl', { loop: true, vel: .9, mis: 12 }], ...pega('Loot', q, P(5.84, 14.62, .92), 'R', { q0: 40, segura: 12 })]);
    maos({ R: 'spoon' }, [{ q, mao: 'R', larga: 'spoon' }]); galinhas(lf, .4);
    som('player_cooking_add_item_in_recipe_02', { q, causa: 'S', motivo: 'a colher bate na tigela', db: -18 });
    camera(c, P(5.7, 14.7), zoom(lf, len, PERTO, PERTO)); },
  // T4: pega o tomate de 2 dias; troca pelo pote B
  (lf, f, len, c) => { hora(16.4, 16.45); const q1 = 30, q2 = Math.max(q1 + 56, na(4, 'pote') - 14), q3 = q2 + 56;
    const temTom = lf < q1 || lf >= q2, E = { p: P3, r: .3 };
    mostra(mesa(['potec', 'tomhoje', 'repolhob']).filter(u => u !== 'tom3' || temTom), lf < q3 ? ['poteb'] : [], COZ);
    seq(lf, f, E.p, E.r, [PARADO, ...pega('Loot', q1, EM('tom3'), 'R', { q0: 40, segura: 20 }), ...pega('Loot', q2, P(6.0, 14.62, .92), 'R', { q0: 40, segura: 4 }), ...pega('Loot', q3, P(5.62, 14.62, 1.0), 'L', { q0: 40, segura: 40 })]);
    maos({}, [{ q: q1, mao: 'R', pega: 'tomato_ground' }, { q: q2, mao: 'R', larga: 'tomato_ground' }, { q: q3, mao: 'L', pega: 'jarfoodtomatoes_ground' }]); galinhas(lf);
    camera(c, P(5.8, 14.7), zoom(lf, len, MEIO, MEIO * .96)); },
  // T5: larga o pote B, pega o C; polegar para baixo em "podre"
  (lf, f, len, c) => { hora(16.5, 16.55); const q1 = Math.max(30, na(5, 'oito') + 8), q2 = q1 + 56, ts = Math.max(na(5, 'podre') - 8, q2 + 24), p = P3, E = { p: P3, r: .05 };
    mostra(mesa(['tomhoje', 'repolhob']), lf >= q1 ? ['poteb'] : [], lf < q2 ? ['potec'] : [], COZ);
    seq(lf, f, E.p, lf < ts - 20 ? E.r : vira(.2, FRENTE, (lf - ts + 20) / 20), [PARADO, ...pega('Loot', q1, P(5.62, 14.62, 1.0), 'L', { q0: 40, segura: 4 }), ...pega('Loot', q2, P(5.4, 14.62, 1.0), 'L', { q0: 40, segura: 20 }), [ts, 's_emotethumbsdown', { vel: 1.1, mis: 16 }]]);
    maos({ L: 'jarfoodtomatoes_ground' }, [{ q: q1, mao: 'L', larga: 'jarfoodtomatoes_ground' }, { q: q2, mao: 'L', pega: 'jarfoodtomatoes_ground' }]); galinhas(lf, .2);
    camera(c, meio(p, P(5.4, 14.64), .45), zoom(lf, len, ABERTO, ABERTO * .95)); },
  // T6: chega ao fogão, põe o pote no fogo e olha
  (lf, f, len, c) => { hora(16.95, 17.0); const a = P(9.9, 3.5), t1 = 46, q = Math.max(t1 + 26, na(6, 'aumenta') + 6);
    mostra(COZ, lf >= q ? ['fogob'] : []);
    andar(lf, f, a, FOG, t1, Math.PI / 2 + .2, [...pega('Loot', q, P(11.2, 3.1, .85), 'L', { q0: 40, segura: 14 }), [na(6, 'gasta'), 's_idle', { mis: 18, loop: true }]]);
    maos({ L: 'jarfoodtomatoes_ground' }, [{ q, mao: 'L', larga: 'jarfoodtomatoes_ground' }]);
    som('player_cooking_add_item_in_recipe_01', { q, causa: 'S', motivo: 'o pote entra no fogão', db: -16 });
    camera(c, meio(a, FOG, .4 + .6 * sm(lf / t1)), zoom(lf, len, ABERTO, MEIO)); },
  // T7: convite: vai à mesa, pega o ovo e dá de ombros
  (lf, f, len, c) => { hora(17.05, 17.1); const t1 = 56, q = Math.max(t1 + 28, na(7, 'próximo') + 4), ts = na(7, 'nunca');
    mostra(lf < q ? ['ovo'] : [], 'fogoa', 'fogob');
    andar(lf, f, FOG, MCOZ, t1, 0.25, [...pega('Loot', q, EM('ovo'), 'L', { q0: 40, segura: 10 }), [Math.max(q + 26, ts), 's_emoteshrug', { vel: 1.1, mis: 14 }]]);
    maos({}, [{ q, mao: 'L', pega: 'egg' }]);
    camera(c, meio(P(10.85, 5.75), MCOZ, sm(lf / len)), zoom(lf, len, PERTO * 1.1, MEIO * 1.05)); },
  // T8: o pote A cozido ao lado dos outros; polegar para cima
  (lf, f, len, c) => { hora(17.15, 17.18); const q = Math.max(30, na(8, 'colhido') + 4), ts = na(8, 'setecentos'), p = PE('s_lootmid', 5.82, 14.62, .95, .2, 'L');
    mostra(mesa(['potec', 'poteb', 'tomhoje', 'repolhob', ...(lf >= q ? ['potea'] : [])]).filter(u => u !== 'tom3'), COZ);
    seq(lf, f, p, vira(.2, FRENTE, (lf - ts + 20) / 20), [PARADO, ...pega('Loot', q, P(5.82, 14.62, 1.0), 'L', { q0: 36, segura: 12 }), [Math.max(q + 30, ts), 's_thumbsup', { vel: 1, mis: 16 }]]);
    maos({ L: 'jarfoodtomatoes_ground' }, [{ q, mao: 'L', larga: 'jarfoodtomatoes_ground' }]); galinhas(lf, 1.4);
    som('player_cooking_add_item_in_recipe_01', { q, causa: 'S', motivo: 'o pote toca o tampo', db: -18 });
    camera(c, meio(p, P(5.6, 14.64), .5), zoom(lf, len, LONGE, LONGE * .94)); },
  // T9: ergue o pote B e devolve
  (lf, f, len, c) => { hora(17.2, 17.23); const q1 = Math.max(24, na(9, 'dois') + 6), q2 = Math.max(q1 + 50, na(9, 'Cada') + 4), E = { p: P8, r: vira(FRENTE, -.25, lf / 18) };
    mostra(mesa(['potec', 'potea', 'tomhoje', 'repolhob']), lf < q1 || lf >= q2 ? ['poteb'] : [], COZ);
    seq(lf, f, E.p, E.r, [PARADO, ...pega('Loot', q1, P(5.62, 14.62, 1.0), 'L', { q0: 40, segura: 14 }), ...pega('Loot', q2, P(5.62, 14.62, 1.0), 'L', { q0: 40, segura: 14 }), [q2 + 40, 's_emoteno', { mis: 16, vel: 1 }]]);
    maos({}, [{ q: q1, mao: 'L', pega: 'jarfoodtomatoes_ground' }, { q: q2, mao: 'L', larga: 'jarfoodtomatoes_ground' }]); galinhas(lf, .6);
    som('player_cooking_add_item_in_recipe_02', { q: q2, causa: 'S', motivo: 'o pote volta ao tampo', db: -18 });
    camera(c, P(5.65, 14.6), zoom(lf, len, MEIO * 1.03, MEIO)); },
  // T10: leva o tomate à geladeira e confirma
  (lf, f, len, c) => { hora(17.25, 17.28); const a = P(11.4, 3.5), t1 = 56, q = Math.max(t1 + 24, na(10, 'geladeira') + 4), ts = na(10, 'devagar') - 6;
    mostra(['fogoa', 'fogob']);
    andar(lf, f, a, GEL, t1, Math.PI / 2 + .2, [...pega('Loot', q, P(13, 3.08, .85), 'R', { q0: 36, segura: 10 }), [Math.max(q + 30, ts), 's_thumbsup', { vel: 1, mis: 16 }]]);
    maos({ R: 'tomato_ground' }, [{ q, mao: 'R', larga: 'tomato_ground' }]);
    som('object_container_fridge_transfer_items_01', { q, causa: 'S', motivo: 'o tomate entra na geladeira', db: -16 });
    camera(c, meio(P(11.6, 3.2), GEL, sm(lf / t1)), zoom(lf, len, LONGE, ABERTO * 1.05)); },
  // T11: colhe e põe no cesto
  (lf, f, len, c) => { hora(17.3, 17.33); mostra(MESA, COZ);
    const q1 = 24, q2 = Math.max(q1 + 46, na(11, 'colheita') + 2);
    seq(lf, f, FIL2, 0, [...pega('Loot', q1, P(27, 21.35, .85), 'R', { q0: 40, segura: 10 }), ...pega('Loot', q2, CESTO2.clone().setY(.5), 'R', { q0: 40, segura: 14 })]);
    maos({}, [{ q: q1, mao: 'R', pega: 'tomato_ground' }, { q: q2, mao: 'R', larga: 'tomato_ground' }]); coelho(lf);
    som('pz_openbag', { q: q2, causa: 'S', motivo: 'o tomate cai no cesto', db: -16 });
    camera(c, meio(FIL2, CESTO2, .4), zoom(lf, len, MEIO, MEIO * .95)); },
  // T12: pergunta: pega o pote C, acena; a câmera sobe
  (lf, f, len, c) => { hora(17.35, 17.4); const q = Math.max(18, na(12, 'dias') + 2), p = PE('s_lootmid', 5.4, 14.62, .95, .2, 'L');
    mostra(mesa(['poteb', 'potea', 'tomhoje', 'repolhob']).filter(u => u !== 'tom3'), lf < q ? ['potec'] : [], COZ);
    seq(lf, f, p, vira(.2, FRENTE, (lf - q) / 20), [PARADO, ...pega('Loot', q, P(5.4, 14.62, 1.0), 'L', { q0: 44, vel: 1.2, segura: 4 }), ]);
    maos({}, [{ q, mao: 'L', pega: 'jarfoodtomatoes_ground' }]); galinhas(lf, 1.2);   // sem aceno: o pote parado no peito (acenando, ia para o rosto)
    const k = sm((lf - len * .4) / (len * .5)); camera(c, meio(p, P(7.0, 15), k), lerp(MEIO, LONGE * 1.2, k)); },
];
// pote na mão fica EM PÉ, como um pote cheio se segura (o encaixe padrão deitava a malha do chão de lado)
const QP = new THREE.Quaternion();
const potesEmPe = () => { S.g.updateMatrixWorld(true); S.g.traverse(o => { if (o.visible && o.userData.maoItem?.startsWith('jarfood')) { o.parent.getWorldQuaternion(QP); o.quaternion.copy(QP.invert()); o.updateMatrixWorld(true); } }); };
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { cabeca([{ de: -99, ate: 9999, cima: 6 }], lf); fn(lf, f, len, c); potesEmPe(); }), {
  antes: f => { MAPA.atualizar?.(f); mostra([]); H1.visible = H2.visible = COE.visible = false; } });
window.__E68 = { THREE, S, scene, PZ, MAPA, P, ITENS, topo, FOGAO };
