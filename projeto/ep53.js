// EP 53 — Batata — cenas 3D. Roteiro: roteiros/ep53-plantar-batata.md (v5; tomadas T0..T10 aprovadas 17/12).
// Lugar: a horta do Sandbox (assets/sandbox/horta.cena.json). O mapa entra inteiro; só o canteiro de batata, a bancada de mudas,
// os itens e o personagem mudam por tomada. Luz: o relógio do jogo (luzDoDia + umaLuz, cenarios.js).
import { THREE, PZ, pose, S, scene, cam, puff, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, sombras, umaLuz, luzDoDia, neblina } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais } from './animacoes.js';
import { vestidoCom } from './extra/zumbis.js';
import { montarSandbox, PISOS } from './cena.js';
import { rain } from './sets.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_lootlow', 's_lootmid', 's_thumbsup', 's_emoteno', 's_emoteshrug', 's_emoteyes', 's_emoteclap', 's_emotewavehi', 's_walk', 's_dig_trowel', 's_water_waterincan'));

// ---------- a horta do mapa ----------
const ler = u => fetch(u).then(r => r.json());
const CAT = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const cena = await ler('./assets/sandbox/horta.cena.json'); delete cena.clima;
cena.tamanhoReal = false;   // o tamanho do jogo é aplicado abaixo (tamanho_jogo.json), como na prévia aprovada; sem isto o cena.js redimensiona e o fator entra duas vezes
const LINHA = 27, XS = [18, 19, 20, 21, 22, 23, 24, 25, 27, 28, 29, 30, 31, 32, 33, 34];
const perto = (o, x, z) => Math.abs(o.x - x) < .3 && Math.abs(o.z - z) < .3;
// bichos do terreiro trazidos para perto do canteiro (aparecem no plano aberto)
const MUDA_BICHO = [['animal.hen', 29, 10.8, 24.4, 28.1], ['animal.rooster', 30.6, 10, 20.7, 29.1], ['animal.chick', 33, 11.6, 24.0, 28.7]];
cena.objetos = cena.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)
  && !/^vegetacao\.plantio_Potatoes_\d$/.test(o.item) && !/^objeto\.(wateringcanground|gardenhoe|gardenfork)$/.test(o.item)   // enxada e garfo do mapa cruzavam o quadro
 
  && !(o.item === 'objeto.gardenbasket_ground' && perto(o, 26, 27))
  && !/^(objeto\.(carrots_ground|cuttingboard_wood_ground))$/.test(o.item)
  && !(o.item === 'movel.carpentry_02_54') && !(o.item === 'movel.fixtures_counters_01_13' && (o.x === 9 || o.x === 10)));
for (const [it, x, z, nx, nz] of MUDA_BICHO) { const o = cena.objetos.find(o => o.item === it && perto(o, x, z)); if (o) { o.x = nx; o.z = nz; } }
const SB = await montarSandbox(cena, CAT, { x: 500, z: 500 }), C = SB.C;
// potes da cozinha no meio do tampo do balcão (tampo .864, fundo 1,55 a 2,15)
for (const o of cena.objetos) if (o.item.startsWith('objeto.jarfood')) { o.y = .864; o.z = o.z - .14; }
// objetos do mapa no tamanho do jogo (R5): maior lado do jogo = assets/pz/tamanho_jogo.json (pipeline/pz/tamanho_jogo.py)
const TAM = await ler('./assets/pz/tamanho_jogo.json');
const lado = m => Math.max(...[0, 1, 2].map(i => { let a = 1e9, b = -1e9; for (let j = i; j < m.pos.length; j += 3) { a = Math.min(a, m.pos[j]); b = Math.max(b, m.pos[j]); } return b - a; }));
for (const o of cena.objetos) { const c = CAT[o.item]?.cena, t = TAM[o.item.slice(7)], m = c?.como === 'malha' && PZ.MODELS.mesh[c.malha];
  if (o.item.startsWith('objeto.') && t && m) C.G.children.filter(g => g.userData.uid === o.uid).forEach(g => g.scale.multiplyScalar(t / (lado(m) * 1.94))); }   // a malha entra na cena em 1,94 (itemModel)
const P = (i, j) => ({ x: 500.5 + i, z: 500.5 + j });   // ladrilho (i, j) do mapa no mundo
C.chao(PISOS.grama, 0, -8, 24, -1);   // grama além da borda norte: sem canto preto na cozinha

// canteiro: sulco (terra arada do jogo) e os estágios da batata, um por quadrado
const novaPeca = fn => { const n = C.G.children.length; fn(); return C.G.children.slice(n); };
const SPR = { muda: 'vegetation_farming_01_40', medio: 'vegetation_farming_01_42', maduro: 'vegetation_farming_01_46' };
const SULCO = {}, PE = { muda: {}, medio: {}, maduro: {} };
for (const x of XS) {
  SULCO[x] = novaPeca(() => C.chao(['vegetation_farming_01_1'], x, LINHA, x, LINHA, { y: .03, encaixe: true }));
  for (const k in SPR) PE[k][x] = novaPeca(() => C.placa(SPR[k], x, LINHA, { fz: .3 }));
}
const MATO = novaPeca(() => C.placa('d_plants_1_17', 23.05, LINHA - .1, { fz: .34 }));
const ve = (ms, v) => ms.forEach(m => { m.visible = v; });
// bancada de mudas em 3D ao lado do canteiro (coisa em cima de móvel: móvel 3D) e balcão 3D da cozinha
const BANCADA = [27, 28].map(i => C.obj('carpentry_02_54', i, 26, { m3d: true }));
const BALCAO = [9, 10].map(i => C.obj('fixtures_counters_01_13', i, 2, { m3d: true }))[1];

// ---------- elenco e itens ----------
const LUZ = luzDoDia();
const cx = new THREE.Box3();
let H = null, BATATA = null, PAZINHA = null, REGADOR = null, TOPO = .75, TAMPO = .8;
const NA_BANCADA = [], NO_BALCAO = [], NA_CESTA = [], OBRA = {};
window.__TILES.push((async () => {
  H = await vestidoCom(['Dungarees', 'Shirt_Lumberjack', 'Shoes_Wellies', 'Hat_StrawHat'], scene, { hair: 'short', tintas: { Shoes_Wellies: '#4a6b45' } }); H.g.visible = false; sombras(H.g);
  for (const c of ['Food', 'WaterContainer', 'Gardening']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  // item na mão: ferramentas com a malha de mão crua do jogo (pegada na origem, como o rifle do EP55)
  await PZ.addModelos((await import('./assets/pz/armas_mao.js')).default);
  const naMao = me => { PZ.attach(H, 'Bip01_Prop1', me); me.visible = false; return me; };
  PAZINHA = naMao(PZ.propMesh('w_trowel')); REGADOR = naMao(PZ.propMesh('w_wateringcan'));
  { const me = PZ.propMesh('potato_ground'), g = new THREE.Group(), v = new THREE.Vector3(); g.add(me); g.updateMatrixWorld(true); cx.setFromObject(me).getSize(v);
    g.scale.setScalar(TAM.potato_ground / 1.94 / Math.max(v.x, v.y, v.z)); BATATA = naMao(g); }   // o osso já escala o modelo em 1,94
  const novo = n => { const m = TAM[n]; const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it);
    if (n === 'potato_ground') it.rotation.z = Math.PI / 2;   // deitada (a malha vem em pé)
    const v = new THREE.Vector3(); g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v); it.scale.multiplyScalar(m / Math.max(v.x, v.y, v.z, .001));
    g.updateMatrixWorld(true); cx.setFromObject(it); it.position.y -= cx.min.y; it.position.x -= (cx.min.x + cx.max.x) / 2; it.position.z -= (cx.min.z + cx.max.z) / 2; sombras(g); scene.add(g); g.visible = false; return g; };
  const em = (g, p, y, ry = 0) => { g.position.set(p.x, y, p.z); g.rotation.y = ry; return g; };
  await Promise.all(window.__TILES.slice(0, 1)); C.G.updateMatrixWorld(true);
  cx.setFromObject(BANCADA[0]); TOPO = cx.max.y; cx.setFromObject(BALCAO); TAMPO = cx.max.y;
  // T2: a boa e a podre, lado a lado na bancada
  NA_BANCADA.push(em(novo('potato_ground'), P(27.15, 26.2), TOPO, .5), em(novo('potato_groundrotten'), P(27.85, 26.2), TOPO, -.3));
  // T9: três cruas no balcão
  [[9.78, 1.82], [10.0, 1.9], [10.22, 1.8]].forEach(([i, j], k) => NO_BALCAO.push(em(novo('potato_ground'), P(i, j), TAMPO, k * 1.3)));
  // cesta: T0 e T10 cheia; T8 enchendo até 9
  OBRA.cesta = em(novo('gardenbasket_ground'), P(22.7, 27.35), .012, .3);
  for (let n = 0; n < 9; n++) { const a = n * 2.4, r = n < 6 ? .12 : .06; NA_CESTA.push(em(novo('potato_ground'), { x: OBRA.cesta.position.x + Math.cos(a) * r, z: OBRA.cesta.position.z + Math.sin(a) * r }, n < 6 ? .07 : .15, a)); }
  OBRA.batataChao = em(novo('potato_ground'), P(22.05, 27.5), .03, .8);
  OBRA.balde = em(novo('bucket_ground'), P(22.7, 27.75), .012);
  OBRA.regador = em(novo('wateringcanground'), P(26.0, 25.9), .012, .6);
  OBRA.composto = em(novo('compostbag'), P(25.5, 26.25), .012, -.5);
  [SB.C.G, H.g, ...NA_BANCADA, ...NO_BALCAO, ...NA_CESTA, ...Object.values(OBRA)].forEach(o => { sombras(o); umaLuz(o); });
})());

// ---------- personagem ----------
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = false; H.g.visible = true; pose(H, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(H, o.base || 0); if (H.shadow) H.shadow.visible = false;
  BATATA.visible = !!o.batata; PAZINHA.visible = !!o.pa; REGADOR.visible = !!o.regador; };
const CAMV = Math.PI / 4;
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
const atua = (lf, f, pos, ry, gestos = [], o = {}) => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, 's_idle', f * .8, { ...o, mix: m }); };
// câmera em movimento contínuo (R11): chaves [quadro, ponto, altura, perto]; perto = 1 só nos fechados (pés acima das modais)
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0, p0 = 0] = ch[k], [t1, b, h1, p1 = 0] = ch[k + 1], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0);
  camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, .45); const w = lerp(p0, p1, t);
  if (w > 0) { const de = cam.position.clone(); pesAcimaModais(H.g); cam.position.lerpVectors(de, cam.position.clone(), w); cam.updateMatrixWorld(); } };

// ---------- o que aparece em cada tomada ----------
const canteiro = (estagio, onde = () => true, sulco = true) => XS.forEach(x => { ve(SULCO[x], sulco); for (const k in SPR) ve(PE[k][x], k === estagio && onde(x)); });
const limpa = () => { canteiro(null, () => false, false); ve(MATO, false); rain(0, 0, 0, 0);
  [...NA_BANCADA, ...NO_BALCAO, ...NA_CESTA, ...Object.values(OBRA)].forEach(g => { g.visible = false; }); };
const hora = (h, k = 1.3) => { LUZ.hora(h); sun.intensity *= k; hemi.intensity *= k; };   // terra escura: campo mais claro
const colhido = x => x !== 22 && x !== 23;   // o pé colhido sai; a cesta fica no lugar dele
const cesta = n => { OBRA.cesta.visible = true; NA_CESTA.forEach((g, i) => { g.visible = i < n; }); };
const mostra = lista => lista.forEach(g => { g.visible = true; });
const CAMPO = P(25, 23), CANTEIRO = P(23, 27);

const TOMADAS = [
  // T0 uma vira nove: do alto da horta até a batata na mão
  (lf, f, len, c) => { const w = x => na(0, x, len); hora(8); canteiro('maduro', colhido); cesta(9); const p = P(22, 28);
    atua(lf, f, p, CAMV, [[w('nove') - 4, 's_thumbsup']], { batata: true });
    const d = Math.max(56, len * .6); voo(c, lf, [[0, CAMPO, 20], [20, CAMPO, 17], [d, P(22.35, 27.7), 6, 1], [len, P(22.35, 27.7), 5.4, 1]]); },
  // T1 arar: a pá abre o sulco no quadrado
  (lf, f, len, c) => { hora(8.5); canteiro(null, () => false, false); XS.filter(x => x < 22).forEach(x => ve(SULCO[x], true)); ve(SULCO[22], lf > len * .45);
    OBRA.batataChao.visible = true; const p = P(21.42, 27.08);
    ele(p, Math.PI / 2, 's_dig_trowel', f * .8, { pa: true });
    puff(P(22, 27).x - .15, .15, P(22, 27).z, lf % 26, { n: 7, seed: 4, life: 18, size: .08, rise: .25, color: '#6b4a2c', op: .8 });
    voo(c, lf, [[0, P(21.8, 27.1), 4.4, 1], [len, P(21.8, 27.1), 3.6, 1]]); },
  // T2 só inteira: anda até a bancada; a boa e a podre lado a lado
  (lf, f, len, c) => { const w = x => na(2, x, len); hora(8.75); canteiro(null); mostra(NA_BANCADA);
    const de = P(25.1, 27.1), ate = P(26.3, 26.7), q = rota([[de.x, de.z], [ate.x, ate.z]], lf / 30, VEL.s_walk);
    if (!q.fim) ele(q, q.ry, 's_walk', lf, { batata: true }); else atua(lf, f, ate, CAMV, [[w('não serve') - 2, 's_emoteno']], { batata: true });
    voo(c, lf, [[0, P(26.8, 26.5), 6.6, 1], [len, P(26.95, 26.45), 5.6, 1]]); },
  // T3 uma por quadrado: semeia abaixado, quadrado a quadrado
  (lf, f, len, c) => { hora(9); const passo = len / 4, k = Math.min(3, Math.floor(lf / passo)), t = lf - k * passo, x = 20 + k;
    canteiro('muda', i => i < x || (i === x && t > passo * .6));
    const alvo = P(x - .55, 27.1), ant = P(x - 1.55, 27.1), q = rota([[ant.x, ant.z], [alvo.x, alvo.z]], t / 30, VEL.s_walk * 1.6);
    if (k > 0 && !q.fim) ele(q, q.ry, 's_walk', lf * 1.3, { batata: true }); else ele(alvo, Math.PI / 2, 's_lootlow', t * .9, { batata: true });
    voo(c, lf, [[0, P(21, 27), 7.4], [len, P(22.2, 27), 6.6]]); },
  // T4 o mês certo: olha a fileira plantada; joinha em "Março"
  (lf, f, len, c) => { const w = x => na(4, x, len); hora(10); canteiro('muda'); mostra([OBRA.regador, OBRA.composto]);
    atua(lf, f, P(23, 28), CAMV, [[w('Março') - 2, 's_thumbsup']]);
    voo(c, lf, [[0, P(23, 27.6), 6.6, 1], [w('Março') + 36, P(23, 27.6), 6, 1], [len, P(24.8, 26.8), 10]]); },
  // T5 risco e condenada: dúvida e negativa junto da muda
  (lf, f, len, c) => { const w = x => na(5, x, len); hora(11); canteiro('muda');
    atua(lf, f, P(22, 27.95), CAMV, [[w('arriscado') - 6, 's_emoteshrug'], [w('condenada') - 4, 's_emoteno']]);
    voo(c, lf, [[0, P(22.2, 27.7), 6.8, 1], [len, P(22.2, 27.7), 6, 1]]); },
  // T6 água e chuva: rega; o dia passa e a chuva chega
  (lf, f, len, c) => { const w = x => na(6, x, len); const chuva = w('Chuva') - 6, k = sm((lf - chuva) / 18);
    hora(lerp(14, 16, clamp(lf / len))); sun.intensity *= lerp(1, .4, k); hemi.color.lerp(new THREE.Color('#aab6c6'), k); hemi.intensity *= lerp(1, .85, k);
    canteiro(lf < w('Daí') ? 'muda' : 'medio'); mostra([OBRA.balde]); const p = P(21.4, 27.05);
    ele(p, Math.PI / 2, 's_water_waterincan', f * .8, { regador: true });
    if (lf < chuva) puff(P(22, 27).x - .1, .5, P(22, 27).z, lf % 16, { n: 6, seed: 8, life: 16, size: .045, rise: -.9, color: '#8ec5ee', op: .9 });
    rain(p.x, p.z, f, k);
    voo(c, lf, [[0, P(21.9, 27), 6, 1], [chuva, P(21.9, 27), 5.4, 1], [chuva + 30, P(22.6, 26.6), 9.5], [len, P(22.6, 26.6), 10]]); },
  // T7 mato: arranca abaixado; o mato some
  (lf, f, len, c) => { hora(16); canteiro('medio'); const sai = Math.round(len * .55); ve(MATO, lf < sai);
    const de = P(21.95, 27.3), ate = P(22.42, 27.1), q = rota([[de.x, de.z], [ate.x, ate.z]], lf / 30, VEL.s_walk);
    if (!q.fim) ele(q, q.ry, 's_walk', lf); else ele(ate, Math.PI / 2, 's_lootlow', f * .8);
    if (lf >= sai && lf < sai + 18) puff(P(23, 27).x - .1, .3, P(23, 27).z, lf - sai, { n: 10, seed: 12, life: 18, size: .09, rise: .4, color: '#6f7a3a', op: .8 });
    voo(c, lf, [[0, P(22.8, 27.1), 4.4, 1], [len, P(22.8, 27.1), 3.7, 1]]); },
  // T8 colheita: de 3 até 9 na cesta; palmas
  (lf, f, len, c) => { const w = x => na(8, x, len); hora(8); canteiro('maduro', colhido);
    const n9 = w('nove'), n = lf < w('três') ? 0 : lf < w('Planta') ? 3 : Math.min(9, 4 + Math.floor((lf - w('Planta')) / Math.max(1, (n9 - w('Planta')) / 5))); cesta(n);
    const p = P(22.25, 27.75);
    if (lf < n9 + 4) ele(p, face(p.x, p.z, OBRA.cesta.position.x, OBRA.cesta.position.z), 's_lootlow', f * .8, { batata: true }); else atua(lf, f, p, CAMV, [[n9 + 4, 's_emoteclap']], { batata: true });
    voo(c, lf, [[0, P(22.5, 27.55), 4.6, 1], [n9, P(22.5, 27.55), 5, 1], [len, P(23.3, 26.7), 9]]); },
  // T9 estoque: três cruas no balcão da cozinha da própria casa
  (lf, f, len, c) => { const w = x => na(9, x, len); hora(17, 1); canteiro('maduro'); const p = P(9.15, 2.95);
    const poe = [len * .12, len * .28, len * .44]; NO_BALCAO.forEach((g, i) => { g.visible = lf >= poe[i]; });
    if (lf < len * .55) ele(p, face(p.x, p.z, P(10, 2.2).x, P(10, 2.2).z), 's_lootmid', f * .8, { batata: true });
    else atua(lf, f, p, CAMV, [[Math.round(len * .7), 's_emoteyes']]);
    voo(c, lf, [[0, P(9.65, 2.9), 6, 1], [len, P(9.65, 2.7), 4.8, 1]]); },
  // T10 fecho: acena; a câmera sobe até a horta inteira
  (lf, f, len, c) => { const w = x => na(10, x, len); hora(18); canteiro('maduro', colhido); cesta(9); const p = P(22, 28);
    atua(lf, f, p, CAMV, [[w('manda') - 4, 's_emotewavehi']]);
    voo(c, lf, [[0, P(22.35, 27.7), 5.8, 1], [len * .45, P(22.35, 27.7), 5.4, 1], [len, CAMPO, 19]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { neblina(0, 0); if (!H) return; SB.atualizar(f); limpa(); fn(lf, f, len, c); }));
