// teste_elenco.js — página de TESTE do elenco.js (vida ao fundo e roteiros): 8 zumbis, 1 corpo, 1 porta, 1 cerca e 1 barulho aos 10 s.
// __seek(t s) desenha; __pos(f, modo) devolve os ossos no mundo sem desenhar. modo 'vida' | 'roteiro'; seco = true tira a mistura (a troca de antes)
import { setCam, frame, draw, light, S, Z, PZ, scene, THREE, pose } from './engine.js';
import { ESC, zumbiAnda } from './tomada.js';
import * as E from './elenco.js';
await E.preparaElenco('z_shovefall', 'z_death', 's_idle', 's_walk', 's_lootlow');
window.__E = E;
const ANTES = [...scene.children], bloco = (x, z, w, d, h, cor) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: cor })); m.position.set(x, h / 2, z); m.castShadow = true; scene.add(m); return m; };
const CHAO = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshLambertMaterial({ color: '#68794d' })); CHAO.rotation.x = -Math.PI / 2; CHAO.position.y = -.002; CHAO.receiveShadow = true; scene.add(CHAO);
bloco(-5.1, 0, .2, 3, 2, '#7a6a55'); bloco(1, -3.2, 3, .15, .9, '#8a7450');
window.__cercas = [{ x0: -5.2, x1: -5, z0: -1.5, z1: 1.5 }, { x0: -.5, x1: 2.5, z0: -3.28, z1: -3.12 }];
const CORPO = Z[15], NZ = 8;
export const VIDA = { zumbis: Z.slice(0, NZ), area: { x0: -4.4, x1: 4.4, z0: -4.6, z1: 4.6 }, semente: +(new URLSearchParams(location.search).get('semente') || 7),
  corpos: [{ x: 1.8, z: 1.6, ry: .6 }], portas: [{ x: -5, z: 0, ry: -Math.PI / 2 }], barulhos: [{ t: 300, x: 0, z: -1, raio: 14 }], longe: [{ x: 3.6, z: -4.4, r: 2 }] };
const SAIDA = -Math.PI / 2, ROT = [
  [{ vai: { x: -4.4, z: 0, ry: SAIDA } }, { faz: 'z_doorclaw', dur: 90 }, { faz: 'z_idleeating_onknees', dur: 120 }, { vai: { x: -2, z: 3 } }],
  [{ faz: 'z_getup' }, { vai: [{ x: 1, z: 2 }, { x: 3, z: 3 }] }, { vira: { x: -3, z: 0 } }, { vai: { x: 0, z: 0 } }]];
const SEMPRE = [{ em: { x: -2, z: 0 }, anda: 'z_walk' }, { em: { x: 1, z: 0, ry: 0 }, clip: 'z_shovefall', anda: 'z_walk3' }];
const O = ['Bip01_Pelvis', 'Bip01_Head', 'Bip01_L_Hand', 'Bip01_R_Hand', 'Bip01_L_Toe0', 'Bip01_R_Toe0'], v = new THREE.Vector3();
const cena = (f, modo) => { Z.forEach(z => { z.g.visible = false; }); S.g.visible = false; if (modo === 'antes') { S.g.visible = true; const R0 =  [0, 1, 2].map(i => { zumbiAnda(Z[i], { x: i * 2, z: -6 }, { x: i * 2, z: 6 }, f % 500, .022, i); const g = Z[i].g; return { x: g.position.x, z: g.position.z, ry: g.rotation.y }; }); S.g.visible = false; return R0; }
  if (modo === 'roteiro') return ROT.map((r, i) => E.atua(Z[i], f, r, SEMPRE[i]));
  const r = E.vida(f, f, VIDA); pose(CORPO, { x: 1.8, z: 1.6, ry: .6, clip: ['z_shovefall', 40, false] }); CORPO.g.scale.setScalar(ESC); PZ.apoiar(CORPO, 0); CORPO.g.position.x += 0; return r; };
window.__pos = (f, modo, seco) => { const R = cena(f, modo); return R.map((e, i) => { const h = Z[i]; let c = h.clip; if (seco) { h.clip = [c[0], c[1], c[2]]; PZ.apoiar(h, 0); } PZ.sync(h); h.g.updateMatrixWorld(true); PZ.sync(h);
  return { x: e.x, z: e.z, ry: e.ry, c: c[0], q: c[1], m: c[4] ? c[4][0] : '', w: c[4] ? c[4][3] : 0, p: O.map(n => { v.setFromMatrixPosition(h.pz.bones[n].matrixWorld); return [v.x, v.y, v.z]; }) }; }); };
window.__seek = (t, modo) => { const f = Math.round(t * 30); frame(f); light('day'); for (const c of ANTES) if (!c.isLight) c.visible = false; cena(f, modo); setCam(0, 0, modo === 'roteiro' ? 9 : 12.5, .5, { still: true }); draw(); };
window.__done = true;
