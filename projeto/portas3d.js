// portas3d.js — porta e portão 3D DO JOGO (regra 14): malha .glb de media/models_X/IsoObject (assets/pz/portas_moveis.js, gerado por
// pipeline/pz/add_moveis.py) com a animação Open/Close do próprio arquivo. Posição, giro e escala = spriteModels.txt (campo m3d do moveis.js).
// Textura: porta comum (standard_door/pair_door) = o PRÓPRIO sprite do jogo (assets/tiles); portão = textura IsoObject do jogo (embutida no portas.js).
// Convenção do jogo, conferida pela silhueta contra o sprite (fechada e aberta, W e N): a malha e os pivôs dos ossos são espelhados em x,
// a rotação do osso fica como no arquivo; depois gira r[1] graus em y, escala s e soma t (no ladrilho, centro = 0).
// Pele: cada vértice segue 1 osso (DoorBone/PostBone; peso 1 nas portas do jogo), calculada aqui a cada quadro.
import { THREE } from './engine.js';
import P from './assets/pz/portas_moveis.js';

const TEX = {};
function textura(nome) {
  if (TEX[nome]) return TEX[nome];
  const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false;   // UV do glTF: origem em cima
  t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter;
  const pend = window.__TILES || (window.__TILES = []);
  pend.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); };
    im.onerror = () => { console.warn('porta 3D: textura ausente ' + nome); res(); };
    im.src = nome.includes('/') ? P.tex[nome] : './assets/tiles/' + nome + '.png'; }));
  return TEX[nome] = t;
}
// valor do canal no tempo t (s): rotação = slerp entre as chaves; translação/escala = lerp
function canal([, path, ts, vs], t) {
  let k = 0; while (k < ts.length - 1 && ts[k + 1] < t) k++;
  const a = vs[k], b = vs[Math.min(k + 1, vs.length - 1)], u = k + 1 < ts.length ? Math.max(0, Math.min(1, (t - ts[k]) / ((ts[k + 1] - ts[k]) || 1))) : 0;
  if (path === 'rotation') return new THREE.Quaternion(...a).slerp(new THREE.Quaternion(...b), u);
  return new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), u);
}
export const temPorta3d = m => !!(m && m.glb && P.mesh[m.glb]);
// m = m3d de uma direção (moveis.js). Devolve { g (Group no ladrilho), set(anim, t) com t em segundos, dur(anim) }
export function porta3d(m) {
  const M = P.mesh[m.glb]; if (!M) throw new Error('porta 3D ausente: ' + m.glb);
  const n = M.pos.length / 3, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(M.uv), 2)); geo.setIndex(M.idx);
  const mat = new THREE.MeshBasicMaterial({ map: textura(m.tex), alphaTest: .45, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat), g = new THREE.Group(); g.add(mesh);
  g.position.set(...m.t); g.rotation.y = m.r[1] * Math.PI / 180; g.scale.setScalar(m.s);
  const v = new THREE.Vector3();
  function set(anim, t) {
    const A = M.anims[anim] || { ch: [] }, R = {}, T = {};
    M.bones.forEach((b, k) => { R[k] = new THREE.Quaternion(...b.r); T[k] = new THREE.Vector3(...b.t); });
    for (const c of A.ch) { if (c[1] === 'rotation') R[c[0]] = canal(c, t); else if (c[1] === 'translation') T[c[0]] = canal(c, t); }
    for (let i = 0; i < n; i++) { const b = M.j[i], B = M.bones[b].t;
      v.set(-M.pos[i * 3] + B[0], M.pos[i * 3 + 1] - B[1], M.pos[i * 3 + 2] - B[2]).applyQuaternion(R[b]);   // espelho em x (pivô do osso também)
      pos[i * 3] = v.x - T[b].x; pos[i * 3 + 1] = v.y + T[b].y; pos[i * 3 + 2] = v.z + T[b].z; }
    geo.attributes.position.needsUpdate = true; geo.computeBoundingSphere();
  }
  set(m.anim || 'Open', 0);
  return { g, set, dur: anim => (M.anims[anim] || { dur: 0 }).dur };
}
