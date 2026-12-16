// CENÁRIO do especial do site (Jose, 15/12: "ferro-velho no fim da tarde, com vários ângulos do cenário conforme o vídeo").
// O ferro-velho da rodovia do jogo (assets/sandbox/ferroVelhoCurta.cena.json, o mesmo do curta epferro.js), montado uma vez. Quem atua, o telão, a
// câmera e os efeitos continuam em volta do mundo (0, 0): a cada plano o MAPA é que anda e gira por baixo deles, e o corte mostra outro canto do pátio.
// No plano (epsite.plano.json): "cen": [i, j, rumo] = ladrilho do mapa onde ele está e para onde a câmera olha (graus: 0 norte/rodovia, 90 leste, 180 sul,
// 270 oeste/pôr do sol); sem "cen" vale o do plano anterior. O que fica entre a câmera e a cena (ou em cima de quem atua) some só naquele plano.
// Testes: epsite.html?cen=i,j,rumo força um ângulo em todos os planos; ?fundo=vazio volta ao espaço vazio.
import { THREE, scene, PZ, hemi, sun, camP } from './engine.js';
import * as TL from './tiles.js';
import { montarSandbox, PAREDES } from './cena.js';
import { texturaCeu, CEUS } from './ceu.js';

const ler = u => fetch(u).then(r => r.json()), V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
// ferrugem, dano e rodas tiradas dos carros (pz.js vehicle), como no curta do ferro-velho
const CARROS = { f120: { dano1: .45 }, h74: { ferrugem: .55, dano1: .7, dano2: .25, semRodas: [3] }, h75: { ferrugem: .75, dano2: .45 }, h76: { ferrugem: .3 }, g33: { ferrugem: .9, dano2: .6, semRodas: [1] },
  g48: { ferrugem: .8, dano2: .8, semRodas: [2] }, g49: { ferrugem: .9, dano2: .5 }, g52: { ferrugem: .7, dano2: .7 }, g53: { ferrugem: .85, dano1: .6, semRodas: [0, 1] }, g59: { ferrugem: .7, dano2: .6 },
  g110: { ferrugem: .8, dano2: .4 }, g111: { ferrugem: .6, dano1: .5 }, f129: { ferrugem: .7, dano2: .5 }, f128: { ferrugem: 1, semRodas: [0, 1, 2, 3] }, r2: { ferrugem: .8 }, r3: { ferrugem: .9, dano2: .6, semRodas: [2, 3] }, r4: { ferrugem: .85 } };
// maior medida real (m) dos itens: a malha do jogo vem no tamanho do ícone de chão, maior que o objeto
const REAL = { 'objeto.gascan': .42, 'objeto.gascan_ground': .45, 'objeto.jerrycan': .47, 'objeto.toolbox_ground': .5, 'objeto.wheel': .64, 'objeto.lugwrench': .5, 'objeto.pipewrench': .45, 'objeto.carbatterycharger': .38,
  'objeto.tirepump': .62, 'modelo.carjack': .72, 'modelo.cardoor': 1.15, 'modelo.carseat': 1.05, 'objeto.engineparts': .6, 'modelo.generator': .7, 'objeto.biggastank': .95, 'objeto.gastank': .8, 'objeto.propanetank': .46,
  'modelo.radio_black': .32, 'objeto.smashedbottle': .26, 'modelo.beerbottle': .25, 'objeto.w_hammer': .33, 'objeto.w_blowtorch': .3, 'objeto.w_hacksaw': .45, 'objeto.w_crowbar': .75, 'objeto.cigpack': .09,
  'objeto.beercan_ground': .12, 'objeto.brakedisk': .3, 'objeto.carhood': 1.45, 'objeto.cartrunklid': 1.2, 'modelo.calculator': .15, 'modelo.carbattery': .39, 'objeto.unusablemetal': .8, 'objeto.suspension': .7, 'objeto.muffler': 1.0,
  'objeto.bowlground': .2, 'objeto.dogfoodbag': .5 };
const GALPOES = [{ x0: 4.47, x1: 16.53, z0: 18.47, z1: 28.53, h: 2.45, sobe: 1.0, beiral: .35 }, { x0: 30.47, x1: 36.53, z0: 7.47, z1: 11.53, h: 2.45, sobe: .55, beiral: .3 }];   // em ladrilhos

// telhado de duas águas com a chapa ondulada do jogo (walls_garage_02_2, desenho isométrico endireitado coluna a coluna), como em epferro.js
async function telhados(G) {
  const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = './assets/tiles/walls_garage_02_2.png'; });
  const c0 = document.createElement('canvas'); c0.width = img.width; c0.height = img.height; const x0 = c0.getContext('2d'); x0.drawImage(img, 0, 0);
  const d = x0.getImageData(0, 0, img.width, img.height).data, cols = [];
  for (let x = 0; x < img.width; x++) { let t = -1, b = -1; for (let y = 0; y < img.height; y++) if (d[(y * img.width + x) * 4 + 3] > 200) { if (t < 0) t = y; b = y; } if (t >= 0) cols.push([x, t, b]); }
  const meio = cols.slice(4, -4), h = Math.min(...meio.map(([, t, b]) => b - t)) - 4, c = document.createElement('canvas'); c.width = meio.length; c.height = h;
  const cx = c.getContext('2d'); meio.forEach(([x, t], i) => cx.drawImage(img, x, t + 2, 1, h, i, 0, 1, h));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 8;
  const mat = new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, color: '#c9b6a2' });
  for (const g of GALPOES) { const zm = (g.z0 + g.z1) / 2, meia = (g.z1 - g.z0) / 2, inc = g.sobe / meia, topo = g.h + g.sobe, xa = g.x0 - g.beiral, xb = g.x1 + g.beiral, L = Math.hypot(meia + g.beiral, g.sobe + g.beiral * inc);
    const quad = (P, UV) => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(UV.flat(), 2));
      b.setIndex(P.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]); b.computeVertexNormals(); const m = new THREE.Mesh(b, mat); m.castShadow = m.receiveShadow = true; m.userData.fixo = true; G.add(m); };
    for (const s of [-1, 1]) { const ze = zm + s * (meia + g.beiral), ye = g.h - g.beiral * inc; quad([[xa, topo, zm], [xb, topo, zm], [xb, ye, ze], [xa, ye, ze]], [[0, 0], [0, (xb - xa) / 2.45], [L, (xb - xa) / 2.45], [L, 0]]); }
    for (const x of [g.x0 + .02, g.x1 - .02]) quad([[x, g.h, g.z0], [x, g.h, g.z1], [x, topo, zm]], [[0, 0], [g.z1 - g.z0, 0], [meia, g.sobe / 2.45]]); } }

// LUZ do fim de tarde. Estes são os padrões; o que estiver em "luz" no epsite.plano.json vale por cima (é lá que se ajusta), e um plano pode ter o
// seu próprio "luz": { ... } só com o que muda. O sol fica PRESO ao oeste do mapa: a sombra e o contraluz mudam com o ângulo do pátio, como num lugar de verdade.
// ATENÇÃO: o render passa pelo look (pipeline/cinema.py), que clareia muito. A cena crua tem de ficar escura no navegador; quem acerta o brilho é "exposicao".
const LUZ = {
  exposicao: .15,                                                                   // multiplica TODAS as luzes do pátio, o céu e a névoa (não o telão)
  sol: { cor: '#ff8752', forca: 9, rumo: 262, altura: 22 },                       // luz principal, com sombra (rumo e altura em graus)
  ceu: { cor: '#9496d8', chao: '#8a5248', forca: 2 },                            // luz ambiente: azul de cima, areia de baixo
  rosto: { cor: '#ff9f92', forca: .9, contraluz: 3 },                            // rebatedor do lado da câmera, sem sombra; "contraluz" = quanto soma com o sol atrás dele
  recorte: { cor: '#ff7a35', forca: 16 },                                            // luz pequena atrás de quem atua
  telao: { forca: 2.2 },                                                            // luz fria que sai da tela
  nevoa: { sol: '#f5773c', sombra: '#8c5f86', de: 16, ate: 95 },                    // ar do deserto: laranja do lado do sol, rosado do lado oposto
  abobada: { forca: 1.15, topo: '#35459a', horizonte: '#ff8040', curva: 1.5, nuvens: { cobertura: .42, cor: '#ff9676', sombra: '#7a5090', escala: 2.2, maciez: .3 },   // céu pintado (ceu.js 'entardecer' com estas trocas)
    bruma: { cor: '#ff8c50', altura: 8, forca: .6 }, sol: { azim: 265, elev: 5, cor: '#ff9a50', disco: 1.3, brilho: 1, halo: 1 }, clarao: .55 },   // clarao = brilho em volta do sol quando ele entra no quadro
  sombra: { mapa: 4096, alcance: 20, maciez: 4 } };
const soma = (a, b) => Object.fromEntries(Object.keys(a).map(k => [k, typeof a[k] === 'object' ? { ...a[k], ...(b?.[k] || {}) } : b?.[k] ?? a[k]]));

export async function montarCenario(conf) {
  const cat = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i])), M = await ler('./assets/sandbox/ferroVelhoCurta.cena.json');
  M.objetos = M.objetos.filter(o => !/^(personagem|zumbi|animal)\./.test(o.item)); delete M.clima; delete M.ceu;
  M.objetos.forEach(o => CARROS[o.uid] && Object.assign(o, CARROS[o.uid]));
  PAREDES.alambrado = { nome: 'Alambrado', grupo: 'Metal', w: 'fencing_01_58', n: 'fencing_01_56', jw: null, jn: null, pw: null, pn: null, cor: '#8b8b86' };   // cerca de ferro-velho do jogo (a chapa do mapa é porta de garagem)
  M.paredes.forEach(p => { if (p.tex === 'chapa_ondulada') p.tex = 'alambrado'; });
  const MAPA = await montarSandbox(M, cat, { x: 0, z: 0 }), G = MAPA.C.G;   // ladrilho (i, j) = posição (i, j) dentro de G
  if (MAPA.faltando.length) console.warn('cenário: faltando', [...new Set(MAPA.faltando)]);
  // deserto e rodovia até o horizonte, com os pisos do jogo (o mapa ocupa 0..39 × 0..31)
  const noMapa = (i, j) => i >= 0 && i <= 39 && j >= 0 && j <= 31, num = (p, l) => l.map(n => p + n);
  MAPA.C.chao(num('blends_natural_01_', [5, 6, 7, 0]), -70, -70, 110, 100, { sorte: true, pula: (i, j) => noMapa(i, j) || (j >= 0 && j <= 5), y: .006 });
  MAPA.C.chao(num('floors_exterior_street_01_', [0, 1, 2, 3, 4, 5]), -90, 0, 130, 5, { sorte: true, pula: noMapa, y: .006 });
  MAPA.C.chao('street_trafficlines_01_26', -90, 3, 130, 3, { pula: i => i % 2 !== 0, y: .02 });
  MAPA.C.chao(num('d_streetcracks_1_', Array.from({ length: 24 }, (_, k) => k)), -90, 0, 130, 5, { sorte: true, seed: 3, pula: (i, j) => R(i * 41 + j * 289) > .2, y: .018 });
  // itens no tamanho real
  { const usados = new Set(), cx = new THREE.Box3(), tam = V(0, 0, 0);
    M.objetos.filter(o => REAL[o.item]).forEach(o => { let g = null, bd = .6; G.children.forEach(c => { if (c.type !== 'Group' || usados.has(c)) return; const d = Math.hypot(c.position.x - o.x, c.position.z - o.z); if (d < bd) { bd = d; g = c; } });
      if (!g) return; usados.add(g); cx.setFromObject(g, true).getSize(tam); const k = REAL[o.item] / Math.max(tam.x, tam.y, tam.z); if (k < .95) g.scale.multiplyScalar(k); }); }
  // mato seco, pedras e gravetos do jogo: no pé da cerca, no pátio e no deserto em volta
  for (const [arq, ks] of [['MaterialWeapon', ['stone']], ['Food', ['haytuft']], ['Material', ['twigs']]])
    await import(`./assets/pz/itens/${arq}.js`).then(m => PZ.addModelos({ mesh: Object.fromEntries(ks.map(k => [k, m.default.mesh[k]])), tex: Object.fromEntries(Object.entries(m.default.tex).filter(([t]) => ks.includes(t))) }));
  const solto = (nome, i, j, e, achata) => { const g = PZ.itemModel(nome); g.scale.set(e, e * achata, e); g.position.set(i, 0, j); g.rotation.y = R(i * 3 + j * 7) * 6.28;
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material = o.material.clone(); if (nome === 'stone') o.material.color.multiply(new THREE.Color('#a8865e')); } }); G.add(g); };
  const touceira = (i, j, e) => { for (let k = 0; k < 4; k++) solto(k % 3 ? 'haytuft' : 'twigs', i + (R(i * 5 + k) - .5) * e * .6, j + (R(j * 5 + k) - .5) * e * .6, e * (2.2 + R(i + j + k) * 1.4), 1.4); };
  for (let n = 0; n < 64; n++) { const l = n % 4, t = R(n + 10), i = l < 2 ? 4 + t * 33 : l === 2 ? 3.5 : 37.5, j = l === 0 ? 7.5 : l === 1 ? 30.5 : 8 + t * 22; if (l === 0 && i > 17 && i < 23) continue; R(n + 90) < .7 ? touceira(i, j, .55) : solto('stone', i, j, 1.2, .6); }
  for (let n = 0; n < 130; n++) { const i = 4 + R(n + 200) * 33, j = 8 + R(n + 400) * 22, r = R(n + 600); if (i > 4 && i < 17 && j > 18) continue; solto(r < .5 ? 'stone' : r < .75 ? 'twigs' : 'haytuft', i, j, .6 + r * .9, .8); }
  for (let n = 0; n < 150; n++) { const a = R(n + 800) * 6.28, d = 24 + R(n + 1000) ** 1.6 * 40, i = 20 + Math.sin(a) * d * 1.1, j = 16 + Math.cos(a) * d; if (noMapa(i | 0, j | 0) || (j > -1.5 && j < 7)) continue;
    R(n + 1200) < .6 ? touceira(i, j, 1) : solto('stone', i, j, 2.5 + R(n + 1300) * 4, .7); }
  await Promise.all(window.__TILES || []); await telhados(G);
  // pisos, paredes e móveis recebem a luz do sol e as sombras de quem atua (vinham sem luz); itens sem brilho próprio
  const mats = new Map(), cercas = new Set();
  G.traverse(o => { const m = o.material; if (!m || Array.isArray(m)) return; if (m.emissive && m.emissiveMap) m.emissiveIntensity = 0; if (!m.isMeshBasicMaterial) return;
    if (!mats.has(m)) { const n = new THREE.MeshLambertMaterial({ map: m.map, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest, side: m.side, depthWrite: m.depthWrite,
      polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits }); n.color.copy(m.color); mats.set(m, n); }
    o.material = mats.get(m); o.receiveShadow = true; if (o.geometry?.type === 'BoxGeometry') o.castShadow = true;
    if (/^fencing_01_/.test(o.userData.tile || '')) { o.castShadow = true; o.renderOrder = 2; cercas.add(o.material); } });
  cercas.forEach(m => { m.transparent = true; m.alphaTest = .02; m.depthWrite = false; m.color.setScalar(1.35); m.map.generateMipmaps = true; m.map.minFilter = THREE.LinearMipmapLinearFilter; m.map.anisotropy = 8; m.map.needsUpdate = true; });   // arame fino: o deserto aparece através

  // PALCO: gira em volta de quem atua; dentro dele o mapa anda até o ladrilho do plano
  const PALCO = new THREE.Group(); scene.add(PALCO); PALCO.add(G); G.position.set(0, 0, 0); G.updateMatrixWorld(true);
  const PECAS = G.children.filter(o => !o.isInstancedMesh && !o.userData.fixo).map(o => ({ o, cx: new THREE.Box3().setFromObject(o) })).filter(p => !p.cx.isEmpty() && p.cx.max.y > .12);
  const BASE = window.__LUZ = soma(LUZ, conf), tx = texturaCeu(THREE, { ...CEUS.entardecer, ...BASE.abobada }, { largura: 2048 }); tx.mapping = THREE.UVMapping;   // esfera em volta da câmera: o motor repinta scene.background a cada quadro
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 24), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false })); ceu.renderOrder = -10; ceu.frustumCulled = false; scene.add(ceu);
  let CLARAO; { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);   // clarão do sol, atrás de tudo o que é do pátio
    for (const [p, a] of [[0, 1], [.06, .8], [.16, .38], [.4, .12], [1, 0]]) g.addColorStop(p, `rgba(255,${200 - p * 70 | 0},${140 - p * 90 | 0},${a})`); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c), s = BASE.abobada.sol, e = s.elev * Math.PI / 180, b = s.azim * Math.PI / 180; t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }));
    m.position.set(-Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)).multiplyScalar(190); m.scale.setScalar(150); m.renderOrder = -9; ceu.add(m); CLARAO = m.material; }
  const CEU0 = Math.PI * 84 / 180;   // na esfera o sol da textura cai no norte: gira para o oeste do mapa (rumo 270)
  const NEVOA = new THREE.Fog('#000', 1, 2);
  const CONTRA = new THREE.PointLight('#fff', 0, 7, 1.6); CONTRA.position.set(1.6, 2.5, -2.2); scene.add(CONTRA);
  const ROSTO = new THREE.DirectionalLight('#fff', 0); ROSTO.position.set(-2.2, 2.6, 6); scene.add(ROSTO);   // alvo em (0, 0, 0)
  { const m = BASE.sombra, c = sun.shadow.camera; sun.shadow.mapSize.set(m.mapa, m.mapa); sun.shadow.map?.dispose(); sun.shadow.map = null; sun.shadow.radius = m.maciez; sun.shadow.normalBias = .04;
    Object.assign(c, { left: -m.alcance, right: m.alcance, top: m.alcance, bottom: -m.alcance, near: 1, far: 90 }); c.updateProjectionMatrix(); }
  let L = BASE, rumoAtual = 0; const c1 = new THREE.Color(), DIR = V(0, 0, 0);
  const forca = new URLSearchParams(location.search).get('cen'); window.__cen = forca ? forca.split(',').map(Number) : null;

  let ultimo = '';
  // cen = [i, j, rumo]; cams = posições da câmera no plano (início e fim)
  const poe = (cen, cams) => { const [i, j, rumo] = window.__cen || cen, k = [i, j, rumo, ...cams.flat()].join(); if (k === ultimo) return; ultimo = k;
    const a = rumo * Math.PI / 180; PALCO.rotation.y = a; G.position.set(-i, 0, -j); PALCO.updateMatrixWorld(true); ceu.rotation.y = a + CEU0;
    // livre: em volta de quem atua e nas linhas da câmera até ele, o telão, o zumbi e o bloco
    const inv = G.matrixWorld.clone().invert(), pts = [];
    for (let x = -1.6; x <= 2.2; x += .38) for (let z = -1.7; z <= 1.3; z += .38) pts.push(V(x, .3, z), V(x, 1.4, z));
    for (const c of cams) for (const [x, z] of [[-1.3, -1.1], [-.5, -1.1], [.4, 0], [1.3, .1], [1.2, -2.2], [0, 1]]) for (const y of [.15, 1.2, 2.2]) for (let t = 0; t < 1; t += .06) pts.push(V(...c).lerp(V(x, y, z), t));
    for (const [cx, , cz] of cams) for (let z = 1; z < cz + .4; z += .35) for (let x = -1.2; x <= 1.2; x += .3) pts.push(V(x + .4 + (cx - .4) * z / cz, .1, z));   // chão na frente da lente: item pequeno ali vira um borrão enorme
    pts.forEach(p => p.applyMatrix4(inv));
    PECAS.forEach(({ o, cx }) => { const b = cx.clone().expandByScalar(.2); o.visible = !pts.some(p => b.containsPoint(p)); }); };
  return { poe, telao: () => L.telao.forca,
    luz(cen, doPlano) { MAPA.C.show(); L = doPlano ? soma(BASE, doPlano) : BASE; rumoAtual = (window.__cen || cen)[2];
      const a = (rumoAtual - L.sol.rumo) * Math.PI / 180, h = L.sol.altura * Math.PI / 180;   // a = 0: sol bem atrás da cena; 180: nas costas da câmera
      DIR.set(-Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)); const tras = (1 + Math.cos(a)) / 2, E = L.exposicao;
      hemi.color.set(L.ceu.cor); hemi.groundColor.set(L.ceu.chao); hemi.intensity = L.ceu.forca * E; sun.color.set(L.sol.cor); sun.intensity = L.sol.forca * E;
      ROSTO.color.set(L.rosto.cor); ROSTO.intensity = (L.rosto.forca + L.rosto.contraluz * tras) * E; CONTRA.color.set(L.recorte.cor); CONTRA.intensity = L.recorte.forca * E;
      NEVOA.color.set(L.nevoa.sombra).lerp(c1.set(L.nevoa.sol), tras).multiplyScalar(E); ceu.material.color.setScalar(E * L.abobada.forca); CLARAO.color.setScalar(L.abobada.clarao); NEVOA.near = L.nevoa.de; NEVOA.far = L.nevoa.ate; scene.fog = NEVOA; scene.background.copy(NEVOA.color); },
    sol() { sun.position.copy(sun.target.position).addScaledVector(DIR, 40); },   // depois do motor e do mundo, que põem o sol no lugar deles
    camera() { ceu.position.copy(camP.position); TL.fpCamera(camP); } };
}
