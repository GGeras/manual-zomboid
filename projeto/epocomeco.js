// CURTA "O começo" (v2, 13/12) — dois amigos em casa, de noite, vendo a notícia de um vírus. MUNDO + câmeras; tempos, falas e look: epocomeco.plano.json.
// Cenário: Sandbox da Central "O começo" (assets/sandbox/ocomeco.cena.json) montado por cena.js. Personagens: PZ.PERSONAGENS.bruno / .geras.
// Linha do tempo em segundos do VÍDEO (tt = f / 30); decupagem em roteiros/curta-o-comeco.md. Planta (cena): sala x 4,5–9,5, cozinha x 9,5–15,5, porta x 9,5 / z 11,5–12,5 (paredes no meio-ladrilho).
import { THREE, PZ, scene, hemi, sun, pose, S, Z, livre, camP, U } from './engine.js';
import { run } from './ep3d.js';
import { montarSandbox, PISOS } from './cena.js';
import { WALL_H } from './tiles.js';
import { filtros3d } from './filtros3d.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ler = url => new Promise((ok, erro) => { const r = new XMLHttpRequest(); r.onload = () => ok(JSON.parse(r.responseText)); r.onerror = erro; r.open('GET', url); r.send(); });
const q = new URLSearchParams(location.search);
const lerBin = url => new Promise((ok, erro) => { const r = new XMLHttpRequest(); r.responseType = 'arraybuffer'; r.onload = () => r.response ? ok(r.response) : erro(); r.onerror = erro; r.open('GET', url); r.send(); });

// ---------- cenário (Sandbox) ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const cena = await ler('./assets/sandbox/ocomeco.cena.json'); cena.camera = { pos: [10, 8, 25], alvo: [10, 0, 10], fov: 50 };   // com "take": móveis em 3D e paredes com espessura
const X0 = 500, Z0 = 500, W = (i, j, y = 0) => V(X0 + .5 + i, y, Z0 + .5 + j);   // coordenada da cena → mundo
const SB = await montarSandbox(cena, catalogo, { x: X0, z: Z0 });
S.g.visible = false; Z.forEach(z => { z.g.visible = false; });
// TETO de madeira (Bruno 14/12: "não fica só preto"): o piso de madeira do jogo (floors_interior_tilesandwood_01_42) na altura da parede,
// só sobre os ladrilhos da casa; visto de baixo (dois lados), recebe a luz da TV e da cozinha e não faz sombra
const N_ANTES_TETO = SB.C.G.children.length;
{ const casa = new Set(cena.pisos.filter(p => p.tex !== 'grama').map(p => p.x + ',' + p.z)), xs = [...casa].map(c => +c.split(',')[0]), zs = [...casa].map(c => +c.split(',')[1]);
  SB.C.chao(PISOS.madeira, Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs), { pula: (i, j) => !casa.has(i + ',' + j), y: WALL_H - .01, encaixe: true }); }
const TETO = SB.C.G.children.slice(N_ANTES_TETO);
// luz de verdade: o sprite do jogo vira material com luz (a TV e a cozinha iluminam)
{ const troca = new Map(); SB.C.G.traverse(m => { if (!m.isMesh || !m.material || m.material.type !== 'MeshBasicMaterial' || !m.material.map) return;
    let n = troca.get(m.material); if (!n) { const b = m.material; n = new THREE.MeshLambertMaterial({ map: b.map, transparent: b.transparent, alphaTest: b.alphaTest, side: b.side, depthWrite: b.depthWrite }); troca.set(b, n); }
    m.material = n; m.receiveShadow = true; }); }
TETO.forEach(m => { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; m.material.color?.set('#8a6a4a'); m.castShadow = false; m.receiveShadow = false; m.renderOrder = 0; });

// ---------- luz da noite: ambiente fraco SEMPRE (nada fica apagado), TV na sala, lâmpada na cozinha ----------
if (scene.fog) { scene.fog.color.set('#020205'); scene.fog.near = 60; scene.fog.far = 220; } scene.background = new THREE.Color('#020205');
hemi.color.set('#34446c'); hemi.groundColor.set('#181a26'); hemi.intensity = .5; sun.intensity = .1; sun.color.set('#5a70a8');
const LUZ_TV = new THREE.PointLight('#8fb8ff', 0, 9, 1.5); LUZ_TV.position.copy(W(6.9, 14.35, 1.0)); scene.add(LUZ_TV);
const LUZ_COZ = new THREE.PointLight('#ffcf8a', 11, 7.5, 1.5); LUZ_COZ.position.copy(W(12.6, 12.0, 2.35)); scene.add(LUZ_COZ);
const LUZ_ROSTO = new THREE.PointLight('#7f9fe0', 0, 2.2, 2); LUZ_ROSTO.position.copy(W(7.3, 15.2, 1.0)); scene.add(LUZ_ROSTO);   // reflexo da TV no rosto do Bruno (close do início)

// ---------- TV: imagem de telejornal SEM texto (só som); apaga 2 s; volta em chuvisco com AVISO vermelho ----------
const TVC = document.createElement('canvas'); TVC.width = 256; TVC.height = 192; const TX = TVC.getContext('2d');
// TV "Premium Technologies" (o móvel da Sandbox), modelada em 3D de verdade a partir da referência do jogo (Bruno 13/12: a malha do jogo
// tem 26 triângulos e fica uma caixa): gabinete cinza de cantos arredondados, tubo afunilado atrás com ventilação, moldura escura funda,
// vidro curvo de tubo com a imagem DENTRO dele, painel de baixo com alto-falante, botões, LED e pezinhos. Ocupa a caixa do sprite (.91 × .64).
const TVW = .91, TVH = .64, TVD = .13;                                  // frente do gabinete (o tubo vai mais para trás)
const SW = .66, SH = .44, SX = -.05, SY = .40;                           // vidro: largura, altura, centro x (puxado à esquerda, botões à direita), centro y
const SC = document.createElement('canvas'), SE = document.createElement('canvas'); SC.width = SE.width = 640; SC.height = SE.height = 440;
const SCX = SC.getContext('2d'), SEX = SE.getContext('2d');
const SCT = new THREE.CanvasTexture(SC), SET = new THREE.CanvasTexture(SE); SCT.colorSpace = SET.colorSpace = THREE.SRGBColorSpace; SCT.anisotropy = SET.anisotropy = 8;
function frenteTV(e) {   // e: 'noticia' | 'aviso' | 'off' — desenha o vidro (cor) e o brilho próprio (só aceso)
  const w = SC.width, h = SC.height;
  if (e === 'off') { SCX.fillStyle = '#101314'; SCX.fillRect(0, 0, w, h); } else { SCX.imageSmoothingEnabled = true; SCX.imageSmoothingQuality = 'high'; SCX.drawImage(TVC, 0, 0, w, h); }
  const v = SCX.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, w * .62); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
  SCX.fillStyle = v; SCX.fillRect(0, 0, w, h);
  SEX.drawImage(SC, 0, 0); if (e === 'off') { SEX.fillStyle = '#000'; SEX.fillRect(0, 0, w, h); }
  const rf = SCX.createLinearGradient(0, 0, w * .5, h * .75); rf.addColorStop(0, 'rgba(255,255,255,.18)'); rf.addColorStop(.5, 'rgba(255,255,255,.04)'); rf.addColorStop(.51, 'rgba(255,255,255,0)');
  SCX.fillStyle = rf; SCX.fillRect(0, 0, w, h);   // reflexo do vidro (só na cor: aparece também com a TV apagada)
  SCT.needsUpdate = SET.needsUpdate = true; }
const retArred = (w, h, r, cx = 0, cy = 0, s = new THREE.Shape()) => { const x = cx - w / 2, y = cy - h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
const furo = (w, h, r, cx, cy) => retArred(w, h, r, cx, cy, new THREE.Path());
const extruda = (sh, d, bev = 0) => new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 3, curveSegments: 10 });
const TV = new THREE.Group(); {
  const cinza = new THREE.MeshPhongMaterial({ color: '#6c6e74', shininess: 26, specular: '#1c1c20' });
  const cinzaEsc = new THREE.MeshPhongMaterial({ color: '#54565c', shininess: 16, specular: '#151518' });
  const preto = new THREE.MeshPhongMaterial({ color: '#141416', shininess: 50, specular: '#2a2a2e' });
  const prata = new THREE.MeshPhongMaterial({ color: '#c4c6cc', shininess: 80, specular: '#77777c' });
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; TV.add(m); return m; };
  // gabinete da frente: placa arredondada com o furo do vidro (a frente fica em z = 0, o resto vai para −z)
  const b = .012, fr = retArred(TVW - 2 * b, TVH - 2 * b, .045, 0, TVH / 2); fr.holes.push(furo(SW + .05, SH + .05, .05, SX, SY));
  add(extruda(fr, TVD - 2 * b, b), cinza, 0, 0, -TVD + b);
  // moldura funda escura: túnel do furo até o vidro (a borda do vidro fica 3 cm para dentro)
  const tun = retArred(SW + .05, SH + .05, .05, SX, SY); tun.holes.push(furo(SW, SH, .04, SX, SY)); add(extruda(tun, .03), preto, 0, 0, -.032);
  // vidro curvo do tubo (abaulado no meio), com a imagem desenhada nele
  const vg = new THREE.PlaneGeometry(SW, SH, 24, 16), pv = vg.attributes.position;
  for (let i = 0; i < pv.count; i++) { const u = pv.getX(i) / (SW / 2), w = pv.getY(i) / (SH / 2); pv.setZ(i, .022 * (1 - u * u) * (1 - w * w)); }
  vg.computeVertexNormals();
  const vidro = add(vg, new THREE.MeshPhongMaterial({ map: SCT, emissive: '#ffffff', emissiveMap: SET, emissiveIntensity: 1.1, shininess: 60, specular: '#0a0a0c' }), SX, SY, -.03);
  vidro.castShadow = false;
  // tubo atrás: afunila do tamanho do gabinete até um bloco menor (alto, como nas TVs de tubo do jogo)
  const tubo = new THREE.BoxGeometry(1, 1, 1), pt = tubo.attributes.position;
  for (let i = 0; i < pt.count; i++) { const tras = pt.getZ(i) < 0, x = pt.getX(i), y = pt.getY(i);
    pt.setXYZ(i, x * (tras ? .54 : .86), (y + .5) * (tras ? .44 : .58) + (tras ? .03 : .03), tras ? -.42 : -TVD + .005); }
  tubo.computeVertexNormals(); add(tubo, cinzaEsc, 0, 0, 0);
  for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(.34, .012, .006), preto, 0, .38 - i * .035, -.422);   // ventilação na traseira do tubo
  add(new THREE.BoxGeometry(.12, .07, .004), prata, .1, .1, -.422);   // etiqueta da traseira
  // painel de baixo: alto-falante (grade), botões, LED e plaqueta da marca
  const pyB = .085, gr = retArred(.3, .07, .012, -.12, pyB); add(extruda(gr, .006), preto, 0, 0, -.003);
  for (let i = 0; i < 14; i++) add(new THREE.BoxGeometry(.006, .052, .004), cinzaEsc, -.255 + i * .0205, pyB, .004);
  add(new THREE.BoxGeometry(.11, .018, .006), prata, -.12, .155, .001);                                                       // plaqueta da marca
  const bot = new THREE.CylinderGeometry(.018, .02, .02, 20).rotateX(Math.PI / 2);
  add(bot, preto, .23, pyB, .006); add(bot, preto, .29, pyB, .006);                                                           // botões de volume e canal
  add(new THREE.BoxGeometry(.045, .022, .012), prata, .36, pyB, .004);                                                       // botão de ligar
  const led = add(new THREE.SphereGeometry(.006, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff3020' }), .36, .125, .002); TV.userData.led = led;
  // coluna de controles à direita do vidro (frisos) e pezinhos
  for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(.07, .006, .004), cinzaEsc, .355, .33 + i * .04, .001);
  for (const x of [-.38, .38]) for (const z of [-.04, -.38]) add(new THREE.BoxGeometry(.06, .02, .05), preto, x * (z < -.1 ? .62 : 1), -.01, z);
  // no lugar da caixa do sprite (moveis3d: .91 × .64 × .28, base em y .34 + .78 − .32, frente a z 13,16 + .14), sem girar: a frente olha o sofá (+z)
  TV.position.set(W(6.91, 0).x, .34 + .78 - .32 + .02, W(0, 13.16).z + .14); scene.add(TV); }
let caixaTV = null;   // a caixa do sprite chega depois (móvel 3D carrega sozinho): some no primeiro quadro em que existir
function escondeCaixaTV() { if (caixaTV) return; SB.C.G.traverse(o => { const p = o.geometry?.parameters;
  if (o.isMesh && o.geometry.type === 'BoxGeometry' && Math.abs(p.width - .91) < .01 && Math.abs(p.height - .64) < .01 && Math.abs(p.depth - .28) < .01) { o.visible = false; caixaTV = o; } }); }
const TELA = new THREE.Object3D(); TELA.position.set(SX, SY, 0); TV.add(TELA);   // centro do vidro (foco da câmera "tv")
const T_OFF = [57.3, 59.3], T_DESL = 73.9, DESL_D = .35;   // a TV apaga por 2 s; no fim desliga de vez (o tubo fecha numa linha)
const tvEstado = tt => (tt >= T_OFF[0] && tt < T_OFF[1]) || tt >= T_DESL + DESL_D ? 'off' : tt >= T_OFF[1] ? 'aviso' : 'noticia';
function tela(tt) { const e = tvEstado(tt); TX.clearRect(0, 0, 256, 192);
  if (e === 'off') { TX.fillStyle = '#020204'; TX.fillRect(0, 0, 256, 192); }
  else if (e === 'noticia') { // estúdio de telejornal sem letras: fundo azul, apresentadora em silhueta, faixa inferior vazia; troca de "câmera" a cada ~5 s
    const take = Math.floor((tt + 1) / 5) % 3, g = TX.createLinearGradient(0, 0, 0, 192);
    g.addColorStop(0, take === 1 ? '#2a3f66' : '#1d3a6b'); g.addColorStop(1, '#0c1a38'); TX.fillStyle = g; TX.fillRect(0, 0, 256, 192);
    TX.fillStyle = 'rgba(120,170,255,.18)'; TX.fillRect(take === 2 ? 20 : 150, 30, 80, 60);                   // "telão" do estúdio
    const cx = take === 2 ? 170 : take === 1 ? 128 : 86, k = take === 1 ? 1.35 : 1;                           // apresentadora (cabeça e ombros)
    TX.fillStyle = '#0a1224'; TX.beginPath(); TX.ellipse(cx, 150 - 60 * k, 17 * k, 21 * k, 0, 0, 7); TX.fill();
    TX.beginPath(); TX.ellipse(cx, 150 + 8 * k, 46 * k, 40 * k, 0, Math.PI, 0); TX.fill();
    TX.fillStyle = '#b3261e'; TX.fillRect(0, 152, 256, 22); TX.fillStyle = '#e9eef8'; TX.fillRect(0, 174, 256, 6);   // faixa do plantão (sem texto)
    TX.fillStyle = 'rgba(160,200,255,.10)'; TX.fillRect(0, (tt * 40) % 230 - 20, 256, 14);
    TX.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < 192; y += 4) TX.fillRect(0, y, 256, 1); }
  else { // aviso: chuvisco de TV fora do ar (ruído cinza que muda a cada quadro) com AVISO em vermelho
    const im = TX.createImageData(256, 192), d = im.data; let r = (Math.floor(tt * 30) * 9301 + 49297) % 233280;
    for (let i = 0; i < d.length; i += 4) { r = (r * 9301 + 49297) % 233280; const v = 55 + (r / 233280) * 150; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    TX.putImageData(im, 0, 0);
    TX.font = 'bold 56px Consolas, "Lucida Console", monospace'; TX.textAlign = 'center'; TX.textBaseline = 'middle';
    TX.fillStyle = 'rgba(0,0,0,.35)'; TX.fillText('AVISO', 130, 100); TX.fillStyle = '#e01414'; TX.fillText('AVISO', 128, 96); }
  if (e === 'aviso' && tt >= T_DESL) { const k = (tt - T_DESL) / DESL_D, c = document.createElement('canvas'); c.width = 256; c.height = 192; c.getContext('2d').drawImage(TVC, 0, 0);
    const hh = Math.max(2, 192 * (1 - sm(k / .6))), ww = 256 * (1 - sm((k - .55) / .45)) + 4;   // desligar de tubo: a imagem achata numa linha clara e some num ponto
    TX.fillStyle = '#020204'; TX.fillRect(0, 0, 256, 192); TX.filter = `brightness(${1 + 2 * k})`; TX.drawImage(c, 128 - ww / 2, 96 - hh / 2, ww, hh); TX.filter = 'none'; }
  frenteTV(e); escondeCaixaTV(); TV.userData.led.material.color.set(e === 'off' ? '#3a0c08' : '#ff3020');
  // luz da sala: fria e mais dura conforme a notícia piora; vermelha e pulsando no aviso; com a TV apagada fica só o ambiente fraco
  const esc = clamp((tt - 7) / 16), tremida = .85 + .15 * Math.sin(tt * 23) * Math.sin(tt * 7.3);
  if (e === 'off') LUZ_TV.intensity = 0;
  else if (e === 'noticia') { LUZ_TV.color.set('#8fb8ff'); LUZ_TV.intensity = (9 + 7 * esc) * tremida; }
  else { LUZ_TV.color.set('#ff2c1c'); LUZ_TV.intensity = (14 + 8 * Math.sin((tt - T_OFF[1]) * 9)) * (1 - clamp((tt - T_DESL) / DESL_D)); }
  LUZ_ROSTO.intensity = tt < 6.4 ? 4.5 * tremida : 0; }

// ---------- objetos do jogo por código: fatias de pizza na mesa (Geras pega a do canto) ----------
await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default);
const fatia = () => { const o = PZ.itemModel('pizzaslice_ground', 'pizzaslice_ground', 1.94 * .55); scene.add(o); return o; };
const MESA_Y = .8, FAT = [[12.1, 12.5], [11.7, 11.4], [11.55, 11.95]].map(([i, j], k) => { const o = fatia(); o.position.copy(W(i, j, MESA_Y)); o.rotation.y = 1.9 + k * 1.9; return o; });
const NA_MAO = FAT[0], SOLTA_EM = W(12.2, 12.35, MESA_Y);   // pega no canto da mesa; depois de morder, solta mais para dentro

// ---------- fala: a cabeça de quem fala segue a própria voz (envelope do áudio da fala, 30 por segundo) ----------
function envelope(buf) { const dv = new DataView(buf); let p = 12, ch = 1, bits = 16, ini = 0, tam = 0, sr = 22050;
  while (p + 8 <= dv.byteLength) { const id = String.fromCharCode(...new Uint8Array(buf, p, 4)), n = dv.getUint32(p + 4, true);
    if (id === 'fmt ') { ch = dv.getUint16(p + 10, true); sr = dv.getUint32(p + 12, true); bits = dv.getUint16(p + 22, true); } if (id === 'data') { ini = p + 8; tam = n; break; } p += 8 + n + (n & 1); }
  const por = Math.round(sr / 30), amostras = Math.floor(tam / (bits / 8) / ch), e = [];
  for (let k = 0; k * por < amostras; k++) { let s = 0, c = 0; for (let i = k * por; i < Math.min(amostras, (k + 1) * por); i += 4) { const v = dv.getInt16(ini + i * ch * 2, true) / 32768; s += v * v; c++; } e.push(Math.sqrt(s / Math.max(c, 1))); }
  const mx = Math.max(...e, 1e-6); return e.map(v => v / mx); }
const ENV = {}; await Promise.all(window.PLANO.falas.map(fl => lerBin(`./out/ocomeco-voz/${fl.id}.wav`).then(b => { ENV[fl.id] = envelope(b); }, () => {})));
let VT = 0;   // segundo do VÍDEO (as falas são marcadas nele; as ações, em tempo de cena)
function falaCabeca(quem) { const tt = VT; let a = 0;   // ênfase: a cabeça desce nos picos da voz (energia acima da média recente) e balança devagar enquanto fala
  for (const fl of window.PLANO.falas) { const e = ENV[fl.id]; if (fl.voz !== quem || !e) continue; const k = Math.floor((tt - fl.t) * 30); if (k < 0 || k >= e.length) continue;
    let lento = 0; for (let i = Math.max(0, k - 12); i <= k; i++) lento += e[i] / (Math.min(k, 12) + 1);
    const at = Math.min(1, (k / 8), (e.length - k) / 8); a += at * (.11 * Math.max(0, e[k] - lento) + .025 * lento * Math.sin(tt * 2.1)); }
  return a; }

// ---------- personagens ----------
const BR = PZ.humanPZ(PZ.PERSONAGENS.bruno, scene), GE = PZ.humanPZ(PZ.PERSONAGENS.geras, scene);
[BR, GE].forEach(h => { h.g.traverse(m => { if (m.isMesh && m.material && m.material.emissiveMap) { m.material = m.material.clone(); m.material.emissiveIntensity = .02; } }); if (h.bat) h.bat.visible = false; if (h.hammer) h.hammer.visible = false; });

// pálpebras PINTADAS na textura do rosto (o rosto do jogo tem os olhos pintados): a pálpebra desce dentro do olho, na pele, por baixo da lente dos óculos
// (antes era uma placa na frente do rosto, que atravessava a armação nas bordas). 5 níveis (aberto → fechado), troca de textura; 1 = fechado.
// Olhos na textura do corpo (1024): x 478–506 e 518–546, abertura y 131–145 (pupila ~138); a pele vem da linha logo abaixo do olho.
function palpebras(h) { const ms = []; h.pz.meshes.body.traverse?.(o => o.isMesh && ms.push(o)); if (!ms.length) ms.push(h.pz.meshes.body);
  const mats = [...new Set(ms.flatMap(o => Array.isArray(o.material) ? o.material : [o.material]))], base = mats[0].map, src = base.image, k = src.width / 1024;
  const g0 = src.getContext('2d'), OLHOS = [[477, 507], [517, 547]], Y0 = 130, Y1 = 146;
  const niveis = [0, .3, .55, .8, 1].map(v => { if (!v) return base; const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d'); x.drawImage(src, 0, 0);
    for (const [a, b] of OLHOS) { const meio = (a + b) / 2, meia = (b - a) / 2;
      for (let i = a; i <= b; i++) { const p = g0.getImageData(i * k, 149 * k, 1, 1).data, curva = 1 - .35 * ((i - meio) / meia) ** 2, yb = Y0 + v * (Y1 - Y0) * curva;   // borda da pálpebra arredondada
        x.fillStyle = `rgb(${p[0] * .9 | 0},${p[1] * .88 | 0},${p[2] * .86 | 0})`; x.fillRect(i * k, Y0 * k, k, (yb - Y0) * k);
        if (v > .4) { x.fillStyle = `rgba(35,22,14,${.35 + .4 * v})`; x.fillRect(i * k, (yb - 1.2) * k, k, 1.6 * k); } } }   // cílios na borda
    const t = new THREE.CanvasTexture(c); ['colorSpace', 'flipY', 'wrapS', 'wrapT', 'magFilter', 'minFilter', 'anisotropy', 'generateMipmaps'].forEach(p => { t[p] = base[p]; }); t.needsUpdate = true; return t; });   // textura nova (clone() divide a mesma imagem)
  let atual = 0; return v => { const n = Math.round(clamp(v) * 4); if (n === atual) return; atual = n; mats.forEach(m => { m.map = niveis[n]; if (m.emissiveMap === base || (m.emissiveMap && m.emissiveMap.image === src)) m.emissiveMap = niveis[n]; }); }; }
const FECHA_BR = palpebras(BR), FECHA_GE = palpebras(GE);
const piscaGeras = tt => Math.max(...[24.6, 29.4, 37.2, 43.8, 47.5, 54.0, 62.6, 66.0, 70.3, 73.9].map(t0 => piscada(tt, t0, .28)));   // piscadas normais, rápidas
// Bruno: olhos fechados; abre devagar (0,8–1,6 s) e pisca devagar 3 vezes, 1,5 s de intervalo (2,6 · 4,1 · 5,6 s); no AVISO arregala (sem piscar)
const piscada = (tt, t0, d = .9) => { const k = (tt - t0) / d; return k < 0 || k > 1 ? 0 : k < .33 ? sm(k / .33) : k < .5 ? 1 : 1 - sm((k - .5) / .5); };
const fechadoBruno = tt => tt < .8 ? 1 : tt < 1.6 ? 1 - sm((tt - .8) / .8) : Math.max(piscada(tt, 2.6), piscada(tt, 4.1), piscada(tt, 5.6),
  piscada(tt, 13.2, .3), piscada(tt, 19.8, .3), piscada(tt, 33.5, .3), piscada(tt, 45, .3), piscada(tt, 52.4, .3), .55 * clamp(1 - Math.abs(tt - 55.2) / .9),
  piscada(tt, 58.0, .25), piscada(tt, 61.3, .22), piscada(tt, 66.1, .25), piscada(tt, 70.4, .22), piscada(tt, 73.3, .25));   // na tensão pisca mais rápido   // .55 no bocejo

// ---------- Bruno: deitado → senta → assiste; chama o Geras (vira a cabeça para a cozinha); boceja; AVISO: inclina; no fim olha o Geras ----------
const SOFA = { x: 7.0, z: 16.05 }, ALT_SOFA = .43, DESLIZA = q.get('desl') != null ? +q.get('desl') : .2;
const RYB = Math.PI, RYL = 4.712, GIRO = 1.571;   // sentado olha a TV (−z); deitado, a cabeça fica a oeste
const COZ = q.get('coz') != null ? +q.get('coz') : -.75, OLHA_GE = q.get('fo') != null ? +q.get('fo') : -1.05;   // virar para a direita dele (cozinha / Geras): negativo
const janela = (tt, a, b, ent = .6, sai = .6) => Math.min(sm((tt - a) / ent), 1 - sm((tt - b) / sai));   // 0→1 em a, 1→0 em b
function bruno(tt) { const lev = sm((tt - 6.6) / 2.0), fr = tt * 30 * .3;
  const boc = tt > 53.6 && tt < 56.6 ? ['s_yawn', (tt - 53.6) * 30 * .95, false] : null;   // bocejo (tronco), sentado
  const clip = lev <= 0 ? ['s_asleep', fr, true] : ['s_satchair', fr, true, boc, lev < 1 ? ['s_asleep', fr, true, 1 - lev, GIRO] : null];
  // deitado, o corpo (1,6 m) não cabe entre os braços do sofá (1,48 m): desliza para os pés (oeste) e a cabeça sai do braço leste; volta ao sentar
  pose(BR, { x: X0 + .5 + SOFA.x - DESLIZA * (1 - lev), z: Z0 + .5 + SOFA.z, ry: lev <= 0 ? RYL : RYB, clip });
  const chama = janela(tt, 23.0, 34.6, .5, .9), responde = janela(tt, 49.6, 53.2, .5, .8), fim = sm((tt - 68.9) / .7);
  const olhaGe = fim * (1 - sm((tt - T_TV_FIM) / .9));   // FINAL (Bruno 14/12): olha o Geras e volta para a TV; os dois terminam olhando a TV
  BR.vira = COZ * Math.max(chama, responde * .8, olhaGe * OLHA_GE / COZ) + (tt > 9 && tt < 22.5 ? .06 * Math.sin(tt * .7) : 0);
  BR.inclina = .22 * sm((tt - 59.6) / 1.4) * (1 - fim * .5)   // o AVISO puxa o corpo para a frente
    + .07 * sm((tt - 9) / 12) * (1 - sm((tt - 22.4) / .8));      // a notícia piora: vai se curvando para a TV sem perceber
  BR.aceno = falaCabeca('bruno') - .16 * Math.exp(-(((tt - 59.42) / .14) ** 2))   // susto no AVISO: a cabeça vai para trás
    + .05 * (Math.exp(-(((tt - 44.6) / .25) ** 2)) + Math.exp(-(((tt - 47.4) / .25) ** 2)));   // ouvindo o Geras: concorda com a cabeça
  PZ.apoiar(BR, lerp(ALT_SOFA, 0, lev)); }

// ---------- Geras: fogão → (chamado) vira e vai à mesa → pega a fatia, uma mordida, solta → responde virado para a sala → AVISO: trava, sai pela porta → para ao lado do sofá ----------
// caminho a velocidade constante (sem parar em cada ponto), começa e termina suave, e o corpo vira olhando um pouco à frente (curva redonda)
function caminho(pts, t0, t1, tt) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1], T = t1 - t0, r = Math.min(.45, T / 4), v = tot / (T - r);   // rampa de r s no começo e no fim
  const k = clamp(tt - t0, 0, T), s = k < r ? v * k * k / (2 * r) : k > T - r ? tot - v * (T - k) ** 2 / (2 * r) : v * (k - r / 2);
  const em = d => { d = clamp(d, 0, tot); let i = 1; while (i < L.length - 1 && d > L[i]) i++; const u = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; };
  const p = em(s), a = em(Math.min(s + .35, tot)), b = em(Math.max(s - .35, 0));
  return { x: p[0], z: p[1], ry: Math.atan2(a[0] - b[0], a[1] - b[1]), andando: k > 0 && k < T, s }; }
// pés no chão (regra 3D, 15/12): a fase do clipe sai da distância andada ÷ passada medida (m por quadro do clipe; s_walk .068 medido no
// Ferro-velho; s_walkslow medido aqui pela velocidade do pé de apoio: 0,9 da s_walk) — nada de andar no lugar nem deslizar
const PASSO = { s_walk: .068, s_walkslow: .061 };
const angDe = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
const lerpAng = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * t; };
// giro parado (regra 3D, 15/12: nunca girar parado no próprio eixo): os clipes de virar do jogo (Bob_IdleTurn45/90/180 → s_turnNNl/r), como no
// Ferro-velho. Durante o clipe o corpo fica no ângulo de antes mais a sobra (giro pedido − giro do clipe); no fim o clipe já virou e o corpo salta
// junto (na tela não pula). Entra e sai do parado com mistura de ~7 quadros (mix[4] gira o parado junto do giro do clipe)
function giroParado(tt, t0, a, b, dur = .7) { const k = (tt - t0) / dur; if (k < 0 || k >= 1) return null;
  let dl = b - a; while (dl > Math.PI) dl -= 2 * Math.PI; while (dl < -Math.PI) dl += 2 * Math.PI; if (Math.abs(dl) < .5) return null;
  const n = Math.abs(dl) < Math.PI * 3 / 8 ? 45 : Math.abs(dl) < Math.PI * 3 / 4 ? 90 : 180, cd = Math.sign(dl) * n * Math.PI / 180, nome = 's_turn' + n + (dl < 0 ? 'l' : 'r');
  const w = Math.max(1 - sm(k / .3), sm((k - .7) / .3)), s = sm(k);
  return { ry: a + dl * s - cd * s, clip: [nome, k * (PZ.clipLen(nome) - 1), false, null, ['s_idle', tt * 30 * .5, true, w, cd * s]] }; }
const T_TV_FIM = 71.7, TV_FRENTE = [6.95, 13.3];   // final: os dois viram para a TV (frente do aparelho)
// FINAL (Bruno 14/12: "terminar com os dois olhando a TV"): o Geras contorna o braço do sofá e para atrás do Bruno (faixa livre entre o encosto,
// z 16,5, e as cômodas, z 17,8): do lugar da TV os dois ficam um sobre o outro no quadro vertical, olhando para ela
const FOGAO = [13.9, 12.95], MESA = [12.6, 13.05], CANTO = [12.1, 12.5], PORTA = [9.5, 12.0], LADO_SOFA = [8.65, 15.1], CABECA_BR = [7.0, 15.9];
const IDA = [FOGAO, [13.25, 13.2], MESA], T_IDA = [27.7, 29.3];
const SAIDA = [MESA, [12.4, 13.95], [10.9, 13.95], [10.0, 13.0], [9.85, 12.15], [9.05, 12.1], [8.85, 13.3], LADO_SOFA], T_SAI = [63.4, 68.6];   // paredes ficam no meio-ladrilho: porta sala↔cozinha em x 9,5, z 11,5–12,5
const RY_FOGAO = Math.PI / 2, RY_MESA = angDe(MESA, CANTO), RY_SALA = angDe(MESA, PORTA);
const GIROS_GE = [[27.0, RY_FOGAO, angDe(FOGAO, IDA[1])], [T_IDA[1], angDe(IDA[1], MESA), RY_MESA, .4], [39.6, RY_MESA, RY_SALA],
  [T_SAI[1], angDe(SAIDA[6], LADO_SOFA), angDe(LADO_SOFA, CABECA_BR)], [T_TV_FIM + .25, angDe(LADO_SOFA, CABECA_BR), angDe(LADO_SOFA, TV_FRENTE)]];
const T_PEGA = [29.7, 33.0], T_SOLTA = [33.0, 33.8];   // s_eatcan: a mão sobe, morde e desce; depois solta a fatia na mesa
const MAO_NA_FATIA = .55, MAO_LARGA = 3.0;               // segundos dentro do s_eatcan em que a mão alcança a fatia / volta à mesa
// s_eatcan é beber de lata: a mão sobe até a testa (k 1,7–2,3 s). Para a fatia, a mão para na altura da boca (k 1,62: dedos a 21 cm, na mesma
// altura), puxa a mordida ali e desce pelo mesmo caminho
const mordida = k => k < 1.62 ? k : k < 2.4 ? 1.62 - .05 * Math.sin((k - 1.62) / .78 * Math.PI) : Math.max(0, 1.62 - (k - 2.4));
function geras(tt) { let x, z, ry, clip, olhar = 0;
  const idle = ['s_idle', tt * 30 * .5, true], fr = k => Math.min(PZ.clipLen('s_eatcan') - 1, k * 30);
  if (tt < 27.0) { [x, z] = FOGAO; ry = RY_FOGAO; clip = idle; olhar = .5 * janela(tt, 23.2, 26.0, .4, .6); }                        // ouve o "Geras!" e olha para a porta
  else if (tt < T_IDA[0]) { [x, z] = FOGAO; ry = lerpAng(RY_FOGAO, angDe(FOGAO, IDA[1]), sm((tt - 27) / .7)); clip = idle; }
  else if (tt < T_IDA[1]) { const c = caminho(IDA, T_IDA[0], T_IDA[1], tt); ({ x, z, ry } = c); clip = ['s_walkslow', c.s / PASSO.s_walkslow, true]; }
  else if (tt < T_PEGA[0]) { [x, z] = MESA; ry = lerpAng(angDe(IDA[1], MESA), RY_MESA, sm((tt - T_IDA[1]) / .4)); clip = idle; }
  else if (tt < T_SOLTA[1]) { [x, z] = MESA; ry = RY_MESA; clip = ['s_idle', tt * 30 * .5, true, ['s_eatcan', fr(mordida(tt - T_PEGA[0])), false]]; }
  else if (tt < 39.6) { [x, z] = MESA; ry = RY_MESA; clip = idle; olhar = .08 * Math.sin(tt * 1.3); }                                // mastiga olhando a mesa
  else if (tt < T_SAI[0]) { [x, z] = MESA; ry = lerpAng(RY_MESA, RY_SALA, sm((tt - 39.6) / .7)); clip = idle; olhar = tt > 62.3 ? .12 * sm((tt - 62.3) / .3) : 0; }   // responde para a sala; no AVISO trava
  else if (tt < T_SAI[1]) { const c = caminho(SAIDA, T_SAI[0], T_SAI[1], tt); ({ x, z, ry } = c); clip = ['s_walk', c.s / PASSO.s_walk, true]; }
  else { [x, z] = LADO_SOFA; ry = tt < T_TV_FIM ? lerpAng(angDe(SAIDA[6], LADO_SOFA), angDe(LADO_SOFA, CABECA_BR), sm((tt - T_SAI[1]) / .7))
    : lerpAng(angDe(LADO_SOFA, CABECA_BR), angDe(LADO_SOFA, TV_FRENTE), sm((tt - T_TV_FIM - .25) / .9)); clip = idle; }   // fica ao lado do Bruno e, no fim, vira para a TV
  for (const [t0, a, b2, d] of GIROS_GE) { const g = giroParado(tt, t0, a, b2, d); if (g) ({ ry, clip } = g); }
  pose(GE, { x: X0 + .5 + x, z: Z0 + .5 + z, ry, clip }); GE.vira = olhar; GE.aceno = falaCabeca('geras') - .1 * Math.exp(-(((tt - 59.6) / .16) ** 2)); PZ.apoiar(GE, 0); PZ.sync(GE);
  // a fatia: na mesa → na mão (do alcance até o fim da mordida) → cai na mesa mais para dentro
  // PINÇA (Bruno 14/12): a borda da fatia fica presa entre o polegar e o indicador; a ponta (z local +.13; borda em z −.11) aponta
  // para a frente e cai um pouco com o peso; quando a mão sobe, aponta para a boca — os dedos chegam a ~21 cm da boca e a fatia
  // tem 24 cm da borda à ponta: a ponta entra 2–3 cm na boca (a mordida), sem atravessar o rosto
  const k = tt - T_PEGA[0];
  const pinca = () => { const b = GE.pz.bones, p0 = b.Bip01_R_Finger0.getWorldPosition(V(0, 0, 0)), p1 = b.Bip01_R_Finger1.getWorldPosition(V(0, 0, 0)), h = b.Bip01_R_Hand.getWorldPosition(V(0, 0, 0));
    const p = p0.clone().lerp(p1, .5), fr = p.clone().sub(h).setY(0).normalize(); p.addScaledVector(p.clone().sub(h).normalize(), .015);
    const boca = b.Bip01_Head.localToWorld(V(.025, 0, .085)), d = p.distanceTo(boca);   // boca no espaço da cabeça (x = para cima, z = para a frente)
    const z = fr.clone().setY(-.35).normalize().lerp(boca.clone().sub(p).normalize(), sm((.42 - d) / .14)).normalize();
    const x = V(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    return { pos: p.addScaledVector(z, .11 - Math.max(0, .235 - d)), q }; };   // mão perto demais: a fatia corre entre os dedos e a ponta para na boca
  const naMesa = (pos, a) => ({ pos, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, 0)) });
  let A;
  if (k < MAO_NA_FATIA) A = naMesa(W(...CANTO, MESA_Y), 1.9);
  else if (k < MAO_LARGA) A = pinca();
  else { const u = sm((k - MAO_LARGA) / .35), m = pinca(), f = naMesa(SOLTA_EM, ry + 1.8);
    A = { pos: m.pos.clone().lerp(f.pos, u), q: m.q.clone().slerp(f.q, u) }; A.pos.y += .06 * Math.sin(Math.PI * clamp(u)) * (1 - u); }
  NA_MAO.position.copy(A.pos); NA_MAO.quaternion.copy(A.q); }

// virar a cabeça (rad, + = para a esquerda vista de cima): gira os PRÓPRIOS ossos do peito, pescoço e cabeça em volta do eixo vertical do mundo.
// (h.olhar do pz.js só mexe no matrixWorld, que o render recalcula: não aparecia no vídeo; e o draw() refaz o PZ.syncAll, por isso vai no posClip)
const VIRA = { Bip01_Spine1: .2, Bip01_Neck: .35, Bip01_Head: .45 }, EIXO_Y = new THREE.Vector3(0, 1, 0);
function virar(h, a) { if (!a) return; h.g.updateMatrixWorld(true);
  for (const [n, w] of Object.entries(VIRA)) { const b = h.pz.bones[n], pq = b.parent.getWorldQuaternion(new THREE.Quaternion());
    b.quaternion.premultiply(pq.clone().invert().multiply(new THREE.Quaternion().setFromAxisAngle(EIXO_Y, a * w)).multiply(pq)); b.updateMatrixWorld(true); } }
// acenar (rad, + = cabeça para baixo): pescoço e cabeça em volta do eixo lateral do corpo (o mesmo do h.inclina do pz.js)
const ACENA = { Bip01_Neck: .4, Bip01_Head: .6 };
function acenar(h, a) { if (!a) return; h.g.updateMatrixWorld(true); const ax = new THREE.Vector3(1, 0, 0).applyQuaternion(h.g.quaternion);
  for (const [n, w] of Object.entries(ACENA)) { const b = h.pz.bones[n], pq = b.parent.getWorldQuaternion(new THREE.Quaternion());
    b.quaternion.premultiply(pq.clone().invert().multiply(new THREE.Quaternion().setFromAxisAngle(ax, a * w)).multiply(pq)); b.updateMatrixWorld(true); } }
BR.posClip = GE.posClip = h => { virar(h, h.vira); acenar(h, h.aceno); };   // posClip: roda dentro do PZ.sync, inclusive no syncAll do draw()
window.__dbg = { BR, GE, NA_MAO, SB, THREE, W };   // depuração (out/probe.mjs)
// tempo do vídeo -> tempo da cena (plano.json "tempo"): o começo é comprimido (a TV fala no 1º segundo e ele levanta logo), o resto só adianta 6,7 s
const cenaT = v => { const T = window.PLANO.tempo; let i = 1; while (i < T.length - 1 && v > T[i][0]) i++; const [a, b] = [T[i - 1], T[i]]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); };
const mundo = f => { VT = f / 30; const tt = cenaT(VT); FECHA_BR(q.get('fecha') != null ? +q.get('fecha') : fechadoBruno(tt)); FECHA_GE(piscaGeras(tt)); bruno(tt); geras(tt); tela(tt); PZ.sync(BR); SB.atualizar(f); return tt; };

// ---------- câmeras: cada plano do plano.json = de → para (coordenadas da cena: x, altura, z), lente, câmera na mão ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
const par = (v, t) => Array.isArray(v[0]) ? V(...v[0].map((a, i) => lerp(a, v[1][i], t))) : V(...v);
const PRETO = document.getElementById('preto'), FECHO = document.getElementById('fecho');
// composição: "foco" = o que a câmera mira (bruno/geras: a cabeça; tv: a tela); "comp" = [x, y] da tela (0–1, de cima) onde o foco fica
// (proporção áurea .382/.618, terços, espaço para onde o personagem olha); "rola" = graus de inclinação (câmera holandesa). Aceita [início, fim].
const ESQ = v => Array.isArray(v) && Array.isArray(v[0]);
const val = (v, t) => v == null ? null : ESQ(v) ? v[0].map((a, i) => lerp(a, v[1][i], t)) : Array.isArray(v) ? v : (typeof v === 'number' ? v : null);
function focoDe(pl) { if (pl.foco === 'tv') return TELA.getWorldPosition(new THREE.Vector3());
  const h = pl.foco === 'geras' ? GE : pl.foco === 'bruno' ? BR : null; if (!h) return null; const b = h.pz.bones.Bip01_Head; b.updateMatrixWorld(true); return b.localToWorld(V(.07, 0, .05)); }   // entre os olhos
function compor(pl, tc) { if (q.get('cam') || q.get('rosto') != null) return;
  const c = val(pl.comp, tc), r = Array.isArray(pl.rola) ? lerp(pl.rola[0], pl.rola[1], tc) : (pl.rola || 0);
  if (c) { const vt = Math.tan(camP.fov * Math.PI / 360), ht = vt * camP.aspect;
    camP.rotateY(Math.atan((c[0] - .5) * 2 * ht)); camP.rotateX(-Math.atan((.5 - c[1]) * 2 * vt)); }
  if (r) camP.rotateZ(r * Math.PI / 180); camP.updateMatrixWorld(true); }
// ---------- estados (plano.json "estados"): o filtro e a câmera dizem o que a cena é ----------
// sono · fala (imagem limpa, fundo desfocado isola quem fala) · pensamento (bordas desfocam, cor some, câmera quase parada)
// tensão (sem cor, contraste) · alerta (flash, aberração e pulso vermelho no ritmo da luz do AVISO, tremor) · choque (aberração e borda no ritmo do coração)
const F = filtros3d(scene);
const BASE = { abertura: 6, borda: 0, sat: 1, contraste: 1, tintaK: 0, aber: 0, vinheta: 0, pulso: 0, flash: 0, mao: 1 };
// uma vinheta só (regra 3D, 15/12): a do look "noite" no cinema.py; o filtro da cena não soma outra
const ESTADO = {
  sono:       { abertura: 10, borda: .55, sat: .75, tintaK: .25, mao: .5 },
  fala:       { abertura: 9, sat: 1.06 },
  pensamento: { abertura: 12, borda: .6, sat: .68, contraste: 1.06, tintaK: .15, aber: .8, mao: .35 },
  tensao:     { abertura: 9, sat: .55, contraste: 1.15, aber: .6 },
  alerta:     { abertura: 8, sat: .85, contraste: 1.2, aber: 1.8, mao: 1.6 },
  choque:     { abertura: 11, borda: .45, sat: .5, contraste: 1.1, aber: .7, mao: .5 } };
const T_AVISO = T_OFF[1], BATE = 69.0, BATE_P = .85;   // mesmos tempos do som (epocomeco.sfx.py: coração a cada 0,85 s desde 69,0)
function estado(tt) { const o = { ...BASE }, azul = [.72, .82, 1.15];
  for (const e of window.PLANO.estados || []) { const [a, b] = e.t, ent = e.tipo === 'alerta' ? .05 : .5, w = (e.k ?? 1) * Math.min(sm((tt - a) / ent + (e.tipo === 'alerta' ? 1 : .5)), 1 - sm((tt - b) / .5 + .5));
    if (w <= 0) continue; for (const [k, v] of Object.entries(ESTADO[e.tipo])) o[k] += (v - BASE[k]) * w; }
  if (tt >= T_AVISO && tt < 66) { const d = tt - T_AVISO, cai = 1 - sm((tt - 63) / 3);   // alerta: o choque da imagem e o pulso junto da luz vermelha
    o.flash += .2 * Math.exp(-d * 14); o.aber += 3.5 * Math.exp(-d * 4); o.pulso += cai * .32 * (.5 + .5 * Math.sin(d * 9)); }
  if (tt >= BATE) { const ph = ((tt - BATE) / BATE_P) % 1, b = Math.exp(-ph * 14) + .6 * (ph > .16 ? Math.exp(-(ph - .16) * 14) : 0);   // tum-tum
    o.aber += 1.4 * b; o.borda += .12 * b; }
  o.tinta = azul; return o; }
const tremor = (tt, f) => { const d = tt - T_AVISO; if (d < 0 || d > 2.5) return V(0, 0, 0); const a = .028 * Math.exp(-d * 2.2);   // o AVISO sacode a câmera
  return V(Math.sin(f * 1.7) * a, Math.sin(f * 2.3 + 1) * a * .7, Math.cos(f * 1.9) * a); };
// plano com dura (s): a câmera termina o movimento e segura parada até o corte (regra 3D: último plano segura antes do preto)
const TAKES = window.PLANO.planos.map(pl => (lf, f, len) => { const tt = mundo(f), es = estado(tt);
  const t0 = clamp(lf / Math.max(len - (pl.dura || 0) * 30, 1)), tc = pl.mov ? sm((t0 - pl.mov[0]) / (pl.mov[1] - pl.mov[0])) : t0, de = par(pl.de, tc), para = par(pl.para, tc), cv = (a) => W(a.x, a.z, a.y);
  const olho = cv(de).add(mao(f, (pl.mao ?? .004) * es.mao)).add(tremor(tt, f)), idade = lf / 30;
  let lente = Array.isArray(pl.lente) ? lerp(pl.lente[0], pl.lente[1], tc) : pl.lente, alvo;
  if (pl.snap) lente = lerp(pl.snap, lente, sm(idade / .35));   // zoom rápido no corte (alerta)
  if (q.get('rosto') != null) { const h = q.get('quem') === 'geras' ? GE : BR, hd = h.pz.bones.Bip01_Head; hd.updateMatrixWorld(true); const c = hd.localToWorld(V(.075, 0, .06)), a = +q.get('rosto');   // depuração: close do olho
    const dd = +(q.get('dist') || .6); alvo = c; livre(c.clone().add(V(Math.sin(h.g.rotation.y + a) * dd, 0, Math.cos(h.g.rotation.y + a) * dd)), c, 16); }
  else if (q.get('cam')) { const c = q.get('cam').split(',').map(Number); alvo = W(c[3], c[5], c[4]); livre(W(c[0], c[2], c[1]), alvo, c[6] || 45); }   // depuração: ?cam=x,y,z,alvoX,alvoY,alvoZ,lente
  else if (pl.segue) { // segue o Geras: do ponto inicial passa a mirar o peito dele; no fim abre para incluir o Bruno
    const p0 = cv(V(...pl.para[0])), p1 = cv(V(...pl.para[1])), ge = GE.pz.bones.Bip01_Spine1.getWorldPosition(new THREE.Vector3());
    alvo = p0.lerp(ge, tc).lerp(p1, .85 * sm((t0 - .82) / .18)); livre(olho, alvo, lente); }
  else if (pl.foco_apos != null) { // mira o ponto "para" (ex.: vão da porta vazio) e, a partir de foco_apos (s do vídeo), passa a acompanhar a cabeça do Geras
    const k = sm((tt - pl.foco_apos) / .6); alvo = cv(para).lerp(focoDe({ foco: 'geras' }), k); livre(olho, alvo, lente); }
  else { alvo = pl.foco ? focoDe(pl) : cv(para);
    if (pl.vertigo) { const d0 = cv(par(pl.de, 0)).distanceTo(alvo), d = olho.distanceTo(alvo), l0 = Array.isArray(pl.lente) ? pl.lente[0] : pl.lente;   // vertigo: a câmera anda e a lente abre na mesma medida (o rosto fica do mesmo tamanho, o fundo foge)
      lente = 2 * Math.atan(Math.tan(l0 * Math.PI / 360) * d0 / d) * 180 / Math.PI; }
    livre(olho, alvo, lente); }
  compor(pl, tc);
  // foco da lente no alvo do plano (distância e lugar na tela); o resto do estado vai direto para o filtro
  const p = alvo.clone().project(camP); F.set({ ...es, foco: Math.max(.3, camP.position.distanceTo(alvo)), focoX: (p.x + 1) / 2, focoY: (p.y + 1) / 2 });
  // sem fade longo na abertura (o 1º quadro já é o gancho); depois que a TV desliga, preto e a pergunta do fecho
  PRETO.style.opacity = clamp((VT - 67.9) / .6);
  FECHO.style.opacity = clamp((VT - 68.6) / .35); });
run(TAKES);
// depuração: ?t=SEG tira 1 quadro (node pipeline/shot.mjs "epocomeco.html?t=12" out/q.png 540 960)
if (q.get('t')) { await Promise.all(window.__TILES || []); window.__seek(+q.get('t')); window.__done = true; }
