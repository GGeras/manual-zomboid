// TELÃO: celular gigante em pé no chão, com a tela real do site (skill cinema-3d; nasceu no especial do site, epsite.js, e virou peça
// reaproveitável no especial da Comunidade, 18/12). As telas vêm de ferramentas/destaques/site.mjs --longa (projeto/assets/site/<nome>.jpg =
// página inteira, <nome>-tela.jpg = a tela do celular com cabeçalho e menu fixos). A tela emite luz fria na cena (luz).
// Uso:  const T = await criarTelao({ telas: ['home'], largura: 1.25 });  scene.add(T.grupo);  T.desenha('home', y);  (y = px da imagem, 780 de largura)
import { THREE } from '../engine.js';

const BARRA = 58, CAB = 118, MENU = 112, RAIO = 92;   // px: barra de status, cabeçalho e menu fixos do site, canto da tela
const carrega = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('telão: sem', src); res(null); }; im.src = src; });

export async function criarTelao({ telas = [], largura = 1.25, pasta = 'assets/site' } = {}) {
  const HC = 1688 + BARRA, TW = largura, TH = TW * HC / 780, cy = TH / 2 + .19;
  const IM = {}; await Promise.all(telas.map(async n => { IM[n] = { longa: await carrega(`${pasta}/${n}.jpg`), tela: await carrega(`${pasta}/${n}-tela.jpg`) }; }));
  const C = document.createElement('canvas'); C.width = 780; C.height = HC; const X = C.getContext('2d');
  const TEX = new THREE.CanvasTexture(C); TEX.colorSpace = THREE.SRGBColorSpace; TEX.anisotropy = 8;
  const barra = () => { X.fillStyle = '#0d0d10'; X.fillRect(0, 0, 780, BARRA); X.fillStyle = '#f2f2f4'; X.font = '600 30px Inter, Arial, sans-serif'; X.textBaseline = 'middle'; X.fillText('9:41', 58, BARRA / 2 + 2);
    for (let i = 0; i < 4; i++) X.fillRect(586 + i * 10, BARRA / 2 + 9 - (6 + i * 4), 7, 6 + i * 4);
    X.lineWidth = 2.5; X.strokeStyle = '#f2f2f4'; X.beginPath(); X.roundRect(676, BARRA / 2 - 9, 44, 20, 6); X.stroke(); X.fillRect(680, BARRA / 2 - 5, 30, 12); };
  const cantos = () => { X.save(); X.fillStyle = '#050506'; X.beginPath(); X.rect(0, 0, 780, HC); X.roundRect(0, 0, 780, HC, RAIO); X.fill('evenodd'); X.restore(); };
  let chave = '';
  // desenha a tela `nome` rolada até y (px); realce = [y0, y1, a] contorna uma faixa da página (o que a fala aponta), a = 0..1
  const desenha = (nome, y = 0, realce = null) => { const I = IM[nome]; if (!I || !I.longa) return;
    const yy = Math.round(Math.min(Math.max(0, y), Math.max(0, I.longa.height - 1688))), k = nome + yy + (realce ? realce.map(v => v.toFixed(2)).join() : '');
    if (k === chave) return; chave = k;
    const h = Math.min(1688, I.longa.height - yy); X.fillStyle = '#111'; X.fillRect(0, 0, 780, HC); X.drawImage(I.longa, 0, yy, 780, h, 0, BARRA, 780, h);
    if (I.tela) { X.drawImage(I.tela, 0, 0, 780, CAB, 0, BARRA, 780, CAB); X.drawImage(I.tela, 0, 1688 - MENU, 780, MENU, 0, HC - MENU, 780, MENU); }
    if (realce && realce[2] > 0) { const [a, b, w] = realce; X.save(); X.globalAlpha = w; X.strokeStyle = '#ffd23a'; X.lineWidth = 8; X.shadowColor = '#ffd23a'; X.shadowBlur = 24;
      X.beginPath(); X.roundRect(18, BARRA + a - yy, 744, b - a, 26); X.stroke(); X.restore(); }
    barra(); cantos(); TEX.needsUpdate = true; };

  const grupo = new THREE.Group();
  const forma = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h);
    s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h); return s; };
  const bz = .045, prof = .05;
  const vidro = new THREE.MeshPhongMaterial({ color: '#050507', specular: '#3a3a44', shininess: 90 }), aro = new THREE.MeshPhongMaterial({ color: '#6e7078', specular: '#d8dae2', shininess: 60 });
  const corpo = new THREE.Mesh(new THREE.ExtrudeGeometry(forma(TW / 2 + bz, TH / 2 + bz, .16), { depth: prof, bevelEnabled: true, bevelThickness: .018, bevelSize: .018, bevelSegments: 4, curveSegments: 10 }), [vidro, aro]);
  corpo.position.set(0, cy, -prof / 2 - .018); corpo.castShadow = true; grupo.add(corpo);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: TEX, toneMapped: false, fog: false })); tela.position.set(0, cy, prof / 2 + .0015); grupo.add(tela);
  const ilha = new THREE.Mesh(new THREE.ShapeGeometry(forma(.075, .022, .022), 6), new THREE.MeshBasicMaterial({ color: '#000', fog: false }));
  ilha.position.set(0, cy + TH / 2 - BARRA / HC * TH / 2, prof / 2 + .003); grupo.add(ilha);
  { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 512);   // reflexo no vidro
    g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(.32, 'rgba(255,255,255,.03)'); g.addColorStop(.36, 'rgba(255,255,255,.12)'); g.addColorStop(.42, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 512); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const r = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
    r.position.set(0, cy, prof / 2 + .004); grupo.add(r); }
  for (const [x, y, h] of [[-TW / 2 - bz - .016, cy + TH * .28, .16], [-TW / 2 - bz - .016, cy + TH * .18, .16], [TW / 2 + bz + .016, cy + TH * .24, .24]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(.018, h, .03), aro); b.position.set(x, y, 0); grupo.add(b); }
  const sup = new THREE.MeshPhongMaterial({ color: '#202126', specular: '#555', shininess: 30 });   // suporte de mesa
  const pe = new THREE.Mesh(new THREE.CylinderGeometry(.42, .46, .05, 40), sup); pe.position.set(0, .025, -.12); pe.castShadow = pe.receiveShadow = true; grupo.add(pe);
  const haste = new THREE.Mesh(new THREE.BoxGeometry(.12, .5, .05), sup); haste.position.set(0, .26, -.2); haste.rotation.x = -.18; haste.castShadow = true; grupo.add(haste);
  const garra = new THREE.Mesh(new THREE.BoxGeometry(TW * .7, .06, .14), sup); garra.position.set(0, .14, .01); garra.castShadow = true; grupo.add(garra);
  const luz = new THREE.PointLight('#9cbcff', 0, 5, 1.4);
  return { grupo, desenha, luz, TW, TH, cy, alturas: n => IM[n]?.longa?.height || 0 };
}
