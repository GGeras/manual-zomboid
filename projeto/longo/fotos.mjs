// Fotos soltas de um vídeo longo, sem render (~1 min). Uso, em projeto/: node longo/fotos.mjs longo-<id>.html <pasta> 0 4 14
// Cada número é uma tomada; a foto é do meio dela.
import { createRequire } from 'node:module'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [pagina, pasta, ...ks] = process.argv.slice(2);
if (!ks.length) { console.error('uso: node longo/fotos.mjs longo-<id>.html <pasta> <tomada>...'); process.exit(2); }
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('ERRO', String(e).slice(0, 300)));
await p.goto(pathToFileURL(path.resolve(pagina)).href);
await p.waitForFunction(() => window.__pronto === true, null, { timeout: 600000 });
for (const k of ks.map(Number)) {
  await p.evaluate(k => window.__seek((window.__CUTS[k] + (window.__CUTS[k + 1] ?? window.__duration * 30)) / 60), k);
  await p.screenshot({ path: path.join(pasta, `t${String(k).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 80 });
}
await b.close();
