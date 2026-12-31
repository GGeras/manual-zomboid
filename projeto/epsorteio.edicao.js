// Edição do curta do sorteio (31/12): textos cinéticos, etiquetas, HUD com dado da cena, escolha A/B, rebobinar, transições e cartões.
// Tudo é função do tempo do VÍDEO v (sem animação CSS): o mesmo quadro sai sempre igual no render.
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
const volta = x => { x = cl(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };   // passa do ponto e assenta
const el = (id, html = '') => { let e = document.getElementById(id); if (!e) { e = document.createElement('div'); e.id = id; e.innerHTML = html; document.getElementById('main').appendChild(e); } return e; };
const gl = document.getElementById('gl'), PRETO = document.getElementById('preto');
const BARRA = el('barra'), SELO = el('selo', '<em>SORTEIO</em><p>2× Project Zomboid</p>'), PREMIO = el('premio', '<em>SORTEIO</em><strong>2 Project Zomboid</strong><small>de graça, na Steam</small>'), TXT = el('txt'), TAG = el('tag', '<span></span><i></i>'), HUD = el('hud'), LINHAS = el('linhas'), FAIXA1 = el('faixa1'), FAIXA2 = el('faixa2'),
  VERM = el('verm'), ESCOLHA = el('escolha', '<div class="rel"><u></u><s></s></div><div class="ops"><div class="op a">FUGIR</div><div class="op b">VOLTAR</div></div>'), REW = el('rew', '<b>&#9664;&#9664;</b><span>8 SEGUNDOS ANTES</span>'),
  CARTAO = el('cartao', `<header class="k tit"><em>SORTEIO</em><strong>2 Project Zomboid</strong><small>na Steam · um para você, um para o seu amigo</small></header>
  <section class="k painel"><h2>Como participar</h2><ol>
    <li class="k p1"><n>1</n><p><b>Os dois seguem</b> o perfil</p></li>
    <li class="k p2"><n>2</n><p><b>Um comenta</b> marcando o outro<span></span></p></li>
    <li class="k p3"><n>3</n><p><b>Sorteio dia 20/01</b><small>responder o direct em 48 h</small></p></li></ol>
    <div class="k cta">Comente agora</div></section>
  <footer class="k pe">Grátis · até 19/01/2027, 23h59 · sem patrocínio do Instagram, da Valve ou da The Indie Stone</footer>`), NOMES = [el('nome1', '<b>VOCÊ</b>+1 jogo'), el('nome2', '<b>SEU AMIGO</b>+1 jogo')], FLASH = el('flash');

// legendas: [de, até, linhas]; *palavra* = destaque em caixa. Cada palavra estoura na sua vez
const FALAS = [[0, 1.5, 'VOCÊ VOLTARIA|PELO *SEU AMIGO?*', 1300], [2.15, 3.4, 'ELE *CAIU.*', 1330], [3.55, 4.6, 'O CARRO TÁ|*LIGADO.*', 1330], [4.65, 5.55, '*FUGIR* É FÁCIL.', 1330],
  [7.25, 8.3, '*VOLTEI.*', 1330], [11.25, 12.4, 'NINGUÉM FICA|PRA *TRÁS.*', 1330], [12.5, 13.5, '*LEVANTA!*', 1330], [13.6, 14.6, 'CORRE PRO|*CARRO!*', 1330], [14.7, 16.2, 'MARCA QUEM|*VOLTARIA*|POR VOCÊ', 1230]];
let ultimo = null;
const legenda = v => { const f = FALAS.find(f => v >= f[0] && v < f[1]); if (!f) { TXT.style.opacity = 0; ultimo = null; return; }
  if (ultimo !== f) { ultimo = f; TXT.innerHTML = f[2].split('|').map(l => '<div>' + l.split(/(\*[^*]+\*)/).filter(Boolean).map(p => { const d = p[0] === '*'; return p.replace(/\*/g, '').trim().split(' ').map(w => `<span class="${d ? 'd' : ''}">${w}</span>`).join(' '); }).join(' ') + '</div>').join(''); }
  TXT.style.opacity = 1 - sm((v - f[1] + .1) / .1); TXT.style.top = f[3] + 'px';
  TXT.querySelectorAll('span').forEach((s, i) => { const u = f[0] === 0 ? 1 : cl((v - f[0] - i * .11) / .22); s.style.opacity = u > 0 ? 1 : 0; s.style.transform = `translateY(${(1 - volta(u)) * 60}px) scale(${.5 + .5 * volta(u)}) rotate(${(1 - u) * (i % 2 ? 9 : -9)}deg)`; }); };

// transições: [instante do corte, tipo]
const CORTES = [[1.5, 'glitch'], [2.0, 'flash'], [3.4, 'chicoteE'], [5.6, 'soco'], [7.2, 'chicoteD'], [14.6, 'chicoteE'], [16.2, 'flash']];
const GOLPES = [.3, 9.0, 10.5, 11.65];   // instante do contato no vídeo
const imagem = v => { let tx = 0, ty = 0, esc = 1.02, blur = 0, extra = '', fl = 0;
  for (const [c, tipo] of CORTES) { const d = v - c; if (d < -.12 || d > .2) continue; const antes = d < 0, k = antes ? 1 + d / .12 : 1 - d / .2, k2 = k * k;   // k: 1 no corte, 0 longe dele
    if (tipo.startsWith('chicote')) { const dir = tipo.endsWith('E') ? -1 : 1; tx += dir * (antes ? 1 : -1) * 150 * k2; blur += 14 * k2; esc += .16 * k2; }
    if (tipo === 'soco') { esc += .22 * k2; blur += 8 * k2; }
    if (tipo === 'flash') { fl = Math.max(fl, (c > 15 ? .45 : .8) * k2); esc += .08 * k2; }
    if (tipo === 'glitch') { tx += Math.sin(v * 97) * 40 * k; blur += 3 * k; extra += ` hue-rotate(${Math.sin(v * 61) * 90 * k}deg) saturate(${1 + 2 * k})`; } }
  for (const g of GOLPES) { const d = v - g; if (d >= 0 && d < .25) { const k = 1 - d / .25; tx += Math.sin(d * 90) * 14 * k; ty += Math.cos(d * 77) * 12 * k; esc += .06 * k * k; if (d < .07) fl = Math.max(fl, .22 * (1 - d / .07)); extra += ` contrast(${1 + .12 * k})`; } }
  if (v >= 1.5 && v < 2.0) { tx += Math.sin(v * 53) * 18; extra += ' saturate(.25) contrast(1.35) brightness(1.15)'; }
  gl.style.transform = `translate(${tx}px,${ty}px) scale(${esc})`; gl.style.filter = (blur > .3 ? `blur(${blur.toFixed(1)}px)` : '') + extra; FLASH.style.opacity = fl; };

const etiqueta = (p, texto, cor, t) => { TAG.style.opacity = sm(t / .15); TAG.style.left = cl(p.x, 190, 890) + 'px'; TAG.style.top = cl(p.y, 470, 1100) + 'px'; TAG.firstElementChild.textContent = texto; TAG.style.setProperty('--c', cor); TAG.style.transform = `translate(-50%,-100%) scale(${.6 + .4 * volta(cl(t / .3))}) translateY(${Math.sin(t * 7) * 8}px)`; };

export function edicao(v, C) {
  legenda(v); imagem(v);
  BARRA.style.width = (cl(v / C.fim) * 100) + '%';
  const card = v >= 16.2;
  // o prêmio: painel no gancho e no convite; no resto, selo discreto e sempre visível
  const conv = v >= 14.7 && v < 16.1, ini = v < 1.5, ent = ini ? 1 : sm((v - 14.7) / .35), sai = ini ? sm((v - 1.25) / .25) : sm((v - 15.9) / .2);
  PREMIO.style.opacity = ini || conv ? ent * (1 - sai) : 0; PREMIO.style.transform = `translateX(-50%) translateY(${(1 - ent) * -60 - sai * 80}px)`;
  SELO.style.opacity = card || (ini || conv) && sai < .5 ? 0 : 1; SELO.style.transform = 'translateX(-50%)';
  // etiquetas presas na cabeça (quem é quem: é o que a pessoa marca)
  if (v >= 2.2 && v < 3.4) etiqueta(C.tela('amigo'), 'SEU AMIGO', '#4aa8ff', v - 2.2); else if (v >= 3.55 && v < 4.6) etiqueta(C.tela('voce'), 'VOCÊ', '#ffcf33', v - 3.55); else TAG.style.opacity = 0;
  // HUD com o dado da própria cena
  const hud = v >= 2.0 && v < 14.6 && !(v >= 5.6 && v < 7.2) && !(v >= 3.55 && v < 4.6); HUD.style.opacity = hud ? 1 : 0;
  if (hud) { const { dist, perto } = C.dados(); HUD.innerHTML = `<div><small>ZUMBIS NELE</small><b class="${perto > 2 ? 'r' : ''}">${perto}</b></div><div><small>VOCÊ ATÉ ELE</small><b>${Math.round(dist)} m</b></div>`; }
  // perigo: vinheta vermelha pulsando como coração
  VERM.style.opacity = v >= 2.0 && v < 8.3 ? .35 + .4 * Math.pow(Math.max(0, Math.sin(v * Math.PI * 2 * 1.6)), 6) : v < 1.5 ? .5 : 0;
  // rebobinar
  const rw = v >= 1.5 && v < 2.0; REW.style.opacity = rw ? 1 : 0; REW.style.backgroundPositionY = (v * 900) + 'px';
  // escolha A/B com relógio
  const e = v >= 5.6 && v < 7.2; ESCOLHA.style.opacity = e ? sm((v - 5.6) / .15) : 0;
  const barras = e ? sm((v - 5.6) / .25) : 0; FAIXA1.style.height = FAIXA2.style.height = (190 * barras) + 'px';
  if (e) { const [a, b] = ESCOLHA.querySelectorAll('.op'), t = v - 5.6, escolheu = v >= 6.75, resta = cl(1 - t / 1.15);
    ESCOLHA.querySelector('u').textContent = escolheu ? '' : Math.max(1, Math.ceil(resta * 3)); ESCOLHA.querySelector('s').style.width = (resta * 100) + '%';
    a.style.transform = `translateX(${(1 - volta(t / .3)) * -500}px) scale(${escolheu ? .85 : 1})`; a.style.opacity = escolheu ? .3 : 1;
    b.style.transform = `translateX(${(1 - volta((t - .08) / .3)) * 500}px) scale(${escolheu ? 1.18 + .06 * Math.sin((v - 6.75) * 30) * cl(1 - (v - 6.75) / .4) : 1})`; b.classList.toggle('sim', escolheu); }
  // linhas de velocidade na corrida
  LINHAS.style.opacity = (v >= 7.2 && v < 8.3) || (v >= 13.5 && v < 14.6) ? .5 : 0; LINHAS.style.transform = `rotate(${Math.floor(v * 24) * 37}deg) scale(1.1)`;
  // fechamento: título, os dois em cena com o que cada um ganha, três passos um a um e o botão
  CARTAO.style.opacity = card ? 1 : 0;
  NOMES.forEach((n, i) => { const u = cl((v - 16.7 - i * .2) / .35); n.style.opacity = card ? sm(u) : 0; if (!card) return; const p = C.tela(i ? 'amigo' : 'voce'); n.style.left = cl(p.x, 190, 890) + 'px'; n.style.top = (p.y + 34 + (1 - sm(u)) * 30) + 'px'; });
  if (card) { const entra = [['.tit', 16.25], ['.painel', 17.0], ['.p1', 17.3], ['.p2', 18.3], ['.p3', 19.9], ['.cta', 20.7], ['.pe', 17.0]];
    for (const [s, t] of entra) { const x = CARTAO.querySelector(s), u = sm((v - t) / .4); x.style.opacity = u; x.style.transform = `translateY(${(1 - u) * 40}px)`; }
    const passo = v < 18.3 ? '.p1' : v < 19.9 ? '.p2' : v < 20.7 ? '.p3' : '';   // o passo que está sendo lido acende
    for (const s of ['.p1', '.p2', '.p3']) CARTAO.querySelector(s).classList.toggle('vez', s === passo);
    CARTAO.querySelector('.p2 span').textContent = '@seu.amigo eu voltaria por você'.slice(0, Math.max(0, Math.floor((v - 18.5) * 28))) || ' ';
    const toque = Math.pow(Math.max(0, Math.sin((v - 21.0) * Math.PI / .9)), 8); CARTAO.querySelector('.cta').style.transform += ` scale(${1 - .04 * toque})`; }
  PRETO.style.opacity = sm((v - (C.fim - .12)) / .12);   // fecha seco: o vídeo volta ao gancho (laço)
}
