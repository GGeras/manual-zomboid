// CURTA "CÂMBIO" (19/12, roteiros/curta-radio.md): a Comunidade do site como o rádio dos sobreviventes. Noite, 3 lugares, 3 pessoas:
// o NOVATO cercado na casa (cenarios.casaDentro; zumbis batendo nas tábuas da janela N), o FERREIRO na forja (cenarios.oficinaMetal) e o
// CAÇADOR na fogueira da mata (cenarios.floresta + fogueira do jogo camping_01_4). Cada um fala num walkie-talkie do jogo (Communications).
// Só o MUNDO (skill cinema-3d): os tempos, câmeras e quem atua em cada plano saem de epradio.plano.json ("lugar", "olho", "alvo", "atores").
// Luz: mapa de luz do jogo (luzmapa.js) por lugar, com vela, fogo da forja e fogueira (luz.js). Roupas do jogo (extra/zumbis.js vestidoCom).
import { THREE, PZ, pose, Z, U, livre, camP, scene, sun, dust, shards, puff, sparks } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, oficinaMetal, floresta, pecaDoJogo, solto } from './cenarios.js';
import { modoFP, fpCamera } from './tiles.js';
import { luzMapa } from './luzmapa.js';
import { luz } from './luz.js';
import { vestidoCom } from './extra/zumbis.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const PL = window.PLANO, F = 30, q = s => Math.round(s * F);

// ---------- lugares (longe um do outro; só o do plano aparece) ----------
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
modoFP(true);   // câmera livre: árvores e mato do jogo em pé, girando para a lente
const CASA = casaDentro(0, 0), FORJA = oficinaMetal(300, 0), RODA = [];
for (let a = 0; a < 6.28; a += .5) for (let r = 0; r < 3.2; r += .8) RODA.push([Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)]);
const MATA = floresta(600, 0, { livre: RODA });
const FOGO = pecaDoJogo(MATA.C, 'fogueira', 0, 0);
const LUG = { casa: CASA.C, forja: FORJA.C, mata: MATA.C };
const K = (l, i, j) => { const p = LUG[l].at(i, j); return { x: p.x, z: p.z }; };

// ---------- luz de cada lugar ----------
const LM = { casa: luzMapa(CASA.C, { i0: -4, j0: -4, i1: 12, j1: 12, ambiente: 'noite' }), forja: luzMapa(FORJA.C, { i0: -4, j0: -3, i1: 16, j1: 10, ambiente: 'noite' }),
  mata: luzMapa(MATA.C, { i0: -10, j0: -10, i1: 10, j1: 10, ambiente: 'noite' }) };
const L = PL.luzes;
const FONTES = { casa: [[luz('Base.CandleLit', { mapa: LM.casa, raio: L.vela[2], forca: L.vela[3] }), L.vela]], forja: [[luz('fogo', { mapa: LM.forja, raio: L.forja[2], forca: L.forja[3] }), L.forja], [luz('Base.Lantern_HurricaneLit', { mapa: LM.forja }), L.lampiao]],
  mata: [[luz('fogueira', { mapa: LM.mata, raio: L.fogueira[2] }), L.fogueira]] };

// luar: entra pelas frestas da janela tapada (N). Grade: fonte fria fraca logo dentro da janela; modelos: luz direcional azul de cima/trás
const LUA = { cor: [.32, .42, .95], raio: L.lua[2], brilho: L.lua[3], curva: 1.3, x: 0, z: 0, k: 1, ang: 0, cone: 0 }; LM.casa.add(LUA);
const LUAR = new THREE.DirectionalLight('#7d9bff', 0); scene.add(LUAR); scene.add(LUAR.target);
// vela: na grade só um clarão fraco (a parede lê a luz do ladrilho inteiro e ficaria clara); o calor no rosto vem de uma luz pontual só nos modelos
Object.assign(FONTES.casa[0][0], { brilho: L.vela[3], curva: 2.5 }); FONTES.forja[1][0].brilho = L.lampiao[2];
const VELAL = new THREE.PointLight('#ff9a40', 0, 2.6, 2); scene.add(VELAL);
// ---------- itens do jogo ----------
for (const c of ['Communications', 'LightSource', 'ToolWeapon', 'Camping', 'Cooking', 'Food', 'Bag', 'SportsWeapon', 'Weapon', 'FireSource', 'Avulso']) await PZ.addModelos((await import(`./assets/pz/itens/${c}.js`)).default);
const medida = (g, lado) => { const t = new THREE.Box3().setFromObject(g).getSize(V(0, 0, 0)); g.scale.multiplyScalar(lado / Math.max(t.x, t.y, t.z, .001)); return g; };
const VELA = solto(CASA.C, medida(PZ.itemModel('candleground'), .14), ...L.vela.slice(0, 1), .0, L.vela[1]);
const LAMP = solto(FORJA.C, medida(PZ.itemModel('lantern_hurricane'), .32), L.lampiao[0], .62, L.lampiao[1]);
// identidade de cada lugar: objetos do jogo no tamanho do jogo (props.<lugar> = [[malha, i, j, ry, deita?]])
const itemJogo = n => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94);
for (const [l, lista] of Object.entries(PL.props || {})) for (const [n, i, j, ry, deita] of lista) if (PZ.MODELS.mesh[n]) solto(LUG[l], itemJogo(n), i, 0, j, { ry, deita: !!deita });

// ---------- quem atua: roupas originais do jogo ----------
const ROUPA = PL.atores;
const H = {};
for (const [k, r] of Object.entries(ROUPA)) { H[k] = await vestidoCom(r.roupa, scene, { hair: r.cabelo, hairColor: r.corCabelo, skin: r.pele, tintas: r.tintas || {} });
  H[k].g.traverse(m => { if (m.isMesh) m.castShadow = true; }); H[k].g.visible = false; }
await PZ.addClips('s_idle_usemegaphone', 's_idlehammer_surface', 's_emoteyes', 's_emotewavehi', 's_emoteundecided');
// walkie-talkie do jogo na mão direita (a do megafone no jogo), na mesma relação Prop × mão do curta-site
const PEGA = { R: [[.079, -.014, .019], [.045, -.113, -.039, .992]], L: [[.079, .016, .024], [.998, .041, -.048, .01]] };
const naMao = (h, lado, m, giro, desloca = [0, 0, 0]) => { const B = h.pz.bones, s = B.Bip01_Prop1.getWorldScale(V(0, 0, 0)).x; m.updateMatrixWorld(true);
  const c = new THREE.Box3().setFromObject(m).getCenter(V(0, 0, 0)); m.position.sub(c).add(V(...desloca));
  const r = new THREE.Group(); r.add(m); r.rotation.set(...giro); const g = new THREE.Group(); g.add(r); g.scale.setScalar(1 / s);
  const [t, qq] = PEGA[lado], d = new THREE.Group(); d.position.set(...t); d.quaternion.set(...qq).normalize(); B[`Bip01_${lado}_Hand`].add(d); d.add(g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; };
const RADIO = {}, MART = {};
for (const [k, r] of Object.entries(ROUPA)) RADIO[k] = naMao(H[k], 'R', medida(PZ.itemModel(r.radio), .2), PL.radio.giro, PL.radio.desloca);
MART.b = naMao(H.b, 'R', medida(PZ.itemModel('hammer'), .32), [0, 0, Math.PI / 2]);
// LED do rádio: ponto verde que acende quando a voz daquele rádio está no ar
const LED = {}; for (const k of Object.keys(RADIO)) { const m = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), new THREE.MeshBasicMaterial({ color: '#7dff6a', toneMapped: false }));
  m.position.set(...PL.radio.led); RADIO[k].children[0].add(m); LED[k] = m; }

// ---------- zumbis do lado de fora da janela da casa ----------
await PZ.addClips('z_doorclaw', 'z_door');
const ZJ = PL.zumbis.map((p, n) => ({ h: Z[n], ...p }));

// ---------- tempo: o que cada ator faz ----------
// atuação: atores.<k>.clipes = [[t, clipe, repete?, emCima?]]; emCima = clipe do tronco por cima (sentado falando no rádio)
const SEG = Object.fromEntries(Object.entries(ROUPA).map(([k, r]) => [k, r.clipes.map(([t, n, rep, cima]) => ({ a: q(t), n, rep, cima }))]));
const clipDe = (k, f) => { const L0 = SEG[k]; let i = 0; L0.forEach((s, n) => { if (f >= s.a) i = n; }); const s = L0[i], x = f - s.a;
  const um = (n, x, rep) => rep === 'rev' ? [n, Math.max(0, PZ.clipLen(n) - 1 - x), false] : rep ? [n, x, true] : [n, Math.min(x, PZ.clipLen(n) - 1), false];   // 'rev': tocado ao contrário (sentar → levantar)
  const c = um(s.n, x, s.rep); if (s.cima) c[3] = um(s.cima, x, true);
  if (i > 0 && x < 8) { const p = L0[i - 1], cp = um(p.n, f - p.a, p.rep); c[4] = [cp[0], cp[1], cp[2], 1 - sm(x / 8)]; }   // mistura de 8 quadros entre clipes
  return c; };
const falaNoAr = (k, f) => PL.falas.some(x => f >= q(x.t) && f < q(x.t + x.dur) && (!ROUPA[k].semRadio || x.t < ROUPA[k].semRadio));   // LED acende ao transmitir e ao receber

const CUT = i => window.__CUTS[i];
let CUR = 0;
const wp = (h, b) => h.pz.bones[b].getWorldPosition(V(0, 0, 0));
const mundo = f => { const p = PL.planos[CUR], lug = window.__CAMX?.lugar || p.lugar;   // __CAMX: câmera de teste no navegador
  Object.entries(LUG).forEach(([n, C]) => { if (n === lug) C.show(); });
  dust.visible = false; shards.forEach(s => { s.m.visible = false; });
  // atores do lugar
  for (const [k, r] of Object.entries(ROUPA)) { const h = H[k], on = r.lugar === lug && (!r.sai || f < q(r.sai)); h.g.visible = on; if (!on) continue;
    let [x, z] = [r.pos[0], r.pos[1]]; if (r.anda && f >= q(r.anda[0])) { const u = clamp((f - q(r.anda[0])) / (q(r.anda[1]) - q(r.anda[0]))); x = lerp(r.pos[0], r.anda[2], u); z = lerp(r.pos[1], r.anda[3], u); }
    const P0 = K(lug, x, z), ry = r.anda && f >= q(r.anda[0]) ? r.anda[4] : r.ry; pose(h, { x: P0.x, z: P0.z, ry, clip: clipDe(k, f) }); PZ.apoiar(h, 0);
    RADIO[k].visible = !r.semRadio || f < q(r.semRadio); LED[k].visible = falaNoAr(k, f) && Math.sin(f * 1.3) > -.6;
    if (MART[k]) MART[k].visible = !!r.martelo && f >= q(r.martelo); }
  // zumbis na janela
  ZJ.forEach(z => { z.h.g.visible = lug === 'casa'; if (lug !== 'casa') return; const P0 = K('casa', z.pos[0], z.pos[1]); pose(z.h, { x: P0.x, z: P0.z, ry: z.ry, clip: [z.clip, f * z.vel + z.fase, true] }); PZ.apoiar(z.h, 0); });
  // luzes do lugar
  for (const [s, c] of FONTES[lug]) { const P0 = K(lug, c[0], c[1]); s.set(f, P0.x, P0.z, 1); }
  const W = K('casa', L.lua[0], L.lua[1]); LUA.x = W.x; LUA.z = W.z; LUA.k = lug === 'casa' ? 1 : 0;
  LM[lug].update(f);
  VELAL.intensity = lug === 'casa' ? L.vela[4] * (.92 + .05 * Math.sin(f * .9) + .03 * Math.sin(f * 2.3)) : 0; { const c = K('casa', L.vela[0], L.vela[1]); VELAL.position.set(c.x, .32, c.z); }
  LUAR.intensity = lug === 'casa' ? L.lua[4] : 0; if (lug === 'casa') { const A0 = K('casa', 2.4, 1); LUAR.position.set(A0.x + .5, 3.2, A0.z - 4); LUAR.target.position.set(A0.x, .8, A0.z); LUAR.target.updateMatrixWorld(); }
  if (lug === 'mata') { const c = K('mata', 0, 0);
    for (let k = 0; k < 2; k++) puff(c.x, .25, c.z, (f + k * 20) % 40, { n: 6, seed: 9 + Math.floor((f + k * 20) / 40) * 7 + k, life: 40, spread: .25, rise: 1.4, size: .35, color: '#2a2420', op: .22 });   // fumaça da fogueira
    for (let k = 0; k < 3; k++) puff(c.x, .3, c.z, (f + k * 9) % 26, { n: 3, seed: 40 + Math.floor((f + k * 9) / 26) * 5 + k, life: 26, spread: .18, rise: 1.6, size: .035, color: '#ffb050', op: 1 }); }   // brasas subindo
  if (lug === 'forja') { const c = K('forja', L.forja[0], L.forja[1]); puff(c.x, 1.1, c.z, f % 50, { n: 5, seed: 3 + Math.floor(f / 50), life: 50, spread: .3, rise: 1.6, size: .4, color: '#3a3430', op: .2 });   // fumaça da forja
    const b = ROUPA.b; if (b.martelo != null && f >= q(b.martelo + .5)) { const x = (f - q(b.martelo + .5)) % q(.75), P0 = K('forja', b.pos[0], b.pos[1] + .55); puff(P0.x, .92, P0.z, x, { n: 9, seed: 7 + Math.floor(f / 22) * 3, life: 10, spread: .3, rise: .45, size: .028, color: '#ffd27a', op: 1 }); } }   // faíscas a cada martelada
  return p; };

// ---------- câmera: olho e alvo por plano (no lugar, em ladrilhos), [início, fim] anda ao longo do plano ----------
const TREMOR = PL.tremor.map(q);
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
const vale = (v, u) => Array.isArray(v[0]) ? v[0].map((a, i) => lerp(a, v[1][i], u)) : v;
const take = i => (lf, f, len) => { CUR = i; const p0 = mundo(f), p = window.__CAMX ? { ...p0, ...window.__CAMX } : p0, u = sm(lf / Math.max(1, len - 1));
  const [oi, oy, oj] = vale(p.olho, u), [ai, ay, aj] = vale(p.alvo, u), O = K(p.lugar, oi, oj), A = K(p.lugar, ai, aj);
  const fov = Array.isArray(p.lente) ? lerp(p.lente[0], p.lente[1], u) : (p.lente || 40);
  const olho = V(O.x, oy, O.z).add(mao(f, p.mao ?? .012));
  const t = TREMOR.reduce((m, b) => Math.max(m, f >= b && f < b + 9 ? .02 * (1 - (f - b) / 9) : 0), 0); if (t && p.lugar === 'casa') olho.add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(t));
  livre(olho, V(A.x, ay, A.z), fov); const gi = Array.isArray(p.giro) ? lerp(p.giro[0], p.giro[1], u) : (p.giro || 0); if (gi) camP.rotateZ(gi); fpCamera(camP);
  PRETO.style.opacity = p.preto ? sm((lf - (len - p.preto)) / p.preto) : 0; };
const PRETO = document.getElementById('preto');
window.__R = { LM, FONTES, LUA, LUAR, VELAL, H, LUG, K };   // sondas no navegador
run(PL.planos.map((_, i) => take(i)));
