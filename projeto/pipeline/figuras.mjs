// Gera out/figuras/<id>.json (animais, zumbis e personagem posados) para a Sandbox. Rodar em projeto/:
//   node pipeline/figuras.mjs [id ...]      depois: python ../plataforma/scripts/sandbox_modelos.py (sobe)
import { createRequire } from 'node:module'; const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); const erros = []; p.on('pageerror', e => erros.push(String(e))); p.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
await p.goto(pathToFileURL(path.resolve('figuras.html')).href);
try { await p.waitForFunction(() => window.__done === true, null, { timeout: 90000 }); } catch { console.log(erros.join('\n') || 'timeout'); await b.close(); process.exit(1); }
const ids = process.argv.length > 2 ? process.argv.slice(2) : await p.evaluate(() => window.__ids);
fs.mkdirSync('out/figuras', { recursive: true });
let ok = 0;
for (const id of ids) {
  try { const f = await p.evaluate(i => window.__figura(i), id); fs.writeFileSync(`out/figuras/${id}.json`, JSON.stringify(f)); ok++; }
  catch (e) { console.log(id + ': ' + String(e.message).split('\n')[0]); }
}
console.log(`${ok} de ${ids.length} figura(s) em out/figuras`);
await b.close(); process.exit(ok === ids.length ? 0 : 1);
