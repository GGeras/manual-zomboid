// Prints do site no ar, como tela de celular (390x844, 2x = 780x1688), para os stories e o vídeo do site.
// Uso (raiz do repo): node ferramentas/destaques/site.mjs [nome ...]   (sem nome = todos)
//   --longa: página inteira (até 6000 px de CSS) em projeto/assets/site/<nome>.jpg, para o telão do especial 3D do site (epsite.js)
// Saída: projeto/out/destaques/_site/<nome>.png (fora do git). Precisa de acesso a manualzomboid.site.
// O que o navegador não carrega (dados ao vivo do chat) aparece como no site sem conexão: prints só de telas que fazem sentido assim.
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = path.join(RAIZ, 'projeto', 'out', 'destaques', '_site'); fs.mkdirSync(OUT, { recursive: true });
const SITE = 'https://manualzomboid.site';

// nome: [caminho, rolagem em px de CSS (ou seletor a deixar no topo)]
export const TELAS = {
  home: ['/', 0],
  'home-caminhos': ['/', 'text=Escolha seu caminho'],
  comunidade: ['/comunidade', 0],
  tierlists: ['/comunidade/tierlists', 0],
  'tierlist-armas': ['/comunidade/tierlists/armas-corpo-a-corpo', 0],
  'tierlist-quadro': ['/comunidade/tierlists/armas-corpo-a-corpo', 'text=Quadro'],
  chat: ['/comunidade/chat?sala=jogar-junto', 0],
  guias: ['/guias', 0],
  perfil: ['/comunidade/u/manualzomboid', 0],
  // especial da Comunidade (roteiros/curta-comunidade.md)
  'com-como-morri': ['/comunidade/c/como-morri', 0],
  'com-duvida': ['/comunidade/c/duvida', 0],
  'com-multiplayer': ['/comunidade/c/multiplayer', 0],
};

const LONGA = process.argv.includes('--longa'), OUT_LONGA = path.join(RAIZ, 'projeto', 'assets', 'site');
if (LONGA) fs.mkdirSync(OUT_LONGA, { recursive: true });
const pedidos = process.argv.slice(2).filter((a) => TELAS[a]);
const nomes = pedidos.length ? pedidos : Object.keys(TELAS);
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'pt-BR', reducedMotion: 'no-preference' });
for (const nome of nomes) {
  const [rota, rolar] = TELAS[nome];
  const p = await ctx.newPage();
  await p.route(/cloudflareinsights/, (r) => r.abort());
  try { await p.goto(SITE + rota, { waitUntil: 'networkidle', timeout: 45000 }); } catch { console.log('demorou:', nome); }
  await p.evaluate(() => document.fonts.ready);
  if (typeof rolar === 'string') {
    const el = p.locator(rolar).first();
    if (await el.count()) await el.evaluate((e) => window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 80));
  } else if (rolar) await p.evaluate((y) => window.scrollTo(0, y), rolar);
  await p.waitForTimeout(2500);
  if (LONGA) { await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(800);
    // a tela do celular (cabeçalho e menu de baixo fixos) e a página sem os fixos: o telão monta cabeçalho + conteúdo rolando + menu
    await p.screenshot({ path: path.join(OUT_LONGA, `${nome}-tela.jpg`), type: 'jpeg', quality: 85 });
    await p.evaluate(() => document.querySelectorAll('body *').forEach((e) => { const c = getComputedStyle(e).position;
      if (c === 'fixed' || c === 'sticky') { if (e.getBoundingClientRect().top > 400) e.style.visibility = 'hidden'; else e.style.position = 'absolute'; } }));
    await p.waitForTimeout(300);
    const h = Math.min(6000, await p.evaluate(() => document.documentElement.scrollHeight));
    await p.screenshot({ path: path.join(OUT_LONGA, `${nome}.jpg`), type: 'jpeg', quality: 85, fullPage: true, clip: { x: 0, y: 0, width: 390, height: h } }); }
  else await p.screenshot({ path: path.join(OUT, `${nome}.png`) });
  console.log('tela', nome);
  await p.close();
}
await b.close();
