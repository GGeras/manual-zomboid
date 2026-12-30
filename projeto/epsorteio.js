// CURTA "Ele voltaria por você?" (30/12). Uma linha do tempo contínua (mundo(f)); cada plano só escolhe a câmera (epsorteio.plano.json).
// Estrada de terra na mata, noite e chuva: picape do jogo com o farol na horda, o sobrevivente do canal volta para buscar o amigo.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { modoFP, fpCamera, tileLuz } from './tiles.js';
import { floresta } from './cenarios.js';
import { rain } from './sets.js';
import { vestidoCom } from './extra/zumbis.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const RH = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

// ---------- lugar ----------
modoFP(true);
const F = floresta(150, 150, { densa: true }), P0 = F.C.at(0, 0);
const W = (x, y, z) => V(P0.x + x, y, P0.z + z);
const ARV = ['e_canadianhemlock_1_2', 'e_canadianhemlock_1_3', 'e_virginiapine_1_2', 'e_virginiapine_1_3'];
for (let k = 0; k < 190; k++) { const lado = k % 2 ? 1 : -1, x = -24 + RH(k) * 36, z = lado * (3.6 + Math.pow(RH(k + 40), 1.4) * 9), e = .85 + RH(k + 80) * .45;
  F.C.placa(ARV[k % 4], x, z).scale.set(e * (RH(k + 90) < .5 ? -1 : 1), e, 1); }
const CAPIM = ['e_newgrass_1_40', 'e_newgrass_1_41', 'e_newgrass_1_16', 'e_newgrass_1_17', 'e_newgrass_1_64', 'f_bushes_1_67', 'f_bushes_1_99'];
for (let k = 0; k < 420; k++) { const lado = k % 2 ? 1 : -1; F.C.placa(CAPIM[k % (k % 9 ? 5 : 7)], -22 + RH(k + 300) * 32, lado * (2.1 + Math.pow(RH(k + 340), 1.3) * 6)); }
F.C.G.updateMatrixWorld(true);
// a estrada fica livre: o que está em pé na faixa |z| < 2 sai; o material recebe a luz da cena (farol)
{ const troca = new Map(), w = new THREE.Vector3(); F.C.G.traverse(m => { if (!m.isMesh) return;
    if (m.userData.base) { m.parent.localToWorld(w.copy(m.userData.base)); if (Math.abs(w.z - P0.z) < 2 && Math.abs(w.x - P0.x) < 16) { m.visible = false; m.userData.fora = true; } }
    if (m.material.type !== 'MeshBasicMaterial' || !m.material.map) return; let n = troca.get(m.material);
    if (!n) { const b = m.material; n = new THREE.MeshLambertMaterial({ map: b.map, transparent: b.transparent, alphaTest: b.alphaTest, side: b.side, depthWrite: b.depthWrite, opacity: b.opacity, polygonOffset: b.polygonOffset, polygonOffsetFactor: b.polygonOffsetFactor, polygonOffsetUnits: b.polygonOffsetUnits }); troca.set(b, n); }
    m.material = n; m.receiveShadow = true; if (m.userData.base) m.castShadow = true; }); }
const PLACAS = []; F.C.G.traverse(m => { if (m.isMesh && m.userData.base && !m.userData.fora) PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone())]); });
// terra batida: faixa escura com beira suave sobre a relva
{ const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(70,54,38,0)'); g.addColorStop(.22, 'rgba(70,54,38,.95)'); g.addColorStop(.78, 'rgba(70,54,38,.95)'); g.addColorStop(1, 'rgba(70,54,38,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 2600; k++) { const v = 30 + RH(k + 5000) * 70, y = 40 + RH(k + 5100) * 176; x.fillStyle = `rgba(${v},${v * .82},${v * .62},.55)`; x.fillRect(RH(k + 5200) * 256, y, 2 + RH(k) * 3, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(10, 1); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(44, 4.6), new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.copy(W(-6, .012, 0)); m.receiveShadow = true; scene.add(m); }

// ---------- picape do jogo, de frente para a horda (farol em -x); sai de ré ----------
const CARRO = PZ.vehicle('pickup', 'vermelho'); CARRO.rotation.y = Math.PI; scene.add(CARRO);
CARRO.traverse(m => { if (m.isMesh) m.castShadow = true; });
const FAROIS = [-.55, .55].map(z => { const l = new THREE.SpotLight('#ffe9bd', 90, 26, .5, .55, 1.3); l.castShadow = z < 0; scene.add(l, l.target); return [l, z]; });
const LANTERNA = new THREE.PointLight('#ff3b1f', 3, 6, 2); scene.add(LANTERNA);
const TRAS = new THREE.PointLight('#8fb4ff', 7, 14, 1.6); scene.add(TRAS);
const RE = 13.6;   // s em que a picape arranca
const carroX = s => .9 + Math.min(6, Math.pow(Math.max(0, s - RE), 2) * 1.6);

// ---------- elenco ----------
const AM = await vestidoCom(['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_ArmyBoots'], scene, { hair: 'short', hairColor: '#171310' });
await PZ.addClips('s_sitground', 's_sitground_in', 's_idle', 's_idlebat', 's_walk', 's_runbat', 's_attackbat', 's_breath', 'z_walk', 'z_walk2', 'z_walk3', 'z_shovestagger_2m', 'z_death', 'z_bite_start');
const ZS = Z.slice(0, 14);
const cl = (nome, quadro, loop) => [nome, loop ? quadro : clamp(quadro, 0, PZ.clipLen(nome) - 1), loop];
const poeH = (h, x, z, ry, clip) => { pose(h, { x: P0.x + x, z: P0.z + z, ry, clip }); PZ.apoiar(h, 0); h.g.visible = true; };
const OESTE = -Math.PI / 2, LESTE = Math.PI / 2;

// sobrevivente: [instante, clipe, quadro(s), loop]; mistura de 0,2 s
const posS = s => s < 5.6 ? [.55, 1.35] : s < 7.0 ? [lerp(.55, -6.6, sm((s - 5.6) / 1.45) ), lerp(1.35, .1, sm((s - 5.6) / .8))] : s < 11.8 ? [-6.6, .1]
  : [lerp(-6.6, .2, clamp((s - 11.8) / 1.6)), lerp(.1, 1.35, clamp((s - 11.8) / 1.6))];
const rySf = s => s < 3.2 ? LESTE : s < 11.8 ? lerp(LESTE, LESTE + Math.PI, sm((s - 3.2) / .7)) + (s > 8.2 && s < 9.6 ? .5 * sm((s - 8.2) / .2) * (1 - sm((s - 9.4) / .2)) : 0) : s < 13.4 ? LESTE : OESTE;
const HITS = [7.55, 8.75];
const TS = [[0, s => cl('s_idlebat', s * 24, true)], [5.6, s => cl('s_runbat', (s - 5.6) * 34, true)], [7.0, s => cl('s_idlebat', s * 24, true)],
  ...HITS.flatMap(h => [[h - .32, s => cl('s_attackbat', (s - h + .32) * 30, false)], [h + .55, s => cl('s_idlebat', s * 30, true)]]),
  [11.8, s => cl('s_runbat', (s - 11.8) * 34, true)], [13.4, s => cl('s_idlebat', s * 24, true)]];
const clipS = s => { let i = 0; TS.forEach((t, k) => { if (s >= t[0]) i = k; }); const c = TS[i][1](s), w = i ? sm((s - TS[i][0]) / .2) : 1;
  if (w < 1) { const a = TS[i - 1][1](s); c.push(null, [a[0], a[1], a[2], 1 - w]); } return c; };
// amigo
const posA = s => s < 11.6 ? [-8.6 + Math.min(s, 1.6) * .1, -.25] : [lerp(-8.44, .1, clamp((s - 11.6) / 1.8)), lerp(-.25, -1.3, clamp((s - 11.6) / 1.8))];
const amigo = s => { const [x, z] = posA(s); let ry = OESTE, c;
  if (s < 10.7) c = cl('s_sitground', s * 30, true);
  else if (s < 11.6) c = cl('s_sitground_in', (PZ.clipLen('s_sitground_in') - 1) * (1 - (s - 10.7) / .9), false);
  else if (s < 13.4) { c = cl('s_runbat', (s - 11.6) * 34, true); ry = Math.atan2(8.5, -1); }
  else c = cl('s_idle', s * 24, true);
  poeH(AM, x, z, ry, c); };
// horda: [x0, z0, x1, z1, chega(s), morre(s)] — vem pela estrada e da mata
const HORDA = [[-13.5, -.6, -9.8, -.35, 3.4, 99], [-9.6, 3.6, -7.75, .35, 5.6, HITS[0]], [-10.2, -4, -7.5, -.75, 6.6, HITS[1]],
  [-15, .9, -10.2, .6, 6.5, 99], [-17, -1.2, -10.8, -1.1, 9, 99], [-12, 4.6, -8.8, 1.9, 9.4, 99], [-12.5, -4.8, -9, -2.2, 9.6, 99], [-18, .2, -11, .1, 10, 99],
  [-6, 6, -6.3, 2.5, 10.4, 99], [-4.5, -6, -5.6, -2.6, 10.8, 99], [-19, 2, -11.5, 1.6, 11, 99], [-16, -2.6, -11.8, -2, 10, 99], [-21, -.6, -13, -.5, 11, 99], [-14, 2.4, -10.4, 2.2, 10, 99]];
const horda = s => ZS.forEach((z, k) => { const [x0, z0, x1, z1, ch, mo] = HORDA[k], u = clamp(Math.min(s, mo) / ch);
  let x = lerp(x0, x1, u), zz = lerp(z0, z1, u), ry = Math.atan2(x1 - x0, z1 - z0);
  if (u >= 1) ry = Math.atan2(-1 * (x1 + 7.6), -zz);
  if (s > 11.8 && mo > 50) { const d = (s - Math.max(11.8, 11.8)) * .9; x += d; zz += -zz * clamp(d / 8); ry = LESTE; }
  const dist = Math.hypot(x - x0, zz - z0), n = ['z_walk', 'z_walk2', 'z_walk3'][k % 3];
  const c = s >= mo ? cl('z_death', (s - mo) * 34, false) : u >= 1 && s <= 11.8 ? cl('z_bite_start', 6 + Math.sin(s * 3 + k) * 5, false) : cl(n, dist / .04 + k * 7, true);
  poeH(z, x, zz, ry, c); });

// ---------- luz: noite de chuva, o farol é a luz principal ----------
const NEVOA = new THREE.Fog('#0d1622', 8, 30);
const luz = s => { scene.background.set('#0d1622'); scene.fog = NEVOA; hemi.color.set('#6f86ab'); hemi.groundColor.set('#141a14'); hemi.intensity = 1.0;
  sun.color.set('#8fb0e8'); sun.intensity = 1.1; tileLuz('#aebccb');
  const cx = carroX(s); CARRO.position.copy(W(cx, 0, 0)); CARRO.userData.lm.emissiveIntensity = 1;
  FAROIS.forEach(([l, z]) => { l.position.copy(W(cx - 2.3, .85, z)); l.target.position.copy(W(cx - 12, .3, z * 2)); l.target.updateMatrixWorld(); });
  LANTERNA.position.copy(W(cx + 2.6, .8, 0)); TRAS.position.copy(W(-9.5, 2.4, 1.8)); };

const mundo = f => { const s = Math.max(0, f / 30 - .2); luz(s); F.C.show(); F.vida?.(f, 0, true);
  const [x, z] = posS(s); poeH(S, x, z, rySf(s), clipS(s)); S.bat.visible = true; S.hammer && (S.hammer.visible = false);
  Z.slice(14).forEach(q => { q.g.visible = false; }); S.pz.bones.Bip01_Head.scale.setScalar(1);
  amigo(s); horda(s); if (s >= 13.4) { S.g.visible = false; AM.g.visible = false; }   // os dois já estão na picape
   sun.position.copy(W(x - 6, 14, z + 7)); sun.target.position.copy(W(x, 0, z)); sun.target.updateMatrixWorld(); return W(x, 0, z); };

// ---------- câmera e texto ----------
let TREME = 0, ULT = 0;
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const s = f / 30 - .2, golpe = Math.max(0, ...HITS.map(h => s >= h && s < h + .25 ? 1 - (s - h) / .25 : 0));
  const o = olho.clone().add(V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a)).add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), 0).multiplyScalar(golpe * .07 + TREME));
  livre(o, alvo, fov); fpCamera(camP); PLACAS.forEach(([m, b]) => { m.visible = Math.hypot(b.x - o.x, b.z - o.z) > (o.y < 3 ? 2.2 : 0); }); rain(alvo.x, alvo.z, f, .75); };
const marco = n => { const s = ULT / 30 - .2; if (n === 'carro') return W(carroX(s), 0, 0); if (n === 'amigo') { const [x, z] = posA(s); return W(x, 0, z); } return n === 'golpe1' ? W(-7.15, 0, .2) : W(-7.1, 0, -.35); };
const CAM = criarCameras({ mundo: f => { ULT = f; return mundo(f); }, olhar, ry: LESTE, ponto: a => W(a[0], a[1], a[2]), marco, cabeca: () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()), semCabeca: () => {}, treme: a => { TREME = a; } });
// o 'rosto' olha a frente DELE neste plano (ele já virou para trás)
CAM.rosto = (lf, f, len, p) => { mundo(f); const t = sm(lf / len), s = f / 30 - .2, r = rySf(s), h = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()), fr = V(Math.sin(LESTE + Math.PI), 0, Math.cos(LESTE + Math.PI));
  olhar(h.clone().addScaledVector(fr, lerp(p.dist[0], p.dist[1], t)).add(V(0, -.04, .55)), h.clone().add(V(0, -.1, 0)), f, p.lente, .004); };
const TAKES = takesDoPlano(window.PLANO, CAM, {});
const TXT_EL = document.getElementById('txt'), CARTAO = document.getElementById('cartao');
const TEXTOS = [[0, 1.6, 'ELE <em>CAIU</em>'], [1.6, 3.0, 'O CARRO TÁ<br><em>LIGADO</em>'], [3.0, 5.6, 'VOCÊ<br><em>VOLTARIA?</em>'], [10.6, 11.8, '<em>LEVANTA!</em>'], [13.4, 15.2, 'MARCA QUEM<br><em>VOLTARIA</em><br>POR VOCÊ']];
const texto = s => { const t = TEXTOS.find(t => s >= t[0] && s < t[1]); if (TXT_EL.dataset.t !== (t ? t[2] : '')) { TXT_EL.dataset.t = t ? t[2] : ''; TXT_EL.innerHTML = t ? t[2] : ''; }
  if (t) { const u = clamp((s - t[0]) / .18); TXT_EL.style.transform = `scale(${1.35 - .35 * sm(u)})`; TXT_EL.style.opacity = t[0] === 0 ? 1 : u; } CARTAO.style.opacity = sm((s - 15.3) / .35); };
run(TAKES.map(fn => (lf, f, len, c) => { fn(lf, f, len, c); texto(Math.max(0, f / 30 - .2)); }));
window.__mundo = { S, AM, ZS };
