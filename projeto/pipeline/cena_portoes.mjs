// cena_portoes.mjs — portões de RAIOS E CAIXAS DA CENA (canal/portoes.md §7, linha 4; critérios em canal/regras-de-cena.md).
// Uso, na pasta projeto/:  node pipeline/cena_portoes.mjs NN [t0 t1]   (segundos do vídeo, com a abertura; padrão: o vídeo todo)
// Amostras: em cada tomada o 1º (+2), o meio e o último (−2) quadro, e mais 1 a cada 1 s. O laço roda com window.__SEMDESENHO = true
// (raio e caixa não precisam do desenho). Sprite conta pelo alfa do texel no ponto do raio (material.map.image, cache por textura).
// Mensagens (limite da regra):
//   ASSUNTO TAPADO (C7, D10)          5 raios no personagem (cabeça, peito, quadril, 2 pés): ≥ 4 livres e o rosto sempre; 5 no bicho da ação e no alvo
//                                     com objeto (kit): ≥ 4 livres (70%). Vale parede, teto, cerca, vegetação, móvel, bicho, personagem, instanced, transparente
//   ORDEM DE DESENHO (K2)             raio câmera → cabeça, mãos e pés tapado por desenho de sprite cuja caixa (a base) fica toda atrás do personagem
//   ASSUNTO PEQUENO (C3)              bicho da ação ≥ 8% da altura do quadro; objeto da ficha com o maior lado ≥ 70 px no quadro do meio
//   ALVO CORTADO OU SOB A INTERFACE (C2)  alvo do kit e objetos da ficha: ≥ 95% da caixa no quadro e ≤ 10% sob título ou modal
//   ASSUNTO FORA DO CENTRO (C12)      quadro do meio: centro do grupo personagem + alvo (+ bicho da ação) em x 25–75% e dentro da faixa livre
//   PRIMEIRO PLANO GRANDE (C11)       grade de 12 × 22 raios: o que está a > 1 m à frente do assunto (mais de 30 cm acima do chão) ocupa ≤ 12% do quadro
//   BICHO DE FUNDO CORTADO / BICHO DE FUNDO SOB A INTERFACE (O9)  todo bicho ≥ 7% da altura (fora o da ação): 5–95% dentro = ERRO; > 10% sob título/modal
//   LUGAR VAZIO (D2)                  quadro do meio: ≥ 3 elementos do lugar (catálogo) ≥ 50% visíveis, fora o personagem, o bicho da ação e o alvo
//   ITEM CITADO SEM IMAGEM (D6)       quadro do meio: cada objeto da ficha (tomadas.json) ≥ 50% visível (caixa no quadro × raios livres);
//                                     fala que aponta o item ("esse peixe", "o mesmo peixe"): item ≥ 50% visível no quadro da palavra (e +0,5 s)
//   OBJETO EM DOIS LUGARES (N4/O2)    o mesmo item solto no mesmo lugar numa tomada antes e numa depois de outra com o mesmo tipo na mão a > 5 m, sem "larga"
//   ITEM ESCONDIDO NO MÓVEL (K4)      item dentro/em cima de móvel de sprite: ≥ 80% dos raios livres do desenho do móvel
//   MÓVEL DE SPRITE COM OBJETO (A9)   item apoiado no tampo de móvel de sprite (sem m3d nem a caixa 3D do jogo, userData.caixaJogo) ou marcado sobreSprite
//   OBJETO DENTRO DE OBJETO (O12)     malha de um dentro da do outro > 2 cm (caixa orientada filtra, a paridade do raio mede); parede pela caixa; salvo `dentro`
//   NA ÁGUA (O13)                     pé, objeto pousado ou móvel sobre ladrilho de água (o ponto e ± 0,1 m em água); boia e item na mão ficam fora
//   OBJETO SE MOVEU (O2)              xz de objeto solto anda > 5 cm na tomada sem mão a ≤ 10 cm, sem `anima` declarado
//   PERSONAGEM NA CERCA (A6, A13)     ossos do corpo (+ 10 cm) > 5 cm dentro de cerca ou mourão (__cercas do kit; porteira fora)
//   PLANTA NO PERSONAGEM (A7)         base de vegetação (__plantas do kit) visível dentro da pegada do personagem + 0,2 m
//   BICHO DENTRO DE BICHO (A7)        malha com pele de um > 5 cm dentro da do outro (≥ 3 vértices atrás da casca); caixas dos ossos filtram antes
//   SPRITE VIZINHO IGUAL (A4)         o mesmo desenho (sprite, placa, decalque) em ladrilho vizinho no quadro
//   FUNDAÇÃO EXPOSTA (A15)            raios que acertam parede abaixo do piso > 0,5% do quadro
//   EFEITO FORA DO CATÁLOGO (A17)     Points/Sprite visível no quadro sem uid do catálogo
//   GRAMA DO MOTOR (V7)               algum raio acerta a grama de reserva do motor (userData.gramaMotor)
//   NEBLINA FORA DO JOGO (V8)         cor de scene.fog e do fundo × ColFogNew 0,5/0,5/0,55 (± 0,03)
//   ESCALA FORA DO JOGO (V3)          altura do corpo (malha com a pose, em pé) ÷ altura do andar = 0,60 ± 0,02
//   FORA DO TAMANHO (V10)             maior lado de cada item solto × tamanho do jogo (tamanho_jogo.json / tamanhos.json) × escala do personagem, ± 5%
//   ROUPA FORA DO PADRÃO (P20), ROUPA TROCOU (N5), PERSONAGEM TRANSLÚCIDO (P24)
//   FICHA SOBRE O ASSUNTO (K5)        ficha lateral (data-tela="ficha", − 4 px de folga) sobre a silhueta do personagem, do bicho da ação ou do alvo: máx 0
//   MÓVEL SOBRE O CORPO (K3)          em contato (tom.contato, sentar/deitar): desenho do móvel em contato sobre cabeça, peito, pelve, mãos ou pés: ≥ 95% livres
//   PRIMEIRO PLANO GRANDE (C11)       também: raio da caixa do assunto (personagem, bicho da ação, alvo) que acerta o que está > 1 m à frente dele = ERRO
//   BICHO DE QUINA (O7)               quadro do meio: eixo maior do objeto da ficha a 50°–130° da direção da câmera (o bicho da ação fica no saltos.mjs)
//   SPRITE FLUTUANDO (O1)             desenho sobre móvel: base da caixa × tampo do de baixo, ± 1 cm
//   ITEM NA PAREDE DO RECIPIENTE (O1) item com `dentro`: base no fundo ou no conteúdo ± 1 cm; abaixo da borda, nada fora da caixa do recipiente (> 1 cm)
//   PORTEIRA PELA METADE (A13)        peças de porta/porteira do jogo (moveis.js) que se tocam: fechada com aberta, lados, giro (2°) ou dobradiça (2 cm) diferentes
//   CERCA ERRADA PARA O BICHO (D9)    cercado (região fechada por cerca/porteira/parede) com 2+ espécies; gado fora do arame farpado do jogo
//   BICHO FORA DO CERCADO (O10)       bicho de fazenda fora do cercado da espécie (o da ação, em ação, fora)
//   ZUMBIS IGUAIS (O11)               > 2 zumbis com o mesmo sexo, roupa e cabelo no quadro; pele verde
//   SPRITE PIXELADO (C4)              px da saída por texel: desenho do jogo (sprite e chão) ≤ 5, malha 3D ≤ 2
//   FORA DA FICHA (D13)               personagem sem "S" no quem; ator de outra tomada (pega, larga, bicho, {id, onde}); humanoide sem papel; item igual ao da fala a < 2 m do alvo = AVISO
// Sem o kit (EP ≤ 59, sem window.__tomada/__cercas/__plantas): o portão que depende dele vira INFO e é pulado; os outros rodam.
// Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]); camera.excecao da tomada vale para os de
// enquadramento (ASSUNTO PEQUENO, ALVO CORTADO, ASSUNTO FORA DO CENTRO, BICHO DE FUNDO); `primeiro_plano: motivo`, `dentro` e `anima` da ficha.
// Saída: uma linha por achado (ERRO|AVISO|ACEITO, tempo, mensagem, "— cena N"), "N erro(s)" no fim; exit 1 com ERRO.
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();

const [ep, a0, a1] = process.argv.slice(2); if (!ep) { console.log('uso: node pipeline/cena_portoes.mjs NN [t0 t1]'); process.exit(1); }
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const lerJ = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const MAN = lerJ(`ep${ep}.ep.json`) || {};
let TOM = lerJ(`ep${ep}.tomadas.json`); if (TOM && !Array.isArray(TOM)) TOM = TOM.tomadas || null;
const T0 = Date.now();
const browser = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}),
  args: process.env.PZ_GPU ? ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu', '--enable-gpu-rasterization'] : ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const ERRP = []; page.on('pageerror', e => ERRP.push(String(e).slice(0, 200)));
if (process.env.PZ_TESTE_INIT) await page.addInitScript({ path: path.resolve(process.env.PZ_TESTE_INIT) });
await page.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await page.waitForFunction(() => typeof window.__seek === 'function' && typeof window.__probe === 'function', null, { timeout: 90000 });
await page.evaluate(async () => { if (window.__ready) await window.__ready; await document.fonts.ready; });

// ---------------------------------------------------------------- sonda na página
const INI = await page.evaluate(async ({ TOM }) => {
  const E = await import('./engine.js'), T3 = E.THREE, scene = E.scene, cam = E.cam, S = E.S, PZ = E.PZ, cv = document.querySelector('canvas');
  let WALL_H = 2.4521; try { WALL_H = (await import('./tiles.js')).WALL_H || WALL_H; } catch { }
  // o kit só é importado se o episódio já o carregou (import de tomada.js tem efeito: __SONS, clarão)
  let tamKit = null; if (window.__SONS) { try { tamKit = (await import('./tomada.js')).tamanho; } catch { } }
  const lerJ = u => fetch(u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
  const PAL = await import('./assets/tiles/paletas.js').then(m => m.default).catch(() => null);
  // portas e porteiras de várias peças do jogo (moveis.js, gerado do jogo: d = fechada, ab = aberta; [sprite, i, j] por lado): A13
  const MOVT = await import('./assets/tiles/moveis.js').then(m => m.default).catch(() => null), PORTA = new Map();
  if (MOVT) for (const [kk, v] of Object.entries(MOVT)) { if (!v || v.tipo !== 'porta') continue;
    for (const est of ['d', 'ab']) for (const [lado, L] of Object.entries(v[est] || {})) if (Array.isArray(L)) L.forEach(p => { if (Array.isArray(p)) PORTA.set(p[0], { k: kk, est, lado, n: v.pt || v.n || kk }); }); }
  // tamanho do jogo: o do kit (tamanho_jogo.json + itens de mão), na referência 1,94 → × TAM_K = ESCALA_JOGO ÷ 1,94 (tomada.js). tamanhos.json da Sandbox
  // usa a curva da Sandbox e não entra. Peixe fica fora: o tamanho dele no jogo sai do peso do peixe pescado, não do model script.
  const TAM_K = PZ && PZ.ESCALA_JOGO ? PZ.ESCALA_JOGO / 1.94 : null, PEIXE = /fish|bass|bluegill|perch|crappie|catfish|sunfish|pike|trout|carp|drum|walleye|muskellunge|herring|bream/i;
  const tamJogo = n => (tamKit && TAM_K && !PEIXE.test(n) && tamKit(n)) || null;
  const seen = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const sub = (o, root) => { for (let p = o; p; p = p.parent) if (p === root) return true; return false; };
  const V = (x = 0, y = 0, z = 0) => new T3.Vector3(x, y, z), W = o => o.getWorldPosition(V());
  const visD = el => { let e = el; while (e && e !== document.body) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .08) return false; e = e.parentElement; } return true; };
  const parado = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (+cs.opacity < .98) return false;
    if (cs.transform && cs.transform !== 'none') { const m = cs.transform.match(/matrix\(([^)]+)\)/); if (m) { const v = m[1].split(',').map(Number); if (Math.abs(Math.hypot(v[0], v[1]) - 1) > .01 || Math.abs(Math.hypot(v[2], v[3]) - 1) > .01) return false; } } } return true; };
  // caixas da interface: as mesmas do inspect.mjs (título pela linha de texto + 10/6 px; modais do kit H.modal e telas)
  const MODSEL = '.ui,.aw,.tw,.chip,.pzitem,.mb,.moodle,.stamp,.big,.ins,.panel,[id^="mk"]';
  const dom = sel => [...document.querySelectorAll(sel)].filter(e => visD(e) && parado(e)).map(e => { const b = e.getBoundingClientRect(); return { n: (e.innerText || e.className).trim().replace(/\s+/g, ' ').slice(0, 24), b: [b.left / 1080, b.top / 1920, b.right / 1080, b.bottom / 1920], g: b.width > 1000 && b.height > 1500 }; }).filter(x => !x.g && x.b[2] - x.b[0] > .005 && x.b[3] - x.b[1] > .003);
  const titulos = () => { const L = []; [...document.querySelectorAll('.t1,.t2')].filter(e => visD(e) && parado(e)).forEach(e => { const n = (e.innerText || '').trim().slice(0, 24); if (!n) return;
    const rg = document.createRange(); rg.selectNodeContents(e); [...rg.getClientRects()].filter(r => r.width > 4 && r.height > 4).forEach(r => L.push({ n, b: [(r.left - 10) / 1080, (r.top - 6) / 1920, (r.right + 10) / 1080, (r.bottom + 6) / 1920] })); }); return L; };
  const tela = p => { const v = p.clone().project(cam); return v.z > 1 ? null : [(v.x + 1) / 2, (1 - v.y) / 2]; };
  const caixa = q => { let x0 = 9, y0 = 9, x1 = -9, y1 = -9; for (const p of q) { const s = tela(p); if (!s) continue; x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); } return x1 < x0 ? null : [x0, y0, x1, y1]; };
  // caixa na tela pelos vértices da malha (objeto sem ossos; até ~3000 vértices por malha): a do Box3 3D projetado sobra nas pontas
  const caixaV = o => { if (o.userData && o.userData.anim) { const b3 = caixa3(o); return b3 && caixa(cantos(b3)); } o.updateMatrixWorld(true); let x0 = 9, y0 = 9, x1 = -9, y1 = -9; const p = new T3.Vector3();
    o.traverseVisible(m => { if (!m.isMesh || m.isSkinnedMesh || !m.geometry || !m.geometry.attributes.position) return; const P = m.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 3000));
      for (let i = 0; i < P.count; i += st) { p.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld).project(cam); if (p.z > 1) continue; const sx = (p.x + 1) / 2, sy = (1 - p.y) / 2;
        if (sx < x0) x0 = sx; if (sx > x1) x1 = sx; if (sy < y0) y0 = sy; if (sy > y1) y1 = sy; } });
    if (x1 < x0) { const b3 = caixa3(o); return b3 && caixa(cantos(b3)); } return [x0, y0, x1, y1]; };
  const cantos = b => { const q = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) q.push(new T3.Vector3(x, y, z)); return q; };
  const dentro = b => { const a = (b[2] - b[0]) * (b[3] - b[1]); if (a <= 0) return 0; return Math.max(0, Math.min(b[2], 1) - Math.max(b[0], 0)) * Math.max(0, Math.min(b[3], 1) - Math.max(b[1], 0)) / a; };
  const cobre = (b, L) => { const a = (b[2] - b[0]) * (b[3] - b[1]); let m = 0, n = ''; L.forEach(x => { const c = Math.max(0, Math.min(b[2], x.b[2]) - Math.max(b[0], x.b[0])) * Math.max(0, Math.min(b[3], x.b[3]) - Math.max(b[1], x.b[1])) / (a || 1); if (c > m) { m = c; n = x.n; } }); return [m, n]; };
  // caixa 3D: bicho e esqueleto pelos ossos (+ 8% de carne, como o inspect), o resto pela malha
  const caixa3 = (o, carne = .08) => { const an = o.userData.anim; o.updateMatrixWorld(true); const bb = new T3.Box3();
    if (an && an.order && an.order.length) { an.order.forEach(b => bb.expandByPoint(W(b))); const s = bb.getSize(V()); bb.expandByScalar(Math.max(s.x, s.y, s.z) * carne); } else bb.setFromObject(o);
    return bb.isEmpty() ? null : bb; };
  const presoOsso = o => { for (let p = o.parent; p; p = p.parent) { if (p.isBone) return true; if (S && p === S.g) return true; if ((E.Z || []).some(z => z.g === p)) return true; } return false; };
  const nome = o => { for (let p = o; p; p = p.parent) { const u = p.userData || {}; if (S && p === S.g) return 'personagem'; if (u.tile) return u.tile; if (u.item) return u.item; if (u.maoItem) return u.maoItem;
      if (u.anim) return u.anim.key || 'bicho'; if (u.uid) return u.uid; } const m = o.material, im = m && m.map && m.map.image; return (im && im.src && im.src.split('/').pop().replace(/\.png$/, '')) || o.type; };
  const temUid = o => { for (let p = o; p; p = p.parent) if (p.userData && p.userData.uid) return p.userData.uid; return null; };
  const flag = (o, k) => { for (let p = o; p; p = p.parent) if (p.userData && p.userData[k]) return p.userData[k]; return null; };
  // ladrilhos de C.chao (piso, água, decalque de chão)
  const CHAO = o => (o.isInstancedMesh && o.renderOrder === -1) || !!(o.userData && o.userData.__chao);
  const MIUDO = /tuft|grass|dandelion|nettle|clover|flower|weed|leaves|leaf/i;
  const MOV_FORA = /^(floors|blends|walls|fencing|f_bushes|e_|vegetation|lighting|carpentry_01_(8|9|1[0-5]))/;

  // ---------- alfa do sprite no ponto do raio ----------
  const TEXA = new Map();
  const dados = t => { if (TEXA.has(t)) return TEXA.get(t); let A = null; const im = t && t.image;
    try { if (im && (im.width || im.videoWidth)) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); A = { w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data }; } } catch { A = null; }
    // sem cache só enquanto a imagem não carregou
    if (A || (im && im.width)) TEXA.set(t, A); return A; };
  const matDe = h => { const m = h.object.material; return Array.isArray(m) ? m[(h.face && h.face.materialIndex) || 0] : m; };
  const opaco = h => { const m = matDe(h); if (!m) return false; if (!m.map || !h.uv || (!m.transparent && !(m.alphaTest > 0))) return true;
    const A = dados(m.map); if (!A) return true; const u = h.uv.clone(); m.map.transformUv(u);
    const x = Math.min(A.w - 1, Math.max(0, Math.floor(u.x * A.w))), y = Math.min(A.h - 1, Math.max(0, Math.floor(u.y * A.h)));
    return A.d[(y * A.w + x) * 4 + 3] / 255 >= (m.alphaTest > 0 ? m.alphaTest : .5); };
  // ---------- água: impressão digital dos ladrilhos de água do jogo (paletas: pisos com "agua") ----------
  const AGUA = []; const nomesAgua = PAL ? [...new Set(Object.entries(PAL.pisos || {}).filter(([k, v]) => /agua/i.test(k + ' ' + (v.nome || ''))).flatMap(([, v]) => v.sprites || []))] : [];
  await Promise.all(nomesAgua.map(n => new Promise(res => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
    AGUA.push({ n, w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data }); res(); }; im.onerror = res; im.src = './assets/tiles/' + n + '.png'; })));
  const AGUA_T = new Map();
  const ehAgua = t => { if (!t) return false; if (AGUA_T.has(t)) return AGUA_T.get(t); const A = dados(t); if (!A) return false;
    const ok = AGUA.some(w => { if (w.w !== A.w || w.h !== A.h) return false; const cx = w.w >> 1, cy = w.h - 32; let n = 0;
      for (const [dx, dy] of [[0, 0], [-16, 0], [16, 0], [0, -6], [0, 6], [-30, 0], [30, 0], [-8, -4], [8, 4]]) { const i = ((cy + dy) * w.w + cx + dx) * 4; if (w.d[i + 3] < 250) continue; n++;
        if (Math.abs(w.d[i] - A.d[i]) > 6 || Math.abs(w.d[i + 1] - A.d[i + 1]) > 6 || Math.abs(w.d[i + 2] - A.d[i + 2]) > 6) return false; } return n >= 5; });
    AGUA_T.set(t, ok); return ok; };

  // ---------- raios ----------
  const ray = new T3.Raycaster(), ndc = new T3.Vector2(), DN = new T3.Vector3(0, -1, 0), DIRC = new T3.Vector3();
  let CAND = [], CS = [], FLOORS = [], FR = null;
  const prepara = () => { scene.updateMatrixWorld(true); cam.updateMatrixWorld(); FR = new T3.Frustum().setFromProjectionMatrix(new T3.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    cam.getWorldDirection(DIRC); CAND = []; FLOORS = [];
    scene.traverseVisible(o => { if (!(o.isMesh || o.isSprite) || o.isLine || o.isPoints) return; const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m || m.visible === false || m.colorWrite === false || m.blending === T3.AdditiveBlending || m.isShadowMaterial || (m.transparent && m.opacity < .5)) return;
      // a esfera da pose do quadro (senão o raio usa a da 1ª pose)
      if (o.isSkinnedMesh) o.boundingSphere = null;
      // raio de câmera só vê o que está no frustum
      if (CHAO(o)) { FLOORS.push(o); return; } if (!o.isSprite) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); if (!FR.intersectsObject(o)) return; } CAND.push(o); }); };
  // piso (milhares de instâncias): índice por ladrilho e altura, montado uma vez por malha; o raio testa só as instâncias do ladrilho onde cruza a altura
  const IDX = new WeakMap(), _M = new T3.Matrix4(), _P = new T3.Vector3();
  const indice = m => { let I = IDX.get(m); if (I && I.n === m.count) return I; I = { n: m.count, niveis: new Map() };
    for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, _M); _M.premultiply(m.matrixWorld); _P.setFromMatrixPosition(_M); const y = Math.round(_P.y * 100) / 100;
      if (!I.niveis.has(y)) I.niveis.set(y, new Map()); const G = I.niveis.get(y), k = Math.round(_P.x) + ',' + Math.round(_P.z); if (!G.has(k)) G.set(k, []); G.get(k).push(_M.clone()); }
    IDX.set(m, I); return I; };
  const TMP = new Map();
  const pisoHits = r => { const out = [], o = r.ray.origin, d = r.ray.direction; if (Math.abs(d.y) < 1e-6) return out;
    for (const m of FLOORS) { const I = indice(m); let t = TMP.get(m); if (!t) { t = new T3.Mesh(m.geometry, m.material); t.userData.__chao = true; t.renderOrder = -1; TMP.set(m, t); }
      for (const [y, G] of I.niveis) { const tt = (y - o.y) / d.y; if (tt < 0) continue; const x = o.x + d.x * tt, z = o.z + d.z * tt, cx = Math.round(x), cz = Math.round(z);
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const L = G.get((cx + a) + ',' + (cz + b)); if (!L) continue; for (const M of L) { t.matrixWorld.copy(M); const h = []; t.raycast(r, h); h.forEach(x => out.push({ ...x, object: t })); } } } }
    return out; };
  const acertos = (r, lista) => { const h = r.intersectObjects(lista, false); if (FLOORS.length) h.push(...pisoHits(r)); return h.sort((a, b) => a.distance - b.distance); };
  // 1º acerto opaco no raio câmera → p, antes de p − tol (null = livre; { fora } = p fora do quadro)
  const tiro = (p, excl, tol = .1, lista = CAND) => { const v = p.clone().project(cam); if (v.z > 1 || v.x < -1 || v.x > 1 || v.y < -1 || v.y > 1) return { fora: true };
    ndc.set(v.x, v.y); ray.setFromCamera(ndc, cam); ray.near = 0; ray.far = Math.max(0, ray.ray.origin.distanceTo(p) - tol);
    for (const h of acertos(ray, lista)) { if (excl && excl(h.object)) continue; if (!opaco(h)) continue; return { h }; } return null; };
  const tiroTela = (sx, sy, excl, lista = CAND) => { ndc.set(sx * 2 - 1, 1 - sy * 2); ray.setFromCamera(ndc, cam); ray.near = 0; ray.far = Infinity;
    for (const h of acertos(ray, lista)) { if (excl && excl(h.object)) continue; if (!opaco(h)) continue; return h; } return null; };
  const chaoEm = (x, z, y = 3) => { ray.set(new T3.Vector3(x, y, z), DN); ray.near = 0; ray.far = y + 1; const h = pisoHits(ray).sort((a, b) => a.distance - b.distance)[0]; ray.far = Infinity; return h || null; };
  // o piso do mapa não muda no vídeo: cache por 5 cm
  const AGC = new Map();
  const naAgua = (x, z) => { const k = Math.round(x * 20) + ',' + Math.round(z * 20); if (AGC.has(k)) return AGC.get(k);
    const r = [[0, 0], [.1, 0], [-.1, 0], [0, .1], [0, -.1]].every(([dx, dz]) => { const h = chaoEm(x + dx, z + dz); return h && ehAgua(matDe(h).map); }); AGC.set(k, r); return r; };
  // 5 pontos de uma caixa 3D: centro e ± 30% nos eixos
  const cinco = b => { const c = b.getCenter(V()), s = b.getSize(V()).multiplyScalar(.3); return [c, c.clone().setX(c.x + s.x), c.clone().setX(c.x - s.x), c.clone().setY(c.y + s.y), c.clone().setZ(c.z + s.z)]; };
  // maior = mais perto da câmera
  const prof = p => p.dot(DIRC) * -1;
  const ossosS = () => S && S.pz && S.pz.bones;
  const pS = n => { const B = ossosS(); return B && B[n] ? W(B[n]) : null; };
  // caixa orientada (OBB): de um objeto (geometria no próprio eixo) ou de pontos no eixo de uma raiz
  const obbDeObj = o => { o.updateMatrixWorld(true); const inv = new T3.Matrix4().copy(o.matrixWorld).invert(), bb = new T3.Box3(), m = new T3.Matrix4(), pt = V();
    o.traverseVisible(x => { if (!x.isMesh || !x.geometry) return; if (!x.geometry.boundingBox) x.geometry.computeBoundingBox(); const g = x.geometry.boundingBox; if (g.isEmpty()) return; m.multiplyMatrices(inv, x.matrixWorld);
      for (const a of [g.min.x, g.max.x]) for (const b of [g.min.y, g.max.y]) for (const c of [g.min.z, g.max.z]) bb.expandByPoint(pt.set(a, b, c).applyMatrix4(m)); });
    return bb.isEmpty() ? null : obbDe(bb, o.matrixWorld); };
  const obbDe = (bb, M) => { const e = M.elements, ax = [0, 1, 2].map(i => new T3.Vector3(e[i * 4], e[i * 4 + 1], e[i * 4 + 2])), L = ax.map(a => a.length());
    return { c: bb.getCenter(V()).applyMatrix4(M), u: ax.map((a, i) => a.multiplyScalar(1 / (L[i] || 1))), e: [0, 1, 2].map(i => (bb.max.getComponent(i) - bb.min.getComponent(i)) / 2 * L[i]) }; };
  // SAT: profundidade da interpenetração (≤ 0 = separados)
  const pen3 = (A, B) => { const ax = [...A.u, ...B.u]; for (const a of A.u) for (const b of B.u) { const c = V().crossVectors(a, b); if (c.lengthSq() > 1e-8) ax.push(c.normalize()); }
    const T = V().subVectors(B.c, A.c); let m = Infinity; for (const L of ax) { const rA = A.e.reduce((s, e, i) => s + e * Math.abs(A.u[i].dot(L)), 0), rB = B.e.reduce((s, e, i) => s + e * Math.abs(B.u[i].dot(L)), 0);
      const o = rA + rB - Math.abs(T.dot(L)); if (o < m) m = o; if (m <= 0) return m; } return m; };
  // base no chão (21/12, EP60 T7–T8: peixe da fileira por baixo do cesto passava com 0,4 cm de profundidade pela malha): a sombra xz da caixa
  // orientada (casco dos 8 cantos) e a parte da base de um que cai dentro da do outro (recorte de polígonos convexos)
  const baseXZ = O => { const P = []; for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) for (const s3 of [-1, 1]) { const q = O.c.clone().addScaledVector(O.u[0], O.e[0] * s1).addScaledVector(O.u[1], O.e[1] * s2).addScaledVector(O.u[2], O.e[2] * s3); P.push([q.x, q.z, q.y]); }
    const y0 = Math.min(...P.map(p => p[2])), y1 = Math.max(...P.map(p => p[2])), Q = P.map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
    for (const q of Q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of Q.slice().reverse()) { while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
    return { P: lo.slice(0, -1).concat(hi.slice(0, -1)), y0, y1 }; };
  const areaP = P => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; };
  const recorta = (P, Q) => { let out = P; for (let i = 0; i < Q.length && out.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], ent = out, lado = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); out = [];
    for (let j = 0; j < ent.length; j++) { const p = ent[j], q = ent[(j + 1) % ent.length], lp = lado(p), lq = lado(q); if (lp >= 0) out.push(p); if ((lp >= 0) !== (lq >= 0)) { const t = lp / (lp - lq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } } return out; };
  // objeto baixo enfiado por baixo de um alto (peixe sob o cesto): o alto tem ≥ 15 cm e ≥ 3× a altura do baixo, o baixo fica inteiro na faixa de
  // altura do alto (≥ 80%) e devolve a fração da base do baixo dentro da do alto (pilha — um em cima do outro — e pedras lado a lado não contam)
  const baseDentro = (A, B) => { let a = baseXZ(A), b = baseXZ(B); if (a.y1 - a.y0 > b.y1 - b.y0) [a, b] = [b, a]; const ha = a.y1 - a.y0, hb = b.y1 - b.y0, yv = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
    if (hb < .15 || hb < 3 * ha || yv < .8 * ha) return 0; const m = areaP(a.P); return m > 1e-6 ? areaP(recorta(a.P, b.P)) / m : 0; };
  // caixa xz orientada dos ossos no eixo da raiz (sem carne: só cruza quando o corpo de verdade cruza)
  const obb2 = (root, ossos) => { root.updateMatrixWorld(true); const inv = new T3.Matrix4().copy(root.matrixWorld).invert(), bb = new T3.Box3(); ossos.forEach(b => bb.expandByPoint(W(b).applyMatrix4(inv)));
    if (bb.isEmpty()) return null; const o = obbDe(bb, root.matrixWorld); const y = new T3.Box3(); ossos.forEach(b => y.expandByPoint(W(b))); o.y0 = y.min.y; o.y1 = y.max.y; return o; };
  // osso de um dentro da caixa (− 5 cm) do outro: só aí o corpo cruza de verdade (a caixa dos ossos tem vão entre as pernas e no pescoço)
  const ossoDentro = (A, ossos) => ossos.some(b => { const d = W(b).sub(A.c); return A.u.every((u, i) => Math.abs(d.dot(u)) < A.e[i] - (i === 1 ? 0 : .05)); });
  // profundidade real de A dentro de B pela malha: vértice de A dentro de B (paridade do raio, faces dos dois lados) → menor distância até a casca de B
  const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(d => new T3.Vector3(...d)), rayM = new T3.Raycaster();
  const penMalha = (A, B) => { const mB = []; B.traverseVisible(m => { if (m.isMesh && !m.isSkinnedMesh) mB.push(m); }); if (!mB.length) return 0; const sides = new Map();
    mB.forEach(m => [].concat(m.material).forEach(mt => { if (mt && !sides.has(mt)) { sides.set(mt, mt.side); mt.side = T3.DoubleSide; } }));
    const bb = new T3.Box3().setFromObject(B), p = new T3.Vector3(); let pen = 0;
    try { A.traverseVisible(m => { if (!m.isMesh || m.isSkinnedMesh || !m.geometry || !m.geometry.attributes.position) return; const P = m.geometry.attributes.position, st = Math.max(1, Math.floor(P.count / 300));
      for (let i = 0; i < P.count; i += st) { p.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); if (!bb.containsPoint(p)) continue; rayM.set(p, DIRS[0]); rayM.far = Infinity;
        if (rayM.intersectObjects(mB, false).length % 2 === 0) continue; let d = Infinity; for (const D of DIRS) { rayM.set(p, D); const h = rayM.intersectObjects(mB, false)[0]; if (h && h.distance < d) d = h.distance; }
        if (d < Infinity && d > pen) pen = d; } }); } finally { sides.forEach((v, mt) => { mt.side = v; }); }
    return pen; };
  // profundidade pela malha com pele: vértice de B atrás da casca de A (normal do vértice mais perto de A, a ≤ 15 cm), ≥ 3 vértices
  const nuvem = (root, max) => { const P = [], N = [], v = new T3.Vector3(), w = new T3.Vector3(), n = new T3.Vector3();
    root.traverseVisible(m => { if (!m.isSkinnedMesh || !m.geometry.attributes.position) return; const A = m.geometry.attributes.position, AN = m.geometry.attributes.normal, st = Math.max(1, Math.ceil(A.count / max));
      for (let i = 0; i < A.count; i += st) { v.fromBufferAttribute(A, i); if (AN) { n.fromBufferAttribute(AN, i); w.copy(v).addScaledVector(n, .01); m.applyBoneTransform(i, w); w.applyMatrix4(m.matrixWorld); }
        m.applyBoneTransform(i, v); v.applyMatrix4(m.matrixWorld); P.push(v.clone()); N.push(AN ? w.sub(v).normalize().clone() : null); } }); return { P, N }; };
  const penPele = (A, B) => { const a = nuvem(A, 2500), b = nuvem(B, 400); if (!a.P.length || !b.P.length) return null; let n = 0, m = 0;
    for (const p of b.P) { let d2 = Infinity, j = -1; for (let i = 0; i < a.P.length; i++) { const d = a.P[i].distanceToSquared(p); if (d < d2) { d2 = d; j = i; } }
      if (d2 > .0225 || !a.N[j]) continue; const fundo = -p.clone().sub(a.P[j]).dot(a.N[j]); if (fundo > .05) { n++; if (fundo > m) m = fundo; } } return n >= 3 ? m : 0; };
  const pen2 = (A, B) => { if (Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0) <= .05) return 0; const f = u => V(u.x, 0, u.z).normalize(), ax = [...A.u, ...B.u].map(f).filter(u => u.lengthSq() > .5);
    const T = V().subVectors(B.c, A.c).setY(0); let m = Infinity; for (const L of ax) { const r = X => X.e.reduce((s, e, i) => s + e * Math.abs(V(X.u[i].x, 0, X.u[i].z).dot(L)), 0); const o = r(A) + r(B) - Math.abs(T.dot(L)); if (o < m) m = o; if (m <= 0) return m; } return m; };
  // maior lado no próprio eixo (como o saltos.mjs mede o item da mão)
  const tamI = c => { const o = obbDeObj(c); return o ? 2 * Math.max(...o.e) : 0; };
  // objetos da ficha (ids do catálogo) → instâncias na cena
  const instancias = id => { const nm = id.includes('.') ? id.slice(id.indexOf('.') + 1) : id, L = []; const raizItem = o => !(o.parent && flag(o.parent, 'item'));
    scene.traverse(o => { const u = o.userData || {}; if ((u.item === nm && raizItem(o)) || (u.maoItem === nm) || (u.anim && u.anim.key === nm) || (u.tile === nm && !(o.parent && o.parent.userData && o.parent.userData.tile === nm))) L.push(o); });
    if (!L.length && /^movel\./.test(id)) { const raiz = nm.replace(/_\d+$/, ''); scene.traverse(o => { const t = o.userData && o.userData.tile; if (t && t.replace(/_\d+$/, '') === raiz && !(o.parent && o.parent.userData && o.parent.userData.tile === t)) L.push(o); }); }
    return L.filter(o => !(o.userData.maoItem && L.some(x => x !== o && sub(x, o)))); };
  const visivel = (o, excl) => { if (!seen(o)) return { f: 0, d: 0, box: null }; const b3 = caixa3(o); if (!b3) return { f: 0, d: 0, box: null }; const box = caixaV(o); if (!box) return { f: 0, d: 0, box: null };
    const di = dentro(box); if (di < .05) return { f: 0, d: di, box }; let ok = 0, n = 0; for (const p of cinco(b3)) { const r = tiro(p, x => sub(x, o) || (excl && excl(x))); if (r && r.fora) continue; n++; if (!r) ok++; }
    return { f: di * (n ? ok / n : 0), d: di, box, ok, n }; };
  const DECT = k => (TOM || []).find(t => t.T === k) || (TOM || [])[k] || {};
  const temNaFicha = (k, campo, n) => { const v = DECT(k)[campo]; if (!v) return false; return [].concat(v).some(x => String(x).includes(n) || String(n).includes(String(x).replace(/^[a-z]+\./, ''))); };

  // ---------- uma amostra ----------
  window.__g4 = (k, tipo) => { const A = [], add = (m, v) => A.push({ m, v }); if (cv.style.visibility === 'hidden') return { A, oculto: true };
    // ficha/receita lateral (data-tela="ficha", K5) entra na interface junto dos títulos e modais
    prepara(); const tom = window.__tomada || null, TIT = titulos(), MOD = dom(MODSEL), FICHAD = dom('[data-tela="ficha"]'), HUD = [...TIT, ...MOD, ...FICHAD], out ={ A, tom: !!tom, cercas: Array.isArray(window.__cercas), plantas: Array.isArray(window.__plantas) };
    // CS: sem o personagem (o raio nem testa a malha com pele)
    const Sv = S && S.g && S.g.visible && seen(S.g) && ossosS(), SS = new Set(); if (Sv) S.g.traverse(x => SS.add(x)); const doS = x => SS.has(x); CS = CAND.filter(o => !SS.has(o));
    const bichos = []; scene.traverseVisible(o => { if (o.userData && o.userData.anim && o !== (S && S.g)) bichos.push(o); });
    const bichoAcao = tom && tom.bicho_acao ? scene.getObjectByProperty('uuid', tom.bicho_acao) : null;
    let alvoObj = null, alvoP = null; if (tom && tom.alvo) { if (tom.alvo.uuid) alvoObj = scene.getObjectByProperty('uuid', tom.alvo.uuid); if (tom.alvo.ponto) alvoP = new T3.Vector3(...tom.alvo.ponto); }
    const pelve = Sv ? pS('Bip01_Pelvis') : null;
    const meio = tipo === 'meio';
    // gancho de perto (C9, EP ≥ 70): na T0 e na volta ao 1º quadro (última tomada) o problema enche o quadro: sprite até 6,6 px por texel e 1 elemento do lugar bastam
    const epn = +(/ep(\d+)\.html/.exec(location.pathname) || [])[1], perto = epn >= 70 && epn < 90 && (k === 0 || k === (window.__CUTS || []).length - 1), MINL = perto ? 1 : 3, MAXPX = perto ? (epn >= 73 ? 9 : 6.6) : 5, MAX3D = perto && epn >= 73 ? 3.2 : 2; /* T26: gancho do EP73 em diante mais perto (pedido de 29/12) */
    const G = (nm, fn) => { const t0 = performance.now(); try { fn(); } catch (e) { add(`PORTÃO NÃO RODOU (${nm}): ${String(e).slice(0, 120)}`); } const P = window.__g4perf = window.__g4perf || {}; P[nm] = (P[nm] || 0) + performance.now() - t0; };

    // C7 + K2: personagem (5 raios; rosto sempre) e mãos (só ordem de desenho)
    if (Sv) G('ASSUNTO TAPADO', () => { const B = ossosS(), head = pS('Bip01_Head').add(V(0, .08, 0)), pts = [['rosto', head], ['peito', pS(B.Bip01_Spine1 ? 'Bip01_Spine1' : 'Bip01_Spine')], ['quadril', pelve],
        ['pé E', pS(B.Bip01_L_Foot ? 'Bip01_L_Foot' : 'Bip01_L_Toe0')], ['pé D', pS(B.Bip01_R_Foot ? 'Bip01_R_Foot' : 'Bip01_R_Toe0')]];
      const maos = [['mão E', pS('Bip01_L_Hand')], ['mão D', pS('Bip01_R_Hand')]].filter(x => x[1]);
      let livres = 0, n = 0, rosto = true; const quem = new Map(), ordem = new Map();
      for (const [nm, p] of [...pts, ...maos]) { if (!p) continue; const r = tiro(p, doS, .1, CS); const corpo = !nm.startsWith('mão');
        if (r && r.fora) { if (corpo) { n++; livres++; } continue; } if (corpo) n++;
        if (!r) { if (corpo) livres++; continue; } const o = r.h.object, on = nome(o); if (corpo) { quem.set(on, (quem.get(on) || []).concat(nm)); if (nm === 'rosto') rosto = false; }
        // K2: a base do desenho (a caixa do móvel; o desenho deitado no chão é filho dela) fica toda atrás do personagem
        if (!o.isInstancedMesh && o.userData && o.userData.tile) { const dono = o.parent && o.parent.isMesh && o.parent.userData && o.parent.userData.tile === o.userData.tile ? o.parent : o;
          if (dono.geometry) { if (!dono.geometry.boundingBox) dono.geometry.computeBoundingBox(); const bb = dono.geometry.boundingBox.clone().applyMatrix4(dono.matrixWorld);
            if (bb.max.x + bb.max.z < pelve.x + pelve.z - .1) ordem.set(dono.userData.tile, (ordem.get(dono.userData.tile) || []).concat(nm)); } } }
      if (n && (!rosto || livres < 4)) add(`ASSUNTO TAPADO: personagem com ${livres}/${n} pontos livres${rosto ? '' : ', rosto tapado'} (mín 4 e o rosto) — por ${[...quem].map(([o, l]) => o + ' (' + l.join(', ') + ')').join('; ')}`, livres);
      ordem.forEach((l, t) => add(`ORDEM DE DESENHO: ${t} (base atrás do personagem) desenhado por cima de ${l.join(', ')}`)); });
    // C7: bicho da ação e alvo com objeto (5 raios na caixa; ≥ 4 livres = 70%)
    if (tom) G('ASSUNTO TAPADO', () => { for (const [rot, o] of [['bicho da ação', bichoAcao], ['alvo', alvoObj]]) { if (!o || !seen(o)) continue; const b3 = caixa3(o); if (!b3) continue;
      let livres = 0, n = 0; const quem = new Set(); for (const p of cinco(b3)) { const r = tiro(p, x => sub(x, o)); if (r && r.fora) continue; n++; if (!r) livres++; else quem.add(nome(r.h.object)); }
      if (n >= 3 && livres / n < .7) add(`ASSUNTO TAPADO: ${rot} ${nome(o)} com ${livres}/${n} pontos livres (mín 70%) — por ${[...quem].join(', ')}`, livres); } });

    // C3: bicho da ação ≥ 8% da altura; objeto da ficha ≥ 70 px no quadro do meio
    if (bichoAcao && seen(bichoAcao)) G('ASSUNTO PEQUENO', () => { const b3 = caixa3(bichoAcao), box = b3 && caixa(cantos(b3)); if (box && dentro(box) > .3 && box[3] - box[1] < .08) add(`ASSUNTO PEQUENO: bicho da ação ${nome(bichoAcao)} com ${Math.round((box[3] - box[1]) * 100)}% da altura do quadro (mín 8%)`); });
    const objFicha = (DECT(k).objetos || []).filter(x => typeof x === 'string' && x.trim());
    // C2: alvo e objetos da ficha inteiros no quadro e fora da interface
    if (tom) G('ALVO CORTADO OU SOB A INTERFACE', () => { const testa = (rot, box) => { if (!box) return; const di = dentro(box); if (di > .05 && di < .95) add(`ALVO CORTADO OU SOB A INTERFACE: ${rot} ${Math.round(di * 100)}% dentro do quadro (mín 95%)`, di);
        const [c, n] = cobre(box, HUD); if (c > .1) add(`ALVO CORTADO OU SOB A INTERFACE: ${rot} ${Math.round(c * 100)}% sob "${n}" (máx 10%)`, c); };
      if (alvoObj && seen(alvoObj)) testa('alvo ' + nome(alvoObj), caixaV(alvoObj));
      else if (alvoP) { const s = tela(alvoP); if (s && (s[0] < 0 || s[0] > 1 || s[1] < 0 || s[1] > 1)) add('ALVO CORTADO OU SOB A INTERFACE: ponto do alvo fora do quadro'); else if (s) { const h = HUD.find(x => s[0] > x.b[0] && s[0] < x.b[2] && s[1] > x.b[1] && s[1] < x.b[3]); if (h) add(`ALVO CORTADO OU SOB A INTERFACE: ponto do alvo sob "${h.n}"`); } }
      for (const id of objFicha) { let best = null; for (const o of instancias(id)) { if (!seen(o)) continue; const box = caixaV(o); if (!box) continue; const di = dentro(box); if (!best || di > best.di) best = { di, box }; }
        if (best && best.di > .05) testa(id, best.box); } });
    // D6 e C3 (objeto): quadro do meio
    if (meio && objFicha.length) G('ITEM CITADO SEM IMAGEM', () => { for (const id of objFicha) { const L = instancias(id); if (!L.length) { add(`ITEM CITADO SEM IMAGEM: ${id} não achado na cena (quadro do meio)`); continue; }
      let best = null; for (const o of L) { const r = visivel(o, Sv && sub(o, S.g) ? doS : null); if (!best || r.f > best.f) best = { ...r, o }; }
      if (best.f < .5) add(`ITEM CITADO SEM IMAGEM: ${id} ${Math.round(best.f * 100)}% visível no quadro do meio (mín 50%)`, best.f);
      else if (best.box) { const px = Math.max((best.box[2] - best.box[0]) * 1080, (best.box[3] - best.box[1]) * 1920); if (px < 70) add(`ASSUNTO PEQUENO: ${id} com ${Math.round(px)} px no maior lado (mín 70 px)`, px); } } });

    // C12: centro do grupo no quadro do meio
    // 21/12: também na entrada (1º quadro): assunto que entra pela borda some do centro
    if ((meio || tipo === 'primeiro') && Sv) G('ASSUNTO FORA DO CENTRO', () => { const pr = window.__probe && window.__probe().S; if (!pr || !pr.box) return; let [x0, y0, x1, y1] = pr.box; const une = b => { if (!b) return; x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]); };
      for (const o of [alvoObj, bichoAcao]) if (o && seen(o)) une(caixaV(o));
      if (alvoP && !alvoObj) { const s = tela(alvoP); if (s) une([s[0], s[1], s[0], s[1]]); }
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, top = TIT.length ? Math.max(...TIT.map(t => t.b[3])) : 190 / 1920, bot = 1285 / 1920;
      if (cx < .25 || cx > .75) add(`ASSUNTO FORA DO CENTRO: centro do grupo em x ${Math.round(cx * 100)}%${meio ? '' : ' na entrada da tomada'} (25–75%)`, cx);
      if (cy < top || cy > bot) add(`ASSUNTO FORA DO CENTRO: centro do grupo em y ${Math.round(cy * 1920)} px, fora da faixa livre (${Math.round(top * 1920)}–1285 px)`, cy); });

    // grade de raios: primeiro plano (C11), grama do motor (V7), fundação (A15)
    G('grade', () => { const NX = 12, NY = 22; let n = 0, pp = 0, gr = 0, fu = 0; const ppN = new Map(); const dS = pelve ? prof(pelve) : null;
      for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const h = tiroTela((i + .5) / NX, (j + .5) / NY, null, CS); n++; if (!h) continue; const o = h.object;
        if (flag(o, 'gramaMotor')) gr++;
        const t = (o.userData && o.userData.tile) || (o.parent && o.parent.userData && o.parent.userData.tile) || ''; if (/^walls_/.test(t) && h.point.y < -.03) fu++;
        if (dS != null && !CHAO(o) && !flag(o, 'gramaMotor') && h.point.y > .3 && prof(h.point) > dS + 1) { pp++; const nm = nome(o); ppN.set(nm, (ppN.get(nm) || 0) + 1); } }
      if (pp / n > .12) add(`PRIMEIRO PLANO GRANDE: ${Math.round(pp / n * 100)}% do quadro a mais de 1 m à frente do assunto (máx 12%) — ${[...ppN].sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]).join(', ')}`, pp / n);
      if (gr) add(`GRAMA DO MOTOR: ${(gr / n * 100).toFixed(1)}% do quadro é a grama de reserva do motor (máx 0)`, gr / n);
      if (fu / n > .005) add(`FUNDAÇÃO EXPOSTA: ${(fu / n * 100).toFixed(1)}% do quadro é parede abaixo do piso (máx 0,5%)`, fu / n); });

    // O9: bicho de fundo (todo bicho ≥ 7% da altura, fora o da ação; sem kit, fora o que está a ≤ 3 m dele, que o inspect trata como alvo)
    G('BICHO DE FUNDO', () => { for (const o of bichos) { if (o === bichoAcao) continue; const b3 = caixa3(o), box = b3 && caixa(cantos(b3)); if (!box || box[3] - box[1] < .07) continue;
      if (!tom && pelve) { const c = b3.getCenter(V()); if (Math.hypot(c.x - pelve.x, c.z - pelve.z) <= 3) continue; } const di = dentro(box), nm = nome(o);
      if (di > .05 && di < .95) add(`BICHO DE FUNDO CORTADO: ${nm} ${Math.round(di * 100)}% dentro do quadro (inteiro dentro ou inteiro fora)`, di);
      if (di > .05) { const [c, n] = cobre(box, HUD); if (c > .1) add(`BICHO DE FUNDO SOB A INTERFACE: ${nm} ${Math.round(c * 100)}% sob "${n}" (máx 10%)`, c); } } });

    // D2: lugar vazio (quadro do meio)
    if (meio) G('LUGAR VAZIO', () => { const ex = new Set([bichoAcao, alvoObj].filter(Boolean)); const els = new Map();
      scene.traverseVisible(o => { if (!(o.isMesh || o.isSprite) || CHAO(o) || doS(o)) return; let r = null; for (let p = o; p && p !== scene; p = p.parent) { const u = p.userData || {}; if (u.anim || u.item || u.uid || u.tile || u.maoItem) r = p; }
        if (!r || presoOsso(r) || [...ex].some(e => sub(r, e) || sub(e, r))) return; const t = r.userData.tile || ''; if (/^(floors|blends|walls|fencing|roofs|fixtures_doors_fences)/.test(t)) return; els.set(r.uuid, r); });
      const cand = []; els.forEach(r => { const b3 = caixa3(r), box = b3 && caixa(cantos(b3)); if (!box || dentro(box) < .5) return; if (Math.max((box[2] - box[0]) * 1080, (box[3] - box[1]) * 1920) < 12) return; cand.push({ r, b3, d: Math.hypot((box[0] + box[2]) / 2 - .5, (box[1] + box[3]) / 2 - .5) }); });
      cand.sort((a, b) => a.d - b.d); const ok = []; for (const c of cand) { let l = 0, n = 0; for (const p of cinco(c.b3)) { const r = tiro(p, x => sub(x, c.r)); if (r && r.fora) continue; n++; if (!r) l++; } if (n && l / n >= .5) ok.push(nome(c.r)); if (ok.length >= MINL) break; }
      if (ok.length < MINL) add(`LUGAR VAZIO: ${ok.length} elemento(s) do lugar visível(is) no quadro do meio (mín ${MINL})${ok.length ? ': ' + ok.join(', ') : ''}`, ok.length); });

    // itens soltos no quadro (base para O12, O13, V10, A9, K4, O2)
    const itens = []; scene.traverseVisible(o => { const u = o.userData || {}; if (!u.item || flag(o.parent, 'item') || presoOsso(o) || doS(o)) return; o.updateMatrixWorld(true); const bb = new T3.Box3().setFromObject(o); if (bb.isEmpty() || !FR.intersectsBox(bb)) return; itens.push({ o, n: u.item, bb }); });
    const moveis = []; scene.traverseVisible(o => { const u = o.userData || {}; if (!o.isMesh || !u.tile || typeof u.h !== 'number' || MOV_FORA.test(u.tile) || o.isInstancedMesh) return; if (o.parent && o.parent.userData && o.parent.userData.tile === u.tile) return;
      const bb = new T3.Box3().setFromObject(o); if (o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); } moveis.push({ o, n: u.tile, bb, top: o.getWorldPosition(V()).y + u.h }); });
    // O12: objeto dentro de objeto (e de parede)
    G('OBJETO DENTRO DE OBJETO', () => { const L = itens.filter(x => !MIUDO.test(x.n)).map(x => ({ ...x, obb: obbDeObj(x.o) })).filter(x => x.obb);
      const paredes = []; scene.traverseVisible(o => { if (o.isMesh && !o.isInstancedMesh && /^walls_/.test((o.userData && o.userData.tile) || '') && !(o.parent && o.parent.userData && o.parent.userData.tile)) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if (FR.intersectsBox(bb)) paredes.push({ o, n: o.userData.tile, bb, obb: obbDe(o.geometry.boundingBox, o.matrixWorld) }); } });
      const dec = (a, b) => flag(a.o, 'dentro') || flag(b.o, 'dentro') || temNaFicha(k, 'dentro', a.n) || temNaFicha(k, 'dentro', b.n);
      for (let i = 0; i < L.length; i++) { for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (!a.bb.intersectsBox(b.bb) || pen3(a.obb, b.obb) <= .005 || dec(a, b)) continue; const p = Math.max(penMalha(a.o, b.o), penMalha(b.o, a.o));
          if (p > .02) { add(`OBJETO DENTRO DE OBJETO: ${a.n} × ${b.n} (${Math.round(p * 100)} cm; máx 2 cm sem "dentro" declarado)`, p); continue; }
          const fb = baseDentro(a.obb, b.obb); if (fb >= .2) add(`OBJETO DENTRO DE OBJETO: ${a.n} × ${b.n} (${Math.round(fb * 100)}% da base do baixo por baixo do alto; máx 20% sem "dentro" declarado: lado a lado, nunca enfiado por baixo)`, fb); }
        for (const w of paredes) { if (!L[i].bb.intersectsBox(w.bb)) continue; const p = pen3(L[i].obb, w.obb); if (p > .02 && !dec(L[i], w)) add(`OBJETO DENTRO DE OBJETO: ${L[i].n} × parede ${w.n} (${Math.round(p * 100)} cm; máx 2 cm)`, p); } } });
    // O13: na água (item pousado, móvel do mapa, pé do personagem, bicho)
    if (AGUA.length) G('NA ÁGUA', () => { const vistos = new Set();
      for (const x of itens) { if (flag(x.o, 'semApoio') || vistos.has(x.n)) continue; const c = x.bb.getCenter(V()); if (x.bb.min.y > .3) continue; if (naAgua(c.x, c.z)) { vistos.add(x.n); add(`NA ÁGUA: ${x.n} pousado sobre ladrilho de água`); } }
      for (const m of moveis) { const c = m.bb.getCenter(V()); if (FR.intersectsBox(m.bb) && naAgua(c.x, c.z)) add(`NA ÁGUA: móvel ${m.n} sobre ladrilho de água`); }
      if (Sv) for (const n of ['Bip01_L_Foot', 'Bip01_R_Foot']) { const p = pS(n); if (p && p.y < .25 && naAgua(p.x, p.z)) { add('NA ÁGUA: pé do personagem sobre ladrilho de água'); break; } }
      for (const o of bichos) { const b3 = caixa3(o, 0); if (!b3 || !FR.intersectsBox(b3)) continue; const c = b3.getCenter(V()); if (naAgua(c.x, c.z)) add(`NA ÁGUA: ${nome(o)} sobre ladrilho de água`); } });
    else add('INFO: sem impressão digital da água (assets/tiles/paletas.js): NA ÁGUA pulado');
    // V10: fora do tamanho (relativo à escala do personagem: a tabela é medida com o personagem em escala 1)
    if (tamKit && TAM_K) G('FORA DO TAMANHO', () => { const vistos = new Set(); for (const x of itens) { if (vistos.has(x.n)) continue; const t = tamJogo(x.n); if (!t) continue; vistos.add(x.n);
      // tamanho de verdade declarado pelo kit (TAM_REAL, mundoDoJogo com real: true, EP63): cobra esse, com a mesma folga
      let real = 0; for (let p = x.o; p && !real; p = p.parent) real = (p.userData && p.userData.tamReal) || 0;
      const m = tamI(x.o), alvo = real || t * TAM_K; if (m > 0 && Math.abs(m / alvo - 1) > .05) add(`FORA DO TAMANHO: ${x.n} maior lado ${m.toFixed(3)} m, jogo ${alvo.toFixed(3)} m (tamanho_jogo ${t} × TAM_K ${TAM_K.toFixed(3)}; ± 5%)`, Math.abs(m / alvo - 1)); } });
    else add('INFO: sem o kit (tamanho() e PZ.ESCALA_JOGO): FORA DO TAMANHO pulado');
    // A9 e K4: item no tampo / dentro de móvel de sprite
    G('MÓVEL DE SPRITE', () => { for (const x of itens) { const c = x.bb.getCenter(V());
      if (flag(x.o, 'sobreSprite')) { add(`MÓVEL DE SPRITE COM OBJETO: ${x.n} apoiado em móvel de sprite (sobreSprite; use o móvel 3D, m3d)`); continue; }
      for (const m of moveis) { const den = c.x > m.bb.min.x + .03 && c.x < m.bb.max.x - .03 && c.z > m.bb.min.z + .03 && c.z < m.bb.max.z - .03; if (!den) continue;
        // caixa 3D do jogo (tiles.js, kit: tileGeometry com o tampo do jogo, userData.caixaJogo) apoia de verdade: não é móvel de sprite (21/12)
        if (m.top > .15 && Math.abs(x.bb.min.y - m.top) < .04 && !flag(m.o, 'caixaJogo')) add(`MÓVEL DE SPRITE COM OBJETO: ${x.n} no tampo de ${m.n} (móvel de sprite; use o 3D, m3d)`);
        if (x.bb.min.y > m.bb.min.y - .05 && x.bb.min.y < m.top + .05) { let l = 0, n = 0; for (const p of cinco(x.bb)) { const r = tiro(p, y => sub(y, x.o)); if (r && r.fora) continue; n++; if (!(r && r.h && (r.h.object === m.o || r.h.object.parent === m.o))) l++; }
          if (n && l / n < .8) add(`ITEM ESCONDIDO NO MÓVEL: ${x.n} ${Math.round(l / n * 100)}% visível em ${m.n} (mín 80%)`, l / n); } } } });

    // A7: bicho dentro de bicho (e de personagem): caixas orientadas dos ossos
    G('BICHO DENTRO DE BICHO', () => { const L = bichos.filter(o => o.userData.anim.order && o.userData.anim.order.length).map(o => ({ n: nome(o), r: o, os: o.userData.anim.order, b: obb2(o, o.userData.anim.order) })).filter(x => x.b);
      if (Sv) { const B = ossosS(), os = ['Bip01_Pelvis', 'Bip01_Spine', 'Bip01_Spine1', 'Bip01_Neck', 'Bip01_Head', 'Bip01_L_Thigh', 'Bip01_R_Thigh', 'Bip01_L_Calf', 'Bip01_R_Calf', 'Bip01_L_Foot', 'Bip01_R_Foot'].filter(n => B[n]).map(n => B[n]); const b = obb2(S.g, os); if (b) L.push({ n: 'personagem', r: S.g, os, b }); }
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { if (pen2(L[i].b, L[j].b) <= .05 || !(ossoDentro(L[i].b, L[j].os) || ossoDentro(L[j].b, L[i].os))) continue;
        const a = penPele(L[i].r, L[j].r), b = penPele(L[j].r, L[i].r); if (a == null || b == null) continue; const p = Math.max(a, b);
        if (p > .05) add(`BICHO DENTRO DE BICHO: ${L[i].n} × ${L[j].n} (${Math.round(p * 100)} cm dentro da malha; máx 5 cm)`, p); } });
    // A6: personagem na cerca (kit: __cercas; porteira e parede fora)
    if (Sv && out.cercas) G('PERSONAGEM NA CERCA', () => { const os = ['Bip01_Pelvis', 'Bip01_Spine1', 'Bip01_Head', 'Bip01_L_Calf', 'Bip01_R_Calf', 'Bip01_L_Foot', 'Bip01_R_Foot'].map(pS).filter(Boolean);
      const x0 = Math.min(...os.map(p => p.x)) - .1, x1 = Math.max(...os.map(p => p.x)) + .1, z0 = Math.min(...os.map(p => p.z)) - .1, z1 = Math.max(...os.map(p => p.z)) + .1;
      for (const c of window.__cercas) { const u = String(c.uid || ''); if (!/fencing/.test(u) || /fixtures_doors_fences/.test(u)) continue; const fx0 = Math.min(c.x0, c.x1), fx1 = Math.max(c.x0, c.x1), fz0 = Math.min(c.z0, c.z1), fz1 = Math.max(c.z0, c.z1);
        const px = Math.min(x1 - fx0, fx1 - x0), pz = Math.min(z1 - fz0, fz1 - z0); const p = Math.min(px, pz); if (px > 0 && pz > 0 && p > .05) add(`PERSONAGEM NA CERCA: corpo ${Math.round(p * 100)} cm dentro de ${u} (máx 5 cm)`, p); } });
    // A7: planta no personagem (kit: __plantas)
    if (Sv && out.plantas) G('PLANTA NO PERSONAGEM', () => { const os = ['Bip01_Pelvis', 'Bip01_L_Foot', 'Bip01_R_Foot', 'Bip01_L_Calf', 'Bip01_R_Calf'].map(pS).filter(Boolean);
      const x0 = Math.min(...os.map(p => p.x)) - .2, x1 = Math.max(...os.map(p => p.x)) + .2, z0 = Math.min(...os.map(p => p.z)) - .2, z1 = Math.max(...os.map(p => p.z)) + .2;
      for (const p of window.__plantas) { if (p.x < x0 || p.x > x1 || p.z < z0 || p.z > z1) continue; const o = p.uuid && scene.getObjectByProperty('uuid', p.uuid); if (o && seen(o)) add(`PLANTA NO PERSONAGEM: ${nome(o)} na pegada do personagem (+ 0,2 m)`); } });
    // A4: o mesmo desenho em ladrilho vizinho (sprite, placa, decalque de chão; 3D sorteado em giro fica fora)
    G('SPRITE VIZINHO IGUAL', () => { const grp = new Map(), pos = new T3.Vector3(), M = new T3.Matrix4();
      scene.traverseVisible(o => { if (!o.isMesh || !o.material || Array.isArray(o.material) || !o.material.isMeshBasicMaterial || !o.material.map) return; const im = o.material.map.image, t = (o.userData && o.userData.tile) || (im && im.src ? im.src.split('/').pop().replace(/\.png$/, '') : '');
        if (!t || /^(floors|blends|walls|fencing|roofs|location_|fixtures_|street_|carpentry|construction|walls_)/.test(t)) return; if (o.parent && o.parent.userData && o.parent.userData.tile === t) return;
        const L = grp.get(t) || []; if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); pos.setFromMatrixPosition(M).applyMatrix4(o.matrixWorld); L.push(pos.clone()); } } else L.push(W(o)); grp.set(t, L); });
      grp.forEach((L, t) => { if (L.length < 2) return; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], dx = Math.abs(a.x - b.x), dz = Math.abs(a.z - b.z); if (dx > 1.05 || dz > 1.05 || dx + dz < .3) continue;
        const sa = tela(a), sb = tela(b); if (!sa || !sb || [sa, sb].some(s => s[0] < 0 || s[0] > 1 || s[1] < .1 || s[1] > .9)) continue; add(`SPRITE VIZINHO IGUAL: ${t} em ladrilhos vizinhos`); return; } }); });
    // A17: efeito (Points/Sprite) sem uid do catálogo
    G('EFEITO FORA DO CATÁLOGO', () => { const vist = new Set(); scene.traverseVisible(o => { if (!(o.isPoints || o.isSprite) || temUid(o)) return; const m = o.material; if (!m || (m.opacity != null && m.opacity < .05)) return;
      if (o.isPoints) { const g = o.geometry; if (!g || !g.attributes.position || !g.attributes.position.count) return; if (!g.boundingSphere) g.computeBoundingSphere(); if (!FR.intersectsObject(o)) return; }
      else { const s = tela(W(o)); if (!s || s[0] < 0 || s[0] > 1 || s[1] < 0 || s[1] > 1) return; }
      const n = (o.name || (m.map && m.map.image && m.map.image.src ? m.map.image.src.split('/').pop() : '')) + ' cor #' + (m.color ? m.color.getHexString() : '?') + (m.blending === T3.AdditiveBlending ? ' aditivo' : ''); if (!vist.has(n)) { vist.add(n); add(`EFEITO FORA DO CATÁLOGO: ${o.isPoints ? 'Points' : 'Sprite'} ${n} sem id efeito.* do catálogo`); } }); });
    // V8: neblina e fundo do jogo (ColFogNew 0,5/0,5/0,55)
    // de dia a cor exata; à noite o jogo escurece a mesma cor (V1/V8): vale k × (0,5/0,5/0,55), k ≤ 1, com o matiz ± 0,03
    G('NEBLINA FORA DO JOGO', () => { const ref = [.5, .5, .55], hex = c => '#' + c.getHexString(), fora = c => { const t = {}; c.getRGB(t, T3.SRGBColorSpace); const v = [t.r, t.g, t.b], k = Math.min(1, v[2] / .55);
      if (k < .02) return false; return v.some((x, i) => Math.abs(x / k - ref[i]) > .03 * Math.max(1, 1 / (k * 2))); };
      const f = scene.fog && scene.fog.color, b = scene.background && scene.background.isColor ? scene.background : null;
      if ((f && fora(f)) || (b && fora(b))) add(`NEBLINA FORA DO JOGO: neblina ${f ? hex(f) : '—'}, fundo ${b ? hex(b) : '—'} (jogo ColFogNew 0,5/0,5/0,55 = #80808c)`); });
    // P24: personagem e bicho opacos
    G('PERSONAGEM TRANSLÚCIDO', () => { const ve = (root, rot) => { root.traverseVisible(x => { if (!x.isMesh) return; for (const m of [].concat(x.material)) if (m && (m.opacity < .99 || m.transparent)) { add(`PERSONAGEM TRANSLÚCIDO: ${rot} (${x.name || x.type}: opacidade ${(+m.opacity).toFixed(2)}${m.transparent ? ', transparent' : ''})`); return; } }); };
      if (Sv) ve(S.g, 'personagem'); bichos.forEach(o => { const b3 = caixa3(o); if (b3 && FR.intersectsBox(b3)) ve(o, nome(o)); }); });
    // P20/N5: roupa (peças visíveis do personagem)
    if (Sv && S.pz.meshes) { out.roupa = Object.entries(S.pz.meshes).filter(([, m]) => m && seen(m)).map(([kk, m]) => kk + (m.userData && m.userData.extra ? '*' : '')).filter(n => !((window.EP.visual && window.EP.visual.mochila) || []).includes(n.replace('*', ''))).sort();   // EP72: mochila que se veste e tira na cena (EP.visual.mochila) não é troca de roupa
      // 22/12: a calça, a camiseta e a bota são pintadas no corpo (layers) e a jaqueta tem cor: a lista de peças não via troca nem peça sumida
      const FO = S.o || {}, FP = PZ.SOBREVIVENTE, EXT = new Set(['skin', 'hair', 'beard', 'hairColor', 'beardColor']), decl = window.EP && window.EP.visual && typeof window.EP.visual === 'object' ? window.EP.visual : {};
      // roupa do episódio (EP.visual.itens, Bruno 22/12): o padrão é a lista declarada; toda peça vestida e à vista, nenhuma a mais
      const ITS = Array.isArray(decl.itens) ? decl.itens : null, PCS = ITS && S.traje ? S.traje.pecas : null;
      if (ITS) G('ROUPA FORA DO PADRÃO (itens)', () => { if (!PCS) { add('ROUPA FORA DO PADRÃO: EP.visual.itens declarado e o personagem não vestiu (engine.js ROUPA)'); return; }
        const tem = PCS.map(p => p.item); ITS.filter(i => !tem.includes(i)).forEach(i => add(`ROUPA FORA DO PADRÃO: "${i}" declarada e não vestida`)); tem.filter(i => !ITS.includes(i)).forEach(i => add(`ROUPA FORA DO PADRÃO: "${i}" vestida e não declarada`));
        const ESP = ['body', 'hair', ...PCS.filter(p => p.tipo === 'malha' && !p.parada).map((_, i) => 'wear' + i), ...PCS.filter(p => p.parada).map((_, i) => 'parada' + i)];
        ESP.forEach(c => { if (!S.pz.meshes[c] || !seen(S.pz.meshes[c])) add(`ROUPA FORA DO PADRÃO: peça "${c}" sumiu do personagem (EP.visual.itens)`); });
        out.roupa.forEach(r => { if (!ESP.includes(r) && !ESP.includes(r.replace(/_\d+$/, ''))) add(`ROUPA FORA DO PADRÃO: peça "${r}" a mais no personagem (EP.visual.itens)`); }); });
      else { G('ROUPA FORA DO PADRÃO (ficha)', () => { if (window.EP && typeof window.EP.visual === 'string') { if (window.__tomada) add(`ROUPA FORA DO PADRÃO: EP.visual "${window.EP.visual}" troca o personagem inteiro num vídeo de dicas (só curta/história 3D)`); return; }
        ['sex', 'skin', 'layers', 'masks', 'wear', 'hair', 'hairColor', 'beard', 'hat'].forEach(c => { if (JSON.stringify(FO[c] ?? null) === JSON.stringify(FP[c] ?? null) || (EXT.has(c) && c in decl)) return;
          if (c === 'hat' && [].concat(DECT(k).acessorio || DECT(k).acessorios || []).some(a => /hat|chap|bon/i.test(String(a)))) return;
          add(`ROUPA FORA DO PADRÃO: "${c}" do personagem = ${JSON.stringify(FO[c] ?? null)}; padrão ${JSON.stringify(FP[c] ?? null)} (PZ.SOBREVIVENTE)`); });
        const trocou = Object.values(S.pz.meshes).some(m => m && m.userData.roupa && seen(m));   // roupa por cenário (P20, guardaRoupa/roupa()): a jaqueta e o cabelo cedem à peça declarada
        ['body', 'hair', ...(FP.wear || []).map((_, i) => 'wear' + i)].forEach(c => { if (trocou && c !== 'body') return; if (!S.pz.meshes[c] || !seen(S.pz.meshes[c])) add(`ROUPA FORA DO PADRÃO: peça "${c}" sumiu do personagem (PZ.SOBREVIVENTE)`); }); });
      G('ROUPA FORA DO PADRÃO', () => { if (window.EP && window.EP.visual && typeof window.EP.visual === 'string') return; const nW = PZ && PZ.SOBREVIVENTE ? (PZ.SOBREVIVENTE.wear || []).length : 1, PAD = new Set(['body', 'hair', 'beard', ...Array.from({ length: nW }, (_, i) => 'wear' + i)]);
        const ac = DECT(k).acessorio || DECT(k).acessorios || (window.EP && window.EP.visual && window.EP.visual.pack ? ['pack'] : []);
        out.roupaNome = Object.entries(S.pz.meshes).map(([, m]) => m && seen(m) && m.userData.roupa).find(Boolean) || '';   // roupa por cena (kit roupa(), 22/12): peça declarada no episódio
        out.roupa.forEach(r => { const kk = r.replace('*', ''); if (PAD.has(kk) && !r.endsWith('*')) return; if (S.pz.meshes[kk] && S.pz.meshes[kk].userData.roupa) return; if ([].concat(ac).some(a => String(a).includes(kk))) return; add(`ROUPA FORA DO PADRÃO: peça "${kk}" no personagem (PZ.SOBREVIVENTE; acessório só com "acessorio" na ficha)`); }); }); } }
    // ---------- 21/12 (EP60): item do personagem, ponta da vara, item repetido, rosto tapado pelo item, fileira ----------
    // itens que andam com o personagem: só na mão (Prop1/Prop2 ou o osso declarado em tom.maos) ou em osso de vestir (costas, cinto)
    // cobertura natural do chão (capim, flor, urtiga, feno, pedra, galho, folha): lê como chão, não como objeto solto, par ou fileira
    const NATURAL = /tuft|grass|dandelion|nettle|flower|weed|plant|stone|rock|twig|branch|leaf|leaves|mato|hay|moss|mushroom|bush/i;
    const MAOS_OS = new Set(['Bip01_Prop1', 'Bip01_Prop2']); if (tom && tom.maos) Object.values(tom.maos).forEach(m => { if (m && m.osso) MAOS_OS.add(m.osso); });
    const VESTE_OS = /back ?pack|backpack|belt|holster|cinto|costas/i, naMao = [], f2 = x => x.toFixed(2).replace('.', ',');
    if (Sv) G('ITEM SOLTO NO AR', () => { const pm = new Set(Object.values(S.pz.meshes || {}));
      S.g.traverse(o => { if (!(o.isMesh || o.isSprite) || o.isSkinnedMesh || pm.has(o) || !seen(o) || flag(o, 'kitChao')) return; let b = null; for (let q = o.parent; q && q !== S.g; q = q.parent) if (q.isBone) { b = q; break; }
        if (b && MAOS_OS.has(b.name)) { naMao.push({ o, b }); return; } if (b && VESTE_OS.test(b.name)) return; const m = [].concat(o.material)[0]; if (m && (m.colorWrite === false || m.visible === false || (m.transparent && m.opacity < .3))) return;
        add(`ITEM SOLTO NO AR: ${nome(o) === 'personagem' ? o.type : nome(o)} anda com o personagem ${b ? 'preso no osso ' + b.name : 'preso no corpo sem osso'} (só na mão declarada ou em osso de vestir: costas, cinto)`); }); });
    { const linhas = []; scene.traverseVisible(o => { if (o.isLine && o.geometry && o.geometry.attributes.position && o.geometry.attributes.position.count >= 2) linhas.push(o); });
      const pontos = l => { const P = l.geometry.attributes.position, L = []; l.updateMatrixWorld(true); for (let i = 0; i < P.count; i++) L.push(V().fromBufferAttribute(P, i).applyMatrix4(l.matrixWorld)); return L; };
      const LP = linhas.map(pontos), pertoLinha = c => LP.some(L => L.some(v => v.distanceTo(c) < .25));
      const caixaMao = naMao.map(x => new T3.Box3().setFromObject(x.o)), pertoMao = c => caixaMao.some(b => b.distanceToPoint(c) < .25);
      // base > 5 cm acima do apoio (chão, móvel, outro objeto): raio para baixo do centro da base
      G('ITEM SOLTO NO AR', () => { for (const x of itens) { if (flag(x.o, 'semApoio') || flag(x.o, 'anima') || temNaFicha(k, 'anima', x.n)) continue; const c = x.bb.getCenter(V()); if (pertoLinha(c) || pertoMao(c)) continue;
        ray.set(V(c.x, x.bb.min.y + .02, c.z), DN); ray.near = 0; ray.far = 6; let sup = null;
        for (const h of acertos(ray, CS)) { if (sub(h.object, x.o) || !opaco(h)) continue; sup = h.point.y; break; } ray.far = Infinity;
        if (sup == null) { const h = chaoEm(c.x, c.z, x.bb.min.y + .02); if (h) sup = h.point.y; }
        if (sup != null && x.bb.min.y - sup > .05) add(`ITEM SOLTO NO AR: ${x.n} com a base ${Math.round((x.bb.min.y - sup) * 100)} cm acima do apoio (máx 5 cm; no chão, no móvel ou na mão declarada)`, x.bb.min.y - sup); }
        // lê como solto no ar: objeto pequeno no chão atrás do personagem, desenhado colado ao tronco (entre o pescoço e a pelve na tela)
        if (Sv && pelve) { const nk = pS('Bip01_Neck'), sN = nk && tela(nk), sP = tela(pelve); if (!sN || !sP) return;
          // caixa do corpo na tela pelos ossos (sem o item da mão), + 10 cm
          const rtv = V(1, 0, 0).applyQuaternion(cam.quaternion), ob = Object.keys(ossosS()).filter(n => /Head|Neck|Spine|Clavicle|UpperArm|Forearm|Hand$|Pelvis|Thigh|Calf|Foot$/.test(n)).map(pS).filter(Boolean);
          const bx = caixa(ob.flatMap(p => [p.clone().addScaledVector(rtv, .1), p.clone().addScaledVector(rtv, -.1)])); if (!bx) return; const [bx0, , bx1] = bx;
          for (const x of itens) { if (x.bb.min.y > .1 || flag(x.o, 'anima') || NATURAL.test(x.n)) continue; const c = x.bb.getCenter(V()); if (prof(c) > prof(pelve) - .3 || Math.hypot(c.x - pelve.x, c.z - pelve.z) > 3) continue;
            const t = tamI(x.o); if (!t || t > .5) continue;
            // na tábua de baixo de uma prateleira (móvel com a caixa do jogo) não lê como solto: o apoio está desenhado (EP63 23/12)
            ray.set(V(c.x, x.bb.min.y + .02, c.z), DN); ray.near = 0; ray.far = .15; const ap = acertos(ray, CS).find(h => !sub(h.object, x.o)); ray.far = Infinity; if (ap && ap.object.userData.caixaJogo) continue;
            const ib = caixaV(x.o); if (!ib || dentro(ib) < .9) continue; const cy = (ib[1] + ib[3]) / 2, gap = Math.max(bx0 - ib[2], ib[0] - bx1);
            const px = Math.max((ib[2] - ib[0]) * 1080, (ib[3] - ib[1]) * 1920);
            if (cy > sN[1] && cy < sP[1] && gap * 1080 <= 30 && px >= 50) add(`ITEM SOLTO NO AR: ${x.n} no chão ${f2(Math.hypot(c.x - pelve.x, c.z - pelve.z))} m atrás do personagem e desenhado colado ao tronco, na altura do peito (lê como solto no ar: afastar ≥ 30 px do corpo na tela ou tirar)`); } } });
      // vara (item longo, ≥ 0,8 m) na mão com a ponta abaixo do joelho fora de pousar/tirar da água; linha que sai de perto do pé
      if (Sv) G('PONTA NO CHÃO', () => { const jo = ['Bip01_L_Calf', 'Bip01_R_Calf'].map(pS).filter(Boolean); if (!jo.length) return; const joelho = Math.min(...jo.map(p => p.y));
        const acs = tom ? String(tom.acao || '') + ' ' + (tom.clipes || []).join(' ') : String((S.clip && S.clip[0]) || ''), pousa = /pous|larga|guarda|solta|drop|putdown|place/i.test(acs), pesca = /fish|cast|pesca/i.test(acs); const pontas = [];
        for (const { o, b } of naMao) { const g = o.geometry; if (!g || !g.attributes.position || tamI(o) < .8) continue; const P = g.attributes.position, bp = W(b), v = V(); let far = null, fd = -1; o.updateMatrixWorld(true);
          const st = Math.max(1, Math.floor(P.count / 500)); for (let i = 0; i < P.count; i += st) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); const dd = v.distanceTo(bp); if (dd > fd) { fd = dd; far = v.clone(); } }
          if (!far) continue; pontas.push(far); const lim = Math.max(joelho, pelve ? pelve.y - .15 : 0);
          if (far.y < lim && !pousa && !pesca) add(`PONTA NO CHÃO: ${nome(o)} na mão com a ponta a ${f2(far.y)} m do chão, abaixo ${far.y < joelho ? 'do joelho' : 'do quadril'} (${f2(lim)} m) — item longo em pose errada: ponta para cima (ou na água, pescando); para baixo só pousando`, far.y); }
        const pes = ['Bip01_L_Foot', 'Bip01_R_Foot'].map(pS).filter(Boolean), maos = ['Bip01_L_Hand', 'Bip01_R_Hand'].map(pS).filter(Boolean); if (!pes.length || !maos.length) return;
        LP.forEach((L, j) => { const ini = [L[0], L[L.length - 1]].sort((a, b) => Math.min(...maos.map(m => m.distanceTo(a))) - Math.min(...maos.map(m => m.distanceTo(b))))[0];
          if (ini.y < .3 && pes.some(p => Math.hypot(p.x - ini.x, p.z - ini.z) < .4)) add(`ITEM EM POSE ERRADA: linha ${linhas[j].name || '(Line)'} sai a ${f2(ini.y)} m do chão junto do pé (a linha sai da ponta da vara, mín 0,3 m)`, ini.y); }); });
      // ITEM NO ROSTO (21/12, EP60 T0 9,1 s e T1 12,5 s: a boia pendurada na linha encostava na bochecha): item solto pendurado (sem apoio ou
      // preso a uma linha: boia, anzol, isca; base > 30 cm do chão) a < 12 px da caixa da cabeça na tela (Bip01_Head ± 13 cm, como a SETA NO ROSTO do tela.mjs)
      if (Sv) G('ROSTO TAPADO PELO ITEM', () => { const hb = ossosS().Bip01_Head; if (!hb) return; const c = W(hb), up = V(0, 1, 0).applyQuaternion(cam.quaternion), rt = V(1, 0, 0).applyQuaternion(cam.quaternion);
        const H = caixa([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => c.clone().addScaledVector(rt, .13 * a).addScaledVector(up, .13 * b))); if (!H) return;
        for (const x of itens) { if (NATURAL.test(x.n)) continue; const pend = x.bb.min.y > .3 && (flag(x.o, 'semApoio') || pertoLinha(x.bb.getCenter(V()))); if (!pend) continue;
          const b = caixaV(x.o); if (!b || dentro(b) < .5) continue; const gx = Math.max(0, b[0] - H[2], H[0] - b[2]) * 1080, gy = Math.max(0, b[1] - H[3], H[1] - b[3]) * 1920, d = Math.hypot(gx, gy);
          if (d < 12) add(`ROSTO TAPADO PELO ITEM: ${x.n} pendurado ${flag(x.o, 'semApoio') ? '(sem apoio)' : 'na linha'} a ${Math.round(d)} px da cabeça na tela (mín 12 px: item pendurado longe do rosto)`, d); } }); }
    // o mesmo item na mão e no chão no mesmo quadro (tipo = 1ª parte do id: fishingrod_modern ~ fishingrod_crafted), sem os dois na ficha
    if (Sv && naMao.length) G('MESMO ITEM DUPLICADO NA CENA', () => { const tipo = n => String(n || '').toLowerCase().replace(/^[a-z]+\./, '').split(/[_.]/)[0];
      const ids = (DECT(k).objetos || []).map(x => tipo(x && x.id || x)), decl = new Set([...objFicha.map(tipo), ...ids.filter((x, i) => ids.indexOf(x) !== i)]), vistos = new Set();
      for (const { o } of naMao) { const tn = tipo(nome(o)); if (!tn || decl.has(tn) || vistos.has(tn) || NATURAL.test(nome(o))) continue;
        for (const x of itens) { if (tipo(x.n) !== tn) continue; const r = visivel(x.o); if (r.f < .3) continue; vistos.add(tn);
          add(`MESMO ITEM DUPLICADO NA CENA: ${nome(o)} na mão e ${x.n} no chão no mesmo quadro (${Math.round(r.f * 100)}% visível; dois iguais só com os dois em "objetos" da ficha)`); break; } } });
    // rosto tapado pelo item da mão: caixa da cabeça (Bip01_Head, 13 cm) projetada; conta a metade do lado para onde o rosto aponta na tela
    // (eixo +z do Bip01_Head; de frente para a câmera = a caixa inteira); raio que acerta o item à frente da cabeça = tapado
    if (Sv && naMao.length) G('ROSTO TAPADO PELO ITEM', () => { const hb = ossosS().Bip01_Head; if (!hb) return; hb.updateMatrixWorld(true); const e = hb.matrixWorld.elements;
      const fz = V(e[8], e[9], e[10]).normalize(), ux = V(e[0], e[1], e[2]).normalize(), c = W(hb).addScaledVector(ux, .06).addScaledVector(fz, .04), s0 = tela(c); if (!s0) return;
      // rosto virado para longe da câmera (> 100°) não tem o que tapar: isso é DE COSTAS (saltos.mjs)
      if (fz.dot(V(0, 0, 1).applyQuaternion(cam.quaternion)) < Math.cos(100 * Math.PI / 180)) return;
      const up = V(0, 1, 0).applyQuaternion(cam.quaternion), rt = V(1, 0, 0).applyQuaternion(cam.quaternion), sx = tela(c.clone().addScaledVector(rt, .13)), sy = tela(c.clone().addScaledVector(up, .13)), sf = tela(c.clone().addScaledVector(fz, .1));
      if (!sx || !sy || !sf) return; const rx = Math.abs(sx[0] - s0[0]), ry = Math.abs(sy[1] - s0[1]), dx = (sf[0] - s0[0]) / rx, dy = (sf[1] - s0[1]) / ry, meia = Math.hypot(dx, dy) > .25;
      // conta só o que é rosto à vista ou item na frente dele: raio que bate na metade da frente da cabeça (malha do personagem a ≤ 16 cm, à frente do centro do crânio) ou no item da mão à frente
      const lista = naMao.map(x => x.o), todos = [], pc = prof(c), cc = W(hb).addScaledVector(ux, .06); let n = 0, tap = 0; const quem = new Set();
      lista.forEach(o => o.traverseVisible(m => { if (m.isMesh) todos.push(m); })); S.g.traverseVisible(m => { if (m.isSkinnedMesh) todos.push(m); });
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const u = (i + .5) / 9 * 2 - 1, w = (j + .5) / 9 * 2 - 1; if (meia && u * dx + w * dy < 0) continue;
        const h = tiroTela(s0[0] + u * rx, s0[1] + w * ry, null, todos); if (!h) continue;
        if (lista.some(o => sub(h.object, o))) { if (prof(h.point) > pc - .05) { n++; tap++; quem.add(nome(h.object)); } } else if (h.point.distanceTo(c) < .16 && h.point.clone().sub(cc).dot(fz) > 0) n++; }
      if (n >= 6 && tap / n > .15) add(`ROSTO TAPADO PELO ITEM: ${Math.round(tap / n * 100)}% do rosto à vista${meia ? ' (lado do rosto)' : ''} tapado por ${[...quem].join(', ')} (máx 20%: item na altura do peito, longe do rosto)`, tap / n); });
    // ASSUNTO PEQUENO NA MÃO (21/12, EP60 T4 36,4 s: bluegill de ~30 px escondido no peito): o peixe na mão que a ficha ("objetos") ou a fala
    // cita ("peixe" na fala) tem ≥ 70 px no maior lado e o flanco para a câmera (eixo fino do peixe a ≤ 60° do rumo da
    // câmera: |eixo fino · rumo| ≥ 0,5; de frente, de dorso ou de barriga ele vira um risco). camera.excecao não vale: item na mão é o assunto
    if (Sv && naMao.length) G('ASSUNTO PEQUENO NA MÃO', () => { const FALA = String((window.TXT || [])[k] || ''), tipo = n => String(n || '').toLowerCase().replace(/^[a-z]+\./, '');
      // 21/12 (3ª revisão do EP60 P-5: bluegill de 45 px de quina na T5, fala sem "peixe"): o item da mão declarado na ficha (maos_inicio, pega) também é assunto
      const dm = DECT(k), daMao = [...Object.values(dm.maos_inicio || {}), ...(dm.acoes || []).map(a => a && a.pega && a.pega.item)].filter(x => typeof x === 'string' && x);
      const naFicha = n => objFicha.some(id => tipo(id) === tipo(n)) || daMao.some(id => tipo(id) === tipo(n)), cd = cam.getWorldDirection(V()), vistos = new Set();
      for (const { o } of naMao) { const n = nome(o), peixe = PEIXE.test(n) && !/rod|vara|basket|tackle|bait|lure|hook|bobber|line|net|trap|trash|junk/i.test(n); if (!peixe || vistos.has(n) || !seen(o) || !(naFicha(n) || /peixe/i.test(FALA))) continue; vistos.add(n);
        const b = caixaV(o); if (!b || dentro(b) < .5) continue; const px = Math.max((b[2] - b[0]) * 1080, (b[3] - b[1]) * 1920);
        const ob = obbDeObj(o); let fl = null; if (ob) { const i = ob.e.indexOf(Math.min(...ob.e)); fl = Math.abs(ob.u[i].dot(cd)); }
        const ruim = []; if (px < 70) ruim.push(`${Math.round(px)} px no maior lado (mín 70 px)`); if (fl != null && fl < .5) ruim.push(`o flanco escondido (|eixo fino · câmera| ${f2(fl)}, mín 0,50: de frente, de dorso ou de barriga)`);
        if (ruim.length) add(`ASSUNTO PEQUENO NA MÃO: ${n} (item da fala ou da mão na ficha) com ${ruim.join(' e ')} — erguido de perfil para a câmera, longe do peito`, px); } });
    // FILEIRA ILEGÍVEL: a fala cita um grupo (fileira, pilha, dezenas…): o grupo de ≥ 4 itens soltos parecidos (a ≤ 0,8 m um do outro) com cada peça ≥ 70 px e alinhado
    { const FALA = String((window.TXT || [])[k] || ''), m = FALA.match(/fileira|\bfila\b|pilha|\bmonte\b|dezenas|cardume|\bfileiras\b/i);
      if (m) G('FILEIRA ILEGÍVEL', () => { const L = itens.filter(x => { if (NATURAL.test(x.n)) return false; const b = caixaV(x.o); return b && dentro(b) > .5 && tamI(x.o) < .8; }).map(x => ({ ...x, c: x.bb.getCenter(V()), b: caixaV(x.o) }));
        const gr = L.map((_, i) => i); const raiz = i => gr[i] === i ? i : (gr[i] = raiz(gr[i]));
        for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (Math.hypot(L[i].c.x - L[j].c.x, L[i].c.z - L[j].c.z) < .8) gr[raiz(i)] = raiz(j);
        const G2 = new Map(); L.forEach((x, i) => { const r = raiz(i); if (!G2.has(r)) G2.set(r, []); G2.get(r).push(x); });
        G2.forEach(g => { if (g.length < 4) return; const px = g.map(x => Math.max((x.b[2] - x.b[0]) * 1080, (x.b[3] - x.b[1]) * 1920)), pq = px.filter(v => v < 70).length;
          const P = g.map(x => [(x.b[0] + x.b[2]) / 2 * 1080, (x.b[1] + x.b[3]) / 2 * 1920]), mx = P.reduce((s, p) => s + p[0], 0) / P.length, my = P.reduce((s, p) => s + p[1], 0) / P.length;
          let sxx = 0, syy = 0, sxy = 0; P.forEach(([x, y]) => { sxx += (x - mx) ** 2; syy += (y - my) ** 2; sxy += (x - mx) * (y - my); }); const th = Math.atan2(2 * sxy, sxx - syy) / 2, ux = Math.cos(th), uy = Math.sin(th);
          const al = P.map(([x, y]) => (x - mx) * ux + (y - my) * uy), pe = P.map(([x, y]) => Math.abs(-(x - mx) * uy + (y - my) * ux)), comp = Math.max(...al) - Math.min(...al), dv = Math.max(...pe);
          const ruim = []; if (pq) ruim.push(`${pq} de ${g.length} peças < 70 px (menor ${Math.round(Math.min(...px))} px)`); if (comp > 0 && dv > .2 * comp) ruim.push(`fora da linha ${Math.round(dv)} px (máx 20% de ${Math.round(comp)} px)`);
          if (ruim.length) add(`FILEIRA ILEGÍVEL: grupo de ${g.length} (${[...new Set(g.map(x => x.n))].slice(0, 3).join(', ')}) que a fala cita ("${m[0]}"): ${ruim.join('; ')} — cada peça ≥ 70 px, em linha reta`, pq); }); }); }
    // dados para os portões entre amostras: altura do corpo em pé (V3), objetos soltos e mãos (O2)
    if (Sv) G('ESCALA', () => { const me = S.pz.meshes && S.pz.meshes.body; const cl = (tom && tom.clipes) || (S.clip ? [S.clip[0]] : []); if (!me || !cl.some(c => /idle(?!aim|hammer|drink)/i.test(String(c)))) return;   // martelando ou virando a panela (s_idledrinkcookingpot, EP65) o braço passa da cabeça
      me.computeBoundingBox(); const bb = me.boundingBox.clone().applyMatrix4(me.matrixWorld); out.altura = { h: bb.max.y - bb.min.y, andar: WALL_H }; });
    G('OBJETO SE MOVEU', () => { const maos = Sv ? ['Bip01_L_Hand', 'Bip01_R_Hand'].map(pS).filter(Boolean) : []; out.objs = [];
      for (const x of itens) { if (x.o.userData.kitChao) continue; const c = x.bb.getCenter(V()), mao = maos.length ? Math.min(...maos.map(m => m.distanceTo(c) - x.bb.getSize(V()).length() / 2)) : 99;
        out.objs.push({ u: x.o.uuid, n: x.n, x: +c.x.toFixed(3), z: +c.z.toFixed(3), mao: +mao.toFixed(3), anima: !!flag(x.o, 'anima') || temNaFicha(k, 'anima', x.n) }); } });
    // ITEM CITADO SEM IMAGEM no quadro da palavra (21/12, 3ª revisão do EP60 F-2: "Esse peixe valia sessenta…" aos 2 s e o peixe só aparece aos 7,3 s):
    // fala que aponta o item ("esse/este/o mesmo peixe") mostra o item (na mão ou no chão) ≥ 50% visível no quadro da palavra (amostra "palavra:")
    if (tipo.startsWith('palavra:')) G('ITEM CITADO SEM IMAGEM', () => { const [, rx, pal] = tipo.split('\u0001'), R = new RegExp(rx, 'i'), FORA = /rod|vara|basket|tackle|bait|lure|hook|bobber|line|net|trap|trash|junk/i;
      let best = { f: 0 }; const cand = [...naMao.map(x => x.o), ...itens.map(x => x.o)].filter(o => R.test(nome(o)) && !(R.source.includes('fish') && FORA.test(nome(o))));
      for (const o of cand) { const r = visivel(o); if (r.f > best.f) best = { ...r, o }; }
      if (best.f < .5) add(`ITEM CITADO SEM IMAGEM: a fala aponta "${pal}" e nenhum item dele está ≥ 50% à vista no quadro da palavra (${cand.length ? 'melhor ' + nome(best.o || cand[0]) + ' ' + Math.round(best.f * 100) + '%' : 'nenhum na cena'}): o item aparece junto da palavra`, best.f); });
    // OBJETO EM DOIS LUGARES (Node): itens soltos à vista e tipos na mão, no quadro do meio
    if (meio) G('OBJETO EM DOIS LUGARES', () => { out.chao = itens.filter(x => !x.o.userData.kitChao).map(x => { const r = visivel(x.o), c = x.bb.getCenter(V()); return { u: x.o.uuid, n: x.n, x: +c.x.toFixed(2), z: +c.z.toFixed(2), f: +r.f.toFixed(2) }; }).filter(x => x.f >= .3);
      out.mao = naMao.map(x => nome(x.o)); out.pos = pelve ? [+pelve.x.toFixed(2), +pelve.z.toFixed(2)] : null; });

    // ---------- 22/12 (auditoria das regras de cena): K5, K3, C11 na faixa do assunto, O7 do item, O1 (sprite e recipiente), A13, D9, O10, O11, C4, D13 ----------
    const malhas = root => { const L = []; root.traverseVisible(m => { if (m.isMesh) L.push(m); }); return L; };
    const baseId = n => String(n || '').toLowerCase().replace(/^[a-z]+\./, '');
    // caixa do personagem na tela: ossos + topo da cabeça (+ 16 cm), 12 cm para cada lado (largura do corpo)
    const caixaS = () => { const B = ossosS(), rt = V(1, 0, 0).applyQuaternion(cam.quaternion), P = Object.keys(B).filter(n => /Head|Neck|Spine|Clavicle|UpperArm|Forearm|Hand$|Pelvis|Thigh|Calf|Foot$|Toe0$/.test(n)).map(pS).filter(Boolean);
      P.push(pS('Bip01_Head').add(V(0, .16, 0))); return caixa(P.flatMap(p => [p.clone().addScaledVector(rt, .12), p.clone().addScaledVector(rt, -.12)])); };
    // assuntos do quadro: personagem, bicho da ação e alvo (caixa na tela, malhas para a máscara, ponto para a profundidade)
    const ASS = []; if (Sv) ASS.push({ rot: 'o personagem', box: caixaS(), ms: malhas(S.g), p: pelve });
    if (bichoAcao && seen(bichoAcao)) { const b3 = caixa3(bichoAcao); ASS.push({ rot: 'o bicho da ação ' + nome(bichoAcao), box: caixaV(bichoAcao), ms: malhas(bichoAcao), p: b3 && b3.getCenter(V()) }); }
    if (alvoObj && seen(alvoObj) && !(Sv && sub(alvoObj, S.g)) && alvoObj !== bichoAcao) { const b3 = caixa3(alvoObj); ASS.push({ rot: 'o alvo ' + nome(alvoObj), box: caixaV(alvoObj), ms: malhas(alvoObj), p: b3 && b3.getCenter(V()) }); }
    else if (alvoP && !alvoObj) { const s = tela(alvoP); if (s) ASS.push({ rot: 'o ponto do alvo', box: [s[0], s[1], s[0], s[1]], ms: null, p: alvoP }); }
    const ASSV = ASS.filter(a => a.box);

    // K5 FICHA SOBRE O ASSUNTO: ficha lateral (caixa − 4 px de folga) × máscara do assunto (raios na parte da caixa dele sob a ficha); ponto do alvo dentro = ERRO
    if (FICHAD.length && ASSV.length) G('FICHA SOBRE O ASSUNTO', () => { for (const f of FICHAD) { const fx0 = f.b[0] * 1080 + 4, fy0 = f.b[1] * 1920 + 4, fx1 = f.b[2] * 1080 - 4, fy1 = f.b[3] * 1920 - 4;
      for (const a of ASSV) { const ax0 = a.box[0] * 1080, ay0 = a.box[1] * 1920, ax1 = a.box[2] * 1080, ay1 = a.box[3] * 1920;
        if (!a.ms) { if (ax0 > fx0 && ax0 < fx1 && ay0 > fy0 && ay0 < fy1) add(`FICHA SOBRE O ASSUNTO: ficha "${f.n}" sobre ${a.rot} (máx 0, folga 4 px)`); continue; }
        const x0 = Math.max(fx0, ax0), y0 = Math.max(fy0, ay0), x1 = Math.min(fx1, ax1), y1 = Math.min(fy1, ay1); if (x1 <= x0 || y1 <= y0) continue;
        const st = Math.max(4, Math.sqrt((x1 - x0) * (y1 - y0) / 600)); let n = 0;
        for (let x = x0 + st / 2; x < x1; x += st) for (let y = y0 + st / 2; y < y1; y += st) if (tiroTela(x / 1080, y / 1920, null, a.ms)) n++;
        if (n) add(`FICHA SOBRE O ASSUNTO: ficha "${f.n}" sobre ${a.rot} (${n} ponto(s) da silhueta sob a ficha, um a cada ${Math.round(st)} px; máx 0, folga 4 px)`, n); } } });

    // K3 MÓVEL SOBRE O CORPO: em contato (tom.contato, ou clipe de sentar/deitar), raios câmera → cabeça, peito, pelve, mãos e pés; o desenho do móvel
    // em contato (o do alvo, ou o móvel de desenho a ≤ 25 cm da mão de contato ou da pelve sentada) por cima de algum deles: < 95% livres = ERRO
    if (Sv && tom) G('MÓVEL SOBRE O CORPO', () => { const acs = String(tom.acao || '') + ' ' + (tom.clipes || []).join(' '), senta = /sit|senta|sentad|deita|lying|bed|cama|chair|cadeira|sofa|couch/i.test(acs);
      if (!tom.contato && !senta) return; const refs = [tom.mao_osso ? pS(tom.mao_osso) : null, senta ? pelve : null].filter(Boolean), em = new Set();
      for (const m of moveis) { const bb = m.bb.clone().expandByScalar(.25); if (refs.some(p => bb.containsPoint(p))) em.add(m.o); if (alvoObj && (sub(alvoObj, m.o) || sub(m.o, alvoObj))) em.add(m.o); }
      if (!em.size) return; const B = ossosS(), tap = new Map(); let n = 0, nt = 0;
      const pts = [['cabeça', pS('Bip01_Head').add(V(0, .08, 0))], ['peito', pS(B.Bip01_Spine1 ? 'Bip01_Spine1' : 'Bip01_Spine')], ['pelve', pelve], ['mão E', pS('Bip01_L_Hand')], ['mão D', pS('Bip01_R_Hand')], ['pé E', pS('Bip01_L_Foot')], ['pé D', pS('Bip01_R_Foot')]].filter(x => x[1]);
      for (const [nm, p] of pts) { const r = tiro(p, doS, .1, CS); if (r && r.fora) continue; n++; if (!r) continue; const m = [...em].find(o => sub(r.h.object, o)); if (!m) continue; nt++; tap.set(m.userData.tile, (tap.get(m.userData.tile) || []).concat(nm)); }
      if (n && (n - nt) / n < .95) tap.forEach((l, t) => add(`MÓVEL SOBRE O CORPO: ${t} desenhado por cima de ${l.join(', ')} com o personagem em contato (${n - nt}/${n} pontos livres; mín 95%)`, (n - nt) / n)); });

    // C11 PRIMEIRO PLANO GRANDE na faixa livre do assunto: grade de 6 × 10 raios dentro da caixa de cada assunto; qualquer raio que acerta o que está
    // a > 1 m à frente dele (mais de 30 cm acima do chão) = ERRO (só com `primeiro_plano: motivo` na ficha)
    if (ASSV.length) G('PRIMEIRO PLANO GRANDE', () => { for (const a of ASSV) { if (!a.p || !a.ms) continue; const [x0, y0, x1, y1] = a.box.map(v => Math.min(1, Math.max(0, v))); if (x1 - x0 < .005 || y1 - y0 < .005) continue;
      const dA = prof(a.p), excl = a.ms.length ? (x => a.ms.includes(x)) : null, q = new Map(); let n = 0, pp = 0;
      for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) { const h = tiroTela(x0 + (i + .5) / 6 * (x1 - x0), y0 + (j + .5) / 10 * (y1 - y0), excl, CS); n++; if (!h) continue; const o = h.object;
        if (!CHAO(o) && !flag(o, 'gramaMotor') && h.point.y > .3 && prof(h.point) > dA + 1) { pp++; const nm = nome(o); q.set(nm, (q.get(nm) || 0) + 1); } }
      if (pp) add(`PRIMEIRO PLANO GRANDE: ${[...q].sort((u, w) => w[1] - u[1]).slice(0, 3).map(x => x[0]).join(', ')} sobre ${a.rot} (${pp}/${n} raios da caixa dele a mais de 1 m à frente; nunca na faixa livre do assunto)`, pp / n); } });

    // O7 BICHO DE QUINA (item da fala): quadro do meio, eixo maior da caixa orientada de cada objeto da ficha (≥ 1,3× o 2º eixo) a 50°–130° da direção da câmera
    if (meio && objFicha.length) G('BICHO DE QUINA', () => { const cd = cam.getWorldDirection(V());
      for (const id of objFicha) { let best = null; for (const o of instancias(id)) { if (o.userData.anim || !seen(o)) continue; const r = visivel(o, Sv && sub(o, S.g) ? doS : null); if (!best || r.f > best.f) best = { ...r, o }; }
        if (!best || best.f < .5) continue; const ob = obbDeObj(best.o); if (!ob) continue; const ord = [0, 1, 2].sort((u, w) => ob.e[w] - ob.e[u]); if (ob.e[ord[0]] < 1.3 * ob.e[ord[1]]) continue;
        const ang = Math.acos(Math.min(1, Math.abs(ob.u[ord[0]].dot(cd)))) * 180 / Math.PI;
        if (ang < 50) add(`BICHO DE QUINA: ${id} com o eixo maior a ${Math.round(ang)}° da direção da câmera (50°–130°: de lado para a câmera)`, ang); } });

    // O1 SPRITE FLUTUANDO: móvel de desenho sobre outro (centro xz no tampo, base acima da base do de baixo e até 30 cm acima do tampo): base do desenho
    // (caixa da peça) × tampo do de baixo (userData.tampo da caixa do jogo, senão o topo da caixa), |Δ| > 1 cm = ERRO
    G('SPRITE FLUTUANDO', () => { const L = []; scene.traverseVisible(o => { const u = o.userData || {}; if (!u.tile || typeof u.h !== 'number' || MOV_FORA.test(u.tile) || o.isInstancedMesh || !o.geometry) return;
        if (o.parent && o.parent.userData && o.parent.userData.tile === u.tile) return; o.updateMatrixWorld(true); if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if (!bb.isEmpty()) L.push({ o, n: u.tile, bb, top: bb.max.y - (u.h - (u.tampo ?? u.h)), sprite: !!o.isMesh }); });
      for (const a of L) { if (!a.sprite || a.bb.min.y < .05 || !FR.intersectsBox(a.bb)) continue;
        // pendurado na parede (painel perfurado sobre a bancada, EP63 23/12): a caixa do jogo é uma chapa de até 10 cm, não apoia no tampo
        if (a.o.userData.caixaJogo && Math.min(a.bb.max.x - a.bb.min.x, a.bb.max.z - a.bb.min.z) < .1) continue; const c = a.bb.getCenter(V()); let best = null;
        for (const b of L) { if (b === a || sub(a.o, b.o) || c.x < b.bb.min.x + .03 || c.x > b.bb.max.x - .03 || c.z < b.bb.min.z + .03 || c.z > b.bb.max.z - .03 || a.bb.min.y < b.bb.min.y + .05 || a.bb.min.y > b.top + .3) continue;
          const d = a.bb.min.y - b.top; if (!best || Math.abs(d) < Math.abs(best.d)) best = { b, d }; }
        if (best && Math.abs(best.d) > .01) add(`SPRITE FLUTUANDO: ${a.n} com a base do desenho ${Math.round(Math.abs(best.d) * 100)} cm ${best.d > 0 ? 'acima' : 'abaixo'} do tampo de ${best.b.n} (± 1 cm)`, best.d); } });

    // O1 ITEM NA PAREDE DO RECIPIENTE: item com `dentro` (userData.dentro, objetos[].dentro ou dentro da ficha): base (os 40 vértices mais baixos, raio para
    // baixo no recipiente e no que já está nele) no fundo ou no nível do conteúdo ± 1 cm; vértice abaixo da borda fora da caixa orientada do recipiente > 1 cm = atravessa a parede
    G('ITEM NA PAREDE DO RECIPIENTE', () => { const obD = (DECT(k).objetos || []).filter(e => e && typeof e === 'object' && e.dentro);
      for (const x of itens) { let d = flag(x.o, 'dentro'); if (!d) { const e = obD.find(e => baseId(e.id) === baseId(x.n)); if (e) d = e.dentro; } if (!d && temNaFicha(k, 'dentro', x.n)) d = true; if (!d) continue;
        const c = x.bb.getCenter(V()), dn = typeof d === 'string' ? d : null; let cand = [];
        if (dn) { cand = instancias(dn); scene.traverse(o => { if (o.userData && o.userData.uid === dn) cand.push(o); }); }
        if (!cand.length) cand = itens.filter(y => y !== x).map(y => y.o).concat(moveis.map(m => m.o));
        const cont = cand.filter(o => o !== x.o && !sub(x.o, o) && !sub(o, x.o) && seen(o)).map(o => ({ o, bb: new T3.Box3().setFromObject(o) }))
          .filter(q => !q.bb.isEmpty() && c.x > q.bb.min.x && c.x < q.bb.max.x && c.z > q.bb.min.z && c.z < q.bb.max.z && q.bb.min.y <= x.bb.min.y + .05).sort((u, w) => u.bb.getSize(V()).lengthSq() - w.bb.getSize(V()).lengthSq())[0];
        if (!cont) { if (dn) add(`ITEM NA PAREDE DO RECIPIENTE: ${x.n} fora de ${dn} ("dentro" declarado e o centro do item não cai no recipiente)`); continue; }
        const apoio = malhas(cont.o).concat(...itens.filter(y => y !== x && !sub(y.o, cont.o) && !sub(cont.o, y.o) && cont.bb.containsPoint(y.bb.getCenter(V()))).map(y => malhas(y.o)));
        const sides = new Map(), ox = obbDeObj(cont.o), P = []; let gap = Infinity, fora = 0;
        apoio.forEach(m => [].concat(m.material).forEach(mt => { if (mt && !sides.has(mt)) { sides.set(mt, mt.side); mt.side = T3.DoubleSide; } }));
        try { malhas(x.o).forEach(m => { if (m.isSkinnedMesh || !m.geometry || !m.geometry.attributes.position) return; const A = m.geometry.attributes.position, st = Math.max(1, Math.floor(A.count / 400));
            for (let i = 0; i < A.count; i += st) P.push(V().fromBufferAttribute(A, i).applyMatrix4(m.matrixWorld)); });
          P.sort((u, w) => u.y - w.y);
          for (const p of P.slice(0, 40)) { rayM.set(V(p.x, p.y + .12, p.z), DN); rayM.far = .6; const h = rayM.intersectObjects(apoio, false)[0]; if (h) gap = Math.min(gap, p.y - h.point.y); }
          rayM.far = Infinity;
          if (ox) for (const p of P) { if (p.y > cont.bb.max.y - .01) continue; const dd = p.clone().sub(ox.c); let o2 = 0; ox.u.forEach((u, i) => { if (Math.abs(u.y) < .7) o2 = Math.max(o2, Math.abs(dd.dot(u)) - ox.e[i]); }); if (o2 > fora) fora = o2; }
        } finally { sides.forEach((s, mt) => { mt.side = s; }); }
        if (gap < Infinity && Math.abs(gap) > .01) add(`ITEM NA PAREDE DO RECIPIENTE: ${x.n} em ${nome(cont.o)} com a base ${Math.round(Math.abs(gap) * 100)} cm ${gap > 0 ? 'acima do fundo (solto dentro)' : 'abaixo do fundo (atravessa)'} (± 1 cm do fundo ou do nível do conteúdo)`, gap);
        if (fora > .01) add(`ITEM NA PAREDE DO RECIPIENTE: ${x.n} atravessa a parede de ${nome(cont.o)} (${Math.round(fora * 100)} cm para fora, abaixo da borda)`, fora); } });

    // A13 PORTEIRA PELA METADE: peças de porta/porteira de várias peças do jogo (moveis.js) que se tocam = uma folha; peça fechada junto de aberta,
    // peças em lados diferentes, giro diferente (> 2°) ou fora da linha da dobradiça (> 2 cm: x igual no lado W, z igual no lado N) = ERRO
    if (PORTA.size) G('PORTEIRA PELA METADE', () => { const L = [];
      scene.traverseVisible(o => { const t = o.userData && o.userData.tile; if (!t || !PORTA.has(t) || !o.geometry || (o.parent && o.parent.userData && o.parent.userData.tile === t)) return; o.updateMatrixWorld(true);
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); if (bb.isEmpty() || !FR.intersectsBox(bb)) return;
        L.push({ o, t, ...PORTA.get(t), bb, q: o.getWorldQuaternion(new T3.Quaternion()), w: W(o) }); });
      const gr = L.map((_, i) => i), raiz = i => gr[i] === i ? i : (gr[i] = raiz(gr[i]));
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (L[i].k === L[j].k && L[i].bb.clone().expandByScalar(.1).intersectsBox(L[j].bb)) gr[raiz(i)] = raiz(j);
      const G2 = new Map(); L.forEach((x, i) => { const r = raiz(i); if (!G2.has(r)) G2.set(r, []); G2.get(r).push(x); });
      const num = t => t.replace(/^.*_/, '_');
      G2.forEach(g => { if (g.length < 2) return; const nm = g[0].n, fe = g.filter(x => x.est === 'd'), ab = g.filter(x => x.est === 'ab');
        if (fe.length && ab.length) { add(`PORTEIRA PELA METADE: ${nm} com peça fechada (${fe.map(x => num(x.t)).join(' ')}) e peça aberta (${ab.map(x => num(x.t)).join(' ')}) juntas (aberta = a folha inteira girada na dobradiça)`); return; }
        const lados = [...new Set(g.map(x => x.lado))]; if (lados.length > 1) { add(`PORTEIRA PELA METADE: ${nm} com peças da folha em lados diferentes (${lados.join(' e ')}): a folha inteira gira junto`); return; }
        const dr = Math.max(...g.map(x => x.q.angleTo(g[0].q))) * 180 / Math.PI, mesmoPai = g.every(x => x.o.parent === g[0].o.parent), ax = lados[0] === 'W' ? 'x' : 'z';
        const pv = mesmoPai ? Math.max(...g.map(x => x.o.position[ax])) - Math.min(...g.map(x => x.o.position[ax])) : Math.max(...g.map(x => x.w[ax])) - Math.min(...g.map(x => x.w[ax]));
        if (dr > 2 || pv > .02) add(`PORTEIRA PELA METADE: ${nm} com as peças da folha em giro (${Math.round(dr)}°) ou dobradiça (${Math.round(pv * 100)} cm) diferentes (máx 2° e 2 cm: a mesma folha girada na dobradiça)`, Math.max(dr, pv)); }); });

    // D9 CERCA ERRADA PARA O BICHO e O10 BICHO FORA DO CERCADO: cercados = regiões fechadas por cerca, porteira ou parede (grade de 25 cm, como o
    // __cercas do kit, lido aqui da cena: vale sem o kit). Bicho de fazenda vivo pela espécie; um cercado por espécie; gado só em arame farpado do jogo
    const ESPECIE = key => { const m = /^A_(cow|cowtex|bull|calf|pig|piglet|boar|hen|rooster|chick|sheep|sheeptex|sheared|ram|ramsheared|lamb|turkey|poult|rabbit|kitten)$/.exec(String(key || '')); if (!m) return null;
      const s = m[1]; return /cow|bull|calf/.test(s) ? 'gado' : /pig|boar/.test(s) ? 'porco' : /hen|rooster|chick/.test(s) ? 'galinha' : /sheep|sheared|ram|lamb/.test(s) ? 'ovelha' : /turkey|poult/.test(s) ? 'peru' : 'coelho'; };
    // cerca do jogo por espécie (R16, 19/12: gado = arame farpado fencing_01_19/20/21, com mourão); espécie sem linha aqui aceita qualquer cerca
    const CERCA_ESPECIE = { gado: { re: /^fencing_01_(19|20|21)$/, nome: 'arame farpado (fencing_01_19/20/21)' } };
    const VIVOS = bichos.map(o => ({ o, e: ESPECIE(o.userData.anim.key) })).filter(b => b.e);
    if (VIVOS.length) G('CERCADO', () => { const P = VIVOS.map(b => { const bb = caixa3(b.o, 0); return { ...b, bb, c: bb ? bb.getCenter(V()) : W(b.o) }; });
      const x0 = Math.min(...P.map(p => p.c.x)) - 25, x1 = Math.max(...P.map(p => p.c.x)) + 25, z0 = Math.min(...P.map(p => p.c.z)) - 25, z1 = Math.max(...P.map(p => p.c.z)) + 25;
      const BAR = []; scene.traverseVisible(m => { const t = (m.userData && m.userData.tile) || ''; if (!m.isMesh || !/fencing|fixtures_doors_fences|walls_/.test(t) || (m.parent && m.parent.userData && m.parent.userData.tile === t)) return;
        const bb = new T3.Box3().setFromObject(m); if (!bb.isEmpty() && bb.max.x > x0 && bb.min.x < x1 && bb.max.z > z0 && bb.min.z < z1 && bb.min.y < 1) BAR.push({ t, bb }); });
      if (!BAR.length) return; const CL = .25, NX = Math.ceil((x1 - x0) / CL), NZ = Math.ceil((z1 - z0) / CL), M = new Int8Array(NX * NZ), SEG = new Map();
      BAR.forEach((b, bi) => { const a0 = Math.max(0, Math.floor((b.bb.min.x - .06 - x0) / CL)), a1 = Math.min(NX - 1, Math.floor((b.bb.max.x + .06 - x0) / CL)), c0 = Math.max(0, Math.floor((b.bb.min.z - .06 - z0) / CL)), c1 = Math.min(NZ - 1, Math.floor((b.bb.max.z + .06 - z0) / CL));
        for (let a = a0; a <= a1; a++) for (let c = c0; c <= c1; c++) { const i = c * NX + a; M[i] = 1; if (!SEG.has(i)) SEG.set(i, []); SEG.get(i).push(bi); } });
      const LB = new Int32Array(NX * NZ), Q = new Int32Array(NX * NZ), FORA = new Set(); let lab = 0;
      for (let s = 0; s < NX * NZ; s++) { if (M[s] || LB[s]) continue; lab++; let h = 0, t = 0, borda = false; Q[t++] = s; LB[s] = lab;
        while (h < t) { const i = Q[h++], a = i % NX, c = (i / NX) | 0; if (a === 0 || c === 0 || a === NX - 1 || c === NZ - 1) borda = true;
          for (const j of [a > 0 ? i - 1 : -1, a < NX - 1 ? i + 1 : -1, c > 0 ? i - NX : -1, c < NZ - 1 ? i + NX : -1]) if (j >= 0 && !M[j] && !LB[j]) { LB[j] = lab; Q[t++] = j; } }
        if (borda) FORA.add(lab); }
      const cel = p => { const a = Math.floor((p.x - x0) / CL), c = Math.floor((p.z - z0) / CL); for (let r = 0; r < 3; r++) for (let da = -r; da <= r; da++) for (let dc = -r; dc <= r; dc++) { const aa = a + da, cc = c + dc;
        if (aa < 0 || cc < 0 || aa >= NX || cc >= NZ) continue; const i = cc * NX + aa; if (!M[i]) return FORA.has(LB[i]) ? 0 : LB[i]; } return 0; };
      P.forEach(p => { p.pen = cel(p.c); p.vis = !!(p.bb && FR.intersectsBox(p.bb)) && (() => { const b = caixa(cantos(p.bb)); return b && dentro(b) > .3; })(); });
      const PEN = new Map(); P.forEach(p => { if (p.pen) PEN.set(p.pen, (PEN.get(p.pen) || []).concat(p)); });
      const ESP = new Map(); PEN.forEach((L2, id) => { const c = new Map(); L2.forEach(p => c.set(p.e, (c.get(p.e) || 0) + 1)); const [e, n] = [...c].sort((u, w) => w[1] - u[1])[0]; if (n * 2 > L2.length) ESP.set(id, e); });
      PEN.forEach((L2, id) => { if (!L2.some(p => p.vis)) return; const es = [...new Set(L2.map(p => p.e))];
        if (es.length > 1) add(`CERCA ERRADA PARA O BICHO: cercado com ${es.length} espécies (${es.map(e => e + ' ×' + L2.filter(p => p.e === e).length).join(', ')}): um cercado por espécie`, es.length);
        for (const e of es) { const R = CERCA_ESPECIE[e]; if (!R) continue; const ts = new Set();
          for (let i = 0; i < LB.length; i++) { if (LB[i] !== id) continue; const a = i % NX; for (const j of [a > 0 ? i - 1 : -1, a < NX - 1 ? i + 1 : -1, i - NX, i + NX]) { if (j < 0 || j >= M.length || !M[j]) continue;
            (SEG.get(j) || []).forEach(bi => { const t = BAR[bi].t; if (!/fixtures_doors_fences|walls_/.test(t)) ts.add(t); }); } }
          const erradas = [...ts].filter(t => !R.re.test(t)); if (erradas.length) add(`CERCA ERRADA PARA O BICHO: cercado de ${e} com ${erradas.slice(0, 4).join(', ')} (cerca do jogo para ${e}: ${R.nome})`); } });
      for (const p of P) { if (!p.vis || (tom && tom.acao && p.o === bichoAcao)) continue; const tem = [...ESP].filter(([, e]) => e === p.e).map(([id]) => id); if (!tem.length) continue;
        if (!p.pen) add(`BICHO FORA DO CERCADO: ${nome(p.o)} (${p.e}) fora do cercado da espécie`); else if (!tem.includes(p.pen)) add(`BICHO FORA DO CERCADO: ${nome(p.o)} (${p.e}) no cercado de ${ESP.get(p.pen) || 'outra espécie'}`); } });

    // O11 ZUMBIS IGUAIS: zumbis do motor (E.Z) no quadro (cabeça, pelve e pés: ≥ 30% da caixa dentro); chave sexo + roupa (camadas, peças, mochila) + cabelo;
    // > 2 iguais = ERRO; pele em cor chapada verde (motor antigo) = ERRO
    G('ZUMBIS IGUAIS', () => { const vz = []; for (const z of (E.Z || [])) { if (!z || !z.g || !z.o || !z.g.visible || !seen(z.g)) continue; const b = z.pz && z.pz.bones;
        const bx = caixa(b ? ['Bip01_Head', 'Bip01_Pelvis', 'Bip01_L_Foot', 'Bip01_R_Foot'].filter(n => b[n]).map(n => W(b[n])) : [W(z.g)]); if (bx && dentro(bx) >= .3) vz.push(z); }
      const chave = o => [o.sex || 'M', JSON.stringify(o.layers || []), JSON.stringify(o.wear || []), JSON.stringify(o.pack || null), o.hair || '-', o.hairColor || '-'].join('|'), grp = new Map();
      vz.forEach(z => { const kk = chave(z.o); grp.set(kk, (grp.get(kk) || []).concat(z)); });
      grp.forEach(L => { if (L.length > 2) add(`ZUMBIS IGUAIS: ${L.length} zumbis iguais no quadro ("${L[0].o.nome || 'zumbi'}": mesmo sexo, roupa e cabelo; máx 2)`, L.length); });
      for (const z of vz) { const p = z.o.skin; if (typeof p !== 'string' || !/^#/.test(p)) continue; const c = new T3.Color(p); if (c.g > c.r * 1.08 && c.g > c.b * 1.08) add(`ZUMBIS IGUAIS: zumbi "${z.o.nome || ''}" com a pele verde ${p} (pele do jogo, nunca verde)`); } });

    // C4 SPRITE PIXELADO: px da saída por texel no que está no quadro. Desenho do jogo (sprite, chão; mapa projetado): mediana, pela área na tela, do maior
    // valor singular da transformação texel → tela dos triângulos (até 64 por malha) > 5 px = ERRO. Malha 3D: maior lado da caixa na tela ÷ texels da
    // textura no eixo maior (largura × repeat) > 2 px = ERRO (a malha do jogo usa pedaços pequenos da textura como paleta: o triângulo não mede zoom)
    G('SPRITE PIXELADO', () => { const T = [V(), V(), V()], U = [new T3.Vector2(), new T3.Vector2(), new T3.Vector2()], sc = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], pv = V(), MI = new T3.Matrix4();
      const px = (p, s) => { pv.copy(p).project(cam); s[0] = (pv.x + 1) / 2 * 1080; s[1] = (1 - pv.y) / 2 * 1920; s[2] = pv.z; };
      const tex = o => { const mt = [].concat(o.material)[0], mp = mt && mt.map, im = mp && mp.image, w = im && (im.width || im.videoWidth), hh = im && (im.height || im.videoHeight); return w && hh ? { mp, w, hh } : null; };
      const desenho = (o, M) => { const tx = tex(o); if (!tx) return null; const g = o.geometry, P = g && g.attributes.position, UV = g && g.attributes.uv; if (!P || !UV) return null;
        const I = g.index, nT = Math.floor((I ? I.count : P.count) / 3), st = Math.max(1, Math.floor(nT / 64)), kx = tx.w * Math.abs(tx.mp.repeat.x), ky = tx.hh * Math.abs(tx.mp.repeat.y), L = [];
        for (let t = 0; t < nT; t += st) { let ok = true; for (let q = 0; q < 3; q++) { const vi = I ? I.getX(t * 3 + q) : t * 3 + q; T[q].fromBufferAttribute(P, vi).applyMatrix4(M); U[q].fromBufferAttribute(UV, vi); px(T[q], sc[q]);
            if (sc[q][2] > 1 || sc[q][2] < -1) { ok = false; break; } } if (!ok) continue;
          const cx = (sc[0][0] + sc[1][0] + sc[2][0]) / 3, cy = (sc[0][1] + sc[1][1] + sc[2][1]) / 3; if (cx < 0 || cx > 1080 || cy < 0 || cy > 1920) continue;
          const e1 = [sc[1][0] - sc[0][0], sc[1][1] - sc[0][1]], e2 = [sc[2][0] - sc[0][0], sc[2][1] - sc[0][1]], t1 = [(U[1].x - U[0].x) * kx, (U[1].y - U[0].y) * ky], t2 = [(U[2].x - U[0].x) * kx, (U[2].y - U[0].y) * ky];
          const dt = t1[0] * t2[1] - t2[0] * t1[1], aS = Math.abs(e1[0] * e2[1] - e2[0] * e1[1]) / 2; if (Math.abs(dt) / 2 < 2 || aS < 16) continue;
          const a = (e1[0] * t2[1] - e2[0] * t1[1]) / dt, b = (e2[0] * t1[0] - e1[0] * t2[0]) / dt, c = (e1[1] * t2[1] - e2[1] * t1[1]) / dt, d = (e2[1] * t1[0] - e1[1] * t2[0]) / dt;
          const S2 = a * a + b * b + c * c + d * d, D = a * d - b * c; L.push({ r: Math.sqrt((S2 + Math.sqrt(Math.max(0, S2 * S2 - 4 * D * D))) / 2), aS, c: T[0].clone().add(T[1]).add(T[2]).multiplyScalar(1 / 3) }); }
        if (!L.length) return null; L.sort((u, w) => u.r - w.r); const tot = L.reduce((s, x) => s + x.aS, 0); let acc = 0; for (const x of L) { acc += x.aS; if (acc >= tot / 2) return x; } return L[L.length - 1]; };
      const malha3d = o => { const tx = tex(o); if (!tx) return null; const g = o.geometry, P = g && g.attributes.position; if (!P) return null; const st = Math.max(1, Math.floor(P.count / 600)), s = [0, 0, 0];
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < P.count; i += st) { T[0].fromBufferAttribute(P, i); if (o.isSkinnedMesh) o.applyBoneTransform(i, T[0]); T[0].applyMatrix4(o.matrixWorld); px(T[0], s); if (s[2] > 1 || s[2] < -1) continue;
          x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); }
        if (x1 < x0 || x1 < 0 || x0 > 1080 || y1 < 0 || y0 > 1920) return null; return { r: Math.max(x1 - x0, y1 - y0) / Math.max(tx.w * Math.abs(tx.mp.repeat.x), tx.hh * Math.abs(tx.mp.repeat.y)) }; };
      const pior = new Map(), nota = (nm, r, sp) => { if (r <= (sp ? MAXPX : MAX3D)) return; const v = pior.get(nm); if (!v || r > v.r) pior.set(nm, { r, sp }); };
      // desenho do jogo: ladrilho (userData.tile) ou textura de assets/tiles (vegetação e placa do Sandbox vêm só com o uid)
      const src = o => { const t = tex(o), im = t && t.mp.image; return (im && im.src) || ''; }, ehDesenho = o => !!flag(o, 'tile') || /\/assets\/tiles\//.test(src(o));
      const ZG = new Map((E.Z || []).filter(z => z && z.g).map(z => [z.g, z])), zumbi = o => { for (let p = o; p; p = p.parent) if (ZG.has(p)) return ZG.get(p); return null; };
      const rot = o => { const z = zumbi(o); if (z) return 'zumbi "' + ((z.o && z.o.nome) || '') + '"'; const n = nome(o), f = src(o).split('/').pop().replace(/\.png$/, ''); return f && !n.includes(f) && /\/assets\/tiles\//.test(src(o)) ? n + ' (' + f + ')' : n; };
      for (const o of CAND) { if (o.isSprite || o.isInstancedMesh || !o.isMesh) continue; const sp = ehDesenho(o);
        if (!sp) { const b = malha3d(o); if (b) nota(rot(o), b.r, false); continue; }
        const b = desenho(o, o.matrixWorld); if (!b || b.r <= MAXPX) continue; const r = tiro(b.c, x => x === o || sub(x, o)); if (r && !r.fora) continue; nota(rot(o), b.r, true); }
      for (const m of FLOORS) { if (!m.isInstancedMesh) continue; let feitos = 0; for (let i = 0; i < m.count && feitos < 2; i++) { m.getMatrixAt(i, MI); MI.premultiply(m.matrixWorld); pv.setFromMatrixPosition(MI).project(cam);
          if (pv.z > 1 || pv.x < -.9 || pv.x > .9 || pv.y < -.9 || pv.y > .9) continue; feitos++; const b = desenho(m, MI); if (b) nota('chão ' + nome(m), b.r, true); } }
      pior.forEach((v, nm) => add(`SPRITE PIXELADO: ${nm} com ${v.r.toFixed(1).replace('.', ',')} px por texel na saída 1080 (${v.sp ? `desenho do jogo: máx ${String(MAXPX).replace('.', ',')}` : 'malha 3D: máx 2'})`, v.r)); });

    // D13 FORA DA FICHA: personagem à vista (≥ 30% dos 5 pontos) sem "S" em quem; ator de outra tomada (não desta: objetos, mãos, alvo) ≥ 30% à
    // vista (fora o que está na mão ou no corpo); humanoide (zumbi, NPC, manequim, espantalho) ≥ 30% à vista sem papel na ficha; item do mesmo tipo do da fala
    // a < 2 m do alvo = AVISO
    if (TOM) G('FORA DA FICHA', () => { const d = DECT(k); if (!d || !Object.keys(d).length) return; const idsDe = t => (t.objetos || []).map(e => typeof e === 'string' ? e : e && e.id).filter(x => typeof x === 'string' && x);
      const daqui = new Set([...idsDe(d), ...Object.values(d.maos_inicio || {}), ...(d.acoes || []).flatMap(a => [a && a.pega && a.pega.item, a && a.larga && a.larga.item]), d.bicho_acao].filter(x => typeof x === 'string' && x).map(baseId));
      if (Sv && Array.isArray(d.quem) && !d.quem.includes('S')) { const B = ossosS(); let n = 0;
        for (const p of [pS('Bip01_Head').add(V(0, .08, 0)), pS(B.Bip01_Spine1 ? 'Bip01_Spine1' : 'Bip01_Spine'), pelve, pS('Bip01_L_Foot'), pS('Bip01_R_Foot')]) { if (!p) continue; const r = tiro(p, doS, .1, CS); if (!r) n++; }
        if (n / 5 >= .3) add(`FORA DA FICHA: personagem no quadro (${n}/5 pontos à vista) e a ficha não tem "S" em quem`, n / 5); }
      // objeto marcado de outra tomada = o ator dela: item que a ação pega ou larga, bicho da ação, objeto posto só para ela ({ id, onde }). O objeto
      // citado em "objetos" como texto é o que precisa aparecer (D6), não marca: o lampião do píer segue no lugar nas outras tomadas (continuidade)
      const marcados = t => [...(t.acoes || []).flatMap(a => [a && a.pega && a.pega.item, a && a.larga && a.larga.item]), t.bicho_acao, ...(t.objetos || []).filter(e => e && typeof e === 'object' && e.onde).map(e => e.id)].filter(x => typeof x === 'string' && x.includes('.'));
      const outros = new Map(); (TOM || []).forEach((t, i) => { const kk = t.T ?? i; if (kk === k) return; marcados(t).forEach(id => { const b = baseId(id); if (!daqui.has(b) && !outros.has(b)) outros.set(b, { id, T: kk }); }); });
      for (const [, { id, T: kk }] of outros) { let best = null; for (const o of instancias(id)) { if (!seen(o) || o.userData.maoItem || (Sv && sub(o, S.g))) continue; const r = visivel(o); if (!best || r.f > best.f) best = { ...r, o }; }
        if (best && best.f >= .3) add(`FORA DA FICHA: ${id} (ator da T${kk}) ${Math.round(best.f * 100)}% à vista e fora da ficha desta tomada`, best.f); }
      const papel = /zumbi|zombie|npc|manequim|mannequin|espantalho|scarecrow|sobrevivente|pessoa|humano|bandido/i.test(JSON.stringify(d)) || (Array.isArray(d.quem) && d.quem.some(q => q !== 'S'));
      if (!papel) { const H = new Set(), ZG = new Map((E.Z || []).filter(z => z && z.g).map(z => [z.g, z]));
        scene.traverseVisible(m => { if (!m.isSkinnedMesh || flag(m, 'anim') || !m.skeleton || !m.skeleton.bones.some(b => b.name === 'Bip01_Head')) return; let r = m; while (r.parent && r.parent !== scene) r = r.parent; if (!(Sv && r === S.g)) H.add(r); });
        scene.traverseVisible(o => { const t = String((o.userData && (o.userData.tile || o.userData.item)) || ''); if (/location_farm_accesories_01_36$|location_shop_mall_01_(6[5-9]|7[0-8])$|manequim|mannequin|scarecrow/i.test(t) && !(o.parent && flag(o.parent, 'tile') === t)) H.add(o); });
        for (const o of H) { const r = visivel(o); if (r.f >= .3) add(`FORA DA FICHA: humanoide ${ZG.has(o) ? 'zumbi "' + (ZG.get(o).o && ZG.get(o).o.nome || '') + '"' : nome(o)} ${Math.round(r.f * 100)}% à vista sem papel na ficha (manequim, espantalho, zumbi ou NPC só com papel na ficha)`, r.f); } }
      const ap = alvoObj && seen(alvoObj) ? (caixa3(alvoObj) || new T3.Box3().setFromCenterAndSize(W(alvoObj), V())).getCenter(V()) : alvoP;
      if (ap) { const tipoI = n => baseId(n).split(/[_.]/)[0], tf = new Set([...daqui].map(tipoI)), quemU = new Set((tom && tom.quem) || []);
        for (const x of itens) { if (!tf.has(tipoI(x.n)) || NATURAL.test(x.n) || quemU.has(x.o.uuid) || (alvoObj && (sub(x.o, alvoObj) || sub(alvoObj, x.o)))) continue; const c = x.bb.getCenter(V()), dd = Math.hypot(c.x - ap.x, c.z - ap.z);
          if (dd >= 2 || visivel(x.o).f < .3) continue; add(`FORA DA FICHA: item igual ao da fala (${x.n}) a ${f2(dd)} m do alvo (confunde qual é o da fala)`); } } });
    return out; };
  return { CUTS: window.__CUTS || [], INTRO: Math.max(window.__INTRO || 0, window.__TRANS_END || 0), DUR: window.__DUR || 40, agua: AGUA.map(a => a.n), wall: WALL_H, kit: !!window.__SONS };
}, { TOM });

// ---------------------------------------------------------------- amostras: 1º (+2), meio, último (−2) e 1 a cada 1 s
const END = Math.round(INI.DUR * 30), lo = a0 != null ? Math.round(+a0 * 30) : 0, hi = a1 != null ? Math.round(+a1 * 30) : END;
const AM = []; INI.CUTS.forEach((c, k) => { const f0 = Math.max(c, INI.INTRO), f1 = k + 1 < INI.CUTS.length ? INI.CUTS[k + 1] : END; if (f1 - f0 < 6) return;
  const fs = new Map([[f0 + 2, 'primeiro'], [Math.round((f0 + f1) / 2), 'meio'], [f1 - 3, 'ultimo']]); for (let f = f0 + 30; f < f1 - 3; f += 30) if (!fs.has(f)) fs.set(f, 'seg');
  [...fs].filter(([f]) => f >= lo && f <= hi).sort((a, b) => a[0] - b[0]).forEach(([f, tipo]) => AM.push({ f, k, tipo })); });
// amostras "palavra:" (ITEM CITADO SEM IMAGEM no quadro da palavra): fala com demonstrativo + item ("esse peixe", "o mesmo peixe"); quadro da palavra e +0,5 s
const ASSUNTOS = { peixe: 'fish|bass|bluegill|perch|crappie|catfish|sunfish|pike|trout|carp|drum|walleye', peixes: 'fish|bass|bluegill|perch|crappie|catfish|sunfish|pike|trout|carp|drum|walleye', robalo: 'bass',
  lixo: 'trash|junk', vara: 'fishingrod|rod', boia: 'bobber', lampiao: 'lantern', cesto: 'basket', isca: 'bait|worm|lure', machado: 'axe', faca: 'knife', galinha: 'chicken|hen', vaca: 'cow', porco: 'pig' };
const PALQ = await page.evaluate(A => { const E = window.EP || {}, TXT = window.TXT || [], OFF = E.OFF ?? 0, out = [], sa = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  TXT.forEach((t, i) => { const rx = /\b(esse|este|essa|esta|aquele|aquela|o mesmo|a mesma|os mesmos|as mesmas)\s+(\p{L}+)/gu; let m; const st = sa(t || '');
    while ((m = rx.exec(st))) { const nm = m[2]; if (!A[nm]) continue; const p = m.index + m[0].length - nm.length, w = st.slice(0, p).split(/\s+/).filter(Boolean).length,
      dur = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i], seg = E.PAL && E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / st.length * Math.max(.5, dur - ((E.pausas || [])[i] || 0));
      out.push({ i, pal: nm, rx: A[nm], f: Math.round((E.T[i] + OFF) * 30) + Math.round(seg * 30) }); } });
  return out; }, ASSUNTOS).catch(() => []);
PALQ.forEach(q => { for (const d of [0, 15]) { const f = q.f + d; if (f < lo || f > hi) continue; const k = INI.CUTS.filter(c => c <= f).length - 1; if (k !== q.i) continue; AM.push({ f, k, tipo: 'palavra:\u0001' + q.rx + '\u0001' + q.pal }); } });
AM.sort((a, b) => a.f - b.f);
const ACH = [], INFO = [], VIS = { tom: 0, cercas: 0, plantas: 0, n: 0 }, ALT = [], OBJ = new Map(), ROUPA = new Map(), DL = [];
await page.evaluate(() => { window.__SEMDESENHO_ANT = window.__SEMDESENHO; window.__SEMDESENHO = true; });
// REVISÃO SÓ DO QUE MUDOU (22/12): PZ_FAIXAS="12.1-18.4,40-48" (segundos) mede só esses trechos; quem decide é o revisar.py, pela impressão digital
const FX = (process.env.PZ_FAIXAS || '').split(',').filter(Boolean).map(x => x.split('-').map(Number)), fora = t => FX.length > 0 && !FX.some(([a, b]) => t >= a && t <= b);
for (const a of AM) { if (fora(a.f / 30)) continue; await page.evaluate(t => window.__seek(t), a.f / 30);
  const r = await page.evaluate(([k, tipo]) => window.__g4(k, tipo), [a.k, a.tipo]); if (!r || r.oculto) continue; VIS.n++; if (r.tom) VIS.tom++; if (r.cercas) VIS.cercas++; if (r.plantas) VIS.plantas++;
  r.A.forEach(x => { if (/^INFO:/.test(x.m)) { if (!INFO.includes(x.m)) INFO.push(x.m); return; } ACH.push({ t: a.f / 30, k: a.k, m: x.m, v: x.v }); });
  if (r.altura) ALT.push({ t: a.f / 30, k: a.k, ...r.altura });
  if (r.chao) DL.push({ t: a.f / 30, k: a.k, chao: r.chao, mao: r.mao || [], pos: r.pos });
  (r.objs || []).forEach(o => { const key = a.k + '|' + o.u; if (!OBJ.has(key)) OBJ.set(key, []); OBJ.get(key).push({ t: a.f / 30, ...o }); });
  if (r.roupa) { if (!ROUPA.has(a.k)) ROUPA.set(a.k, { t: a.f / 30, r: r.roupa.join(','), n: r.roupaNome || '' }); } }
await page.evaluate(() => { window.__SEMDESENHO = window.__SEMDESENHO_ANT; });
if (process.env.G4_PERF) console.log('perf ms:', JSON.stringify(await page.evaluate(() => Object.fromEntries(Object.entries(window.__g4perf || {}).map(([k, v]) => [k, Math.round(v)])))));
const TEMPO = (Date.now() - T0) / 1000;
await browser.close();

// ---------------------------------------------------------------- portões entre amostras
// V3: altura do corpo em pé ÷ altura do andar (a maior medida em pé do vídeo)
if (ALT.length) { const a = ALT.reduce((m, x) => x.h > m.h ? x : m), r = a.h / a.andar; if (Math.abs(r - .6) > .02) ACH.push({ t: a.t, k: a.k, m: `ESCALA FORA DO JOGO: personagem ${a.h.toFixed(3)} ÷ andar ${a.andar.toFixed(3)} = ${r.toFixed(3)} (jogo 0,60 ± 0,02)` }); }
else INFO.push('INFO: nenhum quadro com o personagem em pé (idle) nas amostras: ESCALA FORA DO JOGO não medida');
// O2: objeto solto andou na tomada (xz > 5 cm) sem mão a ≤ 10 cm nem `anima`
OBJ.forEach((L, key) => { if (L.length < 2) return; const k = +key.split('|')[0], o0 = L[0];
  for (const o of L.slice(1)) { const d = Math.hypot(o.x - o0.x, o.z - o0.z); if (d <= .05 || o.anima || o0.anima || Math.min(o.mao, o0.mao) <= .1) continue;
    ACH.push({ t: o.t, k, m: `OBJETO SE MOVEU: ${o.n} andou ${Math.round(d * 100)} cm na tomada sem mão a ≤ 10 cm (declare "anima" na ficha)` }); break; } });
// OBJETO EM DOIS LUGARES (21/12, 3ª revisão do EP60 N-1, regras N4/O2: o robalo deitado no píer na T2 e na T10 enquanto ele carrega "o mesmo peixe"
// no acampamento na T6–T8): o mesmo item solto (mesmo uuid, mesmo lugar ± 0,5 m) à vista numa tomada antes e numa depois de outra em que o mesmo tipo
// está na mão a > 5 m dali, sem "larga" desse tipo a ≤ 5 m dali entre elas = o objeto único em dois lugares. Correção: tirar o item do chão depois que
// ele pega (o kit esconde) ou usar outro item no chão
{ if (process.env.PZ_DEBUG) DL.forEach(d => console.log('debug dois lugares:', d.k, JSON.stringify(d.mao), JSON.stringify(d.pos), JSON.stringify(d.chao.map(c => [c.n, c.u.slice(0, 6), c.x, c.z, c.f]))));
  const tp = n => String(n || '').toLowerCase().replace(/^[a-z]+\./, '').split(/[_.]/)[0], larga = (k, t) => ((((TOM || []).find(x => x.T === k) || (TOM || [])[k] || {}).acoes) || []).some(a => a && a.larga && tp(a.larga.item) === t);
  const vistos = new Map(); DL.forEach(d => d.chao.forEach(c => { if (!vistos.has(c.u)) vistos.set(c.u, []); vistos.get(c.u).push({ ...c, k: d.k, t: d.t }); }));
  const ja = new Set();
  vistos.forEach(L => { for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) { const A = L[a], B = L[b]; if (B.k - A.k < 2 || Math.hypot(A.x - B.x, A.z - B.z) > .5) continue; const t = tp(A.n);
    const meio = DL.find(d => d.k > A.k && d.k < B.k && d.pos && d.mao.some(m => tp(m) === t) && Math.hypot(d.pos[0] - A.x, d.pos[1] - A.z) > 5);
    if (!meio || ja.has(A.u + t)) continue; let solto = false; for (let k = meio.k; k <= B.k; k++) { const pk = DL.find(d => d.k === k && d.pos); if (larga(k, t) && pk && Math.hypot(pk.pos[0] - A.x, pk.pos[1] - A.z) <= 5) solto = true; } if (solto) continue; ja.add(A.u + t);
    ACH.push({ t: B.t, k: B.k, m: `OBJETO EM DOIS LUGARES: ${A.n} no chão em (${A.x}, ${A.z}) na T${A.k} e de novo na T${B.k}, e o mesmo ${t} na mão na T${meio.k} a ${Math.round(Math.hypot(meio.pos[0] - A.x, meio.pos[1] - A.z))} m dali (sem "larga" dele ali entre elas): tirar do chão depois que ele pega, ou outro item` }); } }); }
// N5 (Bruno, 22/12): no mesmo cenário a roupa não muda (personagem a ≤ 3 m de onde estava na tomada anterior)
{ const L = [...ROUPA].sort((a, b) => a[0] - b[0]), P = k => { const v = DL.filter(d => d.k === k && d.pos); return v.length ? [0, 1].map(j => v.reduce((t, d) => t + d.pos[j], 0) / v.length) : null; };
  for (let i = 1; i < L.length; i++) { const a = P(L[i - 1][0]), b = P(L[i][0]); if (a && b && L[i][1].n !== L[i - 1][1].n && Math.hypot(a[0] - b[0], a[1] - b[1]) <= 3)
    ACH.push({ t: L[i][1].t, k: L[i][0], m: `ROUPA TROCOU NO MESMO CENÁRIO: T${L[i - 1][0]} '${L[i - 1][1].n}' → T${L[i][0]} '${L[i][1].n}' no mesmo lugar (mesmo momento = mesma roupa)` }); } }
// N5: roupa igual em todas as tomadas
{ const L = [...ROUPA].sort((a, b) => a[0] - b[0]); for (let i = 1; i < L.length; i++) if (L[i][1].r !== L[i - 1][1].r && L[i][1].n === L[i - 1][1].n) ACH.push({ t: L[i][1].t, k: L[i][0], m: `ROUPA TROCOU: T${L[i - 1][0]} [${L[i - 1][1].r}] → T${L[i][0]} [${L[i][1].r}] (troca só decupada)` }); }
if (!VIS.tom) INFO.push('INFO: sem window.__tomada (episódio sem o kit projeto/tomada.js): ALVO CORTADO, ASSUNTO TAPADO do bicho e do alvo, ASSUNTO PEQUENO do bicho pulados; BICHO DE FUNDO sem o bicho da ação (fora o que está a ≤ 3 m)');
if (!VIS.cercas) INFO.push('INFO: sem window.__cercas: PERSONAGEM NA CERCA pulado');
if (!VIS.plantas) INFO.push('INFO: sem window.__plantas: PLANTA NO PERSONAGEM pulado');
if (!TOM) INFO.push('INFO: sem epNN.tomadas.json: ITEM CITADO SEM IMAGEM, ASSUNTO PEQUENO do objeto e objetos no ALVO CORTADO pulados');
ERRP.forEach(e => ACH.push({ t: 0, k: 0, m: 'ERRO NA PÁGINA: ' + e }));

// ---------------------------------------------------------------- junta, exceções e saída
const sem = m => m.replace(/\d+([.,]\d+)?/g, '#');
const G = []; ACH.sort((a, b) => a.k - b.k || (sem(a.m) < sem(b.m) ? -1 : sem(a.m) > sem(b.m) ? 1 : a.t - b.t));
for (const x of ACH) { const L = G[G.length - 1]; if (L && L.k === x.k && L.c === sem(x.m) && x.t - L.t1 <= 1.15) { L.t1 = x.t; L.n++; } else G.push({ k: x.k, c: sem(x.m), m: x.m, t0: x.t, t1: x.t, n: 1 }); }
G.sort((a, b) => a.t0 - b.t0);
const CAM_EXC = /^(ASSUNTO PEQUENO(?! NA MÃO)|ALVO CORTADO OU SOB A INTERFACE|ASSUNTO FORA DO CENTRO|BICHO DE FUNDO CORTADO|BICHO DE FUNDO SOB A INTERFACE)/;
// FORA DA FICHA do item igual ao da fala perto do alvo é AVISO (D13); o resto é ERRO
const AVISO_SO = /^(PORTÃO NÃO RODOU|FORA DA FICHA: item igual)/;
const ficha = k => (TOM || []).find(t => t.T === k) || (TOM || [])[k] || {};
G.forEach(w => { const ac = (MAN.aceitos || []).find(([a, b, ini]) => (a == null || w.t0 >= a - .05) && (b == null || w.t1 <= b + .05) && w.m.startsWith(ini));
  const ce = !ac && CAM_EXC.test(w.m) && ficha(w.k).camera && ficha(w.k).camera.excecao, pp = !ac && /^PRIMEIRO PLANO GRANDE/.test(w.m) && ficha(w.k).primeiro_plano;
  w.nivel = ac || ce || pp ? 'ACEITO' : AVISO_SO.test(w.m) ? 'AVISO' : 'ERRO';
  if (ac) w.m += `  [aceito: ${ac[3]}]`; else if (ce) w.m += `  [aceito: camera.excecao T${w.k}: ${ce}]`; else if (pp) w.m += `  [aceito: primeiro_plano: ${pp}]`; });
const f1 = x => x.toFixed(1).replace('.', ',');
const nE = G.filter(w => w.nivel === 'ERRO').length;
console.log(`PORTÕES DA CENA (raios e caixas) — episódio ${ep}: ${AM.length} amostras em ${INI.CUTS.length} tomadas`);
G.forEach(w => console.log(`${w.nivel.padEnd(6)} ${f1(w.t0).padStart(5)} s${w.t1 > w.t0 + .01 ? ' a ' + f1(w.t1).padStart(5) + ' s' : '          '}  ${w.m} — cena ${w.k}`));
INFO.forEach(x => console.log(x));
console.log(`tempo: ${TEMPO.toFixed(1)} s (${AM.length} amostras; água: ${INI.agua.join(', ') || 'nenhuma'})`);
console.log(`${nE} erro(s)`);
if (nE) process.exitCode = 1;
