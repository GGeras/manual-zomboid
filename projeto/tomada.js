// tomada.js — KIT ÚNICO DE CENA (Bruno, 20/12: "ANIMAÇÕES CERTAS, NA POSIÇÃO CERTA E SEGURANDO O ITEM CERTO").
// Por que existe: cada episódio reescrevia o próprio kit (voo, ele, atua, poe, apoia, naMao, hora, cabe, parou, rotaS...) e o conserto de um
// não chegava ao próximo; os mesmos erros voltaram por 20+ episódios. Daqui em diante o episódio só dá LUGAR, PONTOS, ALVOS e TEMPOS (presos à
// palavra); clipe, mão no alvo, item da mão, hora/sol/lampião, enquadramento, som e o que os portões leem saem daqui.
// Regras: canal/regras-de-cena.md (C1–C9, L1–L12, P2–P13, O*, A6–A7, K5). Contrato com portões e build: window.__tomada, __cercas, __plantas,
// __SONS (por quadro); console 'KIT: ...' = recusa (o inspect trata como ERRO).
// Sem estado entre quadros (o __seek é acesso aleatório): o que suaviza (enquadra) sai de um ENSAIO por tomada, calculado uma vez e guardado.
//
// API (todas as funções valem dentro da tomada que rodar() está executando):
//   rodar(TOMADAS, { antes(f, k), depois(f, k) })       ep3d.run + kit (zera o quadro, roda a tomada, enquadra, luz, plantas, mãos, publica)
//   palavra(i, 'texto')                                 quadro LOCAL da tomada i em que a voz chega à palavra (PAL da voz; a mesma regra do cfg)
//   cabe(t, clip, len, vel = .8)                        quadro de início para o gesto terminar ≥ 3 quadros antes do corte
//   prepara(...acoes|clipes)                            carrega os clipes das ações (acao-clipe.json) antes de posar
//   faz(acao, { alvo })                                 { clip, clipes, prop1, prop2, som } da ação do jogo (variante Low/Mid/High pela altura do alvo)
//   encosta(clip, alvo, { ry, lados, mao, livre, ry0 }) { p, ry, alvo }: posição/giro para a mão de contato (contato.json) cair no alvo (±20 cm de altura: o IK fecha)
//   maoEm(clip, p, ry, mao)                             ponto do mundo em que a mão de contato fica (raiz em p, giro ry) — alvo natural
//   seq(lf, f, p, ry, [[t0, 'clip'|'Acao:x', { vel, loop, q0, ate, acao, alvo, mao, volta, mis }], ...], { de, misDe })
//                                                       toda troca por mistura de 8 quadros; emote vira o rosto para a câmera (±45°)
//   ele(p, ry, clip, q, { loop, mix, up, acao })        pose crua (só para o que seq() não cobre); recusa clipe fora da ação declarada
//   maos({ R: item|null, L: item|null }, [ { q, mao, pega|larga, onde } ])   item de cada mão (malha de mão do jogo), por evento
//   chao(...itens)                                      itens declarados no chão neste quadro (portão: mesma peça na mão e no chão)
//   hora(h0, h1 = h0)                                   relógio do jogo na tomada (sol, cor, sombra, lampião); recusa hora que volta
//   lampiao(obj, { forca, desde })   fonte(obj)         registra o lampião do lugar (acende sozinho a partir de `desde`, 18,6 h) / outra fonte acesa
//   poe(g, p, ry, clip, f, { acao, loop })              bicho do jogo: fora da cerca, sem planta na pegada, marca o bicho da ação
//   quem(obj|Vector3, ...)                              o que tem de aparecer inteiro neste quadro, além do personagem
//   som(id, { causa, motivo, db, q })                   som no quadro do evento (q = quadro local); causa = objeto/'S' visível no quadro
//   cenario(raiz)                                       monta __cercas e __plantas do lugar (uma vez)
//   expr({ olha, peso, respira })                       camada de expressão (sempre ligada): troca o olhar automático neste quadro
//   PLANO.fechado/medio/aberto/geral                    alturas de câmera (h do camOn) a × 1,41: o corte sempre muda o plano (G2/D3)
import { THREE, PZ, pose, S, scene, cam, setCam, prop, U, ground } from './engine.js';
import { run } from './ep3d.js';
import { luzDoJogo } from './cenarios.js';
import { WALL_H } from './tiles.js';
// FIDELIDADE AO JOGO (Bruno 21/12) — liga só nos episódios do kit (≥ 60); os publicados e a Sandbox seguem como estão:
//   ESCALA: personagem, bicho e item na escala do jogo (ModelScale 1,5: corpo 1,47 = 0,60 do andar); a câmera aproxima 1/ESC (o personagem fica do
//     mesmo tamanho na tela e o mundo de desenho 29% maior em volta). Item e bicho sem escala própria (razão linear do jogo, V10).
//   SOMBRA: a mancha elíptica do jogo (IsoGameCharacter.calculateShadowParams: 0,45 de lado, frente/trás pelos pés e cabeça, × 1,35; opacidade
//     0,66 × luz do ladrilho) sob personagem e bicho; a sombra pintada dos desenhos nunca sai (tiles.js); a de sol fica suave (chão ≥ 0,75).
//   LUZ: a tabela do jogo por hora e estação (luzDoJogo, assets/pz/luz_do_jogo.json); noite ~15% do dia, cinza; fonte com raio e força do script do item.
window.__JOGO = true;
import { ik, gira } from './empunhar.js';
const { clamp, lerp, face } = U;
export const sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const CAMV = Math.PI / 4;   // rumo em que o personagem encara a câmera (a câmera olha de +x+z)
// gesto: o corpo gira até ficar a ≤ 30° da câmera (21/12: com 45° a cabeça do clipe ficava a 50°, no limite do portão ROSTO DE COSTAS NO GESTO)
const GIRO_GESTO = Math.PI / 6;
// rumo em que seq() deixa o corpo depois de um gesto (até 45° da câmera): a tomada seguinte que entra por mistura começa dele (seq o.ryDe)
export const rostoParaCamera = ry => { const d0 = Math.atan2(Math.sin(CAMV - ry), Math.cos(CAMV - ry)); return ry + Math.sign(d0) * Math.max(0, Math.abs(d0) - GIRO_GESTO); };
const ang = a => Math.atan2(Math.sin(a), Math.cos(a));
const kit = (...m) => { if (!ENSAIO) console.error('KIT: ' + m.join(' ')); };

// ---------- dados: decupagem do episódio, mapa ação → clipe, contato da mão, tamanho do jogo ----------
const ler = u => fetch(u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
const NN = (location.pathname.match(/ep(\d+)\.html/) || [])[1];
const [DEC, ACAO, CONT, TAMJ, LUZJ] = await Promise.all([ler(`./ep${NN}.tomadas.json`), ler('../referencias/dados-do-jogo/acao-clipe.json'),
  ler('./assets/pz/contato.json'), ler('./assets/pz/tamanho_jogo.json'), ler('./assets/pz/luz_do_jogo.json')]);
if (!LUZJ) console.error('KIT: sem assets/pz/luz_do_jogo.json (rode pipeline/pz/luz_do_jogo.py)');
// fator da escala do jogo: 1,5 / escala do motor (≈ 0,773). contato.json é medido nesta escala (medir_contato.mjs grava _escala)
export const ESC = PZ.fatorJogo();
// item: tamanho_jogo.json está na referência 1,94 (malha × scale do model × 1,94); no jogo o item sai em malha × scale × 1,5 → × TAM_K.
// O item da mão já sai assim (preso ao osso do corpo na escala 1,5 do jogo); o do chão e o do mapa levam TAM_K.
export const TAM_K = PZ.ESCALA_JOGO / 1.94;
if (CONT && Math.abs((CONT._escala || 1) - ESC) > .002) console.error('KIT: contato.json medido na escala', CONT._escala, '≠', ESC.toFixed(4), '(rode node pipeline/medir_contato.mjs)');
if (!ACAO) console.error('KIT: sem referencias/dados-do-jogo/acao-clipe.json (clipe pela ação desligado)');
if (!CONT) console.error('KIT: sem assets/pz/contato.json (mão no alvo desligada)');
const DECT = k => (DEC && DEC.tomadas || []).find(t => t.T === k) || {};
// tamanho do jogo (maior lado, m) dos itens de mão que ainda não estão no tamanho_jogo.json (medidos pelo pipeline/pz/tamanho_jogo.py, EP60)
const TAM_MAO = { fishingrod_modern: 1.354, fishingrod_crafted: 1.8, largemouthbass_hand_medium: .539, bluegill_hand_little: .191, fishingtrash: .448,
  lantern_hurricane_handleupon: .465 };
// encaixe na mão quando o anexo do jogo é de outro osso (vara: Prop2 −85,274° do jogo, medido no Prop1 no EP49)
const ENCAIXE = { fishingrod_modern: { p: [.0655, -.0649, -.0605], q: [.2025, .1487, .525, .8132] }, fishingrod_crafted: { p: [.0655, -.0649, -.0605], q: [.2025, .1487, .525, .8132] } };
export const tamanho = n => (TAMJ && TAMJ[n]) || TAM_MAO[n] || null;
// PEIXE NO CHÃO (21/12): no jogo o model de chão do peixe sai × comprimento/100 (Fish.lua:192 item:setWorldScale(fishSizeData.length / 100);
// ItemModelRenderer: ModelScript.scale × InventoryItem.worldScale). Devolve o maior lado na referência 1,94 (× TAM_K = escala do jogo);
// cm = comprimento do peixe (o mesmo que dá a XP: 2 por cm)
export const peixeNoChao = (malha, cm) => { const t = tamanho(malha); if (!t) { kit('peixe sem tamanho do jogo', malha); return null; } return t * cm / 100; };

// ---------- estado do quadro (zerado a cada quadro por rodar) ----------
let ENSAIO = false, MEDIR = false, Q = null;
// ---------- pé de apoio travado (20/12, portão DESLIZE do saltos.mjs) ----------
// O motor zera o deslocamento da raiz dos clipes do jogo (s_fishpickup, s_lootlow, s_fishingpickup_trash...) e das misturas: o corpo ficava
// parado e o pé de apoio escorregava 2–7 cm por quadro. O kit mede, uma vez por tomada, os pés em cada quadro (raiz parada) e devolve à raiz o
// que a ponta do pé de apoio (a mais baixa, como o saltos.mjs mede) andou: o pé no chão fica parado, o corpo vai junto, como no jogo. Andar (s_walk)
// fica de fora (o episódio move o corpo). A tomada que entra por mistura (entra_de sem "corte") começa do deslocamento em que a anterior acabou.
const PES = {};   // 'k:len' → [[dx, dz], ...] por quadro local
const novoQuadro = (k, lf, f, len) => ({ T: k, lf, f, len, acao: null, clipes: [], alvo: null, contato: false, mao_osso: null, maos: { R: null, L: null },
  chao_itens: [], quem: [], bicho_acao: null, gesto: false, hora: null, sol: null, enquadra: null });
const ctxT = () => Q || novoQuadro(-1, 0, 0, 1);

// ---------- palavra e tempo ----------
// quadro local da tomada i em que a voz chega à palavra (o corte da tomada fica 3 quadros antes da fala: ep-core C(i) = F[i] − 3)
// Sem PAL: proporção do texto na parte falada (a mesma conta do cfg). Lança erro se a palavra não está na fala.
export function palavra(i, frag) { const E = window.EP, t = (window.TXT || [])[i]; if (!t) throw new Error('KIT: fala ' + i + ' não existe');
  const p = t.indexOf(frag); if (p < 0) throw new Error('KIT: fala ' + i + ' sem "' + frag + '"');
  const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, dur = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i];
  const seg = E.PAL && E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * Math.max(.5, dur - ((E.pausas || [])[i] || 0));
  return Math.round(seg * 30) + 3; }
export const cabe = (t0, clip, len, vel = .8) => Math.max(4, Math.min(t0, len - PZ.clipLen(clip) / vel - 3));

// ---------- ação → clipe ----------
const CLIPES_ACAO = k => { const a = ACAO && ACAO[k]; if (!a) return null; const s = new Set(a.clipes || []); if (a.variante_por_altura) Object.values(a.variante_por_altura).forEach(c => s.add(c)); return s; };
export function faz(acao, o = {}) { const a = ACAO && ACAO[acao]; if (!a) { kit('ação desconhecida', acao); return { clip: null, clipes: new Set() }; }
  let clip = a.clipes[0]; const al = o.alvo && (o.alvo.y ?? (o.alvo.isVector3 ? o.alvo.y : null));
  if (a.variante_por_altura && al != null) clip = al < .55 ? a.variante_por_altura.low : al < 1.3 ? a.variante_por_altura.mid : a.variante_por_altura.high;
  return { clip, clipes: CLIPES_ACAO(acao), prop1: a.prop1, prop2: a.prop2, som: a.som }; }
export function prepara(...l) { const nomes = new Set(); l.flat().forEach(n => { if (ACAO && ACAO[n]) CLIPES_ACAO(n).forEach(c => nomes.add(c)); else nomes.add(n); });
  const p = PZ.addClips(...[...nomes].filter(Boolean)).catch(e => console.error('KIT: clipe ausente', String(e))); window.__TILES.push(p); return p; }
const EMOTE = /^s_(emote|thumbs)/;

// ---------- posição certa: a mão de contato no alvo ----------
const CT = (clip, mao) => { const c = CONT && CONT[clip]; if (!c) return null; if (!mao || c.osso.endsWith(mao + '_Hand')) return c; return c.outra && c.outra.osso.endsWith(mao + '_Hand') ? { ...c.outra, len: c.len } : c; };
const giraXZ = (x, z, ry) => [x * Math.cos(ry) + z * Math.sin(ry), -x * Math.sin(ry) + z * Math.cos(ry)];
export function maoEm(clip, p, ry, mao) { const c = CT(clip, mao); if (!c) return null; const [dx, dz] = giraXZ(c.mao[0], c.mao[2], ry);
  return new THREE.Vector3(p.x + dx, (p.y || 0) + c.mao[1], p.z + dz); }
// lados: giros candidatos; escolhe o que deixa a frente do corpo de perfil/3-4 para a câmera (30°–150°), fora de cerca e de `livre(p) === false`
export function encosta(clip, alvo, o = {}) { const c = CT(clip, o.mao); if (!c) { kit('sem contato medido para', clip); return { p: alvo, ry: o.ry || 0, alvo }; }
  const cand = o.ry != null ? [o.ry] : (o.lados || Array.from({ length: 24 }, (_, i) => i * Math.PI / 12));
  let best = null; for (const ry of cand) { const [dx, dz] = giraXZ(c.mao[0], c.mao[2], ry), p = new THREE.Vector3(alvo.x - dx, 0, alvo.z - dz);
    const d = Math.abs(ang(ry - CAMV)), perfil = d < Math.PI / 6 ? 1 : d > Math.PI * 5 / 6 ? 3 : 0, cerca = (window.__cercas || []).some(b => p.x > b.x0 - .25 && p.x < b.x1 + .25 && p.z > b.z0 - .25 && p.z < b.z1 + .25);
    const s = perfil + (cerca ? 10 : 0) + (o.livre && !o.livre(p) ? 10 : 0) + Math.abs(ang(ry - (o.ry0 ?? ry))) * .1; if (!best || s < best.s) best = { s, p, ry }; }
  if (best.s >= 10) kit('encosta sem lado livre para', clip);
  if (Math.abs(c.mao[1] - (alvo.y ?? c.mao[1])) > .2) kit('alvo fora da altura do clipe', clip, '(mão', c.mao[1].toFixed(2), 'alvo', (+alvo.y).toFixed(2) + ')');
  return { p: best.p, ry: best.ry, alvo }; }
// fecha o resto (≤ 35 cm) com IK na janela de contato do clipe, por cima da animação. A correção é um DESLOCAMENTO fixo (alvo − onde a mão
// do clipe cai no contato, contato.json), com rampa: a mão segue o próprio caminho do clipe, só que deslocada; nunca é presa a um ponto
// (prender e soltar dava salto de 10–13 cm na saída da janela: saltos.mjs, EP60 20/12)
let IKV = null;
const posIK = h => { if (!IKV || IKV.w <= 0) return; const B = h.pz.bones, L = IKV.mao, mao = B['Bip01_' + L + '_Hand'], up = B['Bip01_' + L + '_UpperArm'], fo = B['Bip01_' + L + '_Forearm'];
  const m = new THREE.Vector3().setFromMatrixPosition(mao.matrixWorld), cot = new THREE.Vector3().setFromMatrixPosition(fo.matrixWorld), omb = new THREE.Vector3().setFromMatrixPosition(up.matrixWorld);
  ik(B, L, m.addScaledVector(IKV.delta, IKV.w), cot.sub(omb)); };

// ---------- EXPRESSÃO ALÉM DO JOGO (decisão (g), Bruno 21/12): acabamento automático, sempre ligado, que nunca muda a informação ----------
// Por cima da animação do jogo, no posClip (depois do clipe, antes do desenho), nesta ordem:
//   1. respira: o peito sobe e desce (Spine1/Spine2, ±0,6°, 4 s por ciclo) — o corpo nunca fica congelado entre as ações
//   2. olhar: cabeça e pescoço viram para o alvo da ação (antes do contato), para o item que acabou de pegar (depois) e para a câmera nas falas
//      de conclusão (última tomada, "regra", "resumindo", pergunta ao público); limite: ±60° de lado, 40° para baixo, 26° para cima; só o
//      osso da cabeça (as clavículas são filhas do pescoço); peso ≤ 0,75 (sobra a cabeça do clipe); rampa de 10–12 quadros. Nunca no gesto
//   3. mão no alvo (IK do contato, posIK)
//   4. mão longe do rosto (P19, portão MÃO NO ROSTO): fora de comer, beber, ler e enxugar, a mão fica a ≥ 23 cm do centro da cabeça e o item da
//      mão a ≥ 21,5 cm (IK do braço, até 4 passos, a mão só translada para longe do ponto mais perto: contínuo, sem salto)
// O gesto de fala (emote do jogo nas pausas sem ação) e as reações por palavra-chave saem do seq(). Piscar: o corpo do jogo não tem pálpebra
// nem olho separado (MaleBody: uma textura só), então fica de fora. API: expr({ olha, peso, respira: false }) dentro da tomada; seq(..., { semExpr }).
const LIVRE_ROSTO = /eat|drink|read|newspaper|book|magazine|wipe|brow|cough|sneeze|smok|yawn|pill|bandage|facepalm|scratch/i;
const _qx = new THREE.Quaternion(), _ax2 = new THREE.Vector3(), _hp = new THREE.Vector3(), UPW = new THREE.Vector3(0, 1, 0);
const wpos = (B, n) => new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld);
let FACE = null;   // eixo local do Bip01_Head que aponta para a frente do rosto (achado uma vez, como o saltos.mjs mede)
const eixoRosto = h => { if (FACE) return FACE; const m = h.pz.bones.Bip01_Head.matrixWorld.elements, fw = h.g.getWorldDirection(new THREE.Vector3()); let best = null;
  for (let a = 0; a < 3; a++) for (const sg of [1, -1]) { const x = m[a * 4] * sg, z = m[a * 4 + 2] * sg, n = Math.hypot(x, z); if (n < 1e-6) continue; const d = (x * fw.x + z * fw.z) / n; if (!best || d > best.d) best = { a, s: sg, d }; }
  if (best && best.d > .85 && /idle/.test(String(h.clip && h.clip[0]))) FACE = best; return best && best.d > .5 ? best : null; };
const rosto = (h, F) => { const m = h.pz.bones.Bip01_Head.matrixWorld.elements; return new THREE.Vector3(m[F.a * 4] * F.s, m[F.a * 4 + 1] * F.s, m[F.a * 4 + 2] * F.s).normalize(); };
const respira = h => { const B = h.pz.bones, f = (Q && Q.f) || 0, a = Math.sin(f / 120 * Math.PI * 2) * .0105, fw = h.g.getWorldDirection(new THREE.Vector3());
  _ax2.crossVectors(UPW, fw).normalize(); for (const [n, k] of [['Bip01_Spine1', .6], ['Bip01_Spine2', .4]]) if (B[n]) gira(B[n], _qx.setFromAxisAngle(_ax2, a * k)); };
const olhaPara = (h, alvo, w) => { const F = eixoRosto(h); if (!F || w <= 0) return; const B = h.pz.bones; _hp.setFromMatrixPosition(B.Bip01_Head.matrixWorld);
  const d = alvo.clone().sub(_hp); if (d.lengthSq() < 1e-4) return; d.normalize();
  const fw = h.g.getWorldDirection(new THREE.Vector3()), yB = Math.atan2(fw.x, fw.z), yT = yB + clamp(ang(Math.atan2(d.x, d.z) - yB), -1.05, 1.05), pT = clamp(Math.asin(clamp(d.y, -1, 1)), -.7, .45);
  const f0 = rosto(h, F), dy = ang(yT - Math.atan2(f0.x, f0.z)), dp = pT - Math.asin(clamp(f0.y, -1, 1));
  // só a cabeça: no esqueleto do jogo as clavículas são filhas do Bip01_Neck (girar o pescoço levava os braços junto: mão saía do alvo)
  for (const [n, k] of [['Bip01_Head', 1]]) { const b = B[n]; if (!b) continue; gira(b, _qx.setFromAxisAngle(UPW, dy * k * w));
    const f1 = rosto(h, F); _ax2.set(f1.x, 0, f1.z); if (_ax2.lengthSq() < 1e-6) continue; _ax2.normalize().cross(UPW); gira(b, _qx.setFromAxisAngle(_ax2, dp * k * w)); } };
// vértices do item (amostra de até 160 por malha, guardada) para a distância ao rosto
const AMOSTRA = new WeakMap();
const amostra = g => { let A = AMOSTRA.get(g); if (A) return A; const p = g.attributes.position, st = Math.max(1, Math.floor(p.count / 160)); A = [];
  for (let j = 0; j < p.count; j += st) A.push(new THREE.Vector3().fromBufferAttribute(p, j)); AMOSTRA.set(g, A); return A; };
// empurrão SUAVE (21/12): campo de repulsão contínuo na pose — tamanho = a maior falta (mão 23,5 cm, item 22,5 cm), rumo = média das
// direções pesada pela falta²; 4 passos fixos (sem "parar quando cabe" e sem trocar de ponto mais perto: o que dava salto de 20 cm num quadro)
const _v2 = new THREE.Vector3();
const repulsa = (lado, hc, mao) => { let m = Math.max(0, .235 - mao.distanceTo(hc)); const u = new THREE.Vector3();
  if (m > 0) u.addScaledVector(_v2.copy(mao).sub(hc).normalize(), m * m);
  for (const k in MAO) { if (!k.endsWith('|' + lado)) continue; const M = MAO[k]; if (!vis(M.me)) continue; M.me.updateMatrixWorld(true);
    for (const v of amostra(M.me.geometry)) { const w = _v2.copy(v).applyMatrix4(M.me.matrixWorld), d = w.distanceTo(hc), e = .225 - d; if (e <= 0) continue;
      if (e > m) m = e; u.addScaledVector(w.sub(hc).normalize(), e * e); } }
  return m > 0 && u.lengthSq() > 1e-12 ? u.normalize().multiplyScalar(m) : null; };
const afastaRosto = h => { const c = h.clip; if (!c || LIVRE_ROSTO.test(c[0]) || (c[4] && c[4][3] > .3 && LIVRE_ROSTO.test(c[4][0]))) return; const B = h.pz.bones;
  const hc = B.Bip01_HeadNub ? wpos(B, 'Bip01_Head').add(wpos(B, 'Bip01_HeadNub')).multiplyScalar(.5) : wpos(B, 'Bip01_Head').add(new THREE.Vector3(0, .09, 0));
  for (const L of ['L', 'R']) for (let it = 0; it < 4; it++) { const mao = wpos(B, 'Bip01_' + L + '_Hand'), P = repulsa(L, hc, mao); if (!P) break;
    // a mão só TRANSLADA (o giro dela no mundo volta ao do clipe): o item anda junto, sem girar
    const hb = B['Bip01_' + L + '_Hand'], q0 = hb.getWorldQuaternion(new THREE.Quaternion()), cot = wpos(B, 'Bip01_' + L + '_Forearm'), omb = wpos(B, 'Bip01_' + L + '_UpperArm');
    ik(B, L, mao.add(P), cot.sub(omb)); gira(hb, q0.multiply(hb.getWorldQuaternion(new THREE.Quaternion()).invert())); segue(B, L); } };
const ALVO_CAM = () => _hp.clone().add(new THREE.Vector3(Math.sin(CAMV), .55, Math.cos(CAMV)).multiplyScalar(10));
const resolve = (B, a) => a === 'camera' ? ALVO_CAM() : typeof a === 'string' ? (/^mao[LR]$/.test(a) ? wpos(B, 'Bip01_' + a.slice(3) + '_Hand') : null)
  : a.mix ? (resolve(B, a.mix[0]) || new THREE.Vector3()).lerp(resolve(B, a.mix[1]) || resolve(B, a.mix[0]), a.mix[2]) : a.isVector3 ? a.clone() : a.getWorldPosition ? a.getWorldPosition(new THREE.Vector3()) : null;
// ITEM SEGUE A MÃO (21/12): no esqueleto do jogo Bip01_Prop1/Prop2 são filhos da RAIZ (o clipe anima o osso do item à parte); tudo que o kit
// mexe no braço por cima do clipe (respira, IK do contato, mão longe do rosto) leva o osso do item junto, rígido com a mão (Prop1 = R, Prop2 = L)
const SEG = { L: null, R: null }, _mi = new THREE.Matrix4(), _mw = new THREE.Matrix4();
const marca = B => { for (const L of ['L', 'R']) { const pr = B[L === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1'], m = B['Bip01_' + L + '_Hand']; SEG[L] = pr && m ? { m0: m.matrixWorld.clone(), p0: pr.matrixWorld.clone(), pr, m } : null; } };
const segue = (B, L) => { const S0 = SEG[L]; if (!S0) return; _mw.copy(S0.m.matrixWorld).multiply(_mi.copy(S0.m0).invert()).multiply(S0.p0);
  const pr = S0.pr; pr.matrix.copy(_mi.copy(pr.parent.matrixWorld).invert()).multiply(_mw); pr.matrix.decompose(pr.position, pr.quaternion, pr.scale); pr.matrixWorld.copy(_mw);
  pr.children.forEach(c => c.updateMatrixWorld(true)); };
const posTudo = h => { const T = Q, E = T && T._exprO || {}; marca(h.pz.bones);
  if (E.respira !== false) respira(h);
  const o = T && (T._olharEP || T.olhar); if (o && o.w > 0 && o.alvo) { const B = h.pz.bones; _hp.setFromMatrixPosition(B.Bip01_Head.matrixWorld);
    const p = resolve(B, o.alvo); if (p) olhaPara(h, p, Math.min(.75, o.w)); }
  posIK(h); segue(h.pz.bones, 'L'); segue(h.pz.bones, 'R'); afastaRosto(h); };
// expr({ olha: obj | Vector3 | 'camera' | null, peso = .75, respira = true }): troca o olhar automático neste quadro (olha: null = sem olhar)
export function expr(o = {}) { const T = ctxT(); T._exprO = o; if ('olha' in o) T._olharEP = o.olha ? { alvo: o.olha, w: o.peso ?? .75 } : { alvo: null, w: 0 }; }

// ---------- personagem (PZ.SOBREVIVENTE, roupa fixa; a atividade é o item da mão) ----------
const ACAO_TOMADA = () => Q && Q._acaoSet;
export function ele(p, ry, clip, q, o = {}) { const T = ctxT(); S.g.visible = true; S.posClip = posTudo;   // expressão, IK e mão longe do rosto (por cima do clipe)
  if (o.acao !== undefined) { T.acao = o.acao; T._acaoSet = o.acao ? CLIPES_ACAO(o.acao) : null; }
  const set = ACAO_TOMADA(); if (set && !set.has(clip) && !EMOTE.test(clip) && !(T._avisado ??= new Set()).has(clip)) { T._avisado.add(clip); kit('clipe fora da ação', T.acao, clip, 'T' + T.T); }
  pose(S, { x: p.x, z: p.z, ry, clip: [clip, q, o.loop !== false, o.up, o.mix] }); S.g.scale.setScalar(ESC); PZ.apoiar(S, o.base || 0);   // escala do jogo (o frame() volta a 1)
  S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false;
  T.clipes = [clip, ...(o.mix ? [o.mix[0]] : [])]; T._p = p; T._ry = ry; return S; }
// PASSAGEM (21/12, portão PASSAGEM SEM CLIPE, P8): de pé ↔ agachado nunca por mistura crua (a pelve descia 40 cm em 12 quadros, deslizando).
// Antes do clipe baixo (s_lootlow, s_squatloop) entra o s_squat_in do jogo (36 quadros) e depois dele o s_squat_out; o clipe baixo não muda de
// tempo (o contato e os eventos de mão ficam onde o episódio pôs); o trecho de pé antes encurta, o seguinte começa quando ele termina de levantar.
const BAIXO = /lootlow|squatloop|_low$/, AGACHA = /^s_squat_(in|out)$/;
const passagens = R => { const out = []; R.forEach((s, i) => { const a = out[out.length - 1];
    if (BAIXO.test(s.clip) && a && !BAIXO.test(a.clip) && !AGACHA.test(a.clip)) { const n = PZ.clipLen('s_squat_in') || 36, t = Math.max(a.t0 + 4, s.t0 - n / 1.2 + 6), v = n / Math.max(12, s.t0 + 6 - t);
      out.push({ t0: t, clip: 's_squat_in', acao: null, op: { q0: 0, vel: v, mis: 10 }, loop: false, passagem: true }); s = { ...s, op: { ...s.op, mis: 8 } }; }
    if (a && BAIXO.test(a.clip) && !BAIXO.test(s.clip) && !AGACHA.test(s.clip)) { const n = PZ.clipLen('s_squat_out') || 36, d = n / 1.2;
      out.push({ t0: s.t0, clip: 's_squat_out', acao: null, op: { q0: 0, vel: 1.2, mis: 8 }, loop: false, passagem: true });
      const nx = R[i + 1], t = s.t0 + d - 8; if (s.loop && nx && t >= nx.t0 - 6) return; s = { ...s, t0: Math.max(s.t0 + 4, t), op: { ...s.op, mis: 10 } }; }
    out.push(s); }); return out; };
// GESTO DE FALA (decisão (g)): parado de pé sem ação por > 2,8 s, o kit põe uma reação do jogo no meio da pausa, escolhida pela fala da
// tomada (P14: negação → s_emoteno; dúvida/pergunta → s_emoteshrug; o resto → s_emoteyes, confirma o que a voz diz). Nunca muda a informação:
// é só o corpo acompanhando a fala (o rosto vira para a câmera, P13). Com segs { semGesto: true } ou ficha `costas`, fica de fora.
const REACAO = [[/\bn[ãa]o\b|nunca|erro|pior|perde|menos|cuidado/i, 's_emoteno'], [/\?|d[úu]vida|ser[áa]|talvez|depende/i, 's_emoteshrug']];
const GESTO_PADRAO = 's_emoteyes';
const gestosDeFala = (R, T) => { const txt = ((window.TXT || [])[T.T]) || '', out = [];
  const pick = () => { for (const [re, c] of REACAO) if (re.test(txt) && PZ.clipLen(c)) return c; return GESTO_PADRAO; };
  R.forEach((s, i) => { out.push(s); if (!(s.loop && /^s_idle$/.test(s.clip) && !s.acao)) return; const fim = R[i + 1] ? R[i + 1].t0 : T.len;
    let t = s.t0; while (fim - t > 84) { const c = pick(), n = (PZ.clipLen(c) || 61) / .9; if (n > fim - t - 24) break;
      const t1 = t + Math.max(14, Math.min(40, (fim - t - n) / 2)); out.push({ t0: t1, clip: c, acao: null, op: { vel: .9, auto: true }, loop: false });
      out.push({ ...s, t0: t1 + n - 6, op: { ...s.op, mis: 12 }, volta: true }); t = t1 + n - 6; } });
  return out; };
// olhar automático (camada de expressão): alvo da ação até o contato → a mão (o item que pegou/soltou) → câmera nas falas de conclusão
const CONCLUI = /regra|resum|ou seja|lembr|coment|manda|pergunt|guarda isso/i;
const olharAuto = (L, lf, s, T) => { const fim = j => L[j + 1] ? L[j + 1].t0 : 1e9;
  for (let j = 0; j < L.length; j++) { const x = L[j]; if (!x.op.alvo || lf < x.t0 - 12 || lf >= fim(j) + 10) continue;
    const c = CT(x.clip, x.op.mao), tc = c ? x.t0 + (c.quadro - (x.op.q0 || 0)) / (x.op.vel ?? .8) : fim(j), al = x.op.alvo;
    const ponto = al.isVector3 ? al : new THREE.Vector3(al.x, al.y ?? 0, al.z), mao = 'mao' + (c && c.osso.includes('_L_') ? 'L' : (x.op.mao || 'R'));
    return { alvo: { mix: [ponto, mao, sm((lf - tc) / 14)] }, w: sm((lf - x.t0 + 12) / 12) * sm((fim(j) + 10 - lf) / 10) }; }
  if (EMOTE.test(s.clip) || /walk|run/.test(s.clip)) return null;
  const i = L.indexOf(s), ult = T.T === (window.__CUTS || []).length - 1;
  if (s.loop && /idle/.test(s.clip) && (ult || CONCLUI.test(((window.TXT || [])[T.T]) || ''))) return { alvo: 'camera', w: .7 * sm((lf - s.t0) / 12) * sm((fim(i) - lf) / 10) };
  return null; };
// sequência de clipes: cada troca entra por mistura de 8 quadros a partir da pose do clipe anterior naquele quadro (R30/P8)
// seg = [t0, nome (clipe ou ação), { vel = .8, loop, q0, ate, acao, alvo, mao, volta, giro }]
//   loop sem q0: anda pelo quadro global (o idle continua do mesmo ponto entre tomadas); sem loop: q0 + (lf − t0)·vel, preso no último quadro
//   emote (s_emote*, s_thumbs*): o corpo gira até ±45° de CAMV (rosto de frente, P13) e volta ao `volta` (padrão: o clipe em laço anterior ou s_idle)
//   alvo: o kit fecha a mão de contato no alvo com IK na janela do clipe (contato.json); __tomada.alvo/contato para o portão
export function seq(lf, f, p, ry, segs, o = {}) { const T = ctxT();
  let R = segs.map(([t0, nome, op = {}]) => { let clip = nome, acao = op.acao ?? null; if (ACAO && ACAO[nome]) { const r = faz(nome, op); clip = r.clip; acao = nome; }
    return { t0, clip, acao, op, loop: op.loop ?? /idle|walk|sit/.test(clip) }; });
  R = passagens(R); if (!o.semGesto && !DECT(T.T).costas) R = gestosDeFala(R, T);
  // emote volta sozinho para o laço anterior quando o clipe acaba
  const L = []; R.forEach((s, i) => { L.push(s); if (EMOTE.test(s.clip) && !s.op.fica) { const n = PZ.clipLen(s.clip) * (s.op.ate || 1) / (s.op.vel || .8), fim = s.t0 + n - 6;
    const prox = R[i + 1] ? R[i + 1].t0 : 1e9; if (fim < prox) { const base = [...R.slice(0, i)].reverse().find(x => x.loop); L.push({ t0: fim, clip: s.op.volta || (base ? base.clip : 's_idle'), acao: base ? base.acao : null, op: base ? base.op : {}, loop: true, volta: true }); } } });
  let i = 0; while (i + 1 < L.length && lf >= L[i + 1].t0) i++;
  const qDe = s => { const v = s.op.vel ?? (s.loop ? .6 : .8), n = PZ.clipLen(s.clip); if (s.loop) return s.op.q0 == null ? f * v : s.op.q0 + Math.max(0, lf - s.t0) * v;
    return Math.min((s.op.q0 || 0) + Math.max(0, lf - s.t0) * v, n * (s.op.ate || 1) - 1); };
  // mistura: 8 quadros (op.mis muda: agachar/levantar pede 14, para o salto por quadro ficar abaixo de 5 cm)
  const s = L[i], q = qDe(s), a = i > 0 ? L[i - 1] : null, u = lf - s.t0, M = s.op.mis || 12, MD = o.misDe || 12;
  let mix; if (a && u < M) mix = [a.clip, qDe(a), a.loop, 1 - sm(u / M), 0]; else if (!a && o.de && lf < MD) mix = [o.de[0], o.de[1], !!o.de[2], 1 - sm(lf / MD), 0];
  // ação do quadro = a do clipe que pesa mais (na mistura, metade para cada lado)
  const dom = mix && mix[3] > .5 && a ? a : s; T.acao = dom.acao; T._acaoSet = dom.acao ? CLIPES_ACAO(dom.acao) : null;
  // rosto de frente no gesto: gira até ficar a ≤ 45° de CAMV, ~7 quadros a cada 45° (P13), e fica virado até o fim da tomada
  // o.ryDe: rumo com que a tomada anterior terminou (mistura no corte): gira dele para ry nos primeiros quadros (~10 por 45°)
  let r = o.ryDe != null ? o.ryDe + ang(ry - o.ryDe) * sm(lf / Math.max(8, Math.abs(ang(ry - o.ryDe)) / (Math.PI / 4) * 10)) : ry;
  const g = L.findIndex(x => EMOTE.test(x.clip)); if (g >= 0 && !o.semGiro) { const d0 = ang(CAMV - ry), d = Math.sign(d0) * Math.max(0, Math.abs(d0) - GIRO_GESTO), n = Math.max(8, Math.abs(d) / (Math.PI / 4) * 10);
    r = r + d * sm((lf - (L[g].t0 - n)) / n); T.gesto = EMOTE.test(s.clip) && !s.volta; }
  T.clipes = [s.clip, ...(mix ? [mix[0]] : [])];
  // tomada que entra por corte e tem alvo: o deslocamento do pé travado é zerado no quadro do contato (a mão cai onde a encosta/maoEm mediu)
  const TAB = MEDIR ? null : PES[T.T + ':' + T.len], ix = l => Math.max(0, Math.min(T.len - 1, Math.round(l)));
  let off = TAB && TAB[ix(lf)]; if (off && /corte/i.test(String(DECT(T.T).entra_de || ''))) { const sa = R.find(x => x.op.alvo), c = sa && CT(sa.clip, sa.op.mao);
    if (c) { const z = TAB[ix(sa.t0 + (c.quadro - (sa.op.q0 || 0)) / (sa.op.vel ?? .8))]; TAB.anc = z; off = [off[0] - z[0], off[1] - z[1]]; } }
  const p2 = off ? new THREE.Vector3(p.x + off[0], 0, p.z + off[1]) : p;
  // mão no alvo (P3): janela larga do contato, rampa de 6 quadros do clipe
  IKV = null; T.alvo = null; T.contato = false; T.mao_osso = null;
  T.olhar = o.semExpr ? null : olharAuto(L, lf, s, T);
  const comAlvo = s.op.alvo ? s : (mix && a && a.op.alvo ? a : null);
  if (comAlvo) { const c = CT(comAlvo.clip, comAlvo.op.mao), qq = comAlvo === s ? q : qDe(a); if (c) { const [j0, j1] = c.janela_larga || c.janela, w = Math.min(sm((qq - j0 + 8) / 8), sm((j1 + 8 - qq) / 8)) * (!mix ? 1 : comAlvo === s ? 1 - mix[3] : mix[3]);   // o IK pesa o mesmo que o clipe dele na mistura
    T.alvo = { ponto: comAlvo.op.alvo.toArray ? comAlvo.op.alvo.toArray().map(v => +v.toFixed(3)) : [comAlvo.op.alvo.x, comAlvo.op.alvo.y || 0, comAlvo.op.alvo.z], uuid: comAlvo.op.alvoObj?.uuid };
    T.contato = qq >= c.janela[0] && qq <= c.janela[1]; T.mao_osso = c.osso; T._contatoQ = c.quadro;
    if (w > 0) { const nat = maoEm(comAlvo.clip, p2, r, comAlvo.op.mao), al = new THREE.Vector3(comAlvo.op.alvo.x, comAlvo.op.alvo.y ?? c.mao[1], comAlvo.op.alvo.z), delta = al.sub(nat);
      if (delta.length() > .35) kit('alvo longe da mão do clipe', comAlvo.clip, delta.length().toFixed(2) + ' m (use encosta)'); else { IKV = { mao: c.osso.includes('_L_') ? 'L' : 'R', delta, w }; } } } }
  T._acaoSet = null; if (dom.acao && !CLIPES_ACAO(dom.acao)?.has(dom.clip) && !(T._avisado ??= new Set()).has(dom.clip)) { T._avisado.add(dom.clip); kit('clipe fora da ação', dom.acao, dom.clip, 'T' + T.T); }
  ele(p2, r, s.clip, q, { loop: s.loop, mix, base: o.base });
  if (MEDIR) { S.g.updateMatrixWorld(true); const B = S.pz.bones, w = n => B[n].getWorldPosition(new THREE.Vector3()); T._pes = { L: w(B.Bip01_L_Toe0 ? 'Bip01_L_Toe0' : 'Bip01_L_Foot'), R: w(B.Bip01_R_Toe0 ? 'Bip01_R_Toe0' : 'Bip01_R_Foot'), p: p.clone ? p.clone() : new THREE.Vector3(p.x, 0, p.z),
    anda: /walk|run/.test(s.clip) || !!(mix && /walk|run/.test(mix[0])) }; }
  T.acao = dom.acao; return { clip: s.clip, q, i, seg: s, ry: r }; }

// ---------- item certo na mão (P5/P6) ----------
// item = nome da malha de MÃO do jogo (StaticModel ou a da ação: setOverrideHandModels), ex.: 'fishingrod_modern', 'largemouthbass_hand_medium'
// R = Bip01_Prop1 (primária), L = Bip01_Prop2 (secundária). Eventos: { q (quadro local), mao, pega: item } | { q, mao, larga: item, onde: Vector3|null }
// larga com `onde` vira a malha de chão do mesmo item (chao: 'nome_da_malha_de_chao') apoiada ali; sem `onde` = guardado (sai de vista com motivo)
const MAO = {}, CHAO = {}, _b = new THREE.Box3(), _v = new THREE.Vector3();
const malhaMao = (nome, lado) => { const k = nome + '|' + lado; if (MAO[k]) return MAO[k]; if (!PZ.hasMesh(nome)) { kit('malha de mão ausente', nome); return null; }
  const me = PZ.propMesh(nome); me.geometry.computeBoundingBox(); const sz = me.geometry.boundingBox.getSize(new THREE.Vector3()), t = tamanho(nome);
  if (t) me.scale.multiplyScalar(t / Math.max(sz.x, sz.y, sz.z) / 1.94); else kit('item sem tamanho do jogo', nome);
  const g = new THREE.Group(); g.add(me); const e = ENCAIXE[nome]; if (e) { g.position.fromArray(e.p); g.quaternion.fromArray(e.q); }
  PZ.attach(S, lado === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1', g); g.visible = false; g.userData.maoItem = nome; g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  // tam = maior lado no mundo: o osso está na escala 1,5 do jogo → t × 1,5 / 1,94 = t × TAM_K (portão ITEM FORA DO TAMANHO compara com ele)
  return MAO[k] = { g, me, nome, tam: t ? +(t * TAM_K).toFixed(3) : t }; };
export const malhaDaMao = (lado = 'R') => { const T = ctxT(), it = T.maos[lado]; return it ? MAO[it.item + '|' + lado]?.me : null; };
const ESTADO_FIM = {};   // T → estado final das mãos (continuidade entre tomadas)
export function maos(ini = {}, ev = []) { const T = ctxT(), st = { R: ini.R || null, L: ini.L || null };
  const ant = ESTADO_FIM[T.T - 1], entra = String(DECT(T.T).entra_de || '');
  if (!ENSAIO && ant && (ant.R !== st.R || ant.L !== st.L) && !/corte/i.test(entra)) kit('mãos mudaram entre tomadas', 'T' + (T.T - 1) + '→T' + T.T, JSON.stringify(ant), '→', JSON.stringify(st));
  const fim = { ...st }; ev.forEach(e => { fim[e.mao] = e.pega || null; }); ESTADO_FIM[T.T] = fim;
  ev.filter(e => T.lf >= e.q).forEach(e => { st[e.mao] = e.pega || null; if (e.larga && e.onde && e.chao) { const g = chaoDe(e.chao, e.larga + '@' + T.T); g.visible = true;
    g.position.set(e.onde.x, 0, e.onde.z); g.rotation.y = e.giro || 0; apoia(g, e.onde.y || 0); T.chao_itens.push(e.larga); } });
  ['R', 'L'].forEach(l => { const n = st[l]; if (!n) return; const m = malhaMao(n, l); if (!m) return; m.g.visible = true;
    T.maos[l] = { item: n, malha: 'mao', osso: l === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1', uuid: m.me.uuid, tam: m.tam }; }); }
// item no chão: tamanho do jogo × TAM_K (o da mão já sai na escala do jogo, preso ao osso)
const chaoDe = (nome, k) => { if (CHAO[k]) return CHAO[k]; const it = PZ.itemModel(nome, null, 1.94), g = new THREE.Group(); g.add(it); g.updateMatrixWorld(true);
  _b.setFromObject(it).getSize(_v); const t = tamanho(nome); if (t) it.scale.multiplyScalar(t * TAM_K / Math.max(_v.x, _v.y, _v.z, .001)); scene.add(g); g.visible = false; g.userData.kitChao = 1; return CHAO[k] = g; };
export const apoia = (o, y = .012) => { o.updateMatrixWorld(true); _b.setFromObject(o); o.position.y += y - _b.min.y; o.updateMatrixWorld(true); return o; };
export function chao(...itens) { ctxT().chao_itens.push(...itens); }
// atravessa(obj, giro = 0): deita o objeto com o lado comprido ATRAVESSADO na tela (eixo da tela (1, 0, −1) na câmera do jogo), ± giro rad.
// Peixe e item comprido no chão vistos de ponta ficavam curtos no quadro (portão ASSUNTO PEQUENO, 21/12)
export function atravessa(o, giro = 0) { const r = o.rotation.y; o.rotation.y = 0; o.updateMatrixWorld(true); _b.setFromObject(o).getSize(_v);
  o.rotation.y = (_v.x >= _v.z ? Math.PI / 4 : Math.PI * 3 / 4) + giro; o.updateMatrixWorld(true); return r; }

// ---------- luz: o relógio do jogo + o lampião do lugar (L2, L3, L8, L9, L12) ----------
// cor da luz de item do jogo (IsoLightSource de item: 1 / 0,82 / 0,71, sRGB)
const COR_ITEM = new THREE.Color().setRGB(1, .8235, .7059, THREE.SRGBColorSpace);
let LUZ = null, LUZ_O = null; const LAMP = [], FONTES = []; const HORA_T = {};
export const luzOpcoes = () => LUZ_O;   // o mesmo objeto que a luzDoDia lê a cada hora() (ajuste fino por sonda)
// luz do jogo por hora e estação (o = { estacao, lua, sol, ganho, metade }: cenarios.js luzDoJogo)
export function luz(o = {}) { if (!LUZ) { LUZ_O = o; LUZ = luzDoJogo(LUZJ || { estacoes: {} }, o); } return LUZ; }
const BRILHO = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(.3, 'rgba(255,170,80,.45)'); r.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = prop(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.scale.set(.8, .8, 1); sp.userData.uid = 'efeito.halo_lampiao'; scene.add(sp); sp.visible = false; return sp; })();
// fonte do jogo (21/12): raio (ladrilhos) e força do script do item (LightDistance, LightStrength; luz_do_jogo.json); o.item = nome do item aceso
// (padrão Lantern_HurricaneLit: 15 / 1,5). o.desde: hora em que já está aceso (padrão: 1,2 h antes do pôr do sol da estação)
const FONTE_ITEM = n => (LUZJ && LUZJ.fontes && LUZJ.fontes[n]) || null;
// Fogueira do mapa (o.item 'fogueira'): luz de fogo do jogo (IsoFire: cor 0,61 / 0,175 / 0; raio 2–10 ao ar livre conforme a lenha, o.raio,
// padrão 6), acesa desde o começo (o desenho já mostra a chama: fonte do jogo entra acesa)
export function lampiao(obj, o = {}) { if (!obj) return obj; const it = o.item || 'Lantern_HurricaneLit';
  if (it === 'fogueira') { const F = (LUZJ && LUZJ.fogo) || { cor: [.61, .175, 0], raio_ar_livre: [2, 10] }, [r0, r1] = F.raio_ar_livre || [2, 10];
    LAMP.push({ obj, item: it, raio: clamp(o.raio ?? 6, r0, r1), forca: 1, desde: o.desde ?? -1, cor: new THREE.Color().setRGB(...F.cor, THREE.SRGBColorSpace) }); return obj; }
  const f = FONTE_ITEM(it); if (!f) kit('fonte sem LightDistance/LightStrength no script do jogo', it); const [raio, forca] = f || [15, 1.5];
  LAMP.push({ obj, item: it, raio, forca, desde: o.desde ?? null, cor: COR_ITEM }); return obj; }
export function fonte(obj) { const T = ctxT(); (T._fontes ??= []).push(obj); }
// h0 → h1 ao longo da tomada. A hora só avança (L3): hora menor que a do fim da tomada anterior = 'KIT: hora voltou' (volta só com corte declarado)
export function hora(h0, h1 = h0) { const T = ctxT(), h = lerp(h0, h1, clamp(T.lf / Math.max(1, T.len))); T._luz = luz().hora(h); T.hora = +h.toFixed(3); T._h1 = h1;
  HORA_T[T.T] = { h0, h1 }; const ant = HORA_T[T.T - 1], entra = String(DECT(T.T).entra_de || '');
  if (ant && h0 < ant.h1 - .01 && !/volta/i.test(entra)) kit('hora voltou', 'T' + T.T, h0, '<', ant.h1);
  const d = window.SOL_DIR; if (d) { const n = d.clone().normalize(); T.sol = n.toArray().map(v => +v.toFixed(3)); } return h; }
// depois da tomada: toda fonte registrada e visível acende a partir de `desde` (uma luz por fonte), com o raio e a força do jogo; o clarão vai na mais perto.
// O jogo soma a luz da fonte à do ladrilho e satura em 1: a fonte pesa o que falta (1 − luz do ladrilho), forte à noite e quase nada de dia.
// Luz da fonte: 1 m acima do meio dela, alcance = o raio do jogo (LightDistance), sem queda pela distância até perto da borda (decay 0).
// Noite do jogo (depois do pôr do sol da estação) sem fonte acesa a ≤ 3 m do personagem = 'KIT: assunto sem fonte' (L9; portão NOITE SEM FONTE)
// luz do ladrilho no personagem (o jogo pinta o personagem pela luz do ladrilho, sem depender do lado que encara a fonte): a parte da fonte
// entra como brilho próprio (emissive × textura) na malha do corpo, na cor da fonte; o lado de trás não fica preto com o lampião ao lado
const CORPO_MATS = () => { const l = []; Object.values(S.pz.meshes || {}).forEach(m => { const a = m && m.material; if (a && !Array.isArray(a) && a.isMeshLambertMaterial && a.map) l.push(a); }); return l; };
const luzNoCorpo = (cor, k) => CORPO_MATS().forEach(a => { if (!a.emissiveMap) { a.emissiveMap = a.map; a.needsUpdate = true; } a.emissive.copy(cor); a.emissiveIntensity = k; });
const SEM_COR = new THREE.Color(0); const COR_DIA = new THREE.Color(1, 1, 1);
const luzDoQuadro = f => { const T = ctxT(); T._fonteD = null; T._fonteLuz = 0; LAMP.forEach(L => { if (L.pl) L.pl.intensity = 0; });
  if (!LUZ || T.hora == null) { BRILHO.visible = false; luzNoCorpo(SEM_COR, 0); return; } LUZ.PL.intensity = 0; BRILHO.visible = false;
  const I = T._luz || LUZ.info, alvo = S.g.visible ? S.g.position : null, h = T._h1 ?? T.hora, desde0 = (LUZ.est && LUZ.est.por || 19.8) - 1.2, falta = clamp(1 - (I ? I.luz : 0));
  // toda fonte do jogo visível e já acesa (hora ≥ desde) tem a SUA luz (o jogo não apaga lampião por estar longe); sem tremor (luz de item é firme)
  let aceso = null, d0 = 1e9;
  for (const L of LAMP) { if (h < (L.desde ?? desde0) || !vis(L.obj)) continue; L.obj.updateMatrixWorld(true); _b.setFromObject(L.obj); const p = L.obj.getWorldPosition(new THREE.Vector3()), yc = (_b.min.y + _b.max.y) / 2;
    if (!L.pl) { L.pl = new THREE.PointLight(L.cor, 0, L.raio, 0); L.pl.userData.fonte = L.item; scene.add(L.pl); }
    // 1,8 m acima da fonte (21/12): a luz de item do jogo é por ladrilho, sem queda pelo ângulo; mais alta, o chão em volta dele recebe quase
    // por igual (a 1 m o chão a 1,2 m levava só 64%: agachado ao lado do lampião ficava escuro, portão NOITE SEM FONTE)
    L.pl.position.set(p.x, yc + 1.8, p.z); L.pl.distance = L.raio; L.pl.intensity = Math.PI * Math.min(1, L.forca) * falta;
    const d = alvo ? Math.hypot(p.x - alvo.x, p.z - alvo.z) : 0; if (d < d0 && d < L.raio) { d0 = d; aceso = { L, p, yc }; } }
  if (aceso) { const { L, p, yc } = aceso;
    BRILHO.visible = falta > .05; BRILHO.position.set(p.x, yc, p.z); BRILHO.material.opacity = .85 * falta; BRILHO.scale.setScalar(.8 * ESC);
    if (alvo) T._fonteD = +d0.toFixed(2);
    T._fonteLuz = alvo ? Math.min(1, L.forca * Math.max(0, 1 - d0 / L.raio)) * falta : 0; aceso = L; }
  // outra fonte acesa declarada na tomada (fonte(obj): fogueira, vela...) conta na distância
  if (alvo) (T._fontes || []).forEach(o => { if (!vis(o)) return; const p = o.getWorldPosition(_v), d = +Math.hypot(p.x - alvo.x, p.z - alvo.z).toFixed(2); if (T._fonteD == null || d < T._fonteD) T._fonteD = d; });
  // corpo: no jogo o personagem leva a luz do LADRILHO por igual (IsoGameCharacter: cor da luz do quadrado, sem sombra de sol no modelo);
  // aqui o sol é direcional, então quem fica de costas para ele escurecia (T4 do EP60: 42–43 < 45). Preenche com a luz do dia (≤ 10%)
  // e, perto do lampião, com a luz dele (força × queda pelo raio, a cor do ladrilho iluminado no jogo: firme e sem rumo)
  const dia = .1 * clamp(I ? I.luz : 0), lamp = Math.min(1, 1.05 * (T._fonteLuz || 0));
  luzNoCorpo(lamp >= dia ? (aceso ? aceso.cor : COR_ITEM) : COR_DIA, Math.max(lamp, dia));
  if (alvo && I && I.noite) { const perto = o => { const p = o.getWorldPosition(_v); return Math.hypot(p.x - alvo.x, p.z - alvo.z) <= 3; };
    if (!(aceso && perto(aceso.obj)) && !(T._fontes || []).some(perto)) kit('assunto sem fonte', 'T' + T.T, 'hora', T.hora); } };

// ---------- sombra do jogo: a mancha elíptica sob personagem e bicho (IsoGameCharacter.calculateShadowParams + FBORenderShadows.addShadow) ----------
// lado 0,45; frente e trás = (maior distância de cabeça e pés à pelve, para a frente / para trás, + 0,35) × 1,35; opacidade 0,66 × luz do ladrilho
// (some no escuro). Medidas em ladrilhos, na escala do jogo (o corpo já está nela). Desenho macio (o jogo usa a textura de sombra com borda suave).
const SOMBRA_TEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, '#fff'); r.addColorStop(.5, '#d9d9d9'); r.addColorStop(1, '#000'); g.fillStyle = '#000'; g.fillRect(0, 0, 64, 64); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c); })();   // alphaMap lê o verde: cinza opaco (branco = sombra cheia)
const SOMBRAS = [];
const manchaNova = () => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#000', alphaMap: SOMBRA_TEX, transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.rotation.x = -Math.PI / 2; g.add(m); g.userData.sombraJogo = true;
  [g, m].forEach(o => { o.userData.semLuz = true; o.userData.luzA = 1; o.raycast = () => { }; }); m.castShadow = false; m.receiveShadow = false; m.renderOrder = 1;
  prop(g); scene.add(g); g.visible = false; return { g, m }; };
const _ws = new THREE.Vector3(), _wp = new THREE.Vector3();
// pontos (Vector3 do mundo) da cabeça e dos pés, pelve p, rumo ry: a elipse do jogo
const mancha = (k, p, ry, pts, lado, luzT, y = 0) => { const M = SOMBRAS[k] || (SOMBRAS[k] = manchaNova()); const fx = Math.sin(ry), fz = Math.cos(ry); let fr = 0, tr = 0;
  pts.forEach(q => { const dx = q.x - p.x, dz = q.z - p.z, a = dx * fx + dz * fz; if (a > 0) fr = Math.max(fr, Math.hypot(dx, dz)); else tr = Math.max(tr, Math.hypot(dx, dz)); });
  const fm = (fr + .35) * 1.35, bm = (tr + .35) * 1.35; M.g.visible = true; M.g.position.set(p.x, y + .025, p.z); M.g.rotation.set(0, ry, 0);
  M.m.scale.set(lado * 2, fm + bm, 1); M.m.position.set(0, 0, (fm - bm) / 2); M.m.material.opacity = .66 * clamp(luzT); return { lado, frente: +fm.toFixed(2), tras: +bm.toFixed(2), opacidade: +(.66 * clamp(luzT)).toFixed(2) }; };
const sombraJogo = () => { SOMBRAS.forEach(M => M.g.visible = false); const T = ctxT(), I = T._luz || (LUZ && LUZ.info), lt = clamp((I ? I.luz : 1) + (T._fonteLuz || 0)); let k = 0, r = null;
  if (S.g.visible) { S.g.updateMatrixWorld(true); const B = S.pz.bones, w = n => B[n].getWorldPosition(new THREE.Vector3()), pe = w('Bip01_Pelvis');
    r = mancha(k++, pe, S.g.rotation.y, [w('Bip01_Head'), w('Bip01_L_Foot'), w('Bip01_R_Foot')], .45, lt, S.g.position.y); }
  BICHOS.forEach(b => { if (!BV.has(b.g) || !vis(b.g)) return; const an = b.g.userData.anim; b.g.updateMatrixWorld(true); _b.makeEmpty();
    if (an && an.order && an.order.length) an.order.forEach(o => _b.expandByPoint(o.getWorldPosition(_ws))); else _b.setFromObject(b.g);
    const c = _b.getCenter(_wp), ry = b.g.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), sz = _b.getSize(_ws), lado = Math.max(.45, Math.abs(sz.x * fz) / 2 + Math.abs(sz.z * fx) / 2);
    const comp = Math.abs(sz.x * fx) + Math.abs(sz.z * fz), pts = [new THREE.Vector3(c.x + fx * comp / 2, 0, c.z + fz * comp / 2), new THREE.Vector3(c.x - fx * comp / 2, 0, c.z - fz * comp / 2)];
    mancha(k++, new THREE.Vector3(c.x, 0, c.z), ry, pts, Math.min(lado, .45 * 2), lt, b.g.position.y); });
  T._sombra = r; };

// ---------- som no quadro do evento (contrato: window.__SONS) ----------
window.__SONS = window.__SONS || {};
// causa = o objeto que faz o som (Object3D, 'S' = o personagem, ou uuid/nome): o portão confere que ele está visível no quadro e fora das modais;
// motivo = o texto (vai para o sons.json)
export function som(id, o = {}) { const T = ctxT(); if (ENSAIO) return; const q = o.q ?? T.lf; if (Math.round(q) !== T.lf) return;
  const c = o.causa === 'S' ? S.g.uuid : o.causa && o.causa.isObject3D ? o.causa.uuid : o.causa || null; if (!c) kit('som sem causa', id, 'T' + T.T);
  const g = T.f - T.lf + Math.round(q); window.__SONS[`${T.T}:${id}:${g}`] = { id, t: +(g / 30).toFixed(3), db: o.db ?? -18, causa: c, motivo: o.motivo || null, T: T.T }; }

// ---------- cenário: cercas e plantas (A6, A7) ----------
const vis = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
let PLANTAS = [];
export function cenario(raiz) { raiz.updateMatrixWorld(true); const C = [], P = [], bb = new THREE.Box3();
  raiz.traverse(m => { const t = m.userData.tile || ''; if (m.isMesh && /fencing|fixtures_doors_fences|walls_/.test(t)) { bb.setFromObject(m); C.push({ x0: bb.min.x, z0: bb.min.z, x1: bb.max.x, z1: bb.max.z, uid: m.userData.uid || t }); }
    else if ((m.isMesh || m.isSprite) && /^(e_newgrass|d_plants|f_bushes|vegetation_|d_generic)/.test(t) && m.visible) { const p = m.getWorldPosition(new THREE.Vector3()); P.push({ x: p.x, z: p.z, r: .3, uuid: m.uuid, o: m }); } });
  window.__cercas = C; PLANTAS = P; window.__plantas = P.map(({ x, z, r, uuid }) => ({ x: +x.toFixed(2), z: +z.toFixed(2), r, uuid })); }
const plantas = () => { if (!PLANTAS.length) return; const pes = []; if (S.g.visible) pes.push([S.g.position.x, S.g.position.z, .45]); BICHOS.forEach(b => b.g.visible && pes.push([b.g.position.x, b.g.position.z, b.r]));
  PLANTAS.forEach(p => { p.o.visible = !pes.some(([x, z, r]) => Math.hypot(p.x - x, p.z - z) < r + .2); }); };

// ---------- bichos (C2, O6–O8, A6) ----------
const BICHOS = []; let BV = new Set();
export function poe(g, p, ry, clip, f, o = {}) { const T = ctxT(); g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0);
  const n = PZ.clipLen(clip) || 30; PZ.animalClip(g, clip, o.loop === false ? Math.min(f, n - 1) : f, o.loop !== false); g.updateMatrixWorld(true);
  const an = g.userData.anim; if (an && an.order && an.order.length) { _b.makeEmpty(); an.order.forEach(b => _b.expandByPoint(b.getWorldPosition(_v))); } else _b.setFromObject(g);
  const r = Math.max(_b.max.x - _b.min.x, _b.max.z - _b.min.z) / 2; let b = BICHOS.find(x => x.g === g); if (!b) BICHOS.push(b = { g, r }); b.r = r; BV.add(g);
  for (let k = 0; k < 3; k++) { const c = (window.__cercas || []).find(c => _b.max.x > c.x0 + .05 && _b.min.x < c.x1 - .05 && _b.max.z > c.z0 + .05 && _b.min.z < c.z1 - .05); if (!c) break;
    const dx = Math.min(_b.max.x - c.x0, c.x1 - _b.min.x), dz = Math.min(_b.max.z - c.z0, c.z1 - _b.min.z), cx = (_b.min.x + _b.max.x) / 2, cz = (_b.min.z + _b.max.z) / 2;
    if (dx < dz) { const s = (cx < (c.x0 + c.x1) / 2 ? -1 : 1) * (dx + .06); g.position.x += s; _b.min.x += s; _b.max.x += s; } else { const s = (cz < (c.z0 + c.z1) / 2 ? -1 : 1) * (dz + .06); g.position.z += s; _b.min.z += s; _b.max.z += s; }
    if (k === 2) kit('bicho na cerca', an && an.key || 'bicho', 'T' + T.T); }
  if (o.acao) { T.bicho_acao = g.uuid; g.userData.acao = true; T.quem.push(g.uuid); T._quem3d = (T._quem3d || []).concat([g]); }
  return g; }

// ---------- enquadramento (C1, C2, C3, K5) ----------
// faixa livre: do pé do título +8 px até y 1285 (topo das modais), x 43–1037; personagem ≥ 6 % da altura (fora da vista do alto declarada)
const MODAL_Y = 1285, XL = 43, XR = 1037, MIN_H = .06 * 1920; let TIT_Y = 520;
export function quem(...l) { const T = ctxT(); l.forEach(o => { if (!o) return; (T._quem3d ??= []).push(o); if (o.uuid) T.quem.push(o.uuid); }); }
// objetos da ficha (decupagem `objetos`, ex.: 'objeto.cooler_ground') visíveis a ≤ 4 m dele entram no `quem` sozinhos (21/12: o episódio não
// precisa lembrar; portões ITEM CITADO SEM IMAGEM e ALVO CORTADO OU SOB A INTERFACE). Item da mão fica de fora (já vai com o corpo)
const FICHA_OBJ = {};
const quemFicha = k => { const ids = (DECT(k).objetos || []).filter(x => typeof x === 'string' && x.includes('.')); if (!ids.length || !S.g.visible) return; const T = ctxT(), p = S.g.position;
  for (const id of ids) { const nm = id.slice(id.indexOf('.') + 1); let L = FICHA_OBJ[nm];
    if (!L) { L = []; scene.traverse(o => { const u = o.userData || {}, pu = (o.parent && o.parent.userData) || {}; if ((u.item === nm && !pu.item) || (u.anim && u.anim.key === nm) || (u.tile === nm && pu.tile !== nm)) L.push(o); }); FICHA_OBJ[nm] = L; }
    let best = null, bd = 4; for (const o of L) { if (!vis(o) || o.userData.maoItem) continue; o.getWorldPosition(_v); const d = Math.hypot(_v.x - p.x, _v.z - p.z); if (d < bd) { bd = d; best = o; } }
    if (best && !(T._quem3d || []).includes(best)) quem(best); } };
const pontosTela = () => { const T = ctxT(), pts = [], ps = []; cam.updateMatrixWorld(); const pr = v => { _v.copy(v).project(cam); return [(_v.x + 1) / 2 * 1080, (1 - _v.y) / 2 * 1920, _v.z]; };
  if (S.g.visible) { S.g.updateMatrixWorld(true); const B = S.pz.bones, w = n => B[n].getWorldPosition(new THREE.Vector3());
    const cab = w('Bip01_Head').add(new THREE.Vector3(0, .16, 0)); ps.push(pr(cab)); ['Bip01_L_Toe0', 'Bip01_R_Toe0', 'Bip01_L_Foot', 'Bip01_R_Foot', 'Bip01_L_Hand', 'Bip01_R_Hand'].forEach(n => ps.push(pr(w(n)))); }
  (T._quem3d || []).forEach(o => { if (o.isVector3) { pts.push(pr(o)); return; } if (!vis(o)) return; o.updateMatrixWorld(true); const an = o.userData.anim;
    if (an && an.order && an.order.length) { _b.makeEmpty(); an.order.forEach(b => _b.expandByPoint(b.getWorldPosition(_v))); } else _b.setFromObject(o);
    for (const x of [_b.min.x, _b.max.x]) for (const y of [_b.min.y, _b.max.y]) for (const z of [_b.min.z, _b.max.z]) pts.push(pr(new THREE.Vector3(x, y, z))); });
  return { ps: ps.filter(p => p[2] < 1), pts: pts.filter(p => p[2] < 1) }; };
// correção crua do quadro (sem suavizar): z = fator do tamanho da vista (> 1 abre, < 1 fecha), sx/sy = deslocamento do conteúdo em px
const correcao = (alto) => { const { ps, pts } = pontosTela(), all = ps.concat(pts); if (!all.length) return { z: 1, sx: 0, sy: 0 };
  const X0 = Math.min(...all.map(p => p[0])), X1 = Math.max(...all.map(p => p[0])), Y0 = Math.min(...all.map(p => p[1])), Y1 = Math.max(...all.map(p => p[1]));
  const top = TIT_Y + 8, bot = MODAL_Y - 4, H = Y1 - Y0, W = X1 - X0; let z = Math.max(1, H / (bot - top), W / (XR - XL));
  if (!alto && ps.length && z === 1) { const hs = Math.max(...ps.map(p => p[1])) - Math.min(...ps.map(p => p[1])); if (hs < MIN_H) z = Math.max(.55, hs / MIN_H); }
  const t = y => 960 + (y - 960) / z, tx = x => 540 + (x - 540) / z; let sy = 0, sx = 0;
  if (t(Y0) < top) sy = top - t(Y0); else if (t(Y1) > bot) sy = bot - t(Y1);
  if (tx(X0) < XL) sx = XL - tx(X0); else if (tx(X1) > XR) sx = XR - tx(X1);
  if (ps.length) { const cx = tx((Math.min(...ps.map(p => p[0])) + Math.max(...ps.map(p => p[0]))) / 2) + sx; if (cx > 900) sx -= cx - 900; }   // apps à direita
  return { z, sx, sy }; };
// ZOOM MÁXIMO DO JOGO (V2): em cena com desenho do jogo, no máximo 362 px por unidade = vista de h ≥ 6,2 no setCam (altura da vista ≥ 6,2 × 0,86).
// O kit nunca fecha além disso (nem a câmera da tomada × ESC, nem o soco de entrada, nem a correção do enquadramento); portão ZOOM ALÉM DO JOGO
export const H_MIN = 5.0;   // 21/12: 6,2 do jogo × 0,807 (escala do jogo) = personagem do mesmo tamanho na tela de antes da escala (decisão (d))
const limiteZoom = () => { const vh = (cam.top - cam.bottom) / cam.zoom, min = H_MIN * .86; if (vh >= min - 1e-6) return; const k = min / vh;
  cam.left *= k; cam.right *= k; cam.top *= k; cam.bottom *= k; cam.updateProjectionMatrix(); };
const aplica = ({ z, sx, sy }) => { if (z !== 1) { cam.left *= z; cam.right *= z; cam.top *= z; cam.bottom *= z; cam.updateProjectionMatrix(); } limiteZoom();
  const upp = (cam.top - cam.bottom) / cam.zoom / 1920, up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
  cam.position.addScaledVector(up, sy * upp).addScaledVector(rt, -sx * upp); cam.updateMatrixWorld(); };
// faixa de deslocamento (px) que deixa personagem e `quem` na faixa livre com a vista aberta z (21/12): sx ∈ x[0..1], sy ∈ y[0..1]
const faixa = (z) => { const { ps, pts } = pontosTela(), all = ps.concat(pts); if (!all.length) return { x: [0, 0], y: [0, 0] };
  const t = y => 960 + (y - 960) / z, tx = x => 540 + (x - 540) / z, top = TIT_Y + 8, bot = MODAL_Y - 4;
  const Y0 = t(Math.min(...all.map(p => p[1]))), Y1 = t(Math.max(...all.map(p => p[1]))), X0 = tx(Math.min(...all.map(p => p[0]))), X1 = tx(Math.max(...all.map(p => p[0])));
  const y = [top - Y0, bot - Y1], x = [XL - X0, XR - X1];
  if (ps.length) { const cx = tx((Math.min(...ps.map(p => p[0])) + Math.max(...ps.map(p => p[0]))) / 2); x[1] = Math.min(x[1], 900 - cx); }   // apps à direita
  [x, y].forEach(v => { if (v[0] > v[1]) v[0] = v[1] = (v[0] + v[1]) / 2; }); return { x, y }; };
// ENQUADRA SEM TREMOR (21/12, portões TRANCO DE CÂMERA / PAN RÁPIDO, C8): a correção sai só da curva do ensaio, NUNCA por quadro.
// 1ª passada: o zoom que cabe (abre) a cada 3 quadros → envelope ±15 quadros, média ±15 e no máximo 2% de zoom por quadro (só sobe: nunca
// fecha além do que cabe). 2ª passada: com esse zoom, a faixa de deslocamento que cabe → curva lisa dentro da faixa (média ±18 e projeção,
// 30 voltas) e no máximo 7 px por quadro. Entre amostras: Catmull-Rom (velocidade contínua: sem arranque seco).
const PASSO = 3, ENS = {};
const media = (A, r) => A.map((_, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - r); j <= Math.min(A.length - 1, i + r); j++) { s += A[j]; n++; } return s / n; });
const suaveZ = need => { const r = Math.round(15 / PASSO), L = need.map(v => Math.log(Math.max(1e-3, v)));
  let E = L.map((_, i) => Math.max(...L.slice(Math.max(0, i - r), i + r + 1))); E = media(E, r).map((v, i) => Math.max(v, L[i]));
  const dl = .02 * PASSO; for (let i = 1; i < E.length; i++) E[i] = Math.max(E[i], E[i - 1] - dl); for (let i = E.length - 2; i >= 0; i--) E[i] = Math.max(E[i], E[i + 1] - dl);
  return E.map(Math.exp); };
const suaveS = iv => { const r = Math.round(18 / PASSO), lim = (v, i) => clamp(v, iv[i][0], iv[i][1]); let s = iv.map((_, i) => lim(0, i));
  for (let it = 0; it < 30; it++) s = media(s, r).map(lim);
  const dm = 7 * PASSO; for (let it = 0; it < 3; it++) { for (let i = 1; i < s.length; i++) s[i] = lim(clamp(s[i], s[i - 1] - dm, s[i - 1] + dm), i); for (let i = s.length - 2; i >= 0; i--) s[i] = lim(clamp(s[i], s[i + 1] - dm, s[i + 1] + dm), i); }
  // acabamento sem limite (21/12, TRANCO "inversão em < 10 quadros"): a faixa cria quinas onde ela aperta; duas médias de ±12 quadros
  // arredondam a quina (a virada de sentido se espalha por ~24 quadros); o que sobra fora da faixa é de poucos px
  const r2 = Math.round(12 / PASSO); return media(media(s, r2), r2); };
const curva = (k, len, roda) => { const key = k + ':' + len; if (ENS[key]) return ENS[key]; const alto = !!DECT(k).camera?.excecao, ls = [];
  for (let lf = 0; lf < len - 1; lf += PASSO) ls.push(lf); ls.push(len - 1);
  let Z, X, Y; ENSAIO = true;
  try { const vmin = H_MIN * .86;
    // o limite de zoom do jogo também é "o que cabe": abaixo dele a vista não fecha (limiteZoom)
    Z = suaveZ(ls.map(lf => { roda(lf); const vh = (cam.top - cam.bottom) / cam.zoom; return Math.max(correcao(alto).z, vmin / vh); }));
    const iv = ls.map((lf, i) => { roda(lf); const vh = (cam.top - cam.bottom) / cam.zoom; return faixa(Math.max(Z[i], vmin / vh)); });
    X = suaveS(iv.map(v => v.x)); Y = suaveS(iv.map(v => v.y)); } finally { ENSAIO = false; }
  return ENS[key] = ls.map((lf, i) => ({ lf, z: Z[i], sx: X[i], sy: Y[i] })); };
const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return .5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
const naCurva = (C, lf) => { let i = 0; while (i + 1 < C.length && C[i + 1].lf <= lf) i++; const j = Math.min(i + 1, C.length - 1), a = C[i], b = C[j], t = b.lf > a.lf ? clamp((lf - a.lf) / (b.lf - a.lf)) : 0;
  const p = C[Math.max(0, i - 1)], n = C[Math.min(C.length - 1, j + 1)], g = k => cr(p[k], a[k], b[k], n[k], t);
  return { z: Math.max(Math.min(a.z, b.z), g('z')), sx: g('sx'), sy: g('sy') }; };
// PLANOS DO VÍDEO (21/12, portões CORTE SEM MUDANÇA e PLANO REPETIDO, G2/D3): nas dicas a câmera não gira (V1), então o corte muda o plano pelo
// TAMANHO (≥ 25%) ou pelo LUGAR. As 4 alturas do kit (h do voo/camOn, antes da escala do jogo) ficam a × 1,41 uma da outra: dois planos de
// tamanhos vizinhos nunca contam como o mesmo (o portão é assimétrico: 1/0,75 = 1,33×). fechado = o zoom máximo do jogo (H_MIN). No mesmo
// lugar, no máximo 2 tomadas com o mesmo tamanho no quadro do meio.
export const PLANO = (() => { const f = H_MIN / ESC + .03; return { fechado: +f.toFixed(2), medio: +(f * 1.42).toFixed(2), aberto: +(f * 2.02).toFixed(2), geral: +(f * 2.86).toFixed(2) }; })();

// ---------- o runner ----------
// roda a tomada k no quadro local l sem desenhar nem avisar (medir = true: raiz parada, só mede os pés; false: com a tabela, para achar a âncora)
function rodaMedida(k, l, c, medir) { const len = LEN(k), f2 = window.__CUTS[k] + l, e0 = ENSAIO, m0 = MEDIR; ENSAIO = true; MEDIR = medir;
  try { Q = novoQuadro(k, l, f2, len); esconde(); RO.antes?.(f2, k); SHOTS[k](l, f2, len, { ...c, cam: (tx, tz, h, ty = 1.5) => { setCam(tx, tz, h * ESC, ty, { f: f2 }); limiteZoom(); } }); } finally { ENSAIO = e0; MEDIR = m0; } }
const LEN = k => { const C = window.__CUTS, E = Math.round(window.__DUR * 30); return (k + 1 < C.length ? C[k + 1] : E) - C[k]; };
let SHOTS = null, RO = {};
// mede os pés da tomada k quadro a quadro (raiz parada) e monta o deslocamento do pé de apoio; a anterior primeiro se a entrada é mistura
function pes(k, c) { const len = LEN(k), key = k + ':' + len; if (PES[key]) return PES[key];
  // continua de onde a anterior acabou na tela (com a âncora do contato dela, se teve: ela é medida num quadro da anterior)
  let ini = [0, 0]; if (k > 0 && !/corte/i.test(String(DECT(k).entra_de || ''))) { const A = pes(k - 1, c); if (A.anc === undefined) { const l = A.length - 1; rodaMedida(k - 1, l, c, false); }
    const e = A[A.length - 1] || ini, z = A.anc || [0, 0]; ini = [e[0] - z[0], e[1] - z[1]]; }
  const f0 = window.__CUTS[k], R = []; let ant = null, off = ini.slice();
  ENSAIO = true; MEDIR = true;
  try { for (let l = 0; l < len; l++) { rodaMedida(k, l, c, true);
      const P = Q._pes; if (!P || P.anda) { ant = null; R.push(off.slice()); continue; }
      // pé de apoio = a ponta do pé mais baixa no quadro anterior (a mesma regra do saltos.mjs); com o corpo no mesmo ponto do episódio,
      // devolve à raiz o que essa ponta andou entre os dois quadros (ela fica parada no chão)
      if (ant && ant.p.distanceTo(P.p) < .001) { const L0 = ant.L.y <= ant.R.y ? 'L' : 'R'; off[0] += ant[L0].x - P[L0].x; off[1] += ant[L0].z - P[L0].z; }
      const m = Math.hypot(off[0], off[1]); if (m > .5) { off[0] *= .5 / m; off[1] *= .5 / m; }
      ant = P; R.push(off.slice()); } }
  finally { ENSAIO = false; MEDIR = false; }
  return PES[key] = R; }
export function rodar(shots, o = {}) { SHOTS = shots; RO = o;
  prepara('s_squat_in', 's_squat_out', GESTO_PADRAO, ...REACAO.map(r => r[1]));   // passagem e gestos de fala do kit (sempre carregados)
  // abertura (f < __INTRO) não passa pelas tomadas: zera o que o kit acende ou pendura (lampião, clarão, itens de mão, IK), sem herdar o quadro anterior
  const A = window.EP && window.EP.abertura; if (typeof A === 'function') { const w = (...x) => { if (LUZ) LUZ.PL.intensity = 0; LAMP.forEach(L => { if (L.pl) L.pl.intensity = 0; }); BRILHO.visible = false; luzNoCorpo(SEM_COR, 0); esconde(); window.__tomada = null; return A(...x); };
    Object.assign(w, A); window.EP.abertura = w; }
  run(shots.map((fn, k) => (lf, f, len, c) => {
    // a mesma câmera no ensaio e no quadro (sem punch: o jogo não tem zoom de entrada; sem tremor: o kit não usa shake)
    // quemFicha: os objetos da ficha (decupagem `objetos`) perto dele entram no enquadramento sozinhos (portões ITEM CITADO SEM IMAGEM e ALVO CORTADO)
    const roda = (l2) => { const f2 = f - lf + l2; Q = novoQuadro(k, l2, f2, len); window.__tomada = null; esconde(); o.antes?.(f2, k);
      // escala do jogo: a vista encolhe ESC (aproxima 1/ESC): o personagem do jogo fica do tamanho de antes na tela e o mundo de desenho 29% maior
      const c2 = { ...c, cam: (tx, tz, h, ty = 1.5) => { setCam(tx, tz, h * ESC, ty, { f: f2 }); limiteZoom(); } }; fn(l2, f2, len, c2); quemFicha(k); };
    if (!PES[k + ':' + len]) pes(k, c);
    if (!ENS[k + ':' + len]) curva(k, len, roda);
    roda(lf);
    // título: pé real da caixa .t1/.t2 visível (guarda o mais baixo visto); enquadra pela curva do ensaio + resto cru se ainda sobrar
    // (offsetTop/Height: a caixa parada, sem a escala da entrada animada; o .t2 vazio não conta)
    const tb = [...document.querySelectorAll('.t1,.t2')].filter(e => e.offsetParent && e.textContent.trim() && e.offsetHeight > 4).map(e => e.offsetTop + e.offsetHeight);
    if (tb.length && Math.max(...tb) > TIT_Y + 4 && Math.max(...tb) < 900) { TIT_Y = Math.max(...tb); for (const x in ENS) delete ENS[x]; }
    // só a curva do ensaio (lisa); nada de correção crua por quadro (dava o tremor e os saltos de 6–12%: C8)
    if (!o.semEnquadra) { const C = naCurva(curva(k, len, roda), lf); if (Q.lf !== lf) roda(lf); aplica(C);
      Q.enquadra = { dy: +C.sy.toFixed(1), dh: +C.z.toFixed(3) }; }
    ground.visible = false;   // grama de reserva do motor: nunca no quadro (a borda é o mapa ou a neblina do jogo; portão GRAMA DO MOTOR)
    luzDoQuadro(); sombraJogo(); plantas(); o.depois?.(f, k); publica(k);   // depois: o que projeta na tela com a câmera final (seta sobre objeto)
  }));
}
const esconde = () => { SOMBRAS.forEach(M => M.g.visible = false); for (const k in MAO) MAO[k].g.visible = false; for (const k in CHAO) CHAO[k].visible = false; BICHOS.forEach(b => { if (!BV.has(b.g)) b.g.visible = false; }); BV = new Set(); IKV = null; S.posClip = null; };
const publica = k => { const T = Q, d = DECT(k);
  window.__tomada = { T: k, lf: T.lf, len: T.len, acao: T.acao, clipes: T.clipes, alvo: T.alvo, contato: T.contato, mao_osso: T.mao_osso, maos: T.maos,
    chao_itens: T.chao_itens, quem: [S.g.uuid, ...T.quem], bicho_acao: T.bicho_acao, costas: !!d.costas, gesto: T.gesto, hora: T.hora, sol: T.sol,
    camera_excecao: d.camera?.excecao || null, enquadra: T.enquadra,
    escala: escalaDoQuadro(), luz: T._luz ? { noite: T._luz.noite, n: +T._luz.n.toFixed(3), luz: +T._luz.luz.toFixed(3), por: T._luz.por, nascer: T._luz.nascer, fonte_d: T._fonteD } : null, sombra: T._sombra || null }; };

// ---------- escala do jogo no mundo 3D do lugar (V10) ----------
// mundoDoJogo(raiz, objetos, catalogo): objeto de malha do mapa (catálogo cena.como 'malha') no tamanho LINEAR do jogo (maior lado do
// tamanho_jogo.json × TAM_K; a curva da Sandbox fica na Sandbox) e bicho na escala 1,5 do jogo (sem o fator do catálogo). A base fica onde estava.
// Desenho (sprite: piso, parede, cerca, móvel, árvore) não muda: ele É o mundo do jogo. Devolve a lista do que ficou sem tamanho do jogo.
export function mundoDoJogo(raiz, objetos, catalogo) { const IT = Object.fromEntries((objetos || []).map(o => [o.uid, o.item])), sem = [], r = new THREE.Euler();
  raiz.children.forEach(g => { const u = g.userData.uid, c = u && catalogo[IT[u]] && catalogo[IT[u]].cena; if (!c) return;
    if (c.como === 'animal') { g.scale.multiplyScalar(PZ.ESCALA_JOGO / (1.94 * (c.escala || 1))); return; }   // cena.js monta em 1,94 × escala
    if (c.como !== 'malha') return; const t = tamanho((c.malha || '').toLowerCase()); if (!t) { sem.push(c.malha); return; }
    r.copy(g.rotation); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true); _b.setFromObject(g); const y0 = _b.min.y, sz = _b.getSize(_v), m = Math.max(sz.x, sz.y, sz.z);
    g.rotation.copy(r); if (m > .001) g.scale.multiplyScalar(t * TAM_K / m); g.updateMatrixWorld(true); _b.setFromObject(g); g.position.y += y0 - _b.min.y; g.updateMatrixWorld(true); });
  if (sem.length) console.warn('KIT: info sem tamanho do jogo (fica a escala do catálogo × 1):', [...new Set(sem)].join(', '));
  return sem; }
// medida da escala para o portão ESCALA FORA DO JOGO, a cada quadro: altura da malha do corpo do jogo (MaleBody, pose de ligação) × a escala
// que os ossos recebem no mundo (modelo × corpo) ÷ andar (WALL_H). Jogo: 0,98 × 1,5 = 1,47 ÷ 2,449 = 0,60
const ALT0 = (() => { const b = S.pz && S.pz.meshes && S.pz.meshes.body; if (!b) return 0; b.geometry.computeBoundingBox(); const bb = b.geometry.boundingBox; return bb.max.y - bb.min.y; })();
const escalaDoQuadro = () => { if (!ALT0 || !S.g.visible) return null; S.pz.model.updateWorldMatrix(true, false); const k = S.pz.model.getWorldScale(_v).y, alt = ALT0 * k;
  return { altura: +alt.toFixed(3), andar: +WALL_H.toFixed(3), razao: +(alt / WALL_H).toFixed(3), escala_modelo: +k.toFixed(3), fator: +ESC.toFixed(4) }; };
