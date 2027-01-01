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
//   cabe(t, clip, len, vel = .8)                        quadro de início para o gesto terminar ≥ 3 quadros antes do corte (a volta ao laço fecha antes do corte: seq)
//   prepara(...acoes|clipes)                            carrega os clipes das ações (acao-clipe.json) antes de posar
//   faz(acao, { alvo })                                 { clip, clipes, prop1, prop2, som } da ação do jogo (variante Low/Mid/High pela altura do alvo)
//   encosta(clip, alvo, { ry, lados, mao, livre, ry0 }) { p, ry, alvo }: posição/giro para a mão de contato (contato.json) cair no alvo (±20 cm de altura: o IK fecha)
//   maoEm(clip, p, ry, mao)                             ponto do mundo em que a mão de contato fica (raiz em p, giro ry) — alvo natural
//   seq(lf, f, p, ry, [[t0, 'clip'|'Acao:x', { vel, loop, q0, ate, acao, alvo, mao, volta, mis }], ...], { de, misDe, novo })
//                                                       novo: começa no p da tomada, sem herdar o fim da anterior (deslocamento declarado no entra_de)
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
import { THREE, PZ, pose, S, scene, cam, setCam, prop, U, ground, gotas, hitFx, burst, flashAt, renderer, sun, hemi } from './engine.js';
import { run } from './ep3d.js';
import { luzDoJogo } from './cenarios.js';
import { WALL_H } from './tiles.js';
// FIDELIDADE AO JOGO (Bruno 21/12) — liga só nos episódios do kit (≥ 60); os publicados e a Sandbox seguem como estão:
//   ESCALA: personagem, bicho e item na escala do jogo (ModelScale 1,5: corpo 1,47 = 0,60 do andar); a câmera aproxima 1/ESC (o personagem fica do
//     mesmo tamanho na tela e o mundo de desenho 29% maior em volta). Item e bicho sem escala própria (razão linear do jogo, V10).
//   SOMBRA: só a 3D do sol (Bruno 22/12: nada de mancha redonda sob personagem, zumbi e bicho); a sombra pintada dos desenhos nunca sai (tiles.js).
//   LUZ: a tabela do jogo por hora e estação (luzDoJogo, assets/pz/luz_do_jogo.json); noite ~15% do dia, cinza; fonte com raio e força do script do item.
window.__JOGO = true;
// LUZ DE FONTE DO JOGO NO CHÃO (21/12, revisores: o píer "pulava" de cinza no geral da T9 para madeira quente no fechado da T10; o chão da noite
// ficava aceso "por igual"): no jogo a luz de item (lampião, vela, fogueira) pinta o LADRILHO pela distância no chão, linear (IsoLightSource:
// 1 − d/raio), sem ângulo. Aqui a luz do kit é PointLight de decay 0 (lampiao()), 1,85 m acima da fonte; o Lambert dava a queda pelo ângulo
// (cos = altura/distância: a 5 m sobrava 35%, uma poça curta e um geral escuro). Só nas luzes de decay 0: (1) a queda é a do jogo, linear pela
// distância NO CHÃO até o raio (distance da luz); (2) no que olha para cima (chão, tampo, deck) o ângulo sai (a mesma luz do ladrilho do jogo);
// parede, corpo e desenho em pé seguem com o ângulo. As outras luzes (decay ≠ 0) não mudam.
{ const SC = THREE.ShaderChunk, ALVO = 'getPointLightInfo( pointLight, geometryPosition, directLight );';
  if (SC.lights_fragment_begin.includes(ALVO) && !SC.lights_fragment_begin.includes('LUZ_DO_JOGO')) SC.lights_fragment_begin = SC.lights_fragment_begin.replace(ALVO, ALVO + `
		// LUZ_DO_JOGO (tomada.js): fonte de item do jogo (decay 0): queda linear pelo chão, sem ângulo no que olha para cima
		if ( pointLight.decay == 0.0 && pointLight.distance > 0.0 ) {
			vec3 upJ = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
			vec3 lvJ = pointLight.position - geometryPosition;
			float dhJ = length( lvJ - upJ * dot( lvJ, upJ ) );
			directLight.color = pointLight.color * saturate( 1.0 - dhJ / pointLight.distance );
			float nlJ = saturate( dot( geometryNormal, directLight.direction ) );
			directLight.color *= mix( 1.0, 1.0 / max( nlJ, 0.2 ), smoothstep( 0.75, 0.95, dot( geometryNormal, upJ ) ) );
			directLight.visible = ( directLight.color != vec3( 0.0 ) );
		}`);
  // o que já compilou antes do kit (abertura, corpo) recompila com a luz do jogo
  scene.traverse(o => { const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => { x.needsUpdate = true; }); }); }
import { ik, gira } from './empunhar.js';
import { mundoVivo, tremorFogo } from './mundo.js';
import { TR, ehAndar, nomesDePonte, emendas, passada, gestosDe } from './fluido.js';
import { rosto as rostoTex, EXPRESSOES as ROSTOS, DO_MOODLE } from './expressoes.js';
const { clamp, lerp, face } = U;
export const sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const CAMV = Math.PI / 4;   // rumo em que o personagem encara a câmera (a câmera olha de +x+z)
// gesto: o corpo gira até ficar a ≤ 30° da câmera (21/12: com 45° a cabeça do clipe ficava a 50°, no limite do portão ROSTO DE COSTAS NO GESTO)
const GIRO_GESTO = Math.PI / 6;
// quadros por 45° de giro do corpo (22/12: com 10 o giro passava de 8° num quadro, girando parado; com 14 cabe a troca de passo dos dois pés)
const GIRO_Q = 14;
// rumo em que seq() deixa o corpo depois de um gesto (até 45° da câmera): a tomada seguinte que entra por mistura começa dele (seq o.ryDe)
export const rostoParaCamera = ry => { const d0 = Math.atan2(Math.sin(CAMV - ry), Math.cos(CAMV - ry)); return ry + Math.sign(d0) * Math.max(0, Math.abs(d0) - GIRO_GESTO); };
const ang = a => Math.atan2(Math.sin(a), Math.cos(a));
const kit = (...m) => { if (!ENSAIO) console.error('KIT: ' + m.join(' ')); };

// ---------- dados: decupagem do episódio, mapa ação → clipe, contato da mão, tamanho do jogo ----------
const ler = u => fetch(u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
const NN = (location.pathname.match(/ep(\d+)\.html/) || [])[1];
// EMENDAS DO JOGO (fluido.js, Bruno 22/12): pontes, fase da passada, mistura do AnimSet e gestos de quem está parado. Padrão no EP ≥ 63; antes disso só com
// EP.fluido: true (publicado não muda; o EP62 já estava em montagem). EP.fluido: false desliga
export const FLUIDO = () => { const v = window.EP && window.EP.fluido; return !!TR && (v ?? +NN >= 63); };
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
  lantern_hurricane_handleupon: .465, roupa_bag_duffelbag_rhand: .702 };
// martelo, revista, pinça, carvão e bigorna (EP63): medidos nos arquivos do jogo em 24/12, estão no tamanho_jogo.json (a revista aberta do chão tem 0,61, não 0,442)
// encaixe na mão quando o anexo do jogo é de outro osso (vara: Prop2 −85,274° do jogo, medido no Prop1 no EP49)
// bolsa de viagem na mão (EP61, 22/12): DuffelBag_RHand.X é malha com ossos (80% Bip01_Prop1): encaixe = matriz de ligação do Prop1 no arquivo do jogo
const ENCAIXE = { cookingpotground: { p: [0.0401, 0.1732, -0.1821], q: [-0.0006, 0.7021, 0.7120, -0.0025] }, roupa_bag_duffelbag_rhand: { p: [.1056, .027, -.1459], q: [-.6528, .3393, -.3579, -.5751] }, fishingrod_modern: { p: [.0655, -.0649, -.0605], q: [.2025, .1487, .525, .8132] }, fishingrod_crafted: { p: [.0655, -.0649, -.0605], q: [.2025, .1487, .525, .8132] } };
// todo o resto (EP63, 23/12): a tabela da Sandbox (tamanhos.json) guarda a conta do jogo com a curva dela por cima, a × U^b; a curva desfeita dá a mesma
// medida do tamanho_jogo.json (erro máximo de 0,8% nos 93 que estão nas duas). Antes, objeto fora da tabela ficava no tamanho da Sandbox (prego 48% menor, bigorna 11% maior)
const TAMS = await ler('../plataforma/app/src/sandbox/tamanhos.json'), daCurva = n => { const s = TAMS && TAMS.itens && TAMS.itens[n]; return s ? +(1.94 * Math.pow(s / 2.0046, 1 / 1.3143)).toFixed(3) : null; };
// tamanho de verdade por episódio (EP64, Bruno 24/12: "revise o tamanho dos objetos, cogumelos principalmente"): o cogumelo na mão sai com 32 cm no jogo.
// tamanhoReal({ malha: metros }) antes do mundoDoJogo e do maos: vale para o que está no chão, na mesa e na mão, e os portões cobram essa medida
const TAM_EP = {}, K_REAL = 1.47 / 1.78; export const tamanhoReal = o => Object.assign(TAM_EP, o);
export const tamanho = n => (TAM_EP[n] && +(TAM_EP[n] * K_REAL / TAM_K).toFixed(4)) || (TAMJ && TAMJ[n]) || TAM_MAO[n] || daCurva(n);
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
const PREP = new Set();
export function prepara(...l) { const nomes = new Set(); l.flat().forEach(n => { if (ACAO && ACAO[n]) CLIPES_ACAO(n).forEach(c => nomes.add(c)); else nomes.add(n); });
  if (FLUIDO()) { [...nomes].forEach(n => PREP.add(n)); ['s_idle', 's_walk', 's_run'].forEach(n => PREP.add(n)); nomesDePonte(PREP).forEach(n => nomes.add(n)); }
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
let IKV = null;   // IKV.w = peso do contato no quadro
// alvo no chão (EP61: pegar o taco e a mão parava a 30 cm): quando o braço esticado não chega, o tronco inclina para a frente (máx 40°) até chegar
const inclinaPraAlvo = (h, B, L) => { const w = n => new THREE.Vector3().setFromMatrixPosition(B['Bip01_' + L + n].matrixWorld), O = w('_UpperArm'), C = w('_Forearm'), M = w('_Hand'), al = M.clone().addScaledVector(IKV.delta, IKV.w),
    braco = Math.max((O.distanceTo(C) + C.distanceTo(M)) * .97, O.distanceTo(M)), lado = new THREE.Vector3().crossVectors(UPW, h.g.getWorldDirection(new THREE.Vector3())).normalize(), eixo = new THREE.Vector3().setFromMatrixPosition(B.Bip01_Spine1.matrixWorld);
  const falta = a => O.clone().sub(eixo).applyAxisAngle(lado, a).add(eixo).distanceTo(al) - braco; if (!FLUIDO() && falta(0) <= 0) return null;
  // EP63 (24/12): a inclinação é a do alcance inteiro vezes o peso, dividida pela coluna; antes ela entrava toda de uma vez (36° em 3 quadros ao pegar o prego)
  if (FLUIDO()) { const af = IKV.alvo || M.clone().add(IKV.delta), ff = a => O.clone().sub(eixo).applyAxisAngle(lado, a).add(eixo).distanceTo(af) - braco; let A = 0; while (A < .38 && ff(A) > 0) A += .005; if (REC && !REC.falta) REC.inc = [A, IKV.w]; const AC = acabDe(Q); if (AC && AC.A.inc) A = AC.A.inc[AC.l];
    const cs = ['Bip01_Spine1', 'Bip01_Spine2'].filter(n => B[n]); cs.forEach(n => gira(B[n], new THREE.Quaternion().setFromAxisAngle(lado, A * IKV.w * 1.12 / cs.length))); h.g.updateMatrixWorld(true); return al; }
  let a = 0; const lim = .7 * IKV.w; while (a < lim && falta(a) > 0) a = Math.min(lim, a + .01); gira(B.Bip01_Spine1, new THREE.Quaternion().setFromAxisAngle(lado, a)); h.g.updateMatrixWorld(true); return al; };
// ergue (24/12, EP65): clipe de laço numa bancada mais alta que a do clipe (a faca cortava o ar abaixo do tampo): `ergue: metros` no passo do
// seq sobe as DUAS mãos por igual, por cima do clipe (o gesto fica o mesmo)
const ergueMaos = h => { const e = Q && Q._ergue; if (!e) return; const B = h.pz.bones; for (const L of ['L', 'R']) { h.g.updateMatrixWorld(true); marca(B); const m = wpos(B, 'Bip01_' + L + '_Hand'), c = wpos(B, 'Bip01_' + L + '_Forearm'), o = wpos(B, 'Bip01_' + L + '_UpperArm'), hb = B['Bip01_' + L + '_Hand'], q0 = hb.getWorldQuaternion(new THREE.Quaternion());
    ik(B, L, m.addScaledVector(UPW, e), c.sub(o)); gira(hb, q0.multiply(hb.getWorldQuaternion(new THREE.Quaternion()).invert())); segue(B, L); } h.g.updateMatrixWorld(true); };
const posIK = h => { ergueMaos(h); if (!IKV || IKV.w <= 0) return; const B = h.pz.bones, L = IKV.mao, mao = B['Bip01_' + L + '_Hand'], up = B['Bip01_' + L + '_UpperArm'], fo = B['Bip01_' + L + '_Forearm'];
  const alvoT = inclinaPraAlvo(h, B, L); if (alvoT) { const O = wpos(B, up.name), C = wpos(B, fo.name); ik(B, L, alvoT, C.sub(O)); return; }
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
const comeJunto = () => !!(Q && Q._juntos && Q._juntos.some(x => x[3] > .2 && LIVRE_ROSTO.test(x[0])));
const LIVRE_ROSTO = /eat|drink|read|newspaper|book|magazine|wipe|brow|cough|sneeze|smok|yawn|pill|bandage|facepalm|scratch|pushup|situp|burpee/i;   // exercício de chão: as mãos ficam no chão perto do rosto; afastar a mão a enfiava 17 cm no piso (EP62, Bruno 23/12)
const _qx = new THREE.Quaternion(), _ax2 = new THREE.Vector3(), _hp = new THREE.Vector3(), UPW = new THREE.Vector3(0, 1, 0);
const wpos = (B, n) => new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld);
// EIXO DO ROSTO = z local do Bip01_Head (esqueleto do jogo: x = para cima, y = lado, z = frente; medido no idle do EP60). 21/12 (Bruno: "revise a
// movimentação da cabeça"): antes o eixo era "achado" pelo rumo no chão, o x (topo da cabeça) empatava com o z e vencia: o olhar apontava o TOPO
// da cabeça para o alvo (cabeça tombada em toda fala)
const FACE = { a: 2, s: 1 };
const eixoRosto = () => FACE;
const rosto = (h, F) => { const m = h.pz.bones.Bip01_Head.matrixWorld.elements; return new THREE.Vector3(m[F.a * 4] * F.s, m[F.a * 4 + 1] * F.s, m[F.a * 4 + 2] * F.s).normalize(); };
const respira = h => { const B = h.pz.bones, f = (Q && Q.f) || 0, a = Math.sin(f / 120 * Math.PI * 2) * .0105, fw = h.g.getWorldDirection(new THREE.Vector3());
  _ax2.crossVectors(UPW, fw).normalize(); for (const [n, k] of [['Bip01_Spine1', .6], ['Bip01_Spine2', .4]]) if (B[n]) gira(B[n], _qx.setFromAxisAngle(_ax2, a * k)); };
const olhaPara = (h, alvo, w) => { const F = eixoRosto(h); if (!F || w <= 0) return; const B = h.pz.bones; _hp.setFromMatrixPosition(B.Bip01_Head.matrixWorld);
  const d = alvo.clone().sub(_hp); if (d.lengthSq() < 1e-4) return; d.normalize();
  const fw = h.g.getWorldDirection(new THREE.Vector3()), yB = Math.atan2(fw.x, fw.z), rel = ang(Math.atan2(d.x, d.z) - yB);
  // alvo atrás dele: o olhar solta (21/12: o limite de ±60° trocava de lado num quadro, a cabeça dava um tranco de 46° no EP60 T2)
  w *= sm((Math.PI - Math.abs(rel)) / (Math.PI / 3)); if (w <= 0) return; const yT = yB + clamp(rel, -1.05, 1.05), pT = clamp(Math.asin(clamp(d.y, -1, 1)), -.7, .45);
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
  // item comprido (≥ 0,6 m, a vara) não empurra a mão: gira no punho (afastaRosto, 2º laço); empurrar o braço inteiro pulava 24 cm num quadro
  for (const k in MAO) { if (!k.endsWith('|' + lado)) continue; const M = MAO[k]; if (!vis(M.me) || M.tam > .6) continue; M.me.updateMatrixWorld(true);
    for (const v of amostra(M.me.geometry)) { const w = _v2.copy(v).applyMatrix4(M.me.matrixWorld), d = w.distanceTo(hc), e = .225 - d; if (e <= 0) continue;
      if (e > m) m = e; u.addScaledVector(w.sub(hc).normalize(), e * e); } }
  return m > 0 && u.lengthSq() > 1e-12 ? u.normalize().multiplyScalar(m) : null; };
const afastaRosto = h => { const c = h.clip; if (!c || comeJunto() || LIVRE_ROSTO.test(c[0]) || (c[4] && c[4][3] > .3 && LIVRE_ROSTO.test(c[4][0]))) return; const B = h.pz.bones;
  const hc = B.Bip01_HeadNub ? wpos(B, 'Bip01_Head').add(wpos(B, 'Bip01_HeadNub')).multiplyScalar(.5) : wpos(B, 'Bip01_Head').add(new THREE.Vector3(0, .09, 0));
  for (const L of ['L', 'R']) for (let it = 0; it < 4; it++) { const mao = wpos(B, 'Bip01_' + L + '_Hand'), P = repulsa(L, hc, mao); if (!P) break;
    // a mão só TRANSLADA (o giro dela no mundo volta ao do clipe): o item anda junto, sem girar
    const hb = B['Bip01_' + L + '_Hand'], q0 = hb.getWorldQuaternion(new THREE.Quaternion()), cot = wpos(B, 'Bip01_' + L + '_Forearm'), omb = wpos(B, 'Bip01_' + L + '_UpperArm');
    ik(B, L, mao.add(P), cot.sub(omb)); gira(hb, q0.multiply(hb.getWorldQuaternion(new THREE.Quaternion()).invert())); segue(B, L);  }
  // braço esticado (o IK não leva a mão mais longe) e item comprido passando rente à cabeça (a vara no s_fishingstrike, revisores 21/12):
  // o PUNHO gira o item para longe da cabeça, em volta da pega, até 21 cm do centro dela (o portão pede 18), no máximo 25° por quadro
  // (na volta do acab vale também para o item médio, o peixe: ao agachar com ele na mão ele passava na frente do rosto, EP60 T7)
  // item comprido NA FRENTE do rosto (entre ele e a câmera; portão ROSTO TAPADO PELO ITEM): conta a distância no plano da tela (mín 19 cm,
  // na mesma escala dos 21 cm) e o giro o leva de lado na tela, não para longe no espaço
  const cd = cam.getWorldDirection(new THREE.Vector3());
  for (const L of ['L', 'R']) for (let it = 0; it < 3; it++) { const hc2 = centroCabeca(B); let pior = null, dm = .21, pl = false;
    for (const k in MAO) { if (!k.endsWith('|' + L)) continue; const M = MAO[k]; if (!vis(M.me)) continue; M.me.updateMatrixWorld(true);
      for (const v of amostra(M.me.geometry)) { const w = _v2.copy(v).applyMatrix4(M.me.matrixWorld), d = w.distanceTo(hc2); if (d < dm) { dm = d; pior = w.clone(); pl = false; }
        if (M.tam > .6 || (REC && REC.falta && M.tam > .2)) { const r0 = w.clone().sub(hc2), fr = r0.dot(cd); if (fr < .02) { const ds = r0.addScaledVector(cd, -fr).length() * .21 / .19; if (ds < dm) { dm = ds; pior = w.clone(); pl = true; } } } } }
    if (!pior) break; const hb = B['Bip01_' + L + '_Hand'], g0 = wpos(B, 'Bip01_' + L + '_Hand'), r = pior.clone().sub(g0), u = pior.clone().sub(hc2);
    // na tela: o item gira para o lado do eixo dele OPOSTO à cabeça (o ponto mais perto do centro do rosto não dá rumo estável)
    if (pl) { const rn = r.clone().addScaledVector(cd, -r.dot(cd)).normalize(); u.copy(hc2).sub(g0).addScaledVector(cd, -hc2.clone().sub(g0).dot(cd)); u.addScaledVector(rn, -u.dot(rn)).negate(); if (u.lengthSq() < 1e-6) u.copy(rn).cross(cd); } u.normalize();
    u.addScaledVector(r.clone().normalize(), -u.dot(r.clone().normalize())); const rl = r.length(); if (u.lengthSq() < 1e-6 || rl < .05) break;
    const ax = new THREE.Vector3().crossVectors(r, u).normalize(), ang = Math.min(.44, (.215 - dm) / rl * 1.1); gira(hb, new THREE.Quaternion().setFromAxisAngle(ax, ang)); segue(B, L); } };
// ROSTO VISÍVEL NA TELA (revisores 21/12: peixe e vara na frente do rosto na T0/T1, mão no queixo no aceno da T10): além dos 23 cm no espaço,
// a mão e o item da mão ficam fora do QUADRO DO ROSTO na câmera do jogo (que não gira, V1): retângulo de 0,28 × 0,32 m no plano da tela em volta
// do centro da cabeça (≈ 12 px de folga no plano fechado). Ponto dentro do quadro e na frente do rosto empurra a mão de lado na tela (IK, só
// translação, até 3 passos), para o lado em que ela já está; contínuo (a falta muda aos poucos com o clipe). Fora de comer/beber/ler (LIVRE_ROSTO).
const _cd = new THREE.Vector3(), _rt = new THREE.Vector3(), _up = new THREE.Vector3();
const centroCabeca = B => B.Bip01_HeadNub ? wpos(B, 'Bip01_Head').add(wpos(B, 'Bip01_HeadNub')).multiplyScalar(.5) : wpos(B, 'Bip01_Head').add(new THREE.Vector3(0, .09, 0));
// 21/12 (3ª revisão, portão MÃO NO ROSTO: item a ≥ 24 cm do centro da cabeça NA TELA): meia largura 0,25 m (antes 0,14: o peixe e o lixo
// erguidos encostavam no rosto na tela)
const RX = .25, RY0 = -.22, RY1 = .22;
const rostoLivre = h => { const c = h.clip; if (!c || (Q && Q._ergue) || comeJunto() || LIVRE_ROSTO.test(c[0]) || (c[4] && c[4][3] > .3 && LIVRE_ROSTO.test(c[4][0]))) return; const B = h.pz.bones;
  cam.getWorldDirection(_cd); _rt.crossVectors(_cd, UPW).normalize(); _up.crossVectors(_rt, _cd).normalize();
  const fw = h.g.getWorldDirection(new THREE.Vector3()), esq = new THREE.Vector3().crossVectors(UPW, fw).normalize();
  // CONTÍNUO (portão SALTOS, 5 cm num quadro): bordas do quadro do rosto suaves (5 cm), item com peso da pega/larga (maos), aceno pesado pela
  // mistura do clipe e pela diferença de altura das mãos, lado do empurrão suave quando a mão cruza o meio do rosto
  const mw = c[4] ? c[4][3] : 0, wWave = (/wave/.test(c[0]) ? 1 - mw : 0) + (c[4] && /wave/.test(c[4][0]) ? mw : 0);
  const h0 = centroCabeca(B), dyLR = wpos(B, 'Bip01_L_Hand').sub(h0).dot(_up) - wpos(B, 'Bip01_R_Hand').sub(h0).dot(_up), acW = { L: wWave * sm(.5 + dyLR / .2), R: wWave * sm(.5 - dyLR / .2) };
  const itens = (Q && Q._itensMao) || { R: [], L: [] };
  for (const L of ['L', 'R']) for (let it = 0; it < 3; it++) { const hc = centroCabeca(B), mao = wpos(B, 'Bip01_' + L + '_Hand'), pts = [[mao.clone(), 1]];
    // dedos: o osso da mão é o punho; a ponta dos dedos fica ~1,6 × (dedo − punho) adiante
    const fg = B['Bip01_' + L + '_Finger1'] || B['Bip01_' + L + '_Finger0']; if (fg) { const d = wpos(B, fg.name); pts.push([d.clone(), 1], [mao.clone().lerp(d, 1.6), 1]); }
    // item comprido (a vara) fica fora: cruza o quadro do rosto ao puxar/lançar e o empurrão do braço pulava 20 cm; quem o tira do rosto é
    // o giro do punho (pontaDoItem, afastaRosto)
    for (const [M, w] of itens[L]) { if (M.tam > .6) continue; M.me.updateMatrixWorld(true); for (const v of amostra(M.me.geometry)) pts.push([_v2.copy(v).applyMatrix4(M.me.matrixWorld).clone(), w]); }
    // 21/12 (EP60 7,2 s, mão saltou 18 cm): as rampas de 5 cm ligavam o empurrão inteiro num quadro quando o peixe vinha de trás da cabeça
    // para a frente dela (4 cm por quadro em profundidade); agora a profundidade entra em 24 cm (de 20 cm atrás do centro da cabeça, onde a
    // cabeça ainda tapa o item, a 4 cm na frente) e a altura em 10 cm (3 fora do quadro, 7 dentro): o empurrão cresce em vários quadros
    let falta = 0, baixa = 0; for (const [w, pw] of pts) { const r = w.sub(hc), sx = r.dot(_rt), sy = r.dot(_up), dz = -r.dot(_cd), f = RX + .012 - Math.abs(sx); if (f <= 0) continue;
      const p1 = pw * sm((RY1 - sy + .06) / .2) * sm((dz + .5) / .4); falta = Math.max(falta, f * p1 * sm((sy - RY0 + .06) / .2)); baixa = Math.max(baixa, clamp(sy - RY0 + .06, 0, .5) * p1 * sm(f / .06)); }
    // sai pelo lado MAIS PERTO: de lado ou por baixo do rosto (22/12, EP60 T8: o peixe tirado do cesto cruzava na frente do rosto e a mão pulava
    // de um lado para o outro); entre os dois, a troca é contínua
    // a mão que vai para um alvo abaixo do rosto (contato) sai sempre por baixo, no rumo do alvo
    const vai = IKV && IKV.mao === L && mao.dot(UPW) + IKV.delta.y < hc.y - .15 ? sm(IKV.w / .12) : 0, porBaixo = Math.max(vai, sm(.5 + (falta - baixa) / .12)); falta *= 1 - porBaixo; baixa *= porBaixo;
    // aceno (s_emotewave*): a mão que acena sobe até a altura do rosto (punho a ≥ 6 cm abaixo do centro da cabeça), ao lado dele
    const syW = mao.clone().sub(hc).dot(_up), sobe = acW[L] * sm((.1 - mao.clone().sub(hc).dot(_cd)) / .06) * clamp(-.06 - syW, 0, .22);
    // aceno (3ª revisão 21/12, EP60 T10: a mão do tchau na testa, parecia continência): na altura da cabeça (acima dela também) o punho
    // fica a ≥ 34 cm do centro na tela, de lado (cabeça ± 9 cm + a mão de 10 cm virada para ela + 15 cm de folga)
    falta = Math.max(falta, acW[L] * clamp(.34 - Math.abs(mao.clone().sub(hc).dot(_rt)), 0, .25) * sm((syW + .2) / .08));
    if (falta <= .002 && sobe <= .002 && baixa <= .002) break;
    const sxm = mao.clone().sub(hc).dot(_rt), lado = (L === 'L' ? 1 : -1) * esq.dot(_rt), s = Math.tanh((sxm + .04 * lado) / .03);
    const hb = B['Bip01_' + L + '_Hand'], q0 = hb.getWorldQuaternion(new THREE.Quaternion()), cot = wpos(B, 'Bip01_' + L + '_Forearm'), omb = wpos(B, 'Bip01_' + L + '_UpperArm');
    ik(B, L, mao.addScaledVector(_rt, s * falta).addScaledVector(UPW, (sobe - baixa) / Math.max(.5, _up.y)), cot.sub(omb)); gira(hb, q0.multiply(hb.getWorldQuaternion(new THREE.Quaternion()).invert())); segue(B, L); } };
// PONTA DO ITEM COMPRIDO (revisores 21/12: a vara pendia com a ponta no pé no gesto da T2 e no aceno da T10; a linha saía do pé; ao mostrar
// o peixe ficava em pé colada na cabeça): item da mão com ≥ 0,6 m fora do clipe que usa o item (a vara: s_fishing idle/cast/strike/pull) fica
// em diagonal, a ponta para CIMA e para FORA do corpo, do lado da mão (o punho gira; a pega fica onde está). Peso contínuo: até 20° da diagonal
// nada muda, a 50° muda inteiro; na mistura com o clipe da vara, pesa o que pesa o outro clipe
// bolsa pende da mão: não é ferramenta comprida (EP61: ao agachar ela subia em pé na frente do rosto)
const BOLSA_MAO = /^roupa_bag_/;
const USA_VARA = /^s_(fishing(idle|cast|strike|pull)|attackbat|idlebat|walkbat)/, PONTA_I = new WeakMap();
// pontaPara(p): neste quadro, o item comprido da mão aponta para p (ex.: a boia na água no aceno da T10 do EP60); vale até o próximo quadro
let PONTA_ALVO = null;
// aposPose(fn): fn(S) roda no fim do posClip de cada quadro, com a pose FINAL (mão, punho e item já ajustados pelo kit). Para o que sai da ponta
// do item da mão (a linha da vara, revisores 21/12: medida antes do ajuste, a linha saía do ar, longe da ponta)
const APOS = []; export function aposPose(fn) { if (!APOS.includes(fn)) APOS.push(fn); }
export function pontaPara(p) { PONTA_ALVO = p ? new THREE.Vector3(p.x, p.y || 0, p.z) : null; }
const pontaLocal = M => { let t = PONTA_I.get(M); if (t) return t; const g = M.me.geometry; g.computeBoundingBox(); const b = g.boundingBox, s = b.getSize(new THREE.Vector3()), ax = s.x >= s.y && s.x >= s.z ? 'x' : s.y >= s.z ? 'y' : 'z';
  const cen = b.getCenter(new THREE.Vector3()), a = cen.clone(), z = cen.clone(); a[ax] = b.min[ax]; z[ax] = b.max[ax];
  // ponta = a ponta do eixo comprido mais longe da pega (origem do grupo da mão)
  M.g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(M.g.matrixWorld).invert(), m2 = new THREE.Matrix4().multiplyMatrices(inv, M.me.matrixWorld);
  const A = a.clone().applyMatrix4(m2), Z = z.clone().applyMatrix4(m2); t = A.length() > Z.length() ? A : Z; PONTA_I.set(M, t); return t; };
// ITEM MÉDIO NO CONTATO (22/12, EP60 T7/T8: o peixe subia em pé na frente do rosto ao pôr e tirar do cesto): a mão que vai a um alvo abaixo do
// rosto inclina o item para baixo e para fora, no rumo do alvo; o punho gira no máximo 80° e o peso é o do contato
const inclinaItem = h => { if (!IKV || !(IKV.w > 0)) return; const L = IKV.mao, B = h.pz.bones, I = ((Q && Q._itensMao) || {})[L] || []; IKV.incl = null;
  let M = null, w = 0; for (const [m, p] of I) if (m.tam > .2 && m.tam <= .6 && p > w) { M = m; w = p; } if (!M) return;
  const mao = wpos(B, 'Bip01_' + L + '_Hand'), hc = centroCabeca(B); if (mao.y > hc.y - .1) return; M.g.updateMatrixWorld(true);
  const d = pontaLocal(M).clone().applyMatrix4(M.g.matrixWorld).sub(M.g.getWorldPosition(new THREE.Vector3())).normalize(), fora = mao.clone().sub(hc).setY(0).normalize(), alvo = fora.multiplyScalar(.7).setY(-.7).normalize();
  const ax = new THREE.Vector3().crossVectors(d, alvo); if (ax.lengthSq() < 1e-6) return;
  const k = sm(IKV.w / .5) * w * sm((hc.y - .1 - mao.y) / .15), q = new THREE.Quaternion().setFromAxisAngle(ax.normalize(), Math.min(1.4, d.angleTo(alvo)) * k); IKV.incl = q.clone(); gira(B['Bip01_' + L + '_Hand'], q); segue(B, L); };
// BOLSA PENDE (EP61): da pega ao meio dela aponta para baixo e um pouco para fora do corpo; até 35° do prumo nada muda (o balanço do andar é do clipe)
const bolsaPende = h => { const B = h.pz.bones; for (const k in MAO) { const M = MAO[k]; if (!BOLSA_MAO.test(k) || !M.g.visible) continue; const L = k.endsWith('|L') ? 'L' : 'R';
    M.g.updateMatrixWorld(true); const g = M.me.geometry; if (!g.boundingBox) g.computeBoundingBox(); const o = wpos(B, 'Bip01_' + L + '_Hand'), d = g.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(M.me.matrixWorld).sub(o).normalize();
    const fora = wpos(B, 'Bip01_' + L + '_Hand').sub(centroCabeca(B)).setY(0).normalize(), D = fora.multiplyScalar(.35).setY(-1).normalize(), an = d.angleTo(D), w = sm((an - .6) / .5); if (w <= .001) continue;
    const ax = new THREE.Vector3().crossVectors(d, D); if (ax.lengthSq() < 1e-6) continue; const q = new THREE.Quaternion().setFromAxisAngle(ax.normalize(), an * w); if (IKV && IKV.mao === L) IKV.incl = q.clone(); gira(B['Bip01_' + L + '_Hand'], q); segue(B, L); } };
// FERRAMENTA NO TRABALHO (Bruno 24/12, EP63: "revise como ele manuseia as ferramentas"): leva(mao, o) neste quadro põe a mão, com o item rígido nela, no lugar do trabalho, por
// cima de todos os outros ajustes. o.mais = [x, y, z] desloca a mão do clipe (martelar na altura da peça); o.ate = ponto da palma; o.ponta = ponto em que a PONTA do item
// encosta (pinça na peça), com o.de = de onde a mão segura; o.w = peso (rampa no episódio), o.wp = peso só da ponta. Sem isto a pinça apontava para cima e o martelo batia no ar
export function leva(mao, o) { (ctxT()._leva ??= {})[mao] = { w: 1, ...o }; }
const levaPeso = L => { const V = Q && Q._leva && Q._leva[L]; return V ? clamp(V.w) : 0; };
// item da mão, também enquanto o objeto do mapa sobe até ela ou desce dela (maos com `no`)
const naMao = L => Object.entries(MAO).find(([k, m]) => k.endsWith('|' + L) && (m.g.visible || (Q && Q._cai || []).some(c => c.m === m)))?.[1];
// dobra do punho (mão × antebraço, sem o giro em volta do antebraço), em radianos: a mesma conta do portão PUNHO TORCIDO
const dobraDe = (B, L, qm) => { const F = B['Bip01_' + L + '_Forearm'], fq = wq(F).invert(), r = fq.clone().multiply(qm), ax = wpos(B, 'Bip01_' + L + '_Hand').sub(wpos(B, F.name)).applyQuaternion(fq).normalize(), k = ax.x * r.x + ax.y * r.y + ax.z * r.z, m = Math.hypot(k, r.w) || 1; return 2 * Math.acos(Math.min(1, Math.abs(k * k / m + r.w * r.w / m))); };
// (acima do limite a dobra diminui até 0 em 180°: sem isso a mão virava de um lado para o outro num quadro)
// punho no limite: a mão volta para o lado do antebraço e quem inclina é a ferramenta (nunca passa de 72°; o portão reprova em 80°)
const DOBRA_MAX = 72 * Math.PI / 180;
const limitaPunho = (B, L, solto = 0) => { const F = B['Bip01_' + L + '_Forearm'], H = B['Bip01_' + L + '_Hand'], fq = wq(F), r = fq.clone().invert().multiply(wq(H)), ax = wpos(B, H.name).sub(wpos(B, F.name)).applyQuaternion(fq.clone().invert()).normalize();
  const k = ax.x * r.x + ax.y * r.y + ax.z * r.z, tw = new THREE.Quaternion(ax.x * k, ax.y * k, ax.z * k, r.w).normalize(), dob = r.clone().multiply(tw.clone().invert()); if (dob.w < 0) dob.set(-dob.x, -dob.y, -dob.z, -dob.w);
  const an = 2 * Math.acos(Math.min(1, dob.w)); const novo = (an <= DOBRA_MAX ? an : DOBRA_MAX * (Math.PI - an) / (Math.PI - DOBRA_MAX)) * (1 - .65 * solto); if (an < 1e-3 || novo >= an) return; gira(H, fq.multiply(new THREE.Quaternion().slerp(dob, novo / an)).multiply(tw).multiply(wq(H).invert())); segue(B, L); };
// o.ferr = { pega, eixo, face }: ferramenta rígida na mão (EP76: com `ponta` o martelo rodopiava). pega = origem da malha no mundo, eixo = cabo (+y da
// malha), face = lado que bate (+z). Conta direta, sem busca de giro, e DEPOIS da média das mãos (maoSuave achatava o golpe de 26 quadros e soltava o item)
const ferrPose = h => { const V = Q && Q._leva; if (!V) return; const B = h.pz.bones, v3 = a => Array.isArray(a) ? new THREE.Vector3(...a) : a;
  for (const L in V) { const o = V[L], M = o.ferr && naMao(L), wp = clamp(o.w); if (!M || wp <= .001) continue; const H = B['Bip01_' + L + '_Hand'], cot = () => wpos(B, 'Bip01_' + L + '_Forearm').sub(wpos(B, 'Bip01_' + L + '_UpperArm'));
    const vai = p => { const q = wq(H); ik(B, L, p, o.ferr.cot ? v3(o.ferr.cot) : cot()); gira(H, q.multiply(wq(H).invert())); segue(B, L); };
    // pega do jogo (clipe de uma mão) antes de resolver: no clipe de baixo o osso do item passeia e o punho saía dobrado em 150°
    const pr = B[L === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1'], rk = 'ferr|' + L;
    if (!REL1[rk]) { const c = h.clip, pc = h.posClip, cm = h.camadas, q = Object.values(B).map(b => [b, b.quaternion.clone(), b.position.clone()]); h.posClip = null; h.camadas = null; h.clip = ['s_idleaim1h', 0, false]; PZ.sync(h); REL1[rk] = H.matrixWorld.clone().invert().multiply(pr.matrixWorld);
      h.clip = c; h.camadas = cm; q.forEach(([b, r, p]) => { b.quaternion.copy(r); b.position.copy(p); }); h.posClip = pc; h.g.updateMatrixWorld(true); }
    _mw.copy(H.matrixWorld).multiply(REL1[rk]); pr.matrix.copy(_mi.copy(pr.parent.matrixWorld).invert()).multiply(_mw); pr.matrix.decompose(pr.position, pr.quaternion, pr.scale); pr.matrixWorld.copy(_mw); pr.children.forEach(x => x.updateMatrixWorld(true));
    { M.g.updateMatrixWorld(true); const g = M.me.localToWorld(new THREE.Vector3()), eixo = M.me.localToWorld(new THREE.Vector3(0, 1, 0)).sub(g).normalize();   // meia-volta no cabo: a cabeça continua batendo no prego e o punho não torce
      _mw.makeTranslation(g.x, g.y, g.z).multiply(new THREE.Matrix4().makeRotationAxis(eixo, Math.PI)).multiply(new THREE.Matrix4().makeTranslation(-g.x, -g.y, -g.z)).multiply(pr.matrixWorld);
      pr.matrix.copy(_mi.copy(pr.parent.matrixWorld).invert()).multiply(_mw); pr.matrix.decompose(pr.position, pr.quaternion, pr.scale); pr.matrixWorld.copy(_mw); pr.children.forEach(x => x.updateMatrixWorld(true)); }
    SEG[L] = { m0: H.matrixWorld.clone(), p0: pr.matrixWorld.clone(), pr, m: H };
    const y = v3(o.ferr.eixo).clone().normalize(), z = v3(o.ferr.face).clone().addScaledVector(y, -v3(o.ferr.face).dot(y)).normalize(), pt = (a, b, c) => { M.g.updateMatrixWorld(true); return M.me.localToWorld(new THREE.Vector3(a, b, c)); };
    const pI = wpos(B, H.name), qI = wq(H); for (let i = 0; i < 3; i++) { gira(H, new THREE.Quaternion().setFromUnitVectors(pt(0, 1, 0).sub(pt(0, 0, 0)).normalize(), y)); segue(B, L);   // eixos medidos em pontos (a malha é espelhada)
      const c = pt(0, 0, 1).sub(pt(0, 0, 0)); c.addScaledVector(y, -c.dot(y)).normalize(); gira(H, new THREE.Quaternion().setFromAxisAngle(y, Math.atan2(c.clone().cross(z).dot(y), c.dot(z)))); segue(B, L); vai(wpos(B, H.name).add(v3(o.ferr.pega).clone().sub(pt(0, 0, 0)))); }
    if (wp < 1) { const pF = wpos(B, H.name), qF = wq(H); vai(pI.lerp(pF, wp)); gira(H, qI.slerp(qF, wp).multiply(wq(H).invert())); segue(B, L); } } };
const levaPose = h => { const V = Q && Q._leva; if (!V) return; const B = h.pz.bones, v3 = a => Array.isArray(a) ? new THREE.Vector3(...a) : a;
  for (const L in V) { const o = V[L], w = clamp(o.w), wp = clamp(o.wp ?? w), H = B['Bip01_' + L + '_Hand']; if (w <= .001 || o.ferr) continue; const cot = () => wpos(B, 'Bip01_' + L + '_Forearm').sub(wpos(B, 'Bip01_' + L + '_UpperArm'));
    const vai = p => { const q = wq(H); ik(B, L, p, cot()); gira(H, q.multiply(wq(H).invert())); segue(B, L); };
    if (o.mais) vai(wpos(B, H.name).addScaledVector(v3(o.mais), w));
    if (o.pulso) { vai(wpos(B, H.name).lerp(v3(o.pulso), wp)); limitaPunho(B, L, wp); }   // o pulso no ponto (o mesmo osso que o portão mede)
    if (o.ate) vai(wpos(B, H.name).addScaledVector(v3(o.ate).clone().sub(palma(B, L)), w));
    if (o.ponta && wp > .001) { const M = naMao(L); if (!M) { if (o.de) vai(wpos(B, H.name).addScaledVector(v3(o.de).clone().sub(palma(B, L)), wp)); limitaPunho(B, L); continue; }   // ainda sem o item: a palma vai para onde ele é segurado
      const P1 = v3(o.ponta), pI = wpos(B, H.name), qI = wq(H);   // resolve a pose inteira e só depois mistura pelo peso: sem salto ao entrar e ao sair
      const med = () => { M.g.updateMatrixWorld(true); return { a: M.g.getWorldPosition(new THREE.Vector3()), b: pontaLocal(M).clone().applyMatrix4(M.g.matrixWorld) }; };
      for (let i = 0; i < 3; i++) { const m = med(), d = m.b.clone().sub(m.a).normalize(), D = P1.clone().sub(o.de ? v3(o.de) : m.a).normalize(); gira(H, new THREE.Quaternion().setFromUnitVectors(d, D), 1); segue(B, L);
        // a ferramenta pode girar em volta dela mesma: fica no giro em que o punho dobra menos
        const at = wq(H), q1 = new THREE.Quaternion(), custo = f => Math.max(0, dobraDe(B, L, q1.setFromAxisAngle(D, f).multiply(at)) - 1) * 2 + Math.abs(f) * .3; let f = 0, c = custo(0); for (let j = -5; j <= 5; j++) { const x = j * Math.PI / 12, v = custo(x); if (v < c - 1e-4) { c = v; f = x; } } for (let p = Math.PI / 24; p > .004; p /= 2) for (const x of [f - p, f + p]) { const v = custo(x); if (v < c) { c = v; f = x; } }
        gira(H, new THREE.Quaternion().setFromAxisAngle(D, f * (1))); segue(B, L); limitaPunho(B, L); const n = med(); vai(wpos(B, H.name).addScaledVector(P1.clone().sub(n.b), 1)); } limitaPunho(B, L);
      if (wp < 1) { const pF = wpos(B, H.name), qF = wq(H); vai(pI.lerp(pF, wp)); gira(H, qI.slerp(qF, wp).multiply(wq(H).invert())); segue(B, L); } } } };
// bolso(p, ry, mao): o lado do quadril, para guardar e tirar item do inventário com gesto (no jogo é o s_lootmid parado: EquipItem e TransferItemOnSelf.xml)
export const bolso = (p, ry, mao = 'L') => { const [x, z] = giraXZ(mao === 'L' ? -.13 : .13, .22, ry); return new THREE.Vector3(p.x + x, .86, p.z + z); };
const pontaDoItem = h => { const c = h.clip; if (!c) return; const mw = c[4] ? c[4][3] : 0, usa = (USA_VARA.test(c[0]) ? 1 - mw : 0) + (c[4] && USA_VARA.test(c[4][0]) ? mw : 0); if (usa >= .999) return;
  const fw = h.g.getWorldDirection(new THREE.Vector3()), esq = new THREE.Vector3().crossVectors(UPW, fw).normalize();
  for (const k in MAO) { const M = MAO[k]; if (!M.g.visible || !(M.tam > .6) || BOLSA_MAO.test(k)) continue; const L = k.endsWith('|L') ? 'L' : 'R';
    M.g.updateMatrixWorld(true); const o = M.g.getWorldPosition(new THREE.Vector3()), tip = pontaLocal(M).clone().applyMatrix4(M.g.matrixWorld), d = tip.sub(o).normalize();
    // ponta para cima e para o LADO NA TELA em que a mão está (nunca cruza o rosto; a boia pendurada também não); com pontaPara(alvo) na tomada
    // (linha na água), a ponta vai para o alvo, 35° acima dele
    let D; if (PONTA_ALVO) { D = PONTA_ALVO.clone().sub(o); D.y = 0; D.normalize(); D.y = .7; D.normalize(); }
    else { cam.getWorldDirection(_cd); _rt.crossVectors(_cd, UPW).normalize(); const B = h.pz.bones, hc = centroCabeca(B), sx = wpos(B, 'Bip01_' + L + '_Hand').sub(hc).dot(_rt);
      const sl = Math.tanh((sx + .03 * Math.sign(esq.dot(_rt) * (L === 'L' ? 1 : -1))) / .05); D = new THREE.Vector3(0, .8, 0).addScaledVector(_rt, sl * .6).normalize(); }
    // e a ponta nunca abaixo do quadril fora da pesca (portão PONTA NO CHÃO): ponta a menos de 25 cm acima da pelve já corrige inteiro
    const tipY = o.y + d.y * pontaLocal(M).length() * M.g.getWorldScale(new THREE.Vector3()).x, py = wpos(h.pz.bones, 'Bip01_Pelvis').y;
    const w = Math.max(sm((Math.acos(clamp(d.dot(D), -1, 1)) - .35) / .52), sm((py + .3 - tipY) / .12)) * (1 - usa) * (1 - levaPeso(L)); if (w <= .001) continue;
    // gira o PUNHO (o item fica no encaixe do jogo: portão ITEM VIRADO NA MÃO)
    const qW = new THREE.Quaternion().setFromUnitVectors(d, D); gira(h.pz.bones['Bip01_' + L + '_Hand'], qW, w); segue(h.pz.bones, L); M.g.updateMatrixWorld(true); } };
// PEIXE MOSTRADO DE FLANCO (revisores 21/12: o robalo ficava de quina, 1 dedo de largura, colado na vara): o peixe da mão (malha *_hand_*)
// gira no punho (o peixe fica no encaixe do jogo) até o lado largo (o eixo mais fino da malha) ficar para a câmera; ao tirar da água (s_fishpickup) entra depois do contato
const PEIXE_MAO = /_hand_/, FINO = new WeakMap();
const eixoFino = M => { let a = FINO.get(M); if (a) return a; const g = M.me.geometry; g.computeBoundingBox(); const s = g.boundingBox.getSize(new THREE.Vector3());
  const k = s.x <= s.y && s.x <= s.z ? 'x' : s.y <= s.z ? 'y' : 'z', v = new THREE.Vector3(); v[k] = 1; M.me.updateMatrix(); a = v.transformDirection(M.me.matrix).clone(); FINO.set(M, a); return a; };
// o eixo mais LONGO da malha (o comprimento do peixe): a pega do jogo do peixe pequeno fica no meio do corpo, e "da pega ao meio" não dava o comprimento
const LONGO = new WeakMap(), eixoLongo = M => { let a = LONGO.get(M); if (a) return a; const g = M.me.geometry; g.computeBoundingBox(); const s = g.boundingBox.getSize(new THREE.Vector3());
  const k = s.x >= s.y && s.x >= s.z ? 'x' : s.y >= s.z ? 'y' : 'z', v = new THREE.Vector3(); v[k] = 1; M.me.updateMatrix(); a = v.transformDirection(M.me.matrix).clone(); LONGO.set(M, a); return a; };
const poeNoMundo = (g, p, q) => { g.quaternion.copy(g.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); g.position.copy(g.parent.worldToLocal(p.clone())); g.updateMatrixWorld(true); };
const flanco = h => { const c = h.clip; if (!c) return; let w0 = 1, w = 1; if (/^s_fishpickup/.test(c[0])) w0 = sm((c[1] - 24) / 16); if (w0 <= .001) return;
  cam.getWorldDirection(_cd); for (const k in MAO) { const M = MAO[k]; if (!M.g.visible || !PEIXE_MAO.test(M.nome)) continue;
    M.g.updateMatrixWorld(true); const n = eixoFino(M).clone().transformDirection(M.g.matrixWorld), alvo = _cd.clone().multiplyScalar(n.dot(_cd) > 0 ? 1 : -1);
    // perto de 90° (de quina) os dois lados empatam: o peso cai a 0 em vez de virar o peixe de uma vez
    w = w0 * sm(Math.abs(n.dot(_cd)) / .25);
    const L = k.endsWith('|L') ? 'L' : 'R', P = wpos(h.pz.bones, 'Bip01_' + (L === 'L' ? 'Prop2' : 'Prop1'));
    const qd = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(n, alvo), w);
    poeNoMundo(M.g, M.g.getWorldPosition(new THREE.Vector3()).sub(P).applyQuaternion(qd).add(P), qd.multiply(M.g.getWorldQuaternion(new THREE.Quaternion()))); M.g.userData.deitado = w > .01; } };
// PEIXE PRESO NA MÃO (21/12, Bruno: "revise o peixe na mão"): no encaixe cru a mão só encostava na ponta do rabo (o robalo) ou ficava ao lado do
// peixe (o bluegill): parecia flutuar. A malha anda (sem girar) até a PALMA (osso Prop) ficar dentro do peixe, na base do rabo (18% do comprimento a
// partir da ponta presa): os dedos cobrem o peixe. Volta à posição do encaixe a cada quadro antes de medir (determinístico em qualquer ordem)
const _pv = new THREE.Vector3(), assentaPeixe = h => { const B = h.pz.bones; for (const k in MAO) { const M = MAO[k]; if (!PEIXE_MAO.test(M.nome)) continue;
    M.g.position.copy(M.base); M.g.quaternion.copy(M.baseQ); M.g.userData.deitado = false; if (!vis(M.me)) continue; const L = k.endsWith('|L') ? 'L' : 'R', pr = B['Bip01_' + (L === 'L' ? 'Prop2' : 'Prop1')];
    M.g.updateWorldMatrix(true, true); const P = new THREE.Vector3().setFromMatrixPosition(pr.matrixWorld), a = eixoLongo(M).clone().transformDirection(M.g.matrixWorld);
    const vs = amostra(M.me.geometry).map(v => _pv.copy(v).applyMatrix4(M.me.matrixWorld).clone()), ts = vs.map(v => v.clone().sub(P).dot(a));
    let t0 = Math.min(...ts), t1 = Math.max(...ts); if (-t0 > t1) { a.negate(); ts.forEach((t, j) => ts[j] = -t); [t0, t1] = [-t1, -t0]; }
    const len = t1 - t0, tg = t0 + .18 * len, c = new THREE.Vector3(); let n = 0; vs.forEach((v, j) => { if (Math.abs(ts[j] - tg) < .12 * len) { c.add(v); n++; } }); if (!n) continue;
    // o meio da seção do peixe na altura da pega
    const corte = c.divideScalar(n); corte.addScaledVector(a, tg - corte.clone().sub(P).dot(a));
    const q = M.g.parent.worldToLocal(M.g.getWorldPosition(new THREE.Vector3()).add(P.clone().sub(corte))); M.g.position.copy(q); M.g.updateMatrixWorld(true); } };
// MOSTRAR O ITEM (revisores 21/12, T0/T1/T4 do EP60: o peixe ficava em pé colado na vara ao lado da cabeça, ou escondido no peito): mostra({ mao,
// peso }) neste quadro leva a mão para a ALTURA DO PEITO, com o braço AFASTADO para o lado dela na tela (lado 0,36 m do esterno) e um pouco para a
// câmera (0,14 m); o item fica DE PERFIL (lado largo para a câmera) e o comprimento sai da mão para fora, 15° acima da horizontal. Contínuo pelo
// peso (rampa no episódio); por cima do clipe, como a mão no alvo. O resto da camada (rosto livre, ponta da vara) vem depois e respeita isto.
// o.tela (1 = direita, −1 = esquerda na tela): fixa o lado para onde o item aponta (3ª revisão 21/12, EP60 T8: ao levantar do agachado o lado pelos
// ombros virou num quadro, o peixe passou a apontar para o rosto e o kit empurrou a mão 14 cm: SALTO)
// aceno(): na tomada com a mão no alto perto do rosto (tchau do jogo), o kit não refaz o afastamento do rosto depois da média das mãos (dava tranco)
export function aceno() { ctxT()._acena = true; }
export function mostra(o = {}) { const T = ctxT(); T._mostra = { mao: o.mao || 'L', w: clamp(o.peso ?? 1), lado: o.lado ?? .36, frente: o.frente ?? .14, alt: o.alt ?? 0, sobe: o.sobe ?? 15, tela: o.tela || 0, dorso: o.dorso || 0 }; }
const mostraPose = h => { const M0 = Q && Q._mostra; if (!M0 || M0.w <= .001) return; const B = h.pz.bones, L = M0.mao, w = M0.w; if (!B['Bip01_' + L + '_Hand']) return;
  const fw = new THREE.Vector3(Math.sin(h.g.rotation.y), 0, Math.cos(h.g.rotation.y)), omb = wpos(B, 'Bip01_' + L + '_UpperArm'), ombO = wpos(B, 'Bip01_' + (L === 'L' ? 'R' : 'L') + '_UpperArm');
  const fora = omb.clone().sub(ombO).setY(0).normalize(), cot = wpos(B, 'Bip01_' + L + '_Forearm'), mao = wpos(B, 'Bip01_' + L + '_Hand'), U = cot.distanceTo(omb), F = mao.distanceTo(cot);
  // como quem mostra o que pescou: o cotovelo junto do corpo, o antebraço para a frente e um pouco para cima, a palma na altura da barriga;
  // o punho fica como no clipe (alinhado com o antebraço: nada de mão torcida)
  const c1 = omb.clone().addScaledVector(fora, U * .3).addScaledVector(fw, U * .15); c1.y -= U * .92;
  const alvo = c1.clone().addScaledVector(fw, F * .85).addScaledVector(fora, F * .42); alvo.y += F * .38 + M0.alt;
  ik(B, L, mao.lerp(alvo, w), cot.sub(omb).lerp(c1.sub(omb), w)); segue(B, L); };
// o item mostrado: deitado de perfil, apoiado na palma, a cabeça para fora do corpo, o dorso para cima e um pouco inclinado para a câmera ver o lado
// agachado com o peixe (guardar, pousar) ele também fica deitado: em pé pelo rabo entre as duas mãos não se lia como segurar
const agachado = B => { if (!B.Bip01_L_Thigh || !B.Bip01_L_Calf || !B.Bip01_L_Foot) return 0; const c = wpos(B, 'Bip01_L_Thigh'), j = wpos(B, 'Bip01_L_Calf'), f = wpos(B, 'Bip01_L_Foot');
  return sm((.85 - (c.y - Math.min(f.y, wpos(B, 'Bip01_R_Foot').y)) / (c.distanceTo(j) + j.distanceTo(f))) / .25); };
const mostraItem = h => { const M0 = Q && Q._mostra, B = h.pz.bones, baixo = agachado(B);
  for (const L of ['L', 'R']) { const m = M0 && M0.mao === L ? M0.w : 0; if (Math.max(m, baixo) > .001) deitaItem(h, L, Math.max(m, baixo), m > .001 ? M0 : { tela: 0, sobe: 0 }); } };
const deitaItem = (h, L, w, M0) => { const B = h.pz.bones;
  cam.getWorldDirection(_cd); _rt.crossVectors(_cd, UPW).normalize(); const fr = _cd.clone().negate().setY(0).normalize();
  const dl = wpos(B, 'Bip01_' + L + '_UpperArm').sub(wpos(B, 'Bip01_' + (L === 'L' ? 'R' : 'L') + '_UpperArm')).dot(_rt), TG = Q && PES[Q.T + ':' + Q.len];
  let s = M0.tela ? Math.sign(M0.tela) : Math.abs(dl) > .06 ? Math.sign(dl) : (L === 'L' ? -1 : 1); if (TG && TG.gestoLado === s) s = -s;   // item e gesto em lados opostos da tela
  for (const k in MAO) { if (!k.endsWith('|' + L)) continue; const M = MAO[k]; if (!vis(M.me) || !PEIXE_MAO.test(M.nome)) continue; M.g.updateWorldMatrix(true, true);
    const P = wpos(B, 'Bip01_' + (L === 'L' ? 'Prop2' : 'Prop1')), gp = M.g.getWorldPosition(new THREE.Vector3()), gq = M.g.getWorldQuaternion(new THREE.Quaternion()), esc = M.g.getWorldScale(new THREE.Vector3()).x;
    M.me.updateMatrix(); M.me.geometry.computeBoundingBox(); const centro = M.me.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(M.me.matrix);
    const l = eixoLongo(M).clone(); if (centro.dot(l) < 0) l.negate(); const n = eixoFino(M).clone(), u = new THREE.Vector3().crossVectors(n, l).normalize();
    const ext = e => { let a = 1e9, b = -1e9; for (const v of amostra(M.me.geometry)) { const t = _pv.copy(v).applyMatrix4(M.me.matrix).dot(e); a = Math.min(a, t); b = Math.max(b, t); } return (b - a) * esc; };
    const D = _rt.clone().multiplyScalar(s).addScaledVector(UPW, Math.tan(Math.min(M0.sobe, 10) * Math.PI / 180)).normalize();
    const Up = UPW.clone().addScaledVector(fr, -.45); Up.addScaledVector(D, -Up.dot(D)).normalize();
    const base = (a, b) => new THREE.Matrix4().makeBasis(a, b, new THREE.Vector3().crossVectors(a, b));
    const qa = new THREE.Quaternion().setFromRotationMatrix(base(D, Up).multiply(base(l, u).transpose()));
    const C = P.clone().addScaledVector(D, ext(l) * .22).addScaledVector(Up, Math.max(ext(u) * .45, .06 * ESC)), pa = C.sub(centro.clone().multiplyScalar(esc).applyQuaternion(qa));
    poeNoMundo(M.g, gp.lerp(pa, w), gq.slerp(qa, w)); M.g.userData.deitado = M.g.userData.deitado || w > .01; break; } };
// GESTO LEGÍVEL (3ª revisão 21/12, EP60 T2/T6/T8: o polegar do jogo (s_thumbsup, s_emotethumbsdown) ficava na cintura, atrás do item, do corpo
// ou da cabeça baixa da decepção, e não se lia). 4ª revisão 21/12 (P-1/P-2/P-3: na T8 o joinha virou "duas mãos no peixe", na T2 o punho
// ficava parado sem polegar à vista, na T6 lia como "apontar para o chão" com o tronco inclinado e a cabeça baixa): todo gesto de mão do jogo
// (joinha, polegar para baixo) usa a mão ESQUERDA (medido nos clipes: só os ossos L mexem) e fica assim:
//   - mão na ALTURA DO PEITO PARA O ROSTO (3 cm abaixo do osso da cabeça), AO LADO do corpo na tela (0,30 m do eixo, do lado do ombro dela) e
//     0,14 m para a câmera: nunca na frente do peito, do item ou do rosto;
//   - o POLEGAR aponta para cima/baixo NA TELA (o eixo do Finger0 vai ao "cima" da câmera, ou ao contrário) e os nós dos dedos para a câmera;
//     os dedos ficam fechados como no quadro de maior curva do clipe (o punho com o polegar do próprio jogo) durante todo o gesto;
//   - o TRONCO fica em pé (inclinação > 8° volta ao prumo) e o ROSTO vem para a câmera (a decepção e o olhar cedem);
//   - SEGURA ≥ 1 s inteiro: entra em 8 quadros do clipe e sai nos 10 finais (s_thumbsup a 1×: 1,1 s; s_emotethumbsdown: 1,8 s).
// Mão do gesto ocupada (item): o gesto vai para a outra, se livre; as duas ocupadas: sem gesto ('KIT: gesto sem mão livre').
const GESTO = /^s_(emote)?thumbs/, POLEGAR = { s_thumbsup: 1, s_emotethumbsdown: -1 };
const envG = (nome, q) => { const n = PZ.clipLen(nome) || 60; return sm(q / 8) * sm((n - q) / 10); };
const PICO_G = {};   // clipe -> { Finger0, Finger1 } locais (quatérnio) no quadro de maior curva dos dedos da esquerda
const picoDedos = nome => { if (PICO_G[nome] !== undefined) return PICO_G[nome]; const c = PZ.MODELS && PZ.MODELS.clips[nome]; let r = null;
  const d1 = c && c.b.Bip01_L_Finger1, d0 = c && c.b.Bip01_L_Finger0;
  if (d1 && d0) { let best = 0, k = 0; for (let i = 0; i < d1.r.length / 4; i++) { const dot = Math.abs(d1.r[0] * d1.r[i * 4] + d1.r[1] * d1.r[i * 4 + 1] + d1.r[2] * d1.r[i * 4 + 2] + d1.r[3] * d1.r[i * 4 + 3]); if (1 - dot > best) { best = 1 - dot; k = i; } }
    const q = (d, i) => { const j = Math.min(i, d.r.length / 4 - 1); return new THREE.Quaternion().fromArray(d.r, j * 4).conjugate(); }; r = { Finger0: q(d0, k), Finger1: q(d1, k) }; }
  return PICO_G[nome] = r; };
const gestoPose = h => { const c = h.clip; if (!c) return; const B = h.pz.bones, mw = c[4] ? c[4][3] : 0;
  const wa = GESTO.test(c[0]) ? (1 - mw) * envG(c[0], c[1]) : 0, wb = c[4] && GESTO.test(c[4][0]) ? mw * envG(c[4][0], c[4][1]) : 0, w = wa + wb; if (w <= .001) return;
  const nome = wa >= wb ? c[0] : c[4][0], livre = ['L', 'R'].filter(l => !(Q && Q.maos && Q.maos[l]));
  if (!livre.length) { kit('gesto sem mão livre', nome, Q ? 'T' + Q.T : ''); return; }
  const L = livre.includes('L') ? 'L' : 'R', hb = B['Bip01_' + L + '_Hand']; if (!hb) return;
  cam.getWorldDirection(_cd); _rt.crossVectors(_cd, UPW).normalize(); const fr = _cd.clone().negate(); fr.y = 0; fr.normalize(); _up.set(0, 1, 0).applyQuaternion(cam.quaternion);
  // tronco em pé: da pelve ao pescoço, o que passa de 8° do prumo volta (no osso da coluna de baixo: braços e cabeça vão junto)
  const raiz = B.Bip01_Spine || B.Bip01_Spine1, pe = wpos(B, 'Bip01_Pelvis'), pc = wpos(B, B.Bip01_Neck ? 'Bip01_Neck' : 'Bip01_Head'), tr = pc.sub(pe).normalize(), inc = Math.acos(clamp(tr.y, -1, 1));
  if (raiz && inc > 8 * Math.PI / 180) { const ax = new THREE.Vector3().crossVectors(tr, UPW); if (ax.lengthSq() > 1e-8) gira(raiz, _qx.setFromAxisAngle(ax.normalize(), (inc - 8 * Math.PI / 180) * w)); }
  // rosto para a câmera (o olhar e a decepção cedem ao gesto)
  _hp.setFromMatrixPosition(B.Bip01_Head.matrixWorld); olhaPara(h, ALVO_CAM(), .7 * w);
  // dedos fechados com o polegar (quadro de maior curva do clipe; espelhado na direita, se for ela)
  const P = picoDedos(nome); if (P) for (const k of ['Finger0', 'Finger1']) { const b = B['Bip01_' + L + '_' + k]; if (!b) continue; const q = P[k].clone(); if (L === 'R') { q.x = -q.x; q.y = -q.y; }
    b.quaternion.slerp(q, w); b.updateMatrix(); b.matrixWorld.multiplyMatrices(b.parent.matrixWorld, b.matrix); b.children.forEach(x => x.updateMatrixWorld(true)); }
  // mão ao lado do corpo, entre o peito e o rosto
  const sp = wpos(B, B.Bip01_Spine2 ? 'Bip01_Spine2' : 'Bip01_Spine1'), hd = wpos(B, 'Bip01_Head'), omb = wpos(B, 'Bip01_' + L + '_UpperArm'), ombO = wpos(B, 'Bip01_' + (L === 'L' ? 'R' : 'L') + '_UpperArm');
  const dl = omb.clone().sub(ombO).dot(_rt), s = Math.abs(dl) > .06 ? Math.sign(dl) : (L === 'L' ? -1 : 1); if (Q) Q._gestoLado = { s, w };
  // (a câmera do alto desce na tela o que vem para ela: 0,14 para a frente e só 3 cm abaixo do osso da cabeça = na tela, entre o queixo e o ombro)
  const alvo = sp.clone().addScaledVector(_rt, s * .3).addScaledVector(fr, .14); alvo.y = hd.y - .03;
  const mao = wpos(B, 'Bip01_' + L + '_Hand'), cot = wpos(B, 'Bip01_' + L + '_Forearm');
  ik(B, L, mao.lerp(alvo, w), cot.sub(omb).addScaledVector(UPW, -.3).addScaledVector(_rt, s * .3)); segue(B, L);
  // polegar na tela: o eixo do Finger0 (o comprimento do polegar) vai ao cima/baixo da câmera; os nós dos dedos para a câmera
  const f0 = B['Bip01_' + L + '_Finger0']; if (!f0) return; const sg = POLEGAR[nome] || 1, quer = _up.clone().multiplyScalar(sg);
  const eixo = o => new THREE.Vector3().setFromMatrixColumn(o.matrixWorld, 0).normalize();
  gira(hb, new THREE.Quaternion().setFromUnitVectors(eixo(f0), quer), w);
  const n0 = eixo(hb), nP = n0.addScaledVector(quer, -n0.dot(quer)), cP = fr.clone().addScaledVector(quer, -fr.dot(quer));
  if (nP.lengthSq() > 1e-6 && cP.lengthSq() > 1e-6) { nP.normalize(); cP.normalize(); gira(hb, _qx.setFromAxisAngle(quer, Math.atan2(new THREE.Vector3().crossVectors(nP, cP).dot(quer), nP.dot(cP))), w); }
  segue(B, L); };
// ITEM QUE CAI DA MÃO (3ª revisão 21/12, EP60 T2: o lixo ficava na mão do polegar para baixo): maos(..., [{ q, mao, larga, onde, chao, cai: N,
// afunda: M }]) solta o item no quadro q e ele cai em N quadros da mão até `onde` (na horizontal reto, na vertical acelerando, de pé no fim);
// com afunda, na água: desce 10 cm em M quadros e some. A posição vem da mão na pose FINAL do quadro (contínuo com o item na mão)
// a malha da mão e a da mesa são o mesmo modelo, mas podem ter sido gravadas em eixos diferentes (pinça: comprida em y na mão, em x na mesa): acha o giro,
// a escala e o deslocamento entre as duas por 3 vértices do mesmo índice e confere nos outros. Modelo diferente = null
const CASA = new Map(), casaMalha = (ga, gb) => { const k = ga.uuid + gb.uuid; if (CASA.has(k)) return CASA.get(k); const A = ga.attributes.position, B = gb.attributes.position, n = A.count; let r = null;
  if (n === B.count) { const V = (P, i) => new THREE.Vector3().fromBufferAttribute(P, i), mais = f => { let j = 0, d = -1; for (let i = 0; i < n; i++) { const x = f(V(A, i)); if (x > d) { d = x; j = i; } } return j; };
    const a0 = V(A, 0), i0 = mais(p => p.distanceTo(a0)), p0 = V(A, i0), i1 = mais(p => p.distanceTo(p0)), e = V(A, i1).sub(p0).normalize(), i2 = mais(p => p.clone().sub(p0).cross(e).length());
    const base = (P, M) => { const W = i => M ? V(P, i).applyMatrix4(M) : V(P, i), o = W(i0), x = W(i1).sub(o), l = x.length(); x.normalize(); const y = W(i2).sub(o); y.addScaledVector(x, -y.dot(x)).normalize(); return { o, l, q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y))) }; };
    const X = base(A), Y = base(B), t = { giro: (me, P) => base(P, me.matrixWorld).q.multiply(Y.q.clone().invert()), a: X.o, b: Y.o, s: Y.l / X.l, q: Y.q.clone().multiply(X.q.clone().invert()) }; let erro = 0; for (let i = 0; i < n; i += Math.max(1, n >> 6)) erro = Math.max(erro, V(A, i).sub(t.a).multiplyScalar(t.s).applyQuaternion(t.q).add(t.b).distanceTo(V(B, i)) / Y.l); if (erro < .03) r = t; }
  CASA.set(k, r); return r; };
const caiPose = () => { const l = Q && Q._cai; if (!l || !l.length) return; l.forEach(({ g, m, u, arco }) => { if (!m) return; m.g.updateMatrixWorld(true);
  const a = _b.setFromObject(m.g).getCenter(new THREE.Vector3());
  // mesma malha na mão e no chão (taco, EP61): sai exatamente da pose da mão e gira até a do chão (e ao contrário na pega); malha diferente: só tomba
  let mc = null; g.traverse(o => { if (o.isMesh && !mc) mc = o; }); g.updateMatrixWorld(true);
  const K = mc && casaMalha(m.me.geometry, mc.geometry);
  if (K) { m.me.updateWorldMatrix(true, false); const qm = K.giro(m.me, m.me.geometry.attributes.position), qc = K.giro(mc, mc.geometry.attributes.position);   // giros medidos nos vértices do mundo, nos eixos da malha da mesa
    // dois movimentos, como a mão faz: o eixo da ferramenta se alinha pelo caminho curto e ela rola sobre ele (o giro único jogava a pinça para o alto)
    const v = 1 - sm(u), eL = pontaLocal(m).clone().applyMatrix4(m.g.matrixWorld).sub(m.g.getWorldPosition(new THREE.Vector3())).normalize().applyQuaternion(qm.clone().invert()), dC = eL.clone().applyQuaternion(qc), dM = eL.clone().applyQuaternion(qm);
    const S1 = new THREE.Quaternion().setFromUnitVectors(dC, dM), rl = qm.clone().multiply(S1.clone().multiply(qc).invert()), sg = rl.x * dM.x + rl.y * dM.y + rl.z * dM.z, fi = ang(2 * Math.atan2(sg, rl.w)), Sv = new THREE.Quaternion().slerp(S1, v);
    // o cabo não sai da palma enquanto gira: só se separa da mão junto da mesa (EP63: o martelo girava solto ao lado da mão)
    const pm = palma(S.pz.bones, m === MAO[m.nome + '|L'] ? 'L' : 'R'), pl = m.me.worldToLocal(pm.clone()).sub(K.a).multiplyScalar(K.s).applyQuaternion(K.q).add(K.b), mesa = mc.localToWorld(pl.clone());
    g.quaternion.premultiply(Sv).premultiply(new THREE.Quaternion().setFromAxisAngle(dC.clone().applyQuaternion(Sv), fi * v)); g.updateMatrixWorld(true);
    g.position.add(pm.lerp(mesa, sm(clamp(u * 3 - 2))).sub(mc.localToWorld(pl.clone()))); g.updateMatrixWorld(true); return; }
  else g.rotation.x = (1 - u) ** (arco ? 3 : 1) * .9;
  g.updateMatrixWorld(true); const z = _b.setFromObject(g).getCenter(new THREE.Vector3());
  g.position.add(new THREE.Vector3(lerp(a.x, z.x, u), arco ? Math.max(z.y, lerp(a.y, z.y, u * u)) + .24 * u * (1 - u) : lerp(a.y, z.y, u * u), lerp(a.z, z.z, u)).sub(z)); g.updateMatrixWorld(true); }); };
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
// ROUPA POR CENA (Bruno, 22/12): guardaRoupa({ nome: { casaco: [malha, textura, cor, folga, fechado], chapeu: [...], cabelo: [...], corpo: [camadas] } }) monta as
// peças do jogo uma vez; roupa('nome') na tomada veste neste quadro (sem chamada = a roupa de sempre). casaco troca a jaqueta (false = sem casaco;
// fechado false = colete, braços à mostra); corpo troca camisa, calça e bota pintadas na pele
const PECAS = {}, CORPO = {};
export function guardaRoupa(defs) { for (const [nome, d] of Object.entries(defs)) { const p = PECAS[nome] = {};
    if (d.casaco) p.casaco = PZ.vestir(S, 'roupa_' + nome + '_c', d.casaco[0], d.casaco[1], { tint: d.casaco[2], folga: d.casaco[3] || null });
    if (d.chapeu) p.chapeu = PZ.chapeu(S, 'roupa_' + nome + '_h', d.chapeu[0], d.chapeu[1], d.chapeu[2]);
    if (d.cabelo) p.cabelo = PZ.vestir(S, 'roupa_' + nome + '_k', d.cabelo[0], d.cabelo[1], { tint: d.cabelo[2] });
    Object.values(p).forEach(m => { m.visible = false; m.userData.roupa = nome; });
    CORPO[nome] = { tira: d.casaco !== undefined, map: d.corpo ? PZ.corpo(S, d.corpo, d.casaco && d.casaco[4] !== false ? ['leftarm', 'rightarm'] : []) : null }; } }
export function roupa(nome) { const T = ctxT(); T._roupa = nome; }
let CORPO0 = null;
const vesteRoupa = (n = Q && Q._roupa) => { const nomes = Object.keys(PECAS); if (!nomes.length) return; const p = PECAS[n] || {}, c = CORPO[n] || {};
  for (const k of nomes) for (const m of Object.values(PECAS[k])) m.visible = k === n;
  if (S.pz.meshes.wear0) S.pz.meshes.wear0.visible = !c.tira; if (S.pz.meshes.hair) S.pz.meshes.hair.visible = !(p.cabelo || p.chapeu);
  const m = S.pz.meshes.body.material; if (!CORPO0) CORPO0 = m.map; const map = c.map || CORPO0;
  if (m.map !== map) { if (m.emissiveMap === m.map) m.emissiveMap = map; m.map = map; m.needsUpdate = true; } };
// ---------- ACABAMENTO DE MOVIMENTO (22/12, Bruno: "animações mais fluidas e bem aplicadas") ----------
// Tudo sai de um ENSAIO da tomada inteira (acab: uma vez por tomada, guardado), então continua sem estado entre quadros:
//   passos     o pé só sai do lugar com PASSO: na mistura de dois clipes e no giro do corpo os pés do jogo escorregavam; agora cada pé fica
//              plantado (IK da perna) e, quando o corpo pede (> 4,5 cm ou > 17°), levanta e vai em 9 quadros aonde o clipe vai precisar dele, um de cada vez
//   maoSuave   as correções do kit sobre o braço (alvo, gesto, mostrar o item, rosto livre) entram com média móvel de ±9 quadros: o movimento do clipe
//              do jogo fica inteiro, só o que o kit soma perde o tranco (a mão pulava 17–25 cm num quadro quando uma regra ligava)
//   antecipa   no giro, a cabeça vai na frente do corpo (olha antes de virar), até 30°
const ACAB = {}; let REC = null;
const acabDe = T => { if (!T || MEDIR || (REC && !REC.falta)) return null; const A = ACAB[T.T + ':' + T.len]; if (!A) return null; const l = Math.max(0, Math.min(T.len - 1, Math.round(T._lfP ?? T.lf))); return { A, l }; };
const wq = o => o.getWorldQuaternion(new THREE.Quaternion());
// IK da perna: leva o tornozelo a T, joelho para o lado em que já está
export const perna = (B, L, T) => { const U = B['Bip01_' + L + '_Thigh'], F = B['Bip01_' + L + '_Calf'], H = 'Bip01_' + L + '_Foot', s = wpos(B, U.name), e = wpos(B, F.name), h = wpos(B, H), a = e.distanceTo(s), b = h.distanceTo(e);
  const d = Math.min(a + b - 1e-3, Math.max(Math.abs(a - b) + 1e-3, T.distanceTo(s))), dir = T.clone().sub(s).normalize(), cos = (a * a + d * d - b * b) / (2 * a * d), sen = Math.sqrt(Math.max(0, 1 - cos * cos));
  const j = e.clone().sub(s), lado = j.addScaledVector(dir, -j.dot(dir)); if (lado.lengthSq() < 1e-8) return; lado.normalize(); const e2 = s.clone().addScaledVector(dir, a * cos).addScaledVector(lado, a * sen);
  gira(U, new THREE.Quaternion().setFromUnitVectors(e.sub(s).normalize(), e2.sub(s).normalize()));
  const e3 = wpos(B, F.name), h3 = wpos(B, H), t3 = s.clone().addScaledVector(dir, d); gira(F, new THREE.Quaternion().setFromUnitVectors(h3.sub(e3).normalize(), t3.sub(e3).normalize())); };
const dedoPe = (B, L) => B['Bip01_' + L + '_Toe0'] ? 'Bip01_' + L + '_Toe0' : 'Bip01_' + L + '_Foot';
// QUADRIL MACIO (EP63 24/12): apoiar() põe o ponto mais baixo no chão e, na troca do pé de apoio, o corpo subia 3 cm num quadro. O corpo segue a média de ±7 quadros e a perna
// (IK) compensa: o pé fica onde estava
const quadrilMacio = Y => Y.map((y, l) => { let a = 0, w = 0; for (let i = -7; i <= 7; i++) { const p = Math.exp(-(i * i) / 14); a += Y[clamp(l + i, 0, Y.length - 1)] * p; w += p; } return clamp(a / w - y, -.03, .03); });
// inclinação do tronco no contato: em toda a rampa vale a do momento em que a mão chega (peso máximo); medida a cada quadro ela subia e descia enquanto ele ainda andava
const inclinaJunto = I => { const r = I.map(() => 0); for (let l = 0; l < I.length; l++) { if (!(I[l][1] > 0)) continue; let b = l; while (b + 1 < I.length && I[b + 1][1] > 0) b++; const t = I.slice(l, b + 1), mw = Math.max(...t.map(x => x[1])), c = t.filter(x => x[1] >= mw - .02), a = c.reduce((s, x) => s + x[0], 0) / c.length; for (let i = l; i <= b; i++) r[i] = a; l = b; } return r; };
const passos = (h, AC) => { const B = h.pz.bones; if (!B.Bip01_L_Foot || !B.Bip01_L_Calf) return;
  if (REC && !REC.falta) { REC.pes = {}; for (const L of ['L', 'R']) { const t = wpos(B, dedoPe(B, L)), a = wpos(B, 'Bip01_' + L + '_Foot'); REC.pes[L] = { x: t.x, y: t.y, z: t.z, r: Math.atan2(t.x - a.x, t.z - a.z) }; } return; }
  if (!AC) return; const dy = AC.A.dy ? AC.A.dy[AC.l] : 0; for (const L of ['L', 'R']) { const o0 = AC.A.pes[L][AC.l], o = o0 && dy ? { ...o0, h: o0.h - dy } : o0; if (!o || (Math.abs(o.x) + Math.abs(o.z) + Math.abs(o.r) * .1 + Math.abs(o.h)) < 1e-4) continue;
    const pe = B['Bip01_' + L + '_Foot'], q0 = wq(pe), t = wpos(B, dedoPe(B, L)), a = wpos(B, pe.name).sub(t).applyAxisAngle(UPW, o.r);
    perna(B, L, new THREE.Vector3(t.x + o.x, t.y + o.h, t.z + o.z).add(a)); const alvo = new THREE.Quaternion().setFromAxisAngle(UPW, o.r).multiply(q0); gira(pe, alvo.multiply(wq(pe).invert())); } };
const antecipa = (h, AC) => { if (!AC || FLUIDO()) return; const R = AC.A.ry, a = clamp(ang(R[Math.min(R.length - 1, AC.l + 8)] - R[AC.l]) * .8, -.52, .52); if (Math.abs(a) > .002) gira(h.pz.bones.Bip01_Head, new THREE.Quaternion().setFromAxisAngle(UPW, a)); };
// CABEÇA E PESCOÇO VIVOS (Bruno 24/12, EP63: "refinamento na animação do personagem e sua cabeça/pescoço"): só a cabeça girava e o pescoço ficava parado, e as regras
// do rosto ligavam e desligavam num quadro (trancos de 22° a 47° ao trocar ler por pegar). O que o kit soma à cabeça do clipe (olhar, rosto visível, reação) sai do ensaio
// da tomada com média de ±10 quadros, no máximo ~37°, e o pescoço leva 45% do giro; as clavículas (filhas do pescoço) voltam ao giro delas: braços e mãos não mudam
const limitaCab = q => { if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w); const a = 2 * Math.acos(Math.min(1, q.w)); return a > .35 ? new THREE.Quaternion().slerp(q, (.35 + .3 * Math.tanh((a - .35) / .3)) / a) : q; };
const suavizaCab = (Q0, v = 24) => { const n = Q0.length, R = 10; return Q0.map((_, l) => { const q = new THREE.Quaternion(0, 0, 0, 0); for (let i = -R; i <= R; i++) { const m = Q0[Math.max(0, Math.min(n - 1, l + i))], g = Math.exp(-(i * i) / v) * (m.dot(Q0[l]) < 0 ? -1 : 1); q.set(q.x + m.x * g, q.y + m.y * g, q.z + m.z * g, q.w + m.w * g); } return q.normalize(); }); };
const cabecaViva = (h, AC, q0) => { if (!q0) return; const B = h.pz.bones, H = B.Bip01_Head, N = B.Bip01_Neck, g = wq(h.g), gi = g.clone().invert();
  let c = limitaCab(gi.clone().multiply(wq(H).multiply(q0.clone().invert())).multiply(g));
  if (REC && !REC.falta) { REC.cab = c; REC.cab0 = gi.clone().multiply(q0); return; }
  if (AC && AC.A.cab) { c = AC.A.cab[AC.l].clone(); const R = AC.A.ry, a = clamp(ang(R[Math.min(R.length - 1, AC.l + 8)] - R[AC.l]) * .8, -.52, .52); c.premultiply(new THREE.Quaternion().setFromAxisAngle(UPW, a)); }
  // a cabeça fica estável enquanto o tronco se mexe (como numa pessoa): o giro do clipe também passa pela média curta; o que ela não acompanha vai para o pescoço
  c = g.clone().multiply(c).multiply(gi); const alvo = c.clone().multiply(AC && AC.A.cab0 ? g.clone().multiply(AC.A.cab0[AC.l]) : q0); c = alvo.clone().multiply(q0.clone().invert()); if (c.w < 0) c.set(-c.x, -c.y, -c.z, -c.w);
  if (N) { const cl = ['Bip01_L_Clavicle', 'Bip01_R_Clavicle'].filter(n => B[n]).map(n => [B[n], wq(B[n])]); gira(N, new THREE.Quaternion().slerp(c, .45)); cl.forEach(([b, q]) => gira(b, q.multiply(wq(b).invert()))); }
  gira(H, alvo.multiply(wq(H).invert())); };
const maosAntes = h => { const B = h.pz.bones, r = {}; for (const L of ['L', 'R']) { const b = B['Bip01_' + L + '_Hand']; r[L] = { p: wpos(B, b.name), q: wq(b) }; } return r; };
const maoSuave = (h, AC, m0) => { const B = h.pz.bones;
  if (REC && !REC.falta) { REC.maos = {}; for (const L of ['L', 'R']) { const b = B['Bip01_' + L + '_Hand']; REC.maos[L] = { c: IKV && IKV.mao === L ? IKV.w : 0, aq: (IKV && IKV.mao === L && IKV.incl) || new THREE.Quaternion(), al: IKV && IKV.mao === L ? IKV.delta.clone().multiplyScalar(IKV.w) : null, d: wpos(B, b.name).sub(m0[L].p), q: wq(b).multiply(m0[L].q.clone().invert()) }; } return; }
  if (!AC) return; for (const L of ['L', 'R']) { const c = AC.A.maos[L][AC.l]; if (!c) continue; const b = B['Bip01_' + L + '_Hand'], alvo = m0[L].p.clone().add(c.d), at = wpos(B, b.name);
    if (at.distanceTo(alvo) > .001) ik(B, L, alvo, wpos(B, 'Bip01_' + L + '_Forearm').sub(wpos(B, 'Bip01_' + L + '_UpperArm')));
    gira(b, c.q.clone().multiply(m0[L].q).multiply(wq(b).invert())); segue(B, L); } };
// plano dos pés: raw[l] = pés do clipe no mundo; devolve o que somar a cada pé em cada quadro { x, z, r (giro), h (altura do passo) }
const PASSO_Q = 9;
const planoPes = (raw, anda) => { const n = raw.length, out = { L: [], R: [] }, st = {}; const F = (L, l) => raw[Math.max(0, Math.min(n - 1, l))][L];
  for (const L of ['L', 'R']) st[L] = { m: 'chao', x: F(L, 0).x, z: F(L, 0).z, r: F(L, 0).r };
  for (let l = 0; l < n; l++) { const base = Math.min(F('L', l).y, F('R', l).y), fal = {};
    for (const L of ['L', 'R']) { const f = F(L, l), S0 = st[L], livre = anda[l] || f.y - base > .035;
      // o clipe já tira o pé do chão (andar, passo do próprio clipe): vale o clipe; o que faltava some no ar
      if (S0.m === 'chao' && livre) Object.assign(S0, { m: 'ar', l0: l, ox: S0.x - f.x, oz: S0.z - f.z, or: ang(S0.r - f.r) });
      if (S0.m === 'ar') { const k = 1 - sm((l - S0.l0) / 6); S0.x = f.x + S0.ox * k; S0.z = f.z + S0.oz * k; S0.r = f.r + S0.or * k; S0.h = 0; const g = F(L, l + 1); if (!livre && f.y - base < .02 && Math.hypot(g.x - f.x, g.z - f.z) < .012) S0.m = 'chao'; }
      if (S0.m === 'passo' && l >= S0.l1) { Object.assign(S0, { m: 'chao', x: S0.bx, z: S0.bz, r: S0.br, h: 0 }); }
      if (S0.m === 'chao') { const g = F(L, l + 2), e = Math.max(Math.hypot(f.x - S0.x, f.z - S0.z), Math.hypot(g.x - S0.x, g.z - S0.z)), er = Math.max(Math.abs(ang(f.r - S0.r)), Math.abs(ang(g.r - S0.r))); fal[L] = Math.max(e / .045, er / .3); } }
    const ord = ['L', 'R'].sort((a, b) => (fal[b] || 0) - (fal[a] || 0));
    for (const L of ord) { const S0 = st[L], O = st[L === 'L' ? 'R' : 'L']; if (S0.m !== 'chao' || !(fal[L] > 1) || O.m === 'passo') continue; const b = F(L, l + PASSO_Q);
      const D = Math.hypot(b.x - S0.x, b.z - S0.z); Object.assign(S0, { m: 'passo', l0: l, l1: l + PASSO_Q, ax: S0.x, az: S0.z, ar: S0.r, bx: b.x, bz: b.z, br: b.r, alto: clamp(.025 + D * .2, .03, .07) }); }
    for (const L of ['L', 'R']) { const f = F(L, l), S0 = st[L]; if (S0.m === 'passo') { const u = (l - S0.l0) / PASSO_Q, k = sm(u); S0.x = lerp(S0.ax, S0.bx, k); S0.z = lerp(S0.az, S0.bz, k); S0.r = S0.ar + ang(S0.br - S0.ar) * k; S0.h = S0.alto * Math.sin(Math.PI * u); }
      out[L].push({ x: S0.x - f.x, z: S0.z - f.z, r: ang(S0.r - f.r), h: S0.h || 0 }); } }
  return out; };
// média móvel gaussiana (±9 quadros) das correções da mão, pesada pelo tamanho da correção: o desvio grande (mão longe do rosto) mantém o pico e
// começa antes, em vez de ser cortado pela média com os vizinhos sem correção
const suavizaMaos = M => { const n = M.length, R = 9, pesos = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * 2.6 * 2.6)));
  const tam = M.map(m => .04 + m.d.length() + 2 * Math.acos(Math.min(1, Math.abs(m.q.w))) * .1);
  return M.map((c, l) => { const d = new THREE.Vector3(), q = new THREE.Quaternion(0, 0, 0, 0); let w = 0; for (let i = -R; i <= R; i++) { const x = Math.max(0, Math.min(n - 1, l + i)), m = M[x], p = pesos[i + R] * tam[x], g = c.q.dot(m.q) < 0 ? -p : p;
      d.addScaledVector(m.d, p); w += p; q.set(q.x + m.q.x * g, q.y + m.q.y * g, q.z + m.q.z * g, q.w + m.q.w * g); } return { d: d.multiplyScalar(1 / w), q: q.normalize() }; }); };
function acab(k, c) { const len = LEN(k), key = k + ':' + len; if (ACAB[key]) return; const raw = [], anda = [], ry = [], CAB = [], CAB0 = [], INC = [], M = { L: [], R: [] };
  // o rumo do corpo na tomada inteira, com média de ±9 quadros: giros que se somam (parar de andar, gesto, nunca de costas) viram um só, sem pico
  const TAB = PES[key], r0 = []; for (let l = 0; l < len; l++) { rodaMedida(k, l, c, false); r0.push(Q._ryFim ?? S.g.rotation.y); } for (let l = 1; l < len; l++) r0[l] = r0[l - 1] + ang(r0[l] - r0[l - 1]);
  if (TAB && r0.some((r, l) => l && Math.abs(r - r0[l - 1]) > .01)) TAB.ry = r0.map((_, l) => { let a = 0, w = 0; const R = Math.min(9, l, len - 1 - l); for (let i = -R; i <= R; i++) { const p = Math.exp(-(i * i) / 32); a += r0[l + i] * p; w += p; } return a / w; });
  let par = 0, parMax = 0, parL = 0;
  for (let l = 0; l < len; l++) { rodaMedida(k, l, c, false); if (!S.g.visible || !S.posClip) return void (ACAB[key] = null);
    // NUNCA PARADO AO LADO DO ZUMBI (Bruno 22/12, EP61): zumbi vivo a menos de 1,9 m = golpe, empurrão ou recuo; parado mais de 15 quadros é erro
    if (!/attack|shove|stomp|defend|walk|run|strafe/.test(S.clip[0]) && (Q._vivos || []).some(p => Math.hypot(p.x - S.g.position.x, p.z - S.g.position.z) < 1.9)) { if (++par > parMax) { parMax = par; parL = l; } } else par = 0;
    if (l === len - 1 && parMax > 15) kit('PARADO AO LADO DO ZUMBI', 'T' + k, parMax + ' quadros até o quadro ' + parL + ' (golpe, empurrão ou recuo; use horda())');
    const e0 = ENSAIO; ENSAIO = true; REC = {}; try { S.g.updateMatrixWorld(true); PZ.sync(S); } finally { ENSAIO = e0; }
    if (!REC.pes || !REC.maos) { REC = null; return void (ACAB[key] = null); }
    if (REC.cab) { CAB.push(REC.cab); CAB0.push(REC.cab0); INC.push(REC.inc || [0, 0]); } raw.push(REC.pes); M.L.push(REC.maos.L); M.R.push(REC.maos.R); ry.push(Q._ryFim ?? S.g.rotation.y); anda.push(/walk|run/.test(S.clip[0])); REC = null; }
  // no contato vale só a correção do alvo (P3: a mão no alvo, sem desvio de outra regra); a média entra e sai com a rampa do contato
  const mao = m => suavizaMaos(m).map((x, l) => m[l].c > 0 ? { d: x.d.lerp(m[l].al, m[l].c), q: (x.q.w < 0 ? new THREE.Quaternion(-x.q.x, -x.q.y, -x.q.z, -x.q.w) : x.q).slerp(m[l].aq, m[l].c) } : x);
  const A = ACAB[key] = { cab: CAB.length === len ? suavizaCab(CAB) : null, cab0: CAB0.length === len ? suavizaCab(CAB0, 14) : null, inc: INC.length === len ? inclinaJunto(INC) : null, dy: null, pes: planoPes(raw, anda), maos: { L: mao(M.L), R: mao(M.R) }, ry };
  // a média corta o pico do desvio do rosto: o que ainda falta (mão e item longe do rosto) entra de novo, também suave, em até 4 voltas
  // o.ancora no seq (EP61): também aqui o contato vale só o alvo (com taco ou bolsa na mão, o desvio do rosto levava a mão a 22 cm do item)
  const ANC = !!Q._ancora; let ant = 1e9; for (let v = 0; v < 4; v++) { const N = { L: [], R: [] }, ALT = []; let mx = 0;
    for (let l = 0; l < len; l++) { rodaMedida(k, l, c, false); const e0 = ENSAIO; ENSAIO = true; REC = { falta: {} }; ALT[l] = S.g.position.y; try { S.g.updateMatrixWorld(true); PZ.sync(S); } finally { ENSAIO = e0; }
      for (const L of ['L', 'R']) { const x = REC.falta[L]; N[L].push(x); mx = Math.max(mx, x.d.length(), 2 * Math.acos(Math.min(1, Math.abs(x.q.w))) * .1); } REC = null; }
    if (!v && FLUIDO()) A.dy = quadrilMacio(ALT);
    if (mx < .006 || mx > ant * .95) break; ant = mx;
    for (const L of ['L', 'R']) { const Z = suavizaMaos(N[L]); A.maos[L] = A.maos[L].map((x, l) => { const q = new THREE.Quaternion().slerp(Z[l].q.w < 0 ? new THREE.Quaternion(-Z[l].q.x, -Z[l].q.y, -Z[l].q.z, -Z[l].q.w) : Z[l].q, 1); const cc = ANC ? 1 - M[L][l].c : 1;
      return { d: x.d.clone().addScaledVector(Z[l].d, cc), q: (cc < 1 ? new THREE.Quaternion().slerp(q, cc) : q).multiply(x.q) }; }); } } }
// ARMA COMPRIDA FIRME NA MÃO (22/12, EP61 T7: em clipe sem arma, s_lootlow e s_idle, o osso Prop1 do jogo passeia e o machado ficava a 20 cm da mão):
// fora dos clipes de arma o item fica em relação à mão como na guarda do jogo (s_idlebat) e os dedos fecham no cabo
const DUAS_MAOS = new Set(['baseballbat', 'fireaxe']); let GUARDA = null;
// ITEM CURTO FIRME NA MÃO (24/12, revisores do EP65): em clipe que não é o do item (s_loothigh, s_lootmid, s_idle) o osso do item passeia: a lata
// ficava a um palmo dos dedos e a panela virava de boca para baixo e atravessava a mesa. itemEmPe(lado, o), na tomada, a cada quadro: o item fica em
// pé (eixo Y da malha para cima), preso à PALMA da pose final. o = { w: peso (0 = encaixe do jogo), alt: altura da pega acima da base (m), braco:
// Vector3 da palma ao eixo do item, giro: rumo no mundo, tomba: ângulo (rad) para o rumo `para` (despejar), chao: a base nunca desce disto,
// duas: seguro pelas duas alças (ângulo delas na malha). pousa: { p: Vector3 da base, k: 0..1 } (chega ao lugar exato em que o item de chão aparece) }
const emPeIni = () => { for (const k in MAO) { const M = MAO[k]; if (M.emPe) { M.g.position.copy(M.base); M.g.quaternion.copy(M.baseQ); M.g.userData.deitado = false; M.emPe = false; } } };
const emPe = h => { const E = Q && Q._emPe; if (!E) return; for (const L in E) { const o = E[L], it = Q.maos && Q.maos[L], M = it && MAO[it.item + '|' + L]; if (!M || !M.g.visible || !(o.w > .001)) continue;
    // roda duas vezes: antes de rostoLivre/afastaRosto (medem o item já em pé: com o encaixe antigo a mão pulava 14 cm) e na pose final
    M.g.position.copy(M.base); M.g.quaternion.copy(M.baseQ); h.g.updateMatrixWorld(true); const P = palma(h.pz.bones, L); let giro = o.giro || 0;
    // duas: ângulo das alças na malha (rad). O item fica no meio das duas palmas, com as alças apontadas para elas (panela, balde, caixa: EP65, 25/12)
    if (o.duas != null) { const R = palma(h.pz.bones, 'R'), E = palma(h.pz.bones, 'L'); giro = Math.atan2(R.x - E.x, R.z - E.z) - o.duas; P.copy(R).add(E).multiplyScalar(.5); }
    const q = new THREE.Quaternion().setFromAxisAngle(UPW, giro); if (o.duas != null && q.angleTo(M.g.getWorldQuaternion(new THREE.Quaternion())) > Math.PI / 2) q.multiply(new THREE.Quaternion().setFromAxisAngle(UPW, Math.PI));
    if (o.tomba) q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3().crossVectors(UPW, o.para).normalize(), o.tomba));
    const p = P.clone(); if (o.braco) p.add(o.braco); p.sub(new THREE.Vector3(0, o.alt || 0, 0).applyQuaternion(q)); if (o.chao != null) p.y = Math.max(p.y, o.chao); if (o.pousa) p.lerp(o.pousa.p, o.pousa.k);
    M.g.updateMatrixWorld(true); const p0 = M.g.getWorldPosition(new THREE.Vector3()), q0 = M.g.getWorldQuaternion(new THREE.Quaternion());
    poeNoMundo(M.g, p0.lerp(p, o.w), q0.slerp(q, o.w)); M.g.userData.deitado = true; M.emPe = true; } };
export function itemEmPe(lado, o) { const T = ctxT(); (T._emPe ||= {})[lado] = { w: 1, ...o }; }
const armaFirme = h => { const M = Object.values(MAO).find(m => m.g.visible && DUAS_MAOS.has(m.nome)); if (!M || !h.clip) return; const B = h.pz.bones, dedos = Object.keys(B).filter(n => /^Bip01_[LR]_Finger/.test(n));
  if (!GUARDA) { const c = h.clip, pc = h.posClip; h.posClip = null; h.clip = ['s_idlebat', 0, false]; PZ.sync(h); GUARDA = { m: B.Bip01_R_Hand.matrixWorld.clone().invert().multiply(B.Bip01_Prop1.matrixWorld), d: dedos.map(n => [n, B[n].quaternion.clone()]) }; h.clip = c; PZ.sync(h); h.posClip = pc; }
  if (/bat|attack|shove/.test(h.clip[0])) return;
  GUARDA.d.forEach(([n, q]) => { if (n.startsWith('Bip01_L')) return; B[n].quaternion.copy(q); B[n].updateMatrix(); }); B.Bip01_R_Hand.children.forEach(c => c.updateMatrixWorld(true));
  const pr = B.Bip01_Prop1; _mw.copy(B.Bip01_R_Hand.matrixWorld).multiply(GUARDA.m); pr.matrix.copy(_mi.copy(pr.parent.matrixWorld).invert()).multiply(_mw); pr.matrix.decompose(pr.position, pr.quaternion, pr.scale); pr.matrixWorld.copy(_mw); pr.children.forEach(c => c.updateMatrixWorld(true)); };
// FERRAMENTA DE UMA MÃO FIRME (Bruno 24/12, EP63: no s_lootmid o osso do item do jogo passeia e o martelo rodopiava na mão): fora dos clipes de arma e de martelar, o item fica
// em relação à mão como no clipe de origem dele (martelo: s_idleaim1h; pinça: s_idlehammer_surface), com o peso da mistura
const FIRME1 = { 'smithinghammer|R': 's_idleaim1h', 'tongs|L': 's_idlehammer_surface' }, REL1 = {}, COM_ITEM = /1h|hammer|attack|shove/;
const umaFirme = h => { const c = h.clip; if (!c) return; const mw = c[4] ? c[4][3] : 0, w = (COM_ITEM.test(c[0]) ? 0 : 1 - mw) + (c[4] && !COM_ITEM.test(c[4][0]) ? mw : 0); if (w <= .001) return; const B = h.pz.bones;
  for (const k in FIRME1) { const M = MAO[k]; if (!M || !PZ.MODELS.clips[FIRME1[k]]) continue; const L = k.slice(-1); if (naMao(L) !== M) continue; const H = B['Bip01_' + L + '_Hand'], pr = B[L === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1'];
    if (!REL1[k]) { const pc = h.posClip, cm = h.camadas; h.posClip = null; h.camadas = null; h.clip = [FIRME1[k], 0, false]; PZ.sync(h); REL1[k] = H.matrixWorld.clone().invert().multiply(pr.matrixWorld); h.clip = c; h.camadas = cm; PZ.sync(h); h.posClip = pc; }
    const p0 = new THREE.Vector3(), q0 = new THREE.Quaternion(), s0 = new THREE.Vector3(), p1 = p0.clone(), q1 = q0.clone(), s1 = s0.clone(); pr.matrixWorld.decompose(p0, q0, s0); _mw.copy(H.matrixWorld).multiply(REL1[k]).decompose(p1, q1, s1);
    _mw.compose(p0.lerp(p1, w), q0.slerp(q1, w), s0); pr.matrix.copy(_mi.copy(pr.parent.matrixWorld).invert()).multiply(_mw); pr.matrix.decompose(pr.position, pr.quaternion, pr.scale); pr.matrixWorld.copy(_mw); pr.children.forEach(x => x.updateMatrixWorld(true)); } };
// ITEM NA MÃO COM ANIMAÇÃO JUNTA (EP63, Bruno 24/12: lendo e andando a revista ia 15 a 30 cm atrás da mão): o osso do item (Prop) sai da raiz do esqueleto, não da mão, e a
// camada do junto() só mistura giro. Aqui o item fica na mão final, na pega do clipe da camada (com o peso dela; peso 0 = a pega do clipe de baixo)
const itemDaCamada = h => { const cs = h.camadas; if (!cs || !cs.length || !h.clip) return; const B = h.pz.bones, L = ['L', 'R'].filter(l => naMao(l) && cs.some(m => m[3] > .001 && (m[4] || /Prop/).test(l === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1'))); if (!L.length) return;
  const PR = l => B[l === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1'], rel = l => { const p = new THREE.Vector3(), q = new THREE.Quaternion(), e = new THREE.Vector3(); B['Bip01_' + l + '_Hand'].matrixWorld.clone().invert().multiply(PR(l).matrixWorld).decompose(p, q, e); return { p, q }; };
  const c = h.clip, pc = h.posClip, R = {}; h.posClip = null; h.camadas = null; PZ.sync(h); L.forEach(l => R[l] = rel(l));
  for (const m of cs) { if (!(m[3] > .001)) continue; const ls = L.filter(l => (m[4] || /Prop/).test(PR(l).name)); if (!ls.length) continue; h.clip = [m[0], m[1], m[2]]; PZ.sync(h); ls.forEach(l => { const r = rel(l), w = Math.min(1, m[3]); R[l].p.lerp(r.p, w); R[l].q.slerp(r.q, w); }); }
  h.clip = c; h.camadas = cs; PZ.sync(h); h.posClip = pc;
  for (const l of L) { const pr = PR(l), e = new THREE.Vector3().setFromMatrixScale(pr.matrixWorld), H = B['Bip01_' + l + '_Hand'], he = new THREE.Vector3().setFromMatrixScale(H.matrixWorld);
    _mw.copy(H.matrixWorld).multiply(new THREE.Matrix4().compose(R[l].p, R[l].q, e.divide(he))); pr.matrix.copy(_mi.copy(pr.parent.matrixWorld).invert()).multiply(_mw); pr.matrix.decompose(pr.position, pr.quaternion, pr.scale); pr.matrixWorld.copy(_mw); pr.children.forEach(x => x.updateMatrixWorld(true)); } };
// PEGADA DE DUAS MÃOS (Bruno 22/12, EP61: "revise como o personagem está empunhando o machado"): o clipe do jogo (o machado de bombeiro usa os do
// taco: SwingAnim = Bat, Idle_Weapon2) põe as duas mãos no cabo, mas o kit empurrava a esquerda para longe do rosto e ela ficava aberta, a 11-14 cm
// do cabo, e o cabo passava por fora da palma direita. pegaIni (começo do quadro): cabo dentro da palma direita, dedos fechados e guarda onde o
// clipe quer a esquerda; pegaFim (último ajuste do quadro): a esquerda volta ao cabo com o giro do clipe, um palmo abaixo da direita. Quando o
// próprio clipe solta a mão (> 9-15 cm do cabo: fim do s_attackbat_2), a esquerda fica solta, sem degrau.
const PALMO = .095, FOLGA = .034, PEGA2 = { w: 0 }, _pa = new THREE.Vector3(), _pb = new THREE.Vector3();
const palma = (B, L) => wpos(B, 'Bip01_' + L + '_Hand').add(wpos(B, 'Bip01_' + L + '_Finger1')).multiplyScalar(.5);
const cabo = M => { if (!M.eixoC) { const g = M.me.geometry; g.computeBoundingBox(); const b = g.boundingBox, s = b.getSize(new THREE.Vector3()), k = s.x > s.y && s.x > s.z ? 'x' : s.y > s.z ? 'y' : 'z', a = b.getCenter(new THREE.Vector3()), z = a.clone(); a[k] = b.min[k]; z[k] = b.max[k]; M.eixoC = [a, z]; }
  M.me.updateWorldMatrix(true, false); const p = M.me.localToWorld(M.eixoC[0].clone()), u = M.me.localToWorld(M.eixoC[1].clone()).sub(p), len = u.length(); return { p, u: u.normalize(), len }; };
const fechaDedos = (B, L) => { GUARDA.d.forEach(([n, q]) => { if (n.startsWith('Bip01_' + L)) { B[n].quaternion.copy(q); B[n].updateMatrix(); } }); B['Bip01_' + L + '_Hand'].children.forEach(c => c.updateMatrixWorld(true)); };
const FORA_CABO = { n: 0 };
const armaDuas = () => Object.entries(MAO).find(([k, m]) => k.endsWith('|R') && vis(m.g) && DUAS_MAOS.has(m.nome))?.[1];
const pegaIni = h => { PEGA2.w = 0; const M = armaDuas(), c = h.clip; if (!M || !GUARDA || !c || !/bat|attack|shove/.test(c[0])) return; const B = h.pz.bones, C = cabo(M);
  if (palma(B, 'R').sub(C.p).dot(C.u) > C.len / 2) return;   // malha com a base do outro lado: fica como o clipe
  const pe = palma(B, 'L'), rl = pe.sub(C.p), tl = rl.dot(C.u), nl = rl.clone().addScaledVector(C.u, -tl), dl = nl.length(), pr = B.Bip01_Prop1, qp = pr.getWorldQuaternion(new THREE.Quaternion()).invert();
  const rr = palma(B, 'R').sub(C.p), tr = rr.dot(C.u), rel = tl - tr;
  PEGA2.w = 1 - sm((dl - .09) / .06); PEGA2.q = qp.clone().multiply(wq(B.Bip01_L_Hand)); PEGA2.n = nl.normalize().applyQuaternion(qp);
  PEGA2.rel = lerp(-PALMO, Math.min(rel, .28), sm((rel - .05) / .25));
  fechaDedos(B, 'R'); const r2 = palma(B, 'R').sub(C.p), t2 = r2.dot(C.u), n2 = r2.clone().addScaledVector(C.u, -t2), d2 = n2.length(), quer = PALMO + .045;
  _pa.copy(n2).multiplyScalar(d2 > 1e-4 ? (d2 - FOLGA) / d2 : 0).addScaledVector(C.u, t2 - quer);   // quanto o machado anda: cabo na palma, direita um palmo acima da base
  _mw.copy(pr.matrixWorld); _mw.elements[12] += _pa.x; _mw.elements[13] += _pa.y; _mw.elements[14] += _pa.z;
  pr.matrix.copy(_mi.copy(pr.parent.matrixWorld).invert()).multiply(_mw); pr.matrix.decompose(pr.position, pr.quaternion, pr.scale); pr.matrixWorld.copy(_mw); pr.children.forEach(x => x.updateMatrixWorld(true)); PEGA2.t = quer; };
const pegaFim = h => { if (PEGA2.w <= .001) return; const M = armaDuas(); if (!M) return; const B = h.pz.bones, w = PEGA2.w, hb = B.Bip01_L_Hand, C = cabo(M), qp = B.Bip01_Prop1.getWorldQuaternion(new THREE.Quaternion());
  const q1 = wq(hb).slerp(qp.clone().multiply(PEGA2.q), w), alvo = _pb.copy(C.p).addScaledVector(C.u, clamp(PEGA2.t + PEGA2.rel, .035, C.len * .72)).addScaledVector(PEGA2.n.clone().applyQuaternion(qp), FOLGA).clone();
  if (w > .5) fechaDedos(B, 'L');
  for (let it = 0; it < 2; it++) { gira(hb, q1.clone().multiply(wq(hb).invert())); const mao = wpos(B, 'Bip01_L_Hand'), falta = alvo.clone().sub(palma(B, 'L')).multiplyScalar(it ? sm((w - .6) / .4) : w), cot = wpos(B, 'Bip01_L_Forearm').sub(wpos(B, 'Bip01_L_UpperArm'));
    if (it && w < .601) break; ik(B, 'L', mao.add(falta), cot); }
  gira(hb, q1.multiply(wq(hb).invert())); segue(B, 'L');
  // portão: com o clipe segurando com as duas, a palma esquerda fica no cabo (≤ 9 cm do eixo; até 6 quadros de passagem)
  const T = Q, r = palma(B, 'L').sub(C.p), d = r.addScaledVector(C.u, -r.dot(C.u)).length(); if (T && !REC) { const ok = w < .5 || d <= .09, seguido = FORA_CABO.T === T.T && FORA_CABO.lf === T.lf - 1; if (ok) FORA_CABO.n = 0; else if (!(FORA_CABO.T === T.T && FORA_CABO.lf === T.lf)) FORA_CABO.n = seguido ? FORA_CABO.n + 1 : 1; FORA_CABO.T = T.T; FORA_CABO.lf = T.lf; if (FORA_CABO.n === 7) kit('MÃO FORA DO CABO', 'T' + T.T, 'quadro', T.lf, (d * 100).toFixed(0) + ' cm'); } };
// PUNHO NATURAL (P29): com item na mão, a dobra mão × antebraço fica em ≤ 75° (o giro em volta do eixo do antebraço é do clipe e não muda)
const punhoNatural = (h, lim = 75) => { const B = h.pz.bones; for (const L of ['L', 'R']) { const F = B['Bip01_' + L + '_Forearm'], H = B['Bip01_' + L + '_Hand']; if (!F || !H || !(Q && Q.maos && Q.maos[L])) continue;
  const fq = wq(F).invert(), r = fq.clone().multiply(wq(H)), ax = wpos(B, H.name).sub(wpos(B, F.name)).applyQuaternion(fq).normalize();
  const k = ax.x * r.x + ax.y * r.y + ax.z * r.z, tw = new THREE.Quaternion(ax.x * k, ax.y * k, ax.z * k, r.w).normalize(), dob = r.clone().multiply(tw.clone().invert()); if (dob.w < 0) dob.set(-dob.x, -dob.y, -dob.z, -dob.w);
  const an = 2 * Math.acos(Math.min(1, dob.w)), max = lim * Math.PI / 180; if (an <= max) continue;
  const novo = wq(F).multiply(new THREE.Quaternion().slerp(dob, max / an)).multiply(tw); gira(H, novo.multiply(wq(H).invert())); segue(B, L); } };
// LUTA COM AS DUAS MÃOS (Bruno 22/12, EP61: "revise a postura e os braços"): no recuo, na guarda e nos golpes do jogo a pose do clipe é a certa
// (machado no ombro, cotovelos dobrados, lâmina no chão no golpe no caído). Os ajustes de item segurado (afastar do rosto, deitar o item, limitar o
// punho, erguer a cabeça) esticavam os braços e viravam a lâmina para cima: ficam de fora; só a pegada (pegaIni/pegaFim) e os pés valem.
// ARMA DE UMA MÃO (EP63): o mesmo vale na horda({ mao: 1 }) inteira (golpe, guarda, recuo e gesto): só a mão do martelo saltava 10–30 cm num quadro
const emLuta = h => !!(h.clip && (/bat|attack|shove/.test(h.clip[0]) && armaDuas() || Q && Q._luta1));
const posTudo = h => { vesteRoupa(); const luta = emLuta(h); const T = Q, E = T && T._exprO || {}; emPeIni(); armaFirme(h); itemDaCamada(h); umaFirme(h); pegaIni(h); marca(h.pz.bones); const AC = acabDe(T), cab0 = FLUIDO() ? wq(h.pz.bones.Bip01_Head) : null; passos(h, AC);
  if (E.respira !== false) respira(h);
  antecipa(h, AC);
  const o = T && (T._olharEP || T.olhar); if (o && o.w > 0 && o.alvo) { const B = h.pz.bones; _hp.setFromMatrixPosition(B.Bip01_Head.matrixWorld);
    const p = resolve(B, o.alvo); if (p) olhaPara(h, p, Math.min(.75, o.w)); }
  reacaoPose(h); if (!luta) rostoVisivel(h); cabecaViva(h, AC, cab0);
  const m0 = maosAntes(h); posIK(h); segue(h.pz.bones, 'L'); segue(h.pz.bones, 'R'); gestoPose(h); emPe(h); if (!luta) { mostraPose(h); inclinaItem(h); pontaDoItem(h); bolsaPende(h); if (!(Q && Q._mostra && Q._mostra.w >= .999)) flanco(h); assentaPeixe(h); mostraItem(h); rostoLivre(h); afastaRosto(h); }
  maoSuave(h, AC, m0); if (REC && REC.falta) { const m1 = maosAntes(h); if (!luta) { rostoLivre(h); afastaRosto(h); } for (const L of ['L', 'R']) { const b = h.pz.bones['Bip01_' + L + '_Hand']; REC.falta[L] = { d: wpos(h.pz.bones, b.name).sub(m1[L].p), q: wq(b).multiply(m1[L].q.clone().invert()) }; } }
  if (!luta) { punhoNatural(h); mostraItem(h); } if (!luta && !(Q && Q._acena)) { rostoLivre(h); afastaRosto(h); }   // 22/12: a média das mãos (maoSuave) gira o punho depois do item deitado: limita a dobra e deita o item na pose final
  pegaFim(h); levaPose(h); if (FLUIDO() && !luta) punhoNatural(h, 78); caiPose();   // leva() também não torce o punho (EP63 24/12)
  // 24/12 (EP65): o aposPose que refaz o braço (firme.js) deixava o osso do item na pose antiga: a faca ficava dentro do tampo, longe da mão
  if (APOS.length) { APOS.forEach(f => f(h)); segue(h.pz.bones, 'L'); segue(h.pz.bones, 'R'); } emPe(h); ferrPose(h); };
// expr({ olha: obj | Vector3 | 'camera' | null, peso = .75, respira = true }): troca o olhar automático neste quadro (olha: null = sem olhar)
// MOSTRAR COM O CORPO FIRME (26/12, EP69): o firme.js repõe a pose crua do clipe e apagava o mostra(); EP ≥ 69 ele chama isto depois
export const remostra = h => { if (+NN < 69 || !Q || !Q._mostra) return; mostraPose(h); mostraItem(h); };
export function expr(o = {}) { const T = ctxT(); T._exprO = o; if ('olha' in o) T._olharEP = o.olha ? { alvo: o.olha, w: o.peso ?? .75 } : { alvo: null, w: 0 }; }

// ROSTO VISÍVEL (revisores 21/12: ao mostrar o peixe o s_fishpickup do jogo baixa a cabeça ~75° e a câmera do alto via só o cabelo: "de costas"
// na T0 e na T4): fora de comer/beber/ler, a frente do rosto fica a ≤ 68° da direção da câmera; o que passa disso a cabeça (só o osso da
// cabeça) sobe/vira de volta, no máximo 45°, contínuo. Com a ficha `costas` fica de fora.
const lendoPeso = h => { const c = h.clip, w = c[4] ? c[4][3] : 0; let k = (LIVRE_ROSTO.test(c[0]) ? 1 - w : 0) + (c[4] && LIVRE_ROSTO.test(c[4][0]) ? w : 0); for (const m of h.camadas || []) if (LIVRE_ROSTO.test(m[0])) k = Math.max(k, m[3]); return Math.min(1, k); };
const rostoVisivel = h => { const c = h.clip, fl = FLUIDO(); if (!c || (Q && DECT(Q.T).costas) || (fl ? lendoPeso(h) >= .999 : comeJunto() || LIVRE_ROSTO.test(c[0]) || (c[4] && c[4][3] > .3 && LIVRE_ROSTO.test(c[4][0])))) return;
  const F = eixoRosto(h); if (!F) return; const B = h.pz.bones, wv = fl ? 1 - lendoPeso(h) : 1; cam.getWorldDirection(_cd); const pc = _cd.clone().negate(), f = rosto(h, F), a = Math.acos(clamp(f.dot(pc), -1, 1)), lim = 68 * Math.PI / 180;
  if (a <= lim) return;
  // 21/12 (Bruno: movimentação da cabeça): sem tombar para o lado. Primeiro a cabeça sobe no eixo das próprias orelhas (z = frente, y = lado);
  // o rumo só gira quando o rosto já não aponta para o chão (o giro em volta de um eixo qualquer punha a orelha no ombro no s_squat_out: 59°)
  const t = f.clone().lerp(pc, Math.min(a - lim, Math.PI / 3) / a * wv).normalize(), m = B.Bip01_Head.matrixWorld.elements, lado = new THREE.Vector3(m[4], 0, m[6]);
  if (lado.lengthSq() < 1e-6) return; lado.normalize(); if (lado.clone().cross(f).y < 0) lado.negate();
  gira(B.Bip01_Head, _qx.setFromAxisAngle(lado, Math.max(0, Math.asin(clamp(t.y, -1, 1)) - Math.asin(clamp(f.y, -1, 1)))));
  const f1 = rosto(h, F), hz = Math.hypot(f1.x, f1.z); gira(B.Bip01_Head, _qx.setFromAxisAngle(UPW, ang(Math.atan2(t.x, t.z) - Math.atan2(f1.x, f1.z)) * sm((hz - .3) / .4))); };
// frente do TRONCO no mundo (xz, normalizada): perpendicular à linha dos ombros (Bip01_L/R_UpperArm); o sinal é calibrado uma vez no idle
let TRONCO_S = 0;
const troncoFrente = () => { const B = S.pz.bones; if (!B.Bip01_L_UpperArm || !B.Bip01_R_UpperArm) return null; S.g.updateMatrixWorld(true);
  const d = wpos(B, 'Bip01_R_UpperArm').sub(wpos(B, 'Bip01_L_UpperArm')), f = new THREE.Vector3(-d.z, 0, d.x); if (f.lengthSq() < 1e-6) return null; f.normalize();
  if (!TRONCO_S) { const c = S.clip && S.clip[0]; if (!/idle/.test(String(c))) return null; const gw = S.g.getWorldDirection(new THREE.Vector3()); TRONCO_S = f.x * gw.x + f.z * gw.z >= 0 ? 1 : -1; }
  return f.multiplyScalar(TRONCO_S); };
// REAÇÕES POR PALAVRA-CHAVE (decisão (g), revisores 21/12: "ganhou quinze" sem decepção, lixo sem nojo, "quatro vezes" sem alegria): aqui é a
// parte de cabeça e peito da expressão (a do rosto é o bloco ROSTO, logo abaixo), por cima do clipe, e o corpo vira 3/4 para a
// câmera na palavra. Nunca muda a informação: só acompanha o que a voz diz.
//   decepção: cabeça baixa 16° e peito cai 5°   ·   nojo: cabeça vira 22° para longe do item da mão e recua 8°, peito para trás 4°
//   alegria: cabeça sobe 8° e acena 2 vezes (±6°), peito sobe 3°   ·   suspiro: peito sobe 5° e cai 6° (solta o ar), cabeça desce 8°
// Janela: de 4 quadros antes da palavra a 54 depois, rampas de 10/14 quadros. Uma por fala (a primeira que casar de cada tipo).
const EXPRESSOES = [['decepcao', /ganhou quinze|deu quinze|só um quarto|perdeu|não deu/i], ['nojo', /\blixo\b|podre|estragad/i],
  ['alegria', /quatro vezes|vezes mais|o dobro|deu certo/i], ['suspiro', /dezenas|centenas|um monte de|muito tempo/i]];
const REAC_T = {};
const reacoesDe = k => { if (REAC_T[k]) return REAC_T[k]; const txt = ((window.TXT || [])[k]) || '', out = [];
  for (const [tipo, re] of EXPRESSOES) { const m = txt.match(re); if (!m) continue; let t; try { t = palavra(k, m[0]); } catch (e) { continue; } out.push({ tipo, t }); }
  (DECT(k).reacoes || []).forEach(x => { if (x && x.tipo && x.palavra) { try { out.push({ tipo: x.tipo, t: palavra(k, x.palavra) }); } catch (e) { kit('reação sem a palavra na fala', x.palavra, 'T' + k); } } });
  return REAC_T[k] = out; };
// a postura da reação desfaz até 2 quadros antes do corte (21/12, EP60 T7→T8: a cabeça baixa do "dezenas" ia até o corte e a T8, no mesmo
// lugar, começava de cabeça erguida: rosto 16°)
const reacaoEm = (T, lf) => { let best = null; for (const x of reacoesDe(T.T)) { const u = lf - x.t, w = sm((u + 4) / 10) * sm((54 - u) / 14) * sm((T.len - 2 - lf) / 10); if (w > 0 && (!best || w > best.w)) best = { tipo: x.tipo, u, w }; } return best; };
const reacaoPose = h => { const R = Q && Q._reacao; if (!R || R.w <= 0) return; const B = h.pz.bones, fw = h.g.getWorldDirection(new THREE.Vector3()); _ax2.crossVectors(UPW, fw).normalize();
  const lado = _ax2.clone(), w = R.w, dg = Math.PI / 180, pit = (n, a) => { if (B[n]) gira(B[n], _qx.setFromAxisAngle(lado, a)); }, yaw = (n, a) => { if (B[n]) gira(B[n], _qx.setFromAxisAngle(UPW, a)); };
  // pitch positivo em torno de (cima × frente) abaixa a cabeça
  // decepção (revisores 21/12: "ganhou quinze" ainda neutro no EP60): além de baixar a cabeça e o peito, balança a cabeça devagar ("não
  // acredito"), ±12° em 2 idas e voltas (~1,3 s), e os ombros caem (clavículas 6°): lê de longe, mesmo no plano médio
  if (R.tipo === 'decepcao') { const u = Math.max(0, R.u), bal = Math.sin(u / 40 * Math.PI * 4) * sm(u / 6) * sm((46 - u) / 8);
    pit('Bip01_Spine1', 7 * dg * w); pit('Bip01_Head', 18 * dg * w); yaw('Bip01_Head', 12 * dg * w * bal);
    for (const n of ['Bip01_L_Clavicle', 'Bip01_R_Clavicle']) pit(n, 6 * dg * w); }
  else if (R.tipo === 'nojo') { const s = Q._maoNojo === 'R' ? 1 : -1;   // L fica à esquerda (+lado): vira para a direita
    pit('Bip01_Spine1', -4 * dg * w); yaw('Bip01_Head', s * 22 * dg * w); pit('Bip01_Head', -8 * dg * w); }
  // ofego: tronco curvado que sobe e desce com os ombros (respiração pesada que se lê no plano médio); nega: "não" com a cabeça, 2 idas e voltas (EP61)
  else if (R.tipo === 'ofego') { const s = Math.sin(R.u / 24 * Math.PI * 2); pit('Bip01_Spine1', (13 + 6 * s) * dg * w); pit('Bip01_Head', (-4 - 5 * s) * dg * w); for (const n of ['Bip01_L_Clavicle', 'Bip01_R_Clavicle']) pit(n, -7 * s * dg * w); }
  else if (R.tipo === 'nega') { yaw('Bip01_Head', 24 * dg * w * Math.sin(Math.max(0, R.u) / 48 * Math.PI * 4) * sm(R.u / 6) * sm((50 - R.u) / 8)); pit('Bip01_Head', 5 * dg * w); }
  else if (R.tipo === 'alegria') { pit('Bip01_Spine1', -3 * dg * w); pit('Bip01_Head', (-8 + 6 * Math.sin(Math.max(0, R.u) / 30 * Math.PI * 4) * sm(R.u / 6) * sm((36 - R.u) / 6)) * dg * w); }
  else if (R.tipo === 'suspiro') { const k = R.u < 18 ? sm(R.u / 18) : 1 - 2.2 * sm((R.u - 18) / 16); pit('Bip01_Spine1', -5 * dg * w * Math.max(0, k) + 6 * dg * w * Math.max(0, -k) / 1.2); pit('Bip01_Head', 8 * dg * w * sm((R.u - 12) / 14)); } };

// ---------- ROSTO (P27, Bruno 22/12: expressão facial em todo vídeo; expressoes.js, feita da textura do jogo) ----------
// Quem manda, do mais forte para o mais fraco: `expressao` da ficha ("medo" a tomada toda, ou { nome, palavra } / lista: 1,8 s na palavra) →
// moodle da ficha (`moodle: Panic`) → reação da fala (as do corpo, acima, e as palavras só de rosto, abaixo) → sorriso na despedida (última fala).
// Sem nada disso: o rosto do jogo, piscando. Duas ao mesmo tempo se misturam. Só acompanha a fala, nunca informa.
const ROSTO_DE = { decepcao: 'tristeza', nojo: 'nojo', alegria: 'alegria', suspiro: 'cansado', ofego: 'cansado', nega: 'tristeza' };
const ROSTO_PAL = [['medo', /\bzumbis?\b|\bhorda\b|mordid/i], ['dor', /machuc|ferid[ao]|sangr|fratur|queimadur/i], ['surpresa', /cadê|de repente|só que|na verdade/i], ['duvida', /por quê|por que|qual (é|vale|dos)|como assim/i]];
const ROSTO_T = {};
const rostosDe = k => { if (ROSTO_T[k]) return ROSTO_T[k]; const out = [], d = DECT(k), txt = ((window.TXT || [])[k]) || '', n = (window.TXT || []).length;
  const em = (nome, pal) => { try { out.push({ nome, t: palavra(k, pal) }); } catch (e) { kit('expressão sem a palavra na fala', pal, 'T' + k); } };
  [].concat(d.expressao || []).forEach(x => { const o = typeof x === 'string' ? { nome: x } : x; if (!ROSTOS[o.nome]) kit('expressão desconhecida', o.nome, 'T' + k); if (o.palavra) em(o.nome, o.palavra); else out.push({ nome: o.nome, toda: true }); });
  if (!out.length && d.moodle && DO_MOODLE[d.moodle]) out.push({ nome: DO_MOODLE[d.moodle], toda: true });
  if (!out.length) { reacoesDe(k).forEach(x => out.push({ nome: ROSTO_DE[x.tipo] || 'neutro', t: x.t })); ROSTO_PAL.forEach(([nome, re]) => { const m = txt.match(re); if (m) em(nome, m[0]); }); }
  if (!out.length && k === n - 1 && n > 1) out.push({ nome: 'sorriso', toda: true });
  return ROSTO_T[k] = out; };
const rostoDoQuadro = (T, f) => { if (!S.g.visible) return null; const L = [];
  for (const x of rostosDe(T.T)) { const u = x.toda ? 0 : T.lf - x.t, w = x.toda ? sm((T.lf - 2) / 9) * sm((T.len - 1 - T.lf) / 9) : sm((u + 4) / 9) * sm((54 - u) / 12) * sm((T.len - 1 - T.lf) / 8); if (w > .005) L.push([x.nome, w]); }
  rostoTex(S, L, { f }); L.sort((a, b) => b[1] - a[1]); return L.length ? { nome: L[0][0], k: +L[0][1].toFixed(3) } : { nome: 'neutro', k: 0 }; };

// ---------- zumbi em cena (EP61, 22/12) ----------
// zumbiEm(z, p, ry, golpes): zumbi do motor (Z[i]) na escala do jogo (a mesma do personagem: ESC; sem isto ele saía 29% maior), apoiado no chão e
// dentro do enquadramento. o.fundo: já caído ou ao longe, não puxa a câmera. golpes = [[quadro do impacto, clipe da reação], ...]: reage e volta à espera (z_idle); clipe de morte fica no chão.
export function zumbiEm(z, p, ry, golpes = [], o = {}) { const T = ctxT(), lf = T.lf, par = [(T.f * .6) % PZ.clipLen('z_idle'), true]; let c = ['z_idle', ...par];
  golpes.forEach(([t, clip]) => { const u = lf - t; if (u < 0) return; const n = PZ.clipLen(clip);
    if (/death/.test(clip) || u < n - 10) c = [clip, Math.min(u, n - 1), false, null, u < 5 ? ['z_idle', ...par, 1 - u / 5, 0] : undefined];
    else c = ['z_idle', ...par, null, u < n ? [clip, u, false, (n - u) / 10, 0] : undefined]; });
  // EMPURRÃO E QUEDA COM SOM (EP74, 30/12: saíram mudos): o kit põe o impacto do jogo no quadro do golpe; o.mudo desliga
  if (!o.mudo) golpes.forEach(([t, clip]) => { if (/shove(stagger|fall)/.test(clip) && t >= 0 && T.len - t >= 10) som('zombieImpact', { q: t, causa: z.g, motivo: 'o empurrão pega o zumbi', db: -17 }); });
  // o.recua (m): golpe que não mata empurra o zumbi para trás (como no jogo) e ele volta andando antes do próximo (EP61)
  let rc = 0; if (o.recua) golpes.forEach(([t, clip]) => { if (/death/.test(clip)) return; const u = lf - t, v0 = PZ.clipLen(clip) - 10, vn = Math.round(o.recua / .011); if (u < 0 || u > v0 + vn) return;
    rc = o.recua * (u < v0 ? sm(u / 9) : 1 - (u - v0) / vn); if (u >= v0) { const w = Math.min(sm((u - v0) / 8), sm((v0 + vn - u) / 8)); c = ['z_walk', (u - v0) * .5, true, null, ['z_idle', ...par, 1 - w, 0]]; } });
  if (rc) p = { x: p.x - Math.sin(ry) * rc, z: p.z - Math.cos(ry) * rc };
  pose(z, { x: p.x, z: p.z, ry, clip: c }); z.g.scale.setScalar(ESC); z.g.visible = true; PZ.apoiar(z, 0); if (!o.fundo) quem(z.g); (T._zumbis ??= []).push(z); if (!golpes.some(([t, clip]) => lf >= t && /death/.test(clip))) (T._vivos ??= []).push({ x: p.x, z: p.z }); else (T._mortos ??= []).push(noChao(z, p)); }

// ---------- HORDA (EP61, Bruno 22/12: "matando vários e recuando ao mesmo tempo", "nunca parado ao lado do zumbi") ----------
// horda({ tomadas: [0, 1, 2], p0, rumo, golpes, zumbis }): UMA luta contínua que atravessa várias tomadas; cada tomada só escolhe a câmera.
//   rumo    de onde os zumbis vêm (ry); ele fica virado para lá e recua de costas (s_walkbwdaimbatslow, o recuo do jogo em guarda) entre os golpes
//   golpes  ({ q, ini, fim }) => [[quadro, tipo, o]]: 'mata' | 'bate' (o zumbi recua, volta andando e morre no próximo 'volta') | 'volta' |
//           'empurra' (s_shove_bat: cai de costas) seguido de 'chao' (golpe no zumbi caído). Golpe depois do fim = zumbi ainda vindo no fundo
//   zumbis  a fila (Z): cada um sai de trás, andando, e chega ao alcance no quadro exato do golpe dele; nunca espera encostado
// Tudo é calculado uma vez (monta) e lido por quadro: sem estado entre quadros. H.cena(lf, f) põe todo mundo; H.centro(lf) = foco da câmera.
const GOLPE_IMP = { s_attackbat: 6, s_attackbat_2: 8, s_attackbat01_hitb: 9, s_attackbat02_hit: 8, s_attackbat03_hit: 6, s_attackbat02_crithit: 8, s_shove_bat: 5, s_attackfloorbat: 12 };
const H_GOLPE = ['s_attackbat02_hit', 's_attackbat', 's_attackbat03_hit', 's_attackbat01_hitb', 's_attackbat02_crithit'], H_MORTE = ['z_hitdeath_headright', 'z_death', 'z_hitdeath_uppercut', 'z_deathleft', 'z_shotheadfallfwd', 'z_death_2'];
const H_REAGE = ['z_hitreact_headright', 'z_hitleft', 'z_hit'], H_ANDA = ['z_walk', 'z_walk2', 'z_walk3'], H_RECUO = 's_walkbwdaimbatslow', H_GUARDA = 's_idleaimbat', H_AVANCA = 's_walkaimbat', H_ANG = [0, .3, -.24, .14, -.32, .2];
// ARMA DE UMA MÃO (EP63: Martelo de Ferreiro, SwingAnim do jogo = 1 mão): horda({ mao: 1 }) usa os golpes, a guarda e o recuo de uma mão.
// Impacto medido no osso da mão direita (pico de velocidade e alcance). Golpe 'gesto' = [quadro, 'gesto', { clip }]: ação dele sem zumbi (empurrar o portão, negar)
Object.assign(GOLPE_IMP, { s_attack1h: 12, s_attack1h2: 10, s_attack1h3: 11, s_attack1hand01_crithit: 11, s_attack1hand01_hitb: 9, s_attack1hand02_crithit: 10, s_shove: 8, s_attackfloor1hand: 11 });
const H_ARMA = { 2: { golpe: H_GOLPE, recuo: H_RECUO, guarda: H_GUARDA, avanca: H_AVANCA, empurra: 's_shove_bat', chao: 's_attackfloorbat', vr: .024 },
  1: { golpe: ['s_attack1h2', 's_attack1h', 's_attack1hand02_crithit', 's_attack1h3', 's_attack1hand01_crithit'], recuo: 's_walkbwdaim1hand', guarda: 's_idleaim1h', avanca: 's_walkaim1h', empurra: 's_shove', chao: 's_attackfloor1hand', vr: .036 } };
export const CLIPES_HORDA_1H = [...H_ARMA[1].golpe, 's_walkbwdaim1hand', 's_idleaim1h', 's_walkaim1h', 's_shove', 's_attackfloor1hand', ...H_MORTE, ...H_REAGE, ...H_ANDA, 'z_shovefall', 'z_headreact_back', 'z_floorback'];
export const CLIPES_HORDA = [...Object.keys(GOLPE_IMP).filter(c => /bat/.test(c)), ...H_MORTE, ...H_REAGE, ...H_ANDA, H_RECUO, H_GUARDA, H_AVANCA, 'z_shovefall', 'z_headreact_back', 'z_floorback'];
// corpo caído: quadril + eixo cabeça → quadril → pés (só quando já está deitado), para medir quem pisa nele
function noChao(z, p) { const o = n => { const b = z.pz?.bones?.[n] || z.g.getObjectByName(n); return b && b.getWorldPosition(new THREE.Vector3()); }, q = o('Bip01_Pelvis') || { x: p.x, z: p.z }, c = o('Bip01_Head'), a = o('Bip01_L_Foot'), b = o('Bip01_R_Foot');
  return { x: q.x, z: q.z, eixo: c && a && b && c.y < .5 && q.y < .5 ? [[c, q], [q, a], [q, b]] : [] }; }
const zPoe = (z, p, ry, clip, vivo) => { const T = ctxT(); pose(z, { x: p.x, z: p.z, ry, clip }); z.g.scale.setScalar(ESC); z.g.visible = true; PZ.apoiar(z, 0); (T._zumbis ??= []).push(z); if (vivo) (T._vivos ??= []).push({ x: p.x, z: p.z }); else (T._mortos ??= []).push(noChao(z, p)); };
// zumbi andando em linha reta de a até b (v m por quadro), pé preso no chão; para onde chega só se o.fica
export function zumbiAnda(z, a, b, lf, v = .022, i = 0) { const D = Math.hypot(b.x - a.x, b.z - a.z), s = Math.min(D, v * lf), w = H_ANDA[i % 3], k = s / D; zPoe(z, { x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) }, Math.atan2(b.x - a.x, b.z - a.z), [w, i * 7 + s / passoDe(w).V, true], true); }
// ritmo: golpes a cada ~passo quadros entre ini e fim, passando exatamente pelos quadros fixos (as palavras); vazios = [[a, b]] sem golpe
export const ritmo = (ini, fim, fixos = [], passo = 58, vazios = []) => { const K = [ini, ...fixos.filter(x => x > ini + 30 && x < fim - 30), fim].sort((a, b) => a - b), L = [];
  K.forEach((a, i) => { L.push(a); const b = K[i + 1]; if (b == null) return; const n = Math.max(1, Math.round((b - a) / passo)); for (let j = 1; j < n; j++) L.push(Math.round(a + (b - a) * j / n)); });
  return L.filter(x => !vazios.some(([a, b]) => x > a && x < b)); };
export function horda(o) { const K0 = o.tomadas[0], INI = k => { let s = 0; for (let j = K0; j < k; j++) s += LEN(j); return s; }, AR = { ...H_ARMA[o.mao || 2], ...(o.guarda ? { guarda: o.guarda } : {}), ...(o.recuo ? { recuo: o.recuo } : {}) }, R = o.alcance ?? 1.05, vr = o.vr ?? AR.vr, rq = o.recuoQ ?? 22; let P = null;
  const monta = () => { if (typeof o.zumbis === 'function') o.zumbis = o.zumbis();   // função: os zumbis entram na Z depois que a malha carrega
    const FIM = INI(o.tomadas[o.tomadas.length - 1] + 1), dado = o.golpes({ q: (k, w) => INI(k) + palavra(k, w), ini: INI, fim: FIM }).sort((a, b) => a[0] - b[0]);
    let nz = 0, feridos = [], caido = null, nm = 0; const G = dado.map(([t, tipo, x = {}], i) => { let z; if (tipo === 'volta') z = feridos.shift(); else if (tipo === 'chao') z = caido; else if (tipo === 'gesto') z = -1; else z = nz++; if (tipo === 'bate') feridos.push(z); if (tipo === 'empurra') caido = z;
      if (z == null || z >= o.zumbis.length) kit('horda sem zumbi para o golpe', i, tipo); const clip = x.clip || (tipo === 'empurra' ? AR.empurra : tipo === 'chao' ? AR.chao : AR.golpe[i % AR.golpe.length]);
      if (tipo === 'chao') t = dado[i - 1][0] + 38;   // o golpe no caído vem logo depois do empurrão
      const g = { t, tipo, z, clip, junto: x.junto, apr: x.apr, de: x.de, op: x.op, recua: x.recua ?? 1e9, ang: x.ang ?? (tipo === 'chao' ? null : tipo === 'gesto' ? 0 : H_ANG[i % H_ANG.length]), a: t - (GOLPE_IMP[clip] || 0), b: t - (GOLPE_IMP[clip] || 0) + Math.round((PZ.clipLen(clip) - (x.op?.q0 || 0)) / (x.vel || 1)) - 8, vel: x.vel || 1, morte: x.morte || H_MORTE[nm % H_MORTE.length] }; if (tipo === 'mata' || tipo === 'volta') nm++; return g; });
    // junto: { junto: true } = o MESMO golpe pega também este zumbi, no quadro do anterior, meio passo ao lado (EP76: o taco acerta até 2)
    G.forEach((g, i) => { if (g.junto) { const a = G[i - 1]; Object.assign(g, { t: a.t, a: a.a, b: a.b, clip: a.clip, ang: a.ang, lado: .58 }); } });
    const GS = G.filter(g => !g.junto); GS.forEach((g, i) => { if (g.ang == null) g.ang = GS[i - 1].ang; const n = GS[i + 1]; if (n && g.b > n.a) g.b = n.a; });
    G.forEach((g, i) => { if (g.junto) Object.assign(g, { b: G[i - 1].b, ang: G[i - 1].ang }); });
    // recuos: logo depois de cada golpe e, no intervalo longo (respiro), um passo à frente em guarda para receber o próximo
    // o.chega: ({ q }) => ({ clip, ate, v }) = ele chega andando até `ate` e então luta (EP62)
    const REC = [], CH = o.chega ? o.chega({ q: (k, w) => INI(k) + palavra(k, w) }) : null, segs = CH ? [[-60, CH.clip, { loop: true }], [CH.ate, AR.guarda, { mis: 10, loop: true }]] : [[-60, AR.guarda, { loop: true }]]; if (CH) REC.push([-1, CH.ate - 10, -CH.v]); GS.forEach((g, i) => { const n = GS[i + 1], gap = (n ? n.a : g.b + 50) - g.b; segs.push([g.a, g.clip, { vel: g.vel, mis: g.tipo === 'gesto' ? 8 : 5, ...g.op }]);
      if (n && n.tipo === 'chao' || gap < 12) { if (gap > 3) segs.push([g.b, AR.guarda, { mis: 8, loop: true }]); return; }
      // a passada para em 12 quadros, junto com a mistura para a guarda: parar de uma vez fazia o pé escorregar até 10 cm num quadro (22/12)
      const l = Math.max(6, gap < 60 ? gap - 13 : rq), add = (a, b, v = vr) => { REC.push([a, b, v]); segs.push([a, v < 0 ? AR.avanca : AR.recuo, { mis: v < 0 ? 20 : 10, loop: true }], [b, AR.guarda, { mis: v < 0 ? 9 : 12, loop: true }]); };
      if (n && n.tipo === 'gesto' && gap >= 60) add(g.b, Math.min(n.a - 12, g.b + g.recua)); else if (gap >= 60) { add(g.b, g.b + rq); (o.extras || []).forEach(e => { const [t, c, op] = e({ q: (k, w) => INI(k) + palavra(k, w) }); if (t >= g.b + rq && t < n.a - 38) segs.push([t, c, op]); }); add(n.a - 36, n.a - 13, -.03); } else add(g.b, g.b + l); });
    segs.sort((a, b) => a[0] - b[0]);
    const N = Math.max(FIM, G[G.length - 1].t) + 60, px = [o.p0.x], pz = [o.p0.z], ry = [];
    for (let t = 0; t < N; t++) { let i = GS.findIndex(g => g.b > t); if (i < 0) i = GS.length - 1; const g = GS[i], h = GS[i - 1], u0 = h ? h.b : -30, k = sm((t - u0) / Math.max(8, Math.min(24, g.a - u0))); ry[t] = o.rumo + lerp(h ? h.ang : g.ang, g.ang, k); 
      if (t) { const r = REC.reduce((m, [a, b, v]) => t > a && t <= b + 12 ? m + v * sm((t - a) / 9) * (1 - sm((t - b) / 12)) : m, 0); const fg = o.pista == null ? ry[t] : o.pista + (ry[t] - o.rumo) * .3; px[t] = px[t - 1] - Math.sin(fg) * r; pz[t] = pz[t - 1] - Math.cos(fg) * r; } }
    // estar: { gesto | t, p }: a luta inteira desliza para ele estar em p naquele quadro (EP63: na folha do portão na hora de fechar)
    if (o.estar) { const te = o.estar.t ?? G.find(g => g.clip === o.estar.gesto).t, dx = o.estar.p.x - px[te], dz = o.estar.p.z - pz[te]; for (let t = 0; t < N; t++) { px[t] += dx; pz[t] += dz; } }
    const at = (L, t) => L[Math.max(0, Math.min(N - 1, Math.round(t)))], em = t => ({ x: at(px, t), z: at(pz, t) }), dir = (a, d, p) => ({ x: p.x + Math.sin(a) * d, z: p.z + Math.cos(a) * d });
    const ZS = []; G.forEach(g => { if (g.z < 0) return; const E = dir(at(ry, g.t) + (g.lado || 0), R, em(g.t)); (ZS[g.z] ??= { i: g.z, ev: [] }).ev.push({ ...g, E, ry: at(ry, g.t) + (g.lado || 0) + Math.PI }); });
    ZS.forEach((z, i) => { const e = z.ev[0]; z.apr = o.rumo + (e.apr ?? e.ang * .4 + ((i * 7) % 5 - 2) * (o.leque ?? .045));   // golpe com apr: de onde ele chega (desviar de um corpo no chão, EP63)
      z.v = [.021, .019, .024][i % 3]; z.w = H_ANDA[i % 3]; // pista: de longe a horda vem ao longo da estrada; nos últimos 2,5 m vira para a direção da luta (rumo)
      const lg = (o.pista ?? o.rumo) + z.apr - o.rumo; z.S = t => { const s = z.v * (e.t - t); return dir(lg, Math.max(0, s - 2.5), dir(z.apr, Math.min(s, 2.5), e.E)); }; z.F = t => z.apr + (lg - z.apr) * sm((z.v * (e.t - t) - 2.2) / .6) + Math.PI;
      // golpe com de: { x, z, ry, faz, sai } = o zumbi já está ali (batendo no portão, comendo) no clipe `faz` e sai andando no quadro `sai`, no passo que o põe no golpe dele (EP63 T8)
      if (e.de) { const a = e.de, s0 = a.sai || 0, dr = Math.atan2(e.E.x - a.x, e.E.z - a.z), k = t => clamp((t - s0) / (e.t - s0)); z.de = a; z.v = Math.hypot(e.E.x - a.x, e.E.z - a.z) / (e.t - s0); if (z.v > .045) kit('horda: zumbi', z.i, 'corre para chegar a tempo', z.v.toFixed(3), '(sair antes ou golpe mais tarde)');
        z.S = t => ({ x: lerp(a.x, e.E.x, k(t)), z: lerp(a.z, e.E.z, k(t)) }); z.F = t => a.ry + ang(dr - a.ry) * sm((t - s0) / 14) + ang(e.ry - dr) * sm((t - e.t + 18) / 18); } });
    // conferência: nenhum zumbi vivo atravessa o personagem antes da vez dele
    ZS.forEach(z => { for (let t = 0; t < z.ev[0].t - 2; t += 3) { const p = em(t), q = z.S(t), d = Math.hypot(p.x - q.x, p.z - q.z); if (d < R * .9) { kit('horda: zumbi', z.i, 'encosta antes do golpe', 'quadro ' + t, d.toFixed(2) + ' m (espaçar os golpes)'); break; } } });
    const mx = [], mz = []; for (let t = 0; t < N; t++) { let a = 0, b = 0, n = 0; for (let j = -30; j <= 30; j += 3) { const p = em(t + j); a += p.x; b += p.z; n++; } mx[t] = a / n; mz[t] = b / n; }
    return { G, segs, em, ry: t => at(ry, t), ZS, FIM, meio: t => ({ x: at(mx, t), z: at(mz, t) }) }; };
  const pl = () => P ??= monta(), zumbi = (z, t) => { const h = o.zumbis[z.i], F = z.ry0 ?? z.apr + Math.PI, V = passoDe(z.w).V, fase = z.i * 7; let i = -1; z.ev.forEach((e, j) => { if (t >= e.t) i = j; });
    if (i < 0 && z.de) { const a = z.de, s0 = a.sai || 0, faz = [a.faz, (t + 400) * (a.vel || .8) + fase, true], s = z.v * (z.ev[0].t - t); return zPoe(h, z.S(t), z.F(t), t < s0 ? faz : [z.w, fase + 4000 - s / V, true, null, t < s0 + 10 ? [...faz, 1 - sm((t - s0) / 10), 0] : undefined], true); }
    if (i < 0) { const falta = z.ev[0].t - t, s = z.v * falta, anda = [z.w, fase + 4000 - s / V, true], k = o.ataca && falta < 26 ? sm((26 - falta) / 12) : 0;   // o.ataca (EP76): antes do golpe ele avança de braços no alvo
      return zPoe(h, z.S(t), z.ry0 ?? z.F(t), k > 0 ? [o.ataca, Math.min(26 - falta, PZ.clipLen(o.ataca) - 1), false, null, [...anda, 1 - k, 0]] : anda, true); }
    const e = z.ev[i], n = z.ev[i + 1], u = t - e.t, bem = (d, k) => ({ x: e.E.x - Math.sin(e.ry) * d * sm(k), z: e.E.z - Math.cos(e.ry) * d * sm(k) }), antes = i ? (z.ev[i - 1].tipo === 'empurra' ? ['z_shovefall', PZ.clipLen('z_shovefall') - 1, false] : [z.w, fase, true]) : [z.w, fase + 4000, true];
    const mix = u < 4 ? [...antes, 1 - u / 4, 0] : undefined, poeC = (c, d, vivo) => zPoe(h, bem(d, u / 10), e.ry, [c, Math.min(u, PZ.clipLen(c) - 1), false, null, mix], vivo);
    if (e.tipo === 'chao') { const a = z.ev[i - 1]; return zPoe(h, { x: a.E.x - Math.sin(a.ry) * .3, z: a.E.z - Math.cos(a.ry) * .3 }, a.ry, u < 10 ? ['z_headreact_back', u, false] : ['z_shovefall', PZ.clipLen('z_shovefall') - 1, false], false); }
    if (e.tipo === 'empurra') return poeC('z_shovefall', .3, false);
    if (e.tipo !== 'bate' || !n) return poeC(e.morte, /fwd|z_death$/.test(e.morte) ? 0 : .22, false);
    const c = H_REAGE[z.i % 3], v0 = PZ.clipLen(c) - 12; if (u < v0) return poeC(c, .38, true);
    const A = bem(.38, 1), D = Math.hypot(n.E.x - A.x, n.E.z - A.z), k = (u - v0) / (n.t - e.t - v0); return zPoe(h, { x: lerp(A.x, n.E.x, k), z: lerp(A.z, n.E.z, k) }, e.ry + ang(n.ry - e.ry) * k, [z.w, fase + D * k / V, true, null, u < v0 + 12 ? [c, u, false, 1 - (u - v0) / 12, 0] : undefined], true); };
  const morreu = z => { const e = z.ev[z.ev.length - 1]; return e.tipo === 'empurra' || e.tipo === 'bate' ? null : e; };
  const cenaZ = t => pl().ZS.forEach(z => { zumbi(z, t); const e = morreu(z); if (e && t >= e.t) o.morto?.(o.zumbis[z.i], t - e.t, z.i, () => zumbi(z, e.t + 200)); });
  return { plano: pl, t: lf => lf + INI(ctxT().T), centro: (lf, d = .55) => { const t = lf + INI(ctxT().T), m = pl().meio(t); return { x: m.x + Math.sin(o.rumo) * d, z: m.z + Math.cos(o.rumo) * d }; },
    // corpos da luta que já acabou, no lugar em que caíram (tomadas seguintes no mesmo lugar)
    corpos: () => pl().ZS.forEach(z => { const e = morreu(z); if (e && e.t < pl().FIM) { zumbi(z, e.t + 200); o.morto?.(o.zumbis[z.i], 200, z.i, () => zumbi(z, e.t + 200)); } }),
    cena(lf, f, op = {}) { if (o.mao === 1) ctxT()._luta1 = true; const p = pl(), t = lf + INI(ctxT().T), t0 = t - lf, len = ctxT().len; if (ctxT().T === K0) op = { novo: true, ...op };
      const perto = p.segs.filter(([a], i) => a < t0 + len + 5 && (p.segs[i + 1] ? p.segs[i + 1][0] > t0 - 40 : true)).map(([a, c, x]) => [a - t0, c, x]);
      const q = p.em(t); seq(lf, f, new THREE.Vector3(q.x, 0, q.z), p.ry(t), perto, { semGesto: true, semGiro: true, ...op }); cenaZ(t);
      p.G.forEach(g => { if (g.z < 0) return; const l = g.t - t0; if (t >= g.t && t - g.t <= 60) o.sangue?.(g, t - g.t, p.ZS[g.z].ev.find(e => e.t === g.t).E, p.ry(g.t)); if (l >= 2 && l < len - 9) o.sons?.(g, l, o.zumbis[g.z]); }); } }; }

// ---------- personagem (PZ.SOBREVIVENTE, roupa fixa; a atividade é o item da mão) ----------
const ACAO_TOMADA = () => Q && Q._acaoSet;
export function ele(p, ry, clip, q, o = {}) { const T = ctxT(); S.g.visible = true; S.posClip = posTudo;   // expressão, IK e mão longe do rosto (por cima do clipe)
  if (o.acao !== undefined) { T.acao = o.acao; T._acaoSet = o.acao ? CLIPES_ACAO(o.acao) : null; }
  const set = ACAO_TOMADA(); if (set && !set.has(clip) && !EMOTE.test(clip) && !(T._avisado ??= new Set()).has(clip)) { T._avisado.add(clip); kit('clipe fora da ação', T.acao, clip, 'T' + T.T); }
  pose(S, { x: p.x, z: p.z, ry, clip: [clip, q, o.loop !== false, o.up, o.mix] }); S.g.scale.setScalar(ESC); PZ.apoiar(S, o.base || 0);   // escala do jogo (o frame() volta a 1)
  S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false;
  T.clipes = [clip, ...(o.mix ? [o.mix[0]] : [])]; S.camadas = T._juntos || null; T._p = p; T._ry = ry; return S; }
// DUAS ANIMAÇÕES AO MESMO TEMPO (Bruno 22/12: "facilite o uso múltiplo delas"): junto(clipe, t0, t1, { parte, vel, q0, peso }) toca outra animação do jogo numa
// PARTE do corpo por cima do seq (andar comendo, correr olhando para trás, limpar a testa andando), como as camadas do AnimSet (m_SubStateBoneWeights).
// parte: 'tronco' (padrão: peito, braços e cabeça) | 'bracos' | 'bracoE' | 'bracoD' | 'cabeca'. Entra e sai em 10 quadros; várias podem somar; as pernas seguem o seq
const PARTES = { tronco: null, bracos: /Clavicle|UpperArm|Forearm|_Hand|Finger|Prop/, bracoE: /_L_(Clavicle|UpperArm|Forearm|Hand|Finger)|Prop2/, bracoD: /_R_(Clavicle|UpperArm|Forearm|Hand|Finger)|Prop1/, cabeca: /Neck|Head/ };
export function junto(clip, t0, t1, o = {}) { const T = ctxT(), lf = T.lf, r = o.rampa || 10, w = (o.peso ?? 1) * sm((lf - t0) / r) * sm((t1 - lf) / r); if (!((o.parte || 'tronco') in PARTES)) kit('junto: parte desconhecida', o.parte);
  if (!PZ.MODELS.clips[clip]) { kit('junto: clipe não carregado (use prepara)', clip); return 0; }
  if (w > .001) { const loop = o.loop ?? !!(TR && TR.laco[clip]); (T._juntos ??= []).push([clip, (o.q0 || 0) + Math.max(0, lf - t0) * (o.vel ?? .8), loop, w, PARTES[o.parte || 'tronco']]); S.camadas = T._juntos; } return w; }
// PASSAGEM em pé ↔ agachado (22/12, medido): o s_squat_in/out do jogo é o exercício de agachamento (AnimSets/player/fitness) e nele a pelve NÃO
// desce (0,75 m do começo ao fim): a descida de 39 cm caía inteira nos 6 quadros da mistura (11 cm por quadro). No jogo o LootLow entra do idle
// só pela mistura (m_BlendTime 0,50) e volta pelo slowidleblend (m_BlendTime 1,00). Aqui é igual: a mistura dura o que a altura pede (pelve no
// máximo ~2,5 cm por quadro) e a de DESCER começa antes, com o clipe parado no q0: o contato e os eventos de mão ficam onde o episódio pôs (tq).
// Tempo de mistura de cada clipe no AnimSet do jogo (s, media/AnimSets/player, m_BlendTime); sem linha = 0,4 s (12 quadros). Nunca menos de 12:
// os 0,2 s do jogo servem à resposta do controle; na tela do vídeo o tronco vira de uma vez
const BLEND = { s_lootlow: .5, s_run: .35, s_fishingcast: .32, s_fishingstrike: .32 }, BLEND_SOBE = 30;
const alturaRaiz = (clip, q) => { const c = PZ.MODELS.clips[clip], t = c && c.b.Bip01 && c.b.Bip01.t; if (!t || !t.length) return 0; const n = t.length / 3, i = Math.max(0, Math.min(n - 1, Math.round(q))); return t[i * 3 + 2]; };
// escala da raiz no mundo com o corpo em ESC: o frame() volta S.g a 1 antes de cada quadro e o ensaio não (sem dividir, a mistura mudava com a
// ordem dos quadros)
const K_RAIZ = () => { const o = S.pz.bones.Bip01.parent; o.updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixScale(o.matrixWorld).x / S.g.scale.x * ESC; };
const passagens = R => { const kz = K_RAIZ();
  return R.map((s, i) => { const a = R[i - 1], nx = R[i + 1]; if (!a) return s; const v = a.op.vel ?? (a.loop ? .6 : .8), qa = a.loop ? 0 : (a.op.q0 || 0) + (s.t0 - a.t0) * v;
    const dy = (alturaRaiz(s.clip, s.op.q0 || 0) - alturaRaiz(a.clip, qa)) * kz, nec = Math.ceil(Math.abs(dy) * 1.5 / .025);
    let M = Math.max(s.op.mis || 12, Math.round((BLEND[s.clip] || (FLUIDO() && TR.mistura[s.clip]) || .4) * 30), nec); if (dy > .15) M = Math.max(M, BLEND_SOBE); if (s.op.mis && nec <= s.op.mis) M = s.op.mis;
    // subir: começa até 8 quadros antes, só depois da janela de contato do clipe de baixo
    const ca = dy > .15 && CT(a.clip, a.op.mao), livreDe = ca ? a.t0 + ((ca.janela_larga || ca.janela)[1] + 8 - (a.op.q0 || 0)) / v : a.t0 + 12;
    const adv = dy < -.15 ? Math.max(0, Math.min(M - 10, s.t0 - a.t0 - 12)) : dy > .15 ? Math.floor(clamp(s.t0 - livreDe, 0, 8)) : 0; if (nx) M = Math.max(4, Math.min(M, nx.t0 - s.t0 + adv));
    return { ...s, t0: s.t0 - adv, tq: s.t0, op: { ...s.op, mis: M } }; }); };
// GESTO DE FALA (decisão (g)): parado de pé sem ação por > 2,8 s, o kit põe uma reação do jogo no meio da pausa, escolhida pela fala da
// tomada (P14: negação → s_emoteno; dúvida/pergunta → s_emoteshrug; o resto → s_emoteyes, confirma o que a voz diz). Nunca muda a informação:
// é só o corpo acompanhando a fala (o rosto vira para a câmera, P13). Com segs { semGesto: true } ou ficha `costas`, fica de fora.
const REACAO = [[/\bn[ãa]o\b|nunca|erro|pior|perde|menos|cuidado/i, 's_emoteno'], [/\?|d[úu]vida|ser[áa]|talvez|depende/i, 's_emoteshrug']];
const GESTO_PADRAO = 's_emoteyes';
// corpo({ frio, calor, doente, exausto, sono, ferido: { bracoE: 'sangra' | true }, arma, zumbi }): como ele está nesta tomada (ou EP.corpo, no vídeo todo).
// Parado, depois da reação à fala, ele faz o que o jogo faria nesse estado (fluido.js, gestosDe): treme de frio, limpa a testa, tosse, segura o braço ferido
export function corpo(e = {}) { ctxT()._corpo = e; }
const estado = () => ctxT()._corpo || (window.EP && window.EP.corpo) || {};
const gestosDeFala = (R, T) => { const txt = ((window.TXT || [])[T.T]) || '', out = [];
  const pick = () => { for (const [re, c] of REACAO) if (re.test(txt) && PZ.clipLen(c)) return c; return GESTO_PADRAO; };
  const FL = FLUIDO(), GC = FL ? gestosDe(estado()).filter(c => PZ.MODELS.clips[c]) : []; let ng = 0;
  if (FL && estado().zumbi) return R;   // com zumbi à vista o jogo não faz gesto de parado
  R.forEach((s, i) => { out.push(s); if (!(s.loop && (FL ? /^s_idle(bat|1hand|2h_heavy|handgun|rifle)?$/ : /^s_idle$/).test(s.clip) && !s.acao)) return; const fim = R[i + 1] ? R[i + 1].t0 : T.len;
    let t = s.t0; while (fim - t > 84) { const c = FL && GC.length && (ng++ || s.clip !== 's_idle' || estado().ferido || estado().frio || estado().calor || estado().doente || estado().exausto || estado().sono) ? GC[(T.T + ng) % GC.length] : pick(), n = (PZ.clipLen(c) || 61) / .9; if (n > fim - t - 24) break;
      const t1 = t + Math.max(14, Math.min(40, (fim - t - n) / 2)); out.push({ t0: t1, clip: c, acao: null, op: { vel: .9, auto: true, corpo: GC.includes(c) }, loop: false });
      out.push({ ...s, t0: t1 + n - 6, op: { ...s.op, mis: 12 }, volta: true }); t = t1 + n - 6; } });
  return out; };
// olhar automático (camada de expressão): alvo da ação até o contato → a mão (o item que pegou/soltou) → câmera nas falas de conclusão
const CONCLUI = /regra|resum|ou seja|lembr|coment|manda|pergunt|guarda isso/i;
const olharAuto = (L, lf, s, T) => { const fim = j => L[j + 1] ? L[j + 1].t0 : 1e9;
  for (let j = 0; j < L.length; j++) { const x = L[j]; if (!x.op.alvo || lf < x.t0 - 12 || lf >= fim(j) + 10) continue;
    const c = CT(x.clip, x.op.mao), tc = c ? (x.tq ?? x.t0) + (c.quadro - (x.op.q0 || 0)) / (x.op.vel ?? .8) : fim(j), al = x.op.alvo;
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
export function seq(lf, f, p, ry, segs, o = {}) { const T = ctxT(); if (o.novo) T._novo = true; T._ancora = !!o.ancora;
  let R = segs.map(([t0, nome, op = {}]) => { let clip = nome, acao = op.acao ?? null; if (ACAO && ACAO[nome]) { const r = faz(nome, op); clip = r.clip; acao = nome; }
    return { t0, clip, acao, op, loop: op.loop ?? /idle|walk|sit/.test(clip) }; });
  R = passagens(R); if (!o.semGesto && !DECT(T.T).costas) R = gestosDeFala(R, T);
  const FL = FLUIDO(); if (FL) R = emendas(R, (...m) => { if (!(T._avisado ??= new Set()).has(m[1])) { T._avisado.add(m[1]); kit(...m, 'T' + T.T); } });
  // emote volta sozinho para o laço anterior quando o clipe acaba
  const L = []; R.forEach((s, i) => { L.push(s); if (EMOTE.test(s.clip) && !s.op.fica) { const n = PZ.clipLen(s.clip) * (s.op.ate || 1) / (s.op.vel || .8), fim = (s.tq ?? s.t0) + n - 6;
    // a mistura da volta (12 quadros) fecha 2 quadros antes do corte: a tomada seguinte no mesmo lugar começa do laço puro, como esta acaba
    // (21/12, EP60 T7→T8: o corte caía no meio da volta do s_emoteundecided e o rosto pulava 16°)
    const prox = R[i + 1] ? R[i + 1].t0 : 1e9; if (fim < prox) { const base = [...R.slice(0, i)].reverse().find(x => x.loop), op = { ...(base ? base.op : {}) }, mv = Math.min(prox, T.len) - 2 - fim;
      if (mv < (op.mis || 12)) op.mis = Math.max(4, Math.floor(mv)); L.push({ t0: fim, clip: s.op.volta || (base ? base.clip : 's_idle'), acao: base ? base.acao : null, op, loop: true, volta: true }); } } });
  let i = 0; while (i + 1 < L.length && lf >= L[i + 1].t0) i++;
  const TAB = MEDIR ? null : PES[T.T + ':' + T.len], AND = TAB && TAB.anda; T._lfP = lf;
  // caminho com arranque e freada (pes): o episódio dá o trajeto em linha reta no tempo; o corpo acelera em 8 quadros e freia em 10
  if (AND) { const q0 = AND.p[Math.max(0, Math.min(T.len - 1, Math.round(lf)))]; if (Math.hypot(p.x - AND.ep[Math.max(0, Math.min(T.len - 1, Math.round(lf)))][0], p.z - AND.ep[Math.max(0, Math.min(T.len - 1, Math.round(lf)))][1]) < .01) p = new THREE.Vector3(q0[0], 0, q0[1]); }
  const qDe = (s, lq = lf) => { const v = s.op.vel ?? (s.loop ? .6 : .8), n = PZ.clipLen(s.clip), tq = s.tq ?? s.t0;
    // EP fluido: a passada sai da pose de antes e chega na pose de depois (fluido.js); q0 escrito pelo episódio vale como está
    if (FL && AND && AND.V[s.clip] && s.op.q0 == null) { const j = L.indexOf(s), F = AND.fase ??= {}, k = j + ':' + s.t0; 
      if (!F[k]) { const fq = F[k] = passada(L, j, AND.s, AND.V[s.clip], qDe), P = passoDe(s.clip), i0 = Math.max(1, Math.ceil(s.t0)), i1 = Math.min(T.len - 1, L[j + 1] ? Math.floor(L[j + 1].t0) : T.len - 1);
        // o som do passo acompanha a passada nova
        AND.pisa = AND.pisa.filter(x => x < i0 || x > i1); for (let l = i0; l <= i1; l++) { const a = fq(l - 1), b = fq(l); for (let m = Math.floor(a / P.n); m <= Math.floor(b / P.n); m++) P.pisa.forEach(q => { const x = q + m * P.n; if (x > a && x <= b) AND.pisa.push(l); }); }
        AND.pisa.sort((x, y) => x - y); }
      return F[k](lq); }
    // andar: a passada segue o CHÃO percorrido (pes: distância ÷ passo do clipe): o pé de apoio fica parado no chão em qualquer velocidade
    if (AND && AND.V[s.clip]) return (s.op.q0 || 0) + AND.s[Math.max(0, Math.min(T.len - 1, Math.round(lq)))] / AND.V[s.clip];
    if (s.loop) return s.op.q0 == null ? (f - lf + lq) * v : s.op.q0 + Math.max(0, lq - tq) * v;
    return Math.min((s.op.q0 || 0) + Math.max(0, lq - tq) * v, n * (s.op.ate || 1) - 1); };
  // mistura: 8 quadros (op.mis muda: agachar/levantar pede 14, para o salto por quadro ficar abaixo de 5 cm)
  const s = L[i], q = qDe(s), a = i > 0 ? L[i - 1] : null, u = lf - s.t0, M = s.op.mis || 12, MD = o.misDe || 12;
  let mix; if (a && u < M) mix = [a.clip, qDe(a), a.loop, 1 - sm(u / M), 0]; else if (!a && o.de && lf < MD) mix = [o.de[0], o.de[1], !!o.de[2], 1 - sm(lf / MD), 0];
  // ação do quadro = a do clipe que pesa mais (na mistura, metade para cada lado)
  const dom = mix && mix[3] > .5 && a ? a : s; T.acao = dom.acao; T._acaoSet = dom.acao ? CLIPES_ACAO(dom.acao) : null;
  // rosto de frente no gesto: gira até ficar a ≤ 45° de CAMV, ~7 quadros a cada 45° (P13), e fica virado até o fim da tomada
  // o.ryDe: rumo com que a tomada anterior terminou (mistura no corte): gira dele para ry nos primeiros quadros (~10 por 45°). Sem o.ryDe, no
  // mesmo lugar da anterior (≤ 1,5 m, CONTINUIDADE), o kit usa o rumo final dela
  const H = HERDA[T.T], ryDe = o.ryDe ?? (H ? H.ry : null);
  let r = ryDe != null ? ryDe + ang(ry - ryDe) * sm(lf / Math.max(8, Math.abs(ang(ry - ryDe)) / (Math.PI / 4) * GIRO_Q)) : ry;
  const g = L.findIndex(x => EMOTE.test(x.clip) && !x.op.corpo); if (g >= 0 && !o.semGiro) { const d0 = ang(CAMV - ry), d = Math.sign(d0) * Math.max(0, Math.abs(d0) - GIRO_GESTO), n = Math.max(8, Math.abs(d) / (Math.PI / 4) * GIRO_Q);
    r = r + d * sm((lf - (L[g].t0 - n)) / n); T.gesto = EMOTE.test(s.clip) && !s.volta; }
  T.clipes = [s.clip, ...(mix ? [mix[0]] : [])];
  T._ergue = (s.op.ergue || 0) * (mix ? 1 - mix[3] : 1) + (mix && a ? (a.op.ergue || 0) * mix[3] : 0);
  // tomada que entra por corte e tem alvo: o deslocamento do pé travado é zerado no quadro do contato (a mão cai onde a encosta/maoEm mediu).
  // o.ancora: o mesmo numa tomada que continua a anterior (anda e depois agacha no alvo), entrando aos poucos.
  // Herdada do fim da anterior (mesmo lugar, CONTINUIDADE): começa onde a anterior acabou e a correção entra aos poucos, do 1º quadro até o
  // contato (≤ 1 cm por quadro: sem salto no corte, sem DESLIZE, sem pé dentro do móvel)
  const ix = l => Math.max(0, Math.min(T.len - 1, Math.round(l)));
  let off = TAB && TAB[ix(lf)]; if (off && (o.ancora || /corte/i.test(String(DECT(T.T).entra_de || '')))) { const sa = R.find(x => x.op.alvo), c = sa && CT(sa.clip, sa.op.mao);
    if (c) { const lc = (sa.tq ?? sa.t0) + (c.quadro - (sa.op.q0 || 0)) / (sa.op.vel ?? .8), z = TAB[ix(lc)], k = TAB.herda || o.ancora ? sm(lf / Math.max(8, lc)) : 1;
      TAB.anc = z; off = [off[0] - z[0] * k, off[1] - z[1] * k]; } }
  const p2 = off ? new THREE.Vector3(p.x + off[0], 0, p.z + off[1]) : p;
  // mão no alvo (P3): janela larga do contato, rampa de 6 quadros do clipe
  IKV = null; T.alvo = null; T.contato = false; T.mao_osso = null;
  T.olhar = o.semExpr ? null : olharAuto(L, lf, s, T);
  const comAlvo = s.op.alvo ? s : (mix && a && a.op.alvo ? a : null); let ikw = 0, ikc = null;
  if (comAlvo) { const c = CT(comAlvo.clip, comAlvo.op.mao), qq = comAlvo === s ? q : qDe(a); if (c) { const [j0, j1] = c.janela_larga || c.janela, w = Math.min(sm((qq - j0 + 8) / 8), sm((j1 + 8 - qq) / 8)) * (!mix ? 1 : comAlvo === s ? 1 - mix[3] : mix[3]);   // o IK pesa o mesmo que o clipe dele na mistura
    T.alvo = { ponto: comAlvo.op.alvo.toArray ? comAlvo.op.alvo.toArray().map(v => +v.toFixed(3)) : [comAlvo.op.alvo.x, comAlvo.op.alvo.y || 0, comAlvo.op.alvo.z], uuid: comAlvo.op.alvoObj?.uuid };
    T.contato = w > .5 && qq >= c.janela[0] && qq <= c.janela[1]; T.mao_osso = c.osso; T._contatoQ = c.quadro; ikw = w; ikc = c; } }
  // REAÇÃO POR PALAVRA-CHAVE (decisão (g)): na palavra, o corpo vira 3/4 para a câmera (≤ 45° de CAMV), fora do contato e do andar; a postura
  // (cabeça e peito) sai no posTudo (T._reacao)
  T._reacao = null; const RE = o.semExpr ? null : reacaoEm(T, lf);
  // andando pesa 0 (pela mistura: sem salto na troca de andar para parado)
  const anda = (/walk|run/.test(s.clip) ? 1 - (mix ? mix[3] : 0) : 0) + (mix && /walk|run/.test(mix[0]) ? mix[3] : 0);
  if (RE) T._reacao = RE;
  // o giro do corpo para a reação tem o próprio tempo (GIRO_Q por 45°), começa antes da palavra e a postura entra por cima
  if (!o.semExpr) { const d0 = ang(CAMV - r), dg = Math.sign(d0) * Math.max(0, Math.abs(d0) - Math.PI / 4), ng = Math.max(10, Math.abs(dg) / (Math.PI / 4) * GIRO_Q);
    let wg = 0; if (dg) for (const x of reacoesDe(T.T)) wg = Math.max(wg, sm((lf - x.t + ng - 6) / ng) * sm((x.t + 54 - lf) / ng) * sm((T.len - 2 - lf) / ng)); r += dg * wg * (1 - ikw) * (1 - anda); }
  const poeIK = () => { IKV = null; if (!ikc || ikw <= 0) return; const c = ikc, nat = maoEm(comAlvo.clip, p2, r, comAlvo.op.mao), al = new THREE.Vector3(comAlvo.op.alvo.x, comAlvo.op.alvo.y ?? c.mao[1], comAlvo.op.alvo.z), delta = al.sub(nat);
    // resto da mistura (peso ≤ 0,25, a mão já saindo do alvo) com o corpo virando: a correção encurta, não é erro (24/12)
    if (delta.length() > .35 && ikw <= .25) delta.setLength(.35);
    if (delta.length() > .3501) kit('alvo longe da mão do clipe', 'T' + T.T, comAlvo.clip, delta.length().toFixed(2) + ' m (use encosta)'); else IKV = { mao: c.osso.includes('_L_') ? 'L' : 'R', delta, w: ikw, alvo: new THREE.Vector3(comAlvo.op.alvo.x, comAlvo.op.alvo.y ?? c.mao[1], comAlvo.op.alvo.z) }; };
  T._acaoSet = null; if (dom.acao && !CLIPES_ACAO(dom.acao)?.has(dom.clip) && !(T._avisado ??= new Set()).has(dom.clip)) { T._avisado.add(dom.clip); kit('clipe fora da ação', dom.acao, dom.clip, 'T' + T.T); }
  if (TAB && TAB.ry) r = TAB.ry[ix(lf)];
  poeIK(); ele(p2, r, s.clip, q, { loop: s.loop, mix, base: o.base });
  // NUNCA DE COSTAS (revisores 21/12: o s_fishpickup do jogo gira o tronco ~150° ao mostrar o peixe e ele ficava de costas na T0, T1 e T4): fora da
  // ficha `costas`, do andar e do contato, o tronco fica a ≤ 80° da câmera (perfil ou 3/4); o que passa disso a raiz gira de volta (contínuo)
  if (!(TAB && TAB.ry) && !DECT(T.T).costas && anda < 1 && ikw < 1) { const fw = troncoFrente(); if (fw) { const d = ang(Math.atan2(fw.x, fw.z) - CAMV), lim = Math.PI * 80 / 180;
    // acabou de andar: a virada leva GIRO_Q quadros por 45° (com a mistura de 12 quadros girava 9° num quadro, parado)
    let fa = -1e9; for (let j = 1; j <= i; j++) if (/walk|run/.test(L[j - 1].clip) && !/walk|run/.test(L[j].clip)) fa = L[j].t0;
    if (Math.abs(d) > lim) { const vira = Math.abs(d) - lim, ex = -Math.sign(d) * vira * (1 - ikw) * (/walk|run/.test(s.clip) ? 1 - anda : sm((lf - fa) / Math.max(12, vira / (Math.PI / 4) * GIRO_Q))); if (Math.abs(ex) > .002) { r += ex; poeIK(); ele(p2, r, s.clip, q, { loop: s.loop, mix, base: o.base }); } } } }
  T._ryFim = r;
  if (MEDIR) { S.g.updateMatrixWorld(true); const B = S.pz.bones, w = n => B[n].getWorldPosition(new THREE.Vector3()); T._pes = { L: w(B.Bip01_L_Toe0 ? 'Bip01_L_Toe0' : 'Bip01_L_Foot'), R: w(B.Bip01_R_Toe0 ? 'Bip01_R_Toe0' : 'Bip01_R_Foot'), p: p.clone ? p.clone() : new THREE.Vector3(p.x, 0, p.z),
    anda: ehAndar(s.clip) || !!(mix && ehAndar(mix[0])), ry: r, R: raizDe(s.clip, q, s.loop, mix), clip: s.clip, gesto: T._gestoLado }; }
  T.acao = dom.acao; return { clip: s.clip, q, i, seg: s, ry: r }; }

// ---------- item certo na mão (P5/P6) ----------
// item = nome da malha de MÃO do jogo (StaticModel ou a da ação: setOverrideHandModels), ex.: 'fishingrod_modern', 'largemouthbass_hand_medium'
// R = Bip01_Prop1 (primária), L = Bip01_Prop2 (secundária). Eventos: { q (quadro local), mao, pega: item } | { q, mao, larga: item, onde: Vector3|null }
// larga com `onde` vira a malha de chão do mesmo item (chao: 'nome_da_malha_de_chao') apoiada ali; sem `onde` = guardado (sai de vista com motivo)
const MAO = {}, CHAO = {}, _b = new THREE.Box3(), _v = new THREE.Vector3();
// pote na mão fica EM PÉ, como um pote cheio se segura (26/12, EP68: a malha do chão no encaixe padrão deitava de lado). EP ≥ 69
const POTE_EM_PE = +((/ep(\d+)\.html/.exec(typeof location === 'undefined' ? '' : location.pathname) || [])[1] || 0) >= 69, QPOTE = new THREE.Quaternion();
function potesEmPe() { S.g.updateMatrixWorld(true); S.g.traverse(o => { if (o.visible && o.userData.maoItem?.startsWith('jarfood')) { o.parent.getWorldQuaternion(QPOTE); o.quaternion.copy(QPOTE.invert()); o.updateMatrixWorld(true); } }); }
const malhaMao = (nome, lado) => { const k = nome + '|' + lado; if (MAO[k]) return MAO[k]; if (!PZ.hasMesh(nome)) { kit('malha de mão ausente', nome); return null; }
  const me = PZ.propMesh(nome); if (PZ.desvira) me.geometry = PZ.desvira(me.geometry); me.geometry.computeBoundingBox(); const sz = me.geometry.boundingBox.getSize(new THREE.Vector3()), t = tamanho(nome);
  if (t) me.scale.multiplyScalar(t / Math.max(sz.x, sz.y, sz.z) / 1.94); else kit('item sem tamanho do jogo', nome);
  const g = new THREE.Group(); g.add(me); const e = ENCAIXE[nome]; if (e) { g.position.fromArray(e.p); g.quaternion.fromArray(e.q); }
  PZ.attach(S, lado === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1', g); g.visible = false; g.userData.maoItem = nome; g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; if (S.g.userData.semSombraSol) Object.defineProperty(m, 'castShadow', { get: () => false, set: () => {}, configurable: true }); } });
  // tam = maior lado no mundo: o osso está na escala 1,5 do jogo → t × 1,5 / 1,94 = t × TAM_K (portão ITEM FORA DO TAMANHO compara com ele)
  return MAO[k] = { g, me, nome, base: g.position.clone(), baseQ: g.quaternion.clone(), tam: t ? +(t * TAM_K).toFixed(3) : t }; };
export const malhaDaMao = (lado = 'R') => { const T = ctxT(), it = T.maos[lado]; return it ? MAO[it.item + '|' + lado]?.me : null; };
// O QUE MUDOU FICA (Bruno 22/12: mundo real; EP ≥ 63). Item largado no chão continua no lugar nas tomadas seguintes, até ser pego de novo ou aparecer na
// mão (larga com `fica: false` = não continua). Lido das tomadas anteriores, sem estado entre quadros.
// fica(T, lf, fn): porta aberta, vidro quebrado, luz apagada... fn(passou, quadros) roda em todo quadro antes da tomada (passou = já aconteceu)
const LARG = {}, FICA = [], mapasVistos = () => (window.__MAPAS || []).map(m => m.C && m.C.G.visible !== false ? 1 : 0).join('');
export function fica(T, lf, fn) { FICA.push({ T, lf, fn }); }
// (tempo do vídeo, não o relógio da tomada)
const aplicaFica = () => FICA.forEach(x => { const d = window.__CUTS[Q.T] + Q.lf - (window.__CUTS[x.T] + x.lf); x.fn(d >= 0, Math.max(0, d)); });
const lidas = (k, c) => { for (let j = 0; j < k; j++) if (LARG[j] === undefined) { rodaMedida(j, Math.max(0, LEN(j) - 1), c, false); LARG[j] ??= null; } };
const largados = k => { const V = new Map(), sai = n => V.delete(n); for (let j = 0; j <= k; j++) { const L = LARG[j]; if (!L) continue; L.ini.forEach(sai);
    [...L.ev].sort((a, b) => a.q - b.q).forEach(e => { if (j === k && Q.lf < e.q) return; if (e.pega) sai(e.pega); if (e.larga && e.onde && j < k) V.set(e.larga, { e, onde: L.onde }); }); }
  const v = mapasVistos(); V.forEach(({ e, onde }) => { if (onde !== v) return; const g = chaoDe(e.chao, e.larga + '@' + [e.onde.x, e.onde.z, e.giro || 0].map(x => x.toFixed(2)).join(), e.chaoTex); if (g.visible) return;
    g.visible = true; g.position.set(e.onde.x, 0, e.onde.z); g.rotation.set(0, e.giro || 0, 0); apoia(g, e.onde.y || 0); }); };
const ESTADO_FIM = {};   // T → estado final das mãos (continuidade entre tomadas)
const NO = new Map();
export function maos(ini = {}, ev = []) { const T = ctxT(), st = { R: ini.R || null, L: ini.L || null };
  const ant = ESTADO_FIM[T.T - 1], entra = String(DECT(T.T).entra_de || '');
  if (!ENSAIO && ant && (ant.R !== st.R || ant.L !== st.L) && !/corte/i.test(entra)) kit('mãos mudaram entre tomadas', 'T' + (T.T - 1) + '→T' + T.T, JSON.stringify(ant), '→', JSON.stringify(st));
  const fim = { ...st }; ev.forEach(e => { fim[e.mao] = e.pega || null; }); ESTADO_FIM[T.T] = fim;
  LARG[T.T] = { onde: mapasVistos(), ini: [st.R, st.L].filter(Boolean), ev: ev.filter(e => e.pega || (e.larga && e.onde && e.chao && !e.afunda && e.fica !== false)) };
  // lado do nojo = a mão que larga o item na tomada (ou a que o segura): fixo, não vira quando o item sai da mão (21/12: tranco de 46° no EP60 T2)
  T._maoNojo = (ev.find(e => e.larga) || {}).mao || (ini.L ? 'L' : ini.R ? 'R' : 'L');
  // no: objeto que já está na cena (porUid): a pega (sobe: N quadros) tira de lá e a larga (cai: N) põe de volta no MESMO lugar, sem trocar de malha nem pular
  T._cai = []; NO.forEach((b, g) => { g.position.copy(b.p); g.quaternion.copy(b.q); if (b.ar) { delete g.userData.semApoio; b.ar = false; } g.updateMatrixWorld(true); });
  const NOS = new Map(); ev.filter(e => e.no).sort((a, b) => a.q - b.q).forEach(e => { if (!NO.has(e.no)) NO.set(e.no, { p: e.no.position.clone(), q: e.no.quaternion.clone() }); if (!NOS.has(e.no) || T.lf >= e.q) NOS.set(e.no, e); });
  const naMaoDepois = new Set(); NOS.forEach((e, g) => { const k = T.lf - e.q, n = e.pega ? e.sobe || 0 : e.cai || 0, item = e.pega || e.larga; g.visible = e.pega ? k < n : k >= 0; if (k < 0 || k >= n) return;
    if (e.pega) naMaoDepois.add(e.mao); g.userData.semApoio = 'na mão dele, indo ou voltando do apoio'; NO.get(g).ar = true; T._cai.push({ g, arco: 1, m: malhaMao(item, e.mao), u: e.pega ? 1 - (k + 1) / (n + 1) : (k + 1) / (n + 1) }); });
  ev.filter(e => T.lf >= e.q).forEach(e => { st[e.mao] = e.pega || null;
    // pega com `sobe: N, onde, chao, giro`: o item vai do chão até a mão em N quadros (sem teleporte, EP61)
    if (e.pega && e.sobe && e.onde && T.lf - e.q < e.sobe) { const g = chaoDe(e.chao, e.pega + '@' + [e.onde.x, e.onde.z, e.giro || 0].map(v => v.toFixed(2)).join(), e.chaoTex); g.visible = true; st[e.mao] = null;
      g.position.set(e.onde.x, 0, e.onde.z); g.rotation.set(0, e.giro || 0, 0); apoia(g, 0); T._cai.push({ g, m: malhaMao(e.pega, e.mao), u: 1 - (T.lf - e.q + 1) / (e.sobe + 1) }); } if (e.larga && e.onde && e.chao) { const g = chaoDe(e.chao, e.larga + '@' + [e.onde.x, e.onde.z, e.giro || 0].map(v => v.toFixed(2)).join(), e.chaoTex); g.visible = true;
    g.position.set(e.onde.x, 0, e.onde.z); g.rotation.set(0, e.giro || 0, 0); apoia(g, e.onde.y || 0);
    // caindo da mão (caiPose, com a pose final) e, na água, afundando até sumir; caindo ou afundando não está pousado (chao_itens)
    const k = T.lf - e.q; if (e.cai && k < e.cai) T._cai.push({ g, m: malhaMao(e.larga, e.mao), u: k / e.cai });
    else if (e.afunda) { const v = (k - (e.cai || 0)) / e.afunda; if (v >= 1) g.visible = false; else g.position.y -= .1 * v; }
    else T.chao_itens.push(e.larga); } });
  naMaoDepois.forEach(l => { st[l] = null; });
  ['R', 'L'].forEach(l => { const n = st[l]; if (!n) return; const m = malhaMao(n, l); if (!m) return; m.g.visible = true;
    T.maos[l] = { item: n, malha: 'mao', osso: l === 'L' ? 'Bip01_Prop2' : 'Bip01_Prop1', uuid: m.me.uuid, tam: m.tam }; });
  // peso de cada item da tomada para o ROSTO VISÍVEL (rostoLivre): entra 12 quadros antes da pega e sai 12 depois da larga (a mão não pula
  // quando o item aparece ou some)
  T._itensMao = { R: [], L: [] }; ['R', 'L'].forEach(l => { const ivs = []; let cur = ini[l] || null, a = -1e9;
    ev.filter(e => e.mao === l).sort((x, y) => x.q - y.q).forEach(e => { if (cur) ivs.push([cur, a, e.q]); cur = e.pega || null; a = e.q; }); if (cur) ivs.push([cur, a, 1e9]);
    ivs.forEach(([n, a0, b0]) => { const w = sm((T.lf - a0 + 12) / 12) * sm((b0 + 12 - T.lf) / 12); if (w > .001) { const m = malhaMao(n, l); if (m) T._itensMao[l].push([m, w]); } }); });
  // ITEM QUE VAI ENTRAR NA MÃO (21/12, EP60 T4: o peixe entrava na mão sob a modal): de 24 quadros antes da pega até 6 depois, a mão ± o tamanho
  // do item já conta no enquadramento (quem): a curva lisa do kit abre espaço antes de o item aparecer (sem ele, reagia tarde)
  // (a malha de mão já está presa ao osso, invisível: a caixa dela é onde o item vai estar)
  ev.forEach(e => { if (!e.pega || T.lf < e.q - 24 || T.lf >= e.q + 6 || !S.g.visible) return; const m = malhaMao(e.pega, e.mao); if (!m) return;
    S.g.updateMatrixWorld(true); m.g.updateMatrixWorld(true); _b.setFromObject(m.g); if (_b.isEmpty()) return;
    for (const x of [_b.min.x, _b.max.x]) for (const y of [_b.min.y, _b.max.y]) for (const z of [_b.min.z, _b.max.z]) quem(new THREE.Vector3(x, Math.max(0, y), z)); });
  semDuplicata(st); }
// MESMO ITEM NÃO DUPLICADO (revisores 21/12: na T9 do EP60 havia uma vara na mão e outra deitada no píer, "a mesma"): ferramenta única (vara,
// lampião, machado, martelo...) na mão some do chão do mapa a ≤ 6 m dele no mesmo quadro (a do chão É a que ele pegou). Peixe, comida e o que
// se junta em quantidade ficam (vários iguais no chão são outros). Volta a aparecer quando ele não segura mais (esconde() do quadro seguinte)
const UNICO = /^(fishingrod|lantern|axe|hammer|saw|shovel|spade|crowbar|machete|pickaxe|sledgehammer|rake|hoe|fryingpan|pot|bucket)/;
let MAPA_IT = null, DUP = [];
const itensMapa = () => MAPA_IT || (MAPA_IT = (() => { const L = []; scene.traverse(o => { const u = o.userData || {}, pu = (o.parent && o.parent.userData) || {};
  if (u.item && !u.maoItem && !pu.item && !pu.maoItem && UNICO.test(u.item)) L.push(o); }); return L; })());
const semDuplicata = st => { const fam = [st.R, st.L].filter(Boolean).map(n => (n.match(UNICO) || [])[1]).filter(Boolean); if (!fam.length || !S.g.visible) return;
  const p = S.g.position; for (const o of itensMapa()) { if (!o.visible) continue; const f = (o.userData.item.match(UNICO) || [])[1]; if (!fam.includes(f)) continue;
    o.getWorldPosition(_v); if (Math.hypot(_v.x - p.x, _v.z - p.z) > 6) continue; o.visible = false; DUP.push(o); } };
// item no chão: tamanho do jogo × TAM_K (o da mão já sai na escala do jogo, preso ao osso)
// tex: textura do item (DuffelBag_Ground no jogo usa a do item visto na mão, sem textura própria no model script)
const chaoDe = (nome, k, tex) => { if (CHAO[k]) return CHAO[k]; const it = PZ.itemModel(nome, tex || null, 1.94), g = new THREE.Group(); g.add(it); g.updateMatrixWorld(true);
  _b.setFromObject(it).getSize(_v); const t = tamanho(nome); if (t) it.scale.multiplyScalar(t * TAM_K / Math.max(_v.x, _v.y, _v.z, .001)); scene.add(g); g.visible = false; g.userData.kitChao = 1; return CHAO[k] = g; };
export const apoia = (o, y = .012) => { o.updateMatrixWorld(true); _b.setFromObject(o); o.position.y += y - _b.min.y; o.updateMatrixWorld(true); return o; };
// punhoNoChao(malha de chão, ponto da mão, giro): onde pôr a ferramenta deitada para o CABO (ponta fina, a 12% do comprimento) ficar no ponto da mão, com a ponta para o rumo dado (EP61)
export const punhoNoChao = (nome, p, rumo = 0, tex) => { const g = chaoDe(nome, 'medida:' + nome, tex), P = []; g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true);
  g.traverse(m => { if (!m.isMesh) return; const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i++) P.push(new THREE.Vector3().fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld)); });
  let A = P[0], B = P[0], d = 0; for (const a of [P[0]]) for (const b of P) if (a.distanceTo(b) > d) { d = a.distanceTo(b); B = b; } d = 0; for (const b of P) if (B.distanceTo(b) > d) { d = B.distanceTo(b); A = b; }
  const e = B.clone().sub(A).normalize(), eixo = P.reduce((a, v) => a.add(v), new THREE.Vector3()).divideScalar(P.length), grossura = (o, s) => Math.max(...P.map(v => { const t = v.clone().sub(o).dot(e) * s, r = v.clone().sub(eixo); return t < d * .4 && t > d * .08 ? r.addScaledVector(e, -r.dot(e)).length() : 0; }));
  const s = grossura(A, 1) <= grossura(B, -1) ? 1 : -1, cabo = (s > 0 ? A : B).clone().addScaledVector(e, s * d * .12), giro = rumo - Math.atan2(e.x * s, e.z * s); cabo.applyAxisAngle(UPW, giro); g.visible = false;
  return { onde: new THREE.Vector3(p.x - cabo.x, 0, p.z - cabo.z), giro }; };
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
// UM HALO POR FONTE (24/12, revisores do EP65): só a fonte mais perto dele brilhava, e o lampião e o fogão acesos "apagavam" de uma tomada
// para a outra. E o halo (placa virada para a câmera) entrava no tampo da mesa e do fogão: borda reta cortando a luz. Agora ele fica meia
// largura à frente da fonte, na direção da câmera (vista sem perspectiva: o lugar na tela é o mesmo). o.brilho = { x, y, z, tam } muda o ponto
// (fogão a lenha: a grade, e não o meio da caixa).
const haloDe = L => { if (L.br) return L.br; const i = LAMP.indexOf(L); if (!i) return L.br = BRILHO; const b = prop(BRILHO.clone()); b.material = BRILHO.material.clone(); b.userData.uid = 'efeito.brilho_fonte' + (i + 1); scene.add(b); return L.br = b; };
const apagaHalos = () => { BRILHO.visible = false; LAMP.forEach(L => { if (L.br) L.br.visible = false; }); };
const poeHalo = (L, p, yc, k) => { const b = haloDe(L), o = L.brilho || {}, t = (o.tam || .8) * ESC; b.visible = k > .04; b.scale.setScalar(t); b.material.opacity = .85 * k; b.position.set(o.x ?? p.x, o.y ?? yc, o.z ?? p.z).addScaledVector(cam.getWorldDirection(new THREE.Vector3()), -t * .92); };
// fonte do jogo (21/12): raio (ladrilhos) e força do script do item (LightDistance, LightStrength; luz_do_jogo.json); o.item = nome do item aceso
// (padrão Lantern_HurricaneLit: 15 / 1,5). o.desde: hora em que já está aceso (padrão: o pôr do sol da estação; revisores 21/12: lampião aceso
// com o sol ainda no céu não convence, mesmo que o jogo deixe acender a qualquer hora)
// ACENDE DECUPADO (revisores 21/12): fonte que o vídeo já mostrou APAGADA no mesmo lugar e agora aparece acesa precisa de motivo na ficha da
// tomada (decupagem `fontes: [{ id, acesa: true, acende: { como: 'gesto'|'fade'|'entre', motivo } }]`): gesto = o episódio põe a ação;
// fade = o kit sobe a luz em 20 quadros no começo da tomada; entre = acendeu entre as tomadas (corte com a hora andando). Sem motivo = 'KIT: ...'
const FONTE_ITEM = n => (LUZJ && LUZJ.fontes && LUZJ.fontes[n]) || null;
const desdeDe = L => L.desde ?? ((LUZ && LUZ.est && LUZ.est.por) || 19.8);
const diaClaro = h => h > 7 && h < ((LUZ && LUZ.est && LUZ.est.por) || 19.8) - .5;
const idFonte = L => L.id || L.obj.userData.uid || L.item;
const acendeDe = (k, L) => { const f = (DECT(k).fontes || []).find(x => x && (x.id === idFonte(L) || x.id === L.id)); return f && f.acende ? (typeof f.acende === 'string' ? { como: 'entre', motivo: f.acende } : f.acende) : null; };
// Fogueira do mapa (o.item 'fogueira'): luz de fogo do jogo (IsoFire: cor 0,61 / 0,175 / 0; raio 2–10 ao ar livre conforme a lenha, o.raio,
// padrão 6), acesa desde o começo (o desenho já mostra a chama: fonte do jogo entra acesa)
export function lampiao(obj, o = {}) { if (!obj) return obj; const it = o.item || 'Lantern_HurricaneLit';
  if (it === 'fogueira') { const F = (LUZJ && LUZJ.fogo) || { cor: [.61, .175, 0], raio_ar_livre: [2, 10] }, [r0, r1] = F.raio_ar_livre || [2, 10];
    LAMP.push({ obj, item: it, brilho: o.brilho, raio: clamp(o.raio ?? 6, r0, r1), forca: 1, brasa: o.brasa || 0, desde: o.desde ?? -1, cor: new THREE.Color().setRGB(...F.cor, THREE.SRGBColorSpace) }); return obj; }
  const f = FONTE_ITEM(it); if (!f) kit('fonte sem LightDistance/LightStrength no script do jogo', it); const [raio, forca] = f || [15, 1.5];
  LAMP.push({ obj, item: it, brilho: o.brilho, id: o.id, raio, forca, desde: o.desde ?? null, cor: COR_ITEM }); return obj; }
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
const MATS_MAO = () => Object.values(MAO).map(M => { if (!M.me.userData.mat) M.me.material = M.me.userData.mat = M.me.material.clone(); return M.me.material; });
const luzNoCorpo = (cor, k) => [...CORPO_MATS(), ...MATS_MAO()].forEach(a => { if (!a.emissiveMap) { a.emissiveMap = a.map; a.needsUpdate = true; } a.emissive.copy(cor); a.emissiveIntensity = k;
  // sol forte (LUZ_O.solForte, EP61): ganho igual no claro e na sombra do corpo, para ele não sumir no asfalto sem apagar a sombra recebida
  a.userData.corBase ??= a.color.clone(); a.color.copy(a.userData.corBase).multiplyScalar(LUZ_O && LUZ_O.solForte ? 1.38 : 1); });
const SEM_COR = new THREE.Color(0); const COR_DIA = new THREE.Color(1, 1, 1);
const luzDoQuadro = f => { const T = ctxT(); T._fonteD = null; T._fonteLuz = 0; LAMP.forEach(L => { if (L.pl) L.pl.intensity = 0; });
  if (!LUZ || T.hora == null) { apagaHalos(); luzNoCorpo(SEM_COR, 0); return; } LUZ.PL.intensity = 0; apagaHalos();
  const I = T._luz || LUZ.info, alvo = S.g.visible ? S.g.position : null, h = T._h1 ?? T.hora, falta = clamp(1 - (I ? I.luz : 0));
  // água do mapa à noite (22/12, NOITE CLARA NO VÍDEO no píer do EP60): o desenho claro do lago escurece junto com a luz da hora
  { const k = .45 + .55 * clamp(I ? I.luz : 1); scene.traverse(o => { if (!o.userData.agua) return; const m = o.material, c = m.userData.cor0 || (m.userData.cor0 = m.color.clone()); m.color.copy(c).multiplyScalar(k); }); }
  // toda fonte do jogo visível e já acesa (hora ≥ desde) tem a SUA luz (o jogo não apaga lampião por estar longe); sem tremor (luz de item é firme)
  let aceso = null, d0 = 1e9;
  for (const L of LAMP) { if (h < desdeDe(L) || !vis(L.obj)) continue; L.obj.updateMatrixWorld(true); _b.setFromObject(L.obj); const p = L.obj.getWorldPosition(new THREE.Vector3()), yc = (_b.min.y + _b.max.y) / 2;
    if (!L.pl) { L.pl = new THREE.PointLight(L.cor, 0, L.raio, 0); L.pl.userData.fonte = L.item; scene.add(L.pl); }
    // QUEDA (21/12, revisores: o píer "pulava" de cinza no geral para madeira quente no fechado): no jogo a luz de item cai LINEAR pela
    // distância no raio (IsoLightSource: 1 − d/raio), sem ângulo. A luz sobe o máximo que o portão LUZ SEM FONTE deixa (1,85 m acima do
    // centro da fonte; o limite é 2 m) para o ângulo pesar menos, e o alcance √(raio² + altura²) segue o raio do jogo no chão
    // POÇA DE LUZ (21/12, 3ª revisão EP60 C-1: a noite das 22 h saía mais clara que o fim de tarde no mesmo píer: o lampião (raio 15) clareava
    // o quadro inteiro por igual): o alcance da luz da malha vai a no máximo 7 m no chão. Até ~3 m fica a força do jogo (o personagem perto
    // da fonte com o brilho de antes, sem estourar a pele), a 5 m sobra ~2/3 (≈ 1 − d/15 do jogo) e além de 7 m o chão fica no cinza da tabela
    // (decay 2 foi tentado: escurecia o personagem a 1–2,5 m da fonte, PERSONAGEM ESCURO, e estourava a mão erguida perto do lampião)
    const HL = 1.85; L.pl.position.set(p.x, yc + HL, p.z); L.pl.distance = Math.hypot(Math.min(L.raio, 7), HL);
    // fade decupado (ficha acende.como 'fade'): sobe em 20 quadros no começo da tomada
    const fd = L.fadeK === T.T ? sm(T.lf / 20) : 1; L.pl.intensity = Math.PI * Math.min(1, L.forca) * falta * fd * (L.item === 'fogueira' ? (diaClaro(h) ? 1 : tremorFogo(T.f)) : 1);   // com sol, o tremor do fogo não aparece no chão
    // BRASA (Bruno 24/12: "a fornalha iluminando de leve"): fogo ao entardecer faz uma poça que cai com a distância. Cor = o que o fogo do jogo (sRGB 0,61/0,175/0)
    // soma à luz do ladrilho dessa hora, passado para linear (sem cortar em 1: cortado dava verde)
    if (L.brasa) { const t = I.rgb, F = [.61, .175, 0], pot = v => Math.pow(v, 2.2), D = t.map((v, i) => pot(v + F[i]) - pot(v)); L.pl.decay = 1; L.pl.color.setRGB(D[0] / D[0], D[1] / D[0], D[2] / D[0]); L.pl.intensity = Math.PI * L.brasa * falta * Math.pow(tremorFogo(T.f), 1.4); }
    poeHalo(L, p, yc, L.item === 'fogueira' && diaClaro(h) ? 0 : falta * fd);   // fogo de dia: só a chama, sem halo (EP63)
    const d = alvo ? Math.hypot(p.x - alvo.x, p.z - alvo.z) : 0; if (d < d0 && d < L.raio) { d0 = d; aceso = { L, p, yc }; } }
  if (aceso) { const { L, p, yc } = aceso;
    if (alvo) T._fonteD = +d0.toFixed(2);
    T._fonteLuz = alvo ? Math.min(1, L.forca * Math.max(0, 1 - d0 / L.raio)) * falta * (L.fadeK === T.T ? sm(T.lf / 20) : 1) : 0; aceso = L; }
  // outra fonte acesa declarada na tomada (fonte(obj): fogueira, vela...) conta na distância
  if (alvo) (T._fontes || []).forEach(o => { if (!vis(o)) return; const p = o.getWorldPosition(_v), d = +Math.hypot(p.x - alvo.x, p.z - alvo.z).toFixed(2); if (T._fonteD == null || d < T._fonteD) T._fonteD = d; });
  // corpo: no jogo o personagem leva a luz do LADRILHO por igual (IsoGameCharacter: cor da luz do quadrado, sem sombra de sol no modelo);
  // aqui o sol é direcional, então quem fica de costas para ele escurecia (T4 do EP60: 42–43 < 45). Preenche com a luz do dia (≤ 10%)
  // e, perto do lampião, com a luz dele (força × queda pelo raio, a cor do ladrilho iluminado no jogo: firme e sem rumo)
  // 21/12 (3ª revisão, T4 do EP60 com o rosto virado para a câmera, de costas para o sol baixo: 42–43 < 45): preenchimento do dia 22%
  // (mais perto da luz do ladrilho por igual do jogo)
  const dia = .22 * clamp(I ? I.luz : 0), lamp = Math.min(1, 1.05 * (T._fonteLuz || 0));
  luzNoCorpo(lamp >= dia ? (aceso ? aceso.cor : COR_ITEM) : COR_DIA, Math.max(lamp, dia));
  if (alvo && I && I.noite) { const perto = o => { const p = o.getWorldPosition(_v); return Math.hypot(p.x - alvo.x, p.z - alvo.z) <= 3; };
    if (!(aceso && perto(aceso.obj)) && !(T._fontes || []).some(perto)) kit('assunto sem fonte', 'T' + T.T, 'hora', T.hora); } };

// estado das fontes no quadro do meio de cada tomada (uma vez, antes da tomada k): visível na tela e acesa/apagada pela hora do fim dela
const FONTES_T = {};
const naTela = o => { o.getWorldPosition(_v).project(cam); return Math.abs(_v.x) <= 1 && Math.abs(_v.y) <= 1 && _v.z < 1; };
function estadoFontes(k, c) { if (FONTES_T[k]) return FONTES_T[k]; const r = { acesa: new Set(), apagada: new Set() }; FONTES_T[k] = r;
  rodaMedida(k, Math.floor(LEN(k) / 2), c, false); const h = Q._h1 ?? Q.hora;
  if (h != null) for (const L of LAMP) { if (L.item === 'fogueira' || !vis(L.obj) || !naTela(L.obj)) continue; (h >= desdeDe(L) ? r.acesa : r.apagada).add(L); }
  return r; }
// antes da tomada k: fonte acesa agora que a última vez na tela estava apagada pede `acende` na ficha (fade liga o fade da tomada)
function checaAcende(k, c) { const ag = estadoFontes(k, c); if (ag._ok) return; ag._ok = true;
  for (const L of ag.acesa) { let ultima = null; for (let j = k - 1; j >= 0; j--) { const e = estadoFontes(j, c); if (e.acesa.has(L)) { ultima = 'acesa'; break; } if (e.apagada.has(L)) { ultima = 'apagada'; break; } }
    if (ultima !== 'apagada') continue; const a = acendeDe(k, L);
    if (!a || !a.motivo) { console.error('KIT: fonte acende sem motivo', idFonte(L), 'T' + k, '(apagada antes no mesmo lugar; ficha fontes[].acende: { como, motivo })'); continue; }
    if (a.como === 'fade') L.fadeK = k; } }

// ---------- sombra: só a 3D do sol (Bruno 22/12: sem mancha redonda sob personagem, zumbi e bicho) ----------
// zumbiVivo(x, z): combate.js registra cada zumbi de pé no quadro. PARADO AO LADO DE ZUMBI (Bruno 22/12): parado (idle/emote) com zumbi a menos
// de 2 m é erro (a guarda s_idleaim* entre dois golpes vale até 15 quadros); ele luta, empurra, pisa ou recua.
export function zumbiVivo(x, z) { (ctxT()._vivos ??= []).push({ x, z }); }
const ESCONDE = []; export function aoEsconder(fn) { ESCONDE.push(fn); }
const PARADO = new Set();
const checaParado = (T, k) => { if (PARADO.has(k) || !S.g.visible || !/^s_(idle(?!aim)|emote|thumbs)/.test(T.clipes[0] || '')) return;
  const d = Math.min(...(T._vivos || []).map(z => Math.hypot(z.x - S.g.position.x, z.z - S.g.position.z))); if (d < 2) { PARADO.add(k); kit('PARADO AO LADO DE ZUMBI: T' + k + ', zumbi a ' + d.toFixed(1) + ' m com ' + T.clipes[0]); } };

// PISA NO CORPO (Bruno 23/12, EP62: "o zumbi está bugando no cadáver do outro"): zumbi de pé a menos de 0,4 m do quadril ou 0,25 m do eixo
// cabeça → quadril → pés de um corpo no chão (EP63, 23/12: só o quadril deixava passar quem pisava no tronco)
const PISOU = new Set();
const aoEixo = (v, [a, b]) => { const dx = b.x - a.x, dz = b.z - a.z, k = clamp(((v.x - a.x) * dx + (v.z - a.z) * dz) / (dx * dx + dz * dz || 1)); return Math.hypot(v.x - a.x - dx * k, v.z - a.z - dz * k); };
const checaPisa = (T, k) => { if (+NN < 63 || PISOU.has(k)) return;
  for (const v of T._vivos || []) for (const m of T._mortos || []) if (Math.hypot(v.x - m.x, v.z - m.z) < .4 || (m.eixo || []).some(e => aoEixo(v, e) < .25)) { PISOU.add(k); kit('PISA NO CORPO: T' + k + ', zumbi de pé em cima de um corpo (desviar a rota ou o lugar da queda)', 'quadro ' + T.lf, 'zumbi', v.x.toFixed(2) + ',' + v.z.toFixed(2), 'corpo', m.x.toFixed(2) + ',' + m.z.toFixed(2)); return; } };

// ---------- som no quadro do evento (contrato: window.__SONS) ----------
window.__SONS = window.__SONS || {};
// causa = o objeto que faz o som (Object3D, 'S' = o personagem, ou uuid/nome): o portão confere que ele está visível no quadro e fora das modais;
// motivo = o texto (vai para o sons.json)
// VARIANTE DO JOGO SOZINHA (portão SOM SEM VARIANTE, 21/12: PZ_grassFoot_01 4× seguidas na T6 do EP60): som de família com variantes no jogo
// (media/sound: PZ_grassFoot_01..05 etc.) troca de variante a cada chamada da mesma família no quadro, na ordem em que o episódio chama (o laço
// de passos chama todos a cada quadro: a k-ésima chamada é sempre o k-ésimo passo; nunca duas iguais seguidas). o.fixo = true desliga.
// Contagem das variantes: arquivos da pasta media/sound do jogo (B42); o build acha cada uma em assets/sfx.
const VARIANTES = { PZ_grassFoot: 5, PZ_WoodFoot: 7, PZ_FootSteps_Concrete: 8, footstep_upstairs: 8, zombie_footstep_m: 12, melee_whoosh_axe_heavy: 3, melee_hit_2h_axe_heavy: 3 };
// SOM NÃO CRUZA O CORTE (portão SOM CRUZA O CORTE, 21/12: levelup na T8 soava 3,9 s dentro da T9): todo som sai com "trim" até o corte da tomada e
// fade de saída (o build corta e esvai; o portão mede o trim). o.livre = true (com motivo) deixa passar o corte.
export function som(id, o = {}) { const T = ctxT(); if (ENSAIO) return; let q = o.q ?? T.lf;
  if (id === 'levelup') id = 'player_stinger_level_up';   // S5: o arquivo solto é antigo; o jogo toca o do banco (22/12)
  const m = String(id).match(/^(.*?)_(\d+)$/), NV = m && !o.fixo ? VARIANTES[m[1]] : 0;
  if (NV) { const cnt = T._somN ??= {}, k = cnt[m[1]] = (cnt[m[1]] ?? -1) + 1, n0 = (+m[2] - 1 + k + T.T) % NV; id = m[1] + '_' + String(n0 + 1).padStart(m[2].length, '0');
    // o som do passo cai no quadro em que o pé pisa (a passada segue o chão percorrido); passo a mais do episódio não toca
    const TA = PES[T.T + ':' + T.len], An = TA && TA.anda; if (An && An.pisa.length && o.causa === 'S' && /foot/i.test(m[1])) { q = An.pisa[k] ?? null; if (q != null && T.len - Math.round(q) < 10) q = null; } }   // passo a menos de 0,33 s do corte não toca (22/12)
  if (q == null || Math.round(q) !== T.lf) return;
  const c = o.causa === 'S' ? S.g.uuid : o.causa && o.causa.isObject3D ? o.causa.uuid : o.causa || null; if (!c) kit('som sem causa', id, 'T' + T.T);
  const g = window.__CUTS[T.T] + Math.round(q), resto = (T.len - Math.round(q)) / 30, ex = {};
  if (o.livre) ex.livre = true; else { if (resto < .3) kit('som a menos de 0,3 s do corte (adiantar)', id, 'T' + T.T); ex.trim = [0, +Math.max(.1, resto - .02).toFixed(3)]; ex.fout = +Math.min(.25, resto / 2).toFixed(3); }
  window.__SONS[`${T.T}:${id}:${g}`] = { id, t: +(g / 30).toFixed(3), db: o.db ?? -18, causa: c, motivo: o.motivo || null, T: T.T, o: ex }; }

// ---------- cenário: cercas e plantas (A6, A7) ----------
const vis = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
let PLANTAS = [];
// PISO SEM COSTURA (revisores 21/12: linha reta fina de 1–2 px na diagonal da água, T4–T9; portão COSTURA NA ÁGUA). A camada de cima do piso
// (a água por cima da areia na beira, a trilha de terra) fica 6 mm acima da de baixo (tiles.js chao, o.y .018 × .012): na vista do jogo isso
// sobe o desenho dela ~2 px na tela e a borda de baixo de cada ladrilho mostra 1 linha da camada de baixo (a areia sob a água). Aqui as camadas
// do piso descem à altura da de baixo e a ordem vai para a profundidade (renderOrder + polygonOffset): nada sobe na tela, a de cima segue por
// cima. Sem mipmap (como na 1ª pessoa), para a média com a borda vazada do losango não riscar ao longe. Uma vez por malha (cena inteira)
const PISO_OK = new WeakSet();
function pisoSemCostura() { const L = []; scene.traverse(m => { if (m.isInstancedMesh && m.renderOrder <= -.5 && m.renderOrder > -1.5 && m.material && m.material.map && !PISO_OK.has(m)) L.push(m); });
  if (!L.length) return; const yDe = m => m.instanceMatrix.array[13], base = Math.min(...L.map(yDe)), ys = [...new Set(L.map(m => +yDe(m).toFixed(4)))].sort((a, b) => a - b);
  for (const m of L) { PISO_OK.add(m); const y = yDe(m), t = m.material.map;
    if (t.generateMipmaps !== false || t.minFilter !== THREE.LinearFilter) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; }
    if (y <= base + 1e-4 || y > .03) continue; const k = ys.indexOf(+y.toFixed(4)), a = m.instanceMatrix.array;
    for (let i = 0; i < m.count; i++) a[i * 16 + 13] = base; m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere?.();
    m.renderOrder = -1 + .01 * k; const mt = m.material; mt.polygonOffset = true; mt.polygonOffsetFactor = -k; mt.polygonOffsetUnits = -4 * k; mt.needsUpdate = true; } }
export function cenario(raiz) { raiz.updateMatrixWorld(true); const C = [], P = [], bb = new THREE.Box3();
  raiz.traverse(m => { const t = m.userData.tile || ''; if (m.isMesh && /fencing|fixtures_doors_fences|walls_/.test(t)) { bb.setFromObject(m); C.push({ x0: bb.min.x, z0: bb.min.z, x1: bb.max.x, z1: bb.max.z, uid: m.userData.uid || t }); }
    else if ((m.isMesh || m.isSprite) && /^(e_newgrass|d_plants|f_bushes|vegetation_|d_generic)/.test(t) && m.visible) { const p = m.getWorldPosition(new THREE.Vector3()); P.push({ x: p.x, z: p.z, r: .3, uuid: m.uuid, o: m }); } });
  window.__cercas = C; PLANTAS = P; window.__plantas = P.map(({ x, z, r, uuid }) => ({ x: +x.toFixed(2), z: +z.toFixed(2), r, uuid }));
  pisoSemCostura(); }
const plantas = () => { if (!PLANTAS.length) return; const pes = []; if (S.g.visible) pes.push([S.g.position.x, S.g.position.z, .45]); BICHOS.forEach(b => b.g.visible && pes.push([b.g.position.x, b.g.position.z, b.r]));
  // userData.fora: planta que o episódio tirou do lugar (com motivo no epNN.js) não volta
  PLANTAS.forEach(p => { p.o.visible = !p.o.userData.fora && !pes.some(([x, z, r]) => Math.hypot(p.x - x, p.z - z) < r + .2); }); };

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

// bicho de passagem (EP61, 22/12): bichoDoJogo(malha) cria na escala do jogo; andaBicho(g, pts, lf, clip) anda pela rota na velocidade que as PATAS pedem
// (medida no próprio clipe: pata de apoio parada = sem deslize), vira aos poucos na curva e some só depois do fim da rota, que tem de ficar fora do quadro.
// Antes de lf 0 fica no 1º ponto com o_.parado (idle). Devolve { fim, andou }.
export const bichoDoJogo = (malha, raca = null) => { const g = PZ.animalPZ(malha, PZ.ESCALA_JOGO, raca); g.userData.malhaPZ = malha; g.visible = false; g.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; } }); scene.add(g); return g; };
const VEL_CLIP = {};
export function velDoClipe(g, clip) { const k = g.userData.anim.key + '|' + clip; if (VEL_CLIP[k]) return VEL_CLIP[k]; const n = Math.round(PZ.clipLen(clip)) - 1, B = g.userData.anim.order.filter(b => /_(L|R)_(Foot|Toe0|Hand|Finger0)$/.test(b.name)), P = [];   // o último quadro do clipe repete o primeiro
  const p0 = g.position.clone(), r0 = g.rotation.y; g.position.set(0, 0, 0); g.rotation.y = 0;
  for (let q = 0; q <= n; q++) { PZ.animalClip(g, clip, q % n, true); g.updateMatrixWorld(true); P.push(B.map(b => b.getWorldPosition(new THREE.Vector3()))); }
  g.position.copy(p0); g.rotation.y = r0;
  // passo a passo: com pata no chão (< 2,5 cm) o corpo anda o que ela recua; no ar (galope), a média
  const v = []; for (let q = 1; q <= n; q++) { const y0 = Math.min(...P[q].map(x => x.y)), d = Math.max(...P[q].map((x, i) => x.y - y0 < .03 ? P[q - 1][i].z - x.z : -1)); v.push(y0 < .025 && d > .003 ? d : null); }
  const ok = v.filter(x => x != null), med = ok.length ? ok.reduce((a, b) => a + b, 0) / ok.length : .02, ac = [0]; v.forEach(x => ac.push(ac[ac.length - 1] + (x ?? med)));
  return VEL_CLIP[k] = { q: med, n, ate: f => Math.floor(f / n) * ac[n] + lerp(ac[Math.floor(f % n)], ac[Math.floor(f % n) + 1], f % 1) }; }
export function andaBicho(g, pts, lf, clip, o = {}) { const f = ctxT().f, seg = pts.slice(1).map((p, i) => ({ a: pts[i], b: p, L: Math.hypot(p.x - pts[i].x, p.z - pts[i].z) })), tot = seg.reduce((s, x) => s + x.L, 0);
  const d = velDoClipe(g, clip).ate(Math.max(0, lf)), em = u => { u = clamp(u, 0, tot); for (const x of seg) { if (u <= x.L || x === seg[seg.length - 1]) return { x: lerp(x.a.x, x.b.x, u / x.L), z: lerp(x.a.z, x.b.z, u / x.L) }; u -= x.L; } };
  const a = em(d - .25), b = em(d + .25), p = em(d), ry = Math.atan2(b.x - a.x, b.z - a.z), fim = d >= tot;
  if (fim && !o.fica) { g.visible = false; return { fim, andou: d }; }
  poe(g, p, lf <= 0 || fim ? (o.ry0 ?? ry) : ry, lf <= 0 || fim ? o.parado || clip.replace(/_(walk|run)$/, '_idle') : clip, lf <= 0 ? f : lf % velDoClipe(g, clip).n); return { fim, andou: d }; }

// ---------- enquadramento (C1, C2, C3, K5) ----------
// faixa livre: do pé do título +8 px até y 1285 (topo das modais), x 43–1037; personagem ≥ 6 % da altura (fora da vista do alto declarada)
const MODAL_Y = 1285, XL = 43, XR = 1037, MIN_H = .06 * 1920; let TIT_Y = 520;
// T26 (Klistro, 29/12: "distância"; EP ≥ 73): no gancho não há modal, então a faixa do assunto vai até y 1540 e a câmera chega mais perto
const baseY = () => (+NN >= 73 && +NN < 90 && Q && Q.T === 0) ? 1540 : MODAL_Y;
// IMPACTO (T26): golpe que se sente: estrela do jogo, sangue e tranco curto de zoom. Devolve o fator da altura da câmera: camera(…, h * impacto(…))
export function impacto(lf, quando, p, o = {}) { let k = 1; [].concat(quando).forEach((q, i) => { const u = lf - q; if (u < 0) return;
  if (p) { hitFx(p.x, o.y ?? 1.35, p.z, u, i, null); if (u < 14) burst(p.x, o.y ?? 1.35, p.z, u, 22, 71 + i * 9, o.dir ?? 0, .11); }
  if (u < 16) k *= 1 - (o.soco ?? 0) * Math.sin(Math.PI * u / 16); }); return k; }
// SOLDA (T26): riscos finos de fagulha saindo da ponta do maçarico e clarão azulado (as faíscas do motor são cubos grandes demais de perto)
const FAG = [], aleat = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
export function solda(lf, p) { if (!FAG.length) for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(.007, .007, .06), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ffc04a' : '#fff6c8', blending: THREE.AdditiveBlending, depthWrite: false })); m.visible = false; scene.add(m); FAG.push(m); }
  FAG.forEach((m, i) => { const vida = 8 + (i % 7), idade = (lf + i * 3.7) % vida, k = Math.floor((lf + i * 3.7) / vida) * 31 + i, t = idade / 30, a = aleat(k) * 6.283, v = .6 + aleat(k + 1) * 1.6, up = aleat(k + 2) * 1.8 - .3;
    const pos = tt => new THREE.Vector3(p.x + Math.cos(a) * v * tt, p.y + up * tt - 4.9 * tt * tt, p.z + Math.sin(a) * v * tt); m.visible = true; m.position.copy(pos(t)); m.lookAt(pos(t + .02)); m.scale.z = 1 - idade / vida * .6; });
  flashAt(p.x, p.y, p.z, '#bfe0ff', 3.6 + 2.2 * Math.abs(Math.sin(lf * 2.3) * Math.sin(lf * .9)), 4, 'efeito.clarao_solda'); }
// ACABAMENTO DE REALISMO (T27, Klistro 29/12, EP ≥ 73): tom sem estourar o rosto, sol mais marcado, sombra nítida e de contato nos pés, verso da
// tronco por fora do cós (aparecia um aro claro na cintura) e desenho do mapa sem serrilhado de perto
const ACAB_T = { mats: new WeakSet(), texs: new WeakSet(), discos: [], tex: null };
function discoSombra(i) { if (!ACAB_T.tex) { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), g = x.createRadialGradient(256, 256, 16, 256, 256, 256);
    g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.55, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); ACAB_T.tex = new THREE.CanvasTexture(c); }
  let d = ACAB_T.discos[i]; if (!d) { d = ACAB_T.discos[i] = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ACAB_T.tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    d.rotation.x = -Math.PI / 2; d.userData.uid = 'efeito.sombra_contato'; d.userData.semLuz = true; d.renderOrder = 1; scene.add(d); } return d; }
function acabamento() { if (!(+NN >= 73 && +NN < 90)) return;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.16;
  sun.intensity *= 1.12; hemi.intensity *= 1.3;
  const sc = sun.shadow.camera; if (sc.right !== 10) { Object.assign(sc, { left: -10, right: 10, top: 10, bottom: -10 }); sc.updateProjectionMatrix(); sun.shadow.mapSize.set(4096, 4096); sun.shadow.map?.dispose(); sun.shadow.map = null; } sun.shadow.radius = 2;
  const dele = new Set(CORPO_MATS());
  // tronco um pouco mais largo sob o cós: o cós aberto da calça aparecia como um aro claro e oco em volta da cintura
  const corpo = S.pz.meshes?.body; if (corpo && !corpo.userData.folgou) { corpo.userData.folgou = true; const g = corpo.geometry = corpo.geometry.clone(), P = g.attributes.position, N = g.attributes.normal, I = g.attributes.skinIndex, W = g.attributes.skinWeight;
    g.computeBoundingBox(); const k = g.boundingBox.getSize(new THREE.Vector3()).length() * .007, nomes = corpo.skeleton.bones.map(b => b.name);
    for (let v = 0; v < P.count; v++) { let w = 0; for (let c = 0; c < 4; c++) if (/Spine/.test(nomes[I.getComponent(v, c)] || '')) w += W.getComponent(v, c);
      if (w > .25) { const e = k * Math.min(1, w); P.setXYZ(v, P.getX(v) + N.getX(v) * e, P.getY(v) + N.getY(v) * e, P.getZ(v) + N.getZ(v) * e); } } P.needsUpdate = true; }
  scene.traverse(o => { if (!o.isMesh || !o.material || Array.isArray(o.material)) return; const m = o.material;
    if (o.isSkinnedMesh) { if (!ACAB_T.mats.has(m)) { ACAB_T.mats.add(m); m.userData.em0 = m.emissiveIntensity;
          }
      if (m.emissive && !dele.has(m)) m.emissiveIntensity = m.userData.em0 * .6; return; }
    const t = m.map; if (!t || ACAB_T.texs.has(t) || t.magFilter !== THREE.NearestFilter) return; ACAB_T.texs.add(t); t.magFilter = THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; });
  dele.forEach(a => { a.emissiveIntensity = Math.min(.45, a.emissiveIntensity) * .65; });   // luzNoCorpo repõe a cada quadro: não acumula
  const corpos = []; if (S.g.visible) corpos.push(S.pz.bones.Bip01_Pelvis); (Q._zumbis || []).forEach(z => { if (z.g.visible) { const p = z.g.getObjectByName('Bip01_Pelvis'); corpos.push(p || z.g); } });
  S.g.updateMatrixWorld(true); corpos.forEach((b, i) => { const d = discoSombra(i), p = b.getWorldPosition(new THREE.Vector3()), k = Math.max(0, 1 - Math.max(0, p.y - .9)); d.visible = true; d.position.set(p.x, .014, p.z); d.scale.setScalar(.95 + .25 * (1 - k)); });
  for (let i = corpos.length; i < ACAB_T.discos.length; i++) ACAB_T.discos[i].visible = false; }
export const apagaSolda = () => FAG.forEach(m => { m.visible = false; });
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
  const top = TIT_Y + 8, bot = baseY() - 4, H = Y1 - Y0, W = X1 - X0; let z = Math.max(1, H / (bot - top), W / (XR - XL));
  if (!alto && ps.length && z === 1) { const hs = Math.max(...ps.map(p => p[1])) - Math.min(...ps.map(p => p[1])); if (hs < MIN_H) z = Math.max(.55, hs / MIN_H); }
  const t = y => 960 + (y - 960) / z, tx = x => 540 + (x - 540) / z; let sy = 0, sx = 0;
  if (t(Y0) < top) sy = top - t(Y0); else if (t(Y1) > bot) sy = bot - t(Y1);
  if (tx(X0) < XL) sx = XL - tx(X0); else if (tx(X1) > XR) sx = XR - tx(X1);
  if (ps.length) { const cx = tx((Math.min(...ps.map(p => p[0])) + Math.max(...ps.map(p => p[0]))) / 2) + sx; if (cx > 900) sx -= cx - 900; }   // apps à direita
  return { z, sx, sy }; };
// ZOOM MÁXIMO DO JOGO (V2): em cena com desenho do jogo, no máximo 362 px por unidade = vista de h ≥ 6,2 no setCam (altura da vista ≥ 6,2 × 0,86).
// O kit nunca fecha além disso (nem a câmera da tomada × ESC, nem o soco de entrada, nem a correção do enquadramento); portão ZOOM ALÉM DO JOGO
export const H_MIN = 5.0;   // 21/12: 6,2 do jogo × 0,807 (escala do jogo) = personagem do mesmo tamanho na tela de antes da escala (decisão (d))
// 27/12, Klistro (EP ≥ 70, "gancho MUITO fraco"): só na T0, e na volta ao 1º quadro (fim da última tomada), a câmera pode fechar até H_GANCHO
export const H_GANCHO = 3.8;
// 31/12, Klistro: um limite só de close, sem pixelar. Do EP77 em diante vale H_MIN também na T0 e na volta do loop
const hMin = () => { if (!(+NN >= 70 && +NN < 77) || !Q || Q.T < 0) return H_MIN; const fim = Q.T === (window.__CUTS || []).length - 1;
  return Q.T === 0 ? (+NN >= 73 ? 2.75 : H_GANCHO) : fim ? H_MIN + (H_GANCHO - H_MIN) * sm((Q.lf - (Q.len - 45)) / 40) : H_MIN; };
const limiteZoom = () => { const vh = (cam.top - cam.bottom) / cam.zoom, min = hMin() * .86; if (vh >= min - 1e-6) return; const k = min / vh;
  cam.left *= k; cam.right *= k; cam.top *= k; cam.bottom *= k; cam.updateProjectionMatrix(); };
const aplica = ({ z, sx, sy }) => { if (z !== 1) { cam.left *= z; cam.right *= z; cam.top *= z; cam.bottom *= z; cam.updateProjectionMatrix(); } limiteZoom();
  const upp = (cam.top - cam.bottom) / cam.zoom / 1920, up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
  cam.position.addScaledVector(up, sy * upp).addScaledVector(rt, -sx * upp); cam.updateMatrixWorld(); };
// faixa de deslocamento (px) que deixa personagem e `quem` na faixa livre com a vista aberta z (21/12): sx ∈ x[0..1], sy ∈ y[0..1]
const faixa = (z) => { const { ps, pts } = pontosTela(), all = ps.concat(pts); if (!all.length) return { x: [0, 0], y: [0, 0] };
  const t = y => 960 + (y - 960) / z, tx = x => 540 + (x - 540) / z, top = TIT_Y + 8, bot = baseY() - 4;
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
  const r2 = Math.round(12 / PASSO); s = media(media(s, r2), r2);
  // O QUE A MÉDIA TIROU DA FAIXA VOLTA EM PLATÔ (21/12, EP60 T4: o peixe entra na mão rente ao chão por ~10 quadros; a média de ±12 deixava
  // 23 px dele sob a modal): a sobra > 4 px de cada lado vira uma lombada lisa (máximo em ±r2, média em ±r2: no pico, nunca menos que a sobra),
  // somada à curva. Sobra de até 4 px fica como antes
  const lado = f => { const d = s.map((v, i) => { const x = f(v, i); return x > 4 ? x : 0; }); if (!d.some(Boolean)) return d.map(() => 0);
    const E = d.map((_, i) => Math.max(...d.slice(Math.max(0, i - r2), i + r2 + 1))); return media(E, r2); };
  const sobe = lado((v, i) => iv[i][0] - v), desce = lado((v, i) => v - iv[i][1]); return s.map((v, i) => v + sobe[i] - desce[i]); };
const curva = (k, len, roda) => { const key = k + ':' + len; if (ENS[key]) return ENS[key]; const alto = !!DECT(k).camera?.excecao, ls = [];
  for (let lf = 0; lf < len - 1; lf += PASSO) ls.push(lf); ls.push(len - 1);
  let Z, X, Y; ENSAIO = true;
  try {
    // o limite de zoom do jogo também é "o que cabe": abaixo dele a vista não fecha (limiteZoom)
    Z = suaveZ(ls.map(lf => { roda(lf); const vh = (cam.top - cam.bottom) / cam.zoom; return Math.max(correcao(alto).z, hMin() * .86 / vh); }));
    const iv = ls.map((lf, i) => { roda(lf); const vh = (cam.top - cam.bottom) / cam.zoom; return faixa(Math.max(Z[i], hMin() * .86 / vh)); });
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
function rodaMedida(k, l, c, medir) { const len = LEN(k), f2 = window.__relogio(k, l), e0 = ENSAIO, m0 = MEDIR, g0 = gotas(); ENSAIO = true; MEDIR = medir;
  try { Q = novoQuadro(k, l, f2, len); esconde(); apagaSolda(); RO.antes?.(f2, k); SHOTS[k](l, f2, len, { ...c, cam: (tx, tz, h, ty = 1.5) => { setCam(tx, tz, h * ESC, ty, { f: f2, still: RO.semBalanco }); limiteZoom(); } }); } finally { ENSAIO = e0; MEDIR = m0; gotas(g0); } }
const LEN = k => { const C = window.__CUTS, E = Math.round(window.__DUR * 30); return (k + 1 < C.length ? C[k + 1] : E) - C[k]; };
let SHOTS = null, RO = {};
// mede os pés da tomada k quadro a quadro (raiz parada) e monta o deslocamento do pé de apoio; a anterior primeiro se a entrada é mistura
// CONTINUIDADE NO MESMO LUGAR (revisores 21/12: no corte T6|T7 e T7|T8 do EP60 ele pulava ~0,4 m e girava 60°; o portão SALTO NO CORTE não pegou):
// a tomada que começa a ≤ 1,5 m de onde a anterior acabou (mesmo lugar, por corte ou mistura) começa da POSIÇÃO e do GIRO do fim dela: o
// deslocamento do pé travado parte dali (sem âncora nova no contato: o IK fecha o resto, ≤ 35 cm) e o corpo gira do rumo final da anterior para
// o da tomada (seq o.ryDe automático, ~10 quadros a cada 45°). Lugar novo (> 1,5 m) começa limpo, como antes.
// O pé travado mede o pé no REFERENCIAL DO CORPO: girar no lugar (gesto, virar para a câmera) não vira passo (antes o giro de 75° da T6 virava 29 cm).
const FIM = {}, HERDA = {}, MESMO_LUGAR = 1.5;
function fimDe(k, c) { if (k < 0) return null; const len = LEN(k), key = k + ':' + len; if (FIM[key] !== undefined) return FIM[key]; FIM[key] = null;
  pes(k, c); rodaMedida(k, len - 1, c, false); S.g.updateMatrixWorld(true);
  return FIM[key] = { x: S.g.position.x, z: S.g.position.z, ry: Q._ryFim ?? S.g.rotation.y }; }
const herdaDe = (k, p0, c) => { const A = k > 0 ? fimDe(k - 1, c) : null; return A && p0 && Math.hypot(A.x - p0.x, A.z - p0.z) <= MESMO_LUGAR ? A : null; };
// deslocamento da raiz do clipe (Bip01) neste quadro, no mundo, pesado pela mistura; andar e correr ficam no lugar (o trajeto é do episódio)
const raizClip = (clip, q, loop) => { const c = PZ.MODELS.clips[clip], t = c && c.b.Bip01 && c.b.Bip01.t; if (!t || t.length < 6 || ehAndar(clip) || (PZ.AJUSTE_CLIP[clip] || {}).raiz) return [0, 0]; const n = t.length / 3, a = (PZ.AJUSTE_CLIP[clip] || {}).vel || 1;
  let x = q * a; x = loop ? ((x % (n - 1)) + n - 1) % (n - 1) : clamp(x, 0, n - 1); const i = Math.floor(x), j = Math.min(n - 1, i + 1), u = x - i; return [0, 1].map(e => lerp(t[i * 3 + e], t[j * 3 + e], u) - t[e]); };
const raizDe = (clip, q, loop, mix) => { const a = raizClip(clip, q, loop), b = mix ? raizClip(mix[0], mix[1], mix[2]) : a, w = mix ? mix[3] : 0, o = S.pz.bones.Bip01.parent; o.updateWorldMatrix(true, false); const m = o.matrixWorld.elements, x = lerp(a[0], b[0], w), y = lerp(a[1], b[1], w);
  return [m[0] * x + m[4] * y, m[2] * x + m[6] * y]; };
// passo do clipe de andar: V = chão percorrido por quadro do clipe (o pé de apoio para trás); pisa = quadros em que o pé de apoio troca
const PASSO_C = {};
const passoDe = clip => { if (PASSO_C[clip]) return PASSO_C[clip]; const n = PZ.clipLen(clip), an = [S.clip, S.posClip], v = [], vx = [], pisa = []; S.posClip = null; let a = null; const G = S.g, B = S.pz.bones, r0 = G.rotation.y, vis = G.visible; G.rotation.y = 0; G.visible = true;
  for (let q = 0; q < n; q++) { S.clip = [clip, q, false]; G.updateMatrixWorld(true); PZ.sync(S); const L = wpos(B, dedoPe(B, 'L')), R = wpos(B, dedoPe(B, 'R')), k = L.y <= R.y ? 'L' : 'R', c = { L, R, k };
    if (a) { if (a.k === k) { v.push(a[k].z - c[k].z); vx.push(a[k].x - c[k].x); } else pisa.push(q); } a = c; }
  G.rotation.y = r0; G.visible = vis; [S.clip, S.posClip] = an; [v, vx].forEach(l => l.sort((x, y) => x - y)); const mz = v[v.length >> 1] || 0, mx = vx[vx.length >> 1] || 0;
  // recuo (bwd) e passo de lado (strafe, EP61): o chão percorrido vale pelo tamanho, em qualquer direção
  return PASSO_C[clip] = { V: /bwd|strafe/.test(clip) ? Math.hypot(mx, mz) : mz, pisa, n: n - 1 }; };
// trajeto da tomada (p de cada quadro) reamostrado com arranque e freada; s = chão percorrido até o quadro; pisa = quadros da tomada em que um pé pisa
const caminho = PP => { if (!PP.length || PP.some(x => !x)) return null; const n = PP.length, ep = PP.map(x => [x.p.x, x.p.z]), dd = ep.map((e, i) => i ? Math.hypot(e[0] - ep[i - 1][0], e[1] - ep[i - 1][1]) : 0);
  const tot = dd.reduce((a, b) => a + b, 0), clips = [...new Set(PP.map(x => x.clip).filter(ehAndar))]; if (tot < .2 || !clips.length || dd.some(x => x > .5)) return null;
  const V = {}; clips.forEach(x => { const v = passoDe(x).V; if (v > .005) V[x] = v; });
  const p = ep.map(e => e.slice()), s = Array(n).fill(0); let ac = 0;
  for (let i = 1; i < n;) { if (dd[i] < 1e-5) { s[i] = ac; i++; continue; } let j = i; while (j + 1 < n && dd[j + 1] >= 1e-5) j++;
    const N = j - i + 1, nA = i > 1 ? Math.min(8, N / 3) : 0, nD = j < n - 1 ? Math.min(10, N / 3) : 0, cum = [0]; for (let x = i; x <= j; x++) cum.push(cum[cum.length - 1] + dd[x]); const D = cum[N], v = D / (N - nA / 2 - nD / 2);
    const pos = u => { let d = 0; for (let x = 0; x < u; x++) { const m = x + .5; d += v * (nA && m < nA ? sm(m / nA) : 1) * (nD && m > N - nD ? sm((N - m) / nD) : 1); } return d; }, esc = D / pos(N);
    for (let u = 1; u <= N; u++) { const d = pos(u) * esc; let y = 0; while (y < N - 1 && cum[y + 1] < d) y++; const w = clamp((d - cum[y]) / Math.max(1e-6, cum[y + 1] - cum[y])), A = ep[i - 1 + y], Z = ep[i + y]; p[i - 1 + u] = [lerp(A[0], Z[0], w), lerp(A[1], Z[1], w)]; s[i - 1 + u] = ac + d; }
    ac += D; i = j + 1; }
  const pisa = []; for (let l = 1; l < n; l++) { const cl = PP[l].clip, P = V[cl] && passoDe(cl); if (!P) continue; const a = s[l - 1] / P.V, b = s[l] / P.V; for (let m = Math.floor(a / P.n); m <= Math.floor(b / P.n); m++) P.pisa.forEach(q => { const x = q + m * P.n; if (x > a && x <= b) pisa.push(l); }); }
  return { ep, p, s, V, pisa }; };
function pes(k, c) { const len = LEN(k), key = k + ':' + len; if (PES[key]) return PES[key];
  // base da tomada no quadro 0 (o p que o episódio passa ao seq)
  if (k > 0) fimDe(k - 1, c);
  // seq { novo }: a tomada declara que ele se deslocou (entra_de: "anda 0,1 m para dentro"): começa no p dela, sem herdar o fim da anterior
  // (21/12, EP60 T1: herdava o fim da T0, 0,4 m mais perto da borda do píer, e o pé caía na água)
  rodaMedida(k, 0, c, true); const p0 = Q._pes && Q._pes.p, A = Q._novo ? null : herdaDe(k, p0, c); HERDA[k] = A;
  let ini = [0, 0], herda = false;
  if (A) { ini = [A.x - p0.x, A.z - p0.z]; herda = true; }
  else if (k > 0 && !/corte/i.test(String(DECT(k).entra_de || ''))) { const B = pes(k - 1, c); if (B.anc === undefined) { const l = B.length - 1; rodaMedida(k - 1, l, c, false); }
    const e = B[B.length - 1] || ini, z = B.anc || [0, 0]; ini = [e[0] - z[0], e[1] - z[1]]; }
  // 22/12: o corpo anda o que a RAIZ do clipe do jogo anda (Bip01, medido: com ela os pés do s_fishpickup deslizam 4 cm no clipe todo; sem ela, 59).
  // Antes prendia o pé mais baixo de cada quadro: ao trocar de pé na mistura o corpo inteiro pulava 12 cm num quadro
  const R = [], PP = []; let gl = null, R0 = null;
  for (let l = 0; l < len; l++) { rodaMedida(k, l, c, true); const P = Q._pes; if (!P) { R.push(ini.slice()); PP.push(null); continue; }
    R0 ??= P.R; const o = [P.R[0] - R0[0], P.R[1] - R0[1]]; R.push([ini[0] + o[0], ini[1] + o[1]]); PP.push(P);
    if (P.gesto && (!gl || P.gesto.w > gl.w)) gl = P.gesto; }
  R.gestoLado = gl ? gl.s : 0; R.anda = caminho(PP);
  R.herda = herda; return PES[key] = R; }
export function rodar(shots, o = {}) { SHOTS = shots; RO = o; pisoSemCostura();
  prepara(GESTO_PADRAO, ...REACAO.map(r => r[1]), ...(FLUIDO() ? [...gestosDe({}), ...gestosDe({ arma: (window.EP.corpo || {}).arma || '2handed' }), ...gestosDe(window.EP.corpo || {})] : []));   // gestos de fala do kit (sempre carregados)
  // abertura (f < __INTRO) não passa pelas tomadas: zera o que o kit acende ou pendura (lampião, clarão, itens de mão, IK), sem herdar o quadro anterior
  const A = window.EP && window.EP.abertura; if (typeof A === 'function') { const w = (...x) => { if (LUZ) LUZ.PL.intensity = 0; LAMP.forEach(L => { if (L.pl) L.pl.intensity = 0; }); apagaHalos(); luzNoCorpo(SEM_COR, 0); esconde(); vesteRoupa(''); window.__tomada = null; return A(...x); };
    Object.assign(w, A); window.EP.abertura = w; }
  run(shots.map((fn, k) => (lf, f, len, c) => {
    // a mesma câmera no ensaio e no quadro (sem punch: o jogo não tem zoom de entrada; sem tremor: o kit não usa shake)
    // quemFicha: os objetos da ficha (decupagem `objetos`) perto dele entram no enquadramento sozinhos (portões ITEM CITADO SEM IMAGEM e ALVO CORTADO)
    const g0 = gotas(), roda = (l2) => { gotas(g0); const f2 = f - lf + l2; Q = novoQuadro(k, l2, f2, len); window.__tomada = null; esconde(); apagaSolda(); o.antes?.(f2, k); aplicaFica();
      // escala do jogo: a vista encolhe ESC (aproxima 1/ESC): o personagem do jogo fica do tamanho de antes na tela e o mundo de desenho 29% maior
      const c2 = { ...c, cam: (tx, tz, h, ty = 1.5) => { setCam(tx, tz, h * ESC, ty, { f: f2, still: RO.semBalanco }); limiteZoom(); } }; fn(l2, f2, len, c2); if (POTE_EM_PE) potesEmPe(); if (FLUIDO()) largados(k); mundoVivo(f2); quemFicha(k); };
    if (FLUIDO()) lidas(k, c);
    if (!PES[k + ':' + len]) pes(k, c);
    if (ACAB[k + ':' + len] === undefined) acab(k, c);
    checaAcende(k, c);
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
    luzDoQuadro(); acabamento(); checaParado(Q, k); checaPisa(Q, k); plantas(); o.depois?.(f, k); publica(k, f);   // depois: o que projeta na tela com a câmera final (seta sobre objeto)
  }));
}
const esconde = () => { PONTA_ALVO = null; DUP.forEach(o => { o.visible = true; }); DUP = []; ESCONDE.forEach(f => f()); for (const k in MAO) MAO[k].g.visible = false; for (const k in CHAO) CHAO[k].visible = false; BICHOS.forEach(b => { if (!BV.has(b.g)) b.g.visible = false; }); BV = new Set(); IKV = null; S.posClip = null; S.camadas = null; };
const publica = (k, f) => { const T = Q, d = DECT(k), RO_ = rostoDoQuadro(T, f);
  window.__tomada = { T: k, lf: T.lf, len: T.len, acao: T.acao, clipes: T.clipes, alvo: T.alvo, contato: T.contato, mao_osso: T.mao_osso, maos: T.maos,
    chao_itens: T.chao_itens, quem: [S.g.uuid, ...T.quem], bicho_acao: T.bicho_acao, costas: !!d.costas, gesto: T.gesto, hora: T.hora, sol: T.sol,
    camera_excecao: d.camera?.excecao || null, enquadra: T.enquadra, rosto: RO_,
    escala: escalaDoQuadro(), luz: T._luz ? { noite: T._luz.noite, n: +T._luz.n.toFixed(3), luz: +T._luz.luz.toFixed(3), por: T._luz.por, nascer: T._luz.nascer, fonte_d: T._fonteD } : null }; };

// ---------- escala do jogo no mundo 3D do lugar (V10) ----------
// mundoDoJogo(raiz, objetos, catalogo): objeto de malha do mapa (catálogo cena.como 'malha') no tamanho LINEAR do jogo (maior lado do
// tamanho_jogo.json × TAM_K; a curva da Sandbox fica na Sandbox) e bicho na escala 1,5 do jogo (sem o fator do catálogo). A base fica onde estava.
// Desenho (sprite: piso, parede, cerca, móvel, árvore) não muda: ele É o mundo do jogo. Devolve a lista do que ficou sem tamanho do jogo.
// o.real (EP63, Bruno 24/12: "refine o tamanho dos objetos"): item miúdo que o jogo desenha exagerado para se ler de longe (parafuso, cola, caneca,
// revista aberta) fica na proporção de verdade para o corpo dele (1,78 m = 1,47 no mundo). O que ele segura não entra: a malha da mão é a do jogo
export const TAM_REAL = { magazineground: .414, nutsandbolts: .17, mug: .125, visegrips: .24, screwdriver: .25, metalworkingpliers: .28, measuringtape: .14, wrench: .3, pipewrench: .42, handdrill: .36, boltcutters: .62,
  hammerforged: .35, sheetmetalsnips_open: .27, smallmetalworkingsaw: .33, metalworkingfile: .35, metalworkingchisel: .24, calipers: .25, hacksawground: .42, crudebenchvise: .36, handaxe: .4, ironband: .34, benchanvil: .36,
  woodglue: .24, epoxy: .22, ducttape: .13, painttinempty_ground: .26, nailsbox: .25, screwsbox: .2, clayjar: .34, ceramiccrucible: .3, ceramiccruciblesmall: .21, ceramicingotcast: .27, ironingotmold: .3, weldingrods: .35, wirestack: .42, barbedwirestack: .42,
  steelingot: .25, copperingot: .25, brassingot: .25, ironingot: .25, ironbarstockhalf: .33, blowtorchground: .3, blacksmithanvil: .88 };
export function mundoDoJogo(raiz, objetos, catalogo, o = {}) { const IT = Object.fromEntries((objetos || []).map(o => [o.uid, o.item])), sem = [], r = new THREE.Euler();
  // desenho deitado no chão (bueiro, faixa, folha, rachadura, sangue) na mesma altura do piso piscava (EP61): vem à frente do piso e atrás da mancha de sombra (-8)
  raiz.traverse(m => { if (!m.isMesh || m.isInstancedMesh || !m.material || Array.isArray(m.material) || m.material.polygonOffset) return; _b.setFromObject(m); if (_b.max.y - _b.min.y > .02 || _b.max.y > .06 || _b.isEmpty()) return;
    m.material.polygonOffset = true; m.material.polygonOffsetFactor = -4; m.material.polygonOffsetUnits = -4; m.material.needsUpdate = true; });
  // nome do objeto do mapa no nó (o desenho do Sandbox vem só com o uid: CHÃO LISO contava a rachadura e a folha como chão vazio, EP61)
  raiz.children.forEach(g => { if (IT[g.userData.uid]) g.userData.itemMapa = IT[g.userData.uid]; });
  raiz.children.forEach(g => { const u = g.userData.uid, c = u && catalogo[IT[u]] && catalogo[IT[u]].cena; if (!c) return;
    if (c.como === 'animal') { g.scale.multiplyScalar(PZ.ESCALA_JOGO / (1.94 * (c.escala || 1))); return; }   // cena.js monta em 1,94 × escala
    if (c.como !== 'malha') return; const mal = (c.malha || '').toLowerCase(), real = o.real && TAM_REAL[mal] ? TAM_REAL[mal] * K_REAL : 0, t = real ? real / TAM_K : tamanho(mal); if (real) g.userData.tamReal = real; if (!t) { sem.push(c.malha); return; }
    r.copy(g.rotation); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true); _b.setFromObject(g); const y0 = _b.min.y, sz = _b.getSize(_v), m = Math.max(sz.x, sz.y, sz.z);
    g.rotation.copy(r); if (m > .001) g.scale.multiplyScalar(t * TAM_K / m); g.updateMatrixWorld(true); _b.setFromObject(g); g.position.y += y0 - _b.min.y; g.updateMatrixWorld(true); });
  if (sem.length) console.warn('KIT: info sem tamanho do jogo (fica a escala do catálogo × 1):', [...new Set(sem)].join(', '));
  return sem; }
// medida da escala para o portão ESCALA FORA DO JOGO, a cada quadro: altura da malha do corpo do jogo (MaleBody, pose de ligação) × a escala
// que os ossos recebem no mundo (modelo × corpo) ÷ andar (WALL_H). Jogo: 0,98 × 1,5 = 1,47 ÷ 2,449 = 0,60
const ALT0 = (() => { const b = S.pz && S.pz.meshes && S.pz.meshes.body; if (!b) return 0; b.geometry.computeBoundingBox(); const bb = b.geometry.boundingBox; return bb.max.y - bb.min.y; })();
const escalaDoQuadro = () => { if (!ALT0 || !S.g.visible) return null; S.pz.model.updateWorldMatrix(true, false); const k = S.pz.model.getWorldScale(_v).y, alt = ALT0 * k;
  return { altura: +alt.toFixed(3), andar: +WALL_H.toFixed(3), razao: +(alt / WALL_H).toFixed(3), escala_modelo: +k.toFixed(3), fator: +ESC.toFixed(4) }; };
