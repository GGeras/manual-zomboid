// Conferência rápida da página de um vídeo longo ANTES de renderizar: abre, passa pelo meio de cada tomada e junta o que o motor reclamou.
// Uso (em projeto/, com source ferramentas/env.sh): node longo/conferir.mjs longo-<id>.html
// Sai 0 = sem erro · 1 = erro do motor (item sem malha, ícone que não existe, tomadas x falas, erro na página) · 2 = a página nem abriu.
import { createRequire } from 'node:module'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const pagina = process.argv[2];
if (!pagina) { console.error('uso: node longo/conferir.mjs longo-<id>.html'); process.exit(2); }
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--use-angle=d3d11'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const erros = new Set(), avisos = new Set();
let caiu; const quebrou = new Promise((_, no) => { caiu = no; }); quebrou.catch(() => {});
p.on('pageerror', e => { erros.add('erro na página: ' + String(e).slice(0, 400)); caiu(new Error('a montagem parou no erro acima')); });
p.on('console', m => { const t = m.text();
  if (/^longo: sem ângulo livre/.test(t)) avisos.add(t);
  else if (/^longo:/.test(t)) erros.add(t);
  else if (m.type() === 'error') avisos.add('console: ' + t.slice(0, 200)); });
let abriu = true;
try {
  await p.goto(pathToFileURL(path.resolve(pagina)).href);
  await Promise.race([p.waitForFunction(() => window.__pronto === true, null, { timeout: 240000 }), quebrou]);   // erro durante a montagem: não espera os 4 min
  const meios = await p.evaluate(() => window.__CUTS.map((c, i, l) => (c + (l[i + 1] ?? window.__duration * 30)) / 60));
  const soltos = [];
  for (let i = 0; i < meios.length; i += 20) soltos.push(...await p.evaluate(ts => ts.flatMap(t => window.__apoio ? window.__apoio(t) : (window.__seek(t), [])), meios.slice(i, i + 20)));   // passa por todas as tomadas uma vez só
  const d = await p.evaluate(() => window.__duration);
  for (const m of soltos) erros.add(`objeto ${m.folga > 0 ? 'no ar' : 'afundado'}: "${m.nome}" na tomada ${m.k} (${m.folga} m)`);
  console.log(`conferir: ${meios.length} tomadas, ${d.toFixed(1)} s`);
} catch (e) { abriu = false; erros.add('a página não ficou pronta: ' + String(e.message).split('\n')[0]); }
await b.close();
for (const a of avisos) console.log('AVISO ' + a);
for (const x of erros) console.log('ERRO  ' + x);
console.log(`conferir: ${erros.size} erro(s), ${avisos.size} aviso(s)`);
process.exit(!abriu ? 2 : erros.size ? 1 : 0);
