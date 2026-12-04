// foto.mjs <pagina.html> <saida.png> — foto da folha de capas (3240x1920) pelo playwright-core do Node, quando o do Python não existe
import { createRequire } from 'node:module'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const r = createRequire(import.meta.url); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [page, out] = process.argv.slice(2);
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 3240, height: 1920 } });
await p.goto(pathToFileURL(path.resolve(page)).href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
// checagem final: título não pode estourar a largura
console.log(await p.evaluate(() => [...document.querySelectorAll('.tt')].filter(d => d.scrollWidth > d.clientWidth + 2).length));
await p.screenshot({ path: out }); await b.close();
