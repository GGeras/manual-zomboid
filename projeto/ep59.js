// EP 59 — A vaca pede o dobro — cenas 3D. Roteiro: roteiros/ep59-cercado-vaca.md (v1; decisões do Bruno 18/12: gancho "8 vezes", T10 cortada; 2ª rodada: ≤65 s, 12 tomadas).
// Lugar: a fazenda do Sandbox (assets/sandbox/fazenda.cena.json), montada por montarSandbox. Pontos: chiqueiro (cerca ripada, x 22..33 × z 36..43),
// cercado das vacas (cerca de madeira, x 2..17 × z 20..32), galinheiro e ovelhas; T1 no pátio de abate (patioAbate de cenarios.js, carne na mesa, sem abate).
// Luz: o relógio do jogo (luzDoDia + umaLuz): 10 h → 16 h 40 (autorrevisão 18/12: horas puxadas para o personagem ser o ponto claro; sem voltar no tempo); o lampião aceso no fecho. A vaca e o bezerro "no lugar errado" ficam no chiqueiro até a T8.
// Grade de quadrados no chão: não existe no catálogo nem foi achada no jogo pronta → a área vai só pela modal (decisão do Bruno). Som de porco: sem som (nenhum no catálogo).
import { THREE, PZ, pose, S, scene, cam, puff, U } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, sombras, umaLuz, luzDoDia, neblina, fazenda, patioAbate, semAtravessar } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais, apoiaNoChao } from './animacoes.js';
import { montarSandbox, PAREDES } from './cena.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_walk', 's_lootlow', 's_lootmid', 's_lookdown', 's_petcow', 's_petpig', 's_petpig_small', 's_squat_in', 's_squatloop', 's_squat_out',
  's_emoteshrug', 's_emoteundecided', 's_emoteyes', 's_emoteno', 's_emotewavehi'));

// ---------- a fazenda do mapa ----------
const ler = u => fetch(u, { cache: 'no-store' }).then(r => r.json());
const CAT = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const cena = await ler('./assets/sandbox/fazenda.cena.json'); delete cena.clima;
// vacas e porcos saem do mapa: este episódio move cada um (os do mapa voltam no mesmo lugar); galinhas, ovelhas e o cachaço ficam como o mapa tem
// árvores e moitas do lado da câmera (sul do chiqueiro e do cercado das vacas, porteira) tapavam o assunto: saem só neste vídeo
const TAPA = new Set(['l288', 'l261', 'l293', 'l271', 'l270', 'l292', 'l332', 'l366', 'l433', 'l279', 'l363', 'l378']);
const MEUS = new Set(['l104', 'l105', 'l106', 'l107', 'l108', 'l109', 'l132', 'l133', 'l134', 'l135', 'l137', 'l64']);   // l64: a ovelha do celeiro (junto do bezerro e da vaca) sai: um bicho por cercado
// 19/12 (Bruno): "cada cercado com apenas 1 tipo de espécie, raças e idades diferentes; mais filhotes; o cercado dos bovinos de cerca de metal".
// • cercado das vacas (x 2..17 × z 20..32): a cerca de tábuas vira a de arame farpado do jogo (2ª rodada; na 1ª era a grade de ferro)
// • cercado PEQUENO de arame farpado (x 12..15 × z 34..37 = 16 quadrados, abaixo dos 80 da vaca): a vaca e o bezerro do gancho ficam nele (antes: no chiqueiro, com os porcos)
//   porteira de ferro do jogo nos dois lados do corredor (cercado pequeno → cercado grande), para a T10
// • perus saem do galinheiro para um cercado de alambrado só deles (x 46..51 × z 26..32 = 42 quadrados), com perua e peruzinhos
const NA = (x0, x1, z0, z1) => o => o.x >= x0 && o.x <= x1 && o.z >= z0 && o.z <= z1;
const NO_PEQ = NA(11.5, 17.2, 33.2, 38.8), NO_PERU = NA(45.5, 56, 25.5, 38);   // o lado da câmera (+x+z) do cercado dos perus também sai
cena.objetos = cena.objetos.filter(o => !(/^vegetacao\./.test(o.item) && (NO_PEQ(o) || NO_PERU(o))));
// 19/12 (Bruno, 2ª rodada: "deve ser um cercado de ARAME FARPADO, igual é utilizado no jogo"): a cerca de arame farpado do jogo
// (entity BarbedWireFence: fencing_01_20 face W / fencing_01_21 face N, só os fios) com o mourão de madeira do jogo (fencing_01_19) em cada vértice
PAREDES.cerca_farpada = { nome: 'Cerca de arame farpado', grupo: 'Cercas', w: 'fencing_01_20', n: 'fencing_01_21', jw: null, jn: null, pw: null, pn: null, poste: 'fencing_01_19', posteSempre: 1, cerca: 1, cor: '#3a2c22' };
cena.paredes.forEach(w => { if (w.tex === 'cerca_madeira' && w.x >= 2 && w.x <= 17 && w.z >= 20 && w.z <= 32) w.tex = 'cerca_farpada'; });
cena.paredes = cena.paredes.filter(w => !(w.lado === 'n' && w.z === 32 && (w.x === 13 || w.x === 14)));   // vão da porteira do cercado grande
for (let x = 12; x <= 15; x++) { if (x !== 13 && x !== 14) cena.paredes.push({ x, z: 34, andar: 0, lado: 'n', tex: 'cerca_farpada' }); cena.paredes.push({ x, z: 38, andar: 0, lado: 'n', tex: 'cerca_farpada' }); }
for (let z = 34; z <= 37; z++) [12, 16].forEach(x => cena.paredes.push({ x, z, andar: 0, lado: 'o', tex: 'cerca_farpada' }));
// 19/12 (Bruno, 53 s): o corredor entre as 2 porteiras (z 32..34) ficava aberto dos lados → cerca de arame farpado nos dois lados, como um brete
for (let z = 32; z <= 33; z++) [13, 15].forEach(x => cena.paredes.push({ x, z, andar: 0, lado: 'o', tex: 'cerca_farpada' }));
for (let x = 46; x <= 51; x++) { cena.paredes.push({ x, z: 26, andar: 0, lado: 'n', tex: 'cerca_tela' }); if (x !== 48 && x !== 49) cena.paredes.push({ x, z: 33, andar: 0, lado: 'n', tex: 'cerca_tela' }); }
for (let z = 26; z <= 32; z++) [46, 52].forEach(x => cena.paredes.push({ x, z, andar: 0, lado: 'o', tex: 'cerca_tela' }));
const ob = (uid, item, x, z, o = {}) => cena.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
ob('e59g1', 'objeto.porteira_ferro', 13, 32, { w: 2 }); ob('e59g2', 'objeto.porteira_ferro', 13, 34, { w: 2 }); ob('e59g3', 'objeto.porteira_ferro', 48, 33, { w: 2 });
// 19/12 (Bruno, 53 s: "revise o cercado à parte"): o cocho ao longo da cerca leste (rot 1), fora do caminho da vaca na T10 (antes, atravessado no
// meio do cercado, a vaca passava por dentro dele)
ob('e59c1', 'objeto.cocho_comida', 15.2, 35, { rot: 1 });
 ob('e59c2', 'objeto.cocho_comida', 47, 27); ob('e59c3', 'objeto.cocho_agua', 51, 31, { rot: 1 });
Object.assign(cena.objetos.find(o => o.uid === 'l151'), { x: 48.6, z: 29.6, giro: [0, 250, 0] });
ob('e59t1', 'animal.poult', 49.6, 30.4, { giro: [0, 200, 0] }); ob('e59t2', 'animal.poult', 50.2, 29.7, { giro: [0, 120, 0] }); ob('e59t3', 'animal.poult', 47.8, 30.6, { giro: [0, 300, 0] });
ob('e59h1', 'animal.chick', 41.6, 30.4, { giro: [0, 60, 0] }); ob('e59h2', 'animal.chick', 38.6, 29.9, { giro: [0, 210, 0] });
ob('e59l1', 'animal.lamb-friesian', 27.2, 26.6, { giro: [0, 160, 0] });
cena.objetos = cena.objetos.filter(o => !MEUS.has(o.uid) && !TAPA.has(o.uid) && !/^(personagem|zumbi)\./.test(o.item));
const doMapa = uid => cena.objetos.find(o => o.uid === uid);
// T3: cada bicho de 40 comendo (clipe do jogo); a perua no cercado dos perus
Object.assign(doMapa('l142'), { anim: 'animacao.hen_eat' }); Object.assign(doMapa('l120'), { anim: 'animacao.sheep_eat', giro: [0, 135, 0] });
cena.objetos.push({ uid: 'e59p', item: 'animal.turkey-perua', categoria: 'animal', x: 49.6, z: 28.0, andar: 0, rot: 0, w: 1, d: 1, giro: [0, 135, 0], anim: 'animacao.turkey_eat' });   // 19/12: no cercado dos perus
// autorrevisão 18/12 (ângulo/cenário): perto do chiqueiro e no alto a câmera via o vazio preto além da borda do mapa (z > 45) → a grama do jogo
// continua 8 ladrilhos em volta, só neste vídeo (o mapa travado não muda); 20/12 (mega revisão): 24 a 34 ladrilhos — no alto da T7 ainda se via o vazio preto
{ const tem = new Set(cena.pisos.map(p => p.x + ',' + p.z)); for (let x = -24; x < 84; x++) for (let z = -24; z < 80; z++) if (!tem.has(x + ',' + z)) cena.pisos.push({ x, z, andar: 0, tex: 'grama' }); }
const ESC = {};   // 19/12 (naturalizar): uid → escala, aplicada depois de montar e antes do semAtravessar
// chão dos cercados (Bruno 19/12: "cenários muito lisos/planos"; "sempre 3D, cenário principalmente"): malhas 3D baixas do jogo espalhadas
// (tufo de grama, pedra, pedra chata, dente-de-leão, urtiga), sorteio fixo, longe de bicho, cocho, porteira e cerca (≥ 0,5 da linha da cerca)
{ let sem = 5903; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  const OCUP = cena.objetos.filter(o => /^(animal|objeto)\./.test(o.item)).map(o => [o.x + .5, o.z + .5]);
  const pode = (x, z) => OCUP.every(([a, b]) => Math.hypot(a - x, b - z) > .9) && Math.abs(x - Math.round(x)) > .2 && Math.abs(z - Math.round(z)) > .2;
  const MIUDO = [['objeto.grasstuft', 7], ['objeto.stone', 2], ['objeto.flatstone', 2], ['objeto.dandelion_ground', 2], ['objeto.nettles_ground', 1]].flatMap(([i, k]) => Array(k).fill(i)).filter(i => CAT[i]);
  let n = 0;
  [[22.3, 32.7, 36.3, 42.7, 34], [2.3, 16.7, 20.3, 31.7, 60], [12.3, 15.7, 34.3, 37.7, 8], [17, 34, 24, 35, 40]].forEach(([x0, x1, z0, z1, k]) => {
    for (let t = 0; t < k * 8 && k > 0; t++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0); if (!pode(x, z)) continue;
      const uid = 'chao' + n++; ob(uid, MIUDO[Math.floor(rnd() * MIUDO.length)], x, z, { giro: [0, Math.round(rnd() * 360), 0] }); ESC[uid] = .65 + rnd() * .7; k--; } });
  // closes da T3 (ovelha, galinha, perua): um anel perto do bicho, senão o quadro fechado ficava só na terra lisa
  [[27, 28.7], [41, 28.5], [50.1, 28.5]].forEach(([cx, cz]) => { for (let t = 0, k = 7; t < 60 && k > 0; t++) { const a = rnd() * Math.PI * 2, d = 1 + rnd() * .9, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    if (Math.abs(x - Math.round(x)) < .2 || Math.abs(z - Math.round(z)) < .2) continue; ob('chao' + n++, MIUDO[Math.floor(rnd() * MIUDO.length)], x - .5, z - .5, { giro: [0, Math.round(rnd() * 360), 0] }); k--; } }); }
// fazenda viva (Bruno 19/12: "falta vegetação na fazenda, feno, ferramentas/objetos"): malhas 3D do jogo (fardo e tufo de feno, balde, ancinho, enxada,
// foice, caixote, saco) nos cantos dos cercados e no corredor entre curral e chiqueiro; mudas e plantas do jogo (desenho, sem malha 3D) do lado de
// fora das cercas, no fundo (−x/−z), nunca do lado da câmera
{ let sem = 5911; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; }, g = () => ({ giro: [0, Math.round(rnd() * 360), 0] });
  const F = (uid, it, x, z, o = {}) => CAT[it] && ob(uid, it, x, z, { ...g(), ...o });
  [[2.6, 20.6], [3.5, 20.5], [16.3, 20.6], [2.6, 31.3], [11.2, 36.2], [22.6, 42.4], [32.4, 36.5]].forEach(([x, z], k) => { F('feno' + k, 'objeto.haybale_ground', x, z); ESC['feno' + k] = .88 + rnd() * .22; });
  let n = 0; [[2.5, 16.5, 20.5, 31.5, 14], [12.4, 15.6, 34.4, 37.6, 4], [22.4, 32.6, 36.4, 42.6, 10]].forEach(([x0, x1, z0, z1, k]) => {
    for (let t = 0; t < 40 && k > 0; t++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0); if (Math.abs(x - Math.round(x)) < .2 || Math.abs(z - Math.round(z)) < .2) continue; const uid = 'tufo' + n++; F(uid, 'objeto.haytuft', x, z); ESC[uid] = .6 + rnd() * .8; k--; } });
  F('ferr1', 'objeto.rake', 18.3, 33.5); F('ferr2', 'objeto.gardenhoe', 18.7, 34.3); F('ferr3', 'objeto.handscythe', 19.4, 33.7); F('ferr4', 'objeto.leafrake', 20.6, 34.6);
  // 19/12 (Bruno): caixote e saco saíram (no meio do caminho, fora do tamanho do jogo)
  F('ferr7', 'objeto.bucket_ground', 22.7, 36.7); F('ferr8', 'objeto.bucket_ground', 16.4, 31.4);
  const MUDA = ['riverbirch', 'dogwood', 'redmaple', 'yellowwood', 'americanlinden'].map(e => 'vegetacao.arvore_' + e + '_muda'), PL = [0, 1, 2, 3, 8, 9, 16, 17].map(k => 'vegetacao.d_plants_1_' + k);
  [[3, 18.6], [7, 18.4], [11, 18.7], [15, 18.5], [0.6, 23], [0.5, 27.5], [0.7, 31], [20.6, 38], [20.5, 41.5], [25, 34.8], [29.5, 35]].forEach(([x, z], k) => F('muda' + k, MUDA[k % MUDA.length], x, z));
  [[5, 19.2], [9.5, 19], [13.5, 19.3], [1.2, 25], [1.3, 29.5], [21.2, 39.6], [27, 35.4], [31.8, 35.3]].forEach(([x, z], k) => F('planta' + k, PL[k % PL.length], Math.floor(x), Math.floor(z))); }
// chão por ladrilho na área dos takes (x 0..36 × z 18..46): na grama, tufos de grama 3D do jogo; na terra dos cercados, tufo de feno e pedras;
// no caminho de terra, pedra de vez em quando. Longe de bicho e objeto (o mesmo OCUP), fora das linhas de cerca
// 19/12 (Bruno, 25 s: "ambientação repetindo objetos iguais demais, naturalize"): o chão vai em MANCHAS (ruído suave por ladrilho, sorteio fixo) —
// touceira cheia num lugar, gramado limpo no outro —; cada touceira de uma espécie do jogo (tufo de grama, dente-de-leão, urtiga, raro trevo,
// graveto ou galho) com tamanho e giro variados; as plantas do desenho do jogo em grupos (erva baixa, folhagem, flores, seca) e nunca o mesmo desenho
// em ladrilhos vizinhos (antes: 1 a 2 tufos iguais em metade dos ladrilhos e 8 desenhos sorteados por igual = o mesmo quadro repetido)
{ let sem = 5923; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  const hs = (x, z, k) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(z | 0, 668265263) ^ Math.imul(k, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const ruido = (x, z, s, k) => { const fx = x / s, fz = z / s, ix = Math.floor(fx), iz = Math.floor(fz), u = sm(fx - ix), v = sm(fz - iz);
    return lerp(lerp(hs(ix, iz, k), hs(ix + 1, iz, k), u), lerp(hs(ix, iz + 1, k), hs(ix + 1, iz + 1, k), u), v); };
  const OC = cena.objetos.filter(o => /^(animal|objeto)\./.test(o.item) && !/^(chao|tufo|feno|ferr)/.test(o.uid)).map(o => [o.x + .5, o.z + .5]);
  const livre = (x, z) => OC.every(([a, b]) => Math.hypot(a - x, b - z) > .9);
  const cercado = (x, z) => (x > 2 && x < 17 && z > 20 && z < 32) || (x > 22 && x < 33 && z > 36 && z < 43) || (x > 12 && x < 16 && z > 32 && z < 38);
  const ERVA = [0, 1, 2, 3, 4, 5, 6, 7, 38, 39, 48, 49, 50], FOLHA = [16, 17, 20, 21, 23, 32, 33, 34, 35, 51, 52, 53, 54, 55], FLOR = [24, 25, 26, 27, 28, 29, 30, 31, 40, 41, 42, 43, 57, 58, 59, 61, 62, 63], SECA = [8, 9, 10, 11, 13, 14, 15];
  const DES = {};   // ladrilho → desenho (nenhum vizinho repete)
  const especie = s => s < .5 ? 'objeto.grasstuft' : s < .7 ? 'objeto.dandelion_ground' : s < .84 ? 'objeto.nettles_ground' : s < .9 ? 'objeto.fourleafclover_ground' : s < .96 ? 'objeto.twigs' : 'objeto.treebranch';
  let n = 0; cena.pisos.filter(p => p.x >= -4 && p.x <= 46 && p.z >= 14 && p.z <= 58 && !p.andar).forEach(p => {   // 20/12 (Bruno, 38 s: "cenário vazio/plano"): até a borda que a vista do alto da T7 mostra (antes x 0..36 × z 18..46)
    const grama = /grama/.test(p.tex), terra = /^terra/.test(p.tex), dentro = cercado(p.x + .5, p.z + .5), m = ruido(p.x, p.z, 3.2, 1);
    if (grama) {   // touceira: 0 no gramado limpo, 1 na transição, 2 a 4 juntos na mancha cheia, todos da mesma espécie
      const k = m < .38 ? (rnd() < .12 ? 1 : 0) : m < .6 ? (rnd() < .5 ? 1 : 0) : 2 + (rnd() < .5) + (m > .78 ? 1 : 0);
      const sp = especie(ruido(p.x + 40, p.z - 17, 2.3, 2)), cxx = p.x + .3 + rnd() * .4, czz = p.z + .3 + rnd() * .4;
      for (let t = 0; t < k; t++) { const it = t && /twigs|branch|clover/.test(sp) ? 'objeto.grasstuft' : sp, a = rnd() * 6.28, d = t ? .12 + rnd() * .2 : 0, x = cxx + Math.cos(a) * d, z = czz + Math.sin(a) * d;
        if (!livre(x, z) || !CAT[it]) continue; const uid = 'lad' + n++; ob(uid, it, x - .5, z - .5, { giro: [0, Math.round(rnd() * 360), 0] });
        ESC[uid] = /grasstuft/.test(it) ? .6 + rnd() * (m > .6 ? .9 : .5) : .8 + rnd() * .4; }
      // planta do desenho do jogo: mais nas manchas cheias, quase nenhuma no gramado limpo; o grupo muda devagar pelo terreno
      if (rnd() < (m > .55 ? .42 : m > .35 ? .14 : .03) && livre(p.x + .5, p.z + .5)) { const g = ruido(p.x - 23, p.z + 31, 4, 3), L = g < .5 ? ERVA : g < .66 ? FOLHA : g < .88 ? FLOR : SECA;
        const viz = []; for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) if (dx || dz) viz.push(DES[(p.x + dx) + ',' + (p.z + dz)]);
        let k2 = L[Math.floor(rnd() * L.length)]; for (let t = 0; t < 8 && viz.includes(k2); t++) k2 = L[Math.floor(rnd() * L.length)];
        const v = 'vegetacao.d_plants_1_' + k2; if (CAT[v] && !viz.includes(k2)) { DES[p.x + ',' + p.z] = k2; ob('mato' + n++, v, p.x, p.z); } }   // d_generic_1 é pedra/galho no jogo: só planta aqui
      return; }
    const vezes = terra && dentro ? (rnd() < .25 + m * .3 ? 1 + (m > .7) : 0) : terra ? (rnd() < .08 ? 1 : 0) : 0;
    for (let k = 0; k < vezes; k++) { const x = p.x + .25 + rnd() * .5, z = p.z + .25 + rnd() * .5; if (!livre(x, z)) continue;
      const r = rnd(), it = dentro ? (r < .55 ? 'objeto.haytuft' : r < .75 ? 'objeto.stone' : r < .9 ? 'objeto.flatstone' : 'objeto.twigs') : r < .7 ? 'objeto.stone' : 'objeto.flatstone';
      if (CAT[it]) { const uid = 'lad' + n++; ob(uid, it, x - .5, z - .5, { giro: [0, Math.round(rnd() * 360), 0] }); ESC[uid] = .65 + rnd() * .7; } } }); }
const SB = await montarSandbox(cena, CAT, { x: 500, z: 500 }), C = SB.C;
C.G.children.forEach(o => { const e = ESC[o.userData.uid]; if (e) o.scale.multiplyScalar(e); });   // 19/12: tamanhos variados (naturalizar)
semAtravessar(C.G, /^(feno|ferr|tufo|lad|chao|mato|muda|planta|e59[cthlp])/);   // 19/12: nada atravessa cerca (o cocho e59c1 também cruzava)
const P = (i, j) => ({ x: 500.5 + i, z: 500.5 + j });   // coordenada do mapa (a mesma dos objetos da cena) → mundo
const UID = Object.fromEntries(C.G.children.filter(o => o.userData.uid).map(o => [o.userData.uid, o]));
const TAPA2 = ['l275'].map(u => UID[u]).filter(Boolean);   // T2: o espinheiro do mapa (13, 39) entre a câmera e ele
// autorrevisão 18/12 (ângulo/cenário): o cachaço do mapa (l136) ficava cortado na borda direita, embaixo dos botões do app, nos planos do chiqueiro de fora
// (T0, T2, T4) → nessas tomadas ele fica no meio do chiqueiro lotado, atrás dos leitões; nas outras, no lugar do mapa
const CACH = UID.l136, CACH0 = CACH && CACH.position.clone(), CACH1 = CACH && C.G.worldToLocal(new THREE.Vector3(P(25.4, 40).x, 0, P(25.4, 40).z));
const PORTEIRA = cena.objetos.find(o => o.item === 'objeto.porteira_ferro' && o.x === 17 && o.z === 25);
const PORT = C.G.children.filter(o => PORTEIRA && o.userData.uid === PORTEIRA.uid);
// T10: a porteira ABERTA com o desenho aberto do jogo (fixtures_doors_fences_01_116/117: as folhas giradas 90° no batente), em vez de sumir
const ABERTA = [['N', 117, 17, 25], ['N', 116, 17, 27]].map(([l, n, i, j]) => { const m = C.face(l, 'fixtures_doors_fences_01_' + n, i, j); m.visible = false; return m; });
// 19/12: as 2 porteiras do corredor (cercado pequeno → grande); na T10 ficam ABERTAS com o desenho aberto do jogo (folhas giradas 90° no mourão)
const PORT2 = C.G.children.filter(o => ['e59g1', 'e59g2'].includes(o.userData.uid));
// 19/12 (Bruno, 53 s: "porteira de metal com textura pela metade"): a porteira do jogo é UMA folha de 2 ladrilhos (fechada: _114 com a dobradiça + _115 com a
// roda); aberta, a folha inteira gira na dobradiça (oeste) e fica ao longo da borda W: _119 (dobradiça, norte) + _118 (roda, sul), um ladrilho depois do outro.
// Antes as 2 metades iam em mourões diferentes (i e i+2) e cada uma lia como meia porteira. 7 cm para dentro, sem brigar com o arame do corredor
const ABERTA2 = [[13, 32], [13, 34]].flatMap(([i, j]) => [['W', 119, i, j], ['W', 118, i, j + 1]]).map(([l, n, i, j]) => { const m = C.face(l, 'fixtures_doors_fences_01_' + n, i, j); m.position.x += .07; m.visible = false; return m; });
// o que estava no chão onde a folha aberta encosta (x 13, z 32..36) sai: a folha não atravessa tufo
C.G.children.forEach(o => { if (/^(tufo|lad|chao|mato)/.test(o.userData.uid || '') && o.position.x > 512.55 && o.position.x < 513.6 && o.position.z > 531.9 && o.position.z < 536.1) o.visible = false; });

// ---------- pátio de abate (T1): a mesa 1 em 3D com a carne em duas pilhas ----------
const FZ = fazenda(-10, 75), PA = patioAbate(FZ, { estrado: false }), CF = FZ.C;
const BANCADAS = PA.MESAS.map(m => { m.visible = false; return CF.obj('furniture_tables_high_01_12', m.position.x, m.position.z, { m3d: true }); });
CF.G.traverse(o => { if (o.userData?.tile === 'crafted_05_76') o.visible = false; });
const LUGARES = [SB.C.G, CF.G];

// ---------- elenco: bichos do catálogo, malha e clipes do jogo ----------
const LUZ = luzDoDia({ ceu: .5, sol: 1.6 }), cx = new THREE.Box3();   // R13 (19/12, como no EP57): céu .8 → .5 e sol 1 → 1,6, senão a sombra do sol não aparecia
// R22 (19/12): lampião com queda 1, alcance longo e força baixa (o padrão, 9 com queda 1,4, estourava num ponto e apagava a 3 m)
LUZ.PL.color.set('#ffd29a'); LUZ.PL.decay = 1; LUZ.PL.distance = 11;
const bicho = id => { const c = CAT[id].cena, g = PZ.animalPZ(c.malha, 1.94 * c.escala, c.raca || null); scene.add(g); sombras(g); g.visible = false; return g; };
const VACA = bicho('animal.cow'), HOL = bicho('animal.cow-holstein'), SIM = bicho('animal.cow-simmental'), TOURO = bicho('animal.bull'), BEZ = bicho('animal.calf-holstein'), HOL2 = bicho('animal.cow-holstein');
const INV = bicho('animal.cow-holstein'), INVB = bicho('animal.calf-holstein');   // a vaca e o bezerro no cercado pequeno (o erro do vídeo)
const BEZ2 = bicho('animal.calf-simmental'), BEZ3 = bicho('animal.calf');   // 19/12: mais filhotes no cercado grande (Simmental e o bezerro comum do jogo)
const PORCA = bicho('animal.pig'), PRETA = bicho('animal.pig-largeblack'), LT = [bicho('animal.piglet'), bicho('animal.piglet'), bicho('animal.piglet-largeblack'), bicho('animal.piglet-largeblack'), bicho('animal.piglet')];
const TODOS = [VACA, HOL, SIM, TOURO, BEZ, HOL2, INV, INVB, BEZ2, BEZ3, PORCA, PRETA, ...LT];
const apoia = apoiaNoChao(TODOS); window.__E59 = { SIM, HOL, BEZ, INV, INVB };   // sonda
const RYA = 0;   // conferido no quadro: com giro 0 o animal anda para +z (o mesmo rumo do rota)
const poe = (g, p, ry, clip, f, loop = true) => { g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry + RYA, 0);
  const n = PZ.clipLen(clip) || 30; PZ.animalClip(g, clip, loop ? f : Math.min(f, n - 1), loop); };
const LADO = -Math.PI / 4, LADO2 = 3 * Math.PI / 4;   // de lado para a câmera (que olha de +x+z)
// 19/12 (Bruno, 28 s: "bezerro mamando longe da vaca"; 36 s: "orientação errada"): o bezerro mama COLADO na vaca — de lado para ela, a cabeça
// embaixo do úbere (atrás do meio do corpo), do lado da câmera. O jogo não tem clipe de mamar para bezerro: vale o calf_eat (cabeça baixa) ali
// (medido: vaca 2,6 m de comprimento, ~0,7 m de largura; bezerro ~1,2 m) → a cabeça do bezerro no úbere, o corpo em diagonal para trás (~50°), colado no flanco
const mama = (bz, vc, ry, f, lado = 1) => { const fx = Math.sin(ry), fz = Math.cos(ry), sx = Math.cos(ry) * lado, sz = -Math.sin(ry) * lado;
  const u = { x: vc.x - fx * .35 + sx * .3, z: vc.z - fz * .35 + sz * .3 }, a = .87, dx = -sx * Math.cos(a) + fx * Math.sin(a), dz = -sz * Math.cos(a) + fz * Math.sin(a);
  const q = { x: u.x - dx * .5, z: u.z - dz * .5 }; poe(bz, q, Math.atan2(dx, dz), 'calf_eat', f); return q; };

// ---------- itens (malhas do jogo, tamanho real) ----------
let FENO = null, BALDE = null, BALDE_CHAO = null, LAMP = null; const CARNE = [];
window.__TILES.push((async () => {
  for (const c of ['Food', 'LightSource', 'WaterContainer', 'Avulso']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default).catch?.(() => {});
  const novo = (n, m, pai = scene) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it);
    const v = new THREE.Vector3(); g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v); it.scale.multiplyScalar(m / Math.max(v.x, v.y, v.z, .001));
    g.updateMatrixWorld(true); cx.setFromObject(it); it.position.y -= cx.min.y; it.position.x -= (cx.min.x + cx.max.x) / 2; it.position.z -= (cx.min.z + cx.max.z) / 2; sombras(g); pai.add(g); g.visible = false; return g; };
  const naMao = (n, m) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(), v = new THREE.Vector3(); g.add(it); g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v);
    g.scale.setScalar(m / 1.94 / Math.max(v.x, v.y, v.z, .001)); PZ.attach(S, 'Bip01_Prop1', g); g.visible = false; return g; };   // o osso já escala em 1,94
  FENO = naMao('haytuft', .4); BALDE = naMao(PZ.hasMesh('bucketwood_hand') ? 'bucketwood_hand' : 'bucketwood', .34);
  BALDE_CHAO = novo('bucketwood', .34); LAMP = novo('lantern_hurricane', .36);
  await Promise.all(window.__TILES.slice(0, 1)); CF.G.updateMatrixWorld(true);
  cx.setFromObject(BANCADAS[0]); const TOPO = cx.max.y, M = BANCADAS[0].getWorldPosition(new THREE.Vector3());
  // duas pilhas: a pequena (vaca do cercado apertado) e a grande (vaca do cercado certo)
  [[-.2, -.12, 0], [-.2, .1, 0], [.18, -.2, 0], [.2, 0, 0], [.18, .2, 0], [.16, -.1, 1], [.2, .1, 1], [.18, 0, 2]].forEach(([dx, dz, n], k) => {
    const g = novo('steak', .2); g.position.set(M.x + dx, TOPO + n * .028, M.z + dz); g.rotation.y = k * 1.1; CARNE.push(g); });
  [SB.C.G, CF.G, S.g, ...TODOS, BALDE_CHAO, LAMP, ...CARNE].forEach(o => { sombras(o); umaLuz(o); });
})());

// ---------- personagem (PZ.SOBREVIVENTE, sem mochila) ----------
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = true; pose(S, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(S, 0);
  S.bat.visible = false; S.hammer.visible = false; if (FENO) FENO.visible = !!o.feno; if (BALDE) BALDE.visible = !!o.balde; };
const some = () => { S.g.visible = false; };
const CAMV = Math.PI / 4;   // de frente para a câmera
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] && E.PAL[k].length ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
// gesto do jogo na palavra, com mistura de ~7 quadros na entrada e ~9 na saída para o parado (§3a)
const atua = (lf, f, pos, ry, gestos = [], o = {}) => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, o.base || 's_idle', f * .8, { ...o, mix: m || o.mix }); };
// 20/12 (mega revisão, preparo para a dublagem): o gesto cabe na tomada (a voz real encurta as falas; gesto cortado no meio vira salto no corte)
const cabe = (t0, nome, len) => Math.max(4, Math.min(t0, len - PZ.clipLen(nome) / .8 - 3));
// R30 (20/12): fim de caminhada — o andar sai por mistura em 9 quadros a partir do quadro em que ele para (ts)
const parou = (lf, ts) => lf < ts + 9 ? ['s_walk', lf, true, 1 - sm((lf - ts) / 9), 0] : undefined;
const chega = (pts, t0 = 0) => t0 + pts.slice(1).reduce((d, q, i) => d + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0) / VEL.s_walk * 30;
// R30 (20/12): na quina da rota o rumo virava num quadro (salto de 22 cm na T10) → rumo pelo trecho em volta (±0,3 s), a curva leva ~0,6 s
const rotaS = (pts, t, v) => { const q = rota(pts, t, v), a = rota(pts, Math.max(0, t - .3), v), b = rota(pts, t + .3, v);
  if (Math.hypot(b.x - a.x, b.z - a.z) > .05) q.ry = Math.atan2(b.x - a.x, b.z - a.z); return q; };
// giro pelo lado curto, ~7 quadros a cada 45° (§3a)
const gira = (a, b, t0, lf) => { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; const n = Math.max(6, Math.abs(d) / (Math.PI / 4) * 7); return a + d * sm((lf - t0) / n); };
// câmera em movimento contínuo (R11): chaves [quadro, ponto, altura, perto]; perto = 1 só nos fechados (pés acima das modais)
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0, p0 = 0] = ch[k], [t1, b, h1, p1 = 0] = ch[k + 1], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0);
  cam59(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h); const w = lerp(p0, p1, t);
  if (w > 0 && S.g.visible) { const de = cam.position.clone(); pesAcimaModais(S.g); cam.position.lerpVectors(de, cam.position.clone(), w); cam.updateMatrixWorld(); } };
// o assunto sobe para o meio do quadro, acima da faixa das modais (y 1285–1545): o alvo da câmera desce em direção a ela (+x+z)
const SOBE = .09, cam59 = (c, x, z, h) => camOn(c, x + SOBE * h, z + SOBE * h, h, .45);
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
const perto = (a, b, d) => { const L = Math.hypot(b.x - a.x, b.z - a.z) || 1; return { x: a.x + (b.x - a.x) / L * d, z: a.z + (b.z - a.z) / L * d }; };

// ---------- quem está onde ----------
const SITIO = P(21, 33), DOIS = P(15.5, 30.5);   // a fazenda do alto · os dois cercados (vacas e chiqueiro) no mesmo quadro
const CHIQ = P(27, 39.5), VACAS = P(9.5, 26);
// cercado das vacas como o mapa tem (comendo, de lado)
const cercadoVacas = (f, clip = 'cow_eat', sem = []) => { [[VACA, P(6, 23.4), LADO], [HOL, P(9.4, 24.2), LADO], [SIM, P(12.6, 27.2), LADO], [TOURO, P(6.8, 28.6), LADO2], [HOL2, P(4.4, 26.8), LADO]]
  .forEach(([g, p, ry], k) => { if (!sem.includes(g)) poe(g, p, ry, g === HOL ? 'cow_idle' : k % 2 ? clip : 'cow_idle', f + k * 23); });
  mama(BEZ, P(9.4, 24.2), LADO, f);   // o bezerro Holstein mamando na mãe Holstein (ela parada)
  poe(BEZ2, P(7.6, 22.5), Math.PI, 'calf_eat', f + 31); poe(BEZ3, P(5.2, 24.6), LADO2, 'calf_idle', f + 47); };   // o Simmental no feno do cocho; o comum junto da vaca comum
// o cercado pequeno (16 quadrados): a Holstein apertada e o bezerro mamando nela
const PEQ = P(13.5, 35.9), FORA_PEQ = P(14.2, 38.75);
let PEQ_B = PEQ; const pequeno = f => { poe(INV, PEQ, LADO, 'cow_idle', f + 5); PEQ_B = mama(INVB, PEQ, LADO, f + 3); };
// chiqueiro: porcos do mapa; com a vaca e o bezerro do gancho espremidos entre eles (comVaca)
const chiqueiro = (f, comVaca, o = {}) => {
  if (!o.semPorca) poe(PORCA, P(24.8, 38.7), LADO, 'pig_eat', f);
  poe(PRETA, P(29.1, 38.4), LADO2, 'pig_idle', f + 11);
  if (!o.semLeitoes) [[P(25.8, 41.4), .3], [P(26.7, 41.8), 2.1], [P(24.3, 40.7), -1], [P(28.0, 40.6), 1.2], [P(30.2, 39.4), -2.2]].forEach(([p, ry], k) => poe(LT[k], p, ry, k % 2 ? 'piglet_eat' : 'piglet_idle', f + k * 9));
  if (comVaca) pequeno(f); };   // 19/12: a vaca do gancho fica no cercado pequeno de ferro, não mais no chiqueiro
const limpa = () => { TODOS.forEach(g => { g.visible = false; }); [BALDE_CHAO, LAMP, ...CARNE].forEach(g => { if (g) g.visible = false; }); [...PORT, ...PORT2].forEach(m => { m.visible = true; }); [...ABERTA, ...ABERTA2].forEach(m => { m.visible = false; }); LUZ.PL.intensity = 0; };
const lugar = L => LUGARES.forEach(g => { g.visible = g === L; });
const hora = h => LUZ.hora(h);
const FORA_CHIQ = z => P(28.4, z ?? 43.2);   // do lado de fora da cerca ripada, de frente para o chiqueiro

// prévia ≤65 s (18/12, 2ª rodada): 12 falas, uma tomada por fala, nenhuma acima de ~5 s; T4 (carne) vira a 2ª metade do gancho (T1),
// T6 (bezerro) fica curta e de perto, a vista do alto só na virada (T7); T9 (120 dias +7) entra na modal da porca (T8); T10 cortada antes.
const TOMADAS = [
  // T0 gancho: a fazenda do alto, desce até a vaca espremida no chiqueiro; ele de fora olhando; dúvida em "devagar"
  (lf, f, len, c) => { const w = x => na(0, x, len); hora(10); chiqueiro(f, true); cercadoVacas(f);
    // autorrevisão 18/12 (portão 1 e seção 3): o "não sei" é reação ao público → gira de frente para a câmera antes do gesto (de costas ele ficava escuro)
    const p = FORA_PEQ, g0 = cabe(w('devagar') - 4, 's_emoteshrug', len), r0 = face(p.x, p.z, PEQ.x, PEQ.z); atua(lf, f, p, gira(r0, CAMV, g0 - 22, lf), [[g0, 's_emoteshrug']]);   // 19/12: de fora do cercado pequeno de ferro
    const d = Math.max(45, len * .5); voo(c, lf, [[0, SITIO, 26], [30, SITIO, 23], [d, entre(p, PEQ, .6), 8.6, 1], [len, entre(p, PEQ, .6), 8.0, 1]]); },
  // T1 (era T4) menos carne: pátio de abate, a carne na mesa; ele separa os pedaços
  (lf, f, len, c) => { lugar(CF.G); hora(10.3); CARNE.forEach(g => { g.visible = true; });
    const M = BANCADAS[0].getWorldPosition(new THREE.Vector3()), p = { x: M.x - .55, z: M.z - .55 }, ry = face(p.x, p.z, M.x, M.z);   // autorrevisão 18/12: do outro lado da mesa, de frente para a câmera (de costas ficava escuro)
    ele(p, ry, 's_lootmid', f * .8);
    voo(c, lf, [[0, entre(p, M, -.25), 6.2, 1], [len, entre(p, M, -.25), 5.8, 1]]); },
  // T2 (era T1) o jogo conta em quadrados: anda ao longo da cerca ripada, câmera do alto acompanhando
  (lf, f, len, c) => { const w = x => na(2, x, len); hora(10.5); chiqueiro(f, true); cercadoVacas(f);
    const RT = [[P(10.6, 38.75).x, P(10.6, 38.75).z], [P(17.6, 38.75).x, P(17.6, 38.75).z]], q = rota(RT, lf / 30, VEL.s_walk), ts = chega(RT);   // 19/12: ao longo da grade do cercado pequeno
    TAPA2.forEach(o => { o.visible = false; });   // 20/12: a árvore e a moita do mapa no começo da rota cobriam o corpo dele (só as pernas apareciam)
    // 20/12 (voz real, T2 de 6,6 para 9,3 s: 5 s parado sem nada): parado, vira de frente e olha o chão em "quadrados" (de costas para o cercado ficava escuro e sem leitura) (o jogo mede o chão)
    const gq = Math.max(ts + 12, cabe(w('quadrados') - 4, 's_lookdown', len));
    if (!q.fim) ele(q, q.ry, 's_walk', lf); else atua(lf, f, q, gira(q.ry, CAMV, ts + 4, lf), [[gq, 's_lookdown']], { mix: parou(lf, ts) });   // R30 (20/12): salto de 8 cm na parada
    voo(c, lf, [[0, entre(q, PEQ, .4), 9.5], [len, entre(q, PEQ, .4), 8.8]]); },
  // T3 (era T2) os bichos de 40: um corte por palavra (galinha, perua, ovelha, porca), cada um comendo no cercado dele
  (lf, f, len, c) => { const w = x => na(3, x, len); hora(10.8); some(); chiqueiro(f, true); cercadoVacas(f);
    const alvo = lf < w('perua') ? P(40.5, 28) : lf < w('ovelha') ? P(49.6, 28.0) : lf < w('porca') ? P(26.5, 28.2) : P(24.8, 38.7);   // 20/12: na porca, a porca rosa (a do ícone; mirando a preta, a rosa ficava embaixo da modal)
    const gal = lf < w('perua'), d = gal ? .75 : .35;   // autorrevisão 18/12: na galinha, a galinha branca do mapa ficava atrás da modal → a câmera abre e sobe um pouco
    cam59(c, alvo.x + d, alvo.z + d, gal ? 4.4 : lf < w('ovelha') ? 3.6 : lf < w('porca') ? 3.0 : 4.6); },   // ovelha mais perto: o cordeiro do mapa ficava embaixo da modal (autorrevisão 18/12)
  // T4 (era T3) abaixo disso: ele olha a vaca; "não sei" em "cresce menos"; a câmera abre para a cerca inteira
  (lf, f, len, c) => { const w = x => na(4, x, len); hora(11); chiqueiro(f, true); cercadoVacas(f);
    const p = FORA_PEQ, ry = face(p.x, p.z, PEQ.x, PEQ.z);
    atua(lf, f, p, ry, [[2, 's_lookdown'], [Math.max(8, cabe(w('cresce') - 4, 's_emoteundecided', len)), 's_emoteundecided']]);
    voo(c, lf, [[0, entre(p, PEQ, .6), 8.2, 1], [len, entre(p, P(14, 36), .6), 11]]); },   // 20/12 (voz real): no fim ele saía pela borda esquerda
  // T5 360 a 950 kg: carinho na Simmental; o sol anda (12 h → 13 h 30); a câmera abre até o cercado inteiro em "novecentos"
  (lf, f, len, c) => { const w = x => na(5, x, len); hora(lerp(12, 13.5, clamp(lf / len))); cercadoVacas(f, 'cow_eat', [SIM]); chiqueiro(f, true);
    // 19/12 (Bruno, 28 s: "carinho longe da vaca"): ele colado no pescoço, do outro lado (de frente para a câmera), a mão no alcance (vaca ~0,35 m de meia largura)
    const V0 = P(12.6, 27.6); poe(SIM, V0, LADO, 'cow_pet', f); const fx = Math.sin(LADO), fz = Math.cos(LADO), sx = Math.cos(LADO), sz = -Math.sin(LADO);
    // 20/12 (Bruno: "não está fazendo a animação igual na capa; longe da posição" — ficava atrás do lombo, as mãos no ar): como na capa,
    // na cabeça dela (1,56 m à frente do centro, 0,26 m do lado de lá), de 3/4 para a câmera, olhando a testa
    const cab = { x: V0.x + fx * 1.0, z: V0.z + fz * 1.0 }, p = { x: V0.x + fx * 1.56 - sx * .26, z: V0.z + fz * 1.56 - sz * .26 };
    ele(p, face(p.x, p.z, cab.x, cab.z), 's_petcow', f * .8);
    voo(c, lf, [[0, entre(p, V0, .45), 9.4, 1], [w('novecentos') - 6, entre(p, V0, .45), 9.0, 1], [len, VACAS, 15]]); },   // R19 (19/12): 7 → 8,4, a cabeça dele atrás da vaca ia ao título
  // T6 180 dias: a tarde passa (14 h → 15 h 30, sol e sombra juntos); de perto, o bezerro comendo no chiqueiro entre os porcos (sem a vista do alto, que fica na virada)
  (lf, f, len, c) => { hora(lerp(13.4, 14.8, clamp(lf / len))); some(); chiqueiro(f, true); cercadoVacas(f);
    voo(c, lf, [[0, entre(PEQ_B, PEQ, .55), 6.4], [len, entre(PEQ_B, PEQ, .55), 7.4]]); },   // 19/12: o bezerro mamando na vaca do cercado pequeno; 20/12 (R10): mais alto, a vaca inteira (a cabeça e o lombo saíam do quadro)
  // T7 (era T7; a vista do alto da antiga T6 fica só aqui) virada: os dois cercados do alto; ele anda pela cerca de madeira e confirma de frente em "dobro"
  (lf, f, len, c) => { const w = x => na(7, x, len); hora(14.85); chiqueiro(f, true); cercadoVacas(f);
    // autorrevisão 18/12: o trecho da cerca passa para o lado do chiqueiro (x 10,5 → 16,5): no alto ele ficava fora do quadro (x 4,5)
    // 19/12 (Bruno, 40 s: "personagem deslizando"): parado (depois de t), ele continuava andando pela rota com o clipe parado → a posição congela no ponto em que parou
    const RT = [[P(9, 32.3).x, P(9, 32.3).z], [P(12.2, 32.3).x, P(12.2, 32.3).z]], t = cabe(w('O dobro') - 6, 's_emoteyes', len - 6), q = rota(RT, Math.min(lf, t) / 30, VEL.s_walk), ts = Math.min(t, chega(RT));   // 19/12: para antes do corredor cercado (x 13)
    if (lf < t && !q.fim) ele(q, q.ry, 's_walk', lf); else atua(lf, f, q, gira(q.ry, CAMV, ts, lf), [[Math.max(t + 6, ts + 9), 's_emoteyes']], { mix: parou(lf, ts) });   // R30 (20/12): salto de 18 cm na parada
    voo(c, lf, [[0, DOIS, 36], [w('oitenta') + 6, DOIS, 33], [t + 4, entre(q, VACAS, .25), 8, 1], [len, entre(q, VACAS, .25), 7.4, 1]]); },
  // T8 (era T8) a porca: a vaca saiu; ele põe feno no cocho e faz carinho na porca; leitões em volta
  (lf, f, len, c) => { hora(14.9); chiqueiro(f, false, { semPorca: true, semLeitoes: true }); cercadoVacas(f);
    // autorrevisão 18/12: a porca ao alcance da mão (o carinho era no ar, a 1,45 m) e os leitões parados junto dela, acima da modal
    // (andavam em círculo no lugar, atrás da modal)
    const p = P(24.25, 38.3), pc = { x: p.x + .62, z: p.z }; poe(PORCA, pc, 0, 'pig_pet', f);   // o flanco esquerdo voltado para ele; de 3/4 para a câmera
    [[P(25.5, 37.5), LADO2, 'piglet_idle'], [P(25.95, 37.95), LADO, 'piglet_eat'], [P(26.05, 37.25), LADO2, 'piglet_idle']].forEach(([q, ry, cl], k) => poe(LT[k], q, ry, cl, f + k * 7));
    const POE = Math.round(len * .38), ry0 = Math.PI, ry1 = face(p.x, p.z, pc.x, pc.z);
    // R30 (20/12, mega revisão): o "pegar baixo" corria em laço e era cortado agachado (salto de 49 cm ao levantar) → toca uma vez e TERMINA em pé
    // no quadro POE (com a fala curta, a tomada já começa com ele abaixado no cocho); o feno sai da mão no fundo do gesto
    const nL = PZ.clipLen('s_lootlow') || 74, fL = Math.max(0, nL - 1 - (POE - lf) * .8);
    if (lf < POE) ele(p, ry0, 's_lootlow', fL, { feno: fL < nL * .5, loop: false });
    else ele(p, gira(ry0, ry1, POE, lf), lf < POE + 10 ? 's_idle' : 's_petpig_small', lf < POE + 10 ? f * .8 : (lf - POE - 10) * .8, { mix: lf < POE + 8 ? ['s_lootlow', nL - 1, false, 1 - sm((lf - POE) / 8), 0] : lf < POE + 18 && lf >= POE + 10 ? ['s_idle', f * .8, true, 1 - sm((lf - POE - 10) / 8), 0] : undefined });
    const al0 = entre(p, P(25.9, 37.6), .4), al = { x: al0.x - .18, z: al0.z - .18 }; voo(c, lf, [[0, al, 5.8, 1], [len, al, 5.4, 1]]); },   // 20/12 (portão R19: cabeça encostava no título ao levantar, 45,7 s): quadro sobe 0,3 m   // 20/12 (voz real): ele em pé saía pela borda esquerda
  // T9 (era T11) ordenha: leitões mamando na porca deitada; ele abaixa com o balde, desiste e diz "não" de frente; o balde fica no chão
  (lf, f, len, c) => { const w = x => na(9, x, len); hora(14.95); chiqueiro(f, false, { semPorca: true, semLeitoes: true }); cercadoVacas(f);
    // autorrevisão 18/12: os leitões não liam como mamando (em fila na frente da porca, longe, no canto do quadro) → porca deitada de 3/4 (eixo em z),
    // os três colados na barriga, perpendiculares a ela (de 3/4, cabeça no úbere); ele agacha junto, do lado da barriga; a câmera começa neles
    const pc = P(24.6, 40.0); poe(PORCA, pc, Math.PI, 'pig_sit', f);   // 19/12: girada 180° (medido nos ossos: deitada com giro 0, as patas e a barriga ficam em −x, longe da câmera) → barriga para +x
    // 19/12 (Bruno: "virada para o lado errado amamentando"): os leitões ficavam de costas para ela (face() é a convenção do personagem; o bicho anda para +z
    // com giro 0) e no lombo dela → do lado da barriga (+x, com a porca girada), de frente para ela, a cabeça no úbere
    [-.36, -.08, .2].forEach((t, k) => { const q = { x: pc.x + .4, z: pc.z + t }; poe(LT[k], q, Math.atan2(pc.x - q.x, 0), 'piglet_feed', f + k * 13); });
    const p = { x: pc.x + .85, z: pc.z - .95 }, ry = face(p.x, p.z, pc.x + .3, pc.z - .2), nao = Math.max(36, w('Não') - 3);
    // R30 (20/12, mega revisão): no "Não" ele saía agachado direto para em pé (salto de 48 cm) → o "pegar baixo" termina em pé no "Não"
    // (a tomada começa com ele já abaixado com o balde); o balde fica no chão no fundo do gesto; o "não" entra depois da mistura
    const nL = PZ.clipLen('s_lootlow') || 74, fL = Math.max(0, nL - 1 - (nao - lf) * .8), solta = fL >= nL * .5;
    BALDE_CHAO.visible = solta; if (solta) BALDE_CHAO.position.set(p.x + .3, 0, p.z - .3);
    if (lf < nao) ele(p, ry, 's_lootlow', fL, { balde: !solta, loop: false });
    else atua(lf, f, p, gira(ry, CAMV, nao, lf), [[nao + 8, 's_emoteno']], { mix: lf < nao + 8 ? ['s_lootlow', nL - 1, false, 1 - sm((lf - nao) / 8), 0] : undefined });
    // 20/12 (voz real: 3 s sem nada novo no fim): em "o leite da porca é dos leitões" a câmera chega nos leitões mamando
    const ol = Math.max(nao + 20, w('o leite') - 6);
    voo(c, lf, [[0, entre(pc, p, .7), 7.6, 1], [nao, entre(pc, p, .7), 7.8, 1], [ol, entre(pc, p, .7), 7.8, 1], [len, entre(pc, p, .45), 6.3, 1]]); },   // 20/12 (R10): mira mais na porca (a cabeça dela saía na borda esquerda)   // R19 (19/12): mais alto e mais nele; a cabeça encostava no título e no selo da build
  // T10 (era T12) regra prática: ele leva a vaca do chiqueiro para o cercado folgado pela porteira de ferro, ABERTA (desenho aberto do jogo) só nesta tomada.
  // autorrevisão 18/12 (2ª passada, pedido do coordenador): câmera de lado (3/4), sem contraluz → os dois andam no eixo horizontal da tela (rumo -x+z),
  // ele na frente e a vaca 2,6 m atrás no mesmo trilho (lado a lado na tela, nada cobre ninguém), o sol das 15 h 54 de lado; a câmera acompanha entre os dois
  // 19/12: a vaca sai do cercado pequeno pelas 2 porteiras do corredor (abertas) e entra no grande
  // 20/12 (portão 1: personagem 39, mín 45): o fim da tarde puxado para mais cedo (15 h 54 → 15 h 18), sem voltar no tempo
  // 20/12 (voz real: T10 mais longa, de costas, brilho 43): T7–T11 um quarto de hora mais cedo (15 h → 14 h 51 … 15 h 06 → 15 h 30)
  (lf, f, len, c) => { hora(15.0); chiqueiro(f, false); cercadoVacas(f); PORT2.forEach(m => { m.visible = false; }); ABERTA2.forEach(m => { m.visible = true; });
    // o bezerro atrás da mãe, ele na frente; cada um para no seu ponto (a vaca não encosta nele, o bezerro não entra na vaca)
    const R = (...l) => l.map(([i, j]) => [P(i, j).x, P(i, j).z]), BASE = [[14, 37.6], [14, 32.8]];
    // R30 (20/12): rumo suave nas quinas (rotaS) e o andar sai por mistura na chegada (saltos de 22 e 29 cm)
    const RQ = R(...BASE, [11.2, 28.6], [9.2, 28.9]), q = rotaS(RQ, lf / 30 + 2.8, VEL.s_walk), v = rotaS(R(...BASE, [11.8, 29.5]), lf / 30 + .9, VEL.s_walk), b = rotaS(R(...BASE, [12.6, 30.7]), lf / 30, VEL.s_walk);   // 20/12 (revisor: o bezerro andava na linha da cerca) → no trilho da mãe, atrás dela
    const tq = chega(RQ) - 2.8 * 30;   // 20/12 (portão 1: de costas no fim, brilho 44): chegando, ele se vira para a câmera para dar a regra
    if (!q.fim) ele(q, q.ry, 's_walk', lf); else atua(lf, f, q, gira(q.ry, CAMV, tq, lf), [], { mix: parou(lf, tq) });
    poe(INV, v, v.ry, v.fim ? 'cow_idle' : 'cow_walk', lf * 1.0); poe(INVB, b, b.ry, b.fim ? 'calf_idle' : 'calf_walk', lf);
    const m0 = entre(q, v, .5), m = { x: m0.x - .25, z: m0.z - .25 }; voo(c, lf, [[0, m, 10.6], [len, m, 10.6]]); },   // 20/12 (portões: cabeça encostava no título em 56–62 s e, com o quadro subindo, o bezerro ia para baixo da modal): quadro sobe 0,25 m e não fecha
  // T11 (era T13) fecho: fim de tarde ainda com sol baixo no assunto (16 h 18 → 16 h 42, autorrevisão 18/12: às 17 h 40 o personagem ficava escuro); lampião aceso na porteira; acena de frente; a câmera sobe
  (lf, f, len, c) => { const w = x => na(11, x, len); hora(lerp(15.1, 15.5, clamp(lf / len)));    chiqueiro(f, false);
    [[VACA, P(6, 23.4), LADO], [HOL, P(9.4, 24.2), LADO2], [SIM, P(12.6, 27.2), LADO], [TOURO, P(6.8, 28.6), LADO2], [INV, P(13.8, 25.4), LADO], [HOL2, P(4.4, 26.8), LADO]].forEach(([g, p, ry], k) => {
      const n = PZ.clipLen('cow_sitin') || 40, t = lf - k * 6; if (t < n) poe(g, p, ry, t < 0 ? 'cow_idle' : 'cow_sitin', Math.max(0, t), t < 0); else poe(g, p, ry, 'cow_sit', f + k * 7); });
    mama(BEZ, P(9.4, 24.2), LADO, f); poe(BEZ2, P(7.6, 22.5), Math.PI, 'calf_eat', f + 31); poe(BEZ3, P(5.2, 24.6), LADO2, 'calf_idle', f + 47); poe(INVB, P(14.6, 24.8), LADO, 'calf_idle', f + 9);
    // 20/12 (revisores independentes): o lampião aceso de dia ficava no chão, no meio do caminho, sem motivo (às 15 h 30 o sol ilumina) → sai
    const p = P(18.6, 27.4); atua(lf, f, p, CAMV, [[cabe(w('Manda') - 4, 's_emotewavehi', len), 's_emotewavehi']]);
    voo(c, lf, [[0, p, 6.6, 1], [len * .45, p, 6.4, 1], [len, entre(p, P(12, 27), .5), 18]]); },   // 20/12 (revisor, R11: aos 85% ainda não subia) → sobe desde 45% da tomada   // sobe sem jogar o personagem para fora do quadro (autorrevisão 18/12)
];
run(TOMADAS.map((fn, k) => (lf, f, len, c) => { neblina(0, 0); if (!FENO || !CARNE.length) return; lugar(SB.C.G); SB.atualizar(f); limpa(); if (CACH) { CACH.position.copy([0, 2, 4].includes(k) ? CACH1 : CACH0); if ([0, 2, 4].includes(k)) CACH.position.y = CACH0.y; } fn(lf, f, len, c);
  if (k === 1) SB.C.G.visible = false; apoia(); LUZ.sol(); }));   // R13: o sol na direção da hora depois da câmera (o setCam o punha fixo)
