// medir_contato.mjs (20/12) — quadro de CONTATO da mão por clipe de ação do jogo: onde a mão chega e quando fica parada lá.
// Uso, na pasta projeto/:  node pipeline/medir_contato.mjs [clipe ...]      (sem clipe: todos do mapa ../referencias/dados-do-jogo/acao-clipe.json,
//                                                                            menos os de gesto Emote:*)
// Saída: assets/pz/contato.json  { clipe: { osso, quadro, janela: [q0, q1], mao: [x, y, z], len, alcance, outra: {...} } }
//   mao = posição da mão em metros, relativa à raiz do personagem com giro 0 (x = lado, y = altura do chão, z = à frente).
//   Como o motor posa: humanPZ(SOBREVIVENTE) + h.clip = [clipe, quadro, false] + sync() (pz.js clipPose; raiz Bip01 x/y zerada
//   como nos episódios, salvo AJUSTE_CLIP.raiz). Nada de render: só os ossos.
// Escolha: para cada mão, alcance = distância da mão à pelve NO CHÃO (x, z; erguer a mão não conta como alcance) em cada quadro e
//   velocidade = deslocamento médio por quadro (±2). Quadro de contato = o mais parado entre os quadros com alcance até 5 cm abaixo
//   do máximo; janela = quadros seguidos em volta dele com a mão a ≤ 3 cm dessa posição (3D); janela_larga = idem a ≤ 10 cm (o trecho
//   todo de carinho/vasculhar, que oscila). osso = a mão de maior alcance; a outra vai em "outra" (ordenha usa as duas).
// Usa: o motor posiciona o personagem pela mão (alvo - mao girado pelo rumo) e prende o som/efeito na janela.
// ESCALA (Bruno 21/12): medido com o corpo na escala do jogo (h.g × PZ.fatorJogo(), a do kit tomada.js): mao e alcance já em metros do
//   mundo do kit; as folgas (3 cm, 10 cm, 5 cm) encolhem junto (os quadros de contato e as janelas são os mesmos). _escala = o fator usado.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(root);
const MAPA = path.resolve(root, '..', 'referencias', 'dados-do-jogo', 'acao-clipe.json'), SAIDA = path.join(root, 'assets', 'pz', 'contato.json');
let nomes = process.argv.slice(2);
if (!nomes.length) { const m = JSON.parse(fs.readFileSync(MAPA, 'utf8')), s = new Set();
  for (const [k, e] of Object.entries(m)) if (e && Array.isArray(e.clipes) && !k.startsWith('Emote:')) e.clipes.forEach(c => s.add(c));
  nomes = [...s].sort(); }
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 320, height: 240 } }); p.on('pageerror', e => console.log('ERRO na página:', String(e)));
await p.goto(pathToFileURL(root).href + '/');   // só como base para os imports relativos (./pz.js)
const r = await p.evaluate(async nomes => {
  const THREE = await import('./runtime/hero3d/vendor/three.module.js'), PZ = await import('./pz.js');
  const h = PZ.humanPZ(PZ.SOBREVIVENTE, null), Z = PZ.fatorJogo(); h.g.position.set(0, 0, 0); h.g.rotation.set(0, 0, 0); h.g.scale.setScalar(Z);
  const inv = new THREE.Matrix4(), v = new THREE.Vector3(), out = {}, erros = [];
  const B = n => h.pz.bones[n];
  for (const nome of nomes) {
    try { await PZ.addClips(nome); } catch (e) { erros.push(nome + ': ' + e.message); continue; }
    const c = PZ.MODELS ? PZ.MODELS.clips[nome] : null, n = (c && c.n) || 0;
    const quadros = [];
    // raiz na origem e sem giro: a posição no mundo já é a relativa à raiz, em metros do kit (sem desfazer a escala)
    for (let f = 0; f < 4096; f++) { h.clip = [nome, f, false]; PZ.sync(h); h.g.updateMatrixWorld(true); inv.identity();
      const pos = o => { v.setFromMatrixPosition(B(o).matrixWorld).applyMatrix4(inv); return [v.x, v.y, v.z]; };
      const q = { R: pos('Bip01_R_Hand'), L: pos('Bip01_L_Hand'), P: pos('Bip01_Pelvis') };
      if (n ? f >= n : (quadros.length && JSON.stringify(q) === JSON.stringify(quadros[quadros.length - 1]))) break;   // fim do clipe (clamp)
      quadros.push(q); if (n && f >= n - 1) break; }
    out[nome] = quadros; }
  h.clip = null; return { out, erros, Z };
}, nomes);
const d = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]), r4 = x => Math.round(x * 1e4) / 1e4;
const dh = (a, c) => Math.hypot(a[0] - c[0], a[2] - c[2]);   // no chão (x, z): o motor posiciona o corpo no plano pela mão
const Z = r.Z;
function mede(Q, lado) { const H = Q.map(q => q[lado]), n = H.length, al = Q.map(q => dh(q[lado], q.P));
  const vel = H.map((_, i) => { let s = 0, k = 0; for (let j = Math.max(1, i - 2); j <= Math.min(n - 1, i + 2); j++) { s += d(H[j], H[j - 1]); k++; } return k ? s / k : 0; });
  const max = Math.max(...al); let best = -1;
  for (let i = 0; i < n; i++) if (al[i] >= max - .05 * Z && (best < 0 || vel[i] < vel[best] - 1e-9)) best = i;
  const faixa = lim => { let q0 = best, q1 = best; while (q0 > 0 && d(H[q0 - 1], H[best]) <= lim) q0--; while (q1 < n - 1 && d(H[q1 + 1], H[best]) <= lim) q1++; return [q0, q1]; };
  return { osso: lado === 'R' ? 'Bip01_R_Hand' : 'Bip01_L_Hand', quadro: best, janela: faixa(.03 * Z), janela_larga: faixa(.10 * Z), mao: H[best].map(r4), len: n,
    alcance: r4(al[best]), vel: r4(vel[best]) }; }
const ant = fs.existsSync(SAIDA) ? JSON.parse(fs.readFileSync(SAIDA, 'utf8')) : {};
const res = { ...ant, _escala: r4(Z), _sobre: 'GERADO por pipeline/medir_contato.mjs (não editar). mao = metros, relativa à raiz com giro 0 (x lado, y altura, z à frente); ' +
  'quadro = contato (mão mais longe da pelve no chão e mais parada); janela = quadros com a mão a ≤3 cm dele; janela_larga = a ≤10 cm; ' +
  'alcance = mão→pelve no chão (m); vel = m/quadro no contato. Corpo na escala do jogo (_escala = PZ.fatorJogo(), kit tomada.js).' };
let k = 0;
for (const [nome, Q] of Object.entries(r.out)) { if (!Q.length) { r.erros.push(nome + ': sem quadros'); continue; }
  const a = mede(Q, 'R'), c = mede(Q, 'L'), [m, o] = a.alcance >= c.alcance ? [a, c] : [c, a];
  res[nome] = { ...m, outra: { osso: o.osso, quadro: o.quadro, janela: o.janela, janela_larga: o.janela_larga, mao: o.mao, alcance: o.alcance } }; k++; }
const ord = Object.fromEntries(Object.keys(res).sort((x, y) => (x[0] === '_' && y[0] !== '_' ? -1 : y[0] === '_' && x[0] !== '_' ? 1 : x < y ? -1 : 1)).map(x => [x, res[x]]));
fs.writeFileSync(SAIDA, JSON.stringify(ord, null, 0).replace(/\},"/g, '},\n"').replace(/^\{"/, '{\n"') + '\n');
console.log(`contato.json: ${k} clipes medidos${r.erros.length ? ' · ' + r.erros.length + ' com erro:\n  ' + r.erros.join('\n  ') : ''}`);
await b.close();
