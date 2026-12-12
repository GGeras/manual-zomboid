// CURTA "Perdido na mata" (12/12) — tudo do jogo e do catálogo: floresta (cenarios.js, modo 1ª pessoa: árvores giram para a câmera),
// chuva (sets.js rain + poças cenarios.js pocas/chuvaChao), sobrevivente PZ.SOBREVIVENTE com a mochila do jogo, zumbis do jogo.
// Clipes do jogo: s_sitground, s_sitground_in (tocado ao contrário = levantar), s_breath, s_walkslow, s_painhead; zumbis z_walk/z_walk2/z_walk4.
// A cena é UMA linha do tempo contínua (ele e os zumbis andam no mundo); cada plano só escolhe a câmera: mapa por cima, 3ª pessoa e 1ª pessoa.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { modoFP, fpCamera, tileLuz } from './tiles.js';
import { floresta, raio } from './cenarios.js';
import { rain } from './sets.js';
const { clamp, lerp, easeOut } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };

// ---------- floresta (nicho "Mata e sobrevivência") ----------
modoFP(true);   // antes de montar: árvores e mato em pé, girando para a câmera livre
// direção em que ele anda: para o fundo fechado da mata (-i, -j). Trilha livre de árvores grandes no caminho.
const DIR = new THREE.Vector2(-1, -.8).normalize(), RY = Math.atan2(DIR.x, DIR.y), BK = V(-DIR.x, 0, -DIR.y);
const TRILHA = [];
for (let k = 1; k <= 11; k++) { const i = Math.round(DIR.x * k), j = Math.round(DIR.y * k); [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1]].forEach(([a, b]) => TRILHA.push([i + a, j + b])); }
const F = floresta(150, 150, { livre: TRILHA }), A = (i, j) => F.C.at(i, j);
const P0 = A(0, 0);

// ---------- personagem e zumbis integrados à luz (doc 16 §1.3) ----------
const SOMBRA_MAT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,.8)'); g.addColorStop(.45, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); })();
const NZ = 7, ZS = Z.slice(0, NZ);
[S, ...ZS].forEach(h => { h.g.traverse(m => { if (m.isMesh && m.material && m.material.emissiveMap) { m.material = m.material.clone(); m.material.emissiveIntensity = h === S ? .035 : .07; m.material.color.setRGB(.86, .83, .8); } });
  if (h.shadow) { h.shadow.material = SOMBRA_MAT; h.shadow.scale.setScalar(1.05); } });

// ---------- luz: dia de chuva, fechado (constante no vídeo todo; só o relâmpago do plano 4 pisca) ----------
const NEVOA = new THREE.Fog('#4b535b', 12, 42);
let RAIO0 = 1e9;
const luzChuva = f => { const r = raio(f, RAIO0);
  hemi.color.set('#9ca8b6'); hemi.groundColor.set('#2c3128'); hemi.intensity = 1.85 + r * 2.2; sun.color.set('#b8c4d2'); sun.intensity = .6 + r * 1.2;
  scene.background.set('#4b535b'); scene.fog = NEVOA; tileLuz(r > .05 ? '#dde3ea' : '#a9b2ba'); };

// ---------- linha do tempo do mundo (quadros globais; cortes de window.__CUTS) ----------
const VEL = .5 / 30;   // m por quadro andando devagar (s_walkslow)
let TL = null;
const linha = () => { if (TL) return TL; const c = window.__CUTS;
  TL = { up: c[4] + 14, w1: c[5], dor: c[7] + 12, w2: c[8] }; TL.upEnd = TL.up + 70; TL.dorEnd = TL.dor + 76; RAIO0 = c[4] + 30; return TL; };
const andou = f => { const t = linha(); return VEL * (clamp(f - t.w1, 0, t.dor - t.w1) + Math.max(0, f - t.w2)); };
const posS = f => { const d = andou(f); return { x: P0.x + DIR.x * d, z: P0.z + DIR.y * d }; };
const clipS = f => { const t = linha();
  if (f < t.up) return ['s_sitground', f, true];
  if (f < t.upEnd) return ['s_sitground_in', 70 - (f - t.up), false];   // levantar = sentar ao contrário (o jogo não tem clipe de levantar do chão)
  if (f < t.w1) return ['s_breath', f - t.upEnd, true];
  if (f < t.dor) return ['s_walkslow', f - t.w1, true];
  if (f < t.dorEnd) return ['s_painhead', f - t.dor, false];
  if (f < t.w2) return ['s_breath', f - t.dorEnd, true];
  return ['s_walkslow', f - t.w2 + (t.dor - t.w1), true]; };
// zumbis: saem da mata atrás e dos lados dele e seguem devagar a posição dele (nunca chegam)
const ZINI = [[-80, 9.5], [-50, 8.6], [-22, 10.2], [0, 8.2], [24, 9.8], [52, 8.8], [82, 9.9]];
const ZV = [.2, .17, .21, .18, .2, .16, .21].map(v => v / 30);
const ZCLIP = ['z_walk', 'z_walk2', 'z_walk4'];
let ZTRAJ = null;
const trajetos = () => { if (ZTRAJ) return ZTRAJ; const N = Math.round(window.__DUR * 30) + 2, ba = Math.atan2(BK.x, BK.z);
  ZTRAJ = ZINI.map(([deg, r], k) => { const a = ba + deg * Math.PI / 180; let x = P0.x + Math.sin(a) * r, z = P0.z + Math.cos(a) * r, ry = a + Math.PI; const out = [];
    for (let f = 0; f < N; f++) { const p = posS(f), dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz);
      if (d > 5) { x += dx / d * ZV[k]; z += dz / d * ZV[k]; }
      let alvo = Math.atan2(dx, dz), dr = ((alvo - ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI; ry += dr * .06; out.push({ x, z, ry }); }
    return out; }); return ZTRAJ; };

const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
// põe o mundo no quadro f (igual em todos os planos)
const mundo = f => { luzChuva(f); F.C.show(); F.vida(f, 0, true); F.luar(0);
  const p = posS(f); pose(S, { x: p.x, z: p.z, ry: RY, clip: clipS(f) }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); semCabeca(false);
  trajetos().forEach((tr, k) => { const q = tr[Math.min(f, tr.length - 1)], z = ZS[k];
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: [ZCLIP[k % 3], f * .85 + k * 11, true] }); PZ.apoiar(z, 0); z.g.visible = true; });
  sun.position.set(p.x - 5, 14, p.z + 7); sun.target.position.set(p.x, 0, p.z); sun.target.updateMatrixWorld();
  return p; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);   // câmera na mão (respira)
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
const olhar = (olho, alvo, f, fov = 50, a = 0) => { livre(olho.clone().add(mao(f, a)).add(tremor(f)), alvo, fov); camP.position.copy(olho.clone().add(mao(f, a)).add(tremor(f))); fpCamera(camP);
  rain(alvo.x, alvo.z, f, 1); };
const FW = V(DIR.x, 0, DIR.y), LADO = V(DIR.y, 0, -DIR.x);   // frente dele / lado direito
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
// 1ª pessoa: cabeça escondida, olho no osso da cabeça; yaw/pitch relativos à frente dele
const primeira = (f, yaw, pitch, fov = 72) => { semCabeca(true); const o = cabeca().add(V(0, .1, 0)).addScaledVector(V(Math.sin(RY + yaw), 0, Math.cos(RY + yaw)), .2);
  const d = V(Math.sin(RY + yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(RY + yaw) * Math.cos(pitch)); olhar(o, o.clone().add(d), f, fov); };
const andando = (f, yaw, pitch) => { semCabeca(true); const fr = V(Math.sin(RY + yaw), 0, Math.cos(RY + yaw)), o = cabeca().add(V(0, .04, 0)).addScaledVector(fr, .16);
  const d = V(fr.x * Math.cos(pitch), Math.sin(pitch), fr.z * Math.cos(pitch)); olhar(o, o.clone().add(d), f, 84); };
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
const p01 = (lf, len) => lf / Math.max(len, 1);

const TAKES = [
  // 0 — MAPA, por cima: a clareira na chuva, ele pequeno sentado no meio; os zumbis saindo da mata. Desce devagar.
  (lf, f, len, c) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z);
    olhar(alvo.clone().addScaledVector(BK, lerp(11, 6.5, k)).add(V(0, lerp(17, 8.5, k), 0)), alvo, f, 50); },
  // 1 — 3ª PESSOA, baixa e de lado: sentado na lama, cabeça baixa, a chuva caindo nele
  (lf, f, len, c) => { const p = mundo(f), k = p01(lf, len), alvo = V(p.x, .55, p.z);
    olhar(alvo.clone().addScaledVector(LADO, lerp(2.3, 2.0, k)).addScaledVector(FW, 1.1).add(V(0, .05, 0)), alvo, f, 38, .006); },
  // 2 — 1ª PESSOA, sentado: olha para a esquerda, para a direita… só árvore. Joelhos no quadro.
  (lf, f, len, c) => { mundo(f); const yaw = lerp(0, -.85, sm((lf - 14) / 26)) + lerp(0, 1.6, sm((lf - 52) / 30)) - lerp(0, .75, sm((lf - 92) / 12));
    primeira(f, yaw, -.42 + sm((lf - 20) / 40) * .22 - sm((lf - 90) / 14) * .22, 74); },
  // 3 — PELOS ZUMBIS: por trás do ombro de um deles, ele ao fundo, sentado; os outros saindo entre as árvores
  (lf, f, len, c) => { const p = mundo(f), k = p01(lf, len), q = ZTRAJ[3][f], zp = V(q.x, 0, q.z), para = V(p.x - q.x, 0, p.z - q.z).normalize(), ld = V(para.z, 0, -para.x);
    olhar(zp.clone().addScaledVector(para, -1.25).addScaledVector(ld, .6).add(V(0, 1.7, 0)), V(p.x, .6, p.z).lerp(V(q.x, 1.2, q.z), .12), f, lerp(36, 30, k), .006); },
  // 4 — LEVANTA: câmera baixa na frente dele; ele se levanta devagar, cansado; trovão e clarão
  (lf, f, len, c) => { const p = mundo(f), k = p01(lf, len), alvo = V(p.x, lerp(.6, 1.15, sm((lf - 14) / 70)), p.z);
    olhar(V(p.x, 0, p.z).addScaledVector(FW, lerp(2.4, 2.1, k)).addScaledVector(LADO, .35).add(V(0, .4, 0)), alvo, f, 44); },
  // 5 — 1ª PESSOA andando para dentro da mata (o corpo no quadro), a cabeça baixa
  (lf, f, len, c) => { mundo(f); andando(f, Math.sin(lf / 24) * .1, -.9 + Math.sin(lf / 17) * .03); },
  // 6 — MAPA, por cima: ele entra na mata e os zumbis vêm atrás, em leque, devagar
  (lf, f, len, c) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z).addScaledVector(BK, 1.5);
    olhar(alvo.clone().addScaledVector(BK, lerp(10, 12, k)).add(V(0, lerp(10, 12.5, k), 0)), alvo, f, 50); },
  // 7 — 3ª PESSOA de frente (medo: câmera tremida): ele para, põe as mãos na cabeça; a câmera fecha nele
  (lf, f, len, c) => { const p = mundo(f), k = easeOut(p01(lf, len)), alvo = V(p.x, 1.35, p.z);
    TREME = .004 + .01 * sm((lf - 20) / 40);
    olhar(V(p.x, 1.45, p.z).addScaledVector(FW, lerp(2.6, 1.6, k)).addScaledVector(LADO, -.3), alvo, f, lerp(40, 32, k), .008); TREME = 0; },
  // 8 — MAPA final: a câmera sobe, ele some entre as árvores, os zumbis atrás; tudo vai para o preto
  (lf, f, len, c) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z);
    olhar(alvo.clone().addScaledVector(BK, lerp(6, 9, k)).add(V(0, lerp(7, 16, k), 0)), alvo, f, 48);
    PRETO.style.opacity = sm((lf - (len - 45)) / 40); },
];
run(TAKES.map((fn, i) => (lf, f, len, c) => { if (i < 8) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
