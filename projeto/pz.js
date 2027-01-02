// PZ — modelos ORIGINAIS do Project Zomboid (corpo, cabelo, roupas, mochilas, itens, veículos) dentro do engine.
// As malhas e texturas vêm da pasta media do jogo (convertidas por pz/convert.py -> assets/pz/models.js e tex.js).
// O personagem continua sendo animado pelo mesmo "esqueleto guia" do engine (hips, spine, neck, aL/aR, lL/lR, grip):
// a cada frame o esqueleto do jogo (Bip01) copia a posição e a rotação das juntas do guia. Por isso pose(), ACT,
// zDead, sit, slump etc. funcionam sem mudança.
import * as THREE from './runtime/hero3d/vendor/three.module.js';
import MODELS from './assets/pz/models.js';
import ANIMAIS from './assets/animais.js';
for (const k of ['skel', 'mesh', 'clips']) Object.assign(MODELS[k], ANIMAIS[k]);
for (const [k, de] of Object.entries(ANIMAIS.alias || {})) { MODELS.skel[k] = MODELS.skel[de]; MODELS.mesh[k] = MODELS.mesh[de]; }   // animal podre (A_cowpodre...): mesma malha e esqueleto da espécie, textura *_Rotting (add_animais.py APELIDO)
Object.assign(TEX, ANIMAIS.tex || {});   // texturas originais do jogo por raça (add_animais.py VARIANTES)   // animais B42 (PZ.animalPZ/animalClip)
import TEX from './assets/pz/tex.js';
import VEIC from './assets/pz/veiculos/_index.js';   // veículos do jogo (add_veiculos.py): rodas, escala e skins do script
import PORTAS from './assets/pz/portas.js';   // portas 3D do jogo (add_portas.py, B42 models_X/IsoObject)
import GASTO from './assets/pz/gasto.js';
Object.assign(TEX, GASTO);
Object.assign(MODELS.mesh, PORTAS.mesh); Object.assign(TEX, PORTAS.tex);

const IMG = {};
export const ready = Promise.all(Object.entries(TEX).map(([k, src]) => new Promise(res => { const im = new Image(); im.onload = () => { IMG[k] = im; res(); }; im.onerror = () => res(); im.src = src; }))).then(() => loadVeiculos(VEIC_BASE));   // + os 7 carros de sempre (vehicle() síncrono)
export const hasTex = n => !!IMG[n];
export const img = n => IMG[n];   // imagem do jogo já carregada (ex.: blood_overlay, bloodmask_*, holemask_*)

// ---------- texturas: camadas do jogo (pele + roupas pintadas no corpo), com tinta e máscaras ----------
const cnv = (S = 256, hd = false) => { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.imageSmoothingEnabled = hd; if (hd) x.imageSmoothingQuality = 'high'; return { c, x }; };
const TMPS = {};
// tint: cor que multiplica a textura (como o jogo faz nas roupas "TINT"); gain: clareia antes de tingir (para pintar texturas escuras)
// TRAMA (revisão 04/12, 2ª, Jose: "melhore a resolução e a roupa/textura"): no modo hd cada ROUPA ganha a trama do tecido por cima do desenho do
// jogo (overlay cinza-médio: não muda a cor nem as costuras): sarja diagonal no jeans, malha fina na camiseta/jaqueta, lona na mochila, couro liso no calçado
const TRAMAS = {}, TECIDO = n => /jean/.test(n) ? 'sarja' : /shoe|boot/.test(n) ? 'couro' : /bag|jacket/.test(n) ? 'lona' : /shirt|sweater|hoodie|dress|skirt/.test(n) ? 'malha' : null;
function trama(S, tipo) { const k = S + tipo; if (TRAMAS[k]) return TRAMAS[k]; const { c, x } = cnv(S), D = x.createImageData(S, S), d = D.data; let r = 7;
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < S; y++) for (let i = 0; i < S; i++) { let v = 0;
    if (tipo === 'sarja') v = ((i + y) % 4 < 2 ? 14 : -12) + (rnd() - .5) * 16 + (((i - y) & 31) < 2 ? -6 : 0);      // diagonais da sarja + fio irregular
    else if (tipo === 'malha') v = ((i % 3 === 0) !== (y % 3 === 0) ? 8 : -5) + (rnd() - .5) * 12;                    // pontos da malha
    else if (tipo === 'lona') v = ((i % 4 < 2) === (y % 4 < 2) ? 10 : -10) + (rnd() - .5) * 10;                        // trama cruzada da lona
    else v = (rnd() - .5) * 10;                                                                                        // couro: só granulado
    const o = (y * S + i) * 4; d[o] = d[o + 1] = d[o + 2] = 128 + v; d[o + 3] = 255; }
  x.putImageData(D, 0, 0); return TRAMAS[k] = c; }
function drawLayer(x, name, tint, gain) { const im = IMG[name], S = x.canvas.width, hd = x.imageSmoothingEnabled; if (!im) { console.warn('pz: textura ausente:', name); return; }
  const tec = hd && TECIDO(name);
  if (!tint && !gain && !tec) { x.drawImage(im, 0, 0, S, S); return; }
  const T = TMPS[S + (hd ? 'hd' : '')] || (TMPS[S + (hd ? 'hd' : '')] = cnv(S, hd)), t = T.x; t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, S, S); t.filter = gain ? `${tint ? 'grayscale(1) ' : ''}brightness(${gain})` : 'none'; t.drawImage(im, 0, 0, S, S); t.filter = 'none';
  if (tint) { t.globalCompositeOperation = 'multiply'; t.fillStyle = tint; t.fillRect(0, 0, S, S); }
  if (tec) { t.globalCompositeOperation = 'overlay'; t.drawImage(trama(S, tec), 0, 0); }
  t.globalCompositeOperation = 'destination-in'; t.drawImage(im, 0, 0, S, S); x.drawImage(T.c, 0, 0); }
// layers: ['nome' | ['nome', '#tinta', ganho]] de baixo para cima; masks: regiões do corpo a esconder (sob roupas de malha); blood: manchas extras; fill: cor de fundo (pintura de carro)
// hd (revisão 04/12, personagem fixo): monta as camadas do jogo em 1024 px com suavização boa e filtro linear — sem os pixels "escada"
// quando a câmera chega perto (o jogo também filtra a textura do personagem); as costuras, a trama do jeans e os detalhes ficam nítidos
export function texture(layers, { masks = [], blood = 0, seed = 1, size = 256, fill = null, hd = false } = {}) { const { c, x } = cnv(size, hd);
  if (fill) { x.fillStyle = fill; x.fillRect(0, 0, size, size); }
  layers.forEach(L => { if (L) Array.isArray(L) ? drawLayer(x, L[0], L[1], L[2]) : drawLayer(x, L); });
  if (blood) { x.globalCompositeOperation = 'source-atop'; let r = seed * 9301 + 49297; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < blood * 9; i++) { const px = 30 + rnd() * 196, py = 30 + rnd() * 215, rr = 1.5 + rnd() * 4.5; x.fillStyle = `rgba(${52 + rnd() * 24 | 0},${4 + rnd() * 6 | 0},${6 + rnd() * 6 | 0},${.45 + rnd() * .35})`;
      for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(px + (rnd() - .5) * rr * 2.4, py + (rnd() - .5) * rr * 3.4, rr * (.25 + rnd() * .6), rr * (.4 + rnd() * 1.1), rnd() * 3, 0, 7); x.fill(); } }
    x.globalCompositeOperation = 'source-over'; }
  masks.forEach(m => { if (IMG[m]) { x.globalCompositeOperation = 'destination-out'; x.drawImage(IMG[m], 0, 0, size, size); } }); x.globalCompositeOperation = 'source-over';
  if (hd) nitidez(x, size);
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = hd ? THREE.LinearFilter : THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = hd ? 8 : 4; return t; }
// nitidez (hd): máscara de desfocagem 3×3 depois de ampliar 256 → 1024 — devolve o contorno das costuras, bolsos e cadarços que a ampliação amacia
function nitidez(x, S, a = .45) { const D = x.getImageData(0, 0, S, S), d = D.data, o = new Uint8ClampedArray(d);
  for (let y = 1; y < S - 1; y++) for (let i = 1; i < S - 1; i++) { const p = (y * S + i) * 4; if (!d[p + 3]) continue;
    for (let c = 0; c < 3; c++) { const m = (o[p + c - 4] + o[p + c + 4] + o[p + c - S * 4] + o[p + c + S * 4]) / 4; d[p + c] = o[p + c] + a * (o[p + c] - m) * 4; } }
  x.putImageData(D, 0, 0); }
// ROUPA GASTA (EP61, Bruno 22/12: "sangue, rasgado"): as máscaras do próprio jogo (textures/BloodTextures e HoleTextures, por parte do corpo) sobre a
// roupa e a pele, como o jogo faz. o.gasto = { sangue: { chest: .9, ... }, rasgo: ['uarml', ...], sujeira: .5 }. Partes: chest back stomach neck head
// uarml uarmr larml larmr handl handr ulegl ulegr llegl llegr. Rasgo fura a roupa de fora (malha e pintada) e deixa ver o que está por baixo.
const recorte = (S, nome, cor, op) => { const { c, x } = cnv(S, true); x.drawImage(IMG[nome], 0, 0, S, S); if (cor) { x.globalCompositeOperation = op || 'source-in'; x.fillStyle = cor; x.fillRect(0, 0, S, S); } return { c, x }; };
const furo = (x, S, partes, grosso = 2) => { x.globalCompositeOperation = 'destination-out'; partes.forEach(p => { if (IMG['holemask_' + p]) for (let k = 0; k < grosso; k++) x.drawImage(IMG['holemask_' + p], 0, 0, S, S); }); x.globalCompositeOperation = 'source-over'; };
function suja(x, S, g) { x.globalCompositeOperation = 'source-atop';
  if (g.sujeira && IMG.grime_overlay) { x.globalAlpha = g.sujeira; x.drawImage(IMG.grime_overlay, 0, 0, S, S); x.globalAlpha = 1; }
  for (const [p, k] of Object.entries(g.sangue || {})) { if (!IMG['bloodmask_' + p]) { console.error('pz: parte sem máscara de sangue: ' + p); continue; }
    const m = recorte(S, 'bloodmask_' + p, '#5a0a0c'); x.globalAlpha = k * .75; x.drawImage(m.c, 0, 0);   // a mancha da parte
    const o = recorte(S, 'bloodmask_' + p); o.x.globalCompositeOperation = 'source-in'; o.x.drawImage(IMG.blood_overlay, 0, 0, S, S); o.x.globalCompositeOperation = 'source-atop'; o.x.fillStyle = 'rgba(40,0,4,.45)'; o.x.fillRect(0, 0, S, S);
    x.globalAlpha = Math.min(1, k * 1.2); x.drawImage(o.c, 0, 0); x.globalAlpha = 1; }   // os respingos do jogo por cima
  x.globalCompositeOperation = 'source-over'; }
export const gasta = (t, S, g, rasga = false) => texGasta(t, S, g, rasga);
export const rasga = (x, S, partes, grosso) => furo(x, S, partes, grosso);
const texGasta = (t, S, g, rasga) => { const x = t.image.getContext('2d'); suja(x, S, g); if (rasga) furo(x, S, g.rasgo || []); t.needsUpdate = true; return t; };
// corpo + roupa pintada: a pele fica inteira; a roupa pintada (calça, camiseta) é furada; a máscara da peça de malha não apaga a pele sob o furo dela
function corpoGasto(o, S, hd) { const g = o.gasto, base = texture([o.skin], { size: S, hd }), x = base.image.getContext('2d'), roupa = texture(o.layers || [], { size: S, hd }), pernas = (g.rasgo || []).filter(p => /leg/.test(p));
  furo(roupa.image.getContext('2d'), S, pernas); x.drawImage(roupa.image, 0, 0);
  const { c, x: m } = cnv(S, true); (o.masks || []).forEach(n => { if (IMG[n]) m.drawImage(IMG[n], 0, 0, S, S); }); furo(m, S, (g.rasgo || []).filter(p => !/leg/.test(p)), 4);
  x.globalCompositeOperation = 'destination-out'; x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-over'; return texGasta(base, S, g, false); }
const TC = {};
export function tex(name, tint, gain, hd = false) { const k = name + (tint || '') + (gain || '') + (hd ? 'hd' : ''); return TC[k] || (TC[k] = texture([[name, tint, gain]], { size: hd ? 1024 : IMG[name] ? Math.max(256, IMG[name].width) : 256, hd })); }
// emissive leve com a própria textura: o personagem não some nas cenas escuras (o jogo também ilumina os personagens por igual)
const material = (map, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ map, alphaTest: .5, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: .2 }, o));

// ---------- geometria ----------
const GC = {};
function geom(name) { if (GC[name]) return GC[name]; const m = MODELS.mesh[name]; if (!m) throw new Error('pz: malha ausente: ' + name);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3));
  if (m.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2)); g.setIndex(m.idx);
  if (m.uv2) g.setAttribute('uv1', new THREE.Float32BufferAttribute(m.uv2, 2));   // 2º canal (13/12): ferrugem e dano dos veículos
  if (m.nrm) g.setAttribute('normal', new THREE.Float32BufferAttribute(m.nrm, 3)); else g.computeVertexNormals();
  if (m.si) { g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(m.si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(m.sw, 4)); }
  return GC[name] = g; }
export const hasMesh = n => !!MODELS.mesh[n];
// ESCALA DO JOGO (Bruno 21/12, "o mundo cresce ×1,29"): no jogo todo modelo (personagem, bicho, item) passa por Core.ModelScale = 1,5 e o corpo
// (MaleBody.x) mede 0,98: personagem com 1,47 ladrilho = 0,60 do andar (2,449). O motor monta o personagem pela perna (s ≈ 1,94: 1,90 de altura,
// 0,78 do andar). fatorJogo() = 1,5 / s: o kit (tomada.js) encolhe personagem, bicho e item por ele e a câmera aproxima 1 / fator (o personagem
// fica do mesmo tamanho na tela, o mundo de desenho 29% maior em volta). Episódios até o 59 e a Sandbox não usam (fator 1).
export const ESCALA_JOGO = 1.5;
export const fatorJogo = (sex = 'M') => ESCALA_JOGO / info(sex).s;

// ---------- esqueleto do jogo + medidas ----------
const M4 = a => new THREE.Matrix4().fromArray(a);   // DirectX (vetor-linha) -> three (vetor-coluna): mesma lista de números
function bindInfo(sex) { const W = {}, P = {}; for (const b of MODELS.skel[sex]) { const L = M4(b.m); W[b.n] = b.p ? W[b.p].clone().multiply(L) : L; P[b.n] = new THREE.Vector3().setFromMatrixPosition(W[b.n]); } return P; }
const INFO = {};
function info(sex) { if (INFO[sex]) return INFO[sex]; const P = bindInfo(sex), d = (a, b) => P[a].distanceTo(P[b]);
  const body = MODELS.mesh[sex + '_body']; let minY = 1e9; for (let i = 1; i < body.pos.length; i += 3) minY = Math.min(minY, body.pos[i]);
  // escala: com as pernas na vertical e o quadril do guia em 0,95 o pé encosta no chão
  const side = 'R', lt = d(`Bip01_${side}_Thigh`, `Bip01_${side}_Calf`), lc = d(`Bip01_${side}_Calf`, `Bip01_${side}_Foot`), ankle = P[`Bip01_${side}_Foot`].y - minY;
  const drop = P.Bip01_Pelvis.y - P[`Bip01_${side}_Thigh`].y, s = .95 / (lt + lc + ankle + drop);
  return INFO[sex] = { P, s }; }

const BONE_DRV = { Bip01_Pelvis: 'hips', Bip01_Spine: 'spine', Bip01_Head: 'neck', Bip01_R_UpperArm: 'aRa', Bip01_R_Forearm: 'aRe', Bip01_L_UpperArm: 'aLa', Bip01_L_Forearm: 'aLe',
  Bip01_R_Thigh: 'lRl', Bip01_R_Calf: 'lRk', Bip01_L_Thigh: 'lLl', Bip01_L_Calf: 'lLk' };
const CHILD = { Bip01_R_UpperArm: 'Bip01_R_Forearm', Bip01_R_Forearm: 'Bip01_R_Hand', Bip01_L_UpperArm: 'Bip01_L_Forearm', Bip01_L_Forearm: 'Bip01_L_Hand',
  Bip01_R_Thigh: 'Bip01_R_Calf', Bip01_R_Calf: 'Bip01_R_Foot', Bip01_L_Thigh: 'Bip01_L_Calf', Bip01_L_Calf: 'Bip01_L_Foot' };
const DOWN = new THREE.Vector3(0, -1, 0);
const ALL = [];   // todos os humanoides PZ (para sincronizar antes de desenhar)

// o: { sex: 'M'|'F', skin: 'malebody01', layers: [...], masks: [...], hair: 'short', hairColor: '#4a2e1a', wear: [['M_jacket', 'jacket_white', '#3e5a3a']], pack: ['M_schoolbag','schoolbag_black','#5b4630'],
//      blood, zombie, seed, bat }
// CORPO SOB O CASACO (Klistro 02/01): o tronco do corpo atravessava a jaqueta (mancha clara no peito). A jaqueta fica com a forma do jogo
// (abrir a peça deixou o personagem inchado); quem recua é o corpo, só os vértices presos à coluna, que a peça cobre. Pescoço e braços não mudam.
// GOLA EM V: perto do decote (acima de GOLA na malha de ligação) o recuo some, senão a abertura mostra o avesso da jaqueta (medido: .79 fura, .76 fecha).
const CASACO = /jacket|coat|boiler|hoodie|jumper|suit/i, RECUO = .03, GOLA = .76, GR = new Map();
export function corpoRecuado(g, ossos, d = RECUO) { const k = g.uuid + d; let c = GR.get(k); if (c) return c; c = g.clone(); const P = c.attributes.position, N = c.attributes.normal, I = c.attributes.skinIndex, W = c.attributes.skinWeight;
  for (let i = 0; i < P.count; i++) { let w = 0; for (let j = 0; j < 4; j++) if (/Spine/.test(ossos[I.getComponent(i, j)] || '')) w += W.getComponent(i, j);
    const r = d * w * Math.max(0, Math.min(1, (GOLA - P.getY(i)) / .04));
    if (r > 0) P.setXYZ(i, P.getX(i) - N.getX(i) * r, P.getY(i) - N.getY(i) * r, P.getZ(i) - N.getZ(i) * r); }
  P.needsUpdate = true; GR.set(k, c); return c; }

export function humanPZ(o, scene) {
  const sex = o.sex || 'M', { P, s } = info(sex);
  const V = n => new THREE.Vector3(-P[n].x, P[n].y, -P[n].z).multiplyScalar(s);          // posição de repouso no espaço do personagem (modelo virado 180°)
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const hipsP = V('Bip01_Pelvis'); const hips = new THREE.Group(); hips.position.set(0, .95, 0); g.add(hips);
  const rel = (n, base) => V(n).sub(base);
  const spineP = V('Bip01_Spine'), spine = new THREE.Group(); spine.position.copy(spineP).sub(hipsP); spine.position.x = 0; hips.add(spine);
  const neck = new THREE.Group(); neck.position.copy(rel('Bip01_Head', spineP)); neck.position.x = 0; spine.add(neck);
  const arm = S => { const a = new THREE.Group(); a.position.copy(rel(`Bip01_${S}_UpperArm`, spineP)); spine.add(a);
    const el = new THREE.Group(); el.position.y = -P[`Bip01_${S}_UpperArm`].distanceTo(P[`Bip01_${S}_Forearm`]) * s; a.add(el);
    const fore = P[`Bip01_${S}_Forearm`].distanceTo(P[`Bip01_${S}_Hand`]) * s; return { a, el, lo: el, fore }; };
  const aR = arm('R'), aL = arm('L');   // R do jogo fica em +x (lado da arma), igual ao boneco antigo
  const leg = S => { const l = new THREE.Group(); l.position.copy(rel(`Bip01_${S}_Thigh`, hipsP)); hips.add(l);
    const kn = new THREE.Group(); kn.position.y = -P[`Bip01_${S}_Thigh`].distanceTo(P[`Bip01_${S}_Calf`]) * s; l.add(kn); return { l, kn }; };
  const lR = leg('R'), lL = leg('L');
  const hand = aR.fore + .07;           // centro da mão abaixo do cotovelo
  const grip = new THREE.Group(); grip.position.set(0, -hand, 0); aR.el.add(grip);
  const drv = { hips, spine, neck, aRa: aR.a, aRe: aR.el, aLa: aL.a, aLe: aL.el, lRl: lR.l, lRk: lR.kn, lLl: lL.l, lLk: lL.kn };

  // esqueleto do jogo
  const model = new THREE.Group(); model.rotation.y = Math.PI; model.scale.setScalar(s); g.add(model);
  const bones = {}, order = [];
  for (const b of MODELS.skel[sex]) { const bn = new THREE.Bone(); bn.name = b.n; M4(b.m).decompose(bn.position, bn.quaternion, bn.scale); bones[b.n] = bn; order.push(bn); (b.p ? bones[b.p] : model).add(bn); }
  g.updateMatrixWorld(true);
  const q = new THREE.Quaternion(), va = new THREE.Vector3(), vb = new THREE.Vector3();
  for (const [bn, dk] of Object.entries(BONE_DRV)) { const b = bones[bn], D = drv[dk]; b.getWorldQuaternion(q); const A = q.clone();
    if (CHILD[bn]) { b.getWorldPosition(va); bones[CHILD[bn]].getWorldPosition(vb); A.premultiply(new THREE.Quaternion().setFromUnitVectors(vb.sub(va).normalize(), DOWN)); }
    const off = new THREE.Vector3(); if (dk === 'hips') off.set(hipsP.x, 0, hipsP.z);
    b.userData.drv = { D, A, off }; }

  // mão da arma fechada (dedos dobrados em volta do cabo)
  if (o.bat || o.fistK) { const k = o.fistK || [0, 0, 1.25];   // dedos dobrados (eixo conferido em foto)
    bones.Bip01_R_Finger1.rotateX(k[0]); bones.Bip01_R_Finger1.rotateY(k[1]); bones.Bip01_R_Finger1.rotateZ(k[2]); }
  // malhas com pele
  const meshes = {};
  const skinned = (key, meshName, map, mo, mat0) => { const m = MODELS.mesh[meshName];
    if (Array.isArray(m)) {   // malha do jogo em várias partes (ex.: Bob_Trousers = 2): uma SkinnedMesh por parte, mesmo material (12/12)
      const mat = material(map, mo); m.forEach((q, i) => { MODELS.mesh[meshName + '#' + i] = q; skinned(key + (i ? '_' + i : ''), meshName + '#' + i, null, null, mat); }); return meshes[key]; }
    const sk = new THREE.Skeleton(m.bones.map(n => bones[n]), m.inv.map(M4));
    const me = new THREE.SkinnedMesh(geom(meshName), mat0 || material(map, mo)); me.frustumCulled = false; me.castShadow = true; model.add(me); me.bind(sk, new THREE.Matrix4()); meshes[key] = me; return me; };
  const hd = !!o.hd;
  const TS = hd ? 1024 : 256;
  skinned('body', sex + '_body', o.gasto ? corpoGasto(o, TS, hd) : texture([o.skin, ...(o.layers || [])], { masks: o.masks, blood: o.blood, seed: o.seed, size: TS, hd }));
  if (o.hair) skinned('hair', `${sex}_hair_${o.hair}`, tex('f_hair_white', o.hairColor || '#4a2e1a', undefined, hd));
  // barba do jogo (beardStyles.xml: malha skinned/beards/bob_beard_*, textura F_Hair_White na cor do cabelo), 12/12: o.beard = 'full'
  if (o.beard) skinned('beard', `${sex}_beard_${o.beard}`, tex('f_hair_white', o.beardColor || o.hairColor || '#4a2e1a', undefined, hd));
  (o.wear || []).forEach(([mn, tn, tint, gain], i) => skinned('wear' + i, mn, o.gasto ? texGasta(texture([[tn, tint, gain]], { size: TS, hd }), TS, o.gasto, true) : tex(tn, tint, gain, hd)));
  if ((o.wear || []).some(([mn]) => CASACO.test(mn))) { const b = meshes.body; b.userData.g0 = b.geometry; b.geometry = corpoRecuado(b.geometry, MODELS.mesh[sex + '_body'].bones); }
  // chapéu/boné do jogo (malha estática presa em Bip01_Head, m_AttachBone do clothingItem), 13/12: o.hat = [malha, textura, cor]
  if (o.hat) { const [hm, ht, hc] = o.hat, me = new THREE.Mesh(geom(hm), material(tex(ht, hc, undefined, hd), { alphaTest: .3 })); if (MODELS.mesh[hm].frame) me.applyMatrix4(M4(MODELS.mesh[hm].frame)); me.castShadow = true; bones.Bip01_Head.add(me); meshes.hat = me; }
  let pack = null; if (o.pack) pack = skinned('pack', o.pack[0], tex(o.pack[1], o.pack[2], o.pack[3], hd));

  // acessórios do personagem principal (mesmos do boneco antigo: taco, martelo, arma, atadura)
  const box = (w, h, d, c) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c }));
  const cyl = (r1, r2, h, c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 8), new THREE.MeshLambertMaterial({ color: c })); m.rotation.x = Math.PI / 2; return m; };
  let bat = null, hammer = null, gun = null, flash = null;
  if (o.bat) { bat = new THREE.Group(); grip.add(bat);
    const b1 = cyl(.058, .03, .78, '#c9a46a'); b1.position.z = .44; b1.castShadow = true; bat.add(b1); const b2 = cyl(.036, .036, .14, '#3a2a1c'); bat.add(b2);
    const b3 = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshLambertMaterial({ color: '#c9a46a' })); b3.position.z = .83; bat.add(b3);
    hammer = new THREE.Group(); hammer.position.z = .02; grip.add(hammer); const hh = cyl(.03, .03, .55, '#8a5a32'); hh.position.z = .22; hammer.add(hh); const hd = box(.08, .22, .08, '#4a4e55'); hd.position.z = .48; hammer.add(hd); hammer.visible = false;
    gun = new THREE.Group(); gun.position.set(0, -hand - .02, .02); aR.el.add(gun); const gb = box(.07, .1, .3, '#1c1c1e'); gb.position.z = .14; gun.add(gb); const gg = box(.06, .14, .07, '#2a2a2a'); gg.position.set(0, -.08, .02); gun.add(gg);
    flash = new THREE.Mesh(new THREE.IcosahedronGeometry(.16, 0), new THREE.MeshBasicMaterial({ color: '#ffe27a' })); flash.position.z = .42; gun.add(flash); gun.visible = false; }
  if (o.bat && MODELS.mesh.w_bat && o.gameWeapons !== false) {   // troca as formas simples pelas armas do jogo
    [...bat.children].forEach(c => bat.remove(c)); bat.add(weapon('w_bat', 'baseballbat'));
    [...hammer.children].forEach(c => hammer.remove(c)); hammer.add(weapon('w_hammer', 'hammer'));
    [...gun.children].forEach(c => { if (c !== flash) gun.remove(c); }); const wg = MODELS.mesh.w_m9 ? weapon('w_m9', 'm9_pistol') : weapon('w_handgun', 'handgun'); gun.add(wg); flash.position.z = wg.userData.len + .08; }
  const band = box(.15, .17, .15, '#f7f5ee'); band.position.y = -aL.fore * .5; band.visible = false; aL.el.add(band);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(.4, 16), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .35, visible: false }));   // Bruno 15/12: sem sombra redonda; só a 3D do sol sh.rotation.x = -Math.PI / 2; sh.position.y = .015; g.add(sh);
  if (scene) scene.add(g);
  const h = { g, hips, spine, neck, aL, aR, lL, lR, pack, bat, band, hammer, gun, flash, grip, mouth: null, shadow: sh, o, pz: { bones, order, model, meshes, s, sex, hand } };
  ALL.push(h); return h;
}

// copia o esqueleto guia para o esqueleto do jogo (chamar depois de posar tudo e antes de desenhar)
const _m = new THREE.Matrix4(), _i = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
// h.clip = ['z_walk', quadro, loop=true]: toca uma animação ORIGINAL do jogo (30 fps) no lugar da pose do engine
export const CLIPS = Object.keys(MODELS.clips || {});
// clipes em lote (15/12, pipeline/pz/add_clips_lote.py): famílias que não moram no models.js ficam em assets/pz/clips/<lote>.js e só carregam
// quando pedidas. Uso: await PZ.addClips('z_crawl', 'z_dooropen') antes de posar com eles. CLIPS_LOTE = {clipe: [lote, quadros, arquivo do jogo]}
let CLIPS_LOTE = {}; const _lotesClip = {};
export const clipsLote = async () => { if (!_lotesClip._idx) _lotesClip._idx = import('./assets/pz/clips/_index.js').then(m => (CLIPS_LOTE = m.default), () => ({})); return _lotesClip._idx; };
export async function addClips(...nomes) { const I = await clipsLote();
  await Promise.all(nomes.flat().filter(n => !MODELS.clips[n]).map(n => { const l = I[n]; if (!l) throw new Error('pz: animação ausente: ' + n);
    return _lotesClip[l[0]] || (_lotesClip[l[0]] = import('./assets/pz/clips/' + l[0] + '.js').then(m => { Object.assign(MODELS.clips, m.default.clips); for (const k in m.default.clips) if (!CLIPS.includes(k)) CLIPS.push(k); })); })); }
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion();
// h.clip[3] = ['s_read', quadro, loop]: tronco, braços e cabeça de OUTRA animação (ex.: sentado na cadeira + lendo), como o jogo mistura
const UPPER = /Spine1|Neck|Head|Clavicle|UpperArm|Forearm|_Hand|Finger|Prop/;
// up[3] = ossos da camada (regex, ex.: 'Spine1|Neck|Head': só o olhar de Bob_LookUp/LookLeft, que no jogo são poses agachadas de corpo inteiro);
// up[4] = peso 0..1 da camada sobre a base (entra e sai sem salto). Sem os dois: como antes.
const _upRe = {}, _qu = new THREE.Quaternion(), _pu = new THREE.Vector3();
const frameOf = (c, f, loop) => { const n = c.n; return loop ? ((f % (n - 1)) + (n - 1)) % (n - 1) : Math.max(0, Math.min(n - 1, f)); };
// mix = [outra, quadro, loop, peso 0..1, giro]: MISTURA duas animações do jogo (transição suave, ex.: sentado na cama → deitado), como o jogo faz
// entre estados. "giro" (rad) = diferença de rumo entre as duas (a outra foi feita para um corpo virado "giro" a mais que este).
const _qm = new THREE.Quaternion(), _pm = new THREE.Vector3(), _qd = new THREE.Quaternion(), _qy = new THREE.Quaternion(), _Y = new THREE.Vector3(0, 1, 0);
const sample = (d, ff, q, p) => { const i0 = Math.floor(ff), k = ff - i0, nr = d.r.length / 4, a = Math.min(i0, nr - 1), a2 = Math.min(i0 + 1, nr - 1);
  _qa.fromArray(d.r, a * 4); _qb.fromArray(d.r, a2 * 4); q.copy(_qa).slerp(_qb, k).conjugate();
  const nt = d.t.length / 3; if (!nt) return false; const t = Math.min(i0, nt - 1), t2 = Math.min(i0 + 1, nt - 1);
  p.set(d.t[t * 3] + (d.t[t2 * 3] - d.t[t * 3]) * k, d.t[t * 3 + 1] + (d.t[t2 * 3 + 1] - d.t[t * 3 + 1]) * k, d.t[t * 3 + 2] + (d.t[t2 * 3 + 2] - d.t[t * 3 + 2]) * k); return true; };
// ---------- AJUSTE_CLIP (revisão do catálogo 03/12, Jose): correções por animação, aplicadas nos episódios e na prévia ----------
// Uma linha por clipe (o catalogo.py junta a linha ao hash: mudar a linha sobe a versão do item). Campos:
//   raiz: true      mantém o deslocamento horizontal da raiz do jogo (Bip01) em vez de zerar: pés plantados, sem deslizar
//   vel: k          velocidade de reprodução (0,5 = metade)
//   amp: {osso: k}  amplitude do movimento do osso em volta da pose média (0,5 = metade; 1,5 = mais solto)
//   rot: {osso: [x, y, z]}  giro extra fixo no osso (rad, eixos locais do jogo): mão encostando no corpo, sem atravessar
//   suave: n        média móvel de ±n quadros nas trilhas do clipe (tira trancos; 1º e último quadro iguais)
//   fecha: n        últimos n quadros se misturam ao 1º (volta do loop sem tranco)
//   apoio: true     prévia: apoiar() a cada quadro (nem flutua nem afunda; os episódios já chamam apoiar)
//   contato: {osso: folga}  pontos extras que o apoiar() não deixa entrar no chão (cabeça, mãos, peito)
//   anda: m/s       só prévia: anda nesse ritmo (negativo = para trás)
//   previa: s       só prévia: duração mínima do vídeo em loop
//   roupa: 'pijama' só prévia: troca a roupa do SOBREVIVENTE (ver ROUPAS)
//   atadura: osso   atadura de gaze no osso (Bip01_<osso>) durante o clipe, justa sobre a manga/perna (medidas em ATAD)
//   uso: texto      quando usar (nota da revisão)
export const AJUSTE_CLIP = {
  s_asleep:      { roupa: 'pijama' },
  s_attack2h:    { uso: 'armas pesadas de duas mãos (machado de lenhador, galho grande)' },
  s_attackbat:   { uso: 'golpe mais rápido (velocidade de ataque alta)' },
  s_band_larm:   { atadura: 'L_Forearm' },
  s_band_rleg:   { apoio: true, raiz: true, atadura: 'R_Calf', rot: { Bip01_L_UpperArm: [0, .25, 0], Bip01_R_UpperArm: [0, .25, 0] } },
  s_breath:      { fecha: 6, previa: 4 },
  s_breath2h:    { fecha: 6, previa: 4 },
  s_breathhg:    { fecha: 6, previa: 4 },
  s_bwdaimhg:    { vel: .6, anda: -.45, previa: 4 },
  s_eatbowl:     { apoio: true, raiz: true, amp: { Bip01_Neck: .4, Bip01_Head: .4 } },
  s_eatcan:      { apoio: true, raiz: true, amp: { Bip01_Neck: .4, Bip01_Head: .4 } },
  s_fillpot:     { fecha: 6, previa: 4 },
  s_hammer_low:  { apoio: true, rot: { Bip01_L_UpperArm: [.1, -.1, .1] } },
  s_lootlow:     { apoio: true },
  s_painhead1:   { rot: { Bip01_L_UpperArm: [.1, -.2, 0] } },
  s_painleg:     { apoio: true, raiz: true },
  s_pills:       { apoio: true, raiz: true },   // revisão 04/12: flutuando/deslizando -> raiz do jogo (pés plantados) e apoiada no chão
  s_petcow:      { amp: { Bip01_L_Clavicle: .5, Bip01_L_UpperArm: .5, Bip01_L_Forearm: .5, Bip01_R_Clavicle: .5, Bip01_R_UpperArm: .5, Bip01_R_Forearm: .5 }, rot: { Bip01_L_UpperArm: [0, 0, .2] } },
  s_satchairin:  { raiz: true, vel: .7 },
  s_crowbar_r_fail: { raiz: true },   // revisão 16/12 (Jose: pé desliza): raiz do jogo, o corpo vai e volta sobre os pés
  s_death:       { apoio: true, contato: { Bip01_Head: .1, Bip01_Spine1: .12, Bip01_L_Hand: .03, Bip01_R_Hand: .03 } },
  s_deadfront:   { apoio: true, uso: 'corpo caído de bruços: fim da queda de frente (s_death), sem girar' },
  s_satwipehead: { rot: { Bip01_L_UpperArm: [.2, -.1, 0], Bip01_R_UpperArm: [0, 0, .2] } },
  // flexão (EP62, Bruno 23/12: "entra no chão"): a malha da mão fica 5 cm abaixo do osso e a ponta do tênis 6,6 cm abaixo do piso
  s_pushup_in: { contato: { Bip01_L_Hand: .055, Bip01_R_Hand: .055 } }, s_pushup_loop: { contato: { Bip01_L_Hand: .055, Bip01_R_Hand: .055 } },
  s_pushup_loop02: { contato: { Bip01_L_Hand: .055, Bip01_R_Hand: .055 } }, s_pushup_out: { contato: { Bip01_L_Hand: .055, Bip01_R_Hand: .055 } },
  s_seatedext:   { apoio: true },
  s_shout:       { fecha: 12 },
  s_sitdown:     { vel: .6 },
  s_smoke:       { apoio: true, raiz: true },
  s_sprint:      { amp: { Bip01_Neck: 1.4, Bip01_Head: 1.4 } },
  s_stretch:     { apoio: true, raiz: true },
  s_throwwin:    { raiz: true, vel: .8, uso: 'jogar cadáver por cima da cerca ou pela janela: par com z_thrownwin, mesma origem e rumo (jogo: SpeedScale 0,8)' },
  s_vomit:       { apoio: true, raiz: true },
  // animais (animalClip): amp = corpo mais solto no andar/correr (revisão 04/12)
  cow_walk:      { amp: { Bip01_Pelvis: 1.6, Bip01_Spine: 1.6, Bip01_Spine1: 1.6, Bip01_Neck: 1.8, Bip01_Neck1: 1.8, Bip01_Head: 1.8, Bip01_Tail1: 1.4 } },
  cow_run:       { amp: { Bip01_Spine1: 2, Bip01_Neck: 2, Bip01_Neck1: 2, Bip01_Head: 1.8, Bip01_Tail: 1.5, Bip01_Tail2: 1.5 } },
  // revisão 09/12 (Jose: "animação certa, mas fraca"): mesmo recurso da vaca, corpo e pernas mais soltos; comer = pescoço e cabeça
  calf_run:      { amp: { Bip01_Pelvis: 1.5, Bip01_Spine: 1.6, Bip01_Spine1: 1.6, Bip01_Neck: 1.7, Bip01_Neck1: 1.7, Bip01_Head: 1.7, Bip01_Tail: 1.5, Bip01_Tail1: 1.5, Bip01_L_Thigh: 1.3, Bip01_R_Thigh: 1.3, Bip01_L_UpperArm: 1.3, Bip01_R_UpperArm: 1.3 } },
  deer_run:      { amp: { Bip01_Pelvis: 1.5, Bip01_Spine: 1.6, Bip01_Spine1: 1.6, Bip01_Neck: 1.7, Bip01_Neck1: 1.7, Bip01_Head: 1.7, Bip01_Tail: 1.5, Bip01_Tail1: 1.5, Bip01_L_Thigh: 1.3, Bip01_R_Thigh: 1.3, Bip01_L_UpperArm: 1.3, Bip01_R_UpperArm: 1.3 } },
  deer_walk:     { amp: { Bip01_Pelvis: 1.5, Bip01_Spine: 1.6, Bip01_Spine1: 1.6, Bip01_Neck: 1.7, Bip01_Neck1: 1.7, Bip01_Head: 1.7, Bip01_Tail: 1.5, Bip01_Tail1: 1.5, Bip01_L_Thigh: 1.3, Bip01_R_Thigh: 1.3, Bip01_L_UpperArm: 1.3, Bip01_R_UpperArm: 1.3 } },
  raccoon_run:   { amp: { Bip01_Pelvis: 1.5, Bip01_Spine: 1.6, Bip01_Spine1: 1.6, Bip01_Neck: 1.7, Bip01_Neck1: 1.7, Bip01_Head: 1.7, Bip01_Tail: 1.5, Bip01_Tail1: 1.5, Bip01_L_Thigh: 1.3, Bip01_R_Thigh: 1.3, Bip01_L_UpperArm: 1.3, Bip01_R_UpperArm: 1.3 } },
  raccoon_walk:  { amp: { Bip01_Pelvis: 1.5, Bip01_Spine: 1.6, Bip01_Spine1: 1.6, Bip01_Neck: 1.7, Bip01_Neck1: 1.7, Bip01_Head: 1.7, Bip01_Tail: 1.5, Bip01_Tail1: 1.5, Bip01_L_Thigh: 1.3, Bip01_R_Thigh: 1.3, Bip01_L_UpperArm: 1.3, Bip01_R_UpperArm: 1.3 } },
  calf_eat:      { amp: { Bip01_Spine1: 1.4, Bip01_Neck: 1.8, Bip01_Neck1: 1.8, Bip01_Neck2: 1.8, Bip01_Head: 1.8, Bip01_Tail: 1.5 } },
  poult_eat:     { amp: { Bip01_Spine1: 1.4, Bip01_Neck: 1.8, Bip01_Neck1: 1.8, Bip01_Neck2: 1.8, Bip01_Head: 1.8, Bip01_Tail: 1.5 } },
  z_thrownwin:   { raiz: true, vel: .8, suave: 3, uso: 'o corpo arremessado: o próprio clipe leva o corpo por cima do obstáculo' },
  z_climbwin:    { apoio: true, contato: { Bip01_Head: .1, Bip01_L_Hand: .03, Bip01_R_Hand: .03 } },
  z_getupfront:  { apoio: true, contato: { Bip01_Head: .1, Bip01_Spine1: .12, Bip01_L_Hand: .03, Bip01_R_Hand: .03 } },
};
const _qr = new THREE.Quaternion(), _qe = new THREE.Quaternion(), _eu = new THREE.Euler(), MEDIA = {};
// pose média de um osso no clipe (para amp): média dos quatérnios do clipe, normalizada
function media(name, c, bn) { const k = name + '|' + bn; if (MEDIA[k]) return MEDIA[k]; const d = c.b[bn], q = new THREE.Quaternion(0, 0, 0, 0), a = new THREE.Quaternion();
  for (let i = 0; i < d.r.length / 4; i++) { a.fromArray(d.r, i * 4); if (q.x * a.x + q.y * a.y + q.z * a.z + q.w * a.w < 0) a.set(-a.x, -a.y, -a.z, -a.w); q.set(q.x + a.x, q.y + a.y, q.z + a.z, q.w + a.w); }
  return MEDIA[k] = q.normalize().conjugate(); }
// q = ref · (ref⁻¹·q)^k
function ampQ(q, ref, k) { _qr.copy(ref).invert().multiply(q); if (_qr.w < 0) _qr.set(-_qr.x, -_qr.y, -_qr.z, -_qr.w);
  const w = Math.min(1, _qr.w), ang = 2 * Math.acos(w), sn = Math.sqrt(Math.max(0, 1 - w * w)); if (sn < 1e-6) return;
  const a2 = ang * k / 2, f = Math.sin(a2) / sn; _qr.set(_qr.x * f, _qr.y * f, _qr.z * f, Math.cos(a2)); q.copy(ref).multiply(_qr); }
// suave (revisão 07/12, Jose: z_thrownwin "mais fluida"): cópia do clipe com média móvel de ±n quadros em cada trilha (giro e posição);
// o 1º e o último quadro ficam iguais. Tira os trancos de um quadro para o outro (queda do corpo) sem mudar o movimento
const SUAVE = {};
function suavizado(name, c, n) { if (SUAVE[name]) return SUAVE[name]; const b = {}, q = new THREE.Quaternion(), a = new THREE.Quaternion();
  for (const bn in c.b) { const d = c.b[bn], nr = d.r.length / 4, r = d.r.slice(), nt = d.t.length / 3, t = d.t.slice();
    for (let i = 1; i < nr - 1; i++) { q.set(0, 0, 0, 0); const c0 = new THREE.Quaternion().fromArray(d.r, i * 4);
      for (let k = -n; k <= n; k++) { const j = Math.max(0, Math.min(nr - 1, i + k)), w = n + 1 - Math.abs(k); a.fromArray(d.r, j * 4); if (a.dot(c0) < 0) a.set(-a.x, -a.y, -a.z, -a.w); q.set(q.x + a.x * w, q.y + a.y * w, q.z + a.z * w, q.w + a.w * w); }
      q.normalize().toArray(r, i * 4); }
    for (let i = 1; i < nt - 1; i++) for (let e = 0; e < 3; e++) { let soma = 0, ws = 0; for (let k = -n; k <= n; k++) { const j = Math.max(0, Math.min(nt - 1, i + k)), w = n + 1 - Math.abs(k); soma += d.t[j * 3 + e] * w; ws += w; } t[i * 3 + e] = soma / ws; }
    b[bn] = Object.assign({}, d, { r, t }); }
  return SUAVE[name] = Object.assign({}, c, { b }); }
function clipPose(h, name, f, loop = true, up = null, mix = null) { let c = MODELS.clips[name]; if (!c) throw new Error('pz: animação ausente: ' + name);
  const aj = AJUSTE_CLIP[name] || {}; if (aj.vel) f *= aj.vel; if (aj.suave) c = suavizado(name, c, aj.suave);
  const c2 = up && MODELS.clips[up[0]]; if (up && !c2) throw new Error('pz: animação ausente: ' + up[0]);
  const cm = mix && MODELS.clips[mix[0]]; if (mix && !cm) throw new Error('pz: animação ausente: ' + mix[0]);
  const fm = cm ? frameOf(cm, mix[1], mix[2] !== false) : 0, wm = cm ? Math.max(0, Math.min(1, mix[3])) : 0;
  const cmu = cm && mix[6] && MODELS.clips[mix[6][0]], fmu = cmu ? frameOf(cmu, mix[6][1], mix[6][2] !== false) : 0;   // mix[6] (13/12): tronco do clipe que sai (up dele), para a troca de trecho não pular o braço
  if (cm && mix[4]) { const A = h.pz.order[0].parent.quaternion; _qy.setFromAxisAngle(_Y, mix[4]); _qd.copy(A).invert().multiply(_qy).multiply(A); }
  f = frameOf(c, f, loop); const f2 = c2 ? frameOf(c2, up[1], up[2] !== false) : 0;
  // h.camadaUp = [clipe, quadro, loop, peso, regex dos ossos opcional] (13/12, ferro-velho rev. 9): tronco e braços puxados para outra animação por um PESO (0..1), por cima de
  // tudo, até da mistura de troca de trecho (o braço meio erguido não some quando o clipe troca)
  const cu = h.camadaUp && h.camadaUp[3] > 0 && MODELS.clips[h.camadaUp[0]], fcu = cu ? frameOf(cu, h.camadaUp[1], h.camadaUp[2] !== false) : 0;
  // h.camadaUp0 (19/12, curta Câmbio): mesma forma, aplicada ANTES da camadaUp (ex.: comer no espeto por baixo, o rádio à boca por cima quando fala)
  const cu0 = h.camadaUp0 && h.camadaUp0[3] > 0 && MODELS.clips[h.camadaUp0[0]], fcu0 = cu0 ? frameOf(cu0, h.camadaUp0[1], h.camadaUp0[2] !== false) : 0;
  const UP = h.pz.tronco || UPPER;   // h.pz.tronco (13/12): regex própria dos ossos que seguem o clipe de cima (ex.: a coluna toda)
  const upRe = up && up[3] ? (_upRe[up[3]] || (_upRe[up[3]] = new RegExp(up[3]))) : UP, upW = up && up[4] != null ? Math.max(0, Math.min(1, up[4])) : 1;
  for (const b of h.pz.order) { const two = c2 && upW > 0 && upRe.test(b.name), d = (two ? c2 : c).b[b.name], par = b.parent; const ff = two ? f2 : f, i0 = Math.floor(ff), k = ff - i0;
    if (d) { const nr = d.r.length / 4, a = Math.min(i0, nr - 1), a2 = Math.min(i0 + 1, nr - 1); _qa.fromArray(d.r, a * 4); _qb.fromArray(d.r, a2 * 4); b.quaternion.copy(_qa).slerp(_qb, k).conjugate();
      const nt = d.t.length / 3; if (nt) { const t = Math.min(i0, nt - 1), t2 = Math.min(i0 + 1, nt - 1); b.position.set(d.t[t * 3] + (d.t[t2 * 3] - d.t[t * 3]) * k, d.t[t * 3 + 1] + (d.t[t2 * 3 + 1] - d.t[t * 3 + 1]) * k, d.t[t * 3 + 2] + (d.t[t2 * 3 + 2] - d.t[t * 3 + 2]) * k); if (b.name === 'Bip01') { if (aj.raiz) { b.position.x -= d.t[0]; b.position.y -= d.t[1]; } else { b.position.x = 0; b.position.y = 0; } } } b.scale.setScalar(h.pz.esconde?.[b.name] ?? 1);   // esconde (13/12): ossos escondidos pela câmera de 1ª pessoa (cinema/cameras.js semCabeca)
      if (!two) { const nf = c.n - 1, fe = aj.fecha && loop ? ff - (nf - aj.fecha) : 0;   // fecha: mistura com o 1º quadro no fim do loop
        if (fe > 0) { _qe.fromArray(d.r, 0).conjugate(); b.quaternion.slerp(_qe, fe / aj.fecha); if (nt && b.name !== 'Bip01') b.position.lerp(_pm.fromArray(d.t, 0), fe / aj.fecha); }
        if (aj.amp && aj.amp[b.name] !== undefined) ampQ(b.quaternion, media(name, c, b.name), aj.amp[b.name]);
        if (aj.rot && aj.rot[b.name]) b.quaternion.multiply(_qe.setFromEuler(_eu.set(...aj.rot[b.name]))); } }
    // mix[7] (Helicóptero v7): a mistura vale para o clipe de BAIXO, antes da camada de cima (troca de clipe sem a cabeça cair)
    const antes = mix && mix[7] && two;
    // camada de cima com peso (cabeça que acompanha devagar)
    if (two && upW < 1 && c.b[b.name]) { sample(c.b[b.name], f, _qu, _pu); if (antes && wm > 0 && cm.b[b.name]) { sample(cm.b[b.name], fm, _qm, _pm); _qu.slerp(_qm, wm); } _qu.slerp(b.quaternion, upW); b.quaternion.copy(_qu); }
    const mu = cmu && UP.test(b.name) && cmu.b[b.name];
    if (cm && wm > 0 && (mu || cm.b[b.name]) && !antes) { const tem = mu ? sample(mu, fmu, _qm, _pm) : sample(cm.b[b.name], fm, _qm, _pm);
      if (mix[4] && b === h.pz.order[0]) { _qm.premultiply(_qd); _pm.applyQuaternion(_qd); }
      // 13/12 (ferro-velho, revisão): a raiz do clipe que sai segue a mesma regra do clipe principal (x/y zerados, ou relativos ao 1º quadro com
      // AJUSTE_CLIP.raiz); antes ela entrava com o deslocamento cru e o corpo pulava 10–30 cm no 1º quadro da troca
      if (tem && b.name === 'Bip01' && !mu && !mix[5]) { const dm = cm.b.Bip01; if ((AJUSTE_CLIP[mix[0]] || {}).raiz) { _pm.x -= dm.t[0]; _pm.y -= dm.t[1]; } else { _pm.x = 0; _pm.y = 0; } }
      b.quaternion.slerp(_qm, wm); if (tem) b.position.lerp(_pm, wm);
      if (mix[5] && b.name === 'Bip01') { b.position.x = 0; b.position.y = 0; } }   // mix[5] = no lugar (EP24 v8)
    if (cu0 && (h.camadaUp0[4] || UP).test(b.name) && cu0.b[b.name]) { sample(cu0.b[b.name], fcu0, _qm, _pm); b.quaternion.slerp(_qm, Math.min(1, h.camadaUp0[3])); }
    if (cu && (h.camadaUp[4] || UP).test(b.name) && cu.b[b.name]) { sample(cu.b[b.name], fcu, _qm, _pm); b.quaternion.slerp(_qm, Math.min(1, h.camadaUp[3])); }
    // h.camadas = [[clipe, quadro, loop, peso, regex dos ossos|null], ...] (22/12, junto() do kit): várias animações por cima, cada uma na sua parte do corpo
    if (h.camadas) for (const m of h.camadas) { const cc = MODELS.clips[m[0]]; if (cc && m[3] > 0 && cc.b[b.name] && (m[4] || UP).test(b.name)) { sample(cc.b[b.name], frameOf(cc, m[1], m[2] !== false), _qm, _pm); b.quaternion.slerp(_qm, Math.min(1, m[3])); } }   // camadaUp[4] (18/12, EP58): regex própria (ex.: /Neck|Head/ = "não" só com a cabeça)
    // inclina (revisão 04/12, 2ª: "não acontece nada"): girava só o matrixWorld, que o render recalcula e apagava. Agora gira o PRÓPRIO osso
    // (no eixo lateral do corpo, em volta da junta): local' = pai⁻¹ · giro · pai · local
    if (h.inclina && INCLINA[b.name]) { par.matrixWorld.decompose(_p, _q, _s); _ax.set(1, 0, 0).applyQuaternion(h.g.quaternion); _qi.setFromAxisAngle(_ax, h.inclina * INCLINA[b.name]);
      b.quaternion.premultiply(_q.clone().invert().multiply(_qi).multiply(_q)); }
    // h.olharY (rad, + = para cima; 13/12): ergue ou baixa só o pescoço e a cabeça POR CIMA da animação (olhar o céu sem mexer os braços)
    if (h.olharY && OLHARY[b.name]) { par.matrixWorld.decompose(_p, _q, _s); _ax.set(1, 0, 0).applyQuaternion(h.g.quaternion); _qi.setFromAxisAngle(_ax, -h.olharY * OLHARY[b.name]);
      b.quaternion.premultiply(_q.clone().invert().multiply(_qi).multiply(_q)); }
    b.updateMatrix(); b.matrixWorld.multiplyMatrices(par.matrixWorld, b.matrix);
    if (h.olhar && OLHAR[b.name]) { _p.setFromMatrixPosition(b.matrixWorld); _m.makeRotationY(h.olhar * OLHAR[b.name]); _m.setPosition(_p.clone().sub(_p.clone().applyMatrix4(_m)));
      b.matrixWorld.premultiply(_m); } } }
// h.olhar (radianos): vira a cabeça para os lados POR CIMA da animação do jogo (procurar olhando em volta no modo de busca).
// Dividido entre peito, pescoço e cabeça como no corpo de verdade; gira em volta do eixo vertical do mundo, no lugar de cada osso.
const OLHAR = { Bip01_Spine1: .2, Bip01_Neck: .35, Bip01_Head: .45 };
const OLHARY = { Bip01_Spine2: .15, Bip01_Neck: .35, Bip01_Head: .5 };
// h.inclina (rad, + = para a frente): curva o tronco POR CIMA da animação do jogo (ação lean do engine), dividida pela coluna
const INCLINA = { Bip01_Spine: .3, Bip01_Spine1: .45, Bip01_Neck: .25 }, _ax = new THREE.Vector3(), _qi = new THREE.Quaternion();
export function sync(h) { if (!h.g.visible) return; h.g.updateMatrixWorld(true); const { order, s } = h.pz;
  if (h.clip || h.pz.atad) atadura(h);
  if (h.bat) { const bj = h.pz.batJogo;   // ações v3 com clipe do jogo (engine.js jogo()): o taco do jogo vai no osso da arma, como no EP20/EP24
    if (h.jogo && h.clip) { if (!bj) h.pz.batJogo = attach(h, 'Bip01_Prop1', propMesh('w_bat', 'baseballbat')); h.pz.batJogo.visible = h.bat.visible; h.grip.visible = false; }
    else { if (bj) bj.visible = false; h.grip.visible = true; } }
  if (h.clip) { clipPose(h, h.clip[0], h.clip[1], h.clip[2] !== false, h.clip[3], h.clip[4]); h.posClip?.(h); return; }   // posClip (25/11): ajuste por cima da animação (empunhar.js)
  for (const b of order) { const par = b.parent, d = b.userData.drv;
    if (d) { d.D.matrixWorld.decompose(_p, _q, _s); _p.copy(d.off).applyMatrix4(d.D.matrixWorld); _q.multiply(d.A); _m.compose(_p, _q, _s.multiplyScalar(s));
      b.matrix.copy(_i.copy(par.matrixWorld).invert()).multiply(_m); b.matrix.decompose(b.position, b.quaternion, b.scale); b.matrixWorld.copy(_m); }
    else { b.updateMatrix(); b.matrixWorld.multiplyMatrices(par.matrixWorld, b.matrix); } } }
export function syncAll() { for (const h of ALL) sync(h); }
// atadura do jogo (gaze enrolada) presa no osso: AJUSTE_CLIP[clip].atadura = 'L_Forearm' | 'R_Calf' ... (medidas em unidades do jogo)
// Revisão 04/12: justa sobre o membro, sobrepondo de leve (raio = manga da jaqueta / perna do corpo medidos na malha + ~5 mm),
// afinando como o membro, centrada no eixo do membro (não no osso) e com a textura de gaze enrolada.
// [raio no início, raio no fim, comprimento, posição ao longo do osso, desvio do centro (y, z)]
const ATAD = { L_Forearm: [.047, .040, .07, .075, 0, .003], R_Forearm: [.047, .040, .07, .075, 0, 0],
  L_Calf: [.050, .046, .12, .11, .004, -.024], R_Calf: [.050, .046, .12, .11, -.004, -.024] };
let GAZE = null;   // textura da gaze: faixas enroladas em diagonal, com sombra entre as voltas
function gaze() { if (GAZE) return GAZE; const { c, x } = cnv(64); x.fillStyle = '#eeebe3'; x.fillRect(0, 0, 64, 64);
  for (let i = -64; i < 128; i += 11) { x.strokeStyle = '#cdc7b8'; x.lineWidth = 2; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 22, 64); x.stroke();
    x.strokeStyle = '#faf8f2'; x.lineWidth = 1; x.beginPath(); x.moveTo(i + 4, 0); x.lineTo(i + 26, 64); x.stroke(); }
  x.fillStyle = 'rgba(160,150,130,.18)'; for (let k = 0; k < 40; k++) x.fillRect((k * 37) % 64, (k * 23) % 64, 1, 1);   // trama
  GAZE = new THREE.CanvasTexture(c); GAZE.colorSpace = THREE.SRGBColorSpace; GAZE.wrapS = GAZE.wrapT = THREE.RepeatWrapping; GAZE.repeat.set(3, 1); return GAZE; }
function atadura(h) { const at = h.clip && (AJUSTE_CLIP[h.clip[0]] || {}).atadura, A = h.pz.atad || (h.pz.atad = {});
  for (const k in A) A[k].visible = k === at; if (!at || A[at]) return; const [r0, r1, l, x, cy, cz] = ATAD[at];
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, l, 16, 1, true), new THREE.MeshLambertMaterial({ map: gaze(), side: THREE.DoubleSide }));
  m.rotation.z = Math.PI / 2; m.position.set(x, cy, cz); m.castShadow = true; h.pz.bones['Bip01_' + at].add(m); A[at] = m; }
// roupas alternativas do SOBREVIVENTE com camadas do jogo (mesma pele, cabelo e rosto): pijama = manga longa + calça claras, descalço, sem jaqueta e mochila
// Revisão 04/12: conjunto do mesmo azul (blusa e calça combinando, como pijama); a calça clareada até sumir o brim (gain 2,2)
export const ROUPAS = { pijama: { layers: [['clothingjeanstint', '#7088ab', 2.2], ['tshirt_longsleeve_white', '#7d94b6']], masks: [], wear: [], pack: null, bat: false } };

// personagens dos curtas e histórias 3D (regra 17: personagem, roupa e voz livres; o SOBREVIVENTE fica só nos vídeos de dicas).
// Cada um é uma ficha do humanPZ com peças ORIGINAIS do jogo (regra 14). Catálogo: personagem.<chave>; vídeo: window.EP.visual = '<chave>' no cfg.js
// (o S do engine vira esse personagem) ou PZ.humanPZ(PZ.PERSONAGENS.<chave>, scene); Sandbox: item personagem.<chave> (cena.js).
export const PERSONAGENS = {
  // ferro-velho (Bruno, 13/12): mecânico de ferro-velho, mais velho e grisalho — macacão cinza do jogo (Boilersuit, textura Boilersuit_Grey) sujo de graxa,
  // boné virado para trás (Hat_BaseballCapTINT_Reverse) vermelho desbotado, luvas de couro marrons (Gloves_LeatherGlovesBrown), coturno; sem mochila
  mecanico: { nome: 'Mecânico do ferro-velho', sex: 'M', skin: 'malebody04', layers: ['armyboots', 'leathergloves_brown'], masks: ['chest', 'waist', 'crotch', 'leftarm', 'rightarm', 'leftleg', 'rightleg'],
    hair: 'shorthat', hairColor: '#7d766c', beard: 'full', beardColor: '#8a8378', wear: [['M_boilersuit', 'boilersuit_grey', '#5f625f', .8]], hat: ['baseballcapreverse', 'baseballcapwhitetint', '#8e3a30'],
    pack: null, bat: false, blood: 0, seed: 7, hd: true },
};

// ---------- REGRA 4.7 (23/11): CONTATO COM A SUPERFÍCIE — medido com os dados do próprio jogo ----------
// Em pé no jogo (Bob_Idle) o osso do dedo (Toe0) fica exatamente no chão (0,000) e o tornozelo (Foot) a 0,121.
// Pontos que encostam numa superfície: sola = Toe0; calcanhar = Foot − 0,10; joelho = Calf − 0,05; nádega = Pelvis − 0,10.
// apoiar(h, base): depois de pose(), põe o ponto MAIS BAIXO do corpo exatamente sobre a superfície (base = altura do piso),
// quadro a quadro — nunca afunda (joelho/dedo dentro do chão) nem flutua. Sentado na cadeira: os pés no chão e a nádega no assento
// (assento na altura do jogo = ALTURA_ASSENTO). A inspeção confere (pipeline/inspect.mjs: AFUNDANDO / FLUTUANDO / NÁDEGA FORA DO ASSENTO).
export const CONTATO = { calcanhar: .10, joelho: .05, nadega: .10 };
export const ALTURA_ASSENTO = .486;   // Bob_SatChair: pelve a 0,586 com os pés no chão → nádega a 0,486
const _cv = new THREE.Vector3();
// k = escala do corpo no mundo (h.g.scale): as folgas (calcanhar, joelho, nádega) são do corpo, encolhem junto (kit do jogo, 21/12: corpo × fatorJogo());
// só no kit (window.__JOGO): os episódios publicados seguem com as folgas de sempre
const folga = h => window.__JOGO ? h.g.scale.y : 1;
export function contatoMin(h) { const B = h.pz.bones, Y = n => _cv.setFromMatrixPosition(B[n].matrixWorld).y, k = folga(h);
  return Math.min(Y('Bip01_L_Toe0'), Y('Bip01_R_Toe0'), Y('Bip01_L_Foot') - CONTATO.calcanhar * k, Y('Bip01_R_Foot') - CONTATO.calcanhar * k,
    Y('Bip01_L_Calf') - CONTATO.joelho * k, Y('Bip01_R_Calf') - CONTATO.joelho * k, Y('Bip01_Pelvis') - CONTATO.nadega * k,
    ...Object.entries((h.clip && AJUSTE_CLIP[h.clip[0]] || {}).contato || {}).map(([n, c]) => Y(n) - c * k)); }
export function nadega(h) { return _cv.setFromMatrixPosition(h.pz.bones.Bip01_Pelvis.matrixWorld).y - CONTATO.nadega * folga(h); }
export function apoiar(h, base = 0) { if (!h.pz || !h.clip) return 0; h.g.position.y = 0; sync(h); const m = contatoMin(h);
  h.g.position.y = base - m; (h.userData ??= {}).apoio = base; return base - m; }

// prende um objeto num osso do jogo (ex.: faca cravada nas costas). Medidas em unidades do jogo.
// jogo: pede a pega do jogo mesmo fora do kit (vídeo longo: a katana dos lotes, sem ela, sai torta na mão)
export function attach(h, bone, obj, jogo) { if (window.__JOGO || jogo) naPega(bone, obj, jogo); h.pz.bones[bone].add(obj); return obj; }
// POSE DO JOGO (kit, window.__JOGO, 22/12; pipeline/pz/pose_jogo.py → assets/pz/pose_jogo.json): a malha dos lotes (assets/pz/itens) foi deitada pelo
// eixo mais fino; a pose de verdade vem do script do jogo (attachments world, Bip01_Prop1 e Bip01_Prop2; ItemModelRenderer e transformToParent).
// chao[item] = matriz 3x3 no itemModel (garrafa em pé, garfo e ancinho virados certo, rótulo sem espelho); mao[item][R|L] = 3x4 no item preso ao osso.
// Episódios publicados (sem o kit) seguem com a pose de antes
let POSEJ;
function poseJogo(forca) { if (!window.__JOGO && !forca) return null;
  if (POSEJ === undefined) { try { const x = new XMLHttpRequest(); x.open('GET', './assets/pz/pose_jogo.json', false); x.send(); POSEJ = x.status === 200 || (x.status === 0 && x.responseText) ? JSON.parse(x.responseText) : null; } catch (e) { POSEJ = null; }
    if (!POSEJ) console.error('pz: sem assets/pz/pose_jogo.json (rode pipeline/pz/pose_jogo.py)'); }
  return POSEJ; }
// item na mão: a pega do jogo vai para a GEOMETRIA (o osso, o grupo e a escala do kit ficam como estão; malha espelhada: geomPorTriangulo). Grupo com encaixe próprio (tomada.js ENCAIXE) não muda
// SEM_PEGA: o mostra() da T8 do EP60 foi regulado com a pega antiga do robalo na direita; com a do jogo o antebraço tapa o peixe. Sai daqui quando a T8 for regulada
const PEGA = {}, SEM_PEGA = new Set(['largemouthbass_hand_medium|R']);
function naPega(bone, obj, jogo) { const L = bone === 'Bip01_Prop1' ? 'R' : bone === 'Bip01_Prop2' ? 'L' : null; if (!L) return;
  if (obj.position.lengthSq() > 1e-10 || Math.abs(obj.quaternion.w) < .99999) return;
  const me = obj.isMesh ? obj : obj.children.length === 1 && obj.children[0].isMesh ? obj.children[0] : null; if (!me || !me.userData.propJogo) return;
  const n = me.userData.item, J = poseJogo(jogo), m = J && J.mao[n] && J.mao[n][L]; if (!m || SEM_PEGA.has(n + '|' + L)) return;
  const k = n + '|' + L; if (!PEGA[k]) { const g = me.geometry.clone(), M = new THREE.Matrix4().set(...m, 0, 0, 0, 1); g.applyMatrix4(M); PEGA[k] = geomPorTriangulo(g); }
  me.geometry = PEGA[k]; }
// veste no personagem já criado uma roupa do jogo com pele (malha Skinned/Clothes + textura do clothingItem), como o humanPZ faz com o.wear (EP42, armaduras).
// Devolve a malha (visible = false tira a peça). Roupa estática (capacete, braçal) = attach(h, osso do m_AttachBone, propMesh(...)).
// folga [sx, sz] (EP42, medido no navegador): a jaqueta do SOBREVIVENTE é mais larga que o corpo nu para o qual a peça do jogo foi feita; no jogo a peça
// esconde o que fica por baixo, aqui ela abre um pouco no tronco (x/z, em volta do centro da peça) para ficar por cima da jaqueta. Altura não muda.
export function vestir(h, key, meshName, texName, { tint, hd = true, folga = null } = {}) { const m = MODELS.mesh[meshName]; if (!m) throw new Error('pz: roupa ausente: ' + meshName);
  const B = h.pz.bones, sk = new THREE.Skeleton(m.bones.map(n => B[n]), m.inv.map(M4));
  let g = geom(meshName); if (folga) { g = g.clone(); g.computeBoundingBox(); const c = g.boundingBox.getCenter(new THREE.Vector3()); g.translate(-c.x, 0, -c.z); g.scale(folga[0], 1, folga[1]); g.translate(c.x, 0, c.z); }
  const mt = material(tex(texName, tint, undefined, hd)); mt.polygonOffset = true; mt.polygonOffsetFactor = -6; mt.polygonOffsetUnits = -6;
  const me = new THREE.SkinnedMesh(g, mt); me.frustumCulled = false; me.castShadow = true; h.pz.model.add(me); me.bind(sk, new THREE.Matrix4()); me.userData.extra = true; h.pz.meshes[key] = me; return me; }   // extra = peça vestida por um episódio (a abertura mostra só o personagem padrão)

// pele + camadas de roupa do corpo (camisa, calça, bota) para trocar por cena; masks = o que a peça por cima esconde (braços sob jaqueta)
export function corpo(h, layers, masks = []) { return texture([h.o.skin, ...layers], { masks, seed: h.o.seed, size: 1024, hd: true }); }

// chapéu do jogo (malha estática presa em Bip01_Head, o mesmo desenho do o.hat) posto num personagem já criado; visible = false tira
export function chapeu(h, key, meshName, texName, tint) { const me = new THREE.Mesh(geom(meshName), material(tex(texName, tint, undefined, true), { alphaTest: .3 }));
  if (MODELS.mesh[meshName].frame) me.applyMatrix4(M4(MODELS.mesh[meshName].frame)); me.castShadow = true; h.pz.bones.Bip01_Head.add(me); me.userData.extra = true; h.pz.meshes[key] = me; return me; }

// Armadura SOLTA é oca (revisão 17/12, Jose): a malha do jogo tem um tampo interno no pescoço e nas cavas, escondido pelo corpo quando vestida.
// TAMPAS = vértices do centro de cada tampo (x, y, z da malha); solta, os triângulos que os usam saem. Vestida (vestir), a malha não muda.
const TAMPAS = {
  M_chestrig: [[.032, .694, .046], [0, .720, .050], [-.050, .694, .046], [0, .658, .033], [0, .603, .050]],
  M_codpiece: [[0, .562, .010]],
  M_cuirass: [[.035, .697, .043], [.016, .623, .039], [0, .709, .045], [-.052, .697, .043], [-.016, .623, .039]],
  M_cuirassfull: [[.035, .697, .043], [0, .709, .045], [-.052, .697, .043]],
  M_gorget: [[0, .813, .047]],
  M_suittrousers: [[0, .575, .016]],
};
function geomSolta(name) { const t = TAMPAS[name]; if (!t) return geom(name); const k = name + '|solta'; if (GC[k]) return GC[k]; const g = geom(name), P = g.attributes.position, I = g.index.array, fora = new Set();
  for (let i = 0; i < P.count; i++) if (t.some(p => Math.abs(P.getX(i) - p[0]) < .0015 && Math.abs(P.getY(i) - p[1]) < .0015 && Math.abs(P.getZ(i) - p[2]) < .0015)) fora.add(i);
  const idx = []; for (let q = 0; q < I.length; q += 3) if (!fora.has(I[q]) && !fora.has(I[q + 1]) && !fora.has(I[q + 2])) idx.push(I[q], I[q + 1], I[q + 2]);
  const s = g.clone(); s.setIndex(idx); return GC[k] = s; }

// item do jogo como modelo 3D (galão, garrafa, panela...). Devolve um grupo já na escala do personagem.
const ITEM_ROT = { cookingpot: [-Math.PI / 2, 0, 0],   // acerto de pose: alguns modelos vêm deitados (feitos para a mão). Revisão 09/12: panela estava de boca para baixo (+90)
  bag_alice: [Math.PI / 2, Math.PI, 0], bag_bighiking: [Math.PI / 2, Math.PI, 0], bag_duffel: [Math.PI / 2, Math.PI, 0], bag_hiking: [Math.PI / 2, Math.PI, 0], bag_school: [Math.PI / 2, Math.PI, 0] };   // mochilas na pose de chão do jogo (*_Ground.fbx: rotação que alinha a malha, medida); os episódios usam propMesh e giram por conta própria
// 19/12 (Bruno: "fenos com iluminação bugada"): o x invertido (−s) do itemModel vira a ordem dos triângulos; com DoubleSide o three.js
// tomava a face de fora por face de trás e virava a normal → luz por dentro (objeto escuro, topo mais escuro que o lado). A ordem volta aqui,
// uma vez por malha (cache): todo item do jogo recebe a luz igual ao resto da cena, sem ajuste por objeto
const GI = {};
// só vira quando a malha está mesmo do avesso: a maioria dos triângulos aponta contra as normais gravadas (o fardo); pedra e ferramenta já vêm certas
function avesso(g) { const P = g.attributes.position, N = g.attributes.normal; if (!N) return false; const I = g.index ? g.index.array : null, n = I ? I.length : P.count;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), m = new THREE.Vector3(), t = new THREE.Vector3(); let contra = 0, total = 0;
  for (let k = 0; k + 2 < n; k += 3) { const i0 = I ? I[k] : k, i1 = I ? I[k + 1] : k + 1, i2 = I ? I[k + 2] : k + 2;
    a.fromBufferAttribute(P, i0); b.fromBufferAttribute(P, i1); c.fromBufferAttribute(P, i2); t.subVectors(c, b).cross(m.subVectors(a, b)); if (t.lengthSq() < 1e-12) continue;
    m.fromBufferAttribute(N, i0).add(c.fromBufferAttribute(N, i1)).add(a.fromBufferAttribute(N, i2)); total++; if (t.dot(m) < 0) contra++; }
  return total > 0 && contra > total / 2; }
// kit (window.__JOGO, 21/12; portão MALHA DO AVESSO L17): malha com triângulos MISTURADOS (o tufo de grama grasstuft: 24% contra a normal) vira
// triângulo a triângulo pela normal gravada; triângulo com a normal deitada em relação à face (|cos| < 0,3: folha com normal para cima) fica como está
function geomPorTriangulo(g0) { const P = g0.attributes.position, N = g0.attributes.normal; if (!N) return g0; const g = g0.clone();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), m = new THREE.Vector3(), t = new THREE.Vector3(), I = g.index ? g.index.array : null, n = I ? I.length : P.count; let vira = 0;
  const troca = k => { if (I) { const x = I[k + 1]; I[k + 1] = I[k + 2]; I[k + 2] = x; } else for (const nm in g.attributes) { const at = g.attributes[nm], sz = at.itemSize, v = at.array; for (let q = 0; q < sz; q++) { const x = v[(k + 1) * sz + q]; v[(k + 1) * sz + q] = v[(k + 2) * sz + q]; v[(k + 2) * sz + q] = x; } } };
  for (let k = 0; k + 2 < n; k += 3) { const i0 = I ? I[k] : k, i1 = I ? I[k + 1] : k + 1, i2 = I ? I[k + 2] : k + 2;
    a.fromBufferAttribute(P, i0); b.fromBufferAttribute(P, i1); c.fromBufferAttribute(P, i2); t.subVectors(c, b).cross(m.subVectors(a, b)); if (t.lengthSq() < 1e-14) continue;
    m.fromBufferAttribute(N, i0).add(c.fromBufferAttribute(N, i1)).add(a.fromBufferAttribute(N, i2)); if (m.lengthSq() < 1e-12) continue;
    if (t.normalize().dot(m.normalize()) < -.3) { troca(k); vira++; } }
  if (!vira) return g0; if (g.index) g.index.needsUpdate = true; else for (const nm in g.attributes) g.attributes[nm].needsUpdate = true; return g; }
function geomEspelho(name) { if (GI[name]) return GI[name]; const g0 = geomSolta(name); if (window.__JOGO) return (GI[name] = geomPorTriangulo(g0)); if (!avesso(g0)) return (GI[name] = g0); const g = g0.clone(), I = g.index;
  if (I) { const a = I.array; for (let k = 0; k < a.length; k += 3) { const t = a[k + 1]; a[k + 1] = a[k + 2]; a[k + 2] = t; } I.needsUpdate = true; }
  else { const P = g.attributes; for (const nm in P) { const at = P[nm], n = at.itemSize, v = at.array; for (let k = 0; k < at.count; k += 3) for (let c = 0; c < n; c++) { const t = v[(k + 1) * n + c]; v[(k + 1) * n + c] = v[(k + 2) * n + c]; v[(k + 2) * n + c] = t; } at.needsUpdate = true; } }
  return (GI[name] = g); }
export function itemModel(name, texName, s = 1.94) { const m = MODELS.mesh[name]; const g = new THREE.Group(); const me = new THREE.Mesh(geomEspelho(name), material(tex(texName || name)));
  if (m.frame) me.applyMatrix4(M4(m.frame)); me.castShadow = true; const k = new THREE.Group(); k.scale.set(-s, s, s); const r = new THREE.Group();   // x invertido: desfaz o espelhamento do formato do jogo (textos legíveis)
  if (ITEM_ROT[name]) r.rotation.set(...ITEM_ROT[name]);
  const J = poseJogo(), pj = J && J.chao[name];
  if (pj) { const [a, b, c, d, e, f, u, v, w] = pj; me.applyMatrix4(new THREE.Matrix4().set(a, b, c, 0, d, e, f, 0, u, v, w, 0, 0, 0, 0, 1)); g.userData.poseJogo = true; }
  r.add(me); k.add(r);
  g.add(k); g.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(g); k.position.y = -bb.min.y; k.position.x = -(bb.min.x + bb.max.x) / 2; k.position.z = -(bb.min.z + bb.max.z) / 2; g.userData.item = name; return g; }

// malha do jogo "crua" (unidades e eixos do jogo) para prender num osso com attach(h, 'Bip01_Prop1', ...): fica na mão como no jogo
// malha de mão gravada do avesso (portão MALHA DO AVESSO, EP65: a panela vazia): devolve a cópia com a ordem dos triângulos virada
const DV = new Map();
export function desvira(g0) { if (!g0.index || !avesso(g0)) return g0; let g = DV.get(g0); if (!g) { g = g0.clone(); const I = g.index; for (let k = 0; k + 2 < I.count; k += 3) { const a = I.getX(k); I.setX(k, I.getX(k + 1)); I.setX(k + 1, a); } DV.set(g0, g); } return g; }
export function propMesh(name, texName) { const m = MODELS.mesh[name]; const me = new THREE.Mesh(geom(name), material(tex(texName || (!IMG[name] && name.startsWith('w_') && IMG[name.slice(2)] ? name.slice(2) : name)), { alphaTest: .3 })); if (m.frame) me.applyMatrix4(M4(m.frame)); me.castShadow = true; me.userData.item = name; me.userData.propJogo = true; return me; }   // userData.item: a inspeção confere o apoio (ep3d.js objetos)
// ---------- portas 3D do jogo (add_portas.py; B42 media/models_X/IsoObject, textura do jogo) ----------
// A folha gira na dobradiça (osso DoorBone do jogo); batente e parede continuam sprites (tiles.js). g.userData.abrir(ang) abre (rad).
export const PORTAS_3D = Object.keys(PORTAS.mesh).filter(k => !k.includes('__')).map(k => k.slice(6));
// portões de cerca (cerca_<n>) e objetos parados (lavanderia) ficam em assets/pz/isoobjetos.js (3,8 MB): await PZ.loadIso() antes de usar
let _iso = null; export const ISO_CERCAS = [], ISO_OBJETOS = [];
export function loadIso() { return _iso || (_iso = import('./assets/pz/isoobjetos.js').then(m => { const o = m.default;
  for (const k of Object.keys(o.mesh)) { if (k.startsWith('porta_') && !k.includes('__')) ISO_CERCAS.push(k.slice(6)); else if (k.startsWith('iso_')) ISO_OBJETOS.push(k.slice(4)); }
  return addModelos(o); })); }
export function porta(k) { const n = 'porta_' + k, m = MODELS.mesh[n]; if (!m) throw new Error('pz: porta 3D ausente: ' + k + ' (ver PORTAS_3D; cerca_*: await PZ.loadIso())');
  const parte = nome => { const q = MODELS.mesh[nome], me = new THREE.Mesh(geom(nome), material(tex(q.tex || nome), { alphaTest: .3 })); me.castShadow = true; me.receiveShadow = true; return me; };
  const [px, py, pz] = m.piv, dob = new THREE.Group(), g = new THREE.Group(); dob.position.set(px, py, pz); g.add(dob);
  if (m.idx.length) { const me = parte(n); me.position.set(-px, -py, -pz); dob.add(me); }
  if (MODELS.mesh[n + '__fixo']) g.add(parte(n + '__fixo'));   // poste do portão (osso PostBone): não gira
  g.userData.porta = k;
  // os 3 eixos: a mistura dos quadros de 60 fps deixa x e z em π (mesma orientação); mexer só no y fazia a porta piscar (EP62, 23/12)
  g.userData.abrir = a => { dob.rotation.set(0, a, 0); }; return g; }
// roupa, mochila ou cabelo SOLTO, na pose de repouso do esqueleto (o mesmo desenho que veste o boneco)
export function pecaDeRoupa(nome, texNome) { const sex = nome[0] === 'F' ? 'F' : 'M', { s } = info(sex), m = MODELS.mesh[nome];
  const g = new THREE.Group(), model = new THREE.Group(); model.rotation.y = Math.PI; model.scale.setScalar(s); g.add(model);
  const bones = {}; for (const b of MODELS.skel[sex]) { const bn = new THREE.Bone(); bn.name = b.n; M4(b.m).decompose(bn.position, bn.quaternion, bn.scale); bones[b.n] = bn; (b.p ? bones[b.p] : model).add(bn); }
  g.updateMatrixWorld(true);
  const me = new THREE.SkinnedMesh(geomSolta(nome), material(tex(texNome, /hair|beard/.test(nome) ? '#4a2e1a' : undefined))); me.frustumCulled = false; me.castShadow = true; model.add(me);
  me.bind(new THREE.Skeleton(m.bones.map(n => bones[n]), m.inv.map(M4)), new THREE.Matrix4()); return g; }
// objeto 3D parado do jogo (isoobjetos.js, await PZ.loadIso()): base no chão, centrado, escala do mundo (1 = unidade do jogo)
export function objetoIso(k) { const n = 'iso_' + k; if (!MODELS.mesh[n]) throw new Error('pz: objeto 3D ausente: ' + k + ' (await PZ.loadIso())'); return itemModel(n, n, 1); }
// ---------- armas do jogo (malhas originais) ----------
// devolve a malha com o cabo na origem e a ponta para +z (mesma convenção do taco antigo), já na escala do personagem
export function weapon(name, texName, s = 1.94) { const m = MODELS.mesh[name]; const me = new THREE.Mesh(geom(name), material(tex(texName), { alphaTest: .3 })); if (m.frame) me.applyMatrix4(M4(m.frame)); me.castShadow = true;
  const k = new THREE.Group(); k.scale.set(-s, s, s); k.add(me); const g = new THREE.Group(); g.add(k); g.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(g), sz = bb.getSize(new THREE.Vector3());
  const ax = sz.x > sz.y && sz.x > sz.z ? 'x' : sz.y > sz.z ? 'y' : 'z', dir = new THREE.Vector3(); dir[ax] = Math.abs(bb.max[ax]) >= Math.abs(bb.min[ax]) ? 1 : -1;
  g.quaternion.setFromUnitVectors(dir, new THREE.Vector3(0, 0, 1)); const o = new THREE.Group(); o.add(g); o.userData.len = sz[ax]; return o; }

// ---------- veículos do jogo ----------
// Tudo vem do script do jogo (pipeline/pz/add_veiculos.py -> assets/pz/veiculos/: malha <chave>.js, skins/*.png, _index.js): tamanho real
// (malha × escala do model × escala do veículo), rodas = malha Vehicles_Wheel do jogo no offset de cada `wheel`, skins do script.
// kind: chave sem 'car_' ('normal' Chevalier Nyala, 'pickup', 'taxi', 'van', 'stepvan', 'vanambulance', 'carnormallights' (polícia) ...)
//       ou 'chave-skin' (skin do script: 'van-vehicle_vanspiffoshell'). Fora as 7 de sempre, carregar antes: await PZ.loadVeiculos(['van', ...])
//       (episódio: window.EP.veiculos = ['van']; o engine espera).
// color: pintura do jogo (vehicle_multiuv.frag: onde o alpha do shell é 0 o matiz vira o da pintura e a sombra do shell fica): '#rrggbb',
//        {h, s, v} (0..1) ou uma faixa da paleta do jogo (BaseVehicle.doVehicleColor). Skins norandom (táxi, polícia, ambulância, empresas) ignoram a cor.
// frente do veículo = +x (igual ao carro antigo do engine). userData.lm.emissiveIntensity acende as luzes (textureLights do script, 0..1).
const VEIC_BASE = ['normal', 'pickup', 'taxi', 'luxury', 'modern', 'modern2', 'sports'];   // já carregados no PZ.ready (episódios usam sem declarar)
export const PALETA_VEICULO = { vermelho: { h: .015, s: .925, v: .7 }, azul: { h: .58, s: .925, v: .7 }, branco: { h: .15, s: .05, v: .75 }, escuro: { h: .5, s: .05, v: .175 }, outra: { h: .5, s: .675, v: .5 } };   // meio de cada faixa de doVehicleColor
const VIMG = {}, VTX = {}, vUrl = p => new URL('./assets/pz/veiculos/' + p, import.meta.url).href;
const vChave = kind => { const [k, ...s] = String(kind).split('-'); return [k.startsWith('car_') ? k : 'car_' + k, s.join('-') || null]; };
const vSkin = (V, s) => (s && V.skins.find(x => x.s === s || x.s === 'vehicle_' + s || x.s === 'vehicles_' + s)) || V.skins[0];
export const veiculos = () => VEIC.veiculos;
export async function loadVeiculos(kinds = []) { const img = n => n && !VIMG[n] ? new Promise(res => { const im = new Image(); im.onload = () => { VIMG[n] = im; res(); }; im.onerror = () => res(); im.src = vUrl('skins/' + n + '.png'); }) : null;
  await Promise.all(kinds.map(async kind => { const [k, s] = vChave(kind), V = VEIC.veiculos[k]; if (!V) throw new Error('pz: veículo desconhecido: ' + kind);
    if (!MODELS.mesh[k]) await addModelos((await import(vUrl(k + '.js'))).default);
    const sk = vSkin(V, s); await Promise.all([sk.s, sk.a, sk.l].map(img)); }));
  if (VEIC.dano) await Promise.all(Object.values(VEIC.dano).map(img)); }
const corVeiculo = c => { if (c && typeof c === 'object') return c; if (PALETA_VEICULO[c]) return PALETA_VEICULO[c];
  const hx = new THREE.Color(c || '#7a1f1c').getHex(), r = (hx >> 16 & 255) / 255, g = (hx >> 8 & 255) / 255, b = (hx & 255) / 255;   // getHex = sRGB, como o '#rrggbb' (o jogo usa hsv sem gama)
  const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b); let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: ((h / 6) % 1 + 1) % 1, s: mx ? d / mx : 0, v: mx }; };
function vPinta(sk, cor) { const key = sk.s + (sk.n ? '' : JSON.stringify(cor)); if (VTX[key]) return VTX[key]; const im = VIMG[sk.s]; if (!im) throw new Error('pz: skin não carregada: ' + sk.s);
  const W = im.width, H = im.height, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  if (!sk.n && VIMG[sk.a]) { const D = x.getImageData(0, 0, W, H), d = D.data, m = document.createElement('canvas'); m.width = W; m.height = H; const mx = m.getContext('2d'); mx.drawImage(VIMG[sk.a], 0, 0, W, H); const A = mx.getImageData(0, 0, W, H).data;
    for (let i = 0; i < d.length; i += 4) { const a = A[i] / 255; if (a >= 1) continue; const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, M = Math.max(r, g, b), n = Math.min(r, g, b);
      // vehicle_multiuv.frag: hsv do shell; H = matiz da pintura, S = s + S - .5, V = v + V - .5 (limitados a 0..0.9999); mistura por 1 - alpha
      const S = Math.min(Math.max((M ? (M - n) / M : 0) + cor.s - .5, 0), .9999), V = Math.min(Math.max(M + cor.v - .5, 0), .9999), h6 = cor.h * 6, f = h6 - Math.floor(h6), p = V * (1 - S), q = V * (1 - S * f), t = V * (1 - S * (1 - f));
      const [R, G, B] = [[V, t, p], [q, V, p], [p, V, t], [p, q, V], [t, p, V], [V, p, q]][Math.floor(h6) % 6];
      d[i] = (r + (R - r) * (1 - a)) * 255; d[i + 1] = (g + (G - g) * (1 - a)) * 255; d[i + 2] = (b + (B - b) * (1 - a)) * 255; }
    x.putImageData(D, 0, 0); }
  const T = new THREE.CanvasTexture(c); T.flipY = false; T.colorSpace = THREE.SRGBColorSpace; T.magFilter = THREE.LinearFilter; T.minFilter = THREE.LinearMipmapLinearFilter; T.anisotropy = 8; return VTX[key] = T; }
let RODA = null;   // roda do jogo (media/models/Vehicles_Wheel.txt + vehicle_wheel.png)
const roda = () => RODA || (RODA = (() => { const R = VEIC.roda, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(R.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(R.nrm, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(R.uv, 2)); g.setIndex(R.idx); return { g, m: material(tex(R.tex), { alphaTest: 0 }) }; })());
// ferrugem e dano do jogo (13/12, vehicle_multiuv.frag): no 2º canal de UV, col = mix(col, Veh_Rust.rgb, Veh_Rust.a × ferrugem) e
// addDamage(Veh_Damage1/2: matiz da pintura, S/V somados como na pintura, alpha × .75 × dano). O jogo liga o dano por zona (máscara); aqui vale o carro
// todo (dano1 = riscos e vidro trincado; dano2 = amassados). Camadas por cima do casco (mesma malha, polygonOffset).
function vDano(nome, cor) { const key = 'dano|' + nome + '|' + JSON.stringify(cor || null); if (VTX[key]) return VTX[key]; const im = VIMG[nome]; if (!im) return null;
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  if (cor) { const D = x.getImageData(0, 0, c.width, c.height), d = D.data;
    for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, M = Math.max(r, g, b), n = Math.min(r, g, b);
      const S = Math.min(Math.max((M ? (M - n) / M : 0) + cor.s - .5, 0), .9999), V = Math.min(Math.max(M + cor.v - .5, 0), .9999), h6 = cor.h * 6, f = h6 - Math.floor(h6), p = V * (1 - S), q = V * (1 - S * f), t = V * (1 - S * (1 - f));
      const [R, G, B] = [[V, t, p], [q, V, p], [p, V, t], [p, q, V], [t, p, V], [V, p, q]][Math.floor(h6) % 6]; d[i] = R * 255; d[i + 1] = G * 255; d[i + 2] = B * 255; d[i + 3] *= .75; }
    x.putImageData(D, 0, 0); }
  const T = new THREE.CanvasTexture(c); T.flipY = false; T.channel = 1; T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; return VTX[key] = T; }
// o (13/12): {ferrugem, dano1, dano2: 0..1, semRodas: [0..3] (FL, FR, RL, RR; o canto arria)}
export function vehicle(kind = 'normal', color = 'vermelho', o = {}) { const [k, s] = vChave(kind), V = VEIC.veiculos[k]; if (!V) throw new Error('pz: veículo desconhecido: ' + kind);
  if (!MODELS.mesh[k]) throw new Error('pz: veículo não carregado (await PZ.loadVeiculos([\'' + kind + '\']) ou window.EP.veiculos): ' + kind);
  const sk = vSkin(V, s), g = new THREE.Group(), v = new THREE.Group(); v.rotation.y = Math.PI / 2; g.add(v);   // espaço do veículo do jogo: frente +z -> +x do engine
  const body = new THREE.Mesh(geom(k), material(vPinta(sk, corVeiculo(color)), { alphaTest: 0 })); body.castShadow = true; body.receiveShadow = true; v.add(body);
  const RD = roda(), wheels = V.rodas.map(([x, y, z]) => { const w = new THREE.Group(); w.position.set(x, y, z); const me = new THREE.Mesh(RD.g, RD.m); me.scale.setScalar(V.rr); if (x < 0) me.rotation.y = Math.PI; me.castShadow = true; w.add(me); v.add(w); return w; });
  let lmat = null; if (sk.l && VIMG[sk.l]) { const L = new THREE.Texture(VIMG[sk.l]); L.flipY = false; L.colorSpace = THREE.SRGBColorSpace; L.needsUpdate = true;
    lmat = new THREE.MeshBasicMaterial({ map: L, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, side: THREE.DoubleSide });
    const luz = new THREE.Mesh(geom(k), lmat); luz.visible = false; v.add(luz); lmat.userData.mesh = luz; }
  const lm = { set emissiveIntensity(a) { if (!lmat) return; lmat.opacity = Math.max(0, Math.min(1, a)); lmat.userData.mesh.visible = lmat.opacity > 0; }, get emissiveIntensity() { return lmat ? lmat.opacity : 0; } };
  const cv = sk.n ? null : corVeiculo(color);
  [['dano2', o.dano2, VEIC.dano?.dano2, cv], ['dano1', o.dano1, VEIC.dano?.dano1, cv], ['ferrugem', o.ferrugem, VEIC.dano?.ferrugem, null]].forEach(([, a, nome, c], ii) => {
    if (!(a > 0) || !nome || !MODELS.mesh[k]?.uv2) return; const T = vDano(nome, c); if (!T) return;
    const m = new THREE.Mesh(geom(k), material(T, { alphaTest: 0, transparent: true, opacity: Math.min(1, a), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 - ii, polygonOffsetUnits: -1 - ii }));
    m.receiveShadow = true; v.add(m); });
  if (o.semRodas?.length) { const dr = .2, Y = V.rodas.map((w, i) => o.semRodas.includes(i) ? -dr : 0), n = V.rodas.length;   // plano pelos 4 cantos (mínimos quadrados)
    const mx = V.rodas.reduce((a, w) => a + w[0], 0) / n, mz = V.rodas.reduce((a, w) => a + w[2], 0) / n, my = Y.reduce((a, y) => a + y, 0) / n;
    let sxx = 0, szz = 0, sxy = 0, szy = 0; V.rodas.forEach((w, i) => { const dx = w[0] - mx, dz = w[2] - mz; sxx += dx * dx; szz += dz * dz; sxy += dx * (Y[i] - my); szy += dz * (Y[i] - my); });
    const b = sxx ? sxy / sxx : 0, c = szz ? szy / szz : 0, t = new THREE.Group(); [...v.children].forEach(ch => t.add(ch)); v.add(t);
    t.rotation.set(-Math.atan(c), 0, Math.atan(b)); t.position.y = my - b * mx - c * mz + .02; o.semRodas.forEach(i => { if (wheels[i]) wheels[i].visible = false; }); }
  g.userData = { kind, body, wheels, ext: [V.ext[2], V.ext[1], V.ext[0]], skin: sk.s, script: V, lm }; return g; }

// ---------- modelos base: personagem principal e zumbis ----------
// Personagem principal: MESMA roupa e cores dos vídeos anteriores (jaqueta verde, camiseta clara, jeans azul, bota marrom, mochila marrom, cabelo castanho, taco).
export const SOBREVIVENTE = { sex: 'M', skin: 'malebody02', layers: [['clothingjeanstint', '#3d5f96'], ['tshirt_white', '#d9d4c5'], 'brownshoes'], masks: ['leftarm', 'rightarm'],
  hair: 'short', hairColor: '#4a2e1a', wear: [['M_jacket', 'jacket_white', '#46663f']], bat: true, seed: 1,   // revisão 14/12 (Jose): sem mochila
  hd: true };   // revisão 04/12 (Jose: "melhore a resolução, mais identidade"): texturas do jogo montadas em alta (ver texture hd);
// 2ª revisão 04/12 ("melhorar resolução e roupa/textura"): no hd cada roupa ganha a trama do tecido (sarja no jeans, lona na jaqueta e na mochila,
// malha na camiseta, couro na bota — ver TRAMA) e a textura montada passa pela nitidez (costuras e bolsos voltam a ficar marcados)
// Zumbis: 14 modelos base (homens e mulheres; camiseta, regata, camisa, vestido, saia, moletom, jaqueta; careca, curto, longo, rabo; com e sem mochila; faca cravada).
// pele: texturas de zumbi do jogo (níveis 1 a 3 = mais decomposto). Usar intercalado: zumbiPZ(i).
const J = c => ['clothingjeanstint', c], T = c => ['tshirt_white', c], ARMS = ['leftarm', 'rightarm'];
export const ZUMBIS = [
  { nome: 'camiseta azul',     sex: 'M', skin: 'm_zedbody01_level2', layers: [J('#3b4a5e'), T('#5d7a96'), 'blackshoes'], hair: 'messy', hairColor: '#2a2a22', blood: 1 },
  { nome: 'vestido vinho',     sex: 'F', skin: 'f_zedbody01_level2', layers: [['dress', '#8f3340'], 'blackshoes'], hair: 'long', hairColor: '#c9a552', blood: 1 },
  { nome: 'lenhador careca',   sex: 'M', skin: 'm_zedbody04_level3', layers: [J('#2a2a2a'), 'shirt_lumberjackgreen', 'armyboots'], hair: 'baldspot', hairColor: '#7a7a6a', blood: 2 },
  { nome: 'regata e saia',     sex: 'F', skin: 'f_zedbody02_level3', layers: [['skirtknees', '#4a4030'], ['clothingvest', '#c9c2b0'], 'trainers_red'], hair: 'ponytail', hairColor: '#6b3a22', blood: 2 },
  { nome: 'escritório',        sex: 'M', skin: 'm_zedbody02_level2', layers: [J('#55555c'), 'shirt_formal', 'brownshoes'], hair: 'short', hairColor: '#4a3a2a', blood: 1 },
  { nome: 'moletom vermelho',  sex: 'M', skin: 'm_zedbody03_level1', layers: [J('#2f3f5c'), T('#b8b0a0'), 'trainers_white'], masks: ARMS, hair: 'crewcut', hairColor: '#2a2a22', wear: [['M_hoodie', 'hoodieup_white', '#8a3b36']], pack: ['M_schoolbag', 'schoolbag_blue'], blood: 1 },
  { nome: 'camiseta e jeans',  sex: 'F', skin: 'f_zedbody03_level2', layers: [J('#4a6a94'), T('#c98aa0'), 'trainers_white'], hair: 'bob', hairColor: '#4a2e1a', blood: 1 },
  { nome: 'careca de preto',   sex: 'M', skin: 'm_zedbody01_level3', layers: [J('#6f8fb5'), 'tshirt_black', 'armyboots'], blood: 2, knife: 'costas' },
  { nome: 'vestido de alça',   sex: 'F', skin: 'f_zedbody04_level3', layers: [['dress_straps', '#3f5f8a'], 'brownshoes'], hair: 'bun', hairColor: '#8a8a80', blood: 2 },
  { nome: 'jaqueta e mochila', sex: 'M', skin: 'm_zedbody04_level2', layers: [J('#3a3a3a'), T('#c4c0b6'), 'brownshoes'], masks: ARMS, hair: 'mullet', hairColor: '#5a4630', wear: [['M_jacket', 'jacket_white', '#7a5a3a']], pack: ['M_hikingbag', 'bighikingbaggreen'], blood: 1 },
  { nome: 'jaqueta roxa',      sex: 'F', skin: 'f_zedbody01_level1', layers: [['skirt', '#2a2a30'], T('#d8d0bf'), 'blackshoes'], masks: ARMS, hair: 'kate', hairColor: '#1e1a18', wear: [['F_jacket', 'jacket_white', '#6a5a8e']], blood: 1, knife: 'peito' },
  { nome: 'manga longa verde', sex: 'M', skin: 'm_zedbody01_level1', layers: [J('#4a4030'), ['tshirt_longsleeve_white', '#556b47'], 'blackshoes'], hair: 'ponytail', hairColor: '#3a2a1c', blood: 1 },
  { nome: 'moletom e mochila', sex: 'F', skin: 'f_zedbody04_level2', layers: [J('#28384e'), T('#c9c2b0'), 'trainers_blue'], masks: ARMS, hair: 'long2', hairColor: '#7a3a22', wear: [['F_hoodie', 'hoodieup_white', '#b8a074']], pack: ['F_schoolbag', 'schoolbag_black'], blood: 2 },
  { nome: 'vestido curto',     sex: 'F', skin: 'f_zedbody01_level2', layers: [['dresssmall', '#4f7a4a'], 'trainers_red'], hair: 'overeye', hairColor: '#d0b060', blood: 1 },
  { nome: 'xadrez azul',       sex: 'M', skin: 'm_zedbody02_level2', layers: [J('#2b3b55'), 'shirt_lumberjackblue', 'brownshoes'], hair: 'messy', hairColor: '#8a8a80', blood: 2 },
  { nome: 'regata branca',     sex: 'M', skin: 'm_zedbody03_level1', layers: [J('#5a4a36'), ['clothingvest', '#d8d0bf'], 'trainers_white'], hair: 'crewcut', hairColor: '#4a3a2a', blood: 1 },
];
function knife() { if (MODELS.mesh.w_knife) { const w = weapon('w_knife', 'huntingknife', 1); w.rotation.x = Math.PI; w.position.z = .07; const g = new THREE.Group(); g.add(w); return g; }
  const g = new THREE.Group(), L = (w, h, d, c) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c }));
  const hd = L(.016, .016, .06, '#2a2420'); hd.position.z = .03; g.add(hd); const bl = L(.004, .018, .05, '#c9ccd0'); bl.position.z = -.02; g.add(bl); return g; }
// i = índice (0..N): escolhe o modelo base intercalado; extra = sobrescreve campos (ex.: { knife: 'costas' })
export function zumbiPZ(i, scene, extra = {}) { const base = ZUMBIS[i % ZUMBIS.length], o = Object.assign({}, base, { zombie: true, seed: i * 11 }, extra), h = humanPZ(o, scene);
  if (o.knife) { const k = knife(), back = o.knife === 'costas'; k.position.set(back ? .035 : -.04, back ? .69 : .7, back ? .1 : -.09); k.rotation.set(back ? -.3 : .25, back ? 0 : Math.PI, .25); h.pz.model.add(k); h.pz.bones.Bip01_Spine1.attach(k); h.knife = k; }
  return h; }

// ---------- ícones de itens do jogo (assets/items/Item_*.png, 32x32, arte original) ----------
// Declarar no cfg do episódio: window.__ITENS = ['Item_Hammer', ...]; o engine espera carregar antes do 1º quadro.
const ICON = {};
export function loadIcons(names = []) { return Promise.all(names.map(n => ICON[n] ? 1 : new Promise(res => { const im = new Image(); im.onload = () => { const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; ICON[n] = t; res(); };
  im.onerror = () => { console.error('pz: ícone de item não existe: ' + n); res(); }; im.src = `./assets/items/${n}.png`; }))); }
// ícone flutuando na cena (sempre de frente para a câmera). size = altura em unidades do mundo
export function icon3d(name, size = .7) { const t = ICON[name]; if (!t) throw new Error('pz: ícone não carregado (faltou em window.__ITENS): ' + name);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.setScalar(size); sp.renderOrder = 50; return sp; }

export { THREE, MODELS, IMG };

// ---------- animais da Build 42 (malhas originais do jogo, pose de repouso) ----------
// As texturas dos animais ficam nos pacotes de textura do jogo; até extraí-las, pintamos com cores do jogo:
// corpo (body), pernas/bico (legs) abaixo de legH (fração da altura). Frente do animal = +z.
const ANIMAL = { a_hen: ['#efe9dc', '#d8a030', .28], a_rooster: ['#9a4a22', '#d8a030', .28], a_cow: ['#2b2623', '#2b2623', .3], a_cowskel: ['#d9d1bd', '#9c3a34', .22], a_pig: ['#e8b8a8', '#e8b8a8', .3], a_deer: ['#9a6a3a', '#9a6a3a', .3], a_sheep: ['#e6dcc6', '#3a302a', .32] };
export function animal(name, s = 1.94) { const m = MODELS.mesh[name], [cb, cl, lh] = ANIMAL[name]; const g0 = geom(name).clone(), p = g0.attributes.position;
  let ymax = 0; for (let i = 0; i < p.count; i++) ymax = Math.max(ymax, p.getY(i));
  const col = new Float32Array(p.count * 3), A = new THREE.Color(cb), B = new THREE.Color(cl);
  for (let i = 0; i < p.count; i++) { const c = p.getY(i) < ymax * lh ? B : A; col.set([c.r, c.g, c.b], i * 3); }
  g0.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const me = new THREE.Mesh(g0, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); me.castShadow = true;
  const ol = olhoDe('A' + name.slice(1)); if (ol) olhos(me, ol, (x, y, z) => new THREE.Vector3(x, y, z));   // revisão 06/12: "falta olhos"
  if (m.frame) me.applyMatrix4(M4(m.frame));
  const k = new THREE.Group(); k.scale.set(-s, s, s); k.add(me); const o = new THREE.Group(); o.add(k); return o; }

// ---------- animais da B42 COM esqueleto e animações originais (pipeline/pz/add_animais.py) ----------
// key: 'A_cow' | 'A_sheep' | 'A_sheared' | 'A_hen' | 'A_rooster'. Frente do animal = +z (a malha do jogo olha para -z: giramos 180°).
// Animação: animalClip(a, 'cow_walk', quadro) a cada frame (30 fps, como as do personagem). Sem clip = pose de repouso.
const A_COR = { A_cow: 'a_cow', A_cowskel: 'a_cowskel', A_pig: 'a_pig', A_boar: 'a_pig', A_deer: 'a_deer', A_doe: 'a_deer', A_bull: 'a_cow', A_calf: 'a_cow', A_ram: 'a_sheep', A_ramsheared: 'a_sheep', A_lamb: 'a_sheep', A_chick: 'a_hen', A_piglet: 'a_pig', A_fawn: 'a_deer', A_mouse: 'a_deer', A_rabbit: 'a_deer', A_kitten: 'a_deer', A_raccoon: 'a_deer', A_rat: 'a_deer', A_turkey: 'a_deer', A_poult: 'a_deer', A_sheep: 'a_sheep', A_sheared: 'a_sheep', A_hen: 'a_hen', A_rooster: 'a_rooster' };
Object.assign(A_COR, { A_cowheadless: 'a_cow', A_cowskelnh: 'a_cow', A_bullheadless: 'a_cow', A_bullskel: 'a_cow', A_bullskelnh: 'a_cow', A_calfheadless: 'a_cow', A_calfskel: 'a_cow', A_calfskelnh: 'a_cow', A_sheepheadless: 'a_sheep', A_sheepskel: 'a_sheep', A_sheepskelnh: 'a_sheep', A_ramheadless: 'a_sheep', A_ramskel: 'a_sheep', A_ramskelnh: 'a_sheep', A_lambskel: 'a_sheep', A_lambskelnh: 'a_sheep', A_henskel: 'a_hen', A_henskelnh: 'a_hen', A_roosterskel: 'a_rooster', A_roosterskelnh: 'a_rooster', A_chickskel: 'a_hen', A_chickskelnh: 'a_hen', A_pigheadless: 'a_pig', A_pigskel: 'a_pig', A_pigskelnh: 'a_pig', A_boarheadless: 'a_pig', A_pigletskel: 'a_pig', A_pigletskelnh: 'a_pig', A_deerheadless: 'a_deer', A_deerskel: 'a_deer', A_deerskelnh: 'a_deer', A_doeheadless: 'a_deer', A_doeskel: 'a_deer', A_doeskelnh: 'a_deer', A_fawnskel: 'a_deer', A_fawnskelnh: 'a_deer', A_turkeyskel: 'a_deer', A_turkeyskelnh: 'a_deer', A_poultskel: 'a_deer', A_poultskelnh: 'a_deer', A_rabbitskel: 'a_deer', A_rabbitskelnh: 'a_deer', A_kittenskel: 'a_deer', A_kittenskelnh: 'a_deer', A_raccoonskel: 'a_deer', A_raccoonskelnh: 'a_deer', A_ratskel: 'a_deer', A_ratskelnh: 'a_deer', A_cowpodre: 'a_cow', A_bullpodre: 'a_cow', A_calfpodre: 'a_cow', A_sheeppodre: 'a_sheep', A_shearedpodre: 'a_sheep', A_rampodre: 'a_sheep', A_ramshearedpodre: 'a_sheep', A_lambpodre: 'a_sheep', A_henpodre: 'a_hen', A_roosterpodre: 'a_rooster', A_chickpodre: 'a_hen', A_pigpodre: 'a_pig', A_boarpodre: 'a_pig', A_pigletpodre: 'a_pig', A_deerpodre: 'a_deer', A_doepodre: 'a_deer', A_fawnpodre: 'a_deer', A_turkeypodre: 'a_deer', A_poultpodre: 'a_deer', A_rabbitpodre: 'a_deer', A_kittenpodre: 'a_deer', A_raccoonpodre: 'a_deer', A_ratpodre: 'a_deer', A_mousepodre: 'a_deer', A_cowtex: 'a_cow', A_sheeptex: 'a_sheep' });   // mega revisão 07/12: malhas de abate (Headless/Skeleton/Skeleton_NoHead) e animal podre; a cor só vale sem textura
// galinha e galo (revisão 04/12): olhos, bico, crista e barbela. Medidas na malha do jogo (frente = -z, cabeça entre y .24 e .31).
// Galo: a malha do jogo JÁ tem crista e barbela (partes finas no meio da cabeça) e cauda; estavam pintadas da cor do corpo -> cor por face.
// Galinha: a malha é simples (crista e barbela só na textura do jogo) -> lóbulos vermelhos presos ao osso da cabeça.
// Olhos: esferas pretas com brilho, presas ao osso da cabeça (os dois lados).
// Olhos de vaca e ovelha [x, y, z, raio] na malha do jogo (frente = -z), como os das aves (AVE): revisão do Jose 06/12 ("falta olhos").
const OLHO = { A_cow: [.072, .875, -.77, .014], A_sheep: [.032, .405, -.335, .0075], A_sheared: [.032, .405, -.335, .0075] };
const olhoDe = k => OLHO[k] || (AVE[k] && AVE[k].olho);
function olhos(pai, [x, y, z, r], at) { const bola = (cor, rr, pos, basic) => { const o = new THREE.Mesh(new THREE.SphereGeometry(rr, 8, 6), basic ? new THREE.MeshBasicMaterial({ color: cor }) : new THREE.MeshLambertMaterial({ color: cor, flatShading: true })); o.position.copy(pos); pai.add(o); };
  for (const sx of [-1, 1]) { bola('#111111', r, at(sx * x, y, z)); bola('#ffffff', r * .3, at(sx * (x + r * .75), y + r * .35, z - r * .35), true); } }
const AVE = {
  A_hen:     { bico: '#e0a63a', bicoF: [-.127, .247, .27, 1], olho: [.0105, .274, -.114, .0045],
               lobos: { '#c8281e': [[0, .302, -.124, .0055], [0, .304, -.115, .0062], [0, .302, -.106, .0055], [.0028, .246, -.126, .0045], [-.0028, .246, -.126, .0045]] } },
  A_rooster: { bico: '#d9a033', bicoF: [-.125, .252, .276, .0045], olho: [.0115, .273, -.112, .005],
               crista: ['#c21d17', .0055, .279], barbela: ['#c21d17', .0105, .2505], cauda: ['#1f2a24', ['Bip01_Tail']] },
};
function aveCores(key, g0, m) { const A = AVE[key], p = g0.attributes.position, col = g0.attributes.color, si = g0.attributes.skinIndex, sw = g0.attributes.skinWeight;
  const osso = (v, nomes) => { let w = 0; for (let k = 0; k < 4; k++) if (nomes.includes(m.bones[si.getComponent(v, k)])) w += sw.getComponent(v, k); return w; };
  for (let f = 0; f < p.count / 3; f++) { const v = [0, 1, 2].map(k => f * 3 + k), mx = Math.max(...v.map(i => Math.abs(p.getX(i))));
    const yc = v.reduce((a, i) => a + p.getY(i), 0) / 3, zc = v.reduce((a, i) => a + p.getZ(i), 0) / 3, cab = v.every(i => osso(i, ['Bip01_Head']) > .3);
    const [bz, by0, by1, bx] = A.bicoF; let c = null;
    if (cab && zc < bz && yc > by0 && yc < by1 && mx <= bx) c = A.bico;
    else if (cab && A.crista && mx <= A.crista[1] && yc > A.crista[2]) c = A.crista[0];
    else if (cab && A.barbela && mx <= A.barbela[1] && yc < A.barbela[2]) c = A.barbela[0];
    else if (A.cauda && v.every(i => osso(i, A.cauda[1]) > .5)) c = A.cauda[0];
    if (c) { const k = new THREE.Color(c); v.forEach(i => col.setXYZ(i, k.r, k.g, k.b)); } } }
function avePecas(key, bones, m) { const A = AVE[key], H = bones.Bip01_Head, inv = M4(m.inv[m.bones.indexOf('Bip01_Head')]), at = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(inv);
  const bola = (cor, r, pos, basic) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), basic ? new THREE.MeshBasicMaterial({ color: cor }) : new THREE.MeshLambertMaterial({ color: cor, flatShading: true })); o.position.copy(pos); H.add(o); return o; };
  const [x, y, z, r] = A.olho;
  for (const sx of [-1, 1]) { bola('#111111', r, at(sx * x, y, z)); bola('#ffffff', r * .3, at(sx * (x + r * .75), y + r * .35, z - r * .35), true); }
  for (const [cor, L] of Object.entries(A.lobos || {})) for (const [lx, ly, lz, lr] of L) bola(cor, lr, at(lx, ly, lz)); }
// objetos do jogo em lotes (pipeline/pz/add_itens.py -> assets/pz/itens/<Categoria>.js): carregados sob demanda, fora do models.js. idx guarda só n (sem índice): expande aqui.
export function addModelos(o) { for (const [k, m] of Object.entries(o.mesh)) { if (typeof m.idx === 'number') m.idx = Array.from({ length: m.idx }, (_, i) => i); MODELS.mesh[k] = m; } Object.assign(TEX, o.tex); return Promise.all(Object.entries(o.tex).map(([k, src]) => new Promise(res => { const im = new Image(); im.onload = () => { IMG[k] = im; res(); }; im.onerror = () => res(); im.src = src; }))); }
export function animalPZ(key, s = 1.94, raca = null) { const [cb, cl, lh] = ANIMAL[A_COR[key]], m = MODELS.mesh[key]; if (!m) throw new Error('pz: animal ausente: ' + key);
  const VARI = (ANIMAIS.vari || {})[key], TXN = key === 'A_cowskel' ? 'cowskel_butchered' : VARI && VARI.v[raca || VARI.padrao];   // textura original do jogo da raça (regra 14); sem ela, cor por altura
  let g0 = geom(key).clone(); if (AVE[key] && !VARI) g0 = g0.toNonIndexed();   // ave: cor por face
  const p = g0.attributes.position; let ymax = 0; for (let i = 0; i < p.count; i++) ymax = Math.max(ymax, p.getY(i));
  const col = new Float32Array(p.count * 3), A = new THREE.Color(key === 'A_sheared' ? '#d9cdb4' : cb), B = new THREE.Color(cl);
  for (let i = 0; i < p.count; i++) { const c = p.getY(i) < ymax * lh ? B : A; col.set([c.r, c.g, c.b], i * 3); } g0.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (AVE[key] && !TXN) aveCores(key, g0, m);
  const k = new THREE.Group(); k.scale.set(-s, s, s); k.rotation.y = Math.PI; const bones = {}, order = [];
  for (const b of MODELS.skel[key]) { const bn = new THREE.Bone(); bn.name = b.n; M4(b.m).decompose(bn.position, bn.quaternion, bn.scale); bones[b.n] = bn; order.push(bn); (b.p && bones[b.p] ? bones[b.p] : k).add(bn); }
  const mat = TXN ? new THREE.MeshLambertMaterial({ map: tex(TXN), side: THREE.DoubleSide, emissive: '#ffffff', emissiveIntensity: key === 'A_cowskel' ? .12 : 0 }) : new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });   // esqueleto: textura do jogo CowBull_Skeleton_Butchered (EP38). Sem brilho próprio nas demais (o .12 clareava a cor do jogo: animais "brancos", 07/12)
  const me = new THREE.SkinnedMesh(g0, mat); me.frustumCulled = false; me.castShadow = true; k.add(me);
  k.updateMatrixWorld(true); me.bind(new THREE.Skeleton(m.bones.map(n => bones[n]), m.inv.map(M4)), new THREE.Matrix4());
  if (AVE[key] && !TXN) avePecas(key, bones, m);
  if (OLHO[key] && !TXN) { const inv = M4(m.inv[m.bones.indexOf('Bip01_Head')]); olhos(bones.Bip01_Head, OLHO[key], (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(inv)); }   // vaca e ovelha (as aves já têm em avePecas)
  const o = new THREE.Group(); o.add(k); o.userData.anim = { key, bones, order, k }; return o; }
export function animalClip(o, name, f, loop = true) { const c = MODELS.clips[name]; if (!c) throw new Error('pz: animação ausente: ' + name);
  const amp = (AJUSTE_CLIP[name] || {}).amp; f = frameOf(c, f, loop); const i0 = Math.floor(f), t = f - i0;
  for (const b of o.userData.anim.order) { const d = c.b[b.name]; if (!d) continue; const nr = d.r.length / 4, a = Math.min(i0, nr - 1), a2 = Math.min(i0 + 1, nr - 1);
    _qa.fromArray(d.r, a * 4); _qb.fromArray(d.r, a2 * 4); b.quaternion.copy(_qa).slerp(_qb, t).conjugate();
    const nt = d.t.length / 3; if (nt) { const i = Math.min(i0, nt - 1), j = Math.min(i0 + 1, nt - 1); b.position.set(d.t[i * 3] + (d.t[j * 3] - d.t[i * 3]) * t, d.t[i * 3 + 1] + (d.t[j * 3 + 1] - d.t[i * 3 + 1]) * t, d.t[i * 3 + 2] + (d.t[j * 3 + 2] - d.t[i * 3 + 2]) * t); }
    if (amp && amp[b.name] !== undefined) ampQ(b.quaternion, media(name, c, b.name), amp[b.name]);
    b.scale.setScalar(1); } }
export const clipLen = name => (MODELS.clips[name] || { n: 1 }).n;
