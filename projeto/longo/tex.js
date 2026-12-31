// longo/tex.js (kit) — texturas do mundo 3D do vídeo longo (25/12, rascunho 3). Chão: os desenhos de piso do próprio jogo
// (blends_natural, tilesandwood) "desisometrizados" num quadrado repetível, com grão fino por cima. Madeira, casca, folha,
// reboco, metal e pedra: pintadas em canvas (o jogo só tem esses móveis como sprite isométrico). Tudo determinístico.
let THREE;
export const usaThree = t => { THREE = t; };

export const R = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const mistura = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

const tela = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export function textura(c, { rep = true, srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; return t;
}
const imagem = url => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = url; });

// losango do piso no sprite 128×256: topo (64,192), direita (128,224), baixo (64,256), esquerda (0,224). Devolve o quadrado (u,v) do chão
async function quadrado(sprite, S = 128, m = .03) {
  const im = await imagem(`./assets/tiles/${sprite}.png`); const [c, x] = tela(S); if (!im) return c;
  const [o, ox] = tela(im.width, im.height); ox.drawImage(im, 0, 0); const src = ox.getImageData(0, 0, o.width, o.height).data, D = x.createImageData(S, S), d = D.data, k = im.width / 128;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const u0 = m + (1 - 2 * m) * (i + .5) / S, v0 = m + (1 - 2 * m) * (j + .5) / S; const acc = [0, 0, 0]; let peso = 0;
    // na beirada do losango pode não haver pixel opaco: puxa o ponto para dentro até achar
    for (let t = 0; !peso && t <= .08; t += .02) {
      const u = u0 * (1 - 2 * t) + t, v = v0 * (1 - 2 * t) + t, px = (64 + (u - v) * 64) * k, py = (192 + (u + v) * 32) * k, x0 = Math.floor(px - .5), y0 = Math.floor(py - .5), fx = px - .5 - x0, fy = py - .5 - y0;
      for (const [a, b, w] of [[0, 0, (1 - fx) * (1 - fy)], [1, 0, fx * (1 - fy)], [0, 1, (1 - fx) * fy], [1, 1, fx * fy]]) {
        const q = ((y0 + b) * o.width + (x0 + a)) * 4; if (q < 0 || q >= src.length || src[q + 3] < 200) continue; acc[0] += src[q] * w; acc[1] += src[q + 1] * w; acc[2] += src[q + 2] * w; peso += w; }
    }
    const p = (j * S + i) * 4; if (peso) { d[p] = acc[0] / peso; d[p + 1] = acc[1] / peso; d[p + 2] = acc[2] / peso; } d[p + 3] = 255;
  }
  x.putImageData(D, 0, 0); return c;
}
// piso repetível: grade 4×4 das variantes do jogo (giradas) + grão fino (fio de capim, pedrisco, areia)
// desenho(sprite): piso com desenho (xadrez, tábua) repete o losango inteiro, sem cortar a beirada, girar, espelhar nem borrar a emenda (31/12, Klistro: piso em repetição errada)
export async function piso(sprites, grao = null, semente = 1, desenho = false) {
  if (desenho) { const q = await quadrado(sprites[0], 256, 0), [c, x] = tela(1024); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) x.drawImage(q, i * 256, j * 256); if (grao) grao(x, 1024, semente); return textura(c); }
  const vs = await Promise.all(sprites.map(s => quadrado(s))); const [c, x] = tela(1024);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const n = semente + i * 7 + j * 13, im = vs[Math.floor(R(n) * vs.length)]; x.save(); x.translate(i * 256 + 128, j * 256 + 128); x.rotate(Math.floor(R(n + 1) * 4) * Math.PI / 2); x.scale(R(n + 2) > .5 ? -1 : 1, 1); x.drawImage(im, -128, -128, 256, 256); x.restore(); }
  // emendas: repete a borda misturada
  x.globalAlpha = .5; for (let k = 1; k < 4; k++) { x.drawImage(c, k * 256 - 24, 0, 48, 1024, k * 256 - 12, 0, 24, 1024); x.drawImage(c, 0, k * 256 - 24, 1024, 48, 0, k * 256 - 12, 1024, 24); } x.globalAlpha = 1;
  if (grao) grao(x, 1024, semente);
  return textura(c);
}
const risco = (x, px, py, comp, ang, larg, cor, S) => { for (const [dx, dy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) { const a = px + dx, b = py + dy; if (a < -30 || a > S + 30 || b < -30 || b > S + 30) continue;
  x.strokeStyle = cor; x.lineWidth = larg; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + Math.cos(ang) * comp * .5 + 2, b + Math.sin(ang) * comp * .5, a + Math.cos(ang) * comp, b + Math.sin(ang) * comp); x.stroke(); } };
export const graoCapim = (x, S, n) => { x.lineCap = 'round'; for (let i = 0; i < 5200; i++) risco(x, R(n + i) * S, R(n + i + .3) * S, 7 + R(n + i + .6) * 12, -1.57 + (R(n + i + .9) - .5) * 2.4, 1 + R(n + i + .2) * 1.3, ['rgba(120,150,52,.55)', 'rgba(64,84,26,.55)', 'rgba(150,170,70,.4)', 'rgba(150,130,70,.35)'][i % 4], S); };
export const graoTerra = (x, S, n) => { for (let i = 0; i < 2600; i++) { const px = R(n + i) * S, py = R(n + i + .3) * S, r = 1 + R(n + i + .6) ** 3 * 6; x.fillStyle = 'rgba(20,12,4,.35)'; x.beginPath(); x.ellipse(px + 1.5, py + 2, r, r * .75, R(i) * 3, 0, 7); x.fill();
  x.fillStyle = ['rgba(150,120,80,.55)', 'rgba(95,70,42,.6)', 'rgba(180,160,120,.35)', 'rgba(60,44,26,.55)'][i % 4]; x.beginPath(); x.ellipse(px, py, r, r * .75, R(i) * 3, 0, 7); x.fill(); } };
export const graoAreia = (x, S, n) => { for (let i = 0; i < 9000; i++) { x.fillStyle = i % 3 ? 'rgba(255,244,210,.25)' : 'rgba(110,88,50,.28)'; x.fillRect(R(n + i) * S, R(n + i + .3) * S, 1.5 + R(i) * 1.5, 1.5); } };

// PAREDE DO JOGO (31/12): o sprite isométrico (face oeste ou norte) vira um painel de 1 ladrilho × 1 andar, que repete de lado
export async function parede(sprite) {
  const im = await imagem(`./assets/tiles/${sprite}.png`), W = 128, A = 384, [c, x] = tela(W, A); if (!im) return textura(c);
  const [o, ox] = tela(128, 256); ox.drawImage(im, 0, 0, 128, 256); const src = ox.getImageData(0, 0, 128, 256).data, D = x.createImageData(W, A), d = D.data;
  let esq = 0, dir = 0; for (let py = 0; py < 256; py++) for (let px = 0; px < 128; px++) if (src[(py * 128 + px) * 4 + 3] > 200) px < 64 ? esq++ : dir++;
  const oeste = esq > dir;
  for (let j = 0; j < A; j++) for (let i = 0; i < W; i++) {
    const s = (i + .5) / W, h = 1 - (j + .5) / A, p = (j * W + i) * 4; let q = -1;
    // na beirada do sprite pode faltar pixel opaco: puxa o ponto para dentro
    for (let t = 0; q < 0 && t <= .12; t += .015) { const u = s * (1 - 2 * t) + t, v = h * (1 - 2 * t) + t, px = Math.floor(oeste ? 64 * u : 64 + 64 * u), py = Math.floor((oeste ? 224 - 32 * u : 192 + 32 * u) - v * 192);
      if (px >= 0 && px < 128 && py >= 0 && py < 256 && src[(py * 128 + px) * 4 + 3] > 200) q = (py * 128 + px) * 4; }
    if (q >= 0) { d[p] = src[q]; d[p + 1] = src[q + 1]; d[p + 2] = src[q + 2]; } d[p + 3] = 255;
  }
  x.putImageData(D, 0, 0); return textura(c);
}

// DECALQUE DE CHÃO DO JOGO (rachadura, sujeira): o losango do sprite vira um quadrado, com a transparência dele
export async function decalque(sprite, S = 128) {
  const im = await imagem(`./assets/tiles/${sprite}.png`), [c, x] = tela(S); if (!im) return textura(c, { rep: false });
  const [o, ox] = tela(128, 256); ox.drawImage(im, 0, 0, 128, 256); const src = ox.getImageData(0, 0, 128, 256).data, D = x.createImageData(S, S), d = D.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const u = (i + .5) / S, v = (j + .5) / S, px = Math.floor(64 + (u - v) * 64), py = Math.floor(192 + (u + v) * 32);
    if (px < 0 || px > 127 || py < 0 || py > 255) continue; const q = (py * 128 + px) * 4, p = (j * S + i) * 4; d[p] = src[q]; d[p + 1] = src[q + 1]; d[p + 2] = src[q + 2]; d[p + 3] = src[q + 3]; }
  x.putImageData(D, 0, 0); return textura(c, { rep: false });
}

// ---------- materiais pintados ----------
export function madeira(base, o = {}) {
  const S = 512, [c, x] = tela(S), n = o.semente || 5, tab = o.tabuas || 4; x.fillStyle = base; x.fillRect(0, 0, S, S);
  for (let t = 0; t < tab; t++) { const y0 = t * S / tab, hb = S / tab; x.fillStyle = mistura(base, R(n + t) > .5 ? '#ffffff' : '#000000', .08 + R(n + t + .5) * .1); x.fillRect(0, y0, S, hb);
    for (let i = 0; i < 46; i++) { const y = y0 + R(n + t * 50 + i) * hb, amp = 2 + R(i + t) * 5, f = .008 + R(i * 3 + t) * .012; x.strokeStyle = R(i + t * 9) > .55 ? 'rgba(40,20,5,.28)' : 'rgba(255,225,170,.14)'; x.lineWidth = 1 + R(i * 5) * 2.4; x.beginPath();
      for (let px = 0; px <= S; px += 16) { const yy = y + Math.sin(px * f + i) * amp; px ? x.lineTo(px, yy) : x.moveTo(px, yy); } x.stroke(); }
    for (let k = 0; k < 2; k++) { const px = R(n + t * 7 + k) * S, py = y0 + hb * (.25 + R(k + t) * .5), r = 5 + R(t * 3 + k) * 9; for (let q = 4; q > 0; q--) { x.strokeStyle = 'rgba(45,22,6,' + (.14 + q * .05) + ')'; x.lineWidth = 2; x.beginPath(); x.ellipse(px, py, r * q * .55, r * q * .22, 0, 0, 7); x.stroke(); } x.fillStyle = 'rgba(30,14,3,.7)'; x.beginPath(); x.ellipse(px, py, r * .5, r * .28, 0, 0, 7); x.fill(); }
    x.fillStyle = 'rgba(15,8,2,.75)'; x.fillRect(0, y0, S, 4); x.fillStyle = 'rgba(255,230,180,.18)'; x.fillRect(0, y0 + 4, S, 2);
    for (const px of [R(n + t * 3) * S, (R(n + t * 3) * S + S / 2) % S]) { x.fillStyle = 'rgba(15,8,2,.7)'; x.fillRect(px, y0, 3, hb); if (o.pregos !== false) for (const dy of [.22, .76]) { x.fillStyle = '#2b2a28'; x.beginPath(); x.arc(px + 14, y0 + hb * dy, 4.5, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(px + 12, y0 + hb * dy - 2.5, 2, 2); } } }
  return textura(c);
}
export function casca(base = '#5a4432') {
  const [c, x] = tela(256, 512); x.fillStyle = base; x.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 420; i++) { const px = R(i) * 256, py = R(i + .4) * 512, h = 14 + R(i + .7) * 80, w = 2 + R(i + .2) * 7; for (const dx of [0, 256, -256]) { x.fillStyle = i % 3 ? 'rgba(20,12,6,.45)' : 'rgba(190,160,125,.22)'; x.beginPath(); x.ellipse(px + dx, py, w / 2, h / 2, (R(i + .9) - .5) * .18, 0, 7); x.fill(); } }
  return textura(c);
}
export function topoToco(base = '#a98455') {
  const [c, x] = tela(256); x.fillStyle = base; x.fillRect(0, 0, 256, 256); for (let r = 6; r < 150; r += 6 + R(r) * 5) { x.strokeStyle = 'rgba(80,50,20,.5)'; x.lineWidth = 1.5 + R(r) * 2; x.beginPath(); for (let a = 0; a <= 6.4; a += .2) { const q = r + Math.sin(a * 3 + r) * 2.5; a ? x.lineTo(128 + Math.cos(a) * q, 128 + Math.sin(a) * q) : x.moveTo(128 + q, 128); } x.stroke(); }
  x.strokeStyle = 'rgba(60,35,12,.7)'; x.lineWidth = 3; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(k * 2.3) * 128, 128 + Math.sin(k * 2.3) * 128); x.stroke(); }
  return textura(c, { rep: false });
}
// cacho de folhas (alfa): cor da espécie; forma 'folha' | 'agulha' | 'flor'
export function folhas(cor, cor2, forma = 'folha', semente = 3) {
  const S = 256, [c, x] = tela(S);
  const uma = (px, py, r, a, k) => { x.save(); x.translate(px, py); x.rotate(a);
    if (forma === 'agulha') { x.strokeStyle = k; x.lineWidth = 2.4; x.beginPath(); x.moveTo(-r, 0); x.lineTo(r, 0); x.stroke(); for (let q = -r; q < r; q += 5) { x.beginPath(); x.moveTo(q, 0); x.lineTo(q + 8, -9); x.moveTo(q, 0); x.lineTo(q + 8, 9); x.stroke(); } }
    else if (forma === 'flor') { x.fillStyle = k; for (let p = 0; p < 5; p++) { x.beginPath(); x.ellipse(Math.cos(p * 1.256) * r * .42, Math.sin(p * 1.256) * r * .42, r * .42, r * .3, p * 1.256, 0, 7); x.fill(); } x.fillStyle = '#e8c84a'; x.beginPath(); x.arc(0, 0, r * .2, 0, 7); x.fill(); }
    else { x.fillStyle = k; x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(0, -r * .72, r, 0); x.quadraticCurveTo(0, r * .72, -r, 0); x.fill(); x.strokeStyle = 'rgba(255,255,230,.28)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-r, 0); x.lineTo(r * .8, 0); x.stroke(); }
    x.restore(); };
  const n = forma === 'agulha' ? 46 : 74;
  for (let i = 0; i < n; i++) { const a = R(semente + i) * 6.283, d = Math.sqrt(R(semente + i + .5)) * S * .38, t = i / n, k = mistura(cor, cor2, clampT(t * .9 + R(i + semente) * .35 - .15));
    uma(S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, 17 + R(semente + i + .8) * 13, a + (R(i) - .5) * 1.6, k); }
  return textura(c, { rep: false });
}
const clampT = t => Math.max(0, Math.min(1, t));
export function ruido(base, forca = .12, semente = 9, S = 512) {
  const [c, x] = tela(S); x.fillStyle = base; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 1400; i++) { const px = R(semente + i) * S, py = R(semente + i + .3) * S, r = 3 + R(i + semente + .6) ** 2 * 34; x.fillStyle = i % 2 ? `rgba(255,255,255,${forca * R(i)})` : `rgba(0,0,0,${forca * R(i + 1)})`;
    for (const dx of [0, S, -S]) for (const dy of [0, S, -S]) { x.beginPath(); x.ellipse(px + dx, py + dy, r, r * (.4 + R(i + 2) * .6), R(i + 3) * 3, 0, 7); x.fill(); } }
  return textura(c);
}
// reboco: grão fino e manchas largas quase invisíveis (o ruído antigo parecia pedra na parede)
export function reboco(base, semente = 9, S = 512) {
  const [c, x] = tela(S); x.fillStyle = base; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 26; i++) { const px = R(semente + i) * S, py = R(semente + i + .3) * S, r = 50 + R(i + semente) * 90, g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, i % 2 ? 'rgba(255,250,235,.07)' : 'rgba(90,70,40,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
  for (let i = 0; i < 9000; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${.09 * R(i)})` : `rgba(60,45,25,${.09 * R(i + 1)})`; x.fillRect(R(semente + i * 3) * S, R(semente + i * 3 + 1) * S, 1 + R(i + 2) * 2, 1 + R(i + 4) * 2); }
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(70,55,35,.05)'; x.fillRect(R(i + semente * 2) * S, S - 40 - R(i) * 60, 2 + R(i + 1) * 5, 100); }
  return textura(c);
}
export function metal(base = '#8b9096', ferrugem = .15) {
  const [c, x] = tela(256); x.fillStyle = base; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)'; x.fillRect(R(i) * 256, R(i + .3) * 256, 1 + R(i + .6) * 40, 1); }
  for (let i = 0; i < 300 * ferrugem; i++) { x.fillStyle = `rgba(120,60,20,${.1 + R(i) * .4})`; x.beginPath(); x.arc(R(i + 1) * 256, 180 + R(i + 2) * 76 - R(i + 3) ** 4 * 200, 1 + R(i + 4) * 7, 0, 7); x.fill(); }
  return textura(c);
}
export function tecido(base, listra = null) {
  const [c, x] = tela(256); x.fillStyle = base; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 3) { x.fillStyle = 'rgba(0,0,0,.09)'; x.fillRect(i, 0, 1, 256); x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(0, i, 256, 1); }
  if (listra) for (let i = 0; i < 256; i += 48) { x.fillStyle = listra; x.fillRect(i, 0, 14, 256); x.fillRect(0, i, 256, 14); }
  return textura(c);
}
export function alambrado() { const [c, x] = tela(256); x.strokeStyle = '#8d9196'; x.lineWidth = 5; for (let i = -256; i < 512; i += 48) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 256, 256); x.moveTo(i, 256); x.lineTo(i + 256, 0); x.stroke(); } return textura(c); }
export function ponto(cor = '255,255,255', dura = .25) { const [c, x] = tela(128); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, `rgba(${cor},1)`); g.addColorStop(dura, `rgba(${cor},.7)`); g.addColorStop(1, `rgba(${cor},0)`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return textura(c, { rep: false }); }
export function fumaca() { const [c, x] = tela(256); for (let i = 0; i < 90; i++) { const a = R(i) * 6.283, d = Math.sqrt(R(i + 1)) * 80, px = 128 + Math.cos(a) * d, py = 128 + Math.sin(a) * d, r = 20 + R(i + 2) * 40; const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); } return textura(c, { rep: false }); }
export function chama() { const [c, x] = tela(128, 256); for (let k = 0; k < 3; k++) { const g = x.createLinearGradient(0, 256, 0, 20 + k * 50); g.addColorStop(0, ['rgba(255,80,10,0)', 'rgba(255,150,20,0)', 'rgba(255,240,150,0)'][k]); g.addColorStop(.12, ['rgba(255,70,0,.85)', 'rgba(255,160,20,.95)', 'rgba(255,245,190,1)'][k]); g.addColorStop(1, ['rgba(160,20,0,0)', 'rgba(255,120,0,0)', 'rgba(255,200,80,0)'][k]);
    x.fillStyle = g; const w = [56, 40, 22][k], top = [8, 60, 130][k]; x.beginPath(); x.moveTo(64 - w, 236); x.bezierCurveTo(64 - w * 1.1, 160, 64 - w * .25, 130, 64 + (k - 1) * 6, top); x.bezierCurveTo(64 + w * .35, 130, 64 + w * 1.1, 165, 64 + w, 236); x.quadraticCurveTo(64, 262, 64 - w, 236); x.fill(); } return textura(c, { rep: false }); }
