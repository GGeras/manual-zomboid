// MODAIS DO VÍDEO LONGO 16:9 — a mesma linguagem do Q.bloco dos Shorts (ep-core.js), em coluna, com geometria FIXA (25/12, rascunho 3; Bruno:
// "harmonia no posicionamento, padronização e dinâmica/reativa durante todo o momento de exibição, sincronizada com o contexto"): cabeçalho,
// cartão do destaque sempre do mesmo tamanho (faixa ✓ / ✕ / ! / i com a voz mexendo, ícone com raios e anel de tempo, valor que acende na
// palavra falada, uma faixa de detalhe desenhada a partir do próprio valor), três linhas de histórico sempre no mesmo lugar e a barra do
// capítulo em pedaços (um por dica). Tudo é função pura do tempo (sem animação CSS): o render em pedaços dá o mesmo quadro sempre.
const clamp = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const mola = v => { v = clamp(v); return v >= 1 ? 1 : 1 - Math.pow(2, -9 * v) * Math.cos(v * 9.5); };   // entra passando um pouco e assenta (snapSettle)
const img = (n, sz) => `<img src="./assets/items/${n}.png" style="width:${sz}px;height:${sz}px">`;
const PATH = { ok: 'M8 24L19 35L38 11', nao: 'M11 11L35 35M35 11L11 35', alerta: 'M23 9L23 28M23 37L23 38', nota: 'M23 20L23 37M23 9L23 10' };
const marca = (k, cor) => `<svg width="30" height="30" viewBox="0 0 46 46"><path d="${PATH[k]}" fill="none" stroke="${cor}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const COR = { R: '#ff5a64', V: '#8fe04a', A: '#ffb020', B: '#efe5cf', Az: '#8ecbff' };
const FAIXA = { [COR.V]: ['ok', 'BOM'], [COR.R]: ['nao', 'CUIDADO'], [COR.A]: ['alerta', 'ATENÇÃO'], [COR.B]: ['nota', 'ANOTE'], [COR.Az]: ['nota', 'ANOTE'] };
// número dentro do valor ("Água 70", "Fresco por 2 anos"): entra com um salto, sempre com o valor certo
const salto = (txt, d) => /\d/.test(txt) && d > 0 && d < .7 ? 1 + .3 * Math.sin(clamp(d / .7) * Math.PI) : 1;
const div = (pai, cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; pai.appendChild(d); return d; };

// ---------- a palavra falada ----------
const limpa = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const NUMEROS = { 1: 'um uma primeiro', 2: 'dois duas segunda segundo', 3: 'tres terceiro terceira', 4: 'quatro quarto', 5: 'cinco', 6: 'seis', 8: 'oito', 10: 'dez', 14: 'quatorze catorze', 21: 'vinte', 25: 'vinte', 26: 'vinte', 28: 'vinte', 30: 'trinta', 40: 'quarenta', 45: 'quarenta', 60: 'sessenta', 70: 'setenta', 80: 'oitenta', 280: 'duzentos' };
const VAZIAS = new Set(['para', 'com', 'sem', 'que', 'por', 'uma', 'nao', 'mais', 'menos', 'pode', 'depois', 'antes', 'mesmo', 'cada', 'quer', 'ainda', 'tambem', 'dentro']);
const bate = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && a.slice(0, Math.min(5, a.length, b.length)) === b.slice(0, Math.min(5, a.length, b.length)));
function chaves(texto) {
  const out = [];
  for (const bruto of texto.replace(/<[^>]+>/g, '').split(/[\s·,()]+/)) {
    const n = bruto.match(/^\D?(\d+)/); if (n && NUMEROS[+n[1]]) { out.push(...NUMEROS[+n[1]].split(' ')); continue; }
    const w = limpa(bruto); if (w.length >= 3 && !VAZIAS.has(w)) out.push(w);
  }
  return out;
}
// quando a narração diz a primeira palavra-chave de `textos` (valor antes do rótulo), a partir de `apos`; null se não disser
export function quandoDito(fala, textos, apos = 0) {
  for (const texto of textos) { const ks = chaves(texto); for (const [w, ini] of fala || []) { if (ini < apos) continue; const x = limpa(w); if (ks.some(k => bate(x, k))) return ini; } }
  return null;
}

// ---------- faixa de detalhe: o valor desenhado (nada além do que o próprio valor diz) ----------
const MESES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const CONTAVEL = /(semente|pedra|minhoca|cocho|ingrediente|repolho|batata|tomate|cenoura|ovo|anos?\b)/i;
function detalhe(n) {
  const v = n.v.replace(/<[^>]+>/g, ''), txt = limpa(v), palavras = v.split(/[\s·]+/).map(limpa);
  const meses = palavras.map(w => MESES.indexOf(w)).filter(i => i >= 0);
  if (meses.length) {
    const faixa = meses.length === 2 && /\sa\s/.test(v), on = i => faixa ? i >= meses[0] && i <= meses[1] : meses.includes(i);
    return { html: `<div class="d-meses">${MESES.map((m, i) => `<span class="${on(i) ? 'on' : ''}">${m[0].toUpperCase()}</span>`).join('')}</div>`,
      anima(el, d) { let k = 0; el.querySelectorAll('span').forEach((s, i) => { if (!on(i)) return; const a = mola((d - .25 - k++ * .12) / .35); s.style.transform = `translateY(${(1 - a) * 12}px) scale(${1 + .06 * Math.sin(d * 4 - i)})`; s.style.background = a > .05 ? n.cor : ''; s.style.color = a > .05 ? '#14110d' : ''; }); } };
  }
  const pct = v.match(/(\d+(?:,\d+)?)\s*%/), terco = v.match(/(\d)\/(\d)/), agua = v.match(/^Água (\d+)$/);
  if (pct || terco || agua || n.barra != null) {
    const q = n.barra != null ? n.barra : pct ? parseFloat(pct[1].replace(',', '.')) / 100 : terco ? +terco[1] / +terco[2] : +agua[1] / 100;
    return { html: `<div class="d-barra"><i style="background:${n.cor}"></i><b></b></div>`,
      anima(el, d) { const i = el.querySelector('i'), b = el.querySelector('b'), a = sm((d - .2) / .9); i.style.width = `${Math.max(1.5, q * 100 * a)}%`; b.style.left = `${((d * .55) % 1.4) * 100 - 20}%`; } };
  }
  const num = v.match(/\d+/g), um = num && num.length === 1 && !/\dº/.test(v) ? +num[0] : null;
  if (um && um <= 8 && CONTAVEL.test(v)) return { html: `<div class="d-contas">${Array.from({ length: um }, () => img(n.ic, 46)).join('')}</div>`,
    anima(el, d) { el.querySelectorAll('img').forEach((e, i) => { const a = mola((d - .3 - i * .16) / .4); e.style.opacity = clamp((d - .3 - i * .16) / .1); e.style.transform = `translateY(${(1 - a) * -16 + Math.sin(d * 3 + i * .9) * 2.5}px) scale(${.5 + .5 * a})`; }); } };
  if (um && um > 8 && /(dia|ano|hora|quadrado)/i.test(txt)) { const tot = Math.min(um, 40);
    return { html: `<div class="d-marcas">${'<i></i>'.repeat(tot)}</div>`,
      anima(el, d) { const q = clamp((d - .2) / 1.4) * tot, passa = ((d * .7) % 1.5) * tot; el.querySelectorAll('i').forEach((e, i) => { const on = i < q; e.style.background = on ? n.cor : ''; e.style.transform = `scaleY(${on ? .72 + .28 * Math.max(0, 1 - Math.abs(i - passa) / 4) : .5})`; }); } };
  }
  // sem número: a própria voz desenhada (ondas na cor do assunto)
  return { html: `<div class="d-onda">${'<i></i>'.repeat(52)}</div>`,
    anima(el, d, t, voz) { el.querySelectorAll('i').forEach((e, i) => { const h = voz(t - Math.abs(i - 25.5) * .022); e.style.height = `${5 + h * 46 * (1 - Math.abs(i - 25.5) / 40) + 3 * Math.sin(t * 5 + i * .55)}px`; e.style.background = n.cor; e.style.opacity = .45 + h * .55; }); } };
}

const barrasVoz = lado => `<i class="eq ${lado}">${'<b></b>'.repeat(9)}</i>`;
const mexeVoz = (el, voz, t, cor) => el.querySelectorAll('.eq').forEach(eq => { const inv = eq.classList.contains('e'); eq.querySelectorAll('b').forEach((b, i) => { const j = inv ? 8 - i : i; b.style.height = `${4 + voz(t - j * .035) * 24 * (1 - j / 13)}px`; b.style.background = cor; }); });
const palco3d = (ic, cor, sz, cls = '') => `<div class="palco3d ${cls}" style="--luz:${cor}"><i class="raios"></i><i class="halo"></i><svg viewBox="0 0 140 140"><circle class="fundo" cx="70" cy="70" r="63"/><circle class="anel" cx="70" cy="70" r="63" transform="rotate(-90 70 70)" style="stroke:${cor}"/></svg>${img(ic, sz)}</div>`;
const mexePalco = (el, t, d, q, voz) => {
  el.querySelector('.raios').style.transform = `rotate(${t * 16}deg) scale(${1 + voz(t) * .06})`;
  el.querySelector('.halo').style.opacity = .22 + voz(t) * .3;
  const c = 2 * Math.PI * 63, a = el.querySelector('.anel'); a.style.strokeDasharray = c; a.style.strokeDashoffset = c * (1 - clamp(q));
  el.querySelector('img').style.transform = `translateY(${Math.sin(t * 2.1) * 3}px) rotate(${Math.sin(t * 1.3) * 3}deg) scale(${1 + Math.max(0, .35 - d) * .9 + voz(t) * .06})`;
};

// caps: [{ nome, icone }] · notas: [{ cap, em, ate (s), ic, r, v, cor, barra? (0..1), fala: [[palavra, ini, fim]] }] em ordem de tempo · voz(t) 0..1
// calmo (manifesto do vídeo: R.calmo) = leitura antes de enfeite: sem onda decorativa, sem brilho que varre, sem salto palavra a palavra e só
// duas linhas de histórico
export function criaModais({ painel, grande, caps, notas, voz, calmo = false }) {
  const topo = div(painel, 'topo'), selo = div(topo, 'selo'), cab = div(topo, 'cab'), sobre = div(cab, 'sobre'), titulo = div(cab, 'titulo'), tag = div(topo, 'tag');
  const filete = div(painel, 'filete'), palco = div(painel, 'palco'), hist = div(painel, 'hist'), trilho = div(painel, 'trilho'), varre = div(painel, 'varre');
  const VAGAS = calmo ? 2 : 3, vagas = [0, 1, 2].slice(0, VAGAS).map(() => div(hist, 'linha vaga', '<i></i><i></i><i></i>'));
  for (const n of notas) {
    const [m, palavra] = FAIXA[n.cor] || FAIXA[COR.B];
    const simples = !/</.test(n.v), comprido = n.v.replace(/<[^>]+>/g, '').length;
    n.det = detalhe(n);
    if (calmo && n.det.html.includes('d-onda')) n.det = { html: '', anima() {} };
    const corpoV = simples ? n.v.split(' ').map(w => `<span class="w">${w}</span>`).join(' ') : n.v;
    n.el = div(palco, 'dest', `<div class="faixa" style="background:${n.cor}">${barrasVoz('e')}${marca(m, '#14110d')}<span>${palavra}</span>${barrasVoz('d')}</div>` +
      `<div class="corpo">${palco3d(n.ic, n.cor, 84)}<div class="txt"><div class="r">${n.r}</div><div class="v${comprido > 34 ? ' p' : comprido > 22 ? ' m' : ''}" style="color:${n.cor}">${corpoV}</div></div></div><div class="det">${n.det.html}</div>`);
    n.el.style.borderColor = n.cor;
    n.val = n.el.querySelector('.v'); n.palco = n.el.querySelector('.palco3d'); n.detEl = n.el.querySelector('.det'); n.faixa = n.el.querySelector('.faixa');
    n.spans = simples ? [...n.val.querySelectorAll('.w')].map(s => ({ s, texto: s.textContent, dito: quandoDito(n.fala, [s.textContent]) })) : [];
    n.linha = div(hist, 'linha', `<div class="disco p" style="--luz:${n.cor}">${img(n.ic, 42)}</div><div class="r">${n.r}</div><div class="v" style="color:${n.cor}">${n.v}</div>`);
    n.linha.style.borderLeftColor = n.cor;
  }
  const pedacos = caps.map((_, c) => { const g = div(trilho, 'grupo'); const meus = notas.filter(n => n.cap === c); return { g, els: meus.map(n => { const s = div(g, 'peda'); const i = div(s, 'cheio'); i.style.background = n.cor; return { s, i, n }; }) }; });
  let capAtual = -1;
  return {
    // op = opacidade; t0 = entrada do painel no capítulo
    painel({ t, cap, op, t0 }) {
      painel.style.opacity = op; if (op <= 0) return;
      const e = mola((t - t0) / .55); painel.style.transform = `translate(${(1 - e) * -70}px, ${(1 - e) * 14}px) scale(${1 + (1 - e) * .05})`;
      if (cap !== capAtual) { capAtual = cap; selo.innerHTML = img(caps[cap].icone, 54); sobre.textContent = cap ? 'CAPÍTULO ' + cap : 'ABERTURA'; titulo.textContent = caps[cap].nome; pedacos.forEach((p, c) => { p.g.style.display = c === cap ? 'flex' : 'none'; }); }
      const meus = notas.filter(n => n.cap === cap && t >= n.em), atual = meus[meus.length - 1], antes = meus.slice(-1 - VAGAS, -1).reverse(), total = notas.filter(n => n.cap === cap).length;
      const d0 = atual ? t - atual.em : 9, cor = atual ? atual.cor : COR.B, v0 = voz(t);
      tag.textContent = `${meus.length}/${total}`; tag.style.transform = `scale(${1 + .28 * Math.max(0, 1 - d0 / .35)})`;
      selo.querySelector('img').style.transform = `translateY(${Math.sin(t * 1.7) * 2}px) scale(${1 + v0 * .05})`;
      painel.style.borderColor = cor + '8a'; filete.style.background = tag.style.background = cor; filete.style.transform = `scaleX(${.82 + .18 * sm(d0 / .5)})`;
      painel.style.boxShadow = `0 26px 60px rgba(0,0,0,.62), 0 5px 14px rgba(0,0,0,.5), 0 0 ${34 + v0 * 40}px ${cor}${v0 > .5 ? '3a' : '24'}, inset 0 1px 0 rgba(255,255,255,.09)`;
      for (const n of notas) {
        const eh = n === atual, pos = antes.indexOf(n); n.el.style.display = eh ? 'block' : 'none'; n.linha.style.display = pos >= 0 ? 'flex' : 'none';
        if (pos >= 0) { n.linha.style.top = `${pos * 76}px`; const s = sm(d0 / .4); n.linha.style.transform = `translateY(${(1 - s) * -76}px)`; n.linha.style.opacity = (pos === 0 ? .96 * s + .04 : .82 - pos * .14); }
        if (!eh) continue;
        const d = t - n.em, a = mola(d / .42); n.el.style.opacity = sm(d / .14); n.el.style.transform = `translateY(${(1 - a) * 26}px) scale(${1 + (1 - a) * .08})`;
        mexeVoz(n.faixa, voz, t, '#14110d');
        mexePalco(n.palco, t, d, (t - n.em) / Math.max(.8, n.ate - n.em), voz);
        n.spans.forEach((w, i) => { const ent = mola((d - .06 - i * .055) / .36), dt = w.dito == null ? -1 : t - w.dito, aceso = !calmo && dt > -.05 && dt < .6 ? Math.sin(clamp((dt + .05) / .65) * Math.PI) : 0;
          w.s.textContent = w.texto; w.s.style.opacity = clamp((d - .06 - i * .055) / .12);
          // o salto cresce no máximo 2 px de cada lado: sem encavalar na palavra vizinha (LM17)
          w.s.style.transform = `translateY(${(1 - ent) * 18 - aceso * 4}px) scale(${Math.min((1 + aceso * .1) * salto(w.texto, d - .1), 1 + 4 / Math.max(1, w.s.offsetWidth))})`; w.s.style.textShadow = aceso > .05 ? `0 0 ${24 * aceso}px ${n.cor}, 0 3px 10px rgba(0,0,0,.65)` : ''; });
        n.det.anima(n.detEl, d, t, voz);
      }
      vagas.forEach((x, i) => { x.style.display = i >= antes.length ? 'flex' : 'none'; x.style.top = `${i * 76}px`; x.querySelectorAll('i').forEach((p, j) => { p.style.opacity = .1 + .16 * Math.max(0, Math.sin(t * 3 - j * .8 - i * .5)); }); });
      for (const p of pedacos[cap].els) { const n = p.n; const q = t < n.em ? 0 : clamp((t - n.em) / Math.max(.8, n.ate - n.em)); p.i.style.transform = `scaleX(${q})`; p.s.style.transform = n === atual ? `scaleY(${1.35 + v0 * .5})` : ''; }
      const v = clamp((d0 - .05) / .7); varre.style.opacity = !calmo && d0 < .8 ? .9 : 0; varre.style.transform = `translateX(${-260 + v * 1000}px) skewX(-18deg)`;
    },
    // número grande: [valor, legenda, cor, ícone]; a = 0..1 (entrada/saída), d = segundos desde a entrada
    grande({ g, a, d, t, comPainel }) {
      grande.style.opacity = g ? a : 0; if (!g || a <= 0) return;
      const [v, sub, cor, ic] = g, [m, palavra] = FAIXA[cor] || FAIXA[COR.B];
      if (grande.dataset.k !== v + sub) { grande.dataset.k = v + sub;
        grande.innerHTML = `<div class="cartao" style="border-color:${cor}"><div class="faixa" style="background:${cor}">${barrasVoz('e')}${marca(m, '#14110d')}<span>${palavra}</span>${barrasVoz('d')}</div><div class="miolo">${palco3d(ic, cor, 92, 'g')}<div><div class="g-val" style="color:${cor}"></div><div class="g-sub">${sub}</div></div></div><div class="g-barra"><i style="background:${cor}"></i></div><div class="varre"></div></div>`; }
      grande.style.left = comPainel ? '690px' : '0';
      const e = mola(d / .5), cartao = grande.firstChild, v0 = voz(t); cartao.style.transform = `translateY(${(1 - e) * 46}px) scale(${1 + (1 - e) * .16 + v0 * .012})`;
      cartao.style.boxShadow = `0 26px 60px rgba(0,0,0,.65), 0 0 ${50 + v0 * 46}px ${cor}${v0 > .5 ? '44' : '2c'}, inset 0 1px 0 rgba(255,255,255,.09)`;
      // o salto não passa da borda do cartão (LM17)
      const gv = cartao.querySelector('.g-val'); gv.textContent = v; gv.style.display = 'inline-block'; gv.style.transformOrigin = 'left center'; gv.style.transform = `scale(${Math.min(salto(v, d - .12), 1 + 12 / Math.max(1, gv.offsetWidth))})`;
      mexeVoz(cartao, voz, t, '#14110d'); mexePalco(cartao.querySelector('.palco3d'), t, d, d / 2.6, voz);
      cartao.querySelector('.g-barra i').style.transform = `scaleX(${clamp(d / 2.6)})`;
      const s = cartao.querySelector('.varre'), k = clamp((d - .1) / .8); s.style.opacity = d < 1 ? .9 : 0; s.style.transform = `translateX(${-300 + k * 1500}px) skewX(-18deg)`;
    }
  };
}
