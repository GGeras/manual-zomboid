// EP 47 — Corte Ruim — cenas 3D (rascunho v4, 14/12/2026). Roteiro v2: roteiros/ep47-corte-ruim.md (qual animal treina Abate mais rápido).
// Lugar: pátio do couro/abate do EP39 (patioAbate em cenarios.js; lugar fixo de esquartejar, nicho "Abate e esquartejar").
// Elenco do catálogo, malha + textura + clipe do jogo: vaca no gancho (cow_onhook) e, no estrado, do maior para o menor (*_dead, pose final):
// touro, cervo, porco, bezerro, ovelha, galinha, coelho. Bife = malha do jogo (objeto.steak). Faca de Caça presa à mão (w_knife).
import { THREE, PZ, pose, S, Z, light, scene, puff, prop, U } from './engine.js';
import { run } from './ep3d.js';
import { fazenda, patioAbate, tileLuz, camOn, clima, clarao } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

await prepararAbertura(); window.EP.abertura = aberturaFogueira;
const FZ = fazenda(-10, 75), PA = patioAbate(FZ), { C, W } = PA;

// ---------- elenco (escalas do catálogo: catalogo.js BICHO/NOVOS) ----------
const bicho = (key, k, raca) => { const g = PZ.animalPZ(key, 1.94 * k, raca); prop(g); return g; };   // no mundo (as posições do pátio são do mundo, como no EP39)
const VACA = bicho('A_cow', .74); PA.pendura(VACA);
// fila no estrado, na frente da linha de trabalho (i −1,5), do maior para o menor; cada um deitado na pose final do *_dead do jogo
// v4b: dois touros (mesma espécie, tamanhos do jogo 1,1 e 0,9) lado a lado para a fala do tamanho; galinha e coelho no fim
const FILA = [
  ['touro', 'A_bull', .74 * 1.1, 'cow_dead', 2.5, 25],
  ['touro2', 'A_bull', .74 * .9, 'cow_dead', 4.2, 25],
  ['cervo', 'A_deer', .65, 'deer_dead', 5.8, 25],
  ['bezerro', 'A_calf', .74, 'calf_dead', 7.1, 18],
  ['porco', 'A_pig', .5, 'pig_dead', 8.2, 18],
  ['ovelha', 'A_sheep', .82, 'sheep_dead', 9.2, 10],
  ['galinha', 'A_hen', 1, 'hen_dead', 10.0, 7],
  ['coelho', 'A_rabbit', .74, 'rabbit_dead', 10.6, 7]].map(([nome, key, k, clip, j, xp]) => {
    const g = bicho(key, k), p = W(-1.45, j); PA.assenta(g, p, 1.1, clip, .04); const bb = new THREE.Box3().setFromObject(g, true), c = bb.getCenter(new THREE.Vector3());
    return { nome, g, p: { x: c.x, z: c.z }, topo: bb.max.y, xp }; });
// faixa da fila limpa: sem arbusto, flor ou capim alto na frente dos animais (o resto do lugar fica igual)
{ const P0 = W(-2, 1.5), P1 = W(1.2, 11.6), x0 = Math.min(P0.x, P1.x), x1 = Math.max(P0.x, P1.x), z0 = Math.min(P0.z, P1.z), z1 = Math.max(P0.z, P1.z), v = new THREE.Vector3(), bx = new THREE.Box3(), sz = new THREE.Vector3();
  C.G.traverse(o => { if (o === C.G || !(o.isMesh || o.isSprite)) return; const t = (o.userData && o.userData.tile) || ''; if (!/^(vegetation|e_|f_|d_plants|blends_grass)/.test(t)) return;
    bx.setFromObject(o); if (bx.isEmpty()) return; bx.getSize(sz); if (sz.x > 3.5 || sz.z > 3.5) return; o.getWorldPosition(v); if (v.x > x0 && v.x < x1 && v.z > z0 && v.z < z1) o.visible = false; }); }
const A = Object.fromEntries(FILA.map(a => [a.nome, a]));
window.__OBJ47 = { VACA, A };

// ---------- placas de XP no mundo (canvas do jogo-estilo do canal), uma por animal ----------
const COR = { 25: '#8fe04a', 18: '#ffb020', 10: '#ffb020', 7: '#e0263f' };
const placa = (txt, cor) => { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 120; const x = cv.getContext('2d');
  x.fillStyle = 'rgba(12,14,12,.88)'; x.strokeStyle = cor; x.lineWidth = 6; x.beginPath(); x.roundRect(6, 6, 308, 108, 22); x.fill(); x.stroke();
  x.font = "bold 64px 'Courier New', monospace"; x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 160, 64);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  m.renderOrder = 5; m.visible = false; scene.add(m); return m; };
FILA.forEach(a => { a.placa = placa(a.xp + ' XP', COR[a.xp]); });
const PMAIOR = placa('MAIOR', COR[25]), PMENOR = placa('MENOR', COR[10]);
const PV = placa('25 XP', COR[25]), _w = new THREE.Vector3();
// k 0..1 = entrada (sobe e cresce); some quando k <= 0
const mostraPlaca = (m, x, y, z, k, tam = .8 * HCAM / 8) => { m.visible = k > 0; if (k <= 0) return; const e = easeOut(clamp(k)); _w.set(x, y + .25 * (1 - e), z); m.position.copy(_w);
  m.material.opacity = e; m.scale.set(tam * e * (1 + .25 * Math.sin(clamp(k) * Math.PI)), tam * e * (1 + .25 * Math.sin(clamp(k) * Math.PI)) * 120 / 320, 1); };
const placaDe = (a, k) => mostraPlaca(a.placa, a.p.x, a.topo + .3 + .06 * HCAM, a.p.z, k);
const placaVaca = k => { const b = new THREE.Box3().setFromObject(VACA, true), c = b.getCenter(new THREE.Vector3()); mostraPlaca(PV, c.x + .35, b.max.y - .7, c.z + .35, k); };
const placaEm = (m, a, k) => mostraPlaca(m, a.p.x, a.topo + .45, a.p.z, k);

// ---------- bifes do jogo na mesa 1 (aparecem um a um na fala da vaca) ----------
const BIFES = []; let FRANGO = null;
window.__TILES.push((async () => { await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default);
  for (let n = 0; n < 10; n++) { const it = PZ.itemModel('steak', (PZ.MODELS.mesh.steak || {}).tex || 'steak', 1.94), g = new THREE.Group(); g.add(it); g.rotation.y = n * 1.7;
    const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; const me = PA.MESAS[0], a = n % 5, b = Math.floor(n / 5);
    g.position.set(PA.IM + .01 + (a - 2) * .09 + b * .05, me.userData.h * .95 + .03 * b, PA.JM[0] + .05 + (b - .5) * .2 + (a - 2) * .05); g.visible = false; C.G.add(g); BIFES.push(g); }
  if (PZ.hasMesh('chickenwhole')) { const it = PZ.itemModel('chickenwhole', (PZ.MODELS.mesh.chickenwhole || {}).tex || 'chickenwhole', 1.94 * 2.6), g = new THREE.Group(); g.add(it); const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y;
    const q = W(-.75, 10.1); g.position.set(q.x, .05, q.z); g.rotation.y = .6; g.visible = false; prop(g); FRANGO = g; } })());

// ---------- personagem ----------
let FACA = null;
const ele = (f, p, ry, base = 's_idle', mix, faca = true) => { pose(S, { x: p.x, z: p.z, ry, clip: [base, f * .8, true, undefined, mix] }); PZ.apoiar(S, 0); S.bat.visible = false; S.hammer.visible = false;
  if (!FACA && PZ.MODELS.mesh.w_knife) FACA = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')); if (FACA) FACA.visible = faca; };
const CAMV = Math.PI / 4;                                  // de frente para a câmera (que fica em +i+j)
const NA_VACA = (() => { const x = PA.PENDURADA.x - .55, z = PA.PENDURADA.z + .55; return { x, z, ry: face(x, z, PA.PENDURADA.x, PA.PENDURADA.z) }; })();   // EP39: de três quartos, virado para a vaca
const ATRAS = j => { const p = W(-2.35, j); return { x: p.x, z: p.z }; };   // entre a fila e as estações, de frente para a câmera
const GIRO = 14, passo = (f, k) => ['s_walkslow', f * .9, true, .5 * Math.sin(Math.PI * clamp(k)), 0];
const gira = (f, p, lf, t0, a, b) => { const k = clamp((lf - t0) / GIRO); ele(f, p, lerp(a, b, sm(k)), 's_idle', k > 0 && k < 1 ? passo(f, k) : undefined); };

// ---------- câmera ----------
let HCAM = 8;                                     // altura atual da câmera: as placas no mundo ficam do mesmo tamanho na tela em qualquer plano
const SY = .45, cam = (c, p, lf, len, h0, h1) => { HCAM = lerp(h0, h1, sm(lf / Math.max(len, 1))); camOn(c, p.x, p.z, HCAM, SY); };
const entre = (...ps) => ({ x: ps.reduce((s, p) => s + p.x, 0) / ps.length, z: ps.reduce((s, p) => s + p.z, 0) / ps.length });
const desliza = (a, b, k) => ({ x: lerp(a.x, b.x, sm(k)), z: lerp(a.z, b.z, sm(k)) });

// ---------- tempo das palavras (fração da frase) ----------
const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };
const ate = (lf, len, i, frag, d = 10) => (lf - len * fr(i, frag)) / d;   // >0 a partir da palavra

const fora = () => { clima('', 0); clarao(0); light('day'); C.show(); tileLuz('#ffffff'); Z.forEach(z => { z.g.visible = false; }); S.posClip = null; VACA.visible = true;
  FILA.forEach(a => { a.placa.visible = false; a.g.visible = true; }); PV.visible = false; BIFES.forEach(b => { b.visible = false; }); PMAIOR.visible = PMENOR.visible = false; if (FRANGO) FRANGO.visible = false; };
const sangue = (lf, x, y, z) => puff(x, y, z, lf % 20, { n: 2, seed: 5, life: 20, size: .06, rise: -.2, color: '#7a1010', op: .6 });

const VC = () => entre(PA.PENDURADA, NA_VACA);
const TODOS = () => entre(PA.PENDURADA, A.coelho.p);
const TOMADAS = [
  // 0 gancho: esquarteja a vaca pendurada, em pé, de perfil (Faca de Caça na mão)
  (lf, f, len, c) => { ele(f, NA_VACA, NA_VACA.ry, 's_making'); if (lf > 20) sangue(lf, PA.PENDURADA.x, .9, PA.PENDURADA.z - .2); cam(c, VC(), lf, len, 6.4, 5.8); },
  // 1 plano aberto: a vaca no gancho e a fila inteira, do maior para o menor; ele vira para a câmera
  (lf, f, len, c) => { const p = ATRAS(5.0); gira(f, p, lf, 4, face(p.x, p.z, A.cervo.p.x, A.cervo.p.z), CAMV); cam(c, desliza(VC(), TODOS(), lf / 30), lf, len, 9.0, 12.0); },
  // 2 vaca, touro e cervo: 25 cada, na palavra
  (lf, f, len, c) => { const p = ATRAS(3.3); ele(f, p, CAMV); placaVaca(ate(lf, len, 2, 'Vaca')); placaDe(A.touro, ate(lf, len, 2, 'touro')); placaDe(A.touro2, ate(lf, len, 2, 'touro') - .4); placaDe(A.cervo, ate(lf, len, 2, 'cervo'));
    cam(c, entre(PA.PENDURADA, A.cervo.p), lf, len, 8.4, 8.0); },
  // 3 bezerro e porco (18), ovelha (10): a câmera desce pela fila
  (lf, f, len, c) => { const p = ATRAS(7.6); ele(f, p, CAMV); placaDe(A.porco, ate(lf, len, 3, 'Porco')); placaDe(A.bezerro, ate(lf, len, 3, 'bezerro')); placaDe(A.ovelha, ate(lf, len, 3, 'Ovelha'));
    cam(c, desliza(A.cervo.p, entre(A.bezerro.p, A.ovelha.p), lf / 24), lf, len, 6.8, 6.4); },
  // 4 galinha e coelho: só 7; o Frango (Inteiro) do jogo ao lado da galinha
  (lf, f, len, c) => { const p = ATRAS(8.4); ele(f, p, CAMV); placaDe(A.galinha, ate(lf, len, 4, 'Galinha')); placaDe(A.coelho, ate(lf, len, 4, 'coelho'));
    if (FRANGO) FRANGO.visible = lf > len * fr(4, 'frango'); cam(c, desliza(entre(A.ovelha.p, p), entre(A.galinha.p, A.coelho.p, p), lf / 24), lf, len, 7.2, 6.6); },
  // 5 a vaca dá mais pedaços: de volta ao gancho; os bifes do jogo enchem a mesa 1
  (lf, f, len, c) => { ele(f, NA_VACA, NA_VACA.ry, 's_making'); const k0 = fr(5, 'só de base'); BIFES.forEach((b, n) => { b.visible = lf > len * k0 + n * 4; });
    cam(c, entre(PA.PENDURADA, NA_VACA, W(PA.IM, PA.JM[0])), lf, len, 6.6, 6.0); },
  // 6 mesma espécie: touro maior × touro menor, lado a lado
  (lf, f, len, c) => { const p = ATRAS(3.3); ele(f, p, CAMV); placaEm(PMAIOR, A.touro, ate(lf, len, 6, 'o maior')); placaEm(PMENOR, A.touro2, ate(lf, len, 6, 'o maior') - .5);
    cam(c, entre(A.touro.p, A.touro2.p), lf, len, 7.0, 6.6); },
  // 7 chance de Corte Nobre: ele vira e olha o touro maior
  (lf, f, len, c) => { const p = ATRAS(3.3); gira(f, p, lf, 0, CAMV, face(p.x, p.z, A.touro.p.x, A.touro.p.z)); cam(c, entre(A.touro.p, p), lf, len, 6.0, 5.6); },
  // 8 conselho: plano aberto da fila, joinha do jogo (entra em 6 quadros, sai em 10)
  (lf, f, len, c) => { const p = ATRAS(5.0), t = lf - 20, n = PZ.clipLen('s_thumbsup') / .8;
    ele(f, p, CAMV, 's_idle', t > 0 ? ['s_thumbsup', Math.min(t * .8, PZ.clipLen('s_thumbsup') - 1), false, sm(clamp(Math.min(t / 6, (n - t) / 10))), 0] : undefined);
    cam(c, TODOS(), lf, len, 11.5, 11.0); },
  // 9 fecho: ele de frente, a fila atrás
  (lf, f, len, c) => { const p = ATRAS(5.0); ele(f, p, CAMV); cam(c, entre(p, A.cervo.p), lf, len, 7.0, 6.6); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(); fn(lf, f, len, c); }));
