// ESPECIAL "Tem um lugar pra isso" (15/12) — o sobrevivente do canal fala com quem assiste, num espaço vazio, ao lado de um telão 3D com as
// telas reais do site rolando (projeto/assets/site, de ferramentas/destaques/site.mjs --longa). Humor: corte seco, soco de zoom, congela-quadro
// e um zumbi de piada (entra, leva empurrão, levanta e vira "amigo"). Ok do Jose (15/12): telão 3D, vazio, voz Jhony Tygas, zumbi de piada.
// Tudo do jogo e do catálogo: PZ.SOBREVIVENTE (sem mochila), zumbi do jogo, clipes do jogo (s_idle, s_thumbsup, s_holding, s_shove, s_read,
// s_painhead, s_stretch, s_making, s_lookleft, s_lookup; z_walk, z_idle, z_shovefall, z_getup), objetos do jogo na mão (walkietalkieusarmy,
// clipboard, pencil). Planos, câmeras, falas e o que o telão mostra: epsite.plano.json. Mundo = UMA linha do tempo contínua (mundo(f)).
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff, hitFx, dust, shards } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const PL = window.PLANO, TEL = PL.telao;
const IDX = id => PL.planos.findIndex(p => p.fala === id);
const CUT = i => window.__CUTS[i];

// ---------- espaço vazio: some o cenário padrão do motor (rua, casas, postes); fica só o chão escuro, a luz e quem atua ----------
const NOSSO = new Set();
const ESCONDE = []; scene.children.forEach(o => { if (o === S.g || Z.some(z => z.g === o) || o.isLight || o === sun.target) return; if (o.visible) ESCONDE.push(o); });
scene.traverse(o => { if (o.isPointLight) o.userData.foraSite = true; });
const FUNDO = '#0b0b0e';
const CHAO = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
  g.addColorStop(0, '#34343a'); g.addColorStop(.35, '#1d1d22'); g.addColorStop(1, FUNDO); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const piso = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshLambertMaterial({ map: CHAO })); piso.rotation.x = -Math.PI / 2; piso.position.set(0, .002, -.6); piso.receiveShadow = true; scene.add(piso); NOSSO.add(piso);
const NEVOA = new THREE.Fog(FUNDO, 9, 24);
// luz: key quente da frente-direita (rosto), contra vermelha do canal atrás (recorte), luz fria do telão (o site ilumina ele)
const CONTRA = new THREE.PointLight('#c8102e', 7, 7, 1.6); CONTRA.position.set(1.4, 2.4, -2.4); scene.add(CONTRA);
const LUZ_TELA = new THREE.PointLight('#9cbcff', 0, 5, 1.4); scene.add(LUZ_TELA);
const luz = () => { scene.background.set(FUNDO); scene.fog = NEVOA; hemi.color.set('#8a90a8'); hemi.groundColor.set('#1a1a1e'); hemi.intensity = .75;
  sun.color.set('#ffd7b0'); sun.intensity = 2.6; scene.traverse(o => { if (o.userData.foraSite) o.intensity = 0; }); };

// ---------- quem atua ----------
const SX = .4;                                   // ele, de frente para a câmera (+z); o telão fica atrás, à esquerda dele (-x)
const [TX, TZ] = TEL.pos, TW = TEL.largura, TH = TW * 1688 / 780;
const ZB = Z[3];                                  // o zumbi da piada (zumbi.03)
[S, ZB].forEach(h => h.g.traverse(m => { if (m.isMesh) { m.castShadow = true; } }));

// objetos do jogo na mão (catálogo: objeto.walkietalkieusarmy, objeto.clipboard, objeto.pencil), presos ao osso da mão (relação Prop × mão do jogo)
for (const lote of ['Communications', 'Household', 'HouseholdWeapon']) await PZ.addModelos((await import('./assets/pz/itens/' + lote + '.js')).default);
const MAO_S = S.pz.bones.Bip01_Prop1.getWorldScale(new THREE.Vector3()).x;
const PEGA = { Bip01_R_Hand: [[.079, -.014, .019], [.045, -.113, -.039, .992]], Bip01_L_Hand: [[.079, .016, .024], [.998, .041, -.048, .01]] };
const naMao = (mao, nome, giro = [0, 0, 0], k = 1) => { const m = PZ.itemModel(nome, nome, k); m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3()); m.position.sub(c);
  const r = new THREE.Group(); r.add(m); r.rotation.set(...giro); const g = new THREE.Group(); g.add(r); g.scale.setScalar(1 / MAO_S);
  const [t, q] = PEGA[mao], d = new THREE.Group(); d.position.set(...t); d.quaternion.set(...q).normalize(); S.pz.bones[mao].add(d); d.add(g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.visible = false; return g; };
const RADIO = naMao('Bip01_L_Hand', 'walkietalkieusarmy', [0, 0, Math.PI / 2]);
const PRANCHETA = naMao('Bip01_L_Hand', 'clipboard', [Math.PI / 2, 0, 0]);
const LAPIS = naMao('Bip01_R_Hand', 'pencil', [0, 0, Math.PI / 2]);
const OBJ = { radio: RADIO, prancheta: PRANCHETA, lapis: LAPIS };
const NA_MAO = { f05: ['radio'], f06: ['radio'], f07: ['radio'], f08: ['radio'], f10: ['prancheta'], f11: ['prancheta'], f18: ['prancheta', 'lapis'], f22: ['radio'] };

// ---------- telão: celular gigante em pé no chão, com a tela do site (cabeçalho e menu fixos, conteúdo rolando) ----------
const carrega = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { console.warn('telão: sem', src); res(null); }; im.src = src; });
const NOMES = [...new Set(PL.planos.filter(p => p.tela).map(p => p.tela[0]))];
const IM = {}; await Promise.all(NOMES.map(async n => { IM[n] = { longa: await carrega(`assets/site/${n}.jpg`), tela: await carrega(`assets/site/${n}-tela.jpg`) }; }));
const TC = document.createElement('canvas'); TC.width = 780; TC.height = 1688; const TX2 = TC.getContext('2d');
const TEX = new THREE.CanvasTexture(TC); TEX.colorSpace = THREE.SRGBColorSpace; TEX.anisotropy = 8;
const CAB = 118, MENU = 112;   // altura do cabeçalho e do menu de baixo do site no celular (px da tela de 780)
const desenhaTela = (nome, y) => { const I = IM[nome]; if (!I || !I.longa) return; const yy = clamp(y, 0, Math.max(0, I.longa.height - 1688));
  TX2.fillStyle = '#111'; TX2.fillRect(0, 0, 780, 1688); TX2.drawImage(I.longa, 0, yy, 780, Math.min(1688, I.longa.height - yy), 0, 0, 780, Math.min(1688, I.longa.height - yy));
  if (I.tela) { TX2.drawImage(I.tela, 0, 0, 780, CAB, 0, 0, 780, CAB); TX2.drawImage(I.tela, 0, 1688 - MENU, 780, MENU, 0, 1688 - MENU, 780, MENU); }
  TEX.needsUpdate = true; };
const TELAO = new THREE.Group(); scene.add(TELAO); NOSSO.add(TELAO);
{ const borda = .07, corpo = new THREE.Mesh(new THREE.BoxGeometry(TW + borda * 2, TH + borda * 2, .09), new THREE.MeshLambertMaterial({ color: '#141416' }));
  corpo.position.y = TH / 2 + borda + .12; corpo.castShadow = true; TELAO.add(corpo);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: TEX, toneMapped: false, fog: false }));
  tela.position.set(0, corpo.position.y, .047); TELAO.add(tela);
  const pe = new THREE.Mesh(new THREE.BoxGeometry(.9, .12, .55), new THREE.MeshLambertMaterial({ color: '#1b1b1e' })); pe.position.y = .06; pe.castShadow = pe.receiveShadow = true; TELAO.add(pe); }
TELAO.position.set(TX, 0, TZ); TELAO.rotation.y = .32;   // virado um pouco para a câmera e para ele

// ---------- linha do tempo (quadros globais a 30 fps; cortes de window.__CUTS) ----------
const T = {}; const linha = () => { if (T.ok) return T; PL.planos.forEach((p, i) => { T[p.fala] = CUT(i); }); T.ok = true;
  T.desce = T[TEL.desce] + 6; T.pousa = T.desce + 16;                 // o telão cai do alto e bate no chão
  T.zEntra = T.f08 + 4; T.zPara = T.zEntra + 56; T.zPose = T.zPara + 4; // o zumbi entra andando e "posa" do lado dele
  T.vira = T.f09 + 2; T.empurra = T.f09 + 9; T.contato = T.empurra + 12; // vira para o zumbi, empurra; contato do empurrão
  T.volta = T.f10; T.levanta = T.f15 + 6; return T; };
const ZCLIP = { walk: PZ.clipLen('z_walk'), fall: PZ.clipLen('z_shovefall'), up: PZ.clipLen('z_getup') };
// trechos dele: [início, quadros de mistura, f => clipe]; a entrada de cada um se mistura com o anterior (sem salto de pose)
const um = (nome, ini, vel = 1) => f => { const n = PZ.clipLen(nome), q = (f - ini) * vel; return q < n - 1 ? [nome, q, false] : ['s_idle', q - n, true]; };
const sempre = (nome, ini, vel = 1) => f => [nome, (f - ini) * vel, true];
// rádio na boca: s_smoke leva a mão esquerda à boca (quadros 12–36 com a mão a 24 cm da cabeça); segura ali enquanto fala
const boca = ini => f => { const q = (f - ini) * 1.2; return ['s_smoke', q < 18 ? q : 18 + ((q - 18) % 24) * .5, false]; };
const TRECHOS = () => { const t = linha(); return [
  [0, 0, sempre('s_idle', 0)],
  [t.f03, 6, um('s_thumbsup', t.f03 - 4, 1.15)],
  [t.f04, 8, um('s_lookleft', t.f04, .9)],
  [t.f05, 8, boca(t.f05)],
  [t.vira, 6, sempre('s_idle', t.vira)],
  [t.empurra, 5, um('s_shove', t.empurra)],
  [t.f10, 10, sempre('s_read', t.f10)],
  [t.f12, 6, um('s_painhead', t.f12, 1.1)],
  [t.f13, 5, um('s_thumbsup', t.f13 - 6, 1.25)],
  [t.f14, 8, um('s_lookleft', t.f14, .9)],
  [t.f15, 8, sempre('s_idle', t.f15)],
  [t.f16, 6, um('s_stretch', t.f16, 1.2)],
  [t.f18, 8, sempre('s_making', t.f18)],
  [t.f19, 6, um('s_lookup', t.f19, 1)],
  [t.f21, 8, um('s_lookleft', t.f21, .9)],
  [t.f22, 8, boca(t.f22)],
  [t.f23, 8, sempre('s_idle', t.f23)],
  [t.f24 + 30, 6, um('s_thumbsup', t.f24 + 26, 1.1)]]; };
const clipS = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = L[k][2](f), b = L[k][1]; if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b)]; } return c; };
// rumo dele: de frente (0); vira para o zumbi (+x = π/2) no empurrão e volta para a câmera (giro, sem salto)
const ryS = f => { const t = linha(); return Math.PI / 2 * (sm((f - t.vira) / 7) - sm((f - t.volta) / 8)); };
// zumbi: [x, z, ry, clipe]
const ZX0 = 3.6, ZX1 = SX + .95;
const zumbi = f => { const t = linha();
  if (f < t.zEntra) return null;
  if (f < t.zPara) { const u = (f - t.zEntra) / (t.zPara - t.zEntra); return [lerp(ZX0, ZX1, u), .12, -Math.PI / 2, ['z_walk', (f - t.zEntra) * .95, true]]; }
  const ryPose = -Math.PI / 2 * (1 - sm((f - t.zPose) / 10));            // vira para a câmera e "posa"
  if (f < t.contato) return [ZX1, .12, f < t.vira ? ryPose : lerp(ryPose, -Math.PI / 2, sm((f - t.vira) / 8)), ['z_idle', f - t.zPara, true]];
  if (f < t.levanta) return [ZX1, .12, -Math.PI / 2, ['z_shovefall', Math.min(f - t.contato, ZCLIP.fall - 1), false]];
  const l = f - t.levanta; if (l < ZCLIP.up - 1) return [ZX1, .12, -Math.PI / 2, ['z_getup', l, false]];
  return [ZX1, .12, -Math.PI / 2 * (1 - sm((l - ZCLIP.up) / 14)), ['z_idle', l, true]]; };
// telão: onde está (cai do alto no plano do f03) e o que mostra (a última tela pedida pelos planos)
const telaoY = f => { const t = linha(); if (f < t.desce) return 9; const u = (f - t.desce) / (t.pousa - t.desce);
  if (u < 1) return 9 * (1 - u * u); const q = f - t.pousa; return Math.abs(Math.sin(q * .5)) * .1 * Math.exp(-q / 5); };
const telaDe = f => { let k = -1; PL.planos.forEach((p, i) => { if (p.tela && CUT(i) <= f) k = i; }); if (k < 0) return null;
  const p = PL.planos[k], fim = k + 1 < PL.planos.length ? CUT(k + 1) : CUT(k) + 90, u = sm((f - CUT(k) - 6) / Math.max(1, fim - CUT(k) - 10));
  return [p.tela[0], lerp(p.tela[1], p.tela[2], u)]; };

let CUR = 0, TREME = 0;
const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
const mundo = f => { const t = linha(); luz(); ESCONDE.forEach(o => { o.visible = false; }); dust.visible = false; shards.forEach(s => { s.m.visible = false; });
  pose(S, { x: SX, z: 0, ry: ryS(f), clip: clipS(f) }); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; PZ.apoiar(S, 0); semCabeca(false);
  const fala = PL.planos[CUR].fala; Object.entries(OBJ).forEach(([k, o]) => { o.visible = (NA_MAO[fala] || []).includes(k); });
  const z = zumbi(f); if (z) { pose(ZB, { x: z[0], z: z[1], ry: z[2], clip: z[3] }); PZ.apoiar(ZB, 0); ZB.g.visible = true; } else ZB.g.visible = false;
  const ty = telaoY(f); TELAO.visible = f >= t.desce; TELAO.position.y = ty; const tl = telaDe(f); if (tl) desenhaTela(...tl);
  else if (f >= t.desce) desenhaTela('home', 0);
  LUZ_TELA.position.set(TX + .5, 1.7 + ty, TZ + 1.2); LUZ_TELA.intensity = TELAO.visible ? 4.2 : 0;
  if (f >= t.pousa) puff(TX, .05, TZ + .2, f - t.pousa, { n: 10, seed: 3, life: 34, spread: 1.4, rise: .35, size: .55, color: '#5d5c62', op: .45 });
  if (f >= t.f13 + 12) hitFx(SX + .25, 1.65, .45, f - t.f13 - 12, 0);                       // 👊 Brabo: estrela de impacto no joinha
  sun.position.set(SX + 3, 6, 6); sun.target.position.set(SX - .3, 0, -.4); sun.target.updateMatrixWorld();
  TREME = f >= t.contato && f < t.contato + 14 ? .02 * (1 - (f - t.contato) / 14) : 0;
  const foco = PL.planos[CUR].foco;
  if (foco === 'telao') return { x: TX, z: TZ };
  if (foco === 'meio') return { x: (SX + TX) / 2, z: TZ / 2 };
  if (foco === 'zumbi') return { x: (SX + ZX1) / 2, z: .05 };
  return { x: SX, z: 0 }; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a));
  if (TREME) o.add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME));
  livre(o, alvo, fov); };
const PRETO = document.getElementById('preto');
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, ry: 0, treme: () => {}, zumbi: f => { const z = zumbi(f); return z ? { x: z[0], z: z[1] } : { x: ZX1, z: .12 }; } });
const TAKES = takesDoPlano(PL, CAM, { preto: v => { PRETO.style.opacity = v; } });
// congela-quadro (planos com "congela": s): a imagem para depois desse tempo (piada)
run(TAKES.map((fn, i) => (lf, f, len, c) => { CUR = i; PRETO.style.opacity = 0; const cg = PL.planos[i].congela;
  if (cg != null) { const l2 = Math.min(lf, Math.round(cg * 30)); fn(l2, f - lf + l2, len, c); } else fn(lf, f, len, c); }));
