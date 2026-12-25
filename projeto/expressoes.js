// EXPRESSÕES FACIAIS (Bruno, 22/12): o rosto do Project Zomboid é pintado na textura do corpo (media/textures/Body/*Body0N.png). Aqui a
// sobrancelha, o olho e a boca do PRÓPRIO jogo são recortados dessa textura e remontados (sobem, inclinam, fecham, curvam, abrem). Nada de
// desenho novo: as cores que faltam (boca aberta, vinco) saem da cor da boca e da pele do personagem. Vale para qualquer humanPZ (mesma máscara
// em todas as peles, homem e mulher; zumbi também). O jogo não anima o rosto: é expressão além do jogo (regra 14, decisão g): só reação, nunca informa.
//   rosto(h, 'medo')                     expressão inteira
//   rosto(h, 'medo', { peso: .6 })       parte do caminho entre neutro e ela (0 a 1)
//   rosto(h, { de: 'neutro', para: 'dor', k })   passagem contínua (k 0 a 1)
//   rosto(h, [['medo', .7], ['dor', .3]])  mistura de expressões
//   rosto(h, nome, { f })                f = quadro do vídeo: pisca sozinho (a cada 2,5–5 s, 5 quadros; não pisca com o olho fechado)
// Determinístico: depende só dos argumentos (os quadros renderizam fora de ordem).
// Medidas em texels do atlas de 256 (y para baixo). "in" = lado do nariz, "out" = lado da orelha.
//   sobIn, sobOut  sobe (+) ou desce (−) cada ponta da sobrancelha      junta  aproxima as sobrancelhas do nariz
//   olho           abertura (1 = a do jogo, 0 = fechado)                olharX, olharY  desloca a pupila
//   curva          canto da boca para cima (+) ou para baixo (−)        larg   largura da boca (1 = a do jogo)
//   abre           boca aberta (altura)      dente  0 a 1 mostra os dentes      torta  um canto mais alto      vinco  marca do nariz ao canto da boca
const N = { sobIn: 0, sobOut: 0, junta: 0, assim: 0, olho: 1, olharX: 0, olharY: 0, curva: 0, larg: 1, abre: 0, dente: 0, torta: 0, vinco: 0, bocaY: 0 };
export const EXPRESSOES = {
  neutro: { nome: 'Neutro', uso: 'o rosto do jogo, sem mudança' },
  sorriso: { nome: 'Sorriso leve', uso: 'deu certo, dica boa, despedida', sobIn: 1.2, sobOut: .3, olho: .9, curva: 1.7, larg: 1.3, vinco: .5 },
  alegria: { nome: 'Alegria', uso: 'subiu de nível, achou o item, resultado do episódio', sobIn: 2, sobOut: 1, olho: .75, curva: 2, larg: 1.4, abre: 2.8, dente: 1, vinco: .7 },
  tristeza: { nome: 'Tristeza', uso: 'perdeu o item, valeu menos do que parecia (moodles Triste e Deprimido)', sobIn: 2.1, sobOut: -1, olho: .75, olharY: .3, curva: -2.2, larg: 1.15, vinco: .3 },
  raiva: { nome: 'Raiva', uso: 'errou de novo, briga (moodle Bravo)', sobIn: -1.1, sobOut: .9, junta: .9, olho: .75, curva: -1.3, larg: 1.25, abre: 1.8, dente: 1, vinco: .7 },
  medo: { nome: 'Medo', uso: 'zumbi por perto, barulho (moodle Em Pânico)', sobIn: 2.3, sobOut: .5, junta: .3, olho: 1.5, curva: -1.2, larg: 1.25, abre: 2.5, dente: .8 },
  surpresa: { nome: 'Surpresa', uso: 'virada do roteiro, número inesperado', sobIn: 2.4, sobOut: 2.4, olho: 1.6, curva: 0, larg: .8, abre: 3.4 },
  dor: { nome: 'Dor', uso: 'ferimento, queda, mordida (moodle Com Dor)', sobIn: -.7, sobOut: -.1, junta: 1, olho: .22, curva: -.5, larg: 1.4, abre: 2, dente: 1, vinco: 1 },
  nojo: { nome: 'Nojo', uso: 'comida podre, corpo, lixo (moodle Enjoado)', sobIn: -.9, sobOut: .3, junta: .7, olho: .55, curva: -1.8, larg: 1.1, torta: 1.2, vinco: 1, bocaY: -.5 },
  cansado: { nome: 'Cansaço', uso: 'sono, exaustão (moodles Cansado e Exausto)', sobIn: .7, sobOut: -.8, olho: .4, olharY: .3, curva: -.7, larg: .95, abre: .6 },
  duvida: { nome: 'Dúvida', uso: 'pergunta da fala, comparação', sobIn: .2, sobOut: .3, assim: 2.7, olho: 1, curva: -.5, larg: .85, torta: .8 },
};
// moodle do jogo → expressão (para o episódio não escolher uma cara que contradiz o moodle da tela)
export const DO_MOODLE = { Panic: 'medo', Pain: 'dor', Injured: 'dor', Bleeding: 'dor', Tired: 'cansado', Endurance: 'cansado', Sick: 'nojo', FoodSick: 'nojo', Unhappy: 'tristeza', Bored: 'cansado', Angry: 'raiva', Stress: 'medo' };

const X0 = 106, Y0 = 24, W = 44, H = 30, CX = 128;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const cache = new WeakMap();
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return { c, x: c.getContext('2d', { willReadFrequently: true }) }; };
// peças do rosto, uma vez por personagem: pele limpa (peças apagadas pela pele em volta), sobrancelha, olho e boca com alfa = quanto diferem da pele
function pecas(h) { let P = cache.get(h); if (P) return P; const me = h.pz && h.pz.meshes && h.pz.meshes.body, m = me && me.material; if (!m || !m.map || !m.map.image || !m.map.image.getContext) return null;
  // a textura montada pode ser de outro personagem também (cache do pz.js): este fica com a sua cópia
  const im = m.map.image, S = im.width, s = S / 256, cv = tela(S, S); cv.x.drawImage(im, 0, 0); const mp = m.map.clone(); mp.image = cv.c; mp.source = new m.map.source.constructor(cv.c); mp.needsUpdate = true;
  // o brilho próprio do corpo (emissiveMap) usa a mesma textura: troca junto, senão o rosto antigo aparece por baixo
  const velho = m.map; ['map', 'emissiveMap'].forEach(c => { if (m[c] === velho || (m[c] && m[c].image === im)) m[c] = mp; });
  const w = Math.round(W * s), hh = Math.round(H * s), O = cv.x.getImageData(X0 * s, Y0 * s, w, hh), L = new ImageData(new Uint8ClampedArray(O.data), w, hh), at = (x, y) => (Math.round(cl(y, 0, hh - 1)) * w + Math.round(cl(x, 0, w - 1))) * 4;
  // apaga por interpolação vertical entre a pele de cima e a de baixo de cada peça (pontas em texels do atlas)
  const apaga = (x0, x1, y0, y1) => { for (let x = Math.round((x0 - X0) * s); x < (x1 - X0) * s; x++) { const a = at(x, (y0 - Y0) * s - 1), b = at(x, (y1 - Y0) * s + 1), n = (y1 - y0) * s;
      for (let y = 0; y <= n; y++) { const p = at(x, (y0 - Y0) * s + y), k = y / n; for (let c = 0; c < 3; c++) L.data[p + c] = lerp(O.data[a + c], O.data[b + c], k); } } };
  apaga(113.5, 126.8, 28.8, 36.6); apaga(129.2, 142.5, 28.8, 36.6); apaga(122.5, 133.5, 45.3, 49.6);
  const corta = (x0, x1, y0, y1, forca) => { const ww = Math.round((x1 - x0) * s), h2 = Math.round((y1 - y0) * s), t = tela(ww, h2), D = t.x.createImageData(ww, h2);
    for (let y = 0; y < h2; y++) for (let x = 0; x < ww; x++) { const p = at((x0 - X0) * s + x, (y0 - Y0) * s + y), q = (y * ww + x) * 4; let d = 0; for (let c = 0; c < 3; c++) { D.data[q + c] = O.data[p + c]; d = Math.max(d, Math.abs(O.data[p + c] - L.data[p + c])); }
      const borda = Math.min(1, (Math.min(x, ww - 1 - x) + 1) / s, (Math.min(y, h2 - 1 - y) + 1) / (s * .6)); D.data[q + 3] = 255 * cl(d / forca) * borda; }
    t.x.putImageData(D, 0, 0); return { c: t.c, x0, y0, w: x1 - x0, h: y1 - y0 }; };
  const med = (x0, x1, y0, y1, esc) => { const l = []; for (let y = y0; y < y1; y += .5) for (let x = x0; x < x1; x += .5) { const p = at((x - X0) * s, (y - Y0) * s); l.push([O.data[p], O.data[p + 1], O.data[p + 2]]); } l.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]); return l[Math.floor((l.length - 1) * (esc ? .06 : .5))]; };
  const pele = tela(w, hh); pele.x.putImageData(L, 0, 0);
  P = { S, s, cv, mp, O, pele: pele.c, w, hh, chave: '', sob: [corta(113.5, 127, 28.8, 32.6, 14), corta(129, 142.5, 28.8, 32.6, 14)], olho: [corta(116, 127, 32.3, 36.5, 22), corta(129, 140, 32.3, 36.5, 22)], boca: corta(122.5, 133.5, 45.3, 49.6, 20),
    cPele: med(118, 138, 37.5, 40), cBoca: med(124, 132, 46, 48.5, true), cSob: med(116, 126, 30, 32.5, true) };
  cache.set(h, P); return P; }
const rgb = (c, k = 1, a = 1) => `rgba(${c.map(v => Math.round(cl(v * k, 0, 255))).join(',')},${a})`;
function monta(P, e) { const { x } = P.cv, s = P.s; x.save(); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(P.pele, X0 * s, Y0 * s); x.scale(s, s);
  x.beginPath(); x.rect(X0, Y0, W, H); x.clip();
  [-1, 1].forEach((d, i) => { const O = P.olho[i], yb = 35.4, ab = cl(e.olho, 0, 1.7), cx = CX + d * 6.1;
    // olho: abre e fecha a partir da pálpebra de baixo; a pupila anda por dentro
    const arr = cl((ab - 1.12) / .3); x.globalAlpha = 1 - arr; if (ab > .12 && arr < 1) x.drawImage(O.c, O.x0 + e.olharX, yb - (yb - O.y0) * ab + e.olharY, O.w, O.h * ab); x.globalAlpha = 1;
    if (ab > 1.12) { const k = arr, y = 33.9;
      x.fillStyle = `rgba(240,234,226,${.95 * k})`; x.beginPath(); x.ellipse(cx, y, 2.9, 1.5, 0, 0, 7); x.fill(); x.strokeStyle = rgb(P.cSob, 1, k); x.lineWidth = .45; x.beginPath(); x.ellipse(cx, y, 2.9, 1.5, 0, Math.PI, 2 * Math.PI); x.stroke();
      x.fillStyle = `rgba(24,24,28,${k})`; x.beginPath(); x.ellipse(cx + d * -.3 + e.olharX, y + .1 + e.olharY, .95, 1.05, 0, 0, 7); x.fill(); }
    if (ab < .6) { x.strokeStyle = rgb(P.cSob, 1, cl((.6 - ab) / .35)); x.lineWidth = .55; x.beginPath(); x.moveTo(cx - 3.2, 34.5); x.quadraticCurveTo(cx, 35.7, cx + 3.2, 34.5); x.stroke(); }
    // sobrancelha: coluna por coluna, do nariz à orelha (a peça do jogo inclina sem borrar)
    const B = P.sob[i], n = Math.round(B.w * s), a = i === 1 ? e.assim : 0; for (let c = 0; c < n; c++) { const px = B.x0 + (c + .5) / s, u = cl(((px - CX) * d - 1.5) / 11), dy = lerp(e.sobIn, e.sobOut, u) + a * (1 - .35 * u);
      // subiu: cai na testa clara; a segunda passada devolve o escuro da sobrancelha do jogo
      for (let q = 0; q < (dy > .8 ? 3 : 1); q++) x.drawImage(B.c, c, 0, 1, B.c.height, B.x0 + c / s - d * e.junta * (1 - u * .5), B.y0 - dy, 1.35 / s, B.h); } });
  // vinco: da asa do nariz ao canto da boca, na sombra da própria pele
  if (e.vinco > 0) [-1, 1].forEach(d => { x.strokeStyle = rgb(P.cPele, .74, .2 * e.vinco); x.lineWidth = 1.3; x.lineCap = 'round'; x.beginPath(); x.moveTo(CX + d * 4.2, 43); x.quadraticCurveTo(CX + d * 6, 44, CX + d * (5.4 * e.larg + .6), 46.4 - e.curva * .4); x.stroke(); });
  // boca: metade de cima e de baixo dos lábios do jogo; aberta = o vão entre elas, na cor da boca escurecida
  const M = P.boca, n = Math.round(M.w * s), ym = 47.1, hw = 5.2 * e.larg, yc = u => { const w = cl(u * 1.25, -1, 1); return -e.curva * (w * w - .35) * 1.25 - e.torta * w * .8 + e.bocaY; }, vao = u => e.abre * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u), 2.4)));
  if (e.abre > .05) { const vol = (f0, f1) => { x.beginPath(); for (let k = 0; k <= 24; k++) { const u = -.94 + 1.88 * k / 24; x.lineTo(CX + u * hw * .86, ym + yc(u) + vao(u) * f0); } for (let k = 24; k >= 0; k--) { const u = -.94 + 1.88 * k / 24; x.lineTo(CX + u * hw * .86, ym + yc(u) + vao(u) * f1); } x.closePath(); x.fill(); };
    x.fillStyle = `rgb(${P.cBoca.map((v, i) => Math.round(v * [.34, .13, .12][i])).join()})`; vol(-.4, .8); if (e.dente > 0) { x.fillStyle = `rgba(238,230,212,${.95 * e.dente})`; vol(-.22, e.abre < 2 ? .6 : .24); } }
  for (let c = 0; c < n; c++) { const u = ((c + .5) / n - .5) * 2, dx = CX + u * (M.w / 2) * e.larg, v = vao(cl(Math.abs(u) * 1.06)), hm = (ym - M.y0) / M.h, H1 = M.c.height * hm;
    x.drawImage(M.c, c, 0, 1, H1, dx, M.y0 + yc(u) - v * .35, 1.4 * e.larg / s, ym - M.y0); x.drawImage(M.c, c, H1, 1, M.c.height - H1, dx, ym + yc(u) + v * .75, 1.4 * e.larg / s, M.h - (ym - M.y0)); }
  x.restore(); }
// piscada natural: instantes fixos por bloco de 110 quadros (hash do bloco), 5 quadros
export const pisca = f => { const b = Math.floor(f / 110), r = Math.abs(Math.sin(b * 127.1 + 3.7) * 43758.5453) % 1, d = f - (b * 110 + 12 + Math.floor(r * 80)); return d < 0 || d > 4 ? 1 : [.45, .05, 0, .3, .75][Math.floor(d)]; };
const ficha = n => ({ ...N, ...(typeof n === 'string' ? EXPRESSOES[n] || (console.error('KIT: expressão desconhecida', n), {}) : n || {}) });
const mistura = (a, b, k) => { const o = {}; for (const c in N) o[c] = lerp(a[c], b[c], k); return o; };
export function rosto(h, nome = 'neutro', o = {}) { const P = pecas(h); if (!P) return null;
  // lista [[nome, peso], …]: soma das diferenças para o neutro (duas reações encostadas passam de uma para a outra sem salto)
  const soma = l => { const o2 = { ...N }, t = Math.max(1, l.reduce((a, x) => a + x[1], 0)); l.forEach(([n, w]) => { const q = ficha(n); for (const c in N) o2[c] += (q[c] - N[c]) * w / t; }); return o2; };
  const e = Array.isArray(nome) ? soma(nome) : nome && nome.para ? mistura(ficha(nome.de || 'neutro'), ficha(nome.para), cl(nome.k ?? 1)) : mistura(N, ficha(nome), cl(o.peso ?? 1));
  if (o.olharX != null) e.olharX = o.olharX; if (o.olharY != null) e.olharY = o.olharY; if (o.f != null && e.olho > .3) e.olho *= pisca(o.f);
  const chave = Object.keys(N).map(c => e[c].toFixed(2)).join(); if (chave === P.chave) return e; P.chave = chave; P.cv.c.__chave = chave;   // impressao.js: o que está pintado neste canvas
  if (Object.keys(N).every(c => Math.abs(e[c] - N[c]) < .005)) P.cv.x.putImageData(P.O, X0 * P.s, Y0 * P.s); else monta(P, e);
  P.mp.needsUpdate = true; return e; }
