// sons_cena.mjs — som pela cena (20/12, linha K da prevenção): os sons de ação saem do quadro do evento, não de tempo fixo no ep.json.
// A cena chama som(id, { causa, db }) no quadro em que a coisa acontece (projeto/tomada.js); o kit guarda em window.__SONS
// (chave `${T}:${id}:${quadro}` → { id, t (s no vídeo, já com OFF), db, causa, T }). Este script percorre TODOS os quadros do vídeo
// (sem desenhar, se o motor tiver window.__SEMDESENHO) e grava a lista. Com EP.sfxDaCena (ou "sfxDaCena": true no ep.json) o
// build.py roda isto antes da mixagem e usa estes sons no lugar dos sfx de ação do ep.json (ambiente, música e volumes continuam lá).
// Uso, na pasta projeto/:  node pipeline/sons_cena.mjs NN
// Saída: out/Video NN - Nome/sons.json = [{ id, t, db, causa, T }, ...] em ordem de tempo. Sem window.__SONS (kit ainda sem som()):
// grava lista vazia e avisa (o build cai para os sfx do ep.json). Código 1 = a página não abriu (o build também cai para o ep.json).
import { createRequire } from 'node:module';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import { fonte } from './fonte.mjs'; import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
const [ep] = process.argv.slice(2); if (!ep) { console.error('uso: node pipeline/sons_cena.mjs NN'); process.exit(1); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(root);
const man = JSON.parse(fs.readFileSync(`ep${ep}.ep.json`, 'utf8')); const OUT = path.join('out', `Video ${ep} - ${man.nome}`); fs.mkdirSync(OUT, { recursive: true });
const FT = fonte(`ep${ep}.html`), saida = path.join(OUT, 'sons.json'); const T0 = Date.now();
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
const errs = [], kit = [];
try {
  // tela pequena: só lê estado; o tamanho não muda os tempos (sons dependem do quadro, não do desenho)
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { const s = m.text(); if (s.startsWith('KIT:')) kit.push(s); });
  await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
  await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
  await p.evaluate(async () => { if (window.__ready) await window.__ready; });
  const r = await p.evaluate(async TODOS => { const E = window.EP, OFF = E.OFF ?? 0.3;
    const F = window.__F || E.T.map(t => Math.round((t + OFF) * 30)), DUR = window.__DUR || (Math.round((E.END + OFF) * 30) + (E.cauda ?? 24)) / 30;
    window.__SEMDESENHO = true;   // engine.js pula o renderer.render (só estado); motor sem a flag desenha normal, só mais lento
    const FIM = Math.round(DUR * 30); await window.__seek(.25 / 30);
    const I0 = await import('./impressao.js').catch(() => null), E0 = await import('./engine.js').catch(() => null), IMP = I0 && E0 && E0.scene ? { impressao: I0.cria(E0.THREE, E0.scene, [E0.cam, E0.camP]), arquivos: I0.arquivos } : null, imp = [];   // 22/12: impressão digital de cada quadro, na mesma passada
    if (!window.__SONS && !IMP) { window.__SEMDESENHO = false; return { tem: false, sons: [], quadros: 0, F: F.length }; }   // kit sem som(): nem percorre
    if (window.__SONS) for (const k in window.__SONS) delete window.__SONS[k];   // o 1º __seek do carregamento não conta
    for (let q = 0; q <= FIM; q++) { await window.__seek(q / 30);   // instante exato do render (a impressão tem de ser a mesma do impressao.mjs)
      if (IMP && (q % 2 === 0 || TODOS)) try { imp.push(IMP.impressao()); } catch (e) { imp.push('x' + q); } }   // +¼ de quadro: cai no quadro q com floor ou round (igual ao quadros_tomadas.mjs)
    window.__SEMDESENHO = false;
    const S = window.__SONS; return { tem: !!S, sons: S ? Object.values(S) : [], quadros: FIM + 1, F: F.length, imp, arqs: IMP ? IMP.arquivos() : [], cuts: window.__CUTS || [], dur: DUR }; }, process.env.PZ_IMPRESSAO === '30');
  const L = r.sons.map(s => ({ id: s.id, t: +(+s.t).toFixed(3), db: s.db ?? -18, causa: s.causa ?? null, T: s.T ?? null, ...(s.o ? { o: s.o } : {}) }))
    .filter(s => s.id && Number.isFinite(s.t)).sort((a, b) => a.t - b.t);
  fs.writeFileSync(saida, JSON.stringify(L, null, 1));
  if (r.imp && r.imp.length) { const h = crypto.createHash('sha1'), fps = process.env.PZ_IMPRESSAO === '30' ? 30 : 15, n = Math.round(r.dur * fps);
    for (const u of r.arqs.sort()) { let f = u; try { f = decodeURIComponent(new URL(u).pathname).replace(/^\/([A-Za-z]:)/, '$1'); h.update(path.basename(f)); h.update(fs.readFileSync(f)); } catch { h.update(u); } }
    const d = JSON.stringify({ fonte: FT, fps, dur: r.dur, cortes: r.cuts, imagens: h.digest('hex'), quadros: r.imp.slice(0, n) }); fs.writeFileSync(path.join(OUT, 'impressao.json'), d);
    fs.mkdirSync('out/.impressoes', { recursive: true }); fs.writeFileSync(`out/.impressoes/ep${ep}-${fps}.json`, d); }
  console.log(`sons da cena: ${L.length} em ${r.quadros} quadros (${r.F} tomadas), ${((Date.now() - T0) / 1000).toFixed(0)} s -> ${saida}`);
  if (!r.tem) console.log('AVISO: a página não tem window.__SONS (kit sem som()): sons.json vazio; o build usa os sfx do ep.json');
  else if (!L.length) console.log('AVISO: window.__SONS existe mas nenhum som() tocou: sons.json vazio; o build usa os sfx do ep.json');
  for (const s of L) console.log(`  ${s.t.toFixed(2).padStart(6)} s  T${String(s.T ?? '?').padEnd(3)} ${String(s.id).padEnd(26)} ${String(s.db).padStart(4)} dB  causa: ${s.causa ?? '—'}`);
  const semCausa = L.filter(s => !s.causa); if (semCausa.length) console.log(`AVISO: ${semCausa.length} som(ns) sem causa (R18): ${semCausa.map(s => `${s.id}@${s.t}`).join(', ')}`);
  if (kit.length) console.log('KIT:\n  ' + [...new Set(kit)].slice(0, 10).join('\n  '));
} catch (e) { errs.push(String(e)); fs.writeFileSync(saida, '[]'); process.exitCode = 1; }
await b.close();
if (errs.length) console.log('ERRO NA PÁGINA:\n' + errs.slice(0, 5).join('\n'));
