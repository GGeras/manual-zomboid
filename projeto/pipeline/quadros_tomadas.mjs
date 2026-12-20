// quadros_tomadas.mjs — 3 quadros por tomada: o 1º (+2 quadros depois do corte), o do meio e o último (−2 antes do próximo corte),
// COM título e modais, sem render. 1º e último mostram o corte (pose, item na mão, luz, câmera que salta de uma tomada para a outra).
// Uso: node pipeline/quadros_tomadas.mjs NN <pasta> [largura=360]
// Saída: <pasta>/T<n>_<q>.png (q = ini, meio, fim) e <pasta>/tempos.json ({ "T3_ini": 21.4, ... } em segundos do vídeo).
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
// corte da tomada i = quadro F[i] − 3 (ep-core.js: C(i)); a última vai até o fim do vídeo (__DUR)
const { F, DUR } = await p.evaluate(() => { const E = window.EP, OFF = E.OFF ?? 0.3;   // ep-core expõe __F/__DUR; sem ele, a mesma conta
  return { F: window.__F || E.T.map(t => Math.round((t + OFF) * 30)), DUR: window.__DUR || (Math.round((E.END + OFF) * 30) + (E.cauda ?? 24)) / 30 }; });
const tempos = {}, k = +larg / 1080, C = i => F[i] - 3, FIM = Math.round(DUR * 30);
for (let i = 0; i < F.length; i++) { const a = C(i), z = i + 1 < F.length ? C(i + 1) : FIM;
  for (const [q, fq] of [['ini', Math.min(a + 2, z - 1)], ['meio', Math.round((a + z) / 2)], ['fim', Math.max(a, z - 2)]]) {
    // +¼ de quadro: cai no quadro fq com floor ou round
    const t = +((fq + .25) / 30).toFixed(4); await p.evaluate(t => window.__seek(t), t);
    const f = path.join(dest, `T${i}_${q}.png`); await p.screenshot({ path: f, clip: { x: 0, y: 0, width: 1080, height: 1920 }, scale: 'css' }); tempos[`T${i}_${q}`] = t; } }
await b.close();
fs.writeFileSync(path.join(dest, 'tempos.json'), JSON.stringify(tempos));
if (errs.length) console.log('ERRO NA PÁGINA:\n' + errs.slice(0, 5).join('\n'));
console.log(`quadros: ${Object.keys(tempos).length} (${F.length} tomadas) -> ${dest}`);
