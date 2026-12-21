// saltos.mjs — R30 (19/12, revisão total do EP58): acha troca de animação sem ponte (pose que pula num quadro).
// Uso, na pasta projeto/:  node pipeline/saltos.mjs NN [t0 t1]   (segundos do vídeo, com a abertura; padrão: o vídeo todo)
// Para cada quadro mede quanto cabeça e mãos andam EM VOLTA DA PELVE (a pose, sem o deslocamento do corpo) e quanto a pelve anda.
// Lista os saltos de pose acima de 5 cm num quadro que não são corte de tomada. Movimento rápido de verdade (martelada, virar página,
// aceno) aparece como 3+ quadros seguidos de valor parecido; salto de troca seca aparece como 1 quadro isolado, bem acima dos vizinhos.
// Portões quadro a quadro (20/12, canal/regras-de-cena.md; lê window.__tomada do kit projeto/tomada.js — contrato: projeto/tomada.js):
//   SALTO NO CORTE (P8/N2)      último quadro de Tn × 1º de Tn+1, com a câmera no mesmo plano (alvo < 10% da altura do quadro, altura ±10%)
//                               ou entra_de de mistura/continuidade (epNN.tomadas.json): pose ou corpo > 8 cm = ERRO. Não depende do kit.
//   com window.__tomada (episódio sem kit: pulado, linha INFO):
//   DESLIZE (P10)               pé de apoio (o mais baixo) anda > 2 cm no chão por quadro sem clipe de andar/correr/girar tocando
//   MÃO LONGE DO ALVO (P3)      nos quadros de contato: osso mao_osso a > 10 cm do alvo em > 40% da janela
//   FRENTE FORA DO ALVO (P3)    frente do corpo (linha do quadril, no chão) a > 35° (mediana) da direção do alvo
//   CLIPE FORA DA AÇÃO (P2)     nenhum clipe tocando no conjunto da ação (referencias/dados-do-jogo/acao-clipe.json) por > 6 quadros
//   item na mão (P5/P6/N1)      MÃO VAZIA NA AÇÃO, ITEM NO OSSO ERRADO, ITEM NA MÃO SEM DECLARAÇÃO (> 3 quadros); ITEM DA MÃO ERRADO (uuid),
//                               ITEM FORA DO TAMANHO (±10%), ITEM DUPLICADO (mão e chão); ITEM SURGIU/SUMIU (liga/desliga a > 3 quadros
//                               de mudança em maos); ITEM SUMIU NO CORTE (mãos mudam entre tomadas sem entra_de de corte)
//   ROSTO DE COSTAS NO GESTO (P13) emote tocando e rosto (eixo do Bip01_Head, no chão) a > 50° da câmera em > 40% do gesto
//   SOMBRA FORA DA HORA (L2)    sol esperado (__tomada.sol) × luz direcional real > 5° ;  HORA VOLTOU (L3): hora menor que a anterior
// Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]) -> ACEITO (camera.excecao da tomada não vale aqui: só enquadramento, no inspect).
// Velocidade: o laço roda com window.__SEMDESENHO = true (o engine pula o desenho; PZ_SEMDESENHO=0 desliga). Teste: PZ_TESTE_INIT=arquivo.js injeta um script antes da página.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [ep, a0, a1] = process.argv.slice(2); if (!ep) { console.log('uso: node pipeline/saltos.mjs NN [t0 t1]'); process.exit(1); }
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const lerJ = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const MAN = lerJ(`ep${ep}.ep.json`) || {};
let TOM = lerJ(`ep${ep}.tomadas.json`); if (TOM && !Array.isArray(TOM)) TOM = TOM.tomadas || [];
const AC = lerJ('../referencias/dados-do-jogo/acao-clipe.json') || {};
const SEMDES = process.env.PZ_SEMDESENHO !== '0';
const SEMDES_OK = ['engine.js', 'ep3d.js', 'ep-core.js', 'tomada.js'].some(f => { try { return fs.readFileSync(f, 'utf8').includes('__SEMDESENHO'); } catch { return false; } });
const b = await chromium.launch({ executablePath: process.env.PZ_CHROME, args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERRO na página:', String(e)));
if (process.env.PZ_TESTE_INIT) await p.addInitScript({ path: path.resolve(process.env.PZ_TESTE_INIT) });
await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
await p.evaluate(async () => { if (window.__ready) await window.__ready; });
const T0 = Date.now();
const r = await p.evaluate(async ([a0, a1, SEMDES]) => { const E = await import('./engine.js'), T3 = E.THREE, EP = window.EP, off = EP.OFF || 0;
  const cortes = (EP.T || []).map(t => t + off), t0 = a0 != null ? +a0 : off, t1 = a1 != null ? +a1 : (EP.END || 60), res = [];
  const falas = (EP.T || []).map(t => Math.round((t + off) * 30) - 3);   // C(i) do ep-core: 1º quadro da tomada i
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const AR = v => [v.x, v.y, v.z], W = o => AR(o.getWorldPosition(new T3.Vector3()));
  // maior lado do item no PRÓPRIO eixo (caixa alinhada ao mundo inflaria/encolheria a vara inclinada)
  const tamI = c => { c.updateMatrixWorld(true); const inv = new T3.Matrix4().copy(c.matrixWorld).invert(), bb = new T3.Box3(), pt = new T3.Vector3(), m = new T3.Matrix4();
    c.traverse(o => { if (!o.isMesh || !o.geometry || !vis(o)) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const g = o.geometry.boundingBox; m.multiplyMatrices(inv, o.matrixWorld);
      for (const x of [g.min.x, g.max.x]) for (const y of [g.min.y, g.max.y]) for (const z of [g.min.z, g.max.z]) bb.expandByPoint(pt.set(x, y, z).applyMatrix4(m)); });
    if (bb.isEmpty()) return 0; const s = bb.getSize(new T3.Vector3()), ws = c.getWorldScale(new T3.Vector3()); return Math.max(s.x * Math.abs(ws.x), s.y * Math.abs(ws.y), s.z * Math.abs(ws.z)); };
  const nomeI = c => { let it = null; c.traverse(o => { if (!it && o.userData && o.userData.item) it = o.userData.item; }); return it; };
  const camI = () => { const c = E.cam; c.updateMatrixWorld(); const d = c.getWorldDirection(new T3.Vector3()); return { d: AR(d), g: AR(c.position.clone().addScaledVector(d, 80)), h: c.top - c.bottom }; };
  const solI = () => { let s = null; E.scene.traverse(o => { if (o.isDirectionalLight && o.intensity > 0 && vis(o) && (!s || o.intensity > s.intensity)) s = o; }); if (!s) return null;
    s.updateMatrixWorld(); s.target.updateMatrixWorld(); const d = new T3.Vector3().setFromMatrixPosition(s.matrixWorld).sub(new T3.Vector3().setFromMatrixPosition(s.target.matrixWorld)).normalize(); return AR(d); };
  const antes = window.__SEMDESENHO; if (SEMDES) window.__SEMDESENHO = true;
  try {
    for (let k = Math.round(t0 * 30); k <= Math.round(t1 * 30); k++) { await window.__seek(k / 30); let h = null;
      if (window.__SEMDESENHO && E.PZ && E.PZ.syncAll) E.PZ.syncAll();   // sem desenho, os ossos ainda precisam da pose do quadro
      // 20/12: o personagem (E.S) primeiro; antes pegava o 1º esqueleto da cena, que podia ser um zumbi
      const acha = raiz => raiz && raiz.traverse(o => { if (!h && o.isSkinnedMesh && vis(o) && o.skeleton.bones.some(x => x.name === 'Bip01_Head')) h = o; });
      acha(E.S && E.S.g); if (!h) acha(E.scene);
      if (!h) { res.push(null); continue; } if (E.S && E.S.g) E.S.g.updateMatrixWorld(true); h.updateMatrixWorld(true);
      const B = {}; h.skeleton.bones.forEach(x => { B[x.name] = x; }); if (E.S && E.S.pz && E.S.pz.bones && h.skeleton.bones.includes(E.S.pz.bones.Bip01_Head)) Object.assign(B, E.S.pz.bones);
      const g = n => { const m = B[n].matrixWorld.elements; return [m[12], m[13], m[14]]; };
      const q = { t: k / 30, k, c: [g('Bip01_Head'), g('Bip01_L_Hand'), g('Bip01_R_Hand')], p: g('Bip01_Pelvis'), cam: camI() };
      const tom = window.__tomada; if (tom) { q.tom = JSON.parse(JSON.stringify(tom));
        q.pes = [['Bip01_L_Toe0', 'Bip01_L_Foot'], ['Bip01_R_Toe0', 'Bip01_R_Foot']].map(([a, b]) => B[a] ? g(a) : B[b] ? g(b) : null);
        q.coxa = B.Bip01_L_Thigh && B.Bip01_R_Thigh ? [g('Bip01_L_Thigh'), g('Bip01_R_Thigh')] : null;
        { const m = B.Bip01_Head.matrixWorld.elements; q.cab = [[m[0], m[1], m[2]], [m[4], m[5], m[6]], [m[8], m[9], m[10]]]; }
        q.raiz = E.S && E.S.g ? AR(E.S.g.getWorldDirection(new T3.Vector3())) : null; q.sol = solI();
        const M = tom.maos || {}, ossos = new Set(['Bip01_Prop1', 'Bip01_Prop2', M.R && M.R.osso, M.L && M.L.osso].filter(Boolean)); q.props = {};
        ossos.forEach(os => { const bo = B[os]; q.props[os] = !bo ? [] : bo.children.filter(c => { let ok = false; c.traverse(o => { if (o.isMesh && vis(o)) ok = true; }); return ok; })
          .map(c => { const us = []; c.traverse(o => { if (us.length < 24) us.push(o.uuid); }); return { u: c.uuid, us, it: nomeI(c), tam: +tamI(c).toFixed(3) }; }); });
        if (tom.contato && tom.mao_osso && B[tom.mao_osso]) q.mao = g(tom.mao_osso);
        if (tom.alvo) { let a = null; const al = tom.alvo, o = al.uuid ? E.scene.getObjectByProperty('uuid', al.uuid) : null;
          if (o && al.osso) { const bo = o.getObjectByName(al.osso); if (bo) a = W(bo); }
          if (!a && al.ponto) a = al.ponto; if (!a && o) a = W(o); q.alvo = a; } }
      res.push(q); }
  } finally { window.__SEMDESENHO = antes; }
  return { res, cortes, falas, cuts: window.__CUTS || [], intro: window.__INTRO || 0 }; }, [a0, a1, SEMDES]);
const TEMPO = (Date.now() - T0) / 1000;
await b.close();

const d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) * 100, rel = (q, i) => q.c[i].map((v, j) => v - q.p[j]);
const poseD = (u, v) => Math.max(...[0, 1, 2].map(k => d(rel(v, k), rel(u, k))));
const L = []; for (let i = 1; i < r.res.length; i++) { const u = r.res[i - 1], v = r.res[i]; if (!u || !v) continue;
  if (r.cortes.some(c => v.t > c - .2 && v.t < c + .1)) continue;   // a troca de tomada cai até ~0,1 s antes do T do cfg; o 1º quadro depois do corte não tem vizinho comparável
  L.push({ t: v.t, pose: poseD(u, v), corpo: d(v.p, u.p) }); }
const isolado = L.filter((x, i) => x.pose > 5 && x.pose > 2 * Math.max(L[i - 1]?.pose || 0, L[i + 1]?.pose || 0));
console.log(`quadros ${L.length} · pose média ${(L.reduce((s, x) => s + x.pose, 0) / L.length).toFixed(2)} cm/quadro`);
console.log(isolado.length ? 'SALTOS (pose > 5 cm num quadro isolado, fora de corte):\n' + isolado.map(x => `  ${x.t.toFixed(2)} s · pose ${x.pose.toFixed(1)} cm · corpo ${x.corpo.toFixed(1)} cm`).join('\n') : 'sem saltos de pose');

// ---------------------------------------------------------------- portões quadro a quadro (20/12)
const G = [], INFO = [], add = (t0, t1, m, T) => G.push({ t0, t1, m, T });
const R = r.res, idx = k => R.findIndex(q => q && q.k === k);
const Tde = k => { let i = -1; r.falas.forEach((f, j) => { if (k >= f) i = j; }); return i; };
const Tq = q => q.tom && Number.isInteger(q.tom.T) ? q.tom.T : Tde(q.k);
const ent = i => (TOM && TOM[i] && TOM[i].entra_de) || '';
const xz = v => { const n = Math.hypot(v[0], v[2]); return n < 1e-6 ? null : [v[0] / n, v[2] / n]; };
const ang2 = (a, b) => (a && b) ? Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) * 180 / Math.PI : null;
const ang3 = (a, b) => { const na = Math.hypot(...a), nb = Math.hypot(...b); return Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (na * nb)))) * 180 / Math.PI; };
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
const f1 = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
// runs: quadros marcados com a mesma chave em sequência (gap ≤ 1 quadro) -> [{i0, i1, n, v: [valores]}]
const runs = (marks) => { const out = new Map(); for (const [key, i, v] of marks) { const a = out.get(key) || []; const L = a[a.length - 1];
    if (L && i - L.i1 <= 2) { L.i1 = i; L.n++; L.v.push(v); } else a.push({ i0: i, i1: i, n: 1, v: [v] }); out.set(key, a); } return out; };

// 1. SALTO NO CORTE (vale sem o kit: mede câmera e pose)
{ const bnd = [...new Set([...r.falas, ...r.cuts])].filter(x => x > r.intro + 1).sort((a, b) => a - b);
  for (const bk of bnd) { const i = idx(bk); if (i < 1) continue; const u = R[i - 1], v = R[i]; if (!u || !v) continue;
    const mesmo = ang3(u.cam.d, v.cam.d) < 5 && d(u.cam.g, v.cam.g) / 100 < .1 * u.cam.h && Math.abs(v.cam.h / u.cam.h - 1) <= .1;
    const Ti = Tq(v), e = r.falas.includes(bk) ? ent(Ti) : '', cont = /mistura|continu|\.fim\b/i.test(e) && !/^\s*corte/i.test(e);
    if (!mesmo && !cont) continue;
    const pose = poseD(u, v), corpo = d(u.p, v.p);
    if (pose > 8 || corpo > 8) add(u.t, v.t, `SALTO NO CORTE: T${Tq(u)}→T${Ti} pose ${f1(pose)} cm, corpo ${f1(corpo)} cm (${mesmo ? 'câmera no mesmo plano' : 'entra_de "' + e + '"'}; máx 8 cm: mistura da última pose ou corte que muda o plano)`, Ti); } }

const comTom = R.filter(q => q && q.tom);
if (!comTom.length) INFO.push('INFO: sem window.__tomada (episódio sem o kit projeto/tomada.js): DESLIZE, MÃO/FRENTE NO ALVO, CLIPE DA AÇÃO, ITEM NA MÃO, ROSTO NO GESTO, SOMBRA/HORA pulados');
else {
  // 2. DESLIZE
  { const ANDA = /walk|run|sprint|jog|strafe|turn|step|andar|correr|gira/i, mk = [];
    for (let i = 1; i < R.length; i++) { const u = R[i - 1], v = R[i]; if (!u || !v || !u.tom || !v.tom || Tq(u) !== Tq(v) || !u.pes || !v.pes || !u.pes[0] || !u.pes[1] || !v.pes[0] || !v.pes[1]) continue;
      if (r.cuts.includes(v.k)) continue;
      const pe = u.pes[0][1] <= u.pes[1][1] ? 0 : 1, dx = Math.hypot(v.pes[pe][0] - u.pes[pe][0], v.pes[pe][2] - u.pes[pe][2]) * 100;
      const cl = [...(u.tom.clipes || []), ...(v.tom.clipes || [])]; if (dx > 2 && !cl.some(c => ANDA.test(c))) mk.push([`${Tq(v)}|${(v.tom.clipes || []).join('+')}`, i, dx]); }
    runs(mk).forEach((a, key) => a.forEach(x => { const [T, cl] = key.split('|');
      add(R[x.i0].t, R[x.i1].t, `DESLIZE: T${T} pé de apoio anda ${f1(Math.max(...x.v))} cm/quadro sem clipe de andar (tocando: ${cl || 'nenhum'}; máx 2 cm)`, +T); })); }
  // 3. MÃO LONGE DO ALVO / FRENTE FORA DO ALVO — raiz conferida pelas mãos (as mãos ficam à frente da pelve na média)
  { let sg = 0; comTom.forEach(q => { if (q.raiz) { const f = xz(q.raiz); [1, 2].forEach(j => { const h = xz(q.c[j].map((x, k) => x - q.p[k])); if (f && h) sg += f[0] * h[0] + f[1] * h[1]; }); } });
    const SR = sg < 0 ? -1 : 1;
    const frente = q => { if (!q.coxa || !q.raiz) return null; const rx = q.coxa[1][0] - q.coxa[0][0], rz = q.coxa[1][2] - q.coxa[0][2]; let f = xz([rz, 0, -rx]); const ra = xz(q.raiz.map(x => x * SR));
      if (!f || !ra) return ra; if (f[0] * ra[0] + f[1] * ra[1] < 0) f = [-f[0], -f[1]]; return f; };
    const mk = []; R.forEach((q, i) => { if (q && q.tom && q.tom.contato && q.mao && q.alvo) mk.push([`${Tq(q)}|${q.tom.mao_osso}`, i, q]); });
    runs(mk).forEach((a, key) => a.forEach(x => { const [T, os] = key.split('|'), Q = x.v, ds = Q.map(q => d(q.mao, q.alvo)), ruim = ds.filter(v => v > 10).length;
      if (ruim / Q.length > .4) add(Q[0].t, Q[Q.length - 1].t, `MÃO LONGE DO ALVO: T${T} ${os} a ${f1(med(ds))} cm do alvo (${Math.round(ruim / Q.length * 100)}% da janela de contato acima de 10 cm; máx 40%)`, +T);
      const an = Q.map(q => { const dir = xz(q.alvo.map((v, k) => v - q.p[k])); return Math.hypot(q.alvo[0] - q.p[0], q.alvo[2] - q.p[2]) < .15 ? null : ang2(frente(q), dir); }).filter(v => v != null);
      if (an.length && med(an) > 35) add(Q[0].t, Q[Q.length - 1].t, `FRENTE FORA DO ALVO: T${T} corpo a ${Math.round(med(an))}° da direção do alvo (máx 35°)`, +T); }));
    // 6. ROSTO DE COSTAS NO GESTO — eixo do rosto calibrado no vídeo (o eixo do Bip01_Head que mais acompanha a frente do corpo)
    let best = null; for (let a = 0; a < 3; a++) for (const s of [1, -1]) { let sm = 0, n = 0; comTom.forEach(q => { const f = frente(q), c = xz(q.cab[a].map(x => x * s)); if (f && c) { sm += f[0] * c[0] + f[1] * c[1]; n++; } });
      if (n && (!best || sm / n > best.v)) best = { a, s, v: sm / n }; }
    if (best) INFO.push(`INFO: rosto = eixo ${best.s < 0 ? '−' : '+'}${'xyz'[best.a]} do Bip01_Head (acompanha a frente do corpo: ${best.v.toFixed(2)}; 1 = sempre); frente pelas mãos ${SR > 0 ? '+z' : '−z'} da raiz`);
    if (best) { const mg = []; R.forEach((q, i) => { if (q && q.tom && q.tom.gesto) mg.push([`${Tq(q)}`, i, ang2(xz(q.cab[best.a].map(x => x * best.s)), xz(q.cam.d.map(x => -x)))]); });
      runs(mg).forEach((a, T) => a.forEach(x => { const v = x.v.filter(y => y != null), ruim = v.filter(y => y > 50).length;
        if (process.env.PZ_DEBUG) console.log(`debug rosto T${T}: mediana ${Math.round(med(v))}° (${v.length} quadros)`);
        if (v.length && ruim / v.length > .4) add(R[x.i0].t, R[x.i1].t, `ROSTO DE COSTAS NO GESTO: T${T} rosto a ${Math.round(med(v))}° da câmera (máx 50° em 60% do gesto)`, +T); })); } }
  // 4. CLIPE FORA DA AÇÃO
  { const CJ = new Map(), conj = a => { if (CJ.has(a)) return CJ.get(a); let s = null;
      if (/^animacao\./.test(a)) s = new Set([a.slice(9)]);
      else if (AC[a]) { s = new Set(); const pega = k => { const x = AC[k]; if (!x || typeof x !== 'object') return; (x.clipes || []).forEach(c => s.add(c));
          const vp = x.variante_por_altura; if (vp && typeof vp === 'object') Object.values(vp).flat().forEach(c => typeof c === 'string' && s.add(c)); };
        pega(a); Object.keys(AC).filter(k => k.startsWith(a + ':')).forEach(pega); (AC[a].variantes || []).forEach(pega); }
      CJ.set(a, s); return s; };
    const mk = [], sem = new Set(); R.forEach((q, i) => { if (!q || !q.tom || !q.tom.acao) return; const s = conj(q.tom.acao); if (!s) { sem.add(q.tom.acao); return; }
      if (!(q.tom.clipes || []).some(c => s.has(c))) mk.push([`${Tq(q)}|${q.tom.acao}|${(q.tom.clipes || []).join('+')}`, i, 1]); });
    sem.forEach(a => INFO.push(`AVISO: ação "${a}" sem linha em referencias/dados-do-jogo/acao-clipe.json (CLIPE FORA DA AÇÃO não conferido nela)`));
    runs(mk).forEach((a, key) => a.forEach(x => { if (x.n <= 6) return; const [T, ac, cl] = key.split('|');
      add(R[x.i0].t, R[x.i1].t, `CLIPE FORA DA AÇÃO: T${T} ação ${ac} tocando ${cl || 'nada'} por ${x.n} quadros (esperado: ${[...conj(ac)].slice(0, 4).join(', ')}; máx 6)`, +T); })); }
  // 5. ITEM NA MÃO
  { const OS = { R: 'Bip01_Prop1', L: 'Bip01_Prop2' }, OUT = { R: 'L', L: 'R' }, mk = [], estado = (q, s) => { const de = q.tom.maos && q.tom.maos[s];
      return (q.props[(de && de.osso) || OS[s]] || []); };
    const nomeDe = x => x.it || x.u.slice(0, 8);
    R.forEach((q, i) => { if (!q || !q.tom || !q.props) return; const T = Tq(q), M = q.tom.maos || {};
      for (const s of ['R', 'L']) { const de = M[s] && M[s].item ? M[s] : null, os = (de && de.osso) || OS[s], no = q.props[os] || [], o = OUT[s], deO = M[o] && M[o].item ? M[o] : null, osO = (deO && deO.osso) || OS[o];
        if (de && (q.tom.chao_itens || []).includes(de.item)) mk.push([`ITEM DUPLICADO|${T}|${s}|${de.item} declarado na mão e no chão`, i, 1]);
        if (de) { if (!no.length) { const errado = (q.props[osO] || []).length && !deO; mk.push([`${errado ? 'ITEM NO OSSO ERRADO' : 'MÃO VAZIA NA AÇÃO'}|${T}|${s}|${de.item}${errado ? ' (está em ' + osO + ', declarado ' + os + ')' : ' (' + os + ' vazio)'}`, i, 3]); }
          else { const it = (de.uuid && no.find(x => x.u === de.uuid || x.us.includes(de.uuid))) || null;
            if (de.uuid && !it) mk.push([`ITEM DA MÃO ERRADO|${T}|${s}|declarado ${de.item}, na mão ${no.map(nomeDe).join(', ')}`, i, 1]);
            const X = it || no[0]; if (de.tam && X.tam && Math.abs(X.tam / de.tam - 1) > .1) mk.push([`ITEM FORA DO TAMANHO|${T}|${s}|${de.item} maior lado ${X.tam} m, jogo ${de.tam} m (±10%)`, i, 1]);
          } }
        else if (no.length && !(deO && osO === os)) mk.push([`ITEM NA MÃO SEM DECLARAÇÃO|${T}|${s}|${no.map(nomeDe).join(', ')} em ${os}`, i, 3]); } });
    runs(mk).forEach((a, key) => a.forEach(x => { const [m, T, s, det] = key.split('|'); if (x.n <= (x.v[0] === 3 ? 3 : 0)) return;
      add(R[x.i0].t, R[x.i1].t, `${m}: T${T} mão ${s} — ${det}`, +T); }));
    // liga/desliga sem pega/larga, e mãos que mudam no corte sem entra_de de corte
    for (let i = 1; i < R.length; i++) { const u = R[i - 1], v = R[i]; if (!u || !v || !u.tom || !v.tom || !u.props || !v.props) continue;
      for (const s of ['R', 'L']) { const a = estado(u, s).map(nomeDe).sort().join('+'), c = estado(v, s).map(nomeDe).sort().join('+'); if (a === c) continue;
        if (Tq(u) !== Tq(v)) { const e = ent(Tq(v)); if (!/corte/i.test(e)) add(u.t, v.t, `ITEM SUMIU NO CORTE: T${Tq(u)}→T${Tq(v)} mão ${s} ${a || 'vazia'} → ${c || 'vazia'} (entra_de "${e}"; mãos mudam só com corte declarado)`, Tq(v)); continue; }
        const dec = j => { const q = R[j]; return q && q.tom && q.tom.maos && q.tom.maos[s] ? q.tom.maos[s].item || '' : ''; };
        let mudou = false; for (let j = Math.max(1, i - 3); j <= Math.min(R.length - 1, i + 3); j++) if (dec(j) !== dec(j - 1)) mudou = true;
        if (!mudou) add(u.t, v.t, `ITEM SURGIU/SUMIU: T${Tq(v)} mão ${s} ${a || 'vazia'} → ${c || 'vazia'} sem pega/larga declarado (maos do kit) a ≤ 3 quadros`, Tq(v)); } } }
  // 7. SOMBRA FORA DA HORA / HORA VOLTOU
  { const mk = []; let hAnt = null;
    R.forEach((q, i) => { if (!q || !q.tom) return; const T = Tq(q);
      if (q.tom.sol && q.sol) { const a = ang3(q.tom.sol, q.sol); if (a > 5) mk.push([`${T}`, i, [a, q.tom.hora]]); }
      if (typeof q.tom.hora === 'number') { if (hAnt && q.tom.hora < hAnt.h - 1e-3) add(hAnt.t, q.t, `HORA VOLTOU: T${hAnt.T} ${hAnt.h} h → T${T} ${q.tom.hora} h (a hora só avança; volta só com corte declarado)`, T); hAnt = { h: q.tom.hora, t: q.t, T }; } });
    runs(mk).forEach((a, T) => a.forEach(x => { const hs = x.v.map(v => v[1]).filter(h => typeof h === 'number'), hr = hs.length ? `${Math.min(...hs)}–${Math.max(...hs)} h` : 'hora ?';
      add(R[x.i0].t, R[x.i1].t, `SOMBRA FORA DA HORA: T${T} (${hr}) luz do sol a ${f1(Math.max(...x.v.map(v => v[0])))}° da direção da hora (máx 5°)`, +T); })); }
}

// exceções declaradas -> ACEITO
// camera.excecao (ex.: vista do alto R11) só aceita portão de ENQUADRAMENTO (inspect.mjs); aqui nenhum: pose, mão, item e luz não dependem da câmera
const ACE = MAN.aceitos || [], CAM_EXC = null;
G.forEach(w => { const ac = ACE.find(([a, b, ini]) => (a == null || w.t0 >= a - .05) && (b == null || w.t1 <= b + .05) && w.m.startsWith(ini));
  const ce = !ac && CAM_EXC && CAM_EXC.test(w.m) && TOM && TOM[w.T] && TOM[w.T].camera && TOM[w.T].camera.excecao;
  w.nivel = ac || ce ? 'ACEITO' : 'ERRO'; if (ac) w.m += `  [aceito: ${ac[3]}]`; else if (ce) w.m += `  [aceito: camera.excecao T${w.T}: ${ce}]`; });
G.sort((a, b) => a.t0 - b.t0);
const nE = G.filter(w => w.nivel === 'ERRO').length;
console.log(`PORTÕES quadro a quadro: ${nE} erro(s)` + (G.length - nE ? `, ${G.length - nE} aceito(s)` : ''));
G.forEach(w => console.log(`${w.nivel.padEnd(6)} ${w.t0.toFixed(2)} s${w.t1 > w.t0 + .001 ? ' a ' + w.t1.toFixed(2) + ' s' : ''} · ${w.m}`));
INFO.forEach(x => console.log(x));
console.log(`tempo do laço: ${TEMPO.toFixed(1)} s (${r.res.length} quadros, ${(TEMPO * 1000 / Math.max(1, r.res.length)).toFixed(0)} ms/quadro; __SEMDESENHO ${!SEMDES ? 'desligado (PZ_SEMDESENHO=0)' : SEMDES_OK ? 'ligado' : 'pedido, mas o engine ainda não tem a flag'})`);
if (isolado.length || nE) process.exitCode = 1;   // portões (20/12): salto de pose ou portão com ERRO reprova (ferramentas/revisar.py)
