// lugares/cozinhaSub.js — a cozinha mobiliada da casaSuburbio (montada no EP66), sem as peças da história de lá. EP72.
import { THREE, PZ, scene } from '../engine.js';
import { sombras, umaLuz } from '../cenarios.js';
import { montarSandbox } from '../cena.js';
import { tamanho, TAM_K } from '../tomada.js';
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

export async function cozinhaSub(o72 = {}) {
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/casaSuburbio.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;   // câmera do episódio: sem take, a parede da frente pode ser cortada
CENA.pisos.forEach(p => { if (p.tex === 'grama_seca') p.tex = 'grama'; });
for (let x = -14; x < 34; x++) for (let z = -14; z < 44; z++) if (x < 0 || z < 0 || z > 29) CENA.pisos.push({ x, z, andar: 0, tex: 'grama' });   // o terreno passa do fim do mapa: sem canto vazio no alto do quadro
// saem os móveis da parede sul (de costas para a câmera), a neve e a pá; a cozinha volta arrumada nas paredes norte e oeste
const SAI = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'g10', 'g11', 'g12', 'g13', 'g14', 'g15', 'g16', 'g34', 'g50', 'g57', 'g79', 'g38', 'g20', 'g26', 'g28', 'g36', 'g42', 'g68', 'g24', 'g40', 'g41', 'g37', 'g39'];   // g79: azevinho encostado na janela, virava um bloco escuro atrás da parede norte
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !/snow|neve/i.test(o.item) && !SAI.includes(o.uid));
// CASA (Bruno, 25/12: "construção pela metade, sem quina"): uma regra só para todas as paredes, como o jogo recorta a casa.
// De fundo (norte de cada cômodo e oeste) = inteira; na frente da câmera (sul e leste, e as divisórias dos cômodos do sul) = cortada na mesma altura, até a quina
const PAR = CENA.paredes, parede = (x, z, lado, tex, abertura) => { let p = PAR.find(q => q.x === x && q.z === z && q.lado === lado); if (!p) PAR.push(p = { x, z, andar: 0, lado, tex }); p.tex = tex; if (abertura) p.abertura = abertura; else delete p.abertura; };
[10, 14, 18].forEach(x => parede(x, 17, 'n', x < 13 ? 'bege' : 'branca_rodape', 'porta')); parede(13, 13, 'o', 'branca_rodape', 'porta');   // vão interno com batente e a parede por cima, não um buraco até o alto
parede(6, 14, 'o', 'branca_rodape'); parede(9, 21, 'n', 'siding'); parede(11, 21, 'n', 'siding', 'porta');   // porta dos fundos no fim do deque, com o caminho livre (na frente da mesa ela ficava tapada)
PAR.forEach(p => { if ((p.lado === 'n' && p.z === 21) || (p.lado === 'o' && (p.x === 20 || ((p.x === 13 || p.x === 17) && p.z >= 17)))) { p.corte = .42; if (p.lado === 'o' && p.x < 20) p.tex = 'branca_rodape'; }
  if ((p.lado === 'o' && p.x === 6 && p.z >= 17) || (p.lado === 'n' && p.z === 17 && p.x <= 12)) p.tex = 'bege'; else if ((p.lado === 'o' && p.x === 6) || (p.lado === 'n' && p.z === 11)) p.tex = 'branca_rodape'; });   // por dentro, papel de parede; a tábua de fora só no que se vê de fora
{ const em = { g35: [15, 19], g21: [12, 15], g19: [8, 15], g17: [8, 12], g60: [8, 23], g61: [6, 23] }; CENA.objetos.forEach(o => { if (em[o.uid]) [o.x, o.z] = em[o.uid]; if (o.uid === 'g17') { o.item = 'movel.floors_rugs_01_8'; o.w = o.d = 3; } }); }   // cama dentro do quarto, TV fora do vão, cadeiras do quintal fora do caminho da porta
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, 0, 0], ...o });
[['f_bushes_1_75', 4.1, 19.6], ['d_plants_1_57', 4.6, 16.9], ['f_bushes_1_101', 3.3, 17.4], ['d_plants_1_20', 4.4, 18.9], ['f_bushes_1_68', 2.6, 18.6], ['d_plants_1_51', 3.5, 20.6], ['d_plants_1_60', 5, 21.4], ['f_bushes_1_99', 3, 15.4], ['d_generic_1_38', 4.3, 14.2], ['d_plants_1_32', 2.2, 16.6], ['d_plants_1_38', 6.6, 22.3], ['f_bushes_1_99', 7.4, 23.4], ]
  .forEach(([n, x, z], i) => novo('mato' + i, 'vegetacao.' + n, x, z));

// QUINTAL (Bruno, 25/12: "ajuste o cenario fora da casa"): cerca branca com portão, caminho do deque ao portão, canteiro junto da parede, horta de batata,
// churrasqueira, mesa, casinha do cachorro, composteira e brinquedos; calçada, rua e arbustos por fora da cerca
for (let x = 1; x < 21; x++) if (x !== 11) parede(x, 29, 'n', 'cerca_branca');
for (let z = 11; z < 29; z++) parede(1, z, 'o', 'cerca_branca'); for (let x = 1; x < 6; x++) parede(x, 11, 'n', 'cerca_branca');
for (let z = 21; z < 29; z++) parede(21, z, 'o', 'cerca_branca');
{ const em = { g69: [18.6, 26.2], g62: [15.6, 23], g63: [16.8, 23.6], g67: [16.6, 27.6] }; CENA.objetos.forEach(o => { if (em[o.uid]) [o.x, o.z] = em[o.uid]; }); }   // escorregador longe da mesa; casinha do cachorro à vista
const piso = (x, z, tex) => { CENA.pisos = CENA.pisos.filter(p => p.x !== x || p.z !== z); CENA.pisos.push({ x, z, andar: 0, tex }); };
for (let z = 24; z < 31; z++) piso(11, z, 'laje');
for (let x = -14; x < 34; x++) { for (const z of [31, 32]) piso(x, z, 'calcada'); for (let z = 33; z < 39; z++) piso(x, z, 'asfalto'); }
for (let x = 4; x < 8; x++) for (const z of [26, 27]) { piso(x, z, 'terra_escura'); novo('horta' + x + '_' + z, 'vegetacao.plantio_Potatoes_' + (5 + (x + z) % 3), x, z); }
for (let x = 14; x < 20; x++) novo('canteiro' + x, 'vegetacao.f_flowerbed_1_' + [0, 3, 6, 9, 13, 16, 19][x - 13], x, 21.1);
[['appliances_cooking_01_35', 12.4, 23.2], ['camping_01_9', 13.2, 25.6], ['camping_01_19', 2.4, 25.4]].forEach(([n, x, z], i) => novo('quintal' + i, 'movel.' + n, x, z));
[['f_bushes_1_75', 2.2, 28], ['f_bushes_1_101', 9, 28], ['f_bushes_1_75', 13.2, 28.1], ['f_bushes_1_68', 19.8, 28], ['f_bushes_1_68', 4.6, 30], ['f_bushes_1_99', 15.4, 30], ['d_plants_1_57', 9.4, 26.4], ['d_plants_1_20', 19.6, 23.4], ['d_generic_1_38', 3, 23.4], ['d_plants_1_51', 17.4, 27.8], ['d_plants_1_60', 12.6, 26.8]].forEach(([n, x, z], i) => novo('jardim' + i, 'vegetacao.' + n, x, z));

novo('tapete', 'movel.floors_rugs_01_16', 9, 18);   // centro da cozinha
if (o72.sem) CENA.objetos = CENA.objetos.filter(o => !o72.sem.test(o.item));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);   // o mapa centra o objeto no ladrilho (+.5)
const C = MAPA.C;
// tapete da cozinha a 2/3: inteiro entre a geladeira e a porta, sem passar debaixo da cadeira nem da parede
{ const T = []; C.G.traverse(o => { if (o.userData.uid === 'tapete') T.push(o); }); T.forEach(o => { const c1 = P(10.15, 18.45); o.scale.multiplyScalar(2 / 3); o.updateMatrixWorld(true); const c2 = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); o.position.x += c1.x - c2.x; o.position.z += c1.z - c2.z; }); }
// parede com vida: janela do jogo no vão, cortina, relógio, quadro, calendário e encardido
C.parede('W', 'fixtures_windows_01_16', 6, 18, { off: .02 }); 
C.parede('N', 'walls_decoration_01_105', 7, 17, { off: .055 }); C.parede('N', 'walls_decoration_01_48', 11, 17, { off: .055 }); C.parede('W', 'walls_decoration_01_51', 6, 17, { off: .055 });
// janela inteira (caixilho, vidro e cortina) nos vãos da sala e folha nas portas fechadas: nenhum buraco aberto para o quintal
for (const x of [8, 10, 17]) { C.parede('N', 'fixtures_windows_01_17', x, 11, { off: .02 }); C.parede('N', 'fixtures_windows_curtains_01_30', x, 11, { off: .035 }); }
C.parede('N', 'fixtures_doors_01_5', 13, 11, { off: .03 }); for (const x of [14, 18]) C.parede('N', 'fixtures_doors_01_1', x, 17, { off: .03 });
for (const [l, n, x, z] of [['W', 56, 6, 14], ['N', 35, 12, 11], ['W', 34, 13, 15], ['N', 42, 15, 11], ['N', 46, 15, 17]]) C.parede(l, 'walls_decoration_01_' + n, x, z, { off: .055 });   // quadros do jogo nas paredes nuas
// dentro de casa a luz é menor que no quintal: paredes, piso e chão mais escuros deixam ele como o ponto claro (L10)
{ const V = new Set(); C.G.traverse(o => [].concat(o.material || []).forEach(m => { if (m.color && !V.has(m)) { V.add(m); const u = String(m.map?.image?.src || m.map?.name || ''); m.color.multiplyScalar(/counters|shelving|tables|seating_indoor/.test(u) ? 1.45 : /floors|tilesandwood/.test(u) ? .35 : .52); } })); }
const NOVOS = C.G.children.length;
[[6, 1], [7, 17], [8, 5], [9, 17], [11, 1], [12, 17]].forEach(([x, n]) => C.parede('N', 'overlay_grime_wall_01_' + n, x, 17, { off: .012 })); [[17, 0], [18, 16], [19, 0], [20, 16]].forEach(([z, n]) => C.parede('W', 'overlay_grime_wall_01_' + n, 6, z, { off: .012 }));
[[6, 17, 0], [7, 18, 12], [8, 18, 40], [9, 18, 13], [10, 18, 24], [11, 18, 14], [12, 18, 27], [6, 19, 48], [7, 20, 20], [8, 20, 42], [10, 20, 15], [11, 19, 23], [12, 20, 41], [9, 19, 22], [10, 17, 12]].forEach(([x, z, n]) => C.chao('overlay_grime_floor_01_' + n, x, z, x, z, { y: .016 }));
C.G.children.slice(NOVOS).forEach(m => { m.material = new THREE.MeshLambertMaterial({ map: m.material.map, transparent: true, opacity: .7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); m.castShadow = false; m.userData.encardido = 1; });

// móveis em 3D (mesmo modelo e textura do jogo)
const M3 = await ler('./assets/tiles/moveis3d.json'), TEX = {}, T_BANC = .864, T_MESA = .736, T_FOGAO = .91, T_EST = .859, T_BAIXO = .1, T_ALTO = 1.62, T_GELA = 1.52;
const matDe = async m => { const tex = TEX[m] ||= await new THREE.TextureLoader().loadAsync(M3.modelos[m].tex); tex.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ color: '#d6d6d6', map: tex, alphaTest: .5, side: THREE.DoubleSide }); };
const caixa = (g, mat, [w, h, p, x, y, z, faces]) => { const geo = new THREE.BoxGeometry(w, h, p).translate(x, y, z), uv = geo.attributes.uv;
  faces.forEach(([u0, v0, u1, v1], f) => { for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0)); });
  const me = new THREE.Mesh(geo, mat); me.castShadow = me.receiveShadow = true; g.add(me); return me; };
const fecha = (b3, uid, sprite, m) => { scene.add(b3); umaLuz(b3); sombras(b3); b3.updateMatrixWorld(true); b3.userData.tile = sprite; b3.userData.pecas3d = m.split('+').map(k => k.split('@')[0]).filter(k => k !== sprite); b3.userData.h = new THREE.Box3().setFromObject(b3).max.y; b3.userData.uid3 = uid; return b3; };
const grupo = () => { const g = new THREE.Group(); g.userData.h = 1; return g; };
const movel = async (uid, sprite, cx, cz, rot = 0) => { const it = M3.itens[sprite], mat = await matDe(it.m), g = grupo(), b3 = grupo(); M3.modelos[it.m].caixas.forEach(c => caixa(g, mat, c));
  g.rotation.y = (it.base - rot) * Math.PI / 2; b3.add(g); b3.position.copy(P(cx, cz)); return fecha(b3, uid, sprite, it.m); };
for (const [u, s, x, z, r] of [['banc6', 'fixtures_counters_01_45', 6, 17, 0], ['banc7', 'fixtures_counters_01_45', 7, 17, 0], ['banc8', 'fixtures_counters_01_45', 8, 17, 0], ['mesa', 'furniture_tables_high_01_8', 8, 19.8, 0], ['estante', 'furniture_shelving_01_26', 6, 19.5, 3], ['fogao', 'appliances_cooking_01_12', 12, 17, 1], ['lixeira', 'trashcontainers_01_20', 12, 19.4, 1]]) await movel(u, s, x, z, r);

// Geladeira Branca com o freezer (em cima, FreezerPosition High) que abre: o desenho do jogo é fechado; a casca oca e a porta são acabamento, com a textura dela
const GELA = 'appliances_refrigeration_01_0', Y0 = .06, YD = 1.075, Y1 = 1.52, F0 = M3.modelos[GELA].caixas[0][6], FV = y => F0[4][1] + (y - Y0) / (Y1 - Y0) * (F0[4][3] - F0[4][1]);
const corta = (y0, y1) => F0.map((f, i) => i === 2 || i === 3 ? f : [f[0], f[1] + (y0 - Y0) / (Y1 - Y0) * (f[3] - f[1]), f[2], f[1] + (y1 - Y0) / (Y1 - Y0) * (f[3] - f[1])]);
const GEL = grupo(), PORTA = grupo(), DENTRO = [], EIXO = { x: .45, z: .25 };
{ const mat = await matDe(GELA); mat.color.multiplyScalar(.68); const g = grupo(), up = corta(YD, Y1), H = Y1 - YD, W = .9, e = .04, claro = new THREE.MeshBasicMaterial({ map: mat.map, color: '#dfe9ee', side: THREE.DoubleSide });
  caixa(g, mat, [.9, YD - Y0, .72, 0, (YD + Y0) / 2, -.08, corta(Y0, YD)]); caixa(g, mat, M3.modelos[GELA].caixas[1]);
  caixa(g, mat, [W, e, .66, 0, Y1 - e / 2, -.11, up]); caixa(g, mat, [e, H - e, .66, -W / 2 + e / 2, YD + (H - e) / 2, -.11, up]); caixa(g, mat, [e, H - e, .66, W / 2 - e / 2, YD + (H - e) / 2, -.11, up]); caixa(g, mat, [W, H - e, e, 0, YD + (H - e) / 2, -.42, up]);
  // forro claro com gelo (textura lateral da própria geladeira)
  const lado = up[0]; for (const c of [[W - 2 * e, H - e, .01, 0, YD + (H - e) / 2, -.395], [.01, H - e, .6, -W / 2 + e + .006, YD + (H - e) / 2, -.1], [.01, H - e, .6, W / 2 - e - .006, YD + (H - e) / 2, -.1], [W - 2 * e, .01, .6, 0, YD + .006, -.1]]) DENTRO.push(caixa(g, claro, [...c, Array(6).fill(lado)]));
  const pg = grupo(); caixa(pg, mat, [W, H, .06, -EIXO.x, YD + H / 2, 0, up]); caixa(pg, claro, [W - .1, H - .08, .012, -EIXO.x, YD + H / 2, -.034, Array(6).fill(lado)]); PORTA.add(pg); PORTA.position.set(EIXO.x, 0, EIXO.z); g.add(PORTA); GEL.add(g); GEL.position.copy(P(9, 17)); fecha(GEL, 'geladeira', GELA, GELA); GEL.userData.h = Y1; }
const porta = graus => { PORTA.rotation.y = graus * Math.PI / 180; PORTA.updateMatrixWorld(true); }, ABERTA = 152;

const LOTES = { Food: null, Household: ['dishtowel', 'ratpoisonbox', 'alarmclock', 'soap', 'sponge'], Memento: ['specimen_octopus', 'specimen_brain', 'mugspiffo', 'cube_ground', 'cattoy', 'hominid_skull', 'cameraexpensive_ground', 'capguncap'], Avulso: ['lamp', 'trapmouse', 'candelabra_ground', 'spiffoplushie'], Bug: ['plushabug', 'specimen_butterflies'], RecipeResource: ['magazine'], WaterContainer: ['bucket_ground', 'wateringcanground', 'drinkingglass'],
  Teddy: ['toybear_crafted_cotton'], Communications: ['radioblue_ground', 'walkietalkietoy'], Container: ['producebox_large', 'producebox_medium', 'cookiejar', 'lunchbox_ground', 'cooler_ground', 'paperbag_ground'], Cooking: ['cuttingboard_wood_ground', 'kettleground', 'mugblue', 'timer', 'plate_ground', 'strainer', 'whisk', 'ladle', 'cookingpotground', 'grillbrush_ground'], CookingWeapon: ['fryingpan', 'meatcleaver', 'rollingpin', 'knife', 'saucepan_world'], FirstAid: ['pillbottleground'], Gardening: ['potatoseedbag_ground'], Junk: ['checkerboard_ground', 'popcanredworld', 'crayons', 'papernapkins_ground'], Tool: ['megaphone'], Sports: ['soccerball'] };
for (const [l, n] of Object.entries(LOTES)) { const o = (await import(`../assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos(n ? { mesh: so(o.mesh, n), tex: so(o.tex, n) } : o); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {}, GI = C.G;
const poeItem = (uid, malha, x, z, y, giro = 0, o = {}) => { let m; try { m = PZ.itemModel(malha); } catch (e) { console.warn('EP66 sem malha', malha); return null; } const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z);
  if (o.tam) m.scale.multiplyScalar(o.tam / mx); else if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else { const alvo = TAM.itens[malha] || TAM.models[malha]; if (alvo) m.scale.setScalar(alvo / mx); }
  g.add(m); g.rotation.y = giro * Math.PI / 180; GI.add(g); g.updateMatrixWorld(true); g.position.copy(GI.worldToLocal(P(x, z))); g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g, true); g.position.y += y - b.min.y; g.updateMatrixWorld(true); g.userData.uid = uid; g.userData.item = malha; g.visible = !!o.fixo; ITENS[uid] = g; return g; };
// caixote de batata
const CX = [10.75, 17.02]; poeItem('caixote', 'producebox_large', ...CX, 0, 0, { fixo: 1 }); poeItem('caixote2', 'producebox_medium', 11.18, 16.9, 0, 0, { fixo: 1 }); { const b = new THREE.Box3().setFromObject(ITENS.caixote, true), topo = b.max.y; [[-.09, -.09], [.02, -.1], [.1, -.05], [-.1, .02], [.09, .06], [-.05, .1], [0, 0], [.03, .05]].forEach(([dx, dz], i) => { const g = poeItem('bat' + i, 'potato_ground', CX[0] + dx, CX[1] + dz, topo - .05 + (i > 5 ? .05 : 0), i * 53, { fixo: 1 }); g.userData.dentro = 'producebox_large'; g.userData.semApoio = 'dentro do caixote'; }); window.__TOPO_CX = topo; const g = poeItem('batnova', 'potato_ground', CX[0] - .03, CX[1] + .03, topo - .01, 30); g.userData.dentro = 'producebox_large'; g.userData.semApoio = 'dentro do caixote'; }
// luminária: acesa até "acaba"
const LUMI = poeItem('lamp', 'lamp', 6.05, 16.88, T_BANC, 30, { tam: .42, fixo: 1 }); LUMI.userData.item = 'lamp';
// o que enche a cozinha e ninguém comenta (Bruno, 24/12)
const naEstante = ([u, m, x, z0, y, g]) => { const z = z0 - .3; /* a estante recuou 0,3 m: a ponta furava a parede da frente */ const o = poeItem(u, m, x, z, y, g, { fixo: 1 }); if (!o) return; o.userData.dentro = 'furniture_shelving_01_26'; if (y === T_ALTO) o.userData.semApoio = 'tábua de cima medida (1,62 m); a sonda só conhece o topo dos postes (1,87 m)'; };
[['e0', 'jarfoodtomatoes_ground', 6.24, 19.0, T_EST, 20], ['e1', 'canclosedsoup', 6.24, 19.18, T_EST, 90], ['e2', 'specimen_octopus', 6.2, 19.42, T_EST, 90], ['e3', 'cookiejar', 6.16, 19.7, T_EST, 60], ['e4', 'canclosedcorn', 6.24, 19.92, T_EST, 120], ['e5', 'canclosedpeas', 6.24, 20.06, T_EST, 70], ['e6', 'jarfoodcarrots_ground', 6.24, 20.22, T_EST, 10], ['e7', 'cereal2', 5.96, 19.14, T_EST, 88], ['e8', 'cereal4', 5.96, 19.5, T_EST, 94], ['e9', 'whiskeybottle', 5.96, 20.04, T_EST, 0], ['e10', 'flour', 5.96, 20.3, T_EST, 80],
   ['e13', 'cooler_ground', 6.08, 19.78, T_BAIXO, 90], ['e14', 'trapmouse', 6.22, 20.22, T_BAIXO, 80], ['e15', 'canclosedchilli', 6.24, 20.42, T_BAIXO, 30],
  ['e16', 'plushabug', 6.18, 19.1, T_ALTO, 90], ['e17', 'hominid_skull', 6.12, 19.44, T_ALTO, 90], ['e18', 'specimen_butterflies', 6.0, 19.8, T_ALTO, 90], ['e19', 'megaphone', 6.12, 20.14, T_ALTO, 60], ['e20', 'saucepan_world', 6.1, 20.46, T_ALTO, 50]].forEach(naEstante);
[['d_tabua', 'cuttingboard_wood_ground', 6.8, 16.86, T_BANC, 10], ['d_sal', 'salt', 7.42, 16.68, T_BANC, 30], ['d_pim', 'pepper', 7.54, 16.68, T_BANC, 10], ['d_azeite', 'oilolive_ground', 7.04, 16.68, T_BANC, 20], ['d_vinagre', 'vinegar', 7.18, 16.68, T_BANC, 50], ['d_caneca', 'mugblue', 6.16, 17.06, T_BANC, 140], ['d_radio', 'radioblue_ground', 8.12, 16.72, T_BANC, 10], ['d_guard', 'papernapkins_ground', 8.4, 16.7, T_BANC, 5], ['d_pote', 'jarfoodbellpeppers_ground', 7.88, 16.68, T_BANC, 0], ['d_pote2', 'jarfoodeggplants_ground', 7.72, 16.68, T_BANC, 40], ['d_pano', 'dishtowel', 7.84, 17.08, T_BANC, 5],
  ['d_urso', 'toybear_crafted_cotton', 8.76, 16.86, T_GELA, 8], ['d_cereal', 'cereal', 9.28, 16.82, T_GELA, 12], ['d_lanche', 'lunchbox_ground', 9.02, 16.84, T_GELA, 0], ['d_ovos', 'eggcarton', 8.12, 17.07, T_BANC, 80], ['d_pao', 'bread', 8.66, 19.5, T_MESA, 80], ['d_timer', 'timer', 8.36, 16.88, T_BANC, 40], ['d_abac', 'pineapple_ground', 8.66, 19.98, T_MESA, 0],
  ['d_chaleira', 'kettleground', 11.95, 16.86, T_FOGAO, 200], ['d_copo', 'drinkingglass', 8.44, 19.76, T_MESA, 0], ['d_jogo', 'checkerboard_ground', 8.3, 19.46, T_MESA, 8], ['d_remedio', 'pillbottleground', 8.48, 20.12, T_MESA, 0], ['d_revista', 'magazine', 8.24, 20.12, T_MESA, 24], ['d_giz', 'crayons', 7.5, 19.5, T_MESA, 70],
  ['d_balde', 'bucket_ground', 6.35, 17.72, 0, 20], ['d_sacola', 'paperbag_ground', 12.05, 19.1, 0, 15], ['d_sementes', 'potatoseedbag_ground', 11.4, 17.9, 0, 40], ['d_bola', 'soccerball', 9.95, 19.35, 0, 0], ['d_brinq', 'walkietalkietoy', 9.5, 20.24, 0, 70], ['d_jornal', 'magazine', 10.3, 18.6, 0, 60], ['d_tigela', 'plate_ground', 10.75, 18.75, 0, 0], ['d_racao2', 'cancloseddogfood', 11.2, 18.6, 0, 30], ['d_lata', 'popcanredworld', 11.6, 19.5, 0, 0], ['d_racao', 'catfoodbag', 11.95, 18.3, 0, 80], ['d_barata', 'cockroach_ground', 10.2, 19.4, 0, 130]].forEach(([u, m, x, z, y, g]) => poeItem(u, m, x, z, y, g, { fixo: 1 }));

return { C, MAPA, CENA, catalogo, ITENS, P, poeItem, X0, Z0, T_BANC, T_MESA, T_FOGAO };
}
