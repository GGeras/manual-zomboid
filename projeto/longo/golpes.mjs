// Grava os instantes de golpe e de passo do vídeo (window.__golpes do motor) para o som.py pôr o som do jogo no quadro certo.
// Uso (em projeto/, com source ferramentas/env.sh): node longo/golpes.mjs longo-<id>.html out/longo/<id>/golpes.json
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [pagina, saida] = process.argv.slice(2);
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--force_high_performance_gpu', '--use-angle=d3d11'] : [])] });
try {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 600)));
  await p.goto(pathToFileURL(path.resolve(pagina)).href);
  await p.waitForFunction(() => window.__pronto === true, null, { timeout: 600000 });
  const golpes = await p.evaluate(() => window.__golpes());
  fs.mkdirSync(path.dirname(path.resolve(saida)), { recursive: true }); fs.writeFileSync(saida, JSON.stringify(golpes));
  console.log(`golpes: ${golpes.length} sons marcados em ${saida}`);
} finally { await b.close(); }
