// Três desenhos diferentes de miniatura para o teste do YouTube. A partir de projeto/ (depois do gera.mjs e do render final):
//   node capas/longo-comida/ideias.mjs   → out/longo/entrega/ideia-{1-caderno,2-cinema,3-pop}.jpg
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { createRequire } from 'module'; import { execFileSync } from 'child_process';
const require = createRequire(import.meta.url); let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('playwright-core')); }
const VIDEO = 'out/longo/o-caminho-da-comida-final.mp4', CAM = 'out/longo/capa', TMP = 'out/longo/story-tmp', SAI = 'out/longo/entrega';
fs.mkdirSync(TMP, { recursive: true });
const cena = (nome, t, filtro) => { execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(t), '-i', VIDEO, '-frames:v', '1', '-vf', filtro, '-q:v', '2', `${TMP}/${nome}.jpg`]); return `${TMP}/${nome}.jpg`; };
const dado = f => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,` + fs.readFileSync(f).toString('base64');
const urls = { cor: dado(`${CAM}/g1-cor.png`), item: dado(`${CAM}/g1-item.png`), pote: dado(`${CAM}/g2-pote.png`), potealfa: dado(`${CAM}/g2-potealfa.png`), zumbi: dado(`${CAM}/g1-zumbi.png`), zumbialfa: dado(`${CAM}/g1-zumbialfa.png`),
  marca: dado('assets/logo/logo-icone-1x1.png'), horta: dado(cena('foto-horta', 56.2, 'crop=900:625:760:200')), lago: dado(cena('foto-lago', 176, 'crop=900:625:740:120')), noite: dado(cena('cena-noite', 622, 'null')) };
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files'] });
try {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }), erros = [];
  p.on('pageerror', e => erros.push(String(e))); await p.goto(pathToFileURL(path.resolve('capas/longo-comida/ideias.html')).href); await p.waitForFunction(() => window.__pronto === true);
  for (const [nome, arq] of [['caderno', 'ideia-1-caderno'], ['cinema', 'ideia-2-cinema'], ['pop', 'ideia-3-pop']]) {
    const u = await p.evaluate(([n, d]) => window.__capa(n, d), [nome, urls]); fs.writeFileSync(`${SAI}/${arq}.jpg`, Buffer.from(u.split(',')[1], 'base64')); console.log('ok', arq);
  }
  if (erros.length) console.log('ERROS', erros.slice(0, 3));
} finally { await b.close(); }
