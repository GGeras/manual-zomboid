// longo/apocalipse.js (kit) — CIDADE ABANDONADA (26/12, Klistro: "tudo destruído, velho, vegetação assumindo áreas urbanas, ratos, guaxinim,
// veados ao fundo"). ruina(): mato rasgando o asfalto, rachaduras, entulho, folhas, carros queimados (malha do jogo), trepadeiras e janelas
// pregadas. Os bichos ficam em bichos.js. Tudo determinístico.
import { THREE, PZ } from '../engine.js';
import { item, scene } from './motor.js';
import { instancias as plantio, touceira, roseta, mats, vivo, junta, arbustos } from './mundo.js';

const R = n => { const v = Math.sin(n * 57.31 + 4.7) * 43758.5453; return v - Math.floor(v); };
const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });

function instancias(g, geo, mat, lista) {
  const m = new THREE.InstancedMesh(geo, mat, lista.length), d = new THREE.Object3D();
  lista.forEach(([x, y, z, s, ry, rx = 0, sy = s, rz = 0], i) => { d.position.set(x, y, z); d.rotation.set(rx, ry, rz); d.scale.set(s, sy, s); d.updateMatrix(); m.setMatrixAt(i, d.matrix); });
  m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
// área = [x0, z0, largura, profundidade] em coordenadas locais do mapa. VARIEDADE (30/12, Klistro: "1 vegetação replicada não é aceitável"):
// capim verde, capim seco alto, tufo baixo, folha larga, erva rasteira, flor do mato e moita, cada touceira de um tipo (com capim no meio).
function mato(g, areas, semente, densidade) {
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
  tipos.forEach(([geo, mat], t) => g.add(plantio(geo, mat, listas[t], true)));
  const cabo = touceira(6, .27, .007, .06, 33, '#3a5a1c', '#7d9c3a');
  cores.forEach((c, i) => { if (!flores[i].length) return; g.add(plantio(cabo, P.capim, flores[i]), plantio(flor, vivo(new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .1, side: THREE.DoubleSide }), .1), flores[i])); });
  arbustos(moitas, g);
}
function rachaduras(g, areas, semente) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.strokeStyle = 'rgba(12,10,8,.85)';
  for (let r = 0; r < 6; r++) { let px = 128, py = 128, a = r * 1.05; for (let k = 0; k < 9; k++) { x.lineWidth = Math.max(.8, 4 - k * .42); x.beginPath(); x.moveTo(px, py); a += (R(r * 11 + k) - .5) * 1.3; px += Math.cos(a) * 14; py += Math.sin(a) * 14; x.lineTo(px, py); x.stroke(); } }
  const t = new THREE.CanvasTexture(c), mat = new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false }), geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
  areas.forEach(([x0, z0, w, d], a) => { for (let i = 0; i < w * d / 9; i++) { const s = semente + a * 313 + i, m = new THREE.Mesh(geo, mat); m.position.set(x0 + R(s) * w, .022 + i * .00004, z0 + R(s + .4) * d); m.rotation.y = R(s + .8) * 6.28; m.scale.setScalar(1 + R(s + .2) * 2); m.receiveShadow = true; g.add(m); } });
}
function entulho(g, areas, semente) {
  const pedra = [], folha = [], lixo = ['beercan_ground', 'dentedcan', 'paperbag_ground', 'canopen', 'popcandiet', 'garbagebag_ground'];
  areas.forEach(([x0, z0, w, d], a) => {
    for (let i = 0; i < w * d / 7; i++) { const s = semente + a * 131 + i, cx = x0 + R(s) * w, cz = z0 + R(s + .5) * d;
      for (let k = 0; k < 4; k++) pedra.push([cx + (R(s + k) - .5) * .5, .02, cz + (R(s + k + .2) - .5) * .5, .03 + R(s + k + .4) * (k ? .05 : .13), R(k + s) * 6, R(s + k + .1) * 3]); }
    for (let i = 0; i < w * d * 1.6; i++) { const s = semente + a * 71 + i; folha.push([x0 + R(s) * w, .026 + R(s + .1) * .006, z0 + R(s + .2) * d, .5 + R(s + .3), R(s + .4) * 6.28]); }
    for (let i = 0; i < w * d / 16; i++) { const s = semente + a * 53 + i, n = lixo[Math.floor(R(s) * lixo.length)], o = item(n, n === 'garbagebag_ground' ? .55 : .16); o.position.set(x0 + R(s + .3) * w, .02, z0 + R(s + .6) * d); o.rotation.y = R(s + .9) * 6.28; o.traverse(m => { if (m.isMesh) m.castShadow = true; }); g.add(o); }
  });
  instancias(g, new THREE.DodecahedronGeometry(1, 0), lam('#77736a', { flatShading: true }), pedra);
  const geo = new THREE.CircleGeometry(.05, 5); geo.rotateX(-Math.PI / 2); instancias(g, geo, lam('#8a6a2c', { side: THREE.DoubleSide }), folha);
}
// trepadeira subindo parede e tábuas pregadas nas janelas (paredes no formato da Sandbox: {x, z, lado, abertura})
// lado de dentro de uma casa em que se entra: mato e reboco caído ficam só por fora
const porDentro = (casa, x, z) => casa && x > casa[0] && x < casa[2] && z > casa[1] && z < casa[3];
function paredesVelhas(g, paredes, semente, fracao = .35, casa = null) {
  const folhas = [], tabua = lam('#6b4c2e');
  paredes.forEach((q, i) => {
    if (q.andar) return; const s = semente + i, ao = q.lado === 'o', em = (u, y, fora) => ao ? [q.x + fora, y, q.z + u] : [q.x + u, y, q.z + fora];
    if (q.abertura === 'janela' && R(s) < .7) for (const [y, inc] of [[1.25, .28], [1.7, -.22]]) for (const lado of [-.12, .12]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.06, .15, .03), tabua); m.position.set(...em(.5, y, lado)); m.rotation.set(0, ao ? Math.PI / 2 : 0, 0); m.rotateZ(inc); m.castShadow = true; g.add(m); }
    if (R(s + .5) > fracao || q.abertura) return; const alto = .7 + R(s + .7) * 1.6;
    for (const lado of [-.11, .11]) if (!porDentro(casa, ao ? q.x + lado : q.x + .5, ao ? q.z + .5 : q.z + lado)) for (let k = 0; k < 70; k++) { const y = R(s * 3 + k) * R(s + k * 2) * alto + .02, u = R(s + k) * (1 - y / 3.2) + R(s) * y / 3.2; folhas.push([...em(u, y, lado + Math.sign(lado) * R(k + s) * .03), .5 + R(k) * .8, (ao ? Math.PI / 2 : 0) + (lado < 0 ? Math.PI : 0), R(k + .5) - .5, undefined, Math.PI + (R(k + s * 2) - .5) * 2.4]); }
  });
  const folha = new THREE.Shape(); folha.moveTo(0, -.085); folha.quadraticCurveTo(.085, -.035, 0, .11); folha.quadraticCurveTo(-.085, -.035, 0, -.085);   // com ponta: hexágono lia como bolinha
  const geo = new THREE.ShapeGeometry(folha, 4); if (folhas.length) instancias(g, geo, lam('#3f6226', { side: THREE.DoubleSide }), folhas);
}
// parede ferida: fuligem, reboco caído até o tijolo e o entulho no pé
function feridas(g, paredes, semente, casa = null) {
  const pinta = (tijolo) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const forma = (r) => { x.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.283, q = r * (.55 + R(i * 7 + (tijolo ? 3 : 9)) * .55); x[i ? 'lineTo' : 'moveTo'](128 + Math.cos(a) * q, 128 + Math.sin(a) * q); } x.closePath(); };
    if (tijolo) { x.save(); forma(118); x.clip(); x.fillStyle = '#3a2a22'; x.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 24) for (let px = (y / 24) % 2 * -24; px < 256; px += 48) { x.fillStyle = `hsl(14,${34 + R(px + y) * 12}%,${22 + R(px * 3 + y) * 12}%)`; x.fillRect(px + 2, y + 2, 44, 20); } x.restore(); forma(118); x.strokeStyle = 'rgba(20,12,8,.9)'; x.lineWidth = 7; x.stroke(); }
    // escorrido de chuva e fuligem: riscos finos para baixo (a mancha redonda parecia furo ou bug na parede)
    else for (let i = 0; i < 28; i++) { const px = 38 + R(i * 3 + 1) * 176, y0 = 16 + R(i + 4) * 60, h = 70 + R(i * 7 + 2) * 160, gr = x.createLinearGradient(0, y0, 0, y0 + h);
      gr.addColorStop(0, 'rgba(22,16,11,.3)'); gr.addColorStop(1, 'rgba(22,16,11,0)'); x.fillStyle = gr; x.fillRect(px, y0, 3 + R(i * 5 + 2) * 9, h); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false }); };
  const mats = [pinta(true), pinta(false)], geo = new THREE.PlaneGeometry(1, 1), pedra = [];
  paredes.forEach((q, i) => {
    const s = semente + i * 3; if (q.andar || q.abertura || R(s) > .45) return; const ao = q.lado === 'o', k = R(s + 1) < .55 ? 0 : 1, tam = .55 + R(s + 2) * .7, y = .3 + R(s + 3) * 1.3;
    for (const lado of [-.19, .19]) { if (porDentro(casa, ao ? q.x + lado : q.x + .5, ao ? q.z + .5 : q.z + lado)) continue; const m = new THREE.Mesh(geo, mats[k]); m.position.set(ao ? q.x + lado : q.x + .5, y, ao ? q.z + .5 : q.z + lado); m.rotation.y = (ao ? Math.PI / 2 : 0) + (lado < 0 ? Math.PI : 0); m.scale.set(Math.min(1, tam), tam * .9, 1); g.add(m); }
    if (!k) for (let j = 0; j < 9; j++) { const u = R(s + j), f = (R(s + j + .5) - .5) * .8; pedra.push([ao ? q.x + f : q.x + u, .03, ao ? q.z + u : q.z + f, .04 + R(j + s) * .1, R(j) * 6, R(j + 1) * 3]); }
  });
  if (pedra.length) instancias(g, new THREE.DodecahedronGeometry(1, 0), lam('#7a5c4c', { flatShading: true }), pedra);
}
// carro parado há meses: tinta apagada e suja (a malha e o modelo continuam os do jogo)
export function encardir(raiz) {
  raiz.traverse(m => { if (!m.isMesh || !m.material?.color) return; let q = m, carro = false; while (q) { if (/^veiculo/.test(q.userData.uid || '')) carro = true; q = q.parent; } if (!carro) return;
    m.material = m.material.clone(); m.material.color.multiply(new THREE.Color('#8d7a62')); if (m.material.shininess !== undefined) m.material.shininess = 2; });
}
export async function ruina(L, { areas = [], matoEm = areas, paredes = [], carros = [], semente = 7, densidade = .85, lixo = true, casa = null } = {}) {
  const g = new THREE.Group(); g.userData.uid = 'ruina';
  rachaduras(g, areas, semente); if (lixo) entulho(g, areas, semente + 100); mato(g, matoEm, semente + 200, densidade); paredesVelhas(g, paredes, semente + 300, .6, casa); feridas(g, paredes, semente + 400, casa); encardir(L.raiz);
  for (const [tipo, x, z, ry] of carros) { await PZ.loadVeiculos([tipo]); const v = PZ.vehicle(tipo, 'vermelho', {}); v.position.set(x, -.04, z); v.rotation.y = ry; v.userData.uid = 'sucata'; g.add(v); mato(g, [[x - 2, z - 1.1, 4, 2.2]], semente + x, 2.2); }
  L.raiz.add(g); return g;
}
