// EP 76 — Apocalipse ou Surto: o mesmo zumbi, o pico mais cedo — cenas 3D. Roteiro: roteiros/ep76-apocalipse-surto.md; decupagem: ep76.tomadas.json (12 tomadas).
// Lugar: o mapa da rua do Sandbox, noite de inverno. T0–T7 na rua leste (lutas contínuas pelo kit horda); T8–T10 dentro da casa, barricando a porta dos fundos
// (parede norte: a única que a câmera vê por inteiro; a da frente fica cortada, como o jogo mostra quem está dentro). T11 volta ao 1º quadro.
import { THREE, PZ, S, scene, U, lamps, burst, puff, sun, hemi } from './engine.js';
import { pocaSangue } from './animacoes.js';
import { camOn, sombras, umaLuz, manchasNeve, nevada } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq, maos, leva, expr, guardaRoupa, roupa, hora, luz, som, cenario, sm, mundoDoJogo, lampiao, zumbiAnda, zumbiEm, aceno, horda, CLIPES_HORDA, PLANO, tamanho, TAM_K } from './tomada.js';
import { horda as elenco } from './combate.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });   // postes apagados: as luzes de palco do motor não entram
const G = 's_idleaimbat', R2 = 's_walkbwdaimbat';
prepara(CLIPES_HORDA, G, R2, 's_walkaimbat', 's_walkbat', 's_lookdown', 'z_idle_lunge', 's_emoteyes', 's_emotewipebrow', 's_walkaimbat', 's_idle', 's_walk', 's_run', 's_runbat', 's_shove_bat', 's_attackbat', 's_attackfloorbat', 's_walkbwdaimbat', 's_walkbwdaimbatslow', 's_idleaimbat', 's_hammer', 's_walkbwdnoaim1hand', 's_emoteshrug', 'z_walk', 'z_walk2', 'z_walk3', 'z_idle', 'z_doorbang', 'z_doorclaw');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/rua.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['l157', 'l158', 'l263', 'l212', 'l203', 'l204', 'l311', 'l148', 'l159', 'l93', 'l94', 'l97', 'l125', 'l126', 'l129'].includes(o.uid));
// os carros queimados saem do primeiro plano e de cima do ponto da luta: viram fundo
CENA.objetos.forEach(o => { if (o.uid === 'l185') Object.assign(o, { x: 34.8, z: 19.3 }); if (o.uid === 'l186') Object.assign(o, { x: 52, z: 19 }); });
// casa mobiliada e rua abandonada: carros batidos, cones, barril, malas (fora do caminho da luta, z 20–26)
const mais = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
mais('m1', 'movel.furniture_storage_01_52', 38, 8); mais('m2', 'movel.furniture_storage_01_13', 39, 8); mais('m3', 'movel.furniture_bedding_01_5', 41, 8, { w: 2, d: 2 });
mais('v1', 'veiculo.car_modern', 33.8, 17.2, { w: 2, d: 5, rot: 1, ferrugem: .5, dano1: 1 }); mais('v2', 'veiculo.car_suv', 33.5, 27.4, { w: 2, d: 5, rot: 1, ferrugem: .4, dano1: 1 });
mais('c1', 'objeto.cone_transito', 40.3, 18.5); mais('c2', 'objeto.cone_transito', 41.1, 18.9); mais('c3', 'objeto.barril_transito', 39.6, 19.4);
mais('k1', 'objeto.suitcase_ground', 41.6, 17.6); mais('k2', 'objeto.duffelbag_ground', 40.6, 26.8); mais('k3', 'objeto.suitcase_ground', 46.8, 27.1, { rot: 1 });
// parede da frente da casa leste cortada (o jogo corta a parede quando se está dentro)
CENA.paredes.forEach(p => { if (p.z === 14 && p.lado === 'n' && p.x >= 38 && p.x <= 48) p.corte = true; });
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x, y, Z0 + z);
// neve em placas na rua e na frente da casa (inverno)
const NEVE = manchasNeve(C, Array.from({ length: 56 }, (_, i) => [X0 + 34 + U.R(i * 3 + 1) * 18 - X0, Z0 + 14.6 + U.R(i * 3 + 2) * 15 - Z0, .5 + U.R(i * 7) * .9, .5 + U.R(i * 11) * .8,   .16 + U.R(i * 13) * .16]), { y: .03 });

// roupa do cenário: noite de inverno (casaco, gorro, bota)
guardaRoupa({ inverno: { casaco: ['M_jacket', 'jacket_sheepskin'], chapeu: ['woolyhat', 'woolyhat_white', '#a8443a'], corpo: [['clothingjeanstint', '#2b3040'], ['tshirt_white', '#d9d4c5'], 'armyboots'] } });

// ---------- itens do jogo ----------
const LOTES = { LightSource: ['lantern_hurricane_handleupon'], MaterialWeapon: ['plank'], ToolWeapon: ['hammer'], Container: ['toolbox_ground', 'garbagebag_ground'] };
for (const [l, n] of Object.entries(LOTES)) { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {};
const poeItem = (uid, malha, x, z, o = {}) => { let m; try { m = PZ.itemModel(malha); } catch (e) { console.warn('EP76 sem malha', malha); return null; }
  const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z), alvo = TAM.itens[malha] || TAM.models[malha];
  if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else if (alvo) m.scale.setScalar(alvo / mx); g.add(m); g.rotation.y = (o.giro || 0) * Math.PI / 180; scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true);
  g.position.y += (o.y || 0) - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); ITENS[uid] = g; return g; };
const LAMPS = [['A', 41.9, 24.6], ['B', 41.6, 23.0], ['C', 43.0, 22.5], ['D', 42.6, 23.0], ['E', 44.9, 18.0], ['F', 38.7, 12.0], ['G', 46.4, 19.9]].map(([k, x, z]) => [k, poeItem('lampiao' + k, 'lantern_hurricane_handleupon', x, z)]);
// lixo de rua do jogo (tiles trash_01 / d_trash_1) pisado na neve, onde a luta passa
[['trash_01_27', 43.2, 24.9], ['trash_01_24', 45.8, 24.4], ['d_trash_1_13', 46.4, 22.4], ['trash_01_33', 47.2, 21.0], ['d_trash_1_0', 43.0, 19.4], ['trash_01_18', 45.2, 25.8], ['trash_01_27', 47.6, 23.6], ['d_trash_1_13', 46.8, 19.8], ['trash_01_24', 41.2, 22.6], ['trash_01_33', 44.0, 21.6]].forEach(([n, x, z]) => { const m = C.placa(n, x, z); if (m) m.userData.tile = n; });
poeItem('caixa', 'toolbox_ground', 39.4, 11.2, { giro: 30 });
poeItem('lixo1', 'garbagebag_ground', 44.6, 19.6); poeItem('lixo2', 'garbagebag_ground', 40.2, 24.9, { giro: 70 });
LAMPS.forEach(([k, g]) => lampiao(g, { id: 'lampiao' + k, desde: 0 }));
const lamp = n => LAMPS.forEach(([k, g]) => { g.visible = k === n; });
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
// sangue velho na rua: a luta não começou agora
const VELHO = [[40.6, 24.8, .8], [45.6, 19.7, .9], [39.2, 21.6, .6], [47.8, 23.1, .7], [44.2, 26.6, .6]].map(([x, z, k], i) => { const g = pocaSangue(X0 + x, Z0 + z, k); g.rotation.y = i * 2.3; umaLuz(g); g.children.forEach(m => m.material.color.set('#4f4646')); return g; });
NEVE.traverse(o => { o.userData.uid = 'clima.neve_placa'; o.receiveShadow = false; });
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'inverno', metade: 24 });

// ---------- zumbis ----------
const Z = ids => elenco(ids, { seed: 76 });
document.getElementById('gl').style.filter = 'brightness(.9) contrast(1.18) saturate(1.08)';   // neve à noite estourava (Klistro, 29/12: realismo)
const ZA = await Z(['zumbi.traje_constructionworker_m', 'zumbi.traje_postal_m', 'zumbi.traje_teacher_f']);
const ZB = await Z(['zumbi.traje_police_m', 'zumbi.traje_nurse_f', 'zumbi.traje_farmer_m']);
const ZC = await Z(['zumbi.traje_generic01_m', 'zumbi.traje_constructionworker_m', 'zumbi.traje_fireman_m', 'zumbi.traje_hobbo_m', 'zumbi.traje_tourist_f', 'zumbi.traje_young_f']);
const ZD = await Z(['zumbi.traje_chef_m', 'zumbi.traje_mechanic_m', 'zumbi.traje_doctor_m', 'zumbi.traje_gigamart_employee_f', 'zumbi.traje_ranger_m', 'zumbi.traje_young_f']);
// fundo: os que ainda vêm chegando (a horda cresce: T5 a T7)
const ZE = await Z(['zumbi.traje_postal_m', 'zumbi.traje_nurse_f', 'zumbi.traje_farmer_m', 'zumbi.traje_police_m', 'zumbi.traje_teacher_f']);
const TODOS = [...ZA, ...ZB, ...ZC, ...ZD, ...ZE];

// ---------- vida da cena: sangue, neve que sobe na queda, bafo, golpe sentido ----------
const POCA = new Map(TODOS.map((z, i) => { const g = pocaSangue(0, 0, .55 + U.R(i * 5 + 3) * .35); g.rotation.y = i * 1.7; umaLuz(g); g.visible = false; g.children.forEach(m => m.material.color.set('#6e6a6a')); return [z, g]; }));
const osso = (o, n) => o.getObjectByName(n).getWorldPosition(new THREE.Vector3());
const sangue = (g, u, E, ry) => burst(E.x, g.tipo === 'chao' ? .25 : 1.3, E.z, u, g.tipo === 'empurra' ? 0 : 22, 11 + g.t, ry, .24);
const morto = (h, u, i) => { if (u < 12) return; h.g.updateMatrixWorld(true); const q = osso(h.g, 'Bip01_Pelvis'), c = osso(h.g, 'Bip01_Head');
  puff(q.x, .05, q.z, u - 12, { n: 7, seed: 40 + i, life: 34, spread: .65, rise: .3, size: .12, color: '#dfe6f2', op: .36 });
  const g = POCA.get(h); if (g && u >= 26) { g.visible = true; g.position.set(c.x, 0, c.z); g.crescer(clamp((u - 26) / 70)); } };
// bafo no frio (só na rua)
const bafo = f => { const u = f % 52; if (u > 30 || !S.g.visible) return; S.g.updateMatrixWorld(true); const c = osso(S.g, 'Bip01_Head'), ry = S.g.rotation.y;
  puff(c.x + Math.sin(ry) * .2, c.y + .03, c.z + Math.cos(ry) * .2, u, { n: 3, seed: 90 + Math.floor(f / 52), life: 30, spread: .07, rise: .2, size: .04, color: '#e4ecf8', op: .22 }); };

// ---------- lutas contínuas (kit) ----------
const somLuta = (g, l, z) => { if (g.tipo === 'gesto') return; som('batSwing', { q: l, causa: 'S', motivo: 'o taco', db: -18 }); if (g.tipo !== 'empurra') som('batHit', { q: l + 2, causa: z.g || z, motivo: 'o zumbi atingido', db: -16 }); };
const L = P;
// apr: de que lado cada zumbi chega (só no último passo), para não pisar no corpo do anterior
const reto = (n, g) => o => g(o).map(([t, k, x], i) => { const v = (window.__APR || APR)[n]?.[i]; return [t, k, { ang: 0, ...(v ? { ang: v[0], ...(v[1] != null ? { apr: v[1] } : {}), ...(v[2] ? { morte: v[2] } : {}) } : {}), ...x }]; });
// [ang, apr] por golpe (achados por busca: nenhum zumbi de pé sobre o caído)
const APR = {"A": [null, [0.85, 0.6, "z_hitdeath_uppercut"], [-1.3, -0.3, "z_death"], [-0.85, -1.8, "z_shotheadfallfwd"]], "B": [null, [-0.35, 1.2], [0, 0.6]], "C": [[0, 0, "z_shotheadfallfwd"], [0.35, 1.4, "z_hitdeath_uppercut"], [1, 1.8, "z_deathleft"], [0, -1.8, "z_death"], [1, 1.4, "z_death"], [-1.3, -1.8, "z_hitdeath_headright"], [0.35, -1.8, "z_death_2"]], "D": [[-1.3, null, null], [0.35, 1, null], [1, 0.3, null], [-1.35, -1.8, null], [-0.35, -0.6, "z_deathleft"], [-1.3, 1, "z_hitdeath_headright"]]};
const LA = horda({ tomadas: [0, 1], p0: L(42.2, 23.8), rumo: Math.PI * .58, zumbis: ZA, sangue, morto, guarda: G, recuo: R2, ataca: 'z_idle_lunge', sons: somLuta, vr: 0.03, recuoQ: 16, golpes: reto('A', ({ q }) => [[12, 'mata'], [52, 'mata'], [q(1, 'Novo Jogo'), 'mata']]) });
const LB = horda({ tomadas: [2], p0: L(43.8, 21.2), rumo: Math.PI * .62, zumbis: ZB, sangue, morto, guarda: G, recuo: R2, ataca: 'z_idle_lunge', sons: somLuta, golpes: reto('B', ({ q, fim }) => [[10, 'empurra'], [q(2, 'Velocidade') + 20, 'mata'], [q(2, 'corre') - 14, 'mata']]) });
const LC = horda({ tomadas: [3, 4], p0: L(44.0, 21.2), rumo: Math.PI * .55, zumbis: ZC, sangue, morto, guarda: G, recuo: R2, ataca: 'z_idle_lunge', sons: somLuta, vr: 0.033, recuoQ: 26, leque: .09, golpes: reto('C', ({ q, ini }) => [[ini(3) + 12, 'empurra'], [q(3, 'acerta'), 'mata'], [q(3, 'um'), 'empurra'], [q(4, 'Ataque'), 'bate'], [q(4, 'até dois'), 'mata'], [q(4, 'até dois'), 'volta', { junto: true }], [q(4, 'metade'), 'mata']]) });
const LD = horda({ tomadas: [5, 6], p0: L(43.6, 21.8), rumo: Math.PI * .58, zumbis: ZD, sangue, morto, guarda: G, recuo: R2, ataca: 'z_idle_lunge', sons: somLuta, golpes: reto('D', ({ q, fim }) => [[9, 'empurra'], [q(5, 'começo'), 'empurra'], [q(6, 'vinte e oito'), 'mata'], [q(6, 'No Surto') - 14, 'empurra'], [fim + 50, 'mata'], [fim + 110, 'mata']]) });

// ---------- ajudas ----------
const { fechado: FE } = PLANO, PERTO = FE * 1.15, MEIO = FE * 1.5, ABERTO = FE * 1.95, ALTO = FE * 2.4;
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const camera = (c, x, z, h, sy = .46, dx = .45) => camOn(c, x - dx, z + dx, h, sy);   // dx: sujeito à direita da nota lateral
const fixa = (c, Lh, lf, len, h, sy, dx) => { const m = Lh.centro(len >> 1, .55); camera(c, m.x, m.z, h, sy, dx); };
const cam = (c, Lh, lf, h, sy, dx) => { let x = 0, z = 0; for (let j = -18; j <= 18; j += 6) { const m = Lh.centro(Math.max(0, lf + j), .55); x += m.x / 7; z += m.z / 7; } camera(c, x, z, h, sy, dx); };
const bate = (f, a, t) => zumbiEm(a, t, Math.PI, [[((f % 70) - 70), 'z_doorbang']], { fundo: true });
const gemido = (z, q, n = '01') => som('zombie_vocal_B_aggro_V2_' + n, { q, causa: z.g || z, motivo: 'o zumbi gemendo', db: -18 });
// fora: índice do zumbi que gemeria fora do quadro (não toca)
const gemidos = (Lh, ids, lf, len, fora) => Lh.plano().ZS.forEach((z, i) => { if (!(i % 2) || i === fora) return; const q = z.ev[0].t - Lh.t(0) - 34 - (i * 9) % 23; if (q >= 2 && q < len - 20) gemido(ids[z.i], q, ['01', '03', '05'][i % 3]); });
const fundo = (lf, f, i0) => ZE.forEach((z, i) => { const ry = Math.PI * .58 + (i - 2) * .2, c = LD.plano().em(LD.t(0)), d = 7.2 + (i * 2.3) % 4;
  const de = P(0, 0); de.set(c.x + Math.sin(ry) * (d + 1), 0, c.z + Math.cos(ry) * (d + 1)); zumbiAnda(z, de, { x: c.x + Math.sin(ry) * 3.4, z: c.z + Math.cos(ry) * 3.4 }, i0 + lf + i * 11, .006 + (i % 3) * .002, i); });

// a tábua vai nas duas mãos, deitada na frente do corpo, e sobe até o vão (antes era um item pendurado numa mão, atravessando o ombro)
const TABUA = new THREE.Group(); { const m = PZ.itemModel('plank'); m.scale.multiplyScalar(.834 / 2.093); m.position.y = -.02; TABUA.add(m); TABUA.userData.uid = 'tabua_na_mao'; TABUA.userData.item = 'plank'; TABUA.userData.semApoio = 'nas duas mãos dele'; scene.add(TABUA); umaLuz(TABUA); sombras(TABUA); TABUA.visible = false; }
const carrega = (p, k) => { TABUA.visible = true; TABUA.position.set(lerp(p.x - .4, X0 + 38.13, k), lerp(.56, 1.27, k * k), lerp(p.z, Z0 + 10.52, k)); TABUA.rotation.set(0, 0, k * Math.PI / 2);
  leva('L', { ate: new THREE.Vector3(TABUA.position.x + .03, TABUA.position.y, TABUA.position.z - .24), w: 1 }); leva('R', { ate: new THREE.Vector3(TABUA.position.x + .03, TABUA.position.y, TABUA.position.z + .24), w: 1 }); };
// cabeça: olha o alvo (o próximo zumbi, a janela, quem assiste)
const olha = (v, w = .75) => expr({ olha: v, peso: w });
const mira = (Lh, lf) => { const t = Lh.t(lf), P0 = Lh.plano(), g = P0.G.find(g => g.z >= 0 && g.t > t - 14); if (!g) return; const z = P0.ZS[g.z], q = t < g.t ? z.S(t) : z.ev.find(e => e.t === g.t).E; olha(new THREE.Vector3(q.x, t < g.t + 4 ? 1.55 : .9, q.z), .7); };
// de frente para o meio do vão (z 10,5), a um braço da parede
const p8 = P(38.48, 10.47);
const PREGO = P(38.12, 10.88, 1.27), APOIO = P(38.2, 10.3, 1.2);   // mão R (no lado +z, o da câmera) bate, a outra segura a tábua do outro lado: braços sem cruzar
const CABO = .333, FACE = .11;   // martelo do jogo: pega → centro da cabeça e centro → face que bate (medido na malha)
const martela = (lf, q0, w, apoia) => { const u = (((lf - q0) % 26) + 26) % 26, k = u < 4 ? 0 : u < 19 ? sm((u - 4) / 15) : 1 - Math.pow((u - 19) / 7, 2);   // bate no quadro do som (u = 0), levanta e desce rápido
  const dir = a => new THREE.Vector3(Math.sin(a), Math.cos(a), 0), face = a => new THREE.Vector3(-Math.cos(a), Math.sin(a), 0);
  const a = lerp(-.45, .55, k), pega = PREGO.clone().addScaledVector(dir(-.45), -CABO).addScaledVector(face(-.45), -FACE).add(new THREE.Vector3(.05 * k, .05 * k, 0));   // pulso quase parado, o martelo gira em arco
  leva('R', { ferr: { pega, eixo: dir(a), face: face(a), cot: [0, -1, .6] }, w }); if (apoia) leva('L', { ate: APOIO, w }); };
const TOMADAS = [
  // T0 gancho: o zumbi na cara; empurra, recua, golpe em "menos"
  (lf, f, len, c) => { hora(21.0, 21.05); lamp('A'); LA.cena(lf, f); mira(LA, lf); maos({ R: 'baseballbat' }); gemido(ZA[0], 2);
    cam(c, LA, lf, (lf < 46 ? lerp(FE * 1.1, FE * .92, sm(lf / 40)) : lerp(FE * .92, FE * 1.2, sm((lf - 50) / 50))) * .8, .46, lerp(.02, -.18, sm((lf - 20) / 80))); },
  // T1: a luta continua; os dois cartões e NOVO JOGO
  (lf, f, len, c) => { hora(21.1, 21.15); lamp('A'); LA.cena(lf, f); mira(LA, lf); gemidos(LA, ZA, lf, len); maos({ R: 'baseballbat' }); cam(c, LA, lf, zoom(lf, len, FE * 1.75, FE * 1.68), .46); },
  // T2: três zumbis no mesmo passo, câmera alta
  (lf, f, len, c) => { hora(21.2, 21.25); lamp('B'); LB.cena(lf, f); mira(LB, lf); maos({ R: 'baseballbat' }); gemido(ZB[0], 20, '03'); cam(c, LB, lf, lerp(FE * 1.7, FE * 1.35, sm(lf / len)), .52); },
  // T3: um golpe, um zumbi
  (lf, f, len, c) => { hora(21.35, 21.4); lamp('C'); ITENS.lixo1.visible = true; LC.cena(lf, f); mira(LC, lf); gemidos(LC, ZC, lf, len, 1); maos({ R: 'baseballbat' }); fixa(c, LC, lf, len, zoom(lf, len, FE * 1.12, FE * 1.08), .52); },
  // T4: o golpe do Surto pega dois
  (lf, f, len, c) => { hora(21.45, 21.5); lamp('C'); ITENS.lixo1.visible = true; LC.cena(lf, f); mira(LC, lf); maos({ R: 'baseballbat' }); gemido(ZC[3], Math.max(10, palavra(4, 'segundo')), '05'); fixa(c, LC, lf, len, zoom(lf, len, FE * 1.72, FE * 1.62), .54, .3); },
  // T5: a horda cresce
  (lf, f, len, c) => { hora(21.7, 21.75); lamp('D'); LD.cena(lf, f); mira(LD, lf); fundo(lf, f, 0); maos({ R: 'baseballbat' }); gemido(ZD[0], 16, '03'); cam(c, LD, lf, zoom(lf, len, FE * 1.35, FE * 1.2), .46, .55); },
  // T6 virada: o pico, a câmera sobe
  (lf, f, len, c) => { hora(21.8, 21.85); lamp('D'); LD.cena(lf, f); mira(LD, lf); fundo(lf, f, len5()); maos({ R: 'baseballbat' }); gemido(ZD[1], 30, '05'); cam(c, LD, lf, zoom(lf, len, FE * 1.65, FE * 2.2), .5, .3); },
  // T7 convite: foge para a casa
  (lf, f, len, c) => { hora(21.9, 21.95); LAMPS.forEach(([k, g]) => { g.visible = k === 'G' || k === 'D' || k === 'F'; });
    const q0 = LD.plano().em(LD.t(0)), a = new THREE.Vector3(q0.x, 0, q0.z), b = P(46.6, 18.6), D = a.distanceTo(b), ry = Math.atan2(b.x - a.x, b.z - a.z), k = Math.min(1, Math.max(0, lf - 14) * .03 / D), p = a.clone().lerp(b, k);
    seq(lf, f, p, lerp(LD.plano().ry(LD.t(0)), ry, sm(lf / 16)), [[-20, G, { loop: true }], [14, 's_walkaimbat', { loop: true, vel: 1, mis: 10 }]], { semGesto: true });
    maos({ R: 'baseballbat' });
    zumbiAnda(ZD[1], P(42.0, 23.8), P(45.6, 20.0), lf, .024, 1); zumbiAnda(ZD[4], P(40.8, 22.0), P(44.4, 19.6), lf, .022, 2); zumbiAnda(ZD[5], P(46.0, 24.0), P(46.6, 20.6), lf, .02, 0);
    if (lf < 20) mira(LD, lf); else if (lf > 26 && lf < 74) olha('camera', .7);
    camera(c, lerp(a.x, b.x, .6 * sm(lf / len)), lerp(a.z, b.z, .6 * sm(lf / len)) - .2, zoom(lf, len, FE * 1.5, FE * 1.4), .46, .25); },
  // T8 solução: dentro da casa, tábua nas duas mãos até a janela, sobe no vão e prega
  (lf, f, len, c) => { hora(22.0, 22.05); lamp('F');
    const tq = Math.max(34, palavra(8, 'martelo') - 18), tp = Math.max(tq + 20, palavra(8, 'tábuas')), a = P(40.2, 10.47), b = p8, u = clamp(lf / tq), p = a.clone().lerp(b, u < .8 ? u / .9 : .8 / .9 + (1 - .8 / .9) * (1 - (1 - (u - .8) / .2) ** 2)), pregada = lf >= tp;
    seq(lf, f, p, -Math.PI / 2, [[0, 's_walk', { loop: true, vel: .8 }], [tq - 4, 's_idle', { loop: true, mis: 14 }], [tp - 12, 's_hammer', { loop: true, vel: .8, mis: 24 }]], { novo: true, semGesto: true });
    maos({}, [{ q: tp, mao: 'R', pega: 'hammer' }]); PLANK(pregada ? 1 : 0);
    if (!pregada) { carrega(p, sm((lf - tq) / (tp - tq - 2))); olha(PREGO, .6); }
    else { martela(lf, tp + 8, sm((lf - tp) / 8), lf < tp + 30); olha(PREGO, .7); }
    for (let q = tp + 8; q < len - 10; q += 26) { som('hammernail', { q, causa: 'S', motivo: 'o martelo dele', db: -12 }); farpas(lf - q - 3, q); }
    bater(lf - (len - 30));
    som('object_barricade_plank_hit_01', { q: len - 30, causa: porta[0], motivo: 'zumbi batendo lá fora', db: -16 });
    camera(c, p.x + .2, p.z + .1, zoom(lf, len, MEIO * 1.25, MEIO * 1.2), .52, 0); },
  // T9: o comando no menu, ele segue pregando
  (lf, f, len, c) => { hora(22.1, 22.15); lamp('F'); PLANK(1);
    seq(lf, f, p8, -Math.PI / 2, [[-30, 's_hammer', { loop: true, vel: .8 }]], { semGesto: true }); maos({ R: 'hammer' }); martela(lf, 6, 1, false); olha(lf > 42 && lf < 66 ? P(38.1, 10.9, 1.75) : PREGO, .7);
    for (let q = 6; q < len; q += 26) { som('hammernail', { q, causa: 'S', motivo: 'o martelo dele', db: -12 }); farpas(lf - q - 3, q); }
    bater(lf - 44); som('object_barricade_plank_hit_01', { q: 44, causa: porta[0], motivo: 'zumbi batendo lá fora', db: -17 });
    camera(c, p8.x + .2, p8.z + .1, zoom(lf, len, PERTO, PERTO * .92), .52, .35); },
  // T10 resumo: afasta para ver a porta pronta
  (lf, f, len, c) => { hora(22.2, 22.25); lamp('F'); PLANK(2);
    const k = clamp(lf / 50), p = p8.clone().lerp(P(39.8, 10.6), sm(k));
    seq(lf, f, p, -Math.PI / 2, [[0, 's_walkbwdnoaim1hand', { loop: true, vel: .8 }], [50, 's_idle', { loop: true, mis: 14 }], [len - 86, 's_emotewipebrow', { mis: 14 }]], { semGesto: true }); maos({ R: 'hammer' });
    olha((lf > 22 && lf < 52) || (lf > 76 && lf < len - 80) ? PREGO : 'camera', .75);
    som('object_barricade_plank_hit_01', { q: 24, causa: porta[0], motivo: 'zumbi batendo lá fora', db: -14 }); bater(lf - 24);
    som('object_barricade_plank_hit_01', { q: 78, causa: porta[0], motivo: 'zumbi batendo lá fora', db: -16 }); bater(lf - 78);
    camera(c, P(39.4, 10.3).x, P(39.4, 10.3).z, zoom(lf, len, MEIO * 1.05, ABERTO), .52); },
  // T11: volta ao 1º quadro
  (lf, f, len, c) => { hora(22.4, 22.45); lamp('A');
    const p = P(42.2, 23.8), ry = Math.PI * .58, E = { x: p.x + Math.sin(ry) * 1.15, z: p.z + Math.cos(ry) * 1.15 }, q = palavra(11, 'Apocalipse'), d = Math.max(0, q - lf) * .045;
    seq(lf, f, p, ry, [[0, 's_idleaimbat', { loop: true }], [Math.max(8, q - 6), 's_attackbat'], [q + 34, 's_idleaimbat', { loop: true, mis: 14 }]], { novo: true, semGesto: true }); maos({ R: 'baseballbat' });
    if (lf < q) zumbiAnda(ZA[0], { x: E.x + Math.sin(ry) * d, z: E.z + Math.cos(ry) * d }, { x: E.x, z: E.z }, 0, .012, 0);
    else zumbiEm(ZA[0], new THREE.Vector3(E.x, 0, E.z), ry + Math.PI, [[q, 'z_shovefall']], { fundo: true });
    zumbiAnda(ZA[1], { x: E.x + 1.1, z: E.z - .7 }, E, lf, .004, 1); zumbiAnda(ZA[2], { x: E.x + 1.2, z: E.z + .5 }, E, lf, .004, 2);
    olha(lf < q + 30 ? new THREE.Vector3(E.x, lf < q + 4 ? 1.55 : .7, E.z) : 'camera', .72);
    gemido(ZA[0], Math.max(4, len - 24));
    camera(c, p.x + Math.sin(ry) * .55, p.z + Math.cos(ry) * .55, zoom(lf, len, FE * 1.35, FE * 1.02), .46, .3); },
];

// tábua pregada na janela oeste da casa (carpentry_01_8 = 1 tábua do jogo na parede W)
C.parede('W', 'fixtures_windows_01_16', 38, 10, { off: .02 }); C.parede('W', 'fixtures_windows_curtains_01_28', 38, 10, { off: .035 });
const porta = [C.parede('W', 'carpentry_01_8', 38, 10, { off: .1 })].flat();
const PLANK = n => porta.forEach(o => { o.visible = n > 0; });
const BASE_P = porta.map(o => o.position.clone());
const bater = u => { if (u < 0 || u > 40) return; if (u < 12) porta.forEach((o, i) => { o.position.x = BASE_P[i].x + Math.sin(u * 2.4) * .025 * (1 - u / 12); });
  puff(X0 + 38.2, 1.55, Z0 + 10.35, u, { n: 8, seed: 61, life: 34, spread: .35, rise: -.55, size: .07, color: '#b9a488', op: .6 }); };
const farpas = (u, s) => { if (u < 0 || u > 16) return; const m = osso(S.g, 'Bip01_R_Hand'); puff(m.x - .08, m.y, m.z, u, { n: 4, seed: 70 + s, life: 16, spread: .16, rise: -.18, size: .035, color: '#c7a676', op: .8 }); };
scene.traverse(o => { if (o.isPoints && !o.userData.uid) o.userData.uid = 'clima.nevada'; });
const semNeve = new Set([8, 9, 10]);
const len5 = () => window.__CUTS[6] - window.__CUTS[5];
// a luz do lampião ativo passa em parte para uma fonte que projeta sombra (corpos, móveis); o resto da noite puxa para o azul da lua
const SOMBRA = new THREE.PointLight('#ffb066', 0, 9, 0); SOMBRA.castShadow = true; SOMBRA.shadow.mapSize.set(1024, 1024); SOMBRA.shadow.bias = -.004; SOMBRA.shadow.radius = 4; SOMBRA.shadow.camera.near = .2; SOMBRA.userData.fonte = 'Lantern_HurricaneLit'; scene.add(SOMBRA);
const QUENTE = new THREE.Color('#ffb066'), LUA = new THREE.Color('#8fa9e0'), CEU = new THREE.Color('#9bb2e6'), _w = new THREE.Vector3();
const noite = (f, k) => { sun.color.copy(LUA); hemi.color.copy(CEU); const rua = !semNeve.has(k); if (rua) { hemi.intensity *= .68; sun.intensity *= .75; }
  document.getElementById('gl').style.filter = rua ? 'brightness(.82) contrast(1.22) saturate(1.06)' : 'brightness(.88) contrast(1.16) saturate(1.06)'; SOMBRA.intensity = 0; const q = S.g.position; let alvo = null, d = 1e9;
  scene.traverse(o => { if (!o.isPointLight || o === SOMBRA || !o.userData.fonte || o.intensity <= 0) return; const k = o.position.distanceTo(q); if (k < d) { d = k; alvo = o; } });
  if (!alvo) return; SOMBRA.position.copy(alvo.position); SOMBRA.distance = alvo.distance; SOMBRA.intensity = alvo.intensity * .85; alvo.intensity *= .4; alvo.color.lerp(QUENTE, .35); };
// vinheta de cinema: o olho vai para o centro
{ const v = document.createElement('div'); v.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;background:radial-gradient(ellipse 75% 60% at 50% 50%, transparent 55%, rgba(3,7,20,.55) 100%)'; document.getElementById('gl').after(v); }
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { roupa('inverno'); fn(lf, f, len, c); const q = S.g.position; nevada(q.x, q.z, f, semNeve.has(i) ? 0 : .16); if (!semNeve.has(i)) bafo(f); }), {
  antes: f => { MAPA.atualizar?.(f); TABUA.visible = false; TODOS.forEach(z => { z.g.visible = false; }); PLANK(0); ITENS.lixo1.visible = ITENS.lixo2.visible = false; ITENS.caixa.visible = true; POCA.forEach(g => { g.visible = false; }); porta.forEach((o, i) => o.position.copy(BASE_P[i])); VELHO.forEach(g => { g.visible = true; }); }, depois: noite });
window.__E76 = { THREE, S, scene, PZ, MAPA, P, ITENS, LA, LB, LC, LD };
