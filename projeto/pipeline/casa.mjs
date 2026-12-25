// Portão da CASA (Bruno, 25/12, EP66: "elementos atravessando a parede", "mesa no portal", "direção do fogão", neve no verão). Uso: node pipeline/casa.mjs NN
// Paredes e plantas só em cenário do montarSandbox (cena.js publica window.__casa). Achado = ERRO no EP ≥ 66 e AVISO nos anteriores. Exceção: `aceitos` do ep.json.
//   OBJETO NA PAREDE (O12)   caixa de móvel ou objeto passando > 3 cm para o outro lado do plano de uma parede (na altura e no trecho dela); desenho 2D do mapa fica de fora (a chapa é maior que o objeto)
//   PORTA TAPADA (A19)       móvel (≥ 0,3 m de altura) a < 0,5 m do vão de porta, na frente de ≥ 0,15 m dele
//   MÓVEL VIRADO (A8)        móvel 3D de encostar (cozinha, eletrodoméstico, armário) com a frente (Facing do jogo + giro) a < 0,5 m de uma parede
//   TOMADA SEM NOTA (T16)    tomada da decupagem sem nota lateral (Q.notas ou Q.receita); só no EP ≥ 66, com ou sem montarSandbox
//   PLANTA DE INVERNO (A12)  arbusto ou árvore com > 12% do desenho branco sem `clima` de neve
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const nn = process.argv[2]; if (!nn) { console.log('uso: node pipeline/casa.mjs NN'); process.exit(1); }
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const le = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')); } catch { return {}; } };
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
const p = await b.newPage({ viewport: { width: 270, height: 480 } }); p.on('pageerror', e => console.error('ERRO', String(e).slice(0, 200)));
if (process.env.PZ_TESTE_INIT) await p.addInitScript({ path: process.env.PZ_TESTE_INIT }); await p.goto(pathToFileURL(path.resolve(`ep${nn}.html`)).href); await p.waitForFunction(() => window.__seek && window.__CUTS, null, { timeout: 70000 }); await p.evaluate(async () => { if (window.__ready) await window.__ready; });
const M3 = le('assets/tiles/moveis3d.json').itens || {};
const TD = [le(`ep${nn}.tomadas.json`).tomadas || []].flat(), semNota = +nn >= 66 ? (NT => TD.map((_, k) => k).filter(k => !NT.includes(k)))(await p.evaluate(() => window.__NOTAS || [])) : [];
const R0 = await p.evaluate(async ({ M3 }) => { const K = window.__casa; if (!K) return null; const { THREE, cena, x: X, z: Z, G } = K, out = [], ja = new Set(), diz = (m, n = 0) => { if (!ja.has(m)) { ja.add(m); out.push({ m, n }); } };
  await window.__seek((window.EP.OFF || 0) + 1); const TESTE = window.__TESTE_CASA; if (TESTE) TESTE(K); let scene = G; while (scene.parent) scene = scene.parent; scene.updateMatrixWorld(true);
  const MV = (await import(new URL('./assets/tiles/moveis.js', location.href).href)).default || {}, H = 2.4;
  const seg = cena.paredes.filter(w => !w.andar).map(w => w.lado === 'n' ? { e: 'z', c: Z + w.z, a: X + w.x, porta: w.abertura === 'porta', h: w.corte || H, w } : { e: 'x', c: X + w.x, a: Z + w.z, porta: w.abertura === 'porta', h: w.corte || H, w });
  const vis = m => { for (let q = m; q; q = q.parent) if (!q.visible) return false; return true; }, dono = m => { let d = null; for (let q = m; q; q = q.parent) { const u = q.userData; if (u.uid3 || u.uid || u.item) { d = q; break; } if (u.tile) d = q; } return d; };
  const VEG = new Set(cena.objetos.filter(o => /^vegetacao\.|ARBUSTO|arvore/.test(o.item)).map(o => o.uid)), tileDe = m => { for (let q = m; q; q = q.parent) if (q.userData.tile) return q.userData.tile; return ''; };
  const D = new Map(), BX = new Map();   // BX: só o que chega perto do chão (a porta aberta do freezer não tapa passagem)
   scene.traverse(m => { if (!m.isMesh || m.isSkinnedMesh || m.isInstancedMesh || !vis(m)) return; const d = dono(m); if (!d || VEG.has(d.userData.uid)) return; if (tileDe(m) && m.geometry.type === 'BufferGeometry' && !d.userData.uid3) return;   // desenho inteiro projetado atrás da caixa: maior que o objeto
    const B = new THREE.Box3().setFromObject(m, true); if (B.isEmpty()) return; D.has(d) ? D.get(d).union(B) : D.set(d, B.clone()); if (B.min.y < .3) BX.has(d) ? BX.get(d).union(B) : BX.set(d, B.clone()); });
  const DIR = ['S', 'E', 'N', 'W'], REV = {}; for (const v of Object.values(MV)) for (const k of DIR) for (const t of JSON.stringify((v.d || {})[k] || '').match(/[a-z]\w+_\d+/gi) || []) REV[t] ??= v;
  const dirDe = s => { const d = (REV[s] || {}).d; if (!d) return -1; return DIR.findIndex(k => JSON.stringify(d[k] || '').includes(`"${s}"`)); };
  let n = 0; for (const [o, B] of D) { const u = o.userData, t = u.tile || '', id = [u.uid3 || u.uid || '', t || u.item || ''].join(' ').trim(), s = B.getSize(new THREE.Vector3());
    if (/^(walls_|floors_|blends_|fixtures_(windows|doors)|fencing_|overlay_)/.test(t) || s.y < .02 || s.x < .02 || s.z < .02 || Math.max(s.x, s.z) > 6 || (u.uid3 && s.y < .02)) continue; n++;
    const faixa = q => q.e === 'z' ? [B.min.z, B.max.z, B.min.x, B.max.x] : [B.min.x, B.max.x, B.min.z, B.max.z];
    for (const q of seg) { const [lo, hi, a0, a1] = faixa(q), ov = Math.min(a1, q.a + 1) - Math.max(a0, q.a); if (ov < .03 || B.min.y > q.h) continue; const cruza = Math.min(q.c - lo, hi - q.c);
      if (!/^(f_|d_|e_|vegetation_)/.test(t) && !/^(ARBUSTO|arvore)/.test(u.item || '') && (u.uid3 || !t) && cruza > .03) diz(`OBJETO NA PAREDE: ${id} atravessa ${Math.round(cruza * 100)} cm da parede ${q.w.lado} ${q.w.x},${q.w.z} (máx 3 cm)`, cruza);
      const C = BX.get(o), [cl, ch, c0, c1] = !C ? [0, 0, 0, 0] : q.e === 'z' ? [C.min.z, C.max.z, C.min.x, C.max.x] : [C.min.x, C.max.x, C.min.z, C.max.z];
      if (q.porta && u.uid3 && C && s.y >= .3 && Math.min(c1, q.a + 1) - Math.max(c0, q.a) >= .15 && Math.max(cl - q.c, q.c - ch) < .5) diz(`PORTA TAPADA: ${id} a ${Math.max(0, Math.round(Math.max(cl - q.c, q.c - ch) * 100))} cm do vão de porta ${q.w.x},${q.w.z} (mín 50 cm livres)`); }
    const it = u.uid3 && M3[t], g = (REV[t] || {}).g; if (it && /^(cozinha|eletrodomestico|armazenamento)$/.test(g || '')) { const m0 = String(it.m).split('+')[0].split('@')[0], nat = dirDe(m0) < 0 ? 0 : dirDe(m0), corpo = o.children[0], an = (corpo ? corpo.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion()), f = new THREE.Vector3(Math.round(Math.sin(nat * Math.PI / 2)), 0, Math.round(Math.cos(nat * Math.PI / 2))).applyQuaternion(an);
      const eixo = Math.abs(f.x) > Math.abs(f.z) ? 'x' : 'z', sg = Math.sign(f[eixo]), face = sg > 0 ? B.max[eixo] : B.min[eixo];
      for (const q of seg) { if (q.e !== eixo || q.porta) continue; const [, , a0, a1] = faixa(q); if (Math.min(a1, q.a + 1) - Math.max(a0, q.a) < .3) continue; const d = (q.c - face) * sg; if (d > -.1 && d < .5) diz(`MÓVEL VIRADO: ${id} com a frente a ${Math.max(0, Math.round(d * 100))} cm da parede ${q.w.lado} ${q.w.x},${q.w.z} (as costas é que encostam)`); } } }
  const neve = /neve/i.test(JSON.stringify([cena.clima || '', window.EP.clima || ''])); if (!neve) { const cv = document.createElement('canvas'), g2 = cv.getContext('2d', { willReadFrequently: true });
    const im = [...new Set(cena.objetos.map(o => (/^vegetacao\.((?:f_bushes|e_)\w+)$/.exec(o.item) || [])[1]).filter(Boolean))];
    for (const s of im) { const i = new Image(); i.src = `./assets/tiles/${s}.png`; try { await i.decode(); cv.width = i.width; cv.height = i.height; g2.clearRect(0, 0, i.width, i.height); g2.drawImage(i, 0, 0); const P = g2.getImageData(0, 0, i.width, i.height).data; let c = 0, br = 0; for (let k = 0; k < P.length; k += 4) if (P[k + 3] > 128) { c++; const mx = Math.max(P[k], P[k + 1], P[k + 2]), mn = Math.min(P[k], P[k + 1], P[k + 2]); if (mn > 150 && mx - mn < 40) br++; }
      if (window.__TESTE_CASA) out.push({ m: `INFO ${s} branco ${(br / c * 100).toFixed(1)}%` }); if (c && br / c > .12) diz(`PLANTA DE INVERNO: ${s} com ${Math.round(br / c * 100)}% do desenho branco e a cena sem neve (máx 12%)`); } catch { out.push({ m: `INFO sem ler ${s}` }); } } }
  return { out, n, seg: seg.length }; }, { M3 }); await b.close();
const R = R0 || { out: [], n: 0, seg: 0 }; if (!R0) console.log('casa: cenário sem montarSandbox, paredes sem medir');
if (semNota.length) R.out.push({ m: `TOMADA SEM NOTA: T${semNota.join(', T')} sem nota lateral (Q.notas: título + 2 a 4 dados que a voz não diz)` });
const ACE = le(`ep${nn}.ep.json`).aceitos || []; let nE = 0; R.out.forEach(({ m }) => { if (m.startsWith('INFO')) return console.log(m); const ac = ACE.find(a => m.startsWith(a[2])), nv = ac ? 'ACEITO' : +nn >= 66 ? 'ERRO' : 'AVISO'; if (nv === 'ERRO') nE++; console.log(`${nv.padEnd(6)} 0.00 s · ${m}${ac ? `  [aceito: ${ac[3]}]` : ''} — cena 0`); });
console.log(`casa: ${R.n} objetos × ${R.seg} paredes\nPORTÕES da casa: ${nE} erro(s)`); if (nE) process.exitCode = 1;
