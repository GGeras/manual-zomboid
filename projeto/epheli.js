// CURTA "Helicóptero" (13/12) — skill cinema-3d. Só o MUNDO: o mapa da Sandbox "Acampamento do helicóptero"
// (assets/sandbox/acampamentoHelicoptero.cena.json, cópia adaptada do cenario.sb_acampamentoMata) montado pelo cena.js,
// fogueira acesa (sets.js fire), noite com neblina 3D, o caçador do curta (epheli.cfg.js) e zumbis do jogo vindo da mata.
// O helicóptero NUNCA aparece (no jogo ele é invisível: só o som) — a câmera "aereo" é o ponto de vista dele.
// Uma linha do tempo contínua (mundo(f)); cada plano do epheli.plano.json só escolhe a câmera.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { fpCamera, tileLuz } from './tiles.js';
import { montarSandbox } from './cena.js';
import { fire } from './sets.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const RH = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const ler = async u => (await fetch(u)).json();
const angulo = (a, b, t) => a + ((((b - a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI) * t;   // giro pelo lado mais curto

// ---------- cenário: o mapa da Sandbox (neblina da cena trocada pela neblina 3D do curta) ----------
const CENA = await ler('./assets/sandbox/acampamentoHelicoptero.cena.json');
const CATALOGO = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const MAPA = await montarSandbox({ ...CENA, clima: null }, CATALOGO);
if (MAPA.faltando.length) console.warn('heli: itens que o vídeo não sabe colocar:', MAPA.faltando);
const O = 500.5, W = (x, z) => ({ x: O + x, z: O + z });   // ladrilho da Sandbox → mundo
const FOGO = W(33.6, 34.6), SENTA = W(33.1, 35.75), CLAREIRA = W(38.6, 40.6);

// ---------- linha do tempo dele (s) ----------
const Q = s => s * 30;
const UP = Q(11.4), UP_FIM = UP + 70, ANDA = Q(14.6), CHEGA = Q(19.4), GRITA = Q(19.6), PARA = Q(30.2), VIRA = Q(37.0);
const RY_FOGO = Math.atan2(FOGO.x - SENTA.x, FOGO.z - SENTA.z), RY_ANDA = Math.atan2(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const RUMO = .45, RY_VEM = RUMO + Math.PI, RY_VAI = RUMO, RY_MATA = -.75;   // o helicóptero vem do lago (norte) e some no sul; os zumbis vêm do sudoeste
const PASSO_W = .065;   // m por quadro do s_walk
const andou = f => clamp((f - ANDA) / (CHEGA - ANDA)) * Math.hypot(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const posS = f => { const d = andou(f), u = d / Math.hypot(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z) || 0; return { x: lerp(SENTA.x, CLAREIRA.x, u), z: lerp(SENTA.z, CLAREIRA.z, u) }; };
const ryS = f => { if (f < UP_FIM) return RY_FOGO; if (f < ANDA) return angulo(RY_FOGO, RY_ANDA, sm((f - UP_FIM) / 20));
  if (f < CHEGA - 10) return RY_ANDA; if (f < Q(24)) return angulo(RY_ANDA, RY_VEM, sm((f - CHEGA + 10) / 24));
  if (f < VIRA) return angulo(RY_VEM, RY_VAI, sm((f - Q(24)) / Q(5.5))); return angulo(RY_VAI, RY_MATA, sm((f - VIRA) / Q(2.6))); };
const TRECHOS = [
  [0, 0, f => ['s_sitground', f * .5, true]],
  [UP, 8, f => ['s_sitground_in', 70 - (f - UP), false]],   // levantar = sentar ao contrário (o jogo não tem clipe de levantar do chão)
  [UP_FIM, 10, f => ['s_lookup', 0, false, null, ['s_idle', f - UP_FIM, true, .5]]],   // olha o céu (Bob_LookUp do jogo)
  [ANDA, 10, f => ['s_walk', andou(f) / PASSO_W, true]],
  // grita e acena para o céu (Bob_EmoteShout, Bob_EmoteWaveHi/Hi02 do jogo): um grito em cada fala (a3, a4, a5)
  [GRITA, 10, f => ['s_shout', f - GRITA, false]],
  [Q(21.3), 10, f => ['s_shout', f - Q(21.3), false]],
  [Q(23.0), 12, f => ['s_wavehi2', f - Q(23.0), true]],
  [Q(24.3), 10, f => ['s_shout', f - Q(24.3), false]],
  [Q(26.0), 12, f => ['s_wavehi', f - Q(26.0), true]],
  [Q(29.0), 16, f => ['s_lookup', 0, false, null, ['s_idle', f, true, .4]]],
  [PARA, 14, f => ['s_idle', f - PARA, true, null, ['s_breath', (f - PARA) * .7, true, .45]]]];
const clipS = f => { let k = 0; TRECHOS.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = TRECHOS[k][2](f), b = TRECHOS[k][1]; if (k > 0 && f - TRECHOS[k][0] < b) { const p = TRECHOS[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - TRECHOS[k][0]) / b)]; } return c; };
// cabeça: olha o céu atrás dele enquanto o som passa
const olharS = f => .8 * (sm((f - Q(31.6)) / 40) - sm((f - Q(35)) / 30));

// ---------- zumbis: parados na mata até o helicóptero passar; o barulho puxa todos para ele ----------
const NZ = 36, ZS = [...Z]; for (let i = Z.length; i < NZ; i++) ZS.push(PZ.zumbiPZ(i, scene));
const ZCLIP = ['z_walk', 'z_walk2', 'z_walk3'], ZPASSO = [.0406, .0347, .0472];
const ZTRAJ = ZS.map((z, k) => { const a = RY_MATA + (RH(k + 10) - .5) * 3.6, u = { x: Math.sin(a), z: Math.cos(a) };
  let r = 17 + RH(k + 20) * 14; const borda = t => { const x = CLAREIRA.x + u.x * t - O, zz = CLAREIRA.z + u.z * t - O; return x > 2 && x < 62 && zz > 20 && zz < 62; };
  while (r > 12 && !borda(r)) r -= .5;
  return { x0: CLAREIRA.x + u.x * r, z0: CLAREIRA.z + u.z * r, t0: Q(21.5 + RH(k + 30) * 5), v: (.32 + RH(k + 40) * .2) / 30, ry0: a + Math.PI + (RH(k + 50) - .5) * 2 }; });
const naZ = (k, f) => { const T = ZTRAJ[k], dx = CLAREIRA.x - T.x0, dz = CLAREIRA.z - T.z0, L = Math.hypot(dx, dz), d = Math.min(Math.max(0, f - T.t0) * T.v, L - 2.6);
  const ry = angulo(T.ry0, Math.atan2(dx, dz), sm((f - T.t0) / 30)); return { x: T.x0 + dx / L * d, z: T.z0 + dz / L * d, ry, d }; };
window.__distZ = () => ZTRAJ.map((_, k) => Math.hypot(naZ(k, 50 * 30).x - CLAREIRA.x, naZ(k, 50 * 30).z - CLAREIRA.z).toFixed(1));   // conferência: distância de cada zumbi no fim

// ---------- luz: noite de lua, fogueira; neblina 3D (perto nítido, longe some) ----------
const COR = '#18202c', NEVOA = new THREE.Fog(COR, 6, 30);
scene.fog = NEVOA; scene.background = new THREE.Color(COR);
const BRUMA = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  for (let k = 0; k < 14; k++) { const cx = 30 + RH(k + 700) * 68, cy = 40 + RH(k + 710) * 48, r = 18 + RH(k + 720) * 26, g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(170,182,200,.22)'); g.addColorStop(1, 'rgba(170,182,200,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(c); })();
const NUVENS = [];
for (let k = 0; k < 150; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRUMA, transparent: true, depthWrite: false, fog: true }));
  const a = RH(k + 3810) * Math.PI * 2, r = 4 + Math.pow(RH(k + 3820), .7) * 28; sp.userData = { op: .45 + RH(k + 800) * .35, v: .004 + RH(k + 840) * .006,
    p: V(CLAREIRA.x - 2 + Math.cos(a) * r, .3 + RH(k + 3830) * (r > 12 ? 2.4 : 1), CLAREIRA.z - 2 + Math.sin(a) * r) };
  const e = 4 + RH(k + 3850) * 5; sp.scale.set(e * 1.8, e * .45, 1); scene.add(sp); NUVENS.push(sp); }
const bruma = (f, o, al) => NUVENS.forEach((sp, k) => { const p = sp.userData.p; sp.position.set(p.x + Math.sin(f * sp.userData.v + k) * 1.6, p.y, p.z + Math.cos(f * sp.userData.v * .7 + k) * 1.2);
  const dc = sp.position.distanceTo(o), ds = Math.hypot(sp.position.x - al.x, sp.position.z - al.z), alto = lerp(1, .22, sm((o.y - 4) / 12));   // do alto vira mancha: quase some
  sp.material.opacity = sp.userData.op * alto * sm((dc - 4) / 6) * (.3 + .7 * sm((ds - 2) / 3)); });
const luz = () => { hemi.color.set('#7f90b4'); hemi.groundColor.set('#1c1a16'); hemi.intensity = 1.75; sun.color.set('#9fb2dc'); sun.intensity = 1.6; tileLuz('#8b98b2'); };

// ---------- mundo no quadro f ----------
const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const mundo = f => { luz(); MAPA.atualizar(f); fire(FOGO.x, FOGO.z, f, { k: 1 });
  const p = posS(f); pose(S, { x: p.x, z: p.z, ry: ryS(f), clip: clipS(f) }); S.olhar = olharS(f); S.g.visible = true;
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; PZ.apoiar(S, 0); semCabeca(false);
  ZS.forEach((z, k) => { const q = naZ(k, f), anda = f > ZTRAJ[k].t0 && q.d < Math.hypot(CLAREIRA.x - ZTRAJ[k].x0, CLAREIRA.z - ZTRAJ[k].z0) - 2.7;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: anda ? [ZCLIP[k % 3], q.d / ZPASSO[k % 3] + k * 7, true] : ['z_idle', f * .6 + k * 5, true] }); PZ.apoiar(z, 0); z.g.visible = true; });
  sun.position.set(p.x - 6, 16, p.z - 8); sun.target.position.set(p.x, 0, p.z); sun.target.updateMatrixWorld();
  return p; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
// sprite do jogo (árvore, moita, capim) colado na câmera ou entre ela e ele vira cartão pixelado: some o plano todo (medido antes, como no Perdido)
const PLACAS = []; MAPA.C.G.updateMatrixWorld(true); MAPA.C.G.traverse(m => { if (m.isMesh && m.userData.base && m.userData.tile) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
  PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone()), (bb.max.x - bb.min.x) / 2 * Math.abs(m.scale.x)]); } });
// objetos 3D do acampamento (espeto da fogueira, lenha, móveis) também saem quando ficam entre a câmera e ele
MAPA.C.G.children.forEach(o => { if (/^(floors|blends|walls)/.test(o.userData.tile || '') || PLACAS.some(([m]) => m === o)) return; const b = new THREE.Box3().setFromObject(o); if (b.isEmpty() || b.max.y < .25) return;
  const c = b.getCenter(new THREE.Vector3()); PLACAS.push([o, c, Math.min(.6, Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2)]); });
let MEDIR = null, OCULTAS = null; const OCULTAS_PLANO = {};
const tapa = (b, o, a, meia) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (t < 0 || t > .97) return false; return Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) < meia * .85 + .35; };
const ocultasDo = (i, fn, f0, len, c) => { if (OCULTAS_PLANO[i]) return OCULTAS_PLANO[i]; MEDIR = [];
  for (let l = 0; l <= len; l += 4) fn(l, f0 + l, len, c); fn(len, f0 + len, len, c); const pts = MEDIR; MEDIR = null; const set = new Set();
  PLACAS.forEach(([m, b, meia], k) => { if (pts.some(([o, al]) => (o.y < 6 && tapa(b, o, al, meia)) || (o.y < 6 && Math.hypot(b.x - o.x, b.z - o.z) < 3 + meia))) set.add(k); });
  return (OCULTAS_PLANO[i] = set); };
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f));
  if (MEDIR) { MEDIR.push([o.clone(), alvo.clone()]); return; }
  livre(o, alvo, fov); if (OCULTAS) PLACAS.forEach(([m], i) => { m.visible = !OCULTAS.has(i); });
  const d = o.distanceTo(alvo); NEVOA.near = d * .35 + 2; NEVOA.far = d + 16 + d * .3; bruma(f, o, alvo); fpCamera(camP); };
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
let FQ = 0;   // quadro atual: a frente dele (k.ry) muda ao longo do curta
const CAM = criarCameras({ mundo: f => { FQ = f; return mundo(f); }, olhar, cabeca, semCabeca, get ry() { return ryS(FQ); }, treme: a => { TREME = a; }, zumbi: (f, i) => naZ(i, f) });
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { FQ = f; OCULTAS = ocultasDo(i, fn, f - lf, len, c); FQ = f; if (i < TAKES.length - 1) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
