// Gera as folhas de variações de personagens (projeto/variacoes.html) em referencias/personagens/variacoes/
// Uso (raiz): node ferramentas/variacoes_personagens.mjs   (servidor local temporário + playwright do Node; PZ_CHROME opcional)
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const r = createRequire(path.resolve('projeto/capas/foto.mjs')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const RAIZ = path.resolve('.'), SAIDA = path.join(RAIZ, 'referencias/personagens/variacoes'); fs.mkdirSync(SAIDA, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
const srv = http.createServer((q, s) => { const f = path.join(RAIZ, 'projeto', decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); } else { s.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); s.end(d); } }); }).listen(0);
const port = srv.address().port;
const FOLHAS = [['pele-masculino', 'v=pele&sex=M'], ['pele-feminino', 'v=pele&sex=F'], ['cabelo-cores-masculino', 'v=cabelo&sex=M'], ['cabelo-cores-feminino', 'v=cabelo&sex=F'], ['cabelo-cortes-masculino', 'v=corte&sex=M'], ['cabelo-cortes-feminino', 'v=corte&sex=F'], ['barba-masculino', 'v=barba&sex=M']];
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(`http://127.0.0.1:${port}/variacoes.html?v=pele&sex=M`); await p.waitForFunction('window.__done === true', null, { timeout: 120000 });   // aquece o cache
for (const [n, qs] of FOLHAS) { await p.goto(`http://127.0.0.1:${port}/variacoes.html?${qs}`); await p.waitForFunction('window.__done === true', null, { timeout: 120000 }); await p.waitForTimeout(1500); await p.evaluate(() => 0); await p.locator('#gl').screenshot({ path: path.join(SAIDA, n + '.png') }); console.log(n); }
await b.close(); srv.close();
