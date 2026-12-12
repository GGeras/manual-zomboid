// CURTA "Perdido na mata" (12/12) — tudo do jogo e do catálogo: floresta (cenarios.js, modo 1ª pessoa: árvores giram para a câmera),
// chuva (sets.js rain), sobrevivente PZ.SOBREVIVENTE com a mochila do jogo, zumbis do jogo.
// Clipes do jogo: s_sitground, s_sitground_in (tocado ao contrário = levantar), s_breath, s_walkslow, s_painhead; zumbis z_walk/z_walk2/z_walk3.
// A cena é UMA linha do tempo contínua (ele e os zumbis andam no mundo); cada plano só escolhe a câmera: mapa por cima, 3ª pessoa e 1ª pessoa.
// v2 (Bruno, 12/12: "os zumbis parecem dançar parados"): o passo de cada um é a distância andada ÷ o passo medido do clipe (pé plantado,
// sem deslizar); eles nunca param com a animação de andar; transições entre clipes misturadas (mix do pz.js); ele olha para trás ao levantar.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff } from './engine.js';
import { run } from './ep3d.js';
import { modoFP, fpCamera, tileLuz } from './tiles.js';
import { floresta, raio, clarao } from './cenarios.js';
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
// mata mais fechada para onde ele vai (Bruno, 12/12): árvores e arbustos do jogo (os mesmos sprites do cenário), cada vez mais juntos
// no fim da trilha; a trilha dele fica livre até onde ele chega (~11 m), depois fecha
const RH = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const LAT = { x: DIR.y, y: -DIR.x };
const ARVORE = (k, i, j) => { const e = .85 + RH(k + 3) * .45, esp = RH(k + 4) < .5 ? -1 : 1, t = k % 5;
  const pl = (n, o) => { const m = F.C.placa(n, i, j, o); m.scale.set(e * esp, e, 1); return m; };
  if (t === 0) { pl('e_americanlinden_1_3'); pl('e_americanlinden_1_15', { fz: .55 }); } else if (t === 1 || t === 4) pl('e_canadianhemlock_1_' + (k % 2 ? 3 : 2));
  else if (t === 2) pl('e_virginiapine_1_' + (k % 2 ? 3 : 2)); else { pl('e_riverbirch_1_3'); pl('e_riverbirch_1_15', { fz: .55 }); } };
for (let k = 0; k < 130; k++) { const t = 5 + Math.pow(RH(k), .7) * 17; let off = (RH(k + 50) - .5) * (6 + t * .5);
  if (t < 12.5 && Math.abs(off) < 1.7) off = Math.sign(off || 1) * (1.7 + RH(k + 9) * 1.8);
  ARVORE(k, DIR.x * t + LAT.x * off, DIR.y * t + LAT.y * off); }
// v5 (Bruno, 12/12: "vegetação mais forte, densa, vívida"): capim alto, plantas e flores do jogo por toda a clareira (menos onde ele senta e na trilha)
const CAPIM = ['e_newgrass_1_40', 'e_newgrass_1_41', 'e_newgrass_1_42', 'e_newgrass_1_43', 'e_newgrass_1_16', 'e_newgrass_1_17', 'e_newgrass_1_18', 'e_newgrass_1_64', 'e_newgrass_1_65', 'e_newgrass_1_66'];
const PLANTA = ['d_plants_1_28', 'd_plants_1_29', 'd_plants_1_32', 'd_plants_1_33', 'd_plants_1_44', 'd_plants_1_45', 'd_plants_1_61', 'd_plants_1_62'];
const naTrilha = (i, j) => { const t = i * DIR.x + j * DIR.y, o = Math.abs(i * LAT.x + j * LAT.y); return (Math.hypot(i, j) < 1.6) || (t > 0 && t < 12.5 && o < 1); };
for (let k = 0; k < 520; k++) { const a = RH(k + 900) * Math.PI * 2, r = 2.2 + Math.pow(RH(k + 910), .9) * 17, i = Math.cos(a) * r, j = Math.sin(a) * r; if (naTrilha(i, j)) continue;
  F.C.placa(k % 4 === 0 ? PLANTA[k % PLANTA.length] : CAPIM[k % CAPIM.length], i, j); }
for (let k = 0; k < 70; k++) { const a = RH(k + 960) * Math.PI * 2, r = 8 + RH(k + 970) * 10; ARVORE(k + 300, Math.cos(a) * r, Math.sin(a) * r); }   // mais árvores em volta
// só moitas verdes e folhosas (sai a árvore seca com neve 28–30 e as bolas chapadas amarelas 64/96/103) — Bruno 12/12: nada com cara de bug
const MOITA = ['f_bushes_1_67', 'f_bushes_1_68', 'f_bushes_1_74', 'f_bushes_1_77', 'f_bushes_1_78', 'f_bushes_1_99', 'f_bushes_1_100', 'f_bushes_1_106', 'f_bushes_1_109', 'f_bushes_1_111'];
for (let k = 0; k < 130; k++) { const t = 3 + RH(k + 200) * 18; let off = (RH(k + 250) - .5) * (5 + t * .45);
  if (t < 12 && Math.abs(off) < 1.2) off = Math.sign(off || 1) * (1.2 + RH(k + 260));
  F.C.placa(MOITA[k % MOITA.length], DIR.x * t + LAT.x * off, DIR.y * t + LAT.y * off); }

// ---------- personagem e zumbis integrados à luz (doc 16 §1.3) ----------
const SOMBRA_MAT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,.8)'); g.addColorStop(.45, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); })();
const NZ = 10, ZS = Z.slice(0, NZ);   // = total de membros em GRUPOS
[S, ...ZS].forEach(h => { h.g.traverse(m => { if (m.isMesh && m.material && m.material.emissiveMap) { m.material = m.material.clone(); m.material.emissiveIntensity = h === S ? .035 : .07; m.material.color.setRGB(.86, .83, .8); } });
  if (h.shadow) { h.shadow.material = SOMBRA_MAT; h.shadow.scale.setScalar(1.05); } });
// ---------- roupa gasta (Bruno, 12/12): MESMA roupa do personagem (regra 3), suja, rasgada e com sangue, pelo sistema do jogo:
// BloodOverlay.png (sangue já no mapa de UV do corpo/roupa) recortado pelas máscaras por parte (BloodTextures/BloodMask*, HoleTextures/BloodMask*)
const desgaste = (me, o) => { const map = me.material.map, src = map.image, N = 256;
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d'); x.drawImage(src, 0, 0);
  const px = nm => { const t = document.createElement('canvas'); t.width = t.height = N; const tx = t.getContext('2d'); tx.drawImage(PZ.img(nm), 0, 0, N, N); return tx.getImageData(0, 0, N, N).data; };
  const mk = (pref, parts) => { const a = new Float32Array(N * N); Object.entries(parts || {}).forEach(([p, v]) => { const m = px(pref + p); for (let i = 0; i < N * N; i++) a[i] = Math.max(a[i], m[i * 4 + 3] / 255 * v); }); return a; };
  const ov = px('blood_overlay'), B = mk('bloodmask_', o.sangue), D = mk('bloodmask_', o.sujeira), H = mk('holemask_', o.rasgos);
  const lay = document.createElement('canvas'); lay.width = lay.height = N; const lx = lay.getContext('2d'), L = lx.createImageData(N, N), d = L.data;
  const hol = document.createElement('canvas'); hol.width = hol.height = N; const hx = hol.getContext('2d'), HI = hx.createImageData(N, N), h = HI.data;
  const oa = i => ov[i * 4 + 3] / 255;
  for (let i = 0; i < N * N; i++) { const j = (i + N * 91 + 57) % (N * N), k = (i + N * 173 + 11) % (N * N);
    const ad = Math.min(1, D[i] * (.62 + .45 * Math.min(1, oa(j) * 2.2))), ab = Math.min(1, B[i] * oa(i) * 1.8), a = ab + ad * (1 - ab);
    if (a > 0) { d[i * 4] = (ov[i * 4] * .55 * ab + 50 * ad * (1 - ab)) / a; d[i * 4 + 1] = (4 * ab + 40 * ad * (1 - ab)) / a; d[i * 4 + 2] = (4 * ab + 28 * ad * (1 - ab)) / a; d[i * 4 + 3] = a * 255; }
    if (H[i] > .2 && oa(k) > .27) h[i * 4 + 3] = 255; }
  lx.putImageData(L, 0, 0); hx.putImageData(HI, 0, 0); x.imageSmoothingEnabled = true;
  x.drawImage(lay, 0, 0, c.width, c.height);
  if (o.pele) { const sk = document.createElement('canvas'); sk.width = c.width; sk.height = c.height; const sx = sk.getContext('2d');   // rasgo no jeans: aparece a pele
    sx.drawImage(PZ.img(o.pele), 0, 0, c.width, c.height); sx.globalCompositeOperation = 'destination-in'; sx.drawImage(hol, 0, 0, c.width, c.height); x.drawImage(sk, 0, 0); }
  else { x.globalCompositeOperation = 'destination-out'; x.drawImage(hol, 0, 0, c.width, c.height); x.globalCompositeOperation = 'source-over'; }   // rasgo na jaqueta: aparece a camiseta
  const t = new THREE.CanvasTexture(c); t.flipY = map.flipY; t.colorSpace = map.colorSpace; t.wrapS = map.wrapS; t.wrapT = map.wrapT; t.anisotropy = map.anisotropy;
  me.material.map = t; if (me.material.emissiveMap) me.material.emissiveMap = t; me.material.needsUpdate = true; };
desgaste(S.pz.meshes.body, { pele: S.o.skin || 'malebody02', sujeira: { head: .6, neck: .6, chest: 1, stomach: 1, back: 1, uarml: 1, uarmr: 1, larml: 1, larmr: 1, handl: 1, handr: 1 },
  sangue: { head: .15, neck: .12, chest: .7, stomach: .6, larmr: 1, uarmr: .5, handr: 1, handl: .6 }, rasgos: { uarmr: 1, uarml: .8, back: 1, stomach: .9, chest: .6, larmr: .7 } });   // camisa: o rasgo mostra a pele
desgaste(S.pz.meshes.wear0, { pele: S.o.skin || 'malebody02', sujeira: { ulegl: 1, ulegr: 1, llegl: 1, llegr: 1 },
  sangue: { ulegr: .8, llegl: .55, ulegl: .3 }, rasgos: { llegl: 1, llegr: .8, ulegr: 1, ulegl: .7 } });

// ---------- luz: dia de chuva, fechado (constante no vídeo todo; só o relâmpago do plano 4 pisca) ----------
const NEVOA = new THREE.Fog('#59626a', 8, 34), COR_NEVOA = '#59626a';
let RAIO0 = 1e9, RAIO2 = 1e9;
// neblina rasteira: manchas suaves no mundo (não é camada na tela), perto do chão, derivando devagar com o vento
const BRUMA = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  for (let k = 0; k < 14; k++) { const cx = 30 + RH(k + 700) * 68, cy = 40 + RH(k + 710) * 48, r = 18 + RH(k + 720) * 26, g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(190,198,204,.22)'); g.addColorStop(1, 'rgba(205,212,218,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(c); })();
const NUVENS = [];
for (let k = 0; k < 96; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRUMA, transparent: true, depthWrite: false, fog: true })); sp.userData.op = .55 + RH(k + 800) * .35;
  const t = -6 + RH(k + 810) * 26, off = (RH(k + 820) - .5) * 22, b = A(0, 0);
  sp.userData.p = V(b.x + DIR.x * t + LAT.x * off, .25 + RH(k + 830) * .7, b.z + DIR.y * t + LAT.y * off); sp.userData.v = .004 + RH(k + 840) * .006;
  const e = 3.5 + RH(k + 850) * 4; sp.scale.set(e * 1.8, e * .4, 1); scene.add(sp); NUVENS.push(sp); }
// Bruno 12/12 (00:00: "o início da floresta não tem neblina"): mais bruma em volta da clareira toda, também entre as árvores e mais alta
for (let k = 0; k < 90; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRUMA, transparent: true, depthWrite: false, fog: true })); sp.userData.op = .5 + RH(k + 3800) * .35;
  const a = RH(k + 3810) * Math.PI * 2, r = 5 + Math.pow(RH(k + 3820), .7) * 22, b = A(0, 0);
  sp.userData.p = V(b.x + Math.cos(a) * r, .3 + RH(k + 3830) * (r > 12 ? 2.6 : 1), b.z + Math.sin(a) * r); sp.userData.v = .004 + RH(k + 3840) * .006;
  const e = 4 + RH(k + 3850) * 5; sp.scale.set(e * 1.8, e * .45, 1); scene.add(sp); NUVENS.push(sp); }
// some perto da câmera e em volta do assunto (nunca um véu na frente do rosto); de longe, faixa baixa entre as árvores
const bruma = (f, o, al) => NUVENS.forEach((sp, k) => { const p = sp.userData.p; sp.position.set(p.x + Math.sin(f * sp.userData.v + k) * 1.6 + f * .004, p.y + Math.sin(f * .01 + k) * .05, p.z + Math.cos(f * sp.userData.v * .7 + k) * 1.2);
  const dc = sp.position.distanceTo(o), ds = Math.hypot(sp.position.x - al.x, sp.position.z - al.z); sp.material.opacity = sp.userData.op * sm((dc - 4) / 6) * (.25 + .75 * sm((ds - 2) / 3)); });

const _cn = new THREE.Color(), _cr = new THREE.Color('#b4c3da');
const luzChuva = f => { const m = Math.max(raio(f, RAIO2), raio(f, RAIO2 - 7) * .3), r = Math.max(raio(f, RAIO0) * .35, m * 1.7);   // v13 (Bruno 13/12: "parece granada"): raio de verdade =
  // o CÉU e a névoa acendem azulados (de cima e de longe), o mundo clareia de um lado com sombra dura, piscos irregulares; quase nada na tela
  clarao(Math.min(.16, m * .18)); _cn.set(COR_NEVOA).lerp(_cr, Math.min(.85, m * .9)); NEVOA.color.copy(_cn);
  hemi.color.set('#a4b0be').lerp(_cr, Math.min(1, m)); hemi.groundColor.set('#30352b'); hemi.intensity = 1.45 + r * 2.2; sun.color.set('#c6d0da').lerp(_cr, Math.min(1, m)); sun.intensity = 1.5 + r * 3.2;
  scene.background.copy(_cn); scene.fog = NEVOA; tileLuz(r > .05 ? '#eef2f6' : '#c3d0c0'); };   // sprites um pouco mais verdes (mata viva)

// ---------- linha do tempo do mundo (quadros globais; cortes de window.__CUTS) ----------
// passo medido no clipe (pé de apoio, m por quadro do clipe, 12/12): s_walkslow 0,046; z_walk 0,041; z_walk2 0,035; z_walk3 0,047
const PASSO_S = .0462, VEL = PASSO_S * .6;   // ele anda devagar: clipe a 60%, 0,83 m/s, pé plantado
let TL = null;
const linha = () => { if (TL) return TL; const c = window.__CUTS;
  TL = { up: c[4] + 14, cig: c[5], w1: c[6], dor: c[8] + 12, w2: c[9] }; TL.upEnd = TL.up + 70; TL.dorEnd = TL.dor + 76; RAIO0 = c[4] + 26; RAIO2 = c[8] + 2; return TL; };
const andou = f => { const t = linha(); return VEL * (clamp(f - t.w1, 0, t.dor - t.w1) + Math.max(0, f - t.w2)); };
// pés plantados no levantar (Bruno, 12/12 "00:15 ele desliza"): o s_sitground_in tocado ao contrário move os pés ~0,5 m com o quadril parado;
// mede o meio dos pés quadro a quadro e desloca o corpo ao contrário (os pés ficam no chão, o corpo sobe por cima deles)
let DESL = null;
const desliz = f => { const t = linha(), f0 = t.up - 1, f1 = t.cig + 40;
  if (!DESL) { const guarda = CIG_L; CIG_L = -1e9; DESL = []; const a = new THREE.Vector3(), b = new THREE.Vector3();
    for (let g = f0; g <= f1; g++) { pose(S, { x: 0, z: 0, ry: RY, clip: clipS(g) }); PZ.sync(S); S.g.updateMatrixWorld(true);
      S.pz.bones.Bip01_L_Foot.getWorldPosition(a); S.pz.bones.Bip01_R_Foot.getWorldPosition(b); DESL.push({ x: (a.x + b.x) / 2, z: (a.z + b.z) / 2 }); }
    const o = DESL[0]; DESL = DESL.map(q => ({ x: o.x - q.x, z: o.z - q.z })); CIG_L = guarda; }
  const i = Math.max(0, Math.min(DESL.length - 1, f - f0)), a0 = DESL[Math.floor(i)], a1 = DESL[Math.ceil(i)], u = i - Math.floor(i);   // meio-quadro (60 fps)
  return { x: a0.x + (a1.x - a0.x) * u, z: a0.z + (a1.z - a0.z) * u }; };
// ponto da trajetória no quadro f (meio-quadro a 60 fps: média dos vizinhos; ry pelo caminho mais curto)
const naTraj = (tr, f) => { const i = Math.min(f, tr.length - 1), a = tr[Math.floor(i)], b = tr[Math.min(tr.length - 1, Math.ceil(i))], u = i - Math.floor(i); if (!u) return a;
  const dr = ((b.ry - a.ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI; return { ...a, x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, ry: a.ry + dr * u, fase: a.fase + (b.fase - a.fase) * u, d: a.d + (b.d - a.d) * u }; };
const posS = f => { const d = andou(f), o = desliz(f); return { x: P0.x + DIR.x * d + o.x, z: P0.z + DIR.y * d + o.z }; };
const fase = f => andou(f) / PASSO_S;
// s_smoke (91 q): a mão esquerda chega à boca no q 12 e fica até o 39. Aqui: sobe devagar (cigarro na mão), segura na boca acendendo, desce
const fumo = l => l < 6 ? 0 : l < 30 ? (l - 6) * .5 : l < 84 ? 12 + (l - 30) * .278 : Math.min(60, 27 + (l - 84));   // sobe (6→30), segura na boca enquanto acende (30→84), desce
// trechos de animação; a entrada de cada um se MISTURA com o anterior (sem tranco)
const TRECHOS = () => { const t = linha(); return [
  [0, 0, f => ['s_sitground', f * .6, true]],
  [t.up, 8, f => ['s_sitground_in', 70 - (f - t.up), false]],   // levantar = sentar ao contrário (o jogo não tem clipe de levantar do chão)
  [t.upEnd, 10, f => ['s_idle', f - t.upEnd, true, null, ['s_breath', (f - t.upEnd) * .7, true, .35]]],   // respiração ofegante leve (00:18 estava forte demais)
  [t.cig - 24, 18, f => ['s_smoke', fumo(f - t.cig), false]],   // a mão já pega o cigarro no bolso no fim do plano 4 (no corte ele está na mão)   // pega o cigarro, leva à boca, acende, baixa a mão (Bob_IdleSmoke)
  [t.w1, 12, f => ['s_walkslow', fase(f), true]],
  [t.dor, 10, f => ['s_painhead', f - t.dor, false]],
  [t.dorEnd, 12, f => ['s_idle', f - t.dorEnd, true, null, ['s_breath', (f - t.dorEnd) * .7, true, .45]]],
  [t.w2, 12, f => ['s_walkslow', fase(f), true]]]; };
const clipS = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = L[k][2](f), b = L[k][1]; if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b)]; } return c; };   // v11: só [nome, quadro, loop] do anterior (com a respiração junto o peso caía no lugar errado = 0 → pulo seco, 00:18)
// olhar para trás (por cima do clipe): depois de levantar ele vira a cabeça para os zumbis, e de novo no fim
const olharS = f => { const t = linha(); return 1.25 * (sm((f - t.upEnd + 4) / 14) - sm((f - t.w1 + 6) / 14)) - .9 * (sm((f - t.w2 - 70) / 16) - sm((f - t.w2 - 110) / 16)); };
// zumbis: saem da mata atrás e dos lados dele e seguem a posição dele; perto dele diminuem o ritmo (passo e deslocamento juntos)
// zumbis em GRUPOS (Bruno, 12/12: mais real) + alguns soltos. Cada grupo anda como bando (formação de frente para ele, cada um balançando
// um pouco); o passo de cada zumbi = distância que ELE andou ÷ passo medido do clipe (pé plantado). [ângulo, raio, m/s, membros [lado, atrás] m]
const GRUPOS = [[-36, 15.5, .48, [[0, 0], [.95, .55], [-.85, .7], [.2, 1.6]]], [34, 14.6, .45, [[0, 0], [1.1, .5], [-.55, 1.25]]],
  [-90, 13.2, .5, [[0, 0]]], [80, 17.5, .53, [[0, 0]]], [6, 21, .41, [[0, 0]]]];
const ZCLIP = ['z_walk', 'z_walk2', 'z_walk3'], ZPASSO = [.0406, .0347, .0472];
let ZTRAJ = null;
const trajetos = () => { if (ZTRAJ) return ZTRAJ; const N = Math.round(window.__DUR * 30) + 2, ba = Math.atan2(BK.x, BK.z); ZTRAJ = []; let n = 0;
  GRUPOS.forEach(([deg, r, vel, mem]) => { const a = ba + deg * Math.PI / 180, u = { x: Math.sin(a), z: Math.cos(a) }, pp = { x: u.z, z: -u.x }, v0 = vel / 30, para = mem.length > 1 ? 3.6 : 2.8;
    let x = P0.x + u.x * r, z = P0.z + u.z * r; const C = [];
    for (let f = 0; f < N; f++) { const p = posS(f), dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz), v = v0 * (.35 + .65 * sm((d - para) / 2.5)); x += dx / d * v; z += dz / d * v; C.push({ x, z }); }
    mem.forEach(([la, at], m) => { const k = n++; let ry = a + Math.PI, dist = 0, px = null, pz = null; const out = [];
      for (let f = 0; f < N; f++) { const c = C[f], bal = mem.length > 1 ? Math.sin(f * .021 + k * 1.7) * .18 : 0;
        const x2 = c.x + pp.x * (la + bal) + u.x * at, z2 = c.z + pp.z * (la + bal) + u.z * at;
        if (px !== null) { const sx = x2 - px, sz = z2 - pz, st = Math.hypot(sx, sz); dist += st; if (st > 1e-4) { const alvo = Math.atan2(sx, sz), dr = ((alvo - ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI; ry += dr * .06; } }
        px = x2; pz = z2; const p = posS(f); out.push({ x: x2, z: z2, ry, fase: dist / ZPASSO[k % 3] + k * 7, d: Math.hypot(p.x - x2, p.z - z2) }); }
      ZTRAJ.push(out); }); });
  return ZTRAJ; };
window.__pe = f => { mundo(f); S.g.updateMatrixWorld(true); return ['Bip01_L_Foot', 'Bip01_R_Foot', 'Bip01_Pelvis'].map(n => { const v = S.pz.bones[n].getWorldPosition(new THREE.Vector3()); return [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)]; }); };   // conferência: pés no levantar
window.__distZ = () => trajetos().map(tr => Math.min(...tr.map(q => q.d)).toFixed(2));   // conferência: menor distância de cada zumbi até ele

// ---------- cigarro (Bruno, 12/12): malha do jogo (Cigarette, textura cigarette_lit), isqueiro do jogo (LighterDisposable) ----------
// na mão esquerda (Prop2, a que o Bob_IdleSmoke leva à boca) até a boca; ali passa para a boca (presa na cabeça, mesma posição) e a mão volta com o isqueiro
const CIG_OFF = (() => { const tmp = PZ.attach(S, 'Bip01_Prop2', PZ.propMesh('cigarette', 'cigarette_lit')); tmp.rotation.y = Math.PI;   // pega do Bob_IdleSmoke (q 15) em relação à MÃO
  pose(S, { x: 0, z: 0, ry: 0, clip: ['s_smoke', 15, true] }); PZ.sync(S); S.g.updateMatrixWorld(true); tmp.updateMatrixWorld(true);
  const m = new THREE.Matrix4().copy(S.pz.bones.Bip01_L_Hand.matrixWorld).invert().multiply(tmp.matrixWorld); tmp.parent.remove(tmp); return m; })();
// isqueiro: Zippo do jogo (objeto.zippoground, FireSource) em pé NA MÃO DIREITA (Bruno, 12/12): a mão tira do bolso, sobe até a ponta do cigarro, acende, desce e guarda
await PZ.addModelos((await import('./assets/pz/itens/FireSource.js')).default);
const ZIP = new THREE.Group(), ZIP_M = PZ.itemModel('zippoground', 'zippoground', .58); ZIP_M.rotation.x = -Math.PI / 2; ZIP.add(ZIP_M); scene.add(ZIP); ZIP.updateMatrixWorld(true);   // ~5,8 cm de altura, como o Zippo real
const _zb = new THREE.Box3().setFromObject(ZIP); ZIP_M.position.y -= _zb.min.y; ZIP_M.position.x -= (_zb.min.x + _zb.max.x) / 2; ZIP_M.position.z -= (_zb.min.z + _zb.max.z) / 2; const ZIP_ALT = _zb.max.y - _zb.min.y;
ZIP.traverse(o => { if (o.isMesh) o.castShadow = true; }); ZIP.visible = false;
// IK de 2 ossos (CCD) no braço direito: leva a mão (Prop1) até o alvo, por cima do clipe; peso w mistura com a animação
const BR = ['Bip01_R_Forearm', 'Bip01_R_UpperArm'].map(n => S.pz.bones[n]), MAO_D = S.pz.bones.Bip01_R_Hand;   // o Prop1 do jogo é filho do Bip01 (não da mão): o alvo do IK é o osso da mão
const _a = new THREE.Vector3(), _e = new THREE.Vector3(), _q = new THREE.Quaternion(), _wq = new THREE.Quaternion(), _pq = new THREE.Quaternion();
const ikMao = (alvo, w) => { if (w <= 0) return; const orig = BR.map(b => b.quaternion.clone());
  for (let it = 0; it < 14; it++) for (const b of BR) { S.g.updateMatrixWorld(true); b.getWorldPosition(_a); MAO_D.getWorldPosition(_e);
    const v1 = _e.sub(_a).normalize(), v2 = alvo.clone().sub(_a).normalize(); _q.setFromUnitVectors(v1, v2);
    b.getWorldQuaternion(_wq); b.parent.getWorldQuaternion(_pq); b.quaternion.copy(_pq.invert().multiply(_q.multiply(_wq))); }
  BR.forEach((b, k) => b.quaternion.copy(orig[k].slerp(b.quaternion, w))); S.g.updateMatrixWorld(true); };
let CIG_L = -1e9;   // quadro do cigarro (l) que o posClip usa: a pose do braço e o Zippo são refeitos depois de cada sync do clipe
const pesoMao = l => sm((l - 32) / 20) * (1 - sm((l - 74) / 18));   // com o cigarro já na boca: sobe do bolso (32→52), acende (52→70), desce e guarda (74→92)
// cigarro NA BOCA: posto no mundo a partir da cabeça (eixos do osso: X = para cima, Z = para a frente): filtro nos lábios, brasa (lado −X da malha) para a frente e um pouco para baixo
const CIG_BOCA = PZ.propMesh('cigarette', 'cigarette_unlit'); scene.add(CIG_BOCA); CIG_BOCA.visible = false;   // o único cigarro (apagado: textura Cigarette do jogo)
let MAT_APAG = null; CIG_BOCA.traverse(o => { if (o.isMesh) MAT_APAG = o.material; }); let MAT_ACESO = null; PZ.propMesh('cigarette', 'cigarette_lit').traverse(o => { if (o.isMesh) MAT_ACESO = o.material; });
const BOCA = new THREE.Vector3(window.BOCA_UP ?? .045, 0, window.BOCA_FR ?? .12), INCL = window.CIG_INCL ?? .2;
const DIR_CIG = new THREE.Vector3(-Math.sin(INCL), 0, Math.cos(INCL)), Q_CIG = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(-1, 0, 0), DIR_CIG);
const _hq = new THREE.Quaternion(), _hp = new THREE.Vector3();
const _bp = new THREE.Vector3(), _bq = new THREE.Quaternion(), _mp = new THREE.Vector3(), _mq = new THREE.Quaternion(), _ms = new THREE.Vector3(), _mm = new THREE.Matrix4();
const naBocaPose = () => { const h = S.pz.bones.Bip01_Head; h.getWorldPosition(_hp); h.getWorldQuaternion(_hq);
  _bp.copy(BOCA).addScaledVector(DIR_CIG, .043).applyQuaternion(_hq).add(_hp); _bq.copy(_hq).multiply(Q_CIG); };
const poeNaBoca = () => { naBocaPose(); CIG_BOCA.position.copy(_bp); CIG_BOCA.quaternion.copy(_bq); };
// cigarro no quadro l: na mão → (l 18–34) desliza para a boca → na boca
let CIG_FP = false;
// na mão: entre o polegar (Finger0) e o indicador (Finger1) do rig, girado como o Prop2 do Bob_IdleSmoke em relação à mão (v10: o Prop2 não fica na mão → 37 cm de erro)
const _f0 = new THREE.Vector3(), _f1 = new THREE.Vector3(), _fq = new THREE.Quaternion(), _rq = new THREE.Quaternion(), _hq2 = new THREE.Quaternion();
CIG_OFF.decompose(_mp, _rq, _ms);
const pinca = () => { const B = S.pz.bones; B.Bip01_L_Finger0.getWorldPosition(_f0); B.Bip01_L_Finger1.getWorldPosition(_f1); B.Bip01_L_Finger1.getWorldQuaternion(_fq);
  _mp.copy(_f0).add(_f1).multiplyScalar(.5).add(new THREE.Vector3(1, 0, 0).applyQuaternion(_fq).multiplyScalar(window.CIG_PF ?? .02));
  B.Bip01_L_Hand.getWorldQuaternion(_hq2); _mq.copy(_hq2).multiply(_rq); };
const poeCigarro = l => { CIG_BOCA.visible = l >= -12 && !CIG_FP; if (!CIG_BOCA.visible) return; const k = sm((l - 16) / 24);   // v11: 0,8 s, sai dos dedos enquanto a mão ainda sobe e encaixa nos lábios sem tranco
  naBocaPose(); pinca(); 
  CIG_BOCA.position.copy(_mp).lerp(_bp, k); CIG_BOCA.quaternion.copy(_mq).slerp(_bq, k);
  const m = l >= 58 ? MAT_ACESO : MAT_APAG; CIG_BOCA.traverse(o => { if (o.isMesh) o.material = m; }); CIG_BOCA.updateMatrixWorld(true); };
const BRILHO = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();
const BRASA = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRILHO, color: '#ff7a2a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); BRASA.scale.setScalar(.014); scene.add(BRASA);
const CHAMA = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRILHO, color: '#ffb347', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); scene.add(CHAMA);
const LUZ_CHAMA = new THREE.PointLight('#ff9a3c', 0, .7, 2); scene.add(LUZ_CHAMA);
const _c = new THREE.Vector3();
const zippo = () => { const l = CIG_L, w = pesoMao(l); ZIP.visible = w > .45;   // só aparece com a mão já no peito (sai do bolso fora do quadro) e some ao descer
  CHAMA.material.opacity = 0; LUZ_CHAMA.intensity = 0; if (w <= 0) return;
  poeNaBoca(); CIG_BOCA.updateMatrixWorld(true); CIG_BOCA.localToWorld(_c.set(-.055, 0, 0));
  ikMao(_c.clone().add(V(0, -ZIP_ALT - .06, 0)).addScaledVector(FW, .02), w);   // punho logo abaixo do Zippo   // mão logo abaixo da ponta: a tampa do Zippo encosta na ponta
  MAO_D.getWorldPosition(_e); _e.y += .035; _e.addScaledVector(FW, .02); ZIP.position.copy(_e); ZIP.rotation.y = RY + .5;
  const fogo = ZIP.visible && l >= 52 && l < 70 ? (.75 + .25 * Math.sin(l * 2.3) * Math.sin(l * 1.7)) * Math.min(1, (l - 52) / 2) : 0;
  _e.y += ZIP_ALT + .014; CHAMA.position.copy(_e); CHAMA.scale.set(.018, .04 * (1 + fogo * .3), 1); CHAMA.material.opacity = fogo; LUZ_CHAMA.position.copy(_e); LUZ_CHAMA.intensity = fogo * .9; };
S.posClip = () => { if (CIG_L > -1e8) { zippo(); poeCigarro(CIG_L); } };
const cigarro = f => { const t = linha(), l = f - t.cig, naBoca = l >= 40, aceso = l >= 58; CIG_L = l;
  PZ.sync(S);   // pose da mão/cabeça neste quadro → cigarro e Zippo no lugar (posClip)
  if (naBoca) { CIG_BOCA.localToWorld(_c.set(-.045, 0, 0)); BRASA.position.copy(_c); BRASA.material.opacity = aceso ? .55 + .35 * Math.sin(f * .4) * Math.sin(f * .23) : 0; } else BRASA.material.opacity = 0;
  if (aceso) { for (let i = 0; i < 3; i++) puff(_c.x, _c.y + .03, _c.z, (f + i * 9) % 28, { n: 1, seed: i + 5, life: 28, size: .035, spread: .06, rise: .45, color: '#f4f4f4', op: .28 });   // fiapo da brasa (EP24)
    const ciclo = (l - 78) % 150; if (l >= 78 && ciclo < 26) { poeNaBoca(); CIG_BOCA.localToWorld(_c.set(.04, 0, 0));   // baforada da boca: logo depois de acender e a cada 5 s
      puff(_c.x, _c.y, _c.z, ciclo, { n: 4, seed: 17 + Math.floor(l / 150), life: 26, size: .06, spread: .12, rise: .3, color: '#f4f4f4', op: .3 }); } } };
const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
// põe o mundo no quadro f (igual em todos os planos)
const mundo = f => { luzChuva(f); F.C.show(); F.vida(f, 0, true); F.luar(0);
  const p = posS(f); pose(S, { x: p.x, z: p.z, ry: RY, clip: clipS(f) }); S.olhar = olharS(f); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); semCabeca(false);
  trajetos().forEach((tr, k) => { const q = naTraj(tr, f), z = ZS[k];
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: [ZCLIP[k % 3], q.fase, true] }); PZ.apoiar(z, 0); z.g.visible = true; });
  sun.position.set(p.x - 5, 14, p.z + 7); sun.target.position.set(p.x, 0, p.z); sun.target.updateMatrixWorld();
  cigarro(f); return p; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);   // câmera na mão (respira)
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
// mato e árvore (sprites em pé) colados na câmera ou na linha entre a câmera e o alvo saem do quadro: a câmera nunca fica dentro de uma moita
// e nada tapa o personagem (meia largura do desenho, já que o sprite fica de frente para a câmera)
// as moitas do cenário em caixa 3D (C.obj) viram um cubo verde chapado de perto (Bruno, 12/12 00:09): some a caixa e entra a mesma moita do jogo em pé (placa)
{ const cx = []; F.C.G.updateMatrixWorld(true); F.C.G.traverse(m => { if (m.isMesh && !m.userData.base && /^f_bushes/.test(m.userData.tile || '') && m.geometry.type === 'BoxGeometry') cx.push(m); });
  cx.forEach(m => { const w = m.getWorldPosition(new THREE.Vector3()); m.visible = false; m.userData.oculta = true; if (!naTrilha(w.x - P0.x, w.z - P0.z)) F.C.placa(m.userData.tile, w.x - P0.x, w.z - P0.z); }); }
// chão perto dele (Bruno, 12/12 00:07–00:11 vazio): pedras, galhos, tronco, pinhas, cogumelos e tufos de capim do jogo em 3D (objetos de chão do catálogo)
for (const lote of ['Material', 'MaterialWeapon', 'Junk', 'Food', 'FirstAid', 'AnimalPart', 'WaterContainer']) await PZ.addModelos((await import('./assets/pz/itens/' + lote + '.js')).default);
// Bruno 12/12: variar tipo e item, nada do mesmo item lado a lado. [item, escala, peso no sorteio]
const CHAO = [['stone', 1, 5], ['flatstone', 1, 3], ['limestone', .9, 2], ['chippedstone', .9, 2],                       // pedras
  ['twigs', 1.1, 6], ['pinecone', 1.1, 4], ['acorn_ground', 1.1, 2],                                                      // galhos, pinhas, bolotas
  ['mushroomgeneric1', 1.1, 2], ['mushroomgeneric2', 1.1, 2], ['mushroomgeneric3', 1.1, 1],                              // cogumelos
  ['dandelion_ground', .95, 2], ['nettles_ground', .95, 2], ['thistle_ground', .95, 2], ['violets', .95, 2], ['chamomile', .95, 1],
  ['commonmallow', .95, 1], ['blacksage', .95, 1], ['rosehips', 1.1, 1], ['fourleafclover', .95, 1], ['garlic', 1.1, .5],   // plantas do mato
  ['chicken_feather', 1.1, .7], ['turkey_feather', 1.1, .5], ['bones_ground', 1, .5], ['rabbit_skull', 1, .4], ['deerdoe_skull', .9, .25],   // bicho morto, penas
  ['snail_ground', 1.2, .5], ['tincanempty', 1, .35], ['beercanemptyworld', 1, .25]].filter(([n]) => PZ.hasMesh(n));     // lixo do apocalipse, raro
const FLOR = /dandelion|nettles|thistle|violets|chamomile|mallow|blacksage|rosehips|clover|garlic|mushroom/;   // vão junto do capim
const sorteiaDe = (lista, u) => { const P = lista.reduce((a, c) => a + c[2], 0); let a = u * P; for (const c of lista) if ((a -= c[2]) <= 0) return c; return lista[0]; };
const DE_TUFO = CHAO.filter(([n]) => FLOR.test(n)), SOLTOS = CHAO.filter(([n]) => !FLOR.test(n));
const POSTOS = [];   // [x, z, item]
const poe = (x, z, k, lista) => { for (let tent = 0; tent < 6; tent++) { const c = sorteiaDe(lista, RH(k * 7 + tent + 2100));
    if (POSTOS.some(([px, pz, n]) => Math.hypot(px - x, pz - z) < (n === c[0] ? 2.2 : .3))) continue;   // mesmo item: longe; qualquer item: sem encostar
    POSTOS.push([x, z, c[0]]); const o = PZ.itemModel(c[0], c[0], 1.94 * c[1] * (.8 + RH(k + 2200) * .45)); o.position.set(P0.x + x, 0, P0.z + z); o.rotation.y = RH(k + 2300) * 6.28;
    o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; if (/stone/.test(c[0])) { m.material = m.material.clone(); m.material.color.setRGB(.62, .6, .56); } } }); scene.add(o); return; } };
const BAIXO = ['e_newgrass_1_16', 'e_newgrass_1_17', 'e_newgrass_1_18', 'e_newgrass_1_40', 'e_newgrass_1_41'], ALTO = ['e_newgrass_1_42', 'e_newgrass_1_43', 'e_newgrass_1_64', 'e_newgrass_1_65', 'e_newgrass_1_66'];
const naPisada = (x, z) => { const t = x * DIR.x + z * DIR.y, o = Math.abs(x * LAT.x + z * LAT.y); return Math.hypot(x, z) < .7 || (t > 0 && t < 15 && o < .45); };
// tufo (Bruno 12/12: "nada de chão só verde"): capim baixo + alto do jogo e, junto, flor ou cogumelo 3D; entre os tufos, pedra, galho, pinha, pena, osso
const tufo = (x, z, k) => { for (let g = 0; g < 4 + (k % 3); g++) { const a = RH(k * 11 + g + 4000) * 6.28, r = RH(k * 11 + g + 4100) * .55;
    F.C.placa((g % 2 ? ALTO : BAIXO)[(k + g) % 5], x + Math.cos(a) * r, z + Math.sin(a) * r); }
  if (!naPisada(x, z)) for (let n = 0; n < 1 + (k % 2); n++) { const a = RH(k * 13 + n + 4200) * 6.28, r = .15 + RH(k * 13 + n + 4300) * .4; poe(x + Math.cos(a) * r, z + Math.sin(a) * r, k * 3 + n, DE_TUFO); } };
for (let k = 0; k < 120; k++) { const a = RH(k + 1500) * Math.PI * 2, r = .9 + Math.pow(RH(k + 1510), .8) * 7, x = Math.cos(a) * r, z = Math.sin(a) * r;   // em volta de onde ele senta
  if (!naPisada(x, z)) tufo(x, z, k); }
for (let k = 0; k < 130; k++) { const t = 1.2 + RH(k + 2500) * 14, lado = (RH(k + 2510) < .5 ? -1 : 1) * (.55 + Math.pow(RH(k + 2520), .9) * 3.2);   // dos dois lados da trilha (00:22–00:26)
  tufo(DIR.x * t + LAT.x * lado, DIR.y * t + LAT.y * lado, k + 300); }
for (let k = 0; k < 110; k++) { const u = RH(k + 4500), x0 = u < .5 ? Math.cos(RH(k + 4510) * 6.28) * (.8 + RH(k + 4520) * 6) : DIR.x * (1 + RH(k + 4530) * 14) + LAT.x * (RH(k + 4540) - .5) * 6.5,
    z0 = u < .5 ? Math.sin(RH(k + 4510) * 6.28) * (.8 + RH(k + 4520) * 6) : DIR.y * (1 + RH(k + 4530) * 14) + LAT.y * (RH(k + 4540) - .5) * 6.5;
  if (!naPisada(x0, z0)) poe(x0, z0, k + 900, SOLTOS); }
F.C.G.traverse(m => { if (m.isMesh && /^(d_floorleaves|d_generic)/.test(m.userData.tile || '')) { m.visible = false; m.userData.fora = true; } });   // folhas secas pintadas no chão: mancha pixelada (00:22)
const PLACAS = []; F.C.G.updateMatrixWorld(true); F.C.G.traverse(m => { if (m.isMesh && m.userData.base && m.userData.tile) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
  PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone()), (bb.max.x - bb.min.x) / 2 * Math.abs(m.scale.x)]); } });
{ const troca = new Map(); F.C.G.traverse(m => { if (!m.isMesh || m.material.type !== 'MeshBasicMaterial' || !m.material.map) return;
    let n = troca.get(m.material); if (!n) { const b = m.material; n = new THREE.MeshLambertMaterial({ map: b.map, transparent: b.transparent, alphaTest: b.alphaTest, side: b.side, depthWrite: b.depthWrite, opacity: b.opacity, polygonOffset: b.polygonOffset, polygonOffsetFactor: b.polygonOffsetFactor, polygonOffsetUnits: b.polygonOffsetUnits }); troca.set(b, n); }
    m.material = n; m.receiveShadow = true; if (m.userData.base) m.castShadow = true; }); }   // luz coerente (Bruno, 12/12): o mato e o chão recebem a luz da cena e as sombras
PLACAS.forEach(([m]) => { if (/^(vegetation_foliage|d_floorleaves|d_generic)/.test(m.userData.tile)) { m.visible = false; m.userData.fora = true; } });   // folhagem em mosaico (00:33): fora do curta
// sprite ampliado com filtro 'nearest' vira mosaico de pixels (Bruno, 12/12: vegetação bugada): neste curta a ampliação é suave
PLACAS.forEach(([m]) => { const t = m.material.map; if (t && t.magFilter !== THREE.LinearFilter) { t.magFilter = THREE.LinearFilter; t.needsUpdate = true; } });
let MEDIR = null, OCULTAS = null; const OCULTAS_PLANO = {};
const tapa = (b, o, a, meia) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (Math.hypot(b.x - o.x, b.z - o.z) < 1.3) return true; if (t < 0 || t > .97) return false;
  return Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) < meia * .85 + .35; };
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f)); livre(o, alvo, fov);
  const dA = o.distanceTo(TAPA_ALVO || alvo); NEVOA.near = dA * .12 + 1; NEVOA.far = dA + Math.max(9, dA * .55);   // a neblina começa logo na frente da câmera (o cenário todo) bruma(f, o, TAPA_ALVO || alvo);   // o assunto nítido, o resto some na neblina
  const al = TAPA_ALVO || alvo; if (MEDIR) { MEDIR.push([o.clone(), al.clone()]); return; } if (OCULTAS) PLACAS.forEach(([m], i) => { m.visible = !OCULTAS.has(i) && !m.userData.fora; }); fpCamera(camP); rain(alvo.x, alvo.z, f, 1); CIG_FP = o.distanceTo(cabeca()) < .35; if (CIG_FP) { CIG_BOCA.visible = false; BRASA.material.opacity = 0; } };   // 1ª pessoa: o cigarro não entra na lente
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
    olhar(alvo.clone().addScaledVector(BK, lerp(24, 11, k)).add(V(0, lerp(12.5, 6.2, k), 0)), alvo, f, 46); },   // Bruno 12/12: mais distância que altura (ângulo raso pega a neblina em camadas)
  // 1 — 3ª PESSOA, baixa e de lado: sentado na lama, cabeça baixa, a chuva caindo nele
  (lf, f, len) => { const p = mundo(f), k = p01(lf, len), alvo = V(p.x, .55, p.z);
    olhar(alvo.clone().addScaledVector(LADO, lerp(2.4, 1.9, k)).addScaledVector(FW, 1.1).add(V(0, .05, 0)), alvo, f, 38, .006); },
  // 2 — 1ª PESSOA, sentado: olha para a esquerda, para a direita… só árvore. A mão e o joelho no quadro.
  (lf, f, len) => { mundo(f); const yaw = lerp(0, -.85, sm((lf - 14) / 30)) + lerp(0, 1.6, sm((lf - 58) / 34)) - lerp(0, .75, sm((lf - 104) / 18));
    primeira(f, yaw, -.42 + sm((lf - 20) / 40) * .22 - sm((lf - 100) / 18) * .22, 74); },
  // 3 — PELOS ZUMBIS: por trás do ombro de um deles, ele ao fundo, sentado; a câmera anda junto com o zumbi
  (lf, f, len) => { const p = mundo(f), k = p01(lf, len), q = naTraj(ZTRAJ[8], f), zp = V(q.x, 0, q.z), para = V(p.x - q.x, 0, p.z - q.z).normalize(), ld = V(para.z, 0, -para.x);
    olhar(zp.clone().addScaledVector(para, -1.1).addScaledVector(ld, .38).add(V(0, 1.68, 0)), V(p.x, .6, p.z).lerp(V(q.x, 1.3, q.z), .22), f, lerp(40, 32, k), .006); },
  // 4 — LEVANTA: câmera baixa na frente dele; ele se levanta devagar, olha para trás (os zumbis); relâmpago e trovão
  (lf, f, len) => { const p = mundo(f), k = p01(lf, len), alvo = V(p.x, lerp(.6, 1.2, sm((lf - 14) / 70)), p.z);
    olhar(V(p.x, 0, p.z).addScaledVector(FW, lerp(2.6, 2.2, k)).addScaledVector(LADO, .4).add(V(0, .45, 0)), alvo, f, 46); },
  // 5 — O CIGARRO: 3ª pessoa de frente, bem perto do rosto. Leva o cigarro à boca, acende (a chama ilumina o rosto sujo), baixa a mão e solta a fumaça
  (lf, f, len) => { const p = mundo(f), k = sm(p01(lf, len)), h = cabeca();
    olhar(h.clone().addScaledVector(FW, lerp(1.45, 1.15, k)).addScaledVector(LADO, .3).add(V(0, -.02, 0)), h.clone().add(V(0, -.12, 0)), f, 38, .004); },
  // 6 — 1ª PESSOA andando para dentro da mata: ombros e botas no quadro, a cabeça baixa
  (lf, f, len) => { mundo(f); andando(f, Math.sin(lf / 24) * .08, -1.1 + Math.sin(lf / 17) * .03); },
  // 7 — MAPA, por cima: ele entra na mata e os zumbis vêm atrás, em leque
  (lf, f, len) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z).addScaledVector(BK, 2.5);
    olhar(alvo.clone().addScaledVector(BK, lerp(10, 12, k)).add(V(0, lerp(11, 14, k), 0)), alvo, f, 54); },
  // 8 — 3ª PESSOA de frente (medo: câmera tremida): ele para, põe as mãos na cabeça; os zumbis aparecem atrás dele; a câmera fecha
  (lf, f, len) => { const p = mundo(f), k = easeOut(p01(lf, len)), alvo = V(p.x, 1.3, p.z);
    TREME = .004 + .012 * sm((lf - 24) / 40);
    olhar(V(p.x, 1.5, p.z).addScaledVector(FW, lerp(2.9, 1.6, k)).addScaledVector(LADO, -.35), alvo, f, lerp(44, 34, k), .008); TREME = 0; },
  // 9 — MAPA final: a câmera sobe, ele some entre as árvores, os zumbis atrás; tudo vai para o preto
  (lf, f, len) => { const p = mundo(f), k = sm(p01(lf, len)), alvo = V(p.x, .3, p.z);
    olhar(alvo.clone().addScaledVector(BK, lerp(6, 10, k)).add(V(0, lerp(7, 18, k), 0)), alvo, f, 50);
    PRETO.style.opacity = sm((lf - (len - 45)) / 40); },
];
// vegetação que tapa a câmera em QUALQUER momento do plano some o plano todo (antes sumia e voltava no meio = piscava)
const ocultasDo = (i, fn, f0, len, c) => { if (OCULTAS_PLANO[i]) return OCULTAS_PLANO[i]; MEDIR = [];
  for (let l = 0; l <= len; l += 4) fn(l, f0 + l, len, c); fn(len, f0 + len, len, c); const pts = MEDIR; MEDIR = null; const set = new Set();
  PLACAS.forEach(([m, b, meia], k) => { const arv = /^e_.*(JUMBO|_1_\d+$)/.test(m.userData.tile) && !/newgrass/.test(m.userData.tile), perto = arv ? 6.5 : /^f_bushes/.test(m.userData.tile) ? 4.5 : 1.25;
    if (pts.some(([o, al]) => tapa(b, o, al, meia) || (o.y < 3.5 && Math.hypot(b.x - o.x, b.z - o.z) < perto + meia))) set.add(k); }); return (OCULTAS_PLANO[i] = set); };   // sprite perto da câmera baixa vira cartão pixelado (Bruno, 12/12 00:09): some
run(TAKES.map((fn, i) => (lf, f, len, c) => { OCULTAS = ocultasDo(i, fn, f - lf, len, c); if (i < 9) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
