// CURTA "Helicóptero" (13/12) — skill cinema-3d. Só o MUNDO: o mapa da Sandbox "Acampamento do helicóptero"
// (assets/sandbox/acampamentoHelicoptero.cena.json, cópia adaptada do cenario.sb_acampamentoMata) montado pelo cena.js,
// o caçador do curta (epheli.cfg.js) e zumbis do jogo. O helicóptero NUNCA aparece (no jogo é invisível: só o som);
// a câmera "aereo" é o ponto de vista dele. Uma linha do tempo contínua (mundo(f)); cada plano do epheli.plano.json só escolhe a câmera.
// v2 (Bruno 13/12): mata fechada com o acampamento como a única clareira, anel de árvores grandes em volta (ele não vê o que vem),
// noite muito escura com a FOGUEIRA como a luz da cena (chão, mato e árvores recebem a luz: materiais Lambert), hordas de tamanhos e
// velocidades diferentes chegando pelas trilhas de bicho e pela mata — o fogo que chamou o helicóptero chamou todos eles.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { fpCamera } from './tiles.js';
import { montarSandbox } from './cena.js';
import { fire } from './sets.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const RH = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const ler = async u => (await fetch(u)).json();
const angulo = (a, b, t) => a + ((((b - a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI) * t;   // giro pelo lado mais curto

// ---------- cenário ----------
const CENA = await ler('./assets/sandbox/acampamentoHelicoptero.cena.json');
const CATALOGO = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const MAPA = await montarSandbox({ ...CENA, clima: null }, CATALOGO);
if (MAPA.faltando.length) console.warn('heli: itens que o vídeo não sabe colocar:', MAPA.faltando);
const O = 500.5, W = (x, z) => ({ x: O + x, z: O + z });   // ladrilho da Sandbox → mundo
const CC = W(40, 41), FOGO = W(41.6, 42.6), SENTA = W(41.1, 43.75), CLAREIRA = W(45.0, 42.6), R_ACAMP = 7.2;
const NMAPA = CENA.largura;
// as mesmas trilhas do gerador do mapa (rumo em graus e curva): ponto da trilha i a r m do meio do acampamento
const TRILHAS = [[-35, .10], [20, -.08], [95, .12], [150, -.10], [205, .07], [255, -.12], [310, .09]];
const trilha = (i, r) => { const [g, cur] = TRILHAS[i], s = r - R_ACAMP + 1, a = g * Math.PI / 180 + cur * s / 10 * Math.sin(s / 7 + i); return { x: CC.x + Math.sin(a) * r, z: CC.z + Math.cos(a) * r }; };
const noMapa = p => p.x - O > 1.5 && p.x - O < NMAPA - 1.5 && p.z - O > 1.5 && p.z - O < NMAPA - 1.5;

// luz coerente: chão, mato, árvores e a cabana do jogo recebem a luz da fogueira e da lua (Lambert, como no Perdido)
{ const troca = new Map(); MAPA.C.G.traverse(m => { if (!m.isMesh || m.material.type !== 'MeshBasicMaterial' || !m.material.map) return;
    let n = troca.get(m.material); if (!n) { const b = m.material; n = new THREE.MeshLambertMaterial({ map: b.map, transparent: b.transparent, alphaTest: b.alphaTest, side: b.side, depthWrite: b.depthWrite, opacity: b.opacity, polygonOffset: b.polygonOffset, polygonOffsetFactor: b.polygonOffsetFactor, polygonOffsetUnits: b.polygonOffsetUnits }); troca.set(b, n); }
    m.material = n; m.receiveShadow = true; }); }
MAPA.C.G.traverse(m => { if (m.isMesh && !m.userData.tile) { m.castShadow = true; m.receiveShadow = true; } });   // objetos 3D do acampamento: sombra da fogueira

// ---------- linha do tempo dele (s) ----------
const Q = s => s * 30;
const UP = Q(12.6), UP_FIM = UP + 70, ANDA = Q(15.0), CHEGA = Q(18.3), GRITA = Q(18.6), PARA = Q(28.6), VIRA = Q(30.6);
const RY_FOGO = Math.atan2(FOGO.x - SENTA.x, FOGO.z - SENTA.z), RY_ANDA = Math.atan2(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const RUMO = .45, RY_VEM = RUMO + Math.PI, RY_VAI = RUMO, RY_MATA = 2.75;   // o helicóptero passa no rumo .45; o barulho na mata vem do nordeste
const PASSO_W = .065;
const LEN = Math.hypot(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const andou = f => clamp((f - ANDA) / (CHEGA - ANDA)) * LEN;
const posS = f => { const u = andou(f) / LEN; return { x: lerp(SENTA.x, CLAREIRA.x, u), z: lerp(SENTA.z, CLAREIRA.z, u) }; };
const ryS = f => { if (f < UP_FIM) return RY_FOGO; if (f < ANDA) return angulo(RY_FOGO, RY_ANDA, sm((f - UP_FIM) / 18));
  if (f < CHEGA - 10) return RY_ANDA; if (f < Q(22.4)) return angulo(RY_ANDA, RY_VEM, sm((f - CHEGA + 10) / 26));
  if (f < VIRA) return angulo(RY_VEM, RY_VAI, sm((f - Q(22.4)) / Q(5.4))); return angulo(RY_VAI, RY_MATA, sm((f - VIRA) / Q(2.2))); };
const TRECHOS = [
  [0, 0, f => ['s_sitground', f * .5, true]],
  [UP, 8, f => ['s_sitground_in', 70 - (f - UP), false]],   // levantar = sentar ao contrário (o jogo não tem clipe de levantar do chão)
  [UP_FIM, 10, f => ['s_lookup', 0, false, null, ['s_idle', f - UP_FIM, true, .5]]],   // olha o céu (Bob_LookUp do jogo)
  [ANDA, 10, f => ['s_walk', andou(f) / PASSO_W, true]],
  [GRITA, 10, f => ['s_shout', f - GRITA, false]],          // grita e acena (Bob_EmoteShout, Bob_EmoteWaveHi/Hi02): um grito por fala
  [Q(20.1), 10, f => ['s_shout', f - Q(20.1), false]],
  [Q(21.5), 12, f => ['s_wavehi2', f - Q(21.5), true]],
  [Q(22.9), 10, f => ['s_shout', f - Q(22.9), false]],
  [Q(24.4), 12, f => ['s_wavehi', f - Q(24.4), true]],
  [Q(27.2), 16, f => ['s_lookup', 0, false, null, ['s_idle', f, true, .4]]],
  [PARA, 14, f => ['s_idle', f - PARA, true, null, ['s_breath', (f - PARA) * .7, true, .45]]],
  [Q(36.2), 12, f => ['s_idle', f - PARA, true, null, ['s_breath', (f - PARA) * 1.4, true, .9]]]];   // respiração curta: medo
const clipS = f => { let k = 0; TRECHOS.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = TRECHOS[k][2](f), b = TRECHOS[k][1]; if (k > 0 && f - TRECHOS[k][0] < b) { const p = TRECHOS[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - TRECHOS[k][0]) / b)]; } return c; };
const olharS = f => .8 * (sm((f - Q(30.0)) / 30) - sm((f - Q(31.4)) / 24));   // ouve o galho atrás antes de virar

// ---------- zumbis ----------
// (1) os que já estavam na mata, parados atrás das árvores grandes (ele não vê): depois do helicóptero, saem para a luz da fogueira.
//     O 0 é o do plano "pelos olhos do zumbi" (logo atrás dele, sentado).
const VIGIA = [RY_FOGO + Math.PI, RY_MATA - .55, RY_MATA, RY_MATA + .5, RY_MATA + 1.15, RY_MATA - 1.25, RY_MATA + .25];
const VIG = VIGIA.map((a, k) => { const r = 9.6 + RH(k + 5) * 1.6, ref = k === 0 ? SENTA : CLAREIRA, x0 = ref.x + Math.sin(a) * r, z0 = ref.z + Math.cos(a) * r, rf = 6.4 + RH(k + 9) * 1.1;
  return { x0, z0, xf: ref.x + Math.sin(a) * rf, zf: ref.z + Math.cos(a) * rf, t0: Q(k === 0 ? 31.5 : 27.5 + RH(k + 12) * 3), v: (.3 + RH(k + 14) * .12) / 30, ry0: a + Math.PI + (RH(k + 16) - .5) * .6 }; });
// (2) hordas (Bruno: "várias hordas, em velocidades e quantidades diferentes"): trilha (ou mata: tr = -1 com rumo a), quantos, m/s, início,
//     e a que distância do meio do acampamento a cabeça da horda está no fim (50 s); largura da coluna (m)
const HORDAS = [
  { tr: 0, n: 61, v: .42, t0: 23.5, fim: 10, larg: 2.2 }, { tr: 1, n: 22, v: .62, t0: 24.5, fim: 9.4, larg: 1.2 },
  { tr: 2, n: 74, v: .30, t0: 22.8, fim: 13, larg: 2.8 }, { tr: 3, n: 14, v: .74, t0: 26.0, fim: 9.2, larg: 1 },
  { tr: 4, n: 48, v: .36, t0: 23.0, fim: 11.5, larg: 2.2 }, { tr: 5, n: 35, v: .50, t0: 25.0, fim: 10.5, larg: 1.8 },
  { tr: 6, n: 64, v: .27, t0: 22.4, fim: 15, larg: 3 }, { tr: -1, a: 1.05, n: 19, v: .33, t0: 24.0, fim: 12.5, larg: 4 },
  { tr: -1, a: 4.0, n: 16, v: .40, t0: 24.6, fim: 12, larg: 4 }, { tr: -1, a: 5.75, n: 13, v: .55, t0: 25.4, fim: 10.5, larg: 3 }];
const rumoMata = (a, r) => ({ x: CC.x + Math.sin(a) * r, z: CC.z + Math.cos(a) * r });
const MEMBROS = [];   // { h, k, dr, lat, v, t0 }: dr = atraso na coluna (m), lat = deslocamento lateral (m)
HORDAS.forEach((H, hi) => { const linhas = Math.max(1, Math.round(H.larg / .9));
  for (let j = 0; j < H.n; j++) { const fila = Math.floor(j / linhas), s = MEMBROS.length;
    MEMBROS.push({ h: hi, dr: fila * (.75 + RH(s + 200) * .6) + RH(s + 210) * .5, lat: ((j % linhas) - (linhas - 1) / 2) * .9 + (RH(s + 220) - .5) * .5, v: H.v * (.86 + RH(s + 230) * .28) / 30, t0: Q(H.t0 + RH(s + 240) * 1.4) }); } });
const ptHorda = (H, r, lat) => { const p = H.tr >= 0 ? trilha(H.tr, r) : rumoMata(H.a, r), q = H.tr >= 0 ? trilha(H.tr, r + .5) : rumoMata(H.a, r + .5);
  const dx = q.x - p.x, dz = q.z - p.z, L = Math.hypot(dx, dz) || 1; return { x: p.x - dz / L * lat, z: p.z + dx / L * lat, ry: Math.atan2(-dx, -dz) }; };
const rMax = (H, lat) => { let r = 38; while (r > 12 && !noMapa(ptHorda(H, r, lat))) r -= .5; return r; };
MEMBROS.forEach(m => { const H = HORDAS[m.h]; m.r0 = Math.min(H.fim + m.dr + m.v * 30 * (50 - (m.t0 / 30)), rMax(H, m.lat)); });
const NZ = VIG.length + MEMBROS.length, ZS = [...Z]; for (let i = Z.length; i < NZ; i++) ZS.push(PZ.zumbiPZ(i, scene));
ZS.forEach(z => z.g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }));
const ZCLIP = ['z_walk', 'z_walk2', 'z_walk3'], ZPASSO = [.0406, .0347, .0472];
const naZ = (k, f) => {
  if (k < VIG.length) { const T = VIG[k], dx = T.xf - T.x0, dz = T.zf - T.z0, L = Math.hypot(dx, dz), d = Math.min(Math.max(0, f - T.t0) * T.v, L);
    return { x: T.x0 + dx / L * d, z: T.z0 + dz / L * d, ry: angulo(T.ry0, Math.atan2(dx, dz), sm((f - T.t0) / 30)), d, anda: f > T.t0 && d < L - .02 }; }
  const m = MEMBROS[k - VIG.length], H = HORDAS[m.h], d = Math.max(0, f - m.t0) * m.v, r = Math.max(R_ACAMP + 1.2, m.r0 - d), p = ptHorda(H, r, m.lat);
  return { x: p.x, z: p.z, ry: f < m.t0 ? p.ry + (RH(k + 300) - .5) * 2.4 : angulo(p.ry + (RH(k + 300) - .5) * 2.4, p.ry, sm((f - m.t0) / 24)), d, anda: f > m.t0 && r > R_ACAMP + 1.25 }; };
window.__zumbis = f => ZS.map((_, k) => { const q = naZ(k, f * 30); return Math.hypot(q.x - CC.x, q.z - CC.z).toFixed(1); });   // conferência

// ---------- luz: noite muito escura; a fogueira é a luz da cena ----------
const COR = '#121927', NEVOA = new THREE.Fog(COR, 6, 30);
scene.fog = NEVOA; scene.background = new THREE.Color(COR);
const LUZ_FOGO = new THREE.PointLight('#ff8a3a', 0, 20, 1.6); LUZ_FOGO.castShadow = true; LUZ_FOGO.shadow.mapSize.set(1024, 1024); LUZ_FOGO.shadow.bias = -.004; LUZ_FOGO.shadow.camera.near = .2; scene.add(LUZ_FOGO);
const BRUMA = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  for (let k = 0; k < 14; k++) { const cx = 30 + RH(k + 700) * 68, cy = 40 + RH(k + 710) * 48, r = 18 + RH(k + 720) * 26, g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(130,145,172,.26)'); g.addColorStop(1, 'rgba(130,145,172,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(c); })();
const NUVENS = [];   // bruma rente ao chão, entre os troncos em volta da clareira (o fogo não chega nela: fica fria)
for (let k = 0; k < 130; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRUMA, transparent: true, depthWrite: false, fog: true }));
  const a = RH(k + 3810) * Math.PI * 2, r = R_ACAMP + 1 + Math.pow(RH(k + 3820), .8) * 20; sp.userData = { op: .4 + RH(k + 800) * .35, v: .004 + RH(k + 840) * .006,
    p: V(CC.x + Math.cos(a) * r, .3 + RH(k + 3830) * 1.6, CC.z + Math.sin(a) * r) };
  const e = 4 + RH(k + 3850) * 5; sp.scale.set(e * 1.8, e * .45, 1); scene.add(sp); NUVENS.push(sp); }
const bruma = (f, o) => NUVENS.forEach((sp, k) => { const p = sp.userData.p; sp.position.set(p.x + Math.sin(f * sp.userData.v + k) * 1.6, p.y, p.z + Math.cos(f * sp.userData.v * .7 + k) * 1.2);
  const dc = sp.position.distanceTo(o), alto = lerp(1, .15, sm((o.y - 4) / 12));   // do alto vira mancha: quase some
  sp.material.opacity = sp.userData.op * alto * sm((dc - 4) / 6); });
// fogo vivo: três ritmos somados e um "sopro" lento (a luz respira nos troncos em volta)
const chama = f => .55 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .15 * Math.sin(f * 5.1 + 2) + .25 * Math.sin(f * .11);
const luz = f => { hemi.color.set('#3a4a6e'); hemi.groundColor.set('#0a0908'); hemi.intensity = .55; sun.color.set('#8ea2d2'); sun.intensity = .55;
  const t = chama(f); LUZ_FOGO.intensity = 26 * (1 + .12 * t); LUZ_FOGO.position.set(FOGO.x + Math.sin(f * .7) * .05, .75 + .04 * t, FOGO.z + Math.cos(f * .9) * .05); };

// ---------- mundo no quadro f ----------
const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const mundo = f => { luz(f); MAPA.atualizar(f); fire(FOGO.x, FOGO.z, f, { k: 1.25 });
  const p = posS(f); pose(S, { x: p.x, z: p.z, ry: ryS(f), clip: clipS(f) }); S.olhar = olharS(f); S.g.visible = true;
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; PZ.apoiar(S, 0); semCabeca(false);
  ZS.forEach((z, k) => { const q = naZ(k, f), pz = k < VIG.length ? q.d : q.d + k * 3;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: q.anda ? [ZCLIP[k % 3], pz / ZPASSO[k % 3] + k * 7, true] : ['z_idle', f * .6 + k * 5, true] }); PZ.apoiar(z, 0); z.g.visible = true; });
  sun.position.set(CC.x - 10, 30, CC.z - 14); sun.target.position.set(CC.x, 0, CC.z); sun.target.updateMatrixWorld();
  return p; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
// sprite do jogo (árvore, moita, capim) colado na câmera ou entre ela e o alvo vira cartão: some o plano todo (medido antes, como no Perdido)
const PLACAS = []; MAPA.C.G.updateMatrixWorld(true); MAPA.C.G.traverse(m => { if (m.isMesh && m.userData.base && m.userData.tile) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
  PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone()), (bb.max.x - bb.min.x) / 2 * Math.abs(m.scale.x), bb.max.y * Math.abs(m.scale.y), true]); } });
MAPA.C.G.children.forEach(o => { if (/^(floors|blends|walls)/.test(o.userData.tile || '') || PLACAS.some(([m]) => m === o)) return; const b = new THREE.Box3().setFromObject(o); if (b.isEmpty() || b.max.y < .25) return;
  const c = b.getCenter(new THREE.Vector3()); PLACAS.push([o, c, Math.min(.6, Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2), b.max.y, false]); });
PLACAS.forEach(([m]) => { const t = m.material?.map; if (t && t.magFilter !== THREE.LinearFilter) { t.magFilter = THREE.LinearFilter; t.needsUpdate = true; } });   // sprite ampliado: suave, sem mosaico
let MEDIR = null, OCULTAS = null; const OCULTAS_PLANO = {};
const tapa = (b, o, a, meia) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (t < 0 || t > .97) return false; return Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) < meia * .85 + .35; };
const ELE = new THREE.Vector3();
const tapa3 = (b, o, a, meia, H) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (t < 0 || t > .985 || Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) > meia + 1.3) return false; return o.y + (a.y - o.y) * t < H * 1.7; };   // margem: a árvore deitada cobre mais
// do alto (helicóptero, abertura, final) a árvore do jogo em pé vira um risco fino: ela deita para a câmera, como o desenho isométrico do jogo
const inclina = o => { const k = .6 * sm((o.y - 8) / 14); PLACAS.forEach(([m, b, , , giram]) => { if (!giram) return; const ry = Math.atan2(o.x - b.x, o.z - b.z);
  m.rotation.set(-Math.atan2(o.y - b.y, Math.hypot(o.x - b.x, o.z - b.z)) * k, ry, 0, 'YXZ'); }); };
const ocultasDo = (i, fn, f0, len, c) => { if (OCULTAS_PLANO[i]) return OCULTAS_PLANO[i]; MEDIR = [];
  for (let l = 0; l <= len; l += 4) fn(l, f0 + l, len, c); fn(len, f0 + len, len, c); const pts = MEDIR; MEDIR = null; const set = new Set();
  PLACAS.forEach(([m, b, meia], k) => { if (pts.some(([o, al]) => o.y <= 6 && (tapa(b, o, al, meia) || Math.hypot(b.x - o.x, b.z - o.z) < 2.2 + meia))) set.add(k); });
  return (OCULTAS_PLANO[i] = set); };
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f));
  if (MEDIR) { MEDIR.push([o.clone(), alvo.clone()]); return; }
  livre(o, alvo, fov);
  if (o.y <= 6) { if (OCULTAS) PLACAS.forEach(([m], i) => { m.visible = !OCULTAS.has(i); }); }
  else PLACAS.forEach(([m, b, meia, H]) => {   // câmera no alto: decide a cada quadro; só sai o que tapa a linha de visão na altura da copa
    m.visible = !(tapa3(b, o, alvo, meia, H) || tapa3(b, o, ELE.set(S.g.position.x, 1, S.g.position.z), meia, H) || (o.y < 17 && Math.hypot(b.x - o.x, b.z - o.z) < 2.2 + meia)); });   // nem o alvo nem ele ficam tapados
  const d = o.distanceTo(alvo), alto = sm((o.y - 8) / 30);   // de perto a mata some no escuro logo atrás; do alto (helicóptero, final) a neblina abre
  NEVOA.near = lerp(d * .4 + 2, d * .7, alto); NEVOA.far = lerp(d + 11 + d * .25, d * 1.5 + 30, alto); bruma(f, o); fpCamera(camP); inclina(o);
  const lua = sm((o.y - 5) / 22); const fp = o.distanceTo(cabeca()) < .5 ? 1.7 : 1;   // pelos olhos dele, de costas para o fogo, a vista se acostuma ao escuro
  scene.background.set(fp > 1 ? '#2b3852' : COR);   // céu de lua atrás das copas (silhueta)
  hemi.intensity = .85 * (1 + 1.6 * lua) * fp; sun.intensity = .8 * (1 + 2.4 * lua) * fp; };   // do alto o olho se acostuma: a lua desenha as copas e as hordas
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
const MARCOS = { fogo: () => V(FOGO.x, 0, FOGO.z), mata: () => { const z = naZ(2, FQ); return V(z.x, 0, z.z); } };
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
let FQ = 0;   // quadro atual: a frente dele (k.ry) muda ao longo do curta
const CAM = criarCameras({ mundo: f => { FQ = f; return mundo(f); }, olhar, cabeca, semCabeca, get ry() { return ryS(FQ); }, treme: a => { TREME = a; },
  zumbi: (f, i) => naZ(i, f), marco: n => MARCOS[n]() });
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { FQ = f; OCULTAS = ocultasDo(i, fn, f - lf, len, c); FQ = f; if (i < TAKES.length - 1) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
