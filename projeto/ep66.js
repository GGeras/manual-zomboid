// EP 66 — 40 carnes no freezer — cenas 3D. Roteiro: roteiros/ep66-comida-estragando.md; decupagem: ep66.tomadas.json (13 tomadas).
// Lugar: a cozinha da casaSuburbio do Sandbox, começo de tarde de verão. Os móveis foram para as paredes que a câmera vê (norte e oeste); o mapa não muda.
// A energia cai em T5 ("acaba"): luminária, luz de dentro do freezer e zumbido param juntos e não voltam.
import { THREE, PZ, S, scene, U, puff, setCam, desenhaSo } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq as seqKit, maoEm, maos, hora, luz, som, cenario, sm, mundoDoJogo, aceno, zumbiAnda, tamanho, TAM_K, PLANO } from './tomada.js';
import { firme, contatos, cabeca } from './firme.js';
import { zumbiDoTraje } from './extra/zumbis.js';
const { lerp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara('s_idle', 's_lootmid', 's_loothigh', 's_lootlow', 's_emoteno', 's_emotethumbsdown', 's_emoteyes', 's_emotespooked', 's_emotesmellbad', 's_emoteclap', 's_thumbsup', 's_emotewavehi', 'z_walk');

// ---------- lugar ----------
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
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);   // o mapa centra o objeto no ladrilho (+.5)
const C = MAPA.C;
// tapete da cozinha a 2/3: inteiro entre a geladeira e a porta, sem passar debaixo da cadeira nem da parede
{ const T = []; C.G.traverse(o => { if (o.userData.uid === 'tapete') T.push(o); }); T.forEach(o => { const c1 = P(10.15, 18.45); o.scale.multiplyScalar(2 / 3); o.updateMatrixWorld(true); const c2 = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); o.position.x += c1.x - c2.x; o.position.z += c1.z - c2.z; }); }
// parede com vida: janela do jogo no vão, cortina, relógio, quadro, calendário e encardido
C.parede('W', 'fixtures_windows_01_16', 6, 18, { off: .02 }); C.parede('W', 'fixtures_windows_curtains_01_28', 6, 18, { off: .035 });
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
for (const [u, s, x, z, r] of [['banc6', 'fixtures_counters_01_45', 6, 17, 0], ['banc7', 'fixtures_counters_01_45', 7, 17, 0], ['banc8', 'fixtures_counters_01_45', 8, 17, 0], ['mesa', 'furniture_tables_high_01_8', 8, 19.8, 0], ['estante', 'furniture_shelving_01_26', 6, 19.5, 3], ['fogao', 'appliances_cooking_01_12', 12, 17, 1], ['cadeira', 'furniture_seating_indoor_02_56', 9.2, 20.0, 1], ['lixeira', 'trashcontainers_01_20', 12, 19.4, 1]]) await movel(u, s, x, z, r);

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

// ---------- itens (malhas do jogo) ----------
const LOTES = { Food: null, Household: ['dishtowel', 'ratpoisonbox', 'alarmclock', 'soap', 'sponge'], Memento: ['specimen_octopus', 'specimen_brain', 'mugspiffo', 'cube_ground', 'cattoy', 'hominid_skull', 'cameraexpensive_ground', 'capguncap'], Avulso: ['lamp', 'trapmouse', 'candelabra_ground', 'spiffoplushie'], Bug: ['plushabug', 'specimen_butterflies'], RecipeResource: ['magazine'], WaterContainer: ['bucket_ground', 'wateringcanground', 'drinkingglass'],
  Teddy: ['toybear_crafted_cotton'], Communications: ['radioblue_ground', 'walkietalkietoy'], Container: ['producebox_large', 'producebox_medium', 'cookiejar', 'lunchbox_ground', 'cooler_ground', 'paperbag_ground'], Cooking: ['cuttingboard_wood_ground', 'kettleground', 'mugblue', 'timer', 'plate_ground', 'strainer', 'whisk', 'ladle', 'cookingpotground', 'grillbrush_ground'], CookingWeapon: ['fryingpan', 'meatcleaver', 'rollingpin', 'knife', 'saucepan_world'], FirstAid: ['pillbottleground'], Gardening: ['potatoseedbag_ground'], Junk: ['checkerboard_ground', 'popcanredworld', 'crayons', 'papernapkins_ground'], Tool: ['megaphone'], Sports: ['soccerball'] };
for (const [l, n] of Object.entries(LOTES)) { const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos(n ? { mesh: so(o.mesh, n), tex: so(o.tex, n) } : o); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {}, GI = C.G;
const poeItem = (uid, malha, x, z, y, giro = 0, o = {}) => { let m; try { m = PZ.itemModel(malha); } catch (e) { console.warn('EP66 sem malha', malha); return null; } const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z);
  if (o.tam) m.scale.multiplyScalar(o.tam / mx); else if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / mx); else { const alvo = TAM.itens[malha] || TAM.models[malha]; if (alvo) m.scale.setScalar(alvo / mx); }
  g.add(m); g.rotation.y = giro * Math.PI / 180; GI.add(g); g.updateMatrixWorld(true); g.position.copy(GI.worldToLocal(P(x, z))); g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g, true); g.position.y += y - b.min.y; g.updateMatrixWorld(true); g.userData.uid = uid; g.userData.item = malha; g.visible = !!o.fixo; ITENS[uid] = g; return g; };
// freezer cheio: pilha de Carne Bovina à vista (15 malhas; a conta de 40 é da fala e da modal)
const CARNES = []; { let n = 0; for (const [y, l] of [[0, 6], [1, 5], [2, 4]]) for (let i = 0; i < l; i++) { const x = 9 - .26 + (i % 3) * .26 + (y % 2) * .05, z = 17 - .27 + Math.floor(i / 3) * .27; CARNES.push(poeItem('fz' + n++, 'beef', x, z, YD + .012 + y * .098, 80 + ((i * 37 + y * 53) % 50) - 25)); } }
CARNES.forEach(g => { g.userData.dentro = GELA; g.userData.semApoio = 'pilha dentro do freezer (casca oca do episódio)'; });
// mesa: três carnes (fresca, não fresca, podre); depois, carne e batatas
poeItem('m_fresca', 'beef', 7.42, 19.95, T_MESA, 70); poeItem('m_media', 'beef', 7.74, 19.8, T_MESA, 110); poeItem('m_podre', 'beefrotten', 8.06, 19.7, T_MESA, 60);
poeItem('f_carne', 'beef', 7.45, 19.95, T_MESA, 75); [[7.8, 19.82], [7.92, 20.02], [8.04, 19.8]].forEach(([x, z], i) => poeItem('f_bat' + i, 'potato_ground', x, z, T_MESA, i * 70));
// bancada: a que entrou fresca e a que entrou quase podre
poeItem('b_boa', 'beef', 7.14, 17.0, T_BANC, 75); poeItem('b_quase', 'beef', 7.45, 17.0, T_BANC, 110); poeItem('b_podre', 'beefrotten', 7.45, 17.0, T_BANC, 110);
poeItem('b_uso', 'beef', 6.84, 17.0, T_BANC + .02, 95);   // a carne que ele tirou na T9, já na tábua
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

// luz de preenchimento nele (sobe a sombra sem estourar a pele): cor × k + um pouco da própria textura
let KT = 0; const realce = (k, e) => S.g.traverse(o => { if (o.isSkinnedMesh) [].concat(o.material || []).forEach(m => { if (!m.color || !m.emissive) return; m.color.multiplyScalar(k); m.emissiveIntensity += e; }); });   // depois da luz do kit, que refaz a cor a cada quadro; ele é o ponto claro da cozinha (L10)
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'verão' });
// luz da luminária e de dentro do freezer (só com energia)
const pl = (cor, fonte, p, dist) => { const l = new THREE.PointLight(cor, 0, dist, 1.2); l.userData.fonte = fonte; l.position.copy(p); scene.add(l); return l; };
const L_LUMI = pl('#ffcf8a', 'luminaria', P(6.15, 17.02, T_BANC + .42), 8), L_FREE = pl('#cfeaff', 'lampada do freezer', P(9, 17.05, Y1 - .12), 1.5);
{ const b = new THREE.Mesh(new THREE.SphereGeometry(.022, 8, 6), new THREE.MeshBasicMaterial({ color: '#f4fbff' })); b.userData.uid = 'lampada_freezer'; b.userData.item = 'lampada_freezer'; b.userData.semApoio = 'presa no teto do freezer'; b.position.copy(P(9, 16.95, Y1 - .065)); scene.add(b); }
const HALO = new THREE.Sprite(new THREE.SpriteMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,220,150,.9)'); g.addColorStop(1, 'rgba(255,200,110,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); HALO.position.copy(P(6.06, 16.9, T_BANC + .33)); HALO.scale.setScalar(.6); HALO.userData.uid = 'efeito.luz_luminaria'; scene.add(HALO);
const energia = (k, aberto = 0) => { L_LUMI.intensity = 5.6 * k; L_FREE.intensity = .8 * k * aberto; HALO.material.opacity = .75 * k; HALO.visible = k > .01; DENTRO.forEach(o => { o.material.color.set('#dfe9ee').multiplyScalar(.42 + .58 * k); }); };
const ZB = await zumbiDoTraje('Bathrobe', scene); umaLuz(ZB.g); sombras(ZB.g); ZB.g.traverse(o => [].concat(o.material || []).forEach(m => m.color && m.color.multiplyScalar(1.7))); ZB.g.visible = false;
const zumbiFora = (lf, z0, z1, x = 4.1) => { ZB.g.visible = true; zumbiAnda(ZB, P(x, z0), P(x, z1), lf, .02); };

// ---------- pontos ----------
const FRENTE = Math.PI / 4, LESTE = Math.PI / 2, { fechado: FE, medio: ME, aberto: AB } = PLANO;
const camera = (c, x, z, h, sy = .45) => camOn(c, x, z, h, sy), zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const E_GEL = P(8.45, 17.66), R_GEL = 2.48, E_BAN = P(6.98, 17.4), R_BAN = 2.28, E_MESA = P(6.88, 19.75), R_MESA = 1.6, E_CX = P(10.64, 17.59), R_CX = 2.55, E_MEIO = P(8.7, 18.15);
const MID = 64, ALTA = 62, BAIXA = 19, naMao = (clip, p, ry, mao, dx = 0, dy = 0, dz = 0) => maoEm(clip, p, ry, mao).add(new THREE.Vector3(dx, dy, dz));
const EM = (uid, dy = .05) => { const b = new THREE.Box3().setFromObject(ITENS[uid], true), p = b.getCenter(new THREE.Vector3()); p.y = b.max.y + dy; return p; }, BORDA = (uid, dx, dz) => EM(uid, -.03).add(new THREE.Vector3(dx, 0, dz));
const A_FRE = naMao('s_loothigh', E_GEL, R_GEL, 'L', .04, -.02, -.1), A_GEL = naMao('s_lootmid', E_GEL, R_GEL, 'L', .02, .08, -.04), A_POR = naMao('s_loothigh', E_GEL, R_GEL, 'L', .06, .068, -.06);
// a mão vai junto da porta enquanto ela está ao alcance: ponto da porta à mesma distância da dobradiça
const naPorta = g => { const r = P(9 + EIXO.x, 0).x - A_POR.x, a = g / Math.cbrt(1 + (g / 38) ** 3) * Math.PI / 180, h = P(9 + EIXO.x, 17 + EIXO.z); return new THREE.Vector3(h.x - r * Math.cos(a), A_POR.y, Math.max(A_POR.z, h.z + r * Math.sin(a) + .05)); };
const CONT = { 'Loot': [MID, 's_lootmid'], 'Loot:high': [ALTA, 's_loothigh'], 'Loot:low': [BAIXA, 's_lootlow'] };
firme({ s_lootmid: 4, s_loothigh: 4, s_lootlow: 3, s_emoteno: 2, s_emotewavehi: 2, s_emoteyes: 2, s_emotethumbsdown: 2, s_thumbsup: 2, s_emotespooked: 2, s_emotesmellbad: 2, s_emoteclap: 2 }, { s_lootmid: .4, s_loothigh: .4, s_lootlow: .4 }, ['beef', 'potato_ground']);
// ação com alvo: q = quadro do contato; a mão chega ao alvo por cima do clipe do jogo (firme.js)
const seq = (lf, f, p, ry, segs) => { const L = []; segs.forEach(([t, n, op]) => { if (op.alvo) { const [k, clip] = CONT[n]; L.push({ q: t + (k - (op.q0 || 0)) / op.vel, clip, mao: op.mao, alvo: op.alvo, antes: op.antes ?? 26, fica: op.fica ?? 8, depois: op.depois ?? 18 }); } }); contatos(L, lf);
  // o kit escolhe o clipe pela altura do alvo (≥ 1,3 m = alto): o vão do freezer fica logo abaixo disso, e a mão certa é a do clipe alto
  const SG = segs.map(([t, n, op]) => [t, n, n === 'Loot:high' && op.alvo ? { ...op, alvo: op.alvo.clone().setY(Math.max(1.31, op.alvo.y)) } : op]); return seqKit(lf, f, p, ry, SG, { novo: true, semGesto: true, semGiro: true, ancora: true, semExpr: true }); };
const toca = (q, n, vel, q0) => Math.max(0, Math.round(q - (CONT[n][0] - q0) / vel));
// uma ação com contato em q, saindo do parado e voltando ao parado
const pega = (n, q, alvo, mao, o = {}) => { const vel = o.vel ?? 1, q0 = o.q0 ?? (n === 'Loot:low' ? 0 : 30); return [[toca(q, n, vel, q0), n, { vel, q0, mis: 18, alvo, mao, depois: 28, ...o }], [q + (o.segura ?? 16), 's_idle', { mis: 28, loop: true }]]; };
// rosto virado de leve para a câmera (firme.js) enquanto a mão não está no alvo
const olha = (lf, p, qs, mais = []) => { const cam = p.clone().add(new THREE.Vector3(4, 1.9, 4)), L = []; let de = -99; [...qs].forEach(q => { L.push({ de, ate: q - 14, alvo: cam, max: 26 }); de = q + 16; }); L.push({ de, ate: 9999, alvo: cam, max: 26 }); cabeca([...L, ...mais], lf); };
const PARADO = [0, 's_idle', { loop: true }];
// o que fica em cada lugar de T a T: nada some porque a ação mudou de lugar
const MESA1 = ['m_fresca', 'm_media', 'm_podre'], FIM = ['f_carne', 'f_bat0', 'f_bat1', 'f_bat2'], BANCA = ['b_boa', 'b_quase', 'b_podre', 'b_uso'], ANDA = [...MESA1, ...FIM, ...BANCA, 'batnova'];
let ABRE = 0, FRIO = 0, PINGA = null, MOFO = -1;
const cena = (k, { menos = [], mais = [], carnes = 15 } = {}) => { const v = [...(k <= 5 ? MESA1 : []), ...(k >= 6 ? ['b_boa'] : []), ...(k === 7 || k === 8 ? ['b_quase'] : []), ...(k >= 9 ? ['b_podre'] : []), ...(k >= 6 ? FIM : []), ...(k >= 10 ? ['b_uso'] : []), ...(k > 10 ? ['batnova'] : []), ...mais].filter(u => !menos.includes(u)); ANDA.forEach(u => { ITENS[u].visible = v.includes(u); }); CARNES.forEach((g, i) => { g.visible = ABRE > 0 && i < carnes; }); };
const freezer = (graus, k) => { ABRE = graus; porta(graus); energia(k, sm(graus / 90)); FRIO = graus > 60 ? k : 0; };

const A_CX = naMao('s_lootlow', E_CX, R_CX, 'R', 0, -.05, 0);
const GOTAS = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.SphereGeometry(.026, 8, 6), new THREE.MeshLambertMaterial({ color: '#d6effa' })); m.userData.uid = 'efeito.gota' + i; m.visible = false; scene.add(m); return m; });
const TOMADAS = [
  // T0 gancho: do alto até ele no freezer cheio; encaixa mais uma carne e se assusta
  (lf, f, len, c) => { hora(14, 14.05); freezer(ABERTA, 1); const q = palavra(0, 'carnes') + 6, ts = cabe(palavra(0, 'todas') - 6, 's_emotespooked', len, 1); cena(0, { carnes: lf >= q ? 15 : 14 }); zumbiFora(lf, 16.7, 20.4);
    seq(lf, f, E_GEL, lerp(R_GEL, FRENTE + .9, sm((lf - ts + 6) / 26)), [PARADO, ...pega('Loot:high', q, A_FRE, 'L', { q0: 24 }), [ts, 's_emotespooked', { vel: 1, mis: 16 }]]);
    maos({ L: 'beef' }, [{ q, mao: 'L', larga: 'beef' }]); som('object_container_fridge_transfer_items_01', { q, causa: 'S', motivo: 'a carne entra no freezer', db: -16 });
    const k = sm((lf - 30) / 70), h = lf < 45 ? lerp(ME * 2.5, ME * 2.4, lf / 45) : zoom(lf - 45, 64, ME * 2.4, FE * 1.34); olha(lf, E_GEL, [q], [{ de: ts, ate: len + 20, cima: 14 }]); camera(c, lerp(E_GEL.x + .6, E_GEL.x + .28, k), lerp(E_GEL.z + .6, E_GEL.z - .05, k), h); },
  // T1: as três carnes na mesa: toca a fresca, cheira a podre
  (lf, f, len, c) => { hora(14.1, 14.15); freezer(0, 1); cena(1); const q = palavra(1, 'envelhece') + 4, ts = palavra(1, 'Podre') - 14;
    seq(lf, f, E_MESA, R_MESA, [PARADO, ...pega('Loot', q, BORDA('m_fresca', -.12, -.02), 'L'), [ts, 's_emotesmellbad', { vel: 1.1, ate: .9, mis: 16 }], [ts + 26, 's_idle', { mis: 24, loop: true }]]); maos({});
    camera(c, E_MESA.x + .5, E_MESA.z - .1, zoom(lf, len, FE * 1.8, FE * 1.77)); },
  // T2: pega a carne fresca; reprova a podre
  (lf, f, len, c) => { hora(14.2, 14.25); freezer(0, 1); const q = palavra(2, 'Bovina') + 4, ts = cabe(palavra(2, 'quatro') + 4, 's_emoteno', len, 1.1); cena(2, { menos: lf >= q ? ['m_fresca'] : [] });
    seq(lf, f, E_MESA, R_MESA, [PARADO, ...pega('Loot', q, BORDA('m_fresca', -.12, -.02), 'L'), [ts, 's_emoteno', { vel: 1.1, mis: 16 }]]); maos({}, [{ q, mao: 'L', pega: 'beef' }]);
    camera(c, E_MESA.x + .3, E_MESA.z + .1, zoom(lf, len, FE * 1.08, FE * 1.05)); },
  // T3: a carne vai para a parte de cima da geladeira
  (lf, f, len, c) => { hora(14.3, 14.35); freezer(ABERTA, 1); const q = palavra(3, 'freezer') + 4; cena(3, { menos: ['m_fresca'], carnes: lf >= q ? 15 : 14 });
    seq(lf, f, E_GEL, R_GEL, [PARADO, ...pega('Loot:high', q, A_FRE, 'L', { q0: 24, segura: 18 })]); olha(lf, E_GEL, [q]); maos({ L: 'beef' }, [{ q, mao: 'L', larga: 'beef' }]); som('object_container_fridge_transfer_items_01', { q, causa: 'S', motivo: 'a carne entra no freezer', db: -16 });
    camera(c, E_GEL.x + .35, E_GEL.z + .05, zoom(lf, len, FE * 1.85, FE * 1.81)); },
  // T4: fecha a porta do freezer e confirma
  (lf, f, len, c) => { hora(14.4, 14.45); const q = palavra(4, 'quatro') + 18, q2 = q + 16; const gp = 14 * (1 - sm((lf - q) / 16)); freezer(gp, 1); cena(4, { menos: ['m_fresca'] });
    seq(lf, f, E_GEL, lerp(R_GEL, FRENTE + .9, sm((lf - q - 26) / 34)), [PARADO, ...pega('Loot:high', q, naPorta(gp), 'L', { fica: 16, segura: 18 })]); maos({}); olha(lf, E_GEL, [q]); som('object_container_fridge_door_close_01', { q: q2 - 2, causa: 'S', motivo: 'a porta do freezer fecha', db: -14 });
    camera(c, E_GEL.x + .16, E_GEL.z + .09, zoom(lf, len, FE * .95, FE * .92)); },
  // T5: confere a geladeira com a mão; a energia acaba e ele se assusta
  (lf, f, len, c) => { hora(14.5, 14.55); const q = palavra(5, 'acaba'), qm = palavra(5, 'energia') + 6; freezer(0, 1 - sm((lf - q) / 16)); cena(5, { menos: ['m_fresca'] }); zumbiFora(lf, 18.55, 14.6); const ts = cabe(q + 8, 's_emotespooked', len, 1.5);
    seq(lf, f, E_GEL, lerp(R_GEL, FRENTE + .7, sm((lf - ts + 4) / 24)), [PARADO, ...pega('Loot', qm, A_GEL, 'L'), [ts, 's_emotespooked', { vel: 1.5, mis: 18 }]]); maos({}); olha(lf, E_GEL, [qm], [{ de: ts, ate: len + 20, cima: 18 }]); som('lightswitch', { q, causa: LUMI, motivo: 'a luminária se apaga quando a energia cai', db: -10 });
    camera(c, E_GEL.x - .55, E_GEL.z + .45, zoom(lf, len, FE * 2.54, FE * 2.48)); },
  // T6: uma hora e meia depois: a carne sai pingando
  (lf, f, len, c) => { hora(16.1, 16.15); const q1 = Math.max(22, palavra(6, 'detalhe') + 4), q = palavra(6, 'descongela') + 4; const gp = ABERTA * sm((lf - q1) / 28); freezer(gp, 0); cena(6, { carnes: lf >= q ? 14 : 15 }); PINGA = lf > q + 6 ? lf - q : null;
    seq(lf, f, E_GEL, R_GEL, [PARADO, ...pega('Loot:high', q1, naPorta(gp), 'L', { q0: 40, antes: 26, fica: 6, segura: 10, depois: 24 }), ...pega('Loot:high', q, A_FRE, 'L', { q0: 40, antes: 25 }), [palavra(6, 'volta') - 4, 's_emoteno', { vel: 1, mis: 22 }]]); maos({}, [{ q, mao: 'L', pega: 'beef' }]); olha(lf, E_GEL, [q1, q], [{ de: q1 - 24, ate: q1 + 14, alvo: A_POR, max: 24 }]); som('object_container_fridge_door_open_01', { q: q1, causa: 'S', motivo: 'ele abre o freezer', db: -14 }); som('object_container_fridge_transfer_items_02', { q, causa: 'S', motivo: 'a carne sai do freezer', db: -16 });
    camera(c, E_GEL.x + .25, E_GEL.z, zoom(lf, len, FE * 1.36, FE * 1.35)); },
  // T7: nega com a cabeça e toca a carne descongelada
  (lf, f, len, c) => { hora(16.2, 16.25); freezer(0, 0); cena(7); const q = palavra(7, 'continua') + 12;
    seq(lf, f, E_BAN, R_BAN, [[0, 's_emoteno', { vel: 1, mis: 1, q0: 6 }], ...pega('Loot', Math.max(q, 62), BORDA('b_quase', -.06, .11), 'L')]); maos({});
    camera(c, E_BAN.x - .68, E_BAN.z - .36, zoom(lf, len, FE * 1.85, FE * 1.81)); },
  // T8: a que entrou fresca × a que entrou quase podre
  (lf, f, len, c) => { hora(16.3, 16.35); freezer(0, 0); const q = palavra(8, 'fresca') + 20, qe = palavra(8, 'estraga') - 8, ts = cabe(qe + 6, 's_emotethumbsdown', len, 1.2); cena(8, lf >= qe ? { menos: ['b_quase'], mais: ['b_podre'] } : {});
    seq(lf, f, E_BAN, R_BAN, [PARADO, ...pega('Loot', q, BORDA('b_boa', .06, .13), 'L'), [ts, 's_emotethumbsdown', { vel: 1.2, mis: 18 }]]); maos({}); MOFO = lf - qe + 6;
    camera(c, E_BAN.x - .3, E_BAN.z - .4, zoom(lf, len, FE * 1.0, FE * .99)); },
  // T9: a carne do freezer é a primeira a usar
  (lf, f, len, c) => { hora(16.4, 16.45); const q1 = 22, q = Math.max(q1 + 47, palavra(9, 'freezer') - 6), gp = ABERTA * sm((lf - q1) / 28); freezer(gp, 0); cena(9, { carnes: lf >= q ? 13 : 14 });
    seq(lf, f, E_GEL, R_GEL, [PARADO, ...pega('Loot:high', q1, naPorta(gp), 'L', { q0: 40, antes: 26, fica: 6, segura: 10, depois: 24 }), ...pega('Loot:high', q, A_FRE, 'L', { q0: 40, antes: 25 })]); maos({}, [{ q, mao: 'L', pega: 'beef' }]); olha(lf, E_GEL, [q1, q], [{ de: q1 - 24, ate: q1 + 14, alvo: A_POR, max: 24 }]); som('object_container_fridge_door_open_01', { q: q1, causa: 'S', motivo: 'ele abre o freezer', db: -14 }); som('object_container_fridge_transfer_items_01', { q, causa: 'S', motivo: 'a carne sai do freezer', db: -16 });
    camera(c, E_GEL.x - .1, E_GEL.z + .1, zoom(lf, len, FE * 2.52, FE * 2.48)); },
  // T10: a batata vai para o caixote
  (lf, f, len, c) => { hora(16.5, 16.55); freezer(0, 0); const q = Math.max(33, palavra(10, 'batata') + 4), ts = palavra(10, 'duzentos') - 8; cena(10, { mais: lf >= q ? ['batnova'] : [] });
    seq(lf, f, E_CX, lf < q ? lerp(FRENTE + 1.1, R_CX, sm((lf + 4) / 22)) : lerp(R_CX, FRENTE + .4, sm((lf - q - 12) / 26)), [PARADO, ...pega('Loot:low', q, A_CX, 'R', { vel: .6, mis: 30, fica: 6, segura: 22 }), [ts, 's_emoteclap', { vel: .7, mis: 18, loop: true, fica: true }], [ts + 52, 's_idle', { mis: 18, loop: true }]]); maos({ R: 'potato_ground' }, [{ q, mao: 'R', larga: 'potato_ground' }]); cabeca([{ de: q - 24, ate: q + 8, alvo: A_CX, max: 45 }, { de: q + 14, ate: 9999, alvo: E_CX.clone().add(new THREE.Vector3(4, 2.2, 4)), max: 45 }], lf);
    camera(c, E_CX.x + .75, E_CX.z + .4, zoom(lf, len, FE * 1.76, FE * 1.72)); },
  // T11: a regra, com a carne e a batata na mesa
  (lf, f, len, c) => { hora(16.6, 16.62); freezer(0, 0); cena(11); const ts = cabe(palavra(11, 'guarde') - 6, 's_thumbsup', len, 1);
    seq(lf, f, E_MESA, FRENTE + .3, [PARADO, [ts, 's_thumbsup', { vel: 1, mis: 16 }]]); maos({});
    camera(c, E_MESA.x + .4, E_MESA.z - .02, zoom(lf, len, FE * 1.47, FE * 1.44)); },
  // T12: pergunta e aceno; a câmera sobe
  (lf, f, len, c) => { hora(16.62, 16.65); freezer(0, 0); cena(12); const tm = cabe(palavra(12, 'Manda') - 4, 's_emotewavehi', len);
    seq(lf, f, E_MESA, FRENTE + .3, [[-20, 's_idle', { loop: true }], [tm, 's_emotewavehi', { mis: 14 }]]); maos({}); if (lf >= tm) aceno();
    const t0 = len - 90; camera(c, lerp(E_MESA.x + .4, E_MESA.x + 1.15, sm((lf - t0) / 60)), lerp(E_MESA.z - .02, E_MESA.z + .05, sm((lf - t0) / 60)), lf < t0 ? lerp(FE * 1.44, FE * 1.42, lf / t0) : lerp(FE * 1.42, AB * 1.35, sm((lf - t0) / 58))); },
];
rodar(TOMADAS.map((fn, i) => (lf, f, len, c) => { ZB.g.visible = false; PINGA = null; MOFO = -1; FRIO = 0; cabeca([{ de: -99, ate: 9999, cima: 12 }], lf); fn(lf, f, len, c); KT = i; }), {
  antes: f => { ZB.g.visible = false; PINGA = null; MOFO = -1; FRIO = 0; energia(0); MAPA.atualizar?.(f); },
  depois: f => { realce(...(KT <= 5 ? [.9, .27] : [1.3, .24]));   // poeira no sol que entra pela janela oeste
    for (let i = 0; i < 10; i++) { const n = Math.floor((f + i * 25) / 150), h = (n * 7 + i * 3) % 5 / 5, p = P(6.3 + i * .55, 17.7 + h * 1.1, 1.25 - (i % 5) * .19); puff(p.x, p.y, p.z, (f + i * 25) % 150, { n: 4, seed: 900 + n * 11 + i, life: 150, spread: .45, rise: .12, size: .05, color: '#ffe9bf', op: .34 }); }
    // mofo que sobe da carne que apodreceu; aqui e não na tomada: o ensaio do kit não desfaz a fumaça (bola verde no 1º quadro)
    if (MOFO >= 0) { const b = EM('b_podre', -.04); for (const [dx, dz, a] of [[-.08, .02, 0], [.07, -.03, 5], [0, .07, 9]]) puff(b.x + dx, b.y, b.z + dz, MOFO - a, { n: 5, seed: 66 + a, life: 34, spread: .16, rise: .24, size: .032, color: '#8fae4a', op: .3 }); }
    // ar frio que escorre do freezer ligado; gotas da carne que descongela (acabamento)
    if (FRIO > .5) for (let i = 0; i < 3; i++) { const n = Math.floor((f + i * 14) / 42), p = P(8.75 + i * .22, 17.3, YD + .06); puff(p.x, p.y, p.z, (f + i * 14) % 42, { n: 3, seed: 21 + n * 7 + i, life: 42, spread: .1, rise: -.35, size: .05, color: '#e4f2f8', op: .3 }); }
    if (PINGA != null) { const h = S.pz.bones.Bip01_L_Hand.getWorldPosition(new THREE.Vector3()); GOTAS.forEach((g, i) => { const t = ((PINGA + i * 9) % 27) / 14; g.visible = t < 1; g.scale.setScalar(Math.max(.01, sm(Math.min(t, 1 - t) * 6))); g.position.set(h.x + .05 * (i - 1), h.y - .08 - t * t * (h.y - .1), h.z + .02 * i); }); } else GOTAS.forEach(g => { g.visible = false; }); } });
window.__E66 = { PAR, setCam, desenhaSo, P, ITENS, GEL, PORTA, THREE, S, scene, PZ, MAPA, ZB, maoEm, A_FRE, E_GEL };
