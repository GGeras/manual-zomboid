// quadros_tomadas.mjs — 3 quadros por tomada (20%, 50% e 85% dela), COM título e modais, sem render.
// Uso: node pipeline/quadros_tomadas.mjs NN <pasta> [largura=360]
// Saída: <pasta>/T<n>_<p>.png e <pasta>/tempos.json ({ "T3_50": 21.4, ... } em segundos do vídeo).
// Usado pelo ferramentas/regressao.py (antes × depois de um ajuste) e pelos revisores (.claude/agents/revisor-*.md).
// Quadro pela posição DENTRO da tomada: se a voz mudar a duração, o mesmo ponto da tomada continua comparável.
import { createRequire } from 'node:module';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
const [ep, pasta, larg = '360'] = process.argv.slice(2); if (!ep || !pasta) { console.error('uso: node pipeline/quadros_tomadas.mjs NN <pasta> [largura]'); process.exit(1); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const dest = path.resolve(pasta); process.chdir(root); fs.mkdirSync(dest, { recursive: true });
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
await p.evaluate(async () => { if (window.__ready) await window.__ready; await document.fonts.ready; });
const { T, END, OFF } = await p.evaluate(() => ({ T: window.EP.T, END: window.EP.END, OFF: window.EP.OFF || 0 }));
const tempos = {}, k = +larg / 1080;
for (let i = 0; i < T.length; i++) { const a = T[i], z = i + 1 < T.length ? T[i + 1] : END;
  for (const q of [20, 50, 85]) { const t = +(OFF + a + (z - a) * q / 100).toFixed(2); await p.evaluate(t => window.__seek(t), t);
    const f = path.join(dest, `T${i}_${q}.png`); await p.screenshot({ path: f, clip: { x: 0, y: 0, width: 1080, height: 1920 }, scale: 'css' }); tempos[`T${i}_${q}`] = t; } }
await b.close();
fs.writeFileSync(path.join(dest, 'tempos.json'), JSON.stringify(tempos));
if (errs.length) console.log('ERRO NA PÁGINA:\n' + errs.slice(0, 5).join('\n'));
console.log(`quadros: ${Object.keys(tempos).length} (${T.length} tomadas) -> ${dest}`);
