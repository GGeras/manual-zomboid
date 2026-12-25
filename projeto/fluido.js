// fluido.js (Bruno 22/12: "animações mais fluidas nas transições", "uso múltiplo delas", "em tempo real") — a lógica de EMENDA entre animações.
// Só contas sobre os clipes e os dados do jogo; quem posa é o seq() de tomada.js. Nada aqui guarda estado entre quadros.
// Dados: assets/pz/transicoes.json (AnimSets do jogo: pontes, mistura, gestos de quem está parado) e assets/pz/fluidez.json (postura medida).
//   ehAndar(clip)            clipe de andar ou correr em laço (as pontes s_idletorun, s_runtostop não contam)
//   ponte(a, b)              clipe de passagem do jogo entre a e b: { clipe, tipo: 'jogo' | 'postura' } ou null
//   fase(a, qa, b)           quadro de b com a pose e o movimento mais parecidos com a no quadro qa (o pé que está à frente continua à frente)
//   emendas(R, aviso)        põe as pontes na lista de trechos do seq
//   gestosDe(estado)         gestos do jogo para quem está parado, na ordem em que o jogo escolhe (IsoPlayer.onIdlePerformFidgets)
import { PZ } from './engine.js';
const ler = u => fetch(u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
export const [TR, FLU] = await Promise.all([ler('./assets/pz/transicoes.json'), ler('./assets/pz/fluidez.json')]);
if (!TR || !FLU) console.error('KIT: sem assets/pz/transicoes.json ou fluidez.json (rode ferramentas/dados_jogo/transicoes.py e pipeline/medir_fluidez.mjs)');

export const ehAndar = c => /walk|run|sprint/.test(c) && !/to(walk|run|sprint|stop|aim|idle|sneak)/.test(c);
const FIM = c => (FLU && FLU[c] && FLU[c][1]) || 'pe', INI = c => (FLU && FLU[c] && FLU[c][0]) || 'pe', tem = c => !!PZ.MODELS.clips[c];
// arma no nome do clipe → sufixo dos clipes de sentar e levantar do jogo com a mesma arma na mão
const ARMA = c => /heavy/.test(c) ? 'heavy' : /bat|spear|2h|2hand/.test(c) ? '2h' : /handgun|hgun/.test(c) ? 'hgun' : /rifle|shotgun|sgun/.test(c) ? 'rifle' : '';
const CAMA = /asleep|awake|bed/, CAD = { heavy: '_2hheavy', '2h': '_2hand', hgun: '_hgun', rifle: '_rifle', '': '' };
const passagem = (a, b) => { const de = FIM(a), para = INI(b), ar = ARMA(b) || ARMA(a), k = de + '>' + para; if (de === para) return [];
  if (CAMA.test(a) && para === 'pe') return ['s_getoutbed']; if (CAMA.test(b) && de === 'pe') return ['s_getinbed'];
  const chao = ar ? '_' + ar : '';
  return { 'pe>sentado': ['s_sitground_in' + chao, 's_sitground_in'], 'sentado>pe': ['s_sitground_out' + chao, 's_sitground_out'],
    'pe>cadeira': ['s_seated_sitdown' + CAD[ar].replace('2hheavy', '2heavy'), 's_sitdown'], 'cadeira>pe': ['s_seated_standup' + CAD[ar], 's_seated_standup'],
    'deitado>pe': ['s_getup_back', 's_getup_front'], 'pe>joelhos': ['z_idleto_onknees'], 'joelhos>pe': ['z_onknees_toidle'] }[k] || []; };
// andar ↔ parado fica só na mistura, como no jogo: s_idletowalk e s_walktostop foram medidos (22/12, ep900 T0) e o tranco p95 subiu de 3,0 para 4,1 cm/quadro²
// as posturas que não se misturam (agachado ↔ em pé o próprio jogo resolve só com a mistura)
const DURA = p => /sentado|cadeira|deitado|joelhos/.test(p);
export const mudaPostura = (a, b) => FIM(a) !== INI(b) && (DURA(FIM(a)) || DURA(INI(b)));
export const nomesDePonte = nomes => { const out = new Set(), P = (TR && TR.pontes) || {}, N = [...nomes];
  for (const a of N) for (const b of N) { const p = P[a + '>' + b]; if (p) out.add(p.clipe); else if (a !== b && mudaPostura(a, b)) passagem(a, b).forEach(c => FLU[c] && out.add(c)); } return [...out]; };
export function ponte(a, b) { if (a === b || !TR) return null; const p = TR.pontes[a + '>' + b]; if (p && tem(p.clipe)) return { clipe: p.clipe, tipo: 'jogo' };
  if (!mudaPostura(a, b)) return null; const L = passagem(a, b).filter(tem); if (!L.length) return null;
  // levantar: de costas ou de bruços, o que começa mais perto da pose em que ele está
  if (/getup/.test(L[0])) { const n = PZ.clipLen(a) - 1; L.sort((x, y) => dist(a, n, x, 0) - dist(a, n, y, 0)); } return { clipe: L[0], tipo: 'postura' }; }

// ---------- distância entre duas poses (grau, pesada: perna e coxa mandam; braço e coluna desempatam) ----------
const PESO = { Bip01_L_Thigh: 1.6, Bip01_R_Thigh: 1.6, Bip01_L_Calf: 1.2, Bip01_R_Calf: 1.2, Bip01_L_Foot: .4, Bip01_R_Foot: .4, Bip01_Spine: .6, Bip01_Spine1: .6, Bip01_L_UpperArm: .7, Bip01_R_UpperArm: .7, Bip01_L_Forearm: .4, Bip01_R_Forearm: .4 };
const qEm = (c, osso, f) => { const r = c.b[osso] && c.b[osso].r; if (!r || !r.length) return null; const n = r.length / 4, i = Math.max(0, Math.min(n - 1, Math.round(f))) * 4; return [r[i], r[i + 1], r[i + 2], r[i + 3]]; };
const angQ = (a, b) => 2 * Math.acos(Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]))) * 57.3;
const mulI = (a, b) => [-a[3] * b[0] * -1 - a[0] * b[3] - (a[1] * b[2] - a[2] * b[1]), a[3] * b[1] - a[1] * b[3] - (a[2] * b[0] - a[0] * b[2]), a[3] * b[2] - a[2] * b[3] - (a[0] * b[1] - a[1] * b[0]), a[3] * b[3] + a[0] * b[0] + a[1] * b[1] + a[2] * b[2]];   // a⁻¹·b
export function dist(a, fa, b, fb) { const A = PZ.MODELS.clips[a], B = PZ.MODELS.clips[b]; if (!A || !B) return 1e9; const nA = A.n - 1, nB = B.n - 1; let s = 0, w = 0;
  const pa = fa + 2 <= nA ? [fa, fa + 2] : [fa - 2, fa], pb = fb + 2 <= nB ? [fb, fb + 2] : [fb - 2, fb];   // a direção do movimento conta junto
  for (const o in PESO) { const x = qEm(A, o, fa), y = qEm(B, o, fb); if (!x || !y) continue; s += PESO[o] * angQ(x, y); w += PESO[o];
    s += PESO[o] * 1.5 * angQ(mulI(qEm(A, o, pa[0]), qEm(A, o, pa[1])), mulI(qEm(B, o, pb[0]), qEm(B, o, pb[1]))); } return w ? s / w : 1e9; }
const FASE = new Map();
export function fase(a, qa, b) { const k = a + '|' + Math.round(qa) + '|' + b; if (FASE.has(k)) return FASE.get(k); const n = PZ.clipLen(b) - 1; let m = 1e9, q = 0;
  for (let f = 0; f < n; f++) { const d = dist(a, qa, b, f); if (d < m) { m = d; q = f; } } const r = { q, d: m }; FASE.set(k, r); return r; }
const mod = (x, n) => ((x % n) + n) % n;

// ---------- pontes na lista de trechos ----------
// s = { t0, tq, clip, op, loop }. A ponte ocupa o fim do trecho de antes: sair andando começa antes do 1º passo, frear começa com a freada, sentar e
// levantar acabam quando a ação começa. Sem espaço: ponte do jogo fica de fora (a mistura resolve); postura sem passagem é avisada
export function emendas(R, aviso = () => {}) { const out = [];
  R.forEach((s, i) => { const a = out[out.length - 1]; if (!a || s.op.seca || a.op.ponte) { out.push(s); return; } const p = ponte(a.clip, s.clip), nx = R[i + 1];
    if (!p) { if (mudaPostura(a.clip, s.clip)) aviso('MUDA DE POSTURA SEM PASSAGEM', a.clip + ' (' + FIM(a.clip) + ') → ' + s.clip + ' (' + INI(s.clip) + ')'); out.push(s); return; }
    const n = PZ.clipLen(p.clipe) - 1, tq = s.tq ?? s.t0, para = ehAndar(a.clip) && !ehAndar(s.clip), sai = !ehAndar(a.clip) && ehAndar(s.clip);
    const ini = a.t0 + 8, folgaFim = nx ? nx.t0 - 10 : 1e9; let vel = p.tipo === 'postura' ? .9 : 1, d = Math.ceil(n / vel), t = para ? tq - 8 : sai ? tq - d + 6 : tq - d;
    if (para) { if (t + d > folgaFim) d = folgaFim - t; } else if (t < ini) { d -= ini - t; t = ini; }
    if (p.tipo === 'jogo' ? d < n / 1.7 : d < n / 1.5) { if (p.tipo === 'postura') aviso('MUDA DE POSTURA SEM TEMPO', a.clip + ' → ' + s.clip + ': a passagem ' + p.clipe + ' pede ' + Math.ceil(n / 1.5) + ' quadros livres antes'); else { out.push(s); return; } d = Math.max(8, d); }
    vel = n / d; const mis = Math.max(5, Math.min(8, Math.floor(d / 2)));
    out.push({ t0: t, tq: t, clip: p.clipe, acao: s.acao && !para ? s.acao : a.acao, op: { vel, q0: 0, ponte: true, mis }, loop: false });
    out.push({ ...s, tq, t0: Math.max(t + d - mis, t + 4), op: { ...s.op, mis: Math.max(6, mis) } }); });
  return out; }

// ---------- fase da passada ----------
// S(l) = chão percorrido até o quadro l da tomada; V = chão por quadro do clipe. A passada entra na pose do trecho de antes e chega na pose do trecho
// seguinte: o que falta de fase se espalha pelo caminho (no máximo 10% da passada: não se vê). Devolve o quadro do clipe em l
export function passada(L, j, S, V, qDe) { const s = L[j], N = PZ.clipLen(s.clip) - 1, a = L[j - 1], b = L[j + 1], at = t => S[Math.max(0, Math.min(S.length - 1, Math.round(t)))];
  const s0 = at(s.t0), fim = b ? b.t0 : S.length - 1, D = (at(fim) - s0) / V; let q0 = a ? fase(a.clip, a.loop ? mod(qDe(a, s.t0), PZ.clipLen(a.clip) - 1) : qDe(a, s.t0), s.clip).q : null, k = 1;
  const alvo = b && !ehAndar(b.clip) ? fase(b.clip, b.op.q0 || 0, s.clip).q : null;
  if (q0 == null) q0 = alvo != null ? mod(alvo - D, N) : 0; else if (alvo != null && D > N * .5) { const falta = mod(alvo - q0 - D + N / 2, N) - N / 2; k = 1 + Math.max(-.1, Math.min(.1, falta / D)); }
  return l => q0 + (at(l) - s0) / V * k; }

// ---------- gestos de quem está parado (IsoPlayer.onIdlePerformFidgets, B42) ----------
// estado = { frio, calor, doente, exausto, sono: true, ferido: { cabeca, bracoE, bracoD, maoE, maoD, pernaE, pernaD, tronco: true | 'sangra' }, arma, zumbi }
// arma = condição Weapon do AnimSet: '' | '1handed' | '2handed' | 'heavy' | 'handgun' | 'firearm' | 'spear'. Zumbi à vista: o jogo não faz gesto nenhum
const DOR = { cabeca: ['WipeHead', 'PainHead1', 'PainHead2'], bracoE: ['WipeArmL', 'PainArmL'], bracoD: ['WipeArmR', 'PainArmR'], maoE: [null, 'PainHandL'], maoD: [null, 'PainHandR'], pernaE: ['WipeLegL', 'PainLegL'], pernaD: ['WipeLegR', 'PainLegR'], tronco: ['WipeTorso1', 'PainTorso'] };
export function gestosDe(e = {}) { if (e.zumbi || !TR) return []; const g = []; if (e.frio) g.push('Shiver'); if (e.calor) g.push('WipeBrow'); if (e.doente) g.push('Cough', 'Sneeze1', 'Sneeze2'); if (e.exausto) g.push('WipeBrow', 'BentDouble'); if (e.sono) g.push('Yawn', 'TiredStretch');
  for (const [p, v] of Object.entries(e.ferido || {})) if (v && DOR[p]) { if (v === 'sangra' && DOR[p][0]) g.push(DOR[p][0]); g.push(...DOR[p].slice(1)); }
  if (!g.length) g.push(...(e.arma ? ['1', '2', '3', '4'] : ['ShiftWeight', '2', 'BridgeNose', '3', 'PullAtColar', '1', 'ChewNails', '4']));
  return [...new Set(g)].map(n => { const t = TR.gestos[n] || {}; return t[e.arma || ''] || (e.arma ? null : t['']); }).filter(Boolean); }
