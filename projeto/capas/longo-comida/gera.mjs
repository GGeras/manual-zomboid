// Capa 16:9 do vídeo longo "O caminho da comida". A partir de projeto/:  node capas/longo-comida/gera.mjs [g1,g2] [--so-arte]
// 1) cena.html renderiza as camadas 3D (tomadas.json: assunto recortado e fundo); 2) arte.html monta o texto e salva em out/longo/entrega/.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const AQUI = 'capas/longo-comida', CAM = 'out/longo/capa', SAI = 'out/longo/entrega';
// g1 = capa escolhida (corte podre × conservado), g2 = outra variação; c1..c3 = a 1ª rodada (só quando pedidas pelo nome).
// Texturas em alta do pote e do repolho podre: python capas/longo-comida/texturas.py
const DESTINO = { g1: 'capa', g2: 'capa-v2-alt', c1: 'capa-v1-refeita', c2: 'capa-alt1', c3: 'capa-alt2' };
const T = JSON.parse(fs.readFileSync(`${AQUI}/tomadas.json`, 'utf8')), so = process.argv.slice(2).find(a => !a.startsWith('--')), quais = so ? so.split(',') : ['g1', 'g2'];
fs.mkdirSync(CAM, { recursive: true }); fs.mkdirSync(SAI, { recursive: true });
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--use-angle=d3d11'] });
const msgs = [], pagina = async (arq, vp) => { const p = await b.newPage({ viewport: vp });
  p.on('console', m => { if (/error|warn/.test(m.type())) msgs.push(m.type() + ': ' + m.text().slice(0, 300)); }); p.on('pageerror', e => msgs.push('PAGEERROR: ' + String(e).slice(0, 600)));
  await p.goto(pathToFileURL(path.resolve(arq)).href); await p.waitForFunction(() => window.__pronto === true, null, { timeout: 150000 }); return p; };
const bin = u => Buffer.from(u.split(',')[1], 'base64'), dado = f => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,` + fs.readFileSync(f).toString('base64');
try {
  if (!process.argv.includes('--so-arte')) {
    const p = await pagina(`${AQUI}/cena.html`, { width: 1280, height: 720 });
    for (const k of quais) {
      const s = await p.evaluate(c => window.__foto(c), T[k].assunto); fs.writeFileSync(`${CAM}/${k}-cor.png`, bin(s.img)); fs.writeFileSync(`${CAM}/${k}-alfa.png`, bin(s.matte)); if (s.mascara) fs.writeFileSync(`${CAM}/${k}-item.png`, bin(s.mascara));
      const f = await p.evaluate(c => window.__foto(c), T[k].fundo); fs.writeFileSync(`${CAM}/${k}-fundo.png`, bin(f.img));
      if (T[k].pote) { const q = await p.evaluate(c => window.__foto(c), T[k].pote); fs.writeFileSync(`${CAM}/${k}-pote.png`, bin(q.img)); fs.writeFileSync(`${CAM}/${k}-potealfa.png`, bin(q.matte)); }
      if (T[k].zumbi) { const z = await p.evaluate(c => window.__foto(c), T[k].zumbi); fs.writeFileSync(`${CAM}/${k}-zumbi.png`, bin(z.img)); fs.writeFileSync(`${CAM}/${k}-zumbialfa.png`, bin(z.matte)); }
      if (T[k].podre) { const n = await p.evaluate(c => window.__foto(c), T[k].podre); fs.writeFileSync(`${CAM}/${k}-noite.png`, bin(n.img)); }
    }
    await p.close();
  }
  const a = await pagina(`${AQUI}/arte.html`, { width: 1920, height: 1080 });
  const icone = n => dado(`assets/items/${n}.png`);
  for (const k of quais) {
    const urls = { cor: dado(`${CAM}/${k}-cor.png`), alfa: dado(`${CAM}/${k}-alfa.png`), bg: dado(`${CAM}/${k}-fundo.png`), marca: dado('assets/logo/logo-icone-1x1.png'),
      i_batata: icone('Item_Potato'), i_minhoca: icone('Item_Worm'), i_peixe: icone('Item_Fish_BassLargemouth'), i_gaiola: icone('Item_TrapCage'), i_cogumelo: icone('Item_MushroomGeneric1'), i_ovo: icone('Item_Egg'), i_carne: icone('Item_Steak'), i_pote: icone('Item_Jar_Full'),
      m_fome: dado('assets/moodles/Status_Hunger.png'), m_fundo: dado('assets/moodles/_Moodles_BGsolid.png') };
    if (fs.existsSync(`${CAM}/${k}-item.png`)) urls.item = dado(`${CAM}/${k}-item.png`);
    if (fs.existsSync(`${CAM}/${k}-pote.png`)) { urls.pote = dado(`${CAM}/${k}-pote.png`); urls.potealfa = dado(`${CAM}/${k}-potealfa.png`); }
    if (fs.existsSync(`${CAM}/${k}-zumbi.png`)) { urls.zumbi = dado(`${CAM}/${k}-zumbi.png`); urls.zumbialfa = dado(`${CAM}/${k}-zumbialfa.png`); }
    if (fs.existsSync(`${CAM}/${k}-noite.png`)) urls.noite = dado(`${CAM}/${k}-noite.png`);
    const o = await a.evaluate(([k, u]) => window.__capa(k, u), [k, urls]);
    fs.writeFileSync(`${SAI}/${DESTINO[k]}.jpg`, bin(o.hd)); fs.writeFileSync(`${CAM}/${k}-mini.jpg`, bin(o.mini)); fs.writeFileSync(`${CAM}/${k}-1920.jpg`, bin(o.grande));
    if (DESTINO[k] === 'capa') fs.writeFileSync(`${SAI}/capa-1920x1080.jpg`, bin(o.grande));
    console.log(k, '->', `${SAI}/${DESTINO[k]}.jpg`, fs.statSync(`${SAI}/${DESTINO[k]}.jpg`).size, 'bytes');
  }
} catch (e) { console.log('falhou', String(e).slice(0, 600)); process.exitCode = 1; }
console.log([...new Set(msgs)].filter(m => !/PCFSoft/.test(m)).slice(0, 25).join('\n')); await b.close();
