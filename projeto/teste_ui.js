// teste_ui.js — folha de contato das peças originais da interface (assets/ui-jogo/_index.json). Só desenha os png do jogo, sem retoque.
const q = new URLSearchParams(location.search), W = innerWidth, H = innerHeight;
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
const img = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const idx = await (await fetch('assets/ui-jogo/_index.json')).json();
g.fillStyle = '#1b1b1b'; g.fillRect(0, 0, W, H); g.font = '11px sans-serif'; g.textBaseline = 'top'; g.imageSmoothingEnabled = false;
const caber = (i, x, y, c) => { if (!i) { g.fillStyle = '#a22'; g.fillRect(x + 2, y + 2, c - 4, c - 4); return; }
  const k = Math.min(1, (c - 4) / i.width, (c - 4) / i.height), w = i.width * k, h = i.height * k; g.drawImage(i, x + (c - w) / 2, y + (c - h) / 2, w, h); };
const f = q.get('f');
if (!f) {   // resumo
  let y = 6; g.fillStyle = '#fff'; g.fillText('ui-jogo: ' + Object.values(idx.familias).reduce((n, v) => n + v.itens.length, 0) + ' peças em ' + Object.keys(idx.familias).length + ' famílias', 6, y); y += 18;
  for (const [k, v] of Object.entries(idx.familias)) {
    for (let n = 0; n < 9; n++) { const e = v.itens[Math.floor(n * v.itens.length / 9)]; g.fillStyle = '#2c2c2c'; g.fillRect(150 + n * 31, y, 30, 30); caber(await img(e.arquivo), 150 + n * 31, y, 30); }
    g.fillStyle = '#fff'; g.fillText(k, 6, y + 2); g.fillStyle = '#999'; g.fillText(v.itens.length + ' peças', 6, y + 16); y += 33;
  }
} else {
  const v = idx.familias[f], c = +(q.get('c') || 48), cols = Math.floor(W / c), lin = Math.floor((H - 20) / c), p = +(q.get('p') || 0);
  const itens = v.itens.slice(p * cols * lin, (p + 1) * cols * lin); let erros = 0;
  g.fillStyle = '#fff'; g.fillText(f + ' — ' + v.nome + ' (' + v.itens.length + '), pág. ' + p, 4, 4);
  for (let n = 0; n < itens.length; n++) { const x = (n % cols) * c, y = 20 + Math.floor(n / cols) * c;
    g.fillStyle = (n + Math.floor(n / cols)) % 2 ? '#2c2c2c' : '#353535'; g.fillRect(x, y, c, c); const i = await img(itens[n].arquivo); if (!i) erros++; caber(i, x, y, c); }
  if (erros) console.warn(erros + ' peça(s) sem arquivo em ' + f);
}
window.__done = true;
