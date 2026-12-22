// combate.js — luta viva (Bruno 22/12): horda com skins variadas, ele bate um de cada vez RECUANDO, o corpo fica no chão, nunca parado ao lado de zumbi.
// Tudo é função do tempo absoluto `ta` (quadros desde o começo da luta): o mesmo quadro sai igual em qualquer ordem, e a luta continua de uma
// tomada para a outra (ta = lf + quadro em que a tomada começa na luta).
//   const Z = await horda(['zumbi.00', 'zumbi.05', 'zumbi.traje_police_m', ...]);            // uma vez, no carregamento
//   const L = luta({ zumbis: Z, p0, frente, golpes: [{ t: 30, z: 0 }, { t: 66, z: 1 }, ...] });
//   L.quadro(lf + t0, { len, t0 }); maos({ R: 'baseballbat' });                               // em cada quadro da tomada
//   golpe = { t: quadro do impacto em ta, z: índice, tipo: 'golpe' (padrão) | 'empurra' | 'pisa', mata (padrão: o último golpe do zumbi), clip }
//   fundo(Z2, lf + t0, [{ de, ate, t0 }], { bate: 'z_fenceclaw' })                            // horda ao longe, atrás de cerca, porta ou janela
import * as PZ from './pz.js';
import { scene, S, pose } from './engine.js';
import { sombras, umaLuz } from './cenarios.js';
import { ESC, ele, quem, som, sm, prepara, malhaDaMao, aoEsconder, zumbiVivo } from './tomada.js';

const { THREE } = PZ;
const GOLPE = .95;      // m entre os dois no impacto do corpo a corpo (EP45/EP61)
const IMP = 6;          // quadro do impacto no golpe (vel 1)
const SEGUE = 17;       // quadros depois do impacto até ele voltar a andar
const V_ELE = .9 / 30;  // recuo (m por quadro); o andar do jogo (s_walk) é 1,35 m/s e toca ao contrário
const V_ZUMBI = .75 / 30;
const QUEDAS = ['z_death', 'z_deathleft', 'z_death_2', 'z_deathbehind'];
const CLIP = { golpe: ['s_attackbat', 's_attackbat_2', 's_attackbat02_hit', 's_attackbat01_hitb'], empurra: ['s_shove'], pisa: ['s_stomp'] };

const TODOS = [];
aoEsconder(() => TODOS.forEach(h => { h.g.visible = false; }));

// ids do catálogo: 'zumbi.00'..'zumbi.15' (modelos base) ou 'zumbi.traje_<nome>_<m|f>' (trajes do jogo); repetir o id cria outro zumbi
export async function horda(ids, { seed = 1 } = {}) {
  await PZ.addClips('z_idle', 'z_walk', 'z_walk2', 'z_walk3', 'z_hit', ...QUEDAS, 'z_shovestagger_2m', 'z_shovefall', 'z_fenceclaw', 'z_doorbang', 'z_idle_lunge');
  prepara('s_walk', 's_idlebat', ...Object.values(CLIP).flat());
  let ZB = null, out = [];
  for (const [i, id] of ids.entries()) {
    let h; const t = /^zumbi\.traje_(.+)_([mf])$/.exec(id);
    if (t) { ZB ??= await import('./extra/zumbis.js'); const nome = ZB.NOMES.find(n => n.toLowerCase() === t[1]); if (!nome) throw new Error('combate: traje desconhecido ' + id);
      h = await ZB.zumbiDoTraje(nome, scene, { sexo: t[2].toUpperCase(), seed: seed + i }); }
    else { const n = /^zumbi\.(\d\d)$/.exec(id); if (!n) throw new Error('combate: id de zumbi ' + id); h = PZ.zumbiPZ(+n[1], scene); }
    umaLuz(h.g); sombras(h.g); h.g.visible = false; TODOS.push(h); out.push(h); }
  return out;
}

// põe um zumbi no quadro: escala do jogo, no chão, no enquadramento (perto) e na lista dos vivos
const poeZumbi = (h, x, z, ry, clip, { vivo = true, longe = false } = {}) => { pose(h, { x, z, ry, clip }); h.g.scale.setScalar(ESC); h.g.visible = true; PZ.apoiar(h, 0);
  if (!longe) quem(h.g); if (vivo) zumbiVivo(x, z); };

const dir = a => ({ x: Math.sin(a), z: Math.cos(a) });
const soma = (p, d, k) => ({ x: p.x + d.x * k, z: p.z + d.z * k });
const angulo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

// p0 = onde ele começa; frente = rumo (rad) de onde os zumbis vêm (ele recua no sentido contrário); leque = quanto cada um vem de lado
export function luta({ zumbis, p0, frente, golpes, leque = [0, .55, -.5, .3, -.35, .7, -.65] }) {
  const G = golpes.slice().sort((a, b) => a.t - b.t).map((g, i) => ({ tipo: 'golpe', ...g, i }));
  G.forEach((g, i) => { g.ini = g.t - IMP; g.fim = g.t + SEGUE; g.clip ??= CLIP[g.tipo][i % CLIP[g.tipo].length];
    if (i && g.ini < G[i - 1].fim - 6) console.error('KIT: GOLPES JUNTOS DEMAIS t=' + g.t + ' (mín ' + (SEGUE + IMP - 6) + ' quadros)');
    g.mata ??= g.tipo !== 'empurra' && !G.some(o => o.z === g.z && o.t > g.t); });
  // metros recuados até ta: ele só não anda enquanto bate
  const recuo = ta => { let d = 0, ult = 0; for (const g of G) { if (ta <= g.ini) break; d += Math.max(0, g.ini - ult) * V_ELE; ult = g.fim; } return d + Math.max(0, ta - ult) * V_ELE; };
  const andou = ta => Math.max(0, recuo(ta));
  const eleEm = ta => soma(p0, dir(frente), -andou(ta));
  const rumo = k => frente + leque[k % leque.length];
  // cada zumbi: ponto do primeiro golpe dele e de onde vem
  const alvo = new Map(); zumbis.forEach((h, k) => { const g = G.find(o => o.z === k), tg = g ? g.t : 1e6 + k * 40; alvo.set(k, { tg, a: rumo(k), p: soma(eleEm(Math.min(tg, 9999)), dir(rumo(k)), g ? GOLPE : 3 + k * .4) }); });
  const zumbiEm = (k, ta) => { const h = zumbis[k], A = alvo.get(k), meus = G.filter(o => o.z === k && ta >= o.t), fase = (k * 7) % 30;
    const olhando = A.a + Math.PI;
    if (!meus.length) {   // vindo: anda até o ponto do golpe
      const t = Math.min(ta, A.tg), falta = Math.max(0, A.tg - t) * V_ZUMBI, p = A.tg > 9999 ? soma(eleEm(ta), dir(A.a), 2.6 + k * .35) : soma(A.p, dir(A.a), falta);
      const c = ['z_walk', 'z_walk2', 'z_walk3'][k % 3]; return poeZumbi(h, p.x, p.z, olhando, [c, (ta + fase) % PZ.clipLen(c), true]); }
    let empurrado = 0; meus.forEach(g => { if (!g.mata && g.tipo !== 'pisa') empurrado += (g.tipo === 'empurra' ? .9 : .35) * sm((ta - g.t) / 10); });
    const g = meus[meus.length - 1], u = ta - g.t, morto = meus.find(o => o.mata);
    if (morto) { const um = ta - morto.t, q = QUEDAS[k % QUEDAS.length], p = soma(A.p, dir(A.a), empurrado + .25 * sm(um / 10));
      const caido = meus.some(o => o.tipo === 'empurra'); const c = caido ? 'z_shovefall' : q, n = PZ.clipLen(c);
      return poeZumbi(h, p.x, p.z, olhando, [c, caido ? n - 1 : Math.min(um, n - 1), false, null, !caido && um < 5 ? ['z_idle', 0, true, 1 - um / 5, 0] : undefined], { vivo: false, longe: um > 60 }); }
    const p = soma(A.p, dir(A.a), empurrado), c = g.tipo === 'empurra' ? 'z_shovefall' : 'z_hit', n = PZ.clipLen(c);
    poeZumbi(h, p.x, p.z, olhando, u < n - 1 || c === 'z_shovefall' ? [c, Math.min(u, n - 1), false] : ['z_idle', (ta + fase) % PZ.clipLen('z_idle'), true], { vivo: c !== 'z_shovefall' }); };

  function quadro(ta, o = {}) {
    const g = G.find(x => ta >= x.ini && ta < x.fim), prox = G.find(x => x.ini > ta), antes = [...G].reverse().find(x => x.fim <= ta);
    let p = eleEm(ta);
    const alvoRy = (g || prox || antes) ? rumo((g || prox || antes).z) : frente;
    const de = antes ? rumo(antes.z) : alvoRy, t0vira = antes ? antes.fim : 0, ry = g ? rumo(g.z) : de + angulo(de, alvoRy) * sm((ta - t0vira) / 10);
    const passoQ = () => { const n = PZ.clipLen('s_walk') - 1; return ((n - (andou(ta) / (1.35 / 30)) % n) + n) % n; };   // andar ao contrário = recuar de frente
    if (g) {
      if (g.tipo === 'pisa') { const A = alvo.get(g.z), w = sm((ta - g.ini + 4) / 8) * sm((g.fim - ta) / 8), perto = soma(A.p, dir(A.a), .2); p = { x: p.x + (perto.x - p.x) * w, z: p.z + (perto.z - p.z) * w }; }
      const n = PZ.clipLen(g.clip), q = Math.min(n - 1, ta - g.ini), ent = sm((ta - g.ini) / 5);
      ele(p, ry, g.clip, q, { loop: false, mix: ent < 1 ? ['s_walk', passoQ(), true, 1 - ent, 0] : undefined }); }
    else { const sai = antes ? sm((ta - antes.fim) / 7) : 1;
      ele(p, ry, 's_walk', passoQ(), { mix: sai < 1 ? [antes.clip, Math.min(PZ.clipLen(antes.clip) - 1, ta - antes.ini), false, 1 - sai, 0] : undefined }); }
    zumbis.forEach((_, k) => zumbiEm(k, ta));
    const t0 = o.t0 || 0;
    if (o.sons !== false) G.forEach(x => { const q = x.t - t0; if (q < 0 || (o.len && q >= o.len)) return; const h = zumbis[x.z];
      som('batSwing', { q: Math.max(0, q - 4), causa: malhaDaMao('R') || 'S', motivo: 'a arma corta o ar', db: -20 }); som(o.impacto || 'bathit', { q, causa: h.g, motivo: 'o golpe acerta o zumbi', db: -15 }); });
    return { p, ry };
  }
  return { quadro, eleEm, golpes: G, fim: G.length ? G[G.length - 1].fim : 0 };
}

// horda de fundo: cada um anda de `de` até `ate` a partir do quadro t0 e, chegando, bate (cerca, porta, janela) ou fica rondando
export function fundo(zumbis, ta, rotas, { bate = 'z_fenceclaw', vel = V_ZUMBI } = {}) {
  zumbis.forEach((h, k) => { const r = rotas[k % rotas.length], L = Math.hypot(r.ate.x - r.de.x, r.ate.z - r.de.z) || 1, d = Math.max(0, ta - (r.t0 || 0)) * vel, f = Math.min(1, d / L);
    const chegou = f >= 1, c = chegou ? (r.bate || bate) : ['z_walk', 'z_walk2', 'z_walk3'][k % 3], ry = Math.atan2(r.ate.x - r.de.x, r.ate.z - r.de.z);
    poeZumbi(h, r.de.x + (r.ate.x - r.de.x) * f, r.de.z + (r.ate.z - r.de.z) * f, ry, [c, (ta + k * 11) % Math.max(2, PZ.clipLen(c) - 1), true], { longe: true }); });
}
