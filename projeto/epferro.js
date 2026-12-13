// CURTA "Ferro-velho" (13/12, revisão 3) — só o MUNDO (skill cinema-3d): o mapa da Sandbox (assets/sandbox/ferroVelhoCurta.cena.json, montarSandbox
// = o mesmo do vídeo), o mecânico (PZ.PERSONAGENS.mecanico via EP.visual) e os zumbis do jogo numa linha do tempo contínua.
// Câmeras e tempos: epferro.plano.json (a luta: plano.acao). História: trabalha na bateria → o alarme do carro dispara → só 3 zumbis saem do meio
// das carcaças (alívio) → vai até cada um e mata os três, cada um num lugar (o 3º vem do portão: ele corre) → calma, sangue na roupa → volta para a
// bateria → a câmera sobe: uma horda enorme vem para o ferro-velho (o alarme chamou).
// Clipes do jogo: s_makinglow, s_idle, s_wipe, s_hitreact, s_breath, s_idlebat, s_attackbat, s_walk, s_walkslow, s_run, s_lootlow;
// z_walk, z_walk2, z_lunge, z_death, z_deathleft.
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
// rev. 3 (luz): os pisos e paredes do mapa eram MeshBasic tingidos (sem luz nem sombra: imagem chapada). Agora recebem a luz do sol e as sombras
// dos carros, da cerca e das pessoas; o que tem volume (paredes, cerca, caixas) também faz sombra
const MATL = new Map();
const acender = () => MAPA.C.G.traverse(o => { const m = o.material; if (!m || !m.isMeshBasicMaterial || o.userData.sangue) return;
  let n = MATL.get(m); if (!n) { n = new THREE.MeshLambertMaterial({ map: m.map, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest, side: m.side,
      depthWrite: m.depthWrite, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits });
    n.color.copy(m.color); MATL.set(m, n); }
  o.material = n; o.receiveShadow = true; if (o.geometry && o.geometry.type === 'BoxGeometry') o.castShadow = true; });
acender();
// rev. 3: a bateria do catálogo saía com 58 cm (o dobro de uma bateria de carro): volta ao tamanho real
CENA.objetos.filter(o => o.item === 'modelo.carbattery').forEach(o => MAPA.C.G.children.forEach(g => { if (Math.hypot(g.position.x - o.x, g.position.z - o.z) < .02) g.scale.setScalar(.55); }));
let CARRO = null; MAPA.C.G.traverse(o => { if (o.userData && o.userData.kind === 'carnormalsmash_front' && Math.abs(o.position.z - 12.5) < .2) CARRO = o; });

// ---------- luz: fim de tarde no deserto (o frame() do engine chama light('day') a cada quadro: reaplicada no mundo(f)) ----------
// rev. 3: céu de pôr do sol (zênite azul → horizonte laranja, brilho em volta do sol), neblina de poeira da mesma cor do horizonte, sol baixo
// do oeste (sombras longas), sombra cobrindo o pátio inteiro
let LONGE = 0;   // 0..1: na subida final a neblina abre para mostrar a horda
const NEB = new THREE.Color('#c48c62'), SOL = V(-30, 11, -8);
const tarde = () => { scene.background.copy(NEB); scene.fog.color.copy(NEB); scene.fog.near = lerp(26, 60, LONGE); scene.fog.far = lerp(115, 250, LONGE);
  hemi.color.set('#a9bcd6'); hemi.groundColor.set('#8a6040'); hemi.intensity = 1.0; sun.color.set('#ffb070'); sun.intensity = 2.2; };
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 100 }); sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(4096, 4096); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.normalBias = .04;
const CEU = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { sol: { value: SOL.clone().normalize() }, hor: { value: new THREE.Vector3(.77, .55, .38) } },
  vertexShader: 'varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec3 vd; uniform vec3 sol, hor;
    void main(){ float h = vd.y; vec3 meio = vec3(.86, .6, .42), zen = vec3(.27, .38, .56);
      vec3 c = mix(hor, meio, smoothstep(0., .08, h)); c = mix(c, zen, smoothstep(.08, .55, h)); if (h < 0.) c = hor;
      float s = max(dot(vd, sol), 0.); c += vec3(1., .66, .36) * (pow(s, 60.) * .9 + pow(s, 8.) * .22);
      gl_FragColor = vec4(c, 1.); }` }));
CEU.renderOrder = -10; CEU.frustumCulled = false; scene.add(CEU);

// ---------- quem é quem ----------
const QF = s => Math.round((s + .3) * 30) - 3;   // segundo do plano → quadro a 30 fps (igual aos cortes: ep-core põe T + 0,2 s)
const ACAO = window.PLANO.acao;
// lugares da luta (rev. 3: cada zumbi morre num lugar): P0 = a bateria; A = no corredor das carcaças (à frente); B = à esquerda, atrás da
// picape e do sedã; C = entre a bateria e o portão da rodovia
const LUG = { P0: W(20.2, 12.9), A: W(19.0, 16.0), B: W(17.6, 17.9), C: W(19.5, 11.3) };
const P0 = LUG.P0;
const RY0 = 0;              // ajoelhado de frente para a bateria e, ao fundo, as carcaças (+z)
// chave inglesa do jogo na mão direita: a malha de ARMA (weapons/1handed/Wrench.x, como o w_bat), presa no osso de arma do jogo
// (rev. 2: a malha de item ficava solta ao lado do punho)
// o osso de arma só fica na palma nos clipes de arma (no s_idle/s_makinglow ele anda solto): a chave vai presa na MÃO, no ponto que o
// Bip01_Prop1 ocupa no s_idlebat (medido aqui), e acompanha a mão em todos os clipes
// rev. 3: a medida tem de vir com o esqueleto SINCRONIZADO (PZ.sync); antes saía da pose anterior e a chave ficava a 37 cm da palma (voando)
const CHAVE = new THREE.Group(); { pose(S, { x: P0.x, z: P0.z, ry: 0, clip: ['s_idlebat', 0, true] }); S.g.visible = true; S.clip = ['s_idlebat', 0, true]; PZ.sync(S); S.g.updateMatrixWorld(true);
  const L = S.pz.bones.Bip01_R_Hand.matrixWorld.clone().invert().multiply(S.pz.bones.Bip01_Prop1.matrixWorld); L.decompose(CHAVE.position, CHAVE.quaternion, CHAVE.scale);
  CHAVE.add(PZ.propMesh('w_wrench')); PZ.attach(S, 'Bip01_R_Hand', CHAVE); }

// ---------- deserto em volta (rev. 2): areia do jogo até o horizonte, a rodovia seguindo dos dois lados, pedras, feno seco e galhos ----------
// tudo malha/sprite de chão do jogo (regra 14); o mapa ocupa os ladrilhos 0..39 × 0..31 (rodovia em j 0..5)
const NO_MAPA = (i, j) => i >= 0 && i <= 39 && j >= 0 && j <= 31;
MAPA.C.chao(['blends_natural_01_5', 'blends_natural_01_6', 'blends_natural_01_7', 'blends_natural_01_0'], -150, -110, 190, 170, { sorte: true, pula: (i, j) => NO_MAPA(i, j) || (j >= 0 && j <= 5), y: .006 });
MAPA.C.chao(['floors_exterior_street_01_0', 'floors_exterior_street_01_1', 'floors_exterior_street_01_2', 'floors_exterior_street_01_3', 'floors_exterior_street_01_4', 'floors_exterior_street_01_5'], -150, 0, 190, 5, { sorte: true, pula: NO_MAPA, y: .006 });
MAPA.C.chao('blends_street_01_5', -150, 6, 190, 6, { pula: NO_MAPA, y: .007 }); acender();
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
  const i = 4 + rnd() * 33, j = 8 + rnd() * 22; if (Math.hypot(i - 20.2, j - 12.9) < 3.5 || [[19.0, 16.0], [17.6, 17.9], [19.5, 11.3]].some(([a, b]) => Math.hypot(i - a, j - b) < 1.8)) continue;   // nem nos lugares da luta
  const r = rnd(); if (r < .45) peca('stone', i, j, .6 + rnd() * 1.1, .7, false); else if (r < .75) peca('twigs', i, j, .8 + rnd() * .6, 1, false); else peca('haytuft', i, j, .9 + rnd() * .9, 1.2, false); }
for (let n = 0; n < 50; n++) { const i = -60 + rnd() * 160, j = rnd() < .5 ? -1 - rnd() * 1.5 : 6.4 + rnd() * 1.2; if (!NO_MAPA(Math.floor(i), Math.floor(j))) touceira(i, j, .7); }   // capim seco na beira da rodovia
// rev. 3 (ambiente): feno seco do jogo rolando com o vento pelo deserto e pela rodovia (bolas de 4 tufos), do oeste para o leste
const ROLA = [[-2.4, 1.5, -30], [3.0, 2.1, 10], [36, 1.7, -5], [-14, 1.9, 40]].map(([j, v, i0]) => { const g = new THREE.Group(), b = new THREE.Group(); g.add(b);
  for (let n = 0; n < 5; n++) { const h = PZ.itemModel('haytuft'); h.scale.setScalar(2.6 + rnd()); h.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); h.position.set((rnd() - .5) * .2, -.12 + rnd() * .2, (rnd() - .5) * .2); b.add(h); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(g); return { g, b, j, v, i0 }; });
const rolar = f => ROLA.forEach(r => { const d = r.v * f / 30, i = ((r.i0 + d + 70) % 170) - 70, p = W(i, r.j + Math.sin(d * .7) * .6);
  r.g.position.set(p.x, .26 + Math.abs(Math.sin(d * 2.1)) * .22, p.z); r.b.rotation.z = -d / .28; });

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
  m.position.set(i, .03 + POCAS.length * .0004, j); m.rotation.y = gira; m.material.color.set('#80584a'); m.visible = false; m.userData.tam = tam; m.userData.sangue = true; POCAS.push(m); return m; };
const sangra = (m, s) => { m.visible = s > 0; m.scale.set(m.userData.tam * s, 1, m.userData.tam * s); };

const POCAS_Z = [];

// ---------- linha do tempo (quadros a 30 fps; cortes de window.__CUTS; a luta em plano.acao) ----------
let TL = null;
const linha = () => { if (TL) return TL; const c = window.__CUTS;
  TL = { up: c[3] + 20, alarme: c[4] + 20, alivio: c[6] + 30, firma: QF(ACAO.firma), kills: ACAO.golpes.map(QF), calma: QF(ACAO.calma), abaixa: QF(ACAO.abaixa) };
  TL.wipe = TL.up + 62; TL.susto = TL.alarme + 3; TL.vira = TL.alarme + 16; return TL; };
const HIT = 12;   // quadro do s_attackbat em que a chave encontra a cabeça

// ---------- ele anda (rev. 3): de um lugar a outro com o passo do jogo (s_walk / s_run); os pés acompanham o chão (fase = distância / passo) ----------
// velocidade sobe e desce nas pontas (rampa), o corpo vira junto com o primeiro passo; nada de girar parado no próprio eixo
const VEL = { anda: 1.4, corre: 3.6 }, PASSO = { anda: .081, corre: .12 }, RAMPA = .2;   // passo medido do clipe (m por quadro do clipe)
const trap = u => { u = clamp(u); const r = RAMPA, v = 1 / (1 - r); return u < r ? v * u * u / (2 * r) : u > 1 - r ? 1 - v * (1 - u) * (1 - u) / (2 * r) : v * (u - r / 2); };
let MOVS = null;
const movs = () => MOVS || (MOVS = (() => { let de = LUG.P0; return ACAO.anda.map(([s, nome, tipo]) => { const a = de, b = LUG[nome], d = Math.hypot(b.x - a.x, b.z - a.z), f0 = QF(s);
  de = b; return { a, b, d, f0, f1: f0 + Math.round(d / (VEL[tipo] * (1 - RAMPA)) * 30), tipo, ry: Math.atan2(b.x - a.x, b.z - a.z) }; }); })());
const ondeS = f => { let p = { x: P0.x, z: P0.z, m: null, d: 0 };
  for (const m of movs()) { if (f < m.f0) break; const u = trap((f - m.f0) / (m.f1 - m.f0)); p = { x: m.a.x + (m.b.x - m.a.x) * u, z: m.a.z + (m.b.z - m.a.z) * u, m: f < m.f1 ? m : null, d: u * m.d }; }
  return p; };

let TR = null;
const TRECHOS = () => { if (TR) return TR; const t = linha(), M = movs(), L = [
  [0, 0, f => ['s_makinglow', f, true]],
  [t.up, 48, f => ['s_idle', f - t.up, true]],                                   // levanta devagar: 1,6 s de mistura ajoelhado → em pé
  [t.wipe, 20, f => ['s_wipe', (f - t.wipe) * .85, false]],
  [t.wipe + 95, 24, f => ['s_idle', f - t.wipe, true]],
  [t.susto, 6, f => ['s_hitreact', f - t.susto, false]],
  [t.susto + 30, 18, f => ['s_idle', f - t.susto, true]],
  [t.alivio, 20, f => ['s_breath', f - t.alivio, true]],                         // alívio: são só três
  [t.firma, 14, f => ['s_idlebat', f - t.firma, true]]];
  // andando para a luta: pernas do s_walk e tronco/braço do s_idlebat (a chave pronta); correndo: o s_run inteiro; de volta à bateria: só o s_walk
  M.forEach((m, i) => { const luta = i < 3, cl = m.tipo === 'corre' ? 's_run' : 's_walk';
    L.push([m.f0, 10, f => [cl, ondeS(f).d / PASSO[m.tipo], true, luta && cl === 's_walk' ? ['s_idlebat', f, true] : null]]);
    if (luta && m.f1 < t.kills[i] - HIT - 4) L.push([m.f1, 8, f => ['s_idlebat', f - m.f1, true]]); });
  t.kills.forEach(k => { L.push([k - HIT, 5, f => ['s_attackbat', f - (k - HIT), false]]); L.push([k - HIT + 28, 8, f => ['s_idlebat', f - k, true]]); });
  L.push([t.calma, 26, f => ['s_breath', (f - t.calma) * .8, true]]);
  L.push([M[3].f1, 12, f => ['s_breath', (f - t.calma) * .8, true]]);
  L.push([t.abaixa, 16, f => ['s_lootlow', Math.min((f - t.abaixa) * .55, 30), false]]);   // abaixa para pegar a bateria e fica
  return TR = L.sort((a, b) => a[0] - b[0]); };
const clipS = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = L[k][2](f), b = L[k][1]; if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b)]; }
  // virar parado (rev. 3, "girando no próprio eixo duro"): enquanto o corpo vira sem andar, entram passos do s_walkslow (pé de apoio troca)
  const gr = Math.abs(ang(ryS(f + 1) - ryS(f - 1))) / 2;
  if (!ondeS(f).m && c[0] !== 's_attackbat' && gr > .006) { const w = clamp((gr - .006) * 30) * .8; if (!c[4] || c[4][3] < w) c[4] = ['s_walkslow', ryS(f) * 9, true, w]; }
  return c; };

// ---------- os 3 zumbis: saem depois do alarme, cada um de um lado, e chegam a ele no lugar de cada golpe ----------
const ZI = [2, 7, 5];
// rev. 3: o 1º desce o corredor entre as carcaças até A; o 2º sai de trás da picape (pela esquerda) até B; o 3º entra pelo portão da rodovia até C
const ROTAS = [   // [caminho em ladrilhos], lugar do golpe, ângulo de chegada em volta dele (rad, 0 = +z), distância, velocidade (m/s), morte
  { pts: [[19.3, 24.0], [19.9, 19.5]], lug: 'A', a: .1, r: 1.0, v: 1.05, morte: 'z_death' },
  { pts: [[10.8, 18.4], [15.5, 18.3]], lug: 'B', a: -1.5, r: 1.05, v: 1.1, morte: 'z_deathleft' },
  { pts: [[19.5, 3.2], [19.5, 8.6]], lug: 'C', a: 3.04, r: 1.05, v: 1.0, morte: 'z_death' }];
const ZPASSO = .0406;   // passo medido do z_walk (m por quadro do clipe)
let ZT = null;
const zumbis = () => { if (ZT) return ZT; const t = linha();
  ZT = ROTAS.map((r, k) => { const L0 = LUG[r.lug], fim = { x: L0.x + Math.sin(r.a) * r.r, z: L0.z + Math.cos(r.a) * r.r }, pts = [...r.pts.map(([i, j]) => W(i, j)), fim];
    let L = 0; const seg = pts.slice(1).map((b, i) => { const a = pts[i], d = Math.hypot(b.x - a.x, b.z - a.z); L += d; return d; });
    const chega = t.kills[k] - 9, sai = Math.max(t.alarme + 24, chega - L / r.v * 30);
    return { pts, seg, L, v: r.v, sai, chega, fim, lug: L0, morte: r.morte, kill: t.kills[k] }; });
  return ZT; };
const naRota = (z, f) => { let d = clamp((f - z.sai) / (z.chega - z.sai)) * z.L, i = 0; while (i < z.seg.length - 1 && d > z.seg[i]) { d -= z.seg[i]; i++; }
  const a = z.pts[i], b = z.pts[i + 1], u = clamp(d / z.seg[i]); return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, ry: Math.atan2(b.x - a.x, b.z - a.z) }; };
// posição e pose do zumbi k no quadro f (também usado pela câmera "zumbi"); no fim do caminho vira para ele
const zEm = (k, f) => { const z = zumbis()[k], p = naRota(z, f), e = ondeS(f), para = Math.atan2(e.x - p.x, e.z - p.z);
  if (f < z.chega) { const vira = sm((f - z.chega + 25) / 25); return { ...p, ry: p.ry + ang(para - p.ry) * vira, clip: [k % 2 ? 'z_walk2' : 'z_walk', clamp((f - z.sai) / (z.chega - z.sai)) * z.L / ZPASSO + k * 7, true] }; }
  const pk = Math.atan2(z.lug.x - p.x, z.lug.z - p.z);
  if (f < z.kill) return { ...p, ry: pk, clip: ['z_lunge', (f - z.chega) * 1.2, false] };
  return { ...p, ry: pk, clip: [z.morte, Math.min((f - z.kill) * .8, 44), false], morto: f - z.kill }; };

// para onde ele olha: o corpo vira com os passos (ao sair andando, ou com o pé de apoio quando para); [quadro, ângulo, duração]
let RYK = null;
const para = (p, q) => Math.atan2(q.x - p.x, q.z - p.z);
const ryKeys = () => RYK || (RYK = (() => { const t = linha(), M = movs(), Zs = zumbis(), K = [[t.vira, .45, 30], [t.firma - 10, para(P0, Zs[0].fim), 24]];
  M.forEach((m, i) => { K.push([m.f0 - 6, m.ry, i === 2 ? 14 : 18]);
    if (i < 3) K.push([t.kills[i] - HIT - 8, para(m.b, Zs[i].fim), 8]); else K.push([m.f1 - 6, RY0, 18]); });
  K.push([t.calma + 24, para(LUG.C, { x: (LUG.A.x + LUG.B.x) / 2, z: (LUG.A.z + LUG.B.z) / 2 }), 44]);   // calma: vira para os corpos
  return K.sort((a, b) => a[0] - b[0]); })());
const ryS = f => { let ry = RY0; for (const [f0, alvo, d] of ryKeys()) ry += ang(alvo - ry) * sm((f - f0) / d); return ry; };
// a cabeça procura em volta na calma (por cima da animação: h.olhar)
const olharS = f => { const t = linha(); return sm((f - t.calma - 70) / 20) * (1 - sm((f - movs()[3].f0 + 12) / 16)) * Math.sin((f - t.calma - 70) / 20) * .7; };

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
let PS = P0;
const mundo = f => { const t = linha(), c = window.__CUTS; MAPA.atualizar(f);
  LONGE = sm((f - c[11] - 60) / 150); tarde(); rolar(f);
  const e = ondeS(f); PS = { x: e.x, z: e.z };
  RY = ryS(f); S.g.visible = true; pose(S, { x: PS.x, z: PS.z, ry: RY, clip: clipS(f) }); S.olhar = olharS(f);
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; CHAVE.visible = true; PZ.apoiar(S, 0); semCabeca(false); S.g.updateMatrixWorld(true);
  CABECA = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()).sub(S.pz.bones.Bip01_Neck.getWorldPosition(new THREE.Vector3()));
  const mortos = t.kills.filter(k => f >= k).length; sujar(mortos);
  Z.forEach(z => { z.g.visible = false; }); POCAS.forEach(m => { m.visible = false; });
  zumbis().forEach((zz, k) => { if (f < zz.sai) return; const q = zEm(k, f), z = Z[ZI[k]]; z.g.visible = true;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: q.clip }); PZ.apoiar(z, 0);
    if (q.morto >= 0) { const bx = q.x - Math.sin(q.ry) * .5, bz = q.z - Math.cos(q.ry) * .5;   // golpe na cabeça: jato e poça embaixo da cabeça
      puff(q.x, 1.55, q.z, q.morto, { n: 9, seed: 17 + k * 5, life: 16, size: .07, spread: .3, rise: -.2, color: '#7a0d14', op: .85 });
      const P = POCAS_Z[k] ||= [poca('blood_floor_large_0' + (1 + k * 2), bx - Math.sin(q.ry) * .45, bz - Math.cos(q.ry) * .45, 1.5, k * 2.1),
        poca('blood_floor_med_0' + (2 + k * 2), q.x + .3, q.z - .2, .9, k), poca('blood_floor_small_0' + (1 + k * 2), (q.x + zz.lug.x) / 2, (q.z + zz.lug.z) / 2, .7, k * 1.3)];
      sangra(P[0], sm((q.morto - 10) / 40)); sangra(P[1], sm((q.morto - 2) / 8)); sangra(P[2], q.morto >= 1 ? 1 : 0); } });
  horda(f, f >= c[11]);
  farol(f);
  sun.position.set(PS.x + SOL.x, SOL.y, PS.z + SOL.z); sun.target.position.set(PS.x, 0, PS.z); sun.target.updateMatrixWorld();
  return PS; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f)); livre(o, alvo, fov); fpCamera(camP); CEU.position.copy(camP.position); };
const cabeca = () => S.pz.bones.Bip01_Neck.getWorldPosition(new THREE.Vector3()).add(CABECA);
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, get ry() { return RY; }, treme: a => { TREME = a; }, zumbi: (f, i) => zEm(i, f), ponto: a => { const w = W(a[0], a[2]); return V(w.x, a[1], w.z); } });
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { if (i < TAKES.length - 1) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
