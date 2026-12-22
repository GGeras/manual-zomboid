// impressao.mjs — impressão digital de cada quadro de uma página (22/12): node pipeline/impressao.mjs pagina.html saida.json [--fps 15]
// Percorre o vídeo SEM desenhar e grava um número por quadro (impressao.js). O render_par.py compara com o que já renderizou e refaz só o que
// mudou. Vale para episódio de dicas, curta/história 3D e qualquer página com window.__seek no motor (engine.js). Sai 1 se a página não serve.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import crypto from 'node:crypto';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import { fonte } from './fonte.mjs';
const [html, saida] = process.argv.slice(2), a = process.argv.indexOf('--fps'), fps = a > 0 ? +process.argv[a + 1] : 15, T0 = Date.now(), FT = fonte(html);
// já calculada com os mesmos arquivos? (a revisão grava a dela em out/Video NN/impressao.json; aqui fica uma por página e fps)
const guarda = path.join('out', '.impressoes', `${path.basename(html, '.html')}-${fps}.json`); fs.mkdirSync(path.dirname(guarda), { recursive: true });
try { const g = JSON.parse(fs.readFileSync(guarda, 'utf8')); if (g.fonte === FT) { fs.copyFileSync(guarda, saida); console.log(`impressão: ${g.quadros.length} quadros a ${fps} fps (guardada: nenhum arquivo mudou)`); process.exit(0); } } catch { }
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
try { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(pathToFileURL(path.resolve(html)).href); await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 }); await p.evaluate(async () => { await document.fonts.ready; if (window.__ready) await window.__ready; });
  const dur = await p.evaluate(() => window.__duration || window.__DUR), n = Math.round(dur * fps), q = [];
  const imps = await p.evaluate(async () => { const I = await import('./impressao.js'), E = await import('./engine.js'); window.__IMP = { impressao: I.cria(E.THREE, E.scene, [E.cam, E.camP]), arquivos: I.arquivos }; window.__SEMDESENHO = true; await window.__seek(0); return true; });
  for (let k = 0; k < n && imps; k += 60) q.push(...await p.evaluate(async ([k0, k1, fps]) => { const o = []; for (let k = k0; k < k1; k++) { await window.__seek(k / fps); o.push(window.__IMP.impressao()); } return o; }, [k, Math.min(n, k + 60), fps]));
  // conteúdo dos arquivos de imagem usados (o número do quadro só leva o nome deles)
  const arqs = await p.evaluate(() => window.__IMP.arquivos()), h = crypto.createHash('sha1');
  for (const u of arqs.sort()) { let f = u; try { f = decodeURIComponent(new URL(u).pathname).replace(/^\/([A-Za-z]:)/, '$1'); h.update(path.basename(f)); h.update(fs.readFileSync(f)); } catch { h.update(u); } }
  fs.writeFileSync(saida, JSON.stringify({ fonte: FT, fps, dur, cortes: await p.evaluate(() => window.__CUTS || []), imagens: h.digest('hex'), quadros: q }));
  fs.copyFileSync(saida, guarda);
  console.log(`impressão: ${n} quadros a ${fps} fps, ${arqs.length} imagens, ${((Date.now() - T0) / 1000).toFixed(0)} s`);
} catch (e) { console.log('impressão não calculada (render completo): ' + String(e).slice(0, 200)); process.exitCode = 1; }
await b.close();
