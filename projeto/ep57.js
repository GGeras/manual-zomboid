// EP 57 — A isca some — cenas 3D (prévia v2, 18/12). Roteiro: roteiros/ep57-isca-some.md (v2, decupagem T0–T15).
// Lugar: floresta do Sandbox (assets/sandbox/floresta.cena.json, cenario.floresta) montada por montarSandbox, com 3 pontos da "linha de armadilhas":
//   ponto 1 = clareira do Laço (lampião no chão) · ponto 2 = mata fechada (Caixa, Gravetos, Gaiola e o 2º Laço) · ponto 3 = acampamento do mapa
//   (fogueira, bancada, Ratoeira junto do saco de lixo). Uma ronda só: noite (lampião) → madrugada → amanhecer → manhã → fecho na fogueira (19 h).
// Luz: luzDoDia (sol, céu, chão e sombra juntos) + umaLuz em tudo; lampião = luz pontual no lampião (no chão ou na mão); fogueira do mapa acende sozinha.
// Personagem: traje de ronda do roteiro (camisa xadrez, calça e boné camuflados, botas), cabelo "de chapéu" (vestidoCom), sem mochila.
import { THREE, PZ, pose, S, scene, cam, puff, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, neblina, umaLuz, sombras, luzDoDia } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { vestidoCom } from './extra/zumbis.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_lootlow', 's_forage', 's_packbox', 's_making', 's_walk', 's_thumbsup', 's_emoteno', 's_emoteyes', 's_emoteshrug', 's_emotesmellbad', 's_emotewavehi'));

// ---------- lugar: floresta do Sandbox + objetos do episódio (todos do catálogo) ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/floresta.cena.json');
delete CENA.clima;
// sem os bichos soltos do mapa, sem o coelho morto e sem os itens da bancada e a panela (cada take põe os seus)
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['l6', 'l7', 'l8', 'l9', 'l10', 'l22', 'l23'].includes(o.uid));
// o que tapa o assunto do lado da câmera (+x+z) sai em volta de cada ponto (só vegetação; o fundo da mata fica)
const limpa = (cx, cz, a = 1.4, b = 5) => { CENA.objetos = CENA.objetos.filter(o => !(/^vegetacao\./.test(o.item) && o.x > cx - a && o.x < cx + b && o.z > cz - a && o.z < cz + b)); };
[[7.2, 21.0], [10.3, 10.0], [12.4, 11.6], [8.8, 12.2], [16.2, 20.8], [6.8, 10.8]].forEach(([x, z]) => limpa(x, z));
const obj = (uid, item, x, z, giro = 0, extra = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, giro, 0], ...extra });
let BANCA = 0.78;   // tampo da bancada do acampamento (l5, carpentry_01_24, 2 ladrilhos em x 20–21, z 17); medido no móvel 3D abaixo
// ponto 1: clareira do Laço
obj('p1laco', 'objeto.trapsnare', 8.0, 21.4, 30); obj('p1cen', 'objeto.carrots_ground', 8.05, 21.45, 0); obj('p1lamp', 'objeto.lantern_hurricane', 8.55, 21.0, 0);
// ponto 2: mata fechada
obj('p2cx', 'objeto.trapbox', 10.4, 10.4, 20); obj('p2cxc', 'objeto.carrots_ground', 10.45, 10.45, 0); obj('p2gr', 'objeto.trapstick', 11.7, 9.9, 40);
obj('p2grp', 'objeto.breadrotten', 11.2, 10.55, 70); obj('p2grl', 'objeto.lettuce_groundrotten', 11.55, 10.75, 0);
obj('p2ga', 'objeto.trapcage', 12.5, 11.7, 330); obj('p2gal', 'objeto.lettuce_groundrotten', 12.5, 11.7, 0); obj('p2gaq', 'objeto.deadsquirrel', 12.5, 11.7, 90);
obj('p2gab', 'objeto.potato_ground', 12.5, 11.7, 0); obj('p2pb', 'objeto.peanutbutter', 13.05, 12.15, 0);
obj('p2ga2', 'objeto.trapcage', 13.6, 10.9, 300); obj('p2pb2', 'objeto.peanutbutter', 13.6, 10.9, 0);
obj('p2la', 'objeto.trapsnare', 8.9, 12.3, 60); obj('p2lac', 'objeto.cereal', 8.95, 12.3, 20); obj('p2lab', 'objeto.potato_ground', 8.95, 12.3, 0); obj('p2lac2', 'objeto.cereal', 9.55, 12.85, 80);
// ponto 3: acampamento (fogueira l1 em 19,22; bancada l5 em 20–21,17)
obj('p3rt', 'objeto.trapmouse', 17.2, 21.35, 60); obj('p3qj', 'objeto.cheese', 17.22, 21.33, 0); obj('p3lx', 'objeto.garbagebag_ground', 16.6, 22.2, 20);
obj('p3pan', 'objeto.saucepan_world', 19.0, 22.0, 30, { y: .16 }); obj('p3ga', 'objeto.trapcage', 20.2, 23.3, 15);
obj('b8c', 'objeto.cereal', 20.15, 17.0, 10, { y: BANCA }); obj('b8a', 'objeto.peanuts', 20.5, 17.05, 0, { y: BANCA }); obj('b8m', 'objeto.peanutbutter', 20.85, 17.0, 0, { y: BANCA });
obj('b11b', 'objeto.potato_ground', 20.3, 17.0, 0, { y: BANCA }); obj('b11c', 'objeto.carrots_ground', 20.75, 17.0, 0, { y: BANCA }); obj('b11r', 'objeto.carrots_groundrotten', 20.75, 17.0, 0, { y: BANCA });
[[20.0, 16.85], [20.18, 17.1], [20.36, 16.9], [20.54, 17.12], [20.72, 16.88]].forEach(([x, z], n) => obj('b13w' + n, 'objeto.wire', x, z, n * 37, { y: BANCA }));
obj('b13g', 'objeto.trapcage', 21.05, 17.0, 350, { y: BANCA });

const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);   // ladrilho → mundo (igual ao cena.js)
const UID = Object.fromEntries(MAPA.C.G.children.filter(o => o.userData.uid).map(o => [o.userData.uid, o]));
window.__ep57 = { UID, MAPA };   // conferência no navegador
// bancada em 3D (R9: móvel 3D; mesmo modelo de caixas com o desenho do jogo que o cena.js usa com take, assets/tiles/moveis3d.json):
// o desenho plano escondia o que fica em cima dela
{ const d = await ler('./assets/tiles/moveis3d.json'), it = d.itens['carpentry_01_24'], m = d.modelos[it.m];
  const tex = await new THREE.TextureLoader().loadAsync(m.tex); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }), g = new THREE.Group();
  for (const [w, h, p, x, y, z, faces] of m.caixas) {
    const cx = new THREE.BoxGeometry(w, h, p).translate(x, y, z), uv = cx.attributes.uv;
    faces.forEach(([u0, v0, u1, v1], f) => { for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0)); });
    const me = new THREE.Mesh(cx, mat); me.castShadow = me.receiveShadow = true; g.add(me); }
  g.rotation.y = it.base * Math.PI / 2;
  const b3 = new THREE.Group().add(g); b3.position.set(X0 + 21, 0, Z0 + 17.5); scene.add(b3);
  UID.l5.visible = false; UID.l5.userData.fora = true;
  b3.updateMatrixWorld(true); BANCA = new THREE.Box3().setFromObject(b3).max.y;
  CENA.objetos.filter(o => /^b\d/.test(o.uid)).forEach(o => o.y = BANCA);
  window.__ep57.banca = b3; }
// tamanho do jogo (cena.js) e base no apoio (chão = 0, bancada = BANCA): min.y da caixa na superfície
const MEUS = CENA.objetos.filter(o => /^(p[123]|b\d)/.test(o.uid));
// escala real (maior lado em metros; o tamanhos.json da Sandbox deixa armadilha com 1,4–1,7 m): mesmo método do EP52
const TAM = { trapbox: .75, trapcage: .8, trapsnare: .6, trapstick: .65, trapmouse: .3, carrots_ground: .22, carrots_groundrotten: .22, wire: .24, cheese: .12, cereal: .24,
  peanuts: .1, peanutbutter: .13, potato_ground: .12, lettuce_groundrotten: .2, breadrotten: .26, deadsquirrel: .35, saucepan_world: .34, lantern_hurricane: .3, garbagebag_ground: .6 };
{ const cx = new THREE.Box3(), v = new THREE.Vector3(); MEUS.forEach(o => { const g = UID[o.uid], t = TAM[o.item.split('.')[1]]; if (!g) return;
    if (t) { const r = g.rotation.clone(); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true); cx.setFromObject(g).getSize(v); g.rotation.copy(r); const m = Math.max(v.x, v.y, v.z); if (m > .001) g.scale.multiplyScalar(t / m); }
    g.userData.s0 = g.scale.x; g.updateMatrixWorld(true); cx.setFromObject(g); if (!cx.isEmpty()) g.position.y += (o.y || 0) - cx.min.y; }); }
// isca dentro da armadilha: assenta no piso da armadilha (o.y do item = 0), pequena; o saco e a panela ficam como o jogo
const LUZ = luzDoDia({ metade: 22 });
const FOGO = new THREE.PointLight('#ff9448', 0, 9, 1.3); scene.add(FOGO);

// ---------- personagem: traje de ronda do roteiro, itens de mão (malha do jogo presa ao osso da mão) ----------
let H = null; const MAO = {};
window.__TILES.push((async () => {
  H = await vestidoCom(['Shirt_Lumberjack', 'Trousers_HuntingCamo', 'Shoes_WorkBoots', 'Hat_BaseballCap_HuntingCamo'], scene, { hair: 'short' }); H.g.visible = false; sombras(H.g);
  for (const c of ['Food', 'LightSource', 'Tool']) try { PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default); } catch (e) { console.warn('EP57 itens', c, e.message); }
  const mao = (k, n, osso = 'Bip01_Prop1') => { try { MAO[k] = PZ.attach(H, osso, PZ.propMesh(n, (PZ.MODELS.mesh[n] || {}).tex || n)); MAO[k].visible = false; } catch (e) { console.warn('EP57 mão', n, e.message); } };
  mao('lamp', 'lantern_hurricane_handleup', 'Bip01_Prop2'); mao('queijo', 'cheese'); mao('pao', 'breadrotten'); mao('cereal', 'cereal'); mao('cenoura', 'carrots_hand'); mao('batata', 'potato_ground'); mao('alicate', 'pliers');
})());
// bichos do catálogo (malha e clipes do jogo): coelho cottontail, guaxinim, rato branco, camundongo
const bicho = (key, raca = null) => { const g = PZ.animalPZ(key, 1.94 * .74, raca); scene.add(g); sombras(g); g.visible = false; return g; };
const COELHO = bicho('A_rabbit', 'cottontail'), GUAX = bicho('A_raccoon'), RATO = bicho('A_rat', 'white'), CAMUND = bicho('A_mouse');
const BICHOS = [COELHO, GUAX, RATO, CAMUND], cxB = new THREE.Box3();
const poeBicho = (g, p, ry, clip, f, loop = true) => { g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, clip, f, loop); g.updateMatrixWorld(true);
  g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); cxB.setFromObject(g, true); g.position.y -= cxB.min.y - .005; };
const andaBicho = (g, pts, lf, vel, clip, ry0) => { const q = rota(pts.map(p => [p.x, p.z]), Math.max(0, lf) / 30, vel); poeBicho(g, q, lf <= 0 ? ry0 ?? q.ry : q.ry, q.fim || lf <= 0 ? clip.replace(/_(walk|run)$/, '_idle') : clip, lf); return q; };

// luz pronta depois que sprites e modelos carregaram (uma luz só para cenário, objetos, bichos e personagem)
{ const antes = [...window.__TILES]; window.__TILES.push(Promise.all(antes).then(() => { [MAPA.C.G, H?.g, ...BICHOS].forEach(o => { if (o) { umaLuz(o); sombras(o); } }); })); }

// ---------- helpers de ação, câmera e visibilidade ----------
const CAMV = Math.PI / 4;   // de frente para a câmera
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = false; H.g.visible = true; pose(H, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(H, 0); if (H.shadow) H.shadow.visible = false;
  Object.entries(MAO).forEach(([k, m]) => { m.visible = o.mao === k; }); };
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag); if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"');
  const w = t.slice(0, i).split(/\s+/).filter(Boolean).length; return E.PAL[k] ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
const giro = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(k);
// atua: base (clipe de fundo, laço) + gestos [[quadro, clipe, laço, duração]]; cada gesto entra por mistura (7 quadros) e sai para a base (9)
const atua = (lf, f, len, pos, ry, gestos = [], o = {}) => { let m;
  gestos.forEach(([t0, nome, loop = false, dur], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : len + 9;
    const fim = Math.min(t0 + (dur || (loop ? len + 9 : n / .8)), prox); if (lf < t0 || lf >= fim) return;
    const t = (lf - t0) * .8; m = [nome, loop ? t % n : Math.min(t, n - 1), loop, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, o.base || 's_idle', f * .8, { ...o, mix: m }); };
// mexe: agachado mexendo no alvo até `ate`, depois levanta e vira de frente com os gestos
const mexe = (lf, f, len, pos, alvo, ate, gestos = [], o = {}) => atua(lf, f, len, pos, giro(face(pos.x, pos.z, alvo.x, alvo.z), CAMV, (lf - ate) / 12), [[0, o.clip || 's_lootlow', true, ate + 6], ...gestos], o);
const anda = (pts, lf, ate) => { const q = rota(pts.map(p => [p.x, p.z]), Math.min(lf, ate) / 30, VEL.s_walk); return { x: q.x, z: q.z, ry: q.ry, parou: q.fim || lf >= ate }; };
// voo (R11): chaves [quadro, ponto, altura, perto]; movimento contínuo, zoom em escala; perto = pés acima das modais
// voo: altura × 1,3 (corpo inteiro abaixo do título)
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0, p0 = 0] = ch[k], [t1, b, h1, p1 = 0] = ch[Math.min(k + 1, ch.length - 1)], t = ch.length < 2 ? 0 : sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0);
  camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h * 1.3, .45); const w = lerp(p0, p1, t);
  const alvo = ch[k][4] && UID[ch[k][4]];   // assunto do take (objeto): fica acima da faixa das modais
  if (w > 0 && H) { const de = cam.position.clone(); pesAcimaModais(H.g); if (alvo && alvo.visible) pesAcimaModais(alvo, 1150); cam.position.lerpVectors(de, cam.position.clone(), w); cam.updateMatrixWorld(); } };
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
const seta = setaObjeto();
const aponta = (lf, ...passos) => { let o, t = 0; passos.forEach(([t0, u]) => { if (lf >= t0) { o = u && UID[u]; t = t0; } }); seta(o || null, lf - t); };
// visibilidade por take: o que não é do take some (corte entre takes, nunca dentro dele)
const TODOS = MEUS.map(o => o.uid);
const so = (...us) => { const ok = new Set(us); TODOS.forEach(u => { if (UID[u]) UID[u].visible = ok.has(u); }); };
// luz: hora do jogo move sol, céu, chão e sombra; lampião (no chão ou na mão) e fogueira são luzes pontuais nas fontes
const hora = h => LUZ.hora(h);
const lampiao = (p, k = 1, y = .55) => { LUZ.PL.intensity = 7 * k; LUZ.PL.distance = 6.5; LUZ.PL.position.set(p.x, y, p.z); };
const FOG = W(19, 22);
const fogueira = (f, k = 1) => { const t = .5 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1); FOGO.intensity = (9 + 1.6 * t) * k; FOGO.position.set(FOG.x, .8, FOG.z); };
const noite = () => { hemi.intensity *= .55; sun.intensity *= .5; };   // noite de mata: lua fraca, o lampião manda

// ---------- pontos (ladrilho do mapa) ----------
const LACO = W(8.0, 21.4), LAMP1 = W(8.55, 21.0), JUNTO1 = W(7.15, 21.2);
const CAIXA = W(10.4, 10.4), GRAV = W(11.7, 9.9), JCAIXA = W(9.55, 10.45), JGRAV = W(11.7, 9.1);
const GAI = W(12.5, 11.7), JGAI = W(11.65, 11.75), GAI2 = W(13.6, 10.9);
const LACO2 = W(8.9, 12.3), JLACO2 = W(8.1, 12.3), ESPIA = W(7.0, 11.0);
const RATOEIRA = W(17.2, 21.35), JRAT = W(16.45, 21.3), RECUA = W(15.8, 20.7);
const BANC = W(20.5, 17.0), JBANC = W(20.5, 16.3), FOGO_P = W(18.2, 21.25);
const ARVORE_GUAX = W(8.0, 8.4);

const TOMADAS = [
  // T0 gancho: 22 h, clareira do Laço, lampião no chão; a câmera desce das copas até a cenoura, que some em "some"; ele dá de ombros
  (lf, f, len, c) => { const w = x => na(0, x, len), some = w('No Laço');   // some depois que a câmera chega (R11: 1,5 s aberto antes)
    hora(22); noite(); lampiao(LAMP1); so('p1laco', 'p1cen', 'p1lamp');
    const cen = UID.p1cen, k = clamp((lf - some) / 8); if (cen) { cen.visible = k < 1; cen.scale.setScalar(cen.userData.s0 * (1 - .9 * sm(k))); } if (lf >= some && lf < some + 14) puff(LACO.x, .1, LACO.z, lf - some, { n: 6, seed: 3, life: 14, size: .06, rise: .2, color: '#8a7a5a', op: .5 });
    atua(lf, f, len, JUNTO1, giro(face(JUNTO1.x, JUNTO1.z, LACO.x, LACO.z), CAMV, (lf - some - 4) / 12), [[some + 4, 's_emoteshrug']]);
    voo(c, lf, [[0, entre(JUNTO1, LACO), 16], [45, entre(JUNTO1, LACO), 13], [some - 8, entre(JUNTO1, LACO, .7), 5.6, 1, 'p1laco'], [len, entre(JUNTO1, LACO, .6), 6.0, 1, 'p1laco']]);
    aponta(lf, [40, 'p1cen'], [some + 10, null]); },
  // T1 sorteio por hora: o mesmo laço de cima; 22 h → 2 h (a lua cruza: sombra gira); camundongo passa ao fundo; dá de ombros em "o que guarda"
  (lf, f, len, c) => { const w = x => na(1, x, len); hora(lerp(22, 26, lf / len)); noite(); lampiao(LAMP1); so('p1laco', 'p1lamp');
    andaBicho(CAMUND, [W(5.2, 20.0), W(6.6, 19.6), W(9.6, 19.5)], lf - 10, .55, 'mouse_walk', Math.PI / 2);
    atua(lf, f, len, JUNTO1, CAMV, [[w('o que guarda'), 's_emoteshrug']]);
    voo(c, lf, [[0, entre(JUNTO1, LACO), 5.2], [len, entre(JUNTO1, LACO, .4), 6.4]]); aponta(lf, [w('no Laço'), 'p1laco'], [w('Então'), null]); },
  // T2 caixa e gravetos: 2 h 30, mata fechada; chega andando com o lampião na mão, agacha na Caixa; guaxinim espia atrás da árvore
  (lf, f, len, c) => { const w = x => na(2, x, len), chega = Math.round(len * .38); hora(26.5); noite(); so('p2cx', 'p2cxc', 'p2gr');
    poeBicho(GUAX, ARVORE_GUAX, Math.PI * .3, 'raccoon_idle', f);
    const q = anda([W(7.2, 12.4), JCAIXA], lf, chega); lampiao({ x: q.x + .15, z: q.z + .2 }, 1, 1.0);
    if (!q.parou) ele(q, q.ry, 's_walk', lf, { mao: 'lamp' }); else atua(lf - chega, f, len, JCAIXA, face(JCAIXA.x, JCAIXA.z, CAIXA.x, CAIXA.z), [[0, 's_forage', true, len]], { mao: 'lamp' });
    voo(c, lf, [[0, entre(CAIXA, GRAV), 7.2], [len, entre(JCAIXA, entre(CAIXA, GRAV), .7), 6.0, 1, 'p2gr']]); aponta(lf, [w('Caixa'), 'p2cx'], [w('Gravetos'), 'p2gr'], [w('perdem'), null]); },
  // T3 a ratoeira campeã: 3 h, acampamento no clarão da fogueira; agachado repõe o queijo; joinha em "campeã"
  (lf, f, len, c) => { const w = x => na(3, x, len), ate = w('campeã') - 4; hora(27); noite(); fogueira(f); so('p3rt', 'p3qj', 'p3lx', 'p3pan', 'p3ga');
    mexe(lf, f, len, JRAT, RATOEIRA, ate, [[ate + 10, 's_thumbsup']], { mao: lf < ate ? 'queijo' : null });
    voo(c, lf, [[0, entre(RATOEIRA, FOG, .5), 8.0], [ate, entre(JRAT, RATOEIRA, .5), 4.8, 1, 'p3rt'], [len, entre(JRAT, RATOEIRA, .4), 5.2, 1, 'p3rt']]); aponta(lf, [w('Ratoeira'), 'p3rt'], [w('perde'), null]); },
  // T4 só rato: o mesmo lugar; ele recua (passos) e nega; rato come o queijo, camundongo chega de lado
  (lf, f, len, c) => { const w = x => na(4, x, len); hora(27.1); noite(); fogueira(f); so('p3rt', 'p3qj', 'p3lx', 'p3pan', 'p3ga');
    poeBicho(RATO, W(17.55, 21.1), -Math.PI * .6, 'rat_eat', f); andaBicho(CAMUND, [W(18.6, 20.9), W(17.8, 21.6)], lf - 4, .45, 'mouse_walk');
    const q = anda([JRAT, RECUA], lf, 30); if (!q.parou) ele(q, face(q.x, q.z, RATOEIRA.x, RATOEIRA.z), 's_walk', lf * .6); else atua(lf, f, len, RECUA, giro(face(RECUA.x, RECUA.z, RATOEIRA.x, RATOEIRA.z), CAMV, (lf - 30) / 12), [[w('rato') + 6, 's_emoteno']]);
    voo(c, lf, [[0, W(17.5, 21.3), 2.8, 1, 'p3rt'], [len * .5, W(17.5, 21.3), 3.0, 1, 'p3rt'], [len, entre(RECUA, RATOEIRA, .5), 4.8, 1, 'p3rt']]); },
  // T5 a gaiola: 3 h 30, mata fechada, lampião na mão; confere a gaiola vazia (forrageia) e dá de ombros em "mais da metade"; coelho ao longe
  (lf, f, len, c) => { const w = x => na(5, x, len), ate = w('mais da') - 6; hora(27.5); noite(); so('p2ga', 'p2cx', 'p2gr'); lampiao({ x: JGAI.x + .1, z: JGAI.z + .2 }, 1, 1.0);
    poeBicho(COELHO, W(13.7, 10.3), -Math.PI * .25, 'rabbit_idle', f);
    atua(lf, f, len, JGAI, giro(face(JGAI.x, JGAI.z, GAI.x, GAI.z), CAMV, (lf - ate) / 12), [[0, 's_forage', true, ate + 6], [ate + 8, 's_emoteshrug']], { mao: 'lamp' });
    voo(c, lf, [[0, entre(JGAI, W(11.5, 12.3), .5), 6.2], [w('Gaiola'), entre(JGAI, GAI, .5), 4.0, 1, 'p2ga'], [len, entre(JGAI, GAI, .45), 3.6, 1, 'p2ga']]); aponta(lf, [w('Gaiola'), 'p2ga'], [w('uma em'), null]); },
  // T6 a isca envelhece (dias depois): 5 h 30, primeira luz e névoa; tira a alface podre da gaiola e torce o nariz
  (lf, f, len, c) => { const w = x => na(6, x, len), ate = w('velha') - 4; hora(30.6); neblina(f, .16, { at: [GAI.x, 1, GAI.z], raio: 420 }); so('p2ga', 'p2gal');
    mexe(lf, f, len, JGAI, GAI, ate, [[ate + 6, 's_emotesmellbad']]);
    voo(c, lf, [[0, GAI, 3.4, 1, 'p2ga'], [ate, entre(JGAI, GAI, .5), 3.8, 1, 'p2ga'], [len, entre(JGAI, GAI, .4), 4.4, 1, 'p2ga']]); aponta(lf, [w('a isca'), 'p2gal'], [ate + 6, null]); },
  // T7 alface e pão: 5 h 45, na Gravetos ao lado; tira o pão velho; câmera passa da alface ao pão
  (lf, f, len, c) => { const w = x => na(7, x, len); hora(30.8); neblina(f, .14, { at: [GRAV.x, 1, GRAV.z], raio: 420 }); so('p2gr', 'p2grp', 'p2grl', 'p2cx');
    mexe(lf, f, len, JGRAV, GRAV, len + 20, [], { mao: lf > w('pão') ? 'pao' : null });
    if (UID.p2grp) UID.p2grp.visible = lf <= w('pão');
    voo(c, lf, [[0, W(11.55, 10.5), 3.0, 1, 'p2gr'], [w('pão'), W(11.4, 10.3), 3.0, 1, 'p2gr'], [len, entre(JGRAV, GRAV, .5), 3.8, 1, 'p2gr']]); aponta(lf, [w('Alface'), 'p2grl'], [w('pão') - 4, 'p2grp'], [w('pão') + 2, null]); },
  // T8 as que nunca estragam: 6 h, sol nascendo dourado, bancada do acampamento; separa as três e faz joinha
  (lf, f, len, c) => { const w = x => na(8, x, len), ate = w('nunca'); hora(31.4); fogueira(f, .5); so('b8c', 'b8a', 'b8m', 'p3pan');
    atua(lf, f, len, JBANC, giro(0, CAMV, (lf - ate) / 12), [[0, 's_packbox', true, ate + 4], [ate + 6, 's_thumbsup']], { mao: lf < ate ? 'cereal' : null });
    voo(c, lf, [[0, W(20.3, 17), 3.4, 1, 'b8c'], [w('manteiga'), W(20.6, 17), 3.4, 1, 'b8m'], [len, entre(JBANC, BANC, .5), 4.2, 1, 'b8m']]);
    aponta(lf, [w('Cereal'), 'b8c'], [w('amendoim'), 'b8a'], [w('manteiga'), 'b8m'], [w('nunca'), null]); },
  // T9 VIRADA: 6 h 30, raios na névoa da mata; ele espia de longe; o coelho cheira o cereal do Laço e vai embora; o guaxinim passa reto
  (lf, f, len, c) => { const w = x => na(9, x, len), rec = w('recusam'); hora(31.6); neblina(f, .1, { at: [LACO2.x, 1, LACO2.z], raio: 420 }); so('p2la', 'p2lac');
    if (lf < rec) poeBicho(COELHO, W(9.3, 12.75), Math.PI * 1.25, 'rabbit_idle', f); else andaBicho(COELHO, [W(9.3, 12.75), W(8.4, 13.6), W(6.2, 14.6)], lf - rec, 1.1, 'rabbit_walk');
    andaBicho(GUAX, [W(6.8, 10.2), W(9.6, 10.6), W(12.5, 10.1)], lf - 6, .9, 'raccoon_walk');
    atua(lf, f, len, ESPIA, giro(face(ESPIA.x, ESPIA.z, LACO2.x, LACO2.z), CAMV, (lf - rec - 4) / 12), [[rec + 6, 's_emoteno']]);
    voo(c, lf, [[0, entre(ESPIA, LACO2, .45), 6.0], [w('coelho'), entre(LACO2, W(9.3, 12.75), .5), 3.6, 1, 'p2la'], [len, entre(LACO2, W(8.4, 13.6), .5), 4.2, 1, 'p2la']]); aponta(lf, [w('coelho'), 'p2lac'], [rec, null]); },
  // T10 a batata: 7 h, o mesmo Laço; agacha, tira o cereal (fica ao lado) e põe a batata
  (lf, f, len, c) => { const w = x => na(10, x, len), troca = Math.round(len * .45); hora(32); so('p2la', lf < troca ? 'p2lac' : 'p2lab', 'p2lac2');
    if (UID.p2lac2) UID.p2lac2.visible = lf >= troca;
    mexe(lf, f, len, JLACO2, LACO2, w('vinte') + 4, [[w('vinte') + 10, 's_emoteyes']], { mao: lf < troca ? 'cereal' : lf < w('vinte') ? 'batata' : null });
    if (lf >= troca && UID.p2lab) UID.p2lab.visible = lf >= w('batata');
    voo(c, lf, [[0, entre(JLACO2, LACO2, .5), 4.6], [len * .5, LACO2, 3.2, 1, 'p2la'], [len, entre(JLACO2, LACO2, .5), 3.8, 1, 'p2la']]); aponta(lf, [w('batata'), 'p2lab'], [w('vinte') + 10, null]); },
  // T11 batata × cenoura: 7 h 30, bancada; nega para a cenoura (que apodrece no tampo) e confirma a batata
  (lf, f, len, c) => { const w = x => na(11, x, len), pod = w('mas dura'); hora(32.5); fogueira(f, .4); so('b11b', lf < pod ? 'b11c' : 'b11r', 'p3pan');
    if (lf >= pod && lf < pod + 12) puff(W(20.75, 17).x, BANCA + .05, W(20.75, 17).z, lf - pod, { n: 5, seed: 8, life: 12, size: .05, rise: .15, color: '#5a6a3a', op: .5 });
    atua(lf, f, len, JBANC, CAMV, [[w('cenoura') - 6, 's_emoteno'], [w('muito'), 's_emoteyes']], { mao: lf < pod ? 'cenoura' : null });
    voo(c, lf, [[0, entre(JBANC, BANC, .7), 3.6, 1, 'b11b'], [len, entre(JBANC, BANC, .6), 4.0, 1, 'b11b']]); aponta(lf, [w('cenoura'), lf < pod ? 'b11c' : 'b11r'], [pod, 'b11b'], [w('muito') + 10, null]); },
  // T12 o esquilo: 8 h, a Gaiola na mata; esquilo morto dentro (sai morto: arm-vivo), manteiga de amendoim ao lado; joinha
  (lf, f, len, c) => { const w = x => na(12, x, len), ate = w('São') + 4; hora(33); so('p2ga', 'p2gaq', 'p2pb');
    const q = anda([W(10.2, 13.6), JGAI], lf, 26); if (!q.parou) ele(q, q.ry, 's_walk', lf); else mexe(lf - 26, f, len, JGAI, GAI, ate - 26, [[ate - 20, 's_thumbsup']]);
    voo(c, lf, [[0, entre(JGAI, GAI, .4), 5.0], [ate, entre(GAI, W(13.05, 12.15), .5), 3.4, 1, 'p2ga'], [len, entre(JGAI, GAI, .5), 4.0, 1, 'p2ga']]); aponta(lf, [w('esquilo') - 4, 'p2gaq']); },
  // T13 montar a Gaiola: 9 h, bancada; 5 arames e o alicate, fabricação do jogo; a gaiola fica pronta no tampo
  (lf, f, len, c) => { const w = x => na(13, x, len), pronta = w('Armadilhas') + 6; hora(33.6); fogueira(f, .4); so('b13w0', 'b13w1', 'b13w2', 'b13w3', 'b13w4', 'b13g', 'p3pan');
    ['b13w0', 'b13w1', 'b13w2', 'b13w3', 'b13w4'].forEach(u => { if (UID[u]) UID[u].visible = lf < pronta; }); if (UID.b13g) UID.b13g.visible = lf >= pronta;
    if (lf >= pronta && lf < pronta + 14) puff(W(20.6, 17).x, BANCA + .1, W(20.6, 17).z, lf - pronta, { n: 8, seed: 4, life: 14, size: .07, rise: .25, color: '#cfc8b8', op: .5 });
    atua(lf, f, len, JBANC, 0, [[0, 's_making', true, pronta + 2]], { mao: lf < pronta ? 'alicate' : null });
    voo(c, lf, [[0, BANC, 3.4, 1, 'b13w2'], [len, entre(JBANC, BANC, .6), 4.0, 1, 'b13g']]); aponta(lf, [w('cinco'), 'b13w2'], [pronta, 'b13g']); },
  // T14 regra prática: 10 h, mata; isca a Gaiola com batata, levanta e vai embora; a câmera sobe; coelho ao longe
  (lf, f, len, c) => { const w = x => na(14, x, len), ate = w('manteiga'), sai = ate + 16; hora(34); so('p2ga', 'p2gab', 'p2ga2', 'p2pb2');
    poeBicho(COELHO, W(10.6, 13.2), Math.PI * .35, 'rabbit_idle', f);
    if (lf < sai) mexe(lf, f, len, JGAI, GAI, ate, [], { mao: lf < w('batata') ? 'batata' : null });
    else { const q = anda([JGAI, W(10.4, 10.9), W(8.2, 8.6)], lf - sai, 999); ele(q, q.ry, 's_walk', lf); }
    voo(c, lf, [[0, entre(JGAI, GAI, .5), 3.8, 1, 'p2ga'], [ate, entre(GAI, GAI2, .5), 4.2, 1, 'p2ga'], [len, entre(GAI, GAI2, .5), 9]]); aponta(lf, [w('Gaiola'), 'p2gab'], [w('manteiga'), 'p2pb2'], [sai, null]); },
  // T15 fecho: 19 h, céu roxo, fogueira; acena de frente; guaxinim passa ao fundo; a câmera sobe às copas
  (lf, f, len, c) => { const w = x => na(15, x, len); hora(19.2); fogueira(f); so('p3pan', 'p3ga', 'p3rt', 'p3lx');
    andaBicho(GUAX, [W(14.5, 20.0), W(16.0, 19.4), W(18.5, 18.6)], lf - 8, .9, 'raccoon_walk');
    atua(lf, f, len, FOGO_P, CAMV, [[w('Manda') - 6, 's_emotewavehi']]);
    voo(c, lf, [[0, entre(FOGO_P, FOG, .4), 4.2, 1], [w('Manda') + 20, entre(FOGO_P, FOG, .4), 4.6, 1], [len, entre(FOGO_P, FOG, .3), 11]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { neblina(0, 0); MAPA.atualizar(f); BICHOS.forEach(b => { b.visible = false; }); FOGO.intensity = 0; LUZ.PL.intensity = 0; seta(null, 0); if (!H) return; fn(lf, f, len, c); }));
