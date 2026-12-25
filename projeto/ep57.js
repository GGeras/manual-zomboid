// EP 57 — A isca some — cenas 3D (prévia v3 curta ≤65 s, 18/12; v2 tinha 16 tomadas). Roteiro: roteiros/ep57-isca-some.md (v2, decupagem T0–T15).
// Lugar: floresta do Sandbox (assets/sandbox/floresta.cena.json, cenario.floresta) montada por montarSandbox, com 3 pontos da "linha de armadilhas":
//   ponto 1 = clareira do Laço (lampião no chão) · ponto 2 = mata fechada (Caixa, Gravetos, Gaiola e o 2º Laço) · ponto 3 = acampamento do mapa
//   (fogueira, bancada, Ratoeira junto do saco de lixo). Uma ronda só: noite (lampião) → madrugada → amanhecer → manhã → fecho na fogueira (19 h).
// Luz: luzDoDia (sol, céu, chão e sombra juntos) + umaLuz em tudo; lampião = luz pontual no lampião (no chão ou na mão); fogueira do mapa acende sozinha.
// Personagem: traje de ronda do roteiro (camisa xadrez, calça e boné camuflados, botas), cabelo "de chapéu" (vestidoCom), sem mochila.
import { THREE, PZ, pose, S, scene, cam, puff, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, neblina, umaLuz, sombras, luzDoDia, semAtravessar } from './cenarios.js';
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
// armadilha ARMADA = desenho do jogo (media/lua/server/Traps/TrapDefinition.lua: sprite aberto; closedSprite quando pega bicho).
// 19/12 (Bruno: "revise os elementos de armadilha"): a malha do item solto deitava no chão (o Laço virava um graveto); armada no jogo é este desenho.
// A isca não aparece dentro dela no jogo: fica na boca da armadilha, do lado da câmera (+x+z), fora do desenho.
const ARMADA = { laco: [16, 17], gravetos: [13, 12], caixa: [4, 5], gaiola: [8, 9] };
Object.entries(ARMADA).forEach(([k, [a, f]]) => [['', a], ['_fechada', f]].forEach(([s, n]) => { catalogo['armadilha.' + k + s] = { id: 'armadilha.' + k + s, cena: { como: 'sprite', sprite: 'constructedobjects_01_' + n } }; }));
const BOCA = .55;   // isca na boca da armadilha (ladrilho)
let BANCA = 0.78;   // tampo da bancada do acampamento (l5, carpentry_01_24, 2 ladrilhos em x 20–21, z 17); medido no móvel 3D abaixo
// ponto 1: clareira do Laço
obj('p1laco', 'armadilha.laco', 8.0, 21.4); obj('p1cen', 'objeto.carrots_ground', 8.0 + BOCA, 21.4 + BOCA, 30); obj('p1lamp', 'objeto.lantern_hurricane', 8.55, 21.0, 0);
// ponto 2: mata fechada
obj('p2cx', 'armadilha.caixa', 10.4, 10.4); obj('p2cxc', 'objeto.carrots_ground', 10.4 + BOCA, 10.4 + BOCA, 20); obj('p2gr', 'armadilha.gravetos', 11.7, 9.9);
obj('p2grp', 'objeto.breadrotten', 11.7 + BOCA, 9.9 + BOCA, 70);
obj('p2ga', 'armadilha.gaiola', 12.5, 11.7); obj('p2gaf', 'armadilha.gaiola_fechada', 12.5, 11.7);   // fechada = pegou bicho (T10)
obj('p2gal', 'objeto.lettuce_groundrotten', 12.5 + BOCA, 11.7 + BOCA, 0); obj('p2gaq', 'objeto.deadsquirrel', 12.05 + BOCA, 11.7 + BOCA, 90);   // o esquilo sai da gaiola e fica ao lado
obj('p2gab', 'objeto.potato_ground', 12.5 + BOCA, 11.7 + BOCA, 0); obj('p2pb', 'objeto.peanutbutter', 12.85 + BOCA, 11.6 + BOCA, 0);
obj('p2ga2', 'armadilha.gaiola', 13.6, 10.9); obj('p2pb2', 'objeto.peanutbutter', 13.6 + BOCA, 10.9 + BOCA, 0);
obj('p2la', 'armadilha.laco', 8.9, 12.3); obj('p2lac', 'objeto.cereal', 8.9 + BOCA, 12.3 + BOCA, 20); obj('p2lab', 'objeto.potato_ground', 8.9 + BOCA, 12.3 + BOCA, 0); obj('p2lac2', 'objeto.cereal', 9.0 + BOCA, 12.75 + BOCA, 80);
// ponto 3: acampamento (fogueira l1 em 19,22; bancada l5 em 20–21,17)
obj('p3rt', 'objeto.trapmouse', 17.2, 21.35, 60); obj('p3qj', 'objeto.cheese', 17.22, 21.33, 0); obj('p3lx', 'objeto.garbagebag_ground', 16.6, 22.2, 20);
obj('p3pan', 'objeto.saucepan_world', 18.3, 22.9, 30);   // ao lado do fogo, no chão (autorrevisão 18/12: em cima do fogo ficava 12 cm no ar e escondida pelo desenho da fogueira)
obj('p3ga', 'armadilha.gaiola', 20.4, 21.0);   // 19/12: estava dentro do comentário acima e nunca aparecia (T3 e T12 a pediam); atrás do fogo, à direita (na frente tapava o quadro)
obj('b8c', 'objeto.cereal', 20.15, 17.0, 10, { y: BANCA }); obj('b8a', 'objeto.peanuts', 20.5, 17.05, 0, { y: BANCA }); obj('b8m', 'objeto.peanutbutter', 20.85, 17.0, 0, { y: BANCA });
obj('b6l', 'objeto.lettuce_groundrotten', 20.3, 16.75, 0, { y: BANCA }); obj('b6p', 'objeto.breadrotten', 20.72, 16.78, 60, { y: BANCA });   // 19/12: "Alface e pão duram só três dias" (fala 6) ganha os dois no tampo
obj('b11b', 'objeto.potato_ground', 20.3, 17.0, 0, { y: BANCA }); obj('b11c', 'objeto.carrots_ground', 20.75, 17.0, 0, { y: BANCA }); obj('b11r', 'objeto.carrots_groundrotten', 20.75, 17.0, 0, { y: BANCA });
[[20.0, 16.85], [20.18, 17.1], [20.36, 16.9], [20.54, 17.12], [20.72, 16.88]].forEach(([x, z], n) => obj('b13w' + n, 'objeto.wire', x, z, n * 37, { y: BANCA }));
obj('b13g', 'objeto.trapcage', 21.05, 17.0, 350, { y: BANCA });

// chão da mata (Bruno 19/12: "cenários muito lisos/planos"; "sempre 3D, cenário principalmente"): malhas 3D do jogo espalhadas em volta de cada ponto
// (tufo de grama, galho, pedra, pinha, cogumelo, dente-de-leão, urtiga; tronco só na borda) + folhas secas no chão (desenho do jogo, plano como o piso).
// Sorteio fixo (mesma cena em toda prévia); longe das armadilhas, iscas, lugares do personagem e caminhos dos bichos.
{ let sem = 5701; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  const LIVRE = CENA.objetos.filter(o => /^(p[123]|b\d)/.test(o.uid)).map(o => [o.x, o.z]).concat([[7.4, 20.4], [9.55, 10.45], [11.7, 9.1], [11.75, 12.4], [8.35, 13.05], [8.6, 13.6],
    [16.45, 21.3], [15.8, 20.7], [20.5, 16.3], [18.2, 21.25], [12.2, 11.0], [9.5, 11.7], [17.55, 21.1], [18.6, 20.9], [17.8, 21.6], [19, 22]]);
  const longe = (x, z, r) => LIVRE.every(([a, b]) => Math.hypot(a - x, b - z) > r);
  const MIUDO = [['objeto.grasstuft', 10], ['objeto.treebranch', 2], ['objeto.stone', 2], ['objeto.flatstone', 1], ['objeto.pinecone', 2], ['objeto.mushroomgeneric1', 1],
    ['objeto.dandelion_ground', 2], ['objeto.nettles_ground', 2], ['objeto.largebranch', 1]].flatMap(([i, k]) => Array(k).fill(i)).filter(i => catalogo[i]);
  const FOLHAS = [0, 1, 2, 3, 4, 5].map(n => 'vegetacao.d_floorleaves_1_' + n).filter(i => catalogo[i]);
  let n = 0;
  [[7.6, 21.0, 3.4, 34], [11.2, 11.2, 3.8, 46], [17.6, 20.6, 3.0, 26]].forEach(([cx, cz, r, k]) => {
    for (let t = 0; t < k * 6 && k > 0; t++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      if (!longe(x, z, .7)) continue; obj('chao' + n++, MIUDO[Math.floor(rnd() * MIUDO.length)], x, z, Math.round(rnd() * 360)); k--; }
    for (let t = 0; t < 4; t++) { const x = cx - r + rnd() * 2 * r, z = cz - r + rnd() * 2 * r; if (longe(x, z, 1.2)) obj('tronco' + n++, 'objeto.log', x, z, Math.round(rnd() * 360)); }
    FOLHAS.length && [0, 1, 2, 3, 4, 5, 6].forEach(() => { const x = Math.floor(cx - r + rnd() * 2 * r), z = Math.floor(cz - r + rnd() * 2 * r);
      if (longe(x + .5, z + .5, .9)) obj('folha' + n++, FOLHAS[Math.floor(rnd() * FOLHAS.length)], x, z); }); });
}
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
semAtravessar(MAPA.C.G, /^(chao|folha|tronco)/);   // 19/12: nada do chão espalhado atravessa cerca ou parede
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);   // ladrilho → mundo (igual ao cena.js)
const UID = Object.fromEntries(MAPA.C.G.children.filter(o => o.userData.uid).map(o => [o.userData.uid, o]));
window.__ep57 = { UID, MAPA };   // conferência no navegador
// itens do mapa apoiados onde a sonda não mede (conferido no quadro, autorrevisão 18/12): machadinha no toco (vegetação) e rifle na emenda dos 2 ladrilhos do banco de tora
['l18', 'l21'].forEach(u => { if (UID[u]) UID[u].userData.semApoio = true; });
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
  b3.userData.tile = 'carpentry_01_24'; b3.userData.h = BANCA;   // a sonda de apoio (ep3d.js objetos) mede os itens da bancada contra o tampo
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
// 19/12 (Bruno: "iluminação/sombra fraca"): o céu (hemi) mandava mais que o sol → quadro chapado, sombra quase sumida; agora o sol manda de dia e a sombra marca
const LUZ = luzDoDia({ metade: 22, ceu: .5, sol: 1.6 });   // céu .8 → .5 e sol .74 → 1,6 (medido: com o padrão, a sombra não aparecia)
// 19/12 (Bruno: luz "artificial", forte num ponto e sem se espalhar): queda 1,3–1,4 com 7–9 de força estourava o chão junto da fonte e apagava a 3 m.
// Agora queda 1 e alcance maior, força menor e a fonte mais alta: clarão largo e suave, sem mancha; cor menos saturada
const FOGO = new THREE.PointLight('#ffad6a', 0, 14, 1); scene.add(FOGO);
LUZ.PL.color.set('#ffd29a'); LUZ.PL.decay = 1;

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
// armadilha desenhada: a caixa do desenho vai até o topo do ladrilho (a seta subia ao título); alvo invisível na altura da armadilha do jogo
const ALTA = { laco: .95, caixa: .42, gaiola: .48, gravetos: .25 };
MEUS.filter(o => o.item.startsWith('armadilha.')).forEach(o => { const g = UID[o.uid], h = ALTA[o.item.split('.')[1].replace('_fechada', '')]; if (!g || !h) return;
  const a = new THREE.Mesh(new THREE.BoxGeometry(.3, h, .3), new THREE.MeshBasicMaterial({ visible: false })), p = W(o.x, o.z, h / 2); a.position.copy(p); scene.add(a); g.userData.alvo = a; });
const aponta = (lf, ...passos) => { let o, t = 0; passos.forEach(([t0, u]) => { if (lf >= t0) { const g = u && UID[u]; o = g && g.visible ? g.userData.alvo || g : null; t = t0; } }); seta(o || null, lf - t); };
// visibilidade por take: o que não é do take some (corte entre takes, nunca dentro dele)
const TODOS = MEUS.map(o => o.uid);
const so = (...us) => { const ok = new Set(us); TODOS.forEach(u => { if (UID[u]) UID[u].visible = ok.has(u); }); };
// luz: hora do jogo move sol, céu, chão e sombra; lampião (no chão ou na mão) e fogueira são luzes pontuais nas fontes
const hora = h => LUZ.hora(h);
const lampiao = (p, k = 1, y = .9) => { LUZ.PL.intensity = 3.2 * k; LUZ.PL.distance = 11; LUZ.PL.position.set(p.x, y, p.z); };
const FOG = W(19, 22);
const fogueira = (f, k = 1) => { const t = .5 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1); FOGO.intensity = (3.4 + .5 * t) * k; FOGO.position.set(FOG.x, 1.2, FOG.z); };
const noite = () => { hemi.intensity *= .7; sun.intensity *= .5; };   // 19/12: céu .55 → .7, o clarão do lampião se funde no escuro em vez de recortar   // noite de mata: lua fraca, o lampião manda

// ---------- pontos (ladrilho do mapa) ----------
const LACO = W(8.0, 21.4), LAMP1 = W(8.55, 21.0), JUNTO1 = W(7.4, 20.4);   // 19/12: atrás e à direita do Laço (a vara do desenho do jogo cruzava as pernas dele)
const CAIXA = W(10.4, 10.4), GRAV = W(11.7, 9.9), JCAIXA = W(9.55, 10.45), JGRAV = W(11.7, 9.1);
const GAI = W(12.5, 11.7), JGAI = W(11.75, 12.4), GAI2 = W(13.6, 10.9);   // 19/12: à esquerda e um pouco à frente da Gaiola (atrás dela o desenho do jogo o tapava)
const LACO2 = W(8.9, 12.3), JLACO2 = W(8.35, 13.05), ESPIA = W(8.6, 13.6);   // T7: ele espia do lado da câmera, o Laço e o coelho acima dele no quadro (autorrevisão 18/12)
const RATOEIRA = W(17.2, 21.35), JRAT = W(16.45, 21.3), RECUA = W(15.8, 20.7);
const BANC = W(20.5, 17.0), JBANC = W(20.5, 16.3), FOGO_P = W(18.2, 21.25);
const ARVORE_GUAX = W(12.2, 11.0);   // atrás dos Gravetos, no clarão do lampião e abaixo do título (autorrevisão 18/12: no alto e escuro)
const COELHO_LACO = W(9.5, 11.7);   // T7: coelho de lado para a câmera, olhando o Laço
// lampião na mão: a luz sai do lampião, um passo à frente dele (no corpo estourava o personagem)
const lampMao = (alvo, k = .6, a = .45) => { const p = new THREE.Vector3(); (MAO.lamp && MAO.lamp.visible ? MAO.lamp : H.g).getWorldPosition(p); const dx = alvo.x - p.x, dz = alvo.z - p.z, d = Math.hypot(dx, dz) || 1;
  lampiao({ x: p.x + dx / d * a, z: p.z + dz / d * a }, k, Math.max(.45, Math.min(p.y, .8))); };

const TOMADAS = [
  // T0 gancho: 22 h, clareira do Laço, lampião no chão; a câmera desce das copas até a cenoura (fixa e legível, com seta); em "sete" corta para o plano
  // médio uma hora depois: o Laço já sem a cenoura e ele dá de ombros (autorrevisão 18/12: a cenoura encolhia dentro do plano; objeto muda de estado no corte)
  (lf, f, len, c) => { const w = x => na(0, x, len), corte = w('sete') - 2, antes = lf < corte;
    hora(antes ? 22 : 23); noite(); lampiao(LAMP1); so('p1laco', 'p1lamp', ...(antes ? ['p1cen'] : []));
    const olha = face(JUNTO1.x, JUNTO1.z, LACO.x, LACO.z);
    atua(lf, f, len, JUNTO1, antes ? olha : giro(olha, CAMV, (lf - corte - 2) / 12), antes ? [] : [[corte + 2, 's_emoteshrug']]);
    if (antes) voo(c, lf, [[0, entre(JUNTO1, LACO), 16], [40, entre(JUNTO1, LACO), 13], [corte - 6, LACO, 2.5, 1, 'p1laco'], [corte, LACO, 2.4, 1, 'p1laco']]);
    // plano médio mais alto (voz v2, 19/12): a 4,4 a cabeça dele ficava atrás do título
    else voo(c, lf, [[corte, entre(JUNTO1, LACO, .6), 5.8, 1, 'p1laco'], [len, entre(JUNTO1, LACO, .6), 6.2, 1, 'p1laco']]);
    aponta(lf, [40, 'p1cen'], [corte, null]); },
  // T1 a pergunta (sorteio por hora só no modal): o mesmo laço de cima; 22 h → 2 h (a lua cruza: sombra gira); camundongo passa ao fundo; dá de ombros em "o que guarda"
  (lf, f, len, c) => { const w = x => na(1, x, len); hora(lerp(22, 26, lf / len)); noite(); lampiao(LAMP1); so('p1laco', 'p1lamp');
    andaBicho(CAMUND, [W(5.2, 20.0), W(6.6, 19.6), W(9.6, 19.5)], lf - 10, .55, 'mouse_walk', Math.PI / 2);
    atua(lf, f, len, JUNTO1, CAMV, [[w('qual') + 2, 's_emoteshrug']]);
    voo(c, lf, [[0, entre(JUNTO1, LACO), 5.2], [len, entre(JUNTO1, LACO, .4), 6.4]]); aponta(lf, [w('armadilha'), 'p1laco'], [w('guarda') + 10, null]); },
  // T2 caixa e gravetos: 2 h 30, mata fechada; chega andando com o lampião na mão, agacha na Caixa; guaxinim espia atrás da árvore
  (lf, f, len, c) => { const w = x => na(2, x, len), chega = Math.round(len * .38); hora(26.5); noite(); so('p2cx', 'p2cxc', 'p2gr');
    poeBicho(GUAX, ARVORE_GUAX, face(ARVORE_GUAX.x, ARVORE_GUAX.z, JCAIXA.x, JCAIXA.z), 'raccoon_idle', f);
    const q = anda([W(7.2, 12.4), JCAIXA], lf, chega);
    if (!q.parou) ele(q, q.ry, 's_walk', lf, { mao: 'lamp' }); else atua(lf - chega, f, len, JCAIXA, face(JCAIXA.x, JCAIXA.z, CAIXA.x, CAIXA.z), [[0, 's_forage', true, len]], { mao: 'lamp' });
    lampMao(CAIXA, .8);
    voo(c, lf, [[0, entre(CAIXA, GRAV), 7.2], [len, entre(JCAIXA, entre(CAIXA, GRAV), .7), 6.0, 1, 'p2gr']]); aponta(lf, [w('Caixa'), 'p2cx'], [w('Gravetos'), 'p2gr'], [w('perdem'), null]); },
  // T3 a ratoeira campeã, mas só rato (T3 + T4 da v2): 3 h, acampamento no clarão da fogueira; repõe o queijo, joinha em "campeã"; em "rato" o rato branco já come e o camundongo chega
  (lf, f, len, c) => { const w = x => na(3, x, len), ate = w('campeã') - 4, rat = w('rato') - 4; hora(27); noite(); fogueira(f); so('p3rt', ...(lf >= ate ? ['p3qj'] : []), 'p3lx', 'p3pan', 'p3ga');
    if (lf >= rat) { poeBicho(RATO, W(17.55, 21.1), -Math.PI * .6, 'rat_eat', f); andaBicho(CAMUND, [W(18.6, 20.9), W(17.8, 21.6)], lf - w('camundongo') + 10, .45, 'mouse_walk'); }
    mexe(lf, f, len, JRAT, RATOEIRA, ate, [[ate + 10, 's_thumbsup']], { mao: lf < ate ? 'queijo' : null });
    voo(c, lf, [[0, entre(RATOEIRA, FOG, .5), 7.0], [ate, entre(JRAT, RATOEIRA, .5), 4.8, 1, 'p3rt'], [len, entre(JRAT, RATOEIRA, .6), 4.4, 1, 'p3rt']]); aponta(lf, [w('Ratoeira'), 'p3rt'], [rat, null]); },
  // T4 a gaiola: 3 h 30, mata fechada, lampião na mão; confere a gaiola vazia (forrageia) e dá de ombros em "mais da metade"; coelho ao longe
  (lf, f, len, c) => { const w = x => na(4, x, len), ate = w('mais da') - 6; hora(27.5); noite(); so('p2ga');   // só a Gaiola (decupagem): a Caixa ao fundo parecia flutuar sobre ele
    poeBicho(COELHO, W(13.7, 10.3), -Math.PI * .25, 'rabbit_idle', f);
    atua(lf, f, len, JGAI, giro(face(JGAI.x, JGAI.z, GAI.x, GAI.z), CAMV, (lf - ate) / 12), [[0, 's_forage', true, ate + 6], [ate + 8, 's_emoteshrug']], { mao: 'lamp' }); lampMao(GAI, .7, .8);
    voo(c, lf, [[0, entre(JGAI, W(11.5, 12.3), .5), 6.2], [w('Gaiola'), entre(JGAI, GAI, .5), 5.0, 1, 'p2ga'], [len, entre(JGAI, GAI, .45), 5.0, 1, 'p2ga']]); aponta(lf, [w('Gaiola'), 'p2ga'], [w('ainda'), null]); },
  // T5 a isca envelhece (dias depois): 5 h 30, primeira luz e névoa; tira a alface podre da gaiola e torce o nariz
  (lf, f, len, c) => { const w = x => na(5, x, len), ate = w('velha') - 4; hora(30.6); neblina(f, .16, { at: [GAI.x, 1, GAI.z], raio: 420 }); so('p2ga', 'p2gal');
    mexe(lf, f, len, JGAI, GAI, ate, [[ate + 6, 's_emotesmellbad']]);
  // 19/12: de 2,4 → 3,6 (ele cortado e o chão estourado)
  // 19/12: a Gaiola do jogo é mais alta que a malha; 3,6 cortava a cabeça no título
    voo(c, lf, [[0, entre(JGAI, GAI, .6), 4.6, 1, 'p2gal'], [ate, entre(JGAI, GAI, .5), 4.8, 1, 'p2gal'], [len, entre(JGAI, GAI, .4), 5.2, 1, 'p2ga']]); aponta(lf, [w('isca'), 'p2gal'], [ate + 6, null]); },
  // T6 as que nunca estragam: 6 h, sol nascendo dourado, bancada do acampamento; separa as três e faz joinha
  (lf, f, len, c) => { const w = x => na(6, x, len), ate = w('não'); hora(31.4); fogueira(f, .5); so(...(lf >= ate ? ['b8c'] : []), 'b8a', 'b8m', 'b6l', 'b6p', 'p3pan');   // o cereal da mão vai para o tampo (nunca dois cereais)
    atua(lf, f, len, JBANC, giro(0, CAMV, (lf - ate) / 12), [[0, 's_packbox', true, ate + 4], [ate + 6, 's_thumbsup']], { mao: lf < ate ? 'cereal' : null });
  // 19/12: de 2,4 → 3,6 (tampo pixelado, ele sem cabeça)
    voo(c, lf, [[0, entre(JBANC, W(20.5, 16.8), .65), 3.6, 1, 'b6l'], [w('Cereal'), entre(JBANC, W(20.5, 17), .6), 3.8, 1, 'b8m'], [len, entre(JBANC, BANC, .5), 4.4, 1, 'b8m']]);
    aponta(lf, [w('Alface'), 'b6l'], [w('pão'), 'b6p'], [w('Cereal'), 'b8c'], [w('amendoim'), 'b8a'], [w('manteiga'), 'b8m'], [w('não'), null]); },
  // T7 VIRADA: 6 h 30, raios na névoa da mata; ele espia de longe; o coelho cheira o cereal do Laço e vai embora; o guaxinim passa reto
  (lf, f, len, c) => { const w = x => na(7, x, len), rec = w('recusam'); hora(31.6); neblina(f, .1, { at: [LACO2.x, 1, LACO2.z], raio: 420 }); so('p2la', 'p2lac');
    const ry0 = face(COELHO_LACO.x, COELHO_LACO.z, LACO2.x, LACO2.z);   // de lado: cheira o cereal e vai embora virando aos poucos (sem giro num quadro)
    if (lf < rec) poeBicho(COELHO, COELHO_LACO, ry0, 'rabbit_idle', f); else { const q = rota([[COELHO_LACO.x, COELHO_LACO.z], [W(10.2, 11.3).x, W(10.2, 11.3).z], [W(12.2, 9.6).x, W(12.2, 9.6).z]], (lf - rec) / 30, 1.1); poeBicho(COELHO, q, giro(ry0, q.ry, (lf - rec) / 10), q.fim ? 'rabbit_idle' : 'rabbit_walk', lf - rec); }
    andaBicho(GUAX, [W(6.8, 10.2), W(9.6, 10.6), W(12.5, 10.1)], lf - 6, .9, 'raccoon_walk');
    atua(lf, f, len, ESPIA, giro(face(ESPIA.x, ESPIA.z, LACO2.x, LACO2.z), CAMV, (lf - rec - 4) / 12), [[rec + 6, 's_emoteno']]);
    voo(c, lf, [[0, entre(ESPIA, LACO2, .5), 5.0, 1], [w('coelho'), entre(ESPIA, COELHO_LACO, .45), 5.0, 1], [len, entre(ESPIA, COELHO_LACO, .45), 5.2, 1]]); aponta(lf, [w('coelho'), 'p2lac'], [rec, null]); },   // ele inteiro no quadro (v2 cortava a cabeça)
  // T8 a batata: 7 h, o mesmo Laço; agacha, tira o cereal (fica ao lado) e põe a batata
  (lf, f, len, c) => { const w = x => na(8, x, len), troca = Math.round(len * .45); hora(32); so('p2la', lf < troca ? 'p2lac' : 'p2lab', 'p2lac2');
    if (UID.p2lac2) UID.p2lac2.visible = lf >= troca;
    mexe(lf, f, len, JLACO2, LACO2, w('vinte') + 4, [[w('vinte') + 10, 's_emoteyes']], { mao: lf < troca ? 'cereal' : lf < w('vinte') ? 'batata' : null });
    if (lf >= troca && UID.p2lab) UID.p2lab.visible = lf >= w('vinte');   // a batata sai da mão e fica no Laço no mesmo quadro
    voo(c, lf, [[0, entre(JLACO2, LACO2, .5), 4.6], [len * .5, LACO2, 3.2, 1, 'p2la'], [len, entre(JLACO2, LACO2, .5), 7.0, 1, 'p2la']]); aponta(lf, [w('batata'), 'p2lab'], [w('vinte') + 10, null]); },   // fim mais alto (6,0): ele em pé encostava no título (autorrevisão 18/12)
  // T9 batata × cenoura: 7 h 30, bancada; nega para a cenoura (que apodrece no tampo) e confirma a batata
  (lf, f, len, c) => { const w = x => na(9, x, len), pod = w('mas dura'); hora(32.5); fogueira(f, .4); so('b11b', lf < pod ? 'b11c' : 'b11r', 'p3pan');
    if (lf >= pod && lf < pod + 12) puff(W(20.75, 17).x, BANCA + .05, W(20.75, 17).z, lf - pod, { n: 5, seed: 8, life: 12, size: .05, rise: .15, color: '#5a6a3a', op: .5 });
    atua(lf, f, len, JBANC, CAMV, [[w('cenoura') - 6, 's_emoteno'], [w('muito'), 's_emoteyes']], {});   // sem cenoura na mão: a do tampo é a que apodrece (mão + tampo eram duas cenouras)
  // 19/12: mais alto (tampo pixelado de perto)
    voo(c, lf, [[0, entre(JBANC, BANC, .2), 4.2, 0], [len, entre(JBANC, BANC, .2), 4.6, 0]]); aponta(lf, [w('cenoura'), lf < pod ? 'b11c' : 'b11r'], [pod, 'b11b'], [w('muito') + 10, null]); },   // sem empurrão das modais: a cabeça encostava no título; bancada e iscas ficam no meio, acima das modais
  // T10 o esquilo: 8 h, a Gaiola na mata; esquilo morto dentro (sai morto: arm-vivo), manteiga de amendoim ao lado; joinha
  (lf, f, len, c) => { const w = x => na(10, x, len), ate = w('São') + 4, abre = ate - 8; hora(33); so(lf < abre ? 'p2gaf' : 'p2ga', ...(lf >= abre ? ['p2gaq'] : []), 'p2pb');   // a Gaiola chega fechada (pegou), ele abre e o esquilo fica ao lado
    const q = anda([W(10.2, 13.6), JGAI], lf, 26); if (!q.parou) ele(q, q.ry, 's_walk', lf); else mexe(lf - 26, f, len, JGAI, GAI, ate - 26, [[ate - 20, 's_thumbsup']]);
  // 19/12: ele inteiro no quadro (cortado à esquerda)
    voo(c, lf, [[0, entre(JGAI, GAI, .4), 5.0], [ate, entre(JGAI, entre(GAI, W(13.05, 12.15), .5), .6), 4.2, 1, 'p2ga'], [len, entre(JGAI, GAI, .5), 5.6, 1, 'p2ga']]); aponta(lf, [w('esquilo') - 4, 'p2gaq']); },
  // T11 regra prática (a receita da Gaiola, T13 da v2, fica no modal lateral): 10 h, mata; isca a Gaiola com batata, levanta e vai embora; a câmera sobe; coelho ao longe
  (lf, f, len, c) => { const w = x => na(11, x, len), ate = w('manteiga'), sai = ate + 16; hora(34); so('p2ga', ...(lf >= w('batata') ? ['p2gab'] : []), 'p2ga2', 'p2pb2');   // a batata da mão vai para a Gaiola
    poeBicho(COELHO, W(10.6, 13.2), Math.PI * .35, 'rabbit_idle', f);
    if (lf < sai) mexe(lf, f, len, JGAI, GAI, ate, [], { mao: lf < w('batata') ? 'batata' : null });
    else { const q = anda([JGAI, W(10.4, 10.9), W(8.2, 8.6)], lf - sai, 999); ele(q, q.ry, 's_walk', lf); }
    voo(c, lf, [[0, entre(JGAI, GAI, .5), 3.8, 1, 'p2ga'], [ate, entre(GAI, GAI2, .5), 4.2, 1, 'p2ga'], [len, entre(GAI, GAI2, .5), 9]]); aponta(lf, [w('Gaiola'), 'p2gab'], [w('manteiga'), 'p2pb2'], [sai, null]); },
  // T12 fecho: 19 h, céu roxo, fogueira; acena de frente; guaxinim passa ao fundo; a câmera sobe às copas
  (lf, f, len, c) => { const w = x => na(12, x, len); hora(19.2); fogueira(f); so('p3pan', 'p3ga', 'p3rt', 'p3lx');
    poeBicho(GUAX, W(16.6, 21.2), face(W(16.6, 21.2).x, W(16.6, 21.2).z, FOG.x, FOG.z), 'raccoon_idle', f);   // parado à esquerda do fogo, na altura dele (autorrevisão 18/12: andando por cima da cabeça dele, junto do título; regra do bicho de fundo parado)
    atua(lf, f, len, FOGO_P, CAMV, [[w('Manda') - 6, 's_emotewavehi']]);
    voo(c, lf, [[0, entre(FOGO_P, FOG, .4), 4.2, 1], [w('Manda') + 20, entre(FOGO_P, FOG, .4), 4.6, 1], [len, entre(FOGO_P, FOG, .3), 11]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { neblina(0, 0); MAPA.atualizar(f); BICHOS.forEach(b => { b.visible = false; }); FOGO.intensity = 0; LUZ.PL.intensity = 0; seta(null, 0); if (!H) return; fn(lf, f, len, c); LUZ.sol(); }));   // o sol na direção da hora depois da câmera (o setCam o punha fixo)
