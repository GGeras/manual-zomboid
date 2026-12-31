// Recortes 3D da miniatura do longo "A saída para saquear": o personagem do canal (roupa do saque, mochila militar, pé de cabra)
// e zumbis do jogo. window.__foto(cfg) devolve a imagem e o alfa; a montagem é o arte.html.
import { THREE, PZ, pose, scene, hemi, sun, S, livre, camP, W, H, cv, renderer } from '../../engine.js';
import { sombras, umaLuz } from '../../cenarios.js';
import { criaLook } from '../../longo/look.js';
import { vestidoCom, zumbiDoTraje } from '../../extra/zumbis.js';
import { criaElenco } from '../../longo/dir.js';
import { rosto } from '../../expressoes.js';

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await PZ.addModelos((await import('../../assets/pz/armas_mao.js')).default);
await PZ.addClips('s_idlebat', 's_attackbat', 's_walk', 'z_walk', 'z_idle', 'z_lunge', 'z_bite');
S.g.visible = false;
const LOOK = criaLook({ THREE, renderer, scene, camera: camP, W, H, hemi, sun });
const ELENCO = await criaElenco({ PZ, scene, vestidoCom, sombras, umaLuz, usadas: ['saque'], monta: h => { const peca = PZ.propMesh('w_crowbar'); PZ.attach(h, 'Bip01_Prop1', peca); return { peca }; } });
const HEROI = ELENCO.saque.h;
const ZUMBIS = [];
for (const [traje, sexo, seed] of [['Police', 'M', 5], ['ConstructionWorker', 'M', 4], ['Farmer', 'F', 9], ['Nurse', 'F', 2]]) {
  const z = await zumbiDoTraje(traje, scene, { sexo, seed }); sombras(z.g); umaLuz(z.g); z.g.visible = false; ZUMBIS.push(z); }
const extras = [0, 1, 2].map(() => { const l = new THREE.DirectionalLight('#ffffff', 0); scene.add(l, l.target); return l; });
const V = (x, y, z) => new THREE.Vector3(x, y, z), CLARO = new THREE.Color();

window.__foto = async cfg => {
  HEROI.g.visible = false; ZUMBIS.forEach(z => { z.g.visible = false; });
  LOOK.luz(cfg.hora ?? 17, cfg.ceu || 'entardecer');
  if (cfg.ator) { const a = cfg.ator; HEROI.g.visible = true; ELENCO.saque.mao.peca.visible = true;
    pose(HEROI, { x: 0, z: 0, ry: a.ry || 0, clip: [a.clip, a.quadro || 0, false] }); PZ.apoiar(HEROI, 0); PZ.syncAll(); rosto(HEROI, a.expressao || 'neutro'); }
  (cfg.zumbis || []).forEach((q, i) => { const z = ZUMBIS[i]; z.g.visible = true; pose(z, { x: q.pos[0], z: q.pos[1], ry: q.ry || 0, clip: [q.clip || 'z_walk', q.quadro || 0, false] }); PZ.apoiar(z, 0); });
  if (cfg.zumbis) PZ.syncAll();
  // só o assunto no quadro: céu e o resto escondidos, senão o recorte sai opaco
  const meus = new Set([HEROI.g, ...ZUMBIS.map(z => z.g)]); for (const c of scene.children) if (!c.isLight && !meus.has(c)) c.visible = false; scene.background = null;
  const alvo = V(...cfg.cam.alvo); camP.clearViewOffset(); livre(V(...cfg.cam.olho), alvo, cfg.cam.fov || 35); LOOK.camera(camP, alvo, { dof: 0 });
  (cfg.luzes || []).forEach((q, i) => { const l = extras[i]; l.color.set(q.cor); l.intensity = q.int; l.position.copy(alvo).add(V(...q.de)); l.target.position.copy(alvo); l.target.updateMatrixWorld(); l.updateMatrixWorld(); });
  renderer.render(scene, camP);
  const img = cv.toDataURL('image/png');
  // alfa do recorte: a mesma cena crua sobre preto e sobre branco
  renderer.getClearColor(CLARO); const a0 = renderer.getClearAlpha();
  const tira = cor => { renderer.setRenderTarget(null); renderer.setClearColor(cor, 1); renderer.clear(); LOOK.original(scene, camP); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(cv, 0, 0); return x.getImageData(0, 0, W, H); };
  const pre = tira(0x000000), bra = tira(0xffffff); renderer.setClearColor(CLARO, a0);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), D = x.createImageData(W, H);
  for (let i = 0; i < D.data.length; i += 4) { const d = (bra.data[i] - pre.data[i] + bra.data[i + 1] - pre.data[i + 1] + bra.data[i + 2] - pre.data[i + 2]) / 3; D.data[i] = D.data[i + 1] = D.data[i + 2] = 255; D.data[i + 3] = Math.max(0, Math.min(255, 255 - d)); }
  x.putImageData(D, 0, 0);
  return { img, alfa: c.toDataURL('image/png') };
};
window.__pronto = true;
