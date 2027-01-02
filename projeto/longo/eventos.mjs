// Grava onde estão as modais e o personagem a cada passo, para o portão de retenção (ferramentas/retencao_longo.py --eventos).
// Uso (em projeto/, com source ferramentas/env.sh): node longo/eventos.mjs pagina.html saida.json [passo_s=0.5]
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [pagina, saida, passo = '0.5'] = process.argv.slice(2);
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--use-angle=d3d11'] });
try {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 600)));
  await p.goto(pathToFileURL(path.resolve(pagina)).href);
  await p.waitForFunction(() => window.__pronto === true, null, { timeout: 180000 });
  // só geometria: sem desenhar o quadro, a medição cai de ~1 h para minutos numa máquina sem placa de vídeo
  const fim = await p.evaluate(() => { window.__SEMDESENHO = true; return window.__duration; }), quadros = [];
  for (let t0 = 0; t0 < fim; t0 += +passo * 100) {
    quadros.push(...await p.evaluate(([de, ate, ps]) => { const s = []; for (let t = de; t < ate; t += ps) s.push(window.__eventos(t)); return s; }, [t0, Math.min(fim, t0 + +passo * 100), +passo]));
    fs.writeFileSync(saida, JSON.stringify({ quadros }));
    console.log(`eventos: ${Math.round(Math.min(fim, t0 + +passo * 100))}/${Math.round(fim)} s`);
  }
  fs.writeFileSync(saida, JSON.stringify({ quadros }));
  console.log(`eventos: ${quadros.length} quadros em ${saida}`);
} finally { await b.close(); }
