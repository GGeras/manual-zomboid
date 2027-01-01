// EP 77 — Dormir no chão — cenas 3D. Roteiro: roteiros/ep77-dormir-no-chao.md; decupagem: ep77.tomadas.json.
// Lugar: casa do kit (sala com sofá na parede oeste), madrugada, lampião no chão perto dele. T3–T13: a montar depois do ok da amostra.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { camOn, sombras, umaLuz, casaDentro } from './cenarios.js';
import { rodar, prepara, seq, hora, luz, cenario, sm, lampiao, mundoDoJogo, som, palavra, tamanho, TAM_K, PLANO } from './tomada.js';
const { lerp, clamp } = U;
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
prepara('s_asleep', 's_getup_back', 's_stretch', 's_walk', 's_idle', 's_lootlow', 's_satchairin', 's_emoteyawn2h');

// ---------- lugar ----------
const X0 = 500, Z0 = 500;
const { C } = casaDentro(X0, Z0, { quarto: false, janelaLivre: true, poltronas: false, preparado: false, jantar: true });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x, y, Z0 + z);
const sofa = [C.obj('furniture_seating_indoor_01_0', 0, 4), C.obj('furniture_seating_indoor_01_1', 0, 5)];
const LS = (await import('./assets/pz/itens/LightSource.js')).default, MUG = 'lantern_hurricane_handleupon';
await PZ.addModelos({ mesh: { [MUG]: LS.mesh[MUG] }, tex: { [MUG]: LS.tex[MUG] } });
const poe = (uid, malha, x, z, o = {}) => { const m = PZ.itemModel(malha), g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3());
  if (tamanho(malha)) m.scale.multiplyScalar(tamanho(malha) * TAM_K / Math.max(t.x, t.y, t.z)); g.add(m); scene.add(g); g.position.copy(P(x, z)); g.updateMatrixWorld(true);
  g.position.y += (o.y || 0) - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; umaLuz(g); sombras(g); return g; };
const lamp = poe('lampiao', MUG, 2.9, 5.9, { y: .02 });
lampiao(lamp, { id: 'lampiao', desde: 0 });
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
cenario(C.G); luz({ estacao: 'outono', metade: 14 });
(window.__MAPAS ??= []).push({ C, lugar: null, clima: '' });

// ---------- tomadas ----------
const PISO_P = P(1.8, 5.6), CAMV = Math.PI / 4;
const camera = (c, x, z, h, sy = .46) => camOn(c, x, z, h, sy);
const TOMADAS = [
  // T0 gancho: deitado no piso (close), ergue o tronco com a câmera fechando, abre e mostra o sofá
  (lf, f, len, c) => { hora(3.0, 3.02); const q = Math.max(18, palavra(0, 'chão'));
    seq(lf, f, PISO_P, CAMV, [[0, 's_asleep', { loop: true, vel: .5 }], [q, 's_getup_back', { vel: 1.1, mis: 10 }], [Math.max(q + 38, palavra(0, 'cedo')), 's_stretch', { vel: .8, mis: 12 }]], { novo: true, semGesto: true, semExpr: lf < q });
    const h = lf < 45 ? lerp(PLANO.fechado * .72, PLANO.fechado * .6, sm(lf / 40)) : lerp(PLANO.fechado * .6, PLANO.medio, sm((lf - 45) / 35));
    camera(c, PISO_P.x - .1, PISO_P.z - .1, h, .5); },
  // T1: dá dois passos, agacha e passa a mão no piso onde dormiu
  (lf, f, len, c) => { hora(3.03, 3.05); const a = PISO_P, b = P(2.5, 4.7), k = clamp(lf / (len * .35)), p = a.clone().lerp(b, k), ry = Math.atan2(b.x - a.x, b.z - a.z);
    seq(lf, f, p, lerp(ry, CAMV - .5, sm((lf - len * .35) / 16)), [[0, 's_walk', { loop: true, vel: .8 }], [Math.round(len * .35), 's_lootlow', { vel: .8, mis: 14 }]], { semGesto: true });
    camera(c, X0 + 2.0, Z0 + 5.0, lerp(PLANO.medio * 1.15, PLANO.fechado, sm(lf / len)), .38); },
  // T2: anda até o sofá, senta e boceja
  (lf, f, len, c) => { hora(3.06, 3.08); const a = P(2.5, 4.7), b = P(.8, 5.0), w = Math.round(len * .35), k = clamp(lf / w), p = a.clone().lerp(b, k), ry = Math.atan2(b.x - a.x, b.z - a.z);
    seq(lf, f, p, lerp(ry, Math.PI / 2, sm((lf - w + 6) / 12)), [[0, 's_walk', { loop: true, vel: .9 }], [w, 's_satchairin', { vel: 1, mis: 10 }]], { novo: true, semGesto: true, semGiro: true });
    camera(c, X0 + 1.2, Z0 + 4.8, lerp(PLANO.medio, PLANO.fechado, sm((lf - w) / (len - w))), .38); },
];
// T3–T13: ainda não montadas (esperam o ok da amostra)
while (TOMADAS.length < 14) TOMADAS.push(TOMADAS[2]);
rodar(TOMADAS.map(fn => (lf, f, len, c) => { C.show(); fn(lf, f, len, c); }), { semEnquadra: true });
window.__E77 = { THREE, S, scene, PZ, C, P };
