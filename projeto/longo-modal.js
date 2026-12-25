// MODAIS DO VÍDEO LONGO 16:9 — a mesma linguagem do Q.bloco dos Shorts (ep-core.js), em coluna: quadro escuro com borda na cor do assunto, ícone
// do jogo com sombra sobre um disco de luz, cabeçalho em mono, faixa ✓ / ✕ / ! na nota em destaque, número que conta, brilho que passa na entrada.
// Tudo é função pura do tempo (nada de animação CSS): o render em pedaços dá o mesmo quadro sempre.
const clamp = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const mola = v => { v = clamp(v); return v >= 1 ? 1 : 1 - Math.pow(2, -9 * v) * Math.cos(v * 9.5); };   // entra passando um pouco e assenta (snapSettle)
const img = (n, sz) => `<img src="./assets/items/${n}.png" style="width:${sz}px;height:${sz}px">`;
const PATH = { ok: 'M8 24L19 35L38 11', nao: 'M11 11L35 35M35 11L11 35', alerta: 'M23 9L23 28M23 37L23 38', nota: 'M23 20L23 37M23 9L23 10' };
const marca = (k, cor) => `<svg width="30" height="30" viewBox="0 0 46 46"><path d="${PATH[k]}" fill="none" stroke="${cor}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const COR = { R: '#ff5a64', V: '#8fe04a', A: '#ffb020', B: '#efe5cf', Az: '#8ecbff' };
const FAIXA = { [COR.V]: ['ok', 'BOM'], [COR.R]: ['nao', 'CUIDADO'], [COR.A]: ['alerta', 'ATENÇÃO'], [COR.B]: ['nota', 'ANOTE'], [COR.Az]: ['nota', 'ANOTE'] };
// número dentro do valor ("Água 70", "Fresco por 2 anos"): conta até ele. Com dois números ou mais ("2 a 4") fica parado
const contar = (v, k) => { const m = v.match(/\d+/g); if (!m || m.length !== 1 || +m[0] < 3) return v; return v.replace(m[0], String(Math.round(+m[0] * sm(k)))); };
const div = (pai, cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; pai.appendChild(d); return d; };

// caps: [{ nome, icone }] · notas: [{ cap, em (s), ic, r, v, cor, barra? (0..1) }] em ordem de tempo
export function criaModais({ painel, grande, caps, notas }) {
  const topo = div(painel, 'topo'), selo = div(topo, 'selo'), cab = div(topo, 'cab'), sobre = div(cab, 'sobre'), titulo = div(cab, 'titulo'), tag = div(topo, 'tag');
  const filete = div(painel, 'filete'), palco = div(painel, 'palco'), hist = div(painel, 'hist'), trilho = div(painel, 'trilho'), andou = div(trilho, 'andou'), varre = div(painel, 'varre');
  for (const n of notas) {
    const [m, palavra] = FAIXA[n.cor] || FAIXA[COR.B];
    n.el = div(palco, 'dest', `<div class="faixa" style="background:${n.cor}">${marca(m, '#14110d')}<span>${palavra}</span></div>` +
      `<div class="corpo"><div class="disco" style="--luz:${n.cor}">${img(n.ic, 92)}</div><div class="txt"><div class="r">${n.r}</div><div class="v" style="color:${n.cor}">${n.v}</div></div></div>` +
      (n.barra != null ? `<div class="barra"><i style="background:${n.cor}"></i></div>` : ''));
    n.val = n.el.querySelector('.v'); n.ico = n.el.querySelector('img'); n.bar = n.el.querySelector('.barra i'); n.el.style.borderColor = n.cor;
    n.linha = div(hist, 'linha', `<div class="disco p" style="--luz:${n.cor}">${img(n.ic, 46)}</div><div class="r">${n.r}</div><div class="v" style="color:${n.cor}">${n.v}</div>`);
  }
  let capAtual = -1;
  return {
    // op = opacidade; t0 = entrada do painel no capítulo; prog = 0..1 do capítulo
    painel({ t, cap, op, t0, prog }) {
      painel.style.opacity = op; if (op <= 0) return;
      const e = mola((t - t0) / .55); painel.style.transform = `translate(${(1 - e) * -70}px, ${(1 - e) * 14}px) scale(${1 + (1 - e) * .05})`;
      if (cap !== capAtual) { capAtual = cap; selo.innerHTML = img(caps[cap].icone, 54); sobre.textContent = 'CAPÍTULO ' + cap; titulo.textContent = caps[cap].nome; }
      const meus = notas.filter(n => n.cap === cap && t >= n.em), atual = meus[meus.length - 1], antes = meus.slice(-4, -1), total = notas.filter(n => n.cap === cap).length;
      tag.textContent = `${meus.length}/${total}`;
      const cor = atual ? atual.cor : COR.B; painel.style.borderColor = cor + '8a'; filete.style.background = tag.style.background = cor;
      painel.style.boxShadow = `0 26px 60px rgba(0,0,0,.62), 0 5px 14px rgba(0,0,0,.5), 0 0 46px ${cor}26, inset 0 1px 0 rgba(255,255,255,.09)`;
      for (const n of notas) {
        const eh = n === atual; n.el.style.display = eh ? 'block' : 'none'; n.linha.style.display = antes.includes(n) ? 'flex' : 'none';
        if (!eh) continue;
        const d = t - n.em, a = mola(d / .42); n.el.style.opacity = sm(d / .14); n.el.style.transform = `translateY(${(1 - a) * 26}px) scale(${1 + (1 - a) * .1})`;
        n.val.textContent = ''; n.val.innerHTML = /</.test(n.v) ? n.v : contar(n.v, d / .6);
        n.ico.style.transform = `translateY(${Math.sin(t * 2.1) * 2.5}px) scale(${1 + Math.max(0, .35 - d) * .9})`;
        if (n.bar) n.bar.style.transform = `scaleX(${Math.max(.02, n.barra * sm((d - .15) / .6))})`;
      }
      const d0 = atual ? t - atual.em : 9;
      antes.forEach((n, i) => { n.linha.style.opacity = .55 + .2 * i; n.linha.style.transform = `translateY(${i === antes.length - 1 ? (1 - sm(d0 / .3)) * -18 : 0}px)`; });
      andou.style.transform = `scaleX(${clamp(prog)})`; andou.style.background = cor;
      const v = clamp((d0 - .05) / .7); varre.style.opacity = d0 < .8 ? .9 : 0; varre.style.transform = `translateX(${-260 + v * 1000}px) skewX(-18deg)`;
    },
    // número grande: [valor, legenda, cor, ícone]; a = 0..1 (entrada/saída), d = segundos desde a entrada
    grande({ g, a, d, comPainel }) {
      grande.style.opacity = g ? a : 0; if (!g || a <= 0) return;
      const [v, sub, cor, ic] = g;
      if (grande.dataset.k !== v + sub) { grande.dataset.k = v + sub; grande.innerHTML = `<div class="cartao" style="border-color:${cor}"><div class="disco g" style="--luz:${cor}">${img(ic, 96)}</div><div><div class="g-val" style="color:${cor}"></div><div class="g-sub">${sub}</div></div><div class="varre"></div></div>`; }
      grande.style.left = comPainel ? '660px' : '0';
      const e = mola(d / .5), cartao = grande.firstChild; cartao.style.transform = `translateY(${(1 - e) * 46}px) scale(${1 + (1 - e) * .16})`;
      cartao.style.boxShadow = `0 26px 60px rgba(0,0,0,.65), 0 0 60px ${cor}30, inset 0 1px 0 rgba(255,255,255,.09)`;
      cartao.querySelector('.g-val').textContent = contar(v, d / .6);
      const s = cartao.querySelector('.varre'), k = clamp((d - .1) / .8); s.style.opacity = d < 1 ? .9 : 0; s.style.transform = `translateX(${-300 + k * 1500}px) skewX(-18deg)`;
    }
  };
}
