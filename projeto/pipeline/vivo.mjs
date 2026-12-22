// vivo.mjs (22/12, "não um mundo parado artificial") — quanto do MUNDO se mexe em cada trecho do episódio, sem contar o personagem, a tela e a câmera.
// Uso, na pasta projeto/:  node pipeline/vivo.mjs NN [--json] [--mundo]        (~1 min; NN com zero à esquerda se for o caso)
// Como: a cada ~2 s compara o quadro f com f+10 vistos pela MESMA câmera e sem o personagem (e o que ele tem na mão); divide a imagem em 12 × 20 casas
// e conta as casas com movimento. A luz da hora muda devagar e não conta (limite de 6 níveis de cor em ≥ 3% dos pixels da casa).
// Portão MUNDO PARADO (P33): tomada com média < 3% = ERRO no EP ≥ 63 em exterior; AVISO em interior e nos EPs antigos. Exceção: `aceitos` do ep.json
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')); const nn = process.argv[2], json = process.argv.includes('--json'), MIN = 3, FX = (process.env.PZ_FAIXAS || '').split(',').filter(Boolean).map(x => x.split('-').map(Number));
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.error('ERRO', String(e).slice(0, 200)));
if (process.argv.includes('--mundo')) await p.addInitScript(() => { let e; Object.defineProperty(window, 'EP', { get: () => e, set: v => { e = v; e.mundo ??= true; }, configurable: true }); });   // experimenta o mundo.js num EP antigo
await p.goto(pathToFileURL(path.resolve(`ep${nn}.html`)).href + (process.env.PZ_QS || '')); await p.waitForFunction(() => window.__seek && window.__CUTS, null, { timeout: 60000 }); await p.evaluate(async () => { if (window.__ready) await window.__ready; });
const R = await p.evaluate(async FX => { const E = await import('./engine.js'), { cam, S } = E, tela = document.querySelector("canvas#c3, canvas#three") || [...document.querySelectorAll("canvas")].sort((a, b) => b.width * b.height - a.width * a.height)[0], W = 120, H = 200, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true });
  const foto = () => { const v = S.g.visible; S.g.visible = false; E.draw(); x.drawImage(tela, 0, 0, W, H); S.g.visible = v; return x.getImageData(0, 0, W, H).data.slice(); };
  const C = [...window.__CUTS, Math.round(window.__DUR * 30)], out = [];
  for (let k = 0; k < C.length - 1; k++) { const a = Math.max(C[k], window.__INTRO ? window.__INTRO + 20 : 0), z = C[k + 1] - 12, n = Math.max(1, Math.round((z - a) / 60));
    for (let i = 0; i < n; i++) { const f = Math.round(a + (z - a) * (i + .5) / n); if (z <= a || (FX.length && !FX.some(([p, q]) => f / 30 >= p && f / 30 <= q))) continue; await window.__seek(f / 30); cam.updateMatrixWorld(true); const m = cam.matrixWorld.clone(), pr = cam.projectionMatrix.clone(), A = foto();
      await window.__seek((f + 10) / 30); const au = cam.matrixAutoUpdate, pu = cam.matrixWorldAutoUpdate; cam.matrixAutoUpdate = false; cam.matrixWorldAutoUpdate = false; cam.matrixWorld.copy(m); cam.matrixWorldInverse.copy(m).invert(); cam.projectionMatrix.copy(pr); const B = foto();
      cam.matrixAutoUpdate = au; cam.matrixWorldAutoUpdate = pu; cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
      let viva = 0; for (let cy = 0; cy < 20; cy++) for (let cx = 0; cx < 12; cx++) { let m2 = 0; for (let yy = 0; yy < 10; yy++) for (let xx = 0; xx < 10; xx++) { const q = ((cy * 10 + yy) * W + cx * 10 + xx) * 4; if (Math.abs(A[q] - B[q]) + Math.abs(A[q + 1] - B[q + 1]) + Math.abs(A[q + 2] - B[q + 2]) > 18) m2++; } if (m2 >= 3) viva++; }
      out.push({ T: k, f, s: +(f / 30).toFixed(1), vivo: +(viva / 2.4).toFixed(1) }); } } return out; }, FX); await b.close();
if (json) { console.log(JSON.stringify(R)); process.exit(0); }
const T = {}; R.forEach(r => (T[r.T] ??= []).push(r)); for (const k in T) console.log(`T${k}  vivo% ` + T[k].map(r => `${r.s}s:${r.vivo}`).join('  '));
const le = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')); } catch { return {}; } }, ACE = le(`ep${nn}.ep.json`).aceitos || [], TD = [le(`ep${nn}.tomadas.json`).tomadas || []].flat(); let nE = 0;
for (const k in T) { const m = T[k].reduce((a, r) => a + r.vivo, 0) / T[k].length; if (m >= MIN) continue; const d = TD[k] || {}, t = T[k][0].s, dentro = /interior|dentro|cômodo|sala|quarto|cozinha|garagem/i.test([d.lugar, d.luz].map(x => JSON.stringify(x || '')).join(' '));
  const msg = `MUNDO PARADO (P33): ${m.toFixed(1)}% do quadro se mexe em volta dele (mínimo ${MIN}%): vento, água, bicho, gente ou zumbi ao fundo${dentro ? ' (interior: cortina, chuva na janela, fogo, sombra)' : ''}`;
  const ac = ACE.find(([a, b, ini]) => (a == null || t >= a - .05) && (b == null || t <= b + .05) && msg.startsWith(ini)), nv = ac ? 'ACEITO' : +nn >= 63 && !dentro ? 'ERRO' : 'AVISO'; if (nv === 'ERRO') nE++;
  console.log(`${nv.padEnd(6)} ${t.toFixed(2)} s · ${msg}${ac ? `  [aceito: ${ac[3]}]` : ''} — cena ${k}`); }
console.log(`EP${nn}: média ${(R.reduce((a, r) => a + r.vivo, 0) / Math.max(1, R.length)).toFixed(1)}% do quadro vivo\nPORTÕES do mundo vivo: ${nE} erro(s)`); if (nE) process.exitCode = 1;
