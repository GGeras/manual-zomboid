// EP 50 — Couro no frio — cenas 3D (rascunho v1, 15/12/2026). Roteiro v3: roteiros/ep50-couro-frio.md.
// Lugar: pátio do couro do EP39 (fazenda + patioAbate, lugar travado: nada muda; sem neve, temperatura só na modal).
// Elenco: Suporte para Secagem de Couro crafted_05_74 (sprite do jogo, já no pátio; NÃO aprovado no catálogo, ok do Jose pendente),
// couro esticado crafted_05_132 (aprovado), couro na mão = malha do jogo leather_brown_medium (aprovado), PZ.SOBREVIVENTE sem mochila.
import { THREE, PZ, pose, S, light, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, patioAbate, tileLuz, camOn, clima, clarao } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const FZ = fazenda(-10, 75), PA = patioAbate(FZ), { C, W, JS, ST } = PA;
// couro esticado no suporte (mesmo método do EP39): some antes do gesto da frase 1
const PELE = C.obj('crafted_05_132', -3, JS.suporte, { w: .8, d: .8 });
const tinta = cor => PELE.traverse(o => { if (o.material && o.material.color) o.material.color.set(cor); });
const MOLHADO = '#8a7866';                     // tom úmido do EP39 (o couro não seca em nenhum take: nada muda nele)

// couro na mão: malha do jogo presa na mão direita (só na frase 1, antes de esticar)
let NAMAO = null;
window.__TILES.push((async () => { const IDX = (await import('./assets/pz/itens/_index.js')).default, n = 'leather_brown_medium';
  await PZ.addModelos((await import('./assets/pz/itens/' + IDX[n].cat + '.js')).default);
  if (!PZ.hasMesh(n)) return; NAMAO = PZ.attach(S, 'Bip01_Prop1', PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94 * .6)); NAMAO.visible = false; })());

// ---------- personagem: ao lado do suporte, sem caminhada ----------
const P = W(-2.25, 8.15), SUP = ST.suporte, PARA_SUP = face(P.x, P.z, SUP.x, SUP.z), CAMV = Math.PI / 4;
const ele = (f, ry, base = 's_idle', mix) => { pose(S, { x: P.x, z: P.z, ry, clip: [base, f * .8, true, undefined, mix] }); PZ.apoiar(S, 0);
  if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; if (NAMAO) NAMAO.visible = false; };
const RECUO = W(-1.75, 8.6);                   // 1 passo atrás (frase 2)
const umClip = (f, t, nome, ent = 6, sai = 10) => { const n = PZ.clipLen(nome) / .8; return t > 0 && t < n ? [nome, Math.min(t * .8, PZ.clipLen(nome) - 1), false, sm(clamp(Math.min(t / ent, (n - t) / sai))), 0] : undefined; };

// ---------- placa no mundo "MOLHADO" presa ao couro (frase 1; o couro existe no cenário → placa, não modal) ----------
const placa = (txt, cor) => { const cv = document.createElement('canvas'); cv.width = 420; cv.height = 120; const x = cv.getContext('2d');
  x.fillStyle = 'rgba(12,14,12,.88)'; x.strokeStyle = cor; x.lineWidth = 6; x.beginPath(); x.roundRect(6, 6, 408, 108, 22); x.fill(); x.stroke();
  x.font = "bold 60px 'Courier New', monospace"; x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 210, 64);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
  m.renderOrder = 5; m.visible = false; scene.add(m); return m; };
const PMOL = placa('MOLHADO', '#ffb020');
let HCAM = 6;
const mostra = (m, x, y, z, k, sai = 1) => { m.visible = k > 0 && sai > 0; if (!m.visible) return; const e = easeOut(clamp(k)); m.position.set(x, y + .2 * (1 - e), z);
  m.material.opacity = e * clamp(sai); const tam = .9 * HCAM / 8; m.scale.set(tam * e, tam * e * 120 / 420, 1); };

// ---------- câmera ----------
const SY = .45, cam = (c, p, lf, len, h0, h1) => { HCAM = lerp(h0, h1, sm(lf / Math.max(len, 1))); camOn(c, p.x, p.z, HCAM, SY); };
const entre = (...ps) => ({ x: ps.reduce((s, p) => s + p.x, 0) / ps.length, z: ps.reduce((s, p) => s + p.z, 0) / ps.length });
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };

const fora = () => { clima('', 0); clarao(0); light('day'); C.show(); tileLuz('#e6e9ee'); PELE.visible = true; tinta(MOLHADO); PMOL.visible = false; };
const DUO = entre(P, SUP);
const TOMADAS = [
  // 0 gancho: ao lado do suporte com o couro esticado, toca o couro (ainda úmido)
  (lf, f, len, c) => { ele(f, PARA_SUP, 's_idle', umClip(f, lf - 8, 's_making', 6, 10)); cam(c, DUO, lf, len, 6.2, 5.8); },
  // 1 couro na mão → estica no suporte (1 gesto); placa MOLHADO no couro em "molhado", sai em 6 quadros no fim da frase
  (lf, f, len, c) => { const kE = len * fr(1, 'vai molhado'); PELE.visible = lf > kE + 10;
    ele(f, PARA_SUP, 's_idle', umClip(f, lf - kE + 6, 's_making', 4, 8)); if (NAMAO) NAMAO.visible = lf <= kE + 10;
    { mostra(PMOL, SUP.x, .95, SUP.z, (lf - len * fr(1, 'molhado')) / 9, (len - lf) / 6); } cam(c, DUO, lf, len, 5.8, 5.6); },
  // 2 recua 1 passo; aproximação lenta no couro
  (lf, f, len, c) => { const k = clamp(lf / 16), p = { x: lerp(P.x, RECUO.x, sm(k)), z: lerp(P.z, RECUO.z, sm(k)) };
    pose(S, { x: p.x, z: p.z, ry: PARA_SUP, clip: ['s_idle', f * .8, true, undefined, k > 0 && k < 1 ? ['s_walkslow', f * .9, true, .5 * Math.sin(Math.PI * k), 0] : undefined] }); PZ.apoiar(S, 0);
    if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; if (NAMAO) NAMAO.visible = false;
    cam(c, entre(SUP, RECUO), lf, len, 6.4, 5.4); },
  // 3 mesma aproximação, mais perto; ele espera (parado, de frente para o couro)
  (lf, f, len, c) => { pose(S, { x: RECUO.x, z: RECUO.z, ry: PARA_SUP, clip: ['s_idle', f * .8, true] }); PZ.apoiar(S, 0); if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; if (NAMAO) NAMAO.visible = false;
    cam(c, entre(SUP, RECUO), lf, len, 5.4, 4.9); },
  // 4 plano fixo do couro: nada muda nele
  (lf, f, len, c) => { pose(S, { x: RECUO.x, z: RECUO.z, ry: PARA_SUP, clip: ['s_idle', f * .8, true] }); PZ.apoiar(S, 0); if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; if (NAMAO) NAMAO.visible = false;
    cam(c, entre(SUP, RECUO), lf, len, 4.9, 4.9); },
  // 5 olha para a câmera e aponta o couro (sem clipe de apontar no jogo: só o giro para a câmera)
  (lf, f, len, c) => { const k = clamp(lf / 14); pose(S, { x: RECUO.x, z: RECUO.z, ry: lerp(PARA_SUP, CAMV, sm(k)), clip: ['s_idle', f * .8, true] }); PZ.apoiar(S, 0);
    if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; if (NAMAO) NAMAO.visible = false; cam(c, entre(SUP, RECUO), lf, len, 5.6, 5.4); },
  // 6 fecho: de frente, couro ao fundo, joinha do jogo
  (lf, f, len, c) => { pose(S, { x: RECUO.x, z: RECUO.z, ry: CAMV, clip: ['s_idle', f * .8, true, undefined, umClip(f, lf - 16, 's_thumbsup')] }); PZ.apoiar(S, 0);
    if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false; if (NAMAO) NAMAO.visible = false; cam(c, entre(SUP, RECUO, RECUO), lf, len, 5.6, 5.4); },
];
window.__OBJ50 = { PELE, SUP, P, RECUO, PMOL };
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(); fn(lf, f, len, c); pesAcimaModais(); }));
