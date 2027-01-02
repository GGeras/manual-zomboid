// CURTA "Ele voltaria por você?" (30/12). Uma linha do tempo contínua (mundo(f)); cada plano só escolhe a câmera (epsorteio.plano.json).
// Estrada de terra na mata, noite e chuva: picape do jogo com o farol na horda, o sobrevivente do canal volta para buscar o amigo.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { modoFP, fpCamera, tileLuz } from './tiles.js';
import { floresta, PISO } from './cenarios.js';
import { puff } from './engine.js';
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
F.C.chao(PISO.terra, -64, -2, 40, 1, { y: .02, seed: 3 });
for (const [x0, z0, x1, z1] of [[-64, -48, -17, 48], [17, -48, 48, 48], [-16, -48, 16, -17], [-16, 17, 16, 48]]) F.C.chao(PISO.grama, x0, z0, x1, z1, { seed: 21, tint: '#8f9a80' });
{ const LONGE = ['e_canadianhemlockJUMBO_1_1', 'e_virginiapineJUMBO_1_1', 'e_americanlindenJUMBO_1_1', 'e_redmapleJUMBO_1_0', 'e_canadianhemlock_1_3', 'e_virginiapine_1_3'];
  let n = 0; for (let i = -62; i <= 46; i += 3.2) for (let j = -46; j <= 46; j += 3.2) { n++; const x = i + (RH(n + 2000) - .5) * 2.4, z = j + (RH(n + 2600) - .5) * 2.4;
    if ((Math.abs(x) < 15 && Math.abs(z) < 15) || Math.abs(z) < 3.4 + RH(n) * 1.5) continue;   // perto já tem mata; a estrada segue aberta até o fim
    const e = .9 + RH(n + 3100) * .6; F.C.placa(LONGE[n % 6], x, z, { tint: '#8c977f' }).scale.set(e * (n % 2 ? 1 : -1), e, 1); } }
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
const H = await vestidoCom(['Tshirt_DefaultTEXTURE_TINT', 'Jacket_LeatherBrown', 'Trousers_Denim', 'Shoes_ArmyBoots', 'Gloves_FingerlessLeatherGloves'], scene, { peito: true, tintas: { Tshirt_DefaultTEXTURE_TINT: '#3b3f46' }, hair: 'short', hairColor: '#4a2e1a', fino: true, gasto: { sujeira: .5, sangue: .25 } });
const AM = await vestidoCom(['Tshirt_ArmyGreen', 'Jacket_ArmyCamoGreen', 'Trousers_CamoGreen', 'Shoes_ArmyBoots'], scene, { peito: true, hair: 'shorthat', hairColor: '#b4531f', beard: 'full', beardColor: '#b4531f', hat: ['baseballcap', 'baseballcapred'], fino: true, gasto: { sujeira: .8, sangue: .35 } });
// rosto: sobrancelha, olhos e boca pintados na própria textura do jogo (UVs da cabeça medidas no epsite.js); o corpo do jogo não tem expressão
const rosto = h => { const T = h.pz.meshes.body.material.map, C = T.image, X = C.getContext('2d'), B = document.createElement('canvas'); B.width = C.width; B.height = C.height; B.getContext('2d').drawImage(C, 0, 0);
  const k = C.width / 1024, R = [456, 100, 112, 124].map(v => v * k), cor = (x, y) => { const d = B.getContext('2d').getImageData(x * k, y * k, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; }, testa = cor(512, 112), pele = cor(512, 174); let antes = '';
  return ({ sob = 0, raiva = 0, olho = 0, boca = 0, sorri = 0 }) => { const chave = [sob, raiva, olho, boca, sorri].map(v => Math.round(v * 12)).join(); if (chave === antes) return; antes = chave;
    X.setTransform(1, 0, 0, 1, 0, 0); X.drawImage(B, ...R, ...R); X.save(); X.scale(k, k);
    if (sob || raiva) { X.fillStyle = testa; X.fillRect(468, 116, 88, 17);
      for (const [x0, lado] of [[468, -1], [514, 1]]) { X.save(); X.translate(x0 + 21, 124 - sob * 5 + raiva * 5); X.rotate(lado * (sob * .32 - raiva * .42)); X.fillStyle = 'rgba(35,20,12,.95)'; X.fillRect(-18, -2.8, 36, 5.6); X.restore(); } }
    if (olho > .05) for (const ox of [492, 532]) { X.fillStyle = testa; X.beginPath(); X.ellipse(ox, 135 + 4 * olho, 9, 4.5 * olho + .5, 0, 0, 7); X.fill(); }
    if (boca > .04 || sorri > .04) { X.fillStyle = pele; X.beginPath(); X.ellipse(512, 190, 19, 9, 0, 0, 7); X.fill(); }
    if (boca > .04) { const w = 10 + 3 * boca, a = 2 + 8 * boca; X.fillStyle = '#5a2620'; X.beginPath(); X.ellipse(512, 192, w, a, 0, 0, 7); X.fill(); X.fillStyle = '#e9e2d2'; X.fillRect(512 - w * .65, 192 - a * .75, w * 1.3, a * .35); }
    else if (sorri > .04) { X.lineCap = 'round'; X.strokeStyle = '#5a2620'; X.lineWidth = 4.5; X.beginPath(); X.moveTo(496, 188 - 2 * sorri); X.quadraticCurveTo(512, 188 + 13 * sorri, 528, 188 - 2 * sorri); X.stroke(); }
    X.restore(); T.needsUpdate = true; }; };
const CARA_H = rosto(H), CARA_A = rosto(AM);
const pisca = (s, o) => ((s + o) % 3.1) < .12 ? 1 : 0;
// ele: preocupado → decidido na luta (grito no contato) → alívio; o amigo: pavor e ofegante → fôlego → alívio
const caras = (s, fim) => { if (fim) { CARA_H({ sorri: 1, olho: pisca(s, 0) }); CARA_A({ sorri: 1, sob: .3, olho: pisca(s, 1.4) }); return; }
  const grito = HITS.concat(EMPURRA).some(h => s > h - .2 && s < h + .25);
  CARA_H(s < 5.55 ? { sob: .8, olho: pisca(s, 0) } : { raiva: s < 11.8 ? 1 : .6, boca: grito ? .8 : s > 11.8 ? .3 : 0 });
  CARA_A(s < 10.6 ? { sob: 1, boca: .45 + .3 * Math.abs(Math.sin(s * 5)) } : { sob: .6, boca: .25 + .2 * Math.abs(Math.sin(s * 6)), olho: pisca(s, 1.4) }); };
window.__JOGO = true;   // arma na mão com a pega do jogo (pose_jogo.json)
const IDX = (await import('./assets/pz/itens/_index.js')).default;
for (const c of new Set(['fireaxe', 'baseballbat_spiked'].map(n => IDX[n]?.cat).filter(Boolean))) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
await PZ.addModelos((await import('./assets/pz/armas_mao.js')).default);
const arma = (h, nome) => { const me = PZ.propMesh(nome); if (PZ.desvira) me.geometry = PZ.desvira(me.geometry); const g = new THREE.Group(); g.add(me); me.scale.multiplyScalar(nome === 'fireaxe' ? .57 : .49); PZ.attach(h, 'Bip01_Prop1', g); return g; };
for (const h of [H, AM]) { const b = h.pz.meshes.body; if (b.userData.g0) b.geometry = b.userData.g0; }   // sem o recuo do tronco do pz.js: ele abre um vão no decote
for (const h of [H, AM]) h.pz.meshes.body.material.emissiveIntensity *= .45;   // de perto o rosto estourava: menos luz própria na pele
const MACHADO = arma(H, 'fireaxe'), TACO_AM = arma(AM, 'baseballbat_spiked');
await PZ.addClips('s_sitground', 's_sitground_in', 's_idle', 's_idlebat', 's_walk', 's_runbat', 's_attackbat', 's_attackbat01_hitb', 's_attackbat02_hit', 's_attackbat_2', 's_walkaimbat', 's_idleaimbat', 's_breath', 'z_hitdeath_headright', 'z_staggerbackfall', 'z_walk', 'z_walk2', 'z_walk3', 'z_shovestagger_2m', 'z_death', 'z_bite_start', 's_scramblefloorback', 's_scramblefloorbackidle', 's_scramblefloorbacktoidle', 's_shove_bat', 'z_idle_lunge', 'z_shovestaggerleft_2m', 'z_shovestaggerright_2m', 'z_shovestagger_3m', 'z_hitreact_headright', 'z_walk5', 'z_bitelow_start');
const ZS = Z.slice(0, 14);
const cl = (nome, quadro, loop) => [nome, loop ? quadro : clamp(quadro, 0, PZ.clipLen(nome) - 1), loop];
// duas mãos no cabo: a esquerda vai para um palmo da direita, do lado da base (o clipe do jogo é do taco)
const wp = (B, n) => B[n].getWorldPosition(new THREE.Vector3()), palma = (B, L) => wp(B, 'Bip01_' + L + '_Hand').add(wp(B, 'Bip01_' + L + '_Finger1')).multiplyScalar(.5);
// [base, cabeça] da arma no mundo: a cabeça é a ponta de secção mais larga da malha
const eixoArma = g => { const me = g.children[0], geo = me.geometry; if (!g.userData.eixo) { geo.computeBoundingBox(); const b = geo.boundingBox, t = b.getSize(new THREE.Vector3()), k = t.x > t.y && t.x > t.z ? 0 : t.y > t.z ? 1 : 2, pos = geo.attributes.position, c = b.getCenter(new THREE.Vector3());
    const larg = fim => { let m = 0; for (let v = 0; v < pos.count; v++) { const u = (pos.getComponent(v, k) - b.min.getComponent(k)) / t.getComponent(k); if (fim ? u < .75 : u > .25) continue; let d = 0; for (const j of [0, 1, 2]) if (j !== k) d += (pos.getComponent(v, j) - c.getComponent(j)) ** 2; m = Math.max(m, d); } return m; };
    const a = c.clone().setComponent(k, b.min.getComponent(k)), z = c.clone().setComponent(k, b.max.getComponent(k)); g.userData.eixo = larg(true) >= larg(false) ? [a, z] : [z, a]; }
  me.updateWorldMatrix(true, false); return g.userData.eixo.map(p => me.localToWorld(p.clone())); };
// pega sem mexer nos braços (o IK na esquerda torcia o ombro): o braço é o do clipe do jogo e é o CABO que gira em torno da palma
// direita até passar pela palma esquerda, quando as duas mãos estão juntas
const empunha = (h, g) => () => { if (!g.visible || !h.clip) return; const B = h.pz.bones; g.position.set(0, 0, 0); g.quaternion.identity(); h.g.updateMatrixWorld(true);
  const R = palma(B, 'R'), L = palma(B, 'L'); let [base, ponta] = eixoArma(g); const u0 = ponta.clone().sub(base).normalize(), v = R.clone().sub(L), d = v.length(); v.normalize(); if (v.dot(u0) < 0) v.negate();
  // só corrige folga pequena: desvio grande quer dizer que o clipe põe o cabo noutra direção (vale o do jogo)
  const w = (1 - sm((d - .3) / .2)) * (1 - sm((u0.angleTo(v) - .35) / .35));
  if (w > 0 && d > .04) { const giro = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(u0, v), w), pai = g.parent.getWorldQuaternion(new THREE.Quaternion());
    g.quaternion.copy(pai.clone().invert().multiply(giro).multiply(pai)); g.updateMatrixWorld(true); [base, ponta] = eixoArma(g); }
  const u = ponta.clone().sub(base).normalize();
  const punho = g.children[0].userData.item === 'fireaxe' ? .2 : .16, falta = R.clone().sub(base.clone().addScaledVector(u, punho)), pos = g.getWorldPosition(new THREE.Vector3()).add(falta); g.position.copy(g.parent.worldToLocal(pos)); g.updateMatrixWorld(true); };
H.posClip = empunha(H, MACHADO); AM.posClip = empunha(AM, TACO_AM);
const poeH = (h, x, z, ry, clip) => { pose(h, { x: P0.x + x, z: P0.z + z, ry, clip }); PZ.apoiar(h, 0); h.g.visible = true; };
const OESTE = -Math.PI / 2, LESTE = Math.PI / 2;

// sobrevivente: [instante, clipe, quadro(s), loop]; mistura de 0,2 s
const HITS = [7.55, 8.75], GOLPE = ['s_attackbat02_hit', 's_attackbat01_hitb'], EMPURRA = 9.75, OX = LESTE + Math.PI;
const eo = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const volta = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;   // gira pelo lado curto
// direção dele: cada golpe num alvo diferente (o corpo gira antes de bater)
const rySf = s => { let r = LESTE; if (s >= 3.2) r = lerp(LESTE, OX, sm((s - 3.2) / .7));
  r = volta(r, OX - .6, sm((s - 6.8) / .3)); r = volta(r, OX + .8, sm((s - 8.0) / .3)); r = volta(r, Math.atan2(.9, .42), sm((s - 9.3) / .25));
  r = volta(r, OX, sm((s - 10.4) / .4)); r = volta(r, LESTE, sm((s - 11.6) / .25)); return volta(r, OESTE, sm((s - 13.3) / .2)); };
// posição: corre até lá, dá um passo para dentro de cada golpe e volta meio passo
const base = s => s < 5.6 ? [.55, 1.35] : s < 7.0 ? [lerp(.55, -6.6, sm((s - 5.6) / 1.45)), lerp(1.35, .1, sm((s - 5.6) / .8))] : s < 11.8 ? [-6.6, .1]
  : [lerp(-6.6, .2, clamp((s - 11.8) / 1.6)), lerp(.1, 1.35, clamp((s - 11.8) / 1.6))];
const posS = s => { const [x, z] = base(s); let d = 0, r = 0;
  [...HITS, EMPURRA].forEach(h => { const u = s - h; if (u > -.45 && u < .7) { d = u < 0 ? .3 * sm((u + .45) / .45) : lerp(.3, 0, sm((u - .2) / .5)); r = rySf(h); } });
  return [x + Math.sin(r) * d, z + Math.cos(r) * d]; };
// quadro do contato e alcance de cada golpe, medidos no clipe: a cabeça do machado mais à frente na altura do peito para cima
const ALC = GOLPE.map(nome => { let best = null, ant = null; for (let q = 0; q < PZ.clipLen(nome); q++) { pose(H, { x: 0, z: 0, ry: 0, clip: [nome, q, false] }); H.g.visible = true; PZ.sync(H); H.g.updateMatrixWorld(true); const [, p] = eixoArma(MACHADO);
    const v = ant ? p.distanceTo(ant) : 0; ant = p.clone(); const nota = p.z - Math.abs(p.y - 1.35) * .8 + (ant ? 0 : -9); if (!best || nota > best.nota) best = { q, nota, x: p.x, y: p.y, z: p.z }; }
  return best; });
window.__alc = ALC;
const TS = [[0, s => cl('s_idlebat', s * 24, true)], [5.6, s => cl('s_runbat', (s - 5.6) * 34, true)], [7.0, s => cl('s_idleaimbat', s * 24, true)],
  ...HITS.flatMap((h, k) => [[h - ALC[k].q / 30, s => cl(GOLPE[k], (s - h) * 30 + ALC[k].q, false)], [h + .6, s => cl('s_idleaimbat', s * 30, true)]]),
  [EMPURRA - .4, s => cl('s_shove_bat', (s - EMPURRA + .4) * 30, false)], [EMPURRA + .55, s => cl('s_idleaimbat', s * 30, true)],
  [11.8, s => cl('s_runbat', (s - 11.8) * 34, true)], [13.4, s => cl('s_idlebat', s * 24, true)]];
const clipS = s => { let i = 0; TS.forEach((t, k) => { if (s >= t[0]) i = k; }); const c = TS[i][1](s), w = i ? sm((s - TS[i][0]) / .2) : 1;
  if (w < 1) { const a = TS[i - 1][1](s); c.push(null, [a[0], a[1], a[2], 1 - w]); } return c; };
// amigo: caído, recua se arrastando enquanto eles chegam, levanta apoiando e corre
const posA = s => s < 11.6 ? [-9.0 + .35 * sm((s - 1.2) / 2.2) + .45 * sm((s - 4.6) / 2.6), -.25 + .12 * sm((s - 4.6) / 2)] : [lerp(-8.2, .1, clamp((s - 11.6) / 1.8)), lerp(-.13, -1.3, clamp((s - 11.6) / 1.8))];
const arrasta = s => (s > 1.2 && s < 3.4) || (s > 4.6 && s < 7.2);
const amigo = s => { const [x, z] = posA(s); let ry = OESTE, c;
  if (s < 10.6) { c = arrasta(s) ? cl('s_scramblefloorback', s * 30, true) : cl('s_scramblefloorbackidle', s * 30, true);
    const t0 = [1.2, 3.4, 4.6, 7.2].filter(t => s >= t && s < t + .25).pop(); if (t0 != null) { const ant = arrasta(t0 - .05) ? 's_scramblefloorback' : 's_scramblefloorbackidle'; c.push(null, [ant, s * 30, true, 1 - sm((s - t0) / .25)]); } }
  else if (s < 11.6) c = cl('s_scramblefloorbacktoidle', (PZ.clipLen('s_scramblefloorbacktoidle') - 1) * clamp((s - 10.6) / 1.0), false);
  else if (s < 13.4) { c = cl('s_runbat', (s - 11.6) * 34 + 5, true); ry = volta(OESTE, Math.atan2(8.3, -1.2), sm((s - 11.6) / .25)); }
  else c = cl('s_idle', s * 24, true);
  poeH(AM, x, z, ry, c); };
// horda: cada um anda na velocidade do próprio passo (medida no clipe, m por quadro), então o pé não desliza.
// [lugar x, z, de onde vem (direção do andar), quando chega (s), clipe, morre (s)]
const PASSO = { z_walk: .044, z_walk2: .035, z_walk3: .048, z_walk5: .019 };
const HORDA = [[-10.0, .5, 1, -.1, 4, 'z_walk2', 99], [0, 0, .8, -.6, HITS[0] - .35, 'z_walk2', HITS[0]], [0, 0, 1, -.35, HITS[1] - .35, 'z_walk2', HITS[1]], [-5.75, .5, .15, -1, EMPURRA - .35, 'z_walk2', EMPURRA],
  [-11.0, -.9, 1, 0, 6, 'z_walk2', 99], [-9.2, 2.3, .4, -1, 8, 'z_walk5', 99], [-11.4, -2.0, 1, .15, 10, 'z_walk5', 99], [-11.2, .2, 1, 0, 7.5, 'z_walk5', 99],
  [-7.3, 2.5, -.1, -1, 9, 'z_walk5', 99], [-5.9, 2.9, -.25, -1, 10, 'z_walk5', 99], [-11.9, 1.5, 1, -.2, 11, 'z_walk2', 99], [-10.4, 1.9, .8, -.6, 7, 'z_walk2', 99], [-13, -.5, 1, 0, 12, 'z_walk5', 99], [-8.4, 3.2, .1, -1, 10.5, 'z_walk5', 99]];
// os alvos chegam exatamente onde a cabeça do machado passa
[1, 2].forEach(k => { const h = HITS[k - 1], a = ALC[k - 1], [x, z] = posS(h), r = rySf(h);
  HORDA[k][0] = x + Math.sin(r) * (a.z - .04) + Math.cos(r) * a.x; HORDA[k][1] = z + Math.cos(r) * (a.z - .04) - Math.sin(r) * a.x; });
const QUEDA = { 1: 'z_hitdeath_headright', 2: 'z_hitdeath_headright', 3: 'z_shovestagger_3m' };
// para onde o golpe joga o alvo (do herói para ele) e quem está perto cambaleia junto
const DIR = {}; [[1, HITS[0]], [2, HITS[1]], [3, EMPURRA]].forEach(([k, h]) => { const [x, z] = posS(h), dx = HORDA[k][0] - x, dz = HORDA[k][1] - z, d = Math.hypot(dx, dz) || 1; DIR[k] = [dx / d, dz / d]; });
const gira = (a, b, max) => a + clamp(Math.atan2(Math.sin(b - a), Math.cos(b - a)), -max, max);
// simulação a 30 passos por segundo do mundo, calculada uma vez: posição, direção, metros andados e quanto está andando (0..1)
const DT = 1 / 30, NS = 690, SIM = [];
{ const A = HORDA.map(([gx, gz, dx, dz, T, c]) => { const n = Math.hypot(dx, dz), ux = dx / n, uz = dz / n, v = PASSO[c] * 30; return { x: gx - ux * v * T, z: gz - uz * v * T, ux, uz, v, ry: Math.atan2(ux, uz), m: RH(gx + 31) * 2, w: 1 }; });
  for (let i = 0; i <= NS; i++) { const s = i * DT, [hx, hz] = posS(Math.min(s, 11.8)), [ax, az] = posA(Math.min(s, 11.6));
    A.forEach((q, k) => { const [gx, gz, , , T, , mo] = HORDA[k]; if (s >= mo) { q.w = 0; return; }
      let tx = gx, tz = gz, vai = 1, olha = null;
      const resto = (gx - q.x) * q.ux + (gz - q.z) * q.uz; if (resto <= .02) vai = 0;
      const nota = s - 6.7 - RH(k + 11) * 1.1;   // percebe o sobrevivente, um de cada vez
      if (!vai) olha = Math.atan2((nota > 0 ? hx : ax) - q.x, (nota > 0 ? hz : az) - q.z);
      const t = s - 11.9 - RH(k + 5) * .7;
      if (t > 0 && mo > 50) { tx = .8; tz = clamp(q.z, -1.2, 1.2); vai = 1; q.ux = tx - q.x; q.uz = tz - q.z; const n = Math.hypot(q.ux, q.uz) || 1; q.ux /= n; q.uz /= n; }
      // alguém logo à frente: espera em vez de atravessar (os alvos do golpe não param)
      if (vai && !(k >= 1 && k <= 3)) for (let j = 0; j < A.length; j++) { if (j === k || s >= HORDA[j][6]) continue; const ox = A[j].x - q.x, oz = A[j].z - q.z, d = Math.hypot(ox, oz); if (d < .7 && ox * q.ux + oz * q.uz > d * .5 && (A[j].w < .5 || j < k)) { vai = 0; break; } }
      q.w += clamp(vai - q.w, -DT * 4, DT * 3);
      const andou = q.v * q.w * DT; q.x += q.ux * andou; q.z += q.uz * andou; q.m += andou;
      q.ry = gira(q.ry, olha != null && q.w < .5 ? olha : Math.atan2(q.ux, q.uz), DT * 2.6); });
    SIM.push(A.map(q => [q.x, q.z, q.ry, q.m, q.w])); } }
const VIZ = []; [[1, HITS[0]], [2, HITS[1]], [3, EMPURRA]].forEach(([k, h]) => HORDA.forEach((q, j) => { if (j >= 1 && j <= 3) return; const p = SIM[Math.round(h * 30)][j], dx = p[0] - HORDA[k][0], dz = p[1] - HORDA[k][1], d = Math.hypot(dx, dz);
  if (d < 2.4) VIZ.push({ j, t: h + .08 + d * .06, dx: DIR[k][0] * .6 + dx / (d || 1) * .4, dz: DIR[k][1] * .6 + dz / (d || 1) * .4, lado: dz > 0 ? 'z_shovestaggerright_2m' : 'z_shovestaggerleft_2m' }); }));
const onde = (k, s) => { const f = clamp(s * 30, 0, NS - 1), i = Math.floor(f), u = f - i, a = SIM[i][k], b = SIM[i + 1][k]; const p = { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), ry: gira(a[2], b[2], Math.abs(Math.atan2(Math.sin(b[2] - a[2]), Math.cos(b[2] - a[2]))) * u), m: lerp(a[3], b[3], u), w: lerp(a[4], b[4], u) };
  const mo = HORDA[k][6];
  VIZ.forEach(v => { if (v.j === k && s > v.t) { const d = .4 * eo((s - v.t) / .6); p.x += v.dx * d; p.z += v.dz * d; } });
  if (s >= mo) { const [hx, hz] = posS(mo), d = (k === 3 ? .8 : .3) * eo((s - mo - .04) / .6); p.ry = Math.atan2(hx - p.x, hz - p.z); p.x += DIR[k][0] * d; p.z += DIR[k][1] * d; }
  return p; };
const horda = s => ZS.forEach((z, k) => { const p = onde(k, s), [, , , , , n, mo] = HORDA[k];
  const andando = () => cl(n, p.m / PASSO[n], true);
  // parado não é estátua: quem alcança o amigo se abaixa para morder, os outros tentam agarrar
  const parado = () => { const [ax, az] = posA(s), perto = s < 10.6 && Math.hypot(ax - p.x, az - p.z) < 1.7; if (perto) { const L = PZ.clipLen('z_bitelow_start') - 1, q = (s * 20 + k * 9) % (2 * L); return cl('z_bitelow_start', q < L ? q : 2 * L - q, false); } return cl('z_idle_lunge', s * (24 + RH(k) * 10) + k * 13, true); };
  let c;
  if (s >= mo) c = cl(QUEDA[k], (s - mo) * 30, false);
  else if (k >= 1 && k <= 3 && s >= mo - .35) c = cl('z_bite_start', (s - mo + .35) * 30, false);   // o alvo dá o bote e o golpe corta no meio
  else if (p.w > .98) c = andando();
  else { c = parado(); if (p.w > .02) { const a = andando(); c.push(null, [a[0], a[1], a[2], p.w]); } }
  const v = VIZ.filter(v => v.j === k && s >= v.t && s < v.t + 1.0).pop();
  if (v && s < mo) { const b = c; c = cl(v.lado, (s - v.t) * 30, false); const sai = sm((s - v.t - .75) / .25), entra = 1 - sm((s - v.t) / .12); if (entra > 0 || sai > 0) c.push(null, [b[0], b[1], b[2], Math.max(entra, sai)]); }
  else if (s >= mo && s < mo + .12) { const a = cl('z_bite_start', 10, false); c.push(null, [a[0], a[1], a[2], 1 - sm((s - mo) / .12)]); }
  else if (k >= 1 && k <= 3 && s >= mo - .5 && s < mo - .35) { const a = andando(); c = cl('z_bite_start', 0, false); c.push(null, [a[0], a[1], a[2], 1 - sm((s - mo + .5) / .15)]); }
  poeH(z, p.x, p.z, p.ry, c); });

// clarão do impacto no ponto do golpe
const IMPACTO = aditivo('#fff1c4', 0); IMPACTO.scale.set(.9, .9, 1); scene.add(IMPACTO);
const impactos = s => { IMPACTO.material.opacity = 0;
  [[1, HITS[0], ALC[0].y], [2, HITS[1], ALC[1].y], [3, EMPURRA, 1.2]].forEach(([k, h, y]) => { const a = Math.round((s - h) * 30), [x, z] = [HORDA[k][0], HORDA[k][1]], [dx, dz] = DIR[k];
    if (a >= 0 && a < 4) { IMPACTO.position.copy(W(x - dx * .2, y, z - dz * .2)); IMPACTO.material.opacity = 0; }
    if (k !== 3 && a >= 0 && a < 16) { puff(P0.x + x + dx * a * .05, y - a * a * .002, P0.z + z + dz * a * .05, a, { n: 16, seed: 5 + k, life: 16, size: .07, spread: .7, rise: .15, color: '#8a0f0f', op: .95 }); puff(P0.x + x + dx * a * .09, y + .1, P0.z + z + dz * a * .09, a, { n: 8, seed: 15 + k, life: 16, size: .045, spread: .5, rise: .6, color: '#b01515', op: .9 }); }
    const q = Math.round((s - h - .55) * 30); if (q >= 0 && q < 18) puff(P0.x + x + dx * .9, .12, P0.z + z + dz * .9, q, { n: 12, seed: 25 + k, life: 18, size: .22, spread: .9, rise: .25, color: '#6b5a44', op: .5 }); }); };

// ---------- luz: noite de chuva, o farol é a luz principal ----------
const NEVOA = new THREE.Fog('#16243a', 10, 46);
const luz = s => { scene.background.set('#0a1220'); scene.fog = NEVOA; hemi.color.set('#6f86ab'); hemi.groundColor.set('#141a14'); hemi.intensity = 1.25;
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
  impactos(s); amigo(s); horda(s); caras(s); if (video(f) >= 3.4 && video(f) < 4.6) { CHAVE.position.copy(W(x - 1.4, 2.0, z + 1.1)); CHAVE.intensity = 6; }   /* o rosto dele no plano do carro */
  if (s >= 13.4) { H.g.visible = false; AM.g.visible = false; }   // os dois já estão na picape
   sun.position.copy(W(x - 6, 14, z + 7)); sun.target.position.copy(W(x, 0, z)); sun.target.updateMatrixWorld(); return W(x, 0, z); };

// ---------- câmera e texto ----------
// horizonte sem borda: céu em degradê e três fileiras de mata na névoa, num anel que acompanha a câmera (além do chão que se vê)
const CEU = (() => { const c = document.createElement('canvas'); c.width = 2048; c.height = 512; const x = c.getContext('2d'), HZ = 428;   // linha do chão na textura (y = 0 do mundo)
  const g = x.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#0a1220'); g.addColorStop(.55, '#14233a'); g.addColorStop(1, '#30476a'); x.fillStyle = g; x.fillRect(0, 0, 2048, 512);
  [['#22344f', 118, 13, 0], ['#1a2a40', 88, 17, 900], ['#142033', 58, 23, 1700]].forEach(([cor, alto, passo, semente]) => { x.fillStyle = cor;
    for (let i = 0, u = 0; u < 2048; i++, u += passo * (.6 + RH(i + semente) * .8)) { const h = alto * (.6 + RH(i + semente + 7) * .8), l = passo * (1 + RH(i + semente + 13));
      for (const d of [0, -2048, 2048]) { x.beginPath(); for (let k = 0; k <= 5; k++) { const y = HZ - h * (1 - k / 6), w = l * (k + 1) / 6; x.lineTo(u + d - w, y + h / 6); x.lineTo(u + d - w * .45, y + h / 7); } x.lineTo(u + d - l, HZ + 20); x.lineTo(u + d + l, HZ + 20); for (let k = 5; k >= 0; k--) { const y = HZ - h * (1 - k / 6), w = l * (k + 1) / 6; x.lineTo(u + d + w * .45, y + h / 7); x.lineTo(u + d + w, y + h / 6); } x.lineTo(u + d, HZ - h); x.fill(); } } });
  const n = x.createLinearGradient(0, HZ - 50, 0, HZ + 8); n.addColorStop(0, 'rgba(22,36,58,0)'); n.addColorStop(1, '#16243a'); x.fillStyle = n; x.fillRect(0, HZ - 50, 2048, 142);
  const T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.wrapS = THREE.RepeatWrapping; T.repeat.x = 3;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(52, 52, 36, 64, 1, true), new THREE.MeshBasicMaterial({ map: T, side: THREE.BackSide, fog: false })); m.position.y = 36 * (HZ / 512) - 18; m.frustumCulled = false; scene.add(m);
  // véu de névoa rente ao chão: some com a linha onde o chão longe acabava
  const v = document.createElement('canvas'); v.width = 4; v.height = 128; const vx = v.getContext('2d'), vg = vx.createLinearGradient(0, 0, 0, 128); vg.addColorStop(0, 'rgba(22,36,58,0)'); vg.addColorStop(.6, 'rgba(22,36,58,.96)'); vg.addColorStop(1, '#16243a'); vx.fillStyle = vg; vx.fillRect(0, 0, 4, 128);
  const VT = new THREE.CanvasTexture(v); VT.colorSpace = THREE.SRGBColorSpace; const veu = new THREE.Mesh(new THREE.CylinderGeometry(30, 30, 4.5, 64, 1, true), new THREE.MeshBasicMaterial({ map: VT, side: THREE.BackSide, transparent: true, depthWrite: false, fog: false })); veu.position.y = 1.75 - m.position.y; veu.frustumCulled = false; m.add(veu); return m; })();
let TREME = 0, ULT = 0, SEMMATO = 2.2;
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const s = noMundo(video(f)), golpe = Math.max(0, ...HITS.map(h => s >= h && s < h + .25 ? 1 - (s - h) / .25 : 0));
  const o = olho.clone().add(V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a)).add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), 0).multiplyScalar(golpe * .035 + TREME));
  livre(o, alvo, fov); fpCamera(camP); CEU.position.x = o.x; CEU.position.z = o.z;
  // no plano do amigo levantando, quem passaria na frente da lente sai do quadro
  if (s >= 10.55 && s < 13.3) { const d = alvo.clone().sub(o).setY(0), L = d.length(); d.divideScalar(L); ZS.forEach(z => { const q = z.g.position.clone().sub(o).setY(0), a = q.dot(d); if (a < L - .5 && a > -1 && q.addScaledVector(d, -a).length() < 1.3) z.g.visible = false; }); } PLACAS.forEach(([m, b]) => { m.visible = Math.hypot(b.x - o.x, b.z - o.z) > (o.y < 3 ? SEMMATO : 0); }); rain(alvo.x, alvo.z, f, .75); };
const marco = n => { const s = noMundo(video(ULT)); if (n === 'carro') return W(carroX(s), 0, 0); if (n === 'amigo') { const [x, z] = posA(s); return W(x, 0, z); } const k = n === 'golpe1' ? 1 : 2, [hx, hz] = posS(HITS[k - 1]); return W((hx + HORDA[k][0]) / 2, 0, (hz + HORDA[k][1]) / 2); };
const CAM = criarCameras({ mundo: f => { ULT = f; return mundo(f); }, olhar, ry: LESTE, ponto: a => W(a[0], a[1], a[2]), marco, cabeca: () => H.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()), semCabeca: () => {}, treme: a => { TREME = a; } });
// o 'rosto' olha a frente DELE neste plano (ele já virou para trás)
CAM.rosto = (lf, f, len, p) => { mundo(f); const t = sm(lf / len), s = noMundo(video(f)), r = rySf(s), h = H.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()), fr = V(Math.sin(LESTE + Math.PI), 0, Math.cos(LESTE + Math.PI));
  CHAVE.position.copy(h.clone().addScaledVector(fr, 1.1).add(V(0, .35, 1.0))); CHAVE.intensity = 3.5;
  olhar(h.clone().addScaledVector(fr, lerp(p.dist[0], p.dist[1], t)).add(V(0, -.04, .55)), h.clone().add(V(0, -.16, 0)), f, p.lente, .004); };
// golpe visto de lado, em 3/4 por trás dele: machado, alvo e queda no mesmo quadro
CAM.golpe = (lf, f, len, p) => { mundo(f); ULT = f; const t = sm(lf / len), k = p.alvo, [hx, hz] = posS(k === 3 ? EMPURRA : HITS[k - 1]), mx = (hx + HORDA[k][0]) / 2 - DIR[k][0] * .08, mz = (hz + HORDA[k][1]) / 2;
  // de lado para o eixo do golpe (câmera em -z), girada um pouco para trás dele
  let [dx, dz] = DIR[k], nx = dz, nz = -dx; if (nz > 0) { nx = -nx; nz = -nz; }
  const d = lerp(p.dist[0], p.dist[1], t), ang = p.angulo + (p.orbita || 0) * t, ox = nx * Math.cos(ang) - dx * Math.sin(ang), oz = nz * Math.cos(ang) - dz * Math.sin(ang);
  SEMMATO = 3.6; olhar(W(mx + ox * d, p.altura, mz + oz * d), W(mx, .95, mz), f, p.lente, .003); SEMMATO = 2.2; };
const CHAVE = new THREE.PointLight('#ffdfb0', 0, 9, 1.4); scene.add(CHAVE);
CAM.final = (lf, f, len) => { mundo(f); ULT = f; const s = noMundo(video(f)), cx = carroX(s), x = cx - 4.6, t = sm(lf / len);
  H.g.visible = AM.g.visible = true; caras(s, true); MACHADO.visible = TACO_AM.visible = false; ZS.forEach(z => { z.g.visible = false; });
  poeH(H, x, -.4, OESTE - .12, cl('s_idle', s * 24, true)); poeH(AM, x, .4, OESTE + .12, cl('s_idle', s * 24 + 41, true)); CHAVE.position.copy(W(x - 1.8, 2.4, .5)); CHAVE.intensity = 17;
  SEMMATO = 3.2; olhar(W(x - lerp(7.0, 6.4, t), 1.4, lerp(.25, -.1, t)), W(x, 1.06, 0), f, 29, .002); SEMMATO = 2.2; };
const TAKES = takesDoPlano(window.PLANO, CAM, {});
// dados vivos para a edição: etiqueta na cabeça, distância e zumbis em volta do amigo
const _v = new THREE.Vector3(), tela = q => { const h = q === 'voce' ? H : AM; h.pz.bones.Bip01_Head.getWorldPosition(_v); _v.y += .28; camP.updateMatrixWorld(); _v.project(camP); return { x: (_v.x + 1) * 540, y: (1 - _v.y) * 960 }; };
const dados = () => ({ dist: Math.hypot(H.g.position.x - AM.g.position.x, H.g.position.z - AM.g.position.z), perto: ZS.filter((z, k) => ULTW < HORDA[k][6] && Math.hypot(z.g.position.x - AM.g.position.x, z.g.position.z - AM.g.position.z) < 4).length });
let ULTW = 0;
// depuração: window.__dbg = {clip, q, ang, sem} posa só ele e olha de perto; window.__passo(clipe) mede o pé no chão
window.__passo = nome => { const h = ZS[0], r = []; for (let q = 0; q < PZ.clipLen(nome); q++) { pose(h, { x: 0, z: 0, ry: 0, clip: [nome, q, true] }); h.g.visible = true; PZ.sync(h); h.g.updateMatrixWorld(true); const f = ['L', 'R'].map(l => h.pz.bones['Bip01_' + l + '_Foot'].getWorldPosition(new THREE.Vector3())); r.push(f.map(p => [+p.z.toFixed(3), +p.y.toFixed(3)])); } return r; };
const DBG = () => { const d = window.__dbg; if (d.olho) { SEMMATO = d.sem; olhar(W(...d.olho), W(...d.alvo), 0, d.lente || 50, 0); SEMMATO = 2.2; return; } ZS.forEach(z => { z.g.visible = false; }); AM.g.visible = false; H.posClip = d.sem ? null : empunha(H, MACHADO); MACHADO.visible = true;
  poeH(H, -4, 0, LESTE, cl(d.clip, d.q, false)); const c = W(-4, d.y || 1.05, 0), R = d.raio || 3; SEMMATO = 4; olhar(c.clone().add(V(Math.sin(d.ang) * R, d.sobe ?? .45, Math.cos(d.ang) * R)), c, 0, d.lente || 36, 0); SEMMATO = 2.2; };
run(TAKES.map(fn => (lf, f, len, c) => { CHAVE.intensity = 0; fn(lf, f, len, c); if (window.__dbg) { DBG(); document.querySelectorAll('#main>div').forEach(e => { e.style.opacity = 0; }); return; } ULTW = noMundo(video(f)); edicao(video(f), { tela, dados, fim: window.PLANO.fim }); }));
window.__mundo = { H, AM, ZS };
