// Prints do site no ar, como tela de celular (390x844, 2x = 780x1688), para os stories e o vídeo do site.
// Uso (raiz do repo): node ferramentas/destaques/site.mjs [nome ...]   (sem nome = todos)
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
};

const pedidos = process.argv.slice(2).filter((a) => TELAS[a]);
const nomes = pedidos.length ? pedidos : Object.keys(TELAS);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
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
  await p.screenshot({ path: path.join(OUT, `${nome}.png`) });
  console.log('tela', nome);
  await p.close();
}
await b.close();
