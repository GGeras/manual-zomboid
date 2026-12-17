// vegetacao.js — vegetação e chão do jogo (B42) com os sprites ORIGINAIS (assets/tiles, pipeline/pz/add_vegetacao.py; regra 14).
// Dados: assets/tiles/vegetacao.js (gerado do código do jogo: farming_vegetableconf_*_sprites.lua, NatureTrees, tilesets).
//   arvoreEspecie(C, i, j, esp, { tam, est, k })  -> árvore de qualquer espécie do jogo em pé no ladrilho (i, j), como a arvore() de cenarios.js
//   toco(C, i, j, esp, { k, neve })                 -> toco da árvore grande (JUMBOXL 12..16)
//   planta(C, i, j, cultura, estado, estagio)       -> canteiro do jogo (sprite da cultura no estado/estágio, como getSpriteName)
//   previaVegetacao(nome)                           -> prévia do item vegetacao.<nome> do catálogo (catalogo-prev.js)
//   { d3: true } em arvoreEspecie/toco/planta, e cruzadas(C, i, j, nomes): o mesmo desenho do jogo em placas cruzadas (3D, Sandbox)
//   { d3: true } no bordo e no azevinho XL/XXL: árvore em caixas (arvores3d.json + arvores3d/<espécie>.json, pipeline/pz/arvores3d.py); sem o modelo = placas cruzadas
// Estágios das árvores (NatureTrees.init): muda = 0/1, normal = 2/3 (tileset e_<esp>_1), JUMBO = 0/1, XL/XXL = 0 (ou 6).
// Copa por estação (só as que perdem folha): primavera, verão, fim do verão, outono = ErosionSeason 1..4. Neve = sprite de neve (ErosionIceQueen).
import { THREE, setCam, S, scene } from './engine.js';
import * as CEN from './cenarios.js';
import { cena, hasTile } from './tiles.js';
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
function previa3d(id) {   // grupos com peças em 3D: as 3D giram, o resto do grupo como antes
  const G = VEG.grupos[id], C = base(G.chao), lista = G.sprites.filter(([n]) => hasTile(n)), pags = [], giram = [], NC = 4, NL = 5, POR = NC * NL;
  lista.forEach(([n], k) => { const q = k % POR, p = chao((q % NC - (NC - 1) / 2) * 150, (Math.floor(q / NC) - (NL - 1) / 2) * 200 + 60);
    let m = veg3d(C, p.i, p.j, n); if (m) giram.push(m); else m = VEG3D.has(id) && !BLOCO(id, k) ? cruzadas(C, p.i, p.j, [n]) : C.placa(n, p.i, p.j, { fz: .5 });
    (pags[Math.floor(k / POR)] ||= []).push(m); });
  const FR = 60 * pags.length;
  return { FR, render: f => { esconde(); const q = Math.min(pags.length - 1, Math.floor(f / 60)); pags.forEach((l, k) => l.forEach(m => { m.visible = k === q; }));
    giram.forEach(m => { m.rotation.y = (f % 60) / 60 * Math.PI * 2; }); CEN.tileLuz('#ffffff'); C.show(); camera(0, -40, 700); } };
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
// Tronco = 1ª caixa (seleção e colisão só nele, num ladrilho: userData.copa nas outras, que a Sandbox não clica).
export const CAIXAS = new Set(['redmaple', 'americanholly']);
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

// plantio: uma cultura por item. Os estágios lado a lado na horta (terra), em duas fileiras (1º estágio no fundo à esquerda,
// último na frente à direita); o estado (saudável, doente, morrendo, morta, pisoteada) troca a cada 0,8 s, como getSpriteName escolhe.
function previaPlantio(cultura) {
  const P = VEG.plantio[cultura]; if (!P) return null;
  const C = base('grama'), n = P.estados.saudavel.length, m = Math.ceil(n / 2), POS = [];
  for (let k = 0; k < n; k++) { const a = k % m - Math.floor((m - 1) / 2), b = Math.floor(k / m) * 4; POS.push([a + b, b - a]); }   // (a, b) -> ladrilho: 128 px na tela por coluna, 270 px por fileira
  const I = POS.map(p => p[0]), J = POS.map(p => p[1]);
  C.chao(PISOS.terra, Math.min(...I) - 1, Math.min(...J) - 1, Math.max(...I) + 1, Math.max(...J) + 1, { y: .018, seed: 4 });   // a horta em terra (como os canteiros do EP28)
  const camadas = EST.map(e => P.estados[e].map((spr, k) => cruzadas(C, POS[k][0], POS[k][1], [spr])));
  const FR = 24 * EST.length;
  return { FR, render: f => { esconde(); const q = Math.min(EST.length - 1, Math.floor(f / 24));
    camadas.forEach((l, k) => l.forEach(mm => { mm.visible = k === q; })); gira(camadas[q], f, FR);
    CEN.tileLuz('#ffffff'); C.show(); camera(64 * ((m - 1) % 2), 135 - 60, 640 + 128 * Math.max(0, m - 4)); } };
}

// árvore: uma espécie por item. Fundo: XXL; meio: XL (esq.) e JUMBO (dir.); frente: normal, muda e os tocos. Ciclo das estações (o jogo troca a copa)
function previaArvore(esp) {
  const A = VEG.arvores[esp]; if (!A) return null;
  const C = base('grama', 22), FASES = A.sempreVerde ? ['verao', 'neve'] : [...ESTACOES, 'inverno', 'neve'];
  const POS = [['xxl', 0, -330], ['xl', -260, -80], ['jumbo', 260, -40], ['normal', -110, 170], ['muda', 110, 200]];
  const camadas = FASES.map(est => POS.flatMap(([tam, X, Y]) => { const p = chao(X, Y); return arvoreEspecie(C, p.i, p.j, esp, { tam, est, d3: true }); }));
  const TOC = [[-250, 250, 0], [-20, 300, 1], [220, 260, 2]].map(([X, Y, k]) => { const p = chao(X, Y); return [toco(C, p.i, p.j, esp, { k, d3: true }), toco(C, p.i, p.j, esp, { k, neve: true, d3: true })]; });
  const FR = 120, por = FR / FASES.length;
  return { FR, render: f => { esconde(); const q = Math.min(FASES.length - 1, Math.floor(f / por));
    camadas.forEach((l, k) => l.forEach(m => { m.visible = k === q; })); gira([...camadas[q], ...TOC.flat()], f, FR);
    TOC.forEach(([a, b]) => { const neve = FASES[q] === 'neve'; if (a) a.visible = !neve || !b; if (b) b.visible = neve; });
    CEN.tileLuz('#ffffff'); C.show(); camera(0, -380, 1180); } };
}

// grupos (arbustos, jardinagem, secagem, detritos, lixo, sujeira, sangue): páginas do tileset, 1 s cada (4 x 5 sprites).
// Desenho preso na parede (WallOverlay) vai sobre um canto de parede do jogo (walls_exterior_house_01_34), 3 x 4 por página (a parede é alta).
function previaGrupo(id) {
  const G = VEG.grupos[id]; if (!G) return null;
  const C = base(G.chao), lista = G.sprites.filter(([n]) => hasTile(n)), pags = [], d3 = VEG3D.has(id);
  const par = lista.some(([, t]) => t === 'parede'), NC = par ? 3 : 4, NL = par ? 4 : 5, DX = par ? 220 : 150, DY = par ? 290 : 200, POR = NC * NL;
  lista.forEach(([n, tipo], k) => { const q = k % POR, X = (q % NC - (NC - 1) / 2) * DX, Y = (Math.floor(q / NC) - (NL - 1) / 2) * DY + (par ? 120 : 60), p = chao(X, Y), ms = [];
    if (tipo === 'parede') ms.push(C.placa('walls_exterior_house_01_34', p.i, p.j, { fz: .5 }));
    ms.push(d3 && tipo !== 'parede' ? cruzadas(C, p.i, p.j, [n]) : C.placa(n, p.i, p.j, { fz: tipo === 'parede' ? .53 : .5 })); (pags[Math.floor(k / POR)] ||= []).push(...ms); });
  const FR = 30 * Math.max(1, pags.length);
  return { FR, render: f => { esconde(); const q = Math.min(pags.length - 1, Math.floor(f / 30)); pags.forEach((l, k) => l.forEach(m => { m.visible = k === q; })); if (d3) gira(pags[q], f % 30, 30);
    CEN.tileLuz('#ffffff'); C.show(); camera(0, -40, par ? 760 : 700); } };
}

export function previaVegetacao(nome) {
  if (nome.startsWith('plantio_') && VEG.plantio[nome.slice(8)]) return previaPlantio(nome.slice(8));
  if (nome.startsWith('arvore_')) return previaArvore(nome.slice(7));
  return G3D.has(nome) ? previa3d(nome) : previaGrupo(nome);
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
  return d3 && VEG3D.has(g) ? cruzadas(C, i, j, [n]) : C.placa(n, i, j, { fz: .3 });
}
