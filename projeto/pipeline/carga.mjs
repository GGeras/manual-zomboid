// carga.mjs — portões que conferem cada ITEM uma vez, na carga da cena (21/12; canal/portoes.md §7 linha 8, canal/regras-de-cena.md).
// Uso, na pasta projeto/:  node pipeline/carga.mjs NN
// Não percorre o vídeo: depois do window.__ready vai ao meio de cada cena (com __SEMDESENHO, sem desenhar) e percorre scene.traverse;
// cada objeto VISÍVEL entra uma vez (na 1ª cena em que aparece). A abertura padrão (antes de __INTRO) fica fora: take travado.
//   MALHA DO AVESSO (L17)     malha iluminada com > 20% dos triângulos com a ordem contra a normal gravada (luz por dentro: o fardo do EP59)
//   SPRITE CORTADO (A16)      desenho do jogo com alfa > 8 fora das faces da caixa (UV de todas as faces, folga de 2 px; só o miolo, sem linha de 1 px)
//                             em > 0,5% do desenho e > 40 px (cerca/porteira na borda: > 15%, o poste da ponta é o mourão);
//                             e material de sprite sem alfaLimpo nem textura pré-multiplicada (borda branca). Fora: walls_ e piso, parede cortada
//                             baixa de propósito (R25, o.corte) e a sanca acima do vão (o.de)
//   PEÇA FALTANDO (A16)       objeto de 2+ ladrilhos do jogo (assets/tiles/moveis.js, SpriteGridPos) sem uma das peças perto do lugar (≤ nº de peças)
//   CAIXA FORA DO JOGO (V9)   caixa do móvel (caixa projetada, assento, móvel 3D) × assets/pz/tilegeometry.json (media/tileGeometry.txt):
//                             x0, x1, z0, z1, topo e o tampo do assento, ± 2 cm (0,02 ladrilho); parede/cerca: o plano dentro da caixa do jogo ± 2 cm
//   FONTE FORA DO JOGO (V5)   fonte do mapa de luz (luz.js) e lampião do kit (tomada.js) × jogo: raio = LightDistance (assets/luzes.js), força
//                             = LightStrength, cor do item (1; 0,8235; 0,7059), fogo 0,61/0,175/0, fogueira 2–10 (18 dentro), lareira 1–8
//   ÍCONE FORA DO JOGO (T5)   ícone de modal, ficha, item ou moodle que não é do jogo: img fora de assets/items/(Item_|trait_|profession_),
//                             assets/moodles/(Status_|Mood_), textura do jogo (assets/weather|tiles|ui-jogo|clima); moodle desenhado (svg)
// Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]) -> ACEITO. Não depende do kit (vale no EP≤59).
// Teste: PZ_TESTE_INIT=arquivo.js injeta um script antes da página. Saída: ERRO|AVISO|ACEITO <t> s · mensagem — cena N; "N erro(s)"; exit 1 com ERRO.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [ep] = process.argv.slice(2); if (!ep) { console.log('uso: node pipeline/carga.mjs NN'); process.exit(1); }
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const lerJ = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const MAN = lerJ(`ep${ep}.ep.json`) || {};
const TG = (lerJ('assets/pz/tilegeometry.json') || {}).s || null;
const LJ = lerJ('assets/pz/luz_do_jogo.json');
const T0 = Date.now();
const b = await chromium.launch({ executablePath: process.env.PZ_CHROME, args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERRO na página:', String(e)));
if (process.env.PZ_TESTE_INIT) await p.addInitScript({ path: path.resolve(process.env.PZ_TESTE_INIT) });
await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
await p.evaluate(async () => { if (window.__ready) await window.__ready; });
const TCARGA = (Date.now() - T0) / 1000;
const MASC = process.env.PZ_MASCARA || '';   // depuração: PZ_MASCARA=sprite grava carga_<sprite>.png (desenho; vermelho = alfa fora das faces; verde = faces)
const r = await p.evaluate(async ([TG, LJ, MASC]) => {
  const E = await import('./engine.js'), T3 = E.THREE, OUT = [], INFO = [], NC = { malha: 0, sprite: 0, multi: 0, caixa: 0, fonte: 0, icone: 0 }, MX = { sprite: [0, ''] };
  const tiles = await import('./tiles.js').catch(() => null), META = (await import('./assets/tiles/meta.js').catch(() => ({}))).default || {};
  const LUZI = (await import('./assets/luzes.js').catch(() => ({}))).LUZ_ITEM || {};
  const UN = tiles && tiles.WALL_H ? tiles.WALL_H / 2.4495 : 1;   // 1 ladrilho em unidades da cena (andar do jogo = 2,4495 ladrilhos; acompanha o × 1,293 de V3)
  const f2 = x => (Math.round(x * 100) / 100).toString().replace('.', ','), pc = x => (Math.round(x * 1000) / 10).toString().replace('.', ',');
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const nomeDe = o => { for (let q = o; q && q !== E.scene; q = q.parent) { const u = q.userData || {}; if (u.item) return u.item; if (u.tile) return u.tile; if (q.name) return q.name; } return o.type + ' ' + o.uuid.slice(0, 8); };
  // cenas: meio de cada uma, depois da abertura
  const CUTS = window.__CUTS || [], INTRO = window.__INTRO || 0, END = Math.round(((window.EP && window.EP.END) || 60) * 30);
  const cenas = CUTS.map((f0, k) => ({ k, f0, f1: k + 1 < CUTS.length ? CUTS[k + 1] : END })).filter(c => c.f1 > INTRO + 2).map(c => ({ ...c, f0: Math.max(c.f0, INTRO + 2) }));
  if (!cenas.length) cenas.push({ k: 0, f0: INTRO + 2, f1: END });
  const VISTO = new Map();   // uuid -> { o, k, t }
  const antes = window.__SEMDESENHO; window.__SEMDESENHO = true; const LM = await import('./luzmapa.js').catch(() => null), KIT = await import('./tomada.js').catch(() => null);
  const PLs = [];   // lampião do kit aceso em alguma cena
  try { for (const c of cenas) { const f = Math.round((c.f0 + c.f1) / 2); await window.__seek(f / 30); if (E.PZ && E.PZ.syncAll) E.PZ.syncAll(); E.scene.updateMatrixWorld(true);
      E.scene.traverse(o => { if (!VISTO.has(o.uuid) && vis(o)) VISTO.set(o.uuid, { o, k: c.k, t: c.f0 / 30 }); });
      if (KIT && KIT.luzOpcoes && KIT.luzOpcoes() && KIT.luz) { const L = KIT.luz(); if (L && L.PL && L.PL.intensity > 0) PLs.push({ pl: L.PL, k: c.k, t: c.f0 / 30, d: L.PL.distance, cor: L.PL.color.getHexString() }); } } }
  finally { window.__SEMDESENHO = antes; }
  const add = (v, msg, nivel = 'ERRO') => OUT.push({ t: v.t, k: v.k, msg, nivel });
  const objs = [...VISTO.values()];

  // ---------- MALHA DO AVESSO (L17): ordem do triângulo × normal gravada, por geometria (o three.js já compensa o espelho da matriz)
  { const GC = new Map(), a = new T3.Vector3(), b = new T3.Vector3(), c = new T3.Vector3(), m = new T3.Vector3(), t = new T3.Vector3();
    const contra = g => { if (GC.has(g.uuid)) return GC.get(g.uuid); const P = g.attributes.position, N = g.attributes.normal; let x = null;
      if (P && N) { const I = g.index ? g.index.array : null, n = I ? I.length : P.count; let ct = 0, tot = 0;
        for (let q = 0; q + 2 < n; q += 3) { const i0 = I ? I[q] : q, i1 = I ? I[q + 1] : q + 1, i2 = I ? I[q + 2] : q + 2;
          a.fromBufferAttribute(P, i0); b.fromBufferAttribute(P, i1); c.fromBufferAttribute(P, i2); t.subVectors(c, b).cross(m.subVectors(a, b)); if (t.lengthSq() < 1e-14) continue;
          m.fromBufferAttribute(N, i0).add(c.fromBufferAttribute(N, i1)).add(a.fromBufferAttribute(N, i2)); if (m.lengthSq() < 1e-12) continue;
          const cs = t.normalize().dot(m.normalize()); if (Math.abs(cs) < .3) continue; tot++; if (cs < 0) ct++; }   // normal deitada de propósito (folha, tufo de grama: normal para cima) não conta
        if (tot >= 4) x = { ct, tot }; }
      GC.set(g.uuid, x); return x; };
    const ja = new Set();
    objs.forEach(v => { const o = v.o; if (!o.isMesh || !o.geometry) return; const ms = [].concat(o.material);
      if (ms.every(x => !x || x.isMeshBasicMaterial || x.isSpriteMaterial || x.isShaderMaterial || x.isPointsMaterial || x.isLineBasicMaterial)) return;   // sem luz: a normal não muda nada
      if (ms.some(x => x && x.customProgramCacheKey && /chapa/.test(String(x.customProgramCacheKey())))) return;   // desenho do jogo em chapa (cenarios.js umaLuz): normal para cima de propósito, sem lado
      const N = o.geometry.attributes.normal; if (N && N.count > 2 && [...Array(Math.min(N.count, 64)).keys()].every(i => Math.abs(N.getX(i) - N.getX(0)) + Math.abs(N.getY(i) - N.getY(0)) + Math.abs(N.getZ(i) - N.getZ(0)) < 1e-4)) return;   // normal única (chapa)
      const x = contra(o.geometry); if (x) NC.malha++; if (!x || x.ct / x.tot <= .2) return; const nm = nomeDe(o); if (ja.has(nm)) return; ja.add(nm);
      add(v, `MALHA DO AVESSO: ${nm} ${pc(x.ct / x.tot)}% dos triângulos contra a normal (${x.ct} de ${x.tot}; máx 20%: virar a ordem na carga, como o geomEspelho do pz.js)`); }); }

  // raiz de um sprite do cenário: sobe enquanto o pai tem o mesmo userData.tile (caixa + desenho inteiro; assento + encosto)
  const raizTile = o => { const n = o.userData.tile; let q = o; while (q.parent && q.parent.userData && q.parent.userData.tile === n) q = q.parent; return q; };
  // lugar da raiz no objeto de cima (21/12): a peça de móvel junto com a caixa do jogo (tiles.js, kit) é filha do desenho composto; conta no
  // mesmo pai e na mesma conta de ladrilhos das peças soltas (sem isso, cada caixa filha achava falta das outras peças)
  const lugar = rz => { let t = rz; while (t.parent && t.parent.userData && t.parent.userData.tile) t = t.parent; const pr = t.parent; if (!pr) return null;
    if (t === rz) return { pr, x: rz.position.x / UN, z: rz.position.z / UN }; pr.updateMatrixWorld(true); const v = pr.worldToLocal(rz.getWorldPosition(new T3.Vector3())); return { pr, x: v.x / UN, z: v.z / UN }; };
  const RAIZES = new Map(); objs.forEach(v => { const n = v.o.userData && v.o.userData.tile; if (!n || !META[n] || v.o.isInstancedMesh) return; const rz = raizTile(v.o); if (!RAIZES.has(rz.uuid)) RAIZES.set(rz.uuid, { rz, n, v }); });

  // ---------- SPRITE CORTADO (A16)
  { const AL = new Map(), cv = document.createElement('canvas'), g2 = cv.getContext('2d', { willReadFrequently: true });
    const alfa = (img, w, h) => { const ch = img.src || img; if (AL.has(ch)) return AL.get(ch); let d = null;
      try { cv.width = w; cv.height = h; g2.clearRect(0, 0, w, h); g2.drawImage(img, 0, 0); const D = g2.getImageData(0, 0, w, h).data; d = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) d[i] = D[i * 4 + 3]; } catch (e) { d = null; }
      AL.set(ch, d); return d; };
    const ras = (cob, w, h, P, U, I, n) => { const tri = (x0, y0, x1, y1, x2, y2) => { const ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(ar) < 1e-6) return;
        const xa = Math.max(0, Math.floor(Math.min(x0, x1, x2))), xb = Math.min(w - 1, Math.ceil(Math.max(x0, x1, x2))), ya = Math.max(0, Math.floor(Math.min(y0, y1, y2))), yb = Math.min(h - 1, Math.ceil(Math.max(y0, y1, y2)));
        for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) { const px = x + .5, py = y + .5;
          const w0 = ((x1 - px) * (y2 - py) - (x2 - px) * (y1 - py)) / ar, w1 = ((x2 - px) * (y0 - py) - (x0 - px) * (y2 - py)) / ar, w2 = 1 - w0 - w1;
          if (w0 >= -.02 && w1 >= -.02 && w2 >= -.02) cob[y * w + x] = 1; } };
      for (let q = 0; q + 2 < n; q += 3) { const v = [0, 1, 2].map(j => I ? I[q + j] : q + j); tri(...v.flatMap(i => [U.getX(i) * w, (1 - U.getY(i)) * h])); } };
    let semAlfa = 0; const jaS = new Set(); var MSK = null;
    RAIZES.forEach(({ rz, n, v }) => { if (/^(walls_|floors_|blends_)/.test(n)) return; const [, , , , w, h] = META[n]; const ms = [];
      rz.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.userData.tile === n && o.geometry && o.geometry.attributes.uv && !Array.isArray(o.material) && o.material.map && o.material.map.image) {
        const im = o.material.map.image; if ((im.naturalWidth || im.width) === w && (im.naturalHeight || im.height) === h) ms.push(o); } });
      if (!ms.length) return;
      // corte de propósito: parede do lado da câmera cortada baixa (R25, tiles.js face/parede o.corte) e a sanca acima do vão (parede o.de)
      const H0 = tiles && tiles.WALL_H || 2.45, cortada = ms.some(o => { const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); const B = g.boundingBox, pr = g.parameters || {};
        return B.min.y > .05 || (g.type === 'BoxGeometry' && Math.min(pr.width ?? 1, pr.depth ?? 1) < .1 && (pr.height ?? H0) < H0 * .9); });
      if (cortada) return;
      const bb = ms.find(o => !o.material.userData.alfa && !o.material.map.premultiplyAlpha);
      if (bb && !jaS.has(n + '|b')) { jaS.add(n + '|b'); add(v, `SPRITE CORTADO: ${n} com borda branca (material sem alfaLimpo nem textura pré-multiplicada; tiles.js alfaLimpo)`); }
      const A = alfa(ms[0].material.map.image, w, h); if (!A) { semAlfa++; return; }
      const cob = new Uint8Array(w * h); ms.forEach(o => { const g = o.geometry, I = g.index ? g.index.array : null; ras(cob, w, h, g.attributes.position, g.attributes.uv, I, I ? I.length : g.attributes.position.count); });
      // folga de 2 px em volta das faces: a linha de 1–2 px na borda (contorno da parede, quina do mourão) não aparece no quadro; o pedaço cortado aparece
      let dil = cob; for (let passo = 0; passo < 2; passo++) { const de = dil; dil = de.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (de[y * w + x]) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < w && Y < h) dil[Y * w + X] = 1; } }
      if (MASC === n && !MSK) { cv.width = w; cv.height = h; g2.drawImage(ms[0].material.map.image, 0, 0); const D = g2.getImageData(0, 0, w, h);
        for (let i = 0; i < w * h; i++) { if (A[i] > 8 && !dil[i]) D.data.set([255, 0, 0, 255], i * 4); else if (cob[i] && A[i] <= 8) D.data.set([0, 160, 0, 90], i * 4); } g2.putImageData(D, 0, 0); MSK = cv.toDataURL(); }
      // conta só o miolo do que sobra (pixel fora com os 4 vizinhos também fora): linha de 1 px na emenda não conta, pedaço cortado conta
      const F = new Uint8Array(w * h); let tot = 0; for (let i = 0; i < w * h; i++) if (A[i] > 8) { tot++; if (!dil[i]) F[i] = 1; }
      let fora = 0; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (F[i] && F[i - 1] && F[i + 1] && F[i - w] && F[i + w]) fora++; } NC.sprite++; if (tot && fora / tot > MX.sprite[0]) MX.sprite = [fora / tot, n];
      const lim = /^(fencing_|fixtures_doors_fences_)/.test(n) ? .15 : .005;   // cerca e porteira na borda: o poste da ponta é o mourão do jogo (C.mourao, 15/12); só a folha cortada conta
      if (tot && fora > 40 && fora / tot > lim && !jaS.has(n)) { jaS.add(n); add(v, `SPRITE CORTADO: ${n} ${fora} px do desenho (${pc(fora / tot)}%) fora das faces da caixa (máx ${pc(lim)}%: caixa pelo alfa, C.obj sem o.h menor, desenho inteiro atrás)`); } });
    if (semAlfa) INFO.push(`INFO: SPRITE CORTADO sem ler o alfa de ${semAlfa} sprite(s) (canvas bloqueado)`); }

  // ---------- PEÇA FALTANDO (A16): peças do objeto de 2+ ladrilhos do jogo (moveis.js d[dir] = [[sprite, x, y]])
  if (tiles && tiles.movelDe) { const POS = [], ch = [];
    RAIZES.forEach(({ rz, n }) => { const L0 = lugar(rz); if (!L0) return; POS.push({ n, pr: L0.pr.uuid, x: L0.x, z: L0.z }); });
    // móvel junto (desenho composto): as peças vêm da chave da textura composta (window.__TILE_NAMES) "nome,di,dj+nome,di,dj"
    const COMP = (window.__TILE_NAMES ? window.__TILE_NAMES() : []).filter(k => k.includes('+') || /,-?\d/.test(k)).map(k => k.split('+').map(s => { const [nm, di, dj] = s.split(','); return [nm, +di, +dj]; }));
    RAIZES.forEach(({ rz, n }) => { const m = rz.material && rz.material.map; if (!m || !m.userData || m.userData.ax == null || !rz.parent) return;
      COMP.filter(c => c[0][0] === n).forEach(c => c.slice(1).forEach(([nm, di, dj]) => POS.push({ n: nm, pr: rz.parent.uuid, x: rz.position.x / UN + di - c[0][1], z: rz.position.z / UN + dj - c[0][2] }))); });
    // porta dupla virada para W: no jogo as folhas vão para o NORTE (IsoDoor.DoubleDoorWestClosedYOffset = 0, −1, −2, −3), ao contrário do SpriteGridPos
    // do moveis.js (y 0..3) — sem inverter, a porteira montada como no jogo (fixtures_doors_fences_01_113 no norte) dava PEÇA FALTANDO falsa
    RAIZES.forEach(({ rz, n, v }) => { const md = tiles.movelDe(n); if (!md || !md.obj || !md.obj.d) return; let L = [].concat(md.obj.d[md.dir] || []).filter(Array.isArray); if (L.length < 2) return;
      if (md.obj.duplo && md.dir === 'W') L = L.map(([nm, a, b]) => [nm, a, -b]);
      const eu = L.find(x => x[0] === n), L0 = lugar(rz); if (!eu || !L0) return; NC.multi++; const x0 = L0.x, z0 = L0.z, PR = L0.pr.uuid;
      // peça presente a até (nº de peças) ladrilhos do lugar esperado conta como presente (a ordem das folhas não é conferida aqui; só a falta)
      const falta = L.filter(x => x[0] !== n && !POS.some(q => q.pr === PR && q.n === x[0] && Math.hypot(q.x - (x0 + x[1] - eu[1]), q.z - (z0 + x[2] - eu[2])) <= L.length));
      const chave = L.map(x => x[0]).sort().join('+'); if (!falta.length || ch.some(c => c.k === chave && c.pr === PR && Math.hypot(c.x - x0, c.z - z0) <= L.length)) return; ch.push({ k: chave, pr: PR, x: x0, z: z0 });   // o mesmo objeto visto por outra peça
      add(v, `PEÇA FALTANDO: ${md.obj.pt || md.obj.n || md.chave} (${n}) sem ${falta.map(x => `${x[0]} (${f2(x0 + x[1] - eu[1])}; ${f2(z0 + x[2] - eu[2])})`).join(', ')} — ${L.length} peças no jogo (C.junto com todas)`); }); }
  else INFO.push('INFO: tiles.js sem movelDe: PEÇA FALTANDO pulado');

  // ---------- CAIXA FORA DO JOGO (V9): caixa do móvel × tileGeometry do jogo (ladrilhos, centro do ladrilho = 0)
  if (TG) { const TOL = .02, ja = new Set(), bx = new T3.Box3(), nG = new Map();
    const caixaLocal = (rz, so) => { const inv = new T3.Matrix4().copy(rz.parent.matrixWorld).invert(), B = new T3.Box3(), mm = new T3.Matrix4();
      so.forEach(o => { if (!o.geometry) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); mm.multiplyMatrices(inv, o.matrixWorld); bx.copy(o.geometry.boundingBox).applyMatrix4(mm); B.union(bx); });
      // y a partir da base do próprio objeto (21/12): móvel posto em cima de outro (TV no rack, o.y da Sandbox) não soma a altura do apoio ao topo
      if (B.isEmpty()) return null; const y0 = rz.position.y / UN; return [B.min.x / UN - rz.position.x / UN, B.min.y / UN - y0, B.min.z / UN - rz.position.z / UN, B.max.x / UN - rz.position.x / UN, B.max.y / UN - y0, B.max.z / UN - rz.position.z / UN]; };
    RAIZES.forEach(({ rz, n, v }) => { if (/^(e_|f_|d_|vegetation_|floors_|blends_)/.test(n)) return; const G = TG[n]; if (!G || !rz.parent) { if (!G && !/^(floors_|blends_|e_|f_|d_|vegetation_)/.test(n)) nG.set(n, (nG.get(n) || 0) + 1); return; }
      rz.updateMatrixWorld(true); const parede = /^(walls_|fencing_|fixtures_doors_fences|fixtures_windows|carpentry_02|walls_)/.test(n) || (rz.geometry && rz.geometry.type === 'PlaneGeometry');
      let so = []; if (rz.isGroup && rz.geometry && rz.geometry.isBufferGeometry) so = [rz];   // móvel 3D: a caixa do modelo (tiles.js m3dGrupo)
      else rz.traverse(o => { if (o.isMesh && o.userData.tile === n && o.geometry && o.geometry.type !== 'BufferGeometry') so.push(o); });   // caixa/assento; o desenho inteiro (BufferGeometry) fica fora
      if (!so.length) return; const c = caixaLocal(rz, so); if (!c) return; NC.caixa++; const d = [];
      if (parede) { const fina = (G[3] - G[0]) < (G[5] - G[2]) ? 0 : 2, a = (c[fina] + c[fina + 3]) / 2;   // plano da parede/cerca dentro da caixa do jogo, ± 2 cm
        if (a < G[fina] - TOL || a > G[fina + 3] + TOL) d.push(`plano em ${'xz'[fina / 2]} ${f2(a)}, jogo ${f2(G[fina])}–${f2(G[fina + 3])}`); }
      else { ['x0', 'y0', 'z0', 'x1', 'topo', 'z1'].forEach((nm, i) => { if (i === 1) return; if (Math.abs(c[i] - G[i]) > TOL) d.push(`${nm} ${f2(c[i])} (jogo ${f2(G[i])})`); });
        const hs = rz.userData.hs; if (hs != null && G[6] != null && Math.abs(hs / UN - G[6]) > TOL) d.push(`tampo ${f2(hs / UN)} (jogo ${f2(G[6])})`); }
      if (!d.length || ja.has(n)) return; ja.add(n);
      add(v, `CAIXA FORA DO JOGO: ${n} ${d.join(', ')} em ladrilhos (máx ± 0,02; tileGeometry.txt do jogo)`); });
    if (nG.size) INFO.push(`INFO: ${nG.size} sprite(s) sem caixa em assets/pz/tilegeometry.json (o jogo não dá geometria ou o tileset é novo: rodar ferramentas/dados_jogo/tilegeometry.py): ${[...nG.keys()].slice(0, 6).join(', ')}${nG.size > 6 ? '…' : ''}`); }
  else INFO.push('INFO: sem assets/pz/tilegeometry.json (python ferramentas/dados_jogo/tilegeometry.py): CAIXA FORA DO JOGO pulado');

  // ---------- FONTE FORA DO JOGO (V5)
  { const COR_ITEM = [1, .8235, .7059], COR_FOGO = (LJ && LJ.fogo && LJ.fogo.cor) || [.61, .175, 0], COR_LAR = [.51, .27, .18];
    const FJ = (LJ && LJ.fontes) || {}, jogo = tp => { const k = String(tp).replace(/^Base\./, ''); const a = FJ[k]; if (a) return { dist: a[0], forca: a[1] }; const b = LUZI[tp] || LUZI['Base.' + k]; return b ? { dist: b.dist, forca: b.forca } : null; };
    const difCor = (a, b) => Math.max(...[0, 1, 2].map(i => Math.abs((a[i] ?? 0) - b[i]))), cs = a => a.map(x => f2(x)).join('/');
    const M = LM && LM.mapaAtivo ? LM.mapaAtivo() : null, ja = new Set(), v0 = { t: cenas[0].f0 / 30, k: cenas[0].k };
    if (M && M.fontes) M.fontes.forEach(s => { const d = [], tp = s.tipo; NC.fonte++;
      if (tp === 'fogueira') { if (s.raio < 2 - 1e-3 || s.raio > 18 + 1e-3) d.push(`raio ${f2(s.raio)} (jogo 2–10 ao ar livre, 18 dentro)`); if (difCor(s.cor, COR_FOGO) > .02) d.push(`cor ${cs(s.cor)} (jogo ${cs(COR_FOGO)})`); }
      else if (tp === 'fogo') { if (difCor(s.cor, COR_FOGO) > .02) d.push(`cor ${cs(s.cor)} (jogo ${cs(COR_FOGO)})`); }
      else if (tp === 'lareira') { if (s.raio < 1 - 1e-3 || s.raio > 8 + 1e-3) d.push(`raio ${f2(s.raio)} (jogo 1–8)`); if (difCor(s.cor, COR_LAR) > .02) d.push(`cor ${cs(s.cor)} (jogo ${cs(COR_LAR)})`); }
      else { const J = jogo(tp); if (!J) d.push('item sem luz no jogo'); else { if (Math.abs(s.raio - J.dist) > .5) d.push(`raio ${f2(s.raio)} ladrilhos (jogo ${f2(J.dist)})`);
          if (Math.abs(s.forca - J.forca) > .05) d.push(`força ${f2(s.forca)} (jogo ${f2(J.forca)})`); }
        if (difCor(s.cor, COR_ITEM) > .02) d.push(`cor ${cs(s.cor)} (jogo ${cs(COR_ITEM)})`); }
      const k = tp + '|' + d.join(); if (d.length && !ja.has(k)) { ja.add(k); add(v0, `FONTE FORA DO JOGO: ${tp} (luz.js) ${d.join(', ')}`); } });
    // lampião do kit (tomada.js lampiao(): luz pontual do three.js no lampião aceso): raio do lampião do jogo e cor da luz de item
    const LAMP = jogo('Lantern_HurricaneLit') || { dist: 15, forca: 1.5 };
    PLs.slice(0, 1).forEach(x => { NC.fonte++; const d = [], raio = x.d / UN, c = new T3.Color('#' + x.cor), rgb = [c.r, c.g, c.b];
      if (!x.d) d.push('raio infinito'); else if (Math.abs(raio - LAMP.dist) > .5) d.push(`raio ${f2(raio)} ladrilhos (jogo ${f2(LAMP.dist)})`);
      const sr = new T3.Color().setRGB(...COR_ITEM, T3.SRGBColorSpace), alvo = [sr.r, sr.g, sr.b]; if (difCor(rgb, alvo) > .03) d.push(`cor #${x.cor} (jogo #${sr.getHexString()} = 1/0,82/0,71)`);
      if (d.length) add(x, `FONTE FORA DO JOGO: lampião do kit (tomada.js luz().PL) ${d.join(', ')}`); });
    if (!(KIT && KIT.luzOpcoes && KIT.luzOpcoes())) INFO.push('INFO: sem o kit projeto/tomada.js (luz do kit): FONTE FORA DO JOGO do lampião do kit pulada; fontes do luz.js conferidas'); }

  // ---------- ÍCONE FORA DO JOGO (T5): modal, ficha, item e moodle do DOM (montados na carga, escondidos até a palavra)
  { const OK = /assets\/(items\/(Item_|trait_|profession_)[^/]+|moodles\/(Status_|Mood_|_Moodles_)[^/]+|(weather|tiles|ui-jogo|clima)\/.+)\.png(\?.*)?$/i;
    const cenaEl = el => { const s = el.closest('section[id^="sc"]'); const k = s ? +s.id.slice(2) : 0; return { k, t: (CUTS[k] || 0) / 30 }; };
    const ja = new Set(), BOX = document.querySelectorAll('[data-tela="modal"],[data-tela="ficha"],.pzitem,.moodle');
    BOX.forEach(bx => { const v = cenaEl(bx);
      bx.querySelectorAll('img').forEach(im => { const src = im.getAttribute('src') || ''; NC.icone++; if (OK.test(src) && (im.naturalWidth > 0 || !im.complete)) return;
        const k = src + '|' + v.k; if (ja.has(k)) return; ja.add(k); add(v, `ÍCONE FORA DO JOGO: ${src || '(img sem src)'}${OK.test(src) ? ' não carregou (arquivo ausente)' : ' (só Item_/trait_/profession_ de assets/items, Status_/Mood_ de assets/moodles ou textura do jogo)'}`); });
      if (bx.classList.contains('moodle') && !bx.classList.contains('pz')) { const k = 'svg|' + bx.id; if (!ja.has(k)) { ja.add(k); add(v, `ÍCONE FORA DO JOGO: moodle desenhado (svg) em vez do moodle do jogo (H.moodle com 'pz:Mood_…' / 'pz:Status_…')`); } }
      bx.querySelectorAll('*').forEach(e => { const bg = getComputedStyle(e).backgroundImage; if (!bg || bg === 'none' || !/url\(/.test(bg)) return; const u = bg.replace(/^.*url\(["']?|["']?\).*$/g, '');
        if (OK.test(u)) return; const k = u + '|' + v.k; if (ja.has(k)) return; ja.add(k); add(v, `ÍCONE FORA DO JOGO: fundo ${u.split('/').slice(-2).join('/')} (imagem fora do jogo)`); }); }); }

  INFO.push(`INFO: conferidos ${NC.malha} malha(s) iluminada(s), ${NC.sprite} desenho(s) (maior sobra fora da caixa ${pc(MX.sprite[0])}% em ${MX.sprite[1] || '-'}), ${NC.multi} peça(s) de móvel de 2+ ladrilhos, ${NC.caixa} caixa(s) × tileGeometry, ${NC.fonte} fonte(s) de luz, ${NC.icone} ícone(s)`);
  return { MSK: typeof MSK !== 'undefined' ? MSK : null, OUT, INFO, n: objs.length, cenas: cenas.length, raizes: RAIZES.size };
}, [TG, LJ, MASC]);
if (MASC && r.MSK) { fs.writeFileSync(`carga_${MASC}.png`, Buffer.from(r.MSK.split(',')[1], 'base64')); console.log(`máscara: projeto/carga_${MASC}.png`); }
await b.close();
const TEMPO = (Date.now() - T0) / 1000;
const ACE = MAN.aceitos || [];
r.OUT.forEach(w => { const ac = ACE.find(([a, b, ini]) => (a == null || w.t >= a - .05) && (b == null || w.t <= b + .05) && w.msg.startsWith(ini)); if (ac) { w.nivel = 'ACEITO'; w.msg += `  [aceito: ${ac[3]}]`; } });
r.OUT.sort((a, b) => a.t - b.t || a.msg.localeCompare(b.msg));
const nE = r.OUT.filter(w => w.nivel === 'ERRO').length, nA = r.OUT.filter(w => w.nivel === 'ACEITO').length;
r.OUT.forEach(w => console.log(`${w.nivel.padEnd(6)} ${w.t.toFixed(2)} s · ${w.msg} — cena ${w.k}`));
r.INFO.forEach(x => console.log(x));
console.log(`carga: ${r.n} objetos visíveis em ${r.cenas} cenas, ${r.raizes} sprites do cenário; tempo ${TEMPO.toFixed(1)} s (página ${TCARGA.toFixed(1)} s)`);
console.log(`PORTÕES da carga: ${nE} erro(s)` + (nA ? `, ${nA} aceito(s)` : ''));
if (nE) process.exitCode = 1;
