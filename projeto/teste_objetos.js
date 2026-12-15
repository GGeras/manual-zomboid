// Folha de conferência dos objetos do jogo em lotes (assets/pz/itens, add_itens.py / add_avulsos.py): malha, textura, eixo e chão de vários de uma vez.
//   teste_objetos.html?lote=Avulso&de=0&n=24     n objetos do lote a partir do de-ésimo (ordem do índice), em grade, cada um ajustado à célula
//   teste_objetos.html?ks=stone_hand,flint_ground  só essas chaves
//   &real=1  tamanho real lado a lado (sem ajustar): confere a proporção entre eles; &cols=4 colunas
// Ordem na folha: da esquerda para a direita, de cima para baixo. Uso: node pipeline/shot.mjs "teste_objetos.html?lote=Avulso" out/objetos_x.png 432 768
import { setCam, frame, draw, light, PZ, S, scene, THREE } from './engine.js';
const q = new URLSearchParams(location.search), IDX = (await import('./assets/pz/itens/_index.js')).default;
let ks = q.get('ks') ? q.get('ks').split(',') : Object.keys(IDX).filter(k => IDX[k].cat === (q.get('lote') || 'Avulso')).slice(+q.get('de') || 0, (+q.get('de') || 0) + (+q.get('n') || 24));
ks = ks.filter(k => IDX[k]);
for (const c of new Set(ks.map(k => IDX[k].cat))) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
for (const c of [...scene.children]) if (!c.isLight) c.visible = false;   // só os objetos (as luzes do palco ficam)
const cols = +q.get('cols') || Math.max(1, Math.round(Math.sqrt(ks.length * 9 / 16))), rows = Math.ceil(ks.length / cols), real = q.get('real');
const tam = ks.map(k => { const o = PZ.itemModel(k, k); const b = new THREE.Box3().setFromObject(o), s = b.getSize(new THREE.Vector3()); return { o, s, m: Math.max(s.x, s.y, s.z) }; });
const cel = real ? Math.max(...tam.map(t => t.m)) * 1.15 : 1, G = new THREE.Group(); scene.add(G);
tam.forEach((t, i) => { const g = new THREE.Group(); g.add(t.o); if (!real) g.scale.setScalar(.8 / t.m); g.rotation.y = .6;
  g.position.set((i % cols - (cols - 1) / 2) * cel, (rows - 1 - Math.floor(i / cols)) * cel + .05 * cel, 0); G.add(g); });
const alto = Math.max(rows * cel, cols * cel * 1.78);
frame(0); light('day'); S.g.visible = false; setCam(0, 0, alto * 1.9, rows * cel / 2, { still: true }); draw();
console.log(ks.map((k, i) => i + ':' + k + ' ' + tam[i].s.toArray().map(v => v.toFixed(2)).join('x')).join(' | '));
window.__done = true; window.__pronto && window.__pronto();
