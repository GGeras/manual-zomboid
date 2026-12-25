// EP 56 — Podre vira minhoca — cenas 3D. Roteiro: roteiros/ep56-composta-minhoca.md (v3 18/12: cortada para 51–65 s; tomadas T0..T10).
// Lugar: a horta do Sandbox (assets/sandbox/horta.cena.json, cenario.horta): composteira do mapa (canto 1), cocho do terreiro com os porcos (canto 2),
// banco e fogão da casa (canto 3) e os canteiros de repolho; o açude (canto 4) é o lago() de cenarios.js. Luz: o relógio do jogo (luzDoDia + umaLuz).
import { THREE, PZ, pose, S, scene, cam, puff, prop, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, sombras, umaLuz, luzDoDia, neblina, lago, neve, nevada } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais } from './animacoes.js';
import { vestidoCom } from './extra/zumbis.js';
import { montarSandbox } from './cena.js';
import { VEG } from './vegetacao.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_lootlow', 's_emoteyes', 's_emoteshrug', 's_emoteno', 's_emotesmellbad', 's_eat1hand', 's_idlemixingbowl', 's_emoteundecided',
  's_walk', 's_packbox', 's_dig_trowel', 's_hammer', 's_hammer_low', 's_fishbait', 's_emotewavehi', 's_thumbsup'));

// ---------- a horta do mapa ----------
const ler = u => fetch(u).then(r => r.json());
const CAT = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const cena = await ler('./assets/sandbox/horta.cena.json'); delete cena.clima; cena.tamanhoReal = false;
cena.objetos = cena.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item) && !/^objeto\.(gardenhoe|gardenfork)$/.test(o.item));
// autorrevisão 18/12: itens da cozinha do mapa apoiados no tampo medido do balcão (a inspeção media 3 a 6 cm para dentro); só nesta cópia da cena
const SOBE = { jarfoodtomatoes_ground: .033, jarfoodcarrots_ground: .033, jarfoodcabbage_ground: .033, cuttingboard_wood_ground: .033, carrots_ground: .033 };   // cabbage/lettuce/corn: na mesa, y .79 do próprio mapa (o +.059 deixava o milho 5 cm no ar: inspect 18/12)
cena.objetos.forEach(o => { const k = o.item.replace(/^objeto\./, ''); if (SOBE[k] && o.y > .5) o.y = +(o.y + SOBE[k]).toFixed(3); });
// canteiro de repolho (fileira z 23): metade esquerda viçosa, metade direita murcha (fertilizante repetido, T7)
const MURCHO = VEG.plantio.Cabbages.estados.morrendo, MURCHA = MURCHO[MURCHO.length - 1];
cena.objetos.forEach(o => { if (o.item === 'vegetacao.plantio_Cabbages_6' && o.x >= 26) o.anim = MURCHA; });
const SB = await montarSandbox(cena, CAT, { x: 500, z: 500 }), C = SB.C;
// objetos do mapa no tamanho do jogo (R5): o catálogo usa um fator estimado; aqui entra o medido (malha × Lcl Scaling × scale do model × 1,94). A malha entra em 1,94 (itemModel)
{ const TJ = await ler('./assets/pz/tamanho_jogo.json');
  const lado = m => Math.max(...[0, 1, 2].map(i => { let a = 1e9, b = -1e9; for (let j = i; j < m.pos.length; j += 3) { a = Math.min(a, m.pos[j]); b = Math.max(b, m.pos[j]); } return b - a; }));
  for (const o of cena.objetos) { const c = CAT[o.item]?.cena, t = TJ[o.item.slice(7)], m = c?.como === 'malha' && PZ.MODELS.mesh[c.malha];
    if (o.item.startsWith('objeto.') && t && m) C.G.children.filter(g => g.userData.uid === o.uid).forEach(g => g.scale.multiplyScalar(t / (lado(m) * 1.94))); } }
// mesa do quintal (l16, sprite sem altura): o tampo é o y .79 em que o próprio mapa apoia repolho, milho e alface; com o topo declarado a sonda de apoio mede os três contra ele
{ const t = C.G.children.find(g => g.userData.uid === 'l16'); if (t) t.userData.h = .79; }
C.G.children.filter(g => ['l20', 'l22'].includes(g.userData.uid)).forEach(g => { g.userData.semApoio = true; });   // repolho e alface no tampo (y .79 do mapa): a sonda os confundia com a cadeira ao lado (sprite de pegada larga)
const P = (i, j) => ({ x: 500.5 + i, z: 500.5 + j });
// árvores e moitas do mapa: as que ficam entre a câmera (+x +z) e o assunto saem só naquela tomada (R10: bicho e objeto inteiros)
const UID = Object.fromEntries(cena.objetos.map(o => [o.uid, o.item]));
const ALTOS = C.G.children.filter(g => /^vegetacao\.(arvore|f_bushes)/.test(UID[g.userData.uid] || ''));
const livre = (a, r = 5) => ALTOS.forEach(g => { const dx = g.position.x + C.G.position.x - a.x, dz = g.position.z + C.G.position.z - a.z; if (dx + dz > -1 && Math.hypot(dx, dz) < r) g.visible = false; });
window.__ep56 = { C, P, SB, ALTOS, UID };
// 2ª composteira (Artesanal, camping_01_19) ao lado da do mapa; a 3ª é a Básica que ele monta na T8 (carpentry_02_116), com o fantasma verde da obra
const COMP = P(18, 9), COMP2 = P(16, 9), NOVA = P(20, 11);
// autorrevisão 18/12: na obra (T6) e na virada (T7) ele fica à direita da composteira nova, de perfil para a câmera (antes: agachado de costas)
const OBRA_P = { x: NOVA.x + .62, z: NOVA.z - .62 };
// peça sobre/dentro de móvel que é sprite do jogo (sem malha 3D): anda na direção da câmera (ortográfica: mesma posição e tamanho na tela) para ficar
// na frente do desenho; sem sombra (cairia longe) e fora da sonda de apoio (a base no desenho é a do móvel). Autorrevisão 18/12.
const DIRC = new THREE.Vector3(1, .82, 1).normalize();
const naFrente = (g, s = 1.1) => { g.position.addScaledVector(DIRC, s); g.userData.semApoio = true; g.userData.naFrente = true; return g; };
const ART = C.obj('camping_01_19', 16, 9, { w: .9, d: .9 });
const OBRA = C.obj('carpentry_02_116', 20, 11, { w: .8, d: .8 }), FANT = C.obj('carpentry_02_116', 20, 11, { w: .8, d: .8 });
FANT.traverse(m => { if (m.isMesh) { m.userData.semLuz = true; m.material = m.material.clone(); m.material.color?.set('#7dff88'); m.material.transparent = true; m.material.opacity = .6; m.material.depthWrite = false; } });

// ---------- açude (canto 4) ----------
const LG = lago(-300, 0);
const AQ = LG.at(.5, 1.6);
// autorrevisão 18/12: armadilha e pássaro à direita do pescador (de perfil), na mesma faixa da margem: acima da modal, longe da borda dela
const TRAP_P = { x: AQ.x + .2, z: AQ.z - 1.05 }, AVE_P = { x: TRAP_P.x + .02, z: TRAP_P.z + .02 }, ISCA_P = { x: AQ.x + .3, z: AQ.z - .6 };   // tamanho do jogo: a armadilha tem 87 cm e o pássaro 41 cm: um de cada lado, sem se sobrepor   // atrás da mochila do açude (não some atrás dela)

// ---------- elenco ----------
const LUZ = luzDoDia();
const cx = new THREE.Box3();
const bicho = (key, k, raca) => { const g = PZ.animalPZ(key, 1.94 * k, raca); prop(g); sombras(g); g.visible = false; return g; };
const anda = (g, p, ry, nome, q) => { g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, nome, q % Math.max(1, PZ.clipLen(nome) - 1), true); };
const PORCA = bicho('A_pig', .5, 'largeblack'), LEITOES = [0, 1, 2].map(() => bicho('A_piglet', .74, 'largeblack'));
const GALINHA = bicho('A_hen', 1, 'leghorn'), GALO = bicho('A_rooster', 1, 'leghorn'), PINTO = bicho('A_chick', .74), PERU = bicho('A_turkey', .74), VACA = bicho('A_cow', .74, 'simmental');
const BICHOS = [PORCA, ...LEITOES, GALINHA, GALO, PINTO, PERU, VACA];

let H = null, HI = null, MAO = {}, OBJ = {}, PODRES = [], MINHOCAS = [], SACOS = [], TOPO_COMP = 1, TOPO_FOGAO = .9, TOPO_COCHO = .3;
// tamanho do JOGO (R5, 18/12): maior lado = malha × Lcl Scaling × scale do model × 1,94, medido por pipeline/pz/tamanho_jogo.py (assets/pz/tamanho_jogo.json); nenhum número à mão
const TAM = await ler('./assets/pz/tamanho_jogo.json');
window.__TILES.push((async () => {
  const roupa = ['Dungarees', 'Shirt_Lumberjack', 'Hat_StrawHat', 'Gloves_LeatherGloves', 'Shoes_Wellies'];
  H = await vestidoCom(roupa, scene, { hair: 'short', tintas: { Shoes_Wellies: '#4a6b45' } }); H.g.visible = false; sombras(H.g);
  HI = await vestidoCom([...roupa.slice(0, 2), 'Jumper_RoundNeck', ...roupa.slice(2)], scene, { hair: 'short', tintas: { Shoes_Wellies: '#4a6b45' } }); HI.g.visible = false; sombras(HI.g);
  for (const c of ['Food', 'Junk', 'Gardening', 'Container', 'CookingWeapon', 'ToolWeapon', 'MaterialWeapon', 'Material', 'FishingWeapon', 'Avulso', 'LightSource']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  // item na mão: malha do jogo presa ao osso da mão (Bip01_Prop1), no tamanho do jogo (o osso já escala em 1,94)
  const naMao = (n, gira) => { const me = PZ.propMesh(n), g = new THREE.Group(), v = new THREE.Vector3(); g.add(me); if (gira) me.rotation.set(...gira); g.updateMatrixWorld(true); cx.setFromObject(me).getSize(v);
    g.scale.setScalar(TAM[n] / 1.94 / Math.max(v.x, v.y, v.z, .001)); PZ.attach(H, 'Bip01_Prop1', g); g.visible = false; return g; };
  for (const n of ['tomato_groundrotten', 'potato_groundrotten', 'apple_groundrotten', 'sandbag_ground', 'compostbag', 'fertilizer_ground', 'worm_ground', 'fishingrod_crafted']) MAO[n] = naMao(n);
  MAO.hammer = PZ.attach(H, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); MAO.hammer.visible = false;
  // objeto solto no cenário: base no chão (ou no tampo), centrado, tamanho do jogo
  const novo = (n, deita) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it); if (deita) it.rotation.z = Math.PI / 2;
    const v = new THREE.Vector3(); g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v); it.scale.multiplyScalar(TAM[n] / Math.max(v.x, v.y, v.z, .001));
    g.updateMatrixWorld(true); cx.setFromObject(it); it.position.y -= cx.min.y; it.position.x -= (cx.min.x + cx.max.x) / 2; it.position.z -= (cx.min.z + cx.max.z) / 2; sombras(g); scene.add(g); g.visible = false; return g; };
  const em = (g, p, y = .012, ry = 0) => { g.position.set(p.x, y, p.z); g.rotation.y = ry; return g; };
  await Promise.all(window.__TILES.slice(0, 1)); C.G.updateMatrixWorld(true);
  // topo medido do móvel do jogo no ladrilho (userData.tile + userData.h, como a inspeção mede)
  const topo = (i, j) => { let y = 0; const w = new THREE.Vector3(), q = P(i, j); C.G.traverse(o => { if (!o.userData.tile || typeof o.userData.h !== 'number') return; cx.setFromObject(o);
    if (cx.min.x - .05 < q.x && cx.max.x + .05 > q.x && cx.min.z - .05 < q.z && cx.max.z + .05 > q.z && !/^(floors|blends|walls|fencing|e_|vegetation)/.test(o.userData.tile)) y = Math.max(y, o.getWorldPosition(w).y + o.userData.h); }); return y; };
  TOPO_FOGAO = .8;   // fogão antigo: o h do sprite inclui a chaminé (2,07); o tampo da chapa fica a ~0,8 m console.log('EP56 topos', TOPO_COMP, TOPO_FOGAO);
  // monte de podre ao pé da composteira (T0, T4, T12): tomate, batata, repolho, milho, peixe, esterco
  const MONTE = ['tomato_groundrotten', 'potato_groundrotten', 'cabbage_groundrotten', 'corn_groundrotten', 'fishfilletrotten', 'dung_pig', 'dung_chicken', 'tomato_groundrotten'];
  MONTE.forEach((n, k) => { const a = k * 2.3, r = .12 + (k % 3) * .07; PODRES.push(em(novo(n, n === 'corn_groundrotten'), { x: COMP.x + .75 + Math.cos(a) * r, z: COMP.z + .55 + Math.sin(a) * r }, .012, a)); });
  OBJ.caixote = em(novo('potato_groundrotten'), { x: COMP.x - .7, z: COMP.z + .7 }, .012, .4);
  // cocho do terreiro (T1): batata, tomate e pão podres em cima
  const TC = topo(32, 9);   // autorrevisão 18/12: no tampo medido do cocho (antes .3 fixo: o tomate afundava 6 cm)
  OBJ.cocho = [em(novo('potato_groundrotten'), P(31.8, 9), TC), em(novo('tomato_groundrotten'), P(32.1, 9.05), TC), em(novo('breadrotten'), P(32.4, 8.95), TC, .5)];
  // banco do quintal (T2): pão, carne e queijo podres na mesinha ao lado
  OBJ.mesa = [em(novo('breadrotten'), P(4.85, 8.9), .4), em(novo('beefrotten'), P(5.1, 9.1), .4, .6), em(novo('cheeserotten'), P(5.2, 8.85), .4)];
  // fogão (T3): panela no tampo e o tomate podre ao lado
  OBJ.panela = naFrente(em(novo('saucepan_world'), P(11, 2), TOPO_FOGAO, .3), .9); OBJ.tomFogao = naFrente(em(novo('tomato_groundrotten'), P(11.25, 1.85), TOPO_FOGAO), .9);   // na chapa do fogão (sprite): antes sumia atrás do desenho
  // sacos de composto (T5) e canteiro (T6/T7)
  for (let n = 0; n < 3; n++) SACOS.push(em(novo('compostbag'), { x: COMP.x + 1.0 + n * .02, z: COMP.z + .9 - n * .3 }, .012 + 0, .2 * n));
  OBJ.fert = em(novo('fertilizer_ground'), P(25.45, 24.2), .012, .5);   // autorrevisão 18/12: ao lado dele no caminho (antes embaixo da modal)
  // obra (T8): tábuas e pregos ao lado do fantasma
  OBJ.obra = [em(novo('plank'), { x: NOVA.x + .8, z: NOVA.z + .2 }, .012, 1.4), em(novo('plank'), { x: NOVA.x + .85, z: NOVA.z + .25 }, .06, 1.5), em(novo('nails'), { x: NOVA.x + .5, z: NOVA.z + .7 })];
  // minhocas na boca da composteira nova (T9, T12): 2 → 3 → 4
  // a composteira é sprite do jogo (sem malha 3D): o fundo dela no desenho é o chão do ladrilho. Cada peça vai no ponto do fundo e anda na direção da
  // câmera (projeção ortográfica: mesma posição e tamanho na tela) para ficar na frente do desenho; sem sombra (a sombra cairia longe) e fora da sonda de apoio
  const noFundo = (g, dx, dz, ry = 0) => { g.position.set(NOVA.x + dx, .015, NOVA.z + dz); g.rotation.y = ry; return naFrente(g); };
  [[-.27, -.33], [-.07, -.38], [-.36, -.16], [-.02, -.22]].forEach(([dx, dz], n) => MINHOCAS.push(noFundo(novo('worm_ground'), dx, dz, n * 1.3 + .4)));
  OBJ.dentro = [noFundo(novo('tomato_groundrotten'), -.3, -.5, .3), noFundo(novo('potato_groundrotten'), -.06, -.55, 1.1)];
  // açude (T11): armadilha de gravetos com o pássaro morto, minhoca e caniços
  OBJ.trap = em(novo('trapstick'), TRAP_P, .012, .7); OBJ.ave = em(novo('deadbird'), AVE_P, .1, 2.2); OBJ.ave.userData.semApoio = true;   /* pássaro preso nos gravetos da armadilha (tamanho do jogo): apoiado no alto dela */ OBJ.isca = em(novo('worm_ground'), ISCA_P);
  // varanda (T13): lampião aceso
  OBJ.lamp = em(novo('lantern_hurricane'), P(5, 9), .4);
  [C.G, LG.C.G, H.g, HI.g, ...BICHOS, ...PODRES, ...MINHOCAS, ...SACOS, ...Object.values(OBJ).flat()].forEach(o => { sombras(o); umaLuz(o); });
  [...MINHOCAS, ...SACOS, ...PODRES, ...Object.values(OBJ).flat()].filter(g => g.userData.naFrente).forEach(g => g.traverse(m => { if (m.isMesh) m.castShadow = false; }));
})());

// ---------- personagem ----------
let quem = null;
const ele = (p, ry, clip, f, o = {}) => { const h = o.inverno ? HI : H; S.g.visible = false; H.g.visible = HI.g.visible = false; h.g.visible = true; quem = h;
  pose(h, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(h, o.base || 0); if (h.shadow) h.shadow.visible = false;
  for (const k in MAO) MAO[k].visible = o.mao === k; };
const CAMV = Math.PI / 4;
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL && E.PAL[k] && E.PAL[k][w] != null ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
// gesto do jogo entrando na palavra, com mistura do parado na entrada e na saída
const atua = (lf, f, pos, ry, gestos = [], o = {}, base = 's_idle') => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, base, f * .8, { ...o, mix: m }); };
// câmera em movimento contínuo (R11): chaves [quadro, ponto, altura, perto]
// chave: [quadro, ponto, altura, perto, alvoY = 1, sy = .45] (alvoY/sy: autorrevisão 18/12, plano fechado em objeto no chão sem ele cair na modal)
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0, p0 = 0, y0 = 1, s0 = .45] = ch[k], [t1, b, h1, p1 = 0, y1 = 1, s1 = .45] = ch[k + 1], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0);
  camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, lerp(s0, s1, q), lerp(y0, y1, q)); const w = lerp(p0, p1, t);
  if (w > 0 && quem) { const de = cam.position.clone(); pesAcimaModais(quem.g); cam.position.lerpVectors(de, cam.position.clone(), w); cam.updateMatrixWorld(); } };
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
const desloca = (p, dx, dz) => ({ x: p.x + dx, z: p.z + dz });

// ---------- o que aparece em cada tomada ----------
const mostra = (l, v = true) => [].concat(l).forEach(g => { if (g) g.visible = v; });
const limpa = () => { BICHOS.forEach(b => { b.visible = false; }); mostra(PODRES, false); mostra(MINHOCAS, false); mostra(SACOS, false); Object.values(OBJ).forEach(g => mostra(g, false));
  ALTOS.forEach(g => { g.visible = true; }); OBRA.visible = false; FANT.visible = false; ART.visible = true; C.G.visible = true; LG.C.G.visible = false; neve(0, 0, 0, 0); nevada(0, 0, 0, 0); };
const hora = (h, k = 1.2) => { LUZ.hora(h); sun.intensity *= k; hemi.intensity *= k; };
const na_horta = () => { C.G.visible = true; LG.C.G.visible = false; };
const no_acude = () => { C.G.visible = false; LG.C.G.visible = true; };
const ANTE = desloca(COMP, .95, -.1), RY_COMP = face(ANTE.x, ANTE.z, COMP.x, COMP.z);
const QUINTAL = P(18, 14);

const TOMADAS = [
  // T0 gancho: manhã de neblina; do alto da horta desce até a boca da composteira; solta o tomate podre e reage em "minhoca"
  (lf, f, len, c) => { const w = x => na(0, x, len); hora(7.2); neblina(f, .4, { at: [ANTE.x, .9, ANTE.z], raio: 430 });   // refino 18/12: o círculo limpo segue o personagem (antes na composteira: ele sumia na névoa) mostra(PODRES.slice(0, 3)); mostra(OBJ.caixote);
    anda(GALINHA, desloca(COMP, 1.4, -1.4), -1.2, 'hen_eat', f); anda(GALO, desloca(COMP, -1.4, 1.4), .6, 'rooster_idle', f);   // galinha atrás dele (antes em cima do pé)
    const solta = w('não é') + 4; if (lf < solta + 34) ele(ANTE, RY_COMP, 's_lootlow', Math.max(0, lf - solta) * .8, { mao: lf < solta + 14 ? 'tomato_groundrotten' : null, loop: false });
    else atua(lf, f, ANTE, RY_COMP, [[w('minhoca') - 6, 's_emoteyes']]);
    voo(c, lf, [[0, QUINTAL, 19], [46, QUINTAL, 16], [Math.max(80, solta), entre(ANTE, COMP), 4.6, 1], [len, entre(ANTE, COMP), 4.0, 1]]); },
  // T1 cocho: deposita a batata podre; a porca cheira e vira as costas; os leitões atrás
  (lf, f, len, c) => { hora(9); mostra(OBJ.cocho); const COCHO = P(32, 9), p = P(31.6, 10.1); livre(COCHO, 11);
    const sai = Math.round(len * .45); const PP = desloca(COCHO, .9, .9);
    if (lf < sai) anda(PORCA, PP, face(PP.x, PP.z, COCHO.x, COCHO.z), 'pig_idle', f); else { const t = (lf - sai) / 30, d = Math.min(t * 1.1, 1.6); anda(PORCA, desloca(PP, d * .8, d * .6), face(0, 0, .8, .6), 'pig_walk', lf); }
    LEITOES.forEach((g, k) => anda(g, desloca(COCHO, 1.8 + k * .5, 1.8 - k * .3), 2.2 + k * .4, k % 2 ? 'piglet_idle' : 'piglet_eat', f + k * 13));
    if (lf < 30) ele(p, face(p.x, p.z, COCHO.x, COCHO.z), 's_lootlow', lf * .8, { mao: lf < 14 ? 'potato_groundrotten' : null, loop: false });
    else atua(lf, f, p, CAMV, [[sai, 's_emoteshrug']]);
    voo(c, lf, [[0, entre(p, COCHO), 5.4, 1], [len, entre(PP, COCHO, .3), 4.8, 1]]); },
  // T2 comer × panela (fundidas): ao lado do fogão antigo, de frente, come a maçã podre e sente o gosto; em "panela" a câmera desliza para a panela no fogão
  (lf, f, len, c) => { const w = x => na(2, x, len); hora(12.5); mostra([OBJ.panela, OBJ.tomFogao]); const FG = P(11, 2), p = P(11.0, 3.05);   // autorrevisão 18/12: à esquerda da frente do fogão (antes na frente dele: a panela sumia atrás do corpo)
    ele(p, CAMV, 's_eat1hand', f * .8, { mao: 'apple_groundrotten' });   // 18/12: a maçã sem EatType usa Eat1Hand = Bob_IdleEating1Hand no jogo (antes s_eatbowl, a da tigela com colher)
    // autorrevisão 18/12: 2 planos na fala de ~6 s — ele comendo (perto) → em "panela" a câmera desliza e fecha no fogão com a panela
    voo(c, lf, [[0, desloca(p, -.2, -.3), 4.5, 1], [w('panela') - 6, desloca(p, -.2, -.3), 4.2, 1], [w('panela') + 12, entre(FG, p, .2), 2.9], [len, entre(FG, p, .2), 2.8]]); },
  // T3 duas semanas: lapso de 3 dias do alto, sem o personagem; o monte de podre encolhe; galinha e pintinho mudam de lugar a cada dia
  (lf, f, len, c) => { const t = clamp(lf / len), dia = Math.floor(t * 3), h = 6 + ((t * 3) % 1) * 11;   // refino voz real: o último dia fecha às 17 h (antes 21 h: laranja saturado) hora(h, 1.1);
    PODRES.forEach((g, k) => { g.visible = k < 8 - Math.floor(t * 8); });
    anda(GALINHA, desloca(COMP, [1.6, -.8, 2.4][dia], [1.4, 2.0, .2][dia]), dia * 2, 'hen_eat', f); anda(PINTO, desloca(COMP, [2.2, .4, 1.2][dia], [2.0, 2.6, 2.2][dia]), dia * 1.7, 'chick_eat', f);
    voo(c, lf, [[0, desloca(COMP, .6, .6), 7.5], [len, desloca(COMP, .6, .6), 6.5]]); },
  // T4 tirar o composto: enche o saco na composteira cheia e fecha; os sacos empilham; a vaca atrás da cerca
  (lf, f, len, c) => { const w = x => na(4, x, len); hora(10); const p = desloca(COMP, .95, .2), ry = face(p.x, p.z, COMP.x, COMP.z);
    anda(VACA, P(23.5, 6.8), -2.2, 'cow_idle', f); const n = lf < w('cada saco') ? 1 : lf < w('dez') ? 2 : 3; SACOS.forEach((g, k) => { g.visible = k < n; });
    if (lf < len * .55) ele(p, ry, 's_lootlow', f * .8, { mao: 'sandbag_ground' }); else ele(p, ry, 's_packbox', (lf - len * .55) * .8, { loop: false });
    // autorrevisão 18/12: 2 planos — ele enchendo o saco na composteira → em "cada saco" fecha nos sacos empilhando (1 → 2 → 3)
    const B = w('cada saco') - 6, SC = desloca(COMP, 1.0, .55);
    voo(c, lf, [[0, desloca(COMP, .8, .5), 6.0, 1], [B, desloca(COMP, .75, .5), 5.6, 1], [B + 18, SC, 3.9, 1, .5], [len, SC, 3.7, 1, .5]]); },
  // T5 composto × fertilizante (fundidas): aduba o repolho viçoso com composto; em "fertilizante" passa ao canteiro murcho e aduba de novo; câmera aberta nos dois
  (lf, f, len, c) => { const w = x => na(5, x, len); hora(11); const A1 = P(25.1, 23.75), A2 = P(26.5, 23.75), troca = w('fertilizante') - 8, RYD = face(0, 0, 1, -1); mostra(OBJ.fert, lf < troca);   // o saco de fertilizante sai do chão quando ele o pega; autorrevisão 18/12: cava de perfil, o pé de repolho à direita dele (antes de costas)
    if (lf < troca) { ele(A1, RYD, 's_dig_trowel', f * .8, { mao: 'compostbag' }); puff(A1.x + .5, .15, A1.z - .5, lf % 24, { n: 6, seed: 4, life: 18, size: .07, rise: .25, color: '#4a3424', op: .8 }); }
    else { const q = rota([[A1.x, A1.z], [A2.x, A2.z]], (lf - troca) / 30, VEL.s_walk); if (!q.fim) ele(q, q.ry, 's_walk', lf, { mao: 'fertilizer_ground' }); else if (lf < w('matar') - 2) ele(A2, RYD, 's_dig_trowel', f * .8, { mao: 'fertilizer_ground' }); else atua(lf, f, A2, CAMV, [[w('matar') - 2, 's_emoteshrug']]); }
    voo(c, lf, [[0, P(25.8, 23.4), 7.4, 1], [len, P(25.8, 23.3), 8.6]]); },
  // T6 montar: fantasma verde no lugar; martela de perfil à direita da obra e a composteira se firma; leitão curioso
  (lf, f, len, c) => { const w = x => na(6, x, len); hora(14); mostra(OBJ.obra); const PRONTA = Math.round(len * .75); OBRA.visible = lf >= PRONTA; FANT.visible = lf < PRONTA;
    anda(LEITOES[0], desloca(NOVA, 2.2, 1.6), 3.6, 'piglet_idle', f);
    const p = OBRA_P, ry = face(p.x, p.z, NOVA.x, NOVA.z);   // autorrevisão 18/12: à direita da obra, de perfil (antes à esquerda, embaixo da receita)
    // martela agachado (s_hammer_low), na altura da caixa baixa (R6; antes de pé, batendo no ar); as últimas marteladas firmam a peça (sem o joinha de pé: evita o salto agachado → em pé)
    ele(p, ry, 's_hammer_low', f * .8, { mao: 'hammer' });
    if (lf < PRONTA) puff(NOVA.x + .25, .4, NOVA.z - .25, lf % 20, { n: 4, seed: 11, life: 14, size: .05, rise: .1, color: '#c9a878', op: .8 });
    else puff(NOVA.x, .3, NOVA.z, lf - PRONTA, { n: 12, seed: 13, life: 24, size: .18, rise: .5, color: '#cdb48c', op: .6 });
    // 2 planos: aberto com o fantasma, as tábuas e os pregos → em "Carpintaria" fecha na obra, com ele e a caixa à direita da receita lateral
    const B = w('Carpintaria') - 6, M = entre(p, NOVA), MD = desloca(M, -.07, .07);
    voo(c, lf, [[0, desloca(M, .2, .2), 5.6], [B, desloca(M, .2, .2), 5.3], [B + 16, MD, 4.3], [len, MD, 4.1]]); },
  // T7 a virada (nível A): de perfil, põe as 2 minhocas frescas no fundo da caixa; em "cada" a câmera fecha na boca: 2 → 3 → 4, um podre some a cada minhoca nova
  (lf, f, len, c) => { const w = x => na(7, x, len); hora(15); const p = OBRA_P, ry = face(p.x, p.z, NOVA.x, NOVA.z);
    const s0 = Math.max(0, w('duas') - 4), d2 = s0 + 14, d3 = w('mais uma'), d4 = Math.min(len - 24, d3 + 14);   // larga as 2 no fundo da caixa; cada podre que some vira +1
    const n = lf < d2 ? 0 : lf < d3 ? 2 : lf < d4 ? 3 : 4; MINHOCAS.forEach((g, k) => { g.visible = k < n; });
    OBJ.dentro.forEach((g, k) => { g.visible = lf < (k ? d4 : d3); });
    [d3, d4].forEach((t0, k) => { if (lf >= t0 && lf < t0 + 18) puff(NOVA.x + [-.3, -.06][k] + .6, .55, NOVA.z + [-.5, -.55][k] + .6, lf - t0, { n: 6, seed: 21 + k, life: 16, size: .06, rise: .15, color: '#5a4630', op: .7 }); });
    anda(GALO, desloca(NOVA, .1, 1.0), .5, 'rooster_idle2', f);
    if (lf < s0) ele(p, ry, 's_idle', f * .8, { mao: 'worm_ground' });
    else if (lf < d2 + 20) ele(p, ry, 's_lootlow', (lf - s0) * .8, { mao: lf < d2 ? 'worm_ground' : null, loop: false });
    else atua(lf, f, p, ry, [[d3 + 6, 's_emoteyes']]);
    const B = w('cada') - 4, M = entre(p, NOVA, .42), BOCA = desloca(NOVA, .3, -.3);   // refino voz real: a câmera fecha na boca já com ele dentro do quadro (antes cortado pela borda direita)
    voo(c, lf, [[0, M, 3.6], [B, M, 3.5], [B + 18, BOCA, 3.0, 0, .3, .42], [len, BOCA, 2.9, 0, .3, .42]]); },
  // T8 inverno: o mesmo canto com neve caindo e o quintal branco; nega devagar; galinhas encolhidas
  (lf, f, len, c) => { const w = x => na(8, x, len); LUZ.hora(15); sun.intensity *= .55; hemi.color.set('#c4d2ec'); hemi.intensity *= 1.1;   // refino 18/12: inverno mais claro, o personagem é o ponto mais claro (portão 1)
    sun.color.set('#cfdcf5');
    neve(COMP.x, COMP.z, f, 1); nevada(COMP.x, COMP.z, f, 1); anda(GALINHA, desloca(COMP, 2.6, -.6), -2.4, 'hen_idle', f); anda(PINTO, desloca(COMP, 2.9, -.3), -2.6, 'chick_idle', f);
    atua(lf, f, desloca(COMP, .5, 1.3), CAMV, [[w('inverno') - 4, 's_emoteno']], { inverno: true });
    voo(c, lf, [[0, desloca(COMP, 1.5, 1), 9.2], [len, desloca(COMP, 1, 1), 8.0]]); },
  // T9 açude no fim de tarde: minhoca no anzol; armadilha de gravetos com o pássaro ao lado dele (mesma profundidade, fora da área da modal); peru ao longe
  (lf, f, len, c) => { no_acude(); hora(17.4, 1.1); mostra([OBJ.trap, OBJ.ave, OBJ.isca]); LG.atualizar?.(f); anda(PERU, desloca(AQ, -4.5, 1.5), 1.2, 'turkey_idle', f);
    const w = x => na(9, x, len); ele(AQ, face(0, 0, 1, -1), 's_fishbait', f * .8, { mao: 'fishingrod_crafted' });   // autorrevisão 18/12: de perfil (antes de costas)
    // 2 planos: ele iscando a vara → em "na armadilha" a câmera desliza para a armadilha com o pássaro, à direita dele e acima da modal
    const B = w('na armadilha') - 6, PA = desloca(AQ, .2, -.2), TR = entre(entre(TRAP_P, AVE_P), AQ, .42);   // refino voz real: o pescador não sai cortado do quadro
    voo(c, lf, [[0, PA, 3.8], [B, PA, 3.6], [B + 18, TR, 3.0, 0, .25, .42], [len, TR, 2.9, 0, .25, .42]]); },
  // T10 regra + fecho (fundidas): entardecer, lampião aceso no chão ao lado da composteira (minhocas fora: no plano aberto liam como sobre a borda); deposita o último podre, acena de frente e a câmera sobe até o quintal
  (lf, f, len, c) => { const w = x => na(10, x, len); const h = lerp(18.2, 18.9, lf / len); hora(h); mostra([OBJ.lamp]); OBJ.lamp.position.set(NOVA.x + .8, .012, NOVA.z + .1); LUZ.lampiao(OBJ.lamp, h + 1);
    anda(PORCA, P(31, 10.6), 2.4, 'pig_sit', f); anda(GALINHA, desloca(NOVA, 1.6, -.4), 1.6, 'hen_eat', f);   // autorrevisão 18/12: bicho de fundo comendo (antes andava no lugar)
    const p = desloca(NOVA, -.85, .35), ry = face(p.x, p.z, NOVA.x, NOVA.z);
    if (lf < 34) ele(p, ry, 's_lootlow', lf * .8, { mao: lf < 14 ? 'tomato_groundrotten' : null, loop: false }); else atua(lf, f, p, CAMV, [[w('Manda') - 4, 's_emotewavehi']]);
    voo(c, lf, [[0, entre(p, NOVA), 4.2, 1], [w('Manda') + 20, entre(p, NOVA), 4.4, 1], [len, P(18, 12), 20]]); },
];
run(TOMADAS.map((fn, k) => (lf, f, len, c) => { neblina(0, 0); if (!H) return; SB.atualizar(f); limpa(); na_horta(); S.g.visible = H.g.visible = HI.g.visible = false; quem = null; OBRA.visible = k >= 7; fn(lf, f, len, c); }));   // a 3ª composteira só existe depois da obra (T6)
window.__ep56.M = () => MINHOCAS.map(g => [g.visible, +g.position.x.toFixed(2), +g.position.y.toFixed(2), +g.position.z.toFixed(2), g.scale.x]);
