// CURTA "Perdido na mata" (12/12) — tudo do jogo e do catálogo: floresta (cenarios.js, modo 1ª pessoa: árvores giram para a câmera),
// chuva (sets.js rain), sobrevivente PZ.SOBREVIVENTE com a mochila do jogo, zumbis do jogo.
// Clipes do jogo: s_sitground, s_sitground_in (tocado ao contrário = levantar), s_breath, s_walkslow, s_painhead; zumbis z_walk/z_walk2/z_walk3.
// A cena é UMA linha do tempo contínua (ele e os zumbis andam no mundo); cada plano só escolhe a câmera: mapa por cima, 3ª pessoa e 1ª pessoa.
// v2 (Bruno, 12/12: "os zumbis parecem dançar parados"): o passo de cada um é a distância andada ÷ o passo medido do clipe (pé plantado,
// sem deslizar); eles nunca param com a animação de andar; transições entre clipes misturadas (mix do pz.js); ele olha para trás ao levantar.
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
for (let k = 1; k <= 13; k++) { const i = Math.round(DIR.x * k), j = Math.round(DIR.y * k); [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, -1]].forEach(([a, b]) => TRILHA.push([i + a, j + b])); }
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
const NEVOA = new THREE.Fog('#4f575f', 14, 52);
let RAIO0 = 1e9;
const luzChuva = f => { const r = raio(f, RAIO0);
  hemi.color.set('#a4b0be'); hemi.groundColor.set('#30352b'); hemi.intensity = 2.3 + r * 2.4; sun.color.set('#bcc8d6'); sun.intensity = .7 + r * 1.3;
  scene.background.set('#4f575f'); scene.fog = NEVOA; tileLuz(r > .05 ? '#eef2f6' : '#c3cbd3'); };

// ---------- linha do tempo do mundo (quadros globais; cortes de window.__CUTS) ----------
// passo medido no clipe (pé de apoio, m por quadro do clipe, 12/12): s_walkslow 0,046; z_walk 0,041; z_walk2 0,035; z_walk3 0,047
const PASSO_S = .0462, VEL = PASSO_S * .6;   // ele anda devagar: clipe a 60%, 0,83 m/s, pé plantado
let TL = null;
const linha = () => { if (TL) return TL; const c = window.__CUTS;
  TL = { up: c[4] + 14, w1: c[5], dor: c[7] + 12, w2: c[8] }; TL.upEnd = TL.up + 70; TL.dorEnd = TL.dor + 76; RAIO0 = c[4] + 26; return TL; };
const andou = f => { const t = linha(); return VEL * (clamp(f - t.w1, 0, t.dor - t.w1) + Math.max(0, f - t.w2)); };
const posS = f => { const d = andou(f); return { x: P0.x + DIR.x * d, z: P0.z + DIR.y * d }; };
const fase = f => andou(f) / PASSO_S;
// trechos de animação; a entrada de cada um se MISTURA com o anterior (sem tranco)
const TRECHOS = () => { const t = linha(); return [
  [0, 0, f => ['s_sitground', f * .6, true]],
  [t.up, 8, f => ['s_sitground_in', 70 - (f - t.up), false]],   // levantar = sentar ao contrário (o jogo não tem clipe de levantar do chão)
  [t.upEnd, 10, f => ['s_breath', f - t.upEnd, true]],
  [t.w1, 12, f => ['s_walkslow', fase(f), true]],
  [t.dor, 10, f => ['s_painhead', f - t.dor, false]],
  [t.dorEnd, 12, f => ['s_breath', f - t.dorEnd, true]],
  [t.w2, 12, f => ['s_walkslow', fase(f), true]]]; };
const clipS = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = L[k][2](f), b = L[k][1]; if (k > 0 && f - L[k][0] < b) c[4] = [...L[k - 1][2](f), 1 - sm((f - L[k][0]) / b)]; return c; };
// olhar para trás (por cima do clipe): depois de levantar ele vira a cabeça para os zumbis, e de novo no fim
const olharS = f => { const t = linha(); return 1.25 * (sm((f - t.upEnd + 4) / 14) - sm((f - t.w1 + 6) / 14)) - .9 * (sm((f - t.w2 - 70) / 16) - sm((f - t.w2 - 110) / 16)); };
// zumbis: saem da mata atrás e dos lados dele e seguem a posição dele; perto dele diminuem o ritmo (passo e deslocamento juntos)
const ZINI = [[-78, 15.5], [-48, 14.2], [-20, 16.2], [0, 14], [26, 15.8], [54, 14.6], [80, 16]];
const ZV = [.5, .44, .54, .47, .52, .42, .5].map(v => v / 30);
const ZCLIP = ['z_walk', 'z_walk2', 'z_walk3'], ZPASSO = [.0406, .0347, .0472];
let ZTRAJ = null;
const trajetos = () => { if (ZTRAJ) return ZTRAJ; const N = Math.round(window.__DUR * 30) + 2, ba = Math.atan2(BK.x, BK.z);
  ZTRAJ = ZINI.map(([deg, r], k) => { const a = ba + deg * Math.PI / 180; let x = P0.x + Math.sin(a) * r, z = P0.z + Math.cos(a) * r, ry = a + Math.PI, dist = 0; const out = [];
    for (let f = 0; f < N; f++) { const p = posS(f), dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), v = ZV[k] * (.35 + .65 * sm((d - 2.8) / 2.5));
      x += dx / d * v; z += dz / d * v; dist += v;
      const alvo = Math.atan2(dx, dz), dr = ((alvo - ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI; ry += dr * .05; out.push({ x, z, ry, fase: dist / ZPASSO[k % 3] + k * 7, d }); }
    return out; }); return ZTRAJ; };
window.__distZ = () => trajetos().map(tr => Math.min(...tr.map(q => q.d)).toFixed(2));   // conferência: menor distância de cada zumbi até ele

const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
// põe o mundo no quadro f (igual em todos os planos)
const mundo = f => { luzChuva(f); F.C.show(); F.vida(f, 0, true); F.luar(0);
  const p = posS(f); pose(S, { x: p.x, z: p.z, ry: RY, clip: clipS(f) }); S.olhar = olharS(f); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); semCabeca(false);
  trajetos().forEach((tr, k) => { const q = tr[Math.min(f, tr.length - 1)], z = ZS[k];
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: [ZCLIP[k % 3], q.fase, true] }); PZ.apoiar(z, 0); z.g.visible = true; });
  sun.position.set(p.x - 5, 14, p.z + 7); sun.target.position.set(p.x, 0, p.z); sun.target.updateMatrixWorld();
  return p; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);   // câmera na mão (respira)
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
// mato e árvore (sprites em pé) colados na câmera ou na linha entre a câmera e o alvo saem do quadro: a câmera nunca fica dentro de uma moita
// e nada tapa o personagem (meia largura do desenho, já que o sprite fica de frente para a câmera)
const PLACAS = []; F.C.G.updateMatrixWorld(true); F.C.G.traverse(m => { if (m.isMesh && m.userData.base && m.userData.tile) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
  PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone()), (bb.max.x - bb.min.x) / 2 * Math.abs(m.scale.x)]); } });
const tapa = (b, o, a, meia) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (Math.hypot(b.x - o.x, b.z - o.z) < 1.3) return true; if (t < 0 || t > .97) return false;
  return Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) < meia * .85 + .35; };
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f)); livre(o, alvo, fov);
  const al = TAPA_ALVO || alvo; PLACAS.forEach(([m, b, meia]) => { m.visible = !tapa(b, o, al, meia); }); fpCamera(camP); rain(alvo.x, alvo.z, f, 1); };
const FW = V(DIR.x, 0, DIR.y), LADO = V(DIR.y, 0, -DIR.x);   // frente dele / lado direito
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
// 1ª pessoa sentado: cabeça escondida, olho na frente do rosto; yaw/pitch relativos à frente dele
const primeira = (f, yaw, pitch, fov = 72) => { semCabeca(true); const o = cabeca().add(V(0, .1, 0)).addScaledVector(V(Math.sin(RY + yaw), 0, Math.cos(RY + yaw)), .2);
  const d = V(Math.sin(RY + yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(RY + yaw) * Math.cos(pitch)); olhar(o, o.clone().add(d), f, fov); };
// 1ª pessoa andando: olho acima e um pouco atrás da cabeça escondida, olhando para baixo e à frente: ombros, braços e botas no quadro
let TAPA_ALVO = null;   // 1ª pessoa: o alvo que não pode ser tapado é ele mesmo
const andando = (f, yaw, pitch) => { semCabeca(true); const fr = V(Math.sin(RY + yaw), 0, Math.cos(RY + yaw)), o = cabeca().add(V(0, .05, 0)).addScaledVector(fr, .14);
  const d = V(fr.x * Math.cos(pitch), Math.sin(pitch), fr.z * Math.cos(pitch)); olhar(o, o.clone().add(d), f, 86); };
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
const p01 = (lf, len) => lf / Math.max(len, 1);

const TAKES = [
  // 0 — MAPA, por cima: a clareira na chuva, ele pequeno sentado no meio; os zumbis saindo da mata. Desce devagar até ele.
  (lf, f, len) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z);
    olhar(alvo.clone().addScaledVector(BK, lerp(12, 6.5, k)).add(V(0, lerp(18, 8.5, k), 0)), alvo, f, 54); },
  // 1 — 3ª PESSOA, baixa e de lado: sentado na lama, cabeça baixa, a chuva caindo nele
  (lf, f, len) => { const p = mundo(f), k = p01(lf, len), alvo = V(p.x, .55, p.z);
    olhar(alvo.clone().addScaledVector(LADO, lerp(2.4, 1.9, k)).addScaledVector(FW, 1.1).add(V(0, .05, 0)), alvo, f, 38, .006); },
  // 2 — 1ª PESSOA, sentado: olha para a esquerda, para a direita… só árvore. A mão e o joelho no quadro.
  (lf, f, len) => { mundo(f); const yaw = lerp(0, -.85, sm((lf - 14) / 30)) + lerp(0, 1.6, sm((lf - 58) / 34)) - lerp(0, .75, sm((lf - 104) / 18));
    primeira(f, yaw, -.42 + sm((lf - 20) / 40) * .22 - sm((lf - 100) / 18) * .22, 74); },
  // 3 — PELOS ZUMBIS: por trás do ombro de um deles, ele ao fundo, sentado; a câmera anda junto com o zumbi
  (lf, f, len) => { const p = mundo(f), k = p01(lf, len), q = ZTRAJ[3][f], zp = V(q.x, 0, q.z), para = V(p.x - q.x, 0, p.z - q.z).normalize(), ld = V(para.z, 0, -para.x);
    olhar(zp.clone().addScaledVector(para, -1.1).addScaledVector(ld, .38).add(V(0, 1.68, 0)), V(p.x, .6, p.z).lerp(V(q.x, 1.3, q.z), .22), f, lerp(40, 32, k), .006); },
  // 4 — LEVANTA: câmera baixa na frente dele; ele se levanta devagar, olha para trás (os zumbis); relâmpago e trovão
  (lf, f, len) => { const p = mundo(f), k = p01(lf, len), alvo = V(p.x, lerp(.6, 1.2, sm((lf - 14) / 70)), p.z);
    olhar(V(p.x, 0, p.z).addScaledVector(FW, lerp(2.6, 2.2, k)).addScaledVector(LADO, .4).add(V(0, .45, 0)), alvo, f, 46); },
  // 5 — 1ª PESSOA andando para dentro da mata: ombros e botas no quadro, a cabeça baixa
  (lf, f, len) => { mundo(f); andando(f, Math.sin(lf / 24) * .08, -1.1 + Math.sin(lf / 17) * .03); },
  // 6 — MAPA, por cima: ele entra na mata e os zumbis vêm atrás, em leque
  (lf, f, len) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z).addScaledVector(BK, 2.5);
    olhar(alvo.clone().addScaledVector(BK, lerp(10, 12, k)).add(V(0, lerp(11, 14, k), 0)), alvo, f, 54); },
  // 7 — 3ª PESSOA de frente (medo: câmera tremida): ele para, põe as mãos na cabeça; os zumbis aparecem atrás dele; a câmera fecha
  (lf, f, len) => { const p = mundo(f), k = easeOut(p01(lf, len)), alvo = V(p.x, 1.3, p.z);
    TREME = .004 + .012 * sm((lf - 24) / 40);
    olhar(V(p.x, 1.5, p.z).addScaledVector(FW, lerp(2.9, 1.6, k)).addScaledVector(LADO, -.35), alvo, f, lerp(44, 34, k), .008); TREME = 0; },
  // 8 — MAPA final: a câmera sobe, ele some entre as árvores, os zumbis atrás; tudo vai para o preto
  (lf, f, len) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z);
    olhar(alvo.clone().addScaledVector(BK, lerp(6, 10, k)).add(V(0, lerp(7, 18, k), 0)), alvo, f, 50);
    PRETO.style.opacity = sm((lf - (len - 45)) / 40); },
];
run(TAKES.map((fn, i) => (lf, f, len, c) => { if (i < 8) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
