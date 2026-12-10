// Animais, zumbis e personagem para a Sandbox: a Central não tem o esqueleto do jogo, então a figura é posada aqui, com o
// mesmo código do vídeo (cena.js), e vai como malha parada. Formato: { partes: [{pos, uv?, cor?, idx, tex?, flip?, tinta, luz}] }.
// Coordenadas no ladrilho da Sandbox: centro em x/z = 0, chão em y = 0, frente = -z.
import { THREE, scene, draw, S, Z, PZ } from './engine.js';
import { montarSandbox } from './cena.js';

const ler = url => new Promise((ok, erro) => { const r = new XMLHttpRequest(); r.onload = () => ok(JSON.parse(r.responseText)); r.onerror = erro; r.open('GET', url); r.send(); });
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const arred = (a, n = 1e4) => Array.from(a, v => Math.round(v * n) / n);

const imagens = new Map();
function textura(t, max = 256) {
  if (!imagens.has(t.uuid)) {
    const im = t.image, k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    imagens.set(t.uuid, c.toDataURL('image/png'));
  }
  return imagens.get(t.uuid);
}

const aparece = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function parte(m, centro) {
  const g = m.geometry, mat = Array.isArray(m.material) ? m.material[0] : m.material, p = g.attributes.position;
  const v = new THREE.Vector3(), pos = [];
  // pesos somando 0,999 passam na placa de vídeo, mas aqui, longe da origem (cena em 500, 500), viravam pontas de meio metro
  if (m.isSkinnedMesh) { m.normalizeSkinWeights(); m.skeleton.update(); }
  for (let i = 0; i < p.count; i++) { m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld).sub(centro); pos.push(v.x, v.y, v.z); }
  const idx = g.index ? Array.from(g.index.array) : Array.from({ length: p.count }, (_, i) => i);
  if (m.matrixWorld.determinant() < 0) for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];   // malha espelhada
  const r = { pos: arred(pos), idx, tinta: '#' + mat.color.getHexString(), luz: !mat.isMeshBasicMaterial };
  if (mat.map) { r.uv = arred(g.attributes.uv.array); r.tex = textura(mat.map); r.flip = mat.map.flipY; }
  if (mat.vertexColors && g.attributes.color) r.cor = arred(g.attributes.color.array, 1e3);
  return r;
}

const PALCO = [...scene.children];
window.__ids = Object.values(catalogo).filter(i => ['animal', 'zumbi', 'sobrevivente'].includes(i.cena?.como)).map(i => i.id);
window.__figura = async id => {
  for (const c of PALCO) if (!c.isLight) c.visible = false;
  S.g.visible = false; Z.forEach(z => z.g.visible = false);
  const r = await montarSandbox({ pisos: [], paredes: [], objetos: [{ item: id, x: 0, z: 0, andar: 0, rot: 0, w: 1, d: 1 }] }, catalogo);
  if (r.faltando.length) throw new Error('sem suporte: ' + r.faltando.join(', '));
  r.atualizar(0); draw(); scene.updateMatrixWorld();
  const centro = new THREE.Vector3(500.5, 0, 500.5);   // centro do ladrilho (0, 0) da cena em (500, 500)
  const raizes = [...r.C.G.children, ...[S, ...Z].filter(h => h.g.visible).map(h => h.g)];
  const partes = [];
  for (const o of raizes) o.traverse(m => {
    if (!m.isMesh || !aparece(m)) return;
    const mat = Array.isArray(m.material) ? m.material[0] : m.material;
    if (mat.transparent && !mat.map) return;   // sombra desenhada no chão: a Sandbox faz a própria
    partes.push(parte(m, centro));
  });
  r.C.G.removeFromParent();
  if (!partes.length) throw new Error('nenhuma malha');
  return { partes };
};
window.__done = true;
