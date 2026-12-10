// foto.mjs <html> <jpg|png> — foto da capa em 1080x1920 (máximo do Reels) e mede onde ficam os textos
import { createRequire } from 'node:module'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const r = createRequire(import.meta.url);
const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [page, out] = process.argv.slice(2);
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(path.resolve(page)).href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.tit,.dia,.rod')].map(e => { const r = e.getBoundingClientRect(); const s = document.createRange(); s.selectNodeContents(e); const t = s.getBoundingClientRect(); return [e.className, Math.round(t.left), Math.round(t.top), Math.round(t.right), Math.round(t.bottom)]; }))));
await p.screenshot({ path: out, ...(out.endsWith('.jpg') ? { quality: 93 } : {}) }); await b.close();
