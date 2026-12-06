// EP 38 — Abate e carne (B42.22) — RASCUNHO v1 (06/12). Lugar fixo: fazenda() (padrão de produção), sem trocar. Roteiro: roteiros/ep38-abate.md.
// Animais = modelos e animações ORIGINAIS do jogo (PZ.animalPZ / PZ.animalClip): vaca, ovelha e galinha. Não há modelo de porco, cervo, peru nem coelho: a fala diz, a tela mostra o chip (cfg).
// DO JOGO (extraídos de media/, 06/12): gancho = sprite crafted_04_120 (entity_butcher_hook.txt); vaca pendurada = clipe Cow_OnHook; vaca abatida no chão = Cow_Dead; esqueleto = malha Cow_Skeleton (textura CowBull_Skeleton_Butchered).
// NOVO (a revisar, em animacoes.js): só a poça de sangue.
// Sem clipe de esquartejar extraído: personagem ajoelhado parado (s_lootlow) e o corte vem do cfg. Regra 4.7: todo quadro de personagem termina com PZ.apoiar.
import { THREE, PZ, pose, S, light, prop, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, camOn, tileLuz, clima } from './cenarios.js';
import { aberturaZumbi, pocaSangue } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

// ---------- animais (modelos do jogo) ----------
const SCALE = { A_cow: .74, A_cowskel: .74, A_sheep: .82, A_hen: 1 }, SP = { A_cow: 'cow', A_cowskel: 'cow', A_sheep: 'sheep', A_hen: 'hen' };
const FP = .75;   // vaca no gancho/abatida e esqueleto: um pouco menores, para caber no gancho (o poste do jogo é baixo para a vaca esticada)
const mk = (key, p, ry, f = 1) => { const s = 1.94 * SCALE[key] * f, g = PZ.animalPZ(key, s); g.position.set(p.x, 0, p.z); g.rotation.y = ry; prop(g); return { g, sp: SP[key], p, ry }; };
// o ponto mais baixo do modelo (com o esqueleto animado) fica exatamente no chão: nada atravessa o piso
const pisar = (a, folga = 0) => { a.g.updateMatrixWorld(true); a.g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); const b = new THREE.Box3().setFromObject(a.g, true); a.g.position.y += folga - b.min.y; a.alt = b.max.y - b.min.y; };
const idle = (a, fr) => PZ.animalClip(a.g, a.sp + '_idle', fr, true);
const pose2 = (a, nome) => PZ.animalClip(a.g, nome, 1, false);   // clipes de 2 quadros do jogo (Cow_OnHook / Cow_Dead): o último é a pose final
const VACA_GANCHO = mk('A_cow', { x: 0, z: 0 }, 0, FP); pose2(VACA_GANCHO, 'cow_onhook'); pisar(VACA_GANCHO, .02);   // medida: altura da vaca pendurada

// ---------- lugar ----------
const FZ = fazenda(-10, 75, { producao: true }), C = FZ.C, W = (i, j) => C.at(i, j);
const HI = [-.5, 3.2], BASE = W(HI[0], HI[1]), HOOK = C.placa('crafted_04_120', HI[0], HI[1]);   // gancho do jogo (placa recebe ladrilhos do cenário: o grupo C tem o deslocamento x0, z0)
// o desenho tem 128×256 px; o gancho de ferro fica a 35 px da esquerda e 100 px do topo; a âncora do chão é o centro horizontal, 32 px acima da base
const K = HOOK.geometry.parameters.width / 128, RT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), UPV = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
const ESC = Math.max(1, (VACA_GANCHO.alt + .1) / (124 * K * UPV.y));   // o poste cresce o suficiente para a vaca pendurada ficar com a cabeça no chão e os cascos no gancho
{ const P0 = HOOK.position.clone().addScaledVector(UPV, -96 * K); HOOK.scale.setScalar(ESC); HOOK.position.copy(P0).addScaledVector(UPV, 96 * K * ESC); HOOK.updateMatrix(); HOOK.updateMatrixWorld(true); }   // o cenário é estático: matriz à mão
const HP = HOOK.position.clone().addScaledVector(UPV, 28 * K * ESC).addScaledVector(RT, -29 * K * ESC);   // ponto do gancho de ferro (local ao cenário)
const HK = { x: HP.x + BASE.x - HI[0], z: HP.z + BASE.z - HI[1], y: HP.y };
C.G.children.forEach(m => { if (/^f_bushes/.test(m.userData.tile || '') && Math.hypot(m.position.x - HOOK.position.x, m.position.z - HOOK.position.z) < 3.2) m.visible = false; });   // o arbusto do terreiro (i -1.5, j 3.8) ficava no meio das cenas
const POCA = pocaSangue(BASE.x, BASE.z + .2, 1);
const VACA_CHAO = mk('A_cow', W(-3.4, 3.4), .3, FP), VACA_PE = mk('A_cow', W(-3.4, 3.4), .3), ESQUELETO = mk('A_cowskel', { x: HK.x - .7, z: HK.z + .1 }, 2.2, FP), OVELHA = mk('A_sheep', W(-3.2, 5.2), .6), GALINHA = mk('A_hen', W(1.2, 5.2), -.8);
VACA_GANCHO.p = { x: HK.x, z: HK.z };
const CHAO = a => { a.g.rotation.set(0, a.ry, 0); a.g.position.set(a.p.x, 0, a.p.z); pose2(a, 'cow_dead'); pisar(a, .02); };      // abatida no chão (Cow_Dead do jogo)
const PE = a => { a.g.rotation.set(0, a.ry, 0); a.g.position.set(a.p.x, 0, a.p.z); };                              // em pé
const PEND = a => { a.g.rotation.set(0, a.ry, 0); a.g.position.set(HK.x, 0, HK.z); pose2(a, 'cow_onhook'); pisar(a, .02); };    // pendurada no gancho (Cow_OnHook do jogo): cabeça no chão, cascos no gancho
const ANIM = [VACA_CHAO, VACA_GANCHO, VACA_PE, ESQUELETO, OVELHA, GALINHA];
const CAR = PZ.vehicle('normal', '#6b7a8f'); scene.add(CAR);

// ---------- personagem ----------
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = !!o.martelo; PZ.apoiar(S, 0); };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .64;   // personagem mais alto (regra 4.3: pés acima de 1580 px)
const EU = W(-2.0, 3.9);   // ao lado do gancho, de frente para ele
const RYG = face(EU.x, EU.z, HK.x, HK.z);

// ---------- luz e estado ----------
const reset = () => { ANIM.forEach(a => { a.g.visible = false; PE(a); }); HOOK.visible = POCA.visible = CAR.visible = false; clima('sol', 1); light('day'); tileLuz(new THREE.Color(1.7, 1.7, 1.7)); C.show(); };
const so = (...l) => l.forEach(a => { a.g.visible = true; });

const TOMADAS = [
  // 0 — gancho: ajoelhado ao lado do animal abatido no chão
  (lf, f, len, c) => { reset(); so(VACA_CHAO); CHAO(VACA_CHAO); clip('s_lootlow', lf, { x: EU.x - .6, z: EU.z - .3, ry: face(EU.x - .6, EU.z - .3, VACA_CHAO.p.x, VACA_CHAO.p.z) });
    camOn(c, VACA_CHAO.p.x - .3, VACA_CHAO.p.z - .2, lerp(8.4, 7.2, easeOut(p01(lf, len))), SY - .05); },
  // 1 — split: o mesmo animal no chão e no gancho
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_CHAO, VACA_GANCHO); CHAO(VACA_CHAO); PEND(VACA_GANCHO);
    clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, (VACA_CHAO.p.x + HK.x) / 2, HK.z - .2, lerp(11, 10, easeOut(p01(lf, len))), SY); },
  // 2 — a faca: parado diante do gancho
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_CHAO); CHAO(VACA_CHAO); VACA_CHAO.g.position.x += 1.4; clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG });
    camOn(c, EU.x + .6, EU.z - .2, lerp(7.4, 6.6, easeOut(p01(lf, len))), SY); },
  // 3 — fazer o gancho: martelando ao lado da estrutura
  (lf, f, len, c) => { reset(); HOOK.visible = true; clip('s_hammer', lf, { x: HK.x - 1.0, z: HK.z + .8, ry: face(HK.x - 1.0, HK.z + .8, HK.x, HK.z), martelo: true });
    camOn(c, HK.x - .4, HK.z + .3, lerp(7.8, 6.8, easeOut(p01(lf, len))), SY); },
  // 4 — quem vai ao gancho: vaca e ovelha de um lado, galinha do outro (modelos do jogo, parados)
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_PE, OVELHA, GALINHA); PE(VACA_PE); VACA_PE.g.position.set(HK.x - 1.9, 0, HK.z + 1.2); OVELHA.g.position.set(HK.x - .7, 0, HK.z + 1.7);
    GALINHA.g.position.set(HK.x + 1.9, 0, HK.z + 1.5); idle(VACA_PE, lf); idle(OVELHA, lf + 20); idle(GALINHA, lf + 9);
    clip('s_idle', lf, { x: HK.x + .5, z: HK.z + 2.1, ry: Math.PI }); camOn(c, lerp(HK.x - 1.6, HK.x + 1.4, easeOut(p01(lf, len))), HK.z + 1.4, lerp(10.5, 8.5, easeOut(p01(lf, len))), SY); },
  // 5 — o nível de Abate: animal no gancho, personagem de frente para ele
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG });
    camOn(c, HK.x - .8, HK.z + .6, lerp(7.6, 6.8, easeOut(p01(lf, len))), SY); },
  // 6 — a cada 2 níveis: mesmo plano, mais aberto
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG });
    camOn(c, HK.x - .8, HK.z + .6, lerp(6.8, 6.2, easeOut(p01(lf, len))), SY); },
  // 7 — tempo e atropelado: o animal espera; na 2ª metade um carro passa pela trilha
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); const k = p01(lf, len);
    if (k > .55) { CAR.visible = true; const u = clamp((k - .55) / .4); CAR.position.set(lerp(HK.x - 9, HK.x + 9, u), 0, HK.z + 4.2); CAR.rotation.y = 0; }
    clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, HK.x - .4, HK.z + 1.5, lerp(10.5, 10, easeOut(k)), SY); },
  // 8 — sangue: poça no chão cresce (sem balde, escorre)
  (lf, f, len, c) => { reset(); HOOK.visible = POCA.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); const k = p01(lf, len); POCA.scale.set(Math.max(.01, easeOut(clamp(k * 1.6))), 1, Math.max(.01, easeOut(clamp(k * 1.6))) * .8);
    clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, HK.x - .8, HK.z + .6, lerp(7.2, 6.4, easeOut(k)), SY); },
  // 9 — sobra o esqueleto
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(ESQUELETO); CHAO(ESQUELETO); clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, HK.x - .2, HK.z + .5, lerp(7.2, 6.4, easeOut(p01(lf, len))), SY); },
  // 10 — CTA: ao lado do gancho, de frente para a câmera (joinha)
  (lf, f, len, c) => { reset(); HOOK.visible = true; clip('s_thumbsup', lf, { x: EU.x, z: EU.z, ry: .8, loop: false }); camOn(c, EU.x + .3, EU.z - .2, lerp(8, 7, easeOut(p01(lf, len))), SY); },
];
// abertura: o take padrão do canal, fluido (animacoes.js)
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
