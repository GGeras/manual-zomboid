// luz_portoes.mjs — portões de BRILHO E COR (grupo 5 de canal/portoes.md §7; regras L4, L5, L7, L8, L10–L14, L16, L19, A12, C10, C13, O2, V4, V6
// de canal/regras-de-cena.md). Arquivo próprio: o inspect.mjs segue com luz geral, vazio e enquadramento.
// Uso (de projeto/): node pipeline/luz_portoes.mjs NN [até_s]        PZ_CHROME e PZ_GPU como no inspect.mjs
// Saída: uma linha por achado "ERRO|ACEITO  t s  MENSAGEM — cena N", "N erro(s)" no fim (exit 1 com ERRO); cópia em out/Video NN - Nome/inspecao/luz.txt
// Como mede (tudo no mesmo quadro, sem mudar o episódio; o __seek seguinte refaz o quadro):
//   quadro normal (canvas reduzido a 540×960) + passe de IDs (cada malha numa cor, alvo de render sem MSAA) = máscara de personagem, bicho, alvo, pele, chão
//   sombra: o assunto some da cor mas continua fazendo sombra (A) e sem a sombra dele (B)
//   tabela: o mesmo quadro com as fontes apagadas na hora da tomada e ao meio-dia (relógio do kit), razão por canal no chão (linear, alvo float)
//   pisca: quadro f e f+1 com a câmera e as luzes de f; diferença fora do que se move de propósito
//   vinheta e clima: print da página (com o DOM) × canvas; com e sem a camada de clima
//   luz pulou: intensidade de toda luz em todo quadro de cada tomada (sem desenhar); no corte, o brilho do chão comum (último quadro × 1º, mesmo lugar)
//   costura: linha fina na diagonal do ladrilho dentro do mesmo chão (canvas no tamanho cheio); ficha × imagem: fonte acesa/apagada da ficha × quadro
//   tangente na cabeça (C13): no passe de IDs, borda de objeto (com contraste) a < 12 px (saída 1080) da silhueta da cabeça
// Amostras: 1º (+2), meio e último (−2) quadro de cada tomada (L15). Abertura fixa (EP.OFF) fora.
// Tabela de luz do jogo: assets/pz/luz_do_jogo.json (pipeline/pz/luz_do_jogo.py, ClimateMain.lua + latitude 38).
// Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]) -> ACEITO.
import { createRequire } from 'node:module';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ep = process.argv[2]; if (!ep) { console.error('uso: node pipeline/luz_portoes.mjs NN [até_s]'); process.exit(2); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(root);
const LIMIT = +(process.argv[3] || 0), INICIO = Date.now();
// REVISÃO SÓ DO QUE MUDOU (22/12): PZ_FAIXAS="12.1-18.4,40-48" (segundos) mede só esses trechos; quem decide é o revisar.py, pela impressão digital
const FX = (process.env.PZ_FAIXAS || '').split(',').filter(Boolean).map(x => x.split('-').map(Number)), fora = t => FX.length > 0 && !FX.some(([a, b]) => t >= a && t <= b);
const man = JSON.parse(fs.readFileSync(`ep${ep}.ep.json`, 'utf8'));
const cfg = fs.readFileSync(`ep${ep}.cfg.js`, 'utf8');
const T = JSON.parse(cfg.match(/T: (\[[^\]]*\])/)[1]), END = +((cfg.match(/END: ([\d.]+)/) || [0, 0])[1]);
let TOM = null; try { const j = JSON.parse(fs.readFileSync(`ep${ep}.tomadas.json`, 'utf8')); TOM = Array.isArray(j) ? j : j.tomadas || null; } catch { }
// cabeçalho do roteiro: estação, clima e luz (exterior/interior)
const HDR = {}; try { const f = fs.readdirSync('../roteiros').find(n => new RegExp(`^ep0*${+ep}[-.]`).test(n));
  const tx = fs.readFileSync('../roteiros/' + f, 'utf8'), m = tx.match(/^---\n([\s\S]*?)\n---/m) || tx.match(/^---\r?\n([\s\S]*?)\r?\n---/m);
  if (m) m[1].split(/\r?\n/).forEach(l => { const k = l.match(/^([a-zçãõé_]+):\s*(.*)$/i); if (k) HDR[k[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')] = k[2]; }); } catch { }
const EST = (() => { const s = String(HDR.estacao || '').toLowerCase(); if (/invern/.test(s)) return 'inverno'; if (/outon/.test(s)) return 'outono'; if (/primav/.test(s)) return 'primavera'; return 'verao'; })();
let LUZJ = null; try { LUZJ = JSON.parse(fs.readFileSync('assets/pz/luz_do_jogo.json', 'utf8')); } catch { }
// sem a tabela gerada: nascer/pôr do jogo (fidelidade §2: ErosionSeason, latitude 38) e nenhuma hora (LUZ FORA DA TABELA/COR FORA DA HORA pulados)
const SOL = { verao: [5.2, 19.8], outono: [6.5, 18.5], inverno: [7.8, 17.2], primavera: [6.5, 18.5] };
const TAB = LUZJ && LUZJ.estacoes && LUZJ.estacoes[EST];
const CFGP = { horas: TAB ? TAB.horas : null, nascer: TAB ? TAB.nascer : SOL[EST][0], por: TAB ? TAB.por : SOL[EST][1], est: EST };

// condição declarada da tomada i (ficha + cabeçalho): clima, interior, fonte apagada de propósito
const tomDe = i => (TOM || []).find(t => t.T === i) || (TOM || [])[i] || null;
function condTomada(i) { const t = tomDe(i) || {}, luzT = String(t.luz || ''), luzH = String(HDR.luz || '');
  const tx = (luzT + ' ' + String(t.clima || '') + ' ' + String(HDR.clima || '')).toLowerCase();
  const clima = /chuv/.test(tx) ? 'chuva' : /neve|nevasca/.test(tx) ? 'neve' : /neblina|névoa|nevoa/.test(tx) ? 'neblina' : /nublad/.test(tx) ? 'nublado' : null;
  const interior = /\binterior\b/i.test(luzT) || (!/\bexterior\b/i.test(luzT) && /\binterior\b/i.test(luzH) && !/\bexterior\b/i.test(luzH));
  const apagada = /apagad/i.test(JSON.stringify(t.objetos || '') + luzT + JSON.stringify(t.apagada || ''));
  const ficha = [t.lugar, t.luz, JSON.stringify(t.objetos || ''), t.apagada].map(x => String(x || '')).join(' · ');
  const fontes = (t.fontes || []).filter(f => f && f.id).map(f => ({ id: String(f.id), acesa: f.acende ? true : f.apaga ? false : f.acesa }));
  // luzTxt: o campo luz da ficha (FICHA × TABELA); muda: a ficha declara fonte que acende/apaga ou salto de hora (o corte pode mudar a luz)
  const muda = !!t.passagem || (t.fontes || []).some(f => f && (f.acende || f.apaga));
  return { clima, interior, apagada, ficha, fontes, luzTxt: luzT, muda }; }

const browser = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: process.env.PZ_GPU ? ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--enable-gpu-rasterization'] : ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; page.on('pageerror', e => errs.push(String(e)));
// teste do portão (mock): script injetado antes da página, como no cena_portoes.mjs
if (process.env.PZ_TESTE_INIT) await page.addInitScript({ path: path.resolve(process.env.PZ_TESTE_INIT) });
await page.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await page.waitForFunction(() => typeof window.__seek === 'function' && typeof window.__probe === 'function', null, { timeout: 60000 });
await page.evaluate(async () => { if (window.__ready) await window.__ready; await document.fonts.ready; });

// ---------------------------------------------------------------- sonda na página ----------------------------------------------------------------
await page.evaluate(async CFG => {
  const E = await import('./engine.js'), T3 = E.THREE, scene = E.scene, cam = E.cam, S = E.S;
  const cv = document.getElementById('gl') || document.querySelector('canvas');
  // o kit só é importado se o episódio já o carregou (mesma instância; importar num episódio sem kit mudaria a cena)
  const KIT = window.__SONS !== undefined ? await import('./tomada.js').catch(() => null) : null;
  // o renderer do motor não é exportado: vem pelo onBeforeRender da cena (encadeado com o da luzAutomatica)
  let R = null; { const prev = scene.onBeforeRender; scene.onBeforeRender = function (r, ...a) { R = r; return prev.call(this, r, ...a); }; }
  const W2 = 540, H2 = 960, N = W2 * H2;
  const seen = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const v1 = new T3.Vector3(), v2 = new T3.Vector3(), bb = new T3.Box3();
  const tela = p => { v1.copy(p).project(cam); return [(v1.x + 1) / 2 * W2, (1 - v1.y) / 2 * H2, v1.z]; };
  const raioPx = (p, r) => { const a = tela(p), up = new T3.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), b = tela(v2.copy(p).addScaledVector(up, r)); return Math.max(1.5, Math.hypot(a[0] - b[0], a[1] - b[1])); };
  const nomes = o => { const u = o.userData || {}; return [u.anim && u.anim.key, u.item, u.tile, u.uid, u.nome, u.maoItem, u.id, o.name].filter(x => typeof x === 'string' && x).join(' '); };
  const nome = o => { for (let p = o; p && p !== scene; p = p.parent) { const n = nomes(p); if (n) return n.split(' ')[0]; }
    const mt = Array.isArray(o.material) ? o.material[0] : o.material; return o.type + '(' + ((o.geometry && o.geometry.type) || '') + (mt && mt.type ? ', ' + mt.type : '') + ')'; };
  const acha = c => { if (c == null) return null; if (c === 'S' || (S && S.g && c === S.g.uuid)) return S.g; return scene.getObjectByProperty('uuid', c) || null; };
  const desenha = () => { window.__SEMDESENHO = false; E.draw(); };
  const k2 = document.createElement('canvas'); k2.width = W2; k2.height = H2; const x2 = k2.getContext('2d', { willReadFrequently: true });
  const lerTela = () => { x2.clearRect(0, 0, W2, H2); x2.drawImage(cv, 0, 0, W2, H2); return x2.getImageData(0, 0, W2, H2).data; };
  const Y = (d, i) => .2126 * d[i * 4] + .7152 * d[i * 4 + 1] + .0722 * d[i * 4 + 2];
  const lin = c => { c /= 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); };
  const lumRel = (d, i) => .2126 * lin(d[i * 4]) + .7152 * lin(d[i * 4 + 1]) + .0722 * lin(d[i * 4 + 2]);
  const f2 = x => x.toFixed(2).replace('.', ',');
  const fH = h => Math.floor(h) + ' h ' + String(Math.round((h % 1) * 60)).padStart(2, '0');
  const hsv = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0;
    if (d > 1e-6) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return [h, mx ? d / mx : 0, mx]; };
  const dilata = (M, r) => { const H = new Uint8Array(N), O = new Uint8Array(N);
    for (let y = 0; y < H2; y++) { let c = 0; const b = y * W2; for (let x = -r; x < W2; x++) { if (x + r < W2 && M[b + x + r]) c++; if (x - r - 1 >= 0 && M[b + x - r - 1]) c--; if (x >= 0) H[b + x] = c > 0 ? 1 : 0; } }
    for (let x = 0; x < W2; x++) { let c = 0; for (let y = -r; y < H2; y++) { if (y + r < H2 && H[(y + r) * W2 + x]) c++; if (y - r - 1 >= 0 && H[(y - r - 1) * W2 + x]) c--; if (y >= 0) O[y * W2 + x] = c > 0 ? 1 : 0; } }
    return O; };
  // ---------- materiais trocados só durante um passe (o alfa do desenho continua recortando: sprite não vira quadrado) ----------
  const ALFA = '#ifdef USE_MAP\n\tdiffuseColor.a *= texture2D( map, vMapUv ).a;\n#endif';
  const NADA = new T3.MeshBasicMaterial({ visible: false });
  // não tapa nada (brilho aditivo, véu, mancha de decalque): fora do passe de IDs
  const fantasma = m => m.blending === T3.AdditiveBlending || (m.transparent && m.depthWrite === false) || (m.transparent && (m.opacity ?? 1) < .3);
  const CACHE = new Map();
  const matDe = (o, om, k, tipo) => { const key = o.uuid + '|' + k + '|' + tipo; let m = CACHE.get(key); if (m) return m;
    const p = { map: om.map || null, alphaTest: om.alphaTest > 0 ? om.alphaTest : (om.map && om.transparent ? .5 : 0), fog: false };
    const sem = tipo === 'some' ? { colorWrite: false, depthWrite: false } : {};
    if (o.isSprite) m = new T3.SpriteMaterial({ ...p, ...sem });
    else if (tipo === 'branco') m = new T3.MeshLambertMaterial({ ...p, side: om.side, color: 0xffffff });
    else m = new T3.MeshBasicMaterial({ ...p, ...sem, side: om.side });
    if (om.map) { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', ALFA); }; m.customProgramCacheKey = () => 'lp-alfa'; }
    CACHE.set(key, m); return m; };
  const troca = (objs, f) => { const salvo = []; objs.forEach(o => { if (!o.material) return; salvo.push([o, o.material, o.instanceColor]); if (o.isInstancedMesh) o.instanceColor = null;
    const um = (om, k) => om ? f(o, om, k) : om; o.material = Array.isArray(o.material) ? o.material.map(um) : um(o.material, 0); });
    return () => salvo.forEach(([o, m, ic]) => { o.material = m; if (o.isInstancedMesh) o.instanceColor = ic; }); };
  const rtI = new T3.WebGLRenderTarget(W2, H2, { samples: 0 });
  let rtF = null; try { rtF = new T3.WebGLRenderTarget(W2, H2, { samples: 0, type: T3.FloatType }); } catch { }
  // render num alvo próprio (sem MSAA, saída linear) e lê de cima para baixo
  const renderRT = (rt, limpa) => { const bg = scene.background, fg = scene.fog, cc = R.getClearColor(new T3.Color()), ca = R.getClearAlpha(), ant = R.getRenderTarget();
    if (limpa) { scene.background = null; scene.fog = null; R.setClearColor(0x000000, 0); }
    try { R.setRenderTarget(rt); R.clear(); R.render(scene, cam); } finally { R.setRenderTarget(ant); scene.background = bg; scene.fog = fg; R.setClearColor(cc, ca); }
    const b = rt.texture.type === T3.FloatType ? new Float32Array(N * 4) : new Uint8Array(N * 4); R.readRenderTargetPixels(rt, 0, 0, W2, H2, b);
    const o = new b.constructor(N * 4), L = W2 * 4; for (let y = 0; y < H2; y++) o.set(b.subarray((H2 - 1 - y) * L, (H2 - y) * L), y * L); return o; };
  const desenhaveis = () => { const L = []; scene.traverse(o => { if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && o.visible) L.push(o); }); return L; };
  // passe de IDs: cada malha numa cor exata; fora = o que não entra (vira transparente)
  function passeId(fora, so) { const objs = desenhaveis(), lista = [null], idDe = new Map(); objs.forEach(o => { idDe.set(o, lista.length); lista.push(o); });
    const volta = troca(objs, (o, om, k) => { if (so) { if (!so.has(o) || om.visible === false) return NADA; }
      else if (o.isPoints || o.isLine || om.visible === false || fantasma(om) || (fora && fora.has(o))) return NADA;
      const id = idDe.get(o); let m;
      if (o.isLine || o.isPoints) { const key = o.uuid + '|lp|' + k; m = CACHE.get(key); if (!m) { m = o.isLine ? new T3.LineBasicMaterial({ fog: false }) : new T3.PointsMaterial({ size: om.size || 1, sizeAttenuation: om.sizeAttenuation !== false, fog: false }); CACHE.set(key, m); } }
      else m = matDe(o, om, k, 'id');
      m.color.setRGB((id & 255) / 255, ((id >> 8) & 255) / 255, ((id >> 16) & 255) / 255, T3.LinearSRGBColorSpace); return m; });
    const au = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; let b; try { b = renderRT(rtI, true); } finally { R.shadowMap.autoUpdate = au; volta(); }
    const ids = new Int32Array(N); for (let p = 0; p < N; p++) ids[p] = b[p * 4] | (b[p * 4 + 1] << 8) | (b[p * 4 + 2] << 16);
    return { ids, lista }; }
  // passe de posição (LUZ PULOU NO CORTE, 21/12): cada malha grava a posição no mundo (alvo float; sprite, linha e pontos fora: o ID diz quem está na frente)
  const POSC = new Map();
  const matPos = (o, om, k) => { const key = o.uuid + '|pos|' + k; let m = POSC.get(key); if (m) return m;
    m = new T3.MeshBasicMaterial({ map: om.map || null, alphaTest: om.alphaTest > 0 ? om.alphaTest : (om.map && om.transparent ? .5 : 0), side: om.side, fog: false, polygonOffset: !!om.polygonOffset, polygonOffsetFactor: om.polygonOffsetFactor || 0, polygonOffsetUnits: om.polygonOffsetUnits || 0, depthTest: om.depthTest !== false });
    m.onBeforeCompile = sh => { sh.vertexShader = 'varying vec3 vLpW;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvec4 lpW = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nlpW = instanceMatrix * lpW;\n#endif\nvLpW = (modelMatrix * lpW).xyz;');
      sh.fragmentShader = 'varying vec3 vLpW;\n' + sh.fragmentShader.replace('#include <map_fragment>', ALFA).replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor = vec4(vLpW, 1.0);'); };
    m.customProgramCacheKey = () => 'lp-pos' + (om.map ? '-m' : ''); POSC.set(key, m); return m; };
  function passePos() { if (!rtF) return null; const objs = desenhaveis();
    const volta = troca(objs, (o, om, k) => o.isSprite || o.isPoints || o.isLine || om.visible === false || fantasma(om) ? NADA : matPos(o, om, k));
    const au = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; try { return renderRT(rtF, true); } finally { R.shadowMap.autoUpdate = au; volta(); } }
  const marca = (lista, raizes, fora) => { const s = new Set(); raizes.forEach(r => r && r.traverse(m => s.add(m))); (fora || []).forEach(m => s.delete(m));
    const a = new Uint8Array(lista.length); lista.forEach((x, k) => { if (x && s.has(x)) a[k] = 1; }); return a; };
  const malhas = r => { const L = []; r.traverse(m => { if (m.isMesh || m.isSprite) L.push(m); }); return L; };
  // chão: ladrilhos de C.chao (InstancedMesh renderOrder −1), floors/blends, plano sem nome deitado (grama do motor)
  const CHAO = new Map(); const ehChao = o => { if (!o) return false; if (CHAO.has(o)) return CHAO.get(o); let r = false; const t = (o.userData && o.userData.tile) || '';
    if ((o.isInstancedMesh && o.renderOrder === -1) || /^(floors|blends)/.test(t)) r = true;
    else if (o.geometry && o.geometry.type === 'PlaneGeometry' && !t && !(o.userData && o.userData.item)) { bb.setFromObject(o); r = bb.getSize(v1).y < .05 && bb.getSize(v1).x > 3; }
    CHAO.set(o, r); return r; };
  // ---------- água: impressão digital dos ladrilhos de água do jogo (paletas: pisos com "agua"; a mesma do cena_portoes.mjs) ----------
  const PALT = await import('./assets/tiles/paletas.js').then(m => m.default).catch(() => null), AGUA = [], TEXA = new Map(), AGUA_T = new Map();
  const nomesAgua = PALT ? [...new Set(Object.entries(PALT.pisos || {}).filter(([k, v]) => /agua/i.test(k + ' ' + (v.nome || ''))).flatMap(([, v]) => v.sprites || []))] : [];
  await Promise.all(nomesAgua.map(n => new Promise(res => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
    AGUA.push({ w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data }); res(); }; im.onerror = res; im.src = './assets/tiles/' + n + '.png'; })));
  const dadosT = t => { if (TEXA.has(t)) return TEXA.get(t); let A = null; const im = t && t.image;
    try { if (im && im.width) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); A = { w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data }; } } catch { }
    if (A || (im && im.width)) TEXA.set(t, A); return A; };
  const ehAgua = o => { const m = o && (Array.isArray(o.material) ? o.material[0] : o.material), t = m && m.map; if (!t) return false; if (AGUA_T.has(t)) return AGUA_T.get(t); const A = dadosT(t); if (!A) return false;
    const ok = AGUA.some(w => { if (w.w !== A.w || w.h !== A.h) return false; const cx = w.w >> 1, cy = w.h - 32; let n = 0;
      for (const [dx, dy] of [[0, 0], [-16, 0], [16, 0], [0, -6], [0, 6], [-30, 0], [30, 0], [-8, -4], [8, 4]]) { const i = ((cy + dy) * w.w + cx + dx) * 4; if (w.d[i + 3] < 250) continue; n++;
        if (Math.abs(w.d[i] - A.d[i]) > 6 || Math.abs(w.d[i + 1] - A.d[i + 1]) > 6 || Math.abs(w.d[i + 2] - A.d[i + 2]) > 6) return false; } return n >= 5; });
    AGUA_T.set(t, ok); return ok; };
  // ---------- tabela de luz do jogo ----------
  const HORAS = CFG.horas;
  const tab = h => { if (!HORAS) return null; h = ((h % 24) + 24) % 24; let i = 0; while (i < HORAS.length - 2 && HORAS[i + 1][0] <= h) i++;
    const a = HORAS[i], b = HORAS[i + 1], t = Math.max(0, Math.min(1, (h - a[0]) / ((b[0] - a[0]) || 1))); return a.map((x, k) => x + (b[k] - x) * t); };
  const LIM_LAMP = CFG.por - 1.2;
  const NOITE_H = HORAS ? (HORAS.find(r => r[0] > CFG.por && r[1] <= .3) || [null])[0] : null;
  const condicao = (o, hora) => { const tb = hora != null ? tab(hora) : null, rot = String(o.rotulo || '');
    const interior = !!o.interior || /interior/.test(rot), clima = o.clima || (/chuva/.test(rot) ? 'chuva' : null);
    let noite = null, dia = null, escuro = null;
    if (hora != null) { const amb = tb ? tb[1] : (hora > CFG.nascer && hora < CFG.por ? 1 : .15); noite = amb < .5; dia = amb >= .95 && hora > CFG.nascer + .5 && hora < CFG.por - .3; escuro = amb < .5 || hora >= LIM_LAMP || hora < CFG.nascer; }
    else if (rot) { noite = /noite/.test(rot); dia = /dia/.test(rot) && !noite; escuro = noite; }
    return { tb, hora, interior, clima, noite, escuro, diaLimpo: dia == null ? null : dia && !interior && !clima,
      semSol: noite == null && !interior && !clima ? null : !!noite || interior || ['chuva', 'nublado', 'neblina'].includes(clima), mancha: noite == null || !(window.EP && window.EP.manchaSombra) ? null : !noite }; };   // 22/12 (Bruno): sem mancha redonda; só a sombra 3D do sol. A mancha só é cobrada de quem a liga (EP.manchaSombra)
  // ---------- luzes e fontes ----------
  const luzes = () => { const L = []; scene.traverse(o => { if (o.isLight) L.push(o); }); return L; };
  const ativa = l => seen(l) && l.intensity > 1e-3;
  const pontuais = () => luzes().filter(l => ativa(l) && (l.isPointLight || l.isSpotLight));
  const FONTE = /lantern|lampi|lamp|candle|(^|[^a-z])velas?([^a-z]|$)|campfire|fogueira|fire|fogo|torch|tocha|flashlight|lanterna|fireplace|lareira|stove|fog[aã]o|lighting|lamppost|poste|bulb|l[aâ]mpada|abajur|lumin|television|flare|lighter|isqueiro|brasa|forge|forja|kiln|forno|window|janela/i;
  const FOGO = /campfire|fogueira|candle|(^|[^a-z])velas?([^a-z]|$)|torch|tocha|lantern|lampi/i;
  // C13: o que não é "objeto de contraste" para a tangente (planta, árvore, água, fogo, fumaça, clima)
  const TANG_FORA = /vegetation|e_newgrass|d_plants|f_bushes|f_trees|tree|[aá]rvore|bush|grass|tuft|plant|flower|weed|fern|leaf|leaves|water|agua|água|lago|fire|fogo|flame|chama|smoke|fuma|chuva|rain|neve|snow|n[eé]voa|fog/i;
  // peças do jogo que são fonte pelo apelido (cenarios.js PECAS_JOGO: fogueira = camping_01_4 acesa) — o ladrilho não traz "campfire" no nome
  const C = await import('./cenarios.js').catch(() => ({})), TILE_FOGO = new Set();
  Object.entries(C.PECAS_JOGO || {}).forEach(([k, v]) => { if (/fogueira|vela|lampi|lareira|fog[aã]o|tocha/i.test(k) && Array.isArray(v) && Array.isArray(v[1])) v[1].forEach(x => TILE_FOGO.add(Array.isArray(x) ? x[0] : x)); });
  const nomesF = o => { const n = nomes(o), t = o.userData && o.userData.tile; return TILE_FOGO.has(t) ? n + ' campfire' : n; };
  const nomeados = rx => { const L = []; scene.traverse(o => { if (o === scene || !seen(o)) return; const n = nomesF(o); if (n && rx.test(n)) L.push(o); }); return L; };
  const centro = o => { bb.setFromObject(o); return bb.isEmpty() ? o.getWorldPosition(new T3.Vector3()) : bb.getCenter(new T3.Vector3()); };
  const naTela = c => { const s = tela(c); return s[2] < 1 && s[0] > 0 && s[0] < W2 && s[1] > 0 && s[1] < H2; };
  const nomeLuz = l => { if (l === E.sun) return 'sol'; if (l === E.hemi) return 'céu (hemisférica)'; if (l.name) return l.name; const p = l.getWorldPosition(new T3.Vector3());
    let m = null, d0 = 1.5; nomeados(FONTE).forEach(o => { const c = centro(o), d = Math.hypot(c.x - p.x, c.z - p.z); if (d < d0 && perto(p, c, 1.5)) { d0 = d; m = o; } });
    return l.type + (m ? ' de ' + nome(m) : ' em (' + p.x.toFixed(1) + ', ' + p.y.toFixed(1) + ', ' + p.z.toFixed(1) + ')'); };
  const perto = (lp, c, r) => Math.hypot(lp.x - c.x, lp.z - c.z) <= r && lp.y - c.y >= -.5 && lp.y - c.y <= 2;
  const visS = () => !!(S && S.g && seen(S.g) && S.pz && S.pz.bones);
  const osso = n => S.pz.bones[n] ? S.pz.bones[n].getWorldPosition(new T3.Vector3()) : null;
  // mancha de sombra (V6): malha chata e escura no chão sob o corpo (ou com nome/userData de mancha/sombra)
  const manchas = (x, z, gy) => { const L = []; scene.traverse(m => { if (!m.isMesh || m.isSkinnedMesh || m.isInstancedMesh || !seen(m)) return; const u = m.userData || {};
    if (/^(floors|blends)/.test(u.tile || '')) return; bb.setFromObject(m); const sz = bb.getSize(v1); if (sz.y > .05 || Math.max(sz.x, sz.z) > 3 || Math.max(sz.x, sz.z) < .15) return;
    if (Math.abs(bb.min.y - gy) > .15 || x < bb.min.x || x > bb.max.x || z < bb.min.z || z > bb.max.z) return; const mt = Array.isArray(m.material) ? m.material[0] : m.material;
    const escura = mt && mt.transparent && mt.color && (mt.color.r + mt.color.g + mt.color.b) / 3 < .2;
    if (escura || u.mancha || /sombra|shadow|mancha/i.test(nomes(m))) L.push(m); }); return L; };
  const sujeitos = () => { const L = []; if (visS()) { const pel = osso('Bip01_Pelvis') || S.g.getWorldPosition(new T3.Vector3()); L.push({ nome: 'personagem', raiz: S.g, eS: true, x: pel.x, z: pel.z, y: S.g.getWorldPosition(v2).y }); }
    scene.traverse(o => { if (!o.userData.anim || !seen(o) || o === (S && S.g)) return; for (let p = o.parent; p; p = p.parent) if (p.userData && p.userData.anim) return; const an = o.userData.anim; bb.makeEmpty();
      if (an.order && an.order.length) an.order.forEach(b => bb.expandByPoint(b.getWorldPosition(v1))); else bb.setFromObject(o); if (bb.isEmpty()) return;
      const c = bb.getCenter(new T3.Vector3()); L.push({ nome: an.key || 'bicho', raiz: o, x: c.x, z: c.z, y: o.getWorldPosition(v2).y }); });
    (E.Z || []).forEach(z => { if (z.g && seen(z.g)) { const p = z.g.getWorldPosition(new T3.Vector3()); L.push({ nome: 'zumbi', raiz: z.g, x: p.x, z: p.z, y: p.y }); } });
    return L; };
  // pixels de chão visível em volta do ponto p (raio r m), com os assuntos fora do passe de IDs
  const chaoOk = (o, gy) => { if (!o) return false; if (ehChao(o)) return true; bb.setFromObject(o); const s = bb.getSize(v1); return s.y < .12 && Math.abs(bb.max.y - gy) < .12; };
  const mancha = (I, p, r, gy) => { const s = tela(p); if (s[2] > 1 || s[0] < 3 || s[0] > W2 - 4 || s[1] < 3 || s[1] > H2 - 4) return null; const rp = Math.max(2, raioPx(p, r));
    const L = []; let n = 0; for (let y = Math.floor(s[1] - rp); y <= s[1] + rp; y++) for (let x = Math.floor(s[0] - rp); x <= s[0] + rp; x++) { if (x < 0 || y < 0 || x >= W2 || y >= H2 || Math.hypot(x - s[0], y - s[1]) > rp) continue; n++;
      const q = y * W2 + x; if (chaoOk(I.lista[I.ids[q]], gy)) L.push(q); } return n && L.length >= Math.max(4, n * .5) ? L : null; };
  const media = (d, L) => { let s = 0; L.forEach(q => { s += Y(d, q); }); return s / L.length; };
  const sunDir = () => (window.SOL_DIR ? window.SOL_DIR.clone() : E.sun.position.clone().sub(E.sun.target.position)).normalize();

  // ================================================== medir: um quadro (já posto pelo __seek do Node) ==================================================
  // caixas da interface com tinta (escala 540): texto (caixas das linhas), fundo, borda ou imagem; contêiner transparente (a faixa do título) não tapa a cena
  const caixasUI = () => { const UI = [];
    const visOp = e => { let op = 1; for (let p = e; p && p !== document.body; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; op *= +cs.opacity; } return op; };
    const poe = b => { if (b.width >= 2 && b.height >= 2 && !(b.width > 1000 && b.height > 1500)) UI.push([b.left / 2 - 4, b.top / 2 - 4, b.right / 2 + 4, b.bottom / 2 + 4]); };
    document.querySelectorAll('body *').forEach(e => { if (e === cv || e.contains(cv) || e === SHADE || e.id === 'vig' || e.id === 'cutflash') return; const cs = getComputedStyle(e);
      const tinta = e.tagName === 'IMG' || e.tagName === 'CANVAS' || e.tagName === 'svg' || cs.backgroundImage !== 'none' || !/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(cs.backgroundColor) || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0;
      const txt = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()); if (!tinta && !txt.length) return; if (visOp(e) < .05) return;
      if (tinta) poe(e.getBoundingClientRect()); txt.forEach(n => { const rg = document.createRange(); rg.selectNodeContents(n); [...rg.getClientRects()].forEach(poe); }); });
    return UI; };
  async function medir(o) { const out = [], tom = window.__tomada || null, hora = tom && tom.hora != null ? +tom.hora : null;
    const info = { kit: !!tom, hora: hora != null, tabela: false };
    if (cv.style.visibility === 'hidden') return { out, info: { ...info, oculto: 1 } };
    const cd = condicao(o, hora); scene.updateMatrixWorld(true); cam.updateMatrixWorld();
    desenha(); const C0 = lerTela(); const I = passeId(); let sY = 0; for (let p = 0; p < N; p++) sY += Y(C0, p); const mediaQ = sY / N;
    const Sv = visS() && naTela(osso('Bip01_Pelvis') || S.g.position);
    // ---- ITEM DA MÃO APAGADO (21/12, 4ª revisão do EP60 P-7: à noite o robalo na mão virou silhueta preta e lia como facão): brilho médio do item
    // da mão (máscara do grupo maoItem do kit) e do fundo em volta (anel de 8 px, fora do corpo); o Node compara com o mesmo item numa tomada de dia
    if (Sv) { const its = []; S.g.traverse(o => { if (o.userData && o.userData.maoItem && seen(o)) its.push(o); }); info.mao = {};
      for (const g of its) { const mk = marca(I.lista, [g]), M0 = new Uint8Array(N); let n = 0, si = 0; for (let p = 0; p < N; p++) if (mk[I.ids[p]]) { M0[p] = 1; n++; si += Y(C0, p); }
        if (n < 60) continue; const D8 = dilata(M0, 8), mS = marca(I.lista, [S.g]); let nb = 0, sb = 0; for (let p = 0; p < N; p++) if (D8[p] && !M0[p] && !mS[I.ids[p]]) { nb++; sb += Y(C0, p); }
        if (nb < 60) continue; info.mao[g.userData.maoItem] = [+(si / n).toFixed(1), +(sb / nb).toFixed(1), n];
        // pixels (tela 540 × 960) do item e do anel para o portão do VÍDEO (ITEM DA MÃO APAGADO NO VÍDEO), até 300 de cada
        const Li = [], Lb = []; for (let p = 0; p < N; p++) { if (M0[p]) Li.push([p % W2, p / W2 | 0]); else if (D8[p] && !mS[I.ids[p]]) Lb.push([p % W2, p / W2 | 0]); }
        const sub = L => L.filter((_, j) => j % Math.max(1, Math.floor(L.length / 300)) === 0); (info.maoPx ??= {})[g.userData.maoItem] = { i: sub(Li), b: sub(Lb) }; }
      info.maoAmb = hora != null && HORAS ? +tab(hora)[1].toFixed(3) : null; }
    // ---- L10 ASSUNTO ESCURO: bicho da ação e alvo pela máscara (personagem já é o PERSONAGEM MAIS ESCURO QUE O FUNDO do inspect)
    if (tom) { const al = []; if (tom.bicho_acao) al.push(['bicho da ação', acha(tom.bicho_acao)]); if (tom.alvo && tom.alvo.uuid) al.push(['alvo', acha(tom.alvo.uuid)]);
      for (const [qual, ob] of al) { if (!ob || !seen(ob) || ob === S.g) continue; const mk = marca(I.lista, [ob]); let n = 0, s = 0; for (let p = 0; p < N; p++) if (mk[I.ids[p]]) { n++; s += Y(C0, p); }
        if (n >= 150 && s / n < .8 * mediaQ) out.push(`ASSUNTO ESCURO: ${qual} ${nome(ob)} com brilho ${Math.round(s / n)} × quadro ${Math.round(mediaQ)} (mín 0,8 × o quadro)`); } }
    // ---- L11 PELE ESTOURADA e L12 LUZ POR BAIXO (máscara da malha do corpo: rosto e mãos)
    if (Sv) { const corpo = S.pz.meshes && S.pz.meshes.body, mc = marca(I.lista, corpo ? [corpo] : []), mS = marca(I.lista, [S.g]);
      const cab = osso('Bip01_Head'); if (cab) cab.y += .06;
      const zona = (c, r, mk, fora) => { const L = []; if (!c) return L; const s = tela(c), rp = raioPx(c, r);
        for (let y = Math.floor(s[1] - rp); y <= s[1] + rp; y++) for (let x = Math.floor(s[0] - rp); x <= s[0] + rp; x++) { if (x < 0 || y < 0 || x >= W2 || y >= H2 || Math.hypot(x - s[0], y - s[1]) > rp) continue;
          const q = y * W2 + x; if (mk[I.ids[q]] && !(fora && fora.has(q))) L.push(q); } return L; };
      const rosto = zona(cab, .15, mc), pele = [...rosto, ...zona(osso('Bip01_L_Hand'), .1, mc), ...zona(osso('Bip01_R_Hand'), .1, mc)];
      if (pele.length >= 25) { const v = pele.map(q => Y(C0, q)).sort((a, b) => a - b), pico = v[Math.floor(v.length * .98)];
        if (pico > 240) out.push(`PELE ESTOURADA: pico ${Math.round(pico)} na pele do rosto e das mãos (máx 240)`); }
      const peito = zona(osso('Bip01_Spine2') || osso('Bip01_Spine1'), .17, mS, new Set(rosto)), gy = S.g.getWorldPosition(new T3.Vector3()).y, pc = osso('Bip01_Spine2') || osso('Bip01_Spine1');
      if (rtF && rosto.length >= 15 && peito.length >= 15 && pc) for (const l of pontuais()) { const p = l.getWorldPosition(new T3.Vector3());
        if (Math.hypot(p.x - S.g.position.x, p.z - S.g.position.z) >= 1 || p.y >= pc.y) continue;
        const ls = luzes().map(x => [x, x.intensity]); ls.forEach(([x]) => { if (x !== l) x.intensity = 0; }); const volta = troca(malhas(S.g), (ob, om, k) => matDe(ob, om, k, 'branco'));
        let F = null; try { F = renderRT(rtF, false); } catch { } finally { volta(); ls.forEach(([x, i]) => { x.intensity = i; }); }
        if (!F) continue; const ir = L => L.reduce((s, q) => s + .2126 * F[q * 4] + .7152 * F[q * 4 + 1] + .0722 * F[q * 4 + 2], 0) / L.length, a = ir(rosto), b = ir(peito);
        if (a > b * 1.05 + 1e-3) out.push(`LUZ POR BAIXO: rosto ${f2(a)} × peito ${f2(b)} de luz da fonte a ${f2(p.y - gy)} m do chão e ${f2(Math.hypot(p.x - S.g.position.x, p.z - S.g.position.z))} m dele (rosto ≤ peito)`); } }
    // ---- C13 TANGENTE NA CABEÇA (22/12): borda de outro objeto (pedra, poste, cerca, móvel) a < 12 px (saída 1080 = 6 px nesta tela de 540) da
    // silhueta da cabeça. Silhueta = pixels do personagem (passe de IDs) a ≤ 13 cm do centro da cabeça; borda = pixel do objeto com vizinho de
    // outra coisa (o personagem não conta) e ≥ 15 de brilho entre os dois lados. Fora: chão, peça chata (< 12 cm), água, planta e árvore, fogo,
    // efeito, bicho, zumbi e o item da mão (é do personagem)
    if (Sv) { const hb = osso('Bip01_Head'), hn = osso('Bip01_HeadNub'), hc = hb && (hn ? hb.clone().add(hn).multiplyScalar(.5) : hb.clone().add(new T3.Vector3(0, .09, 0)));
      const sc = hc && tela(hc), rp = hc ? raioPx(hc, .13) : 0, D = 6;
      if (hc && sc[2] < 1 && sc[0] > -rp && sc[0] < W2 + rp && sc[1] > -rp && sc[1] < H2 + rp) { const mC = marca(I.lista, [S.g]);
        const x0 = Math.max(1, Math.floor(sc[0] - rp - D - 1)), x1 = Math.min(W2 - 2, Math.ceil(sc[0] + rp + D + 1)), y0 = Math.max(1, Math.floor(sc[1] - rp - D - 1)), y1 = Math.min(H2 - 2, Math.ceil(sc[1] + rp + D + 1));
        const cab = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (mC[I.ids[y * W2 + x]] && Math.hypot(x - sc[0], y - sc[1]) <= rp) cab.push([x, y]);
        const OK = new Map(), objOk = ob => { if (!ob) return false; if (OK.has(ob)) return OK.get(ob); let r = !ob.isPoints && !ob.isLine && !ehChao(ob) && !ehAgua(ob);
          if (r) for (let q = ob; q && q !== scene; q = q.parent) { const u = q.userData || {}; if (q === S.g || u.anim || u.maoItem || (u.uid && /^efeito\./.test(u.uid)) || (E.Z || []).some(z => z.g === q)) { r = false; break; } }
          if (r && TANG_FORA.test(nomesF(ob) + ' ' + nome(ob))) r = false;
          if (r) { bb.setFromObject(ob); if (bb.isEmpty() || bb.getSize(v1).y < .12) r = false; }
          OK.set(ob, r); return r; };
        let pior = null;
        if (cab.length >= 6) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const p = y * W2 + x, id = I.ids[p], ob = I.lista[id]; if (!objOk(ob)) continue;
          let borda = false; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q2 = (y + dy) * W2 + x + dx, i2 = I.ids[q2]; if (i2 === id || mC[i2]) continue; if (Math.abs(Y(C0, p) - Y(C0, q2)) >= 15) { borda = true; break; } }
          if (!borda) continue; let dm = Infinity; for (const [cx, cy] of cab) { const dd = Math.hypot(x - cx, y - cy); if (dd < dm) dm = dd; }
          if (dm < D && (!pior || dm < pior.d)) pior = { d: dm, ob }; }
        if (pior) out.push(`TANGENTE NA CABEÇA: borda de ${nome(pior.ob)} a ${Math.round(pior.d * 2)} px da silhueta da cabeça (mín 12 px na saída 1080: pedra, poste, cerca e borda de móvel longe da cabeça)`); } }
    // ---- L4 / V6 sombras: só a 3D (Bruno 22/12). A (assunto some, sombra fica) e B (sem a sombra dele); disco sob o corpo é erro
    const SJ = sujeitos().filter(s => naTela(new T3.Vector3(s.x, s.y, s.z))); info.cond = cd.diaLimpo != null || cd.semSol != null;
    SJ.forEach(s => { if (manchas(s.x, s.z, s.y).some(m => m.userData.sombraJogo || m.geometry?.type === 'CircleGeometry')) out.push(`SOMBRA REDONDA: ${s.nome} com disco no chão (só a sombra 3D)`); });
    if (SJ.length && cd.semSol) {
      const fora = new Set(); SJ.forEach(s => malhas(s.raiz).forEach(m => fora.add(m)));
      const IF = passeId(fora), sd = sunDir(), sl = Math.hypot(sd.x, sd.z) || 1;
      SJ.forEach(s => { s.lado = E.sun.castShadow && ativa(E.sun) ? [.5, 1, 1.5].map(d => mancha(IF, new T3.Vector3(s.x - sd.x / sl * d, s.y, s.z - sd.z / sl * d), .08, s.y)).filter(Boolean) : []; });
      const usa = SJ.filter(s => s.lado.length);
      if (usa.length) { const corpos = [...fora], cs = corpos.map(m => m.castShadow);
        const volta = troca(corpos, (ob, om, k) => matDe(ob, om, k, 'some')); let A, B;
        try { desenha(); A = lerTela(); corpos.forEach(m => { m.castShadow = false; }); desenha(); B = lerTela(); }
        finally { volta(); corpos.forEach((m, k) => { m.castShadow = cs[k]; }); desenha(); }
        usa.forEach(s => { let mn = 1; s.lado.forEach(L => { const a = media(A, L), b = media(B, L); if (b >= 8) mn = Math.min(mn, a / b); });
          if (mn < .9) out.push(`SOMBRA DE SOL FORA DA CONDIÇÃO: ${s.nome} faz sombra de sol (${f2(mn)} do chão, mín 0,9) em ${cd.noite ? 'noite' : cd.interior ? 'interior' : cd.clima}`); }); } }
    // ---- L14 LUZ SEM FONTE
    const fc = nomeados(FONTE).map(x => [x, centro(x)]);
    for (const l of luzes()) { if (!ativa(l)) continue;
      if (l.isDirectionalLight) { if (l !== E.sun) out.push(`LUZ SEM FONTE: luz direcional a mais (${nomeLuz(l)}); só o sol da hora`); continue; }
      if (l.isHemisphereLight) { if (l !== E.hemi) out.push('LUZ SEM FONTE: céu (hemisférica) a mais; só o céu da hora'); continue; }
      if (l.isAmbientLight || l.isLightProbe) continue;
      const p = l.getWorldPosition(new T3.Vector3()); let dono = false; for (let q = l.parent; q && q !== scene; q = q.parent) if (FONTE.test(nomesF(q))) dono = true;
      if (!dono && !fc.some(([, c]) => perto(p, c, 1.2))) out.push(`LUZ SEM FONTE: ${l.type} força ${f2(l.intensity)} em (${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)}) sem objeto-fonte do jogo a ≤ 1,2 m (na altura, até 2 m acima)`); }
    // ---- L8 LAMPIÃO DE DIA, L7 FONTE APAGADA, L13 LUZ NA MÃO APAGADA
    const PL = pontuais(), acesa = (c, r) => PL.some(l => perto(l.getWorldPosition(v2), c, r));
    nomeados(/lantern|lampi/i).forEach(x => { const c = centro(x); if (!naTela(c) || !acesa(c, 1)) return;
      if (cd.interior) return;
      if (hora != null && hora < LIM_LAMP && hora > CFG.nascer) out.push(`LAMPIÃO DE DIA: ${nome(x)} aceso às ${fH(hora)} (acende a partir de ${fH(LIM_LAMP)} no ${CFG.est === 'verao' ? 'verão' : CFG.est})`);
      else if (hora == null && cd.diaLimpo) out.push(`LAMPIÃO DE DIA: ${nome(x)} aceso em cena de dia (${o.rotulo})`); });
    if (!o.apagada) nomeados(FOGO).forEach(x => { const c = centro(x); if (!naTela(c)) return; if (/lantern|lampi/i.test(nome(x)) && !(cd.escuro || cd.interior)) return;
      for (let q = x.parent; q; q = q.parent) if (q === S.g) return;
      if (!acesa(c, 1.2)) out.push(`FONTE APAGADA: ${nome(x)} sem luz própria a ≤ 1,2 m (fonte do jogo entra acesa e ilumina; apagada só com "apagada: motivo" na ficha)`); });
    if (tom && tom.maos && (cd.escuro || cd.interior)) ['R', 'L'].forEach(ld => { const it = tom.maos[ld]; if (!it || !/lantern|lamp|flashlight|torch|lanterna|candle|vela|lampi/i.test(it.item || '')) return;
      const me = acha(it.uuid); if (!me || !seen(me)) return; if (!acesa(centro(me), .3)) out.push(`LUZ NA MÃO APAGADA: ${it.item} na mão ${ld === 'R' ? 'direita' : 'esquerda'} sem luz ativa a ≤ 0,3 m`); });
    // ---- C10 CONTRALUZ
    if (Sv && ativa(E.sun) && cd.noite !== true) { const d = sunDir(), el = Math.asin(Math.max(-1, Math.min(1, d.y))) * 180 / Math.PI;
      if (el < 25 && el > -5) { const fw = cam.getWorldDirection(new T3.Vector3()), fl = Math.hypot(fw.x, fw.z) || 1, sl = Math.hypot(d.x, d.z) || 1;
        const an = Math.acos(Math.max(-1, Math.min(1, (fw.x * d.x + fw.z * d.z) / fl / sl))) * 180 / Math.PI, fr = S.g.getWorldDirection(new T3.Vector3());
        const costas = (fr.x * fw.x + fr.z * fw.z) / (Math.hypot(fr.x, fr.z) || 1) / fl > .5;
        if (an < 45 && costas) out.push(`CONTRALUZ: sol a ${Math.round(el)}° de altura e a ${Math.round(an)}° do rumo da câmera, personagem de costas (sol < 25°: câmera a ≥ 45° do sol)`); } }
    // ---- A12 CLIMA SEM CHÃO
    if (o.clima === 'neve') { let n = 0, b = 0; for (let p = 0; p < N; p++) { if (!ehChao(I.lista[I.ids[p]])) continue; n++; const r = C0[p * 4], g = C0[p * 4 + 1], bl = C0[p * 4 + 2], mx = Math.max(r, g, bl);
        if (Y(C0, p) >= 190 && (mx - Math.min(r, g, bl)) / (mx || 1) < .18) b++; }
      if (n > 2000 && b / n < .3) out.push(`CLIMA SEM CHÃO: neve com ${Math.round(b / n * 100)}% do chão branco (mín 30%)`); }
    if (o.clima === 'chuva') { let poca = 0; scene.traverse(m => { if (!m.isMesh || !seen(m)) return; const mt = Array.isArray(m.material) ? null : m.material;
        if (/po[cç]a|puddle/i.test(nomes(m)) || (mt && mt.isMeshBasicMaterial && mt.transparent && mt.map && m.geometry && m.geometry.type === 'PlaneGeometry')) { bb.setFromObject(m); if (bb.getSize(v1).y < .03 && naTela(bb.getCenter(v2))) poca++; } });
      if (!poca) out.push('CLIMA SEM CHÃO: chuva sem poça no chão do quadro'); }
    // ---- V4 LUZ FORA DA TABELA e L14 COR FORA DA HORA: chão sem fonte na hora da tomada ÷ o mesmo chão ao meio-dia (fontes apagadas nos dois)
    const L = KIT && typeof KIT.luz === 'function' && hora != null ? KIT.luz() : null;
    if (L && typeof L.hora === 'function' && rtF && HORAS && !cd.interior) {
      const ls = luzes().filter(l => l.isPointLight || l.isSpotLight).map(l => [l, l.intensity]), ad = [];
      scene.traverse(x => { const m = x.material; if (x.visible && m && !Array.isArray(m) && m.blending === T3.AdditiveBlending) { ad.push(x); x.visible = false; } });
      let FH = null, FN = null; try { ls.forEach(([l]) => { l.intensity = 0; }); FH = renderRT(rtF, false); L.hora(12.5); ls.forEach(([l]) => { l.intensity = 0; }); FN = renderRT(rtF, false); } catch { }
      ad.forEach(x => { x.visible = true; }); ls.forEach(([l, i]) => { l.intensity = i; });
      await window.__seek(o.t);
      if (FH && FN) { const rr = [[], [], [], []], cx = (p, dx, dy) => { const x = p % W2 + dx, y = (p / W2 | 0) + dy; return x >= 0 && y >= 0 && x < W2 && y < H2 && ehChao(I.lista[I.ids[y * W2 + x]]); };
        for (let p = 0; p < N; p += 2) { if (!ehChao(I.lista[I.ids[p]]) || !cx(p, 3, 0) || !cx(p, -3, 0) || !cx(p, 0, 3) || !cx(p, 0, -3)) continue;
          const h = [FH[p * 4], FH[p * 4 + 1], FH[p * 4 + 2]], n = [FN[p * 4], FN[p * 4 + 1], FN[p * 4 + 2]], yn = .2126 * n[0] + .7152 * n[1] + .0722 * n[2];
          if (yn < .01 || n.some(c => c < .002)) continue; for (let c = 0; c < 3; c++) rr[c].push(h[c] / n[c]); rr[3].push((.2126 * h[0] + .7152 * h[1] + .0722 * h[2]) / yn); }
        if (rr[3].length >= 400) { info.tabela = true; const med = a => { a.sort((x, y) => x - y); return a[a.length >> 1]; }, tela = x => Math.pow(Math.max(0, x), 1 / 2.2);
          const [rR, rG, rB, rY] = rr.map(med).map(tela), tN = tab(12.5), tb = cd.tb, amb = tb[1];
          const Lc = [rR * tN[2], rG * tN[3], rB * tN[4]], mx = Math.max(...Lc) || 1, n = Lc.map(c => c / mx), [hm, sm] = hsv(...Lc), [ht, st] = hsv(tb[2], tb[3], tb[4]);
          const lu = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], LD = lu(tN.slice(2, 5)), lt = lu(tb.slice(2, 5)), Ee = amb * lt * ((1 - tb[5]) + tb[5] * LD / Math.max(.05, lt)) / (tN[1] * LD);
          info.tab = { hora: +hora.toFixed(2), amb: +amb.toFixed(3), rY: +rY.toFixed(3), Ee: +Ee.toFixed(3), n: n.map(x => +x.toFixed(2)), hm: Math.round(hm), ht: Math.round(ht), sm: +sm.toFixed(2), st: +st.toFixed(2), px: rr[3].length };
          if (amb <= .2) { if (rY < .12 || rY > .25) out.push(`LUZ FORA DA TABELA: chão sem fonte a ${f2(rY)} do meio-dia às ${fH(hora)} (noite do jogo 0,12–0,25)`);
            if (Math.abs(n[0] - n[2]) > .2) out.push(`LUZ FORA DA TABELA: noite com cor (R ${f2(n[0])} × B ${f2(n[2])}; jogo: cinza neutro, |R−B| ≤ 0,05 na cor 0,25)`); }
          else { const lo = Ee * .8 - .03, hi = Ee * 1.25 + .03; if (rY < lo || rY > hi) out.push(`LUZ FORA DA TABELA: chão sem fonte a ${f2(rY)} do meio-dia às ${fH(hora)} (tabela do jogo ${f2(Ee)}; faixa ${f2(Math.max(0, lo))}–${f2(hi)})`); }
          if (hora >= CFG.nascer - .5 && hora <= CFG.nascer + 1.5 && n[2] < n[0]) out.push(`LUZ FORA DA TABELA: amanhecer sem o azul do jogo (B ${f2(n[2])} < R ${f2(n[0])}; amanhecer B ≥ R)`);
          if (hora >= CFG.por - 1.5 && hora <= CFG.por + .5 && n[0] < 1.6 * n[2]) out.push(`LUZ FORA DA TABELA: entardecer sem o laranja do jogo (R ${f2(n[0])} < 1,6 × B ${f2(n[2])})`);
          const dh = Math.min(Math.abs(hm - ht), 360 - Math.abs(hm - ht));
          if (st >= .15 && sm >= .05 && dh > 25) out.push(`COR FORA DA HORA: matiz da luz ${Math.round(hm)}° × ${Math.round(ht)}° da tabela às ${fH(hora)} (Δ ${Math.round(dh)}°, máx 25°)`);
          else if (st >= .3 && sm < .08) out.push(`COR FORA DA HORA: luz sem a cor da hora (saturação ${f2(sm)} × ${f2(st)} da tabela às ${fH(hora)})`);
          else if (st < .1 && sm > .3 && amb > .2) out.push(`COR FORA DA HORA: tinta de cor na luz (saturação ${f2(sm)}, matiz ${Math.round(hm)}°) onde a tabela é neutra às ${fH(hora)}`); } } }
    // ---- FICHA × TABELA (21/12, EP60 T7–T8: ficha "noite" às 21 h e o jogo ainda em crepúsculo, chão laranja por igual): o que a ficha diz
    // da luz (noite × crepúsculo/dia) tem de ser a fase da tabela do jogo na hora da tomada. Noite do jogo = ambiente ≤ 0,30 (verão: 21 h 54)
    if (cd.tb && !cd.interior && o.luzTxt) { const tx = String(o.luzTxt).toLowerCase(), amb = cd.tb[1];
      const ditoNoite = /\bnoite\b|madrugada/.test(tx), claro = tx.match(/crep[uú]sculo|entardecer|anoitecer|p[oô]r do sol|fim de tarde|\bdia\b|manh[aã]|\btarde\b|amanhecer|sol (baixo|alto|forte)|dourad/);
      const cor = `cor R ${f2(cd.tb[2])} G ${f2(cd.tb[3])} B ${f2(cd.tb[4])}`;
      if (ditoNoite && !claro && amb > .3) out.push(`LUZ FORA DA TABELA: a ficha diz noite e a tabela do jogo às ${fH(hora)} ainda é crepúsculo (ambiente ${f2(amb)}, ${cor}; noite do jogo = ambiente ≤ 0,30${NOITE_H != null ? ', a partir das ' + fH(NOITE_H) : ''}) — hora da noite do jogo ou ficha em crepúsculo`);
      if (claro && !ditoNoite && amb <= .3) out.push(`LUZ FORA DA TABELA: a ficha diz "${claro[0]}" e a tabela do jogo às ${fH(hora)} já é noite (ambiente ${f2(amb)}; noite do jogo = ambiente ≤ 0,30)`); }
    // ---- LUZ PULOU NO CORTE (dados, 21/12): o mesmo ponto do mundo nos dois lados do corte. No último quadro da Tn guarda pontos de superfície
    // parada (grade de 8 px: posição pelo passe de posição, brilho 3 × 3 do quadro); no 1º da Tn+1 projeta cada um na câmera nova e compara o brilho
    // onde ele continua à vista (mesma malha, ≤ 4 cm). Assim o plano pode mudar (geral → fechado): o que conta é a luz no mesmo lugar.
    // Brilho = o print da página (o.foto: a cena como se vê, com filtro e vinheta; fora a interface: o degradê do título #shade e o clarão do corte
    // #cutflash, que é de todo corte do ep-core), sem os pontos sob texto, modal, seta ou selo (caixas do DOM com tinta); sem o print, o canvas
    info.horaQ = hora;
    // ---- LUZ FORA DA TABELA, ordem das horas (21/12, 3ª revisão do EP60 C-1: água às 22 h com 92 × 60–79 às 18 h; tábuas 106 × 85–88): brilho
    // mediano de cada superfície do chão (água pela impressão digital, ladrilho ou peça chata pelo nome, na mesma casa de 4 m do mundo) fora do alcance de
    // toda fonte acesa (distance da luz, entre 4 e 6 m); o Node compara
    // as amostras: a hora com menos luz na tabela do jogo não pode medir mais claro na mesma superfície
    if (hora != null && rtF && HORAS) { const PP = passePos(), LP = pontuais().map(l => Object.assign(l.getWorldPosition(new T3.Vector3()), { r: Math.min(6, Math.max(4, l.distance || 6)) })), ac = new Map(), CH = new Map();
      const UIs = caixasUI(), sobUI = p => { const x = p % W2, y = p / W2 | 0; return UIs.some(r => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]); }, px = new Map();
      const chato = ob => { if (CH.has(ob)) return CH.get(ob); let r = ehChao(ob); if (!r && ob.isMesh && !ob.isSkinnedMesh) { bb.setFromObject(ob); const z = bb.getSize(v1); r = z.y < .12 && Math.max(z.x, z.z) > .6; } CH.set(ob, r); return r; };
      if (PP) for (let p = 0; p < N; p += 3) { const ob = I.lista[I.ids[p]]; if (!ob || PP[p * 4 + 3] < .5) continue; const ag = ehAgua(ob); if (!ag && !chato(ob)) continue;
        const x = PP[p * 4], y = PP[p * 4 + 1], z = PP[p * 4 + 2]; if (LP.some(l => Math.hypot(l.x - x, l.y - y, l.z - z) < l.r)) continue;
        // mesma superfície = mesmo nome na mesma casa de 4 m do mundo (o "chão" genérico do píer e o do acampamento não se comparam)
        const k = (ag ? 'água' : nome(ob)) + ' @' + Math.floor(x / 4) * 4 + ',' + Math.floor(z / 4) * 4; (ac.get(k) || ac.set(k, []).get(k)).push(Y(C0, p));
        // pixel para o portão do VÍDEO (medir_video.py --ep): só na faixa sem o degradê do título e do rodapé (#shade: y 720–1500 na tela de 1080) e fora da interface
        const py = p / W2 | 0; if (py >= 362 && py <= 748 && !sobUI(p)) (px.get(k) || px.set(k, []).get(k)).push([p % W2, py]); }
      const sup = {}, pxs = {}; ac.forEach((v, k) => { if (v.length < 150) return; v.sort((a, b) => a - b); sup[k] = [Math.round(v[v.length >> 1] * 10) / 10, v.length];
        const L = px.get(k) || []; if (L.length >= 60) { const passo = Math.max(1, Math.floor(L.length / 300)); pxs[k] = L.filter((_, j) => j % passo === 0); } });
      info.sup = { hora: +hora.toFixed(2), amb: +tab(hora)[1].toFixed(3), s: sup, px: pxs }; }
    if ((o.guardaCorte || o.prevPts) && rtF) { const PP = passePos(), C0 = o.foto ? await deco(o.foto) : lerTela(), UI = caixasUI();
      const sobUI = p => { const x = p % W2, y = p / W2 | 0; return UI.some(r => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]); };
      const parado = ob => { if (!ob || ob.isSprite || ob.isPoints || ob.isLine) return false; for (let q = ob; q && q !== scene; q = q.parent) { const u = q.userData || {}; if (q === (S && S.g) || u.anim || u.item || u.maoItem || u.uid && /^efeito\./.test(u.uid)) return false; } return !(E.Z || []).some(z => { for (let q = ob; q; q = q.parent) if (q === z.g) return true; return false; }); };
      const Y3 = p => { const x = p % W2, y = p / W2 | 0; let s = 0, n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W2 || yy >= H2) continue; s += Y(C0, yy * W2 + xx); n++; } return s / n; };
      if (PP && o.guardaCorte) { const L = []; for (let y = 4; y < H2 - 4; y += 8) for (let x = 4; x < W2 - 4; x += 8) { const p = y * W2 + x, ob = I.lista[I.ids[p]]; if (PP[p * 4 + 3] < .5 || !parado(ob) || sobUI(p)) continue;
          L.push([+PP[p * 4].toFixed(3), +PP[p * 4 + 1].toFixed(3), +PP[p * 4 + 2].toFixed(3), +Y3(p).toFixed(1), ob.uuid]); } info.pts = L; }
      if (PP && o.prevPts) { let n = 0, a = 0, b = 0; const v = new T3.Vector3(), quem = new Map();
        for (const [x, y, z, ya, u] of o.prevPts) { v.set(x, y, z).project(cam); if (v.z > 1 || v.x < -.98 || v.x > .98 || v.y < -.98 || v.y > .98) continue;
          const px = Math.round((v.x + 1) / 2 * W2 - .5), py = Math.round((1 - v.y) / 2 * H2 - .5), p = py * W2 + px, ob = I.lista[I.ids[p]];
          if (!parado(ob) || PP[p * 4 + 3] < .5 || sobUI(p) || Math.hypot(PP[p * 4] - x, PP[p * 4 + 1] - y, PP[p * 4 + 2] - z) > .04) continue;
          n++; a += ya; const yb = Y3(p); b += yb; if (window.__LPDBG) (window.__LPPT ??= []).push([px, py, ya, +yb.toFixed(1)]); const mt0 = [].concat(ob.material)[0], im0 = mt0 && mt0.map && mt0.map.image, k = nome(ob) + (window.__LPDBG && im0 && im0.src ? '@' + im0.src.split('/').pop() : ''), q = quem.get(k) || [0, 0, 0]; q[0]++; q[1] += ya; q[2] += yb; quem.set(k, q); }
        if (n) { const top = [...quem].sort((x, y) => Math.abs(y[1][2] - y[1][1]) - Math.abs(x[1][2] - x[1][1]))[0];
          info.corte = { n, a: +(a / n).toFixed(1), b: +(b / n).toFixed(1), pt: window.__LPDBG ? window.__LPPT.splice(0) : undefined, todos: window.__LPDBG ? [...quem].map(([k2, q]) => k2 + ':' + q[0] + ':' + Math.round(q[1] / q[0]) + '>' + Math.round(q[2] / q[0])) : undefined, quem: top ? `${top[0]} ${Math.round(top[1][1] / top[1][0])} → ${Math.round(top[1][2] / top[1][0])} em ${top[1][0]} pontos` : '' }; } } }
    // ---- COSTURA NA ÁGUA / LINHA DE EMENDA: linha fina reta na diagonal do ladrilho (inclinação ±0,5 na tela) com água dos dois lados, ≥ 120 px seguidos (1080)
    if (AGUA.length) { const WF = cv.width, HF = cv.height, kF = WF / 1080, o3 = Math.max(2, Math.round(3 * kF)), cF = document.createElement('canvas'); cF.width = WF; cF.height = HF;
      const gF = cF.getContext('2d', { willReadFrequently: true }); desenha(); gF.drawImage(cv, 0, 0); const D = gF.getImageData(0, 0, WF, HF).data, YF = new Float32Array(WF * HF);
      for (let q = 0; q < WF * HF; q++) YF[q] = .2126 * D[q * 4] + .7152 * D[q * 4 + 1] + .0722 * D[q * 4 + 2];
      const sx = W2 / WF, sy = H2 / HF, pW = (x, y) => Math.min(H2 - 1, Math.floor(y * sy)) * W2 + Math.min(W2 - 1, Math.floor(x * sx)), idF = (x, y) => I.ids[pW(x, y)];
      // máscara do que é fino e não sai no passe de IDs (21/12, EP60 T3 22,7 s: a linha da vara esticada sobre a água lia como emenda): linha, pontos,
      // o personagem e o item da mão (a vara, a boia presa), desenhados sozinhos e dilatados 3 px (540): ali não há emenda de ladrilho
      const so = new Set(); desenhaveis().forEach(o => { let fino = o.isLine || o.isPoints; for (let q = o; q && !fino; q = q.parent) if ((S && q === S.g) || (q.userData && q.userData.maoItem)) fino = true; if (fino) so.add(o); });
      let FINO = null; if (so.size) { const Fi = passeId(null, so), M0 = new Uint8Array(N); for (let p = 0; p < N; p++) M0[p] = Fi.ids[p] ? 1 : 0; FINO = dilata(M0, 3); }
      // ladrilho de chão (InstancedMesh do mapa; o deck/plano fica fora: tábua tem linha de propósito); 2 = água do jogo
      const chaoF = (x, y) => { if (FINO && FINO[pW(x, y)]) return 0; const id = idF(x, y), ob = id && I.lista[id]; return ob && ob.isInstancedMesh && ob.renderOrder === -1 ? (ehAgua(ob) ? 2 : 1) : 0; };
      const MIN = Math.round(120 * kF), cor = new Float64Array(6); let melhor = null;
      for (const sl of [.5, -.5]) for (let c = -Math.ceil(WF * .5); c < HF + Math.ceil(WF * .5); c++) { let run = 0, gap = 0, ini = 0, id0 = 0;
        for (let x = 0; x < WF; x++) { const y = Math.round(c + sl * x); if (y < o3 || y >= HF - o3) { run = 0; continue; }
          // a emenda é um vão entre ladrilhos: no passe de IDs o próprio pixel pode não ser água; vale a água dos dois lados
          const ac = chaoF(x, y - o3), ab = chaoF(x, y + o3), id = ac && ab && (ac === 2 || ab === 2) && !(FINO && FINO[pW(x, y)]) ? 1 : 0, q = y * WF + x; let hit = false;
          if (id) { const a = YF[q] - YF[q - o3 * WF], b = YF[q] - YF[q + o3 * WF]; hit = Math.min(a, b) > 10 || Math.min(-a, -b) > 10;
            if (!hit && y + 1 < HF - o3) { const q2 = q + WF, a2 = YF[q2] - YF[q2 - o3 * WF], b2 = YF[q2] - YF[q2 + o3 * WF]; hit = Math.min(a2, b2) > 10 || Math.min(-a2, -b2) > 10; } }
          // cor dos dois lados (2 × o3) somada ao longo da linha: emenda dentro da água tem a mesma cor dos dois lados; borda de deck ou de outro chão não
          if (hit) { if (!run) { ini = x; id0 = id; cor.fill(0); } run++; gap = 0; const qa = (y - 2 * o3 < 0 ? q : q - 2 * o3 * WF) * 4, qb = (y + 2 * o3 >= HF ? q : q + 2 * o3 * WF) * 4;
            for (let k = 0; k < 3; k++) { cor[k] += D[qa + k]; cor[k + 3] += D[qb + k]; } } else if (run && ++gap > 3) { run = 0; gap = 0; }
          if (run >= MIN && (!melhor || run > melhor.n) && Math.max(...[0, 1, 2].map(k => Math.abs(cor[k] - cor[k + 3]) / run)) <= 20) melhor = { n: run, x0: ini, y0: Math.round(c + sl * ini), sl, id: id0 }; } }
      if (melhor) out.push(`COSTURA NA ÁGUA / LINHA DE EMENDA: linha reta fina de ${Math.round(melhor.n / kF)} px na diagonal do ladrilho na água (de x ${Math.round(melhor.x0 / kF)}, y ${Math.round(melhor.y0 / kF)}; máx 120 px seguidos: água de 2+ ladrilhos sem linha na emenda)`); }
    // ---- FICHA × IMAGEM: fonte declarada apagada/acesa na ficha (fontes, ou "fogueira apagada" no texto) × estado no quadro
    { const PLf = pontuais(), acesaF = c => PLf.some(l => perto(l.getWorldPosition(v2), c, 1.2)), TIPOS = [['fogueira', /campfire|fogueira/i], ['lampião', /lantern|lampi/i], ['vela', /candle|(^|[^a-z])velas?([^a-z]|$)/i], ['lareira', /fireplace|lareira/i]];
      const txt = String(o.ficha || '').toLowerCase();
      nomeados(FOGO).forEach(x => { const c = centro(x); if (!naTela(c)) return; for (let q = x.parent; q; q = q.parent) if (q === S.g) return; const nm = nomesF(x), real = acesaF(c);
        const D = [], f = (o.fontes || []).find(f => nm.split(' ').includes(f.id) || nm.includes(f.id)); if (f && f.acesa != null) D.push([!!f.acesa, `fontes ${f.id} ${f.acesa ? 'acesa' : 'apagada'}`]);
        for (const [rot, rx] of TIPOS) { if (!rx.test(nm)) continue; const m = txt.match(new RegExp(rot.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/a/g, '[aã]') + '[^·,;.]{0,25}?\\b(apagad[ao]|acesa|aceso)')); if (m) D.push([!/apagad/.test(m[1]), `"${m[0]}"`]); break; }
        D.forEach(([decl, de]) => { if (decl !== real) out.push(`FICHA × IMAGEM: ${nome(x)} ${real ? 'acesa' : 'apagada'} no quadro e a ficha diz ${de} (ficha e imagem iguais: mudar a ficha ou a cena)`); }); }); }
    return { out, info }; }

  // ================================================== pisca: f × f+1 com câmera e luzes de f ==================================================
  const instante = () => ({ L: luzes().map(l => ({ l, i: l.intensity, c: l.color.clone(), g: l.groundColor ? l.groundColor.clone() : null, p: l.position.clone(), t: l.target ? l.target.position.clone() : null, v: l.visible })),
    cp: cam.position.clone(), cq: cam.quaternion.clone(), f: [cam.left, cam.right, cam.top, cam.bottom, cam.zoom] });
  const repoe = s => { s.L.forEach(x => { x.l.intensity = x.i; x.l.color.copy(x.c); if (x.g) x.l.groundColor.copy(x.g); x.l.position.copy(x.p); if (x.t) { x.l.target.position.copy(x.t); x.l.target.updateMatrixWorld(); } x.l.visible = x.v; x.l.updateMatrixWorld(); });
    cam.position.copy(s.cp); cam.quaternion.copy(s.cq); [cam.left, cam.right, cam.top, cam.bottom, cam.zoom] = s.f; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
  const estado = () => { const m = new Map(); scene.traverse(o => { if (!(o.isMesh || o.isSprite || o.isLine || o.isPoints)) return; const mt = o.material, ga = o.geometry && o.geometry.attributes && o.geometry.attributes.position;
    m.set(o, { v: seen(o), e: o.matrixWorld.elements.slice(), im: o.isInstancedMesh ? o.instanceMatrix.version : 0, gv: ga ? ga.version : 0, mat: Array.isArray(mt) ? mt.map(x => x && x.uuid).join() : mt && mt.uuid, op: Array.isArray(mt) ? 1 : mt && mt.opacity }); }); return m; };
  // vento, água e fogo mexem de propósito (O2: vento só em planta e árvore)
  const VENTO = /water|agua|água|lago|river|(^|_)rio|fire|fogo|flame|chama|smoke|fuma|tree|[aá]rvore|vegetation|bush|tuft|grass|plant|e_newgrass|d_plants|f_bushes|f_trees|^e_|blends_natural_02|campfire|fogueira/i;
  async function pisca(o) { const out = []; if (cv.style.visibility === 'hidden') return out;
    // o que se mexe de propósito (e a sombra dele) não conta: sem sombra própria nos dois quadros e fora da máscara
    scene.updateMatrixWorld(true); const s0 = instante(), e0 = estado();
    await window.__seek(o.t + 1 / 30); if (cv.style.visibility === 'hidden') return out;
    repoe(s0); scene.updateMatrixWorld(true); const e1 = estado();
    const vivo = x => { for (let p = x; p; p = p.parent) { if (p.isBone || (p.userData && (p.userData.anim || p.userData.kitChao || p.userData.maoItem)) || p === S.g || (E.Z || []).some(z => z.g === p)) return true; } return false; };
    const anda = new Set(), muda = new Set();
    e1.forEach((b, ob) => { const a = e0.get(ob); if (!a) { if (b.v) muda.add(ob); return; } if (a.v !== b.v) { muda.add(ob); return; }
      if (ob.isSkinnedMesh || vivo(ob) || a.im !== b.im || a.gv !== b.gv || a.mat !== b.mat || a.op !== b.op || a.e.some((x, k) => Math.abs(x - b.e[k]) > 1e-5)) anda.add(ob); });
    e0.forEach((a, ob) => { if (!e1.has(ob) && a.v) muda.add(ob); });
    [...muda].forEach(ob => { if (vivo(ob)) { muda.delete(ob); anda.add(ob); } });
    // a sombra da folhagem que balança (mundo.js, EP >= 63) se mexe de propósito, igual à planta: sai da conta junto com ela (EP63, 23/12)
    const folha = []; scene.traverseVisible(x => { if (x.isMesh && x.castShadow && !anda.has(x) && VENTO.test(nomesF(x) + ' ' + nome(x))) folha.push(x); });
    const cs = [...anda].filter(x => x.castShadow).concat(folha);
    // luz da janela com a folhagem ao vento (mundo.js): se mexe de propósito; fora das duas imagens
    const lj = []; scene.traverseVisible(x => { if (x.userData && x.userData.luzViva) lj.push(x); }); lj.forEach(x => { x.visible = false; }); cs.forEach(x => { x.castShadow = false; });
    let A, B, I0, I1; const mv = new Uint8Array(N);
    try { desenha(); B = lerTela(); I1 = passeId(); const soB = new Set([...anda].filter(x => seen(x))); if (soB.size) { const M = passeId(null, soB); for (let p = 0; p < N; p++) if (M.ids[p]) mv[p] = 1; }
      await window.__seek(o.t); repoe(s0); scene.updateMatrixWorld(true); cs.forEach(x => { x.castShadow = false; }); lj.forEach(x => { x.visible = false; });
      desenha(); A = lerTela(); I0 = passeId(); const soA = new Set([...anda].filter(x => seen(x))); if (soA.size) { const M = passeId(null, soA); for (let p = 0; p < N; p++) if (M.ids[p]) mv[p] = 1; } }
    finally { cs.forEach(x => { x.castShadow = true; }); lj.forEach(x => { x.visible = true; }); desenha(); }
    const fl = (Ix, set) => { const f = new Uint8Array(Ix.lista.length); Ix.lista.forEach((x, k) => { if (x && set.has(x)) f[k] = 1; }); return f; };
    const a0 = fl(I0, anda), a1 = fl(I1, anda); for (let p = 0; p < N; p++) if (a0[I0.ids[p]] || a1[I1.ids[p]]) mv[p] = 1;
    const mvD = dilata(mv, 2);
    const mu = new Uint8Array(N); let nE = 0, nM = 0;
    for (let p = 0; p < N; p++) { if (mvD[p]) continue; nE++; const i = p * 4, d = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])); if (d > 2) { mu[p] = 1; nM++; } }
    if (nE && nM / nE > .25) return out;
    const cont = new Map(), cxy = new Map(), C6 = 6;
    for (let cy = 0; cy < H2; cy += C6) for (let cx = 0; cx < W2; cx += C6) { let c = 0; for (let y = cy; y < cy + C6 && y < H2; y++) for (let x = cx; x < cx + C6 && x < W2; x++) c += mu[y * W2 + x]; if (c < 15) continue;
      for (let y = cy; y < cy + C6 && y < H2; y++) for (let x = cx; x < cx + C6 && x < W2; x++) { const p = y * W2 + x; if (!mu[p]) continue; const oa = I0.lista[I0.ids[p]], ob = I1.lista[I1.ids[p]];
        const k = muda.has(ob) ? ob : muda.has(oa) ? oa : (oa || ob || 'fundo'); cont.set(k, (cont.get(k) || 0) + 1); const q = cxy.get(k) || [0, 0]; q[0] += x; q[1] += y; cxy.set(k, q); } }
    const onde = k => { const q = cxy.get(k), n = cont.get(k); return q && n ? ` em (${Math.round(q[0] / n * 2)}, ${Math.round(q[1] / n * 2)}) px` : ''; };
    cont.forEach((n, x) => { if (n < 20) return; if (x === 'fundo') { out.push(`PISCA: fundo do quadro mudou ${n} px parado${onde(x)} de um quadro para o outro (máx 2/255)`); return; }
      const nm = nome(x); if (!muda.has(x) && VENTO.test(nomesF(x) + ' ' + nm)) return;
      out.push(muda.has(x) ? `PISCA: ${nm} ${e0.get(x) && e0.get(x).v ? 'sumiu' : 'apareceu'} de um quadro para o outro, sem corte` : `PISCA: ${nm} mudou ${n} px parado${onde(x)} de um quadro para o outro (máx 2/255)`); });
    muda.forEach(x => { if (cont.has(x)) return; let n = 0; for (let p = 0; p < N; p++) if (I0.lista[I0.ids[p]] === x || I1.lista[I1.ids[p]] === x) n++;
      if (n >= 20) out.push(`PISCA: ${nome(x)} ${e0.get(x) && e0.get(x).v ? 'sumiu' : 'apareceu'} de um quadro para o outro, sem corte`); });
    return [...new Set(out)]; }

  // ================================================== luz pulou: intensidades por quadro (sem desenhar) ==================================================
  async function pulos(f0, f1) { const out = []; let ant = null; const s0 = window.__SEMDESENHO; window.__SEMDESENHO = true;
    try { for (let f = f0; f < f1; f++) { await window.__seek(f / 30); const cur = new Map(); luzes().forEach(l => cur.set(l, seen(l) ? l.intensity : 0));
        if (ant) cur.forEach((i1, l) => { const i0 = ant.get(l) ?? 0, mx = Math.max(i0, i1); if (mx > .15 && Math.abs(i1 - i0) > .5 * mx) out.push({ f, nome: nomeLuz(l), i0: +i0.toFixed(2), i1: +i1.toFixed(2) }); });
        ant = cur; } } finally { window.__SEMDESENHO = s0; }
    return out; }

  // ================================================== vinheta e clima (print da página) ==================================================
  let CL = null;
  // #shade = fundo escuro do título (ep-core, todo episódio): interface, não clima nem vinheta da cena; sai do print e volta no comClima/depoisFoto
  const SHADE = document.getElementById('shade');
  function antesFoto() { desenha(); const c = { dom: [], d3: [], filtro: cv.style.filter || '', shade: SHADE ? SHADE.style.visibility : null }; if (SHADE) SHADE.style.visibility = 'hidden';
    if (cv.parentNode) [...cv.parentNode.children].forEach(e => { if (e === cv || e.id === 'vig') return; const b = e.getBoundingClientRect(), cs = getComputedStyle(e);
      if (e === SHADE || b.width < 1000 || b.height < 1500 || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .02 || (e.innerText || '').trim()) return;
      if (cs.backgroundImage === 'none' && !e.querySelector('canvas') && /rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)) return; c.dom.push(e); });
    scene.traverse(o => { if (!seen(o)) return; if (o.isPoints && o.geometry && o.geometry.attributes.position && o.geometry.attributes.position.count >= 100) c.d3.push(o);
      else if ((o.isMesh || o.isLine) && /chuva|rain|neve|snow|neblina|n[eé]voa|fog/i.test(nomes(o))) c.d3.push(o); });
    CL = c; return { clima: !!(c.dom.length || c.d3.length || c.filtro), cena: cv.style.visibility !== 'hidden' }; }
  function semClima() { CL.dom.forEach(e => { e.__lpv = e.style.visibility; e.style.visibility = 'hidden'; }); CL.d3.forEach(o => { o.__lpv = o.visible; o.visible = false; }); cv.style.filter = ''; desenha(); }
  function comClima() { CL.dom.forEach(e => { e.style.visibility = e.__lpv || ''; }); CL.d3.forEach(o => { o.visible = o.__lpv; }); cv.style.filter = CL.filtro; desenha(); }
  const deco = async b64 => { const im = new Image(); im.src = 'data:image/jpeg;base64,' + b64; await im.decode(); x2.clearRect(0, 0, W2, H2); x2.drawImage(im, 0, 0, W2, H2); return x2.getImageData(0, 0, W2, H2).data; };
  async function depoisFoto(o) { const out = []; if (SHADE && CL) SHADE.style.visibility = CL.shade || ''; const P1 = await deco(o.f1), C0 = lerTela();
    // VINHETA (L14): canto ≥ 0,8 × centro, medido como página ÷ canvas (o que o DOM escurece por cima do 3D)
    const PAT = { 'superior esquerdo': [0, 0, 54, 58], 'superior direito': [486, 0, 540, 58], 'inferior esquerdo': [0, 902, 54, 960], 'inferior direito': [486, 902, 540, 960], centro: [216, 432, 324, 528] };
    const tapa = []; document.querySelectorAll('body *').forEach(e => { if (e === cv || e.contains(cv)) return; const b = e.getBoundingClientRect(); if (b.width < 2 || b.height < 2 || (b.width > 1000 && b.height > 1500)) return;
      const r = [b.left / 2, b.top / 2, b.right / 2, b.bottom / 2]; if (!Object.values(PAT).some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) return;
      let op = 1; for (let p = e; p && p !== document.body; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden') return; op *= +cs.opacity; } if (op < .05) return; tapa.push(r); });
    const razao = q => { if (tapa.some(r => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) return null; let a = 0, b = 0, n = 0;
      for (let y = q[1]; y < q[3]; y++) for (let x = q[0]; x < q[2]; x++) { const p = y * W2 + x; a += Y(P1, p); b += Y(C0, p); n++; } return b / n < 8 ? null : a / b; };
    if (o.cena) { const cen = razao(PAT.centro) ?? 1, ruins = Object.entries(PAT).filter(([k]) => k !== 'centro').map(([k, q]) => [k, razao(q)]).filter(([, r]) => r != null && r < .8 * cen);
      if (ruins.length) out.push(`VINHETA: canto ${ruins.map(([k, r]) => k + ' ' + f2(r / cen)).join(', ')} × centro (canto ≥ 0,8 × centro; sem vinheta nem degradê CSS nas dicas)`); }
    // IMAGEM ESCURA (L20, Klistro 29/12; EP ≥ 71): dia, exterior, sem clima: a faixa da cena (y 27% a 64%) como se vê, sem o degradê do título
    if (o.dia) { let s = 0, e = 0, n = 0; for (let y = 260; y < 614; y++) for (let x = 0; x < 540; x++) { const v = Y(P1, y * W2 + x); s += v; if (v < 40) e++; n++; }
      if (s / n < 70 || e / n > .2) out.push(`IMAGEM ESCURA: brilho médio ${Math.round(s / n)} (mín 70) e ${Math.round(100 * e / n)}% quase preto (máx 20%) na faixa da cena`); }
    // CLIMA NA FRENTE (L19): véu sobre a máscara do personagem e contraste com o fundo imediato
    if (o.f2 && visS()) { const P2 = await deco(o.f2), I = passeId(), ms = marca(I.lista, [S.g]), M = new Uint8Array(N); let n = 0, d = 0, s2 = 0;
      for (let p = 0; p < N; p++) if (ms[I.ids[p]]) { M[p] = 1; n++; d += Math.abs(Y(P1, p) - Y(P2, p)); s2 += Y(P2, p); }
      if (n >= 150) { const veu = d / Math.max(s2, n * 10); if (veu > .2) out.push(`CLIMA NA FRENTE: véu de ${Math.round(veu * 100)}% sobre o personagem (máx 20%)`);
        const D = dilata(M, 12), contr = P => { let lc = 0, lr = 0, nr = 0; for (let p = 0; p < N; p++) { if (M[p]) lc += lumRel(P, p); else if (D[p]) { lr += lumRel(P, p); nr++; } }
          if (nr <= 100) return null; lc /= n; lr /= nr; return (Math.max(lc, lr) + .05) / (Math.min(lc, lr) + .05); };
        // 22/12 (EP61): só reprova quando é o CLIMA que tira o contraste (quadro com × sem a camada). Jaqueta verde e jeans sobre o asfalto do jogo dão ~1,1:1
        // a qualquer hora, sem clima nenhum: a poeira do vento não lavava nada e o portão reprovava as 11 tomadas
        const c = contr(P1), c0 = contr(P2); if (c != null && c0 != null && c < 1.4 && c0 - c > .05) out.push(`CLIMA NA FRENTE: contraste personagem × fundo cai de ${f2(c0)}:1 para ${f2(c)}:1 com o clima (mín 1,4:1)`); } }
    return out; }
  const pintada = () => !!(window.EP && window.EP.semSombraPng);
  window.__LP = { medir, pisca, pulos, antesFoto, semClima, comClima, depoisFoto, pintada, rotulos: () => (window.EP && window.EP.luz) || {} };
  desenha();
}, CFGP);

// ---------------------------------------------------------------- laço no Node ----------------------------------------------------------------
const dur = LIMIT || await page.evaluate(() => window.__DUR || 40);
const OFF = await page.evaluate(() => (window.EP && window.EP.OFF) ?? 0.3), ABRE = await page.evaluate(() => (window.EP && +window.EP.OFF) || 0);
const ROT = await page.evaluate(() => window.__LP.rotulos());
if (process.env.PZ_LUZ_DEBUG) await page.evaluate(() => { window.__LPDBG = true; });
const Ci = j => j < T.length ? Math.round((T[j] + OFF) * 30) - 3 : Math.round(((END || dur - OFF) + OFF) * 30);
const achados = [], add = (t, i, m) => achados.push({ t, i, m }), INFO = [], VIS = { kit: 0, hora: 0, tabela: 0, cond: 0, amostras: 0 };
if (await page.evaluate(() => window.__LP.pintada())) add(0, -1, 'SOMBRA PINTADA APAGADA: EP.semSombraPng ligado no cfg (a sombra do PNG do sprite nunca é apagada)');
const DURF = Math.round(dur * 30), PRI = [], ULT = [], MEI = [];
for (let i = 0; i < T.length; i++) { const a = Ci(i) + 2, z = Math.min(Ci(i + 1), DURF) - 2; if (z <= a) continue;
  const cd = { ...condTomada(i), rotulo: ROT[i] || ROT.padrao || '' };
  for (const [f, meio] of [[a, false], [Math.round((a + z) / 2), true], [z, false]]) { const t = f / 30; if (t <= ABRE + .05 || t >= dur - .05 || fora(t)) continue;
    await page.evaluate(t => window.__seek(t), t);
    // corte: o último quadro da Tn guarda os pontos; o 1º da Tn+1 compara (salto de hora > 30 min ou fonte que acende/apaga declarada: não compara)
    const prev = f === a && ULT[i - 1] && ULT[i - 1].pts && !cd.muda ? ULT[i - 1].pts : null;
    const guarda = f === z && i + 1 < T.length; let foto = null;
    if (guarda || prev) { try { await page.evaluate(() => { for (const id of ['cutflash', 'shade']) { const c = document.getElementById(id); if (c) { c.__lpV = c.style.visibility; c.style.visibility = 'hidden'; } } });
      foto = (await page.screenshot({ type: 'jpeg', quality: 92 })).toString('base64'); if (process.env.PZ_LUZ_DEBUG_DIR) fs.writeFileSync(path.join(process.env.PZ_LUZ_DEBUG_DIR, `corte_${t.toFixed(2)}.jpg`), Buffer.from(foto, 'base64')); } catch { } finally { await page.evaluate(() => { for (const id of ['cutflash', 'shade']) { const c = document.getElementById(id); if (c) c.style.visibility = c.__lpV ?? ''; } }); } }
    let r; try { r = await page.evaluate(o => window.__LP.medir(o), { ...cd, t, guardaCorte: guarda, prevPts: prev, foto }); } catch (e) { add(t, i, 'PORTÃO NÃO RODOU (luz_portoes medir): ' + String(e).slice(0, 140)); continue; }
    r.info.t = t; if (f === a) PRI[i] = r.info; if (f === z) ULT[i] = r.info; if (meio) MEI[i] = r.info;
    if (process.env.PZ_LUZ_DEBUG) console.log('DEBUG', t.toFixed(2), 'T' + i, JSON.stringify({ tab: r.info.tab, corte: r.info.corte, pts: r.info.pts && r.info.pts.length, mao: r.info.mao, maoAmb: r.info.maoAmb }));
    VIS.amostras++; if (r.info.kit) VIS.kit++; if (r.info.hora) VIS.hora++; if (r.info.tabela) VIS.tabela++; if (r.info.cond) VIS.cond++; r.out.forEach(m => add(t, i, m));
    await page.evaluate(t => window.__seek(t), t);
    try { (await page.evaluate(o => window.__LP.pisca(o), { t })).forEach(m => add(t, i, m)); } catch (e) { add(t, i, 'PORTÃO NÃO RODOU (luz_portoes pisca): ' + String(e).slice(0, 140)); }
    if (meio) { await page.evaluate(t => window.__seek(t), t);
      try { const pr = await page.evaluate(() => window.__LP.antesFoto()); const f1 = (await page.screenshot({ type: 'jpeg', quality: 92 })).toString('base64'); let f2 = null;
        if (pr.clima) { await page.evaluate(() => window.__LP.semClima()); f2 = (await page.screenshot({ type: 'jpeg', quality: 92 })).toString('base64'); await page.evaluate(() => window.__LP.comClima()); }
        (await page.evaluate(o => window.__LP.depoisFoto(o), { f1, f2, cena: pr.cena, dia: +ep >= 71 && !cd.interior && !cd.clima && !/noite|madrugada/i.test(cd.rotulo + ' ' + (cd.luzTxt || '')) })).forEach(m => add(t, i, m)); } catch (e) { add(t, i, 'PORTÃO NÃO RODOU (luz_portoes foto): ' + String(e).slice(0, 140)); } } }
  // L16 LUZ PULOU: todo quadro da tomada (o 1º quadro é corte e não compara com a anterior)
  const f0 = Math.max(Ci(i), Math.ceil(ABRE * 30) + 1), f1 = Math.min(Ci(i + 1), DURF);
  if (f1 - f0 > 1 && !fora((f0 + f1) / 60)) { try { (await page.evaluate(([a, b]) => window.__LP.pulos(a, b), [f0, f1])).forEach(p => add(p.f / 30, i, `LUZ PULOU: ${p.nome} ${String(p.i0).replace('.', ',')} → ${String(p.i1).replace('.', ',')} em 1 quadro (salto > 50%; acende/apaga só em rampa de 3–10 quadros)`)); }
    catch (e) { add(f0 / 30, i, 'PORTÃO NÃO RODOU (luz_portoes pulos): ' + String(e).slice(0, 140)); } }
}
// LUZ PULOU NO CORTE (21/12: a comparação por malha de chão deixou passar o píer cinza → madeira clara da T9|T10, plano geral → fechado):
// os mesmos pontos do mundo (superfície parada, ≥ 150 à vista nos dois lados) mudam de brilho médio > 15% entre o último quadro da Tn e o 1º da
// Tn+1, com ≤ 30 min de diferença e sem fonte que acende/apaga nem passagem declarada na Tn+1
for (let i = 1; i < T.length; i++) { const u = ULT[i - 1], v = PRI[i]; if (!u || !v || !v.corte || v.corte.n < 150) continue;
  if (u.horaQ != null && v.horaQ != null && Math.abs(v.horaQ - u.horaQ) > .5 + 1e-6) continue;
  const c = v.corte, d = Math.abs(c.b - c.a) / Math.max(1, Math.max(c.a, c.b));
  if (d > .15) add((Ci(i) + 2) / 30, i, `LUZ PULOU NO CORTE: o mesmo lugar ${Math.round(c.a)} → ${Math.round(c.b)} de brilho (${Math.round(d * 100)}%, ${c.n} pontos do mundo à vista nos dois lados; pior: ${c.quem}) do fim da T${i - 1} para a T${i}${u.horaQ != null && v.horaQ != null ? ` (${Math.round(Math.abs(v.horaQ - u.horaQ) * 60)} min)` : ''} (máx 15%: luz da hora e da fonte iguais nos dois lados do corte)`); }
// ITEM DA MÃO APAGADO (P-7, L10, C3): à noite (tabela ≤ 0,3 da luz) o item da mão mede < 0,6 × o mesmo item numa tomada de dia (≥ 0,7) e o
// contraste com o fundo em volta é < 1,5 ((claro + 5) ÷ (escuro + 5)): vira silhueta. Correção: item no raio da fonte, flanco para a câmera ou luz de recorte
{ const AM2 = []; for (let i = 0; i < T.length; i++) for (const r of [PRI[i], MEI[i], ULT[i]]) if (r && r.mao && r.maoAmb != null) AM2.push({ i, t: r.t, amb: r.maoAmb, mao: r.mao });
  const visto = new Set();
  for (const a of AM2) { if (a.amb > .3) continue; for (const [nm, [yi, yb, n]] of Object.entries(a.mao)) { if (visto.has(a.i + nm)) continue;
      const dia = AM2.filter(b => b.amb >= .7 && b.mao[nm]).map(b => b.mao[nm][0]); if (!dia.length) continue; const yd = Math.max(...dia), ct = (Math.max(yi, yb) + 5) / (Math.min(yi, yb) + 5);
      if (yi < .6 * yd && ct < 1.5) { visto.add(a.i + nm); add(a.t, a.i, `ITEM DA MÃO APAGADO: ${nm} na T${a.i} mede ${Math.round(yi)} (de dia ${Math.round(yd)}; mín 60%) e o fundo em volta ${Math.round(yb)} (contraste ${String(ct.toFixed(2)).replace('.', ',')}, mín 1,5): à noite o item vira silhueta — no raio da fonte, de flanco para a câmera, ou luz de recorte nele`); } } } }
// LUZ FORA DA TABELA (ordem das horas): mesma superfície no mesmo lugar (≥ 150 px fora do alcance das fontes: distance da luz entre 4 e 6 m) mais clara (> +5 e > 8%)
// numa hora ≥ 30 min distante e com < 70% da luz da tabela
{ const SU = []; for (let i = 0; i < T.length; i++) for (const r of [PRI[i], MEI[i], ULT[i]]) if (r && r.sup) SU.push({ i, ...r.sup });
  const fH2 = h => Math.floor(h) + ' h ' + String(Math.round((h % 1) * 60)).padStart(2, '0');
  for (const a of SU) { let pior = null;
    for (const b of SU) { if (b.i === a.i || !(a.amb < .7 * b.amb) || Math.abs(a.hora - b.hora) < .5) continue;
      for (const k of Object.keys(a.s)) { const B = b.s[k]; if (!B) continue; const ya = a.s[k][0], yb = B[0];
        if (ya > yb + 5 && ya > yb * 1.08 && (!pior || ya - yb > pior.d)) pior = { k, ya, yb, b, d: ya - yb }; } }
    if (pior) add(Ci(a.i) / 30 + .1, a.i, `LUZ FORA DA TABELA (ordem das horas): ${pior.k} na T${a.i} às ${fH2(a.hora)} (luz ${String(a.amb).replace('.', ',')} na tabela) mede ${Math.round(pior.ya)} e na T${pior.b.i} às ${fH2(pior.b.hora)} (luz ${String(pior.b.amb).replace('.', ',')}) mede ${Math.round(pior.yb)}: a hora mais escura não pode ser mais clara no mesmo chão (fora do alcance das fontes)`); } }
[...new Set(errs)].forEach(e => add(0, -1, 'ERRO NA PÁGINA: ' + e.slice(0, 200)));
await browser.close();
if (!VIS.kit) INFO.push('INFO: sem window.__tomada (episódio sem o kit): ASSUNTO ESCURO, LUZ NA MÃO APAGADA, LUZ FORA DA TABELA, COR FORA DA HORA pulados; LAMPIÃO DE DIA e sombras pela etiqueta EP.luz da cena');
else if (!VIS.hora) INFO.push('INFO: o kit não publicou hora (hora() não chamada): LUZ FORA DA TABELA, COR FORA DA HORA pulados');
if (!VIS.cond) INFO.push('INFO: sem hora do kit nem etiqueta EP.luz nas cenas: SOMBRA DE SOL FORA DA CONDIÇÃO e LAMPIÃO DE DIA pulados');
if (!TAB) INFO.push('INFO: sem assets/pz/luz_do_jogo.json (python pipeline/pz/luz_do_jogo.py): LUZ FORA DA TABELA e COR FORA DA HORA pulados');
else if (VIS.hora && !VIS.tabela) INFO.push('INFO: tabela de luz não medida (relógio do kit sem luz().hora, cena interior ou chão < 400 px)');
INFO.push(`INFO: estação ${EST}; ${VIS.amostras} amostra(s) (1º, meio e último quadro de cada tomada); LUZ PULOU em todo quadro`);

// junta a mesma mensagem (sem os números) na mesma cena
const ACEITOS = man.aceitos || [], grupos = new Map();
for (const a of achados) { const k = a.i + '|' + a.m.replace(/[\d]+([.,]\d+)?/g, '#'); const g = grupos.get(k); if (g) { g.t1 = Math.max(g.t1, a.t); g.n++; } else grupos.set(k, { ...a, t0: a.t, t1: a.t, n: 1 }); }
const L = [...grupos.values()].sort((a, b) => a.t0 - b.t0).map(g => { const ac = ACEITOS.find(([a, b, ini]) => (a == null || g.t0 >= a - .05) && (b == null || g.t1 <= b + .05) && g.m.startsWith(ini));
  const nivel = ac ? 'ACEITO' : /^PORTÃO NÃO RODOU/.test(g.m) ? 'AVISO' : 'ERRO', fmt = s => s.toFixed(2) + 's';
  return { nivel, txt: `${nivel.padEnd(6)} ${fmt(g.t0)}${g.t1 > g.t0 ? ' a ' + fmt(g.t1) : ''}  ${g.m}${g.n > 1 ? ' (' + g.n + ' amostras)' : ''}${g.i >= 0 ? ' — cena ' + g.i : ''}${ac ? '  [aceito: ' + ac[3] + ']' : ''}` }; });
const nE = L.filter(x => x.nivel === 'ERRO').length;
const txt = `LUZ E COR — episódio ${ep} (${man.nome})\n` + INFO.join('\n') + '\n\n' + (L.map(x => x.txt).join('\n') || 'Nenhum problema de brilho e cor.') + `\n${nE} erro(s)\n`;
try { const od = `out/Video ${ep} - ${man.nome}/inspecao`; fs.mkdirSync(od, { recursive: true }); fs.writeFileSync(`${od}/luz.txt`, txt);
  // pontos do mesmo chão por hora para o portão do VÍDEO (medir_video.py --ep, 21/12, 4ª revisão do EP60 C-1: a página dava a noite escura e o vídeo
  // dava a noite a 88–94% da tarde): t da amostra, hora, luz da tabela e, por superfície (nome + casa de 4 m), pixels (tela 540 × 960) fora das fontes
  if (!LIMIT) { const AM = [], MA = []; for (let i = 0; i < T.length; i++) for (const r of [PRI[i], MEI[i], ULT[i]]) { if (r && r.sup && r.sup.px && Object.keys(r.sup.px).length) AM.push({ t: +r.t.toFixed(4), i, hora: r.sup.hora, amb: r.sup.amb, px: r.sup.px });
      if (r && r.maoPx && r.maoAmb != null) MA.push({ t: +r.t.toFixed(4), i, amb: r.maoAmb, itens: r.maoPx }); }
    // cortes (quadro de 30 fps): o portão do vídeo confere com os cortes do vídeo (events.json) — dados de outra versão da página não valem
    fs.writeFileSync(`${od}/luz_video.json`, JSON.stringify({ tela: [540, 960], cortes: T.map((_, i) => Ci(i)).slice(1), amostras: AM, mao: MA })); } } catch { }
process.stdout.write(txt);
console.log(`luz_portoes: ${((Date.now() - INICIO) / 1000).toFixed(0)} s`);
process.exit(nE ? 1 : 0);
