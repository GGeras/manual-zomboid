import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [ini, fim] = process.argv.slice(2).map(Number);
const { src } = JSON.parse(fs.readFileSync('/tmp/short/plan.json'));
const b = await chromium.launch({ args: ['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
await p.goto('file:///home/user/manual-zomboid/projeto/longo-saque-short.html');
await p.waitForFunction('window.__pronto === true', null, { timeout: 500000 });
for (let i = ini; i < fim && i < src.length; i++) {
  const f = `/tmp/short/f/${String(i).padStart(5,'0')}.jpg`;
  const d = await p.evaluate(t => { __seek(t); const c = document.getElementById('gl'); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.filter = c.style.filter || 'none'; x.drawImage(c, 0, 0); return o.toDataURL('image/jpeg', .93); }, src[i]);
  fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
}
await b.close();
