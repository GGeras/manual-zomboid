// Destaques do Instagram: capas + stories (1080x1920 PNG).
// Uso (raiz do repo): node ferramentas/destaques/gerar.js [nome-do-destaque]
// Saída: projeto/out/destaques/ (fora do git). Estrutura: canal/destaques-instagram.md
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..', '..');
const OUT = path.join(RAIZ, 'projeto', 'out', 'destaques');
const url = (p) => 'file://' + path.join(RAIZ, p);
const IT = (n) => url(`projeto/assets/items/Item_${n}.png`);
const LOGO = url('referencias/marca/logo-icone-1x1.png');
const LOGO_H = url('referencias/marca/logo-horizontal-3x1.png');
const CAPA = (n) => url(`referencias/capas/finais/ep${n}.jpg`);

const C = { preto: '#111111', vermelho: '#FF3D55', sangue: '#C8102E', bege: '#EFE5CF', verde: '#8FE04A', amarelo: '#FFB020' };
const LINK_SITE = 'manual-zomboid-site.mundomix.workers.dev';
const LINK_DISCORD = 'discord.gg/gxsn9SYPFu';

// --- conteúdo (texto do canal; nenhum dado do jogo) ---
const DESTAQUES = [
  { id: '1-central', nome: 'CENTRAL', cor: C.vermelho, icone: LOGO, logo: true, stories: [
    { t1: 'NOVO POR AQUI?', t2: 'COMECE AQUI', corpo: 'Tudo do Manual Zomboid fora do Instagram, num lugar só.', grande: LOGO, logo: true },
    { t1: 'O QUE TEM', t2: 'NO SITE', lista: [['Map', 'Guias'], ['Pencil', 'Tierlists'], ['Clipboard', 'Comunidade'], ['WalkieTalkieMilitary', 'Discord'], ['Television', 'Shorts']] },
    { t1: 'TUDO NUM', t2: 'LINK SÓ', corpo: 'Toque no link e entre.', link: LINK_SITE },
  ]},
  { id: '2-discord', nome: 'DISCORD', cor: C.verde, icone: IT('WalkieTalkieMilitary'), stories: [
    { t1: 'TEM SERVIDOR', t2: 'NO DISCORD', corpo: 'O ponto de encontro de quem joga Project Zomboid em português.', grande: IT('WalkieTalkieMilitary') },
    { t1: 'OS', t2: 'CANAIS', canais: ['Jogar junto', 'Dicas e truques', 'Bases', 'Regras'] },
    { t1: 'ENTRA,', t2: 'É GRÁTIS', corpo: 'Toque no link e entre no servidor.', link: LINK_DISCORD },
  ]},
  { id: '3-jogar-junto', nome: 'JOGAR JUNTO', cor: C.verde, icone: IT('HamRadioMilitary'), stories: [
    { t1: 'CANSOU DE', t2: 'MORRER SOZINHO?', grande: IT('HamRadioMilitary') },
    { t1: 'ACHE SEU', t2: 'GRUPO', corpo: 'No canal Jogar junto do Discord você posta e acha gente para jogar.', canais: ['Jogar junto'] },
    { t1: 'COMO', t2: 'POSTAR', passos: ['Modo de jogo', 'Seu horário', 'Servidor e mods'] },
    { t1: 'BORA', t2: 'JOGAR JUNTO', corpo: 'Toque no link e se apresente no canal.', link: LINK_DISCORD },
  ]},
  { id: '4-comunidade', nome: 'COMUNIDADE', cor: C.amarelo, icone: IT('Clipboard'), stories: [
    { t1: 'MOSTRA SUA', t2: 'BASE', corpo: 'A Comunidade é o fórum do Manual Zomboid, no site.', grande: IT('Clipboard') },
    { t1: 'COMO', t2: 'FUNCIONA', lista: [['Book_Photography', 'Post com print'], ['Hammer', 'Voto 👊 Brabo'], ['Television', 'Tópico de cada vídeo novo']] },
    { t1: 'ENTRA COM', t2: 'DISCORD', corpo: 'Ou com Google. Sem senha.', link: LINK_SITE + '/comunidade' },
  ]},
  { id: '5-tierlists', nome: 'TIERLISTS', cor: C.amarelo, icone: IT('Pencil'), stories: [
    { t1: 'QUAL A MELHOR', t2: 'ARMA?', corpo: 'Quem decide é a comunidade.', tiers: true },
    { t1: 'VOTE NAS', t2: 'TIERLISTS', passos: ['Melhor arma corpo a corpo', 'Melhor mochila', 'Sugira a sua'] },
    { t1: 'DÁ SEU', t2: 'VOTO', corpo: 'Toque no link e vote.', link: LINK_SITE + '/comunidade/tierlists' },
  ]},
  { id: '6-guias', nome: 'GUIAS', cor: C.vermelho, icone: IT('Map'), stories: [
    { t1: 'TODOS OS VÍDEOS', t2: 'POR TEMA', corpo: 'Horta, animais, cozinha, medicina e muito mais.', grande: IT('Map') },
    { t1: 'ÚLTIMOS', t2: 'EPISÓDIOS', capas: ['38', '36', '34'] },
    { t1: 'GUIAS', t2: 'NO SITE', corpo: 'Textos que aprofundam cada vídeo.', link: LINK_SITE + '/guias' },
  ]},
  { id: '7-novidades', nome: 'NOVIDADES', cor: C.verde, icone: IT('Radio'), stories: [
    { t1: 'NOVIDADES DO', t2: 'ZOMBOID', corpo: 'Atualizações do jogo, sempre com o número da build.', grande: IT('Radio') },
  ]},
  { id: '8-sobre', nome: 'SOBRE', cor: C.vermelho, icone: IT('Flier'), stories: [
    { t1: 'O QUE É O', t2: 'MANUAL ZOMBOID', corpo: 'Project Zomboid explicado em vídeos curtos, em português.', grande: LOGO, logo: true },
    { t1: 'VÍDEO NOVO', t2: '12H E 18H30', corpo: 'Horário de Brasília.', grande: IT('Television') },
    { t1: 'CANAL', t2: 'DE FÃ', corpo: 'Sem ligação oficial com a The Indie Stone. Jogue o original:', link: 'projectzomboid.com' },
  ]},
];

// --- estilo ---
const BASE_CSS = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:${C.preto}}
body{font-family:Inter,sans-serif;color:${C.bege};position:relative}
.fundo{position:absolute;inset:0;background:
  radial-gradient(ellipse 90% 55% at 50% 48%, var(--tint) 0%, transparent 70%),
  linear-gradient(180deg,#0b0b0b 0%,#151515 50%,#0b0b0b 100%)}
.grao{position:absolute;inset:0;opacity:.10;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.px{position:absolute;background:${C.bege};opacity:.35}
.pix{image-rendering:pixelated}
`;
const tint = (cor, a) => cor + Math.round(a * 255).toString(16).padStart(2, '0');
const pixels = (seed) => {
  let s = seed, r = () => (s = (s * 9301 + 49297) % 233280) / 233280, h = '';
  for (let i = 0; i < 7; i++) {
    const x = r() < .5 ? 18 + r() * 50 : 1010 + r() * 40, y = 330 + r() * 1200, t = [12, 18, 26][Math.floor(r() * 3)];
    h += `<div class="px" style="left:${x}px;top:${y}px;width:${t}px;height:${t}px"></div>`;
  }
  return h;
};

function capaHTML(d) {
  const img = d.logo
    ? `<img src="${d.icone}" style="width:860px;height:860px">`
    : `<img class="pix" src="${d.icone}" style="width:576px;height:576px">`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  .anel{position:absolute;left:40px;top:460px;width:1000px;height:1000px;border-radius:50%;
    border:26px solid ${C.sangue};background:radial-gradient(circle at 50% 40%, ${tint(d.cor, .22)}, #141414 72%);
    display:flex;align-items:center;justify-content:center;box-shadow:0 0 80px ${tint(C.sangue, .35)}}
  </style></head><body style="--tint:${tint(C.sangue, .18)}"><div class="fundo"></div><div class="grao"></div>
  <div class="anel">${img}</div></body></html>`;
}

function storyHTML(d, s, i, n) {
  const cor = d.cor;
  let meio = '';
  if (s.grande) meio = s.logo
    ? `<img src="${s.grande}" style="width:520px;height:520px">`
    : `<div class="slot g"><img class="pix" src="${s.grande}" style="width:352px;height:352px"></div>`;
  if (s.lista) meio = `<div class="lista">${s.lista.map(([ic, tx]) =>
    `<div class="li"><div class="slot p"><img class="pix" src="${IT(ic)}" style="width:96px;height:96px"></div><span>${tx}</span></div>`).join('')}</div>`;
  if (s.canais) meio = `<div class="lista">${s.canais.map((c) => `<div class="canal"><b>#</b> ${c}</div>`).join('')}</div>`;
  if (s.passos) meio = `<div class="lista">${s.passos.map((p, k) => `<div class="passo"><b>${k + 1}</b><span>${p}</span></div>`).join('')}</div>`;
  if (s.tiers) meio = `<div class="tiers">${[['S+', '#FF3D55'], ['S', '#FF8A3D'], ['A', '#FFB020'], ['B', '#8FE04A'], ['C', '#4FC3F7'], ['D', '#7A86FF']]
    .map(([t, c]) => `<div class="tr"><div class="tl" style="background:${c}">${t}</div><div class="tb"></div></div>`).join('')}</div>`;
  if (s.capas) meio = `<div class="capas">${s.capas.map((e) => `<img src="${CAPA(e)}">`).join('')}</div>`;
  const corpo = s.corpo ? `<p class="corpo">${s.corpo}</p>` : '';
  const link = s.link ? `<div class="link"><div class="seta">↓ TOQUE NO LINK</div><div class="url">${s.link}</div></div>` : '';
  if (s.link && !meio) meio = d.logo
    ? `<img src="${d.icone}" style="width:320px;height:320px">`
    : `<div class="slot m"><img class="pix" src="${d.icone}" style="width:224px;height:224px"></div>`;
  const dots = Array.from({ length: n }, (_, k) => (k === i ? '■' : '□')).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  .topo{position:absolute;left:70px;top:210px;display:flex;align-items:center;gap:24px}
  .topo img{width:110px;height:110px}
  .rot{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:30px;letter-spacing:4px;color:${cor};
    border:3px solid ${cor};padding:8px 18px}
  .tit{position:absolute;left:60px;right:60px;top:380px;text-align:center;font-weight:900;letter-spacing:-3px;line-height:.98;
    text-shadow:0 8px 0 rgba(0,0,0,.55)}
  .l1{font-size:96px;color:${C.bege};white-space:nowrap;display:table;margin:0 auto}
  .l2{font-size:132px;color:${cor};white-space:nowrap;display:table;margin:0 auto}
  .meio{position:absolute;left:0;right:0;top:${s.link ? 680 : s.canais && s.corpo ? 820 : 720}px;display:flex;justify-content:center}
  .slot{background:linear-gradient(160deg,#2a2a2a,#161616);border:4px solid ${tint(cor, .6)};border-radius:28px;
    display:flex;align-items:center;justify-content:center;box-shadow:0 20px 50px rgba(0,0,0,.6), inset 0 0 0 4px #0008}
  .slot.g{width:480px;height:480px}.slot.m{width:300px;height:300px}.slot.p{width:140px;height:140px;border-radius:20px;flex:none}
  .lista{display:flex;flex-direction:column;gap:26px;width:900px}
  .li{display:flex;align-items:center;gap:36px;font-size:54px;font-weight:800}
  .canal{background:#1b1b1b;border-left:10px solid ${cor};border-radius:14px;padding:26px 36px;font-size:58px;font-weight:800}
  .canal b{color:${cor}}.li span,.passo span{text-wrap:balance}
  .passo{display:flex;align-items:center;gap:32px;font-size:50px;line-height:1.15;font-weight:800}
  .passo b{flex:none;width:110px;height:110px;border-radius:20px;background:${cor};color:${C.preto};display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900}
  .tiers{display:flex;flex-direction:column;gap:12px;width:820px}
  .tr{display:flex;gap:12px;height:96px}.tl{width:150px;border-radius:10px;color:${C.preto};font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center}
  .tb{flex:1;background:#1b1b1b;border-radius:10px}
  .capas{display:flex;gap:24px}.capas img{width:300px;height:533px;border-radius:18px;border:4px solid ${tint(cor, .6)};box-shadow:0 20px 50px #000a}
  .corpo{position:absolute;left:110px;right:110px;top:${s.link ? 1030 : s.tiers ? 1400 : s.canais ? 1000 : 1290}px;text-align:center;text-wrap:balance;font-size:52px;font-weight:600;line-height:1.25;color:${C.bege}}
  .link{position:absolute;left:0;right:0;top:1210px;text-align:center}
  .seta{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:40px;letter-spacing:6px;color:${cor}}
  .url{margin-top:250px;font-family:'JetBrains Mono',monospace;font-size:30px;color:#9c9384;white-space:nowrap;display:inline-block}
  .pos{position:absolute;right:70px;top:238px;font-family:'JetBrains Mono',monospace;font-size:34px;color:${cor};letter-spacing:6px}
  .base{position:absolute;left:0;right:0;top:1610px;display:flex;justify-content:center}.base img{width:300px}
  </style></head><body style="--tint:${tint(cor, .16)}"><div class="fundo"></div><div class="grao"></div>${pixels(i * 7 + d.nome.length)}
  <div class="topo"><img src="${LOGO}"><div class="rot">${d.nome}</div></div>
  ${n > 1 ? `<div class="pos">${dots}</div>` : ''}
  <div class="tit"><div class="l1">${s.t1}</div><div class="l2">${s.t2}</div></div>
  ${meio ? `<div class="meio">${meio}</div>` : ''}${corpo}${link}
  <div class="base"><img src="${LOGO_H}"></div>
  <script>window.pronto=document.fonts.ready.then(()=>{for(const el of document.querySelectorAll('.l1,.l2,.url')){let f=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>940&&f>16){f-=1;el.style.fontSize=f+'px'}}})</script></body></html>`;
}

function folhaHTML(arqs) {
  const capas = DESTAQUES.map((d) => `<div class="d"><div class="c"><img src="file://${path.join(OUT, d.id, '0-capa.png')}"></div><span>${d.nome}</span></div>`).join('');
  const stories = arqs.map((a) => `<img class="s" src="file://${a}">`).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  body{margin:0;background:#000;color:#eee;font-family:Inter,sans-serif;padding:40px;width:1920px}
  h2{font-weight:800;margin:10px 0 24px}
  .perfil{display:flex;gap:34px;margin-bottom:50px}.d{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:22px}
  .c{width:150px;height:150px;border-radius:50%;overflow:hidden;border:3px solid #444;padding:4px;background:#000}
  .c img{width:100%;height:100%;object-fit:cover;object-position:50% 50%;border-radius:50%}
  .grade{display:flex;flex-wrap:wrap;gap:16px}.s{width:216px;height:384px;border-radius:10px}
  </style></head><body><h2>Perfil (como aparece)</h2><div class="perfil">${capas}</div><h2>Stories</h2><div class="grade">${stories}</div></body></html>`;
}

(async () => {
  // confere se os arquivos de imagem são PNG/JPG de verdade (não ponteiro do LFS)
  const usados = new Set(JSON.stringify(DESTAQUES).match(/file:\/\/[^"]+\.(png|jpg)/g));
  [LOGO, LOGO_H].forEach((u) => usados.add(u));
  DESTAQUES.forEach((d) => d.stories.forEach((st) => (st.lista || []).forEach(([ic]) => usados.add(IT(ic)))));
  DESTAQUES.forEach((d) => d.stories.forEach((st) => (st.capas || []).forEach((e) => usados.add(CAPA(e)))));
  const ruins = [...usados].filter((u) => { const b = fs.readFileSync(u.slice(7)).subarray(0, 4).toString('hex'); return b !== '89504e47' && !b.startsWith('ffd8'); });
  if (ruins.length) { console.error('Arquivo sem imagem (rode git lfs pull):\n' + ruins.join('\n')); process.exit(1); }
  const so = process.argv[2];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const todos = [];
  for (const d of DESTAQUES) {
    const pasta = path.join(OUT, d.id);
    if (so && !d.id.includes(so)) continue;
    fs.mkdirSync(pasta, { recursive: true });
    const jobs = [['0-capa.png', capaHTML(d)], ...d.stories.map((s, i) => [`${i + 1}.png`, storyHTML(d, s, i, d.stories.length)])];
    for (const [nome, html] of jobs) {
      const tmp = path.join(pasta, '_tmp.html');
      fs.writeFileSync(tmp, html);
      await page.goto('file://' + tmp);
      await page.evaluate(() => window.pronto || document.fonts.ready);
      await page.waitForFunction(() => [...document.images].every((im) => im.complete));
      await page.screenshot({ path: path.join(pasta, nome) });
      fs.unlinkSync(tmp);
      if (nome !== '0-capa.png') todos.push(path.join(pasta, nome));
    }
  }
  if (!so) {
    const p2 = await browser.newPage({ viewport: { width: 1920, height: 1000 } });
    const tmp = path.join(OUT, '_folha.html');
    fs.writeFileSync(tmp, folhaHTML(todos));
    await p2.goto('file://' + tmp);
    await p2.waitForFunction(() => [...document.images].every((im) => im.complete));
    await p2.screenshot({ path: path.join(OUT, 'folha-revisao.png'), fullPage: true });
    fs.unlinkSync(tmp);
  }
  await browser.close();
  console.log('ok:', OUT);
})();
