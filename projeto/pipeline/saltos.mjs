// saltos.mjs — R30 (19/12, revisão total do EP58): acha troca de animação sem ponte (pose que pula num quadro).
// Uso, na pasta projeto/:  node pipeline/saltos.mjs NN [t0 t1] [--08]   (segundos do vídeo, com a abertura; padrão: o vídeo todo)
//   --08 (ou PZ_TESTE08=1): TESTE 0,8 (P12) — roda com as tomadas × 0,8 (T, END, PAL e pausas do cfg) e toda reprovação sai com "TESTE 0,8:".
// Para cada quadro mede quanto cabeça e mãos andam EM VOLTA DA PELVE (a pose, sem o deslocamento do corpo) e quanto a pelve anda.
// Lista os saltos de pose acima de 5 cm num quadro que não são corte de tomada. Movimento rápido de verdade (martelada, virar página,
// aceno) aparece como 3+ quadros seguidos de valor parecido; salto de troca seca aparece como 1 quadro isolado, bem acima dos vizinhos.
// Portões quadro a quadro (20–21/12, canal/regras-de-cena.md; lê window.__tomada do kit projeto/tomada.js — contrato: projeto/tomada.js):
//   SALTO NO CORTE (P8/N2)      último quadro de Tn × 1º de Tn+1 assentado (fim da mistura), no mesmo lugar (≥ 3 objetos fixos à vista, mesmo
//                               "ponto N" da ficha, câmera no mesmo plano ou mistura): pelve > 8 cm, rumo do quadril ou rosto 3D > 15° = ERRO
//                               (pose > 8 cm na câmera no mesmo plano); deslocamento só declarado (entra_de/lugar: "2 m", "chega", "volta ao"…).
//   com window.__tomada (episódio sem kit: pulado, linha INFO):
//   DESLIZE (P10)               pé de apoio (o mais baixo) anda > 2 cm no chão por quadro sem clipe de andar/correr/girar tocando
//   PASSO CORRIDO / ANDA DE COSTAS (EP ≥ 68)  andar a > 1,6 m/s, ou andar para trás com clipe de andar para a frente
//   MÃO LONGE DO ALVO (P3)      nos quadros de contato: osso mao_osso a > 10 cm do alvo em > 40% da janela
//   FRENTE FORA DO ALVO (P3)    frente do corpo (linha do quadril, no chão) a > 35° (mediana) da direção do alvo
//   CORPO DENTRO DO ALVO (P3)   pelve, tronco, cabeça, coxas, canelas ou pés > 2 cm dentro da caixa do objeto do alvo (o menor objeto que contém o ponto)
//   LADO DE USO (P4)            alvo num móvel (tile com tampo): pelve a 0,30–0,45 m da borda, lado comprido, terço central
//   AÇÃO DE COSTAS NA PAREDE (P26) alvo em parede/janela/porta: normal a 45°–135° do eixo da câmera
//   CLIPE FORA DA AÇÃO (P2)     nenhum clipe tocando no conjunto da ação (referencias/dados-do-jogo/acao-clipe.json) por > 6 quadros
//   item na mão (P5/P6/N1)      MÃO VAZIA NA AÇÃO, ITEM NO OSSO ERRADO, ITEM NA MÃO SEM DECLARAÇÃO (> 3 quadros); ITEM DA MÃO ERRADO (uuid),
//                               ITEM FORA DO TAMANHO (±10%), ITEM DUPLICADO (mão e chão); ITEM SURGIU/SUMIU (liga/desliga a > 3 quadros
//                               de mudança em maos); ITEM SUMIU NO CORTE (mãos mudam entre tomadas sem entra_de de corte)
//   ITEM VIRADO NA MÃO (P5)     rotação da malha no osso × encaixe do jogo (frame do models + ENCAIXE do kit) > 10°, ou esticada (eixos ±10%)
//   ROSTO DE COSTAS NO GESTO (P13) emote tocando e rosto (eixo do Bip01_Head, no chão) a > 50° da câmera em > 40% do gesto
//   DE COSTAS NA AÇÃO (P13)     rosto a > 110° da câmera por > 1,5 s seguidos, fora de andar e de `costas: motivo`
//   DE COSTAS NA FALA-CHAVE     na palavra de cada modal da ficha (0 a +0,5 s), rosto 3D (cabeça baixa conta) a > 110° da câmera (mediana)
//   OBJETO MUDOU NO CORTE (N4)  mesmo lugar (≥ 3 objetos fixos parados à vista): objeto fixo que anda > 5 cm no corte, mesmo com corte descrito
//   PARADO SEM AÇÃO (P25)       sem ação (idle, sem gesto) > 3 s seguidos; `sem_acao` em 2 tomadas seguidas (tomadas.json)
//   NÃO OLHA O ASSUNTO (P25)    rumo da cabeça a > 45° do assunto (alvo ou bicho da ação) em ≥ 50% dos quadros, ou pelve a > 0,8 m dele
//   BICHO VIRADO (O6)           bicho da ação: pelve → cabeça a > 30° do alvo da ficha (cocho, úbere, objeto; mediana); sem alvo, da mão no carinho/comida
//   BICHO DE QUINA (O7)         bicho da ação: pelve → cabeça fora de 50°–130° da direção da câmera (mediana)
//   SOMBRA FORA DA HORA (L2)    sol esperado (__tomada.sol) × luz direcional real > 5° ;  HORA VOLTOU (L3): hora menor que a anterior
//   sem o kit (rodam em todo episódio):
//   PASSAGEM SEM CLIPE (P9)     pelve muda > 30 cm de altura em < 10 quadros numa mistura de clipes sem clipe de passagem (sentar, levantar...)
//   GESTO CORTADO (P12)         no último quadro da tomada o clipe sem laço ainda corre e está a > 3 quadros do fim (e não continua na seguinte)
//   CABEÇA AGITADA (P16)        leitura (clipe read): cabeça > 0,1 cm por quadro (mediana do trecho)
//   AGACHADO NO AR (P17)        pelve a < 0,6 m dos pés e nenhuma superfície a < 0,5 m embaixo da pelve
//   PERSONAGEM ATRAVESSANDO OBJETO (P17) pelve, tronco, cabeça, canelas ou pés > 3 cm dentro de objeto solto (≥ 5 cm de altura), da caixa do carro
//                               (referencial do carro; dirigir fora), > 3 cm dos dois lados de parede do jogo (vão transparente fora) ou de zumbi/outro personagem
//   GIRO SEM PASSO (P18)        2+ giros (> 25°) em sentidos opostos em 2 s sem o corpo andar 15 cm; clipe Look em pé
//   MÃO NO ROSTO (P19)          mão a < 20 cm do centro da cabeça (≈ 8 cm da pele) ou item da mão a < 18 cm, fora de comer, beber, ler e enxugar
//   CABEÇA AOS TRANCOS (P37)   EP ≥ 63: o giro da cabeça muda > 7° por quadro de um quadro para o outro (liga/desliga de regra, dobra seca do tronco)
//   QUADRIL AOS TRANCOS (P37)  EP ≥ 63: a altura da pelve muda de velocidade > 2,5 cm por quadro (troca do pé de apoio, mistura seca)
//   ZUMBI COLADO (P22)          zumbi a < 0,8 m por > 15 quadros sem atacar
//   DESLIZE (bicho) (O8)        nenhum pé apoiado do bicho fica parado (todos andam > 2 cm por quadro) com o corpo andando
//   BICHO SURGIU (O8)           bicho aparece dentro do quadro depois do 1º quadro da tomada, ou pula > 0,5 m num quadro
//   ESTADO MUDOU NO CORTE (N4)  item, bicho ou porta visível nos 2 lados do corte (sem motivo no entra_de) muda > 5 cm, gira > 20° ou muda de estado
//                               (luz própria acesa/apagada, peças à vista, desenho, userData.estado); some na mistura
//   PROJÉTIL FORA DA PONTA (P21) objeto solto que voa: 1º quadro do voo a > 5 cm da mão, da ponta ou do centro do item da mão
//   câmera (ortográfica do engine, por quadro; corte = troca de tomada declarada ou descontinuidade da câmera):
//   CÂMERA FORA DO JOGO (V1)    elevação 30,0° ± 0,05°, azimute 45,0° ± 0,05° (Core.DoPushIsoStuff); vídeo 3D/cinema: pulado
//   ZOOM ALÉM DO JOGO (V2)      h < 5,0 (zoom do jogo na escala do jogo: personagem do mesmo tamanho na tela) com sprite no quadro
//   TRANCO DE CÂMERA (C8)       altura muda > 3% num quadro; inversão de sentido em < 10 quadros
//   PAN RÁPIDO (C8)             > 0,35 da largura por segundo; arranque/freada em < 10 quadros
//   GANCHO FRACO (C9, EP ≥ 70)   quadro 0 com h > 4,8 (EP ≥ 77: 5,75) ou a câmera não fecha ≥ 10% até 1,5 s
//   GANCHO LONGE (C5, EP ≥ 67)  sem abertura: no 1º segundo a câmera não abre do alto (altura ≤ 1,15 × a mediana do vídeo)
//   ABERTURA SEM PLANO ABERTO (C5) nos 1,5 s após OFF, altura < 1,5 × a mediana do vídeo
//   FECHO SEM SUBIR (G6, EP ≤ 66) nos últimos 30 quadros a altura não chega a 1,5 × a do meio da última tomada
//   FECHO SEM LOOP (G6, EP ≥ 67) o último quadro não volta ao enquadramento do 1º (alvo < 2 m, altura ±25%, ângulo ±20°)
//   PLANO REPETIDO (D3)         o mesmo plano (alvo < 2 m, altura ±25%, ângulo ±20°; em 15%, 50% ou 85% do trecho, câmera parada) em mais de 2 planos
//   ROSTO ESCONDIDO (C7, P14)   eixo do rosto (3D, zero = inclinação do eixo no idle) · direção da câmera < 0,2 por > 1 s em gesto, emote ou
//                               parado, > 2 s em ação (pegar, pescar) na tomada (cabeça baixa: só o cabelo)
//   CORTE SEM MUDANÇA (G2)      corte com tamanho < 25% diferente, centro < 30% da largura e ângulo < 30°
//   PLANO CURTO (G3)            plano < 1,5 s, salvo inserto declarado (camera.tipo/texto "inserto")
//   EIXO CRUZADO (G1)           só vídeo 3D/cinema (window.PLANO ou EP.tipo 3d/curta/cinema): câmera troca de lado da linha personagem ↔ alvo
// O QUADRO de soltar do PROJÉTIL FORA DA PONTA (P21) é medido pelo pico de velocidade da mão no clipe de arremesso (22/12).
// Teste do lado do Node: PZ_DUMP=arquivo grava os quadros; PZ_DUMP_IN=arquivo relê sem abrir o Chrome (dá para editar o arquivo e ver o portão).
// Exceção só declarada: "aceitos" do epNN.ep.json ([de, até, "começo da mensagem", "motivo"]) -> ACEITO (camera.excecao da tomada não vale aqui: só enquadramento, no inspect).
// Velocidade: o laço roda com window.__SEMDESENHO = true (o engine pula o desenho; PZ_SEMDESENHO=0 desliga). Teste: PZ_TESTE_INIT=arquivo.js injeta um script antes da página.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL, fileURLToPath } from 'node:url';
const { chromium } = (() => { const r = createRequire(import.meta.url); try { return r('playwright'); } catch { return r('playwright-core'); } })();
const ARGS = process.argv.slice(2), T08 = ARGS.includes('--08') || process.env.PZ_TESTE08 === '1', [ep, a0, a1] = ARGS.filter(a => a !== '--08');
if (!ep) { console.log('uso: node pipeline/saltos.mjs NN [t0 t1] [--08]'); process.exit(1); }
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const lerJ = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const MAN = lerJ(`ep${ep}.ep.json`) || {};
let TOM = lerJ(`ep${ep}.tomadas.json`); if (TOM && !Array.isArray(TOM)) TOM = TOM.tomadas || [];
const AC = lerJ('../referencias/dados-do-jogo/acao-clipe.json') || {};
// encaixe do kit (rotação da malha no osso quando o anexo do jogo é de outro osso): o mesmo objeto do projeto/tomada.js
const ENC = (() => { try { const m = fs.readFileSync('tomada.js', 'utf8').match(/const ENCAIXE = (\{.*?\});/); return m ? new Function('return ' + m[1])() : {}; } catch { return {}; } })();
const SEMDES = process.env.PZ_SEMDESENHO !== '0';
const SEMDES_OK = ['engine.js', 'ep3d.js', 'ep-core.js', 'tomada.js'].some(f => { try { return fs.readFileSync(f, 'utf8').includes('__SEMDESENHO'); } catch { return false; } });
// PZ_DUMP_IN=arquivo (teste dos portões do lado do Node, 22/12): lê o que o PZ_DUMP gravou (quadros, palavras) e não abre o Chrome
const DIN = process.env.PZ_DUMP_IN ? lerJ(process.env.PZ_DUMP_IN) : null;
let r, PALQ = [], PALG = [], TEMPO = 0;
if (DIN) { r = DIN; PALQ = DIN.PALQ || []; PALG = DIN.PALG || []; }
else {
const b = await chromium.launch({ executablePath: process.env.PZ_CHROME, args: ['--allow-file-access-from-files', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } }); p.on('pageerror', e => console.log('ERRO na página:', String(e)));
if (process.env.PZ_TESTE_INIT) await p.addInitScript({ path: path.resolve(process.env.PZ_TESTE_INIT) });
// TESTE 0,8 (P12): o cfg grava window.EP; o setter encolhe os tempos da voz antes de o ep-core e o kit lerem (palavra(), cortes, modais)
if (T08) await p.addInitScript(() => { let v; const k = .8, e = a => Array.isArray(a) ? a.map(t => typeof t === 'number' ? +(t * k).toFixed(3) : e(t)) : a;
  Object.defineProperty(window, 'EP', { configurable: true, get() { return v; }, set(x) { if (x && Array.isArray(x.T)) { x.T = e(x.T); if (typeof x.END === 'number') x.END = +(x.END * k).toFixed(3);
    if (Array.isArray(x.PAL)) x.PAL = e(x.PAL); if (Array.isArray(x.pausas)) x.pausas = e(x.pausas); } v = x; } }); });
await p.goto(pathToFileURL(path.resolve(`ep${ep}.html`)).href);
await p.waitForFunction(() => typeof window.__seek === 'function', null, { timeout: 90000 });
await p.evaluate(async () => { if (window.__ready) await window.__ready; });
const T0 = Date.now();
r = await p.evaluate(async ([a0, a1, SEMDES, ENC]) => { const E = await import('./engine.js'), T3 = E.THREE, EP = window.EP, off = EP.OFF || 0;
  const cortes = (EP.T || []).map(t => t + off), t0 = a0 != null ? +a0 : off, t1 = a1 != null ? +a1 : (window.__DUR ? window.__DUR - 1 / 30 : (EP.END || 60) + off), res = [];
  // C(i) do ep-core: 1º quadro da tomada i
  const falas = (EP.T || []).map(t => Math.round((t + off) * 30) - 3);
  const intro = window.__INTRO || 0, bndS = new Set([...falas, ...(window.__CUTS || [])].filter(x => x > intro + 1));
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const V = (x = 0, y = 0, z = 0) => new T3.Vector3(x, y, z), r3 = x => +x.toFixed(3);
  const AR = v => [v.x, v.y, v.z], W = o => AR(o.getWorldPosition(V())), AR3 = v => [r3(v.x), r3(v.y), r3(v.z)];
  // maior lado do item no PRÓPRIO eixo (caixa alinhada ao mundo inflaria/encolheria a vara inclinada)
  const tamI = c => { c.updateMatrixWorld(true); const inv = new T3.Matrix4().copy(c.matrixWorld).invert(), bb = new T3.Box3(), pt = V(), m = new T3.Matrix4();
    c.traverse(o => { if (!o.isMesh || !o.geometry || !vis(o)) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const g = o.geometry.boundingBox; m.multiplyMatrices(inv, o.matrixWorld);
      for (const x of [g.min.x, g.max.x]) for (const y of [g.min.y, g.max.y]) for (const z of [g.min.z, g.max.z]) bb.expandByPoint(pt.set(x, y, z).applyMatrix4(m)); });
    if (bb.isEmpty()) return 0; const s = bb.getSize(V()), ws = c.getWorldScale(V()); return Math.max(s.x * Math.abs(ws.x), s.y * Math.abs(ws.y), s.z * Math.abs(ws.z)); };
  const nomeI = c => { let it = null; c.traverse(o => { if (!it && o.userData && o.userData.item) it = o.userData.item; }); return it; };
  // câmera ortográfica do engine: direção, eixos da tela, tamanho da vista (unidades do mundo) e ponto do chão no centro
  const camI = () => { const c = E.cam; c.updateMatrixWorld(); const d = c.getWorldDirection(V()), up = V(0, 1, 0).applyQuaternion(c.quaternion), rt = V(1, 0, 0).applyQuaternion(c.quaternion);
    const tg = d.y < -1e-6 ? c.position.clone().addScaledVector(d, -c.position.y / d.y) : c.position.clone().addScaledVector(d, 80);
    return { d: AR(d), g: AR(c.position.clone().addScaledVector(d, 80)), h: c.top - c.bottom, p: AR(c.position), up: AR(up), rt: AR(rt), vh: (c.top - c.bottom) / c.zoom, vw: (c.right - c.left) / c.zoom, tg: AR(tg) }; };
  const solI = () => { let s = null; E.scene.traverse(o => { if (o.isDirectionalLight && o.intensity > 0 && vis(o) && (!s || o.intensity > s.intensity)) s = o; }); if (!s) return null;
    s.updateMatrixWorld(); s.target.updateMatrixWorld(); const d = V().setFromMatrixPosition(s.matrixWorld).sub(V().setFromMatrixPosition(s.target.matrixWorld)).normalize(); return AR(d); };
  const cinema = !!window.PLANO || /3d|curta|cinema|hist/i.test(String(EP.tipo || ''));
  // ---------- listas da cena (montadas no 1º quadro e de novo em cada troca de tomada: o kit cria peças sob demanda)
  const ZG = new Set(E.Z.map(z => z.g)), dentroDe = (o, raiz) => { for (let q = o; q; q = q.parent) if (q === raiz) return true; return false; };
  const preso = o => { for (let q = o.parent; q; q = q.parent) { if (q.isBone || q === E.S.g || ZG.has(q)) return true; } return false; };
  let ITENS = [], ANIM = [], TILEB = null, SUP = null;
  const lista = () => { ITENS = []; ANIM = [];
    E.scene.traverse(o => { if (o.userData.anim) { ANIM.push(o); return; }
      if (o.userData.item && !preso(o)) { let dentro = false; for (let q = o.parent; q; q = q.parent) if (q.userData.item || q.userData.anim) dentro = true; if (!dentro) ITENS.push(o); } });
    listaCorpos(); };
  // P17 (22/12): carro (grupo do PZ.vehicle), parede do jogo (walls_*) e outro personagem (esqueleto fora do E.S e dos zumbis) também entram
  // no PERSONAGEM ATRAVESSANDO OBJETO; refeitas a cada troca de tomada, como os itens
  let VEIC = [], OUTROS = [], PAREDES = [], PORTAS = []; const LB = new WeakMap(), PJT = new WeakMap(), PTA = new WeakMap(), TXA = new Map();
  const listaCorpos = () => { VEIC = []; OUTROS = []; PAREDES = []; PORTAS = []; const vistos = new Set(), gb = new T3.Box3();
    E.scene.traverse(o => { const u = o.userData || {}, t = u.tile || '';
      if (u.wheels && u.script) VEIC.push(o);
      if (o.isSkinnedMesh && o.skeleton && !dentroDe(o, E.S.g) && ![...ZG].some(z => dentroDe(o, z))) { const pb = o.skeleton.bones.find(x => x.name === 'Bip01_Pelvis'); if (pb && !vistos.has(pb)) { vistos.add(pb); OUTROS.push([o, pb]); } }
      if (/door|gate|porteira|portao/i.test(t) && (o.isMesh || o.isSprite)) PORTAS.push(o);
      // parede: plano fino da própria geometria (a quina tem a outra face como filha: cada face entra sozinha)
      if (!o.isMesh || o.isInstancedMesh || !/^walls_/.test(t) || /^walls_(decoration|interior_detailing)/.test(t) || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); gb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); if (gb.isEmpty()) return;
      const s = gb.getSize(V()), ax = s.x < s.z ? 'x' : 'z', ot = ax === 'x' ? 'z' : 'x'; if (Math.min(s.x, s.z) > .3) return;
      PAREDES.push({ o, ax, ot, c: (gb.min[ax] + gb.max[ax]) / 2, a0: gb.min[ot], a1: gb.max[ot], y0: gb.min.y, y1: gb.max.y, nome: t }); }); };
  // caixa do carro no referencial dele (o carro girado não infla a caixa)
  const caixaLocal = v => { v.updateMatrixWorld(true); const inv = new T3.Matrix4().copy(v.matrixWorld).invert(), bx = new T3.Box3(), pt = V(), m = new T3.Matrix4();
    v.traverse(o => { if (!o.isMesh || !o.geometry || !vis(o)) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const g = o.geometry.boundingBox; m.multiplyMatrices(inv, o.matrixWorld);
      for (const x of [g.min.x, g.max.x]) for (const y of [g.min.y, g.max.y]) for (const z of [g.min.z, g.max.z]) bx.expandByPoint(pt.set(x, y, z).applyMatrix4(m)); });
    return bx.isEmpty() ? null : bx; };
  // alfa do desenho no ponto do raio (vão de porta/janela da parede é transparente: lá o corpo passa)
  const alfaEm = (o, uv) => { const mt = Array.isArray(o.material) ? o.material[0] : o.material, t = mt && mt.map; if (!t || !t.image || !uv) return 255;
    let A = TXA.get(t); if (A === undefined) { A = null; try { const im = t.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g2 = c.getContext('2d', { willReadFrequently: true });
      g2.drawImage(im, 0, 0); A = { w: c.width, h: c.height, d: g2.getImageData(0, 0, c.width, c.height).data }; } catch { } TXA.set(t, A); }
    if (!A) return 255; const u = uv.clone(); t.transformUv(u); const x = Math.min(A.w - 1, Math.max(0, Math.floor(u.x * A.w))), y = Math.min(A.h - 1, Math.max(0, Math.floor(u.y * A.h))); return A.d[(y * A.w + x) * 4 + 3]; };
  // estado do objeto no corte (N4): luz própria acesa/apagada, peças à vista (item gasto, metade), desenho (porta aberta/fechada), userData.estado do kit
  const estadoDe = o => { let luz = 0, acesa = 0, n = 0; o.traverse(x => { if (x.isLight) { luz++; if (vis(x) && x.intensity > 1e-3) acesa++; } else if ((x.isMesh || x.isSprite) && vis(x)) n++; });
    const u = o.userData || {}; return [luz ? (acesa ? 'acesa' : 'apagada') : '', n + ' peça(s)', u.tile || '', u.estado != null ? JSON.stringify(u.estado) : ''].join('|'); };
  const porU = new Map(), byU = u => { if (!u) return null; let o = porU.get(u); if (o === undefined) { o = E.scene.getObjectByProperty('uuid', u) || null; porU.set(u, o); } return o; };
  const bb = new T3.Box3(), bb2 = new T3.Box3(), tv = V(), tv2 = V(), ray = new T3.Raycaster(), BAIXO = V(0, -1, 0);
  const frustum = () => new T3.Frustum().setFromProjectionMatrix(new T3.Matrix4().multiplyMatrices(E.cam.projectionMatrix, E.cam.matrixWorldInverse));
  const proj = v => { tv.copy(v).project(E.cam); return [(tv.x + 1) / 2, (1 - tv.y) / 2, tv.z]; };
  const caixa = P => { let x0 = 9, y0 = 9, x1 = -9, y1 = -9; for (const v of P) { const s = proj(v); if (s[2] > 1) continue; x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); }
    if (x1 < x0) return null; const ex = (x1 - x0) * .08, ey = (y1 - y0) * .08; x0 -= ex; x1 += ex; y0 -= ey; y1 += ey; const ar = Math.max(1e-6, (x1 - x0) * (y1 - y0));
    const ix = Math.max(0, Math.min(x1, 1) - Math.max(x0, 0)), iy = Math.max(0, Math.min(y1, 1) - Math.max(y0, 0)); return { box: [x0, y0, x1, y1].map(r3), dentro: r3(ix * iy / ar) }; };
  // malha de mão: a rotação do jogo (frame do models, aplicada pelo propMesh) e o encaixe do kit
  const FRESCO = {}, fresco = n => n in FRESCO ? FRESCO[n] : (FRESCO[n] = (() => { try { const m = E.PZ.propMesh(n); return { q: m.quaternion.clone(), s: m.scale.clone() }; } catch { return null; } })());
  // objeto do alvo: o do uuid; sem uuid, o menor objeto (≤ 3 m) cuja caixa contém o ponto (chão, mato e o próprio personagem fora)
  const ALVO = new Map(), achaAlvo = al => { if (al.uuid) { const o = byU(al.uuid); if (o) return o; } if (!al.ponto) return null; const pt = V().fromArray(al.ponto); let best = null, bv = Infinity;
    E.scene.traverse(o => { if (!(o.isMesh || o.isSprite) || o.isInstancedMesh || o.isSkinnedMesh || !vis(o) || dentroDe(o, E.S.g) || preso(o)) return; const t = o.userData.tile || '';
      if (/^(floors|blends|e_newgrass|vegetation|f_bushes|d_plants|d_generic)/.test(t) || (o.geometry && o.geometry.type === 'PlaneGeometry' && !t)) return;
      bb.setFromObject(o); if (bb.isEmpty()) return; const s = bb.getSize(tv2); if (Math.max(s.x, s.y, s.z) > 3) return; bb.expandByScalar(.03); if (!bb.containsPoint(pt)) return;
      const vol = Math.max(1e-6, s.x) * Math.max(1e-6, s.y) * Math.max(1e-6, s.z); if (vol < bv) { bv = vol; best = o; } });
    if (best) { let it = null; for (let q = best; q; q = q.parent) if (q.userData.item) it = q; if (it) best = it; } return best; };
  const tileDe = o => { for (let q = o; q; q = q.parent) if (q.userData.tile) return q; return null; };
  const CORPO = ['Bip01_Pelvis', 'Bip01_Spine1', 'Bip01_Head', 'Bip01_L_Thigh', 'Bip01_R_Thigh', 'Bip01_L_Calf', 'Bip01_R_Calf', 'Bip01_L_Toe0', 'Bip01_R_Toe0'];
  const PE_BICHO = /_Foot$|_Toe0$|_Hand$|_Finger0$/, OSSO_BICHO = /Pelvis$|Head$|HeadNub$|Spine1$|Tail$|_Foot$|_Toe0$|_Hand$|_Finger0$/;
  const LENS = {}, ARR = (a, n) => { if (n && !(n in LENS)) LENS[n] = E.PZ && E.PZ.clipLen ? E.PZ.clipLen(n) : 0; };
  const antes = window.__SEMDESENHO; if (SEMDES) window.__SEMDESENHO = true;
  const k0 = Math.round(t0 * 30);
  try {
    for (let k = k0; k <= Math.round(t1 * 30); k++) { await window.__seek(k / 30); let h = null;
      // sem desenho, os ossos ainda precisam da pose do quadro
      if (window.__SEMDESENHO && E.PZ && E.PZ.syncAll) E.PZ.syncAll();
      // sem desenho o render não atualiza as matrizes: caixas e raios precisam delas
      E.scene.updateMatrixWorld();
      if (k === k0 || bndS.has(k)) lista();
      const q = { t: k / 30, k, cam: camI() };
      // bichos à vista (perto do quadro): pelve, cabeça, pé mais baixo e caixa dos ossos na tela
      q.an = []; for (const o of ANIM) { if (!vis(o)) continue; const an = o.userData.anim, rp = o.getWorldPosition(V()), s = proj(rp); if (s[0] < -.6 || s[0] > 1.6 || s[1] < -.6 || s[1] > 1.6) continue;
        const ob = an._g6 || (an._g6 = (an.order || []).filter(x => OSSO_BICHO.test(x.name))); if (!ob.length) continue; const P = ob.map(x => x.getWorldPosition(V()));
        let lo = null; ob.forEach((x, i) => { if (PE_BICHO.test(x.name) && (!lo || P[i].y < lo.p.y)) lo = { n: x.name, p: P[i] }; });
        const B = an.bones || {}, c = caixa(P);
        q.an.push({ u: o.uuid, key: an.key, p: AR3(rp), pel: B.Bip01_Pelvis ? AR3(B.Bip01_Pelvis.getWorldPosition(V())) : AR3(rp), cab: B.Bip01_Head ? AR3(B.Bip01_Head.getWorldPosition(V())) : null,
          low: lo ? { n: lo.n, p: AR3(lo.p) } : null, low2: {}, box: c && c.box, dentro: c ? c.dentro : 0 });
        // posição de todos os pés neste quadro: o DESLIZE compara o mesmo pé do quadro anterior
        ob.forEach((x, i) => { if (PE_BICHO.test(x.name)) q.an[q.an.length - 1].low2[x.name] = AR3(P[i]); }); }
      // zumbis à vista
      q.zs = []; for (const z of E.Z) { if (!z.g.visible) continue; const bz = z.pz && z.pz.bones;
        q.zs.push({ u: z.g.uuid, pel: bz && bz.Bip01_Pelvis ? AR3(bz.Bip01_Pelvis.getWorldPosition(V())) : z.hips ? AR3(z.hips.getWorldPosition(V())) : AR3(z.g.position),
          hs: bz ? ['Bip01_L_Hand', 'Bip01_R_Hand'].map(n => bz[n] ? AR3(bz[n].getWorldPosition(V())) : null) : [], clip: z.clip ? String(z.clip[0]) : null }); }
      // estado dos objetos no par de corte (N4): último quadro de Tn e 1º de Tn+1
      if (bndS.has(k) || bndS.has(k + 1)) { const fr = frustum(); q.objs = {};
        for (const o of [...ITENS, ...ANIM]) { if (!vis(o)) continue; let c; if (o.userData.anim) c = o.getWorldPosition(V()); else { bb.setFromObject(o); if (bb.isEmpty()) continue; c = bb.getCenter(V()); }
          q.objs[o.uuid] = [r3(c.x), r3(c.y), r3(c.z), fr.containsPoint(c) ? 1 : 0, o.userData.item || (o.userData.anim && o.userData.anim.key) || '', o.userData.anim ? null : estadoDe(o), o.userData.anim ? null : o.getWorldQuaternion(new T3.Quaternion()).toArray().map(r3)]; }
        // porta e porteira do mapa (N4: aberta × fechada no corte)
        for (const o of PORTAS) { if (!vis(o)) continue; bb.setFromObject(o); if (bb.isEmpty()) continue; const c = bb.getCenter(V());
          q.objs[o.uuid] = [r3(c.x), r3(c.y), r3(c.z), fr.containsPoint(c) ? 1 : 0, o.userData.tile, estadoDe(o), o.getWorldQuaternion(new T3.Quaternion()).toArray().map(r3)]; } }
      // objeto lançado (P21, 22/12): todo objeto solto pequeno (≤ 0,6 m) à vista, centro e meio maior lado por quadro; o Node acha o voo
      q.pj = {}; for (const o of ITENS) { if (!vis(o)) continue; let s = PJT.get(o);
        if (s === undefined) { bb.setFromObject(o); s = bb.isEmpty() ? null : { r: Math.max(...bb.getSize(V()).toArray()) / 2, c: bb.getCenter(V()).applyMatrix4(new T3.Matrix4().copy(o.matrixWorld).invert()) }; PJT.set(o, s); }
        if (!s || s.r > .3) continue; const c = s.c.clone().applyMatrix4(o.matrixWorld); q.pj[o.uuid] = [r3(c.x), r3(c.y), r3(c.z), r3(s.r), o.userData.item || '']; }
      // zoom além do jogo (V2): só se a vista fecha além de h 5,0, confere se há sprite no quadro
      if (q.cam.vh / .86 < 5.0 - 1e-3) { if (!TILEB) { TILEB = []; E.scene.traverse(o => { if ((o.isMesh || o.isSprite) && o.userData.tile) { bb.setFromObject(o); if (!bb.isEmpty()) TILEB.push([o, bb.clone()]); } }); }
        const fr = frustum(); q.sprite = TILEB.some(([o, x]) => vis(o) && fr.intersectsBox(x)); }
      // 20/12: o personagem (E.S) primeiro; antes pegava o 1º esqueleto da cena, que podia ser um zumbi
      const acha = raiz => raiz && raiz.traverse(o => { if (!h && o.isSkinnedMesh && vis(o) && o.skeleton.bones.some(x => x.name === 'Bip01_Head')) h = o; });
      acha(E.S && E.S.g); if (!h) acha(E.scene);
      if (!h) { q.semS = true; res.push(q); continue; } if (E.S && E.S.g) E.S.g.updateMatrixWorld(true); h.updateMatrixWorld(true);
      const B = {}; h.skeleton.bones.forEach(x => { B[x.name] = x; }); if (E.S && E.S.pz && E.S.pz.bones && h.skeleton.bones.includes(E.S.pz.bones.Bip01_Head)) Object.assign(B, E.S.pz.bones);
      const g = n => { const m = B[n].matrixWorld.elements; return [m[12], m[13], m[14]]; };
      Object.assign(q, { c: [g('Bip01_Head'), g('Bip01_L_Hand'), g('Bip01_R_Hand')], p: g('Bip01_Pelvis') });
      q.pes = [['Bip01_L_Toe0', 'Bip01_L_Foot'], ['Bip01_R_Toe0', 'Bip01_R_Foot']].map(([a, b]) => B[a] ? g(a) : B[b] ? g(b) : null);
      q.coxa = B.Bip01_L_Thigh && B.Bip01_R_Thigh ? [g('Bip01_L_Thigh'), g('Bip01_R_Thigh')] : null;
      { const m = B.Bip01_Head.matrixWorld.elements; q.cab = [[m[0], m[1], m[2]], [m[4], m[5], m[6]], [m[8], m[9], m[10]]]; }
      q.raiz = E.S && E.S.g ? AR(E.S.g.getWorldDirection(V())) : null;
      // clipe tocando (S.clip = [nome, quadro, laço, tronco, mistura = [nome, quadro, laço, peso do anterior]])
      { const c = E.S && E.S.clip; if (c) { const m = c[4]; q.clip = [String(c[0]), r3(+c[1] || 0), c[2] !== false, m ? String(m[0]) : null, m ? r3(+m[1] || 0) : null, m ? m[2] !== false : null, m ? r3(+m[3] || 0) : 0]; ARR(q.clip, q.clip[0]); if (m) ARR(q.clip, q.clip[3]); } }
      // centro da cabeça (meio de Head e HeadNub) e distância das mãos e do item da mão a ele (P19)
      const hc = B.Bip01_HeadNub ? V().fromArray(g('Bip01_Head')).add(V().fromArray(g('Bip01_HeadNub'))).multiplyScalar(.5) : V().fromArray(g('Bip01_Head')).add(V(0, .09, 0));
      q.mr = [r3(V().fromArray(q.c[1]).distanceTo(hc)), r3(V().fromArray(q.c[2]).distanceTo(hc)), null];
      // a mesma distância no plano da tela (21/12, EP60 T10: aceno com a mão "na testa" a 36 cm da cabeça no 3D e 16 cm no plano da câmera;
      // T0/T8: peixe encostado na cabeça na tela): o que conta é o que se vê, a câmera isométrica achata a profundidade
      const dcam = E.cam.getWorldDirection(V()), noPlano = v => { const w = v.sub(hc); return w.addScaledVector(dcam, -w.dot(dcam)).length(); };
      q.mp = [r3(noPlano(V().fromArray(q.c[1]))), r3(noPlano(V().fromArray(q.c[2]))), null];
      // peito = meio do alto da coluna (Spine2, ou Spine1 no esqueleto do jogo) e do pescoço, acima da pelve
      { const sp = B.Bip01_Spine2 ? 'Bip01_Spine2' : B.Bip01_Spine1 ? 'Bip01_Spine1' : null; q.peito = sp && B.Bip01_Neck ? r3((g(sp)[1] + g('Bip01_Neck')[1]) / 2 - q.p[1]) : null; }
      // item: vértice mais perto (a caixa do item inclinado engolia a cabeça)
      // na tela, só item curto (≤ 0,8 m): vara e arma comprida cruzam a cabeça no arremesso do jogo (o 3D continua valendo para elas)
      ['Bip01_Prop1', 'Bip01_Prop2'].forEach(os => { const bo = B[os]; if (!bo) return; bo.children.forEach(ch => { const curto = tamI(ch) <= .8; ch.traverse(o => { const ps = o.isMesh && o.geometry && vis(o) && o.geometry.attributes.position; if (!ps) return;
        const st = Math.max(1, Math.floor(ps.count / 1500)); for (let j = 0; j < ps.count; j += st) { tv2.fromBufferAttribute(ps, j).applyMatrix4(o.matrixWorld); const dd = tv2.distanceTo(hc); if (q.mr[2] == null || dd < q.mr[2]) q.mr[2] = r3(dd);
          if (!curto) continue; const dp = noPlano(tv2); if (q.mp[2] == null || dp < q.mp[2]) q.mp[2] = r3(dp); } }); }); });
      // P21: de onde um objeto pode sair: as mãos, a ponta (vértice mais longe do osso) e o centro de cada item da mão
      q.pontas = [q.c[1], q.c[2]].map(v => v.map(r3));
      ['Bip01_Prop1', 'Bip01_Prop2'].forEach(os => { const bo = B[os]; if (!bo) return;
        bo.children.forEach(ch => { let far = null, fd = -1; ch.traverse(o => { const ps = o.isMesh && o.geometry && vis(o) && o.geometry.attributes.position; if (!ps) return;
          let j0 = PTA.get(o); if (j0 === undefined) { const o0 = bo.getWorldPosition(V()); let jd = -1; j0 = 0; for (let j = 0; j < ps.count; j++) { const dd = tv2.fromBufferAttribute(ps, j).applyMatrix4(o.matrixWorld).distanceTo(o0); if (dd > jd) { jd = dd; j0 = j; } } PTA.set(o, j0); }
          tv2.fromBufferAttribute(ps, j0).applyMatrix4(o.matrixWorld); const dd = tv2.distanceTo(bo.getWorldPosition(V())); if (dd > fd) { fd = dd; far = AR3(tv2); } });
          if (far) q.pontas.push(far); bb.setFromObject(ch); if (!bb.isEmpty()) q.pontas.push(AR3(bb.getCenter(V()))); }); });
      // agachado: pelve a < 0,6 m dos pés → superfície embaixo da pelve (piso do jogo, tampo, chão y 0)
      { const pesY = Math.min(...q.pes.filter(Boolean).map(v => v[1])); if (isFinite(pesY) && q.p[1] - pesY < .6) {
        if (!SUP) { SUP = []; E.scene.traverse(o => { if (o.isInstancedMesh || ((o.isMesh) && o.userData.tile && !/^(walls|fencing|vegetation|e_newgrass|f_bushes|d_plants|lighting)/.test(o.userData.tile)) || o === E.ground) SUP.push(o); }); }
        ray.set(V(q.p[0], q.p[1] + .02, q.p[2]), BAIXO); ray.far = 3; const hit = ray.intersectObjects(SUP.filter(vis), false)[0]; let ds = hit ? hit.distance - .02 : Infinity; if (q.p[1] >= -.01) ds = Math.min(ds, q.p[1]);
        q.apoio = r3(ds); q.dobra = r3(q.p[1] - pesY); } }
      const tom = window.__tomada; if (tom) { q.tom = JSON.parse(JSON.stringify(tom)); q.sol = solI();
        // O6: o alvo é o próprio bicho da ação (carinho, ordenha)? então o rumo dele não conta como alvo do bicho
        if (tom.alvo && tom.alvo.uuid && tom.bicho_acao) { const bo = byU(tom.bicho_acao), ao = byU(tom.alvo.uuid); q.alvoBicho = !!(bo && ao && (dentroDe(ao, bo) || dentroDe(bo, ao))); }
        const M = tom.maos || {}, ossos = new Set(['Bip01_Prop1', 'Bip01_Prop2', M.R && M.R.osso, M.L && M.L.osso].filter(Boolean)); q.props = {};
        ossos.forEach(os => { const bo = B[os]; q.props[os] = !bo ? [] : bo.children.filter(c => { let ok = false; c.traverse(o => { if (o.isMesh && vis(o)) ok = true; }); return ok; })
          .map(c => { const us = []; c.traverse(o => { if (us.length < 24) us.push(o.uuid); }); return { u: c.uuid, us, it: nomeI(c), tam: +tamI(c).toFixed(3) }; }); });
        // item virado na mão (P5): rotação da malha (com o grupo do encaixe) × frame do jogo · encaixe do kit; escala por eixo × a do jogo
        // punho torcido (P29): a dobra mão × antebraço (o giro em volta do eixo do antebraço fica fora: os clipes do jogo chegam a 180° nele)
        q.punho = {}; for (const s of ['R', 'L']) { const F = B[`Bip01_${s}_Forearm`], H = B[`Bip01_${s}_Hand`]; if (!M[s] || !F || !H) continue;
          const fq = F.getWorldQuaternion(new T3.Quaternion()).invert(), r = fq.clone().multiply(H.getWorldQuaternion(new T3.Quaternion()));
          const ax = new T3.Vector3().setFromMatrixPosition(H.matrixWorld).sub(new T3.Vector3().setFromMatrixPosition(F.matrixWorld)).applyQuaternion(fq).normalize();
          const k = ax.x * r.x + ax.y * r.y + ax.z * r.z, tw = new T3.Quaternion(ax.x * k, ax.y * k, ax.z * k, r.w).normalize(), dob = r.multiply(tw.invert());
          q.punho[s] = Math.round(2 * Math.acos(Math.min(1, Math.abs(dob.w))) * 180 / Math.PI); }
        q.vira = {}; for (const s of ['R', 'L']) { const de = M[s]; if (!de || !de.uuid) continue; const me = byU(de.uuid), fr = fresco(de.item); if (!me || !fr) continue;
          const gp = me.parent && !me.parent.isBone ? me.parent : null, at = (gp ? gp.quaternion.clone() : new T3.Quaternion()).multiply(me.quaternion);
          const ex = (ENC[de.item] ? new T3.Quaternion().fromArray(ENC[de.item].q) : new T3.Quaternion()).multiply(fr.q), ang = at.angleTo(ex) * 180 / Math.PI;
          const sc = [me.scale.x / fr.s.x, me.scale.y / fr.s.y, me.scale.z / fr.s.z].map(Math.abs), gs = gp ? [gp.scale.x, gp.scale.y, gp.scale.z].map(Math.abs) : [1, 1, 1];
          const es = sc.map((v, i) => v * gs[i]); q.vira[s] = [r3(gp && gp.userData.deitado ? 0 : ang), r3(Math.max(...es) / Math.max(1e-9, Math.min(...es)))]; }
        if (tom.contato && tom.mao_osso && B[tom.mao_osso]) q.mao = g(tom.mao_osso);
        if (tom.alvo) { let a = null; const al = tom.alvo, o = al.uuid ? byU(al.uuid) : null;
          if (o && al.osso) { const bo = o.getObjectByName(al.osso); if (bo) a = W(bo); }
          if (!a && al.ponto) a = al.ponto; if (!a && o) a = W(o); q.alvo = a;
          // caixa do objeto do alvo: corpo dentro (P3), lado de uso do móvel (P4), parede (P26)
          const key = tom.T + '|' + (al.uuid || '') + '|' + (al.ponto || []).join(','); if (!ALVO.has(key)) ALVO.set(key, achaAlvo(al)); const ob = ALVO.get(key);
          if (ob && vis(ob)) { bb.setFromObject(ob);
            // móvel de 2+ ladrilhos (tiles.js junto): vale a caixa 3D do jogo, não o desenho em pé que passa 1 m além dela (EP63, 23/12)
            { const cj = []; ob.traverse(m => { if (m.isMesh && m.userData.caixaJogo && /^Box|^Ext/.test(m.geometry.type)) cj.push(m); }); if (cj.length) { bb.makeEmpty(); const b1 = bb.clone(); cj.forEach(m => { m.geometry.boundingBox || m.geometry.computeBoundingBox(); b1.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld); bb.union(b1); }); } }
            if (!bb.isEmpty()) { const ti = tileDe(ob), tn = ti ? ti.userData.tile : '';
            q.ab = { min: AR3(bb.min), max: AR3(bb.max), nome: ob.userData.item || tn || ob.name || 'objeto', movel: !!(ti && (typeof ti.userData.h === 'number' || ti.userData.m3d) && !/^(floors|blends|walls|fencing|vegetation|e_|f_bushes|lighting)/.test(tn)),
              parede: /^(walls|fixtures_doors|fixtures_windows|doors|windows)/.test(tn) };
            bb2.copy(bb).expandByScalar(-.02); q.dentro = bb2.isEmpty() ? [] : CORPO.filter(n => B[n] && bb2.containsPoint(V().fromArray(g(n)))); } } } }
      // objeto solto atravessado pelo corpo (P17): caixas dos itens a ≤ 1,5 m da pelve, 3 cm para dentro, ≥ 5 cm de altura; o objeto do alvo fica com o P3
      { const alv = new Set([...ALVO.values()].filter(Boolean)), pts = CORPO.filter(n => B[n] && !/Thigh/.test(n)).map(n => [n, V().fromArray(g(n))]); q.atrav = [];
        for (const o of ITENS) { if (alv.has(o) || !vis(o)) continue; const e = o.matrixWorld.elements; if (Math.hypot(e[12] - q.p[0], e[14] - q.p[2]) > 1.5) continue; bb.setFromObject(o); if (bb.isEmpty()) continue;
          // planta rasteira e objeto plano (tapete, papel) o pé pisa por cima, como no jogo
          if (bb.max.y - bb.min.y < .08 || /grass|dandelion|flower|weed|plant|fern|tuft|clover|mushroom|leaf|leaves|moss|twig/i.test(o.userData.item || '')) continue;
          bb.expandByScalar(-.03); if (bb.isEmpty() || bb.max.y - bb.min.y < .02) continue; const pd = pts.find(([, v]) => bb.containsPoint(v)); if (pd) q.atrav.push((o.userData.item || 'objeto') + ' (' + pd[0].replace('Bip01_', '') + ')'); }
        // carro (P17, 22/12): ossos 3 cm dentro da caixa do carro no referencial dele; dirigir/entrar no carro declarado na ação fica fora
        const noCarro = /veic|vehicle|carro|dirig|drive|\bcar\b/i.test(String((tom && tom.acao) || '') + ' ' + String((E.S && E.S.clip && E.S.clip[0]) || ''));
        if (!noCarro) for (const v of VEIC) { if (!vis(v)) continue; const e = v.matrixWorld.elements; if (Math.hypot(e[12] - q.p[0], e[14] - q.p[2]) > 4) continue;
          let lb = LB.get(v); if (lb === undefined) { lb = caixaLocal(v); LB.set(v, lb); } if (!lb) continue;
          const inv = new T3.Matrix4().copy(v.matrixWorld).invert(), sc = v.getWorldScale(V()).x || 1, cx = lb.clone().expandByScalar(-.03 / sc); if (cx.isEmpty()) continue;
          const pd = pts.find(([, p]) => cx.containsPoint(p.clone().applyMatrix4(inv))); if (pd) q.atrav.push('carro ' + (v.userData.kind || '') + ' (' + pd[0].replace('Bip01_', '') + ')'); }
        // parede do jogo: ossos a > 3 cm dos DOIS lados do plano, dentro do trecho dele, onde o desenho é cheio (vão transparente: passa)
        for (const w of PAREDES) { if (!vis(w.o)) continue; const da = Math.max(w.a0 - q.p[w.ot === 'x' ? 0 : 2], 0, q.p[w.ot === 'x' ? 0 : 2] - w.a1), dd = Math.hypot(da, q.p[w.ax === 'x' ? 0 : 2] - w.c); if (dd > 1.5) continue;
          let pos = null, neg = null; for (const [n, v] of pts) { const a = v[w.ot]; if (a < w.a0 + .03 || a > w.a1 - .03 || v.y < w.y0 || v.y > w.y1) continue; const s = v[w.ax] - w.c;
            if (s > .03 && !pos) pos = [n, v, s]; if (s < -.03 && !neg) neg = [n, v, s]; }
          if (!pos || !neg) continue; const X = pos[1].clone().lerp(neg[1], pos[2] / (pos[2] - neg[2])), dir = V(); dir[w.ax] = 1; let hit = null;
          for (const sg of [1, -1]) { ray.set(X.clone().addScaledVector(dir, -.5 * sg), dir.clone().multiplyScalar(sg)); ray.far = 1; hit = ray.intersectObject(w.o, false)[0]; if (hit) break; }
          if (!hit || alfaEm(w.o, hit.uv) < 128) continue; q.atrav.push('parede ' + w.nome + ' (corpo dos dois lados do plano)'); }
        // outro personagem (NPC, manequim de esqueleto do jogo): pelves a < 30 cm, como o zumbi
        for (const [o, pb] of OUTROS) { if (!vis(o)) continue; const pp = pb.getWorldPosition(V()); if (Math.hypot(pp.x - q.p[0], pp.z - q.p[2]) < .3 && Math.abs(pp.y - q.p[1]) < .5) q.atrav.push('outro personagem (pelves a < 30 cm)'); } }
      // mistura (P9): altura da pelve de cada clipe sozinho no mesmo quadro (relativa à raiz); refaz a pose do quadro no fim
      if (q.clip && q.clip[3] && q.clip[6] > .02 && q.clip[6] < .98 && E.PZ && E.PZ.syncAll && B.Bip01_Pelvis) { const c0 = E.S.clip;
        const hp = c => { E.S.clip = c; E.PZ.syncAll(); E.S.g.updateMatrixWorld(true); return B.Bip01_Pelvis.getWorldPosition(V()).y - E.S.g.position.y; };
        try { q.mixH = [r3(hp([c0[0], c0[1], c0[2], c0[3], null])), r3(hp([c0[4][0], c0[4][1], c0[4][2], c0[3], null]))]; } catch { } finally { E.S.clip = c0; E.PZ.syncAll(); } }
      res.push(q); }
  } finally { window.__SEMDESENHO = antes; }
  return { res, cortes, falas, cuts: window.__CUTS || [], intro, semAbertura: !!EP.semAbertura, lens: LENS, cinema, end: Math.round((window.__DUR || 0) * 30) }; }, [a0, a1, SEMDES, ENC]);
TEMPO = (Date.now() - T0) / 1000;
// DE COSTAS NA FALA-CHAVE: quadro (global) em que a voz chega à palavra de cada modal da ficha (mesma conta do kit: palavra(i, frag))
PALQ = await p.evaluate(TM => { const E = window.EP, TX = window.TXT || [], OFF = E.OFF || 0, out = [];
  (TM || []).forEach((t, i) => { (t && t.modais || []).forEach(m => { const fr = m && m.palavra, tx = TX[i]; if (!fr || !tx || i >= E.T.length) return; const pp = tx.indexOf(fr); if (pp < 0) return;
    const w = tx.slice(0, pp).split(/\s+/).filter(Boolean).length, dur = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i];
    const seg = E.PAL && E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : pp / tx.length * Math.max(.5, dur - ((E.pausas || [])[i] || 0));
    out.push({ T: i, palavra: fr, k: Math.round((E.T[i] + OFF) * 30) - 3 + Math.round(seg * 30) + 3 }); }); }); return out; }, TOM || []).catch(() => []);
// gestos pedidos pelo episódio no kit: cabe(palavra(i, 'frag') − n, 's_clip', len) = o gesto s_clip na palavra frag da fala i (quadro do vídeo)
const GESTOS_EP = (() => { try { const src = fs.readFileSync(`ep${ep}.js`, 'utf8'), L = [], rx = /cabe\(\s*palavra\(\s*(\d+)\s*,\s*(['"`])(.+?)\2\s*\)\s*(?:([-+])\s*(\d+(?:\.\d+)?))?[^,]*,\s*(['"`])(s_\w+)\6/g; let m;
  while ((m = rx.exec(src))) L.push({ T: +m[1], frag: m[3], clip: m[7].toLowerCase(), d: m[4] ? (m[4] === '-' ? -1 : 1) * +m[5] : 0 }); return L; } catch { return []; } })();
PALG = await p.evaluate(G => { const E = window.EP, TX = window.TXT || [], OFF = E.OFF || 0;
  return G.map(g => { const tx = TX[g.T], pp = tx ? tx.indexOf(g.frag) : -1; if (pp < 0 || g.T >= E.T.length) return { ...g, k: null };
    const w = tx.slice(0, pp).split(/\s+/).filter(Boolean).length, dur = (g.T + 1 < E.T.length ? E.T[g.T + 1] : E.END) - E.T[g.T];
    const seg = E.PAL && E.PAL[g.T] && E.PAL[g.T][w] != null ? E.PAL[g.T][w] : pp / tx.length * Math.max(.5, dur - ((E.pausas || [])[g.T] || 0));
    return { ...g, k: Math.round((E.T[g.T] + OFF) * 30) - 3 + Math.round(seg * 30) + 3 }; }); }, GESTOS_EP).catch(e => { console.log('AVISO: palavras dos gestos não lidas (' + String(e).slice(0, 120) + ')'); return []; });
if (process.env.PZ_DEBUG) console.log('debug gestos:', JSON.stringify(PALG));
await b.close();
// depuração: dados por quadro (com as palavras: o PZ_DUMP_IN relê sem o Chrome)
if (process.env.PZ_DUMP) fs.writeFileSync(process.env.PZ_DUMP, JSON.stringify({ ...r, PALQ, PALG }));
}

// quadro com o personagem medido
const P = q => q && !q.semS;
const d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) * 100, rel = (q, i) => q.c[i].map((v, j) => v - q.p[j]);
const poseD = (u, v) => Math.max(...[0, 1, 2].map(k => d(rel(v, k), rel(u, k))));
const L = []; for (let i = 1; i < r.res.length; i++) { const u = r.res[i - 1], v = r.res[i]; if (!P(u) || !P(v)) continue;
  // a troca de tomada cai até ~0,1 s antes do T do cfg; o 1º quadro depois do corte não tem vizinho comparável
  if (r.cortes.some(c => v.t > c - .2 && v.t < c + .1)) continue;
  L.push({ t: v.t, pose: poseD(u, v), corpo: d(v.p, u.p) }); }
const isolado = L.filter((x, i) => x.pose > 5 && x.pose > 2 * Math.max(L[i - 1]?.pose || 0, L[i + 1]?.pose || 0));
console.log(`quadros ${L.length} · pose média ${(L.reduce((s, x) => s + x.pose, 0) / Math.max(1, L.length)).toFixed(2)} cm/quadro${T08 ? ' · TESTE 0,8 (tomadas × 0,8)' : ''}`);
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
const f1 = x => (Math.round(x * 10) / 10).toString().replace('.', ','), f2 = x => x.toFixed(2).replace('.', ','), pc = x => Math.round(x * 100) + '%';
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const ANDA = /walk|run|sprint|jog|strafe|turn|step|andar|correr|gira/i;
// clipe que pesa mais no quadro (na mistura, o anterior pesa clip[6])
const dom = q => !q.clip ? null : q.clip[3] && q.clip[6] > .5 ? { n: q.clip[3], q: q.clip[4], loop: q.clip[5] } : { n: q.clip[0], q: q.clip[1], loop: q.clip[2] };
// runs: quadros marcados com a mesma chave em sequência (gap ≤ 1 quadro) -> [{i0, i1, n, v: [valores]}]
const runs = (marks) => { const out = new Map(); for (const [key, i, v] of marks) { const a = out.get(key) || []; const L = a[a.length - 1];
    if (L && i - L.i1 <= 2) { L.i1 = i; L.n++; L.v.push(v); } else a.push({ i0: i, i1: i, n: 1, v: [v] }); out.set(key, a); } return out; };

// ---------- fronteiras de tomada e cortes de câmera
const bnd = [...new Set([...r.falas, ...r.cuts])].filter(x => x > r.intro + 1).sort((a, b) => a - b);
// diferença de câmera entre dois quadros, em "unidades de tranco": altura 3%, deslocamento 1,2% da largura, ângulo 0,5°
const camD = (a, b) => { const dp = sub(b.p, a.p), sx = dot(dp, a.rt) / a.vw, sy = dot(dp, a.up) / a.vw, dh = Math.log(b.vh / a.vh), an = ang3(a.d, b.d);
  return { sx, sy, dh, an, sh: Math.hypot(sx, sy), m: Math.max(Math.abs(dh) / .03, Math.hypot(sx, sy) / .012, an / .5) }; };
const CD = R.map((q, i) => i && R[i - 1] ? camD(R[i - 1].cam, q.cam) : null);
// índice do 1º quadro do plano novo → 'declarado' | 'câmera'
const corteEm = new Map();
for (const bk of bnd) { const i = idx(bk); if (i < 1 || !CD[i]) continue; const Ti = Tq(R[i]), e = r.falas.includes(bk) ? ent(Ti) : '';
  const cont = TOM ? /mistura|continu|\.fim\b/i.test(e) && !/^\s*corte/i.test(e) : false;
  if (TOM && !cont) corteEm.set(i, 'declarado'); else if (CD[i].m > (TOM ? 4 : .3)) corteEm.set(i, 'câmera'); }
// salto de câmera dentro da tomada: muda o plano (tamanho ≥ 25%, centro ≥ 30%, ângulo ≥ 30°) = corte; menos que isso = tranco (C8)
const SALTO_CAM = []; for (let i = 1; i < R.length; i++) { const c = CD[i]; if (corteEm.has(i) || !c || c.m <= 4 || c.m <= 3 * Math.max(CD[i - 1]?.m || 0, CD[i + 1]?.m || 0)) continue;
  if (Math.abs(Math.exp(c.dh) - 1) >= .25 || c.sh >= .3 || c.an >= 30) corteEm.set(i, 'câmera'); else SALTO_CAM.push(i); }
const planos = []; { let i0 = 0; for (let i = 1; i <= R.length; i++) if (i === R.length || corteEm.has(i)) { planos.push({ i0, i1: i - 1 }); i0 = i; } }
const planoDe = i => planos.findIndex(pl => i >= pl.i0 && i <= pl.i1);

// frente do corpo (linha do quadril) e eixo do rosto
const PS = R.filter(q => P(q) && q.raiz);
let SR = 1; { let sg = 0; PS.forEach(q => { const f = xz(q.raiz); [1, 2].forEach(j => { const h = xz(q.c[j].map((x, k) => x - q.p[k])); if (f && h) sg += f[0] * h[0] + f[1] * h[1]; }); }); SR = sg < 0 ? -1 : 1; }
const frente = q => { if (!q.coxa || !q.raiz) return null; const rx = q.coxa[1][0] - q.coxa[0][0], rz = q.coxa[1][2] - q.coxa[0][2]; let f = xz([rz, 0, -rx]); const ra = xz(q.raiz.map(x => x * SR));
  if (!f || !ra) return ra; if (f[0] * ra[0] + f[1] * ra[1] < 0) f = [-f[0], -f[1]]; return f; };
// EIXO DO ROSTO = z local do Bip01_Head (x = para cima; o mesmo de tomada.js e cena_portoes.mjs). Não calibrar pelo rumo no chão: com a cabeça
// tombada o x empatava com o z e o portão media o TOPO da cabeça como rosto (21/12, EP60: cabeça baixa passava)
const best = { a: 2, s: 1 };
// rumo do rosto no chão (null se a cabeça olha quase reto para baixo/cima)
const rosto = q => { if (!best || !q.cab) return null; const v = q.cab[best.a].map(x => x * best.s); return Math.hypot(v[0], v[2]) < .3 ? null : xz(v); };
const paraCam = q => xz(q.cam.d.map(x => -x));
// rosto em 3D (o rumo no chão some quando a cabeça baixa): eixo do Bip01_Head calibrado só no idle, pesado pela parte horizontal
let best3 = null; { const idl = PS.filter(q => q.clip && /idle/i.test(q.clip[0]) && !q.clip[3] && q.cab);
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) { let sm = 0, n = 0; idl.forEach(q => { const f = frente(q), v = q.cab[a].map(x => x * s), nv = Math.hypot(...v), c = xz(v); if (f && c && nv) { sm += (f[0] * c[0] + f[1] * c[1]) * Math.hypot(v[0], v[2]) / nv; n++; } });
    if (n >= 15 && (!best3 || sm / n > best3.v)) best3 = { a, s, v: sm / n }; } }
const rosto3 = q => { if (!best3 || !q.cab) return null; const v = q.cab[best3.a].map(x => x * best3.s), n = Math.hypot(...v); return n ? v.map(x => x / n) : null; };

// 1. SALTO NO CORTE (vale sem o kit). Mede quando o lugar é o mesmo: ≥ 3 objetos fixos à vista nos 2 lados do corte (parados ± 5 cm), o mesmo
//    "ponto N" na ficha, câmera no mesmo plano ou entra_de de mistura/continuidade. Compara o último quadro de Tn com o 1º de Tn+1 já assentado
//    (fim da mistura, ≤ 20 quadros): pelve ≤ 8 cm, rumo do quadril ≤ 15°, rosto (3D) ≤ 15°; na câmera no mesmo plano, também a pose ≤ 8 cm.
//    Deslocamento declarado (entra_de da Tn+1 ou lugar das duas: "2 m", "2º ponto", "chega", "anda até", "outro ponto", "volta ao") libera.
const DESLOC = /\d+([.,]\d+)?\s*m\b|\d+\s*[ºo°]\s*ponto|\bchega|\bandando\b|\banda at|\bdesloc|outro ponto|\bvai at|\bvolta (ao|à|a|para)\b|\bcaminha/i;
const pontoDe = i => { const m = String((TOM && TOM[i] && TOM[i].lugar) || '').match(/ponto\s*(\d+)/i); return m ? m[1] : null; };
const maoU = q => { const s = new Set(); Object.values(q.props || {}).forEach(L => L.forEach(x => (x.us || []).forEach(u => s.add(u)))); return s; };
const fixosComuns = (u, v) => { if (!u.objs || !v.objs) return { n: 0, mov: [] }; const mu = new Set([...maoU(u), ...maoU(v)]); let n = 0; const mov = [];
  for (const [uid, a] of Object.entries(u.objs)) { const c = v.objs[uid]; if (!c || !a[3] || !c[3] || mu.has(uid)) continue;
    if (P(u) && Math.hypot(a[0] - u.p[0], a[2] - u.p[2]) < .5 && Math.hypot(c[0] - v.p[0], c[2] - v.p[2]) < .5) continue;
    const dd = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]) * 100; if (dd <= 5) n++; else mov.push([a[4] || uid.slice(0, 8), dd]); }
  return { n, mov }; };
for (const bk of bnd) { const i = idx(bk); if (i < 1) continue; const u = R[i - 1], v0 = R[i]; if (!P(u) || !P(v0)) continue;
  const mesmo = ang3(u.cam.d, v0.cam.d) < 5 && d(u.cam.g, v0.cam.g) / 100 < .1 * u.cam.h && Math.abs(v0.cam.h / u.cam.h - 1) <= .1;
  const Ti = Tq(v0), Tu = Tq(u), e = r.falas.includes(bk) ? ent(Ti) : '', cont = /mistura|continu|\.fim\b/i.test(e) && !/^\s*corte/i.test(e);
  // mesmo lugar só com a ficha (tomadas.json): sem ela não há como declarar deslocamento
  const fx = fixosComuns(u, v0), pt = pontoDe(Tu) != null && pontoDe(Tu) === pontoDe(Ti), lugar = !!(TOM && TOM[Ti]) && (fx.n >= 3 || pt);
  const desl = r.falas.includes(bk) && DESLOC.test([e, TOM && TOM[Ti] && TOM[Ti].lugar, TOM && TOM[Tu] && TOM[Tu].lugar].join(' '));
  if (!mesmo && !cont && !(lugar && !desl)) continue;
  // 1º quadro assentado: fim da mistura (peso do clipe anterior ≤ 0,05), até 20 quadros
  let v = v0; for (let j = i; j < Math.min(R.length, i + 21); j++) { const q = R[j]; if (!P(q) || Tq(q) !== Ti) break; v = q; if (!q.clip || !q.clip[3] || !(q.clip[6] > .05)) break; }
  const pose = poseD(u, v0), corpo = Math.hypot(u.p[0] - v.p[0], u.p[2] - v.p[2]) * 100, giro = ang2(frente(u), frente(v)), ru = rosto3(u), rv = rosto3(v), gr = ru && rv ? ang3(ru, rv) : null;
  const ruim = []; if (mesmo && pose > 8) ruim.push(`pose ${f1(pose)} cm`); if (corpo > 8 && !desl) ruim.push(`pelve ${f1(corpo)} cm`); if (giro != null && giro > 15 && !desl) ruim.push(`rumo do corpo ${Math.round(giro)}°`);
  if (gr != null && gr > 15 && !desl) ruim.push(`rosto ${Math.round(gr)}°`);
  if (process.env.PZ_DEBUG) console.log(`debug corte T${Tu}→T${Ti}: fixos ${fx.n} ponto ${pt} desl ${desl} cont ${cont} mesmo ${mesmo} · pose ${f1(pose)} pelve ${f1(corpo)} rumo ${giro == null ? '-' : Math.round(giro)} rosto ${gr == null ? '-' : Math.round(gr)} (assentado +${v.k - v0.k})`);
  if (ruim.length) add(u.t, v.t, `SALTO NO CORTE: T${Tu}→T${Ti} ${ruim.join(', ')} entre o fim da T${Tu} e a T${Ti} ${v === v0 ? 'no 1º quadro' : 'assentada (+' + (v.k - v0.k) + ' quadros)'} (${mesmo ? 'câmera no mesmo plano' : cont ? 'entra_de "' + e + '"' : 'mesmo lugar: ' + (pt ? 'ponto ' + pontoDe(Ti) : fx.n + ' objetos fixos à vista')}; máx pelve 8 cm, rumo e rosto 15°; deslocamento só declarado no entra_de/lugar)`, Ti);
  // OBJETO MUDOU NO CORTE: no mesmo lugar, objeto fixo à vista nos 2 lados anda > 5 cm, mesmo com corte descrito (salvo o entra_de citar o objeto)
  if (lugar && !cont) { const mv = fx.mov.filter(([n]) => !/^A_/.test(n) && !(n && e.toLowerCase().includes(String(n).split('_')[0].toLowerCase())));
    if (mv.length && fx.n >= 3) add(u.t, v0.t, `OBJETO MUDOU NO CORTE: T${Tu}→T${Ti} ${mv.slice(0, 4).map(([n, dd]) => `${n} andou ${Math.round(dd)} cm`).join(', ')} (mesmo lugar: ${fx.n} objetos fixos parados; objeto fica onde estava ± 5 cm, salvo o entra_de dizer que mudou)`, Ti); } }

const comTom = R.filter(q => P(q) && q.tom);
if (!comTom.length) INFO.push('INFO: sem window.__tomada (episódio sem o kit projeto/tomada.js): DESLIZE, MÃO/FRENTE/CORPO NO ALVO, LADO DE USO, AÇÃO DE COSTAS NA PAREDE, CLIPE DA AÇÃO, ITEM NA MÃO, ITEM VIRADO NA MÃO, ROSTO NO GESTO, DE COSTAS NA AÇÃO, PARADO SEM AÇÃO, NÃO OLHA O ASSUNTO, BICHO VIRADO, BICHO DE QUINA, SOMBRA/HORA pulados');
else {
  // 2. DESLIZE
  { const mk = [];
    for (let i = 1; i < R.length; i++) { const u = R[i - 1], v = R[i]; if (!P(u) || !P(v) || !u.tom || !v.tom || Tq(u) !== Tq(v) || !u.pes || !v.pes || !u.pes[0] || !u.pes[1] || !v.pes[0] || !v.pes[1]) continue;
      if (r.cuts.includes(v.k)) continue;
      const pe = u.pes[0][1] <= u.pes[1][1] ? 0 : 1, dx = Math.hypot(v.pes[pe][0] - u.pes[pe][0], v.pes[pe][2] - u.pes[pe][2]) * 100;
      const cl = [...(u.tom.clipes || []), ...(v.tom.clipes || [])]; if (dx > 2 && !cl.some(c => ANDA.test(c))) mk.push([`${Tq(v)}|${(v.tom.clipes || []).join('+')}`, i, dx]); }
    runs(mk).forEach((a, key) => a.forEach(x => { const [T, cl] = key.split('|');
      add(R[x.i0].t, R[x.i1].t, `DESLIZE: T${T} pé de apoio anda ${f1(Math.max(...x.v))} cm/quadro sem clipe de andar (tocando: ${cl || 'nenhum'}; máx 2 cm)`, +T); })); }
  // 2b. PASSO CORRIDO / ANDA DE COSTAS (26/12, EP68, Klistro: "correr super rápido deslizando", "deslizar de costa"): EP ≥ 68
  if (+ep >= 68) { const rap = [], cos = [];
    for (let i = 1; i < R.length; i++) { const u = R[i - 1], v = R[i]; if (!P(u) || !P(v) || !u.tom || !v.tom || Tq(u) !== Tq(v) || r.cuts.includes(v.k)) continue;
      const mx = v.p[0] - u.p[0], mz = v.p[2] - u.p[2], vel = Math.hypot(mx, mz) * 30, cl = v.tom.clipes || [];
      if (!cl.some(c => /walk/i.test(c)) || cl.some(c => /run|sprint|jog|bwd|strafe/i.test(c))) continue;
      if (vel > 1.6) rap.push([Tq(v), i, vel]);
      const f = frente(v); if (vel > .3 && f && (f[0] * mx + f[1] * mz) / Math.hypot(mx, mz) < -.2) cos.push([Tq(v), i, vel]); }
    runs(rap).forEach((a, T) => a.forEach(x => { if (x.n >= 8) add(R[x.i0].t, R[x.i1].t, `PASSO CORRIDO: T${T} anda a ${f2(Math.max(...x.v))} m/s com clipe de andar (máx 1,6: dar mais quadros ao trajeto ou começar mais perto)`, +T); }));
    runs(cos).forEach((a, T) => a.forEach(x => { if (x.n >= 6) add(R[x.i0].t, R[x.i1].t, `ANDA DE COSTAS: T${T} o corpo vai para trás por ${x.n} quadros (virar para onde anda antes de andar)`, +T); })); }
  // 3. MÃO LONGE DO ALVO / FRENTE FORA DO ALVO
  { const mk = []; R.forEach((q, i) => { if (P(q) && q.tom && q.tom.contato && q.mao && q.alvo) mk.push([`${Tq(q)}|${q.tom.mao_osso}`, i, q]); });
    runs(mk).forEach((a, key) => a.forEach(x => { const [T, os] = key.split('|'), Q = x.v, ds = Q.map(q => d(q.mao, q.alvo)), ruim = ds.filter(v => v > 10).length;
      if (ruim / Q.length > .4) add(Q[0].t, Q[Q.length - 1].t, `MÃO LONGE DO ALVO: T${T} ${os} a ${f1(med(ds))} cm do alvo (${Math.round(ruim / Q.length * 100)}% da janela de contato acima de 10 cm; máx 40%)`, +T);
      const an = Q.map(q => { const dir = xz(q.alvo.map((v, k) => v - q.p[k])); return Math.hypot(q.alvo[0] - q.p[0], q.alvo[2] - q.p[2]) < .15 ? null : ang2(frente(q), dir); }).filter(v => v != null);
      if (an.length && med(an) > 35) add(Q[0].t, Q[Q.length - 1].t, `FRENTE FORA DO ALVO: T${T} corpo a ${Math.round(med(an))}° da direção do alvo (máx 35°)`, +T); })); }
  // 3b. CORPO DENTRO DO ALVO / LADO DE USO / AÇÃO DE COSTAS NA PAREDE (caixa do objeto do alvo)
  { const mk = []; R.forEach((q, i) => { if (P(q) && q.tom && q.ab && q.dentro && q.dentro.length) mk.push([`${Tq(q)}|${q.ab.nome}`, i, q.dentro]); });
    runs(mk).forEach((a, key) => a.forEach(x => { const [T, nome] = key.split('|'), os = [...new Set(x.v.flat())].map(n => n.replace('Bip01_', ''));
      add(R[x.i0].t, R[x.i1].t, `CORPO DENTRO DO ALVO: T${T} ${os.join(', ')} dentro da caixa de ${nome} (> 2 cm; o corpo fica fora do alvo, só a mão encosta)`, +T); }));
    const lado = [], par = []; R.forEach((q, i) => { if (!P(q) || !q.tom || !q.ab || !q.tom.contato) return; if (q.ab.movel) lado.push([`${Tq(q)}|${q.ab.nome}`, i, q]); if (q.ab.parede) par.push([`${Tq(q)}|${q.ab.nome}`, i, q]); });
    runs(lado).forEach((a, key) => a.forEach(x => { const [T, nome] = key.split('|'), q = x.v[x.v.length >> 1], { min, max } = q.ab, px = q.p[0], pz = q.p[2];
      const dx = Math.max(min[0] - px, 0, px - max[0]), dz = Math.max(min[2] - pz, 0, pz - max[2]), dist = Math.hypot(dx, dz), lx = max[0] - min[0], lz = max[2] - min[2];
      const naX = dz >= dx, ladoL = naX ? lx : lz, outro = naX ? lz : lx, u = naX ? (px - min[0]) / Math.max(1e-6, lx) : (pz - min[2]) / Math.max(1e-6, lz), ruim = [];
      if (dist < .3 || dist > .45) ruim.push(`pelve a ${f2(dist)} m da borda (0,30–0,45)`); if (ladoL < outro / 1.15) ruim.push('lado curto'); if (u < 1 / 3 || u > 2 / 3) ruim.push('fora do terço central do lado');
      if (ruim.length) add(R[x.i0].t, R[x.i1].t, `LADO DE USO: T${T} ${nome}: ${ruim.join(', ')}`, +T); }));
    runs(par).forEach((a, key) => a.forEach(x => { const [T, nome] = key.split('|'), q = x.v[x.v.length >> 1], { min, max } = q.ab, lx = max[0] - min[0], lz = max[2] - min[2];
      const c = [(min[0] + max[0]) / 2, (min[2] + max[2]) / 2], nr = lx < lz ? [Math.sign(q.p[0] - c[0]) || 1, 0] : [0, Math.sign(q.p[2] - c[1]) || 1], an = ang2(nr, paraCam(q));
      if (an != null && (an < 45 - 2 || an > 135 + 2)) add(R[x.i0].t, R[x.i1].t, `AÇÃO DE COSTAS NA PAREDE: T${T} ${nome}: normal a ${Math.round(an)}° do eixo da câmera (45°–135°; personagem de perfil)`, +T); })); }
  // 6. ROSTO DE COSTAS NO GESTO
  if (best) { INFO.push(`INFO: rosto = eixo ${best.s < 0 ? '−' : '+'}${'xyz'[best.a]} do Bip01_Head (eixo fixo do esqueleto); frente pelas mãos ${SR > 0 ? '+z' : '−z'} da raiz`);
    const mg = []; R.forEach((q, i) => { if (P(q) && q.tom && q.tom.gesto) mg.push([`${Tq(q)}`, i, ang2(xz(q.cab[best.a].map(x => x * best.s)), paraCam(q))]); });
    runs(mg).forEach((a, T) => a.forEach(x => { const v = x.v.filter(y => y != null), ruim = v.filter(y => y > 50).length;
      if (process.env.PZ_DEBUG) console.log(`debug rosto T${T}: mediana ${Math.round(med(v))}° (${v.length} quadros)`);
      if (v.length && ruim / v.length > .4) add(R[x.i0].t, R[x.i1].t, `ROSTO DE COSTAS NO GESTO: T${T} rosto a ${Math.round(med(v))}° da câmera (máx 50° em 60% do gesto)`, +T); }));
    // DE COSTAS NA AÇÃO (P13): rosto > 110° da câmera por > 1,5 s, fora de andar e de costas: motivo
    const mc = []; R.forEach((q, i) => { if (!P(q) || !q.tom || q.tom.costas) return; const dc = dom(q); if (dc && ANDA.test(dc.n)) return; const a = ang2(rosto(q), paraCam(q)); if (a != null && a > 110) mc.push([`${Tq(q)}`, i, a]); });
    runs(mc).forEach((a, T) => a.forEach(x => { if (x.n <= 45) return;
      add(R[x.i0].t, R[x.i1].t, `DE COSTAS NA AÇÃO: T${T} rosto a ${Math.round(med(x.v))}° da câmera por ${f1(x.n / 30)} s (máx 1,5 s de costas; só andando ou com costas: motivo na ficha)`, +T); }));
    // DE COSTAS NA FALA-CHAVE: na palavra da modal (0 a +0,5 s) o rosto (3D: cabeça baixa conta) a > 110° da câmera, mediana; costas: motivo libera
    if (best3) PALQ.forEach(w => { const t = TOM && TOM[w.T]; if (t && t.costas) return; const qs = R.filter(q => P(q) && q.k >= w.k && q.k <= w.k + 15 && Tq(q) === w.T && q.cab);
      const an = qs.map(q => { const f = rosto3(q); return f ? ang3(f, q.cam.d.map(x => -x)) : null; }).filter(x => x != null); if (an.length < 5) return;
      const m = med(an); if (m > 110) add(qs[0].t, qs[qs.length - 1].t, `DE COSTAS NA FALA-CHAVE: T${w.T} rosto a ${Math.round(m)}° da câmera na palavra "${w.palavra}" (máx 110°: na fala-chave o rosto vira para a câmera, de frente, 3/4 ou perfil)`, w.T); }); }
  // ROSTO ESCONDIDO (C7, P14; 21/12, 4ª revisão do EP60 P-8: na T7 a cabeça baixa por ~3 s, de cima só o cabelo, e o "indeciso" não se leu):
  // eixo do rosto (3D, cabeça baixa conta) · direção para a câmera < 0,2 por > 2 s seguidos na tomada (de costas no plano do chão fica com o DE COSTAS)
  // o eixo do osso não é a normal do rosto: a inclinação dele no idle (olhar no horizonte) é o zero
  if (best3) { const p0 = med(PS.filter(q => q.clip && /idle/i.test(q.clip[0]) && !q.clip[3] && q.cab).map(q => { const f = rosto3(q); return f ? Math.asin(Math.max(-1, Math.min(1, f[1]))) : null; }).filter(x => x != null)) || 0;
    if (process.env.PZ_DEBUG) console.log(`debug rosto3 inclinação do eixo no idle ${Math.round(p0 * 180 / Math.PI)}°`);
    const re = []; R.forEach((q, i) => { if (!P(q) || !q.cab || (q.tom && q.tom.costas)) return; const f0 = rosto3(q); if (!f0) return; const h = Math.hypot(f0[0], f0[2]); if (h < 1e-6) return;
      const pp = Math.asin(Math.max(-1, Math.min(1, f0[1]))) - p0, f = [f0[0] / h * Math.cos(pp), Math.sin(pp), f0[2] / h * Math.cos(pp)], c = q.cam.d.map(x => -x), nf = 1, nc = Math.hypot(...c);
      const dd = (f[0] * c[0] + f[1] * c[1] + f[2] * c[2]) / (nf * nc), ah = ang2(rosto(q), paraCam(q)); if (process.env.PZ_DEBUG && i % 15 === 0) console.log(`debug rosto3 T${Tq(q)} ${q.t}s dot ${dd.toFixed(2)} ah ${ah != null ? Math.round(ah) : '-'}`);
      // gesto, emote ou parado: a cara é a ação (máx 1 s); pegar, pescar, mexer no chão: a cabeça baixa é da ação (máx 2 s)
      const dc = dom(q), cara = !dc || /emote|thumbs|wave|shrug|nod|clap|salute|idle/i.test(dc.n);
      if (dd < .2 && (ah == null || ah <= 110)) re.push([`${Tq(q)}|${cara ? 'gesto' : 'ação'}`, i, dd]); });
    runs(re).forEach((a, key) => a.forEach(x => { const [T, tipo] = key.split('|'), mx = tipo === 'gesto' ? 30 : 60; if (x.n <= mx) return;
      add(R[x.i0].t, R[x.i1].t, `ROSTO ESCONDIDO: T${T} cabeça baixa no ${tipo} (rosto · câmera ${f2(Math.min(...x.v))}–${f2(Math.max(...x.v))}, mín 0,20) por ${f1(x.n / 30)} s: só o cabelo aparece (máx ${mx / 30} s ${tipo === 'gesto' ? 'em gesto, emote ou parado' : 'em ação'}; rosto de frente, 3/4 ou perfil para a reação se ler)`, +T); })); }
  // PARADO SEM AÇÃO (P25): idle sem ação e sem gesto > 3 s; sem_acao em 2 tomadas seguidas
  { const mk = []; R.forEach((q, i) => { if (!P(q) || !q.tom || q.tom.acao || q.tom.gesto) return; const dc = dom(q); if (dc && /idle/i.test(dc.n) && !ANDA.test(dc.n)) mk.push([`${Tq(q)}|${dc.n}`, i, 1]); });
    runs(mk).forEach((a, key) => a.forEach(x => { if (x.n <= 90) return; const [T, cl] = key.split('|');
      add(R[x.i0].t, R[x.i1].t, `PARADO SEM AÇÃO: T${T} ${cl} sem ação por ${f1(x.n / 30)} s (máx 3 s; ação do tema, de contexto ou reação)`, +T); }));
    (TOM || []).forEach((t, i) => { const u = TOM[i + 1]; if (u && String(t.sem_acao || '').trim() && String(u.sem_acao || '').trim()) { const j = idx(r.falas[i + 1]);
      add(j >= 0 ? R[j].t : (r.falas[i + 1] || 0) / 30, j >= 0 ? R[j].t : (r.falas[i + 1] || 0) / 30, `PARADO SEM AÇÃO: T${i} e T${i + 1} seguidas com sem_acao (nunca 2 seguidas)`, i + 1); } }); }
  // NÃO OLHA O ASSUNTO (P25): rosto a > 45° do assunto (alvo, ou bicho da ação) em ≥ 50% dos quadros; pelve a > 0,8 m dele
  { const mk = []; R.forEach((q, i) => { if (!P(q) || !q.tom || q.tom.gesto) return; const dc = dom(q); if (dc && ANDA.test(dc.n)) return;
      let s = q.alvo || null, nome = 'alvo', bi = null; if (!s && q.tom.bicho_acao) { bi = (q.an || []).find(x => x.u === q.tom.bicho_acao) || null; if (bi) { s = bi.cab || bi.pel; nome = 'bicho ' + bi.key; } } if (!s) return;
      const dist = Math.min(...(bi ? [bi.pel, s] : [s]).map(v => Math.hypot(v[0] - q.p[0], v[2] - q.p[2])));
      const a = dist < .15 ? null : ang2(rosto(q), xz(sub(s, q.c[0]))); mk.push([`${Tq(q)}|${nome}`, i, [a, dist]]); });
    runs(mk).forEach((a, key) => a.forEach(x => { if (x.n < 10) return; const [T, nome] = key.split('|'), an = x.v.map(v => v[0]).filter(v => v != null), ruim = an.filter(v => v > 45).length, dm = med(x.v.map(v => v[1]));
      const ms = []; if (an.length && ruim / an.length >= .5) ms.push(`rosto a ${Math.round(med(an))}° do ${nome} em ${Math.round(ruim / an.length * 100)}% dos quadros (máx 45°)`); if (dm > .8) ms.push(`pelve a ${f2(dm)} m do ${nome} (máx 0,8 m)`);
      if (ms.length) add(R[x.i0].t, R[x.i1].t, `NÃO OLHA O ASSUNTO: T${T} ${ms.join('; ')}`, +T); })); }
  // BICHO VIRADO (O6) / BICHO DE QUINA (O7): bicho da ação, pelo eixo pelve → cabeça dos ossos
  { const mv = [], mq = []; R.forEach((q, i) => { if (!q || !q.tom || !q.tom.bicho_acao) return; const bi = (q.an || []).find(x => x.u === q.tom.bicho_acao); if (!bi || !bi.cab) return; const ax = sub(bi.cab, bi.pel);
      mq.push([`${Tq(q)}|${bi.key}`, i, ang3(ax, q.cam.d)]);
      // O6 (22/12): o alvo da ficha (cocho, úbere, objeto; o próprio bicho fica fora) em qualquer ação com o bicho; sem ele, a mão no carinho/comida
      const al = q.alvo && !q.alvoBicho && Math.hypot(q.alvo[0] - bi.pel[0], q.alvo[2] - bi.pel[2]) >= .1 ? q.alvo : null;
      if (al) mv.push([`${Tq(q)}|${bi.key}|alvo`, i, ang2(xz(ax), xz(sub(al, bi.pel)))]);
      else if (P(q) && /pet|feed|hand|carinho|aliment/i.test(String(q.tom.acao || ''))) { const mao = q.mao || q.c[2]; mv.push([`${Tq(q)}|${bi.key}|mão`, i, ang2(xz(ax), xz(sub(mao, bi.pel)))]); } });
    runs(mq).forEach((a, key) => a.forEach(x => { const [T, k] = key.split('|'), m = med(x.v); if (m < 50 || m > 130) add(R[x.i0].t, R[x.i1].t, `BICHO DE QUINA: T${T} ${k} pelve → cabeça a ${Math.round(m)}° da direção da câmera (50°–130°: de lado)`, +T); }));
    runs(mv).forEach((a, key) => a.forEach(x => { const [T, k, de] = key.split('|'), v = x.v.filter(y => y != null), m = med(v); if (v.length && m > 30) add(R[x.i0].t, R[x.i1].t, `BICHO VIRADO: T${T} ${k} pelve → cabeça a ${Math.round(m)}° ${de === 'alvo' ? 'do alvo da ficha' : 'da mão'} (máx 30°)`, +T); })); }
  // ITEM VIRADO NA MÃO (P5)
  { const mk = []; R.forEach((q, i) => { if (!q || !q.tom || !q.vira) return; for (const s of ['R', 'L']) { const v = q.vira[s]; if (!v) continue; const it = q.tom.maos[s].item;
      if (v[0] > 10) mk.push([`${Tq(q)}|${s}|${it}|girado`, i, v[0]]); if (v[1] > 1.1) mk.push([`${Tq(q)}|${s}|${it}|esticado`, i, v[1]]); } });
    runs(mk).forEach((a, key) => a.forEach(x => { const [T, s, it, tipo] = key.split('|');
      add(R[x.i0].t, R[x.i1].t, tipo === 'girado' ? `ITEM VIRADO NA MÃO: T${T} mão ${s} — ${it} a ${Math.round(Math.max(...x.v))}° do encaixe do jogo (máx 10°)` : `ITEM VIRADO NA MÃO: T${T} mão ${s} — ${it} esticado (eixos ${f2(Math.max(...x.v))}×; máx 1,10×)`, +T); })); }
  // PUNHO TORCIDO (P29, Bruno 22/12: a mão e o braço deformavam mostrando o peixe): item na mão com o punho dobrado > 80° (medido no EP60:
  // deformado 89°–129°, natural ≤ 75°)
  { const mk = []; R.forEach((q, i) => { if (!q || !q.tom || !q.punho) return; for (const s of ['R', 'L']) { const v = q.punho[s]; if (v > 80 && q.tom.maos[s]) mk.push([`${Tq(q)}|${s}|${q.tom.maos[s].item}`, i, v]); } });
    runs(mk).forEach((a, key) => a.forEach(x => { const [T, s, it] = key.split('|'); if (x.n < 3) return;
      add(R[x.i0].t, R[x.i1].t, `PUNHO TORCIDO: T${T} mão ${s} dobrada ${Math.round(Math.max(...x.v))}° com ${it} (máx 80°: o kit gira o item, nunca o punho)`, +T); })); }
  // 4. CLIPE FORA DA AÇÃO
  { const CJ = new Map(), conj = a => { if (CJ.has(a)) return CJ.get(a); let s = null;
      if (/^animacao\./.test(a)) s = new Set([a.slice(9)]);
      else if (AC[a]) { s = new Set(); const pega = k => { const x = AC[k]; if (!x || typeof x !== 'object') return; (x.clipes || []).forEach(c => s.add(c));
          const vp = x.variante_por_altura; if (vp && typeof vp === 'object') Object.values(vp).flat().forEach(c => typeof c === 'string' && s.add(c)); };
        pega(a); Object.keys(AC).filter(k => k.startsWith(a + ':')).forEach(pega); (AC[a].variantes || []).forEach(pega); }
      CJ.set(a, s); return s; };
    const mk = [], sem = new Set(); R.forEach((q, i) => { if (!P(q) || !q.tom || !q.tom.acao) return; const s = conj(q.tom.acao); if (!s) { sem.add(q.tom.acao); return; }
      if (!(q.tom.clipes || []).some(c => s.has(c))) mk.push([`${Tq(q)}|${q.tom.acao}|${(q.tom.clipes || []).join('+')}`, i, 1]); });
    sem.forEach(a => INFO.push(`AVISO: ação "${a}" sem linha em referencias/dados-do-jogo/acao-clipe.json (CLIPE FORA DA AÇÃO não conferido nela)`));
    runs(mk).forEach((a, key) => a.forEach(x => { if (x.n <= 6) return; const [T, ac, cl] = key.split('|');
      add(R[x.i0].t, R[x.i1].t, `CLIPE FORA DA AÇÃO: T${T} ação ${ac} tocando ${cl || 'nada'} por ${x.n} quadros (esperado: ${[...conj(ac)].slice(0, 4).join(', ')}; máx 6)`, +T); })); }
  // 5. ITEM NA MÃO
  { const OS = { R: 'Bip01_Prop1', L: 'Bip01_Prop2' }, OUT = { R: 'L', L: 'R' }, mk = [], estado = (q, s) => { const de = q.tom.maos && q.tom.maos[s];
      return (q.props[(de && de.osso) || OS[s]] || []); };
    const nomeDe = x => x.it || x.u.slice(0, 8);
    R.forEach((q, i) => { if (!P(q) || !q.tom || !q.props) return; const T = Tq(q), M = q.tom.maos || {};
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
    for (let i = 1; i < R.length; i++) { const u = R[i - 1], v = R[i]; if (!P(u) || !P(v) || !u.tom || !v.tom || !u.props || !v.props) continue;
      for (const s of ['R', 'L']) { const a = estado(u, s).map(nomeDe).sort().join('+'), c = estado(v, s).map(nomeDe).sort().join('+'); if (a === c) continue;
        if (Tq(u) !== Tq(v)) { const e = ent(Tq(v)); if (!/corte/i.test(e)) add(u.t, v.t, `ITEM SUMIU NO CORTE: T${Tq(u)}→T${Tq(v)} mão ${s} ${a || 'vazia'} → ${c || 'vazia'} (entra_de "${e}"; mãos mudam só com corte declarado)`, Tq(v)); continue; }
        const dec = j => { const q = R[j]; return q && q.tom && q.tom.maos && q.tom.maos[s] ? q.tom.maos[s].item || '' : ''; };
        let mudou = false; for (let j = Math.max(1, i - 3); j <= Math.min(R.length - 1, i + 3); j++) if (dec(j) !== dec(j - 1)) mudou = true;
        if (!mudou) add(u.t, v.t, `ITEM SURGIU/SUMIU: T${Tq(v)} mão ${s} ${a || 'vazia'} → ${c || 'vazia'} sem pega/larga declarado (maos do kit) a ≤ 3 quadros`, Tq(v)); } } }
  // 7. SOMBRA FORA DA HORA / HORA VOLTOU
  { const mk = []; let hAnt = null;
    R.forEach((q, i) => { if (!P(q) || !q.tom) return; const T = Tq(q);
      if (q.tom.sol && q.sol) { const a = ang3(q.tom.sol, q.sol); if (a > 5) mk.push([`${T}`, i, [a, q.tom.hora]]); }
      if (typeof q.tom.hora === 'number') { if (hAnt && q.tom.hora < hAnt.h - 1e-3) add(hAnt.t, q.t, `HORA VOLTOU: T${hAnt.T} ${hAnt.h} h → T${T} ${q.tom.hora} h (a hora só avança; volta só com corte declarado)`, T); hAnt = { h: q.tom.hora, t: q.t, T }; } });
    runs(mk).forEach((a, T) => a.forEach(x => { const hs = x.v.map(v => v[1]).filter(h => typeof h === 'number'), hr = hs.length ? `${Math.min(...hs)}–${Math.max(...hs)} h` : 'hora ?';
      add(R[x.i0].t, R[x.i1].t, `SOMBRA FORA DA HORA: T${T} (${hr}) luz do sol a ${f1(Math.max(...x.v.map(v => v[0])))}° da direção da hora (máx 5°)`, +T); })); }
}
// PROJÉTIL FORA DA PONTA (P21, 22/12): objeto solto pequeno que voa (≥ 3 cm/quadro por ≥ 4 quadros, ≥ 30 cm no chão, afastando-se do personagem,
// saindo a ≤ 1,5 m de uma mão): no 1º quadro do voo, o trecho que ele percorreu nesse quadro (a 1ª posição recuada de um passo do voo) passa a
// ≤ 5 cm (superfície: centro − meio maior lado) da mão, da ponta ou do centro de um item da mão, no quadro do voo ou no anterior
{ const pv = new Map(); R.forEach((q, i) => { const u = R[i - 1]; if (!q || !u || !q.pj || !u.pj || corteEm.has(i) || Tde(q.k) !== Tde(u.k) || bnd.includes(q.k)) return;
    for (const [id, a] of Object.entries(q.pj)) { const b = u.pj[id]; if (!b) continue; if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) >= .03) (pv.get(id) || pv.set(id, []).get(id)).push([id, i, 1]); } });
  const segD = (p, a, b) => { const ab = sub(b, a), t = Math.max(0, Math.min(1, dot(sub(p, a), ab) / Math.max(1e-9, dot(ab, ab)))); return Math.hypot(...sub(p, a.map((v, j) => v + ab[j] * t))); };
  let voos = 0;
  pv.forEach(L => runs(L).forEach((a, id) => a.forEach(x => { if (x.n < 4) return; const q0 = R[x.i0], q1 = R[x.i0 + 1], qn = R[x.i1], P0 = q0.pj[id], P1 = q1 && q1.pj && q1.pj[id], Pn = qn.pj[id];
    if (!P1 || !P(q0) || Math.hypot(Pn[0] - P0[0], Pn[2] - P0[2]) < .3) return;
    if (P(qn) && Math.hypot(Pn[0] - qn.p[0], Pn[2] - qn.p[2]) < Math.hypot(P0[0] - q0.p[0], P0[2] - q0.p[2]) + .2) return;
    // início do voo: o trecho final longe (> 0,3 m) de toda ponta começa no quadro e; o voo sai do quadro mais perto de uma ponta nos 5 antes dele
    // (pendurado na ponta e balançando com ela ainda não é voo; no 1º quadro do voo a ponta ainda acompanha)
    const dp = i => { const q = R[i], o = q && q.pj && q.pj[id]; return o && q.pontas && q.pontas.length ? Math.min(...q.pontas.map(pt => d(o, pt) / 100)) : null; };
    if (!(dp(x.i1) > .3)) return; let e = x.i1; while (e - 1 >= x.i0 - 1 && dp(e - 1) > .3) e--;
    let j = e; for (let i = Math.max(x.i0 - 1, e - 5); i < e; i++) if (dp(i) != null && dp(i) < dp(j)) j = i;
    const dj = dp(j), Pj = R[j].pj[id], Pk = R[j + 1] && R[j + 1].pj && R[j + 1].pj[id]; if (!Pk || !P(R[j])) return;
    if (Math.min(d(Pj, R[j].c[1]), d(Pj, R[j].c[2])) / 100 > 1.5) return;
    // 1ª posição recuada de um passo do voo (soltou entre o quadro anterior e este) × pontas do quadro e do anterior
    voos++; const A = Pj.slice(0, 3).map((v, k) => 2 * v - Pk[k]), B = Pj.slice(0, 3), ps = [...(R[j].pontas || []), ...((R[j - 1] && R[j - 1].pontas) || [])];
    const dm = Math.max(0, Math.min(...ps.map(pt => segD(pt, A, B))) - Pj[3]);
    if (process.env.PZ_DEBUG) console.log(`debug projétil ${Pj[4] || id.slice(0, 8)} T${Tde(R[j].k)} ${R[j].t}s: voo de ${x.i1 - j} quadros, ${f2(dm)} m da ponta (centro a ${f2(dj)} m)`);
    if (dm > .05) add(R[j].t, qn.t, `PROJÉTIL FORA DA PONTA: T${Tde(R[j].k)} ${Pj[4] || 'objeto'} sai a ${Math.round(dm * 100)} cm da mão ou da ponta do item da mão no 1º quadro do voo (máx 5 cm)`, Tde(R[j].k));
    // quadro de soltar: só em clipe de arremesso (cast, throw), a ± 3 quadros do clipe do pico de velocidade da mão que segura o item.
    // o jogo não marca evento no Bob_FishingCast (a isca nasce na água por tempo, FishingRod.lua), então vale o gesto medido
    const cl = R[j].clip; if (!cl || !/cast|throw/i.test(cl[0])) { INFO.push(`INFO: PROJÉTIL FORA DA PONTA: voo aos ${R[j].t.toFixed(1)} s em clipe que não é de arremesso (${cl ? cl[0] : '-'}): quadro de soltar não conferido`); return; }
    const pico = [1, 2].map(m => { let v = 0, fr = null; for (const dir of [-1, 1]) for (let i = j; R[i] && R[i - 1] && Tde(R[i].k) === Tde(R[j].k) && R[i].clip && R[i].clip[0] === cl[0] && R[i - 1].clip && R[i - 1].clip[0] === cl[0] && R[i].clip[1] >= R[i - 1].clip[1] && Math.abs(i - j) < 90; i += dir) {
      const s = d(R[i].c[m], R[i - 1].c[m]); if (s > v) { v = s; fr = (R[i].clip[1] + R[i - 1].clip[1]) / 2; } } return { v, fr }; }).sort((a, b) => b.v - a.v)[0];
    if (pico.fr != null && Math.abs(cl[1] - pico.fr) > 3) add(R[j].t, R[j].t, `PROJÉTIL FORA DA PONTA: T${Tde(R[j].k)} ${Pj[4] || 'objeto'} solto no quadro ${f2(cl[1])} do ${cl[0]}; a mão lança no ${f2(pico.fr)} (máx 3 quadros do clipe)`, Tde(R[j].k)); })));
  INFO.push(`INFO: PROJÉTIL FORA DA PONTA (P21): ${voos} voo(s) medido(s) pela ponta (mão, ponta e centro do item da mão); quadro de soltar pelo pico de velocidade da mão no clipe`); }

// ---------------------------------------------------------------- personagem sem o kit (S.clip, ossos e caixas)
// PASSAGEM SEM CLIPE (P9): pelve muda > 30 cm de altura em < 10 quadros numa mistura sem clipe de passagem
{ const PASSA = /getup|get_up|standup|stand_up|sitdown|sit_down|sitin|sitout|sit_in|sit_out|tosit|tostand|liedown|lie_down|kneeldown|kneel_down|crouch|sneak|enter|exit|fall|rise|transition|_in$|_out$/i;
  const mk = []; for (let i = 1; i < R.length; i++) { const v = R[i]; if (!P(v) || !v.clip) continue; let j = i - 1; while (j > i - 10 && j > 0 && P(R[j - 1]) && planoDe(j - 1) === planoDe(i) && Tde(R[j - 1].k) === Tde(v.k)) j--;
    const u = R[j]; if (!P(u) || Tde(u.k) !== Tde(v.k) || planoDe(j) !== planoDe(i)) continue; const dh = Math.abs(v.p[1] - u.p[1]) * 100; if (dh <= 30) continue;
    const cls = new Set(); for (let k = j; k <= i; k++) if (R[k].clip) { cls.add(R[k].clip[0]); if (R[k].clip[3]) cls.add(R[k].clip[3]); }
    // mistura direta: no trecho, os dois clipes da mistura têm a pelve a > 30 cm um do outro (o salto vem da mistura, não do próprio clipe)
    const gap = Math.max(0, ...R.slice(j, i + 1).map(q => q.mixH ? Math.abs(q.mixH[0] - q.mixH[1]) * 100 : 0));
    if (gap > 30 && ![...cls].some(c => PASSA.test(c))) mk.push([`${Tde(v.k)}|${[...cls].join(' ↔ ')}`, i, [dh, gap]]); }
  runs(mk).forEach((a, key) => a.forEach(x => { const [T, cl] = key.split('|');
    add(R[x.i0].t, R[x.i1].t, `PASSAGEM SEM CLIPE: T${T} pelve muda ${f1(Math.max(...x.v.map(v => v[0])))} cm em < 10 quadros por mistura direta ${cl} (pelves dos clipes a ${f1(Math.max(...x.v.map(v => v[1])))} cm; máx 30 cm: clipe de passagem do jogo — sentar, levantar, agachar)`, +T); })); }
// GESTO CORTADO (P12): no último quadro da tomada o clipe sem laço ainda corre e falta > 3 quadros (e não continua na tomada seguinte)
for (const bk of bnd) { const i = idx(bk); if (i < 2) continue; const u = R[i - 1], u0 = R[i - 2], v = R[i]; if (!P(u) || !P(u0) || !u.clip || !u0.clip) continue;
  const c = dom(u), c0 = dom(u0); if (!c || c.loop || !c0 || c0.n !== c.n || !(c.q > c0.q + .01)) continue;
  const n = r.lens[c.n] || 0; if (!n || c.q >= n - 1 - 3) continue;
  // o mesmo clipe segue na tomada seguinte
  const cv = P(v) && v.clip ? [v.clip[0], v.clip[3]] : []; if (cv.includes(c.n) && v.clip && (v.clip[0] === c.n ? v.clip[1] : v.clip[4]) >= c.q - .5) continue;
  add(u.t, u.t, `GESTO CORTADO: T${Tde(u.k)} ${c.n} no quadro ${f1(c.q)} de ${n} no corte (termina ≥ 3 quadros antes do corte, em pose de descanso)`, Tde(u.k)); }
// CABEÇA AGITADA (P16): leitura (clipe read) com a cabeça > 0,1 cm por quadro (mediana do trecho)
{ const mk = []; for (let i = 1; i < R.length; i++) { const u = R[i - 1], v = R[i]; if (!P(u) || !P(v) || corteEm.has(i) || Tde(u.k) !== Tde(v.k)) continue; const c = dom(v);
    if (c && /read|newspaper|book|magazine/i.test(c.n)) mk.push([`${Tde(v.k)}|${c.n}`, i, d(u.c[0], v.c[0])]); }
  runs(mk).forEach((a, key) => a.forEach(x => { if (x.n < 10) return; const [T, cl] = key.split('|'), m = med(x.v);
    if (m > .1) add(R[x.i0].t, R[x.i1].t, `CABEÇA AGITADA: T${T} ${cl} cabeça a ${f2(m)} cm por quadro (mediana; máx 0,1 cm)`, +T); })); }
// AGACHADO NO AR (P17): pelve a < 0,6 m dos pés sem superfície a < 0,5 m embaixo dela
// pés no chão (agachar de cócoras) apoiam
{ const mk = []; R.forEach((q, i) => { if (P(q) && q.apoio != null && q.apoio > .5 && q.apoio > q.dobra + .05) mk.push([`${Tde(q.k)}`, i, q.apoio]); });
  runs(mk).forEach((a, T) => a.forEach(x => add(R[x.i0].t, R[x.i1].t, `AGACHADO NO AR: T${T} pelve dobrada sem apoio — superfície a ${f2(Math.min(...x.v))} m embaixo da pelve (máx 0,5 m)`, +T))); }
// PERSONAGEM ATRAVESSANDO OBJETO (P17): objeto solto ou zumbi
{ const mk = []; R.forEach((q, i) => { if (!P(q)) return; (q.atrav || []).forEach(n => mk.push([`${Tde(q.k)}|${n}`, i, 1]));
    (q.zs || []).forEach(z => { if (Math.hypot(z.pel[0] - q.p[0], z.pel[2] - q.p[2]) < .3 && Math.abs(z.pel[1] - q.p[1]) < .5) mk.push([`${Tde(q.k)}|zumbi`, i, 1]); }); });
  runs(mk).forEach((a, key) => a.forEach(x => { const [T, n] = key.split('|');
    add(R[x.i0].t, R[x.i1].t, `PERSONAGEM ATRAVESSANDO OBJETO: T${T} corpo dentro de ${n === 'zumbi' ? 'um zumbi (pelves a < 30 cm) (> 3 cm)' : /^outro personagem/.test(n) ? n : n + ' (> 3 cm)'}`, +T); })); }
// CABEÇA E QUADRIL AOS TRANCOS (P37, Bruno 24/12, EP63): aceleração do giro da cabeça no mundo e da altura da pelve, dentro da tomada. O SALTO mede posição e não via a cabeça girar 47° num quadro
if (+ep >= 63) { const eixos = m => m.map(v => { const n = Math.hypot(...v) || 1; return v.map(x => x / n); });
  // giro de a para b no mundo, em graus por eixo (parte antissimétrica de b·aᵀ; exato para giro pequeno, bastante até ~40°)
  const giro = (a, b) => { const M = (i, j) => b[0][i] * a[0][j] + b[1][i] * a[1][j] + b[2][i] * a[2][j], v = [M(2, 1) - M(1, 2), M(0, 2) - M(2, 0), M(1, 0) - M(0, 1)].map(x => x / 2), s = Math.hypot(...v), c = (M(0, 0) + M(1, 1) + M(2, 2) - 1) / 2, g = Math.atan2(s, c) * 180 / Math.PI; return s < 1e-9 ? [0, 0, 0] : v.map(x => x / s * g); };
  const pc = {}, pq = {}; for (let i = 2; i < R.length; i++) { const a = R[i - 2], b = R[i - 1], c = R[i]; if (![a, b, c].every(q => P(q) && q.cab && q.p) || c.k - a.k !== 2 || Tde(a.k) !== Tde(c.k)) continue; const T = Tde(c.k);
    const [A, B, C] = [a, b, c].map(q => eixos(q.cab)), u = giro(A, B), v = giro(B, C), g = Math.hypot(v[0] - u[0], v[1] - u[1], v[2] - u[2]), y = Math.abs(c.p[1] - 2 * b.p[1] + a.p[1]) * 100;
    if (g > 7) (pc[T] ??= []).push([i, g]); if (y > 2.5) (pq[T] ??= []).push([i, y]); }
  const diz = (o, m) => Object.entries(o).forEach(([T, l]) => { const x = l.reduce((p, q) => q[1] > p[1] ? q : p); add(R[l[0][0]].t, R[l[l.length - 1][0]].t, m(T, x, l.length), +T); });
  diz(pc, (T, x, n) => `CABEÇA AOS TRANCOS: T${T} o giro da cabeça muda ${Math.round(x[1])}° num quadro em ${f1(R[x[0]].t)} s, ${n} quadro(s) (máx 7°; regra que liga de uma vez ou tronco que dobra seco)`);
  diz(pq, (T, x, n) => `QUADRIL AOS TRANCOS: T${T} a altura da pelve pula ${f1(x[1])} cm num quadro em ${f1(R[x[0]].t)} s, ${n} quadro(s) (máx 2,5 cm)`); }
// GIRO SEM PASSO (P18): 2+ giros em sentidos opostos em 2 s sem andar; clipe Look em pé
{ const yaw = q => Math.atan2(q.raiz[0], q.raiz[2]) * 180 / Math.PI, ev = [];
  for (const pl of planos) { const Q = []; for (let i = pl.i0; i <= pl.i1; i++) if (P(R[i]) && R[i].raiz) Q.push(i); let ac = null;
    for (let a = 1; a < Q.length; a++) { const u = R[Q[a - 1]], v = R[Q[a]]; if (Tde(u.k) !== Tde(v.k)) { ac = null; continue; } let dy = yaw(v) - yaw(u); dy = ((dy + 540) % 360) - 180;
      if (Math.abs(dy) < .3) { if (ac && Q[a] - ac.i1 > 3) { if (Math.abs(ac.s) > 25) ev.push(ac); ac = null; } continue; }
      if (ac && Math.sign(dy) === Math.sign(ac.s) && Q[a] - ac.i1 <= 3) { ac.s += dy; ac.i1 = Q[a]; } else { if (ac && Math.abs(ac.s) > 25) ev.push(ac); ac = { i0: Q[a - 1], i1: Q[a], s: dy }; } }
    if (ac && Math.abs(ac.s) > 25) ev.push(ac); }
  ev.forEach(e => { const u = R[e.i0], v = R[e.i1]; e.anda = Math.hypot(v.p[0] - u.p[0], v.p[2] - u.p[2]); e.T = Tde(v.k); });
  const pa = ev.filter(e => e.anda < .15); for (let a = 1; a < pa.length; a++) { const e0 = pa[a - 1], e1 = pa[a]; if (e0.T === e1.T && Math.sign(e0.s) !== Math.sign(e1.s) && R[e1.i1].k - R[e0.i0].k <= 60)
    add(R[e0.i0].t, R[e1.i1].t, `GIRO SEM PASSO: T${e1.T} gira ${Math.round(Math.abs(e0.s))}° e volta ${Math.round(Math.abs(e1.s))}° em ${f1((R[e1.i1].k - R[e0.i0].k) / 30)} s sem andar (passinhos para "olhar"; máx 1 giro em 2 s)`, e1.T); }
  const mk = []; R.forEach((q, i) => { if (!P(q) || !q.clip || !q.pes) return; const c = dom(q), py = Math.min(...q.pes.filter(Boolean).map(v => v[1])); if (c && /look/i.test(c.n) && !/photo/i.test(c.n) && q.p[1] - py > .7) mk.push([`${Tde(q.k)}|${c.n}`, i, 1]); });
  runs(mk).forEach((a, key) => a.forEach(x => { const [T, cl] = key.split('|'); add(R[x.i0].t, R[x.i1].t, `GIRO SEM PASSO: T${T} clipe ${cl} em pé (Look não em pé)`, +T); })); }
// MÃO NO ROSTO (P19): mão a < 20 cm do centro da cabeça, item da mão a < 18 cm, fora de comer, beber, ler e enxugar
// (no 3D ou no plano da tela; item na tela: vértice mais perto a < MP_ITEM do centro da cabeça = encostado na cabeça)
const MP_ITEM = .24;
{ const LIVRE = /eat|drink|read|newspaper|book|magazine|wipe|brow|cough|sneeze|smok|yawn|pill|bandage|facepalm|scratch/i, mk = [];
  R.forEach((q, i) => { if (!P(q) || !q.mr) return; const c = dom(q); if (c && LIVRE.test(c.n)) return; const T = Tde(q.k);
    if (q.mr[0] < .2) mk.push([`${T}|mão L`, i, q.mr[0]]); if (q.mr[1] < .2) mk.push([`${T}|mão R`, i, q.mr[1]]); if (q.mr[2] != null && q.mr[2] < .18) mk.push([`${T}|item da mão`, i, q.mr[2]]);
    // na tela (21/12, EP60 T10 aceno "na testa", T0/T8 peixe na cabeça): o mesmo limite no plano da câmera, onde o 3D estava longe
    if (q.mp) { if (q.mp[0] < .2 && q.mr[0] >= .2) mk.push([`${T}|mão L na tela`, i, q.mp[0]]); if (q.mp[1] < .2 && q.mr[1] >= .2) mk.push([`${T}|mão R na tela`, i, q.mp[1]]);
      if (q.mp[2] != null && q.mp[2] < MP_ITEM && !(q.mr[2] != null && q.mr[2] < .18)) mk.push([`${T}|item da mão na tela`, i, q.mp[2]]); } });
  runs(mk).forEach((a, key) => a.forEach(x => { if (x.n < 3) return; const [T, o] = key.split('|'), it = /^item/.test(o), tela = / na tela$/.test(o);
    add(R[x.i0].t, R[x.i1].t, tela ? `MÃO NO ROSTO: T${T} ${o.replace(/ na tela$/, '')} a ${Math.round(Math.min(...x.v) * 100)} cm do centro da cabeça NA TELA (plano da câmera; mín ${it ? Math.round(MP_ITEM * 100) : 20} cm: na tela a ${it ? 'ponta do item' : 'mão'} encosta no rosto${it ? '' : '; aceno ao lado e acima da cabeça'})`
      : `MÃO NO ROSTO: T${T} ${o} a ${Math.round(Math.min(...x.v) * 100)} cm do centro da cabeça (mín ${it ? 18 : 20} cm ≈ 8 cm da pele; fora de comer, beber e ler)`, +T); })); }
// FLUIDEZ (P8, P28, 22/12), medida no MUNDO (o SALTO acima mede em volta da pelve e deixava passar pulo do corpo inteiro):
//   TRANCO           aceleração num quadro: pelve > 3,5, mão ou pé > 6 cm/quadro² (só episódio do kit, fora de corte)
//   PÉ ESCORREGANDO  corpo parado (pelve < 0,4 cm/quadro na média de 7) e o pé, no chão nos dois quadros, anda > 3 cm num quadro
if (comTom.length) { const cxz = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]) * 100, ok = i => R[i] && P(R[i]) && R[i].tom && R[i].c && R[i].pes, seg = (i, j) => { for (let x = i + 1; x <= j; x++) if (!ok(x) || corteEm.has(x) || Tq(R[x]) !== Tq(R[x - 1])) return false; return ok(i); };
  const pior = new Map(), nota = (tp, nm, lim, v, q) => { if (v <= lim) return; const k = `${tp}|${nm}|${Tq(q)}`, o = pior.get(k); if (!o) pior.set(k, { tp, nm, lim, v, q, n: 1 }); else { o.n++; if (v > o.v) { o.v = v; o.q = q; } } };
  const pts = q => [['pelve', q.p, 3.5], ['mão E', q.c[1], 6], ['mão D', q.c[2], 6], ['pé E', q.pes[0], 6], ['pé D', q.pes[1], 6]];
  for (let i = 1; i < R.length - 1; i++) { if (!seg(i - 1, i + 1)) continue; const A = pts(R[i - 1]), B = pts(R[i]), C = pts(R[i + 1]); B.forEach(([nm, b, lim], j) => nota('TRANCO', nm, lim, Math.hypot(...b.map((v, x) => A[j][1][x] - 2 * v + C[j][1][x])) * 100, R[i])); }
  const chao = Math.min(...R.filter((q, i) => ok(i)).flatMap(q => q.pes.map(p => p[1])));
  for (let i = 3; i < R.length - 3; i++) { if (!seg(i - 3, i + 3) || cxz(R[i + 3].p, R[i - 3].p) / 6 >= .4) continue; ['pé E', 'pé D'].forEach((nm, j) => { const b = R[i].pes[j], a = R[i - 1].pes[j]; if (Math.max(a[1], b[1]) < chao + .02) nota('PÉ ESCORREGANDO', nm, 3, cxz(a, b), R[i]); }); }
  pior.forEach(o => add(o.q.t, o.q.t, `${o.tp}: ${o.nm} a ${f2(o.v)} cm/quadro${o.tp === 'TRANCO' ? '²' : ''} na T${Tq(o.q)} (máx ${f2(o.lim)}; ${o.n} quadro(s))`, Tq(o.q))); }
// ROSTO (P27, 22/12): expressão facial do kit (expressoes.js), publicada em __tomada.rosto = { nome, k } (k = 0 neutro a 1 inteira)
//   ROSTO PARADO            EP ≥ 61 com o personagem de frente em cena e nenhuma expressão no vídeo inteiro
//   EXPRESSÃO CURTA         expressão que chega a 0,5 e fica < 20 quadros acima de 0,9 (não se lê), ou entra de um quadro para o outro (> 0,35)
//   EXPRESSÃO DESCONHECIDA  nome fora de expressoes.js (na ficha ou no episódio)
{ const nomes = new Set([...fs.readFileSync('expressoes.js', 'utf8').matchAll(/^  (\w+): \{ nome: '/gm)].map(m => m[1])), F = R.map((q, i) => [q, i]).filter(([q]) => P(q) && q.tom && q.tom.rosto && q.tom.rosto.nome);
  const vis = R.filter(q => P(q) && q.tom).length; if (+ep >= 61 && vis > 300 && !F.some(([q]) => q.tom.rosto.k > .9 && q.tom.rosto.nome !== 'neutro')) add(R[0].t, R[R.length - 1].t, 'ROSTO PARADO: nenhuma expressão facial no vídeo (palavra de reação na fala ou "expressao" na ficha; expressoes.js)');
  const ruim = new Set(); F.forEach(([q]) => { const n = q.tom.rosto.nome; if (!nomes.has(n) && !ruim.has(n)) { ruim.add(n); add(q.t, q.t, `EXPRESSÃO DESCONHECIDA: "${n}" na T${Tq(q)} (existem: ${[...nomes].join(', ')})`, Tq(q)); } });
  let g = []; const fecha = () => { if (!g.length) return; const pico = Math.max(...g.map(q => q.tom.rosto.k)), cheia = g.filter(q => q.tom.rosto.k > .9).length, n = g[0].tom.rosto.nome;
    if (n !== 'neutro' && pico >= .5 && cheia < 20) add(g[0].t, g[g.length - 1].t, `EXPRESSÃO CURTA: ${n} na T${Tq(g[0])} fica ${cheia} quadros inteira (mín 20)`, Tq(g[0])); g = []; };
  R.forEach((q, i) => { const x = P(q) && q.tom && q.tom.rosto, u = R[i - 1], y = u && P(u) && u.tom && u.tom.rosto, mesma = x && g.length && g[g.length - 1] === u && x.nome === y.nome && Tq(q) === Tq(u);
    if (x && y && !corteEm.has(i) && Tq(q) === Tq(u) && Math.abs((x.k || 0) - (y.k || 0)) > .35) add(q.t, q.t, `EXPRESSÃO CURTA: ${x.nome} entra ou sai de um quadro para o outro na T${Tq(q)} (máx 0,35 por quadro)`, Tq(q));
    if (!mesma) fecha(); if (x && x.nome && x.k > .02) g.push(q); }); fecha(); }
// GESTOS (21/12, 3ª revisão do EP60: joinha e polegar decupados que não se liam, gesto na palavra a 0,5 s do corte): todo gesto decupado
// (tomadas.json acoes animacao.s_*emote/thumbs/wave…) ou pedido no episódio pelo kit (cabe(palavra(i, 'frag'), 's_clip')) tem de acontecer e se ler:
//   REAÇÃO FALTANDO   o clipe não toca (é o que pesa) na tomada, ou não toca a ± 0,5 s da palavra pedida
//   GESTO CORTADO     palavra do gesto a < 1 s do corte da tomada (o gesto não cabe depois da palavra; pausa depois dela ou corte mais tarde)
//   GESTO COM A MÃO OCUPADA  a mão que faz o gesto (a que sobe ≥ 10 cm em relação à pelve) segura item em > 50% do gesto
//   GESTO BAIXO       polegar (thumbs) no pico abaixo do peito (meio de Spine1/Spine2 e Neck) − 2 cm
{ const GE = /emote|thumbs|wave|shrug|nod|clap|salute/i, CUT = T => r.falas[T + 1] ?? r.end, G0 = new Map();
  (TOM || []).forEach((t, T) => (t && t.acoes || []).forEach(a => { const m = String(a && a.acao || '').match(/^animacao\.(s_\w+)/i); if (m && GE.test(m[1])) G0.set(T + '|' + m[1].toLowerCase(), { T, clip: m[1].toLowerCase(), decup: true }); }));
  PALG.forEach(g => { if (!GE.test(g.clip)) return; const k = g.T + '|' + g.clip; G0.set(k, { ...(G0.get(k) || {}), ...g }); });
  const tq = k => f1(k / 30) + ' s';
  G0.forEach(g => { if (!(g.T >= 0 && g.T < r.falas.length)) return; const c0 = r.falas[g.T], c1 = CUT(g.T);
    const Q = R.filter(q => P(q) && q.k >= c0 && q.k < c1 && (dom(q) || {}).n === g.clip);
    if (!Q.length) { add(c0 / 30, c1 / 30, `REAÇÃO FALTANDO: T${g.T} ${g.clip} ${g.decup ? 'decupado (tomadas.json)' : 'pedido no episódio'} e não toca na tomada${g.frag ? ` (palavra "${g.frag}")` : ''}`, g.T); return; }
    if (g.k != null) {
      if (!Q.some(q => Math.abs(q.k - g.k) <= 15)) add(Q[0].t, Q[Q.length - 1].t, `REAÇÃO FALTANDO: T${g.T} ${g.clip} não toca na palavra "${g.frag}" (${tq(g.k)}; toca de ${tq(Q[0].k)} a ${tq(Q[Q.length - 1].k)}; ± 0,5 s da palavra)`, g.T);
      if (c1 - g.k < 30) add(g.k / 30, c1 / 30, `GESTO CORTADO: T${g.T} ${g.clip} na palavra "${g.frag}" (${tq(g.k)}) a ${f1((c1 - g.k) / 30)} s do corte (mín 1 s para o gesto se ler: pausa ≥ 1 s depois da palavra na voz ou corte mais tarde)`, g.T);
      // o kit (cabe) puxa o gesto para trás quando ele não cabe entre a palavra e o corte: o pico sai antes da palavra (EP60 T6: polegar 1,4 s antes de "um quarto")
      const ped = g.k + (g.d || 0); if (Q[0].k < ped - 3) add(Q[0].k / 30, c1 / 30, `GESTO CORTADO: T${g.T} ${g.clip} começa ${f1((ped - Q[0].k) / 30)} s antes do pedido ("${g.frag}" ${g.d ? (g.d > 0 ? '+ ' : '− ') + Math.abs(g.d) + ' quadros' : ''}, ${tq(ped)}): o gesto (${f1((Q[Q.length - 1].k - Q[0].k + 1) / 30)} s) não cabe entre a palavra e o corte e o kit adiantou; pausa depois da palavra na voz ou tomada mais longa`, g.T); }
    // mão do gesto: a que mais sobe em relação à pelve; < 10 cm = gesto de cabeça (sim/não), sem mão
    const q0 = Q[0], sobe = [1, 2].map(h => Math.max(...Q.map(q => (q.c[h][1] - q.p[1]) - (q0.c[h][1] - q0.p[1])))), h = sobe[0] >= sobe[1] ? 1 : 2;
    if (process.env.PZ_DEBUG) console.log('debug gesto:', JSON.stringify({ ...g, c0, c1, q0: Q[0].k, q1: Q[Q.length - 1].k, n: Q.length, sobe, peito: med(Q.map(q => q.peito).filter(x => x != null)), alt: Q.filter((q, j) => j % 6 === 0).map(q => [q.k, +(q.c[1][1] - q.p[1]).toFixed(2), +(q.c[2][1] - q.p[1]).toFixed(2)]) }));
    if (sobe[h - 1] < .1) return; const lado = h === 1 ? 'L' : 'R', os = lado === 'R' ? 'Bip01_Prop1' : 'Bip01_Prop2';
    const ocup = Q.filter(q => q.props && (q.props[os] || []).length);
    if (ocup.length > Q.length / 2) add(Q[0].t, Q[Q.length - 1].t, `GESTO COM A MÃO OCUPADA: T${g.T} ${g.clip} feito com a mão ${lado}, que segura ${[...new Set(ocup.flatMap(q => q.props[os].map(x => x.it || 'item')))].join(', ')} (o gesto não se lê: largar o item antes ou fazer com a mão livre)`, g.T);
    if (/thumbs/.test(g.clip)) { const pico = Math.max(...Q.map(q => q.c[h][1] - q.p[1])), pe = med(Q.map(q => q.peito).filter(x => x != null));
      if (pe && pico < pe - .02) add(Q[0].t, Q[Q.length - 1].t, `GESTO BAIXO: T${g.T} ${g.clip} com a mão ${lado} no máximo a ${Math.round(pico * 100)} cm acima da pelve, abaixo do peito (${Math.round(pe * 100)} cm): o polegar se lê na altura do peito, de frente`, g.T); } }); }
// ZUMBI COLADO (P22): zumbi a < 0,8 m por > 15 quadros sem atacar
{ const ATACA = /attack|bite|lunge|grab|feed|eat|hit|thump|claw|shove/i, mk = []; let ant = new Map();
  R.forEach((q, i) => { if (!P(q)) { ant = new Map(); return; } const agora = new Map(); (q.zs || []).forEach(z => { agora.set(z.u, z); const dd = Math.hypot(z.pel[0] - q.p[0], z.pel[2] - q.p[2]); if (dd >= .8) return;
      const z0 = ant.get(z.u), mexe = z0 && z.hs.some((h, j) => h && z0.hs[j] && d(sub(h, z.pel), sub(z0.hs[j], z0.pel)) > 3);
      if (!(z.clip && ATACA.test(z.clip)) && !mexe) mk.push([`${Tde(q.k)}|${z.u}`, i, dd]); }); ant = agora; });
  runs(mk).forEach((a, key) => a.forEach(x => { if (x.n <= 15) return; const [T] = key.split('|');
    add(R[x.i0].t, R[x.i1].t, `ZUMBI COLADO: T${T} zumbi a ${f2(Math.min(...x.v))} m por ${x.n} quadros sem atacar (a < 0,8 m ataca em ≤ 15 quadros)`, +T); })); }

// ---------------------------------------------------------------- bichos sem o kit
// DESLIZE (bicho) (O8) e BICHO SURGIU (O8)
{ const mk = [];
  for (let i = 1; i < R.length; i++) { const u = R[i - 1], v = R[i]; if (!u || !v || corteEm.has(i) || Tde(u.k) !== Tde(v.k) || bnd.includes(v.k)) continue; const A = new Map((u.an || []).map(x => [x.u, x]));
    for (const b of v.an || []) { const a = A.get(b.u);
      if (!a) { if (b.dentro > .05) add(v.t, v.t, `BICHO SURGIU: T${Tde(v.k)} ${b.key} aparece dentro do quadro (${pc(b.dentro)} da caixa à vista) no quadro ${v.k - (r.falas[Tde(v.k)] ?? 0)} da tomada (entra andando de fora ou já está no 1º quadro)`, Tde(v.k)); continue; }
      const anda = Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]);
      if (anda > .5 && Math.max(a.dentro, b.dentro) > .05) { add(u.t, v.t, `BICHO SURGIU: T${Tde(v.k)} ${b.key} pula ${f2(anda)} m num quadro (teleporte; anda com o clipe de andar)`, Tde(v.k)); continue; }
      if (!a.low || anda < .005 || !a.low2 || !b.low2) continue;
      // pés no chão = até 3 cm acima do mais baixo; desliza se NENHUM deles fica parado (quadrúpede sempre tem um apoiado)
      const ys = Object.values(a.low2).map(x => x[1]), y0 = Math.min(...ys), dxs = Object.entries(a.low2).filter(([n, x]) => x[1] <= y0 + .03 && b.low2[n]).map(([n, x]) => Math.hypot(b.low2[n][0] - x[0], b.low2[n][2] - x[2]) * 100);
      if (!dxs.length || y0 > .025) continue; const dx = Math.min(...dxs);   // y0 > 2,5 cm: as quatro patas no ar (galope do jogo, EP61)
      if (dx > 2 && b.dentro > .05) mk.push([`${Tde(v.k)}|${b.key}|${b.u}`, i, dx]); } }
  runs(mk).forEach((a, key) => a.forEach(x => { if (x.n < 2) return; const [T, k] = key.split('|');
    add(R[x.i0].t, R[x.i1].t, `DESLIZE (bicho): T${T} ${k} pé de apoio anda ${f1(Math.max(...x.v))} cm/quadro com o corpo andando (máx 2 cm: clipe de andar do jogo na velocidade dele)`, +T); })); }
// ESTADO MUDOU NO CORTE (N4): item ou bicho visível nos dois lados do corte muda > 5 cm; na mistura, também some
for (const bk of bnd) { const i = idx(bk); if (i < 1) continue; const u = R[i - 1], v = R[i]; if (!u || !v || !u.objs || !v.objs) continue; const Ti = Tde(v.k), e = r.falas.includes(bk) ? ent(Ti) : '';
  // corte com descrição = motivo
  const cont = /mistura|continu|\.fim\b/i.test(e) && !/^\s*corte/i.test(e), motivo = !cont && e.replace(/^\s*corte\s*/i, '').replace(/[()\s.]/g, '').length > 0; if (motivo) continue;
  // fonte que acende/apaga ou passagem de hora declarada na ficha: a luz própria pode mudar no corte (FONTE MUDOU DE ESTADO, N7, confere a ficha)
  const tf = TOM && TOM[Ti], luzMuda = !!(tf && (tf.passagem || (tf.fontes || []).some(f => f && (f.acende || f.apaga))));
  const ms = []; for (const [uid, a] of Object.entries(u.objs)) { const c = v.objs[uid]; if (!a[3]) continue;
    if (!c) { if (cont) ms.push(`${a[4] || uid.slice(0, 8)} sumiu`); continue; } if (!c[3] && !cont) continue; const dd = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]) * 100;
    if (dd > 5) ms.push(`${a[4] || uid.slice(0, 8)} andou ${Math.round(dd)} cm`);
    // estado (22/12): luz própria, peças à vista, desenho (porta), userData.estado; giro > 20° (de pé × tombado, porta aberta × fechada)
    if (a[5] != null && c[5] != null && a[5] !== c[5]) { const ea = a[5].split('|'), ec = c[5].split('|'), dif = ea.map((x, j) => x !== ec[j] && !(j === 0 && luzMuda) ? `${x || '-'} → ${ec[j] || '-'}` : null).filter(Boolean);
      if (dif.length) ms.push(`${a[4] || uid.slice(0, 8)} ${dif.join(', ')}`); }
    if (a[6] && c[6]) { const g = 2 * Math.acos(Math.min(1, Math.abs(a[6].reduce((s, v, j) => s + v * c[6][j], 0)))) * 180 / Math.PI; if (g > 20) ms.push(`${a[4] || uid.slice(0, 8)} girou ${Math.round(g)}°`); } }
  if (ms.length) add(u.t, v.t, `ESTADO MUDOU NO CORTE: T${Tde(u.k)}→T${Ti} ${ms.slice(0, 4).join(', ')}${ms.length > 4 ? ` e mais ${ms.length - 4}` : ''} (entra_de "${e}"; mesmo objeto no mesmo lugar ± 5 cm, salvo motivo na ficha)`, Ti); }

// ---------------------------------------------------------------- câmera
const Tcam = i => Tde(R[i].k);
if (r.cinema) INFO.push('INFO: vídeo 3D/cinema: CÂMERA FORA DO JOGO e ZOOM ALÉM DO JOGO pulados (câmera livre)');
else {
  // CÂMERA FORA DO JOGO (V1)
  { const mk = []; R.forEach((q, i) => { const el = Math.asin(-q.cam.d[1]) * 180 / Math.PI, az = Math.atan2(-q.cam.d[0], -q.cam.d[2]) * 180 / Math.PI;
      if (Math.abs(el - 30) > .05 || Math.abs(az - 45) > .05) mk.push([`${el.toFixed(2)}|${az.toFixed(2)}`, i, 1]); });
    runs(mk).forEach((a, key) => a.forEach(x => { const [el, az] = key.split('|');
      add(R[x.i0].t, R[x.i1].t, `CÂMERA FORA DO JOGO: elevação ${el.replace('.', ',')}°, azimute ${az.replace('.', ',')}° (jogo: 30,0° ± 0,05° e 45° fixo, Core.DoPushIsoStuff; DIR do engine.js)`, Tcam(x.i0)); })); }
  // ZOOM ALÉM DO JOGO (V2)
  { const mk = []; R.forEach((q, i) => { const T = Tde(q.k), forte = +ep >= 70 && +ep < 90 && (T === 0 || T === r.falas.length - 1); if (q.sprite && !(forte && q.cam.vh / .86 >= (+ep >= 73 ? 2.7 : 3.75))) mk.push([`${Tcam(i)}`, i, q.cam.vh / .86]); });
    runs(mk).forEach((a, T) => a.forEach(x => add(R[x.i0].t, R[x.i1].t, `ZOOM ALÉM DO JOGO: T${T} h ${f2(Math.min(...x.v))} com sprite no quadro (${Math.round(1920 / (Math.min(...x.v) * .86))} px por unidade; mín h 5,0 = 447 px, zoom máximo do jogo na escala do jogo)`, +T))); }
}
// TRANCO DE CÂMERA / PAN RÁPIDO (C8): dentro do plano (corte fora)
{ const tr = [], pn = [], ac = [], sp = R.map((q, i) => CD[i] && !corteEm.has(i) ? CD[i].sh * 30 : null);
  const sp5 = sp.map((v, i) => { if (v == null) return null; const w = []; for (let j = i - 2; j <= i + 2; j++) if (sp[j] != null && planoDe(j) === planoDe(i)) w.push(sp[j]); return w.reduce((s, x) => s + x, 0) / w.length; });
  for (let i = 1; i < R.length; i++) { const c = CD[i]; if (!c || corteEm.has(i)) continue;
    if (Math.abs(c.dh) > .03) tr.push([`${Tcam(i)}|altura`, i, Math.abs(c.dh)]);
    if (SALTO_CAM.some(j => Math.abs(j - i) <= 3)) continue;
    if (sp5[i] > .35) pn.push([`${Tcam(i)}`, i, sp5[i]]);
    if (sp5[i - 1] != null && Math.max(sp5[i], sp5[i - 1]) > .1 && Math.abs(sp5[i] - sp5[i - 1]) > .035 + .01) ac.push([`${Tcam(i)}`, i, Math.abs(sp5[i] - sp5[i - 1])]); }
  // inversão de sentido em < 10 quadros (x, y da tela e altura), com velocidade de verdade dos dois lados
  for (const [nome, f, thr] of [['lado', c => c.sx, .0015], ['vertical', c => c.sy, .0015], ['altura', c => c.dh, .003]]) { let ult = null;
    for (let i = 1; i < R.length; i++) { const c = CD[i]; if (!c || corteEm.has(i)) { ult = null; continue; } const v = f(c); if (Math.abs(v) < thr) continue;
      if (ult && Math.sign(v) !== Math.sign(ult.v) && i - ult.i < 10 && planoDe(i) === planoDe(ult.i)) tr.push([`${Tcam(i)}|inversão ${nome}`, i, i - ult.i]); ult = { i, v }; } }
  SALTO_CAM.forEach(i => tr.push([`${Tcam(i)}|salto`, i, CD[i]]));
  runs(tr).forEach((a, key) => a.forEach(x => { const [T, o] = key.split('|');
    if (o === 'salto') { const c = x.v[0]; add(R[x.i0].t, R[x.i1].t, `TRANCO DE CÂMERA: T${T} salto de ${pc(c.sh)} da largura e ${pc(Math.abs(Math.exp(c.dh) - 1))} de altura num quadro, dentro da tomada (máx 3%: sem corte, a câmera anda)`, +T); return; }
    if (o === 'altura') add(R[x.i0].t, R[x.i1].t, `TRANCO DE CÂMERA: T${T} altura muda ${f1(Math.max(...x.v) * 100)}% num quadro (máx 3%)`, +T); }));
  // inversões: uma linha por tomada e sentido (quantas vezes, menor intervalo)
  runs(tr).forEach((a, key) => { const [T, o] = key.split('|'); if (!o.startsWith('inversão')) return; const v = a.flatMap(x => x.v), n = a.reduce((s, x) => s + x.n, 0);
    add(R[a[0].i0].t, R[a[a.length - 1].i1].t, `TRANCO DE CÂMERA: T${T} ${o} em ${Math.min(...v)}${Math.max(...v) > Math.min(...v) ? '–' + Math.max(...v) : ''} quadros${n > 1 ? `, ${n} vezes` : ''} (mín 10)`, +T); });
  runs(pn).forEach((a, T) => a.forEach(x => add(R[x.i0].t, R[x.i1].t, `PAN RÁPIDO: T${T} câmera a ${f2(Math.max(...x.v))} da largura por segundo (máx 0,35)`, +T)));
  runs(ac).forEach((a, T) => { const v = a.flatMap(x => x.v);
    add(R[a[0].i0].t, R[a[a.length - 1].i1].t, `PAN RÁPIDO: T${T} arranque/freada de até ${f2(Math.max(...v) * 30)} da largura/s²${a.length > 1 ? `, ${a.length} vezes` : ''} (aceleração e frenagem em ≥ 10 quadros)`, +T); }); }
// ABERTURA SEM PLANO ABERTO (C5) e o fecho (G6): EP ≥ 67 em loop, antes subindo
{ const off = r.falas.length ? r.falas[0] + 3 : 0, vh = R.map(q => q.cam.vh), m = med(vh), ab = R.map((q, i) => i).filter(i => R[i].k >= off && R[i].k < off + 45);
  if (ab.length && !r.semAbertura) { const mn = Math.min(...ab.map(i => vh[i])); if (mn < 1.5 * m) add(R[ab[0]].t, R[ab[ab.length - 1]].t, `ABERTURA SEM PLANO ABERTO: nos 1,5 s após OFF a altura cai a ${f2(mn / m)} × a mediana do vídeo (mín 1,5×: abre do alto, fecha na ação)`, Tcam(ab[0])); }
  if (r.semAbertura) { const g = R.map((q, i) => i).filter(i => R[i].k < 30); const mx = g.length ? Math.max(...g.map(i => vh[i])) : 0;
    if (mx > 1.15 * m) add(R[g[0]].t, R[g[g.length - 1]].t, `GANCHO LONGE: no 1º segundo a câmera está a ${f2(mx / m)} × a altura mediana do vídeo (máx 1,15×: o problema perto e grande já no 1º quadro)`, 0); }
  // GANCHO FRACO (C9, Klistro 27/12, EP ≥ 70): quadro 0 de perto (h ≤ 4,8; EP ≥ 77 h ≤ 5,75, um limite só de close) e a câmera fecha ≥ 10% até 1,5 s (o problema cresce na tela)
  if (r.semAbertura && +ep >= 70 && +ep < 90) { const g = R.map((q, i) => i).filter(i => R[i].k < 45);
    if (g.length) { const h0 = vh[g[0]] / .86, mn = Math.min(...g.map(i => vh[i])) / .86;
      const hx = +ep >= 77 ? 5.75 : 4.8; if (h0 > hx) add(R[g[0]].t, R[g[0]].t, `GANCHO FRACO: quadro 0 com h ${f2(h0)} (máx ${String(hx).replace('.', ',')}: personagem e problema grandes)`, 0);
      if (mn > .9 * h0) add(R[g[0]].t, R[g[g.length - 1]].t, `GANCHO FRACO: até 1,5 s a câmera fecha só ${Math.round((1 - mn / h0) * 100)}% (mín 10%)`, 0); } }
  // GANCHO SEM PLANO NOVO (D26, Klistro 29/12, EP ≥ 71): entre 1,5 s e 3,5 s o enquadramento muda (corte, altura ±15% ou alvo a ≥ 1 m)
  if (r.semAbertura && +ep >= 71 && +ep < 90) { const em = k => R.findIndex(q => q.k >= k), a = em(45), z = em(105);
    if (a >= 0 && z > a) { const A0 = R[a].cam, muda = R.slice(a + 1, z + 1).some((q, j) => corteEm.has(a + 1 + j) || Math.abs(q.cam.vh / A0.vh - 1) >= .15 || Math.hypot(q.cam.tg[0] - A0.tg[0], q.cam.tg[2] - A0.tg[2]) >= 1);
      if (!muda) add(R[a].t, R[z].t, 'GANCHO SEM PLANO NOVO: de 1,5 s a 3,5 s o enquadramento é o mesmo (abrir ou fechar ≥ 15%, andar o alvo ≥ 1 m ou cortar)', 0); } }
  const uT = r.falas.length - 1, iu = R.map((q, i) => i).filter(i => Tde(R[i].k) === uT);
  if (r.semAbertura && uT >= 0 && iu.length) {   // 27/12, Klistro: o vídeo recomeça sem emenda
    const a = R[0].cam, k = iu[iu.length - 1], b = R[k].cam, dist = Math.hypot(a.tg[0] - b.tg[0], a.tg[2] - b.tg[2]), alt = b.vh / a.vh, an = ang3(a.d, b.d);
    if (dist >= 2 || Math.abs(alt - 1) > .25 || an > 20) add(R[k].t, R[k].t, `FECHO SEM LOOP: T${uT} termina com alvo a ${f2(dist)} m, altura ${f2(alt)} × e ângulo ${Math.round(an)}° do 1º quadro (máx 2 m, ±25%, 20°: o último plano volta ao enquadramento do começo)`, uT); }
  else if (!r.semAbertura && uT >= 0 && iu.length > 30) { const hm = vh[iu[iu.length >> 1]], fim = iu.slice(-30), mx = Math.max(...fim.map(i => vh[i]));
    if (mx < 1.5 * hm) add(R[fim[0]].t, R[fim[fim.length - 1]].t, `FECHO SEM SUBIR: T${uT} nos últimos 30 quadros a câmera chega a ${f2(mx / hm)} × a altura do meio da tomada (mín 1,5×: o último plano sobe e segura)`, uT); } }
// PLANO REPETIDO (D3), CORTE SEM MUDANÇA (G2), PLANO CURTO (G3), EIXO CRUZADO (G1)
{ const meio = planos.map(pl => R[(pl.i0 + pl.i1) >> 1].cam), Ts = planos.map(pl => [...new Set(R.slice(pl.i0, pl.i1 + 1).map(q => Tde(q.k)))]);
  // 21/12 (4ª revisão do EP60 N-2: fim da T0, T1 e T10 no mesmo canto do píer e no mesmo tamanho): o plano é medido em 3 pontos (15%, 50% e 85%
  // do trecho), não só no meio; dois planos são o mesmo quando algum par de pontos é o mesmo plano (o plano que fecha ou abre passa pelos outros)
  const TAM_IG = .25;   // D3: altura ± 25%
  // só ponto PARADO conta (altura da câmera muda < 10% em ± 10 quadros): o zoom que passa pelo tamanho de outro plano (fecho que sobe) não é o plano
  const parado = i => { const a = R[Math.max(0, i - 10)].cam.vh, b = R[Math.min(R.length - 1, i + 10)].cam.vh; return Math.abs(b / a - 1) < .1; };
  const am = planos.map(pl => { const L = [.15, .5, .85].map(u => Math.round(pl.i0 + (pl.i1 - pl.i0) * u)).filter(parado).map(i => R[i].cam); return L.length ? L : [R[(pl.i0 + pl.i1) >> 1].cam]; });
  const igual1 = (a, b) => Math.hypot(a.tg[0] - b.tg[0], a.tg[2] - b.tg[2]) < 2 && Math.abs(a.vh / b.vh - 1) <= TAM_IG && ang3(a.d, b.d) <= 20;
  const igual = (a, b) => { const A = am[meio.indexOf(a)], B = am[meio.indexOf(b)]; return A && B ? A.some(x => B.some(y => igual1(x, y))) : igual1(a, b); };
  // grupo = um plano e todos os iguais a ELE (sem encadear: A≈B e B≈C não faz A≈C); grupo contido em outro sai
  let grupos = planos.map((_, a) => [a, ...planos.map((_, c) => c).filter(c => c !== a && igual(meio[a], meio[c]))].sort((x, y) => x - y)).filter(g => g.length > 2);
  grupos = grupos.filter((g, a) => !grupos.some((h, c) => c !== a && h.length >= g.length && g.every(x => h.includes(x)) && (h.length > g.length || c < a)));
  grupos.forEach(g => { const ts = g.map(i => 'T' + Ts[i].join('+'));
    add(R[planos[g[0]].i0].t, R[planos[g[g.length - 1]].i1].t, `PLANO REPETIDO: o mesmo plano (alvo < 2 m, altura ±25%, ângulo ±20°, em 15%, 50% ou 85% do trecho, câmera parada) em ${g.length} planos: ${ts.join(', ')} (máx 2 no vídeo)`, Ts[g[g.length - 1]][0]); });
  corteEm.forEach((tipo, i) => { const a = R[i - 1].cam, b = R[i].cam, tam = Math.abs(b.vh / a.vh - 1), dp = sub(b.tg, a.tg), cen = Math.hypot(dot(dp, a.rt), dot(dp, a.up)) / a.vw, an = ang3(a.d, b.d);
    if (tam < .25 && cen < .3 && an < 30) add(R[i - 1].t, R[i].t, `CORTE SEM MUDANÇA: T${Tde(R[i - 1].k)}→T${Tde(R[i].k)} tamanho ${pc(tam)}, centro ${pc(cen)} da largura, ângulo ${Math.round(an)}° (mín 25%, 30% ou 30°; senão o plano segue com mistura, sem corte)`, Tde(R[i].k)); });
  const ins = T => { const t = TOM && TOM[T]; return !!(t && (t.inserto || /inserto/i.test(JSON.stringify(t.camera || {})))); };
  // último trecho cortado pelo t1 pedido; o primeiro, pelo t0 (EP65, 24/12: medir só T0 a T2 começava no meio da abertura)
  planos.forEach((pl, j) => { const n = R[pl.i1].k - R[pl.i0].k + 1; if (n >= 45 || Ts[j].every(ins)) return; if (j === planos.length - 1 && R[pl.i1].k < r.end - 2) return; if (j === 0 && +a0 > 0) return;
    add(R[pl.i0].t, R[pl.i1].t, `PLANO CURTO: T${Ts[j].join('+')} plano de ${f2(n / 30)} s (mín 1,5 s, salvo inserto declarado)`, Ts[j][0]); });
  if (!r.cinema) INFO.push('INFO: EIXO CRUZADO (G1) só no vídeo 3D/cinema (nas dicas a câmera não gira: V1)');
  else corteEm.forEach((tipo, i) => { const u = R[i - 1], v = R[i]; if (!P(u) || !P(v)) return; const al = q => q.alvo || (q.tom && q.tom.bicho_acao && (q.an || []).find(x => x.u === q.tom.bicho_acao)?.pel); const au = al(u), av = al(v); if (!au || !av) return;
    const lado = (q, a) => { const l = xz(sub(a, q.p)), c = xz(q.cam.d); return l && c ? Math.sign(l[0] * c[1] - l[1] * c[0]) : 0; }; const s0 = lado(u, au), s1 = lado(v, av);
    if (s0 && s1 && s0 !== s1 && Math.hypot(u.p[0] - v.p[0], u.p[2] - v.p[2]) < 3) add(u.t, v.t, `EIXO CRUZADO: T${Tde(u.k)}→T${Tde(v.k)} a câmera passa para o outro lado da linha personagem ↔ alvo no corte (eixo de 180°)`, Tde(v.k)); }); }

// exceções declaradas -> ACEITO
// camera.excecao (ex.: vista do alto R11) só aceita portão de ENQUADRAMENTO (inspect.mjs); aqui nenhum: pose, mão, item, luz e movimento de câmera não dependem dela
const ACE = MAN.aceitos || [], CAM_EXC = null;
// TESTE 0,8 (P12): os saltos isolados também reprovam, com o prefixo
if (T08) isolado.forEach(x => add(x.t, x.t, `SALTOS: pose ${f1(x.pose)} cm num quadro isolado (máx 5 cm)`, Tde(Math.round(x.t * 30))));
// a exceção declarada vale também no teste 0,8: a mesma tomada, com o tempo encolhido e sem o prefixo na comparação (EP63 24/12: golpe de martelo já aceito voltava como erro)
const OFF08 = r.falas && r.falas.length ? (r.falas[0] + 3) / 30 : 0, enc = x => T08 && x > OFF08 ? OFF08 + (x - OFF08) * .8 : x, FOLGA = T08 ? .5 : .05;
G.forEach(w => { const m0 = w.m; if (T08) w.m = 'TESTE 0,8: ' + w.m; const ac = ACE.find(([a, b, ini]) => (a == null || w.t0 >= enc(a) - FOLGA) && (b == null || w.t1 <= enc(b) + FOLGA) && m0.startsWith(ini));
  const ce = !ac && CAM_EXC && CAM_EXC.test(w.m) && TOM && TOM[w.T] && TOM[w.T].camera && TOM[w.T].camera.excecao;
  w.nivel = ac || ce ? 'ACEITO' : 'ERRO'; if (ac) w.m += `  [aceito: ${ac[3]}]`; else if (ce) w.m += `  [aceito: camera.excecao T${w.T}: ${ce}]`; });
G.sort((a, b) => a.t0 - b.t0);
const nE = G.filter(w => w.nivel === 'ERRO').length;
console.log(`PORTÕES quadro a quadro${T08 ? ' (TESTE 0,8)' : ''}: ${nE} erro(s)` + (G.length - nE ? `, ${G.length - nE} aceito(s)` : ''));
G.forEach(w => { const T = Number.isInteger(w.T) && w.T >= 0 ? w.T : Tde(Math.round(w.t0 * 30)); console.log(`${w.nivel.padEnd(6)} ${w.t0.toFixed(2)} s${w.t1 > w.t0 + .001 ? ' a ' + w.t1.toFixed(2) + ' s' : ''} · ${w.m} — cena ${T}`); });
INFO.forEach(x => console.log(x));
console.log(`tempo do laço: ${TEMPO.toFixed(1)} s (${r.res.length} quadros, ${(TEMPO * 1000 / Math.max(1, r.res.length)).toFixed(0)} ms/quadro; __SEMDESENHO ${!SEMDES ? 'desligado (PZ_SEMDESENHO=0)' : SEMDES_OK ? 'ligado' : 'pedido, mas o engine ainda não tem a flag'})`);
console.log(`${nE} erro(s)`);
// portões (20/12): salto de pose ou portão com ERRO reprova (ferramentas/revisar.py)
if (isolado.length || nE) process.exitCode = 1;
