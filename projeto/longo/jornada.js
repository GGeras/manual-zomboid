// longo/jornada.js (kit) — JORNADA (29/12, Klistro: "ele faz 1 animação e fica parado; os takes devem ter lógica de passado, presente e futuro").
// Cada tomada simples (fica / vai) vira uma coreografia: CHEGA de onde estava na tomada anterior, AGE em batidas (a ação da fala, olhar em volta,
// passo de lado e nova ação, susto se há zumbi perto) e SAI andando para onde a próxima começa. A cabeça olha o que importa e a reação à dica
// entra por cima (dir.js). Tudo função do tempo; o passo segue a distância (passo.js). Tomadas já coreografadas (coreo, saque, pega) não mudam.
import { P } from './motor.js';
import { linha } from './luta.js';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ACOES = { loja: ['s_lootmid', 's_loothigh', 's_lootlow'], mercado: ['s_loothigh', 's_lootmid', 's_lootlow'], garagem: ['s_lootmid', 's_lootlow'],
  vestiario: ['s_loothigh', 's_lootlow'], casaDentro: ['s_lootmid', 's_lootlow', 's_loothigh'], rua: ['s_lootlow', 's_emotewipebrow'],
  carros: ['s_lootmid', 's_lootlow'], portao: ['s_lootmid', 's_emotewipebrow'], casaSuburbio: ['s_lootlow', 's_emotewipebrow'] };
const ARMA = /^(peca|machado|lenha|katana|marreta)$/;
const PRESO = /sit|sleep|sleeping/;                       // sentado ou deitado não sai andando
const FIXO = /eat|drink|refuel|making|craft|fishing|dig/;   // ação presa ao objeto: não dá passo de lado
const QUADROS = { s_lootmid: 81, s_lootlow: 74, s_loothigh: 81, s_emotewipebrow: 61, s_emoteshrug: 51, s_thumbsup: 51, s_emoteno: 61, s_eat1hand: 90, s_emotespooked: 106, s_emoteshiftweight: 121 };
const volta = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const CLIPES_JORNADA = ['s_idle', 's_walk', 's_walksneak', 's_idlebat', 's_idlebatext01', 's_idlebatext02', 's_idleaimbat', 's_emoteshiftweight', 's_emotespooked', 's_lootmid', 's_loothigh', 's_lootlow', 's_emotewipebrow'];

// zumbis da tomada no instante s, em ladrilhos
function zumbisDe(tm, s) {
  return (tm.z || []).map(e => {
    if (e.linha) { const g = e.linha[0]; return g.de; }
    const [i, j, , o = {}] = e; if (!o.para) return [i, j];
    const d = Math.hypot(o.para[0] - i, o.para[1] - j), q = d ? clamp((s - (o.em || 0)) * (o.vel || .55) / d) : 1;
    return [i + (o.para[0] - i) * q, j + (o.para[1] - j) * q];
  }).filter(Boolean);
}

// duração de um trecho andado contando a arrancada e a freada: o pico não passa da velocidade do passo (quina curta ia a 2,7 m/s e o pé deslizava, 30/12)
const tempo = (d, v) => { const x = d / v; return x >= .375 ? x + .25 : x / .6; };

export function jornada(TOM, { T, END, CAPS, de = 0, mapas = 8 }) {
  const durDe = k => (k + 1 < T.length ? T[k + 1] : END) - T[k];
  const tile = (l, p) => { const o = P(l, 0, 0); return [p.x - o.x, p.z - o.z]; };
  const mundo = (l, a) => P(l, a[0], a[1]);
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const rumo = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
  const estacao = (tm, k) => {   // onde a tomada acontece (ladrilhos) e para onde ele olha lá
    const q = tm.a.simples; if (!q) return null;
    const r = q.olha ? rumo(q.ate, q.olha) : q.ry ?? (q.de ? rumo(q.de, q.ate) : 0);
    return { p: q.ate, r };
  };
  const alvo = q => q.k >= 0 && q.k < TOM.length && TOM[q.k].a && !TOM[q.k].folha && TOM[q.k].l === q.l ? TOM[q.k] : null;
  const fimAnterior = (k, l) => { const tm = alvo({ k: k - 1, l }); if (!tm) return null; const r = tm.a(l, durDe(k - 1), 1.9); return r?.p ? tile(l, r.p) : null; };
  const inicioProximo = (k, l) => { const tm = alvo({ k: k + 1, l }); if (!tm) return null; if (tm.a.simples) return tm.a.simples.ate; const r = tm.a(l, 0, 1.9); return r?.p ? tile(l, r.p) : null; };

  function monta(tm, k) {
    const q = tm.a.simples, l = tm.l, dur = durDe(k), { p: S0, r: R } = estacao(tm, k);
    const mao = q.mao ?? q.o?.mao, arma = ARMA.test(mao || ''), guarda = arma ? 's_idlebat' : 's_idle', base = q.clip || 's_idle';
    const zs = zumbisDe(tm, 0), perto = zs.filter(z => dist(z, S0) < 6.5).sort((a, b) => dist(a, S0) - dist(b, S0))[0];
    const anda = perto ? 's_walksneak' : 's_walk';
    const segs = [], olhares = [];   // olhares: [em, tipo, alvo]
    const chapter = CAPS && (k === 0 || CAPS[k - 1] !== CAPS[k]) && CAPS[k] >= 1 && CAPS[k] <= mapas;
    const t0 = chapter ? Math.min(2.7, dur * .45) : 0;   // o mapa do capítulo cobre o começo: ele chega quando a cena aparece
    // PASSADO: de onde veio
    let S = fimAnterior(k, l);
    if (!S || dist(S, S0) > 7) S = q.de && !S ? q.de : [S0[0] - Math.sin(R) * 1.9 + Math.cos(R) * (k % 2 ? .8 : -.8), S0[1] - Math.cos(R) * 1.9 - Math.sin(R) * (k % 2 ? .8 : -.8)];
    // na fila de carros ele entra e sai pela frente dela (o corredor), nunca por dentro de um carro
    const entre = a => l === 'carros' && a[1] < 10.6, via = [S];
    if (entre(S0) || entre(S)) { if (!entre(S0)) S = via[0] = S; if (Math.abs(S[0] - S0[0]) > .6) { if (entre(S)) via.push([S[0], 12.6]); via.push([S0[0], 12.6]); } else if (!fimAnterior(k, l)) S = via[0] = [S0[0], 12.6]; }
    else if (q.de && dist(S, q.de) > .5 && dist(S, q.de) < 4 && dist(q.de, S0) < dist(S, S0)) via.push(q.de);
    via.push(S0);
    let total = 0; for (let i = 1; i < via.length; i++) total += dist(via[i - 1], via[i]);
    let t = t0, p = S;
    if (total > .35) {
      const vel = clamp(total / Math.max(.8, (dur - t0) * .42), 1.15, 1.7);
      for (let i = 1; i < via.length; i++) { const d = dist(via[i - 1], via[i]); if (d < .05) continue;
        segs.push({ em: t, clip: anda, loop: 1, de: i === 1 ? via[0] : undefined, para: via[i], anda: vel, dur: tempo(d, vel), mistura: .25 }); olhares.push([t, perto ? 'zumbi' : 'frente']); t += tempo(d, vel); p = via[i]; }
    } else { p = S0; }
    const tA = t;
    // FUTURO: sai para onde a próxima começa (só se sobra tempo para a ação)
    let cauda = null;
    if (!PRESO.test(base) && !tm.semSaida) {
      const prox = inicioProximo(k, l); let dir, d;
      if (entre(S0)) { dir = 0; d = 1.4; }
      else if (prox && dist(prox, S0) > .5 && dist(prox, S0) < 9) { dir = rumo(S0, prox); d = Math.min(1.5, dist(prox, S0) * .7); }
      else { dir = R + Math.PI + (k % 2 ? .5 : -.5); d = 1.0; }
      const dw = d / 1.2;
      if (dur - dw - tA >= 1.3) cauda = { em: dur - dw, dir, d };
    }
    const tF = cauda ? cauda.em : dur;
    // PRESENTE: batidas
    const acoes = ACOES[l] || ['s_lootmid', 's_lootlow'];
    const dBase = clamp((QUADROS[base] || 60) / 30, 1.3, 2.7);
    const lado = k % 2 ? 1 : -1;
    const passos = ['base', perto ? 'susto' : 'olha', 'lado', 'olha', 'acao', 'lado', 'olha', 'acao'];
    let i = 0, pos = S0, n = 0;
    while (t < tF - .35 && i < 24) {
      const tipo = passos[Math.min(i, passos.length - 1)]; i++;
      const resta = tF - t;
      if (tipo === 'base') {
        const c = /^s_idle$/.test(base) ? (arma ? 's_idlebatext01' : acoes[k % acoes.length]) : base;
        segs.push({ em: t, clip: c, loop: /loot|idle|walk/.test(c) ? 1 : 0, ry: R, mistura: .3 }); olhares.push([t, 'frente']); t += Math.min(dBase, resta);
      } else if (tipo === 'olha') {
        segs.push({ em: t, clip: arma ? (n % 2 ? 's_idlebatext02' : 's_idleaimbat') : (n % 2 ? 's_emoteshiftweight' : 's_idle'), loop: 1, ry: R + lado * (n % 2 ? -.55 : .55), mistura: .35 }); olhares.push([t, 'vasculha']); t += Math.min(1.25, resta); n++;
      } else if (tipo === 'susto') {
        const z = perto, rz = rumo(pos, z);
        segs.push({ em: t, clip: arma ? 's_idleaimbat' : 's_emotespooked', loop: arma ? 1 : 0, quadro: arma ? 0 : 8, ry: rz, mistura: .2 }); olhares.push([t, 'zumbi']); t += Math.min(1.5, resta);
      } else if (tipo === 'lado') {
        if (resta < 1.6 || FIXO.test(base) || PRESO.test(base) || tm.semLado || entre(pos)) continue;
        const s = n % 2 ? -lado : lado, alvoP = [pos[0] + Math.cos(R) * .75 * s, pos[1] - Math.sin(R) * .75 * s], d = dist(pos, alvoP);
        segs.push({ em: t, clip: 's_walk', loop: 1, para: alvoP, anda: 1.15, dur: tempo(d, 1.15), mistura: .2 }); olhares.push([t, 'frente']); t += tempo(d, 1.15); pos = alvoP;
        segs.push({ em: t, clip: acoes[(k + i) % acoes.length], loop: 1, ry: R, mistura: .3 }); olhares.push([t, 'frente']); t += Math.min(1.6, tF - t);
      } else {
        const c = acoes[(k + i + 1) % acoes.length];
        segs.push({ em: t, clip: c, loop: /loot/.test(c) ? 1 : 0, ry: R, mistura: .3 }); olhares.push([t, 'frente']); t += Math.min(1.8, resta);
      }
    }
    if (cauda) {
      const alvoP = [pos[0] + Math.sin(cauda.dir) * cauda.d, pos[1] + Math.cos(cauda.dir) * cauda.d];
      segs.push({ em: cauda.em, clip: anda, loop: 1, para: alvoP, anda: 1.2, dur: tempo(cauda.d, 1.2), mistura: .25 }); olhares.push([cauda.em, 'frente']);
    }
    if (!segs.length) segs.push({ em: 0, clip: base, loop: 1, de: S0, ry: R });
    else if (segs[0].de === undefined) { segs[0].de = p === S0 && total <= .35 ? S0 : S; if (segs[0].ry === undefined && !segs[0].para) segs[0].ry = R; }
    const passo = linha(segs, { guarda });
    // altura da cabeça com transição suave: a câmera desce com ele quando agacha, sem pulo
    const alturaDe = c => /lootlow|sit/.test(c) ? .8 : /sneak|lootmid|dig|craft|making/.test(c) ? 1.3 : 1.58;
    const altura = s => { let j = -1; while (j + 1 < segs.length && s >= segs[j + 1].em) j++; if (j < 0) return 1.58;
      const antes = j ? alturaDe(segs[j - 1].clip) : alturaDe(segs[0].clip); return antes + (alturaDe(segs[j].clip) - antes) * sm((s - segs[j].em) / .55); };
    const olhar = (s, x, z, ry) => {   // cabeça: o que ele está olhando em cada batida, com transição suave
      const vale = j => { if (j < 0) return 0; const [em, tipo] = olhares[j];
        if (tipo === 'zumbi' && perto) { const a = zumbisDe(tm, s).sort((u, v) => dist(u, [x, z]) - dist(v, [x, z]))[0] || perto; return clamp(volta(rumo([x, z], a) - ry), -1.15, 1.15); }
        if (tipo === 'vasculha') return Math.sin((s - em) * 2.3) * .75;
        return 0; };
      let j = -1; while (j + 1 < olhares.length && s >= olhares[j + 1][0]) j++;
      if (j < 0) return 0; const f = sm((s - olhares[j][0]) / .4); return vale(j - 1) * (1 - f) + vale(j) * f;
    };
    return Object.assign((s) => {
      const r = passo(l, clamp(s, 0, k + 1 < T.length ? dur : dur + 2), 1.9), pt = tile(l, { x: r.x, z: r.z }), c = r.clip || r.spec[0];
      return { p: mundo(l, pt), ry: r.ry, clip: c, direto: r.spec, mao: mao || null, reage: true, emPe: !/loot|sit|dig|craft|making/.test(c), olhar: olhar(s, pt[0], pt[1], r.ry), alt: altura(s) };
    }, { segs });
  }

  TOM.forEach((tm, k) => {
    if (k < de || tm.folha || !tm.a?.simples || tm.semJornada) return;
    const simples = tm.a.simples; let plano = null;
    // a coreografia só se monta quando é pedida: aí os objetos, o boneco e a tomada anterior já existem
    const pronto = () => (plano ??= monta({ ...tm, a: { simples } }, k));
    tm.a = Object.assign((l, s) => pronto()(s), { simples, jornada: true });
    Object.defineProperty(tm.a, 'segs', { get: () => pronto().segs });
  });
}
