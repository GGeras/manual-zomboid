// EP 77 — Dormir no chão — cenas 3D. Roteiro: roteiros/ep77-dormir-no-chao.md; decupagem: ep77.tomadas.json.
// Lugar: sala da casa completa do mapa do jogo (assets/sandbox/casaDentro), madrugada, lampião no chão. T3–T13: a montar depois do ok da amostra.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, prepara, seq, hora, luz, cenario, mundoDoJogo, lampiao, PLANO, sm, palavra } from './tomada.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
prepara('s_asleep', 's_getup_back', 's_walk', 's_idle', 's_lootlow', 's_satchairin');
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/casaDentro.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;
// poltrona virada para a sala (troca de lugar com a outra); sem a arma na mesa; lampião no chão, perto da cabeça
const muda = (u, o) => Object.assign(CENA.objetos.find(x => x.uid === u), o);
muda('l54', { x: 4, z: 14, rot: 3 }); muda('l53', { x: 9, z: 14, rot: 1 }); muda('l56', { x: 8.1, z: 15.5 });
CENA.objetos = CENA.objetos.filter(o => o.uid !== 'l57');
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'outono', metade: 24 });
const lamp = C.G.children.find(x => x.userData.uid === 'l56');
lamp.position.y -= new THREE.Box3().setFromObject(lamp, true).min.y - .02;
lampiao(lamp, { id: 'lampiao', desde: 0 });
// saco de dormir enrolado ao lado ("nem saco de dormir embaixo"): malha do jogo
const SACO = 'sleepingbag_rolled_green', CP = (await import('./assets/pz/itens/Camping.js')).default;
await PZ.addModelos({ mesh: { [SACO]: CP.mesh[SACO] }, tex: { [SACO]: CP.tex[SACO] } });
const saco = new THREE.Group(); saco.add(PZ.itemModel(SACO)); C.G.add(saco); saco.position.set(7.7, 0, 14.0); saco.rotation.y = .5; saco.scale.setScalar(3); saco.updateMatrixWorld(true);
saco.position.y = .02 - new THREE.Box3().setFromObject(saco, true).min.y; saco.userData.uid = 'saco'; umaLuz(saco); sombras(saco);
(window.__MAPAS ??= []).push({ C, lugar: null, clima: '' });

// ---------- tomadas ----------
const P = (x, z) => new THREE.Vector3(X0 + x, 0, Z0 + z);
const CAMA = P(7.4, 15.0), ASSENTO = P(5.1, 14.9);
const LESTE = Math.PI / 2, OESTE = -Math.PI / 2;   // poltrona olha para o leste (+x)
const camera = (c, x, z, h, sy = .46) => camOn(c, X0 + x, Z0 + z, h, sy);
const PASSO = 1.15 / 30;   // m por quadro andando até a poltrona
const ida = n => CAMA.clone().lerp(ASSENTO, clamp(n * PASSO / CAMA.distanceTo(ASSENTO)));
const SAI = 96;   // quadro da T1 em que começa a andar
let andado = 0;
const TOMADAS = [
  // T0 gancho: começa deitado no chão e já levanta; a câmera fecha e depois abre mostrando a sala
  (lf, f, len, c) => { hora(3.0, 3.02);
    seq(lf, f, CAMA, OESTE + .925, [[-9, 's_getup_back', { vel: .85, fica: true }]], { novo: true, semGesto: true });
    const k = sm((lf - 44) / (len - 44));
    camera(c, lerp(7.6, 7.0, k), lerp(15.0, 14.8, k), lf < 44 ? lerp(PLANO.fechado * 1.14, PLANO.fechado * .85, sm(lf / 44)) : lerp(PLANO.fechado * .85, PLANO.medio * 1.15, k), .5); },
  // T1: agacha e passa a mão no chão onde dormiu; levanta e começa a andar para a poltrona
  (lf, f, len, c) => { hora(3.03, 3.05); andado = len - SAI;
    seq(lf, f, ida(Math.max(0, lf - SAI)), OESTE, [[0, 's_idle', { loop: true }], [6, 's_lootlow', { vel: 1, mis: 20 }], [74, 's_idle', { loop: true, mis: 20 }], [SAI, 's_walk', { loop: true, vel: .9, mis: 8 }]], { semGesto: true, semGiro: true });
    camera(c, 7.0, 15.0, lerp(PLANO.fechado * 1.05, PLANO.fechado * .9, sm(lf / len)), .42); },
  // T2: termina de andar, vira pisando e senta
  (lf, f, len, c) => { hora(3.06, 3.08); const w = Math.max(0, Math.ceil(CAMA.distanceTo(ASSENTO) / PASSO) - andado), g = w + 30;
    seq(lf, f, ida(andado + Math.min(lf, w)), lerp(OESTE, LESTE, clamp((lf - w) / 30)), [[0, 's_walk', { loop: true, vel: .9 }], [w, 's_walk', { loop: true, vel: .55, mis: 8 }], [g, 's_satchairin', { vel: .95, mis: 12, fica: true }]], { semGesto: true, semGiro: true });
    const a = sm(lf / len);
    camera(c, lerp(6.4, 5.6, a), lerp(14.9, 14.8, a), lerp(PLANO.medio * 1.35, PLANO.medio * 1.08, a), .44); },
];
// T3–T13: ainda não montadas (esperam o ok da amostra)
while (TOMADAS.length < 14) TOMADAS.push(TOMADAS[2]);
rodar(TOMADAS.map(fn => (lf, f, len, c) => { MAPA.atualizar?.(f); fn(lf, f, len, c); }), { semEnquadra: true });
window.__E77 = { THREE, S, scene, PZ, MAPA, C, CENA };
