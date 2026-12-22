// mapa_catalogo.mjs <id> <saida.jpg> — mapa grande de um lugar (cenario.<fn>) para a aba Mapas da Central.
// Tira pedaços 1080x1920 com a câmera dos vídeos (catalogo.html?id=..&mapa=1), emenda com ffmpeg (tile) e grava
// <saida>.json com a conversão pixel -> mundo (para anotar clicando no mapa). Chamado por previas_catalogo.py.
import { createRequire } from 'node:module'; const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { spawnSync } from 'node:child_process';

const [id, out] = process.argv.slice(2);
const MAX = 6000;   // largura máx. do mapa final (px)
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: process.env.PZ_GPU ? ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--enable-gpu-rasterization'] : ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto(pathToFileURL(path.resolve('catalogo.html')).href + '?id=' + encodeURIComponent(id) + '&mapa=1');
try { await p.waitForFunction(() => window.__done === true, null, { timeout: 120000 }); } catch { errs.push('timeout'); }
if (errs.length) { console.error(errs.join('\n')); await b.close(); process.exit(1); }

const m = await p.evaluate(() => window.__mapa());
const tmp = fs.mkdtempSync(path.join(path.dirname(path.resolve(out)), '.mapa-'));
// luz do ambiente (10/12): cada pedaço sai em 3 versões — como hoje (= sol alto), sol baixo e noite (catalogo.js window.__luz)
const LUZES = ['', 'solBaixo', 'noite'];
let k = 0;
for (let j = 0; j < m.ny; j++) for (let i = 0; i < m.nx; i++) {
  for (const l of LUZES) {
    const data = await p.evaluate(([a, c, l]) => { window.__luz(l || null); window.__pedaco(a, c); return document.querySelector('canvas').toDataURL('image/png'); }, [i, j, l]);
    fs.writeFileSync(path.join(tmp, `p${l}_${String(k).padStart(3, '0')}.png`), Buffer.from(data.split(',')[1], 'base64'));
  }
  k++;
}
await b.close();

// emenda inteira, acha a área com conteúdo (cropdetect: corta o fundo vazio) e só então reduz
const inteiro = path.join(tmp, 'inteiro.png');
let r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, 'p_%03d.png'), '-vf', `tile=${m.nx}x${m.ny}`, '-frames:v', '1', inteiro], { encoding: 'utf8' });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
const det = spawnSync('ffmpeg', ['-i', inteiro, '-vf', 'cropdetect=limit=0.08:round=2:reset=0:skip=0', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const cs = [...det.matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)].pop();
const [cw, ch, cx, cy] = cs ? cs.slice(1).map(Number) : [m.nx * 1080, m.ny * 1920, 0, 0];
const pad = 300, x0 = Math.max(0, cx - pad), y0 = Math.max(0, cy - pad);
const larg = Math.min(m.nx * 1080 - x0, cw + 2 * pad), alt = Math.min(m.ny * 1920 - y0, ch + 2 * pad), esc = Math.min(1, MAX / larg);
r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', inteiro, '-vf', `crop=${larg}:${alt}:${x0}:${y0},scale=${Math.round(larg * esc)}:-2`, '-q:v', '4', path.resolve(out)], { encoding: 'utf8' });
for (const l of LUZES.filter(Boolean)) {   // mesmas emenda e recorte do principal (o vazio é achado só nele: à noite tudo é escuro)
  if (r.status !== 0) break; const int2 = path.join(tmp, `inteiro${l}.png`);
  r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, `p${l}_%03d.png`), '-vf', `tile=${m.nx}x${m.ny}`, '-frames:v', '1', int2], { encoding: 'utf8' });
  if (r.status === 0) r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', int2, '-vf', `crop=${larg}:${alt}:${x0}:${y0},scale=${Math.round(larg * esc)}:-2`, '-q:v', '4', path.resolve(out).replace(/\.jpg$/, `@${l}.jpg`)], { encoding: 'utf8' });
}
fs.rmSync(tmp, { recursive: true, force: true });
if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
// origem do recorte: O anda x0 px para a direita e y0 px para baixo
const O = m.O.map((o, k) => o + m.R[k] * x0 / m.ppu - m.U[k] * y0 / m.ppu);
const meta = { id, largura: Math.round(larg * esc), altura: Math.round(alt * esc / 2) * 2, ppu: m.ppu * esc, O, R: m.R, U: m.U, D: m.D,
  nota: 'pixel (px, py) -> P = O + R*px/ppu - U*py/ppu; chão: P + D*t com t = -P.y/D.y. Lugar montado em (0,0): ladrilho (i, j) = mundo (x, z).' };
fs.writeFileSync(path.resolve(out).replace(/\.jpg$/, '.json'), JSON.stringify(meta));
console.log(`${id}: ${m.nx}x${m.ny} pedaços -> ${meta.largura}x${meta.altura}`);
