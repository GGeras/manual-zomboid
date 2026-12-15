// Teste visual dos efeitos do jogo (extra/fx.js). Uso (de projeto/):
//   node pipeline/shot.mjs "teste_fx.html?cena=pistola&f=0" out/fx_pistola.png 432 768
//   cena = pistola | escopeta (clarão do jogo na arma do jogo + traçante do calibre) | gibs (golpe no zumbi) | malhas (as 16 malhas x texturas)
//   f = quadro (30 fps) desde o disparo/golpe; luz = dark | day; zoom = 1 aproxima da arma; todos = 1 (gibs: mostra também os invisíveis do jogo)
import { setCam, frame, draw, pose, light, S, Z, PZ, scene, THREE } from './engine.js';
import * as FX from './extra/fx.js';
const q = new URLSearchParams(location.search), cena = q.get('cena') || 'pistola', f = +(q.get('f') || 0), RY = +(q.get('ry') || .6);
await PZ.ready; await FX.pronto();
const so = h => { S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.gun) S.gun.visible = false; };
let passo = () => {};
if (cena === 'pistola' || cena === 'escopeta') {
  const item = q.get('arma') || (cena === 'pistola' ? 'Pistol' : 'Shotgun'), clip = q.get('clip') || (cena === 'pistola' ? 's_shoothg' : 's_idlesneak_shotgun');
  if (!PZ.CLIPS.includes(clip)) await PZ.addClips(clip);
  const arma = FX.armaNaMao(S, item), c = arma.userData.fx.clarao; let t = null;
  passo = () => { light(q.get('luz') || 'dark'); Z.forEach(z => z.g.visible = false);
    pose(S, { x: 0, z: 0, ry: RY, clip: [clip, cena === 'pistola' ? f : 0, false] }); so(); PZ.apoiar(S, 0); PZ.sync(S);
    FX.disparo(arma, f, { tiro: +(q.get('tiro') || 0), luz: 1 });
    if (!t) { const de = FX.bocaNoMundo(c), dir = FX.direcaoNoMundo(c); t = FX.tracante(item, de, de.clone().addScaledVector(dir, +(q.get('alcance') || 8))); scene.add(t.g); }
    const v = FX.bocaNoMundo(c);
    if (q.get('zoom')) setCam(v.x, v.z, 1.6, v.y, { still: true }); else setCam(.6, .6, 4.2, 1.0, { still: true });
    t.atualizar(f); };
} else if (cena === 'gibs') {
  const p = FX.gibs({ x: 0, z: 0 }, { dir: [Math.sin(RY + Math.PI), Math.cos(RY + Math.PI)], seed: +(q.get('seed') || 3), nivel: +(q.get('nivel') || 3), todos: !!q.get('todos'), tipo: q.get('tipo') || 'A', escala: +(q.get('escala') || 1) }); scene.add(p.g);
  console.log('gibs visíveis:', p.n, 'de', p.tentativas, 'tentativas');
  passo = () => { light(q.get('luz') || 'day'); S.g.visible = false; Z.forEach((z, i) => z.g.visible = i === 0); pose(Z[0], { x: 0, z: 0, ry: RY, ph: 0, amp: 0, flinch: f % 30 });
    p.atualizar(f); setCam(-.4, -.6, q.get('zoom') ? 2.6 : 4.2, 1.0, { still: true }); };
} else if (cena === 'malhas') {   // as 16 malhas do jogo lado a lado, cada uma com uma das 6 texturas (fundo escuro para ver o alfa)
  const ks = Object.keys(FX.DADOS.clarao).filter((k, i, a) => a.findIndex(x => FX.DADOS.clarao[x].malha === FX.DADOS.clarao[k].malha) === i);
  const extras = PZ.MODELS.mesh, todas = Object.keys(extras).filter(k => k.startsWith('fx_muzzle_flash_')).sort(), G = new THREE.Group(); scene.add(G);
  todas.forEach((m, i) => { const chave = Object.keys(FX.DADOS.clarao).find(k => FX.DADOS.clarao[k].malha === m) || null; let c;
    if (chave) c = FX.claraoDoJogo(chave, { textura: 'fx_muzzle_flash_0' + (i % 6) });
    else { FX.DADOS.clarao['_' + m] = { malha: m, escala: 1 }; c = FX.claraoDoJogo('_' + m, { textura: 'fx_muzzle_flash_0' + (i % 6) }); }
    c.rotation.set(-Math.PI / 2, 0, 0); c.scale.setScalar(1.94); c.position.set((i % 4 - 1.5) * 1.1, 3.4 - Math.floor(i / 4) * 2.1 - 1.4, 0); G.add(c); });
  passo = () => { light('dark'); S.g.visible = false; Z.forEach(z => z.g.visible = false); G.rotation.y = RY; setCam(0, 0, 9, .1, { still: true }); };
}
function render() { frame(f); passo(); draw(); }
window.__duration = 1; window.__seek = () => render();
render(); window.__done = true; window.__pronto();
