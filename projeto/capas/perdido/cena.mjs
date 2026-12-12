// capas/perdido/cena.mjs <t> <saida.png> [intensidade] — quadro do curta (epperdido.html, servidor em :8751) com a brasa do cigarro acendendo o rosto, para a capa. Usado: 33.8 out/capa-perdido-cena.png 1.6
import { createRequire } from 'node:module'; import fs from 'node:fs';
const r = createRequire('C:/Projetos/manual-zomboid/node_modules/'); const { chromium } = r('playwright-core');
const [t, out, I = '2.2'] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', args: ['--ignore-gpu-blocklist', '--enable-gpu-rasterization'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://localhost:8751/epperdido.html'); await p.waitForFunction(() => window.__seek && window.__DUR, null, { timeout: 120000 });
await p.waitForTimeout(6000); await p.evaluate(async () => { await (window.__ready || 0); await Promise.all(window.__TILES || []); }); await p.waitForTimeout(2000);
const info = await p.evaluate(async ([t, I]) => {
  window.__seek(+t); await new Promise(r => setTimeout(r, 900));
  const E = await import('./engine.js'); const { THREE, S, scene, draw } = E;
  S.g.updateMatrixWorld(true); const h = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
  const cam = E.camP || E.cam; const dir = cam.position.clone().sub(h).setY(0).normalize();
  const brasa = new THREE.PointLight('#ff7a2a', +I, .75, 2); brasa.position.copy(h).addScaledVector(dir, .22).add(new THREE.Vector3(0, -.12, 0)); scene.add(brasa);
  const frio = new THREE.PointLight('#8fb0ff', .5, 1.6, 2); frio.position.copy(h).addScaledVector(dir, -.4).add(new THREE.Vector3(.5, .5, 0)); scene.add(frio);
  draw(); await new Promise(r => setTimeout(r, 300)); draw();
  return document.querySelector('canvas').toDataURL('image/png');
}, [t, I]);
fs.writeFileSync(out, Buffer.from(info.split(',')[1], 'base64')); if (errs.length) console.log(errs.slice(0, 5).join('\n')); await b.close();
