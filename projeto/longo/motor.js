// motor.js — MOTOR do vídeo longo 16:9 (kit). Um vídeo = projeto/longo-<id>.{html,js,json,cfg.js,caps.json}: o .js do vídeo traz só
// DADOS (tomadas, mapas, objetos, capítulos, fotos) e chama video(R). Tudo que se repete entre vídeos mora aqui. Tudo é função pura do tempo.
// ORDEM de montagem importa (ids de objeto e ordem de desenho): mudou aqui, conferir quadros do vídeo já entregue (README.md desta pasta).
import { THREE, PZ, pose, scene, U, hemi, sun, S, frame, draw, livre, camP, W, H, cv, renderer } from '../engine.js';
import { sombras, umaLuz, VEL } from '../cenarios.js';
import * as MUNDO from './mundo.js';
import { criaLook, criaAgua, criaVida } from './look.js';
import { criaTelhados } from './telhado.js';
import { criaSimula } from './simula.js';
import { criaCidade } from './cidade.js';
import { assenta, criaContato } from './contato.js';
import { perfil, quadroDe, andante, CONTATO_GOLPE, PE_NO_CHAO } from './passo.js';
import { criaEdicao } from './edicao.js';
import { vestidoCom } from '../extra/zumbis.js';
import { rain } from '../sets.js';
import { medidor } from '../colisao.js';
import { criaModais, quandoDito, COR } from './modal.js';
import { criaLetreiro, CAIXA_LETREIRO } from './letreiro.js';
import { criaFichas } from './ficha.js';
import { criaSelos } from './selos.js';
import { criaImpactos } from './luta.js';
import { criaElenco, criaDiretor, atuar, viveBichos } from './dir.js';

export { THREE, PZ, scene, MUNDO, COR, sombras, umaLuz };
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
// FPS = quadros de animação por segundo (os clipes do jogo e o __CUTS são a 30). O render pode ser a 60: o quadro de animação é fracionário (t * FPS),
// os clipes interpolam e tudo anda em todo quadro do vídeo, na mesma velocidade.
export const FPS = 30;
// alturas do 3D (o tampo dos móveis de mundo.js)
export const TOPO = { balcao: .955 };
const ler = u => fetch(u).then(r => r.json());

// ---------- o que o vídeo lê e escreve ----------
export const L = {};       // lugar -> mapa montado
export const PROPS = {};   // nome -> objeto do cenário, escondido a cada quadro
let X = {}, Z0 = 500;      // posição de cada lugar no mundo (video() preenche)
export const P = (l, i, j, y = 0) => V(X[l] + .5 + i, y, Z0 + .5 + j);

// ---------- atores: (segundos na tomada, duração) -> posição e clipe ----------
const PV = (l, a) => P(l, a[0], a[1]);
const RY = (de, para) => face(de.x, de.z, para.x, para.z);
// simples = o que a tomada pede (onde, para onde olha, o que faz): jornada.js monta a coreografia em cima disto
export const fica = (a, olha, clip = 's_idle', o = {}) => Object.assign((l) => { const p = PV(l, a); return { p, ry: typeof olha === 'number' ? olha : RY(p, PV(l, olha)), clip, ...o }; },
  { simples: { ate: a, ...(typeof olha === 'number' ? { ry: olha } : { olha }), clip, mao: o.mao } });
export const vai = (a, b, depois = {}, o = {}) => Object.assign((l, t) => { const de = PV(l, a), ate = PV(l, b), dist = de.distanceTo(ate), dur = dist / VEL.s_walk;
  if (t < dur) { const q = perfil(t, dur); return { p: de.clone().lerp(ate, q), ry: RY(de, ate), clip: 's_walk', andou: dist * q, ...o }; }
  return { p: ate, ry: depois.olha ? RY(ate, PV(l, depois.olha)) : depois.ry ?? RY(de, ate), clip: depois.clip || 's_idle', t: t - dur, veio: dist, vindo: 's_walk', ...o, ...(depois.mao ? { mao: depois.mao } : {}) }; }, { simples: { de: a, ate: b, olha: depois.olha, ry: depois.ry, clip: depois.clip, mao: depois.mao ?? o.mao } });

// INTERAÇÃO (27/12, Klistro: ações dos Shorts no longo; o faz/encosta/maos do tomada.js): a: pega('chave', [i, j]) → anda até onde a mão do clipe
// do jogo cai em cima do objeto, se abaixa ou alcança conforme a altura, e no quadro do contato o objeto sai do lugar e fica na mão.
// A posição da mão é medida no próprio boneco do vídeo (CONTATO), em qualquer escala.
let CONTATO = null;
const PEGA_Q = { s_lootlow: ['R', 19], s_lootmid: ['L', 46], s_loothigh: ['L', 48] };
export const clipePega = (g, o = {}) => { const y = g.position.y + (o.alt ?? .1); return y < .55 ? 's_lootlow' : y < 1.2 ? 's_lootmid' : 's_loothigh'; };
export const pega = (chave, de, o = {}) => Object.assign((l, s) => {
  const g = PROPS[chave], d0 = PV(l, de);
  if (!g?.userData.item || !CONTATO) return { p: d0, ry: o.ry ?? 0, clip: 's_lootlow' };   // antes de os objetos e o boneco existirem (variaTomadas)
  const clip = clipePega(g, o), [mao, q] = PEGA_Q[clip], c = CONTATO[clip];
  // de perfil para quem chega: a frente do corpo aponta para o objeto, no rumo da caminhada
  const ry = o.ry ?? Math.atan2(g.position.x - d0.x, g.position.z - d0.z), cs = Math.cos(ry), sn = Math.sin(ry);
  const p = V(g.position.x - (c.x * cs + c.z * sn), 0, g.position.z - (-c.x * sn + c.z * cs));
  const dist = d0.distanceTo(p), ida = dist > .15 ? dist / VEL.s_walk : 0;
  if (s < ida) { const q = perfil(s, ida); return { p: d0.clone().lerp(p, q), ry: Math.atan2(p.x - d0.x, p.z - d0.z), clip: 's_walk', andou: dist * q, t: s }; }
  const f = (s - ida) * 30 * .85, n = PZ.clipLen(clip), pegou = f >= q ? chave : null, sobra = (f - (n - 1)) / 30;
  const spec = sobra <= 0 ? [clip, f, false, null, s - ida < .35 && ida ? ['s_walk', quadroDe('s_walk', dist), true, 1 - (s - ida) / .35] : null]
    : ['s_idle', sobra * 30, true, null, sobra < .35 ? [clip, n - 1, false, 1 - sobra / .35] : null];
  if (!spec[4]) spec.length = 3;
  return { p, ry, clip: sobra <= 0 ? clip : 's_idle', direto: spec, pegou, mao: pegou };
}, { pega: chave, peDe: o });

// Terceira tomada seguida no mesmo ponto (27/12, Klistro: takes repetidos): o ator anda até um ponto ao lado e faz o gesto lá.
// Só gesto parado com a câmera presa nele: ação ligada a porta, mesa ou carro fica no lugar.
function variaTomadas(TOM) {
  let antes = [], n = 0;
  for (const tm of TOM) {
    if (!tm.a || tm.folha) { antes = []; continue; }
    if (tm.entra) {   // personagem parado (portão do conferir.mjs): entra em quadro andando até o ponto e só então faz o gesto
      const a = tm.a, q = a(tm.l, 0, 1.9), d = V(Math.sin(q.ry), 0, Math.cos(q.ry)).multiplyScalar(1.6), dur = 1.6 / VEL.s_walk;
      tm.a = Object.assign((l, s, e) => { const r = a(l, Math.max(0, s - dur), e); if (s >= dur) return r; const k = perfil(s, dur); return { ...r, direto: undefined, p: r.p.clone().addScaledVector(d, k - 1), ry: q.ry, clip: 's_walk', andou: 1.6 * k, t: s }; }, a);
    }
    const r = tm.a(tm.l, 0, 1.9), al = tm.al?.[0];
    let p = r.p ? [r.p.x, r.p.z] : [r.x, r.z];
    const perto = h => h && h.l === tm.l && Math.hypot(h.p[0] - p[0], h.p[1] - p[1]) < 1;
    if (perto(antes[0]) && perto(antes[1]) && r.p && !tm.z && !tm.semVaria && /^s_(idle|emote|thumbsup)/.test(r.clip) && (tm.al?.[0] === 'a' || al === 'a')) {
      const d = V(n++ % 2 ? 1.8 : -1.8, 0, .4), a = tm.a, dur = d.length() / VEL.s_walk;
      tm.a = Object.assign((l, s, e) => { const q = a(l, s, e); if (s >= dur) return { ...q, p: q.p.clone().add(d), t: s - dur, veio: d.length(), vindo: 's_walk' }; const k = perfil(s, dur); return { ...q, direto: undefined, p: q.p.clone().addScaledVector(d, k), ry: Math.atan2(d.x, d.z), clip: 's_walk', andou: d.length() * k }; }, a);
      p = [p[0] + d.x, p[1] + d.z];
    }
    antes = [{ l: tm.l, p }, antes[0]];
  }
}

// ---------- itens do jogo ----------
let TAM = {}, TAMANHO = { potato_ground: .2, potato_groundrotten: .2, gardenbasket_ground: .62, cabbage_ground: .3, fishingrod_modern: 1.7, trapbox: .75, trapcage: .8, trapsnare: .6, trapstick: .65, trapmouse: .3, carrots_ground: .26, plank: .9, hammer: .34 };
const caixaT = new THREE.Box3(), vT = new THREE.Vector3();
// bolsa e galão NA MÃO: a malha é a que o jogo desenha na mão (ReplaceInSecondHand), virada com a alça para cima; a do chão é para o chão.
const NA_MAO = { plasticbag_ground: ['roupa_bag_plasticbag_lhand', Math.PI / 2], garbagebag_ground: ['roupa_bag_garbagebag_lhand', 1.22], jerrycan: ['roupa_bag_jerrycan_lhand', Math.PI / 2],
  duffelbag_ground: ['roupa_bag_duffelbag_lhand', 0], schoolbag_ground: ['roupa_bag_schoolbag_lhand', 1.22], alice_pack_ground: ['roupa_bag_alicepack_lhand', 2.36] };
export function item(n, lado) {
  if (!PZ.hasMesh(n)) { console.warn('longo: sem malha', n); return new THREE.Group(); }
  const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(), dentro = new THREE.Group(); dentro.add(it); g.add(dentro);
  g.updateMatrixWorld(true); caixaT.setFromObject(dentro).getSize(vT);
  const m = lado || TAMANHO[n] || TAM[n] || .3; it.scale.multiplyScalar(m / Math.max(vT.x, vT.y, vT.z, .001));
  g.updateMatrixWorld(true); caixaT.setFromObject(dentro); dentro.position.set(-(caixaT.min.x + caixaT.max.x) / 2, -caixaT.min.y, -(caixaT.min.z + caixaT.max.z) / 2);
  return g;
}
export function poe(chave, n, l, i, j, o = {}) {
  const g = item(n, o.lado); g.position.copy(P(l, i, j, o.y ?? .02)); g.rotation.y = o.ry || 0; sombras(g); umaLuz(g); scene.add(g); g.visible = false; g.userData.item = [n, o.lado]; PROPS[chave] = g; return g;
}
// peça FIXA (bicho grande, carcaça): já está no lugar, sem cair na tomada nem anel; raio = clareira que o mato deixa em volta
const FIXOS = new Set(), RAIO = {};
export function fixo(chave, objeto, raio = 1.6) { PROPS[chave] = objeto; FIXOS.add(chave); RAIO[chave] = raio; return objeto; }

// ---------- 2D: papel do caderno e ferramentas de desenho (as páginas do vídeo usam as mesmas) ----------
const $ = id => document.getElementById(id);
const folha = $('folha'), F = folha.getContext('2d');
const FOTOS = {}, IMG = {};
const carregaImg = n => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = `./assets/items/${n}.png`; });
const PAPEL = (() => { const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const x = c.getContext('2d'); x.fillStyle = '#e6dabb'; x.fillRect(0, 0, 1920, 1080);
  const R7 = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  for (let i = 0; i < 9000; i++) { x.fillStyle = R7(i) > .5 ? 'rgba(90,70,40,.06)' : 'rgba(255,255,255,.09)'; x.fillRect(R7(i + 1) * 1920, R7(i + 2) * 1080, 1 + R7(i + 3) * 4, 1 + R7(i + 4) * 3); }
  const g = x.createRadialGradient(960, 540, 300, 960, 540, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(70,45,15,.4)'); x.fillStyle = g; x.fillRect(0, 0, 1920, 1080);
  x.strokeStyle = 'rgba(60,45,25,.45)'; x.lineWidth = 3; x.strokeRect(36, 36, 1848, 1008); x.lineWidth = 1; x.strokeRect(46, 46, 1828, 988); return c; })();
const TINTA = '#2a2216';
const texto = (s, x, y, tam, cor = TINTA, peso = 900, al = 'center', esp = 0) => { F.font = `${peso} ${tam}px Inter, sans-serif`; F.textAlign = al; F.textBaseline = 'middle'; F.letterSpacing = esp + 'px'; F.fillStyle = cor; F.fillText(s, x, y); F.letterSpacing = '0px'; };
function foto(nome, x, y, r, k = 1, destaque = false) {
  if (k <= 0) return; const e = r * (.6 + .4 * sm(k)); F.save(); F.globalAlpha = sm(k);
  F.shadowColor = 'rgba(40,25,5,.45)'; F.shadowBlur = 22; F.shadowOffsetY = 10; F.fillStyle = destaque ? '#e0263f' : '#fbf6e8'; F.beginPath(); F.arc(x, y, e + 10, 0, 7); F.fill(); F.shadowColor = 'transparent';
  F.beginPath(); F.arc(x, y, e, 0, 7); F.clip(); const f = FOTOS[nome]; if (f) { const s = Math.min(f.width, f.height); F.drawImage(f, (f.width - s) / 2, (f.height - s) / 2, s, s, x - e, y - e, e * 2, e * 2); } F.restore();
}
function seta(a, b, k, curva = 0, cor = '#a3182b') {
  if (k <= 0) return; const [x0, y0] = a, [x1, y1] = b, mx = (x0 + x1) / 2 - (y1 - y0) * curva, my = (y0 + y1) / 2 + (x1 - x0) * curva, n = 40, q = sm(k);
  const pt = t => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1];
  F.save(); F.strokeStyle = cor; F.lineWidth = 9; F.setLineDash([22, 16]); F.lineCap = 'round'; F.beginPath(); F.moveTo(x0, y0); for (let i = 1; i <= n * q; i++) F.lineTo(...pt(i / n)); F.stroke(); F.setLineDash([]);
  const [px, py] = pt(q), [ax, ay] = pt(Math.max(0, q - .04)), ang = Math.atan2(py - ay, px - ax); F.fillStyle = cor; F.translate(px, py); F.rotate(ang); F.beginPath(); F.moveTo(22, 0); F.lineTo(-14, -18); F.lineTo(-14, 18); F.fill(); F.restore();
}
export const desenho = { F, PAPEL, TINTA, IMG, texto, foto, seta, clamp, sm };

// ============================================================================================================================
// video(R): monta a página. Campos (só dados e pequenas funções do vídeo; ver README.md):
//   id, lugares {nome: x}, z0, itens [malhas], tamanhos {}, mapas [{nome, cena?, ajusta?, fora?, semMata?, origem?}]
//   antes(), monta() -> { avulsos: [[objeto, quando(tm)]] }, maos(h, {naMao, naMaoItem, PZ})
//   tomadas [..], capitulos [[nome, ícone]], roupa(tm, cap), direcao { ampla(tm), semRosto(tm) }
//   zonas {lugar: [[x, z, raio]]}, flores {lugar: n}
//   nos [[fotoId, nome]], mapa {titulo, sub}, imagens [ícones das páginas], paginas {nome: ({k, s, dur, tm, continua}) -> opacidade}
//   fundos {nomeDaPagina: tm -> [mapa, i, j, dist, rumo, altura, itens]}, orbita [i, j, dist, rumo, altura]
//   noFundo(c), duranteTomada(c), vida(c) -> { fogos, vapor }
//   fotos [{id, l, i, y, j, az, el, dist, hora?, mostra?, antes?}]
// ============================================================================================================================
export async function video(R) {
  const CONF = await ler(`./longo-${R.id}.json`), TOM = R.tomadas;
  const TEMPOS = await ler('./' + (CONF.tempos || `longo-${R.id}.tempos.json`)), FALAS = await ler('./' + (CONF.falas || `audio/longo-${R.id}/falas.json`)), CAPS = await ler(`./longo-${R.id}.caps.json`);
  let T = TEMPOS.T; const END = TEMPOS.END;
  // MONTAGEM (29/12, Klistro: "falta jogo de câmeras"): tomadas com 'parte' dividem a fala da anterior (parte: palavra da fala em que entram, ou fração 0..1);
  // tempos, capítulo e fala se repetem para cada parte. O resto do kit continua contando uma tomada por índice.
  if (TOM.some(t => t.parte)) {
    let f = -1; const de = TOM.map(t => t.parte ? f : ++f), base = T;
    const ditas = (await ler('./' + (CONF.voz || `longo-${R.id}.voz.json`))).palavras;
    T = de.map((i, k) => { const p = TOM[k].parte || 0, z = base[i + 1] ?? END; if (typeof p !== 'string') return base[i] + p * (z - base[i]);
      const t = quandoDito(ditas[i], [p]); if (t == null) console.error(`longo: palavra "${p}" não está na fala ${i}`); return t == null ? base[i] : t - .08; });
    for (const lista of [FALAS, CAPS]) lista.splice(0, lista.length, ...de.map(i => lista[i]));
    R.partes = de;
  }
  window.__duration = window.__DUR = END + 1.5;
  window.__CUTS = T.map(t => Math.round(t * FPS));

  // ---------- mundo ----------
  [...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
  const CAT = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
  await PZ.addClips('s_lootlow', 's_lootmid', 's_walk', 's_idle', 's_dig_trowel', 's_water_waterincan', 's_thumbsup', 's_emoteno', 's_emoteshrug', 's_emoteyes', 's_emotewavehi', 's_making',
    's_fishingidle', 's_fishingcast', 's_fishingpull_centre', 's_fishingstrike', 's_idlechopfood', 's_idlepour_cookingpot', 's_idlepour_bowl', 's_idlehammer_surface', 's_idlemaking_surface', 's_emotewipebrow', 's_emotewipehead', 's_petchicken', 's_dig_hoe', 's_idlerake', 's_water_gardenspray', 's_idlecrafttyinglow', 's_loothigh', ...(R.clipes || []));
  X = R.lugares; Z0 = R.z0 ?? 500;
  if (R.varia) variaTomadas(TOM);
  await R.antes?.({ T, END, CAPS });

  // ---------- itens do jogo ----------
  const IDX = (await import('../assets/pz/itens/_index.js')).default; TAM = await ler('./assets/pz/tamanho_jogo.json');
  Object.assign(TAMANHO, R.tamanhos || {});
  const NOMES = [...(R.itens || []), ...(R.maos ? [] : ['huntingknife', 'hammer', 'fishingrod_modern'])];   // as mãos padrão usam as três
  NOMES.push(...NOMES.map(n => NA_MAO[n]?.[0]).filter(Boolean));
  for (const cat of new Set(NOMES.map(n => IDX[n] && IDX[n].cat).filter(Boolean))) await PZ.addModelos((await import('../assets/pz/itens/' + cat + '.js')).default);
  await PZ.addModelos((await import('../assets/pz/armas_mao.js')).default);

  // ---------- mundo 3D (mundo.js): o desenho dos mapas da Sandbox montado sem nenhum sprite isométrico ----------
  await MUNDO.preparaMundo(THREE, PZ, item);
  const TELHADOS = criaTelhados({ THREE, altura: MUNDO.ALTURA_PAREDE });
  for (const def of R.mapas) {
    const nome = def.nome, c = typeof def.cena === 'object' ? def.cena : await ler(def.cena || `./assets/sandbox/${nome}.cena.json`);
    def.ajusta?.(c);
    const m = await MUNDO.montaMapa(c, CAT, { arte: def.arte, fora: def.fora, semMata: def.semMata, semente: nome.length * 31 });
    const O = def.origem || { x: X[nome], z: Z0 };
    const pav = new Set(def.pavimento ? c.pisos.filter(p => !p.andar && MUNDO.ehPavimento(p.tex)).map(p => p.x + ',' + p.z) : []);
    if (def.pavimento) MUNDO.pavimento(c, m.raiz);
    m.raiz.position.set(O.x, 0, O.z); m.solidos.position.set(O.x, 0, O.z); scene.add(m.raiz); m.solidos.updateMatrixWorld(true);
    m.raiz.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o !== m.ter.malha && !o.userData.semLuz) { o.castShadow = o.receiveShadow = true; } }); umaLuz(m.raiz);
    const casas = TELHADOS.monta(c, m.raiz, O, def.fechada);
    const agua = criaAgua(m.ter, MUNDO.NIVEL_AGUA); if (agua) { m.raiz.add(agua.malha); agua.U.uOrig.value.set(O.x, O.z); }
    L[nome] = { ...m, pav, G: m.raiz, O, agua, W: c.largura, H: c.profundidade, cena: c, casas: def.fechada ? casas : null };
  }

  const CIDADE = criaCidade({ THREE, altura: MUNDO.ALTURA_PAREDE });
  for (const [l, o] of Object.entries(R.cidade || {})) if (L[l]) { CIDADE(L[l], o, TELHADOS); L[l].raiz.traverse(m => { if (m.isMesh && !m.isInstancedMesh && /casa-fundo|poste/.test(m.parent?.userData.uid || '')) umaLuz(m); }); }

  // ---------- objetos, bichos e enfeites do vídeo ----------
  const AVULSOS = (await R.monta?.())?.avulsos || [];   // [objeto, quando(tm)]: fora de PROPS, visível só nas tomadas que pedem

  // vegetação rasteira viva nos mapas, com clareira em volta de tudo que a câmera precisa mostrar
  { const zonas = {}; for (const [k, o] of Object.entries(PROPS)) { if (!o.position.x) continue; const l = Object.keys(X).find(n => Math.abs(o.position.x - L[n].O.x - L[n].W / 2) <= L[n].W / 2 && Math.abs(o.position.x - X[n]) < 100); if (l) (zonas[l] ??= []).push([o.position.x - L[l].O.x, o.position.z - L[l].O.z, RAIO[k] ?? .34]); }
    for (const [n, extra] of Object.entries(R.zonas || {})) (zonas[n] ??= []).push(...extra);
    for (const [n, m] of Object.entries(L)) { const z = zonas[n] || [], livreV = (x, y, r) => m.livre(x, y, r) && !m.pav.has(Math.floor(x) + ',' + Math.floor(y)) && !z.some(q => Math.hypot(x - q[0], y - q[1]) < q[2] + r);
      MUNDO.capinzal(m.ter, m.veg, livreV, { semente: n.length * 7 }); MUNDO.floresSoltas(m.ter, m.veg, livreV, R.flores?.[n] ?? 620, n.length); if (m.ter.temAgua) MUNDO.margemViva(m.ter, m.veg, { livre: livreV }); } }

  // ---------- o personagem (o do canal, sempre o mesmo rosto; a roupa muda com o cenário) ----------
  const PENDURADOS = new Set(), PV3 = new THREE.Vector3();
  function penduraMao(h, mao, ry) {
    for (const o of Object.values(mao)) { const q = o.userData.pendura; if (!q || !o.visible) continue;
      const lado = q.esq ? -1 : 1; (h.pz.bones[q.esq ? 'Bip01_Prop2' : 'Bip01_Prop1']).getWorldPosition(PV3);
      // para fora do corpo (lado direito dele) a metade da espessura, para não entrar na coxa
      o.position.set(PV3.x - Math.cos(ry) * q.meio * .6 * lado, Math.max(0, PV3.y - q.alt + .04), PV3.z + Math.sin(ry) * q.meio * .6 * lado); o.rotation.y = ry + q.giro; }
  }
  const monta = h => {
    const mao = {}, naMao = (k, obj, jogo) => { PZ.attach(h, 'Bip01_Prop1', obj, jogo); obj.visible = false; mao[k] = obj; return obj; };
    // pega = fração da altura do item que fica na mão (0 = pela base; .45 = pelo meio, ex.: garrafa)
    const naMaoItem = (k, n, lado, pega = 0) => { const g = item(n, lado), d = g.children[0]; const alt = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()).y; d.position.y -= pega * alt; const c = new THREE.Group(); c.add(g); g.scale.setScalar(1 / 1.94); return naMao(k, c); };
    // bolsa/galão: fica no MUNDO, em pé, com a alça na mão (penduraMao() por quadro); o lado comprido acompanha o passo
    const pendura = (k, chao, lado, esq = false) => { const [n, gira] = NA_MAO[chao] || [chao, 0], it = item(n, lado || TAMANHO[chao] || TAM[chao]), g = new THREE.Group(), den = new THREE.Group(); den.add(it); den.rotation.z = gira; g.add(den);
      g.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(den), meio = bb.getCenter(new THREE.Vector3()), cx = bb.getSize(new THREE.Vector3()); den.position.set(-meio.x, -bb.min.y, -meio.z);
      g.userData.pendura = { alt: cx.y, giro: cx.x > cx.z ? Math.PI / 2 : 0, meio: Math.min(cx.x, cx.z) / 2, esq };
      scene.add(g); g.visible = false; mao[k] = g; PENDURADOS.add(g); return g; };
    const vara = () => { const r = PZ.propMesh('fishingrod_modern'); r.position.set(.0655, -.0649, -.0605); r.quaternion.set(.2025, .1487, .525, .8132); naMao('vara', r); };   // encaixe medido no EP49
    if (R.maos) R.maos(h, { naMao, naMaoItem, pendura, vara, PZ });
    else { naMao('pa', PZ.propMesh('w_trowel')); naMao('regador', PZ.propMesh('w_wateringcan')); naMaoItem('faca', 'huntingknife', .3); naMaoItem('martelo', 'hammer', .32); vara(); }
    for (const tm of TOM) { const k = tm.a?.pega, g = k && PROPS[k]; if (!g?.userData.item || mao[k]) continue;
      const o = pendura(k, ...g.userData.item, PEGA_Q[clipePega(g, tm.a.peDe)][0] === 'L'), q = o.userData.pendura; if (q.alt < .3) q.alt *= .5; }
    return mao;
  };
  for (const l of Object.values(L)) sombras(l.G);
  for (const l of Object.values(L)) assenta(l.raiz);   // sombra de contato de tudo que está parado no chão
  sombras(S.g); S.g.visible = false;
  const APOIO = criaContato(scene);
  const SIMULA = criaSimula(scene, P);

  // boia, linha de pesca e anel de destaque do item que a fala cita
  const BOIA = (() => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.SphereGeometry(.075, 12, 10), new THREE.MeshLambertMaterial({ color: '#d8362a' })); const b = new THREE.Mesh(new THREE.SphereGeometry(.06, 12, 8), new THREE.MeshLambertMaterial({ color: '#f2eee2' })); b.position.y = .06; g.add(c, b); scene.add(g); g.visible = false; return g; })();
  const LINHA = (() => { const geo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 16 }, () => new THREE.Vector3())); const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#e9eef0', transparent: true, opacity: .75 })); l.frustumCulled = false; scene.add(l); l.visible = false; return l; })();
  const ANEL = (() => {   // marcador de item: aro fino, brilho e quatro traços girando (no chão, não um disco chapado)
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d');
    const halo = x.createRadialGradient(128, 128, 70, 128, 128, 128); halo.addColorStop(0, 'rgba(255,216,106,0)'); halo.addColorStop(.62, 'rgba(255,216,106,.3)'); halo.addColorStop(1, 'rgba(255,216,106,0)'); x.fillStyle = halo; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = '#ffe9a8'; x.lineCap = 'round'; x.lineWidth = 4; x.beginPath(); x.arc(128, 128, 96, 0, 7); x.stroke();
    x.lineWidth = 9; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(128, 128, 112, i * Math.PI / 2 + .25, i * Math.PI / 2 + 1.05); x.stroke(); }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.35, 1.35, 1.35), transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.userData.semLuz = true; scene.add(m); return m; })();

  // ---------- luz e céu (look.js: uma luz só para tudo) ----------
  const LOOK = criaLook({ THREE, renderer, scene, camera: camP, W, H, hemi, sun });
  const VIDA = criaVida(scene), IMPACTOS = criaImpactos(scene);
  const EDICAO = criaEdicao({ THREE, main: document.getElementById('main'), gl: cv, camera: camP });
  let HOMEM = null, ULTIMO = null;
  if (TOM.length !== FALAS.length) console.error(`longo: ${TOM.length} tomadas para ${FALAS.length} falas`);
  if (CAPS.length !== FALAS.length) console.error(`longo: ${CAPS.length} capítulos marcados para ${FALAS.length} falas`);

  // ---------- 2D: painel, número grande, folhas ----------
  const CAP_NOME = R.capitulos.map(c => c[0]);
  const ICONES = new Set(await ler('./assets/items/index.json'));
  const fimDe = k => k + 1 < T.length ? T[k + 1] : END;
  const durDe = k => fimDe(k) - T[k];
  const icone = n => { if (!ICONES.has(n)) console.error('longo: sem ícone', n); return n; };
  const CAP_IC = R.capitulos.map(c => c[1]).map(icone);
  // a voz medida (palavras.py): a dica entra na palavra que a narração diz e a modal reage ao volume da fala
  const VOZ = await ler('./' + (CONF.voz || `longo-${R.id}.voz.json`));
  if (R.partes) VOZ.palavras = R.partes.map(i => VOZ.palavras[i]);
  const voz = t => { const x = Math.max(0, t * VOZ.fps), i = Math.floor(x); return lerp(VOZ.env[i] || 0, VOZ.env[i + 1] || 0, x - i) / 99; };   // interpolado: a 60 fps a modal não repete o quadro
  const QUANDO = [], QUANDO_G = [], notas = [];
  TOM.forEach((t, k) => { const dur = durDe(k), fala = VOZ.palavras[k]; let antes = -1;
    QUANDO[k] = (R.fichas && CAPS[k] ? [] : t.n || []).map(([ic, r, v, cor, m, barra]) => {
      const dito = quandoDito(fala, [v, r], antes + .4);
      let em = dito != null ? Math.max(T[k] + .12, dito - .18) : T[k] + m * Math.max(1, dur - .6);
      em = Math.min(Math.max(em, antes + .5), T[k] + Math.max(.2, dur - Math.min(.9, dur * .4))); antes = em;
      notas.push({ cap: CAPS[k], em, fim: fimDe(k), some: Math.min(T[TOM.findIndex((x, i) => i > k && x.g && !x.n?.length)] ?? Infinity, R.estilo === 'texto' ? T[TOM.findIndex((x, i) => i > k && x.l !== t.l)] ?? Infinity : Infinity), ic: icone(ic), r, v, cor, barra, fala, alto: t.alto });   // some: o próximo número grande toma o lugar do letreiro, e mudar de lugar apaga o texto do lugar anterior
      return em - T[k];
    });
    if (t.g) { const dito = t.g[3] < .05 ? null : quandoDito(fala, [t.g[0], t.g[1]]); QUANDO_G[k] = dito != null && dito - T[k] < dur - 1.2 ? Math.max(.1, dito - T[k] - .2) : t.g[3] * dur;
      QUANDO_G[k] = Math.max(.1, Math.min(QUANDO_G[k], dur - 1.9)); }   // número grande sempre com tempo de ler (LM12)
  });
  notas.sort((a, b) => a.em - b.em);
  notas.forEach((n, i) => { const p = notas[i + 1]; n.ate = p && p.cap === n.cap ? p.em : fimDe(CAPS.lastIndexOf(n.cap)); });
  const capIni = []; CAPS.forEach((c, k) => { if (capIni[c] === undefined) capIni[c] = k; });
  const temPainel = c => notas.some(n => n.cap === c);
  const TEXTO = R.estilo === 'texto';   // informação direto na cena (letreiro.js) em vez do painel lateral
  const MOD = (TEXTO ? criaLetreiro : criaModais)({ painel: $('painel'), grande: $('grande'), caps: CAP_NOME.map((nome, c) => ({ nome, icone: CAP_IC[c] })), notas, voz, calmo: R.calmo });

  // nós do mapa de capítulos (capítulo 0 = abertura, sem página); o capítulo c abre com o mapa (R.mapaDur, padrão 3,2 s)
  const PASSO = R.nos?.length > 1 ? Math.min(190, 1520 / (R.nos.length - 1)) : 0;
  const NOS = (R.nos || []).map((n, i) => [...n, 960 - PASSO * (R.nos.length - 1) / 2 + i * PASSO, i % 2 ? 400 : 710]);
  const temMapa = c => c >= 1 && c <= NOS.length, MAPA = R.mapaDur ?? 3.2;
  // ficha (ficha.js): a modal de dados dos capítulos, presa ao número da fala (tm.linha, quando houve fala cortada)
  const FICHA = R.fichas && criaFichas({ el: $('ficha'), fichas: R.fichas, linhaDe: TOM.map((t, k) => t.linha ?? (R.partes ? R.partes[k] : k) + 1), T, fimDe, VOZ, voz, CAPS, capNome: CAP_NOME,
    capInicio: c => T[capIni[c]] + (temMapa(c) ? MAPA - .15 : .2) });
  window.__fichas = FICHA ? FICHA.cards.map(c => ({ id: c.id, ini: +c.ini.toFixed(2), fim: +c.fim.toFixed(2), linhas: c.linhas.flatMap(l => [l.em, l.em2, ...(l.chips || [])]).filter(x => x != null).sort((a, b) => a - b).map(x => +x.toFixed(2)) })) : [];
  // selos (selos.js): o ícone grande do jogo quando a fala cita item, traço, profissão ou aviso; com moodle na tela, o selo desce
  const SELOS = R.selos && criaSelos({ main: $('main'), selos: R.selos, linhaDe: TOM.map((t, k) => t.linha ?? (R.partes ? R.partes[k] : k) + 1), T, fimDe, VOZ,
    moodleEm: (a, b, ic) => TOM.some((tm, k) => { if (!tm.moodle || tm.folha) return false; for (let x = Math.max(a, T[k]); x < Math.min(b, fimDe(k)); x += .1) if (estados(tm, x - T[k]).some(v => !ic || v.icone === ic)) return true; return false; }) });
  window.__selos = SELOS ? SELOS.grupos.map(g => ({ ini: +g.ini.toFixed(2), fim: +g.fim.toFixed(2), nomes: g.map(s => s.nome) })) : [];
  function painel(k, t) {
    const c = CAPS[k], t0 = Math.max(T[capIni[c]] + (temMapa(c) ? MAPA : .3), notas.find(n => n.cap === c)?.em ?? 0), fim = fimDe(CAPS.lastIndexOf(c)), folhaK = TOM[k].folha;
    const op = !folhaK && temPainel(c) && notas.some(n => n.cap === c && t >= n.em) ? sm((t - t0) / .25) * (1 - sm((t - (fim - .4)) / .35)) : 0;
    MOD.painel({ t, cap: c, op, t0 });
  }
  function grande(k, s, some) {
    const g = TOM[k].g; if (!g) { MOD.grande({ g: null }); return; }
    const [v, sub, cor, , ic] = g, d = s - QUANDO_G[k], a = sm(d / .18) * (1 - sm((s - durDe(k) + .18) / .18));
    MOD.grande({ g: [v, sub, cor, icone(ic || CAP_IC[CAPS[k]])], a: some ? 0 : a, d, t: T[k] + s, cap: CAPS[k], comPainel: !!CAPS[k] || temPainel(CAPS[k]) });
  }

  for (const n of R.imagens || []) IMG[n] = await carregaImg(n);
  function mapa(ate, k, titulo, sub) {
    F.drawImage(PAPEL, 0, 0); texto(sub, 960, 108, 30, '#7a2330', 800, 'center', 8); texto(titulo, 960, 178, 84);
    for (let i = 0; i < NOS.length; i++) { const [id, nome, x, y] = NOS[i], q = ate < 0 ? clamp(k * 10 - i) : i < ate ? 1 : i === ate ? clamp((k - .25) * 3) : 0;
      if (i) seta([NOS[i - 1][2], NOS[i - 1][3]], [x, y], ate < 0 ? clamp(k * 10 - i + .5) : i < ate ? 1 : i === ate ? clamp(k * 2.4) : 0, i % 2 ? .14 : -.14, 'rgba(90,60,30,.75)');
      if (q <= 0 && ate >= 0) { F.save(); F.setLineDash([8, 10]); F.strokeStyle = 'rgba(42,34,22,.35)'; F.lineWidth = 3; F.beginPath(); F.arc(x, y, 92, 0, 7); F.stroke(); F.restore(); }
    }
    for (let i = 0; i < NOS.length; i++) { const [id, nome, x, y] = NOS[i], q = ate < 0 ? clamp(k * 10 - i) : i < ate ? 1 : i === ate ? clamp((k - .2) * 3) : 0, cur = i === ate;
      foto(id, x, y, cur ? 122 : 96, q, cur); if (q > 0 || ate >= 0) texto(nome, x, y + (cur ? 165 : 134), cur ? 34 : 26, q > 0 ? TINTA : 'rgba(42,34,22,.4)', 900, 'center', 2); }
  }
  // folha da tomada: 'mapa-todo' (todos os nós), uma página do vídeo (R.paginas) ou o mapa que abre o capítulo
  function folhas(k, s, t) {
    const tm = TOM[k], c = CAPS[k], dur = durDe(k); let op = 0;
    if (tm.folha === 'mapa-todo') { mapa(-1, clamp(s / (dur * .85)), R.mapa.titulo, R.mapa.sub); op = sm(s / .25) * (1 - sm((s - dur + .3) / .3)); }
    else if (tm.folha) op = R.paginas[tm.folha]({ k, s, dur, tm, continua: TOM[k + 1]?.folha === tm.folha });
    else if (temMapa(c) && k === capIni[c] && s < MAPA) { mapa(c - 1, clamp(s / (MAPA * .75)), CAP_NOME[c], 'CAPÍTULO ' + c); op = sm(s / .2) * (1 - sm((s - MAPA + .5) / .5)); }
    // a página é um cartão sobre o mundo (que continua vivo em volta), não uma tela parada; página que continua da tomada anterior não reentra
    const chega = tm.folha && TOM[k - 1]?.folha === tm.folha ? 1 : sm(s / .6);
    folha.style.opacity = op; folha.style.transform = `translateY(${Math.sin((T[k] + s) * 1.1) * 4 + (1 - chega) * 30}px) scale(${.8 + .06 * (1 - chega)}) rotate(${(1 - chega) * -1.4}deg)`; return op;
  }

  // ---------- direção: figurino, rotina e câmera (dir.js) ----------
  const roupaDe = R.roupa || ((tm, cap) => tm.r || (tm.rain ? 'chuva' : R.roupas?.[cap] || 'horta'));
  const ELENCO = await criaElenco({ PZ, scene, vestidoCom, sombras, umaLuz, monta, usadas: [...new Set(TOM.filter(t => t.a).flatMap(t => [roupaDe(t, CAPS[TOM.indexOf(t)]), ...(t.veste || []).map(v => v[1])]))] });
  { const h = Object.values(ELENCO)[0]?.h;   // onde a mão cai no contato de cada clipe de pegar (boneco na origem, de frente para +z)
    if (h) { CONTATO = {}; for (const [clip, [mao, q]] of Object.entries(PEGA_Q)) { pose(h, { x: 0, z: 0, ry: 0, clip: [clip, q, false] }); PZ.apoiar(h, 0); h.g.updateMatrixWorld(true);
      CONTATO[clip] = h.pz.bones['Bip01_' + mao + '_Hand'].getWorldPosition(new THREE.Vector3()); } } }
  const ABRE = ['desce', 'orbita', 'topo', 'rasante', 'alta', 'heroi', 'orbita', 'desce', 'topo'];
  capIni.forEach((k, c) => { if (c >= 1 && TOM[k] && !TOM[k].folha) TOM[k].abre = ABRE[(c - 1) % ABRE.length]; });
  const DIR = criaDiretor({ THREE, L, P, TOM, V, durDe, ...(R.direcao || {}) });
  window.__planos = () => DIR.planos;
  const gancho = (tm, k) => QUANDO[k]?.length ? QUANDO[k][0] / durDe(k) : tm.g ? QUANDO_G[k] / durDe(k) : .35;

  // quando cada item entra em cena (cai no lugar quando a fala chega nele); só os que não estavam na tomada anterior
  const lista = (tm, u) => (typeof tm.p === 'function' ? tm.p(u) : tm.p) || [];
  const ENTRA = TOM.map((tm, k) => {
    const r = {}, antes = [...(k && TOM[k - 1].l === tm.l && !TOM[k - 1].folha ? lista(TOM[k - 1], 1) : []), ...(tm.ja || [])], dur = durDe(k);   // ja = o que já estava lá (não cai de novo)
    if (typeof tm.p === 'function') { for (let u = 0; u <= 1; u += .02) for (const n of tm.p(u)) if (r[n] === undefined && !antes.includes(n)) r[n] = u * dur; }
    else { const novos = (tm.p || []).filter(n => !antes.includes(n)), umPorNota = tm.n && tm.n.length === novos.length && novos.length > 1 && new Set(tm.n.map(x => x[1])).size === tm.n.length;   // dica dividida em duas (mesmo rótulo) não segura o item
      novos.forEach((n, i) => { r[n] = umPorNota && i ? QUANDO[k][i] - .12 : .03 + i * .09; }); }
    return r;
  });
  const volta = x => { const c = 1.9; x = clamp(x) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };   // passa um pouco e assenta
  const BASE = new Map(); for (const o of Object.values(PROPS)) BASE.set(o, { y: o.position.y, s: o.scale.x });
  const SOLTOS = Object.entries(PROPS).filter(([n]) => !FIXOS.has(n)).map(([, o]) => [o, BASE.get(o).y - .02]);   // poe() assenta a .02 do apoio
  function itens(k, s, u) {
    const tm = TOM[k], vis = lista(tm, u);
    ANEL.visible = false;
    for (const n of vis) { const o = PROPS[n]; if (!o || FIXOS.has(n)) { if (o) o.visible = true; continue; }
      const b = BASE.get(o), e = ENTRA[k][n], d = e === undefined ? 9 : s - e; o.visible = d > 0; if (!o.visible) continue;
      o.scale.setScalar(b.s * Math.max(.001, volta(d / .42))); o.position.y = b.y + (1 - clamp(d / .34)) ** 2 * .24; o.userData.entrando = d < .34; }
    // anel de destaque: um item por linha do painel
    if (Array.isArray(tm.p) && tm.n) { const alvos = tm.n.length === tm.p.length ? tm.p : tm.p.length === 1 ? [tm.p[0]] : null; if (!alvos) return;
      let i = -1; tm.n.forEach((n, j) => { if (s >= QUANDO[k][j]) i = j; }); if (i < 0) return;
      const o = PROPS[alvos[Math.min(i, alvos.length - 1)]]; if (!o || !o.visible || FIXOS.has(alvos[0])) return;
      const d = s - QUANDO[k][i], r = .19 + .025 * Math.sin(s * 5);
      ANEL.visible = true; ANEL.position.set(o.position.x, BASE.get(o).y + .006, o.position.z); ANEL.scale.setScalar(r * (1 + (1 - sm(d / .3)) * .9)); ANEL.material.opacity = .95 * sm(d / .2); ANEL.rotation.z = s * 1.5; }
  }

  // vara -> boia
  const PONTA = new Map(), pT = new THREE.Vector3();
  function linhaDe(vara, boia, t) {
    if (!PONTA.has(vara)) { let melhor = null, d = -1; vara.updateMatrixWorld(true); const inv = vara.matrixWorld.clone().invert();
      vara.traverse(m => { if (!m.isMesh) return; const p = m.geometry.attributes.position, M2 = inv.clone().multiply(m.matrixWorld); for (let i = 0; i < p.count; i++) { const q = new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(M2), l = q.length(); if (l > d) { d = l; melhor = q; } } });
      PONTA.set(vara, melhor); }
    pT.copy(PONTA.get(vara)); vara.localToWorld(pT);
    const P2 = LINHA.geometry.attributes.position; for (let i = 0; i < 16; i++) { const f = i / 15; P2.setXYZ(i, lerp(pT.x, boia.x, f), lerp(pT.y, boia.y + .06, f) - Math.sin(Math.PI * f) * .22, lerp(pT.z, boia.z, f)); }
    P2.needsUpdate = true; LINHA.visible = true;
  }

  // ---------- quadro ----------
  // sol de cada lugar: 45° à direita do rumo mais comum das câmeras dele (constante no lugar; R.sol = { lugar: graus } troca)
  const SOL_DE = {}; { const az = {}; for (const tm of TOM) if (tm.c) (az[tm.l] ??= []).push(tm.c[0][0]); for (const [l, v] of Object.entries(az)) { v.sort((a, b) => a - b); SOL_DE[l] = v[v.length >> 1] + 45; } Object.assign(SOL_DE, R.sol); }
  const alturaCab = c => /lootlow|sit/.test(c) ? .95 : /lootmid|dig|water|making/.test(c) ? 1.3 : 1.52;
  const ORBITA = R.orbita || [24, 24, 19, 26, 34];   // câmera externa das páginas: [i, j, distância, rumo, altura]
  let desloca = 0, SUSPENSOS = null;
  function cenario(k, s, t) {
    const tm = TOM[k], dur = durDe(k), u = clamp(s / dur), f = t * FPS;   // sem arredondar (60 fps)
    const fundo = (tm.folha && R.fundos?.[tm.folha]?.(tm)) || null, l = fundo ? fundo[0] : tm.l, m = L[l];
    frame(f); S.g.visible = false; MUNDO.uT.value = t; MUNDO.uVento.value = tm.vento || (tm.rain ? 2.4 : 1);
    for (const [n, x] of Object.entries(L)) x.G.visible = n === l;
    for (const o of Object.values(PROPS)) o.visible = false;
    for (const e of Object.values(ELENCO)) e.h.g.visible = false;
    for (const o of PENDURADOS) o.visible = false;
    BOIA.visible = false; LINHA.visible = false; for (const [o, quando] of AVULSOS) o.visible = !!quando(tm);
    itens(k, s, u);
    if (fundo) { for (const n of fundo[6] || []) PROPS[n].visible = true; R.noFundo?.({ tm, l, s, f }); }
    const ceu = tm.ceu || 'dia-limpo', hora = ceu === 'entardecer' && tm.h < 17.2 ? 17.6 : tm.h;
    const luz = LOOK.luz(hora, ceu, SOL_DE[l] === undefined ? undefined : SOL_DE[l] + (tm.solGiro || 0)); LOOK.agua(m.agua);
    // tm.brilho = [[em, fator], ...]: a luz da cena muda junto com a explicação (31/12, Klistro: "exemplo real")
    if (tm.brilho) { let v = tm.brilho[0][1]; for (const [em, f] of tm.brilho) if (s >= em) v += (f - v) * sm((s - em) / .35); luz.exp *= v; sun.intensity *= v; hemi.intensity *= v; }
    if (m.interior) { hemi.intensity *= .66; sun.intensity *= .9; }
    viveBichos(PZ, m, f, t);
    let ator = null, cab = null, elenco = null;
    if (tm.a) {
      elenco = ELENCO[(tm.veste || []).reduce((r, [em, n]) => s >= em ? n : r, roupaDe(tm, CAPS[k]))]; const h = elenco.h;   // veste = [[s, roupa]]: põe a mochila no meio da tomada
      ator = atuar({ PZ, pose, h, mao: elenco.mao, base: tm.a(l, s), s, k, dur, gancho: gancho(tm, k), t, reacoes: (tm.n || []).map((n, i) => [QUANDO[k][i], Object.keys(COR).find(c => COR[c] === n[3])]) });
      if (ator.pegou) { PROPS[ator.pegou].visible = false; ANEL.visible = false; }
      h.g.updateMatrixWorld(true); penduraMao(h, elenco.mao, ator.ry); cab = h.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()); HOMEM = h; ULTIMO = ator;
    }
    const atorEm = tm.a ? uu => { const b = tm.a(l, uu * dur); return { ...b, alturaCab: b.alt ?? alturaCab(b.clip) }; } : () => null;
    // vista: o quadro previsto da tomada (câmera + deslocamento do painel), para o episódio pôr coisas onde aparecem
    const vista = () => { const r = tm.c && DIR.vista(k, atorEm); return r && { ...r, lado: desloca, W, H }; };
    R.duranteTomada?.({ tm, k, l, s, u, f, dur, vista });
    IMPACTOS.atualiza(l, tm.impactos, s);
    SIMULA.quadro(l, tm, s, ator);
    APOIO.quadro(SOLTOS);
    if (tm.boia) {
      const puxa = ator?.clip === 's_fishingpull_centre', b = P(l, tm.boia[0], tm.boia[1], -.07 + Math.sin(t * 4.2) * .012 - (puxa ? .03 + Math.sin(t * 17) * .025 : 0));
      if (puxa) { b.x += Math.sin(t * 5) * .14; b.z += Math.cos(t * 3.7) * .1; }
      BOIA.position.copy(b); BOIA.visible = true; if (m.agua) m.agua.U.uBoia.value.set(b.x, 0, b.z, 1);
      if (elenco && ator.mao === 'vara') linhaDe(elenco.mao.vara, b, t);
    } else if (m.agua) m.agua.U.uBoia.value.w = 0;
    rain(ator ? ator.p.x : X[l], ator ? ator.p.z : Z0, f, tm.rain || 0);
    // câmera
    let alvo;
    if (tm.c && !window.__SEMCAMERA) {
      const r = DIR.enquadra({ k, u, t, atorEm, ator: ator && { ...ator }, cab, painel: desloca, caixa: FICHA && CAPS[k] ? FICHA.caixa(k) : TEXTO && CAPS[k] && temPainel(CAPS[k]) ? CAIXA_LETREIRO : null,
        direita: SELOS && ((u0, u1) => SELOS.limite(T[k] + u0 * durDe(k), T[k] + u1 * durDe(k))) });
      const lado = desloca + (r.desvia || 0);
      if (Math.abs(lado) > 1) camP.setViewOffset(W, H, -lado, 0, W, H); else camP.clearViewOffset();
      const tr = IMPACTOS.tranco(tm.impactos, s); r.olho.y += tr; r.olho.x += tr * .6; r.alvo.y += tr * .4;
      TELHADOS.some(r.olho, r.alvo, r.fov, Math.abs(lado) > 1 ? lado * 2 / W : 0); livre(r.olho, r.alvo, r.fov); alvo = r.alvo;
      if (r.limpo) { luz.dens *= .2; luz.baixa *= .15; }   // visão de mapa: sem névoa lavando o raio visto de longe
      if (L[l].casas?.some(c => r.olho.x > c.x0 && r.olho.x < c.x1 && r.olho.z > c.z0 && r.olho.z < c.z1 && r.olho.y < 2.5)) { luz.exp *= 1.28; luz.dens *= .5; }   // dentro de casa: o olho se acostuma
      const perto = ator && Math.hypot(ator.p.x - r.alvo.x, ator.p.z - r.alvo.z) < 2.6;
      LOOK.camera(camP, r.alvo, { foco: perto ? r.olho.distanceTo(cab) : r.olho.distanceTo(r.alvo), dof: r.dof });
      const ficha = FICHA && CAPS[k] ? FICHA.caixa(k) : null;
      SIMULA.livra(camP, [...(ficha ? [[0, 0, ficha.borda, ficha.alto]] : []), ...(SELOS?.areas(t) || [])]);
      // luminária pendurada não fica na frente da câmera que olha de cima
      SUSPENSOS ??= Object.values(L).flatMap(x => { const a = []; x.raiz.traverse(o => { if (o.userData.suspenso) a.push(o); }); return a; });
      for (const o of SUSPENSOS) o.visible = camP.position.y < o.userData.suspenso - .25;
    } else {   // fundo das páginas: a câmera externa dá a volta no lugar que a página está explicando
      const [i, j, dist, az, el] = fundo ? fundo.slice(1, 6) : ORBITA, a = (az + s * 3.4) * Math.PI / 180, e = el * Math.PI / 180, d = dist * (1.04 - .06 * u);
      DIR.repoe(l); alvo = P(l, i, j, .3); camP.clearViewOffset(); TELHADOS.some(V(alvo.x + d * Math.cos(e) * Math.sin(a), alvo.y + d * Math.sin(e), alvo.z + d * Math.cos(e) * Math.cos(a)), alvo); livre(V(alvo.x + d * Math.cos(e) * Math.sin(a), alvo.y + d * Math.sin(e), alvo.z + d * Math.cos(e) * Math.cos(a)), alvo, 40); LOOK.camera(camP, alvo, { dof: .3 }); }
    const vida = R.vida?.({ tm, k, cap: CAPS[k], l, m, luz, t }) || {};   // fogueira acesa, vapor de panela
    VIDA.atualiza({ t, alvo, olho: camP.position, L: luz, chuva: luz.chuva, fogos: vida.fogos || [], vapor: vida.vapor || null });
  }
  const tomadaEm = t => { let k = 0; while (k + 1 < T.length && t >= T[k + 1] - .02) k++; return k; };
  // edição (longo/edicao.js): o que cada tomada ganha por cima
  const capitulo = i => i > 0 && i < TOM.length && CAPS[i] !== CAPS[i - 1] && CAPS[i] >= 1 && !TOM[i].folha && !TOM[i - 1].folha;
  const noMundo = x => x && !x.folha, luta = i => { const x = TOM[i]; return !!noMundo(x) && (CAPS[i] === 0 || !!x.rebobina || !!(x.z && x.impactos)); };
  const troca = (i, j) => noMundo(TOM[i]) && noMundo(TOM[j]) && TOM[i].l !== TOM[j].l && !TOM[i].rebobina && !TOM[j].rebobina;
  const mordidas = tm => (tm.z || []).flatMap(z => (z.linha || []).filter(g => g.clip === 'z_bite').map(g => g.em + CONTATO_GOLPE.z_bite[0] / (30 * (g.vel || 1))));
  // tm.moodle = [[s, ícone, nível 1..4, nome]]: vale o último de cada ícone até aquele instante
  function estados(tm, s) { const m = new Map(); for (const [em, icone, nivel, nome] of tm.moodle || []) if (s >= em) m.set(icone, { em, icone, nivel, nome }); return [...m.values()].filter(v => v.nivel > 0); }
  function etiquetas(tm, dur) {
    return (tm.aponta || []).map(([alvo, titulo, dado, f = .1, apagada]) => { const o = typeof alvo === 'string' ? PROPS[alvo] : null;
      if (typeof alvo === 'string' && !(o && o.visible)) return null;
      const p = o ? o.position.clone().setY(o.position.y + .22) : P(tm.l, alvo[0], alvo[2], alvo[1]);
      return { p, titulo, dado, s0: f * dur, apagada }; }).filter(Boolean);
  }
  function editar(k, s, t, rebobinando, folhaAberta) {
    const tm = TOM[k], dur = durDe(k); camP.updateMatrixWorld();
    let chicote = 0;
    const atravessa = rebobinando ? null : capitulo(k) && s < .3 ? { ic: CAP_IC[CAPS[k]], q: .5 + s / .6, n: CAPS[k] } : capitulo(k + 1) && dur - s < .3 ? { ic: CAP_IC[CAPS[k + 1]], q: .5 - (dur - s) / .6, n: CAPS[k + 1] } : null;
    if (!folhaAberta && !atravessa) { if (troca(k - 1, k) && s < .18) chicote = -((1 - s / .18) ** 2) * (k % 2 ? 1 : -1); else if (troca(k, k + 1) && dur - s < .14) chicote = (1 - (dur - s) / .14) ** 2 * ((k + 1) % 2 ? 1 : -1); }
    const tarja = !folhaAberta && luta(k) ? Math.min(luta(k - 1) ? 1 : s / .3, luta(k + 1) ? 1 : (dur - s) / .3) : 0;
    if (FICHA) $('ficha').style.top = 56 + Math.round(46 * sm(tarja)) + 'px';   // desce junto com a barra de cinema (sm limita: sem isso o cartão caía até o meio da tela)
    EDICAO.quadro({ t, s, chicote, item: atravessa, tarja, rebobina: rebobinando || s < (tm.fita || 0), rotulo: s < (tm.fita || 0) ? tm.fitaTexto : null, socos: tm.g ? [QUANDO_G[k]] : [], golpes: rebobinando ? [] : (tm.impactos || []).map(x => x[0]),
      mordidas: rebobinando ? [] : [...mordidas(tm), ...(tm.dor || [])], moodles: rebobinando || folhaAberta ? [] : estados(tm, s), etiquetas: folhaAberta || rebobinando ? [] : etiquetas(tm, dur), texto: TEXTO });
  }
  function quadro(t) {
    t = clamp(t, 0, window.__duration);
    const k = tomadaEm(t), s = t - T[k];
    painel(k, t); desloca = 248 * (!TEXTO && temPainel(CAPS[k]) && !TOM[k].folha ? 1 : 0);
    const folhaOp = folhas(k, s, t);
    FICHA?.quadro(t, folhaOp > .5 || !CAPS[k] || !!TOM[k].g);
    SELOS?.quadro(t, folhaOp > .5 || !!TOM[k].rebobina);
    // rebobinar (tm.rebobina = [primeira, última tomada]): o mundo volta no tempo, do fim da última ao começo da primeira
    let kc = k, sc = s, tc = t; const volta = TOM[k].rebobina;
    if (volta) { tc = lerp(fimDe(volta[1]) - .05, T[volta[0]] + .25, sm(s / Math.max(.6, durDe(k) - .1))); kc = tomadaEm(tc); sc = tc - T[kc]; }
    cenario(kc, sc, tc); draw(); editar(k, s, t, !!volta, folhaOp > .5);
    grande(k, s, folhaOp > .5); $('ver').style.opacity = folhaOp > .5 ? 0 : .72; $('vinheta').style.opacity = folhaOp > .5 ? 1 : .55;
    $('preto').style.opacity = sm((t - (window.__duration - 1.0)) / .9);
  }

  // ---------- fotos aéreas (câmera externa) para o mapa ----------
  function tira({ id, l, i, y, j, az, el, dist, hora = 11, mostra = [], antes }) {
    frame(0); S.g.visible = false; MUNDO.uT.value = 3; MUNDO.uVento.value = 1;
    for (const [n, x] of Object.entries(L)) x.G.visible = n === l;
    for (const o of Object.values(PROPS)) { o.visible = false; const b = BASE.get(o); if (b) { o.position.y = b.y; o.scale.setScalar(b.s); } }
    for (const e of Object.values(ELENCO)) e.h.g.visible = false;
    for (const o of PENDURADOS) o.visible = false;
    for (const [o] of AVULSOS) o.visible = false;
    BOIA.visible = false; LINHA.visible = false; ANEL.visible = false; VIDA.grupo.visible = false; rain(0, 0, 0, 0); DIR.repoe(l);
    mostra.forEach(n => { PROPS[n].visible = true; });
    antes?.();
    LOOK.luz(hora, 'dia-limpo'); LOOK.agua(L[l].agua);
    const alvo = P(l, i, j, y), a = az * Math.PI / 180, e = el * Math.PI / 180;
    TELHADOS.some(V(alvo.x + dist * Math.cos(e) * Math.sin(a), alvo.y + dist * Math.sin(e), alvo.z + dist * Math.cos(e) * Math.cos(a)), alvo);
    camP.clearViewOffset(); livre(V(alvo.x + dist * Math.cos(e) * Math.sin(a), alvo.y + dist * Math.sin(e), alvo.z + dist * Math.cos(e) * Math.cos(a)), alvo, 38); LOOK.camera(camP, alvo, { dof: .3 }); draw();
    const c = document.createElement('canvas'); c.width = 640; c.height = 360; c.getContext('2d').drawImage(cv, 0, 0, 640, 360); FOTOS[id] = c;
    VIDA.grupo.visible = true;
  }

  window.__seek = quadro; window.__TOMS = TOM;
  // DISTÂNCIA DO GOLPE (30/12, Klistro: "o personagem quase sempre está muito longe quando bate"): no quadro do contato,
  // folga (m) entre a ponta da arma (ou a mão) e o corpo do zumbi mais perto; sem zumbi, entre ela e o que a tomada toca.
  // ---------- DISTÂNCIA DO GOLPE (30/12, Klistro: "o personagem quase sempre está muito longe quando bate") ----------
  // No quadro do contato, a ponta da arma (ou as mãos, ou o pé) tem de estar no corpo do zumbi. calibra() mede no boneco e move o zumbi
  // (e acerta a hora da reação) antes do primeiro quadro; window.__contatos() é o portão: folga em metros em cada golpe.
  const VT = () => new THREE.Vector3(), OSSOS = ['Bip01_Pelvis', 'Bip01_Spine1', 'Bip01_Head'];
  function posa(t) { window.__SEMDESENHO = window.__SEMCAMERA = true; HOMEM = null; quadro(t); window.__SEMDESENHO = window.__SEMCAMERA = false; scene.updateMatrixWorld(true); return HOMEM; }
  function ponta(h, clip) {
    if (/stamp/.test(clip)) return h.pz.bones.Bip01_R_Foot.getWorldPosition(VT());
    const mao = h.pz.bones.Bip01_R_Hand.getWorldPosition(VT()), outra = h.pz.bones.Bip01_L_Hand.getWorldPosition(VT());
    if (clip === 's_shove') return mao.add(outra).multiplyScalar(.5);
    // a ponta é o que da arma vai mais à frente dele (o vértice mais longe da mão podia estar atrás, e o zumbi ia parar dentro dele)
    const Q = VT(), o0 = h.g.position, sx = Math.sin(h.g.rotation.y), sz = Math.cos(h.g.rotation.y), frente = v => (v.x - o0.x) * sx + (v.z - o0.z) * sz;
    let p = null, d = frente(mao);
    h.pz.bones.Bip01_Prop1.traverseVisible(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) { Q.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); const x = frente(Q); if (x > d && Math.abs((Q.x - o0.x) * sz - (Q.z - o0.z) * sx) < .5) { d = x; p = Q.clone(); } } });
    return p || mao;
  }
  function corpos() {
    const r = [], feitos = new Set([HOMEM?.pz.bones.Bip01_Pelvis]);
    scene.traverseVisible(o => { if (!o.isSkinnedMesh) return; const B = {}; for (const b of o.skeleton.bones) B[b.name] = b; if (!B.Bip01_Pelvis || !B.Bip01_Head || feitos.has(B.Bip01_Pelvis)) return;
      feitos.add(B.Bip01_Pelvis); let q = o; while (q) { if (q.userData.anim) return; q = q.parent; } r.push(OSSOS.map(n => B[n].getWorldPosition(VT()))); });
    return r;
  }
  const horaGolpe = g => g.em + CONTATO_GOLPE[g.clip][0] / (30 * (g.vel || 1));
  const REAGE = /hit|stagger|death|fall|shove|flooron/;
  // ponto de encontro no chão: a ponta recuada um palmo na direção dele (o fim do taco passa um pouco do corpo)
  const encontro = (h, p, clip) => { const o = h.g.position, v = VT().set(p.x - o.x, 0, p.z - o.z), d = v.length() || 1; return v.multiplyScalar(Math.max(.35, d + (clip === 's_shove' ? .24 : /stamp/.test(clip) ? .12 : -.14)) / d).add(VT().set(o.x, 0, o.z)); };
  function calibra() {
    TOM.forEach((tm, k) => {
      aproxima(k);
      if (tm.folha || !tm.z || !tm.a?.segs || tm.semCalibre) return; const dur = durDe(k), linhas = tm.z.map(e => e.linha).filter(Boolean); if (!linhas.length) return;
      const golpes = tm.a.segs.filter(g => CONTATO_GOLPE[g.clip] && horaGolpe(g) < dur).map(g => ({ g, em: horaGolpe(g), antes: g.em + .27 / (g.vel || 1) }));
      // a reação e o sangue passam para o quadro do contato
      const usados = new Set();
      for (const q of golpes) { let melhor = null, d = .45;
        linhas.forEach((l, n) => l.forEach(s => { if (!REAGE.test(s.clip) || usados.has(s) || s.em === 0) return; const x = Math.abs(s.em - q.em); if (x < d) { d = x; melhor = { s, n }; } }));
        for (const imp of tm.impactos || []) if (Math.abs(imp[0] - q.em) < .4) { q.imp = imp; break; }
        if (melhor) { usados.add(melhor.s); melhor.s.em = +q.em.toFixed(3); q.n = melhor.n; }
        if (q.imp) q.imp[0] = +q.em.toFixed(3); }
      // mede e acerta: um deslocamento por golpe em cada zumbi; entre um golpe e outro ele desliza junto com a queda
      const chaves = linhas.map(() => []);
      for (const q of golpes) {
        const h = posa(T[k] + q.em); if (!h) continue; const zs = corpos(); if (!zs.length) continue;
        const p = ponta(h, q.g.clip), alvo = encontro(h, p, q.g.clip);
        const parte = z => z[q.g.osso ?? 1];   // 1 = peito (no chão, o resto do corpo não vai parar embaixo dele); seg.osso: 2 = cabeça
        const perto = z => Math.hypot(parte(z).x - alvo.x, parte(z).z - alvo.z);
        const n = q.n ?? zs.map((z, i) => i).sort((a, b) => perto(zs[a]) - perto(zs[b]))[0];
        if (!zs[n] || perto(zs[n]) > (/floor|stamp/.test(q.g.clip) ? 2.6 : 1.6)) continue;
        const ant = chaves[n].at(-1)?.d || [0, 0], v = parte(zs[n]);
        chaves[n].push({ em: q.em, d: [ant[0] + alvo.x - v.x, ant[1] + alvo.z - v.z] });
        linhas[n].desloca = (l => s => { let i = 0; while (i + 1 < l.length && s > l[i].em + .15) i++; if (!i) return l[0].d;
          const a = l[i - 1], b = l[i], f = clamp((s - a.em - .15) / Math.max(.2, Math.min(1.1, b.em - a.em - .25))); return [a.d[0] + (b.d[0] - a.d[0]) * f, a.d[1] + (b.d[1] - a.d[1]) * f]; })(chaves[n]);
        if (q.imp) { q.imp[1] += alvo.x - v.x; q.imp[2] += alvo.z - v.z; }
        for (const e of tm.z) if (e.linha) delete e.f;
      }
    });
    DIR.limpa();
  }
  // MÃO NA COISA (30/12, Klistro: "muito longe quando interage com carro"): nas ações de mexer, forçar ou abastecer, folga (m) entre a mão
  // mais à frente e a primeira superfície diante dele. calibra() aproxima quem está longe; window.__alcance() é o portão.
  const RM = new THREE.Raycaster(), MEXE = /loot|making|gascan|shove|lever|craftweapon|journal/;
  function medeMao(k) {
    const tm = TOM[k], dur = durDe(k);
    for (const f of [.3, .55, .8]) { const h = posa(T[k] + dur * f), clip = ULTIMO?.clip || ''; if (!h || !MEXE.test(clip)) continue;
      const o = h.g.position, F = V(Math.sin(h.g.rotation.y), 0, Math.cos(h.g.rotation.y)), m = ['Bip01_R_Hand', 'Bip01_L_Hand'].map(n => h.pz.bones[n].getWorldPosition(VT()));
      const mao = Math.max(...m.map(v => v.clone().sub(o).dot(F))), y = (m[0].y + m[1].y) / 2, alvos = [];
      for (const x of [L[tm.l].raiz, ...Object.values(PROPS).filter(p => p.visible)]) x.traverseVisible(q => { if (q.isMesh && !q.userData.semLuz) alvos.push(q); });
      let d = 99; for (const dy of [0, -.25, .2, -.45]) for (const lado of [0, -.2, .2]) { RM.set(V(o.x + F.z * lado, Math.max(.3, y + dy), o.z - F.x * lado), F); RM.far = 3.2; const hit = RM.intersectObjects(alvos, false)[0]; if (hit) d = Math.min(d, hit.distance); }
      return { k, f, l: tm.l, clip, folga: d < 99 ? +(d - mao).toFixed(2) : null, ry: h.g.rotation.y }; }
    return null;
  }
  function aproxima(k) {
    const tm = TOM[k]; if (tm.folha || !tm.a || tm.semCalibre || tm.a.segs?.some(g => CONTATO_GOLPE[g.clip] || g.para)) return;   // quem anda na tomada já vem no lugar certo (30/12: o desvio levava o caminho inteiro 2 m para dentro dos móveis)
    const r = medeMao(k); if (!r || r.folga == null || r.folga < .25 || r.folga > .9) return;
    const d = r.folga - .08, desvio = V(Math.sin(r.ry) * d, 0, Math.cos(r.ry) * d), a = tm.a;
    const novo = (l, s, e) => { const q = a(l, s, e); return q && { ...q, p: q.p.clone().add(desvio) }; };
    Object.assign(novo, a); if ('segs' in a) Object.defineProperty(novo, 'segs', { get: () => a.segs }); tm.a = novo;
  }
  window.__camera = () => camP.position.toArray().map(v => +v.toFixed(2));
  window.__alcance = (ks = null) => TOM.map((tm, k) => tm.folha || !tm.a || (ks && !ks.includes(k)) ? null : medeMao(k)).filter(Boolean);
  window.__arco = (k, i, n = 20) => { const g = TOM[k].a.segs[i], r = []; for (let q = 6; q <= n; q++) { const h = posa(T[k] + g.em + q / (30 * (g.vel || 1))), p = ponta(h, g.clip).sub(h.g.position), m = h.pz.bones.Bip01_R_Hand.getWorldPosition(VT()).sub(h.g.position), ry = h.g.rotation.y, f = v => [+(v.x * Math.sin(ry) + v.z * Math.cos(ry)).toFixed(2), +(v.x * Math.cos(ry) - v.z * Math.sin(ry)).toFixed(2), +v.y.toFixed(2)]; r.push([q, ...f(p), '/', ...f(m)].join(' ')); } return r.join(' | '); };
  // ARMA NA CABEÇA (31/12, Klistro 04:28): fora do golpe, nada do que está na mão direita passa pela cabeça. Folga em metros até o meio da cabeça.
  window.__armaNaCabeca = (ks = null, passo = .2) => { const r = [], Q = VT(); TOM.forEach((tm, k) => { if (tm.folha || !tm.a || (ks && !ks.includes(k))) return; let pior = null;
      for (let t = T[k] + .1; t < T[k] + durDe(k); t += passo) { const b = tm.a(tm.l, t - T[k]); if (!b.mao || /attack|shove/.test(b.clip)) continue; const h = posa(t); if (!h) continue;
        const cab = h.pz.bones.Bip01_Head.getWorldPosition(VT()); cab.y += .08;
        h.pz.bones.Bip01_Prop1.traverseVisible(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position, ix = o.geometry.index, n = ix ? ix.count : a.count, v = i => new THREE.Vector3().fromBufferAttribute(a, ix ? ix.getX(i) : i).applyMatrix4(o.matrixWorld);
          for (let i = 0; i < n; i += 3) { const d = new THREE.Triangle(v(i), v(i + 1), v(i + 2)).closestPointToPoint(cab, Q).distanceTo(cab); if (d < .09 && (!pior || d < pior[3])) pior = [k, +t.toFixed(1), b.clip, +d.toFixed(2), String(b.mao)]; } }); }
      if (pior) r.push(pior); }); return r; };
  // EM CIMA DO CORPO (31/12, Klistro 04:28): fora do pisão, os pés dele não ficam dentro de quem está caído. Folga no chão, em metros.
  window.__noCorpo = (ks = null, passo = .25) => { const r = []; TOM.forEach((tm, k) => { if (tm.folha || !tm.a || !(tm.z || tm.impactos) || (ks && !ks.includes(k))) return; let pior = null, n = 0;
      for (let t = T[k] + .1; t < T[k] + durDe(k); t += passo) { const b = tm.a(tm.l, t - T[k]); if (/stamp/.test(b.clip)) continue; const h = posa(t); if (!h) continue;
        const pes = ['Bip01_L_Foot', 'Bip01_R_Foot'].map(n => h.pz.bones[n].getWorldPosition(VT()).setY(0));
        scene.traverseVisible(o => { if (!o.isSkinnedMesh) return; const B = {}; for (const x of o.skeleton.bones) B[x.name] = x; if (!B.Bip01_Head || B.Bip01_Pelvis === h.pz.bones.Bip01_Pelvis || !B.Bip01_L_Foot) return;
          const q = n => B[n].getWorldPosition(VT()), c = q('Bip01_Head'), pv = q('Bip01_Pelvis'); if (c.y > .45 || pv.y > .45) return;
          const sg = [[c, pv], [pv, q('Bip01_L_Foot')], [pv, q('Bip01_R_Foot')]].map(([x, y]) => new THREE.Line3(x.setY(0).clone(), y.setY(0).clone()));
          for (const pe of pes) for (const l of sg) { const d = l.closestPointToPoint(pe, true, VT()).distanceTo(pe); if (d < .12) { n++; if (!pior || d < pior[2]) pior = [k, +t.toFixed(1), +d.toFixed(2), b.clip, [h.g.position, c, pv].map(v => [+(v.x % 100).toFixed(2), +(v.z % 100).toFixed(2)])]; return; } } }); }
      if (pior && n > 2) r.push([...pior, n]); }); return r; };
  window.__contatos = (ks = null) => {
    const saida = [];
    TOM.forEach((tm, k) => { if (tm.folha || !tm.a?.segs || !tm.z || (ks && !ks.includes(k))) return; const dur = durDe(k);
      for (const g of tm.a.segs) { if (!CONTATO_GOLPE[g.clip] || horaGolpe(g) >= dur) continue;
        const h = posa(T[k] + horaGolpe(g)); if (!h) continue; const zs = corpos(); if (!zs.length) continue; const p = ponta(h, g.clip);
        let folga = 99; for (const [a, b, c] of zs) for (const [u, v] of [[a, b], [b, c]]) { const uv = v.clone().sub(u), t = clamp(p.clone().sub(u).dot(uv) / (uv.lengthSq() || 1)), q = u.clone().addScaledVector(uv, t);
          folga = Math.min(folga, (/floor|stamp/.test(g.clip) ? Math.hypot(p.x - q.x, p.z - q.z) : p.distanceTo(q)) - (g.clip === 's_shove' ? .3 : .2)); }
        saida.push({ k, em: +horaGolpe(g).toFixed(2), clip: g.clip, folga: +folga.toFixed(2) }); } });
    return saida;
  };
  // conferência de colisão (pipeline/colisoes.mjs)
  const medir = medidor(THREE);
  window.__colide = t => { window.__SEMDESENHO = true; quadro(t); window.__SEMDESENHO = false; scene.updateMatrixWorld(true); const k = tomadaEm(t), tm = TOM[k];
    if (tm.folha || $('folha').style.opacity > .9) return { k, corpo: {}, camera: [] };
    const alvos = [tm.a?.pega, ...(tm.toca || [])].map(c => c && PROPS[c]).filter(Boolean);   // o que ele pega, empurra ou acerta (tm.toca) encosta de propósito: não é atravessar
    const r = medir({ h: tm.a ? HOMEM : null, raizes: [L[tm.l].solidos, ...Object.values(PROPS).filter(o => !alvos.includes(o)), ...AVULSOS.map(a => a[0])], camera: camP });
    // EXCEÇÕES DECLARADAS (31/12), contato que é a própria ação: pular a janela passa pelo vão (parte da parede), tropeçar na cerca encosta
    // nela, e o Pé de Cabra entra na fresta da porta (ou quebra o vidro, na tomada com janela: true)
    const clipe = ULTIMO?.clip || '', solta = f => { for (const [n, partes] of Object.entries(r.corpo)) if (f(n, partes)) delete r.corpo[n]; };
    if (/climbwindow(start|end)/.test(clipe)) { solta(n => /^parede/.test(n)); r.camera = r.camera.filter(c => !/parede/.test(c)); }
    else if (/vaultover/.test(clipe)) solta(n => /^mourao|^parede_cerca/.test(n));
    else if (/leveropen/.test(clipe) || tm.janela && /attackbat/.test(clipe)) solta((n, partes) => /^parede/.test(n) && partes.every(q => q.startsWith('mão')));
    // tm.semEle: até essa fração da tomada a câmera filma outra coisa (o zumbi lá fora), e ele atrás da parede não é defeito
    if (tm.semEle && (t - T[k]) / durDe(k) < tm.semEle) r.camera = r.camera.filter(c => !/^tapado/.test(c));
    return { k, ...r }; };
  // portão do apoio (longo/conferir.mjs): objeto em cena tem de encostar no que está embaixo dele (chão, mesa, móvel)
  const RA = new THREE.Raycaster(), CA = new THREE.Box3(), BAIXO = V(0, -1, 0);
  // pés do personagem no instante t (portão do andar no conferir.mjs: pé que desliza e andar sem sair do lugar)
  window.__pes = t => { window.__SEMDESENHO = true; HOMEM = null; quadro(t); window.__SEMDESENHO = false; const tm = TOM[tomadaEm(t)]; if (!HOMEM || !tm.a || tm.folha) return null; HOMEM.g.updateMatrixWorld(true);
    const v = n => HOMEM.pz.bones[n].getWorldPosition(new THREE.Vector3()).toArray(); return { t, k: tomadaEm(t), p: HOMEM.g.position.toArray(), pe: [v('Bip01_L_Foot'), v('Bip01_R_Foot')], anda: andante(ULTIMO?.clip), corre: /run|sprint/.test(ULTIMO?.clip || '') }; };
  // SOM NO QUADRO (29/12, Klistro: "sincronização do andar, bater, reagir"): golpe no quadro do contato e passo quando o pé toca o chão.
  // [segundo no vídeo, tipo] — longo/golpes.mjs grava em <saida>/golpes.json e o som.py põe o som do jogo em cada um. R.piso = { lugar: tipo }.
  const PISOS = { casaDentro: 'madeira', loja: 'madeira', portao: 'grama', casaSuburbio: 'grama', ...R.piso };
  window.__golpes = () => { const r = []; TOM.forEach((tm, k) => { if (tm.folha) return; const ini = T[k], dur = durDe(k), luta = !!(tm.z || tm.impactos);
    // sons da edição: fita voltando e o vento do chicote
    if (tm.rebobina || tm.fita) r.push([ini, 'rebobina']); if (capitulo(k)) r.push([ini - .25, 'chicote']); else if (troca(k - 1, k)) r.push([ini - .08, 'chicote']);
    const golpes = segs => segs?.forEach(g => { const c = CONTATO_GOLPE[g.clip]; if (!c) return; const em = g.em + c[0] / (30 * (g.vel || 1)); if (em >= dur) return;
      if (c[1] !== 'mordida') r.push([ini + Math.max(0, em - .22), 'balanco']); if (luta) r.push([ini + em, c[1]]); });
    golpes(tm.a?.segs); for (const z of tm.z || []) golpes(z.linha?.filter(g => g.clip === 'z_bite'));
    if (!tm.a) return; let ant = null;
    for (let s = 0; s < dur; s += 1 / 30) { const q = tm.a(tm.l, s, 1.9), f = !andante(q.clip) ? null : q.direto ? (andante(q.direto[0]) ? q.direto[1] : null) : q.andou != null ? quadroDe(q.clip, q.andou) : null;
      const b = f == null ? null : Math.floor(f / PE_NO_CHAO); if (b != null && ant != null && b !== ant) r.push([ini + s, 'passo_' + (PISOS[tm.l] || 'concreto')]); ant = b; } });
    if (SELOS) r.push(...SELOS.tempos());
    return r.sort((a, b) => a[0] - b[0]).map(([t, q]) => [+t.toFixed(3), q]); };
  window.__apoio = t => { quadro(t); const k = tomadaEm(t), tm = TOM[k], maus = []; if (!L[tm.l] || tm.folha) return maus;
    scene.updateMatrixWorld(true);
    // item no ar de propósito (entrando, voando para a mochila, pulinho da dica) não é objeto solto
    for (const [nome, o] of Object.entries(PROPS)) { if (!o.visible || FIXOS.has(nome) || o.userData.voando || o.userData.entrando) continue;
      CA.setFromObject(o); const meio = CA.getCenter(new THREE.Vector3()), base = CA.min.y;
      RA.set(V(meio.x, base + .3, meio.z), BAIXO); RA.far = 3;
      const alvos = []; L[tm.l].raiz.traverse(m => { if (m.isMesh && !m.isInstancedMesh && m.visible) alvos.push(m); });
      const hit = RA.intersectObjects(alvos, false)[0], folga = base - (hit ? hit.point.y : 0);
      if (folga > .05 || folga < -.06) maus.push({ k, nome, folga: +folga.toFixed(2) }); }
    return maus; };
  // portão de retenção (longo/eventos.mjs): caixas das modais e do personagem na tela, para acusar modal por cima, cabeça cortada e ação repetida
  window.__eventos = t => { quadro(t); scene.updateMatrixWorld(); camP.updateMatrixWorld(); const k = tomadaEm(t), tm = TOM[k], base = { t, k, l: tm.l, folha: !!tm.folha, tapado: +$('folha').style.opacity > .5, ...(TEXTO ? { estilo: 'texto', painel: +$('painel').style.opacity > .5 || +($('ficha')?.style.opacity || 0) > .5, grande: +$('grande').style.opacity > .5, cartao: $('ficha')?.dataset.nota || $('painel').dataset.nota || '' } : {}), carros: !!R.mapas.find(m => m.nome === tm.l)?.cena?.objetos.some(o => o.item.startsWith('veiculo.')), itens: lista(tm, clamp((t - T[k]) / durDe(k))).length, zumbi: !!tm.z }, op = id => +$(id).style.opacity;
    const caixa = e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); };
    const modais = []; if (op('painel') > .5) modais.push(caixa($('painel'))); if ($('ficha') && op('ficha') > .5) { const f = [...$('ficha').children].find(e => e.style.display === 'block'); if (f) modais.push(caixa(f)); } if (SELOS) modais.push(...SELOS.caixas()); if (op('grande') > .5) modais.push(caixa($('grande').firstChild));
    if (!tm.a || op('folha') > .5) return { ...base, modais, personagem: null };
    // a largura só conta o que está na altura da tela (osso fora dela estica a caixa); a altura conta tudo (cabeça cortada)
    const v = new THREE.Vector3(), xs = [], ys = [], poeXY = () => { if (v.clone().applyMatrix4(camP.matrixWorldInverse).z > -.2) return; v.project(camP); /* osso atrás da câmera não conta */ const py = (1 - v.y) * H / 2; ys.push(py); if (py >= 0 && py <= H) xs.push((v.x + 1) * W / 2); };
    for (const osso of Object.values(HOMEM.pz.bones)) { osso.getWorldPosition(v); poeXY(); }
    HOMEM.pz.bones.Bip01_Head.getWorldPosition(v); v.y += .28; poeXY();   // topo da cabeça
    const cabeca = HOMEM.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()).applyMatrix4(camP.matrixWorldInverse).z > -.45;   // primeira pessoa: a cabeça é a própria câmera
    if (!xs.length || cabeca) return { ...base, modais, personagem: null };
    const x = Math.min(...xs), y = Math.min(...ys);
    return { ...base, modais, personagem: [x, y, Math.max(...xs) - x, Math.max(...ys) - y].map(Math.round), clipe: ULTIMO.clip, pos: [ULTIMO.p.x, ULTIMO.p.z] }; };
  await Promise.all([...(window.__TILES || []), document.fonts.ready]);
  await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  await Promise.all([FICHA?.pronto, SELOS?.pronto]);
  (R.fotos || []).forEach(tira); calibra();
  if (SELOS) { window.__SEMDESENHO = true; SELOS.ajusta(t => { const e = window.__eventos(t); return { corpo: e.personagem, ficha: e.modais.find(m => m[0] < 200 && m[1] < 200) }; }); window.__SEMDESENHO = false; DIR.limpa(); }
  // régua do saque (padrao.mjs, lido pelo conferir.mjs): quantidade do que o vídeo põe em cena
  window.__padrao = { id: R.id, duracao: END + 1.5, estilo: R.estilo, fichas: window.__fichas.length, linhas: window.__fichas.reduce((s, f) => s + f.linhas.length, 0),
    selos: window.__selos.reduce((s, g) => s + g.nomes.length, 0), acao: !!R.antes, lugares: new Set(TOM.filter(t => !t.folha).map(t => t.l)).size,
    clipes: new Set(R.clipes || []).size, roupas: new Set(TOM.map((t, k) => roupaDe(t, CAPS[k]))).size, excecoes: CONF.excecoes };
  quadro(0); window.__pronto = true; window.__liberar();
}
