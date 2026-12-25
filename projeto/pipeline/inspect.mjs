// inspect.mjs — inspeção automática de um episódio, ANTES do render final.
// Uso: node pipeline/inspect.mjs NN
// Saídas em out/Video NN - Nome/inspecao/:
//   relatorio.txt   avisos: texto sobreposto/estourando, área ocupada pelos botões do app, personagem fora do quadro ou escondido, trechos parados
//   folha.png       quadros seguidos de cada ação (sem HUD), para conferir a animação
//   (regra 4.4) direção dos sprites: móvel de lado/solto do canto, cortina/tábua desenhada para outra borda da janela
//   (regra 4.5) luz de acordo com o ambiente (window.EP.luz): brilho, contraste, personagem legível, nada estourado
//   (regra 4.6) personagem atravessando móvel (cadeira, poltrona, mesa, bancada)
//   (qualidade-de-take 2) objeto do jogo afundando no piso/móvel ou flutuando (malhas de PZ.itemModel / PZ.propMesh; sonda em ep3d.js objetos)
//   zonas.png       meio de cada cena COM textos + áreas da interface dos apps (vermelho) e área segura (verde) — regra 4.3
//   portões (20/12, canal/regras-de-cena.md; dados do kit projeto/tomada.js: window.__tomada, __cercas, __plantas, __SONS):
//     luz, vazio, chão liso, cabeça × título e borda também no 1º (+2), no meio e no último (−2) quadro de cada tomada (L15)
//     BICHO NA CERCA (A6, > 5 cm), PLANTA NO BICHO (A7), CABEÇA DO BICHO NO TÍTULO (C2), QUEM CORTADO/SOB MODAL/FORA DO QUADRO (C2, __tomada.quem),
//     SPRITE REPETIDO (A4, > 5 aviso, > 8 erro), OBJETO NO CAMINHO (A14, pé > 3 cm dentro), SOM SEM CAUSA NO QUADRO (__SONS), KIT: (recusa do kit = ERRO)
//     sem o dado do kit (episódio antigo), o portão que depende dele é pulado com uma linha INFO no relatório
//   exceção só declarada: "aceitos" do epNN.ep.json e camera.excecao da tomada (epNN.tomadas.json; só portões de enquadramento) -> ACEITO
import { createRequire } from 'node:module';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ep = process.argv[2]; if (!ep) { console.error('uso: node pipeline/inspect.mjs NN'); process.exit(1); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); process.chdir(root);   // fileURLToPath: funciona no Windows (PC com a placa)
const man = JSON.parse(fs.readFileSync(`ep${ep}.ep.json`, 'utf8'));
const out = `out/Video ${ep} - ${man.nome}/inspecao`; fs.mkdirSync(out, { recursive: true });
// REVISÃO SÓ DO QUE MUDOU (22/12): PZ_FAIXAS="12.1-18.4,40-48" (segundos) mede só esses trechos; quem decide é o revisar.py, pela impressão digital
const FX = (process.env.PZ_FAIXAS || '').split(',').filter(Boolean).map(x => x.split('-').map(Number)), fora = t => FX.length > 0 && !FX.some(([a, b]) => t >= a && t <= b);
const STEP = 10 / 30;                      // sonda a cada 10 frames
const LIMIT = +(process.argv[3] || 0);       // opcional: inspeciona só até esse segundo (teste)
// REGRA 4.3 (22/11): áreas cobertas pela interface dos apps (TikTok / Reels / Shorts, tela 1080×1920) — nada importante pode ficar embaixo
//   direita = curtir / comentar / salvar / compartilhar / disco; base = @canal, descrição, música e barra de navegação; topo = abas e busca
const SAFE = [{ n: 'botões curtir/comentar/compartilhar (direita)', x0: 940, x1: 1080, y0: 860, y1: 1720 },
  { n: 'descrição/@canal/música (base)', x0: 0, x1: 1080, y0: 1560, y1: 1920 },
  { n: 'abas e busca do app (topo)', x0: 0, x1: 1080, y0: 0, y1: 190 }];
const MARGEM = 40;
const TXT = process.platform !== 'win32';   // ffmpeg do Windows sem fontconfig cai no drawtext: lá as folhas saem sem os rótulos de tempo                          // nenhum elemento importante encosta na borda da tela (respiro mínimo)
const BOXES = '.ui,.panel,.tw,.chip,.stamp,.pzitem,.card,.mb,.big,.bm,.bml,.moodle,.mtag,.ver';   // elementos que entram na conferência de harmonia
const IMPORTANT = '.chip,.panel,.bar,.bartag,.stamp,.big,.pct,.pzitem';
const TEXT = '.t1,.t2,.chip,.panel,.bartag,.stamp,.big,.pct,.mtag,.pzitem,.ins,.ver';   // .ins = elemento de tela simulada que conta para o ritmo

const browser = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: process.env.PZ_GPU ? ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--enable-gpu-rasterization'] : ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = [], cons = new Set(), KITM = []; let tCur = 0; page.on('pageerror', e => errs.push(String(e)));
// portões (20/12): os avisos do console das regras de luz e cerca (cenarios.js) também entram no relatório (antes se perdiam)
// 'KIT:' = recusa do kit de cena (projeto/tomada.js) = ERRO; 'KIT: info ...' é só informação
page.on('console', m => { const x = m.text(); if (/^(LUZ|CERCA)\b/.test(x)) cons.add(x.slice(0, 160));
  if (/^KIT:/.test(x) && !/^KIT:\s*\(?info\b/i.test(x)) KITM.push([tCur, x.slice(0, 200)]); });
if (process.env.PZ_TESTE_INIT) await page.addInitScript({ path: path.resolve(process.env.PZ_TESTE_INIT) });   // teste dos portões com um __tomada simulado
await page.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await page.waitForFunction(() => typeof window.__seek === 'function' && typeof window.__probe === 'function', null, { timeout: 60000 });
await page.evaluate(async () => { if (window.__ready) await window.__ready; await document.fonts.ready; });
// fidelidade ao jogo (Bruno 21/12; kit tomada.js, window.__JOGO): grama de reserva do motor no quadro (raios da grade 9 × 14 na faixa do 3D),
// escala e luz do quadro publicadas pelo kit (__tomada.escala, __tomada.luz)
await page.evaluate(async () => { const E = await import('./engine.js'), T3 = E.THREE, ray = new T3.Raycaster();
  const seen = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  window.__jogo = () => { if (!window.__JOGO) return null; E.scene.updateMatrixWorld(true); E.cam.updateMatrixWorld(); let n = 0, g = 0;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 14; j++) { ray.setFromCamera(new T3.Vector2((i + .5) / 9 * 2 - 1, 1 - (.22 + (j + .5) / 14 * .62) * 2), E.cam); n++;
      const h = ray.intersectObjects(E.scene.children, true).find(x => seen(x.object) && (x.object.isMesh || x.object.isSprite) && !(x.object.material && x.object.material.visible === false));
      if (h && h.object.userData.gramaMotor) g++; }
    const t = window.__tomada || {}; return { grama: g / n, escala: t.escala || null, luz: t.luz || null }; }; });
let TOM = null; try { TOM = JSON.parse(fs.readFileSync(`ep${ep}.tomadas.json`, 'utf8')); if (!Array.isArray(TOM)) TOM = TOM.tomadas || null; } catch { }
// portões (20/12): sonda dos portões na página (cena 3D + caixas da tela) — uma passada pela cena por amostra
await page.evaluate(async () => { const E = await import('./engine.js'), T3 = E.THREE, scene = E.scene, cam = E.cam, S = E.S, cv = document.querySelector('canvas');
  const seen = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const visD = el => { let e = el; while (e && e !== document.body) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .08) return false; e = e.parentElement; } return true; };
  const parado = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (+cs.opacity < .98) return false;
    if (cs.transform && cs.transform !== 'none') { const m = cs.transform.match(/matrix\(([^)]+)\)/); if (m) { const v = m[1].split(',').map(Number); if (Math.abs(Math.hypot(v[0], v[1]) - 1) > .01 || Math.abs(Math.hypot(v[2], v[3]) - 1) > .01) return false; } } } return true; };
  const v = new T3.Vector3(), w = new T3.Vector3(), bb = new T3.Box3();
  const tela = p => { v.copy(p).project(cam); return v.z > 1 ? null : [(v.x + 1) / 2, (1 - v.y) / 2]; };
  const caixa = q => { let x0 = 9, y0 = 9, x1 = -9, y1 = -9; for (const p of q) { const s = tela(p); if (!s) continue; x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); } return x1 < x0 ? null : [x0, y0, x1, y1]; };
  const cantos = b => { const q = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) q.push(new T3.Vector3(x, y, z)); return q; };
  const dom = sel => [...document.querySelectorAll(sel)].filter(e => visD(e) && parado(e)).map(e => { const b = e.getBoundingClientRect(); return { n: (e.innerText || e.className).trim().replace(/\s+/g, ' ').slice(0, 24), b: [b.left / 1080, b.top / 1920, b.right / 1080, b.bottom / 1920], g: b.width > 1000 && b.height > 1500 }; }).filter(x => !x.g && x.b[2] - x.b[0] > .005 && x.b[3] - x.b[1] > .003);
  const MODSEL = '.ui,.aw,.tw,.chip,.pzitem,.mb,.moodle,.stamp,.big,.ins,.panel,[id^="mk"]';
  // título: a caixa do .t1/.t2 ocupa a largura toda; vale a LINHA DE TEXTO (+10 px), não o bloco
  const titulos = () => { const L = []; [...document.querySelectorAll('.t1,.t2')].filter(e => visD(e) && parado(e)).forEach(e => { const n = (e.innerText || '').trim().slice(0, 24); if (!n) return;
    const rg = document.createRange(); rg.selectNodeContents(e); [...rg.getClientRects()].filter(r => r.width > 4 && r.height > 4).forEach(r => L.push({ n, b: [(r.left - 10) / 1080, (r.top - 6) / 1920, (r.right + 10) / 1080, (r.bottom + 6) / 1920] })); }); return L; };
  // miudeza do chão (mato, flor, pedrinha, graveto): fica fora de SPRITE REPETIDO e de OBJETO NO CAMINHO (pisa-se nela no jogo)
  const MIUDO = /tuft|grass|dandelion|nettle|clover|flower|weed|twig|leaves|leaf|stone|rock|pebble|branch|stick|pinecone|mushroom|dung|feather/i;
  const dentro = b => { const a = (b[2] - b[0]) * (b[3] - b[1]); if (a <= 0) return 0; return Math.max(0, Math.min(b[2], 1) - Math.max(b[0], 0)) * Math.max(0, Math.min(b[3], 1) - Math.max(b[1], 0)) / a; };
  const cobre = (b, L) => { const a = (b[2] - b[0]) * (b[3] - b[1]); let m = 0, n = ''; L.forEach(x => { const c = Math.max(0, Math.min(b[2], x.b[2]) - Math.max(b[0], x.b[0])) * Math.max(0, Math.min(b[3], x.b[3]) - Math.max(b[1], x.b[1])) / (a || 1); if (c > m) { m = c; n = x.n; } }); return [m, n]; };
  // caixa 3D de um objeto: bicho e esqueleto pelos ossos (+8% de carne), o resto pela malha
  const caixa3 = o => { const an = o.userData.anim; let sk = null; if (!an) o.traverse(x => { if (!sk && x.isSkinnedMesh && x.skeleton) sk = x.skeleton; });
    const ossos = an && an.order && an.order.length ? an.order : sk ? sk.bones : null; o.updateMatrixWorld(true);
    if (ossos) { bb.makeEmpty(); ossos.forEach(b => bb.expandByPoint(b.getWorldPosition(w))); const s = bb.getSize(new T3.Vector3()); bb.expandByScalar(Math.max(s.x, s.y, s.z) * .08); } else bb.setFromObject(o);
    return bb.isEmpty() ? null : bb.clone(); };
  const acha = c => { if (c == null) return null; if (c === 'S' || (S && S.g && c === S.g.uuid)) return S.g; let o = scene.getObjectByProperty('uuid', c) || scene.getObjectByName(c);
    if (!o) scene.traverse(x => { const u = x.userData || {}; if (!o && ((u.anim && u.anim.key === c) || u.item === c || u.nome === c || u.id === c)) o = x; }); return o; };
  const sobe = o => { const a = []; for (let p = o; p; p = p.parent) a.push(p.uuid); return a; };
  const REP_FORA = /^(floors|blends|walls|fencing|roofs|walls_|location_|fixtures_doors|street_)/, MOV_FORA = /^(floors|blends|walls|fencing|fixtures_windows|f_bushes|e_|vegetation|lighting|carpentry_01_(8|9|1[0-5]))/;
  window.__portoes = () => { if (cv.style.visibility === 'hidden') return null; scene.updateMatrixWorld(true); cam.updateMatrixWorld();
    const tom = window.__tomada || null, TIT = titulos(), MOD = dom(MODSEL), out = { tom: !!tom, cercas: Array.isArray(window.__cercas), plantas: Array.isArray(window.__plantas), cerca: [], planta: [], cabTit: [], quem: [], sprite: [], caminho: [] }, vazadas = new Set();
    const fr = new T3.Frustum().setFromProjectionMatrix(new T3.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const preso = o => { for (let p = o.parent; p; p = p.parent) { if (p.isBone || p.userData.semApoio || p.userData.sobreSprite) return true; if ((S && p === S.g) || (E.Z || []).some(z => z.g === p)) return true; } return false; };
    const bichos = [], itens = [], movs = [], rep = new Map();
    scene.traverse(o => { const u = o.userData; if (!u || (!u.anim && !u.item && !u.tile) || !seen(o)) return;
      if (u.anim) { const b3 = caixa3(o); if (!b3) return; const an = u.anim, ossos = an.order || []; const cb = (an.bones && an.bones.Bip01_Head) || ossos.find(b => /head/i.test(b.name));
        const box = caixa(cantos(b3)); if (!box) return; const raw = new T3.Box3(); ossos.forEach(b => raw.expandByPoint(b.getWorldPosition(w))); if (raw.isEmpty()) raw.copy(b3);
        bichos.push({ n: an.key || 'bicho', ids: sobe(o), xz: [raw.min.x, raw.min.z, raw.max.x, raw.max.z], box, cab: cb ? tela(cb.getWorldPosition(new T3.Vector3())) : null }); return; }
      if (u.item && !preso(o)) { let sub = false; for (let p = o.parent; p; p = p.parent) if (p.userData.item) sub = true; if (sub) return; bb.setFromObject(o); if (bb.isEmpty()) return;
        const sz = bb.getSize(w), miudo = MIUDO.test(u.item) || Math.max(sz.x, sz.y, sz.z) < .3; if (!MIUDO.test(u.item) && sz.y > .05) itens.push({ n: u.item, b: bb.clone() });
        if (!miudo && fr.intersectsBox(bb)) rep.set('item ' + u.item, (rep.get('item ' + u.item) || 0) + 1); return; }
      if (u.tile && !o.isInstancedMesh) { o.getWorldPosition(w);
        // prateleira com vãos (cenarios.js prateleiraVazada, EP63): tábuas e colunas são UM móvel na conta de repetido
        let vz = null; for (let p = o.parent; p; p = p.parent) if (p.userData.vazada) vz = p; if (vz) { if (vazadas.has(vz)) return; vazadas.add(vz); }
        if (!REP_FORA.test(u.tile) && fr.containsPoint(w)) rep.set(u.tile, (rep.get(u.tile) || 0) + 1);
        if (o.isMesh && o.geometry && o.geometry.type === 'BoxGeometry' && !MOV_FORA.test(u.tile)) { bb.setFromObject(o); movs.push({ n: u.tile, b: bb.clone() }); } } });
    rep.forEach((n, k) => { if (n > 5) out.sprite.push({ k, n }); });
    const acao = b => tom && tom.bicho_acao && b.ids.includes(tom.bicho_acao), grande = b => b.box[3] - b.box[1] >= .07;
    // A6: bicho na cerca (caixa xz dos ossos × caixas das cercas)
    if (out.cercas) bichos.forEach(b => window.__cercas.forEach(c => { const x0 = Math.min(c.x0, c.x1), x1 = Math.max(c.x0, c.x1), z0 = Math.min(c.z0, c.z1), z1 = Math.max(c.z0, c.z1);
      const pen = Math.min(Math.min(b.xz[2], x1) - Math.max(b.xz[0], x0), Math.min(b.xz[3], z1) - Math.max(b.xz[1], z0)); if (pen > .05) out.cerca.push({ n: b.n, cm: Math.round(pen * 100), uid: c.uid || '?' }); }));
    // A7: base de planta dentro da caixa do bicho (−10%)
    if (out.plantas) bichos.forEach(b => { const mx = (b.xz[2] - b.xz[0]) * .05, mz = (b.xz[3] - b.xz[1]) * .05;
      window.__plantas.forEach(p => { if (p.x > b.xz[0] + mx && p.x < b.xz[2] - mx && p.z > b.xz[1] + mz && p.z < b.xz[3] - mz) out.planta.push({ n: b.n, p: p.uuid || (p.x.toFixed(1) + ',' + p.z.toFixed(1)), erro: acao(b) || grande(b), acao: acao(b) }); }); });
    // C2: cabeça do bicho da ação (ou em destaque) dentro da caixa do título
    bichos.forEach(b => { if (!b.cab || !(acao(b) || grande(b))) return; const t = TIT.find(x => b.cab[0] > x.b[0] && b.cab[0] < x.b[2] && b.cab[1] > x.b[1] && b.cab[1] < x.b[3]); if (t) out.cabTit.push(b.n + ' × ' + t.n); });
    // C2: quem tem de aparecer inteiro (personagem já tem portão próprio)
    if (tom && Array.isArray(tom.quem)) tom.quem.forEach(u => { if (u === 'S' || (S && S.g && u === S.g.uuid)) return; const o = acha(u);
      if (!o || !seen(o)) { out.quem.push({ t: 'FORA DO QUADRO', n: String(u).slice(0, 24), d: o ? 'invisível' : 'não achado na cena' }); return; }
      const nm = (o.userData.anim && o.userData.anim.key) || o.userData.item || o.name || String(u).slice(0, 8), b3 = caixa3(o), box = b3 && caixa(cantos(b3));
      if (!box) { out.quem.push({ t: 'FORA DO QUADRO', n: nm, d: 'atrás da câmera' }); return; } const di = dentro(box);
      if (di < .95) out.quem.push({ t: di < .05 ? 'FORA DO QUADRO' : 'CORTADO NA BORDA', n: nm, d: Math.round(di * 100) + '% dentro, mín 95%' });
      const [c, n] = cobre(box, [...TIT, ...MOD]); if (c > .1) out.quem.push({ t: 'SOB MODAL/TÍTULO', n: nm, d: Math.round(c * 100) + '% sob "' + n + '", máx 10%' }); });
    // A14: pé do personagem dentro de item ou móvel solto
    if (S && S.g && S.g.visible && S.pz && S.pz.bones) { const B = S.pz.bones, pes = ['Bip01_L_Toe0', 'Bip01_R_Toe0', 'Bip01_L_Foot', 'Bip01_R_Foot'].filter(n => B[n]).map(n => B[n].getWorldPosition(new T3.Vector3()));
      const sent = typeof (S.userData || {}).assento === 'number';
      [...itens, ...(sent ? [] : movs)].forEach(x => { let m = 0; pes.forEach(p => { if (!x.b.containsPoint(p)) return; m = Math.max(m, Math.min(p.x - x.b.min.x, x.b.max.x - p.x, p.z - x.b.min.z, x.b.max.z - p.z, x.b.max.y - p.y)); });
        if (m > .03) out.caminho.push({ n: x.n, cm: Math.round(m * 100) }); }); }
    return out; };
  // som com causa: a causa (uuid ou nome) visível no quadro e fora das modais/títulos
  window.__causaSom = c => { if (cv.style.visibility === 'hidden') return 'cena escondida no quadro do som'; scene.updateMatrixWorld(true); cam.updateMatrixWorld(); const o = acha(c);
    if (!o) return 'não achada na cena'; if (!seen(o)) return 'invisível'; const b3 = caixa3(o), box = b3 && caixa(cantos(b3)); if (!box || dentro(box) < .3) return 'fora do quadro';
    const cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2, L = [...titulos(), ...dom(MODSEL)], sob = L.find(x => cx > x.b[0] && cx < x.b[2] && cy > x.b[1] && cy < x.b[3]); const [cb, n] = cobre(box, L);
    if (sob || cb > .5) return 'sob "' + (sob ? sob.n : n) + '"'; return null; }; });
const dur = LIMIT || await page.evaluate(() => window.__DUR || 40);
// abertura fixa (EP.OFF s, "Noite na mata", aprovada em 14/12): igual em todo vídeo, conferida na aprovação dela; personagem e objetos dela não entram aqui
const ABRE = await page.evaluate(() => (window.EP && +window.EP.OFF) || 0);
const INICIO = await page.evaluate(() => !!(window.EP && window.EP.semAbertura)) ? 0 : 1.35;   // sem abertura (EP ≥ 67): o gancho é conferido desde o 1º quadro

const warn = []; const add = (t, msg) => warn.push([t, msg]);
// portões (20/12): mensagem sem número (para juntar as sondagens seguidas) + maior valor medido, anexado no fim
const MAXV = new Map(), addV = (t, msg, val, un) => { add(t, msg); const o = MAXV.get(msg); if (!o || val > o.v) MAXV.set(msg, { v: val, un }); };
const INFO = [], VISTO = { tom: 0, cercas: 0, plantas: 0, amostras: 0 };
function portoesQuadro(t, g) { if (!g || t <= ABRE) return; VISTO.amostras++; if (g.tom) VISTO.tom++; if (g.cercas) VISTO.cercas++; if (g.plantas) VISTO.plantas++;
  g.cerca.forEach(x => addV(t, `BICHO NA CERCA: ${x.n} dentro da cerca ${x.uid} (máx 5 cm)`, x.cm, 'cm dentro'));
  g.planta.forEach(x => add(t, x.erro ? `PLANTA NO BICHO: planta ${x.p} dentro do ${x.n} (${x.acao ? 'bicho da ação' : 'bicho em destaque, ≥ 7% da altura'})` : `PLANTA NO BICHO DE FUNDO: planta ${x.p} dentro do ${x.n}`));
  g.cabTit.forEach(x => add(t, `CABEÇA DO BICHO NO TÍTULO: ${x}`));
  g.quem.forEach(x => add(t, `QUEM ${x.t}: ${x.n} (${x.d.replace(/^\d+% /, '')})`));
  g.sprite.forEach(x => addV(t, x.n > 8 ? `SPRITE REPETIDO: ${x.k} (mais de 8 iguais no quadro)` : `SPRITE REPETIDO (aviso): ${x.k} (6 a 8 iguais no quadro)`, x.n, 'iguais'));
  g.caminho.forEach(x => addV(t, `OBJETO NO CAMINHO: pé do personagem dentro de ${x.n} (máx 3 cm)`, x.cm, 'cm dentro')); }
// cabeça × título, corpo cortado na borda, tamanho: no laço e nas amostras do começo/meio/fim de cada tomada
function caixaCorpo(t, p, tit) { if (!p || !p.box) return; const [x0, y0, x1, y1] = p.box, cx = (x0 + x1) / 2;
  if (cx > 0 && cx < 1 && (x0 < -.005 || x1 > 1.005 || y0 < -.005 || y1 > 1.005)) add(t, 'PERSONAGEM CORTADO NA BORDA (' + [x0 < -.005 && 'esquerda', x1 > 1.005 && 'direita', y0 < -.005 && 'topo', y1 > 1.005 && 'base'].filter(Boolean).join(', ') + ')');
  const hx = p.scr[3][0] * 1080, hy = Math.max(0, y0) * 1920;
  if ((tit || []).some(b => hx > b[0] - 10 && hx < b[2] + 10 && hy < b[3] + 6 && p.scr[3][1] * 1920 > b[1] - 6)) add(t, 'CABEÇA ATRÁS DO TÍTULO (R19)');
  if (y1 - y0 < .06) add(t, 'PERSONAGEM PEQUENO DEMAIS (' + Math.round((y1 - y0) * 100) + '% da altura do quadro)'); }
// regra 4.4: direção dos sprites (móvel virado/solto, cortina ou tábua no lado errado da janela) — conferido na montagem das cenas
for (const m of await page.evaluate(() => window.__ORIENT ? window.__ORIENT() : [])) add(0, 'DIREÇÃO DO SPRITE: ' + m);
const PROBE = [];
let camRef = null, lastNew = 0, prevIds = new Set(), prevCut = -1, prevH = new Set();
let prevO = new Set(); const vistoO = new Set(), OBJ = [];   // objetos: só o parado (mesma posição em 2 sondagens), um aviso por objeto e lugar
for (let t = 0; t < dur; t += STEP) { if (fora(t)) continue;
  tCur = t; await page.evaluate(t => window.__seek(t), t);
  const r = await page.evaluate(({ TEXT, IMPORTANT, SAFE, MARGEM, BOXES }) => {
    const vis = el => { let e = el; while (e && e !== document.body) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .08) return false; e = e.parentElement; } return true; };
    const parado = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (+cs.opacity < .98) return false;
      if (cs.transform && cs.transform !== 'none') { const m = cs.transform.match(/matrix\(([^)]+)\)/); if (m) { const v = m[1].split(',').map(Number); if (Math.abs(Math.hypot(v[0], v[1]) - 1) > .01 || Math.abs(Math.hypot(v[2], v[3]) - 1) > .01) return false; } } } return true; };
    const items = [...document.querySelectorAll(TEXT)].filter(vis).map(e => { const b = e.getBoundingClientRect(); return { id: e.id || e.className, txt: (e.innerText || '').trim().slice(0, 28), b: [b.left, b.top, b.right, b.bottom], imp: e.matches(IMPORTANT), el: e }; }).filter(i => i.b[2] - i.b[0] > 4 && i.b[3] - i.b[1] > 4);
    const res = { over: [], wide: [], safe: [], ids: items.map(i => i.id + ':' + i.txt) };
    // ritmo (EP58, 18/12): o bloco de modal padrão (Q.bloco, ids mk*: quadro, célula, barra, frase, sinal) também é coisa nova na tela
    // (EP57, 18/12) ficha e receita laterais (Q.ficha, Q.receita: ids mq*) também
    document.querySelectorAll('[id^="mk"],[id^="mq"]').forEach(e => { if (vis(e)) res.ids.push(e.id); });
    for (let a = 0; a < items.length; a++) {
      const A = items[a];
      if (A.b[0] < -2 || A.b[2] > 1082) res.wide.push(A.txt);
      if (A.imp) SAFE.forEach(z => { const ix = Math.min(A.b[2], z.x1) - Math.max(A.b[0], z.x0), iy = Math.min(A.b[3], z.y1) - Math.max(A.b[1], z.y0); if (ix > 20 && iy > 20) res.safe.push(A.txt + ' → ' + z.n); });
      for (let b = a + 1; b < items.length; b++) { const B = items[b]; if (A.el.contains(B.el) || B.el.contains(A.el)) continue;
        if (!parado(A.el) || !parado(B.el)) continue;   // entrada animada (pop/escala) não conta; o estado parado é conferido na sondagem seguinte
        const ix = Math.min(A.b[2], B.b[2]) - Math.max(A.b[0], B.b[0]), iy = Math.min(A.b[3], B.b[3]) - Math.max(A.b[1], B.b[1]);
        const small = Math.min((A.b[2] - A.b[0]) * (A.b[3] - A.b[1]), (B.b[2] - B.b[0]) * (B.b[3] - B.b[1]));
        if (ix > 0 && iy > 0 && ix * iy > small * .12) res.over.push(A.txt + ' × ' + B.txt); } }
    res.p = window.__probe();
    // portões (20/12, R19 voltou 9 vezes): caixas dos títulos, para a cabeça do personagem nunca ficar atrás deles
    res.tit = [...document.querySelectorAll('.t1,.t2')].filter(vis).map(e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }).filter(b => b[2] - b[0] > 20);
    // regra da revisão 2026-11-20: modal nunca cobre o personagem (2 dos 3 pontos do corpo dentro de uma caixa de texto/tela simulada)
    res.cover = []; const S = res.p && res.p.S;
    if (S) { const pts = S.scr.map(([x, y]) => [x * 1080, y * 1920]);
      // Q.bloco (ids mk*, kit H.modal) também conta (Bruno, 18/12)
      [...document.querySelectorAll('.ui,.aw,.tw,.chip,.pzitem,.mb,.moodle,.stamp,.big,.ins,.panel,[id^="mk"]')].filter(vis).forEach(e => { const b = e.getBoundingClientRect(); if (b.width > 1000 && b.height > 1500) return;
        if (!parado(e)) return; const den = ([x, y]) => x > b.left && x < b.right && y > b.top && y < b.bottom;
        const n = pts.slice(0, 3).filter(den).length; if (n >= 2 || (pts[3] && den(pts[3]))) res.cover.push((e.innerText || e.className).trim().slice(0, 28)); }); }   // 2 pontos do corpo OU o topo da cabeça
    // portões (20/12): bicho em destaque (≥ 7% da altura do quadro) coberto pela modal ou cortado na borda — o erro que mais voltou (≥ 12 vezes, EP56–59)
    res.bcover = []; res.bcorte = [];
    ((res.p && res.p.B) || []).filter(b => b.dentro > .3 && b.box[3] - b.box[1] >= .07).forEach(bi => { const [x0, y0, x1, y1] = [bi.box[0] * 1080, bi.box[1] * 1920, bi.box[2] * 1080, bi.box[3] * 1920], A = (x1 - x0) * (y1 - y0);
      const alvo = bi.d <= 3;   // assunto = bicho a até 3 m do personagem (alvo da ação); rebanho de fundo só reprova se a modal o tapar mais da metade
      if (bi.dentro < .85 && alvo) res.bcorte.push(bi.n + ' (' + Math.round(bi.dentro * 100) + '% dentro, a ' + bi.d + ' m dele)');
      [...document.querySelectorAll('.ui,.aw,.tw,.chip,.pzitem,.mb,.moodle,.stamp,.big,.ins,.panel,[id^="mk"],.t1,.t2')].filter(vis).forEach(e => { const b = e.getBoundingClientRect(); if (b.width > 1000 && b.height > 1500 || !parado(e)) return;
        const ix = Math.max(0, Math.min(x1, b.right) - Math.max(x0, b.left)), iy = Math.max(0, Math.min(y1, b.bottom) - Math.max(y0, b.top));
        if (ix * iy > A * (alvo ? .35 : .6)) res.bcover.push(bi.n + ' × ' + (e.innerText || e.className).trim().slice(0, 24)); }); });
    try { res.g = window.__portoes ? window.__portoes() : null; } catch (e) { res.g = { falha: String(e).slice(0, 120) }; }   // portões (20/12)
    // regra da revisão 2026-11-20 (EP14/15): texto NUNCA vaza da caixa; rótulo de item/cartão/chip sem quebra de linha (padroniza o tamanho)
    res.leak = []; res.wrap = []; const BOX = '.pzitem,.chip,.card,.ui,.aw,.tw,.hp,.pt,.stamp,.bm,.ex,.bt,.slot,.mtag';
    const tw = document.createTreeWalker(document.getElementById('main') || document.body, NodeFilter.SHOW_TEXT);
    for (let nd = tw.nextNode(); nd; nd = tw.nextNode()) { if (!nd.textContent.trim()) continue; const pe = nd.parentElement; if (!pe || !vis(pe)) continue;
      const box = pe.closest(BOX); if (!box) continue; const rg = document.createRange(); rg.selectNodeContents(nd); const rs = [...rg.getClientRects()].filter(r => r.width > 1); if (!rs.length) continue;
      const B = box.getBoundingClientRect(); const out = rs.some(r => r.left < B.left - 2 || r.right > B.right + 2 || r.top < B.top - 2 || r.bottom > B.bottom + 2);
      if (out) res.leak.push(nd.textContent.trim().slice(0, 28));
      if (pe.matches('.pzitem b,.card div,.chip,.gt,.mtag') && !pe.innerHTML.includes('<br') && new Set(rs.map(r => Math.round(r.top))).size > 1) res.wrap.push(nd.textContent.trim().slice(0, 28)); }
    // REGRA 4.3 — harmonia: margem da tela, centralização, mesma linha = mesmo tamanho e mesmo espaçamento, respiro entre blocos
    res.edge = []; res.cen = []; res.row = []; res.gap = []; res.tight = [];
    // só confere elemento PARADO (fora da animação de entrada/pulso): escala 1 e opacidade cheia nele e nos pais (parado(), lá em cima)
    const bx = [...document.querySelectorAll(BOXES)].filter(vis).map(e => { const b = e.getBoundingClientRect(); return { e, b, txt: (e.innerText || e.className).trim().replace(/\s+/g, ' ').slice(0, 26) }; })
      .filter(o => o.b.width > 8 && o.b.height > 8 && o.b.width < 1060 && o.b.bottom > 0 && o.b.top < 1920 && parado(o.e));
    bx.forEach(o => { const { b } = o, top = !o.e.parentElement.closest(BOXES); if (top && (b.left < MARGEM - 1 || b.right > 1080 - MARGEM + 1)) res.edge.push(o.txt);
      if (top && !o.e.matches(IMPORTANT)) SAFE.forEach(z => { const ix = Math.min(b.right, z.x1) - Math.max(b.left, z.x0), iy = Math.min(b.bottom, z.y1) - Math.max(b.top, z.y0); if (ix > 20 && iy > 20) res.safe.push(o.txt + ' → ' + z.n); });
      const dx = Math.abs((b.left + b.right) / 2 - 540); if (b.width > 300 && dx > 14 && dx < 110 && !o.e.parentElement.closest(BOXES)) res.cen.push(o.txt); });
    const pid = new Map(); const rowsOf = sel => { const g = new Map(); bx.filter(o => o.e.matches(sel)).forEach(o => { const p = o.e.parentElement; if (!pid.has(p)) pid.set(p, pid.size); const k = pid.get(p) + ':' + Math.round(o.b.top / 8); g.set(k, [...(g.get(k) || []), o]); }); return [...g.values()].filter(a => a.length > 1); };
    rowsOf('.pzitem,.card').forEach(a => { a.sort((p, q) => p.b.left - q.b.left);
      if (Math.max(...a.map(o => o.b.width)) - Math.min(...a.map(o => o.b.width)) > 6 || Math.max(...a.map(o => o.b.height)) - Math.min(...a.map(o => o.b.height)) > 6) res.row.push(a.map(o => o.txt).join(' | '));
      const gs = a.slice(1).map((o, i) => o.b.left - a[i].b.right); if (gs.length > 1 && Math.max(...gs) - Math.min(...gs) > 8) res.gap.push(a.map(o => o.txt).join(' | ')); });
    for (let i = 0; i < bx.length; i++) for (let j = i + 1; j < bx.length; j++) { const A = bx[i], B = bx[j]; if (A.e.contains(B.e) || B.e.contains(A.e)) continue;
      const ox = Math.min(A.b.right, B.b.right) - Math.max(A.b.left, B.b.left); if (ox < Math.min(A.b.width, B.b.width) * .3) continue;
      const g = Math.max(A.b.top, B.b.top) - Math.min(A.b.bottom, B.b.bottom); if (g >= 0 && g < 12) res.tight.push(A.txt + ' / ' + B.txt); }
    return res;
  }, { TEXT, IMPORTANT, SAFE, MARGEM, BOXES });
  r.over.forEach(m => add(t, 'TEXTO SOBREPOSTO: ' + m));
  if (t > ABRE) { [...new Set(r.bcover)].forEach(m => add(t, 'MODAL/TÍTULO COBRINDO BICHO: ' + m)); [...new Set(r.bcorte)].forEach(m => add(t, 'BICHO DA AÇÃO CORTADO NA BORDA: ' + m)); }
  r.wide.forEach(m => add(t, 'TEXTO ESTOURA A TELA: ' + m));
  r.safe.forEach(m => add(t, 'ÁREA DOS BOTÕES DO APP: ' + m));
  [...new Set(r.leak)].forEach(m => add(t, 'TEXTO VAZANDO DA CAIXA: ' + m));
  [...new Set(r.wrap)].forEach(m => add(t, 'QUEBRA DE LINHA NO RÓTULO (padronizar): ' + m));
  // harmonia: só vale o que fica parado na tela (aparece em 2 sondagens seguidas = não é animação de entrada)
  const H2 = [['edge', 'ENCOSTADO NA BORDA DA TELA (< ' + MARGEM + 'px): '], ['cen', 'QUASE CENTRALIZADO (alinhar no centro): '], ['row', 'TAMANHOS DIFERENTES NA MESMA LINHA: '],
    ['gap', 'ESPAÇAMENTO DESIGUAL NA LINHA: '], ['tight', 'BLOCOS COLADOS (respiro < 12px): ']];
  const nowH = new Set(); H2.forEach(([k, lab]) => new Set(r[k]).forEach(m => { const key = lab + m; nowH.add(key); if (prevH.has(key)) add(t, key); })); prevH = nowH;
  const p = r.p && r.p.S;
  if (p) PROBE.push({ t: +t.toFixed(2), scr: p.scr.map(q => [Math.round(q[0] * 1080), Math.round(q[1] * 1920)]), piso: p.piso, assento: p.assento });   // depuração: posição do personagem na tela
  if (p && t > Math.max(INICIO, ABRE)) { const c = p.scr[1]; if (c[0] < .04 || c[0] > .96 || c[1] < .2 || c[1] > .98) add(t, 'PERSONAGEM FORA DO QUADRO');
    if (p.hid >= 2) add(t, 'PERSONAGEM ESCONDIDO atrás de algo (' + p.hid + '/3 pontos)');
    (p.atravessa || []).forEach(n => add(t, 'PERSONAGEM ATRAVESSANDO MÓVEL: ' + n + ' (regra 4.6)'));
    // regra 4.3: o corpo inteiro fica ACIMA da descrição/@canal do app (pés estimados pelo tamanho do tronco na tela)
    { const ny = p.scr[0][1] * 1920, hy = p.scr[2][1] * 1920, fy = hy + (hy - ny) * 1.25; if (fy > SAFE[1].y0 + 20) add(t, 'PERSONAGEM NA ÁREA DA DESCRIÇÃO DO APP (pés em ' + Math.round(fy / 40) * 40 + 'px; máx ' + (SAFE[1].y0 + 20) + ')');
      if (p.scr[1][0] * 1080 > SAFE[0].x0 && p.scr[1][1] * 1920 > SAFE[0].y0 && p.scr[1][1] * 1920 < SAFE[0].y1) add(t, 'PERSONAGEM EMBAIXO DOS BOTÕES DO APP (direita)'); }
    // regra 4.7: contato com a superfície (quando a cena declara o apoio com PZ.apoiar): nem afunda nem flutua; sentado, a nádega no assento
    if (p.piso != null) { if (p.piso < -.02) add(t, 'PERSONAGEM ATRAVESSANDO A SUPERFÍCIE (' + Math.round(-p.piso * 100) + ' cm abaixo — regra 4.7)');
      else if (p.piso > .03) add(t, 'PERSONAGEM FLUTUANDO (' + Math.round(p.piso * 100) + ' cm acima da superfície — regra 4.7)');
      if (p.assento != null && Math.abs(p.assento) > .04) add(t, 'NÁDEGA FORA DO ASSENTO (' + (p.assento > 0 ? Math.round(p.assento * 100) + ' cm acima' : Math.round(-p.assento * 100) + ' cm dentro') + ' — regra 4.7)'); }
    else if (p.feet != null && p.feet + p.y < -.05) add(t, 'PERSONAGEM AFUNDANDO NO CHÃO (pés ' + (p.feet + p.y).toFixed(2) + ' abaixo do piso)');   // medida absoluta: o que o espectador vê
    [...new Set(r.cover)].forEach(m => add(t, 'MODAL COBRINDO O PERSONAGEM: ' + m));
    // portões (20/12): corpo inteiro (topo da cabeça, mãos, pés) dentro do quadro; cabeça fora da caixa do título; tamanho mínimo legível
    caixaCorpo(t, p, r.tit); }
  if (r.g && r.g.falha) add(t, 'PORTÃO NÃO RODOU (sonda dos portões): ' + r.g.falha); else portoesQuadro(t, r.g);
  // qualidade-de-take 2: objeto apoiado na superfície (nem dentro do piso/móvel, nem no ar). Tolerância: 2 cm para dentro, 3 cm para cima.
  if (t >= ABRE) { const nowO = new Set(); (r.p && r.p.O || []).forEach(o => { const key = o.n + '@' + o.pos.join(','); nowO.add(key); if (!prevO.has(key) || vistoO.has(key)) return;
      const cm = Math.round(Math.abs(o.d) * 100), onde = o.em === 'piso' ? 'no piso' : 'no móvel ' + o.em; let msg = null;
      if (o.d < -.02) msg = 'OBJETO AFUNDANDO: ' + o.n + ' (' + cm + ' cm dentro, ' + onde + ' — qualidade-de-take 2)';
      else if (o.d > .03 && !o.sobMovel) msg = 'OBJETO FLUTUANDO: ' + o.n + ' (' + cm + ' cm acima, ' + onde + ' — qualidade-de-take 2)';
      if (msg) { vistoO.add(key); add(t, msg); OBJ.push({ t: +t.toFixed(2), ...o }); } }); prevO = nowO; }
  const ids = new Set(r.ids); let fresh = false; ids.forEach(i => { if (!prevIds.has(i)) fresh = true; }); prevIds = ids;
  // ritmo (Bruno, 18/12): câmera andando também é novidade. Mede pelo personagem na tela (pescoço→quadril): centro deslocado > 8% ou tamanho mudando > 15% desde a última novidade
  { const sc = r.p && r.p.S && r.p.S.scr; if (sc && sc.length > 2) { const c = sc[1], alt = Math.hypot(sc[0][0] - sc[2][0], sc[0][1] - sc[2][1]);
      if (camRef && (Math.hypot(c[0] - camRef.c[0], c[1] - camRef.c[1]) > .08 || (camRef.alt > .01 && Math.abs(alt / camRef.alt - 1) > .15))) fresh = true;
      if (fresh || !camRef) camRef = { c: [c[0], c[1]], alt }; } }
  if (fresh) lastNew = t; else if (t - lastNew > 3.2 && t > 2) { add(t, 'NADA NOVO NA TELA há mais de 3 s (ritmo)'); lastNew = t; }
}
[...new Set(errs)].forEach(e => add(0, 'ERRO NA PÁGINA: ' + e.slice(0, 200)));   // 20/12: antes usava `lines` antes de existir e a inspeção caía
cons.forEach(m => add(0, 'CONSOLE: ' + m));
if (!VISTO.tom) INFO.push('INFO: sem window.__tomada (episódio sem o kit projeto/tomada.js): QUEM pulado; bicho da ação só pelo tamanho (≥ 7% da altura)');
if (!VISTO.cercas) INFO.push('INFO: sem window.__cercas: BICHO NA CERCA pulado');
if (!VISTO.plantas) INFO.push('INFO: sem window.__plantas: PLANTA NO BICHO pulado');

// folha de conferência: quadros seguidos (sem HUD) em volta de cada som do jogo (cada som = uma ação)
const OFF = await page.evaluate(() => window.EP.OFF ?? 0.3), cfg = fs.readFileSync(`ep${ep}.cfg.js`, 'utf8');   // OFF do episódio, como no ep-core (era 1,3 fixo: com a abertura de 2 s a medida de luz caía 0,7 s antes, às vezes na cena anterior)
const T = JSON.parse(cfg.match(/T: (\[[^\]]*\])/)[1]); const F = T.map(x => Math.round((x + OFF) * 30)); const C = i => F[i] - 3;
const when = w => typeof w === 'number' ? w : ((w.c != null ? C(w.c) : F[w.f]) / 30 + (w.dt || 0));
const acts = [...new Set((man.sfx || []).filter(e => !(e[3] && e[3].ate)).map(e => +when(e[1]).toFixed(2)))].sort((a, b) => a - b)
  .filter((t, i, a) => (i === 0 || t - a[i - 1] > .5) && t < dur).slice(0, 14);
fs.rmSync(out + '/q', { recursive: true, force: true }); fs.mkdirSync(out + '/q');
let n = 0; const rows = [];
for (const a of acts) { const row = []; for (const d of [-.3, -.13, 0, .1, .23, .4]) { const t = Math.max(0, a + d); tCur = t;
  const f = `${out}/q/${String(n++).padStart(3, '0')}.jpg`;
  const data = await page.evaluate(async t => { await window.__seek(t); const c = document.querySelector('canvas'); const k = document.createElement('canvas'); k.width = 450; k.height = 650;
    k.getContext('2d').drawImage(c, c.width * 90 / 1080, c.height * 330 / 1920, c.width * 900 / 1080, c.height * 1300 / 1920, 0, 0, 450, 650); return k.toDataURL('image/jpeg', .75); }, t);
  fs.writeFileSync(f, Buffer.from(data.split(',')[1], 'base64')); row.push(f); } rows.push([a, row]); }
// REGRA 4.3 — folha zonas.png: o vídeo COM textos no meio de cada cena, com as áreas da interface dos apps pintadas por cima (conferência no olho)
{ const Tz = JSON.parse(cfg.match(/T: (\[[^\]]*\])/)[1]), ENDz = +((cfg.match(/END: ([\d.]+)/) || [0, dur])[1]);
  const shots = []; fs.mkdirSync(out + '/z', { recursive: true });
  // REGRA 4.5 — luz de acordo com o ambiente (window.EP.luz = { padrao: 'interior-tarde', 7: 'exterior-noite' }): brilho médio, contraste
  // (a luz vem de algum lugar), personagem legível e nada estourado. Medido no quadro 3D (sem textos), em 2 pontos de cada cena.
  const LUZ = { 'exterior-dia': [95, 185, 55], 'interior-dia': [75, 170, 60], 'interior-tarde': [60, 150, 90], 'interior-noite': [25, 100, 90], 'exterior-noite': [20, 90, 70], 'chuva': [45, 130, 60] };
  const luzCfg = await page.evaluate(() => (window.EP && window.EP.luz) || {});
  // portões (20/12, L15): além de 35% e 75%, o 1º (+2), o meio e o último (−2) quadro de cada tomada (luz, vazio, chão liso, cabeça × título, borda, portões)
  const Ci = j => j < Tz.length ? Math.round((Tz[j] + OFF) * 30) - 3 : Math.round((ENDz + OFF) * 30);
  for (let i = 0; i < Tz.length; i++) { const amb = luzCfg[i] || luzCfg.padrao, end = (i + 1 < Tz.length ? Tz[i + 1] : ENDz), tA = (Ci(i) + 2) / 30, tZ = (Ci(i + 1) - 2) / 30;
    for (const [q0, extra] of [[Tz[i] + OFF + (end - Tz[i]) * .35, 0], [Tz[i] + OFF + (end - Tz[i]) * .75, 0], [tA, 1], [(tA + tZ) / 2, 1], [tZ, 1]]) { const tl = Math.min(dur - .05, q0); if ((LIMIT && tl > LIMIT) || fora(tl)) continue; tCur = tl;
      const m = await page.evaluate(async t => { await window.__seek(t); const c = document.querySelector('canvas'), k = document.createElement('canvas'); k.width = 270; k.height = 480; const x = k.getContext('2d');
        x.drawImage(c, 0, 0, 270, 480); const d = x.getImageData(0, 0, 270, 480).data, Y = []; for (let p = 0; p < d.length; p += 4) Y.push(.2126 * d[p] + .7152 * d[p + 1] + .0722 * d[p + 2]);
        const so = [...Y].sort((a, b) => a - b), pr = window.__probe && window.__probe().S; let cy = null;
        if (pr) { const xs = pr.scr.map(s => s[0] * 270), ys = pr.scr.map(s => s[1] * 480), x0 = Math.max(0, Math.min(...xs) - 10 | 0), x1 = Math.min(269, Math.max(...xs) + 10 | 0), y0 = Math.max(0, Math.min(...ys) - 8 | 0), y1 = Math.min(479, Math.max(...ys) + 30 | 0);
          let sm = 0, n = 0; for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) { sm += Y[yy * 270 + xx]; n++; } cy = n ? sm / n : null; }
        return { mean: Y.reduce((a, b) => a + b, 0) / Y.length, p5: so[so.length * .05 | 0], p95: so[so.length * .95 | 0], clip: Y.filter(v => v >= 250).length / Y.length, cy }; }, tl);
      const tag = `cena ${i}${amb ? ' (' + amb + ')' : ''}`;
      if (amb && LUZ[amb]) { const [lo, hi, ct] = LUZ[amb];
        if (m.mean < lo) add(tl, `LUZ ESCURA DEMAIS para ${amb}: brilho ${m.mean | 0} (mín ${lo}) — ${tag}`);
        if (m.mean > hi) add(tl, `LUZ CLARA DEMAIS para ${amb}: brilho ${m.mean | 0} (máx ${hi}) — ${tag}`);
        if (m.p95 - m.p5 < ct) add(tl, `LUZ CHAPADA (sem fonte de luz/contraste): ${(m.p95 - m.p5) | 0} (mín ${ct}) — ${tag}`); }
      if (m.clip > .03) add(tl, `LUZ ESTOURADA: ${(m.clip * 100).toFixed(1)}% branco puro — ${tag}`);
      if (m.cy != null && m.cy < 45) add(tl, `PERSONAGEM ESCURO DEMAIS (brilho ${m.cy | 0}, mín 45) — ${tag}`);
      if (m.cy != null && m.cy >= 45 && m.cy < m.mean * .8) add(tl, `PERSONAGEM MAIS ESCURO QUE O FUNDO (${m.cy | 0} × ${m.mean | 0}; mín 0,8 × o quadro) — ${tag}`);
      // fidelidade ao jogo (Bruno 21/12, só episódio do kit): noite do jogo sem fonte perto, escala fora da do jogo, grama do motor no quadro
      const jg = tl > ABRE ? await page.evaluate(() => window.__jogo ? window.__jogo() : null) : null;
      if (jg) { if (jg.grama > 0) add(tl, `GRAMA DO MOTOR NO QUADRO (${Math.round(jg.grama * 100)}% dos raios na grama de reserva; a borda é o mapa ou a neblina do jogo) — ${tag}`);
        const e = jg.escala; if (e && (e.razao < .58 || e.razao > .62)) add(tl, `ESCALA FORA DO JOGO: personagem ${e.altura} m ÷ andar ${e.andar} = ${e.razao} (jogo 0,60; faixa 0,58–0,62) — ${tag}`);
        const L = jg.luz; if (L && L.noite) { const d = L.fonte_d; if (d == null || d > 3) add(tl, `NOITE SEM FONTE: noite do jogo (pôr do sol ${L.por} h) e nenhuma fonte acesa a ≤ 3 m do personagem${d != null ? ' (mais perto ' + d + ' m)' : ''} — ${tag}`);
          else if (m.cy != null && m.cy < 45) add(tl, `NOITE SEM FONTE: fonte a ${d} m mas o personagem fica com brilho ${m.cy | 0} (mín 45) — ${tag}`); } }
      // portões (20/12): vazio preto além do mapa, chão liso (R11/R23: EP59 38 s tinha liso 0,20; depois do enfeite, 0) e bicho cortado na borda
      const qd = await page.evaluate(() => window.__quadro ? window.__quadro() : null);
      if (qd && tl > ABRE) { if (qd.vazio > .03) add(tl, `VAZIO PRETO NO QUADRO (${Math.round(qd.vazio * 100)}% dos raios não acertam nada) — ${tag}`);
        if (qd.liso >= .12) add(tl, `CHÃO LISO (${Math.round(qd.liso * 100)}% do quadro é chão sem nada a 1,2 m; R23) — ${tag}`);
      }
      if (extra && tl > Math.max(INICIO, ABRE)) { const x = await page.evaluate(() => { let g = null; try { g = window.__portoes ? window.__portoes() : null; } catch (e) { g = { falha: String(e).slice(0, 120) }; }
          const vis = el => { let e = el; while (e && e !== document.body) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .08) return false; e = e.parentElement; } return true; };
          const tit = [...document.querySelectorAll('.t1,.t2')].filter(vis).map(e => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }).filter(b => b[2] - b[0] > 20);
          const pr = window.__probe(); return { p: pr && pr.S, tit, g }; });
        caixaCorpo(tl, x.p, x.tit); if (x.g && x.g.falha) add(tl, 'PORTÃO NÃO RODOU (sonda dos portões): ' + x.g.falha); else portoesQuadro(tl, x.g); } } }
  for (let i = 0; i < (FX.length ? 0 : Tz.length); i++) { const tt = Math.min(dur - .05, Tz[i] + OFF + ((i + 1 < Tz.length ? Tz[i + 1] : ENDz) - Tz[i]) * .7); tCur = tt; await page.evaluate(t => window.__seek(t), tt);
    const f = `${out}/z/${String(i).padStart(2, '0')}.png`; await page.screenshot({ path: f }); shots.push([tt, f]); }
  if (shots.length) { const box = (z, c) => `drawbox=x=${z.x0}:y=${z.y0}:w=${z.x1 - z.x0}:h=${z.y1 - z.y0}:color=${c}@0.38:t=fill`;
  const ov = SAFE.map(z => box(z, 'red')).join(',') + `,drawbox=x=${MARGEM}:y=190:w=${1080 - 2 * MARGEM}:h=1370:color=lime@0.9:t=4`;
  const cols = Math.min(6, shots.length), list = shots.map(s => s[1]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...list.flatMap(f => ['-i', f]), '-filter_complex',
    list.map((_, i) => `[${i}]${ov},scale=270:480${TXT ? `,drawtext=text='${shots[i][0].toFixed(1)}s':x=6:y=6:fontsize=22:fontcolor=yellow:box=1:boxcolor=black@0.6` : ''}[v${i}]`).join(';') + ';' +
    list.map((_, i) => `[v${i}]`).join('') + (list.length > 1 ? `xstack=inputs=${list.length}:layout=` + list.map((_, i) => `${(i % cols) * 270}_${Math.floor(i / cols) * 480}`).join('|') + ':fill=black' : 'null'), `${out}/zonas.png`]); }
  fs.rmSync(out + '/z', { recursive: true, force: true }); }
// portões (20/12): SOM SEM CAUSA NO QUADRO — cada som do kit (window.__SONS, preenchido no quadro do evento) com a causa visível e fora das modais
{ const temSons = await page.evaluate(() => !!window.__SONS && typeof window.__SONS === 'object');
  if (!temSons) INFO.push('INFO: sem window.__SONS (episódio sem o kit): SOM SEM CAUSA NO QUADRO pulado');
  else { const SEMDES_OK = ['engine.js', 'ep3d.js', 'ep-core.js', 'tomada.js'].some(f => { try { return fs.readFileSync(f, 'utf8').includes('__SEMDESENHO'); } catch { return false; } });
    // o som só é registrado no quadro do evento: passa por todos os quadros (sem desenho) ou, sem a flag, ±10 quadros de cada sfx do ep.json
    const whenK = w => { if (typeof w === 'number') return w; const i = w.c != null ? w.c : w.f, L = w.k != null ? (i + 1 < T.length ? C(i + 1) : Math.round(dur * 30)) - C(i) : 0;
      return ((w.c != null ? C(i) : F[i]) + (w.k || 0) * L) / 30 + (w.dt || 0); };
    const ks = new Set(); let SJ = null; try { SJ = JSON.parse(fs.readFileSync(`out/Video ${ep} - ${man.nome}/sons.json`, 'utf8')); } catch { }   // 22/12: os quadros de som já estão no sons.json (sons_cena.mjs roda antes): não percorre o vídeo de novo
    if (SJ && SJ.length) SJ.forEach(x => { const k0 = Math.round(x.t * 30); for (let k = k0 - 2; k <= k0 + 2; k++) if (k >= 0 && k < dur * 30 && !fora(k / 30)) ks.add(k); });
    else if (SEMDES_OK) for (let k = Math.round(ABRE * 30); k < dur * 30; k++) ks.add(k);
    else (man.sfx || []).forEach(e => { try { const k0 = Math.round(whenK(e[1]) * 30); for (let k = k0 - 10; k <= k0 + 10; k++) if (k >= 0 && k < dur * 30) ks.add(k); } catch { } });
    await page.evaluate(() => { window.__SEMDESENHO_ANT = window.__SEMDESENHO; window.__SEMDESENHO = true; });
    for (const k of [...ks].sort((a, b) => a - b)) { tCur = k / 30; await page.evaluate(t => window.__seek(t), k / 30); }
    await page.evaluate(() => { window.__SEMDESENHO = window.__SEMDESENHO_ANT; });
    const SONS = await page.evaluate(() => Object.values(window.__SONS));
    for (const so of SONS) { if (!(so.t >= 0 && so.t < dur) || fora(so.t)) continue; tCur = so.t;
      const why = await page.evaluate(async ([t, c]) => { await window.__seek(t); return window.__causaSom(c); }, [so.t, so.causa]);
      if (why) add(so.t, `SOM SEM CAUSA NO QUADRO: ${so.id} (causa ${so.causa}: ${why})`); }
    INFO.push(`INFO: ${SONS.length} som(ns) do kit conferido(s): causa no quadro e fora das modais` + (SEMDES_OK ? '' : ' (sem __SEMDESENHO: só os quadros perto dos sfx do ep.json)')); } }
KITM.forEach(([t, m]) => add(t, m));   // recusa do kit = ERRO
await browser.close();
if (rows.length) {
  const list = rows.flatMap(r => r[1]);
  const lab = !TXT ? '' : rows.map(([a], i) => `drawtext=text='${a.toFixed(1)}s':x=8:y=${i * 260 + 8}:fontsize=26:fontcolor=yellow:box=1:boxcolor=black@0.6`).join(',');
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...list.flatMap(f => ['-i', f]), '-filter_complex',
    list.map((_, i) => `[${i}]scale=180:260[v${i}]`).join(';') + ';' + list.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${list.length}:layout=` +
    list.map((_, i) => `${(i % 6) * 180}_${Math.floor(i / 6) * 260}`).join('|') + (lab ? ',' + lab : ''), `${out}/folha.png`]);
}
fs.rmSync(out + '/q', { recursive: true, force: true });
// junta avisos repetidos em faixas de tempo
const merged = []; warn.sort((a, b) => a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : a[0] - b[0]);
for (const [t, m] of warn) { const L = merged[merged.length - 1]; if (L && L.m === m && t - L.t1 <= STEP * 1.6) L.t1 = t; else merged.push({ m, t0: t, t1: t }); }
merged.sort((a, b) => a.t0 - b.t0);
merged.forEach(w => { const o = MAXV.get(w.m); if (o) w.m += ` — até ${o.v} ${o.un}`; });
const fmt = s => s.toFixed(1).padStart(5) + 's';
// portões (20/12): cada aviso vira ERRO (reprova a prévia/final no ferramentas/revisar.py) ou AVISO (conferir no olho).
// Exceção só declarada: "aceitos" no epNN.ep.json = [[de, até, "começo da mensagem", "motivo"]] -> vira ACEITO com o motivo (o Bruno vê na revisão).
// 22/12 (auditoria das regras): BICHO DA AÇÃO CORTADO NA BORDA (C2), PERSONAGEM PEQUENO DEMAIS (C3), PERSONAGEM MAIS ESCURO QUE O FUNDO (L10)
// e DIREÇÃO DO SPRITE (A8) saíram daqui: reprovam como ERRO (camera.excecao e aceitos continuam valendo)
const AVISO_SO = /^(PLANTA NO BICHO DE FUNDO|SPRITE REPETIDO \(aviso\)|PORTÃO NÃO RODOU|CONSOLE: CERCA|ENCOSTADO|QUASE CENTRALIZADO|TAMANHOS DIFERENTES|ESPAÇAMENTO DESIGUAL|BLOCOS COLADOS|QUEBRA DE LINHA|BICHO CORTADO|ÁREA DOS BOTÕES)/;
const ACEITOS = man.aceitos || [];
// camera.excecao da tomada (epNN.tomadas.json, ex.: vista do alto R11) aceita só os portões de enquadramento dentro dela
const CAM_EXC = /^(PERSONAGEM (FORA DO QUADRO|CORTADO NA BORDA|PEQUENO DEMAIS)|QUEM (CORTADO NA BORDA|FORA DO QUADRO)|VAZIO PRETO|CHÃO LISO|BICHO DA AÇÃO CORTADO)/;
const camExc = w => { if (!TOM || !CAM_EXC.test(w.m)) return null; for (let j = 0; j < T.length; j++) { const a = C(j) / 30, b = j + 1 < T.length ? C(j + 1) / 30 : dur, ex = TOM[j] && TOM[j].camera && TOM[j].camera.excecao;
  if (ex && w.t0 >= a - .05 && w.t1 <= b + .05) return `camera.excecao T${j}: ${ex}`; } return null; };
merged.forEach(w => { const ac = ACEITOS.find(([a, b, ini]) => (a == null || w.t0 >= a - .05) && (b == null || w.t1 <= b + .05) && w.m.startsWith(ini)), ce = !ac && camExc(w);
  w.nivel = ac || ce ? 'ACEITO' : AVISO_SO.test(w.m) ? 'AVISO' : 'ERRO'; if (ac) w.m += '  [aceito: ' + ac[3] + ']'; else if (ce) w.m += '  [aceito: ' + ce + ']'; });
const nE = merged.filter(w => w.nivel === 'ERRO').length;
const lines = merged.map(w => `${w.nivel.padEnd(6)} ${fmt(w.t0)}${w.t1 > w.t0 ? ' a ' + fmt(w.t1) : '        '}  ${w.m}`);
fs.writeFileSync(`${out}/sonda.json`, JSON.stringify(PROBE));
fs.writeFileSync(`${out}/objetos.json`, JSON.stringify(OBJ));   // objetos com aviso de apoio: tempo, posição e distância à superfície
fs.writeFileSync(`${out}/relatorio.txt`, `INSPEÇÃO — episódio ${ep} (${man.nome})\n${nE} erro(s) · ${merged.length - nE} aviso(s)/aceito(s)\n` + (INFO.length ? INFO.join('\n') + '\n' : '') + '\n' + (lines.join('\n') || 'Nenhum problema encontrado.') + '\n');
INFO.forEach(x => console.log(x));
console.log(`inspeção: ${nE} erro(s), ${merged.length - nE} aviso(s) -> ${out}/relatorio.txt | folha: ${rows.length} ações -> ${out}/folha.png`);
