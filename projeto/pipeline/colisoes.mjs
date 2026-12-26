// Varre a página no tempo e lista onde o personagem atravessa objeto ou a câmera fica tapada (colisao.js). Sai com erro se achar.
// Uso (em projeto/, com source ferramentas/env.sh): node pipeline/colisoes.mjs pagina.html [passo_s=0.2] [saida.json]
// A página precisa de window.__pronto, window.__duration e window.__colide(t) -> { k, corpo: {objeto: [partes]}, camera: [] }.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const pagina = process.argv[2], passo = Number(process.argv[3] || .2), saida = process.argv[4];
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--use-angle=d3d11'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('PAGEERROR:', String(e).slice(0, 600)));
await p.goto(pathToFileURL(path.resolve(pagina)).href);
await p.waitForFunction(() => window.__pronto === true, null, { timeout: 180000 });
const fim = await p.evaluate(() => window.__duration);
const achados = new Map();
for (let t0 = 0; t0 < fim; t0 += passo * 100) {
  const lote = await p.evaluate(([de, ate, passo]) => { const s = []; for (let t = de; t < ate; t += passo) s.push({ t, ...window.__colide(t) }); return s; }, [t0, Math.min(fim, t0 + passo * 100), passo]);
  for (const x of lote) {
    const soma = (chave, partes) => { const a = achados.get(chave) || { k: x.k, o: chave.split('|')[1], partes: new Set(), n: 0, de: x.t, ate: x.t }; a.n++; a.ate = x.t; partes.forEach(q => a.partes.add(q)); achados.set(chave, a); };
    for (const [o, partes] of Object.entries(x.corpo)) soma(x.k + '|' + o, partes);
    for (const c of x.camera) soma(x.k + '|CÂMERA ' + c, ['câmera']);
  }
}
await b.close();
const lista = [...achados.values()].filter(a => a.n >= 2).sort((a, c) => a.k - c.k || c.n - a.n).map(a => ({ ...a, partes: [...a.partes] }));
for (const a of lista) console.log(`tomada ${String(a.k).padStart(3)}  ${a.de.toFixed(1).padStart(6)}–${a.ate.toFixed(1).padEnd(6)} ×${String(a.n).padEnd(3)} ${a.o}  [${a.partes.join(', ')}]`);
console.log(lista.length ? `COLISÃO: ${lista.length} achado(s)` : 'sem colisão');
if (saida) fs.writeFileSync(saida, JSON.stringify(lista, null, 1));
process.exit(lista.length ? 1 : 0);
