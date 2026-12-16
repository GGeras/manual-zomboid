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
// Tudo do jogo e do catálogo: PZ.SOBREVIVENTE (sem mochila), zumbi do jogo, clipes do jogo, objetos do jogo (walkietalkieusarmy, clipboard,
// pencil, fryingpan, megaphone), capacete militar e colete do jogo. Planos, câmeras, falas e telas: epsite.plano.json. UMA linha do tempo (mundo(f)).
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff, hitFx, dust, shards } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { criarMarreta, criarPiao, criarOlhos, criarTelaQuebrada, criarCaraTriste, criarCaraBrava } from './cinema/toon.js';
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
const luz = () => { scene.background.set(FUNDO); scene.fog = NEVOA; hemi.color.set('#8a90a8'); hemi.groundColor.set('#1a1a1e'); hemi.intensity = .95;
  sun.color.set('#ffd7b0'); sun.intensity = 3.0; scene.traverse(o => { if (o.userData.foraSite) o.intensity = 0; }); };

// ---------- quem atua ----------
const SX = .4;
const [TX, TZ] = TEL.pos, TW = TEL.largura, TH = TW * 1688 / 780;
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
  radio: naMao('Bip01_L_Hand', 'walkietalkieusarmy', [0, 0, Math.PI / 2]),
  prancheta: naMao('Bip01_L_Hand', 'clipboard', [Math.PI / 2, 0, 0]),
  lapis: naMao('Bip01_R_Hand', 'pencil', [0, 0, Math.PI / 2]),
  megafone: naMao('Bip01_L_Hand', 'megaphone', [0, -Math.PI / 2, 0], 2.4) };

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
// marreta de brinquedo do Chapolin (referência do Jose 15/12, cinema/toon.js): cabo no +Y do grupo, cabeça no alto, faces no ±Z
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
  T.lente = T.f24 + 40; return T; };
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
  [t.f05, 8, boca(t.f05), 0],
  [t.f06, 8, sempre('s_idle', 0), .5],
  [t.f07, 8, boca(t.f07), 0],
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
  [t.f13 + 22, 5, segura('s_thumbsup', t.f13 + 22, 24), 0],
  [t.f14, 8, sempre('s_idle', 0), .5],
  [t.f15, 8, um('s_lookleft', t.f15, .9), .4],
  [t.f15 + 50, 8, sempre('s_idle', 0), 1],
  [t.f16 + 6, 6, boca(t.f16 + 6), 0],
  [t.f18, 8, sempre('s_making', t.f18), 0],
  [t.f19, 8, sempre('s_idle', 0), .5],
  [t.f20, 4, sempre('s_idle', 0), .2],
  [t.f21, 8, sempre('s_idle', 0), .5],
  [t.f22, 8, boca(t.f22), 0],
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
  return { radio: em(t.f05, t.f06) || em(t.f07, t.f08) || em(t.f22, t.f23), prancheta: em(t.f10, t.f11) || em(t.f18, t.f19), lapis: em(t.f18, t.f19),
    megafone: em(t.f16 + 6, t.f18) }; };
// SAQUES do nada (hammerspace): puf de fumaça na mão quando o objeto aparece ou some
const SAQUES = () => { const t = linha(); return [t.f16 + 8, t.f18]; };

// ---------- rumo dele e deslocamento ----------
const giro = f => { for (const [a, d, r, v] of linha().GIROS) { const u = (f - a) / d; if (u >= 0 && u <= 1) return { u, d, a, r, v }; } return null; };
const roupa = f => { let r = 'normal'; for (const [a, d, ro] of [...linha().GIROS].sort((x, y) => x[0] - y[0])) if (f >= a + d * .5) r = ro; return r; };
const ryS = f => { const t = linha();
  let r = Math.PI / 2 * (sm((f - t.encara) / 6) - sm(f - t.pop + 1) + sm((f - t.vira) / 4) - sm((f - t.chap3) / 8));   // zumbi → câmera (pose) → zumbi (PÃ) → câmera
  { const al = alcance(f); if (al.mao === 'perto') r += -.75 * al.w; }                                                                         // vira 3/4 para o telão quando o braço estica
  r += .5 * (sm((f - t.f15 - 4) / 8) - sm((f - t.f15 - 48) / 10));                                  // olha o zumbi "amigo"
  const g = giro(f); if (g) r += Math.PI * 2 * g.v * sm(g.u);                                        // pião dentro da nuvem
  return r; };
const posS = f => { const t = linha(), u = sm((f - t.f24) / 34), l = -.15 * (sm((f - t.bate - 2) / 4) - sm((f - t.chap3) / 10));   // recua meio passo: a marreta (comprida) cabe entre ele e o zumbi
  return [SX - .25 * u + l, 0 + .75 * u]; };

// ---------- TOON: squash/stretch, pulo, cabeça e mão gigantes ----------
const corpoS = f => { const t = linha(); let sy = 1, dy = 0;
  { const q = f - t.pousa; if (q >= -3 && q < 0) sy -= .12 * sino((q + 3) / 3);                // antecipação do susto
    if (q >= 0 && q < 12) { dy = .5 * Math.sin(Math.PI * q / 12); sy += .16 * Math.sin(Math.PI * q / 12); }
    if (q >= 12) sy += mola(q - 12, -.16, .8, 5); }
  { const g = giro(f); if (g) { sy += (g.v > 2 ? .22 : .12) * sino(g.u) + .06 * Math.sin(f * 1.7) * sino(g.u); dy += (g.v > 2 ? .35 : .18) * sino(g.u); } }
  { const q = f - t.pop; if (q >= 0 && q < 30) { sy += mola(q, .28, 1.1, 5); dy += .12 * sino(q / 7); } }       // PÓ: surge esticado e assenta
  { const q = f - t.bate; if (q >= -6 && q < 0) sy -= .1 * sino((q + 6) / 6); }                                 // antecipação da marretada
  { const q = f - t.contato; if (q >= 0) sy += mola(q, -.1, 1.3, 4); }
  { const q = f - t.f20; if (q >= 0 && q < 90) sy += .05 * Math.sin(q * 1.9) * Math.exp(-q / 40); }
  { const q = f - t.f13 - 38; if (q >= 0) sy += mola(q, .08, .9, 6); }
  return { sx: 1 / Math.sqrt(sy), sy, dy }; };
const cabecaK = f => { const t = linha(); let k = 1;
  { const q = f - t.f02; if (q >= 0 && q < 40) k += .5 * sm(q / 3) + mola(q - 3, .12, 1.1, 4); }     // "Eu vi." — cabeça cresce (olhos arregalados)
  { const q = f - t.f20; if (q >= 0 && f < t.f21) k += .4 * sm(q / 8) + .025 * Math.sin(q * 2.3); }                // "Eu discordei de tudo." — incha
  { const q = f - t.f12; if (q >= 0 && f < t.f13) k += .5 * sm(q / 8); }                               // "Eu conto as minhas": olhão de choro
  return k; };
const maoK = f => { const t = linha(), q = f - t.f13 - 34;   // "Brabo" = f13 + 38 (medido na voz)
  return q < 0 ? 1 : 1 + (1.6 * sm(q / 5) + mola(q - 5, .25, 1.2, 4)) * (1 - sm((f - t.f14 + 6) / 6)); };   // joinha gigante
// braço que estica até um ponto (toon): [mão, alvo(f), peso]
const pontoTela = (u, v) => TELAO.localToWorld(V(u * TW / 2, TH / 2 + .19 + v * TH / 2, .1));
const alcance = f => { const t = linha(), J = [
    [t.f04 + 8, t.f05 - 4, q => pontoTela(-.1, .36 - .02 * Math.sin(q * .5))],                    // toca o endereço
    [t.f06 + 4, t.f07 - 2, q => pontoTela(.15, lerp(-.35, .25, sm(q / 40)))],                       // arrasta o chat
    [t.f11 + 4, t.f12 - 3, q => pontoTela(.1, lerp(-.3, .3, sm(q / 55)))],                          // rola a comunidade
    [t.f14 + 4, t.f15 - 4, q => pontoTela(.2, lerp(-.35, .3, sm(q / 90)))],                         // rola o perfil
    [t.f19 + 6, t.f20 - 3, q => pontoTela(-.5, .52 + .02 * Math.sin(q * .6))],                      // toca "sugerir tierlist"
    [t.f21 + 18, t.f22 - 3, q => pontoTela(0, lerp(-.3, .3, sm(q / 55)))]];                         // rola os guias
  for (const [a, b, alvo] of J) if (f >= a - 8 && f < b + 8) return { w: sm((f - a + 8) / 8) * (1 - sm((f - b) / 8)), alvo: alvo(f - a), mao: 'perto' };
  if (f >= t.encara + 8 && f < t.gira + 2) return { w: sm((f - t.encara - 8) / 5) * (1 - sm((f - t.gira + 6) / 6)), alvo: wp(ZB.pz.bones.Bip01_Head).add(V(-.14, -.05, 0)), mao: 'zumbi' };   // dedo no nariz
  if (f >= t.lente - 8 && f < t.lente + 22) return { w: sm((f - t.lente + 8) / 8) * (1 - sm((f - t.lente - 14) / 8)), alvo: CAM_POS.clone().lerp(cabeca(), .3), mao: 'longe' };
  return { w: 0 }; };

// ---------- CONVERSA + braço elástico: por cima da animação do jogo (pz.js chama h.posClip depois do clipe) ----------
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _qa = new THREE.Quaternion(), _qw = new THREE.Quaternion();
const giraW = (b, eixo, ang) => { if (!ang) return; b.parent.matrixWorld.decompose(_p, _q, _s); _qw.setFromAxisAngle(eixo, ang); _qa.copy(_q).invert().multiply(_qw).multiply(_q); b.quaternion.premultiply(_qa); };
const alinhaW = (b, de, para) => { b.parent.matrixWorld.decompose(_p, _q, _s); _qw.setFromUnitVectors(de, para); _qa.copy(_q).invert().multiply(_qw).multiply(_q); b.quaternion.premultiply(_qa); };
const refaz = h => { for (const b of h.pz.order) { b.updateMatrix(); b.matrixWorld.multiplyMatrices(b.parent.matrixWorld, b.matrix); } };
const wp = b => b.getWorldPosition(new THREE.Vector3());
let FR = 0, LADO = null;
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
S.posClip = h => { const f = FR;
  for (const n of ESTICA) { const b = B[n], u = b.userData; if (u.escrito && b.position.equals(u.escrito)) b.position.copy(u.antes); u.escrito = null; }
  refaz(h);
  const ry = h.g.rotation.y, X = V(Math.cos(ry), 0, -Math.sin(ry)), Y = V(0, 1, 0), Zf = V(Math.sin(ry), 0, Math.cos(ry));
  if (!LADO) { const c = wp(B.Bip01_Pelvis); LADO = { L: Math.sign(wp(B.Bip01_L_Hand).sub(c).dot(X)) || -1, R: Math.sign(wp(B.Bip01_R_Hand).sub(c).dot(X)) || 1 }; }
  // conversa: cabeça acena no volume da voz, tronco balança, braços marcam o ritmo quando estão livres
  const t = linha(), a = volume(f), a2 = volume(f - 4), w = livreS(f), fala = clamp(a * 3);
  giraW(B.Bip01_Spine1, Y, .07 * Math.sin(f * .027) + .04 * Math.sin(f * .061)); giraW(B.Bip01_Spine1, X, .05 * a); refaz(h);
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
  // braço elástico (toon force): estica a mão até o alvo, sem cotovelo dobrado
  const al = alcance(f); if (al.w > .001) {
    const lado = al.mao === 'perto' || al.mao === 'zumbi' ? (wp(B.Bip01_L_UpperArm).distanceTo(al.alvo) < wp(B.Bip01_R_UpperArm).distanceTo(al.alvo) ? 'L' : 'R') : 'R';
    const Ua = B[`Bip01_${lado}_UpperArm`], Fo = B[`Bip01_${lado}_Forearm`], Ha = B[`Bip01_${lado}_Hand`];
    const pu0 = wp(Ua), pf0 = wp(Fo), ph0 = wp(Ha), l0 = pf0.distanceTo(pu0) + ph0.distanceTo(pf0);
    const q0 = Ua.quaternion.clone(), q1 = Fo.quaternion.clone();
    alinhaW(Fo, ph0.clone().sub(pf0).normalize(), pf0.clone().sub(pu0).normalize()); refaz(h);
    const ph1 = wp(Ha); alinhaW(Ua, ph1.sub(pu0).normalize(), al.alvo.clone().sub(pu0).normalize());
    Ua.quaternion.copy(q0.slerp(Ua.quaternion, al.w)); Fo.quaternion.copy(q1.slerp(Fo.quaternion, al.w));
    const k = lerp(1, Math.max(1, al.alvo.distanceTo(pu0) / l0), al.w);
    for (const b of [Fo, Ha]) { b.userData.antes = b.position.clone(); b.position.multiplyScalar(k); b.userData.escrito = b.position.clone(); }
    refaz(h); } };

// ---------- zumbi: [x, z, ry, clipe, achata] ----------
const ZX0 = 3.6, ZX1 = SX + .95;
const zumbi = f => { const t = linha();
  if (f < t.zEntra) return null;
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

// ---------- telão: celular gigante em pé no chão, com a tela do site ----------
const carrega = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('telão: sem', src); res(null); }; im.src = src; });
const NOMES = [...new Set(PL.planos.filter(p => p.tela).map(p => p.tela[0]))];
const IM = {}; await Promise.all(NOMES.map(async n => { IM[n] = { longa: await carrega(`assets/site/${n}.jpg`), tela: await carrega(`assets/site/${n}-tela.jpg`) }; }));
const TC = document.createElement('canvas'); TC.width = 780; TC.height = 1688; const TX2 = TC.getContext('2d');
const TEX = new THREE.CanvasTexture(TC); TEX.colorSpace = THREE.SRGBColorSpace; TEX.anisotropy = 8;
const CAB_PX = 118, MENU = 112;
let TELA_K = '';
const desenhaTela = (nome, y, toque) => { const I = IM[nome]; if (!I || !I.longa) return; const yy = Math.round(clamp(y, 0, Math.max(0, I.longa.height - 1688)));
  const k = nome + yy + (toque ? toque.map(v => v.toFixed(2)).join() : ''); if (k === TELA_K) return; TELA_K = k;
  TX2.fillStyle = '#111'; TX2.fillRect(0, 0, 780, 1688); TX2.drawImage(I.longa, 0, yy, 780, Math.min(1688, I.longa.height - yy), 0, 0, 780, Math.min(1688, I.longa.height - yy));
  if (I.tela) { TX2.drawImage(I.tela, 0, 0, 780, CAB_PX, 0, 0, 780, CAB_PX); TX2.drawImage(I.tela, 0, 1688 - MENU, 780, MENU, 0, 1688 - MENU, 780, MENU); }
  if (toque) { const [u, v, a] = toque; TX2.fillStyle = `rgba(255,255,255,${.35 * a})`; TX2.beginPath(); TX2.arc((u + 1) / 2 * 780, (1 - (v + 1) / 2) * 1688, 46 + 30 * (1 - a), 0, 7); TX2.fill(); }
  TEX.needsUpdate = true; };
const TELAO = new THREE.Group(); scene.add(TELAO);
{ const borda = .07, corpo = new THREE.Mesh(new THREE.BoxGeometry(TW + borda * 2, TH + borda * 2, .09), new THREE.MeshLambertMaterial({ color: '#141416' }));
  corpo.position.y = TH / 2 + borda + .12; corpo.castShadow = true; TELAO.add(corpo);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: TEX, toneMapped: false, fog: false }));
  tela.position.set(0, corpo.position.y, .047); TELAO.add(tela);
  const pe = new THREE.Mesh(new THREE.BoxGeometry(.9, .12, .55), new THREE.MeshLambertMaterial({ color: '#1b1b1e' })); pe.position.y = .06; pe.castShadow = pe.receiveShadow = true; TELAO.add(pe); }
TELAO.position.set(TX, 0, TZ); TELAO.rotation.y = .32;
const telaoY = f => { const t = linha(); if (f < t.desce) return 9; const u = (f - t.desce) / (t.pousa - t.desce);
  if (u < 1) return 9 * (1 - u * u); const q = f - t.pousa; return Math.abs(Math.sin(q * .5)) * .1 * Math.exp(-q / 5); };
const telaoEsc = f => { const t = linha(), q = f - t.pousa; if (q < 0) return [1 / 1.1, 1.1]; const s = 1 + mola(q, -.22, .9, 5); return [1 / Math.sqrt(s), s]; };   // squash ao bater no chão
const telaDe = f => { let k = -1; PL.planos.forEach((p, i) => { if (p.tela && CUT(i) <= f) k = i; }); if (k < 0) return null;
  const p = PL.planos[k], fim = k + 1 < PL.planos.length ? CUT(k + 1) : CUT(k) + 90, u = sm((f - CUT(k) - 6) / Math.max(1, fim - CUT(k) - 10));
  return [p.tela[0], lerp(p.tela[1], p.tela[2], u)]; };

let CUR = 0, TREME = 0, CAM_POS = V(0, 1.6, 3);
const semCabeca = v => { B.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const cabeca = () => wp(B.Bip01_Head);
const mundo = f => { const t = linha(); FR = f; luz(); ESCONDE.forEach(o => { o.visible = false; }); dust.visible = false; shards.forEach(s => { s.m.visible = false; });
  const ty = telaoY(f), te = telaoEsc(f); TELAO.visible = f >= t.desce; TELAO.position.y = ty; TELAO.scale.set(te[0], te[1], te[0]); TELAO.updateMatrixWorld(true);
  // zumbi primeiro: a marreta mira a cabeça dele neste quadro
  const z = zumbi(f); if (z) { ZB.g.scale.set(1 / Math.sqrt(z[4]), z[4], 1 / Math.sqrt(z[4])); pose(ZB, { x: z[0], z: z[1], ry: z[2], clip: z[3] }); PZ.apoiar(ZB, 0); ZB.g.visible = true; } else ZB.g.visible = false;
  const [px, pz] = posS(f), cs = corpoS(f); S.g.scale.set(cs.sx, cs.sy, cs.sx);
  veste(roupa(f));
  pose(S, { x: px, z: pz, ry: ryS(f), clip: clipS(f) }); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
  B.Bip01_Head.scale.setScalar(cabecaK(f)); const mk = maoK(f), hi = wp(B.Bip01_R_Hand).y > wp(B.Bip01_L_Hand).y ? 'R' : 'L';
  B.Bip01_R_Hand.scale.setScalar(hi === 'R' ? mk : 1); B.Bip01_L_Hand.scale.setScalar(hi === 'L' ? mk : 1);
  PZ.apoiar(S, 0); S.g.position.y += cs.dy; S.g.updateMatrixWorld(true);
  const m = NA_MAO(f); Object.entries(OBJ).forEach(([k, o]) => { o.visible = !!m[k]; });
  // marreta do Chapolin: na mão direita, cabo na direção pedida (chapBracos) ou do antebraço; estica no golpe (smear)
  { const ry = S.g.rotation.y, X = V(Math.cos(ry), 0, -Math.sin(ry)), Y = V(0, 1, 0), F = V(Math.sin(ry), 0, Math.cos(ry)), sd = X.clone().multiplyScalar(LADO ? LADO.R : 1);
    MARRETA.visible = ROUPA === 'chap'; if (MARRETA.visible) { const ch = chapBracos(f, X, Y, F), ph = wp(B.Bip01_R_Hand), fa = ph.clone().sub(wp(B.Bip01_R_Forearm)).normalize();
      const e = ch && ch.wR > .01 ? ch.eixo(sd).lerp(fa, 1 - ch.wR).normalize() : fa;
      { const min = -(ph.y - .02) / (MAR_L + .26); if (e.y < min) { const h = V(e.x, 0, e.z).addScaledVector(sd, .5).normalize(); e.copy(h.multiplyScalar(Math.sqrt(1 - min * min))); e.y = min; } }   // abaixada, encosta no chão em vez de atravessar
      const xb = sd.clone().addScaledVector(e, -sd.dot(e)).normalize(), zb = xb.clone().cross(e);
      MARRETA.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xb, e, zb)); MARRETA.position.copy(ph).addScaledVector(e, -.03);
      MARRETA.rotateY(Math.PI / 2 * (1 - sm((f - t.vira) / 5) + sm((f - t.chap3) / 10)));   // na pose e no ombro a cabeça aparece de lado; no golpe a face aponta pro zumbi
      let sy = 1; if (f >= t.bate && f < t.chap3) { const al = MARTELO_ALVO(f); sy = f >= t.contato - 1 ? clamp(al.distanceTo(ph) / MAR_L, .6, 1.6) : 1 + .45 * sino((f - t.bate) / (t.contato - t.bate)); }
      MARRETA.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
      const qa = f - t.contato; MARRETA.userData.aperta(qa < 0 ? 0 : clamp(mola(qa, 1, .9, 5)), zb.y < 0 ? 1 : -1); } }
  ANTENAS.children.forEach((a, i) => { a.rotation.z = a.userData.lado * (.25 * Math.sin(f * .45 + i) * (giro(f) ? 1 : .3) + mola(f - t.pop, .5, 1.2, 6) + mola(f - t.contato, .4, 1.4, 5)); });
  nuvem(f, px, pz);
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
    raiva: (f >= t.pop && f < t.contato + 4 ? .6 : 0), vermelho: raiva, lisa: TRISTE.grupo.visible ? 1 : 0 });
  // zumbi
  const estr = f >= t.contato + 4 && f < t.levanta + 8, zc = z ? wp(ZB.pz.bones.Bip01_Head) : V(0, 0, 0);
  ESTRELAS.forEach((s, i) => { s.visible = estr; if (estr) { const a = f * .25 + i * 2.094; s.position.set(zc.x + Math.cos(a) * .3, zc.y + .22 + Math.sin(f * .3 + i) * .04, zc.z + Math.sin(a) * .3); } });
  // telão
  const tl = telaDe(f), al = alcance(f), toque = al.w > .6 && al.mao === 'perto' ? (() => { const l = TELAO.worldToLocal(al.alvo.clone()); return [l.x / (TW / 2), (l.y - TH / 2 - .19) / (TH / 2), al.w]; })() : null;
  if (tl) desenhaTela(tl[0], tl[1], toque); else if (f >= t.desce) desenhaTela('home', 0, toque);
  LUZ_TELA.position.set(TX + .5, 1.7 + ty, TZ + 1.2); LUZ_TELA.intensity = TELAO.visible ? 4.2 : 0;
  // efeitos
  if (f >= t.pousa) puff(TX, .05, TZ + .2, f - t.pousa, { n: 10, seed: 3, life: 34, spread: 1.4, rise: .35, size: .55, color: '#5d5c62', op: .45 });
  SAQUES().forEach((a, i) => { const ob = i < 2 ? B.Bip01_R_Hand : B.Bip01_L_Hand, p = wp(ob); puff(p.x, p.y - .1, p.z, f - a, { n: 7, seed: 11 + i * 5, life: 18, spread: .35, rise: .25, size: .22, color: '#e8e6df', op: .7 }); });
  for (const [a, d] of t.GIROS) puff(px, 1.1, pz, f - a - d + 2, { n: 10, seed: 23, life: 14, spread: .8, rise: .5, size: .3, color: '#f4f3ee', op: .45 });   // PÓ: a nuvem se desfaz
  if (f >= t.contato) { const hz = MARTELO_ALVO(t.contato); hitFx(hz.x - .05, hz.y + .05, hz.z + .1, f - t.contato, 0); }   // PÃ! (marreta)
  if (f >= t.f13 + 38) hitFx(px - .2, 1.5, .5, f - t.f13 - 38, 1);                         // 👊 Brabo
  sun.position.set(SX + 3, 6, 6); sun.target.position.set(SX - .3, 0, -.4); sun.target.updateMatrixWorld();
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
  livre(o, alvo, fov); if (giro) camP.rotateZ(giro); CAM_POS.copy(o);
  TRINCA.update(f - linha().lente - 6); };                                           // quebra onde ele bateu (4ª parede)
const PRETO = document.getElementById('preto');
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, ry: 0, treme: () => {}, zumbi: f => { const z = zumbi(f); return z ? { x: z[0], z: z[1] } : { x: ZX1, z: .12 }; } });
const TAKES = takesDoPlano(PL, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { CUR = i; PRETO.style.opacity = 0; const cg = PL.planos[i].congela;
  if (cg != null) { const l2 = Math.min(lf, Math.round(cg * 30)); fn(l2, f - lf + l2, len, c); } else fn(lf, f, len, c); }));
