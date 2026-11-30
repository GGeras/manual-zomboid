// EP 30 — Pesca (B42.22) — RASCUNHO v2 (29/11). Lugar fixo: lago() (cenarios.js). Não repete as cenas do EP12 (rio genérico, boia sumindo, peixe saindo da água).
// 0 sombra grande sob a boia · 1 pescando no amanhecer (painel do nível) · 2 bolsa no chão (o que levar) · 3–4 close na vara (comparações)
// 5 posição de combate → mira na ondulação → lança · 6 tensão: puxa, afrouxa, puxa demais → arrebenta · 7 amanhecer → anoitecer → chuva
// 8 neblina e vento, água parada · 9 zumbi chega por trás, ondulações somem · 10 peixe pequeno (ícone) na mão
// PENDENTE (sem a pasta media no chat de 29/11): vara = malha provisória do EP12; trocar pela malha FishingRod e pelas animações de pesca do jogo.
import { THREE, PZ, scene, pose, S, Z, zWalk, light, puff, prop, mat, U } from './engine.js';
import { run } from './ep3d.js';
import { lago, camOn, clima, VEL } from './cenarios.js';
import { rain } from './sets.js';
const { clamp, lerp, T } = U;
const sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

// ---------- lugar ----------
const L = lago(260, -120), LC = L.C, A = LC.at;
const SX = 0, SZ = 1.05;                                  // ponto fixo da pesca: na terra pisada, de frente para a água (−z)
const W = (i, j, y = .035) => new THREE.Vector3(LC.x(i), y, LC.z(j));
const [O1] = L.ONDA;                                      // ondulação principal (alvo do lançamento)

// ---------- vara, linha e boia (provisório: malha própria; trocar pela FishingRod do jogo quando houver a pasta media) ----------
// v3: as DUAS mãos seguram a vara (cabo com espuma + carretel), resolvidas por IK em cada quadro: a direita no carretel, a esquerda no fim do cabo.
const ROD_L = 2.3, ROD = prop(new THREE.Group()); { const cab = new THREE.Mesh(new THREE.CylinderGeometry(.024, .022, .55, 10), mat('#2b2b2e')); cab.rotation.x = Math.PI / 2; cab.position.z = .275; cab.castShadow = true; ROD.add(cab);
  const esp = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, .22, 10), mat('#6b4a2a')); esp.rotation.x = Math.PI / 2; esp.position.z = .2; ROD.add(esp);
  // ponta da vara em 8 segmentos encadeados: ROD.userData.curva(rad) dobra cada um um pouco (vara envergando sob tensão)
  const NS = 8, SL = (ROD_L - .55) / NS, segs = []; let pai = ROD;
  for (let i = 0; i < NS; i++) { const gg = new THREE.CylinderGeometry(lerp(.0125, .004, (i + 1) / NS), lerp(.0125, .004, i / NS), SL * 1.02, 6); gg.rotateX(Math.PI / 2); gg.translate(0, 0, SL / 2);
    const sg = new THREE.Group(); sg.position.z = i === 0 ? .55 : SL; const mm = new THREE.Mesh(gg, mat('#1d1812')); mm.castShadow = true; sg.add(mm); pai.add(sg); segs.push(sg); pai = sg; }
  const fim = new THREE.Object3D(); fim.position.z = SL; pai.add(fim); ROD.userData.fim = fim;
  ROD.userData.curva = rad => segs.forEach((sg, i) => { sg.rotation.x = rad * (i + 1) / NS / NS * 2.2; });
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, .05, 12), mat('#9a9aa0')); reel.rotation.z = Math.PI / 2; reel.position.set(0, -.07, .5); ROD.add(reel);
  const pe = new THREE.Mesh(new THREE.BoxGeometry(.02, .07, .04), mat('#9a9aa0')); pe.position.set(0, -.035, .5); ROD.add(pe); } scene.add(ROD);
const LINE = prop(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 14 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: '#e8e8e8' }))); scene.add(LINE);
const BOB = prop(new THREE.Group()); { const a = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8, 0, 6.29, 0, 1.6), mat('#e8e8e8')), b = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8, 0, 6.29, 1.6, 1.6), mat('#d8261c')); BOB.add(a, b); const hs = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .12, 6), mat('#d8261c')); hs.position.y = .13; BOB.add(hs); BOB.scale.setScalar(1.4); } scene.add(BOB);
// sombra de peixe grande sob a água (só silhueta escura: peixe em 3D não entra, regra do roteiro)
const SOMBRA = prop(new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: '#03101a', transparent: true, opacity: 0, depthWrite: false }))); SOMBRA.rotation.x = -Math.PI / 2; SOMBRA.scale.set(2.1, .6, 1); scene.add(SOMBRA);
const PEIXE = prop(PZ.icon3d('Item_Fish_Bluegill', .42)); scene.add(PEIXE);
// linha da vara até a boia: curva com folga (catenária simples) — esticada de verdade só quando o peixe puxa (sag = 0)
function linhaCurva(a, e, sag = .18) { const g = LINE.geometry.attributes.position, n = g.count, d = a.distanceTo(e);
  for (let i = 0; i < n; i++) { const u = i / (n - 1); g.setXYZ(i, lerp(a.x, e.x, u), lerp(a.y, e.y, u) - sag * Math.min(d, 6) * .16 * 4 * u * (1 - u), lerp(a.z, e.z, u)); } g.needsUpdate = true; }
function hand(h = S) { h.g.updateMatrixWorld(true); return new THREE.Vector3(0, h.pz ? -h.pz.hand : -.36, .05).applyMatrix4(h.aR.el.matrixWorld); }
const V3 = THREE.Vector3;
// alcança: ajusta ombro e cotovelo do braço (R/L) até a mão chegar ao alvo (busca local por passos; começa da pose atual, então é estável de um quadro ao outro)
function alcanca(lado, alvo) { const A = lado === 'R' ? S.aR : S.aL, off = new V3(0, S.pz ? -S.pz.hand : -.36, .05);
  const ps = [[A.a.rotation, 'x', -2.9, .6], [A.a.rotation, 'y', -1.2, 1.2], [A.a.rotation, 'z', -1.3, 1.3], [A.el.rotation, 'x', -2.5, 0]];
  const err = () => { A.a.updateMatrixWorld(true); return off.clone().applyMatrix4(A.el.matrixWorld).distanceToSquared(alvo); };
  let st = .4, e = err();
  for (let it = 0; it < 18; it++) { for (const [o, k, lo, hi] of ps) { const v = o[k]; let ok = false;
      for (const d of [st, -st]) { const n = Math.min(hi, Math.max(lo, v + d)); o[k] = n; const e2 = err(); if (e2 < e) { e = e2; ok = true; break; } }
      if (!ok) o[k] = v; }
    st *= .72; }
  err(); return e; }
// tilt: inclinação da vara (rad, + = para cima); bob: posição da boia ou null; line: linha visível; o.yaw: giro da vara em relação ao corpo; o.up: mãos mais altas (0..1)
function rod(tilt, bob, line = true, o = {}) { S.g.updateMatrixWorld(true);
  const ry = S.g.rotation.y + (o.yaw || 0), f = new V3(Math.sin(ry), 0, Math.cos(ry)), d = new V3(f.x * Math.cos(tilt), Math.sin(tilt), f.z * Math.cos(tilt));
  const sR = new V3().setFromMatrixPosition(S.aR.a.matrixWorld), sL = new V3().setFromMatrixPosition(S.aL.a.matrixWorld), mid = sR.clone().add(sL).multiplyScalar(.5);
  const up = o.up ?? clamp((tilt - .45) / 1.0);
  const out = sR.clone().sub(mid).multiplyScalar(.2), gR = sR.clone().add(out).addScaledVector(f, .34).add(new V3(0, lerp(-.3, .05, up), 0));
  alcanca('R', gR);
  // braço esquerdo relaxado ao lado do corpo (antes cruzava o tronco): só a direita segura a vara, no carretel
  S.aL.a.rotation.set(-.22, 0, .07); S.aL.el.rotation.set(-.45, 0, 0); S.g.updateMatrixWorld(true);
  ROD.visible = true; ROD.position.copy(gR).addScaledVector(d, -.45); ROD.quaternion.setFromUnitVectors(new V3(0, 0, 1), d); ROD.updateMatrixWorld(true);
  ROD.userData.curva((o.bend || 0) + .03 + .012 * Math.sin(FT / 30 * 1.7)); ROD.updateMatrixWorld(true);
  const tip = new V3(0, 0, 0).applyMatrix4(ROD.userData.fim.matrixWorld);
  BOB.visible = !!bob; if (bob) BOB.position.copy(bob);
  LINE.visible = line; if (line) { linhaCurva(tip, bob ? bob.clone().add(new V3(0, .06, 0)) : tip.clone().add(new V3(0, -.6, 0)), o.sag ?? .18); }
  return tip; }
const splash = (p, age, seed = 0, k = 1) => puff(p.x, .05, p.z, age, { n: 8, seed, life: 20, size: .12 * k, rise: .6, color: '#cfe8f5', op: .8 });
const boia = (f, j = O1, amp = .015) => W(j[0], j[1]).add(new THREE.Vector3(0, Math.sin(T(f) * 4) * amp, 0));
function pescador(o = {}) { pose(S, Object.assign({ x: LC.x(SX), z: LC.z(SZ), ry: Math.PI, ph: 0, amp: 0, hold: 1, lean: -.04 }, o)); S.bat.visible = false; }
// tempo e névoa: cada cena define (nada vaza para a próxima)
const LUZ = { dawn: '#f2c9a8', day: '#ffffff', dark: '#6f80a8' };
function ceu(kind, nevoa = 0) { light(kind); L.luz(nevoa > 0 ? '#' + [0, 2, 4].map(i => Math.round(lerp(255, parseInt('c6d0d2'.slice(i, i + 2), 16), nevoa)).toString(16).padStart(2, '0')).join('') : LUZ[kind] || '#ffffff'); L.cor(kind === 'dawn' || kind === 'dark' ? L.AGUA : '#2f6676'); scene.fog.near = lerp(96, 56, nevoa); scene.fog.far = lerp(150, 128, nevoa); if (nevoa > 0) { scene.fog.color.set('#a3aeb0'); scene.background.set('#8f9b9e'); L.cor('#7d999c'); } }
let FT = 0;
function limpa(f = 0) { FT = f; LC.show(); L.nevoa(0, 0); SOMBRA.material.opacity = 0; PEIXE.visible = false; Z.forEach(z => { z.g.visible = false; }); clima('chuva', 0); rain(0, 0, 0, 0); }
// câmera atrás e à direita do pescador olhando a água (a câmera do projeto olha de +x,+z)
const cam = (c, h, sy = .74, dx = 0, dz = 0) => camOn(c, LC.x(SX - .2 + dx), LC.z(SZ - 1.85 + dz), h, sy);   // enquadra o pescador E a boia (ponto médio entre os dois)

run([
  // 0 — gancho: sombra enorme passa sob a boia; ele nem percebe (amanhecer)
  (lf, f, len, c) => { limpa(f); ceu('dawn'); L.agua(f, { ondas: .6 }); pescador({ lean: -.06 });
    const b = boia(f); rod(.55, b); const u = sm(lf / len);
    SOMBRA.visible = true; SOMBRA.position.copy(W(lerp(-4.5, 4.5, u), O1[1] - .3, .045)); SOMBRA.material.opacity = .75 * Math.sin(Math.PI * clamp(lf / len * 1.1));
    cam(c, lerp(8.2, 7.2, u), .74); },
  // 1 — nível: pescando parado, câmera aproxima devagar
  (lf, f, len, c) => { limpa(f); ceu('dawn'); L.agua(f); pescador(); rod(.55, boia(f)); cam(c, lerp(9.5, 7.5, sm(lf / len)), .78); },
  // 2 — o que levar: bolsa no chão ao lado, ele de pé com a vara
  (lf, f, len, c) => { limpa(f); ceu('day'); L.agua(f); pescador({ ry: Math.PI * .8, lean: 0 }); rod(1.0, null, true); camOn(c, LC.x(1.0), LC.z(1.6), lerp(5.6, 4.8, sm(lf / len)), .76); },
  // 3 — vara e linha: close na vara e na linha esticada
  (lf, f, len, c) => { limpa(f); ceu('day'); L.agua(f); pescador({ lean: -.1 }); rod(.5 + Math.sin(T(f) * 1.5) * .03, boia(f)); camOn(c, LC.x(SX - .3), LC.z(SZ - .9), lerp(4.6, 4.0, sm(lf / len)), .7); },
  // 4 — anzol e isca: boia na ondulação, close na água
  (lf, f, len, c) => { limpa(f); ceu('day'); L.agua(f); pescador(); const b = boia(f); rod(.55, b); if (lf % 40 < 2) splash(b, lf % 40, 3, .6);
    cam(c, lerp(6.4, 5.6, sm(lf / len)), .66, .1, .2); },
  // 5 — posição de combate → mira na ondulação → lança (antecipação, arremesso, volta)
  (lf, f, len, c) => { limpa(f); ceu('day'); L.agua(f); const g = sm(lf / (len * .25)), lanca = Math.round(len * .62), t = lf - lanca;
    pescador({ guard: g, lean: t < 0 ? -.04 - .12 * sm((lf - len * .45) / (len * .17)) : -.16 + .12 * sm(t / 10) });
    const back = sm((lf - len * .45) / (len * .17)), fly = sm(t / 14);
    if (t < 0) rod(lerp(.9, 1.5, back), null, true);
    else { const tip = rod(lerp(1.5, .5, sm(t / 6)), null, false), alvo = W(O1[0], O1[1]); const p = tip.clone().lerp(alvo, fly); p.y += Math.sin(Math.PI * fly) * 1.2 * (1 - fly * .2);
      BOB.visible = true; BOB.position.copy(fly >= 1 ? boia(f) : p); LINE.visible = true; linhaCurva(tip, BOB.position.clone().add(new V3(0, .06, 0)), fly >= 1 ? .18 : .05 + .2 * fly);
      if (t >= 14) splash(alvo, t - 14, 5); }
    cam(c, 8, .74); },
  // 6 — tensão: peixe puxa, ele segura, afrouxa, puxa demais e a linha arrebenta
  (lf, f, len, c) => { limpa(f); ceu('day'); L.agua(f); const snap = Math.round(len * .9), puxa = Math.sin(T(f) * 6) * .5 + .5, forte = lf > len * .74;
    pescador({ lean: lf < snap ? -.14 - (forte ? .12 : .06) * puxa : -.04, ry: Math.PI + Math.sin(T(f) * 3) * .05 });
    const b = W(O1[0] + Math.sin(T(f) * 2) * .4, O1[1] + .4).setY(.02);
    if (lf < snap) { rod(lerp(.6, forte ? 1.0 : .8, puxa), b, true, { bend: (forte ? .5 : .28) * (.4 + .6 * puxa), sag: 0 }); if (lf % 12 === 0) splash(b, 0, lf); splash(b, lf % 12, lf - lf % 12, .7); }
    else { rod(.4, null, false, { bend: -.12 * Math.max(0, 1 - (lf - snap) / 6) }); BOB.visible = false; puff(LC.x(SX), 1.4, LC.z(SZ - 1.6), lf - snap, { n: 6, seed: 5, life: 16, size: .08, rise: .2, color: '#ffffff', op: .8 }); c.shake(lf - snap, .15); }
    cam(c, 7.6, .74); },
  // 7 — amanhecer → anoitecer → chuva: mesma pose, céu muda, mordidas na água
  (lf, f, len, c) => { limpa(f); const u = lf / len; ceu(u < .4 ? 'dawn' : u < .78 ? 'dark' : 'day'); L.agua(f);
    const ch = sm((u - .78) / .1); if (ch > 0) { clima('chuva', ch); rain(LC.x(SX), LC.z(SZ - 3), f, ch); L.cor('#2c5a6c'); L.luz('#' + [0, 2, 4].map(i => Math.round(lerp(255, parseInt('a8b8c6'.slice(i, i + 2), 16), ch)).toString(16).padStart(2, '0')).join('')); }
    pescador(); const b = boia(f, O1, .03); rod(.55, b); [.2, .55, .9].forEach((k, n) => { const a = lf - Math.round(len * k); if (a >= 0 && a < 20) splash(b, a, 10 + n); });
    cam(c, 7.6, .78); },
  // 8 — neblina e vento: água parada, sem fisgada
  (lf, f, len, c) => { limpa(f); ceu('day', sm(lf / 20)); L.agua(f, { ondas: .15 }); pescador({ lean: -.02, ry: Math.PI + Math.sin(T(f) * 2.2) * .03 }); rod(.55, boia(f, O1, .004)); L.nevoa(f, sm(lf / 20), [LC.x(SX), LC.z(SZ - 1.8)]); clima('neblina', sm(lf / 20)); cam(c, 7.6, .78); },
  // 9 — silêncio: zumbi surge por trás, as ondulações somem
  (lf, f, len, c) => { limpa(f); ceu('day'); const u = sm((lf - len * .35) / (len * .45)); L.agua(f, { ondas: 1 - u }); pescador({ ry: Math.PI + sm((lf - len * .8) / 10) * .9 });
    rod(.55, boia(f)); const z = Z[3]; z.g.visible = true;
    // anda no ritmo do clipe do jogo (VEL.z_walk): sem patinar
    const [x0, z0, x1, z1] = [3.2, 4.4, 1.5, 2.4], D = Math.hypot(x1 - x0, z1 - z0), d = Math.min(D, VEL.z_walk * lf / 30), k = d / D;
    zWalk(z, 3, f, LC.x(lerp(x0, x1, k)), LC.z(lerp(z0, z1, k)), Math.atan2(x1 - x0, z1 - z0));
    cam(c, 7.8, .74, .3, .2); },
  // 10 — fecho: peixe pequeno (ícone do jogo) na mão, céu de amanhecer
  (lf, f, len, c) => { limpa(f); ceu('dawn'); L.agua(f, { ondas: .5 }); pescador({ ry: Math.PI * .75, lean: 0, hold: 0 }); ROD.visible = LINE.visible = BOB.visible = false;
    PEIXE.visible = true; PEIXE.position.copy(hand()).add(new THREE.Vector3(.06, .1, .06)); camOn(c, LC.x(SX + .3), LC.z(SZ + .2), lerp(4.6, 4.0, sm(lf / len)), .72); },
]);
