// FICHA — a modal de dados do vídeo longo (30/12, Klistro: "implemente a modal nas explicações, para que tenha mais informativo na
// tela... dados/números de forma dinâmica"). Um cartão por ASSUNTO, no mesmo lugar (em cima à esquerda), que atravessa as tomadas
// daquele assunto e vai ENCHENDO: cada linha entra na palavra dita, a barra cresce, o número conta, a anterior apaga um pouco.
// Os dados ficam num arquivo do vídeo (longo-<id>.fichas.js), presos ao NÚMERO DA FALA do roteiro (1 = primeira), não à tomada.
// Linhas: barra · duplo (duas barras) · marca (✓ ✕ •) · par (de → para) · chips · grade (100 pontos) · zumbis · nota; efeitos sem
// linha própria: metade (divide as barras) e foco (acende uma coluna). Tudo é função pura do tempo (sem animação CSS).
import { quandoDito, COR } from './modal.js';
import { icone, ehMoodle, caminhoIcone } from './selos.js';
const clamp = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const mola = v => { v = clamp(v); return v >= 1 ? 1 : 1 - Math.pow(2, -9 * v) * Math.cos(v * 9.5); };
const sai = v => { v = clamp(v); return 1 - (1 - v) ** 3; };
const div = (pai, cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; pai.appendChild(d); return d; };
// ícone do jogo no tamanho grande (30/12, Klistro): traço em múltiplo de 18 (pixel nítido); aviso vira moodle com fundo (ligaMoodles)
const tam = (n, px) => /^trait_/.test(n) ? Math.round(px / 18) * 18 : px;
const img = (n, px, cls = '', nivel = 0) => n ? `<img class="${cls}${ehMoodle(n) ? ' fx-m' : ''}" data-n="${n}" data-nivel="${nivel}" src="${caminhoIcone(n)}" style="width:${tam(n, px)}px;height:${tam(n, px)}px">` : '';
// a casa do ícone nas linhas, igual à do inventário; o anel diz o tipo do traço (verde bom, vermelho ruim)
const casa = (l, px) => l.ic ? `<span class="fx-s ${l.tipo || ''}">${img(l.ic, px, '', l.nivel)}</span>` : '';
const ligaMoodles = (raiz, prontos) => raiz.querySelectorAll('img.fx-m').forEach(i => { const m = icone(i.dataset.n, parseFloat(i.style.width), +i.dataset.nivel || 2); m.el.className = i.className; prontos.push(m.pronto); i.replaceWith(m.el); });
// chips quebram em linhas: a altura da fileira sai da largura de cada um
const linhasDeChips = itens => itens.reduce((a, [t]) => { const w = 84 + t.length * 11.6; if (a.x + w > 550) { a.n++; a.x = w + 8; } else a.x += w + 8; return a; }, { n: 1, x: 0 }).n;
const alturaDe = l => l.t === 'chips' ? 18 + (l.lab ? 30 : 0) + linhasDeChips(l.itens) * 64 : ALTURA[l.t];
const cor = c => COR[c] || c || COR.B;
const PATH = { 1: 'M8 24L19 35L38 11', 0: 'M11 11L35 35M35 11L11 35', 2: 'M23 9L23 28M23 37L23 38' };
// número em português: mesmas casas do alvo (com 1 casa se a metade der quebrado), milhar com ponto
const casas = n => (String(n).split('.')[1] || '').length;
const fmt = (v, c) => { const [i, d] = v.toFixed(c).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (d ? ',' + d : ''); };

const ALTURA = { barra: 84, duplo: 74, marca: 64, par: 116, chips: 146, grade: 172, zumbis: 104, nota: 46, metade: 0, foco: 0 };
export const LARGURA_FICHA = 600;
const TOPO = 56, ESQ = 56, CAB = 130;

// fichas: [{ id, ic, titulo, cor, colunas?, ate? (fala), linhas: [{ f (fala), diz, m, t, ...dados }] }]
// linhaDe[k] = número da fala da tomada k (1..n); T[k] início; fimDe(k) fim; VOZ.palavras[k]; capInicio(c) = quando o cartão pode entrar
export function criaFichas({ el, fichas, linhaDe, T, fimDe, VOZ, voz, CAPS, capNome, capInicio }) {
  const tomadasDa = f => linhaDe.reduce((a, l, k) => (l === f && a.push(k), a), []);
  const cards = [], prontos = [];
  for (const fc of fichas) {
    let antes = -1e9;
    const linhas = [];
    for (const r of fc.linhas) {
      const ks = tomadasDa(r.f); if (!ks.length) continue;   // fala cortada: a linha some junto
      const ini = T[ks[0]], fim = fimDe(ks[ks.length - 1]), dito = r.diz ? quandoDito(VOZ.palavras[ks[0]], [r.diz], ini - .05) : null;
      let em = dito != null ? Math.max(ini + .1, dito - .18) : ini + (r.m ?? .15) * (fim - ini);
      em = Math.min(Math.max(em, antes + .35), Math.max(ini + .1, fim - .5)); antes = em;
      // segundo tempo da mesma linha (ex.: o alívio entra quando a fala chega nele)
      let em2 = null; if (r.diz2) { const d2 = quandoDito(VOZ.palavras[ks[0]], [r.diz2], em + .3); em2 = d2 != null ? d2 - .15 : Math.min(em + 1.4, fim - .5); }
      linhas.push({ ...r, em, em2, k: ks[0], ini, fimFala: fim });
    }
    if (!linhas.length) continue;
    const ultima = tomadasDa(fc.ate ?? linhas[linhas.length - 1].f), cap = CAPS[linhas[0].k];
    // o cartão (cabeçalho) entra quando a fala do assunto começa; as linhas, na palavra
    cards.push({ ...fc, linhas, cap, ini: Math.max(capInicio(cap), Math.min(linhas[0].ini + .05, linhas[0].em - .2)), fim: fimDe(ultima[ultima.length - 1] ?? linhas[linhas.length - 1].k) - .04 });
  }
  cards.sort((a, b) => a.ini - b.ini);
  // sem buraco entre dois assuntos do mesmo capítulo: o cartão de antes fica até o próximo entrar
  cards.forEach((c, i) => { const p = cards[i + 1]; if (p) c.fim = p.cap === c.cap && p.ini - c.fim < 6 ? p.ini - .06 : Math.min(c.fim, p.ini - .06); });
  // RITMO (31/12, Klistro: "modal rápida demais"): o último dado fica 2,2 s no ar antes de o cartão sair; as linhas de antes abrem espaço
  for (const c of cards) { let lim = c.fim - 2.2; for (let i = c.linhas.length - 1; i >= 0; i--) { const l = c.linhas[i];
    if (l.em > lim) l.em = Math.max(c.ini + .25, l.ini - .8, lim); if (l.em2 != null) l.em2 = Math.max(l.em + .5, Math.min(l.em2, c.fim - 1.6)); lim = l.em - .45; } }
  const capFim = c => fimDe(CAPS.lastIndexOf(c)), capIni = c => T[CAPS.indexOf(c)];

  // ---------- DOM (uma vez) ----------
  for (const c of cards) {
    const k = cor(c.cor), e = c.el = div(el, 'fx'); e.style.setProperty('--c', k);
    const cab = div(e, 'fx-cab'); c.icone = div(cab, 'fx-ic', img(c.ic, 80, '', c.nivel)); const tit = div(cab, 'fx-tit');
    div(tit, 'fx-k', `CAP. ${c.cap} · ${capNome[c.cap]}`); div(tit, 'fx-t', c.titulo);
    c.prog = div(div(e, 'fx-prog'), '');
    if (c.colunas) c.cols = div(e, 'fx-cols', `<span></span>${c.colunas.map(n => `<b>${n}</b>`).join('')}`);
    const corpo = div(e, 'fx-corpo');
    for (const l of c.linhas) {
      const lc = cor(l.cor || c.cor);
      if (l.t === 'metade' || l.t === 'foco') continue;
      const r = l.el = div(corpo, `fx-r fx-${l.t}`); r.style.setProperty('--l', lc);
      const x = l.x = div(r, 'fx-in');
      if (l.t === 'barra') {
        x.innerHTML = `${casa(l, 52)}<div class="fx-col"><div class="fx-lin"><span class="fx-l">${l.lab}</span><span class="fx-v"></span></div><div class="fx-trilho"><i></i></div></div>`;
        const v = x.querySelector('.fx-v'), b = x.querySelector('i');
        l.anima = (d, mult) => { const n = l.n ?? 0, meio = mult < 1, q = meio ? 1 : sai((d - .08) / .8), places = meio ? (Number.isInteger(n / 2) ? 0 : 1) : casas(n);
          v.textContent = l.val ?? (l.pre || '') + fmt(n * mult * q, places) + (l.suf || '');
          b.style.width = `${Math.max(1.5, 100 * clamp(l.frac ?? n / l.max) * mult * sai((d - .05) / .9))}%`; };
      } else if (l.t === 'duplo') {
        x.innerHTML = `${casa(l, 52)}<span class="fx-l">${l.lab}</span><div class="fx-mini a"><div class="fx-trilho"><i></i></div><b></b></div><div class="fx-mini b"><div class="fx-trilho"><i></i></div><b></b></div>`;
        const [a, b] = [...x.querySelectorAll('.fx-mini')];
        l.anima = (d, m, t) => { const q = sai((d - .1) / .8), q2 = l.em2 == null ? q : sai((t - l.em2) / .8); a.querySelector('i').style.width = `${100 * l.a / c.maxA * q}%`; b.querySelector('i').style.width = `${100 * l.b / c.maxB * q2}%`;
          a.querySelector('b').textContent = fmt(l.a * q, 0); const v = b.querySelector('b'); v.textContent = l.em2 != null && t < l.em2 ? '?' : fmt(l.b * q2, 0) + '%'; v.style.display = 'inline-block'; v.style.transform = l.em2 != null && t >= l.em2 ? `scale(${1 + .25 * Math.sin(Math.PI * clamp((t - l.em2) / .5))})` : ''; };
      } else if (l.t === 'marca') {
        const m = l.ok === 1 ? '#8fe04a' : l.ok === 0 ? '#ff5a64' : '#ffb020';
        x.innerHTML = `<svg width="34" height="34" viewBox="0 0 46 46"><circle cx="23" cy="23" r="22" fill="${m}"/><path d="${PATH[l.ok ?? 2]}" fill="none" stroke="#14110d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="80"/></svg>${casa(l, 46)}<span class="fx-l">${l.lab}</span>${l.val ? `<span class="fx-v" style="color:${m}">${l.val}</span>` : ''}`;
        const p = x.querySelector('path'), s = x.querySelector('svg'), v = x.querySelector('.fx-v');
        l.anima = d => { p.style.strokeDashoffset = 80 * (1 - sm((d - .12) / .4)); s.style.transform = `scale(${mola((d - .02) / .5)})`; if (v) { v.style.opacity = sm((d - .25) / .2); v.style.transform = `translateX(${(1 - mola((d - .25) / .45)) * 24}px)`; } };
      } else if (l.t === 'par') {
        x.innerHTML = `<div class="fx-l">${l.lab}</div><div class="fx-nums"><span class="de">${l.de}</span><i>→</i><span class="para">${l.para}</span></div>`;
        const de = x.querySelector('.de'), seta = x.querySelector('i'), para = x.querySelector('.para');
        l.anima = d => { de.style.opacity = sm(d / .2); seta.style.opacity = sm((d - .35) / .2); seta.style.transform = `translateX(${(1 - mola((d - .35) / .45)) * -30}px)`;
          const a = mola((d - .55) / .55); para.style.opacity = sm((d - .55) / .12); para.style.transform = `scale(${.4 + .6 * a})`; };
      } else if (l.t === 'chips') {
        x.innerHTML = `${l.lab ? `<div class="fx-l">${l.lab}</div>` : ''}<div class="fx-cs">${l.itens.map(([t, ic]) => `<span>${img(ic, 48)}${t}</span>`).join('')}</div>`;
        const cs = [...x.querySelectorAll('.fx-cs span')];
        l.chips = l.itens.map(([, , diz], i) => { const q = diz ? quandoDito(VOZ.palavras[l.k], [diz], l.em - .1) : null; return Math.min(q != null ? q - .12 : l.em + .15 + i * .28, c.fim - 1.6 + i * .15); });
        l.anima = (d, m, t) => cs.forEach((s, i) => { const t0 = l.chips[i], a = mola((t - t0) / .45); s.style.opacity = sm((t - t0) / .12); s.style.transform = `scale(${.5 + .5 * a})`; });
      } else if (l.t === 'grade') {
        x.innerHTML = `<div class="fx-lin"><span class="fx-l">${l.lab}</span><span class="fx-v"></span></div><div class="fx-dots">${'<i></i>'.repeat(100)}</div>`;
        const v = x.querySelector('.fx-v'), ds = [...x.querySelectorAll('.fx-dots i')];
        l.anima = d => { const q = sai((d - .15) / 1.3) * l.n; v.innerHTML = `${l.pre || ''}<b>${Math.round(q)}</b> em 100`; ds.forEach((p, i) => { const on = i < q; p.style.background = on ? lc : ''; p.style.transform = on ? `scale(${1 + .5 * Math.max(0, 1 - (q - i) / 5)})` : ''; }); };
      } else if (l.t === 'zumbis') {
        x.innerHTML = `<div class="fx-zs">${[0, 1, 2].map(i => img('Item_DeadPerson_MaleZombie', 68, i < l.n ? 'on' : 'off')).join('')}</div><div class="fx-zt"><span class="fx-l">${l.lab}</span><span class="fx-v">${l.val}</span></div>`;
        const zs = [...x.querySelectorAll('.fx-zs img')], v = x.querySelector('.fx-v');
        l.anima = d => { zs.forEach((z, i) => { if (i >= l.n) return; const a = mola((d - .1 - i * .22) / .45); z.style.opacity = sm((d - .1 - i * .22) / .1); z.style.transform = `translateY(${(1 - a) * -22}px) rotate(${Math.sin(d * 5 + i) * 3}deg)`; }); v.style.opacity = sm((d - .3 - l.n * .2) / .2); };
      } else if (l.t === 'nota') {
        x.innerHTML = `<b>+</b><span>${l.txt}</span>`; l.anima = () => {};
      }
    }
    ligaMoodles(e, prontos);
    for (const l of c.linhas) if (l.x) l.s = l.x.querySelector('.fx-s');
    c.maxA = Math.max(1, ...c.linhas.filter(l => l.t === 'duplo').map(l => l.a)); c.maxB = 100;
    c.metade = c.linhas.find(l => l.t === 'metade');
  }

  const cardEm = t => cards.find(c => t >= c.ini && t < c.fim);
  const altura = (c, ate) => CAB + (c.colunas ? 34 : 0) + 22 + c.linhas.reduce((a, l) => a + (l.em < ate ? alturaDe(l) : 0), 0);
  return {
    cards, pronto: Promise.all(prontos),
    // caixa que o cartão ocupa na tomada k (a câmera tira o personagem de trás dela); null sem cartão
    caixa(k) {
      const a = T[k], b = fimDe(k), c = cards.find(c => c.ini < b - .4 && c.fim > a + .4);
      return c ? { borda: ESQ + LARGURA_FICHA + 52, alto: TOPO + altura(c, b) + 16 } : null;   // 52: o braço e o item passam da amostra do corpo (31/12, 04:58)
    },
    quadro(t, esconde = false) {
      const c = esconde ? null : cardEm(t);
      for (const o of cards) if (o !== c) o.el.style.display = 'none';
      el.style.opacity = c ? 1 : 0; el.dataset.nota = '';
      if (!c) return;
      const e = c.el, d0 = t - c.ini, vol = voz(t);
      const ent = mola(d0 / .55), fora = sm((t - (c.fim - .28)) / .28);
      e.style.display = 'block'; e.style.opacity = sm(d0 / .16) * (1 - fora);
      e.style.transform = `translateX(${(1 - ent) * -110 - fora * 60}px) scale(${1 - (1 - ent) * .04})`;
      c.icone.style.transform = `scale(${1 + vol * .07 + .18 * Math.max(0, 1 - d0 / .5)}) rotate(${Math.sin(t * 1.6) * 3}deg)`;
      c.prog.style.width = `${100 * clamp((t - capIni(c.cap)) / Math.max(1, capFim(c.cap) - capIni(c.cap)))}%`;
      const feitos = c.linhas.filter(l => t >= l.em), ultimo = feitos[feitos.length - 1], comLinha = feitos.filter(l => l.el), atual = comLinha[comLinha.length - 1];
      // o que há de novo na tela (linha, segundo tempo, chip): o portão de retenção conta cada um
      const novo = Math.max(-1, ...feitos.flatMap(l => [l.em, l.em2 ?? -1, ...(l.chips || [])]).filter(x => x <= t));
      el.dataset.nota = novo >= 0 ? novo.toFixed(3) : '';
      const mult = c.metade ? 1 - .5 * sm((t - c.metade.em) / .7) : 1;
      const foco = feitos.filter(l => l.t === 'foco').pop(), df = foco ? t - foco.em : 0;
      e.dataset.foco = foco && df > 0 ? foco.col : '';
      if (c.cols) [...c.cols.querySelectorAll('b')].forEach((b, i) => { const on = foco && foco.col === 'ab'[i]; b.style.color = on ? cor('V') : ''; b.style.transform = on ? `scale(${1 + .18 * mola(df / .5) + .03 * Math.sin(t * 5)})` : ''; });
      for (const l of c.linhas) {
        if (!l.el) continue;
        const d = t - l.em, h = sm(d / .34);
        l.el.style.display = d >= 0 ? 'block' : 'none'; if (d < 0) continue;
        l.el.style.height = `${alturaDe(l) * h}px`;
        if (l.s) l.s.style.transform = `scale(${1 + .45 * Math.max(0, 1 - d / .55)}) rotate(${Math.sin(d * 10) * 10 * Math.exp(-d * 3.5)}deg)`;   // o ícone chega grande e assenta
        const velho = l !== atual ? sm((t - atual.em) / .35) : 0;
        l.x.style.opacity = sm((d - .05) / .18) * (1 - .34 * velho);
        l.x.style.transform = `translateX(${(1 - mola((d - .03) / .5)) * -40}px)`;
        // a linha de agora acende (fundo e friso na cor dela); o friso pulsa com a voz
        l.el.style.background = l === atual ? `linear-gradient(90deg, ${cor(l.cor || c.cor)}30, ${cor(l.cor || c.cor)}08)` : '';
        l.el.style.boxShadow = l === atual ? `inset ${5 + vol * 4}px 0 0 ${cor(l.cor || c.cor)}` : '';
        if (foco && l.t === 'duplo' && df > 0) { const melhor = l[foco.col] === Math.max(...c.linhas.filter(x => x.t === 'duplo').map(x => x[foco.col])); l.x.style.opacity = melhor ? 1 : .5; l.el.style.background = melhor ? `linear-gradient(90deg, ${cor('V')}3a, ${cor('V')}0a)` : ''; l.el.style.boxShadow = melhor ? `inset 7px 0 0 ${cor('V')}` : ''; }
        l.anima(d, mult, t);
      }
    },
  };
}
