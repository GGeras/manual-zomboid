// marcas.js — ferimento, curativo, sangue, sujeira e dano de zumbi (ZedDmg) do JOGO pintados no personagem ou zumbi do PZ (regra 14).
// Texturas e malha originais (pipeline/pz/add_marcas.py -> assets/pz/marcas/<grupo>.js + _index.js); nada é desenhado aqui.
// Como o jogo monta (media/lua/shared/NPCs/BodyLocations.lua, "declared in render-order"): Bandage e Wound vêm ANTES das roupas (ficam na pele,
// a roupa pintada cobre) e ZedDmg vem por último (por cima da roupa pintada). Sangue e sujeira: BloodOverlay/GrimeOverlay recortado pela
// máscara da parte do corpo, com a conta do shader do jogo (media/shaders/overlayMask.frag), no corpo e nas roupas de malha.
// Não mexe no pz.js: refaz a textura do corpo com PZ.texture (pele + marcas + roupas pintadas + máscaras) e troca o mapa do material.
//
// Uso:
//   import { aplicarMarca, tirarMarca, limparMarcas, carregarMarcas, marcar, indiceMarcas } from './extra/marcas.js';
//   await aplicarMarca(h, 'ferimento.mordida_antebraco_e');          // h = PZ.humanPZ(...) / PZ.zumbiPZ(...) / S / Z[i]
//   await aplicarMarca(h, 'curativo.antebraco_e_sangue');            // curativo com sangue (Bandage_*_Blood)
//   await aplicarMarca(h, 'sangue.torax', { nivel: 1 });             // nivel 0..1,6 = "intensity" do shader do jogo
//   await aplicarMarca(z, 'zeddmg.belly_bullet', { variante: 1 });   // item com várias texturas: o jogo sorteia; aqui escolhe (padrão 0)
//   await aplicarMarca(h, 'Wound_LForearm_Bite_Male');               // o nome do clothingItem do jogo também vale (ALIAS)
//   tirarMarca(h, id); limparMarcas(h);
// Em episódio (quadro a quadro, sem await): await carregarMarcas() uma vez no início e depois marcar(h, id, opt) / tirarMarca(h, id).
// opt: { nivel, variante, tom: 0..1 (escurece o sangue/sujeira; 1 = cor do shader do jogo, que na cena clara do canal sai vermelho vivo),
//         sobre: true (ferimento/curativo por cima da roupa pintada, fora do padrão do jogo), roupa: false (sangue/sujeira só no corpo) }
// Limite (igual ao jogo): roupa de MALHA (jaqueta, moletom) cobre o que está embaixo; o corpo sob ela já vem recortado (o.masks).
import * as THREE from '../runtime/hero3d/vendor/three.module.js';
import * as PZ from '../pz.js';

export const GRUPOS = ['ferimento', 'curativo', 'zeddmg', 'sangue', 'mascara'];
let IDX = null, ALIAS = {}; const _lote = {}, MESH = {};
export async function indiceMarcas() { if (!IDX) { const m = await import('../assets/pz/marcas/_index.js'); IDX = m.default; ALIAS = m.ALIAS || {}; } return IDX; }
// carrega os lotes (todos, ou só os grupos pedidos) e deixa as texturas prontas no PZ (PZ.img / PZ.texture)
export async function carregarMarcas(...grupos) { await indiceMarcas(); await PZ.ready;
  await Promise.all((grupos.flat().length ? grupos.flat() : GRUPOS).map(g => _lote[g] || (_lote[g] = import('../assets/pz/marcas/' + g + '.js').then(async m => {
    Object.assign(MESH, m.default.mesh); await PZ.addModelos({ mesh: {}, tex: m.default.tex }); })))); return IDX; }
const resolve = id => { const k = IDX[id] ? id : ALIAS[id]; if (!k || !IDX[k]) throw new Error('marcas: id desconhecido: ' + id); return k; };

// ---- sangue e sujeira: conta do overlayMask.frag do jogo (DIFFUSE = BloodOverlay, MASK = BloodMask<parte>, intensity, bloodDark = .73) ----
const N = 256, _px = {};
const pixels = k => { if (_px[k]) return _px[k]; const im = PZ.img(k); if (!im) throw new Error('marcas: textura não carregada: ' + k);
  const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, N, N); return _px[k] = x.getImageData(0, 0, N, N).data; };
const _ov = {};
function overlay(e, nivel, tom = 1) { const k = e.sobrepor + '|' + e.mascara + '|' + nivel + '|' + tom; if (_ov[k]) return _ov[k];
  const D = pixels(e.sobrepor), M = pixels(e.mascara), c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), I = x.createImageData(N, N), d = I.data;
  const intens = Math.min(1, Math.max(0, nivel)), i2 = Math.min(.6, Math.max(0, nivel - 1)), sangue = e.tipo === 'sangue';
  for (let i = 0; i < N * N * 4; i += 4) { const a = 1 - (1 - D[i + 3] / 255) ** 3, m = 1 - (1 - M[i + 3] / 255) ** 3;
    let fa = Math.min(1, a * m + m * i2); fa = intens > 0 ? Math.min(1, Math.max(0, fa - (1 - intens)) / intens) : 0; if (!fa) continue;
    d[i] = (sangue ? .73 * 255 : D[i]) * tom; d[i + 1] = D[i + 1] * tom; d[i + 2] = D[i + 2] * tom; d[i + 3] = fa * 255; }   // col.r = bloodDark só no sangue; a sujeira fica com a cor do GrimeOverlay
  x.putImageData(I, 0, 0); return _ov[k] = c; }

const copia = (map, c) => { const t = new THREE.CanvasTexture(c); t.flipY = map.flipY; t.colorSpace = map.colorSpace; t.wrapS = map.wrapS; t.wrapT = map.wrapT;
  t.magFilter = map.magFilter; t.minFilter = map.minFilter; t.anisotropy = map.anisotropy; return t; };
const poeMapa = (mat, t) => { mat.map = t; if (mat.emissiveMap) mat.emissiveMap = t; mat.needsUpdate = true; };

// refaz as texturas do personagem com as marcas atuais (h.marcas)
function repintar(h) { const o = h.o, P = h.pz, sx = P.sex === 'F' ? 'F' : 'M', L = [...h.marcas.values()], hd = !!o.hd;
  const tx = m => { const v = m.e.tex[sx] || m.e.tex.M; return v[Math.min(v.length - 1, m.opt.variante | 0)]; };
  const pele = L.filter(m => m.e.tex && !m.e.malha), sob = pele.filter(m => !(m.opt.sobre ?? m.e.camada === 'sobre')), sobre = pele.filter(m => !sob.includes(m));
  const manchas = L.filter(m => m.e.sobrepor && m.e.alvo !== 'arma'), recorte = L.filter(m => m.e.camada === 'recorte');
  // corpo: pele -> ferimento/curativo -> roupas pintadas -> ZedDmg -> sangue/sujeira -> recortes (o.masks + mascara.*)
  const body = P.meshes.body, mat = body.material; if (!body.userData.marcaMap0) body.userData.marcaMap0 = mat.map;
  if (mat.map !== body.userData.marcaMap0) mat.map.dispose();
  if (!L.length) poeMapa(mat, body.userData.marcaMap0);
  else { const t = PZ.texture([o.skin, ...sob.map(tx), ...(o.layers || []), ...sobre.map(tx)], { masks: [...(o.masks || []), ...recorte.map(m => m.e.mascara)], blood: o.blood, seed: o.seed, size: hd ? 1024 : 256, hd });
    if (manchas.length) { const c = t.image, x = c.getContext('2d'); x.imageSmoothingEnabled = hd; x.globalCompositeOperation = 'source-atop';
      manchas.forEach(m => x.drawImage(overlay(m.e, m.opt.nivel ?? 1, m.opt.tom ?? 1), 0, 0, c.width, c.height)); x.globalCompositeOperation = 'source-over'; t.needsUpdate = true; }
    poeMapa(mat, t); }
  // roupas de malha (o.wear, PZ.vestir): mesmo mapa de UV do corpo no jogo -> o sangue/sujeira da parte cai no lugar certo da peça
  const naRoupa = manchas.filter(m => m.opt.roupa !== false), feitos = new Set();
  for (const [k, me] of Object.entries(P.meshes)) { if (!/^wear/.test(k) || feitos.has(me.material)) continue; const m2 = me.material; feitos.add(m2);
    if (!m2.userData.marcaMap0) { if (!naRoupa.length) continue; m2.userData.marcaMap0 = m2.map; }
    const m0 = m2.userData.marcaMap0; if (m2.map !== m0) m2.map.dispose();
    if (!naRoupa.length || !m0 || !m0.image) { poeMapa(m2, m0); continue; }
    const c = document.createElement('canvas'); c.width = m0.image.width; c.height = m0.image.height; const x = c.getContext('2d'); x.imageSmoothingEnabled = hd; x.drawImage(m0.image, 0, 0);
    x.globalCompositeOperation = 'source-atop'; naRoupa.forEach(m => x.drawImage(overlay(m.e, m.opt.nivel ?? 1, m.opt.tom ?? 1), 0, 0, c.width, c.height)); poeMapa(m2, copia(m0, c)); }
  // curativo da cabeça: malha estática do jogo no osso (m_AttachBone), como o chapéu do humanPZ
  const cab = L.find(m => m.e.malha), at = h._marcaMalha;
  if (at && (!cab || at.userData.id !== cab.id)) { at.parent.remove(at); at.geometry.dispose(); at.material.dispose(); h._marcaMalha = null; delete P.meshes.marca_cabeca; }
  if (cab && !h._marcaMalha) { const d = MESH[cab.e.malha[sx] || cab.e.malha.M], g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(d.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(d.uv, 2)); g.setIndex(d.idx);
    if (d.nrm) g.setAttribute('normal', new THREE.Float32BufferAttribute(d.nrm, 3)); else g.computeVertexNormals();
    const map = PZ.tex(tx(cab), undefined, undefined, hd), me = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map, alphaTest: .3, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: .2 }));
    if (d.frame) me.applyMatrix4(new THREE.Matrix4().fromArray(d.frame)); me.castShadow = true; me.userData.id = cab.id; P.bones[cab.e.osso || 'Bip01_Head'].add(me); h._marcaMalha = P.meshes.marca_cabeca = me; }
  return h; }

// sem await: exige carregarMarcas() antes. Devolve h.
export function marcar(h, id, opt = {}) { if (!IDX) throw new Error('marcas: chame await carregarMarcas() antes de marcar()'); if (!h || !h.pz) throw new Error('marcas: precisa de um personagem do PZ (humanPZ/zumbiPZ)');
  const k = resolve(id), e = IDX[k]; if (e.alvo === 'arma') throw new Error('marcas: ' + k + ' é textura de arma (BloodOverlayWeapon), não vai no corpo');
  if (!h.marcas) h.marcas = new Map();
  if (e.malha) for (const [k2, m] of h.marcas) if (m.e.malha && k2 !== k) h.marcas.delete(k2);   // um curativo de cabeça por vez
  h.marcas.delete(k); h.marcas.set(k, { id: k, e, opt }); return repintar(h); }
export async function aplicarMarca(h, id, opt = {}) { await indiceMarcas(); const e = IDX[resolve(id)]; await carregarMarcas(e.g); return marcar(h, id, opt); }
export function tirarMarca(h, id) { if (h.marcas && h.marcas.delete(resolve(id))) repintar(h); return h; }
// sangue na ARMA (sangue.arma = BloodOverlayWeapon): o jogo pinta por cima da textura do item na mão (EquippedTextureCreator.updateTexture ->
// ItemSmartTexture.setBlood(BloodOverlayWeapon, BloodOverlayWeaponMask, bloodLevel)), com a mesma conta do overlayMask.frag.
// me = malha da arma (PZ.propMesh); troca só o material dela (cópia), não o das outras malhas com a mesma textura. Precisa de await carregarMarcas('sangue').
export function marcarArma(me, id = 'sangue.arma', opt = {}) { if (!IDX) throw new Error('marcas: chame await carregarMarcas() antes de marcarArma()');
  const k = resolve(id), e = IDX[k]; if (e.alvo !== 'arma') throw new Error('marcas: ' + k + ' não é textura de arma');
  if (!me.userData.marcaMat0) { me.userData.marcaMat0 = me.material; me.material = me.material.clone(); }
  const base = me.userData.marcaMat0.map, im = base.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.drawImage(overlay(e, opt.nivel ?? 1, opt.tom ?? 1), 0, 0, c.width, c.height);
  if (me.material.map !== base) me.material.map.dispose(); poeMapa(me.material, copia(base, c)); return me; }
export function limparMarcas(h) { if (h.marcas && h.marcas.size) { h.marcas.clear(); repintar(h); } return h; }
export const marcasDe = h => h.marcas ? [...h.marcas.keys()] : [];
