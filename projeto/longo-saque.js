// VÍDEO LONGO 16:9 — "A saída para saquear". Roteiro e fontes: roteiros/longo-saque.md. Aqui só entram DADOS (motor: longo/motor.js).
import { video, PZ, scene, MUNDO, THREE, COR, sombras, umaLuz, L, PROPS, P, fica, vai, pega, poe, fixo, item } from './longo/motor.js';
import { pose } from './engine.js';
import { vestidoCom } from './extra/zumbis.js';
import { criaFantasma, ROUPAS } from './longo/dir.js';
import { linha, coreo } from './longo/luta.js';
import { perfil, andante, quadroDe } from './longo/passo.js';
import { anima, salta, lembra, repoe } from './longo/vivo.js';
import { jornada, CLIPES_JORNADA } from './longo/jornada.js';
import { criaBichos } from './longo/bichos.js';
import { CAP3, CAP6, PREVIA, CLIPES_CENAS, montaCenas, restauraJanelas } from './longo-saque.cenas.js';
import { FICHAS } from './longo-saque.fichas.js';
import { SELOS } from './longo-saque.selos.js';
import { ruina, quadroNaParede, pintaRua, placa } from './longo/apocalipse.js';
import { cenaComodo, decora, preparaArte, patio, ITENS_COMODO } from './longo/interiores.js';
import { zumbiDoTraje } from './extra/zumbis.js';

const { R, V: Vd, A, B, Az } = COR;

// ---------- lugares ----------
const X = { casaDentro: 500, casaSuburbio: 700, rua: 900, carros: 1100, portao: 1300, loja: 1500, mercado: 1700, garagem: 1900, vestiario: 2100 }, Z0 = 500;
const obj = (item, x, z, extra = {}) => ({ item, x, z, andar: 0, rot: 0, w: 1, d: 1, uid: item + x + z, ...extra });
const chao = (W, H, tex) => { const pisos = []; for (let x = 0; x < W; x++) for (let z = 0; z < H; z++) pisos.push({ x, z, andar: 0, tex: tex(x, z) }); return pisos; };
const arvores = lista => lista.map(([x, z, a]) => obj('vegetacao.arvore_' + a, x, z));
const moitas = lista => lista.map(([x, z], i) => obj('vegetacao.f_bushes_' + (i % 3 + 1), x, z));
const canteiros = lista => lista.map(([x, z]) => obj('vegetacao.f_flowerbed', x, z));
const BORDA = [[2, 2, 'americanlinden_xl'], [9, 1, 'virginiapine_jumbo'], [18, 2, 'dogwood_jumbo'], [27, 1, 'riverbirch_jumbo'], [1, 19, 'canadianhemlock_jumbo'], [29, 18, 'easternredbud_xl']];
// estacionamento: os cinco carros da fala, lado a lado
const CARROS = ['car_smallcar', 'car_normal', 'car_suv', 'car_van', 'car_stepvan'];
const carrosCena = { largura: 32, profundidade: 24, paredes: [], pisos: chao(32, 24, (x, z) => x >= 2 && x <= 29 && z >= 5 && z <= 17 ? 'asfalto' : 'grama'),
  objetos: [...CARROS.map((c, n) => obj('veiculo.' + c, 6 + n * 4.6, 8.5, { cor: ['vermelho', 'azul', 'verde', 'branco', 'amarelo'][n] })), ...arvores(BORDA),
    ...moitas([[1, 7], [2, 12], [1, 15], [29, 8], [30, 13], [4, 19], [9, 19], [23, 19], [28, 19]]), ...arvores([[1, 10, 'yellowwood_normal'], [30, 5, 'carolinasilverbell_xl'], [3, 21, 'americanholly_muda'], [30, 17, 'cockspurhawthorn_normal']]),
    ...canteiros([[2, 9], [29, 11]])] };
// quintal com cerca e portão (a volta)
const portaoCena = { largura: 30, profundidade: 26, pisos: chao(30, 26, (x, z) => z >= 17 ? 'asfalto' : x >= 12 && x <= 14 ? 'terra' : 'grama'),
  paredes: [...Array.from({ length: 19 }, (_, n) => 4 + n).filter(x => x !== 13).map(x => ({ x, z: 13, lado: 'n', tex: x < 13 ? 'cerca_madeira' : 'cerca_arame' }))],
  objetos: [obj('veiculo.car_van', 20, 19, { rot: 1, cor: 'azul' }), ...arvores([[3, 3, 'americanlinden_xl'], [10, 2, 'virginiapine_jumbo'], [21, 3, 'dogwood_jumbo'], [2, 17, 'riverbirch_jumbo'], [26, 10, 'canadianhemlock_jumbo'],
    [6, 10, 'easternredbud_normal'], [17, 8, 'yellowwood_normal'], [24, 6, 'carolinasilverbell_normal'], [7, 16, 'dogwood_muda'], [23, 15, 'cockspurhawthorn_muda'], [1, 9, 'americanholly_normal']]),
    ...moitas([[4, 12], [6, 12], [9, 12], [17, 12], [19, 12], [22, 12], [4, 15], [25, 14], [27, 16], [15, 9], [8, 6]]), ...canteiros([[11, 12], [16, 12], [21, 14]])] };
// cômodos de saque (longo/interiores.js): o mesmo miolo (i 5..17, j 10..19) em todos
const COMODOS = { loja: { piso: 'madeira', parede: 'bege', lados: 'siding' }, mercado: { piso: 'cozinha', parede: 'branca_rodape', lados: 'azul_claro' }, garagem: { piso: 'concreto', parede: 'tijolo', lados: 'tabua_vermelha' }, vestiario: { piso: 'cozinha', parede: 'verde_claro', lados: 'reboco_creme' } };
// casa do cap. 6 (31/12): móvel virado para o lado certo (o fogão olhava de lado, a pia para a parede), cadeira na mesa
// e não dentro dela, a árvore fora da parede. Só neste vídeo: o mapa da Sandbox não muda.
function casaCuidada(c) {
  const um = (item, x, z) => { const o = c.objetos.find(o => o.item === 'movel.' + item && o.x === x && o.z === z); if (!o) throw new Error('casaCuidada: falta ' + item); return o; };
  um('appliances_cooking_01_12', 8, 20).item = 'movel.appliances_cooking_01_13';
  // 31/12, Klistro: "objetos voando": o balcão do x = 10 não tem malha; a faca, a chaleira e o pão ficavam soltos na parede
  um('fixtures_counters_01_26', 10, 20).item = 'movel.fixtures_counters_01_45';
  // faca deitada no balcão (em pé parecia solta no ar); armários aéreos, tapete e relógio do jogo ("refine a casa")
  Object.assign(c.objetos.find(o => o.item === 'objeto.w_kitchenknife'), { x: 10.2, z: 20.25, giro: [90, 0, 0], y: .9 });
  for (const [item, x, z, rot] of [['fixtures_counters_01_158', 7, 20, 2], ['fixtures_counters_01_158', 10, 20, 2], ['floors_rugs_01_16', 9, 18, 0]])
    c.objetos.push({ item: 'movel.' + item, categoria: 'movel', x, z, andar: 0, rot, w: 1, d: 1 });
  // a porta dos fundos fica no x = 9: nada de balcão na frente dela (a pia vai para o balcão do canto)
  c.objetos.splice(c.objetos.indexOf(um('fixtures_counters_01_45', 9, 20)), 1);
  Object.assign(um('fixtures_sinks_01_0', 9, 20), { x: 7, rot: 0 });
  c.objetos = c.objetos.filter(o => o.item !== 'objeto.fryingpan');
  um('furniture_seating_indoor_02_44', 8, 18).rot = 3;
  Object.assign(um('furniture_seating_indoor_02_46', 10, 18), { x: 10, z: 17, rot: 3 });
  um('furniture_seating_indoor_03_8', 7, 13).rot = 3; um('appliances_television_01_0', 12, 13).rot = 2;
  um('furniture_seating_indoor_01_56', 15, 12).rot = 1; Object.assign(um('furniture_seating_indoor_01_58', 15, 15), { z: 14, rot: 1 });
  Object.assign(c.objetos.find(o => o.item === 'vegetacao.arvore_americanholly_xl'), { x: 1, z: 16 });
  Object.assign(c.objetos.find(o => o.item === 'modelo.book_coffeetable'), { x: 9, z: 12.8 });
  // coisa de casa habitada em cima das mesas e dos balcões (itens do jogo)
  for (const [item, x, z, y, rot, escala] of [['cereal', 8.55, 17.9, .76, 0], ['popbottleworld', 9.05, 18.05, .76, 0], ['dinnerplate', 8.7, 18.3, .76, 0], ['kettle', 10.85, 19.9, 1.02, 1], ['canclosedsoup', 9.9, 19.85, .87, 0], ['bread', 10.25, 19.9, .87, 1],
    ['chips', 8.7, 12.85, .44, 1, .45], ['beerbottlesixpack', 9.25, 13.15, .44, 0, .55], ['dinnerplate', 15.1, 12.5, .78, 0], ['mug', 15.6, 12.65, .78, 0], ['bread', 16.3, 12.5, .78, 0], ['cereal2', 16.9, 12.45, .78, 1, .8], ['bowl', 16.5, 12.75, .78, 0]])
    c.objetos.push({ item: 'objeto.' + item, categoria: 'objeto', x, z, y, rot, w: 1, d: 1, escala });
}
// quadros do jogo nas paredes de dentro: [sprite, x, z, lado da parede, face]
const QUADROS = [['walls_decoration_01_52', 11, 11, 'n', 1], ['walls_decoration_02_39', 6, 12, 'o', 1], ['walls_decoration_01_50', 7, 17, 'n', -1], ['walls_decoration_01_34', 8, 17, 'n', 1], ['walls_decoration_02_21', 6, 19, 'o', 1],
  ['walls_decoration_01_105', 13, 20, 'o', -1], ['walls_decoration_01_42', 13, 19, 'o', -1], ['walls_decoration_01_56', 15, 11, 'n', 1], ['walls_decoration_01_42', 16, 11, 'n', 1], ['walls_decoration_01_36', 20, 15, 'o', -1], ['walls_decoration_02_28', 13, 19, 'o', 1]];
const MAPAS = [{ nome: 'casaDentro' }, { nome: 'casaSuburbio', fechada: true, ajusta: casaCuidada }, { nome: 'rua' }, { nome: 'carros', cena: carrosCena }, { nome: 'portao', cena: portaoCena }, ...Object.entries(COMODOS).map(([nome, c]) => ({ nome, cena: cenaComodo(c) }))].map(m => ({ ...m, pavimento: true, arte: true }));

// ---------- itens do jogo ----------
const TAMANHOS = { alice_pack_ground: .62, bighikingbag_ground: .62, hikingbag_ground: .5, duffelbag_ground: .66, schoolbag_ground: .44, plasticbag_ground: .34, garbagebag_ground: .55, craftedframepack_lrg_grnd: .72,
  chestrig_ground: .72, satchel_military_ground: .62, fannypack_ground: .46, crowbar: .72, fireaxe: .72, woodaxe: .86, katana: .95, sledgehammer: .9, handtorch: .26, jerrycan: .46, carkeys: .16, ducttape: .17, glue: .15, woodglue: .15, waterbottlefull: .28, bread: .26 };
const NOMES = [...new Set([...Object.keys(TAMANHOS), ...ITENS_COMODO])];

// ---------- objetos e zumbis ----------
const BOLSAS = [['bEscola', 'schoolbag_ground'], ['bViagem', 'duffelbag_ground'], ['bTrilha', 'hikingbag_ground'], ['bGrande', 'bighikingbag_ground'], ['bMilitar', 'alice_pack_ground'], ['bArmacao', 'craftedframepack_lrg_grnd']];
const TMESA = .8, MESA = [10.5, 12.6];
const ARMAS = [['peca', 'crowbar'], ['machado', 'fireaxe'], ['lenha', 'woodaxe'], ['katana', 'katana'], ['marreta', 'sledgehammer']];
const ZUMBIS = [];
// porta fechada no vão (a malha do mapa deixa o vão aberto): a porta de casa do jogo, do tamanho do vão
// (31/12, Klistro, "objetos voando": a porta de caixas tinha a maçaneta em cubo, solta no ar com a porta aberta)
function porta(chave, l, i, j) {
  const g = new THREE.Group(), d = PZ.porta('casa_e'); d.scale.set(.98 / .784, 2.2 / 1.927, 1.2); g.add(d);
  g.position.copy(P(l, i, j - .5)); sombras(g); umaLuz(g); scene.add(g); g.visible = false; fixo(chave, g, .2);
}
// bichos do lugar (longo/bichos.js): nas tomadas ao ar livre; fora as de demonstração (pilha, mapa) para não poluir a explicação
let FAUNA = null;
function fauna({ tm, k, l, s, dur, vista }) {
  FAUNA.esconde(); if (tm.folha || !tm.c || tm.blocos || tm.planos?.some(p => p.tipo === 'mapa')) return;
  FAUNA.mostra({ tm, l, k, vista, s, dur });
}

async function monta() {
  porta('porta', 'casaSuburbio', 13, 11); porta('porta2', 'casaDentro', 9, 10);
  for (const l of ['garagem', 'mercado', 'casaDentro']) { const gar = l === 'garagem', g = MUNDO.mesaRustica(MESA[0] + .5, MESA[1] + .5 + (gar ? .15 : 0), ...(gar ? [2.3, 1.2] : []));
    if (gar) { const lona = new THREE.Mesh(new THREE.BoxGeometry(2.2, .014, 1.1), new THREE.MeshLambertMaterial({ color: '#283229' })); lona.position.y = .787; g.add(lona); }   // lona escura: a arma aparece contra o fundo
    sombras(g); umaLuz(g); L[l].raiz.add(g); }
  { const g = patio(L.carros); sombras(g); umaLuz(g); }
  // cidade abandonada: mato rasgando o asfalto, entulho, carros queimados, trepadeira e janela pregada
  const paredesDe = async n => (await (await fetch(`./assets/sandbox/${n}.cena.json`)).json()).paredes || [];
  const RUINA = {
    rua: { duro: true, areas: [[2, 18.5, 40, 2.6], [2, 24.2, 40, 2.6]], matoEm: [[2, 18.2, 40, 1.3], [2, 28.4, 40, 1.4], [2, 26.6, 40, 1]], densidade: .65, carros: [['car_carnormal_burnt', 6, 19, .3], ['car_pickupburnt', 24, 19.4, -2.9], ['car_suv_burnt', 33, 25.5, 1.2]], paredes: await paredesDe('rua') },
    casaSuburbio: { casa: [6, 11, 20, 21], areas: [[2, 2, 24, 4], [2, 14, 24, 5]], matoEm: [[1, 1, 28, 5], [1, 13, 28, 8], [1, 6, 4, 7]], carros: [['car_smallcar_burnt', 21, 16, .5]], paredes: (await paredesDe('casaSuburbio')).filter(q => q.abertura !== 'janela') },
    carros: { duro: true, areas: [[2, 12.8, 26, 4.2]], matoEm: [[2, 5.4, 26, 1.6], [2, 13.5, 26, 3.5]] },
    portao: { areas: [[2, 17.5, 26, 6]], matoEm: [[1, 14, 10, 3], [16, 14, 12, 3], [2, 17.5, 26, 5]], carros: [['car_van_burnt', 6, 21, 2.9]], paredes: [] },
  };
  for (const [l, o] of Object.entries(RUINA)) { const g = await ruina(L[l], { ...o, semente: l.length * 37 }); g.traverse(m => { if (m.isMesh && !m.isInstancedMesh) umaLuz(m); }); }
  await pintaRua(L.rua.raiz, [0, 20, 52, 28], { faixa: [17, 18], bueiros: [[13.4, 25.2], [22.6, 21.6], [8.5, 22.4]] });
  // placas de trânsito do jogo e tampas de bueiro (31/12, Klistro: placas e pinturas do catálogo)
  for (const [s, x, z, rot] of [['street_decoration_01_0', 16.6, 19.3, -Math.PI / 2], ['street_decoration_01_0', 19.4, 28.6, Math.PI / 2], ['street_roadsigns_01_9', 8.4, 19.2, Math.PI / 2]]) await placa(L.rua.raiz, s, x, z, rot);
  for (const q of QUADROS) umaLuz(await quadroNaParede(L.casaSuburbio.raiz, ...q));
  { // poste de rua do jogo (lighting_outdoor_01_1) com a lâmpada e a luz dele
    const { movel3d } = await import('./cena.js'), g = MUNDO.comLuz(await movel3d('lighting_outdoor_01_1')), topo = new THREE.Box3().setFromObject(g, true).max.y;
    const lampada = new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffe2a6' })); lampada.position.y = topo - .2;
    const luz = new THREE.PointLight('#ffcf85', 0, 11, 1.4); luz.position.set(0, topo - .35, -.7); g.add(lampada, luz); g.position.copy(P('rua', 12.2, 24.1, 0)); sombras(g); lampada.castShadow = false; scene.add(g);
    POSTE = { g, luz, lampada }; }
  FANTASMA = await criaFantasma({ PZ, scene, vestidoCom, itens: ROUPAS.bolsaMilitar.filter(n => !n.startsWith('Bag_')) });
  FAUNA = criaBichos(L);
  await preparaArte();
  for (const l of Object.keys(COMODOS)) { const g = decora(l, L[l]); sombras(g); umaLuz(g); }
  BOLSAS.forEach(([k, n], i) => poe(k, n, 'loja', 8.4 + i * .92, 14.7, { ry: (i % 3 - 1) * .25 }));
  poe('sacola', 'plasticbag_ground', 'loja', 11.6, 14.1); poe('saco', 'garbagebag_ground', 'loja', 13.3, 14.4);
  poe('colete', 'chestrig_ground', 'loja', 10.2, 14.7); poe('transversal', 'satchel_military_ground', 'loja', 11.1, 14.7); poe('pochete', 'fannypack_ground', 'loja', 12.9, 14.6);
  ARMAS.forEach(([k, n]) => { const [di, dj] = { peca: [-.57, -.22], machado: [-.57, .15], lenha: [-.57, .52], katana: [.57, -.2], marreta: [.57, .17] }[k]; poe(k, n, 'garagem', MESA[0] + di, MESA[1] + dj, { y: TMESA, ry: n === 'crowbar' ? Math.PI / 2 : 0 }); });
  poe('fita', 'ducttape', 'garagem', MESA[0] + .3, MESA[1] + .55, { y: TMESA }); poe('cola', 'glue', 'garagem', MESA[0] + .62, MESA[1] + .55, { y: TMESA }); poe('colam', 'woodglue', 'garagem', MESA[0] + .92, MESA[1] + .55, { y: TMESA });
  poe('lanterna', 'handtorch', 'garagem', MESA[0], MESA[1] - .2, { y: TMESA }); poe('agua', 'waterbottlefull', 'mercado', MESA[0] + .15, MESA[1], { y: TMESA }); poe('pao', 'bread', 'mercado', MESA[0] + .5, MESA[1], { y: TMESA });
  // de volta em casa (cap. 8): a mesma mesa, na cozinha
  poe('agua2', 'waterbottlefull', 'casaDentro', MESA[0] + .15, MESA[1], { y: TMESA }); poe('pao2', 'bread', 'casaDentro', MESA[0] + .5, MESA[1], { y: TMESA });
  poe('bMilitar2', 'alice_pack_ground', 'casaDentro', 9.6, 14.7); poe('bArmacao2', 'craftedframepack_lrg_grnd', 'casaDentro', 11.4, 14.7);
  poe('largada', 'duffelbag_ground', 'rua', 13.15, 21.9, { ry: .6 }); poe('largada2', 'plasticbag_ground', 'rua', 13.75, 22.95);   // o que ele larga para correr (cap. 2)
  poe('chave', 'carkeys', 'carros', 7.0, 12.2); poe('galao', 'jerrycan', 'carros', 9.4, 11.6); poe('galao2', 'jerrycan', 'portao', 18.6, 17.4);
  // galão inclinado na mão, bico no tanque do carro vizinho (o clipe de abastecer do jogo não vira a malha sozinho)
  { const g = item('roupa_bag_jerrycan_lhand', .42); g.position.copy(P('carros', 9.56, 9.75, .86)); g.rotation.z = -.35; sombras(g); umaLuz(g); scene.add(g); g.visible = false; fixo('galaoD', g, .3); }
  for (const [i, nome] of ['Police', 'Nurse', 'Inmate', 'AmbulanceDriver', 'Fireman'].entries()) {
    const h = await zumbiDoTraje(nome, scene, { sexo: 'M', seed: i + 2 }); sombras(h.g); umaLuz(h.g); h.g.visible = false; ZUMBIS.push(h);
  }
  return {};
}
// zumbis da tomada: z: [[i, j, clipe, {para: [i, j], em: segundos, vel, ry}]] (sem ry: olha para onde anda, ou para o personagem)
function zumbis({ tm, l, s, f, t }) {
  ZUMBIS.forEach(h => { h.g.visible = false; });
  const ator = tm.a && tm.a(l, s);
  (tm.z || []).forEach((e, n) => {
    if (e.linha) { const h = ZUMBIS[n], q = (e.f ??= linha(e.linha))(l, s); pose(h, { x: q.x, z: q.z, ry: q.ry, clip: q.spec }); PZ.apoiar(h, 0); h.g.visible = true; return; }
    const [i, j, clip = 'z_idle', o = {}] = e, h = ZUMBIS[n], de = P(l, i, j), ate = o.para ? P(l, o.para[0], o.para[1]) : de, d = de.distanceTo(ate), dt = Math.max(0, s - (o.em || 0)), q = d ? Math.min(1, dt * (o.vel || .55) / d) : 1;
    const p = de.clone().lerp(ate, q), andou = de.distanceTo(p), olha = d && q < 1 ? ate : ator?.p;
    const ry = o.ry ?? (olha ? Math.atan2(olha.x - p.x, olha.z - p.z) : 0), c = d && q >= 1 ? (o.fim || 'z_idle') : clip;
    pose(h, { x: p.x, z: p.z, ry, clip: [c, andante(c) ? quadroDe(c, andou) + n * 7 : c === clip && o.em ? dt * 26 : f * .85 + n * 11, !o.uma] });
    PZ.apoiar(h, 0); h.g.visible = true;
  });
}

// ---------- o que ele segura ----------
function maos(h, { naMao, naMaoItem, pendura }) {
  naMao('peca', PZ.propMesh('w_crowbar')); naMao('machado', PZ.propMesh('w_axe', 'fireaxe')); { const kt = PZ.propMesh('katana', 'katana'); kt.scale.setScalar(1 / 1.94); naMao('katana', kt, true); }   /* malha de item, em metros: sem o 1/1,94 saía com 2,3 m */ naMao('lenha', PZ.propMesh('w_woodaxe')); naMao('marreta', PZ.propMesh('w_sledgehammer'));
  naMaoItem('lanterna', 'handtorch', .26); naMaoItem('chave', 'carkeys', .14); naMaoItem('agua', 'waterbottlefull', .26, .45); naMaoItem('pao', 'bread', .2, .4);
  // bolsas e galão pendem da mão pela alça (nunca presos ao giro do osso)
  pendura('sacola', 'plasticbag_ground', .42, true); pendura('saco', 'garbagebag_ground', .62, true);   // mão secundária, como no jogo
  pendura('galao', 'jerrycan', .42); pendura('viagem', 'duffelbag_ground', .55); pendura('escola', 'schoolbag_ground', .42);
}
// anda de a até b com o clipe dado (agachado, correndo) e para em 'fim'
const anda = (a, b, clip, vel, o = {}) => (l, t) => { const de = P(l, a[0], a[1]), ate = P(l, b[0], b[1]), d = de.distanceTo(ate), dur = d / Math.max(vel, .85), ry = Math.atan2(ate.x - de.x, ate.z - de.z), q = perfil(t, dur);
  return t < dur ? { p: de.clone().lerp(ate, q), ry, clip, andou: d * q, ...o } : { p: ate, ry: o.ryFim ?? ry, clip: o.fim || 's_idle', t: t - dur, veio: d, vindo: clip, mao: o.mao }; };
const PI = Math.PI, LESTE = PI / 2, OESTE = -PI / 2;
// saque: anda até a prateleira, tira de cima e revira (coreografia do jogo, sem parar no lugar)
const saque = (de, ate, c1 = 's_takerack', c2 = 's_lootmid', o = {}) => { const d = Math.hypot(ate[0] - de[0], ate[1] - de[1]) / 1.25; const f = coreo([{ em: 0, clip: 's_walk', loop: true, de, para: ate, anda: 1.25 }, { em: d, clip: c1, ry: PI, mistura: .3 }, { em: d + 1.9, clip: c2, ry: PI, loop: true, mistura: .35 }], o); return Object.assign(f, { saque: true }); };

// ---------- tomadas (uma por fala) ----------
const bolsas = ['bEscola', 'bViagem', 'bTrilha', 'bGrande', 'bMilitar', 'bArmacao'], armas = ARMAS.map(a => a[0]);
// atalhos de cenário: D = dentro de casa · S = frente da casa · RU = rua · CA = carros · PO = portão
const D = (o) => ({ l: 'casaDentro', h: 10, ...o }), S = o => ({ l: 'casaSuburbio', h: 9, ...o }), RU = o => ({ l: 'rua', h: 14, ...o }), CA = o => ({ l: 'carros', h: 11, ...o }), PO = o => ({ l: 'portao', h: 17.6, ceu: 'entardecer', ...o });
// prova de mochila (30/12): chega de costas, agacha, pega do chão, VESTE e mostra; o espaço empilha ao lado
const prova = (x, chave, roupa, blocos, o) => D({ r: 'saqueCasa', veste: [[1.55, roupa]], p: bolsas,
  a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [x + .55, 16.7], para: [x, 15.6], anda: 1.35 }, { em: .95, clip: 's_lootlow', ry: PI, mistura: .2 }, { em: 2.25, clip: 's_idle', loop: 1, ry: PI, mistura: .35 }, { em: 3.5, clip: 's_idle', loop: 1, ry: PI / 2, mistura: .3 }, { em: 4.4, clip: 's_emoteyes', ry: .25, mistura: .3 }]),
  vivo: ({ s }) => { if (s >= 1.55 && PROPS[chave]) PROPS[chave].visible = false; },
  blocos: blocos.map(b => ({ i: x + .85, j: 15.35, cor: '#e8a13c', ...b })), c: [[24, 20, 4.0], [4, 18, 3.8]], al: [[x + .5, .85, 15.25]], planos: [{ ate: .62 }, { c: [[-12, 14, 3.5], [-24, 12, 3.3]], al: [[x + .55, .95, 15.3]] }], ...o });
const k = (icone, rotulo, valor, cor = B, m = .3) => [icone, rotulo, valor, cor, m];
const TOM = [
  // 0 — abertura
  D({ a: fica([10.5, 13.6], 0, 's_idlemaking_surface'), c: [[34, 24, 3.6], [18, 22, 3.0]], al: ['a', .9], p: ['bMilitar'], r: 'saqueCasa', g: ['20', 'DE PESO SOLTO PESA 20', R, .15, 'Item_Backpack'] }),
  D({ a: fica([10.5, 13.6], .4, 's_idle'), c: [[-150, 16, 3.4], [-195, 14, 2.6]], al: ['a', 1.15], p: ['bMilitar'], g: ['3,6', 'OS MESMOS 20 NA MOCHILA MILITAR', Vd, .6, 'Item_AliceBag'] }),
  RU({ h: 17.4, ceu: 'entardecer', a: vai([7, 22.6], [13, 22.6], { clip: 's_idle' }), z: [[21, 22.4, 'z_walk', { para: [14.5, 22.6], vel: .5 }]], c: [[36, 20, 9], [58, 14, 6]], al: ['a', .9], n: [k('Item_Map', 'ESSA DIFERENÇA DECIDE', 'Quanto volta, e se você chega', A, .15)] }),
  CA({ a: vai([2.5, 13], [8, 12.6], { clip: 's_lootmid', ry: PI }), c: [[30, 26, 16], [-14, 20, 11]], al: [[14, .8, 9], [11, .8, 10]], n: [k('Item_Backpack', 'A SAÍDA COMPLETA', 'Carregar, armar e ir', B, .2), k('Item_CarKey', 'E AINDA', 'Dirigir, entrar, lutar e voltar', B, .7)] }),
  PO({ a: fica([13, 15.6], PI, 's_idle'), c: [[28, 16, 6], [8, 14, 4.4]], al: [[13, 1, 14.4]], n: [k('Item_Door', 'NO FIM', 'Conferência antes do portão', A, .4)] }),
  // 1 — a mochila
  // 6: agacha, pega a Militar do chão e VESTE (antes solta, depois nas costas)
  prova(12.08, 'bMilitar', 'bolsaMilitar', [], { n: [k('Item_Backpack', 'ANTES DE SAIR', 'Guardar não é vestir', A, .5)] }),
  // 7: guardada no inventário — o que vai dentro e mais a própria bolsa, tudo empilhado em cima dele
  D({ a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [11.3, 15.6], ry: .15 }, { em: 2.2, clip: 's_emotewipebrow', mistura: .3 }, { em: 4.0, clip: 's_emotebentdouble', mistura: .35 }]), r: 'saqueCasa', p: ['bMilitar'],
    blocos: [{ em: .5, i: 12.2, j: 15.2, n: 20, cor: '#e8a13c', rotulo: 'o que está dentro' }, { em: 2.6, i: 10.3, j: 15.3, n: 6, cor: '#ff5a48', rotulo: '+ a própria bolsa' }],
    planos: [{ ate: 1 }], c: [[20, 16, 4.0], [-6, 14, 3.5]], al: [[11.3, .85, 15.3]], n: [k('Item_AliceBag', 'NO INVENTÁRIO', 'Não ajuda: pesa tudo e a bolsa', R, .4)] }),
  // 8: veste nas costas e o peso de dentro cai; depois pega outra na mão
  D({ a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [11.0, 15.6], ry: .15 }, { em: 2.6, clip: 's_lootmid', ry: PI, mistura: .3 }, { em: 3.6, clip: 's_idle_bag', loop: 1, ry: .35, mistura: .3, mao: 'viagem' }]), r: 'saque', p: ['bViagem'],
    vivo: ({ s }) => { if (s >= 3.2 && PROPS.bViagem) PROPS.bViagem.visible = false; },
    blocos: [{ em: .2, i: 11.75, j: 15.2, n: 20, alivio: .7, alivioEm: 1.5, cor: '#e8a13c', rotulo: 'peso solto', depois: 'vestida: cai' }],
    planos: [{ ate: 1 }], c: [[24, 16, 3.9], [-4, 14, 3.4]], al: [[11.4, .85, 15.3]], n: [k('Item_Duffelbag', 'VESTIDA OU NA MÃO', 'O peso de dentro cai', Vd, .45)] }),
  // 9: dois números por bolsa — o espaço enche, o alívio tira
  D({ a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [8.8, 15.7], para: [10.6, 15.7], anda: 1.0 }, { em: 2.0, clip: 's_lootlow', ry: PI, mistura: .3 }, { em: 3.8, clip: 's_emoteyes', ry: .2, mistura: .3 }]), r: 'saqueCasa', p: bolsas,
    blocos: [{ em: .6, i: 9.3, j: 15.6, n: 28, cor: '#8ecbff', rotulo: 'ESPAÇO' }, { em: 2.3, i: 12.1, j: 15.6, n: 28, alivio: .85, alivioEm: 3.3, cor: '#e8a13c', rotulo: 'PESO', depois: 'ALÍVIO' }],
    planos: [{ ate: 1 }], c: [[18, 24, 4.6], [-8, 22, 4.0]], al: [[10.7, .7, 15.3]], n: [k('Item_Backpack', 'CADA BOLSA', 'Quanto cabe e quanto alivia', B, .35)] }),
  // 10 a 14: cada uma vestida na hora em que é citada, com o espaço empilhado e o alívio saindo da pilha
  prova(8.4, 'bEscola', 'bolsaEscola', [{ em: 1.9, n: 15, alivio: .7, alivioEm: 3.3, rotulo: 'cabe 15', depois: '−70%' }], { n: [k('Item_Backpack', 'MOCHILA PEQUENA', 'Cabe 15 · alivia 70%', B, .25)] }),
  prova(9.32, 'bViagem', 'bolsaViagem', [{ em: 1.9, n: 18, alivio: .65, alivioEm: 3.8, rotulo: 'cabe 18', depois: '−65%' }], { n: [k('Item_Duffelbag', 'BOLSA DE VIAGEM', 'Cabe 18', B, .15), k('Item_Duffelbag', 'BOLSA DE VIAGEM', 'Alivia 65%', B, .65)] }),
  prova(11.16, 'bGrande', 'bolsaGrande', [{ em: 1.9, n: 22, alivio: .8, alivioEm: 3.8, rotulo: 'cabe 22', depois: '−80%' }], { n: [k('Item_BigHiking_Blue', 'GRANDE DE TRILHA', 'Cabe 22', B, .15), k('Item_BigHiking_Blue', 'GRANDE DE TRILHA', 'Alivia 80%', B, .65)] }),
  prova(12.08, 'bMilitar', 'bolsaMilitar', [{ em: 1.9, n: 28, alivio: .85, alivioEm: 3.8, rotulo: 'cabe 28', depois: '−85%' }], { n: [k('Item_AliceBag', 'MOCHILA MILITAR', 'Cabe 28', Vd, .15), k('Item_AliceBag', 'MOCHILA MILITAR', 'Alivia 85%', Vd, .65)] }),
  prova(13.0, 'bArmacao', 'bolsaArmacao', [{ em: 1.9, n: 35, alivio: .75, alivioEm: 3.8, rotulo: 'cabe 35', depois: '−75%' }], { n: [k('Item_Framepack_Large', 'GRANDE COM ARMAÇÃO', 'Cabe 35 · alivia 75% · fabricar', A, .25)] }),
  // 15: cheias, o que sobra de peso nas costas
  D({ a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [11.2, 15.6], ry: .15 }, { em: 1.6, clip: 's_emotebentdouble', mistura: .35 }, { em: 3.6, clip: 's_idle', loop: 1, mistura: .35 }, { em: 4.4, clip: 's_emoteyes', ry: -.3, mistura: .3 }]), r: 'saqueCasa', veste: [[0, 'bolsaArmacao'], [3.8, 'bolsaMilitar']], p: [],
    blocos: [{ em: .4, i: 10.0, j: 15.2, n: 10, cor: '#ff5a48', rotulo: 'armação: 9,95' }, { em: 3.9, i: 12.3, j: 15.2, n: 5, cor: '#63d86a', rotulo: 'militar: 4,8' }],
    planos: [{ ate: 1 }], c: [[16, 18, 4.2], [-10, 16, 3.7]], al: [[11.2, .85, 15.3]], n: [k('Item_Framepack_Large', 'CHEIA, A DE ARMAÇÃO', 'Pesa quase 10 em você', R, .2), k('Item_AliceBag', 'CHEIA, A MILITAR', 'Pesa 4,8', Vd, .7)] }),
  // 16: Organizado — a mesma bolsa passa a levar mais
  D({ a: coreo([{ em: 0, clip: 's_idlemaking_surface', loop: 1, de: [11.2, 15.5], ry: PI }, { em: 2.6, clip: 's_thumbsup', ry: .2, mistura: .3 }]), r: 'saque', p: bolsas,
    blocos: [{ em: .3, i: 10.0, j: 15.3, n: 20, cor: '#cfc6b0', rotulo: 'sem o traço' }, { em: 1.8, i: 12.4, j: 15.3, n: 26, cor: '#63d86a', rotulo: 'Organizado: +30%' }],
    planos: [{ ate: 1 }], c: [[22, 20, 4.2], [-4, 18, 3.7]], al: [[11.2, .8, 15.3]], n: [k('Item_Backpack', 'TRAÇO ORGANIZADO', 'Bolsa cabe 30% a mais', Vd, .4)] }),
  // 17: a Militar, 28 → 36
  D({ a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [11.2, 15.6], ry: .1 }, { em: 2.8, clip: 's_emoteyes', ry: -.2, mistura: .3 }]), r: 'saqueCasa', veste: [[0, 'bolsaMilitar']], p: [],
    blocos: [{ em: .2, i: 10.0, j: 15.3, n: 28, cor: '#cfc6b0', rotulo: 'Militar: 28' }, { em: 1.6, i: 12.4, j: 15.3, n: 36, cor: '#63d86a', rotulo: 'com Organizado: 36' }],
    planos: [{ ate: 1 }], c: [[20, 18, 4.3], [-8, 16, 3.8]], al: [[11.2, .9, 15.3]], g: ['28 → 36', 'MILITAR COM O ORGANIZADO', Vd, .55, 'Item_AliceBag'] }),
  // 18: a maior não ganha — o alívio decide o que sobra nas costas
  D({ a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [11.2, 15.7], ry: .1 }, { em: 2.4, clip: 's_emoteno', ry: .55, mistura: .3 }, { em: 3.8, clip: 's_thumbsup', ry: -.55, mistura: .3 }]), r: 'saqueCasa', p: [],
    veste: [[0, 'bolsaArmacao'], [3.5, 'bolsaMilitar']],
    blocos: [{ em: .2, i: 12.4, j: 15.3, n: 35, alivio: .75, alivioEm: 1.5, cor: '#e8a13c', rotulo: 'armação: 35', depois: 'sobra mais' }, { em: .5, i: 10.45, j: 15.45, n: 28, alivio: .85, alivioEm: 2.6, cor: '#e8a13c', rotulo: 'militar: 28', depois: 'sobra menos' }],
    planos: [{ ate: 1 }], c: [[14, 18, 4.4], [-8, 16, 3.9]], al: [[11.2, .9, 15.3]], n: [k('Item_AliceBag', 'MAIOR NEM SEMPRE', 'Olhe o alívio', A, .5)] }),
  D({ l: 'loja', a: saque([9.8, 13.2], [8.2, 11.25]), c: [[52, 18, 6.2], [28, 14, 4.2]], al: [[10.4, .9, 12], [8.6, 1, 11.4]], n: [k('Item_Map', 'ONDE ACHAR', 'Loja de camping primeiro', B, .4)] }),
  D({ c: [[0, 46, 5.4], [26, 40, 4.4]], al: [[10.0, .2, 14.7], [10.8, .2, 14.7]], p: bolsas, aponta: [['bMilitar', 'MILITAR', '', .15], ['bGrande', 'DE TRILHA', '', .36], ['bViagem', 'DE VIAGEM', '', .57], ['bEscola', 'PEQUENA', '', .76]], n: [k('Item_AliceBag', 'NA LOJA PODE TER', 'Militar, trilha, viagem e pequena', Vd, .2)] }),
  D({ l: 'vestiario', a: saque([10.2, 12.4], [9.25, 11.55], 's_lootmid', 's_lootlow'), c: [[30, 30, 5.4], [14, 26, 4.4]], al: [[9.6, .8, 11.6]], p: ['bEscola'], n: [k('Item_Backpack', 'ARMÁRIO DE ESCOLA', 'Pode ter a Pequena', B, .35)] }),
  D({ a: fica([11.6, 13.2], 0, 's_idleplasticbag', { mao: 'sacola' }), r: 'saqueCasa', planos: [{ ate: 1 }], blocos: [{ em: 1.2, i: 12.5, j: 13.2, n: 12, alivio: .5, alivioEm: 2.8, cor: '#e8a13c', rotulo: 'dentro da sacola', depois: '−50%' }], c: [[26, 16, 3.6], [48, 14, 2.9]], al: [[12.0, .8, 13.2]], n: [k('Item_Plasticbag', 'SACOLA NA MÃO', 'Alivia metade', Vd, .5)] }),
  D({ a: fica([12.4, 13.0], 0, 's_idle_bag', { mao: 'saco' }), r: 'saqueCasa', planos: [{ ate: 1 }], blocos: [{ em: .6, i: 13.5, j: 13.1, n: 20, alivio: .5, alivioEm: 4.2, cor: '#e8a13c', rotulo: 'cabe 20', depois: '−50%' }], c: [[-30, 18, 3.8], [-6, 16, 3.0]], al: [[12.7, .8, 13.1]], n: [k('Item_Garbagebag', 'SACO DE LIXO', 'Cabe 20 · metade · usa a mão', B, .3)] }),
  // 2 — o peso (30/12, Klistro: "simulações muito fracas e rápidas, sem sentido"): cada fala tem a sua demonstração, na hora dita.
  // Pilha = o peso ou a capacidade; o que passa do LIMITE fica vermelho; aviso do jogo aparece na lateral; ele sente e reage.
  D({ l: 'mercado', r: 'bolsaMilitar', a: saque([12.4, 12.8], [11, 11.3], 's_loothigh', 's_lootmid'),
    blocos: [{ em: .5, i: 12.3, j: 11.9, n: 8, cresce: [[1.9, 12], [2.9, 16], [3.9, 23]], col: 4, limite: 20, cor: '#e8a13c', rotulo: 'o que você carrega' }],
    c: [[-34, 14, 4.6], [-20, 12, 4.0]], al: [[11.35, .85, 11.6]], planos: [{ ate: 1 }], n: [k('Item_AliceBag', 'A MOCHILA ALIVIA', 'Mas existe um limite', A, .45)] }),
  RU({ r: 'bolsaMilitar', a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [9.4, 22.6], para: [11, 22.6], anda: .85 }, { em: 2, clip: 's_idle', loop: 1, ry: PI - .35, mistura: .35 }, { em: 3.6, clip: 's_emotewipebrow', ry: PI - .35, mistura: .3 }], { mao: 'viagem' }),
    moodle: [[2, 'Status_HeavyLoad', 1, 'Carga Pesada']], blocos: [{ em: .2, i: 9.7, j: 22.4, n: 19, cresce: [[2, 22]], col: 4, limite: 20, cor: '#e8a13c' }],
    c: [[196, 9, 4.4], [208, 8, 3.9]], al: [[10.35, .9, 22.6]], planos: [{ ate: 1 }], n: [k('Item_Backpack', 'PASSOU DO LIMITE', 'Aviso: Carga Pesada', R, .4)] }),
  RU({ r: 'bolsaTudo', a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [10.8, 22.6], para: [12, 22.6], anda: .6 }, { em: 2, clip: 's_walk_bag', loop: 1, de: [12, 22.6], para: [12.45, 22.6], anda: .28 }, { em: 3.6, clip: 's_emoteheavybreathing', ry: PI + .5, mistura: .35 }], { mao: ['viagem', 'sacola'] }),
    moodle: [[.3, 'Status_HeavyLoad', 1, 'Carga Pesada'], [1.4, 'Status_HeavyLoad', 2, 'Sobrecarga'], [2.5, 'Status_HeavyLoad', 3, 'Sobrecarga Elevada'], [3.6, 'Status_HeavyLoad', 4, 'Sobrecarga Extrema']],
    blocos: [{ em: 0, i: 9.9, j: 22.4, n: 22, cresce: [[1.4, 26], [2.5, 30], [3.6, 34]], col: 4, limite: 20, cor: '#e8a13c' }],
    c: [[198, 11, 5.0], [186, 10, 4.4]], al: [[11.2, .9, 22.6]], planos: [{ ate: 1 }], n: [k('Item_Backpack', 'COM MAIS PESO', 'Sobrecarga Extrema', R, .4)] }),
  RU({ r: 'bolsaTudo', a: coreo([{ em: 0, clip: 's_emoteheavybreathing', de: [12.4, 22.6], ry: PI + .3 }, { em: 2.6, clip: 's_emotepaintorso', ry: PI + .3, mistura: .3 }, { em: 4.7, clip: 's_emoteheavybreathing', ry: PI + .3, mistura: .35 }], { mao: ['viagem', 'sacola'] }),
    moodle: [[0, 'Status_HeavyLoad', 4, 'Sobrecarga Extrema'], [1.6, 'Mood_Exhausted', 2, 'Esforço Intenso'], [4.4, 'Mood_Exhausted', 3, 'Esforço Excessivo']],
    blocos: [{ em: .3, i: 11.1, j: 22.45, n: 16, col: 4, cor: '#63d86a', rotulo: 'vida', perde: 7, perdeEm: 2, ritmo: .55 }],
    c: [[190, 10, 3.9], [172, 8, 3.3]], al: [[11.75, .85, 22.6]], planos: [{ ate: 1 }], n: [k('Item_Bandage', 'SOBRECARGA ALTA', 'Perde vida e cansa mais', R, .3)] }),
  RU({ h: 16.5, r: 'bolsaTudo', a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [13.4, 22.8], para: [12.6, 22.8], anda: .6 }, { em: 1.35, clip: 's_sitground_in', ry: PI + .5, mistura: .3 }, { em: 3.35, clip: 's_sitground', loop: 1, ry: PI + .5, mistura: .35 }]),
    moodle: [[0, 'Status_HeavyLoad', 4, 'Sobrecarga Extrema']],
    blocos: [{ em: 0, i: 11.4, j: 22.6, n: 9, cresce: [[.45, 8], [1.05, 7], [1.65, 6], [2.25, 5]], col: 4, cor: '#63d86a', rotulo: 'vida', alivioEm: 2.3, depois: 'dano parou' }],
    c: [[188, 16, 4.0], [164, 14, 3.3]], al: [[12.0, .65, 22.8]], planos: [{ ate: 1 }], n: [k('Item_Backpack', 'LONGE DE CASA', 'Sente no chão: o dano para', Vd, .4)] }),
  D({ l: 'mercado', a: saque([7, 13], [8, 11.3], 's_takerack', 's_loothigh'), c: [[56, 22, 6.8], [34, 18, 5.8]], al: [[8.4, .95, 11.6]], n: [k('Item_Backpack', 'O SEU LIMITE', 'Força e o estado do corpo', B, .4)] }),
  D({ l: 'loja', r: 'bolsaMilitar', a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [10.1, 15.5], ry: .25 }, { em: .9, clip: 's_emotetiredstretch2h', ry: .25, mistura: .3 }, { em: 3.6, clip: 's_thumbsup', ry: .25, mistura: .3 }]),
    blocos: [{ em: .1, i: 11.3, j: 15.4, n: 20, col: 5, cor: '#d9cdb2', rotulo: 'o seu limite', cresce: [[1.8, 25, 'Forte +25%', '#63d86a'], [4.5, 30, 'Musculoso +50%', '#7ec8ff']] }],
    c: [[10, 10, 4.2], [-8, 9, 3.8]], al: [[10.7, .9, 15.45]], planos: [{ ate: 1 }], n: [k('Item_Backpack', 'TRAÇO FORTE', 'Capacidade × 1,25', Vd, .2), k('Item_Backpack', 'MUSCULOSO', 'Capacidade × 1,5', Vd, .75)] }),
  D({ l: 'loja', r: 'bolsaGrande', a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [9.3, 15.5], para: [10.2, 15.5], anda: .6 }, { em: 1.5, clip: 's_emoteheavybreathing', ry: .2, mistura: .35 }, { em: 4, clip: 's_emoteshrug', ry: .2, mistura: .3 }]),
    blocos: [{ em: .1, i: 11.4, j: 15.4, n: 20, col: 5, cor: '#d9cdb2', rotulo: 'o seu limite', cresce: [[1.2, 18, 'Fraco −10%', '#ffb03a'], [2.6, 15, 'Franzino −25%', '#ff4a3d']] }],
    c: [[14, 12, 4.2], [32, 10, 3.8]], al: [[10.75, .85, 15.45]], planos: [{ ate: 1 }], n: [k('Item_Backpack', 'FRACO E FRANZINO', 'Fazem o contrário', R, .35)] }),
  D({ l: 'loja', r: 'saqueCasa', veste: [[3.5, 'bolsaMilitar']], a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [8.6, 16.3], para: [9.8, 15.5], anda: 1.2 }, { em: 1.4, clip: 's_idle', loop: 1, ry: .2, mistura: .35 }, { em: 2.6, clip: 's_lootlow', ry: PI, mistura: .25 }, { em: 4.2, clip: 's_emoteyes', ry: .2, mistura: .3 }]),
    blocos: [{ em: 1.5, i: 11.25, j: 15.4, n: 20, col: 4, cor: '#e8a13c', rotulo: '20 soltos', alivio: .8, alivioEm: 4.3, depois: '3,6 na Militar' }],
    c: [[20, 14, 4.4], [2, 12, 3.8]], al: [[10.5, .85, 15.45]], planos: [{ ate: 1 }], g: ['20 → 3,6', 'O MESMO SAQUE NA MILITAR VESTIDA', Vd, .45, 'Item_AliceBag'] }),
  D({ l: 'mercado', r: 'saqueCasa', a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [10.5, 11.9], ry: .3 }, { em: 2.9, clip: 's_idleeating1hand', ry: .3, mistura: .3, mao: 'pao' }, { em: 4.4, clip: 's_idledrinkpopcan', loop: 1, ry: .3, mistura: .3, mao: 'agua' }]),
    moodle: [[.25, 'Status_Hunger', 3, 'Fome Intensa'], [.9, 'Status_Thirst', 3, ''], [3.9, 'Status_Hunger', 0], [4.9, 'Status_Thirst', 0]],
    blocos: [{ em: 0, i: 11.6, j: 11.9, n: 14, col: 4, cor: '#d9cdb2', rotulo: 'capacidade', cresce: [[1.7, 12], [2.3, 10], [3.9, 12, 'volta', '#63d86a'], [4.9, 14, 'volta', '#63d86a']] }],
    c: [[16, 12, 3.9], [-4, 10, 3.4]], al: [[11.0, .95, 11.9]], planos: [{ ate: 1 }], p: [], n: [k('Item_Bread', 'FOME E SEDE FORTES', 'Tiram capacidade', R, .25), k('Item_Bread', 'ANTES DE SAIR', 'Coma e beba', Vd, .75)] }),
  D({ l: 'mercado', r: 'saqueCasa', a: coreo([{ em: 0, clip: 's_walklightlimpr', loop: 1, de: [9.2, 12.2], para: [10.3, 12.0], anda: .7 }, { em: 1.6, clip: 's_emotepainleftarm', ry: .35, mistura: .3 }, { em: 4.3, clip: 's_emotepaintorso', ry: .35, mistura: .35 }]),
    moodle: [[.3, 'Status_InjuredMajor', 3, '']],
    blocos: [{ em: .2, i: 11.5, j: 11.9, n: 12, col: 4, cor: '#d9cdb2', rotulo: 'capacidade', cresce: [[2.4, 11, 'até −3', '#ff4a3d'], [2.9, 10], [3.4, 9]] }],
    c: [[18, 12, 4.0], [-2, 10, 3.5]], al: [[10.85, .9, 11.95]], planos: [{ ate: 1 }], n: [k('Item_Bandage', 'FERIMENTO', 'Tira até 3 de capacidade', R, .4)] }),
  D({ l: 'loja', r: 'bolsaMilitar', veste: [[2.5, 'bolsaDupla'], [3.7, 'bolsaTudo']], a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [9.6, 16.6], para: [10.2, 15.5], anda: 1.2 }, { em: 1.15, clip: 's_idle', loop: 1, ry: PI + .4, mistura: .3 }, { em: 2.3, clip: 's_idle', loop: 1, ry: -.5, mistura: .4 }, { em: 3.6, clip: 's_emotewipetorso02', ry: .15, mistura: .3 }, { em: 5.2, clip: 's_idle', loop: 1, ry: .15, mistura: .3, mao: ['viagem', 'sacola'] }]),
    blocos: [{ em: 1.5, i: 11.5, j: 15.4, n: 14, col: 6, cor: '#e8a13c', rotulo: 'mochila', cresce: [[2.6, 20, '+ transversal', '#7ec8ff'], [3.9, 23, '+ colete no peito', '#63d86a'], [5.3, 36, '+ uma em cada mão', '#d9a0ff']] }],
    c: [[8, 12, 4.4], [-8, 10, 4.0]], al: [[10.8, .9, 15.45]], planos: [{ ate: 1 }], n: [k('Item_AliceBag', 'DÁ PARA SOMAR', 'Costas, transversal, peito e mãos', B, .3)] }),
  D({ l: 'loja', r: 'saqueCasa', veste: [[1.0, 'bolsaColete']], a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [10.3, 15.5], ry: PI }, { em: .7, clip: 's_emotewipetorso02', ry: .15, mistura: .4 }, { em: 3.4, clip: 's_thumbsup', ry: .15, mistura: .3 }]),
    blocos: [{ em: 1.4, i: 11.15, j: 15.45, n: 5, col: 5, cor: '#e8a13c', rotulo: 'cabe 5', alivio: .8, alivioEm: 3.5, depois: '85% mais leve' }],
    c: [[16, 8, 3.0], [2, 6, 2.6]], al: [[10.7, 1.0, 15.45]], planos: [{ ate: 1 }], n: [k('Item_Backpack', 'COLETE DE CARGA', 'Cabe pouco · alivia 85%', Vd, .3)] }),
  RU({ r: 'bolsaMilitar', a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [8.2, 22.9], para: [13.6, 22.9], anda: .94 }], { mao: 'viagem' }),
    corrida: { em: .5, i: 8.4, j: 21.6, v: 1.06, larga: .65, raias: [['sem bolsa', 1, '#63d86a'], ['com bolsa', .88, '#ffb03a']] },
    c: [[184, 32, 5.4], [174, 30, 5.0]], al: ['a', .4], planos: [{ ate: 1 }], n: [k('Item_Duffelbag', 'CADA BOLSA', 'Deixa você mais lento', A, .4)] }),
  RU({ r: 'bolsaTudo', a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [8.6, 23.2], para: [13.6, 23.2], anda: .86 }], { mao: ['viagem', 'sacola'] }),
    corrida: { em: .3, i: 8.4, j: 21.4, v: 1.06, larga: .62, raias: [['sem bolsa', 1, '#63d86a'], ['Militar vazia −6%', .9, '#ffb03a'], ['Militar cheia −9%', .82, '#ff4a3d']] },
    c: [[184, 34, 5.6], [192, 32, 5.2]], al: ['a', .4], planos: [{ ate: 1 }], n: [k('Item_Duffelbag', 'CHEIA', 'Atrasa 50% mais que vazia', R, .4)] }),
  RU({ h: 18, ceu: 'entardecer', r: 'bolsaMilitar', a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [15.6, 22.6], para: [13.4, 22.6], anda: 1.0, mao: ['viagem', 'sacola'] }, { em: 2.2, clip: 's_lootlow', ry: OESTE, mistura: .2 }, { em: 3.1, clip: 's_run_bag', loop: 1, de: [13.4, 22.6], para: [6.5, 22.6], anda: 2.1, mistura: .25, mao: null }]),
    vivo: ({ s }) => { const sacos = [PROPS.largada, PROPS.largada2]; for (const [n, o] of sacos.entries()) if (o) o.visible = s >= 2.75 + n * .2; },
    z: [{ roupa: 'civil', linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [18.4, 22.9], para: [13.6, 22.7], anda: .72, ry: OESTE }] }],
    moodle: [[.2, 'Status_MovementRestricted', 2, 'Movimento Restrito'], [3.0, 'Status_MovementRestricted', 0]],
    c: [[186, 16, 6.2], [164, 14, 5.6]], al: [[13, .8, 22.6]], planos: [{ ate: .55 }, { c: [[232, 10, 4.6], [248, 9, 4.0]], al: ['a', .9] }], n: [k('Item_Backpack', 'NA VOLTA', 'Só as bolsas que vai encher', A, .45)] }),
  // 3 — a arma
  D({ aponta: [['peca', 'PÉ DE CABRA', 'fôlego 2', .25], ['machado', 'BOMBEIRO', 'fôlego 3', .45], ['lenha', 'PARA LENHA', 'fôlego 9', .65], ['marreta', 'MARRETA', 'fôlego 24', .8]], a: fica([10.5, 11.7], 0, 's_lootmid'), c: [[28, 34, 3.6], [6, 30, 2.8]], al: [[10.5, .85, 12.5]], p: armas, n: [k('Item_Crowbar', 'O QUE VAI NA MÃO', 'Arma é peso e fôlego', A, .5)] }),
  D({ a: fica([10.5, 13.6], 0, 's_idle', { mao: 'peca' }), c: [[24, 14, 3.4], [42, 10, 2.5]], al: ['a', 1.05], n: [k('Item_Crowbar', 'PÉ DE CABRA', 'A escolha de quem vai longe', Vd, .3)] }),
  D({ c: [[14, 48, 1.7], [-12, 42, 1.35]], al: [[9.94, TMESA, 12.6]], p: ['peca'], g: ['1.050', 'GOLPES EM MÉDIA, SEM TREINO', Vd, .55, 'Item_Crowbar'] }),
  D({ aponta: [['peca', 'PÉ DE CABRA', '1.050 golpes', .1, 1], ['machado', 'BOMBEIRO (CABO)', '455 golpes', .2]], c: [[20, 46, 1.8], [-6, 40, 1.45]], al: [[10.22, TMESA, 12.6]], p: ['peca', 'machado'], n: [k('Item_Axe', 'MACHADO DE BOMBEIRO', 'Cabo: ~455 · a cabeça gasta', A, .25)] }),
  D({ aponta: [['peca', 'PÉ DE CABRA', '1.050 golpes', .1, 1], ['machado', 'BOMBEIRO (CABO)', '455 golpes', .1, 1], ['katana', 'KATANA', '150 golpes', .2]], c: [[-20, 46, 1.8], [4, 40, 1.45]], al: [[10.78, TMESA, 12.6]], p: ['peca', 'machado', 'katana'], n: [k('Item_Katana', 'KATANA', 'Só 150', R, .35)] }),
  RU({ a: fica([11, 22.6], .8, 's_attack2h', { mao: 'marreta' }), c: [[56, 12, 4.2], [32, 10, 3.2]], al: ['a', .95], g: ['12×', 'A MARRETA CANSA MAIS QUE O PÉ DE CABRA', R, .5, 'Item_Sledgehamer'] }),
  RU({ a: fica([11, 22.6], .8, 's_attack2h', { mao: 'lenha' }), c: [[10, 16, 4.4], [34, 14, 3.4]], al: ['a', .95], n: [k('Item_WoodAxe', 'MACHADO PARA LENHA', 'Cansa 3× o de Bombeiro', R, .35)] }),
  D({ a: fica([10.5, 13.6], 0, 's_idle', { mao: 'peca' }), c: [[-28, 16, 3.4], [-4, 12, 2.6]], al: ['a', 1.0], n: [k('Item_Crowbar', 'ARMA DE DUAS MÃOS', 'Deixe as duas livres', A, .4)] }),
  D({ a: fica([10.5, 13.6], .3, 's_idle', { mao: 'escola' }), c: [[36, 16, 3.4], [56, 14, 2.7]], al: ['a', .95], n: [k('Item_Crowbar', 'OUTRA MÃO OCUPADA', 'Dano cai pela metade ou mais', R, .4)] }),
  D({ a: fica([10.5, 13.6], 0, 's_emoteshrug'), c: [[0, 18, 3.8], [22, 16, 3.0]], al: ['a', 1.0], p: ['sacola'], n: [k('Item_Plasticbag', 'SACOLA × ARMA', 'Decida antes do combate', A, .5)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [11, 22.8], ry: LESTE }, { em: 1.7, clip: 's_attackbat', mistura: .15 }, { em: 3.6, clip: 's_attackbat', mistura: .2 }], { mao: 'peca' }), impactos: [[2.0, 12.0, 22.8, 1.6]],
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [13, 22.8], para: [12, 22.8], anda: .6, ry: OESTE }, { em: 2.0, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }] }, { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [14.6, 24.4], para: [12.3, 23.7], anda: .42, ry: OESTE }] }, { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [15.6, 21.2], para: [13, 21.9], anda: .42, ry: OESTE }] }], c: [[-20, 34, 7], [14, 30, 6]], al: [[11.8, .7, 22.8]], n: [k('Item_DeadPerson_MaleZombie', 'PADRÃO APOCALIPSE', 'Um zumbi por golpe', R, .5)] }),
  D({ c: [[10, 50, 1.7], [-18, 44, 1.35]], al: [[9.94, TMESA, 12.6]], p: ['peca', 'fita', 'cola'], n: [k('Item_Crowbar', 'O PÉ DE CABRA', 'Não aceita fita nem cola', A, .4)] }),
  D({ c: [[24, 48, 1.9], [0, 42, 1.5]], al: [[10.3, TMESA, 12.75]], p: ['machado', 'fita', 'cola', 'colam'], n: [k('Item_DuctTape', 'MACHADO DE BOMBEIRO', 'Aceita fitas e cola', Vd, .35)] }),
  // 4 — o caminho (30/12, Klistro: "demonstrações muito fracas e sem sincronia"): o barulho, o olhar do zumbi e a lanterna aparecem no
  // chão na hora em que são ditos; o zumbi ouve, vira e reage; ele muda o passo junto com a fala.
  RU({ a: coreo([{ em: 0, clip: 's_walksneak', loop: 1, de: [6.4, 22.6], para: [9.6, 22.6], anda: .55 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [14.8, 22.6], ry: LESTE }, { em: 3.7, clip: 'z_idle', loop: 1, ry: OESTE, mistura: .6 }] }],
    ondas: [{ em: 2.9, segue: true, r: 6, cor: '#ffb03a', rotulo: 'ele escuta', az: .5 }], avisos: [{ em: 3.5, i: 14.8, j: 22.6, texto: '?' }],
    cones: [{ em: 4.5, i: 14.8, j: 22.6, ry: -PI / 2, abre: 70, r: 6.5, cor: '#ff5a4d', rotulo: 'ele enxerga' }],
    c: [[192, 24, 9.5], [176, 22, 8.6]], al: [[11.4, .7, 22.6]], planos: [{ ate: 1 }], n: [k('Item_Map', 'SEM CHAMAR ATENÇÃO', 'Zumbi ouve e vê', A, .5)] }),
  RU({ a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [5.5, 22.6], para: [6.8, 22.6], anda: 1.0 }, { em: 1.3, clip: 's_run', loop: 1, para: [17.5, 22.6], anda: 2.5, mistura: .25 }]),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [21.5, 22.2], ry: LESTE }, { em: 2.9, clip: 'z_idle', loop: 1, ry: OESTE, mistura: .5 }] }, { linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [15.5, 25], ry: LESTE }, { em: 2.5, clip: 'z_walk', loop: 1, para: [14, 23.6], anda: .7, mistura: .4 }] }, { linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [33, 22.6], ry: LESTE }] }],
    ondas: [{ em: 1.4, segue: true, r: 14, cor: '#ff5a4d', rotulo: '14 quadrados', grande: true, az: 2.3, avisa: [[15.5, 25], [21.5, 22.2]] }],
    c: [[30, 12, 5], [12, 10, 4.4]], al: ['a', .8], planos: [{ ate: .3 }, { tipo: 'mapa', c: [[180, 66, 30], [180, 64, 29]], al: [[15, .2, 22.8]] }], g: ['14', 'QUADRADOS: PASSO NA CORRIDA RÁPIDA', R, .7, 'Item_BootsARmy'] }),
  RU({ a: coreo([{ em: 0, clip: 's_run', loop: 1, de: [6, 22.6], para: [9.4, 22.6], anda: 1.8 }, { em: 1.9, clip: 's_walk', loop: 1, para: [10.9, 22.6], anda: .95, mistura: .25 }, { em: 3.5, clip: 's_walksneak', loop: 1, para: [11.7, 22.6], anda: .45, mistura: .3 }]),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [17.2, 22.3], ry: LESTE }, { em: .9, clip: 'z_idle', loop: 1, ry: OESTE, mistura: .4 }] }, { linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [15.4, 24.7], ry: LESTE }, { em: 2.4, clip: 'z_idle', loop: 1, ry: OESTE - .5, mistura: .4 }] }, { linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [14.6, 22.6], ry: LESTE }, { em: 3.9, clip: 'z_idle', loop: 1, ry: OESTE, mistura: .4 }] }],
    ondas: [{ em: .2, ate: 1.9, segue: true, r: 11, cor: '#ff7a3c', rotulo: 'correndo: 11', grande: true, az: 2.4, avisa: [[17.2, 22.3], [15.4, 24.7], [14.6, 22.6]] },
      { em: 1.9, ate: 3.5, segue: true, r: 7, cor: '#ffc23c', rotulo: 'andando: 7', grande: true, az: 2.4, avisa: [[15.4, 24.7], [14.6, 22.6]] },
      { em: 3.5, segue: true, r: 4, cor: '#63d86a', rotulo: 'agachado: 4', grande: true, az: 2.4, avisa: [[14.6, 22.6]] }],
    c: [[180, 68, 22], [180, 66, 21]], al: [[12, .2, 22.8]], planos: [{ ate: 1, tipo: 'mapa' }], n: [k('Item_BootsARmy', 'CORRENDO', '11 quadrados', R, .1), k('Item_BootsARmy', 'ANDANDO', '7 quadrados', A, .45), k('Item_BootsARmy', 'AGACHADO', '4 quadrados', Vd, .75)] }),
  D({ a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [8.8, 15.6], para: [11.2, 15.6], anda: .7 }]),
    ondas: [{ em: .2, segue: true, r: 7, cor: '#9aa0a6', forca: .5, rotulo: 'na rua', az: 2.6 }, { em: 1.5, segue: true, r: 3.5, cor: '#63d86a', rotulo: 'dentro: metade', grande: true, az: 3.6 }],
    c: [[180, 68, 17], [180, 66, 16]], al: [[10.2, .2, 15.4]], planos: [{ ate: 1, tipo: 'mapa' }], g: ['½', 'DENTRO DE CASA, O ALCANCE', Vd, .6, 'Item_Door'] }),
  RU({ a: coreo([{ em: 0, clip: 's_idle', loop: 1, de: [9.6, 22.6], ry: LESTE }, { em: 1.3, clip: 's_walksneak', loop: 1, para: [10.4, 22.6], anda: .4, mistura: .4 }]),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [16, 22.6], ry: OESTE }] }],
    cones: [{ em: .1, i: 16, j: 22.6, ry: -PI / 2, abre: 60, r: [[0, 8], [1.5, 5.6], [4.2, 3.8]], cor: '#ff5a4d', onde: .55, rotulos: [[0, 'em pé: vê longe', '#ff5a4d'], [1.5, 'agachado: menos', '#ffc23c'], [4.2, '+ Furtividade: menos ainda', '#63d86a']] }],
    avisos: [{ em: .4, ate: 1.6, i: 16, j: 22.6 }, { em: 1.9, ate: 4.1, i: 16, j: 22.6, texto: '?', cor: '#ffc23c' }],
    c: [[190, 40, 8.6], [172, 38, 8.0]], al: [[12.4, .5, 22.6]], planos: [{ ate: 1 }], n: [k('Item_DeadPerson_MaleZombie', 'HABILIDADE', 'Furtividade', B, .1), k('Item_DeadPerson_MaleZombie', 'FURTIVIDADE MAIOR', 'Menos notam', Vd, .6)] }),
  RU({ a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [7.4, 22.6], para: [11.3, 22.6], anda: .72 }, { em: 5.5, clip: 's_emotespooked', ry: LESTE, mistura: .2 }]),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [15, 22.6], ry: OESTE }, { em: 4.3, clip: 'z_walk', loop: 1, para: [12.9, 22.6], anda: .6, mistura: .4 }] }],
    ondas: [{ em: .3, i: 15, j: 22.6, r: 5, cor: '#ff5a4d', rotulo: '5 quadrados', az: 2.5, forca: .75 }],
    visao: [{ em: 3.6, i: 15, j: 22.6, para: 'ele' }], avisos: [{ em: 3.7, i: 15, j: 22.6, texto: '×3' }],
    c: [[186, 48, 10], [180, 46, 9.4]], al: [[11.8, .4, 22.6]], planos: [{ ate: 1 }], n: [k('Item_DeadPerson_MaleZombie', 'PERTO, EM PÉ, ANDANDO', 'Menos de 5: chance triplica', R, .5)] }),
  RU({ a: anda([11, 22.6], [12.6, 23.4], 's_walksneak', .5), z: [[15.6, 22.2, 'z_idle', { ry: -PI / 2 }]], c: [[-30, 22, 4.6], [-6, 20, 3.8]], al: ['a', .7], n: [k('Item_BootsARmy', 'PERTO DELES', 'Ande agachado', Vd, .3)] }),   // fala fora do roteiro (CORTA)
  RU({ a: coreo([{ em: 0, clip: 's_walksneak', loop: 1, de: [9.4, 22.6], para: [11.6, 22.6], anda: .45, mao: 'peca' }, { em: 4.3, clip: 's_idlebat', loop: 1, mistura: .3 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [13.6, 22.6], ry: LESTE }, { em: 2.8, clip: 'z_turnl180_alerted', mistura: .2 }, { em: 3.7, clip: 'z_idle', loop: 1, ry: OESTE, mistura: .3 }, { em: 4.3, clip: 'z_lunge', mistura: .2 }] }],
    cones: [{ em: .2, i: 13.6, j: 22.6, ry: [[0, PI / 2], [3.1, -PI / 2]], abre: 100, r: 5, cor: '#ff5a4d', onde: .75, rotulos: [[0, 'ele olha para lá', '#ffc23c'], [3.1, 'de frente', '#ff5a4d']] }],
    avisos: [{ em: .5, ate: 2.7, segue: true, texto: 'não vê', cor: '#63d86a' }, { em: 3.4, i: 13.6, j: 22.6 }],
    c: [[184, 40, 7.2], [170, 38, 6.8]], al: [[12.2, .5, 22.6]], planos: [{ ate: 1 }], n: [k('Item_DeadPerson_MaleZombie', 'BEM ATRÁS', 'Não é visto', Vd, .2), k('Item_DeadPerson_MaleZombie', 'DE FRENTE', 'A chance dispara', R, .7)] }),
  RU({ h: 21, ceu: 'noite-lua', brilho: [[0, .55], [2, .95], [4, 1.45]], vivo: poste([[0, 0], [2, .3], [4, 1]]), a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [8, 22.6], para: [11.4, 22.6], anda: .6 }]),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [15.6, 22.6], ry: OESTE }] }],
    cones: [{ em: .2, i: 15.6, j: 22.6, ry: -PI / 2, abre: 55, r: [[0, 3], [2, 5.2], [4, 8]], cor: '#ff5a4d', onde: .6, rotulos: [[0, 'no escuro', '#8fa0bd'], [2, 'meia-luz', '#ffc23c'], [4, 'no claro: fácil ver', '#ff5a4d']] }],
    avisos: [{ em: 4.6, i: 15.6, j: 22.6 }],
    c: [[188, 44, 9], [174, 42, 8.4]], al: [[13.4, .4, 22.6]], planos: [{ ate: 1 }], n: [k('Item_Flashlight', 'LUZ NO SEU QUADRADO', 'Mais claro, mais fácil de ver', A, .5)] }),
  RU({ h: 1, ceu: 'noite-lua', a: coreo([{ em: 0, clip: 's_walksneak', loop: 1, de: [8.6, 22.6], para: [9.6, 22.6], anda: .4, mao: null }, { em: 2.6, clip: 's_idlesneakflashlight', loop: 1, ry: LESTE, mistura: .3, mao: 'lanterna' }]),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [14.8, 22.6], ry: OESTE }] }],
    cones: [{ em: .2, i: 14.8, j: 22.6, ry: -PI / 2, abre: 70, r: 1.6, cor: '#8fa0bd', rotulo: 'ele não enxerga', onde: .9, alto: 2.45 }, { em: 2.7, segue: true, abre: 45, r: 7.5, cor: '#ffe27a', rotulo: 'você enxerga', onde: .55 }],
    c: [[188, 40, 9], [174, 38, 8.6]], al: [[13.4, .6, 22.6]], planos: [{ ate: 1 }], n: [k('Item_Flashlight', 'ESCURO TOTAL', 'Ele não vê, mas você precisa', A, .35)] }),
  RU({ h: 1, ceu: 'noite-lua', a: coreo([{ em: 0, clip: 's_idlesneakflashlight', loop: 1, de: [6.5, 22.6], ry: LESTE }, { em: 2.4, clip: 's_walksneak', loop: 1, para: [9.4, 22.6], anda: .7, ry: LESTE, mistura: .3 }], { mao: 'lanterna' }),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [15, 22.4], ry: OESTE }] }, { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [21, 23.2], para: [19.6, 23.2], anda: .35, ry: OESTE }] }, { linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [29, 22.4], ry: OESTE }] }],
    cones: [{ em: .4, i: 6.5, j: 22.6, ry: PI / 2, abre: 34, r: [[0, 15], [3, 25]], cor: '#ffe27a', onde: .9, rotulos: [[0, 'Lanterna: 15', '#ffe27a'], [3, 'Reforçada: 25', '#ffffff']] }],
    c: [[0, 66, 34], [0, 64, 32]], al: [[17.5, .2, 22.8]], planos: [{ ate: 1, tipo: 'mapa' }], n: [k('Item_Flashlight', 'LANTERNA', '15 quadrados', B, .2), k('Item_Flashlight', 'LANTERNA REFORÇADA', '25 quadrados', Vd, .7)] }),
  RU({ h: 22, ceu: 'noite-lua', a: coreo([{ em: 0, clip: 's_idlesneakflashlight', loop: 1, de: [10, 22.6], ry: LESTE, mao: 'lanterna' }, { em: 1.1, clip: 's_emoteyes', ry: LESTE - .5, mistura: .25, mao: null }, { em: 2.9, clip: 's_idlesneakflashlight', loop: 1, ry: LESTE, mistura: .3, mao: 'lanterna' }]),
    cones: [{ em: .1, ate: 1.3, segue: true, ry: PI / 2, abre: 45, r: 6, cor: '#ffe27a', rotulo: 'na mão: acesa', onde: .7 }, { em: 3.1, segue: true, ry: PI / 2, abre: 45, r: 6, cor: '#ffe27a', onde: .7, rotulos: [[3.1, 'na mão: acesa', '#ffe27a'], [4.3, 'ou presa no corpo', '#ffffff']] }],
    avisos: [{ em: 1.4, ate: 2.9, segue: true, texto: 'guardada: apaga', cor: '#9aa0a6' }],
    c: [[196, 22, 6.6], [182, 20, 6.0]], al: [[11.6, .8, 22.6]], planos: [{ ate: 1 }], n: [k('Item_Flashlight', 'NA MOCHILA OU INVENTÁRIO', 'Apaga sozinha', R, .2), k('Item_Flashlight', 'NA MÃO', 'Fica acesa', Vd, .75)] }),
  RU({ h: 23, ceu: 'noite-lua', a: coreo([{ em: 0, clip: 's_idlesneakflashlight', loop: 1, de: [10.2, 22.6], ry: PI - .55 }, { em: 2.6, clip: 's_idlesneakflashlight', loop: 1, ry: PI + .25, mistura: .8 }, { em: 4.1, clip: 's_emoteyes', ry: PI - .1, mistura: .3 }], { mao: 'lanterna' }),
    blocos: [{ em: .3, i: 8.9, j: 22.5, n: 1, cresce: [[.5, 27]], pinga: .11, col: 9, cor: '#ffd86a', rotulo: 'horas acesa' }],
    c: [[186, 14, 5.2], [176, 12, 4.6]], al: [[9.6, .8, 22.6]], planos: [{ ate: 1 }], g: ['27 h+', 'DE JOGO COM CARGA CHEIA', Vd, .6, 'Item_Flashlight'] }),
  CA({ a: coreo([{ em: 0, clip: 's_walksneak', loop: 1, de: [6.2, 12.3], para: [10.6, 12.3], anda: 1.1 }, { em: 4.0, clip: 's_sneakidle', loop: 1, ry: PI, mistura: .4 }]),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [10.6, 4.6], ry: 0 }] }],
    visao: [{ em: .6, i: 10.6, j: 4.6, para: 'ele', corta: 3.4, em2: [10.6, 7.6], y: 1.3 }], avisos: [{ em: 1.2, ate: 3.4, i: 10.6, j: 4.6 }, { em: 3.9, i: 10.6, j: 4.6, texto: '?', cor: '#63d86a' }],
    c: [[24, 44, 10.5], [10, 40, 9.6]], al: [[10.2, .6, 8.8]], planos: [{ ate: 1 }], n: [k('Item_CarDoorFront', 'CARRO NO MEIO', 'Atrapalha a visão do zumbi', Vd, .35)] }),
  // 5 — o carro
  CA({ a: vai([3, 12.6], [6, 11.4], { clip: 's_idle', ry: PI }), c: [[34, 22, 12], [8, 18, 8]], al: [[10, .8, 9], [7, .8, 9]], n: [k('Item_CarKey', 'O CARRO', 'Encurta a ida, traz mais', Vd, .4)] }),
  CA({ c: [[-36, 44, 16], [30, 40, 13.4]], al: [[14, .8, 8.5], [18, .8, 8.5]], g: ['~50%', 'DOS CARROS NASCE TRANCADA', R, .4, 'Item_CarKey'] }),
  CA({ a: fica([7.6, 9.0], -PI / 2, 's_lootmid'), c: [[40, 16, 4.6], [62, 14, 3.6]], al: ['a', 1.0], n: [k('Item_CarKey', 'DESTRANCADO', 'Chave na ignição ou porta-luvas', Vd, .4)] }),
  CA({ a: fica([7.0, 12.8], PI, 's_lootlow'), z: [[9.6, 14.2, 'z_idle']], c: [[36, 28, 4.6], [8, 24, 3.6]], al: ['a', .5], p: ['chave'], n: [k('Item_CarKey', 'TRANCADO', 'Móvel, zumbi perto ou chão', B, .3)] }),
  CA({ a: fica([12.2, 9.0], -PI / 2, 's_idle'), c: [[24, 18, 6], [46, 16, 4.6]], al: [[11, 1, 9]], g: ['8 EM 100', 'CARROS COM ALARME, NO MÁXIMO', A, .5, 'Item_AlarmClock'] }),
  CA({ a: fica([12.3, 9.2], -PI / 2, 's_lootmid'), c: [[60, 14, 4.4], [36, 12, 3.4]], al: ['a', 1.0], n: [k('Item_AlarmClock', 'SEM A CHAVE, DISPARA', 'Porta, capô ou porta-malas', R, .3), k('Item_AlarmClock', 'TAMBÉM DISPARA', 'Quebrar o vidro', R, .8)] }),
  CA({ a: fica([12.3, 11.6], 0, 's_emoteshrug'), z: [[22, 15.4, 'z_walk', { para: [15, 12.4], vel: .9 }], [3, 15, 'z_walk', { para: [9, 12.8], vel: .7 }], [27, 12, 'z_walk', { para: [19, 11.8], vel: .8 }]], c: [[10, 34, 10], [-12, 40, 17]], al: [[13, .5, 11]], g: ['150', 'QUADRADOS DE ALCANCE DO ALARME', R, .2, 'Item_AlarmClock'] }),
  CA({ a: fica([17, 9.0], -PI / 2, 's_thumbsup'), c: [[44, 14, 4.4], [22, 12, 3.4]], al: ['a', 1.1], n: [k('Item_CarDoorFront', 'JÁ ESTAVA DESTRANCADA', 'Esse carro não tem alarme', Vd, .4)] }),
  CA({ a: fica([7.6, 9.0], -PI / 2, 's_making'), c: [[56, 18, 3.8], [32, 16, 3.0]], al: ['a', 1.0], n: [k('Item_EngineDoor', 'LIGAÇÃO DIRETA', 'Elétrica 1 e Mecânica 2', A, .45)] }),
  CA({ a: fica([7.6, 9.0], -PI / 2, 's_thumbsup'), c: [[20, 20, 4], [-4, 18, 3.2]], al: ['a', 1.05], n: [k('Item_CarKey', 'LADRÃO', 'Dispensa os dois níveis', Vd, .3)] }),
  CA({ a: fica([21.2, 12.4], PI, 's_emoteshrug'), c: [[-28, 24, 8], [-4, 20, 6]], al: [[21, .8, 10.5]], g: ['45 EM 100', 'CARROS TÊM GASOLINA', A, .4, 'Item_CarGastank'] }),
  CA({ c: [[30, 38, 6.4], [6, 34, 5.0]], al: [[15, .8, 9.5]], g: ['¼', 'DE TANQUE NO MÁXIMO', R, .55, 'Item_CarGastank'] }),
  CA({ a: fica([17.4, 9.6], -PI / 2, 's_lootmid'), c: [[66, 20, 4.4], [44, 18, 3.4]], al: ['a', 1.0], n: [k('Item_CarGastank', 'ANTES DO CAMINHO', 'Confira o marcador', A, .2)] }),
  CA({ a: fica([7.6, 9.6], -PI / 2, 's_lootlow'), c: [[40, 24, 4.4], [62, 20, 3.6]], al: ['a', .6], n: [k('Item_CarGastank', 'TANQUE DANIFICADO', 'Guarda menos', R, .3)] }),
  // 6 — a porta
  S({ a: vai([13, 6.4], [13, 9.5], { clip: 's_idle', ry: 0 }, { mao: 'peca' }), c: [[210, 16, 6.4], [232, 14, 4.6]], al: ['a', .9], n: [k('Item_Door', 'PARE E SIGA A PÉ', 'A porta está trancada', A, .5)] }),
  S({ a: fica([13, 9.5], 0, 's_shove'), c: [[238, 14, 3.8], [214, 12, 3.0]], al: ['a', 1.0], n: [k('Item_Door', 'FORÇAR NO NÍVEL 0', '1% por tentativa', R, .5)] }),
  S({ a: fica([13, 9.5], 0, 's_shove'), c: [[126, 16, 3.8], [148, 14, 3.0]], al: ['a', 1.0], n: [k('Item_Door', 'FORÇA 5', '6% por tentativa', A, .15), k('Item_Door', 'FORÇA 8 EM DIANTE', '20% por tentativa', Vd, .6)] }),
  S({ a: fica([13, 9.55], 0, 's_thumbsup'), c: [[196, 12, 3.2], [172, 10, 2.6]], al: ['a', 1.15], n: [k('Item_Door', 'LADRÃO', 'Soma 20 pontos', Vd, .3)] }),
  S({ a: fica([13, 9.5], 0, 's_attack2h', { mao: 'peca' }), z: [[22, 4, 'z_walk', { para: [15.6, 8.8], vel: .9 }]], c: [[150, 24, 8], [130, 20, 6]], al: [[14, .9, 9]], g: ['20', 'QUADRADOS: PORTA DERRUBADA', R, .5, 'Item_Door'] }),
  S({ a: fica([10, 9.2], 0, 's_attack1h', { mao: 'peca' }), umPlano: true, c: [[214, 18, 4.4], [192, 16, 3.4]], al: ['a', 1.0], n: [k('Item_DrinkingGlass', 'JANELA QUEBRADA', '10 quadrados, metade da porta', A, .3)] }),
  S({ a: fica([8.4, 10.0], 0, 's_idle'), c: [[206, 14, 3.6], [180, 12, 2.8]], al: [[8.6, 1.1, 10.8]], n: [k('Item_DrinkingGlass', 'VIDRO SIMPLES', 'Metade da vida do duplo', B, .4)] }),
  S({ a: fica([13, 9.2], .9, 's_emoteshrug'), c: [[140, 18, 5], [160, 16, 4]], al: ['a', 1.0], n: [k('Item_Door', 'ESCOLHA', 'Insistir ou fazer barulho', A, .3)] }),
  S({ a: vai([13, 9.8], [8.6, 9.8], { clip: 's_lootmid', ry: 0 }), c: [[190, 18, 6], [216, 16, 4.8]], al: ['a', .9], n: [k('Item_Door', 'OUTRA ENTRADA', 'Teste portas e janelas', Vd, .3)] }),
  D({ h: 11, a: fica([9.4, 11.0], PI, 's_lootmid'), c: [[30, 22, 4.4], [8, 18, 3.4]], al: ['a', 1.0], p: ['porta2'], n: [k('Item_Door', 'LÁ DENTRO', 'Feche a porta atrás de você', A, .35)] }),
  D({ h: 11, a: fica([9.4, 11.4], PI, 's_idle'), z: [[9.4, 9.0, 'z_idle', { ry: 0 }], [8.6, 8.7, 'z_idle', { ry: .3 }]], p: ['porta2'], c: [[88, 40, 5.4], [66, 36, 4.6]], al: [[9.4, .8, 10]], n: [k('Item_Door', 'PORTA COMUM', 'Um não quebra · dois ou mais, sim', R, .35)] }),
  D({ h: 11.5, a: fica([15.5, 7], PI / 2, 's_lootlow'), umPlano: true, c: [[-14, 32, 3.8], [-40, 28, 3.0]], al: ['a', .6], n: [k('Item_Backpack', 'NO APOCALIPSE', 'O que você tira não volta', Vd, .4)] }),
  D({ h: 11.5, a: fica([15.5, 7], PI, 's_lootmid'), c: [[24, 36, 4.6], [-6, 32, 3.8]], al: ['a', .8], n: [k('Item_Map', 'FICOU PARA TRÁS', 'Anote e volte com espaço', B, .3)] }),
  D({ h: 12, a: fica([12.1, 13.6], 0, 's_lootlow'), r: 'saque', c: [[44, 30, 4], [20, 26, 3.2]], al: [[12, .4, 14.4]], p: ['bMilitar', 'bArmacao', 'sacola'], n: [k('Item_AliceBag', 'ENCHA PRIMEIRO', 'A mochila vestida', Vd, .25)] }),
  // 7 — a luta: coreografada (longo/luta.js). Cada golpe tem preparo, contato e reação no mesmo quadro; quem cai fica no chão.
  // contato medido nos clipes: taco quadro 8 · empurrão 9 · golpe no chão 11 · pisão 12
  RU({ h: 16.5, a: coreo([{ em: 0, clip: 's_walksneak', loop: 1, de: [7.4, 22.8], para: [10.4, 22.8], dur: 2.6, ry: LESTE }, { em: 2.6, clip: 's_idlebat', loop: 1, mistura: .4 }, { em: 3.3, clip: 's_walkbwdaimbat', loop: 1, ry: LESTE, para: [9.8, 22.8], anda: .8, mistura: .25 }, { em: 4.3, clip: 's_shove', mistura: .12 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [15.4, 22.4], para: [10.8, 22.8], anda: 1.15, ry: OESTE }, { em: 3.9, clip: 'z_lunge', mistura: .25 }, { em: 4.6, clip: 'z_shovestagger_2m', raiz: true, mistura: .1 }] }],
    c: [[62, 12, 6], [20, 9, 4.4]], al: [[11.4, 1, 22.8]], umPlano: true, n: [k('Item_DeadPerson_MaleZombie', 'NA SAÍDA', 'Alguém acha você', A, .5)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [10.6, 22.8], ry: LESTE }, { em: 1.5, clip: 's_attackbat', vel: .6, mistura: .25 }, { em: 3.0, clip: 's_breath2h', loop: 1, mistura: .5 }, { em: 3.8, clip: 's_walkbwdaimbat', loop: 1, ry: LESTE, para: [9.7, 22.8], anda: .8, mistura: .25 }, { em: 4.75, clip: 's_shove', mistura: .12 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [13.6, 22.8], para: [11.75, 22.8], anda: 1.0, ry: OESTE }, { em: 1.95, clip: 'z_hitreact_headright', mistura: .08 }, { em: 3.0, clip: 'z_walk', loop: 1, para: [10.45, 22.8], anda: .62, mistura: .3 }, { em: 4.3, clip: 'z_lunge', mistura: .25 }, { em: 5.05, clip: 'z_staggerback', raiz: true, mistura: .1 }] }],
    impactos: [[1.95, 11.65, 22.8, 1.6]], c: [[24, 10, 4.6], [-4, 9, 4.2]], al: [[10.6, 1.0, 22.8]], planos: [{ ate: .55, tipo: 'tomada' }, { c: [[-14, 9, 3.8], [4, 11, 3.6]], al: [[10.1, 1.05, 22.8]] }], n: [k('Item_Crowbar', 'CANSADO', 'O golpe bate muito fraco', R, .4)] }),
  RU({ a: coreo([{ em: 0, clip: 's_breath2h', loop: 1, de: [10.6, 22.8], ry: LESTE }, { em: .5, clip: 's_attackbat', vel: .55 }, { em: 2.4, clip: 's_attackbat', vel: .45, mistura: .3 }, { em: 3.9, clip: 's_emotebentdouble', mistura: .3 }, { em: 4.6, clip: 's_walkbwdaimbat', loop: 1, ry: LESTE, para: [9.8, 22.8], anda: .8, mistura: .3 }, { em: 5.55, clip: 's_shove', vel: .8, mistura: .15 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [11.8, 22.8], ry: OESTE }, { em: 1, clip: 'z_hitreact_headright', vel: 1.4, mistura: .08 }, { em: 3, clip: 'z_hitreact_uppercut', vel: 1.6, mistura: .1 }, { em: 4.0, clip: 'z_walk', loop: 1, para: [10.6, 22.8], anda: .75, mistura: .3 }, { em: 5.1, clip: 'z_lunge', mistura: .25 }, { em: 5.95, clip: 'z_staggerback', raiz: true, mistura: .1 }] }],
    impactos: [[1, 11.7, 22.8, 1.6], [3, 11.7, 22.8, 1.55]], c: [[-32, 7, 3.4], [-4, 10, 2.8]], al: [[11.2, 1.15, 22.8]], planos: [{ ate: .55 }, { c: [[196, 16, 4.6], [208, 14, 4.2]], al: [[10.4, .9, 22.8]] }], n: [k('Item_Crowbar', 'SEM FÔLEGO', 'Dano cai pela metade', R, .15), k('Item_Crowbar', 'EXAUSTÃO', 'O dano quase some', R, .7)] }),
  RU({ a: coreo([{ em: 0, clip: 's_yawn', de: [10.6, 22.8], ry: .9 }, { em: 1.7, clip: 's_wipe', mistura: .3 }, { em: 3.0, clip: 's_emotetiredstretch2h', mistura: .3 }, { em: 5.2, clip: 's_yawn', mistura: .3 }]),
    z: [], c: [[48, 10, 3.8], [30, 8, 3.0]], al: ['a', 1.2], n: [k('Item_AlarmClock', 'SONO', 'Enfraquece igual: saia descansado', A, .3)] }),
  RU({ semVaria: true, umPlano: true, a: coreo([{ em: 0, clip: 's_sitground_in', de: [10.6, 22.8], ry: .7 }, { em: 2.3, clip: 's_sitground', loop: 1, mistura: .3 }]),
    c: [[196, 16, 3.6], [164, 12, 2.8]], al: ['a', .6], g: ['5×', 'O FÔLEGO VOLTA MAIS RÁPIDO SENTADO', Vd, .55, 'Item_Backpack'] }),
  RU({ a: coreo([{ em: 0, clip: 's_run', loop: 1, de: [12.6, 22.8], para: [7, 22.8], anda: 2.6, ry: OESTE }]),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [15, 22.8], para: [11.5, 22.8], anda: .7, ry: OESTE }] }],
    c: [[60, 8, 5], [28, 14, 5.5]], al: ['a', 1], umPlano: true, n: [k('Item_BootsARmy', 'SÓ SENTE', 'Depois de abrir distância', A, .2)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [10.4, 22.8], ry: LESTE }, { em: .7, clip: 's_shove', mistura: .12 }, { em: 1.6, clip: 's_walksneak', loop: 1, para: [11.5, 22.8], anda: .8, mistura: .25 }, { em: 3.5, clip: 's_shove', mistura: .15 }, { em: 4.25, clip: 's_walk', loop: 1, para: [13.0, 22.8], anda: 1.8, mistura: .2 }, { em: 5.15, clip: 's_attackfloorstamp_bat', mistura: .2 }, { em: 6.3, clip: 's_walkbwdaimbat', loop: 1, para: [12.65, 23.5], anda: 1.2, olha: [13.5, 22.8], mistura: .25 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [11.9, 22.8], para: [11.35, 22.8], anda: .55, ry: OESTE }, { em: .9, clip: 'z_staggerback', raiz: true, vel: 1.2, mistura: .1 }, { em: 3.7, clip: 'z_staggerbackfall', raiz: true, mistura: .12 }, { em: 5.75, clip: 'z_hitreact_flooronback', mistura: .08 }] }, { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [17.5, 24.6], para: [13.6, 23.6], anda: .6, ry: OESTE }] }],
    c: [[194, 16, 5.4], [172, 18, 4.8]], al: [[12.3, .7, 22.8]], planos: [{ ate: .6 }, { c: [[164, 28, 4.6], [150, 30, 4.2]], al: [[13.3, .4, 22.8]] }], umPlano: true, n: [k('Item_DeadPerson_MaleZombie', 'EMPURRE: BARRA DE ESPAÇO', 'Cambaleando, cai no próximo', Vd, .3)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [13.25, 22.8], ry: OESTE }, { em: .2, clip: 's_attackfloorstamp_bat', mistura: .12 }, { em: 1.5, clip: 's_attackfloorstamp_bat', mistura: .12 }, { em: 2.8, clip: 's_idleaimbat', loop: 1, olha: [10.6, 23.2], mistura: .25 }, { em: 3.4, clip: 's_walkbwdaimbat', loop: 1, para: [14.3, 22.25], anda: .8, olha: [10.6, 23.2], mistura: .2 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_staggerbackfall', quadro: 50, de: [12, 22.8], ry: OESTE }, { em: .6, clip: 'z_hitreact_flooronback', mistura: .08 }, { em: 1.9, clip: 'z_hitreact_flooronback', mistura: .08 }] }, { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [7.6, 23.8], para: [11.0, 23.1], anda: .75, ry: LESTE }] }],
    impactos: [[.6, 12.75, 22.8, .2], [1.9, 12.75, 22.8, .2]], c: [[168, 26, 5.0], [192, 24, 4.6]], al: [[12.2, .4, 22.8]], planos: [{ ate: .6 }, { c: [[204, 24, 5.4], [214, 22, 5.0]], al: [[11.8, .5, 22.9]] }], umPlano: true, n: [k('Item_BootsARmy', 'NO CHÃO, PISE', 'O pisão não gasta a arma', Vd, .4)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [13.25, 22.8], ry: OESTE }, { em: .8, clip: 's_attackfloorstamp_bat', mistura: .15 }, { em: 2.6, clip: 's_attackfloorstamp_bat', mistura: .15 }, { em: 4.1, clip: 's_attackfloorstamp_bat', mistura: .15 }, { em: 5.25, clip: 's_walkbwdaimbat', loop: 1, para: [13.6, 22.3], anda: 1.0, olha: [12.6, 22.9], mistura: .2 }, { em: 5.8, clip: 's_emotewipebrow', mistura: .3 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_staggerbackfall', quadro: 50, de: [12, 22.8], ry: OESTE }, { em: 1.2, clip: 'z_hitreact_flooronback', mistura: .08 }, { em: 3, clip: 'z_hitreact_flooronback', mistura: .08 }, { em: 4.5, clip: 'z_hitreact_flooronback', mistura: .08 }] }],
    impactos: [[1.2, 12.75, 22.8, .2], [3, 12.75, 22.8, .2], [4.5, 12.75, 22.8, .2]], c: [[-24, 6, 2.6], [-6, 10, 2.2]], al: [[12.9, .4, 22.8]], umPlano: true, n: [k('Item_BootsARmy', 'BOTA MILITAR', 'Pisa 5 vezes mais forte', Vd, .35)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [12.55, 23.75], ry: PI }, { em: .6, clip: 's_attackfloorbat', mistura: .15, osso: 2 }, { em: 2.8, clip: 's_attackfloorbat', mistura: .2, osso: 2 }, { em: 4.7, clip: 's_attackfloorbat', mistura: .2, osso: 2 }, { em: 6.3, clip: 's_emotewipebrow', mistura: .3 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_staggerbackfall', quadro: 50, de: [12, 22.8], ry: OESTE }, { em: .97, clip: 'z_hitreact_flooronback', mistura: .08 }, { em: 3.17, clip: 'z_hitreact_flooronback', mistura: .08 }, { em: 5.07, clip: 'z_hitreact_flooronback', mistura: .08 }] }],
    impactos: [[.97, 12.55, 22.8, .2], [3.17, 12.55, 22.8, .2], [5.07, 12.55, 22.8, .2]], c: [[-95, 20, 4.4], [-70, 16, 3.4]], al: [[12.55, .5, 23.0]], umPlano: true, planos: [{ ate: .55, tipo: 'tomada' }, { c: [[-62, 24, 3.8], [-48, 22, 3.4]], al: [[12.4, .5, 23.0]] }], n: [k('Item_Crowbar', 'NO CAÍDO, MIRE O CHÃO', 'Vale pelo menos 5 vezes mais', Vd, .35)] }),
  RU({ a: coreo([{ em: 0, clip: 's_walksneak', loop: 1, de: [9.2, 22.8], para: [11.5, 22.8], dur: 1.7, ry: LESTE }, { em: 1.7, clip: 's_attackbat', mistura: .15 }, { em: 3.0, clip: 's_lootlow', mistura: .35 }, { em: 4.5, clip: 's_idlebat', loop: 1, olha: [8, 25], mistura: .3 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [12.7, 22.8], ry: LESTE }, { em: 1.97, clip: 'z_hitdeath_headtopbehind', raiz: true, mistura: .08 }] }],
    impactos: [[1.97, 12.65, 22.8, 1.6]], c: [[190, 18, 5.0], [162, 22, 4.4]], al: [[12.2, .5, 22.8]], planos: [{ ate: .55 }, { c: [[150, 30, 4.2], [140, 32, 3.8]], al: [[12.6, .3, 22.8]] }], umPlano: true, n: [k('Item_Crowbar', 'PELAS COSTAS OU DE LADO', 'O golpe rende 50% a mais', Vd, .35)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [10.6, 22.8], ry: LESTE }, { em: 2.2, clip: 's_shove', mistura: .15 }, { em: 3.1, clip: 's_idlebat', loop: 1, mistura: .3 },
      { em: 3.0, clip: 's_hitreact', olha: [11.0, 23.6], mistura: .08 }, { em: 4.1, clip: 's_walkbwdaimbat', para: [9.2, 22.3], anda: .8, olha: [11.2, 23.2], mistura: .25 }]),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [13.6, 22.2], para: [11.6, 22.6], anda: .9 , olha: [10.6, 22.8] }, { em: 2.5, clip: 'z_staggerback', raiz: true, vel: 1.2, mistura: .1 }, { em: 4.4, clip: 'z_walk', loop: 1, para: [10.6, 22.3], anda: .55, mistura: .3 }] },
      { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [12.4, 25.2], para: [11.0, 23.6], anda: .8, olha: [10.6, 22.8] }, { em: 2.7, clip: 'z_lunge', olha: [10.6, 22.8], mistura: .25 }, { em: 3.5, clip: 'z_walk', loop: 1, para: [10.0, 22.9], anda: .5, mistura: .3 }] }],
    c: [[4, 40, 7], [26, 30, 5]], al: [[11.4, .8, 23]], planos: [{ ate: .52, tipo: 'topo', c: [[4, 40, 4.6], [26, 30, 4.4]] }, { tipo: 'topo', c: [[-80, 40, 3.4], [-80, 40, 3.4]], al: ['a', .8] }], n: [k('Item_DeadPerson_MaleZombie', '2 DE FRENTE', 'Sair sem ferida fica difícil', R, .35)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [10.6, 22.8], ry: LESTE }, { em: 1.6, clip: 's_hitreact', mistura: .15 }, { em: 2.5, clip: 's_death', mistura: .25 }]),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [12.8, 22.8], para: [11.35, 22.8], anda: 1.0, ry: OESTE }, { em: 1.3, clip: 'z_lunge', mistura: .2 }, { em: 2.5, clip: 'z_bite', mistura: .25 }] },
      { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [10.4, 24.9], para: [10.6, 23.55], anda: .9, olha: [10.6, 22.8] }, { em: 1.6, clip: 'z_lunge', olha: [10.6, 22.8], mistura: .2 }] },
      { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [9.6, 20.8], para: [10.3, 22.1], anda: .9, olha: [10.6, 22.8] }, { em: 1.8, clip: 'z_lunge', olha: [10.6, 22.8], mistura: .2 }] }],
    impactos: [[1.6, 10.85, 22.8, 1.45]], c: [[22, 46, 6], [6, 36, 4.4]], al: [[10.8, .6, 22.8]], planos: [{ ate: .55, tipo: 'tomada' }, { tipo: 'topo', c: [[-55, 40, 3.0], [-55, 40, 3.0]], al: [[10.8, .4, 22.8]] }], n: [k('Item_DeadPerson_MaleZombie', '3 ATACANDO JUNTOS', 'No padrão, você cai e morre', R, .35)] }),
  RU({ a: coreo([{ em: 0, clip: 's_walkbwdaimbat', loop: 1, de: [12, 22.8], para: [9.6, 22.8], dur: 2.6, ry: LESTE }, { em: 2.6, clip: 's_attackbat', mistura: .15 }, { em: 3.6, clip: 's_walkbwdaimbat', loop: 1, ry: LESTE, para: [8.6, 22.8], anda: .95, mistura: .25 }, { em: 4.8, clip: 's_attackbat', mistura: .12 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [13.4, 22.8], para: [10.75, 22.8], anda: .92, ry: OESTE }, { em: 2.87, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }] },
      { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [16.4, 25.0], para: [9.6, 22.9], anda: 1.45, ry: OESTE }, { em: 5.17, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }] }],
    impactos: [[2.87, 10.7, 22.8, 1.6], [5.17, 10.2, 22.9, 1.6]], c: [[6, 22, 8], [-6, 18, 6.2]], al: [[10.5, .9, 22.9]], planos: [{ ate: .5, tipo: 'tomada' }, { c: [[8, 14, 4.6], [-6, 12, 4.2]], al: [[10.0, 1.0, 22.9]] }], umPlano: true, n: [k('Item_Map', 'NÃO LUTE PARADO', 'Recue e pegue um por vez', Vd, .3)] }),
  RU({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [10.6, 22.8], ry: LESTE }, { em: 2.2, clip: 's_attackbat', vel: .75, mistura: .2 }, { em: 4, clip: 's_lootlow', mistura: .35 }, { em: 5.6, clip: 's_idleaimbat', loop: 1, mistura: .3 }, { em: 6.2, clip: 's_attackbat', mistura: .12 }, { em: 7.4, clip: 's_emotewipebrow', mistura: .3 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [13.6, 22.8], para: [11.75, 22.8], anda: .75, ry: OESTE }, { em: 2.56, clip: 'z_staggerback', raiz: true, mistura: .1 }, { em: 4.4, clip: 'z_walk', loop: 1, para: [11.3, 22.8], anda: .55, mistura: .3 }, { em: 6.57, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }] }],
    impactos: [[2.56, 11.65, 22.8, 1.6], [6.57, 11.5, 22.8, 1.6]], umPlano: true, c: [[12, 26, 4.8], [-6, 30, 3.6]], al: ['a', .8], planos: [{ ate: .42 }, { c: [[170, 20, 5.0], [188, 18, 4.6]], al: [[11.0, .8, 22.8]] }], n: [k('Item_Duffelbag', 'COM CARGA PESADA', 'Menos crítico: largue a sacola', A, .35)] }),
  // 8 — a volta
  CA({ h: 17.2, a: vai([3, 12.8], [8, 12.4], { clip: 's_idle' }, { mao: 'viagem' }), c: [[40, 18, 9], [14, 14, 6.4]], al: ['a', .8], n: [k('Item_AliceBag', 'A VOLTA', 'Carregado e cansado', A, .4)] }),
  // 31/12, Klistro: o exemplo de verdade — vem correndo, tenta pular a cerca e cai do outro lado; corte: depois vai pelo portão
  PO({ a: coreo([{ em: 0, clip: 's_run_bag', loop: 1, de: [10.4, 16.2], para: [10.4, 13.2], anda: 2.6, ry: PI }, { em: 1.15, clip: 's_vaultoverstart_bag', para: [10.4, 12.55], dur: .48, ry: PI, mistura: .08 }, { em: 1.63, clip: 's_vaultover_fail', para: [10.4, 11.7], dur: .9, ry: PI, mistura: .08 }, { em: 3.3, clip: 's_climbwindowbackfall_getup', vel: 2.1, ry: PI, mistura: .25 }, { em: 4.2, clip: 's_walk_bag', loop: 1, de: [13, 14.5], para: [13, 10.6], anda: 1.8, ry: PI, mistura: .01 }]),
    impactos: [[2.45, 10.4, 11.6, .15]], c: [[108, 16, 4.6], [120, 22, 3.8]], al: [[10.4, .7, 12.25]], planos: [{ ate: .68 }, { c: [[152, 18, 5.6], [166, 15, 5.0]], al: [[13, 1.0, 12.6]] }], n: [k('Item_Door', 'CORRENDO OU CARREGADO', 'Pular cerca derruba', R, .2), k('Item_Door', 'NA VOLTA', 'Use o portão', Vd, .7)] }),
  CA({ h: 17.2, a: fica([11.0, 11.6], PI, 's_lootmid'), c: [[34, 20, 5], [10, 18, 4]], al: [[10.8, 1, 10]], n: [k('Item_CarDoorFront', 'PORTA-MALAS', 'A sua maior mochila', Vd, .15)] }),
  CA({ aponta: [[[6, 1.25, 8.5], 'DART', '40', .2], [[10.6, 1.25, 8.5], 'NYALA', '55', .6]], c: [[-20, 22, 7], [14, 20, 6]], al: [[6, .8, 8.5], [10.6, .8, 8.5]], n: [k('Item_CarDoorFront', 'CHEVALIER DART', 'Porta-malas 40', B, .1), k('Item_CarDoorFront', 'CHEVALIER NYALA', 'Porta-malas 55', B, .65)] }),
  CA({ aponta: [[[15.2, 1.45, 8.5], 'ALL-TERRAIN', '85', .3]], c: [[34, 20, 7], [8, 18, 5.4]], al: [[15.2, .9, 8.5]], n: [k('Item_CarDoorFront', 'FRANKLIN ALL-TERRAIN', 'Porta-malas 85', B, .25)] }),
  CA({ aponta: [[[19.8, 1.65, 8.5], 'VALULINE', '130', .15], [[24.4, 1.9, 8.5], 'STEP VAN', '160', .6]], c: [[-12, 42, 11], [14, 38, 10]], al: [[19.8, 1, 8.5], [24.4, 1, 8.5]], n: [k('Item_CarDoorFront', 'FRANKLIN VALULINE', 'Porta-malas 130', Vd, .1), k('Item_CarDoorFront', 'CHEVALIER STEP VAN', 'Porta-malas 160', Vd, .65)] }),
  CA({ a: fica([19.8, 12.4], PI, 's_idle'), c: [[26, 18, 7], [48, 16, 5.6]], al: [[20, 1, 9.5]], n: [k('Item_CarGastank', 'VAN', 'Carrega mais e ronca mais alto', A, .2)] }),
  CA({ a: fica([8.2, 11.6], 1.2, 's_lootmid', { mao: 'galao' }), c: [[60, 16, 4.4], [34, 14, 3.4]], al: ['a', .9], n: [k('Item_CarGastank', 'DIRETO DA BOMBA', 'O carro recebe 25% a mais', Vd, .45)] }),
  CA({ c: [[14, 30, 2.0], [-18, 26, 1.6]], al: [[9.4, .25, 11.6]], p: ['galao'], n: [k('Item_CarGastank', 'GALÃO DE GASOLINA', '20 litros, sem a vantagem', A, .3)] }),
  // encosta na traseira do carro vizinho (lateral em x 9,63), vira para o tanque e despeja; o galão sai da mão para o bico
  CA({ semVaria: true, toca: ['galaoD'], a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [7.9, 11.5], para: [9.22, 9.9], anda: 1.4, mao: 'galao' }, { em: 1.45, clip: 's_idlegascan_refuelcar', loop: 1, ry: PI / 2, mistura: .3, mao: null }]),
    p: ['galaoD'], vivo: ({ s }) => { if (PROPS.galaoD) PROPS.galaoD.visible = s >= 1.6; }, c: [[168, 18, 3.6], [196, 14, 3.0]], al: ['a', .75], n: [k('Item_CarGastank', 'TIRAR DE OUTRO CARRO', 'Demora o dobro de despejar', B, .3)] }),
  PO({ a: fica([13, 15.4], PI, 's_idle'), c: [[150, 20, 6], [200, 16, 4.6]], al: ['a', 1.0], z: [[22, 24, 'z_walk', { para: [17, 21], vel: .4 }]], n: [k('Item_Door', 'CHEGANDO', 'Olhe atrás antes de abrir', A, .35)] }),
  // 11:29 (31/12, Klistro: "ele deve matar o zumbi"): derruba na chegada e termina no chão, de lado para o caído
  PO({ a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [13, 16], ry: .73 }, { em: .6, clip: 's_attackbat', mistura: .1 }, { em: 1.3, clip: 's_walk', loop: 1, para: [13.45, 18.1], anda: 2.0, mistura: .15 }, { em: 2.4, clip: 's_attackfloorbat', ry: 2.3, mistura: .15 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [14.6, 17.65], para: [13.85, 16.95], anda: 1.2, ry: .73 + PI }, { em: .87, clip: 'z_staggerbackfall', raiz: true, mistura: .08 }, { em: 2.85, clip: 'z_hitreact_flooronback', mistura: .08 }] }],
    impactos: [[.87, 13.85, 16.95, 1.6], [2.85, 14.2, 17.45, .25]], c: [[-8, 18, 4.0], [-30, 14, 3.2]], al: [[13.7, .8, 17.1]], umPlano: true, n: [k('Item_DeadPerson_MaleZombie', 'VEIO ALGUÉM JUNTO', 'Resolva longe de casa', R, .3)] }),
  D({ h: 19, a: fica([10.5, 11.7], 0, 's_eat1hand', { mao: 'agua' }), r: 'saqueCasa', c: [[30, 22, 4.4], [6, 18, 3.2]], al: ['a', 1.0], p: ['agua2', 'pao2', 'bMilitar2', 'bArmacao2'], n: [k('Item_Bread', 'EM CASA', 'Descarregue, coma e descanse', Vd, .2)] }),
  // 9 — fechamento
  D({ h: 19, folha: 'mapa-todo' }),
  D({ h: 8, a: vai([8.2, 15.6], [11.6, 15.6], { clip: 's_idle' }), r: 'saque', c: [[24, 20, 5], [-4, 16, 3.8]], al: ['a', .9], n: [k('Item_AliceBag', 'MOCHILA VESTIDA', 'Decide peso e velocidade', Vd, .3)] }),
  RU({ a: anda([7, 22.8], [13, 22.8], 's_walksneak', .9, { mao: 'peca' }), z: [[20, 22.4, 'z_idle', { ry: PI / 2 }]], c: [[48, 18, 6], [24, 14, 4.6]], al: ['a', .8], n: [k('Item_Crowbar', 'ARMA, FÔLEGO E SILÊNCIO', 'Evitam muita luta', Vd, .3)] }),
  CA({ a: vai([3, 12.6], [7, 11.2], { clip: 's_lootmid', ry: PI }), c: [[30, 22, 11], [2, 18, 7]], al: [[9, .8, 9]], n: [k('Item_CarKey', 'O CARRO', 'Chave e alarme vêm primeiro', A, .4)] }),
  S({ h: 17.6, ceu: 'entardecer', a: vai([13, 9.8], [13, 6], { clip: 's_idle', ry: 0 }, {}), c: [[140, 16, 6], [168, 20, 9]], al: ['a', .9], n: [k('Item_Door', 'FICOU LÁ', 'Esperando a próxima viagem', B, .4)] }),
  PO({ h: 17.2, ceu: 'entardecer', a: fica([13, 11], 0, 's_idle', { mao: 'peca' }), c: [[34, 14, 4], [8, 10, 3.0]], al: ['a', 1.1], n: [k('Item_AliceBag', 'CONFIRA', 'Mochila e arma', Vd, .15), k('Item_Flashlight', 'CONFIRA TAMBÉM', 'Lanterna, comida e água', Vd, .6)] }),
  PO({ h: 17.3, ceu: 'entardecer', a: vai([13, 11], [13, 17], { clip: 's_idle', ry: 0 }, { mao: 'peca' }), c: [[22, 10, 3.8], [-6, 12, 5]], al: ['a', .9], g: ['SAIA LEVE', 'PARA VOLTAR PESADO', Vd, .2, 'Item_AliceBag'] }),
  RU({ h: 18, ceu: 'entardecer', a: vai([8, 22.8], [16, 22.8], { clip: 's_idle' }), c: [[-70, 12, 4.6], [-90, 26, 10]], al: ['a', .9], n: [k('Item_Map', 'PRÓXIMO DO MANUAL', 'Da camiseta à armadura', A, .2)] }),
];

// ---------- onde cada cena de dentro acontece (os cômodos têm o mesmo miolo, então as posições valem) ----------
// CORTE DE 30/12 (Klistro: "encurte o vídeo, mas não deixe vazio/plano"): saem as falas 29, 59, 80, 88 e o resumo 123-127 (numeração
// de antes do corte). As tomadas saem só no fim; os ajustes por índice continuam valendo, então CAPS volta a ter uma entrada por tomada.
const CORTA = [29, 59, 80, 88, 123, 124, 125, 126, 127];
const CAPS = await (await fetch('./longo-saque.caps.json')).json();
for (const f of CORTA) CAPS.splice(f - 1, 0, CAPS[f - 2]);
const BOLSA_CENA = new Set(['bEscola', 'bViagem', 'bTrilha', 'bGrande', 'bMilitar', 'bArmacao', 'saco', 'sacola', 'colete', 'transversal']), MESA_CENA = new Set([...ARMAS.map(a => a[0]), 'fita', 'cola', 'colam', 'lanterna']);
TOM.forEach((tm, i) => { if (tm.l !== 'casaDentro' || tm.folha || CAPS[i] > 4) return;
  const p = Array.isArray(tm.p) ? tm.p : [], c = CAPS[i];
  if (p.some(n => MESA_CENA.has(n))) tm.l = 'garagem';
  else if (p.some(n => BOLSA_CENA.has(n)) || c === 1) tm.l = 'loja';
  else if (c === 3) tm.l = 'garagem';
  else if (c === 2) tm.l = 'mercado';
});

// de frente para a prateleira não cabe plano de rosto (a câmera entraria no móvel): um plano só
TOM.forEach(tm => { if (tm.a?.saque) tm.umPlano = true; });

// luz de abandono: céu fechado nos capítulos de tensão (caminho, porta, luta), sol baixo e quente nos outros
// cada capítulo com a sua hora, céu e direção do sol (30/12, Klistro: "direção do sol, iluminação, sombra"): manhã no peso, meio-dia na
// arma, nublado no caminho e na porta, tarde no carro, luz baixa e de lado na luta e na volta
const CLIMA = { 2: { h: 9, sol: 50 }, 3: { h: 11.8, sol: -25 }, 4: { ceu: 'dia-nublado' }, 5: { h: 15.2, sol: -55 }, 6: { ceu: 'dia-nublado' }, 7: { h: 17.2, ceu: 'entardecer', sol: -35 }, 8: { h: 17.9, ceu: 'entardecer', sol: 35 } };
TOM.forEach((tm, i) => { if (!['rua', 'carros', 'portao', 'casaSuburbio'].includes(tm.l) || tm.ceu) return; const c = CLIMA[CAPS[i]] || { h: 16.6 }; if (c.ceu) tm.ceu = c.ceu; if (c.h) tm.h = c.h; tm.solGiro = c.sol || 0; });

// portão de retenção: modal sobre o personagem (câmera mais aberta) e plano parado acima de 7 s (ganha o segundo ângulo)
for (const k of [3, 70, 75, 76, 95, 98, 109, 125]) if (TOM[k]?.c) TOM[k].c = TOM[k].c.map(([a, e, d]) => [a, e, d * 1.3]);
for (const k of [14, 42, 49, 65]) if (TOM[k]) TOM[k].umPlano = false;
for (const k of [80, 81, 82]) if (TOM[k]) TOM[k].umPlano = true;   // de cara para a porta: o plano de rosto entraria nela

// interações (27/12, ações dos Shorts): ele vai até o objeto da fala, alcança e leva na mão
for (const [chave, de] of [['bEscola', [10.5, 13.6]], ['bArmacao', [12.6, 13.7]], ['bViagem', [9.2, 15.6]], ['peca', [10.5, 11.4]], ['chave', [7.0, 13.6]]]) {
  const tm = TOM.find(t => t.a && !t.a.saque && !t.a.pega && t.p && (Array.isArray(t.p) ? t.p : []).includes(chave) && /s_loot|s_idle\b/.test(String(t.a(t.l, 0, 1.9)?.clip)) && !t.a(t.l, 0, 1.9).mao);
  if (tm) { tm.a = pega(chave, de); tm.umPlano = true; } else console.warn('longo-saque: sem tomada para pegar', chave);
}

// AÇÃO EM TODO TAKE (29/12, Klistro): tomada sem ele ganha ele. Objeto da fala no quadro: vem por trás (do lado oposto à câmera), abaixa e pega.
// Carro ou lugar: caminha até perto e mexe no que a fala mostra.
TOM.forEach(tm => {
  if (tm.a || tm.folha || tm.z || !tm.c || !Array.isArray(tm.al)) return;
  const al = Array.isArray(tm.al[0]) ? tm.al[0] : tm.al; if (al[0] === 'a') return;
  const az = tm.c[0][0] * Math.PI / 180, em = (giro, d) => [al[0] + Math.sin(az + giro) * d, al[2] + Math.cos(az + giro) * d];
  const p = Array.isArray(tm.p) ? tm.p.filter(n => !/^porta/.test(n)) : [];
  if (p.length) { const chave = tm.n?.length === p.length ? p[p.length - 1] : p[0]; tm.a = pega(chave, tm.l === 'carros' ? [11, 13.8] : em(Math.PI - .7, 1.7));   // pelo lado direito do quadro: a esquerda é do painel
    tm.c = tm.c.map(([a, e, d]) => [a, Math.min(e, 30), d * 1.4]); }   // com ele em cena, o plano do objeto abre e desce: corpo e cabeça no quadro
  else if (tm.l === 'carros' && al[2] < 10.5) tm.a = vai([al[0] + 2.2, 13.8], [al[0] + .6, 12.7], { olha: [al[0] + .6, al[2]], clip: 's_lootmid' });   // pela frente da fila: sem atravessar carro
  else tm.a = vai(em(1.6, 4), em(1.05, 3), { olha: [al[0], al[2]], clip: 's_lootmid' });
  tm.umPlano = true;
});

if (TOM[125]?.a) TOM[125].al = ['a', 1.1];
for (const k of [8, 53, 70, 76, 98, 112, 114, 128]) if (TOM[k]?.c) { TOM[k].c = TOM[k].c.map(([a, e, d]) => [a, e, d * 1.35]); TOM[k].umPlano = true; }   // corpo colado na câmera ou atrás do painel
for (const k of [65, 86, 102]) if (TOM[k]?.c) TOM[k].c = TOM[k].c.map(([a, e, d]) => [a, e, d * 1.35]);   // cabeça cortada ou costas coladas na câmera
if (TOM[3]?.a) TOM[3].al = ['a', 1.1];   // ele ficava atrás do painel, na borda do quadro
if (TOM[112]?.a) TOM[112].al = ['a', 1.0];

// paradas apontadas pelo conferir.mjs
for (const k of [0, 4, 6, 15, 21, 22, 24, 26, 34, 40, 48, 70, 76, 115]) if (TOM[k]?.a) TOM[k].entra = true;

for (const k of [42]) if (TOM[k]) TOM[k].umPlano = false;   // LR07: plano de 7,6 s ganha o segundo ângulo
for (const k of [44, 67, 77]) if (TOM[k]?.c) { TOM[k].c = TOM[k].c.map(([a, e, d]) => [a, e, d * 1.35]); TOM[k].umPlano = true; }   // LM08: corpo sob a modal
if (TOM[77]?.a) TOM[77].al = ['a', .25];

// ---------- capítulos e mapa ----------
const CAPITULOS = [['A SAÍDA', 'Item_Backpack'], ['A MOCHILA', 'Item_AliceBag'], ['O PESO', 'Item_Duffelbag'], ['A ARMA', 'Item_Crowbar'], ['O CAMINHO', 'Item_BootsARmy'],
  ['O CARRO', 'Item_CarKey'], ['A PORTA', 'Item_Door'], ['A LUTA', 'Item_DeadPerson_MaleZombie'], ['A VOLTA', 'Item_CarGastank'], ['A CONFERÊNCIA', 'Item_Map']];
const NOS = [['mochila', 'MOCHILA'], ['peso', 'PESO'], ['arma', 'ARMA'], ['caminho', 'CAMINHO'], ['carro', 'CARRO'], ['porta', 'PORTA'], ['luta', 'LUTA'], ['volta', 'VOLTA']];
const FOTOS = [
  { id: 'mochila', l: 'loja', i: 11.6, y: .2, j: 14.7, az: 0, el: 55, dist: 3, mostra: bolsas },
  { id: 'peso', l: 'loja', i: 13.1, y: .25, j: 14.55, az: 20, el: 34, dist: 2.0, mostra: ['bArmacao', 'saco'] },
  { id: 'arma', l: 'garagem', i: MESA[0], y: TMESA, j: MESA[1] + .15, az: 8, el: 52, dist: 2.9, mostra: armas },
  { id: 'caminho', l: 'rua', i: 12, y: .8, j: 22.6, az: 50, el: 20, dist: 8 },
  { id: 'carro', l: 'carros', i: 14, y: .8, j: 9, az: 24, el: 26, dist: 14 },
  { id: 'porta', l: 'casaSuburbio', i: 13, y: 1.1, j: 11, az: 196, el: 14, dist: 6 },
  { id: 'luta', l: 'rua', i: 11.6, y: .9, j: 22.8, az: 0, el: 22, dist: 6 },
  { id: 'volta', l: 'portao', i: 13, y: .9, j: 14, az: 20, el: 20, dist: 8, hora: 17 },
];

for (const tm of TOM) if (!tm.a && tm.c && (tm.l === 'casaDentro' || tm.l === 'carros' || COMODOS[tm.l])) { tm.umPlano = true; if (tm.l === 'casaDentro' || COMODOS[tm.l]) tm.c = tm.c.map(([az, el, d]) => [az, el, d * 1.35]); }
for (const tm of TOM) if (tm.z && tm.umPlano === undefined) tm.umPlano = true;
for (const tm of TOM) if (tm.l === 'casaSuburbio' && tm.a) tm.p = ['porta', ...(tm.p || [])];

// ---------- PILOTO DA ABERTURA (29/12, Klistro: "início horrível, falta jogo de câmeras, cenário pobre") ----------
// saque amontoado no chão (itens do jogo), ação em cada plano e um plano por verbo na fala "preparar, carregar, armar...".
const MONTE = [['planks', 'producebox_large', -.95, .75, .3], ['prop', 'propanetank', -.5, 1.05, 0], ['gal', 'jerrycan', .55, .8, .6], ['tinta', 'painttinred_ground', .95, 1.1, 0], ['vid', 'boxofjars', .1, 1.25, .2],
  ['caixa', 'producebox_medium', .95, .6, -.4], ['mart', 'hammer', -.15, .85, 1.2], ['pe', 'crowbar', .4, 1.5, 1.4], ['lata1', 'canclosedsoup', -.3, 1.45, 0], ['lata2', 'canclosedcorn', -.6, 1.55, 0],
  ['cereal', 'cereal', -.95, 1.3, .5], ['radio', 'radioblack_ground', 1.3, .95, -.6], ['kit', 'firstaidkit_camping', -1.3, 1.0, .7], ['suco', 'juicebottle_orangejuice', .25, .65, 0]];
const HEROI = [10.5, 13.0], monte = MONTE.map(m => 'm_' + m[0]);
const montaAntes = monta;
const montaPiloto = async () => { const r = await montaAntes();
  for (const [k, n, dx, dz, ry] of MONTE) poe('m_' + k, n, 'loja', HEROI[0] + dx, HEROI[1] + dz, { ry, lado: n === 'producebox_large' ? .6 : undefined });
  poe('mochP', 'alice_pack_ground', 'loja', HEROI[0] + .75, HEROI[1] + .15, { ry: -.5 });
  montaCenas();
  return r; };
const LJ = o => ({ l: 'loja', h: 10, entra: false, tremor: 2.2, ...o }), aqui = (clip, o) => fica(HEROI, 0, clip, o);
// CENA VIVA (29/12, Klistro: "tudo parado, parece um powerpoint"): objeto que se mexe, porta que abre, carro que sai; tudo função do tempo
const faz = (...passos) => coreo(passos.map(p => ({ mistura: .25, loop: true, ry: 0, de: HEROI, ...p })));
const curva = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
// o objeto sai do lugar, sobe em arco e entra no destino (some ao chegar)
// arco baixo, quase sem girar (31/12, Klistro: "objetos voando"): parece posto na bolsa, não arremessado
function voa(chave, destino, s, em, dura = .5, alto = .62) {
  const o = PROPS[chave]; if (!o || s < em) return; const b = lembra(o), q = curva((s - em) / dura); o.userData.voando = true;
  if (s > em + dura) { o.visible = false; return; }
  o.position.lerpVectors(b.p, destino, q); o.position.y += Math.sin(q * PI) * alto; o.rotation.set(b.r.x + q * .6, b.r.y + q * .9, b.r.z); o.scale.multiplyScalar(1 - .5 * q * q);
}
// poste do jogo que acende com a explicação (escuro, meia-luz, claro): [[em, força 0 a 1], ...]
// o poste só existe na tomada dele: fora dela tapava as lutas da rua
function mostraPoste(v) { if (!POSTE) return; for (const c of POSTE.g.children) if (c !== POSTE.luz) c.visible = v; if (!v) { POSTE.luz.intensity = 0; POSTE.lampada.material.color.setScalar(.22); } }
function poste(passos) { return ({ s }) => { mostraPoste(true); let v = 0; for (const [em, f] of passos) if (s >= em) v += (f - v) * Math.min(1, (s - em) / .35); POSTE.luz.intensity = 26 * v; POSTE.lampada.material.color.setScalar(.25 + v * 2.6); }; }
var POSTE, FANTASMA;
// na corrida, quem está sem bolsa aparece de verdade: passa à frente na raia verde (31/12, Klistro: "refine" o exemplo da corrida)
function fantasma({ tm, l, s }) { const h = FANTASMA; if (!h) return; const w = tm.corrida; h.g.visible = !!w; if (!w) return;
  const d = Math.max(0, s - w.em), c = P(l, w.i, w.j), andou = d * w.v * w.raias[0][1];
  pose(h, { x: c.x + andou, z: c.z, ry: PI / 2, clip: d > 0 ? ['s_walk', quadroDe('s_walk', andou), true] : ['s_idle', s * 26, true] }); PZ.apoiar(h, 0); }
function vivo(o) {
  repoe();
  mostraPoste(false); fantasma(o);
  o.tm.vivo?.(o); salta(o, PROPS);
}
// os itens do monte entram na mochila um atrás do outro
const guarda = (ini, passo) => ({ s }) => { const boca = P('loja', HEROI[0] + .75, HEROI[1] + .15, .55); monte.forEach((n, i) => voa(n, boca, s, ini + i * passo));
  const m = PROPS.mochP; if (m?.visible) { lembra(m); const bate = monte.reduce((a, _, i) => { const d = s - (ini + i * passo + .55); return d > 0 && d < .25 ? a + Math.sin(d / .25 * PI) : a; }, 0); m.scale.multiplyScalar(1 + .12 * bate); } };
// porta abre pela dobradiça
const abre = em => ({ s }) => { const o = PROPS.porta, b = lembra(o), a = curva((s - em) / .5) * 1.7; o.position.x = b.p.x - .49 + .49 * Math.cos(a); o.position.z = b.p.z - .49 * Math.sin(a); o.rotation.y = a; };
// carro dá ré e sai da vaga
const sai = ({ s }) => { L.carros.raiz.children.filter(c => /car_smallcar/.test(c.userData.uid || '')).forEach(c => { const b = lembra(c); c.position.z = b.p.z + curva(s / 1.3) * 3.2; c.position.y = b.p.y + Math.abs(Math.sin(s * 23)) * .012; }); };
const ABERTURA = [
  // ABERTURA A FRIO (29/12, Klistro: "início muito fraco"): começa na briga, mostra o fim errado, rebobina até a mochila.
  // fala 0: um zumbi na frente — empurra, acerta, ele cai
  RU({ h: 17.2, ceu: 'entardecer', r: 'saque', vento: 2, a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [10.6, 22.8], ry: LESTE }, { em: 1.1, clip: 's_shove', mistura: .12 }, { em: 2.1, clip: 's_attackbat', mistura: .15 }, { em: 2.9, clip: 's_walk', loop: 1, para: [11.8, 22.8], anda: 1.5, mistura: .3 }, { em: 3.7, clip: 's_attackfloorstamp_bat', mistura: .15 }, { em: 4.8, clip: 's_attackfloorstamp_bat', mistura: .2 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [12.3, 22.8], para: [11.35, 22.8], anda: .85, ry: OESTE }, { em: 1.35, clip: 'z_staggerback', raiz: true, vel: 1.2, mistura: .1 }, { em: 2.35, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }, { em: 4.3, clip: 'z_hitreact_flooronback', mistura: .08 }] }, { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [16.0, 20.4], para: [12.6, 22.0], anda: .75, ry: OESTE }] }],
    impactos: [[2.37, 11.9, 22.8, 1.5]], al: [[11.2, 1, 22.8]], g: ['1', 'ZUMBI NA FRENTE: VOCÊ SE VIRA', Vd, .3, 'Item_DeadPerson_MaleZombie'],
    planos: [{ ate: .26, c: [[-38, 5, 2.3], [-30, 4, 1.8]], al: [[11.9, 1.4, 22.8]] }, { ate: .62, c: [[10, 6, 3.6], [-6, 6, 3.1]], al: [[11.1, .9, 22.8]] }, { c: [[38, 20, 4.4], [24, 14, 3.4]], al: [[11.6, .6, 22.8]] }] }),
  // fala 1: três juntos — cercado, mordido, no chão
  RU({ h: 17.3, ceu: 'entardecer', r: 'saque', vento: 2.6, tremor: 2.8, a: coreo([{ em: 0, clip: 's_idlebat', loop: 1, de: [10.6, 22.8], ry: LESTE }, { em: .55, clip: 's_hitreact', mistura: .12 }, { em: 1.25, clip: 's_death', mistura: .2 }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [11.7, 22.8], para: [11.25, 22.8], anda: 1.0, ry: OESTE }, { em: .25, clip: 'z_lunge', mistura: .15 }, { em: .9, clip: 'z_bite', mistura: .2 }] },
      { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [10.4, 24.2], para: [10.6, 23.5], anda: .9, olha: [10.6, 22.8] }, { em: .55, clip: 'z_lunge', olha: [10.6, 22.8], mistura: .15 }] },
      { linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [9.6, 21.6], para: [10.25, 22.2], anda: .9, olha: [10.6, 22.8] }, { em: .65, clip: 'z_lunge', olha: [10.6, 22.8], mistura: .15 }] }],
    impactos: [[1.35, 10.85, 22.8, 1.45]], al: [[10.7, .8, 22.8]], g: ['3', 'AO MESMO TEMPO: VOCÊ CAI E MORRE', R, .3, 'Item_DeadPerson_MaleZombie'],
    planos: [{ ate: .32, c: [[20, 62, 5.2], [42, 56, 4.2]], al: [[10.7, .5, 22.8]] }, { ate: .62, c: [[34, 30, 3.6], [46, 32, 3.1]], al: [[10.7, .45, 22.8]] }, { c: [[-30, 38, 3.8], [-46, 50, 4.8]], al: [[10.7, .35, 22.8]] }] }),
  // fala 2: o tempo volta até antes da saída
  RU({ rebobina: [0, 1], r: 'saque', umPlano: true, n: [k('Item_Backpack', 'COMEÇA ANTES', 'Na hora de arrumar a mochila', A, .3)], c: [[0, 10, 4], [0, 10, 4]], al: [[11, 1, 22.8]] }),
  LJ({ parte: 'arrumar', r: 'saqueCasa', umPlano: true, a: aqui('s_lootlow'), p: ['mochP', ...monte], vivo: guarda(.3, .2), c: [[58, 20, 3.6], [34, 18, 3.0]], al: [[11.0, .95, 13.4]] }),
  // fala 3: um plano por capítulo, na palavra em que ele é dito
  // 31/12, Klistro: "a apresentação está muito ruim": título sobre ele descendo a rua no fim da tarde, e um plano cheio por passo
  RU({ h: 17.7, ceu: 'entardecer', r: 'saque', umPlano: true, vento: 2, g: ['A saída para saquear', 'VAMOS REFAZER A SAÍDA INTEIRA', B, 0, 'Item_Backpack'], a: coreo([{ em: 0, clip: 's_walk', loop: 1, de: [8.6, 22.8], para: [12.4, 22.8], anda: 1.25, ry: LESTE }], { mao: 'peca' }), c: [[78, 3, 4.6], [96, 4, 4.0]], al: ['a', .55] }),
  LJ({ parte: 'Mochila', n: [k('Item_Backpack', 'PASSO 1', 'Mochila', Az, 0)], r: 'saqueCasa', umPlano: true, a: aqui('s_lootmid'), p: ['mochP', ...monte], toca: monte, vivo: guarda(.05, .09), c: [[52, 18, 3.6], [44, 16, 3.1]], al: [[11.0, .3, 13.4]] }),
  RU({ h: 16.5, parte: 'peso', n: [k('Item_Duffelbag', 'PASSO 2', 'Peso', Az, 0)], r: 'bolsaMilitar', umPlano: true, a: coreo([{ em: 0, clip: 's_walk_bag', loop: 1, de: [9.6, 23.0], para: [13.0, 23.0], anda: .9, ry: LESTE }], { mao: 'viagem' }),
    corrida: { em: -1.4, i: 8.6, j: 21.8, v: 1.3, larga: .6, raias: [['sem bolsa', 1, '#63d86a'], ['com bolsa', .8, '#ffb03a']] }, c: [[188, 24, 5.6], [170, 22, 5.2]], al: ['a', .05] }),
  { ...PREVIA.arma(), parte: 'arma', umPlano: true, n: [k('Item_Crowbar', 'PASSO 3', 'Arma', Az, 0)] },
  RU({ h: 16.5, parte: 'caminho', n: [k('Item_Map', 'PASSO 4', 'Caminho', Az, 0)], r: 'saque', umPlano: true, a: coreo([{ em: 0, clip: 's_run', loop: 1, de: [9.4, 22.6], para: [12.4, 22.6], anda: 2.2, ry: LESTE }], { mao: 'peca' }),
    z: [{ linha: [{ em: 0, clip: 'z_idle', loop: 1, de: [15.4, 21.6], ry: LESTE }, { em: .15, clip: 'z_idle', loop: 1, olha: [11, 22.6], mistura: .3 }] }], ondas: [{ em: -.4, segue: true, r: 4.5, cor: '#ffb03a' }], c: [[20, 40, 8.6], [6, 38, 8.0]], al: [[12.2, .5, 22.4]] }),
  CA({ parte: 'carro', n: [k('Item_CarKey', 'PASSO 5', 'Carro', Az, 0)], umPlano: true, tremor: 1, vivo: sai, a: coreo([{ em: 0, clip: 's_run', loop: 1, de: [9.6, 12.8], para: [7.6, 10.6], anda: 2.6 }]), c: [[40, 14, 9], [32, 12, 8]], al: [[6, .8, 9.8]] }),
  { ...PREVIA.porta(), parte: 'porta', umPlano: true, n: [k('Item_Door', 'PASSO 6', 'Porta', Az, 0)] },
  RU({ h: 16.5, parte: 'luta', n: [k('Item_DeadPerson_MaleZombie', 'PASSO 7', 'Luta', Az, 0)], r: 'saque', umPlano: true, a: coreo([{ em: 0, clip: 's_attackbat', de: [11, 22.8], ry: LESTE }], { mao: 'peca' }), impactos: [[.27, 12.0, 22.8, 1.6]],
    z: [{ linha: [{ em: 0, clip: 'z_walk', loop: 1, de: [12.4, 22.8], para: [12, 22.8], anda: .8, ry: OESTE }, { em: .27, clip: 'z_staggerbackfall', raiz: true, mistura: .1 }] }], c: [[24, 14, 5.0], [36, 12, 4.6]], al: [[11.7, 1, 22.8]] }),
  { ...PREVIA.volta(), parte: 'volta', umPlano: true, n: [k('Item_CarGastank', 'PASSO 8', 'Volta', Az, 0)] },
  // fala 4: a conferência antes do portão
  PO({ alto: true, r: 'saque', vento: 2.2, tremor: 2, a: coreo([{ em: 0, clip: 's_walk', loop: true, de: [13, 17.6], para: [13, 15.2], anda: 1.25 }, { em: 1.9, clip: 's_emotewipebrow', de: [13, 15.2], ry: PI, mistura: .3 }, { em: 3.5, clip: 's_walk', loop: true, de: [13, 15.2], para: [13, 13.8], anda: .7, mistura: .3 }]), z: [[5, 20.5, 'z_walk', { para: [12, 19.5], vel: .7 }], [21, 21, 'z_walk', { para: [15, 19.8], vel: .6 }]], n: [k('Item_Door', 'NO FIM', 'Conferência antes do portão', A, .4)], al: [[13, 1, 14.4]],
    planos: [{ ate: .38, c: [[26, 10, 2.4], [10, 8, 2.0]], al: ['a', 1.4] }, { ate: .7, c: [[196, 14, 3.4], [178, 10, 2.8]], al: ['a', 1.2] }, { c: [[30, 18, 7], [8, 16, 5]], al: [[13, 1, 14.4]] }] }),
];
for (const tm of ABERTURA) if (tm.planos) { tm.c = tm.planos[0].c; tm.al ??= tm.planos[0].al; }
// capítulos 3 (arma) e 6 (porta): cenas encadeadas, no lugar das tomadas antigas (índices da lista antes da abertura)
for (const [cap, c] of [[CAP3, CLIMA[3]], [CAP6, CLIMA[6]]]) for (const tm of cap) if (['rua', 'portao', 'casaSuburbio'].includes(tm.l) && !tm.ceu) Object.assign(tm, c.ceu ? { ceu: c.ceu } : { h: c.h }, { solGiro: c.sol || 0 });
TOM.splice(39, CAP3.length, ...CAP3); TOM.splice(80, CAP6.length, ...CAP6);
TOM.splice(0, 5, ...ABERTURA);
anima(TOM, ABERTURA.length);
TOM[ABERTURA.length + 26].umPlano = false;   // LR07: 7 s num ângulo só é demais

TOM[ABERTURA.length + 24].semLado = TOM[ABERTURA.length + 24].semSaida = true;   // a mochila de viagem fica no chão ao lado dele
// o corte é o ÚLTIMO passo. tm.linha = número da fala antes do corte.
{ let f = -1; TOM.forEach(tm => { tm.linha = (tm.parte ? f : ++f) + 1; }); }
for (let k = TOM.length - 1; k >= 0; k--) if (CORTA.includes(TOM[k].linha)) TOM.splice(k, 1);
// a etiqueta no objeto só diz o NOME (o número está na ficha); as de título genérico somem
for (const tm of TOM) if (tm.aponta && tm.linha > 5) tm.aponta = tm.aponta.filter(x => !/^(ESPAÇO|CHEIA)/.test(x[1])).map(([alvo, nome, , f, ap]) => [alvo, nome, '', f, ap]);
// o número grande que virou linha da ficha sai da cena (um foco por vez); ficam os do gancho e o do fim
for (const tm of TOM) { if (tm.g && tm.linha > 5 && tm.linha !== 129) delete tm.g; delete tm.linha; }

await video({
  id: 'saque', calmo: true, estilo: 'texto', fichas: FICHAS, selos: SELOS, mapaDur: 2.2,
  antes: tempos => jornada(TOM, { ...tempos, de: ABERTURA.length }),   // ele chega, age, reage e sai em toda tomada simples
  lugares: X, z0: Z0, mapas: MAPAS, itens: NOMES, tamanhos: TAMANHOS, maos, monta: montaPiloto, tomadas: TOM, capitulos: CAPITULOS,
  roupa: (tm, cap) => tm.r || (cap === 1 || cap === 3 ? 'saqueCasa' : 'saque'),
  clipes: [...CLIPES_JORNADA, ...CLIPES_CENAS, 's_run_bag', 's_vaultoverstart_bag', 's_vaultover_fail', 's_climbwindowbackfall_getup', 's_idleplasticbag', 's_idle_bag', 's_walk_bag', 's_takerack', 's_loothigh', 's_unpackbox', 's_lootmid', 's_lootlow', 's_walk', 's_walksneak', 's_idlesneakflashlight', 's_idlegascan_refuelcar', 's_attackfloorbat', 'z_shovestagger_2m', 's_idlebat', 's_attackbat', 's_attackfloorstamp_bat', 's_walkbwdaimbat', 's_yawn', 's_wipe', 's_hitreact', 's_death', 's_breath2h', 's_shove', 's_run', 's_sitground_in', 's_sitground', 's_sitground', 's_emoteheavybreathing', 's_emotepaintorso', 's_emotepainleftarm', 's_walklightlimpr', 's_idleeating1hand', 's_idledrinkpopcan', 's_emotetiredstretch2h', 's_emotewipetorso02', 's_run_bag', 's_sprint_bag',
    'z_walk', 'z_idle', 'z_turnl180_alerted', 'z_lunge', 'z_bite', 'z_staggerback', 'z_staggerbackfall', 'z_hitreact_headright', 'z_hitreact_uppercut', 'z_hitreact_flooronback', 'z_hitdeath_headtopbehind'],
  duranteTomada: o => { restauraJanelas(); zumbis(o); fauna(o); vivo(o); },
  zonas: { loja: [[11, 14, 9]], mercado: [[11, 14, 9]], garagem: [[11, 14, 9]], vestiario: [[11, 14, 9]], casaSuburbio: [[13, 8.5, 2.5], [9, 9.5, 1.5]], portao: [[13, 14, 3], [13, 17, 3]], carros: [[14, 11, 12]], rua: [[13, 22.8, 7]] },
  flores: { carros: 160, portao: 260 },
  // fundo de cidade nos lugares abertos (casas vizinhas e postes com fios)
  cidade: {
    rua: { casas: [[4, 29, 8, 5], [16, 31, 7, 5], [27, 29, 9, 5], [41, 31, 8, 5]], postes: [{ z: 17.7, de: 3, ate: 45, cada: 7 }] },
    casaSuburbio: { casas: [[0, 22, 5, 5], [24, 12, 7, 6], [23, 23, 8, 5]], postes: [{ z: 4, de: 2, ate: 30, cada: 7 }] },
    carros: { casas: [[1, 20, 7, 5], [12, 21, 8, 5], [24, 20, 7, 5]], postes: [{ z: 17.6, de: 1, ate: 29, cada: 7 }] },
  },
  nos: NOS, mapa: { titulo: 'A SAÍDA PARA SAQUEAR', sub: 'PROJECT ZOMBOID · BUILD 42' },
  imagens: CAPITULOS.map(c => c[1]),
  fotos: FOTOS,
});
