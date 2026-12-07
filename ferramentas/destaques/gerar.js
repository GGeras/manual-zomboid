// Destaques do Instagram: capas + stories (1080x1920).
// Uso (raiz do repo): node ferramentas/destaques/gerar.js [nome-do-destaque] [--pacote N]
//   sem nome = todos + folha-revisao.png; --pacote N = também monta projeto/out/Destaques-Instagram-vN/ (JPG + LEIA-ME) e o .zip
// Saída: projeto/out/destaques/ (fora do git). Estrutura e textos: canal/destaques-instagram.md
// v3 (07/12): cada destaque num lugar do jogo diferente (quadro 3D de episódio aprovado, ver fundos.mjs); painéis no estilo da interface.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const RAIZ = path.resolve(__dirname, '..', '..');
const OUT = path.join(RAIZ, 'projeto', 'out', 'destaques');
const FUNDOS = path.join(OUT, '_fundos');
const url = (p) => 'file://' + path.join(RAIZ, p);
const IT = (n) => url(`projeto/assets/items/Item_${n}.png`);
const LOGO = url('referencias/marca/logo-icone-1x1.png');
const LOGO_H = url('referencias/marca/logo-horizontal-3x1.png');
const CAPA = (n) => url(`referencias/capas/finais/ep${n}.jpg`);
const FUNDO = (k) => 'file://' + path.join(FUNDOS, `ep${k.split(':')[0]}_${k.split(':')[1].padStart(3, '0')}.png`);

const C = { preto: '#111111', vermelho: '#FF3D55', sangue: '#C8102E', bege: '#EFE5CF', verde: '#8FE04A', amarelo: '#FFB020', fogo: '#FF8A3D', anil: '#7A86FF', azul: '#4FC3F7', ciano: '#2FE3C4' };
const SITE = 'manual-zomboid-site.mundomix.workers.dev';
const DISCORD = 'discord.gg/gxsn9SYPFu';

// --- conteúdo (texto do canal; nenhum dado do jogo) ---
// fundo: [ep:segundo, foco x, foco y, zoom, alvo y (880)] — o foco (personagem) vai para o meio da tela, entre o título e o painel.
// Um lugar do jogo por destaque, nenhum quadro repetido.
const DESTAQUES = [
  { id: '1-central', nome: 'CENTRAL', lugar: 'bairro (EP31)', cor: C.vermelho, icone: LOGO, logo: true, stories: [
    { fundo: ['31:49', 500, 1140, 1.3], t1: 'NOVO NO', t2: 'MANUAL ZOMBOID?', corpo: 'Começa aqui: tudo o que o canal tem fora do Instagram, num lugar só.' },
    { fundo: ['31:53', 600, 1200, 1.15, 700], t1: 'O QUE TEM', t2: 'NO SITE', lista: [['Map', 'Guias', 'o vídeo explicado em texto'], ['Pencil', 'Tierlists', 'vote no melhor do jogo'], ['Clipboard', 'Comunidade', 'poste sua base, tire dúvida'], ['WalkieTalkieMilitary', 'Discord', 'ache gente para jogar']] },
    { fundo: ['31:3', 420, 1100, 1.3], t1: 'UM LINK,', t2: 'TUDO DENTRO', corpo: 'Toque e salve nos favoritos.', link: SITE, ligar: 'SITE' },
  ]},
  { id: '2-discord', nome: 'DISCORD', lugar: 'casa barricada (EP17)', cor: C.anil, icone: IT('WalkieTalkieMilitary'), stories: [
    { fundo: ['17:33', 620, 1000, 1.25], t1: 'O PONTO DE', t2: 'ENCONTRO', corpo: 'O servidor do Manual Zomboid: quem joga Project Zomboid em português.', item: 'WalkieTalkieMilitary' },
    { fundo: ['17:21', 560, 1100, 1.3], t1: 'O QUE TEM', t2: 'LÁ DENTRO', canais: [['Jogar junto', 'ache grupo'], ['Dicas e truques', 'pergunte e ensine'], ['Bases', 'mostre a sua'], ['Regras', 'leia antes de postar']] },
    { fundo: ['17:39', 420, 1500, 1.15], t1: 'ENTRA,', t2: 'É DE GRAÇA', corpo: 'Toque no link e entre no servidor.', link: DISCORD, ligar: 'DISCORD' },
  ]},
  { id: '3-jogar-junto', nome: 'JOGAR JUNTO', lugar: 'cozinha e fogueira (EP14)', cor: C.fogo, icone: IT('HamRadioMilitary'), stories: [
    { fundo: ['14:9', 520, 1380, 1.2], t1: 'CANSOU DE', t2: 'MORRER SOZINHO?' },
    { fundo: ['14:25', 560, 1560, 1.3], t1: 'ACHE SEU', t2: 'GRUPO', corpo: 'No canal Jogar junto do Discord você posta e acha parceiro para o próximo mundo.', item: 'HamRadioMilitary' },
    { fundo: ['14:3', 560, 1480, 1.2, 820], t1: 'COMO', t2: 'POSTAR', passos: ['Modo de jogo', 'Horário que você joga', 'Servidor e mods'] },
    { fundo: ['14:63', 450, 1350, 1.2], t1: 'BORA', t2: 'JOGAR JUNTO', corpo: 'Toque no link e se apresente no canal.', link: DISCORD, ligar: 'DISCORD' },
  ]},
  { id: '4-comunidade', nome: 'COMUNIDADE', lugar: 'horta (EP28)', cor: C.amarelo, icone: IT('Clipboard'), stories: [
    { fundo: ['28:21', 460, 860, 1.3], t1: 'MOSTRA SUA', t2: 'BASE', corpo: 'A Comunidade é o fórum do Manual Zomboid, no site.', item: 'Clipboard' },
    { fundo: ['28:49', 400, 960, 1.25], t1: 'O QUE DÁ', t2: 'PRA FAZER', lista: [['Book_Photography', 'Postar com print', 'sua base, sua morte, seu achado'], ['Hammer', 'Votar 👊 Brabo', 'o melhor post sobe'], ['Television', 'Discutir os vídeos', 'um tópico por episódio']] },
    { fundo: ['28:11', 440, 1000, 1.3], t1: 'ENTRA COM', t2: 'DISCORD', corpo: 'Ou com Google. Sem senha.', link: SITE + '/comunidade', ligar: 'SITE /comunidade' },
  ]},
  { id: '5-tierlists', nome: 'TIERLISTS', lugar: 'quintal dos cadáveres (EP33)', cor: C.ciano, icone: IT('Pencil'), stories: [
    { fundo: ['33:3', 420, 1150, 1.2, 800], t1: 'QUAL A MELHOR', t2: 'ARMA?', corpo: 'Quem decide é a comunidade.', tiers: true },
    { fundo: ['33:61', 405, 880, 1.0], t1: 'VOTE NAS', t2: 'TIERLISTS', passos: ['Melhor arma corpo a corpo', 'Melhor mochila', 'Sugira a sua'] },
    { fundo: ['33:47', 450, 1000, 1.1], t1: 'DÁ SEU', t2: 'VOTO', corpo: 'Toque no link e vote.', link: SITE + '/comunidade/tierlists', ligar: 'SITE /comunidade/tierlists' },
  ]},
  { id: '6-guias', nome: 'GUIAS', lugar: 'floresta (EP36)', cor: C.verde, icone: IT('Map'), stories: [
    { fundo: ['36:25', 600, 1100, 1.25], t1: 'TODOS OS VÍDEOS', t2: 'POR TEMA', corpo: 'Horta, animais, cozinha, medicina e muito mais.', item: 'Map' },
    { fundo: ['36:5', 540, 1150, 1.2], t1: 'ÚLTIMOS', t2: 'EPISÓDIOS', capas: ['38', '36', '34'] },
    { fundo: ['36:37', 500, 800, 1.25], t1: 'GUIAS', t2: 'NO SITE', corpo: 'O vídeo explicado em texto, para consultar quando precisar.', link: SITE + '/guias', ligar: 'SITE /guias' },
  ]},
  { id: '7-novidades', nome: 'NOVIDADES', lugar: 'fazenda (EP29)', cor: C.azul, icone: IT('Radio'), stories: [
    { fundo: ['29:49', 560, 1350, 1.2], t1: 'O JOGO', t2: 'MUDOU?', corpo: 'Aqui ficam as atualizações do Project Zomboid, sempre com o número da build.', item: 'Radio' },
  ]},
  { id: '8-sobre', nome: 'SOBRE', lugar: 'abertura (zumbi no vermelho), casa (EP26), lago (EP30)', cor: C.vermelho, icone: IT('Flier'), stories: [
    { fundo: ['30:1', 480, 1100, 1.15], t1: 'O QUE É O', t2: 'MANUAL ZOMBOID', corpo: 'Project Zomboid explicado em vídeos curtos, em português.' },
    { fundo: ['26:29', 440, 1100, 1.3], t1: 'VÍDEO NOVO', t2: '12H E 18H30', corpo: 'Horário de Brasília.', item: 'Television' },
    { fundo: ['30:57', 520, 1150, 1.1, 910], t1: 'CANAL', t2: 'DE FÃ', corpo: 'Sem ligação oficial com a The Indie Stone. Jogue o original:', link: 'projectzomboid.com', ligar: 'https://projectzomboid.com' },
  ]},
];

// --- estilo ---
const tint = (cor, a) => cor + Math.round(a * 255).toString(16).padStart(2, '0');
const GRAO = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;
const BASE_CSS = `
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

// posiciona o quadro do episódio: foco (personagem) em (540, alvo), zoom; nunca deixa borda lateral aparecer.
// Personagem baixo no quadro: o quadro sobe (base até 1300 px) e some num degradê; abaixo disso é painel e fundo escuro.
function fundoCSS([k, fx, fy, z, alvo = 880]) {
  const w = 1080 * z, h = 1920 * z;
  let left = 540 - fx * z, top = alvo - fy * z;
  left = Math.min(0, Math.max(1080 - w, left));
  top = Math.min(0, Math.max(1300 - h, top));
  const mask = top + h < 1920 ? ';-webkit-mask-image:linear-gradient(180deg,#000 calc(100% - 340px),transparent);mask-image:linear-gradient(180deg,#000 calc(100% - 340px),transparent)' : '';
  return `left:${left.toFixed(0)}px;top:${top.toFixed(0)}px;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px${mask}`;
}

function storyHTML(d, s, i, n) {
  const cor = d.cor, slot = (ic, t) => `<div class="slot" style="width:${t}px;height:${t}px"><img class="pix" src="${IT(ic)}" style="width:${Math.round(t * .72)}px;height:${Math.round(t * .72)}px"></div>`;
  let bloco = '';
  if (s.lista) bloco = `<div class="painel">${s.lista.map(([ic, tx, sub]) => `<div class="li">${slot(ic, 112)}<div><b>${tx}</b><i>${sub}</i></div></div>`).join('')}</div>`;
  if (s.canais) bloco = `<div class="painel">${s.canais.map(([c, sub]) => `<div class="canal"><span class="h">#</span><div><b>${c}</b><i>${sub}</i></div></div>`).join('')}</div>`;
  if (s.passos) bloco = `<div class="painel">${s.passos.map((p, k) => `<div class="passo"><span class="n">${k + 1}</span><b>${p}</b></div>`).join('')}</div>`;
  if (s.tiers) bloco = `<div class="painel tiers">${[['S+', '#FF3D55'], ['S', '#FF8A3D'], ['A', '#FFB020'], ['B', '#8FE04A'], ['C', '#4FC3F7'], ['D', '#7A86FF']]
    .map(([t, c]) => `<div class="tr"><div class="tl" style="background:${c}">${t}</div><div class="tb"></div></div>`).join('')}</div>`;
  if (s.capas) bloco = `<div class="capas">${s.capas.map((e) => `<img src="${CAPA(e)}">`).join('')}</div>`;
  if (s.canais && s.corpo) bloco = '';
  const canalUnico = s.item === 'HamRadioMilitary' ? `<div class="chip"><span class="h">#</span> Jogar junto</div>` : '';
  const corpo = s.corpo ? `<div class="painel corpo">${s.item ? slot(s.item, 132) : ''}<p>${s.corpo}</p></div>` : '';
  const link = s.link ? `<div class="seta">↓ TOQUE NO LINK</div><div class="sticker"></div><div class="url">${s.link}</div>` : '';
  const dots = Array.from({ length: n }, (_, k) => (k === i ? '■' : '□')).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
  .cena{position:absolute;${fundoCSS(s.fundo)};filter:saturate(.92) contrast(1.04)}
  .tom{position:absolute;inset:0;background:${tint(cor, .16)};mix-blend-mode:soft-light}
  .topo-g{position:absolute;left:0;right:0;top:0;height:820px;background:linear-gradient(180deg,rgba(8,8,8,.96) 0%,rgba(8,8,8,.86) 30%,rgba(8,8,8,.45) 62%,rgba(8,8,8,0) 100%)}
  .base-g{position:absolute;left:0;right:0;bottom:0;height:${s.link || bloco ? 1000 : 860}px;background:linear-gradient(0deg,rgba(8,8,8,.98) 0%,rgba(8,8,8,.9) 34%,rgba(8,8,8,.55) 66%,rgba(8,8,8,0) 100%)}
  .vin{position:absolute;inset:0;background:radial-gradient(ellipse 75% 60% at 50% 46%,transparent 55%,rgba(0,0,0,.55))}
  .topo{position:absolute;left:70px;top:210px;display:flex;align-items:center;gap:24px}
  .topo img{width:110px;height:110px}
  .rot{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:30px;letter-spacing:4px;color:${cor};border:3px solid ${cor};padding:8px 18px;background:rgba(8,8,8,.6)}
  .pos{position:absolute;right:70px;top:238px;font-family:'JetBrains Mono',monospace;font-size:34px;color:${cor};letter-spacing:6px}
  .tit{position:absolute;left:60px;right:60px;top:380px;text-align:center;font-weight:900;letter-spacing:-3px;line-height:.98;text-shadow:0 8px 0 rgba(0,0,0,.6),0 0 40px rgba(0,0,0,.6)}
  .l1{font-size:96px;color:${C.bege};white-space:nowrap;display:table;margin:0 auto}
  .l2{font-size:132px;color:${cor};white-space:nowrap;display:table;margin:0 auto}
  .baixo{position:absolute;left:70px;right:70px;bottom:340px;display:flex;flex-direction:column;align-items:center;gap:22px}
  .painel{width:100%;background:rgba(12,12,12,.78);border:2px solid ${tint(cor, .6)};border-radius:22px;padding:26px 34px;
    display:flex;flex-direction:column;gap:18px;backdrop-filter:blur(6px);box-shadow:0 24px 60px rgba(0,0,0,.55)}
  .slot{flex:none;background:linear-gradient(160deg,#2c2c2c,#161616);border:3px solid ${tint(cor, .55)};border-radius:18px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 3px #0008}
  .corpo{flex-direction:row;align-items:center;gap:30px}
  .corpo p{font-size:48px;font-weight:600;line-height:1.24;text-wrap:balance;${s.item ? '' : 'text-align:center;width:100%'}}
  .li{display:flex;align-items:center;gap:30px}
  .li b,.canal b{display:block;font-size:50px;font-weight:800;line-height:1.05}
  .li i,.canal i{display:block;font-style:normal;font-size:34px;font-weight:500;color:${tint(C.bege, .72)};margin-top:6px}
  .canal{display:flex;align-items:center;gap:26px;border-left:8px solid ${cor};padding-left:24px}
  .h{color:${cor};font-weight:900;font-size:62px}
  .chip{align-self:flex-start;background:rgba(12,12,12,.85);border-left:10px solid ${cor};border-radius:14px;padding:18px 32px;font-size:50px;font-weight:800}
  .chip .h{font-size:50px}
  .passo{display:flex;align-items:center;gap:30px}
  .passo .n{flex:none;width:96px;height:96px;border-radius:18px;background:${cor};color:${C.preto};display:flex;align-items:center;justify-content:center;font-size:58px;font-weight:900}
  .passo b{font-size:50px;font-weight:800;line-height:1.1;text-wrap:balance}
  .tiers{gap:10px;padding:22px}.tr{display:flex;gap:10px;height:62px}
  .tl{width:130px;border-radius:10px;color:${C.preto};font-weight:900;font-size:44px;display:flex;align-items:center;justify-content:center}
  .tb{flex:1;background:rgba(255,255,255,.06);border-radius:10px}
  .capas{display:flex;gap:22px}.capas img{width:262px;height:466px;border-radius:16px;border:3px solid ${tint(cor, .7)};box-shadow:0 20px 50px #000c}
  .seta{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:40px;letter-spacing:6px;color:${cor};text-shadow:0 2px 10px #000}
  .sticker{height:200px}
  .url{font-family:'JetBrains Mono',monospace;font-size:30px;color:#a89f90;white-space:nowrap;display:inline-block}
  .base{position:absolute;left:0;right:0;top:1610px;display:flex;justify-content:center}.base img{width:300px}
  </style></head><body>
  <img class="cena" src="${FUNDO(s.fundo[0])}"><div class="tom"></div><div class="vin"></div><div class="topo-g"></div><div class="base-g"></div><div class="grao"></div>
  <div class="topo"><img src="${LOGO}"><div class="rot">${d.nome}</div></div>
  ${n > 1 ? `<div class="pos">${dots}</div>` : ''}
  <div class="tit"><div class="l1">${s.t1}</div><div class="l2">${s.t2}</div></div>
  <div class="baixo">${canalUnico}${bloco}${corpo}${link}</div>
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
  L.push('Antes de postar: COMUNIDADE e TIERLISTS só quando o site sair do modo prévia.');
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
  // confere se as imagens são PNG/JPG de verdade (não ponteiro do LFS)
  const usados = new Set([LOGO, LOGO_H]);
  lista.forEach((d) => { if (!d.logo) usados.add(d.icone); d.stories.forEach((s) => {
    usados.add(FUNDO(s.fundo[0])); if (s.item) usados.add(IT(s.item));
    (s.lista || []).forEach(([ic]) => usados.add(IT(ic))); (s.capas || []).forEach((e) => usados.add(CAPA(e))); }); });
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
  if (versao && !so) pacote(versao);
  console.log('ok:', OUT);
})();
