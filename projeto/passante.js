// passante.js (Bruno 22/12: "simulando uma situação real, não um mundo parado") — bicho que ATRAVESSA o fundo por um caminho livre, achado sozinho no mapa.
//   const GUAX = bichoDoJogo('A_raccoon');                                              // no preparo do episódio (tomada.js)
//   passa(GUAX, lf, 'raccoon_walk', { ref: { x, z }, tras: [2, 6], meia: 6, desde: 20 });   // na tomada: ref = onde ele está
// O caminho corre no rumo da tela (esquerda ↔ direita), de `tras` a `tras` m atrás de `ref`, sem pisar em móvel, árvore, água nem fogueira do mapa.
// Mapa sem caminho livre: 'KIT: sem caminho livre' e o bicho não aparece. Tudo é função do quadro.
import { THREE } from './engine.js';
import { andaBicho } from './tomada.js';
const CX = new WeakMap(), _b = new THREE.Box3(), _m = new THREE.Matrix4();
/** Caixas no chão (x0, x1, z0, z1 no mundo) do que barra a passagem no mapa: tudo com mais de 12 cm de altura e a água. */
export function barreiras(C) { let r = CX.get(C); if (r) return r; r = []; C.G.updateMatrixWorld(true);
  const poe = (b, f = 0) => r.push([b.min.x - f, b.max.x + f, b.min.z - f, b.max.z + f]);
  for (const g of C.G.children) { if (g.userData.chama) continue;
    if (g.isInstancedMesh) { if (!g.geometry.boundingBox) g.geometry.computeBoundingBox(); const alto = g.geometry.boundingBox.max.y - g.geometry.boundingBox.min.y > .12; if (!g.userData.agua && !alto) continue;
      for (let i = 0; i < g.count; i++) { g.getMatrixAt(i, _m); poe(_b.copy(g.geometry.boundingBox).applyMatrix4(_m).applyMatrix4(g.matrixWorld)); } continue; }
    _b.setFromObject(g); if (_b.isEmpty() || (!g.userData.agua && _b.max.y - _b.min.y <= .12)) continue;
    const p = g.getWorldPosition(new THREE.Vector3()), t = g.userData.tile || '', dx = _b.max.x - _b.min.x, h = _b.max.y - _b.min.y;
    // árvore, arbusto e planta: a copa e o desenho são largos, o que barra é o pé (peça solta do mapa com 1,3 m ou mais de largura e mais alta que larga = árvore ou arbusto)
    if (/^(e_|f_|d_|vegetation_)/.test(t) || (!t && dx >= 1.3 && h > dx)) { r.push([p.x - .35, p.x + .35, p.z - .35, p.z + .35]); continue; }
    // móvel: a caixa do jogo; o desenho inteiro colado nele (filho com o mesmo tile) é projetado para trás e não ocupa o chão
    if (g.isMesh && g.children.some(c => c.userData.tile === t) && g.geometry) { g.geometry.computeBoundingBox(); poe(_b.copy(g.geometry.boundingBox).applyMatrix4(g.matrixWorld)); continue; }
    if (t && h > 2.5) { _b.max.x -= .6; _b.max.z -= .6; }   // desenho único de várias peças (C.junto): sobra 0,6 da projeção
    poe(_b); }
  CX.set(C, r); return r; }
export const livre = (R, a, b, folga = .25) => { const n = Math.max(2, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / .15)); for (let i = 0; i <= n; i++) { const x = a.x + (b.x - a.x) * i / n, z = a.z + (b.z - a.z) * i / n; if (R.some(q => x > q[0] - folga && x < q[1] + folga && z > q[2] - folga && z < q[3] + folga)) return false; } return true; };
const ROTAS = new Map(), D = Math.SQRT1_2;
/** Rota [{x, z}, ...] que cruza a tela atrás de ref, ou null. Procura do mais perto para o mais longe; pode desviar num ponto no meio. */
export function rota(ref, o = {}) { const [t0, t1] = o.tras || [2, 6], w = o.meia ?? 6, s = o.dir === -1 ? -1 : 1, mapas = (window.__MAPAS || []).filter(m => m.C && m.C.G.visible !== false), k = JSON.stringify([ref.x, ref.z, t0, t1, w, s, mapas.length]); if (ROTAS.has(k)) return ROTAS.get(k);
  const R = mapas.flatMap(m => barreiras(m.C)), em = (l, t) => ({ x: ref.x + (l - t) * D, z: ref.z + (-l - t) * D }), T = []; for (let t = t0; t <= t1; t += .25) T.push(t);
  let r = null; busca: for (const a of T) { const A = em(-w * s, a); if (!livre(R, A, A)) continue;
    for (const b of [...T].sort((x, y) => Math.abs(x - a) - Math.abs(y - a))) { const B = em(w * s, b); if (!livre(R, B, B)) continue; if (livre(R, A, B)) { r = [A, B]; break busca; }
      for (const l of [0, -w / 3, w / 3]) for (const m of T) { const M = em(l * s, m); if (Math.abs(m - a) + Math.abs(m - b) < 3.5 && livre(R, A, M) && livre(R, M, B)) { r = [A, M, B]; break busca; } } } }
  if (!r) console.error('KIT: sem caminho livre para o passante', JSON.stringify(ref), 'aumentar `tras` ou mudar o lado'); ROTAS.set(k, r); return r; }
export function passa(g, lf, clip, o) { const r = rota(o.ref, o), q = lf - (o.desde || 0); if (!r || q < 0) { g.visible = false; return null; } return { ...andaBicho(g, r, q, clip, {}), rota: r }; }
