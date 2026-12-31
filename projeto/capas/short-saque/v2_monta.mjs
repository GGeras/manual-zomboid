// composição: quadro 3D (zoom, tranco, clarão) + gancho, cartões, gráficos e transições. node v2_monta.mjs [quadros soltos]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import url from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../..');
const P = JSON.parse(fs.readFileSync('/tmp/short2/plan.json'));
const data = u => 'data:image/png;base64,' + fs.readFileSync(`${R}/${u}`).toString('base64');
const I = { bag: data('assets/items/Item_AliceBag.png'), crow: data('assets/items/Item_Crowbar.png'), axe: data('assets/items/Item_Axe.png'), kat: data('assets/items/Item_Katana.png'), peso: data('assets/moodles/Status_HeavyLoad.png') };
const css = `html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000;font-family:Inter,sans-serif;color:#fff}
*{box-sizing:border-box}
#bg{position:absolute;inset:0;width:1080px;height:1920px}
.a{position:absolute}
.t{left:0;right:0;text-align:center;font-weight:900;letter-spacing:-.025em;line-height:.98;white-space:nowrap;text-shadow:0 8px 0 rgba(0,0,0,.55),0 0 34px #000,0 0 8px #000}
.faixa{display:inline-block;padding:14px 34px 20px;border-radius:22px;box-shadow:0 14px 0 rgba(0,0,0,.45);text-shadow:none}
.card{left:44px;right:44px;background:#f4ead2;color:#17120e;border-radius:40px;text-align:center;box-shadow:0 18px 0 rgba(0,0,0,.45),0 30px 60px rgba(0,0,0,.5);border:6px solid #17120e;padding:64px 20px 34px;font-weight:900;line-height:1.02;white-space:nowrap}
.tab{position:absolute;top:-38px;left:50%;transform:translateX(-50%);background:#d92d20;color:#fff;border:6px solid #17120e;border-radius:50px;padding:10px 36px;font-size:38px;letter-spacing:4px}
.tile{position:absolute;border-radius:34px;background:#17120ef2;border:7px solid #f4ead2;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;text-align:center;line-height:1;box-shadow:0 14px 0 rgba(0,0,0,.45)}
.tile.ok{background:#16a34a;border-color:#eaffef;box-shadow:0 0 70px #22c55e,0 14px 0 rgba(0,0,0,.45)}
.letra{position:absolute;top:-30px;left:50%;margin-left:-34px;width:68px;height:68px;border-radius:50%;background:#ffd23f;color:#17120e;font-size:42px;display:flex;align-items:center;justify-content:center;border:5px solid #17120e}
img.px{image-rendering:pixelated}`;
const cl = x => Math.max(0, Math.min(1, x));
const back = x => { x = cl(x); return 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; };   // entra passando um pouco do ponto
const out = x => 1 - (1 - cl(x)) ** 3;
const box = (s, html, cls = 'a', k = 1, extra = '') => `<div class="${cls}" style="${s};opacity:${cl(k * 3)};transform:scale(${.6 + .4 * back(k)}) ${extra}">${html}</div>`;
const linha = (top, size, txt, k, cor = '#fff', ex = '') => box(`top:${top}px;font-size:${size}px;color:${cor}`, txt, 'a t', k, ex);
const faixa = (top, size, txt, k, bg, cor = '#fff', rot = 0) => box(`top:${top}px;font-size:${size}px`, `<span class="faixa" style="background:${bg};color:${cor}">${txt}</span>`, 'a t', k, `rotate(${rot}deg)`);
const br = v => v.toFixed(1).replace('.', ',').replace(',0', '');
function quadro(i) {
  const f = i / P.fps, ns = P.seg.findIndex(s => f >= s.t0 - 1e-6 && f < s.t0 + s.dur - 1e-6), S = P.seg[ns], s = f - S.t0, T = P.tempo;
  const k = (d = 0, l = .22) => (s - d) / l;
  // câmera: empurrão lento + soco a cada corte; tranco no gancho
  const ic = [...S.cuts].reverse().find(c => c <= i), sc = (i - ic) / P.fps;
  let zoom = 1.02 + .06 * (s / S.dur) + .16 * (1 - out(sc / .22)), dx = 0, dy = 0;
  if (S.n === 'hook') { const h = 1 - cl((s - 1.23) / .35); if (s > 1.23) { dx = Math.sin(s * 90) * 26 * h; dy = Math.cos(s * 77) * 20 * h; zoom += .12 * h; } }
  const blur = sc < .1 && i > 0 ? 14 * (1 - sc / .1) : 0, flash = sc < .09 && i > 0 && ic === S.cuts[0] ? .75 * (1 - sc / .09) : 0;
  let h = '';
  // ---------- cartão de pergunta ----------
  const cab = (n, linhas, ent) => box('top:150px', `<div class="tab">PERGUNTA ${n}/3</div>${linhas}`, 'a card', ent);
  const conta = (ini, fimS) => { if (s < ini || s > fimS) return ''; const r = 1 - (s - ini) / (fimS - ini);
    return `<div class="a" style="left:60px;right:60px;top:1575px;height:30px;border-radius:20px;background:#000a;border:4px solid #f4ead2"><div style="height:100%;border-radius:20px;width:${r * 100}%;background:${r > .35 ? '#ffd23f' : '#ff4b3e'}"></div></div>`; };
  const Q1 = '<div style="font-size:150px;letter-spacing:-.03em">20 DE PESO</div><div style="font-size:66px;margin-top:8px">NA MOCHILA MILITAR</div><div style="font-size:66px;color:#d92d20">PESA QUANTO?</div>';
  const Q2 = '<div style="font-size:100px">QUAL AGUENTA</div><div style="font-size:100px;color:#d92d20">MAIS GOLPES?</div><div style="font-size:44px;margin-top:10px;color:#6b5d44">SEM TREINO NENHUM</div>';
  const tile = (x, y, w, hh, letra, miolo, ok, apaga, ent, zoomOk = 0) => `<div class="tile ${ok ? 'ok' : ''}" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;opacity:${apaga ? .42 : cl(ent * 3)};transform:translateY(${(1 - back(ent)) * 260}px) scale(${ok ? 1 + .09 * back(zoomOk) : apaga ? .92 : 1})"><div class="letra">${letra}</div>${miolo}</div>`;
  if (S.n === 'hook') {
    h += linha(190, 150, '3 ZUMBIS', 1) + linha(345, 96, 'DE UMA VEZ', 1);
    if (s > 1.2) h += faixa(1270, 130, 'VOCÊ MORREU', k(1.2, .2), '#d92d20', '#fff', -5);
  }
  if (S.n === 'erro') {
    h += linha(180, 104, 'MAS O ERRO', k()) + faixa(310, 112, 'FOI ANTES', k(.45), '#d92d20', '#fff', -3);
    if (s > 1.6) h += box('left:640px;top:600px;width:320px;height:320px', `<img class="px" src="${I.bag}" style="width:320px;filter:drop-shadow(0 0 40px #ffd23f) drop-shadow(0 18px 20px #000)">`, 'a', k(1.6), `rotate(${Math.sin(s * 9) * 5}deg)`) + faixa(1400, 92, 'NA MOCHILA', k(1.7), '#ffd23f', '#17120e', 3);
  }
  if (S.n === 'q1' || S.n === 'r1') {
    const rev = S.n === 'r1', c = rev ? 1 : 0;
    h += cab(1, Q1, rev ? 1 : k(0, .3));
    ['20', '10', '3,6'].forEach((v, j) => h += tile(52 + j * 334, 1300, 308, 230, 'ABC'[j], `<div style="font-size:${v === '3,6' ? 124 : 130}px">${v}</div>`, rev && j === 2, rev && j !== 2, rev ? 1 : k(.35 + j * .12, .3), k(0, .35)));
    if (rev) { const v = 20 - (20 - 3.6) * out(s / .7);
      h += box('left:0;right:0;top:720px', `<div style="font-size:300px;line-height:1;color:${s > .7 ? '#4ade80' : '#fff'}">${s > .7 ? '3,6' : br(v)}</div>`, 'a t', k(0, .2), s > .7 ? `scale(${1 + .12 * (1 - cl((s - .7) / .3))})` : '') + (s > .8 ? faixa(1050, 60, '20 SOLTOS VIRAM 3,6', k(.8), '#17120e') : ''); }
    else h += conta(S.voz - .5, S.dur);
  }
  if (S.n === 'q2' || S.n === 'r2') {
    const rev = S.n === 'r2';
    h += cab(2, Q2, rev ? 1 : k(0, .3));
    const W = [['KATANA', I.kat, 150], ['MACHADO DE<br>BOMBEIRO', I.axe, 455], ['PÉ DE<br>CABRA', I.crow, 1050]];
    W.forEach(([nome, ic2, n], j) => {
      const ok = rev && j === 2, x = 52 + j * 334, miolo = `<img class="px" src="${ic2}" style="width:${rev ? 130 : 190}px;height:${rev ? 130 : 190}px;object-fit:contain"><div style="font-size:38px;margin-top:14px">${nome}</div>`;
      h += tile(x, 1220, 308, 320, 'ABC'[j], miolo, ok, rev && !ok && s > .8, rev ? 1 : k(.3 + j * .12, .3), k(.8, .3));
      if (rev) { const p = out((s - j * .12) / .8), alt = 40 + 480 * n / 1050 * p;
        h += `<div class="a" style="left:${x + 40}px;width:228px;top:${1140 - alt}px;height:${alt}px;background:${ok ? '#22c55e' : '#f4ead2'};border:6px solid #17120e;border-radius:22px 22px 0 0;opacity:.96"></div><div class="a t" style="left:${x - 20}px;right:auto;width:348px;top:${1040 - alt}px;font-size:${ok ? 96 : 70}px;color:${ok ? '#4ade80' : '#fff'}">${Math.round(n * p).toLocaleString('pt-BR')}</div>`; }
    });
    if (!rev) h += conta(S.voz - .5, S.dur);
  }
  if (S.n === 'q3') {
    const pulso = .5 + .5 * Math.sin(s * Math.PI * 3.2);
    h += `<div class="a" style="inset:0;background:radial-gradient(75% 62% at 50% 50%,transparent 55%,rgba(220,20,10,${.45 + .35 * pulso}))"></div>`;
    h += cab(3, '<div style="font-size:88px">SOBRECARGA ALTA</div><div style="font-size:104px;color:#d92d20">SUA VIDA CAI</div><div style="font-size:70px;margin-top:8px">O QUE VOCÊ FAZ?</div>', k(0, .3));
    h += box('left:60px;top:682px;width:150px;height:150px;background:#f4ead2;border:7px solid #17120e;border-radius:50%;padding:12px', `<img class="px" src="${I.peso}" style="width:112px">`, 'a', k(.3), `scale(${1 + .08 * pulso})`);
    h += `<div class="a" style="left:250px;top:728px;width:760px;height:58px;border:6px solid #f4ead2;border-radius:30px;background:#000b;overflow:hidden;opacity:${cl(k(.3) * 3)}"><div style="height:100%;width:${100 - 70 * cl(s / S.dur)}%;background:#ef4444"></div></div>`;
    ['CORRE PRA CASA', 'VOLTA ANDANDO', 'SENTA NO CHÃO'].forEach((v, j) => { const e = k(.9 + j * .35, .28);
      h += `<div class="tile" style="left:80px;top:${1100 + j * 150}px;width:920px;height:126px;flex-direction:row;justify-content:flex-start;padding:0 30px;gap:34px;font-size:62px;opacity:${cl(e * 3)};transform:translateX(${(1 - back(e)) * -600}px)"><span style="width:80px;height:80px;border-radius:50%;background:#ffd23f;color:#17120e;display:flex;align-items:center;justify-content:center;font-size:50px">${'ABC'[j]}</span>${v}</div>`; });
    if (s > S.voz - .4) h += faixa(900, 80, 'COMENTA A LETRA', k(S.voz - .4), '#ffd23f', '#17120e', -3);
    h += conta(S.voz - .4, S.dur);
  }
  if (S.n === 'fim') {
    h += linha(150, 210, 'E A 3ª?', k()) + linha(390, 70, 'A RESPOSTA ESTÁ NO', k(.3)) + faixa(480, 100, 'VÍDEO COMPLETO', k(.45), '#d92d20', '#fff', -3);
    h += box('left:60px;right:60px;top:1200px', '<div style="font-size:40px;letter-spacing:8px;color:#d92d20">MANUAL ZOMBOID</div><div style="font-size:66px;margin-top:12px">A SAÍDA PARA SAQUEAR</div><div style="font-size:42px;margin-top:8px;color:#6b5d44">8 passos, do preparo à volta</div>', 'a card', k(.9, .3), '');
    if (s > 1.4) h += linha(1500 + Math.abs(Math.sin(s * 6)) * 30, 70, '▼ ASSISTA AGORA ▼', k(1.4), '#ffd23f');
  }
  h += `<div class="a" style="left:0;top:0;height:14px;width:${100 * (i + 1) / P.src.length}%;background:#ffd23f"></div>`;
  if (flash) h += `<div class="a" style="inset:0;background:#fff;opacity:${flash}"></div>`;
  return { bg: `file:///tmp/short2/f/${String(i).padStart(5, '0')}.jpg`, st: `transform:translate(${dx}px,${dy}px) scale(${zoom});filter:blur(${blur}px) brightness(${S.n === 'fim' ? 1.12 : 1.08}) saturate(1.12)`, h };
}
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 2 / 3 });
fs.writeFileSync('/tmp/short2/o.html', `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="file://${R}/runtime/fonts.css"><style>${css}</style><body><img id="bg"><div id="h"></div></body>`);
await p.goto('file:///tmp/short2/o.html');
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
for (let i = 0; i < P.src.length; i++) {
  if (only && !only.includes(i)) continue;
  await p.evaluate(async q => { const bg = document.getElementById('bg'); bg.src = q.bg; bg.style.cssText = q.st; document.getElementById('h').innerHTML = q.h; await document.fonts.ready; await Promise.all([...document.images].map(x => x.decode())); }, quadro(i));
  await p.screenshot({ path: `/tmp/short2/o/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 });
}
await b.close();
