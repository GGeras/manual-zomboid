// EP 60 — O peixe que valia 60 e deu 15 — cenas 3D (18/12/2026). Roteiro v1: roteiros/ep60-peixe-quinze.md (tomadas aprovadas 18/12, Bruno).
// Lugar: o lago do Sandbox (assets/sandbox/lago.cena.json), 4 pontos: ponta do píer (T0–T5, T14–T15), acampamento da beira (T6–T9),
// praia (T10–T11) e cabana de toras com TV (T12–T13). Decisão 18/12: a margem (T10) vem depois da virada.
// Luz: o relógio do jogo (luzDoDia) anda de 17 h a 20 h 30; um lampião aceso por ponto quando escurece (uma luz só por quadro).
// Ação do tema, do jogo: s_fishingidle / s_fishingcast / s_fishingstrike (Bob_Fishing*), s_fishingpickup_trash, s_fishpickup; reações do jogo
// de frente (s_emotethumbsdown, s_emoteshrug, s_emoteno, s_emoteundecided, s_thumbsup, s_emotewavebye). Itens de mão: malhas do jogo.
import { THREE, PZ, pose, S, scene, prop, U } from './engine.js';
import { run } from './ep3d.js';
import { camOn, sombras, luzDoDia } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais, luzSandbox } from './animacoes.js';
import { montarSandbox } from './cena.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_fishingidle', 's_fishingcast', 's_fishingstrike', 's_fishingpickup_trash', 's_emotethumbsdown', 's_emoteshrug',
  's_emoteno', 's_emoteundecided', 's_emoteyes', 's_emotewavebye'));

// ---------- lugar: o lago, sem pessoas; objetos da pescaria em cada ponto ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/lago.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
const novo = (uid, item, x, z, giro, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: o.rot || 0, w: o.w || 1, d: o.d || 1, giro, ...(o.y != null && { y: o.y }) });
novo('e1', 'objeto.tacklebox_ground', 24.75, 29.15, [0, 25, 0]);         // caixa de pesca na ponta do píer
novo('e2', 'movel.appliances_television_01_0', 8, 10);                    // TV na cabana (frente para leste)
novo('e3', 'objeto.fishingbasket_ground', 14.55, 19.05, [0, 20, 0]);      // acampamento: cesto de pesca
novo('e4', 'objeto.cooler_ground', 16.35, 19.0, [0, -15, 0]);             // acampamento: caixa térmica (lampião em cima)
novo('e5', 'objeto.bluegill_ground', 12.95, 28.05, [0, 60, 0]);           // praia: os pequenos da margem
novo('e6', 'objeto.bluegill_ground', 13.3, 28.35, [0, 140, 0]);
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);
const ITEM = Object.fromEntries(CENA.objetos.map(o => [o.uid, o.item.split('.')[1]]));
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
luzSandbox(MAPA.C.G, { ceu: 1, recebe: me => me.isInstancedMesh || /^(floors|walls|blends_natural|e_|d_|f_|appliances)/.test((() => { for (let q = me, n = 0; q && n < 4; q = q.parent, n++) if (q.userData?.tile) return q.userData.tile; return ''; })()) });
sombras(MAPA.C.G); sombras(S.g);
// escala real: maior lado em metros (o catálogo monta malha de item em 1,94×)
const TAM = { fishingrod_modern: 2.0, fishingrod_crafted: 1.8, fishingtackle: .09, bucket_ground: .32, largemouthbass_ground: .42, bluegill_ground: .2,
  cooler_ground: .6, fishingnet: .8, lantern_hurricane: .28, canoepadel: 1.4, beerbottleground: .24, tacklebox_ground: .42, fishingbasket_ground: .42 };
const _v = new THREE.Vector3(), _b = new THREE.Box3();
const medeEscala = (o, t) => { const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); _b.setFromObject(o).getSize(_v); o.rotation.copy(r);
  const m = Math.max(_v.x, _v.y, _v.z); if (m > .001) o.scale.multiplyScalar(t / m); o.updateMatrixWorld(true); };
MAPA.C.G.children.forEach(o => { const t = TAM[ITEM[o.userData.uid]]; if (t) medeEscala(o, t); });
// apoio: base de cada objeto solto no piso (y .012 do chão da Sandbox)
const apoia = (o, y = .012) => { o.updateMatrixWorld(true); _b.setFromObject(o); o.position.y += y - _b.min.y; o.updateMatrixWorld(true); };
['e1', 'e3', 'e4', 'e5', 'e6'].forEach(u => { const o = porUid(u); if (o) apoia(o); });
const VARA_CHAO = MAPA.C.G.children.find(o => o.userData.uid === 'l2');   // vara deitada no píer (aparece quando ele larga a dele)
const LAMP_PIER = porUid('l10'), COOLER = porUid('e4'), CESTO = porUid('e3');

// ---------- itens de mão e de cena (malhas do jogo) ----------
let ROD = null, BASS = null, GILL = null, LIXO = null, LANT = null, BOIA = null, LAMP_CAMP = null, LAMP_PRAIA = null, LAMP_CABANA = null, VARA_AREIA = null;
const FILA = [];   // peixes em fileira (conta da T8 e da T13)
const PONTA = new THREE.Vector3();
const VARA_P = new THREE.Vector3(.0655, -.0649, -.0605), VARA_Q = new THREE.Quaternion(.2025, .1487, .525, .8132);   // encaixe do jogo (Prop2 −85,274°) medido no Prop1 (EP49)
const peca = (nome, m) => { const it = PZ.itemModel(nome, null, 1.94), g = new THREE.Group(); g.add(it); g.updateMatrixWorld(true); _b.setFromObject(it).getSize(_v);
  it.scale.multiplyScalar(m / Math.max(_v.x, _v.y, _v.z, .001)); g.updateMatrixWorld(true); _b.setFromObject(it); it.position.y -= _b.min.y;
  it.position.x -= (_b.min.x + _b.max.x) / 2; it.position.z -= (_b.min.z + _b.max.z) / 2; prop(g); scene.add(g); sombras(g); g.visible = false; return g; };
const naMao = (nome, m, osso = 'Bip01_Prop1') => { const me = PZ.propMesh(nome); me.geometry.computeBoundingBox(); const s = me.geometry.boundingBox.getSize(new THREE.Vector3());
  const k = m / Math.max(s.x, s.y, s.z) / 1.94; me.scale.multiplyScalar(k); const g = new THREE.Group(); g.add(me); PZ.attach(S, osso, g); g.visible = false; sombras(g); return g; };
window.__TILES.push((async () => {
  for (const c of ['FishingWeapon', 'Fishing', 'Avulso', 'LightSource', 'Food']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  ROD = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('fishingrod_modern')); ROD.visible = false; ROD.position.copy(VARA_P); ROD.quaternion.copy(VARA_Q);
  ROD.geometry.computeBoundingBox(); PONTA.set(ROD.geometry.boundingBox.max.x, .086, -.064); sombras(ROD);
  BASS = naMao('largemouthbass_hand_medium', .42); GILL = naMao('bluegill_hand_little', .2); LIXO = naMao('fishingtrash', .3);
  LANT = naMao('lantern_hurricane_handleupon', .3);
  BOIA = peca('bobbermodel', .12); BOIA.userData.semApoio = true;
  LAMP_CAMP = peca('lantern_hurricane', .28); LAMP_PRAIA = peca('lantern_hurricane', .28); LAMP_CABANA = peca('lantern_hurricane', .28);
  VARA_AREIA = peca('fishingrod_modern', 2.0);
  for (let k = 0; k < 18; k++) FILA.push(peca('largemouthbass_ground', .42));
  // lampião do acampamento em cima da caixa térmica (topo medido)
  COOLER.updateMatrixWorld(true); _b.setFromObject(COOLER); LAMP_CAMP.position.set((_b.min.x + _b.max.x) / 2, _b.max.y, (_b.min.z + _b.max.z) / 2);
  LAMP_PRAIA.position.copy(W(12.75, 28.25, .012)); LAMP_CABANA.position.copy(W(10.55, 10.95, .012));
  VARA_AREIA.position.copy(W(11.85, 28.35, .012)); VARA_AREIA.rotation.y = 2.4;
})());
const LINHA = (() => { const l = prop(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 18 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: '#e6e6e6', transparent: true, opacity: .75 })));
  scene.add(l); l.visible = false; l.frustumCulled = false; return l; })();
const ANEIS = Array.from({ length: 3 }, () => { const m = prop(new THREE.Mesh(new THREE.RingGeometry(.8, 1, 28), new THREE.MeshBasicMaterial({ color: '#e8f2f8', transparent: true, opacity: 0, depthWrite: false })));
  m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const AGUA_Y = .012;
const vara = () => { if (!ROD) return null; ROD.visible = true; S.g.updateMatrixWorld(true); return ROD.localToWorld(PONTA.clone()); };
const linha = (a, p, barriga = .25) => { const g = LINHA.geometry.attributes.position, n = g.count, e = p.clone().add(new THREE.Vector3(0, .04, 0));
  for (let i = 0; i < n; i++) { const u = i / (n - 1); g.setXYZ(i, lerp(a.x, e.x, u), lerp(a.y, e.y, u) - barriga * 4 * u * (1 - u), lerp(a.z, e.z, u)); } g.needsUpdate = true; LINHA.visible = true; };
const boiaEm = (p, f, afunda = 0) => { if (!BOIA) return; BOIA.position.set(p.x, AGUA_Y + Math.sin(f / 30 * 5) * .008 - .06 * afunda, p.z); BOIA.rotation.z = Math.sin(f / 30 * 3) * .12; BOIA.visible = true; };
const aneis = (p, f, t0, forca = 1) => ANEIS.forEach((r, k) => { const a = (((f - t0 - k * 9) % 40) + 40) % 40 / 26; r.visible = a < 1; if (!r.visible) return;
  r.position.set(p.x, AGUA_Y + .01, p.z); r.scale.setScalar(.06 + a * .45 * forca); r.material.opacity = .5 * (1 - a) * (1 - a); });
const pesca = (f, alvo, mord = 0, t0 = -99) => { boiaEm(alvo, f, mord); const pt = vara(); if (pt && BOIA) linha(pt, BOIA.position, .3 * (1 - mord)); aneis(alvo, f, t0, 1 + mord); };
const bate = (lf, t, n = 16) => { const a = (lf - t) / n; return a < 0 || a > 1.6 ? 0 : a < .25 ? sm(a / .25) : 1 - sm((a - .25) / 1.35); };

// ---------- personagem ----------
const ele = (p, ry, clip, f, o = {}) => { pose(S, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, o.cima, o.mix] }); PZ.apoiar(S, o.base || 0);
  S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; };
// clipe do jogo tocado uma vez a partir do quadro local t, misturado sobre a base (entra em `entra`, sai nos `sai` do fim)
const umaVez = (clip, lf, t, vel = .8, entra = 5, sai = 8, ate = 1) => { const n = Math.round(PZ.clipLen(clip) * ate), q = (lf - t) * vel; if (q < -entra * vel || q > n - 1) return undefined;
  return [clip, clamp(q, 0, n - 1), false, sm(clamp((lf - t + entra) / entra)) * (1 - sm(clamp((q - (n - 1 - sai * vel)) / (sai * vel)))), 0]; };
const fimDe = (clip, t, vel = .8, ate = 1) => t + Math.round(PZ.clipLen(clip) * ate) / vel;
const CAMV = Math.PI / 4, para = (p, q) => face(p.x, p.z, q.x, q.z), giro = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(k);
const FISGA = (lf, t) => umaVez('s_fishingstrike', lf, t - 2, .8, 4, 8, .52);   // só a 1ª metade (puxa a vara); a 2ª agacha
const pescar = (p, ry, f, lf, o = {}) => ele(p, ry, 's_fishingidle', f * .6, { mix: o.mix });

// ---------- pontos (coordenadas do mapa) ----------
const PE = W(26.3, 29.35), LONGE = W(30.8, 30.2), GERAL = W(24, 24);
const MEIO = k => new THREE.Vector3(lerp(PE.x, LONGE.x, k), 0, lerp(PE.z, LONGE.z, k));
const CAMP = W(15.45, 18.75), CAMP_IN = W(17.6, 21.2), CAMP_ALTO = W(15.4, 19.6);
const PRAIA = W(12.3, 28.7), BEIRA = W(15.9, 29.4), PRAIA_SAI = W(11.75, 25.9);
const SENTA = W(10.25, 10.3), TVP = W(8, 10), CABANA = W(10.4, 10.6);
const mid = (a, b, k) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
// voo: chaves [quadro, ponto, altura]; zoom em escala (o ponto acompanha o tamanho do quadro); pés acima das modais só nos fechados (≤ 9)
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0] = ch[k], [t1, b, h1] = ch[Math.min(k + 1, ch.length - 1)], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0); camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, .45); if (h <= 9) pesAcimaModais(); };

// ---------- luz: o relógio do jogo + o lampião do ponto ----------
const LUZ = luzDoDia({ metade: 18 });
const LP = prop(new THREE.PointLight('#ffb060', 0, 7, 1.5)); scene.add(LP);
const TVL = prop(new THREE.PointLight('#9fc4ff', 0, 5, 1.6)); scene.add(TVL);
const BRILHO = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(.3, 'rgba(255,170,80,.45)'); r.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = prop(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.scale.set(.8, .8, 1); scene.add(sp); sp.visible = false; return sp; })();
// lampião aceso (k 0..1) no objeto; o clarão segue o objeto (no chão ou na mão)
const acende = (obj, k, f) => { if (!obj) return; obj.updateMatrixWorld(true); const p = obj.getWorldPosition(new THREE.Vector3()); _b.setFromObject(obj);
  LP.position.set(p.x, (_b.min.y + _b.max.y) / 2 + .12, p.z); LP.intensity = 6.5 * k * (1 + Math.sin(f * .31) * .03);
  BRILHO.visible = k > .02; BRILHO.position.set(p.x, (_b.min.y + _b.max.y) / 2, p.z); BRILHO.material.opacity = .85 * k; };
const hora = (h0, h1, lf, len) => LUZ.hora(lerp(h0, h1, clamp(lf / len)));
const seta = setaObjeto(), setaR = setaObjeto('#e0263f');
// cabana: o piso de cima (forro) e as paredes da frente saem nas tomadas de dentro, para a câmera ver o interior
const FORRO = [], tileDe = m => { for (let q = m, n = 0; q && n < 5; q = q.parent, n++) if (q.userData?.tile) return q.userData.tile; return ''; };
MAPA.C.G.updateMatrixWorld(true);
MAPA.C.G.traverse(m => { if (!m.isMesh) return; const p = m.getWorldPosition(new THREE.Vector3()), i = p.x - X0 - .5, j = p.z - Z0 - .5;
  const naCabana = i > 7 && i < 14 && j > 7 && j < 14;
  if (naCabana && (p.y > 2.0 || /^walls/.test(tileDe(m)) && (i > 12.4 || j > 12.4))) FORRO.push(m); });   // forro e paredes leste/sul (as da frente da câmera)
const dentro = on => FORRO.forEach(m => { m.visible = !on; });

const mundo = f => { MAPA.atualizar?.(f); dentro(false);
  [ROD, BASS, GILL, LIXO, LANT, BOIA, LAMP_CAMP, LAMP_PRAIA, LAMP_CABANA, VARA_AREIA, ...FILA].forEach(o => { if (o) o.visible = false; });
  LINHA.visible = false; ANEIS.forEach(r => { r.visible = false; }); LP.intensity = 0; TVL.intensity = 0; BRILHO.visible = false; seta(null, 0); setaR(null, 0);
  if (VARA_CHAO) VARA_CHAO.visible = false; if (LAMP_CAMP) LAMP_CAMP.visible = true; if (LAMP_PRAIA) LAMP_PRAIA.visible = true; if (LAMP_CABANA) LAMP_CABANA.visible = true; };
// fileira de peixes no chão: n peixes a partir de `de`, um a cada `passo` na direção `dir`
const fila = (n, de, dir, passo = .48, y = .012) => FILA.forEach((o, k) => { o.visible = k < n; if (!o.visible) return; o.position.set(de.x + dir.x * passo * k, y, de.z + dir.z * passo * k); o.rotation.y = .5 + (k % 3) * .15; });

// fração da fala em que a voz chega à palavra (PAL), em quadros locais da tomada
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag); if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"');
  const w = t.slice(0, i).split(/\s+/).filter(Boolean).length; return E.PAL && E.PAL[k] && E.PAL[k][w] != null ? E.PAL[k][w] * 30 + 3 : len * i / t.length * .8; };

const TOMADAS = [
  // T0 gancho — alto: o lago e o píer (1,5 s) → desce até ele; a boia afunda, ele fisga (s_fishingstrike) e tira o peixe (s_fishpickup)
  (lf, f, len, c) => { hora(17, 17.1, lf, len); const t = len * .34, tp = len * .56, n = PZ.clipLen('s_fishpickup');
    if (lf < tp) { pescar(PE, para(PE, LONGE), f, lf, { mix: FISGA(lf, t) }); pesca(f, LONGE, bate(lf, t), t); }
    else { const q = (lf - tp) * .8; ele(PE, giro(para(PE, LONGE), CAMV, (lf - tp) / 18), 's_fishpickup', Math.min(q, n - 1), { loop: false, mix: q < 8 ? ['s_fishingidle', f * .6, true, 1 - sm(q / 8), 0] : undefined });
      if (BASS) BASS.visible = q > n * .45; }
    voo(c, lf, [[0, GERAL, 20], [45, GERAL, 20], [len * .55, MEIO(.25), 8], [len, MEIO(.1), 6.2]]); },
  // T1 dois por centímetro — perto, de lado: segura o peixe (s_idle), o peixe inteiro na horizontal
  (lf, f, len, c) => { hora(17.1, 17.25, lf, len); ele(PE, CAMV - .7, 's_idle', f * .8); if (BASS) { BASS.visible = true; seta(BASS, lf); }
    voo(c, lf, [[0, MEIO(.05), 5.4], [len, MEIO(.02), 4.4]]); },
  // T2 lixo — outra lançada: puxa lixo (s_fishingpickup_trash) e reprova de frente (s_emotethumbsdown); o peixe da T0 no píer (l6)
  (lf, f, len, c) => { hora(17.4, 17.5, lf, len); const n = PZ.clipLen('s_fishingpickup_trash'), q = lf * .8, tq = fimDe('s_fishingpickup_trash', 0) - 4;
    if (lf < tq) { ele(PE, para(PE, LONGE), 's_fishingpickup_trash', Math.min(q, n - 1), { loop: false }); vara(); if (LIXO) LIXO.visible = q > n * .35; }
    else { ele(PE, giro(para(PE, LONGE), CAMV, (lf - tq) / 14), 's_idle', f * .8, { mix: umaVez('s_emotethumbsdown', lf, tq + 6) }); if (LIXO) LIXO.visible = true; }
    voo(c, lf, [[0, MEIO(.1), 8], [len, MEIO(.05), 7]]); },
  // T3 nível zero — de cima: lança (s_fishingcast) e espera; a boia longe com as ondulações
  (lf, f, len, c) => { hora(17.6, 17.75, lf, len); const tl = len * .12, k = clamp((lf - tl - 22) / 16);
    pescar(PE, para(PE, LONGE), f, lf, { mix: umaVez('s_fishingcast', lf, tl, .8, 6, 10) });
    if (k > 0) { const a = new THREE.Vector3(lerp(PE.x, LONGE.x, sm(k)), 0, lerp(PE.z, LONGE.z, sm(k))); boiaEm(a, f); if (k < 1) BOIA.position.y += Math.sin(Math.PI * k) * 1.4;
      const pt = vara(); if (pt) linha(pt, BOIA.position, .15); if (k >= 1) aneis(LONGE, f, tl + 38); } else vara();
    voo(c, lf, [[0, MEIO(.4), 11], [len, MEIO(.5), 12.5]]); },
  // T4 peixe curto — fisgou um pequeno: tira (s_fishpickup) e dá de ombros (s_emoteshrug); o grande no píer ao lado
  (lf, f, len, c) => { hora(17.85, 18, lf, len); const n = PZ.clipLen('s_fishpickup'), q = lf * .8, te = n / .8 - 4;
    if (lf < te) { ele(PE, giro(para(PE, LONGE), CAMV, lf / 16), 's_fishpickup', Math.min(q, n - 1), { loop: false }); if (GILL) GILL.visible = q > n * .45; }
    else { ele(PE, CAMV, 's_idle', f * .8, { mix: umaVez('s_emoteshrug', lf, te + 4) }); if (GILL) GILL.visible = true; }
    voo(c, lf, [[0, W(25.9, 28.8), 6.5], [len, W(25.9, 28.8), 5.6]]); },
  // T5 re-gancho — largou a vara nas tábuas; de frente: "não é isso" (s_emoteno); câmera chega devagar
  (lf, f, len, c) => { hora(18, 18.15, lf, len); if (VARA_CHAO) VARA_CHAO.visible = true; ele(PE, CAMV, 's_idle', f * .8, { mix: umaVez('s_emoteno', lf, len * .15) });
    voo(c, lf, [[0, PE, 7.5], [len, PE, 5.4]]); },
  // T6 VIRADA — acampamento no crepúsculo: chega andando com o peixe (s_walk), para, olha o peixe (s_idle) e reprova em "um quarto"
  (lf, f, len, c) => { hora(18.45, 18.65, lf, len); const tw = 52, k = clamp(lf / tw), p = mid(CAMP_IN, CAMP, k), r = para(CAMP_IN, CAMP);
    if (lf < tw) ele(p, r, 's_walk', lf * 1.0); else ele(CAMP, giro(r, CAMV, (lf - tw) / 14), 's_idle', f * .8, { mix: lf - tw < 8 ? ['s_walk', tw, true, 1 - sm((lf - tw) / 8), 0] : umaVez('s_emotethumbsdown', lf, na(6, 'um quarto', len) - 6) });
    if (BASS) BASS.visible = true; acende(LAMP_CAMP, .75, f);
    voo(c, lf, [[0, CAMP_ALTO, 13], [tw, CAMP, 7.5], [len, CAMP, 6]]); },
  // T7 nível 3 — agacha e põe o peixe no cesto (s_lootlow)
  (lf, f, len, c) => { hora(18.65, 18.8, lf, len); const pc = W(14.95, 18.95), r = para(pc, W(14.55, 19.05)), n = PZ.clipLen('s_lootlow'), q = clamp((lf - 6) * .7, 0, n - 1);
    ele(pc, r, 's_lootlow', q, { loop: false, mix: lf < 12 ? ['s_idle', f * .8, true, 1 - sm(lf / 12), 0] : undefined }); if (BASS) BASS.visible = q < n * .5; acende(LAMP_CAMP, .85, f);
    voo(c, lf, [[0, W(15.2, 19.2), 7], [len, W(15.0, 19.2), 6]]); },
  // T8 dezenas de peixes — do alto: a fileira de peixes cresce para fora do quadro; ele de frente, indeciso (s_emoteundecided)
  (lf, f, len, c) => { hora(18.8, 18.9, lf, len); ele(CAMP, CAMV, 's_idle', f * .8, { mix: umaVez('s_emoteundecided', lf, na(8, 'dezenas', len) - 4) });
    fila(Math.min(18, Math.floor(clamp((lf - 4) / (len * .7)) * 18)), W(13.2, 20.4), { x: 1, z: 0 }); acende(LAMP_CAMP, .9, f);
    voo(c, lf, [[0, W(15.6, 20), 9], [len, W(16.2, 20.2), 13]]); },
  // T9 quatro vezes — tira o peixe do cesto (s_lootlow, de trás para a frente) e faz joinha (s_thumbsup); a fileira encolhe
  (lf, f, len, c) => { hora(18.9, 19.0, lf, len); const pc = W(14.95, 18.95), n = PZ.clipLen('s_lootlow'), tq = (n - 1) / .9, tj = na(9, 'quatro', len) - 8;
    if (lf < tq) { const q = clamp(n - 1 - lf * .9, 0, n - 1); ele(pc, para(pc, W(14.55, 19.05)), 's_lootlow', q, { loop: false }); if (BASS) BASS.visible = q < n * .5; }
    else { ele(pc, giro(para(pc, W(14.55, 19.05)), CAMV, (lf - tq) / 14), 's_idle', f * .8, { mix: lf < tj ? (lf - tq < 8 ? ['s_lootlow', 0, false, 1 - sm((lf - tq) / 8), 0] : undefined) : umaVez('s_thumbsup', lf, tj) }); if (BASS) BASS.visible = true; }
    fila(Math.max(4, 18 - Math.floor(clamp((lf - tq) / 30) * 14)), W(13.2, 20.4), { x: 1, z: 0 }); acende(LAMP_CAMP, .95, f);
    voo(c, lf, [[0, W(16, 20.1), 12], [len * .5, W(15.2, 19.3), 7], [len, W(15.1, 19.2), 6.2]]); },
  // T10 margem — corte para a praia, aberto do alto: boia a poucos quadrados da areia (seta vermelha), lampião na areia; tira um pequeno
  (lf, f, len, c) => { hora(19.05, 19.2, lf, len); const tp = len * .55, n = PZ.clipLen('s_fishpickup');
    if (lf < tp) { pescar(PRAIA, para(PRAIA, BEIRA), f, lf, { mix: FISGA(lf, tp - 18) }); pesca(f, BEIRA, bate(lf, tp - 18), tp - 18); setaR(BOIA, lf - 10); }
    else { const q = (lf - tp) * .8; ele(PRAIA, para(PRAIA, BEIRA), 's_fishpickup', Math.min(q, n - 1), { loop: false, mix: q < 8 ? ['s_fishingidle', f * .6, true, 1 - sm(q / 8), 0] : undefined }); if (GILL) GILL.visible = q > n * .45; }
    acende(LAMP_PRAIA, 1, f); voo(c, lf, [[0, W(14, 28.6), 14], [45, W(14, 28.6), 14], [len, W(13.4, 28.8), 8]]); },
  // T11 atalho sem vara — sai da praia com o lampião na mão (s_walk), a vara fica na areia; câmera atrás, a mata e a trilha da cabana à frente
  (lf, f, len, c) => { hora(19.3, 19.4, lf, len); const k = clamp(lf / len), p = mid(PRAIA, PRAIA_SAI, k); ele(p, para(PRAIA, PRAIA_SAI), 's_walk', lf);
    if (LAMP_PRAIA) LAMP_PRAIA.visible = false; if (LANT) LANT.visible = true; if (VARA_AREIA) VARA_AREIA.visible = true; acende(LANT, 1, f);
    voo(c, lf, [[0, W(12.4, 27.6), 9], [len, W(11.8, 25.4), 10]]); },
  // T12 TV — dentro da cabana: sentado no chão (s_sitground) a menos de 5 quadrados da TV ligada; lampião no chão
  (lf, f, len, c) => { hora(19.6, 19.75, lf, len); dentro(true); ele(SENTA, para(SENTA, TVP), 's_sitground', f * .8); acende(LAMP_CABANA, .8, f);
    TVL.position.set(TVP.x + .6, 1.0, TVP.z); TVL.intensity = 3.2 + Math.sin(f * .9) * .4 + Math.sin(f * 2.3) * .25;
    voo(c, lf, [[0, W(9.6, 10.5), 7.5], [len, W(9.0, 10.2), 6.2]]); },
  // T13 vale mais — a fileira de peixes aparece no piso ao lado dele (sem contagem); sentado, concorda com a cabeça (s_emoteyes só no tronco)
  (lf, f, len, c) => { hora(19.8, 19.9, lf, len); dentro(true); const ty = na(13, 'monte', len) - 6;
    ele(SENTA, para(SENTA, TVP), 's_sitground', f * .8, { cima: lf > ty && lf < fimDe('s_emoteyes', ty) ? ['s_emoteyes', (lf - ty) * .8, false] : undefined });
    fila(Math.min(8, Math.floor(clamp(lf / (len * .6)) * 8)), W(8.7, 11.75), { x: 1, z: 0 }, .5); acende(LAMP_CABANA, .8, f);
    TVL.position.set(TVP.x + .6, 1.0, TVP.z); TVL.intensity = 3.2 + Math.sin(f * .9) * .4;
    voo(c, lf, [[0, W(9.4, 10.8), 7], [len, W(10, 11.2), 8.5]]); },
  // T14 regra prática — volta ao píer à noite: lança longe da beira (s_fishingcast → s_fishingidle); lampião aceso nas tábuas
  (lf, f, len, c) => { hora(20.1, 20.3, lf, len); const tl = len * .12, k = clamp((lf - tl - 22) / 16);
    pescar(PE, para(PE, LONGE), f, lf, { mix: umaVez('s_fishingcast', lf, tl, .8, 6, 10) });
    if (k > 0) { const a = new THREE.Vector3(lerp(PE.x, LONGE.x, sm(k)), 0, lerp(PE.z, LONGE.z, sm(k))); boiaEm(a, f); if (k < 1) BOIA.position.y += Math.sin(Math.PI * k) * 1.4;
      const pt = vara(); if (pt) linha(pt, BOIA.position, .15); if (k >= 1) { aneis(LONGE, f, tl + 38); seta(BOIA, lf - tl - 38); } } else vara();
    acende(LAMP_PIER, 1, f); voo(c, lf, [[0, W(25, 26), 18], [len, W(26.5, 27.5), 15]]); },
  // T15 pergunta — vira de frente e acena (s_emotewavebye) com a vara; câmera fecha nele e sobe no fim
  (lf, f, len, c) => { hora(20.3, 20.5, lf, len); const tw = len * .3; pescar(PE, giro(para(PE, LONGE), CAMV, (lf - tw + 14) / 14), f, lf, { mix: umaVez('s_emotewavebye', lf, tw) });
    pesca(f, LONGE, 0); acende(LAMP_PIER, 1, f); voo(c, lf, [[0, MEIO(.1), 7], [len * .6, PE, 6], [len, GERAL, 16]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { mundo(f); fn(lf, f, len, c); }));
