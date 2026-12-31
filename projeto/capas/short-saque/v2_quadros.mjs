// quadros 3D do longo em 9:16: node v2_quadros.mjs ini fim
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import url from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const PROJ = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../..');
const D = process.env.D || '/tmp/short2', [W, H] = process.env.FINAL ? [1080, 1920] : [720, 1280];
const [ini, fim] = process.argv.slice(2).map(Number), soltos = process.argv[2]?.includes(',') ? process.argv[2].split(',').map(Number) : null;
const { src } = JSON.parse(fs.readFileSync(`${D}/plan.json`));
const b = await chromium.launch({ args: ['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: W, height: H } });
await p.goto(url.pathToFileURL(`${PROJ}/longo-saque-short${process.env.FINAL ? '-final' : ''}.html`).href);
await p.waitForFunction('window.__pronto === true', null, { timeout: 500000 });
const cache = t => `${D}/cache/${t.toFixed(4)}.jpg`, falta = [];
for (const i of soltos || Array.from({ length: Math.min(fim, src.length) - ini }, (_, n) => ini + n)) {
  if (fs.existsSync(cache(src[i]))) { fs.copyFileSync(cache(src[i]), `${D}/f/${String(i).padStart(5,'0')}.jpg`); continue; }
  const d = await p.evaluate(t => { __seek(t); const c = document.getElementById('gl'); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.filter = c.style.filter || 'none'; x.drawImage(c, 0, 0); return o.toDataURL('image/jpeg', .93); }, src[i]);
  fs.writeFileSync(`${D}/f/${String(i).padStart(5,'0')}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
}
await b.close();
