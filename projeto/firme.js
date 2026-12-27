// firme.js (24/12, EP64, Bruno: "cabeça e braços muito soltos e bugados") — CORPO FIRME: a pose final de cabeça, tronco e braços é a do clipe do
// jogo, sem os empurrões automáticos do kit (olhar, mão longe do rosto, tronco dobrado até o alvo), que somados viravam o braço até 107° num quadro
// e a cabeça a 93° do corpo. Ficam do kit só as pernas (pé preso no chão). Por cima do clipe entra uma coisa: a mão chega ao alvo no contato, por um
// deslocamento fixo com rampa longa. O alvo tem de estar perto de onde a mão do clipe cai (≤ 22 cm; maoEm): longe = mover o corpo ou o objeto.
// Uso no episódio:  import { firme, contatos } from './firme.js'; firme({ s_lootmid: 3, s_lootlow: 3 });   // uma vez; número = média de ±n quadros no clipe
//                   em cada quadro: contatos([{ q, clip, mao, alvo, antes: 14, fica: 3, depois: 12 }], lf)
import { THREE, PZ, S, U } from './engine.js';
import { ik, gira } from './empunhar.js';
import MODELS from './assets/pz/models.js';
import { aposPose, maoEm, remostra } from './tomada.js';
const sm = t => { t = U.clamp(t); return t * t * (3 - 2 * t); }, PERNA = /Thigh|Calf|Foot|Toe/, _a = new THREE.Vector3(), wp = (B, n) => new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld), wq = b => b.getWorldQuaternion(new THREE.Quaternion());
let CT = [], CAB = [], LF = 0, DENTRO = false; const AVISO = new Set();
export function contatos(l, lf) { CT = l; LF = lf; }
// cabeça: UM desvio pequeno e lento por cima do clipe, nunca grudado no alvo. cabeca([{ de, ate, alvo, max: graus, cima: graus, rampa: 16 }]) por quadro
export function cabeca(l) { CAB = l; }
// MÃO QUE SEGURA (Bruno 25/12, EP65: "revise as animações do personagem, principalmente ao manusear a panela"): a palma fica num ponto fixo do mundo (a alça), seja qual for o
// clipe, com o punho e os dedos de um clipe de pegada do jogo. prende([{ mao, alvo: Vector3 da palma, w: 0..1, pega: 's_fillpot' }]) em cada quadro; [] solta
let PR = []; const PEGA = {}; export function prende(l) { PR = l; }
const pegada = (h, n) => { if (PEGA[n]) return PEGA[n]; const c = h.clip, pc = h.posClip, B = h.pz.bones, r = {}; DENTRO = true; h.posClip = null; h.clip = [n, 0, false]; PZ.sync(h);
  const y = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), h.g.rotation.y).invert(); for (const L of ['L', 'R']) r[L] = { q: y.clone().multiply(wq(B['Bip01_' + L + '_Hand'])), d: Object.keys(B).filter(k => k.startsWith('Bip01_' + L + '_Finger')).map(k => [k, B[k].quaternion.clone()]) };
  h.clip = c; PZ.sync(h); h.posClip = pc; DENTRO = false; return PEGA[n] = r; };
const leva = (B, L, T) => { const hb = B['Bip01_' + L + '_Hand'], om = wp(B, 'Bip01_' + L + '_UpperArm'), co = wp(B, 'Bip01_' + L + '_Forearm'), h0 = wp(B, hb.name), R = om.distanceTo(co) + co.distanceTo(h0), r0 = Math.max(.93 * R, h0.distanceTo(om)), rm = Math.max(.985 * R, r0 + .002), r = T.distanceTo(om);
  // alcance macio: o braço que chega a ficar reto dobra o cotovelo 10–12° num quadro só; perto do limite a mão desacelera (até 98,5% do braço)
  if (r > r0) T.sub(om).multiplyScalar((r0 + (rm - r0) * (1 - Math.exp(-(r - r0) / (rm - r0)))) / r).add(om);
  ik(B, L, T, co.sub(om)); };
const pesa = c => sm((LF - (c.q - (c.antes ?? 14))) / (c.antes ?? 14)) * sm((c.q + (c.fica ?? 3) + (c.depois ?? 12) - LF) / (c.depois ?? 12));
// item na mão: o osso do item (Prop1/Prop2) tem movimento próprio no clipe e, com o punho amortecido, o cabo se soltava até 5 cm dos dedos. A origem da
// malha (o cabo) fica sempre entre os dedos; o giro continua o do clipe. firme(suave, amp, ['item', ...]) diz quais
let PRESOS = []; const PALMA = new THREE.Vector3(.062, 0, 0);
const segura = h => { for (const [p, l] of [['Bip01_Prop1', 'R'], ['Bip01_Prop2', 'L']]) for (const g of h.pz.bones[p].children) { if (!PRESOS.includes(g.userData.maoItem)) continue;
  const me = g.children[0], b = me.userData.base0 ??= me.position.clone(), q0 = g.userData.giro0 ??= g.quaternion.clone(); g.quaternion.copy(q0); g.updateMatrixWorld(true);
  // perto do chão o item fica de pé entre os dedos (o clipe o virava para baixo e ele entrava no solo)
  const alt = wp(h.pz.bones, 'Bip01_' + l + '_Hand').y - h.g.position.y, w = sm((.55 - alt) / .22), G = wq(g), pe = G.clone().premultiply(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0).applyQuaternion(G), new THREE.Vector3(0, 1, 0)));
  g.quaternion.multiply(G.clone().invert().multiply(G.clone().slerp(pe, w))); g.updateMatrixWorld(true); me.position.copy(g.worldToLocal(h.pz.bones['Bip01_' + l + '_Hand'].localToWorld(PALMA.clone()))).add(b); me.updateMatrixWorld(true); } };
const pose = h => { if (DENTRO || h !== S || !h.clip) return; const PEGAS = {}; for (const p of PR) PEGAS[p.pega || 's_fillpot'] = pegada(h, p.pega || 's_fillpot'); const B = h.pz.bones, G = [];
  for (const n in B) if (PERNA.test(n)) G.push([B[n], B[n].quaternion.clone(), B[n].position.clone()]);
  const pc = h.posClip; DENTRO = true; h.posClip = null; try { PZ.sync(h); } finally { h.posClip = pc; DENTRO = false; }
  for (const [b, q, p] of G) { b.quaternion.copy(q); b.position.copy(p); } for (const b of h.pz.order) if (PERNA.test(b.name)) { b.updateMatrix(); b.matrixWorld.multiplyMatrices(b.parent.matrixWorld, b.matrix); }
  for (const c of CAB) { const ra = c.rampa ?? 16, w = sm((LF - c.de) / ra) * sm((c.ate - LF) / ra); if (w <= .001) continue; const b = B.Bip01_Head, e = b.matrixWorld.elements, rosto = Math.atan2(e[8], e[10]);
    if (c.alvo) { const p = wp(B, 'Bip01_Head'), dx = c.alvo.x - p.x, dz = c.alvo.z - p.z, m = (c.max ?? 20) * Math.PI / 180, t = Math.atan2(dx, dz) - rosto, a = Math.atan2(Math.sin(t), Math.cos(t));   // chega ao limite aos poucos e volta a zero quando o alvo passa para as costas
      const y = m * Math.tanh(a / m) * sm((Math.PI - Math.abs(a)) / .8); gira(b, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), y * w)); }
    if (c.cima) gira(b, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.cos(rosto), 0, -Math.sin(rosto)), -c.cima * Math.PI / 180 * w)); }
  for (const c of CT) { const w = pesa(c); if (w <= .001) continue; const L = c.mao, nat = maoEm(c.clip, h.g.position, h.g.rotation.y, L); if (!nat) continue; const d = _a.copy(c.alvo).sub(nat);
    if (d.length() > .22 && !AVISO.has(c.clip + L + c.q)) { AVISO.add(c.clip + L + c.q); console.warn('FIRME: alvo longe da mão', c.clip, d.length().toFixed(2), 'm'); }
    const hb = B['Bip01_' + L + '_Hand'], q0 = wq(hb), T = wp(B, hb.name).addScaledVector(d, w);
    leva(B, L, T);
    gira(hb, q0.multiply(wq(hb).invert())); }
  for (const p of PR) { if (!(p.w > .001)) continue; const L = p.mao, g = PEGAS[p.pega || 's_fillpot'][L], hb = B['Bip01_' + L + '_Hand'], q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), h.g.rotation.y).multiply(g.q);
    const q1 = wq(hb).slerp(q, p.w); gira(hb, q1.clone().multiply(wq(hb).invert())); for (const [k, d] of g.d) { B[k].quaternion.slerp(d, p.w); B[k].updateMatrix(); } hb.children.forEach(x => x.updateMatrixWorld(true));
    for (let n = 0; n < 2; n++) { const pal = wp(B, hb.name).add(wp(B, 'Bip01_' + L + '_Finger1')).multiplyScalar(.5), T = wp(B, hb.name).addScaledVector(pal.negate().add(p.alvo), n ? sm((p.w - .6) / .4) : p.w); leva(B, L, T); gira(hb, q1.clone().multiply(wq(hb).invert())); }
    const falta = wp(B, hb.name).add(wp(B, 'Bip01_' + L + '_Finger1')).multiplyScalar(.5).distanceTo(p.alvo); if (p.w > .98 && falta > .05 && !AVISO.has('prende' + L + LF)) { AVISO.add('prende' + L + LF); console.warn('FIRME: a mão não alcança a pegada', L, 'quadro', LF, falta.toFixed(2), 'm', 'em x', p.alvo.x.toFixed(1), 'z', p.alvo.z.toFixed(1)); } }
  segura(h); remostra(h); };
// punho: a mão do jogo rodopia ao mexer nas coisas (até 41° num quadro): o giro dela em volta da média do clipe fica em `amp`.
// O clipe é trocado na memória da página (não por AJUSTE_CLIP): na passagem de um clipe para outro o motor lê o clipe cru, e o punho saltava até 70° no quadro da troca
const FEITO = new Set(), QN = () => new THREE.Quaternion();
const mediaQ = (r, i, n) => { const nr = r.length / 4, c = QN().fromArray(r, i * 4), a = QN(), q = QN().set(0, 0, 0, 0);
  for (let k = -n; k <= n; k++) { const w = n + 1 - Math.abs(k); a.fromArray(r, Math.max(0, Math.min(nr - 1, i + k)) * 4); const s = a.dot(c) < 0 ? -w : w; q.set(q.x + a.x * s, q.y + a.y * s, q.z + a.z * s, q.w + a.w * s); } return q.normalize(); };
function trata(nome, n, amp) { const c = MODELS.clips[nome]; if (!c || FEITO.has(nome)) return; FEITO.add(nome); const b = {};
  for (const o in c.b) { const d = c.b[o], nr = d.r.length / 4, nt = d.t.length / 3, r = d.r.slice(), t = d.t.slice();
    if (n) { for (let i = 1; i < nr - 1; i++) mediaQ(d.r, i, n).toArray(r, i * 4);
      for (let i = 1; i < nt - 1; i++) for (let e = 0; e < 3; e++) { let s = 0, p = 0; for (let k = -n; k <= n; k++) { const w = n + 1 - Math.abs(k); s += d.t[Math.max(0, Math.min(nt - 1, i + k)) * 3 + e] * w; p += w; } t[i * 3 + e] = s / p; } }
    if (amp && /_[LR]_Hand$/.test(o)) { const m = mediaQ(r, nr >> 1, nr); for (let i = 0; i < nr; i++) { const q = QN().fromArray(r, i * 4); if (q.dot(m) < 0) q.set(-q.x, -q.y, -q.z, -q.w); m.clone().slerp(q, amp).toArray(r, i * 4); } }
    b[o] = { ...d, r, t }; }
  MODELS.clips[nome] = { ...c, b }; }
export function firme(suave = {}, amp = {}, itens = []) { PRESOS = itens; for (const n in { ...suave, ...amp }) { if (!MODELS.clips[n]) throw new Error('firme: carregar o clipe antes: ' + n); trata(n, suave[n] || 0, amp[n]); } aposPose(pose); }
