// longo/interiores.js (kit) — CÔMODOS COM VIDA (26/12, Klistro: "os cenários estão pobres de detalhes, principalmente a parte interna").
// Loja de camping, mercado, garagem e vestiário: parede com textura e rodapé, móveis montados em 3D, prateleiras CHEIAS com as malhas do jogo,
// sujeira no chão, quadros, luminárias com poça de luz e a luz que entra pela janela. Tudo determinístico (a mesma imagem a cada render).
// cenaComodo() = o mapa (piso e paredes); decora() = o recheio, depois de o mapa montado. Coordenadas locais do mapa: fundo em z = z0, lado em x = x0.
import { THREE } from '../engine.js';
import { item } from './motor.js';
import { comLuz } from './mundo.js';

const R = n => { const v = Math.sin(n * 91.7 + 17.3) * 43758.5453; return v - Math.floor(v); };
export function cenaComodo({ x0 = 5, z0 = 10, w = 12, d = 9, piso = 'madeira', parede = 'bege', lados = parede, W = 30, H = 28, janelas = [] }) {
  const pisos = []; for (let x = 0; x < W; x++) for (let z = 0; z < H; z++) pisos.push({ x, z, andar: 0, tex: x >= x0 && x < x0 + w && z >= z0 && z < z0 + d ? piso : z >= z0 + d + 2 && z < z0 + d + 7 ? 'asfalto' : z >= z0 + d && z < z0 + d + 2 ? 'calcada' : 'grama' });
  const paredes = [];
  for (let x = x0; x < x0 + w; x++) paredes.push({ x, z: z0, andar: 0, lado: 'n', tex: parede, ...(janelas.includes(x - x0) ? { abertura: 'janela' } : {}) });
  for (let z = z0; z < z0 + d; z++) { paredes.push({ x: x0, z, andar: 0, lado: 'o', tex: lados }); paredes.push({ x: x0 + w, z, andar: 0, lado: 'o', tex: lados, ...((z - z0) % 3 === 1 ? { abertura: 'janela' } : {}) }); }
  return { largura: W, profundidade: H, andares: 1, pisos, paredes, objetos: [[2, 3], [22, 4], [3, 22], [25, 21], [27, 9]].map(([x, z], i) => ({ item: 'vegetacao.arvore_' + ['americanlinden_xl', 'virginiapine_jumbo', 'dogwood_jumbo'][i % 3], x, z, andar: 0, rot: 0, w: 1, d: 1, uid: 'a' + i })) };
}

// ---------- materiais e peças ----------
const MAT = new Map();
const cor = (c, o = {}) => { const k = c + JSON.stringify(o); if (!MAT.has(k)) MAT.set(k, new THREE.MeshLambertMaterial({ color: c, ...o })); return MAT.get(k); };
function pintada(base, semente, rabisco) {   // canvas com grão: nada de cor chapada
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.09)'; x.fillRect(R(semente + i) * 256, R(semente + i + .5) * 256, 1 + R(i) * 3, 1 + R(i + 1) * 9); }
  rabisco?.(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return new THREE.MeshLambertMaterial({ map: t });
}
// piso e rodapé próprios do cômodo (grão, junta e desgaste), por cima do piso do mapa
function pisoFino(g, tipo, x0, z0, w, d) {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d');
  // o que passa da borda volta pelo outro lado: sem emenda visível onde o piso se repete (31/12)
  const volta = f => { for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) { x.save(); x.translate(ox, oy); f(); x.restore(); } };
  const grao = (n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? `rgba(255,240,215,${a})` : `rgba(0,0,0,${a * 1.6})`; x.fillRect(R(i + 5) * 1024, R(i + 9) * 1024, 1 + R(i) * 3, 1 + R(i + 2) * 3); } };
  if (tipo === 'tabuas') { for (let k = 0; k < 10; k++) { const y = k * 102.4, corte = R(k + 3) * 1024; x.fillStyle = `hsl(${26 + R(k) * 6},${38 + R(k + 1) * 8}%,${25 + R(k + 2) * 8}%)`; x.fillRect(0, y, 1024, 102.4);
      for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(20,10,2,${.1 + R(k * 30 + i) * .2})`; x.lineWidth = 1 + R(i) * 2; const yy = y + 6 + R(k * 40 + i) * 90, xx = R(k * 50 + i) * 900; const risca = () => { x.beginPath(); x.moveTo(xx, yy); x.bezierCurveTo(xx + 90, yy - 5, xx + 190, yy + 6, xx + 280, yy + R(i + k) * 6 - 3); x.stroke(); }; risca(); x.save(); x.translate(-1024, 0); risca(); x.restore(); }
      x.fillStyle = 'rgba(12,6,1,.85)'; x.fillRect(0, y, 1024, 3); x.fillRect(corte, y, 3, 102.4); for (const nx of [corte - 14, corte + 16]) for (const ny of [y + 24, y + 78]) x.fillRect(nx, ny, 5, 5); } grao(5000, .06); }
  else if (tipo === 'ladrilho') { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = `hsl(42,${14 + R(i * 9 + j) * 6}%,${((i + j) % 2 ? 62 : 38) + R(i + j * 11) * 6}%)`; x.fillRect(i * 128, j * 128, 128, 128); }
      x.fillStyle = 'rgba(40,34,26,.8)'; for (let i = 0; i <= 8; i++) { x.fillRect(i * 128 - 2, 0, 4, 1024); x.fillRect(0, i * 128 - 2, 1024, 4); } grao(7000, .07); }
  else { x.fillStyle = '#6c6a64'; x.fillRect(0, 0, 1024, 1024); grao(22000, .09); x.fillStyle = 'rgba(20,18,15,.7)'; x.fillRect(510, 0, 4, 1024); x.fillRect(0, 510, 1024, 4);
      x.strokeStyle = 'rgba(25,22,18,.55)'; x.lineWidth = 2; for (let i = 0; i < 7; i++) { let px = R(i + 61) * 1024, py = R(i + 67) * 1024; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 7; k++) { px += R(i * 9 + k) * 90 - 30; py += R(i * 7 + k) * 90 - 45; x.lineTo(px, py); } volta(() => x.stroke()); } }
  for (let i = 0; i < 16; i++) { const px = R(i + 71) * 1024, py = R(i + 73) * 1024, r = 30 + R(i + 79) * 110, gr = x.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, 'rgba(25,16,6,.13)'); gr.addColorStop(1, 'rgba(25,16,6,0)'); x.fillStyle = gr; volta(() => x.fillRect(px - r, py - r, r * 2, r * 2)); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 3.2, d / 3.2);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: t })); m.rotation.x = -Math.PI / 2; m.position.set(x0 + w / 2, .019, z0 + d / 2); m.receiveShadow = true; g.add(m);
}
function lambril(g, x0, z0, w, d, mat) {
  const rod = cor('#2c2118');
  bloco(g, w, .86, .03, mat, x0 + w / 2, 0, z0 + .105); bloco(g, w, .05, .06, rod, x0 + w / 2, .86, z0 + .11); bloco(g, w, .1, .05, rod, x0 + w / 2, 0, z0 + .12);
  bloco(g, .03, .86, d, mat, x0 + .105, 0, z0 + d / 2); bloco(g, .06, .05, d, rod, x0 + .11, .86, z0 + d / 2);
  // o rodameio não é "parede_" (não sai com ela): o diretor precisa saber que por trás dele não se vê nada
  for (const q of g.children.slice(-5)) q.userData.tapa = true;
}
const PISO = { loja: ['tabuas', '#5d4630'], mercado: ['ladrilho', '#57695e'], garagem: ['concreto', '#55524b'], vestiario: ['ladrilho', '#41566a'] };
const bloco = (g, w, h, d, m, x = 0, y = 0, z = 0, ry = 0) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y + h / 2, z); q.rotation.y = ry; q.castShadow = q.receiveShadow = true; g.add(q); return q; };
const coisa = (g, nome, lado, x, y, z, ry = 0) => { const o = item(nome, lado); o.position.set(x, y, z); o.rotation.y = ry; o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); g.add(o); return o; };
function quadro(g, w, h, x, y, z, ry, semente, titulo) {
  const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); const q = c.getContext('2d');
  const tons = ['#b4552f', '#2f6d6a', '#c49a2c', '#4a5b8c', '#6d7f3a']; q.fillStyle = '#e9dfc4'; q.fillRect(0, 0, c.width, c.height); q.fillStyle = tons[semente % 5]; q.fillRect(14, 14, c.width - 28, c.height - 28);
  q.fillStyle = 'rgba(255,255,255,.85)'; q.beginPath(); q.moveTo(30, c.height - 56); q.lineTo(100, c.height * .35); q.lineTo(150, c.height * .62); q.lineTo(190, c.height * .42); q.lineTo(c.width - 24, c.height - 56); q.fill();
  if (titulo) { q.fillStyle = '#fff6df'; q.font = '900 30px Inter, sans-serif'; q.textAlign = 'center'; q.fillText(titulo, c.width / 2, c.height - 24); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m);
  bloco(g, w + .06, .03, .03, cor('#3a2a1a'), x, y + h / 2, z, ry); bloco(g, w + .06, .03, .03, cor('#3a2a1a'), x, y - h / 2 - .03, z, ry);
}
// MÓVEIS COM A ARTE DO JOGO (27/12, Klistro: realismo dos Shorts): modelo 3D de assets/tiles/moveis3d.json. `tabuas` = altura das prateleiras do modelo,
// `z` = centro delas, `fundo` = quanto o modelo passa atrás do centro. preparaArte() carrega antes de decora().
const ARTE = { prateleira: { s: 'furniture_shelving_01_44', tabuas: [.15, .6, 1.1, 1.61], w: .9, z: -.2, fundo: .42 },
  gondola: { s: 'location_shop_generic_01_1', tabuas: [.12, .48, .82], w: 1.02, z: .03, fundo: .4 },
  balcao: { s: 'fixtures_counters_01_13', w: 1.03, h: .87, d: .6, z: -.16 },
  armario: { s: 'furniture_storage_02_0', fundo: .41 } };
export async function preparaArte() {
  const { movel3d } = await import('../cena.js');
  for (const a of Object.values(ARTE)) { const g = await movel3d(a.s); if (!g) throw new Error('interiores: sem modelo 3D de ' + a.s); a.modelo = comLuz(g); }
}
const movelJogo = (g, a, x, y, z, ry = 0) => { const o = a.modelo.clone(); o.position.set(x, y, z); o.rotation.y = ry; o.userData.movel = true; o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); g.add(o); return o; };
// estante de parede ou gôndola do jogo, com os itens nas prateleiras; (x, z) = centro, com o fundo a .21 atrás dele
function estante(g, x, z, ry, { tipo = 'prateleira', itens = [], tam = .24, semente = 1 }) {
  const a = ARTE[tipo], e = new THREE.Group(); e.position.set(x, 0, z); e.rotation.y = ry; g.add(e);
  const recuo = a.fundo - .21; movelJogo(e, a, 0, 0, recuo);
  a.tabuas.forEach((y, n) => { if (!itens.length) return; const nome = itens[(n + semente) % itens.length]; let px = -a.w / 2 + .09 + tam / 2;
    for (let i = 0; px < a.w / 2 - .06 - tam / 2 && i < 9; i++) { const s = semente * 31 + n * 7 + i; if (R(s) > .45) coisa(e, nome, tam * (.85 + R(s + 1) * .3), px, y + .022, recuo + a.z + (R(s + 2) - .5) * .08, (R(s + 3) - .5) * .7); px += tam * .92 + .03; } });
  return e;
}
const caixaPapelao = (g, x, y, z, s, ry, semente) => { const m = pintada('#b08a58', semente, c => { c.fillStyle = 'rgba(90,60,30,.55)'; c.fillRect(108, 0, 40, 256); c.strokeStyle = 'rgba(60,40,20,.6)'; c.lineWidth = 6; c.strokeRect(3, 3, 250, 250); });
  bloco(g, s, s * .72, s * .86, m, x, y, z, ry); };
function arara(g, x, z, ry, semente) {
  const a = new THREE.Group(); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a); const ferro = cor('#6d7276');
  for (const s of [-.62, .62]) bloco(a, .04, 1.55, .04, ferro, s); bloco(a, 1.3, .035, .035, ferro, 0, 1.52, 0);
  const tons = ['#3f5a39', '#7a5a36', '#2f4560', '#6b2f2a', '#4c4c45', '#8a7a4c'];
  for (let i = 0; i < 9; i++) { const px = -.52 + i * .13, m = pintada(tons[(i + semente) % tons.length], i + semente); bloco(a, .06, .62 + R(i + semente) * .2, .42, m, px, .72, 0, (R(i) - .5) * .14); bloco(a, .03, .13, .1, m, px, 1.34, 0); }
}
function luminaria(g, x, z, y = 2.45, raio = 2.2) {
  const peca = new THREE.Group(); peca.userData.suspenso = y; g.add(peca);   // some quando a câmera está acima dela (longo/motor.js)
  bloco(peca, .02, .35, .02, cor('#222'), x, y - .05, z);
  const cupula = new THREE.Mesh(new THREE.ConeGeometry(.22, .18, 16, 1, true), cor('#2e3b36', { side: THREE.DoubleSide })); cupula.position.set(x, y - .1, z); peca.add(cupula);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.5, 1.5) })); lamp.position.set(x, y - .17, z); peca.add(lamp);
  poca(g, x, .04, z, raio, 'rgba(255,190,110,', .16);
  const L = new THREE.PointLight('#ffbe76', 5.5, 6.5, 1.6); L.position.set(x, y - .3, z); g.add(L);
}
let BRILHO = null;
function poca(g, x, y, z, raio, rgb, a) {   // luz no chão: plano somado, sem custo de luz de verdade
  if (!BRILHO) { BRILHO = new Map(); }
  if (!BRILHO.has(rgb)) { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), gr = q.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, rgb + '1)'); gr.addColorStop(.55, rgb + '.4)'); gr.addColorStop(1, rgb + '0)'); q.fillStyle = gr; q.fillRect(0, 0, 128, 128); BRILHO.set(rgb, new THREE.CanvasTexture(c)); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(raio * 2, raio * 2), new THREE.MeshBasicMaterial({ map: BRILHO.get(rgb), transparent: true, opacity: a, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.userData.semLuz = true; g.add(m);
}
let MACIA = null;   // borda que some (27/12: as manchas de borda dura viravam ovais escuras no piso)
function macia() { if (MACIA) return MACIA; const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), gr = q.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,.8)'); gr.addColorStop(.5, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 64); return MACIA = new THREE.CanvasTexture(c); }
function sujeira(g, x0, z0, w, d, semente) {
  const papel = cor('#8f866f', { side: THREE.DoubleSide }), mancha = new THREE.MeshLambertMaterial({ color: '#2b1d10', map: macia(), transparent: true, opacity: .14, depthWrite: false });
  for (let i = 0; i < 20; i++) { const x = x0 + .3 + R(semente + i) * (w - .6), z = z0 + .5 + R(semente + i + .5) * (d - .8);
    if (i < 9) { const m = new THREE.Mesh(new THREE.CircleGeometry(.2 + R(i + semente) * .45, 20), mancha); m.rotation.x = -Math.PI / 2; m.position.set(x, .024 + i * .0002, z); g.add(m); }
    else { const m = new THREE.Mesh(new THREE.PlaneGeometry(.05 + R(i) * .08, .04 + R(i + 1) * .05), papel); m.rotation.set(-Math.PI / 2, 0, R(i + 2) * 6); m.position.set(x, .033, z); g.add(m); } }
}
// luz da janela do lado direito: facho inclinado no ar + mancha no chão
function sol(g, x0, z0, w, d) { for (let z = z0 + 1; z < z0 + d; z += 3) { poca(g, x0 + w - 1.4, .045, z + .5, 1.3, 'rgba(255,226,170,', .26); } }
function mesaBaixa(g, x, z, w, d, h, mat) {
  if (h > .7) {   // balcão: os do jogo em fila, na altura pedida
    const a = ARTE.balcao, aoX = w >= d, n = Math.max(1, Math.round((aoX ? w : d) / a.w)), p = (aoX ? w : d) / n;
    for (let i = 0; i < n; i++) { const t = -(n - 1) * p / 2 + i * p, o = movelJogo(g, a, x + (aoX ? t : a.z), 0, z - (aoX ? a.z : -t), aoX ? 0 : -Math.PI / 2); o.scale.set(p / a.w, h / a.h, (aoX ? d : w) / a.d); }
    return;
  }
  bloco(g, w, .06, d, mat, x, h - .06, z); for (const a of [-1, 1]) for (const b of [-1, 1]) bloco(g, .07, h - .06, .07, mat, x + a * (w / 2 - .08), 0, z + b * (d / 2 - .08)); }

const RECHEIO = {
  // o miolo (i 7..14, j 12..16) fica livre: é onde o personagem anda e onde o episódio põe o que a fala mostra
  loja(g, { x0, z0, w, d }) {
    const mad = pintada('#7c5a36', 3), metal = pintada('#59626a', 7);
    for (let i = 0; i < w - 1; i++) estante(g, x0 + 1 + i, z0 + .32, 0, { semente: i, tam: i % 3 ? .26 : .34, itens: i % 3 === 0 ? ['hikingbag_ground', 'schoolbag_ground', 'duffelbag_ground'] : i % 3 === 1 ? ['lantern_hurricane', 'handtorch', 'canteenclay_ground'] : ['firstaidkit_camping', 'lunchbox_ground', 'matchbox'] });
    for (let i = 0; i < 3; i++) arara(g, x0 + .75, z0 + 2 + i * 1.7, Math.PI / 2, i * 3);
    mesaBaixa(g, x0 + w - 1.6, z0 + 3.2, 1.0, 2.2, .92, mad); coisa(g, 'cashbox', .3, x0 + w - 1.6, .92, z0 + 2.5, -Math.PI / 2); coisa(g, 'radioblack_ground', .3, x0 + w - 1.6, .92, z0 + 3.3, -1.8); coisa(g, 'lantern_propane', .34, x0 + w - 1.6, .92, z0 + 4);
    // a barraca enrolada fica no canto (31/12, Klistro: tapava o gráfico) e a loja ganha gôndolas, araras e mercadoria fora do miolo
    coisa(g, 'greentent', 1.25, x0 + 1.3, .02, z0 + d - 2.7, Math.PI / 2 - .2); coisa(g, 'alice_pack_ground', .6, x0 + w - 3.2, .02, z0 + 1.2, .3);
    for (const [dx, n] of [[2.9, 0], [4.15, 1], [5.4, 2], [6.65, 3], [7.9, 4]]) estante(g, x0 + dx, z0 + 1.62, 0, { tipo: 'gondola', semente: n + 4, tam: .24, itens: [['canteenclay_ground', 'lunchbox_ground', 'matchbox'], ['lantern_hurricane', 'lantern_propane', 'handtorch'], ['canclosedsoup', 'canclosedchilli', 'canclosedpeas']][n % 3] });
    for (let i = 0; i < 2; i++) arara(g, x0 + w - .75, z0 + 5.1 + i * 1.6, -Math.PI / 2, 5 + i * 4);
    mesaBaixa(g, x0 + 1.5, z0 + d - 1.1, 1.5, .7, .6, mad); for (const [dx, n, l] of [[1.05, 'lantern_hurricane', .34], [1.5, 'canteenclay_ground', .26], [1.95, 'firstaidkit_camping', .3]]) coisa(g, n, l, x0 + dx, .6, z0 + d - 1.1, dx);
    for (const [n, l, dx, dz, ry] of [['hikingbag_ground', .5, 2.0, 4.6, 1.1], ['duffelbag_ground', .66, w - 2.0, 6.6, -.7], ['schoolbag_ground', .44, w - 1.7, 8.0, .6], ['propanetank', .5, w - .7, d - 1.0, 0], ['jerrycan', .46, w - 1.15, d - .8, .5]]) coisa(g, n, l, x0 + dx, .02, z0 + dz, ry);
    for (const [dx, dz, t] of [[w - .8, 4.1, .55], [w - .8, 3.55, .42]]) caixaPapelao(g, x0 + dx, 0, z0 + dz, t, dx + dz, Math.round(dz * 13)); coisa(g, 'bighikingbag_ground', .6, x0 + 1.9, .02, z0 + 1.15, -.2);
    for (const [x, z, s] of [[x0 + w - .7, z0 + 1, .6], [x0 + w - .7, z0 + 1.7, .5], [x0 + 1.1, z0 + d - 1.2, .65]]) caixaPapelao(g, x, 0, z, s, R(x + z), Math.round(x * 7));
    caixaPapelao(g, x0 + w - .72, .43, z0 + 1.02, .46, .4, 5);
    for (let i = 0; i < 4; i++) quadro(g, .85, .6, x0 + 1.5 + i * 2.9, 2.22, z0 + .09, 0, i, ['TRILHA', 'CAMPING', 'PESCA', 'KNOX'][i]);
    for (const [x, z] of [[x0 + 3, z0 + 2.6], [x0 + 8, z0 + 2.6], [x0 + 5.5, z0 + 5.6]]) luminaria(g, x, z);
  },
  mercado(g, { x0, z0, w, d }) {
    const metal = pintada('#8b9299', 11), branco = pintada('#d9d5c8', 13);
    for (let i = 0; i < w - 1; i++) estante(g, x0 + 1 + i, z0 + .32, 0, { semente: i, tam: .2, itens: [['canclosedcorn', 'canclosedpeas', 'canclosedsoup'], ['cereal', 'chips', 'chips2'], ['popbottleworld', 'juicebottle_orangejuice', 'milkbottle'], ['macandcheese', 'canclosedtomatoes', 'jarfoodtomatoes_ground']][i % 4] });
    for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) estante(g, x0 + 1.1, z0 + 2.2 + j * 1.05 + k * 3.4, Math.PI / 2, { tipo: 'gondola', semente: j + k * 3, itens: ['canclosedchilli', 'canclosedpotatoes', 'chips3', 'popcanred'], tam: .2 });
    for (let j = 0; j < 3; j++) estante(g, x0 + w - 1.0, z0 + 2.4 + j * 1.05, -Math.PI / 2, { tipo: 'gondola', semente: j + 7, itens: ['beercansixpack', 'bleachbottle', 'mayojar_ground'], tam: .24 });
    mesaBaixa(g, x0 + w - 2.2, z0 + 6.6, 1.8, .8, .9, pintada('#4a5a4a', 4)); coisa(g, 'cashbox', .3, x0 + w - 2.5, .9, z0 + 6.6, 3.1); coisa(g, 'paperbag_ground', .28, x0 + w - 1.8, .9, z0 + 6.55);
    for (const [x, z, n] of [[x0 + 2.4, z0 + 1.4, 'producebox_large'], [x0 + 3.1, z0 + 1.3, 'producebox_medium'], [x0 + w - 1.6, z0 + 1.3, 'producebox_extralarge']]) coisa(g, n, .6, x, .02, z, R(x));
    for (let i = 0; i < 16; i++) coisa(g, ['canopen', 'dentedcan', 'popcandiet', 'paperbag_ground'][i % 4], .14, x0 + 1.8 + R(i + 3) * (w - 3.6), .02, z0 + 1.2 + R(i + 9) * .9, R(i) * 6);
    for (const [x, z] of [[x0 + 3, z0 + 2.6], [x0 + 6.2, z0 + 2.6], [x0 + 9.4, z0 + 2.6], [x0 + 6, z0 + 6]]) luminaria(g, x, z);
  },
  garagem(g, { x0, z0, w, d }) {
    const metal = pintada('#6b7178', 17), mad = pintada('#6f5133', 19), painel = pintada('#8a6b45', 23, c => { c.fillStyle = 'rgba(30,20,10,.55)'; for (let i = 0; i < 100; i++) { c.beginPath(); c.arc(14 + (i % 10) * 25, 14 + Math.floor(i / 10) * 25, 2.4, 0, 7); c.fill(); } });
    bloco(g, 3.4, 1.1, .05, painel, x0 + 5.6, 1.05, z0 + .12);
    ['hammer', 'gardensawground', 'hacksawground', 'crowbar', 'lugwrench', 'hammer', 'gardensawground'].forEach((n, i) => { const o = coisa(g, n, n === 'crowbar' ? .7 : .45, x0 + 4.2 + i * .47, 1.55 + (i % 2) * .18, z0 + .2); o.rotation.set(Math.PI / 2, 0, i % 2 ? .25 : -.2); });
    mesaBaixa(g, x0 + 5.6, z0 + .62, 3.2, .75, .92, mad);
    for (let i = 0; i < 9; i++) coisa(g, ['painttinred_ground', 'jarglass_ground', 'nailsbox', 'painttinblue_ground', 'blowtorchground'][i % 5], .2, x0 + 4.2 + i * .34, .92, z0 + .5 + R(i) * .2, R(i + 4) * 6);
    for (const i of [0, 1, 2, 8, 9, 10]) if (i < w - 1) estante(g, x0 + 1 + i, z0 + .34, 0, { semente: i, tam: .26, itens: [['painttinwhite_ground', 'painttinred_ground', 'painttinblue_ground'], ['boxofjars', 'nailsbox', 'jarglass_ground'], ['jerrycan', 'bleachbottle', 'propanetank']][i % 3] });
    for (let i = 0; i < 4; i++) caixaPapelao(g, x0 + .7, i > 2 ? .43 : 0, z0 + 2 + (i % 3) * .8, .6, R(i) * .6 - .3, i);
    for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.3, .12, 10, 22), cor('#17181a')); t.rotation.x = Math.PI / 2; t.position.set(x0 + w - .8, .13 + i * .22, z0 + 1.2); t.castShadow = true; g.add(t); }
    coisa(g, 'jerrycan', .46, x0 + w - 1.5, .02, z0 + 1.1, .4); coisa(g, 'jerrycan', .46, x0 + w - 1.5, .02, z0 + 1.55, -.2); coisa(g, 'propanetank', .6, x0 + 1, .02, z0 + 5.4);
    for (const [x, z] of [[x0 + 5.6, z0 + 2.4], [x0 + 3, z0 + 5.4]]) luminaria(g, x, z);
    quadro(g, .8, .6, x0 + 9, 2.2, z0 + .09, 0, 2, 'MECÂNICA');
  },
  vestiario(g, { x0, z0, w, d }) {
    const mad = pintada('#8a6a44', 31);
    for (let i = 0; i < w - 1; i++) { const x = x0 + 1 + i; movelJogo(g, ARTE.armario, x, 0, z0 + .32 + ARTE.armario.fundo - .21); if (i === 3 || i === 5) coisa(g, 'schoolbag_ground', .36, x + .25, .02, z0 + 1.0, i); }
    for (const x of [x0 + 3.5, x0 + 8.5]) { mesaBaixa(g, x, z0 + 1.9, 1.8, .36, .46, mad); coisa(g, 'schoolbag_ground', .4, x - .4, .46, z0 + 1.9, .3); }
    for (let i = 0; i < 3; i++) quadro(g, .8, .55, x0 + 2.5 + i * 3.4, 2.28, z0 + .09, 0, i + 1, ['ESCOLA', 'AVISOS', 'MULDRAUGH'][i]);
    for (const [x, z] of [[x0 + 3.5, z0 + 2.8], [x0 + 8.5, z0 + 2.8]]) luminaria(g, x, z);
  },
};
// pátio de carros: vagas pintadas, fachada de oficina ao fundo, postes, pneus, tambores e caixas (nada no caminho dos carros)
export function patio(L) {
  const g = new THREE.Group(); g.userData.uid = 'patio';
  const faixa = cor('#cfc9b4'), parede = pintada('#9a7b5c', 51, c => { c.strokeStyle = 'rgba(50,30,18,.55)'; c.lineWidth = 3; for (let y = 0; y < 256; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(256, y); c.stroke(); for (let x = (y / 32) % 2 * 32; x < 256; x += 64) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 32); c.stroke(); } } });
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.1, 3.4), faixa); m.rotation.x = -Math.PI / 2; m.position.set(3.8 + i * 4.6, .02, 8.6); g.add(m); }
  bloco(g, 24, 2.9, .35, parede, 15.5, 0, 4.2); bloco(g, 24.4, .18, .6, cor('#3b332c'), 15.5, 2.9, 4.2);
  for (let i = 0; i < 7; i++) { const x = 5.5 + i * 3.3; bloco(g, 1.5, 1.15, .06, cor('#1d2a33'), x, 1.0, 4.4); bloco(g, 1.62, .07, .14, cor('#d8d2c0'), x, .93, 4.43); bloco(g, .05, 1.15, .08, cor('#d8d2c0'), x, 1.0, 4.43); }
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#26413a'; q.fillRect(0, 0, 1024, 128); q.strokeStyle = '#e9dfc4'; q.lineWidth = 8; q.strokeRect(10, 10, 1004, 108); q.fillStyle = '#f1e8cf'; q.font = '900 60px Inter, sans-serif'; q.textAlign = 'center'; q.fillText('OFICINA E ESTACIONAMENTO', 512, 88, 940);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const placa = new THREE.Mesh(new THREE.PlaneGeometry(7, .875), new THREE.MeshLambertMaterial({ map: t })); placa.position.set(15.5, 2.5, 4.42); g.add(placa);
  for (const x of [3.6, 12, 21, 28.4]) { bloco(g, .12, 3.4, .12, cor('#4a4f53'), x, 0, 5.4); bloco(g, .5, .12, .28, cor('#2e3236'), x, 3.34, 5.6); poca(g, x, .03, 6.6, 2.4, 'rgba(255,205,130,', .2); }
  for (const [x, z] of [[4.6, 5.2], [26.8, 5.2], [27.6, 5.4]]) for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.TorusGeometry(.32, .13, 10, 22), cor('#161719')); p.rotation.x = Math.PI / 2; p.position.set(x, .13 + i * .24, z); p.castShadow = true; g.add(p); }
  for (const [x, z, tom] of [[7.4, 5.0, '#8a4a2a'], [8.1, 5.2, '#2f5a6a'], [23.6, 5.0, '#8a4a2a']]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.33, .33, .9, 18), pintada(tom, Math.round(x))); b.position.set(x, .45, z); b.castShadow = true; g.add(b); }
  for (const [x, z, s] of [[18.4, 5.0, .7], [19.2, 5.1, .55], [11, 5.0, .6]]) caixaPapelao(g, x, 0, z, s, R(x) - .5, Math.round(x));
  sujeira(g, 2, 5, 27, 12, 61);
  L.raiz.add(g); return g;
}
export function decora(tipo, L, o = {}) {
  const c = { x0: 5, z0: 10, w: 12, d: 9, ...o }, g = new THREE.Group(); g.userData.uid = 'comodo_' + tipo;
  pisoFino(g, PISO[tipo][0], c.x0, c.z0, c.w, c.d); lambril(g, c.x0, c.z0, c.w, c.d, pintada(PISO[tipo][1], 41)); RECHEIO[tipo](g, c); sujeira(g, c.x0, c.z0, c.w, c.d, tipo.length * 13); sol(g, c.x0, c.z0, c.w, c.d);
  L.interior = true; L.raiz.add(g); return g;
}
export const ITENS_COMODO = ['hikingbag_ground', 'schoolbag_ground', 'duffelbag_ground', 'lantern_hurricane', 'handtorch', 'canteenclay_ground', 'firstaidkit_camping', 'lunchbox_ground', 'matchbox', 'cashbox', 'radioblack_ground', 'lantern_propane', 'greentent', 'alice_pack_ground', 'bighikingbag_ground',
  'canclosedcorn', 'canclosedpeas', 'canclosedsoup', 'cereal', 'chips', 'chips2', 'chips3', 'popbottleworld', 'juicebottle_orangejuice', 'milkbottle', 'macandcheese', 'canclosedtomatoes', 'jarfoodtomatoes_ground', 'canclosedchilli', 'canclosedpotatoes', 'popcanred', 'beercansixpack', 'bleachbottle', 'mayojar_ground', 'paperbag_ground', 'producebox_large', 'producebox_medium', 'producebox_extralarge', 'canopen', 'dentedcan', 'popcandiet',
  'hammer', 'gardensawground', 'hacksawground', 'crowbar', 'lugwrench', 'painttinred_ground', 'painttinblue_ground', 'painttinwhite_ground', 'jarglass_ground', 'nailsbox', 'blowtorchground', 'boxofjars', 'jerrycan', 'propanetank'];
