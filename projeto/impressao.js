// IMPRESSÃO DIGITAL DO QUADRO (Bruno, 22/12: "precisar renderizar o vídeo inteiro mesmo quando era ajustado apenas uma parte").
// Um número por quadro com TUDO que decide a imagem: câmera, luzes, posição/material/geometria/textura de cada objeto à vista, ossos, uniforms dos
// shaders e o HTML (títulos, modais). Quadro com o mesmo número = mesma imagem, venha a mudança do episódio, do kit ou do motor.
// Serve a qualquer página em three.js (dicas, curta 3D, Minecraft): cria(THREE, cena, [câmeras]) devolve a função que dá o número do quadro.
// Usa: sons_cena.mjs (calcula na mesma passada dos sons, sem desenhar) → out/Video NN/impressao.json → render_par.py (só refaz a tomada que mudou) e
// revisar.py (só remede a tomada que mudou). O render_par.py ainda confere 1 quadro de cada tomada reaproveitada (prova).
const H0 = 2166136261, mx = (h, n) => Math.imul(h ^ n, 16777619) >>> 0, mf = (h, v) => mx(h, Math.round((Number.isFinite(v) ? v : 0) * 2000) | 0);
const ms = (h, s) => { for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const GEO = new WeakMap(), TEX = new WeakMap(), UNI = new WeakMap();
const amostraArr = (h, a) => { h = mx(h, a.length); const p = Math.max(1, Math.floor(a.length / 97)); for (let i = 0; i < a.length; i += p) h = mf(h, a[i]); return h; };
const geo = g => { const v = Object.values(g.attributes).reduce((a, x) => a + (x.version || 0), (g.index && g.index.version) || 0), c = GEO.get(g); if (c && c.v === v) return c.h;
  let h = H0; for (const n in g.attributes) { h = ms(h, n); h = amostraArr(h, g.attributes[n].array); } if (g.index) h = amostraArr(h, g.index.array); GEO.set(g, { v, h }); return h; };
// canvas que muda a todo quadro (o rosto) é lido só na região pequena que muda: amostra 24 × 24 do canvas inteiro
const cvp = document.createElement('canvas'); cvp.width = cvp.height = 24; const cxp = cvp.getContext('2d', { willReadFrequently: true });
const SRC = new Set(); export const arquivos = () => [...SRC, ...[...document.images].map(i => i.currentSrc || i.src).filter(u => u && !u.startsWith('data:'))];
const tex = t => { if (!t) return 0; const c = TEX.get(t); if (c && c.v === t.version) return c.h; const im = t.image; let h = mx(H0, (im && im.width) || 0);
  if (im) { if (im.data) h = amostraArr(h, im.data); else if (im.getContext || typeof im.src === 'string') { if (im.src && im.src.length <= 400) SRC.add(im.src); if (im.src) h = ms(h, im.src.length > 400 ? im.src.length + im.src.slice(-300) : im.src.split('?')[0]); else { try { cxp.clearRect(0, 0, 24, 24); cxp.drawImage(im, 0, 0, 24, 24); const d = cxp.getImageData(0, 0, 24, 24).data; for (let i = 0; i < d.length; i += 4) h = mx(h, (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]); } catch (e) { h = mx(h, 7); } } } }
  h = mf(h, t.offset.x); h = mf(h, t.offset.y); h = mf(h, t.repeat.x); h = mf(h, t.repeat.y); TEX.set(t, { v: t.version, h }); return h; };
const val = (h, v) => { if (v == null) return mx(h, 3); if (typeof v === 'number') return mf(h, v); if (typeof v === 'boolean') return mx(h, v ? 1 : 0); if (v.isTexture) return mx(h, tex(v)); if (v.isColor) return mf(mf(mf(h, v.r), v.g), v.b);
  if (v.elements) { for (const e of v.elements) h = mf(h, e); return h; } if (Array.isArray(v) || ArrayBuffer.isView(v)) { for (let i = 0; i < Math.min(v.length, 64); i++) h = val(h, v[i]); return h; }
  if (typeof v === 'object') { for (const k of ['x', 'y', 'z', 'w']) if (typeof v[k] === 'number') h = mf(h, v[k]); } return h; };
// uniforms próprios (luzmapa.js, tomada.js) entram pelo onBeforeCompile: chama uma vez com um shader de mentira só para achar os objetos
const uniDe = m => { let c = UNI.get(m); if (c) return c; const sh = { uniforms: {}, vertexShader: '', fragmentShader: '' }; let txt = ''; try { if (Object.prototype.hasOwnProperty.call(m, 'onBeforeCompile')) { txt = m.onBeforeCompile.toString(); m.onBeforeCompile(sh, {}); } } catch (e) { }
  c = { u: { ...sh.uniforms, ...(m.uniforms || {}) }, h: ms(ms(H0, txt), (m.vertexShader || '') + (m.fragmentShader || '')) }; UNI.set(m, c); return c; };
const MP = ['opacity', 'transparent', 'visible', 'alphaTest', 'side', 'depthTest', 'depthWrite', 'emissiveIntensity', 'blending', 'color', 'emissive', 'map', 'emissiveMap', 'alphaMap'];
const mat = (h, m) => { for (const p of MP) if (m[p] !== undefined) h = val(h, m[p]); const c = uniDe(m); h = mx(h, c.h); for (const k in c.u) h = val(h, c.u[k] && c.u[k].value); return h; };
// HTML à vista: elemento escondido (seta desligada, modal fora de cena) guarda restos de quadros anteriores que não aparecem na imagem
const dom = (h, e) => { if (e.nodeType === 3) return ms(h, e.data); if (e.nodeType !== 1 || e.tagName === 'SCRIPT' || e.tagName === 'STYLE') return h; const st = e.style; if (st && (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0')) return mx(h, 11);
  h = ms(h, e.tagName); for (const a of e.attributes) h = ms(ms(h, a.name), a.value.length > 2000 ? a.value.length + a.value.slice(-300) : a.value); for (const c of e.childNodes) h = dom(h, c); return mx(h, 13); };
export function cria(THREE, scene, cams) {
  let CH = null; const shaders = () => CH ??= Object.values(THREE.ShaderChunk).reduce((h, s) => ms(h, s), H0);   // o kit troca trechos do shader do three
  return () => { let h = shaders(); scene.updateMatrixWorld(true);
  for (const c of cams) if (c) { c.updateMatrixWorld(); h = val(h, c.matrixWorld); h = val(h, c.projectionMatrix); }
  h = val(h, scene.background); if (scene.fog) for (const k of ['near', 'far', 'density', 'color']) h = val(h, scene.fog[k]);
  // soma (não encadeia): a ordem de criação dos objetos não muda a imagem
  let s = 0; const anda = (o) => { if (!o.visible) return; let q = val(H0, o.matrixWorld);
    if (o.isLight) { q = val(val(val(val(q, o.intensity), o.color), o.groundColor), o.distance); if (o.target) q = val(q, o.target.matrixWorld); }
    else if (o.geometry && o.material) { q = mx(mx(q, geo(o.geometry)), o.renderOrder | 0); q = mx(q, (o.castShadow ? 1 : 0) | (o.receiveShadow ? 2 : 0)); for (const m of [].concat(o.material)) if (m) q = mat(q, m);
      if (o.isInstancedMesh) { q = mx(q, o.count); q = amostraArr(q, o.instanceMatrix.array); if (o.instanceColor) q = amostraArr(q, o.instanceColor.array); }
      if (o.isSkinnedMesh) for (const b of o.skeleton.bones) q = val(q, b.matrixWorld); }
    s = (s + q) >>> 0; for (const c of o.children) anda(c); };
  anda(scene); h = mx(h, s);
  for (const e of document.body.children) h = dom(h, e);
  return h.toString(36); }; }
