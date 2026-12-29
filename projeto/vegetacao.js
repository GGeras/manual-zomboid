// vegetacao.js — vegetação e chão do jogo (B42) com os sprites ORIGINAIS (assets/tiles, pipeline/pz/add_vegetacao.py; regra 14).
// Dados: assets/tiles/vegetacao.js (gerado do código do jogo: farming_vegetableconf_*_sprites.lua, NatureTrees, tilesets).
//   arvoreEspecie(C, i, j, esp, { tam, est, k })  -> árvore de qualquer espécie do jogo em pé no ladrilho (i, j), como a arvore() de cenarios.js
//   toco(C, i, j, esp, { k, neve })                 -> toco da árvore grande (JUMBOXL 12..16)
//   planta(C, i, j, cultura, estado, estagio)       -> canteiro do jogo (sprite da cultura no estado/estágio, como getSpriteName)
//   previaVegetacao(nome)                           -> prévia do item vegetacao.<nome> do catálogo (catalogo-prev.js): arvore_<esp>_<tam>, toco_<esp>_<k>,
//                                                      plantio_<cultura>_<estágio> ou o desenho do tileset (idDesenho(sprite)), 1 elemento por item (17/12)
//   { d3: true } em arvoreEspecie/toco/planta, e cruzadas(C, i, j, nomes): o mesmo desenho do jogo em placas cruzadas (3D, Sandbox)
//   { d3: true } nas árvores XL/XXL (CAIXAS): árvore em caixas (arvores3d.json + arvores3d/<espécie>.json, pipeline/pz/arvores3d.py); sem o modelo = placas cruzadas
// Estágios das árvores (NatureTrees.init): muda = 0/1, normal = 2/3 (tileset e_<esp>_1), JUMBO = 0/1, XL/XXL = 0 (ou 6).
// Copa por estação (só as que perdem folha): primavera, verão, fim do verão, outono = ErosionSeason 1..4. Neve = sprite de neve (ErosionIceQueen).
import { THREE, setCam, S, scene } from './engine.js';
import * as CEN from './cenarios.js';
import { cena, hasTile } from './tiles.js';
import META from './assets/tiles/meta.js';
import VEG from './assets/tiles/vegetacao.js';
import * as PZ from './pz.js';
import FENO_MALHA from './assets/pz/feno.js';
await PZ.addModelos(FENO_MALHA);

// 16/12 (Jose: feno, arbustos grandes e tocos em 3D). Fardo = malha do jogo (regra 14) no lugar e na altura de cada desenho:
// sprite vegetation_farm_01_<n> -> [eixo do comprimento, fardos empilhados, altura da base]. Arbustos e tocos = moveis3d.py (família veg3d)
const FENO = { 8: ['z', 1, 0], 9: ['z', 1, .84], 10: ['z', 2, 0], 11: ['z', 2, .83], 16: ['x', 1, 0], 17: ['x', 1, .42], 18: ['x', 2, 0], 19: ['x', 2, .85] };
const G3D = new Set(['f_bushes_2', 'vegetation_ornamental_01', 'vegetation_farm_01', 'tocos']);
export function veg3d(C, i, j, n) {   // peça em 3D do desenho n; null = o desenho não tem (fica em placa)
  const f = n.startsWith('vegetation_farm_01_') && FENO[n.slice(19)];
  if (!f) return C.peca3d(n, i, j);
  const [eixo, q, y] = f, g = new THREE.Group();
  for (let k = 0; k < q; k++) { const b = PZ.itemModel('haybale_ground', 'haybale_ground', 1.12); b.position.y = y + k * .377; if (eixo === 'z') b.rotation.y = Math.PI / 2; g.add(b); }
  g.position.set(i, 0, j); C.G.add(g); return g;
}
export { VEG };

export const ESTACOES = ['primavera', 'verao', 'fimVerao', 'outono'];
const TAM = { muda: ['', 0], normal: ['', 2], jumbo: ['JUMBO', 0], xl: ['JUMBOXL', 0], xxl: ['JUMBOXXL', 0] };

// 3D (revisão 14/12, Bruno: "faça o mesmo para toda a vegetação", depois da árvore 3D aprovada): cada desenho do jogo em placas cruzadas
// (C.cruzada; a 1ª camada em 2 placas a 0° e 90°, as de cima em 3 giradas 15°, nunca no plano da de baixo), num grupo com a origem no pé
export function cruzadas(C, i, j, nomes, o = {}) {
  const g = new THREE.Group();
  nomes.forEach((n, q) => g.add(C.cruzada(n, 0, 0, { ...o, n: q ? 3 : (o.n || 2), ry: (o.ry || 0) + (q ? Math.PI / 12 : 0) })));
  g.position.set(i, 0, j); C.G.add(g); return g;
}
// grupos de vegetação em pé que viram 3D (o resto é chão, parede, varal, lixo: segue o desenho chapado do jogo)
export const VEG3D = new Set(['f_bushes_1', 'f_bushes_2', 'f_flowerbed_1', 'jardinagem', 'plantio_outros', 'vegetation_foliage_01', 'vegetation_ornamental_01', 'd_plants_1', 'tocos']);

// árvore em "molde de caixas" (15/12, Bruno): só as espécies de CAIXAS, tamanho XL/XXL (o desenho grande mede e pinta as caixas).
// 18/12 (frente 9): as 11 espécies do jogo. Sem caixa para o desenho (galho sem folha, neve nos galhos de quem perde folha) = placas cruzadas.
// Tronco = 1ª caixa (seleção e colisão só nele, num ladrilho: userData.copa nas outras, que a Sandbox não clica).
export const CAIXAS = new Set(['redmaple', 'americanholly', 'canadianhemlock', 'virginiapine', 'riverbirch', 'cockspurhawthorn', 'dogwood',
  'carolinasilverbell', 'yellowwood', 'easternredbud', 'americanlinden']);
// índice leve (arvores3d.json: sprite -> {m, base, p}) + um pacote por espécie (arvores3d/<p>.json), baixado só quando a cena usa
const A3D = new Map();
function lerJSON(rel) {
  if (A3D.has(rel)) return A3D.get(rel);
  let r = null;
  try { const x = new XMLHttpRequest(); x.open('GET', new URL(rel, import.meta.url).href, false); x.send(); r = x.status === 200 ? JSON.parse(x.responseText) : null; } catch (e) { r = null; }
  A3D.set(rel, r); return r;
}
const TEX3D = new Map();
export function caixas3d(C, i, j, spr) {
  const d = lerJSON('./assets/tiles/arvores3d.json'), it = d && d.itens[spr], pac = it && lerJSON(`./assets/tiles/arvores3d/${it.p}.json`), m = pac && pac.modelos[it.m];
  if (!m) return null;
  let mat = TEX3D.get(it.m);
  if (!mat) { const t = new THREE.TextureLoader().load(m.tex); t.colorSpace = THREE.SRGBColorSpace; mat = new THREE.MeshBasicMaterial({ map: t, alphaTest: .5, side: THREE.DoubleSide }); TEX3D.set(it.m, mat); }
  const g = new THREE.Group();
  m.caixas.forEach(([w, h, p, x, y, z, faces], q) => {
    const geo = new THREE.BoxGeometry(w, h, p).translate(x, y, z), uv = geo.attributes.uv;
    faces.forEach(([u0, v0, u1, v1], f) => { for (let k = f * 4; k < f * 4 + 4; k++) uv.setXY(k, u0 + uv.getX(k) * (u1 - u0), v0 + uv.getY(k) * (v1 - v0)); });
    const me = new THREE.Mesh(geo, mat); me.castShadow = true; me.userData.tile = spr; if (q) me.userData.copa = true; g.add(me);
  });
  g.rotation.y = it.base * Math.PI / 2; g.position.set(i, 0, j); C.G.add(g); return g;
}

// nomes dos sprites da árvore (base e camada de cima), na ordem de desenho
export function spritesArvore(esp, o = {}) {
  const A = VEG.arvores[esp]; if (!A) throw new Error('vegetacao: espécie desconhecida: ' + esp);
  const [ts, s0] = TAM[o.tam || 'normal'], k = o.k || 0, est = o.est || 'verao', p = 'e_' + esp + ts + '_1_';
  const big = ts === 'JUMBOXL' || ts === 'JUMBOXXL', jb = ts === 'JUMBO';
  const base = big ? 6 * k : jb ? k : s0 + k;
  if (est === 'neve') return [p + (big ? 6 * k + 1 : jb ? 2 + k : 4 + s0 + k)];
  if (A.sempreVerde || est === 'inverno') return [p + base];
  const e = ESTACOES.indexOf(est); if (e < 0) throw new Error('vegetacao: estação desconhecida: ' + est);
  return [p + base, p + (big ? 6 * k + 2 + e : jb ? 4 + 2 * e + k : 8 + 4 * e + s0 + k)];
}
export function arvoreEspecie(C, i, j, esp, o = {}) {
  const ns = spritesArvore(esp, o).filter(hasTile);
  if (o.d3) { const cx = CAIXAS.has(esp) && ns.length && caixas3d(C, i, j, ns[ns.length - 1]); return [cx || cruzadas(C, i, j, ns)]; }   // a copa (último desenho) dá o modelo
  return ns.map((n, q) => C.placa(n, i, j, { fz: .5 + q * .03 }));
}
export function toco(C, i, j, esp, o = {}) {
  const n = 'e_' + esp + 'JUMBOXL_1_' + (o.neve ? [13, 16][o.k || 0] : [12, 15, 14][o.k || 0]);
  return hasTile(n) ? (o.d3 ? cruzadas(C, i, j, [n]) : C.placa(n, i, j, { fz: .5 })) : null;
}
const EST = ['saudavel', 'doente', 'morrendo', 'morto', 'pisoteado'];
export function planta(C, i, j, cultura, estado = 'saudavel', estagio = 0, o = {}) {
  if (o.d3) return cruzadas(C, i, j, [VEG.plantio[cultura].estados[estado][estagio]]);
  return C.placa(VEG.plantio[cultura].estados[estado][estagio], i, j, { fz: .66 });   // fz da horta (EP28): o sulco não afunda no chão
}

// ---------- prévias do catálogo ----------
// Posição na TELA (px do sprite, x para a direita, y para baixo) -> ladrilho no chão. Um passo (1, 0) no chão = 64 px para a direita e 33,7 para baixo.
const LX = 500, LZ = 500, YS = 33.7, K = Math.SQRT2 / 128;
const chao = (X, Y) => ({ i: (X / 64 + Y / YS) / 2, j: (Y / YS - X / 64) / 2 });
// câmera dos vídeos (ortográfica, fixa) centrada no ponto da tela (X, Y), mostrando L px de largura
const camera = (X, Y, L) => { const p = chao(X, Y); setCam(LX + p.i, LZ + p.j, L * K / (.86 * 1080 / 1920), 0, { still: true }); };
const PISOS = { grama: CEN.PISO.grama, terra: ['blends_natural_01_96', 'blends_natural_01_101', 'blends_natural_01_102', 'blends_natural_01_103'],
  calcada: CEN.PISO.calcada, asfalto: CEN.PISO.asfalto };
const base = (piso, r = 14) => { const C = cena(LX, LZ); C.chao(PISOS[piso] || PISOS.grama, -r, -r, r, r, { seed: 7 }); return C; };
// sem o personagem e sem a névoa do motor (a vista larga escurecia o alto e o pé da tela; mesmo recurso do mapa do EP11)
// prévia 3D: as peças giram no lugar (uma volta na prévia), para ver que são 3D
const gira = (gs, f, FR) => gs.forEach(g => { if (g) g.rotation.y = f / FR * Math.PI * 2; });
const esconde = () => { S.g.visible = false; scene.fog.near = 3000; scene.fog.far = 4000; };

// 17/12 (Bruno: "cada elemento deve ser 1 item"): um item por tamanho de árvore, por toco, por estágio do plantio e por desenho do tileset.
// Caixa dos desenhos em px da tela com o pé do sprite (âncora do jogo: w/2, h-32) em (0, 0); a câmera enquadra essa caixa.
const caixa = ns => ns.filter(n => META[n]).reduce((b, n) => { const [x0, y0, x1, y1, w, h] = META[n], ax = w / 2, ay = h - 32;
  return [Math.min(b[0], x0 - ax), Math.min(b[1], y0 - ay), Math.max(b[2], x1 - ax), Math.max(b[3], y1 - ay)]; }, [-32, -16, 32, 16]);
const enquadra = b => camera((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.max(160, (b[2] - b[0]) * 1.35, (b[3] - b[1]) * 1.35 * 1080 / 1920));
export const TAMANHOS = Object.keys(TAM);
// id do item de um desenho do tileset: o nome do sprite sem símbolo (trash&junk_01_0 -> trash_junk_01_0)
export const idDesenho = n => n.replace(/\W/g, '_');
let SPR = null;
export function desenhoDoItem(nome) {   // nome do item -> [grupo, sprite]
  if (!SPR) { SPR = new Map(); for (const [g, G] of Object.entries(VEG.grupos)) for (const [n] of G.sprites) SPR.set(idDesenho(n), [g, n]); }
  return SPR.get(nome) || null;
}

// plantio: um item por cultura e estágio; o estado (saudável, doente, morrendo, morta, pisoteada) troca a cada 0,8 s, como getSpriteName escolhe
function previaPlantio(cultura, k) {
  const P = VEG.plantio[cultura]; if (!P || !P.estados.saudavel[k]) return null;
  const C = base('grama', 6); C.chao(PISOS.terra, -1, -1, 1, 1, { y: .018, seed: 4 });   // a cova em terra (como os canteiros do EP28)
  const ns = EST.map(e => (P.estados[e] || [])[k]), ms = ns.map(n => n && hasTile(n) ? cruzadas(C, 0, 0, [n]) : null), b = caixa(ns.filter(Boolean)), FR = 24 * EST.length;
  return { FR, render: f => { esconde(); const q = Math.min(EST.length - 1, Math.floor(f / 24));
    ms.forEach((m, j) => { if (m) m.visible = j === q; }); gira([ms[q]], f, FR); CEN.tileLuz('#ffffff'); C.show(); enquadra(b); } };
}

// árvore: um item por espécie e tamanho (muda, normal, JUMBO, XL, XXL), girando; ciclo das estações (o jogo troca a copa)
function previaArvore(esp, tam) {
  const A = VEG.arvores[esp]; if (!A || !TAM[tam]) return null;
  const C = base('grama', 26), FASES = A.sempreVerde ? ['verao', 'neve'] : [...ESTACOES, 'inverno', 'neve'];
  const camadas = FASES.map(est => arvoreEspecie(C, 0, 0, esp, { tam, est, d3: true })), b = caixa(FASES.flatMap(est => spritesArvore(esp, { tam, est })));
  const FR = 120, por = FR / FASES.length;
  return { FR, render: f => { esconde(); const q = Math.min(FASES.length - 1, Math.floor(f / por));
    camadas.forEach((l, k) => l.forEach(m => { m.visible = k === q; })); gira(camadas[q], f, FR); CEN.tileLuz('#ffffff'); C.show(); enquadra(b); } };
}
// toco da árvore grande da espécie (JUMBOXL 12, 15, 14): um item por desenho; metade da volta com neve, quando o jogo tem
function previaToco(esp, k) {
  const C = base('grama', 6), a = toco(C, 0, 0, esp, { k, d3: true }), n = toco(C, 0, 0, esp, { k, neve: true, d3: true }); if (!a) return null;
  const b = caixa(['e_' + esp + 'JUMBOXL_1_' + [12, 15, 14][k]]), FR = 60;
  return { FR, render: f => { esconde(); const neve = !!n && f >= FR / 2; a.visible = !neve; if (n) n.visible = neve; gira([a, n], f, FR); CEN.tileLuz('#ffffff'); C.show(); enquadra(b); } };
}

// desenho do tileset (arbustos, jardinagem, secagem, detritos, lixo, sujeira, sangue): um item por desenho. Em pé gira (placas cruzadas ou peça 3D);
// preso na parede (WallOverlay) vai sobre um canto de parede do jogo (walls_exterior_house_01_34); no chão fica parado
function previaDesenho(g, n) {
  const G = VEG.grupos[g], k = G.sprites.findIndex(([s]) => s === n), tipo = G.sprites[k][1], C = base(G.chao, 6), ns = [n];
  if (tipo === 'parede') { C.placa('walls_exterior_house_01_34', 0, 0, { fz: .5 }); ns.push('walls_exterior_house_01_34'); }
  const m3 = tipo !== 'parede' && G3D.has(g) && veg3d(C, 0, 0, n), roda = !!m3 || (tipo !== 'parede' && VEG3D.has(g) && !BLOCO(g, k));
  const m = m3 || (roda ? cruzadas(C, 0, 0, [n]) : C.placa(n, 0, 0, { fz: tipo === 'parede' ? .53 : .5 })), b = caixa(ns), FR = roda ? 60 : 1;
  return { FR, render: f => { esconde(); if (roda) m.rotation.y = f / FR * Math.PI * 2; CEN.tileLuz('#ffffff'); C.show(); enquadra(b); } };
}

export function previaVegetacao(nome) {
  let m;
  if ((m = /^arvore_(\w+)_(muda|normal|jumbo|xl|xxl)$/.exec(nome))) return previaArvore(m[1], m[2]);
  if ((m = /^toco_(\w+)_(\d)$/.exec(nome))) return previaToco(m[1], +m[2] - 1);
  if ((m = /^plantio_(\w+)_(\d+)$/.exec(nome)) && VEG.plantio[m[1]]) return previaPlantio(m[1], +m[2] - 1);
  const d = desenhoDoItem(nome); return d ? previaDesenho(...d) : null;
}

// grupos que entram numa cena (Sandbox, 15/12): em pé (placas cruzadas) ou deitados no chão (folhas, rachadura, sujeira)
const DEITADO = /^(d_floorleaves_1|d_streetcracks_1|overlay_grime_floor_01|blood_floor)$/;
// feno, cerca viva e canteiro de flores enchem o ladrilho: caixa com o desenho projetado, como os móveis
const BLOCO = (g, k) => (g === 'vegetation_farm_01' && k > 5 && k < 16) || g === 'f_flowerbed_1' || (g === 'vegetation_ornamental_01' && (k < 8 || (k > 9 && k < 22) || (k > 25 && k < 37) || (k > 40 && k < 44)));
export function doGrupo(C, i, j, g, n, d3 = false) {   // n = nome do sprite
  const k = VEG.grupos[g].sprites.findIndex(([s]) => s === n);
  if (DEITADO.test(g)) { C.chao([n], 0, 0, 0, 0, { y: .02, decalque: 2 }); const m = C.G.children[C.G.children.length - 1]; m.position.set(i, 0, j); return m; }
  const m3 = G3D.has(g) && veg3d(C, i, j, n);
  if (m3) return m3;
  if (BLOCO(g, k)) return C.obj(n, i, j, { w: 1, d: 1 });
  if (VEG.grupos[g].sprites[k]?.[1] === 'parede') return C.placa(n, i, j, { fz: .53 });   // marca de parede (WallOverlay, 18/12): encostada na parede do ladrilho, como na prévia
  return d3 && VEG3D.has(g) ? cruzadas(C, i, j, [n]) : C.placa(n, i, j, { fz: /^plantio/.test(g) ? .66 : .3 });   // canteiro: com .3 o piso cortava o sulco numa linha reta
}
