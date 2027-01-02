// LETREIRO — o vídeo longo sem painel lateral (30/12, Klistro: "troque a modal por outra ideia ou remova"): a informação entra como
// texto grande direto na cena, na palavra em que é dita. Sem caixa, sem lista, sem histórico: um assunto por vez, em cima à esquerda;
// na abertura, uma palavra grande embaixo; número grande sem cartão. Mesma interface do modal.js (R.estilo = 'texto' no video()).
// Tudo é função pura do tempo (sem animação CSS): o render em pedaços dá o mesmo quadro sempre.
import { quandoDito } from './modal.js';
const clamp = v => Math.max(0, Math.min(1, v)), sm = v => { v = clamp(v); return v * v * (3 - 2 * v); };
const mola = v => { v = clamp(v); return v >= 1 ? 1 : 1 - Math.pow(2, -9 * v) * Math.cos(v * 9.5); };
const img = (n, sz) => `<img src="./assets/items/${n}.png" style="width:${sz}px;height:${sz}px">`;
const div = (pai, cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; pai.appendChild(d); return d; };

// caixa: onde o texto fica (para a câmera e as etiquetas saírem da frente)
export const CAIXA_LETREIRO = { borda: 780, alto: 310 };

export function criaLetreiro({ painel, grande, caps, notas, voz }) {
  painel.className = 'letreiro'; grande.className = 'letreiro-g';
  div(painel, 'lt-sombra');
  const barra = div(painel, 'lt-barra'), cab = div(painel, 'lt-cab'), nome = div(cab, 'lt-nome'), pontos = div(cab, 'lt-pontos'), palco = div(painel, 'lt-palco');
  for (const n of notas) {
    const palavras = n.v.replace(/<[^>]+>/g, '').split(' ');
    n.el = div(palco, 'lt-nota', `<div class="lt-r">${n.r}</div><div class="lt-l">${img(n.ic, 104)}<div class="lt-v${n.v.length > (n.cap ? 30 : 22) ? ' p' : ''}" style="color:${n.cor}">${palavras.map(w => `<span class="w">${w}</span>`).join(' ')}</div></div>`);
    const m = /^PASSO (\d)$/.exec(n.r);
    if (m) { n.el.classList.add('lt-passo'); n.passo = +m[1]; n.el.innerHTML = `<div class="ps">${img(n.ic, 210)}<div class="ps-col"><div class="ps-num" style="color:${n.cor}">${m[1]} DE 8</div><div class="ps-tit">${n.v}</div></div></div>`; }
    n.spans = [...n.el.querySelectorAll('.w')].map(s => ({ s, dito: quandoDito(n.fala, [s.textContent]) }));
  }
  // LISTA DOS PASSOS (31/12, Klistro: "nem é possível ver todos os capítulos apresentados"): os passos ditos ficam na tela, um ao lado do
  // outro; no último, os oito aparecem juntos.
  const passos = notas.filter(n => n.passo).sort((a, b) => a.passo - b.passo);
  const lista = div(painel, 'lt-lista', passos.map(p => `<div class="pc" style="--cor:${p.cor}">${img(p.ic, 96)}<span>${p.v}</span></div>`).join(''));
  const chips = [...lista.children];
  let capAtual = -1, marcas = [];
  return {
    painel({ t, cap, op, t0 }) {
      painel.style.opacity = op; if (op <= 0) { painel.dataset.nota = ''; return; }
      const meus = notas.filter(n => n.cap === cap), feitos = meus.filter(n => t >= n.em), atual = feitos[feitos.length - 1], antes = feitos[feitos.length - 2];
      painel.dataset.nota = atual ? atual.em.toFixed(3) : '';
      if (!atual || (cap === 0 && t >= atual.fim) || t >= atual.some) { painel.style.opacity = 0; painel.dataset.nota = ''; }
      painel.classList.toggle('chamada', cap === 0);
      painel.classList.toggle('alto', cap === 0 && !!atual?.alto);   // personagem de corpo inteiro embaixo: a chamada sobe
      const passo = cap === 0 && atual?.passo && t < atual.fim ? atual : null;
      lista.style.display = passo ? 'flex' : 'none';
      if (passo) chips.forEach((c, i) => { const dito = i < passo.passo, d0 = t - passos[i].em;
        c.classList.toggle('on', dito); c.style.transform = `translateY(${dito ? -10 * Math.max(0, 1 - d0 / .35) : 0}px) scale(${1 + (dito ? .16 * Math.max(0, 1 - d0 / .4) : 0)})`; });
      if (cap !== capAtual) { capAtual = cap; nome.textContent = cap ? `CAP. ${cap} · ${caps[cap].nome}` : '';
        pontos.innerHTML = cap ? '<i><b></b></i>'.repeat(meus.length) : ''; marcas = [...pontos.querySelectorAll('b')]; }
      const d = atual ? t - atual.em : 9, cor = atual ? atual.cor : '#efe5cf';
      marcas.forEach((b, i) => { const n = meus[i]; b.style.background = n.cor; b.style.transform = `scaleX(${clamp((t - n.em) / Math.max(.8, n.ate - n.em))})`; });
      const e = mola((t - t0) / .55); cab.style.transform = `translateX(${(1 - e) * -40}px)`;
      barra.style.background = cor; barra.style.transform = `scaleY(${.35 + .65 * sm(d / .35)})`;
      for (const n of notas) {
        const eh = n === atual && !(cap === 0 && t >= n.fim), sai = n === antes && d < .25 && cap !== 0;   // abertura: a palavra é só do plano dela
        n.el.style.display = eh || sai ? 'block' : 'none';
        if (sai) { n.el.style.opacity = 1 - sm(d / .2); n.el.style.transform = `translateY(${-sm(d / .25) * 46}px)`; n.el.style.clipPath = ''; continue; }
        if (!eh) continue;
        const a = mola((d - .1) / .45);
        n.el.style.opacity = sm((d - .08) / .12); n.el.style.transform = `translateX(${(1 - a) * -54}px)`;
        n.spans.forEach((w, i) => { const ent = mola((d - .14 - i * .06) / .36), dt = w.dito == null ? -1 : t - w.dito, aceso = dt > -.05 && dt < .6 ? Math.sin(clamp((dt + .05) / .65) * Math.PI) : 0;
          w.s.style.opacity = clamp((d - .14 - i * .06) / .12);
          w.s.style.transform = `translateY(${(1 - ent) * 22 - aceso * 5}px) scale(${Math.min(1 + aceso * .08, 1 + 6 / Math.max(1, w.s.offsetWidth))})`; });
        n.el.querySelector('img').style.transform = `scale(${1 + .25 * Math.max(0, 1 - d / .4) + voz(t) * .05})`;
      }
    },
    // número grande: [valor, legenda, cor, ícone]; a = 0..1 (entrada/saída), d = segundos desde a entrada
    // no corpo do vídeo vai no canto de baixo à direita (o personagem anda no meio); na abertura, no centro
    grande({ g, a, d, t, cap }) {
      grande.style.opacity = g ? a : 0; if (!g || a <= 0) return;
      grande.classList.toggle('centro', cap === 0);
      const [v, sub, cor, ic] = g;
      if (grande.dataset.k !== v + sub) { grande.dataset.k = v + sub;
        grande.innerHTML = `<div class="ltg"><div class="lt-sombra"></div><div class="ltg-l">${img(ic, 160)}<div class="ltg-v${cap === 0 && v.length > 16 ? ' tit' : v.length > 8 ? ' p' : ''}" style="color:${cor}">${v}</div></div><i class="ltg-risco" style="background:${cor}"></i><div class="ltg-s">${sub}</div></div>`; }
      const c = grande.firstChild, e = mola(d / .5), v0 = voz(t);
      c.style.transform = `translateY(${(1 - e) * 40}px) scale(${1 + (1 - e) * .22 + v0 * .012})`;
      c.querySelector('.ltg-risco').style.transform = `scaleX(${sm((d - .1) / .6)})`;
      c.querySelector('img').style.transform = `rotate(${(1 - e) * -18}deg) translateY(${Math.sin(t * 2.1) * 3}px)`;
    },
  };
}
