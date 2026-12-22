// medir_emendas.mjs (22/12) — mede a fluidez do laboratório ep900 (emendas mais comuns do kit), do jeito novo (fluido.js) e do antigo.
// Uso, na pasta projeto/:  node pipeline/medir_emendas.mjs [--folha pasta]     (~1 min; --folha grava quadros para olhar)
// Por tomada: tranco = maior aceleração (cm/quadro²) de mão, pé, cabeça e pelve no mundo; médio p95; escorrega = pé de apoio (cm/quadro, p95 e máximo);
// parado = % de quadros em que mãos e cabeça quase não se mexem (< 0,15 cm). Sai com 1 se o novo for pior que o antigo no tranco ou no pé.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')); const iF = process.argv.indexOf('--folha'), FOLHA = iF > 0 ? process.argv[iF + 1] : null;
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
const roda = async v => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const msg = new Set(); p.on('pageerror', e => msg.add('ERRO ' + e)); p.on('console', m => { if (/KIT|rror/.test(m.text())) msg.add(m.text().slice(0, 200)); });
  await p.goto(pathToFileURL(path.resolve('ep900.html')).href + '?fluido=' + v); await p.waitForFunction(() => typeof window.__seek === 'function' && window.__CUTS, null, { timeout: 25000 }).catch(e => { console.log([...msg]); throw e; }); await p.evaluate(async () => { if (window.__ready) await window.__ready; });
  const r = await p.evaluate(async () => { const E = await import('./engine.js'), PZ = E.PZ, C = window.__CUTS, fim = Math.round(window.__DUR * 30), out = [], O = ['Pelvis', 'Head', 'L_Hand', 'R_Hand', 'L_Toe0', 'R_Toe0']; window.__SEMDESENHO = true;
    for (let k = 0; k < C.length; k++) { const Q = []; for (let f = C[k]; f < (C[k + 1] ?? fim); f++) { await window.__seek(f / 30); E.S.g.updateMatrixWorld(true); Q.push({ c: (window.__tomada && window.__tomada.clipes || []).join('+'), p: O.map(o => { const m = E.S.pz.bones['Bip01_' + o].matrixWorld.elements; return [m[12], m[13], m[14]]; }) }); } out.push(Q); }
    window.__SEMDESENHO = false; return out; });
  if (FOLHA) { fs.mkdirSync(FOLHA, { recursive: true }); const cuts = await p.evaluate(() => [...window.__CUTS, Math.round(window.__DUR * 30)]);
    for (let k = 0; k < cuts.length - 1; k++) for (let i = 0; i < 10; i++) { const f = Math.round(cuts[k] + (cuts[k + 1] - cuts[k] - 1) * (i + .5) / 10); await p.evaluate(t => window.__seek(t), f / 30); await p.screenshot({ path: path.join(FOLHA, `v${v}_t${k}_${i}.jpg`), type: 'jpeg', quality: 70, clip: { x: 40, y: 460, width: 1000, height: 1000 } }); } }
  await p.close(); return { r, msg: [...msg] }; };
const [N, A] = await Promise.all([roda(1), roda(0)]); await b.close();
const d = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) * 100, pct = (L, q) => { const s = [...L].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * q))] : 0; };
const mede = Q => { const ac = [], esc = []; let par = 0, mx = 0, onde = 0; for (let i = 1; i < Q.length; i++) { const P = Q[i].p, a = Q[i - 1].p;
    if (i < Q.length - 1) { const n = Q[i + 1].p; let m = 0; P.forEach((x, o) => { m = Math.max(m, d([2 * x[0] - a[o][0], 2 * x[1] - a[o][1], 2 * x[2] - a[o][2]], n[o])); }); ac.push(m); if (m > mx) { mx = m; onde = i; } }
    const L = P[4][1] <= P[5][1] ? 4 : 5; if (a[L][1] <= Math.min(a[4][1], a[5][1]) + .005) esc.push(Math.hypot(P[L][0] - a[L][0], P[L][2] - a[L][2]) * 100);
    if ([1, 2, 3].every(o => d(P[o], a[o]) < .15)) par++; }
  return { tranco: +mx.toFixed(1), onde, clip: Q[onde].c, p95: +pct(ac, .95).toFixed(1), pe95: +pct(esc, .95).toFixed(1), peMax: +Math.max(...esc).toFixed(1), parado: Math.round(par / Q.length * 100) }; };
let pior = 0; const TXT = ['anda e para', 'corre e para', 'senta e levanta', 'parado no frio', 'anda comendo', 'taco: corre, para, golpe', 'caído, levanta'];
N.r.forEach((Q, k) => { const n = mede(Q), a = mede(A.r[k]); console.log(`T${k} ${TXT[k] || ''}\n   antes  ${JSON.stringify(a)}\n   depois ${JSON.stringify(n)}`); if (n.p95 > Math.max(4, a.p95 * 1.15 + .3) || n.pe95 > Math.max(2, a.pe95 * 1.15 + .3)) { pior = 1; console.log('   PIOR'); }
  let u = ''; const seq = []; Q.forEach((q, i) => { if (q.c !== u) { seq.push(i + ':' + q.c); u = q.c; } }); console.log('   trechos', seq.join('  ')); });
console.log('avisos novo:', N.msg, '\navisos antigo:', A.msg); process.exit(pior);
