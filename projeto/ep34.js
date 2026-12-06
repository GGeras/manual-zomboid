// EP 34 — Sementes (B42.22) — v2 (05/12, pedido do Jose): o personagem age junto com cada elemento, no instante da palavra.
// Cozinha de casaDentro() → horta() (EP28). Sprites e ícones do jogo. Estágios do repolho: _22 = pronto, _21 = florescendo, _23 = podre.
import { THREE, PZ, pose, S, light, puff, U } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, horta, luzInterior, camOn, clima, clarao, tileLuz, VEL } from './cenarios.js';
import { aberturaZumbi, iconeChao, PARA_CAM } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;
const suave = x => { x = clamp(x); return x * x * (3 - 2 * x); };
// fração da cena em que a voz chega ao trecho (mesma conta dos chips do cfg)
const Q = (i, frag) => Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length;

const CASA = casaDentro(-60, 80, { completa: true, pia: 'fixtures_sinks_01_9', rackTV: true, estanteCheia: true }), KC = CASA.C, K = KC.at;
const TARDE = luzInterior(KC, { janelas: [['N', 3]], abajur: [0, 1], hora: 'tarde', frestas: true });
KC.obj('trashcontainers_01_16', 8.3, 1.7, { w: .5, d: .5 });
const H = horta(260, -260), HC = H.C, A = H.at;
const LUZ = new THREE.Color(1.54, 1.54, 1.51);
const CASA_LUZ = new THREE.Color(.46, .43, .41);   // casa menos clara (Jose, 06/12)
S.g.traverse(o => { o.renderOrder = 2; });

// ---------- canteiros ----------
const REP = [[-1, 0], [-1, 1], [-2, 1], [-3, 1], [-2, 0], [-3, 0]];   // ordem da colheita
const placas = n => REP.map(([i, j]) => HC.placa('vegetation_farming_01_' + n, i, j, { fz: .66 }));
const EST = { pronto: placas(22), flor: placas(21), podre: placas(23), solo: placas(1) };
const doente = REP.map(([i, j]) => HC.placa('vegetation_farming_unhealthy_01_20', i, j, { fz: .66 }));
const morrendo = REP.map(([i, j]) => HC.placa('vegetation_farming_dying_01_20', i, j, { fz: .66 }));
EST.doente = doente; EST.morrendo = morrendo;
const repolho = est => { H.P.repolho.forEach(q => ['ok', 'unhealthy', 'dying', 'dead', 'solo'].forEach(k => { q[k].visible = false; }));
  Object.values(EST).forEach(l => l.forEach(m => { m.visible = false; }));
  REP.forEach((_, n) => { const m = EST[typeof est === 'function' ? est(n) : est][n]; m.visible = true; m.scale.y = 1; }); };
// brotos de tomate que aparecem quando "monta o canteiro"
const TOM = [[-1, -2], [-2, -2], [-3, -2], [-1, -3], [-2, -3], [-3, -3]];
const BROTO = TOM.map(([i, j]) => HC.placa('vegetation_farming_01_66', i, j, { fz: .66 }));
const pop = (m, lf, t) => { m.visible = lf >= t; m.scale.y = 1 + .35 * Math.sin(clamp((lf - t) / 10) * Math.PI); };

// ---------- ícones do jogo (na mão, voando, no chão) ----------
const ICO = [];
const ico = (nome, s) => { const m = iconeChao(nome, s); ICO.push(m); return m; };
const PODRE_T = ico('Item_TomatoRotten', .34), FACA = ico('Item_KnifeParing', .34), PIM = ico('Item_BellPepper', .34), PEP = ico('Item_Cucumber', .34), ABO = ico('Item_Pumpkin', .4);
const SEMS = Array.from({ length: 8 }, () => ico('Item_Seeds_Tomato', .28));
const BAT = ico('Item_Potato', .34), BAT2 = ico('Item_Potato', .34), BATP = ico('Item_PotatoRotten', .34), REG = ico('Item_WateringCan', .46);
const COL = Array.from({ length: 4 }, () => ico('Item_Cabbage', .38)), SEMR = Array.from({ length: 2 }, () => ico('Item_Seeds_Generic', .5));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const P = (At, i, j, y) => { const p = At(i, j); return V(p.x, y, p.z); };
const por = (m, v, op = 1) => { m.visible = op > .01; m.position.copy(v).add(PARA_CAM); m.material.transparent = true; m.material.opacity = clamp(op); return m; };
const mao = (lado = 'R') => { S.g.updateMatrixWorld(true); return S.pz.bones[lado === 'R' ? 'Bip01_Prop1' : 'Bip01_Prop2'].getWorldPosition(V()); };
// voo em arco de a até b entre os quadros t e t + d; devolve o progresso
const voo = (m, a, b, lf, t, d = 14, arco = .5) => { const u = clamp((lf - t) / d); if (lf < t) return 0; const v = a.clone().lerp(b, suave(u)); v.y += arco * Math.sin(u * Math.PI); por(m, v); return u; };

// ---------- ator: lista de marcas { k: fração em que CHEGA / começa, i, j, anim, olha: [i,j] | ry } ----------
// Anda (com passo real) para chegar na hora marcada e mistura as animações: sem teleporte e sem corte seco.
const difAng = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const ator = (At, lf, len, marcas) => {
  const pt = m => At(m.i, m.j), alvo = m => { if (m.ry != null) return m.ry; const p = pt(m), q = At(...m.olha); return face(p.x, p.z, q.x, q.z); };
  let ant = marcas[0], tAnt = 0, st = { x: pt(ant).x, z: pt(ant).z, ry: alvo(ant), n: 0, desde: lf, anim: ant.anim, de: null, w: 1 };
  for (let n = 1; n < marcas.length; n++) { const m = marcas[n], a = pt(ant), b = pt(m), d = Math.hypot(b.x - a.x, b.z - a.z);
    const dur = d < .05 ? 0 : d / VEL.s_walk * 30, t1 = Math.max(m.k * len, tAnt + dur), t0 = t1 - dur;
    if (lf < t0) break;
    if (lf < t1) { const u = (lf - t0) / dur, ry = face(a.x, a.z, b.x, b.z), w = clamp((lf - t0) / 6);
      return { x: lerp(a.x, b.x, u), z: lerp(a.z, b.z, u), ry: alvo(ant) + difAng(alvo(ant), ry) * w, n: n - 1, desde: lf - t0, anim: 's_walk', de: ant.anim, w, andando: true }; }
    const w = clamp((lf - t1) / 8), ryDe = dur ? face(a.x, a.z, b.x, b.z) : alvo(ant);
    st = { x: b.x, z: b.z, ry: ryDe + difAng(ryDe, alvo(m)) * suave(w), n, desde: lf - t1, anim: m.anim, de: dur ? 's_walk' : ant.anim, w };
    ant = m; tAnt = t1; }
  return st; };
const agir = (At, lf, len, marcas) => { const s = ator(At, lf, len, marcas), f = Math.max(0, s.desde);
  const c = s.w < 1 && s.de && s.de !== s.anim ? [s.de, lf, true, null, [s.anim, f, true, suave(s.w)]] : [s.anim, f, true];
  pose(S, { x: s.x, z: s.z, ry: s.ry, clip: c }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); return s; };

const limpa = () => { ICO.forEach(m => { m.visible = false; }); BROTO.forEach(m => { m.visible = false; }); };
const casa = f => { limpa(); light('dawn'); clima('', 0); KC.show(); TARDE.set(f); KC.G.traverse(o => { if (o.userData && o.userData.op && o.material && !o.isPoints) o.material.opacity *= .5; }); tileLuz(CASA_LUZ); clarao(0); };
const fora = () => { limpa(); tileLuz(LUZ); light('day'); clima('sol', 1); HC.show(); H.mato(false).planta('*', 'ok'); repolho('pronto'); };
const cam = (c, At, i, j, h, sy = .59) => { const p = At(i, j); camOn(c, p.x, p.z, h, sy); };
const zoom = (lf, len, a, b) => lerp(a, b, easeOut(clamp(lf / len)));
// planos dentro do take (corte seco no instante da palavra, com um leve empurrão): [fração de início, i, j, altura inicial, altura final, sy]
const planos = (c, At, lf, len, l) => { let n = 0; while (n + 1 < l.length && lf >= l[n + 1][0] * len) n++;
  const [k, i, j, h0, h1, sy = .59] = l[n], t0 = k * len, t1 = n + 1 < l.length ? l[n + 1][0] * len : len; cam(c, At, i, j, lerp(h0, h1, easeOut(clamp((lf - t0) / Math.max(1, t1 - t0)))), sy); };
// igual a planos, mas a câmera acompanha o personagem (ícones e rótulos centralizados ficam alinhados com ele)
const segue = (c, s, lf, len, l) => { let n = 0; while (n + 1 < l.length && lf >= l[n + 1][0] * len) n++;
  const [k, h0, h1, sy = .59] = l[n], t0 = k * len, t1 = n + 1 < l.length ? l[n + 1][0] * len : len; camOn(c, s.x, s.z, lerp(h0, h1, easeOut(clamp((lf - t0) / Math.max(1, t1 - t0)))), sy); };
const CAMERA = .8;   // ry de frente para a câmera

window.EP.abertura = aberturaZumbi;
run([
  // 0 — leva o tomate podre ao lixo, hesita, vira com ele na mão: salta a semente
  (lf, f, len, c) => { casa(f); const kV = Q(0, 'ele ainda'), kS = Q(0, 'semente');
    const s0 = agir(K, lf, len, [{ k: 0, i: 4.8, j: 1.75, anim: 's_idle', olha: [8.3, 1.7] }, { k: .42, i: 7.1, j: 1.75, anim: 's_idle', olha: [8.3, 1.7] },
      { k: kV, i: 7.1, j: 1.75, anim: 's_idle', ry: CAMERA }, { k: kS + .06, i: 7.1, j: 1.75, anim: 's_thumbsup', ry: CAMERA }]);
    const h = mao(); const estica = suave((lf - len * .42) / 10) * (1 - suave((lf - len * (kV - .04)) / 10));
    por(PODRE_T, h.clone().lerp(P(K, 8.2, 1.7, 1.15), estica * .75).add(V(0, .12, 0)));
    if (lf > len * kV) voo(SEMS[0], h.clone().add(V(0, .15, 0)), V(s0.x, 2.25, s0.z), lf, len * kV + 4, 18, .15);
    segue(c, s0, lf, len, [[0, 8.2, 7.4, .64], [kV, 6.2, 5.8, .62]]); },
  // 1 — faca na mão → corta o tomate → semente vai para ele → passa pimentão, pepino e abóbora na bancada
  (lf, f, len, c) => { casa(f); const kF = Q(1, 'faca'), kC = Q(1, 'Coletar'), kS = Q(1, 'uma semente de'), kP = Q(1, 'Pimentão'), kE = Q(1, 'pepino'), kA = Q(1, 'abóbora');
    const frente = i => [i, 0];
    const s = agir(K, lf, len, [{ k: 0, i: 6.7, j: 1.35, anim: 's_idle', olha: frente(7) }, { k: kC, i: 6.7, j: 1.35, anim: 's_sawsmall', olha: frente(7) },
      { k: kS, i: 6.7, j: 1.35, anim: 's_idle', olha: frente(7) }, { k: kP, i: 6.1, j: 1.35, anim: 's_idle', olha: frente(6.1) },
      { k: kE, i: 6.8, j: 1.35, anim: 's_idle', olha: frente(7) }, { k: kA, i: 7.45, j: 1.35, anim: 's_idle', olha: frente(7.8) }]);
    const mesa = P(K, 7.1, .6, 1.22);
    if (lf < len * kP) por(PODRE_T, mesa);
    if (lf > len * kC && lf < len * kS) { por(FACA, mesa.clone().add(V(Math.sin(lf * .55) * .14, .2, 0))); }
    if (lf > len * kS) voo(SEMS[0], mesa, V(s.x, 1.2, s.z), lf, len * kS, 22, .7);
    if (lf > len * kS + 22) SEMS[0].visible = false;
    [[PIM, 6.1, kP, 1], [PEP, 7, kE, 2], [ABO, 7.8, kA, 3]].forEach(([m, i, k, n]) => { if (lf < len * k - 8) return; const lugar = P(K, i, .6, 1.22);
      por(m, lugar, suave((lf - len * k + 8) / 8)); voo(SEMS[n], lugar, lugar.clone().add(V(0, .75, 0)), lf, len * k + 5, 12, 0); });
    segue(c, s, lf, len, [[0, 8, 7.4, .66], [kC, 5.8, 5.4, .655], [kP - .03, 7.8, 7.2, .63]]); },
  // 2 — anda pelo corredor e planta quadrado por quadrado; no "montou" o canteiro brota
  (lf, f, len, c) => { fora(); H.P.tomate.forEach(v => { v.ok.visible = false; v.solo.visible = true; });
    const ks = [.1, .3, .5], kJ = Q(2, 'Juntou'), kM = Q(2, 'montou');
    const marcas = [{ k: 0, i: -.4, j: -1, anim: 's_idle', olha: [-1, -2] }];
    ks.forEach((k, n) => marcas.push({ k, i: -1 - n, j: -1.05, anim: 's_lootlow', olha: [-1 - n, -2] }));
    marcas.push({ k: kM + .02, i: -2, j: -.8, anim: 's_idle', olha: [-2, -2.5] }, { k: .9, i: -2, j: -.8, anim: 's_thumbsup', ry: CAMERA });
    agir(A, lf, len, marcas);
    TOM.forEach(([i, j], n) => { const chao = P(A, i, j, .22);
      if (n < 3) { const t = len * ks[n] + 9; if (lf >= t - 9 && lf < t) por(SEMS[n], mao().add(V(0, .1, 0))); if (lf >= t) voo(SEMS[n], P(A, i, -1.45, .8), chao, lf, t, 9, .25); }
      else { const t = len * kJ + (n - 3) * 7; voo(SEMS[n], P(A, -2, -1, 1.2), chao, lf, t, 14, .8); }
      const tb = len * kM + n * 4; if (lf >= tb) { pop(BROTO[n], lf, tb); H.P.tomate[n].solo.visible = false; SEMS[n].visible = false; } });
    planos(c, A, lf, len, [[0, -1.2, -1.4, 8.6, 7.8], [kJ, -1.5, -1.6, 9.4, 8.8]]); },
  // 3 — mostra a batata, agacha e planta; confere inteira e crua; a podre ele joga fora
  (lf, f, len, c) => { fora(); H.P.batata.slice(0, 2).forEach(v => { ['ok', 'unhealthy', 'dying', 'dead'].forEach(k => { v[k].visible = false; }); v.solo.visible = true; });
    const kB = Q(3, 'batata'), kPl = Q(3, 'planta'), kPr = Q(3, 'própria'), kI = Q(3, 'inteira'), kC = Q(3, 'crua'), kX = Q(3, 'sem estar');
    agir(A, lf, len, [{ k: 0, i: 1.5, j: -.9, anim: 's_idle', ry: CAMERA }, { k: kPl, i: 1.5, j: -.9, anim: 's_lootlow', olha: [2.4, -2] },
      { k: kI - .03, i: 1.5, j: -.9, anim: 's_idle', ry: CAMERA }, { k: kX + .1, i: 1.5, j: -.9, anim: 's_lookleft', ry: CAMERA }]);
    const sulco = P(A, 2.2, -1.8, .22);
    if (lf > len * kB && lf < len * kPr) por(BAT, mao().add(V(0, .14, 0)));
    if (lf >= len * kPr) voo(BAT, P(A, 1.8, -1.35, .8), sulco, lf, len * kPr, 12, .25);
    if (lf > len * kI && lf < len * kX) por(BAT2, mao().add(V(0, .16 + (lf > len * kC ? .05 * Math.sin((lf - len * kC) * .4) : 0), 0)));
    const tX = len * kX, tJ = tX + 20; if (lf >= tX && lf < tJ) por(BATP, mao().add(V(0, .16, 0)));
    if (lf >= tJ) { const u = voo(BATP, P(A, 1.5, -.9, 1.3), P(A, 3.4, .2, .2), lf, tJ, 18, .9); if (u >= 1) por(BATP, P(A, 3.4, .2, .2), 1 - (lf - tJ - 18) / 12); }
    planos(c, A, lf, len, [[0, 1.7, -1.1, 8.2, 7.6], [kPl, 1.9, -1.4, 6.2, 5.8], [kI - .03, 1.7, -1, 7.8, 7.5, .668]]); },
  // 4 — chega no repolho, espera (enxuga o suor), as flores abrem uma a uma e ele agacha para ver
  (lf, f, len, c) => { fora(); const kR = Q(4, 'repolho'), kE = Q(4, 'passar'), kF = Q(4, 'Florescendo');
    agir(A, lf, len, [{ k: 0, i: .1, j: 2.2, anim: 's_idle', olha: [-1.5, .5] }, { k: kR + .08, i: .05, j: .8, anim: 's_idle', olha: [-2, .6] },
      { k: kE, i: .05, j: .8, anim: 's_wipe', ry: CAMERA }, { k: kF - .02, i: .05, j: .8, anim: 's_lootlow', olha: [-1.3, .6] }]);
    repolho(n => lf < len * kF + n * 4 ? 'pronto' : 'flor'); REP.forEach((_, n) => { const t = len * kF + n * 4; if (lf >= t) pop(EST.flor[n], lf, t); });
    const p = suave((lf - len * (kF - .06)) / 22); cam(c, A, lerp(-.8, -.6, p), lerp(1, .7, p), lerp(8.4, 5.8, p)); },
  // 5 — colhe 4 repolhos, um por parada (cada um voa para ele); depois chegam as 2 sementes
  (lf, f, len, c) => { fora(); const ks = [.1, .27, .5, .66], onde = [[0, 0], [0, 1], [-2, 1.95], [-3, 1.95]], kM = Q(5, 'do número');
    const marcas = [{ k: 0, i: .1, j: -.1, anim: 's_idle', olha: [-1, 0] }];
    onde.forEach(([i, j], n) => marcas.push({ k: ks[n] - .06, i, j, anim: 's_lootlow', olha: REP[n] }));
    marcas.push({ k: .82, i: -3, j: 1.95, anim: 's_idle', ry: CAMERA });
    const s = agir(A, lf, len, marcas); const sai = n => n < 4 && lf >= len * ks[n];
    repolho(n => sai(n) ? 'solo' : 'flor');
    for (let n = 0; n < 4; n++) if (sai(n)) { const u = voo(COL[n], P(A, REP[n][0], REP[n][1], .35), V(s.x, 1.15, s.z), lf, len * ks[n], 15, .7); if (u >= 1) COL[n].visible = false; }
    SEMR.forEach((m, n) => { const t = len * kM + n * 9; if (lf >= t) { const u = voo(m, P(A, -2 - n, 1, .4), V(s.x - .25 + n * .5, 2.15, s.z), lf, t, 18, .6); if (u >= 1) por(m, V(s.x - .25 + n * .5, 2.15 + .04 * Math.sin(lf * .2 + n), s.z)); } });
    const sx = clamp(s.x - A(0, 0).x + .4, -2.2, -.8); planos(c, A, lf, len, [[0, sx, 1, 8, 7.6], [.44, sx, 1.1, 9, 8.6], [kM, sx, 1.3, 7.8, 7.2]]); },
  // 6 — rega; falta água → murcha; doença → piora; ele lamenta; espera demais → apodrece
  (lf, f, len, c) => { fora(); const kF = Q(6, 'Faltou'), kD = Q(6, 'doença'), kN = Q(6, 'ela não'), kE = Q(6, 'E se'), kA = Q(6, 'apodrece');
    agir(A, lf, len, [{ k: 0, i: 0, j: 1, anim: 's_fillpot', olha: [-1, 1] }, { k: kF, i: 0, j: 1, anim: 's_idle', olha: [-1, 1] },
      { k: kN, i: 0, j: 1, anim: 's_painhead1', ry: CAMERA }, { k: kE, i: 0, j: 1, anim: 's_yawn', ry: CAMERA }, { k: kA + .02, i: 0, j: 1, anim: 's_painhead1', olha: [-1, 1] }]);
    if (lf < len * kF) { const h = mao().add(V(-.1, .08, 0)); por(REG, h); for (let n = 0; n < 4; n++) puff(h.x - .45, .55, h.z, (lf + n * 6) % 24, { n: 3, seed: n, life: 24, size: .05, rise: -.35, color: '#6fc0ff', op: .8 }); }
    repolho(n => lf >= len * kA + n * 5 ? 'podre' : lf >= len * kE ? 'flor' : lf >= len * kD + n * 3 ? 'morrendo' : lf >= len * kF + n * 3 ? 'doente' : 'flor');
    REP.forEach((_, n) => { const t = len * kE + n * 3; if (lf >= t && lf < len * kA) pop(EST.flor[n], lf, t); });
    // "E se esperar demais": outro caso (a planta que floresceu e foi largada), por isso volta florida antes de apodrecer
    planos(c, A, lf, len, [[0, -.7, 1, 7.6, 7.2], [kF, -1.2, .9, 6.6, 6.2, .565], [kN, -.3, 1, 6.6, 6.2, .6], [kE, -.9, 1, 8.8, 8.3, .55], [kA, -1.1, .9, 6.8, 6]]); },
  // 7 — pergunta: vira para o tomate, depois para a batata (o canteiro citado dá um salto), e olha para a câmera
  (lf, f, total, c) => { fora(); const len = Math.min(total, (EP.END - EP.T[7]) * 30), kT = Q(7, 'tomate'), kB = Q(7, 'batata');
    agir(A, lf, len, [{ k: 0, i: 0, j: -1, anim: 's_idle', ry: CAMERA }, { k: kT - .06, i: 0, j: -1, anim: 's_idle', olha: [-2, -2] },
      { k: kB - .02, i: 0, j: -1, anim: 's_idle', olha: [2, -2] }, { k: 1.12, i: 0, j: -1, anim: 's_thumbsup', ry: CAMERA }]);
    [['tomate', kT], ['batata', kB]].forEach(([nome, k]) => H.P[nome].forEach((v, n) => { const t = len * k + n * 2; v.ok.scale.y = 1 + (lf >= t ? .3 * Math.sin(clamp((lf - t) / 12) * Math.PI) : 0); }));
    planos(c, A, lf, total, [[0, 0, -1.4, 8.8, 8.4], [(kT - .06) * len / total, 0, -1.6, 10.2, 9.4]]); }
]);
