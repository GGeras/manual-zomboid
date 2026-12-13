// CURTA "Ferro-velho" (13/12, revisão 1) — só o MUNDO (skill cinema-3d): o mapa da Sandbox (assets/sandbox/ferroVelhoCurta.cena.json, montarSandbox
// = o mesmo do vídeo), o mecânico (PZ.PERSONAGENS.mecanico via EP.visual) e os zumbis do jogo numa linha do tempo contínua.
// Câmeras e tempos: epferro.plano.json. História: trabalha na bateria → o alarme do carro dispara → só 3 zumbis saem do meio das carcaças
// (alívio) → mata os três com a chave inglesa → calma, sangue na roupa → a câmera sobe: uma horda enorme vem para o ferro-velho (o alarme chamou).
// Clipes do jogo: s_makinglow, s_idle, s_wipe, s_hitreact, s_breath, s_idlebat, s_attackbat; z_walk, z_walk2, z_lunge, z_death, z_deathleft.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { fpCamera } from './tiles.js';
import { montarSandbox } from './cena.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());
const ang = a => ((a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;   // diferença de ângulo em (−π, π]

// ---------- lugar: o mapa da Sandbox sem pessoas (ele e os zumbis andam aqui, pelo código) ----------
const PALCO = [...scene.children];
PALCO.forEach(c => { if (!c.isLight) c.visible = false; });   // palco padrão do engine (rua, casas) fora
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/ferroVelhoCurta.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j) => ({ x: X0 + .5 + i, z: Z0 + .5 + j });   // ladrilho da Sandbox → mundo (o mesmo do cena.js)
// pisos e sprites do mapa são MeshBasic (sem luz): tingidos com a luz do fim de tarde; o clima 'calor' da Sandbox (filtro claro na tela) fica fora
const tingir = () => MAPA.C.G.traverse(o => { const m = o.material; if (m && m.isMeshBasicMaterial && !m.userData.tarde) { m.color.set('#8c7461'); m.userData.tarde = true; } });
tingir();
let CARRO = null; MAPA.C.G.traverse(o => { if (o.userData && o.userData.kind === 'carnormalsmash_front' && Math.abs(o.position.z - 12.5) < .2) CARRO = o; });

// ---------- luz: fim de tarde (o frame() do engine chama light('day') a cada quadro: reaplicada no mundo(f)) ----------
let LONGE = 0;   // 0..1: na subida final a neblina abre para mostrar a horda
const tarde = () => { scene.background.set('#5a3e2e'); scene.fog.color.set('#5a3e2e'); scene.fog.near = lerp(20, 60, LONGE); scene.fog.far = lerp(64, 170, LONGE);
  hemi.color.set('#e8c4a2'); hemi.groundColor.set('#3a2c20'); hemi.intensity = .55; sun.color.set('#ffa868'); sun.intensity = 1.25; };

// ---------- quem é quem ----------
const P0 = W(20.2, 12.9);   // ele: ajoelhado na bateria, o carro e a caixa de ferramentas à direita
const RY0 = 0;              // de frente para a bateria e, ao fundo, as carcaças (+z)
// chave inglesa do jogo na mão direita: a malha de ARMA (weapons/1handed/Wrench.x, como o w_bat), presa no osso de arma do jogo
// (rev. 2: a malha de item ficava solta ao lado do punho)
// o osso de arma só fica na palma nos clipes de arma (no s_idle/s_makinglow ele anda solto): a chave vai presa na MÃO, no ponto que o
// Bip01_Prop1 ocupa no s_idlebat (medido aqui), e acompanha a mão em todos os clipes
const CHAVE = new THREE.Group(); { pose(S, { x: P0.x, z: P0.z, ry: 0, clip: ['s_idlebat', 0, true] }); S.g.updateMatrixWorld(true);
  const L = S.pz.bones.Bip01_R_Hand.matrixWorld.clone().invert().multiply(S.pz.bones.Bip01_Prop1.matrixWorld); L.decompose(CHAVE.position, CHAVE.quaternion, CHAVE.scale);
  CHAVE.add(PZ.propMesh('w_wrench')); PZ.attach(S, 'Bip01_R_Hand', CHAVE); }

// ---------- deserto em volta (rev. 2): areia do jogo até o horizonte, a rodovia seguindo dos dois lados, pedras, feno seco e galhos ----------
// tudo malha/sprite de chão do jogo (regra 14); o mapa ocupa os ladrilhos 0..39 × 0..31 (rodovia em j 0..5)
const NO_MAPA = (i, j) => i >= 0 && i <= 39 && j >= 0 && j <= 31;
MAPA.C.chao(['blends_natural_01_5', 'blends_natural_01_6', 'blends_natural_01_7', 'blends_natural_01_0'], -150, -110, 190, 170, { sorte: true, pula: (i, j) => NO_MAPA(i, j) || (j >= 0 && j <= 5), y: .006 });
MAPA.C.chao(['floors_exterior_street_01_0', 'floors_exterior_street_01_1', 'floors_exterior_street_01_2', 'floors_exterior_street_01_3', 'floors_exterior_street_01_4', 'floors_exterior_street_01_5'], -150, 0, 190, 5, { sorte: true, pula: NO_MAPA, y: .006 });
MAPA.C.chao('blends_street_01_5', -150, 6, 190, 6, { pula: NO_MAPA, y: .007 }); tingir();
let SEM = 11; const rnd = () => (SEM = (SEM * 9301 + 49297) % 233280) / 233280;
for (const [arq, ks] of [['MaterialWeapon', ['stone']], ['Food', ['haytuft']], ['Material', ['twigs']], ['JunkWeapon', ['largebranch_broken']], ['AnimalPart', ['cow_skull']]])
  await import(`./assets/pz/itens/${arq}.js`).then(m => PZ.addModelos({ mesh: Object.fromEntries(ks.map(k => [k, m.default.mesh[k]])), tex: Object.fromEntries(Object.entries(m.default.tex).filter(([t]) => ks.includes(t))) }));
const DESERTO = new THREE.Group(); scene.add(DESERTO);
const peca = (nome, i, j, esc, achata = 1, sombra = true) => { const g = PZ.itemModel(nome); g.scale.set(esc, esc * achata, esc); g.rotation.y = rnd() * 6.28;
  g.traverse(o => { if (o.isMesh) { o.castShadow = sombra; o.material = o.material.clone(); o.material.color.multiplyScalar(.82 + rnd() * .2); } });
  g.position.set(X0 + .5 + i, 0, Z0 + .5 + j); DESERTO.add(g); return g; };
const touceira = (i, j, e) => { for (let k = 0; k < 3 + (rnd() * 3 | 0); k++) peca(k % 3 ? 'haytuft' : 'twigs', i + (rnd() - .5) * e * .5, j + (rnd() - .5) * e * .5, e * (2.2 + rnd() * 1.6), 1.4); };   // planta seca: feno e gravetos do jogo juntos
const pedra = (i, j, e) => { peca('stone', i, j, e * (2.5 + rnd() * 4), .55 + rnd() * .4); if (rnd() < .5) peca('stone', i + (rnd() - .5) * 1.4, j + (rnd() - .5) * 1.4, e * (1.2 + rnd() * 1.6), .6); };
for (let n = 0; n < 900; n++) {   // mais perto do ferro-velho = mais denso; fora da pista
  const a = rnd() * 6.28, d = 24 + Math.pow(rnd(), 1.6) * 110, i = 20 + Math.sin(a) * d * 1.1, j = 16 + Math.cos(a) * d;
  if (NO_MAPA(Math.floor(i), Math.floor(j)) || (j > -1.5 && j < 7)) continue;
  const r = rnd(); if (r < .5) touceira(i, j, 1); else if (r < .85) pedra(i, j, 1); else if (r < .97) peca('largebranch_broken', i, j, 1.4 + rnd(), 1, d < 60); else peca('cow_skull', i, j, 1.1); }
for (let n = 0; n < 70; n++) {   // dentro da cerca: mato seco encostado nas paredes e pedras soltas (longe do caminho dos zumbis e dele)
  const lado = n % 4, t = rnd(), i = lado === 0 ? 4 + t * 33 : lado === 1 ? 4 + t * 33 : lado === 2 ? 3.6 : 37.4, j = lado === 0 ? 7.6 : lado === 1 ? 30.4 : 8 + t * 22;
  if (rnd() < .7) touceira(i, j, .55); else pedra(i, j, .35); }
for (let n = 0; n < 160; n++) {   // pátio: pedrinhas, gravetos e feno soltos na areia (o chão não fica liso); longe dele (3,5 m)
  const i = 4 + rnd() * 33, j = 8 + rnd() * 22; if (Math.hypot(i - 20.2, j - 12.9) < 3.5) continue;
  const r = rnd(); if (r < .45) peca('stone', i, j, .6 + rnd() * 1.1, .7, false); else if (r < .75) peca('twigs', i, j, .8 + rnd() * .6, 1, false); else peca('haytuft', i, j, .9 + rnd() * .9, 1.2, false); }
for (let n = 0; n < 50; n++) { const i = -60 + rnd() * 160, j = rnd() < .5 ? -1 - rnd() * 1.5 : 6.4 + rnd() * 1.2; if (!NO_MAPA(Math.floor(i), Math.floor(j))) touceira(i, j, .7); }   // capim seco na beira da rodovia

// sangue na roupa: a textura do macacão e do corpo do jogo com manchas por cima (nível 0..3, um por zumbi morto)
const manchas = (map, n, seed) => { const img = map.image, c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0); let r = seed; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  x.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < n; i++) { const px = rnd() * c.width, py = rnd() * c.height, rr = (4 + rnd() * 16) * c.width / 1024;
    x.fillStyle = `rgba(${60 + rnd() * 30 | 0},${4 + rnd() * 8 | 0},${8 + rnd() * 6 | 0},${.55 + rnd() * .35})`;
    x.beginPath(); x.ellipse(px, py, rr, rr * (.5 + rnd()), rnd() * 3, 0, 7); x.fill();
    for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(px + (rnd() - .5) * rr * 4, py + (rnd() - .5) * rr * 4, rr * .25 * rnd() + 1, 0, 7); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = map.colorSpace; t.flipY = map.flipY; t.wrapS = map.wrapS; t.wrapT = map.wrapT; return t; };
const ROUPA = ['wear0', 'body'].map(k => S.pz.meshes[k]).filter(Boolean).map(me => {
  const base = me.material.map, nv = [base]; for (let l = 1; l <= 3; l++) nv.push(manchas(base, l * 55, 7 + l * 13)); return { me, nv }; });
let SUJO = -1; const sujar = l => { if (l === SUJO) return; SUJO = l; ROUPA.forEach(({ me, nv }) => { me.material.map = nv[l]; me.material.needsUpdate = true; }); };

// sangue no chão (rev. 2): as manchas de chão do jogo (blood_floor_*), não mais discos chapados; crescem com o tempo
const POCAS = [];
const poca = (nome, x, z, tam, gira) => { const i = x - MAPA.C.G.position.x, j = z - MAPA.C.G.position.z; MAPA.C.chao(nome, 0, 0, 0, 0, { decalque: 1, y: 0 });
  const m = MAPA.C.G.children[MAPA.C.G.children.length - 1]; m.setMatrixAt(0, new THREE.Matrix4()); m.instanceMatrix.needsUpdate = true;
  m.position.set(i, .03 + POCAS.length * .0004, j); m.rotation.y = gira; m.material.color.set('#80584a'); m.visible = false; m.userData.tam = tam; POCAS.push(m); return m; };
const sangra = (m, s) => { m.visible = s > 0; m.scale.set(m.userData.tam * s, 1, m.userData.tam * s); };

const POCAS_Z = [];

// ---------- linha do tempo (quadros a 30 fps; cortes de window.__CUTS) ----------
let TL = null;
const linha = () => { if (TL) return TL; const c = window.__CUTS;
  TL = { up: c[3] + 20, alarme: c[4] + 20, alivio: c[6] + 30, kills: [c[7] + 15, c[8] + 15, c[9] + 15], calma: c[10] + 20 };
  TL.wipe = TL.up + 62; TL.susto = TL.alarme + 3; TL.vira = TL.alarme + 16; TL.firma = c[6] + 50; return TL; };
const HIT = 12;   // quadro do s_attackbat em que a chave encontra a cabeça
const TRECHOS = () => { const t = linha(), L = [
  [0, 0, f => ['s_makinglow', f, true]],
  [t.up, 48, f => ['s_idle', f - t.up, true]],                                   // levanta devagar: 1,6 s de mistura ajoelhado → em pé
  [t.wipe, 20, f => ['s_wipe', (f - t.wipe) * .85, false]],
  [t.wipe + 95, 24, f => ['s_idle', f - t.wipe, true]],
  [t.susto, 6, f => ['s_hitreact', f - t.susto, false]],
  [t.susto + 30, 18, f => ['s_idle', f - t.susto, true]],
  [t.alivio, 20, f => ['s_breath', f - t.alivio, true]],                         // alívio: são só três
  [t.firma, 14, f => ['s_idlebat', f - t.firma, true]]];
  t.kills.forEach(k => { L.push([k - HIT, 4, f => ['s_attackbat', f - (k - HIT), false]]); L.push([k - HIT + 28, 8, f => ['s_idlebat', f - k, true]]); });
  L.push([t.calma, 26, f => ['s_breath', (f - t.calma) * .8, true]]);
  return L; };
const clipS = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = L[k][2](f), b = L[k][1]; if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[3] = null; c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b)]; } return c; };

// ---------- os 3 zumbis: saem do corredor entre as carcaças depois do alarme e chegam um de cada vez ----------
const ZI = [2, 7, 5];
// rev. 2: cada um vem de um lado, no seu passo (não chegam mais em bando): o 1º pelo corredor entre as filas de carcaças (de frente),
// o 2º de trás da picape e do sedã (pela esquerda), o 3º da rodovia, pelo portão (por trás dele). Antes de sair de trás do carro ficam fora de cena.
const ROTAS = [   // [caminho em ladrilhos], ângulo de chegada em volta dele (rad, 0 = +z = frente dele), distância de chegada, velocidade (m/s), morte
  { pts: [[19.3, 24.0], [19.4, 17.6]], a: .3, r: 1.1, v: 1.05, morte: 'z_death' },
  { pts: [[11.0, 17.4], [16.6, 15.9], [17.6, 14.4]], a: -1.35, r: 1.1, v: 1.15, morte: 'z_deathleft' },
  { pts: [[19.5, 3.2], [19.5, 8.6], [19.4, 11.0]], a: -2.75, r: 1.1, v: 1.0, morte: 'z_death' }];
const ZPASSO = .0406;   // passo medido do z_walk (m por quadro do clipe)
let ZT = null;
const zumbis = () => { if (ZT) return ZT; const t = linha();
  ZT = ROTAS.map((r, k) => { const fim = { x: P0.x + Math.sin(r.a) * r.r, z: P0.z + Math.cos(r.a) * r.r }, pts = [...r.pts.map(([i, j]) => W(i, j)), fim];
    let L = 0; const seg = pts.slice(1).map((b, i) => { const a = pts[i], d = Math.hypot(b.x - a.x, b.z - a.z); L += d; return d; });
    const chega = t.kills[k] - 9, sai = Math.max(t.alarme + 24, chega - L / r.v * 30);
    return { pts, seg, L, v: r.v, sai, chega, fim, morte: r.morte, kill: t.kills[k] }; });
  return ZT; };
const naRota = (z, f) => { let d = clamp((f - z.sai) / (z.chega - z.sai)) * z.L, i = 0; while (i < z.seg.length - 1 && d > z.seg[i]) { d -= z.seg[i]; i++; }
  const a = z.pts[i], b = z.pts[i + 1], u = clamp(d / z.seg[i]); return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, ry: Math.atan2(b.x - a.x, b.z - a.z) }; };
// posição e pose do zumbi k no quadro f (também usado pela câmera "zumbi")
const zEm = (k, f) => { const z = zumbis()[k], p = naRota(z, f), para = Math.atan2(P0.x - p.x, P0.z - p.z);
  if (f < z.chega) { const vira = sm((f - z.chega + 25) / 25); return { ...p, ry: p.ry + ang(para - p.ry) * vira, clip: [k % 2 ? 'z_walk2' : 'z_walk', clamp((f - z.sai) / (z.chega - z.sai)) * z.L / ZPASSO + k * 7, true] }; }
  if (f < z.kill) return { ...p, ry: para, clip: ['z_lunge', (f - z.chega) * 1.2, false] };
  return { ...p, ry: para, clip: [z.morte, Math.min((f - z.kill) * .8, 44), false], morto: f - z.kill }; };

// ele vira para cada zumbi um pouco antes do golpe; depois da calma volta para a bateria
const ryS = f => { const t = linha(), zs = zumbis(); let ry = RY0 + .45 * sm((f - t.vira) / 30);
  zs.forEach(z => { const alvo = Math.atan2(z.fim.x - P0.x, z.fim.z - P0.z); ry += ang(alvo - ry) * sm((f - (z.kill - HIT - 16)) / 14); });
  return ry + ang(RY0 - ry) * sm((f - t.calma - 40) / 45); };

// ---------- a horda (o alarme chama): zumbis do jogo vindo de todos os lados para a cerca ----------
const NH = 260, HORDA = [];   // rev. 2: uma massa fechada vindo pelo deserto (atrás das carcaças) e duas colunas pela rodovia
for (let i = 0; i < NH; i++) { const h = PZ.zumbiPZ(16 + i, scene); h.g.visible = false;
  let r = (i * 2654435761 >>> 0) / 4294967296; const rnd = () => (r = (r * 9301 + 49297) % 1);
  const g = () => (rnd() + rnd() + rnd() - 1.5) / 1.5, C = W(20, 16); let sx, sz, ry;
  if (i % 9 < 7) { const a = g() * .62, d0 = 44 + Math.abs(g()) * 34 + rnd() * 6; sx = C.x + Math.sin(a) * d0 * 1.15; sz = C.z + Math.cos(a) * d0; ry = Math.atan2(C.x - sx, C.z - sz); }   // a massa: ombro a ombro
  else { const lado = i % 2 ? 1 : -1; sx = C.x + lado * (40 + rnd() * 50); sz = W(0, 1.2 + rnd() * 3.6).z; ry = -lado * Math.PI / 2; }                                    // pela rodovia, dos dois lados
  HORDA.push({ h, sx, sz, ry, v: (.75 + rnd() * .45) / 30, fase: rnd() * 40, clip: ['z_walk', 'z_walk2', 'z_walk3', 'z_walk4'][i % 4] }); }
const horda = (f, on) => { const t = linha(); HORDA.forEach((z, i) => { z.h.g.visible = on; if (!on) return;
  const d = Math.max(0, f - t.alarme) * z.v, x = z.sx + Math.sin(z.ry) * d, zz = z.sz + Math.cos(z.ry) * d;
  pose(z.h, { x, z: zz, ry: z.ry, clip: [z.clip, d / ZPASSO + z.fase, true] }); }); };

// alarme do carro: os faróis piscam junto (luzes do jogo no veículo, userData.lm) até o fim
const farol = f => { const l = f - linha().alarme; if (!CARRO) return; CARRO.userData.lm.emissiveIntensity = l >= 0 ? (Math.floor(l / 9) % 2 ? .2 : 1) : 0; };

// ---------- o mundo no quadro f (igual em todos os planos) ----------
let RY = RY0;
// 1ª pessoa (rev. 2): some o pescoço junto (o toco do pescoço aparecia embaixo da câmera); o olho fica onde a cabeça estava (CABECA, medido na pose)
let CABECA = new THREE.Vector3(0, .1, 0);
const semCabeca = v => { S.pz.esconde = v ? { Bip01_Neck: .001 } : null; S.pz.bones.Bip01_Neck.scale.setScalar(v ? .001 : 1); PZ.sync(S); };   // o clipPose respeita h.pz.esconde
const mundo = f => { const t = linha(), c = window.__CUTS; MAPA.atualizar(f);
  LONGE = sm((f - c[11] - 60) / 150); tarde();
  RY = ryS(f); S.g.visible = true; pose(S, { x: P0.x, z: P0.z, ry: RY, clip: clipS(f) });
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; CHAVE.visible = true; PZ.apoiar(S, 0); semCabeca(false); S.g.updateMatrixWorld(true);
  CABECA = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()).sub(S.pz.bones.Bip01_Neck.getWorldPosition(new THREE.Vector3()));
  const mortos = t.kills.filter(k => f >= k).length; sujar(mortos);
  Z.forEach(z => { z.g.visible = false; }); POCAS.forEach(m => { m.visible = false; });
  zumbis().forEach((zz, k) => { if (f < zz.sai) return; const q = zEm(k, f), z = Z[ZI[k]]; z.g.visible = true;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: q.clip }); PZ.apoiar(z, 0);
    if (q.morto >= 0) { const bx = q.x - Math.sin(q.ry) * .5, bz = q.z - Math.cos(q.ry) * .5;   // golpe na cabeça: jato e poça embaixo da cabeça
      puff(q.x, 1.55, q.z, q.morto, { n: 9, seed: 17 + k * 5, life: 16, size: .07, spread: .3, rise: -.2, color: '#7a0d14', op: .85 });
      const P = POCAS_Z[k] ||= [poca('blood_floor_large_0' + (1 + k * 2), bx - Math.sin(q.ry) * .45, bz - Math.cos(q.ry) * .45, 1.5, k * 2.1),
        poca('blood_floor_med_0' + (2 + k * 2), q.x + .3, q.z - .2, .9, k), poca('blood_floor_small_0' + (1 + k * 2), (q.x + P0.x) / 2, (q.z + P0.z) / 2, .7, k * 1.3)];
      sangra(P[0], sm((q.morto - 10) / 40)); sangra(P[1], sm((q.morto - 2) / 8)); sangra(P[2], q.morto >= 1 ? 1 : 0); } });
  horda(f, f >= c[11]);
  farol(f);
  sun.position.set(P0.x - 14, 9, P0.z - 9); sun.target.position.set(P0.x, 0, P0.z); sun.target.updateMatrixWorld();
  return P0; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f)); livre(o, alvo, fov); fpCamera(camP); };
const cabeca = () => S.pz.bones.Bip01_Neck.getWorldPosition(new THREE.Vector3()).add(CABECA);
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, get ry() { return RY; }, treme: a => { TREME = a; }, zumbi: (f, i) => zEm(i, f) });
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { if (i < TAKES.length - 1) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
