// EP 55 — O relógio do corpo — cenas 3D. Roteiro: roteiros/ep55-abate-relogio.md.
// 16/12 (Bruno, 2ª volta): cada tomada é um lugar montado com o que já existe — mata densa 3D (floresta), pátio de abate do EP39 (lugar fixo do nicho)
// e a estrada com faixas; caçador com traje camuflado do jogo, rifle com clarão do jogo.
import { THREE, PZ, pose, S, light, scene, puff, prop, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, floresta, arvore3d, fazenda, patioAbate, estrada, tileLuz, neblina } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais } from './animacoes.js';
import { vestidoCom } from './extra/zumbis.js';
import * as FX from './extra/fx.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_lootlow', 's_thumbsup', 's_emoteno', 's_emoteshrug', 's_emoteyes', 's_emotesmellbad', 's_emotethumbsdown', 's_emotewavehi', 's_hammer', 's_making', 's_walk', 's_idleaimrifle', 's_attackrifle', 's_idlehammer_surface'));

// ---------- lugares ----------
const FZ = fazenda(-10, 75), PA = patioAbate(FZ), { C: CF, W } = PA;
const MATA = floresta(200, 200, { densa: true, livre: [-3, -2, -1, 0, 1, 2, 3].flatMap(j => [[-1, j], [0, j], [1, j]]) });
const EST = estrada(300, 300);
const LUGARES = [FZ, MATA, EST];
const sombras = g => g.traverse(m => { if (m.isMesh && m.geometry?.type === 'CircleGeometry' && m.material?.color?.getHex() === 0) { m.visible = false; return; }
  if (m.isMesh && !m.material?.isMeshBasicMaterial && !m.isPoints) { m.castShadow = true; m.receiveShadow = true; } });
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;

// ---------- elenco ----------
const cx = new THREE.Box3();
const bicho = (key, k = .65) => { const g = PZ.animalPZ(key, 1.94 * k); prop(g); sombras(g); g.visible = false; return g; };
const deita = (g, p, ry, nome, yMin = .03, q = 1) => { g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, nome, q, false); g.updateMatrixWorld(true);
  g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); cx.setFromObject(g, true); g.position.y += yMin - cx.min.y; };
const VIVO = bicho('A_deer'), PEND = bicho('A_deer'), PODRE = bicho('A_deerpodre'), CORCA = bicho('A_doe');

// gancho do pátio (feito para a vaca) reescalado para o cervo pendurado encaixar
const HOOK = PA.HOOK, HKK = HOOK.geometry.parameters.width / 128;
const HRT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), HUP = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
deita(PEND, { x: 0, z: 0 }, 0, 'deer_onhook', 0); cx.setFromObject(PEND, true); const ALT = cx.max.y - cx.min.y; PEND.visible = false;
{ const s0 = HOOK.scale.x, s1 = (ALT + .3) / (124 * HKK * HUP.y), P0 = HOOK.position.clone().addScaledVector(HUP, -96 * HKK * s0); HOOK.scale.setScalar(s1); HOOK.position.copy(P0).addScaledVector(HUP, 96 * HKK * s1); HOOK.updateMatrix(); HOOK.updateMatrixWorld(true);
  var HPT = HOOK.position.clone().addScaledVector(HUP, 28 * HKK * s1).addScaledVector(HRT, -29 * HKK * s1); }
const PENDURADO = { x: HPT.x + PA.ST.gancho.x + 3, z: HPT.z + PA.ST.gancho.z - PA.JS.gancho };
const NO_GANCHO = (() => { const x = PENDURADO.x - .47, z = PENDURADO.z + .47; return { x, z, ry: face(x, z, PENDURADO.x, PENDURADO.z) }; })();

// ---------- caçador, rifle, ferramentas e carne ----------
let H = null, RIFLE = null, FACA = null, MART = null, CARNES = [], PODRES = [], OBRA = [], LAMP = null, PICAPE = null, PORTA = null;
const MESA = PA.MESAS[0], TOPO = MESA.userData.h * .95 + .02;
window.__TILES.push((async () => {
  H = await vestidoCom(['Jacket_HuntingCamo', 'Trousers_HuntingCamo', 'Shoes_WorkBoots', 'Hat_BaseballCap_HuntingCamo'], scene, { hair: 'short' }); H.g.visible = false; sombras(H.g);
  await FX.pronto();
  for (const c of ['Food', 'LightSource', 'Weapon', 'ToolWeapon', 'MaterialWeapon', 'Material', 'VehicleMaintenance']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default).catch?.(() => {});
  RIFLE = FX.armaNaMao(H, 'HuntingRifle', { malha: 'huntingrifle' }); FACA = PZ.attach(H, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife'));
  const novo = (n, m, pai) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it);
    const v = new THREE.Vector3(); g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v); it.scale.multiplyScalar(m / Math.max(v.x, v.y, v.z, .001));
    g.updateMatrixWorld(true); cx.setFromObject(it); it.position.y -= cx.min.y; it.position.x -= (cx.min.x + cx.max.x) / 2; it.position.z -= (cx.min.z + cx.max.z) / 2; sombras(g); pai.add(g); g.visible = false; return g; };
  const noTopo = n => ({ x: MESA.position.x + (n % 2 ? .14 : -.14), z: MESA.position.z + [.12, -.08, -.28, .28][Math.floor(n / 2)] });   // as que sobram ficam no meio do tampo
  for (let n = 0; n < 8; n++) { const g = novo('venison', .26, CF.G), p = noTopo(n); g.position.set(p.x, TOPO, p.z); CARNES.push(g); }
  for (let n = 0; n < 4; n++) { const g = novo('venisonrotten', .26, CF.G), p = noTopo(n + 2); g.position.set(p.x, TOPO, p.z); PODRES.push(g); }
  // obra do gancho: tábuas, pregos, gancho grande e martelo no tampo da bancada; ripas encostadas no chão
  const obra = (n, m, x, y, z, ry, rx = 0) => { const g = novo(n, m, scene); g.position.set(x, y, z); g.rotation.set(rx, ry, 0); OBRA.push(g); return g; };
  const t = MESA.getWorldPosition(new THREE.Vector3());
  obra('plank', .85, t.x + .02, TOPO, t.z - .05, Math.PI / 2); obra('plank', .85, t.x - .18, TOPO, t.z + .02, Math.PI / 2 + .12); obra('nails', .14, t.x + .22, TOPO, t.z + .34, 0); obra('largehook', .34, t.x + .2, TOPO, t.z - .34, 1);
  obra('plank', .95, t.x + .75, .05, t.z - .75, .4); obra('plank', .95, t.x + .85, .1, t.z - .7, .55);
  RIFLE.visible = false; MART = PZ.attach(H, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); MART.visible = false;
  LAMP = novo('lantern_hurricane', .36, scene); LAMP.position.set(PENDURADO.x + .55, .05, PENDURADO.z + .45);
  await PZ.loadVeiculos(['pickuptruckcrash_front']); PICAPE = PZ.vehicle('pickuptruckcrash_front', 'vermelho'); scene.add(PICAPE); sombras(PICAPE);
  if (PZ.hasMesh('cardoor')) { PORTA = novo('cardoor', .9, scene); }
  CF.G.updateMatrixWorld(true); sombras(CF.G); sombras(MATA.C.G); sombras(EST.C.G);
})());

for (const [n, i, j] of [['verao', -4, 1], ['verao', 3.5, -.5], ['verao', -3.5, -4], ['verao', 2.5, -6], ['verao', -2, -6]]) try { arvore3d(MATA.C, i, j, n, Math.round(i * 3 + j)); } catch (e) { console.warn('EP55 arvore', e.message); }

// ---------- estrada: marcas de pneu, sangue, pneu solto e rachaduras ----------
const ESTP = (i, j, y = 0) => { const p = EST.at(i, j); return new THREE.Vector3(p.x, y, p.z); };
{ const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d');   // frenagem: duas trilhas que curvam até o carro
  [88, 168].forEach(y0 => { for (let k = 0; k < 260; k++) { const t = k / 260, x = 20 + t * 980, y = y0 + 46 * t * t * t; g.fillStyle = `rgba(12,11,11,${.15 + .65 * t})`; g.fillRect(x, y - 11, 6, 9 + (k % 3)); g.fillRect(x, y + 3, 6, 7); } });
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 1.9), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2;
  m.position.copy(ESTP(-3.6, 1.0, .05)); m.renderOrder = 2; scene.add(m); m.visible = false; var MARCAS = m; }
['blood_floor_large_01', 'blood_floor_med_02', 'blood_floor_small_03', 'blood_floor_med_05', 'blood_floor_large_03'].forEach((n, k) => { const [i, j] = [[2.6, 1.9], [2.0, 1.5], [1.4, 1.3], [3.3, 2.5], [2.9, 2.2]][k];
  try { EST.C.chao(n, Math.round(i), Math.round(j), Math.round(i), Math.round(j), { y: .045 + k * .001 }); } catch (e) { console.warn('EP55', n, e.message); } });
[['d_streetcracks_1_0', -1, 2.4], ['d_streetcracks_1_3', 4.5, .6], ['d_streetcracks_1_6', -7, 2.2]].forEach(([n, i, j]) => { try { EST.C.placa(n, i, j); } catch (e) { console.warn('EP55', n, e.message); } });
try { EST.C.obj('location_business_machinery_01_48', 1.0, 3.0, { w: .4, d: .4 }); } catch (e) { console.warn('EP55 pneu', e.message); }

// ---------- luz: cor dos sprites (tileLuz) + luzes do motor; lampião é uma luz de ponto ----------
const PL = new THREE.PointLight('#ffb968', 0, 7, 1.4); scene.add(PL);
const luzDe = (nome, k = 0) => { light('day'); const sd = sun.target.position;
  const P = { manha: ['#ffffff', '#dfe6f5', '#5a4a30', 2.0, '#ffd9a8', 2.6, [14, 13, -4]], mata: ['#d6e2c8', '#c4d8c8', '#2e3a20', 1.9, '#ffe2b0', 2.4, [-10, 14, 8]],
    estrada: ['#fff2dc', '#d8e0ee', '#4a4030', 2.0, '#ffc890', 2.7, [16, 10, 6]], tarde: ['#f2cfae', '#e8c4b0', '#3a2a22', 1.7, '#ffb070', 2.5, [16, 6, 2]],
    noite: ['#5a689c', '#8494c8', '#1a1c28', 1.25, '#a8bcff', .9, [-8, 14, 10]] };
  const mix = (a, b, t) => a.map((v, i) => Array.isArray(v) ? v.map((q, j) => lerp(q, b[i][j], t)) : typeof v === 'string' ? '#' + new THREE.Color(v).lerp(new THREE.Color(b[i]), t).getHexString() : lerp(v, b[i], t));
  const q = Array.isArray(nome) ? mix(P[nome[0]], P[nome[1]], k) : P[nome];
  tileLuz(q[0]); hemi.color.set(q[1]); hemi.groundColor.set(q[2]); hemi.intensity = q[3]; sun.color.set(q[4]); sun.intensity = q[5]; sun.position.copy(sd).add(new THREE.Vector3(...q[6])); PL.intensity = 0; };

// ---------- personagem (o caçador H) ----------
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = false; H.g.visible = true; pose(H, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(H, o.base || 0); if (H.shadow) H.shadow.visible = false;
  RIFLE.visible = !!o.rifle; FACA.visible = !!o.faca; MART.visible = !!o.martelo; };
const CAMV = Math.PI / 4;
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
const atua = (lf, f, pos, ry, gestos = [], o = {}) => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, 's_idle', f * .8, { ...o, mix: m }); };
const plano = (c, lf, len, ...ps) => { let k = 0; ps.forEach((q, i) => { if (lf >= q[0]) k = i; }); const [t0, a, h0, h1, solto] = ps[k], t1 = ps[k + 1] ? ps[k + 1][0] : len;
  camOn(c, a.x, a.z, lerp(h0, h1, sm((lf - t0) / Math.max(1, t1 - t0))), .45); if (!solto) pesAcimaModais(H.g); };
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });

const limpa = () => { [VIVO, PEND, PODRE, CORCA].forEach(b => { b.visible = false; }); [...CARNES, ...PODRES, ...OBRA].forEach(g => { g.visible = false; g.scale.setScalar(1); });
  [LAMP, PICAPE, PORTA, MARCAS].forEach(g => { if (g) g.visible = false; }); };
const so = L => LUGARES.forEach(x => { x.C.G.visible = x === L; });
const patio = (lz = 'manha', k) => { so(FZ); luzDe(lz, k); };
const pendurado = () => deita(PEND, PENDURADO, 0, 'deer_onhook', .06);
const carnes = (n, esc = 1) => CARNES.forEach((g, i) => { g.visible = i < n; g.scale.setScalar(esc); });
const M0 = { x: MESA.getWorldPosition(new THREE.Vector3()).x, z: MESA.getWorldPosition(new THREE.Vector3()).z };
const NA_MESA = { x: M0.x + .55, z: M0.z - .8 };
CF.G.traverse(o => { if (o.userData?.tile === 'crafted_05_76') o.visible = false; });   // cavalete tapava a bancada
const CENA_GANCHO = entre(PENDURADO, NO_GANCHO);

// mata: caçador embaixo/à esquerda do quadro, cervo ao fundo à direita (distância de 6 ladrilhos)
const CACADOR = MATA.at(-.5, 2.8), ALVO = MATA.at(0, -3.2);
const RY_TIRO = face(CACADOR.x, CACADOR.z, ALVO.x, ALVO.z);
// estrada: picape atravessada depois da frenagem, corça à frente dela
const CARRO = ESTP(.2, .8), CAIDA = ESTP(2.4, 2.1), OLHA = ESTP(3.6, 1.5);

const TOMADAS = [
  // 0 gancho: cervo pendurado no pátio, caçador ao lado com a faca
  (lf, f, len, c) => { const w = x => na(0, x, len); patio('manha'); pendurado(); atua(lf, f, NO_GANCHO, CAMV, [[w('pra amanhã'), 's_emoteshrug'], [w('metade sumiu'), 's_emoteno']], { faca: true });
    plano(c, lf, len, [0, CENA_GANCHO, 6.4, 5.8], [w('Com vinte'), CENA_GANCHO, 5.0, 4.6]); },
  // 1 mata densa: mira, atira de longe (clarão e fumaça), o cervo cai, ele vai até lá
  (lf, f, len, c) => { const TIRO = 24; so(MATA); luzDe('mata'); neblina(f, .1, { at: [ALVO.x, 0, ALVO.z], raio: 420 });
    if (lf < TIRO + 3) deita(VIVO, ALVO, -Math.PI / 2, 'deer_idle', .02, f); else deita(VIVO, ALVO, -Math.PI / 2, 'deer_death', .02, Math.min((lf - TIRO - 3) * .8, PZ.clipLen('deer_death') - 1 || 30));
    const q = rota([[CACADOR.x, CACADOR.z], [ALVO.x - .9, ALVO.z + 1.0]], Math.max(0, lf - TIRO - 30) / 30, VEL.s_walk);
    if (lf < TIRO) ele(CACADOR, RY_TIRO, 's_idleaimrifle', f * .8, { rifle: true });
    else if (lf < TIRO + 30) ele(CACADOR, RY_TIRO, 's_attackrifle', (lf - TIRO) * .9, { rifle: true, loop: false });
    else ele(q, q.ry, q.fim ? 's_idle' : 's_walk', lf, { rifle: true });
    FX.disparo(RIFLE, lf - TIRO, { tiro: 1, luz: 1 }); if (lf >= TIRO && lf < TIRO + 24) puff(CACADOR.x + .5, 1.25, CACADOR.z - .6, lf - TIRO, { n: 8, seed: 3, life: 22, size: .14, rise: .3, color: '#b8b4ac', op: .5 });
    plano(c, lf, len, [0, entre(CACADOR, ALVO, .5), 14.5, 13.6, true], [TIRO + 26, entre(CACADOR, ALVO, .75), 8.6, 7.0]); },
  // 2 até 12 h: esquarteja no gancho e a carne vai enchendo a mesa
  (lf, f, len, c) => { patio('manha'); pendurado(); carnes(Math.min(8, Math.floor(Math.max(0, lf - 6) / 4)));
    ele(NO_GANCHO, NO_GANCHO.ry, 's_making', f * .8, { faca: true }); puff(PENDURADO.x, .9, PENDURADO.z - .2, lf % 20, { n: 2, seed: 5, life: 20, size: .05, rise: -.2, color: '#7a1010', op: .5 });
    plano(c, lf, len, [0, entre(CENA_GANCHO, M0, .4), 7.4, 6.8]); },
  // 3 passou disso: o dia cai (tarde → noite) com o corpo no gancho; o lampião acende
  (lf, f, len, c) => { const t = clamp(lf / (len * .55)); if (t < .5) patio(['manha', 'tarde'], t * 2); else patio(['tarde', 'noite'], t * 2 - 1); pendurado(); LAMP.visible = true;
    PL.intensity = 9 * sm((t - .45) * 3); PL.position.set(LAMP.position.x, .7, LAMP.position.z + .2);
    ele(NO_GANCHO, NO_GANCHO.ry, 's_idle', f * .8); plano(c, lf, len, [0, CENA_GANCHO, 6.6, 5.6]); },
  // 4 26 h: metade dos pedaços some da mesa e o que sobra encolhe
  (lf, f, len, c) => { const w = x => na(4, x, len); patio('manha'); const m = w('metade dos') + 4, m2 = w('metade da') + 4;
    carnes(lf < m ? 8 : 4, 1 - .2 * sm((lf - m2) / 10)); atua(lf, f, NA_MESA, CAMV, [[m2 + 8, 's_emotethumbsdown']]);
    plano(c, lf, len, [0, entre(M0, NA_MESA, .4), 4.8, 4.3]); },
  // 5 39 h: um terço
  (lf, f, len, c) => { const w = x => na(5, x, len); patio('tarde'); carnes(lf < w('um terço') ? 4 : 3, .85); atua(lf, f, NA_MESA, CAMV, [[w('um terço') + 6, 's_emoteno']]);
    plano(c, lf, len, [0, entre(M0, NA_MESA, .4), 4.8, 4.3]); },
  // 6 apodreceu: carne podre na mesa, corpo podre no estrado; tapa o nariz
  (lf, f, len, c) => { patio(['manha', 'tarde'], .5); PODRES.forEach(g => { g.visible = true; }); const p = NA_MESA;
    deita(PODRE, { x: M0.x + .8, z: M0.z - 1.35 }, Math.PI / 4, 'deer_dead', .06); atua(lf, f, p, CAMV, [[6, 's_emotesmellbad']]);
    plano(c, lf, len, [0, entre(M0, p, .9), 6.4, 5.8]); },
  // 7 estrada: marcas de frenagem, picape batida atravessada e a corça na pista
  (lf, f, len, c) => { const w = x => na(7, x, len); so(EST); luzDe('estrada'); MARCAS.visible = true;
    PICAPE.visible = true; PICAPE.position.set(CARRO.x, 0, CARRO.z); PICAPE.rotation.y = Math.PI / 2 - .42; if (PORTA) { PORTA.visible = true; const p = ESTP(.6, 3.2); PORTA.position.set(p.x, .04, p.z); PORTA.rotation.y = .9; }
    deita(CORCA, CAIDA, Math.PI * .8, 'deer_dead', .05); atua(lf, f, OLHA, CAMV, [[w('bem pior') - 4, 's_emoteshrug']]);
    puff(CARRO.x + 1.1, 1.1, CARRO.z + .1, lf % 36, { n: 6, seed: 9, life: 36, size: .2, rise: .5, color: '#8a8a88', op: .35 });
    plano(c, lf, len, [0, entre(ESTP(-3, 1.1), CAIDA, .5), 11.0, 10.0, true], [w('Metade'), entre(CARRO, OLHA, .65), 7.0, 6.4]); },
  // 8 no gancho rende: joinha
  (lf, f, len, c) => { const w = x => na(8, x, len); patio('manha'); pendurado(); carnes(8); const p = { x: NO_GANCHO.x + .1, z: NO_GANCHO.z + .9 };
    atua(lf, f, p, CAMV, [[w('rende'), 's_thumbsup']]); plano(c, lf, len, [0, CENA_GANCHO, 6.2, 6.4], [w('rende'), entre(CENA_GANCHO, M0, .4), 7.4, 7.0]); },
  // 9 o gancho: martelando na bancada, com tábuas, pregos e o gancho grande
  (lf, f, len, c) => { patio('manha'); OBRA.forEach(g => { g.visible = true; }); const p = { x: M0.x + .68, z: M0.z + .1 };
    ele(p, face(p.x, p.z, M0.x, M0.z), 's_idlehammer_surface', f * .8, { martelo: true });
    plano(c, lf, len, [0, entre(M0, p, .5), 4.6, 4.2]); },
  // 10 fecho: fim de tarde, cervo no gancho atrás; acena
  (lf, f, len, c) => { const w = x => na(10, x, len); patio('tarde'); pendurado(); const p = { x: PENDURADO.x + .45, z: PENDURADO.z + .95 };
    atua(lf, f, p, CAMV, [[4, 's_emoteyes'], [w('Manda'), 's_emotewavehi']], { faca: true });
    plano(c, lf, len, [0, entre(p, PENDURADO, .4), 6.0, 5.4]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { neblina(0, 0); limpa(); if (!H) return; LUGARES.forEach(L => L.atualizar?.(f)); fn(lf, f, len, c); }));
