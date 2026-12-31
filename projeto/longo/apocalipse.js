// longo/apocalipse.js (kit) — CIDADE ABANDONADA (26/12, Klistro: "tudo destruído, velho, vegetação assumindo áreas urbanas, ratos, guaxinim,
// veados ao fundo"). ruina(): mato rasgando o asfalto, rachaduras, entulho, folhas, carros queimados (malha do jogo), trepadeiras e janelas
// pregadas. Os bichos ficam em bichos.js. Tudo determinístico.
import { THREE, PZ } from '../engine.js';
import { item, scene } from './motor.js';
import { instancias as plantio, touceira, roseta, mats, vivo, junta, arbustos, ALTURA_PAREDE } from './mundo.js';
import { decalque } from './tex.js';

const R = n => { const v = Math.sin(n * 57.31 + 4.7) * 43758.5453; return v - Math.floor(v); };
const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });

function instancias(g, geo, mat, lista) {
  const m = new THREE.InstancedMesh(geo, mat, lista.length), d = new THREE.Object3D();
  lista.forEach(([x, y, z, s, ry, rx = 0, sy = s, rz = 0], i) => { d.position.set(x, y, z); d.rotation.set(rx, ry, rz); d.scale.set(s, sy, s); d.updateMatrix(); m.setMatrixAt(i, d.matrix); });
  m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
// área = [x0, z0, largura, profundidade] em coordenadas locais do mapa. VARIEDADE (30/12, Klistro: "1 vegetação replicada não é aceitável"):
// capim verde, capim seco alto, tufo baixo, folha larga, erva rasteira, flor do mato e moita, cada touceira de um tipo (com capim no meio).
function mato(g, areas, semente, densidade, casa = null) {
  const P = mats(), folha = vivo(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), .02);
  const tipos = [
    [touceira(14, .34, .016, .14, 61, '#35561c', '#b3c558'), P.capim, .5, 1.4],
    [touceira(10, .55, .012, .1, 67, '#4d5a22', '#c9b868'), P.capim, .5, 1.15],
    [touceira(9, .17, .02, .11, 5, '#2f4714', '#8aa844'), P.capim, .7, 1.5],
    [roseta(6, .2, .12, .14, .06, '#3f7030', '#8fbc5a', 4), folha, .6, 1.3],
    [roseta(9, .12, .065, .05, .05, '#59682a', '#b6c46a', 9), folha, .7, 1.5],
  ];
  const flor = junta([0, 1, 2, 3, 4].map(i => { const q = new THREE.CircleGeometry(.026, 7); q.rotateX(-Math.PI / 2 + (i - 2) * .18); q.translate(Math.cos(i * 2.4) * .09, .24 + (i % 3) * .04, Math.sin(i * 2.4) * .09); return q; }));
  const cores = ['#f4f1e6', '#f0c83c', '#b77ad0', '#e8697a'], tons = ['#ffffff', '#e9f0c8', '#cfe0a8', '#f6e2a6', '#dfeac0'];
  const listas = tipos.map(() => []), flores = cores.map(() => []), moitas = [];
  areas.forEach(([x0, z0, w, d], a) => { const n = Math.round(w * d * densidade);   // em touceiras: o mato nasce nas frestas, não espalhado igual
    for (let i = 0; i < n; i++) { const s = semente + a * 977 + i, cx = x0 + R(s) * w, cz = z0 + R(s + .5) * d, q = 1 + Math.floor(R(s + .7) * 6), dono = Math.floor(R(s + .2) * tipos.length);
      if (R(s + .9) > .965) { moitas.push({ x: cx, z: cz, s: .3 + R(s + .4) * .25, bagas: false }); continue; }
      for (let k = 0; k < q; k++) { const t = R(s + k + .15) < .7 ? dono : 0, [, , s0, s1] = tipos[t], p = { x: cx + (R(s + k) - .5) * .8, z: cz + (R(s + k + .3) - .5) * .35, s: s0 + R(s + k + .6) * (s1 - s0), ry: R(s + k + .9) * 6.28, cor: tons[Math.floor(R(s + k + .45) * tons.length)] };
        listas[t].push(p); }
      if (R(s + .35) > .9) { const c = Math.floor(R(s + .65) * cores.length); for (let k = 0; k < 3; k++) flores[c].push({ x: cx + (R(s * 2 + k) - .5) * .5, z: cz + (R(s * 3 + k) - .5) * .3, s: .7 + R(s + k) * .6, ry: R(s + k * 2) * 6.28 }); } } });
  // dentro da casa não nasce mato (31/12, Klistro: cenário de dentro ruim)
  const fora = l => l.filter(p => !porDentro(casa, p.x, p.z));
  for (let i = 0; i < listas.length; i++) listas[i] = fora(listas[i]); for (let i = 0; i < flores.length; i++) flores[i] = fora(flores[i]);
  tipos.forEach(([geo, mat], t) => g.add(plantio(geo, mat, listas[t], true)));
  const cabo = touceira(6, .27, .007, .06, 33, '#3a5a1c', '#7d9c3a');
  cores.forEach((c, i) => { if (!flores[i].length) return; g.add(plantio(cabo, P.capim, flores[i]), plantio(flor, vivo(new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .1, side: THREE.DoubleSide }), .1), flores[i])); });
  arbustos(fora(moitas), g);
}
// rachaduras do asfalto com o sprite do jogo (d_streetcracks), fora de casa
async function rachaduras(g, areas, semente, casa = null) {
  const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  const mats = await Promise.all([1, 9, 18, 27, 36, 45, 54, 63].map(async k => new THREE.MeshLambertMaterial({ map: await decalque(`d_streetcracks_1_${k}`), transparent: true, depthWrite: false })));
  areas.forEach(([x0, z0, w, d], a) => { for (let i = 0; i < w * d / 5; i++) { const s = semente + a * 313 + i, x = x0 + R(s) * w, z = z0 + R(s + .4) * d; if (porDentro(casa, x, z)) continue;
    const m = new THREE.Mesh(geo, mats[Math.floor(R(s + .1) * mats.length) % mats.length]); m.position.set(x, .022 + (i % 50) * .00006, z); m.rotation.y = Math.floor(R(s + .8) * 4) * Math.PI / 2; m.scale.setScalar(1 + R(s + .2)); m.receiveShadow = true; g.add(m); } });
}
function entulho(g, areas, semente, casa = null) {
  const pedra = [], folha = [], lixo = ['beercan_ground', 'dentedcan', 'paperbag_ground', 'canopen', 'popcandiet', 'garbagebag_ground'];
  areas.forEach(([x0, z0, w, d], a) => {
    for (let i = 0; i < w * d / 7; i++) { const s = semente + a * 131 + i, cx = x0 + R(s) * w, cz = z0 + R(s + .5) * d;
      if (!porDentro(casa, cx, cz)) for (let k = 0; k < 4; k++) pedra.push([cx + (R(s + k) - .5) * .5, .02, cz + (R(s + k + .2) - .5) * .5, .03 + R(s + k + .4) * (k ? .05 : .13), R(k + s) * 6, R(s + k + .1) * 3]); }
    for (let i = 0; i < w * d * 1.6; i++) { const s = semente + a * 71 + i; if (!porDentro(casa, x0 + R(s) * w, z0 + R(s + .2) * d)) folha.push([x0 + R(s) * w, .026 + R(s + .1) * .006, z0 + R(s + .2) * d, .5 + R(s + .3), R(s + .4) * 6.28]); }
    for (let i = 0; i < w * d / 16; i++) { const s = semente + a * 53 + i, n = lixo[Math.floor(R(s) * lixo.length)], x = x0 + R(s + .3) * w, z = z0 + R(s + .6) * d; if (porDentro(casa, x, z)) continue; const o = item(n, n === 'garbagebag_ground' ? .55 : .16); o.position.set(x0 + R(s + .3) * w, .02, z0 + R(s + .6) * d); o.rotation.y = R(s + .9) * 6.28; o.traverse(m => { if (m.isMesh) m.castShadow = true; }); g.add(o); }
  });
  instancias(g, new THREE.DodecahedronGeometry(1, 0), lam('#77736a', { flatShading: true }), pedra);
  const geo = new THREE.CircleGeometry(.05, 5); geo.rotateX(-Math.PI / 2); instancias(g, geo, lam('#8a6a2c', { side: THREE.DoubleSide }), folha);
}
// TREPADEIRA E RACHADURA DO PRÓPRIO JOGO (31/12, Klistro: fora as manchas feitas à mão): o sprite de parede
// (f_wallvines, d_wallcracks) sai do losango isométrico e vira um retângulo colado na parede
const FACE = new Map();
async function faceDoJogo(nome, oeste) {
  const im = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = `./assets/tiles/${nome}.png`; }); if (!im) return null;
  const o = document.createElement('canvas'); o.width = 128; o.height = 256; const ox = o.getContext('2d'); ox.drawImage(im, 0, 0, 128, 256); const src = ox.getImageData(0, 0, 128, 256).data;
  if (oeste === null) { let e = 0, d = 0; for (let q = 3; q < src.length; q += 4) if (src[q] > 200) ((q >> 2) % 128 < 64 ? e++ : d++); oeste = e > d; }
  const W = 192, A = 384, c = document.createElement('canvas'); c.width = W; c.height = A; const x = c.getContext('2d'), D = x.createImageData(W, A), d = D.data;
  for (let j = 0; j < A; j++) for (let i = 0; i < W; i++) {
    const s = -.25 + 1.5 * (i + .5) / W, h = 1.02 - 1.04 * (j + .5) / A, px = Math.floor(oeste ? 64 * s : 64 + 64 * s), py = Math.floor((oeste ? 224 - 32 * s : 192 + 32 * s) - h * 192);
    if (px < 0 || px > 127 || py < 0 || py > 255) continue; const q = (py * 128 + px) * 4, p = (j * W + i) * 4; d[p] = src[q]; d[p + 1] = src[q + 1]; d[p + 2] = src[q + 2]; d[p + 3] = src[q + 3];
  }
  x.putImageData(D, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.MeshLambertMaterial({ map: t, alphaTest: .35, transparent: true, depthWrite: false });
}
// [índices de oeste, índices de norte]: a folha repete em grupos de 6 (0-1 oeste, 2-3 norte)
const TREPADEIRA = [[43, 44], [31, 32], [37, 38], [67, 68], [55, 56], [25, 26], [49, 50], [19, 20]], RACHA = [[1, 3], [2, 4], [13, 15], [25, 30], [37, 39], [61, 62]];
async function artesDeParede() {
  if (FACE.size) return;
  for (const [nome, lista] of [['f_wallvines_1', TREPADEIRA], ['d_wallcracks_1', RACHA]]) for (const [o, n] of lista) for (const [i, oeste] of [[o, true], [n, false]]) { const m = await faceDoJogo(`${nome}_${i}`, oeste); if (m) FACE.set(nome[0] + i, m); }
}
// QUADRO DO JOGO NA PAREDE (walls_decoration): a parede do ladrilho (x, z), lado 'n' ou 'o', do lado de `face` (+1 = sul/leste, -1 = norte/oeste)
export async function quadroNaParede(raiz, sprite, x, z, lado, face) {
  const mat = await faceDoJogo(sprite, null); if (!mat) throw new Error('quadro: falta ' + sprite);
  const ao = lado === 'o', m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, ALTURA_PAREDE * 1.04), mat), f = face * .085;
  m.position.set(ao ? x + f : x + .5, ALTURA_PAREDE * .5, ao ? z + .5 : z + f); m.rotation.y = (ao ? Math.PI / 2 : 0) + (face < 0 ? Math.PI : 0); m.receiveShadow = true; raiz.add(m); return m;
}
// lado de dentro de uma casa em que se entra: trepadeira e rachadura ficam só por fora
const porDentro = (casa, x, z) => casa && x > casa[0] && x < casa[2] && z > casa[1] && z < casa[3];
// trepadeira subindo parede e tábuas pregadas nas janelas (paredes no formato da Sandbox: {x, z, lado, abertura})
function paredesVelhas(g, paredes, semente, casa = null) {
  const tabua = lam('#6b4c2e'), geo = new THREE.PlaneGeometry(1.5, ALTURA_PAREDE * 1.04);
  paredes.forEach((q, i) => {
    if (q.andar) return; const s = semente + i * 3, ao = q.lado === 'o', em = (u, y, fora) => ao ? [q.x + fora, y, q.z + u] : [q.x + u, y, q.z + fora];
    if (q.abertura === 'janela' && R(s) < .7) for (const [y, inc] of [[1.25, .28], [1.7, -.22]]) for (const lado of [-.12, .12]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.06, .15, .03), tabua); m.position.set(...em(.5, y, lado)); m.rotation.set(0, ao ? Math.PI / 2 : 0, 0); m.rotateZ(inc); m.castShadow = true; g.add(m); }
    if (q.abertura) return; const r = R(s + .5); if (r > .5) return;
    const [nome, lista] = r < .28 ? ['f', TREPADEIRA] : ['d', RACHA], par = lista[Math.floor(R(s + .7) * lista.length) % lista.length], m0 = FACE.get(nome + par[ao ? 0 : 1]); if (!m0) return;
    for (const lado of [-.105, .105]) { if (porDentro(casa, ao ? q.x + lado : q.x + .5, ao ? q.z + .5 : q.z + lado)) continue; const m = new THREE.Mesh(geo, m0); m.position.set(...em(.5, ALTURA_PAREDE * .5, lado)); m.rotation.y = (ao ? Math.PI / 2 : 0) + (lado < 0 ? Math.PI : 0); m.receiveShadow = true; g.add(m); }
  });
}
// carro parado há meses: tinta apagada e suja (a malha e o modelo continuam os do jogo)
export function encardir(raiz) {
  raiz.traverse(m => { if (!m.isMesh || !m.material?.color) return; let q = m, carro = false; while (q) { if (/^veiculo/.test(q.userData.uid || '')) carro = true; q = q.parent; } if (!carro) return;
    m.material = m.material.clone(); m.material.color.multiply(new THREE.Color('#8d7a62')); if (m.material.shininess !== undefined) m.material.shininess = 2; });
}
export async function ruina(L, { areas = [], matoEm = areas, paredes = [], carros = [], semente = 7, densidade = .85, lixo = true, casa = null } = {}) {
  const g = new THREE.Group(); g.userData.uid = 'ruina';
  await artesDeParede(); await rachaduras(g, areas, semente, casa); if (lixo) entulho(g, areas, semente + 100, casa); mato(g, matoEm, semente + 200, densidade, casa); paredesVelhas(g, paredes, semente + 300, casa); encardir(L.raiz);
  for (const [tipo, x, z, ry] of carros) { await PZ.loadVeiculos([tipo]); const v = PZ.vehicle(tipo, 'vermelho', {}); v.position.set(x, -.04, z); v.rotation.y = ry; v.userData.uid = 'sucata'; g.add(v); mato(g, [[x - 2, z - 1.1, 4, 2.2]], semente + x, 2.2); }
  L.raiz.add(g); return g;
}
// RUA PINTADA E SUJA com os sprites de chão do jogo (31/12, Klistro: "texturas do catálogo para desenhar a rua e as pinturas"):
// faixas, meio-fio e lixo saem do losango isométrico e deitam no quadrado (decalque). rua = [x0, z0, x1, z1] do asfalto (ladrilhos).
export async function pintaRua(raiz, [x0, z0, x1, z1], { faixa = [], meio = true, semente = 3 } = {}) {
  const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  const cache = new Map(), mat = async (n, op) => { const k = n + op; if (!cache.has(k)) cache.set(k, new THREE.MeshLambertMaterial({ map: await decalque(n), transparent: true, depthWrite: false, opacity: op })); return cache.get(k); };
  const poe = async (n, x, z, { y = .024, ry = 0, s = 1, op = 1 } = {}) => { const m = new THREE.Mesh(geo, await mat(n, op)); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); m.receiveShadow = true; m.renderOrder = 1; raiz.add(m); };
  const naFaixa = x => faixa.includes(x);
  for (let x = x0; x < x1; x++) {
    if (!naFaixa(x)) {
      if (meio) { const z = Math.round((z0 + z1) / 2); await poe('street_trafficlines_01_30', x + .5, z - .5, { op: .8 }); await poe('street_trafficlines_01_26', x + .5, z + .5, { op: .8 }); }
      await poe('street_trafficlines_01_14', x + .5, z0 + .5, { op: .62 }); await poe('street_trafficlines_01_49', x + .5, z1 - .5, { op: .62 });
    }
    await poe('street_curbs_01_8', x + .5, z0 - .5); await poe('street_curbs_01_8', x + .5, z1 + .5, { ry: Math.PI, y: .0245 });
  }
  for (const x of faixa) for (let z = z0; z < z1; z++) await poe('street_trafficlines_01_34', x + .5, z + .5, { op: .85, y: .0255 });   // travessia
  // lixo junto do meio-fio e uns montes na calçada
  const solto = [0, 2, 3, 4, 6, 7, 8];
  for (let i = 0; i < (x1 - x0) * .7; i++) { const s = semente + i * 13, beira = R(s) < .5 ? z0 + .15 + R(s + 1) * 1.1 : z1 - .15 - R(s + 1) * 1.1;
    await poe(`trash_01_${solto[Math.floor(R(s + 2) * solto.length)]}`, x0 + R(s + 3) * (x1 - x0), beira, { ry: R(s + 4) * 6.28, y: .027 + (i % 20) * .0001 }); }
  for (let i = 0; i < (x1 - x0) / 9; i++) { const s = semente + 500 + i * 7, lado = i % 2 ? z0 - .9 : z1 + .9;
    await poe(`d_trash_1_${[0, 1, 2, 9][i % 4]}`, x0 + 3 + i * 9 + R(s) * 3, lado + R(s + 1) * .3, { ry: R(s + 2) * 6.28, y: .029 }); }
}
