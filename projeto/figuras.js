// Animais, zumbis e personagem para a Sandbox: a figura é montada aqui com o mesmo código do vídeo (cena.js) e vai como malha
// com pele; cada animação do jogo vira os ossos quadro a quadro, um arquivo por esqueleto (serve para todas as figuras dele).
//  figura: { esq, anim, anims: [clipes], partes: [{pos, uv?, cor?, idx, tex?, flip?, tinta, luz, espelho, ossos, inv, si, sw}] }
//  clipe:  { periodo, passo (quadros a 30 por segundo), ossos: [nomes], d: base64 int16 [quadros][ossos][12] }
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
const centro = new THREE.Vector3(500.5, 0, 500.5);   // centro do ladrilho (0, 0) da cena em (500, 500)
const noCentro = new THREE.Matrix4().makeTranslation(-centro.x, -centro.y, -centro.z);
const doOsso = n => (n ? n.isBone ? n : doOsso(n.parent) : null);

// peça rígida (taco na mão, olho do bicho) vira pele de um osso só; `grip` é o ponto da mão do boneco guia, fora do esqueleto do jogo
function parte(m, mao, grip) {
  const g = m.geometry, mat = Array.isArray(m.material) ? m.material[0] : m.material, p = g.attributes.position;
  let ossos, inv, si = [], sw = [], antes;
  if (m.isSkinnedMesh) {
    // pesos somando 0,999 passam na placa de vídeo, mas aqui, longe da origem (cena em 500, 500), viravam pontas de meio metro
    m.normalizeSkinWeights();
    ossos = m.skeleton.bones.map(b => b.name); inv = m.skeleton.boneInverses; antes = m.bindMatrix;
    si = Array.from(g.attributes.skinIndex.array); sw = arred(g.attributes.skinWeight.array);
  } else {
    let no = m, preso = false; for (; no; no = no.parent) if (no === grip) preso = true;
    const b = preso ? mao : doOsso(m.parent);
    ossos = [b ? b.name : '']; inv = [new THREE.Matrix4()];
    antes = (b ? b.matrixWorld.clone().invert() : noCentro.clone()).multiply(m.matrixWorld);
    for (let i = 0; i < p.count; i++) { si.push(0, 0, 0, 0); sw.push(1, 0, 0, 0); }
  }
  const v = new THREE.Vector3(), pos = [];
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(antes); pos.push(v.x, v.y, v.z); }
  const idx = g.index ? Array.from(g.index.array) : Array.from({ length: p.count }, (_, i) => i);
  // malha espelhada (o formato do jogo): quem desenha inverte o lado dos triângulos depois de calcular as normais
  const raiz = m.isSkinnedMesh ? m.skeleton.bones[si[0]] : doOsso(m.parent);
  const final = (raiz ? raiz.matrixWorld.clone() : new THREE.Matrix4()).multiply(inv[m.isSkinnedMesh ? si[0] : 0]).multiply(antes);
  const r = { pos: arred(pos), idx, ossos, inv: inv.flatMap(x => arred(x.elements, 1e5)), si, sw, espelho: final.determinant() < 0,
    tinta: '#' + mat.color.getHexString(), luz: !mat.isMeshBasicMaterial };
  if (mat.map) { r.uv = arred(g.attributes.uv.array); r.tex = textura(mat.map); r.flip = mat.map.flipY; }
  if (mat.vertexColors && g.attributes.color) r.cor = arred(g.attributes.color.array, 1e3);
  return r;
}

const PALCO = [...scene.children];
const FIG = ['animal', 'zumbi', 'sobrevivente', 'iso', 'porta'];   // iso e porta: peças paradas, sem esqueleto
const itens = Object.values(catalogo);
window.__ids = itens.filter(i => FIG.includes(i.cena?.como)).map(i => i.id);

// esqueleto = quem pode usar o mesmo arquivo de animação: homens, mulheres e cada bicho
const esqueleto = c => c.como === 'animal' ? c.malha : (c.como === 'zumbi' ? Z[c.n].pz.sex : S.pz.sex);
const padrao = c => c.como === 'animal' ? c.clips + '_idle' : c.como === 'zumbi' ? 'z_idle' : 's_idle';
const anims = c => itens.filter(i => i.cena?.como === 'pose' && (c.como === 'animal'
  ? i.cena.de === 'animal' && i.cena.clip.startsWith(c.clips + '_')
  : i.cena.de === c.como)).map(i => i.cena.clip);

async function montar(id, anim) {
  for (const c of PALCO) if (!c.isLight) c.visible = false;
  S.g.visible = false; Z.forEach(z => z.g.visible = false);
  const r = await montarSandbox({ pisos: [], paredes: [], objetos: [{ item: id, anim, x: 0, z: 0, andar: 0, rot: 0, w: 1, d: 1 }] }, catalogo);
  if (r.faltando.length) throw new Error('sem suporte: ' + r.faltando.join(', '));
  const quadro = f => { r.atualizar(f); draw(); scene.updateMatrixWorld(true); };
  const raizes = () => [...r.C.G.children, ...[S, ...Z].filter(h => h.g.visible).map(h => h.g)];
  return { r, quadro, raizes };
}

window.__figura = async id => {
  const c = catalogo[id].cena;
  const { r, quadro, raizes } = await montar(id);
  quadro(0);
  const vivo = c.como !== 'iso' && c.como !== 'porta';
  const h = !vivo || c.como === 'animal' ? null : c.como === 'zumbi' ? Z[c.n] : S;
  const partes = [];
  for (const o of raizes()) o.traverse(m => {
    if (!m.isMesh || !aparece(m)) return;
    const mat = Array.isArray(m.material) ? m.material[0] : m.material;
    if (mat.transparent && !mat.map) return;   // sombra desenhada no chão: a Sandbox faz a própria
    partes.push(parte(m, h?.pz.bones.Bip01_R_Hand, h?.grip));
  });
  r.C.G.removeFromParent();
  if (!partes.length) throw new Error('nenhuma malha');
  return vivo ? { esq: esqueleto(c), anim: padrao(c), anims: anims(c), partes } : { esq: null, anim: null, anims: [], partes };
};

// um clipe nos ossos da figura `id`: a cada 2 quadros (15 por segundo; a Sandbox interpola)
window.__clipe = async (id, clip) => {
  const c = catalogo[id].cena, humano = c.como !== 'animal';
  const idle = clip === padrao(c) && !itens.some(i => i.cena?.como === 'pose' && i.cena.clip === clip);
  const { r, quadro, raizes } = await montar(id, idle ? undefined : 'animacao.' + clip);
  quadro(0);   // a figura só fica visível depois do primeiro quadro
  const ossos = [];
  for (const o of raizes()) o.traverse(m => { if (m.isBone && !ossos.includes(m)) ossos.push(m); });
  const periodo = Math.max(1, (PZ.clipLen(clip) - 1) / ((humano && PZ.AJUSTE_CLIP[clip]?.vel) || 1));
  const passo = periodo / Math.max(1, Math.round(periodo / 2)), n = Math.round(periodo / passo);
  const d = new Int16Array(n * ossos.length * 12), m4 = new THREE.Matrix4();
  let k = 0;
  for (let q = 0; q < n; q++) {
    quadro(q * passo);
    for (const b of ossos) {
      const e = m4.multiplyMatrices(noCentro, b.matrixWorld).elements;
      for (const i of [0, 1, 2, 4, 5, 6, 8, 9, 10]) d[k++] = Math.max(-32767, Math.min(32767, Math.round(e[i] * 16000)));
      for (const i of [12, 13, 14]) d[k++] = Math.max(-32767, Math.min(32767, Math.round(e[i] * 4000)));
    }
  }
  r.C.G.removeFromParent();
  if (!ossos.length) throw new Error('figura sem ossos');
  const bytes = new Uint8Array(d.buffer);
  let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return { periodo, passo, ossos: ossos.map(b => b.name), d: btoa(bin) };
};
window.__done = true;
