// VÍDEO LONGO 16:9 — "O caminho da comida" (25/12, rascunho 3: mundo 3D sem sprite isométrico, uma luz só, figurino por cena, mais ângulos). Roteiro e fontes: roteiros/longo-comida.md.
// Não é compilação dos Shorts: cena nova, um mundo só (mapas da Sandbox), o mesmo personagem do canal, câmera de cinema (livre, engine.js),
// painel "página do manual" e folhas 2D (mapa do caminho, distâncias das armadilhas, ciclo). Tudo é função pura do tempo.
import { THREE, PZ, pose, scene, U, hemi, sun, S, frame, draw, livre, camP, W, H, cv, renderer } from './engine.js';
import { sombras, umaLuz, fazenda, patioAbate, VEL } from './cenarios.js';
import * as MUNDO from './longo-mundo.js';
import { criaLook, criaAgua, criaVida } from './longo-look.js';
import { vestidoCom } from './extra/zumbis.js';
import { rain } from './sets.js';
import { medidor } from './colisao.js';
import { criaModais, quandoDito, COR } from './longo-modal.js';
import { criaElenco, criaDiretor, atuar, roupaDe, viveBichos } from './longo-dir.js';

const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// FPS = quadros de animação por segundo (os clipes do jogo e o __CUTS são a 30). O render pode ser a 60: o quadro de animação é fracionário (t * FPS),
// os clipes interpolam e tudo anda em todo quadro do vídeo, na mesma velocidade.
const FPS = 30, ler = u => fetch(u).then(r => r.json());

const TEMPOS = await ler('./longo-comida.tempos.json'), FALAS = await ler('./audio/ns900.json'), CAPS = await ler('./longo-comida.caps.json');
const T = TEMPOS.T, END = TEMPOS.END;
window.__duration = window.__DUR = END + 1.5;
window.__CUTS = T.map(t => Math.round(t * FPS));

// ---------- mundo ----------
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
const CAT = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
await PZ.addClips('s_lootlow', 's_lootmid', 's_walk', 's_idle', 's_dig_trowel', 's_water_waterincan', 's_thumbsup', 's_emoteno', 's_emoteshrug', 's_emoteyes', 's_emotewavehi', 's_making',
  's_fishingidle', 's_fishingcast', 's_fishingpull_centre', 's_fishingstrike', 's_idlechopfood', 's_idlepour_cookingpot', 's_idlepour_bowl', 's_idlehammer_surface', 's_idlemaking_surface', 's_emotewipebrow', 's_emotewipehead', 's_petchicken', 's_dig_hoe', 's_idlerake', 's_water_gardenspray', 's_idlecrafttyinglow');
const X = { horta: 500, lago: 700, floresta: 900, fazenda: 1100, patio: 1300 }, Z0 = 500, L = {};
const PA_FZ = fazenda(X.patio, Z0), PA = patioAbate(PA_FZ, { estrado: false }); PA_FZ.C.G.visible = false;   // só as posições do gancho (o cenário do pátio é o 3D abaixo)
const P = (l, i, j, y = 0) => V(X[l] + .5 + i, y, Z0 + .5 + j);

// ---------- itens do jogo ----------
const IDX = (await import('./assets/pz/itens/_index.js')).default, TAM = await ler('./assets/pz/tamanho_jogo.json');
const NOMES = ['potato_ground', 'potato_groundrotten', 'cabbage_ground', 'cabbage_groundrotten', 'tomato_ground', 'tomato_groundrotten', 'carrots_ground',
  'gardenbasket_ground', 'bucket_ground', 'compostbag', 'worm_ground', 'hammer', 'plank', 'nails', 'fishingrod_modern', 'fishingline', 'fishingtackle', 'boxoffishinghooks',
  'trapbox', 'trapcage', 'trapsnare', 'trapstick', 'trapmouse', 'bread', 'twine', 'mushroomgeneric1', 'mushroomgeneric4', 'mushroomgeneric5', 'mushroomgeneric7', 'survivalmag1',
  'bowlsalad_ground', 'huntingknife', 'jarglass_ground', 'lidjar', 'vinegar', 'salt', 'waterbottlefull', 'jarfoodcabbage_ground', 'jarfoodcarrots_ground', 'jarfoodtomatoes_ground', 'jarfoodpotatoes_ground', 'jarfoodred_open', 'cabbageseedbag_ground',
  'fertilizer_ground', 'egg', 'steak', 'steakcooked', 'steakburnt', 'stone', 'mushroomgeneric2', 'mushroomgeneric3', 'mushroomgeneric6', 'berryblue', 'berrygeneric1', 'hollyberries_ground', 'magazine',
  'strewberry', 'pumpkin_ground', 'corn_ground', 'greentent', 'bluetent', 'haybale_ground', 'largestone', 'largestone2', 'largestone3',
  'cuttingboard_wood_ground', 'bones_ground', 'whetstone', 'sharpbone', 'fleshingtool', 'fleshing_tool_bone', 'bowlbraintan', 'bowlground', 'leatherstripsbundle', 'scissorsblunt', 'awl_leather', 'twine', 'rolledhide_large'];
for (const cat of new Set(NOMES.map(n => IDX[n] && IDX[n].cat).filter(Boolean))) await PZ.addModelos((await import('./assets/pz/itens/' + cat + '.js')).default);
await PZ.addModelos((await import('./assets/pz/armas_mao.js')).default);
const TAMANHO = { potato_ground: .2, potato_groundrotten: .2, gardenbasket_ground: .62, cabbage_ground: .3, fishingrod_modern: 1.7, trapbox: .75, trapcage: .8, trapsnare: .6, trapstick: .65, trapmouse: .3, carrots_ground: .26, plank: .9, hammer: .34 };
const PROPS = {};   // nome -> objeto do cenário, escondido a cada quadro
const caixaT = new THREE.Box3(), vT = new THREE.Vector3();
function item(n, lado) {
  if (!PZ.hasMesh(n)) { console.warn('longo: sem malha', n); return new THREE.Group(); }
  const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(), dentro = new THREE.Group(); dentro.add(it); g.add(dentro);
  g.updateMatrixWorld(true); caixaT.setFromObject(dentro).getSize(vT);
  const m = lado || TAMANHO[n] || TAM[n] || .3; it.scale.multiplyScalar(m / Math.max(vT.x, vT.y, vT.z, .001));
  g.updateMatrixWorld(true); caixaT.setFromObject(dentro); dentro.position.set(-(caixaT.min.x + caixaT.max.x) / 2, -caixaT.min.y, -(caixaT.min.z + caixaT.max.z) / 2);
  return g;
}
function poe(chave, n, l, i, j, o = {}) {
  const g = item(n, o.lado); g.position.copy(P(l, i, j, o.y ?? .02)); g.rotation.y = o.ry || 0; sombras(g); umaLuz(g); scene.add(g); g.visible = false; PROPS[chave] = g; return g;
}
// ---------- mundo 3D (longo-mundo.js): o desenho dos mapas da Sandbox montado sem nenhum sprite isométrico ----------
await MUNDO.preparaMundo(THREE, PZ, item);
const RUIM = { floresta: o => /^vegetacao/.test(o.item) && (Math.hypot(o.x - 21.3, o.z - 25) < 2.6 || Math.hypot(o.x - 21.2, o.z - 29.2) < 2.4) };   // mato tampava as iscas e os cogumelos
const clareira = (cx, cz, r) => (x, z) => Math.hypot(x - cx, z - cz) < r;
const SEM_MATA = { horta: () => false, lago: () => false, floresta: (x, z) => Math.hypot(x - 21, z - 26) < 7 || Math.hypot(x - 21, z - 29) < 6 || Math.hypot(x - 19.5, z - 23) < 6, fazenda: () => false };
const patioCena = (() => {
  const pisos = []; for (let i = 0; i < 28; i++) for (let j = 0; j < 26; j++) { const terra = i >= 7 && i <= 14 && j >= 8 && j <= 21; pisos.push({ x: i, z: j, andar: 0, tex: terra ? 'terra' : i >= 5 && i <= 17 && j >= 6 && j <= 23 ? 'tx_terra_grama_0' : 'grama' }); }
  const paredes = []; for (let i = 5; i < 17; i++) paredes.push({ x: i, z: 6, lado: 'n', tex: 'tabua_vermelha', abertura: i === 7 || i === 14 ? 'janela' : undefined });
  for (let j = 6; j < 22; j++) paredes.push({ x: 17, z: j, lado: 'o', tex: 'cerca_madeira' }); for (let j = 9; j < 22; j++) paredes.push({ x: 4, z: j, lado: 'o', tex: 'cerca_ripada' });
  const o = (item, x, z, extra = {}) => ({ item, x, z, andar: 0, rot: 0, w: 1, d: 1, uid: item + x + z, ...extra });
  const objetos = [...[12.3, 14.9, 17.5].map(z => o('movel.furniture_tables_high_01_12', 9.4, z - .5)), o('movel.crafted_05_76', 10.5, 13.1), o('movel.crafted_05_73', 10.5, 15.7), o('movel.crafted_05_74', 10.4, 18.2), o('movel.carpentry_02_116', 7.4, 9.2),
    o('objeto.lenha_empilhada', 6.2, 7.2), o('vegetacao.vegetation_farm_01_10', 13.6, 7.0), o('vegetacao.vegetation_farm_01_8', 15.0, 7.4), o('movel.crafted_01_24', 7.0, 14.0), o('movel.carpentry_02_52', 15.4, 12.0), o('vegetacao.e_stumps_1', 14.6, 15.4), o('objeto.lantern_hurricane', 9.4, 11.8, { y: .8 }),
    ...[[2, 4, 'yellowwood_jumbo'], [8, 2, 'americanlinden_xl'], [13, 3, 'virginiapine_jumbo'], [18, 4, 'dogwood_jumbo'], [21, 8, 'riverbirch_jumbo'], [2, 14, 'canadianhemlock_jumbo'], [20, 16, 'easternredbud_xl'], [3, 23, 'carolinasilverbell_jumbo'], [19, 23, 'americanlinden_jumbo']].map(([x, z, a]) => o('vegetacao.arvore_' + a, x, z)),
    ...[[5.4, 7], [16.2, 7.2], [16.4, 18], [4.6, 21], [13.8, 21.6], [6, 17]].map(([x, z]) => o('vegetacao.f_bushes_1', x, z))];
  return { largura: 28, profundidade: 26, pisos, paredes, objetos };
})();
for (const nome of ['horta', 'lago', 'floresta', 'fazenda', 'patio']) {
  const c = nome === 'patio' ? patioCena : await ler(`./assets/sandbox/${nome}.cena.json`);
  if (nome === 'horta') for (const p of c.paredes) if ((p.x === 12 && p.z === 2 && p.lado === 'n') || (p.x === 8 && p.lado === 'o' && (p.z === 4 || p.z === 6))) p.abertura = 'janela';
  const m = await MUNDO.montaMapa(c, CAT, { fora: RUIM[nome], semMata: SEM_MATA[nome], semente: nome.length * 31 });
  const O = nome === 'patio' ? { x: X.patio - 14, z: Z0 - 10 } : { x: X[nome], z: Z0 };
  m.raiz.position.set(O.x, 0, O.z); m.solidos.position.set(O.x, 0, O.z); scene.add(m.raiz); m.solidos.updateMatrixWorld(true);
  m.raiz.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o !== m.ter.malha && !o.userData.semLuz) { o.castShadow = o.receiveShadow = true; } }); umaLuz(m.raiz);
  const agua = criaAgua(m.ter, MUNDO.NIVEL_AGUA); if (agua) { m.raiz.add(agua.malha); agua.U.uOrig.value.set(O.x, O.z); }
  L[nome] = { ...m, G: m.raiz, O, agua, W: c.largura, H: c.profundidade, cena: c };
}
// alturas do 3D (o tampo dos móveis de longo-mundo.js)
const TOPO = { balcao: .955 };

// horta: batata inteira × podre, cesta, composteira, bancada e balcão da cozinha
poe('boa', 'potato_ground', 'horta', 22.3, 28.2); poe('podre', 'potato_groundrotten', 'horta', 22.95, 28.25, { ry: .8 });
poe('cesta', 'gardenbasket_ground', 'horta', 22.75, 27.55, { ry: .3 });
for (let n = 0; n < 9; n++) { const a = n * 2.4, r = n < 6 ? .16 : .07; poe('b' + n, 'potato_ground', 'horta', 22.75 + Math.cos(a) * r, 27.55 + Math.sin(a) * r, { y: .12 + (n >= 6 ? .07 : 0), ry: a, lado: .17 }); }
for (let n = 0; n < 6; n++) poe('r' + n, 'cabbage_ground', 'horta', 21.3 + n * .34, 23.55 + (n % 2) * .12, { ry: n, lado: .22 });
const COMP = [18, 9];
poe('p1', 'tomato_groundrotten', 'horta', 18.75, 9.7); poe('p2', 'potato_groundrotten', 'horta', 18.5, 9.95, { ry: 1 }); poe('p3', 'cabbage_groundrotten', 'horta', 18.95, 10.05, { ry: 2 });
poe('obraT', 'plank', 'horta', 18.9, 9.9, { ry: .5 }); poe('obraT2', 'plank', 'horta', 19.0, 10.05, { ry: .7, y: .09 }); poe('obraM', 'hammer', 'horta', 18.45, 10.2, { ry: 2 }); poe('obraP', 'nails', 'horta', 19.3, 9.55);
const TOPOC = .53;   // o monte de dentro da composteira
for (let n = 0; n < 5; n++) poe('w' + n, 'worm_ground', 'horta', 17.75 + n * .14, 9.1 + (n % 2) * .12, { y: TOPOC + .01, ry: n * 1.3, lado: .14 });
poe('bk1', 'cabbage_ground', 'horta', 8.9, 2.05, { y: TOPO.balcao }); poe('bk2', 'tomato_ground', 'horta', 9.35, 2.1, { y: TOPO.balcao, lado: .16 }); poe('bk3', 'potato_ground', 'horta', 9.75, 2.05, { y: TOPO.balcao });
poe('rec1', 'jarglass_ground', 'horta', 8.75, 2.1, { y: TOPO.balcao }); poe('rec2', 'lidjar', 'horta', 9.05, 2.15, { y: TOPO.balcao, lado: .11 }); poe('rec3', 'cabbage_ground', 'horta', 9.35, 2.05, { y: TOPO.balcao, lado: .24 });
poe('rec4', 'vinegar', 'horta', 9.65, 2.05, { y: TOPO.balcao, lado: .3 }); poe('rec5', 'salt', 'horta', 9.92, 2.1, { y: TOPO.balcao, lado: .18 }); poe('rec6', 'waterbottlefull', 'horta', 10.18, 2.05, { y: TOPO.balcao, lado: .3 });
poe('faca', 'huntingknife', 'horta', 10.3, 2.35, { y: TOPO.balcao + .01, ry: .9, lado: .34 });
['jarfoodcabbage_ground', 'jarfoodcarrots_ground', 'jarfoodtomatoes_ground', 'jarfoodpotatoes_ground'].forEach((n, k) => poe('j' + k, n, 'horta', 8.9 + k * .34, 2.05, { y: TOPO.balcao, lado: .24 }));
poe('aberto', 'jarfoodred_open', 'horta', 10.25, 2.1, { y: TOPO.balcao, lado: .24 });

// lago: píer — equipamento e boia
poe('vara', 'fishingrod_modern', 'lago', 24.7, 28.6, { y: .012, ry: .5 }); poe('linha', 'fishingline', 'lago', 25.2, 28.85, { y: .012 }); poe('anzol', 'boxoffishinghooks', 'lago', 24.6, 29.1, { y: .012 }); poe('isca', 'worm_ground', 'lago', 25.05, 29.2, { y: .012, lado: .18 });

// floresta: clareira das armadilhas (perto de 30,34), cogumelos
const AR = { i: 20.6, j: 24.6 };
poe('gravetos', 'trapstick', 'floresta', AR.i, AR.j); poe('ratoeira', 'trapmouse', 'floresta', AR.i + 1.0, AR.j + .15);
poe('caixa', 'trapbox', 'floresta', AR.i - .2, AR.j); poe('gaiola', 'trapcage', 'floresta', AR.i + 1.0, AR.j - .1, { ry: .3 }); poe('laco', 'trapsnare', 'floresta', AR.i + 2.1, AR.j);
poe('haste', 'twine', 'floresta', AR.i + .55, AR.j + .45, { lado: .2 });
poe('cen', 'carrots_ground', 'floresta', AR.i + .55, AR.j + .35); poe('rep', 'cabbage_ground', 'floresta', AR.i + .75, AR.j + .5, { lado: .24 }); poe('bat', 'potato_ground', 'floresta', AR.i + .25, AR.j + .55);
poe('pao', 'bread', 'floresta', AR.i + .5, AR.j + .5, { lado: .26 }); poe('minhoca', 'worm_ground', 'floresta', AR.i + .15, AR.j + .5, { lado: .18 });
for (const [k, n, di, dj] of [['c1', 'mushroomgeneric1', 0, 0], ['c4', 'mushroomgeneric4', .3, -.18], ['c5', 'mushroomgeneric5', -.25, .16], ['c7', 'mushroomgeneric7', .12, .34]]) poe(k, n, 'floresta', 20.6 + di, 28.6 + dj, { lado: .2 });
const TMESA = .78;
poe('rev', 'survivalmag1', 'floresta', 24.45, 27.4, { y: TMESA, lado: .42, ry: .4 }); poe('tig', 'bowlsalad_ground', 'floresta', 24.85, 27.45, { y: TMESA, lado: .34 }); poe('ctig', 'mushroomgeneric1', 'floresta', 24.85, 27.45, { y: TMESA + .05, lado: .16 });

// cenas do rascunho 2
poe('adubo', 'fertilizer_ground', 'horta', 27.6, 24.1, { lado: .4 });
poe('saco', 'compostbag', 'horta', 18.75, 10.0, { lado: .45, ry: .6 });
poe('g2', 'trapstick', 'floresta', AR.i - 1.3, AR.j + .1);
poe('q1', 'plank', 'floresta', AR.i - .14, AR.j - .04, { ry: .35 }); poe('q2', 'plank', 'floresta', AR.i + .34, AR.j + .12, { ry: .52 }); poe('q3', 'nails', 'floresta', AR.i + .35, AR.j - .05);
for (const [k, n, di, dj] of [['c2', 'mushroomgeneric2', -.34, -.14], ['c3', 'mushroomgeneric3', -.02, -.36], ['c6', 'mushroomgeneric6', .42, .14]]) poe(k, n, 'floresta', 20.6 + di, 28.6 + dj, { lado: .2 });
for (const [k, n, di, dj] of [['fr1', 'berryblue', -.3, 0], ['fr2', 'berrygeneric1', -.08, .16], ['fr3', 'berryblue', -.16, -.18], ['az1', 'hollyberries_ground', .22, 0], ['az2', 'hollyberries_ground', .34, .2]]) poe(k, n, 'floresta', 20.6 + di, 28.7 + dj, { lado: .16 });
poe('ovo1', 'egg', 'fazenda', 39.65, 28.25, { lado: .14 });
poe('carne', 'steak', 'floresta', 19.75, 22.55, { lado: .3 });
['pd1', 'pd2', 'pd3'].forEach((k, n) => poe(k, 'stone', 'floresta', 18.0 + n * .24, 22.75 + (n % 2) * .22, { lado: .24, ry: n * 2 }));
[['i1', 'potato_ground', .18], ['i2', 'carrots_ground', .24], ['i3', 'cabbage_ground', .24], ['i4', 'tomato_ground', .16], ['i5', 'mushroomgeneric1', .16]].forEach(([k, n, lado], x) => poe(k, n, 'floresta', 19.85 + x * .22, 23.4 + (x % 2) * .16, { lado }));
['k1', 'k2', 'k3', 'k4'].forEach((k, n) => poe(k, 'potato_ground', 'floresta', 19.95 + n * .22, 23.35 + (n % 2) * .14, { lado: .18, ry: n }));
poe('sal', 'salt', 'floresta', 20.05, 23.15, { lado: .22 });
poe('bife', 'steakcooked', 'horta', 10.3, 2.1, { y: TOPO.balcao, lado: .28 }); poe('queimado', 'steakburnt', 'horta', 10.3, 2.1, { y: TOPO.balcao, lado: .28 });
poe('pk1', 'cabbage_groundrotten', 'horta', 8.9, 2.05, { y: TOPO.balcao, lado: .26 }); poe('pk2', 'tomato_groundrotten', 'horta', 9.35, 2.1, { y: TOPO.balcao, lado: .16 }); poe('pk3', 'potato_groundrotten', 'horta', 9.75, 2.05, { y: TOPO.balcao });
poe('revK', 'magazine', 'horta', 10.15, 2.15, { y: TOPO.balcao, lado: .36, ry: .5 });

// pátio: vaca no gancho (pose e altura do método de patioAbate), gancho 3D e a carcaça no chão
const VACA_G = PZ.animalPZ('A_cow', 1.94 * .74), VACA_C = PZ.animalPZ('A_cow', 1.94 * .74);
[VACA_G, VACA_C].forEach(v => { sombras(v); umaLuz(v); scene.add(v); v.visible = false; });
PA.pendura(VACA_G);
PA.assenta(VACA_C, { x: PA.ST.gancho.x + 2.2, z: PA.ST.gancho.z + .4 }, .7, 'cow_dead', .03, PA.ESC_VACA);
PROPS.vacaG = VACA_G; PROPS.vacaC = VACA_C;
{ const b = new THREE.Box3().setFromObject(VACA_G, true), c = b.getCenter(new THREE.Vector3()), g = MUNDO.gancho(c.x - L.patio.O.x, c.z - L.patio.O.z, b.max.y + .12, Math.max(.95, (b.max.x - b.min.x) / 2 + .42));
  g.userData.uid = 'gancho'; umaLuz(g); L.patio.raiz.add(g); const k = g.clone(); L.patio.solidos.add(k); L.patio.solidos.updateMatrixWorld(true); }

// bichos da decupagem (o coelho anda, para e foge)
const COELHO = (() => { const o = PZ.animalPZ('A_rabbit', 1.94); sombras(o); umaLuz(o); scene.add(o); o.visible = false; PROPS.coelho = o; return o; })();

// enfeites da cozinha e a mesa do acampamento (a revista e a salada ficam em cima dela)
MUNDO.decoraCozinha(L.horta.raiz);
{ const g = MUNDO.mesaRustica(25.15, 27.93); umaLuz(g); L.floresta.raiz.add(g); }

// mato no quadrado plantado (3D)
const MATO = MUNDO.mato(23.05, 27.0); umaLuz(MATO); L.horta.raiz.add(MATO); MATO.visible = false;

// vegetação rasteira viva nos quatro mapas, com clareira em volta de tudo que a câmera precisa mostrar
{ const zonas = {}; for (const [k, o] of Object.entries(PROPS)) { if (!o.position.x) continue; const l = Object.keys(X).find(n => Math.abs(o.position.x - L[n].O.x - L[n].W / 2) <= L[n].W / 2 && Math.abs(o.position.x - X[n]) < 100); if (l) (zonas[l] ??= []).push([o.position.x - L[l].O.x, o.position.z - L[l].O.z, /vaca/.test(k) ? 1.6 : .34]); }
  zonas.floresta?.push([25.15, 27.93, .9], [21.2, 25.2, 1.9], [20.6, 28.6, .9], [19.4, 22.4, 2.2], [20.4, 23.2, 1.3]);
  zonas.lago?.push([26.3, 29.35, 1.0], [24.9, 28.9, .9], [16, 17.7, .8]);
  zonas.patio?.push([11.5, 12, 4.2]);
  for (const [n, m] of Object.entries(L)) { const z = zonas[n] || [], livre = (x, y, r) => m.livre(x, y, r) && !z.some(q => Math.hypot(x - q[0], y - q[1]) < q[2] + r);
    MUNDO.capinzal(m.ter, m.veg, livre, { semente: n.length * 7 }); MUNDO.floresSoltas(m.ter, m.veg, livre, n === 'patio' ? 260 : 620, n.length); if (m.ter.temAgua) MUNDO.margemViva(m.ter, m.veg, { livre }); } }

// ---------- o personagem (o do canal, sempre o mesmo rosto; a roupa muda com o cenário) ----------
const monta = h => {
  const mao = {}, naMao = (k, obj) => { PZ.attach(h, 'Bip01_Prop1', obj); obj.visible = false; mao[k] = obj; return obj; };
  const naMaoItem = (k, n, lado) => { const g = item(n, lado); g.children[0].position.set(0, 0, 0); const c = new THREE.Group(); c.add(g); g.scale.setScalar(1 / 1.94); return naMao(k, c); };
  naMao('pa', PZ.propMesh('w_trowel')); naMao('regador', PZ.propMesh('w_wateringcan'));
  naMaoItem('sementes', 'cabbageseedbag_ground', .2); naMaoItem('batata', 'potato_ground', .16); naMaoItem('faca', 'huntingknife', .3); naMaoItem('cogu', 'mushroomgeneric1', .14); naMaoItem('cenoura', 'carrots_ground', .24); naMaoItem('martelo', 'hammer', .32);
  { const r = PZ.propMesh('fishingrod_modern'); r.position.set(.0655, -.0649, -.0605); r.quaternion.set(.2025, .1487, .525, .8132); naMao('vara', r); }   // encaixe medido no EP49
  return mao;
};
for (const l of Object.values(L)) sombras(l.G);
sombras(S.g); S.g.visible = false;

// boia, linha de pesca e anel de destaque do item que a fala cita
const BOIA = (() => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.SphereGeometry(.075, 12, 10), new THREE.MeshLambertMaterial({ color: '#d8362a' })); const b = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 8), new THREE.MeshLambertMaterial({ color: '#f2eee2' })); b.position.y = .06; g.add(c, b); scene.add(g); g.visible = false; return g; })();
const LINHA = (() => { const geo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 16 }, () => new THREE.Vector3())); const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#e9eef0', transparent: true, opacity: .75 })); l.frustumCulled = false; scene.add(l); l.visible = false; return l; })();
const ANEL = (() => {   // marcador de item: aro fino, brilho e quatro traços girando (no chão, não um disco chapado)
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d');
  const halo = x.createRadialGradient(128, 128, 70, 128, 128, 128); halo.addColorStop(0, 'rgba(255,216,106,0)'); halo.addColorStop(.62, 'rgba(255,216,106,.3)'); halo.addColorStop(1, 'rgba(255,216,106,0)'); x.fillStyle = halo; x.fillRect(0, 0, 256, 256);
  x.strokeStyle = '#ffe9a8'; x.lineCap = 'round'; x.lineWidth = 4; x.beginPath(); x.arc(128, 128, 96, 0, 7); x.stroke();
  x.lineWidth = 9; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(128, 128, 112, i * Math.PI / 2 + .25, i * Math.PI / 2 + 1.05); x.stroke(); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.35, 1.35, 1.35), transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.userData.semLuz = true; scene.add(m); return m; })();

// ---------- luz e céu (longo-look.js: uma luz só para tudo) ----------
const LOOK = criaLook({ THREE, renderer, scene, camera: camP, W, H, hemi, sun });
const VIDA = criaVida(scene);

let HOMEM = null;
// ---------- atores: (segundos na tomada, duração) -> posição e clipe ----------
const PV = (l, a) => P(l, a[0], a[1]);
const RY = (de, para) => face(de.x, de.z, para.x, para.z);
const fica = (a, olha, clip = 's_idle', o = {}) => (l) => { const p = PV(l, a); return { p, ry: typeof olha === 'number' ? olha : RY(p, PV(l, olha)), clip, ...o }; };
const vai = (a, b, depois = {}, o = {}) => (l, t) => { const de = PV(l, a), ate = PV(l, b), dist = de.distanceTo(ate), dur = dist / VEL.s_walk;
  if (t < dur) { const p = de.clone().lerp(ate, t / dur); return { p, ry: RY(de, ate), clip: 's_walk', ...o }; }
  return { p: ate, ry: depois.olha ? RY(ate, PV(l, depois.olha)) : depois.ry ?? RY(de, ate), clip: depois.clip || 's_idle', t: t - dur, ...o, ...(depois.mao ? { mao: depois.mao } : {}) }; };

// ---------- tomadas (uma por fala) ----------
// l lugar · h hora · ceu · a ator · c câmera [[azimute°, elevação°, distância], [fim]] · al alvo (['a', y] segue o ator; [i, y, j]; 2º alvo = travelling)
// p props à mostra · n linhas do painel [ícone, rótulo, valor, cor, momento 0..1] · g número grande [valor, legenda, cor, momento] · rain · folha (2D)
const { R, V: Vd, A, B, Az } = COR;
const cesta = n => ['cesta', ...Array.from({ length: n }, (_, k) => 'b' + k)];
const repo = n => Array.from({ length: n }, (_, k) => 'r' + k);
const TOM = [
  // 0 — abertura
  { l: 'horta', h: 17.4, ceu: 'entardecer', a: fica([24, 23.9], Math.PI, 's_lootlow'), c: [[38, 40, 27], [30, 26, 12]], al: [[25, 0, 23], [24, .4, 23.6]], g: ['4 DIAS', 'REPOLHO COLHIDO APODRECE', R, .55] },
  { l: 'horta', h: 14, a: fica([10.6, 3.3], [9.4, 2], 's_idle'), c: [[24, 24, 4.2], [6, 17, 2.7]], al: [[9.5, 1.0, 2.1], [9.3, 1.05, 2]], p: ['j0', 'j1', 'j2', 'j3'], g: ['4 ANOS', 'NO POTE CERTO', Vd, .55] },
  { l: 'horta', h: 9, a: vai([18.4, 28.1], [21.6, 28.1], { clip: 's_idle', ry: .8 }), c: [[18, 20, 7], [46, 17, 5.5]], al: ['a', .8] },
  { l: 'horta', h: 9, folha: 'mapa-todo' },
  { l: 'lago', h: 7.4, ceu: 'amanhecer', a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[52, 30, 30], [68, 20, 17]], al: [[22, 0, 26], [25, .4, 29]], boia: [26.6, 33.6] },
  // 1 — a horta
  { l: 'horta', h: 8, a: fica([22, 28.15], Math.PI, 's_dig_trowel', { mao: 'pa' }), c: [[22, 24, 4.4], [44, 20, 3.5]], al: ['a', .45], p: ['boa'], n: [['Item_Potato', 'PLANTA', 'A própria batata', Vd, .5]] },
  { l: 'horta', h: 8.4, c: [[14, 44, 2.2], [40, 36, 1.7]], al: [[22.62, .1, 28.2]], p: ['boa', 'podre'], n: [['Item_PotatoRotten', 'NÃO SERVE', 'Podre, cozida ou queimada', R, .45]] },
  { l: 'horta', h: 9, a: vai([19.5, 28.1], [22.5, 28.1], { clip: 's_lootlow', ry: Math.PI }, { mao: 'batata' }), c: [[50, 32, 6.4], [36, 30, 5]], al: ['a', .5], n: [['Item_Potato', 'CADA QUADRADO', 'Gasta 1 batata', B, .4]] },
  { l: 'horta', h: 10, c: [[18, 46, 15], [46, 38, 10]], al: [[24, 0, 27], [27, 0, 27]], g: ['FEV · ABR', 'MESES DA BATATA', Vd, .35] },
  { l: 'horta', h: 10, a: fica([19.5, 28.1], .7, 's_emoteshrug'), c: [[40, 26, 7], [24, 22, 5]], al: ['a', .8], g: ['9 DE JULHO', 'O DIA EM QUE O JOGO COMEÇA', A, .2, 'Item_Potato'], n: [['Item_Potato', 'JANELA DA BATATA', 'Já passou', R, .6]] },
  { l: 'horta', h: 10.5, a: fica([27.5, 26], [28.5, 26], 's_dig_trowel', { mao: 'pa' }), c: [[-30, 34, 4.4], [-8, 30, 3.4]], al: ['a', .5], n: [['Item_Radish', 'RABANETE', 'Colhe em 30 dias', Vd, .4], ['Item_Radish', 'MELHORES MESES', 'Março e julho', Vd, .8]] },
  { l: 'horta', h: 11, a: fica([23, 28.15], .6, 's_emoteshrug'), c: [[8, 14, 4.2], [30, 12, 3.3]], al: ['a', .95], n: [['Item_PotatoRotten', 'FORA DO MÊS', 'Condenada', R, .5]] },
  { l: 'horta', h: 12, a: fica([21.6, 28.0], Math.PI, 's_water_waterincan', { mao: 'regador' }), c: [[-78, 24, 4.6], [-52, 22, 3.7]], al: ['a', .6], n: [['Item_WateringCan', 'ATÉ CRESCER', 'Água 70', Az, .45], ['Item_WateringCan', 'DEPOIS', 'Água 60', Az, .82]] },
  { l: 'horta', h: 13, ceu: 'chuva', a: fica([20.5, 28.1], 1.2, 's_idle'), c: [[36, 34, 13], [54, 26, 9]], al: [[22.5, .2, 27]], rain: 1, n: [['Item_Bucket', 'CHUVA', 'Rega lá fora', Az, .3]] },
  { l: 'horta', h: 14, a: fica([23.05, 27.75], Math.PI, 's_lootlow'), c: [[30, 34, 3.2], [50, 30, 2.5]], al: [[23.05, .25, 27]], mato: true, n: [['Item_Potato', 'MATO NO QUADRADO', 'Dano em dobro', R, .5]] },
  { l: 'horta', h: 8.2, a: fica([22.2, 28.1], [22.75, 27.55], 's_lootlow'), c: [[28, 40, 3.4], [52, 34, 2.7]], al: [[22.65, .2, 27.7]], p: s => cesta(s < .3 ? 0 : s < .75 ? 3 + Math.floor((s - .3) * 4) : 9), g: ['3 A 9', 'BATATAS POR PÉ', Vd, .5] },
  { l: 'horta', h: 9.5, a: vai([19.5, 24.1], [23, 24.1], { clip: 's_idle', olha: [23, 23] }), c: [[20, 24, 6], [42, 22, 4.8]], al: ['a', .55], n: [['Item_Cabbage', 'REPOLHO', 'Só da própria semente', Vd, .35]] },
  { l: 'horta', h: 10, a: fica([22.2, 24.1], .5, 's_idle', { mao: 'sementes' }), c: [[22, 16, 3.6], [38, 18, 2.6]], al: ['a', 1.15], n: [['Item_Cabbage', 'UM PACOTE', '5 sementes', B, .4]] },
  { l: 'horta', h: 11, c: [[10, 42, 13], [42, 34, 9]], al: [[23, 0, 23], [27, 0, 23]], g: ['MAR · MAI', 'MELHORES MESES · JULHO É RISCO', Vd, .3] },
  { l: 'horta', h: 12.5, a: fica([22.4, 24.0], Math.PI, 's_water_waterincan', { mao: 'regador' }), c: [[96, 24, 4.4], [70, 22, 3.6]], al: ['a', .6], n: [['Item_WateringCan', 'REPOLHO PEDE', 'Água 80', Az, .45]] },
  { l: 'horta', h: 12, a: fica([22.2, 22.2], [22.2, 21], 's_water_waterincan', { mao: 'regador' }), c: [[70, 24, 4.6], [44, 22, 3.6]], al: ['a', .7], n: [['Item_Tomato', 'PLANTIO DO TOMATE', 'Abril a junho', B, .25], ['Item_WateringCan', 'TOMATE PEDE', 'Água 70', Az, .75]] },
  { l: 'horta', h: 13, a: fica([24, 26.1], [24, 25], 's_lootlow'), c: [[40, 32, 4.2], [18, 28, 3.2]], al: ['a', .4], n: [['Item_Carrots', 'PLANTIO DA CENOURA', 'Fevereiro a julho', B, .2], ['Item_WateringCan', 'DEPOIS DO 1º ESTÁGIO', 'Água 30', Az, .7]] },
  { l: 'horta', h: 8.5, a: fica([22.2, 24.15], [22.2, 23], 's_lootlow'), c: [[24, 36, 4.2], [46, 32, 3.2]], al: [[22.2, .25, 23.6]], p: s => repo(1 + Math.floor(s * 5.9)), n: [['Item_Cabbage', 'POR PÉ', '2 a 4 · até 8', Vd, .35]] },
  { l: 'horta', h: 16, a: vai([25, 24.1], [23.6, 24.1], { clip: 's_emoteyes', olha: [23.6, 23] }), c: [[50, 18, 5], [28, 16, 3.8]], al: ['a', .9], n: [['Item_Cabbage', 'QUER SEMENTE?', 'Colha florescendo', A, .5]] },
  { l: 'horta', h: 17, a: fica([20.6, 24.1], [20.6, 23], 's_lootlow'), c: [[30, 28, 3.6], [52, 22, 2.8]], al: [[20.6, .35, 23.4]], n: [['Item_Cabbage', 'CADA PÉ DEVOLVE', '1 semente ou mais', Vd, .25], ['Item_CabbageRotten', 'ESPEROU DEMAIS', 'A planta apodrece', R, .8]] },
  { l: 'horta', h: 7.2, ceu: 'dia-nublado', a: fica([24.2, 24.2], [24.2, 23], 's_idle'), c: [[34, 20, 5.5], [52, 28, 9]], al: [[24.6, .3, 23]], n: [['Item_Cabbage', 'INVERNO LÁ FORA', 'O repolho aguenta', Az, .4]] },
  { l: 'horta', h: 15, a: fica([27, 24.1], [27, 23], 's_emoteno'), c: [[20, 22, 5], [44, 20, 4]], al: ['a', .8], p: ['adubo'], n: [['Item_Fertilizer', '2ª DOSE NA MESMA PLANTA', 'Saúde −25', R, .35], ['Item_Fertilizer', 'DA 3ª EM DIANTE', 'Amaldiçoa e pode matar', R, .75]] },
  // 2 — a composteira
  { l: 'horta', h: 10, a: vai([20.6, 13], [18.5, 10.5], { clip: 's_idle', olha: COMP }), c: [[46, 26, 7], [30, 24, 5]], al: ['a', .8], p: ['p1', 'p2', 'p3'] },
  { l: 'horta', h: 10.4, a: fica([17.95, 10.2], COMP, 's_lootmid'), c: [[22, 30, 4.8], [44, 28, 3.9]], al: [[18.2, .85, 9.6]], p: ['p1', 'p2', 'p3'], n: [['Item_Compost', 'COMIDA PODRE', 'Vira composto', Vd, .4], ['Item_Compost', 'ESTERCO', 'Também vale', B, .8]] },
  { l: 'horta', h: 16.5, c: [[64, 42, 8], [30, 30, 5]], al: [[18.2, .4, 9.3]], p: ['p1', 'p2', 'p3'], g: ['2 SEMANAS', 'NO PADRÃO DO JOGO', B, .3] },
  { l: 'horta', h: 16.8, a: fica([17.95, 10.2], COMP, 's_lootmid'), c: [[58, 28, 4], [36, 26, 3.2]], al: [[18.2, .7, 9.6]], p: ['saco'], n: [['Item_Compost', 'CADA SACO TIRA', '10% da composteira', B, .4], ['Item_Compost', 'MÍNIMO LÁ DENTRO', '2,5%', A, .75]] },
  { l: 'horta', h: 11, a: fica([18.1, 10.45], COMP, 's_making'), c: [[50, 34, 4.4], [26, 30, 3.6]], al: [[18.6, .45, 9.8]], p: ['obraT', 'obraT2', 'obraM', 'obraP'], n: [['Item_Hammer', 'COMPOSTEIRA BÁSICA', 'Carpintaria 3', A, .2], ['Item_Plank', 'MATERIAL', 'Martelo · 4 tábuas · 4 pregos', B, .6]] },
  { l: 'horta', h: 11.4, c: [[30, 52, 2.0], [52, 40, 1.5]], al: [[17.95, TOPOC + .03, 9.15]], p: ['w0', 'w1'], n: [['Item_Worm', 'O TRUQUE', '2 minhocas frescas', Vd, .4]] },
  { l: 'horta', h: 12, c: [[58, 40, 1.9], [34, 46, 1.6]], al: [[18.0, TOPOC + .03, 9.15]], p: s => ['w0', 'w1', ...(s > .3 ? ['w2'] : []), ...(s > .5 ? ['w3'] : []), ...(s > .7 ? ['w4'] : [])], n: [['Item_Worm', 'CADA ITEM COMPOSTADO', '+1 minhoca', Vd, .3]] },
  { l: 'horta', h: 9, ceu: 'dia-nublado', a: fica([19.4, 10.4], COMP, 's_emoteno'), c: [[28, 20, 5.4], [46, 24, 4.4]], al: [[18.6, .8, 9.8]], n: [['Item_Worm', 'INVERNO AO AR LIVRE', 'Não cria', R, .35]] },
  { l: 'horta', h: 17, ceu: 'entardecer', a: vai([19, 10.6], [23, 13], { clip: 's_idle' }), c: [[40, 22, 5], [40, 42, 15]], al: ['a', .7], p: ['w0', 'w1', 'w2', 'w3', 'w4'] },
  // 3 — o lago
  { l: 'lago', h: 6.5, ceu: 'amanhecer', c: [[26, 46, 3.8], [50, 36, 3.0]], al: [[24.9, .1, 28.9]], p: ['vara', 'linha', 'anzol', 'isca'], n: [['Item_FishingRod', '1', 'Vara', B, .25], ['Item_FishingLine', '2', 'Linha', B, .45], ['Item_FishHook', '3', 'Anzol', B, .62], ['Item_Worm', '4', 'Isca', B, .8]] },
  { l: 'lago', h: 7, a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[14, 18, 6], [38, 14, 5]], al: [[26.4, .7, 30.4]], boia: [26.6, 33.6], n: [['Item_FishHook', 'SEM ANZOL', 'Nada morde', R, .2], ['Item_Worm', 'SEM ISCA', 'Só lixo', A, .62]] },
  { l: 'lago', h: 7.2, a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[196, 26, 7], [168, 22, 5.5]], al: [[26.4, .8, 30.6]], boia: [26.6, 33.6], n: [['Item_FishingRod', 'PARA LANÇAR', 'Mire nas ondulações e clique', B, .2], ['Item_FishingLine', 'PARA RECOLHER', 'Segure o botão', B, .7]] },
  { l: 'lago', h: 7.3, a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[96, 18, 5], [78, 14, 3.8]], al: [[26.35, .9, 30]], boia: [26.6, 33.6], n: [['Item_FishingLine', 'PEIXE PUXANDO', 'Botão direito solta linha', Vd, .2], ['Item_FishingLine', 'TENSÃO ERRADA', 'Arrebenta ou escapa', R, .65]] },
  { l: 'lago', h: 7.4, a: fica([26.15, 29.4], [25.05, 29.2], 's_lootlow'), c: [[40, 38, 3], [16, 30, 2.4]], al: [[25.1, .15, 29.15]], p: ['isca'], n: [['Item_Worm', 'NO COMEÇO', 'Atrai mais espécies', Vd, .4]] },
  { l: 'lago', h: 5.6, ceu: 'amanhecer', a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[34, 19, 13], [14, 19, 11]], al: [[26, .3, 31]], boia: [26.6, 33.6], g: ['4–7h · 18–21h', 'O PEIXE MORDE MAIS', A, .35] },
  { l: 'lago', h: 9, a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[-34, 22, 9], [-8, 18, 6.5]], al: [[26.2, .7, 30]], boia: [26.6, 33.6], g: ['15 a 29 °C', 'A TEMPERATURA IDEAL', Vd, .3, 'Item_FishingRod'], n: [['Item_FishingRod', 'FRIO OU CALOR FORTE', 'A pesca cai', R, .7]] },
  { l: 'lago', h: 15, ceu: 'chuva', a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[30, 20, 7], [56, 22, 8]], al: [[26.3, .6, 30.5]], boia: [26.6, 33.6], rain: 1, n: [['Item_Bucket', 'CHUVA', 'Ajuda', Vd, .15], ['Item_Bucket', 'NEBLINA · VENTO FORTE', 'Atrapalham', R, .55]] },
  { l: 'lago', h: 8, a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[78, 34, 7], [58, 40, 6]], al: [[26.4, .2, 30.3]], boia: [26.5, 30.9], g: ['3× ESPERA', 'BOIA A MENOS DE 3 QUADRADOS', R, .5] },
  { l: 'lago', h: 10, a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[42, 44, 11], [60, 36, 9]], al: [[26.4, .2, 31]], boia: [26.5, 30.9], n: [['Item_FishHook', 'BOIA PERTO DA MARGEM', 'Espera em dobro', R, .2], ['Item_FishHook', 'PEIXE MÉDIO E GRANDE', 'Metade da chance', R, .65]] },
  { l: 'lago', h: 8.6, c: [[20, 50, 1.6], [48, 40, 1.2]], al: [[24.6, .1, 29.1]], p: ['anzol', 'vara'], n: [['Item_FishHook', 'RENDE MAIS', 'Anzol > prego > clipe', A, .3]] },
  { l: 'lago', h: 9, c: [[52, 48, 1.8], [26, 40, 1.4]], al: [[25.2, .1, 28.85]], p: ['linha'], n: [['Item_FishingLine', 'ARREBENTA MAIS', 'Barbante', R, .35]] },
  { l: 'lago', h: 16.5, a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[134, 24, 7], [112, 16, 5]], al: [[26.3, .8, 29.8]], boia: [26.6, 33.6], n: [['Item_FishingRod', 'PESCA NÍVEL 0', 'Até 1,4 kg', A, .3, .03], ['Item_FishingRod', 'PESCA NÍVEL 10', 'Até 45 kg', Vd, .75, 1]] },
  { l: 'lago', h: 17.6, ceu: 'entardecer', a: fica([26.3, 29.35], 0, 's_fishidle', { mao: 'vara' }), c: [[44, 16, 7], [52, 34, 32]], al: [[26, .5, 29.5], [22, 0, 24]], boia: [26.6, 33.6] },
  // 4 — as armadilhas
  { l: 'floresta', h: 8, a: vai([18.6, 27.4], [20.6, 25.3], { clip: 's_lootlow', olha: [AR.i, AR.j] }), c: [[44, 30, 7], [30, 30, 4.6]], al: ['a', .5], p: ['gravetos'] },
  { l: 'floresta', h: 8.4, a: fica([20.0, 25.1], [AR.i, AR.j], 's_lootlow'), c: [[52, 36, 3.8], [30, 32, 3.1]], al: [[AR.i + .05, .5, AR.j + .2]], p: ['gravetos', 'haste'], n: [['Item_Twine', 'ARMADILHA DE GRAVETOS', '4 hastes + barbante', A, .35]] },
  { l: 'floresta', h: 9, c: [[20, 42, 3], [46, 38, 2.6]], al: [[AR.i + .1, .15, AR.j], [AR.i + .9, .1, AR.j + .1]], p: ['gravetos', 'ratoeira'], n: [['Item_Twine', 'GRAVETOS', 'Só pássaro', B, .1], ['Item_Cheese', 'RATOEIRA', 'Camundongo e rato', B, .55]] },
  { l: 'floresta', h: 9.5, c: [[34, 36, 3.2], [34, 36, 3.2]], al: [[AR.i - .2, .2, AR.j], [AR.i + 2.1, .2, AR.j]], p: ['caixa', 'gaiola', 'laco'], n: [['Item_Plank', 'COELHO · ESQUILO · GUAXINIM', 'Caixa, gaiola ou laço', Vd, .4]] },
  { l: 'floresta', h: 9.7, c: [[8, 46, 4.8], [34, 40, 4]], al: [[AR.i + .6, .1, AR.j]], p: ['caixa', 'gaiola', 'laco', 'g2'], n: [['Item_TrapStick', 'SEM REVISTA', 'Gravetos 2 · Caixa de madeira 4', B, .25], ['Item_TrapCage', 'SEM REVISTA', 'Gaiola 5 · Laço 6', B, .7]] },
  { l: 'floresta', h: 10, a: fica([20.0, 25.8], [AR.i + .55, AR.j + .35], 's_lootlow', { mao: 'cenoura' }), c: [[58, 26, 4], [36, 26, 3.2]], al: [[20.5, .35, 24.9]], p: ['caixa', 'cen'], n: [['Item_Carrots', 'A REGRA', 'Cada bicho, a sua isca', A, .3]] },
  { l: 'floresta', h: 10.5, c: [[30, 30, 4.4], [50, 24, 3.4]], al: [[AR.i + .8, .2, AR.j + .7]], p: ['caixa', 'cen', 'rep', 'bat'], coelho: true, n: [['Item_Carrots', 'COELHO ACEITA', 'Cenoura, repolho e batata', Vd, .4]] },
  { l: 'floresta', h: 11, c: [[44, 46, 2.2], [18, 40, 1.8]], al: [[AR.i + .42, .1, AR.j + .45]], p: ['cen', 'bat'], n: [['Item_Carrots', 'ATRAI MAIS', 'Cenoura', A, .15], ['Item_Potato', 'DURA MAIS', 'Batata · 28 dias', Vd, .55]] },
  { l: 'floresta', h: 11.5, c: [[26, 44, 2.6], [50, 36, 2.1]], al: [[AR.i + .3, .1, AR.j + .35]], p: ['gravetos', 'pao', 'minhoca'], n: [['Item_Bread', 'PÁSSARO', 'Minhoca, pão ou inseto', Vd, .35]] },
  { l: 'floresta', h: 11.7, a: vai([20.6, 26], [19.8, 27.4], { clip: 's_idle' }), c: [[36, 44, 7], [24, 54, 12]], al: ['a', .5], p: ['caixa', 'cen'], n: [['Item_TrapBox', 'COELHO', 'Melhor em mata fechada', Vd, .2], ['Item_TrapStick', 'PÁSSARO', 'Melhor em fazenda', Vd, .7]] },
  { l: 'floresta', h: 20.6, ceu: 'noite-lua', c: [[24, 28, 4.4], [48, 22, 3.4]], al: [[AR.i + 1.0, .1, AR.j + 1.0]], p: ['caixa', 'cen'], coelho: true, g: ['19h – 5h', 'COELHO, ESQUILO E GUAXINIM', A, .35, 'Item_Carrots'], n: [['Item_TrapBox', 'PÁSSARO, RATO E CAMUNDONGO', 'A qualquer hora', B, .7]] },
  { l: 'floresta', h: 12, a: fica([21.3, 25.0], [AR.i - .2, AR.j], 's_emoteshrug'), c: [[34, 24, 5], [52, 20, 4]], al: [[20.9, .7, 24.8]], p: ['caixa', 'cen'], coelho: true, n: [['Item_Carrots', 'COM VOCÊ PERTO', 'Não pega nada', R, .55]] },
  { l: 'floresta', h: 12, folha: 'aneis' },
  { l: 'floresta', h: 15, c: [[40, 40, 2.6], [62, 32, 2.1]], al: [[AR.i + .15, .15, AR.j + .15]], p: s => s < .55 ? ['caixa', 'cen'] : ['caixa'], n: [['Item_Carrots', 'A CADA HORA', 'A isca pode sumir', R, .4]] },
  { l: 'floresta', h: 17, ceu: 'entardecer', a: vai([20.8, 25.2], [16.5, 30], { clip: 's_idle' }), c: [[36, 26, 5], [36, 44, 16]], al: [[20.6, .4, 25], [18.5, 0, 27]], p: ['caixa', 'cen'] },
  { l: 'floresta', h: 16, c: [[30, 40, 2.6], [56, 34, 2]], al: [[AR.i + .1, .1, AR.j + .1]], p: ['q1', 'q2', 'q3', 'haste'], n: [['Item_Plank', 'LONGE E SEM CAPTURA', 'Pode ser destruída', R, .35], ['Item_Nails', 'O QUE SOBRA', 'Material no chão', B, .75]] },
  { l: 'floresta', h: 16.3, a: fica([20.0, 25.3], [AR.i + 1.0, AR.j - .1], 's_lootlow'), c: [[52, 34, 4], [28, 30, 3.2]], al: [[21, .4, 24.8]], p: ['gaiola'], coelho: true, n: [['Item_TrapCage', 'PRESO MUITO TEMPO', 'Fome e sede', A, .2], ['Item_TrapCage', 'BICHO PRESO FAZ BARULHO', 'Pode atrair zumbi', R, .65]] },
  // 5 — a mata
  { l: 'floresta', h: 9, a: vai([17, 31.5], [20.1, 29.1], { clip: 's_idle', olha: [20.6, 28.6] }), c: [[24, 40, 20], [34, 22, 8]], al: [[21, 0, 29], [20.3, .5, 29]], p: ['c1', 'c4', 'c5', 'c7'] },
  { l: 'floresta', h: 9.4, a: fica([20.0, 29.0], [20.6, 28.6], 's_lootlow'), c: [[52, 36, 3], [28, 32, 2.4]], al: [[20.45, .2, 28.7]], p: ['c1', 'c4', 'c5', 'c7'], g: ['4 EM 10', 'COM COLETA 0', R, .35] },
  { l: 'floresta', h: 9.8, c: [[20, 34, 2.2], [56, 30, 1.8]], al: [[20.6, .1, 28.65]], p: ['c1', 'c4', 'c5', 'c7'], g: ['1 EM 10', 'COLETA 10 · NUNCA ZERA', A, .5] },
  { l: 'floresta', h: 10, c: [[10, 50, 2.6], [42, 42, 2.1]], al: [[20.6, .08, 28.65]], p: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7'], n: [['Item_MushroomButton', 'OS 7 DA MATA', 'Mesmo risco de veneno', R, .3], ['Item_MushroomButton', 'A APARÊNCIA', 'Não indica nada', B, .75]] },
  { l: 'floresta', h: 10.2, a: fica([19.9, 28.9], .9, 's_idle', { mao: 'cogu' }), c: [[40, 14, 3], [58, 12, 2.3]], al: ['a', 1.1], p: ['c4', 'c5', 'c7'], n: [['Item_MushroomButton', 'SEM CONHECIMENTO', 'Cogumelo Desconhecido', B, .35]] },
  { l: 'floresta', h: 10.6, a: fica([19.9, 28.9], .9, 's_emoteyes', { mao: 'cogu' }), c: [[20, 10, 2.4], [36, 10, 1.9]], al: ['a', 1.35], p: ['c4', 'c5', 'c7'], n: [['Item_MushroomButton', 'COM HERBALISTA', 'Cogumelo Venenoso', R, .4]] },
  { l: 'floresta', h: 13, a: fica([24.6, 28.35], [24.6, 27.4], 's_lootmid'), c: [[34, 36, 4], [52, 30, 3.2]], al: [[24.6, .8, 27.5]], p: ['rev', 'tig'], n: [['Item_Book', 'TRAÇO HERBALISTA', 'Custa <b style="color:#ff5a64">−4</b>', B, .3], ['Item_Book', 'SOBREVIVENCIALISTA', 'Custa <b style="color:#ff5a64">−8</b>', B, .72]] },
  { l: 'floresta', h: 13.4, c: [[24, 52, 2.1], [48, 44, 1.6]], al: [[24.55, TMESA, 27.4]], p: ['rev'], n: [['Item_Book', 'PROFISSÃO', 'Guarda Florestal', Vd, .1], ['Item_Magazine', 'REVISTA', 'Sobrevivência na Natureza', Vd, .55]] },
  { l: 'floresta', h: 13.8, a: fica([24.85, 28.3], [24.85, 27.45], 's_lootmid'), c: [[112, 40, 2.6], [86, 46, 2.0]], al: [[24.85, TMESA, 27.45]], p: ['tig', 'ctig'], n: [['Item_MushroomDeathCap', 'NO PRATO', 'O veneno passa inteiro', R, .4]] },
  { l: 'floresta', h: 14, a: fica([20.3, 22.3], [19, 22], 's_lootlow', { mao: 'cogu' }), c: [[64, 24, 3.6], [38, 22, 2.8]], al: ['a', .5], n: [['Item_MushroomButton', 'COZINHAR', 'Não tira o veneno', R, .3]] },
  { l: 'floresta', h: 14.4, c: [[30, 40, 1.55], [54, 34, 1.2]], al: [[20.6, .08, 28.7]], p: ['fr1', 'fr2', 'fr3', 'az1', 'az2'], n: [['Item_BerryBlue', 'SEM HERBALISTA', 'Fruto Desconhecido', B, .2], ['Item_BerryGeneric1', 'AZEVINHO', 'Sempre com veneno', R, .65]] },
  // 6 — o curral
  { l: 'fazenda', h: 9, a: vai([19.6, 24], [18, 26], { clip: 's_idle', olha: [9, 25] }), c: [[36, 36, 30], [50, 24, 14]], al: [[14, 0, 26], [16, .4, 26]] },
  { l: 'fazenda', h: 10, c: [[20, 22, 6], [44, 20, 4.6]], al: [[10.6, .6, 25.5]], g: ['8× MAIS LENTO', 'CRESCIMENTO EM CERCADO PEQUENO', R, .5] },
  { l: 'fazenda', h: 11, c: [[34, 54, 30], [52, 46, 24]], al: [[20, 0, 28], [24, 0, 32]], n: [['Item_Egg', 'VACA', '80 quadrados', A, .2, 1], ['Item_Egg', 'GALINHA · OVELHA · PORCA', '40 quadrados', A, .6, .5]] },
  { l: 'fazenda', h: 8, a: fica([41.9, 26.8], [41, 26], 's_lootmid'), c: [[20, 34, 5.4], [46, 28, 4.2]], al: [[41.6, .5, 26.8]], n: [['Item_AnimalFeed', 'NO COCHO', 'Comida OU água', A, .25], ['Item_Bucket_Water', 'POR CERCADO', '2 cochos', Vd, .75]] },
  { l: 'fazenda', h: 8.4, a: fica([8.2, 22.3], [8, 21], 's_lootmid'), c: [[30, 30, 5.6], [8, 26, 4.4]], al: [[7.6, .5, 21.8]], n: [['Item_CabbageRotten', 'COMIDA PODRE', 'O bicho não come', R, .2], ['Item_Bucket_Water', 'SEM COMIDA OU ÁGUA', 'Perde vida até morrer', R, .65]] },
  { l: 'fazenda', h: 7.5, ceu: 'amanhecer', a: fica([10.55, 24.45], [9.4, 23.95], 's_lootmid'), c: [[40, 24, 5], [22, 20, 3.8]], al: [[9.6, .7, 24.2]], n: [['Item_Bucket_Milk', 'LEITE', 'Só vaca e ovelha', B, .4]] },
  { l: 'fazenda', h: 16, c: [[46, 44, 5.4], [24, 38, 4]], al: [[26.2, .2, 40.2]], g: ['5 A 10', 'FILHOTES POR CRIA DA PORCA', Vd, .45] },
  { l: 'fazenda', h: 10, a: fica([10.6, 22.8], [9.2, 24], 's_emoteshrug'), c: [[70, 24, 6.4], [96, 26, 5.4]], al: [[10.2, .35, 23.4]], n: [['Item_Bucket_Milk', 'LEITE', 'Só depois de emprenhar', B, .2], ['Item_Bucket_Milk', 'SEM ORDENHAR', 'A vaca seca', R, .7]] },
  { l: 'fazenda', h: 11, a: fica([38.8, 28.4], [40.5, 28], 's_lootlow'), c: [[50, 30, 5], [28, 26, 3.8]], al: [[39.6, .3, 28.3]], p: ['ovo1'], n: [['Item_Egg', 'GALINHA', '1 ovo por dia', Vd, .2], ['Item_Egg', 'SEM GALO', 'Bota do mesmo jeito', B, .65]] },
  { l: 'fazenda', h: 11.4, c: [[-30, 22, 6], [-6, 20, 4.6]], al: [[39.6, .3, 30]], g: ['14 DIAS', 'UM CRUZAMENTO FECUNDA OS OVOS', Vd, .5, 'Item_Egg'], n: [['Item_Egg', 'PARA TER PINTINHO', 'Precisa de galo', A, .2]] },
  { l: 'fazenda', h: 12, c: [[70, 34, 4.4], [48, 40, 3.4]], al: [[40.8, .1, 30.1]], g: ['21 DIAS', 'E NASCE O PINTINHO', Vd, .55, 'Item_Egg'], n: [['Item_Egg', 'OVO FECUNDADO', 'Choca sozinho', Vd, .2]] },
  { l: 'horta', h: 9, a: fica([13.0, 3.2], [13, 2], 's_lootmid'), c: [[-26, 24, 4.2], [-9, 19, 3.2]], al: [[12.7, 1.0, 2.3]], n: [['Item_Egg', 'GELADEIRA LIGADA', 'Tira a fertilização', R, .4]] },
  // 7 — o gancho
  { l: 'patio', h: 9, a: vai([1.4, 4], [-1.6, 1.4], { clip: 's_idle', olha: [-3, 1], mao: 'faca' }), c: [[6, 26, 10], [24, 19, 6.4]], al: [[-2.6, 1.0, 1.2]], p: ['vacaG'] },
  { l: 'patio', h: 15, ceu: 'entardecer', a: fica([-1.7, 1.6], [-3, 1], 's_idle', { mao: 'faca' }), c: [[34, 16, 5.6], [14, 16, 4.4]], al: [[-2.6, 1.0, 1.1]], p: ['vacaG'], g: ['12 h', 'DEPOIS DISSO, RENDE CADA VEZ MENOS', A, .3] },
  { l: 'patio', h: 15.5, ceu: 'entardecer', a: fica([-2.0, 1.35], [-3, 1], 's_lootmid', { mao: 'faca' }), c: [[4, 16, 4.4], [26, 18, 3.6]], al: [[-2.6, 1.0, 1.1]], p: ['vacaG'], n: [['Item_HuntingKnife', '26 HORAS DE MORTO', 'Metade dos pedaços, com metade da carne', R, .35]] },
  { l: 'patio', h: 10, c: [[-22, 14, 6.4], [16, 20, 5]], al: [[-3, 1.2, 1]], p: ['vacaG'], g: ['≈5×', 'MAIS PARTES NO GANCHO QUE NO CHÃO', Vd, .55] },
  { l: 'patio', h: 9.4, a: fica([-1.2, 2.4], [-3, 1], 's_making'), c: [[-30, 24, 8], [-6, 20, 6]], al: [[-2.4, 1.2, 1.2]], n: [['Item_Plank', 'MATERIAL', '2 tábuas · 2 pregos · 1 Gancho Grande', B, .3], ['Item_Hammer', 'PEDE', 'Martelo · Carpintaria 3', A, .75]] },
  { l: 'patio', h: 9.8, c: [[44, 12, 4.6], [20, 14, 3.4]], al: [[-2.9, 1.1, 1]], p: ['vacaG'], n: [['Item_Steak', 'ABATE NÍVEL 0', 'Toda a carne é Corte Ruim', R, .35]] },
  { l: 'patio', h: 11, a: fica([.6, 1.9], [-.8, 1.4], 's_emoteno'), c: [[40, 30, 5.5], [62, 34, 4.2]], al: [[-.4, .4, 1.4]], p: ['vacaC'], n: [['Item_HuntingKnife', 'ESQUARTEJAR NO CHÃO', 'Menos carne e nenhum couro', R, .35]] },
  { l: 'patio', h: 11.5, a: fica([-1.9, 1.95], [-3, 1], 's_lootmid', { mao: 'faca' }), c: [[10, 26, 4.8], [28, 22, 3.8]], al: [[-2.6, 1.0, 1.4]], p: ['vacaG'], n: [['Item_HuntingKnife', 'PARA ABATER', 'Precisa de faca', B, .2]] },
  // 8 — a cozinha
  { l: 'floresta', h: 13, a: fica([20.4, 22.6], [19, 22], 's_lootlow'), c: [[54, 34, 4], [32, 30, 3]], al: [[19.8, .3, 22.5]], p: ['carne'], n: [['Item_Steak', 'CARNE CRUA', 'Pode dar Mal-estar', R, .45]] },
  { l: 'floresta', h: 16, a: fica([20.4, 22.4], [19, 22], 's_idle'), c: [[30, 30, 9], [54, 24, 6]], al: [[19.4, .5, 22.2]], n: [['Item_Campfirestones', 'SEM ENERGIA', 'Fogueira, lareira e churrasqueira', Vd, .3]] },
  { l: 'floresta', h: 12.5, a: fica([17.6, 23.3], [18.3, 22.8], 's_lootlow'), c: [[8, 44, 3.4], [34, 38, 2.6]], al: [[18.1, .15, 22.9]], p: ['pd1', 'pd2', 'pd3'], n: [['Item_Rock', 'A FOGUEIRA', '3 pedras', B, .25], ['Item_Campfirestones', 'ONDE', 'Menu de Construção', B, .7]] },
  { l: 'horta', h: 12, a: fica([11.1, 3.15], [11, 2], 's_lootmid'), c: [[34, 28, 4.2], [12, 22, 3.2]], al: [[10.7, 1.0, 2.3]], p: ['bife'], g: ['+30%', 'COZIDA MATA MAIS FOME', Vd, .4, 'Item_Steak'], n: [['Item_Steak', 'COMIDA COZIDA', '30% mais fome', Vd, .55]] },
  { l: 'horta', h: 12.4, c: [[24, 40, 2.0], [-8, 36, 1.6]], al: [[10.3, TOPO.balcao, 2.1]], p: ['queimado'], n: [['Item_Steak', 'QUEIMADA', 'Só 1/3 da fome', R, .25], ['Item_Steak', 'E AINDA', 'Tristeza e tédio', R, .7]] },
  { l: 'floresta', h: 13.2, a: fica([20.45, 24.05], [20, 22.9], 's_lootlow'), c: [[50, 32, 3.6], [24, 36, 3]], al: [[20.2, .25, 23]], p: ['i1', 'i2', 'i3'], n: [['Item_Pot', 'ENSOPADO', 'Panela com água', B, .25], ['Item_Pot', 'CABEM', 'Até 6 ingredientes', Vd, .7]] },
  { l: 'floresta', h: 13.4, c: [[10, 52, 2.8], [40, 44, 2.3]], al: [[20.3, .08, 23.4]], p: s => ['i1', 'i2', 'i3', ...(s > .35 ? ['i4'] : []), ...(s > .6 ? ['i5'] : [])], n: [['Item_Tomato', 'CADA INGREDIENTE DIFERENTE', 'Tristeza −5', Vd, .35]] },
  { l: 'floresta', h: 13.6, c: [[-20, 46, 2.6], [8, 40, 2.1]], al: [[20.3, .08, 23.4]], p: s => ['k1', 'k2', ...(s > .3 ? ['k3'] : []), ...(s > .65 ? ['k4'] : [])], n: [['Item_Potato', '3º IGUAL', 'Tristeza +5', R, .35], ['Item_Potato', '4º IGUAL', '+10 ou mais', R, .7]] },
  { l: 'floresta', h: 13.8, c: [[46, 50, 2.0], [22, 44, 1.6]], al: [[20.25, .08, 23.35]], p: ['i1', 'i2', 'i3', 'sal'], n: [['Item_Salt', 'TEMPERO', 'Não ocupa vaga', Vd, .25], ['Item_Salt', 'SAL', 'Tristeza e tédio −2', Vd, .7]] },
  { l: 'floresta', h: 15.5, a: fica([20.45, 24.05], [20, 22.9], 's_idle'), c: [[62, 22, 4.6], [38, 20, 3.4]], al: [[20.3, .5, 23.1]], n: [['Item_Pot', 'ÁGUA CONTAMINADA', 'Ferver antes de beber', Az, .3], ['Item_Pot', 'FERVE EM', 'Panela, chaleira ou balde', B, .75]] },
  { l: 'horta', h: 13, a: fica([9.4, 3.2], [9.4, 2], 's_emoteno'), c: [[34, 30, 4.2], [14, 26, 3.2]], al: [[9.5, 1.0, 2.3]], p: ['pk1', 'pk2', 'pk3'], n: [['Item_CabbageRotten', 'COMIDA PODRE', 'Risco de intoxicar', R, .3], ['Item_CabbageRotten', 'QUANTO MAIS VELHA', 'Maior a chance', R, .75]] },
  // 8 — a despensa
  { l: 'horta', h: 12, a: fica([9.4, 3.2], [9.4, 2], 's_lootmid'), c: [[34, 30, 5], [16, 24, 3.6]], al: [[9.6, 1.0, 2.3]], p: ['bk1', 'bk2', 'bk3'] },
  { l: 'horta', h: 12.5, c: [[20, 36, 2.6], [6, 30, 2.1]], al: [[9.0, TOPO.balcao, 2.05], [9.75, TOPO.balcao, 2.05]], p: ['bk1', 'bk2', 'bk3'], n: [['Item_Cabbage', 'REPOLHO', '4 dias', R, .2, 4 / 280], ['Item_Tomato', 'TOMATE', '12 dias', A, .5, 12 / 280], ['Item_Potato', 'BATATA', '280 dias', Vd, .72, 1]] },
  { l: 'horta', h: 13, a: fica([13.0, 3.2], [13, 2], 's_lootmid'), c: [[-26, 24, 4], [-8, 18, 3.1]], al: [[12.7, 1.0, 2.2]], g: ['5× O PRAZO', 'NA GELADEIRA LIGADA', Az, .3] },
  { l: 'horta', h: 13.2, a: fica([13.0, 3.2], [13, 2], 's_lootmid'), c: [[-34, 26, 4.4], [-12, 20, 3.4]], al: [[12.7, 1.1, 2.2]], n: [['Item_Steak', 'NO FREEZER LIGADO', 'Congela em 4 horas', Az, .2], ['Item_Steak', 'CONGELADA', 'Não envelhece', Vd, .75]] },
  { l: 'horta', h: 14, c: [[6, 26, 2.6], [30, 24, 2.0]], al: [[9.4, TOPO.balcao + .1, 2.05]], p: ['j0', 'j1', 'j2', 'j3'], g: ['O POTE', 'NÃO PRECISA DE ENERGIA', Vd, .3] },
  { l: 'horta', h: 14.3, c: [[4, 40, 3.2], [18, 34, 2.8]], al: [[9.1, TOPO.balcao, 2.1], [10.1, TOPO.balcao, 2.1]], p: ['rec1', 'rec2', 'rec3', 'rec4', 'rec5', 'rec6'], n: [['Item_GlassJar', 'VAI', 'Pote e tampa', B, .1], ['Item_Cabbage', 'MAIS', 'Vegetais', Vd, .36], ['Item_Vinegar', 'MAIS', 'Vinagre e sal', A, .55], ['Item_Bucket_Water', 'MAIS', '0,5 L de água', Az, .78]] },
  { l: 'horta', h: 14.6, c: [[24, 46, 1.9], [44, 40, 1.5]], al: [[10.15, TOPO.balcao, 2.2]], p: ['faca', 'rec5', 'rec6'], n: [['Item_HuntingKnife', 'FERRAMENTA', 'Faca ou cutelo (não gasta)', B, .3]] },
  { l: 'horta', h: 15, c: [[-22, 30, 2.6], [4, 26, 2.1]], al: [[9.4, TOPO.balcao + .1, 2.05]], p: ['j0', 'j1', 'j2', 'j3'], n: [['Item_Cabbage', 'POR POTE', '2 repolhos', B, .25], ['Item_Potato', 'POR POTE', '3 batatas', B, .45], ['Item_Tomato', 'POR POTE', '4 tomates', B, .65], ['Item_Carrots', 'POR POTE', '5 cenouras', B, .85]] },
  { l: 'horta', h: 15.3, a: fica([9.4, 3.2], [9.4, 2], 's_idle'), c: [[40, 26, 4], [18, 24, 3.1]], al: [[9.4, 1.0, 2.3]], p: ['revK', 'j0', 'j3'], n: [['Item_Magazine', 'PARA APRENDER', 'Revista, profissão ou traço', B, .3], ['Item_Magazine', 'OU SOZINHO', 'Culinária 8', A, .75]] },
  { l: 'horta', h: 14.9, a: fica([11.1, 3.15], [11, 2], 's_lootmid'), c: [[30, 26, 4.2], [8, 22, 3.2]], al: [[10.8, 1.0, 2.2]], p: ['j0', 'j1', 'j2', 'j3'], n: [['Item_GlassJar', 'POTE COZIDO', 'Fresco por 2 anos', Vd, .3], ['Item_GlassJar', 'SÓ APODRECE', 'Depois de 4 anos', A, .7]] },
  { l: 'horta', h: 14.8, c: [[14, 22, 2.3], [-14, 24, 1.9]], al: [[9.4, TOPO.balcao + .1, 2.05]], p: ['j0', 'j1', 'j2', 'j3'], n: [['Item_GlassJar', 'SEM COZINHAR', '30 dias fresco', A, .25], ['Item_GlassJar', 'APODRECE EM', '60 dias', R, .7]] },
  { l: 'horta', h: 15, c: [[20, 34, 2.0], [40, 30, 1.6]], al: [[10.3, TOPO.balcao + .1, 2.1]], p: s => s < .3 ? ['j3'] : ['aberto'], n: [['Item_GlassJar', 'FECHADO', 'Não dá para comer', R, .05], ['Item_GlassJar', 'ABERTO', 'Fresco 2 dias, estraga em 4', A, .45]] },
  { l: 'horta', h: 15.6, a: fica([10.6, 3.3], .7, 's_thumbsup'), c: [[30, 22, 5], [44, 18, 3.8]], al: [[10, 1.1, 2.6]], p: ['j0', 'j1', 'j2', 'aberto'] },
  // 9 — o ciclo
  { l: 'horta', h: 17, folha: 'ciclo', passo: 0 },
  { l: 'horta', h: 17, folha: 'ciclo', passo: 1 },
  { l: 'horta', h: 17, folha: 'ciclo', passo: 2 },
  { l: 'horta', h: 17, folha: 'ciclo', passo: 3 },
  { l: 'horta', h: 17, folha: 'ciclo', passo: 4 },
  { l: 'horta', h: 17, folha: 'ciclo', passo: 5 },
  { l: 'lago', h: 17.4, ceu: 'entardecer', a: fica([16.3, 17.9], [15, 17], 's_idle'), c: [[34, 14, 5], [48, 32, 22]], al: [[15.5, .8, 17.4], [18, 0, 21]] },
];
if (TOM.length !== FALAS.length) console.error(`longo: ${TOM.length} tomadas para ${FALAS.length} falas`);

// ---------- 2D: painel, número grande, folhas ----------
const $ = id => document.getElementById(id);
const CAP_NOME = ['O CAMINHO DA COMIDA', 'A HORTA', 'A COMPOSTEIRA', 'O LAGO', 'AS ARMADILHAS', 'A MATA', 'O CURRAL', 'O ABATE', 'A COZINHA', 'A DESPENSA', 'O CICLO'];
const ICONES = new Set(await ler('./assets/items/index.json'));
const fimDe = k => k + 1 < T.length ? T[k + 1] : END;
const durDe = k => fimDe(k) - T[k];
const icone = n => { if (!ICONES.has(n)) console.error('longo: sem ícone', n); return n; };
const CAP_IC = ['Item_Cabbage', 'Item_Potato', 'Item_Compost', 'Item_FishingRod', 'Item_TrapBox', 'Item_MushroomButton', 'Item_Egg', 'Item_HuntingKnife', 'Item_Pot', 'Item_GlassJar', 'Item_Cabbage'].map(icone);
// a voz medida (longo-palavras.py): a dica entra na palavra que a narração diz e a modal reage ao volume da fala
const VOZ = await ler('./longo-comida.voz.json');
const voz = t => { const x = Math.max(0, t * VOZ.fps), i = Math.floor(x); return lerp(VOZ.env[i] || 0, VOZ.env[i + 1] || 0, x - i) / 99; };   // interpolado: a 60 fps a modal não repete o quadro
const QUANDO = [], QUANDO_G = [], notas = [];
TOM.forEach((t, k) => { const dur = durDe(k), fala = VOZ.palavras[k]; let antes = -1;
  QUANDO[k] = (t.n || []).map(([ic, r, v, cor, m, barra]) => {
    const dito = quandoDito(fala, [v, r], antes + .4);
    let em = dito != null ? Math.max(T[k] + .12, dito - .18) : T[k] + m * Math.max(1, dur - .6);
    em = Math.min(Math.max(em, antes + .5), T[k] + Math.max(.2, dur - .9)); antes = em;
    notas.push({ cap: CAPS[k], em, ic: icone(ic), r, v, cor, barra, fala });
    return em - T[k];
  });
  if (t.g) { const dito = quandoDito(fala, [t.g[0], t.g[1]]); QUANDO_G[k] = dito != null && dito - T[k] < dur - 1.2 ? Math.max(.1, dito - T[k] - .2) : t.g[3] * dur; }
});
notas.sort((a, b) => a.em - b.em);
notas.forEach((n, i) => { const p = notas[i + 1]; n.ate = p && p.cap === n.cap ? p.em : fimDe(CAPS.lastIndexOf(n.cap)); });
const capIni = []; CAPS.forEach((c, k) => { if (capIni[c] === undefined) capIni[c] = k; });
const temPainel = c => notas.some(n => n.cap === c);
const MOD = criaModais({ painel: $('painel'), grande: $('grande'), caps: CAP_NOME.map((nome, c) => ({ nome, icone: CAP_IC[c] })), notas, voz });
function painel(k, t) {
  const c = CAPS[k], t0 = T[capIni[c]] + 3.2, fim = fimDe(CAPS.lastIndexOf(c)), folha = TOM[k].folha;
  const op = !folha && temPainel(c) && notas.some(n => n.cap === c && t >= n.em) ? sm((t - t0) / .25) * (1 - sm((t - (fim - .4)) / .35)) : 0;
  MOD.painel({ t, cap: c, op, t0 });
}
function grande(k, s, some) {
  const g = TOM[k].g; if (!g) { MOD.grande({ g: null }); return; }
  const [v, sub, cor, , ic] = g, d = s - QUANDO_G[k], a = sm(d / .18) * (1 - sm((s - durDe(k) + .18) / .18));
  MOD.grande({ g: [v, sub, cor, icone(ic || CAP_IC[CAPS[k]])], a: some ? 0 : a, d, t: T[k] + s, comPainel: !!CAPS[k] });
}

// ---------- folhas 2D ----------
const folha = $('folha'), F = folha.getContext('2d');
const FOTOS = {}, IMG = {};
const carregaImg = n => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = `./assets/items/${n}.png`; });
for (const n of ['Item_Cabbage', 'Item_Compost', 'Item_FishingRod', 'Item_Worm', 'Item_Potato', 'Item_Carrots', 'Item_GlassJar', 'Item_HuntingKnife', 'Item_MushroomButton', 'Item_Egg', 'Item_Pot']) IMG[n] = await carregaImg(n);
const PAPEL = (() => { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const x = c.getContext('2d'); x.fillStyle = '#e6dabb'; x.fillRect(0, 0, 1920, 1080);
  const R7 = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  for (let i = 0; i < 9000; i++) { x.fillStyle = R7(i) > .5 ? 'rgba(90,70,40,.06)' : 'rgba(255,255,255,.09)'; x.fillRect(R7(i + 1) * 1920, R7(i + 2) * 1080, 1 + R7(i + 3) * 4, 1 + R7(i + 4) * 3); }
  const g = x.createRadialGradient(960, 540, 300, 960, 540, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(70,45,15,.4)'); x.fillStyle = g; x.fillRect(0, 0, 1920, 1080);
  x.strokeStyle = 'rgba(60,45,25,.45)'; x.lineWidth = 3; x.strokeRect(36, 36, 1848, 1008); x.lineWidth = 1; x.strokeRect(46, 46, 1828, 988); return c; })();
const TINTA = '#2a2216';
const texto = (s, x, y, tam, cor = TINTA, peso = 900, al = 'center', esp = 0) => { F.font = `${peso} ${tam}px Inter, sans-serif`; F.textAlign = al; F.textBaseline = 'middle'; F.letterSpacing = esp + 'px'; F.fillStyle = cor; F.fillText(s, x, y); F.letterSpacing = '0px'; };
function foto(nome, x, y, r, k = 1, destaque = false) {
  if (k <= 0) return; const e = r * (.6 + .4 * sm(k)); F.save(); F.globalAlpha = sm(k);
  F.shadowColor = 'rgba(40,25,5,.45)'; F.shadowBlur = 22; F.shadowOffsetY = 10; F.fillStyle = destaque ? '#e0263f' : '#fbf6e8'; F.beginPath(); F.arc(x, y, e + 10, 0, 7); F.fill(); F.shadowColor = 'transparent';
  F.beginPath(); F.arc(x, y, e, 0, 7); F.clip(); const f = FOTOS[nome]; if (f) { const s = Math.min(f.width, f.height); F.drawImage(f, (f.width - s) / 2, (f.height - s) / 2, s, s, x - e, y - e, e * 2, e * 2); } F.restore();
}
function seta(a, b, k, curva = 0, cor = '#a3182b') {
  if (k <= 0) return; const [x0, y0] = a, [x1, y1] = b, mx = (x0 + x1) / 2 - (y1 - y0) * curva, my = (y0 + y1) / 2 + (x1 - x0) * curva, n = 40, q = sm(k);
  const pt = t => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1];
  F.save(); F.strokeStyle = cor; F.lineWidth = 9; F.setLineDash([22, 16]); F.lineCap = 'round'; F.beginPath(); F.moveTo(x0, y0); for (let i = 1; i <= n * q; i++) F.lineTo(...pt(i / n)); F.stroke(); F.setLineDash([]);
  const [px, py] = pt(q), [ax, ay] = pt(Math.max(0, q - .04)), ang = Math.atan2(py - ay, px - ax); F.fillStyle = cor; F.translate(px, py); F.rotate(ang); F.beginPath(); F.moveTo(22, 0); F.lineTo(-14, -18); F.lineTo(-14, 18); F.fill(); F.restore();
}
const NOS = [['horta', 'HORTA'], ['composta', 'COMPOSTEIRA'], ['lago', 'LAGO'], ['armadilha', 'ARMADILHAS'], ['mata', 'MATA'], ['curral', 'CURRAL'], ['abate', 'ABATE'], ['cozinha', 'COZINHA'], ['despensa', 'DESPENSA']].map((n, i) => [...n, 200 + i * 190, i % 2 ? 400 : 710]);
function mapa(ate, k, titulo, sub) {
  F.drawImage(PAPEL, 0, 0); texto(sub, 960, 108, 30, '#7a2330', 800, 'center', 8); texto(titulo, 960, 178, 84);
  for (let i = 0; i < NOS.length; i++) { const [id, nome, x, y] = NOS[i], q = ate < 0 ? clamp(k * 10 - i) : i < ate ? 1 : i === ate ? clamp((k - .25) * 3) : 0;
    if (i) seta([NOS[i - 1][2], NOS[i - 1][3]], [x, y], ate < 0 ? clamp(k * 10 - i + .5) : i < ate ? 1 : i === ate ? clamp(k * 2.4) : 0, i % 2 ? .14 : -.14, 'rgba(90,60,30,.75)');
    if (q <= 0 && ate >= 0) { F.save(); F.setLineDash([8, 10]); F.strokeStyle = 'rgba(42,34,22,.35)'; F.lineWidth = 3; F.beginPath(); F.arc(x, y, 92, 0, 7); F.stroke(); F.restore(); }
  }
  for (let i = 0; i < NOS.length; i++) { const [id, nome, x, y] = NOS[i], q = ate < 0 ? clamp(k * 10 - i) : i < ate ? 1 : i === ate ? clamp((k - .2) * 3) : 0, cur = i === ate;
    foto(id, x, y, cur ? 122 : 96, q, cur); if (q > 0 || ate >= 0) texto(nome, x, y + (cur ? 165 : 134), cur ? 34 : 26, q > 0 ? TINTA : 'rgba(42,34,22,.4)', 900, 'center', 2); }
}
function aneis(k) {
  F.drawImage(PAPEL, 0, 0); texto('A ARMADILHA SÓ CAPTURA COM VOCÊ LONGE', 960, 112, 30, '#7a2330', 800, 'center', 6);
  const cx = 660, cy = 555, E = 4.6;   // px por quadrado
  const itens = [[80, '#7a2330', 'CAIXA · GAIOLA · LAÇO'], [30, '#9a6a12', 'GRAVETOS'], [15, '#2f6b35', 'RATOEIRA']];
  itens.forEach(([r, cor, nome], i) => { const q = sm((k - .08 - i * .24) * 4); if (q <= 0) return; F.save(); F.globalAlpha = q; F.fillStyle = cor + '1c'; F.strokeStyle = cor; F.lineWidth = 6; F.setLineDash([18, 12]); F.beginPath(); F.arc(cx, cy, r * E * (.85 + .15 * q), 0, 7); F.fill(); F.stroke(); F.restore();
    const y = 330 + i * 210; F.save(); F.globalAlpha = q; texto(String(r), 1290, y, 130, cor, 900, 'right'); texto('quadrados', 1310, y - 24, 34, TINTA, 800, 'left'); texto(nome, 1310, y + 26, 30, cor, 900, 'left', 2); F.restore(); });
  F.fillStyle = '#fbf6e8'; F.beginPath(); F.arc(cx, cy, 52, 0, 7); F.fill(); F.strokeStyle = TINTA; F.lineWidth = 4; F.stroke(); if (IMG.Item_Carrots) F.drawImage(IMG.Item_Carrots, cx - 34, cy - 34, 68, 68);
  texto('MAIS PERTO QUE ISSO, A HORA PASSA SEM SORTEIO', 960, 1005, 30, TINTA, 800, 'center', 3);
}
const CICLO = { horta: [960, 290], armadilha: [1500, 480], lago: [1290, 780], composta: [630, 780], despensa: [420, 480] };
function ciclo(passo, q) {
  F.drawImage(PAPEL, 0, 0); texto('O CICLO DA COMIDA', 960, 96, 60);
  const ja = n => passo > n ? 1 : passo === n ? q : 0;
  seta([1080, 300], [1400, 420], ja(1), -.12); seta([820, 320], [560, 660], 0, 0);
  seta([840, 350], [650, 650], ja(2), .1, '#6b4a1c');
  seta([730, 690], [870, 440], ja(3), .12, '#2f6b35'); seta([780, 800], [1140, 800], ja(3), .1, '#2f6b35'); seta([760, 750], [1390, 520], ja(3), -.16, '#2f6b35');
  seta([830, 270], [500, 390], ja(5), .14);
  const nomes = { horta: 'HORTA', armadilha: 'ARMADILHA', lago: 'ANZOL', composta: 'COMPOSTEIRA', despensa: 'POTE' };
  const entra = { horta: 1, armadilha: passo >= 1 ? 1 : 0, lago: ja(3), composta: ja(2), despensa: ja(5) };
  for (const [id, [x, y]] of Object.entries(CICLO)) { const k = id === 'horta' ? (passo ? 1 : q) : id === 'armadilha' ? ja(1) : entra[id]; foto(id, x, y, 118, k); if (k > 0) texto(nomes[id], x, y + 160, 32, TINTA, 900, 'center', 3); }
  const leg = ['O caminho inteiro, de uma vez', 'A horta alimenta você e a armadilha', 'O que apodrece vai para a composteira', 'Volta composto para a horta e minhoca para o anzol e o pássaro', 'Composto adianta o crescimento, uma vez por planta', 'O que sobra vai para o pote'][passo] || '';
  texto(leg, 960, 1016, 36, '#7a2330', 800);
}
function folhas(k, s, t) {
  const tm = TOM[k], c = CAPS[k], dur = durDe(k); let op = 0;
  if (tm.folha === 'mapa-todo') { mapa(-1, clamp(s / (dur * .85)), 'O CAMINHO DA COMIDA', 'PROJECT ZOMBOID · BUILD 42'); op = sm(s / .25) * (1 - sm((s - dur + .3) / .3)); }
  else if (tm.folha === 'aneis') { aneis(clamp(s / (dur * .9))); op = sm(s / .25) * (1 - sm((s - dur + .25) / .25)); }
  else if (tm.folha === 'ciclo') { ciclo(tm.passo, sm(s / Math.min(1.4, dur * .6))); op = (tm.passo === 0 ? sm(s / .35) : 1) * (TOM[k + 1]?.folha === 'ciclo' ? 1 : 1 - sm((s - dur + .4) / .4)); }
  else if (c >= 1 && c <= NOS.length && k === capIni[c] && s < 3.2) { mapa(c - 1, clamp(s / 2.4), CAP_NOME[c], 'CAPÍTULO ' + c); op = sm(s / .2) * (1 - sm((s - 2.7) / .5)); }
  // a página é um cartão sobre o mundo (que continua vivo em volta), não uma tela parada
  const chega = tm.folha === 'ciclo' && tm.passo ? 1 : sm(s / .6);
  folha.style.opacity = op; folha.style.transform = `translateY(${Math.sin((T[k] + s) * 1.1) * 4 + (1 - chega) * 30}px) scale(${.8 + .06 * (1 - chega)}) rotate(${(1 - chega) * -1.4}deg)`; return op;
}

// ---------- direção: figurino, rotina e câmera (longo-dir.js) ----------
const ELENCO = await criaElenco({ PZ, scene, vestidoCom, sombras, umaLuz, monta, usadas: [...new Set(TOM.filter(t => t.a).map(t => roupaDe(t, CAPS[TOM.indexOf(t)])))] });
const DIR = criaDiretor({ THREE, L, P, TOM, V, durDe });
const gancho = (tm, k) => tm.n?.length ? QUANDO[k][0] / durDe(k) : tm.g ? QUANDO_G[k] / durDe(k) : .35;

// quando cada item entra em cena (cai no lugar quando a fala chega nele); só os que não estavam na tomada anterior
const lista = (tm, u) => (typeof tm.p === 'function' ? tm.p(u) : tm.p) || [];
const ENTRA = TOM.map((tm, k) => {
  const r = {}, antes = k && TOM[k - 1].l === tm.l && !TOM[k - 1].folha ? lista(TOM[k - 1], 1) : [], dur = durDe(k);
  if (typeof tm.p === 'function') { for (let u = 0; u <= 1; u += .02) for (const n of tm.p(u)) if (r[n] === undefined && !antes.includes(n)) r[n] = u * dur; }
  else { const novos = (tm.p || []).filter(n => !antes.includes(n)), umPorNota = tm.n && tm.n.length === novos.length && novos.length > 1;
    novos.forEach((n, i) => { r[n] = umPorNota && i ? QUANDO[k][i] - .12 : .03 + i * .09; }); }
  return r;
});
const volta = x => { const c = 1.9; x = clamp(x) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };   // passa um pouco e assenta
const BASE = new Map(); for (const o of Object.values(PROPS)) BASE.set(o, { y: o.position.y, s: o.scale.x });
function itens(k, s, u) {
  const tm = TOM[k], vis = lista(tm, u);
  ANEL.visible = false;
  for (const n of vis) { const o = PROPS[n]; if (!o || n === 'vacaG' || n === 'vacaC') { if (o) o.visible = true; continue; }
    const b = BASE.get(o), e = ENTRA[k][n], d = e === undefined ? 9 : s - e; o.visible = d > 0; if (!o.visible) continue;
    o.scale.setScalar(b.s * Math.max(.001, volta(d / .42))); o.position.y = b.y + (1 - clamp(d / .34)) ** 2 * .24; }
  // anel de destaque: um item por linha do painel
  if (Array.isArray(tm.p) && tm.n) { const alvos = tm.n.length === tm.p.length ? tm.p : tm.p.length === 1 ? [tm.p[0]] : null; if (!alvos) return;
    let i = -1; tm.n.forEach((n, j) => { if (s >= QUANDO[k][j]) i = j; }); if (i < 0) return;
    const o = PROPS[alvos[Math.min(i, alvos.length - 1)]]; if (!o || !o.visible || /vaca/.test(alvos[0])) return;
    const d = s - QUANDO[k][i], r = .19 + .025 * Math.sin(s * 5);
    ANEL.visible = true; ANEL.position.set(o.position.x, BASE.get(o).y + .006, o.position.z); ANEL.scale.setScalar(r * (1 + (1 - sm(d / .3)) * .9)); ANEL.material.opacity = .95 * sm(d / .2); ANEL.rotation.z = s * 1.5; }
}

// vara -> boia
const PONTA = new Map(), pT = new THREE.Vector3();
function linhaDe(vara, boia, t) {
  if (!PONTA.has(vara)) { let melhor = null, d = -1; vara.updateMatrixWorld(true); const inv = vara.matrixWorld.clone().invert();
    vara.traverse(m => { if (!m.isMesh) return; const p = m.geometry.attributes.position, M2 = inv.clone().multiply(m.matrixWorld); for (let i = 0; i < p.count; i++) { const q = new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(M2), l = q.length(); if (l > d) { d = l; melhor = q; } } });
    PONTA.set(vara, melhor); }
  pT.copy(PONTA.get(vara)); vara.localToWorld(pT);
  const P2 = LINHA.geometry.attributes.position; for (let i = 0; i < 16; i++) { const f = i / 15; P2.setXYZ(i, lerp(pT.x, boia.x, f), lerp(pT.y, boia.y + .06, f) - Math.sin(Math.PI * f) * .22, lerp(pT.z, boia.z, f)); }
  P2.needsUpdate = true; LINHA.visible = true;
}

// coelho: chega à isca, fica, ou foge de quem está perto
function coelho(tm, k, s, u, f) {
  const l = tm.l, dur = durDe(k); COELHO.visible = true;
  let de = [AR.i + 2.3, AR.j + 1.7], ate = [AR.i + 1.05, AR.j + .72], t0 = 0, t1 = Math.min(2.4, dur * .6), clip = 'rabbit_idle';
  if (tm.a) { de = [AR.i + .8, AR.j + .9]; ate = [AR.i + 3.6, AR.j + 2.4]; t0 = dur * .45; t1 = t0 + 1.6; }
  if ((tm.p || []).includes?.('gaiola')) { de = ate = [AR.i + 1.0, AR.j - .1]; }
  const q = clamp((s - t0) / (t1 - t0)), x = lerp(de[0], ate[0], q), z = lerp(de[1], ate[1], q), anda = q > 0 && q < 1 && de !== ate;
  COELHO.position.copy(P(l, x, z, 0)); COELHO.rotation.y = de === ate ? -2.2 + Math.sin(s * .9) * .5 : Math.atan2(ate[0] - de[0], ate[1] - de[1]) + (anda ? 0 : (tm.a ? 0 : Math.sin(s * 1.1) * .25));
  if (anda && PZ.MODELS.clips.rabbit_walk) clip = tm.a && PZ.MODELS.clips.rabbit_run ? 'rabbit_run' : 'rabbit_walk'; else if (PZ.MODELS.clips.rabbit_eat && !tm.a && q >= 1) clip = 'rabbit_eat';
  PZ.animalClip(COELHO, clip, f * .8, true);
}

// ---------- quadro ----------
// o ciclo final: [mapa, i, j, distância, rumo, altura, itens em cena] de cada passo (o fundo vivo da página)
const VOLTA = [['horta', 25, 25, 15, 30, 32], ['floresta', 21.2, 25.2, 4.6, 36, 28, ['caixa', 'cen']], ['horta', 18.3, 9.4, 4.6, 34, 28, ['p1', 'p2', 'p3']], ['lago', 24, 28, 13, 46, 24], ['horta', 24, 22, 9, 130, 26], ['horta', 9.6, 2.3, 3.1, 4, 22, ['j0', 'j1', 'j2', 'j3']]];
const alturaCab = c => /lootlow|sit/.test(c) ? .95 : /lootmid|dig|water|making/.test(c) ? 1.3 : 1.52;
let desloca = 0;
function cenario(k, s, t) {
  const tm = TOM[k], dur = durDe(k), u = clamp(s / dur), f = t * FPS;   // sem arredondar (60 fps)
  const fundo = tm.folha === 'ciclo' ? VOLTA[tm.passo] : null, l = fundo ? fundo[0] : tm.l, m = L[l];
  frame(f); S.g.visible = false; MUNDO.uT.value = t; MUNDO.uVento.value = tm.rain ? 2.4 : 1;
  for (const [n, x] of Object.entries(L)) x.G.visible = n === l;
  for (const o of Object.values(PROPS)) o.visible = false;
  for (const e of Object.values(ELENCO)) e.h.g.visible = false;
  BOIA.visible = false; LINHA.visible = false; MATO.visible = !!tm.mato;
  itens(k, s, u);
  if (fundo) { for (const n of fundo[6] || []) PROPS[n].visible = true;
    if (tm.passo === 1) { COELHO.visible = true; COELHO.position.copy(P(l, AR.i + 1.1, AR.j + .8)); COELHO.rotation.y = -2.2 + Math.sin(s) * .4; PZ.animalClip(COELHO, 'rabbit_idle', f * .8, true); } }
  const ceu = tm.ceu || 'dia-limpo', hora = ceu === 'entardecer' && tm.h < 17.2 ? 17.6 : tm.h;
  const luz = LOOK.luz(hora, ceu); LOOK.agua(m.agua);
  viveBichos(PZ, m, f, t);
  let ator = null, cab = null, elenco = null;
  if (tm.a) {
    elenco = ELENCO[roupaDe(tm, CAPS[k])]; const h = elenco.h;
    ator = atuar({ PZ, pose, h, mao: elenco.mao, base: tm.a(l, s), s, k, dur, gancho: gancho(tm, k), t });
    h.g.updateMatrixWorld(true); cab = h.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()); HOMEM = h;
  }
  if (tm.coelho) coelho(tm, k, s, u, f);
  if (tm.boia) {
    const puxa = ator?.clip === 's_fishingpull_centre', b = P(l, tm.boia[0], tm.boia[1], -.07 + Math.sin(t * 4.2) * .012 - (puxa ? .03 + Math.sin(t * 17) * .025 : 0));
    if (puxa) { b.x += Math.sin(t * 5) * .14; b.z += Math.cos(t * 3.7) * .1; }
    BOIA.position.copy(b); BOIA.visible = true; if (m.agua) m.agua.U.uBoia.value.set(b.x, 0, b.z, 1);
    if (elenco && ator.mao === 'vara') linhaDe(elenco.mao.vara, b, t);
  } else if (m.agua) m.agua.U.uBoia.value.w = 0;
  rain(ator ? ator.p.x : X[l], ator ? ator.p.z : Z0, f, tm.rain || 0);
  // câmera
  let alvo;
  if (tm.c) {
    const atorEm = tm.a ? uu => { const b = tm.a(l, uu * dur); return { ...b, alturaCab: alturaCab(b.clip) }; } : () => null;
    const r = DIR.enquadra({ k, u, t, atorEm, ator: ator && { ...ator }, cab });
    if (desloca > 1) camP.setViewOffset(W, H, -desloca, 0, W, H); else camP.clearViewOffset();
    livre(r.olho, r.alvo, r.fov); alvo = r.alvo;
    const perto = ator && Math.hypot(ator.p.x - r.alvo.x, ator.p.z - r.alvo.z) < 2.6;
    LOOK.camera(camP, r.alvo, { foco: perto ? r.olho.distanceTo(cab) : r.olho.distanceTo(r.alvo), dof: r.dof });
  } else {   // fundo das páginas: a câmera externa dá a volta no lugar que a página está explicando
    const [, i, j, dist, az, el] = fundo || ['horta', 24, 24, 19, 26, 34], a = (az + s * 3.4) * Math.PI / 180, e = el * Math.PI / 180, d = dist * (1.04 - .06 * u);
    DIR.repoe(l); alvo = P(l, i, j, .3); camP.clearViewOffset(); livre(V(alvo.x + d * Math.cos(e) * Math.sin(a), alvo.y + d * Math.sin(e), alvo.z + d * Math.cos(e) * Math.cos(a)), alvo, 40); LOOK.camera(camP, alvo, { dof: .3 }); }
  // fogueira acesa na cozinha do mato, vapor na panela
  const cozinha = CAPS[k] === 8 && l === 'floresta', fogos = cozinha ? m.fogos.map(q => ({ x: q.x + m.O.x, y: 0, z: q.z + m.O.z })) : [];
  VIDA.atualiza({ t, alvo, olho: camP.position, L: luz, chuva: luz.chuva, fogos, vapor: cozinha && tm.n?.[0]?.[0] === 'Item_Pot' || cozinha && /ENSOPADO|INGREDIENTE|IGUAL|TEMPERO/.test(tm.n?.[0]?.[1] || '') ? P(l, 20, 22.9, .42) : null });
}
function quadro(t) {
  t = clamp(t, 0, window.__duration);
  let k = 0; while (k + 1 < T.length && t >= T[k + 1] - .02) k++;
  const s = t - T[k];
  painel(k, t); desloca = 310 * (CAPS[k] && temPainel(CAPS[k]) && !TOM[k].folha ? 1 : 0);
  const folhaOp = folhas(k, s, t);
  cenario(k, s, t); draw();
  grande(k, s, folhaOp > .5); $('ver').style.opacity = folhaOp > .5 ? 0 : .72; $('vinheta').style.opacity = folhaOp > .5 ? 1 : .55;
  $('preto').style.opacity = sm((t - (window.__duration - 1.0)) / .9);
}

// ---------- fotos aéreas (câmera externa) para o mapa ----------
function tira(nome, l, i, y, j, az, el, dist, hora = 11) {
  frame(0); S.g.visible = false; MUNDO.uT.value = 3; MUNDO.uVento.value = 1;
  for (const [n, x] of Object.entries(L)) x.G.visible = n === l;
  for (const o of Object.values(PROPS)) { o.visible = false; const b = BASE.get(o); if (b) { o.position.y = b.y; o.scale.setScalar(b.s); } }
  for (const e of Object.values(ELENCO)) e.h.g.visible = false;
  MATO.visible = false; BOIA.visible = false; LINHA.visible = false; ANEL.visible = false; VIDA.grupo.visible = false; rain(0, 0, 0, 0); DIR.repoe(l);
  if (nome === 'despensa') ['j0', 'j1', 'j2', 'j3'].forEach(n => { PROPS[n].visible = true; });
  if (nome === 'composta') ['p1', 'p2', 'p3'].forEach(n => { PROPS[n].visible = true; });
  if (nome === 'armadilha') { ['caixa', 'cen'].forEach(n => { PROPS[n].visible = true; }); COELHO.visible = true; COELHO.position.copy(P(l, AR.i + 1.1, AR.j + .8)); COELHO.rotation.y = -2.2; PZ.animalClip(COELHO, 'rabbit_idle', 0, true); }
  if (nome === 'mata') ['c1', 'c4', 'c5', 'c7'].forEach(n => { PROPS[n].visible = true; });
  if (nome === 'abate') PROPS.vacaG.visible = true;
  if (nome === 'cozinha') ['i1', 'i2', 'i3', 'carne'].forEach(n => { PROPS[n].visible = true; });
  LOOK.luz(hora, 'dia-limpo'); LOOK.agua(L[l].agua);
  const alvo = P(l, i, j, y), a = az * Math.PI / 180, e = el * Math.PI / 180;
  camP.clearViewOffset(); livre(V(alvo.x + dist * Math.cos(e) * Math.sin(a), alvo.y + dist * Math.sin(e), alvo.z + dist * Math.cos(e) * Math.cos(a)), alvo, 38); LOOK.camera(camP, alvo, { dof: .3 }); draw();
  const c = document.createElement('canvas'); c.width = 640; c.height = 360; c.getContext('2d').drawImage(cv, 0, 0, 640, 360); FOTOS[nome] = c;
  VIDA.grupo.visible = true;
}
const fotografa = () => {
  tira('horta', 'horta', 25, 0, 25, 30, 34, 17); tira('composta', 'horta', 18.3, .5, 9.4, 34, 28, 3.6); tira('lago', 'lago', 24, 0, 28, 46, 30, 14); tira('armadilha', 'floresta', 21.2, .2, 25.2, 36, 30, 3.8);
  tira('mata', 'floresta', 20.6, .1, 28.65, 30, 34, 2.4); tira('curral', 'fazenda', 9, .3, 25, 40, 28, 12); tira('abate', 'patio', -3, 1.0, 1.1, 30, 14, 5.6); tira('cozinha', 'floresta', 19.6, .2, 22.6, 40, 34, 3.6); tira('despensa', 'horta', 9.4, TOPO.balcao + .1, 2.05, 14, 24, 2.3, 13);
};

window.__seek = quadro;
// conferência de colisão (pipeline/colisoes.mjs)
const medir = medidor(THREE);
window.__colide = t => { quadro(t); let k = 0; while (k + 1 < T.length && t >= T[k + 1] - .02) k++; const tm = TOM[k];
  if (tm.folha || $('folha').style.opacity > .9) return { k, corpo: {}, camera: [] };
  return { k, ...medir({ h: tm.a ? HOMEM : null, raizes: [L[tm.l].solidos, ...Object.values(PROPS), MATO], camera: camP }) }; };
Promise.all([...(window.__TILES || []), document.fonts.ready]).then(async () => {
  await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  fotografa(); quadro(0); window.__pronto = true; window.__liberar();
});
