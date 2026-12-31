// longo/mundo.js (kit) — o mundo do vídeo longo em 3D de verdade (25/12, rascunho 3; Bruno: "remova o aspecto de mundo liso/super plano",
// "elementos 2D com textura isométrica DEVEM ser TOTALMENTE removidos"). Lê só o DESENHO DO MAPA da Sandbox (posição de cada coisa) e
// monta: terreno com relevo e lago cavado, chão misturado, capim e mato que balançam, árvores, lavoura em canteiros com as malhas de
// comida do jogo, paredes, cercas, móveis, barracas, galinheiro, cochos. Nenhum sprite isométrico na cena.
import { R, piso, graoCapim, graoTerra, graoAreia, madeira, casca, topoToco, folhas, ruido, reboco, metal, tecido, alambrado, textura, mistura, parede as paredeJogo } from './tex.js';

let THREE, PZ, itemJogo;
const clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t)), sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const ruidoV = (x, z) => { const xi = Math.floor(x), zi = Math.floor(z), fx = sm(x - xi), fz = sm(z - zi), h = (a, b) => R(a * 57.31 + b * 113.97); return lerp(lerp(h(xi, zi), h(xi + 1, zi), fx), lerp(h(xi, zi + 1), h(xi + 1, zi + 1), fx), fz); };
const fbm = (x, z) => ruidoV(x, z) * .55 + ruidoV(x * 2.1 + 7, z * 2.1 + 3) * .3 + ruidoV(x * 4.3 + 17, z * 4.3 + 11) * .15;

export const uT = { value: 0 }, uVento = { value: 1 };   // tempo e vento de tudo que balança
export const ALTURA_PAREDE = 2.45, NIVEL_AGUA = -.1;

// ---------- materiais ----------
const M = {}; const TX = {};
const lam = (map, o = {}) => new THREE.MeshLambertMaterial({ map, ...o });
const cor = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
// folha/capim: sem virar a normal no verso (senão o lado de trás fica preto) e com vento
export function vivo(mat, amp = .06, porAltura = true) {
  mat.onBeforeCompile = sh => { sh.uniforms.uT = uT; sh.uniforms.uVento = uVento;
    sh.vertexShader = 'uniform float uT; uniform float uVento;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wp0 = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wp0 = instanceMatrix * wp0;
      #endif
      wp0 = modelMatrix * wp0;
      float hh = ${porAltura ? 'max(0.0, transformed.y)' : '1.0'};
      float onda = sin(uT * 1.7 + wp0.x * .9 + wp0.z * .55) + .45 * sin(uT * 3.3 + wp0.x * 2.1 + wp0.z * 1.7);
      transformed.x += onda * ${amp.toFixed(4)} * hh * uVento; transformed.z += cos(uT * 1.25 + wp0.z * .8) * ${(amp * .6).toFixed(4)} * hh * uVento;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;'); };
  mat.customProgramCacheKey = () => 'vivo' + amp + porAltura;
  return mat;
}

export async function preparaMateriais() {
  TX.grama = await piso(['blends_natural_01_16', 'blends_natural_01_21', 'blends_natural_01_22', 'blends_natural_01_23'], graoCapim, 1);
  TX.terra = await piso(['blends_natural_01_64', 'blends_natural_01_69', 'blends_natural_01_70', 'blends_natural_01_71'], graoTerra, 40);
  TX.areia = await piso(['blends_natural_01_0'], graoAreia, 80);
  TX.lavrado = await piso(['blends_natural_01_64', 'blends_natural_01_69'], (x, S, n) => { x.fillStyle = 'rgba(25,12,2,.4)'; x.fillRect(0, 0, S, S); graoTerra(x, S, n); }, 120);
  TX.cozinha = await piso(['floors_interior_tilesandwood_01_0'], null, 3, true);
  TX.madeiraPiso = await piso(['floors_interior_tilesandwood_01_42'], null, 5, true);
  // PAREDES DO JOGO (31/12, Klistro: texturas do catálogo): fachada por tipo e a tinta de cada cômodo por dentro
  for (const [mapa, lista] of [['FORA', FORA], ['COMODO', COMODO]]) for (const [k, s] of Object.entries(lista)) M[mapa + ':' + k] = lam(await paredeJogo(s));
  M.tabua = lam(madeira('#8a6a44')); M.tabuaClara = lam(madeira('#b08a5a', { semente: 9 })); M.tabuaEscura = lam(madeira('#5b4028', { semente: 21 }));
  M.velha = lam(madeira('#7b7064', { semente: 33 })); M.vermelha = lam(madeira('#8c3a2e', { semente: 41, tabuas: 6 })); M.pintada = lam(madeira('#e8ddb8', { semente: 55, pregos: false, tabuas: 8 })); M.cozinha = lam(madeira('#6f8676', { semente: 61, pregos: false, tabuas: 7 }));
  M.casca = lam(casca('#55402e')); M.betula = lam(casca('#cfc8b8')); M.toco = lam(topoToco()); M.pinho = lam(casca('#6b4a34'));
  M.reboco = lam(reboco('#d8c7a2')); M.rebocoBege = lam(reboco('#c2ad8a', 30));
  M.metal = lam(metal('#8c9298', .2)); M.ferro = lam(metal('#3d4044', .1)); M.inox = lam(metal('#c3c9ce', 0)); M.esmalte = lam(metal('#e9e5da', .02)); M.sal = lam(ruido('#d8bfae', .3, 5, 128)); M.zinco = lam(metal('#7d858a', .55));
  M.palha = lam(ruido('#c9a84e', .3, 90)); M.pedra = lam(ruido('#8d8a82', .28, 120)); M.tijolo = lam(ruido('#9b5a45', .22, 130));
  M.lona = lam(tecido('#6e6a52'), { side: THREE.DoubleSide }); M.colcha = lam(tecido('#7c3b3b', 'rgba(240,230,200,.35)')); M.lencol = lam(tecido('#e7e1d2')); M.azul = lam(tecido('#3f5f86'));
  M.tapete = lam(tecido('#b49a72', 'rgba(90,60,40,.4)')); M.tapeteAzul = lam(tecido('#4a6d8f', 'rgba(230,230,240,.35)')); M.couro = lam(tecido('#a8794e'), { side: THREE.DoubleSide });
  M.vidro = new THREE.MeshLambertMaterial({ color: '#9fc3d6', transparent: true, opacity: .34, emissive: '#2a4150', side: THREE.DoubleSide, depthWrite: false });
  M.preto = cor('#17181a'); M.brasa = new THREE.MeshBasicMaterial({ color: '#ff7a1f' });
  M.tela = lam(alambrado(), { alphaTest: .4, side: THREE.DoubleSide });
}

// ---------- geometria ----------
export const caixa = (w, h, d, mat, x = 0, y = 0, z = 0, esc = 1) => {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) { const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)); const u = nx > .5 ? p.getZ(i) : p.getX(i), v = ny > .5 ? p.getZ(i) : p.getY(i); uv.setXY(i, u * esc + (x + z) * .37, v * esc + y * .53); }
  const m = new THREE.Mesh(g, mat); m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; return m;
};
export const cil = (r0, r1, h, mat, x = 0, y = 0, z = 0, seg = 14) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), mat); m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; return m; };
const esfera = (r, mat, x, y, z, sy = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat); m.position.set(x, y, z); m.scale.y = sy; m.castShadow = m.receiveShadow = true; return m; };
const grupo = (...f) => { const g = new THREE.Group(); f.flat().forEach(x => x && g.add(x)); return g; };
const entre = (a, b, r, mat, seg = 8) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), mat); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = m.receiveShadow = true; return m; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// junta geometrias (posição, normal, uv, cor) numa só
export function junta(geos) {
  let nv = 0, ni = 0; for (const g of geos) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const comCor = geos.some(g => g.attributes.color), P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), C = comCor ? new Float32Array(nv * 3).fill(1) : null, I = new (nv > 65535 ? Uint32Array : Uint16Array)(ni);
  let v = 0, i = 0; for (const g of geos) { const c = g.attributes.position.count; P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3); if (g.attributes.uv) U.set(g.attributes.uv.array, v * 2); if (C && g.attributes.color) C.set(g.attributes.color.array, v * 3);
    if (g.index) for (let k = 0; k < g.index.count; k++) I[i++] = v + g.index.getX(k); else for (let k = 0; k < c; k++) I[i++] = v + k; v += c; }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(P, 3)); out.setAttribute('normal', new THREE.BufferAttribute(N, 3)); out.setAttribute('uv', new THREE.BufferAttribute(U, 2)); if (C) out.setAttribute('color', new THREE.BufferAttribute(C, 3)); out.setIndex(new THREE.BufferAttribute(I, 1)); return out;
}
// instâncias: lista de {x, y, z, ry, s, sy, rx, rz, cor}
export function instancias(geo, mat, lista, sombra = false) {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, lista.length)), o = new THREE.Object3D(), c = new THREE.Color(); m.count = lista.length;
  lista.forEach((q, i) => { o.position.set(q.x, q.y || 0, q.z); o.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0); o.scale.set(q.s || 1, q.sy || q.s || 1, q.s || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (q.cor) m.setColorAt(i, c.set(q.cor)); });
  m.castShadow = sombra; m.receiveShadow = true; m.frustumCulled = false; return m;
}

// ---------- capim, folhas, plantas ----------
export function touceira(laminas, altura, largura, abre, semente, base = '#2f4714', ponta = '#a5bb4a') {
  const P = [], N = [], C = [], I = []; const c0 = new THREE.Color(base), c1 = new THREE.Color(ponta), c = new THREE.Color(); let v = 0;
  for (let b = 0; b < laminas; b++) { const a = R(semente + b) * 6.283, r = R(semente + b + .3) * abre, h = altura * (.55 + R(semente + b + .6) * .65), cai = .25 + R(semente + b + .9) * .55, dir = a + (R(b + 4) - .5);
    const ox = Math.cos(a) * r, oz = Math.sin(a) * r, lx = -Math.sin(dir) * largura, lz = Math.cos(dir) * largura, seg = 3;
    for (let s = 0; s <= seg; s++) { const t = s / seg, w = 1 - t * .9, cx = ox + Math.cos(dir) * h * cai * t * t, cz = oz + Math.sin(dir) * h * cai * t * t, cy = h * (t - cai * .35 * t * t);
      c.copy(c0).lerp(c1, t ** .8); for (const k of [-1, 1]) { P.push(cx + lx * w * k, cy, cz + lz * w * k); N.push(Math.cos(dir) * .25, 1, Math.sin(dir) * .25); C.push(c.r, c.g, c.b); }
      if (s) { I.push(v - 2, v - 1, v, v - 1, v + 1, v); } v += 2; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); return g;
}
// cartões de folha numa elipsoide; a normal sai do centro da copa (luz de volume, como folhagem de verdade)
function copa(n, rx, ry, rz, lado, semente, cy = 0, cone = false) {
  const geos = []; const q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < n; i++) { let x, y, z; const a = R(semente + i) * 6.283, u = R(semente + i + .31) * 2 - 1, r = .55 + Math.pow(R(semente + i + .62), .5) * .45;
    if (cone) { const h = R(semente + i + .31), raio = (1 - h * .92) * (.65 + r * .35); x = Math.cos(a) * rx * raio; z = Math.sin(a) * rz * raio; y = (h - .5) * 2 * ry; }
    else { const s = Math.sqrt(1 - u * u); x = Math.cos(a) * s * rx * r; y = u * ry * r; z = Math.sin(a) * s * rz * r; }
    const g = new THREE.PlaneGeometry(lado * (.75 + R(i + semente * 3) * .5), lado * (.75 + R(i + semente * 3) * .5));
    e.set((R(i * 7 + semente) - .5) * (cone ? .7 : 2.2) - (cone ? 1.0 : 0), a + Math.PI / 2 + (R(i * 5 + 1) - .5) * 1.4, (R(i * 3 + 2) - .5) * 2, 'YXZ'); g.applyQuaternion(q.setFromEuler(e)); g.translate(x, y + cy, z);
    const N = g.attributes.normal, P = g.attributes.position, C = new Float32Array(P.count * 3); for (let k = 0; k < P.count; k++) { const v = V(P.getX(k) / (rx + .01), (P.getY(k) - cy) / (ry + .01) + .45, P.getZ(k) / (rz + .01)).normalize(); N.setXYZ(k, v.x, v.y, v.z);
      const luz = .62 + .38 * clamp((P.getY(k) - cy + ry) / (2 * ry)) + (R(i + 9) - .5) * .16; C[k * 3] = C[k * 3 + 1] = C[k * 3 + 2] = luz; }
    g.setAttribute('color', new THREE.BufferAttribute(C, 3)); geos.push(g); }
  return junta(geos);
}
const ESPECIE = {
  dogwood: ['#3a6128', '#86a84a', 'folha', '#f4f0e4'], easternredbud: ['#4a6a2a', '#8fae4c', 'folha', '#d2629c'], americanlinden: ['#33591f', '#80a838', 'folha'],
  canadianhemlock: ['#173a20', '#45703a', 'agulha'], virginiapine: ['#1f4224', '#5a7c38', 'agulha'], riverbirch: ['#557f2e', '#aec45c', 'folha'], carolinasilverbell: ['#3f6a28', '#8eb046', 'folha'],
  yellowwood: ['#51752a', '#b4c246', 'folha'], cockspurhawthorn: ['#2f5424', '#6f9234', 'folha', '#b83226'], americanholly: ['#163a1e', '#416c30', 'folha', '#c2261c'], redmaple: ['#355c1e', '#93a832', 'folha'],
};
const PROTO = {};
function especie(esp) {
  if (PROTO[esp]) return PROTO[esp];
  const [c1, c2, forma, flor] = ESPECIE[esp] || ESPECIE.americanlinden, s = Object.keys(ESPECIE).indexOf(esp) * 17 + 3, pinho = forma === 'agulha';
  const H = 6.2, tronco = [], copas = [], flores = [];
  const cg = (a, b, r0, r1, seg = 9) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r1, r0, d.length(), seg, 1); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * d.length() * .7);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); g.translate(a.x + d.x / 2, a.y + d.y / 2, a.z + d.z / 2); return g; };
  if (pinho) { tronco.push(cg(V(0, 0, 0), V(0, H * .97, 0), .2, .03)); copas.push(copa(520, 1.75, H * .41, 1.75, .66, s, H * .56, true)); }
  else {
    tronco.push(cg(V(0, 0, 0), V(.05, H * .36, 0), .24, .16), cg(V(.05, H * .36, 0), V(-.05, H * .66, .04), .16, .06));
    for (let i = 0; i < 4; i++) { const a = i * 1.7 + R(s + i) * 1.2, y0 = H * (.3 + i * .07), p = V(Math.cos(a) * (1 + R(i) * .5), y0 + .9 + R(i + 2) * .6, Math.sin(a) * (1 + R(i) * .5)); tronco.push(cg(V(0, y0, 0), p, .09, .03, 7));
      copas.push(copa(70, .85, .65, .85, .58, s + i * 31, 0).translate(p.x, p.y + .15, p.z)); if (flor) flores.push(copa(14, .9, .6, .9, .34, s + i * 41 + 5, 0).translate(p.x, p.y + .2, p.z)); }
    copas.push(copa(250, 1.7, 1.35, 1.7, .66, s + 111, H * .72)); if (flor) flores.push(copa(56, 1.75, 1.4, 1.75, .34, s + 222, H * .72));
  }
  const raizes = []; for (let i = 0; i < 5; i++) { const a = i * 1.26 + s; raizes.push(cg(V(Math.cos(a) * .48, 0, Math.sin(a) * .48), V(0, .34, 0), .06, .14, 6)); }
  const mf = vivo(lam(folhas(c1, c2, forma, s), { alphaTest: .45, side: THREE.DoubleSide, vertexColors: true }), .004, true);
  return PROTO[esp] = { tronco: junta([...tronco, ...raizes]), matT: esp === 'riverbirch' ? M.betula : pinho ? M.pinho : M.casca, copa: junta(copas), matC: mf,
    flor: flores.length ? junta(flores) : null, matF: flor ? vivo(lam(folhas(flor, flor === '#f4f0e4' ? '#ffffff' : mistura(flor, '#ffffff', .25), flor === '#b83226' || flor === '#c2261c' ? 'folha' : 'flor', s + 7), { alphaTest: .45, side: THREE.DoubleSide, emissive: flor, emissiveIntensity: .08 }), .004, true) : null };
}
// árvores de uma lista {x, z, esp, s, ry}: instâncias por espécie + troncos para a colisão
export function arvores(lista, raiz, colisores, altura = () => 0) {
  const por = {}; for (const a of lista) (por[ESPECIE[a.esp] ? a.esp : 'americanlinden'] ||= []).push(a);
  for (const [esp, l] of Object.entries(por)) { const p = especie(esp), q = l.map(a => ({ x: a.x, y: altura(a.x, a.z) - .05, z: a.z, ry: a.ry ?? R(a.x * 3 + a.z) * 6.28, s: a.s || 1 }));
    raiz.add(instancias(p.tronco, p.matT, q, true), instancias(p.copa, p.matC, q, true)); if (p.flor) raiz.add(instancias(p.flor, p.matF, q, false)); }
  if (colisores) for (const a of lista) if (a.solido !== false) colisores.add(cil(.24 * (a.s || 1), .2 * (a.s || 1), 2.4 * (a.s || 1), M.casca, a.x, 0, a.z, 8));
}

// ---------- lavoura ----------
const PLANTA = {};
export function mats() {
  if (PLANTA.ok) return PLANTA; const f = (a, b, forma, s, amp = .03) => vivo(lam(folhas(a, b, forma, s), { alphaTest: .45, side: THREE.DoubleSide, vertexColors: true }), amp);
  PLANTA.folhaBatata = f('#2f5c22', '#74a13c', 'folha', 61); PLANTA.folhaTomate = f('#2a5220', '#5f8f32', 'folha', 77); PLANTA.folhaMoranga = f('#2d5a24', '#6fa044', 'folha', 91);
  PLANTA.folhaCenoura = f('#3b7a2a', '#8cc04a', 'agulha', 13); PLANTA.florBranca = vivo(lam(folhas('#e9e6da', '#ffffff', 'flor', 4), { alphaTest: .45, side: THREE.DoubleSide, emissive: '#555550' }), .03);
  PLANTA.capim = vivo(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), .28); PLANTA.ok = true; return PLANTA;
}
// folha larga (repolho, abóbora, milho): tira curva com nervura
function folhaLarga(comp, larg, sobe, cai, cor0, cor1) {
  const P = [], N = [], C = [], I = [], seg = 6, a = new THREE.Color(cor0), b = new THREE.Color(cor1), c = new THREE.Color(); let v = 0;
  for (let s = 0; s <= seg; s++) { const t = s / seg, w = larg * Math.sin(Math.PI * (.08 + t * .9)) , x = comp * t, y = sobe * Math.sin(t * Math.PI * .75) - cai * t * t;
    for (const [k, dy] of [[-1, larg * .22], [0, 0], [1, larg * .22]]) { c.copy(a).lerp(b, t * .7 + (k ? .25 : 0)); if (!k) c.lerp(new THREE.Color('#d9e6b0'), .45); P.push(x, y + dy * Math.sin(Math.PI * t), k * w / 2); N.push(-.25 * Math.cos(t * 3), 1, k * .3); C.push(c.r, c.g, c.b); }
    if (s) for (const k of [0, 1]) I.push(v - 3 + k, v - 2 + k, v + k, v - 2 + k, v + 1 + k, v + k); v += 3; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
export const roseta = (n, comp, larg, sobe, cai, c0, c1, s = 0) => junta(Array.from({ length: n }, (_, i) => { const g = folhaLarga(comp * (.8 + R(s + i) * .35), larg, sobe * (.7 + R(s + i + .5) * .7), cai, c0, c1); g.rotateY(i * 2.39996 + R(s) * 6); return g; }));
// lavoura de um conjunto de ladrilhos: {x, z, c: cultura}
export function lavoura(tiles, raiz) {
  const P = mats(), mLarga = vivo(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), .012);
  const lotes = {}; const poe = (chave, geo, mat, q) => (lotes[chave] ||= { geo, mat, l: [] }).l.push(q);
  const G = {
    batata: copa(34, .24, .2, .24, .2, 3, .2), tomate: copa(46, .26, .4, .26, .2, 5, .48), moranga: copa(20, .34, .1, .34, .26, 8, .12), cenoura: copa(22, .14, .2, .14, .2, 9, .2), flor: copa(6, .2, .08, .2, .09, 11, .36),
    repolho: roseta(11, .34, .26, .14, .06, '#4f8a3a', '#a8cf7a', 3), abobora: roseta(7, .5, .4, .2, .12, '#2f6b28', '#78a844', 9), milhoFolha: roseta(3, .55, .09, .3, .38, '#4d7f2a', '#c2cf62', 21),
    talo: new THREE.CylinderGeometry(.018, .03, 1.5, 6).translate(0, .75, 0), trigo: touceira(46, .72, .007, .12, 71, '#8a7a34', '#e8cf72'), grao: new THREE.SphereGeometry(.02, 6, 5).scale(1, 2.6, 1),
    estaca: new THREE.CylinderGeometry(.014, .018, .95, 6).translate(0, .47, 0),
  };
  const canteiros = {};
  for (const t of tiles) {
    (canteiros[t.z + '|' + t.c] ||= []).push(t.x);
    const n = t.c === 'Pumpkin' ? 1 : t.c === 'Corn' ? 3 : t.c === 'Wheat' ? 6 : t.c === 'Carrots' ? 4 : 2;
    for (let k = 0; k < n; k++) {
      const s = t.x * 31 + t.z * 7 + k * 3, x = t.x + (n === 1 ? .5 : (k + .5) / n + (R(s) - .5) * .12), z = t.z + .5 + (R(s + 1) - .5) * (t.c === 'Wheat' ? .55 : .24), ry = R(s + 2) * 6.28, e = .85 + R(s + 3) * .3, y = .07;
      if (t.c === 'Potatoes') { poe('batata', G.batata, P.folhaBatata, { x, y, z, ry, s: e }); if (R(s + 4) > .5) poe('flor', G.flor, P.florBranca, { x, y, z, ry, s: e }); }
      else if (t.c === 'Tomato') { poe('tomate', G.tomate, P.folhaTomate, { x, y, z, ry, s: e }); poe('estaca', G.estaca, M.tabuaClara, { x: x + .05, y, z, s: 1 });
        for (let f = 0; f < 5; f++) poe('tom', 'tomato_ground', null, { x: x + Math.cos(f * 1.9 + ry) * .2 * e, y: y + .24 + R(s + f) * .4, z: z + Math.sin(f * 1.9 + ry) * .2 * e, ry: f, lado: .085 }); }
      else if (t.c === 'Cabbages') { poe('repolho', G.repolho, mLarga, { x, y, z, ry, s: e }); poe('cab', 'cabbage_ground', null, { x, y: y + .02, z, ry, lado: .27 * e }); }
      else if (t.c === 'Carrots') { poe('cenoura', G.cenoura, P.folhaCenoura, { x, y: y - .02, z, ry, s: e }); poe('cen', 'carrots_ground', null, { x: x + .02, y: y - .045, z, ry, lado: .15 }); }
      else if (t.c === 'Strawberryplant') { poe('mor', G.moranga, P.folhaMoranga, { x, y, z, ry, s: e * .8 }); if (R(s + 5) > .4) poe('morF', G.flor, P.florBranca, { x, y: y - .2, z, ry, s: e * .7 });
        for (let f = 0; f < 3; f++) poe('frm', 'strewberry', null, { x: x + Math.cos(f * 2.3 + ry) * .26, y: y + .03, z: z + Math.sin(f * 2.3 + ry) * .26, ry: f, lado: .075 }); }
      else if (t.c === 'Pumpkin') { poe('abobora', G.abobora, mLarga, { x, y, z, ry, s: e }); poe('pk', 'pumpkin_ground', null, { x: x + (R(s + 6) - .5) * .3, y, z: z + (R(s + 7) - .5) * .25, ry, lado: .34 * e }); }
      else if (t.c === 'Corn') { poe('talo', G.talo, cor('#6f8a36'), { x, y, z, s: e }); for (let f = 0; f < 4; f++) poe('milhoF', G.milhoFolha, mLarga, { x, y: y + .2 + f * .3 * e, z, ry: ry + f * 1.3, s: e * (1 - f * .08) });
        poe('espiga', 'corn_ground', null, { x: x + Math.cos(ry) * .07, y: y + .75 * e, z: z + Math.sin(ry) * .07, ry, lado: .22, rz: 1.25 }); }
      else if (t.c === 'Wheat') poe('trigo', G.trigo, P.capim, { x, y: .05, z, ry, s: e });
    }
    // canteiro de terra lavrada, arredondado
  }
  // canteiros (um por linha contínua)
  const matTerra = lam(TX.lavrado);
  for (const [k, xs] of Object.entries(canteiros)) { const z = Number(k.split('|')[0]); xs.sort((a, b) => a - b); let ini = xs[0], ant = xs[0];
    const faz = (a, b) => { const comp = b - a + 1, g = new THREE.CylinderGeometry(.42, .42, comp, 14, Math.max(1, comp * 3), false, 0, Math.PI); g.rotateZ(Math.PI / 2); g.rotateX(0); const p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) { let yy = p.getY(i), zz = p.getZ(i); const xx = p.getX(i); if (yy < 0) yy = 0; yy = yy * .2 * (1 + .25 * (ruidoV(xx * 3, zz * 5 + z) - .5)); p.setXYZ(i, xx, yy, zz); uv.setXY(i, (a + comp / 2 + xx) / 3, zz / 3); } g.computeVertexNormals();
      const m = new THREE.Mesh(g, matTerra); m.position.set(a + comp / 2, .002, z + .5); m.receiveShadow = true; raiz.add(m); };
    for (let i = 1; i <= xs.length; i++) { if (xs[i] === ant + 1) { ant = xs[i]; continue; } faz(ini, ant); ini = ant = xs[i]; } }
  // frutos: malha do jogo, instanciada
  for (const [k, lt] of Object.entries(lotes)) {
    if (typeof lt.geo === 'string') { if (!PZ.hasMesh(lt.geo)) continue; const base = itemJogo(lt.geo, 1); base.updateMatrixWorld(true); const partes = []; base.traverse(o => { if (o.isMesh) partes.push(o); });
      for (const o of partes) { const geo = o.geometry.clone().applyMatrix4(o.matrixWorld); const mat = new THREE.MeshLambertMaterial({ map: o.material.map, alphaTest: .4, side: THREE.DoubleSide }); raiz.add(instancias(geo, mat, lt.l.map(q => ({ ...q, s: q.lado })), true)); } }
    else raiz.add(instancias(lt.geo, lt.mat, lt.l, k !== 'flor' && k !== 'morF'));
  }
}

// mato no quadrado plantado: touceiras e folhas largas (a placa isométrica saiu)
export function mato(x, z) {
  const P = mats(), t = touceira(22, .42, .02, .16, 91, '#3f5a18', '#c2c85e'), fol = roseta(9, .24, .14, .17, .05, '#4a6a1e', '#a9bc4a', 7), L = [], F = [];
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .08 + (i % 4) * .09; (i % 3 ? L : F).push({ x: x + Math.cos(a) * r, y: 0, z: z + Math.sin(a) * r, ry: a, s: .7 + (i % 3) * .22 }); }
  return grupo(instancias(t, P.capim, L), instancias(fol, P.capim, F));
}

// gancho de abate: dois esteios, travessa, mãos-francesas, corda e gancho de ferro (a placa isométrica do pátio saiu)
export function gancho(cx, cz, topo, meia = .95) {
  const f = [];
  for (const s of [-1, 1]) { f.push(caixa(.17, topo + .18, .17, M.tabuaEscura, cx + s * meia, 0, cz), caixa(.26, .1, .5, M.velha, cx + s * meia, 0, cz), entre(V(cx + s * meia, topo - .45, cz), V(cx + s * (meia - .45), topo + .04, cz), .045, M.tabua)); }
  f.push(caixa(meia * 2 + .42, .18, .2, M.tabuaEscura, cx, topo, cz), cil(.018, .018, .16, M.corda || M.velha, cx, topo - .15, cz, 6), cil(.045, .045, .05, M.ferro, cx, topo - .18, cz, 8));
  return grupo(f);
}

// ---------- paredes e cercas ----------
// fachada de cada tipo de parede do mapa (sprite do jogo) e a tinta de dentro pelo piso do cômodo
const FORA = { siding: 'walls_exterior_house_01_4', tijolo: 'walls_exterior_house_02_0', reboco_creme: 'walls_exterior_house_02_5', bege: 'walls_interior_house_01_52', azul_claro: 'walls_interior_house_02_4', verde_claro: 'walls_interior_house_02_0', laranja_claro: 'walls_interior_house_03_0', azulejo_azul: 'walls_interior_house_02_32', branca_rodape: 'walls_interior_house_02_49' };
const COMODO = { cozinha: 'walls_interior_house_02_49', carpete_marrom: 'walls_interior_house_01_36', madeira: 'walls_interior_house_01_52', carpete_azul: 'walls_interior_house_02_52', azulejo_branco: 'walls_interior_house_02_0' };
// painel do jogo: a textura anda ao longo da parede (1 por ladrilho) e sobe 1 andar
function vestir(m, p, H) { const g = m.geometry, q = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) { const lado = Math.abs(n.getX(i)) > .5; uv.setXY(i, lado ? q.getZ(i) + m.position.z : q.getX(i) + m.position.x, (q.getY(i) + m.position.y) / H); } return m; }
export function paredes(lista, raiz, solidos, pisos = []) {
  const H = ALTURA_PAREDE, postes = new Set(), chao = new Map(pisos.filter(q => !q.andar).map(q => [q.x + ',' + q.z, q.tex]));
  for (const p of lista) {
    const g = new THREE.Group(), cerca = /^cerca/.test(p.tex);
    g.position.set(p.x, 0, p.z); if (p.lado === 'o') g.rotation.y = -Math.PI / 2;   // no grupo, a parede corre de x=0 a x=1 em z=0
    g.userData.uid = 'parede_' + p.tex;
    if (cerca) {
      const chave = (x, z) => x + ',' + z, a = [p.x, p.z], b = p.lado === 'o' ? [p.x, p.z + 1] : [p.x + 1, p.z];
      for (const [x, z] of [a, b]) if (!postes.has(chave(x, z))) { postes.add(chave(x, z)); const h = p.tex === 'cerca_tela' ? 1.15 : 1.05;
        const poste = p.tex === 'cerca_tela' ? cil(.035, .035, h, M.metal, x, 0, z, 8) : p.tex === 'cerca_arame' ? cil(.065, .05, h, M.casca, x, 0, z, 7) : caixa(.12, h, .12, M.velha, x, 0, z);
        poste.rotation.z = (R(x * 7 + z) - .5) * .05; poste.userData.uid = 'mourao'; raiz.add(poste); solidos.add(poste.clone()); }
      if (p.tex === 'cerca_arame') for (const y of [.35, .62, .9]) g.add(entre(V(0, y, 0), V(.5, y - .025, 0), .006, M.ferro, 5), entre(V(.5, y - .025, 0), V(1, y, 0), .006, M.ferro, 5));
      else if (p.tex === 'cerca_tela') { const geo = new THREE.PlaneGeometry(1, .95); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.6, uv.getY(i) * 1.5); const m = new THREE.Mesh(geo, M.tela); m.position.set(.5, .57, 0); m.castShadow = true; g.add(m, entre(V(0, 1.06, 0), V(1, 1.06, 0), .022, M.metal)); }
      else if (p.tex === 'cerca_madeira') for (const y of [.34, .7]) { const t = caixa(1.02, .14, .035, M.tabua, .5, y, .06); t.rotation.z = (R(p.x * 3 + p.z + y) - .5) * .03; g.add(t); }
      else { for (const y of [.28, .72]) g.add(caixa(1.0, .07, .04, M.velha, .5, y, 0));
        for (let i = 0; i < 5; i++) { const s = p.x * 11 + p.z * 3 + i, t = caixa(.09, .82 + R(s) * .2, .025, M.velha, .1 + i * .2, .04, .035); t.rotation.z = (R(s + 1) - .5) * .09; g.add(t); } }
    } else {
      const mat = p.tex === 'tora' ? M.casca : p.tex === 'siding' ? M.pintada : p.tex === 'tabua_vermelha' ? M.vermelha : p.tex === 'amarelo_claro' ? M.reboco : M.rebocoBege;
      const trecho = (x0, x1, y0, y1) => {
        if (p.tex === 'tora') { const n = Math.round((y1 - y0) / .21); for (let i = 0; i < n; i++) { const t = cil(.112, .112, x1 - x0 + (x0 === 0 ? .1 : 0), M.casca, 0, 0, 0, 10); t.rotation.z = Math.PI / 2; t.position.set((x0 + x1) / 2, y0 + (i + .5) * (y1 - y0) / n, 0); g.add(t); if (x0 === 0) { const c = new THREE.Mesh(new THREE.CircleGeometry(.11, 10), M.toco); c.position.set(-.052, t.position.y, 0); c.rotation.y = -Math.PI / 2; g.add(c); } } }
        else if (fora) g.add(vestir(caixa(x1 - x0, y1 - y0, .14, faces, (x0 + x1) / 2, y0, 0), p, H));
        else g.add(caixa(x1 - x0, y1 - y0, .14, mat, (x0 + x1) / 2, y0, 0, .8));
      };
      // face +z e -z da caixa: por dentro leva a tinta do cômodo, por fora a fachada
      const fora = M['FORA:' + p.tex], dentro = (x, z) => M['COMODO:' + chao.get(x + ',' + z)];
      const faces = fora && [fora, fora, fora, fora, (p.lado === 'o' ? dentro(p.x - 1, p.z) : dentro(p.x, p.z)) || fora, (p.lado === 'o' ? dentro(p.x, p.z) : dentro(p.x, p.z - 1)) || fora];
      if (p.abertura === 'janela') { trecho(0, .18, 0, H); trecho(.82, 1, 0, H); trecho(.18, .82, 0, .92); trecho(.18, .82, 1.92, H);
        g.add(caixa(.72, .07, .2, M.tabua, .5, .9, 0), caixa(.72, .07, .18, M.tabua, .5, 1.9, 0), caixa(.05, 1.0, .18, M.tabua, .2, .92, 0), caixa(.05, 1.0, .18, M.tabua, .8, .92, 0), caixa(.62, .03, .03, M.tabua, .5, 1.42, 0), caixa(.03, 1.0, .03, M.tabua, .5, .92, 0));
        const v = new THREE.Mesh(new THREE.PlaneGeometry(.6, .96), M.vidro); v.position.set(.5, 1.42, 0); g.add(v); }
      else if (p.abertura === 'porta') { trecho(0, .1, 0, H); trecho(.9, 1, 0, H); trecho(.1, .9, 2.1, H); g.add(caixa(.06, 2.1, .18, M.tabuaEscura, .12, 0, 0), caixa(.06, 2.1, .18, M.tabuaEscura, .88, 0, 0), caixa(.82, .07, .18, M.tabuaEscura, .5, 2.07, 0)); }
      else trecho(0, 1, 0, H);
      if (p.tex !== 'tora') g.add(caixa(1.0, .09, .18, M.tabuaEscura, .5, H, 0), caixa(1.0, .1, .165, M.tabuaEscura, .5, 0, 0));
      else g.add(caixa(1.06, .08, .24, M.tabuaEscura, .5, H, 0));
    }
    raiz.add(g); if (!cerca) solidos.add(g.clone());
  }
}

// mesa rústica do acampamento (tampo em y = h)
export function mesaRustica(x, z, w = 1.15, d = .75, h = .78) { const g = grupo(mesa(w, d, h, M.tabua)); g.position.set(x, 0, z); return g; }

// a cozinha da casa: cada enfeite é um trecho "parede_decor" (some junto com a parede quando a câmera precisa passar); O = canto do mapa
export function decoraCozinha(raiz) {
  const seg = (x, z, lado, ...f) => { const g = grupo(...f); g.position.set(x, 0, z); if (lado === 'o') g.rotation.y = -Math.PI / 2; g.userData.uid = 'parede_decor'; raiz.add(g); return g; };
  const pote = (x, y, z, k) => [cil(.062, .062, .15, [M.tijolo, M.palha, M.cozinha, M.vermelha][k % 4], x, y, z, 14), cil(.066, .066, .026, M.ferro, x, y + .15, z, 14)];
  const prateleira = (y, k) => [caixa(.96, .045, .24, M.tabuaEscura, .5, y, .19), caixa(.04, .15, .16, M.tabuaEscura, .12, y - .15, .15), caixa(.04, .15, .16, M.tabuaEscura, .88, y - .15, .15), ...[.17, .38, .6, .82].flatMap((x, i) => pote(x, y + .045, .18, i + k))];
  seg(9, 2, 'n', prateleira(1.46, 0), prateleira(1.94, 2));
  seg(10, 2, 'n', prateleira(1.62, 1), caixa(.34, .46, .03, M.pintada, .5, 1.95, .09), caixa(.34, .1, .035, M.vermelha, .5, 2.31, .09));
  const panela = (x, r) => [cil(.006, .006, .16, M.ferro, x, 1.6, .15, 6), (() => { const c = cil(r, r * .86, .06, M.ferro, 0, 0, 0, 20); c.rotation.x = Math.PI / 2; c.position.set(x, 1.6 - r, .12); return c; })()];
  seg(11, 2, 'n', caixa(.92, .03, .03, M.inox, .5, 1.75, .15), panela(.24, .13), panela(.55, .1), cil(.008, .008, .34, M.inox, .8, 1.4, .15, 6), esfera(.045, M.inox, .8, 1.4, .15, .6));
  // cortina na janela da pia
  seg(12, 2, 'n', entre(V(.08, 2.04, .13), V(.92, 2.04, .13), .014, M.ferro), ...[.16, .84].flatMap(x => [0, 1, 2].map(i => caixa(.052, 1.06 - i * .02, .024, M.colcha, x + (i - 1) * .046, .98 + i * .02, .12 + (i % 2) * .02))), caixa(.8, .14, .03, M.colcha, .5, 1.9, .13), ...pote(.34, .935, .1, 1));
  seg(13, 2, 'n', (() => { const c = cil(.17, .17, .045, M.esmalte, 0, 0, 0, 24); c.rotation.x = Math.PI / 2; c.position.set(.5, 2.14, .1); return c; })(), (() => { const t = new THREE.Mesh(new THREE.TorusGeometry(.17, .022, 8, 28), M.ferro); t.position.set(.5, 2.14, .125); return t; })(), entre(V(.5, 2.14, .13), V(.5, 2.26, .13), .008, M.preto), entre(V(.5, 2.14, .13), V(.58, 2.1, .13), .008, M.preto));
  // parede do lado (o lado de dentro dela é -z no grupo)
  seg(8, 2, 'o', ...[0, 1].flatMap(k => [caixa(.8, .045, .22, M.tabuaEscura, .55, 1.4 + k * .46, -.18), ...[.28, .52, .78].flatMap((x, i) => pote(x, 1.445 + k * .46, -.18, i + k + 1))]));
  seg(8, 3, 'o', caixa(.42, .52, .03, M.esmalte, .5, 1.25, -.09), caixa(.42, .12, .035, M.vermelha, .5, 1.65, -.09));
  // chão: tapete, saco de mantimento e vassoura no canto
  const solto = (...f) => { const g = grupo(...f); g.userData.uid = 'enfeite'; raiz.add(g); return g; };
  solto(caixa(2.3, .012, .82, M.colcha, 11.0, .012, 3.72, 1.6), caixa(2.42, .008, .94, M.lencol, 11.0, .011, 3.72, 1.6));
  solto(cil(.21, .17, .46, M.lona, 8.42, 0, 2.42, 12), esfera(.17, M.lona, 8.42, .48, 2.42, .7), cil(.05, .08, .09, M.lona, 8.42, .56, 2.42, 8));
  solto(entre(V(8.3, .18, 3.05), V(8.1, 1.4, 3.0), .018, M.tabua), caixa(.1, .2, .3, M.palha, 8.32, 0, 3.05));
}

// ---------- móveis e peças (frente = +z, base no chão, centrado) ----------
const pe4 = (w, d, h, mat, e = .07) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => caixa(e, h, e, mat, a * (w / 2 - e), 0, b * (d / 2 - e)));
const puxador = (x, y, z, vert = false) => caixa(vert ? .025 : .12, vert ? .14 : .025, .03, M.ferro, x, y, z);
const armario = (w, h, d, mat, portas = 2, gavetas = 0) => { const f = [caixa(w, h, d, mat), caixa(w + .06, .05, d + .05, M.tabuaEscura, 0, h, .01)]; const util = h - .1;
  if (gavetas) for (let i = 0; i < gavetas; i++) { const y = .07 + i * util / gavetas; f.push(caixa(w - .09, util / gavetas - .035, .025, mat, 0, y, d / 2 + .006, 1.7), puxador(0, y + util / gavetas / 2, d / 2 + .03)); }
  else for (let i = 0; i < portas; i++) { const pw = (w - .08) / portas, x = -w / 2 + .04 + pw * (i + .5); f.push(caixa(pw - .025, util, .025, mat, x, .06, d / 2 + .006, 1.7), puxador(x + (i % 2 ? -1 : 1) * (pw / 2 - .07), h * .55, d / 2 + .03, true)); }
  return f; };
const barril = (mat, r = .34, h = .9) => { const g = new THREE.CylinderGeometry(r, r, h, 20, 6, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .13 * Math.cos(p.getY(i) / h * Math.PI); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.position.y = h / 2; m.castShadow = m.receiveShadow = true; const aro = y => { const t = new THREE.Mesh(new THREE.TorusGeometry(r * (1 + .13 * Math.cos((y / h - .5) * Math.PI)) + .004, .016, 6, 24), M.ferro); t.rotation.x = Math.PI / 2; t.position.y = y; return t; };
  const tampa = new THREE.Mesh(new THREE.CircleGeometry(r * 1.02, 20), M.tabuaEscura); tampa.rotation.x = -Math.PI / 2; tampa.position.y = h - .1; return [m, tampa, aro(.09), aro(h * .36), aro(h * .68), aro(h - .03)]; };
const composteiraCaixa = () => { const f = []; for (const [x, z, ry] of [[0, -.42, 0], [0, .42, 0], [-.42, 0, 1], [.42, 0, 1]]) for (let i = 0; i < 5; i++) { if (z > 0 && i > 2) continue; const t = caixa(.88, .14, .045, M.velha, x, .04 + i * .18, z); t.rotation.y = ry * Math.PI / 2; f.push(t); }
  for (const x of [-.43, .43]) for (const z of [-.43, .43]) f.push(caixa(.09, .98, .09, M.tabuaEscura, x, 0, z)); const t = esfera(.42, lam(TX.lavrado), 0, .3, 0, .55); f.push(t);
  for (let i = 0; i < 40; i++) { const s = caixa(.05 + R(i) * .09, .012, .02, i % 3 ? M.palha : cor('#4a6b22'), (R(i + 1) - .5) * .6, .5 + R(i + 2) * .03, (R(i + 3) - .5) * .6); s.rotation.y = R(i + 4) * 6; f.push(s); } return f; };
const banco = (w, mat = M.tabua) => [caixa(w - .1, .07, .42, mat, 0, .44, 0), ...pe4(w - .12, .4, .44, M.tabuaEscura, .08), caixa(w - .1, .26, .05, mat, 0, .68, -.19), caixa(.07, .5, .05, M.tabuaEscura, -(w / 2 - .14), .46, -.19), caixa(.07, .5, .05, M.tabuaEscura, w / 2 - .14, .46, -.19)];
const mesa = (w, d, h = .76, mat = M.tabuaClara) => [caixa(w - .1, .07, d - .1, mat, 0, h - .07, 0), ...pe4(w - .14, d - .14, h - .07, M.tabua, .08), caixa(w - .24, .09, .03, M.tabua, 0, h - .18, d / 2 - .12), caixa(w - .24, .09, .03, M.tabua, 0, h - .18, -d / 2 + .12)];
const cadeira = (mat = M.tabua) => [caixa(.46, .06, .46, mat, 0, .45, 0), ...pe4(.46, .46, .45, mat, .055), caixa(.46, .2, .045, mat, 0, .82, -.21), caixa(.46, .09, .045, mat, 0, .64, -.21), caixa(.055, .6, .055, mat, -.2, .47, -.2), caixa(.055, .6, .055, mat, .2, .47, -.2)];
const sofa = (w) => [caixa(w - .06, .3, .78, M.azul, 0, .12, 0, 2), caixa(w - .06, .5, .22, M.azul, 0, .42, -.28, 2), caixa(.18, .28, .78, M.azul, -(w / 2 - .12), .42, 0, 2), caixa(.18, .28, .78, M.azul, w / 2 - .12, .42, 0, 2), ...pe4(w - .1, .72, .12, M.tabuaEscura, .09),
  ...Array.from({ length: Math.max(1, Math.round(w) ) }, (_, i, ) => caixa((w - .44) / Math.max(1, Math.round(w)) - .02, .13, .52, M.azul, -(w - .44) / 2 + (w - .44) / Math.max(1, Math.round(w)) * (i + .5), .42, .08, 2))];
const cama = (w, d) => [caixa(w - .08, .26, d - .06, M.tabuaEscura, 0, .12, 0), ...pe4(w - .08, d - .06, .12, M.tabuaEscura, .09), caixa(w - .14, .18, d - .14, M.lencol, 0, .38, 0), caixa(w - .12, .05, (d - .14) * .68, M.colcha, 0, .55, (d - .14) * .16, 1.5), caixa(w - .34, .11, .34, M.lencol, 0, .56, -d / 2 + .3), caixa(w - .06, .72, .08, M.tabua, 0, .18, -d / 2 + .05)];
function movel(nome, w, d) {
  const s = nome.replace('movel.', '');
  if (/fixtures_counters/.test(s)) return armario(.98, .9, .74, M.cozinha, 2);
  if (/fixtures_sinks/.test(s)) return [...armario(.98, .9, .74, M.cozinha, 2), caixa(.6, .03, .46, M.inox, 0, .945, .04), caixa(.5, .02, .36, M.ferro, 0, .965, .04), cil(.022, .022, .24, M.inox, 0, .95, -.24), entre(V(0, 1.19, -.24), V(0, 1.19, -.06), .02, M.inox), cil(.018, .018, .06, M.inox, 0, 1.13, -.06), cil(.02, .02, .08, M.inox, -.12, .97, -.24), cil(.02, .02, .08, M.inox, .12, .97, -.24)];
  if (/appliances_cooking/.test(s)) { const f = [caixa(.86, .9, .72, M.esmalte), caixa(.88, .045, .74, M.ferro, 0, .9, 0), caixa(.86, .34, .08, M.esmalte, 0, .945, -.32), caixa(.66, .44, .03, M.esmalte, 0, .2, .37), caixa(.46, .24, .02, M.preto, 0, .3, .388), caixa(.6, .03, .05, M.inox, 0, .66, .4)];
    for (const [x, z] of [[-.2, -.14], [.2, -.14], [-.2, .18], [.2, .18]]) { const q = new THREE.Mesh(new THREE.TorusGeometry(.1, .018, 8, 22), M.preto); q.rotation.x = Math.PI / 2; q.position.set(x, .955, z); f.push(q, cil(.035, .035, .012, M.ferro, x, .945, z)); }
    for (let i = 0; i < 4; i++) { const k = cil(.03, .03, .035, M.preto, 0, 0, 0, 12); k.rotation.x = Math.PI / 2; k.position.set(-.27 + i * .18, 1.13, -.27); f.push(k); } return f; }
  if (/refrigeration/.test(s)) return [caixa(.82, 1.86, .7, M.esmalte), caixa(.8, .56, .03, M.esmalte, 0, 1.27, .365), caixa(.8, 1.18, .03, M.esmalte, 0, .06, .365), caixa(.8, .012, .035, M.ferro, 0, 1.25, .365), puxador(.3, 1.5, .41, true), puxador(.3, .9, .41, true), caixa(.82, .05, .71, M.inox, 0, 1.86, 0), caixa(.14, .1, .005, cor('#d8a52c'), -.2, 1.55, .383), caixa(.12, .16, .005, cor('#e9e4d2'), .02, .92, .383)];
  if (/bedding/.test(s)) return cama(w, d);
  if (/furniture_storage_01_52/.test(s)) return [caixa(.6, .06, .52, M.tabua, 0, .56, 0), ...pe4(.58, .5, .56, M.tabuaEscura, .05), caixa(.5, .14, .46, M.tabua, 0, .42, 0), puxador(0, .49, .25)];
  if (/furniture_storage_02_42/.test(s)) return armario(w - .1, 2.0, .6, M.tabuaClara, 4);
  if (/furniture_storage|shelving_01/.test(s)) return /shelving/.test(s) ? estante() : armario(.86, .96, .54, /01_9/.test(s) ? M.esmalte : M.tabuaClara, 2, 3);
  if (/carpentry_02_64/.test(s)) return estante();
  if (/rugs/.test(s)) return [caixa(w - .08, .018, d - .08, /_5$/.test(s) ? M.tapeteAzul : M.tapete, 0, .006, 0)];
  if (/carpentry_01_44|seating_indoor_02/.test(s)) return cadeira(/_02_/.test(s) ? M.vermelha : M.tabua);
  if (/carpentry_01_32|tables_high|carpentry_01_24/.test(s)) return mesa(w, d, .78);
  if (/tables_low/.test(s)) return mesa(w, d, .42, M.tabuaEscura);
  if (/crafted_02_92/.test(s)) return [cil(.2, .2, .07, M.toco, 0, .36, 0), ...[0, 2.1, 4.2].map(a => entre(V(Math.cos(a) * .2, 0, Math.sin(a) * .2), V(Math.cos(a) * .1, .37, Math.sin(a) * .1), .032, M.casca))];
  if (/crafted_02_58/.test(s)) { const t = cil(.2, .2, w - .16, M.casca, 0, 0, 0, 16); t.rotation.z = Math.PI / 2; t.position.y = .36; const tampas = [-1, 1].map(k => { const c = new THREE.Mesh(new THREE.CircleGeometry(.2, 16), M.toco); c.position.set(k * (w - .16) / 2 + k * .002, .36, 0); c.rotation.y = k * Math.PI / 2; return c; });
    return [t, ...tampas, cil(.13, .12, .18, M.casca, -(w / 2 - .4), 0, 0), cil(.13, .12, .18, M.casca, w / 2 - .4, 0, 0)]; }
  if (/seating_outdoor_01_25/.test(s)) return [caixa(.6, .05, .7, M.colcha, 0, .28, .14), caixa(.6, .72, .05, M.colcha, 0, .3, -.3), ...pe4(.64, .9, .3, M.tabuaClara, .05), entre(V(-.32, .3, -.3), V(-.32, .5, .4), .025, M.tabuaClara), entre(V(.32, .3, -.3), V(.32, .5, .4), .025, M.tabuaClara)];
  if (/seating_outdoor/.test(s)) return banco(w);
  if (/seating_indoor_03_33|seating_indoor_03_25/.test(s)) return sofa(w);
  if (/television/.test(s)) return [caixa(.66, .48, .42, M.tabuaEscura), caixa(.46, .36, .02, cor('#24343a', { emissive: '#0e1a20' }), -.07, .06, .212), cil(.025, .025, .03, M.inox, .24, .34, .22, 10), entre(V(0, .48, 0), V(-.22, .86, -.05), .008, M.inox), entre(V(0, .48, 0), V(.22, .86, -.05), .008, M.inox)];
  if (/vegetation_indoor/.test(s)) return [cil(.15, .2, .34, M.tijolo), ...Array.from({ length: 14 }, (_, i) => { const a = i * 2.4; return entre(V(0, .34, 0), V(Math.cos(a) * (.18 + R(i) * .2), .8 + R(i + 1) * .5, Math.sin(a) * (.18 + R(i) * .2)), .018, cor(i % 2 ? '#3d7a35' : '#5c9a3e'), 5); })];
  if (/carpentry_02_52|carpentry_02_54/.test(s)) return barril(M.tabua);
  if (/crafted_05_73/.test(s)) return barril(M.tabuaEscura, .36, .68);
  if (/crafted_05_76/.test(s)) return [...[-.34, .34].flatMap(x => [entre(V(x, 0, .26), V(x, .8, 0), .035, M.casca), entre(V(x, 0, -.26), V(x, .8, 0), .035, M.casca)]), entre(V(-.46, .8, 0), V(.46, .8, 0), .07, M.tabuaEscura)];
  if (/crafted_01_24/.test(s)) return barril(M.zinco, .3, .86);
  if (/shop_mall_01_47/.test(s)) return [caixa(.92, .34, .5, M.tijolo, 0, 0, 0, 2.5), caixa(.82, .03, .4, lam(TX.lavrado), 0, .34, 0), ...Array.from({ length: 16 }, (_, i) => esfera(.035 + R(i) * .02, cor(['#e8c33a', '#d9556a', '#f0ece0', '#8a63b8'][i % 4]), -.36 + (i % 8) * .1, .46 + R(i + 1) * .08, (i < 8 ? -.1 : .1))), ...Array.from({ length: 16 }, (_, i) => entre(V(-.36 + (i % 8) * .1, .35, (i < 8 ? -.1 : .1)), V(-.36 + (i % 8) * .1, .46 + R(i + 1) * .08, (i < 8 ? -.1 : .1)), .008, cor('#3f6b28'), 4))];
  if (/farm_accesories_01_36/.test(s)) return [cil(.04, .045, 1.5, M.velha), entre(V(-.55, 1.2, 0), V(.55, 1.2, 0), .03, M.velha), caixa(.5, .55, .2, M.colcha, 0, .75, 0, 2), entre(V(-.25, 1.2, 0), V(-.55, 1.05, 0), .07, M.colcha), entre(V(.25, 1.2, 0), V(.55, 1.05, 0), .07, M.colcha), esfera(.17, M.palha, 0, 1.55, 0), cil(.3, .3, .025, M.palha, 0, 1.66, 0, 20), cil(.16, .13, .17, M.palha, 0, 1.67, 0, 16), caixa(.34, .35, .16, M.azul, 0, .42, 0, 2)];
  if (/farm_accesories_01_9/.test(s)) return [caixa(.72, .5, .82, M.tabua), ...[-1, 1].map(k => { const t = caixa(.52, .05, .92, M.vermelha, k * .2, .62, 0); t.rotation.z = -k * .62; return t; }), caixa(.3, .34, .02, M.preto, 0, 0, .42)];
  if (/farm_accesories_01_12/.test(s)) return [cil(.045, .055, .4, M.velha), caixa(.34, .04, .34, M.tabuaEscura, 0, .39, 0), caixa(.22, .19, .22, M.sal, 0, .43, 0), ...[-1, 1].map(k => caixa(.36, .06, .025, M.tabua, 0, .43, k * .165))];   // bloco de sal no cocho de madeira
  if (/machinery_01_16/.test(s)) return [caixa(w - .06, .09, .76, M.tabuaClara, 0, .86, 0), ...pe4(w - .12, .68, .86, M.ferro, .07), caixa(w - .2, .04, .6, M.velha, 0, .28, 0), caixa(w - .06, .55, .04, M.tabua, 0, .95, -.37), caixa(.22, .13, .15, M.ferro, w / 2 - .3, .95, .2), entre(V(-.3, 1.28, -.34), V(-.3, 1.05, -.34), .02, M.ferro), entre(V(-.05, 1.35, -.34), V(.15, 1.1, -.34), .018, M.metal)];
  if (/camping_01_20|carpentry_02_117|carpentry_02_116/.test(s)) return composteiraCaixa();
  if (/camping_01_9$/.test(s)) return [...mesa(w - .2, d * .46, .74, M.velha), ...[-1, 1].flatMap(k => [caixa(w - .3, .06, .28, M.velha, 0, .42, k * d * .36), caixa(.07, .42, .2, M.tabuaEscura, -(w / 2 - .35), 0, k * d * .36), caixa(.07, .42, .2, M.tabuaEscura, w / 2 - .35, 0, k * d * .36)])];
  if (/crafted_05_108|crafted_05_74/.test(s)) { const L2 = (w > 1 ? w : 1.1) / 2 - .06, f = [cil(.035, .04, 1.5, M.velha, -L2), cil(.035, .04, 1.5, M.velha, L2), entre(V(-L2, 1.46, 0), V(L2, 1.46, 0), .008, M.ferro, 4)];
    for (let i = 0; i < (w > 1 ? 3 : 2); i++) { const geo = new THREE.PlaneGeometry(.34, .5, 4, 5), m = new THREE.Mesh(geo, vivo(lam(tecido(['#b9493f', '#e3ded0', '#47688c'][i]), { side: THREE.DoubleSide }), .05, false)); const p = geo.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 18 + i) * .018); geo.computeVertexNormals(); m.position.set(-L2 + .32 + i * .5, 1.2, 0); m.castShadow = true; f.push(m); } return f; }
  if (/constructedobjects_signs/.test(s)) return [cil(.04, .05, 1.2, M.velha), esfera(.11, M.esmalte, 0, 1.3, 0, 1.2), caixa(.09, .1, .16, M.esmalte, 0, 1.16, .08), ...[-1, 1].flatMap(k => [entre(V(k * .07, 1.38, 0), V(k * .3, 1.6, 0), .018, M.esmalte), entre(V(k * .18, 1.47, 0), V(k * .16, 1.68, .02), .014, M.esmalte), entre(V(k * .28, 1.58, 0), V(k * .4, 1.72, 0), .012, M.esmalte), esfera(.025, M.preto, k * .045, 1.32, .095)])];
  if (/camping_03_44/.test(s)) { const t = caixa(w - .1, .03, 1.05, M.couro, 0, .72, 0); t.rotation.x = .62; return [t, ...[-1, 1].flatMap(k => [cil(.035, .035, 1.05, M.casca, k * (w / 2 - .12), 0, .42), entre(V(k * (w / 2 - .12), 1.05, .42), V(k * (w / 2 - .12), .06, -.46), .035, M.casca)]), caixa(w - .4, .06, .5, M.couro, 0, .02, -.05)]; }
  if (/crafted_05_77/.test(s)) return [...[-1, 1].flatMap(k => [entre(V(k * .42, 0, .15), V(k * .42, 1.25, -.1), .032, M.casca), entre(V(k * .42, 0, -.35), V(k * .42, 1.0, -.04), .032, M.casca)]), entre(V(-.46, 1.2, -.09), V(.46, 1.2, -.09), .03, M.casca), entre(V(-.46, .28, .09), V(.46, .28, .09), .03, M.casca), (() => { const t = caixa(.66, .82, .02, M.couro, 0, .34, 0, 2); t.rotation.x = -.19; return t; })()];
  if (/construction_01_5/.test(s)) return [...[-.3, 0, .3].map(z => caixa(.86, .07, .09, M.velha, 0, 0, z)), ...[-.34, -.17, 0, .17, .34].map(x => caixa(.14, .025, .8, M.tabuaClara, x, .07, 0))];
  if (/walls_logs/.test(s)) return [];
  return armario(Math.max(.5, w - .2), .8, Math.max(.5, d - .2), M.tabua, 2);
}
const estante = () => [...[-.42, .42].map(x => caixa(.05, 1.5, .34, M.tabua, x)), ...[.1, .55, 1.0, 1.45].map(y => caixa(.9, .045, .34, M.tabuaClara, 0, y, 0)), caixa(.9, 1.5, .02, M.tabuaEscura, 0, 0, -.16),
  ...[.145, .595, 1.045].flatMap((y, k) => Array.from({ length: 4 }, (_, i) => cil(.065 + R(i + k) * .02, .06, .14 + R(i * 3 + k) * .12, i % 2 ? M.vidro : [M.tijolo, M.metal, M.azul, M.palha][(i + k) % 4], -.3 + i * .2, y, .02, 12)))];
// cocho, galinheiro, lenha, toco, fardo, barraca
export function cocho(agua) {
  const f = [caixa(1.7, .06, .5, M.velha, 0, .14, 0), caixa(1.7, .2, .05, M.velha, 0, .2, .24), caixa(1.7, .2, .05, M.velha, 0, .2, -.24), caixa(.05, .26, .52, M.tabuaEscura, -.85, .14, 0), caixa(.05, .26, .52, M.tabuaEscura, .85, .14, 0), ...pe4(1.6, .46, .16, M.tabuaEscura, .08)];
  if (agua) f.push(caixa(1.64, .02, .43, new THREE.MeshLambertMaterial({ color: '#5d97ad', transparent: true, opacity: .85, emissive: '#1d4552' }), 0, .33, 0));
  else { f.push(caixa(1.62, .08, .42, M.palha, 0, .2, 0)); for (let i = 0; i < 90; i++) { const s = esfera(.022 + R(i) * .018, i % 4 ? M.palha : cor('#8a6a2a'), (R(i + 1) - .5) * 1.55, .29 + R(i + 2) * .035, (R(i + 3) - .5) * .38, .7); f.push(s); } }
  return f;
}
export function galinheiro() {
  const f = [caixa(1.5, .9, 1.3, M.tabua, 0, .35, -.1), ...pe4(1.5, 1.3, .35, M.tabuaEscura, .1).map(m => (m.position.z -= .1, m))];
  for (const k of [-1, 1]) { const t = caixa(.98, .06, 1.55, M.vermelha, k * .39, 1.38, -.1); t.rotation.z = -k * .5; f.push(t); }
  const tri = new THREE.Shape([new THREE.Vector2(-.75, 0), new THREE.Vector2(.75, 0), new THREE.Vector2(0, .4)]); for (const z of [.55, -.75]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(tri), M.tabua); m.material = M.tabua; m.position.set(0, 1.25, z); if (z < 0) m.rotation.y = Math.PI; f.push(m); }
  f.push(caixa(.42, .46, .02, M.preto, -.25, .45, .55), caixa(.3, .3, .02, M.preto, .4, .7, .55), caixa(.4, .18, .02, M.palha, -.25, .45, .565));
  const rampa = caixa(.4, .04, .92, M.tabuaClara, -.25, 0, .98); rampa.position.y = .23; rampa.rotation.x = .48; f.push(rampa);
  for (let i = 0; i < 5; i++) f.push(caixa(.4, .02, .03, M.tabuaEscura, -.25, .08 + i * .075, 1.3 - i * .15));
  return f;
}
const lenha = () => { const f = []; let n = 0; for (let y = 0; y < 3; y++) for (let i = 0; i < 4 - y; i++) { const x = -.33 + i * .22 + y * .11, t = cil(.1, .1, .78 + R(n) * .1, M.casca, 0, 0, 0, 10); t.rotation.x = Math.PI / 2; t.position.set(x, .1 + y * .175, (R(n + 1) - .5) * .06); f.push(t);
    for (const k of [-1, 1]) { const c = new THREE.Mesh(new THREE.CircleGeometry(.1, 12), M.toco); c.position.set(x, .1 + y * .175, t.position.z + k * (.392 + R(n) * .05)); if (k < 0) c.rotation.y = Math.PI; f.push(c); } n++; } return f; };
export function toco(x, z, r = .34, h = .42) {
  const t = cil(r * 1.12, r, h, M.casca, 0, 0, 0, 14), c = new THREE.Mesh(new THREE.CircleGeometry(r, 18), M.toco); c.rotation.x = -Math.PI / 2; c.position.y = h + .002;
  const g = grupo(t, c, [0, 1.3, 2.5, 3.9, 5.1].map(a => entre(V(Math.cos(a) * r * 2.1, 0, Math.sin(a) * r * 2.1), V(Math.cos(a) * r * .7, h * .42, Math.sin(a) * r * .7), r * .2, M.casca, 6))); g.position.set(x, 0, z); g.userData.uid = 'toco'; return g;
}
// a arte do sprite já traz o volume desenhado: a emissão segura a cor e o sol e a sombra entram por cima
export const comLuz = g => { g.traverse(m => { if (m.isMesh) m.material = new THREE.MeshLambertMaterial({ map: m.material.map, alphaTest: .5, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: m.material.map, emissiveIntensity: .28 }); }); return g; };
export function pecasDoMapa(objetos, raiz, solidos, anima, arte) {
  for (const o of objetos) {
    const it = o.item, rot = o.rot || 0, gira = rot % 2 ? [o.d || 1, o.w || 1] : [o.w || 1, o.d || 1], cx = o.x + gira[0] / 2, cz = o.z + gira[1] / 2;
    let g = null;
    if (/^movel\.camping_04_(48|112)/.test(it)) { const n = /112/.test(it) ? 'greentent' : 'bluetent'; if (PZ.hasMesh(n)) { g = grupo(itemJogo(n, 3.4)); } }
    else if (arte?.has(o)) g = arte.get(o);
    else if (it.startsWith('movel.')) g = grupo(movel(it, o.w || 1, o.d || 1));
    else if (it === 'objeto.cocho_comida' || it === 'objeto.cocho_agua') { g = grupo(cocho(it.endsWith('agua'))); if (rot % 2) g.rotation.y = Math.PI / 2; }
    else if (it === 'objeto.galinheiro') g = grupo(galinheiro());
    else if (it === 'objeto.lenha_empilhada') g = grupo(lenha());
    else if (/^vegetacao\.e_stumps/.test(it)) g = toco(0, 0, .3 + R(o.x) * .12, .34 + R(o.z) * .2);
    else if (/^vegetacao\.vegetation_farm/.test(it)) { g = grupo(); const n = 'haybale_ground'; if (PZ.hasMesh(n)) { const a = itemJogo(n, .9); g.add(a); if (/_(8|9|12)$/.test(it)) { const b = itemJogo(n, .86); b.position.y = .42; b.rotation.y = .3; g.add(b); } } }
    else if (it.startsWith('objeto.') && PZ.hasMesh(it.slice(7))) { g = grupo(itemJogo(it.slice(7))); g.position.y = o.y || 0; }
    if (!g) continue;
    g.position.x = cx; g.position.z = cz; if (it.startsWith('movel.') || it === 'objeto.galinheiro' || it === 'objeto.lenha_empilhada') g.rotation.y = -rot * Math.PI / 2; g.userData.uid = it;
    g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    raiz.add(g); if (!/rugs|walls_logs/.test(it)) solidos.add(g.clone());
  }
}

// ---------- terreno ----------
const PESO = { grama: [1, 0, 0, 0], tx_terra_grama_0: [.45, .55, 0, 0], terra: [0, 1, 0, 0], terra_batida: [0, .7, .3, 0], terra_escura: [0, .25, 0, .75], areia: [0, 0, 1, 0], agua: [0, 0, 1, 0], madeira: [0, 1, 0, 0], cozinha: [0, 1, 0, 0], tabuas_largas: [0, 0, 1, 0] };
export function terreno(cena, o = {}) {
  const W = cena.largura, H = cena.profundidade, tiles = new Map(cena.pisos.filter(p => !p.andar).map(p => [p.x + ',' + p.z, p.tex]));
  const tipo = (i, j) => tiles.get(i + ',' + j);
  const agua = new Set(); for (const [k, t] of tiles) if (t === 'agua') agua.add(k);
  for (const [k, t] of tiles) if (t === 'tabuas_largas') { const [x, z] = k.split(',').map(Number); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (tipo(x + a, z + b) === 'agua') agua.add(k); }
  const ehAgua = (i, j) => agua.has(i + ',' + j);
  // distância (em ladrilhos) até a margem: >0 dentro d'água, <0 em terra
  const margem = (x, z) => { const i = Math.floor(x), j = Math.floor(z), dentro = ehAgua(i, j); let d = 3.2;
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const u = i + a, v = j + b; if (ehAgua(u, v) === dentro) continue; const dx = Math.max(u - x, 0, x - u - 1), dz = Math.max(v - z, 0, z - v - 1), q = Math.hypot(dx, dz); if (q < d) d = q; }
    return dentro ? d : -d; };
  const fora = (x, z) => Math.hypot(Math.max(-2 - x, 0, x - W - 2), Math.max(-2 - z, 0, z - H - 2));
  const temAgua = agua.size > 0;
  const altura = (x, z) => {
    let h = 0; const d = fora(x, z);
    if (d > 0) h += sm(d / 20) * (fbm(x * .075 + 3, z * .075) * 5.4 - 1.2) + sm((d - 16) / 30) * fbm(x * .033, z * .033 + 9) * 13 + sm(d / 6) * (fbm(x * .24, z * .24) - .5) * .7;
    if (temAgua) { const m = margem(x, z); if (m > -1.1) h = Math.min(h, m > 0 ? -.14 - Math.min(1.25, m * .55) : -.14 * sm((m + 1.1) / 1.1)); }
    return h;
  };
  const eixo = (n) => { const a = []; for (let x = -74; x < -10; x += 3) a.push(x); for (let x = -10; x < -3; x += 1) a.push(x); for (let x = -3; x < n + 3; x += .34) a.push(x); for (let x = n + 3; x < n + 10; x += 1) a.push(x); for (let x = n + 10; x <= n + 74; x += 3) a.push(x); return a; };
  const xs = eixo(W), zs = eixo(H), nx = xs.length, nz = zs.length, P = new Float32Array(nx * nz * 3), S = new Float32Array(nx * nz * 4), idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  const pesoEm = (x, z) => { const px = x + (ruidoV(x * 2.3, z * 2.3) - .5) * .7 + (ruidoV(x * .7, z * .7) - .5) * .5, pz = z + (ruidoV(x * 2.3 + 31, z * 2.3) - .5) * .7 + (ruidoV(x * .7 + 9, z * .7) - .5) * .5;
    const i = Math.floor(px - .5), j = Math.floor(pz - .5), fx = sm((px - .5 - i - .5) * 1.7 + .5), fz = sm((pz - .5 - j - .5) * 1.7 + .5), out = [0, 0, 0, 0];
    for (const [a, b, w] of [[0, 0, (1 - fx) * (1 - fz)], [1, 0, fx * (1 - fz)], [0, 1, (1 - fx) * fz], [1, 1, fx * fz]]) {
      let t = tipo(i + a, j + b); if (!t) { const q = fbm((i + a) * .13 + 5, (j + b) * .13); t = q > .66 ? 'terra' : q > .58 ? 'tx_terra_grama_0' : 'grama'; } const p = PESO[t] || PESO.grama; for (let c = 0; c < 4; c++) out[c] += p[c] * w; }
    return out; };
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = xs[i], z = zs[j], k = j * nx + i; P[k * 3] = x; P[k * 3 + 1] = altura(x, z) - .004; P[k * 3 + 2] = z; S.set(pesoEm(x, z), k * 4); }
  let q = 0; for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; idx.set([a, a + nx, a + 1, a + 1, a + nx, a + nx + 1], q); q += 6; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('splat', new THREE.BufferAttribute(S, 4)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  mat.onBeforeCompile = sh => { Object.assign(sh.uniforms, { tG: { value: TX.grama }, tD: { value: TX.terra }, tS: { value: TX.areia }, tP: { value: TX.lavrado } });
    sh.vertexShader = 'attribute vec4 splat; varying vec4 vSplat; varying vec3 vW;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSplat = splat; vW = transformed;');
    sh.fragmentShader = `uniform sampler2D tG; uniform sampler2D tD; uniform sampler2D tS; uniform sampler2D tP; varying vec4 vSplat; varying vec3 vW;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float nz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
` + sh.fragmentShader.replace('#include <map_fragment>', `
  vec2 u = vW.xz / 3.6; mat2 gira = mat2(.8, -.6, .6, .8); vec2 u2 = gira * vW.xz / 9.7;
  vec4 w = vSplat; float borda = nz(vW.xz * 3.1) - .5;
  w = max(w + borda * .55 * step(0.02, w) , 0.0); w = pow(w, vec4(2.2)); w /= max(1e-4, w.x + w.y + w.z + w.w);
  vec3 g = mix(texture2D(tG, u).rgb, texture2D(tG, u2).rgb, .35) * vec3(1.12, 1.16, .9);
  vec3 d = mix(texture2D(tD, u).rgb, texture2D(tD, u2).rgb, .35) * 1.1;
  vec3 s = texture2D(tS, u).rgb; vec3 p = texture2D(tP, u).rgb;
  vec3 c = g * w.x + d * w.y + s * w.z + p * w.w;
  float manchas = nz(vW.xz * .21) * .6 + nz(vW.xz * .77) * .4;
  c *= mix(.72, 1.28, manchas);
  c = mix(c, c * vec3(1.35, 1.12, .62), smoothstep(.55, .85, nz(vW.xz * .11 + 4.0)) * w.x * .7);
  c *= mix(.45, 1.0, smoothstep(-1.1, -.05, vW.y));
  diffuseColor.rgb *= c;`); };
  const malha = new THREE.Mesh(geo, mat); malha.receiveShadow = true;
  return { malha, altura, margem, ehAgua, temAgua, agua, pesoEm, fora, W, H, tipo };
}
// pisos de dentro (tábua, cozinha) e o deque do píer, em 3D
export function pisosDeDentro(cena, ter, raiz, solidos) {
  const mMad = lam(TX.madeiraPiso), mCoz = lam(TX.cozinha); let n = 0;
  for (const p of cena.pisos) {
    if (p.andar || !['madeira', 'cozinha', 'tabuas_largas'].includes(p.tex)) continue; const deque = p.tex === 'tabuas_largas';
    if (deque) { for (let k = 0; k < 4; k++) { const s = p.x * 13 + p.z * 7 + k, t = caixa(1.0, .055, .232, R(s) > .5 ? M.velha : M.tabua, p.x + .5, -.05 + R(s + 1) * .006, p.z + .125 + k * .25); t.rotation.y = (R(s + 2) - .5) * .012; raiz.add(t); }
        if (ter.ehAgua(p.x, p.z) && (p.x + p.z) % 2 === 0) { raiz.add(cil(.075, .065, 1.35, M.casca, p.x + .08, -1.32, p.z + .08, 9)); } }
    else { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), p.tex === 'cozinha' ? mCoz : mMad); m.rotation.x = -Math.PI / 2; m.position.set(p.x + .5, .012, p.z + .5); const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.x + uv.getX(i)) / 4, (uv.getY(i) - p.z - 1) / 4); m.receiveShadow = true; raiz.add(m); }
    n++;
  }
  return n;
}

// ---------- pavimento (opt-in: mapa com `pavimento: true`) ----------
// o terreno só conhece grama, terra, areia e lavrado: asfalto, calçada, concreto, cascalho, carpete e azulejo viram placas com textura gerada aqui
const PAVIMENTO = { asfalto: ['#46464a', 34], calcada: ['#8f8b83', 22, 128], concreto: ['#807e79', 22], concreto_escuro: ['#5f5e5b', 22], cascalho: ['#7d705c', 70],
  carpete_marrom: ['#6b4a34', 24], carpete_azul: ['#37486b', 24], azulejo_branco: ['#cfcdc6', 10, 64], laje: ['#77746d', 20, 128] };
export const ehPavimento = tex => tex in PAVIMENTO;
function texPavimento(cor, ruido, junta) { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = cor; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14000; i++) { const v = R(i * 1.7) > .5 ? 255 : 0; x.fillStyle = `rgba(${v},${v},${v},${R(i * 2.3) * ruido / 260})`; const d = 1 + R(i * 3.1) * 4; x.fillRect(R(i) * 512, R(i + 7) * 512, d, d); }
  if (junta) { x.strokeStyle = 'rgba(0,0,0,.3)'; x.lineWidth = 3; for (let v = 0; v <= 512; v += junta) { x.beginPath(); x.moveTo(v, 0); x.lineTo(v, 512); x.moveTo(0, v); x.lineTo(512, v); x.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
export function pavimento(cena, raiz) {
  const mats = {};
  for (const p of cena.pisos) {
    if (p.andar || !ehPavimento(p.tex)) continue; const m = mats[p.tex] || (mats[p.tex] = lam(texPavimento(...PAVIMENTO[p.tex])));
    const q = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); q.rotation.x = -Math.PI / 2; q.position.set(p.x + .5, .011, p.z + .5); const uv = q.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.x + uv.getX(i)) / 4, (uv.getY(i) - p.z - 1) / 4); q.receiveShadow = true; raiz.add(q);
  }
}

// ---------- vegetação solta ----------
// livre(x, z, raio): quem chama diz onde não pode nascer mato (item no chão, ator, parede)
export function capinzal(ter, raiz, livre, o = {}) {
  const { W, H } = ter, mat = mats().capim, G = [touceira(9, .2, .011, .1, 1), touceira(12, .3, .012, .14, 9, '#35501a', '#b7c65a'), touceira(8, .42, .014, .16, 23, '#4a5a20', '#cbbd6a')];
  const L = [[], [], []]; const perto = o.passo || .36;
  const cama = (x0, x1, z0, z1, passo, escala, semente) => { let n = 0; for (let x = x0; x < x1; x += passo) for (let z = z0; z < z1; z += passo) { n++; const s = semente + n * 3.7, px = x + (R(s) - .5) * passo, pz = z + (R(s + 1) - .5) * passo;
      const w = ter.pesoEm(px, pz); const verde = w[0]; if (verde < .45 || R(s + 2) > verde) continue; const dentro = px > -.2 && px < W + .2 && pz > -.2 && pz < H + .2; if (escala === 1 && !dentro && ter.fora(px, pz) > 9) continue;
      if (ter.temAgua && ter.margem(px, pz) > -.25) continue; if (dentro && !livre(px, pz, .08)) continue;
      const tufo = fbm(px * .42 + 2, pz * .42), k = tufo > .66 ? 2 : tufo > .5 ? 1 : 0, e = escala * (.6 + R(s + 3) * .55 + Math.max(0, tufo - .5) * 1.4) * (dentro ? (livre(px, pz, .5) ? 1 : .55) : 1.15);
      L[k].push({ x: px, y: ter.altura(px, pz) - .01, z: pz, ry: R(s + 4) * 6.28, s: e, cor: ['#ffffff', '#e9f0c8', '#cfe0a8', '#f6e2a6', '#dfeac0'][Math.floor(R(s + 5) * 5)] }); } };
  cama(-9, W + 9, -9, H + 9, perto, 1, o.semente || 11);
  cama(-34, W + 34, -34, H + 34, 1.15, 2.0, 500);
  L.forEach((l, k) => raiz.add(instancias(G[k], mat, l)));
}
const FLOR = ['#f4f1e6', '#f0c83c', '#b77ad0', '#e8697a'];
export function floresSoltas(ter, raiz, livre, n = 620, semente = 4) {
  const cabo = touceira(5, .26, .006, .05, 3, '#3a5a1c', '#7d9c3a'), flor = junta([0, 1, 2].map(i => { const g = new THREE.CircleGeometry(.028, 7); g.rotateX(-Math.PI / 2 + .25 * (i - 1)); g.translate((i - 1) * .06, .24 + (i % 2) * .04, (i % 2) * .05); return g; }));
  const C = [], F = [[], [], [], []], mFlor = FLOR.map(c => vivo(new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .1, side: THREE.DoubleSide }), .16));
  for (let i = 0, feito = 0; feito < n && i < n * 6; i++) { const s = semente + i * 5.3, gx = -14 + R(s) * (ter.W + 28), gz = -14 + R(s + 1) * (ter.H + 28), cor0 = Math.floor(R(s + 2) * 4);
    for (let k = 0; k < 6 && feito < n; k++) { const x = gx + (R(s + k) - .5) * 1.5, z = gz + (R(s + k + .5) - .5) * 1.5; if (ter.pesoEm(x, z)[0] < .7 || ter.temAgua && ter.margem(x, z) > -.3 || !livre(x, z, .4)) continue; const q = { x, y: ter.altura(x, z), z, ry: R(s + k + 3) * 6, s: .8 + R(s + k + 4) * .7 }; C.push(q); F[cor0].push(q); feito++; } }
  raiz.add(instancias(cabo, mats().capim, C)); F.forEach((l, k) => raiz.add(instancias(flor, mFlor[k], l)));
}
let ARB = null;
const arbGeo = () => ARB || (ARB = { g: [copa(90, .55, .42, .55, .3, 7, .4), copa(64, .42, .34, .42, .26, 19, .3), copa(120, .7, .56, .62, .34, 29, .52)],
  m: [['#2c5220', '#6c9438'], ['#3a5a1e', '#98ac3e'], ['#1f4424', '#4c7a34'], ['#54661c', '#b8a43a']].map(([a, b], i) => vivo(lam(folhas(a, b, 'folha', 100 + i), { alphaTest: .45, side: THREE.DoubleSide, vertexColors: true }), .03)),
  baga: new THREE.SphereGeometry(.028, 6, 5), mb: cor('#b3231c', { emissive: '#3a0806' }) });
export function arbustos(lista, raiz, altura = () => 0) {
  const A = arbGeo(), lotes = {}, bagas = [];
  lista.forEach((a, i) => { const s = a.x * 17.3 + a.z * 5.1 + i, g = a.g ?? Math.floor(R(s) * 3), m = a.m ?? Math.floor(R(s + 1) * 4), y = altura(a.x, a.z) - .06, e = a.s || (.75 + R(s + 2) * .6);
    (lotes[g + '_' + m] ||= []).push({ x: a.x, y, z: a.z, ry: R(s + 3) * 6.28, s: e });
    if (a.bagas ?? R(s + 4) > .86) for (let k = 0; k < 14; k++) { const q = k * 2.4; bagas.push({ x: a.x + Math.cos(q) * .46 * e * R(s + k), y: y + (.3 + R(s + k + 1) * .42) * e, z: a.z + Math.sin(q) * .46 * e * R(s + k), s: 1 }); } });
  for (const [k, l] of Object.entries(lotes)) { const [g, m] = k.split('_').map(Number); raiz.add(instancias(A.g[g], A.m[m], l, true)); }
  if (bagas.length) raiz.add(instancias(A.baga, A.mb, bagas));
}
// pedras (malha do jogo), troncos caídos, juncos e vitória-régia
export function pedras(lista, raiz, solidos) {
  const nomes = ['largestone', 'largestone2', 'largestone3'].filter(n => PZ.hasMesh(n)); if (!nomes.length) return;
  lista.forEach((p, i) => { const g = grupo(itemJogo(nomes[i % nomes.length], p.s || .5)); g.position.set(p.x, p.y || 0, p.z); g.rotation.y = R(i * 3 + p.x) * 6.28; g.userData.uid = 'pedra'; g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); raiz.add(g); });
}
export function troncoCaido(x, z, ry, comp = 2.2, r = .16, y = 0) {
  const t = cil(r * 1.1, r * .85, comp, M.casca, 0, 0, 0, 12); t.rotation.z = Math.PI / 2; t.position.set(0, r, 0);
  const tampas = [-1, 1].map(k => { const c = new THREE.Mesh(new THREE.CircleGeometry(k < 0 ? r * 1.1 : r * .85, 14), M.toco); c.position.set(k * comp / 2 + k * .003, r, 0); c.rotation.y = k * Math.PI / 2; return c; });
  const g = grupo(t, ...tampas, entre(V(.3, r, 0), V(.62, r + .42, .24), r * .28, M.casca), entre(V(-.5, r, 0), V(-.66, r + .26, -.3), r * .22, M.casca)); g.position.set(x, y, z); g.rotation.y = ry; g.userData.uid = 'tronco'; return g;
}
export function margemViva(ter, raiz, o = {}) {
  if (!ter.temAgua) return; const junco = [], pedra = [], lirio = []; const mat = mats().capim;
  for (let x = -3; x < ter.W + 3; x += .42) for (let z = -3; z < ter.H + 3; z += .42) { const s = x * 71 + z * 13, px = x + R(s) * .4, pz = z + R(s + 1) * .4, m = ter.margem(px, pz);
    if (o.livre && !o.livre(px, pz, .3)) continue;
    if (m > -.5 && m < .35 && fbm(px * .5 + 8, pz * .5) > .56) junco.push({ x: px, y: ter.altura(px, pz) - .03, z: pz, ry: R(s + 2) * 6, s: .8 + R(s + 3) * .7 });
    else if (m > -.45 && m < .12 && R(s + 4) > .93) pedra.push({ x: px, y: ter.altura(px, pz) - .06, z: pz, s: .18 + R(s + 5) * .42 });
    else if (m > .7 && m < 2.2 && R(s + 6) > .975 && fbm(px * .3, pz * .3 + 4) > .5) lirio.push({ x: px, y: NIVEL_AGUA + .012, z: pz, ry: R(s + 7) * 6, s: .7 + R(s + 8) * .7 }); }
  raiz.add(instancias(touceira(16, .95, .012, .13, 41, '#34531e', '#c2b96a'), mat, junco));
  const folha = new THREE.CircleGeometry(.17, 18, .35, 5.6); folha.rotateX(-Math.PI / 2);
  raiz.add(instancias(folha, cor('#3f7a34', { side: THREE.DoubleSide }), lirio), instancias(new THREE.SphereGeometry(.035, 8, 6), cor('#f2d8e6', { emissive: '#4a3a44' }), lirio.filter((_, i) => i % 3 === 0).map(l => ({ x: l.x + .05, y: l.y + .02, z: l.z }))));
  pedras(pedra, raiz);
}

// ---------- peças que o jogo desenha só como sprite ----------
function porteira(aberta = false) {
  const f = [cil(.05, .05, 1.2, M.ferro, -.48), cil(.05, .05, 1.2, M.ferro, .48)];
  for (const y of [.3, .58, .86, 1.08]) f.push(entre(V(-.46, y, 0), V(.46, y, 0), .022, M.metal));
  for (const x of [-.46, -.15, .15, .46]) f.push(entre(V(x, .3, 0), V(x, 1.08, 0), .018, M.metal));
  f.push(entre(V(-.46, .3, 0), V(.46, 1.08, 0), .016, M.metal)); return f;
}
function abrigo() {
  const f = [...[-.9, .9].flatMap(x => [-.55, .55].map(z => cil(.07, .08, z < 0 ? 1.75 : 1.45, M.casca, x, 0, z))), caixa(1.9, 1.1, .06, M.velha, 0, .2, -.6)];
  const t = caixa(2.3, .08, 1.7, M.tabuaEscura, 0, 1.58, 0); t.rotation.x = .24; f.push(t, ...Array.from({ length: 30 }, (_, i) => { const p = caixa(.4, .03, .06, M.palha, -.8 + R(i) * 1.6, .01, -.4 + R(i + .5) * .8); p.rotation.y = R(i + .3) * 6; return p; })); return f;
}
function correio() { const c = caixa(.3, .22, .46, M.zinco, 0, 1.0, 0); const t = cil(.15, .15, .46, M.zinco, 0, 0, 0, 14); t.rotation.x = Math.PI / 2; t.position.set(0, 1.22, 0); return [cil(.05, .06, 1.0, M.velha), c, t, caixa(.02, .16, .1, cor('#b3231c'), .165, 1.16, .1)]; }
export function fogueiraBase() {
  const f = []; const pedra = cor('#77736b');
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, s = esfera(.085 + R(i) * .03, M.pedra, Math.cos(a) * .36, .05, Math.sin(a) * .36, .7); s.rotation.y = a; f.push(s); }
  for (let i = 0; i < 4; i++) { const t = cil(.045, .04, .5, M.casca, 0, 0, 0, 8); t.rotation.set(0, i * .8, Math.PI / 2 - .35); t.position.set(Math.cos(i * 1.6) * .08, .11, Math.sin(i * 1.6) * .08); f.push(t); }
  const b = new THREE.Mesh(new THREE.CircleGeometry(.27, 18), M.brasa); b.rotation.x = -Math.PI / 2; b.position.y = .018; b.userData.semLuz = true; f.push(b); return f;
}

// ---------- montador do mapa (só o desenho da Sandbox; tudo 3D) ----------
const lotesItem = new Map();
async function carregaItem(c) { if (PZ.hasMesh(c.malha) || c.arq === 'models') return; if (!lotesItem.has(c.arq)) lotesItem.set(c.arq, import('../assets/pz/' + c.arq + '.js').then(m => PZ.addModelos(m.default))); await lotesItem.get(c.arq); }
let TAMANHOS = null;
export async function preparaMundo(three, pz, itemDoJogo) { THREE = three; PZ = pz; itemJogo = itemDoJogo; const { usaThree } = await import('./tex.js'); usaThree(three); await preparaMateriais();
  TAMANHOS = await (await fetch('../plataforma/app/src/sandbox/tamanhos.json')).json(); }
export const ESCALA_ARVORE = { muda: .36, normal: .78, xl: 1.0, jumbo: 1.18 };
// devolve { raiz (no lugar do mapa no mundo), solidos, ter, fogos:[{x,z}], lanternas:[{x,y,z}], bichos:[obj], livre(x,z,r) }
export async function montaMapa(cena, CAT, o = {}) {
  const raiz = new THREE.Group(), solidos = new THREE.Group(), veg = new THREE.Group(), fogos = [], lanternas = [], bichos = [];
  const ter = terreno(cena); raiz.add(ter.malha, veg);
  const ocupa = [];   // [x, z, raio] ou {x0,z0,x1,z1}
  const gira = ob => ((ob.rot || 0) % 2 ? [ob.d || 1, ob.w || 1] : [ob.w || 1, ob.d || 1]);
  const centro = ob => { const g = gira(ob); return [ob.x + g[0] / 2, ob.z + g[1] / 2, g]; };
  const fora = o.fora || (() => false);
  const moveis = [], arv = [], tiles = [], arbu = [], tufos = [], folhasChao = [], canteiroFlor = [];
  for (const ob of cena.objetos) {
    if (/^(personagem|zumbi)\./.test(ob.item) || fora(ob)) continue;
    const it = ob.item, c = CAT[it]?.cena, [cx, cz, g] = centro(ob);
    if (it.startsWith('vegetacao.arvore_')) { const [, esp, tam] = it.match(/arvore_(\w+?)_(muda|normal|xl|jumbo)$/) || []; if (!esp) continue; const s = ESCALA_ARVORE[tam] * (.9 + R(ob.x * 7 + ob.z) * .22); arv.push({ x: cx + (R(ob.x + ob.z * 3) - .5) * .4, z: cz + (R(ob.x * 5 + ob.z) - .5) * .4, esp, s }); ocupa.push([cx, cz, .35 * s]); }
    else if (it.startsWith('vegetacao.plantio_')) { const cult = it.match(/plantio_(\w+?)_/)[1]; tiles.push({ x: ob.x, z: ob.z, c: cult }); ocupa.push({ x0: ob.x, z0: ob.z, x1: ob.x + 1, z1: ob.z + 1 }); }
    else if (it.startsWith('vegetacao.f_bushes')) { arbu.push({ x: cx, z: cz }); ocupa.push([cx, cz, .3]); }
    else if (it.startsWith('vegetacao.d_floorleaves')) folhasChao.push([cx, cz]);
    else if (it.startsWith('vegetacao.f_flowerbed')) canteiroFlor.push([cx, cz]);
    else if (it.startsWith('vegetacao.d_')) tufos.push([cx, cz, it]);
    else if (it.startsWith('vegetacao.') || it.startsWith('movel.') || /^objeto\.(cocho_|galinheiro|lenha_empilhada)/.test(it)) { moveis.push(ob); if (!/rugs|walls_logs/.test(it)) ocupa.push({ x0: ob.x - .05, z0: ob.z - .05, x1: ob.x + g[0] + .05, z1: ob.z + g[1] + .05 }); if (/crafted_01_24|lantern/.test(it)) lanternas.push({ x: cx, y: 1, z: cz }); }
    else if (c?.como === 'codigo') { const h = c.peca || it.slice(7); let gg = null;
      if (h === 'porteira_ferro') { gg = grupo(porteira()); const r = ((ob.rot || 0) % 4 + 4) % 4; if (r % 2 === 0) gg.position.set(ob.x + .5, 0, ob.z + (r === 2)); else { gg.position.set(ob.x + (r === 1), 0, ob.z + .5); gg.rotation.y = Math.PI / 2; } }
      else if (h === 'abrigo_animal') { gg = grupo(abrigo()); gg.position.set(cx, 0, cz); gg.rotation.y = -(ob.rot || 0) * Math.PI / 2; ocupa.push([cx, cz, 1.2]); }
      else if (h === 'caixa_correio') { gg = grupo(correio()); gg.position.set(cx, 0, cz); gg.rotation.y = -(ob.rot || 0) * Math.PI / 2; }
      else if (h === 'fogueira') { gg = grupo(fogueiraBase()); gg.position.set(cx, 0, cz); fogos.push({ x: cx, z: cz }); ocupa.push([cx, cz, .9]); }
      else { moveis.push(ob); continue; }
      gg.userData.uid = it; raiz.add(gg); solidos.add(gg.clone()); }
    else if (c?.como === 'malha') { await carregaItem(c); if (!PZ.hasMesh(c.malha) && c.arq !== 'models') continue; const m = PZ.itemModel(c.malha, c.tex), alvo = TAMANHOS[c.arq === 'models' ? 'models' : 'itens'][c.malha];
      if (alvo) { const t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()); m.scale.setScalar(alvo / Math.max(t.x, t.y, t.z)); }
      const gg = new THREE.Group(); gg.add(m); gg.userData.uid = it; gg.userData.item = it; const [rx, ry, rz] = (ob.giro || [0, 0, 0]).map(v => v * Math.PI / 180); gg.position.set(cx, ob.y || 0, cz); gg.rotation.set(rx, -(ob.rot || 0) * Math.PI / 2 + ry, rz, 'YXZ'); if (ob.escala) gg.scale.setScalar(ob.escala);
      raiz.add(gg); solidos.add(gg.clone()); ocupa.push([cx, cz, .28]); if (/lantern/.test(it)) lanternas.push({ x: cx, y: (ob.y || 0) + .25, z: cz }); }
    else if (c?.como === 'animal') { const a = PZ.animalPZ(c.malha, 1.94 * c.escala, c.raca || null); a.userData.uid = it; a.position.set(cx, ob.y || 0, cz); a.rotation.set(0, Math.PI - (ob.rot || 0) * Math.PI / 2, 0); raiz.add(a); bichos.push({ o: a, clip: c.clips + '_idle', esp: c.clips, x: cx, z: cz, rot: a.rotation.y, fase: R(cx * 3 + cz) * 90 }); ocupa.push([cx, cz, .5]); }
    else if (c?.como === 'veiculo') { await PZ.loadVeiculos([c.tipo]); const v = PZ.vehicle(c.tipo, ob.cor || 'vermelho', {}); v.userData.uid = it; v.position.set(cx, ob.y || 0, cz); v.rotation.set(0, Math.PI / 2 - (ob.rot || 0) * Math.PI / 2, 0); raiz.add(v); solidos.add(v.clone()); ocupa.push([cx, cz, 2.2]); }
  }
  // o.arte (27/12, Klistro: realismo dos Shorts): móvel com a arte do jogo (o movel3d de cena.js), com luz e sombra; sem modelo, fica o de movel()
  const arte = new Map();
  if (o.arte) { const { movel3d } = await import('../cena.js');
    for (const ob of moveis) { if (!ob.item.startsWith('movel.')) continue; const g = await movel3d(CAT[ob.item]?.cena?.sprite || ob.item.slice(6)); if (g) arte.set(ob, comLuz(g)); } }
  pecasDoMapa(moveis, raiz, solidos, null, arte);
  paredes(cena.paredes || [], raiz, solidos, cena.pisos);
  pisosDeDentro(cena, ter, raiz, solidos);
  const alt = (x, z) => ter.altura(x, z);
  // mata em volta: fecha o horizonte em camadas (perto do mapa, nos morros e ao longe)
  const esps = Object.keys(ESPECIE), W = ter.W, H = ter.H, anel = [];
  const semMata = o.semMata || (() => false);
  for (let x = -40; x < W + 40; x += 3.4) for (let z = -40; z < H + 40; z += 3.4) { const s = x * 13.7 + z * 7.3 + (o.semente || 0), px = x + (R(s) - .5) * 2.6, pz = z + (R(s + 1) - .5) * 2.6, d = ter.fora(px, pz);
    const dentro = Math.max(-px, px - W, -pz, pz - H); if (dentro < 1.5 || semMata(px, pz)) continue; if (ter.temAgua && ter.margem(px, pz) > -2) continue;
    const dens = fbm(px * .09, pz * .09); if (d < 8 && dens < .42) continue; if (dens < .3) continue; if (R(s + 2) > (d < 4 ? .45 : .82)) continue;
    const e = esps[Math.floor(R(s + 3) * (esps.length - 2))]; anel.push({ x: px, z: pz, esp: dens > .6 && R(s + 4) > .4 ? (R(s + 5) > .5 ? 'canadianhemlock' : 'virginiapine') : e, s: (d < 4 ? .6 : .95) + R(s + 6) * .55, solido: false });
    if (R(s + 7) > .45 && d < 26) arbu.push({ x: px + 1.3, z: pz + .9, s: .7 + R(s + 8) * .9 }); }
  arvores(arv, veg, solidos, alt); arvores(anel, veg, null, alt);
  // tufos do mapa (generic/plants): touceiras, flores e folhas largas
  const P = mats(), t1 = touceira(14, .34, .016, .14, 61, '#35561c', '#b3c558'), t2 = touceira(10, .5, .012, .1, 67, '#4d5a22', '#c9b868'), fol = roseta(6, .2, .12, .14, .06, '#3f7030', '#8fbc5a', 4);
  const L1 = [], L2 = [], L3 = [];
  tufos.forEach(([x, z, it], i) => { if (ter.temAgua && ter.margem(x, z) > -.1) return; const q = { x: x + (R(i) - .5) * .5, y: alt(x, z), z: z + (R(i + .4) - .5) * .5, ry: R(i + .7) * 6, s: .7 + R(i + .2) * .7 };
    (/d_generic_1_(2|3|4)\d$/.test(it) ? L2 : /d_plants/.test(it) && i % 3 === 0 ? L3 : L1).push(q); if (i % 2) L1.push({ ...q, x: q.x + .35, z: q.z - .2, s: q.s * .7 }); });
  veg.add(instancias(t1, P.capim, L1), instancias(t2, P.capim, L2), instancias(fol, vivo(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), .02), L3));
  // folhas caídas
  const folhinha = new THREE.CircleGeometry(.045, 6); folhinha.scale(1, .6, 1); folhinha.rotateX(-Math.PI / 2);
  const caidas = [], corF = ['#9a6b24', '#7d4a1c', '#b78a2e', '#6e6a2a', '#8c3f1e'];
  const chaoFolhas = [...folhasChao.map(f => [f[0], f[1], 40, 1.1]), ...[...arv, ...anel.filter(a => ter.fora(a.x, a.z) < 6)].map(a => [a.x, a.z, 26, 1.8 * a.s])];
  chaoFolhas.forEach(([x, z, n, r], i) => { for (let k = 0; k < n; k++) { const s = i * 97 + k, a = R(s) * 6.283, d = Math.sqrt(R(s + .3)) * r, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; if (ter.temAgua && ter.margem(px, pz) > -.1) continue; caidas.push({ x: px, y: alt(px, pz) + .012 + R(s + .5) * .015, z: pz, ry: R(s + .6) * 6, rx: (R(s + .7) - .5) * .5, rz: (R(s + .8) - .5) * .5, s: .7 + R(s + .9) * .9, cor: corF[k % 5] }); } });
  veg.add(instancias(folhinha, new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }), caidas));
  arbustos(arbu, veg, alt);
  lavoura(tiles, veg);
  // canteiros de flores
  const cabo = touceira(8, .28, .008, .09, 33, '#3a5a1c', '#7d9c3a'), pet = junta([0, 1, 2, 3].map(i => { const q = new THREE.CircleGeometry(.04, 7); q.rotateX(-Math.PI / 2 + (i - 1.5) * .2); q.translate(Math.cos(i * 1.7) * .08, .22 + (i % 2) * .05, Math.sin(i * 1.7) * .08); return q; }));
  const CF = canteiroFlor.flatMap(([x, z], i) => Array.from({ length: 7 }, (_, k) => ({ x: x + (R(i * 9 + k) - .5) * .85, y: alt(x, z), z: z + (R(i * 9 + k + .5) - .5) * .85, ry: R(k) * 6, s: .8 + R(k + i) * .5 })));
  veg.add(instancias(cabo, P.capim, CF)); FLOR.forEach((cf, k) => veg.add(instancias(pet, vivo(new THREE.MeshLambertMaterial({ color: cf, emissive: cf, emissiveIntensity: .12, side: THREE.DoubleSide }), .1), CF.filter((_, i) => i % 4 === k))));
  const ocupado = (x, z, r) => ocupa.some(q => Array.isArray(q) ? Math.hypot(x - q[0], z - q[1]) < q[2] + r : x > q.x0 - r && x < q.x1 + r && z > q.z0 - r && z < q.z1 + r);
  const paredePerto = (x, z) => (cena.paredes || []).some(p => p.lado === 'o' ? Math.abs(x - p.x) < .14 && z > p.z && z < p.z + 1 : Math.abs(z - p.z) < .14 && x > p.x && x < p.x + 1);
  const livre = (x, z, r = .1) => !ocupado(x, z, r) && !paredePerto(x, z);
  // parede a menos de r (o bicho tem corpo: só o centro livre deixava veado atravessando a parede)
  const longe = (x, z, r) => !(cena.paredes || []).some(p => p.lado === 'o' ? Math.abs(x - p.x) < r && z > p.z - r && z < p.z + 1 + r : Math.abs(z - p.z) < r && x > p.x - r && x < p.x + 1 + r);
  return { raiz, veg, solidos, ter, fogos, lanternas, bichos, livre, longe, ocupa, arvores: [...arv, ...anel] };
}
