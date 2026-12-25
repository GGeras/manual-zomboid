// Peças paradas (porta, objeto, roupa, lugar pronto) vão sem esqueleto: { texs: [url], partes: [{pos, uv?, cor?, idx, t?, flip?, tinta, luz, op?, add?, gira?}] }
//  gira: [x, y, z] = placa (árvore, mato) que a Sandbox vira para a câmera em volta desse ponto.
//  copa: copa da árvore em caixas (vegetacao.js caixas3d): a Sandbox não clica nela e a peça ocupa só o ladrilho do tronco.
// Animais, zumbis e personagem para a Sandbox: a figura é montada aqui com o mesmo código do vídeo (cena.js) e vai como malha
// com pele; cada animação do jogo vira os ossos quadro a quadro, um arquivo por esqueleto (serve para todas as figuras dele).
//  figura: { esq, anim, anims: [clipes], partes: [{pos, uv?, cor?, idx, tex?, flip?, tinta, luz, espelho, ossos, inv, si, sw}] }
//  clipe:  { periodo, passo (quadros a 30 por segundo), ossos: [nomes], d: base64 int16 [quadros][ossos][12] }
// Coordenadas no ladrilho da Sandbox: centro em x/z = 0, chão em y = 0, frente = -z.
import { THREE, scene, draw, S, Z, PZ } from './engine.js';
import { montarSandbox, acaoDoClipe } from './cena.js';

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

// peças paradas: tudo vai em coordenadas do ladrilho, juntando o que usa a mesma textura (um lugar tem milhares de ladrilhos)
function parado(raizes) {
  const texs = [], grupos = new Map(), v = new THREE.Vector3(), m4 = new THREE.Matrix4(), n = new THREE.Matrix4();
  const juntar = (m, matriz, pivo) => {
    const g = m.geometry, mat = Array.isArray(m.material) ? m.material[0] : m.material, p = g.attributes.position;
    if (!p || (mat.transparent && !mat.map && !mat.vertexColors) || mat.opacity === 0) return;   // sombra e anéis desenhados: fora
    let t = -1;
    if (mat.map?.image?.width) { const url = textura(mat.map); t = texs.indexOf(url); if (t < 0) t = texs.push(url) - 1; }
    const op = mat.transparent && mat.opacity < 1 ? Math.round(mat.opacity * 100) / 100 : undefined, add = mat.blending === THREE.AdditiveBlending || undefined;
    const chave = [t, mat.color?.getHexString(), mat.isMeshBasicMaterial, op, add, mat.map?.flipY, !!(mat.vertexColors && g.attributes.color), pivo?.join(), !!m.userData.copa].join('|');
    let r = grupos.get(chave);
    if (!r) grupos.set(chave, r = { pos: [], idx: [], tinta: '#' + (mat.color?.getHexString() ?? 'ffffff'), luz: !mat.isMeshBasicMaterial, op, add, gira: pivo, ...(m.userData.copa ? { copa: true } : {}),
      ...(t >= 0 ? { t, flip: mat.map.flipY, uv: [] } : {}), ...(mat.vertexColors && g.attributes.color ? { cor: [] } : {}) });
    const base = r.pos.length / 3, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      if (m.isSkinnedMesh) m.getVertexPosition(i, v); else v.fromBufferAttribute(p, i);
      v.applyMatrix4(matriz).sub(centro); if (pivo) v.sub(new THREE.Vector3(...pivo));
      r.pos.push(...arred([v.x, v.y, v.z]));
      if (r.uv) r.uv.push(...arred(uv ? [uv.getX(i), uv.getY(i)] : [0, 0]));
      if (r.cor) r.cor.push(...arred([0, 1, 2].map(k => g.attributes.color.getComponent(i, k)), 1e3));
    }
    const idx = g.index ? Array.from(g.index.array) : Array.from({ length: p.count }, (_, i) => i);
    if (matriz.determinant() < 0) for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    for (const i of idx) r.idx.push(base + i);
  };
  for (const raiz of raizes) { raiz.updateMatrixWorld(true); raiz.traverse(m => {
    if (!m.isMesh || !aparece(m) || m.userData.soVideo) return;   // clarão e traçante: só no vídeo (a figura é parada)
    if (m.isSkinnedMesh) { m.normalizeSkinWeights(); m.skeleton.update(); }
    const pivo = m.userData.base ? arred([m.getWorldPosition(v).x - centro.x, v.y - centro.y, v.z - centro.z]) : undefined;
    if (m.isInstancedMesh) for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, n); juntar(m, m4.multiplyMatrices(m.matrixWorld, n), pivo); }
    else juntar(m, m.matrixWorld, pivo);
  }); }
  return { texs, partes: [...grupos.values()] };
}
const OLHANDO = { pos: [0, 1, 1], alvo: [0, 0, 0], fov: 40 };   // cena com take: paredes com espessura, árvores e matos em pé

const PALCO = [...scene.children];
const FIG = ['animal', 'zumbi', 'sobrevivente', 'iso', 'porta', 'roupa', 'codigo'];   // os 3 primeiros têm esqueleto; o resto é parado
const itens = Object.values(catalogo);
window.__ids = itens.filter(i => FIG.includes(i.cena?.como)).map(i => i.id);

// esqueleto = quem pode usar o mesmo arquivo de animação: homens, mulheres e cada bicho
const esqueleto = (c, h) => c.como === 'animal' ? c.malha : h.pz.sex;
const padrao = c => c.como === 'animal' ? c.parado || c.clips + '_idle' : c.clip || (c.como === 'zumbi' ? 'z_idle' : 's_idle');   // c.clip: pose própria (atirador do clarão/traçante)
const anims = c => itens.filter(i => i.cena?.como === 'pose' && (c.como === 'animal'
  ? i.cena.de === 'animal' && i.cena.clip.startsWith(c.clips + '_')
  : i.cena.de === c.como)).map(i => i.cena.clip);

// peças de código que passam de 1 ladrilho: centro no meio do lugar ocupado, como a Sandbox espera
const OCUPA = { 'objeto.cocho_comida': [2, 1], 'objeto.cocho_agua': [2, 1], 'objeto.porteira_ferro': [2, 1], 'objeto.galinheiro': [2, 2] };
async function montar(id, anim, extra = {}) {
  for (const c of PALCO) if (!c.isLight) c.visible = false;
  S.g.visible = false; Z.forEach(z => z.g.visible = false);
  const r = await montarSandbox({ pisos: [], paredes: [], objetos: id ? [{ item: id, anim, x: 0, z: 0, andar: 0, rot: 0, w: (OCUPA[id] || [1])[0], d: (OCUPA[id] || [1, 1])[1] }] : [], ...extra }, catalogo);
  if (r.faltando.length) throw new Error('sem suporte: ' + r.faltando.join(', '));
  const quadro = f => { r.atualizar(f); draw(); scene.updateMatrixWorld(true); };
  const raizes = () => [...r.C.G.children, ...[S, ...Z].filter(h => h.g.visible).map(h => h.g), ...r.proprios.map(h => h.g)];
  const tirar = () => { r.C.G.removeFromParent(); r.proprios.forEach(h => h.g.removeFromParent()); };   // traje e marca: humanPZ próprio, sai junto
  return { r, quadro, raizes, tirar };
}

window.__lugares = ['rua', 'fazenda', 'casaDentro', 'floresta', 'horta', 'academia', 'estrada', 'lago', 'oficinaMetal'];
window.__lugar = async nome => {
  const { r } = await montar(null, undefined, { lugar: nome, largura: 1, profundidade: 1, camera: OLHANDO });
  if (!r.lugar) throw new Error('lugar não montou');
  const f = parado([r.lugar.G]);
  r.C.G.removeFromParent(); r.lugar.G.removeFromParent();
  if (!f.partes.length) throw new Error('nenhuma malha');
  return f;
};

window.__figura = async chave => {
  const [id, variacao] = chave.split('@');   // id@variação: tamanho da árvore, estágio do plantio, desenho do grupo
  const c = catalogo[id].cena;
  const vivo = FIG.slice(0, 3).includes(c.como);
  const { r, quadro, raizes, tirar } = await montar(id, variacao, vivo ? {} : { camera: OLHANDO });
  quadro(0);
  if (!vivo) {
    const [w, d] = OCUPA[id] || [1, 1]; r.C.G.position.x -= (w - 1) / 2; r.C.G.position.z -= (d - 1) / 2; r.C.G.updateMatrixWorld(true);
    const f = parado(r.C.G.children);
    r.C.G.removeFromParent();
    if (!f.partes.length) throw new Error('nenhuma malha');
    return f;
  }
  const h = c.como === 'animal' ? null : r.proprios[0] || (c.como === 'zumbi' ? Z[c.n] : S);
  const partes = [];
  for (const o of raizes()) o.traverse(m => {
    if (!m.isMesh || !aparece(m) || m.userData.soVideo) return;   // clarão e traçante: só no vídeo (a figura é parada)
    const mat = Array.isArray(m.material) ? m.material[0] : m.material;
    if (mat.transparent && !mat.map) return;   // sombra desenhada no chão: a Sandbox faz a própria
    partes.push(parte(m, h?.pz.bones.Bip01_R_Hand, h?.grip));
  });
  tirar();
  if (!partes.length) throw new Error('nenhuma malha');
  return { esq: esqueleto(c, h), anim: padrao(c), anims: anims(c), partes };
};

// um clipe nos ossos da figura `id`: a cada 2 quadros (15 por segundo; a Sandbox interpola)
window.__clipe = async (id, clip) => {
  const c = catalogo[id].cena, humano = c.como !== 'animal';
  const idle = clip === padrao(c) && !itens.some(i => i.cena?.como === 'pose' && i.cena.clip === clip);
  const { r, quadro, raizes, tirar } = await montar(id, idle ? undefined : 'animacao.' + clip);
  quadro(0);   // a figura só fica visível depois do primeiro quadro
  const ossos = [];
  for (const o of raizes()) o.traverse(m => { if (m.isBone && !ossos.includes(m)) ossos.push(m); });
  const acao = acaoDoClipe(clip);   // ação v3 do engine: o loop que cena.js ACOES define
  const periodo = acao ? acao.periodo() : Math.max(1, (PZ.clipLen(clip) - 1) / ((humano && PZ.AJUSTE_CLIP[clip]?.vel) || 1));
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
  tirar();
  if (!ossos.length) throw new Error('figura sem ossos');
  const bytes = new Uint8Array(d.buffer);
  let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return { periodo, passo, ossos: ossos.map(b => b.name), d: btoa(bin) };
};
window.__done = true;
