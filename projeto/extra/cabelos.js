// cabelos.js — cabelos e barbas do jogo que não estão em models.js (lote assets/pz/itens/Cabelo.js, gerado por pipeline/pz/add_cabelos.py).
// Índice (assets/pz/cabelos.js): estilo do jogo (hairStyles.xml / beardStyles.xml) -> malha, textura, sexo e nome PT-BR (IG_UI.json).
// Uso:
//   import { prepararCabelos, cabelo, barba, tingir } from './extra/cabelos.js';
//   await prepararCabelos();                                             // carrega o lote (1 MB) uma vez
//   const h = PZ.humanPZ({ sex: 'M', ..., ...cabelo('M', 'FabianCurly', '#2a2a22'), ...barba('Long') }, scene);
//   tingir(h);                                                           // só enquanto o pz.js não lê o.hairTex (ver integração)
import * as PZ from '../pz.js';
import INDICE from '../assets/pz/cabelos.js';
export const CABELOS = INDICE.estilos, BARBAS = INDICE.barbas, MALHAS = INDICE.malhas;
let _p = null;
export function prepararCabelos() { return _p || (_p = import('../assets/pz/itens/Cabelo.js').then(m => PZ.addModelos(m.default))); }
const achar = (T, n) => T[n] || T[Object.keys(T).find(k => k.toLowerCase() === String(n).toLowerCase())];
// opções do humanPZ para um estilo do jogo: { hair, hairTex, hairColor }. Estilo sem malha (Bald) = sem cabelo.
export function cabelo(sex, estilo, cor) { const e = achar(CABELOS[sex], estilo); if (!e) throw new Error('cabelos: estilo ausente: ' + sex + ' ' + estilo);
  return e.malha ? { hair: e.hair, hairTex: e.tex, ...(cor ? { hairColor: cor } : {}) } : { hair: null }; }
export function barba(estilo, cor) { const e = achar(BARBAS, estilo); if (!e) throw new Error('cabelos: barba ausente: ' + estilo);
  return { beard: e.hair, beardTex: e.tex, ...(cor ? { beardColor: cor } : {}) }; }
// textura do estilo (cacheado, tranças) na malha já montada: o humanPZ de hoje pinta todo cabelo com f_hair_white
export function tingir(h) { const o = h.o, m = h.pz.meshes;
  for (const [k, t, c] of [['hair', o.hairTex, o.hairColor || '#4a2e1a'], ['beard', o.beardTex, o.beardColor || o.hairColor || '#4a2e1a']]) {
    for (const key of Object.keys(m)) if ((key === k || key.startsWith(k + '_')) && t && t !== 'f_hair_white') { const map = PZ.tex(t, c, undefined, !!o.hd); m[key].material.map = map; m[key].material.emissiveMap = map; m[key].material.needsUpdate = true; } }
  return h; }
// lista para o catálogo: [{ chave, sexo, tipo, estilos, nome, tex }] de todas as malhas do lote
export function lista() { const nome = {}, tx = {};
  for (const s of ['M', 'F']) for (const [n, e] of Object.entries(CABELOS[s])) if (e.malha) { nome[e.malha] = nome[e.malha] || e.nome || n; tx[e.malha] = e.tex; }
  for (const [n, e] of Object.entries(BARBAS)) if (e.malha) { nome[e.malha] = e.nome || n; tx[e.malha] = e.tex; }
  return Object.entries(MALHAS).filter(([, m]) => m.lote === 'Cabelo').map(([k, m]) => ({ chave: k, sexo: m.sexo, tipo: m.tipo, estilos: m.estilos, nome: nome[k] || null, tex: tx[k] || 'f_hair_white' })); }
