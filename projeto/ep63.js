// EP 63 — A revista vale um nível — cenas 3D. Roteiro: roteiros/ep63-revistas-receitas.md; decupagem: ep63.tomadas.json (9 tomadas).
// Lugar: a oficina do Sandbox (assets/sandbox/oficinaMetal.cena.json). T0–T1: uma luta só, do pátio para dentro, e o portão fechado na cara da horda.
// T2 prateleira, T3 bancada, T4–T7 bigorna e forja; T8 abre o portão e mata os cinco que ficaram lá fora. O martelo que mata é o que forja.
import { THREE, PZ, S, Z, scene, U, burst } from './engine.js';
import { camOn, sombras, umaLuz, portaoTela, prateleiraVazada, arruma, pendura, emFila } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue, moscas } from './animacoes.js';
import { zumbiDoTraje } from './extra/zumbis.js';
import * as CL2 from './extra/clima2.js';
import { montarSandbox } from './cena.js';
import { preparaElenco, atua, vida } from './elenco.js';
import { expr, rodar, palavra, prepara, seq, junto, maos, hora, luz, som, cenario, quem, encosta, leva, bolso, lampiao, sm, mundoDoJogo, zumbiEm, horda, ritmo, CLIPES_HORDA_1H, PLANO } from './tomada.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara(...CLIPES_HORDA_1H, 's_read', 's_lootmid', 's_lootlow', 's_idle', 's_walk', 's_walknoaim1hand', 's_idlenoaim1hand', 's_idlehammer_surface', 's_emoteno', 's_emoteyes', 's_emoteundecided');
await preparaElenco('z_doorbang', 'z_doorclaw', 'z_doorshoulder');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/oficinaMetal.cena.json');
delete CENA.clima;
// fora: forja elétrica, martelo e alicate errados (entram os da receita), móvel no caminho do portão
const FORA = new Set(['l0', 'l23', 'l8', 'l9', 'l32', 'l5', 'l6', 'l31', 'l33', 'l39', 'l40', 'l41', 'l42', 'l43', 'l44', 'l45', 'l48', 'l49', 'l54', 'l79', 'l80', 'l81', 'l82', 'l83', 'l84', 'l85', 'l110', 'l86', 'l87', 'l88', 'l73', 'l74', 'l71', 'l16', 'l26']);
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item) && !FORA.has(o.uid));
// paredes na altura do jogo nos quatro lados (Bruno 23/12, A19): nada de mureta; a câmera vê por cima delas
CENA.paredes.forEach(p => { delete p.corte; });
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
novo('forja_fogueira', 'movel.crafted_01_61', 8, 6.4);   // Forja Primitiva: anel de pedra com brasa + bigorna de pedra (2 ladrilhos)
novo('caixa_red', 'movel.location_business_machinery_01_32', 5, 14, { rot: 2 });
const TOPO = .893;   // alto da bigorna: a altura em que o martelo do s_idlehammer_surface chega (0,524 do toco + 0,369)
{ const u = id => CENA.objetos.find(o => o.uid === id); u('l4').y = .524; u('l17').x = 5.6; u('l20').x = 8.1; Object.assign(u('l36'), { x: 6, z: 8, item: 'movel.crafted_01_25', categoria: 'movel' });   // tambor de água da têmpera (o barril de madeira parecia flutuar)
  Object.assign(u('l3'), { x: 12.07, z: 8.22 });   // o toco fica debaixo da base da bigorna (medido na malha: a base não é o meio dela, o chifre avança)
  u('l21').x = 7.4; u('l22').x = 7.7; }
[[7, 3], [12, 3], [20, 3]].forEach(([x, z]) => novo('janela_n' + x, 'movel.fixtures_windows_01_24', x, z, { rot: 1 }));
novo('janela_o', 'movel.fixtures_windows_01_24', 4, 12, { rot: 3 });
novo('lampada', 'movel.lighting_outdoor_01_49', 7.4, 10.4, { rot: 3 });   // dentro da oficina, virado para a bigorna (Bruno 23/12)
// o objeto fica no MEIO do ladrilho: 12,0 aqui = 12,5 no P(). Na bigorna, do chifre para a ponta de cá: encabeçar, martelo, peça, pinça
novo('sucata', 'objeto.ironscrap', 12.0, 8.12, { y: TOPO });
novo('pinca', 'objeto.tongs', 11.93, 7.98, { y: TOPO, giro: [0, 90, 0] });   // ao longo do tampo: atravessada, os cabos iam até o avental dele
novo('encabecar', 'objeto.headertool', 11.97, 7.76, { y: TOPO });
['pregos', 'pregos_b'].forEach((u, i) => novo(u, 'objeto.nails', 12.05, 8.12 + i * .08, { y: TOPO, rot: i % 2 * 2 }));   // o monte dos dez pregos
novo('martelo', 'objeto.smithinghammer', 12.0, 7.95, { y: TOPO + .02, giro: [0, 180, 0] });   // cabo virado para ele
novo('revista', 'objeto.magazineground', 17.5, 3.2, { y: .85 });
novo('revista2', 'objeto.magazineground', 9.37, 3.27, { y: .72 });
{ const u = id => CENA.objetos.find(o => o.uid === id); Object.assign(u('l1'), { x: 9.92, z: 9.36 }); Object.assign(u('l2'), { x: 9.6, z: 9.12 }); }
// o terreno do mapa acaba em 34 × 28: grama e mata em volta, para a câmera aberta não mostrar o vazio
for (let x = -16; x < 50; x++) for (let z = -14; z < 46; z++) if (x < 0 || z < 0 || x >= 34 || z >= 28) CENA.pisos.push({ x, z, andar: 0, tex: 'grama' });
[[-3, 24], [-6, 17], [-4, 31], [2, 33], [7, 36], [13, 32], [19, 34], [26, 31], [-9, 27], [-5, 8], [-8, 1], [3, -4], [10, -6], [17, -4], [24, -6]].forEach(([x, z], i) => novo('mata' + i, 'vegetacao.arvore_riverbirch_jumbo', x, z));
// ---------- estoque arrumado (Bruno 23/12): cada tábua com um tipo de coisa, em fila ou pilha, só item do jogo; a posição sai do arruma() ----------
const fila = (t, it, n, pilha = 1, o = {}) => Array.from({ length: n }, (_, i) => Array.from({ length: pilha }, (_, k) => { const u = `e_${t}_${it}_${i}_${k}`; novo(u, 'objeto.' + it, 20, 5, o); return u; }));
const ESTOQUE = [
  // 1ª (a da revista): ferramentas em cima, a revista entre pregos e parafusos, lingotes por metal embaixo
  ['l55', 2, [...fila('a', 'toolbox_ground', 1, 1, { rot: 1 }), ...fila('a', 'toolbox_wooden', 1), ...fila('a', 'jerrycan', 1, 1, { rot: 1 })]],
  ['l55', 1, [...fila('b', 'nailsbox', 1), ['revista'], ...fila('b', 'screwsbox', 1, 2)], { z: 1, ate: .92 }],
  ['l55', 0, [...fila('c', 'steelingot', 2, 3, { rot: 1 }), ...fila('c', 'copperingot', 1, 3, { rot: 1 }), ...fila('c', 'brassingot', 1, 2, { rot: 1 })], { ate: .85 }],
  // 2ª: moldes e cadinhos da fundição, colas e tintas, gás e combustível
  ['l56', 2, [...fila('d', 'ceramiccrucible', 1), ...fila('d', 'ceramicingotcast', 1), ...fila('d', 'ceramiccruciblesmall', 2), ...fila('d', 'ironingotmold', 1)]],
  ['l56', 1, [...fila('e', 'painttinempty_ground', 3), ...fila('e', 'woodglue', 3), ...fila('e', 'ducttape', 1, 2)]],
  ['l56', 0, [...fila('f', 'propanetank', 1), ...fila('f', 'gascan_ground', 1), ...fila('f', 'bucketforged', 1)]],
  // 3ª: caixa e rolos de arame, consumíveis, peças pesadas
  ['l57', 2, [...fila('g', 'parcel_hardware_large', 1), ...fila('g', 'wirestack', 1), ...fila('g', 'barbedwirestack', 1)]],
  ['l57', 1, [...fila('h', 'clayjar', 1), ...fila('h', 'weldingrods', 2), ...fila('h', 'nutsandbolts', 1)]],
  ['l57', 0, [...fila('i', 'heavychain', 1), ...fila('i', 'gravelbag', 1), ...fila('i', 'circularsawblade', 1, 3)]],
];
// ---------- ambientação por estação (Bruno 23/12, "revise a diversificação e os posicionamentos"): cada canto com um trabalho, item que não repete, ----------
// ---------- passagem (porta z 8–9), caminho dele e da horda livres; nada escondido atrás da divisória (z < 10) nem do muro da frente ----------
const M = 'movel.', O = 'objeto.';
[['relogio', M + 'walls_decoration_01_105', 11, 3], ['cortica', M + 'location_business_office_generic_01_7', 13, 3], ['luz_parede', M + 'lighting_indoor_02_50', 14, 3], ['lixo_lata', M + 'trashcontainers_01_16', 4, 3],   // parede das bancadas
  ['carrinho', M + 'location_community_medical_01_49', 8.4, 12],   // solda: mesa, gás e ferramenta sobre rodas
  ['cx1', M + 'furniture_storage_02_16', 8, 15], ['cx2', M + 'furniture_storage_02_26', 8, 15], ['cx3', M + 'furniture_storage_02_19', 7, 15],   // caixas ao lado do portão (a 26 é a de cima da pilha)
  ['pal_a', M + 'construction_01_5', 16, 10], ['pneus', M + 'location_business_machinery_01_52', 20, 12], ['tambor_l', M + 'crafted_01_30', 20, 10],   // matéria-prima
  ['arm_azul', M + 'furniture_storage_02_5', 17, 6, 3], ['arm_metal', M + 'furniture_storage_02_0', 17, 7, 3], ['carga', M + 'industry_03_73', 20, 8],   // depósito
  ['cx4', M + 'furniture_storage_02_16', 22, 11], ['cx7', M + 'trashcontainers_01_24', 21, 11],
  ['ferr_chao', O + 'toolbox_ground', 13.6, 9.2], ['balde2', O + 'bucket_ground', 9.6, 5.6],   // ao lado da bigorna e da forja
  ['pneu_f', M + 'location_business_machinery_01_51', 9, 17]].forEach(([u, it, x, z, rot = 0]) => novo(u, it, x, z, { rot }));
[[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1], [1, 2]].forEach(([i, k], n) => novo('tora' + n, 'objeto.log', 6.3 + i * .24, 5.9, { y: k * .2 }));   // toras da forja, em pilha
for (let k = 0; k < 4; k++) novo('chapa' + k, 'objeto.metalsheet', 15.78, 10, { y: .23 + k * .02, giro: [0, k * 3, 0] });
for (let k = 0; k < 5; k++) novo('barra' + k, 'objeto.ironbarstock', 16.04 + k * .09, 10, { y: .23 });
// dois montes, cada um com o seu material: sucata (entre a porta e o palete) e minério com coque (atrás da forja)
[['scrapmetal', 0, 0, 0], ['steelscrap', .3, .12, 40], ['unusablemetal', .1, .38, 100], ['brassscrap', -.28, .22, 200], ['copperscrap', .36, .42, 300], ['engineparts', .62, .1, 30], ['muffler', -.1, -.3, 75]].forEach(([m, x, z, g], i) => novo('sucata_m' + i, O + m, 14.4 + x, 9.6 + z, { giro: [0, g, 0] }));
[['ironore', 0, 0, 0], ['copperore', .36, .06, 70], ['ironore', .16, .34, 150], ['coke', -.26, .3, 20]].forEach(([m, x, z, g], i) => novo('minerio' + i, O + m, 7.3 + x, 5.0 + z, { giro: [0, g, 0] }));
// em cima das bancadas: [uid, malha, giro]; o emFila mede e espaça (nada em cima do outro)
const TAMPOS = [
  [[['l17'], ['l18'], ['l19'], ['b_trena', 'measuringtape', 0]], [6.05, 3.5], [6.95, 3.5], .714],   // medir e desbastar, ao lado do esmeril
  [[['b_torno', 'crudebenchvise', 0], ['l20'], ['l21'], ['l22'], ['b_barra', 'ironbarstockhalf', 90]], [7.25, 3.5], [8.9, 3.5], .714],   // cortar
  [[['b_press', 'visegrips', 60], ['b_porcas', 'nutsandbolts', 0], ['b_caneca', 'mug', 0]], [10.28, 3.5], [10.95, 3.5], .714],   // ajustar (a esquerda fica livre para a revista)
  [[['l28'], ['b_mach', 'handaxe', 90], ['l29'], ['b_aro', 'ironband', 0]], [4.5, 5.2], [4.5, 6.85], .714],   // peças prontas
  [[['l47'], ['m_mac', 'leadpipe', 0], ['m_var', 'weldingrods', 90]], [6.3, 12.5], [7.8, 12.5], .663],   // solda
  [[['c_ali', 'metalworkingpliers', 90], ['c_fenda', 'screwdriver', 90]], [8.72, 12.5], [9.1, 12.5], .81],
];
TAMPOS.forEach(([L]) => L.forEach(([u, m, g]) => m && novo(u, O + m, 6, 6, { giro: [0, g, 0] })));
// ferramentas nos dois painéis perfurados, acima das bancadas: [uid, malha, x no mundo da oficina, de cabeça para baixo?]
const PAINEL = [['p_garra', 'hammerforged', 5.5], ['p_tesoura', 'sheetmetalsnips_open', 5.8], ['p_serra', 'smallmetalworkingsaw', 6.1], ['p_marreta', 'enginemaul', 6.42],
  ['p_tenaz', 'tongs', 9.45], ['p_corta', 'boltcutters', 9.78], ['p_chave', 'wrench', 10.06], ['p_cano', 'pipewrench', 10.32], ['p_fura', 'handdrill', 10.66]];
PAINEL.forEach(([u, m, x]) => novo(u, 'objeto.' + m, x - .5, 3, { y: 1.3 }));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x, y, Z0 + z);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
// toco mais estreito para ele ficar de pé junto da bigorna sem entrar na madeira
porUid('l3').scale.set(.54, .7, .8); porUid('l3').traverse(m => { ['h', 'tampo'].forEach(k => { if (typeof m.userData[k] === 'number') m.userData[k] *= .7; }); });
['sucata', 'pinca', 'encabecar', 'pregos', 'pregos_b', 'martelo'].forEach(u => { porUid(u).traverse(m => { m.userData.sobreItem = 'em cima da bigorna'; }); });
['l55', 'l56', 'l57'].forEach(u => prateleiraVazada(porUid(u)));
await PZ.loadIso();
const PORTAO = portaoTela(MAPA.C.G, 10, 16);   // vão x 10–14 da parede da frente (z 16)
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo, { real: true });
ESTOQUE.forEach(([u, t, col, o]) => arruma(porUid(u), t, col.map(p => p.map(porUid)), o));
TAMPOS.forEach(([L, a, b, y]) => emFila(L.map(([u]) => porUid(u)), [X0 + a[0], Z0 + a[1]], [X0 + b[0], Z0 + b[1]], y));
// pilha de toras: cada uma encostada nas duas de baixo (altura do triângulo pelo diâmetro medido na malha)
{ const T = [0, 1, 2, 3, 4, 5].map(n => porUid('tora' + n)), cx = n => { n.updateWorldMatrix(true, true); return new THREE.Box3().setFromObject(n, true); }, b0 = cx(T[0]), d = b0.max.x - b0.min.x, x0 = b0.min.x;
  [[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1], [1, 2]].forEach(([i, k], n) => { const b = cx(T[n]); T[n].position.x += x0 + i * d - b.min.x; T[n].position.y += .012 + k * d * .866 - b.min.y; T[n].updateWorldMatrix(true, true); if (k) T[n].traverse(m => { m.userData.semApoio = 'apoiada em duas toras: o meio cai no vão entre elas'; }); }); }
PAINEL.forEach(([u, , x]) => pendura(porUid(u), X0 + x, 1.38, Z0 + 3.094));
window.__TILES.push((async () => { for (const c of ['ToolWeapon', 'Tool', 'RecipeResource']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const V = await Promise.all(ELENCO.map(([t, seed, g]) => zumbiDoTraje(t, scene, { seed, extra: { gasto: g } }))); V.forEach((v, k) => { if (Z[k + 1]) Z[k + 1].g.visible = false; Z[k + 1] = v; v.g.visible = false; umaLuz(v.g); }); })());
cenario(MAPA.C.G);
luz({ metade: 15, estacao: 'verao', sol: .42, solForte: true, ganho: .92 });
lampiao(porUid('forja_fogueira'), { item: 'fogueira', raio: 6, brasa: 5 });
const FOGO = [0, 9].map(k => { const c = CL2.chama(k); c.m.scale.setScalar(.42); c.m.userData.uid = 'efeito.fogo'; c.m.userData.luzViva = true; c.m.castShadow = false; MAPA.C.G.add(c.m); return c; });
const FAISCA = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .03), new THREE.MeshBasicMaterial({ color: '#ffb347' })); m.visible = false; scene.add(m); return m; });

// ---------- gente ----------
const G1 = { sangue: { chest: 1, neck: .8, stomach: .7, larmr: .6, ulegl: .5 }, sujeira: .8 }, G2 = { sangue: { back: 1, head: .7, uarml: .8, llegr: .8 }, sujeira: .9 }, G3 = { sangue: { neck: 1, uarmr: .7, handl: .8, ulegr: .6 }, sujeira: 1 };
// Z[1..8] a horda da luta (nenhum repetido); Z[9..13] os que chegam atrás e ficam no portão; Z[14..17] corpos que já estavam no pátio
const ELENCO = [['MetalWorker_M', 3, G1], ['Waiter_Diner_F', 4, G2], ['Farmer_M', 5, G3], ['ConstructionWorker_M', 7, G1], ['Biker_M', 9, G2], ['Nurse_F', 2, G3], ['Trucker_M', 8, G1], ['DressNormal_F', 22, G2],
  ['Mechanic_M', 6, G1], ['HonorStudent_F', 16, G3], ['Fossoil_M', 23, G2], ['Chef_M', 11, G1], ['GigaMart_Employee_F', 19, G2],
  ['Postal_M', 6, G2], ['Camper_F', 12, G1], ['Hunter_M', 18, G3], ['Evacuee_F', 14, G2]];
const MARTELO = 'smithinghammer', REVISTA = 'magazine', PINCA = 'tongs', CARVAO = 'charcoal_ground';
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const SUL = 0, LESTE = Math.PI / 2, NORTE = Math.PI, FRENTE = Math.PI / 4;
const camera = (c, x, z, h) => camOn(c, x, z, h, .45);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));

// ---------- sangue, corpos e sons ----------
// pó dourado na luz da janela (T2) e fagulhas que o vento leva da forja (T6): tudo função do quadro
const PO = Array.from({ length: 40 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(.012, 5, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); m.visible = false; m.userData.uid = 'efeito.poeira_ar'; m.userData.luzViva = true; m.castShadow = false; scene.add(m); return m; });
const enxame = (p, f, n, r) => { for (let i = 0; i < n; i++) { const m = PO[i], a = f * (.05 + i % 5 * .012) * (i % 2 ? 1 : -1) + i * 2.4, s = r * (.35 + i % 4 * .22); m.visible = true; m.scale.setScalar(1); m.material.color.set('#ffdc9a'); m.position.set(p.x + Math.cos(a) * s, .35 + i % 6 * .2 + Math.sin(f * .09 + i * 1.7) * .12, p.z + Math.sin(a * 1.13) * s * .8); } };
const fagulhas = (p, f, n) => { for (let i = 0; i < n; i++) { const V = 44 + i % 5 * 7, u = ((f + i * 17) % V) / V, m = PO[i], k = i % 7 / 7; m.visible = true; m.scale.setScalar(1.15 * (1 - u * .8)); m.material.color.set(u < .5 ? '#ffb347' : '#ff7a2a'); m.position.set(p.x + (k - .3) * .5 + u * (1.6 + k * 1.2), .75 + u * (1.1 + k * .7), p.z + (i % 4 - 1.5) * .15 + Math.sin(f * .12 + i * 2) * .12 * u + u * .5 * k); } };
const MOSCAS = moscas(40), POCAS = {}, MEDIDO = {};
for (let i = 1; i <= 17; i++) POCAS[i] = [.9, 1.25].map((k, j) => { const g = pocaSangue(0, 0, k); g.rotation.y = i * 1.3 + j * 2; umaLuz(g); g.userData.luzViva = true; g.visible = false; return g; });
const poca = (z, i, chave, u, final) => { const V = MEDIDO[chave] ??= (() => { final(); z.g.updateMatrixWorld(true); PZ.sync(z); z.g.updateMatrixWorld(true); return ['Bip01_Head', 'Bip01_Spine1'].map(n => z.pz.bones[n].getWorldPosition(new THREE.Vector3())); })();
  POCAS[i].forEach((g, k) => { const c = clamp((u - 22 - k * 6) / 60); g.visible = c > 0; g.position.set(V[k].x, 0, V[k].z); g.crescer(c); }); return V[1]; };
const sangue = (g, u, E, ry) => { if (!['empurra', 'gesto', 'volta'].includes(g.tipo)) burst(E.x, g.tipo === 'chao' ? .2 : 1.1, E.z, u, g.tipo === 'bate' ? 8 : 14, 3 + g.t % 37, ry, .4); };
const sons = (g, l, z) => { if (g.tipo === 'empurra') return; som('batSwing', { q: Math.max(0, l - 5), causa: 'S', motivo: 'o martelo corta o ar', db: -24 });
  som('melee_hit_small_hammer_heavy_01', { q: l, causa: g.tipo === 'chao' ? 'S' : z.g, motivo: 'o martelo acerta o zumbi', db: -15 }); };
const morto = (z, u, i, final) => { const k = Z.indexOf(z); poca(z, k, 'A' + k, u, final); };
const passos = len => { for (let q = 0; q < len - 14; q += 6) som('PZ_FootSteps_Concrete_01', { q, causa: 'S', motivo: 'passo dele no concreto', db: -23 }); };

// ---------- a luta: do pátio para dentro da oficina, uma só, T0–T1; em "travada" ele empurra o portão, em "não" nega ----------
const MORTE_FRENTE = { morte: 'z_deathleft' };
// ângulo do golpe, de onde o zumbi chega e como cai: achados por busca (ninguém pisa em corpo, atravessa outro nem encosta antes da hora)
const LUGAR_A = [[-.58, .16, 'z_death'], [-.23, .49, 'z_death_2'], [.12, .9, 'z_hitdeath_uppercut'], [.47, .9, 'z_hitdeath_headright'], [-.34, -.9, 'z_deathleft'], [.52, .34, 'z_death_2']].map(([ang, apr, morte]) => ({ ang, apr, morte }));
const A = horda({ mao: 1, tomadas: [0, 1], p0: P(11.35, 21.3), alcance: .92, estar: { gesto: 's_shove', p: P(11.2, 14.3) }, vr: .038, rumo: SUL, leque: .14, zumbis: () => [1, 2, 3, 4, 5, 6, 7, 8].map(i => Z[i]), sangue, sons, morto,
  golpes: ({ q, ini }) => { const nao = q(1, 'não') - 8, L = [...ritmo(14, q(0, 'zero'), [q(0, 'carvão'), q(0, 'forja')], 40), q(0, 'zero') + 42];   // nunca mais de 1,6 s sem golpe
   
    const G = L.map((t, i) => [t, 'mata', LUGAR_A[i % LUGAR_A.length]]); G.push([q(1, 'travada') + 8, 'gesto', { clip: 's_shove', recua: 34 }], [nao, 'gesto', { clip: 's_emoteno', vel: Math.max(1.2, 62 / Math.max(20, ini(2) - nao - 6)) }]   // se a voz final for mais rápida, o gesto acelera e termina antes do corte
    ); return G; } });
const ABERTO = 1.35;   // folha da esquerda aberta para dentro; a da direita já está fechada
const tPortao = () => A.plano().G.find(g => g.clip === 's_shove').t;
const portao = t => PORTAO.abre(ABERTO * (1 - sm((t - tPortao() + 1) / 13)), 0);

// os cinco que vinham atrás: andam pelo pátio desde a T0 e batem na tela quando o portão fecha
const VAGAS = [[10.65, 'z_doorbang'], [12.54, 'z_doorclaw'], [13.0, 'z_doorbang'], [13.6, 'z_doorclaw'], [14.4, 'z_idle']];
const DE = [[7.4, 26], [17, 28.6], [15.8, 27.2], [15.2, 21], [16.6, 26]];
// cada um sai na hora certa para chegar à tela logo depois que ela fecha (nunca alcança quem recua)
const ANDAM = {}, chegam = t => VAGAS.forEach(([x, bate], k) => { const [a, b] = DE[k], z = k === 4 ? 17.2 : 16.22, vai = { vai: { ...xz(P(x, z)), ry: NORTE } }, o = { em: { ...xz(P(a, b)), ry: NORTE }, semente: 5 + k * 3 };
  const n = ANDAM[k] ??= atua(Z[9 + k], 0, [vai], o).fim, sai = Math.max(1, Math.round(tPortao() + 16 + k * 9 - n));
  atua(Z[9 + k], Math.max(0, t), [{ faz: 'z_idle', loop: true, dur: sai }, vai, ...BATIDAS(bate, k)], o); });
const BATIDAS = (bate, k) => Array.from({ length: 14 }, (_, i) => ({ faz: k === 4 ? 'z_idle' : ['z_doorbang', 'z_doorclaw'][(i + (bate === 'z_doorclaw')) % 2], loop: true, dur: 150 + ((i * 53 + k * 37) % 5) * 28 }));
const xz = p => ({ x: p.x, z: p.z });
// depois: os mesmos quatro continuam batendo na tela, no relógio do vídeo, até o fim
const cerco = (lf, f) => chegam(f - window.__CUTS[0]);
const batidas = (len, qs) => qs.forEach((q, i) => { if (q < len - 12) som(['thump1', 'thump2', 'thumpa1'][i % 3], { q, causa: PORTAO.g, motivo: 'zumbi batendo na tela do portão', db: -24 }); });
const MORTOS = [[14, P(17.4, 21.8), .6, 'z_death'], [15, P(6.2, 20.4), 2.4, 'z_deathleft'], [16, P(19.2, 24.4), -1.1, 'z_deathleft'], [17, P(7.2, 23.2), 2.1, 'z_death']];
const mortos = f => MORTOS.forEach(([i, p, ry, clip]) => { const final = () => zumbiEm(Z[i], p, ry, [[-90, clip]], { fundo: true }); final(); const v = poca(Z[i], i, 'M' + i, 200, final); MOSCAS(v.x, v.z, f + i * 37, 7, .7); });

// ---------- pontos de trabalho ----------
const mostraObj = (uid, v) => { const o = porUid(uid); if (o) o.visible = v; };
// objetos da bigorna e da prateleira: cada tomada diz o que está à vista
const mesa = (o = {}) => { mostraObj('sucata', o.sucata ?? true); mostraObj('pinca', o.pinca ?? true); ['pregos', 'pregos_b'].forEach(u => mostraObj(u, !!o.pregos)); mostraObj('encabecar', o.encabecar ?? true); mostraObj('martelo', !!o.martelo); mostraObj('revista', !!o.revista); mostraObj('revista2', !!o.revista2); };
const REV_PRAT = P(17.96, 3.83, .865), E_PRAT = encosta('s_lootmid', P(17.96, 3.89, .865), { ry: NORTE * .8, mao: 'L' });
// a revista fica a 12 cm da borda da bancada; ele para com o quadril a 35 cm dela e a mão termina o caminho (IK)
const REV_BANC = P(9.88, 3.86, .72), E_BANC = encosta('s_lootmid', P(9.92, 3.99, .88), { ry: 2.6, mao: 'L' });
// bigorna medida na malha (Bruno 24/12): meio em (12,50; 8,50), alto em .893; ele fica a 45 cm dela, com a peça à frente do martelo
const PARA_MARTELO = LESTE + .28, E_BIG = { p: P(11.95, 8.8), ry: LESTE }, PECA = P(12.48, 8.65, TOPO + .05), naBig = (z, x = 12.4) => P(x, z, TOPO + .06);
const B_PINCA = naBig(8.77, 12.28), B_MARTELO = P(12.3, 8.5, TOPO + .14), B_PREGOS = naBig(8.74, 12.31), BOLSO = bolso(E_BIG.p, LESTE, 'L');
const CARV = P(10.1, 9.6, .24), E_CARV = encosta('s_lootlow', CARV, { ry: -LESTE * .4 });
// trilho: chaves [quadro, ponto, rumo?]; sem rumo, olha para onde anda. O caminho é a média de ± 10 quadros: arranca e para em rampa e faz a curva redonda; o giro é limitado
const trilhoEm = (K, t) => { let i = 0; while (i + 1 < K.length && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1] || a, k = clamp((t - a[0]) / Math.max(1, b[0] - a[0]));
  return { x: lerp(a[1].x, b[1].x, k), z: lerp(a[1].z, b[1].z, k), alvo: b[2] ?? null, atual: a[2] ?? null, anda: Math.hypot(a[1].x - b[1].x, a[1].z - b[1].z) > .05, dir: Math.atan2(b[1].x - a[1].x, b[1].z - a[1].z), falta: b[0] - t }; };
const media = (K, t, R) => { let x = 0, z = 0, n = 0; for (let d = -R; d <= R; d++) { const e = trilhoEm(K, t + d); x += e.x; z += e.z; n++; } return new THREE.Vector3(x / n, 0, z / n); };
const trilho = (lf, K) => { const quer = t => { const e = trilhoEm(K, t); return e.anda && (e.falta > 12 || e.alvo == null) ? e.dir : e.alvo ?? e.atual; };
  let r = quer(0) ?? 0, v = 0; for (let t = 1; t <= lf; t++) { const d = quer(t); if (d == null) continue; const e = Math.atan2(Math.sin(d - r), Math.cos(d - r)); v = lerp(v, clamp(e * .22, -.13, .13), .35); r += v; } return { p: media(K, lf, 10), ry: r }; };
const olho = (lf, K) => media(K, lf, 26);   // a câmera anda mais macio que ele
const folheia = qs => qs.forEach((q, i) => som('player_reading_magazine_page_flip_0' + (1 + i % 2), { q, causa: 'S', motivo: 'ele mexe na revista', db: -20 }));

// martelo da bigorna (q = quadro em que ele sai da mesa ou volta para ela): a mão chega na altura do cabo, o martelo sobe reto antes de recolher e desce reto ao voltar.
// Sem isto a cabeça do martelo atravessava a bigorna, porque o s_lootmid baixa o punho (Bruno 24/12)
const leva2 = (lf, q, volta, a = q - (volta ? 16 : 10), mais, alto = .24) => { const w = sm((lf - a) / 10) * (1 - sm((lf - q - (volta ? 3 : 10)) / (volta ? 10 : 14))), h = alto * (volta ? 1 - sm((lf - q + 9) / 9) : sm((lf - q) / 9)); if (w > 0 || mais) leva('R', { mais, pulso: B_MARTELO.clone().add(new THREE.Vector3(-.25 * h, h, 0)), w: 1, wp: w }); };
// ---------- T8: abre o portão e mata os cinco de fora. Cada um sai do lugar em que batia na tela; ele puxa o trinco, recua e acerta um a cada 1,2 s ----------
const TRINCO = P(12, 15.78, 1.02), FAZ8 = ['z_doorbang', 'z_doorclaw', 'z_doorbang', 'z_doorclaw', 'z_idle'];
const FILA8 = [[1, -.58, 15, 'z_hitdeath_uppercut'], [2, .08, 42, 'z_death'], [3, 1.09, 26, 'z_hitdeath_uppercut'], [4, .51, 42, 'z_death_2'], [0, -.41, 29, 'z_hitdeath_uppercut']];   // [vaga, ângulo do golpe, quadro em que entra, queda]
const B = horda({ mao: 1, tomadas: [8], alcance: .92, vr: .025, rumo: SUL, pista: .31, p0: P(12.1, 15.4), estar: { t: 0, p: P(12.1, 15.4) }, zumbis: () => FILA8.map(([k]) => Z[9 + k]), sangue, sons, morto,
  golpes: () => [[-2, 'gesto', { clip: 's_lootmid', vel: 1.6, op: { q0: 50, alvo: TRINCO, mao: 'L', mis: 1 } }], ...FILA8.map(([k, ang, sai, morte], i) => [42 + i * 36, 'mata', { ang, morte, de: { ...xz(P(VAGAS[k][0], k === 4 ? 17.2 : 16.22)), ry: NORTE, faz: FAZ8[k], sai } }])] });

const TOMADAS = [
  // T0 gancho: do alto, a oficina com a forja acesa e a horda vindo pelo pátio; desce até ele, que recua para o portão batendo com o martelo
  (lf, f, len, c) => { hora(17.95, 17.98); mesa(); const t = A.t(lf); A.cena(lf, f); chegam(t); portao(t); maos({ R: MARTELO }); passos(len); const m = A.centro(lf, .9), kf = 40, k = sm((lf - kf) / 104);   // 1,5 s do alto (forja acesa e horda) e desce para a luta; na palavra, a forja está na modal
    
    camera(c, lerp(X0 + 9.1, m.x, k), lerp(Z0 + 12.9, m.z, k), lerp(GE * lerp(1.72, 1.5, sm(lf / 80)), AB * 1.18, k)); },
  // T1: o último cai na entrada; ele recua, empurra o portão em "travada" e nega em "não"; os outros batem na tela
  (lf, f, len, c) => { hora(17.98, 18.01); mesa(); const t = A.t(lf); A.cena(lf, f); chegam(t); portao(t); maos({ R: MARTELO }); passos(len); const g = tPortao() - (t - lf);
    som('thumpsqueak1', { q: g + 1, causa: PORTAO.g, motivo: 'o portão de tela fecha', db: -17 }); batidas(len, [g + 70, g + 104, g + 131]);
    const m = A.centro(lf, 1.2); camera(c, m.x + .8, m.z + .37, zoom(lf, len, AB * .82, AB * .86)); },
  // T2: a sala das prateleiras (o martelo ficou na bigorna); tira a revista, já sai folheando, para na luz, lê e confirma
  (lf, f, len, c) => { hora(18.03, 18.06); const tr = Math.max(34, palavra(2, 'revista') - 4), sai = tr + 25, tl = sai + 46, ty = palavra(2, 'habilidade') - 4, LE = P(19.8, 5.3), LQ = 112;   // LQ: quadro da leitura em que a revista já está junto do peito; a caminhada e a parada seguem a mesma contagem
    const K = [[-10, P(18.55, 5.9)], [tr - 17, E_PRAT.p, E_PRAT.ry], [sai, E_PRAT.p, E_PRAT.ry], [tl, LE, FRENTE], [len + 40, LE, FRENTE]], { p, ry } = trilho(lf, K), pega = tr + 8;
    seq(lf, f, p, ry, [[0, 's_walk', { loop: true }], [tr - 8, 's_lootmid', { vel: 1.4, alvo: REV_PRAT, mao: 'L', q0: 42 }], [sai - 12, 's_walk', { mis: 12, loop: true }], [tl - 5, 's_read', { mis: 14, vel: .9, loop: true, q0: LQ + (tl - 9 - pega) * .9 }]], { semGesto: true, semGiro: true });
    if (lf >= tr - 12 && lf < pega + 14) junto('s_idle', tr - 12, pega + 20, { parte: 'bracoD', peso: .85, loop: true, rampa: 9 });   // só a esquerda pega: a direita fica solta ao lado do corpo
    if (lf >= pega + 4 && lf < tl + 16) junto('s_read', pega + 4, tl + 16, { parte: 'tronco', vel: .9, rampa: 15, q0: LQ });   // abre a revista enquanto anda para a luz
    if (lf >= ty) junto('s_emoteyes', ty, ty + 44, { parte: 'cabeca', vel: 1 });
    mesa({ revista: true, martelo: true }); maos({}, [{ q: pega, mao: 'L', pega: REVISTA, no: porUid('revista'), sobe: 7 }]);
    som('player_rummage_in_inventory_loop_02', { q: tr, causa: 'S', motivo: 'a mão tira a revista da prateleira', db: -22 }); som('player_reading_magazine_open_01', { q: sai + 12, causa: 'S', motivo: 'ele abre a revista', db: -19 }); folheia([tl + 30, tl + 78]);
    passos(len); enxame(P(21.5, 5.1), f, 40, 1.15); const o = olho(lf, K); camera(c, o.x - .2, o.z - .1, zoom(lf, len, AB * .8, ME * .98)); },
  // T3: lê na bancada; larga no "meio", pega de volta em "recomeça" e relê do começo. A revista só troca de lugar com a mão encostada nela
  (lf, f, len, c) => { hora(18.14, 18.17); const LER = 1.72, tm = palavra(3, 'meio') - 14, tp = palavra(3, 'recomeça') - 6, q1 = tm + 17, q2 = Math.max(tm + 66, tp + 6), tz = q2 + 2, NA = porUid('revista2');
    seq(lf, f, E_BANC.p, lerp(lerp(LER, E_BANC.ry, sm((lf - tm + 38) / 26)), 2.25, sm((lf - q1 - 6) / 16) * (1 - sm((lf - q2 + 26) / 16))), [[0, 's_read', { q0: 40, vel: .8, loop: true }], [tm, 's_lootmid', { mis: 12, vel: .7, alvo: REV_BANC, mao: 'L', q0: 56 }], [q1 + 18, 's_idle', { mis: 14, loop: true }], [q2 - 20, 's_lootmid', { mis: 12, vel: .8, alvo: REV_BANC, mao: 'L', q0: 56 }], [tz, 's_read', { mis: 12, vel: .8, loop: true }]], { semGesto: true, semGiro: true });
    if (lf >= tm - 2 && lf < q1 + 34) junto('s_idle', tm - 2, q1 + 32, { parte: 'bracoD', peso: .9, loop: true, rampa: 10 });   // a direita desce ao lado do corpo, longe do queixo
    if (lf >= q1) junto('s_emoteno', q1 + 20, q1 + 56, { parte: 'cabeca', vel: 1.4 });   // de pé, sem a revista: largou no meio
    mesa({ martelo: true }); maos({ L: REVISTA }, [{ q: tm + 8, mao: 'L', larga: REVISTA, no: NA, cai: 8 }, { q: q2 - 3, mao: 'L', pega: REVISTA, no: NA, sobe: 13 }]);
    { const w = lf < q1 + 20 ? sm((lf - tm) / 10) * (1 - sm((lf - q1 - 6) / 12)) : sm((lf - q2 + 20) / 10) * (1 - sm((lf - q2 + 5) / 10)); if (w > 0) leva('L', { pulso: REV_BANC, w }); }
    folheia([14]); som('player_reading_magazine_close_01', { q: q1 + 3, causa: 'S', motivo: 'ele larga a revista na bancada', db: -18 }); som('player_reading_magazine_open_02', { q: tz + 4, causa: 'S', motivo: 'ele abre a revista de novo', db: -19 });
    camera(c, E_BANC.p.x + .6, E_BANC.p.z + .5, zoom(lf, len, ME * 1.08, FE * 1.12)); },
  // T4: chega à bigorna (a revista foi para o inventário) e pega o martelo em "prego"; em "zero" devolve o martelo e fica em dúvida
  (lf, f, len, c) => { hora(18.33, 18.36); A.corpos(); portao(1e4); cerco(lf, f); const tp = palavra(4, 'prego') - 4, tz = palavra(4, 'zero') - 8, chega = Math.min(tp - 14, 58), t1 = tp - 8, q1 = t1 + 16, t2 = tz - 14, q2 = t2 + 16, NA = porUid('martelo');
    const K = [[-10, P(10.9, 6.6)], [chega, E_BIG.p, PARA_MARTELO], [len + 40, E_BIG.p, PARA_MARTELO]], { p, ry } = trilho(lf, K);
    seq(lf, f, p, ry, [[0, 's_walk', { loop: true }], [chega + 4, 's_idle', { mis: 10, loop: true }], [t1, 's_lootmid', { mis: 12, vel: 1.2, alvo: B_MARTELO, mao: 'R', q0: 30 }], [q1 - 1, 's_idlenoaim1hand', { mis: 14, vel: .5, loop: true }], [t2, 's_lootmid', { mis: 12, vel: 1.2, alvo: B_MARTELO, mao: 'R', q0: 30 }], [t2 + 28, 's_emoteundecided', { mis: 12, vel: Math.max(1.25, 67 / Math.max(20, len - 6 - t2 - 28)) }]], { semGesto: true, semGiro: true });
    mesa({ sucata: true }); maos({}, [{ q: q1, mao: 'R', pega: MARTELO, no: NA, sobe: 11 }, { q: q2 - 11, mao: 'R', larga: MARTELO, no: NA, cai: 13 }]);
    leva2(lf, q1); if (lf >= q2 - 16) leva2(lf, q2, true);
    som('player_rummage_in_inventory_loop_02', { q: q1 - 4, causa: 'S', motivo: 'a mão pega o martelo na bigorna', db: -22 });
    const o = olho(lf, K), k = sm((lf - 14) / 74);   // abre com a horda batendo no portão e fecha nele, na bigorna
    passos(len); batidas(len, [6, 34]); camera(c, lerp(X0 + 12.6, o.x + .1, k), lerp(Z0 + 11, o.z + .7, k), lerp(GE * 1.12, AB * 1.13, k)); },
  // T5 VIRADA: nega com a revista na mão, guarda no bolso, junta o carvão e volta à bigorna, onde pega o martelo; em "escuro" nega com a cabeça
  (lf, f, len, c) => { hora(18.47, 18.50); A.corpos(); portao(1e4); cerco(lf, f); const tn = palavra(5, 'Não') - 4, ti = palavra(5, 'inventário') - 18, tr = ti + 86, te = palavra(5, 'escuro') - 4, volta = tr + 104, t1 = volta - 4, q1 = t1 + 16, NA = porUid('martelo');
    const K = [[0, E_BIG.p, LESTE], [ti + 37, E_BIG.p, LESTE], [tr - 20, E_CARV.p, E_CARV.ry], [tr + 54, E_CARV.p, E_CARV.ry], [volta, E_BIG.p, PARA_MARTELO], [q1 + 12, E_BIG.p, PARA_MARTELO], [len + 40, E_BIG.p, LESTE + .1]], { p, ry } = trilho(lf, K);
    seq(lf, f, p, ry, [[0, 's_read', { q0: 60, vel: .7, loop: true }], [ti, 's_lootmid', { mis: 12, vel: 1.35, alvo: BOLSO, mao: 'L', q0: 44 }], [ti + 24, 's_walk', { mis: 14, loop: true }], [tr - 4, 's_lootlow', { mis: 18, vel: 1.4, alvo: CARV }], [tr + 30, 's_idle', { mis: 26, loop: true }], [tr + 50, 's_walk', { mis: 12, loop: true }], [t1, 's_lootmid', { mis: 12, vel: 1.2, alvo: B_MARTELO, mao: 'R', q0: 30 }], [q1 - 1, 's_idlenoaim1hand', { mis: 14, vel: .5, loop: true }]], { semGesto: true, semGiro: true });
    if (lf >= tn && lf < tn + 56) junto('s_emoteno', tn, tn + 52, { parte: 'cabeca', vel: 1.1 });
    if (lf >= te) junto('s_emoteno', te, te + 50, { parte: 'cabeca', vel: 1 });
    if (lf >= te + 40) expr({ olha: P(12.35, 8.82, .7), peso: sm((lf - te - 40) / 18) });   // volta os olhos para a bigorna antes do corte
    mesa(); ['l1', 'l2'].forEach(u => mostraObj(u, lf < tr + 14));   // os dois carvões da receita
    maos({ L: REVISTA }, [{ q: ti + 15, mao: 'L', larga: REVISTA }, { q: tr + 14, mao: 'R', pega: CARVAO }, { q: tr + 37, mao: 'R', larga: CARVAO }, { q: q1, mao: 'R', pega: MARTELO, no: NA, sobe: 11 }]);
    if (lf > tr + 22 && lf < tr + 60) leva('R', { pulso: bolso(E_CARV.p, E_CARV.ry, 'R'), w: sm((lf - tr - 20) / 15) * (1 - sm((lf - tr - 40) / 12)) });   // o carvão vai para o inventário antes de ele voltar à bigorna
    if (lf < ti + 34) junto('s_idle', ti - 2, ti + 32, { parte: 'bracoD', peso: .9, loop: true, rampa: 9 });   // só a esquerda guarda a revista
    leva2(lf, q1);
    som('player_reading_magazine_close_01', { q: ti + 6, causa: 'S', motivo: 'ele fecha e guarda a revista', db: -18 }); som('player_rummage_in_inventory_loop_02', { q: tr + 8, causa: 'S', motivo: 'ele junta o carvão', db: -22 }); passos(len);
    const o = olho(lf, K); camera(c, o.x + .15, o.z + .2, zoom(lf, len, ME * 1.1, ME * 1.17) * (1 - .17 * sm((lf - palavra(5, 'nível') + 6) / 16))); },   // a virada: a câmera chega nele em "um nível"
  // T6: a pinça segura a peça na bigorna e o martelo bate nela (faísca no ponto do golpe); em "saem" ele põe pinça e martelo na bigorna e os pregos aparecem
  (lf, f, len, c) => { hora(18.56, 18.58); A.corpos(); portao(1e4); cerco(lf, f); const ts = palavra(6, 'saem') - 2, V = .7, N = PZ.clipLen('s_idlehammer_surface') - 1, per = N / V, q1 = ts + 12, q2 = ts + 20;
    seq(lf, f, E_BIG.p, LESTE, [[0, 's_idlehammer_surface', { loop: true, vel: V, acao: 'TA:HammerMetalStanding' }], [ts, 's_idlehammer_surface', { mis: 4, vel: .02, q0: ts * V % N, acao: 'TA:HammerMetalStanding' }], [ts + 26, 's_idle', { mis: 18, loop: true }]], { semGesto: true, semGiro: true });
    const w = 1 - sm((lf - ts) / 10); if (lf <= ts) leva('R', { mais: [.1, .2, .06] }); else leva2(lf, q2, true, ts, [.1 * w, .2 * w, .06 * w], .1);
    if (lf < ts + 14) leva('L', { ponta: PECA, de: P(12.16, 9.12, 1.02), w: 1 - sm((lf - ts) / 13) });   // a mão segura a pinça na peça; ao largar, a pinça deita na bigorna a partir da mão
    if (lf >= ts) junto('s_emoteyes', ts + 46, ts + 84, { parte: 'cabeca', vel: 1.1 });
    mesa({ pinca: false, sucata: lf < ts, pregos: lf >= ts }); maos({ R: MARTELO, L: PINCA }, [{ q: ts + 1, mao: 'L', larga: PINCA, no: porUid('pinca'), cai: 13 }, { q: ts + 2, mao: 'R', larga: MARTELO, no: porUid('martelo'), cai: 20 }]);
    for (let n = 0; n * per + 22 < ts; n++) { const q = Math.round(n * per + BATE / V); som('player_crafting_smash_metal_dry_0' + (1 + n % 2), { q, causa: 'S', motivo: 'o martelo bate no metal', db: -17 }); faisca(lf - q, n); }
    fagulhas(P(8.2, 6.6), f, 24); som('player_crafting_smash_metal_stop_01', { q: ts, causa: 'S', motivo: 'fim da receita: surgem os pregos', db: -16 });
    const kz = sm((lf - ts + 4) / 40);   // os pregos pagam o gancho: a câmera chega na bigorna em "saem"
    camera(c, E_BIG.p.x - lerp(.3, -.16, kz), E_BIG.p.z - lerp(.3, .06, kz), lerp(FE, FE * .74, kz)); },
  // T7: resumo (pinça e martelo na bigorna): tira a revista do bolso e lê em "leia", guarda em "guarde", junta os pregos em "pregos" e pega o martelo
  (lf, f, len, c) => { hora(18.61, 18.63); A.corpos(); portao(1e4); cerco(lf, f); const tl = palavra(7, 'leia') - 24, tg = palavra(7, 'guarde') - 6, tp = Math.max(tg + 34, palavra(7, 'pregos') - 14), jun = tp + 15, qm = tp + 34;
    seq(lf, f, E_BIG.p, LESTE, [[0, 's_idle', { loop: true }], [tl, 's_lootmid', { mis: 10, vel: 1.3, alvo: BOLSO, mao: 'L', q0: 50 }], [tl + 18, 's_read', { mis: 12, q0: 10, vel: .8, loop: true }], [tg, 's_lootmid', { mis: 10, vel: 1.35, alvo: BOLSO, mao: 'L', q0: 44 }], [tg + 24, 's_idle', { mis: 12, loop: true }], [tp, 's_lootmid', { mis: 12, vel: 1, alvo: B_PREGOS, mao: 'L', q0: 32 }], [qm - 1, 's_idlenoaim1hand', { mis: 14, vel: .5, loop: true }]], { semGesto: true, semGiro: true });
    if (lf < tl + 26) junto('s_idle', tl - 4, tl + 24, { parte: 'bracoD', peso: .9, loop: true, rampa: 9 }); if (lf >= tg - 4 && lf < tg + 34) junto('s_idle', tg - 4, tg + 32, { parte: 'bracoD', peso: .9, loop: true, rampa: 9 });
    leva2(lf, qm);
    mesa({ sucata: false, pregos: lf < jun }); maos({}, [{ q: tl + 11, mao: 'L', pega: REVISTA }, { q: tg + 15, mao: 'L', larga: REVISTA }, { q: qm, mao: 'R', pega: MARTELO, no: porUid('martelo'), sobe: 11 }]);
    som('player_reading_magazine_open_01', { q: tl + 20, causa: 'S', motivo: 'ele abre a revista', db: -19 }); som('player_reading_magazine_close_02', { q: tg + 5, causa: 'S', motivo: 'ele fecha e guarda a revista', db: -18 }); som('player_rummage_in_inventory_loop_02', { q: jun - 4, causa: 'S', motivo: 'a mão junta os pregos', db: -22 });
    camera(c, E_BIG.p.x + .1, E_BIG.p.z + .15, zoom(lf, len, ME * 1.05, ME * .98)); },
  // T8: abre o portão e mata os cinco que ficaram lá fora, um por golpe, recuando; acaba de pé, martelo na mão, com o portão aberto e a horda no chão
  (lf, f, len, c) => { hora(18.64, 18.67); A.corpos(); mesa({ sucata: false }); const u = sm((lf + 7) / 28); PORTAO.abre(1.45 * u, 1.5 * u);
    B.cena(lf, f); maos({ R: MARTELO }); passos(len); batidas(9, [0]); som('thumpsqueak1', { q: 5, causa: PORTAO.g, motivo: 'o portão de tela abre', db: -17 });
    const m = B.centro(lf, .75), k = sm((lf - 160) / 34); camera(c, m.x + .25, m.z + .35, ME * 1.22 * lerp(1, 1.66, k)); },
];
const BATE = 14;   // quadro do s_idlehammer_surface em que a cabeça do martelo chega embaixo
const _vf = new THREE.Vector3(), _zf = new THREE.Vector3(0, 0, 1);   // risco curto no rumo do voo, cada um com a velocidade e a vida dele
function faisca(u, n) { if (u < 0 || u > 10) return; FAISCA.forEach((m, i) => { const h = k => { const x = Math.sin((i + 1) * 127.1 + (n + 1) * 311.7 + k * 74.7) * 43758.5; return x - Math.floor(x); }, vida = 5 + h(3) * 5; if (u > vida) return;
  const a = h(0) * Math.PI * 2, v = .8 + h(1) * 1.9, vy = .5 + h(2) * 1.9, t = u / 30; m.visible = true; m.position.set(PECA.x + Math.cos(a) * v * t, PECA.y + vy * t - 4.9 * t * t, PECA.z + Math.sin(a) * v * t);
  m.quaternion.setFromUnitVectors(_zf, _vf.set(Math.cos(a) * v, vy - 9.8 * t, Math.sin(a) * v).normalize()); m.scale.set(.35, .35, 1.5).multiplyScalar(1 - .6 * u / vida); }); }
rodar(TOMADAS.map(fn => (lf, f, len, c) => { fn(lf, f, len, c); mortos(f); }), { antes: f => { MOSCAS.zera(); PO.forEach(m => { m.visible = false; }); FAISCA.forEach(m => { m.visible = false; }); Object.values(POCAS).flat().forEach(g => { g.visible = false; }); ['l1', 'l2'].forEach(u => mostraObj(u, f < window.__CUTS[6]));
  FOGO.forEach((c, i) => { c.em(8.35 + i * .25, .22, 6.9 + i * .05); c.set(f); }); MAPA.atualizar?.(f); Z.forEach(z => { z.g.visible = false; }); } });
window.__E63 = { horda, ritmo, palavra, chegam, VAGAS, FILA8, ANDAM, tPortao, P, porUid, S, Z, scene, THREE, PZ, A, MAPA, PORTAO, E_BIG, E_BANC, E_PRAT, E_CARV, B };
