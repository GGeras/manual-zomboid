// CARTÃO ÚNICO dos Shorts (Klistro, 30/12: entender de relance). Uma caixa, sempre no mesmo lugar: o assunto no cabeçalho, o que
// acontece em linhas com forma (barra, quadradinhos, colunas, ✓/✕) e o dado extra no rodapé, marcado com "+". Padrão: canal/edicao-dinamica.md.
// EP73 declara os cartões no cfg (EP.edicao); do EP74 em diante as modais e notas do kit (Q.bloco, Q.notas) viram cartão sozinhas (doKit).
const BONE = '#efe5cf';
const COR = { v: '#8fe04a', a: '#ffb020', r: '#ff4257', b: BONE, '#e0263f': '#ff4257' };
const cor = c => COR[c] || c || BONE;
const lim = v => Math.min(1, Math.max(0, v)), suave = v => { v = lim(v); return v * v * (3 - 2 * v); };
const src = n => n.includes('/') ? `./assets/${n}.png` : /^(Mood|Status)_/.test(n) ? `./assets/moodles/${n}.png`
  : `./assets/items/${/^(Item_|trait_|profession_)/.test(n) ? n : window.PZ_ITENS?.[n]?.[0] ?? n}.png`;
// ÍCONE GRANDE E PADRÃO (Klistro, 30/12): item, profissão e traço sempre nestes tamanhos (cabeçalho, linha, rodapé)
const IC = { topo: 80, linha: 84, rodape: 64 };
const img = (n, px) => n ? `<img src="${src(n)}" style="width:${px}px;height:${px}px;image-rendering:pixelated;flex:none">` : '';
const d = (css, html, pai) => { const e = document.createElement('div'); e.style.cssText = css; e.innerHTML = html || ''; pai.append(e); return e; };
// texto que encolhe quando não cabe no espaço dele
const fit = (css, txt) => `<span class="fit" style="display:inline-block;transform-origin:left center;${css}">${txt}</span>`;
const vaga = (html, extra = '') => `<div style="flex:1;min-width:0;${extra}">${html}</div>`;
const NUM = css => `font:900 ${css}px/1.1 Inter,sans-serif;letter-spacing:-.5px`, ROT = css => `font:800 ${css}px/1.2 var(--mono);letter-spacing:1px`;

// NÚMERO QUE CONTA (Klistro, 30/12: dado dinâmico): o número do texto sobe de 0 até o valor em 0,6 s. Ordinal (1º) e fração (1/4) não contam.
// faixa ("12 A 18") e valor 1 não contam: a subida mostrava número que não existe (EP74, 30/12: "10 A 15 H", "0 QUADRADO")
const conta = (txt, u) => u >= 1 || !/^[+−×≈~]?\s*\d/.test(txt) ||   /* número dentro de frase entra já no valor final (EP77: 'MENOS DE 2 H' no meio da contagem) */ /\d\s+A\s+\d|^1(?!\d)/i.test(txt) ? String(txt) : String(txt).replace(/(?<![\d,\/])\d+(,\d+)?(?![\d,]*[º\/])/g,
  (m, dec) => (parseFloat(m.replace(',', '.')) * suave(u)).toFixed(dec ? dec.length - 1 : 0).replace('.', ',').padStart(m.length, '\u2007'));
const salto = u => `scale(${1 + .1 * Math.sin(Math.PI * lim(u))})`;   // estalo curto quando o valor chega
const poeTexto = (e, txt) => { if (e && e.textContent !== txt) e.textContent = txt; };
// LINHA QUE ABRE: o cartão cresce junto com o dado (sem buraco esperando a fala). v de 0 a 1; pad = respiro vertical próprio
function abre(e, v, pad = 0, gap = 12) {
  if (v >= 1) { if (e.style.maxHeight) { e.style.maxHeight = e.style.marginTop = e.style.minHeight = e.style.overflow = ''; if (pad) e.style.paddingTop = e.style.paddingBottom = pad + 'px'; } return; }
  e.style.overflow = 'hidden'; e.style.minHeight = '0'; e.style.maxHeight = (110 * v) + 'px'; e.style.marginTop = (-gap * (1 - v)) + 'px';
  if (pad) e.style.paddingTop = e.style.paddingBottom = (pad * v) + 'px';
}

export const cartoes = [];
let NID = 0;
// id mqc*: o portão de ritmo (inspect.mjs, NADA NOVO NA TELA) conta o dado que entra no cartão
const marca = e => { if (e && !e.id) e.id = 'mqc' + (NID++); };

// LINHAS: { t, val, ic, cor } texto · { t, ok, val, ic } conferência · { lab, ic, base, passos: [{ t, frac, val, cor }] } barra
// · { quadros: n, lab, ic, passos: [{ t, on, val, cor }] } quadradinhos · { colunas: [{ t, ic, lab, val, cor, seta }] } · { t, html }
const eventos = l => l.passos || l.colunas || [l];
function linha(l, o, pai) {
  const C = x => cor(x || o.cor);
  if (l.colunas) {
    const box = d('display:flex;align-items:stretch;justify-content:center;gap:14px', '', pai);
    const cs = l.colunas.map(c => { let seta = null; if (c.seta) seta = d(`flex:none;align-self:center;${NUM(56)};color:${BONE}`, '→', box);
      const e = d('flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:rgba(239,229,207,.08);border-radius:10px;padding:12px 8px;text-align:center', '', box);
      if (c.ic) d(`height:${IC.topo}px`, img(c.ic, IC.topo), e);
      const lab = c.lab && d('width:100%', fit(c.val != null ? ROT(30) : NUM(44), c.lab), e);
      const val = c.val != null && d('width:100%', fit(`${NUM(58)};color:${C(c.cor)}`, c.val), e);
      if (!val && lab) lab.firstChild.style.color = C(c.cor);
      return { c, e, seta, val, lab }; });
    const ini = Math.min(...cs.map(x => x.c.t));
    return s => { abre(box, suave((s - ini) / .25)); cs.forEach(({ c, e, seta, val, lab }) => { const v = suave((s - c.t) / .25); e.style.opacity = .35 + .65 * v; marca(val || lab); (val || lab).style.opacity = v; if (seta) seta.style.opacity = v; e.style.transform = `scale(${1 + .05 * Math.sin(Math.PI * lim((s - c.t) / .4))})`; if (val) poeTexto(val.firstChild, conta(c.val, (s - c.t) / .6)); }); };
  }
  if (l.passos && !l.quadros) {   // barra: o nome em cima, o valor à direita e a barra cheia na proporção
    const box = d('', '', pai), topo = d('display:flex;align-items:center;gap:14px;height:' + (l.ic ? IC.linha : 62) + 'px', '', box);
    if (l.ic) d('flex:none', img(l.ic, IC.linha), topo);
    topo.insertAdjacentHTML('beforeend', vaga(fit(ROT(34), l.lab)));
    const val = d('flex:none', '', topo);
    const trilho = d('height:24px;border-radius:12px;background:rgba(239,229,207,.14);overflow:hidden', '', box), barra = d('height:100%;border-radius:12px', '', trilho);
    return s => { let f = l.base ?? 0, p = null; for (const q of l.passos) { if (s < q.t) break; f += (q.frac - f) * suave((s - q.t) / .5); p = q; }
      marca(val); barra.style.width = (100 * f) + '%'; barra.style.background = C(p?.cor); const h = p ? conta(p.val, (s - p.t) / .6) : ''; val.style.transform = p ? salto((s - p.t - .5) / .3) : ''; if (val.dataset.v !== h) { val.dataset.v = h; val.innerHTML = `<span style="${NUM(54)};color:${C(p?.cor)}">${h}</span>`; }
      val.style.opacity = p ? suave((s - p.t) / .2) : 0; };
  }
  if (l.quadros) {   // contagem que se vê: N quadradinhos, os acesos na cor
    const box = d('display:flex;align-items:center;gap:14px;height:' + (l.ic ? IC.linha : 72) + 'px', '', pai);
    if (l.ic) d('flex:none', img(l.ic, IC.linha), box);
    box.insertAdjacentHTML('beforeend', `<div style="flex:none;${ROT(34)};min-width:150px">${l.lab || ''}</div>`);
    const qs = Array.from({ length: l.quadros }, () => d('flex:none;width:46px;height:46px;border-radius:8px;border:3px solid rgba(239,229,207,.35)', '', box));
    box.insertAdjacentHTML('beforeend', vaga('', 'text-align:right'));
    const val = box.lastChild;
    return s => { let p = null; for (const q of l.passos) if (s >= q.t) p = q;
      const on = p?.on ?? 0, u = p ? s - p.t : 0;
      marca(val); qs.forEach((q, i) => { const aceso = i < on && u >= i * .08; q.style.background = aceso ? C(p.cor) : 'transparent'; q.style.borderColor = aceso ? C(p.cor) : 'rgba(239,229,207,.35)'; });
      const h = p ? conta(p.val, u / .6) : ''; val.style.transform = p ? salto((u - .5) / .3) : ''; if (val.dataset.v !== h) { val.dataset.v = h; val.innerHTML = fit(`${NUM(52)};color:${C(p?.cor)};transform-origin:right center`, h); }
      val.style.opacity = p ? suave(u / .2) : 0; };
  }
  const box = d('display:flex;align-items:center;gap:18px;min-height:74px', '', pai);
  if (l.html) { box.innerHTML = vaga(l.html, 'font:900 52px/1.1 Inter,sans-serif'); box.querySelectorAll('img').forEach(i => { i.style.margin = '0'; i.style.flex = 'none'; }); }
  else {
    const marca = l.ok == null ? '' : `<div style="flex:none;width:52px;text-align:center;${NUM(54)};color:${l.ok ? COR.v : COR.r}">${l.ok ? '✓' : '✕'}</div>`;
    box.innerHTML = marca + img(l.ic, IC.linha) + vaga(fit(`${NUM(l.ok == null ? 64 : 48)};color:${l.ok == null ? C(l.cor) : cor(l.cor || 'b')}`, l.val));
  }
  const num = !l.html && box.querySelector('.fit');
  marca(box);
  return s => { const v = suave((s - l.t) / .22); abre(box, v); box.style.opacity = v; box.style.transform = `translateY(${(1 - v) * 18}px)`; if (num) poeTexto(num, conta(l.val, (s - l.t) / .6)); };
}

export function cartao(a, b, o) {
  const borda = cor(o.cor), e = d(`position:fixed;left:90px;width:900px;bottom:350px;box-sizing:border-box;z-index:30;display:none;background:rgba(14,12,12,.94);border:3px solid rgba(239,229,207,.35);border-left:16px solid ${borda};border-radius:14px;box-shadow:0 14px 34px rgba(0,0,0,.6);color:${BONE};white-space:nowrap;overflow:hidden`, '', document.body);
  d('display:flex;align-items:center;gap:16px;padding:8px 28px;border-bottom:3px solid ' + borda + '55', img(o.ic, IC.topo) + vaga(fit(ROT(38), o.titulo)), e);
  // TEMPO DE LEITURA (Klistro, 30/12: umas lentas, outras aparecem e somem): o 1º dado entra com o cartão; o último fica 1,8 s ou mais;
  // entre um e outro 0,8 s ou mais (adianta a palavra se faltar). Nada some antes do cartão.
  const linhas = o.linhas.map(l => ({ ...l, ...(l.passos && { passos: l.passos.map(p => ({ ...p })) }), ...(l.colunas && { colunas: l.colunas.map(c => ({ ...c })) }) }));
  const ev = linhas.flatMap(eventos).sort((x, y) => x.t - y.t);
  for (let i = ev.length - 1, fim = b; i >= 0; i--) { ev[i].t = Math.max(a, Math.min(ev[i].t, o.juntas ? b - 1.8 : fim - (i === ev.length - 1 ? 1.8 : .8))); fim = ev[i].t; }
  if (ev[0]) ev[0].t = a;
  if (b - a < 3) console.warn(`EDIÇÃO: cartão rápido em ${a.toFixed(2)} s (${(b - a).toFixed(1)} s)`);
  const corpo = d('display:flex;flex-direction:column;gap:12px;padding:12px 28px 16px', '', e), atualiza = linhas.map(l => linha(l, o, corpo));
  const notas = (o.notas || []).map((n, i) => ({ t: Math.max(a + .25, Math.min(a + 1.1 + i * 1.1, b - 2.4)), d: d('display:flex;align-items:center;gap:14px;margin:0 28px;padding:10px 0;border-top:2px solid rgba(239,229,207,.18)',
    `<div style="flex:none;${NUM(40)};color:rgba(239,229,207,.55)">+</div>` + img(n.ic, IC.rodape) +
    vaga((n.titulo ? `<div>${fit(`${ROT(30)};color:rgba(239,229,207,.7)`, n.titulo)}</div>` : '') +
      `<div>${fit(ROT(40), `${n.lab} <b class="v" style="${NUM(48)};color:#ffb020">${n.val}</b>`)}</div>`), e), val: n.val }));
  cartoes.push({ a, b, e, atualiza, notas });
}

export function quadroCartoes(s) {
  cartoes.forEach(c => { const on = s >= c.a && s < c.b; c.e.style.display = on ? 'block' : 'none'; if (!on) return;
    const i = suave((s - c.a) / .25); c.e.style.opacity = i * suave((c.b - s) / .18); c.e.style.transform = `translateY(${(1 - i) * 30}px)`;
    c.atualiza.forEach(f => f(s));
    marca(c.e); c.notas.forEach(n => { marca(n.d); const v = suave((s - n.t) / .25); n.d.style.opacity = v; abre(n.d, v, 10, 0); poeTexto(n.d.querySelector('.v'), conta(n.val, (s - n.t) / .6)); });
    c.e.querySelectorAll('.fit').forEach(f => { const max = f.parentElement.clientWidth; if (!max || !f.offsetWidth) return; const k = Math.min(1, max / f.offsetWidth); f.style.transform = k < 1 ? `scale(${k})` : ''; }); });
}

// ---------- modais e notas do kit (EP74 em diante) viram o mesmo cartão ----------
const pct = v => /^([\d,]+)%$/.exec(v ?? '')?.[1].replace(',', '.'), vez = v => /^×([\d,]+)$/.exec(v ?? '')?.[1].replace(',', '.');
function doBloco(h, linhas) {
  const s = f => (f ?? h.at) / 30, barra = (t, lab, ic, frac, val, c) => ({ lab, ic, passos: [{ t, frac, val, cor: c }] });
  const colunas = (cs, seta) => ({ colunas: cs.map((c, i) => ({ t: s(c.at), ic: c.n, lab: c.lab ?? c.faixa, val: c.val, cor: c.cor, seta: seta(i) })) });
  const max = Math.max(...linhas.flatMap(L => (L.conta || []).map(c => c.ate)));   // a mesma régua para todas as contagens do cartão
  return linhas.flatMap(L => {
    if (L.frase != null) {
      const t = s(L.at), txt = String(L.frase), c = L.cor || h.cor;
      if (txt.includes('<div')) return [{ t, html: txt }];
      let m = /^(?:(.*?):? )?([+−])(\d+) PONTOS$/.exec(txt);
      if (m) return [{ quadros: +m[3], lab: m[1] || 'PONTOS', passos: [{ t, on: +m[3], val: m[2] + m[3], cor: c }] }];
      m = /^(?:(.*?): )?(SOLDAGEM|COSTURA|MECÂNICA) (\d+)$/.exec(txt);
      if (m) return [{ quadros: +m[3], lab: m[1] || m[2], passos: [{ t, on: +m[3], val: m[3], cor: c }] }];
      return [{ t, val: txt, cor: c }];
    }
    if (L.conta) return L.conta.map(c => barra(s(c.at), c.lab, c.n, c.un === '%' ? c.ate / 100 : c.ate / max, `${c.ate}${c.un || ''}`, c.cor || h.cor));
    if (L.cel) {
      const cs = L.cel.filter(c => !c.s), setas = L.cel.map((c, i) => c.s ? null : !!L.cel[i - 1]?.s).filter(x => x !== null);
      if (cs.every(c => pct(c.val))) return cs.map(c => barra(s(c.at), c.lab, c.n, pct(c.val) / 100, c.val, c.cor || h.cor));
      if (cs.every(c => vez(c.val))) { const max = Math.max(...cs.map(c => +vez(c.val))); return cs.map(c => barra(s(c.at), c.lab, c.n, vez(c.val) / max, c.val, c.cor || h.cor)); }
      return [colunas(cs, i => setas[i])];
    }
    if (L.lados) return L.lados.every(c => pct(c.val)) ? L.lados.map(c => barra(s(c.at), c.faixa || c.lab, c.n, pct(c.val) / 100, c.val, c.cor || (c.certo ? 'v' : 'r'))) : [colunas(L.lados, () => false)];
    if (L.muda) return [colunas(L.muda, i => i > 0)];
    if (L.lista) return L.lista.map(c => ({ t: s(c.at), ok: c.ok !== false, ic: c.n, val: c.txt, cor: c.cor }));
    console.warn('EDIÇÃO: linha de modal sem forma no cartão: ' + Object.keys(L).join(','));
    return [];
  });
}
export function doKit(regs, T, END, NF) {
  for (let k = 1; k < NF; k++) {   // T0 é o gancho: sem modal (T25/T26)
    // TODO o conteúdo da tomada vai no cartão (Klistro, 29/12: melhorar sem tirar): todos os blocos e todas as linhas das notas
    const bls = regs.filter(r => r.k === k && r.h), nts = regs.filter(r => r.k === k && r.nota);
    if (!bls.length && !nts.length) continue;
    if (/^Segue o Manual/i.test(window.TXT?.[k] || '')) continue;   // no convite entra o quadro "segue o manual" (edicao.js)
    const notas = nts.flatMap(({ nota: n }) => (n.itens || []).map((it, i) => ({ ic: it[0], titulo: i ? '' : n.titulo, lab: it[1], val: it[2] })));
    const a = T(k) + .2, h = bls[0]?.h;
    const linhas = h ? bls.flatMap((bl, i) => [...(i ? [{ t: (bl.h.at ?? 0) / 30, val: bl.h.titulo, cor: bl.h.cor }] : []), ...doBloco(bl.h, bl.linhas)])
      : notas.splice(0).map(n => ({ t: a, ic: n.ic, val: `${n.lab} ${n.val}` }));   // tomada só com nota: as linhas dela são o cartão
    const n0 = nts[0]?.nota;
    cartao(a, (k + 1 < NF ? T(k + 1) : END) - .2, { ic: h?.n || n0?.itens?.[0]?.[0] || 'Item_Book', titulo: h?.titulo || n0?.titulo, cor: h?.cor || n0?.cor, linhas, notas });
  }
}
