// elenco.js — vida para MUITAS entidades ao mesmo tempo (22/12): zumbi e figurante com sequência própria, mistura entre clipes e pé que não escorrega.
// Tudo é função do quadro (nenhum estado entre quadros): a linha do tempo de cada um é montada uma vez, guardada, e lida em qualquer ordem (__seek).
//   await preparaElenco('z_doorshoulder', ...);                              // uma vez no carregamento (os clipes de VIDA já vão juntos)
//   atua(Z[0], lf, [{ vai: { x: 2, z: 1 } }, { faz: 'z_doorclaw', dur: 90 }, { faz: 'z_idleeating_onknees', dur: 120 }, { vai: { x: 0, z: 3 } }], { em: { x: 0, z: 0, ry: 0 } });
//   vida(lf, f, { zumbis: Z.slice(0, 8), area: { x0: -6, x1: 6, z0: -5, z1: 5 }, corpos: [{ x: 1, z: 2, ry: 0 }], portas: [{ x: 5, z: 0, ry: Math.PI / 2 }],
//                 barulhos: [{ t: 300, x: 0, z: 0, raio: 14 }], longe: [{ x: 0, z: 0 }], semente: 7 });
// Passos do roteiro:
//   { vai: {x,z,ry?} | [{x,z}, ...], clip?, vel? }   anda até o ponto (vários pontos = sem parar); ry = rumo em que chega; clip padrão: o andar da entidade
//   { faz: clipe, dur?, vel?, q0? }                  toca o clipe no lugar; em laço: dur em quadros (sem dur, no meio = 60, no fim = para sempre); sem laço: inteiro, uma vez
//   { vira: {x,z} | rad }                            vira parado com o clipe de virar do jogo (o zumbi que ouve um barulho)
// Postura que não bate (deitado → em pé, em pé → ajoelhado...): o clipe de passagem do jogo entra sozinho.
// Zumbi só faz o que o jogo tem (AnimSets/zombie e projectzomboid.jar B42.22):
//   vagar     ZombieIdleState: de tempos em tempos anda até um ponto a no máximo 4 ladrilhos (a espera, de 8 s ou mais no jogo, aqui é menor)
//   comer     ZombieEatBodyState: ajoelhado ou agachado, meio a meio; bater: ThumpState: DoorClaw, Door ou DoorBang (z_fenceclaw não está em AnimSet nenhum)
//   ouvir     IsoZombie.RespondToSound → turnalerted (Zombie_Turn*_Alerted) e vai até o som; audição Normal ×1 ou Ruim ×0,45 (zum-ouvir-audicao)
//   andar     walktoward: o tipo de andar é de cada zumbi (não troca no meio): z_walk 0,92, z_walk2 1,04, z_walk3 0,8, z_walk4 0,6, z_walk5 0,8
import { THREE, PZ, S, pose } from './engine.js';
import { ESC, quem, zumbiVivo, perna, FLUIDO } from './tomada.js';

const ler = u => fetch(u, { cache: 'no-store' }).then(r => r.json());
const [FL, TR] = await Promise.all([ler('./assets/pz/fluidez.json'), ler('./assets/pz/transicoes.json')]);
const ANDA = ['z_walk', 'z_walk2', 'z_walk3', 'z_walk4', 'z_walk5'], BATE = ['z_doorclaw', 'z_door', 'z_doorbang'];
const COME = ['z_idleeating_onknees', 'z_idleeating'];
const VIRA = { z: ['00', 'l45', 'r45', 'l90', 'r90', 'l135', 'r135', 'l180', 'r180'].map(x => `z_turn${x}_alerted`), s: ['s_turn45l', 's_turn45r', 's_turn90l', 's_turn90r', 's_turn180l', 's_turn180r'] };
// passagens entre posturas (costas e bruços = deitado, medido no clipe). O caminho mais curto entre duas posturas é achado sozinho
const PASSA = {
  z: { 'pe>joelhos': 'z_idleto_onknees', 'joelhos>pe': 'z_onknees_toidle', 'pe>agachado': 'z_idletoeating', 'agachado>pe': 'z_eatingtoidle', 'costas>pe': 'z_getup', 'brucos>pe': 'z_getupfront',
    'sentado>pe': 'z_idleagainstwall_getup', 'pe>rasteja': 'z_crawlunder_in', 'rasteja>pe': 'z_crawlunder_out' },
  s: { 'costas>pe': 's_getup_back', 'brucos>pe': 's_getup_front', 'pe>sentado': 's_sitground_in', 'sentado>pe': 's_sitground_out', 'pe>cadeira': 's_satchairin', 'cadeira>pe': 's_satchairout' } };
export const CLIPES_VIDA = [...new Set(['z_idle', ...ANDA, ...BATE, ...COME, ...VIRA.z, ...Object.values(PASSA.z), 'z_floorback', 'z_idle_flooronfront'])];
export async function preparaElenco(...clipes) { const l = clipes.flat(); await PZ.addClips(...CLIPES_VIDA, ...l, ...(l.some(c => /^s_/.test(c)) ? ['s_idle', 's_walk', ...VIRA.s, ...Object.values(PASSA.s)] : [])); }

const avisos = new Set(), kit = (...m) => { const s = 'KIT: elenco: ' + m.join(' '); if (!avisos.has(s)) { avisos.add(s); console.error(s); } };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ang = a => Math.atan2(Math.sin(a), Math.cos(a)), dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const gira = (x, z, ry) => [x * Math.cos(ry) + z * Math.sin(ry), -x * Math.sin(ry) + z * Math.cos(ry)];
const sorteio = s => { let r = (Math.abs(Math.round(s)) * 7919 + 104729) % 2147483647 || 1; for (let i = 0; i < 3; i++) r = (r * 16807) % 2147483647; return () => (r = (r * 16807) % 2147483647) / 2147483647; };
const laco = c => TR.laco[c] ?? /idle|walk|run|sprint|crawl/.test(c), velDe = c => TR.vel[c] ?? (/^z_/.test(c) ? .8 : /idle/.test(c) ? .6 : .8);

// ---------- medida do clipe no próprio corpo (uma vez por sexo e clipe) ----------
// P[q] = 6 pontos no chão do corpo (pelve, cabeça, mãos, pés), raiz[q] = deslocamento da raiz que o clipPose zera, D[q] = chão percorrido, X[q] = gingado
// giro = quanto o clipe de virar gira o corpo por dentro (pelo nome do jogo; o quadril torcido da pose final engana a medida)
const giroDe = c => { const m = /turn(?:([lr])(\d+)|(\d+)([lr]))/.exec(c); return m ? +(m[2] || m[3]) * ((m[1] || m[4]) === 'l' ? -1 : 1) * Math.PI / 180 : 0; };
// clipe de virar com o giro tirado de dentro (cópia <clipe>_reto): quem gira é o rumo da entidade, na mesma curva; a pose no mundo é a mesma. Sem isto a mistura
// na saída somava dois giros opostos de 180° (Dummy01 e Bip01) e o corpo invertia num quadro
const curvaGiro = k => sm((k - .15) / .7);
function reto(h, clip) { const g = giroDe(clip), nome = clip + '_reto'; if (!g || /_reto$/.test(clip)) return clip; if (PZ.MODELS.clips[nome]) return nome;
  const c = PZ.MODELS.clips[clip], d = c.b.Bip01, nr = d.r.length / 4, r = Array.from(d.r), A = h.pz.bones.Bip01.parent.quaternion, eixo = new THREE.Vector3(0, 1, 0).applyQuaternion(A.clone().invert()), q = new THREE.Quaternion(), y = new THREE.Quaternion();
  for (let i = 0; i < nr; i++) q.fromArray(d.r, i * 4).conjugate().premultiply(y.setFromAxisAngle(eixo, -g * curvaGiro(i / (nr - 1)))).conjugate().toArray(r, i * 4);
  PZ.MODELS.clips[nome] = { ...c, b: { ...c.b, Bip01: { ...d, r } } }; FL[nome] = FL[clip]; for (const k of ['mistura', 'vel', 'laco']) if (clip in TR[k]) TR[k][nome] = TR[k][clip]; return nome; }
const OSSOS = ['Bip01_Pelvis', 'Bip01_Head', 'Bip01_L_Hand', 'Bip01_R_Hand', 'Bip01_L_Toe0', 'Bip01_R_Toe0', 'Bip01_L_Thigh', 'Bip01_R_Thigh', 'Bip01_L_Foot', 'Bip01_R_Foot'];
const MED = {};
function mede(h, clip) { const k = (h.o.sex || 'M') + clip; if (MED[k]) return MED[k];
  const g = h.g, an = { c: h.clip, p: h.posClip, i: h.inclina, o: h.olhar, y: h.olharY, u: h.camadaUp, v: g.visible, x: g.position.clone(), r: g.rotation.clone(), s: g.scale.clone() };
  h.posClip = null; h.inclina = h.olhar = h.olharY = 0; h.camadaUp = null; g.visible = true; g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(ESC);
  const c = PZ.MODELS.clips[clip], n = c.n, aj = PZ.AJUSTE_CLIP[clip] || {}, v = new THREE.Vector3(), P = [], raiz = [], t = c.b.Bip01 && c.b.Bip01.t;
  for (let q = 0; q < n; q++) { h.clip = [clip, q / (aj.vel || 1), false]; PZ.sync(h); const p = OSSOS.map(o => { v.setFromMatrixPosition(h.pz.bones[o].matrixWorld); return { x: v.x, y: v.y, z: v.z }; });
    const e = h.pz.bones.Bip01.parent.matrixWorld.elements, i = t && t.length / 3 > q ? q : 0, dx = t && !aj.raiz ? t[i * 3] - t[0] : 0, dy = t && !aj.raiz ? t[i * 3 + 1] - t[1] : 0;
    raiz.push({ x: e[0] * dx + e[4] * dy, z: e[2] * dx + e[6] * dy }); P.push(p); }
  h.clip = an.c; h.posClip = an.p; h.inclina = an.i; h.olhar = an.o; h.olharY = an.y; h.camadaUp = an.u; g.visible = an.v; g.position.copy(an.x); g.rotation.copy(an.r); g.scale.copy(an.s);
  const m = { n, P, raiz, giro: giroDe(clip), ...chaoPercorrido(P, raiz, n, laco(clip)) }, F = FL[clip] || ['pe', 'pe'];
  // deitado: de costas ou de bruços pela frente do peito (lado × coluna; no esqueleto do jogo o lado L fica em −x com o corpo virado para +z)
  const lado = p => { const a = { x: p[6].x - p[7].x, y: p[6].y - p[7].y, z: p[6].z - p[7].z }, b = { x: p[1].x - p[0].x, z: p[1].z - p[0].z }; return a.z * b.x - a.x * b.z < 0 ? 'costas' : 'brucos'; };
  const post = (x, p) => /^z_crawl(?!under)/.test(clip) ? 'rasteja' : x === 'deitado' ? lado(p) : x; m.de = post(F[0], P[0]); m.ate = post(F[1], P[n - 1]);
  if (clip === 'z_crawlunder_in') m.ate = 'rasteja'; if (clip === 'z_crawlunder_out') m.de = 'rasteja';
  m.alcance = Math.max(.25, ...P.map(p => Math.max(...p.slice(1, 6).map(x => x.z))));   // até onde o corpo chega à frente (porta)
  return MED[k] = m; }
// chão percorrido quadro a quadro: o que o pé de apoio recua (dos pés perto do chão, o que vai mais para trás: o zumbi arrasta o outro para a frente); clipe com
// raiz própria usa a raiz. X = gingado: o tanto que o corpo vai para o lado sobre o pé de apoio (volta a zero a cada ciclo)
function chaoPercorrido(P, raiz, n, emLaco) { const D = [0], X = [0], tot = raiz[n - 1].z - raiz[0].z; if (!emLaco) return { D, X };
  if (Math.abs(tot) > .15) { for (let q = 1; q < n; q++) { D.push(Math.max(D[q - 1], raiz[q].z - raiz[0].z)); X.push(0); } return { D, X }; }
  const rast = P[0][1].y < .45, v = []; for (let q = 1; q < n; q++) { const a = P[q - 1], b = P[q], L = rast ? [2, 3] : [4, 5], y0 = Math.min(...L.map(i => a[i].y + b[i].y)) / 2;
    v.push(L.filter(i => (a[i].y + b[i].y) / 2 < y0 + .065).map(i => ({ z: a[i].z - b[i].z, x: a[i].x - b[i].x })).reduce((m, c) => m && m.z > c.z ? m : c, null)); }
  const bom = v.filter(c => c.z > 0), med = bom.reduce((s, c) => s + c.z, 0) / Math.max(1, bom.length); v.forEach(c => { D.push(D[D.length - 1] + (c.z > 0 ? c.z : med)); X.push(X[X.length - 1] + (c.z > 0 ? c.x : 0)); });
  const fim = X[n - 1]; return { D, X: X.map((x, q) => x - fim * q / (n - 1)) }; }
const em = (L, q) => { q = clamp(q, 0, L.length - 1); const i = Math.floor(q), k = q - i, a = L[i], b = L[Math.min(i + 1, L.length - 1)]; return typeof a === 'number' ? lerp(a, b, k) : { x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) }; };
const emD = (m, q) => { const N = m.n - 1; return Math.floor(q / N) * m.D[N] + em(m.D, ((q % N) + N) % N); };
const pontos = (m, q, loop) => m.P[Math.round(loop ? ((q % (m.n - 1)) + m.n - 1) % (m.n - 1) : clamp(q, 0, m.n - 1))];

// ---------- linha do tempo de uma entidade ----------
// trecho parado: { t0, fim, clip, loop, vel, q0, M, x, z, ry, extra }; trecho andando: + { rota, T, q1, esc, na, nd }. M = quadros de mistura na entrada
class Linha {
  constructor(h, o = {}) { this.h = h; this.fam = o.fam || (h.o.zombie ? 'z' : 's'); this.semente = o.semente ?? h.o.seed ?? 1; this.anda = o.anda || (this.fam === 'z' ? ANDA[this.semente % ANDA.length] : 's_walk'); this.parado = o.parado || (this.fam === 'z' ? 'z_idle' : 's_idle');
    this.ritmo = o.ritmo ?? .95 + (this.semente * 37 % 11) / 100; this.L = o.L ? o.L.slice() : []; this.t = o.t ?? 0;
    if (!this.L.length) { const c = o.clip || this.parado; this.L.push({ t0: this.t - 1, fim: this.t, clip: c, loop: laco(c), vel: velDe(c) * (laco(c) ? this.ritmo : 1), q0: laco(c) ? this.semente * 11 : o.q0 ?? PZ.clipLen(c) - 1, M: 0, x: o.em.x, z: o.em.z, ry: o.em.ry || 0 }); } }
  copia() { return new Linha(this.h, { ...this, L: this.L }); }
  get ult() { return this.L[this.L.length - 1]; }
  med(c) { return mede(this.h, c); }
  // pose e lugar do trecho s no quadro t (sem a mistura)
  trecho(s, t) { const u = t - s.t0, m = this.med(s.clip);
    if (s.rota) { const q = s.q0 + qAnda(s, u), p = naRota(s.rota, s.esc * (emD(m, q) - emD(m, s.q0))), N = m.n - 1, g = em(m.X, q % N) - em(m.X, s.q0 % N); return { x: p.x + Math.cos(p.ry) * g, z: p.z - Math.sin(p.ry) * g, ry: p.ry, q }; }
    const q = s.loop ? s.q0 + Math.max(-30, u) * s.vel : Math.min(m.n - 1, s.q0 + Math.max(0, u) * s.vel), r = s.loop ? { x: 0, z: 0 } : em(m.raiz, q), r0 = s.loop ? r : em(m.raiz, s.q0), ry = s.ry + (s.extra || 0) * sm(u / Math.max(1, s.fim - s.t0)), [x, z] = gira(r.x - r0.x, r.z - r0.z, ry); return { x: s.x + x, z: s.z + z, ry: ry + (/_reto$/.test(s.clip) ? m.giro * curvaGiro(q / (m.n - 1)) : 0), q }; }
  // onde o corpo termina o trecho, com o rumo da frente (o clipe que gira o corpo por dentro devolve o giro)
  saida() { const s = this.ult, p = this.trecho(s, s.fim), m = this.med(s.clip); return { ...p, P: pontos(m, p.q, s.loop), post: s.loop ? m.de : m.ate, clip: s.clip }; }
  // encaixe do clipe novo (pose P2) sobre a pose em que o anterior acaba: mesmos pés (ou corpo inteiro, deitado), no mesmo lugar
  encaixa(A, m2, q2, loop) { const P2 = pontos(m2, q2, loop), chao = /costas|brucos|rasteja/.test(m2.de); let ry = A.ry;
    if (chao) { const e = p => Math.atan2(p[1].x - p[0].x, p[1].z - p[0].z); ry = A.ry + ang(e(A.P) - e(P2)); }
    
    const I = chao ? [0, 1] : [4, 5]; let dx = 0, dz = 0; I.forEach(i => { const [a, b] = gira(A.P[i].x, A.P[i].z, A.ry), [c, d] = gira(P2[i].x, P2[i].z, ry); dx += (a - c) / I.length; dz += (b - d) / I.length; });
    let salto = 0; for (let i = 0; i < 6; i++) { const [a, b] = gira(A.P[i].x, A.P[i].z, A.ry), [c, d] = gira(P2[i].x, P2[i].z, ry); salto = Math.max(salto, Math.hypot(a - c - dx, b - d - dz, A.P[i].y - P2[i].y) * (i > 3 && !chao ? 2 : 1)); }   // o pé pesa o dobro: escorregar se vê mais
    return { x: A.x + dx, z: A.z + dz, ry, salto }; }
  // quadros de mistura: a do jogo, nunca menos de 8, e mais quando a pose muda muito (no máximo ~4 cm por quadro), até 24
  mistura(clip, salto) { return Math.round(Math.max(8, Math.min(24, Math.max((TR.mistura[clip] ?? .3) * 30, salto * 1.5 / .04)))); }
  poe(s, salto) { const a = this.ult; s.M = this.mistura(s.clip, salto); s.t0 = Math.max(a.t0 + a.M, a.fim - (a.rota ? Math.min(a.nd, s.M) : a.loop ? 0 : s.M));   // uma mistura só começa quando a anterior acabou
    s.fim += s.t0; this.L.push(s); this.t = s.fim; return this; }
  ponte(para, clipB) { const A = this.saida(), T = PASSA[this.fam], jg = TR.pontes[A.clip + '>' + clipB]; if (A.post === para) { if (jg && PZ.clipLen(jg.clipe) > 1) this.toca({ faz: jg.clipe }); return; }
    let fila = [[A.post, []]]; const visto = new Set([A.post]); while (fila.length) { const [p, c] = fila.shift(); if (p === para) { c.forEach(x => this.toca({ faz: x })); return; }
      for (const k in T) { const [a, b] = k.split('>'); if (a === p && !visto.has(b)) { visto.add(b); fila.push([b, [...c, T[k]]]); } } }
    if (!(this.fam === 's' && /^(pe|agachado)$/.test(para) && /^(pe|agachado)$/.test(A.post))) kit('sem clipe de passagem de', A.post, '(' + A.clip + ') para', para, '(' + clipB + ')'); }
  toca(s) { const c = reto(this.h, s.faz), m = this.med(c), loop = s.loop ?? laco(c), vel = (s.vel ?? velDe(c)) * (loop ? this.ritmo : 1), q0 = s.q0 ?? (loop && m.de === 'pe' ? (this.semente * 17 + this.L.length * 13) % m.n : 0), A = this.saida(), e = this.encaixa(A, m, q0, loop);
    return this.poe({ clip: c, loop, vel, q0, x: e.x, z: e.z, ry: e.ry, extra: s.extra || 0, fim: loop ? s.dur ?? 60 : s.dur ?? (m.n - 1 - q0) / vel }, e.salto); }
  passo(s, prox) {
    if (s.faz && !PZ.MODELS.clips[s.faz]) { kit('clipe não carregado', s.faz, '(preparaElenco)'); return this; }
    if (s.vira != null) { this.ponte('pe', this.parado); const A = this.saida(), al = typeof s.vira === 'number' ? s.vira : Math.atan2(s.vira.x - A.x, s.vira.z - A.z), d = ang(al - A.ry), g = c => this.med(c).giro, op = VIRA[this.fam].filter(c => PZ.MODELS.clips[c]), c = op.sort((a, b) => Math.abs(ang(d - g(a))) - Math.abs(ang(d - g(b))))[0]; if (!c) return this;
      return this.toca({ faz: c, loop: false, vel: s.vel, extra: ang(d - g(c)) }); }
    if (s.faz) { this.ponte(this.med(s.faz).de, s.faz); return this.toca(s); }
    if (!s.vai) return this;
    const c = s.clip || this.anda, m = this.med(c), vel = (s.vel ?? velDe(c)) * this.ritmo; if (!(m.D[m.n - 1] > .05)) { kit('clipe não anda', c); return this; }
    this.ponte(m.de, c); let A = this.saida(), pts = [s.vai].flat(); const N = m.n - 1, v = m.D[N] / N * vel, R = Math.max(.35, v / .05), f = pts[pts.length - 1];
    // fase do 1º quadro: a do ciclo em que os pés mais se parecem com a pose de saída; a do fim, com a do clipe seguinte (parado, se não houver)
    const fase = P => { let b = 0, bd = 1e9; const w = [.2, .3, .3, .3, 1, 1]; for (let q = 0; q < N; q++) { const X = m.P[q], cx = (X[4].x + X[5].x - P[4].x - P[5].x) / 2, cz = (X[4].z + X[5].z - P[4].z - P[5].z) / 2; let d = 0; for (let i = 0; i < 6; i++) d += w[i] * Math.hypot(X[i].x - P[i].x - cx, X[i].y - P[i].y, X[i].z - P[i].z - cz); if (d < bd) { bd = d; b = q; } } return b; };
    const q0 = fase(A.P), e = this.encaixa(A, m, q0, true), px = prox && prox.faz && PZ.MODELS.clips[prox.faz] ? this.med((this.fam === 'z' && PASSA.z['pe>' + this.med(prox.faz).de]) || prox.faz).P[0] : this.med(this.parado).P[0], qf = fase(px);
    if (f.ry != null) { const d = Math.min(1.1, dist(A, f) * .6), X = m.P[qf], [ox, oz] = gira((X[4].x + X[5].x - px[4].x - px[5].x) / 2 + em(m.X, qf) - em(m.X, q0), (X[4].z + X[5].z - px[4].z - px[5].z) / 2, f.ry), g = { x: f.x - ox, z: f.z - oz, ry: f.ry };   // o corpo fica no ponto DEPOIS que o clipe seguinte assenta nos pés
      pts = [...pts.slice(0, -1), { x: g.x - Math.sin(f.ry) * d, z: g.z - Math.cos(f.ry) * d }, g]; }
    let rota = traca({ x: e.x, z: e.z, ry: e.ry }, pts, R);
    if (!rota.ok && !s._virou) { this.passo({ vira: pts[0] }); return this.passo({ ...s, _virou: true }, prox); }
    if (!rota.ok) { this.ruim = true; if (!this.calado) kit('não chega em', JSON.stringify(f), '(ponto perto demais ou atrás dele)'); }
    const L = rota.L; if (L < .15) return this;   // já está no lugar
    const d0 = emD(m, q0); let q1 = 0, best = 1e9;
    for (let k = 0; k < 400; k++) { const q = qf + k * N; if (q <= q0 + 4) continue; const x = Math.abs(Math.log(L / (emD(m, q) - d0))); if (x < best) { best = x; q1 = q; } else break; }
    if (best > .1) { let a = q0, b = q0 + (L / m.D[N] + 2) * N; for (let i = 0; i < 30; i++) { const c2 = (a + b) / 2; if (emD(m, c2) - d0 < L) a = c2; else b = c2; } q1 = a; }   // trecho curto: chega no ponto, sem esticar o passo
    const dq = q1 - q0, na = Math.min(8, dq / vel), nd = Math.min(10, dq / vel), T = dq / vel + (na + nd) / 2;
    return this.poe({ clip: c, loop: true, vel, q0, q1, esc: L / Math.max(1e-6, emD(m, q1) - d0), rota, T, na, nd, fim: T, x: e.x, z: e.z, ry: e.ry }, e.salto); }
  // PÉ QUE PISA NA TROCA (23/12): na mistura de dois clipes o pé arrastava (até 4,6 cm num quadro). O plano da troca é feito uma vez: cada pé que está no chão fica
  // onde pisou e, se precisa mudar de lugar, vai num passo (levanta), um de cada vez. Só vale se arrasta menos que a mistura pura e se a perna alcança (≤ 22 cm)
  troca(i) { const L = this.L, s = L[i], sa = L[i - 1]; if (s.pisa !== undefined) return s.pisa; const ma = this.med(sa.clip), mb = this.med(s.clip), n = Math.ceil(s.M); s.pisa = null;
    if (n < 6 || /costas|brucos|rasteja|joelhos|sentado/.test([ma.de, ma.ate, mb.de].join())) return null;
    const F = []; for (let k = -1; k <= n + 1; k++) { const t = s.t0 + k, w = k <= 0 ? 0 : sm(Math.min(1, k / s.M)), a = this.trecho(sa, t), b = this.trecho(s, Math.max(t, s.t0)), A = pontos(ma, a.q, sa.loop), B = pontos(mb, b.q, s.loop), x = lerp(a.x, b.x, w), z = lerp(a.z, b.z, w), ry = a.ry + ang(b.ry - a.ry) * w;
      F.push([4, 5].map(j => { const [p, q] = gira(lerp(A[j].x, B[j].x, w), lerp(A[j].z, B[j].z, w), ry); return { x: x + p, z: z + q, y: lerp(A[j].y, B[j].y, w) }; })); }
    const chao = Math.min(...F.flat().map(p => p.y)), arrasta = G => { let m = 0; for (let k = 1; k < G.length; k++) { const j = G[k][0].y + G[k - 1][0].y <= G[k][1].y + G[k - 1][1].y ? 0 : 1; m = Math.max(m, Math.hypot(G[k][j].x - G[k - 1][j].x, G[k][j].z - G[k - 1][j].z)); } return m; };
    const base = arrasta(F); if (base < .012) return null; let melhor = null, mv = base * .8;
    for (const pr of [0, 1]) for (const c of [.3, .4, .5, .6, .7]) { const G = F.map((f, k) => f.map((p, j) => { const u = clamp((k - 1) / n), v = clamp(j === pr ? u / c : (u - c) / (1 - c)), e = sm(v), a = F[1][j], b = F[n + 1][j], g = Math.hypot(a.x - b.x, a.z - b.z);
        return k < 1 || k > n + 1 ? p : { x: lerp(a.x, b.x, e), z: lerp(a.z, b.z, e), y: lerp(a.y, b.y, e) + Math.min(.08, g * .4) * Math.sin(Math.PI * v) }; }));
      const longe = Math.max(...G.map((g, k) => Math.max(...g.map((p, j) => Math.hypot(p.x - F[k][j].x, p.z - F[k][j].z))))), m = arrasta(G); if (longe <= .36 && m < mv) { mv = m; melhor = G; } }
    return s.pisa = melhor; }
  // desvio de cada pé no quadro t (soma sobre a pose da mistura)
  passoEm(i, t) { const G = this.troca(i), s = this.L[i]; if (!G) return null; const k = clamp(t - s.t0 + 1, 0, G.length - 1), a = Math.floor(k), b = Math.min(G.length - 1, a + 1), u = k - a; return [0, 1].map(j => ({ x: lerp(G[a][j].x, G[b][j].x, u), y: lerp(G[a][j].y, G[b][j].y, u), z: lerp(G[a][j].z, G[b][j].z, u) })); }
  // estado no quadro t: lugar + h.clip com a mistura
  em(t) { const L = this.L; let i = L.length - 1; while (i > 0 && L[i].t0 > t) i--; const s = L[i], b = this.trecho(s, t), aj = (PZ.AJUSTE_CLIP[s.clip] || {}).vel || 1, r = { x: b.x, z: b.z, ry: b.ry, i, s, clip: [s.clip, b.q / aj, s.loop] };
    const w = s.M && i ? sm((t - s.t0) / s.M) : 1; if (w < 1) { const a = this.trecho(L[i - 1], t); r.x = lerp(a.x, b.x, w); r.z = lerp(a.z, b.z, w); r.clip = [s.clip, b.q / aj, s.loop, null, [L[i - 1].clip, a.q, L[i - 1].loop, 1 - w, ang(a.ry - b.ry)]]; r.passo = this.passoEm(i, t); }
    return r; } }
// quadros do clipe andados até u: arranque em na, freada em nd (o pé acompanha: quem freia é o clipe, não o corpo)
const qAnda = (s, u) => { u = clamp(u, 0, s.T); const { na, nd, T, vel } = s, a = Math.min(u, na), f = Math.max(0, u - (T - nd)); return vel * (na ? a * a / 2 / na : 0) + vel * Math.max(0, u - na) - vel * (nd ? f * f / 2 / nd : 0); };
// rota com curva de raio R a partir do rumo atual, passo de 2 cm; ok = chegou no último ponto
function traca(p, pts, R) { const X = [{ x: p.x, z: p.z, ry: p.ry }], ds = .02; let { x, z, ry } = p, i = 0, reto = 0, a = p; pts.forEach(q => { reto += dist(a, q); a = q; }); const F = pts[pts.length - 1];
  const fim = () => { const u = X[X.length - 1], dx = F.x - u.x, dz = F.z - u.z, dr = F.ry != null ? ang(F.ry - u.ry) : 0, ok = Math.hypot(dx, dz) < .3 && Math.abs(dr) < 1.2, n = Math.min(X.length - 1, Math.round(1 / ds));
    if (ok) for (let k = 0; k <= n; k++) { const q = X[X.length - 1 - n + k], w = sm(k / Math.max(1, n)); q.x += dx * w; q.z += dz * w; q.ry += dr * w; }   // o que falta de lugar e de rumo se acerta no último metro
    return { X, ds, L: (X.length - 1) * ds, ok }; };
  for (let k = 0; k < (reto * 1.3 + 1.5) / ds; k++) { const q = pts[i], d = Math.hypot(q.x - x, q.z - z), e = ang(Math.atan2(q.x - x, q.z - z) - ry); if (i < pts.length - 1) { if (d < .3 || (d < 1.6 * R && Math.abs(e) > 1.4)) { i++; continue; } } else if (d < ds * 1.2 || (d < .3 && Math.abs(e) > 1.4)) return fim();
    ry += clamp(e, -ds / R, ds / R); x += Math.sin(ry) * ds; z += Math.cos(ry) * ds; X.push({ x, z, ry }); }
  return fim(); }
const naRota = (r, d) => { const q = clamp(d / r.ds, 0, r.X.length - 1), i = Math.floor(q), k = q - i, a = r.X[i], b = r.X[Math.min(i + 1, r.X.length - 1)]; return { x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k), ry: a.ry + ang(b.ry - a.ry) * k }; };

// ---------- atua ----------
const LINHAS = new WeakMap();
// junta { vai } seguidos com o mesmo clipe: passa pelos pontos sem parar
const junta = R => R.reduce((l, s) => { const a = l[l.length - 1]; if (s.vai && a && a.vai && a.clip === s.clip && a.vel === s.vel && [a.vai].flat().every(p => p.ry == null)) l[l.length - 1] = { ...a, vai: [a.vai, s.vai].flat() }; else l.push(s); return l; }, []);
const wp = (B, n) => new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld);
// EP ≥ 63 (publicado não muda); página de teste (sem episódio) liga sempre
const passoLigado = () => !window.__SEMPASSO && (!window.__CUTS || FLUIDO());
const pisa = (h, P) => { const B = h.pz.bones; ['L', 'R'].forEach((l, i) => { const d = 'Bip01_' + l + '_Toe0', t = wp(B, d), a = wp(B, 'Bip01_' + l + '_Foot'), p = P[i], dx = p.x - t.x, dz = p.z - t.z, m = Math.hypot(dx, dz); if (m < .004 && Math.abs(p.y - t.y) < .004) return; const k = m > .36 ? .36 / m : 1;
  perna(B, l, a.add(new THREE.Vector3(dx * k, p.y - t.y, dz * k))); }); };
const poeCorpo = (h, e, o) => { h.posClip = null; pose(h, { x: e.x, z: e.z, ry: e.ry, clip: e.clip }); h.g.scale.setScalar(ESC); h.g.visible = true; PZ.apoiar(h, o.y || 0); if (e.passo && o.passo !== false && passoLigado()) h.posClip = x => pisa(x, e.passo); if (o.perto) quem(h.g);
  const dePe = !/death|floor|shot.*fall|shovefall|getup/.test(e.s.clip); if (h.o.zombie && dePe && o.vivo !== false) zumbiVivo(e.x, e.z); return e; };
export function linha(h, roteiro, o = {}) { const k = JSON.stringify([roteiro, o.em, o.clip, o.anda, o.semente, o.ritmo]); let M = LINHAS.get(h); if (!M) LINHAS.set(h, M = new Map()); if (M.has(k)) return M.get(k);
  const R = junta(roteiro), p0 = o.em || { x: 0, z: 0 }, al = R[0] && R[0].vai && [R[0].vai].flat()[0], L = new Linha(h, { ...o, em: { ...p0, ry: p0.ry ?? (al ? Math.atan2(al.x - p0.x, al.z - p0.z) : 0) } });
  R.forEach((s, i) => L.passo(s, R[i + 1])); const u = L.ult; if (u.rota || (!u.loop && L.med(u.clip).ate === 'pe')) L.passo({ faz: L.parado, dur: 1e9 }); M.set(k, L); return L; }
// atua(h, lf, roteiro, o): põe a entidade no quadro lf do roteiro. o = { em: {x,z,ry} onde começa, clip: pose de partida (ex.: 'z_floorback'), anda: clipe de andar,
//   semente, y: altura do piso, perto: entra no enquadramento, vivo: false = não conta como zumbi de pé }. Já em movimento no corte: atua(h, lf + 60, ...)
// Devolve { x, z, ry, clip, fim (quadro em que o último passo com fim acaba) }
export function atua(h, lf, roteiro, o = {}) { const L = linha(h, roteiro, o), e = poeCorpo(h, L.em(lf), o); const u = L.ult; return { x: e.x, z: e.z, ry: e.ry, clip: e.clip, fim: u.fim > 1e8 ? u.t0 : u.fim }; }

// ---------- vida ao fundo ----------
const PLANOS = new WeakMap(), PERTO = .8, FOLGA = .28;
const naCerca = (x, z, f = FOLGA) => (window.__cercas || []).some(b => x > b.x0 - f && x < b.x1 + f && z > b.z0 - f && z < b.z1 + f);
class Plano {
  constructor(o) { this.o = o; const r = this.r = sorteio(o.semente ?? 1), Z = o.zumbis, T0 = -420, A = o.area; this.ini = [];
    this.pt = () => A ? { x: lerp(A.x0, A.x1, r()), z: lerp(A.z0, A.z1, r()) } : (p => ({ x: p.x + (r() - .5) * .6, z: p.z + (r() - .5) * .6 }))(o.pontos[Math.floor(r() * o.pontos.length)]);
    this.corpos = (o.corpos || []).map(c => ({ ...c, vagas: [[1, .4], [-1, -.4], [1, -.45]].map(([l, k]) => { const ry = c.ry || 0, [x, z] = gira(l * .42, k, ry); return { x: c.x + x, z: c.z + z, ry: ry - l * Math.PI / 2, ate: -1e9 }; }) }));
    this.portas = (o.portas || []).map(p => ({ ...p, ate: -1e9 })); this.bar = (o.barulhos || []).slice().sort((a, b) => a.t - b.t);
    this.E = Z.map((h, i) => { let p = o.ini && o.ini[i], n = 0; while (!p) { const q = this.pt(); if (n++ > 300 || (!naCerca(q.x, q.z) && this.ini.every(a => dist(a, q) > 1.1) && !this.perto(q, T0) && this.corpos.every(c => dist(c, q) > 1))) p = { ...q, ry: r() * 6.283 }; } if (n > 300) kit('área pequena demais para', Z.length, 'zumbis'); this.ini.push(p);
      const L = new Linha(h, { em: p, t: T0 + Math.floor(r() * 90), semente: Math.floor(r() * 9973) + i, anda: ANDA[(Math.floor(r() * 5) + i) % 5] }); L.ult.t0 = -1e6; return { L, i, ouve: r() < .5 ? 1 : .45, b: 0, atraso: 4 + Math.floor(r() * 34), ult: '' }; }); }
  perto(p, t) { return [this.o.longe || []].flat().some(s => { const q = typeof s === 'function' ? s(t) : s; return q && dist(p, q) < (q.r ?? 2); }); }
  // o trajeto novo passa? distância dos outros (onde cada um já tem hora marcada; depois do fim, parado), cercas, corpos e quem se declarou em `longe`
  livre(e, N, op = {}) { const t0 = e.L.ult.fim - 24, t1 = N.ult.fim, tf = Math.max(t1, ...this.E.map(x => x.L.ult.fim)) + 24; let ant = null;
    for (let t = t0; t <= tf; t += t < t1 ? 3 : 6) { const p = N.em(t), mexe = !ant || dist(ant, p) > .002; ant = p;
      if (mexe && naCerca(p.x, p.z, op.folga)) return false; if (mexe && !op.corpo && this.corpos.some(c => dist(c, p) < .62)) return false; if (this.perto(p, t)) return false;
      for (const x of this.E) if (x !== e) { const q = x.L.em(t); if (dist(p, q) < PERTO + .03) return false; } }
    return true; }
  tenta(e, passos, op) { const N = e.L.copia(); N.calado = true; N.ruim = false; passos.forEach((s, i) => N.passo(s, passos[i + 1])); if (N.ruim || N.L.length === e.L.L.length || !this.livre(e, N, op)) return false; if (op && op.max && N.ult.fim > op.max) return false; e.L = N; return true; }
  // próximo passo da entidade: sempre o que faz sentido depois do anterior
  segue(e) { const r = this.r, L = e.L, t = L.ult.fim, A = L.saida(), dur = (a, b) => Math.round(a + r() * (b - a)); let b = this.bar[e.b];
    while (b && (t > b.t + e.atraso + 400 || dist(A, b) > (b.raio ?? 12) * e.ouve)) b = this.bar[++e.b];
    const falta = b ? b.t + e.atraso - t : 1e9;
    if (b && falta <= 12) { e.b++; const n = e.i * 2.4 + r();   // ouve: vira para o som e vai até perto dele (cada um num ponto em volta)
      for (let k = 0; k < 14; k++) { const a = n + k * .9, d = .9 + (k % 5) * .45, q = { x: b.x + Math.sin(a) * d, z: b.z + Math.cos(a) * d }; if (this.tenta(e, [{ vira: b }, { vai: q }, { faz: 'z_idle', dur: dur(50, 150) }])) { e.ult = 'ouve'; return; } }
      if (this.tenta(e, [{ vira: b }, { faz: 'z_idle', dur: dur(40, 90) }])) { e.ult = 'ouve'; return; } }
    const max = falta > 1e8 ? undefined : t + falta, cabe = n => Math.max(8, Math.min(n, falta)), s = r();
    // come o corpo: chega de lado e ajoelha (ou agacha), como no jogo; quem ouve o barulho não larga o corpo
    if (e.ult !== 'come' && s < .75) for (const c of this.corpos) for (const v of c.vagas) { if (v.ate > t || this.o.come === false) continue; const n = dur(260, 700); if (this.tenta(e, [{ vai: v }, { faz: COME[r() < .5 ? 0 : 1], dur: n }], { corpo: true })) { v.ate = L === e.L ? t : e.L.ult.fim + 60; e.ult = 'come'; return; } }
    if (e.ult !== 'bate' && r() < .7) for (const p of this.portas) { if (p.ate > t) continue; const k = Math.floor(r() * 3), g = [BATE[k], BATE[(k + 1) % 3]], d = Math.max(...g.map(c => L.med(c).alcance)) + .02, q = { x: p.x - Math.sin(p.ry) * d, z: p.z - Math.cos(p.ry) * d, ry: p.ry };
      if (this.tenta(e, [{ vai: q }, { faz: g[0], dur: dur(80, 170) }, { faz: g[1], dur: dur(60, 150) }], { folga: .1, max })) { p.ate = e.L.ult.fim + 90; e.ult = 'bate'; return; } }
    const anda = e.ult !== 'vaga' || r() < .3; if (anda && falta > 50) for (let k = 0; k < 16; k++) { const q = this.pt(), d = dist(A, q), giro = Math.abs(ang(Math.atan2(q.x - A.x, q.z - A.z) - A.ry)); if (d < 1 || d > 4.6 || (k < 10 && giro > 2)) continue; if (this.tenta(e, [{ vai: q }], { max })) { e.ult = 'vaga'; return; } }
    if (this.tenta(e, [{ faz: 'z_idle', dur: cabe(dur(45, 150)) }])) { e.ult = 'para'; return; }
    L.ult.loop && !L.ult.rota ? (L.L[L.L.length - 1] = { ...L.ult, fim: L.ult.fim + 30 }) : L.passo({ faz: 'z_idle', dur: 40 }); e.ult = 'para'; }
  ate(t) { for (let n = 0; n < 20000; n++) { const e = this.E.reduce((a, x) => x.L.ult.fim < a.L.ult.fim ? x : a); if (e.L.ult.fim > t) return this; this.segue(e); } kit('plano sem fim'); return this; } }
export function plano(o) { const h = o.zumbis[0], k = JSON.stringify([o.zumbis.length, o.area, o.pontos, o.semente, o.corpos, o.portas, o.barulhos, o.ini, typeof o.longe === 'function' ? 'f' : o.longe, o.come, (window.__cercas || []).length]); let M = PLANOS.get(h); if (!M) PLANOS.set(h, M = new Map()); if (!M.has(k)) M.set(k, new Plano(o)); return M.get(k); }
// vida(lf, f, o): zumbis ao fundo vivendo sozinhos. o = { zumbis, area: {x0,x1,z0,z1} | pontos: [{x,z}], semente, corpos: [{x,z,ry}], portas: [{x,z,ry}] (ry = rumo de quem bate),
//   barulhos: [{t,x,z,raio}] (t no relógio da vida), longe: [{x,z,r}] ou função t => {x,z,r} (o caminho do personagem; r padrão 2 m), ini: [{x,z,ry}], desde: quadro f em que o relógio começa,
//   relogio: quadro da vida (no lugar de f − desde), y, perto }. O relógio é o do VÍDEO (f): a vida continua de uma tomada para a outra; em outra tomada no mesmo lugar, a mesma chamada
export function vida(lf, f, o) { const t = o.relogio ?? f - (o.desde || 0), p = plano(o).ate(t + 240), R = p.E.map(e => poeCorpo(e.L.h, e.L.em(t), o));
  if (S.g.visible && !o.longe) R.forEach((e, i) => { if (Math.hypot(e.x - S.g.position.x, e.z - S.g.position.z) < 2) kit('zumbi', i, 'da vida a menos de 2 m do personagem: declarar `longe`'); });
  return R.map(e => ({ x: e.x, z: e.z, ry: e.ry, clip: e.clip })); }

// ---------- causa e efeito: o barulho que ele faz ----------
// raio em ladrilhos (zum-ouvir-passos e zum-janela-barulho, info-validada/zumbis.md): na rua, de sapato, sem traço e sem Discrição; passo dentro de casa cai pela metade
export const RAIO = { sprint: 14, corre: 11, anda: 7, agachado: 4, janela: 10 };
// barulho('janela', quadro, ponto) = um barulho; barulho('corre', quadro, a, { ate: quadro, b, dentro }) = os passos de a até b (um aviso a cada 1,5 s).
// Uso: vida(lf, f, { ..., barulhos: [barulho('janela', 300, J), ...barulho('corre', 330, A, { ate: 420, b: B })] }): quem está ao alcance vira e vai até o som
export function barulho(tipo, t, p, o = {}) { const raio = RAIO[tipo]; if (!raio) { kit('barulho desconhecido', tipo); return []; } const R = raio * (o.dentro && tipo !== 'janela' ? .5 : 1);
  if (o.ate == null) return { t, x: p.x, z: p.z, raio: R }; const L = [], b = o.b || p; for (let q = t; q <= o.ate; q += 45) { const k = (q - t) / Math.max(1, o.ate - t); L.push({ t: q, x: lerp(p.x, b.x, k), z: lerp(p.z, b.z, k), raio: R }); } return L; }
