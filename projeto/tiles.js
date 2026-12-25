// tiles.js — cenário com os SPRITES ORIGINAIS do jogo (Tiles2x.pack / Tiles2x.floor.pack, extraídos com pipeline/pz/unpack.py;
// assets/tiles/meta.js gerado com pipeline/pz/tiles_meta.py).
// Como funciona: a câmera do engine olha de (1, .82, 1) = 30° de elevação = a mesma projeção 2:1 do Project Zomboid.
// Cada sprite é "pintado" numa forma 3D simples (caixa, parede, chão) com UV = projeção de cada vértice na tela.
// Na tela o sprite aparece igual ao jogo, e a forma 3D dá a profundidade certa (quem está atrás do sofá some atrás dele).
// Uso:  const C = cena(x0, z0);  C.chao(nome|lista, i0, j0, i1, j1);  C.parede('N'|'W', nome, i, j);  C.obj(nome, i, j, {w, d});  C.placa(nome, i, j)
//       (i, j) = ladrilho; o centro do ladrilho fica em (x0 + i, z0 + j). Na cena: C.show(). Tom dos sprites: tileLuz('#fff').
import { THREE, prop, OLHO_Y } from './engine.js';
import META from './assets/tiles/meta.js';
const K = Math.SQRT2 / 128;                                 // unidades de mundo por pixel do sprite (no plano da câmera)
const D = new THREE.Vector3(1, OLHO_Y, 1).normalize();      // = DIR do engine.js (30,0° do jogo, 21/12)
const RT = new THREE.Vector3(1, 0, -1).normalize();         // direita da tela
const UP = new THREE.Vector3(0, 1, 0).addScaledVector(D, -D.y).normalize();   // cima da tela
export const PX_Y = K / UP.y;                                // altura de mundo de 1 px vertical do sprite
export const WALL_H = 192 * K / UP.y;                       // altura de uma parede do jogo (≈2,45)
const MATS = [], PEND = []; window.__TILES = PEND;
// MODO 1ª PESSOA (10/12): a câmera anda no chão, perto das peças. Ligar ANTES de montar a cena: modoFP(true).
//  - parede vira caixa fina (FP_ESP) com o mesmo sprite projetado: de perto tem espessura e o vão da porta do desenho continua vazado;
//  - placa (árvore, poste, mato) fica em pé no chão e gira só no eixo vertical para a câmera (fpCamera(cam) a cada quadro), na altura real do desenho;
//  - o desenho inteiro atrás da caixa do móvel (feito para a câmera do jogo) sai;
//  - textura com mipmap (sem cintilar no chão ao longe) e pixel nítido de perto, como o jogo.
let FP = false; const GIRAM = [], FP_ESP = .06;
export function modoFP(on = true) { FP = !!on; }
export const ehFP = () => FP;
export function fpCamera(c) { const w = new THREE.Vector3(); GIRAM.forEach(m => { m.parent.getWorldPosition(w); w.add(m.userData.base);
  m.rotation.set(0, Math.atan2(c.position.x - w.x, c.position.z - w.z), 0); }); }
// borda sem branco (Bruno 19/12: "pixel branco no contorno da textura", "entre as cercas"): o PNG do jogo guarda branco (255,255,255) no pixel
// transparente em volta do desenho; o filtro linear puxava esse branco para a borda. A textura sobe pré-multiplicada (o transparente vira 0) e o
// shader divide pela alfa do desenho depois de ler: a borda fica com a cor do próprio desenho. alfaLimpo(m) encadeia no onBeforeCompile que houver
export const alfaSh = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n#ifdef USE_MAP\n  diffuseColor.rgb /= max( sampledDiffuseColor.a, 0.0001 );\n#endif'); };
export const alfaLimpo = m => { if (m.userData.alfa) return m; m.userData.alfa = 1; const ant = m.onBeforeCompile, k0 = m.customProgramCacheKey;
  m.onBeforeCompile = (sh, r) => { if (ant) ant.call(m, sh, r); alfaSh(sh); }; m.customProgramCacheKey = () => (k0 ? k0.call(m) : '') + '|alfa'; return m; };
const filtro = t => { t.colorSpace = THREE.SRGBColorSpace; t.premultiplyAlpha = true;
  if (FP) { t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.NearestFilter; t.anisotropy = 8; }
  else { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; } return t; };
const TEX = {}, MAT = {}; window.__TILE_NAMES = () => Object.keys(TEX);   // lista dos sprites usados (pipeline/pz/tiles_usados.mjs)
export const hasTile = n => !!META[n];
// solida (25/11): sprites com trecho semitransparente no desenho (o pé do abajur do jogo some aos poucos) ficam com alfa 0/255 — senão o alphaTest
// apagava o meio da haste e o abajur parecia "quebrado/transparente" embaixo (EP23/EP24/EP25)
// sombra desenhada no PNG do jogo (pixels escuros e semitransparentes embaixo do móvel): sem filtro vira mancha preta dura (recorte de PNG). EP.semSombraPng = true tira.
// Kit do jogo (window.__JOGO, Bruno 21/12): a sombra pintada do jogo NUNCA sai (é a única sombra de móvel/árvore que o jogo tem)
const semSombra = () => !!(window.EP && window.EP.semSombraPng) && !window.__JOGO;
const limpaSombra = d => { if (!semSombra()) return; for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 225 && d[i] + d[i + 1] + d[i + 2] < 150) d[i + 3] = 0; };
function texSolida(name) { const k = name + '#solida'; if (TEX[k]) return TEX[k]; const t = filtro(new THREE.Texture());
  PEND.push(new Promise(res => { const im = new Image(); im.onload = () => { const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const g = cv.getContext('2d'); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, cv.width, cv.height); limpaSombra(d.data); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 8 ? 255 : 0; g.putImageData(d, 0, 0); t.image = cv; t.needsUpdate = true; res(); };
    im.onerror = () => { console.warn('tile ausente: ' + name); res(); }; im.src = './assets/tiles/' + name + '.png'; }));
  return TEX[k] = t; }
function tex(name) { if (TEX[name]) return TEX[name]; if (!META[name]) throw new Error('tiles: sprite ausente: ' + name);
  const t = filtro(new THREE.Texture());
  PEND.push(new Promise(res => { const im = new Image(); im.onload = () => { if (semSombra()) { const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const g = cv.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, cv.width, cv.height); limpaSombra(d.data); g.putImageData(d, 0, 0); t.image = cv; } else t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => { console.warn('tile ausente: ' + name); res(); }; im.src = './assets/tiles/' + name + '.png'; }));
  return TEX[name] = t; }
function mat(name, o = {}) { const k = name + '|' + (o.op || '') + '|' + (o.tint || '') + '|' + (o.solida ? 's' : ''); if (MAT[k]) return MAT[k];
  const m = alfaLimpo(new THREE.MeshBasicMaterial({ map: o.solida ? texSolida(name) : tex(name), alphaTest: o.op ? .02 : .45, side: THREE.DoubleSide, transparent: !!o.op, opacity: o.op || 1, depthWrite: !o.op }));
  m.userData.tint = new THREE.Color(o.tint || '#ffffff'); m.color.copy(m.userData.tint); MATS.push(m); return MAT[k] = m; }
// REGRA 4.7 (23/11): o personagem em contato com um móvel (sentado na poltrona, mão na bancada) fica SEMPRE por cima do desenho dele,
// nunca "cortado" pela caixa do sprite. Cada móvel tem material próprio; m.sobrepor(true) desenha o móvel antes do personagem e sem
// gravar profundidade (o personagem usa renderOrder 2). Fora do contato: sobrepor(false) = profundidade normal (quem passa atrás some atrás).
function matProprio(name, o) { const b = mat(name, o), m = b.clone(); m.userData.tint = b.userData.tint; MATS.push(m); return m; }
// transparent = on: o móvel sobreposto entra na fila dos translúcidos (depois dos fachos de luz do chão e antes do personagem); senão o facho aditivo era desenhado POR CIMA dele e o móvel parecia transparente (poltrona do EP24)
function sobreposto(obj) { obj.sobrepor = on => { obj.traverse(c => { if (c.isMesh) { c.material.depthWrite = !on; c.material.transparent = !!on || !!c.material.userData.op0; c.renderOrder = on ? 1 : 0; } }); return obj; }; }
// tom geral dos sprites (eles já vêm iluminados pelo jogo): dia '#fff'; neve '#e8eef8'; noite '#6a7290'...
export function tileLuz(c = '#ffffff') { const col = new THREE.Color(c); MATS.forEach(m => m.color.copy(col).multiply(m.userData.tint)); }
// UV de cada vértice = onde ele cai no sprite. Âncora = centro do losango do piso (pixel w/2, h-32).
function project(geo, name) { if (!META[name]) throw new Error('tiles: sprite ausente: ' + name); const [, , , , w, h] = META[name]; const p = geo.attributes.position, uv = new Float32Array(p.count * 2), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const px = w / 2 + v.dot(RT) / K, py = h - 32 - v.dot(UP) / K; uv[i * 2] = px / w; uv[i * 2 + 1] = 1 - py / h; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo; }
// desenho INTEIRO (10/12, Jose: quina cortada): a caixa do móvel não cobre as quinas do sprite. Atrás dela vai o sprite completo,
// em pé na base do ladrilho e, abaixo do centro, deitado no chão (nunca afunda no piso nem passa na frente de quem está na frente).
function inteiro(name) { if (!META[name]) throw new Error('tiles: sprite ausente: ' + name); const [, , , , w, h] = META[name];
  const H = new THREE.Vector3(1, 0, 1).normalize(), a = w / 2 * K, linhas = [(h - 32) * K, 0, -32 * K], pos = [], idx = [];
  linhas.forEach(v => [-a, a].forEach(x => { const p = RT.clone().multiplyScalar(x); if (v >= 0) p.y = v / UP.y; else p.addScaledVector(H, -v / D.y); p.addScaledVector(D, .1); pos.push(p.x, p.y, p.z); }));
  for (let k = 0; k < linhas.length - 1; k++) { const q = k * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return project(g, name); }
// MÓVEL 3D (11/12, Jose): caixas no formato da peça com a textura de cada face tirada do desenho do jogo que a vê de frente (sem esticar).
// Gerado por pipeline/pz/moveis3d.py (assets/tiles/moveis3d.json). Lido uma vez, na 1ª peça com { m3d: true }.
let M3D;
function m3dDados() { if (M3D !== undefined) return M3D; try { const x = new XMLHttpRequest(); x.open('GET', './assets/tiles/moveis3d.json', false); x.send(); M3D = x.status === 200 ? JSON.parse(x.responseText) : null; } catch (e) { M3D = null; } return M3D; }
// malha lisa (23/12, pipeline/pz/malhas3d.py → assets/tiles/malhas3d.json): cone, correio, bueiro, hidrante, poste e arbustos sem degrau. Episódio até o 62 segue com as caixas
let MALHAS;
function malhaLisa(m) { if (MALHAS === undefined) { MALHAS = null; const ep = +((/ep(\d+)\.html/.exec(typeof location === 'undefined' ? '' : location.pathname) || [])[1] || 99);
  if (ep >= 63) try { const x = new XMLHttpRequest(); x.open('GET', './assets/tiles/malhas3d.json', false); x.send(); if (x.status === 200) MALHAS = JSON.parse(x.responseText).modelos; } catch (e) { /* sem o arquivo: caixas */ } }
  return MALHAS && MALHAS[m]; }
export function geoMalha(d) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(d.p.map(v => v / 1000), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(d.u.map(v => v / 10000), 2)); g.setIndex(d.i); g.computeVertexNormals(); return g; }
function m3dGrupo(name, o) { const d = m3dDados(), it = d && d.itens[name] || (malhaLisa(name) && { m: name, base: 0 }); if (!it) return null; const md = d.modelos[it.m], lisa = malhaLisa(it.m);   // sem caixas: peça que só tem malha lisa (porteira_ferro)
  const k = it.m + '#m3d|' + (o.tint || ''); let mt = MAT[k];
  if (!mt) { const t = filtro(new THREE.Texture()); PEND.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = res; im.src = (lisa || md).tex; }));
    mt = MAT[k] = alfaLimpo(new THREE.MeshBasicMaterial({ map: t, alphaTest: .5, side: THREE.DoubleSide })); mt.userData.tint = new THREE.Color(o.tint || '#ffffff'); mt.color.copy(mt.userData.tint); MATS.push(mt); }
  const g = new THREE.Group(), r = new THREE.Group();
  if (lisa) r.add(new THREE.Mesh(geoMalha(lisa), mt));
  else for (const [w, h, p, x, y, z, faces] of md.caixas) { const b = new THREE.BoxGeometry(w, h, p).translate(x, y, z), uv = b.attributes.uv;
    faces.forEach(([u0, v0, u1, v1], f) => { for (let q = f * 4; q < f * 4 + 4; q++) uv.setXY(q, u0 + uv.getX(q) * (u1 - u0), v0 + uv.getY(q) * (v1 - v0)); }); r.add(new THREE.Mesh(b, mt)); }
  r.rotation.y = it.base * Math.PI / 2; if (it.c) r.position.set(it.c[0], 0, it.c[1]); g.add(r);
  // quem põe algo em cima (o.sobre) lê a caixa da peça em geometry: a do modelo, sem desenhar
  // kit (window.__JOGO, 21/12; portão CAIXA FORA DO JOGO V9): o modelo cabe na caixa do jogo (tileGeometry) — escala e lugar por eixo
  const GJ = geoJogo(name); if (GJ) { g.updateMatrixWorld(true); const b0 = new THREE.Box3().setFromObject(r), s0 = b0.getSize(new THREE.Vector3()), c0 = b0.getCenter(new THREE.Vector3());
    const ft = new THREE.Group(); ft.scale.set((GJ[3] - GJ[0]) / Math.max(s0.x, 1e-3), (GJ[4] - GJ[1]) / Math.max(s0.y, 1e-3), (GJ[5] - GJ[2]) / Math.max(s0.z, 1e-3));
    ft.position.set((GJ[0] + GJ[3]) / 2 - c0.x * ft.scale.x, GJ[1] - b0.min.y * ft.scale.y, (GJ[2] + GJ[5]) / 2 - c0.z * ft.scale.z); g.remove(r); ft.add(r); g.add(ft); g.userData.caixaJogo = true; g.userData.tampo = GJ[6] ?? GJ[4]; }
  g.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(GJ ? g.children[0] : r), sz = bb.getSize(new THREE.Vector3()), ce = bb.getCenter(new THREE.Vector3());
  g.geometry = new THREE.BoxGeometry(sz.x, sz.y, sz.z).translate(ce.x, ce.y, ce.z); g.userData.h = sz.y;
  g.material = new THREE.MeshBasicMaterial();   // quem mexe no material da caixa (cenários antigos) não quebra; peça com material próprio usa { m3d: false }
  return g; }

// móvel de vários ladrilhos (mesa): as peças compostas num desenho só, como o jogo desenha (sem fresta na junção). partes = [[nome, di, dj]]
function composto(partes) { const k = partes.map(p => p.join(',')).join('+'); if (TEX[k]) return TEX[k];
  const L = partes.map(([n, di, dj]) => { if (!META[n]) throw new Error('tiles: sprite ausente: ' + n); return { n, o: di + dj, x: (di - dj) * 64, y: (di + dj) * 32, w: META[n][4], h: META[n][5] }; }).sort((a, b) => a.o - b.o);
  const x0 = Math.min(...L.map(p => p.x - p.w / 2)), x1 = Math.max(...L.map(p => p.x + p.w / 2)), y0 = Math.min(...L.map(p => p.y - p.h + 32)), y1 = Math.max(...L.map(p => p.y + 32));
  const cv = document.createElement('canvas'); cv.width = x1 - x0; cv.height = y1 - y0;
  const t = filtro(new THREE.Texture(cv));
  t.userData = { w: cv.width, h: cv.height, ax: -x0, ay: -y0 };   // âncora = centro do ladrilho (0, 0) do grupo
  PEND.push(Promise.all(L.map(p => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('tile ausente: ' + p.n); res(null); }; im.src = './assets/tiles/' + p.n + '.png'; })))
    .then(ims => { const g = cv.getContext('2d'); L.forEach((p, i) => ims[i] && g.drawImage(ims[i], p.x - p.w / 2 - x0, p.y - p.h + 32 - y0)); t.needsUpdate = true; }));
  return TEX[k] = t; }
// ENCAIXE (takes da Sandbox, 11/12): piso e parede mapeados pela repetição do desenho do jogo (piso 128×64 centrado em (63, 224);
// face da parede com 64 px: x 60→124 na borda N, 66→2 na W), para um ladrilho continuar no outro. Os episódios não usam.
// Mesmas contas de plataforma/app/src/sandbox/projecao.ts.
function uvDireto(geo, name, px) { const [, , , , w, h] = META[name], p = geo.attributes.position, uv = new Float32Array(p.count * 2), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { const [x, y] = px(v.fromBufferAttribute(p, i)); uv[i * 2] = x / w; uv[i * 2 + 1] = 1 - y / h; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo; }
// bordas do desenho esticadas 3 px para fora: na quina do ladrilho não sobra pixel transparente
function sangrar(im) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
  const D = g.getImageData(0, 0, c.width, c.height), d = D.data, W = c.width, H = c.height, cheio = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) cheio[i] = d[i * 4 + 3] > 200 ? 1 : 0;
  for (let passo = 0; passo < 3; passo++) { const antes = cheio.slice();
    for (let i = 0; i < W * H; i++) { if (antes[i]) continue; const col = i % W;
      const j = [col > 0 ? i - 1 : -1, col < W - 1 ? i + 1 : -1, i - W, i + W].find(v => v >= 0 && v < W * H && antes[v]);
      if (j === undefined) continue; d.copyWithin(i * 4, j * 4, j * 4 + 3); d[i * 4 + 3] = 255; cheio[i] = 1; } }
  g.putImageData(D, 0, 0); return c; }
function matEncaixe(name, o = {}) { const k = name + '#encaixe|' + (o.tint || ''); if (MAT[k]) return MAT[k];
  let t = TEX[name + '#encaixe'];
  if (!t) { t = TEX[name + '#encaixe'] = filtro(new THREE.Texture()); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
    PEND.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = sangrar(im); t.needsUpdate = true; res(); };
      im.onerror = () => { console.warn('tile ausente: ' + name); res(); }; im.src = './assets/tiles/' + name + '.png'; })); }
  const m = alfaLimpo(new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, side: THREE.DoubleSide }));
  m.userData.tint = new THREE.Color(o.tint || '#ffffff'); m.color.copy(m.userData.tint); MATS.push(m); return MAT[k] = m; }
// altura da caixa para caber o desenho inteiro: o topo opaco (y0) tem que cair dentro da silhueta da caixa
function autoH(name, w, d, dx = 0, dz = 0) { if (!META[name]) throw new Error('tiles: sprite ausente: ' + name); const [, y0, , , , h] = META[name]; const back = new THREE.Vector3(dx - w / 2, 0, dz - d / 2).dot(UP);
  return Math.max(.04, ((h - 32 - y0) * K - back) / UP.y + .03); }
// GEOMETRIA DO JOGO (kit, window.__JOGO, 21/12; portões CAIXA FORA DO JOGO V9 e MÓVEL DE SPRITE COM OBJETO A9): a caixa de cada sprite e a altura do
// tampo vêm de media/tileGeometry.txt (assets/pz/tilegeometry.json, ferramentas/dados_jogo/tilegeometry.py): [x0, y0, z0, x1, topo, z1, tampo?] em
// ladrilhos, centro do ladrilho = 0. Episódios publicados (sem o kit) seguem com a caixa de antes (0,9 × 0,9 e autoH)
let TGJ;
export function geoJogo(name) { if (!window.__JOGO || FP) return null;
  if (TGJ === undefined) { try { const x = new XMLHttpRequest(); x.open('GET', './assets/pz/tilegeometry.json', false); x.send(); TGJ = x.status === 200 || (x.status === 0 && x.responseText) ? JSON.parse(x.responseText).s : null; } catch (e) { TGJ = null; } }
  const G = TGJ && TGJ[name]; return G && G.length >= 6 ? G : null; }
// caixa 3D do jogo com o desenho projetado: geometria local (centro do ladrilho = 0), UV pela projeção (uvDe)
function caixaJogo(G, uvDe) { const [x0, y0, z0, x1, y1, z1] = G, g = new THREE.BoxGeometry(Math.max(x1 - x0, .01), Math.max(y1 - y0, .01), Math.max(z1 - z0, .01));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return uvDe(g); }
// desenho inteiro DOBRADO ATRÁS da caixa (kit): a parte em pé fica no fundo da caixa do jogo (b = quanto a caixa vai para trás do centro, em -H), a parte
// de baixo deitada no chão até lá. Na tela é o mesmo desenho; em profundidade, o que está em cima da caixa (peixe na mesa) fica na frente dele.
// top/bot = linhas do desenho acima/abaixo do centro do ladrilho (unidades do mundo, + = para cima na tela); xs = [x esq, x dir] na tela (RT)
const H45 = new THREE.Vector3(1, 0, 1).normalize();
function dobrado(xs, top, bot, b, c0 = new THREE.Vector3()) { const vb = Math.max(0, b) * D.y, lin = [Math.max(top, vb + .001), vb, Math.min(bot, vb - .001)], pos = [], idx = [];
  lin.forEach(v => xs.forEach(x => { const p = RT.clone().multiplyScalar(x).add(c0);
    if (v > vb) { p.addScaledVector(H45, -Math.max(0, b)); p.y = (v - vb) / UP.y; } else { p.addScaledVector(H45, -v / D.y); p.addScaledVector(D, .02); }
    pos.push(p.x, p.y, p.z); }));
  for (let k = 0; k < lin.length - 1; k++) { const q = k * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g; }
// quanto a caixa (x0..x1, z0..z1, em volta de c) vai para trás do centro c na direção -H (longe da câmera)
const atras = (G, cx = 0, cz = 0) => Math.max(...[[G[0], G[2]], [G[0], G[5]], [G[3], G[2]], [G[3], G[5]]].map(([x, z]) => -((x - cx) * H45.x + (z - cz) * H45.z)));

// REGRA 4.4 (22/11): direção dos sprites. Cada móvel/cortina tem 4 desenhos no jogo (um por direção); usar o errado deixa o fogão de lado,
// a cortina atravessada na janela etc. orient.js diz a direção de cada sprite; aqui cada cena confere e window.__ORIENT() devolve os avisos
// (a inspeção mostra no relatório). Móvel "encosta" precisa ter parede ATRÁS dele; nenhum móvel fica de frente para a parede.
import ORIENT0 from './assets/tiles/orient.js';
// moveis.js (gerado de newtiledefinitions do jogo: Facing, doorW/N, windowW/N, curtain*, attached*) completa o orient.js; o orient.js (conferido no desenho) prevalece
import MOVEIS from './assets/tiles/moveis.js';
export { MOVEIS, ORIENT0 };
const ORIENT = (() => { const o = {};
  for (const m of Object.values(MOVEIS)) { for (const [d, v] of Object.entries(m.d)) if ('NSEW'.includes(d) && d.length === 1) for (const s of [].concat(v).map(x => Array.isArray(x) ? x[0] : x)) o[s] = m.enc ? { frente: d, encosta: 1 } : { frente: d };
    for (const [s, b] of Object.entries(m.b || {})) o[s] = { borda: b }; }
  // 22/12: frente e borda são dado do jogo (Facing, doorW/doorN): no conflito vale o moveis.js (cubas fixtures_sinks_01_1 a 3 e porta
  // fixtures_doors_fences_01_124 e o quadro walls_decoration_01_52 estavam virados no orient.js). O resto do orient.js (encosta etc.) segue valendo
  for (const [s, v] of Object.entries(ORIENT0)) { const j = o[s], n = { ...v }; if (j) { if (n.frente && j.frente) n.frente = j.frente; if (n.borda && j.borda) n.borda = j.borda; } o[s] = n; }
  // quadro Island Beach de lado: o Facing do jogo é E e o desenho é da parede W (metade esquerda do ladrilho), mas a marca attached do jogo diz N
  for (const s of ['walls_decoration_01_40', 'walls_decoration_01_41']) o[s] = { borda: 'W' };
  return o; })();
// objeto do moveis.js que contém o sprite (qualquer direção): { chave, obj, dir }
export function movelDe(sprite) { if (MOVEIS[sprite]) return { chave: sprite, obj: MOVEIS[sprite], dir: Object.keys(MOVEIS[sprite].d).find(d => [].concat(MOVEIS[sprite].d[d]).some(x => (Array.isArray(x) ? x[0] : x) === sprite)) };
  for (const [k, m] of Object.entries(MOVEIS)) for (const [d, v] of Object.entries(m.d)) if ([].concat(v).some(x => (Array.isArray(x) ? x[0] : x) === sprite)) return { chave: k, obj: m, dir: d };
  return null; }
// cerca e porteira do jogo no plano do jogo (kit, 21/12; portão CAIXA FORA DO JOGO V9): o desenho do jogo põe a tábua/grade um pouco para dentro do
// ladrilho (tileGeometry: x −0,45…−0,40 na borda W); o plano vai para o meio dessa faixa (o UV é a projeção: na tela o desenho não sai do lugar).
// 0 = borda (sem o kit, parede, sem geometria do jogo)
function planoJogo(lado, name) { if (!/^(fencing_|fixtures_doors_fences_)/.test(name)) return 0; const G = geoJogo(name); if (!G) return 0;
  const finaX = (G[3] - G[0]) < (G[5] - G[2]); if (finaX !== (lado === 'W')) return 0; const c = finaX ? (G[0] + G[3]) / 2 : (G[2] + G[5]) / 2;
  return Math.abs(c + .5) < .25 ? c + .5 : 0; }
const CENAS = [], OPP = { N: 'S', S: 'N', E: 'W', W: 'E' };
window.__ORIENT = () => CENAS.filter(c => !c.abertura).flatMap(c => c.validar());   // a abertura padrão (take travado, animacoes.js) fica fora da conta do episódio
export function cena(x0, z0) {
  const G = prop(new THREE.Group()); G.position.set(x0, 0, z0);
  const put = (m, i, j, y = 0, name = '') => { m.position.set(i, y, j); m.userData.tile = name; G.add(m); return m; };
  const WALL = new Set(), WNOME = new Map(), OBJS = [], AV = [], key = (l, i, j) => l + Math.round(i) + ',' + Math.round(j);
  // existe parede na borda b (N, S, E, W) do ladrilho (i, j)? (S de j = N de j+1; E de i = W de i+1)
  const temParede = (b, i, j) => b === 'N' ? WALL.has(key('N', i, j)) : b === 'S' ? WALL.has(key('N', i, j + 1)) : b === 'W' ? WALL.has(key('W', i, j)) : WALL.has(key('W', i + 1, j));
  const C = {   // C.semConferir: cena já aprovada inteira (a abertura fixa) não entra na conferência de direção
    validar() { if (C.semConferir) return []; const out = [...AV]; OBJS.forEach(([name, i, j]) => { const o = ORIENT[name]; if (!o || !o.frente) return; const atras = OPP[o.frente];
        if (temParede(o.frente, i, j)) out.push(`${name} em (${i},${j}) está DE FRENTE PARA A PAREDE (frente ${o.frente})`);
        else if (o.encosta && !temParede(atras, i, j)) { const lados = ['N', 'S', 'E', 'W'].filter(b => temParede(b, i, j));
          out.push(lados.length ? `${name} em (${i},${j}) VIRADO ERRADO: parede em ${lados.join('/')}, mas as costas estão para ${atras} (use o desenho com frente ${OPP[lados[0]]})`
            : `${name} em (${i},${j}) SOLTO NO MEIO DO CÔMODO (tem que encostar na parede)`); } });
      return out.map(m => `cena (${x0},${z0}): ${m}`); },
    G, x: i => x0 + i, z: j => z0 + j, at: (i, j) => ({ x: x0 + i, z: z0 + j }),
    // luzmapa.js (09/12): sprite da parede na borda 'N' ou 'W' do ladrilho (i, j), ou undefined (sem parede)
    paredeEm: (lado, i, j) => WNOME.get(key(lado, i, j)),
    show() { G.visible = true; return C; },
    // piso: retângulo de ladrilhos (i0..i1, j0..j1); nomes = um sprite ou lista sorteada por ladrilho
    // o.sorte: variação sorteada sem desenho repetido (a conta padrão forma diagonais em campo grande); o.pula(i, j): ladrilho que fica sem
    chao(names, i0, j0, i1, j1, o = {}) { names = [].concat(names); const by = {}; const R = x => x - Math.floor(x);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { if (o.pula && o.pula(i, j)) continue;
        const n = o.sorte ? names[Math.floor(R(Math.sin(i * 12.9898 + j * 78.233 + (o.seed || 0)) * 43758.5453) * names.length)] : names[Math.abs((i * 7349 + j * 1931 + (o.seed || 0) * 17) % names.length)]; (by[n] = by[n] || []).push([i, j]); }
      // o.decalque: marca no chão cujo desenho passa do ladrilho (cinzas): plano maior com o sprite no tamanho real, sem cortar as bordas
      if (o.encaixe) { for (const n in by) { const g = uvDireto(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), n, v => [63 + (v.x - v.z) * 64, 224 + (v.x + v.z) * 32]);
        const m = new THREE.InstancedMesh(g, matEncaixe(n, o), by[n].length), M = new THREE.Matrix4(); by[n].forEach(([i, j], k) => m.setMatrixAt(k, M.makeTranslation(i, o.y ?? .012, j))); m.renderOrder = -1; m.userData.agua = /^blends_natural_02_/.test(n); G.add(m); }
        return C; }
      for (const n in by) { const g = new THREE.PlaneGeometry(o.decalque || 1.01, o.decalque || 1.01).rotateX(-Math.PI / 2); g.setAttribute('uv', project(new THREE.PlaneGeometry(o.decalque || .955, o.decalque || .955).rotateX(-Math.PI / 2), n).attributes.uv);
        const mm = mat(n, o); if (FP) { mm.map.generateMipmaps = false; mm.map.minFilter = THREE.LinearFilter; }   // 1ª pessoa: piso sem mipmap (a média com a borda vazada do losango riscava a grade dos ladrilhos ao longe)
        const m = new THREE.InstancedMesh(g, mm, by[n].length);   // UV um pouco para dentro: sem fresta entre ladrilhos
        const M = new THREE.Matrix4(); by[n].forEach(([i, j], k) => m.setMatrixAt(k, M.makeTranslation(i, o.y ?? .012, j))); m.renderOrder = -1; m.userData.agua = /^blends_natural_02_/.test(n); G.add(m); }
      return C; },
    // parede (ou qualquer coisa colada numa parede: janela, cortina, tábuas) na borda N (atrás, ao longo de x) ou W (atrás, ao longo de z)
    // o.y = andar (WALL_H = 2º andar): o sprite é projetado como no chão do andar e depois a peça sobe (antes o 2º andar ficava invisível)
    // o.de (revisão 04/12): só a parte do desenho ACIMA dessa altura (sanca do rodapé por cima do vão da porta, sem a parte de baixo)
    parede(lado, name, i, j, o = {}) { const pj = o.off == null ? planoJogo(lado, name) : 0, off = o.off ?? pj, H = o.h || WALL_H + .2, de = o.de || 0;
      if (!/^(fixtures_windows_curtains|carpentry|constructedobjects|crafted|fencing|walls_decoration|walls_interior_detailing|fixtures_doors)/.test(name) && !(o.y > 0) && Math.abs(off) < .2) { WALL.add(key(lado, i, j)); WNOME.set(key(lado, i, j), name); }   // parede de verdade (não cortina/tábua/cerca)
      const ob = ORIENT[name] && ORIENT[name].borda; if (ob && ob !== lado) AV.push(`${name} colado na parede ${lado}, mas o desenho é da borda ${ob} (fica de lado/atravessado)`);
      if (o.encaixe) { const alto = H - de, g = new THREE.BoxGeometry(1, alto, FP_ESP); g.translate(0, de + alto / 2, 0);
        if (lado === 'W') g.rotateY(Math.PI / 2);
        uvDireto(g, name, v => { const u = (lado === 'N' ? v.x : v.z) + .5; return [lado === 'N' ? 60 + u * 64 : 66 - u * 64, 195 + u * 32 - (v.y / H) * 193.5]; });
        g.translate(lado === 'N' ? 0 : -.5 + off, o.y || 0, lado === 'N' ? -.5 + off : 0); return put(new THREE.Mesh(g, matEncaixe(name, o)), i, j, 0, name); }
      // o desenho da parede N do jogo começa 4 px antes do ladrilho (lado oeste) e termina 2 px antes do fim: a peça cobre essa sobra,
      // senão fica uma fresta entre as paredes (aparecia um risco laranja do piso de trás). A parede W sobra 2 px para o norte.
      // pj (cerca no plano do jogo, kit): o plano vai pj para dentro e fica pj mais comprido do lado de lá, para cobrir as mesmas colunas da tela (sem fresta na emenda)
      const g = FP ? new THREE.BoxGeometry(lado === 'N' ? 1.07 : 1.035, H - de, FP_ESP) : new THREE.PlaneGeometry((lado === 'N' ? 1.07 : 1.035) + pj, H - de); g.translate((lado === 'N' ? -.035 : .0175) + (lado === 'N' ? pj : -pj) / 2, de + (H - de) / 2, 0);
      if (lado === 'N') g.translate(0, 0, -.5 + off); else { g.rotateY(Math.PI / 2); g.translate(-.5 + off, 0, 0); }
      project(g, name); g.translate(0, o.y || 0, 0); const pm = put(new THREE.Mesh(g, mat(name, o)), i, j, 0, name);
      // kit (21/12; portão SPRITE CORTADO A16): peça de QUINA do jogo (o desenho cobre as 2 faces do ladrilho: celeiro location_barn_01_2) ganha a outra face
      // com o mesmo desenho; só na câmera do jogo, sem o.de/o.off (sanca, cortina)
      if (window.__JOGO && !FP && !o.canto && !de && !off && !o.encaixe && !/^(fixtures_|carpentry|constructedobjects|crafted|fencing|walls_decoration|walls_interior_detailing)/.test(name)) { const [x0, , x1, , w] = META[name]; if (x0 < w * .25 && x1 > w * .75) { const q = C.parede(lado === 'N' ? 'W' : 'N', name, i, j, { ...o, canto: 1 }); G.remove(q); q.position.set(0, 0, 0); pm.add(q); } }   // a outra face é filha: um objeto só (quina)
      return pm; },
    // face plana de uma borda (15/12): o mesmo encaixe da parede, ladrilho a ladrilho, para o que a parede comum não atende (parede() fica igual: o código dela é o hash de portas e janelas)
    //   cerca e portão (desenho vazado): plano sem espessura, sem sangrar a borda; o.corte = parede cortada nessa altura, como o jogo faz com a da frente de quem está dentro de casa
    face(lado, name, i, j, o = {}) { if (!o.corte && !o.encaixe && planoJogo(lado, name)) return C.parede(lado, name, i, j, { y: o.y, tint: o.tint });   // kit: cerca/porteira no plano do jogo, desenho projetado
      const H = WALL_H, alto = o.corte || H, g = o.corte ? new THREE.BoxGeometry(1, alto, FP_ESP) : new THREE.PlaneGeometry(1, alto); g.translate(0, alto / 2, 0);
      if (lado === 'W') g.rotateY(Math.PI / 2);
      uvDireto(g, name, v => { const u = (lado === 'N' ? v.x : v.z) + .5; return [lado === 'N' ? 60 + u * 64 : 66 - u * 64, 195 + u * 32 - (v.y / H) * 193.5]; });
      g.translate(lado === 'N' ? 0 : -.5, o.y || 0, lado === 'N' ? -.5 : 0); return put(new THREE.Mesh(g, o.corte ? matEncaixe(name, o) : mat(name, o)), i, j, 0, name); },
    // mourão da cerca no vértice noroeste do ladrilho (i, j): fecha a ponta e a quina, onde o jogo põe a peça própria (15/12)
    mourao(name, i, j, o = {}) { const L = .15, h = autoH(name, L, L, -.5, -.5), g = new THREE.BoxGeometry(L, h, L).translate(-.5, h / 2, -.5);
      project(g, name); return put(new THREE.Mesh(g, mat(name, o)), i, j, o.y || 0, name); },
    // objeto: caixa com o sprite projetado; w/d = base (1 = ladrilho inteiro), dx/dz = deslocamento da base dentro do ladrilho
    // o.yb: peça presa na parede (armário de cima), em px do desenho acima do chão: a caixa começa nessa altura e a textura cai no lugar certo
    obj(name, i, j, o = {}) { if ((o.m3d ?? (window.EP && window.EP.m3d)) && (!FP || (window.EP && window.EP.m3dFP))) { const g3 = m3dGrupo(name, o); if (g3) { put(g3, i, j, 0, name); if (o.dy) g3.position.y = o.dy; OBJS.push([name, i, j]); return g3; } }   // m3d: modelo 3D (pipeline/pz/moveis3d.py); sem modelo = caixa projetada if (FP && /^(f_|e_|d_|vegetation_|lighting_outdoor)/.test(name)) return C.placa(name, i, j, o);   // 1ª pessoa: arbusto e poste em pé (a caixa virava um cubo pintado)
      const GJ = !o.semJogo && geoJogo(name);
      if (GJ) {   // kit (21/12): a caixa e o tampo do jogo (tileGeometry); o desenho inteiro dobrado atrás da caixa; o.dy continua (objeto sobre outro móvel)
        const g = caixaJogo(GJ, x => project(x, name)); if (o.dy) g.translate(0, o.dy, 0);
        const m = put(new THREE.Mesh(g, matProprio(name, o)), i, j, 0, name); OBJS.push([name, i, j]);
        Object.assign(m.userData, { h: GJ[4], tampo: GJ[6] ?? GJ[4], caixaJogo: true });
        if (!o.op && o.inteiro !== false) { const [, , , , w, h] = META[name], f = new THREE.Mesh(project(dobrado([-w / 2 * K, w / 2 * K], (h - 32) * K, -32 * K, atras(GJ)), name), m.material); f.userData.tile = name; if (o.dy) f.position.y = o.dy; m.add(f); }
        sobreposto(m); return m; }
      const w = o.w || .9, d = o.d || .9, dx = o.dx || 0, dz = o.dz || 0, yb = (o.yb || 0) * PX_Y, h = o.h || autoH(name, w, d, dx, dz) - yb;
      const g = new THREE.BoxGeometry(w, h, d); g.translate(dx, yb + h / 2, dz); project(g, name); if (o.dy) g.translate(0, o.dy, 0);   // o.dy: objeto SOBRE um móvel (TV na mesa): o desenho sobe junto com a caixa
      const m = put(new THREE.Mesh(g, matProprio(name, o)), i, j, 0, name); m.userData.h = h; OBJS.push([name, i, j]);
      if (!o.h && !o.op && o.inteiro !== false && !FP) { const f = new THREE.Mesh(inteiro(name), m.material); f.userData.tile = name; if (o.dy) f.position.y = o.dy; m.add(f); }   // o.h: caixa de propósito menor
      sobreposto(m); return m; },
    // móvel de 2+ ladrilhos numa peça só: junto([['..._8', 0, 0], ['..._9', 1, 0]], i, j). Sprite composto em pé na âncora, como o inteiro() acima.
    junto(partes, i, j, o = {}) { const t = composto(partes), { w, h, ax, ay } = t.userData, H = new THREE.Vector3(1, 0, 1).normalize();
      const di = partes.reduce((a, p) => a + p[1], 0) / partes.length, dj = partes.reduce((a, p) => a + p[2], 0) / partes.length;
      const cx = (di - dj) * 64, cy = (di + dj) * 32, pos = [], uv = [], idx = [];   // dobra (parede → chão) no centro do grupo
      [0, ay + cy, h].forEach(py => [0, w].forEach(px => { const v = (ay + cy - py) * K, p = RT.clone().multiplyScalar((px - ax - cx) * K);
        if (v >= 0) p.y = v / UP.y; else p.addScaledVector(H, -v / D.y); p.addScaledVector(D, .1); pos.push(p.x + di, p.y, p.z + dj); uv.push(px / w, 1 - py / h); }));
      for (let k = 0; k < 2; k++) { const q = k * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const m = alfaLimpo(new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, side: THREE.DoubleSide })); m.userData.tint = new THREE.Color(o.tint || '#ffffff'); m.color.copy(m.userData.tint); MATS.push(m);
      // kit (21/12; portões MÓVEL DE SPRITE COM OBJETO A9 e CAIXA FORA DO JOGO V9): cada peça com geometria no jogo ganha a caixa 3D do jogo com o desenho
      // composto projetado (o tampo na altura do tileGeometry: o que vai em cima apoia de verdade) e o desenho inteiro dobra para trás das caixas
      const GJ = partes.map(([n, a, b]) => [n, a, b, geoJogo(n)]).filter(x => x[3]);
      if (GJ.length) { const uvC = geo => { const P = geo.attributes.position, q = new THREE.Vector3(), U = new Float32Array(P.count * 2);
          for (let k = 0; k < P.count; k++) { q.fromBufferAttribute(P, k); U[k * 2] = (ax + q.dot(RT) / K) / w; U[k * 2 + 1] = 1 - (ay - q.dot(UP) / K) / h; } geo.setAttribute('uv', new THREE.BufferAttribute(U, 2)); return geo; };
        const b = Math.max(...GJ.map(([, a, bb, G]) => atras([G[0] + a, 0, G[2] + bb, G[3] + a, 0, G[5] + bb], di, dj)));
        // a peça partes[0] é a âncora do objeto (o objeto fica no ladrilho dela, como o carga.mjs conta as peças); o resto vai deslocado
        const a0 = partes[0][1], b0 = partes[0][2], gd = uvC(dobrado([-ax * K, (w - ax) * K].map(x => x - cx * K), (ay + cy) * K, (ay + cy - h) * K, b, new THREE.Vector3(di, 0, dj))).translate(-a0, .02, -b0);   // 2 cm: o piso da cena fica a 1,2 cm e cobria a parte deitada (Forja Primitiva cortada ao meio, EP63 23/12)
        const f = put(new THREE.Mesh(gd, m), i + a0, j + b0, 0, partes[0][0]); let topo = 0, tampo = 0;
        GJ.forEach(([n, a, bb, G]) => { const cg = caixaJogo(G, x => x); cg.translate(a, 0, bb); uvC(cg); cg.translate(-a, 0, -bb);
          const c = new THREE.Mesh(cg, m); c.position.set(a - a0, 0, bb - b0); Object.assign(c.userData, { tile: n, h: G[4], tampo: G[6] ?? G[4], caixaJogo: true }); f.add(c);
          topo = Math.max(topo, G[4]); tampo = Math.max(tampo, G[6] ?? G[4]); });
        Object.assign(f.userData, { h: topo, tampo, caixaJogo: true }); sobreposto(f); return f; }
      const f = put(new THREE.Mesh(g, m), i, j, 0, partes[0][0]); sobreposto(f); return f; },
    // peça de rua/fazenda em 3D (Jose, 16/12): modelo de pipeline/pz/moveis3d.py (família 'rua'), também na câmera livre; null = sem o modelo
    peca3d(name, i, j) { const g3 = m3dGrupo(name, {}); if (g3) { put(g3, i, j, 0, name); OBJS.push([name, i, j]); } return g3; },
    // cadeira/sofá onde o personagem SENTA: assento baixo (caixa até a altura do assento) + encosto fino atrás.
    // Assim quem está sentado fica na frente do encosto e em cima do assento (sem o encosto "passar na frente" do corpo).
    // encosto: 'N' (encosto ao norte; cadeira virada para o sul, ry 0) ou 'W' (encosto a oeste; virada para o leste, ry π/2)
    assento(name, i, j, o = {}) { const GJ = !o.semJogo && geoJogo(name);
      if (GJ) {   // kit (21/12): assento e encosto dentro da caixa do jogo; altura do assento = tampo do jogo (Surface do tileGeometry)
        const [x0, y0, z0, x1, y1, z1] = GJ, side = o.encosto || 'N', hs = Math.min(GJ[6] ?? o.hs ?? .5, y1), g = new THREE.Group(), m = matProprio(name, o), E = .14;
        const seat = caixaJogo([x0, y0, z0, x1, Math.max(hs, y0 + .01), z1], x => project(x, name));
        const back = caixaJogo(side === 'N' ? [x0, y0, z0, x1, y1, Math.min(z1, z0 + E)] : [x0, y0, z0, Math.min(x1, x0 + E), y1, z1], x => project(x, name));
        g.add(new THREE.Mesh(seat, m), new THREE.Mesh(back, m)); g.children.forEach(c => { c.userData.tile = name; }); Object.assign(g.userData, { hs, h: y1, tampo: hs, caixaJogo: true }); sobreposto(g); return put(g, i, j, 0, name); }
      const g = new THREE.Group(), side = o.encosto || 'N', hs = o.hs || .5, H = autoH(name, .9, .9);
      const seat = new THREE.BoxGeometry(o.w || .9, hs, o.d || .9); seat.translate(o.dx || 0, hs / 2, o.dz || 0); project(seat, name);   // w/d/dx/dz: peças de móvel de 2 ladrilhos (cama) encostam uma na outra, sem fresta
      const back = side === 'N' ? new THREE.BoxGeometry(o.w || .9, H, .14) : new THREE.BoxGeometry(.14, H, o.d || .9);   // 05/12 (Jose: poltrona sem a quina superior): o encosto tem o comprimento do assento (w/d); fixo em .9 cortava a quina do braço
      back.translate(side === 'W' ? -.38 : 0, H / 2, side === 'N' ? -.38 : 0); project(back, name);   // 07/12: estava depois do // da linha de cima (comentado): o encosto ficava no meio do ladrilho e sem o desenho
      const m = matProprio(name, o); g.add(new THREE.Mesh(seat, m), new THREE.Mesh(back, m)); g.children.forEach(c => { c.userData.tile = name; }); g.userData.hs = hs; sobreposto(g); return put(g, i, j, 0, name); },
    // árvore 3D (revisão 14/12, Jose: "replicar a árvore em modelo 3D, fiel ao jogo/textura"): o jogo não tem malha de árvore (é sprite).
    // O desenho original vira n placas em pé cruzadas (a 180°/n), na altura e âncora do desenho (como a placa da 1ª pessoa): volume de qualquer ângulo
    cruzada(name, i, j, o = {}) { const [, , , , w, h] = META[name], n = o.n || 3, gr = new THREE.Group();
      for (let k = 0; k < n; k++) { const g = new THREE.PlaneGeometry(w * K, h * PX_Y); g.translate(0, (h / 2 - 32) * PX_Y, 0);
        const m = new THREE.Mesh(g, mat(name, o)); m.rotation.y = (o.ry || 0) + k * Math.PI / n; m.userData.tile = name; gr.add(m); }
      gr.position.set(i, 0, j); G.add(gr); return gr; },
    // sprite em pé, de frente para a câmera (árvores, postes, plantas finas), com a âncora no ponto (i, j) do chão
    placa(name, i, j, o = {}) { const [, , , , w, h] = META[name];
      if (FP) { const g = new THREE.PlaneGeometry(w * K, h * PX_Y); g.translate(0, (h / 2 - 32 + (o.px || 0)) * PX_Y, 0);   // âncora (w/2, h-32) no chão
        const m = new THREE.Mesh(g, mat(name, o)); m.position.set(i, 0, j); m.userData.base = m.position.clone(); m.userData.tile = name; G.add(m); GIRAM.push(m); return m; }
      const g = new THREE.PlaneGeometry(w * K, h * K);
      const m = new THREE.Mesh(g, mat(name, o)); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(RT, UP, D));
      const c = new THREE.Vector3(i, 0, j).addScaledVector(UP, (h / 2 - 32 + (o.px || 0)) * K).addScaledVector(D, o.fz ?? .5);   // o.px: sobe o desenho n px (TV sobre o rack)   // fz: puxa para a frente (não afundar no chão)
      m.position.copy(c); G.add(m); return m; },
  };
  CENAS.push(C); return C;
}
