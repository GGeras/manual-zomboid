// Prévias do catálogo para clima, ações e efeitos (chamado pelo catalogo.js; render pelo pipeline/previas_catalogo.py).
//   clima.*  -> 4 s do efeito num lugar fixo de cenarios.js (rua(500, 500); luzInterior num quarto), câmera dos vídeos (camOn)
//   acao.*   -> loop no SOBREVIVENTE ou no zumbi 0, mesma câmera das animações s_/z_ (as ações do engine.js como nos episódios)
//   efeito.* -> vídeo curto do efeito no SOBREVIVENTE ou no zumbi 0
//   cenario.* (peças, não lugares) -> casaFora/cercado/tiles num ladrilho de grama; raio na chuva; house/stream/river com a câmera dos episódios (EP09)
//   objeto.* -> itens de sets.js girando 360° (como as malhas); árvore/arbustos num ladrilho do jogo; COLCHAO = cama do jogo com o personagem deitado
// montar(cat, nome) devolve { FR, render(f) } ou null (sem prévia). render(f) é chamado depois de frame(f) e antes do draw().
import { setCam, pose, light, S, Z, PZ, THREE, scene, strike, shoveAt, stompAt, zWalk, burst, puff, flashAt, swoosh, hitFx } from './engine.js';
import * as CEN from './cenarios.js';
import { fire, rain, inHand, inHandL, bottle, itGas, collector, COL, pot, potAt, tub, itPlanks, itNails, itBags, itMag, itScrap, house, HX, HZ, river, RVX, RVZ } from './sets.js';
import { cena, MOVEIS, movelDe, ORIENT0, WALL_H } from './tiles.js';
import { TEXTURAS, spritesDe } from './texturas.js';
import { moodleHTML, moodleBalanco } from './moodle.js';
import { luz } from './luz.js';
import { luzMapa } from './luzmapa.js';
import * as FAM from './assets/tiles/familias.js';
import { cam } from './engine.js';
import { porta3d, temPorta3d } from './portas3d.js';
import { empunhadura, machadoNaMao } from './empunhar.js';
import { tomarRemedio, quadroPills, DUR as DUR_PILLS } from './tomar.js';
import { previaVegetacao } from './vegetacao.js';   // vegetação e chão do jogo (vegetacao.*): plantio, árvores, arbustos, secagem, detritos

const LX = 500, LZ = 500;                                    // lugar fixo das prévias de clima (longe da rua padrão do motor)
const CAM = { cam: (x, z, h, y) => setCam(x, z, h, y, { still: true }) };
const env = (f, sobe, fica, desce) => f < sobe ? f / sobe : f < sobe + fica ? 1 : Math.max(0, 1 - (f - sobe - fica) / desce);   // entra, segura, sai
const suave = x => x * x * (3 - 2 * x);
const RY = .6;                                               // mesmo ângulo das prévias de animação
const camPessoa = () => setCam(0, 0, 4.2, 1.0, { still: true });
const soS = () => { S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (OBJ.pistola) OBJ.pistola.visible = false; };
const soZ = () => { S.g.visible = false; };

// ---------- clima: um lugar por item, personagem parado no meio ----------
function lugar(est, o = {}) {
  const L = CEN.rua(LX, LZ, est), p = L.at(0, 0);
  return { L, p, show(f) { CEN.tileLuz('#ffffff'); L.C.show(); pose(S, { x: p.x, z: p.z, ry: RY, clip: ['s_idle', f, true] }); soS(); PZ.apoiar(S, 0);
    CEN.camOn(CAM, p.x, p.z, o.h || 11, .5); } };
}
function clima(nome) {
  const F4 = 120;
  if (nome === 'neve' || nome === 'nevada') { const R = lugar('inverno');   // nevada: placas de neve na calçada/rua (manchasNeve, como no EP28) + flocos assentando
    if (nome === 'nevada') CEN.manchasNeve(R.L.C, [[1, 1, 3, 2, .9], [-2, -1, 2.6, 1.6, .85], [2.6, -2, 2, 1.4, .8], [-1.2, 2.6, 2.4, 1.5, .85], [0, -3, 3, 1.6, .8]]);
    return { FR: F4, render: f => { light('day'); CEN.clima('neve', 1); R.show(f); CEN[nome](R.p.x, R.p.z, f, 1); } }; }
  if (nome === 'manchasNeve') { const R = lugar('verao');   // placas de neve na grama (coordenadas locais da cena, como na horta de inverno)
    CEN.manchasNeve(R.L.C, [[0, 1, 3.2, 2.2, .95], [2.4, -1.2, 2.2, 1.6, .9], [-2.6, -.6, 2, 1.4, .85], [-1, 3, 2.6, 1.6, .9], [3, 2.4, 1.6, 1.1, .8]]);
    return { FR: F4, render: f => { light('day'); CEN.clima('neve', .6); R.show(f); } }; }
  if (nome === 'pocas' || nome === 'chuvaChao') { const R = lugar('chuva');
    CEN.pocas(R.L.C, [[1, 1.2, .9, .55], [-1.5, -.8, .8, .5], [2.5, -1.5, .6, .4], [-2.2, 2, .7, .45]]);   // poças só aparecem com os pingos (chuvaChao)
    return { FR: F4, render: f => { light('day'); CEN.clima('chuva', .5); R.show(f); CEN.chuvaChao(f); if (nome === 'chuvaChao') rain(R.p.x, R.p.z, f, 1); } }; }
  if (nome === 'rain') { const R = lugar('chuva');
    return { FR: F4, render: f => { light('day'); CEN.clima('chuva', .5); R.show(f); rain(R.p.x, R.p.z, f, 1); } }; }
  if (nome === 'calor' || nome === 'calorOff') { const R = lugar('calor');   // dia de verão + s_wipe (enxuga o suor, EP18) + moodle; calorOff: 2 s de calor e desliga
    return { FR: nome === 'calor' ? 150 : F4, render: f => { light('day'); R.show(f); const off = nome === 'calorOff' && f >= 60;
      if (off) CEN.calorOff(); else CEN.calor(f, nome === 'calor' ? .75 + .5 * Math.min(1, f / 110) : 1, 0, 0, { moodle: true });   // calor: sobe de nível na prévia
      const w = off ? Math.min(1, (f - 60) / 12) : 0;   // desligou: volta para o Bob_Idle misturando
      pose(S, { x: R.p.x, z: R.p.z, ry: RY, clip: ['s_wipe', off ? 59 : f, !off, null, w > 0 ? ['s_idle', f, true, w] : null] }); soS(); PZ.apoiar(S, 0); } }; }
  if (nome === 'clarao') { const R = lugar('chuva');      // relâmpago do jogo numa tarde de chuva: piscos rápidos que decaem (CEN.raio), duas vezes
    return { FR: F4, render: f => { light('day'); CEN.clima('chuva', .8); R.show(f); rain(R.p.x, R.p.z, f, 1); CEN.clarao(Math.max(CEN.raio(f, 18), CEN.raio(f, 78))); } }; }
  if (nome === 'clima') { const R = lugar('verao'), K = ['sol', 'chuva', 'neblina', 'neve', 'gelo'];   // as 5 camadas, 24 quadros cada
    return { FR: F4, render: f => { light('day'); R.show(f); CEN.clima(K[Math.min(K.length - 1, Math.floor(f / 24))], 1); } }; }
  if (nome === 'neblina') { const R = lugar('verao');   // névoa do jogo (09/12): entra aos poucos e anda com o vento; círculo limpo em volta do personagem
    return { FR: 150, render: f => { light('day'); CEN.clima('', 0); R.show(f); CEN.neblina(f, Math.min(1, .15 + f / 60), { at: [R.p.x, 1, R.p.z] }); } }; }
  if (nome === 'coneLuz') { const R = lugar('verao'), cone = CEN.coneLuz(R.L.C, 0, -1, { len: 5.4, wide: 5 });   // facho no chão à noite (EP17)
    return { FR: F4, render: f => { light('dark'); CEN.clima('', 0); R.show(f); CEN.tileLuz('#55607e'); cone.visible = true; } }; }   // noite como no EP17
  if (nome === 'luzInterior') { const Q = CEN.quarto(LX, LZ, { cama: ['furniture_bedding_01_27', 'furniture_bedding_01_26'] }), p = Q.at(2.5, 2.5);
    const LI = CEN.luzInterior(Q.C, { janelas: [['N', 4]], abajur: [1, 0], hora: 'tarde' });   // como a manhã do EP20/EP22
    return { FR: F4, render: f => { light('dawn'); CEN.clima('', 0); CEN.tileLuz('#ffffff'); Q.C.show(); LI.mostrar(true); LI.set(f);
      pose(S, { x: p.x, z: p.z, ry: RY, clip: ['s_idle', f, true] }); soS(); PZ.apoiar(S, 0); CEN.camOn(CAM, p.x, p.z, 11, .5); } }; }
  return null;
}

// ---------- ações v3 (engine.js, empunhar.js, tomar.js, sets.js) ----------
const OBJ = {}, CEN_ITEM = n => { const g = PZ.itemModel(n); g.visible = false; S.g.parent.add(g); return g; };   // item do jogo solto na cena
let AXE = null, PILL = null, PEGA = null, MACHADO = null, TOMAR = null;
function ferramentas() {   // mesma montagem do EP22 (machado no Prop1, frasco no Prop2)
  if (AXE) return; AXE = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_axe', 'fireaxe'));
  PILL = PZ.attach(S, 'Bip01_Prop2', PZ.propMesh('pillbottle', 'pillbottle')); PILL.visible = false; PILL.scale.setScalar(.55);
  PEGA = empunhadura(S, AXE); MACHADO = machadoNaMao(S, AXE); TOMAR = tomarRemedio(S, PILL, PEGA);
}
const POSE_ENV = { guard: 'guard', sit: 'sit', slump: 'slump', crouch: 'crouch', lean: 'lean', hold: 'hold' };
function acao(nome) {
  const sob = (o, f) => { pose(S, Object.assign({ x: 0, z: 0, ry: RY, ph: 0, amp: 0 }, o)); camPessoa(); };
  if (nome === 'swing') return { FR: 48, render: f => { const t = strike(f, 22); sob({ guard: 1, swing: t >= 0 ? t : undefined }, f); S.bat.visible = true; } };
  if (nome === 'shove') return { FR: 40, render: f => { const t = shoveAt(f, 18); sob({ guard: 1, shove: t >= 0 ? t : undefined }, f); soS(); } };
  if (nome === 'stomp') return { FR: 52, render: f => { const t = stompAt(f, 20); sob({ guard: 1, stomp: t >= 0 ? t : undefined }, f); soS(); } };
  if (nome === 'sit') return { FR: 120, render: f => { sob({ sit: Math.min(1, f / 70) }, f); soS(); } };   // Bob_SitGround_In -> Bob_SitGround_Idle
  if (POSE_ENV[nome]) { const k = nome === 'lean' ? .45 : 1;   // entra, segura e sai (mistura do clipe do jogo pelo peso); lean: o maior valor dos episódios (EP12)
    return { FR: 90, render: f => { sob({ [POSE_ENV[nome]]: suave(env(f, 25, 40, 25)) * k }, f); soS(); if (nome === 'guard') S.bat.visible = true; } }; }
  const zum = (o, f) => { soZ(); pose(Z[0], Object.assign({ x: 0, z: 0, ry: RY, ph: 0, amp: 0 }, o));
    if (o.dead >= 0) { if (o.deadStyle === 1) setCam(.2, -.1, 5.2, .45, { still: true }); else setCam(-.3, -.3, 6.6, .4, { still: true }); } else camPessoa(); };   // caído: quadro mais aberto; zdead1 (z_deathleft) cai no lugar -> centro no corpo (revisão 04/12, 2ª)
  if (nome === 'flinch') return { FR: 75, render: f => zum({ flinch: f % 75, flinchDist: 0 }, f) };   // clipe + volta ao z_idle; sem recuo para o loop não pular
  if (nome === 'jolt') return { FR: 30, render: f => zum({ dead: 60, deadStyle: 0, jolt: f % 30 }, f) };
  if (nome === 'attack') return { FR: 36, render: f => zum({ attack: (f % 36) / 36 }, f) };
  if (nome === 'bite') return { FR: 40, render: f => zum({ bite: (f % 40) / 40 }, f) };
  const morte = nome.match(/^zdead(\d)$/);
  if (morte) return { FR: 60, render: f => zum({ dead: f, deadStyle: +morte[1] }, f) };
  if (nome === 'zwalk') return { FR: 60, render: f => { soZ(); zWalk(Z[0], 0, f, 0, 0, RY); camPessoa(); } };
  if (nome === 'machadoNaMao' || nome === 'empunhadura') { ferramentas();   // machado do jogo no osso da arma: guarda (1º quadro do golpe, como no EP22) -> golpe -> volta misturada
    return { FR: 150, render: f => { const g = f - 30, golpe = g >= 0 && g <= MACHADO.N + 20;
      pose(S, { x: 0, z: 0, ry: RY, clip: MACHADO.ciclo(golpe ? g : -1) }); soS(); AXE.visible = true; PILL.visible = false;
      MACHADO.solta(); S.posClip = golpe ? null : MACHADO.respira(f); PZ.apoiar(S, 0); camPessoa(); } }; }
  if (['tomarRemedio', 'quadroPills', 'ik', 'tronco', 'gira'].includes(nome)) { ferramentas();   // tomar comprimido (EP22): usa ik, tronco e gira por dentro
    return { FR: DUR_PILLS, render: f => { const l = f; pose(S, { x: 0, z: 0, ry: RY, clip: ['s_breath', f, true, ['s_pills', quadroPills(l), false]] }); soS();
      AXE.visible = false; PILL.visible = l > 7 && l < 93; MACHADO.solta(); S.posClip = null; TOMAR(l); PZ.apoiar(S, 0); setCam(0, 0, 3.2, 1.3, { still: true }); } }; }
  if (nome === 'inHand' || nome === 'inHandL') {   // item do jogo na mão do esqueleto do jogo, parado (Bob_Idle): garrafa d'água (EP09) e galão (EP10)
    const o = nome === 'inHand' ? bottle : (OBJ.galao ||= CEN_ITEM('gascan'));   // revisão 07/12 (Jose): a garrafa é a do objeto.bottle (sets.js)
    return { FR: 90, render: f => { pose(S, { x: 0, z: 0, ry: RY, clip: [nome === 'inHand' ? 's_walk' : 's_idle', f, true] }); soS(); PZ.apoiar(S, 0);   // revisão 09/12 (Jose: "certa, mas fraca"): a garrafa vai na mão andando (no lugar)
      (nome === 'inHand' ? inHand : inHandL)(S, o, 1); camPessoa(); } }; }
  return null;
}

// ---------- efeitos ----------
// ---------- luz que sai dos elementos (luz.js, 09/12): rua à noite (ambiente escuro fixo, igual em todas), o emissor no lugar dele ----------
const LUZ_PREV = { luz_fogueira: ['fogueira', { minutos: 360 }], luz_lareira: ['lareira', { minutos: 60 }], luz_lanterna: ['Base.HandTorch'],
  luz_lampiao: ['Base.Lantern_Propane'], luz_vela: ['Base.CandleLit'], luz_isqueiro: ['Base.Lighter'] };
function luzPrev(nome) {   // 10/12: pelo mapa de luz dinâmico (luzmapa.js); ambiente noite fixo, igual em todas
  const [tipo, o] = LUZ_PREV[nome], R = lugar('verao', { h: 16 }), LM = luzMapa(R.L.C, { i0: -16, j0: -10, i1: 16, j1: 10, ambiente: 'noite' }), L = luz(tipo, Object.assign({ mapa: LM }, o || {}));
  const fogo = ['fogueira', 'lareira'].includes(tipo), cone = nome === 'luz_lanterna';
  return { FR: 120, render: f => { R.show(f); light('dark'); CEN.clima('', 0);
    const x = R.p.x + (fogo ? 1.2 : 0), z = R.p.z + (fogo ? .8 : 0); if (fogo) fire(x, z, f, { k: tipo === 'lareira' ? .55 : 1 });
    L.set(f, x, z, Math.min(1, f / 12), cone ? RY + .9 * Math.sin(f / 120 * Math.PI * 2) : 0); LM.update(f); } };
}
// luz dinâmica (10/12): personagem anda pela calçada à noite com a lanterna na direção em que anda; a fogueira acende, queima e apaga
function luzDinamica() {
  const R = lugar('verao', { h: 20 }), LM = luzMapa(R.L.C, { i0: -16, j0: -10, i1: 16, j1: 10, ambiente: 'noite' });
  const LAN = luz('Base.HandTorch', { mapa: LM }), FOG = luz('fogueira', { mapa: LM, minutos: 360 }), FR = 300, xa = R.p.x - 6, xb = R.p.x + 6, zc = R.p.z, fx = R.p.x + 1, fz = R.p.z + 2.6;
  return { FR, render: f => { R.show(f); light('dark'); CEN.clima('', 0);
    const t = f / FR, x = xa + (xb - xa) * t, ry = Math.PI / 2;
    pose(S, { x, z: zc, ry, clip: ['s_walk', f, true] }); soS(); PZ.apoiar(S, 0);
    LAN.set(f, x, zc, 1, ry);
    const kf = f < 50 ? 0 : f < 80 ? (f - 50) / 30 : f < 220 ? 1 : f < 260 ? 1 - (f - 220) / 40 : 0;   // acende, queima, apaga
    if (kf > .02) fire(fx, fz, f, { k: kf }); else fire(fx, fz, f, { k: 0 });
    FOG.set(f, fx, fz, kf); CEN.camOn(CAM, R.p.x, R.p.z, 20, .5); LM.update(f); } };
}
function efeito(nome) {
  if (LUZ_PREV[nome]) return luzPrev(nome);
  if (nome === 'luzDinamica') return luzDinamica();
  const parado = f => { pose(S, { x: 0, z: 0, ry: RY, clip: ['s_idle', f, true] }); soS(); PZ.apoiar(S, 0); };
  const zumbi = (f, o = {}) => { soZ(); pose(Z[0], Object.assign({ x: 0, z: 0, ry: RY, ph: 0, amp: 0 }, o)); };
  if (nome === 'hitFx') return { FR: 30, render: f => { zumbi(f, { flinch: f % 30 }); hitFx(0, 1.55, 0, f % 30, 0, RY + Math.PI); camPessoa(); } };
  if (nome === 'burst') return { FR: 40, render: f => { zumbi(f, { flinch: f % 40 }); burst(0, 1.5, 0, f % 40, 14, 3, RY + Math.PI); camPessoa(); } };   // golpe de frente: o sangue sai para trás do zumbi
  if (nome === 'puff') return { FR: 45, render: f => { parado(f); const P = { n: 12, life: 44, rise: 1.7, spread: .45, size: .4, op: .75 }; [0, 15, 30].forEach((d, k) => puff(.5, .1, -.45, (f + d) % 45, { ...P, seed: 4 + k * 5 })); setCam(.3, -.2, 5, 1.1, { still: true }); } };   // ao lado do personagem, três levas defasadas: coluna contínua no loop. Revisão 09/12 ("certa, mas fraca"): mais fumaça, maior e mais densa
  if (nome === 'flashAt') {   // tiro de pistola do jogo (Bob_ShootHandgun + w_handgun na mão), à noite: clarão na boca da arma por 3 quadros
    const ARMA = OBJ.pistola ||= PZ.attach(S, 'Bip01_Prop1', PZ.propMesh(PZ.hasMesh('w_m9') ? 'w_m9' : 'w_handgun', PZ.hasMesh('w_m9') ? 'm9_pistol' : 'handgun')), V = new THREE.Vector3(), bb = new THREE.Box3();
    return { FR: 42, render: f => { light('dark'); const l = f % 21; pose(S, { x: 0, z: 0, ry: RY, clip: ['s_shoothg', l, false] }); soS(); ARMA.visible = true; PZ.apoiar(S, 0);
      S.g.updateMatrixWorld(true); bb.setFromObject(ARMA).getCenter(V); V.x += Math.sin(RY) * .16; V.z += Math.cos(RY) * .16;   // boca do cano: à frente do centro da arma
      const k = l < 3 ? [1, .6, .25][l] : 0; flashAt(V.x, V.y, V.z, '#ffd27a', 7 * k, 8); camPessoa(); } }; }
  if (nome === 'swoosh') return { FR: 48, render: f => { const t = strike(f, 22); pose(S, { x: 0, z: 0, ry: RY, ph: 0, amp: 0, guard: 1, swing: t >= 0 ? t : undefined }); S.bat.visible = true; if (t >= 0) swoosh(S, t); camPessoa(); } };
  if (nome === 'shake') return { FR: 60, render: f => { parado(f); const k = Math.max(0, 1 - (f % 60) / 24); setCam(0, 0, 4.2, 1.0, { still: true, shake: .12 * k, f }); } };
  if (nome === 'fire') return { FR: 60, render: f => { light('dark'); parado(f); fire(1.1, .9, f, { k: 1 }); setCam(.5, .4, 5, .9, { still: true }); } };
  return null;
}

// ---------- objetos (sets.js e cenarios.js) ----------
// itens de sets.js: o objeto do próprio motor no ponto (0, 0), girando 360° em 4 s; câmera pela caixa do objeto (como as malhas de models.js)
const ITEM = { pot: () => { potAt(0, 0, 0, 1); return pot; }, bottle: () => bottle,
  itPlanks: () => itPlanks, itNails: () => itNails, itBags: () => itBags, itGas: () => itGas, itMag: () => itMag, itScrap: () => itScrap };
let BANHEIRA = null;   // tubWater: a água fica dentro da banheira da casa (sets.js) -> cópia da banheira com a água a 45%
function objeto(nome) {
  if (ITEM[nome] || nome === 'tubWater') {
    const pega = () => { if (nome !== 'tubWater') { const o = ITEM[nome](); o.visible = true; return o; }
      if (!BANHEIRA) { BANHEIRA = tub.clone(true); BANHEIRA.position.set(0, 0, 0); BANHEIRA.traverse(c => { if (c.isMesh && c.geometry.parameters?.height === .02) c.position.y = .3; }); scene.add(BANHEIRA); }
      BANHEIRA.visible = true; return BANHEIRA; };
    let cx = null;
    // revisão 09/12 (Jose: "animação certa, mas fraca"): a prévia mostra o que o episódio anima — a água subindo (panela: suja e depois limpa, como no EP09)
    const anima = f => { const k = (f % 120) / 120;
      if (nome === 'pot') potAt(0, 0, 0, Math.min(1, .35 + k * 1.1), k < .7 ? 1 : 0);
      if (nome === 'tubWater') BANHEIRA.traverse(c => { if (c.isMesh && c.geometry.parameters?.height === .02) { c.visible = k > .04; c.position.y = .06 + Math.min(1, k * 1.4) * .44; } }); };
    return { FR: 120, render: f => { soZ(); const o = pega(); anima(f); o.rotation.y = RY + f / 120 * Math.PI * 2; o.position.x = 0; o.position.z = 0;
      if (!cx) { o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o), sz = bb.getSize(new THREE.Vector3()); cx = { alto: Math.max(sz.y, Math.hypot(sz.x, sz.z) * .9, .25), cy: sz.y / 2 }; }
      setCam(0, 0, cx.alto * 1.9, cx.cy, { still: true }); } };
  }
  // sprites do jogo (cenarios.js): um ladrilho de grama com a peça no meio, luz do dia, câmera dos vídeos
  const C = cena(LX, LZ), p = C.at(0, 0); C.chao(CEN.PISO.grama, -4, -4, 4, 4, { seed: 7 });
  const parado = (h, sy) => ({ FR: 60, render: () => { soZ(); CEN.tileLuz('#ffffff'); C.show(); CEN.camOn(CAM, p.x, p.z, h, sy); } });
  if (nome === 'collector') return { FR: 120, render: f => { soZ(); CEN.tileLuz('#ffffff'); C.show(); const k = f % 120; collector(p.x, p.z, Math.min(1, k / 60), k > 78 ? .6 : 0); CEN.camOn(CAM, p.x, p.z, 4.2, .5); } };   // monta, põe o saco e enche (sprite: não gira)
  // revisão 14/12 (Jose: árvore em 3D): arvore3d (placas cruzadas com os desenhos do jogo) girando uma volta, para mostrar o volume
  if (nome === 'arvore') { const A = CEN.arvore3d(C, 0, 0, 'verao', 0); return { FR: 120, render: f => { soZ(); CEN.tileLuz('#ffffff'); C.show(); A.rotation.y = f / 120 * Math.PI * 2; CEN.camOn(CAM, p.x, p.z, 9, .62); } }; }
  // revisão 14/12 (Bruno: toda a vegetação em 3D, como a árvore): arbustos em placas cruzadas girando no lugar
  const girando = (gs, h, sy) => ({ FR: 120, render: f => { soZ(); CEN.tileLuz('#ffffff'); C.show(); gs.forEach(g => { g.rotation.y = f / 120 * Math.PI * 2; }); CEN.camOn(CAM, p.x, p.z, h, sy); } });
  if (nome === 'arbustoFruta') { C.chao(CEN.PISO.grama, -9, -9, 9, 9, { seed: 7 }); return girando(CEN.ARBUSTO_FRUTA.map((_, v) => CEN.arbustoFruta3d(C, (v - 1.5) * 2.1, (v - 1.5) * 2.1, v)), 10.5, .5); }   // os 4 tipos, em coluna na tela
  if (nome === 'ARBUSTO') return girando(CEN.ARBUSTO.map((n, k) => CEN.arbusto3d(C, (k % 3 - 1) * 2, (Math.floor(k / 3) - 1) * 2, n)), 7.5, .5);   // revisão 09/12 (Jose: "não fiel"): cada arbusto no seu ladrilho inteiro, como no mapa do jogo (antes 9 amontoados em 3x3, flores soltas)
  if (nome === 'COLCHAO') {   // altura do colchão: deitado na cama do jogo como no EP20 (raiz no chão; a animação do jogo já traz a altura da cama)
    const Q = CEN.quarto(LX, LZ, { cama: ['furniture_bedding_01_27', 'furniture_bedding_01_26'] }), L = Q.at(2, .35);
    const NT = PZ.clipLen('s_tosleep') - 1;   // revisão 09/12 (Jose: "certa, mas fraca"): deita (s_tosleep do jogo) e dorme (s_asleep)
    return { FR: NT + 75, render: f => { light('day'); CEN.clima('', 0); CEN.tileLuz('#ffffff'); Q.C.show(); Q.cama.sobrepor(true);
      pose(S, { x: L.x, z: L.z, ry: 0, clip: f < NT ? ['s_tosleep', f, false] : ['s_asleep', f - NT, true] }); soS(); S.g.position.y = 0; S.shadow.visible = false; CEN.camOn(CAM, L.x + .3, L.z + .5, 5.8, .64); } };
  }
  return null;
}

// ---------- cenário: peças usadas para montar os lugares (os lugares têm mapa: pipeline/mapa_catalogo.mjs) ----------
function cenario(nome) {
  if (nome === 'raio') { const R = lugar('chuva');   // dois raios no loop de 4 s, como o clarao
    return { FR: 120, render: f => { light('day'); CEN.clima('chuva', .5); R.show(f); rain(R.p.x, R.p.z, f, 1); CEN.clarao(Math.max(CEN.raio(f, 18), CEN.raio(f, 78))); } };
  }
  if (nome === 'house' || nome === 'stream') {   // casa do EP09 (sets.js): stream = fio da torneira abrindo e fechando
    return { FR: 120, render: f => { soZ(); light('day'); house({ flow: nome === 'stream' ? (f % 120 < 80 ? 1 : 0) : 1 });
      if (nome === 'house') setCam(HX - 1.0, HZ - 1.6, 8, 1.0, { still: true }); else setCam(HX - 1.6, HZ - 2.62, 2.6, 1.0, { still: true }); } };
  }
  if (nome === 'river') return { FR: 120, render: f => { soZ(); light('day'); river(f, {}); setCam(RVX - .3, RVZ - .9, 6.6, .6, { still: true }); } };
  const C = cena(LX, LZ), p = C.at(0, 0); C.chao(CEN.PISO.grama, -4, -4, 4, 4, { seed: 7 });
  const parado = (h, sy, dx = 0, dz = 0) => ({ FR: 60, render: () => { soZ(); light('day'); CEN.tileLuz('#ffffff'); C.show(); CEN.camOn(CAM, p.x + dx, p.z + dz, h, sy); } });
  if (nome === 'casaFora') { CEN.casaFora(C, -2, 1, -3, -1, { janelas: [0], porta: -1 }); return parado(10, .5, -.5, -1.5); }
  if (nome === 'cercado') { CEN.cercado(C, -2, 1, -2, 1, { portao: ['s0'] }); return parado(9, .3); }
  if (nome === 'tiles') {   // cena(): piso, paredes N/W com o canto do jogo e um móvel — sprites originais
    C.chao(CEN.PISO.madeira, -2, -2, 1, 1);
    for (let i = -1; i <= 1; i++) C.parede('N', 'walls_interior_house_01_37', i, -2);
    for (let j = -1; j <= 1; j++) C.parede('W', 'walls_interior_house_01_36', -2, j);
    C.parede('N', 'walls_interior_house_01_38', -2, -2); C.obj('furniture_seating_indoor_01_57', 0, 0);
    return parado(9, .5, -.5, -.5);
  }
  return null;
}

// ---------- animação do jogo que só faz sentido no lugar: vaca no gancho (Cow_OnHook) ----------
// revisão 07/12 (Jose: "totalmente sem sentido"): a pose solta no asfalto parecia um toco. Agora como no EP38: gancho do jogo
// (sprite crafted_04_120, entity_butcher_hook) num ladrilho de grama, vaca pendurada pelos cascos no gancho de ferro e cabeça no chão
export function ganchoVaca() {
  const C = cena(LX, LZ); C.chao(CEN.PISO.grama, -9, -9, 9, 9, { seed: 7 });
  const s = 1.94 * .74 * .75, vaca = PZ.animalPZ('A_cow', s); scene.add(vaca); vaca.visible = false;
  PZ.animalClip(vaca, 'cow_onhook', 1, false); vaca.updateMatrixWorld(true); vaca.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); });
  const bb = new THREE.Box3().setFromObject(vaca, true), alt = bb.max.y - bb.min.y;
  const HOOK = C.placa('crafted_04_120', 0, 0), K = HOOK.geometry.parameters.width / 128;
  const RT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), UPV = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
  const ESC = Math.max(1, (alt - .04) / (124 * K * UPV.y));   // o poste cresce o suficiente para a vaca pendurada (como no EP38)
  const P0 = HOOK.position.clone().addScaledVector(UPV, -96 * K); HOOK.scale.setScalar(ESC); HOOK.position.copy(P0).addScaledVector(UPV, 96 * K * ESC);
  const HP = HOOK.position.clone().addScaledVector(UPV, 28 * K * ESC).addScaledVector(RT, -29 * K * ESC);   // ponto do gancho de ferro
  return { FR: 60, render: () => { soZ(); light('day'); CEN.tileLuz('#ffffff'); C.show(); vaca.visible = true;
    vaca.rotation.set(0, 0, 0); vaca.position.set(LX + HP.x, 0, LZ + HP.z); PZ.animalClip(vaca, 'cow_onhook', 1, false);
    vaca.updateMatrixWorld(true); vaca.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); });
    vaca.position.y += .06 - new THREE.Box3().setFromObject(vaca, true).min.y;
    CEN.camOn(CAM, LX + HP.x * .6, LZ + HP.z * .6, 6, .5); } };
}

// mega revisão 07/12: os demais animais com clipe *_OnHook do jogo, pendurados no mesmo gancho (como o ganchoVaca). [malha, escala do catalogo.js]
export function ganchoBicho(nome) {
  const [key, k] = { calf: ['A_calf', .74], sheep: ['A_sheep', .82], ram: ['A_ram', .74], pig: ['A_pig', .5], deer: ['A_deer', .65], doe: ['A_doe', .6], fawn: ['A_fawn', .74] }[nome.split('_')[0]];
  const C = cena(LX, LZ); C.chao(CEN.PISO.grama, -9, -9, 9, 9, { seed: 7 });
  const bicho = PZ.animalPZ(key, 1.94 * k * .75); scene.add(bicho); bicho.visible = false;
  const pend = () => { PZ.animalClip(bicho, nome, 1, false); bicho.updateMatrixWorld(true); bicho.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); };
  pend(); const bb = new THREE.Box3().setFromObject(bicho, true), alt = bb.max.y - bb.min.y;
  const HOOK = C.placa('crafted_04_120', 0, 0), K = HOOK.geometry.parameters.width / 128;
  const RT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), UPV = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
  const ESC = Math.max(1, (alt - .04) / (124 * K * UPV.y));   // o poste cresce o suficiente para o animal pendurado
  const P0 = HOOK.position.clone().addScaledVector(UPV, -96 * K); HOOK.scale.setScalar(ESC); HOOK.position.copy(P0).addScaledVector(UPV, 96 * K * ESC);
  const HP = HOOK.position.clone().addScaledVector(UPV, 28 * K * ESC).addScaledVector(RT, -29 * K * ESC);   // ponto do gancho de ferro
  const dist = Math.max(3.5, Math.min(6, 124 * K * ESC * UPV.y * 2.6));
  return { FR: 60, render: () => { soZ(); light('day'); CEN.tileLuz('#ffffff'); C.show(); bicho.visible = true;
    bicho.rotation.set(0, 0, 0); bicho.position.set(LX + HP.x, 0, LZ + HP.z); pend();
    // animal menor que o poste (porco, corça...): os cascos (topo da caixa) presos no gancho de ferro, não soltos no chão
    const b2 = new THREE.Box3().setFromObject(bicho, true); bicho.position.y += Math.max(.06 - b2.min.y, HP.y - .03 - b2.max.y);
    CEN.camOn(CAM, LX + HP.x * .6, LZ + HP.z * .6, dist, .5); } };
}

// revisão 07/12 (Jose, modelo.tacklebox: "não entendi, não tem nada"): a caixa sozinha enchendo a tela não dizia o que era. Agora como
// no lago (EP30): caixa de pesca do jogo (malha Tacklebox, textura Tacklebox1) no chão de grama, ao lado do personagem, girando devagar
export function caixaPesca() {
  const C = cena(LX, LZ); C.chao(CEN.PISO.grama, -6, -6, 6, 6, { seed: 7 }); const p = C.at(0, 0);
  const cx = PZ.propMesh('tacklebox', 'tacklebox1'); scene.add(cx);   // escala do jogo, como no lago
  cx.visible = false;   // 07/12: estava depois do // da linha de cima (comentado)
  return { FR: 120, render: f => { light('day'); CEN.tileLuz('#ffffff'); C.show(); cx.visible = true;
    cx.position.set(p.x + .55, .03, p.z + .35); cx.rotation.set(0, .5 + f / 120 * Math.PI * 2, 0);
    pose(S, { x: p.x - .15, z: p.z - .1, ry: RY, clip: ['s_idle', f, true] }); soS(); PZ.apoiar(S, 0);
    setCam(p.x + .2, p.z + .1, 3.4, .8, { still: true }); } };
}

// ---------- interface: moodles do HUD como no jogo (moodle.js): entram um a um no canto direito, com o balanço do jogo e a cor do nível ----------
const MOODLES_PREV = [['Status_Hunger', false, 1, 10], ['Status_Thirst', false, 2, 34], ['Mood_Panicked', false, 3, 58], ['Status_Bleeding', false, 4, 82]];
// chip de item dos vídeos (ep-core H.item): o id do jogo dá o ícone (script do jogo) e o nome PT-BR oficial (assets/items/itens.js); entrada crashIn de 8 quadros
const ITENS_PREV = [['Base.Axe', 10], ['Base.WaterBottle', 22], ['Base.Bandage', 34]];
async function chipItem() {
  await import('./assets/items/itens.js'); const css = await (await fetch('./ep.css')).text(), st = document.createElement('style');
  st.textContent = css.split('\n').filter(l => l.startsWith(':root') || l.startsWith('.pzitem')).join('\n'); document.head.appendChild(st);
  const R = lugar('verao'), D = document.getElementById('gl'), box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:5'; D.parentNode.appendChild(box);
  const sz = 150, gap = 26, x0 = Math.round((960 - (3 * sz + 2 * gap)) / 2 + 20);   // mesma conta do H.items
  const el = ITENS_PREV.map(([id], k) => { const [ic, pt] = window.PZ_ITENS[id], e = document.createElement('div'); e.className = 'pzitem';
    e.innerHTML = `<img src="./assets/items/${ic}.png" style="width:${sz - 26}px;height:${sz - 26}px"><b>${pt}</b>`; e.style.cssText = `left:${x0 + k * (sz + gap)}px;top:1380px;width:${sz}px;opacity:0`; box.appendChild(e); return e; });
  const ent = a => { const t = Math.min(1, a / 8), b = 1 - t; return { sc: 1 + 1.2 * b * b * b - .18 * Math.sin(Math.PI * t) * (t > .5 ? 1 : 0), y: 30 * b * b }; };
  return { FR: 90, render: f => { light('day'); CEN.clima('', 0); R.show(f);
    ITENS_PREV.forEach(([, at], k) => { const a = f - at, e = el[k]; e.style.opacity = a >= 0 ? 1 : 0; if (a < 0) return; const { sc, y } = ent(a); e.style.transform = `translateY(${y.toFixed(1)}px) scale(${sc.toFixed(3)})`; }); } };
}
function tela(nome) {
  if (nome === 'item') return chipItem();
  if (nome !== 'moodle') return null;
  const R = lugar('verao'), TAM = 112, GAP = 10, D = document.getElementById('gl'), col = document.createElement('div');
  col.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:5'; D.parentNode.appendChild(col);
  const el = MOODLES_PREV.map(([ic, bom, nv]) => { const m = document.createElement('div'); m.style.cssText = `position:absolute;width:${TAM}px;height:${TAM}px;opacity:0`; m.innerHTML = moodleHTML(ic, bom, nv); col.appendChild(m); return m; });
  return { FR: 150, render: f => { light('day'); CEN.clima('', 0); R.show(f);
    let y = 300; MOODLES_PREV.forEach(([, , , ent], k) => { const m = el[k], a = f - ent; m.style.opacity = a >= 0 ? 1 : 0; if (a < 0) return;
      m.style.left = (1080 - 10 * 2.2 - TAM + moodleBalanco(a) * 2.2).toFixed(1) + 'px'; m.style.top = y + 'px'; y += TAM + GAP * 2.2; }); } };   // 2,2 = escala do HUD do jogo (1080 px de largura)
}
// ---------- frentes de 15/12 (módulos extra/*.js; dados do jogo gerados pelos add_*.py, conferidos pelo Jose) ----------
//   efeito.marca_<grupo>_<parte> -> marca do jogo (extra/marcas.js) no corpo sem roupa (zeddmg: no zumbi), girando 360°
//   modelo.cabelo_<malha>        -> cabelo/barba do jogo (extra/cabelos.js) num personagem, girando 360° (busto)
//   efeito.clarao_<chave>        -> arma do jogo na mão atirando 3 vezes à noite; câmera na boca do cano (extra/fx.js)
//   efeito.tracante_<calibre>    -> a mesma arma atirando com o traçante do calibre, quadro aberto
//   zumbi.traje_<traje>          -> foto do zumbi com o traje padrão do jogo (extra/zumbis.js)
// Pedaços de sangue (FX.gibs) ficam fora: não aparecem na cena (Jose, 15/12).
export async function frentes15(cat, nome) {
  const PALCO = [...scene.children], CH = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshLambertMaterial({ color: '#68794d' }));
  CH.rotation.x = -Math.PI / 2; CH.position.y = -.001; CH.receiveShadow = true; scene.add(CH);
  const limpa = () => { for (const c of PALCO) if (!c.isLight) c.visible = false; S.g.visible = false; Z.forEach(z => z.g.visible = false); CH.visible = true; };
  const clip = async c => { if (!PZ.CLIPS.includes(c)) await PZ.addClips(c).catch(() => {}); };
  const NU = { layers: [], masks: [], wear: [], blood: 0 };
  if (cat === 'efeito' && nome.startsWith('marca_')) {
    const M = await import('./extra/marcas.js'), [g, ...r] = nome.slice(6).split('_'), id = g + '.' + r.join('_'), z = g === 'zeddmg';
    await clip(z ? 'z_idle' : 's_idle');
    const h = z ? PZ.zumbiPZ(0, scene, NU) : PZ.humanPZ({ ...PZ.SOBREVIVENTE, bat: false, ...NU }, scene);
    await M.aplicarMarca(h, id, g === 'sangue' || g === 'sujeira' ? { nivel: 1 } : {});
    return { FR: 120, render: f => { light('day'); limpa(); pose(h, { x: 0, z: 0, ry: RY + f / 120 * Math.PI * 2, clip: [z ? 'z_idle' : 's_idle', f, true] }); setCam(0, 0, 2.4 * 1.75, 1.0, { still: true }); } };
  }
  if (cat === 'modelo' && nome.startsWith('cabelo_')) {
    const C = await import('./extra/cabelos.js'); await C.prepararCabelos(); await clip('s_idle');
    const malha = nome.slice(7), cor = '#4a2e1a';
    let sx = null, est = null, bar = null;
    for (const s of ['M', 'F']) for (const [e, v] of Object.entries(C.CABELOS[s] || {})) if (!est && v.malha === malha) { sx = s; est = e; }
    if (!est) for (const [e, v] of Object.entries(C.BARBAS)) if (v.malha === malha) { bar = e; sx = 'M'; }
    if (!est && !bar) return null;
    const h = C.tingir(PZ.humanPZ({ sex: sx, skin: sx === 'M' ? 'malebody02' : 'femalebody01', layers: [['tshirt_white', '#d9d4c5'], ['clothingjeanstint', '#3d5f96'], 'brownshoes'],
      ...(est ? C.cabelo(sx, est, cor) : C.cabelo('M', 'CrewCut', cor)), ...(bar ? C.barba(bar, cor) : {}), seed: 3, hd: true }, scene));
    return { FR: 120, render: f => { light('day'); limpa(); pose(h, { x: 0, z: 0, ry: RY + f / 120 * Math.PI * 2, clip: ['s_idle', 0, true] }); setCam(0, 0, 1.4, 1.35, { still: true }); } };
  }
  if (cat === 'efeito' && (nome.startsWith('clarao_') || nome.startsWith('tracante_'))) {
    const FX = await import('./extra/fx.js'); await PZ.ready; await FX.pronto();
    const tr = nome.startsWith('tracante_'), chave = tr ? nome.slice(9) : 'muzzle_flash_' + nome.slice(7);
    const armas = Object.keys(FX.DADOS.armas).filter(a => FX.DADOS.armas[a][tr ? 'tracante' : 'clarao'] === chave).sort();
    if (!armas.length) return null;
    const item = armas[0], curta = /pistol|revolver|handgun/i.test(item + ' ' + FX.DADOS.armas[item].malhaArma), cl = curta ? 's_shoothg' : 's_idlesneak_shotgun';
    await clip(cl);
    const arma = FX.armaNaMao(S, item), c = arma.userData.fx.clarao, T = 20; let t = null;
    return { FR: 3 * T, render: f => { const l = f % T; light('dark'); limpa(); S.g.visible = true;
      pose(S, { x: 0, z: 0, ry: RY, clip: [cl, curta ? l : 0, false] }); soS(); arma.visible = true; PZ.apoiar(S, 0); PZ.sync(S);
      FX.disparo(arma, l, { tiro: Math.floor(f / T), luz: 1 });
      const v = FX.bocaNoMundo(c);
      if (tr) { if (!t) { t = FX.tracante(chave, v, v.clone().addScaledVector(FX.direcaoNoMundo(c), 8)); scene.add(t.g); } t.atualizar(l); setCam(.6, .6, 4.2, 1.0, { still: true }); }
      else setCam(v.x, v.z, 1.6, v.y, { still: true }); } };
  }
  if (cat === 'zumbi' && nome.startsWith('traje_')) {
    const ZT = await import('./extra/zumbis.js'), k = ZT.TRAJES.find(x => x.toLowerCase() === nome.slice(6));
    if (!k) return null;
    const h = await ZT.zumbiDoTraje(k, scene);
    return { FR: 1, render: () => { light('day'); limpa(); pose(h, { x: 0, z: 0, ry: RY }); setCam(0, 0, 3.2, 1.0, { still: true }); } };
  }
  return null;
}

// ---------- efeitos de arma (17/12): fora do frentes15 para não mudar a versão dos outros itens dele (o bloco inteiro entra no hash) ----------
//   efeito.clarao_<chave> / efeito.tracante_<calibre> -> arma do jogo na mão (malhas de mão: assets/pz/armas_mao.js, FX.carregarArmasMao), atirando à noite
//     sem arma da B42 que use o efeito (muzzle_flash_m14, _sniper_rifle, bullets_223): só o efeito, sem inventar a arma
//   efeito.marca_sangue_arma -> BloodOverlayWeapon pintado na arma (marcas.marcarArma, como o EquippedTextureCreator do jogo), não no corpo
export async function efeitoArma(cat, nome) {
  const PALCO = [...scene.children], CH = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshLambertMaterial({ color: '#68794d' }));
  CH.rotation.x = -Math.PI / 2; CH.position.y = -.001; CH.receiveShadow = true; scene.add(CH);
  const limpa = () => { for (const c of PALCO) if (!c.isLight) c.visible = false; S.g.visible = false; Z.forEach(z => z.g.visible = false); CH.visible = true; };
  if (nome === 'marca_sangue_arma') {   // Pé de Cabra (metal azul do jogo: o sangue aparece) girando
    const M = await import('./extra/marcas.js'); await M.carregarMarcas('sangue');
    const me = M.marcarArma(PZ.propMesh('w_crowbar', 'w_crowbar'), 'sangue.arma', { nivel: 1 }), a = new THREE.Group(); a.add(me); scene.add(a);
    a.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(a); a.position.y = 1 - (bb.min.y + bb.max.y) / 2;
    return { FR: 120, render: f => { light('day'); limpa(); a.rotation.y = RY + f / 120 * Math.PI * 2; setCam(0, 0, .9, 1.0, { still: true }); } };
  }
  const FX = await import('./extra/fx.js'); await PZ.ready; await FX.pronto(); await FX.carregarArmasMao();
  const tr = nome.startsWith('tracante_'), chave = tr ? nome.slice(9) : 'muzzle_flash_' + nome.slice(7), T = 20;
  // a arma que dá nome ao efeito vem primeiro (clarao_revolver -> Revolver, não L92_Carbine); empate: ordem alfabética
  const sem = x => x.toLowerCase().replace(/_/g, ''), dona = a => sem(chave).includes(sem(a));
  const armas = Object.keys(FX.DADOS.armas).filter(a => FX.DADOS.armas[a][tr ? 'tracante' : 'clarao'] === chave).sort((a, b) => dona(b) - dona(a) || a.localeCompare(b));
  if (!armas.length) {
    if (!(tr ? FX.DADOS.tracantes[chave] : FX.DADOS.clarao[chave])) return null;
    const de = new THREE.Vector3(-2, 1.2, 0);
    if (!tr) { const c = FX.claraoDoJogo(chave); c.position.copy(de); scene.add(c);
      return { FR: 3 * T, render: f => { light('dark'); limpa(); FX.disparo(c, f % T, { tiro: Math.floor(f / T), luz: 1 }); const v = FX.bocaNoMundo(c); setCam(v.x, v.z, 1.6, v.y, { still: true }); } }; }
    // sem a arma o traçante (15 ladrilhos por quadro: 1 quadro na tela) some sem deixar nada à vista: aqui em câmera lenta (1/8)
    const t = FX.tracante(chave, de, de.clone().add(new THREE.Vector3(8, 0, 0))); scene.add(t.g);
    return { FR: 3 * T, render: f => { light('dark'); limpa(); t.atualizar((f % T) / 8); setCam(1, 0, 4.2, 1.2, { still: true }); } };
  }
  const item = armas[0], curta = /pistol|revolver|handgun/i.test(item + ' ' + FX.DADOS.armas[item].malhaArma), cl = curta ? 's_shoothg' : 's_idlesneak_shotgun';
  if (!PZ.CLIPS.includes(cl)) await PZ.addClips(cl).catch(() => {});
  const arma = FX.armaNaMao(S, item), c = arma.userData.fx.clarao; let t = null;
  return { FR: 3 * T, render: f => { const l = f % T; light('dark'); limpa(); S.g.visible = true;
    pose(S, { x: 0, z: 0, ry: RY, clip: [cl, curta ? l : 0, false] }); soS(); arma.visible = true; PZ.apoiar(S, 0); PZ.sync(S);
    FX.disparo(arma, l, { tiro: Math.floor(f / T), luz: 1 });
    const v = FX.bocaNoMundo(c);
    if (tr) { if (!t) { t = FX.tracante(chave, v, v.clone().addScaledVector(FX.direcaoNoMundo(c), 8)); scene.add(t.g); } t.atualizar(l); setCam(.6, .6, 4.2, 1.0, { still: true }); }
    else setCam(v.x, v.z, 1.6, v.y, { still: true }); } };
}

export async function efeitoTracante(nome) {
  // traçante de lado e em câmera lenta (1/40): de frente para a câmera e com 1 quadro na tela, a prévia parecia vazia (Jose; 23/12). Fora do efeitoArma: o bloco dele entra no hash dos clarões
  const FX = await import('./extra/fx.js'); await PZ.ready; await FX.pronto(); await FX.carregarArmasMao();
  const k = nome.slice(9), T = 20, item = Object.keys(FX.DADOS.armas).filter(a => FX.DADOS.armas[a].tracante === k).sort((a, b) => a.localeCompare(b))[0];
  const PALCO = [...scene.children], CH = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshLambertMaterial({ color: '#68794d' }));
  CH.rotation.x = -Math.PI / 2; CH.position.y = -.001; CH.receiveShadow = true; scene.add(CH);
  if (!item) {   // nenhuma arma do jogo usa este calibre: só o risco
    if (!FX.DADOS.tracantes[k]) return null;
    const de = new THREE.Vector3(-.4, 1.2, .4), t = FX.tracante(k, de, de.clone().add(new THREE.Vector3(5.6, 0, -5.6))); scene.add(t.g);
    return { FR: 3 * T, render: f => { light('dark'); PALCO.forEach(o => { if (!o.isLight) o.visible = false; }); soS(); S.g.visible = false; CH.visible = true; t.atualizar((f % T) / 40); setCam(.62, -.62, 5.2, 1.0, { still: true }); } }; }
  const curta = /pistol|revolver|handgun/i.test(item + ' ' + FX.DADOS.armas[item].malhaArma), cl = curta ? 's_shoothg' : 's_idlesneak_shotgun';
  if (!PZ.CLIPS.includes(cl)) await PZ.addClips(cl).catch(() => {});
  const arma = FX.armaNaMao(S, item), c = arma.userData.fx.clarao; let t = null;
  return { FR: 3 * T, render: f => { const l = f % T; light('dark'); PALCO.forEach(o => { if (!o.isLight) o.visible = false; }); soS(); S.g.visible = CH.visible = true;
    pose(S, { x: 0, z: 0, ry: Math.PI * .75, clip: [cl, curta ? l : 0, false] }); arma.visible = true; PZ.apoiar(S, 0); PZ.sync(S);
    FX.disparo(arma, l, { tiro: Math.floor(f / T), luz: 1 }); const v = FX.bocaNoMundo(c);
    if (!t) { t = FX.tracante(k, v, v.clone().addScaledVector(FX.direcaoNoMundo(c), 8)); scene.add(t.g); }
    t.atualizar(l / 40); setCam(.62, -.62, 5.2, 1.0, { still: true }); } };
}

export function montar(cat, nome) {
  if (cat === 'efeito' && nome.startsWith('tracante_')) return efeitoTracante(nome);
  if (cat === 'efeito' && (/^(clarao|tracante)_/.test(nome) || nome === 'marca_sangue_arma')) return efeitoArma(cat, nome);
  if ((cat === 'efeito' && /^(marca|clarao|tracante)_/.test(nome)) || (cat === 'modelo' && nome.startsWith('cabelo_')) || (cat === 'zumbi' && nome.startsWith('traje_'))) return frentes15(cat, nome);
  if (cat === 'modelo' && nome === 'tacklebox') return caixaPesca();
  if (cat === 'animacao' && nome === 'cow_onhook') return ganchoVaca();
  if (cat === 'cenario' && nome.startsWith('sprites_')) return familia(nome.slice(8));
  if (cat === 'cenario' && nome.startsWith('porta_')) return portaPrev(nome);
  if (cat === 'animacao' && /_onhook$/.test(nome)) return ganchoBicho(nome);
  if (cat === 'cenario') return cenario(nome);
  if (cat === 'objeto') return LUGAR_NOVO.test(nome) || CEN.PECAS_JOGO[nome] ? pecaDeLugar(nome) : objeto(nome);
  if (cat === 'clima' && CLIMA2.includes(nome)) return clima2(nome);   // vento, tempestade, incêndio do jogo (extra/clima2.js)
  if (cat === 'clima') return clima(nome);
  if (cat === 'acao') return acao(nome);
  if (cat === 'efeito') return efeito(nome);
  if (cat === 'movel' && nome.startsWith('iso_')) return isoPrev(nome);
  if (cat === 'movel') return movel(nome);
  if (cat === 'tela') return tela(nome);
  if (cat === 'vegetacao') return previaVegetacao(nome);
  if (cat === 'textura' && /_faded$/.test(nome)) return texturaSobreAsfalto(nome);
  if (cat === 'textura') return textura(nome);
  return null;
}
// ---------- texturas de cenário do jogo (texturas.js): imagem parada, luz do dia, câmera dos vídeos ----------
// chão: os sprites do grupo sorteados por ladrilho num plano 11×11 (como o C.chao dos lugares); parede/telhado: as peças em pé lado a lado (6 por fila)
function textura(nome) {
  const T = TEXTURAS[nome]; if (!T) return null; const C = cena(LX, LZ), p = C.at(0, 0), lista = spritesDe(T);
  if (T.tipo === 'chao') { C.chao(lista, -5, -5, 5, 5, { seed: 7 });
    return { FR: 1, render: () => { soZ(); light('day'); CEN.clima('', 0); CEN.tileLuz('#ffffff'); C.show(); CEN.camOn(CAM, p.x, p.z, 7, .5, 0); } }; }
  const COL = 6, LIN = Math.ceil(lista.length / COL);
  lista.forEach((n, k) => { const c = k % COL - (COL - 1) / 2, r = Math.floor(k / COL) - (LIN - 1) / 2; C.placa(n, c + 4.1 * r, -c + 4.1 * r); });
  return { FR: 1, render: () => { soZ(); light('day'); CEN.clima('', 0); CEN.tileLuz('#ffffff'); C.show(); CEN.camOn(CAM, p.x, p.z, Math.max(15.5, LIN * 3 + 3), .5, 1.2); } };
}
// faixa de rua apagada (revisão 14/12, Jose: prévia vazia): a marca do jogo é meio transparente (40%) e feita para ir por cima do asfalto;
// sozinha some no fundo. Prévia = asfalto do jogo (PISO.asfalto) e as peças da faixa por cima, mesma luz e câmera das outras texturas de chão
function texturaSobreAsfalto(nome) {
  const T = TEXTURAS[nome]; if (!T) return null; const C = cena(LX, LZ), p = C.at(0, 0);
  C.chao(CEN.PISO.asfalto, -5, -5, 5, 5, { seed: 7 }); C.chao(spritesDe(T), -5, -5, 5, 5, { seed: 7, y: .02, op: 1 });
  return { FR: 1, render: () => { soZ(); light('day'); CEN.clima('', 0); CEN.tileLuz('#ffffff'); C.show(); CEN.camOn(CAM, p.x, p.z, 7, .5, 0); } };
}
// ---------- móveis, eletrodomésticos e construções: sprite do jogo numa caixa 3D (regra 14), no ladrilho, câmera dos vídeos ----------
// móvel de 2 ladrilhos no jogo (SpriteGridPos): a outra metade vai ao lado, senão a prévia mostra meia peça (revisão 09/12, mesa)
const PAR_MOVEL = { furniture_tables_high_01_8: ['furniture_tables_high_01_9', 1, 0] };
function movelManual(nome) {
  const C = cena(LX, LZ), par = PAR_MOVEL[nome], p = C.at(par ? par[1] / 2 : 0, par ? par[2] / 2 : 0); C.chao(CEN.PISO.madeira, -3, -3, 3, 3);
  if (par) C.junto([[nome, 0, 0], par], 0, 0); else C.obj(nome, 0, 0, { w: .9, d: .9 });
  return { FR: 30, render: () => { soZ(); CEN.tileLuz('#ffffff'); C.show(); CEN.camOn(CAM, p.x, p.z, par ? 4.6 : 3.6, .5); } };
}
// ---------- portas 3D do jogo (PZ.porta; 10/12): a folha original abre e fecha na dobradiça, num piso de madeira, câmera dos vídeos ----------
async function portaPrev(nome) {
  const k = nome.slice(6); if (k.startsWith('cerca_')) await PZ.loadIso(); else if (!PZ.PORTAS_3D.includes(k)) return null;
  const C = cena(LX, LZ), p = C.at(0, 0); C.chao(k.startsWith('cerca_') ? CEN.PISO.grama : CEN.PISO.madeira, -3, -3, 3, 3);
  const P = PZ.porta(k); P.position.set(p.x + .5, 0, p.z); scene.add(P);
  return { FR: 90, render: f => { soZ(); light('day'); CEN.tileLuz('#ffffff'); C.show(); P.userData.abrir(-1.45 * Math.sin(Math.PI * Math.min(1, f / 80)));
    CEN.camOn(CAM, p.x + .5, p.z, k.startsWith('cerca_') ? 5.4 : 3.4, .6); } };
}
// objeto 3D parado do jogo (PZ.objetoIso; isoobjetos.js): no piso de madeira, girando devagar para mostrar os lados
async function isoPrev(nome) {
  await PZ.loadIso(); const k = nome.slice(4); if (!PZ.ISO_OBJETOS.includes(k)) return null;
  const C = cena(LX, LZ), p = C.at(0, 0); C.chao(CEN.PISO.madeira, -3, -3, 3, 3);
  const O = PZ.objetoIso(k); O.position.set(p.x + .5, 0, p.z + .5); scene.add(O);
  return { FR: 90, render: f => { soZ(); light('day'); CEN.tileLuz('#ffffff'); C.show(); O.rotation.y = f / 90 * Math.PI * 2; CEN.camOn(CAM, p.x + .5, p.z + .5, 3.2, .5); } };
}
// ---------- sprites do jogo por família (09/12): todas as peças de assets/tiles da família, cada uma como o jogo desenha
// (piso no chão, parede/janela/porta na borda N ou W, o resto em pé), em grade, com o nome embaixo; a câmera dos vídeos desce pela grade.
const FAM_COLS = { arvores: 2 }, FAM_ESP = { arvores: 4 };
function familia(nome) {
  const L = FAM[nome]; if (!L) return null;
  const cols = FAM_COLS[nome] || 3, s = FAM_ESP[nome] || 2, rows = Math.ceil(L.length / cols), C = cena(800, 800);
  const pos = L.map((_, k) => { const c = k % cols, r = Math.floor(k / cols); return [s * (c + r), s * (r - c)]; });   // direita na tela = +x −z; para baixo = +x +z
  const FORA = ['arvores', 'plantas', 'horta', 'rua', 'acampamento', 'lugares', 'construcao'];   // chão de fundo: grama lá fora, madeira dentro de casa (pisos: sem fundo)
  if (nome !== 'pisos') C.chao(FORA.includes(nome) ? CEN.PISO.grama : CEN.PISO.madeira, -2, -s * (cols - 1) - 2, s * (cols + rows - 2) + 2, s * (rows - 1) + 2);
  L.forEach(([n, t], k) => { const [i, j] = pos[k]; if (t === 'piso') C.chao(n, i, j, i, j); else if (t === 'N' || t === 'W') C.parede(t, n, i, j); else C.placa(n, i, j); });
  const D = document.getElementById('gl'), box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:5;font:600 17px/1.15 monospace;color:#fff'; D.parentNode.appendChild(box);
  const tag = L.map(([n]) => { const e = document.createElement('div'); e.textContent = n; e.style.cssText = 'position:absolute;transform:translate(-50%,0);background:rgba(0,0,0,.62);padding:2px 6px;border-radius:4px;white-space:nowrap'; box.appendChild(e); return e; });
  const v = new THREE.Vector3(), alto = s * cols * 1.414 / (.86 * .5625) * 1.12, P = 25, FR = Math.max(90, P * 2 + rows * 24);
  return { FR, render: f => { soZ(); light('day'); CEN.tileLuz('#ffffff'); C.show();
    const t = Math.min(1, Math.max(0, (f - P) / (FR - 2 * P))), r0 = Math.min(rows - 1, 2.2), rr = r0 + t * Math.max(0, rows - 1 - 2 * r0);
    const cc = (cols - 1) / 2, p = C.at(s * (cc + rr), s * (rr - cc)); CEN.camOn(CAM, p.x, p.z, alto, .5); cam.updateMatrixWorld();
    tag.forEach((e, k) => { const q = C.at(...pos[k]); v.set(q.x + .5, 0, q.z + .5).project(cam); e.style.left = ((v.x + 1) / 2 * 1080).toFixed(0) + 'px'; e.style.top = ((1 - v.y) / 2 * 1920 + 6).toFixed(0) + 'px'; e.style.display = Math.abs(v.y) < 1.05 ? '' : 'none'; }); } };
}
// ---------- móveis, eletrodomésticos, construções, portas, janelas e escadas: sprite do jogo numa caixa 3D (regra 14), no ladrilho, câmera dos vídeos ----------
// Objeto de assets/tiles/moveis.js (gerado de newtiledefinitions do jogo). Multi-ladrilho (SpriteGridPos: cama, mesa grande) = 1 caixa por ladrilho,
// encostadas; cama/sofá = assento (o personagem senta/deita por cima); peça de parede (borda: porta, janela, cortina, quadro) = parede() na borda certa,
// com a parede do jogo atrás; porta com malha .glb no jogo = porta 3D abrindo e fechando com a animação do jogo (portas3d.js); janela = estados do jogo
// (fechada, aberta, quebrada, sem vidro); escada = 3 ladrilhos subindo (stairsB/M/T). Os 25 itens antigos (orient.js) mostram o próprio sprite.
const PAREDE_JOGO = { W: ['walls_interior_house_01_36', 'walls_interior_house_01_46', 'walls_interior_house_01_44'],   // lisa, vão de porta, vão de janela
  N: ['walls_interior_house_01_37', 'walls_interior_house_01_47', 'walls_interior_house_01_45'] };
const pecas = v => typeof v === 'string' ? [[v, 0, 0]] : v.map(x => Array.isArray(x) ? x : [x, 0, 0]);
// porta aberta sem malha no jogo (revisão 14/12, Jose: "a porta está sumindo ao abrir"): o sprite aberto do jogo é a folha girada, desenhada
// fora da borda W; projetada na parede W ela era cortada e sumia. Vai inteira, como o jogo desenha (C.junto, mesmo ladrilho)
function portaAberta(C, n) { return C.junto([[n, 0, 0]], 0, 0); }
// revisão 14/12 (Bruno: "linha branca na junção das texturas"): peças vizinhas de um objeto plano (quadro/toldo de 2+ ladrilhos na parede,
// tapete) viram 1 textura só (C.junto, o desenho do jogo inteiro, como no portão de garagem); a parede atrás vai com o encaixe (sem emenda).
// Regra para todo o catálogo: nada de uma peça por ladrilho lado a lado quando o objeto é um desenho só. Mesma regra no catalogo.py (junta_prev).
function pecasJuntas(C, ps, b) {
  if (ps.some(p => p[3])) return false;   // peça no andar de cima (SpriteGridPos x,y,1): segue peça a peça
  const L = ps.map(([n]) => b[n]), parede = (L[0] === 'W' || L[0] === 'N') && L.every(l => l === L[0]), tapete = !L.some(Boolean) && /^floors_rugs/.test(ps[0][0]);
  if (!parede && !tapete) return false;
  if (parede) ps.forEach(([, x, y]) => C.parede(L[0], PAREDE_JOGO[L[0]][0], x, y, { encaixe: true }));
  C.junto(ps.map(([n, x, y]) => [n, x, y]), 0, 0); return true;
}
function movelJogo(nome, x0 = LX, z0 = LZ, raio = 4) {   // x0/z0/raio: centro e tamanho do chão
  const C = cena(x0, z0); let FR = 30, anima = () => {}, ci = 0, cj = 0, h = 3.6;
  const ach = MOVEIS[nome] ? { obj: MOVEIS[nome], dir: ['S', 'E', 'W', 'N', '-'].find(d => MOVEIS[nome].d[d]) } : movelDe(nome);
  const o = ach && ach.obj, dir = ach ? ach.dir : '-';
  const fora = o && (o.tipo === 'porta' && /fences|garage/.test(nome)), chao = fora ? CEN.PISO.grama : CEN.PISO.madeira;
  C.chao(chao, -raio, -raio, raio, raio);
  if (!o) { C.obj(nome, 0, 0, { w: .9, d: .9 }); }
  else if (o.garagem) {   // portão de garagem: as 3 peças do jogo (GarageDoor 1/2/3) lado a lado na parede W; fechado e aberto (4/5/6)
    // revisão 14/12 (Jose: "dá para ver a costura entre as partes"): as 3 peças viram 1 desenho só (C.junto, como o jogo desenha), sem fresta
    const lado = l => { const ps = pecas(l); return [C.junto(ps.map(([n, , j]) => [n, 0, ps.length - 2 - j]), 0, 0)]; };
    const f3 = o.m3d && Array.isArray(o.m3d.W) ? o.m3d.W.filter(([, m]) => temPorta3d(m)) : [];
    h = 7; ci = -.6;
    if (f3.length) {   // portão duplo com as folhas 3D do jogo: cada folha na sua peça, abre (Open) e fecha (Close) junto
      const n = pecas(o.d.W).length, o0 = C.at(0, 0);
      const PS = f3.map(([q, m]) => { const P = porta3d(m), a = C.at(0, n - 2 - q); P.g.position.x += a.x - o0.x; P.g.position.z += a.z - o0.z; C.G.add(P.g); return P; });
      const TF = Math.round(Math.max(...PS.map(P => P.dur('Close'))) * 30) || 14;
      FR = 120; anima = f => PS.forEach(P => f < 12 ? P.set('Open', 0) : f < 70 ? P.set('Open', (f - 12) / 30) : P.set('Close', Math.min(TF, f - 70) / 30));
    } else {
    const fe = lado(o.d.W), ab = o.ab && o.ab.W && !o.duplo ? lado(o.ab.W) : [];   // duplo sem 3D: folha aberta do jogo fica fora do ladrilho (só o fechado)
    if (ab.length) { FR = 90; anima = f => { fe.forEach(m => { m.visible = f < 45; }); ab.forEach(m => { m.visible = f >= 45; }); }; }
    }
  }
  else if (o.tipo === 'porta' || o.tipo === 'janela') {
    const W = PAREDE_JOGO.W, spr = o.d.W, m3 = o.m3d && temPorta3d(o.m3d.W) && o.m3d.W;
    if (!fora) for (let j = -1; j <= 1; j++) C.parede('W', j ? W[0] : W[o.tipo === 'porta' ? 1 : 2], 0, j);
    h = 4.6; ci = .4;
    if (o.tipo === 'porta' && m3) {   // porta 3D do jogo: fechada, abre (Open), aberta, fecha (Close)
      const P = porta3d(m3); C.G.add(P.g); const T0 = 12, TF = Math.round(P.dur('Close') * 30) || 14;
      FR = 120; anima = f => f < T0 ? P.set('Open', 0) : f < 70 ? P.set('Open', (f - T0) / 30) : P.set('Close', Math.min(TF, f - 70) / 30);
    } else if (o.tipo === 'porta') {   // sem malha no jogo: sprite fechado e o aberto (+2 do conjunto)
      const fe = C.parede('W', spr, 0, 0, { off: .02 }), ab = o.ab && o.ab.W && portaAberta(C, o.ab.W);
      if (ab) { FR = 90; anima = f => { fe.visible = f < 45; ab.visible = f >= 45; }; }
    } else {   // janela: os estados do jogo (OpenTileOffset, SmashedTileOffset, GlassRemovedOffset), 30 quadros cada
      const est = [spr, ...['aberta', 'quebrada', 'semvidro'].map(k => o.est && o.est[k] && o.est[k].W).filter(Boolean)].map(n => C.parede('W', n, 0, 0, { off: .02 }));
      if (o.cima) {   // janela alta: a parte de cima no andar de cima (SpriteGridPos x,y,1 do jogo), com os mesmos estados quando o jogo tem
        const cs = [o.cima.W, ...['aberta', 'quebrada', 'semvidro'].map(k => o.est && o.est[k] ? (o.cima[k] || o.cima.W) : null).filter(Boolean)]
          .map(n => C.parede('W', n, 0, 0, { off: .02, y: WALL_H }));
        est.forEach((m, k) => { const c = cs[k]; m.userData.cima = c; }); h = 7.5;
      }
      FR = 30 * est.length; anima = f => est.forEach((m, k) => { m.visible = k === Math.min(est.length - 1, Math.floor(f / 30)); if (m.userData.cima) m.userData.cima.visible = m.visible; });
    }
  } else if (o.tipo === 'escada') {   // stairsB/M/T: base a leste, topo a oeste (W) / base ao sul, topo ao norte (N)
    const [b, m, t] = o.d.W; [[t, -1], [m, 0], [b, 1]].forEach(([n, i]) => C.obj(n, i, 0, { w: 1, d: 1 })); h = 6; cj = 0;
  } else {
    const ps = pecas(o.d[dir]), b = o.b || {}, mi = Math.min(...ps.map(p => p[1])), mj = Math.min(...ps.map(p => p[2]));
    const xs = ps.map(p => p[1]), zs = ps.map(p => p[2]), multi = ps.length > 1;
    ci = (Math.min(...xs) + Math.max(...xs)) / 2; cj = (Math.min(...zs) + Math.max(...zs)) / 2;
    h = 3.6 + 1.3 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs));
    const cabeceira = p => o.senta && ((dir === 'S' && p[2] === mj) || (dir === 'E' && p[1] === mi));
    let hs = .5;
    if (multi && pecasJuntas(C, ps, b)) ps.length = 0;   // peças planas de um objeto: 1 textura só (abaixo)
    if (o.cama) { const pe = ps.filter(p => !cabeceira(p)); pe.forEach(([n, x, y]) => { hs = C.obj(n, x, y, { w: 1, d: 1 }).userData.h; }); }
    for (const p of ps) { const [n, x, y] = p, bb = b[n];
      if (bb) {   // peça de parede: na borda do desenho, com a parede do jogo atrás (cortina: com a janela do jogo)
        if (bb === 'W' || bb === 'N') { const cort = /curtain/.test(n);
          C.parede(bb, PAREDE_JOGO[bb][cort ? 2 : 0], x, y); if (cort) C.parede(bb, bb === 'W' ? 'fixtures_windows_01_16' : 'fixtures_windows_01_17', x, y, { off: .02 });
          if (NO_PISO.test(n)) C.obj(n, x, y); else C.parede(bb, n, x, y, { off: cort ? .035 : .02 }); h = Math.max(h, 4.4); }
        else C.parede(bb === 'E' ? 'W' : 'N', n, x, y, { off: .98 });
      } else if (o.cama && !cabeceira(p)) continue;
      else if (o.senta && (dir === 'S' || dir === 'E') && (!o.cama || cabeceira(p)))
        C.assento(n, x, y, { encosto: dir === 'S' ? 'N' : 'W', hs: o.cama ? hs : .5, ...(multi ? { w: 1, d: 1 } : {}) });
      else if (o.g === 'luz' && !multi) C.placa(n, x, y, { fz: .2, solida: true });   // abajur/luminária: sprite inteiro (como no quarto)
      else C.obj(n, x, y, multi ? { w: 1, d: 1 } : { w: .9, d: .9 }); }
  }
  const p = C.at(ci, cj);
  return { FR, C, p, h, anima, render: f => { soZ(); CEN.tileLuz('#ffffff'); C.show(); anima(f); CEN.camOn(CAM, p.x, p.z, h, .5); } };
}
// móvel que encosta na parede mas fica no chão (vaso, pia de coluna, armário): colado no plano da parede saía cortado ao meio (Jose, 'peça pela metade'; 23/12)
const NO_PISO = /^(fixtures_bathroom_01_[0-7]|fixtures_sinks_01_(12|13|28|29)|furniture_storage_02_(3[2-9]|4[0-7])|location_restaurant_spiffos_03_(3[2-9]|4[0-5])|location_restaurant_pileocrepe_01_[45])$/;
// os itens do orient.js (já revisados) mantêm a prévia deles; os objetos de moveis.js usam movelJogo
// mesa de piquenique (Jose: "junção de texturas com listra"; 23/12): peça única em 3D, girando
function mesaInteira(nome) {
  const C = cena(LX, LZ), p = C.at(0, 0); C.chao(CEN.PISO.grama, -4, -4, 4, 4, { seed: 7 }); const g = C.peca3d(nome, 0, 0), r = g.children[0]; if (r) r.position.set(0, 0, 0);
  return { FR: 90, render: f => { soZ(); light('day'); CEN.tileLuz('#ffffff'); C.show(); g.rotation.y = f / 90 * Math.PI * 2; CEN.camOn(CAM, p.x, p.z, 4.6, .5); } };
}
const movel = nome => nome === 'camping_01_9' ? mesaInteira(nome) : (!MOVEIS[nome] || ORIENT0[nome]) ? movelManual(nome) : movelJogo(nome);
// ids que têm prévia aqui (o previas_catalogo.py usa a mesma lista: manter em dia)
export const IDS = {
  clima: ['neve', 'nevada', 'manchasNeve', 'pocas', 'chuvaChao', 'rain', 'calor', 'calorOff', 'clarao', 'clima', 'coneLuz', 'luzInterior', 'neblina', 'vento', 'tempestade', 'incendio'],
  acao: ['swing', 'shove', 'stomp', 'guard', 'sit', 'slump', 'crouch', 'lean', 'hold', 'flinch', 'jolt', 'attack', 'bite', 'zdead1', 'zdead2',
    'machadoNaMao', 'inHand', 'inHandL'],
  efeito: ['hitFx', 'burst', 'puff', 'flashAt', 'swoosh', 'shake', 'fire', 'luz_fogueira', 'luz_lareira', 'luz_lanterna', 'luz_lampiao', 'luz_vela', 'luz_isqueiro', 'luzDinamica'],
  cenario: ['raio', 'sprites_paredes', 'sprites_pisos', 'sprites_portasJanelas', 'sprites_moveis', 'sprites_casa', 'sprites_arvores', 'sprites_plantas', 'sprites_horta',
    'sprites_academia', 'sprites_construcao', 'sprites_acampamento', 'sprites_rua', 'sprites_lugares', 'porta_banheiro', 'porta_banheiro_w', 'porta_baixa', 'porta_baixa_w', 'porta_casa_d', 'porta_casa_d_w', 'porta_casa_e', 'porta_casa_e_w', 'porta_casa_se', 'porta_madeira', 'porta_madeira_w',
    'porta_cerca_0', 'porta_cerca_1', 'porta_cerca_4', 'porta_cerca_5', 'porta_cerca_8', 'porta_cerca_9', 'porta_cerca_12', 'porta_cerca_13', 'porta_cerca_16', 'porta_cerca_17', 'porta_cerca_20', 'porta_cerca_21', 'porta_cerca_24', 'porta_cerca_25', 'porta_cerca_28', 'porta_cerca_29', 'porta_cerca_33', 'porta_cerca_34', 'porta_cerca_40', 'porta_cerca_43', 'porta_cerca_49', 'porta_cerca_50', 'porta_cerca_56', 'porta_cerca_59', 'porta_cerca_65', 'porta_cerca_66', 'porta_cerca_72', 'porta_cerca_75', 'porta_cerca_81', 'porta_cerca_82', 'porta_cerca_88', 'porta_cerca_91', 'porta_cerca_97', 'porta_cerca_98', 'porta_cerca_104', 'porta_cerca_107', 'porta_cerca_128', 'porta_cerca_129'],   // portas e portões 3D do jogo (add_portas.py; manter = PZ.PORTAS_3D + cerca_*)   // 09/12: sprites do jogo por família (assets/tiles/familias.js)   // revisão 07/12: casaFora, cercado, house, stream, river e tiles saíram do catálogo (ruído)
  tela: ['moodle', 'item'],   // 09/12: moodles do HUD (moodle.js)
  objeto: ['collector', 'pot', 'bottle', 'tubWater', 'itPlanks', 'itBags', 'arvore', 'ARBUSTO', 'arbustoFruta', 'COLCHAO',
    'cocho_comida', 'cocho_agua', 'porteira_ferro', 'galinheiro', 'abrigo_animal', 'fogueira', 'lenha_empilhada', 'placa_pare', 'placa_curva', 'poste_rua', 'caixa_correio', 'caixa_correio_azul', 'hidrante', 'cone_transito', 'barril_transito', 'barreira_concreto', 'bueiro', 'faixa_rua_1', 'faixa_rua_2', 'faixa_rua_3', 'faixa_rua_4', 'faixa_rua_5', 'faixa_rua_6', 'faixa_rua_7'],
};

// peças dos lugares novos (15/12): a mesma função que monta o cenário, 1 ou 2 ladrilhos, câmera do jogo.
// No fim do arquivo de propósito: o código de objeto() entra no hash de outros itens.
const LUGAR_NOVO = /^cocho_|^porteira_ferro$/;
async function pecaDeLugar(nome) {
  const C = cena(LX, LZ), p = C.at(0, 0), rua = nome.startsWith('faixa_rua') || nome === 'bueiro';
  C.chao(rua ? CEN.PISO.asfalto : CEN.PISO.grama, -4, -4, 4, 4, { seed: 7 });
  const m3 = CEN.PECAS_3D[nome] && CEN.peca3d(C, nome, nome.startsWith('cocho_') || nome === 'galinheiro' ? .5 : 0, nome === 'galinheiro' ? .5 : 0);   // peça em 3D: gira para mostrar os lados
  if (nome === 'porteira_ferro') { const j = window.__JOGO; window.__JOGO = true; CEN.porteiraFerro(C, -1, 0, true); window.__JOGO = j; }   // a porteira inteira do jogo (4 peças)
  else if (!m3 && nome.startsWith('cocho_')) CEN.cochoCheio(C, 0, 0, nome === 'cocho_agua', true);
  else if (!m3) CEN.pecaDoJogo(C, nome, 0, 0);
  const fogo = nome === 'fogueira' ? (await import('./extra/clima2.js')).chama(0) : null; if (fogo) { C.G.add(fogo.m); fogo.em(0, .4, 0); }   // a chama do jogo por cima da brasa
  const alto = { poste_rua: [8.5, .72], galinheiro: [5.6, .5], porteira_ferro: [6.4, .5], cocho_comida: [4.6, .5], cocho_agua: [4.6, .5], abrigo_animal: [4.6, .5], placa_pare: [4.6, .62], placa_curva: [4.6, .62] }[nome] || [3.6, .5];
  const dx = /^cocho_|^porteira_|^galinheiro$/.test(nome) ? .5 : 0, dz = nome === 'galinheiro' ? .5 : nome === 'porteira_ferro' ? -.5 : 0;   // porteira: na borda norte
  return { FR: 60, render: f => { soZ(); CEN.tileLuz('#ffffff'); C.show(); if (fogo) fogo.set(f); if (m3) m3.rotation.y = f / 60 * Math.PI * 2; CEN.camOn(CAM, p.x + dx, p.z + dz, alto[0], alto[1]); } };
}

// vento, tempestade e incêndio do jogo (extra/clima2.js, add_clima.py; 18/12): o mesmo lugar das prévias de clima, 5 s.
// No fim do arquivo de propósito: código só destes 3 itens (entra no hash deles).
const CLIMA2 = ['vento', 'tempestade', 'incendio'];
async function clima2(nome) {
  const CL2 = await import('./extra/clima2.js'), R = lugar(nome === 'tempestade' ? 'chuva' : 'verao');
  // incêndio: começa no arbusto ao lado da calçada e toma o gramado e a cerca da frente da casa (ladrilhos da rua), à noite
  const fogo = nome === 'incendio' ? CL2.incendio({ C: R.L.C, i: 3, j: -4 }, { raio: 2, passo: 14, estagio: 26 }) : null;
  return { FR: 150, render: f => { light(fogo ? 'dark' : 'day'); R.show(f);
    if (nome === 'vento') CL2.vento(f, 1, { C: R.L.C });
    else if (nome === 'tempestade') CL2.tempestade(f, { C: R.L.C, at: [R.p.x, R.p.z] });
    else { CEN.tileLuz('#8a8fa6'); CEN.camOn(CAM, R.p.x + 2.5, R.p.z - 3.2, 11, .5); fogo.update(f);
      const c = fogo.centro(f); if (c) flashAt(c.x, .9, c.z, '#ff9a40', Math.min(2.4, 1.2 + .15 * c.n), 9); } } };
}
