// saltos.mjs — R30 (19/12, revisão total do EP58): acha troca de animação sem ponte (pose que pula num quadro).
// Uso, na pasta projeto/:  node pipeline/saltos.mjs NN [t0 t1]   (segundos do vídeo, com a abertura; padrão: o vídeo todo)
// Para cada quadro mede quanto cabeça e mãos andam EM VOLTA DA PELVE (a pose, sem o deslocamento do corpo) e quanto a pelve anda.
// Lista os saltos de pose acima de 5 cm num quadro que não são corte de tomada. Movimento rápido de verdade (martelada, virar página,
// aceno) aparece como 3+ quadros seguidos de valor parecido; salto de troca seca aparece como 1 quadro isolado, bem acima dos vizinhos.
import { createRequire } from 'node:module'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [ep, a0, a1] = process.argv.slice(2); if (!ep) { console.log('uso: node pipeline/saltos.mjs NN [t0 t1]'); process.exit(1); }
const b = await chromium.launch({ executablePath: process.env.PZ_CHROME, args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERRO na página:', String(e)));
await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
await p.evaluate(async () => { if (window.__ready) await window.__ready; });
const r = await p.evaluate(async ([a0, a1]) => { const E = await import('./engine.js'), EP = window.EP, off = EP.OFF || 0;
  const cortes = (EP.T || []).map(t => t + off), t0 = a0 != null ? +a0 : off, t1 = a1 != null ? +a1 : (EP.END || 60), res = [];
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  for (let k = Math.round(t0 * 30); k <= Math.round(t1 * 30); k++) { await window.__seek(k / 30); let h = null;
    // 20/12: o personagem (E.S) primeiro; antes pegava o 1º esqueleto da cena, que podia ser um zumbi
    const acha = raiz => raiz && raiz.traverse(o => { if (!h && o.isSkinnedMesh && vis(o) && o.skeleton.bones.some(x => x.name === 'Bip01_Head')) h = o; });
    acha(E.S && E.S.g); if (!h) acha(E.scene);
    if (!h) { res.push(null); continue; } h.updateMatrixWorld(true); const B = {}; h.skeleton.bones.forEach(x => { B[x.name] = x; });
    const g = n => { const m = B[n].matrixWorld.elements; return [m[12], m[13], m[14]]; };
    res.push({ t: k / 30, c: [g('Bip01_Head'), g('Bip01_L_Hand'), g('Bip01_R_Hand')], p: g('Bip01_Pelvis') }); }
  return { res, cortes }; }, [a0, a1]);
const d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) * 100, rel = (q, i) => q.c[i].map((v, j) => v - q.p[j]);
const L = []; for (let i = 1; i < r.res.length; i++) { const u = r.res[i - 1], v = r.res[i]; if (!u || !v) continue;
  if (r.cortes.some(c => v.t > c - .2 && v.t < c + .1)) continue;   // a troca de tomada cai até ~0,1 s antes do T do cfg; o 1º quadro depois do corte não tem vizinho comparável
  L.push({ t: v.t, pose: Math.max(...[0, 1, 2].map(k => d(rel(v, k), rel(u, k)))), corpo: d(v.p, u.p) }); }
const isolado = L.filter((x, i) => x.pose > 5 && x.pose > 2 * Math.max(L[i - 1]?.pose || 0, L[i + 1]?.pose || 0));
console.log(`quadros ${L.length} · pose média ${(L.reduce((s, x) => s + x.pose, 0) / L.length).toFixed(2)} cm/quadro`);
console.log(isolado.length ? 'SALTOS (pose > 5 cm num quadro isolado, fora de corte):\n' + isolado.map(x => `  ${x.t.toFixed(2)} s · pose ${x.pose.toFixed(1)} cm · corpo ${x.corpo.toFixed(1)} cm`).join('\n') : 'sem saltos de pose');
await b.close();
if (isolado.length) process.exitCode = 1;   // portões (20/12): salto de pose reprova (ferramentas/revisar.py)
