// composição: quadro 3D (zoom, tranco, clarão) + gancho, cartões, gráficos e transições. node v2_monta.mjs [quadros soltos]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import url from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../..');
const D = process.env.D || '/tmp/short2';
const P = JSON.parse(fs.readFileSync(`${D}/plan.json`));
const data = u => 'data:image/png;base64,' + fs.readFileSync(`${R}/${u}`).toString('base64');
const I = { bag: data('assets/items/Item_AliceBag.png'), crow: data('assets/items/Item_Crowbar.png'), axe: data('assets/items/Item_Axe.png'), kat: data('assets/items/Item_Katana.png'), peso: data('assets/moodles/Status_HeavyLoad.png') };
const boneco = d => `<svg viewBox="0 0 64 64" width="96" height="96" fill="none" stroke="#17120e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const BONECO = [boneco('<circle cx="40" cy="10" r="5" fill="#17120e"/><path d="M36 20 L28 36 L40 44 L36 58 M28 36 L18 50 L8 50 M36 22 L48 30 L56 26 M34 22 L22 22 L16 30"/>'),
  boneco('<circle cx="34" cy="9" r="5" fill="#17120e"/><path d="M33 19 L31 38 L40 48 L44 59 M31 38 L24 59 M33 22 L43 32 M32 22 L24 34"/>'),
  boneco('<circle cx="24" cy="12" r="5" fill="#17120e"/><path d="M24 22 L24 46 L42 46 L52 58 M24 46 L36 34 L48 44 M24 28 L36 36 M8 60 L58 60"/>')];
const css = `html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000;font-family:Inter,sans-serif;color:#fff}
*{box-sizing:border-box}
#bg{position:absolute;inset:0;width:1080px;height:1920px}
.a{position:absolute}
.t{left:0;right:0;text-align:center;font-weight:900;letter-spacing:-.025em;line-height:.98;white-space:nowrap;text-shadow:0 8px 0 rgba(0,0,0,.55),0 0 34px #000,0 0 8px #000}
.faixa{display:inline-block;padding:14px 34px 20px;border-radius:22px;box-shadow:0 14px 0 rgba(0,0,0,.45);text-shadow:none}
.card{left:44px;right:44px;background:#f4ead2;color:#17120e;border-radius:40px;text-align:center;box-shadow:0 18px 0 rgba(0,0,0,.45),0 30px 60px rgba(0,0,0,.5);border:6px solid #17120e;padding:66px 16px 36px;font-weight:900;line-height:1.02;white-space:nowrap}
.tab{position:absolute;top:-44px;left:50%;transform:translateX(-50%);background:#d92d20;color:#fff;border:6px solid #17120e;border-radius:50px;padding:10px 40px;font-size:50px;letter-spacing:4px}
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
  if (S.n === 'hook') { const t = S.w[5], h = 1 - cl((s - t) / .35); if (s > t) { dx = Math.sin(s * 90) * 26 * h; dy = Math.cos(s * 77) * 20 * h; zoom += .12 * h; } }
  const blur = sc < .1 && i > 0 ? 14 * (1 - sc / .1) : 0, flash = sc < .09 && i > 0 && ic === S.cuts[0] ? .75 * (1 - sc / .09) : 0;
  let h = '';
  // ---------- cartão de pergunta ----------
  const sai = ['r1', 'r2', 'q3'].includes(S.n) ? cl((s - (S.dur - .22)) / .22) : 0;
  const cab = (n, linhas, ent) => box(`top:${150 - 700 * sai * sai}px`, `<div class="tab">PERGUNTA ${n}/3</div>${linhas}`, 'a card', ent);
  const conta = (ini, fimS) => { if (s < ini || s > fimS) return ''; const r = 1 - (s - ini) / (fimS - ini);
    return `<div class="a" style="left:60px;right:60px;top:1548px;height:34px;border-radius:20px;background:#000a;border:4px solid #f4ead2"><div style="height:100%;border-radius:20px;width:${r * 100}%;background:${r > .35 ? '#ffd23f' : '#ff4b3e'};box-shadow:0 0 ${r > .35 ? 0 : 20 + 18 * Math.sin(s * 14)}px #ff4b3e"></div></div>`; };
  const Q1 = `<div style="font-size:150px;letter-spacing:-.03em">20 DE PESO</div><div style="display:flex;align-items:center;justify-content:center;gap:26px;margin-top:14px"><img class="px" src="${I.bag}" style="width:150px"><div style="font-size:64px;text-align:left;line-height:1.08">NA MOCHILA<br>MILITAR <span style="color:#d92d20">VESTIDA</span></div></div><div style="font-size:78px;color:#d92d20;margin-top:14px">PESA QUANTO?</div>`;
  const Q2 = '<div style="font-size:112px">QUAL ARMA</div><div style="font-size:108px;color:#d92d20">DURA MAIS?</div><div style="font-size:54px;margin-top:14px;color:#6b5d44">GOLPES SEM TREINO NENHUM</div>';
  const tile = (x, y, w, hh, letra, miolo, ok, apaga, ent, zoomOk = 0) => { const treme = apaga ? Math.sin(s * 70) * 16 * (1 - cl(s / .3)) : 0, bob = ok || apaga ? 0 : Math.sin(s * 4 + x / 90) * 7 * cl((s - .8) / .4), anel = ok ? cl(zoomOk) : 0; return `<div class="tile ${ok ? 'ok' : ''}" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;opacity:${apaga ? .42 : cl(ent * 3)};transform:translate(${treme}px,${(1 - back(ent)) * 260 + bob}px) scale(${ok ? 1 + .09 * back(zoomOk) : apaga ? .92 : 1})"><div class="letra">${ok && anel > .2 ? '✓' : letra}</div>${miolo}</div>${anel > 0 && anel < 1 ? `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border:12px solid #86efac;border-radius:44px;opacity:${1 - anel};transform:scale(${1 + .45 * out(anel)})"></div>` : ''}`; };
  if (S.n === 'hook') {
    h += linha(190, 150, '3 ZUMBIS', 1) + linha(345, 96, 'DE UMA VEZ', 1);
    if (s > S.w[5]) h += faixa(1270, 130, 'VOCÊ MORREU', k(S.w[5], .2), '#d92d20', '#fff', -5);
  }
  if (S.n === 'erro') {
    h += linha(180, 104, 'MAS O ERRO', k()) + faixa(310, 112, 'FOI ANTES', k(S.w[3]), '#d92d20', '#fff', -3);
    if (s > S.w[5]) h += box('left:640px;top:600px;width:320px;height:320px', `<img class="px" src="${I.bag}" style="width:320px;filter:drop-shadow(0 0 40px #ffd23f) drop-shadow(0 18px 20px #000)">`, 'a', k(S.w[5]), `rotate(${Math.sin(s * 9) * 5}deg)`) + faixa(1340, 112, 'NA MOCHILA', k(S.w[6]), '#ffd23f', '#17120e', 3) + linha(1490, 66, 'ACERTE AS 3 PERGUNTAS', k(S.w[7]));
  }
  if (S.n === 'q1' || S.n === 'r1') {
    const rev = S.n === 'r1', c = rev ? 1 : 0;
    h += cab(1, Q1, rev ? 1 : k(0, .3));
    ['20', '10', '3,6'].forEach((v, j) => h += tile(48 + j * 336, 1250, 312, 250, 'ABC'[j], `<div style="font-size:${v === '3,6' ? 132 : 140}px">${v}</div>`, rev && j === 2, rev && j !== 2, rev ? 1 : k(.15 + j * .08, .3), k(0, .35)));
    if (rev) { const v = 20 - (20 - 3.6) * out(s / .7), fim = s > .7;
      const lado = (x, rot, ic, num, cor, ent) => box(`left:${x}px;top:690px;width:440px;height:480px;background:#17120ee8;border:7px solid ${cor};border-radius:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;line-height:1`, `<div style="font-size:58px">${rot}</div>${ic}<div style="font-size:190px;color:${cor}">${num}</div>`, 'a', ent);
      h += lado(56, 'SOLTO', '<div style="height:170px"></div>', '20', '#f4ead2', k(0, .2)) + lado(584, 'NA MOCHILA', `<img class="px" src="${I.bag}" style="width:170px;height:170px">`, fim ? '3,6' : br(v), fim ? '#4ade80' : '#fff', k(.08, .2))
        + box('left:468px;top:875px;width:144px;height:144px;border-radius:50%;background:#ffd23f;border:7px solid #17120e;color:#17120e;font-weight:900;font-size:100px;line-height:118px;text-align:center', '➜', 'a', k(.2, .2)); }
    else h += conta(S.voz - .5, S.dur);
  }
  if (S.n === 'q2' || S.n === 'r2') {
    const rev = S.n === 'r2';
    h += cab(2, Q2, rev ? 1 : k(0, .3));
    const W = [['KATANA', I.kat, 150], ['MACHADO<br>DE<br>BOMBEIRO', I.axe, 455], ['PÉ DE<br>CABRA', I.crow, 1050]];
    W.forEach(([nome, ic2, n], j) => {
      const ok = rev && j === 2, x = 48 + j * 336, miolo = `<img class="px" src="${ic2}" style="width:${rev ? 150 : 195}px;height:${rev ? 150 : 195}px;object-fit:contain"><div style="font-size:${j === 1 ? 43 : 56}px;margin-top:10px">${nome}</div>`;
      h += tile(x, 1160, 312, 340, 'ABC'[j], miolo, ok, rev && !ok && s > .8, rev ? 1 : k(.3 + j * .12, .3), k(.8, .3));
      if (rev) { const p = out((s - j * .12) / .8), alt = 40 + 390 * n / 1050 * p;
        h += `<div class="a" style="left:${x + 36}px;width:240px;top:${1100 - alt}px;height:${alt}px;background:${ok ? '#22c55e' : '#f4ead2'};border:6px solid #17120e;border-radius:22px 22px 0 0;opacity:.96"></div><div class="a t" style="left:${x - 20}px;right:auto;width:348px;top:${(ok ? 975 : 1000) - alt}px;font-size:${ok ? 112 : 86}px;color:${ok ? '#4ade80' : '#fff'}">${Math.round(n * p).toLocaleString('pt-BR')}</div>`; }
    });
    if (rev && s > .9) h += faixa(1525, 56, 'GOLPES QUE ACERTAM, EM MÉDIA', k(.9), '#17120e');
    if (!rev) h += conta(S.voz - .5, S.dur);
  }
  if (S.n === 'q3') {
    const pulso = .5 + .5 * Math.sin(s * Math.PI * 3.2);
    h += `<div class="a" style="inset:0;background:radial-gradient(75% 62% at 50% 50%,transparent 55%,rgba(220,20,10,${.45 + .35 * pulso}))"></div>`;
    h += cab(3, '<div style="font-size:92px">PESO DEMAIS</div><div style="font-size:108px;color:#d92d20">SUA VIDA CAI</div><div style="font-size:80px;margin-top:10px">O QUE VOCÊ FAZ?</div>', k(0, .3));
    h += linha(852, 60, 'SOBRECARGA ALTA', k(.45)) + box('left:60px;top:682px;width:150px;height:150px;background:#f4ead2;border:7px solid #17120e;border-radius:50%;padding:12px', `<img class="px" src="${I.peso}" style="width:112px">`, 'a', k(.3), `scale(${1 + .08 * pulso})`);
    h += `<div class="a" style="left:250px;top:728px;width:760px;height:58px;border:6px solid #f4ead2;border-radius:30px;background:#000b;overflow:hidden;opacity:${cl(k(.3) * 3)}"><div style="height:100%;width:${100 - 70 * cl(s / S.dur)}%;background:#ef4444"></div></div>`;
    ['CORRE', 'ANDA', 'SENTA'].forEach((v, j) => { const e = k(.6 + j * .25, .28);
      h += `<div class="tile" style="left:${56 + j * 336}px;top:1120px;width:296px;height:370px;gap:22px;font-size:76px;opacity:${cl(e * 3)};transform:translateY(${(1 - back(e)) * 260}px)"><div class="letra">${'ABC'[j]}</div><div style="width:170px;height:170px;border-radius:50%;background:#f4ead2;display:flex;align-items:center;justify-content:center">${BONECO[j].replace(/96/g, '130')}</div>${v}</div>`; });
    if (s > S.voz - .4) h += faixa(940, 84, 'COMENTE A, B OU C', k(S.voz - .4), '#ffd23f', '#17120e', -3);
    h += conta(S.voz - .4, S.dur);
  }
  if (S.n === 'fim') {
    h += linha(150, 210, 'E A 3ª?', k()) + linha(390, 82, 'A RESPOSTA ESTÁ NO', k(.2)) + faixa(495, 112, 'VÍDEO COMPLETO', k(.3), '#d92d20', '#fff', -3);
    h += box('left:60px;right:60px;top:1010px', `<div style="display:flex;justify-content:center;gap:50px"><img class="px" src="${I.bag}" style="width:96px"><img class="px" src="${I.crow}" style="width:96px"></div><div style="font-size:68px;margin-top:8px">A SAÍDA PARA<br>SAQUEAR</div><div style="font-size:50px;margin-top:14px;color:#6b5d44">8 passos para voltar vivo</div>`, 'a card', k(.5, .3), '');
    if (s > .9) h += linha(1480 + Math.abs(Math.sin(s * 6)) * 24, 78, '▼ ASSISTA AGORA ▼', k(.9), '#ffd23f');
  }
  h += `<div class="a" style="left:0;top:0;height:14px;width:${100 * (i + 1) / P.src.length}%;background:#ffd23f"></div>`;
  if (flash) h += `<div class="a" style="inset:0;background:#fff;opacity:${flash}"></div>`;
  return { bg: `file://${D}/f/${String(i).padStart(5, '0')}.jpg`, st: `transform:translate(${dx}px,${dy}px) scale(${zoom});filter:blur(${blur}px) brightness(${S.n === 'fim' ? 1.12 : 1.08}) saturate(1.12)`, h };
}
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: process.env.FINAL ? 1 : 2 / 3 });
fs.writeFileSync(`${D}/o.html`, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="file://${R}/runtime/fonts.css"><style>${css}</style><body><img id="bg"><div id="h"></div></body>`);
await p.goto(`file://${D}/o.html`);
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
for (let i = 0; i < P.src.length; i++) {
  if (only && !only.includes(i)) continue;
  await p.evaluate(async q => { const bg = document.getElementById('bg'); bg.src = q.bg; bg.style.cssText = q.st; document.getElementById('h').innerHTML = q.h; await document.fonts.ready; await Promise.all([...document.images].map(x => x.decode())); }, quadro(i));
  await p.screenshot({ path: `${D}/o/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 93 });
}
await b.close();
