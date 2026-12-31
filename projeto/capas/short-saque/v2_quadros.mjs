// quadros 3D do longo em 9:16: node v2_quadros.mjs ini fim
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import url from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const PROJ = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '../..');
const [ini, fim] = process.argv.slice(2).map(Number), soltos = process.argv[2]?.includes(',') ? process.argv[2].split(',').map(Number) : null;
const { src } = JSON.parse(fs.readFileSync('/tmp/short2/plan.json'));
const b = await chromium.launch({ args: ['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
await p.goto(url.pathToFileURL(`${PROJ}/longo-saque-short.html`).href);
await p.waitForFunction('window.__pronto === true', null, { timeout: 500000 });
for (const i of soltos || Array.from({ length: Math.min(fim, src.length) - ini }, (_, n) => ini + n)) {
  const d = await p.evaluate(t => { __seek(t); const c = document.getElementById('gl'); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.filter = c.style.filter || 'none'; x.drawImage(c, 0, 0); return o.toDataURL('image/jpeg', .93); }, src[i]);
  fs.writeFileSync(`/tmp/short2/f/${String(i).padStart(5,'0')}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
}
await b.close();
