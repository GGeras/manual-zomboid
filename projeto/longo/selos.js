// SELOS — o ícone do jogo, grande, quando a narração cita item, traço, profissão ou aviso (30/12, Klistro: "ícones de um tamanho bem
// visual... sempre que referenciar algo do jogo que tenha ícone, adicione harmonicamente e padronizado"). Um padrão só: faixa de cima na
// cor do tipo, ícone do jogo em pixel nítido e o nome do jogo embaixo. Entram na palavra dita; os citados juntos ficam lado a lado.
// Lista do vídeo: longo-<id>.selos.js -> [{ f: número da fala, diz: palavra, ic, nome, tipo, k?: faixa, nivel?: 1..4 (moodle) }]
import { quandoDito } from './modal.js';
const clamp = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const mola = v => { v = clamp(v); return v >= 1 ? 1 : 1 - Math.pow(2, -9 * v) * Math.cos(v * 9.5); };

export const TIPOS = {
  item: { k: 'ITEM', c: '#e9dcc0' }, bom: { k: 'TRAÇO POSITIVO', c: '#8fe04a', sinal: '+' }, ruim: { k: 'TRAÇO NEGATIVO', c: '#ff5a64', sinal: '−' },
  prof: { k: 'PROFISSÃO', c: '#ffd45a' }, aviso: { k: 'AVISO DO JOGO', c: '#ffb020' },
};

// moodle como no jogo: fundo na cor do nível (cinza → vermelho), contorno e desenho; o resto é o PNG do jogo em pixel nítido
const ARTE = new Map(), carrega = src => { if (!ARTE.has(src)) { const i = new Image(); ARTE.set(src, new Promise(ok => { i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; })); } return ARTE.get(src); };
export const ehMoodle = n => /^(Mood|Status)_/.test(n);
export const caminhoIcone = n => ehMoodle(n) ? `./assets/moodles/${n}.png` : `./assets/items/${n}.png`;
export function icone(n, px, nivel = 0) {
  if (!ehMoodle(n)) { const i = new Image(); i.src = caminhoIcone(n); i.className = 'ic-jogo'; i.style.width = i.style.height = `${px}px`; return { el: i, pronto: carrega(i.getAttribute('src')) }; }
  const c = document.createElement('canvas'); c.width = c.height = 128; c.style.width = c.style.height = `${px}px`;
  const k = (nivel || 1) / 4, cor = `rgb(${[.5 + .5 * k, .5 - .5 * k, .5 - .5 * k].map(v => Math.round(v * 255)).join(',')})`;
  const pronto = Promise.all(['_Moodles_BGsolid', '_Moodles_BGoutline', n].map(a => carrega(`./assets/moodles/${a}.png`))).then(([fundo, borda, arte]) => {
    const x = c.getContext('2d');
    if (fundo) { x.drawImage(fundo, 0, 0, 128, 128); x.globalCompositeOperation = 'source-in'; x.fillStyle = nivel ? cor : '#5b554c'; x.fillRect(0, 0, 128, 128); x.globalCompositeOperation = 'source-over'; }
    for (const a of [borda, arte]) if (a) x.drawImage(a, 0, 0, 128, 128);
  });
  return { el: c, pronto };
}

const CSS = `
.ic-jogo { image-rendering: pixelated; object-fit: contain; filter: drop-shadow(0 4px 6px rgba(0,0,0,.55)); }
#selos { position: absolute; inset: 0; pointer-events: none; z-index: 13; }
.selo-c { position: absolute; box-sizing: border-box; display: none; flex-direction: column; overflow: hidden; border-radius: 20px; border: 3px solid var(--c);
  background: linear-gradient(180deg, rgba(30,24,19,.94), rgba(13,11,9,.95)); box-shadow: 0 18px 40px rgba(0,0,0,.55), 0 0 0 5px rgba(0,0,0,.28); }
.selo-k { flex: none; height: 36px; display: flex; align-items: center; justify-content: center; background: var(--c); color: #16120e; font: 900 17px/1 var(--mono); letter-spacing: 2px; white-space: nowrap; }
.selo-i { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; background: radial-gradient(60% 60% at 50% 50%, rgba(255,232,180,.22), rgba(255,232,180,0)); }
.selo-n { flex: none; min-height: 62px; display: flex; align-items: center; justify-content: center; padding: 0 8px 8px; text-align: center; font: 900 27px/1.08 Inter, sans-serif; color: #fff1cf; text-shadow: 0 3px 8px rgba(0,0,0,.7); }
.selo-s { position: absolute; right: 10px; top: 46px; width: 46px; height: 46px; border-radius: 50%; background: var(--c); color: #16120e; font: 900 38px/43px Inter, sans-serif; text-align: center; box-shadow: 0 4px 10px rgba(0,0,0,.5); }
.selo-b { position: absolute; top: 0; bottom: 0; width: 46%; background: linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.26), rgba(255,255,255,0)); transform: skewX(-18deg); }
.selo-c.min .selo-k { height: 26px; font-size: 12px; letter-spacing: 1px; }
.selo-c.min .selo-n { min-height: 44px; font-size: 19px; }
.selo-c.min .selo-s { width: 30px; height: 30px; font: 900 26px/28px Inter, sans-serif; top: 32px; right: 6px; }
`;

// até três: em cima à direita (um ou dois grandes); quatro ou mais: a fileira de baixo, como a barra de itens. [largura, altura, ícone]
const TAM = { 1: [290, 320, 192], 2: [256, 292, 160], 9: [168, 190, 96] };
const VIVE = 2.6, VAO = 16;

export function criaSelos({ main, selos, linhaDe, T, fimDe, VOZ, moodleEm = () => false }) {
  const est = document.createElement('style'); est.textContent = CSS; document.head.appendChild(est);
  const el = document.createElement('div'); el.id = 'selos'; main.appendChild(el);
  const tomadasDa = f => linhaDe.reduce((a, l, k) => (l === f && a.push(k), a), []);
  const L = [];
  for (const s of selos) {
    const ks = tomadasDa(s.f); if (!ks.length) continue;
    const ini = T[ks[0]], fim = fimDe(ks[ks.length - 1]), dito = quandoDito(ks.flatMap(k => VOZ.palavras[k] || []), [s.diz], ini - .05);
    if (dito == null) console.warn('selos: palavra não achada', s.f, s.diz);
    const em = Math.max(ini + .08, (dito ?? ini + .3) - .12);
    if (s.tipo === 'aviso' && moodleEm(em, em + 2, s.ic)) continue;   // o moodle do jogo já está na tela: não repete
    L.push({ ...s, em, fimFala: fim });
  }
  L.sort((a, b) => a.em - b.em);
  const grupos = [];
  for (const s of L) { const g = grupos[grupos.length - 1], u = g?.[g.length - 1]; if (u && s.em - u.em < VIVE && (s.f === u.f || s.em - u.em < 1.4)) g.push(s); else grupos.push([s]); }
  const prontos = [];
  grupos.forEach((g, gi) => {
    const u = g[g.length - 1], prox = grupos[gi + 1]?.[0];
    g.ini = g[0].em; g.fim = Math.min(u.em + VIVE, Math.max(u.fimFala + .5, u.em + 1.5), prox ? prox.em - .04 : 1e9);
    const n = g.length, fila = n > 2, [w, h, px] = TAM[fila ? 9 : n], cols = n, linhas = 1;
    // com moodle do jogo na lateral direita de cima, o selo desce para o canto de baixo
    const baixo = n > 3 || moodleEm(g.ini, g.fim), larg = cols * w + (cols - 1) * VAO, x0 = n > 3 ? (1920 - larg) / 2 : 1920 - 52 - larg, y0 = baixo ? 1080 - 52 - (linhas * h + (linhas - 1) * VAO) : 116;
    g.x0 = x0; g.y0 = y0; g.larg = larg; g.alto = linhas * h + (linhas - 1) * VAO; g.baixo = baixo;
    g.forEach((s, i) => {
      const t = TIPOS[s.tipo || 'item'], c = document.createElement('div'); c.className = 'selo-c' + (fila ? ' min' : ''); c.style.setProperty('--c', t.c);
      c.style.left = `${x0 + (i % cols) * (w + VAO)}px`; c.style.top = `${y0 + Math.floor(i / cols) * (h + VAO)}px`; c.style.width = `${w}px`; c.style.height = `${h}px`;
      c.innerHTML = `<div class="selo-k">${s.k || t.k}</div><div class="selo-i"></div><div class="selo-n">${s.nome}</div>${t.sinal ? `<div class="selo-s">${t.sinal}</div>` : ''}<div class="selo-b"></div>`;
      const ic = icone(s.ic, /^trait_/.test(s.ic) ? Math.min(144, Math.floor(px / 18) * 18) : px, s.nivel);   // traço é pixel 18×18: múltiplo inteiro, até 8× (maior vira mosaico)
      c.querySelector('.selo-i').appendChild(ic.el); prontos.push(ic.pronto);
      el.appendChild(c); s.c = c; s.ic_ = ic.el; s.brilho = c.querySelector('.selo-b'); s.i = i;
    });
  });
  return {
    pronto: Promise.all(prontos), grupos,
    tempos: () => L.map(s => [s.em, s.tipo === 'item' || !s.tipo ? 'selo' : 'selo_traco']),
    // selo em cima do personagem (31/12, portão LM08: plano fechado, a fileira de baixo cobria o tronco): o grupo desce para a coluna
    // da esquerda, embaixo da ficha, onde o diretor já não deixa o corpo entrar. medir(t) -> { corpo: [x,y,w,h] | null, ficha: idem }
    ajusta(medir) {
      const sobre = (c, [x, y, w, h]) => Math.max(0, Math.min(c[0] + c[2], x + w) - Math.max(c[0], x)) * Math.max(0, Math.min(c[1] + c[3] * (y >= 700 ? .6 : 1), y + h) - Math.max(c[1], y)) / Math.max(1, c[2] * c[3]);
      for (const g of grupos) {
        const am = []; for (let t = g.ini + .2; t < g.fim; t += .25) am.push(medir(t));
        const pior = caixa => Math.max(0, ...am.map(m => m.corpo ? sobre(m.corpo, caixa) : 0)), antes = pior([g.x0, g.y0, g.larg, g.alto]);
        if (antes <= .05) continue;
        const n = g.length, cols = Math.min(3, n), [w, h] = TAM[n > 2 ? 9 : n], linhas = Math.ceil(n / cols), larg = cols * w + (cols - 1) * VAO, alto = linhas * h + (linhas - 1) * VAO;
        const x0 = 56, y0 = Math.max(440, ...am.map(m => m.ficha ? m.ficha[1] + m.ficha[3] + 20 : 0));
        if (y0 + alto > 1064 || pior([x0, y0, larg, alto]) >= antes) continue;
        Object.assign(g, { x0, y0, larg, alto, baixo: true });   // baixo: não limita o diretor pela direita
        g.forEach((s, i) => { s.c.style.left = `${x0 + (i % cols) * (w + VAO)}px`; s.c.style.top = `${y0 + Math.floor(i / cols) * (h + VAO)}px`; });
      }
    },
    // borda esquerda do selo mais largo que aparece em cima, à direita, entre a e b (o diretor não deixa o personagem atrás dele)
    limite(a, b) { let x = null; for (const g of grupos) if (!g.baixo && g.ini < b - .3 && g.fim > a + .3) x = Math.min(x ?? 1e9, g.x0 - 24); return x; },
    areas: t => grupos.filter(g => t >= g.ini && t < g.fim).map(g => [g.x0, g.y0, g.larg, g.alto]),
    caixas: () => L.filter(s => s.c.style.display === 'flex' && +s.c.style.opacity > .5).map(s => { const r = s.c.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); }),
    quadro(t, esconde = false) {
      for (const g of grupos) for (const s of g) {
        const d = t - s.em, vivo = !esconde && d >= 0 && t < g.fim;
        s.c.style.display = vivo ? 'flex' : 'none'; if (!vivo) continue;
        const sai = sm((t - (g.fim - .26)) / .26), a = mola(d / .5);
        s.c.style.opacity = sm(d / .1) * (1 - sai);
        s.c.style.transform = `translate(${sai * 90}px, ${Math.sin(t * 2.1 + s.i) * 3}px) scale(${.35 + .65 * a})`;
        s.ic_.style.transform = `scale(${1 + .28 * Math.max(0, 1 - d / .55)}) rotate(${Math.sin(d * 9) * 9 * Math.exp(-d * 3.2)}deg)`;
        s.brilho.style.left = `${-70 + 250 * sm((d - .22) / .6)}%`;
      }
    },
  };
}
