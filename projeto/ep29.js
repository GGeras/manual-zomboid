// EP 29 — Animais Produção (B42.22) — RASCUNHO v1 (29/11): lugar fixo fazenda() (cenarios.js, opção producao), uma cena por fala do roteiro.
// Animais = modelos e animações ORIGINAIS do jogo (PZ.animalPZ / PZ.animalClip, igual ao EP16). Não existe modelo de bezerro nem de pintinho: entram como ícone (cfg).
// Fatos: info-validada/animais.md. Cenas 0, 1, 2, 4, 8 (parte) dependem de fatos ainda em rascunho/ep29-animais-pendentes.md (a voz já fala).
// Regra 4.7: todo quadro de personagem termina com PZ.apoiar. Não altera ep16.*.
import { THREE, PZ, pose, S, Z, zWalk, light, puff, waves, prop, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, camOn, rota, VEL, clima, tileLuz, PISO } from './cenarios.js';
import { rain } from './sets.js';
const { clamp, lerp, easeOut, face, T } = U;
const sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

const FZ = fazenda(-10, 75, { producao: true }), C = FZ.C;
const W = (i, j) => C.at(i, j);
const PEN = { A: [C.x(-11) - .3, C.x(-3) + .3, C.z(-8) - .3, C.z(-1) + .3], B: [C.x(2) - .3, C.x(10) + .3, C.z(-8) - .3, C.z(-1) + .3], C: [C.x(2) - .3, C.x(8) + .3, C.z(2) - .3, C.z(7) + .3] };
const SCALE = { A_cow: .74, A_sheep: .82, A_sheared: .82, A_hen: 1, A_rooster: 1 };
// velocidade natural do passo de cada animação (unidades do modelo/s) → casco sem patinar (medido no EP16)
const NAT = { cow_walk: .828, cow_run: 3.645, sheep_walk: .423, sheep_run: 2.531, hen_walk: .381, hen_run: 1.37, rooster_walk: .378, rooster_run: 1.366 };
const SP = { A_cow: 'cow', A_sheep: 'sheep', A_sheared: 'sheep', A_hen: 'hen', A_rooster: 'rooster' };
const mk = (key, p, ry, o = {}) => { const s = 1.94 * SCALE[key], g = PZ.animalPZ(key, s); g.position.set(p.x, 0, p.z); g.rotation.y = ry; prop(g);
  return Object.assign({ g, key, sp: SP[key], s, home: new THREE.Vector3(p.x, 0, p.z), ry, pen: null, off: 0 }, o); };
const play = (a, c, fr, loop = true) => PZ.animalClip(a.g, a.sp + '_' + c, fr, loop);
const vel = (a, c) => NAT[a.sp + '_' + c] * a.s;
const COW = mk('A_cow', W(-6, -4.5), .9), COW2 = mk('A_cow', W(-9, -6.2), -.4, { off: 77 }), SHEEP = mk('A_sheep', W(6, -4.4), 2.2, { off: 31 }), SHEEP2 = mk('A_sheep', W(8.3, -6), .5, { off: 120 });
const SHORN = mk('A_sheared', W(6, -4.4), 2.2);
const ROOST = mk('A_rooster', W(7.7, 5.1), 2.6, { off: 40 });
COW.pen = COW2.pen = 'A'; SHEEP.pen = SHEEP2.pen = 'B'; ROOST.pen = 'C';
// galinhas no cercado C (cochos em (4,3) e (4,5), feno em (7,6): as galinhas ficam no espaço livre)
const HENS = [[6.1, 3.7, .2, 'eat'], [5.9, 5.4, -.3, 'eat'], [7.2, 4.6, 2.4, 'walk'], [5.3, 4.9, 1.9, 'idle'], [6.0, 6.0, -1.2, 'idle']].map(([i, j, r, act], n) => { const h = mk('A_hen', W(i, j), r, { off: n * 37, act }); h.pen = 'C'; return h; });
const ALL = [COW, COW2, SHEEP, SHEEP2, ...HENS];
// sujeira DENTRO do galinheiro (esterco na porta e no piso de tábua do abrigo), não no chão do cercado: somem na limpeza
// GALINHEIRO (o jogo não traz sprite de galinheiro): construído em 3D, 2 ladrilhos de largura, frente aberta (piso de tábua visível), ninhos no fundo, rampa e telhado de duas águas
const COOP = (() => { const g = new THREE.Group(), M = (c, r = .85) => new THREE.MeshStandardMaterial({ color: c, roughness: r }), box = (w, h, d, c, x, y, z, rx = 0, rz = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.rotation.x = rx; m.rotation.z = rz; g.add(m); return m; };
  const L = 1.9, D = 1.3, H = .95, Y0 = .42, WOOD = '#a98a5e', DARK = '#6d5334', ROOF = '#5b6b4a';
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => box(.1, Y0, .1, DARK, sx * (L / 2 - .06), Y0 / 2, sz * (D / 2 - .06)));   // pernas
  box(L, .06, D, '#8a6a45', 0, Y0, 0);                                  // piso de tábua
  box(L, H, .06, WOOD, 0, Y0 + H / 2, -D / 2 + .03);                    // parede do fundo
  [-1, 1].forEach(sx => box(.06, H, D, WOOD, sx * (L / 2 - .03), Y0 + H / 2, 0));  // laterais
  box(L, .1, .06, DARK, 0, Y0 + H + .02, D / 2 - .03);                   // viga da frente (frente aberta)
  [[-1, 1]].forEach(() => { const pitch = .5, w = D / 2 / Math.cos(pitch) + .22; [-1, 1].forEach(sz => box(L + .3, .06, w, ROOF, 0, Y0 + H + .22, sz * (D / 4 + .02), sz * pitch)); });
  [-.6, 0, .6].forEach(x => { box(.42, .3, .34, DARK, x, Y0 + .21, -D / 2 + .25); box(.36, .05, .28, '#d8bd62', x, Y0 + .08, -D / 2 + .25); });   // ninhos com palha
  [-1, 1].forEach(sx => box(.07, H + .06, .07, DARK, sx * (L / 2 - .04), Y0 + H / 2, D / 2 - .04));   // postes da frente
  [-.62, -.31, 0, .31, .62].forEach(x => box(.03, H * .55, .03, '#b8b8a8', x, Y0 + H * .3, D / 2 - .02));   // grade de arame (metade de baixo da frente)
  box(L - .1, .03, .03, '#b8b8a8', 0, Y0 + H * .58, D / 2 - .02);
  box(L - .2, .05, .05, DARK, 0, Y0 + .5, .12);   // poleiro
  box(L - .2, .04, .3, '#d8bd62', 0, Y0 + .05, .35);   // palha no piso
  box(.5, .02, .5, '#5a4630', 0, Y0 + H * .45, -D / 2 + .08);   // portinhola do fundo
  const ramp = box(.5, .04, 1.0, '#8a6a45', .55, Y0 / 2, D / 2 + .38, .42); for (let k = 0; k < 4; k++) box(.5, .03, .04, DARK, .55, Y0 * (.15 + k * .22), D / 2 + .08 + k * .2, .42);   // rampa com ripas
  g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; })();
{ const p = W(6.55, 3.55); COOP.position.set(p.x, 0, p.z); prop(COOP); }
// sujeira DENTRO do galinheiro: esterco no piso de tábua (some na limpeza)
const SUJO = [[-.65, .05], [-.15, .2], [.35, .02], [.7, .22], [.05, -.1]].map(([dx, dz], k) => { const m = prop(PZ.icon3d('Item_Dung_Chicken', .34)); m.position.set(COOP.position.x + dx, .5, COOP.position.z + dz + .1); m.rotation.y = k * 1.3; return m; });
// ÁREA DE ANIMAIS = zona AZUL translúcida sobre os ladrilhos do cercado C (como no jogo), se preenche ladrilho a ladrilho
const ZON = []; for (let j = 2; j <= 7; j++) for (let i = 2; i <= 8; i++) { const m = prop(new THREE.Mesh(new THREE.PlaneGeometry(.94, .94).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#1f5fff', transparent: true, opacity: .0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })));
  const p = W(i, j); m.position.set(p.x, .06, p.z); m.renderOrder = 3; ZON.push(m); }
function contorno(k) { ZON.forEach((m, n) => { const kk = clamp(k * (ZON.length + 6) - n * 1, 0, 6) / 6; m.visible = kk > .001; m.material.opacity = .5 * kk; }); }
// cerca que balança quando o bicho bate (igual ao EP16)
const FENCE = []; C.G.children.forEach(m => { if (/^fencing_01_1[67]$/.test(m.userData.tile || '') && m.position.z < 0) FENCE.push(m); });
function pingpong(t, L, v, pause) { const run = L / v, per = 2 * (run + pause); let u = ((t % per) + per) % per, leg = 0; if (u >= run + pause) { leg = 1; u -= run + pause; }
  const hitN = Math.floor(t / (run + pause));
  if (u < run) { const d = (u / run) * L; return { d: leg ? L - d : d, dir: leg ? -1 : 1, moving: true, k: 0, hitN, prog: hitN * L + d }; }
  return { d: leg ? 0 : L, dir: leg ? -1 : 1, moving: false, k: (u - run) / pause, hitN, prog: 0 }; }
const SHAKE = [];
// o.stress 0..1: vacas e ovelhas correm de uma cerca à outra e batem; galinhas correm em volta. o.skip: animal controlado pela cena
// vagar: a cada ciclo o bicho anda até um ponto perto de casa (passo = velocidade do clipe, sem patinar), depois come/olha e vira
const wander = (a, i, t) => { const g = a.g, hen = a.sp === 'hen' || a.sp === 'rooster', Tc = hen ? 5.5 + (i % 3) * .8 : a.sp === 'cow' ? 11 : 9, R = hen ? .75 : a.sp === 'cow' ? 1.0 : .9, tt = t + a.off * .37, n = Math.floor(tt / Tc), lt = tt - n * Tc;
  const pt = m => { const h = Math.sin(m * 12.9898 + i * 78.233) * 43758.5453, u = h - Math.floor(h), h2 = Math.sin(m * 39.346 + i * 11.135) * 24634.634, w = h2 - Math.floor(h2); return a.pen === 'C' ? [clamp(a.home.x + (u - .5) * 2 * R * 1.3, C.x(2.6), C.x(8.2)), clamp(a.home.z + (w - .5) * 2 * R, C.z(2.5), C.z(7.4))] : [a.home.x + (u - .5) * 2 * R, a.home.z + (w - .5) * 2 * R * .8]; };
  const fixa = ([x, z]) => (a.pen === 'C' && x > C.x(5.2) && z < C.z(4.7)) ? [x, C.z(4.8)] : [x, z];   // longe do galinheiro
  const A = fixa(pt(n)), B = fixa(pt(n + 1)), d = Math.hypot(B[0] - A[0], B[1] - A[1]), v = vel(a, 'walk'), tw = d / v;
  if (lt < tw) { const k = lt / tw; g.position.set(lerp(A[0], B[0], k), 0, lerp(A[1], B[1], k)); g.rotation.y = Math.atan2(B[0] - A[0], B[1] - A[1]); play(a, 'walk', lt * 30); }
  else { g.position.set(B[0], 0, B[1]); g.rotation.y = Math.atan2(B[0] - A[0], B[1] - A[1]) + Math.sin(lt * .5 + i) * .35; play(a, (lt - tw) < (Tc - tw) * .6 && ((n + i) % 3) ? 'eat' : 'idle', lt * 30 + a.off); } };
function animals(f, o = {}) { const st = o.stress || 0, t = T(f); SHAKE.length = 0;
  ALL.forEach((a, i) => { const g = a.g; if (a === o.skip) return; g.visible = true; g.rotation.set(0, a.ry, 0); g.position.copy(a.home);
    let w0 = null; if (st > .02 && a.act !== 'walk') { wander(a, i, t); w0 = g.position.clone(); g.position.copy(a.home); g.rotation.set(0, a.ry, 0); }
    if (st > .02 && (a.pen === 'A' || a.pen === 'B')) {   // corrida em volta do cercado (elipse, sem virar parado): sentido e fase por bicho, nunca atravessa a cerca
      const [xa, xb] = PEN[a.pen], cx = (xa + xb) / 2, cz = C.z(-4.5), rx = (xb - xa) / 2 - 1.5, rz = 1.5, dir = 1, sp = vel(a, 'run') * (.55 + .45 * st) * .62, w = sp / ((rx + rz) / 2), ph = (i % 2) * Math.PI;
      const P = tt => [cx + Math.cos(dir * w * tt + ph) * rx, cz + Math.sin(dir * w * tt + ph) * rz]; const [x, z] = P(t), [x2, z2] = P(t + .05);
      g.position.set(x, 0, z); g.rotation.y = Math.atan2(x2 - x, z2 - z); play(a, 'run', t * 30 * (Math.hypot(x2 - x, z2 - z) / .05) / vel(a, 'run') * 1.0); if (st > .3) SHAKE.push({ x: x + (x2 - x) * 8, z: z + (z2 - z) * 8, k: .8, st }); }
    else if (st > .02 && a.pen === 'C') {
      const [xa, xb, za, zb] = PEN.C, cx = C.x(6.3), cz = C.z(5.2), w1 = .9 + (i % 3) * .17, w2 = 1.3 + (i % 2) * .21, ph = i * 1.7;
      const P = tt => [cx + Math.sin(w1 * tt + ph) * 1.6, cz + Math.sin(w2 * tt + ph * .6) * 1.15]; const [x, z] = P(t), [x2, z2] = P(t + .05);
      g.position.set(clamp(x, xa + .3, xb - .3), 0, clamp(z, za + .3, zb - .3)); g.rotation.y = Math.atan2(x2 - x, z2 - z);
      const spd = Math.hypot(x2 - x, z2 - z) / .05; play(a, 'run', t * 30 * spd / (NAT[a.sp + '_run'] * a.s)); }
    else if (a.act === 'walk') { const r = .38, w = vel(a, 'walk') / r * (i % 2 ? 1 : -1), ang = t * w + a.off; g.position.set(a.home.x + Math.sin(ang) * r, 0, a.home.z + Math.cos(ang) * r);
      g.rotation.y = ang + Math.sign(w) * Math.PI / 2; play(a, 'walk', t * 30); }
    else if (a.act !== 'walk') wander(a, i, t);
    else play(a, a.act === 'eat' || (a.pen !== 'C' && i % 2) ? 'eat' : 'idle', f + a.off);
    if (w0) { const kb = 1 - sm(clamp(st / .35)); if (kb > 0) g.position.lerp(w0, kb); } });
  FENCE.forEach(m => { m.position.y = 0; m.rotation.z = 0; let s = 0; SHAKE.forEach(h => { const d = Math.hypot(m.position.x - h.x, m.position.z - h.z); if (d < 1.4) s = Math.max(s, h.k * h.st * (1 - d / 1.4)); });
    if (s > 0) m.rotation.z = Math.sin(T(f) * 40) * .07 * s; }); }
const andar = (lf, A, B, alvo) => { const v = VEL.s_walk * .82, L = Math.hypot(B.x - A.x, B.z - A.z), d = Math.min(L, v * lf / 30), k = d / L, x = lerp(A.x, B.x, k), z = lerp(A.z, B.z, k);
  clip(d < L ? 's_walk' : 's_idle', d < L ? lf * .82 : lf, { x, z, ry: d < L ? face(A.x, A.z, B.x, B.z) : face(B.x, B.z, alvo.x, alvo.z) }); };
const handR = () => { S.g.updateMatrixWorld(true); return S.pz.bones.Bip01_R_Hand.getWorldPosition(new THREE.Vector3()); };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const BUCKET_E = prop(PZ.icon3d('Item_Bucket_Empty', .42)), BUCKET_M = prop(PZ.icon3d('Item_Bucket_Milk', .42)), SHEARS = prop(PZ.icon3d('Item_SheepShears', .34));
const side = (a, d, fz = 0) => ({ x: a.home.x + Math.sin(a.ry + Math.PI / 2) * d + Math.sin(a.ry) * fz, z: a.home.z + Math.cos(a.ry + Math.PI / 2) * d + Math.cos(a.ry) * fz });
const TRILHA = W(-.5, 1.2);
// todo quadro parte do mesmo estado: tudo que é de cena some aqui e a cena liga o que precisa
const base = (kind = 'day') => { light(kind); tileLuz(kind === 'dawn' ? '#ffe6cc' : '#ffffff'); clima('', 0); C.show();
  COOP.visible = true; SUJO.forEach(m => { m.visible = false; }); contorno(0); BUCKET_E.visible = BUCKET_M.visible = SHEARS.visible = false; SHORN.g.visible = false; ROOST.g.visible = false; SHEEP.g.visible = true; };
const dust = (x, z, lf, n = 3) => { for (let i = 0; i < n; i++) puff(x + (i - 1) * .3, .15, z, (lf * 1.2 + i * 9) % 30, { n: 1, seed: i + 2, life: 30, size: .14, rise: .35, color: '#8a7a66', op: .55 }); };
const zFar = (f, ids = [1, 4, 7]) => [[-13.5, -6], [-13.5, -3.6], [-13.8, -1.6]].forEach(([i, j], n) => zWalk(Z[ids[n]], n, f, C.x(i), C.z(j) + Math.sin(T(f) * .4 + n) * .4, Math.PI / 2 + .3, .5));

run([
  // 0 — gancho: galinheiro sujo; as galinhas ficam paradas e abatidas; zumbis variados longe da cerca
  (lf, f, len, c) => { base('dawn'); SUJO.forEach(m => { m.visible = true; }); animals(f); zFar(f); pose(S, { vis: false });
    camOn(c, C.x(6.0), C.z(4.7), lerp(15, 10.5, easeOut(clamp(lf / len))), .56); },
  // 1 — limpa: ele agachado dentro do cercado; a sujeira some aos poucos (ícones e chips no cfg)
  (lf, f, len, c) => { base(); const k = clamp(lf / len), p = W(3.3, 6.5); SUJO.forEach((m, i) => { m.visible = k < .62; }); animals(f);
    clip('s_lootlow', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, C.x(6), C.z(5)) }); if (k < .62) dust(p.x + .6, p.z - .4, lf); camOn(c, C.x(5), C.z(5.2), 9.5, .76); },
  // 2 — área de animais: o contorno amarelo se desenha em volta do cercado (comida, água e abrigo entram no cfg)
  (lf, f, len, c) => { base(); animals(f); contorno(sm(lf / (len * .55))); andar(lf, W(12.6, 2.6), W(10, 1.4), W(6, 5));
    camOn(c, C.x(5.6), C.z(4.6), 12.5, .72); },
  // 3 — dois cochos separados: ração num, água no outro (ícones no cfg)
  (lf, f, len, c) => { base(); animals(f); contorno(1); andar(lf, W(-.4, 4.4), W(2.6, 4.2), W(4, 4.2));
    camOn(c, C.x(4.6), C.z(4.3), lerp(9.5, 7.6, easeOut(clamp(lf / len))), .76); },
  // 4 — chuva enche o cocho de fora; botão direito = chip no cfg
  (lf, f, len, c) => { base('dawn'); animals(f); contorno(1); clima('chuva', .9); rain(C.x(4.5), C.z(4.3), f, 1); andar(lf, W(-.4, 4.9), W(2.6, 4.4), W(4, 5));
    camOn(c, C.x(4.6), C.z(4.3), 8, .76); },
  // 5 — galinheiro: um ovo por dia, até vinte aves (contador no cfg)
  (lf, f, len, c) => { base(); animals(f); contorno(0); andar(lf, W(12, 6.4), W(9.8, 5.2), W(6, 5));
    camOn(c, C.x(6.4), C.z(4.4), lerp(10.5, 8.5, easeOut(clamp(lf / len))), .74); },
  // 6 — o galo entra no cercado e para junto das galinhas; ovo fecundado e pintinho = ícones no cfg (sem modelo 3D de pintinho)
  (lf, f, len, c) => { base(); animals(f); contorno(0); const a = ROOST, from = W(7.2, 6.6), to = W(6.4, 5.0), L = Math.hypot(to.x - from.x, to.z - from.z), d = Math.min(L, vel(a, 'walk') * lf / 30);
    a.g.visible = true; a.g.position.set(lerp(from.x, to.x, d / L), 0, lerp(from.z, to.z, d / L)); a.g.rotation.set(0, Math.atan2(to.x - from.x, to.z - from.z), 0);
    if (d < L) play(a, 'walk', d / vel(a, 'walk') * 30); else { a.g.rotation.y = 2.6; play(a, 'idle', lf); }
    pose(S, { vis: false }); camOn(c, C.x(7), C.z(4.8), 8, .62); },
  // 7 — vaca: ordenha com balde (animação original s_milk, colada na barriga); o balde enche na metade da cena
  (lf, f, len, c) => { base(); animals(f, { skip: COW }); const k = clamp(lf / len), p = side(COW, .78, -.18); COW.g.visible = true; COW.g.position.copy(COW.home); COW.g.rotation.set(0, COW.ry, 0); PZ.animalClip(COW.g, 'cow_idle', lf + 40);
    clip('s_milk', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, COW.home.x + Math.sin(COW.ry) * -.18, COW.home.z + Math.cos(COW.ry) * -.18) });
    const b = side(COW, .36, -.2), cheio = k > .5; (cheio ? BUCKET_M : BUCKET_E).visible = true; (cheio ? BUCKET_M : BUCKET_E).position.set(b.x, .2, b.z); camOn(c, COW.home.x, COW.home.z, 6.2, .74); },
  // 8 — ninguém ordenha: a vaca fica parada, o balde esvazia (calendário passando no cfg)
  (lf, f, len, c) => { base(); animals(f, { skip: COW }); const k = clamp(lf / len); COW.g.visible = true; COW.g.position.copy(COW.home); COW.g.rotation.set(0, COW.ry, 0); PZ.animalClip(COW.g, 'cow_idle', lf);
    andar(lf, side(COW, 1.0, .3), W(-2.6, 1.8), W(-2.6, 3));   // ele sai andando COM o balde na mão (cheio, depois vazio quando o leite seca)
    const bk = BUCKET_M; bk.visible = true; bk.position.copy(handR()).add(new THREE.Vector3(0, -.2, 0)); camOn(c, lerp(COW.home.x, W(-2.6, 1.8).x, .4 * easeOut(k)), lerp(COW.home.z, W(-2.6, 1.8).z, .4 * easeOut(k)), 7.4, .74); },
  // 9 — ovelha: tosquia com a tesoura (a lã sai e a ovelha fica tosquiada); meses no cfg
  (lf, f, len, c) => { base(); animals(f, { skip: SHEEP }); const k = clamp(lf / len), shorn = k > .55; const p = side(SHEEP, .66, .05);
    clip('s_shear', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, SHEEP.home.x, SHEEP.home.z) });
    SHEEP.g.visible = !shorn; SHORN.g.visible = shorn; const sg = shorn ? SHORN : SHEEP; sg.g.position.copy(SHEEP.home); sg.g.rotation.set(0, SHEEP.ry, 0); PZ.animalClip(sg.g, 'sheep_idle', lf);
    SHEARS.visible = true; SHEARS.position.copy(handR()).add(new THREE.Vector3(0, .04, 0));
    for (let i = 0; i < 4; i++) puff(SHEEP.home.x + (i - 1.5) * .12, .55, SHEEP.home.z, (lf * 1.3 + i * 11) % 36, { n: 1, seed: i + 3, life: 36, size: .13, rise: -.35, color: '#efe6d2', op: .9 });
    camOn(c, SHEEP.home.x, SHEEP.home.z, 5.8, .74); },
  // 10 — estresse: zumbis na cerca, ele grita (s_shout), os bichos correm e batem na cerca; entardecer quente
  (lf, f, len, c) => { base('dawn'); animals(f, { stress: sm((lf - len * .36) / (len * .2)) * .7 + (lf > len * .6 ? .3 : 0) }); zFar(f);
    const shout = lf > len * .6 && lf < len * .78, p = W(-1.4, 1.4); if (lf > len * .56) clip(shout ? 's_shout' : 's_idle', shout ? lf - len * .6 : lf, { x: p.x, z: p.z, ry: face(p.x, p.z, COW.home.x, COW.home.z), loop: !shout }); else pose(S, { vis: false });
    waves(COW.home.x, COW.home.z, (lf - len * .2) % 40, { color: '#efe5cf', maxR: 4 }); camOn(c, C.x(-6.5), C.z(-2.6), 14, .62); },
  // 11 — fechamento e pergunta: a fazenda limpa ao amanhecer; 3 ícones no cfg, um por palavra
  (lf, f, len, c) => { base('dawn'); animals(f); contorno(0); clip('s_idle', lf, { x: TRILHA.x, z: TRILHA.z, ry: Math.PI * 1.05 }); camOn(c, C.x(-.5), C.z(-2.6), lerp(16, 14.5, easeOut(clamp(lf / len))), .56); },
]);
