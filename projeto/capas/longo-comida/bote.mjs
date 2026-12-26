// Sequência animada do zumbi da abertura do story (bote do jogo, z_lunge, com o rosto repintado em alta), em pé e sem fundo.
// A partir de projeto/:  node capas/longo-comida/bote.mjs [quadros 0,20,41]  → out/longo/capa/bote/NN-{c,a,o}.png
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const AQUI = 'capas/longo-comida', SAI = 'out/longo/capa/bote', N = 42, LUZ = [{ cor: '#dfffd0', int: 1.35, de: [0.6, 0.9, 4] }, { cor: '#7dff3a', int: 2.0, de: [-3, 0.8, -1] }, { cor: '#ff3a20', int: 2.6, de: [3, 0.2, -0.5] }];
const lerp = (a, b, u) => a + (b - a) * u, sai = u => 1 - Math.pow(1 - u, 3);
export const foto = i => { const u = i / (N - 1); return { hora: 11, mundo: false, matte: true, zumbiAssunto: true, luzes: LUZ, olhos: 0,
  zumbis: [{ i: 0, cara: true, pos: [22, lerp(23.75, 24.42, sai(u))], ry: lerp(-0.1, 0.05, u), clip: 'z_lunge', quadro: lerp(5, 15, sai(u)), cabeca: lerp(0.5, 0.78, u) }],
  cam: { olho: [22.0, 1.64, 25.75], alvo: [22.0, 1.5, 24], fov: 34 } }; };
fs.mkdirSync(SAI, { recursive: true });
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--use-angle=d3d11'] });
try {
  const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERRO', String(e).slice(0, 300)));
  await p.goto(pathToFileURL(path.resolve(`${AQUI}/cena.html`)).href + '?retrato'); await p.waitForFunction(() => window.__pronto === true, null, { timeout: 150000 });
  const quais = process.argv[2] ? process.argv[2].split(',').map(Number) : [...Array(N).keys()];
  for (const i of quais) { const s = await p.evaluate(c => window.__foto(c), foto(i)), n = String(i).padStart(2, '0');
    for (const [k, u] of [['c', s.img], ['a', s.matte], ['o', s.olhos]]) fs.writeFileSync(`${SAI}/${n}-${k}.png`, Buffer.from(u.split(',')[1], 'base64')); }
  console.log('ok', quais.length);
} finally { await b.close(); }
