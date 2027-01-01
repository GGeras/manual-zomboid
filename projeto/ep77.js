// EP 77 — Dormir no chão — cenas 3D. Roteiro: roteiros/ep77-dormir-no-chao.md; decupagem: ep77.tomadas.json.
// Lugar: casa completa do mapa do jogo (assets/sandbox/casaDentro): sala (sofá em 3D), quarto e quintal, madrugada, lampião no chão.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { alfaLimpo } from './tiles.js';
import { rodar, prepara, seq, maos, hora, luz, cenario, mundoDoJogo, lampiao, PLANO, sm, palavra, som, tamanhoReal, malhaDaMao } from './tomada.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });
prepara('s_asleep', 's_getup_back', 's_walk', 's_idle', 's_lootlow', 's_lootmid', 's_satchairin', 's_satchairout', 's_sitground_rubhands', 's_sitground_actionidle', 's_sitground_wipe_arm_l_1h', 's_sitground_warmhands', 's_sitground_in', 's_sitground_idle_2h', 's_sitground_out', 's_emotetiredstretch2h', 's_emoteyawn2h');
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/casaDentro.cena.json');
delete CENA.clima; delete CENA.camera; CENA.encaixe = true;
// poltrona virada para a sala; sem a arma na mesa; lampião no chão perto da cabeça; fogueira (T8) e barraca no quintal (T10)
const muda = (u, o) => Object.assign(CENA.objetos.find(x => x.uid === u), o);
muda('l54', { x: 4, z: 14, rot: 3 }); muda('l53', { x: 9, z: 14, rot: 1 }); muda('l56', { x: 9.1, z: 14.7 });
CENA.objetos = CENA.objetos.filter(o => !['l57', 'l52', 'l0', 'l8', 'l55', 'l111'].includes(o.uid));   // sofá e cama entram abaixo, em 3D de peças (assento de verdade)
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 }), C = MAPA.C;
for (const [uid, nome, i, j] of [['l52', 'furniture_seating_indoor_03_33', 6.5, 11], ['l0', 'furniture_bedding_01_25', 6, 4]]) C.obj(nome, i, j, { m3d: true }).userData.uid = uid;
const fogo = C.obj('camping_01_4', 8.0, 15.7, { m3d: false }); fogo.userData.uid = 'fog';
C.obj('camping_01_3', 14.2, 21.6, { m3d: false }).userData.uid = 'barraca';
await C.ready?.();
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(C.G, CENA.objetos, catalogo); cenario(C.G); luz({ estacao: 'outono', metade: 24 });
const lamp = C.G.children.find(x => x.userData.uid === 'l56');
lamp.position.y -= new THREE.Box3().setFromObject(lamp, true).min.y - .02;
lampiao(lamp, { id: 'lampiao', desde: 0 });
// peças do jogo postas pelo episódio: malha + textura, no tamanho pedido (maior lado)
const poe = async (uid, arq, malha, x, z, lado, ry = 0) => { const M = (await import(`./assets/pz/itens/${arq}.js`)).default;
  await PZ.addModelos({ mesh: { [malha]: M.mesh[malha] }, tex: { [malha]: M.tex[malha] } });
  const m = PZ.itemModel(malha), g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()); m.scale.multiplyScalar(lado / Math.max(t.x, t.y, t.z));
  g.add(m); C.G.add(g); g.position.set(x, 0, z); g.rotation.y = ry; g.updateMatrixWorld(true); g.position.y = .02 - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; umaLuz(g); sombras(g); return g; };
await poe('saco', 'Camping', 'sleepingbag_rolled_green', 7.7, 14.0, .334, .5);   // "nem saco de dormir embaixo"
await poe('sacoq', 'Camping', 'sleepingbag_rolled_green', 11.15, 21.65, .334, -.4);
const lampQ = await poe('lampq', 'LightSource', 'lantern_hurricane_handleupon', 8.6, 5.6, .36);
lampiao(lampQ, { id: 'lampiao-quarto', desde: 0 });
const lampF = await poe('lampf', 'LightSource', 'lantern_hurricane_handleupon', 11.9, 21.05, .36);
lampiao(lampF, { id: 'lampiao-quintal', desde: 0 });
lampiao(fogo, { item: 'fogueira', raio: 5, brilho: { x: X0 + 8.0, y: .35, z: Z0 + 15.7, tam: .8 } });
(window.__MAPAS ??= []).push({ C, lugar: null, clima: '' });
fogo.traverse(o => o.material && alfaLimpo(o.material));   // bordas limpas no desenho do fogo

// ---------- tomadas ----------
const P = (x, z) => new THREE.Vector3(X0 + x, 0, Z0 + z);
const CAMA = P(7.4, 15.0), SOFA = P(7.38, 12.05), CHAO = P(7.38, 13.0), LEITO = P(7.0, 5.1), FOGO_P = P(7.0, 15.0);
const SENTA = P(7.38, 11.84), ALT = .07;   // sentado: pelve no terço do meio do assento, no tampo
const LESTE = Math.PI / 2, OESTE = -Math.PI / 2, SUL = 0, NORTE = -Math.PI;   // o sofá olha para o sul (+z)
const camera = (c, x, z, h, sy = .46) => camOn(c, X0 + x, Z0 + z, h, sy);
const PASSO = 1.15 / 30;   // m por quadro andando
const anda = (a, b, n) => a.clone().lerp(b, clamp(n * PASSO / a.distanceTo(b)));
const passos = (a, b) => Math.ceil(a.distanceTo(b) / PASSO);
const rumo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const MIX = (a, b, t) => lerp(a, b, sm(t));
const TRAV = 'pillow', MT = (await import('./assets/pz/itens/Material.js')).default;
await PZ.addModelos({ mesh: { [TRAV]: MT.mesh[TRAV] }, tex: { [TRAV]: MT.tex[TRAV] } });
tamanhoReal({ [TRAV]: .46 });
const SAI = 94;   // quadro da T1 em que começa a andar
let andado = 0;
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
const afasta = (m, d) => { const me = malhaDaMao('R'); if (!me) return; S.g.updateMatrixWorld(true); me.position.set(0, 0, 0); me.updateMatrixWorld(true);
  new THREE.Box3().setFromObject(me, true).getCenter(_a); S.pz.bones.Bip01_R_Hand.getWorldPosition(_b);
  _b.add(new THREE.Vector3(-1, 0, 0).applyQuaternion(S.g.getWorldQuaternion(new THREE.Quaternion())).multiplyScalar(d)); _b.y -= m;
  me.position.copy(me.parent.worldToLocal(me.getWorldPosition(new THREE.Vector3()).add(_b).sub(_a))); me.updateMatrixWorld(true); };
const TOMADAS = [
  // T0 gancho: começa deitado no chão e já levanta; a câmera fecha e depois abre mostrando a sala
  (lf, f, len, c) => { hora(3.0, 3.02);
    seq(lf, f, CAMA, OESTE + .925, [[-9, 's_getup_back', { vel: .85, fica: true }]], { novo: true, semGesto: true });
    const k = sm((lf - 44) / (len - 44));
    camera(c, lerp(7.6, 7.2, k), lerp(15.0, 14.4, k), lf < 44 ? lerp(PLANO.fechado * .92, PLANO.fechado * .78, sm(lf / 44)) : lerp(PLANO.fechado * .78, PLANO.medio * 1.15, k), .5); },
  // T1: agacha e passa a mão no chão onde dormiu; levanta e começa a andar para o sofá
  (lf, f, len, c) => { hora(3.03, 3.05); andado = len - SAI;
    seq(lf, f, anda(CAMA, SOFA, Math.max(0, lf - SAI)), lerp(OESTE, NORTE, sm((lf - SAI + 6) / 14)), [[0, 's_idle', { loop: true }], [6, 's_lootlow', { vel: 1, mis: 20 }], [74, 's_idle', { loop: true, mis: 20 }], [SAI, 's_walk', { loop: true, vel: .9, mis: 8 }]], { semGesto: true, semGiro: true });
    camera(c, 7.1, MIX(15.0, 14.2, (lf - SAI) / (len - SAI)), lerp(PLANO.fechado * 1.05, PLANO.fechado * .9, sm(lf / len)), .42); },
  // T2: chega ao sofá, vira pisando e senta
  (lf, f, len, c) => { hora(3.06, 3.08); const w = Math.max(0, passos(CAMA, SOFA) - andado), g = w + 26;
    const s2 = sm((lf - g) / 26);
    seq(lf, f, anda(CAMA, SOFA, andado + Math.min(lf, w)).lerp(SENTA, s2), lerp(NORTE, SUL, clamp((lf - w) / 26)), [[0, 's_walk', { loop: true, vel: .9 }], [w, 's_walk', { loop: true, vel: .55, mis: 8 }], [g, 's_satchairin', { vel: .95, mis: 12, fica: true, loop: false }]], { semGesto: true, semGiro: true, base: ALT * s2 });
    const a = sm(lf / len);
    camera(c, lerp(7.4, 7.5, a), lerp(13.0, 12.0, a), lerp(PLANO.medio * 1.35, PLANO.medio * 1.08, a), .44); },
  // T3: levanta do sofá, dá um passo e desce para o chão: os dois lugares no mesmo quadro
  (lf, f, len, c) => { hora(3.09, 3.12); const n = clamp(lf - 34, 0, passos(SOFA, CHAO)), g = 34 + passos(SOFA, CHAO);
    const s3 = sm((lf - 2) / 26);
    seq(lf, f, lf < 34 ? SENTA.clone().lerp(SOFA, s3) : anda(SOFA, CHAO, n), SUL, [[-60, 's_satchairin', { vel: .95, loop: false, fica: true }], [2, 's_satchairout', { vel: 1, mis: 12, fica: true, loop: false }], [34, 's_walk', { loop: true, vel: .8, mis: 8 }], [g, 's_idle', { loop: true, mis: 8 }], [g + 14, 's_sitground_in', { vel: 1, mis: 14, fica: true, loop: false }]], { novo: true, semGesto: true, semGiro: true, base: ALT * (1 - s3) });
    camera(c, 7.4, 12.6, lerp(PLANO.medio * 1.22, PLANO.medio * 1.12, sm(lf / len)), .37); },
  // T4: sentado no chão esperando as horas; no fim boceja e começa a levantar
  (lf, f, len, c) => { hora(3.12, 3.18);
    seq(lf, f, CHAO, SUL, [[0, 's_sitground_actionidle', { loop: true, vel: .8 }], [55, 's_sitground_wipe_arm_l_1h', { mis: 14 }], [120, 's_sitground_actionidle', { loop: true, mis: 14 }], [len - 74, 's_sitground_out', { vel: 1.2, mis: 16, fica: true, loop: false }]], { semGesto: true });
    camera(c, 7.4, 12.7, lerp(PLANO.fechado * .85, PLANO.fechado * 1.05, sm(lf / len)), lerp(.34, .41, sm((lf - len + 74) / 30))); },
  // T5: de pé, anda até o lugar onde acordou e olha em volta
  (lf, f, len, c) => { hora(3.18, 3.2); const alvo = P(7.4, 14.6), w = passos(CHAO, alvo);
    seq(lf, f, anda(CHAO, alvo, lf - 8), lf < w + 8 ? SUL : lerp(SUL, NORTE, sm((lf - w - 8) / 45)), [[0, 's_idle', { loop: true }], [8, 's_walk', { loop: true, vel: .9, mis: 8 }], [w + 8, 's_walk', { loop: true, vel: .5, mis: 8 }], [w + 40, 's_idle', { loop: true, mis: 12 }]], { semGesto: true, semGiro: true });
    camera(c, MIX(7.4, 6.6, lf / len), 14.2, lerp(PLANO.medio * 1.18, PLANO.medio * 1.35, sm(lf / len)), .42); },
  // T6 virada: anda até o sofá, vira e senta
  (lf, f, len, c) => { hora(3.2, 3.24); const a = P(7.4, 14.6), w = passos(a, SOFA), g = w + 30;
    const s6 = sm((lf - g) / 26);
    seq(lf, f, anda(a, SOFA, lf).lerp(SENTA, s6), lf < w ? NORTE : lerp(NORTE, SUL, clamp((lf - w) / 30)), [[0, 's_walk', { loop: true, vel: .9 }], [w, 's_walk', { loop: true, vel: .55, mis: 8 }], [g, 's_satchairin', { vel: .95, mis: 12, fica: true, loop: false }]], { novo: true, semGesto: true, semGiro: true, base: ALT * s6 });
    camera(c, 7.4, MIX(13.4, 12.0, lf / (len * .7)), lerp(PLANO.medio * 1.35, PLANO.fechado * 1.05, sm(lf / len)), .42); },
  // T7: levanta do sofá e se espreguiça cansado
  (lf, f, len, c) => { hora(3.24, 3.26);
    const s7 = sm((lf - 2) / 22);
    seq(lf, f, SENTA.clone().lerp(SOFA, s7), SUL, [[-60, 's_satchairin', { vel: .95, loop: false, fica: true }], [2, 's_satchairout', { vel: 1.2, mis: 12, fica: true, loop: false }], [30, 's_emotetiredstretch2h', { vel: 1.1, mis: 10 }]], { semGesto: true, base: ALT * (1 - s7) });
    camera(c, 7.4, 12.1, PLANO.fechado * .95, .45); },
  // T8 convite: a fogueira acesa no meio da sala; ele chega perto e olha
  (lf, f, len, c) => { hora(3.3, 3.32); const a = P(5.4, 15.5), w = passos(a, FOGO_P);
    seq(lf, f, anda(a, FOGO_P, lf), rumo(FOGO_P, P(8.5, 16.2)), [[0, 's_walk', { loop: true, vel: .9 }], [w, 's_idle', { loop: true, mis: 10 }], [w + 24, 's_lootlow', { vel: .9, mis: 20 }]], { novo: true, semGesto: true, semGiro: true });
    camera(c, 7.9, 15.6, lerp(PLANO.medio * 1.2, PLANO.medio * 1.02, sm(lf / len)), .43); },
  // T9: deitado na cama do quarto
  (lf, f, len, c) => { hora(3.35, 3.37);
    seq(lf, f, LEITO, SUL, [[-40, 's_asleep', { loop: true, vel: .6 }]], { novo: true, semGesto: true, base: .66 });
    camera(c, 7.2, 5.4, lerp(PLANO.medio * .95, PLANO.medio * .8, sm(lf / len)), .42); },
  // T10: no quintal, do saco de dormir até a barraca
  (lf, f, len, c) => { hora(3.4, 3.44); const a = P(10.6, 22.2), b = P(12.05, 22.35), t0 = 60, w = passos(a, b);
    seq(lf, f, anda(a, b, lf - t0), lf < t0 ? rumo(a, P(11.15, 21.65)) : MIX(rumo(a, P(11.15, 21.65)), LESTE, (lf - t0) / 14), [[0, 's_lootlow', { vel: 1 }], [t0, 's_walk', { loop: true, vel: .9, mis: 16 }], [t0 + w, 's_idle', { loop: true, mis: 10 }], [t0 + w + 14, 's_lootlow', { vel: .9, mis: 20 }]], { novo: true, semGesto: true, semGiro: true });
    camera(c, MIX(11.5, 12.6, (lf - t0) / w), MIX(22.0, 21.5, (lf - t0) / w), lerp(PLANO.medio * 1.15, PLANO.medio * 1.35, sm(lf / len)), .45); },
  // T11: travesseiro na mão, desce e senta no chão
  (lf, f, len, c) => { hora(3.46, 3.5); maos({ R: TRAV });
    const a = P(6.4, 15.6), w = passos(a, CHAO);
    seq(lf, f, anda(a, CHAO, (lf - 20) * .6), lf < 20 + w / .6 ? rumo(a, CHAO) : MIX(rumo(a, CHAO), SUL, (lf - 20 - w / .6) / 20), [[0, 's_idle', { loop: true }], [20, 's_walk', { loop: true, vel: .55, mis: 8 }], [Math.round(20 + w / .6), 's_idle', { loop: true, mis: 10 }], [Math.round(20 + w / .6) + 40, 's_lootlow', { vel: .8, mis: 20 }]], { novo: true, semGesto: true, semGiro: true });
    afasta(.06, .14); camera(c, 7.2, MIX(15.0, 13.4, lf / len), lerp(PLANO.fechado, PLANO.medio, sm((lf - 80) / 60)), .4); },
  // T12 resumo: levanta com o travesseiro, vai até o sofá e senta
  (lf, f, len, c) => { hora(3.5, 3.55); const a = P(5.6, 12.5), w = passos(a, SOFA), g = w + 30, s12 = sm((lf - g) / 26);
    seq(lf, f, anda(a, SOFA, lf).lerp(SENTA, s12), lf < w ? rumo(a, SOFA) : lerp(rumo(a, SOFA), SUL, clamp((lf - w) / 24)), [[0, 's_walk', { loop: true, vel: .9 }], [w, 's_walk', { loop: true, vel: .55, mis: 8 }], [g, 's_satchairin', { vel: .95, mis: 12, fica: true, loop: false }]], { novo: true, semGesto: true, semGiro: true, base: ALT * s12 });
    camera(c, 7.1, 12.2, lerp(PLANO.medio * 1.3, PLANO.medio * 1.0, sm(lf / len)), .42); },
  // T13: de volta ao primeiro quadro
  (lf, f, len, c) => { hora(3.55, 3.57);
    seq(lf, f, CAMA, OESTE + .925, [[-9, 's_getup_back', { vel: .02, fica: true }]], { novo: true, semGesto: true });
    camera(c, 7.6, 15.0, lerp(PLANO.medio, PLANO.fechado * .92, sm(lf / len)), .5); },
];
const fog = [fogo];
const travS = await poe('travsofa', 'Material', 'pillow', 7.84, 11.55, .42, .2); travS.position.y = .45;
// sons pela cena: passos no quadro em que o pé pisa; suspiro, fogueira e coruja na ação
const pisa = (id, n = 12, db = -20) => { for (let i = 0; i < n; i++) som(id, { causa: 'S', motivo: 'o pé dele', db }); };
const diz = (id, q, motivo, db = -20) => som(id, { q, causa: 'S', motivo, db });
const SONS = [
  () => diz('BH_MalePlayer_SubtleSadSigh_01', 24, 'ele acordando'),
  () => pisa('PZ_WoodFoot_01'),
  () => pisa('PZ_WoodFoot_01'),
  () => pisa('PZ_WoodFoot_01'),
  () => diz('BH_MalePlayer_SubtleBoredSigh_01', 60, 'o cansaço dele'),
  () => pisa('PZ_WoodFoot_01'),
  () => pisa('PZ_WoodFoot_01'),
  () => diz('BH_MalePlayer_SubtleBoredSigh_02', 34, 'ele espreguiçando'),
  () => { pisa('PZ_WoodFoot_01'); som('campfire', { q: 0, causa: fogo, motivo: 'a fogueira', db: -24 }); },
  () => diz('BH_MalePlayer_SubtleReliefSigh_01', 20, 'ele na cama'),
  () => { pisa('PZ_grassFoot_01'); },
  () => pisa('PZ_WoodFoot_01'),
  () => pisa('PZ_WoodFoot_01'),
  () => diz('BH_MalePlayer_SubtleSadSigh_02', 30, 'ele deitado no piso'),
];
rodar(TOMADAS.map((fn, k) => (lf, f, len, c) => { MAPA.atualizar?.(f); fog.forEach(o => { o.visible = k === 8; }); travS.visible = k === 12; fn(lf, f, len, c); SONS[k]?.(); }), { semEnquadra: true });
window.__E77 = { THREE, S, scene, PZ, MAPA, C, CENA };
