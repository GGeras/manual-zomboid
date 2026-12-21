// tela.mjs — portão da TELA (título, modal, ficha, abertura), 21/12. Erro de tela que volta em todo vídeo vira checagem, não frase.
// Uso: node pipeline/tela.mjs NN [até_segundo] [--3d]
//   abre a página do episódio como o inspect.mjs (Playwright; PZ_CHROME = Chrome do PC), vai quadro a quadro (a cada 3) e lê do DOM
//   a caixa de cada palavra do título (.t1/.t2 .mw) e de cada peça do kit H.modal (bloco mk*, célula mkc*, frase mkf*, barra mkb*,
//   sinal mks*/ms*, caixa mq*: cartão, linha, ficha, receita). Reprova (linha "ERRO", exit 1):
//     TÍTULO/MODAL SOB A TRANSIÇÃO   visível (opacidade > 0) durante a abertura ou a queima do manual (até __TRANS_END)
//     TÍTULO FORA DA TELA            palavra (já escalada na entrada) fora de x 40–1040
//     PALAVRAS SOBREPOSTAS           tinta de duas palavras do título se cruzando (> 2 px)
//     TÍTULO REFLUIU                 palavra assentada muda de lugar depois (re-centralização, quebra de linha nova)
//     MODAL VAZIA                    cabeçalho do bloco sem nenhuma linha do corpo por > 0,5 s
//     MODAL CURTA                    peça da modal visível < 2 s até a saída (fade, corte ou fim)
//     TEXTO PEQUENO                  texto da modal/ficha assentado com corpo efetivo < 28 px (fonte × escala do encolhe)
//     TEXTO FORA DA CAIXA            texto além da borda da célula/quadro dele (> 2 px)
//     CONECTOR ANTES DO ELEMENTO     sinal (→ × + = ✕) entra > 2 quadros antes do elemento da direita (quadros exatos de window.__events)
//     FICHA FORA DA ZONA             ficha/receita lateral fora de x 40–300, y 560–960
//     KICKER FALTANDO                tomada com título sem o kicker .lab "PROJECT ZOMBOID · TEMA" (T12, inclusive a 1ª e a última)
//     KICKER SUMIU                   em todo quadro amostrado (a cada 3) com título à vista: o .lab da cena à vista (opacidade > 0,5, na tela, sem
//                                    palavra do título por cima); o pixel do kicker no VÍDEO é conferido pelo medir_video.py --ep (KICKER SUMIU NO VÍDEO)
//     MODAL ANTES DA PALAVRA         peça (não sinal) que a agenda do kit adiantou > 3 quadros antes da palavra (window.__TELA_AJUSTES)
//     SETA NO ROSTO                  seta ▼ do kit (setaObjeto) a < 12 px da caixa da cabeça (Bip01_Head ± 13 cm projetada; passe com o 3D a cada 6 quadros)
//   Os quadros 0..abertura+1 s rodam com o 3D (a queima do manual é desenhada pelo ep3d.js); o resto só com o relógio do HUD (rápido).
//   --3d: tudo com o 3D. Relatório também em out/Video NN - Nome/inspecao/tela.txt.
import { createRequire } from 'node:module';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const args = process.argv.slice(2), ep = args.find(a => !a.startsWith('--'));
if (!ep) { console.error('uso: node pipeline/tela.mjs NN [até_segundo] [--3d]'); process.exit(2); }
const LIMIT = +(args.filter(a => a !== ep).find(a => /^[\d.]+$/.test(a)) || 0), TUDO3D = args.includes('--3d');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(root);
let man = {}; try { man = JSON.parse(fs.readFileSync(`ep${ep}.ep.json`, 'utf8')); } catch { }
const FPS = 30, PASSO = 3, MIN_TXT = 28, X0 = 40, X1 = 1040, FICHA = { x0: 40, x1: 300, y0: 560, y1: 960 }, VAZIA_Q = 15, CURTA_Q = 60;

const browser = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: process.env.PZ_GPU ? ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'] : ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; page.on('pageerror', e => errs.push(String(e)));
// o 1º __seek atribuído é o do relógio do HUD (motion.js); o ep3d.js embrulha depois com o render 3D. Guardamos o do HUD para os quadros sem abertura.
await page.addInitScript(() => { let s; Object.defineProperty(window, '__seek', { configurable: true, get: () => s, set: v => { if (!window.__seekHUD) window.__seekHUD = v; s = v; } }); });
const falha = async m => { console.log(`ERRO página: ${m}`); errs.slice(0, 5).forEach(x => console.log('ERRO página: ' + x.slice(0, 200))); await browser.close(); process.exit(1); };
await page.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
try { await page.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 }); } catch { await falha('sem window.__seek em 90 s'); }
const pronto = await page.evaluate(async () => Promise.race([(async () => { if (window.__ready) await window.__ready; await document.fonts.ready; return true; })(), new Promise(r => setTimeout(() => r(false), 180000))]));
if (!pronto) await falha('window.__ready não resolveu em 180 s (cena 3D não montou)');
const info = await page.evaluate(() => ({ dur: window.__DUR, intro: window.__INTRO || 0, trans: window.__TRANS_END ?? null, cuts: window.__CUTS || [] }));

await page.evaluate(({ X0, X1, MIN_TXT, FICHA }) => {
  let nk = 0; const key = e => e.dataset.telaK || (e.dataset.telaK = 'k' + (nk++));
  const MAT = t => { const m = t && t !== 'none' ? t.match(/matrix\(([^)]+)\)/) : null; if (!m) return null; const v = m[1].split(',').map(Number); return { sx: Math.hypot(v[0], v[1]), sy: Math.hypot(v[2], v[3]) }; };
  // estado da cadeia até #main: visível, opacidade acumulada, assentado (sem escala/rotação de entrada; o encolhe [data-cabe] não conta), escala X do encolhe
  const cadeia = (e, ate) => { let op = 1, set = true, cx = 1; const cs0 = getComputedStyle(e); if (cs0.visibility === 'hidden') return null;
    for (let p = e; p && p.id !== 'main' && p !== document.body; p = p.parentElement) { const cs = p === e ? cs0 : getComputedStyle(p);
      if (cs.display === 'none') return null; op *= +cs.opacity; const m = MAT(cs.transform);
      if (m) { if (p.hasAttribute('data-cabe')) cx *= m.sx; else if (Math.abs(m.sx - 1) > .002 || Math.abs(m.sy - 1) > .002) set = false; }
      if (p === ate) break; }
    return op > .02 ? { op, set, cx } : null; };
  const cena = e => { const s = e.closest('section.scene'); return s ? +s.id.replace('sc', '') : -1; };
  const R = b => [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)];
  const manual = () => document.getElementById('abManual') || [...document.querySelectorAll('#main > div')].find(d => d.style.zIndex === '60');
  window.__telaSnap = f => {
    const out = { f, trans: false, W: [], I: [], P: [] };
    const mn = manual(); if (mn && getComputedStyle(mn).display !== 'none') out.trans = true;
    // kicker deste quadro (KICKER SUMIU): a cena com título à vista tem o .lab à vista (opacidade acumulada > 0,5, dentro da tela, sem palavra do título por cima)
    out.K = [...document.querySelectorAll('section.scene')].map(sec => { const ws = [...sec.querySelectorAll('.t1 .mw, .t2 .mw')].map(w => ({ w, c: cadeia(w) })).filter(x => x.c && x.c.op > .5);
      if (!ws.length) return null; const lab = sec.querySelector('.lab'); if (!lab) return null;   // sem .lab na cena: o KICKER FALTANDO cobra
      const c = cadeia(lab), b = lab.getBoundingClientRect(), sc = cena(lab), red = sec.classList.contains('redbg'), rr = R(b);
      if (!c || c.op < .5) return { sc, m: `opacidade ${c ? c.op.toFixed(2) : 0}` };
      // texto do kicker em tinta (caixas das letras), para o vídeo procurar o vermelho só ali
      const rg = document.createRange(); rg.selectNodeContents(lab); const L = [...rg.getClientRects()].filter(x => x.width > 1); const tb = L.length ? [Math.min(...L.map(x => x.left)), Math.min(...L.map(x => x.top)), Math.max(...L.map(x => x.right)), Math.max(...L.map(x => x.bottom))].map(Math.round) : rr;
      if (b.width < 10 || b.top < 0 || b.bottom > 1920 || b.left < 0 || b.right > 1080) return { sc, m: `fora da tela (x ${Math.round(b.left)}–${Math.round(b.right)}, y ${Math.round(b.top)}–${Math.round(b.bottom)})` };
      const tapa = ws.find(({ w }) => { const r = w.getBoundingClientRect(); return Math.min(r.right, b.right) - Math.max(r.left, b.left) > 4 && Math.min(r.bottom - r.height * .12, b.bottom) - Math.max(r.top + r.height * .13, b.top) > 4; });
      return tapa ? { sc, m: `tapado pela palavra "${tapa.w.textContent}"` } : { sc, m: null, r: tb, red, op: +c.op.toFixed(2) }; }).filter(Boolean);
    if (window.EP && window.EP.abertura && f < (window.__INTRO || 0)) out.trans = true;
    // palavras do título: tinta = caixa da palavra sem o vão de cima/baixo da linha (maiúsculas: ~13% em cima, ~12% embaixo)
    document.querySelectorAll('.t1 .mw, .t2 .mw').forEach(e => { const c = cadeia(e); if (!c) return; const b = e.getBoundingClientRect(); if (b.width < 2) return;
      const h = b.height; out.W.push({ k: key(e), tx: e.textContent, l: e.closest('.t1') ? 't1' : 't2', tit: (e.closest('.t1,.t2').textContent || '').trim(), sc: cena(e),
        r: [b.left, b.top + h * .13, b.right, b.bottom - h * .12].map(Math.round), set: c.set && c.op > .98, op: +c.op.toFixed(2) }); });
    // peças do kit H.modal
    document.querySelectorAll('[id^="mk"],[id^="mq"],[id^="ms"]').forEach(e => {
      const id = e.id, tipo = /^mk\d+$/.test(id) ? 'bloco' : /^mk[cfb]\d+$/.test(id) ? 'item' : /^mks\d+$/.test(id) || /^ms\d+$/.test(id) ? 'sinal' : /^mq\d+$/.test(id) ? 'caixa' : null;
      if (!tipo) return; const c = cadeia(e); if (!c) return; const b = e.getBoundingClientRect();
      const rootEl = tipo === 'item' || tipo === 'sinal' ? e.closest('[id^="mk"]:not([id^="mkc"]):not([id^="mkf"]):not([id^="mkb"]):not([id^="mks"])') : null;
      const ficha = tipo === 'caixa' && (e.dataset.tela === 'ficha' || (b.left < 120 && b.width < 330 && b.top < 1200));
      const txt = (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 30);
      out.I.push({ k: key(e), id, tipo, root: rootEl ? key(rootEl) : null, sc: cena(e), tx: txt, r: R(b), set: c.set && c.op > .98, op: +c.op.toFixed(2), ficha });
      // texto: só com o quadro inteiro assentado
      if ((tipo === 'bloco' || tipo === 'caixa') && c.set && c.op > .98) {
        if (ficha) { const z = R(b); if (z[0] < FICHA.x0 - 2 || z[2] > FICHA.x1 + 2 || z[1] < FICHA.y0 - 2 || z[3] > FICHA.y1 + 2) out.P.push({ t: 'FICHA FORA DA ZONA', k: key(e), d: `"${txt}" em x ${z[0]}–${z[2]}, y ${z[1]}–${z[3]} (zona x ${FICHA.x0}–${FICHA.x1}, y ${FICHA.y0}–${FICHA.y1})` }); }
        const tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n;
        while ((n = tw.nextNode())) { if (!n.textContent.trim()) continue; const pe = n.parentElement, cc = cadeia(pe, e); if (!cc || !cc.set || cc.op < .98) continue;
          const fs = parseFloat(getComputedStyle(pe).fontSize), ef = fs * Math.min(1, cc.cx);
          if (ef < MIN_TXT - .5) out.P.push({ t: 'TEXTO PEQUENO', k: key(pe), d: `"${n.textContent.trim().slice(0, 28)}" ${ef.toFixed(1)} px (fonte ${fs} px × encolhe ${cc.cx.toFixed(2)}) em ${id}` });
          const caixa = pe.closest('[id^="mkc"]') && e.contains(pe.closest('[id^="mkc"]')) ? pe.closest('[id^="mkc"]') : e, cb = caixa.getBoundingClientRect(), bw = parseFloat(getComputedStyle(caixa).borderLeftWidth) || 0;
          const rg = document.createRange(); rg.selectNodeContents(n);
          for (const r of rg.getClientRects()) { if (r.width < 1) continue;
            const fora = Math.max(cb.left + bw - r.left, r.right - (cb.right - bw), cb.top + bw - r.top, r.bottom - (cb.bottom - bw));
            if (fora > 2) { out.P.push({ t: 'TEXTO FORA DA CAIXA', k: key(pe), d: `"${n.textContent.trim().slice(0, 28)}" passa ${Math.round(fora)} px da borda de ${caixa.id}` }); break; } } } }
    });
    return out; };
  // pares sinal → elemento da direita (para o conector)
  window.__telaPares = () => { const P = [];
    document.querySelectorAll('[id^="mks"]').forEach(s => { if (!/^mks\d+$/.test(s.id)) return; let n = s.nextElementSibling; while (n && !/^mkc\d+$/.test(n.id)) n = n.nextElementSibling; if (n) P.push([s.id, n.id, s.textContent.trim(), (n.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24), cena(s)]); });
    document.querySelectorAll('[id^="ms"]').forEach(s => { if (!/^ms\d+$/.test(s.id)) return; let n = s.nextElementSibling; while (n && !/^mq\d+$/.test(n.id)) n = n.nextElementSibling; if (n) P.push([s.id, n.id, s.textContent.trim(), (n.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24), cena(s)]); });
    const ent = {}; (window.__events || []).forEach(ev => { if (ev.type !== 'enter') return; ev.label.split(',').forEach(l => { const id = l.replace(/^#/, ''); if (ent[id] == null) ent[id] = ev.frame; }); });
    return P.map(([a, b, ta, tb, sc]) => ({ a, b, ta, tb, sc, fa: ent[a], fb: ent[b] })); };
}, { X0, X1, MIN_TXT, FICHA });

const nQ = Math.floor((LIMIT ? Math.min(LIMIT, info.dur) : info.dur) * FPS) - 1;
const temHUD = await page.evaluate(() => typeof window.__seekHUD === 'function'), com3d = f => TUDO3D || !temHUD || f <= info.intro + 30;
const ERR = new Map();   // chave -> { t, m, q: [quadros] }
const erro = (tipo, chave, f, m) => { const k = tipo + '|' + chave; let e = ERR.get(k); if (!e) ERR.set(k, e = { tipo, m, q: [] }); e.q.push(f); };
const pal = new Map(), vida = new Map(), blocos = new Map(), KV = {};   // KV: quadros (30 fps) com o kicker à vista pelo DOM, por tomada, para o portão do vídeo
for (let f = 0; f <= nQ; f += PASSO) {
  const s = await page.evaluate(([f, d3]) => { (d3 ? window.__seek : window.__seekHUD)(f / 30); return window.__telaSnap(f); }, [f, com3d(f)]);
  if (s.trans) { s.W.forEach(w => erro('TÍTULO/MODAL SOB A TRANSIÇÃO', 'tit' + w.sc, f, `título "${w.tit}" visível sob a transição da abertura`));
    s.I.filter(i => i.tipo === 'bloco' || i.tipo === 'caixa').forEach(i => erro('TÍTULO/MODAL SOB A TRANSIÇÃO', 'mod' + i.k, f, `modal "${i.tx}" visível sob a transição da abertura`)); }
  // título: borda, sobreposição, refluxo
  s.W.forEach(w => { if (w.r[0] < X0 - 1 || w.r[2] > X1 + 1) erro('TÍTULO FORA DA TELA', w.sc + w.l, f, `"${w.tx}" (${w.tit}) em x ${w.r[0]}–${w.r[2]} (limite ${X0}–${X1})`);
    if (w.set) { const p = pal.get(w.k); if (!p) pal.set(w.k, { x: (w.r[0] + w.r[2]) / 2, y: (w.r[1] + w.r[3]) / 2 });
      else { const dx = (w.r[0] + w.r[2]) / 2 - p.x, dy = (w.r[1] + w.r[3]) / 2 - p.y; if (Math.abs(dx) > 2 || Math.abs(dy) > 2) erro('TÍTULO REFLUIU', w.sc + w.l, f, `"${w.tx}" (${w.tit}) saiu do lugar depois de assentar (${Math.round(dx)}, ${Math.round(dy)} px)`); } } });
  for (let a = 0; a < s.W.length; a++) for (let b = a + 1; b < s.W.length; b++) { const A = s.W[a].r, B = s.W[b].r;
    const ix = Math.min(A[2], B[2]) - Math.max(A[0], B[0]), iy = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
    if (ix > 2 && iy > 2) erro('PALAVRAS SOBREPOSTAS', s.W[a].sc + s.W[a].l + s.W[b].l, f, `"${s.W[a].tx}" × "${s.W[b].tx}" (${ix}×${iy} px)`); }
  // modal: vida de cada peça (do 1º quadro visível até sumir, fade ou corte)
  const agora = new Set();
  s.I.forEach(i => { agora.add(i.k); let v = vida.get(i.k); if (!v) vida.set(i.k, v = { ...i, f0: f, f1: null, opaco: false });
    if (v.f1 == null) { if (i.op > .98) v.opaco = true; else if (v.opaco && i.op < .98) v.f1 = f; }
    if (i.tipo === 'bloco') { const B = blocos.get(i.k) || blocos.set(i.k, { tx: i.tx, sc: i.sc, f0: f, corpo: null, fim: null }).get(i.k); B.fim = f; }
    if (i.tipo === 'item' && i.root) { const B = blocos.get(i.root); if (B && B.corpo == null) B.corpo = f; } });
  vida.forEach(v => { if (v.f1 == null && !agora.has(v.k)) v.f1 = f; });
  s.P.forEach(p => erro(p.t, p.k + p.t, f, p.d));
  if (!s.trans) s.K.forEach(k => { if (!k.m) { (KV[k.sc] ??= { r: k.r, red: k.red, q: [] }).q.push(f); return; } erro('KICKER SUMIU', 'ks' + k.sc, f, `T${k.sc}: título à vista e o kicker "PROJECT ZOMBOID · TEMA" não (${k.m}); o kicker fica do 1º ao último quadro da tomada (T12)`); });
}
const fimQ = nQ + 1;
vida.forEach(v => { if (v.tipo === 'sinal') return; const f1 = v.f1 ?? fimQ, d = f1 - v.f0;
  if (d <= CURTA_Q - PASSO && !(LIMIT && v.f1 == null)) erro('MODAL CURTA', v.k, v.f0, `"${v.tx}" visível ${(d / FPS).toFixed(1)} s (${(v.f0 / FPS).toFixed(1)}→${(f1 / FPS).toFixed(1)} s; mínimo 2 s)`); });
blocos.forEach((B, k) => { const gap = (B.corpo ?? (B.fim + PASSO)) - B.f0; if (gap > VAZIA_Q) erro('MODAL VAZIA', k, B.f0, `"${B.tx}" só com o cabeçalho por ${(gap / FPS).toFixed(1)} s`); });
for (const p of await page.evaluate(() => window.__telaPares())) {
  if (p.fa == null || p.fb == null) continue; if (LIMIT && p.fa > nQ) continue;
  if (p.fa < p.fb - 2) erro('CONECTOR ANTES DO ELEMENTO', p.a, p.fa, `"${p.ta}" entra ${p.fb - p.fa} quadros antes de "${p.tb}" (T${p.sc})`); }
// SETA NO ROSTO (21/12): seta ▼ do kit (setaObjeto, animacoes.js) a < 12 px da caixa da cabeça (Bip01_Head ± 13 cm, projetada) — passe com o 3D a cada 6 quadros
if (await page.evaluate(() => [...document.querySelectorAll('div')].some(d => d.textContent === '▼'))) {
  await page.evaluate(async () => { const E = await import('./engine.js'); window.__telaE = E; });
  for (let f = Math.ceil((info.intro + 30) / 6) * 6; f <= nQ; f += 6) {
    const r = await page.evaluate(f => { window.__seek(f / 30); const E = window.__telaE, T3 = E.THREE, S = E.S, cam = E.cam, GL = document.getElementById('gl');
      const setas = [...document.querySelectorAll('div')].filter(d => d.textContent === '▼' && d.style.display !== 'none' && +(getComputedStyle(d).opacity) > .5);
      if (!setas.length || !GL) return null; cam.updateMatrixWorld();
      // cabeça (SETA NO ROSTO) só com o personagem à vista; a SETA FORA DO ALVO vale sempre
      let comS = !!(S && S.g && S.g.visible && S.pz && S.pz.bones && S.pz.bones.Bip01_Head); for (let p = comS ? S.g : null; p; p = p.parent) if (!p.visible) comS = false;
      let H = [-1e4, -1e4, -1e4, -1e4];
      if (comS) { S.g.updateMatrixWorld(true); const c = S.pz.bones.Bip01_Head.getWorldPosition(new T3.Vector3()), up = new T3.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), rt = new T3.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
        const sc = p => { const v = p.clone().project(cam); return [GL.offsetLeft + (v.x + 1) / 2 * GL.clientWidth, GL.offsetTop + (1 - v.y) / 2 * GL.clientHeight]; };
        const pts = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => sc(c.clone().addScaledVector(rt, .13 * a).addScaledVector(up, .13 * b))); H = [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))]; }
      // SETA FORA DO ALVO (21/12, EP60 T4 36,4 s: ▼ vermelho na água vazia, a boia já recolhida): raios da câmera na faixa logo abaixo da ponta
      // (± 18 px, até 60 px) têm de acertar um objeto (item, móvel, bicho, personagem, peça do mapa que não é chão); só chão, água, capim ou nada = fora
      const ray = new T3.Raycaster(), ndc = new T3.Vector2(), NAT = /tuft|grass|dandelion|nettle|clover|flower|weed|leaves|leaf|^e_|f_bushes|vegetation|blends_natural/i;
      const vis = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
      const nm = o => { for (let p = o; p && p !== E.scene; p = p.parent) { const u = p.userData || {}; if (S && p === S.g) return 'personagem'; const n = u.item || u.maoItem || u.tile || (u.anim && u.anim.key) || u.uid; if (n) return n; } return o.name || o.type; };
      const chao = o => { const t = (o.userData && o.userData.tile) || ''; if ((o.isInstancedMesh && o.renderOrder === -1) || /^(floors|blends)/.test(t) || (o.userData && o.userData.__chao)) return true;
        if (o.geometry && o.geometry.type === 'PlaneGeometry' && !t && !(o.userData && o.userData.item)) { const b = new T3.Box3().setFromObject(o), z = b.getSize(new T3.Vector3()); return z.y < .05 && z.x > 3; } return false; };
      const alvos = []; E.scene.traverse(o => { if (!(o.isMesh || o.isSprite) || o.isLine || o.isPoints || !vis(o)) return; const m = [].concat(o.material)[0];
        if (!m || m.visible === false || m.colorWrite === false || m.blending === T3.AdditiveBlending || (m.transparent && (m.depthWrite === false || (m.opacity ?? 1) < .3))) return;
        if (chao(o) || NAT.test(nm(o))) return; alvos.push(o); });
      const R2 = GL.getBoundingClientRect(), sx = 1080 / R2.width;
      const naPonta = b => { const cx = (b.left + b.right) / 2, y0 = b.bottom - 10, quem = new Map();
        for (let dy = 0; dy <= 60; dy += 6) for (const dx of [-18, -9, 0, 9, 18]) { const px = (cx + dx - R2.left) / R2.width, py = (y0 + dy - R2.top) / R2.height; if (px < 0 || px > 1 || py < 0 || py > 1) continue;
          ndc.set(px * 2 - 1, 1 - py * 2); ray.setFromCamera(ndc, cam); const h = ray.intersectObjects(alvos, false).find(x => x.point.y > -.05); if (h) { const n = nm(h.object); quem.set(n, (quem.get(n) || 0) + 1); } }
        return [...quem].sort((a, b) => b[1] - a[1]).map(x => x[0]); };
      return setas.map(d => { const b = d.getBoundingClientRect(), w = b.width, h = b.height, A = [b.left + w * .15, b.top + h * .2, b.right - w * .15, b.bottom - h * .2];
        const gx = Math.max(0, A[0] - H[2], H[0] - A[2]), gy = Math.max(0, A[1] - H[3], H[1] - A[3]); return { d: Math.round(Math.hypot(gx, gy)), A: A.map(Math.round), H: H.map(Math.round), alvo: naPonta(b), cor: d.style.color, ponta: [Math.round(((b.left + b.right) / 2 - R2.left) * sx), Math.round((b.bottom - R2.top) * sx)] }; }); }, f);
    (r || []).forEach(x => { if (x.d < 12) erro('SETA NO ROSTO', 'seta', f, `seta ▼ a ${x.d} px da cabeça do personagem (seta x ${x.A[0]}–${x.A[2]}, y ${x.A[1]}–${x.A[3]}; cabeça x ${x.H[0]}–${x.H[2]}, y ${x.H[1]}–${x.H[3]}; mín 12 px: seta ao lado do objeto, longe do rosto)`);
      if (!x.alvo.length) erro('SETA FORA DO ALVO', 'alvo' + x.cor, f, `seta ▼ (${x.cor}) com a ponta em x ${x.ponta[0]}, y ${x.ponta[1]} sobre chão, água ou nada: nenhum objeto até 60 px abaixo da ponta (± 18 px) — seta só enquanto o objeto citado está ali`); }); } }
const AJ = await page.evaluate(() => window.__TELA_AJUSTES || []);
// KICKER FALTANDO (21/12, 3ª revisão do EP60 F-3, regra T12): toda tomada com título leva o kicker "PROJECT ZOMBOID · TEMA" (.lab), inclusive a 1ª e a última
const KK = await page.evaluate(() => [...document.querySelectorAll('section.scene')].map((sec, k) => ({ k, tit: [...sec.querySelectorAll('.t1,.t2')].map(t => t.textContent.trim()).filter(Boolean).join(' / '),
  lab: [...sec.querySelectorAll('.lab')].map(l => l.textContent.trim()).filter(Boolean).join(' '), f0: (window.__CUTS || [])[k] ?? 0 })));
KK.forEach(s => { if (s.tit && !s.lab) erro('KICKER FALTANDO', 'kick' + s.k, s.f0, `T${s.k} tem título ("${s.tit}") sem o kicker "PROJECT ZOMBOID · TEMA" em cima (T12: toda tomada com título, inclusive a 1ª e a última; scenes[k].lab no cfg)`); });
// MODAL ANTES DA PALAVRA (21/12, 3ª revisão do EP60 F-1: "×¼" 1,2 s antes de "um quarto", "+15 ?" 1 s antes): a agenda do kit (ep-core.js) adianta a peça
// para ela ficar 2 s na tela quando a fala não dá; até 3 quadros é arredondamento, mais que isso a modal responde antes da voz = ERRO.
// Correção: a peça atravessa o corte (Q.esconde na tomada seguinte), a palavra vem antes na fala, ou a tomada fica mais longa. Sinal (→ × =) segue o elemento.
const ANTES_Q = 3;
AJ.forEach(([id, tipo, a, b]) => { if (tipo === 'sinal' || a == null || b >= a - ANTES_Q) return;
  erro('MODAL ANTES DA PALAVRA', 'antes' + id, b, `${id} (${tipo}) entra em ${(b / FPS).toFixed(2)} s, ${((a - b) / FPS).toFixed(2)} s antes da palavra (${(a / FPS).toFixed(2)} s): o kit adiantou para segurar 2 s até a saída (máx ${ANTES_Q} quadros); segurar a peça na tomada seguinte ou dar tempo depois da palavra`); });
await browser.close();

const fmt = f => (f / FPS).toFixed(1).padStart(5) + 's';
const L = [...ERR.values()].map(e => ({ ...e, t0: Math.min(...e.q), t1: Math.max(...e.q) })).sort((a, b) => a.t0 - b.t0);
const linhas = L.map(e => `ERRO ${fmt(e.t0)}${e.t1 > e.t0 ? ' a ' + fmt(e.t1) : '        '}  ${e.tipo}: ${e.m}`);
if (errs.length) linhas.push(...errs.slice(0, 5).map(x => 'ERRO página: ' + x.slice(0, 200)));
const cab = `TELA — episódio ${ep}${man.nome ? ' (' + man.nome + ')' : ''}: ${linhas.length} erro(s) · ${Math.ceil((nQ + 1) / PASSO)} quadros (a cada ${PASSO}), ${pal.size} palavras de título, ${vida.size} peças de modal/ficha · fim da transição ${info.trans != null ? (info.trans / FPS).toFixed(2) + ' s' : '(core antigo: ' + ((info.intro + 15) / FPS).toFixed(2) + ' s)'}`;
const infos = AJ.filter(([id, tipo, a, b]) => tipo === 'sinal' || a == null || b >= a - ANTES_Q).map(([id, tipo, a, b]) => `INFO ${fmt(b)}          kit ajustou ${id} (${tipo}): ${a != null ? (a / FPS).toFixed(2) + ' s' : 'sem at'} → ${(b / FPS).toFixed(2)} s`);
console.log(cab); linhas.forEach(l => console.log(l)); infos.forEach(l => console.log(l));
if (man.nome) { const dir = `out/Video ${ep} - ${man.nome}/inspecao`; try { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(`${dir}/tela.txt`, cab + '\n' + linhas.concat(infos).join('\n') + '\n');
  if (!LIMIT) fs.writeFileSync(`${dir}/kicker.json`, JSON.stringify({ fps: FPS, passo: PASSO, cortes: (info.cuts || []).slice(1), tomadas: KV })); } catch { } }
process.exit(linhas.length ? 1 : 0);
