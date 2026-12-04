// mapa_catalogo.mjs <id> <saida.jpg> — mapa grande de um lugar (cenario.<fn>) para a aba Mapas da Central.
// Tira pedaços 1080x1920 com a câmera dos vídeos (catalogo.html?id=..&mapa=1), emenda com ffmpeg (tile) e grava
// <saida>.json com a conversão pixel -> mundo (para anotar clicando no mapa). Chamado por previas_catalogo.py.
import { createRequire } from 'node:module'; const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { spawnSync } from 'node:child_process';

const [id, out] = process.argv.slice(2);
const MAX = 6000;   // largura máx. do mapa final (px)
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: process.env.PZ_GPU ? ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] : ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto(pathToFileURL(path.resolve('catalogo.html')).href + '?id=' + encodeURIComponent(id) + '&mapa=1');
try { await p.waitForFunction(() => window.__done === true, null, { timeout: 120000 }); } catch { errs.push('timeout'); }
if (errs.length) { console.error(errs.join('\n')); await b.close(); process.exit(1); }

const m = await p.evaluate(() => window.__mapa());
const tmp = fs.mkdtempSync(path.join(path.dirname(path.resolve(out)), '.mapa-'));
let k = 0;
for (let j = 0; j < m.ny; j++) for (let i = 0; i < m.nx; i++) {
  const data = await p.evaluate(([a, c]) => { window.__pedaco(a, c); return document.querySelector('canvas').toDataURL('image/png'); }, [i, j]);
  fs.writeFileSync(path.join(tmp, `p_${String(k++).padStart(3, '0')}.png`), Buffer.from(data.split(',')[1], 'base64'));
}
await b.close();

const larg = m.nx * 1080, esc = Math.min(1, MAX / larg);
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, 'p_%03d.png'), '-vf', `tile=${m.nx}x${m.ny},scale=${Math.round(larg * esc)}:-2`, '-frames:v', '1', '-q:v', '4', path.resolve(out)], { encoding: 'utf8' });
fs.rmSync(tmp, { recursive: true, force: true });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
const meta = { id, largura: Math.round(larg * esc), altura: Math.round(m.ny * 1920 * esc), ppu: m.ppu * esc, O: m.O, R: m.R, U: m.U, D: m.D,
  nota: 'pixel (px, py) -> P = O + R*px/ppu - U*py/ppu; chão: P + D*t com t = -P.y/D.y. Lugar montado em (0,0): ladrilho (i, j) = mundo (x, z).' };
fs.writeFileSync(path.resolve(out).replace(/\.jpg$/, '.json'), JSON.stringify(meta));
console.log(`${id}: ${m.nx}x${m.ny} pedaços -> ${meta.largura}x${meta.altura}`);
