// Destaques do Instagram: capas + stories (1080x1920).
// Uso (raiz do repo): node ferramentas/destaques/gerar.js [nome-do-destaque] [--pacote N]
//   sem nome = todos + folha-revisao.png; --pacote N = também monta projeto/out/Destaques-Instagram-vN/ (JPG + LEIA-ME) e o .zip
// Saída: projeto/out/destaques/ (fora do git). Estrutura e textos: canal/destaques-instagram.md
// v6 (17/12): topo só com o título do destaque (o Instagram já mostra a barra de progresso); escala de texto fixa; um estilo de painel;
//   o fundo se enquadra sozinho pela caixa do assunto de cada quadro.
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
// fundo: [ep:segundo, [x0, y0, x1, y1] do assunto no quadro 1080x1920, luz] — o gerador aproxima e posiciona a caixa no espaço
// livre entre o título do topo e o texto. Nenhum quadro repetido.
const DESTAQUES = [
  { id: '1-central', nome: 'CENTRAL', lugar: 'curtas em 3D', cor: C.vermelho, icone: LOGO, logo: true, stories: [
    { fundo: ['perdido:18', [90, 630, 740, 1500], 1.2], t1: 'NOVO NO', t2: 'MANUAL ZOMBOID?', corpo: 'Tem um site inteiro para quem joga Project Zomboid. De graça.' },
    { fundo: ['ferro:23', [300, 150, 960, 1400]], t1: 'O QUE TEM', t2: 'NO SITE', lista: [['HamRadioMilitary', 'Chat ao vivo', 'ache gente para jogar agora'], ['Clipboard', 'Comunidade', 'poste sua base, tire dúvida'], ['Pencil', 'Tierlists', 'vote do S+ ao D'], ['Map', 'Guias', 'o vídeo explicado em texto']] },
    { fundo: ['ferro:50', [390, 320, 900, 1300], 1.1], t1: 'UM LINK,', t2: 'TUDO DENTRO', corpo: 'Toque e salve nos favoritos.', ligar: 'SITE', link: true },
  ]},
  { id: '2-chat', nome: 'CHAT', rotulo: 'CHAT AO VIVO', lugar: 'diário, ferro-velho, sala (EP43), curta na mata', cor: C.fogo, icone: IT('HamRadioMilitary'), stories: [
    { fundo: ['diario:6', [300, 300, 1000, 1150], 1.1], t1: 'CANSOU DE', t2: 'JOGAR SOZINHO?', corpo: 'Entre e ache parceiro para a sua próxima partida.' },
    { fundo: ['ferro:43', [280, 420, 820, 1280], 1.1], t1: 'TRÊS SALAS,', t2: 'GENTE DE VERDADE', canais: [['Geral', 'papo livre sobre Zomboid'], ['Ajuda', 'travou? alguém responde'], ['Jogar junto', 'procure grupo e servidor']] },
    { fundo: ['43:49', [330, 750, 900, 1330], 1.1], t1: 'COMO', t2: 'MARCAR A RUN', passos: ['Entre na sala certa', 'Diga modo, horário e servidor', 'Combine e comece a jogar'] },
    { fundo: ['ferro:16', [230, 410, 850, 1300], 1.1], t1: 'CHAME', t2: 'A GALERA', corpo: 'Ler é livre. Para falar, crie sua conta.', ligar: 'SITE /comunidade/chat', link: true },
  ]},
  { id: '3-comunidade', nome: 'COMUNIDADE', lugar: 'horta (EP48), armadilha (EP52), couro (EP50)', cor: C.amarelo, icone: IT('Clipboard'), stories: [
    { fundo: ['48:34', [210, 700, 560, 1080], 1.15], t1: 'MOSTRE SUA', t2: 'BASE', corpo: 'Pergunte, mostre, conte como morreu.', print: ['comunidade', 842, 422, 38, 706] },
    { fundo: ['52:45', [340, 720, 740, 1320], 1.1], t1: 'O QUE DÁ', t2: 'PRA FAZER', lista: [['Book_Photography', 'Postar com print', 'cola o print e pronto'], ['Hammer', 'Dar 👊 Brabo', 'o melhor post sobe'], ['profession_parkranger2', 'Perfil com foto', 'avatar de profissão do jogo'], ['Radio', 'Sino de aviso', 'avisa quando te respondem']] },
    { fundo: ['50:21', [80, 660, 820, 1290], 1.1], t1: 'FAÇA', t2: 'AMIGOS', corpo: 'Avalie outros sobreviventes: respeitoso, inteligente, prestativo.' },
    { fundo: ['48:40', [520, 760, 940, 1200], 1.15], t1: 'CRIE SUA', t2: 'CONTA', corpo: 'Só um @ e uma senha.', ligar: 'SITE /comunidade', link: true },
  ]},
  { id: '4-tierlists', nome: 'TIERLISTS', lugar: 'oficina (EP45), ferro-velho', cor: C.ciano, icone: IT('Pencil'), stories: [
    { fundo: ['45:64', [260, 1030, 1060, 1790]], t1: 'QUAL A MELHOR', t2: 'ARMA?', corpo: 'Quem decide é a comunidade.', tiers: true },
    { fundo: ['45:33', [320, 1150, 740, 1700]], t1: 'TIERLISTS', t2: 'DO CANAL', lista: [['Axe', 'Arma corpo a corpo', 'todas as do jogo'], ['HuntingRifle', 'Arma de fogo', 'com munição e pente'], ['Backpack', 'Mochila ou bolsa', 'capacidade e peso'], ['profession_securityguard2', 'Profissões e traços', 'a build que vale']] },
    { fundo: ['45:11', [250, 780, 960, 1590]], t1: 'VOTE DO', t2: 'S+ AO D', corpo: 'Com nome ou anônimo. A média decide a linha.', print: ['tierlist-armas', 228, 412] },
    { fundo: ['ferro:37', [360, 380, 700, 1040], 1.1], t1: 'SUGIRA', t2: 'A SUA', corpo: 'Crie uma tierlist. As mais apoiadas viram oficiais.', ligar: 'SITE /comunidade/tierlists', link: true },
  ]},
  { id: '5-discord', nome: 'DISCORD', lugar: 'curta do diário (zumbis)', cor: C.anil, icone: IT('WalkieTalkieMilitary'), stories: [
    { fundo: ['diario:11', [120, 380, 980, 1300], 1.6], t1: 'TAMBÉM NO', t2: 'DISCORD', corpo: 'Toque no link e entre no servidor.', ligar: 'DISCORD', link: true },
  ]},
  { id: '6-guias', nome: 'GUIAS', lugar: 'caça (EP55), ferimento (EP51), abate (EP47)', cor: C.verde, icone: IT('Map'), stories: [
    { fundo: ['55:13', [620, 600, 1060, 990]], t1: 'CADA DICA,', t2: 'EM TEXTO', corpo: 'O que o canal conferiu sobre cada tema, com a fonte.', print: ['guias', 832, 526, 36, 708] },
    { fundo: ['51:36', [250, 390, 680, 1290], 1.1], t1: 'ÚLTIMOS', t2: 'EPISÓDIOS', capas: ['55', '52', '51'] },
    { fundo: ['47:3', [330, 540, 890, 1200]], t1: 'GUIAS', t2: 'NO SITE', corpo: 'Para consultar quando precisar.', ligar: 'SITE /guias', link: true },
  ]},
  { id: '7-novidades', nome: 'NOVIDADES', lugar: 'estrada (EP55)', cor: C.azul, icone: IT('Radio'), stories: [
    { fundo: ['55:33', [120, 620, 880, 1270]], t1: 'O JOGO', t2: 'MUDOU?', corpo: 'Aqui ficam as atualizações do Project Zomboid, sempre com o número da build.' },
  ]},
  { id: '8-sobre', nome: 'SOBRE', lugar: 'curta na mata, abate à noite (EP55), pesca (EP49)', cor: C.vermelho, icone: IT('Flier'), stories: [
    { fundo: ['perdido:7', [280, 340, 720, 1000], 1.2], t1: 'O QUE É O', t2: 'MANUAL ZOMBOID', corpo: 'Project Zomboid explicado em vídeos curtos, em português. Da comunidade, para a comunidade.' },
    { fundo: ['55:18', [190, 440, 620, 960], 1.3], t1: 'VÍDEO NOVO', t2: '12H E 18H30', corpo: 'Horário de Brasília.' },
    { fundo: ['49:20', [120, 420, 660, 1100], 1.1], t1: 'CANAL', t2: 'DE FÃ', corpo: 'Sem ligação oficial com a The Indie Stone. Jogue o original: projectzomboid.com', ligar: 'https://projectzomboid.com', link: true },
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
    ? `<img src="${d.icone}" style="width:900px;height:900px">`
    : `<img class="pix" src="${d.icone}" style="width:608px;height:608px">`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  body{background:radial-gradient(ellipse 90% 55% at 50% 48%, ${tint(C.sangue, .18)} 0%, transparent 70%),linear-gradient(180deg,#0b0b0b,#151515 50%,#0b0b0b)}
  .anel{position:absolute;left:40px;top:460px;width:1000px;height:1000px;border-radius:50%;
    border:16px solid ${C.sangue};background:radial-gradient(circle at 50% 40%, ${tint(d.cor, .25)}, #141414 72%);
    display:flex;align-items:center;justify-content:center;box-shadow:0 0 80px ${tint(C.sangue, .35)}}
  </style></head><body><div class="grao"></div><div class="anel">${img}</div></body></html>`;
}

function storyHTML(d, s) {
  const cor = d.cor, slot = (ic) => `<div class="slot"><img class="pix" src="${IT(ic)}"></div>`;
  const linha = (a, tx, sub) => `<div class="li">${a}<div><b>${tx}</b>${sub ? `<i>${sub}</i>` : ''}</div></div>`;
  let bloco = '';
  if (s.lista) bloco = `<div class="card">${s.lista.map(([ic, tx, sub]) => linha(slot(ic), tx, sub)).join('')}</div>`;
  if (s.canais) bloco = `<div class="card">${s.canais.map(([c, sub]) => linha('<span class="n">#</span>', c, sub)).join('')}</div>`;
  if (s.passos) bloco = `<div class="card">${s.passos.map((p, k) => linha(`<span class="n">${k + 1}</span>`, p)).join('')}</div>`;
  if (s.tiers) bloco = `<div class="card tiers">${[['S+', '#FF3D55'], ['S', '#FF8A3D'], ['A', '#FFB020'], ['B', '#8FE04A'], ['C', '#4FC3F7'], ['D', '#7A86FF']]
    .map(([t, c]) => `<div class="tr"><div class="tl" style="background:${c}">${t}</div><div class="tb"></div></div>`).join('')}</div>`;
  if (s.capas) bloco = `<div class="capas">${s.capas.map((e) => `<img src="${CAPA(e)}">`).join('')}</div>`;
  const corpo = s.corpo ? `<p class="texto">${s.corpo}</p>` : '';
  // print: recorte [corteY, altura, corteX, largura] da tela 780x1688, escolhido para começar e terminar entre blocos
  const [tela, py, ph, px = 0, pw = 780] = s.print || [], k = 800 / pw;
  const fone = tela ? `<div class="fone" style="height:${Math.round(ph * k)}px"><img src="${TELA(tela)}" style="width:${Math.round(780 * k)}px;margin:${-Math.round(py * k)}px 0 0 ${-Math.round(px * k)}px"></div>` : '';
  const link = s.link ? `<div class="cta">TOQUE NO LINK <em>↓</em></div><div class="sticker"></div>` : '';
  const [quadro, caixa, luz = 1] = s.fundo;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  .cena{position:absolute;filter:saturate(1.08) contrast(1.1) brightness(${(1.06 * luz).toFixed(2)})}
  .tom{position:absolute;inset:0;background:${tint(cor, .18)};mix-blend-mode:soft-light}
  .vin{position:absolute;inset:0;background:radial-gradient(ellipse 90% 66% at 50% 40%,transparent 58%,rgba(0,0,0,.55))}
  .topo-g{position:absolute;left:0;right:0;top:0;height:520px;background:linear-gradient(180deg,rgba(6,6,6,.8),rgba(6,6,6,.45) 55%,rgba(6,6,6,0))}
  .base-g{position:absolute;left:0;right:0;bottom:0}
  .grao{opacity:.06}
  .topo{position:absolute;left:72px;top:236px;font-size:40px;font-weight:800;letter-spacing:11px;line-height:1;color:#fff;text-shadow:0 3px 16px #000}
  .topo::after{content:'';display:block;width:72px;height:8px;border-radius:4px;background:${cor};margin-top:22px}
  .pilha{position:absolute;left:72px;right:72px;bottom:${s.link ? 160 : 230}px;display:flex;flex-direction:column;gap:34px}
  .tit{font-weight:900;line-height:1.02;text-shadow:0 6px 24px rgba(0,0,0,.8)}
  .l1,.l2{white-space:nowrap;display:table}
  .l1{font-size:60px;font-weight:700;letter-spacing:-.5px;word-spacing:4px;color:#fff;margin-bottom:6px}
  .l2{font-size:94px;letter-spacing:-2px;word-spacing:8px;color:${cor}}
  .texto{max-width:900px;font-size:44px;font-weight:500;line-height:1.36;color:${C.bege};text-wrap:balance;text-shadow:0 3px 14px #000}
  .card,.fone{background:rgba(13,13,13,.84);border:2px solid rgba(255,255,255,.12);border-radius:30px;box-shadow:0 30px 60px rgba(0,0,0,.45)}
  .card{backdrop-filter:blur(20px);padding:8px 34px}
  .li{display:flex;align-items:center;gap:30px;padding:24px 0;min-width:0}.li+.li{border-top:2px solid rgba(255,255,255,.08)}.li>div{min-width:0}
  .li b{display:block;font-size:42px;font-weight:700;line-height:1.16;color:#fff}
  .li i{display:block;font-style:normal;font-size:32px;font-weight:500;line-height:1.3;color:${tint(C.bege, .7)};margin-top:6px}
  .slot,.n{flex:none;width:92px;height:92px;border-radius:22px;display:flex;align-items:center;justify-content:center}
  .slot{background:rgba(255,255,255,.07)}.slot img{width:68px;height:68px}
  .n{background:${tint(cor, .16)};color:${cor};font-size:44px;font-weight:900}
  .tiers{display:flex;flex-direction:column;gap:10px;padding:30px}.tr{display:flex;gap:10px;height:56px}
  .tl{width:120px;border-radius:12px;color:${C.preto};font-weight:900;font-size:34px;display:flex;align-items:center;justify-content:center}
  .tb{flex:1;background:rgba(255,255,255,.08);border-radius:12px}
  .capas{display:flex;justify-content:space-between}.capas img{width:296px;height:526px;object-fit:cover;border-radius:24px;border:2px solid rgba(255,255,255,.18);box-shadow:0 24px 50px #000c}
  .fone{align-self:center;width:804px;overflow:hidden;background:#0f0f10}
  .fone img{display:block;max-width:none}
  .cta{align-self:center;display:flex;align-items:center;gap:16px;font-size:30px;font-weight:800;letter-spacing:7px;color:#fff;text-shadow:0 2px 10px #000;margin-top:14px}
  .cta em{font-style:normal;color:${cor};font-size:40px}
  .sticker{height:180px;margin-top:-34px}
  </style></head><body>
  <img class="cena" src="${FUNDO(quadro)}"><div class="tom"></div><div class="vin"></div><div class="topo-g"></div><div class="base-g"></div><div class="grao"></div>
  <div class="topo">${d.rotulo || d.nome}</div>
  <div class="pilha"><div class="tit"><div class="l1">${s.t1}</div><div class="l2">${s.t2}</div></div>${fone}${bloco}${corpo}${link}</div>
  <script>window.pronto=document.fonts.ready.then(async()=>{
    await Promise.all([...document.images].map(im=>im.decode()));
    const topo=document.querySelector('.pilha').offsetTop, img=document.querySelector('.cena');
    // caixa do assunto no espaço livre entre o título do topo e o texto
    const [x0,y0,x1,y1]=${JSON.stringify(caixa)}, a=380, b=Math.max(a+320,topo-30);
    const z=Math.max(1,Math.min(1.5,(b-a)/(y1-y0),960/(x1-x0))), w=1080*z, h=1920*z;
    const left=Math.min(0,Math.max(1080-w,540-(x0+x1)/2*z));
    let top=(y1-y0)*z<=b-a ? (a+b)/2-(y0+y1)/2*z : a-y0*z;
    top=Math.max(topo+220-h,Math.min(300,top));
    Object.assign(img.style,{width:w+'px',height:h+'px',left:left+'px',top:top+'px'});
    const fim=top+h, m=[top>0?'transparent 0,#000 200px':'#000 0'];
    if(fim<1920)m.push('#000 '+(h-300)+'px,transparent 100%'); else m.push('#000 100%');
    img.style.webkitMaskImage='linear-gradient(180deg,'+m.join(',')+')';
    const g=document.querySelector('.base-g'), alt=1920-topo;g.style.height=(alt+320)+'px';
    g.style.background='linear-gradient(0deg,rgba(7,7,7,.96) 0,rgba(7,7,7,.88) '+(alt-220)+'px,rgba(7,7,7,.58) '+alt+'px,rgba(7,7,7,0) 100%)';
    // aviso se algo sair da tela ou do próprio bloco
    return [...document.querySelectorAll('.pilha *')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2&&!e.matches('.fone,.fone *')).map(e=>e.className)
      .concat([...document.querySelectorAll('.l1,.l2')].filter(e=>e.offsetWidth>936).map(e=>'título largo '+e.offsetWidth)).concat(topo<620?['pilha alta '+topo]:[])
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
    usados.add(FUNDO(s.fundo[0]));
    (s.lista || []).forEach(([ic]) => usados.add(IT(ic))); if (s.print) usados.add(TELA(s.print[0])); (s.capas || []).forEach((e) => usados.add(CAPA(e))); }); });
  const ruins = [...usados].filter((u) => { try { const b = fs.readFileSync(u.slice(7)).subarray(0, 4).toString('hex'); return b !== '89504e47' && !b.startsWith('ffd8'); } catch { return true; } });
  if (ruins.length) { console.error('Arquivo sem imagem (rode git lfs pull):\n' + ruins.join('\n')); process.exit(1); }

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const todos = [];
  for (const d of lista) {
    const pasta = path.join(OUT, d.id);
    fs.rmSync(pasta, { recursive: true, force: true }); fs.mkdirSync(pasta, { recursive: true });
    const jobs = [['0-capa.png', capaHTML(d)], ...d.stories.map((s, i) => [`${i + 1}.png`, storyHTML(d, s)])];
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
