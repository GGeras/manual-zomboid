// Conferência rápida da página de um vídeo longo ANTES de renderizar: abre, passa pelo meio de cada tomada e junta o que o motor reclamou.
// Uso (em projeto/, com source ferramentas/env.sh): node longo/conferir.mjs longo-<id>.html
// Sai 0 = sem erro · 1 = erro do motor (item sem malha, ícone que não existe, tomadas x falas, erro na página) · 2 = a página nem abriu.
import { confere } from './padrao.mjs';
import { createRequire } from 'node:module'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const r = createRequire(path.resolve('pipeline/x.js')); const { chromium } = (() => { try { return r('playwright'); } catch { return r('playwright-core'); } })();
const pagina = process.argv[2];
if (!pagina) { console.error('uso: node longo/conferir.mjs longo-<id>.html'); process.exit(2); }
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--force_high_performance_gpu', '--use-angle=d3d11'] : [])] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const erros = new Set(), avisos = new Set();
let caiu; const quebrou = new Promise((_, no) => { caiu = no; }); quebrou.catch(() => {});
p.on('pageerror', e => { erros.add('erro na página: ' + String(e).slice(0, 400)); caiu(new Error('a montagem parou no erro acima')); });
p.on('console', m => { const t = m.text();
  if (/^longo: sem ângulo livre/.test(t)) avisos.add(t);
  else if (/^longo:/.test(t)) erros.add(t);
  else if (m.type() === 'error') avisos.add('console: ' + t.slice(0, 200)); });
let abriu = true;
try {
  await p.goto(pathToFileURL(path.resolve(pagina)).href);
  await Promise.race([p.waitForFunction(() => window.__pronto === true, null, { timeout: 240000 }), quebrou]);   // erro durante a montagem: não espera os 4 min
  const meios = await p.evaluate(() => window.__CUTS.map((c, i, l) => (c + (l[i + 1] ?? window.__duration * 30)) / 60));
  const soltos = [];
  if (!process.env.SEM_APOIO) for (let i = 0; i < meios.length; i += 20) soltos.push(...await p.evaluate(ts => ts.flatMap(t => window.__apoio ? window.__apoio(t) : (window.__seek(t), [])), meios.slice(i, i + 20)));   // passa por todas as tomadas uma vez só
  const d = await p.evaluate(() => window.__duration);
  for (const m of soltos) erros.add(`objeto ${m.folga > 0 ? 'no ar' : 'afundado'}: "${m.nome}" na tomada ${m.k} (${m.folga} m)`);
  // take vazio ou repetido (27/12, Klistro): AVISO com as tomadas, para corrigir antes do render
  const tempos = await p.evaluate(() => window.__CUTS.flatMap((c, i, l) => { const a = c / 30, z = (l[i + 1] ?? window.__duration * 30) / 30; return [a + (z - a) * .15, a + (z - a) * .85]; }));
  const ev = [];
  for (let i = 0; i < tempos.length; i += 20) ev.push(...await p.evaluate(ts => ts.map(t => window.__eventos(t)), tempos.slice(i, i + 20)));
  const parado = [], lugar = [], vazio = []; let onde = null, seguidas = 0;
  for (let k = 0; k < meios.length; k++) {
    const a = ev[2 * k], z = ev[2 * k + 1], dur = (z.t - a.t) / .7;
    if (a.folha) { onde = null; continue; }
    if (!a.pos) { onde = null; if (!a.itens && !a.zumbi && !a.carros && !z.tapado) vazio.push(k); continue; }
    if (dur >= 3 && !a.zumbi && a.clipe === z.clipe && /^s_(idle|emote|thumbsup)/.test(a.clipe) && Math.hypot(z.pos[0] - a.pos[0], z.pos[1] - a.pos[1]) < .3) parado.push(k);
    if (a.zumbi || Math.hypot(z.pos[0] - a.pos[0], z.pos[1] - a.pos[1]) >= 1) { onde = null; continue; }   // luta e caminhada não são o mesmo ponto
    seguidas = onde && onde.l === a.l && Math.hypot(onde.pos[0] - a.pos[0], onde.pos[1] - a.pos[1]) < 1 ? seguidas + 1 : 0; onde = a;
    if (seguidas >= 2) lugar.push(k);
  }
  for (const [nome, l] of [['personagem parado', parado], ['terceira tomada ou mais no mesmo ponto', lugar], ['sem personagem, objeto nem zumbi', vazio]]) if (l.length) avisos.add(`take: ${nome} em ${l.length} tomada(s): ${l.join(' ')}`);
  // ANDAR (29/12, Klistro: "animação de andar e continuar no mesmo lugar", "deslizando"): o pé no chão fica parado e quem anda sai do lugar
  if (await p.evaluate(() => !!window.__pes)) {
    const passo = 1 / 15, corpo = [], total = await p.evaluate(() => window.__duration);
    for (let t0 = .05; t0 < total; t0 += passo * 200) corpo.push(...await p.evaluate(([de, ate, ps]) => { const s = []; for (let t = de; t < ate - 1e-6; t += ps) s.push(window.__pes(t)); return s; }, [t0, Math.min(total, t0 + passo * 200), passo]));
    const por = {};
    for (let i = 1; i < corpo.length; i++) { const a = corpo[i - 1], z = corpo[i]; if (!a || !z || a.k !== z.k || !z.anda || !a.anda) continue;
      const q = por[z.k] ??= { pe: 0, np: 0, parado: 0, max: 0 }, v = Math.hypot(z.p[0] - a.p[0], z.p[2] - a.p[2]) / passo;
      q.parado = v < .2 ? q.parado + passo : 0; q.max = Math.max(q.max, q.parado);
      // o pé mais parado dos dois é o de apoio; correr tem fase no ar (não conta)
      if (v < 2 && !z.corre) { const fv = n => Math.hypot(z.pe[n][0] - a.pe[n][0], z.pe[n][2] - a.pe[n][2]) / passo; q.pe += Math.min(fv(0), fv(1)); q.np++; } }
    for (const [k, q] of Object.entries(por)) { if (q.max > .5) erros.add(`andar: tomada ${k}: anda sem sair do lugar por ${q.max.toFixed(1)} s`); if (q.np > 8 && q.pe / q.np > .8) erros.add(`andar: tomada ${k}: pé de apoio deslizando a ${(q.pe / q.np).toFixed(2)} m/s`); }
    console.log(`conferir: andar medido em ${Object.keys(por).length} tomada(s): ${Object.entries(por).map(([k, q]) => k + '=' + (q.np ? (q.pe / q.np).toFixed(2) : '-')).join(' ')}`);
  }
  // GOLPE LONGE (30/12, Klistro: "quase sempre muito longe do zumbi quando bate"): arma ou pé a mais de 0,35 m do corpo (mais de 3 m é golpe em porta ou janela)
  for (const g of await p.evaluate(() => window.__contatos ? window.__contatos() : [])) if (g.folga > .35 && g.folga < 3) erros.add(`golpe longe: tomada ${g.k}, ${g.clip} aos ${g.em} s, ${g.folga} m do zumbi`);
  // 31/12, Klistro (saque 04:28): arma fora do golpe passando pela cabeça e personagem em cima do zumbi caído
  for (const [k, t, , d, mao] of await p.evaluate(() => window.__armaNaCabeca ? window.__armaNaCabeca() : [])) avisos.add(`arma na cabeça: tomada ${k} aos ${t} s, ${mao} a ${d} m do meio da cabeça`);
  for (const [k, t, d] of await p.evaluate(() => window.__noCorpo ? window.__noCorpo() : [])) erros.add(`em cima do corpo: tomada ${k} aos ${t} s, pé a ${d} m dele`);
  // RÉGUA DO SAQUE (01/01/27, Klistro: "retrocesso é inaceitável"): canal/longo/padrao-saque.md
  const regua = await p.evaluate(() => window.__padrao);
  for (const f of confere(regua, { excecoes: regua.excecoes })) erros.add('régua do saque: ' + f);
  console.log(`conferir: régua ${JSON.stringify(regua)}`);
  console.log(`conferir: ${meios.length} tomadas, ${d.toFixed(1)} s`);
} catch (e) { abriu = false; erros.add('a página não ficou pronta: ' + String(e.message).split('\n')[0]); }
await b.close();
for (const a of avisos) console.log('AVISO ' + a);
for (const x of erros) console.log('ERRO  ' + x);
console.log(`conferir: ${erros.size} erro(s), ${avisos.size} aviso(s)`);
process.exit(!abriu ? 2 : erros.size ? 1 : 0);
