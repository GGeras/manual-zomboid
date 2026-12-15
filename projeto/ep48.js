// EP 48 — Sementes: o pacote rende cinco quadrados — cenas 3D (rascunho v2, 15/12/2026: 12 frases). Roteiro v4: roteiros/ep48-semente-ponto.md.
// Lugar: horta() do EP28/EP34 (cenarios.js), sem cenário novo; o nicho "horta e plantio" ainda não tem cenário adaptado (Pendências do roteiro).
// Um plano só, de dia, luz fixa. Canteiro de repolho (sprites do jogo, vegetation_farming_01): 4 quadrados prontos (_22),
// o 5º (ponta direita) florescendo (_21, o estágio que dá semente) desde o take 1; o 6º quadrado do canteiro fica só com a terra arada (_1).
import { THREE, PZ, pose, S, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { horta, camOn, clima, clarao, tileLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais, luzSandbox } from './animacoes.js';
import { luzMapa } from './luzmapa.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const H = horta(260, -260), HC = H.C, A = H.at;
const LUZ = new THREE.Color(1.54, 1.54, 1.51);   // mesma luz de dia da horta no EP34
// luz (qualidade-de-take §1, 15/12): exterior de dia, sol alto fixo o vídeo inteiro; fonte dominante = o sol (nenhuma fonte acesa na horta de dia).
// Luz dinâmica ligada (luzMapa, ambiente fixo) + sol e sombra real no chão (luzSandbox): a sombra dura do personagem e do canteiro dá o sentido do sol.
const LM = luzMapa(HC, { i0: -14, j0: -12, i1: 14, j1: 12, ambiente: 'solAlto' });

// ---------- canteiro: 5 quadrados em uso, da esquerda para a direita na tela (a câmera olha de +i +j) ----------
const QUAD = [[-3, 0], [-3, 1], [-2, 0], [-2, 1], [-1, 1]];   // o último (i −1, j 1) é o que passa do ponto
const ARADO = [-1, 0];
const PRONTO = QUAD.slice(0, 4).map(([i, j]) => HC.placa('vegetation_farming_01_22', i, j, { fz: .66 }));
const FLOR = HC.placa('vegetation_farming_01_21', QUAD[4][0], QUAD[4][1], { fz: .66 });
const SOLO = HC.placa('vegetation_farming_01_1', ARADO[0], ARADO[1], { fz: .61 });
// alvo da seta: caixa invisível do tamanho da planta sobre o 5º quadrado (a caixa da placa de sprite é a do desenho inteiro e jogava a seta para longe)
// a placa fica puxada para a frente (fz): a caixa vai para o ponto do mundo onde a placa está, rente ao chão (o centro da placa fica no meio do desenho alto)
const ALVO_SETA = (() => { const p = FLOR.getWorldPosition(new THREE.Vector3()), m = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3), new THREE.MeshBasicMaterial({ visible: false }));
  m.position.set(p.x, .5, p.z); m.userData.semApoio = true; scene.add(m); return m; })();
const canteiro = () => { H.mato(false); H.P.repolho.forEach(q => ['ok', 'unhealthy', 'dying', 'dead', 'solo'].forEach(k => { q[k].visible = false; }));
  PRONTO.forEach(m => { m.visible = true; }); FLOR.visible = true; SOLO.visible = true; };

// ---------- personagem: no corredor central (i 0), ao lado do canteiro, a 2 do centro dele (na frente, a cerca cobria os pés), de frente para a câmera ----------
const POS = A(0, .55), CAMV = Math.PI / 4;
const ele = (f, ry, base = 's_idle', mix) => { pose(S, { x: POS.x, z: POS.z, ry, clip: [base, f * .8, true, undefined, mix] }); PZ.apoiar(S, 0);
  S.bat.visible = false; S.hammer.visible = false; };
const para = ([i, j]) => { const q = A(i, j); return face(POS.x, POS.z, q.x, q.z); };
const difAng = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const giro = (a, b, k) => a + difAng(a, b) * sm(k);
const nGiro = (a, b) => Math.max(7, Math.round(Math.abs(difAng(a, b)) / (Math.PI / 4) * 7));   // ~7 quadros a cada 45°, lado mais curto (§3a)
const CENTRO = (() => { const a = A(-2, .5); return face(POS.x, POS.z, a.x, a.z); })();   // de frente para o canteiro

// ---------- câmera: um plano só, aproxima de leve na virada (take 4) ----------
const ALVO = (() => { const a = A(-2, .5); return { x: a.x * .58 + POS.x * .42, z: a.z * .58 + POS.z * .42 }; })();
let HC0 = 5.6;
const cam = (c, h) => { HC0 = h; camOn(c, ALVO.x, ALVO.z, h, .47); };

// ---------- tempo das palavras (fração da frase) ----------
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };

const seta0 = setaObjeto(), seta = (o, lf) => seta0(o, lf);
const fora = f => { clima('', 0); clarao(0); light('day'); HC.show(); tileLuz(LUZ); canteiro(); seta(null, 0); luzSandbox(HC.G, { ceu: 1 }); LM.update(f); };

// ação (§3): no catálogo não há clipe de plantar, abrir pacote nem apontar; o resto é
// giro (transição §3a) e o joinha do jogo na chamada (ação de contexto). Ver a folha de takes do roteiro (coluna ação/transição).
const F5 = para(QUAD[4]);
const TOMADAS = [
  // 0 gancho — sem ação: apresenta o canteiro; parado de frente, o canteiro atrás é o assunto
  (lf, f, len, c) => { ele(f, CAMV); cam(c, 5.6); },
  // 1 "lê o pacote" — sem ação: não há clipe de ler pacote no catálogo; parado de frente, a modal carrega
  (lf, f, len, c) => { ele(f, CAMV); cam(c, 5.6); },
  // 2 água e época — sem ação: fala de regra; câmera aproxima de leve (contínuo)
  (lf, f, len, c) => { ele(f, CAMV); cam(c, lerp(5.6, 5.3, sm(lf / len))); },
  // 3 "cada quadrado gasta uma" — giro para o canteiro (lado curto) e fica olhando a fileira
  (lf, f, len, c) => { const ng = nGiro(CAMV, CENTRO), t0 = len * fr(3, 'Cada quadrado') - ng;
    ele(f, giro(CAMV, CENTRO, (lf - t0) / ng)); cam(c, lerp(5.3, 5.6, sm(lf / 20))); },
  // 4 comida × semente — gira do canteiro para a câmera (lado curto)
  (lf, f, len, c) => { ele(f, giro(CENTRO, CAMV, lf / nGiro(CENTRO, CAMV))); cam(c, 5.6); },
  // 5 colheita 2–4 / até 9 — sem ação: a modal conta; parado de frente
  (lf, f, len, c) => { ele(f, CAMV); cam(c, 5.6); },
  // 6 "deixa florescer" — giro para o 5º quadrado (florescendo, ação de contexto: olhar o que fala); seta no mundo
  (lf, f, len, c) => { ele(f, giro(CAMV, F5, lf / nGiro(CAMV, F5))); cam(c, 5.6); if (lf >= 6) seta(ALVO_SETA, lf - 6); },
  // 7 semente por pé — continua olhando o 5º quadrado; a seta fica
  (lf, f, len, c) => { ele(f, F5); cam(c, 5.6); seta(ALVO_SETA, lf + 30); },
  // 8 apodrece — continua no 5º quadrado; a seta fica
  (lf, f, len, c) => { ele(f, F5); cam(c, 5.6); seta(ALVO_SETA, lf + 60); },
  // 9 virada (modal A) — volta de frente (lado curto); câmera aproxima de leve
  (lf, f, len, c) => { ele(f, giro(F5, CAMV, lf / nGiro(F5, CAMV))); cam(c, lerp(5.6, 5.1, sm(lf / len))); },
  // 10 inverno — sem ação: parado de frente
  (lf, f, len, c) => { ele(f, CAMV); cam(c, lerp(5.1, 5.6, sm(lf / 20))); },
  // 11 chamada: joinha do jogo (s_thumbsup) com mistura de 6 quadros
  (lf, f, len, c) => { const t = lf - 4, n = PZ.clipLen('s_thumbsup') / .8;
    ele(f, CAMV, 's_idle', t > 0 ? ['s_thumbsup', Math.min(t * .8, PZ.clipLen('s_thumbsup') - 1), false, sm(clamp(Math.min(t / 6, (n - t) / 10))), 0] : undefined); cam(c, 5.6); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(f); fn(lf, f, len, c); pesAcimaModais(); }));
