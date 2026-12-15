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
// sombra real do sol no pátio: o piso é sprite (não recebe sombra), então um plano só de sombra (ShadowMaterial) fica logo acima dele.
// Quem projeta: só as malhas 3D (personagem, animais, esqueletos, ossos, itens); caixa de sprite do cenário já tem a sombra pintada no desenho.
{ const c = W(-2.5, 6.5), cat = new THREE.Mesh(new THREE.PlaneGeometry(34, 34).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: .34, depthWrite: false }));
  cat.position.set(c.x, .047, c.z); cat.receiveShadow = true; cat.renderOrder = 0; scene.add(cat);
  C.G.traverse(o => { if (o.isMesh && o.material && o.material.isMeshBasicMaterial) o.castShadow = false; }); }

// ---------- elenco (escalas do catálogo: catalogo.js BICHO/NOVOS) ----------
const bicho = (key, k, raca) => { const g = PZ.animalPZ(key, 1.94 * k, raca); prop(g); return g; };   // no mundo (as posições do pátio são do mundo, como no EP39)
const VACA = bicho('A_cow', .74); PA.pendura(VACA);
// fila no estrado, na frente da linha de trabalho (i −1,5), do maior para o menor; cada um deitado na pose final do *_dead do jogo
// v4b: dois touros (mesma espécie, tamanhos do jogo 1,1 e 0,9) lado a lado para a fala do tamanho; galinha e coelho no fim
// v5: espaço pela medida de cada malha (a borda de um fica a FOLGA da borda do próximo, ao longo da fila) e esqueleto do jogo da mesma espécie
// (<esp>skel, catálogo) que troca com o corpo depois da placa de XP; o esqueleto é escalado para o mesmo comprimento do corpo
const RU = (() => { const a = W(0, 0), b = W(0, 1), v = new THREE.Vector3(b.x - a.x, 0, b.z - a.z); const n = v.length(); return { v: v.divideScalar(n), n }; })();
const _bb = new THREE.Box3(), _c = new THREE.Vector3();
// medida justa: a caixa do animal sem giro (alinhada ao corpo) e depois girada em RY, projetada na direção da fila (relativa ao ponto de apoio)
const RY = Math.PI / 2;                         // deitados atravessados na fila (corpo no sentido i): a fila cabe no pátio
const ext = (g, clip) => { PA.assenta(g, { x: 0, z: 0 }, 0, clip, .04); _bb.setFromObject(g, true); const c = Math.cos(RY), sn = Math.sin(RY);
  const cs = [[_bb.min.x, _bb.min.z], [_bb.min.x, _bb.max.z], [_bb.max.x, _bb.min.z], [_bb.max.x, _bb.max.z]].map(([x, z]) => { const X = x * c + z * sn, Z = -x * sn + z * c; return X * RU.v.x + Z * RU.v.z; });
  return [Math.min(...cs), Math.max(...cs)]; };
const FOLGA = .14, I_FILA = -1.0;
let jAt = 1.55;
const FILA = [
  ['touro', 'A_bull', .74 * 1.1, 'cow_dead', 25, 'A_bullskel'],
  ['touro2', 'A_bull', .74 * .9, 'cow_dead', 25, 'A_bullskel'],
  ['cervo', 'A_deer', .65, 'deer_dead', 25, 'A_deerskel'],
  ['bezerro', 'A_calf', .74, 'calf_dead', 18, 'A_calfskel'],
  ['porco', 'A_pig', .5, 'pig_dead', 18, 'A_pigskel'],
  ['ovelha', 'A_sheep', .82, 'sheep_dead', 10, 'A_sheepskel'],
  ['galinha', 'A_hen', 1, 'hen_dead', 7, 'A_henskel'],
  ['coelho', 'A_rabbit', .74, 'rabbit_dead', 7, 'A_rabbitskel']].map(([nome, key, k, clip, xp, skel]) => {
    const g = bicho(key, k); const [e0, e1] = ext(g, clip);
    const j = jAt - e0 / RU.n; jAt = j + (e1 - e0) / RU.n + FOLGA / RU.n;   // borda de trás encostada em jAt
    const p = W(I_FILA, j); PA.assenta(g, p, RY, clip, .04); _bb.setFromObject(g, true); const c = _bb.getCenter(new THREE.Vector3()), L = _bb.getSize(new THREE.Vector3()), topo = _bb.max.y;
    const sk = bicho(skel, k); PA.assenta(sk, p, RY, clip, .03); _bb.setFromObject(sk, true); const Ls = _bb.getSize(new THREE.Vector3());
    PA.assenta(sk, p, RY, clip, .03, Math.hypot(L.x, L.z) / Math.max(.01, Math.hypot(Ls.x, Ls.z))); sk.visible = false;
    return { nome, g, sk, p: { x: c.x, z: c.z }, j, topo, xp }; });
console.log('EP47 fila j:', FILA.map(a => a.nome + ' ' + a.j.toFixed(2)).join(' · '), '· fim', jAt.toFixed(2));
// faixa da fila limpa: sem arbusto, flor ou capim alto na frente dos animais (o resto do lugar fica igual)
{ const P0 = W(-2.3, 1.2), P1 = W(1.4, 12.8), x0 = Math.min(P0.x, P1.x), x1 = Math.max(P0.x, P1.x), z0 = Math.min(P0.z, P1.z), z1 = Math.max(P0.z, P1.z), v = new THREE.Vector3(), bx = new THREE.Box3(), sz = new THREE.Vector3();
  C.G.traverse(o => { if (o === C.G || !(o.isMesh || o.isSprite)) return; const t = (o.userData && o.userData.tile) || ''; if (!/^(vegetation|e_|f_|d_plants|blends_grass)/.test(t)) return;
    bx.setFromObject(o); if (bx.isEmpty()) return; bx.getSize(sz); if (sz.x > 3.5 || sz.z > 3.5) return; o.getWorldPosition(v); if (v.x > x0 && v.x < x1 && v.z > z0 && v.z < z1) o.visible = false; }); }
const A = Object.fromEntries(FILA.map(a => [a.nome, a]));
const VACASK = bicho('A_cowskel', .74); { PA.pendura(VACASK); _bb.setFromObject(VACA, true); const L = _bb.getSize(new THREE.Vector3()).y; _bb.setFromObject(VACASK, true); PA.pendura(VACASK, 'cow_onhook', PA.ESC_VACA * L / Math.max(.01, _bb.getSize(new THREE.Vector3()).y)); VACASK.visible = false; }
const ossos = (a, on) => { a.g.visible = !on; a.sk.visible = !!on; };
const vacaOssos = on => { VACA.visible = !on; VACASK.visible = !!on; };
window.__OBJ47 = { VACA, A };

// ---------- placas de XP no mundo (canvas do jogo-estilo do canal), uma por animal ----------
const COR = { 25: '#8fe04a', 18: '#ffb020', 10: '#ffb020', 7: '#e0263f' };
const placa = (txt, cor) => { const cv = document.createElement('canvas'); cv.width = 320; cv.height = 120; const x = cv.getContext('2d');
  x.fillStyle = 'rgba(12,14,12,.88)'; x.strokeStyle = cor; x.lineWidth = 6; x.beginPath(); x.roundRect(6, 6, 308, 108, 22); x.fill(); x.stroke();
  x.font = "bold 64px 'Courier New', monospace"; x.fillStyle = cor; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 160, 64);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: true, depthWrite: false }));   // com teste de profundidade: a placa nunca fica na frente do corpo dele
  m.renderOrder = 5; m.visible = false; scene.add(m); return m; };
FILA.forEach(a => { a.placa = placa(a.xp + ' XP', COR[a.xp]); });
const PMAIOR = placa('MAIOR', COR[25]), PMENOR = placa('MENOR', COR[10]);
const PV = placa('25 XP', COR[25]), _w = new THREE.Vector3();
// k 0..1 = entrada (sobe e cresce); some quando k <= 0
// a placa é desenhada depois da câmera do quadro (a altura do quadro, não a do anterior); tamanho na tela fixo = proporcional à altura
const PEND = [], mostraPlaca = (...a) => { PEND.push(a); };
const _mostra = (m, x, y, z, k, tam = .8 * HCAM / 8) => { m.visible = k > 0; if (k <= 0) return; const e = easeOut(clamp(k)); _w.set(x, y + .25 * (1 - e), z); m.position.copy(_w);
  m.material.opacity = e; m.scale.set(tam * e * (1 + .25 * Math.sin(clamp(k) * Math.PI)), tam * e * (1 + .25 * Math.sin(clamp(k) * Math.PI)) * 120 / 320, 1); };
const placaDe = (a, k) => mostraPlaca(a.placa, a.p.x, () => a.topo + .2 + .05 * HCAM, a.p.z, k);
const placaVaca = k => { const b = new THREE.Box3().setFromObject(VACA, true), c = b.getCenter(new THREE.Vector3()); mostraPlaca(PV, c.x + .35, b.max.y - 1.3, c.z + .35, k); };
const placaEm = (m, a, k) => mostraPlaca(m, a.p.x, () => a.topo + .3 + .06 * HCAM, a.p.z, k);

// ---------- bifes do jogo: pilha na tábua da mesa 1 (aparecem um a um na fala da vaca) e peças de osso do jogo no chão do pátio ----------
const BIFES = [], OSSOS = [];
// [item, i, j, giro, escala]: fora do caminho dele (i −2,2), da fila (i −1,45) e dos pés das mesas (mesas em i −4,1, j 2,3/4,9/7,5 ±0,4): só nos vãos; crânios e ossos do jogo (AnimalPart / AnimalPartWeapon)
const NO_CHAO = [['bull_skull', -3.6, 1.35, 2.2, .75], ['bones_ground', -3.7, 3.15, .4, .9], ['jawbonebovide', -3.7, 4.1, 1.2, 1], ['bone', -3.65, 5.75, 2.6, .55],
  ['deerstag_skull', -3.6, 6.6, 1.9, .8], ['bones_ground', -3.7, 8.4, 1.5, .8], ['pig_skull', -3.45, 9.6, 2.4, .8], ['bone', -3.55, 10.7, .9, .55], ['sheep_skull', -.65, 11.8, 2.1, .8], ['bones_ground', -.7, 1.4, 2.7, .7]];
window.__TILES.push((async () => { const IDX = (await import('./assets/pz/itens/_index.js')).default;
  for (const c of new Set(['Food', ...NO_CHAO.map(([n]) => IDX[n] && IDX[n].cat).filter(Boolean)])) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const novo = (n, esc) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94 * esc), g = new THREE.Group(); g.add(it); g.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y;
    it.position.x -= (bb.min.x + bb.max.x) / 2; it.position.z -= (bb.min.z + bb.max.z) / 2; return g; };   // base no chão e centro no eixo: o giro não desloca a peça para fora da mesa
  const me = PA.MESAS[0], TOPO = me.userData.h * .95 + .015;
  for (let n = 0; n < 10; n++) { const g = novo('steak', .8); g.rotation.y = n * 2.3; const a = n % 3 - 1, b = n % 2 ? .5 : -.5;   // pilha baixa e estreita no meio da tábua
    g.position.set(PA.IM - .02 + a * .05, TOPO + Math.floor(n / 2) * .018, PA.JM[0] - .03 + b * .07); g.visible = false; C.G.add(g); BIFES.push(g); }
  NO_CHAO.forEach(([n, i, j, ry, esc]) => { if (!PZ.hasMesh(n)) return; const g = novo(n, esc), q = W(i, j); g.position.set(q.x, .045, q.z); g.rotation.y = ry; prop(g); g.visible = true; OSSOS.push(g); }); })());

// ---------- personagem ----------
let FACA = null;
const ele = (f, p, ry, base = 's_idle', mix, faca = true) => { pose(S, { x: p.x, z: p.z, ry, clip: [base, f * .8, true, undefined, mix] }); PZ.apoiar(S, 0); if (S.shadow) S.shadow.visible = false; S.bat.visible = false; S.hammer.visible = false;
  if (!FACA && PZ.MODELS.mesh.w_knife) FACA = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife')); if (FACA) FACA.visible = faca; };
const CAMV = Math.PI / 4;                                  // de frente para a câmera (que fica em +i+j)
const NA_VACA = (() => { const x = PA.PENDURADA.x - .47, z = PA.PENDURADA.z + .47; return { x, z, ry: face(x, z, PA.PENDURADA.x, PA.PENDURADA.z) }; })();   // EP39: de três quartos, virado para a vaca
const ATRAS = j => { const p = W(-2.4, j); return { x: p.x, z: p.z }; };   // entre a fila e as estações, de frente para a câmera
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

const fora = () => { clima('', 0); clarao(0); light('day'); C.show(); tileLuz('#ffffff'); Z.forEach(z => { z.g.visible = false; }); S.posClip = null; VACA.visible = true; VACASK.visible = false;
  FILA.forEach(a => { a.placa.visible = false; ossos(a, false); }); VACASK.visible = false; OSSOS.forEach(o => { o.visible = true; }); PV.visible = false; BIFES.forEach(b => { b.visible = false; }); PMAIOR.visible = PMENOR.visible = false; };
const sangue = (lf, x, y, z) => puff(x, y, z, lf % 20, { n: 2, seed: 5, life: 20, size: .06, rise: -.2, color: '#7a1010', op: .6 });

const VC = () => entre(PA.PENDURADA, NA_VACA);
// Sincronia com a voz real (14/12, Bruno): tempos medidos nas pausas da narração (silencedetect em n47.mp3), em segundos desde o início da cena.
// nome = quando a voz diz o animal (a placa de XP entra); troca = logo depois do número de XP terminar (o corpo vira o esqueleto do jogo).
const VOZ = { touro: [.66, 2.45], touro2: [.8, 2.6], cervo: [1.05, 2.75],   // cena 2: "vinte e cinco" termina em ~2,4 s
  porco: [0, 1.5], bezerro: [.45, 1.65], ovelha: [1.9, 3.62],              // cena 3: "dezoito" termina em 1,45 s; "dez" em 3,59 s
  galinha: [0, 1.58], coelho: [.55, 1.72] };                               // cena 4: "só sete" termina em ~1,53 s
const em = (lf, s) => (lf - s * 30) / 10;            // mesma unidade do ate(): >0 a partir do segundo s da cena
const marca = (lf, n) => { const [a, b] = VOZ[n]; placaDe(A[n], em(lf, a)); ossos(A[n], lf >= b * 30); };
const TODOS = () => entre(PA.PENDURADA, A.touro.p, A.coelho.p);
const TRES = ['touro', 'touro2', 'cervo'].map(n => A[n]), SEIS = [...TRES, ...['porco', 'bezerro', 'ovelha'].map(n => A[n])];
const TOMADAS = [
  // 0 gancho: esquarteja a vaca pendurada, em pé, de perfil (Faca de Caça na mão)
  (lf, f, len, c) => { ele(f, NA_VACA, NA_VACA.ry, 's_making'); if (lf > 20) sangue(lf, PA.PENDURADA.x, .9, PA.PENDURADA.z - .2); cam(c, VC(), lf, len, 6.4, 5.8); },
  // 1 plano aberto: a vaca no gancho e a fila inteira, do maior para o menor; ele vira para a câmera
  (lf, f, len, c) => { const p = ATRAS(5.0); gira(f, p, lf, 4, face(p.x, p.z, A.cervo.p.x, A.cervo.p.z), CAMV); cam(c, desliza(entre(PA.PENDURADA, p), TODOS(), lf / 30), lf, len, 9.5, 14.0); },
  // 2 vaca, touro e cervo: 25 cada, na palavra
  (lf, f, len, c) => { const p = ATRAS(2.5); ele(f, p, CAMV); placaVaca(em(lf, 0));   // a vaca no gancho vira ossos só no fim da cena 5, quando ele termina de tirar a carne
    ['touro', 'touro2', 'cervo'].forEach(n => marca(lf, n));
    cam(c, entre(PA.PENDURADA, A.touro2.p, A.cervo.p), lf, len, 10.2, 9.8); },
  // 3 bezerro e porco (18), ovelha (10): a câmera desce pela fila
  (lf, f, len, c) => { const p = ATRAS(7.6); ele(f, p, CAMV); TRES.forEach(a => ossos(a, true)); ['porco', 'bezerro', 'ovelha'].forEach(n => marca(lf, n));
    cam(c, desliza(entre(A.cervo.p, p), entre(A.porco.p, A.ovelha.p, p), lf / 24), lf, len, 7.4, 7.0); },
  // 4 galinha e coelho: só 7; o Frango (Inteiro) do jogo ao lado da galinha
  (lf, f, len, c) => { const p = ATRAS(10.1); ele(f, p, CAMV); SEIS.forEach(a => ossos(a, true)); ['galinha', 'coelho'].forEach(n => marca(lf, n)); cam(c, desliza(entre(A.ovelha.p, p), entre(A.galinha.p, A.coelho.p, p), lf / 24), lf, len, 7.2, 6.6); },
  // 5 a vaca dá mais pedaços: de volta ao gancho; os bifes do jogo enchem a mesa 1
  (lf, f, len, c) => { ele(f, NA_VACA, NA_VACA.ry, 's_making'); FILA.forEach(a => ossos(a, true)); const k0 = fr(5, 'só de base'); vacaOssos(lf > len * .92); BIFES.forEach((b, n) => { b.visible = lf > len * k0 + n * 4; });
    cam(c, entre(PA.PENDURADA, NA_VACA, W(PA.IM, PA.JM[0])), lf, len, 6.6, 6.0); },
  // 6 mesma espécie: touro maior × touro menor, lado a lado
  (lf, f, len, c) => { const p = ATRAS(2.5); ele(f, p, CAMV); placaEm(PMAIOR, A.touro, ate(lf, len, 6, 'o maior')); placaEm(PMENOR, A.touro2, ate(lf, len, 6, 'o maior') - .5);
    cam(c, entre(A.touro.p, A.touro2.p), lf, len, 7.0, 6.6); },
  // 7 chance de Corte Nobre: ele vira e olha o touro maior
  (lf, f, len, c) => { const p = ATRAS(2.5); gira(f, p, lf, 0, CAMV, face(p.x, p.z, A.touro.p.x, A.touro.p.z)); cam(c, entre(A.touro.p, p), lf, len, 6.0, 5.6); },
  // 8 conselho: plano aberto da fila (já em ossos, com a vaca), joinha do jogo (entra em 6 quadros, sai em 10)
  (lf, f, len, c) => { FILA.forEach(a => ossos(a, true)); vacaOssos(true); const p = ATRAS(5.0), t = lf - 20, n = PZ.clipLen('s_thumbsup') / .8;
    ele(f, p, CAMV, 's_idle', t > 0 ? ['s_thumbsup', Math.min(t * .8, PZ.clipLen('s_thumbsup') - 1), false, sm(clamp(Math.min(t / 6, (n - t) / 10))), 0] : undefined);
    cam(c, TODOS(), lf, len, 14.0, 13.4); },
  // 9 fecho: ele de frente, a fila (em ossos) atrás
  (lf, f, len, c) => { FILA.forEach(a => ossos(a, true)); vacaOssos(true); const p = ATRAS(5.0); ele(f, p, CAMV); cam(c, entre(p, A.cervo.p), lf, len, 7.0, 6.6); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { fora(); PEND.length = 0; fn(lf, f, len, c); PEND.forEach(([m, x, y, z, k]) => _mostra(m, x, typeof y === 'function' ? y() : y, z, k)); }));
