// longo/apocalipse.js (kit) — CIDADE ABANDONADA (26/12, Klistro: "tudo destruído, velho, vegetação assumindo áreas urbanas, ratos, guaxinim,
// veados ao fundo"). ruina(): mato rasgando o asfalto, rachaduras, entulho, folhas, carros queimados (malha do jogo), trepadeiras e janelas
// pregadas. criaFauna(): um bicho por vez, ao fundo do plano, só nas tomadas sem zumbi. Tudo determinístico.
import { THREE, PZ } from '../engine.js';
import { item, scene } from './motor.js';

const R = n => { const v = Math.sin(n * 57.31 + 4.7) * 43758.5453; return v - Math.floor(v); };
const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });

// moita: lâminas curvas com a ponta mais clara (uma geometria, centenas de instâncias)
function moitaGeo() {
  const p = [], c = [], base = new THREE.Color('#2f4a1c'), ponta = new THREE.Color('#9aa650');
  for (let i = 0; i < 11; i++) { const a = R(i) * 6.28, r = R(i + 30) * .11, h = .16 + R(i + 60) * .24, x = Math.cos(a) * r, z = Math.sin(a) * r, lx = Math.cos(a + 1.57) * .016, lz = Math.sin(a + 1.57) * .016, tx = x + Math.cos(a) * h * .5, tz = z + Math.sin(a) * h * .5;
    p.push(x - lx, 0, z - lz, x + lx, 0, z + lz, tx, h, tz); for (const k of [base, base, ponta]) c.push(k.r, k.g, k.b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}
function instancias(g, geo, mat, lista) {
  const m = new THREE.InstancedMesh(geo, mat, lista.length), d = new THREE.Object3D();
  lista.forEach(([x, y, z, s, ry, rx = 0, sy = s], i) => { d.position.set(x, y, z); d.rotation.set(rx, ry, 0); d.scale.set(s, sy, s); d.updateMatrix(); m.setMatrixAt(i, d.matrix); });
  m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
// área = [x0, z0, largura, profundidade] em coordenadas locais do mapa
function mato(g, areas, semente, densidade) {
  const lista = [];
  areas.forEach(([x0, z0, w, d], a) => { const n = Math.round(w * d * densidade);   // em touceiras: o mato nasce nas frestas, não espalhado igual
    for (let i = 0; i < n; i++) { const s = semente + a * 977 + i, cx = x0 + R(s) * w, cz = z0 + R(s + .5) * d, q = 1 + Math.floor(R(s + .7) * 6);
      for (let k = 0; k < q; k++) lista.push([cx + (R(s + k) - .5) * .8, 0, cz + (R(s + k + .3) - .5) * .35, .5 + R(s + k + .6) * .9, R(s + k + .9) * 6.28]); } });
  instancias(g, moitaGeo(), lam('#ffffff', { vertexColors: true, side: THREE.DoubleSide }), lista);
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
function paredesVelhas(g, paredes, semente, fracao = .35) {
  const folhas = [], tabua = lam('#6b4c2e');
  paredes.forEach((q, i) => {
    if (q.andar) return; const s = semente + i, ao = q.lado === 'o', em = (u, y, fora) => ao ? [q.x + fora, y, q.z + u] : [q.x + u, y, q.z + fora];
    if (q.abertura === 'janela' && R(s) < .7) for (const [y, inc] of [[1.25, .28], [1.7, -.22]]) for (const lado of [-.12, .12]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.06, .15, .03), tabua); m.position.set(...em(.5, y, lado)); m.rotation.set(0, ao ? Math.PI / 2 : 0, 0); m.rotateZ(inc); m.castShadow = true; g.add(m); }
    if (R(s + .5) > fracao || q.abertura) return; const alto = .7 + R(s + .7) * 1.6;
    for (const lado of [-.11, .11]) for (let k = 0; k < 70; k++) { const y = R(s * 3 + k) * R(s + k * 2) * alto + .02, u = R(s + k) * (1 - y / 3.2) + R(s) * y / 3.2; folhas.push([...em(u, y, lado + Math.sign(lado) * R(k + s) * .03), .5 + R(k) * .8, (ao ? Math.PI / 2 : 0) + (lado < 0 ? Math.PI : 0), R(k + .5) - .5]); }
  });
  const geo = new THREE.CircleGeometry(.075, 6); if (folhas.length) instancias(g, geo, lam('#3f6226', { side: THREE.DoubleSide }), folhas);
}
// parede ferida: fuligem, reboco caído até o tijolo e o entulho no pé
function feridas(g, paredes, semente) {
  const pinta = (tijolo) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const forma = (r) => { x.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.283, q = r * (.55 + R(i * 7 + (tijolo ? 3 : 9)) * .55); x[i ? 'lineTo' : 'moveTo'](128 + Math.cos(a) * q, 128 + Math.sin(a) * q); } x.closePath(); };
    if (tijolo) { x.save(); forma(118); x.clip(); x.fillStyle = '#3a2a22'; x.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 24) for (let px = (y / 24) % 2 * -24; px < 256; px += 48) { x.fillStyle = `hsl(14,${34 + R(px + y) * 12}%,${22 + R(px * 3 + y) * 12}%)`; x.fillRect(px + 2, y + 2, 44, 20); } x.restore(); forma(118); x.strokeStyle = 'rgba(20,12,8,.9)'; x.lineWidth = 7; x.stroke(); }
    else { const gr = x.createRadialGradient(128, 128, 8, 128, 128, 126); gr.addColorStop(0, 'rgba(8,6,5,.85)'); gr.addColorStop(.6, 'rgba(14,10,8,.5)'); gr.addColorStop(1, 'rgba(14,10,8,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false }); };
  const mats = [pinta(true), pinta(false)], geo = new THREE.PlaneGeometry(1, 1), pedra = [];
  paredes.forEach((q, i) => {
    const s = semente + i * 3; if (q.andar || q.abertura || R(s) > .45) return; const ao = q.lado === 'o', k = R(s + 1) < .55 ? 0 : 1, tam = .55 + R(s + 2) * .7, y = .3 + R(s + 3) * 1.3;
    for (const lado of [-.19, .19]) { const m = new THREE.Mesh(geo, mats[k]); m.position.set(ao ? q.x + lado : q.x + .5, y, ao ? q.z + .5 : q.z + lado); m.rotation.y = (ao ? Math.PI / 2 : 0) + (lado < 0 ? Math.PI : 0); m.scale.set(Math.min(1, tam), tam * .9, 1); g.add(m); }
    if (!k) for (let j = 0; j < 9; j++) { const u = R(s + j), f = (R(s + j + .5) - .5) * .8; pedra.push([ao ? q.x + f : q.x + u, .03, ao ? q.z + u : q.z + f, .04 + R(j + s) * .1, R(j) * 6, R(j + 1) * 3]); }
  });
  if (pedra.length) instancias(g, new THREE.DodecahedronGeometry(1, 0), lam('#7a5c4c', { flatShading: true }), pedra);
}
// carro parado há meses: tinta apagada e suja (a malha e o modelo continuam os do jogo)
export function encardir(raiz) {
  raiz.traverse(m => { if (!m.isMesh || !m.material?.color) return; let q = m, carro = false; while (q) { if (/^veiculo/.test(q.userData.uid || '')) carro = true; q = q.parent; } if (!carro) return;
    m.material = m.material.clone(); m.material.color.multiply(new THREE.Color('#8d7a62')); if (m.material.shininess !== undefined) m.material.shininess = 2; });
}
export async function ruina(L, { areas = [], matoEm = areas, paredes = [], carros = [], semente = 7, densidade = .85, lixo = true } = {}) {
  const g = new THREE.Group(); g.userData.uid = 'ruina';
  rachaduras(g, areas, semente); if (lixo) entulho(g, areas, semente + 100); mato(g, matoEm, semente + 200, densidade); paredesVelhas(g, paredes, semente + 300, .6); feridas(g, paredes, semente + 400); encardir(L.raiz);
  for (const [tipo, x, z, ry] of carros) { await PZ.loadVeiculos([tipo]); const v = PZ.vehicle(tipo, 'vermelho', {}); v.position.set(x, -.04, z); v.rotation.y = ry; v.userData.uid = 'sucata'; g.add(v); mato(g, [[x - 2, z - 1.1, 4, 2.2]], semente + x, 2.2); }
  L.raiz.add(g); return g;
}

// um bicho por tomada, ao fundo, andando e comendo. A posição é do MUNDO (decidida uma vez pela tomada), nunca da câmera: preso à câmera ele
// deslizava junto com o movimento dela (29/12, Klistro: "guaxinim deslizando e bugando"). O quadro segue a distância andada (pé no chão),
// o caminho passa só por lugar livre (parede, carro, móvel) e o corpo encosta no chão (chao = o quanto a malha afunda).
// passo = m por quadro do clipe de andar, medido na malha
const BICHO = { veado: { malha: 'A_doe', clipe: 'doe', s: 1.94, longe: 4.2, vel: .7, anda: 3.5, passo: .048, chao: .03 },
  guaxinim: { malha: 'A_raccoon', clipe: 'raccoon', s: 1.94, longe: 3.4, vel: .42, anda: 4, passo: .022, chao: .005 },
  rato: { malha: 'A_rat', clipe: 'rat', s: 1.94, longe: 2.2, vel: .6, anda: 2.5, passo: .017, chao: .065 } };
export function criaFauna(L) {
  const feitos = new Map(), planos = new Map(), Q = [];
  const livre = (m, x, z) => m.livre(x - m.O.x, z - m.O.z, .3) && !(m.raiz.userData.pegadas || []).some(p => Math.hypot(x - m.O.x - p.x, z - m.O.z - p.z) < p.r + .25);
  // ao fundo do assunto, atravessando o quadro: só onde a câmera da tomada o enxerga, fora de trás do painel e sem parede nem carro na frente
  const RC = new THREE.Raycaster(), paredes = new Map();
  // o que tapa a vista: paredes e peças do mapa mais os carros do cenário (os do pátio não estão em solidos)
  const tapa = m => { let v = paredes.get(m); if (!v) { m.raiz.updateMatrixWorld(true); v = [...m.solidos.children]; m.raiz.traverse(o => { if (/^(veiculo|sucata)/.test(o.userData.uid || '')) v.push(o); }); paredes.set(m, v); } return v; };
  const olheiro = new THREE.PerspectiveCamera(40, 16 / 9, .05, 500);
  function caminho(e, m, r, lado) {
    const { olho, alvo, fov, W, H } = r, total = e.vel * e.anda, n = Math.hypot(alvo.x - olho.x, alvo.z - olho.z) || 1, fx = (alvo.x - olho.x) / n, fz = (alvo.z - olho.z) / n, dx = -fz, dz = fx;
    olheiro.fov = fov; olheiro.aspect = W / H; olheiro.position.copy(olho); olheiro.lookAt(alvo);
    if (r.lado > 1) olheiro.setViewOffset(W, H, -r.lado, 0, W, H); else olheiro.clearViewOffset();
    olheiro.updateProjectionMatrix(); olheiro.updateMatrixWorld(true);
    const visto = (x, z) => { const p = new THREE.Vector3(x, .3, z), v = p.clone().sub(olho), d = v.length(); p.project(olheiro);
      const px = (p.x + 1) / 2, py = (1 - p.y) / 2;
      if (p.z > 1 || d > 17 || px < (r.lado > 1 ? .33 : .05) || px > .95 || py < .16 || py > .94) return false;
      RC.set(olho, v.divideScalar(d)); RC.far = d - .4; return !RC.intersectObjects(tapa(m), true).length; };
    for (const longe of [1, .7, 1.35, .4, .15, 1.8, -.15]) for (const l of [lado, -lado]) for (const fora of [.45, .75, .2, 1.05, 0]) {
      const x = alvo.x + fx * e.longe * longe + dx * l * e.longe * fora, z = alvo.z + fz * e.longe * longe + dz * l * e.longe * fora, vx = -dx * l, vz = -dz * l;
      if ([.4, 1].every(q => visto(x + vx * total * q, z + vz * total * q)) && [0, .25, .5, .75, 1].every(q => livre(m, x + vx * total * q, z + vz * total * q))) return { x, z, vx, vz };
    }
    return null;
  }
  const pose = (o, e, nome, f) => { const c = e.clipe + nome; const tem = PZ.MODELS.clips[c] ? c : e.clipe + '_idle'; if (PZ.MODELS.clips[tem]) PZ.animalClip(o, tem, f, true); };
  return {
    esconde() { for (const o of feitos.values()) o.visible = false; },
    mostra({ especie, l, k, vista, s, lado = 1 }) {
      const e = BICHO[especie], chave = k + especie;
      let c = planos.get(chave); if (c === undefined) { const r = vista(); planos.set(chave, c = r ? caminho(e, L[l], r, lado) : null); }
      if (!c) return;
      let o = feitos.get(l + especie);
      if (!o) { o = PZ.animalPZ(e.malha, e.s); o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); scene.add(o); feitos.set(l + especie, o); }
      const d = e.vel * Math.min(s, e.anda);
      o.visible = true; o.position.set(c.x + c.vx * d, e.chao, c.z + c.vz * d); o.rotation.y = Math.atan2(c.vx, c.vz);
      if (s <= e.anda) pose(o, e, '_walk', d / e.passo);
      else {   // parou: come (entra misturado, sem pulo de pose)
        const q = Math.min(1, (s - e.anda) / .35);
        if (q < 1) { pose(o, e, '_walk', d / e.passo); o.userData.anim.order.forEach((b, i) => (Q[i] ??= b.quaternion.clone()).copy(b.quaternion)); }
        pose(o, e, '_eat', (s - e.anda) * 24);
        if (q < 1) o.userData.anim.order.forEach((b, i) => b.quaternion.slerp(Q[i], 1 - q));
      }
      o.updateMatrixWorld(true);
    },
  };
}
