// EP 30 — Pesca (B42.22) — RASCUNHO v1 (29/11). Lugar fixo: lago() (cenarios.js). Não repete as cenas do EP12 (rio genérico, boia sumindo, peixe saindo da água).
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

// ---------- vara, linha e boia (provisório: malha do EP12) ----------
const ROD_L = 2.1, ROD = prop(new THREE.Group()); { const g = new THREE.CylinderGeometry(.012, .028, ROD_L, 6); g.rotateX(Math.PI / 2); g.translate(0, 0, ROD_L / 2); const m = new THREE.Mesh(g, mat('#3a2a1a')); m.castShadow = true; ROD.add(m);
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .05, 10), mat('#9a9aa0')); reel.rotation.z = Math.PI / 2; reel.position.set(0, -.05, .25); ROD.add(reel); } scene.add(ROD);
const LINE = prop(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: '#e8e8e8' }))); scene.add(LINE);
const BOB = prop(new THREE.Group()); { const a = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8, 0, 6.29, 0, 1.6), mat('#e8e8e8')), b = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8, 0, 6.29, 1.6, 1.6), mat('#d8261c')); BOB.add(a, b); } scene.add(BOB);
// sombra de peixe grande sob a água (só silhueta escura: peixe em 3D não entra, regra do roteiro)
const SOMBRA = prop(new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: '#0d2430', transparent: true, opacity: 0, depthWrite: false }))); SOMBRA.rotation.x = -Math.PI / 2; SOMBRA.scale.set(1.5, .42, 1); scene.add(SOMBRA);
const PEIXE = prop(PZ.icon3d('Item_Fish_Bluegill', .42)); scene.add(PEIXE);
function hand(h = S) { h.g.updateMatrixWorld(true); return new THREE.Vector3(0, h.pz ? -h.pz.hand : -.36, .05).applyMatrix4(h.aR.el.matrixWorld); }
// tilt: inclinação (rad, + = para cima); bob: posição da boia ou null; line: linha visível
function rod(tilt, bob, line = true) { const h = hand(); ROD.visible = true; ROD.position.copy(h); ROD.rotation.order = 'YXZ'; ROD.rotation.set(-tilt, S.g.rotation.y, 0);
  ROD.updateMatrixWorld(true); const tip = new THREE.Vector3(0, 0, ROD_L).applyMatrix4(ROD.matrixWorld);
  BOB.visible = !!bob; if (bob) BOB.position.copy(bob);
  LINE.visible = line; if (line) { const end = bob || tip.clone().add(new THREE.Vector3(0, -.6, 0)), a = LINE.geometry.attributes.position; a.setXYZ(0, tip.x, tip.y, tip.z); a.setXYZ(1, end.x, end.y + .06, end.z); a.needsUpdate = true; }
  return tip; }
const splash = (p, age, seed = 0, k = 1) => puff(p.x, .05, p.z, age, { n: 8, seed, life: 20, size: .12 * k, rise: .6, color: '#cfe8f5', op: .8 });
const boia = (f, j = O1, amp = .015) => W(j[0], j[1]).add(new THREE.Vector3(0, Math.sin(T(f) * 4) * amp, 0));
function pescador(o = {}) { pose(S, Object.assign({ x: LC.x(SX), z: LC.z(SZ), ry: Math.PI, ph: 0, amp: 0, hold: 1, lean: -.04 }, o)); S.bat.visible = false; }
// tempo e névoa: cada cena define (nada vaza para a próxima)
function ceu(kind, nevoa = 0) { light(kind); L.cor(kind === 'dawn' || kind === 'dark' ? L.AGUA : '#2f6676'); scene.fog.near = lerp(96, 55, nevoa); scene.fog.far = lerp(150, 92, nevoa); if (nevoa > 0) scene.fog.color.set('#9aa4a8'); }
function limpa() { LC.show(); SOMBRA.material.opacity = 0; PEIXE.visible = false; Z.forEach(z => { z.g.visible = false; }); clima('chuva', 0); rain(0, 0, 0, 0); }
// câmera atrás e à direita do pescador olhando a água (a câmera do projeto olha de +x,+z)
const cam = (c, h, sy = .74, dx = 0, dz = 0) => camOn(c, LC.x(SX + dx), LC.z(SZ - 1.6 + dz), h, sy);

run([
  // 0 — gancho: sombra enorme passa sob a boia; ele nem percebe (amanhecer)
  (lf, f, len, c) => { limpa(); ceu('dawn'); L.agua(f, { ondas: .6 }); pescador({ lean: -.06 });
    const b = boia(f); rod(.55, b); const u = sm(lf / len);
    SOMBRA.position.copy(W(lerp(-4.5, 4.5, u), O1[1] - .3, .03)); SOMBRA.material.opacity = .55 * Math.sin(Math.PI * clamp(lf / len * 1.1));
    c.cam(LC.x(O1[0] + .4), LC.z(O1[1] + 2.2), lerp(5.2, 4.4, u), .2); },
  // 1 — nível: pescando parado, câmera aproxima devagar
  (lf, f, len, c) => { limpa(); ceu('dawn'); L.agua(f); pescador(); rod(.55, boia(f)); const FH = +(new URLSearchParams(location.search).get('h') || 0); cam(c, FH || lerp(13, 10, sm(lf / len)), .8, 0, FH ? -3 : 0); },
  // 2 — o que levar: bolsa no chão ao lado, ele de pé com a vara
  (lf, f, len, c) => { limpa(); ceu('day'); L.agua(f); pescador({ ry: Math.PI * .8, lean: 0 }); rod(1.0, null, true); camOn(c, LC.x(1.0), LC.z(1.6), lerp(5.6, 4.8, sm(lf / len)), .76); },
  // 3 — vara e linha: close na vara e na linha esticada
  (lf, f, len, c) => { limpa(); ceu('day'); L.agua(f); pescador({ lean: -.1 }); rod(.5 + Math.sin(T(f) * 1.5) * .03, boia(f)); camOn(c, LC.x(SX - .3), LC.z(SZ - .9), lerp(4.6, 4.0, sm(lf / len)), .7); },
  // 4 — anzol e isca: boia na ondulação, close na água
  (lf, f, len, c) => { limpa(); ceu('day'); L.agua(f); pescador(); const b = boia(f); rod(.55, b); if (lf % 40 < 2) splash(b, lf % 40, 3, .6);
    c.cam(LC.x(O1[0]), LC.z(O1[1] + 2.0), lerp(4.8, 4.2, sm(lf / len)), .2); },
  // 5 — posição de combate → mira na ondulação → lança (antecipação, arremesso, volta)
  (lf, f, len, c) => { limpa(); ceu('day'); L.agua(f); const g = sm(lf / (len * .25)), lanca = Math.round(len * .62), t = lf - lanca;
    pescador({ guard: g, lean: t < 0 ? -.04 - .12 * sm((lf - len * .45) / (len * .17)) : -.16 + .12 * sm(t / 10) });
    const back = sm((lf - len * .45) / (len * .17)), fly = sm(t / 14);
    if (t < 0) rod(lerp(.9, 1.5, back), null, true);
    else { const tip = rod(lerp(1.5, .5, sm(t / 6)), null, false), alvo = W(O1[0], O1[1]); const p = tip.clone().lerp(alvo, fly); p.y += Math.sin(Math.PI * fly) * 1.2 * (1 - fly * .2);
      BOB.visible = true; BOB.position.copy(fly >= 1 ? boia(f) : p); LINE.visible = true; const a = LINE.geometry.attributes.position; a.setXYZ(0, tip.x, tip.y, tip.z); a.setXYZ(1, BOB.position.x, BOB.position.y + .06, BOB.position.z); a.needsUpdate = true;
      if (t >= 14) splash(alvo, t - 14, 5); }
    cam(c, 9.5, .7, -.4, .6); },
  // 6 — tensão: peixe puxa, ele segura, afrouxa, puxa demais e a linha arrebenta
  (lf, f, len, c) => { limpa(); ceu('day'); L.agua(f); const snap = Math.round(len * .9), puxa = Math.sin(T(f) * 6) * .5 + .5, forte = lf > len * .74;
    pescador({ lean: lf < snap ? -.14 - (forte ? .12 : .06) * puxa : -.04, ry: Math.PI + Math.sin(T(f) * 3) * .05 });
    const b = W(O1[0] + Math.sin(T(f) * 2) * .4, O1[1] + .4).setY(.02);
    if (lf < snap) { rod(lerp(.6, forte ? 1.0 : .8, puxa), b); if (lf % 12 === 0) splash(b, 0, lf); splash(b, lf % 12, lf - lf % 12, .7); }
    else { rod(.4, null, false); BOB.visible = false; puff(LC.x(SX), 1.4, LC.z(SZ - 1.6), lf - snap, { n: 6, seed: 5, life: 16, size: .08, rise: .2, color: '#ffffff', op: .8 }); c.shake(lf - snap, .15); }
    cam(c, 9, .7, -.4, .6); },
  // 7 — amanhecer → anoitecer → chuva: mesma pose, céu muda, mordidas na água
  (lf, f, len, c) => { limpa(); const u = lf / len; ceu(u < .4 ? 'dawn' : u < .78 ? 'dark' : 'day'); L.agua(f);
    const ch = sm((u - .78) / .1); if (ch > 0) { clima('chuva', ch); rain(LC.x(SX), LC.z(SZ - 3), f, ch); L.cor('#2c5a6c'); }
    pescador(); const b = boia(f, O1, .03); rod(.55, b); [.2, .55, .9].forEach((k, n) => { const a = lf - Math.round(len * k); if (a >= 0 && a < 20) splash(b, a, 10 + n); });
    cam(c, 8, .78); },
  // 8 — neblina e vento: água parada, sem fisgada
  (lf, f, len, c) => { limpa(); ceu('day', sm(lf / 20)); L.agua(f, { ondas: .15 }); pescador({ lean: -.02, ry: Math.PI + Math.sin(T(f) * 2.2) * .03 }); rod(.55, boia(f, O1, .004)); cam(c, 8.2, .78); },
  // 9 — silêncio: zumbi surge por trás, as ondulações somem
  (lf, f, len, c) => { limpa(); ceu('day'); const u = sm((lf - len * .35) / (len * .45)); L.agua(f, { ondas: 1 - u }); pescador({ ry: Math.PI + sm((lf - len * .8) / 10) * .9 });
    rod(.55, boia(f)); const z = Z[3]; z.g.visible = true;
    // anda no ritmo do clipe do jogo (VEL.z_walk): sem patinar
    const [x0, z0, x1, z1] = [3.2, 4.4, 1.5, 2.4], D = Math.hypot(x1 - x0, z1 - z0), d = Math.min(D, VEL.z_walk * lf / 30), k = d / D;
    zWalk(z, 3, f, LC.x(lerp(x0, x1, k)), LC.z(lerp(z0, z1, k)), Math.atan2(x1 - x0, z1 - z0));
    cam(c, 8.6, .74, .6, .4); },
  // 10 — fecho: peixe pequeno (ícone do jogo) na mão, céu de amanhecer
  (lf, f, len, c) => { limpa(); ceu('dawn'); L.agua(f, { ondas: .5 }); pescador({ ry: Math.PI * .75, lean: 0, hold: 0 }); ROD.visible = LINE.visible = BOB.visible = false;
    PEIXE.visible = true; PEIXE.position.copy(hand()).add(new THREE.Vector3(.06, .1, .06)); camOn(c, LC.x(SX + .3), LC.z(SZ + .2), lerp(4.6, 4.0, sm(lf / len)), .72); },
]);
