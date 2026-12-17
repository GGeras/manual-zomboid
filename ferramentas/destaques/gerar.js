// Destaques do Instagram: capas + stories (1080x1920).
// Uso (raiz do repo): node ferramentas/destaques/gerar.js [nome-do-destaque] [--pacote N]
//   sem nome = todos + folha-revisao.png; --pacote N = também monta projeto/out/Destaques-Instagram-vN/ (JPG + LEIA-ME) e o .zip
// Saída: projeto/out/destaques/ (fora do git). Estrutura e textos: canal/destaques-instagram.md
// v5 (17/12): quadros dos episódios novos e dos curtas em 2x; título e conteúdo empilhados embaixo (a cena fica livre em cima);
//   um logo só, sem URL repetindo a figurinha; o foco do quadro se ajusta à altura do conteúdo de cada story.
// v4 (15/12): site novo (chat ao vivo, comunidade, tierlists) com prints reais do site em tela de celular (site.mjs); DISCORD vira só o link.
// v3 (07/12): cada destaque num lugar do jogo diferente (quadro 3D de episódio aprovado, ver fundos.mjs); painéis no estilo da interface.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const RAIZ = path.resolve(__dirname, '..', '..');
const OUT = path.join(RAIZ, 'projeto', 'out', 'destaques');
const FUNDOS = path.join(OUT, '_fundos');
const url = (p) => 'file://' + path.join(RAIZ, p);
const IT = (n) => url(`projeto/assets/items/${n.startsWith('profession_') ? n : 'Item_' + n}.png`);
const LOGO = url('referencias/marca/logo-icone-1x1.png');
const LOGO_H = url('referencias/marca/logo-horizontal-3x1.png');
const CAPA = (n) => url(`referencias/capas/finais/ep${n}.jpg`);
const FUNDO = (k) => 'file://' + path.join(FUNDOS, `ep${k.split(':')[0]}_${k.split(':')[1].padStart(3, '0')}.png`);

const C = { preto: '#111111', vermelho: '#FF3D55', sangue: '#C8102E', bege: '#EFE5CF', verde: '#8FE04A', amarelo: '#FFB020', fogo: '#FF8A3D', anil: '#7A86FF', azul: '#4FC3F7', ciano: '#2FE3C4' };
const SITE = 'manualzomboid.site';
const TELA = (n) => 'file://' + path.join(OUT, '_site', `${n}.png`);
const DISCORD = 'discord.gg/gxsn9SYPFu';

// --- conteúdo (texto do canal; nenhum dado do jogo) ---
// fundo: [ep:segundo, foco x, foco y, zoom] em pixels do quadro 1080x1920 — o foco vai para o meio do espaço livre acima do título.
// Nenhum quadro repetido.
const DESTAQUES = [
  { id: '1-central', nome: 'CENTRAL', lugar: 'curtas em 3D', cor: C.vermelho, icone: LOGO, logo: true, stories: [
    { fundo: ['perdido:34', 540, 380, 1.15], t1: 'NOVO NO', t2: 'MANUAL ZOMBOID?', corpo: 'Tem um site inteiro para quem joga Project Zomboid. De graça.' },
    { fundo: ['ferro:30', 440, 620, 1.1], t1: 'O QUE TEM', t2: 'NO SITE', lista: [['HamRadioMilitary', 'Chat ao vivo', 'ache gente para jogar agora'], ['Clipboard', 'Comunidade', 'poste sua base, tire dúvida'], ['Pencil', 'Tierlists', 'vote do S+ ao D'], ['Map', 'Guias', 'o vídeo explicado em texto']] },
    { fundo: ['diario:16', 250, 900, 1.15], t1: 'UM LINK,', t2: 'TUDO DENTRO', corpo: 'Toque e salve nos favoritos.', ligar: 'SITE', link: true },
  ]},
  { id: '2-chat', nome: 'CHAT', rotulo: 'CHAT AO VIVO', lugar: 'diário, ferro-velho, sala (EP43), curta na mata', cor: C.fogo, icone: IT('HamRadioMilitary'), stories: [
    { fundo: ['diario:6', 620, 800, 1.1], t1: 'CANSOU DE', t2: 'JOGAR SOZINHO?', corpo: 'Entra e acha parceiro pra sua run.', print: ['chat', 130, 420] },
    { fundo: ['ferro:43', 450, 720, 1.2], t1: 'TRÊS SALAS,', t2: 'GENTE DE VERDADE', canais: [['Geral', 'papo livre sobre Zomboid'], ['Ajuda', 'travou? alguém responde'], ['Jogar junto', 'procure grupo e servidor']] },
    { fundo: ['43:49', 870, 1020, 1.7], t1: 'COMO', t2: 'MARCAR A RUN', passos: ['Entre na sala certa', 'Diga modo, horário e servidor', 'Combine e bora jogar'] },
    { fundo: ['perdido:22', 500, 520, 1.1], t1: 'CHAMA', t2: 'A GALERA', corpo: 'Ler é livre. Para falar, crie sua conta.', ligar: 'SITE /comunidade/chat', link: true },
  ]},
  { id: '3-comunidade', nome: 'COMUNIDADE', lugar: 'horta (EP48), armadilha (EP52), couro (EP50)', cor: C.amarelo, icone: IT('Clipboard'), stories: [
    { fundo: ['48:34', 380, 1000, 1.55], t1: 'MOSTRA SUA', t2: 'BASE', corpo: 'Pergunte, mostre, conte como morreu.', print: ['comunidade', 870, 390] },
    { fundo: ['52:45', 520, 960, 1.6], t1: 'O QUE DÁ', t2: 'PRA FAZER', lista: [['Book_Photography', 'Postar com print', 'cola o print e pronto'], ['Hammer', 'Dar 👊 Brabo', 'o melhor post sobe'], ['profession_parkranger2', 'Perfil com foto', 'avatar de profissão do jogo'], ['Radio', 'Sino de aviso', 'avisa quando te respondem']] },
    { fundo: ['50:21', 420, 1050, 1.8], t1: 'FAÇA', t2: 'AMIGOS', corpo: 'Avalie outros sobreviventes: respeitoso, inteligente, prestativo.', item: 'profession_doctor2' },
    { fundo: ['48:40', 700, 1000, 1.5], t1: 'CRIA SUA', t2: 'CONTA', corpo: 'Só um @ e uma senha.', ligar: 'SITE /comunidade', link: true },
  ]},
  { id: '4-tierlists', nome: 'TIERLISTS', lugar: 'oficina (EP45), ferro-velho', cor: C.ciano, icone: IT('Pencil'), stories: [
    { fundo: ['45:11', 500, 1100, 1.6], t1: 'QUAL A MELHOR', t2: 'ARMA?', corpo: 'Quem decide é a comunidade.', tiers: true },
    { fundo: ['45:49', 900, 950, 1.5], t1: 'TIERLISTS', t2: 'DO CANAL', lista: [['Axe', 'Arma corpo a corpo', 'todas as do jogo'], ['HuntingRifle', 'Arma de fogo', 'com munição e pente'], ['Backpack', 'Mochila ou bolsa', 'capacidade e peso'], ['profession_securityguard2', 'Profissões e traços', 'a build que vale']] },
    { fundo: ['45:3', 850, 760, 1.5], t1: 'VOTE DO', t2: 'S+ AO D', corpo: 'Com nome ou anônimo. A média decide a linha.', print: ['tierlist-armas', 1035, 340] },
    { fundo: ['ferro:37', 510, 560, 1.1], t1: 'SUGIRA', t2: 'A SUA', corpo: 'Crie uma tierlist. As mais apoiadas viram oficiais.', ligar: 'SITE /comunidade/tierlists', link: true },
  ]},
  { id: '5-discord', nome: 'DISCORD', lugar: 'curta do diário (zumbis)', cor: C.anil, icone: IT('WalkieTalkieMilitary'), stories: [
    { fundo: ['diario:11', 540, 800, 1.1], t1: 'TAMBÉM NO', t2: 'DISCORD', corpo: 'Toque no link e entre no servidor.', ligar: 'DISCORD', link: true },
  ]},
  { id: '6-guias', nome: 'GUIAS', lugar: 'caça (EP55), ferimento (EP51), abate (EP47)', cor: C.verde, icone: IT('Map'), stories: [
    { fundo: ['55:13', 890, 780, 1.45], t1: 'CADA DICA,', t2: 'EM TEXTO', corpo: 'O que o canal conferiu sobre cada tema, com a fonte.', print: ['guias', 830, 530] },
    { fundo: ['51:36', 640, 760, 1.35], t1: 'ÚLTIMOS', t2: 'EPISÓDIOS', capas: ['55', '52', '51'] },
    { fundo: ['47:3', 650, 950, 1.5], t1: 'GUIAS', t2: 'NO SITE', corpo: 'Para consultar quando precisar.', ligar: 'SITE /guias', link: true },
  ]},
  { id: '7-novidades', nome: 'NOVIDADES', lugar: 'estrada (EP55)', cor: C.azul, icone: IT('Radio'), stories: [
    { fundo: ['55:33', 520, 1000, 1.45], t1: 'O JOGO', t2: 'MUDOU?', corpo: 'Aqui ficam as atualizações do Project Zomboid, sempre com o número da build.', item: 'Radio' },
  ]},
  { id: '8-sobre', nome: 'SOBRE', lugar: 'curta na mata, abate à noite (EP55), pesca (EP49)', cor: C.vermelho, icone: IT('Flier'), stories: [
    { fundo: ['perdido:7', 440, 850, 1.1], t1: 'O QUE É O', t2: 'MANUAL ZOMBOID', corpo: 'Project Zomboid explicado em vídeos curtos, em português. Da comunidade, para a comunidade.' },
    { fundo: ['55:18', 410, 880, 1.8], t1: 'VÍDEO NOVO', t2: '12H E 18H30', corpo: 'Horário de Brasília.', item: 'Television' },
    { fundo: ['49:20', 420, 700, 1.8], t1: 'CANAL', t2: 'DE FÃ', corpo: 'Sem ligação oficial com a The Indie Stone. Jogue o original: projectzomboid.com', ligar: 'https://projectzomboid.com', link: true },
  ]},
];

// --- estilo ---
const tint = (cor, a) => cor + Math.round(a * 255).toString(16).padStart(2, '0');
const GRAO = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;
const BASE_CSS = `
@font-face{font-family:Inter;src:url("${require('url').pathToFileURL(path.join(RAIZ, 'projeto/runtime/fonts/InterVariable.woff2')).href}");font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#0b0b0b}
body{font-family:Inter,sans-serif;color:${C.bege};position:relative}
.grao{position:absolute;inset:0;opacity:.09;background-image:${GRAO}}
.pix{image-rendering:pixelated}
`;

function capaHTML(d) {
  const img = d.logo
    ? `<img src="${d.icone}" style="width:860px;height:860px">`
    : `<img class="pix" src="${d.icone}" style="width:576px;height:576px">`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  body{background:radial-gradient(ellipse 90% 55% at 50% 48%, ${tint(C.sangue, .18)} 0%, transparent 70%),linear-gradient(180deg,#0b0b0b,#151515 50%,#0b0b0b)}
  .anel{position:absolute;left:40px;top:460px;width:1000px;height:1000px;border-radius:50%;
    border:26px solid ${C.sangue};background:radial-gradient(circle at 50% 40%, ${tint(d.cor, .25)}, #141414 72%);
    display:flex;align-items:center;justify-content:center;box-shadow:0 0 80px ${tint(C.sangue, .35)}}
  </style></head><body><div class="grao"></div><div class="anel">${img}</div></body></html>`;
}

function storyHTML(d, s, i, n) {
  const cor = d.cor, slot = (ic, t) => `<div class="slot" style="width:${t}px;height:${t}px"><img class="pix" src="${IT(ic)}" style="width:${Math.round(t * .74)}px;height:${Math.round(t * .74)}px"></div>`;
  let bloco = '';
  if (s.lista) bloco = `<div class="card">${s.lista.map(([ic, tx, sub]) => `<div class="li">${slot(ic, 104)}<div><b>${tx}</b><i>${sub}</i></div></div>`).join('')}</div>`;
  if (s.canais) bloco = `<div class="card">${s.canais.map(([c, sub]) => `<div class="li"><span class="h">#</span><div><b>${c}</b><i>${sub}</i></div></div>`).join('')}</div>`;
  if (s.passos) bloco = `<div class="card">${s.passos.map((p, k) => `<div class="li"><span class="n">${k + 1}</span><b>${p}</b></div>`).join('')}</div>`;
  if (s.tiers) bloco = `<div class="tiers">${[['S+', '#FF3D55'], ['S', '#FF8A3D'], ['A', '#FFB020'], ['B', '#8FE04A'], ['C', '#4FC3F7'], ['D', '#7A86FF']]
    .map(([t, c]) => `<div class="tr"><div class="tl" style="background:${c}">${t}</div><div class="tb"></div></div>`).join('')}</div>`;
  if (s.capas) bloco = `<div class="capas">${s.capas.map((e) => `<img src="${CAPA(e)}">`).join('')}</div>`;
  const corpo = s.corpo ? `<div class="texto">${s.item ? slot(s.item, 128) : ''}<p>${s.corpo}</p></div>` : '';
  // print: recorte [corteY, altura] da tela 780x1688; o pé some em degradê para nada terminar cortado em linha reta
  const k = 800 / 780, fone = s.print ? `<div class="fone" style="height:${Math.round(s.print[2] * k)}px"><img src="${TELA(s.print[0])}" style="margin-top:${-Math.round(s.print[1] * k)}px"></div>` : '';
  const link = s.link ? `<div class="seta">TOQUE NO LINK ↓</div><div class="sticker"></div>` : '';
  const barras = n > 1 ? `<div class="barras">${Array.from({ length: n }, (_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>` : '';
  const [quadro, fx, fy, z] = s.fundo;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  .cena{position:absolute;width:${Math.round(1080 * z)}px;height:${Math.round(1920 * z)}px;filter:saturate(1.08) contrast(1.1) brightness(1.06)}
  .tom{position:absolute;inset:0;background:${tint(cor, .22)};mix-blend-mode:soft-light}
  .vin{position:absolute;inset:0;background:radial-gradient(ellipse 85% 62% at 50% 40%,transparent 55%,rgba(0,0,0,.6))}
  .topo-g{position:absolute;left:0;right:0;top:0;height:460px;background:linear-gradient(180deg,rgba(6,6,6,.85),rgba(6,6,6,0))}
  .base-g{position:absolute;left:0;right:0;bottom:0}
  .barras{position:absolute;left:60px;right:60px;top:150px;display:flex;gap:12px}.barras i{flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.28)}.barras i.on{background:${cor}}
  .topo{position:absolute;left:60px;top:196px;display:flex;align-items:center;gap:22px}
  .topo img{width:104px;height:104px;filter:drop-shadow(0 6px 14px #000)}
  .rot{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:30px;letter-spacing:5px;color:${C.preto};background:${cor};border-radius:10px;padding:12px 22px;box-shadow:0 8px 24px #0009}
  .pilha{position:absolute;left:60px;right:60px;bottom:${s.link ? 170 : 300}px;display:flex;flex-direction:column;gap:30px}
  .tit{font-weight:900;letter-spacing:-1px;word-spacing:6px;line-height:1;text-shadow:0 6px 24px rgba(0,0,0,.85)}
  .tit::before{content:'';display:block;width:120px;height:12px;border-radius:6px;background:${cor};margin-bottom:26px}
  .l1,.l2{white-space:nowrap;display:table}.l1{font-size:76px;color:${C.bege}}.l2{font-size:128px;color:${cor}}
  .texto{display:flex;align-items:center;gap:30px}
  .texto p{font-size:46px;font-weight:600;line-height:1.3;text-wrap:balance;text-shadow:0 3px 14px #000}
  .card{background:rgba(10,10,10,.74);backdrop-filter:blur(18px);border-radius:28px;border-left:10px solid ${cor};padding:30px 34px;display:flex;flex-direction:column;gap:24px;box-shadow:0 30px 60px rgba(0,0,0,.5)}
  .slot{flex:none;background:rgba(10,10,10,.7);border:2px solid ${tint(cor, .7)};border-radius:22px;display:flex;align-items:center;justify-content:center}
  .li{display:flex;align-items:center;gap:28px;min-width:0}.li>div{min-width:0}
  .li b{display:block;font-size:46px;font-weight:800;line-height:1.12}
  .li i{display:block;font-style:normal;font-size:33px;font-weight:500;line-height:1.3;color:${tint(C.bege, .75)};margin-top:4px}
  .h{flex:none;width:80px;text-align:center;color:${cor};font-weight:900;font-size:66px}
  .n{flex:none;width:80px;height:80px;border-radius:22px;background:${cor};color:${C.preto};display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:900}
  .tiers{display:flex;flex-direction:column;gap:8px}.tr{display:flex;gap:8px;height:54px}
  .tl{width:120px;border-radius:10px;color:${C.preto};font-weight:900;font-size:36px;display:flex;align-items:center;justify-content:center}
  .tb{flex:1;background:rgba(255,255,255,.12);border-radius:10px}
  .capas{display:flex;justify-content:space-between}.capas img{width:300px;height:533px;object-fit:cover;border-radius:22px;box-shadow:0 24px 50px #000c,0 0 0 3px ${tint(cor, .7)}}
  .fone{align-self:center;width:800px;overflow:hidden;border-radius:34px;border:8px solid #0c0c0c;outline:3px solid ${tint(cor, .7)};box-shadow:0 30px 70px #000d;background:#0c0c0c;position:relative}
  .fone img{display:block;width:800px}
  .fone::after{content:'';position:absolute;left:0;right:0;bottom:0;height:70px;background:linear-gradient(transparent,#0c0c0c)}
  .seta{align-self:center;font-family:'JetBrains Mono',monospace;font-weight:800;font-size:36px;letter-spacing:6px;color:${cor};text-shadow:0 2px 10px #000;margin-top:10px}
  .sticker{height:190px;margin-top:-30px}
  </style></head><body>
  <img class="cena" src="${FUNDO(quadro)}"><div class="tom"></div><div class="vin"></div><div class="topo-g"></div><div class="base-g"></div><div class="grao"></div>
  ${barras}<div class="topo"><img src="${LOGO}"><div class="rot">${d.rotulo || d.nome}</div></div>
  <div class="pilha"><div class="tit"><div class="l1">${s.t1}</div><div class="l2">${s.t2}</div></div>${fone}${bloco}${corpo}${link}</div>
  <script>window.pronto=document.fonts.ready.then(async()=>{
    for(const el of document.querySelectorAll('.l1,.l2')){let f=parseFloat(getComputedStyle(el).fontSize);while(el.scrollWidth>960&&f>16){f-=1;el.style.fontSize=f+'px'}}
    await Promise.all([...document.images].map(im=>im.decode()));
    const topo=document.querySelector('.pilha').offsetTop, img=document.querySelector('.cena'), w=img.width, h=img.height;
    // foco no meio do espaço livre entre o cabeçalho e o título
    const alvo=Math.max(520,Math.min(940,(300+topo)/2+40));
    const left=Math.min(0,Math.max(1080-w,540-${fx * z})), top=Math.min(300,Math.max(1920-h,alvo-${fy * z}));
    img.style.left=left+'px';img.style.top=top+'px';
    const fim=Math.min(1920,top+h), m=[];
    m.push(top>0?'transparent 0,#000 260px':'#000 0'); if(fim<1920)m.push('#000 '+(h-320)+'px,transparent 100%'); else m.push('#000 100%');
    img.style.webkitMaskImage='linear-gradient(180deg,'+m.join(',')+')';
    const g=document.querySelector('.base-g');g.style.height=(1920-topo+260)+'px';
    g.style.background='linear-gradient(0deg,rgba(6,6,6,.97) 0,rgba(6,6,6,.9) '+(1920-topo-200)+'px,rgba(6,6,6,.6) '+(1920-topo)+'px,rgba(6,6,6,0) 100%)';
    // aviso se algo sair da tela ou do próprio bloco
    return [...document.querySelectorAll('.pilha *')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth&&!e.matches('.fone,.fone *')).map(e=>e.className).concat(topo<560?['pilha alta '+topo]:[])
  })</script></body></html>`;
}

function folhaHTML(arqs) {
  const capas = DESTAQUES.map((d) => `<div class="d"><div class="c"><img src="file://${path.join(OUT, d.id, '0-capa.png')}"></div><span>${d.nome}</span></div>`).join('');
  const stories = arqs.map((a) => `<img class="s" src="file://${a}">`).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  body{margin:0;background:#000;color:#eee;font-family:Inter,sans-serif;padding:40px;width:1920px}
  h2{font-weight:800;margin:10px 0 24px}
  .perfil{display:flex;gap:34px;margin-bottom:50px}.d{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:22px}
  .c{width:150px;height:150px;border-radius:50%;overflow:hidden;border:3px solid #444;padding:4px;background:#000}
  .c img{width:100%;height:100%;object-fit:cover;border-radius:50%}
  .grade{display:flex;flex-wrap:wrap;gap:16px}.s{width:216px;height:384px;border-radius:10px}
  </style></head><body><h2>Perfil (como aparece)</h2><div class="perfil">${capas}</div><h2>Stories</h2><div class="grade">${stories}</div></body></html>`;
}

function pacote(v) {
  const dir = path.join(RAIZ, 'projeto', 'out', `Destaques-Instagram-v${v}`);
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const L = [`DESTAQUES INSTAGRAM — MANUAL ZOMBOID (v${v})`, '',
    'Como postar cada destaque:', '1. Poste os stories da pasta na ordem (01, 02, 03...).',
    '2. Nos stories marcados [LINK], adicione a figurinha de LINK no espaço abaixo de "TOQUE NO LINK".',
    '3. Crie o destaque com o nome da pasta e use 00-capa.jpg como capa.', '4. Ordem dos destaques no perfil = número da pasta.', '',
    'Links:', `  SITE    = https://${SITE}`, `  DISCORD = https://${DISCORD}`, ''];
  DESTAQUES.forEach((d, k) => {
    const nome = `${String(k + 1).padStart(2, '0')}-${d.nome}`; fs.mkdirSync(path.join(dir, nome));
    execFileSync('python3', ['-c', `from PIL import Image;Image.open(${JSON.stringify(path.join(OUT, d.id, '0-capa.png'))}).convert('RGB').save(${JSON.stringify(path.join(dir, nome, '00-capa.jpg'))},quality=95)`]);
    L.push(`${nome}  (fundo: ${d.lugar})`);
    d.stories.forEach((s, i) => {
      const n = String(i + 1).padStart(2, '0');
      execFileSync('python3', ['-c', `from PIL import Image;Image.open(${JSON.stringify(path.join(OUT, d.id, `${i + 1}.png`))}).convert('RGB').save(${JSON.stringify(path.join(dir, nome, `${n}.jpg`))},quality=95)`]);
      L.push(`  ${n}.jpg  ${s.t1} ${s.t2}` + (s.ligar ? `   [LINK] ${s.ligar}` : ''));
    });
    L.push('');
  });
  fs.writeFileSync(path.join(dir, 'LEIA-ME.txt'), L.join('\r\n'));
  execFileSync('python3', ['-c', `from PIL import Image;Image.open(${JSON.stringify(path.join(OUT, 'folha-revisao.png'))}).convert('RGB').save(${JSON.stringify(path.join(dir, 'folha-revisao.jpg'))},quality=90)`]);
  const zip = dir + '.zip'; fs.rmSync(zip, { force: true });
  execFileSync('zip', ['-qr', path.basename(zip), path.basename(dir)], { cwd: path.dirname(dir) });
  console.log('pacote:', zip);
}

(async () => {
  const args = process.argv.slice(2), pi = args.indexOf('--pacote'), versao = pi >= 0 ? args.splice(pi, 2)[1] : null, so = args[0];
  const lista = DESTAQUES.filter((d) => !so || d.id.includes(so));
  // fundos que faltam: captura dos episódios (fundos.mjs)
  const falta = [...new Set(lista.flatMap((d) => d.stories.map((s) => s.fundo[0])))].filter((k) => !fs.existsSync(FUNDO(k).slice(7)));
  if (falta.length) execFileSync('node', [path.join(__dirname, 'fundos.mjs'), ...falta], { stdio: 'inherit' });
  const telas = [...new Set(lista.flatMap((d) => d.stories.filter((s) => s.print).map((s) => s.print[0])))].filter((n) => !fs.existsSync(TELA(n).slice(7)));
  if (telas.length) execFileSync('node', [path.join(__dirname, 'site.mjs'), ...telas], { stdio: 'inherit' });
  // confere se as imagens são PNG/JPG de verdade (não ponteiro do LFS)
  const usados = new Set([LOGO, LOGO_H]);
  lista.forEach((d) => { if (!d.logo) usados.add(d.icone); d.stories.forEach((s) => {
    usados.add(FUNDO(s.fundo[0])); if (s.item) usados.add(IT(s.item));
    (s.lista || []).forEach(([ic]) => usados.add(IT(ic))); if (s.print) usados.add(TELA(s.print[0])); (s.capas || []).forEach((e) => usados.add(CAPA(e))); }); });
  const ruins = [...usados].filter((u) => { try { const b = fs.readFileSync(u.slice(7)).subarray(0, 4).toString('hex'); return b !== '89504e47' && !b.startsWith('ffd8'); } catch { return true; } });
  if (ruins.length) { console.error('Arquivo sem imagem (rode git lfs pull):\n' + ruins.join('\n')); process.exit(1); }

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const todos = [];
  for (const d of lista) {
    const pasta = path.join(OUT, d.id);
    fs.rmSync(pasta, { recursive: true, force: true }); fs.mkdirSync(pasta, { recursive: true });
    const jobs = [['0-capa.png', capaHTML(d)], ...d.stories.map((s, i) => [`${i + 1}.png`, storyHTML(d, s, i, d.stories.length)])];
    for (const [nome, html] of jobs) {
      const tmp = path.join(pasta, '_tmp.html');
      fs.writeFileSync(tmp, html);
      await page.goto('file://' + tmp);
      const avisos = await page.evaluate(() => window.pronto || document.fonts.ready.then(() => null));
      if (Array.isArray(avisos) && avisos.length) console.log('aviso', d.id, nome, avisos.join(', '));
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
  if (versao && !so) pacote(versao);
  console.log('ok:', OUT);
})();
