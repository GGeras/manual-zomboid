// Teste visual do lote de cadáveres (pipeline/pz/add_carcacas.py -> assets/pz/itens/Carcaca.js).
//   teste_carcacas.html?ks=chave1,chave2,...   objetos do lote lado a lado no chão (como a Sandbox põe: PZ.itemModel)
//   &ref=1   sobrevivente em pé (escala) e um zumbi na pose do jogo s_deadbody_onback (o corpo parado tem que bater com ele)
//   &alto=6  altura do enquadramento | &ry=0.6 giro dos objetos
// Foto: node pipeline/shot.mjs 'teste_carcacas.html?ks=...' out/carcacas_x.png 432 768
import { setCam, draw, pose, S, Z, PZ, scene, THREE } from './engine.js';
const q = new URLSearchParams(location.search), ks = (q.get('ks') || '').split(',').filter(Boolean), ref = q.get('ref'), ry = +(q.get('ry') || 0);
const LOTE = (await import('./assets/pz/itens/Carcaca.js')).default; await PZ.addModelos(LOTE);
const todas = ks.length ? ks : Object.keys(LOTE.mesh), col = Math.ceil(Math.sqrt(todas.length * .55)), dx = 1.6, dz = 2.3;
const lin = Math.ceil(todas.length / col), X0 = 500, Z0 = 500;
todas.forEach((k, i) => { if (!LOTE.mesh[k]) { console.warn('teste_carcacas: chave ausente: ' + k); return; }
  const g = new THREE.Group(); g.add(PZ.itemModel(k)); g.rotation.y = ry;
  g.position.set(X0 + (i % col - (col - 1) / 2) * dx, 0, Z0 + (Math.floor(i / col) - (lin - 1) / 2) * dz); scene.add(g); });
S.g.visible = false; Z.forEach(z => { z.g.visible = false; });
if (ref) { await PZ.addClips('s_deadbody_onback');
  pose(S, { x: X0 - (col + 1) / 2 * dx, z: Z0, ry: 0, clip: ['s_idle', 0, true] }); S.g.visible = true; if (S.bat) S.bat.visible = false;
  pose(Z[0], { x: X0 + (col + 1) / 2 * dx, z: Z0, ry: 0, clip: ['s_deadbody_onback', 1, false] }); Z[0].g.visible = true; }
setCam(X0, Z0, +(q.get('alto') || Math.max(4.5, lin * dz * 1.25, (col + (ref ? 2 : 0)) * dx * 2.1)), .2, { still: true }); draw();
Promise.all(window.__TILES || []).then(() => { draw(); window.__done = true; window.__pronto(); });
