// capa1p.mjs <saida.png> — capa em 1ª pessoa (estilo aprovado pelo Jose, 10/12): cena do epdiario.html recomposta e capturada em 1080x1920
// (máximo do Reels; acima disso não serve). Precisa do servidor do projeto (PZ_URL, padrão http://localhost:8765) e, numa worktree sem node_modules, de NODE_PATH.
import { createRequire } from 'node:module'; import fs from 'node:fs';
const r = createRequire(import.meta.url);
const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [out] = process.argv.slice(2);
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto((process.env.PZ_URL || 'http://localhost:8765') + '/epdiario.html?capa=1');
await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 120000 });
await p.waitForTimeout(6000); await p.evaluate(async () => { await (window.__ready || 0); await Promise.all(window.__TILES || []); }); await p.waitForTimeout(3000);
const data = await p.evaluate(async () => {
  window.__seek(18.4); await new Promise(r => setTimeout(r, 1500));
  const E = await import('./engine.js'); const { THREE, S, Z, pose, PZ, livre, draw, scene, camP } = E; const V = (a, b, c) => new THREE.Vector3(a, b, c);
  const CANTO0 = V(S.g.position.x, 0, S.g.position.z), d = V(-.647, 0, .745).normalize(), side = V(d.z, 0, -d.x);
  const p = CANTO0.clone().addScaledVector(d, 1.0), ry = Math.atan2(d.x, d.z);
  pose(S, { x: p.x, z: p.z, ry, clip: ['s_idle', 0, true, ['s_read', 24, true]] }); PZ.apoiar(S, 0);
  S.pz.bones.Bip01_Prop2.traverse(c => { if (c !== S.pz.bones.Bip01_Prop2 && c.type === 'Group') c.visible = true; }); PZ.sync(S);
  [[1.45, .15, 'z_lunge', 14], [2.2, -.6, 'z_walk', 30], [3.4, 1.3, 'z_walk3', 50]].forEach(([rr, s, c, f], i) => { const x = p.x + d.x * rr + side.x * s, z = p.z + d.z * rr + side.z * s;
    pose(Z[i], { x, z, ry: Math.atan2(p.x - x, p.z - z), clip: [c, f, true] }); PZ.apoiar(Z[i], 0); Z[i].g.visible = true; });
  Z[3].g.visible = false;
  S.g.updateMatrixWorld(true); const hp = S.pz.bones.Bip01_Head.getWorldPosition(V(0, 0, 0));
  const eye = hp.clone().add(V(0, .1, 0)).addScaledVector(d, .02); const tgt = eye.clone().addScaledVector(d, 3); tgt.y = -.1;
  camP.near = .2; livre(eye, tgt, 92);
  let LZ; scene.traverse(x => { if (x.isPointLight && x.color.getHexString() === 'ff7a1e') LZ = x; }); LZ.intensity = 1.1;
  const LUA = new THREE.PointLight('#7f9cd8', 1.1, 9, 1.2); scene.add(LUA); LUA.position.copy(CANTO0).addScaledVector(d, 5.2).add(V(0, 1.9, 0));
  draw(); await Promise.all(window.__TILES || []); await new Promise(r => setTimeout(r, 2500)); draw(); return document.querySelector('canvas').toDataURL('image/png'); });
fs.writeFileSync(out, Buffer.from(data.split(',')[1], 'base64'));
if (errs.length) console.log(errs.join('\n'));
await b.close();
