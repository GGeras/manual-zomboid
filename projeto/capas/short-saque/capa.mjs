// capa do Short do saque: arte própria sobre um quadro 3D limpo. node capa.mjs quadro.jpg saida.jpg
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import url from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const H = path.dirname(url.fileURLToPath(import.meta.url)), R = path.resolve(H, '../..');
const [quadro, saida] = process.argv.slice(2);
const d = (f, t = 'png') => `data:image/${t};base64,` + fs.readFileSync(f).toString('base64');
const it = n => d(`${R}/assets/items/${n}.png`);
const logo = process.env.LOGO;
const slot = (x, img) => `<div class="slot" style="left:${x}px"><img src="${img}"><b>?</b></div>`;
const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="file://${R}/runtime/fonts.css"><style>
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#120406;font-family:Inter,sans-serif}
div,img{position:absolute;box-sizing:border-box}
#bg{inset:0;width:1080px;height:1920px;object-fit:cover;transform:translateY(300px) scale(1.4);transform-origin:47% 36%;filter:saturate(1.2) contrast(1.08) brightness(1.12)}
#v{inset:0;background:linear-gradient(#120406 0,#120406 20%,#120406d8 36%,transparent 46%,transparent 62%,#120406e6 74%,#120406 100%),radial-gradient(70% 55% at 50% 50%,transparent 55%,#ff3d5566)}
.t{left:0;right:0;text-align:center;font-weight:900;letter-spacing:-.03em;white-space:nowrap;line-height:1;text-shadow:0 10px 0 #000a,0 0 40px #000}
.tag{left:50%;transform:translateX(-50%) rotate(-2deg);top:285px;background:#ff3d55;color:#fff;font-weight:900;font-size:54px;letter-spacing:5px;padding:14px 44px;border-radius:60px;border:6px solid #f4ead2;white-space:nowrap}
.slot{top:1360px;width:250px;height:250px;background:#1d1a17f2;border:8px solid #f4ead2;border-radius:30px;box-shadow:0 16px 0 #0009}
.slot img{left:30px;top:30px;width:174px;height:174px;object-fit:contain;image-rendering:pixelated}
.slot b{position:absolute;right:-26px;top:-30px;width:86px;height:86px;border-radius:50%;background:#ffd23f;border:6px solid #17120e;font-size:62px;line-height:74px;text-align:center;color:#17120e}
</style><body><img id="bg" src="${d(quadro, 'jpeg')}"><div id="v"></div>
<div class="tag">3 PERGUNTAS</div>
<div class="t" style="top:405px;font-size:186px;color:#f4ead2">3 ZUMBIS</div>
<div class="t" style="top:610px;font-size:122px;color:#ff3d55;">VOCÊ SAI VIVO?</div>
${slot(95, it('Item_AliceBag'))}${slot(415, it('Item_Crowbar'))}${slot(735, d(`${R}/assets/moodles/Status_HeavyLoad.png`))}
${logo ? `<img src="${d(logo)}" style="left:240px;top:1700px;width:600px;height:120px;object-fit:contain">` : ''}`;
const tmp = path.join(path.dirname(path.resolve(saida)), '_capa.html'); fs.writeFileSync(tmp, html);
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(url.pathToFileURL(tmp).href);
await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode())); });
await p.screenshot({ path: saida, type: 'jpeg', quality: 93 });
await b.close(); fs.unlinkSync(tmp);
