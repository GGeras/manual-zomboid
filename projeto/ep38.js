// EP 38 — Abate e carne (B42.22) — RASCUNHO v1 (06/12). Lugar fixo: fazenda() (padrão de produção), sem trocar. Roteiro: roteiros/ep38-abate.md.
// Animais = modelos e animações ORIGINAIS do jogo (PZ.animalPZ / PZ.animalClip): vaca, ovelha e galinha. Não há modelo de porco, cervo, peru nem coelho: a fala diz, a tela mostra o chip (cfg).
// DO JOGO (extraídos de media/, 06/12): gancho = sprite crafted_04_120 (entity_butcher_hook.txt); vaca pendurada = clipe Cow_OnHook; vaca abatida no chão = Cow_Dead; esqueleto = malha Cow_Skeleton (textura CowBull_Skeleton_Butchered).
// Sangue no chão = manchas do jogo (blood_floor_*) em pocaSangue (animacoes.js). Nenhuma peça feita à mão.
// Sem clipe de esquartejar em pipeline/pz/lista.json: no chão, agachado trabalhando (s_makinglow) com a faca do jogo na mão; de pé, s_idle com a faca para a frente (s_idlebat deixa a faca fora da mão em qualquer giro: testado 06/12). Regra 4.7: todo quadro de personagem termina com PZ.apoiar.
import { THREE, PZ, pose, S, light, prop, scene, U, hitFx } from './engine.js';
import { run } from './ep3d.js';
import { cena } from './tiles.js';
import { fazenda, PISO, arvore, camOn, tileLuz, clima } from './cenarios.js';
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
const VACA_GANCHO = mk('A_cow', { x: 0, z: 0 }, 0, FP); pose2(VACA_GANCHO, 'cow_onhook'); pisar(VACA_GANCHO, .06);   // medida: altura da vaca pendurada

// ---------- lugar ----------
const FZ = fazenda(-10, 75, { producao: true }), C = FZ.C, W = (i, j) => C.at(i, j);
const HI = [-.5, 3.2], BASE = W(HI[0], HI[1]), HOOK = C.placa('crafted_04_120', HI[0], HI[1]);   // gancho do jogo (placa recebe ladrilhos do cenário: o grupo C tem o deslocamento x0, z0)
// o desenho tem 128×256 px; o gancho de ferro fica a 35 px da esquerda e 100 px do topo; a âncora do chão é o centro horizontal, 32 px acima da base
const K = HOOK.geometry.parameters.width / 128, RT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), UPV = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
const ESC = Math.max(1, (VACA_GANCHO.alt - .04) / (124 * K * UPV.y));   // o poste cresce o suficiente para a vaca pendurada ficar com a cabeça no chão e os cascos no gancho
{ const P0 = HOOK.position.clone().addScaledVector(UPV, -96 * K); HOOK.scale.setScalar(ESC); HOOK.position.copy(P0).addScaledVector(UPV, 96 * K * ESC); HOOK.updateMatrix(); HOOK.updateMatrixWorld(true); }   // o cenário é estático: matriz à mão
const HP = HOOK.position.clone().addScaledVector(UPV, 28 * K * ESC).addScaledVector(RT, -29 * K * ESC);   // ponto do gancho de ferro (local ao cenário)
const HK = { x: HP.x + BASE.x - HI[0], z: HP.z + BASE.z - HI[1], y: HP.y };
C.G.children.forEach(m => { if (/^f_bushes/.test(m.userData.tile || '') && Math.hypot(m.position.x - HOOK.position.x, m.position.z - HOOK.position.z) < 6.5) m.visible = false; });   // arbustos do terreiro (i -1.5, j 3.8 e vizinhos) ficavam no meio das cenas 0, 4 e 7
// take do atropelamento: estrada de asfalto do jogo (piso floors_exterior_street_01) com calçadas, grama, árvores e arbustos do jogo
const EC = cena(300, 75), E = (i, j) => EC.at(i, j), EST = { C: EC };
EC.chao(PISO.grama, -22, -12, 22, 12, { seed: 7 }); EC.chao(PISO.asfalto, -22, 0, 22, 3, { y: .02 }); EC.chao(PISO.calcada, -22, -1, 22, -1, { y: .025 }); EC.chao(PISO.calcada, -22, 4, 22, 4, { y: .025 });
for (let k = 0; k < 14; k++) { arvore(EC, -20 + k * 3.1, -3 - (k % 3) * .9, 'verao', k); if (k < 4 || k > 7) arvore(EC, -19 + k * 3.3, 6 + (k % 2) * 1.1, 'verao', k + 1); }   // k 4 a 7 (i -5,8 a 4,1) cobriam a vaca caída
for (let k = 0; k < 22; k++) if (k !== 10 && k !== 12) EC.obj('f_bushes_1_' + [100, 101, 103, 105, 108, 111, 114][k % 7], -21 + k * 1.95, k % 2 ? -2.2 : 5.4, { w: .55, d: .55 });   // arbustos 10 e 12 (calçada de baixo) cobriam a vaca caída
// rua do jogo: postes na calçada, hidrante e bueiro (sem faixa pintada: o sprite street_trafficlines não está em assets/tiles)
[[-7, -1], [5, -1], [-1, 4], [11, 4]].forEach(([i, j]) => EC.obj('lighting_outdoor_01_1', i, j, { w: .3, d: .3 })); EC.placa('street_decoration_01_12', 2.6, -.75); EC.chao('street_decoration_01_15', -4, 1, -4, 1, { y: .035 });
let POCA;   // sangue embaixo da cabeça da vaca pendurada (criado depois de HK)
const VACA_ATR = mk('A_cow', E(0, 2), 0, FP), VACA_CHAO = mk('A_cow', W(-3.4, 3.4), .3, FP), VACA_PE = mk('A_cow', W(-3.4, 3.4), .3), ESQUELETO = mk('A_cowskel', { x: HK.x - .7, z: HK.z + .1 }, 2.2, FP), OVELHA = mk('A_sheep', W(-3.2, 5.2), .6), GALINHA = mk('A_hen', W(1.2, 5.2), -.8);
VACA_GANCHO.p = { x: HK.x, z: HK.z }; POCA = pocaSangue(HK.x + .1, HK.z + .15, .9);
const CHAO = a => { a.g.rotation.set(0, a.ry, 0); a.g.position.set(a.p.x, 0, a.p.z); pose2(a, 'cow_dead'); pisar(a, .06); };      // abatida no chão (Cow_Dead do jogo)
const PE = a => { a.g.rotation.set(0, a.ry, 0); a.g.position.set(a.p.x, .04, a.p.z); };                              // em pé
const PEND = a => { a.g.rotation.set(0, a.ry, 0); a.g.position.set(HK.x, 0, HK.z); pose2(a, 'cow_onhook'); pisar(a, .06); };    // pendurada no gancho (Cow_OnHook do jogo): cabeça no chão, cascos no gancho
const ANIM = [VACA_ATR, VACA_CHAO, VACA_GANCHO, VACA_PE, ESQUELETO, OVELHA, GALINHA];
const CAR = PZ.vehicle('normal', '#6b7a8f'); scene.add(CAR);

// ---------- personagem ----------
const HAM = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')), FACA = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife'));   // itens do jogo presos no osso de item da mão
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; HAM.visible = !!o.martelo; FACA.visible = !!o.faca; PZ.apoiar(S, 0); };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .64;   // personagem mais alto (regra 4.3: pés acima de 1580 px)
const EU = W(-2.0, 3.9);   // ao lado do gancho, de frente para ele
const RYG = face(EU.x, EU.z, HK.x, HK.z);

// ---------- luz e estado ----------
const reset = () => { ANIM.forEach(a => { a.g.visible = false; PE(a); }); HOOK.visible = POCA.visible = CAR.visible = false; clima('sol', 1); light('day'); tileLuz(new THREE.Color(1.7, 1.7, 1.7)); C.show(); EC.G.visible = false; };
const so = (...l) => l.forEach(a => { a.g.visible = true; });

const TOMADAS = [
  // 0 — gancho: ajoelhado ao lado do animal abatido no chão
  (lf, f, len, c) => { reset(); so(VACA_CHAO); CHAO(VACA_CHAO); clip('s_makinglow', lf, { x: EU.x - .6, z: EU.z - .3, ry: face(EU.x - .6, EU.z - .3, VACA_CHAO.p.x, VACA_CHAO.p.z), faca: true });
    camOn(c, VACA_CHAO.p.x - .3, VACA_CHAO.p.z - .2, lerp(8.4, 7.2, easeOut(p01(lf, len))), SY - .05); },
  // 1 — split: o mesmo animal no chão e no gancho
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_CHAO, VACA_GANCHO); CHAO(VACA_CHAO); PEND(VACA_GANCHO);
    clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, (VACA_CHAO.p.x + HK.x) / 2, HK.z - .2, lerp(11, 10, easeOut(p01(lf, len))), SY); },
  // 2 — a faca: parado diante do gancho
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_CHAO); CHAO(VACA_CHAO); VACA_CHAO.g.position.x += 2.4; VACA_CHAO.g.position.z -= .6; clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG, faca: true });
    camOn(c, EU.x + .6, EU.z - .2, lerp(7.4, 6.6, easeOut(p01(lf, len))), SY); },
  // 3 — fazer o gancho: martelando ao lado da estrutura
  (lf, f, len, c) => { reset(); HOOK.visible = true; clip('s_hammer', lf, { x: HK.x - 1.0, z: HK.z + .8, ry: face(HK.x - 1.0, HK.z + .8, HK.x, HK.z), martelo: true });
    camOn(c, HK.x - .4, HK.z + .3, lerp(7.8, 6.8, easeOut(p01(lf, len))), SY); },
  // 4 — quem vai ao gancho: vaca e ovelha de um lado, galinha do outro (modelos do jogo, parados)
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_PE, OVELHA, GALINHA); PE(VACA_PE); VACA_PE.g.position.set(HK.x - 1.9, .05, HK.z + 1.2); OVELHA.g.position.set(HK.x - .7, .03, HK.z + 1.7);
    GALINHA.g.position.set(HK.x + 1.9, .03, HK.z + 1.5); idle(VACA_PE, lf); idle(OVELHA, lf + 20); idle(GALINHA, lf + 9);
    clip('s_idle', lf, { x: HK.x + .5, z: HK.z + 2.3, ry: Math.PI }); camOn(c, lerp(HK.x - 1.6, HK.x + 1.4, easeOut(p01(lf, len))), HK.z + 1.4, lerp(10.5, 8.5, easeOut(p01(lf, len))), SY - .05); },   // personagem mais alto na tela: os pés ficam acima de 1580
  // 5 — o nível de Abate: animal no gancho, personagem de frente para ele
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG });
    camOn(c, HK.x - .8, HK.z + .6, lerp(7.6, 6.8, easeOut(p01(lf, len))), SY); },
  // 6 — a cada 2 níveis: mesmo plano, mais aberto
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG });
    camOn(c, HK.x - .8, HK.z + .6, lerp(6.8, 6.2, easeOut(p01(lf, len))), SY); },
  // 7 — tempo: o animal espera no gancho (12 h)
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); const k = p01(lf, len);
    clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, HK.x - .4, HK.z + 1.5, lerp(10.5, 10, easeOut(k)), SY); },
  // 8 — atropelado: take próprio na estrada. A vaca está na pista, o carro vem e a atropela (cai na pista; o carro passa por cima)
  (lf, f, len, c) => { reset(); C.G.visible = false; EC.show(); const k = p01(lf, len), HIT = .3, XV = E(0, 2).x, ZV = E(0, 2).z;   // o impacto cai no fim de "Animal atropelado?" (sons VehicleCrash1 + vaca em k .3 no ep.json)
    const xc = XV - 2.18, vk = clamp((k - HIT) / .29);   // xc = centro do carro quando a frente chega à vaca
    CAR.visible = true; CAR.position.set(k < HIT ? xc - 18 * (HIT - k) : xc + 2.6 * (1 - (1 - vk) * (1 - vk)), 0, ZV + .15); CAR.rotation.y = 0;   // vem a 18/len, bate e freia até parar (mesma velocidade na batida)
    so(VACA_ATR); const g = VACA_ATR;
    if (k < HIT) { g.p = { x: XV, z: ZV }; g.ry = Math.PI; PE(g); idle(g, lf); }
    else { const u = clamp((k - HIT) / .14); g.p = { x: XV + .4 + .8 * easeOut(u), z: ZV + 2.25 * easeOut(u) }; g.ry = Math.PI + .9 * easeOut(u); CHAO(g); }   // lançada para a beira da pista, fora do caminho do carro
    const age = lf - Math.round(HIT * len); hitFx(XV + .3, .9, ZV, age, 0, 0); c.shake(age, .14);   // impacto: estalo do engine + tremor curto da câmera
    const PS = E(-1.2, -.55); clip('s_idle', lf, { x: PS.x, z: PS.z, ry: face(PS.x, PS.z, XV, ZV) });   // o sobrevivente na calçada, olhando a pista
    camOn(c, XV + .5, ZV - .3, lerp(14.5, 12.5, easeOut(k)), SY); },   // enquadra o sobrevivente na calçada de cima e a vaca caída na de baixo
  // 9 — sangue: as manchas do jogo aparecem uma a uma embaixo da vaca (sem balde, escorre)
  (lf, f, len, c) => { reset(); HOOK.visible = POCA.visible = true; so(VACA_GANCHO); PEND(VACA_GANCHO); const k = p01(lf, len); POCA.crescer(clamp((k - .5) * 2.2));   // as manchas surgem no "Sem ele, escorre" (segunda metade da fala)
    clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, HK.x - .8, HK.z + .6, lerp(7.2, 6.4, easeOut(k)), SY); },
  // 10 — sobra o esqueleto
  (lf, f, len, c) => { reset(); HOOK.visible = true; so(ESQUELETO); CHAO(ESQUELETO); clip('s_idle', lf, { x: EU.x, z: EU.z, ry: RYG }); camOn(c, HK.x - .2, HK.z + .5, lerp(7.2, 6.4, easeOut(p01(lf, len))), SY); },
  // 11 — CTA: ao lado do gancho, de frente para a câmera (joinha)
  (lf, f, len, c) => { reset(); HOOK.visible = true; clip('s_thumbsup', lf, { x: EU.x, z: EU.z, ry: .8, loop: false }); camOn(c, EU.x + .3, EU.z - .2, lerp(8, 7, easeOut(p01(lf, len))), SY); },
];
// abertura: o take padrão do canal, fluido (animacoes.js)
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
