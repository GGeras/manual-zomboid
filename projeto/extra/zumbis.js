// zumbis.js — zumbis vestidos pelos TRAJES do jogo (frente zumbis-trajes; regra 14: malha e textura originais).
// Dados: assets/pz/zumbis/_trajes.js (gerado por pipeline/pz/add_zumbis.py a partir de media/clothing/clothing.xml + clothingItems).
// Malhas (assets/pz/zumbis/malhas/<chave>.js) e texturas (assets/pz/zumbis/tex/<chave>.png) entram sob demanda, só as do traje pedido.
// Monta com a API do pz.js (humanPZ, attach, propMesh, tex, addModelos); o pz.js não muda.
//
//   import { zumbiDoTraje, TRAJES } from './extra/zumbis.js';
//   const z = await zumbiDoTraje('Police', scene);                    // traje "padrão": peças com probabilidade >= 0,5, 1ª opção de cada vaga
//   const z = await zumbiDoTraje('Nurse', scene, { sexo: 'F', seed: 7 });   // sorteio como o jogo (probability de cada vaga + subItems), repetível pelo seed
//   pose(z, { x, z, ry, clip: ['z_idle', f, true] });                 // é um humanPZ comum (h.traje = ficha sorteada)
//
// O que o jogo sorteia e o traje não fixa (cabelo, cor do cabelo, pele, tinta das peças TINT) sai do seed:
//   tinta = OutfitRNG.randomImmutableColor do jar (matiz 0..1, saturação 0..0,6, brilho 0,1..0,9); cabelo = um dos que o models.js tem;
//   sob chapéu vale a alternativa do hairStyles.xml (categoria do m_HatCategory). Cor do cabelo e pele: as mesmas já usadas em PZ.ZUMBIS.
import * as PZ from '../pz.js';
const { THREE } = PZ;
import TRAJES_JOGO, { ITENS, CABELOS, FALTAM } from '../assets/pz/zumbis/_trajes.js';

export { ITENS, FALTAM };
export const TRAJES = Object.keys(TRAJES_JOGO);                                          // 'Police_M', 'Police_F', ...
export const NOMES = [...new Set(Object.values(TRAJES_JOGO).map(t => t.nome))];          // 'Police', 'Fireman', ... (nome do jogo)
// trajes mais reconhecíveis (nome do jogo), para o catálogo começar por eles; todos os outros também montam
export const DESTAQUES = ['Police', 'PoliceState', 'PoliceRiot', 'Fireman', 'FiremanFullSuit', 'ArmyCamoGreen', 'ArmyCamoDesert', 'Doctor', 'Nurse', 'AmbulanceDriver', 'Inmate', 'InmateEscaped',
  'Chef', 'Cook_Generic', 'Farmer', 'Bride', 'WeddingDress', 'Groom', 'Santa', 'SantaGreen', 'Priest', 'Biker', 'Postal', 'ConstructionWorker', 'HazardSuit', 'Ranger', 'Waiter_Diner', 'Spiffo']
  .filter(n => TRAJES_JOGO[n + '_M'] || TRAJES_JOGO[n + '_F']);

const URL_ = (p) => new URL('../assets/pz/zumbis/' + p, import.meta.url).href;
const rng = seed => { let r = (seed * 9301 + 49297) % 233280; return () => (r = (r * 9301 + 49297) % 233280) / 233280; };
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 100003; return h; };
function hsb(h, s, v) { const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s);
  const [r, g, b] = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6]; return '#' + [r, g, b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join(''); }

// chave do traje: 'Police' (acha _M, senão _F), 'Police_F' ou { sexo: 'F' }
export function chaveDoTraje(nome, sexo) { if (TRAJES_JOGO[nome]) return nome;
  const k = sexo ? nome + '_' + sexo : TRAJES_JOGO[nome + '_M'] ? nome + '_M' : nome + '_F';
  if (!TRAJES_JOGO[k]) throw new Error('zumbis: traje do jogo desconhecido: ' + nome + (sexo ? ' (' + sexo + ')' : '') + ' — ver TRAJES'); return k; }
export const traje = (nome, sexo) => TRAJES_JOGO[chaveDoTraje(nome, sexo)];

// sorteia as peças do traje. Sem seed: padrão (probabilidade >= 0,5; 1ª opção). Com seed: como ClothingItemReference.randomize do jar
// (cada vaga passa pela probability; depois 1 entre [item, ...subItems] com a mesma chance).
export function fichaDoTraje(nome, { sexo, seed, todas = false } = {}) { const k = chaveDoTraje(nome, sexo), T = TRAJES_JOGO[k], sx = T.sexo;
  const sorteio = seed != null, R = rng(sorteio ? seed : hash(k)), porLocal = new Map();
  for (const pc of T.pecas) { const p = pc.prob ?? 1, ops = (pc.semPrincipal ? [] : [pc.item]).concat(pc.alt || []).filter(Boolean);
    if (!ops.length) continue;
    if (!todas && (sorteio ? R() >= p : p < .5)) continue;
    const item = sorteio ? ops[Math.floor(R() * ops.length)] : ops[0], I = ITENS[item]; if (!I || I.tipo === 'vazio') continue;
    const malha = I.tipo === 'malha' ? I[sx === 'M' ? 'mM' : 'mF'] : null, lista = I.tipo === 'malha' ? I.tex : (I.base.length ? I.base : I.tex);
    if ((I.tipo === 'malha' && !malha) || !lista.length) continue;   // peça que falta (FALTAM): fica de fora sem quebrar o traje
    const peca = { item, loc: I.loc, ordem: I.ordem, tipo: I.tipo, malha, textura: lista[sorteio ? Math.floor(R() * lista.length) : 0], mascaras: I.masc || [],
      parada: !!malha && (!!I.est || !!I.semPele?.includes(malha)), osso: I.osso || 'Bip01_Head', chapeu: I.chapeu || null, tinta: I.tint ? hsb(R(), R() * .6, .1 + R() * .8) : null };
    porLocal.set(I.loc || item, peca); }   // um item por BodyLocation: o último da lista fica (o jogo desequipa o anterior)
  const pecas = [...porLocal.values()].sort((a, b) => a.ordem - b.ordem);
  // cabelo: o traje não define (o jogo sorteia); sob chapéu vale a alternativa do hairStyles.xml
  const tem = n => n && PZ.hasMesh(sx + '_hair_' + n.toLowerCase()), estilos = Object.keys(CABELOS[sx]).filter(tem);
  let cabelo = estilos.length && R() > .12 ? estilos[Math.floor(R() * estilos.length)] : null;
  for (const pc of pecas) if (pc.chapeu && cabelo) { const alt = CABELOS[sx][cabelo]?.alt?.[pc.chapeu]; if (alt && alt !== cabelo) cabelo = tem(alt) ? alt : null; }
  if (pecas.some(pc => pc.mascaras.some(m => /_head$/.test(m)))) cabelo = null;   // peça que esconde a cabeça (máscara Head): sem cabelo
  const cores = PZ.ZUMBIS.map(z => z.hairColor).filter(Boolean), peles = PZ.ZUMBIS.filter(z => z.sex === sx).map(z => z.skin).filter(PZ.hasTex);
  return { chave: k, nome: T.nome, sexo: sx, completo: T.completo, pecas, cabelo: cabelo && cabelo.toLowerCase(), corCabelo: cores[Math.floor(R() * cores.length)],
    pele: peles[Math.floor(R() * peles.length)], seed: sorteio ? seed : hash(k) }; }

// carrega (uma vez) as malhas e texturas da frente que a ficha usa; as do models.js/tex.js já estão no PZ
const _carga = {};
function carregar(ficha) { const ps = [];
  for (const pc of ficha.pecas) { for (const t of [pc.textura, ...pc.mascaras]) if (t && t.startsWith('zt_') && !PZ.hasTex(t)) ps.push(_carga['t:' + t] ||= PZ.addModelos({ mesh: {}, tex: { [t]: URL_('tex/' + t + '.png') } }));
    const m = pc.malha; if (m && m.startsWith('zt_') && !PZ.hasMesh(m)) ps.push(_carga[m] ||= import('../assets/pz/zumbis/malhas/' + m + '.js').then(o => PZ.addModelos(o.default))); }
  return Promise.all(ps); }

// textura do corpo: pele + roupas pintadas (m_BaseTextures) na ordem do BodyLocations.lua. A máscara (m_Masks) de cada peça esconde o que está POR BAIXO dela:
// peça de malha apaga pele e roupas pintadas de baixo (o corpo não atravessa a malha); peça pintada apaga só as roupas pintadas de baixo e depois é desenhada.
// (PZ.texture aplica as máscaras no fim, por cima de tudo: a calça pintada com máscara de perna apagaria a si mesma.)
// gasto (EP61): rasgo fura a peça de malha e a máscara dela não apaga o que aparece pelo furo; rasgoPintura fura a roupa pintada (pele à mostra). fino: trama do tecido do pz.js
function corpo(ficha, S = 256, liso = false, { gasto = null, fino = false } = {}) { const T = PZ.texture([], { size: S }), pele = T.image, xp = pele.getContext('2d'), roupa = document.createElement('canvas'); roupa.width = roupa.height = S;
  const xr = roupa.getContext('2d'); xp.imageSmoothingEnabled = xr.imageSmoothingEnabled = liso; xp.imageSmoothingQuality = xr.imageSmoothingQuality = 'high'; xp.drawImage(fino ? PZ.texture([ficha.pele], { size: S, hd: true }).image : PZ.img(ficha.pele), 0, 0, S, S);
  const furada = im => { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.drawImage(im, 0, 0, S, S); PZ.rasga(x, S, gasto.rasgo, 4); return c; };
  for (const p of ficha.pecas) {
    for (const m of p.mascaras) { const im0 = PZ.img(m); if (!im0) continue; const im = gasto?.rasgo && p.tipo === 'malha' ? furada(im0) : im0;
      for (const x of p.tipo === 'malha' ? [xp, xr] : [xr]) { x.globalCompositeOperation = 'destination-out'; x.drawImage(im, 0, 0, S, S); x.globalCompositeOperation = 'source-over'; } }
    if (p.tipo === 'pintura' && PZ.img(p.textura)) xr.drawImage(p.tinta || fino ? PZ.texture([[p.textura, p.tinta]], { size: S, hd: fino }).image : PZ.img(p.textura), 0, 0, S, S); }
  if (gasto?.rasgoPintura) PZ.rasga(xr, S, gasto.rasgoPintura);
  xp.drawImage(roupa, 0, 0); T.needsUpdate = true; return gasto ? PZ.gasta(T, S, gasto) : T; }

// monta o zumbi de uma ficha já carregada (síncrono). extra = campos do humanPZ por cima (ex.: { hd: true }); faca cravada: PZ.attach como no zumbiPZ
export function montarZumbi(ficha, scene, extra = {}) { const sx = ficha.sexo;
  const pele = ficha.pecas.filter(p => p.tipo === 'malha' && !p.parada), parada = ficha.pecas.filter(p => p.parada);
  const o = Object.assign({ sex: sx, skin: ficha.pele, layers: [], masks: [], hair: ficha.cabelo && PZ.hasMesh(sx + '_hair_' + ficha.cabelo) ? ficha.cabelo : null, hairColor: ficha.corCabelo,
    wear: pele.map(p => [p.malha, p.textura, p.tinta || undefined]), zombie: true, blood: 0, seed: ficha.seed }, extra);
  const h = PZ.humanPZ(o, scene), tc = corpo(ficha, 256, false, { gasto: o.gasto }), mb = h.pz.meshes.body.material; mb.map = tc; mb.emissiveMap = tc; mb.needsUpdate = true; h.traje = ficha;
  parada.forEach((p, i) => { const me = PZ.propMesh(p.malha, p.textura);   // peça parada (chapéu, óculos, brinco...): presa no osso do m_AttachBone, como o o.hat do humanPZ
    if (p.tinta) { const t = PZ.tex(p.textura, p.tinta); me.material.map = t; me.material.emissiveMap = t; }
    PZ.attach(h, h.pz.bones[p.osso] ? p.osso : 'Bip01_Head', me); h.pz.meshes['parada' + i] = me; });
  return h; }

// zumbi do traje do jogo: carrega o que falta e devolve o humanPZ (Promise). o = { sexo: 'M'|'F', seed, todas, extra: {...} }
export async function zumbiDoTraje(nome, scene, o = {}) { const ficha = fichaDoTraje(nome, o); await carregar(ficha); return montarZumbi(ficha, scene, o.extra); }
// pré-carrega vários trajes (ex.: antes do 1º quadro de um episódio) para usar montarZumbi(fichaDoTraje(...)) sem esperar
export const prepararTrajes = (nomes, o = {}) => Promise.all(nomes.map(n => carregar(fichaDoTraje(n, o))));

// PERSONAGEM VIVO VESTIDO COM PEÇAS DO JOGO (EP55): itens = nomes do clothing do jogo ('Jacket_HuntingCamo'...). extra = campos do humanPZ (skin, hair...).
// Textura em 1024 (16/12, Bruno: "baixa resolução"): a do jogo (256) ampliada com suavização + o próprio desenho repetido em escala menor como detalhe + contorno.
// MANGAS (mesma data, "aplicada errado"): na malha do jogo a manga usa uma faixa estreita da textura em volta do braço e o desenho sai esticado;
// aqui a faixa da manga (colunas fora do tronco) recebe o desenho repetido 2x na largura.
const MANGAS = { Jacket_HuntingCamo: [[0, .19], [.80, 1]] };
const DETALHE = { Jacket_HuntingCamo: [.22, .40], Trousers_HuntingCamo: [.27, .72] };
function contorno(x, S, a = .4) { const D = x.getImageData(0, 0, S, S), d = D.data, o = new Uint8ClampedArray(d);
  for (let y = 1; y < S - 1; y++) for (let i = 1; i < S - 1; i++) { const p = (y * S + i) * 4; if (!o[p + 3]) continue;
    for (let c = 0; c < 3; c++) d[p + c] = o[p + c] * (1 + 4 * a) - a * (o[p + c - 4] + o[p + c + 4] + o[p + c - S * 4] + o[p + c + S * 4]); }
  x.putImageData(D, 0, 0); }
function texturaHD(nome, item, S = 1024) { const im = PZ.img(nome), tela = () => { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x]; };
  const [base, b] = tela(); b.drawImage(im, 0, 0, S, S);
  for (const [u0, u1] of MANGAS[item] || []) { const sx = u0 * im.width, sw = (u1 - u0) * im.width, dx = u0 * S, dw = (u1 - u0) * S;
    b.save(); b.beginPath(); b.rect(dx, 0, dw, S); b.clip(); b.clearRect(dx, 0, dw, S); for (let k = 0; k < 2; k++) b.drawImage(im, sx, 0, sw, im.height, dx + k * dw / 2, 0, dw / 2, S); b.restore(); }
  const [c, x] = tela(); x.drawImage(base, 0, 0);
  // detalhe: um pedaço só de camuflagem (sem costura) da própria textura, repetido com o dobro da densidade
  const D = DETALHE[item]; if (D) { const [u, v] = D, lado = .14, T = S * lado / 2; x.globalCompositeOperation = 'soft-light'; x.globalAlpha = .9;
    for (let i = 0; i < S; i += T) for (let j = 0; j < S; j += T) x.drawImage(im, u * im.width, v * im.height, lado * im.width, lado * im.height, i, j, T, T);
    x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(base, 0, 0); x.globalCompositeOperation = 'source-over'; }
  contorno(x, S, .5);
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 16; return t; }
const veste = (mesh, t) => mesh.traverse(m => { if (m.material) { m.material.map = t; m.material.emissiveMap = t; m.material.needsUpdate = true; } });
export async function vestidoCom(itens, scene, extra = {}) {
  const pecas = itens.map(item => { const I = ITENS[item]; if (!I) throw new Error('roupa do jogo desconhecida: ' + item);
    const malha = I.tipo === 'malha' ? I.mM : null, lista = I.tipo === 'malha' ? I.tex : (I.base.length ? I.base : I.tex);
    return { item, loc: I.loc, ordem: I.ordem, tipo: I.tipo, malha, textura: extra.texturas?.[item] || lista[0], mascaras: (I.masc || []).filter(m => !(extra.peito && /_(chest|waist)$/.test(m))),   // peito: gola aberta mostra a camisa (a máscara apagava o tronco: buraco no decote)
     
      parada: !!malha && (!!I.est || !!I.semPele?.includes(malha)), osso: I.osso || 'Bip01_Head', chapeu: I.chapeu || null, tinta: extra.tintas?.[item] || null }; }).sort((a, b) => a.ordem - b.ordem);
  // sob boné/chapéu vale o cabelo "de chapéu" do hairStyles.xml (short -> Hat = malha shorthat): senão o boné atravessa o cabelo
  let cabelo = extra.hair || 'short'; const ch = pecas.find(p => p.chapeu)?.chapeu;
  if (ch) { const est = Object.entries(CABELOS.M).find(([n]) => n.toLowerCase() === cabelo), alt = est && est[1].alt?.[ch];
    if (alt && alt.toLowerCase() !== cabelo) cabelo = PZ.hasMesh('M_hair_' + alt.toLowerCase()) ? alt.toLowerCase() : PZ.hasMesh('M_hair_shorthat') ? 'shorthat' : null; }
  const { hair, tintas, texturas, gasto, fino, ...resto } = extra; extra = resto;
  const ficha = { sexo: 'M', pecas, pele: extra.skin || 'malebody02', cabelo, corCabelo: extra.hairColor || '#4a2e1a', seed: 1 };
  await carregar(ficha); const h = montarZumbi(ficha, scene, { zombie: false, hd: true, ...extra });
  // fino (EP61, "roupas de alta resolução"): 1024 com a trama do tecido em toda peça; gasto: sangue, rasgo e sujeira do jogo (peça presa no osso só suja: o UV dela não é o do corpo)
  const pano = p => { if (!fino && !gasto) return texturaHD(p.textura, p.item); const t = fino ? PZ.texture([[p.textura, p.tinta]], { size: 1024, hd: true }) : texturaHD(p.textura, p.item); t.anisotropy = 16;
    return gasto ? PZ.gasta(t, 1024, p.parada ? { sujeira: gasto.sujeira } : gasto, !p.parada) : t; };
  const tc = corpo(ficha, 1024, true, { gasto, fino }), mb = h.pz.meshes.body.material; tc.anisotropy = 16; mb.map = tc; mb.emissiveMap = tc; mb.needsUpdate = true;
  ficha.pecas.filter(p => p.tipo === 'malha' && !p.parada).forEach((p, i) => { if (h.pz.meshes['wear' + i]) veste(h.pz.meshes['wear' + i], pano(p)); });
  ficha.pecas.filter(p => p.parada).forEach((p, i) => { if (h.pz.meshes['parada' + i]) veste(h.pz.meshes['parada' + i], pano(p)); });
  return h;
}
