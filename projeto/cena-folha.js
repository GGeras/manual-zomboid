// Folha de revisão do cena.js: cada célula é uma cena pequena (.cena.json) montada pelo montarSandbox, como no vídeo.
import { THREE, scene, setCam, draw, light, cv, W, H, S, Z, PZ } from './engine.js';
import { montarSandbox, PISOS } from './cena.js';

const q = new URLSearchParams(location.search), lista = k => (q.get(k) || '').split(',').filter(Boolean);
const ler = url => new Promise((ok, erro) => { const r = new XMLHttpRequest(); r.onload = () => ok(JSON.parse(r.responseText)); r.onerror = erro; r.open('GET', url); r.send(); });
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));

const PALCO = [...scene.children];
const limpar = () => { for (const c of PALCO) if (!c.isLight) c.visible = false; S.g.visible = false; Z.forEach(z => z.g.visible = false); };

const cheio = (n, tex) => [...Array(n * n)].map((_, i) => ({ x: i % n, z: Math.floor(i / n), andar: 0, tex }));
const base = (n, tex = 'grama') => ({ versao: 1, largura: n, profundidade: n, andares: 1, pisos: cheio(n, tex), paredes: [], objetos: [] });

// ?arquivo=out/x.cena.json: o quadro do vídeo (1080x1920) de uma cena inteira, pela câmera guardada
if (q.get('arquivo')) {
  limpar(); light('day');
  const r = await montarSandbox(await ler('./' + q.get('arquivo')), catalogo);
  r.atualizar(0); scene.updateMatrixWorld(true);
  if (!r.camera()) throw new Error('cena sem câmera guardada');
  draw();
  const f = document.getElementById('folha'); f.width = W; f.height = H; f.getContext('2d').drawImage(cv, 0, 0);
  window.__done = true;
  await new Promise(() => {});
}

const casos = [];
for (const id of lista('ids')) casos.push({ nome: id, cena: { ...base(9), objetos: [{ item: id, x: 4, z: 4, andar: 0, rot: +q.get('rot') || 0, w: 1, d: 1 }] } });
for (const id of lista('anim')) {
  const c = catalogo[id].cena, dono = q.get('base') || (c.de === 'zumbi' ? 'zumbi.00' : 'personagem.sobrevivente');
  const bicho = c.de === 'animal' ? Object.values(catalogo).find(i => i.cena?.como === 'animal' && !i.cena.raca && i.cena.clips === c.clip.split('_')[0]) : null;
  casos.push({ nome: id, clip: c.clip, cena: { ...base(9), objetos: [{ item: bicho ? bicho.id : dono, anim: id, x: 4, z: 4, andar: 0, rot: 0, w: 1, d: 1 }] } });
}
for (const tex of lista('pisos')) casos.push({ nome: 'piso ' + tex, tudo: true, cena: base(4, tex) });
for (const tex of lista('paredes')) casos.push({ nome: 'parede ' + tex + ' (porta e janela)', tudo: true, cena: { ...base(3, 'madeira'),
  paredes: [0, 1, 2].flatMap(k => [{ x: k, z: 0, andar: 0, lado: 'n', tex, abertura: [undefined, 'porta', 'janela'][k] }, { x: 0, z: k, andar: 0, lado: 'o', tex, abertura: [undefined, 'janela', 'porta'][k] }]) } });

const COL = 4, CEL = 360, RODAPE = 40, TOPO = 70;
const folha = document.getElementById('folha');
folha.width = COL * CEL; folha.height = TOPO + Math.ceil(casos.length / COL) * (CEL + RODAPE);
const g = folha.getContext('2d');
g.fillStyle = '#111'; g.fillRect(0, 0, folha.width, folha.height);
g.fillStyle = '#efe5cf'; g.font = 'bold 34px sans-serif'; g.fillText(q.get('titulo') || 'Cena da Sandbox no vídeo', 16, 46);

const RT = new THREE.Vector3(1, 0, -1).normalize(), DIR = new THREE.Vector3(1, .82, 1).normalize();
const UP = new THREE.Vector3(0, 1, 0).addScaledVector(DIR, -DIR.y).normalize();
function caixa(objs) {
  const bb = new THREE.Box3();
  for (const o of objs) { o.updateMatrixWorld(true); o.traverse(m => { if (!m.isMesh || !m.visible || m.userData.soVideo) return; if (m.isSkinnedMesh) { m.skeleton.update(); const v = new THREE.Vector3(); for (let i = 0; i < m.geometry.attributes.position.count; i++) bb.expandByPoint(m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld)); } else bb.union(new THREE.Box3().setFromObject(m)); }); }
  return bb;
}

for (let k = 0; k < casos.length; k++) {
  const caso = casos[k], x = (k % COL) * CEL, y = TOPO + Math.floor(k / COL) * (CEL + RODAPE);
  let erro = null;
  try {
    limpar(); light('day');
    const r = await montarSandbox(caso.cena, catalogo);
    if (r.faltando.length) throw new Error('sem suporte: ' + r.faltando.join(', '));
    r.atualizar(caso.clip ? Math.floor(PZ.clipLen(caso.clip) * .4) : 0);
    scene.updateMatrixWorld(true);
    const pessoas = [S, ...Z].filter(h => h.g.visible).map(h => h.g).concat(r.proprios.map(h => h.g));   // traje e marca: humanPZ próprio (cena.js)
    const pecas = r.C.G.children.filter(c => caso.tudo || !c.isInstancedMesh);
    const bb = caixa([...pecas, ...pessoas]), c = bb.getCenter(new THREE.Vector3());
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const px of [bb.min.x, bb.max.x]) for (const py of [bb.min.y, bb.max.y]) for (const pz of [bb.min.z, bb.max.z]) {
      const p = new THREE.Vector3(px, py, pz).sub(c); a0 = Math.min(a0, p.dot(RT)); a1 = Math.max(a1, p.dot(RT)); b0 = Math.min(b0, p.dot(UP)); b1 = Math.max(b1, p.dot(UP)); }
    const largura = Math.max(a1 - a0, b1 - b0, .25) * 1.15;
    setCam(c.x, c.z, largura * H / W / .86, c.y, { still: true });
    draw();
    g.drawImage(cv, 0, (H - W) / 2, W, W, x, y, CEL, CEL);
    r.C.G.removeFromParent(); r.proprios.forEach(h => h.g.removeFromParent());
  } catch (e) { erro = e.message; console.error(caso.nome + ': ' + e.message); }
  g.strokeStyle = '#333'; g.strokeRect(x + .5, y + .5, CEL - 1, CEL + RODAPE - 1);
  g.fillStyle = erro ? '#ff6b6b' : '#efe5cf'; g.font = '17px sans-serif';
  g.fillText(`${k + 1}. ${caso.nome}`.slice(0, 40), x + 8, y + CEL + 26);
  if (erro) g.fillText(erro.slice(0, 40), x + 8, y + CEL / 2);
}
window.__done = true;
