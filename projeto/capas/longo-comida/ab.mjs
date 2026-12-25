// Opções B e C do teste A/B do YouTube (a A é a capa.jpg). A partir de projeto/ (depois do horda.mjs e do render final):
//   node capas/longo-comida/ab.mjs   → out/longo/entrega/teste-B.jpg e teste-C.jpg (1280×720, e -1920 em alta)
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { createRequire } from 'module'; import { execFileSync } from 'child_process';
const require = createRequire(import.meta.url); let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('playwright-core')); }
const VIDEO = 'out/longo/o-caminho-da-comida-final.mp4', CAM = 'out/longo/capa', TMP = 'out/longo/story-tmp', SAI = 'out/longo/entrega';
fs.mkdirSync(TMP, { recursive: true });
execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '618', '-i', VIDEO, '-frames:v', '1', '-q:v', '2', `${TMP}/cena-noite.jpg`]);
const dado = f => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,` + fs.readFileSync(f).toString('base64');
const urls = { fundo: dado(`${CAM}/g1-fundo.png`), noite: dado(`${TMP}/cena-noite.jpg`), mbg: dado('assets/ui-jogo/moodle/Moodle_Bkg_Bad_4.png'), mfome: dado('assets/moodles/Status_Hunger.png') };
for (const k of ['z0', 'z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'cara0', 'heroi']) { urls[k] = dado(`${CAM}/h-${k}.png`); urls[k + '_a'] = dado(`${CAM}/h-${k}-a.png`); }
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files'] });
try {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }), erros = [];
  p.on('pageerror', e => erros.push(String(e))); await p.goto(pathToFileURL(path.resolve('capas/longo-comida/ab.html')).href); await p.waitForFunction(() => window.__pronto === true);
  for (const [nome, arq] of [['horda', 'teste-B'], ['rosto', 'teste-C']]) {
    const o = await p.evaluate(([n, d]) => window.__capa(n, d), [nome, urls]);
    fs.writeFileSync(`${SAI}/${arq}.jpg`, Buffer.from(o.hd.split(',')[1], 'base64')); fs.writeFileSync(`${SAI}/${arq}-1920.jpg`, Buffer.from(o.grande.split(',')[1], 'base64'));
    console.log('ok', arq, fs.statSync(`${SAI}/${arq}.jpg`).size, 'bytes');
  }
  if (erros.length) console.log('ERROS', erros.slice(0, 3));
} finally { await b.close(); }
