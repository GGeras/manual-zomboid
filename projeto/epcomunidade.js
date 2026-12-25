// ESPECIAL "Ninguém viu você morrer" (18/12, roteiros/curta-comunidade.md): o sobrevivente do canal convida a postar na Comunidade do site,
// no ferro-velho do fim da tarde (o mesmo do curta-site: epsite.cenario.js), com o telão do site (cinema/telao.js) e o zumbi "amigo".
// Só o MUNDO (skill cinema-3d): quem atua, o que segura, o zumbi e os efeitos saem do plano (epcomunidade.plano.json: "atuacao", "telao",
// "efeitos"); ajuste = trocar um número no plano. Tudo do jogo e do catálogo: PZ.SOBREVIVENTE (sem mochila), zumbi.03, clipes e emotes do jogo,
// prancheta (clipboard) e sino (bell) do jogo. Tela quebrada no "deslike": cinema/toon.js.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, sun, puff, hitFx, dust, shards } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { criarTelaQuebrada } from './cinema/toon.js';
import { criarTelao } from './cinema/telao.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const mola = (q, a, w = .55, d = 7) => q < 0 ? 0 : a * Math.cos(q * w) * Math.exp(-q / d);
const PL = window.PLANO, AT = PL.atuacao, TEL = PL.telao, EF = AT.efeitos, F = 30;   // quadros a 30/s (ep-core)
const q = s => Math.round(s * F);                                                     // segundos do vídeo → quadro

// ---------- cenário: some o cenário padrão do motor; o ferro-velho anda por baixo de quem atua ("cen" de cada plano) ----------
const ESCONDE = []; scene.children.forEach(o => { if (o === S.g || Z.some(z => z.g === o) || o.isLight || o === sun.target) return; if (o.visible) ESCONDE.push(o); });
scene.traverse(o => { if (o.isPointLight) o.userData.foraSite = true; });
const LUGAR = await (await import('./epsite.cenario.js')).montarCenario(PL.luz);
const CENS = PL.planos.reduce((l, p) => [...l, p.cen || l[l.length - 1]], []);
const camsDe = p => p.olho ? [p.olho, p.olho2 || p.olho] : [].concat(p.dist).map(d => [.4 + (p.lado || 0), p.altura ?? 1.4, d]);
let CUR = 0, TREME = 0;
const luz = () => { LUGAR.luz(CENS[CUR], PL.planos[CUR].luz); LUGAR.poe(CENS[CUR], camsDe(PL.planos[CUR])); scene.traverse(o => { if (o.userData.foraSite) o.intensity = 0; }); };

// ---------- quem atua ----------
const SX = .4, B = S.pz.bones, ZB = Z[3];   // zumbi.03
[S, ZB].forEach(h => h.g.traverse(m => { if (m.isMesh) m.castShadow = true; }));
const CLIPS = [...new Set(AT.clipes.map(c => c[1]))].filter(n => /^s_emote/.test(n));
for (const n of CLIPS) await PZ.addClips(n);
// objetos do jogo na mão (relação Prop × mão do jogo, a mesma do curta-site)
await PZ.addModelos((await import('./assets/pz/itens/Household.js')).default);
const MAO_S = B.Bip01_Prop1.getWorldScale(new THREE.Vector3()).x;
const PEGA = { R: [[.079, -.014, .019], [.045, -.113, -.039, .992]], L: [[.079, .016, .024], [.998, .041, -.048, .01]] };
const naMao = (L, m, giro = [0, 0, 0], desloca = [0, 0, 0]) => { m.updateMatrixWorld(true);
  const c = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()); m.position.sub(c).add(V(...desloca));
  const r = new THREE.Group(); r.add(m); r.rotation.set(...giro); const g = new THREE.Group(); g.add(r); g.scale.setScalar(1 / MAO_S);
  const [t, qq] = PEGA[L], d = new THREE.Group(); d.position.set(...t); d.quaternion.set(...qq).normalize(); B[`Bip01_${L}_Hand`].add(d); d.add(g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.visible = false; return g; };
const OBJ = { clipboard: naMao('L', PZ.itemModel('clipboard', 'clipboard'), [Math.PI / 2, 0, 0]),
  bell: naMao('L', PZ.itemModel('bell', 'bell'), [0, 0, -Math.PI / 2], [0, .03, 0]) };
window.__OBJ = OBJ;   // inspeção no navegador (tamanho e lugar do item na mão)

// clipes: [t, clipe, repete?, mistura]; o que não repete volta sozinho ao s_idle (8 quadros)
const SEG = AT.clipes.map(([t, n, rep, b]) => ({ a: q(t), n, rep, b }));
const clipEm = (s, f) => { const x = f - s.a; if (s.rep) return [s.n, x, true]; const n = PZ.clipLen(s.n) - 1;
  return x < n ? [s.n, x, false] : ['s_idle', x - n, true, null, [s.n, n, false, 1 - sm((x - n) / 8)]]; };
const clipS = f => { let k = 0; SEG.forEach((s, i) => { if (f >= s.a) k = i; }); const s = SEG[k], c = clipEm(s, f);
  if (k > 0 && s.b && f - s.a < s.b) { const p = clipEm(SEG[k - 1], f); c[3] = null; c[4] = [p[0], p[1], p[2], 1 - sm((f - s.a) / s.b)]; } return c; };

// zumbi: pontos [t, x, z, ry, clipe]; anda entre dois pontos quando a posição muda
const ZP = AT.zumbi.pontos.map(([t, x, z, ry, c]) => ({ f: q(t), x, z, ry, c }));
const zumbi = f => { if (f < ZP[0].f) return null; let k = 0; ZP.forEach((p, i) => { if (f >= p.f) k = i; }); const a = ZP[k], b = ZP[k + 1];
  if (!b) return [a.x, a.z, a.ry, [a.c, f - a.f, true]];
  const u = (f - a.f) / (b.f - a.f), anda = Math.hypot(b.x - a.x, b.z - a.z) > .01;
  return anda ? [lerp(a.x, b.x, u), lerp(a.z, b.z, u), a.ry, ['z_walk', f - a.f, true]] : [a.x, a.z, lerp(a.ry, b.ry, sm(u * 3)), [a.c, f - a.f, true]]; };

// ---------- telão ----------
const TELAS = [...new Set(PL.planos.filter(p => p.tela).map(p => p.tela[0]))];
const T = await criarTelao({ telas: TELAS, largura: TEL.largura }); scene.add(T.grupo); scene.add(T.luz);
const [TX, TZ] = TEL.pos; T.grupo.position.set(TX, 0, TZ); T.grupo.rotation.y = TEL.giro;
const DESCE = q(TEL.desce), POUSA = q(TEL.pousa);
const telaoY = f => { if (f < DESCE) return 9; const u = (f - DESCE) / (POUSA - DESCE); if (u < 1) return 9 * (1 - u * u); const x = f - POUSA; return Math.abs(Math.sin(x * .5)) * .1 * Math.exp(-x / 5); };
const telaoEsc = f => { const x = f - POUSA; if (x < 0) return [1 / 1.1, 1.1]; const s = 1 + mola(x, -.22, .9, 5); return [1 / Math.sqrt(s), s]; };   // achata ao bater no chão
const CUT = i => window.__CUTS[i];
const telaDe = f => { let k = -1; PL.planos.forEach((p, i) => { if (p.tela && CUT(i) <= f) k = i; }); if (k < 0) return null;
  const p = PL.planos[k], fim = k + 1 < PL.planos.length ? CUT(k + 1) : CUT(k) + 90, u = sm((f - CUT(k) - 6) / Math.max(1, fim - CUT(k) - 10));
  return [p.tela[0], lerp(p.tela[1], p.tela[2], u), p.realce ? [...p.realce, sm((f - CUT(k) - 8) / 6)] : null]; };

// ---------- efeitos ----------
const TRINCA = criarTelaQuebrada({ impacto: [.5, .55], volta: 22 }); scene.add(TRINCA.malha);   // "deslike": o vídeo quebra e volta
const QUEBRA = q(EF.quebra);
const sinoGiro = f => { let g = 0; for (const t of EF.sino) g += mola(f - q(t), .7, 1.6, 4); return g; };   // o sino balança em cada toque

const wp = b => b.getWorldPosition(new THREE.Vector3());
const cabeca = () => wp(B.Bip01_Head);
const semCabeca = v => { B.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const foco = (f, px, pz) => { const p = PL.planos[CUR].foco, z = zumbi(f);
  if (p === 'telao') return { x: TX, z: TZ }; if (p === 'meio') return { x: (px + TX) / 2, z: (pz + TZ) / 2 };
  if (p === 'zumbi') return { x: (px + (z ? z[0] : px)) / 2, z: (pz + (z ? z[1] : pz)) / 2 }; return { x: px, z: pz }; };

const mundo = f => { luz(); ESCONDE.forEach(o => { o.visible = false; }); dust.visible = false; shards.forEach(s => { s.m.visible = false; });
  const te = telaoEsc(f), ty = telaoY(f); T.grupo.visible = f >= DESCE; T.grupo.position.y = ty; T.grupo.scale.set(te[0], te[1], te[0]); T.grupo.updateMatrixWorld(true);
  const tl = telaDe(f); if (tl) T.desenha(tl[0], tl[1], tl[2]);
  T.luz.position.set(TX + .5, 1.7 + ty, TZ + 1.2); T.luz.intensity = T.grupo.visible ? LUGAR.telao() : 0;
  if (f >= POUSA) puff(TX, .05, TZ + .2, f - POUSA, { n: 10, seed: 3, life: 34, spread: 1.4, rise: .35, size: .55, color: '#7a6a5c', op: .45 });   // poeira do pátio
  // zumbi
  const z = zumbi(f); ZB.g.visible = !!z; if (z) { pose(ZB, { x: z[0], z: z[1], ry: z[2], clip: z[3] }); PZ.apoiar(ZB, 0); }
  // personagem
  pose(S, { x: SX, z: 0, ry: 0, clip: clipS(f) }); S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false;
  PZ.apoiar(S, 0); S.g.position.y -= .012;
  for (const [nome, , de, ate] of AT.mao) OBJ[nome].visible = f >= q(de) && f < q(ate);
  OBJ.bell.rotation.z = sinoGiro(f);
  for (const t of EF.brabo) hitFx(SX - .2, 1.5, .5, f - q(t), 1);                                   // 👊 Brabo
  sun.position.set(SX + 3, 6, 6); sun.target.position.set(SX - .3, 0, -.4); LUGAR.sol(); sun.target.updateMatrixWorld();
  TREME = f >= POUSA && f < POUSA + 12 ? .03 * (1 - (f - POUSA) / 12) : f >= QUEBRA && f < QUEBRA + 8 ? .025 : 0;
  return foco(f, SX, 0); };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
const olhar = (olho, alvo, f, fov = 50, a = 0, giro = 0) => { const o = olho.clone().add(mao(f, a));
  if (TREME) o.add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME));
  livre(o, alvo, fov); if (giro) camP.rotateZ(giro); LUGAR.camera(); TRINCA.update(f - QUEBRA <= 26 ? f - QUEBRA : -1); };   // volta inteira (sem as linhas presas que o toon deixa até o fim)
const PRETO = document.getElementById('preto');
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, ry: 0, treme: () => {}, zumbi: f => { const z = zumbi(f); return z ? { x: z[0], z: z[1] } : { x: 1.35, z: .12 }; } });
const TAKES = takesDoPlano(PL, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { CUR = i; PRETO.style.opacity = 0; fn(lf, f, len, c); }));
