// Fundos dos stories: quadro 3D (sem textos) de um episódio aprovado, no lugar de gravação do jogo.
// Uso (raiz do repo): node ferramentas/destaques/fundos.mjs 31:49 17:33 ...   (ep:segundo)
// Saída: projeto/out/destaques/_fundos/epNN_TTT.png (fora do git). O gerar.js chama sozinho o que faltar.
// Precisa dos arquivos do jogo baixados (git lfs pull): projeto/assets/pz, items e tiles.
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = path.join(RAIZ, 'projeto', 'out', 'destaques', '_fundos'); fs.mkdirSync(OUT, { recursive: true });
const jobs = process.argv.slice(2).map((s) => s.split(':'));
if (!jobs.length) { console.error('uso: node ferramentas/destaques/fundos.mjs NN:segundo ...'); process.exit(1); }
process.chdir(path.join(RAIZ, 'projeto'));
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}),
  args: process.env.PZ_GPU ? ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] : ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const ep of [...new Set(jobs.map((j) => j[0]))]) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
  await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
  await p.evaluate(async () => { if (window.__ready) await window.__ready; await document.fonts.ready; });
  for (const [, t] of jobs.filter((j) => j[0] === ep)) {
    await p.evaluate((t) => window.__seek(+t), t); await p.waitForTimeout(200);
    const d = await p.evaluate(() => document.querySelector('canvas#gl').toDataURL('image/png'));
    const nome = `ep${ep}_${String(t).padStart(3, '0')}.png`; fs.writeFileSync(path.join(OUT, nome), Buffer.from(d.split(',')[1], 'base64')); console.log('fundo', nome);
  }
  if (errs.length) console.log(`ep${ep}:`, errs.slice(0, 3).join(' | '));
  await p.close();
}
await b.close();
