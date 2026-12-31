// Miniaturas 16:9 do longo "A saída para saquear" (A, B e C). A partir de projeto/:  node capas/longo-saque/gera.mjs <fundo.jpg>
// fundo.jpg = quadro limpo do vídeo final (rua no fim, ~10:45): ffmpeg -ss 645.5 -i saque-final.mp4 -frames:v 1 fundo.jpg
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const AQUI = 'capas/longo-saque', SAI = 'out/longo/saque/entrega', FUNDO = process.argv[2];
if (!FUNDO) throw new Error('falta o fundo: node capas/longo-saque/gera.mjs <fundo.jpg>');
fs.mkdirSync(SAI, { recursive: true });
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });
const pagina = async (arq, vp) => { const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => console.log('PAGEERROR: ' + String(e).slice(0, 600)));
  await p.goto(pathToFileURL(path.resolve(arq)).href); await p.waitForFunction(() => window.__pronto === true, null, { timeout: 600000 }); return p; };
const bin = u => Buffer.from(u.split(',')[1], 'base64'), dado = f => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,` + fs.readFileSync(f).toString('base64');
const LUZ = [{ cor: '#fff2e0', int: 1.3, de: [1.4, 1.2, 4] }, { cor: '#ffa24a', int: 2.2, de: [3, 1.5, -2] }, { cor: '#8fb8ff', int: 1.2, de: [-3, .6, -1] }];
const CAM = { olho: [0, 1.25, 3.55], alvo: [0, 1.02, 0], fov: 36 };
// o personagem vai à direita do quadro (a câmera olha para a esquerda dele); os zumbis, no meio-esquerdo e atrás
const HEROI = { cam: { olho: [-.72, 1.3, 2.9], alvo: [-.72, 1.14, 0], fov: 36 }, luzes: LUZ };
const CENAS = {
  a: { ator: { ry: .25, clip: 's_idlebat', quadro: 4, expressao: 'medo' }, zumbis: [{ pos: [-.35, -.9], ry: .25, clip: 'z_walk', quadro: 6 }, { pos: [-1.25, -1.7], ry: .5, clip: 'z_walk', quadro: 16 }, { pos: [.25, -2.4], ry: -.1, clip: 'z_walk', quadro: 3 }] },
  b: { ator: { ry: .1, clip: 's_attackbat', quadro: 12, expressao: 'raiva' }, zumbis: [{ pos: [-.6, -.8], ry: .5, clip: 'z_lunge', quadro: 6 }, { pos: [1.55, -1.3], ry: -.5, clip: 'z_walk', quadro: 14 }, { pos: [-1.6, -2.1], ry: .4, clip: 'z_walk', quadro: 3 }, { pos: [.35, -2.6], ry: 0, clip: 'z_walk', quadro: 9 }] },
  c: { ator: { ry: -.35, clip: 's_idlebat', quadro: 12, expressao: 'duvida' }, zumbis: [{ pos: [-.15, -2.2], ry: .1, clip: 'z_walk', quadro: 8 }, { pos: [1.6, -2.9], ry: -.4, clip: 'z_walk', quadro: 2 }] },
};
try {
  const p = await pagina(`${AQUI}/cena.html`, { width: 1280, height: 720 }), fotos = {};
  for (const [k, c] of Object.entries(CENAS)) {
    const h = await p.evaluate(q => window.__foto(q), { ...HEROI, ator: c.ator });
    const z = await p.evaluate(q => window.__foto(q), { cam: CAM, luzes: LUZ, zumbis: c.zumbis });
    fotos[k] = { heroi: h.img, heroiAlfa: h.alfa, zumbi: z.img, zumbiAlfa: z.alfa };
  }
  await p.close();
  const a = await pagina(`${AQUI}/arte.html`, { width: 1920, height: 1080 });
  const comum = { bg: dado(FUNDO), marca: dado('assets/logo/logo-icone-1x1.png'), i_peca: dado('assets/items/Item_Crowbar.png'), i_mochila: dado('assets/items/Item_AliceBag.png') };
  for (const k of Object.keys(CENAS)) {
    const o = await a.evaluate(([n, u]) => window.__capa(n, u), [k, { ...comum, ...fotos[k] }]);
    fs.writeFileSync(`${SAI}/capa-${k}.jpg`, bin(o.grande)); fs.writeFileSync(`${SAI}/capa-${k}-mini.jpg`, bin(o.mini));
    console.log(k, fs.statSync(`${SAI}/capa-${k}.jpg`).size, 'bytes');
  }
} finally { await b.close(); }
