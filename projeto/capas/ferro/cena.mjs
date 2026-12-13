// capas/ferro/cena.mjs <saida-base> <t1> [t2 ...] — quadros do curta "Ferro-velho" (epferro.html, servidor do projeto; PZ_URL se não for :8761) em 1080x1920, para a capa.
// Saída: <saida-base>-<t>.png. Usado: out/capa-ferro-cena 47.9 62.5
import { createRequire } from 'node:module'; import fs from 'node:fs';
const r = createRequire('C:/Projetos/manual-zomboid/node_modules/'); const { chromium } = r('playwright-core');
const [out, ...ts] = process.argv.slice(2); const URL = process.env.PZ_URL || 'http://localhost:8761';
const b = await chromium.launch({ channel: 'chrome', args: ['--ignore-gpu-blocklist', '--enable-gpu-rasterization'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto(URL + '/epferro.html?capa=' + Date.now()); await p.waitForFunction(() => window.__seek && window.__DUR, null, { timeout: 120000 });
await p.waitForTimeout(6000); await p.evaluate(async () => { await (window.__ready || 0); await Promise.all(window.__TILES || []); }); await p.waitForTimeout(2000);
for (const t of ts) {
  const png = await p.evaluate(async t => {
    window.__seek(+t); await new Promise(r => setTimeout(r, 1200));
    const E = await import('./engine.js'); E.draw(); await new Promise(r => setTimeout(r, 300)); E.draw();
    const { THREE, S } = E; S.g.updateMatrixWorld(true); const cam = E.camP || E.cam;
    const h = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()).project(cam);   // onde a cabeça dele cai na tela (px)
    return [document.querySelector('canvas').toDataURL('image/png'), Math.round((h.x + 1) * 540), Math.round((1 - h.y) * 960)];
  }, t);
  fs.writeFileSync(`${out}-${t}.png`, Buffer.from(png[0].split(',')[1], 'base64')); console.log('ok', t, 'cabeça em', png[1], png[2]);
}
if (errs.length) console.log(errs.slice(0, 5).join('\n')); await b.close();
