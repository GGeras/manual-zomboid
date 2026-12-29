// EP 70 — O mês errado mata a horta — cenas 3D. Roteiro: roteiros/ep70-calendario-horta.md; decupagem: ep70.tomadas.json (14 tomadas).
// Lugar: o mapa da horta do Sandbox — fileiras de batata (z 27, e a de março em z 29), rabanete (z 25) e mesa de sementes (26; 26). Fim de tarde de verão.
import { THREE, PZ, S, scene, U } from './engine.js';
import { lamps } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq as seqKit, encosta, maos, hora, luz, som, cenario, sm, mundoDoJogo, poe, bichoDoJogo, PLANO, tamanho, TAM_K, ESC } from './tomada.js';
import { firme, contatos, cabeca } from './firme.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_lootmid', 's_lootlow', 's_emoteno', 's_emotethumbsdown', 's_emoteundecided', 's_emoteshrug', 's_emoteyes', 's_thumbsup', 's_emotewavehi', 's_lookphoto', 's_dig_trowel');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/horta.cena.json');
delete CENA.clima; CENA.objetos = CENA.objetos.filter(o => !['l11', 'l12', 'l13', 'l14', 'l15'].includes(o.uid)); delete CENA.camera; CENA.encaixe = true;
// saem os bichos (entram pelo kit) e o que a ficha tira: forcado, cesto, maçãs, corniso e as árvores grandes de perto
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['l167', 'l168', 'l204', 'l205', 'l209', 'l210', 'l233', 'l221', 'l86', 'fencing_01_120', 'l124', 'l125', 'l126', 'l127'].includes(o.uid) && o.z !== 31);
CENA.objetos.forEach(o => { if (o.uid === 'l166') Object.assign(o, { x: 26.2, z: 23 }); });   // enxada fora do caminho dele
// as fileiras que mudam de estado saem do mapa e entram por estado (uma cópia por estado, ligada por tomada)
const trecho = (z) => o => o.z === z && o.x >= 18 && o.x <= 25;
CENA.objetos = CENA.objetos.filter(o => !(/^vegetacao\.plantio_/.test(o.item) && (trecho(27)(o) || trecho(25)(o) || trecho(29)(o))));
const VEG = (await import('./assets/tiles/vegetacao.js')).default.plantio;
const FILEIRAS = {};
const fileira = (nome, z, cultura, estado, fase) => { const L = FILEIRAS[nome] = [];
  for (let x = 18; x <= 25; x++) { const uid = 'f_plant_' + nome + '_' + x, item = estado ? 'vegetacao.plantio_' + cultura + '_' + Math.min(6, fase) : 'vegetacao.vegetation_farming_01_1';
    CENA.objetos.push({ uid, item, categoria: 'vegetacao', x, z, andar: 0, rot: 0, w: 1, d: 1, ...(estado ? { anim: VEG[cultura].estados[estado][fase] } : {}) }); L.push(uid); } };
fileira('batata_verde', 27, 'Potatoes', 'saudavel', 5); fileira('batata_morta', 27, 'Potatoes', 'morto', 4); fileira('batata_arada', 27); fileira('batata_doente', 27, 'Potatoes', 'doente', 3); fileira('batata_morrendo', 27, 'Potatoes', 'morrendo', 4);
fileira('marco_verde', 29, 'Potatoes', 'saudavel', 5); fileira('marco_morta', 29, 'Potatoes', 'morto', 5);
fileira('rab_arada', 25); fileira('rab_broto', 25, 'Radishes', 'saudavel', 1); fileira('rab_grande', 25, 'Radishes', 'saudavel', 5);
CENA.objetos.push({ uid: 'mesa', item: 'movel.carpentry_02_21', categoria: 'movel', x: 26, z: 26, andar: 0, rot: 0, w: 1, d: 1 });   // mesa de sementes
// o uid das plantas diz "plant": os portões reconhecem planta pelo nome (só "l90" fazia a folha contar como poste na tangente da cabeça)
CENA.objetos.forEach(o => { if (/^vegetacao\.plantio_/.test(o.item) && !String(o.uid).startsWith('f_')) o.uid = 'plant_' + o.uid; });
for (let x = -12; x < CENA.largura + 4; x++) for (let z = 0; z < CENA.profundidade + 14; z++) if (x < 0 || x >= CENA.largura || z >= CENA.profundidade) CENA.pisos.push({ x, z, andar: 0, tex: 'grama' });
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
C.parede('N', 'fixtures_windows_01_17', 11, 2, { off: .02 }); C.parede('N', 'fixtures_windows_curtains_01_30', 11, 2, { off: .035 });   // vão da cozinha com a janela do jogo (A10)
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);
C.G.updateMatrixWorld(true);
const RAIO = new THREE.Raycaster();
const topo = (x, z, max = 1.3) => { RAIO.set(P(x, z, max), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(C.G, true).find(i => i.object.visible && i.object.isMesh); return h ? Math.max(0, h.point.y) : 0; };
const PECAS = {}; scene.traverse(o => { const u = o.userData.uid; if (u && String(u).startsWith('f_')) (PECAS[u] ||= []).push(o); });
const MESAS = []; scene.traverse(o => { if (o.userData.uid === 'mesa') MESAS.push(o); });
const semMesa = () => MESAS.forEach(o => { o.visible = false; });
const fileiras = (...l) => { const on = new Set(l.flatMap(n => FILEIRAS[n])); for (const [u, os] of Object.entries(PECAS)) os.forEach(o => { o.visible = on.has(u); }); };

// ---------- itens (malhas do jogo) ----------
const LOTES = { Gardening: ['potatoseedbag_ground', 'radishseedbag_ground', 'kaleseedbag_ground', 'trowel'], Food: ['redradish_ground'], Material: ['leatherstrips'], Memento: ['keyring_spiffo'] };
for (const [l, n] of Object.entries(LOTES)) { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {};
const poeItem = (uid, malha, x, z, o = {}) => { let m; try { m = PZ.itemModel(malha); } catch (e) { console.warn('EP70 sem malha', malha); return null; }
  const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z);
  if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else { const alvo = TAM.itens[malha] || TAM.models[malha]; if (alvo) m.scale.setScalar(alvo / mx); }
  g.add(m); g.rotation.y = (o.giro || 0) * Math.PI / 180; scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true);
  const y = o.y ?? topo(x, z); g.position.y += y - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); g.visible = false; ITENS[uid] = g; return g; };
poeItem('pbat', 'potatoseedbag_ground', 26, 25.64); poeItem('prab', 'radishseedbag_ground', 25.75, 25.9); poeItem('pcouve', 'kaleseedbag_ground', 26.22, 25.68);
poeItem('spiffo', 'keyring_spiffo', 26.3, 26.15); poeItem('pa', 'trowel', 25.72, 26.2, { giro: 60 }); poeItem('couro', 'leatherstrips', 25.9, 25.66);
poeItem('rabchao', 'radishseedbag_ground', 21.5, 24.4, { y: 0, giro: 20 });
const MESA = ['prab', 'pcouve', 'spiffo', 'pa'];
const mostra = (...l) => { const on = new Set(l.flat()); for (const [k, g] of Object.entries(ITENS)) g.visible = on.has(k); };

// ---------- bichos ----------
const bicho = m => { const g = bichoDoJogo(m); umaLuz(g); return g; };
const H1 = bicho('A_hen'), COE = bicho('A_rabbit'); COE.scale.setScalar(1.3);
const galinhaFora = (lf, x = 24.6, z = 24) => poe(H1, P(x, z), 1.2, 'hen_eat', lf * .8);
const galinhaMesa = lf => poe(H1, P(31, 21), .6, 'hen_eat', lf * .8);
const coelho = lf => poe(COE, P(15.5, 24), 1.6, 'rabbit_eat', lf * .8);

umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: 1.25 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// ---------- ajudas ----------
const FRENTE = Math.PI / 4, { fechado: FE } = PLANO;
const camera = (c, p, h, sy = .46) => camOn(c, p.x, p.z, h, sy);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const PARADO = [0, 's_idle', { loop: true }];
const CONT = { Loot: [64, 's_lootmid'], 'Loot:low': [19, 's_lootlow'] };
firme({ s_lootmid: 4, s_lootlow: 3, s_emoteshrug: 2, s_emotewavehi: 2, s_emoteyes: 2, s_emotethumbsdown: 2, s_thumbsup: 2 }, { s_lootmid: .4, s_lootlow: .4 }, ['potatoseedbag_ground', 'kaleseedbag_ground', 'leatherstrips']);
const seq = (lf, f, p, r, segs) => { const L = []; segs.forEach(([t, n, op = {}]) => { if (op.alvo) { const [k, clip] = CONT[n]; L.push({ q: t + (k - (op.q0 || 0)) / op.vel, clip, mao: op.mao, alvo: op.alvo, antes: op.antes ?? 24, fica: op.fica ?? 8, depois: op.depois ?? 20 }); } }); contatos(L, lf);
  const S2 = segs.filter((x, i) => !(x[1] === 's_idle' && segs[i + 1] && segs[i + 1][0] <= x[0] + 10));
  return seqKit(lf, f, p, r, S2, { novo: true, semGesto: true, semGiro: true, ancora: true }); };
const pega = (n, q, alvo, mao, o = {}) => { const vel = o.vel ?? 1, q0 = o.q0 ?? (n === 'Loot:low' ? 0 : 30); return [[Math.max(0, Math.round(q - (CONT[n][0] - q0) / vel)), n, { vel, q0, mis: n === 'Loot:low' ? 26 : 16, alvo, mao, depois: 26, ...o }], [q + (o.segura ?? 14), 's_idle', { mis: 24, loop: true }]]; };
const EM = (uid, dy = .04) => { const b = new THREE.Box3().setFromObject(ITENS[uid], true), p = b.getCenter(new THREE.Vector3()); p.y = b.max.y + dy; return p; };
const na = (k, w) => palavra(k, w);

// pontos de pé
const BAT = P(21, 26.1);
const TAMPO = 25.54;   // borda de cá do tampo (medida por raio: a caixa do sprite é maior que o tampo)
const BM = (() => { const b = new THREE.Box3(); scene.traverse(o => { if (o.userData.uid === 'mesa') b.expandByObject(o, true); }); return b; })();
const naMesa = uid => { const p = encosta('s_lootmid', EM(uid), { ry: 0, mao: 'R' }).p; p.z = Math.min(p.z, P(0, TAMPO).z - .2); return p; };
// os pacotes ficam na beira do tampo, ao alcance da mão
for (const k of ['pbat', 'pcouve', 'couro']) { ITENS[k].position.z = P(0, TAMPO + .12).z; ITENS[k].updateMatrixWorld(true); }
window.__BM = BM;
const M1 = naMesa('pbat'), M7 = naMesa('couro'), M11 = naMesa('pcouve'), MES = M1;
const RAB = P(22.2, 24.1), BAT2 = P(19, 26.1), BAT3 = encosta('s_lootlow', P(24, 26.85, .32), { ry: .5, mao: 'R' }).p;
const GANCHO = [4.7 / ESC, 3.8 / ESC];   // 27/12: quadro 0 de perto; fecha no estalo em que a fileira morre
const PERTO = FE * 1.1, MEIO = FE * 1.45, ABERTO = FE * 1.9, ALTO = FE * 2.4;

const TOMADAS = [
  // T0 gancho: fileira morta, pacote na mão; nega e baixa o polegar
  (lf, f, len, c) => { hora(16.0, 16.05); const q = na(0, 'morre'), viva = lf < q; fileiras(viva ? 'batata_verde' : 'batata_morta', 'rab_arada'); (PECAS['f_plant_batata_' + (viva ? 'verde' : 'morta') + '_22'] || []).forEach(o => { o.visible = false; }); mostra(MESA, 'pbat'); galinhaFora(lf);
    seq(lf, f, BAT, FRENTE * .5, [PARADO, [Math.max(2, q - 6), 's_emoteno', { vel: 1.1, mis: 10 }], [Math.min(len - 76, Math.max(q + 30, na(0, 'jogo') - 6)), 's_emotethumbsdown', { vel: 1, mis: 16 }]]);
    maos({ R: 'potatoseedbag_ground' });
    camera(c, meio(BAT, P(21, 27), .35).add(new THREE.Vector3(.07, 0, -.07)), lerp(GANCHO[0], GANCHO[1], sm((lf - q + 10) / 20))); },
  // T1: julho no milharal, ao lado do espantalho: chega andando com o pacote e para
  (lf, f, len, c) => { hora(16.1, 16.13); fileiras('batata_morta', 'rab_arada'); mostra(); semMesa();
    const t1 = Math.min(len - 45, 110), a = P(20.4, 22), b = P(21.6, 22), p = a.clone().lerp(b, clamp(lf / t1));
    seq(lf, f, p, lf < t1 ? Math.PI / 2 : lerp(Math.PI / 2, FRENTE * .5, sm((lf - t1) / 16)), [[0, 's_walk', { loop: true, vel: .8 }], [t1, 's_idle', { loop: true, mis: 28 }]]);
    maos({ L: 'potatoseedbag_ground' });
    camera(c, meio(p, P(19.6, 22), .2).add(new THREE.Vector3(-.35, 0, .35)), zoom(lf, len, MEIO * 1.12, MEIO)); },
  // T2: dentro de casa, na sala de jantar, lê o pacote
  (lf, f, len, c) => { hora(16.2, 16.25); fileiras('batata_morta', 'rab_arada'); mostra(MESA);
    const p = P(9.4, 7.4);
    seq(lf, f, p, FRENTE * .5, [[0, 's_lookphoto', { loop: true, vel: .7 }]]);
    maos({ L: 'potatoseedbag_ground' });
    som('player_reading_book_page_flip_01', { q: 6, causa: 'S', motivo: 'o pacote virado na mão', db: -18 });
    camera(c, meio(p, P(10.4, 6), .3).add(new THREE.Vector3(-.3, 0, .3)), zoom(lf, len, PERTO * 1.12, PERTO * 1.05)); },
  // T3: semeia na terra arada (vista do alto)
  (lf, f, len, c) => { hora(16.3, 16.35); fileiras('batata_arada', 'rab_arada'); mostra(MESA, 'pbat'); galinhaFora(lf);
    const q = Math.max(36, na(3, 'terra') - 2);
    seq(lf, f, BAT3, .5, [...pega('Loot:low', q, P(24, 26.85, .32), 'R', { segura: 60 })]);
    maos({});
    som('player_farming_sow_seeds_01', { q, causa: 'S', motivo: 'a semente cai na terra arada', db: -14 });
    camera(c, meio(BAT3, P(24, 26.85), .5), zoom(lf, len, PERTO * 1.12, PERTO * 1.02)); },
  // T4: os brotos doentes
  (lf, f, len, c) => { hora(16.4, 16.43); fileiras('batata_doente', 'rab_arada'); mostra(MESA, 'pbat'); galinhaFora(lf);
    seq(lf, f, BAT2, FRENTE * .5, [[-8, 's_emoteundecided', { vel: .9, mis: 14 }]]);
    maos({});
    camera(c, P(18.1, 26.1), zoom(lf, len, PERTO, PERTO * .94)); },
  // T5: agosto, mês ruim
  (lf, f, len, c) => { hora(16.5, 16.52); fileiras('batata_morrendo', 'rab_arada'); mostra(MESA, 'pbat'); galinhaFora(lf);
    seq(lf, f, BAT2, FRENTE, [PARADO, [Math.max(8, na(5, 'agosto') - 14), 's_emotethumbsdown', { vel: 1.1, mis: 14 }]]);
    maos({});
    camera(c, meio(BAT2, P(20, 27), .4), zoom(lf, len, ABERTO * 1.25, ABERTO * 1.15)); },
  // T6: anda pela fileira de março, que morre em "dois"
  (lf, f, len, c) => { hora(16.6, 16.68); const q = na(6, 'dois'), t1 = Math.min(len - 90, na(6, 'certa') - 20);
    fileiras('batata_morrendo', lf < q ? 'marco_verde' : 'marco_morta', 'rab_arada'); mostra(MESA, 'pbat'); galinhaFora(lf);
    const a = P(19, 28.4), b = P(22.6, 28.4), p = a.clone().lerp(b, clamp(lf / t1));
    seq(lf, f, p, lf < t1 ? Math.PI / 2 : lerp(Math.PI / 2, FRENTE * .5, sm((lf - t1) / 16)), [[0, 's_walk', { loop: true, vel: .9 }], [t1, 's_idle', { loop: true, mis: 14 }], [Math.min(len - 66, Math.max(t1 + 16, na(6, 'certa') - 20)), 's_emoteshrug', { vel: 1.1, mis: 14 }]]);
    maos({});
    camera(c, meio(p, P(p.x - X0 - .5, 29), .3), zoom(lf, len, MEIO * 1.15, MEIO * 1.05)); },
  // T7: convite, na bancada de trabalho: mostra as tiras de couro
  (lf, f, len, c) => { hora(16.75, 16.8); fileiras('batata_morta', 'rab_arada'); mostra(MESA);
    const p = P(24.8, 6.15);
    seq(lf, f, p, FRENTE * .5, [PARADO, [Math.max(14, na(7, 'bezerro') - 12), 's_lookphoto', { loop: true, vel: .7, mis: 16 }]]);
    maos({ L: 'leatherstrips' });
    camera(c, meio(p, P(23.6, 5), .5), zoom(lf, len, ABERTO * 1.06, ABERTO * 1.01)); },
  // T8: ara a terra e semeia rabanete
  (lf, f, len, c) => { hora(16.85, 16.9); const q = na(8, 'Are') + 24; fileiras('batata_morta', ...(lf >= q ? ['rab_arada'] : [])); mostra('rabchao'); coelho(lf); semMesa();
    seq(lf, f, RAB, 0, [[-20, 's_dig_trowel', { loop: true, vel: .9 }]]);
    maos({ R: 'trowel' });
    som('player_farming_dig_furrow_throwel_01', { q: Math.max(10, q - 12), causa: 'S', motivo: 'a pá entra na terra', db: -13 });
    camera(c, meio(RAB, P(22.2, 25), .4), zoom(lf, len, PERTO * 1.14, PERTO * 1.04)); },
  // T9: brotos verdes, polegar para cima
  (lf, f, len, c) => { hora(16.92, 16.96); fileiras('batata_morta', 'rab_broto'); mostra('rabchao'); coelho(lf); semMesa();
    seq(lf, f, RAB, lerp(0, FRENTE * .5, sm(lf / 16)), [PARADO, [Math.max(6, na(9, 'saúde') - 30), 's_thumbsup', { vel: 1, mis: 16 }]]);
    maos({});
    camera(c, meio(RAB, P(22.2, 25), .4), zoom(lf, len, MEIO * 1.08, MEIO)); },
  // T10: na despensa da cozinha, guarda o pacote para março e confirma
  (lf, f, len, c) => { hora(17.0, 17.05); fileiras('batata_morta', 'rab_broto'); mostra(MESA);
    const q = Math.max(34, na(10, 'março') + 4), p = P(11.4, 3.4);
    seq(lf, f, p, lf < q + 12 ? Math.PI : lerp(Math.PI, FRENTE * .5, sm((lf - q - 12) / 18)), [PARADO, [Math.max(2, q - 30), 's_lootmid', { vel: 1, mis: 14 }], [q + 26, 's_idle', { loop: true, mis: 16 }], [Math.min(len - 62, Math.max(q + 40, na(10, 'colha') - 10)), 's_emoteyes', { vel: 1.4, mis: 16 }], [len - 18, 's_idle', { loop: true, mis: 14 }]]);
    maos({ R: 'potatoseedbag_ground' }, [{ q, mao: 'R', larga: 'potatoseedbag_ground' }]);
    camera(c, meio(p, P(11.4, 2), .35), zoom(lf, len, MEIO, MEIO * .93)); },
  // T11: pega o pacote de couve e lê
  (lf, f, len, c) => { hora(17.1, 17.15); fileiras('batata_morta', 'rab_broto'); galinhaMesa(lf);
    const q = 34, ql = Math.max(q + 30, na(11, 'couve')); mostra(MESA.filter(u => !(u === 'pcouve' && lf >= q)), 'pbat');
    seq(lf, f, M1.clone().lerp(M11, sm(lf / 14)), 0, [PARADO, ...pega('Loot', q, EM('pcouve'), 'R', { q0: 36, segura: 8 }), [ql, 's_lookphoto', { loop: true, vel: .7, mis: 18 }]]);
    maos({}, [{ q, mao: 'R', pega: 'kaleseedbag_ground' }]);
    som('player_reading_book_page_flip_01', { q: ql + 6, causa: 'S', motivo: 'o pacote virado na mão', db: -18 });
    camera(c, M11, zoom(lf, len, PERTO * .96, PERTO * .9)); },
  // T12: resumo entre os repolhos e os tomates, com o rabanete na mão
  (lf, f, len, c) => { hora(17.2, 17.23); fileiras('batata_morta', 'rab_grande'); mostra();
    const p = P(31, 24);
    seq(lf, f, p, FRENTE * .5, [PARADO, [Math.max(12, na(12, 'rabanete') - 30), 's_thumbsup', { vel: 1, mis: 16 }]]);
    maos({ L: 'redradish_ground' });
    camera(c, meio(p, P(31, 22.8), .4), zoom(lf, len, MEIO * .97, MEIO * .91)); },
  // T13: pergunta; o vídeo fecha em loop: mesmo lugar, mesmo enquadramento e o pacote na mão, como no 1º quadro (G6)
  (lf, f, len, c) => { hora(17.3, 17.35); fileiras('batata_morta', 'rab_grande'); (PECAS.f_plant_batata_morta_22 || []).forEach(o => { o.visible = false; }); mostra(MESA, 'pbat'); galinhaFora(lf);
    seq(lf, f, BAT, FRENTE * .5, [PARADO, [10, 's_emoteshrug', { vel: 1, mis: 16 }], [len - 30, 's_idle', { loop: true, mis: 16 }]]);
    maos({ R: 'potatoseedbag_ground' });
    camera(c, meio(BAT, P(21, 27), .35).add(new THREE.Vector3(.07, 0, -.07)), lerp(PERTO, GANCHO[0], sm((lf - (len - 45)) / 40))); },
];
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { cabeca([{ de: -99, ate: 9999, cima: 6 }], lf); fn(lf, f, len, c); }), {
  antes: f => { MAPA.atualizar?.(f); mostra(); fileiras(); MESAS.forEach(o => { o.visible = true; }); H1.visible = COE.visible = false; } });
window.__E70 = { THREE, S, scene, PZ, MAPA, P, ITENS, topo, PECAS };
