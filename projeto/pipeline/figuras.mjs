// Gera out/figuras/<id>.json (animais, zumbis e personagem com pele) e out/figuras/anim/<esqueleto>/<clipe>.json para a Sandbox. Rodar em projeto/:
//   node pipeline/figuras.mjs [--sem-clipes] [id ...]      (--sem-clipes: só as figuras; as animações do esqueleto já estão na Sandbox)   depois: python ../plataforma/scripts/sandbox_modelos.py (sobe)
//   usa o Chrome do PC: set PZ_CHROME=C:\Program Files\Google\Chrome\Application\chrome.exe (o .bat já define; o Chromium do Playwright não abre em todo Windows)
import { createRequire } from 'node:module'; const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
// variações usadas nos lugares prontos (anim de peça parada): id@variação
const peca = Object.fromEntries(JSON.parse(fs.readFileSync('catalogo/catalogo.json', 'utf8')).itens.map(i => [i.id, i.cena?.peca || '']));
const variacoes = () => [...new Set(fs.readdirSync('assets/sandbox').filter(f => f.endsWith('.cena.json')).flatMap(f => JSON.parse(fs.readFileSync('assets/sandbox/' + f, 'utf8')).objetos).filter(o => o.anim && !/^(plantio|veg)_|^$/.test(peca[o.item] || '')).map(o => o.item + '@' + o.anim))];
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); const erros = []; p.on('pageerror', e => erros.push(String(e))); p.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
await p.goto(pathToFileURL(path.resolve('figuras.html')).href);
try { await p.waitForFunction(() => window.__done === true, null, { timeout: 90000 }); } catch { console.log(erros.join('\n') || 'timeout'); await b.close(); process.exit(1); }
const args = process.argv.slice(2).filter(a => a !== '--sem-clipes'), semClipes = args.length < process.argv.length - 2;
const ids = args.length ? args : [...await p.evaluate(() => window.__ids), ...variacoes()];
fs.mkdirSync('out/figuras', { recursive: true });
let ok = 0, clipes = 0, falhas = 0;
const feitos = new Set();
for (const id of ids) {
  try {
    const f = await p.evaluate(i => window.__figura(i), id); fs.writeFileSync(`out/figuras/${id}.json`, JSON.stringify(f)); ok++;
    for (const clip of f.anim && !semClipes ? [f.anim, ...f.anims] : []) {
      const chave = `out/figuras/anim/${f.esq}/${clip}.json`;
      if (feitos.has(chave)) continue;
      feitos.add(chave);
      try { const c = await p.evaluate(([i, n]) => window.__clipe(i, n), [id, clip]); fs.mkdirSync(path.dirname(chave), { recursive: true }); fs.writeFileSync(chave, JSON.stringify(c)); clipes++; }
      catch (e) { falhas++; console.log(`${id} ${clip}: ` + String(e.message).split('\n')[0]); }
    }
  } catch (e) { console.log(id + ': ' + String(e.message).split('\n')[0]); }
}
if (!args.length) {
  fs.mkdirSync('out/figuras/lugar', { recursive: true });
  for (const nome of await p.evaluate(() => window.__lugares)) {
    try { fs.writeFileSync(`out/figuras/lugar/${nome}.json`, JSON.stringify(await p.evaluate(n => window.__lugar(n), nome))); }
    catch (e) { falhas++; console.log(`lugar ${nome}: ` + String(e.message).split('\n')[0]); }
  }
}
console.log(`${ok} de ${ids.length} figura(s) e ${clipes} animação(ões) em out/figuras (${falhas} falha(s))`);
await b.close(); process.exit(ok === ids.length && !falhas ? 0 : 1);
