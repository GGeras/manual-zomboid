// Edição do curta do sorteio (31/12): textos cinéticos, etiquetas, HUD com dado da cena, escolha A/B, rebobinar, transições e cartões.
// Tudo é função do tempo do VÍDEO v (sem animação CSS): o mesmo quadro sai sempre igual no render.
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
const volta = x => { x = cl(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };   // passa do ponto e assenta
const el = (id, html = '') => { let e = document.getElementById(id); if (!e) { e = document.createElement('div'); e.id = id; e.innerHTML = html; document.getElementById('main').appendChild(e); } return e; };
const gl = document.getElementById('gl'), PRETO = document.getElementById('preto');
const BARRA = el('barra'), SELO = el('selo', '<b>2×</b><p><em>SORTEIO</em>PROJECT ZOMBOID</p><i></i>'), PREMIO = el('premio', '<div class="raios"></div><em>SORTEIO</em><strong>2 PROJECT<br>ZOMBOID</strong><small>DE GRAÇA NA STEAM</small><i></i>'), TXT = el('txt'), TAG = el('tag', '<span></span><i></i>'), HUD = el('hud'), LINHAS = el('linhas'), FAIXA1 = el('faixa1'), FAIXA2 = el('faixa2'),
  VERM = el('verm'), ESCOLHA = el('escolha', '<div class="rel"><u></u><s></s></div><div class="ops"><div class="op a">FUGIR</div><div class="op b">VOLTAR</div></div>'), REW = el('rew', '<b>&#9664;&#9664;</b><span>8 SEGUNDOS ANTES</span>'),
  CARTAO = el('cartao', `<div class="raios"></div><div class="k k0"><em>SORTEIO</em><strong>2 PROJECT ZOMBOID</strong><small>DE GRAÇA NA STEAM</small></div>
  <div class="chaves"><div class="k ch a"><u>STEAM</u><b>PROJECT<br>ZOMBOID</b><s>1 PRA VOCÊ</s><i></i></div><div class="k ch b"><u>STEAM</u><b>PROJECT<br>ZOMBOID</b><s>1 PRO SEU AMIGO</s><i></i></div></div>
  <div class="k k1"><n>1</n><p><b>Os dois seguem</b> o perfil</p></div>
  <div class="k k2"><n>2</n><p><b>Um comenta</b> marcando o outro</p></div>
  <div class="k com"><i></i><p><b>você</b> <span></span></p></div>
  <div class="k k3"><n>3</n><p>Sorteio <b>20/01</b>: responder o direct em 48 h</p></div>
  <div class="k cta">COMENTA AGORA</div>
  <div class="k pe">Grátis · até 19/01/2027, 23h59 · sem patrocínio do Instagram, da Valve ou da The Indie Stone</div>`), FLASH = el('flash');
const CONF = Array.from({ length: 46 }, (_, i) => { const c = el('conf' + i); c.className = 'conf'; return c; }), rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };

// legendas: [de, até, linhas]; *palavra* = destaque em caixa. Cada palavra estoura na sua vez
const FALAS = [[0, 1.5, 'VOCÊ VOLTARIA|PELO *SEU AMIGO?*', 1300], [2.15, 3.4, 'ELE *CAIU.*', 1330], [3.55, 4.6, 'O CARRO TÁ|*LIGADO.*', 1330], [4.65, 5.55, '*FUGIR* É FÁCIL.', 1330],
  [7.25, 8.4, '*VOLTEI.*', 1330], [11.25, 12.2, 'NINGUÉM FICA|PRA *TRÁS.*', 1330], [12.3, 13.3, '*LEVANTA!*', 1330], [13.4, 14.5, 'CORRE PRO|*CARRO!*', 1330], [14.6, 16.0, 'MARCA QUEM|*VOLTARIA*|POR VOCÊ', 1230]];
let ultimo = null;
const legenda = v => { const f = FALAS.find(f => v >= f[0] && v < f[1]); if (!f) { TXT.style.opacity = 0; ultimo = null; return; }
  if (ultimo !== f) { ultimo = f; TXT.innerHTML = f[2].split('|').map(l => '<div>' + l.split(/(\*[^*]+\*)/).filter(Boolean).map(p => { const d = p[0] === '*'; return p.replace(/\*/g, '').trim().split(' ').map(w => `<span class="${d ? 'd' : ''}">${w}</span>`).join(' '); }).join(' ') + '</div>').join(''); }
  TXT.style.opacity = 1 - sm((v - f[1] + .1) / .1); TXT.style.top = f[3] + 'px';
  TXT.querySelectorAll('span').forEach((s, i) => { const u = f[0] === 0 ? 1 : cl((v - f[0] - i * .11) / .22); s.style.opacity = u > 0 ? 1 : 0; s.style.transform = `translateY(${(1 - volta(u)) * 60}px) scale(${.5 + .5 * volta(u)}) rotate(${(1 - u) * (i % 2 ? 9 : -9)}deg)`; }); };

// transições: [instante do corte, tipo]
const CORTES = [[1.5, 'glitch'], [2.0, 'flash'], [3.4, 'chicoteE'], [4.6, 'soco'], [5.6, 'soco'], [7.2, 'chicoteD'], [8.4, 'flash'], [9.9, 'chicoteE'], [11.2, 'soco'], [12.2, 'chicoteD'], [13.3, 'soco'], [14.5, 'chicoteE'], [16.0, 'flash']];
const GOLPES = [.3, 8.95, 10.32, 11.45];   // instante do contato no vídeo
const imagem = v => { let tx = 0, ty = 0, esc = 1.02, blur = 0, extra = '', fl = 0;
  for (const [c, tipo] of CORTES) { const d = v - c; if (d < -.12 || d > .2) continue; const antes = d < 0, k = antes ? 1 + d / .12 : 1 - d / .2, k2 = k * k;   // k: 1 no corte, 0 longe dele
    if (tipo.startsWith('chicote')) { const dir = tipo.endsWith('E') ? -1 : 1; tx += dir * (antes ? 1 : -1) * 260 * k2; blur += 26 * k2; esc += .28 * k2; }
    if (tipo === 'soco') { esc += .22 * k2; blur += 8 * k2; }
    if (tipo === 'flash') { fl = Math.max(fl, .95 * k2); esc += .1 * k2; }
    if (tipo === 'glitch') { tx += Math.sin(v * 97) * 40 * k; blur += 3 * k; extra += ` hue-rotate(${Math.sin(v * 61) * 90 * k}deg) saturate(${1 + 2 * k})`; } }
  for (const g of GOLPES) { const d = v - g; if (d >= 0 && d < .3) { const k = 1 - d / .3; tx += Math.sin(d * 130) * 34 * k; ty += Math.cos(d * 111) * 28 * k; esc += .14 * k * k; if (d < .1) fl = Math.max(fl, .55 * (1 - d / .1)); extra += ` saturate(${1 + .8 * k}) contrast(${1 + .25 * k})`; } }
  if (v >= 1.5 && v < 2.0) { tx += Math.sin(v * 53) * 18; extra += ' saturate(.25) contrast(1.35) brightness(1.15)'; }
  gl.style.transform = `translate(${tx}px,${ty}px) scale(${esc})`; gl.style.filter = (blur > .3 ? `blur(${blur.toFixed(1)}px)` : '') + extra; FLASH.style.opacity = fl; };

const etiqueta = (p, texto, cor, t) => { TAG.style.opacity = sm(t / .15); TAG.style.left = cl(p.x, 190, 890) + 'px'; TAG.style.top = cl(p.y, 470, 1100) + 'px'; TAG.firstElementChild.textContent = texto; TAG.style.setProperty('--c', cor); TAG.style.transform = `translate(-50%,-100%) scale(${.6 + .4 * volta(cl(t / .3))}) translateY(${Math.sin(t * 7) * 8}px)`; };

export function edicao(v, C) {
  legenda(v); imagem(v);
  BARRA.style.width = (cl(v / C.fim) * 100) + '%';
  const card = v >= 16.0;
  // o prêmio: placa gigante no gancho e no convite; no resto, selo grande pulsando
  const grande = v < 1.5 ? 1 : v >= 14.6 && v < 16.0 ? 1 : 0, ent = v < 1.5 ? (v < .02 ? 1 : cl(v / .25)) : cl((v - 14.6) / .3), sai = v < 1.5 ? sm((v - 1.25) / .25) : 0;
  PREMIO.style.opacity = grande ? 1 - sai : 0; PREMIO.style.transform = `translateX(-50%) translateY(${-sai * 220}px) scale(${(v < 1.5 ? 1 + .12 * (1 - sm(v / .3)) : .4 + .6 * volta(ent)) * (1 + .025 * Math.sin(v * 8)) * (1 - .5 * sai)})`;
  SELO.style.opacity = card || grande && !sai ? 0 : 1; const pulso = Math.pow(Math.max(0, Math.sin(v * Math.PI / 1.1)), 12);
  SELO.style.transform = `translateX(-50%) scale(${1 + .13 * pulso}) rotate(${Math.sin(v * 24) * 1.6 * pulso}deg)`;
  const brilho = (x, t) => { x.style.left = (-30 + 180 * ((t % 1.6) / .6)) + '%'; };
  brilho(SELO.querySelector('i'), v); brilho(PREMIO.querySelector('i'), v + .1);
  PREMIO.querySelector('.raios').style.transform = `translate(-50%,-50%) rotate(${v * 40}deg)`;
  // etiquetas presas na cabeça (quem é quem: é o que a pessoa marca)
  if (v >= 2.2 && v < 3.4) etiqueta(C.tela('amigo'), 'SEU AMIGO', '#4aa8ff', v - 2.2); else if (v >= 3.55 && v < 4.6) etiqueta(C.tela('voce'), 'VOCÊ', '#ffcf33', v - 3.55); else TAG.style.opacity = 0;
  // HUD com o dado da própria cena
  const hud = v >= 2.0 && v < 14.5 && !(v >= 5.6 && v < 7.2) && !(v >= 3.55 && v < 4.6); HUD.style.opacity = hud ? 1 : 0;
  if (hud) { const { dist, perto } = C.dados(); HUD.innerHTML = `<div><small>ZUMBIS NELE</small><b class="${perto > 2 ? 'r' : ''}">${perto}</b></div><div><small>VOCÊ ATÉ ELE</small><b>${Math.round(dist)} m</b></div>`; }
  // perigo: vinheta vermelha pulsando como coração
  VERM.style.opacity = v >= 2.0 && v < 8.4 ? .35 + .4 * Math.pow(Math.max(0, Math.sin(v * Math.PI * 2 * 1.6)), 6) : v < 1.5 ? .5 : 0;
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
  LINHAS.style.opacity = (v >= 7.2 && v < 8.4) || (v >= 13.3 && v < 14.5) ? .5 : 0; LINHAS.style.transform = `rotate(${Math.floor(v * 24) * 37}deg) scale(1.1)`;
  // cartões do sorteio
  CARTAO.style.opacity = card ? sm((v - 16.0) / .2) : 0;
  CONF.forEach((c, i) => { const t = v - 16.05 - rnd(i + 90) * .5, on = card && t > 0; c.style.opacity = on ? Math.max(0, 1 - t / 3.2) : 0; if (!on) return;
    const x = 540 + (rnd(i) - .5) * 1500 * Math.min(1, t * 1.5), y = 560 - 700 * rnd(i + 30) * Math.min(1, t * 2.2) + 420 * t * t;
    c.style.transform = `translate(${x + Math.sin(t * 5 + i) * 30}px,${y}px) rotate(${t * (200 + 500 * rnd(i + 60))}deg) scaleY(${Math.cos(t * 9 + i)})`; c.style.background = ['#ffcf33', '#ff4b3a', '#4aa8ff', '#fff'][i % 4]; });
  CARTAO.querySelector('.raios').style.transform = `translate(-50%,-50%) rotate(${v * 24}deg)`;
  CARTAO.querySelectorAll('.ch i').forEach((x, i) => brilho(x, v + i * .5));
  if (card) { const entra = [['.k0', 16.05], ['.a', 16.3], ['.b', 16.55], ['.k1', 17.1], ['.k2', 17.8], ['.com', 18.1], ['.k3', 19.4], ['.cta', 20.2], ['.pe', 16.4]];
    for (const [s, t] of entra) { const x = CARTAO.querySelector(s), u = cl((v - t) / .3); x.style.opacity = sm(u); x.style.transform = s === '.a' || s === '.b' ? `translateY(${(1 - volta(u)) * -500 + Math.sin(v * 3 + (s === '.a' ? 0 : 2)) * 10}px) rotate(${(s === '.a' ? -5 : 5) + (1 - volta(u)) * (s === '.a' ? -40 : 40)}deg)`
      : `translateX(${(1 - volta(u)) * (s === '.k0' || s === '.cta' || s === '.pe' ? 0 : -260)}px) scale(${s === '.k0' || s === '.cta' ? .6 + .4 * volta(u) + (s === '.cta' ? .05 * Math.sin(v * 9) : .02 * Math.sin(v * 7)) : 1})`; }
    CARTAO.querySelector('.com span').textContent = '@seu.amigo eu voltaria por você'.slice(0, Math.max(0, Math.floor((v - 18.3) * 30))); }
  PRETO.style.opacity = sm((v - (C.fim - .12)) / .12);   // fecha seco: o vídeo volta ao gancho (laço)
}
