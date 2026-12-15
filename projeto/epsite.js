// ESPECIAL "Tem um lugar pra isso" — o sobrevivente do canal fala com quem assiste, num espaço vazio, ao lado de um telão 3D com as telas
// reais do site rolando (projeto/assets/site, de ferramentas/destaques/site.mjs --longa). Ok do Jose (15/12): telão 3D, vazio, voz Jhony Tygas,
// zumbi de piada. Rascunho 2 (Jose 15/12: "personagem SEMPRE dinâmico, rosto falando, câmeras melhores, tela visível, toon force"):
//  - ROSTO: o modelo do jogo não tem osso de mandíbula; a boca, a piscada e a sobrancelha são pintadas na própria textura do jogo (região do
//    rosto em malebody02, medida nas UVs da cabeça), a boca abre pelo volume da voz (out/site-voz/boca.json, gerado no epsite.sfx.py).
//  - CONVERSA: cabeça, tronco e braços gesticulam por cima das animações do jogo, no ritmo da voz (posClip do pz.js).
//  - TOON FORCE: braço que estica até o telão, pulo de susto com squash/stretch, cabeça que cresce, joinha gigante, frigideira do nada,
//    zumbi panqueca com estrelinhas, troca de roupa girando, cabeça vermelha soltando vapor e a mão que bate na lente no fim (4ª parede).
// Tudo do jogo e do catálogo: PZ.SOBREVIVENTE (sem mochila), zumbi do jogo, clipes do jogo, objetos do jogo (walkietalkieusarmy, clipboard,
// pencil, fryingpan, megaphone), capacete militar e colete do jogo. Planos, câmeras, falas e telas: epsite.plano.json. UMA linha do tempo (mundo(f)).
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff, hitFx, dust, shards } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const sino = (u, k = 1) => Math.sin(Math.PI * clamp(u)) * k;                       // 0 → 1 → 0
const mola = (q, a, w = .55, d = 7) => q < 0 ? 0 : a * Math.cos(q * w) * Math.exp(-q / d);   // balanço amortecido (toon)
const PL = window.PLANO, TEL = PL.telao;
const CUT = i => window.__CUTS[i];

// ---------- espaço vazio: some o cenário padrão do motor (rua, casas, postes); fica só o chão escuro, a luz e quem atua ----------
const ESCONDE = []; scene.children.forEach(o => { if (o === S.g || Z.some(z => z.g === o) || o.isLight || o === sun.target) return; if (o.visible) ESCONDE.push(o); });
scene.traverse(o => { if (o.isPointLight) o.userData.foraSite = true; });
const FUNDO = '#0b0b0e';
const CHAO = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
  g.addColorStop(0, '#34343a'); g.addColorStop(.35, '#1d1d22'); g.addColorStop(1, FUNDO); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const piso = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshLambertMaterial({ map: CHAO })); piso.rotation.x = -Math.PI / 2; piso.position.set(0, .002, -.6); piso.receiveShadow = true; scene.add(piso);
const NEVOA = new THREE.Fog(FUNDO, 9, 24);
const CONTRA = new THREE.PointLight('#c8102e', 7, 7, 1.6); CONTRA.position.set(1.4, 2.4, -2.4); scene.add(CONTRA);
const LUZ_TELA = new THREE.PointLight('#9cbcff', 0, 5, 1.4); scene.add(LUZ_TELA);
const luz = () => { scene.background.set(FUNDO); scene.fog = NEVOA; hemi.color.set('#8a90a8'); hemi.groundColor.set('#1a1a1e'); hemi.intensity = .75;
  sun.color.set('#ffd7b0'); sun.intensity = 2.6; scene.traverse(o => { if (o.userData.foraSite) o.intensity = 0; }); };

// ---------- quem atua ----------
const SX = .4;
const [TX, TZ] = TEL.pos, TW = TEL.largura, TH = TW * 1688 / 780;
const ZB = Z[3];
[S, ZB].forEach(h => h.g.traverse(m => { if (m.isMesh) m.castShadow = true; }));
const B = S.pz.bones;

// objetos do jogo na mão, presos ao osso da mão (relação Prop × mão do jogo)
for (const lote of ['Communications', 'Household', 'HouseholdWeapon', 'CookingWeapon', 'Tool']) await PZ.addModelos((await import('./assets/pz/itens/' + lote + '.js')).default);
const MAO_S = B.Bip01_Prop1.getWorldScale(new THREE.Vector3()).x;
const PEGA = { Bip01_R_Hand: [[.079, -.014, .019], [.045, -.113, -.039, .992]], Bip01_L_Hand: [[.079, .016, .024], [.998, .041, -.048, .01]] };
const naMao = (mao, nome, giro = [0, 0, 0], k = 1, desloca = [0, 0, 0]) => { const m = PZ.itemModel(nome, nome, k); m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3()); m.position.sub(c).add(V(...desloca));
  const r = new THREE.Group(); r.add(m); r.rotation.set(...giro); const g = new THREE.Group(); g.add(r); g.scale.setScalar(1 / MAO_S);
  const [t, q] = PEGA[mao], d = new THREE.Group(); d.position.set(...t); d.quaternion.set(...q).normalize(); B[mao].add(d); d.add(g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.visible = false; return g; };
const OBJ = {
  radio: naMao('Bip01_L_Hand', 'walkietalkieusarmy', [0, 0, Math.PI / 2]),
  prancheta: naMao('Bip01_L_Hand', 'clipboard', [Math.PI / 2, 0, 0]),
  lapis: naMao('Bip01_R_Hand', 'pencil', [0, 0, Math.PI / 2]),
  frigideira: naMao('Bip01_R_Hand', 'fryingpan', [0, 0, Math.PI / 2], 1, [-.12, 0, 0]),
  megafone: naMao('Bip01_L_Hand', 'megaphone', [0, -Math.PI / 2, 0], 2.4) };

// roupa de "briga do século" (troca girando): capacete militar e colete do jogo; com capacete o jogo troca o cabelo curto pelo "ShortHat"
const CAPACETE = PZ.attach(S, 'Bip01_Head', PZ.propMesh('armyhelmet', 'armyhelmet')); CAPACETE.visible = false;
const COLETE = PZ.vestir(S, 'colete', 'M_bulletvest', 'vest_bulletcamogreen', { folga: [1.06, 1.1] }); COLETE.visible = false;
const CAB = S.pz.meshes.hair, CAB_H = PZ.vestir(S, 'cabeloHat', 'M_hair_shorthat', 'f_hair_white', { tint: PZ.SOBREVIVENTE.hairColor }); CAB_H.material.polygonOffset = false; CAB_H.visible = false;
const briga = v => { CAPACETE.visible = COLETE.visible = CAB_H.visible = v; CAB.visible = !v; };

// ---------- ROSTO: boca, piscada e sobrancelha pintadas na textura do jogo ----------
// UVs da cabeça medidas na malha (sonda 15/12): boca (512, 190), olhos (492 e 532, 139), sobrancelhas y 118–132, na textura de 1024 px
const PELE = S.pz.meshes.body.material.map, PC = PELE.image, PX = PC.getContext('2d');
const BASE = document.createElement('canvas'); BASE.width = PC.width; BASE.height = PC.height; BASE.getContext('2d').drawImage(PC, 0, 0);
const kx = PC.width / 1024, RX = [456, 100, 112, 124].map(v => v * kx);     // região do rosto que é refeita a cada quadro
const cor = (x, y) => { const d = BASE.getContext('2d').getImageData(x * kx, y * kx, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
const C_PALP = cor(512, 112), C_LABIO = '#7a3b33', C_BOCA = '#2a0b0c', C_DENTE = '#e9e2d2';
const BOCA = (() => { try { const x = new XMLHttpRequest(); x.open('GET', 'out/site-voz/boca.json', false); x.send(); return JSON.parse(x.responseText); } catch (e) { console.warn('boca: sem out/site-voz/boca.json'); return {}; } })();
const FALA_T = PL.falas.map(f => [f.id, f.t]);
const volume = f => { const s = f / 30 + .04; let v = 0;                                  // 0..1, volume da voz no quadro (boca abre 1 quadro antes)
  for (const [id, t] of FALA_T) { const e = BOCA[id]; if (!e || s < t) continue; const i = (s - t) * 30, a = Math.floor(i); if (a < e.length - 1) v = Math.max(v, lerp(e[a], e[a + 1], i - a)); } return v; };
const piscar = f => { const p = f % 97, q = (f + 41) % 151; return Math.max(sino(p / 5), sino(q / 5)); };   // pisca a cada ~3 s, às vezes dupla
let ROSTO = '';
const pintaRosto = r => { const k = [r.boca, r.olho, r.sob, r.raiva, r.vermelho].map(v => Math.round(v * 20)).join(); if (k === ROSTO) return; ROSTO = k;
  const X = PX; X.drawImage(BASE, ...RX, ...RX);
  if (r.vermelho > 0) { X.save(); X.globalCompositeOperation = 'source-atop'; X.fillStyle = `rgba(215,25,20,${.55 * r.vermelho})`; X.fillRect(...RX); X.restore(); }
  X.save(); X.scale(kx, kx);
  if (r.sob || r.raiva) { const dy = -r.sob * 6, br = BASE;                                   // sobrancelha: sobe (surpresa) ou desce e fecha no meio (raiva)
    X.fillStyle = C_PALP; X.fillRect(468, 117, 88, 16);
    for (const [x0, lado] of [[468, -1], [514, 1]]) { X.save(); X.translate(x0 + 21, 125 + dy + r.raiva * 3); X.rotate(lado * -r.raiva * .35);
      X.drawImage(br, (x0) * kx, 117 * kx, 42 * kx, 16 * kx, -21, -8, 42, 16); X.restore(); } }
  if (r.olho > .05) for (const ox of [492, 532]) { X.fillStyle = C_PALP; X.beginPath(); X.ellipse(ox, 139 - 4 + 4 * r.olho, 8.5, 4.5 * r.olho + .5, 0, 0, 7); X.fill();
    X.strokeStyle = 'rgba(40,20,15,.8)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(ox - 8, 139 + 3 * r.olho - 1); X.lineTo(ox + 8, 139 + 3 * r.olho - 1); X.stroke(); }
  const a = r.boca; if (a > .04) { const w = 9 + 2.5 * a, h = .8 + 7 * a, cy = 190 + h * .35;
    X.fillStyle = C_LABIO; X.beginPath(); X.ellipse(512, cy, w + 1.6, h + 1.4, 0, 0, 7); X.fill();
    X.fillStyle = C_BOCA; X.beginPath(); X.ellipse(512, cy, w, h, 0, 0, 7); X.fill();
    if (a > .3) { X.save(); X.beginPath(); X.ellipse(512, cy, w, h, 0, 0, 7); X.clip(); X.fillStyle = C_DENTE; X.fillRect(512 - w, cy - h, w * 2, h * .45); X.restore(); } }
  X.restore(); PELE.needsUpdate = true; };

// ---------- linha do tempo (quadros globais a 30 fps; cortes de window.__CUTS) ----------
const T = {}; const linha = () => { if (T.ok) return T; PL.planos.forEach((p, i) => { T[p.fala] = CUT(i); }); T.ok = true;
  T.desce = T[TEL.desce] + 6; T.pousa = T.desce + 16;                 // o telão cai do alto e bate no chão
  T.zEntra = T.f08 + 4; T.zPara = T.zEntra + 56; T.zPose = T.zPara + 4;
  T.vira = T.f09 + 2; T.saca = T.f09 + 3; T.bate = T.f09 + 9; T.contato = T.bate + 9;   // frigideira do nada, golpe e contato
  T.volta = T.f10; T.levanta = T.f15 + 6;
  T.troca1 = T.f16 + 1; T.troca2 = T.f21 + 1; T.TROCA = 16;           // troca de roupa girando
  T.lente = T.f24 + 40; return T; };
const ZCLIP = { walk: PZ.clipLen('z_walk'), fall: PZ.clipLen('z_shovefall'), up: PZ.clipLen('z_getup') };
const um = (nome, ini, vel = 1) => f => { const n = PZ.clipLen(nome), q = (f - ini) * vel; return q < n - 1 ? [nome, q, false] : ['s_idle', q - n, true]; };
const sempre = (nome, ini, vel = 1) => f => [nome, (f - ini) * vel, true];
const segura = (nome, ini, q1) => f => [nome, Math.min(f - ini, q1), false];   // vai até o quadro q1 do clipe e segura (joinha no ar)
const boca = ini => f => { const q = (f - ini) * 1.2; return ['s_smoke', q < 18 ? q : 18 + ((q - 18) % 24) * .5, false]; };   // objeto na boca (rádio, megafone)
// trechos dele: [início, quadros de mistura, f => clipe, braços livres para gesticular (0..1)]
const TRECHOS = () => { const t = linha(); return [
  [0, 0, sempre('s_idle', 0), 1],
  [t.f02, 3, sempre('s_idle', 0), .3],
  [t.f03, 6, um('s_thumbsup', t.f03 - 4, 1.15), 0],
  [t.pousa + 30, 8, sempre('s_idle', 0), 1],
  [t.f05, 8, boca(t.f05), 0],
  [t.f06, 8, sempre('s_idle', 0), .5],
  [t.f07, 8, boca(t.f07), 0],
  [t.f08, 8, sempre('s_idle', 0), 1],
  [t.vira, 5, sempre('s_idleaim1h', t.vira), 0],
  [t.bate, 4, um('s_attack1h', t.bate, 1.1), 0],
  [t.f10, 10, sempre('s_read', t.f10), 0],
  [t.f11, 8, sempre('s_idle', 0), .5],
  [t.f12, 6, um('s_painhead', t.f12, 1.1), 0],
  [t.f13, 6, sempre('s_idle', 0), 1],
  [t.f13 + 22, 5, segura('s_thumbsup', t.f13 + 22, 24), 0],
  [t.f14, 8, sempre('s_idle', 0), .5],
  [t.f15, 8, um('s_lookleft', t.f15, .9), .4],
  [t.f15 + 50, 8, sempre('s_idle', 0), 1],
  [t.f16 + 6, 6, boca(t.f16 + 6), 0],
  [t.f18, 8, sempre('s_making', t.f18), 0],
  [t.f19, 8, sempre('s_idle', 0), .5],
  [t.f20, 4, sempre('s_idle', 0), .2],
  [t.f21, 8, sempre('s_idle', 0), .5],
  [t.f22, 8, boca(t.f22), 0],
  [t.f23, 8, sempre('s_idle', 0), 1],
  [t.f24, 8, sempre('s_walk', t.f24, .8), .6],
  [t.f24 + 34, 10, sempre('s_idle', 0), 1],
  [t.lente + 34, 6, um('s_thumbsup', t.lente + 30, 1.1), 0]]; };
const trecho = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; }); return [L, k]; };
const clipS = f => { const [L, k] = trecho(f), c = L[k][2](f), b = L[k][1];
  if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b)]; } return c; };
const livreS = f => { const [L, k] = trecho(f), b = Math.max(1, L[k][1]), u = k > 0 ? sm((f - L[k][0]) / b) : 1; return lerp(k > 0 ? L[k - 1][3] : L[k][3], L[k][3], u); };
// objeto na mão, por quadro
const NA_MAO = f => { const t = linha(), em = (a, b) => f >= a && f < b;
  return { radio: em(t.f05, t.f06) || em(t.f07, t.f08) || em(t.f22, t.f23), prancheta: em(t.f10, t.f11) || em(t.f18, t.f19), lapis: em(t.f18, t.f19),
    frigideira: em(t.saca, t.contato + 26), megafone: em(t.f16 + 6, t.f18) }; };
// SAQUES do nada (hammerspace): puf de fumaça na mão quando o objeto aparece ou some
const SAQUES = () => { const t = linha(); return [t.saca, t.contato + 26, t.f16 + 8, t.f18]; };

// ---------- rumo dele e deslocamento ----------
const TROCA = f => { const t = linha(); for (const a of [t.troca1, t.troca2]) { const u = (f - a) / t.TROCA; if (u >= 0 && u <= 1) return u; } return -1; };
const ryS = f => { const t = linha();
  let r = Math.PI / 2 * (sm((f - t.vira) / 6) - sm((f - t.volta) / 8));                            // vira para o zumbi na frigideirada
  { const al = alcance(f); if (al.mao === 'perto') r += -.75 * al.w; }                                                                         // vira 3/4 para o telão quando o braço estica
  r += .5 * (sm((f - t.f15 - 4) / 8) - sm((f - t.f15 - 48) / 10));                                  // olha o zumbi "amigo"
  const u = TROCA(f); if (u >= 0) r += Math.PI * 4 * sm(u);                                         // giro da troca de roupa
  return r; };
const posS = f => { const t = linha(), u = sm((f - t.f24) / 34); return [SX - .25 * u, 0 + 1.05 * u]; };   // no fim ele vem até a câmera

// ---------- TOON: squash/stretch, pulo, cabeça e mão gigantes ----------
const corpoS = f => { const t = linha(); let sy = 1, dy = 0;
  { const q = f - t.pousa; if (q >= -3 && q < 0) sy -= .12 * sino((q + 3) / 3);                // antecipação do susto
    if (q >= 0 && q < 12) { dy = .5 * Math.sin(Math.PI * q / 12); sy += .16 * Math.sin(Math.PI * q / 12); }
    if (q >= 12) sy += mola(q - 12, -.16, .8, 5); }
  { const u = TROCA(f); if (u >= 0) { sy += .12 * sino(u); dy += .18 * sino(u); } }
  { const q = f - t.bate; if (q >= -4 && q < 0) sy -= .07 * sino((q + 4) / 4); }
  { const q = f - t.f20; if (q >= 0 && q < 90) sy += .05 * Math.sin(q * 1.9) * Math.exp(-q / 40); }
  { const q = f - t.f13 - 38; if (q >= 0) sy += mola(q, .08, .9, 6); }
  return { sx: 1 / Math.sqrt(sy), sy, dy }; };
const cabecaK = f => { const t = linha(); let k = 1;
  { const q = f - t.f02; if (q >= 0 && q < 40) k += .5 * sm(q / 3) + mola(q - 3, .12, 1.1, 4); }     // "Eu vi." — cabeça cresce (olhos arregalados)
  { const q = f - t.f20; if (q >= 0 && q < 80) k += .3 * sm(q / 8) + .04 * Math.sin(q * 2.3); }       // "Eu discordei de tudo." — incha
  return k; };
const maoK = f => { const t = linha(), q = f - t.f13 - 34;   // "Brabo" = f13 + 38 (medido na voz)
  return q < 0 ? 1 : 1 + (1.6 * sm(q / 5) + mola(q - 5, .25, 1.2, 4)) * (1 - sm((f - t.f14 + 6) / 6)); };   // joinha gigante
// braço que estica até um ponto (toon): [mão, alvo(f), peso]
const pontoTela = (u, v) => TELAO.localToWorld(V(u * TW / 2, TH / 2 + .19 + v * TH / 2, .1));
const alcance = f => { const t = linha(), J = [
    [t.f04 + 8, t.f05 - 4, q => pontoTela(-.1, .36 - .02 * Math.sin(q * .5))],                    // toca o endereço
    [t.f06 + 4, t.f07 - 2, q => pontoTela(.15, lerp(-.35, .25, sm(q / 40)))],                       // arrasta o chat
    [t.f11 + 4, t.f12 - 3, q => pontoTela(.1, lerp(-.3, .3, sm(q / 55)))],                          // rola a comunidade
    [t.f14 + 4, t.f15 - 4, q => pontoTela(.2, lerp(-.35, .3, sm(q / 90)))],                         // rola o perfil
    [t.f19 + 6, t.f20 - 3, q => pontoTela(-.5, .52 + .02 * Math.sin(q * .6))],                      // toca "sugerir tierlist"
    [t.f21 + 18, t.f22 - 3, q => pontoTela(0, lerp(-.3, .3, sm(q / 55)))]];                         // rola os guias
  for (const [a, b, alvo] of J) if (f >= a - 8 && f < b + 8) return { w: sm((f - a + 8) / 8) * (1 - sm((f - b) / 8)), alvo: alvo(f - a), mao: 'perto' };
  if (f >= t.lente - 8 && f < t.lente + 22) return { w: sm((f - t.lente + 8) / 8) * (1 - sm((f - t.lente - 14) / 8)), alvo: CAM_POS.clone().lerp(cabeca(), .3), mao: 'longe' };
  return { w: 0 }; };

// ---------- CONVERSA + braço elástico: por cima da animação do jogo (pz.js chama h.posClip depois do clipe) ----------
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _qa = new THREE.Quaternion(), _qw = new THREE.Quaternion();
const giraW = (b, eixo, ang) => { if (!ang) return; b.parent.matrixWorld.decompose(_p, _q, _s); _qw.setFromAxisAngle(eixo, ang); _qa.copy(_q).invert().multiply(_qw).multiply(_q); b.quaternion.premultiply(_qa); };
const alinhaW = (b, de, para) => { b.parent.matrixWorld.decompose(_p, _q, _s); _qw.setFromUnitVectors(de, para); _qa.copy(_q).invert().multiply(_qw).multiply(_q); b.quaternion.premultiply(_qa); };
const refaz = h => { for (const b of h.pz.order) { b.updateMatrix(); b.matrixWorld.multiplyMatrices(b.parent.matrixWorld, b.matrix); } };
const wp = b => b.getWorldPosition(new THREE.Vector3());
let FR = 0, LADO = null;
const ESTICA = ['Bip01_L_Forearm', 'Bip01_L_Hand', 'Bip01_R_Forearm', 'Bip01_R_Hand'];
S.posClip = h => { const f = FR;
  for (const n of ESTICA) { const b = B[n], u = b.userData; if (u.escrito && b.position.equals(u.escrito)) b.position.copy(u.antes); u.escrito = null; }
  refaz(h);
  const ry = h.g.rotation.y, X = V(Math.cos(ry), 0, -Math.sin(ry)), Y = V(0, 1, 0), Zf = V(Math.sin(ry), 0, Math.cos(ry));
  if (!LADO) { const c = wp(B.Bip01_Pelvis); LADO = { L: Math.sign(wp(B.Bip01_L_Hand).sub(c).dot(X)) || -1, R: Math.sign(wp(B.Bip01_R_Hand).sub(c).dot(X)) || 1 }; }
  // conversa: cabeça acena no volume da voz, tronco balança, braços marcam o ritmo quando estão livres
  const a = volume(f), a2 = volume(f - 4), w = livreS(f), fala = clamp(a * 3);
  giraW(B.Bip01_Spine1, Y, .07 * Math.sin(f * .027) + .04 * Math.sin(f * .061)); giraW(B.Bip01_Spine1, X, .05 * a); refaz(h);
  giraW(B.Bip01_Neck, X, .06 * (a - a2) + .02 * Math.sin(f * .13)); giraW(B.Bip01_Head, X, .12 * a + .03 * Math.sin(f * .11));
  giraW(B.Bip01_Head, Y, .12 * Math.sin(f * .031) + .05 * Math.sin(f * .083)); giraW(B.Bip01_Head, Zf, .07 * Math.sin(f * .023 + .5)); refaz(h);
  if (w > .01) for (const [s, ph] of [['R', 0], ['L', 2.1]]) {
    const abre = clamp(.5 + .5 * Math.sin(f * .07 + ph) + .4 * (a - .3)), bate = .35 * a + .1 * Math.sin(f * .19 + ph);
    giraW(B[`Bip01_${s}_UpperArm`], X, -w * (.32 + .25 * fala + .1 * Math.sin(f * .05 + ph)));
    giraW(B[`Bip01_${s}_UpperArm`], Zf, LADO[s] * w * (.12 + .3 * abre * fala)); refaz(h);
    giraW(B[`Bip01_${s}_Forearm`], X, -w * (.95 + bate) * (.55 + .45 * fala));
    giraW(B[`Bip01_${s}_Hand`], Zf, LADO[s] * w * .35 * abre * fala); refaz(h); }
  // braço elástico (toon force): estica a mão até o alvo, sem cotovelo dobrado
  const al = alcance(f); if (al.w > .001) {
    const lado = al.mao === 'perto' ? (wp(B.Bip01_L_UpperArm).distanceTo(al.alvo) < wp(B.Bip01_R_UpperArm).distanceTo(al.alvo) ? 'L' : 'R') : 'R';
    const Ua = B[`Bip01_${lado}_UpperArm`], Fo = B[`Bip01_${lado}_Forearm`], Ha = B[`Bip01_${lado}_Hand`];
    const pu0 = wp(Ua), pf0 = wp(Fo), ph0 = wp(Ha), l0 = pf0.distanceTo(pu0) + ph0.distanceTo(pf0);
    const q0 = Ua.quaternion.clone(), q1 = Fo.quaternion.clone();
    alinhaW(Fo, ph0.clone().sub(pf0).normalize(), pf0.clone().sub(pu0).normalize()); refaz(h);
    const ph1 = wp(Ha); alinhaW(Ua, ph1.sub(pu0).normalize(), al.alvo.clone().sub(pu0).normalize());
    Ua.quaternion.copy(q0.slerp(Ua.quaternion, al.w)); Fo.quaternion.copy(q1.slerp(Fo.quaternion, al.w));
    const k = lerp(1, Math.max(1, al.alvo.distanceTo(pu0) / l0), al.w);
    for (const b of [Fo, Ha]) { b.userData.antes = b.position.clone(); b.position.multiplyScalar(k); b.userData.escrito = b.position.clone(); }
    refaz(h); } };

// ---------- zumbi: [x, z, ry, clipe, achata] ----------
const ZX0 = 3.6, ZX1 = SX + .95;
const zumbi = f => { const t = linha();
  if (f < t.zEntra) return null;
  if (f < t.zPara) { const u = (f - t.zEntra) / (t.zPara - t.zEntra); return [lerp(ZX0, ZX1, u), .12, -Math.PI / 2, ['z_walk', (f - t.zEntra) * .95, true], 1]; }
  const ryPose = -Math.PI / 2 * (1 - sm((f - t.zPose) / 10));
  if (f < t.contato) return [ZX1, .12, f < t.vira ? ryPose : lerp(ryPose, -Math.PI / 2, sm((f - t.vira) / 8)), ['z_idle', f - t.zPara, true], 1];
  if (f < t.levanta) { const q = f - t.contato; return [ZX1 + .15 * sm(q / 6), .12, -Math.PI / 2, ['z_shovefall', Math.min(q * 1.3, ZCLIP.fall - 1), false], Math.max(.22, 1 - .78 * sm((q - 4) / 4)) + mola(q - 8, .1, 1.4, 4)]; }
  const l = f - t.levanta, infla = clamp(.22 + .78 * sm(l / 6)) + mola(l - 6, .25, 1.1, 5);       // desamassa como borracha
  if (l < ZCLIP.up - 1) return [ZX1 + .15, .12, -Math.PI / 2, ['z_getup', l, false], infla];
  return [ZX1 + .15, .12, -Math.PI / 2 * (1 - sm((l - ZCLIP.up) / 14)), ['z_idle', l, true], infla]; };
// estrelinhas girando na cabeça do zumbi achatado (toon)
const ESTRELA = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.translate(32, 32); x.fillStyle = '#ffd23a'; x.strokeStyle = '#7a4a00'; x.lineWidth = 3;
  x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 12 : 28, a = i * Math.PI / 5 - Math.PI / 2; x.lineTo(r * Math.cos(a), r * Math.sin(a)); } x.closePath(); x.fill(); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const ESTRELAS = [0, 1, 2].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ESTRELA, depthWrite: false, fog: false })); s.scale.setScalar(.14); s.visible = false; scene.add(s); return s; });

// ---------- telão: celular gigante em pé no chão, com a tela do site ----------
const carrega = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('telão: sem', src); res(null); }; im.src = src; });
const NOMES = [...new Set(PL.planos.filter(p => p.tela).map(p => p.tela[0]))];
const IM = {}; await Promise.all(NOMES.map(async n => { IM[n] = { longa: await carrega(`assets/site/${n}.jpg`), tela: await carrega(`assets/site/${n}-tela.jpg`) }; }));
const TC = document.createElement('canvas'); TC.width = 780; TC.height = 1688; const TX2 = TC.getContext('2d');
const TEX = new THREE.CanvasTexture(TC); TEX.colorSpace = THREE.SRGBColorSpace; TEX.anisotropy = 8;
const CAB_PX = 118, MENU = 112;
let TELA_K = '';
const desenhaTela = (nome, y, toque) => { const I = IM[nome]; if (!I || !I.longa) return; const yy = Math.round(clamp(y, 0, Math.max(0, I.longa.height - 1688)));
  const k = nome + yy + (toque ? toque.map(v => v.toFixed(2)).join() : ''); if (k === TELA_K) return; TELA_K = k;
  TX2.fillStyle = '#111'; TX2.fillRect(0, 0, 780, 1688); TX2.drawImage(I.longa, 0, yy, 780, Math.min(1688, I.longa.height - yy), 0, 0, 780, Math.min(1688, I.longa.height - yy));
  if (I.tela) { TX2.drawImage(I.tela, 0, 0, 780, CAB_PX, 0, 0, 780, CAB_PX); TX2.drawImage(I.tela, 0, 1688 - MENU, 780, MENU, 0, 1688 - MENU, 780, MENU); }
  if (toque) { const [u, v, a] = toque; TX2.fillStyle = `rgba(255,255,255,${.35 * a})`; TX2.beginPath(); TX2.arc((u + 1) / 2 * 780, (1 - (v + 1) / 2) * 1688, 46 + 30 * (1 - a), 0, 7); TX2.fill(); }
  TEX.needsUpdate = true; };
const TELAO = new THREE.Group(); scene.add(TELAO);
{ const borda = .07, corpo = new THREE.Mesh(new THREE.BoxGeometry(TW + borda * 2, TH + borda * 2, .09), new THREE.MeshLambertMaterial({ color: '#141416' }));
  corpo.position.y = TH / 2 + borda + .12; corpo.castShadow = true; TELAO.add(corpo);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: TEX, toneMapped: false, fog: false }));
  tela.position.set(0, corpo.position.y, .047); TELAO.add(tela);
  const pe = new THREE.Mesh(new THREE.BoxGeometry(.9, .12, .55), new THREE.MeshLambertMaterial({ color: '#1b1b1e' })); pe.position.y = .06; pe.castShadow = pe.receiveShadow = true; TELAO.add(pe); }
TELAO.position.set(TX, 0, TZ); TELAO.rotation.y = .32;
const telaoY = f => { const t = linha(); if (f < t.desce) return 9; const u = (f - t.desce) / (t.pousa - t.desce);
  if (u < 1) return 9 * (1 - u * u); const q = f - t.pousa; return Math.abs(Math.sin(q * .5)) * .1 * Math.exp(-q / 5); };
const telaoEsc = f => { const t = linha(), q = f - t.pousa; if (q < 0) return [1 / 1.1, 1.1]; const s = 1 + mola(q, -.22, .9, 5); return [1 / Math.sqrt(s), s]; };   // squash ao bater no chão
const telaDe = f => { let k = -1; PL.planos.forEach((p, i) => { if (p.tela && CUT(i) <= f) k = i; }); if (k < 0) return null;
  const p = PL.planos[k], fim = k + 1 < PL.planos.length ? CUT(k + 1) : CUT(k) + 90, u = sm((f - CUT(k) - 6) / Math.max(1, fim - CUT(k) - 10));
  return [p.tela[0], lerp(p.tela[1], p.tela[2], u)]; };

let CUR = 0, TREME = 0, CAM_POS = V(0, 1.6, 3);
const semCabeca = v => { B.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const cabeca = () => wp(B.Bip01_Head);
const mundo = f => { const t = linha(); FR = f; luz(); ESCONDE.forEach(o => { o.visible = false; }); dust.visible = false; shards.forEach(s => { s.m.visible = false; });
  const ty = telaoY(f), te = telaoEsc(f); TELAO.visible = f >= t.desce; TELAO.position.y = ty; TELAO.scale.set(te[0], te[1], te[0]); TELAO.updateMatrixWorld(true);
  const [px, pz] = posS(f), cs = corpoS(f); S.g.scale.set(cs.sx, cs.sy, cs.sx);
  const u = TROCA(f); briga(u >= 0 ? (f < t.troca2 ? u >= .5 : u < .5) : f >= t.troca1 && f < t.troca2);
  pose(S, { x: px, z: pz, ry: ryS(f), clip: clipS(f) }); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
  B.Bip01_Head.scale.setScalar(cabecaK(f)); const mk = maoK(f), hi = wp(B.Bip01_R_Hand).y > wp(B.Bip01_L_Hand).y ? 'R' : 'L';
  B.Bip01_R_Hand.scale.setScalar(hi === 'R' ? mk : 1); B.Bip01_L_Hand.scale.setScalar(hi === 'L' ? mk : 1);
  PZ.apoiar(S, 0); S.g.position.y += cs.dy;
  const m = NA_MAO(f); Object.entries(OBJ).forEach(([k, o]) => { o.visible = !!m[k]; });
  // rosto
  const ft = PL.planos[CUR].fala, raiva = f >= t.f20 && f < t.f21 ? sm((f - t.f20) / 6) : 0;
  pintaRosto({ boca: clamp(volume(f) * 1.2) * (.35 + .65 * Math.abs(Math.sin(f * .48))),   // sílabas: abre e fecha ~4,5 vezes/s
    olho: raiva ? .35 : (f >= t.f02 && f < t.f03 ? 0 : piscar(f)),
    sob: (f >= t.f02 && f < t.f03) || (f >= t.f09 && f < t.f09 + 30) ? 1 : (ft === 'f12' ? .5 : ft === 'f08' || ft === 'f15' ? .6 * (.5 + .5 * Math.sin(f * .2)) : 0), raiva, vermelho: raiva });
  // zumbi
  const z = zumbi(f); if (z) { ZB.g.scale.set(1 / Math.sqrt(z[4]), z[4], 1 / Math.sqrt(z[4])); pose(ZB, { x: z[0], z: z[1], ry: z[2], clip: z[3] }); PZ.apoiar(ZB, 0); ZB.g.visible = true; } else ZB.g.visible = false;
  const estr = f >= t.contato + 6 && f < t.levanta + 8, zc = z ? wp(ZB.pz.bones.Bip01_Head) : V(0, 0, 0);
  ESTRELAS.forEach((s, i) => { s.visible = estr; if (estr) { const a = f * .25 + i * 2.094; s.position.set(zc.x + Math.cos(a) * .3, zc.y + .22 + Math.sin(f * .3 + i) * .04, zc.z + Math.sin(a) * .3); } });
  // telão
  const tl = telaDe(f), al = alcance(f), toque = al.w > .6 && al.mao === 'perto' ? (() => { const l = TELAO.worldToLocal(al.alvo.clone()); return [l.x / (TW / 2), (l.y - TH / 2 - .19) / (TH / 2), al.w]; })() : null;
  if (tl) desenhaTela(tl[0], tl[1], toque); else if (f >= t.desce) desenhaTela('home', 0, toque);
  LUZ_TELA.position.set(TX + .5, 1.7 + ty, TZ + 1.2); LUZ_TELA.intensity = TELAO.visible ? 4.2 : 0;
  // efeitos
  if (f >= t.pousa) puff(TX, .05, TZ + .2, f - t.pousa, { n: 10, seed: 3, life: 34, spread: 1.4, rise: .35, size: .55, color: '#5d5c62', op: .45 });
  SAQUES().forEach((a, i) => { const ob = i < 2 ? B.Bip01_R_Hand : B.Bip01_L_Hand, p = wp(ob); puff(p.x, p.y - .1, p.z, f - a, { n: 7, seed: 11 + i * 5, life: 18, spread: .35, rise: .25, size: .22, color: '#e8e6df', op: .7 }); });
  for (const a of [t.troca1, t.troca2]) puff(px, .9, pz, f - a - 5, { n: 10, seed: 23, life: 24, spread: .7, rise: .8, size: .4, color: '#e8e6df', op: .6 });
  if (f >= t.f20 + 8 && f < t.f21) { const h = cabeca(); for (let k = 0; k < 3; k++) puff(h.x + (k - 1) * .12, h.y + .15, h.z, (f - t.f20 - 8) % 22 - k * 7, { n: 3, seed: 40 + k, life: 20, spread: .12, rise: .6, size: .16, color: '#f2f2f2', op: .7 }); }
  if (f >= t.contato) hitFx(ZX1 - .1, 1.5, .2, f - t.contato, 0);                            // PÃ! (frigideira)
  if (f >= t.f13 + 38) hitFx(px - .2, 1.5, .5, f - t.f13 - 38, 1);                         // 👊 Brabo
  sun.position.set(SX + 3, 6, 6); sun.target.position.set(SX - .3, 0, -.4); sun.target.updateMatrixWorld();
  TREME = f >= t.contato && f < t.contato + 14 ? .025 * (1 - (f - t.contato) / 14) : f >= t.pousa && f < t.pousa + 12 ? .03 * (1 - (f - t.pousa) / 12) :
    f >= t.lente + 6 && f < t.lente + 16 ? .02 : 0;
  const foco = PL.planos[CUR].foco;
  if (foco === 'telao') return { x: TX, z: TZ };
  if (foco === 'meio') return { x: (px + TX) / 2, z: (pz + TZ) / 2 };
  if (foco === 'zumbi') return { x: (px + ZX1) / 2, z: .05 };
  return { x: px, z: pz }; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
const olhar = (olho, alvo, f, fov = 50, a = 0, giro = 0) => { const o = olho.clone().add(mao(f, a));
  if (TREME) o.add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME));
  livre(o, alvo, fov); if (giro) camP.rotateZ(giro); CAM_POS.copy(o); };
const PRETO = document.getElementById('preto');
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, ry: 0, treme: () => {}, zumbi: f => { const z = zumbi(f); return z ? { x: z[0], z: z[1] } : { x: ZX1, z: .12 }; } });
const TAKES = takesDoPlano(PL, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { CUR = i; PRETO.style.opacity = 0; const cg = PL.planos[i].congela;
  if (cg != null) { const l2 = Math.min(lf, Math.round(cg * 30)); fn(l2, f - lf + l2, len, c); } else fn(lf, f, len, c); }));
