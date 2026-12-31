// CURTA "Ele voltaria por você?" (30/12). Uma linha do tempo contínua (mundo(f)); cada plano só escolhe a câmera (epsorteio.plano.json).
// Estrada de terra na mata, noite e chuva: picape do jogo com o farol na horda, o sobrevivente do canal volta para buscar o amigo.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { modoFP, fpCamera, tileLuz } from './tiles.js';
import { floresta, PISO } from './cenarios.js';
import { puff } from './engine.js';
import { ik } from './empunhar.js';
import { rain } from './sets.js';
import { vestidoCom } from './extra/zumbis.js';
import { edicao } from './epsorteio.edicao.js';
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
F.C.chao(PISO.terra, -16, -2, 8, 1, { y: .02, seed: 3 });
// moitas em caixa viram a moita do jogo em pé (de perto a caixa lia como cubo)
{ const cx = [], w = new THREE.Vector3(); F.C.G.updateMatrixWorld(true); F.C.G.traverse(m => { if (m.isMesh && !m.userData.base && /^f_bushes/.test(m.userData.tile || '') && m.geometry.type === 'BoxGeometry') cx.push(m); }); cx.forEach(m => { m.getWorldPosition(w); m.visible = false; if (Math.abs(w.z - P0.z) > 2.2) F.C.placa(m.userData.tile, w.x - P0.x, w.z - P0.z); }); }
F.C.G.updateMatrixWorld(true);
// a estrada fica livre: o que está em pé na faixa |z| < 2 sai; o material recebe a luz da cena (farol)
{ const troca = new Map(), w = new THREE.Vector3(); F.C.G.traverse(m => { if (!m.isMesh) return;
    if (m.userData.base) { m.parent.localToWorld(w.copy(m.userData.base)); if (Math.abs(w.z - P0.z) < 2 && Math.abs(w.x - P0.x) < 16) { m.visible = false; m.userData.fora = true; } }
    if (m.material.type !== 'MeshBasicMaterial' || !m.material.map) return; let n = troca.get(m.material);
    if (!n) { const b = m.material; n = new THREE.MeshLambertMaterial({ map: b.map, transparent: b.transparent, alphaTest: b.alphaTest, side: b.side, depthWrite: b.depthWrite, opacity: b.opacity, polygonOffset: b.polygonOffset, polygonOffsetFactor: b.polygonOffsetFactor, polygonOffsetUnits: b.polygonOffsetUnits }); troca.set(b, n); }
    m.material = n; m.receiveShadow = true; if (m.userData.base) m.castShadow = true; }); }
F.C.G.traverse(m => { const t = m.isMesh && m.userData.base && m.material.map; if (t) { t.magFilter = THREE.LinearFilter; t.needsUpdate = true; } });
const PLACAS = []; F.C.G.traverse(m => { if (m.isMesh && m.userData.base && !m.userData.fora) PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone())]); });
// ---------- picape do jogo, de frente para a horda (farol em -x); sai de ré ----------
const CARRO = PZ.vehicle('pickup', 'vermelho'); CARRO.rotation.y = Math.PI; scene.add(CARRO);
CARRO.traverse(m => { if (m.isMesh) m.castShadow = true; });
const FAROIS = [-.55, .55].map(z => { const l = new THREE.SpotLight('#ffe9bd', 90, 26, .5, .55, 1.3); l.castShadow = z < 0; scene.add(l, l.target); return [l, z]; });
const LANTERNA = new THREE.PointLight('#ff3b1f', 3, 6, 2); scene.add(LANTERNA);
const TRAS = new THREE.PointLight('#8fb4ff', 7, 14, 1.6); scene.add(TRAS);
// carro abandonado em chamas atrás da horda: contraluz quente contra o azul da noite
const RUINA = PZ.vehicle('normal', '#3a3f45', { ferrugem: 1, dano1: 1, dano2: 1, semRodas: [1] }); RUINA.position.copy(W(-13.6, 0, -2.3)); RUINA.rotation.y = .7; scene.add(RUINA); RUINA.traverse(m => { if (m.isMesh) m.castShadow = true; });
const BRILHO = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const aditivo = (cor, op) => new THREE.Sprite(new THREE.SpriteMaterial({ map: BRILHO, color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op }));
const CHAMAS = []; for (let k = 0; k < 34; k++) { const sp = aditivo(k % 3 ? '#ff7a1c' : '#ffc04a', .8); scene.add(sp); CHAMAS.push(sp); }
const FOGO = new THREE.PointLight('#ff8a2a', 30, 14, 1.6); FOGO.position.copy(W(-13.2, 1.7, -1.8)); scene.add(FOGO);
const fogo = (s, f) => { CHAMAS.forEach((sp, k) => { const a = (s * (1.1 + RH(k) * .8) + RH(k + 7)) % 1; sp.position.copy(W(-13.6 + (RH(k + 3) - .5) * 1.9, .9 + a * (1.1 + RH(k + 5)), -2.3 + (RH(k + 9) - .5) * 1.1));
    sp.scale.set(1.3 * (1 - a) + .2, 2 * (1 - a) + .25, 1); sp.material.opacity = .85 * Math.min(1, a * 6) * (1 - a); });
  FOGO.intensity = 30 + 9 * Math.sin(f * .7) * Math.sin(f * .31) + 5 * Math.sin(f * 1.9);
  for (let i = 0; i < 7; i++) puff(P0.x - 13.6, 2.2, P0.z - 2.3, (f + i * 11) % 80, { n: 2, seed: 30 + i, life: 80, size: .55, spread: .5, rise: 2.4, color: '#1a1a1c', op: .4 }); };
// facho do farol visível na chuva
const FACHOS = [-.55, .55].map(z => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(255,236,190,.55)'); g.addColorStop(1, 'rgba(255,236,190,0)'); x.fillStyle = g; x.fillRect(0, 0, 8, 128);
  const geo = new THREE.CylinderGeometry(.09, .85, 6.5, 24, 1, true); geo.translate(0, -3.25, 0); geo.rotateZ(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: .09, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); scene.add(m); return [m, z]; });
const RE = 13.6;   // s em que a picape arranca
const carroX = s => .9 + Math.min(6, Math.pow(Math.max(0, s - RE), 2) * 1.6);

// ---------- elenco ----------
// o sobrevivente do canal (mesmo rosto e cabelo), roupa de noite: couro, jeans, coturno e luvas; o amigo de militar
const H = await vestidoCom(['Jacket_LeatherBrown', 'Trousers_Denim', 'Shoes_ArmyBoots', 'Gloves_FingerlessLeatherGloves'], scene, { hair: 'short', hairColor: '#4a2e1a', fino: true, gasto: { sujeira: .5, sangue: .25 } });
const AM = await vestidoCom(['Jacket_ArmyCamoGreen', 'Trousers_CamoGreen', 'Shoes_ArmyBoots'], scene, { hair: 'short', hairColor: '#171310', fino: true, gasto: { sujeira: .8, sangue: .35 } });
window.__JOGO = true;   // arma na mão com a pega do jogo (pose_jogo.json)
const IDX = (await import('./assets/pz/itens/_index.js')).default;
for (const c of new Set(['fireaxe', 'baseballbat_spiked'].map(n => IDX[n]?.cat).filter(Boolean))) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
await PZ.addModelos((await import('./assets/pz/armas_mao.js')).default);
const arma = (h, nome) => { const me = PZ.propMesh(nome); if (PZ.desvira) me.geometry = PZ.desvira(me.geometry); const g = new THREE.Group(); g.add(me); me.scale.multiplyScalar(nome === 'fireaxe' ? .74 : .82); PZ.attach(h, 'Bip01_Prop1', g); return g; };
const MACHADO = arma(H, 'fireaxe'), TACO_AM = arma(AM, 'baseballbat_spiked');
await PZ.addClips('s_sitground', 's_sitground_in', 's_idle', 's_idlebat', 's_walk', 's_runbat', 's_attackbat', 's_attackbat01_hitb', 's_attackbat02_hit', 's_attackbat_2', 's_walkaimbat', 's_idleaimbat', 's_breath', 'z_hitdeath_headright', 'z_staggerbackfall', 'z_walk', 'z_walk2', 'z_walk3', 'z_shovestagger_2m', 'z_death', 'z_bite_start');
const ZS = Z.slice(0, 14);
const cl = (nome, quadro, loop) => [nome, loop ? quadro : clamp(quadro, 0, PZ.clipLen(nome) - 1), loop];
// duas mãos no cabo: a esquerda vai para um palmo da direita, do lado da base (o clipe do jogo é do taco)
const wp = (B, n) => B[n].getWorldPosition(new THREE.Vector3()), palma = (B, L) => wp(B, 'Bip01_' + L + '_Hand').add(wp(B, 'Bip01_' + L + '_Finger1')).multiplyScalar(.5);
// [base, cabeça] da arma no mundo: a cabeça é a ponta de secção mais larga da malha
const eixoArma = g => { const me = g.children[0], geo = me.geometry; if (!g.userData.eixo) { geo.computeBoundingBox(); const b = geo.boundingBox, t = b.getSize(new THREE.Vector3()), k = t.x > t.y && t.x > t.z ? 0 : t.y > t.z ? 1 : 2, pos = geo.attributes.position, c = b.getCenter(new THREE.Vector3());
    const larg = fim => { let m = 0; for (let v = 0; v < pos.count; v++) { const u = (pos.getComponent(v, k) - b.min.getComponent(k)) / t.getComponent(k); if (fim ? u < .75 : u > .25) continue; let d = 0; for (const j of [0, 1, 2]) if (j !== k) d += (pos.getComponent(v, j) - c.getComponent(j)) ** 2; m = Math.max(m, d); } return m; };
    const a = c.clone().setComponent(k, b.min.getComponent(k)), z = c.clone().setComponent(k, b.max.getComponent(k)); g.userData.eixo = larg(true) >= larg(false) ? [a, z] : [z, a]; }
  me.updateWorldMatrix(true, false); return g.userData.eixo.map(p => me.localToWorld(p.clone())); };
// cabo dentro da palma direita (um palmo acima da base), como o kit faz; a esquerda vai para o fim do cabo
const empunha = (h, g) => () => { if (!g.visible || !h.clip) return; const B = h.pz.bones; g.position.set(0, 0, 0); h.g.updateMatrixWorld(true); let [base, ponta] = eixoArma(g); const u = ponta.clone().sub(base).normalize(), m = palma(B, 'R');
  const falta = m.clone().sub(base.clone().addScaledVector(u, .2)), w = g.getWorldPosition(new THREE.Vector3()).add(falta); g.position.copy(g.parent.worldToLocal(w)); g.updateMatrixWorld(true);
  const alvo = m.clone().addScaledVector(u, -.13);
  for (let i = 0; i < 3; i++) { const mao = wp(B, 'Bip01_L_Hand'); ik(B, 'L', mao.add(alvo.clone().sub(palma(B, 'L'))), wp(B, 'Bip01_L_Forearm').sub(wp(B, 'Bip01_L_UpperArm'))); } };
H.posClip = empunha(H, MACHADO); AM.posClip = empunha(AM, TACO_AM);
const poeH = (h, x, z, ry, clip) => { pose(h, { x: P0.x + x, z: P0.z + z, ry, clip }); PZ.apoiar(h, 0); h.g.visible = true; };
const OESTE = -Math.PI / 2, LESTE = Math.PI / 2;

// sobrevivente: [instante, clipe, quadro(s), loop]; mistura de 0,2 s
const posS = s => s < 5.6 ? [.55, 1.35] : s < 7.0 ? [lerp(.55, -6.6, sm((s - 5.6) / 1.45) ), lerp(1.35, .1, sm((s - 5.6) / .8))] : s < 11.8 ? [-6.6, .1]
  : [lerp(-6.6, .2, clamp((s - 11.8) / 1.6)), lerp(.1, 1.35, clamp((s - 11.8) / 1.6))];
const rySf = s => s < 3.2 ? LESTE : s < 11.8 ? lerp(LESTE, LESTE + Math.PI, sm((s - 3.2) / .7)) + (s > 8.2 && s < 9.6 ? .5 * sm((s - 8.2) / .2) * (1 - sm((s - 9.4) / .2)) : 0) : s < 13.4 ? LESTE : OESTE;
const HITS = [7.55, 8.75], GOLPE = ['s_attackbat02_hit', 's_attackbat01_hitb'];
// quadro do contato e alcance de cada golpe, medidos no clipe: a cabeça do machado mais à frente na altura do peito para cima
const ALC = GOLPE.map(nome => { let best = null, ant = null; for (let q = 0; q < PZ.clipLen(nome); q++) { pose(H, { x: 0, z: 0, ry: 0, clip: [nome, q, false] }); H.g.visible = true; PZ.sync(H); H.g.updateMatrixWorld(true); const [, p] = eixoArma(MACHADO);
    const v = ant ? p.distanceTo(ant) : 0; ant = p.clone(); const nota = p.z - Math.abs(p.y - 1.35) * .8 + (ant ? 0 : -9); if (!best || nota > best.nota) best = { q, nota, x: p.x, y: p.y, z: p.z }; }
  return best; });
window.__alc = ALC;
const TS = [[0, s => cl('s_idlebat', s * 24, true)], [5.6, s => cl('s_runbat', (s - 5.6) * 34, true)], [7.0, s => cl('s_idleaimbat', s * 24, true)],
  ...HITS.flatMap((h, k) => [[h - ALC[k].q / 30, s => cl(GOLPE[k], (s - h) * 30 + ALC[k].q, false)], [h + .6, s => cl('s_idleaimbat', s * 30, true)]]),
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
  [-15, 1.9, -10, 1.6, 6.5, 99], [-17, -1.2, -10.8, -1.1, 9, 99], [-12, 4.6, -8.8, 1.9, 9.4, 99], [-12.5, -4.8, -9, -2.2, 9.6, 99], [-18, .2, -11, .1, 10, 99],
  [-6, 6, -6.3, 2.5, 10.4, 99], [-4.5, -6, -5.6, -2.6, 10.8, 99], [-19, 2, -11.5, 1.6, 11, 99], [-16, -2.6, -11.8, -2, 10, 99], [-21, -.6, -13, -.5, 11, 99], [-14, 2.4, -10.4, 2.2, 10, 99]];
[1, 2].forEach(k => { const h = HITS[k - 1], a = ALC[k - 1], [x, z] = posS(h), r = rySf(h);
  HORDA[k][2] = x + Math.sin(r) * (a.z - .04) + Math.cos(r) * a.x; HORDA[k][3] = z + Math.cos(r) * (a.z - .04) - Math.sin(r) * a.x; HORDA[k][4] = h - .25; });
const QUEDA = { 1: 'z_hitdeath_headright', 2: 'z_staggerbackfall' };
const horda = s => ZS.forEach((z, k) => { const [x0, z0, x1, z1, ch, mo] = HORDA[k], u = clamp(Math.min(s, mo) / ch);
  let x = lerp(x0, x1, u), zz = lerp(z0, z1, u), ry = Math.atan2(x1 - x0, z1 - z0);
  if (u >= 1) { const [hx, hz] = posS(Math.min(s, 11.8)); ry = Math.atan2(hx - x, hz - zz); }
  if (s > 11.8 && mo > 50) { const d = (s - Math.max(11.8, 11.8)) * .9; x += d; zz += -zz * clamp(d / 8); ry = LESTE; }
  const dist = Math.hypot(x - x0, zz - z0), n = ['z_walk', 'z_walk2', 'z_walk3'][k % 3];
  if (s >= mo) ry = Math.atan2(posS(mo)[0] - x, posS(mo)[1] - zz);
  const c = s >= mo ? cl(QUEDA[k] || 'z_death', (s - mo) * 30, false) : u >= 1 && s <= 11.8 ? cl('z_bite_start', 6 + Math.sin(s * 3 + k) * 5, false) : cl(n, dist / .04 + k * 7, true);
  poeH(z, x, zz, ry, c); });

// ---------- luz: noite de chuva, o farol é a luz principal ----------
const NEVOA = new THREE.Fog('#0d1622', 8, 30);
const luz = s => { scene.background.set('#0d1622'); scene.fog = NEVOA; hemi.color.set('#6f86ab'); hemi.groundColor.set('#141a14'); hemi.intensity = 1.25;
  sun.color.set('#9dbcf5'); sun.intensity = 1.7; tileLuz('#aebccb');
  const cx = carroX(s); CARRO.position.copy(W(cx, 0, 0)); CARRO.userData.lm.emissiveIntensity = 1;
  FAROIS.forEach(([l, z]) => { l.position.copy(W(cx - 2.3, .85, z)); l.target.position.copy(W(cx - 12, .3, z * 2)); l.target.updateMatrixWorld(); });
  FACHOS.forEach(([m, z]) => m.position.copy(W(cx - 2.35, .82, z)));
  LANTERNA.position.copy(W(cx + 2.6, .8, 0)); TRAS.position.copy(W(-9.5, 2.4, 1.8)); };

// tempo do vídeo → tempo do mundo (câmera lenta, rebobinar): plano.tempo
const TM = window.PLANO.tempo, noMundo = v => { let i = 0; while (i < TM.length - 2 && v >= TM[i + 1][0]) i++; const [a, x] = TM[i], [b, y] = TM[i + 1]; return b > a ? x + (y - x) * clamp((v - a) / (b - a)) : y; };
const video = f => Math.max(0, f / 30 - .2);
const mundo = f => { const s = noMundo(video(f)); luz(s); F.C.show(); F.vida?.(f, 0, true);
  const [x, z] = posS(s); S.g.visible = false; S.bat.visible = false; MACHADO.visible = true; poeH(H, x, z, rySf(s), clipS(s));
  Z.slice(14).forEach(q => { q.g.visible = false; }); fogo(s, f); TACO_AM.visible = s >= 11.6;
  HITS.forEach((h, k) => { const a = Math.round((s - h) * 30); if (a >= 0 && a < 14) puff(P0.x + HORDA[k + 1][2], ALC[k].y, P0.z + HORDA[k + 1][3], a, { n: 14, seed: 5 + k, life: 14, size: .07, spread: .75, rise: .2, color: '#8a0f0f', op: .95 }); });
  amigo(s); horda(s); if (s >= 13.4) { H.g.visible = false; AM.g.visible = false; }   // os dois já estão na picape
   sun.position.copy(W(x - 6, 14, z + 7)); sun.target.position.copy(W(x, 0, z)); sun.target.updateMatrixWorld(); return W(x, 0, z); };

// ---------- câmera e texto ----------
let TREME = 0, ULT = 0;
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const s = noMundo(video(f)), golpe = Math.max(0, ...HITS.map(h => s >= h && s < h + .25 ? 1 - (s - h) / .25 : 0));
  const o = olho.clone().add(V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a)).add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), 0).multiplyScalar(golpe * .07 + TREME));
  livre(o, alvo, fov); fpCamera(camP); PLACAS.forEach(([m, b]) => { m.visible = Math.hypot(b.x - o.x, b.z - o.z) > (o.y < 3 ? 2.2 : 0); }); rain(alvo.x, alvo.z, f, .75); };
const marco = n => { const s = noMundo(video(ULT)); if (n === 'carro') return W(carroX(s), 0, 0); if (n === 'amigo') { const [x, z] = posA(s); return W(x, 0, z); } const k = n === 'golpe1' ? 1 : 2, [hx, hz] = posS(HITS[k - 1]); return W((hx + HORDA[k][2]) / 2, 0, (hz + HORDA[k][3]) / 2); };
const CAM = criarCameras({ mundo: f => { ULT = f; return mundo(f); }, olhar, ry: LESTE, ponto: a => W(a[0], a[1], a[2]), marco, cabeca: () => H.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()), semCabeca: () => {}, treme: a => { TREME = a; } });
// o 'rosto' olha a frente DELE neste plano (ele já virou para trás)
CAM.rosto = (lf, f, len, p) => { mundo(f); const t = sm(lf / len), s = noMundo(video(f)), r = rySf(s), h = H.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()), fr = V(Math.sin(LESTE + Math.PI), 0, Math.cos(LESTE + Math.PI));
  olhar(h.clone().addScaledVector(fr, lerp(p.dist[0], p.dist[1], t)).add(V(0, -.04, .55)), h.clone().add(V(0, -.1, 0)), f, p.lente, .004); };
const TAKES = takesDoPlano(window.PLANO, CAM, {});
// dados vivos para a edição: etiqueta na cabeça, distância e zumbis em volta do amigo
const _v = new THREE.Vector3(), tela = q => { const h = q === 'voce' ? H : AM; h.pz.bones.Bip01_Head.getWorldPosition(_v); _v.y += .28; camP.updateMatrixWorld(); _v.project(camP); return { x: (_v.x + 1) * 540, y: (1 - _v.y) * 960 }; };
const dados = () => ({ dist: Math.hypot(H.g.position.x - AM.g.position.x, H.g.position.z - AM.g.position.z), perto: ZS.filter((z, k) => ULTW < HORDA[k][5] && Math.hypot(z.g.position.x - AM.g.position.x, z.g.position.z - AM.g.position.z) < 4).length });
let ULTW = 0;
run(TAKES.map(fn => (lf, f, len, c) => { fn(lf, f, len, c); ULTW = noMundo(video(f)); edicao(video(f), { tela, dados, fim: window.PLANO.fim }); }));
window.__mundo = { H, AM, ZS };
