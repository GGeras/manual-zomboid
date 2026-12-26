// Camadas 3D extras para as miniaturas v2 e a abertura do story: zumbis do jogo (um por recorte), o personagem com a cesta
// assustado e o repolho fresco × podre. A partir de projeto/:  node capas/longo-comida/horda.mjs  → out/longo/capa/h-*.png
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const AQUI = 'capas/longo-comida', CAM = 'out/longo/capa', T = JSON.parse(fs.readFileSync(`${AQUI}/tomadas.json`, 'utf8'));
const LUZ = T.g1.zumbi.luzes, base = { hora: 11, mundo: false, matte: true };
const zumbi = (i, ry, clip, quadro, cabeca, cam) => ({ ...base, zumbiAssunto: true, luzes: LUZ, zumbis: [{ i, pos: [22, 24], ry, clip, quadro, cabeca }], cam: cam || { olho: [22, 1.3, 27.3], alvo: [22, 1.0, 24], fov: 38 } });
const fotos = {
  z0: zumbi(0, -0.25, 'z_walk', 4, 0.45), z1: zumbi(1, 0.3, 'z_walk', 14, 0.4), z2: zumbi(2, -0.1, 'z_idle', 20, 0.45), z3: zumbi(3, 0.2, 'z_walk', 9, 0.45),
  z4: zumbi(4, -0.35, 'z_walk', 19, 0.4), z5: zumbi(5, 0.1, 'z_idle', 4, 0.42), z6: zumbi(6, -0.2, 'z_walk', 24, 0.45),
  cara: zumbi(3, 0.05, 'z_idle', 8, 1.05, { olho: [22, 1.52, 25.45], alvo: [22, 1.55, 24], fov: 30 }),
  cara0: zumbi(0, -0.3, 'z_idle', 8, 0.95, { olho: [22, 1.5, 25.45], alvo: [22, 1.52, 24], fov: 30 }), cara1: zumbi(1, 0.2, 'z_walk', 9, 0.9, { olho: [22, 1.45, 25.45], alvo: [22, 1.47, 24], fov: 30 }), cara2: zumbi(2, -0.25, 'z_walk', 14, 0.9, { olho: [22, 1.52, 25.45], alvo: [22, 1.54, 24], fov: 30 }),
  heroi: { ...T.c2.assunto, ator: { ...T.c2.assunto.ator, expressao: 'surpresa', cabeca: 0.05, susto: { olharX: 0, olharY: 0.15, nariz: 0.6 } } },
};
for (const [nome, n] of [['fresco', 'cabbage_ground'], ['podre', 'cabbage_groundrotten']])
  fotos[nome] = { ...base, luzes: T.g1.assunto.luzes, itens: [{ n, lado: 0.6, pos: [22, 1.4, 24], rot: [0.3, -0.5, 0.05] }], cam: { olho: [22, 1.62, 25.6], alvo: [22, 1.4, 24], fov: 30 } };
fs.mkdirSync(CAM, { recursive: true });
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--use-angle=d3d11'] });
const msgs = [];
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', e => msgs.push(String(e).slice(0, 300))); p.on('console', m => { if (/capa:/.test(m.text())) msgs.push(m.text().slice(0, 200)); });
  await p.goto(pathToFileURL(path.resolve(`${AQUI}/cena.html`)).href); await p.waitForFunction(() => window.__pronto === true, null, { timeout: 150000 });
  const so = process.argv[2] ? process.argv[2].split(',') : null;
  for (const [nome, cfg] of Object.entries(fotos).filter(([n]) => !so || so.includes(n))) { const s = await p.evaluate(c => window.__foto(c), cfg);
    fs.writeFileSync(`${CAM}/h-${nome}.png`, Buffer.from(s.img.split(',')[1], 'base64')); fs.writeFileSync(`${CAM}/h-${nome}-a.png`, Buffer.from(s.matte.split(',')[1], 'base64')); console.log('ok', nome); }
} finally { if (msgs.length) console.log(msgs.slice(0, 8).join('\n')); await b.close(); }
