// EP 48 — Sementes: o pacote rende cinco quadrados — cenas 3D (rascunho v1, 15/12/2026). Roteiro v3: roteiros/ep48-semente-ponto.md.
// Lugar: horta() do EP28/EP34 (cenarios.js), sem cenário novo; o nicho "horta e plantio" ainda não tem cenário adaptado (Pendências do roteiro).
// Um plano só, de dia, luz fixa. Canteiro de repolho (sprites do jogo, vegetation_farming_01): 4 quadrados prontos (_22),
// o 5º (ponta direita) florescendo (_21, o estágio que dá semente) desde o take 1; o 6º quadrado do canteiro fica só com a terra arada (_1).
import { THREE, PZ, pose, S, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { horta, camOn, clima, clarao, tileLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais } from './animacoes.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const H = horta(260, -260), HC = H.C, A = H.at;
const LUZ = new THREE.Color(1.54, 1.54, 1.51);   // mesma luz de dia da horta no EP34

// ---------- canteiro: 5 quadrados em uso, da esquerda para a direita na tela (a câmera olha de +i +j) ----------
const QUAD = [[-3, 0], [-3, 1], [-2, 0], [-2, 1], [-1, 1]];   // o último (i −1, j 1) é o que passa do ponto
const ARADO = [-1, 0];
const PRONTO = QUAD.slice(0, 4).map(([i, j]) => HC.placa('vegetation_farming_01_22', i, j, { fz: .66 }));
const FLOR = HC.placa('vegetation_farming_01_21', QUAD[4][0], QUAD[4][1], { fz: .66 });
const SOLO = HC.placa('vegetation_farming_01_1', ARADO[0], ARADO[1], { fz: .61 });
// alvo da seta: caixa invisível do tamanho da planta sobre o 5º quadrado (a caixa da placa de sprite é a do desenho inteiro e jogava a seta para longe)
// a placa fica puxada para a frente (fz): a caixa vai para o ponto do mundo onde a placa está, rente ao chão (o centro da placa fica no meio do desenho alto)
const ALVO_SETA = (() => { const p = FLOR.getWorldPosition(new THREE.Vector3()), m = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3), new THREE.MeshBasicMaterial({ visible: false }));
  m.position.set(p.x, .5, p.z); scene.add(m); return m; })();
const canteiro = () => { H.mato(false); H.P.repolho.forEach(q => ['ok', 'unhealthy', 'dying', 'dead', 'solo'].forEach(k => { q[k].visible = false; }));
  PRONTO.forEach(m => { m.visible = true; }); FLOR.visible = true; SOLO.visible = true; };

// ---------- personagem: no corredor central (i 0), ao lado do canteiro, a 2 do centro dele (na frente, a cerca cobria os pés), de frente para a câmera ----------
const POS = A(0, .55), CAMV = Math.PI / 4;
const ele = (f, ry, base = 's_idle', mix) => { pose(S, { x: POS.x, z: POS.z, ry, clip: [base, f * .8, true, undefined, mix] }); PZ.apoiar(S, 0);
  if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; };
const para = ([i, j]) => { const q = A(i, j); return face(POS.x, POS.z, q.x, q.z); };
const difAng = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const giro = (a, b, k) => a + difAng(a, b) * sm(k);

// ---------- câmera: um plano só, aproxima de leve na virada (take 4) ----------
const ALVO = (() => { const a = A(-2, .5); return { x: a.x * .58 + POS.x * .42, z: a.z * .58 + POS.z * .42 }; })();
let HC0 = 5.6;
const cam = (c, h) => { HC0 = h; camOn(c, ALVO.x, ALVO.z, h, .47); };

// ---------- tempo das palavras (fração da frase) ----------
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };

const seta0 = setaObjeto(), seta = (o, lf) => seta0(o, lf);
const fora = () => { clima('', 0); clarao(0); light('day'); HC.show(); tileLuz(LUZ); canteiro(); seta(null, 0); };

const TOMADAS = [
  // 1 gancho: de frente, canteiro atrás
  (lf, f, len, c) => { ele(f, CAMV); cam(c, 5.6); },
  // 2 "cada quadrado gasta uma": vira e olha os quadrados um a um (sem clipe de apontar no jogo: o olhar marca cada quadrado)
  (lf, f, len, c) => { const t0 = len * fr(1, 'Cada quadrado'), t1 = len * .95, k = clamp((lf - t0) / Math.max(1, t1 - t0));
    const n = Math.min(4, Math.floor(k * 5)), u = clamp(k * 5 - n), de = n ? para(QUAD[n - 1]) : CAMV;
    ele(f, lf < t0 ? CAMV : giro(de, para(QUAD[n]), u * 2.2)); cam(c, 5.6); },
  // 3 repolho não se planta com a comida: de volta para a câmera
  (lf, f, len, c) => { ele(f, giro(para(QUAD[4]), CAMV, lf / 14)); cam(c, 5.6); },
  // 4 virada: câmera aproxima levemente
  (lf, f, len, c) => { ele(f, CAMV); cam(c, lerp(5.6, 5.1, sm(lf / len))); },
  // 5 não estraga
  (lf, f, len, c) => { ele(f, CAMV); cam(c, 5.1); },
  // 6 passar do ponto: vira para o 5º quadrado; seta no mundo sobre ele (placa no mundo, sem modal)
  (lf, f, len, c) => { ele(f, giro(CAMV, para(QUAD[4]), lf / 14)); cam(c, lerp(5.1, 5.6, sm(lf / 20))); if (lf >= 6) seta(ALVO_SETA, lf - 6); },
  // 7 chamada: de frente, joinha do jogo; a seta já saiu
  (lf, f, len, c) => { const t = lf - 8, n = PZ.clipLen('s_thumbsup') / .8;
    ele(f, giro(para(QUAD[4]), CAMV, lf / 12), 's_idle', t > 0 ? ['s_thumbsup', Math.min(t * .8, PZ.clipLen('s_thumbsup') - 1), false, sm(clamp(Math.min(t / 6, (n - t) / 10))), 0] : undefined); cam(c, 5.6); },
];
window.__OBJ48 = { FLOR, PRONTO, SOLO, POS };
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(); fn(lf, f, len, c); pesAcimaModais(); }));
