// EP 75 — Nenhum traço dá Soldagem — cenas 3D. Roteiro: roteiros/ep75-profissao-pontos.md; decupagem: ep75.tomadas.json (12 tomadas).
// Lugar: ferro-velho da rodovia (cenario.ferroVelho), manhã de outono: porta da frente e lateral do escritório, caixa de ferramentas,
// bancada de chapa sobre pneu, fim do corredor e o táxi.
import { THREE, PZ, S, scene, U, pose } from './engine.js';
import { lamps } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { porta3d } from './portas3d.js';
import MOVEIS from './assets/tiles/moveis.js';
import { rodar, palavra, prepara, seq as seqKit, maos, hora, luz, som, cenario, sm, impacto, mundoDoJogo, poe, solda, andaBicho, bichoDoJogo, quem, PLANO, tamanho, TAM_K, ESC } from './tomada.js';
import { zumbiDoTraje } from './extra/zumbis.js';
import { firme, cabeca } from './firme.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_lootmid', 's_forage', 's_blowtorch', 'SewingCloth', 'VehicleWorkOnTire', 'VehicleWorkOnMid', 's_attack1h2', 's_emoteno', 's_emoteshrug', 's_emoteyes', 's_thumbsup', 'z_walk', 'z_idle', 'z_hit', 'z_deathleft', 's_shove', 's_walk');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/ferroVelho.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;
// saem os zumbis e o sobrevivente do mapa (ficha) e o que a ficha substitui: o rato entra pelo kit; roda e chapa do corredor viram bancada
CENA.objetos = CENA.objetos.filter(o => !/^(zumbi|personagem|animal)\./.test(o.item) && !['g61', 'g62'].includes(o.uid));
// a câmera olha de +x+z: a fileira de carcaças do sul, o caminhão e as árvores de perto ficariam na frente de tudo (C: primeiro plano)
CENA.objetos = CENA.objetos.filter(o => !(/^veiculo\./.test(o.item) && o.z >= 18) && !/industry_trucks/.test(o.item) && !(/^vegetacao\.arvore/.test(o.item) && o.x + o.z > 44) && !['g8', 'g3', 'g4', 'g10', 'g119', 'g71'].includes(o.uid));
// a folha 3D é mais estreita que o ladrilho: a parede fica inteira atrás das duas portas (com o vão sobrava uma fresta azul; Klistro, 30/12)
CENA.paredes.forEach(p => { if (p.lado === 'n' && p.z === 12 && (p.x === 33 || p.x === 35)) delete p.abertura; });
CENA.paredes = CENA.paredes.filter(p => !(p.lado === 'o' && p.x >= 38 || p.lado === 'n' && p.z >= 24));
CENA.objetos = CENA.objetos.filter(o => !(o.z >= 22 || (o.x < 10 && !/^veiculo\./.test(o.item)) || ['g7', 'g9'].includes(o.uid) || /furniture_storage_02_2$/.test(o.item)));
// telhado do escritório: telha do jogo (roofs_05) com sol e sombra (Klistro, 30/12)
CENA.telhados = [{ x0: 31, z0: 8, x1: 36, z1: 11, tex: 'roofs_05_54', parede: 'tijolo_escuro', altura: 1.15, beiral: .18, luz: true }];
// chão vivo como no EP74: grama no lugar do cascalho liso, trilha de terra gasta onde ele passa e calçada na frente do escritório
const solto = (x, z) => { const n = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return n - Math.floor(n); };
CENA.pisos.forEach(q => { if (!/cascalho|terra_batida|terra_escura|^terra$/.test(q.tex || '')) return;
  const calcada = q.x >= 31 && q.x <= 37 && q.z >= 12 && q.z <= 13, trilha = Math.abs(q.z - 14.6 - Math.sin(q.x * .55) * .8) < .75 && q.x > 24 && q.x < 37;
  q.tex = calcada ? 'calcada' : trilha ? 'terra' : solto(q.x, q.z) < .05 ? 'terra' : 'grama'; });
const TUFOS = ['vegetacao.d_generic_1_34', 'vegetacao.d_plants_1_45', 'vegetacao.d_plants_1_21'];
const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const PONTOS = [[33, 14, 5, 3], [27, 17.5, 4, 3], [29, 12.5, 4, 3], [35.5, 14, 4, 3], [31.5, 17, 4, 3], [15.5, 12, 5, 3], [17, 8, 4, 2]];
PONTOS.forEach(([cx, cz, rx, rz], k) => { for (let i = 0; i < 70; i++) {
  const n = k * 100 + i; if ([114, 219, 231, 204, 262, 263, 614, 627, 666, 147, 151, 208, 626, 646, 650, 668].includes(n)) continue; const a = rnd(n) * 6.28, d = .45 + .55 * rnd(n + 3), x = cx + Math.cos(a) * rx * d, z = cz + Math.sin(a) * rz * d;
  if (x > 30.6 && x < 37.4 && z < 12.6) continue;
  if (PONTOS.some(([px, pz]) => Math.hypot(x - px, z - pz) < 7 && (x - px) + (z - pz) > -.8)) continue;   // nada na frente de quem filma (câmera em +x +z)
  CENA.objetos.push({ uid: 'mato_' + n, item: TUFOS[n % 3], categoria: 'vegetacao', x: x - .5, z: z - .5, andar: 0, rot: 0, w: 1, d: 1 }); } });
[[31.9, 12.4], [31.2, 12.0], [11.0, 11.0], [12.0, 7.5], [17.5, 6.3], [28.0, 14.0], [13.2, 12.8], [29.4, 17.9], [13.2, 13.5], [12.6, 14.1], [13.9, 14.3], [19.0, 9.3], [36.6, 12.4], [37.3, 12.9]].forEach(([x, z], i) => CENA.objetos.push({ uid: 'lado_' + i, item: i % 2 ? 'vegetacao.f_bushes_1_73' : 'vegetacao.d_generic_1_34', categoria: 'vegetacao', x: x - .5, z: z - .5, andar: 0, rot: 0, w: 1, d: 1 }));
for (let x = -8; x < CENA.largura + 6; x++) for (let z = -6; z < CENA.profundidade + 10; z++) if (x < 0 || z < 0 || x >= CENA.largura || z >= CENA.profundidade) CENA.pisos.push({ x, z, andar: 0, tex: 'grama' });
// cenário cheio (Klistro, 30/12): pilhas de pneu, tambores, barris, paletes e lixo do jogo, sempre atrás ou ao lado da ação (nunca na frente da câmera)
[['movel.location_business_machinery_01_52', 30.3, 10.6], ['movel.location_business_machinery_01_41', 29.6, 11.0], ['movel.crafted_01_24', 30.2, 11.6], ['movel.industry_01_23', 27.0, 10.8], ['movel.construction_01_4', 27.9, 10.2],
  ['movel.location_business_machinery_01_51', 26.4, 11.8], ['movel.crafted_01_25', 24.0, 14.6], ['movel.industry_01_23', 24.7, 13.9], ['movel.location_business_machinery_01_52', 27.2, 13.6], ['movel.construction_01_5', 25.6, 13.2],
  ['movel.location_business_machinery_01_41', 22.8, 16.2], ['movel.industry_03_105', 29.9, 12.9], ['movel.location_business_machinery_01_51', 37.6, 11.4], ['movel.crafted_01_26', 38.2, 12.0],
  ['movel.location_business_machinery_01_52', 10.4, 12.2], ['movel.crafted_01_24', 10.0, 13.1], ['movel.industry_01_23', 18.2, 7.6], ['movel.location_business_machinery_01_51', 19.0, 8.4], ['movel.construction_01_5', 17.0, 6.8],
].forEach(([item, x, z], i) => CENA.objetos.push({ uid: 'cheio_' + i, item, categoria: 'movel', x: x - .5, z: z - .5, andar: 0, rot: 0, w: 1, d: 1 }));
[[28.2, 14.0], [30.2, 13.2], [25.4, 15.6], [14.0, 12.9], [17.6, 9.6], [26.8, 12.0]].forEach(([x, z], i) => CENA.objetos.push({ uid: 'lixo_' + i, item: 'vegetacao.d_trash_1_' + (i * 3 + 1), categoria: 'vegetacao', x: x - .5, z: z - .5, andar: 0, rot: 0, w: 1, d: 1 }));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
// ponto do roteiro (contínuo, em ladrilhos): o canto do ladrilho (x, z) é o ponto (x, z)
const W = (x, z, y = 0) => new THREE.Vector3(X0 + x, y, Z0 + z);
C.G.updateMatrixWorld(true);
const RAIO = new THREE.Raycaster();
const topo = (x, z, max = 1.2) => { RAIO.set(W(x, z, max), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(C.G, true).find(i => i.object.visible && i.object.isMesh); return h ? Math.max(0, h.point.y) : 0; };

// ---------- portas 3D do jogo (a porta que treme) ----------
const PORTA = MOVEIS['fixtures_doors_01_8'].m3d;
const porta = (dir, x, z) => { const P = porta3d(PORTA[dir]), g = new THREE.Group(); g.add(P.g); g.position.copy(dir === 'N' ? W(x + .5, z + .5) : W(x + .5, z + .5)); scene.add(g); umaLuz(g); sombras(g); g.userData.uid = 'porta_' + dir; P.set('Open', 0); return { g, P, dir }; };
const FRENTE_P = porta('N', 33, 12), LADO_P = porta('N', 35, 12);
// pancada: a folha cede um nada e volta (a animação Open do próprio arquivo, só o começo)
const bate = (porta, lf, golpes) => { let k = 0; golpes.forEach(q => { const u = lf - q; if (u >= 0 && u < 9) k = Math.max(k, Math.sin(u / 9 * Math.PI)); }); porta.P.set('Open', k * .055); porta.g.position.y = 0; return k; };

// ---------- itens (malhas do jogo) ----------
const LOTES = { Material: ['metalsheet', 'metalsheetsmall', 'thread', 'scrapmetal', 'wirestack'], Tool: ['needle', 'blowtorchground'], ToolWeapon: ['wrench'], VehicleMaintenance: ['lugwrench', 'wheel'], HouseholdWeapon: ['scissors'], Memento: ['jacketleather_ground'], FirstAid: ['rippedsheets'], Teddy: ['toybear'], Container: ['toolbox_ground'] };
for (const [l, n] of Object.entries(LOTES)) { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {};
const poeItem = (uid, malha, x, z, o = {}) => { let m; try { m = PZ.itemModel(malha); } catch (e) { console.error('KIT: EP75 sem malha', malha); return null; }
  const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z);
  if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else { const alvo = TAM.itens[malha] || TAM.models[malha]; if (alvo) m.scale.setScalar(alvo / mx); }
  g.add(m); g.rotation.set((o.tomba || 0) * Math.PI / 180, (o.giro || 0) * Math.PI / 180, 0, 'YXZ'); scene.add(g); g.position.copy(W(x, z)); g.updateMatrixWorld(true);
  const y = o.y ?? topo(x, z); g.position.y += y - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); g.visible = false; ITENS[uid] = g; return g; };
// porta da frente e loop
poeItem('sucata', 'scrapmetal', 32.4, 13.0, { y: 0 }); poeItem('caixa2', 'toolbox_ground', 34.6, 12.9);
// caixa de ferramentas
poeItem('caixa', 'toolbox_ground', 26.6, 17.2); const TAMPA_ = (() => { ITENS.caixa.visible = true; ITENS.caixa.updateMatrixWorld(true); RAIO.set(W(26.55, 17.2, 1), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(ITENS.caixa, true)[0]; ITENS.caixa.visible = false; return h ? h.point.y : .2; })();
poeItem('agulha', 'needle', 26.95, 17.0, { y: 0, giro: 30 }); poeItem('macarico', 'blowtorchground', 27.15, 17.35);
poeItem('chave', 'wrench', 26.22, 17.55, { giro: 70 }); poeItem('pneu', 'wheel', 24.7, 16.75); 
// bancada do Alfaiate: chapa sobre dois pneus
poeItem('p3a', 'wheel', 28.75, 12.5); poeItem('p3b', 'wheel', 29.3, 12.5); const Y3 = new THREE.Box3().setFromObject(ITENS.p3a, true).max.y;
poeItem('chapa3', 'metalsheet', 29.0, 12.5, { y: Y3 }); const T3 = new THREE.Box3().setFromObject(ITENS.chapa3, true).max.y;
poeItem('jaqueta', 'jacketleather_ground', 29.05, 12.5, { y: T3 }); poeItem('linha', 'thread', 29.3, 12.3, { y: T3 }); poeItem('tesoura', 'scissors', 29.3, 12.72, { y: T3, giro: 40 }); poeItem('trapo', 'rippedsheets', 28.8, 12.3, { y: T3 });
// corredor
poeItem('p5', 'wheel', 31.6, 16.6); const Y5 = new THREE.Box3().setFromObject(ITENS.p5, true).max.y; poeItem('chapa5', 'metalsheet', 31.6, 16.6, { y: Y5 + .06, giro: 12 }); ITENS.chapa5.userData.semApoio = 'apoiada no pneu'; const T5 = new THREE.Box3().setFromObject(ITENS.chapa5, true).max.y;
poeItem('arame', 'wirestack', 32.3, 16.9); poeItem('sucata5', 'scrapmetal', 31.3, 17.55); poeItem('maca5', 'blowtorchground', 31.65, 17.3, { giro: 40 });
// táxi
poeItem('chapinha', 'metalsheetsmall', 15.2, 11.4); poeItem('chavet', 'wrench', 15.0, 11.9, { giro: 20 }); poeItem('chaveroda', 'lugwrench', 14.6, 11.4); poeItem('roda', 'wheel', 13.6, 11.4);
// porta da frente: chapa encostada (T10) e maçarico no chão
poeItem('maca10', 'blowtorchground', 33.0, 13.0, { giro: -30 }); poeItem('chapa10', 'metalsheet', 33.85, 12.3, { tomba: 78, y: 0 });
const mostra = (...l) => { const on = new Set(l.flat()); for (const [k, g] of Object.entries(ITENS)) g.visible = on.has(k); };
const FRENTE_ITENS = ['sucata', 'caixa2', 'barr_frente'], CAIXA = ['caixa', 'agulha', 'macarico'], BANCA = ['p3a', 'p3b', 'chapa3', 'jaqueta', 'linha', 'tesoura'], CORR = ['p5', 'chapa5', 'arame', 'sucata5'], TAXI = ['chapinha', 'chaveroda', 'roda'];

// ---------- chapas presas na porta (barricada) ----------
const chapaNa = (uid, x, z, ry, y = .42) => { const g = poeItem(uid, 'metalsheet', x, z, { tomba: 90, giro: ry * 180 / Math.PI, y }); return g; };
chapaNa('barr_lado', 35.31, 12.135, 0, .94); ITENS.barr_lado.userData.semApoio = 'presa na porta (barricada)';

chapaNa('barr_frente', 33.3, 12.135, 0, 1.14); ITENS.barr_frente.userData.semApoio = 'presa na porta (barricada)';

// ---------- bichos e zumbi ----------
const RATO = bichoDoJogo('A_rat', 'white'); RATO.scale.setScalar(.74 * ESC / .7734); umaLuz(RATO); sombras(RATO);
const rato = (lf, pts) => andaBicho(RATO, pts, lf, 'rat_walk', { vel: .45 });
const ZG = await zumbiDoTraje('Retiree_M', scene); umaLuz(ZG.g); sombras(ZG.g); ZG.g.visible = false;
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: 1.3 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
// iluminação 3D (Klistro, 30/12): o desenho da parede levava a normal para cima (luz chapada, igual ao chão); com a normal da própria face
// cada lado da casa pega o sol de um jeito e projeta sombra
C.G.updateMatrixWorld(true);
C.G.traverse(o => { if (!o.isMesh || o.userData.telhado) return; const b = new THREE.Box3().setFromObject(o, true), t = b.getSize(new THREE.Vector3()); if (t.y < 1.5 || Math.min(t.x, t.z) > .1) return;
  o.geometry = o.geometry.clone(); const n = t.x < t.z ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1); n.applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion()).invert());
  const a = new Float32Array(o.geometry.attributes.position.count * 3); for (let k = 0; k < a.length; k += 3) n.toArray(a, k); o.geometry.setAttribute('normal', new THREE.BufferAttribute(a, 3)); o.castShadow = o.receiveShadow = true; });

// ---------- ajudas ----------
const CAM = Math.PI / 4, { fechado: FE } = PLANO;
const camera = (c, p, h, sy = .46, dx = 0) => camOn(c, p.x - dx * .7071, p.z + dx * .7071, h, sy);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const rumo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const PARADO = [0, 's_idle', { loop: true }];
firme({ s_lootmid: 4, s_forage: 3, s_emoteshrug: 2, s_emoteyes: 2 }, { s_lootmid: .4 }, ['metalsheet', 'rippedsheets', 'needle', 'wrench', 'w_blowtorch']);
const seq = (lf, f, p, r, segs) => seqKit(lf, f, p, r, segs, { novo: true, semGesto: true, semGiro: true, ancora: true });
const na = (k, w) => palavra(k, w);
const andar = (lf, a, b, t1) => a.clone().lerp(b, clamp(lf / t1));

// ---------- pontos ----------
const PORTA_P = W(33.02, 12.44), R_PORTA = rumo(PORTA_P, W(33.55, 12.02));
const CHAMA = W(33.45, 12.08, 1.0);
const CX = W(26.1, 17.72), R_CX = rumo(CX, W(26.5, 17.3));
const BAN = W(28.36, 12.55), R_BAN = Math.PI / 2;
const LAT = W(35.02, 12.5), R_LAT = rumo(LAT, W(35.55, 12.02));
const COR = W(31.0, 16.62), R_COR = Math.PI / 2;
const RODA = W(15.0, 11.45), R_RODA = 3 * Math.PI / 4, CAPO = W(16.5, 11.15), R_CAPO = Math.PI * .5;
const gancho = [4.6 / ESC, 3.9 / ESC];
const SOMBOR = 'player_crafting_welding_loop_01', PANCADA = 'thump1';
const somPorta = (q, porta, i) => som(i % 2 ? 'thump2' : PANCADA, { q, causa: porta.g, motivo: 'a porta treme', db: -9 });

// gancho e loop: ele solda a chapa na porta que treme
const gola = (lf, len, f, c, golpes, k) => {
  const bk = bate(FRENTE_P, lf, golpes), back = new THREE.Vector3(-Math.sin(R_PORTA), 0, -Math.cos(R_PORTA)), p = PORTA_P.clone().addScaledVector(back, .09 * bk);
  seq(lf, f, p, R_PORTA, [[-20, 's_blowtorch', { loop: true, vel: .8 }]]);
  maos({ R: 'w_blowtorch' });
  ITENS.barr_frente.position.z = W(0, 12.135).z + .05 * bk; ITENS.barr_frente.updateMatrixWorld(true);
  golpes.forEach((q, i) => { if (q >= 0 && q < len - 6) somPorta(q, FRENTE_P, i); });
  som(SOMBOR, { q: 4, causa: 'S', motivo: 'o maçarico aceso', db: -20 });
};

const DZ = { x: .985, z: .17 }, RY_Z = Math.atan2(DZ.x, DZ.z), T8_D = d => { const v = RODA.clone(); v.x += DZ.x * d; v.z += DZ.z * d; return v; };   // de onde o zumbi vem (sudeste: fora do caminho do capô)
const zumbiDoT8 = (lf, p, anda, golpes) => { const par = [(lf * .6) % PZ.clipLen('z_idle'), true]; let clip = anda || ['z_idle', ...par], recuo = 0;
  golpes.forEach(([q, nome]) => { const u = lf - q; if (u < 0) return; const n = PZ.clipLen(nome);
    if (/death/.test(nome)) { clip = [nome, Math.min(u, n - 1), false, null, u < 5 ? ['z_hit', 12, false, 1 - u / 5, 0] : undefined]; recuo = Math.max(recuo, .25) + .2 * sm(u / 12); }
    else { clip = ['z_idle', ...par, null, u < n ? [nome, u, false, Math.min(1, (n - u) / 10), 0] : undefined]; recuo = .28 * sm(u / 9) * (1 - .5 * sm((u - 18) / 14)); } });
  pose(ZG, { x: p.x + DZ.x * recuo, z: p.z + DZ.z * recuo, ry: RY_Z + Math.PI, clip }); ZG.g.scale.setScalar(ESC); ZG.g.visible = true; PZ.apoiar(ZG, 0); quem(ZG.g); };

const TOMADAS = [
  // T0: a porta treme; ele segura a chapa no corpo
  (lf, f, len, c) => { hora(15.5, 15.54); mostra(FRENTE_ITENS); rato(lf, [W(35.6, 12.45), W(37.4, 12.6)]);
    const q = na(0, 'custa'); gola(lf, len, f, c, [6, q, q + 34, q + 68, q + 102]);
    solda(lf, W(33.17, 12.16, 1.59));
    camera(c, meio(PORTA_P, W(33.6, 12.0), .5), lerp(gancho[0] * 1.03, gancho[1], sm((lf - 6) / 36)) * .96 * lerp(1, 1.3, sm((lf - 50) / 30)), .2, .42); },
  // T1: chega à caixa; pega a chave em "trabalho" e mostra
  (lf, f, len, c) => { hora(15.54, 15.59); const q = na(1, 'trabalho'), t1 = Math.max(44, Math.min(na(1, 'personagem') + 8, q - 30)), a = CX.clone().add(new THREE.Vector3(.85, 0, .47)), p = andar(lf, a, CX, t1); mostra(CAIXA, lf < q + 8 ? ['chave'] : []); rato(lf, [W(25.3, 16.4), W(25.7, 16.2)]);
    const ry = lf < t1 ? rumo(a, CX) : lerp(rumo(a, CX), Math.PI / 3, sm((lf - t1) / 14));
    seq(lf, f, p, ry, [[0, 's_walk', { loop: true, vel: .8 }], [t1, 's_idle', { loop: true, mis: 34 }], ...(q - 10 > t1 + 110 ? [[t1 + 46, 's_emoteshrug', { vel: .9, mis: 20 }], [t1 + 96, 's_idle', { loop: true, mis: 22 }]] : []), [q - 10, 's_lootmid', { vel: 1.1, mis: 22 }], [q + 24, 's_idle', { loop: true, mis: 30 }], ...(q + 130 < len ? [[q + 62, 's_emoteshrug', { vel: 1, mis: 18 }]] : [])]);
    maos({}, [{ q: q + 22, mao: 'R', pega: 'wrench' }].map(o => ({ ...o, q: q + 30 })));
    som('PZ_FootSteps_Concrete_01', { q: 4, causa: 'S', motivo: 'o passo no cascalho', db: -18 });
    camera(c, meio(CX, W(26.4, 17.3), .5), zoom(lf, len, FE * 1.65, FE * 1.4), .46, .35); },
  // T2: larga a chave em "Qualidade" e gesticula de frente
  (lf, f, len, c) => { hora(15.59, 15.64); mostra(CAIXA);
    const q = na(2, 'Qualidade') + 4;
    seq(lf, f, CX, Math.PI / 3, [PARADO, ...(q > 80 ? [[14, 's_emoteshrug', { vel: .9, mis: 14 }], [70, 's_idle', { loop: true, mis: 14 }]] : []), [Math.max(2, q - 10), 's_lootmid', { vel: 1.2, mis: 18 }], [q + 22, 's_idle', { loop: true, mis: 18 }], [Math.min(len - 62, Math.max(q + 30, na(2, 'devolve') - 50)), 's_emoteshrug', { vel: .9, mis: 30 }]]);
    maos({ R: 'wrench' }, [{ q: q - 16, mao: 'R', larga: 'wrench', onde: { x: W(26.3, 17.55).x, z: W(26.3, 17.55).z, y: 0 }, chao: 'wrench', fica: false }]);
    camera(c, meio(CX, W(26.4, 17.3), .4), zoom(lf, len, FE * .9, FE * .86), .46, .35); },
  // T3: bancada: pega o pano e costura a jaqueta
  (lf, f, len, c) => { hora(15.64, 15.69); const q = na(3, 'Alfaiate') + 6, qc = Math.max(q + 34, na(3, 'Costura')); mostra(BANCA, lf < q ? ['trapo'] : []);
    seq(lf, f, BAN, R_BAN, [PARADO, [Math.max(2, q - 16), 's_lootmid', { vel: 1, mis: 12 }], [qc, 'SewingCloth', { loop: true, vel: .9, mis: 18 }]]);
    maos({ R: 'needle' }, [{ q, mao: 'L', pega: 'rippedsheets' }]);
    camera(c, meio(BAN, W(29.0, 12.5), .55), zoom(lf, len, FE * 1.42, FE * 1.32)); },
  // T4: porta lateral: solda a chapa (barricada de metal)
  (lf, f, len, c) => { hora(15.69, 15.74); const q = na(4, 'Soldador') + 8; mostra('barr_lado', 'barr_frente', 'sucata');
    bate(LADO_P, lf, []); if (ITENS.sucata) { ITENS.sucata.position.x = W(36.2, 12.9).x; ITENS.sucata.position.z = W(36.2, 12.9).z; ITENS.sucata.updateMatrixWorld(true); }
    seq(lf, f, LAT, R_LAT, [[-20, 'Lua:ISBarricadeAction', { loop: true, vel: .8 }]]);
    maos({ R: 'w_blowtorch' });
    if (lf >= q) solda(lf, W(35.19, 12.16, 1.42));
    som('object_barricade_metal_place_01', { q, causa: ITENS.barr_lado, motivo: 'a chapa encosta na porta', db: -12 });
    som(SOMBOR, { q: q + 8, causa: 'S', motivo: 'o maçarico na chapa', db: -16 });
    camera(c, meio(LAT, W(35.6, 12.0), .5), zoom(lf, len, FE * 2.1, FE * 1.75), .46, .35); },
  // T5: entra andando no corredor, costurando
  (lf, f, len, c) => { hora(15.74, 15.79); const t1 = Math.max(42, na(5, 'caminho')), a = W(29.85, 17.5), p = andar(lf, a, COR, t1); mostra(CORR, ['maca5']); rato(lf, [W(30.9, 17.3), W(32.3, 17.0)]);
    const qc = Math.max(t1 + 10, na(5, 'Costureiro') - 6);
    seq(lf, f, p, lf < t1 ? rumo(a, COR) : lerp(rumo(a, COR), R_COR, sm((lf - t1) / 14)), [[0, 's_walk', { loop: true, vel: .8 }], [t1, 's_idle', { loop: true, mis: 14 }], [qc, 'SewingCloth', { loop: true, vel: .9, mis: 16 }]]);
    maos({ R: 'needle', L: 'rippedsheets' });
    som('PZ_FootSteps_Concrete_01', { q: 4, causa: 'S', motivo: 'o passo no cascalho', db: -18 });
    camera(c, meio(p, W(31.6, 16.6), .35), zoom(lf, len, FE * 2.0, FE * 1.55)); },
  // T6 virada: larga o pano, nega, troca a agulha pelo maçarico
  (lf, f, len, c) => { hora(15.79, 15.84); const q1 = na(6, 'Já') + 16, q2 = na(6, 'nenhum'), q3 = na(6, 'profissão'); mostra(CORR, lf < Math.min(q3 + 14, len - 22) ? ['maca5'] : []); 
    seq(lf, f, COR, R_COR, [[-20, 'SewingCloth', { loop: true, vel: .9 }], [Math.max(14, q1 - 16), 's_lootmid', { vel: 1.1, mis: 12 }], [Math.max(q1 + 20, q2 - 6), 's_emoteno', { vel: 1.1, mis: 14 }], [Math.max(q2 + 44, q3 - 36), 's_idle', { loop: true, mis: 18 }]]);
    maos({ R: 'needle', L: 'rippedsheets' }, [{ q: q1, mao: 'L', larga: 'rippedsheets', onde: { x: W(31.45, 16.4).x, z: W(31.45, 16.4).z, y: T5 }, chao: 'rippedsheets', fica: false }, { q: q1 + 4, mao: 'R', larga: 'needle', onde: { x: W(31.7, 16.5).x, z: W(31.7, 16.5).z, y: T5 }, chao: 'needle', fica: false }, { q: Math.min(q3 + 14, len - 22), mao: 'R', pega: 'w_blowtorch' }]);
    camera(c, meio(COR, W(31.55, 16.6), .4), zoom(lf, len, FE * 1.07, FE * 1.02), .46, .3); },
  // T7 convite: anda para o escritório
  (lf, f, len, c) => { hora(15.84, 15.89); const a = W(30.6, 14.6), b = W(34.2, 14.6), p = andar(lf, a, b, len + 30); mostra(CORR, 'barr_frente'); ['chapa5'].forEach(k => ITENS[k].visible = true);
    seq(lf, f, p, rumo(a, b), [[0, 's_walk', { loop: true, vel: .55 }]]);
    maos({ R: 'w_blowtorch' });
    som('PZ_FootSteps_Concrete_01', { q: 4, causa: 'S', motivo: 'o passo no cascalho', db: -18 });
    camera(c, meio(p, W(34.2, 14.4), .2), zoom(lf, len, FE * 2.1, FE * 1.95), .46, .2); },
  // T8: táxi — solda a chapa, pega a chave; o zumbi chega, leva um golpe (recua), volta e leva o segundo, que derruba de vez
  (lf, f, len, c) => { hora(15.89, 15.94); const qm = na(8, 'Mecânico'), q1 = Math.max(na(8, 'custa') + 6, qm + 52), q2 = Math.min(q1 + 46, len - 30);
    mostra(TAXI, lf < qm + 12 ? ['chavet'] : []);
    const pz = T8_D(.94), za = T8_D(3.6), qa = q1 - 8;
    zumbiDoT8(lf, lf < qa ? andar(lf, za, pz, qa) : pz, lf < qa ? ['z_walk', lf * .9, true] : null, [[q1, 'z_hit'], [q2, 'z_deathleft']]);
    const vira = sm((lf - (q1 - 48)) / 30);
    seq(lf, f, RODA, lerp(R_RODA, RY_Z, vira), [[-20, 's_blowtorch', { loop: true, vel: .8 }], [qm + 2, 's_idle', { loop: true, mis: 18 }], [q1 - 18, 's_attack1h2', { vel: .55, mis: 40 }], [q2 - 16, 's_attack1h2', { vel: .62, mis: 40 }], [q2 + 24, 's_idle', { loop: true, mis: 34 }]]);
    maos({ R: 'w_blowtorch' }, [{ q: qm - 14, mao: 'R', larga: 'w_blowtorch', onde: { x: W(14.4, 11.8).x, z: W(14.4, 11.8).z }, chao: 'blowtorchground', fica: false }, { q: qm + 12, mao: 'R', pega: 'wrench' }]);
    impacto(lf, [q1, q2], { x: RODA.x + DZ.x * .85, z: RODA.z + DZ.z * .85 }, { y: 1.2, dir: RY_Z });
    som(SOMBOR, { q: 4, causa: 'S', motivo: 'o maçarico na chapa', db: -18 });
    som('bathit', { q: q1, causa: 'S', motivo: 'a chave no zumbi', db: -8 });
    som('bathit', { q: q2, causa: 'S', motivo: 'a chave derruba o zumbi', db: -6 });
    camera(c, meio(RODA, pz, .6), zoom(lf, len, FE * 2.25, FE * 1.95), .4, .4); },
  // T9: mesmo táxi, mexe no capô
  (lf, f, len, c) => { hora(15.94, 15.99); mostra();
    const t1 = 54, a = W(15.3, 11.55), p = andar(lf, a, CAPO, t1); zumbiDoT8(999, T8_D(.94), null, [[0, 'z_deathleft']]);   // chega ao capô, trabalha
    seq(lf, f, p, lf < t1 ? rumo(a, CAPO) : lerp(rumo(a, CAPO), R_CAPO, sm((lf - t1) / 12)), [[0, 's_walk', { loop: true, vel: .7 }], [t1, 'VehicleWorkOnMid', { loop: true, vel: .8, mis: 22 }], ...(len - 58 > t1 + 60 ? [[len - 58, 's_idle', { loop: true, mis: 20 }], [len - 40, 's_emoteyes', { vel: 1, mis: 16 }]] : [])]);
    maos({ R: 'wrench' });
    som('PZ_FootSteps_Concrete_01', { q: 4, causa: 'S', motivo: 'o passo no cascalho', db: -18 });
    som('object_barricade_metal_hit_01', { q: t1 + 14, causa: 'S', motivo: 'a chave no motor', db: -14 });
    camera(c, meio(CAPO, W(16.0, 10.4), .25), zoom(lf, len, FE * 2.75, FE * 2.42), .4, .2); },
  // T10: volta à porta, pega maçarico e chapa
  (lf, f, len, c) => { hora(15.99, 16.04); const q1 = na(10, 'uso'), q2 = na(10, 'quatro'); mostra('sucata', 'caixa2', lf < len - 24 ? ['maca10', 'chapa10'] : ['barr_frente']); rato(lf, [W(35.6, 12.45), W(37.4, 12.6)]);
    bate(FRENTE_P, lf, []);
    seq(lf, f, PORTA_P, R_PORTA, [PARADO, [Math.max(2, q1 - 8), 's_lootmid', { vel: 1, mis: 14 }], [Math.max(q1 + 30, q2 - 14), 's_lootmid', { vel: 1, mis: 14 }], [len - 40, 's_blowtorch', { loop: true, vel: .8, mis: 16 }]]);
    maos({}, [{ q: len - 24, mao: 'R', pega: 'w_blowtorch' }]);
    camera(c, meio(PORTA_P, W(33.6, 12.0), .5), zoom(lf, len, FE * 1.5, FE * 1.9), .5, .45); },
  // T11: pergunta; fecha no enquadramento do 1º quadro
  (lf, f, len, c) => { hora(16.04, 16.1); mostra(FRENTE_ITENS); rato(lf, [W(35.6, 12.45), W(37.4, 12.6)]);
    gola(lf, len, f, c, [8, na(11, 'quatro'), na(11, 'porta')]);
    camera(c, meio(PORTA_P, W(33.6, 12.0), .5), gancho[0] * 1.03, .5, .36); },
];
const CIMA = [17, 24, 22, 8, 6, 15, 8, 30, 8, 32, 30, 10];
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => {  cabeca(i === 10 ? [{ de: -99, ate: len - 50, cima: CIMA[i] }, { de: len - 40, ate: 9999, cima: 10 }] : [{ de: -99, ate: 9999, cima: CIMA[i] }], lf); fn(lf, f, len, c); }), {
  antes: f => { if (ITENS.sucata) { ITENS.sucata.position.x = W(32.4, 13.0).x; ITENS.sucata.position.z = W(32.4, 13.0).z; } MAPA.atualizar?.(f); mostra(); ZG.g.visible = false; RATO.visible = false; FRENTE_P.P.set('Open', 0); LADO_P.P.set('Open', 0); } });
window.__E75 = { THREE, S, scene, PZ, MAPA, W, ITENS, topo, FRENTE_P, LADO_P };
