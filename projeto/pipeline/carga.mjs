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
// 22/12 (auditoria das regras; só o que aparece no quadro de alguma cena — câmera do meio da cena — conta):
//   DESENHO DO ESTADO ERRADO (D10)  objeto da ficha com `estado` (armadilha: TrapDefinition.lua, par armada/fechada constructedobjects_01) com o
//                             desenho do outro estado na cena, ou só a malha do item no chão no lugar do desenho
//   ÍCONE NO LUGAR DA MALHA (D12)   plano/sprite 3D com textura Item_* cujo item do jogo (itens.json Icon → WorldStaticModel) tem malha no catálogo
//   EMENDA RETA (A2)          borda entre dois chãos naturais diferentes, sem o blend do jogo (blends_natural), em linha reta > 3 ladrilhos
//   MARGEM RETA (A18)         beira d'água (água × chão natural) sem areia, junco nem pedra, em linha reta > 3 ladrilhos
//   CERCA ABERTA (A5)         ponta, quina ou batente (cerca × porteira) de cerca sem mourão a ≤ 0,1 do vértice (parede da casa fecha)
//   VÃO SEM JANELA (A10)      parede de vão de janela (paletas jw/jn) sem sprite de janela do jogo (moveis.js tipo janela) na mesma borda
//   JANELA TAPADA (A10)       móvel/item a < 0,5 da face da janela de uso (janela na ficha `objetos` ou no alvo da ação), na altura do vão
//   MÓVEL REPETIDO NO CÔMODO (A11)  o mesmo móvel grande (cama, eletrodoméstico, banheiro, sofá, guarda-roupa…) 2× no cômodo (flood fill nas paredes)
//   OBJETO TOMBADO (O5)       item solto que fica em pé no jogo (catálogo: vela, lampião, garrafa, pote) com o eixo de cima a > 15° da vertical
//   BARRICADA FORA DO VÃO (O14)     tábua/chapa de barricada (IsoBarricade: carpentry_01_8–15, constructedobjects_01_24/25/28/29/52–55) com o
//                             centro a > 0,05 do vão de janela/porta da mesma borda (ou sem vão)
// Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]) -> ACEITO. Não depende do kit (vale no EP≤59).
// Teste: PZ_TESTE_INIT=arquivo.js injeta um script antes da página; PZ_TESTE_TOMADAS=arquivo.json troca a decupagem lida (D10, JANELA TAPADA). Saída: ERRO|AVISO|ACEITO <t> s · mensagem — cena N; "N erro(s)"; exit 1 com ERRO.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const [ep] = process.argv.slice(2); if (!ep) { console.log('uso: node pipeline/carga.mjs NN'); process.exit(1); }
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const lerJ = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const MAN = lerJ(`ep${ep}.ep.json`) || {};
const TG = (lerJ('assets/pz/tilegeometry.json') || {}).s || null;
const LJ = lerJ('assets/pz/luz_do_jogo.json');
// dados por consulta (22/12): catálogo (malha por id), itens do jogo (ícone → malha), ficha das tomadas (objetos com estado, janela de uso)
const CAT = (lerJ('catalogo/catalogo.json') || {}).itens || [];
const TOMS = ((lerJ(process.env.PZ_TESTE_TOMADAS ? path.resolve(process.env.PZ_TESTE_TOMADAS) : `ep${ep}.tomadas.json`) || {}).tomadas || []).map(t => ({ T: t.T, objetos: (t.objetos || []).map(o => typeof o === 'string' ? { id: o } : o).filter(o => o && o.id),
  acoes: (t.acoes || []).map(a => ({ acao: String(a.acao || ''), alvo: String(a.alvo || '') })) }));
const DADOS = (() => { const MALHA_ID = new Map(), EMPE = [], PEDRA = [], CATX = {};
  const usados = new Set(TOMS.flatMap(t => t.objetos.map(o => o.id)));
  CAT.forEach(i => { const c = i.cena || {}; if (usados.has(i.id)) CATX[i.id] = { sprite: c.sprite || null, malha: c.malha ? c.malha.toLowerCase() : null, nome: i.nome };
    if (c.como !== 'malha' || !c.malha) return; const k = c.malha.toLowerCase(); if (!MALHA_ID.has(k)) MALHA_ID.set(k, i.id);
    // O5: fica em pé no jogo (regras-de-cena O5: vela, lampião, garrafa, pote); fora a peça quebrada, a tampa e o refil
    if (/\b(vela|lampi[aã]o|garrafa|pote)\b/i.test(i.nome) && !/quebrad|tampa|cilindro|refil|\(na m[aã]o\)/i.test(i.nome)) EMPE.push(k);
    if (/^(stone|flatstone|largestone\d*)$/.test(k)) PEDRA.push(k); });
  const ITJ = lerJ('../referencias/dados-do-jogo/itens.json') || {}, ICONE = {};
  for (const x of Object.values(ITJ)) { if (!x || !x.Icon) continue; const ic = 'Item_' + String(x.Icon).replace(/^Item_/, '');
    for (const m of [x.WorldStaticModel, x.StaticModel]) { const id = m && MALHA_ID.get(String(m).toLowerCase()); if (id && !(ICONE[ic] ||= []).includes(id)) ICONE[ic].push(id); } }
  return { EMPE, PEDRA, ICONE, CATX, TOMS, tudo: !!process.env.PZ_CARGA_TUDO }; })();
const T0 = Date.now();
const b = await chromium.launch({ executablePath: process.env.PZ_CHROME, args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERRO na página:', String(e)));
// nome do desenho de textura feita em canvas (piso com encaixe, sprite sólido): o canvas guarda o src da 1ª imagem desenhada nele
await p.addInitScript(() => { const d0 = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (im, ...a) { try { const s = im && (im.__pzsrc || im.currentSrc || im.src); if (s && this.canvas && !this.canvas.__pzsrc) this.canvas.__pzsrc = String(s); } catch (e) { } return d0.call(this, im, ...a); }; });
if (process.env.PZ_TESTE_INIT) await p.addInitScript({ path: path.resolve(process.env.PZ_TESTE_INIT) });
await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
await p.evaluate(async () => { if (window.__ready) await window.__ready; });
const TCARGA = (Date.now() - T0) / 1000;
const MASC = process.env.PZ_MASCARA || '';   // depuração: PZ_MASCARA=sprite grava carga_<sprite>.png (desenho; vermelho = alfa fora das faces; verde = faces)
const r = await p.evaluate(async ([TG, LJ, MASC, DADOS]) => {
  const E = await import('./engine.js'), T3 = E.THREE, OUT = [], INFO = [], NC = { malha: 0, sprite: 0, multi: 0, caixa: 0, fonte: 0, icone: 0, estado: 0, item3d: 0, borda: 0, margem: 0, vertice: 0, vao: 0, janela: 0, comodo: 0, empe: 0, barricada: 0 }, MX = { sprite: [0, ''] };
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
  const add = (v, msg, nivel = 'ERRO') => OUT.push({ t: v.t, k: v.k, msg, nivel });
  // ---------- base dos portões de 22/12: nome do desenho, grade de ladrilhos (grupo de tiles.js), borda, quadro da câmera de cada cena
  const PAL = (await import('./assets/tiles/paletas.js').catch(() => ({}))).default || {}, MV = (tiles && tiles.MOVEIS) || {}, WH = (tiles && tiles.WALL_H) || 2.45;
  const srcDe = m => { const im = m && m.map && m.map.image; return im ? String(im.__pzsrc || im.currentSrc || im.src || '') : ''; };
  const tileDeSrc = s => { const x = s.match(/assets\/tiles\/([^/?#]+)\.png/); return x ? decodeURIComponent(x[1]) : null; };
  const JANS = new Set(), PAREDE = new Set(), VAO_J = new Set(), VAO_P = new Set(), PALS = new Map();
  Object.values(MV).forEach(m => { if (m.tipo !== 'janela') return; const poe = v => [].concat(v).forEach(x => JANS.add(Array.isArray(x) ? x[0] : x));
    Object.values(m.d || {}).forEach(poe); Object.values(m.est || {}).forEach(e => Object.values(e || {}).forEach(poe)); });
  Object.values(PAL.paredes || {}).forEach(d => { ['w', 'n', 'jw', 'jn', 'pw', 'pn'].forEach(k => d[k] && !d.cerca && PAREDE.add(d[k])); ['jw', 'jn'].forEach(k => d[k] && !d.cerca && VAO_J.add(d[k])); ['pw', 'pn'].forEach(k => d[k] && !d.cerca && VAO_P.add(d[k])); });
  Object.entries(PAL.pisos || {}).forEach(([k, v]) => (v.sprites || []).forEach(s => { if (!PALS.has(s)) PALS.set(s, k); }));
  const ehParede = n => PAREDE.has(n) || /^walls_(exterior|interior)_(?!detailing)/.test(n) || /^walls_logs/.test(n);
  const ehJanela = n => JANS.has(n) || /^fixtures_windows_(?!curtains)/.test(n);
  const BARR = /^(carpentry_01_(\d|1[0-5])|constructedobjects_01_(2[4-9]|3[01]|5[2-5]))$/;
  // desenho da barricada no jogo (projectzomboid.jar B42.22, IsoBarricade.chooseSprite): tábuas W 8, N 9, E 0, S 1, mais 2 por tábua (1 a 4);
  // chapa W 24, N 25, E 28, S 29 (danificada, vida ≤ 2500: + 2); barras E 52, N 53, S 54, W 55. O lado da parede: N/S = borda N, W/E = borda W
  const barrDe = n => { const m = /^(carpentry_01|constructedobjects_01)_(\d+)$/.exec(n), v = m && +m[2]; if (!m || !BARR.test(n)) return null;
    if (m[1] === 'carpentry_01') return { lado: v % 2 ? 'N' : 'W', tabuas: ((v % 8) >> 1) + 1 };
    return { lado: v < 52 ? (v % 2 ? 'N' : 'W') : (v === 53 || v === 54 ? 'N' : 'W'), tabuas: 0 }; };
  const nTab = e => { const m = /(\d+|uma|duas|tr[êe]s|quatro)\s*t[áa]buas?/i.exec(String(e)); if (!m) return 0; return { uma: 1, duas: 2, 'três': 3, tres: 3, quatro: 4 }[m[1].toLowerCase()] || +m[1]; };
  const naMao = o => { for (let q = o.parent; q; q = q.parent) { if (q.isBone || q.isSkinnedMesh || (E.S && q === E.S.g)) return true; } return false; };
  const raizG = o => { let t = o; while (t.parent && t.parent.userData && t.parent.userData.tile) t = t.parent; return t.parent; };
  const IG = new Map(), invG = G => { if (!IG.has(G.uuid)) { G.updateMatrixWorld(true); IG.set(G.uuid, new T3.Matrix4().copy(G.matrixWorld).invert()); } return IG.get(G.uuid); };
  const caixaG = (o, G) => { const g = o.geometry; if (!g || !g.attributes || !g.attributes.position) return null; if (!g.boundingBox) g.computeBoundingBox(); return g.boundingBox.clone().applyMatrix4(new T3.Matrix4().multiplyMatrices(invG(G), o.matrixWorld)); };
  const noG = (G, p) => p.clone().applyMatrix4(invG(G)), doG = (G, x, y, z) => new T3.Vector3(x, y, z).applyMatrix4(G.matrixWorld);
  // borda (N = ao longo de x, na linha z = j − 0,5; W = ao longo de z, na linha x = i − 0,5) de um plano vertical de ~1 ladrilho; a = centro ao longo da borda
  const bordaDe = (o, G) => { const B = caixaG(o, G); if (!B) return null; const sx = B.max.x - B.min.x, sz = B.max.z - B.min.z, cx = (B.min.x + B.max.x) / 2, cz = (B.min.z + B.max.z) / 2, an = Math.round(B.min.y / WH);
    if (sx >= .6 && sx <= 1.4 && sz <= .25) return { lado: 'N', i: Math.round(cx), j: Math.round(cz + .5), a: cx, l: cz, B, an };
    if (sz >= .6 && sz <= 1.4 && sx <= .25) return { lado: 'W', i: Math.round(cx + .5), j: Math.round(cz), a: cz, l: cx, B, an };
    return null; };
  const CAMQ = () => (tiles && tiles.ehFP && tiles.ehFP() && E.camP) ? E.camP : E.cam, QD = [], _c = new T3.Vector4();
  // cena em que o ponto (mundo) cai no quadro da câmera do meio da cena (a 1ª), ou null
  const dentro = (q, p) => { _c.set(p.x, p.y, p.z, 1).applyMatrix4(q.vp); return _c.w > 1e-6 && Math.abs(_c.x / _c.w) <= 1 && Math.abs(_c.y / _c.w) <= 1 && Math.abs(_c.z / _c.w) <= 1; };
  // depuração: PZ_CARGA_TUDO=1 ignora o quadro (lista o que existe no mapa, visto ou não; a cena dada é a 1ª)
  const emQuadro = p => QD.find(q => dentro(q, p)) || (DADOS.tudo ? QD[0] : null);
  const TOMS = DADOS.TOMS || [], CATX = DADOS.CATX || {}, EMPE = new Set(DADOS.EMPE || []), PEDRA = new Set(DADOS.PEDRA || []), ICONE = DADOS.ICONE || {};
  // D10: par [armada, fechada] de constructedobjects_01 por armadilha (TrapDefinition.lua; animacoes.js armadilhaJogo)
  // 22/12: o caixote armado é o 3 (sprite) e o caído é o 2 (closedSprite); Ratoeira 18/19; caixa e gaiola têm também o par virado para o norte
  const TRAP = { caixote: [3, 2], caixa: [4, 5], gaiola: [8, 9], gravetos: [13, 12], laco: [16, 17], ratoeira: [18, 19] }, TRAP_N = { caixa: [7, 6], gaiola: [11, 10] }, TRAP_SPR = new Map();
  [TRAP, TRAP_N].forEach(M => Object.entries(M).forEach(([tp, par]) => par.forEach((n, k) => TRAP_SPR.set('constructedobjects_01_' + n, { tp, k }))));
  // sprite do item da ficha: o do catálogo, ou o próprio id quando é nome de sprite do jogo (movel.<sprite>)
  const sprDe = id => (CATX[id] || {}).sprite || (META[String(id).split('.').pop()] ? String(id).split('.').pop() : null);
  const tipoTrap = id => { const c = CATX[id] || {}, s = sprDe(id); if (s && TRAP_SPR.has(s)) return TRAP_SPR.get(s).tp; const m = (c.malha || id).toLowerCase();
    return /mouse|ratoeira/.test(m) ? 'ratoeira' : /snare|laco/.test(m) ? 'laco' : /cage|gaiola/.test(m) ? 'gaiola' : /stick|graveto/.test(m) ? 'gravetos' : /crate|caixote/.test(m) ? 'caixote' : /trapbox|trap_box|armadilha_caixa/.test(m) ? 'caixa' : null; };
  const kEstado = e => /armad|abert|montad|pront/i.test(e) ? 0 : /fechad|dispar|pegou|captur|presa|com /i.test(e) ? 1 : -1;
  const jaD10 = new Set(), jaJT = new Set();
  // por cena (o objeto muda de lugar e de desenho entre as tomadas): D10 e JANELA TAPADA olham o que está visível nela
  const porCena = (c, q) => { const tom = window.__tomada, T = tom && tom.T != null ? tom.T : null, F = T == null ? null : TOMS.find(x => x.T === T); if (!F) return;
    const visiveis = []; E.scene.traverse(o => { if (vis(o) && !o.isLight) visiveis.push(o); });
    const v0 = { t: c.f0 / 30, k: c.k }, _p = new T3.Vector3();
    // D10: armadilha da ficha com estado
    F.objetos.filter(o => o.estado).forEach(o => { const tp = tipoTrap(o.id), ke = kEstado(String(o.estado)); if (!tp || ke < 0) return; NC.estado++;
      const nomes = e => [TRAP, TRAP_N].filter(M => M[tp]).map(M => 'constructedobjects_01_' + M[tp][e]), quer = nomes(ke), outro = nomes(1 - ke).join('/');
      const ve = l => visiveis.some(x => x.userData && [].concat(l).includes(x.userData.tile) && dentro(q, x.getWorldPosition(_p)));
      const malha = visiveis.find(x => x.userData && x.userData.item && /trap/i.test(x.userData.item) && !naMao(x) && dentro(q, x.getWorldPosition(_p)));
      const k = `${T}|${o.id}`; if (jaD10.has(k) || ve(quer)) return;
      if (ve(nomes(1 - ke))) { jaD10.add(k); add(v0, `DESENHO DO ESTADO ERRADO: ${o.id} na T${T} com estado "${o.estado}" pede ${quer.join('/')} (TrapDefinition.lua); na cena está ${outro}`); }
      else if (malha) { jaD10.add(k); add(v0, `DESENHO DO ESTADO ERRADO: ${o.id} na T${T} com estado "${o.estado}" montado com a malha do item (${malha.userData.item}); o jogo desenha ${quer.join('/')} (malha só solta ou na mão)`); } });
    // O14: barricada da ficha com estado "N tábuas" × desenho do jogo (IsoBarricade.chooseSprite)
    F.objetos.filter(o => o.estado).forEach(o => { const quer = nTab(o.estado); if (!quer || !/barric|t[áa]bua|carpentry_01_/i.test(o.id)) return; NC.estado++;
      const bs = visiveis.map(x => x.userData && x.userData.tile && barrDe(x.userData.tile) && dentro(q, x.getWorldPosition(_p)) ? { n: x.userData.tile, ...barrDe(x.userData.tile) } : null).filter(b => b && b.tabuas);
      const k = `${T}|barr|${o.id}`; if (!bs.length || jaD10.has(k) || bs.some(b => b.tabuas === quer)) return; jaD10.add(k);
      add(v0, `BARRICADA COM DESENHO ERRADO: ${o.id} na T${T} com estado "${o.estado}" pede o desenho de ${quer} tábua(s); na cena está ${bs[0].n} (${bs[0].tabuas} tábua(s))`); });
    // JANELA TAPADA: janela de uso = janela na ficha (objetos) ou no alvo/ação da tomada
    const fichaJ = F.objetos.filter(o => { const sp = sprDe(o.id); return (sp && ehJanela(sp)) || /janela|window/i.test(o.id); });
    const acaoJ = F.acoes.some(a => /janela|window/i.test(a.alvo + ' ' + a.acao)); if (!fichaJ.length && !acaoJ) return;
    const sprs = new Set(fichaJ.map(o => sprDe(o.id)).filter(Boolean)), fam = n => { const md = tiles && tiles.movelDe ? tiles.movelDe(n) : null; return md ? md.chave : n; }, famQ = new Set([...sprs].map(fam));
    const jan = visiveis.filter(x => x.isMesh && x.userData && ehJanela(x.userData.tile || '') && (!famQ.size || famQ.has(fam(x.userData.tile))) && dentro(q, x.getWorldPosition(_p)));
    jan.forEach(j => { const G = raizG(j); if (!G) return; const bj = bordaDe(j, G), BJ = caixaG(j, G); if (!BJ) return; NC.janela++;
      // face da janela: o plano da borda (sprite colado na parede) ou o meio da caixa (sprite em caixa no ladrilho); vão = 30% a 85% do andar
      const lado = bj ? bj.lado : ((BJ.max.x - BJ.min.x) >= (BJ.max.z - BJ.min.z) ? 'N' : 'W'), pl = bj ? bj.l : lado === 'N' ? (BJ.min.z + BJ.max.z) / 2 : (BJ.min.x + BJ.max.x) / 2;
      const a0 = lado === 'N' ? BJ.min.x : BJ.min.z, a1 = lado === 'N' ? BJ.max.x : BJ.max.z, y0 = BJ.min.y + WH * .3, y1 = BJ.min.y + WH * .85;
      visiveis.forEach(o => { if (o === j || !o.isMesh || naMao(o)) return; const u = o.userData || {}, nt = u.tile || '';
        if (nt && (ehParede(nt) || ehJanela(nt) || BARR.test(nt) || /^(floors_|blends_|fixtures_windows_curtains|walls_|fencing_|e_|f_|d_|vegetation_)/.test(nt))) return;
        if (o.isInstancedMesh || o.isSkinnedMesh || o.renderOrder <= -.5) return;
        // sprite do cenário: conta a caixa (tiles.js), não o desenho inteiro projetado atrás dela (BufferGeometry, maior que o objeto)
        if (nt && o.geometry && o.geometry.type === 'BufferGeometry') return;
        // céu, chão e água grandes ficam fora: só o que cabe em 3 ladrilhos
        const B = caixaG(o, G); if (!B || B.isEmpty() || Math.max(B.max.x - B.min.x, B.max.z - B.min.z) > 3 * UN) return; const b0 = lado === 'N' ? B.min.x : B.min.z, b1 = lado === 'N' ? B.max.x : B.max.z, p0 = lado === 'N' ? B.min.z : B.min.x, p1 = lado === 'N' ? B.max.z : B.max.x;
        if (b1 <= a0 + .05 || b0 >= a1 - .05 || B.max.y <= y0 || B.min.y >= y1) return; const d = Math.max(0, p0 - pl, pl - p1) / UN; if (d >= .5) return;
        const nm = nomeDe(o), k = `${T}|${j.uuid}|${nm}`; if (jaJT.has(k)) return; jaJT.add(k);
        add(v0, `JANELA TAPADA: ${nm} a ${f2(d)} da janela ${j.userData.tile} na T${T} (mín 0,5: a janela de uso fica livre)`); }); }); };
  try { for (const c of cenas) { const f = Math.round((c.f0 + c.f1) / 2); await window.__seek(f / 30); if (E.PZ && E.PZ.syncAll) E.PZ.syncAll(); E.scene.updateMatrixWorld(true);
      E.scene.traverse(o => { if (!VISTO.has(o.uuid) && vis(o)) VISTO.set(o.uuid, { o, k: c.k, t: c.f0 / 30 }); });
      const cq = CAMQ(); cq.updateMatrixWorld(true);
      const q = { k: c.k, t: c.f0 / 30, vp: new T3.Matrix4().multiplyMatrices(cq.projectionMatrix, new T3.Matrix4().copy(cq.matrixWorld).invert()) }; QD.push(q);
      porCena(c, q);
      if (KIT && KIT.luzOpcoes && KIT.luzOpcoes() && KIT.luz) { const L = KIT.luz(); if (L && L.PL && L.PL.intensity > 0) PLs.push({ pl: L.PL, k: c.k, t: c.f0 / 30, d: L.PL.distance, cor: L.PL.color.getHexString() }); } } }
  finally { window.__SEMDESENHO = antes; }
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
    RAIZES.forEach(({ rz, n }) => { const L0 = lugar(rz); if (!L0) return; POS.push({ n, pr: L0.pr.uuid, x: L0.x, z: L0.z });
      (rz.userData.pecas3d || []).forEach(nm => POS.push({ n: nm, pr: L0.pr.uuid, x: L0.x, z: L0.z })); });   // bloco 3D inteiro (moveis3d.json): um modelo só faz as peças do móvel (EP65)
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
      else if (rz.userData.vazada || (rz.parent && rz.parent.userData.vazada)) {   // prateleira com vãos (cenarios.js prateleiraVazada, EP63): as peças ficam DENTRO da caixa do jogo, somando o 2º ladrilho
        const G2 = TG[n.replace(/\d+$/, k => +k + 1)], x1 = Math.max(G[3], G2 ? G2[3] + 1 : -9);
        [['x0', G[0] - c[0], G[0]], ['z0', G[2] - c[2], G[2]], ['x1', c[3] - x1, x1], ['topo', c[4] - G[4], G[4]], ['z1', c[5] - G[5], G[5]]].forEach(([nm, sai, g]) => { if (sai > TOL) d.push(`${nm} ${f2(sai)} fora (jogo ${f2(g)})`); }); }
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

  // ---------- ÍCONE NO LUGAR DA MALHA (D12): textura Item_* num plano/sprite da cena cujo item do jogo tem malha no catálogo
  { const ja = new Set(), _p = new T3.Vector3();
    objs.forEach(v => { const o = v.o; if (!(o.isMesh || o.isSprite) || naMao(o)) return;
      [].concat(o.material).forEach(m => { const x = srcDe(m).match(/assets\/items\/(Item_[^/?#]+)\.png/); if (!x) return; NC.item3d++; const ids = ICONE[x[1]]; if (!ids || ja.has(x[1])) return;
        const q = emQuadro(o.getWorldPosition(_p)); if (!q) return; ja.add(x[1]);
        add(q, `ÍCONE NO LUGAR DA MALHA: ${x[1]} desenhado na cena; o catálogo tem a malha do jogo (${ids.slice(0, 3).join(', ')}): malha 3D, nunca ícone no mundo`); }); }); }

  // ---------- OBJETO TOMBADO (O5): item solto que fica em pé no jogo, ou com a pose de chão do jogo (pose_jogo.json, 22/12) × eixo de cima (Y local do grupo do item no mundo)
  { const up = new T3.Vector3(), ja = new Set();
    objs.forEach(v => { const o = v.o, it = o.userData && o.userData.item; if (!it || naMao(o) || o.userData.pendurado) return;   // ferramenta pendurada no painel fica em pé de propósito (cenarios.js pendura, EP63)
      const pe = EMPE.has(String(it).toLowerCase()); if (!pe && !o.userData.poseJogo) return; NC.empe++;
      up.setFromMatrixColumn(o.matrixWorld, 1).normalize(); const ang = Math.acos(Math.max(-1, Math.min(1, up.y))) * 180 / Math.PI; if (ang <= 15 || ja.has(o.uuid)) return;
      const q = emQuadro(o.getWorldPosition(new T3.Vector3())); if (!q) return; ja.add(o.uuid);
      add(q, `OBJETO TOMBADO: ${it} com o eixo de cima a ${Math.round(ang)}° da vertical (máx 15°: ${pe ? 'fica em pé no jogo' : 'pose de chão do jogo, assets/pz/pose_jogo.json'}; giro só no Y; tombado de propósito entra em aceitos com motivo)`); }); }

  // ---------- EMENDA RETA (A2) e MARGEM RETA (A18): grade do piso (InstancedMesh de tiles.js chao) por grupo e andar
  { const GR = new Map(), M = new T3.Matrix4(), P = new T3.Vector3(); let semNome = 0;
    const BN = n => { const x = n.match(/^blends_natural_(\d+)_(\d+)$/); return x ? { set: x[1], fam: Math.floor(+x[2] / 16) * 16, off: +x[2] % 16 } : null; };
    // blend do jogo (cena.js bordasDoChao): base + 1..4 = canto (2 bordas), + 8..15 = beira; base, + 5, + 6, + 7 = o próprio chão
    const LADO_OV = { 1: 'NW', 2: 'SE', 3: 'WS', 4: 'NE', 8: 'N', 9: 'W', 10: 'E', 11: 'S', 12: 'N', 13: 'W', 14: 'E', 15: 'S' };
    const natural = n => /^(blends_natural_|floors_exterior_natural_|e_newgrass|e_newsnow)/.test(n);
    const tipo = n => { const b = BN(n); return b ? b.set + '_' + b.fam : (PALS.get(n) || n.replace(/_\d+$/, '')); };
    const nomeT = n => PALS.get(n) || tipo(n), agua = n => { const b = BN(n); return b ? b.set === '02' : /agua/.test(PALS.get(n) || ''); };
    const areia = n => tipo(n) === '01_0' || /areia/.test(PALS.get(n) || '');
    objs.forEach(v => { const o = v.o; if (!o.isInstancedMesh || !o.parent || !(o.renderOrder <= -.5 && o.renderOrder > -1.5)) return;
      const n = tileDeSrc(srcDe([].concat(o.material)[0])); if (!n) { semNome++; return; }
      const G = o.parent, b = BN(n), ov = !!b && ![0, 5, 6, 7].includes(b.off); if (!GR.has(G.uuid)) GR.set(G.uuid, { G, cel: new Map(), ped: [] }); const cel = GR.get(G.uuid).cel; o.updateMatrix();
      for (let k = 0; k < o.count; k++) { o.getMatrixAt(k, M); P.setFromMatrixPosition(M).applyMatrix4(o.matrix); const i = Math.round(P.x), j = Math.round(P.z), an = Math.round(P.y / WH), ch = i + ',' + j + ',' + an;
        let c = cel.get(ch); if (!c) cel.set(ch, c = { i, j, an, base: [], ov: '' });
        if (ov) c.ov += LADO_OV[b.off] || 'NSEW'; else c.base.push({ n, ro: o.renderOrder, y: P.y }); } });
    // pedra e junco da beira (transição do jogo na margem): malha de pedra do catálogo, detrito d_generic, junco/taboa do jogo
    objs.forEach(v => { const o = v.o, u = o.userData || {}, it = String(u.item || '').toLowerCase(), t = String(u.tile || ''); if (!(PEDRA.has(it) || /^d_generic|reed|cattail|junco/i.test(t))) return;
      const p = o.getWorldPosition(new T3.Vector3()); GR.forEach(g => g.ped.push(noG(g.G, p))); });
    GR.forEach(({ G, cel, ped }) => { const top = c => c.top || (c.top = c.base.slice().sort((a, b) => a.ro - b.ro || a.y - b.y).pop()), L = { A2: new Map(), A18: new Map() };
      const poe = (m, ch, pos, d) => { if (!m.has(ch)) m.set(ch, []); m.get(ch).push({ pos, ...d }); };
      cel.forEach(a => { if (!a.base.length) return;
        [[1, 0, 'E', 'W'], [0, 1, 'S', 'N']].forEach(([di, dj, la, lb]) => { const bb = cel.get((a.i + di) + ',' + (a.j + dj) + ',' + a.an); if (!bb || !bb.base.length) return;
          const na = top(a).n, nb = top(bb).n; if (!natural(na) || !natural(nb) || tipo(na) === tipo(nb)) return;
          const wa = agua(na), wb = agua(nb), ch = (di ? 'x' : 'z') + '|' + (di ? a.i : a.j) + '|' + a.an, pos = di ? a.j : a.i, mx = a.i + di / 2, mz = a.j + dj / 2, d = { x: mx, z: mz, y: top(a).y, par: [nomeT(na), nomeT(nb)] };
          if (wa !== wb) { NC.margem++; const terra = wa ? nb : na; if (areia(terra) || ped.some(p => Math.hypot(p.x - mx, p.z - mz) < .7)) return; poe(L.A18, ch, pos, d); }
          else if (!wa) { NC.borda++; if (a.ov.includes(la) || bb.ov.includes(lb)) return; poe(L.A2, ch, pos, d); } }); });
      const runs = m => { const out = []; m.forEach(l => { l.sort((a, b) => a.pos - b.pos); let r = [l[0]]; for (let k = 1; k <= l.length; k++) { if (k < l.length && l[k].pos === r[r.length - 1].pos + 1) { r.push(l[k]); continue; } if (r.length > 3) out.push(r); if (k < l.length) r = [l[k]]; } }); return out; };
      const xy = e => `(${f2(e.x)}; ${f2(e.z)})`;
      runs(L.A2).forEach(r => { const q = r.map(e => emQuadro(doG(G, e.x, e.y, e.z))).find(Boolean); if (!q) return; const pares = [...new Set(r.map(e => e.par.slice().sort().join(' × ')))].join(', ');
        add(q, `EMENDA RETA: ${r.length} ladrilhos em linha entre ${pares} sem o blend do jogo, de ${xy(r[0])} a ${xy(r[r.length - 1])} (máx 3: blends_natural na borda, cena.js bordasDoChao, ou quebrar a linha)`); });
      runs(L.A18).forEach(r => { const q = r.map(e => emQuadro(doG(G, e.x, e.y, e.z))).find(Boolean); if (!q) return; const terra = [...new Set(r.map(e => e.par.find(x => !/agua/.test(x)) || e.par[1]))].join(', ');
        add(q, `MARGEM RETA: ${r.length} ladrilhos de beira d'água em linha (água × ${terra}) sem areia, junco nem pedra, de ${xy(r[0])} a ${xy(r[r.length - 1])} (máx 3: transição do jogo ou margem quebrada)`); }); });
    if (semNome) INFO.push(`INFO: EMENDA/MARGEM RETA sem o nome do desenho de ${semNome} piso(s) (textura sem src)`); }

  // ---------- CERCA ABERTA (A5): vértices dos trilhos (cerca e porteira) × mourão; parede da casa fecha
  { const GRC = new Map(), vk = (x, z, an) => Math.round(x * 2) + ',' + Math.round(z * 2) + ',' + an, pontas = e => e.lado === 'N' ? [[e.i - .5, e.j - .5], [e.i + .5, e.j - .5]] : [[e.i - .5, e.j - .5], [e.i - .5, e.j + .5]];
    objs.forEach(v => { const o = v.o, n = (o.userData && o.userData.tile) || ''; if (!o.isMesh || o.isInstancedMesh) return; const cerca = /^(fencing_|fixtures_doors_fences)/.test(n); if (!cerca && !ehParede(n)) return;
      const G = raizG(o); if (!G) return; if (!GRC.has(G.uuid)) GRC.set(G.uuid, { G, trilho: new Map(), poste: [], parede: new Set() }); const R = GRC.get(G.uuid), B = caixaG(o, G); if (!B) return;
      if (!cerca) { const e = bordaDe(o, G); if (e) pontas(e).forEach(([x, z]) => R.parede.add(vk(x, z, e.an))); return; }
      if (B.max.x - B.min.x <= .3 && B.max.z - B.min.z <= .3) { R.poste.push({ x: (B.min.x + B.max.x) / 2, z: (B.min.z + B.max.z) / 2, an: Math.round(B.min.y / WH) }); return; }
      const e = bordaDe(o, G); if (!e) return; const k = e.lado + e.i + ',' + e.j + ',' + e.an; if (!R.trilho.has(k)) R.trilho.set(k, { ...e, n, porteira: /^fixtures_doors_fences/.test(n) }); });
    GRC.forEach(({ G, trilho, poste, parede }) => { const V = new Map();
      trilho.forEach(e => pontas(e).forEach(([x, z]) => { const k = vk(x, z, e.an); if (!V.has(k)) V.set(k, { x, z, an: e.an, l: [] }); V.get(k).l.push(e); }));
      V.forEach((vt, k) => { NC.vertice++; const l = vt.l, dirs = new Set(l.map(e => e.lado)), mix = l.some(e => e.porteira) && l.some(e => !e.porteira);
        const tipoV = l.length === 1 ? 'ponta' : mix ? 'batente' : dirs.size > 1 || l.length > 2 ? 'quina' : null; if (!tipoV || parede.has(k)) return;
        if (poste.some(p => p.an === vt.an && Math.abs(p.x - vt.x) <= .1 * UN && Math.abs(p.z - vt.z) <= .1 * UN)) return;
        const q = emQuadro(doG(G, vt.x, vt.an * WH + .3, vt.z)); if (!q) return;
        add(q, `CERCA ABERTA: ${tipoV} de ${[...new Set(l.map(e => e.n))].join(' + ')} em (${f2(vt.x)}; ${f2(vt.z)}) sem mourão (máx 0,1 do vértice: C.mourao, o poste do jogo, em toda ponta, quina e batente)`); }); }); }

  // ---------- VÃO SEM JANELA (A10) e BARRICADA FORA DO VÃO (O14): bordas de vão (paletas jw/jn/pw/pn) × janela e barricada da mesma borda
  { const GV = new Map(), gv = G => { if (!GV.has(G.uuid)) GV.set(G.uuid, { G, vao: new Map(), jan: [], bar: [] }); return GV.get(G.uuid); };
    objs.forEach(v => { const o = v.o, n = (o.userData && o.userData.tile) || ''; if (!n || !o.isMesh || o.isInstancedMesh) return; const vj = VAO_J.has(n), vp = VAO_P.has(n), jn = ehJanela(n), br = BARR.test(n); if (!vj && !vp && !jn && !br) return;
      const G = raizG(o); if (!G) return; const R = gv(G), B = caixaG(o, G); if (!B) return; const e = bordaDe(o, G);
      if ((vj || vp) && e) { const k = e.lado + e.i + ',' + e.j + ',' + e.an; if (!R.vao.has(k)) R.vao.set(k, { ...e, n, janela: vj }); }
      if (jn) R.jan.push({ e, x: (B.min.x + B.max.x) / 2, z: (B.min.z + B.max.z) / 2, an: Math.round(B.min.y / WH), n });
      if (br) R.bar.push({ e, x: (B.min.x + B.max.x) / 2, z: (B.min.z + B.max.z) / 2, an: Math.round(B.min.y / WH), n }); });
    GV.forEach(({ G, vao, jan, bar }) => {
      vao.forEach(e => { if (!e.janela) return; NC.vao++; const mx = e.lado === 'N' ? e.i : e.i - .5, mz = e.lado === 'N' ? e.j - .5 : e.j;
        if (jan.some(w => w.an === e.an && Math.hypot(w.x - mx, w.z - mz) <= .75)) return; const q = emQuadro(doG(G, mx, e.an * WH + WH * .5, mz)); if (!q) return;
        add(q, `VÃO SEM JANELA: ${e.n} na borda ${e.lado} de (${e.i}; ${e.j}) sem o sprite de janela do jogo (moveis.js tipo janela: caixilho + cortina do jogo no vão)`); });
      // 22/12: lado do desenho × lado da parede; e duas pilhas de tábuas no mesmo vão e no mesmo lado (o jogo troca o desenho, não empilha)
      bar.forEach((b, ib) => { const D = barrDe(b.n), q = D && emQuadro(doG(G, b.x, b.an * WH + WH * .5, b.z)); if (!q) return;
        if (b.e && D.lado !== b.e.lado) add(q, `BARRICADA COM DESENHO ERRADO: ${b.n} é da parede ${D.lado} e está na parede ${b.e.lado} em (${f2(b.x)}; ${f2(b.z)}) (IsoBarricade.chooseSprite)`);
        if (bar.slice(ib + 1).some(c => c.an === b.an && Math.hypot(c.x - b.x, c.z - b.z) < .04 && barrDe(c.n) && (barrDe(c.n).tabuas > 0) === (D.tabuas > 0)))
          add(q, `BARRICADA COM DESENHO ERRADO: dois desenhos empilhados em (${f2(b.x)}; ${f2(b.z)}) (o jogo usa um só, o do número de tábuas)`); });
      bar.forEach(b => { NC.barricada++; const lado = b.e ? b.e.lado : null, a = b.e ? b.e.a : null, l = b.e ? b.e.l : null;
        const cand = [...[...vao.values()].map(e => ({ lado: e.lado, a: e.a, l: e.l, an: e.an, n: e.n, borda: 1 })), ...jan.map(w => ({ lado: w.e ? w.e.lado : null, a: w.e ? w.e.a : null, l: w.e ? w.e.l : null, x: w.x, z: w.z, an: w.an, n: w.n }))]
          .filter(c => c.an === b.an).map(c => { let d;
            if (lado && c.lado === lado && c.a != null) { if (Math.abs(c.l - l) > (c.borda ? .35 : .6)) return null; d = Math.abs(c.a - a); }
            else { const cx = c.x ?? (c.lado === 'N' ? c.a : c.l), cz = c.z ?? (c.lado === 'N' ? c.l : c.a); d = Math.hypot(cx - b.x, cz - b.z); if (d > .75) return null; }
            return { ...c, d }; }).filter(c => c && c.d <= 1.5).sort((x, y) => x.d - y.d);
        const ok = cand[0] && cand[0].d / UN <= .05; if (ok) return; const q = emQuadro(doG(G, b.x, b.an * WH + WH * .5, b.z)); if (!q) return;
        add(q, cand[0] ? `BARRICADA FORA DO VÃO: ${b.n} com o centro a ${f2(cand[0].d / UN)} do vão (${cand[0].n}) (máx 0,05: a tábua no meio do vão, sprite do jogo pelo estado)`
          : `BARRICADA FORA DO VÃO: ${b.n} em (${f2(b.x)}; ${f2(b.z)}) sem vão de janela ou porta na borda (a barricada do jogo só vai no vão)`); }); }); }

  // ---------- MÓVEL REPETIDO NO CÔMODO (A11): cômodo = ladrilhos fechados por paredes (flood fill); o mesmo móvel grande 2× no cômodo
  if (tiles && tiles.movelDe) { const GP = new Map(), _p = new T3.Vector3();
    const grande = md => { if (!md || !md.obj || md.obj.tipo !== 'movel') return false; const nm = md.obj.n || '', g = md.obj.g || '';
      if (/night|end table|side table|sink|lamp|light|clock|phone|radio|fan\b|chair|stool|bench|counter|shelf|shelves/i.test(nm)) return false;
      return ['cama', 'eletrodomestico', 'banheiro'].includes(g) || /sofa|couch|wardrobe|dresser|armoire|piano|fireplace|pool table|bookcase|desk/i.test(nm); };
    objs.forEach(v => { const o = v.o, n = (o.userData && o.userData.tile) || ''; if (!n || !ehParede(n) || !o.isMesh) return; const G = raizG(o); if (!G) return; const e = bordaDe(o, G); if (!e) return;
      if (!GP.has(G.uuid)) GP.set(G.uuid, { G, ed: new Set(), bb: {} }); const R = GP.get(G.uuid); R.ed.add(e.lado + e.i + ',' + e.j + ',' + e.an);
      const b = R.bb[e.an] ||= [1e9, 1e9, -1e9, -1e9]; b[0] = Math.min(b[0], e.i); b[1] = Math.min(b[1], e.j); b[2] = Math.max(b[2], e.i); b[3] = Math.max(b[3], e.j); });
    const comodo = (R, an, i0, j0) => { const b = R.bb[an]; if (!b || i0 < b[0] || i0 >= b[2] || j0 < b[1] || j0 >= b[3]) return null; R.cache ||= new Map(); const k0 = i0 + ',' + j0 + ',' + an; if (R.cache.has(k0)) return R.cache.get(k0);
      const vis2 = new Set([i0 + ',' + j0]), fila = [[i0, j0]]; let fora = false;
      while (fila.length && !fora) { const [i, j] = fila.shift();
        for (const [di, dj, ed] of [[0, -1, 'N' + i + ',' + j], [0, 1, 'N' + i + ',' + (j + 1)], [-1, 0, 'W' + i + ',' + j], [1, 0, 'W' + (i + 1) + ',' + j]]) {
          if (R.ed.has(ed + ',' + an)) continue; const I = i + di, J = j + dj, k = I + ',' + J; if (vis2.has(k)) continue;
          if (I < b[0] || I >= b[2] || J < b[1] || J >= b[3] || vis2.size > 900) { fora = true; break; } vis2.add(k); fila.push([I, J]); } }
      const id = fora ? null : [...vis2].sort()[0] + '|' + an; vis2.forEach(k => R.cache.set(k + ',' + an, id)); return id; };
    const POR = new Map();
    RAIZES.forEach(({ rz, n, v }) => { const md = tiles.movelDe(n); if (!grande(md)) return; const G = raizG(rz); if (!G || !GP.has(G.uuid)) return; const R = GP.get(G.uuid);
      const p = noG(G, rz.getWorldPosition(_p)), i = Math.round(p.x), j = Math.round(p.z), an = Math.round(p.y / WH), id = comodo(R, an, i, j); if (!id) return; NC.comodo++;
      const k = G.uuid + '|' + id + '|' + md.chave; if (!POR.has(k)) POR.set(k, { G, md, l: [] }); const L = POR.get(k).l, np = [].concat(md.obj.d[md.dir] || []).length || 1;
      if (!L.some(q => Math.hypot(q.x - p.x, q.z - p.z) <= np)) L.push({ x: p.x, z: p.z, y: p.y, n }); });
    POR.forEach(({ G, md, l }) => { if (l.length < 2) return; const q = l.map(e => emQuadro(doG(G, e.x, e.y + .5, e.z))).find(Boolean); if (!q) return;
      add(q, `MÓVEL REPETIDO NO CÔMODO: ${md.obj.pt || md.obj.n || md.chave} ${l.length}× no mesmo cômodo (${l.map(e => `${e.n} (${f2(e.x)}; ${f2(e.z)})`).join(', ')}): um de cada, com a função do cômodo`); }); }

  INFO.push(`INFO: conferidos (22/12) ${NC.estado} objeto(s) com estado, ${NC.item3d} textura(s) Item_ na cena, ${NC.empe} item(ns) de ficar em pé, ${NC.borda} borda(s) de chão natural, ${NC.margem} borda(s) de beira d'água, ${NC.vertice} vértice(s) de cerca, ${NC.vao} vão(s) de janela, ${NC.janela} janela(s) de uso, ${NC.comodo} móvel(is) grande(s) em cômodo, ${NC.barricada} barricada(s)`);
  INFO.push(`INFO: conferidos ${NC.malha} malha(s) iluminada(s), ${NC.sprite} desenho(s) (maior sobra fora da caixa ${pc(MX.sprite[0])}% em ${MX.sprite[1] || '-'}), ${NC.multi} peça(s) de móvel de 2+ ladrilhos, ${NC.caixa} caixa(s) × tileGeometry, ${NC.fonte} fonte(s) de luz, ${NC.icone} ícone(s)`);
  return { MSK: typeof MSK !== 'undefined' ? MSK : null, OUT, INFO, n: objs.length, cenas: cenas.length, raizes: RAIZES.size };
}, [TG, LJ, MASC, DADOS]);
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
