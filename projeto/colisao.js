// COLISÃO (25/12, Bruno: "evite personagem atravessando elementos"): mede por número o que o olho perde.
//   corpo: raios ao longo dos ossos (com a grossura de cada parte) contra a malha de cada objeto; o transparente da textura não conta.
//   câmera: raio até o pescoço e a bacia (tapado) e raios curtos em volta do olho (câmera dentro de objeto).
// Uso: const medir = medidor(THREE); medir({ h, raizes: [grupo, ...], camera, piso }) -> { corpo: {objeto: [partes]}, camera: [..] }
// Quem roda a varredura no tempo: pipeline/colisoes.mjs (a página expõe window.__colide(t)).
export function medidor(THREE) {
  const R = new THREE.Raycaster(), A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3(), U = new THREE.Vector3(), Vv = new THREE.Vector3(), o = new THREE.Vector3();
  const cacheAlfa = new Map();
  function alfaDe(img) {
    let c = cacheAlfa.get(img); if (c !== undefined) return c;
    const w = img.width, h = img.height; if (!w || !h) { cacheAlfa.set(img, null); return null; }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    try { c = { w, h, d: x.getImageData(0, 0, w, h).data }; } catch { c = null; }
    cacheAlfa.set(img, c); return c;
  }
  const uv = new THREE.Vector2();
  function opaco(hit) {
    const m = Array.isArray(hit.object.material) ? hit.object.material[hit.face?.materialIndex || 0] : hit.object.material;
    if (!m || !m.visible || m.colorWrite === false || (m.transparent && m.opacity < .35) || m.blending === THREE.AdditiveBlending) return false;
    if (!m.map || !hit.uv || !(m.alphaTest > 0 || m.transparent)) return true;
    const img = m.map.image; if (!img) return true;
    const a = alfaDe(img); if (!a) return true;
    uv.copy(hit.uv); m.map.updateMatrix(); m.map.transformUv(uv);
    const px = Math.min(a.w - 1, Math.max(0, Math.floor(uv.x * a.w))), py = Math.min(a.h - 1, Math.max(0, Math.floor(uv.y * a.h)));
    return a.d[(py * a.w + px) * 4 + 3] > 120;
  }
  const visivel = m => { for (let p = m; p; p = p.parent) if (!p.visible) return false; return true; };
  const nome = m => { for (let p = m; p; p = p.parent) { const u = p.userData; if (u.tile || u.item || u.uid) return String(u.tile || u.item || u.uid) + (u.uid && u.uid !== u.item ? '#' + u.uid : ''); } return m.name || m.geometry.type; };
  // partes do corpo: [osso de, osso para, raio, nome]
  const PARTES = [['Pelvis', 'Spine1', .14, 'tronco'], ['Spine1', 'Neck', .15, 'tronco'], ['Neck', 'Head', .09, 'cabeça'],
    ['L_UpperArm', 'L_Forearm', .06, 'braço'], ['L_Forearm', 'L_Hand', .045, 'braço'], ['R_UpperArm', 'R_Forearm', .06, 'braço'], ['R_Forearm', 'R_Hand', .045, 'braço'],
    ['L_Thigh', 'L_Calf', .08, 'perna'], ['L_Calf', 'L_Foot', .06, 'perna'], ['R_Thigh', 'R_Calf', .08, 'perna'], ['R_Calf', 'R_Foot', .06, 'perna']];
  const bb = new THREE.Box3(), corpo = new THREE.Box3(), loc = new THREE.Box3(), inv = new THREE.Matrix4(), q = new THREE.Vector3();
  const caixaDe = m => { if (m.isSkinnedMesh) { m.boundingSphere = null; m.boundingBox = null; m.computeBoundingBox(); return bb.copy(m.boundingBox).applyMatrix4(m.matrixWorld); }
    return bb.setFromObject(m); };
  function obstaculos(raizes, piso) {
    const lista = [];
    for (const r of raizes) if (r) r.traverse(m => { if (!m.isMesh || !visivel(m) || m.isInstancedMesh && !m.count) return; const c = caixaDe(m); if (c.isEmpty() || c.max.y < piso + .09) return; lista.push({ m, c: c.clone() }); });
    return lista;
  }
  const primeiro = (objs, de, ate, folga = 0) => { D.subVectors(ate, de); const d = D.length(); if (d < 1e-4) return null; R.set(de, D.divideScalar(d)); R.near = 0; R.far = d - folga;
    for (const h of R.intersectObjects(objs, false)) if (opaco(h)) return h; return null; };
  return function medir({ h, raizes, camera, piso = 0 }) {
    const res = { corpo: {}, camera: [] };
    const lista = obstaculos(raizes, piso);
    camera.updateMatrixWorld(true); const olho = camera.getWorldPosition(new THREE.Vector3()); R.camera = camera;
    if (!h || !h.g.visible) return res;
    h.g.updateMatrixWorld(true);
    const osso = n => h.pz.bones['Bip01_' + n].getWorldPosition(new THREE.Vector3());
    corpo.makeEmpty(); for (const [a, b] of PARTES) { corpo.expandByPoint(osso(a)); corpo.expandByPoint(osso(b)); } corpo.expandByScalar(.2);
    const perto = lista.filter(x => x.c.intersectsBox(corpo));
    const marca = (m, parte) => { const n = nome(m); (res.corpo[n] ??= []).includes(parte) || res.corpo[n].push(parte); };
    if (perto.length) {
      const objs = perto.map(x => x.m);
      for (const [a, b, raio, parte] of PARTES) {
        A.copy(osso(a)); B.copy(osso(b));
        if (parte === 'perna' && b.endsWith('Foot')) B.y = Math.max(B.y, piso + .1);
        D.subVectors(B, A).normalize(); U.set(1, 0, 0); if (Math.abs(D.x) > .8) U.set(0, 0, 1); U.cross(D).normalize(); Vv.crossVectors(D, U).normalize();
        for (const [du, dv] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
          o.set(0, 0, 0).addScaledVector(U, du * raio).addScaledVector(Vv, dv * raio);
          const p0 = A.clone().add(o), p1 = B.clone().add(o);
          const hit = primeiro(objs, p0, p1) || primeiro(objs, p1, p0); if (hit) marca(hit.object, parte);
        }
        // 25/12: cerca e planta são planos EM PÉ, paralelos ao osso; o raio atravessado na largura da parte é que os pega
        for (const t of [0, .33, .67, 1]) { const c = A.clone().lerp(B, t);
          for (const [ex, ez] of [[1, 0], [0, 1], [.7, .7], [.7, -.7]]) { o.set(ex * raio, 0, ez * raio); const p0 = c.clone().sub(o), p1 = c.clone().add(o); const hit = primeiro(objs, p0, p1) || primeiro(objs, p1, p0); if (hit) marca(hit.object, parte); } }
        // parte inteira dentro de uma caixa fechada (nenhum raio cruza parede): confere o meio do osso
        for (const x of perto) { const g = x.m.geometry; if (g.type !== 'BoxGeometry') continue; if (!g.boundingBox) g.computeBoundingBox(); loc.copy(g.boundingBox).expandByScalar(-.03); if (loc.isEmpty()) continue;
          q.lerpVectors(A, B, .5).applyMatrix4(inv.copy(x.m.matrixWorld).invert()); if (loc.containsPoint(q)) marca(x.m, parte); }
      }
    }
    // o que está na mão (vara, regador, ferramenta): as diagonais da caixa da própria malha também não podem cruzar nada
    const mao = [];
    for (const n of ['Bip01_Prop1', 'Bip01_Prop2']) h.pz.bones[n]?.traverse(m => { if (m.isMesh && visivel(m)) mao.push(m); });
    for (const m of mao) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const g = m.geometry.boundingBox;
      const canto = i => new THREE.Vector3(i & 1 ? g.max.x : g.min.x, i & 2 ? g.max.y : g.min.y, i & 4 ? g.max.z : g.min.z).applyMatrix4(m.matrixWorld);
      const cx = new THREE.Box3().setFromObject(m), objs = lista.filter(x => x.c.intersectsBox(cx)).map(x => x.m); if (!objs.length) continue;
      for (const [i, j] of [[0, 7], [1, 6], [2, 5], [3, 4]]) { const p0 = canto(i), p1 = canto(j), hit = primeiro(objs, p0, p1) || primeiro(objs, p1, p0); if (hit) marca(hit.object, 'mão: ' + (m.userData.item || 'item')); } }
    // câmera
    const todos = lista.map(x => x.m);
    let tapado = null, n = 0;
    for (const alvo of [osso('Neck'), osso('Pelvis'), osso('Head')]) { const hit = primeiro(todos, olho, alvo, .25); if (hit) { n++; tapado = nome(hit.object); } }
    if (n >= 2) res.camera.push('tapado por ' + tapado);
    for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const hit = primeiro(todos, olho, olho.clone().add(q.set(...d).multiplyScalar(.22))); if (hit) { res.camera.push('câmera colada em ' + nome(hit.object)); break; } }
    return res;
  };
}
