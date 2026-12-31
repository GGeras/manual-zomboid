import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const P = JSON.parse(fs.readFileSync('/tmp/short/plan.json'));
const R = '/home/user/manual-zomboid/projeto';
const data = u => 'data:image/png;base64,' + fs.readFileSync(`${R}/${u}`).toString('base64');
const I = { bag: data('assets/items/Item_AliceBag.png'), crow: data('assets/items/Item_Crowbar.png'), axe: data('assets/items/Item_Axe.png'), kat: data('assets/items/Item_Katana.png'), logo: data('assets/logo/logo-icone-1x1.png') };
const css = `html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:transparent;font-family:Inter,sans-serif;color:#fff6e2}
.a{position:absolute;left:50px;right:50px;text-align:center}
.h{font-weight:900;font-size:108px;line-height:1.04;text-shadow:0 6px 24px #000,0 3px 6px #000;letter-spacing:-.02em}
.h em{font-style:normal;color:#ff5344}
.chip{display:inline-block;background:#efe5cf;color:#14110d;font-weight:900;font-size:40px;letter-spacing:4px;border-radius:14px;padding:14px 30px;box-shadow:0 8px 24px rgba(0,0,0,.6)}
.q{margin-top:26px;font-weight:900;font-size:66px;line-height:1.12;text-shadow:0 5px 20px #000,0 2px 5px #000}
.q b{color:#ffd23f}
.ops{display:flex;flex-direction:column;gap:22px}
.op{display:flex;align-items:center;gap:30px;height:132px;border-radius:26px;background:rgba(18,15,13,.9);border:5px solid rgba(239,229,207,.55);padding:0 30px;font-weight:900;font-size:52px;box-shadow:0 12px 30px rgba(0,0,0,.55)}
.op i{font-style:normal;flex:none;width:84px;height:84px;border-radius:18px;background:#efe5cf;color:#14110d;display:flex;align-items:center;justify-content:center;font-size:52px}
.op img{width:104px;height:104px;object-fit:contain;image-rendering:pixelated}
.op span{flex:1;text-align:left}
.op small{font-size:40px;color:#ffd23f}
.op.ok{background:#1f8f4a;border-color:#8dffb4;transform:scale(1.04)}
.op.no{opacity:.38}
.barra{height:22px;border-radius:12px;background:rgba(0,0,0,.6);overflow:hidden;border:3px solid rgba(239,229,207,.5)}
.barra u{display:block;height:100%;background:#ffd23f}
.ic{width:250px;height:250px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 14px 20px rgba(0,0,0,.7))}`;
const pop = x => { x = Math.max(0, Math.min(1, x)); return 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
const el = (top, html, k = 1, extra = '') => `<div class="a" style="top:${top}px;opacity:${Math.min(1, k * 2)};transform:scale(${.82 + .18 * pop(k)});${extra}">${html}</div>`;
function quadro(t) {
  const S = P.seg.find(s => t >= s.t0 && t < s.t0 + s.dur) || P.seg.at(-1), s = t - S.t0;
  const voz = S.a[1] - S.a[0], k = (d = 0, l = .28) => (s - d) / l;
  const ask = (n, titulo, ops, certo, icone, comenta) => {
    let h = el(150, `<span class="chip">PERGUNTA ${n} DE 3</span><div class="q">${titulo}</div>`, k());
    if (icone) h += `<img class="ic" src="${icone}" style="position:absolute;left:60px;top:560px;width:220px;height:220px;transform:scale(${pop(k(.1))})">`;
    h += `<div class="a ops" style="top:1020px">` + ops.map((o, i) => {
      const kk = certo == null ? k(.5 + i * .25) : 1, cl = certo == null ? '' : i === certo ? 'ok' : 'no';
      return `<div class="op ${cl}" style="opacity:${certo == null ? Math.max(0, Math.min(1, kk * 2)) : cl === 'no' ? .38 : 1};transform:translateX(${(1 - pop(kk)) * -200}px) ${cl === 'ok' ? `scale(${1 + .06 * pop(k(0, .35))})` : ''}"><i>${'ABC'[i]}</i>${o[1] ? `<img src="${o[1]}">` : ''}<span>${o[0]}</span>${certo != null && o[2] ? `<small>${o[2]}</small>` : ''}</div>`;
    }).join('') + '</div>';
    if (certo == null && s > 1.8) { const r = 1 - Math.min(1, (s - 1.8) / (S.dur - 1.8));
      h += el(1490, `<div class="barra"><u style="width:${r * 100}%"></u></div>` + (comenta ? `<div class="q" style="font-size:58px">COMENTE <b>A, B OU C</b></div>` : ''), 1); }
    return h;
  };
  const Q1 = ['20 de peso dentro da <b>Mochila Militar vestida</b> pesa quanto?', [['20'], ['10'], ['3,6']], I.bag];
  const Q2 = ['Sem treino, qual aguenta <b>mais golpes</b>?', [['Katana', I.kat, '150'], ['Machado de Bombeiro', I.axe, '455'], ['Pé de Cabra', I.crow, '1.050']], null];
  if (S.n === 'hook') return el(170, `<div class="h">FOI SAQUEAR<br><em>E NÃO VOLTOU</em></div>`, 1 + 0 * s);
  if (S.n === 'antes') return el(170, `<div class="h">O ERRO FOI<br><em>ANTES DE SAIR</em></div>`, k()) + (s > 1.9 ? el(1500, `<span class="chip" style="font-size:52px">VOCÊ ACERTA AS 3?</span>`, k(1.9)) : '');
  if (S.n === 'q1') return ask(1, ...Q1.slice(0, 2), null, Q1[2]);
  if (S.n === 'r1') return ask(1, Q1[0], Q1[1], 2, Q1[2]);
  if (S.n === 'q2') return ask(2, Q2[0], Q2[1], null, null);
  if (S.n === 'r2') return ask(2, Q2[0], Q2[1], 2, null);
  if (S.n === 'q3') return ask(3, 'Sobrecarga alta, longe de casa. Sua vida <b>está caindo</b>. O que você faz?', [['Corre para casa'], ['Volta andando'], ['Senta no chão']], null, null, true);
  return el(230, `<div class="h">E A 3ª?</div><div class="q">A resposta está no<br><b>VÍDEO COMPLETO</b></div>`, k()) + el(1230, `<div class="q" style="font-size:70px">A SAÍDA PARA SAQUEAR</div><div class="q" style="font-size:46px;margin-top:8px">do preparo à volta, em 8 passos</div>`, k(.3)) + el(1470, `<span class="chip">▶ TOQUE NO VÍDEO ABAIXO</span>`, k(.8));
}
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 2 / 3 });
fs.writeFileSync('/tmp/short/ov.html', `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="file://${R}/runtime/fonts.css"><style>${css}</style><body></body>`);
await p.goto('file:///tmp/short/ov.html');
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
let prev = null, pf = null;
for (let i = 0; i < P.src.length; i++) {
  if (only && !only.includes(i)) continue;
  const h = quadro(i / P.fps), f = `/tmp/short/o/${String(i).padStart(5, '0')}.png`;
  if (h === prev) { fs.copyFileSync(pf, f); continue; }
  await p.evaluate(async h => { document.body.innerHTML = h; await document.fonts.ready; await Promise.all([...document.images].map(x => x.decode())); }, h);
  await p.screenshot({ path: f, omitBackground: true }); prev = h; pf = f;
}
await b.close();
