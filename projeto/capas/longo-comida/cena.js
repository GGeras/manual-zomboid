// Cena 3D da capa do vídeo longo "O caminho da comida": o mesmo mundo (longo-mundo.js), a mesma luz (longo-look.js), o mesmo
// personagem e as malhas do jogo. Não toca nos arquivos do vídeo: só importa. window.__foto(cfg) devolve as camadas em PNG.
import { THREE, PZ, pose, scene, hemi, sun, S, frame, livre, camP, W, H, cv, renderer } from '../../engine.js';
import { sombras, umaLuz } from '../../cenarios.js';
import * as MUNDO from '../../longo-mundo.js';
import { criaLook, criaAgua } from '../../longo-look.js';
import { vestidoCom, zumbiDoTraje } from '../../extra/zumbis.js';
import { criaElenco } from '../../longo-dir.js';
import { rosto } from '../../expressoes.js';

const ler = u => fetch(u).then(r => r.json());
const V = (x, y, z) => new THREE.Vector3(x, y, z);

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
const CAT = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
await PZ.addClips('s_idle', 's_lootlow', 's_lootmid', 's_thumbsup', 's_emoteshrug', 's_emoteyes', 's_emoteno', 's_emotewavehi', 's_making', 's_emotewipehead', 's_idlechopfood', 's_idlepour_bowl', 's_dig_trowel', 's_fishingidle', 'z_idle', 'z_walk', 'z_lunge', 'z_bite', 'z_walk2');

// ---------- itens do jogo (mesma montagem do vídeo) ----------
const IDX = (await import('../../assets/pz/itens/_index.js')).default, TAM = await ler('./assets/pz/tamanho_jogo.json');
const NOMES = ['potato_ground', 'cabbage_ground', 'cabbage_groundrotten', 'tomato_ground', 'tomato_groundrotten', 'carrots_ground', 'gardenbasket_ground', 'worm_ground', 'fishingrod_modern',
  'jarfoodcabbage_ground', 'jarfoodcarrots_ground', 'jarfoodtomatoes_ground', 'jarfoodpotatoes_ground', 'jarfoodred_open', 'jarglass_ground', 'egg', 'steak', 'mushroomgeneric1', 'mushroomgeneric5', 'trapbox', 'pumpkin_ground', 'corn_ground', 'strewberry', 'huntingknife', 'potato_groundrotten'];
for (const cat of new Set(NOMES.map(n => IDX[n] && IDX[n].cat).filter(Boolean))) await PZ.addModelos((await import('../../assets/pz/itens/' + cat + '.js')).default);
await PZ.addModelos((await import('../../assets/pz/armas_mao.js')).default);
const ALTA = {};   // texturas em alta da capa (texturas.py): mesmo item e mesma malha, sem os blocos
for (const [n, arq] of [['jarfoodcabbage_ground', 'pote'], ['cabbage_groundrotten', 'repolho_podre']]) {
  const t = await new THREE.TextureLoader().loadAsync('capas/longo-comida/tex/' + arq + '.png'); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; ALTA[n] = t; }
const VIDRO = new THREE.MeshPhongMaterial({ color: 0x000000, specular: 0x5a6e80, shininess: 70, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
const caixaT = new THREE.Box3(), vT = new THREE.Vector3();
function item(n, lado) {
  if (!PZ.hasMesh(n)) { console.warn('capa: sem malha', n); return new THREE.Group(); }
  const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(), dentro = new THREE.Group(); dentro.add(it); g.add(dentro);
  if (ALTA[n]) { const ms = []; it.traverse(o => { if (o.isMesh) ms.push(o); });   // a lista antes: o vidro entra como filho da própria malha
    for (const o of ms) { const k = o.material.clone(); k.map = k.emissiveMap = ALTA[n]; o.material = k;
      if (/^jar/.test(n)) { const v = new THREE.Mesh(o.geometry, VIDRO); v.scale.setScalar(1.004); o.add(v); } } }
  g.updateMatrixWorld(true); caixaT.setFromObject(dentro).getSize(vT);
  const m = lado || TAM[n] || .3; it.scale.multiplyScalar(m / Math.max(vT.x, vT.y, vT.z, .001));
  g.updateMatrixWorld(true); caixaT.setFromObject(dentro); dentro.position.set(-(caixaT.min.x + caixaT.max.x) / 2, -(caixaT.min.y + caixaT.max.y) / 2, -(caixaT.min.z + caixaT.max.z) / 2);   // centro no ponto (capa: o item é o assunto)
  return g;
}

// ---------- mundo: só o mapa da horta (a cozinha é dentro dele) ----------
await MUNDO.preparaMundo(THREE, PZ, item);
const O = { x: 500, z: 500 };
const P = (i, j, y = 0) => V(O.x + .5 + i, y, O.z + .5 + j);
const cena = await ler('./assets/sandbox/horta.cena.json');
for (const p of cena.paredes) if ((p.x === 12 && p.z === 2 && p.lado === 'n') || (p.x === 8 && p.lado === 'o' && (p.z === 4 || p.z === 6))) p.abertura = 'janela';
const m = await MUNDO.montaMapa(cena, CAT, { semente: 'horta'.length * 31 });
m.raiz.position.set(O.x, 0, O.z); m.solidos.position.set(O.x, 0, O.z); scene.add(m.raiz); m.solidos.updateMatrixWorld(true);
m.raiz.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o !== m.ter.malha && !o.userData.semLuz) o.castShadow = o.receiveShadow = true; }); umaLuz(m.raiz);
const agua = criaAgua(m.ter, MUNDO.NIVEL_AGUA); if (agua) { m.raiz.add(agua.malha); agua.U.uOrig.value.set(O.x, O.z); }
MUNDO.decoraCozinha(m.raiz);
{ const livreV = (x, y, r) => m.livre(x, y, r); MUNDO.capinzal(m.ter, m.veg, livreV, { semente: 35 }); MUNDO.floresSoltas(m.ter, m.veg, livreV, 620, 5); }
sombras(m.raiz); sombras(S.g); S.g.visible = false;

const LOOK = criaLook({ THREE, renderer, scene, camera: camP, W, H, hemi, sun });

// ---------- personagem (o do canal) ----------
const ELENCO = await criaElenco({ PZ, scene, vestidoCom, sombras, umaLuz, usadas: ['horta', 'casa', 'composta'], monta: () => ({}) });

// luzes só da capa (preenchimento de frente e recorte por trás)
const extras = [0, 1, 2].map(() => { const l = new THREE.DirectionalLight('#ffffff', 0); l.castShadow = false; scene.add(l, l.target); return l; });
const soltos = [];   // itens da foto atual
// zumbis do fundo (trajes do jogo): aparecem só na foto que os pedir (cfg.zumbis)
const ZUMBIS = [];
for (const [traje, sexo, seed] of [['Farmer', 'M', 3], ['Farmer', 'F', 9], ['ConstructionWorker', 'M', 4], ['Police', 'M', 5], ['Nurse', 'F', 2], ['Chef', 'M', 7], ['Fireman', 'M', 1]]) {
  try { const z = await zumbiDoTraje(traje, scene, { sexo, seed }); sombras(z.g); umaLuz(z.g); z.g.visible = false; ZUMBIS.push(z); } catch (e) { console.warn('capa: traje ' + traje + ' ' + e); } }
// ZUMBI DA ABERTURA: rosto repintado em 2048 na própria textura do jogo (olhos acesos, boca aberta com dentes, sangue e veias).
// Acabamento além do jogo (regra 14, expressão): a malha, a roupa e a pele continuam as dele.
function caraZumbi(z) {
  if (z.olhosTex) return;
  const m = z.pz.meshes.body.material, orig = m.map, S = 2048, k = S / 256, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(orig.image, 0, 0, S, S);
  let sem = 5; const r = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  x.save(); x.scale(k, k);
  for (let i = 0; i < 2600; i++) { const px = 108 + r() * 40, py = 20 + r() * 44; x.fillStyle = r() < .5 ? 'rgba(20,12,4,.22)' : 'rgba(150,170,110,.16)'; x.fillRect(px, py, .25 + r() * .45, .25 + r() * .45); }   // grão: pele podre, sem blocos
  const rad = (cx, cy, rx, ry, c0) => { x.save(); x.translate(cx, cy); x.scale(rx, ry); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, c0); g.addColorStop(.6, c0); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); };
  const risco = (pts, larg, cor) => { x.strokeStyle = cor; x.lineWidth = larg; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };
  for (const ex of [122.4, 133.7]) rad(ex, 35.2, 6.4, 5, 'rgba(14,2,6,.92)');
  [[[113, 27], [117, 30], [119, 33.5], [118, 38]], [[143, 26], [139, 31], [141, 36], [138, 41]], [[134, 24], [136, 28], [135, 31]], [[119, 44], [116, 49], [118, 55]]].forEach(v => risco(v, .55, 'rgba(60,18,52,.75)'));   // veias
  risco([[117.5, 30.6], [121.5, 31.4], [126, 33]], 1.5, 'rgba(12,4,2,.9)'); risco([[138.6, 30.4], [134.4, 31.4], [130.2, 33]], 1.5, 'rgba(12,4,2,.9)');   // sobrancelhas franzidas
  for (const ex of [122.4, 133.7]) { rad(ex, 35.5, 3.4, 2.7, 'rgba(210,40,10,.85)'); x.fillStyle = '#fff7c8'; x.beginPath(); x.ellipse(ex, 35.5, 2.05, 1.75, 0, 0, 7); x.fill(); x.fillStyle = '#180000'; x.beginPath(); x.arc(ex, 35.6, .5, 0, 7); x.fill(); }
  rad(137.6, 42.6, 3.6, 2.6, 'rgba(96,8,6,.95)'); risco([[134.8, 40.6], [137.8, 43], [141, 44.4]], .9, '#22020a');   // rasgo na bochecha
  x.fillStyle = '#4a0808'; x.beginPath(); x.ellipse(128, 49.4, 6, 4.9, 0, 0, 7); x.fill(); x.fillStyle = '#120002'; x.beginPath(); x.ellipse(128, 49.6, 4.8, 3.9, 0, 0, 7); x.fill();   // boca escancarada
  x.fillStyle = '#e6dcae'; for (let i = 0; i < 6; i++) { const a = 123.8 + i * 1.45, alt = i === 1 || i === 4 ? 2.5 : 1.5; x.beginPath(); x.moveTo(a, 46.1 + Math.abs(i - 2.5) * .28); x.lineTo(a + 1.2, 46.1 + Math.abs(i - 2.5) * .28); x.lineTo(a + .6, 46.1 + alt); x.fill(); }
  for (let i = 0; i < 5; i++) { const a = 124.5 + i * 1.45, alt = i === 0 || i === 4 ? 2 : 1.3; x.beginPath(); x.moveTo(a, 53.2 - Math.abs(i - 2) * .35); x.lineTo(a + 1.15, 53.2 - Math.abs(i - 2) * .35); x.lineTo(a + .57, 53.2 - alt); x.fill(); }
  [[[123.4, 50], [122.6, 55], [123, 61]], [[132.6, 51], [133.6, 56.5], [132.8, 66]], [[127.4, 54], [127.8, 58.5]], [[130, 54], [130.6, 61]]].forEach((v, i) => risco(v, i < 2 ? 1.5 : .9, 'rgba(112,4,4,.95)'));   // sangue escorrendo
  for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(${90 + r() * 50},4,4,${.4 + r() * .55})`; x.beginPath(); x.arc(121 + r() * 15, 52 + r() * 17, .2 + r() * r() * 1.3, 0, 7); x.fill(); }
  x.restore();
  const tex = new THREE.CanvasTexture(c); tex.flipY = orig.flipY; tex.colorSpace = orig.colorSpace; tex.wrapS = orig.wrapS; tex.wrapT = orig.wrapT; tex.anisotropy = 16; m.map = m.emissiveMap = tex; m.needsUpdate = true;
  const o = document.createElement('canvas'); o.width = o.height = 1024; const y = o.getContext('2d'); y.fillStyle = '#000'; y.fillRect(0, 0, 1024, 1024); y.scale(4, 4); y.fillStyle = '#fff'; for (const ex of [122.4, 133.7]) { y.beginPath(); y.ellipse(ex, 35.5, 2.1, 1.8, 0, 0, 7); y.fill(); }
  const t2 = new THREE.CanvasTexture(o); t2.flipY = orig.flipY; t2.colorSpace = orig.colorSpace; z.olhosTex = t2;
}
window.__zumbi = async (traje, sexo, seed) => { const z = await zumbiDoTraje(traje, scene, { sexo, seed }); sombras(z.g); umaLuz(z.g); z.g.visible = false; ZUMBIS.push(z); return ZUMBIS.length - 1; };
const CLARO = new THREE.Color();

function esconde() { for (const z of ZUMBIS) z.g.visible = false; for (const e of Object.values(ELENCO)) e.h.g.visible = false; soltos.forEach(o => scene.remove(o)); soltos.length = 0; }
const filhos = () => scene.children.filter(c => !c.isLight);

window.__foto = async cfg => {
  esconde(); frame(cfg.f || 0); S.g.visible = false; MUNDO.uT.value = cfg.t ?? 3; MUNDO.uVento.value = 1;
  const L = LOOK.luz(cfg.hora ?? 10, cfg.ceu || 'dia-limpo'); LOOK.agua(agua);
  extras.forEach(l => { l.intensity = 0; });
  (cfg.zumbis || []).forEach((q, i) => { const z = ZUMBIS[q.i ?? i % ZUMBIS.length]; if (!z) return; const p = P(q.pos[0], q.pos[1]);
    z.g.visible = true; if (q.cara) caraZumbi(z); pose(z, { x: p.x, z: p.z, ry: q.ry || 0, clip: [q.clip || 'z_idle', q.quadro || 0, false] }); PZ.apoiar(z, 0); });
  if (cfg.zumbis) { PZ.syncAll(); cfg.zumbis.forEach((q, i) => { const z = ZUMBIS[q.i ?? i]; if (q.cabeca && z) cabeca(z, q.cabeca); }); }
  let h = null;
  if (cfg.ator) {
    const a = cfg.ator; h = ELENCO[a.roupa || 'horta'].h; h.g.visible = true;
    const p = P(a.pos[0], a.pos[1]);
    h.olharY = a.olharY || 0; h.olhar = a.olhar || 0;
    pose(h, { x: p.x, z: p.z, ry: a.ry || 0, clip: [a.clip || 's_idle', a.quadro || 0, false] });
    PZ.apoiar(h, 0); PZ.syncAll();
    if (a.susto) susto(h, a.susto); else rosto(h, a.expressao || 'neutro', a.rostoOpc || {});
    if (a.cotovelo) dobra(h, a.cotovelo);
    if (a.cabeca) cabeca(h, a.cabeca);
  }
  const osso = n => h.pz.bones[n].getWorldPosition(new THREE.Vector3());
  const maos = h ? { R: osso('Bip01_R_Hand'), L: osso('Bip01_L_Hand'), cab: osso('Bip01_Head') } : null;   // Prop1/Prop2 penduram na raiz do esqueleto: o item segue a mão
  if (maos) maos.M = maos.R.clone().add(maos.L).multiplyScalar(.5);   // entre as duas mãos (cesta)
  for (const it of cfg.itens || []) {
    const g = item(it.n, it.lado); sombras(g); umaLuz(g);
    const base = it.mao ? maos[it.mao].clone() : P(it.pos[0], it.pos[2], it.pos[1]);
    if (it.off) base.add(V(...it.off));
    g.position.copy(base); if (it.rot) g.rotation.set(...it.rot, 'YXZ'); scene.add(g); soltos.push(g);
  }
  const olho = P(cfg.cam.olho[0], cfg.cam.olho[2], cfg.cam.olho[1]), alvo = P(cfg.cam.alvo[0], cfg.cam.alvo[2], cfg.cam.alvo[1]);
  camP.clearViewOffset(); livre(olho, alvo, cfg.cam.fov || 35);
  LOOK.camera(camP, alvo, { dof: cfg.dof ?? 0, foco: cfg.foco });
  (cfg.luzes || []).forEach((q, i) => { const l = extras[i]; l.color.set(q.cor); l.intensity = q.int; l.position.copy(alvo).add(V(...q.de)); l.target.position.copy(alvo); l.target.updateMatrixWorld(); l.updateMatrixWorld(); });
  const vis = filhos().map(c => [c, c.visible]);
  // camada: 'tudo' (padrão), 'ator' (sem itens), 'itens' (o personagem só serve para medir as mãos)
  const assunto = c => (h && c === h.g && cfg.camada !== 'itens') || (soltos.includes(c) && cfg.camada !== 'ator') || (cfg.zumbiAssunto && ZUMBIS.some(z => z.g === c));
  if (cfg.camada === 'itens' && h) h.g.visible = false;
  if (cfg.camada === 'ator') soltos.forEach(o => { o.visible = false; });
  if (cfg.mundo === false) for (const c of filhos()) if (!assunto(c)) c.visible = false;
  renderer.render(scene, camP);   // sem syncAll aqui: ele desfaria o cotovelo dobrado
  const out = { img: cv.toDataURL('image/png'), maos: maos && Object.fromEntries(Object.entries(maos).map(([k, v]) => [k, projeta(v)])) };
  if (cfg.matte) {
    // recorte: a mesma cena crua (sem pós) sobre preto e sobre branco; alfa = 1 - (branco - preto)
    const soAssunto = filhos().map(c => [c, c.visible]);
    for (const c of filhos()) if (!assunto(c)) c.visible = false;
    renderer.getClearColor(CLARO); const a0 = renderer.getClearAlpha();
    const tira = cor => { renderer.setRenderTarget(null); renderer.setClearColor(cor, 1); renderer.clear(); LOOK.original(scene, camP); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(cv, 0, 0); return x.getImageData(0, 0, W, H); };
    const pre = tira(0x000000), bra = tira(0xffffff);
    renderer.setClearColor(CLARO, a0);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), D = x.createImageData(W, H);
    for (let i = 0; i < D.data.length; i += 4) { const d = (bra.data[i] - pre.data[i] + bra.data[i + 1] - pre.data[i + 1] + bra.data[i + 2] - pre.data[i + 2]) / 3; D.data[i] = D.data[i + 1] = D.data[i + 2] = 255; D.data[i + 3] = Math.max(0, Math.min(255, 255 - d)); }
    x.putImageData(D, 0, 0); out.matte = c.toDataURL('image/png');
    for (const [o, v] of soAssunto) o.visible = v;
  }
  if (cfg.mascara != null) {   // onde o item N aparece de verdade (mão na frente desconta): para o tom da arte só nele
    const alvoI = soltos[cfg.mascara], ver = filhos().map(c => [c, c.visible]), troca = [];
    for (const c of filhos()) if (!assunto(c)) c.visible = false;
    const branco = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, fog: false }), preto = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, fog: false });
    const pinta = (raiz, mat) => raiz.traverse(o => { if (o.isMesh) { troca.push([o, o.material]); o.material = mat; } });
    if (h) pinta(h.g, preto); for (const o of soltos) pinta(o, o === alvoI ? branco : preto);
    renderer.getClearColor(CLARO); const a0 = renderer.getClearAlpha();
    renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1); renderer.clear(); LOOK.original(scene, camP);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(cv, 0, 0);
    const D = x.getImageData(0, 0, W, H); for (let i = 0; i < D.data.length; i += 4) { D.data[i + 3] = D.data[i]; D.data[i] = D.data[i + 1] = D.data[i + 2] = 255; }
    x.putImageData(D, 0, 0); out.mascara = c.toDataURL('image/png');
    renderer.setClearColor(CLARO, a0); for (const [o, m] of troca) o.material = m; for (const [o, v] of ver) o.visible = v;
  }
  if (cfg.olhos != null) {   // só os olhos acesos (mesma pose): para o brilho na arte
    const z = ZUMBIS[cfg.olhos], ver = filhos().map(c => [c, c.visible]), troca = [];
    for (const c of filhos()) if (c !== z.g) c.visible = false;
    const preto = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, fog: false }), aceso = new THREE.MeshBasicMaterial({ map: z.olhosTex, side: THREE.FrontSide, fog: false });
    z.g.traverse(o => { if (o.isMesh) { troca.push([o, o.material]); o.material = o === z.pz.meshes.body ? aceso : preto; } });
    renderer.getClearColor(CLARO); const a0 = renderer.getClearAlpha(); renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 1); renderer.clear(); LOOK.original(scene, camP);
    out.olhos = cv.toDataURL('image/png'); renderer.setClearColor(CLARO, a0); for (const [o, m] of troca) o.material = m; for (const [o, v] of ver) o.visible = v;
  }
  for (const [o, v] of vis) o.visible = v;
  return out;
};
// padrão de capas ("braço só dobra o cotovelo; quem gira é o item, nunca a mão"): sobe os antebraços depois do clipe, sem tocar no pulso
function dobra(h, ang) {
  const eixo = V(1, 0, 0).applyQuaternion(h.g.quaternion), giro = new THREE.Quaternion().setFromAxisAngle(eixo, -ang), p = new THREE.Quaternion();
  for (const lado of ['R', 'L']) { const b = h.pz.bones['Bip01_' + lado + '_Forearm']; b.parent.matrixWorld.decompose(new THREE.Vector3(), p, new THREE.Vector3());
    b.quaternion.premultiply(p.clone().invert().multiply(giro).multiply(p));
    b.traverse(o => { o.updateMatrix(); o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix); }); }   // o pz.js escreve matrixWorld à mão: refaz só o antebraço e a mão
}
// SUSTO DA CAPA: rosto pintado em alta (2048) na textura do próprio personagem, no atlas de 256 do jogo (olhos em 128±6,1 × 34; boca em 47).
// Só o rosto muda: pele, cabelo e traços são os do jogo (pedido do Bruno, 25/12: olhos arregalados, sobrancelha erguida por dentro, queixo caído).
function susto(h, o = {}) {
  const m = h.pz.meshes.body.material, orig = h.pz.rostoOrig || (h.pz.rostoOrig = m.map), S = 2048, s = S / 256, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(orig.image, 0, 0, S, S);
  const med = (x0, x1, y0, y1, q) => { const D = x.getImageData(x0 * s, y0 * s, (x1 - x0) * s, (y1 - y0) * s).data, l = []; for (let i = 0; i < D.length; i += 16) l.push([D[i], D[i + 1], D[i + 2]]); l.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]); return l[Math.floor((l.length - 1) * q)]; };
  const pele = med(118, 138, 37.5, 40.5, .5), labio = med(124, 132, 46, 48.5, .08), pelo = med(116, 126, 30, 32.5, .06);
  const cor = (rgb, k = 1, a = 1) => `rgba(${rgb.map(v => Math.round(Math.max(0, Math.min(255, v * k)))).join(',')},${a})`;
  const apaga = (x0, x1, y0, y1) => { const X = Math.round(x0 * s), Y = Math.round(y0 * s), w = Math.round((x1 - x0) * s), hh = Math.round((y1 - y0) * s), D = x.getImageData(X, Y, w, hh), d = D.data;
    for (let i = 0; i < w; i++) { const a = i * 4, b = ((hh - 1) * w + i) * 4, ca = [d[a], d[a + 1], d[a + 2]], cb = [d[b], d[b + 1], d[b + 2]], f = Math.min(1, (Math.min(i, w - 1 - i) + 1) / (s * 1.2));
      for (let j = 1; j < hh - 1; j++) { const p = (j * w + i) * 4, k = j / (hh - 1); for (let q = 0; q < 3; q++) d[p + q] += (ca[q] + (cb[q] - ca[q]) * k - d[p + q]) * f; } }
    x.putImageData(D, X, Y); };
  apaga(113, 127, 28.4, 37); apaga(129, 143, 28.4, 37); apaga(121.5, 134.5, 44.8, 50.2);
  x.save(); x.scale(s, s); x.lineCap = 'round'; x.lineJoin = 'round';
  const traco = (larg, estilo, f) => { x.lineWidth = larg; x.strokeStyle = estilo; x.beginPath(); f(); x.stroke(); };
  const mancha = (cx, cy, rx, ry, c0) => { x.save(); x.translate(cx, cy); x.scale(rx, ry); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, c0); g.addColorStop(1, c0.replace(/[\d.]+\)$/, '0)')); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore(); };
  const lx = o.olharX ?? -1, ly = o.olharY ?? .2;
  for (const d of [-1, 1]) { const cx = 128 + d * 6.1, cy = 34.1, rx = 3.55, ry = o.ry || 2.85;
    x.fillStyle = '#fbf7f0'; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill();                    // branco aparente
    x.save(); x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.clip();
    const g = x.createLinearGradient(0, cy - ry, 0, cy); g.addColorStop(0, 'rgba(110,70,60,.42)'); g.addColorStop(1, 'rgba(110,70,60,0)'); x.fillStyle = g; x.fillRect(cx - rx, cy - ry, rx * 2, ry);
    const px = cx + lx - d * (o.nariz ?? .9), py = cy + ly;
    x.fillStyle = '#3c2414'; x.beginPath(); x.arc(px, py, 1.3, 0, 7); x.fill(); traco(.28, '#140a05', () => x.arc(px, py, 1.3, 0, 7));
    x.fillStyle = '#060302'; x.beginPath(); x.arc(px, py, .68, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(px - .45, py - .52, .36, 0, 7); x.fill(); x.restore();
    traco(.95, cor(pelo, .55), () => x.ellipse(cx, cy, rx + .12, ry + .12, 0, Math.PI * 1.02, Math.PI * 1.98));   // pálpebra de cima
    traco(.34, cor(pele, .5, .9), () => x.ellipse(cx, cy, rx + .1, ry + .1, 0, .08, Math.PI - .08));
    // sobrancelha arqueada, a ponta de dentro lá em cima
    const X = u => 128 + d * u; x.fillStyle = cor(pelo, .8); x.beginPath(); x.moveTo(X(1.8), 25.3); x.bezierCurveTo(X(5), 25.1, X(8.8), 27, X(11.6), 30.6);
    x.bezierCurveTo(X(8.6), 28.8, X(5.2), 27.5, X(2), 27.9); x.closePath(); x.fill(); }
  // boca aberta, orgânica: lábio de cima arqueado (um lado mais alto: nojo), cantos para baixo, queixo caído
  const K = o.queixo || 0, E = [122.3, 48.7], D = [133.7, 47.9];
  const cima = () => { x.moveTo(E[0], E[1]); x.bezierCurveTo(123, 46.2, 125, 44.9, 126.6, 45.3); x.quadraticCurveTo(128, 46, 129.4, 45.1); x.bezierCurveTo(131.2, 44.3, 133.1, 45.6, D[0], D[1]); };
  const boca = () => { x.beginPath(); cima(); x.bezierCurveTo(134.1, 51.4 + K, 131.2, 53.7 + K, 128, 53.7 + K); x.bezierCurveTo(124.8, 53.8 + K, 121.9, 51.8 + K, E[0], E[1]); x.closePath(); };
  mancha(128, 55.4 + K, 4.6, 1.5, cor(pele, .72, .5));   // só a sombra suave sob o lábio
  boca(); const gb = x.createLinearGradient(0, 45, 0, 54 + K); gb.addColorStop(0, '#190403'); gb.addColorStop(.6, '#3a0c09'); gb.addColorStop(1, '#5c1a14'); x.fillStyle = gb; x.fill();
  x.save(); boca(); x.clip();
  x.fillStyle = '#c2474d'; x.beginPath(); x.ellipse(128, 53 + K, 4.2, 2.6, 0, 0, 7); x.fill(); traco(.4, '#8c2730', () => { x.moveTo(128, 50.9 + K); x.lineTo(128, 54 + K); });   // língua
  x.fillStyle = 'rgba(255,170,170,.35)'; x.beginPath(); x.ellipse(126.6, 51.6 + K, 1.5, .55, -.2, 0, 7); x.fill();
  x.fillStyle = '#f4ecd8'; x.beginPath(); cima(); x.lineTo(D[0], D[1] - .2); x.bezierCurveTo(132.6, 47.3, 130.6, 46.6, 129.4, 47.1); x.quadraticCurveTo(128, 47.7, 126.6, 47.2); x.bezierCurveTo(125.2, 46.9, 123.6, 47.6, E[0], E[1] + .2); x.closePath(); x.fill();   // dentes de cima
  for (const u of [125.1, 126.6, 128, 129.4, 130.9]) traco(.16, 'rgba(120,100,80,.75)', () => { x.moveTo(u, 45.2); x.lineTo(u, 47.5); });
  x.restore();
  traco(.75, cor(labio, 1.05), () => cima());                                                                    // lábios
  traco(1.15, cor(labio, 1.12), () => { x.moveTo(D[0], D[1]); x.bezierCurveTo(134.1, 51.4 + K, 131.2, 53.7 + K, 128, 53.7 + K); x.bezierCurveTo(124.8, 53.8 + K, 121.9, 51.8 + K, E[0], E[1]); });
  x.restore();
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.needsUpdate = true;
  m.map = t; if (m.emissiveMap) m.emissiveMap = t; m.needsUpdate = true;
}
// levanta (ang > 0) o rosto para a câmera quando o clipe olha para baixo
function cabeca(h, ang) {
  const eixo = V(1, 0, 0).applyQuaternion(h.g.quaternion), giro = new THREE.Quaternion().setFromAxisAngle(eixo, -ang), p = new THREE.Quaternion(), b = h.pz.bones['Bip01_Head'];
  b.parent.matrixWorld.decompose(new THREE.Vector3(), p, new THREE.Vector3()); b.quaternion.premultiply(p.clone().invert().multiply(giro).multiply(p));
  b.traverse(o => { o.updateMatrix(); o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix); });
}
function projeta(v) { const p = v.clone().project(camP); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; }
window.__clipesZ = () => Object.fromEntries(Object.entries(PZ.MODELS.clips).filter(([k]) => k.startsWith('z_')).map(([k, v]) => [k, v.n]));
window.__pele = i => { const im = ZUMBIS[i].pz.meshes.body.material.map.image, c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, 1024, 1024); return c.toDataURL('image/png'); };
window.__clipes = () => Object.fromEntries(Object.entries(PZ.MODELS.clips).filter(([k]) => k.startsWith('s_')).map(([k, v]) => [k, v.n]));
window.__pronto = true;
