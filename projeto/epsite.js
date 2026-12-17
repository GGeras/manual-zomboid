// ESPECIAL "Tem um lugar pra isso" — o sobrevivente do canal fala com quem assiste, num espaço vazio, ao lado de um telão 3D com as telas
// reais do site rolando (projeto/assets/site, de ferramentas/destaques/site.mjs --longa). Ok do Jose (15/12): telão 3D, vazio, voz Jhony Tygas,
// zumbi de piada. Rascunho 2 (Jose 15/12: "personagem SEMPRE dinâmico, rosto falando, câmeras melhores, tela visível, toon force"):
//  - ROSTO: o modelo do jogo não tem osso de mandíbula; a boca, a piscada e a sobrancelha são pintadas na própria textura do jogo (região do
//    rosto em malebody02, medida nas UVs da cabeça), a boca abre pelo volume da voz (out/site-voz/boca.json, gerado no epsite.sfx.py).
//  - CONVERSA: cabeça, tronco e braços gesticulam por cima das animações do jogo, no ritmo da voz (posClip do pz.js).
//  - TOON FORCE: braço que estica até o telão, pulo de susto com squash/stretch, cabeça que cresce, joinha gigante, frigideira do nada,
//    zumbi panqueca com estrelinhas, troca de roupa girando, cabeça em chamas e a mão que bate na lente no fim (4ª parede).
// Rascunho 3 (Jose 16/12: "universos/ideias fora do jogo" + "toon force mais óbvio: Luffy, O Máskara, Tom e Jerry" + "câmera recuada"):
//  - 00:18 vira CHAPOLIN: "Você não." (dedo esticado no nariz do zumbi) → gira dentro da nuvem de briga (braços e pernas pulando pra fora)
//    → pose de herói (marreta pra cima, como a foto do Jose) → gira pro zumbi e PÃ, sincronizado no áudio do Jose (martelada em 1,04 s)
//    → zumbi sanfona + panqueca → "Não aguenta a brincadeira!" (áudio do Jose, fala + claque) olhando pra câmera; na claque ele procura de onde
//    vêm as risadas e dá de ombros pra quem assiste (sabe que está num vídeo) → desvira na nuvem. Uniforme pintado na textura do jogo
//    (vermelho, short amarelo, coração com CH, capuz deixando o rosto), anteninhas, marreta, pião da transformação e olhos: cinema/toon.js (referências do Jose, 15/12).
//  - TOON: olhos saltando ("Eu vi."), apito descendo + boing no telão, nuvem de chuva + trombone triste ("Eu conto as minhas"),
//    marreta que estica (smear) no golpe, chaleira na cabeça vermelha, lente que TRINCA quando ele bate nela no fim.
//  - Câmeras recuadas: ele e o telão sempre no quadro.
// Rascunho 4 (Jose 16/12): olha pra câmera (olha()); mão FECHADA no cabo (rádio em pé na boca, megafone de bocal na boca, marreta pela palma);
//   celular de verdade (cantos, aro, ilha, barra de status, reflexo); 00:43 olha bravo pro zumbi e PUXA a vinheta preta (plano vinh, persiana());
//   o zumbi vira um bloco prensado de 1 m³ no fundo (CUBO); soco carregado na lente com a tela quebrada de cinema/toon.js (TRINCA).
// Tudo do jogo e do catálogo: PZ.SOBREVIVENTE (sem mochila), zumbi do jogo, clipes do jogo, objetos do jogo (walkietalkieusarmy, clipboard,
// pencil, fryingpan, megaphone), capacete militar e colete do jogo. Planos, câmeras, falas e telas: epsite.plano.json. UMA linha do tempo (mundo(f)).
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff, hitFx, dust, shards } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { criarMarreta, criarPiao, criarOlhos, criarTelaQuebrada, criarCaraTriste, criarCaraBrava } from './cinema/toon.js';
import { ik, gira } from './empunhar.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const sino = (u, k = 1) => Math.sin(Math.PI * clamp(u)) * k;                       // 0 → 1 → 0
const mola = (q, a, w = .55, d = 7) => q < 0 ? 0 : a * Math.cos(q * w) * Math.exp(-q / d);   // balanço amortecido (toon)
const PL = window.PLANO, TEL = PL.telao;
const CUT = i => window.__CUTS[i];

// ---------- espaço vazio: some o cenário padrão do motor (rua, casas, postes); fica só o chão escuro, a luz e quem atua ----------
const ESCONDE = []; scene.children.forEach(o => { if (o === S.g || Z.some(z => z.g === o) || o.isLight || o === sun.target) return; if (o.visible) ESCONDE.push(o); });
scene.traverse(o => { if (o.isPointLight) o.userData.foraSite = true; });
const FUNDO = '#18181e';   // rascunho 3: fundo um pouco mais claro (brilho médio no padrão com as câmeras recuadas)
const CHAO = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
  g.addColorStop(0, '#3e3e46'); g.addColorStop(.35, '#28282f'); g.addColorStop(1, FUNDO); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const piso = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshLambertMaterial({ map: CHAO })); piso.rotation.x = -Math.PI / 2; piso.position.set(0, .002, -.6); piso.receiveShadow = true; scene.add(piso);
const NEVOA = new THREE.Fog(FUNDO, 9, 24);
const CONTRA = new THREE.PointLight('#c8102e', 7, 7, 1.6); CONTRA.position.set(1.4, 2.4, -2.4); scene.add(CONTRA);
const LUZ_TELA = new THREE.PointLight('#9cbcff', 0, 5, 1.4); scene.add(LUZ_TELA);
// cenário (Jose, 15/12): ferro-velho no fim da tarde, um ângulo do pátio por plano ("cen" no plano; epsite.cenario.js). ?fundo=vazio = o espaço vazio dos rascunhos 1 a 5
const LUGAR = new URLSearchParams(location.search).get('fundo') === 'vazio' ? null : await (await import('./epsite.cenario.js')).montarCenario(PL.luz);
if (LUGAR) { piso.visible = false; CONTRA.intensity = 0; }
const CENS = PL.planos.reduce((l, p) => [...l, p.cen || l[l.length - 1]], []);   // sem "cen" = o do plano anterior
const camsDe = p => p.olho ? [p.olho, p.olho2 || p.olho] : [].concat(p.dist).map(d => [.4 + p.lado, p.altura, d]);   // por onde a câmera passa (câmeras fixo e frente)
const luz = () => { if (LUGAR) { LUGAR.luz(CENS[CUR], PL.planos[CUR].luz); LUGAR.poe(CENS[CUR], camsDe(PL.planos[CUR])); scene.traverse(o => { if (o.userData.foraSite) o.intensity = 0; }); return; } scene.background.set(FUNDO); scene.fog = NEVOA; hemi.color.set('#8a90a8'); hemi.groundColor.set('#1a1a1e'); hemi.intensity = .95;
  sun.color.set('#ffd7b0'); sun.intensity = 3.0; scene.traverse(o => { if (o.userData.foraSite) o.intensity = 0; }); };

// ---------- quem atua ----------
const SX = .4;
const BARRA = 58, HC = 1688 + BARRA;   // tela do celular = barra de status + a captura do site (780 × 1688)
const [TX, TZ] = TEL.pos, TW = TEL.largura, TH = TW * HC / 780;
const ZB = Z[3];
[S, ZB].forEach(h => h.g.traverse(m => { if (m.isMesh) m.castShadow = true; }));
const B = S.pz.bones;
await PZ.addClips('s_emoteshrug');

// objetos do jogo na mão, presos ao osso da mão (relação Prop × mão do jogo)
for (const lote of ['Communications', 'Household', 'HouseholdWeapon', 'CookingWeapon', 'Tool', 'ToolWeapon']) await PZ.addModelos((await import('./assets/pz/itens/' + lote + '.js')).default);
const MAO_S = B.Bip01_Prop1.getWorldScale(new THREE.Vector3()).x;
const PEGA = { Bip01_R_Hand: [[.079, -.014, .019], [.045, -.113, -.039, .992]], Bip01_L_Hand: [[.079, .016, .024], [.998, .041, -.048, .01]] };
const naMao = (mao, nome, giro = [0, 0, 0], k = 1, desloca = [0, 0, 0]) => { const m = PZ.itemModel(nome, nome, k); m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3()); m.position.sub(c).add(V(...desloca));
  const r = new THREE.Group(); r.add(m); r.rotation.set(...giro); const g = new THREE.Group(); g.add(r); g.scale.setScalar(1 / MAO_S);
  const [t, q] = PEGA[mao], d = new THREE.Group(); d.position.set(...t); d.quaternion.set(...q).normalize(); B[mao].add(d); d.add(g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.visible = false; return g; };
const OBJ = {
  prancheta: naMao('Bip01_L_Hand', 'clipboard', [Math.PI / 2, 0, 0]),
  lapis: naMao('Bip01_R_Hand', 'pencil', [0, 0, Math.PI / 2]) };
// rádio e megafone (rascunho 4, Jose 16/12: "segurando todos os elementos errado"): ficam no MUNDO no sentido real e a mão vai até o cabo.
// Eixos medidos na malha do jogo (itemModel, escala 1): rádio deitado (antena em −x, grade em +y); megafone deitado de lado
// (boca em +z, bocal em −z, cabo pistola em +x). cabo = onde a palma fecha; bocal = ponto que encosta na boca.
const NO_MUNDO = (nome, k, cima, frente, cabo, bocal) => { const m = PZ.itemModel(nome, nome, k), g = new THREE.Group(); g.add(m); scene.add(g); g.visible = false;
  m.traverse(o => { if (o.isMesh) o.castShadow = true; }); return { g, k, cima, frente, cabo, bocal }; };
const OBJ_M = {
  radio: NO_MUNDO('walkietalkieusarmy', 1.35, V(-1, 0, 0), V(0, 1, 0), V(.052, .014, -.003), V(-.03, .028, -.003)),
  megafone: NO_MUNDO('megaphone', 2.4, V(-1, 0, 0), V(0, 0, 1), V(.045, .02, .003), V(-.031, .03, -.056)),
  // 00:48 (rascunho 5): prancheta (face +y, prendedor em +z) e lápis (ponta em −x), medidos na malha do jogo
  prancheta: NO_MUNDO('clipboard', 2.7, V(0, 0, 1), V(0, 1, 0), V(-.036, .003, -.012), V(0, .005, 0)),
  lapis: NO_MUNDO('pencil', 1.1, V(1, 0, 0), V(0, 1, 0), V(-.1, .0085, 0), V(-.123, .0085, 0)) };

// roupa de "briga do século" (troca girando): capacete militar e colete do jogo; com capacete o jogo troca o cabelo curto pelo "ShortHat"
const CAPACETE = PZ.attach(S, 'Bip01_Head', PZ.propMesh('armyhelmet', 'armyhelmet')); CAPACETE.visible = false;
const COLETE = PZ.vestir(S, 'colete', 'M_bulletvest', 'vest_bulletcamogreen', { folga: [1.06, 1.1] }); COLETE.visible = false;
const CAB = S.pz.meshes.hair, CAB_H = PZ.vestir(S, 'cabeloHat', 'M_hair_shorthat', 'f_hair_white', { tint: PZ.SOBREVIVENTE.hairColor }); CAB_H.material.polygonOffset = false; CAB_H.visible = false;

// ---------- CHAPOLIN (Jose 16/12, foto de referência): uniforme pintado na textura do corpo do jogo ----------
// textura do corpo (1024): cabeça no alto (rosto em 512,160), tronco no meio, pernas embaixo, mãos nas pontas (x < 205 e x > 819, y 478–650)
const PELE0 = S.pz.meshes.body.material.map.image;
const PELE_C = document.createElement('canvas'); PELE_C.width = PELE_C.height = PELE0.width; {
  const x = PELE_C.getContext('2d'), k = PELE0.width / 1024; x.scale(k, k);
  x.filter = 'grayscale(1) brightness(1.55) contrast(1.15)'; x.drawImage(PELE0, 0, 0, 1024, 1024); x.filter = 'none';   // dobras do tecido
  x.globalCompositeOperation = 'multiply'; x.fillStyle = '#d3121c'; x.fillRect(0, 0, 1024, 1024);
  x.globalCompositeOperation = 'source-over';
  const am = document.createElement('canvas'); am.width = am.height = 1024; const y = am.getContext('2d');   // short amarelo com a mesma dobra
  y.filter = 'grayscale(1) brightness(2.3) contrast(1.05)'; y.drawImage(PELE0, 0, 0, 1024, 1024); y.filter = 'none'; y.globalCompositeOperation = 'multiply'; y.fillStyle = '#ffc21a'; y.fillRect(0, 0, 1024, 1024);
  x.drawImage(am, 205, 566, 615, 118, 205, 566, 615, 118);
  x.save(); x.beginPath(); x.ellipse(512, 168, 55, 80, 0, 0, 7); x.rect(0, 478, 205, 175); x.rect(819, 478, 205, 175); x.clip(); x.drawImage(PELE0, 0, 0, 1024, 1024); x.restore();   // rosto e mãos
  x.save(); x.translate(512, 400); x.fillStyle = '#ffd21a'; x.strokeStyle = '#8a0a0a'; x.lineWidth = 5;   // coração amarelo com CH
  x.beginPath(); x.moveTo(0, 52); x.bezierCurveTo(-70, 8, -62, -48, -26, -48); x.bezierCurveTo(-8, -48, 0, -34, 0, -24); x.bezierCurveTo(0, -34, 8, -48, 26, -48); x.bezierCurveTo(62, -48, 70, 8, 0, 52); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#c40f18'; x.font = 'bold 44px Arial Black, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.scale(-1, 1); x.fillText('CH', 0, -6); x.restore();
  x.clearRect(0, 655, 205, 369); x.clearRect(819, 655, 205, 369); }   // saia escondida do corpo do jogo (UV dos ossos Dress) continua transparente   // UV espelhada no peito
// anteninhas (curta 3D: figurino livre, regra 17) presas no osso da cabeça
const ANTENAS = new THREE.Group(); {
  pose(S, { x: SX, z: 0, ry: 0, clip: ['s_idle', 0, true] }); PZ.apoiar(S, 0); S.g.updateMatrixWorld(true);
  const h = B.Bip01_Head.getWorldPosition(new THREE.Vector3()), top = V(h.x, h.y + .2, h.z + .02);
  const haste = new THREE.MeshLambertMaterial({ color: '#f1d27a' }), bola = new THREE.MeshLambertMaterial({ color: '#e8261c', emissive: '#5a0a05' });
  for (const sx of [-1, 1]) { const c = new THREE.CatmullRomCurve3([V(sx * .035, -.01, 0), V(sx * .07, .09, .01), V(sx * .15, .2, .03), V(sx * .21, .25, .05)]);
    const tb = new THREE.Mesh(new THREE.TubeGeometry(c, 16, .007, 6), haste), b = new THREE.Mesh(new THREE.SphereGeometry(.034, 14, 10), bola); b.position.copy(c.getPoint(1));
    const g = new THREE.Group(); g.add(tb, b); g.userData.lado = sx; ANTENAS.add(g); }
  ANTENAS.position.copy(top); ANTENAS.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(ANTENAS); B.Bip01_Head.attach(ANTENAS); ANTENAS.visible = false; }
// marreta de brinquedo do Chapolin (referência do Jose 15/12, cinema/toon.js): cabo no +Y do grupo, cabeça no alto, faces no ±Z; origem = onde a mão fecha
const MARRETA = criarMarreta({ escala: 1.5 }), MAR_L = MARRETA.userData.alcance; scene.add(MARRETA); MARRETA.visible = false;
// troca de roupa: normal | briga (capacete e colete) | chap (Chapolin)
let ROUPA = 'normal', BASE_AT = null;
const veste = r => { if (r === ROUPA) return; ROUPA = r; const ch = r === 'chap'; BASE_AT = ch ? PELE_C : BASE; PX.drawImage(BASE_AT, 0, 0); ROSTO = ''; PELE.needsUpdate = true;
  S.pz.meshes.wear0.visible = !ch; CAPACETE.visible = COLETE.visible = CAB_H.visible = r === 'briga'; CAB.visible = r === 'normal'; ANTENAS.visible = ch; };

// ---------- ROSTO: boca, piscada e sobrancelha pintadas na textura do jogo ----------
// UVs da cabeça medidas na malha (sonda 15/12): boca (512, 190), olhos (492 e 532, 139), sobrancelhas y 118–132, na textura de 1024 px
const PELE = S.pz.meshes.body.material.map, PC = PELE.image, PX = PC.getContext('2d');
const BASE = document.createElement('canvas'); BASE.width = PC.width; BASE.height = PC.height; BASE.getContext('2d').drawImage(PC, 0, 0); BASE_AT = BASE;
const kx = PC.width / 1024, RX = [456, 100, 112, 124].map(v => v * kx);     // região do rosto que é refeita a cada quadro
const cor = (x, y) => { const d = BASE.getContext('2d').getImageData(x * kx, y * kx, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
const C_PALP = cor(512, 112), C_LABIO = '#7a3b33', C_BOCA = '#2a0b0c', C_DENTE = '#e9e2d2';
const BOCA = (() => { try { const x = new XMLHttpRequest(); x.open('GET', 'out/site-voz/boca.json', false); x.send(); return JSON.parse(x.responseText); } catch (e) { console.warn('boca: sem out/site-voz/boca.json'); return {}; } })();
const FALA_T = PL.falas.map(f => [f.id, f.t]);
const volume = f => { const s = f / 30 + .04; let v = 0;                                  // 0..1, volume da voz no quadro (boca abre 1 quadro antes)
  for (const [id, t] of FALA_T) { const e = BOCA[id]; if (!e || s < t) continue; const i = (s - t) * 30, a = Math.floor(i); if (a < e.length - 1) v = Math.max(v, lerp(e[a], e[a + 1], i - a)); } return v; };
const piscar = f => { const p = f % 97, q = (f + 41) % 151; return Math.max(sino(p / 5), sino(q / 5)); };   // pisca a cada ~3 s, às vezes dupla
let ROSTO = '';
const pintaRosto = r => { const k = [r.boca, r.olho, r.sob, r.raiva, r.vermelho, r.lisa].map(v => Math.round(v * 20)).join(); if (k === ROSTO) return; ROSTO = k;
  const X = PX; X.drawImage(BASE_AT, ...RX, ...RX);
  if (r.vermelho > 0) { X.save(); X.globalCompositeOperation = 'source-atop'; X.fillStyle = `rgba(215,25,20,${.8 * r.vermelho})`; X.fillRect(...RX); X.restore(); }
  X.save(); X.scale(kx, kx);
  if (r.sob || r.raiva) { const dy = -r.sob * 6, br = BASE_AT;                                   // sobrancelha: sobe (surpresa) ou desce e fecha no meio (raiva)
    X.fillStyle = C_PALP; X.fillRect(468, 117, 88, 16);
    for (const [x0, lado] of [[468, -1], [514, 1]]) { X.save(); X.translate(x0 + 21, 125 + dy + r.raiva * 3); X.rotate(lado * -r.raiva * .35);
      X.drawImage(br, (x0) * kx, 117 * kx, 42 * kx, 16 * kx, -21, -8, 42, 16); X.restore(); } }
  if (r.lisa) { const g = X.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, C_PALP); g.addColorStop(.6, C_PALP); g.addColorStop(1, C_PALP.replace('rgb', 'rgba').replace(')', ',0)'));   // apaga a testa franzida da textura (cara triste)
    X.save(); X.translate(512, 127); X.scale(30, 17); X.fillStyle = g; X.fillRect(-1, -1, 2, 2); X.restore(); }
  if (r.olho > .05) for (const ox of [492, 532]) { X.fillStyle = C_PALP; X.beginPath(); X.ellipse(ox, 139 - 4 + 4 * r.olho, 8.5, 4.5 * r.olho + .5, 0, 0, 7); X.fill();
    X.strokeStyle = 'rgba(40,20,15,.8)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(ox - 8, 139 + 3 * r.olho - 1); X.lineTo(ox + 8, 139 + 3 * r.olho - 1); X.stroke(); }
  const a = r.boca; if (a > .04) { const w = 9 + 2.5 * a, h = .8 + 7 * a, cy = 190 + h * .35;
    X.fillStyle = C_LABIO; X.beginPath(); X.ellipse(512, cy, w + 1.6, h + 1.4, 0, 0, 7); X.fill();
    X.fillStyle = C_BOCA; X.beginPath(); X.ellipse(512, cy, w, h, 0, 0, 7); X.fill();
    if (a > .3) { X.save(); X.beginPath(); X.ellipse(512, cy, w, h, 0, 0, 7); X.clip(); X.fillStyle = C_DENTE; X.fillRect(512 - w, cy - h, w * 2, h * .45); X.restore(); } }
  X.restore(); PELE.needsUpdate = true; };

// ---------- linha do tempo (quadros globais a 30 fps; cortes de window.__CUTS) ----------
const T = {}; const linha = () => { if (T.ok) return T; PL.planos.forEach((p, i) => { T[p.marca || p.fala] = CUT(i); }); T.ok = true;
  T.desce = T[TEL.desce] + 6; T.pousa = T.desce + 16;                 // o telão cai do alto e bate no chão
  T.zEntra = T.f08 + 4; T.zPara = T.zEntra + 56; T.zPose = T.zPara + 4;
  T.encara = T.f09 + 2;                                              // "Você não.": vira pro zumbi e estica o dedo no nariz dele
  T.gira = T.chap1 + 2; T.pop = T.gira + 44;                          // nuvem de briga → Chapolin (= epsite.sfx.py)
  T.vira = T.pop + 10; T.contato = T.pop + 20; T.bate = T.contato - 4; // pose de herói, gira pro zumbi, PÃ (martelada do áudio em 1,04 s)
  T.riso = T.contato + 28; T.olha = T.riso + 72; T.ombro = T.riso + 112; T.desvira = T.riso + 146;   // f09b: fala 0,7–2,3 s, claque até 5,6 s
  T.levanta = T.f15 + 6;
  T.troca1 = T.f16 + 1; T.troca2 = T.f21 + 1;
  T.GIROS = [[T.gira, 44, 'chap', 7], [T.desvira, 16, 'normal', 2], [T.troca1, 16, 'briga', 2], [T.troca2, 16, 'normal', 2]];   // [início, quadros, roupa, voltas]
  T.bravo = T.vinh; T.olhaCam = T.vinh + 16; T.puxa = T.vinh + 24; T.solta = T.vinh + 40; T.fecha = T.vinh + 50;   // 00:43: encara bravo → puxa a vinheta
  T.lente = T.f24 + 256;   // rascunho 10: depois de f25 ("deixa que eu dou")   // rascunho 8: o soco vem depois do pedido de like (fala f24 inteira)
  T.arma = T.lente - 20; T.soco = T.lente - 3; return T; };   // soco na lente: carrega (arma) → solta (soco) → bate em lente + 6
const ZCLIP = { walk: PZ.clipLen('z_walk'), fall: PZ.clipLen('z_shovefall'), up: PZ.clipLen('z_getup') };
const um = (nome, ini, vel = 1) => f => { const n = PZ.clipLen(nome), q = (f - ini) * vel; return q < n - 1 ? [nome, q, false] : ['s_idle', q - n, true]; };
const sempre = (nome, ini, vel = 1) => f => [nome, (f - ini) * vel, true];
const segura = (nome, ini, q1) => f => [nome, Math.min(f - ini, q1), false];   // vai até o quadro q1 do clipe e segura (joinha no ar)
const boca = ini => f => { const q = (f - ini) * 1.2; return ['s_smoke', q < 18 ? q : 18 + ((q - 18) % 24) * .5, false]; };   // objeto na boca (rádio, megafone)
// trechos dele: [início, quadros de mistura, f => clipe, braços livres para gesticular (0..1)]
const TRECHOS = () => { const t = linha(); return [
  [0, 0, sempre('s_idle', 0), 1],
  [t.f02, 3, sempre('s_idle', 0), .3],
  [t.f03, 6, um('s_thumbsup', t.f03 - 4, 1.15), 0],
  [t.pousa + 30, 8, sempre('s_idle', 0), 1],
  [t.f05, 8, sempre('s_idle', 0), 0],
  [t.f06, 8, sempre('s_idle', 0), .5],
  [t.f07, 8, sempre('s_idle', 0), 0],
  [t.f08, 8, sempre('s_idle', 0), 1],
  [t.f09, 6, sempre('s_idle', 0), .6],
  [t.gira, 3, sempre('s_idle', 0), 0],
  [t.pop, 2, sempre('s_sneakidle', t.pop), 0],
  [t.chap3, 10, sempre('s_idle', 0), .8],
  [t.ombro, 8, um('s_emoteshrug', t.ombro, 1.45), 0],
  [t.desvira, 4, sempre('s_idle', 0), 0],
  [t.f10, 10, sempre('s_read', t.f10), 0],
  [t.f11, 8, sempre('s_idle', 0), .5],
  [t.f12, 6, sempre('s_idle', 0), 0],                                // braços caídos: o rosto triste fica livre
  [t.f13, 6, sempre('s_idle', 0), 1],
  [t.f13 + 48, 5, segura('s_thumbsup', t.f13 + 48, 24), 0],
  [t.f14, 8, sempre('s_idle', 0), .5],
  [t.f15, 8, um('s_lookleft', t.f15, .9), .4],
  [t.f15 + 50, 8, sempre('s_idle', 0), 1],
  [t.f16 + 6, 6, sempre('s_idle', 0), 0],
  [t.f18, 8, sempre('s_making', t.f18), 0],
  [t.f19, 8, sempre('s_idle', 0), .5],
  [t.f20, 4, sempre('s_idle', 0), .2],
  [t.f21, 8, sempre('s_idle', 0), .5],
  [t.f22, 8, sempre('s_idle', 0), 0],
  [t.f23, 8, sempre('s_idle', 0), 1],
  [t.f24, 8, sempre('s_walk', t.f24, .8), .6],
  [t.f24 + 34, 10, sempre('s_idle', 0), 1],
  [t.lente + 66, 6, um('s_thumbsup', t.lente + 62, 1.1), 0]]; };
const trecho = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; }); return [L, k]; };
const clipS = f => { const [L, k] = trecho(f), c = L[k][2](f), b = L[k][1];
  if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b)]; } return c; };
const livreS = f => { const [L, k] = trecho(f), b = Math.max(1, L[k][1]), u = k > 0 ? sm((f - L[k][0]) / b) : 1; return lerp(k > 0 ? L[k - 1][3] : L[k][3], L[k][3], u); };
// objeto na mão, por quadro
const NA_MAO = f => { const t = linha(), em = (a, b) => f >= a && f < b;
  return { radio: em(t.f05, t.f06) || em(t.f07, t.f08) || em(t.f22, t.f23), prancheta: em(t.f10, t.f11), lapis: false,
    megafone: em(t.f16 + 6, t.f18) }; };
// SAQUES do nada (hammerspace): puf de fumaça na mão quando o objeto aparece ou some
const SAQUES = () => { const t = linha(); return [t.f16 + 8, t.f18]; };

// ---------- rumo dele e deslocamento ----------
const giro = f => { for (const [a, d, r, v] of linha().GIROS) { const u = (f - a) / d; if (u >= 0 && u <= 1) return { u, d, a, r, v }; } return null; };
const roupa = f => { let r = 'normal'; for (const [a, d, ro] of [...linha().GIROS].sort((x, y) => x[0] - y[0])) if (f >= a + d * .5) r = ro; return r; };
const ryS = f => { const t = linha();
  let r = Math.PI / 2 * (sm((f - t.encara) / 9) - sm((f - t.pop + 3) / 5) + sm((f - t.vira) / 7) - sm((f - t.chap3) / 8));   // zumbi → câmera (pose) → zumbi (PÃ) → câmera
  { const al = alcance(f); if (al.mao === 'perto') r += -.75 * al.w; }                                                                         // vira 3/4 para o telão quando o braço estica
  r += .5 * (sm((f - t.f15 - 4) / 8) - sm((f - t.f15 - 48) / 10));                                  // olha o zumbi "amigo"
  r += 1.1 * (sm((f - t.bravo) / 5) - sm((f - t.olhaCam) / 6));                                       // vira BRAVO pro zumbi, depois pra câmera
  r += -.45 * (sm((f - t.arma) / 8) - sm((f - t.soco) / 3)) + .2 * (sm((f - t.soco) / 3) - sm((f - t.lente - 18) / 8));   // soco: gira pra trás carregando e solta
  const g = giro(f); if (g) r += Math.PI * 2 * g.v * sm(g.u);                                        // pião dentro da nuvem
  return r; };
const posS = f => { const t = linha(), u = sm((f - t.f24) / 34), l = -.15 * (sm((f - t.bate - 2) / 4) - sm((f - t.chap3) / 10));   // recua meio passo: a marreta (comprida) cabe entre ele e o zumbi
  const pu = .14 * (sm((f - t.soco) / 4) - sm((f - t.lente - 20) / 10)) - .06 * (sm((f - t.arma) / 8) - sm((f - t.soco) / 3));   // recua carregando, avança no soco
  return [SX - .25 * u + l, 0 + .75 * u + pu]; };

// ---------- TOON: squash/stretch, pulo, cabeça e mão gigantes ----------
const corpoS = f => { const t = linha(); let sy = 1, dy = 0;
  { const q = f - t.pousa; if (q >= -3 && q < 0) sy -= .12 * sino((q + 3) / 3);                // antecipação do susto
    if (q >= 0 && q < 12) { dy = .5 * Math.sin(Math.PI * q / 12); sy += .16 * Math.sin(Math.PI * q / 12); }
    if (q >= 12) sy += mola(q - 12, -.16, .8, 5); }
  { const g = giro(f); if (g) { sy += (g.v > 2 ? .22 : .12) * sino(g.u) + .06 * Math.sin(f * 1.7) * sino(g.u); dy += (g.v > 2 ? .35 : .18) * sino(g.u); } }
  if (f < 14) { sy += mola(f, .2, 1.2, 5); dy += .1 * sino(f / 8); }   // rascunho 9 (gancho): já entra pulando pra cima da câmera
  { const q = f - t.pop; if (q >= 0 && q < 30) { sy += mola(q, .18, .9, 7); dy += .08 * sino(q / 9); } }       // PÓ: surge esticado e assenta
  { const q = f - t.bate; if (q >= -6 && q < 0) sy -= .1 * sino((q + 6) / 6); }                                 // antecipação da marretada
  { const q = f - t.contato; if (q >= 0) sy += mola(q, -.1, 1.3, 4); }
  { const q = f - t.f20; if (q >= 0 && q < 90) sy += .05 * Math.sin(q * 1.9) * Math.exp(-q / 40); }
  { const q = f - t.f13 - 64; if (q >= 0) sy += mola(q, .08, .9, 6); }
  sy -= .08 * (sm((f - t.arma) / 8) - sm((f - t.soco) / 2)); { const q = f - t.lente - 6; if (q >= 0) sy += mola(q, -.07, 1.4, 4); }   // carrega agachando; tranco na batida
  return { sx: 1 / Math.sqrt(sy), sy, dy }; };
const cabecaK = f => { const t = linha(); let k = 1;
  { const q = f - t.f02; if (q >= 0 && q < 40) k += .5 * sm(q / 3) + mola(q - 3, .12, 1.1, 4); }     // "Eu vi." — cabeça cresce (olhos arregalados)
  { const q = f - t.f20; if (q >= 0 && f < t.f21) k += .4 * sm(q / 8) + .025 * Math.sin(q * 2.3); }                // "Eu discordei de tudo." — incha
  { const q = f - t.f12; if (q >= 0 && f < t.f13) k += .5 * sm(q / 8); }                               // "Eu conto as minhas": olhão de choro
  return k; };
const maoK = f => { const t = linha(), q = f - t.f13 - 60;   // "Brabo" = f13 + 64 (dublagem) (medido na voz)
  return q < 0 ? 1 : 1 + (1.6 * sm(q / 5) + mola(q - 5, .25, 1.2, 4)) * (1 - sm((f - t.f14 + 6) / 6)); };   // joinha gigante
// braço que estica até um ponto (toon): [mão, alvo(f), peso]
const pontoTela = (u, v) => TELAO.localToWorld(V(u * TW / 2, TH / 2 + .19 + v * TH / 2, .1));
const alcance = f => { const t = linha(), J = [
    [t.f04 + 8, t.f05 - 10, q => pontoTela(-.1, .36 - .02 * Math.sin(q * .5))],                    // toca o endereço
    [t.f06 + 12, t.f07 - 10, q => pontoTela(.15, lerp(-.35, .25, sm(q / 40)))],                       // arrasta o chat
    [t.f11 + 4, t.f12 - 3, q => pontoTela(.1, lerp(-.3, .3, sm(q / 55)))],                          // rola a comunidade
    [t.f14 + 4, t.f15 - 4, q => pontoTela(.2, lerp(-.35, .3, sm(q / 90)))],                         // rola o perfil
    [t.f19 + 6, t.f20 - 3, q => pontoTela(-.5, .52 + .02 * Math.sin(q * .6))],                      // toca "sugerir tierlist"
    [t.f21 + 18, t.f22 - 10, q => pontoTela(0, lerp(-.3, .3, sm(q / 55)))]];                         // rola os guias
  for (const [a, b, alvo] of J) if (f >= a - 8 && f < b + 8) return { w: sm((f - a + 8) / 8) * (1 - sm((f - b) / 8)), alvo: alvo(f - a), mao: 'perto' };
  if (f >= t.encara + 8 && f < t.gira + 2) return { w: sm((f - t.encara - 8) / 9) * (1 - sm((f - t.gira + 8) / 8)), alvo: wp(ZB.pz.bones.Bip01_Head).add(V(-.14, -.05, 0)), mao: 'zumbi' };   // rascunho 12: entra e sai mais devagar   // dedo no nariz
  if (f >= t.soco && f < t.lente + 26) { const q = f - t.soco, ida = clamp(q / 9); return { w: ida * ida * ida * (1 - sm((f - t.lente - 16) / 10)), alvo: CAM_POS.clone().lerp(cabeca(), .3), mao: 'longe' }; }   // soco: acelera até a lente
  if (f >= t.olhaCam && f < t.solta + 6) { const P = persiana(f); return { w: sm((f - t.olhaCam) / 8) * (1 - sm((f - t.solta) / 6)), alvo: P.mao, mao: 'longe' }; }   // pega a borda da vinheta
  return { w: 0 }; };

// ---------- CONVERSA + braço elástico: por cima da animação do jogo (pz.js chama h.posClip depois do clipe) ----------
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _qa = new THREE.Quaternion(), _qw = new THREE.Quaternion();
const giraW = (b, eixo, ang) => { if (!ang) return; b.parent.matrixWorld.decompose(_p, _q, _s); _qw.setFromAxisAngle(eixo, ang); _qa.copy(_q).invert().multiply(_qw).multiply(_q); b.quaternion.premultiply(_qa); };
const alinhaW = (b, de, para) => { b.parent.matrixWorld.decompose(_p, _q, _s); _qw.setFromUnitVectors(de, para); _qa.copy(_q).invert().multiply(_qw).multiply(_q); b.quaternion.premultiply(_qa); };
const refaz = h => { for (const b of h.pz.order) { b.updateMatrix(); b.matrixWorld.multiplyMatrices(b.parent.matrixWorld, b.matrix); } };
const wp = b => b.getWorldPosition(new THREE.Vector3());
let FR = 0, LADO = null, CUR = 0, TREME = 0, CAM_POS = V(0, 1.6, 3);
// ---------- PEGADA (rascunho 4): mão FECHADA em volta do cabo ----------
// medida da mão no s_idle: f = punho → dedos, c = eixo em que os dedos dobram (z do Finger1), n = c × f (lado da palma), t = lado do polegar em c
const _p0 = new THREE.Vector3(), _q0 = new THREE.Quaternion(), _s0 = new THREE.Vector3();
const qMundo = b => { b.matrixWorld.decompose(_p0, _q0, _s0); return _q0.clone(); };
const PALMA = [.62, .03];   // ponto da palma: fração punho→dedos e afastamento para o lado da palma (m)
const MAO = {}; {
  pose(S, { x: SX, z: 0, ry: 0, clip: ['s_idle', 0, true] }); PZ.sync(S);
  for (const L of ['L', 'R']) { const H = B[`Bip01_${L}_Hand`], pH = wp(H), qi = qMundo(H).invert(), loc = v => v.applyQuaternion(qi), F1 = B[`Bip01_${L}_Finger1`];
    const pF = loc(wp(F1).sub(pH)), f = pF.clone().normalize(), c = loc(V(0, 0, 1).applyQuaternion(qMundo(F1)));
    c.addScaledVector(f, -c.dot(f)).normalize(); const n = c.clone().cross(f), t = Math.sign(loc(wp(B[`Bip01_${L}_Finger0`]).sub(pH)).dot(c)) || 1;
    MAO[L] = { f, c, n, t, palma: pF.clone().multiplyScalar(PALMA[0]).addScaledVector(n, PALMA[1]), base: new THREE.Matrix4().makeBasis(f, c, n) }; } }
const _m1 = new THREE.Matrix4(), _m2 = new THREE.Matrix4();
const base3 = (fr, ci) => { const c = ci.clone().normalize(), f = fr.clone().addScaledVector(c, -fr.dot(c)).normalize(); return _m1.clone().makeBasis(f, c, f.clone().cross(c)); };
// mão L com a palma em G, o lado do polegar para "polegar" e a palma virada para "palmaN" → { q (mundo), punho (posição do osso da mão) }
const maoAlvo = (L, G, polegar, palmaN) => { const M = MAO[L], c = polegar.clone().normalize().multiplyScalar(M.t), n = palmaN.clone().addScaledVector(c, -palmaN.dot(c)).normalize(), f = n.clone().cross(c);
  const q = new THREE.Quaternion().setFromRotationMatrix(_m1.makeBasis(f, c, n).multiply(_m2.copy(M.base).transpose()));
  return { q, punho: G.clone().sub(M.palma.clone().applyQuaternion(q)) }; };
const fecha = (L, w) => { B[`Bip01_${L}_Finger1`].rotateZ(1.25 * w); B[`Bip01_${L}_Finger0`].rotateZ(.35 * w); };
const pegaMao = (h, L, A, polo, w) => { const U = B[`Bip01_${L}_UpperArm`], Fo = B[`Bip01_${L}_Forearm`], H = B[`Bip01_${L}_Hand`], o = [U, Fo, H].map(b => b.quaternion.clone());
  ik(B, L, A.punho, polo); refaz(h); gira(H, A.q.clone().multiply(qMundo(H).invert()));
  [U, Fo, H].forEach((b, i) => { const nq = b.quaternion.clone(); b.quaternion.copy(o[i]).slerp(nq, w); }); refaz(h); fecha(L, w); refaz(h); };
// objeto no mundo: ponto "anc" (local, escala 1) no ponto W, com os eixos locais cima/frente nos do mundo
const poseObj = (O, anc, W, cimaW, frenteW) => { const q = new THREE.Quaternion().setFromRotationMatrix(base3(frenteW, cimaW).multiply(base3(O.frente, O.cima).transpose()));
  return { q, p: W.clone().sub(anc.clone().multiplyScalar(O.k).applyQuaternion(q)) }; };
const janela = (f, a, b, r = 6) => sm((f - a) / r) * (1 - sm((f - b + r) / r));
// o que ele segura em cada quadro: [objeto, lado, início, fim]
const SEGURA = () => { const t = linha(); return [['radio', 'L', t.f05, t.f06], ['radio', 'L', t.f07, t.f08], ['radio', 'L', t.f22, t.f23], ['megafone', 'L', t.f16 + 8, t.f18]]; };
const seguraObj = (h, f, X, Y, Zf) => { Object.values(OBJ_M).forEach(o => { o.g.visible = false; });
  for (const [nome, L, a, b] of SEGURA()) { if (f < a || f >= b) continue; const O = OBJ_M[nome], w = janela(f, a, b, 7), dentro = L === 'L' ? X : X.clone().negate();
    const boca = wp(B.Bip01_Head).addScaledVector(Y, .05).addScaledVector(Zf, .1);
    const D = nome === 'radio' ? poseObj(O, O.bocal, boca.clone().addScaledVector(Zf, .04).addScaledVector(Y, -.02).addScaledVector(dentro, -.01), Y, Zf.clone().negate())
      : poseObj(O, O.bocal, boca.clone().addScaledVector(Zf, .015), Y, Zf.clone().multiplyScalar(.55).addScaledVector(dentro, -.85).addScaledVector(Y, .1).normalize());   // rascunho 11 (00:51): boca do megafone de lado, rosto livre
    const G = O.cabo.clone().multiplyScalar(O.k).applyQuaternion(D.q).add(D.p);
    const A = maoAlvo(L, G, O.cima.clone().applyQuaternion(D.q), dentro);
    pegaMao(h, L, A, Y.clone().negate().addScaledVector(dentro, -.35).addScaledVector(Zf, -.45), w);   // cotovelo baixo, junto do corpo
    // o objeto vai junto com a mão (mesma relação mão × objeto da pose final)
    const H = B[`Bip01_${L}_Hand`], qa = qMundo(H), pa = wp(H), rel = A.q.clone().invert();
    O.g.quaternion.copy(qa).multiply(rel).multiply(D.q); O.g.position.copy(D.p).sub(A.punho).applyQuaternion(rel).applyQuaternion(qa).add(pa); O.g.visible = true; } };
// 00:48 (rascunho 5, Jose 16/12: "ajuste como o personagem usa o lápis"): prancheta inclinada à frente do peito na mão esquerda,
// lápis de ponta na folha na direita, riscando em zigue-zague e descendo as linhas
const escreve = (h, f, X, Y, Zf) => { const t = linha(), a = t.f18, b = t.f19; if (f < a || f >= b) return; const w = janela(f, a, b, 12), q = f - a;
  const P = OBJ_M.prancheta, Lp = OBJ_M.lapis, n = Y.clone().multiplyScalar(.9).addScaledVector(Zf, -.44).normalize(), topo = Zf.clone().multiplyScalar(.9).addScaledVector(Y, .44).normalize();
  const C = wp(B.Bip01_Spine1).addScaledVector(Zf, .34).addScaledVector(Y, -.16).addScaledVector(X, -.04);
  const D = poseObj(P, P.bocal, C, topo, n), Gl = P.cabo.clone().multiplyScalar(P.k).applyQuaternion(D.q).add(D.p);
  const Al = maoAlvo('L', Gl, topo, X); pegaMao(h, 'L', Al, Y.clone().negate().addScaledVector(X, -.7), w);
  { const Hl = B.Bip01_L_Hand, rl = Al.q.clone().invert(), ql = qMundo(Hl);                       // a prancheta vem junto com a mão (não flutua na entrada)
    P.g.quaternion.copy(ql).multiply(rl).multiply(D.q); P.g.position.copy(D.p).sub(Al.punho).applyQuaternion(rl).applyQuaternion(ql).add(wp(Hl)); P.g.visible = true; }
  const ri = q > 6 ? .045 * Math.sin(q * 1.1) + .02 * Math.sin(q * .37) : 0, li = .05 - (((q * .006) % .1));   // risca e desce de linha
  const ponta = C.clone().addScaledVector(X, ri + .01).addScaledVector(topo, li).addScaledVector(n, .006 + (q > 6 ? .004 * Math.max(0, Math.sin(q * .55)) : .03));
  const ax = n.clone().multiplyScalar(.6).addScaledVector(X, .55 * (LADO ? LADO.R : 1)).addScaledVector(topo, -.5).normalize();   // rascunho 10: deitado como quem escreve (ponta na folha, borracha pro ombro direito)   // o lápis aponta pra cima e pra frente: aparece pra câmera
  const E = poseObj(Lp, Lp.bocal, ponta, ax, X.clone().cross(ax).negate()), Gr = Lp.cabo.clone().multiplyScalar(Lp.k).applyQuaternion(E.q).add(E.p);
  pegaMao(h, 'R', maoAlvo('R', Gr, ax.clone().negate(), X.clone().negate().addScaledVector(n, .5)), Y.clone().negate().addScaledVector(X, .7), w);
  const H = B.Bip01_R_Hand, A = maoAlvo('R', Gr, ax.clone().negate(), X.clone().negate().addScaledVector(n, .5)), rel = A.q.clone().invert(), qa = qMundo(H);
  Lp.g.quaternion.copy(qa).multiply(rel).multiply(E.q); Lp.g.position.copy(E.p).sub(A.punho).applyQuaternion(rel).applyQuaternion(qa).add(wp(H)); Lp.g.visible = true; };
// marreta: o cabo passa pela palma; eixo = cabo (cabeça do lado do polegar)
const eixoMar = (f, X, Y, F) => { const sd = X.clone().multiplyScalar(LADO ? LADO.R : 1), ch = chapBracos(f, X, Y, F), fa = wp(B.Bip01_R_Hand).sub(wp(B.Bip01_R_Forearm)).normalize();
  const e = ch && ch.wR > .01 ? ch.eixo(sd).lerp(fa, 1 - ch.wR).normalize() : fa, ph = wp(B.Bip01_R_Hand);
  { const min = -(ph.y - .02) / (MAR_L + .26); if (e.y < min) { const h = V(e.x, 0, e.z).addScaledVector(sd, .5).normalize(); e.copy(h.multiplyScalar(Math.sqrt(1 - min * min))); e.y = min; } }   // abaixada, encosta no chão em vez de atravessar
  return e; };
const palmaW = L => MAO[L].palma.clone().applyQuaternion(qMundo(B[`Bip01_${L}_Hand`])).add(wp(B[`Bip01_${L}_Hand`]));
// OLHAR (rascunho 4, Jose 16/12: "deve OLHAR para a câmera, está olhando para o chão"): cabeça e pescoço miram o alvo do quadro
const camAlvo = f => { const p = PL.planos[CUR], i = CUR, len = (i + 1 < PL.planos.length ? CUT(i + 1) : CUT(i) + 120) - CUT(i), u = sm((f - CUT(i)) / Math.max(1, len));
  if (p.olho) return V(...p.olho).lerp(V(...(p.olho2 || p.olho)), u);
  const ab = v => Array.isArray(v) ? lerp(v[0], v[1], u) : v, [px, pz] = posS(f); return V(px + (p.lado || 0), p.altura ?? 1.5, pz + ab(p.dist ?? 2.5)); };
const olhaPara = f => { const t = linha(); if (giro(f) || (f >= t.olha - 2 && f < t.ombro + 4)) return null;
  const alvo = camAlvo(f).add(V(0, .04, 0));
  if (ZB.g.visible) { const z = Math.max(janela(f, t.encara, t.pop + 1, 4), janela(f, t.vira, t.chap3 + 2, 4), janela(f, t.f15 + 4, t.f15 + 50, 6), janela(f, t.bravo, t.olhaCam + 2, 3));
    if (z > 0) alvo.lerp(wp(ZB.pz.bones.Bip01_Head).add(V(0, .05, 0)), z); }
  const al = alcance(f); if (al.w > 0 && al.mao === 'perto') alvo.lerp(al.alvo, .6 * al.w);
  if (f >= t.f18 && f < t.f19) { const q = f - t.f18; alvo.lerp(wp(B.Bip01_Spine1).add(V(0, -.25, .3)), janela(f, t.f18, t.f19, 8) * (.35 + .35 * Math.sin(q * .09))); }   // olha a folha e volta pra câmera
  return alvo; };
const CARA = V(0, 0, 1);   // frente do rosto no osso da cabeça (medida no s_idle: z local)
const olha = (h, f, Zf) => { const alvo = olhaPara(f); if (!alvo) return; const Hd = B.Bip01_Head;
  let d = alvo.clone().sub(wp(Hd)).normalize(); const a = d.angleTo(Zf); if (a > 1.15) d = Zf.clone().lerp(d, 1.15 / a).normalize();   // sem virar a cabeça de coruja
  for (const [b, k] of [[B.Bip01_Neck, .45], [Hd, 1]]) { const cur = CARA.clone().applyQuaternion(qMundo(Hd)), q0 = b.quaternion.clone(); alinhaW(b, cur, d); b.quaternion.copy(q0.slerp(b.quaternion, k)); refaz(h); } };
// braços do Chapolin: direções no mundo (sd = lado direito dele, Y = cima, F = frente) e peso; ch.eixo = cabo da marreta
const nv = (...p) => p.reduce((a, b) => a.add(b), V(0, 0, 0)).normalize();
const chapBracos = (f, X, Y, F) => { const t = linha(); if (f < t.pop || f >= t.desvira + 8) return null;
  const m = (v, k) => v.clone().multiplyScalar(k), out = 1 - sm((f - t.desvira) / 6);
  const POSE = { uR: sd => nv(m(sd, .5), m(Y, .85), m(F, .1)), fR: sd => nv(m(Y, .95), m(sd, -.3), m(F, .15)), eixo: sd => nv(m(Y, 1), m(F, -.1), m(sd, .15)),
    uL: sd => nv(m(sd, -.85), m(Y, -.4), m(F, .25)), fL: sd => nv(m(sd, -.6), m(Y, -.45), m(F, .6)) };
  const ARMA = { uR: sd => nv(m(sd, .3), m(Y, .8), m(F, -.45)), fR: sd => nv(m(Y, .6), m(F, -.8)), eixo: sd => nv(m(F, -.75), m(Y, -.55)) };   // recua (antecipação)
  const CIMA = { uR: sd => nv(m(Y, 1), m(F, .25)), fR: sd => nv(m(Y, .8), m(F, .6)), eixo: sd => nv(m(Y, .6), m(F, .8)) };
  const alvo = MARTELO_ALVO(f), ombro = wp(B.Bip01_R_UpperArm), dg = alvo.clone().sub(ombro).normalize();
  const bateu = f >= t.contato, GOLPE = { uR: sd => bateu ? nv(m(Y, -.75), m(F, .3), m(sd, .25)) : dg.clone(), fR: sd => bateu ? nv(m(F, .9), m(Y, -.2)) : dg.clone(), eixo: () => alvo.clone().sub(wp(B.Bip01_R_Hand)).normalize() };   // cabeça da marreta cai em cima do alvo
  const OMBRO = { uR: sd => nv(m(Y, -.75), m(sd, .35), m(F, .35)), fR: sd => nv(m(Y, .75), m(F, .45), m(sd, -.25)), eixo: sd => nv(m(Y, .5), m(F, -.85), m(sd, .1)),
    uL: sd => nv(m(Y, -1), m(sd, -.25)), fL: sd => nv(m(Y, -.3), m(F, .9)) };
  const mix = (A, Bk, u) => { const r = {}; for (const k of ['uR', 'fR', 'eixo', 'uL', 'fL']) { const a = A[k] || Bk[k], b = Bk[k] || A[k]; if (a && b) r[k] = sd => a(sd).lerp(b(sd), u).normalize(); } return r; };
  let K, wL = out, wR = out;
  if (f < t.vira) K = POSE;
  else if (f < t.bate) K = mix(POSE, ARMA, sm((f - t.vira) / 5));
  else if (f < t.contato) { const u = (f - t.bate) / (t.contato - t.bate); K = u < .5 ? mix(ARMA, CIMA, sm(u * 2)) : mix(CIMA, GOLPE, sm(u * 2 - 1)); }
  else if (f < t.chap3) { K = GOLPE; }
  else { K = mix(GOLPE, OMBRO, sm((f - t.chap3) / 10)); wR *= 1 - sm((f - t.ombro + 4) / 6); wL *= 1 - sm((f - t.chap3) / 10); }   // na claque o braço esquerdo gesticula; no ombro solta a marreta
  return { uR: K.uR, fR: K.fR, uL: K.uL || POSE.uL, fL: K.fL || POSE.fL, eixo: K.eixo, wR, wL }; };
const MARTELO_ALVO = f => { const z = zumbi(f), t = linha(); if (f >= t.contato) return V(ZX1 + .02, lerp(1.0, .82, sm((f - t.contato - 10) / 6)), .12);   // ponto fixo da batida: a face fica em cima do zumbi achatado
  return z ? wp(ZB.pz.bones.Bip01_Head).add(V(0, .3, 0)) : V(SX + 1, 1.7, 0); };
const ESTICA = ['Bip01_L_Forearm', 'Bip01_L_Hand', 'Bip01_R_Forearm', 'Bip01_R_Hand'];
let ZB_PRENSA = false;   // rascunho 16: cabeça do zumbi em tamanho normal saindo do bloco (o clipe do jogo zera a escala do osso)
ZB.posClip = h => { if (!ZB_PRENSA) return; h.pz.bones.Bip01_Head.scale.set(3.2, 3.6, 3.2); refaz(h); };
S.posClip = h => { const f = FR; for (const n of ['R_UpperArm', 'L_UpperArm', 'R_Hand', 'L_Hand']) B['Bip01_' + n].scale.set(1, 1, 1);
  for (const n of ESTICA) { const b = B[n], u = b.userData; if (u.escrito && b.position.equals(u.escrito)) b.position.copy(u.antes); u.escrito = null; }
  refaz(h);
  const ry = h.g.rotation.y, X = V(Math.cos(ry), 0, -Math.sin(ry)), Y = V(0, 1, 0), Zf = V(Math.sin(ry), 0, Math.cos(ry));
  if (!LADO) { const c = wp(B.Bip01_Pelvis); LADO = { L: Math.sign(wp(B.Bip01_L_Hand).sub(c).dot(X)) || -1, R: Math.sign(wp(B.Bip01_R_Hand).sub(c).dot(X)) || 1 }; }
  // conversa: cabeça acena no volume da voz, tronco balança, braços marcam o ritmo quando estão livres
  const t = linha(), a = (volume(f) + volume(f - 1) + volume(f - 2)) / 3, a2 = (volume(f - 4) + volume(f - 5)) / 2,   // rascunho 9: média curta = gesto sem tranco
    w = livreS(f), fala = clamp(a * 3);
  giraW(B.Bip01_Spine1, Y, .07 * Math.sin(f * .027) + .04 * Math.sin(f * .061)); giraW(B.Bip01_Spine1, X, .05 * a); refaz(h);
  olha(h, f, Zf);
  giraW(B.Bip01_Neck, X, .06 * (a - a2) + .02 * Math.sin(f * .13)); giraW(B.Bip01_Head, X, .12 * a + .03 * Math.sin(f * .11));
  giraW(B.Bip01_Head, Y, .12 * Math.sin(f * .031) + .05 * Math.sin(f * .083)); giraW(B.Bip01_Head, Zf, .07 * Math.sin(f * .023 + .5)); refaz(h);
  if (w > .01) for (const [s, ph] of [['R', 0], ['L', 2.1]]) {
    const abre = clamp(.5 + .5 * Math.sin(f * .07 + ph) + .4 * (a - .3)), bate = .35 * a + .1 * Math.sin(f * .19 + ph);
    giraW(B[`Bip01_${s}_UpperArm`], X, -w * (.32 + .25 * fala + .1 * Math.sin(f * .05 + ph)));
    giraW(B[`Bip01_${s}_UpperArm`], Zf, LADO[s] * w * (.12 + .3 * abre * fala)); refaz(h);
    giraW(B[`Bip01_${s}_Forearm`], X, -w * (.95 + bate) * (.55 + .45 * fala));
    giraW(B[`Bip01_${s}_Hand`], Zf, LADO[s] * w * .35 * abre * fala); refaz(h); }
  // raiva: cotovelos abertos e punhos à frente, tremendo
  { const q = f - t.f20 - 3, wb = f < t.f21 ? sm(q / 6) : 0; if (wb > 0) for (const s of ['R', 'L']) { const sd = X.clone().multiplyScalar(LADO[s]), tr = .05 * Math.sin(q * 2.6 + (s === 'R' ? 0 : 2)), Ua = B[`Bip01_${s}_UpperArm`], Fo = B[`Bip01_${s}_Forearm`], Ha = B[`Bip01_${s}_Hand`];
      let q0 = Ua.quaternion.clone(); alinhaW(Ua, wp(Fo).sub(wp(Ua)).normalize(), sd.clone().multiplyScalar(.62).add(V(0, -.8, 0)).normalize()); Ua.quaternion.copy(q0.slerp(Ua.quaternion, wb)); refaz(h);
      q0 = Fo.quaternion.clone(); alinhaW(Fo, wp(Ha).sub(wp(Fo)).normalize(), Zf.clone().multiplyScalar(.75).addScaledVector(sd, -.35).add(V(0, .45 + tr, 0)).normalize()); Fo.quaternion.copy(q0.slerp(Fo.quaternion, wb)); refaz(h); } }
  // claque: procura de onde vêm as risadas (esquerda, direita, cima)
  { const q = f - t.olha; if (q >= 0 && q < t.ombro - t.olha) { const e = sino(q / (t.ombro - t.olha));
      giraW(B.Bip01_Neck, Y, .5 * Math.sin(q * .16) * e); giraW(B.Bip01_Head, Y, .45 * Math.sin(q * .16) * e); giraW(B.Bip01_Head, X, -.25 * sm((q - 26) / 6) * e); refaz(h); } }
  // CHAPOLIN: pose de herói, golpe e marreta no ombro (direções no mundo, sobre o clipe)
  const ch = chapBracos(f, X, Y, Zf); if (ch) {
    const sR = LADO.R, sd = X.clone().multiplyScalar(sR);
    for (const [s, dU, dF, w] of [['R', ch.uR, ch.fR, ch.wR], ['L', ch.uL, ch.fL, ch.wL]]) { if (!w) continue;
      const Ua = B[`Bip01_${s}_UpperArm`], Fo = B[`Bip01_${s}_Forearm`], Ha = B[`Bip01_${s}_Hand`], d = v => v(sd);
      let q0 = Ua.quaternion.clone(); alinhaW(Ua, wp(Fo).sub(wp(Ua)).normalize(), d(dU)); Ua.quaternion.copy(q0.slerp(Ua.quaternion, w)); refaz(h);
      q0 = Fo.quaternion.clone(); alinhaW(Fo, wp(Ha).sub(wp(Fo)).normalize(), d(dF)); Fo.quaternion.copy(q0.slerp(Fo.quaternion, w)); refaz(h); } }
  // marreta: a mão direita fecha com o cabo no eixo pedido (polegar para a cabeça da marreta)
  if (ROUPA === 'chap') { const e = eixoMar(f, X, Y, Zf), Hr = B.Bip01_R_Hand; alinhaW(Hr, MAO.R.c.clone().multiplyScalar(MAO.R.t).applyQuaternion(qMundo(Hr)), e); refaz(h); fecha('R', 1); refaz(h); }
  // nuvem de briga: braços e pernas pulam pra fora (esticados), um de cada vez
  { const g = giro(f); if (g && g.u > .1 && g.u < .9) { const k = Math.floor(f / 4), sd = X.clone().multiplyScalar(LADO.R);
      for (const [s, ph] of [['R', 0], ['L', 1]]) { const r1 = (Math.sin(k * 12.9898 + ph * 78.2) * 43758.5) % 1, r2 = (Math.sin(k * 4.1 + ph * 9.7) * 1e4) % 1;
        if (Math.abs(r1) < .45) continue; const dir = sd.clone().multiplyScalar(s === 'R' ? 1 : -1).multiplyScalar(.8).add(Y.clone().multiplyScalar(r2 * .9)).add(Zf.clone().multiplyScalar(.5)).normalize();
        const Ua = B[`Bip01_${s}_UpperArm`], Fo = B[`Bip01_${s}_Forearm`], Ha = B[`Bip01_${s}_Hand`];
        alinhaW(Ua, wp(Fo).sub(wp(Ua)).normalize(), dir); refaz(h); alinhaW(Fo, wp(Ha).sub(wp(Fo)).normalize(), dir);
        for (const b of [Fo, Ha]) { b.userData.antes = b.position.clone(); b.position.multiplyScalar(1.7); b.userData.escrito = b.position.clone(); } refaz(h);
        const r3 = (Math.sin(k * 7.7 + ph * 3.3) * 9e3) % 1; if (Math.abs(r3) > .5) { const Th = B[`Bip01_${s}_Thigh`], Ca = B[`Bip01_${s}_Calf`];
          const dl = sd.clone().multiplyScalar((s === 'R' ? 1 : -1) * .9).add(Y.clone().multiplyScalar(-.25)).add(Zf.clone().multiplyScalar(r3 * .6)).normalize();
          alinhaW(Th, wp(Ca).sub(wp(Th)).normalize(), dl); refaz(h); } } } }
  // SOCO na lente (rascunho 4, Jose 16/12: "carregando um soco e batendo na tela"): tronco gira pra trás, punho fechado atrás do ombro, depois solta
  { const wa = sm((f - t.arma) / 8) * (1 - sm((f - t.soco) / 3)), ws = sm((f - t.soco) / 3) * (1 - sm((f - t.lente - 18) / 8));
    if (wa + ws > .001) { const sd = X.clone().multiplyScalar(LADO.R), tremor = .03 * Math.sin(f * 2.1) * sm((f - t.arma - 8) / 4) * wa;
      giraW(B.Bip01_Spine, Y, -LADO.R * (.55 * wa) + LADO.R * .35 * ws); giraW(B.Bip01_Spine1, X, -.12 * wa + .22 * ws + tremor); refaz(h);
      const Ua = B.Bip01_R_UpperArm, Fo = B.Bip01_R_Forearm, Ha = B.Bip01_R_Hand;
      const du = sd.clone().multiplyScalar(.55).addScaledVector(Zf, -.75).addScaledVector(Y, -.1).normalize(), df = Y.clone().multiplyScalar(.7).addScaledVector(Zf, .55).addScaledVector(sd, -.3).normalize();
      for (const [b, c, d] of [[Ua, Fo, du], [Fo, Ha, df]]) { const q0 = b.quaternion.clone(); alinhaW(b, wp(c).sub(wp(b)).normalize(), d); b.quaternion.copy(q0.slerp(b.quaternion, wa)); refaz(h); }
      fecha('R', Math.max(wa, ws)); refaz(h); } }
  if (f >= t.olhaCam && f < t.solta + 6) { fecha('R', sm((f - t.puxa + 3) / 3) * (1 - sm((f - t.solta) / 3))); refaz(h); }   // agarra a borda da vinheta
  // braço elástico (toon force): estica a mão até o alvo, sem cotovelo dobrado
  const al = alcance(f); if (al.w > .001) {
    const lado = al.mao === 'perto' || al.mao === 'zumbi' ? (wp(B.Bip01_L_UpperArm).distanceTo(al.alvo) < wp(B.Bip01_R_UpperArm).distanceTo(al.alvo) ? 'L' : 'R') : 'R';
    const Ua = B[`Bip01_${lado}_UpperArm`], Fo = B[`Bip01_${lado}_Forearm`], Ha = B[`Bip01_${lado}_Hand`];
    const pu0 = wp(Ua), pf0 = wp(Fo), ph0 = wp(Ha), l0 = pf0.distanceTo(pu0) + ph0.distanceTo(pf0);
    const q0 = Ua.quaternion.clone(), q1 = Fo.quaternion.clone();
    alinhaW(Fo, ph0.clone().sub(pf0).normalize(), pf0.clone().sub(pu0).normalize()); refaz(h);
    const ph1 = wp(Ha); alinhaW(Ua, ph1.sub(pu0).normalize(), al.alvo.clone().sub(pu0).normalize());
    Ua.quaternion.copy(q0.slerp(Ua.quaternion, al.w)); Fo.quaternion.copy(q1.slerp(Fo.quaternion, al.w));
    const k = al.mao === 'zumbi' ? lerp(1, Math.min(1, Math.max(.55, (al.alvo.distanceTo(pu0) - .3) / l0)), al.w) : lerp(1, Math.max(1, al.alvo.distanceTo(pu0) / l0), al.w), ext = clamp((k - 1) / 1.2);   // rascunho 12: no zumbi o braço encolhe (k<1) e o dedo para antes da cabeça   // rascunho 8 (00:18): aponta o zumbi sem esticar
    // rascunho 6 (Jose 16/12: "braço esticado muito feio/fraco"): borracha de desenho — engrossa com o esticão, mão grande na ponta,
    // passa do ponto e volta (mola) e ondula de leve enquanto fica esticado
    const mo = al.mao === 'longe' ? 0 : .07 * Math.sin(f * .7) * ext * al.w;
    for (const b of [Fo, Ha]) { b.userData.antes = b.position.clone(); b.position.multiplyScalar(k * (1 + mo)); b.userData.escrito = b.position.clone(); }
    if (ext > .01) { const th = 1 - .3 * ext, mh = 1 + .1 * ext;   // rascunho 7: braço fino, mão um pouco mais grossa que o braço
      Ua.scale.set(1, th, th); Ha.scale.set(mh, mh / th, mh / th);
      giraW(Fo, Zf, .18 * Math.sin(f * .45) * ext * al.w); }
    refaz(h); }
  seguraObj(h, f, X, Y, Zf); escreve(h, f, X, Y, Zf); };

// ---------- zumbi: [x, z, ry, clipe, achata] ----------
const ZX0 = 3.6, ZX1 = SX + .95;
const zumbi = f => { const t = linha();
  if (f < t.zEntra || f >= t.f16) return null;   // depois da vinheta ele é o bloco prensado do fundo
  if (f < t.zPara) { const u = (f - t.zEntra) / (t.zPara - t.zEntra); return [lerp(ZX0, ZX1, u), .12, -Math.PI / 2, ['z_walk', (f - t.zEntra) * .95, true], 1]; }
  const ryPose = -Math.PI / 2 * (1 - sm((f - t.zPose) / 10));
  if (f < t.contato) return [ZX1, .12, f < t.encara ? ryPose : lerp(ryPose, -Math.PI / 2, sm((f - t.encara) / 8)), ['z_idle', f - t.zPara, true], 1];
  { const q = f - t.contato; if (q < 12) return [ZX1, .12, -Math.PI / 2, ['z_idle', t.contato - t.zPara, true], .34 + mola(q, -.12, 1.5, 3)]; }   // sanfona (toon)
  if (f < t.levanta) { const q = f - t.contato - 12; return [ZX1 + .15 * sm(q / 6), .12, -Math.PI / 2, ['z_shovefall', Math.min(q * 1.3, ZCLIP.fall - 1), false], Math.max(.22, .34 - .12 * sm((q - 4) / 4)) + mola(q - 8, .06, 1.4, 4)]; }
  const l = f - t.levanta, infla = clamp(.22 + .78 * sm(l / 6)) + mola(l - 6, .25, 1.1, 5);       // desamassa como borracha
  if (l < ZCLIP.up - 1) return [ZX1 + .15, .12, -Math.PI / 2, ['z_getup', l, false], infla];
  return [ZX1 + .15, .12, -Math.PI / 2 * (1 - sm((l - ZCLIP.up) / 14)), ['z_idle', l, true], infla]; };
// estrelinhas girando na cabeça do zumbi achatado (toon)
const ESTRELA = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.translate(32, 32); x.fillStyle = '#ffd23a'; x.strokeStyle = '#7a4a00'; x.lineWidth = 3;
  x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 12 : 28, a = i * Math.PI / 5 - Math.PI / 2; x.lineTo(r * Math.cos(a), r * Math.sin(a)); } x.closePath(); x.fill(); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const ESTRELAS = [0, 1, 2].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ESTRELA, depthWrite: false, fog: false })); s.scale.setScalar(.14); s.visible = false; scene.add(s); return s; });

// ---------- TOON: nuvem de briga, olhos que saltam, nuvem de chuva, lente trincada ----------
const NUVEM_TX = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');   // tufo de desenho animado: branco, sombra e contorno
  x.fillStyle = '#2d2d33'; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); const g = x.createRadialGradient(54, 50, 6, 64, 64, 56);
  g.addColorStop(0, '#ffffff'); g.addColorStop(.7, '#f1f0ea'); g.addColorStop(1, '#c9c8c0'); x.fillStyle = g; x.beginPath(); x.arc(64, 64, 54, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const tufo = () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: NUVEM_TX, transparent: true, depthWrite: false, fog: false })); s.visible = false; scene.add(s); return s; };
const CHUVA_N = Array.from({ length: 7 }, tufo);
const RND = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// pião da transformação (cinema/toon.js): cada giro tem o seu; enquanto o pião cobre, o personagem some (a troca de roupa fica escondida)
const COR_N = { cabelo: '#4a2c1c', camadas: ['#3f7a45', '#3f7a45', '#3f7a45', '#2f5da0', '#2f5da0', '#2f5da0', '#6b4128'] }, COR_C = { cabelo: '#d3121c', camadas: ['#e0201b', '#e0201b', '#ffd21a', '#ffc21a', '#c4121a', '#c4121a', '#8a0a0a'] };
const PIOES = [criarPiao({ antes: COR_N, depois: COR_C }), criarPiao({ antes: COR_C, depois: COR_N }), criarPiao({ antes: COR_N, depois: COR_N })]; PIOES.forEach(p => scene.add(p.grupo));
const nuvem = (f, px, pz) => { PIOES.forEach(p => { p.grupo.visible = false; }); let cobre = false;
  linha().GIROS.forEach(([a, d], i) => { const dur = d > 20 ? d - 6 : d, q = f - a; if (q < 0 || q > dur * 1.3) return; const p = PIOES[Math.min(i, 2)]; p.grupo.position.set(px, 0, pz); p.grupo.scale.setScalar(d > 20 ? 1 : .85); cobre = p.update(q, dur).cobre || cobre; });
  S.g.visible = !cobre; const t = linha(); if (cobre || (f >= t.gira && f < t.pop)) MARRETA.visible = false; };   // a marreta só surge na pose de herói
const OLHOS = criarOlhos({ distancia: .5, tamanho: .85 }); {                    // presos ao osso da cabeça: seguem posição, giro e tamanho dela
  pose(S, { x: SX, z: 0, ry: 0, clip: ['s_idle', 0, true] }); PZ.apoiar(S, 0); S.g.updateMatrixWorld(true);
  OLHOS.grupo.position.copy(B.Bip01_Head.getWorldPosition(new THREE.Vector3())).add(V(0, .085, .1)); scene.add(OLHOS.grupo); B.Bip01_Head.attach(OLHOS.grupo); }
const TRISTE = criarCaraTriste({ pele: C_PALP }), BRAVA = criarCaraBrava(); scene.add(BRAVA.tela);      // "Eu conto as minhas" e "Eu discordei de tudo" (referências do Jose, 15/12)
for (const c of [TRISTE, BRAVA]) { c.grupo.position.copy(B.Bip01_Head.getWorldPosition(new THREE.Vector3())).add(V(0, .085, .1)); scene.add(c.grupo); B.Bip01_Head.attach(c.grupo); }
const CAP_P = CAPACETE.position.clone();
const GOTAS = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(18 * 6), 3)), new THREE.LineBasicMaterial({ color: '#8fb0ff', transparent: true, opacity: .8, fog: false }));
GOTAS.frustumCulled = false; GOTAS.visible = false; scene.add(GOTAS);
const TRINCA = criarTelaQuebrada({ impacto: [.47, .55] }); scene.add(TRINCA.malha);   // o soco quebra a tela inteira; a imagem volta aos poucos (cinema/toon.js)

// ---------- VINHETA PUXADA (rascunho 4, Jose 16/12, 00:43): ele puxa a "tela preta" de cima pra baixo, como uma persiana na frente da câmera ----------
// Um pano preto com régua na borda, a 35 cm à frente dele (entre ele e a câmera), do tamanho do quadro. A borda começa no alto do quadro, desce
// presa na mão dele até a cintura (puxa → solta) e cai sozinha até fechar o quadro (fecha). Câmera do plano "vinh" (olho/olho2 e lente).
const PERS = new THREE.Group(); {
  const c = document.createElement('canvas'); c.width = 64; c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#060607'; x.fillRect(0, 0, 64, 512);
  for (let y = 0; y < 512; y += 32) { x.fillStyle = 'rgba(255,255,255,.045)'; x.fillRect(0, y, 64, 2); x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, y + 2, 64, 2); }   // gomos de persiana
  const t = new THREE.CanvasTexture(c); t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 6); t.colorSpace = THREE.SRGBColorSpace;
  const pano = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, fog: false, side: THREE.DoubleSide })); pano.position.y = .5; pano.name = 'pano';
  const metal = new THREE.MeshPhongMaterial({ color: '#2a2b30', specular: '#9a9ca4', shininess: 60 });
  const regua = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1, 12), metal); regua.rotation.z = Math.PI / 2; regua.name = 'regua';
  const argola = new THREE.Mesh(new THREE.TorusGeometry(1, .28, 8, 20), metal); argola.name = 'argola';
  PERS.add(pano, regua, argola); PERS.traverse(o => { if (o.isMesh) { o.material.depthTest = false; o.material.depthWrite = false; o.material.transparent = true; o.renderOrder = o.name === "pano" ? 990 : 991; } });   // sempre na frente: é a "tela" do vídeo
  PERS.visible = false; scene.add(PERS); }
const persiana = f => { const t = linha(), i = PL.planos.findIndex(p => p.marca === 'vinh'), p = PL.planos[i], len = CUT(i + 1) - CUT(i), u = sm((f - CUT(i)) / len);
  const E = V(...p.olho).lerp(V(...p.olho2), u), [px, pz] = posS(f), alvo = V((px + ZX1 + TX) / 3, p.alvoY, (pz + TZ + .1) / 3);
  const dir = alvo.clone().sub(E).normalize(), dx = V(0, 1, 0).cross(dir).negate().normalize(), up = dx.clone().cross(dir).normalize();   // dx = direita da tela
  const d = V(px, 1.2, pz).sub(E).dot(dir) - .35, hh = d * Math.tan(p.lente * Math.PI / 360), hw = hh * 9 / 16;
  const proj = w => { const v = w.clone().sub(E); return [v.dot(dx) * d / v.dot(dir), v.dot(up) * d / v.dot(dir)]; };
  const [xo] = proj(wp(B.Bip01_R_UpperArm)), [, yc] = proj(wp(B.Bip01_Pelvis).add(V(0, .1, 0)));
  const topo = hh * .86, xm = clamp(xo + hw * .12, -hw * .7, hw * .7);
  let y;   // altura da borda (no plano, em m a partir do centro do quadro)
  if (f < t.olhaCam) y = hh * 1.3; else if (f < t.puxa) y = lerp(hh * 1.3, topo, sm((f - t.olhaCam) / 6));
  else if (f < t.solta) y = lerp(topo, yc, sm((f - t.puxa) / (t.solta - t.puxa)));
  else { const q = (f - t.solta) / (t.fecha - t.solta); y = q < 1 ? lerp(yc, -hh * 1.05, q * q) : -hh * 1.05 + mola((f - t.fecha) * 1, .05 * hh, 1.6, 3); }
  const base = E.clone().addScaledVector(dir, d), pos = base.clone().addScaledVector(up, y);
  return { E, dir, dx, up, d, hh, hw, y, pos, mao: pos.clone().addScaledVector(dx, xm).addScaledVector(up, -.03).addScaledVector(dir, -.03), xm }; };
const poePersiana = f => { const t = linha(); PERS.visible = f >= t.olhaCam && f < t.f16; if (!PERS.visible) return; const P = persiana(f), W = P.hw * 2.6, H = P.hh * 2.6;
  PERS.position.copy(P.pos); PERS.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(P.dx, P.up, P.dir.clone().negate()));
  const pano = PERS.getObjectByName('pano'), regua = PERS.getObjectByName('regua'), arg = PERS.getObjectByName('argola');
  pano.scale.set(W, H, 1); pano.position.set(0, H / 2, 0); pano.material.map.repeat.set(1, H / .35); pano.material.map.offset.y = -P.y / .35;   // os gomos descem junto
  regua.scale.set(.018, W, .018); regua.position.set(0, 0, .01); arg.scale.setScalar(.03); arg.position.set(P.xm, -.04, .02); arg.visible = f < t.solta + 2; };
// ZUMBI PRENSADO (rascunho 4, Jose 16/12, 00:55): depois da vinheta o zumbi vira um bloco de 1 m³ de ferro-velho no fundo, com a cara dele, retalhos
// da própria textura (roupa e pele do zumbi do jogo), vincos da prensa e duas cintas de aço
const ZCLIP_GETUP = PZ.clipLen('z_getup');
const PRENSA = [.5, .42, .5, Math.round(ZCLIP_GETUP * .55), 0];   // escala x, y, z, quadro do z_getup (encolhido), giro
const CUBO = new THREE.Group(); {
  const src = ZB.pz.meshes.body.material.map.image, faces = [];
  for (let k = 0; k < 6; k++) { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#3d3630'; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 46; i++) { const r = j => RND(k * 97 + i * 7 + j), sw = 40 + r(1) * 90, sh = 30 + r(2) * 70;
      x.save(); x.translate(r(3) * 512, r(4) * 512); x.rotate((r(5) - .5) * 1.6); x.drawImage(src, r(6) * (256 - sw * .5), 60 + r(7) * (196 - sh * .5), sw * .5, sh * .5, -sw / 2 * 1.6, -sh / 2 * 1.6, sw * 1.6, sh * 1.6);
      x.restore(); }
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(0, RND(k + i * 3) * 512); for (let j = 1; j <= 6; j++) x.lineTo(j * 86, RND(k * 5 + i + j) * 512); x.stroke(); }   // vincos
    const g = x.createRadialGradient(256, 256, 120, 256, 256, 380); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; faces.push(new THREE.MeshLambertMaterial({ map: t })); }
  const bloco = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1, 6, 6, 6), faces); { const P = bloco.geometry.attributes.position;   // amassado: cantos irregulares
    for (let i = 0; i < P.count; i++) { const n = (Math.sin(P.getX(i) * 13 + P.getY(i) * 7) + Math.cos(P.getZ(i) * 11 - P.getY(i) * 5)) * .018; P.setXYZ(i, P.getX(i) * (1 + n), P.getY(i) * (1 + n * .6), P.getZ(i) * (1 + n)); } bloco.geometry.computeVertexNormals(); }
  bloco.position.y = .5; bloco.castShadow = bloco.receiveShadow = true; CUBO.add(bloco);
  const aco = new THREE.MeshPhongMaterial({ color: '#5d6066', specular: '#c8cad0', shininess: 50 });
  for (const z of [-.28, .28]) { const c = new THREE.Mesh(new THREE.BoxGeometry(1.03, 1.03, .05), aco); c.position.set(0, .5, z); c.castShadow = true; CUBO.add(c); }   // cintas (o miolo fica dentro do bloco)
  { const fita = new THREE.MeshPhongMaterial({ color: '#c8102e', specular: '#ff9aa8', shininess: 70 });   // rascunho 16: laço de presente (fitas em cruz + laço no canto de cima)
    for (const [w, d] of [[1.04, .1], [.1, 1.04]]) { const r = new THREE.Mesh(new THREE.BoxGeometry(w, 1.035, d), fita); r.position.set(.0, .5, 0); r.castShadow = true; CUBO.add(r); }
    const L = new THREE.Group(); L.position.set(.3, 1.04, .3);
    for (const s of [-1, 1]) { const al = new THREE.Mesh(new THREE.TorusGeometry(.13, .04, 10, 24), fita); al.scale.set(1, .7, .6); al.position.set(s * .13, .06, 0); al.rotation.set(0, 0, s * .5); al.castShadow = true; L.add(al);
      const pt = new THREE.Mesh(new THREE.BoxGeometry(.07, .22, .02), fita); pt.position.set(s * .07, -.04, .06); pt.rotation.z = s * .5; L.add(pt); }
    const no = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 10), fita); no.position.y = .05; L.add(no); L.rotation.y = .8; CUBO.add(L); }
  CUBO.position.set(1.45, 0, -2.9); CUBO.rotation.y = -.42; CUBO.scale.setScalar(.8); CUBO.visible = false; scene.add(CUBO); }   // rascunho 5: menor (50 cm)

// ---------- telão: celular gigante em pé no chão, com a tela do site ----------
const carrega = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('telão: sem', src); res(null); }; im.src = src; });
const NOMES = [...new Set(PL.planos.filter(p => p.tela).map(p => p.tela[0]))];
const IM = {}; await Promise.all(NOMES.map(async n => { IM[n] = { longa: await carrega(`assets/site/${n}.jpg`), tela: await carrega(`assets/site/${n}-tela.jpg`) }; }));
const TC = document.createElement('canvas'); TC.width = 780; TC.height = HC; const TX2 = TC.getContext('2d');
const TEX = new THREE.CanvasTexture(TC); TEX.colorSpace = THREE.SRGBColorSpace; TEX.anisotropy = 8;
const CAB_PX = 118, MENU = 112, RAIO_TELA = 92;   // raio do canto da tela em px
let TELA_K = '';
// barra de status do celular (hora, sinal, wi-fi, bateria) e cantos arredondados da tela: lê como celular de verdade
const barra = X => { X.fillStyle = '#0d0d10'; X.fillRect(0, 0, 780, BARRA); X.fillStyle = '#f2f2f4'; X.font = '600 30px Inter, Arial, sans-serif'; X.textBaseline = 'middle'; X.fillText('9:41', 58, BARRA / 2 + 2);
  for (let i = 0; i < 4; i++) X.fillRect(586 + i * 10, BARRA / 2 + 9 - (6 + i * 4), 7, 6 + i * 4);
  X.lineWidth = 4; X.strokeStyle = '#f2f2f4'; for (const r of [6, 13, 20]) { X.beginPath(); X.arc(648, BARRA / 2 + 10, r, -Math.PI * .75, -Math.PI * .25); X.stroke(); }
  X.lineWidth = 2.5; X.beginPath(); X.roundRect(676, BARRA / 2 - 9, 44, 20, 6); X.stroke(); X.fillRect(680, BARRA / 2 - 5, 30, 12); X.fillRect(722, BARRA / 2 - 3, 3, 8); };
const cantos = X => { X.save(); X.fillStyle = '#050506'; X.beginPath(); X.rect(0, 0, 780, HC); X.roundRect(0, 0, 780, HC, RAIO_TELA); X.fill('evenodd'); X.restore(); };
const desenhaTela = (nome, y, toque) => { const I = IM[nome]; if (!I || !I.longa) return; const yy = Math.round(clamp(y, 0, Math.max(0, I.longa.height - 1688)));
  const k = nome + yy + (toque ? toque.map(v => v.toFixed(2)).join() : ''); if (k === TELA_K) return; TELA_K = k;
  TX2.fillStyle = '#111'; TX2.fillRect(0, 0, 780, HC); TX2.drawImage(I.longa, 0, yy, 780, Math.min(1688, I.longa.height - yy), 0, BARRA, 780, Math.min(1688, I.longa.height - yy));
  if (I.tela) { TX2.drawImage(I.tela, 0, 0, 780, CAB_PX, 0, BARRA, 780, CAB_PX); TX2.drawImage(I.tela, 0, 1688 - MENU, 780, MENU, 0, HC - MENU, 780, MENU); }
  if (toque) { const [u, v, a] = toque; TX2.fillStyle = `rgba(255,255,255,${.35 * a})`; TX2.beginPath(); TX2.arc((u + 1) / 2 * 780, (1 - (v + 1) / 2) * HC, 46 + 30 * (1 - a), 0, 7); TX2.fill(); }
  barra(TX2); cantos(TX2); TEX.needsUpdate = true; };
const TELAO = new THREE.Group(); scene.add(TELAO);
// CELULAR (rascunho 4, Jose 16/12: "melhore a borda do celular"): corpo de cantos arredondados com aro de metal, tela de vidro com bordinha
// preta fina, ilha da câmera, botões na lateral, reflexo no vidro e um suporte de mesa
{ const bz = .045, W2 = TW / 2 + bz, H2 = TH / 2 + bz, R = .16, cy = TH / 2 + .19, prof = .05;
  const forma = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h);
    s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h); return s; };
  const corpoG = new THREE.ExtrudeGeometry(forma(W2, H2, R), { depth: prof, bevelEnabled: true, bevelThickness: .018, bevelSize: .018, bevelSegments: 4, curveSegments: 10 });
  const vidro = new THREE.MeshPhongMaterial({ color: '#050507', specular: '#3a3a44', shininess: 90 }), aro = new THREE.MeshPhongMaterial({ color: '#6e7078', specular: '#d8dae2', shininess: 60 });
  const corpo = new THREE.Mesh(corpoG, [vidro, aro]); corpo.position.set(0, cy, -prof / 2 - .018); corpo.castShadow = true; TELAO.add(corpo);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: TEX, toneMapped: false, fog: false }));
  tela.position.set(0, cy, prof / 2 + .0015); TELAO.add(tela);
  const ilha = new THREE.Mesh(new THREE.ShapeGeometry(forma(.075, .022, .022), 6), new THREE.MeshBasicMaterial({ color: '#000', fog: false }));
  ilha.position.set(0, cy + TH / 2 - BARRA / HC * TH / 2, prof / 2 + .003); TELAO.add(ilha);
  const lente = new THREE.Mesh(new THREE.CircleGeometry(.009, 16), new THREE.MeshBasicMaterial({ color: '#1b2440', fog: false })); lente.position.set(.05, ilha.position.y, prof / 2 + .0035); TELAO.add(lente);
  const brilho = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 512);
    g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(.32, 'rgba(255,255,255,.03)'); g.addColorStop(.36, 'rgba(255,255,255,.12)'); g.addColorStop(.42, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const reflexo = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: brilho, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
  reflexo.position.set(0, cy, prof / 2 + .004); TELAO.add(reflexo);
  for (const [x, y, h] of [[-W2 - .016, cy + TH * .28, .16], [-W2 - .016, cy + TH * .18, .16], [-W2 - .016, cy + TH * .36, .07], [W2 + .016, cy + TH * .24, .24]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(.018, h, .03), aro); b.position.set(x, y, 0); TELAO.add(b); }
  const sup = new THREE.MeshPhongMaterial({ color: '#202126', specular: '#555', shininess: 30 });
  const pe = new THREE.Mesh(new THREE.CylinderGeometry(.42, .46, .05, 40), sup); pe.position.set(0, .025, -.12); pe.castShadow = pe.receiveShadow = true; TELAO.add(pe);
  const haste = new THREE.Mesh(new THREE.BoxGeometry(.12, .5, .05), sup); haste.position.set(0, .26, -.2); haste.rotation.x = -.18; haste.castShadow = true; TELAO.add(haste);
  const garra = new THREE.Mesh(new THREE.BoxGeometry(TW * .7, .06, .14), sup); garra.position.set(0, .14, .01); garra.castShadow = true; TELAO.add(garra); }
TELAO.position.set(TX, 0, TZ); TELAO.rotation.y = .32;
const telaoY = f => { const t = linha(); if (f < t.desce) return 9; const u = (f - t.desce) / (t.pousa - t.desce);
  if (u < 1) return 9 * (1 - u * u); const q = f - t.pousa; return Math.abs(Math.sin(q * .5)) * .1 * Math.exp(-q / 5); };
const telaoEsc = f => { const t = linha(), q = f - t.pousa; if (q < 0) return [1 / 1.1, 1.1]; const s = 1 + mola(q, -.22, .9, 5); return [1 / Math.sqrt(s), s]; };   // squash ao bater no chão
const telaDe = f => { let k = -1; PL.planos.forEach((p, i) => { if (p.tela && CUT(i) <= f) k = i; }); if (k < 0) return null;
  const p = PL.planos[k], fim = k + 1 < PL.planos.length ? CUT(k + 1) : CUT(k) + 90, u = sm((f - CUT(k) - 6) / Math.max(1, fim - CUT(k) - 10));
  return [p.tela[0], lerp(p.tela[1], p.tela[2], u)]; };


const semCabeca = v => { B.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const cabeca = () => wp(B.Bip01_Head);
const mundo = f => { const t = linha(); FR = f; luz(); ESCONDE.forEach(o => { o.visible = false; }); dust.visible = false; shards.forEach(s => { s.m.visible = false; });
  const ty = telaoY(f), te = telaoEsc(f); TELAO.visible = f >= t.desce; TELAO.position.y = ty; TELAO.scale.set(te[0], te[1], te[0]); TELAO.updateMatrixWorld(true);
  // zumbi primeiro: a marreta mira a cabeça dele neste quadro
  ZB_PRENSA = false; const z = zumbi(f); if (z) { ZB.g.scale.set(1 / Math.sqrt(z[4]), z[4], 1 / Math.sqrt(z[4])); pose(ZB, { x: z[0], z: z[1], ry: z[2], clip: z[3] }); PZ.apoiar(ZB, 0); ZB.g.visible = true; }
  else if (f >= t.f16) { ZB.g.scale.set(PRENSA[0], PRENSA[1], PRENSA[2]); pose(ZB, { x: 1.45, z: -2.9, ry: -.42 + PRENSA[4], clip: ['z_getup', PRENSA[3], false] }); ZB_PRENSA = true; PZ.apoiar(ZB, 0);
    ZB.g.updateMatrixWorld(true); ZB.g.position.add(V(1.45, .92, -2.9).sub(wp(ZB.pz.bones.Bip01_Head))); { const q = (f - t.f16) / 9, dy = q < 1 ? 7 * (1 - q * q) : mola((f - t.f16 - 9), .12, 1.3, 3); ZB.g.position.y += dy; CUBO.position.y = dy; } ZB.g.visible = true; }   // rascunho 16: cabeça do zumbi saindo do topo; o bloco cai junto   // rascunho 11: bloco cai do céu
  else ZB.g.visible = false;
  const [px, pz] = posS(f), cs = corpoS(f); S.g.scale.set(cs.sx, cs.sy, cs.sx);
  veste(roupa(f));
  pose(S, { x: px, z: pz, ry: ryS(f), clip: clipS(f) }); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
  B.Bip01_Head.scale.setScalar(cabecaK(f)); const mk = maoK(f), hi = wp(B.Bip01_R_Hand).y > wp(B.Bip01_L_Hand).y ? 'R' : 'L';
  B.Bip01_R_Hand.scale.setScalar(hi === 'R' ? mk : 1); B.Bip01_L_Hand.scale.setScalar(hi === 'L' ? mk : 1);
  PZ.apoiar(S, 0); S.g.position.y += cs.dy - .012;   // rascunho 9: sola encostada (sem fresta de luz sob a bota) S.g.updateMatrixWorld(true);
  const m = NA_MAO(f); Object.entries(OBJ).forEach(([k, o]) => { o.visible = !!m[k]; });   // rádio e megafone: segura() no posClip
  // marreta do Chapolin: na mão direita, cabo na direção pedida (chapBracos) ou do antebraço; estica no golpe (smear)
  { const ry = S.g.rotation.y, X = V(Math.cos(ry), 0, -Math.sin(ry)), Y = V(0, 1, 0), F = V(Math.sin(ry), 0, Math.cos(ry)), sd = X.clone().multiplyScalar(LADO ? LADO.R : 1);
    MARRETA.visible = ROUPA === 'chap'; if (MARRETA.visible) { const ph = palmaW('R');   // o cabo passa pela palma (mão fechada no posClip)
      const e = eixoMar(f, X, Y, F), xb = sd.clone().addScaledVector(e, -sd.dot(e)).normalize(), zb = xb.clone().cross(e);
      MARRETA.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xb, e, zb)); MARRETA.position.copy(ph);
      MARRETA.rotateY(Math.PI / 2 * (1 - sm((f - t.vira) / 5) + sm((f - t.chap3) / 10)));   // na pose e no ombro a cabeça aparece de lado; no golpe a face aponta pro zumbi
      let sy = 1; if (f >= t.bate && f < t.chap3) { const al = MARTELO_ALVO(f); sy = f >= t.contato - 1 ? clamp(al.distanceTo(ph) / MAR_L, .6, 1.6) : 1 + .45 * sino((f - t.bate) / (t.contato - t.bate)); }
      MARRETA.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
      const qa = f - t.contato; MARRETA.userData.aperta(qa < 0 ? 0 : clamp(mola(qa, 1, .9, 5)), zb.y < 0 ? 1 : -1); } }
  ANTENAS.children.forEach((a, i) => { a.rotation.z = a.userData.lado * (.25 * Math.sin(f * .45 + i) * (giro(f) ? 1 : .3) + mola(f - t.pop, .5, 1.2, 6) + mola(f - t.contato, .4, 1.4, 5)); });
  nuvem(f, px, pz); poePersiana(f); CUBO.visible = f >= t.f16;
  { const v = clamp(volume(f) * 1.2); TRISTE.update(f < t.f13 ? f - t.f12 - 2 : -1, 999, v); BRAVA.update(f - t.f20 - 3, t.f21 - t.f20 - 3, v);
    // o fogo levanta o capacete como tampa de panela
    const q = f - t.f20 - 3, sobe = q > 0 && f < t.f21 ? lerp(.62 + .06 * Math.sin(q * 1.3), .07, sm((f - t.f21 + 7) / 5)) * sm(q / 8) : 0; CAPACETE.position.copy(CAP_P); CAPACETE.updateMatrixWorld(true);
    if (sobe) { const w = CAPACETE.getWorldPosition(new THREE.Vector3()).add(V(.02 * Math.sin(q * .9), sobe, 0)); CAPACETE.position.copy(CAPACETE.parent.worldToLocal(w)); } }
  OLHOS.update(f - t.f02 - 2, 32);                                                  // olhos que saltam ("Eu vi.")
  // nuvem de chuva só em cima dele ("Eu conto as minhas")
  { const q = f - t.f12 - 4, on = q >= 0 && f < t.f13 - 2, h = cabeca(); CHUVA_N.forEach((s, i) => { s.visible = on; if (!on) return; const e = sm(q / 6);
      s.material.color.set('#6c7280'); s.position.set(h.x + (i - 3) * .09, h.y + .5 + .05 * Math.sin(i * 2.1 + f * .1), h.z + .04 * Math.sin(i * 1.7)); s.scale.setScalar((.2 + .08 * RND(i + 40)) * e); });
    GOTAS.visible = on && q >= 7; if (GOTAS.visible) { const P = GOTAS.geometry.attributes.position; for (let i = 0; i < 18; i++) { const x = h.x + (RND(i) - .5) * .5, z = h.z + (RND(i + 9) - .5) * .25, y = h.y + .45 - ((f * .05 + RND(i + 3) * .7) % .7);
        P.setXYZ(i * 2, x, y, z); P.setXYZ(i * 2 + 1, x, y - .07, z); } P.needsUpdate = true; } }
  // rosto
  const ft = PL.planos[CUR].marca || PL.planos[CUR].fala, raiva = f >= t.f20 && f < t.f21 ? sm((f - t.f20) / 6) : 0;
  const cara = TRISTE.grupo.visible || BRAVA.grupo.visible;                        // a cara 3D cobre a pintada
  pintaRosto({ boca: cara ? 0 : clamp(volume(f) * 1.2) * (.35 + .65 * Math.abs(Math.sin(f * .48))),   // sílabas: abre e fecha ~4,5 vezes/s
    olho: cara ? 0 : (f >= t.f02 && f < t.f03 ? 0 : piscar(f)),
    sob: cara ? 0 : (f >= t.f02 && f < t.f03) || (f >= t.f09 && f < t.f09 + 30) || (f >= t.olha && f < t.ombro + 30) || (f >= t.lente + 6 && f < t.lente + 30) ? 1 : (ft === 'f12' ? .5 : ft === 'f08' || ft === 'f15' ? .6 * (.5 + .5 * Math.sin(f * .2)) : 0),
    raiva: (f >= t.pop && f < t.contato + 4 ? .6 : 0) || (f >= t.bravo && f < t.fecha + 10 ? sm((f - t.bravo) / 4) : 0) || (f >= t.arma && f < t.lente + 8 ? .8 : 0),
    vermelho: raiva || (f >= t.bravo && f < t.olhaCam + 4 ? .35 * sino((f - t.bravo) / 20) : 0), lisa: TRISTE.grupo.visible ? 1 : 0 });
  // zumbi
  const estr = f >= t.contato + 4 && f < t.levanta + 8, zc = z ? wp(ZB.pz.bones.Bip01_Head) : V(0, 0, 0);
  ESTRELAS.forEach((s, i) => { s.visible = estr; if (estr) { const a = f * .25 + i * 2.094; s.position.set(zc.x + Math.cos(a) * .3, zc.y + .22 + Math.sin(f * .3 + i) * .04, zc.z + Math.sin(a) * .3); } });
  // telão
  const tl = telaDe(f), al = alcance(f), toque = al.w > .6 && al.mao === 'perto' ? (() => { const l = TELAO.worldToLocal(al.alvo.clone()); return [l.x / (TW / 2), (l.y - TH / 2 - .19) / (TH / 2), al.w]; })() : null;
  if (tl) desenhaTela(tl[0], tl[1], toque); else if (f >= t.desce) desenhaTela('home', 0, toque);
  LUZ_TELA.position.set(TX + .5, 1.7 + ty, TZ + 1.2); LUZ_TELA.intensity = TELAO.visible ? (LUGAR ? LUGAR.telao() : 4.2) : 0;
  // efeitos
  if (f >= t.pousa) puff(TX, .05, TZ + .2, f - t.pousa, { n: 10, seed: 3, life: 34, spread: 1.4, rise: .35, size: .55, color: '#5d5c62', op: .45 });
  SAQUES().forEach((a, i) => { const ob = i < 2 ? B.Bip01_R_Hand : B.Bip01_L_Hand, p = wp(ob); puff(p.x, p.y - .1, p.z, f - a, { n: 6, seed: 11 + i * 5, life: 12, spread: .25, rise: .2, size: .12, color: '#e8e6df', op: .4 }); });
  for (const [a, d] of t.GIROS) puff(px, 1.1, pz, f - a - d + 2, { n: 10, seed: 23, life: 14, spread: .8, rise: .5, size: .3, color: '#f4f3ee', op: .45 });   // PÓ: a nuvem se desfaz
  if (f >= t.contato) { const hz = MARTELO_ALVO(t.contato); hitFx(hz.x - .05, hz.y + .05, hz.z + .1, f - t.contato, 0); }   // PÃ! (marreta)
  if (f >= t.f13 + 64) hitFx(px - .2, 1.5, .5, f - t.f13 - 64, 1);                         // 👊 Brabo
  sun.position.set(SX + 3, 6, 6); sun.target.position.set(SX - .3, 0, -.4); LUGAR?.sol(); sun.target.updateMatrixWorld();
  TREME = f >= t.contato && f < t.contato + 14 ? .035 * (1 - (f - t.contato) / 14) : f >= t.pop && f < t.pop + 8 ? .015 : f >= t.pousa && f < t.pousa + 12 ? .03 * (1 - (f - t.pousa) / 12) :
    f >= t.lente + 6 && f < t.lente + 16 ? .02 : f >= t.f20 + 5 && f < t.f21 ? .007 : 0;
  const foco = PL.planos[CUR].foco;
  if (foco === 'telao') return { x: TX, z: TZ };
  if (foco === 'meio') return { x: (px + TX) / 2, z: (pz + TZ) / 2 };
  if (foco === 'zumbi') return { x: (px + ZX1) / 2, z: .05 };
  if (foco === 'tudo') return { x: (px + ZX1 + TX) / 3, z: (pz + TZ + .1) / 3 };
  return { x: px, z: pz }; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
const olhar = (olho, alvo, f, fov = 50, a = 0, giro = 0) => { const o = olho.clone().add(mao(f, a));
  if (TREME) o.add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME));
  livre(o, alvo, fov); if (giro) camP.rotateZ(giro); CAM_POS.copy(o); LUGAR?.camera();
  TRINCA.update(f - linha().lente - 6); };                                           // quebra onde ele bateu (4ª parede)
const PRETO = document.getElementById('preto');
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, ry: 0, treme: () => {}, zumbi: f => { const z = zumbi(f); return z ? { x: z[0], z: z[1] } : { x: ZX1, z: .12 }; } });
const TAKES = takesDoPlano(PL, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { CUR = i; PRETO.style.opacity = 0; const cg = PL.planos[i].congela;
  if (cg != null) { const l2 = Math.min(lf, Math.round(cg * 30)); fn(l2, f - lf + l2, len, c); } else fn(lf, f, len, c); }));
