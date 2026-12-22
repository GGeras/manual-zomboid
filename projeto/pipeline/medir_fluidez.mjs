// medir_fluidez.mjs (22/12) — ficha de MOVIMENTO de cada animação do catálogo: em que postura começa e acaba, quanto anda, quanto se mexe e se o
// laço fecha. É o que permite ao kit (seq), ao ferramentas/sequencia.py e a quem monta a cena juntar animações sem salto e na ordem que faz sentido.
// Uso, na pasta projeto/:  node pipeline/medir_fluidez.mjs [clipe ...]     (sem clipe: todos os s_* e z_* do projeto; ~1 min)
// Saída: assets/pz/fluidez.json (GERADO, não editar)  { clipe: [de, ate, n, vida, anda, emenda] }
//   de, ate  postura no 1º e no último quadro: pe | agachado | sentado (no chão ou na cama) | cadeira | joelhos | deitado (altura da pelve e do peito, em fração do corpo em pé)
//   n        quadros; vida = cm que mãos e cabeça andam por quadro em volta da pelve (média: < 0,05 = estátua)
//   anda     metros que a raiz do clipe anda do começo ao fim (z à frente positivo); emenda = salto (cm) do último para o 1º quadro (laço)
// Nada de render: só os ossos (mesma pose dos episódios: humanPZ + sync).
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(root);
const SAIDA = 'assets/pz/fluidez.json', js = fs.readFileSync('assets/pz/clips/_index.js', 'utf8'), idx = JSON.parse(js.slice(js.indexOf('{'), js.lastIndexOf('}') + 1));
const base = JSON.parse(fs.readFileSync('pipeline/pz/lista.json', 'utf8')).clips, so = process.argv.slice(2);
const nomes = so.length ? so : [...new Set([...Object.keys(base), ...Object.keys(idx)])].filter(n => /^[sz]_/.test(n)).sort();
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 320, height: 240 } }); p.on('pageerror', e => console.log('ERRO na página:', String(e)));
await p.goto(pathToFileURL(root).href + '/');
const r = await p.evaluate(async nomes => {
  const THREE = await import('./runtime/hero3d/vendor/three.module.js'), PZ = await import('./pz.js'), h = PZ.humanPZ(PZ.SOBREVIVENTE, null), out = {}, erros = [];
  h.g.position.set(0, 0, 0); h.g.rotation.set(0, 0, 0); h.g.scale.setScalar(PZ.fatorJogo());
  const v = new THREE.Vector3(), W = n => { v.setFromMatrixPosition(h.pz.bones[n].matrixWorld); return [v.x, v.y, v.z]; };
  const O = ['Bip01_Pelvis', 'Bip01_Head', 'Bip01_L_Hand', 'Bip01_R_Hand', 'Bip01_L_Foot', 'Bip01_R_Foot', 'Bip01_Spine1'];
  const pose = (nome, f) => { h.clip = [nome, f, false]; PZ.sync(h); return O.map(W); };
  for (const nome of ['s_idle', ...nomes]) { try { await PZ.addClips(nome); } catch (e) { erros.push(nome + ': ' + e.message); continue; }
    const c = PZ.MODELS.clips[nome]; if (!c || !c.b.Bip01_Pelvis || !c.b.Bip01_Head) { erros.push(nome + ': sem esqueleto humano'); continue; }
    const a = PZ.AJUSTE_CLIP[nome] || {}, n = c.n, Q = [], st = Math.max(1, Math.ceil(n / 60)); for (let f = 0; f < n; f += st) Q.push(pose(nome, f / (a.vel || 1)));
    const ult = pose(nome, (n - 1) / (a.vel || 1)), t = c.b.Bip01 && c.b.Bip01.t, k = h.pz.bones.Bip01.parent.matrixWorld.elements, m = t && t.length / 3;
    const dx = m > 1 ? t[(m - 1) * 3] - t[0] : 0, dy = m > 1 ? t[(m - 1) * 3 + 1] - t[1] : 0;
    out[nome] = { Q, ult, n, st, anda: [k[0] * dx + k[4] * dy, k[2] * dx + k[6] * dy] }; }
  return { out, erros };
}, nomes);
await b.close();
const d = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]), rel = (q, i) => q[i].map((x, e) => x - q[0][e]);
const pe = r.out.s_idle.Q[0], chao = q => Math.min(q[4][1], q[5][1], q[0][1] - .1), HP = pe[0][1] - chao(pe), HC = pe[1][1] - chao(pe);
// postura: pelve e cabeça acima do ponto mais baixo do corpo, em fração do corpo em pé; deitado = peito e pelve quase na mesma altura
const postura = q => { const y0 = Math.min(...q.map(x => x[1])), hp = (q[0][1] - y0) / HP, hc = (q[1][1] - y0) / HC, reto = (q[1][1] - q[0][1]) / (pe[1][1] - pe[0][1]);
  if (reto < .45 && hc < .5) return 'deitado'; if (hp > .72) return 'pe'; if (hp < .38 && reto > .55 && (q[4][1] + q[5][1]) / 2 - y0 < .2 * HP + .1 && Math.hypot(q[4][0] + q[5][0] - 2 * q[0][0], q[4][2] + q[5][2] - 2 * q[0][2]) / 2 > .22) return 'sentado'; return 'agachado'; };
const r2 = x => Math.round(x * 100) / 100, ant = so.length && fs.existsSync(SAIDA) ? JSON.parse(fs.readFileSync(SAIDA, 'utf8')) : {}, novo = {};
for (const n of nomes) { const x = r.out[n]; if (!x) continue; const Q = x.Q; let s = 0, k = 0; for (let i = 1; i < Q.length; i++) for (const o of [1, 2, 3]) { s += d(rel(Q[i], o), rel(Q[i - 1], o)) / x.st; k++; }
  const f = x.anda[1], em = Math.max(...[1, 2, 3, 4, 5].map(o => d(rel(Q[0], o), rel(x.ult, o)))) * 100;
  // cadeira, cama do jogo e joelhos: a altura sozinha confunde com agachado ou deitado; o nome do arquivo do jogo diz qual é
  const nome = P => P === 'pe' ? P : /seated|sitdown|satchair|^s_sat/.test(n) && !/satagainst/.test(n) ? 'cadeira' : /onknees|kneel/.test(n) && !/tofloor/.test(n) ? 'joelhos' : P;
  novo[n] = [nome(postura(Q[0])), nome(postura(x.ult)), x.n, r2(k ? s / k * 100 : 0), r2(Math.abs(f) >= Math.abs(x.anda[0]) ? f : Math.abs(x.anda[0])), Math.round(em)]; }
const L = Object.entries({ ...ant, ...novo }).filter(([k]) => k !== '_sobre').sort(([a], [c]) => a < c ? -1 : 1);
fs.writeFileSync(SAIDA, '{\n"_sobre":"GERADO por pipeline/medir_fluidez.mjs (não editar). clipe: [postura no começo, postura no fim, quadros, vida (cm por quadro de mãos e cabeça), anda (m), emenda do laço (cm)]",\n' + L.map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n') + '\n}\n');
const cont = {}; L.forEach(([, v]) => { const k = v[0] + '>' + v[1]; cont[k] = (cont[k] || 0) + 1; }); console.log(L.length, 'clipes', cont, 'fora:', r.erros.length, r.erros.slice(0, 6));
