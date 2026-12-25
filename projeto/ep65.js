// EP 65 — O ensopado que deixa triste — cenas 3D. Roteiro: roteiros/ep65-pratos-evoluidos.md; decupagem: ep65.tomadas.json (12 tomadas).
// Lugar: a cozinha da casaDentro do Sandbox, anoitecer de inverno, com fogão a lenha, pia sob a janela, bancada à direita, estante de latas e mesa.
// Tudo que tem item em cima é móvel 3D (assets/tiles/moveis3d.json): o desenho plano do mapa escondia o que fica no tampo (EP64).
import { THREE, PZ, S, scene, U, puff } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { bichoDoJogo, andaBicho, rodar, palavra, cabe, prepara, seq as seqKit, maoEm, aposPose, maos, itemEmPe, hora, luz, som, cenario, sm, mundoDoJogo, lampiao, aceno, zumbiAnda, tamanho, TAM_K, PLANO } from './tomada.js';
import { firme, contatos, prende } from './firme.js';
import { gira, ik } from './empunhar.js';
import { zumbiDoTraje } from './extra/zumbis.js';
import { tremorFogo } from './mundo.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara('s_idle', 's_fillpot', 's_lootmid', 's_loothigh', 's_idledrinkcookingpot', 's_idleslicingfood_surface', 's_emoteno', 's_emotestop', 's_emotethumbsdown', 's_emoteshrug', 's_emoteshiftweight', 's_emoteundecided', 's_emoteyes', 's_emotewavehi', 'z_walk');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/casaDentro.cena.json');
delete CENA.clima;
const SAI = ['l1', 'l2', 'l55', 'l58', 'l66', 'l67', 'l68', 'l69', 'l80', 'l92', 'l20', 'l24', 'l27', 'l31', 'l37', 'l38', 'l32', 'l33', 'l34', 'l35', 'l39', 'l40', 'l41', 'l42', 'l43', 'l44', 'l45', 'l46', 'l47', 'l48', 'l49', 'l50', 'l70', 'l82', 'l83', 'l84', 'l85', 'l86', 'l124', 'l163', 'l71', 'l72', 'l73', 'l74', 'l87', 'l88'];
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !SAI.includes(o.uid));
const novo = (uid, item, x, z, y = 0, giro = 0, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, giro, 0], ...(y ? { y } : {}), ...o });
novo('fogao', 'movel.appliances_cooking_01_17', 17, 3); novo('banc20', 'movel.fixtures_counters_01_45', 20, 3); novo('estante', 'movel.furniture_shelving_01_26', 15, 6, 0, 0, { rot: 3, w: 2 });
// caixotes da horta um pouco mais longe da porta: na cozinha eles tapavam a borda do quadro
CENA.objetos.forEach(o => { if (/carpentry_02_54$/.test(o.item)) o.x += 2.5; });
// quintal vivo: moita, mato e flor do jogo em volta da cozinha (Bruno, 24/12: nada vazio, liso ou solto)
[['f_bushes_1_75', 24.4, 4.2], ['d_plants_1_57', 23.4, 6], ['f_bushes_1_101', 23.3, 7.5], ['d_plants_1_20', 22.3, 8.4], ['d_generic_1_32', 22.6, 10.2], ['f_bushes_1_68', 23.4, 11.6], ['d_plants_1_51', 22.4, 12.6], ['d_plants_1_60', 24.6, 6.2], ['d_plants_1_38', 25.2, 10.4], ['f_bushes_1_99', 25.6, 7.4], ['d_generic_1_38', 24.2, 13], ['d_plants_1_32', 26.6, 9.6]]
  .forEach(([n, x, z], i) => novo('mato' + i, 'vegetacao.' + n, x, z));
novo('tapete', 'movel.floors_rugs_01_48', 17, 4); novo('tapete2', 'movel.floors_rugs_01_119', 13, 9); novo('tapete3', 'movel.floors_rugs_01_48', 18, 12);
// parede oeste da cozinha inteira, como no jogo (o mapa a guardava cortada); ela fica atrás dele em toda câmera
CENA.paredes.forEach(p => { if (p.x === 15 && p.lado === 'o' && p.z >= 3 && p.z < 8) delete p.corte;
  // parede da sala com o banheiro e o quarto: inteira (cortada, os cômodos apareciam por cima, com a banheira solta no ar; Bruno, 25/12: "revise o cenário, bugado")
  if ((p.lado === 'n' && (p.z === 8 && p.x >= 11 && p.x < 15 || p.z === 10 && p.x < 11)) || (p.lado === 'o' && p.x === 11 && p.z >= 8 && p.z < 10)) { delete p.corte; if (p.x === 13) delete p.abertura; } });
// banheiro e quarto ficam no escuro, como no jogo (cômodo que ele não está vendo): sem piso, móvel nem parede por trás das divisórias
const ESCURO = (x, z) => x < 15 && z < 8 || x < 11 && z < 10;
CENA.pisos = CENA.pisos.filter(p => !(p.x >= 4 && p.z >= 3 && ESCURO(p.x, p.z))); CENA.objetos = CENA.objetos.filter(o => !(o.x >= 4 && o.z >= 3 && ESCURO(o.x, o.z))); CENA.paredes = CENA.paredes.filter(p => !(p.x >= 4 && p.z >= 3 && ESCURO(p.x, p.z)));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);   // o mapa centra o objeto no ladrilho (+.5)
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);

// móveis em 3D no lugar do desenho plano: mesmo modelo e mesma textura do jogo
MAPA.C.parede('N', 'fixtures_windows_01_17', 18, 3, { off: .02 });   // o vão da parede leva a janela do jogo, colada na parede (atrás da panela)
// parede e chão com vida: relógio, pôster, cortina aberta, encardido de gordura e de passagem, papel e lixo no chão (desenhos do jogo, colados no lugar)
MAPA.C.parede('N', 'fixtures_windows_curtains_01_30', 18, 3, { off: .035 }); MAPA.C.parede('W', 'walls_decoration_01_104', 15, 4, { off: .055 }); MAPA.C.parede('W', 'walls_decoration_01_51', 15, 5, { off: .055 });
const NOVOS = MAPA.C.G.children.length;
[[15, 1], [16, 17], [17, 5], [18, 17], [19, 1], [20, 17]].forEach(([x, n]) => MAPA.C.parede('N', 'overlay_grime_wall_01_' + n, x, 3, { off: .012 })); [[3, 0], [4, 16], [5, 0], [6, 16], [7, 0]].forEach(([z, n]) => MAPA.C.parede('W', 'overlay_grime_wall_01_' + n, 15, z, { off: .012 }));
[[15, 3, 0], [16, 4, 12], [17, 4, 40], [18, 4, 13], [19, 4, 24], [20, 4, 14], [21, 4, 27], [15, 5, 48], [16, 6, 20], [17, 6, 42], [19, 6, 15], [20, 6, 23], [21, 6, 41], [15, 7, 34], [16, 7, 25], [18, 7, 12], [20, 7, 13], [19, 5, 22]].forEach(([x, z, n]) => MAPA.C.chao('overlay_grime_floor_01_' + n, x, z, x, z, { y: .016 }));
// encardido do jogo é translúcido (o desenho comum corta em 50% de alfa e viraria borrão preto)
MAPA.C.G.children.slice(NOVOS).forEach(m => { m.material = new THREE.MeshLambertMaterial({ map: m.material.map, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); m.castShadow = false; m.userData.encardido = 1; });
[['trash_01_24', 14.4, 10.2], ['trash_01_7', 16.6, 8.6]].forEach(([n, x, z]) => MAPA.C.placa(n, x, z));
const M3 = await ler('./assets/tiles/moveis3d.json'), TEX = {};
const movel = async (uid, sprite, cx, cz, rot = 0) => { const it = M3.itens[sprite], m = M3.modelos[it.m];
  const tex = TEX[it.m] ||= await new THREE.TextureLoader().loadAsync(m.tex); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }), g = new THREE.Group(), b3 = new THREE.Group(); b3.userData.h = 1; g.userData.h = 1;
  for (const [w, h, p, x, y, z, faces] of m.caixas) { const cx = new THREE.BoxGeometry(w, h, p).translate(x, y, z), uv = cx.attributes.uv;
    faces.forEach(([u0, v0, u1, v1], f) => { for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0)); });
    const me = new THREE.Mesh(cx, mat); me.castShadow = me.receiveShadow = true; g.add(me); }
  g.rotation.y = it.base * Math.PI / 2 - rot * Math.PI / 2; b3.add(g); b3.position.copy(P(cx, cz)); scene.add(b3); umaLuz(b3); sombras(b3);
  const plano = porUid(uid); if (plano) { plano.visible = false; plano.userData.fora = true; }
  b3.updateMatrixWorld(true); const cx3 = new THREE.Box3().setFromObject(b3); b3.userData.tile = sprite; b3.userData.pecas3d = it.m.split('+').map(k => k.split('@')[0]).filter(k => k !== sprite); b3.userData.h = cx3.max.y; b3.userData.uid3 = uid; return b3; };
const FOGAO = await movel('fogao', 'appliances_cooking_01_17', 17, 3), T_FOGAO = .896, T_BANC = .864, T_MESA = .736, T_EST = .859;
for (const [u, s, x, z, r] of [['l18', 'fixtures_counters_01_44', 15, 3, 0], ['l19', 'fixtures_counters_01_45', 16, 3, 0], ['l21', 'fixtures_counters_01_45', 18, 3, 0], ['l22', 'fixtures_counters_01_45', 19, 3, 0], ['banc20', 'fixtures_counters_01_45', 20, 3, 0], ['l29', 'fixtures_counters_01_45', 15, 4, 3],
  ['l23', 'fixtures_sinks_01_22', 18, 3, 0], ['l25', 'appliances_refrigeration_01_0', 21, 3, 0], ['l26', 'fixtures_counters_01_26', 16, 3, 0], ['l28', 'fixtures_counters_01_26', 19, 3, 0], ['l36', 'furniture_tables_high_01_8', 18.5, 6, 0], ['estante', 'furniture_shelving_01_26', 15, 6.5, 3], ['lixeira', 'trashcontainers_01_20', 15, 8, 0], ['cadeira', 'furniture_seating_indoor_02_5', 13, 11, 1], ['caixa1', 'trashcontainers_01_26', 14, 8, 1]]) await movel(u, s, x, z, r);

// ---------- itens (malhas do jogo): cada tomada mostra os seus ----------
for (const l of ['Food', 'Cooking', 'CookingWeapon', 'LightSource']) await PZ.addModelos((await import(`./assets/pz/itens/${l}.js`)).default);
// dos lotes de enfeite entra só o que a cozinha usa (o lote inteiro estoura a memória do navegador)
for (const [l, n] of Object.entries({ Household: ['ratpoisonbox', 'dishtowel'], Memento: ['specimen_brain', 'specimen_octopus', 'doll', 'mugspiffo', 'toycar', 'toyplane', 'bricktoys', 'photo_old1'], Avulso: ['trapmouse'], Bug: ['plushabug'], RecipeResource: ['magazine'], WaterContainer: ['bucket_ground'], Teddy: ['toybear_crafted_denim'], Communications: ['radiored_ground'], Container: ['photoalbum', 'garbagebag_ground'] })) {
  const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); }
const TAM = await ler('../plataforma/app/src/sandbox/tamanhos.json'), ITENS = {}, GI = MAPA.C.G;
const poeItem = (uid, malha, x, z, y, giro = 0, cat = malha) => { const m = PZ.itemModel(malha), alvo = TAM.itens[malha] || TAM.models[malha], g = new THREE.Group();
  if (tamanho(malha)) { const t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()); m.scale.multiplyScalar(tamanho(malha) * TAM_K / Math.max(t.x, t.y, t.z)); }   // tamanho do jogo, igual ao da mão
  else if (alvo) { const t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()); m.scale.setScalar(alvo / Math.max(t.x, t.y, t.z)); }
  g.add(m); g.rotation.y = giro * Math.PI / 180; g.position.set(x + .5 - .5, 0, z); GI.add(g); g.updateMatrixWorld(true); const w = P(x, z), b = new THREE.Box3();
  const l = g.position; GI.worldToLocal(l.copy(w)); g.updateMatrixWorld(true); b.setFromObject(g, true); l.y += y - b.min.y; g.updateMatrixWorld(true); g.userData.uid = uid; g.userData.item = cat; g.visible = false; ITENS[uid] = g; return g; };
const MI = 'canopencorn', ER = 'canopenpeas', TO = 'canopentomatoes', CE = 'canopencarrots', BA = 'canopenpotatoes';
const LATA = (uid, m, x, z, y, giro = 200) => poeItem(uid, m, x, z, y, giro);
// mesa: seis milhos em duas filas, a panela vazia, o prato servido
[[17.9, 6.02], [18.06, 6.02], [18.22, 6.02], [17.9, 6.2], [18.06, 6.2], [18.22, 6.2]].forEach(([x, z], i) => LATA('mi' + i, MI, x, z, T_MESA, 200 + i * 23));
poeItem('panvazia', 'cookingpotground', 17.74, 5.79, T_MESA, 5); poeItem('tigela', 'bowlsoup_ground', 17.8, 6.04, T_MESA);
[[MI, 18.2, 5.8], [ER, 18.36, 5.96], [BA, 18.22, 6.12]].forEach(([m, x, z], i) => LATA('fim' + i, m, x, z, T_MESA, 190 + i * 40));
const LUZ_M = poeItem('lampiao', 'lantern_hurricane', 18.58, 5.68, T_MESA); LUZ_M.visible = true;
// fogão e bancada da esquerda
const POT = P(16.75, 3.02, T_FOGAO + .42); poeItem('panela', 'cookingpotsoup_ground', 16.8, 2.9, T_FOGAO, 144);   // longe da chaminé
poeItem('resto', 'cabbage_ground', 15.4, 2.92, T_BANC, 40); LATA('espera4', MI, 15.62, 3.0, T_BANC); LATA('espera7', CE, 15.45, 2.76, T_BANC);
[[MI, 15.2, 2.86], [ER, 15.34, 3.02], [TO, 15.42, 2.86]].forEach(([m, x, z], i) => LATA('uso' + i, m, x, z, T_BANC, 200 + i * 31)); poeItem('uso5', 'cabbage_ground', 15.0, 3.05, T_BANC, 70);
// bancada da direita: o repolho debaixo da faca e a fila de latas
poeItem('repolho', 'cabbage_ground', 19.48, 2.96, T_BANC, 20);
// pia: a panela dentro da cuba, a água dentro dela e o fio que cai da torneira (acabamento)
const PIA = [18.0, 2.92]; poeItem('panpia', 'cookingpotground', ...PIA, .79, 7); delete ITENS.panpia.userData.dentro; const PAN0 = ITENS.panpia.position.clone();
// o que fica abaixo da borda da cuba não se vê (a pia do jogo é um bloco cheio): o fundo da panela encosta na borda
ITENS.panpia.updateMatrixWorld(true); ITENS.panpia.traverse(m => { if (!m.isMesh) return; m.geometry = m.geometry.clone(); const p = m.geometry.attributes.position, v = new THREE.Vector3(), inv = m.matrixWorld.clone().invert();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); if (v.y < .934) { v.y = .934; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); } } p.needsUpdate = true; m.geometry.computeBoundingBox(); m.geometry.computeBoundingSphere(); });
LATA('tres2', BA, 19.6, 3.07, T_BANC, 215);
// o que enche a cozinha e não é citado (Bruno, 24/12: "colocar uma pulga atrás da orelha do espectador"). [uid, malha, x, z, y, giro]
// os 'dec' e 'est' ficam à vista o vídeo inteiro. Na estante: veneno de rato entre os mantimentos, um cérebro em conserva ao lado dos legumes, o camundongo morto junto da ratoeira
const T_BAIXO = .1, T_ALTO = 1.62, T_GELA = 1.52, naEstante = ([u, m, x, z, y, g]) => { const o = poeItem(u, m, x, z, y, g); o.visible = true; o.userData.dentro = 'furniture_shelving_01_26'; if (y === T_ALTO) o.userData.semApoio = 'tábua de cima medida (1,62 m); a sonda só conhece o topo dos postes (1,87 m)'; };
[['est0', 'canclosedcorn', 15.24, 6.0, T_EST, 90], ['est1', 'canclosedpeas', 15.24, 6.16, T_EST, 107], ['est2', 'canclosedtomatoes', 15.24, 6.48, T_EST, 124], ['est3', 'canclosedchilli', 15.34, 6.72, T_EST, 141], ['est4', 'canclosedsoup', 15.24, 6.96, T_EST, 158],
  ['estj0', 'jarfoodcarrots_ground', 15.24, 5.72, T_EST, 30], ['estj1', 'jarfoodbellpeppers_ground', 15.3, 7.24, T_ALTO, 70], ['estj2', 'jarfoodbroccoli_ground', 15.24, 7.12, T_EST, 10], ['estj3', 'jarfoodeggplants_ground', 15.22, 7.27, T_EST, 50], ['estv', 'ratpoisonbox', 15.24, 6.1, T_BAIXO, 95],
  ['estc0', 'cereal', 14.94, 7.12, T_EST, 85], ['estc1', 'cereal3', 14.94, 6.12, T_EST, 95], ['estz', 'specimen_brain', 15.24, 6.32, T_EST, 90], ['estf', 'flour', 14.94, 6.6, T_EST, 80], ['estr', 'jarfoodpotatoes_ground', 14.96, 6.86, T_EST, 100], ['estw', 'whiskeybottle', 14.96, 5.82, T_EST, 40],
  ['estb0', 'canclosedsoup', 15.24, 7.25, T_BAIXO, 60], ['estb1', 'canclosedcorn', 15.24, 7.12, T_BAIXO, 110], ['estb2', 'canclosedpeas', 15.1, 7.16, T_BAIXO, 160], ['estd', 'dogfoodbag', 14.98, 7.14, T_BAIXO, 90], ['este', 'cancloseddogfood', 15.24, 5.76, T_BAIXO, 75], ['estg', 'cancloseddogfood', 15.24, 5.92, T_BAIXO, 130],
  ['estpano', 'dishtowel', 15.212, 6.87, T_BAIXO, 5], ['estt', 'trapmouse', 15.24, 6.6, T_BAIXO, 80], ['estm', 'deadmouseworld', 15.24, 6.87, T_BAIXO + .012, 80], ['estp0', 'jarfoodcabbage_ground', 14.96, 6.34, T_EST, 10], ['estp1', 'jarfoodtomatoes_ground', 15.24, 6.28, T_BAIXO, 80], ['ests', 'jarfoodeggplants_ground', 15.24, 6.42, T_BAIXO, 0], ['esth', 'pumpkin_ground', 15.0, 6.36, T_BAIXO, 60],
  ['estk', 'saucepan_world', 15.05, 5.86, T_ALTO, 60], ['estq', 'plushabug', 15.2, 6.24, T_ALTO, 90], ['estn', 'doll', 15.05, 6.63, T_ALTO, 90], ['esty', 'radiored_ground', 15.05, 6.95, T_ALTO, 90], ['estx', 'specimen_octopus', 15.08, 7.16, T_ALTO, 90], ['estu', 'jarfoodpotatoes_ground', 15.28, 7.1, T_ALTO, 0], ['ests2', 'mugspiffo', 15.3, 6.7, T_ALTO, 60]].forEach(naEstante);
[['dec_ovos', 'eggcarton', 19.12, 2.68, T_BANC, 8], ['dec_azeite', 'oilolive_ground', 20.4, 2.64, T_BANC, 20], ['dec_sal', 'salt', 19.84, 2.64, T_BANC, 60], ['dec_pimenta', 'pepper', 19.72, 2.64, T_BANC, 10], ['dec_pote0', 'jarfoodtomatoes_ground', 19.6, 2.64, T_BANC, 40], ['dec_pote1', 'jarfoodcabbage_ground', 19.46, 2.64, T_BANC, 80],
  ['dec_tabua', 'cuttingboard_wood_ground', 16.2, 2.63, T_BANC, 10], ['dec_vinagre', 'vinegar', 15.16, 2.66, T_BANC, 30], ['dec_oleo', 'oilvegetable_ground', 15.3, 2.64, T_BANC, 50], ['dec_pao', 'bread', 15.62, 2.68, T_BANC, 12], ['dec_colher', 'ladle', 16.28, 2.98, T_BANC, 70], ['dec_pano', 'dishtowel', 18.62, 2.66, T_BANC, 5], ['dec_chaleira', 'kettleground', 17.15, 2.98, T_FOGAO, 200],
  ['dec_revista', 'magazine', 18.88, 6.22, T_MESA, 60], ['dec_caneca', 'mugspiffo', 18.86, 5.8, T_MESA, 160], ['dec_sal2', 'salt', 18.7, 5.9, T_MESA, 60], ['dec_urso', 'toybear_crafted_denim', 21.1, 2.95, T_GELA, 10], ['dec_cereal', 'cereal4', 20.76, 2.85, T_GELA, 15],
  ['dec_balde', 'bucket_ground', 20.35, 3.72, 0, 20], ['dec_ratoeira', 'trapmouse', 20.75, 3.75, 0, 70], ['dec_racao', 'catfoodbag', 15.0, 7.62, 0, 80], ['dec_barata', 'cockroach_ground', 17.1, 7.9, 0, 130], ['dec_carrinho', 'toycar', 15.6, 11.3, .02, 40], ['dec_aviao', 'toyplane', 14.2, 11.6, .02, 200], ['dec_blocos', 'bricktoys', 15.1, 10.9, .02, 15], ['dec_livro', 'photoalbum', 16.35, 11.6, .02, 60], ['dec_saco', 'garbagebag_ground', 15.75, 8.45, 0, 40], ['dec_foto', 'photo_old1', 19.15, 6.02, T_MESA, 25]].forEach(([u, m, x, z, y, g]) => { poeItem(u, m, x, z, y, g).visible = true; });
// ingrediente de todo tipo (todos entram no ensopado do jogo): carne, peixe, legume, verdura, cogumelo e ovo esperam a vez na bancada; no fogão, o que falta entrar
[['cru_bife', 'steak', 19.66, 3.04], ['cru_linguica', 'sausage_ground', 19.88, 3.09], ['cru_cenoura', 'carrots_ground', 20.09, 3.02], ['cru_cebola', 'onion_ground', 19.73, 2.79], ['cru_tomate', 'tomato_ground', 20.17, 2.8], ['cru_tomate2', 'tomato_ground', 20.28, 2.79], ['cru_pimentao', 'bellpepper_ground', 19.87, 2.79], ['cru_brocolis', 'broccoli_ground', 20.03, 2.81], ['cru_peixe', 'fishfillet', 18.72, 2.98], ['cru_ovo', 'egg', 19.52, 2.8], ['cru_ovo2', 'egg', 19.61, 2.79],
  ['fog_bife', 'steak', 15.2, 3.04], ['fog_cenoura', 'carrots_ground', 15.96, 2.98], ['fog_batata', 'potato_ground', 15.74, 2.86], ['fog_batata2', 'potato_ground', 15.79, 3.07]].forEach(([u, m, x, z], i) => poeItem(u, m, x, z, T_BANC, 25 + i * 47));
window.__ITENS65 = ITENS;
const CRU = Object.keys(ITENS).filter(u => /^cru_/.test(u)), FOG = Object.keys(ITENS).filter(u => /^fog_/.test(u));
poeItem('tres_carne', 'steak', 19.74, 2.88, T_BANC, 30); poeItem('tres_legume', 'carrots_ground', 20.02, 3.0, T_BANC, 60);

umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
cenario(MAPA.C.G);
luz({ metade: 12, estacao: 'inverno' });
lampiao(LUZ_M, { id: 'objeto.lantern_hurricane', desde: 17 }); lampiao(FOGAO, { item: 'fogueira', raio: 5, brilho: { ...P(17, 3.1, .5), tam: .55 } });
FOGAO.userData.uid = 'movel.appliances_cooking_01_17'; FOGAO.name = 'fogão a lenha aceso';
// zumbi do quintal: passa do lado de fora da janela
const ZB = await zumbiDoTraje('Postal', scene); umaLuz(ZB.g); sombras(ZB.g); ZB.g.visible = false;

// camundongo vivo que ninguém comenta: corre rente ao rodapé enquanto ele está distraído
const RATINHO = bichoDoJogo('A_mouse'); umaLuz(RATINHO);
// parado, ele fareja: muda de rumo a cada ~1 s com um passinho e treme o focinho (contagem do vídeo inteiro: atravessa o corte sem salto); volta ao rumo antes de correr
// calma: 1 = à vontade, 0 = no rumo exato (corte T5|T6)
const FAREJA = [[0, 0, 0], [.05, .6, .03], [.24, -.3, .05], [.43, .35, .02], [.62, -.65, .06], [.84, 0, 0]];
let FQ = 0; const corre = (lf, q, pts, calma = 1) => { const p = pts.map(([x, z]) => P(x, z)), fim = calma * (lf < 0 ? 1 : sm((q - lf) / 14)); andaBicho(RATINHO, p, Math.max(0, lf - q) * 2.4, 'mouse_walk');
  if (lf < q || lf < 0) { const u = (FQ % 150) / 150, r0 = RATINHO.rotation.y; let g = 0, d = 0; FAREJA.forEach(([a, y, m]) => { const k = sm((u - a) / .06); g = lerp(g, y, k); d = lerp(d, m, k); });
    RATINHO.rotation.y += fim * (g + .05 * Math.sin(FQ * .9) * sm(Math.sin(FQ * .13) * 2)); RATINHO.position.x += Math.sin(r0) * d * fim; RATINHO.position.z += Math.cos(r0) * d * fim; } };

// ---------- pontos ----------
const FRENTE = Math.PI / 4, LESTE = Math.PI / 2;
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const camera = (c, x, z, h, sy = .45) => camOn(c, x, z, h, sy);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
// o que fica em cada lugar de T a T (N4, revisores 24/12: a cozinha inteira é a mesma em toda tomada; nada some porque a ação mudou de lugar)
const FICAM = [[['mi0', 'mi1', 'mi2', 'mi4', 'mi5'], 0, 8], [['mi3'], 0, 8], [['panvazia'], 1, 8], [['repolho', ...CRU], 0, 2], [FOG, 3, 8], [['panpia'], 1, 2],
  [['panela'], 3, 11], [['resto'], 3, 8], [['espera4', 'espera7'], 3, 8], [['uso0', 'uso1', 'uso2', 'uso5'], 9, 11], [['fim0', 'fim1', 'fim2', 'tigela'], 10, 11]];
const cena = (k, mais = [], menos = []) => { const l = FICAM.filter(([, a, b]) => k >= a && k <= b).flatMap(([n]) => n).concat(mais).filter(n => !menos.includes(n)); VAPOR = k >= 3 ? 1 : 0; ITENS.dec_tabua.visible = k !== 1;
  Object.keys(ITENS).forEach(u => { if (u !== 'lampiao' && !/^(est|dec_)/.test(u)) ITENS[u].visible = l.includes(u); }); };
const E_FOG = P(16.57, 3.34), R_FOG = 2.17, E_PIA = P(17.685, 3.225), R_PIA = 2.34, E_BAN = P(19.0, 3.3), E_BAN8 = P(19.31, 3.32), R_BAN = 2.6, E_MESA = P(17.45, 5.98), E_MESA2 = P(17.39, 6.01), E_COME = P(17.3, 6.03), R_COME = LESTE + .38, E_EST = P(15.75, 6.46), R_EST = -.95;
const EM = (uid, dy = .06) => { const p = ITENS[uid].getWorldPosition(new THREE.Vector3()), b = new THREE.Box3().setFromObject(ITENS[uid]); p.y = b.max.y - .02 + (dy - .06); return p; };
const A6 = EM('mi3'), A8 = EM('tres2'), A10 = EM('tigela'), AEST = P(15.41, 6.74, T_EST + .08), A0 = P(17.66, 5.76, T_MESA + .2), TORN = P(17.93, 2.85, 1.14), ALCA = P(17.86, 3.04, 1.05);
// corpo firme (Bruno, 24/12): cabeça, tronco e braços na pose do clipe do jogo, clipes suavizados; a mão só anda até o alvo na hora do contato
firme({ s_lootmid: 4, s_loothigh: 4, s_emoteno: 2, s_emotewavehi: 2, s_emotestop: 2, s_emotethumbsdown: 2, s_emoteshrug: 2, s_emoteundecided: 2 }, { s_lootmid: .4, s_loothigh: .4 });
// cabeça: giro FIXO por tomada (graus: lado para a câmera, para cima), por cima do clipe; sem salto porque não depende do quadro
let CABECA = null; const cabeca = (lado, cima) => { CABECA = [lado * Math.PI / 180, cima * Math.PI / 180]; };
aposPose(h => { if (!CABECA || h !== S) return; const r = h.g.rotation.y, e = new THREE.Vector3(-Math.cos(r), 0, Math.sin(r)), cima = new THREE.Vector3(0, 1, 0);   // metade no pescoço, metade na cabeça: a gola não abre
  for (const n of ['Bip01_Neck', 'Bip01_Head']) { const b = h.pz.bones[n]; gira(b, new THREE.Quaternion().setFromAxisAngle(e, CABECA[1] / 2)); gira(b, new THREE.Quaternion().setFromAxisAngle(cima, -CABECA[0] / 2)); } });
// gesto legível: a mão que gesticula sai do pescoço ou da barriga (para o lado dela e para cima). O peso vem da altura da própria mão no clipe: sem tranco
let GESTO = null; const gesto = (mao, lado, sobe) => { GESTO = [mao, lado, sobe]; };
aposPose(h => { if (!GESTO || h !== S) return; const [m, lado, sobe] = GESTO, B = h.pz.bones, r = h.g.rotation.y, v = n => new THREE.Vector3().setFromMatrixPosition(B[`Bip01_${m}_${n}`].matrixWorld), om = v('UpperArm'), co = v('Forearm'), mo = v('Hand'), w = sm((mo.y - om.y + .42) / .3);
  if (w < .001) return; const b = B[`Bip01_${m}_Hand`], q0 = b.getWorldQuaternion(new THREE.Quaternion()), d = lado * w * (m === 'R' ? -1 : 1);
  ik(B, m, mo.add(new THREE.Vector3(-Math.cos(r) * d, sobe * w, Math.sin(r) * d)), co.sub(om)); gira(b, q0.multiply(b.getWorldQuaternion(new THREE.Quaternion()).invert())); });
// faca: a lâmina deitada, com a ponta acima do tampo (na pose crua ela aponta 35° para baixo e entra na madeira)
let FACA = 0; aposPose(h => { if (FACA && h === S) gira(h.pz.bones.Bip01_R_Hand, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), FACA)); });
const seq = (lf, f, p, ry, segs, o) => { const L = [];
  segs.forEach(([t, n, op]) => { if (op.alvo) L.push({ q: t + ((n === 'Loot:high' ? ALTA : MID) - (op.q0 || 0)) / op.vel - (op.cedo || 0), clip: n === 'Loot:high' ? 's_loothigh' : 's_lootmid', mao: op.mao, alvo: op.alvo, antes: 34, fica: op.fica ?? 14, depois: 14 });
    // a mão livre fica embaixo: no clipe ela passa na frente do rosto
    if (op.livre) { const m = maoEm('s_lootmid', p, ry, op.livre); m.y -= .16; L.push({ q: t + (MID - op.q0) / op.vel, antes: 16, fica: 8, depois: 16, clip: 's_lootmid', mao: op.livre, alvo: m }); }
    // a lata sobe e desce POR FORA da panela, por trás da borda (o clipe passa a mão por dentro da parede dela)
    if (n === 'Loot:high') { const q = t + (ALTA - (op.q0 || 0)) / op.vel, m = v => maoEm('s_loothigh', p, ry, op.mao).addScaledVector(RUMO, -.015).add(new THREE.Vector3(0, v, 0)); if (!op.junto) L.push({ q: q - (op.curto ? 29 : 31), antes: op.curto ? 9 : 12, fica: op.curto ? 9 : 11, depois: 12, clip: 's_loothigh', mao: op.mao, alvo: m(.13) }); if (!op.fica) L.push({ q: q + 16, antes: 8, fica: 13, depois: 24, clip: 's_loothigh', mao: op.mao, alvo: m(.21) }); }
    if (op.sobe) { const m = maoEm('s_lootmid', p, ry, op.mao); m.y += op.sobe; L.push({ q: t + (MID - op.q0) / op.vel - 20, antes: 12, fica: 2, depois: 14, clip: 's_lootmid', mao: op.mao, alvo: m }); }
    // bancada mais alta que a do clipe de cortar: as mãos sobem, a tomada inteira; uma segura o repolho, a outra leva a lâmina até ele
    if (n === 'TA:SliceFood_Surface') ['L', 'R'].forEach(mao => { const m = maoEm('s_idleslicingfood_surface', p, ry, mao); m.add(mao === 'R' ? new THREE.Vector3(.15, .09, -.06) : new THREE.Vector3(.125, .05, -.01)); L.push({ q: 0, antes: 1, fica: 9999, clip: 's_idleslicingfood_surface', mao, alvo: m }); }); });
  contatos(L, lf); return seqKit(lf, f, p, ry, segs, { ...o, semExpr: true }); };
// a panela sempre pelas duas alças: ALCA = ângulo delas na malha; alcas(uid) = o ponto da palma em cada alça da panela pousada (L = a da esquerda de quem olha no rumo ry)
const ALCAS = 17 * Math.PI / 180, alcas = (uid, ry, y0, r = .225) => { const g = ITENS[uid], p = g.getWorldPosition(new THREE.Vector3()), a = g.rotation.y + ALCAS, v = new THREE.Vector3(Math.sin(a) * r, 0, Math.cos(a) * r), dir = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry)), s = v.dot(dir) > 0 ? 1 : -1; p.y = y0 + .265; return { R: p.clone().addScaledVector(v, s), L: p.clone().addScaledVector(v, -s) }; };
const segura2 = (a, w, d = null) => prende(['L', 'R'].filter(m => a[m]).map(m => ({ mao: m, alvo: d ? a[m].clone().add(d) : a[m], w })));
const OP = { novo: true, semGesto: true, semGiro: true, ancora: true };
// começo do clipe para a mão tocar o alvo no quadro q (contato = quadro medido do clipe)
const toca = (q, contato, vel, q0 = 0) => Math.max(0, Math.round(q - (contato - q0) / vel));
const MID = 64, ALTA = 62;
let VAPOR = 0;
// acabamento (além do jogo, sem mudar a informação): o fio da torneira, a água subindo na panela e o ingrediente caindo da lata
const FX = [], fx = (uid, geo, cor, op = 1) => { const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: cor, transparent: op < 1, opacity: op })); m.userData.uid = 'efeito.' + uid; m.visible = false; scene.add(m); FX.push(m); return m; };
const FIO = fx('fio_agua', new THREE.CylinderGeometry(.009, .011, 1, 8), '#b9d4de', .8), NIVEL = fx('agua_panela', new THREE.CircleGeometry(.158, 20).rotateX(-Math.PI / 2), '#7fa3b0', .85), GOTAS = Array.from({ length: 5 }, (_, i) => fx('ingrediente_caindo' + i, new THREE.IcosahedronGeometry(.016, 0), '#ffffff'));
const agua = (lf, q, q2) => { const y0 = .89, k = sm((lf - q) / Math.max(1, q2 - q)), n = y0 + .05 + .1 * k, y1 = 1.13; NIVEL.visible = lf > q + 6; NIVEL.position.copy(P(...PIA, n)); FIO.visible = lf >= q && lf < q2; FIO.scale.y = y1 - n; FIO.position.copy(P(PIA[0], PIA[1] - .07, (y1 + n) / 2)); };
const pingos = (lf, q, cor) => { const h = S.pz.bones.Bip01_R_Hand.getWorldPosition(new THREE.Vector3()); GOTAS.forEach((g, i) => { const t = (lf - q - i * 4) / 9; g.visible = t >= 0 && t <= 1; if (!g.visible) return; g.material.color.set(cor); g.scale.setScalar(.15 + .85 * Math.min(1, t * 4)); h.addScaledVector(RUMO, i ? 0 : .07); g.position.set(lerp(h.x, POT.x + .08, .35 + .65 * Math.min(1, t * 1.6)) + (i % 2 ? .02 : -.02), lerp(h.y - .02, T_FOGAO + .2, t * t), lerp(h.z, POT.z - .1, .35 + .65 * Math.min(1, t * 1.6))); g.rotation.set(i, t * 3, 0); }); };
const RUMO = new THREE.Vector3(.826, 0, -.564);   // de quem está ao fogão para a panela
// lata sempre em pé na mão; em q ela vira sobre a panela (o jogo não tem clipe de despejar: acabamento)
const vira = (lf, q) => sm((lf - q + 11) / 10) * (1 - sm((lf - q - 13) / 12));
const lata = (lado, k = 0, pousa = null) => itemEmPe(lado, { alt: .075, giro: 2.6, tomba: 2.15 * k, para: RUMO, pousa });
const pousaEm = (uid, lf, q) => { const g = ITENS[uid]; g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g, true), p = g.getWorldPosition(new THREE.Vector3()); p.y = b.min.y; return { p, k: sm((lf - q + 9) / 9) }; };
const ferve = () => som('player_cooking_boiling', { q: 1, causa: ITENS.panela, motivo: 'o ensopado ferve no fogão', db: -30 });
const naAlca = (lf, de, ate) => prende([{ mao: 'L', alvo: alcas('panela', R_FOG, T_FOGAO, .29).L, w: sm((lf - de) / 16) * (1 - sm((lf - ate) / 16)) }]);
// no fogão a esquerda firma a panela pela alça só enquanto a lata vira; depois solta (parada na alça lia como braço cruzado)
// na pia: a direita abre a torneira, volta à alça, fecha a torneira e volta de novo
const TORNEIRA = P(PIA[0] - .02, PIA[1] - .1, 1.16);
const naTorneira = (lf, q) => sm((lf - q + 14) / 14) * (1 - sm((lf - q - 5) / 16));
const zumbiFora = (lf, x0, x1) => zumbiAnda(ZB, P(x0, 1.6), P(x1, 1.6), lf, .02);

const TOMADAS = [
  // T0 gancho: come o ensopado direto da panela, pousa a panela vazia e dá de ombros em "Por quê?"; a câmera desce do alto
  (lf, f, len, c) => { hora(17.8, 17.85); const q = palavra(0, 'ficou'), ts = cabe(palavra(0, 'Por') - 8, 's_emoteshrug', len, 1.3); cena(0, lf >= q ? ['panvazia'] : []); zumbiFora(lf, 16.6, 20.4);
    seq(lf, f, E_COME, R_COME, [[0, 'Eat:pot', { vel: .55, q0: 24 }], [q - 34, 's_fillpot', { loop: true, mis: 24, ergue: .001 }], [q + 14, 's_idle', { mis: 22, loop: true, ergue: .001 }], [ts, 's_emoteshrug', { vel: 1.3, mis: 14 }]], OP);
    // desce a panela pelas duas alças até a mesa, solta e só então as mãos saem
    segura2(alcas('panvazia', R_COME, T_MESA), sm((lf - q + 26) / 22) * (1 - sm((lf - q - 16) / 16)), new THREE.Vector3(Math.sin(R_COME) * -.26 * sm((lf - q - 8) / 14), .13 * sm((lf - q - 1) / 10), Math.cos(R_COME) * -.26 * sm((lf - q - 8) / 14)));
    const qv = palavra(0, 'comeu') - 10; maos({ R: 'cookingpotsoup_ground' }, [{ q: qv, mao: 'R', pega: 'cookingpotground' }, { q, mao: 'R', larga: 'cookingpotground' }]);
    if (lf >= q - 34) itemEmPe('R', { w: sm((lf - q + 34) / 20), alt: .265, duas: ALCAS, chao: T_MESA, pousa: pousaEm('panvazia', lf, q) }); som('PZ_Eating', { q: 20, causa: 'S', motivo: 'ele come o ensopado', db: -18 });
    const h = lf < 48 ? lerp(ME * 2.5, ME * 2.4, lf / 48) : zoom(lf - 48, 70, ME * 2.4, ME * .95), k = sm((lf - 40) / 78);
    camera(c, lerp(E_MESA.x + 1, E_MESA.x + .35, k), lerp(E_MESA.z - .6, E_MESA.z, k), h); },
  // T1: corta o repolho; os outros cinco ingredientes esperam em fila
  (lf, f, len, c) => { hora(17.9, 17.95); cabeca(22, 21); FACA = .06; cena(1);
    seq(lf, f, E_BAN, 2.2, [[0, 'TA:SliceFood_Surface', { vel: .8, loop: true, ergue: .08 }]], OP);
    maos({ R: 'knife' }); [10, 48, 86, 124, 162].forEach(q => { if (q < len - 52) som('PZ_FoodSlicing', { q, causa: 'S', motivo: 'corte da faca', db: -20 }); });
    camera(c, E_BAN.x + .25, E_BAN.z - .1, zoom(lf, len, FE * 1.12, FE * 1)); },
  // T2: pega a panela na pia, abre a torneira, ajeita a panela debaixo da água, fecha a torneira e solta, virando para o fogão
  (lf, f, len, c) => { hora(18, 18.05); corre(lf, palavra(2, 'botão') + 4, [[15.4, 5.1], [17.2, 4.55], [19.4, 4.35], [21.4, 4.4]]); const q1 = 32, qm = Math.round(palavra(2, 'botão')) + 6, q2 = palavra(2, 'leve') - 4, fim = sm((lf - q2 - 22) / 18), o = sm((lf - q2 - 14) / 20);
    cabeca(9 - 9 * o, 6 + 16 * sm((lf - palavra(2, 'botão')) / 26) - 6 * o); cena(2); agua(lf, q1, q2);
    const puxa = sm((lf - qm) / 14) * (1 - sm((lf - qm - 22) / 16)), dx = -.045 * puxa * Math.sin(R_PIA), dz = -.045 * puxa * Math.cos(R_PIA); ITENS.panpia.position.x += dx; ITENS.panpia.position.z += dz; ITENS.panpia.updateMatrixWorld(true); NIVEL.position.x += dx; NIVEL.position.z += dz;
    seq(lf, f, E_PIA, lerp(R_PIA, R_PIA + .45, fim), [[0, 's_idle', { loop: true }], [2, 'Fill_container_tap:pot', { mis: 16, loop: true }], [q2 + 22, 's_idle', { mis: 18, loop: true }]], OP); const a = alcas('panpia', R_PIA, .79, .265), t = Math.max(naTorneira(lf, q1), naTorneira(lf, q2)); a.R.lerp(TORNEIRA, t).y += .07 * Math.sin(Math.PI * t); segura2(a, sm((lf + 2) / 16) * (1 - fim)); maos({});
    for (let g = q1; g < q2 - 20; g += 42) som('PZ_GetWater', { q: g, causa: 'S', motivo: 'a água cai na panela', db: -18 });
    camera(c, E_PIA.x - .19, E_PIA.z, zoom(lf, len, ME * 1.12, ME * 1.065)); },
  // T3: as ervilhas entram na panela
  (lf, f, len, c) => { hora(18.2, 18.25); cabeca(14, 6); cena(3); const q = palavra(3, 'ingrediente') + 6; ferve();
    seq(lf, f, E_FOG, R_FOG, [[0, 's_idle', { loop: true }], [toca(q, ALTA, .9, 20), 'Loot:high', { vel: .9, q0: 20, mis: 19, alvo: POT, mao: 'R', ergue: .001 }], [q + 9, 's_idle', { mis: 30, loop: true }]], OP);
    naAlca(lf, q - 40, q + 12); maos({ R: ER }); lata('R', vira(lf, q)); pingos(lf, q, '#6f8f3a'); som('player_cooking_add_item_in_recipe_01', { q, causa: 'S', motivo: 'as ervilhas caem na panela', db: -18 });
    camera(c, E_FOG.x + .12, E_FOG.z, zoom(lf, len, FE * 1, FE * .9)); },
  // T4: prepara a lata e põe mais um milho
  (lf, f, len, c) => { hora(18.3, 18.35); cabeca(14, 8); cena(4); const q = palavra(4, 'segundo') + 6, q3 = palavra(4, 'terceiro') + 6; ferve();
    seq(lf, f, E_FOG, lerp(R_FOG, 1.56, sm((lf - q3 - 24) / 26)), [[0, 's_idle', { loop: true }], [toca(q, ALTA, 1, 24), 'Loot:high', { vel: 1, q0: 24, ate: .79, fica: q3 - q - 24, mis: 23, alvo: POT, mao: 'R', ergue: .001 }], [toca(q3, ALTA, 1, 46), 'Loot:high', { vel: 1, q0: 46, mis: 14, junto: true, alvo: POT, mao: 'R', ergue: .001 }], [q3 + 9, 's_idle', { mis: 30, loop: true }]], OP);
    naAlca(lf, q - 40, q3 + 6); maos({ R: MI }); lata('R', Math.max(vira(lf, q), vira(lf, q3))); pingos(lf, lf < q3 ? q : q3, '#e8c24a'); som('player_cooking_add_item_in_recipe_02', { q, causa: 'S', motivo: 'o segundo milho cai na panela', db: -18 }); som('player_cooking_add_item_in_recipe_01', { q: q3, causa: 'S', motivo: 'o terceiro milho cai na panela', db: -18 });
    camera(c, E_FOG.x + .3, E_FOG.z, zoom(lf, len, ME * 1.13, ME * 1.07)); },
  // T5: a sexta lata fecha a conta
  (lf, f, len, c) => { hora(18.45, 18.5); corre(-1, 0, [[17.4, 6.95], [16.4, 7.2]], sm((len - 8 - lf) / 14)); const q = palavra(5, 'milhos') + 4, td = cabe(palavra(5, 'Triste') - 6, 's_emotethumbsdown', len, 1); cena(5, [], lf >= q ? [] : ['mi3']); ferve(); if (lf > td - 16) gesto('L', .1, .14);
    seq(lf, f, E_MESA, LESTE - .2, [[0, 's_idle', { loop: true }], [toca(q, MID, 1, 30), 'Loot', { vel: 1, q0: 30, mis: 12, alvo: A6, mao: 'L' }], [q + 14, 's_idle', { mis: 18, loop: true }], [td, 's_emotethumbsdown', { vel: 1, mis: 14 }]], OP);
    maos({ L: MI }, [{ q, mao: 'L', larga: MI }]); lata('L', 0, pousaEm('mi3', lf, q));
    camera(c, E_MESA.x + .5, E_MESA.z + .05, zoom(lf, len, ME * 1.72, ME * 1.56), .5); },
  // T6: vai pegar mais uma lata diferente e desiste
  (lf, f, len, c) => { hora(18.6, 18.65); cena(6); const tn = cabe(palavra(6, 'Não') - 6, 's_emoteno', len, 1);
    seq(lf, f, E_EST, lerp(R_EST, FRENTE - .35, sm((lf - tn + 2) / 24)), [[0, 'Loot', { vel: .88, q0: 26, alvo: AEST, cedo: 14, fica: 28, mao: 'L' }], [Math.max(38, tn - 18), 's_idle', { mis: 15, loop: true }], [tn, 's_emoteno', { vel: .8, mis: 14 }]], OP);
    maos({}); corre(lf, tn - 6, [[17.4, 6.95], [16.4, 7.2], [15.7, 7.75], [14.2, 8.2]], sm((lf - 8) / 14)); camera(c, E_EST.x - .4, E_EST.z + .3, zoom(lf, len, ME * 1.42, ME * 1.34)); },
  // T7: o quarto ingrediente
  (lf, f, len, c) => { hora(18.7, 18.75); cabeca(14, 2); cena(7); const q = palavra(7, 'quarto') + 8; ferve();
    seq(lf, f, E_FOG, R_FOG, [[0, 's_idle', { loop: true }], [toca(q, ALTA, 1, 30), 'Loot:high', { vel: 1, q0: 30, mis: 23, alvo: POT, mao: 'R', ergue: .001 }], [q + 12, 's_idle', { mis: 30, loop: true }], [cabe(palavra(7, 'O quinto') - 4, 's_emoteundecided', len, 1), 's_emoteundecided', { vel: 1, mis: 14 }]], OP);
    naAlca(lf, q - 40, q + 12); maos({ R: TO }); lata('R', vira(lf, q)); pingos(lf, q, '#b8321f'); som('player_cooking_add_item_in_recipe_01', { q, causa: 'S', motivo: 'o tomate cai na panela', db: -18 });
    camera(c, E_FOG.x + .14, E_FOG.z + .01, zoom(lf, len, FE * .92, FE * .83)); },
  // T8: a terceira lata entra na fila e ele faz o gesto de parar
  (lf, f, len, c) => { hora(18.8, 18.85); const q = palavra(8, 'ponha') - 6, tp = Math.max(q + 30, cabe(palavra(8, 'pare') - 6, 's_emotestop', len, 1.2)); cena(8, ['tres_carne', 'tres_legume', ...(lf >= q ? ['tres2'] : [])]);
    seq(lf, f, E_BAN8, lerp(R_BAN, FRENTE + .5, sm((lf - tp + 4) / 24)), [[0, 's_idle', { loop: true }], [toca(q, MID, .8, 30), 'Loot', { vel: .8, q0: 30, mis: 12, alvo: A8, mao: 'L', livre: 'R' }], ...(tp - q > 24 ? [[q + 8, 's_idle', { mis: 16, loop: true }]] : []), [tp, 's_emotestop', { vel: 1.2, mis: 18 }]], OP);
    maos({ L: BA }, [{ q, mao: 'L', larga: BA }]); lata('L', 0, pousaEm('tres2', lf, q));
    camera(c, E_BAN8.x + .2, E_BAN8.z, zoom(lf, len, FE * 1.13, FE * .98)); },
  // T9: o sexto ingrediente diferente entra na panela
  (lf, f, len, c) => { hora(19.05, 19.1); cabeca(14, 6); cena(9); const q = palavra(9, 'posto') + 6, q3 = palavra(9, 'diferentes') + 4, m2 = Math.round((q + q3) / 2) - 2; ferve();
    seq(lf, f, E_FOG, R_FOG, [[0, 's_idle', { loop: true }], [toca(q, ALTA, 1, 30), 'Loot:high', { vel: 1, q0: 30, mis: 23, alvo: POT, mao: 'R', ergue: .001 }], [q + 9, 's_idle', { mis: 30, loop: true }], [toca(q3, ALTA, 1, 30), 'Loot:high', { vel: 1, q0: 30, mis: 20, alvo: POT, curto: true, mao: 'R', ergue: .001 }], [q3 + 9, 's_idle', { mis: 30, loop: true }]], OP);
    naAlca(lf, q - 40, q3 + 12); maos({ R: CE }, [{ q: m2, mao: 'R', pega: BA }]); lata('R', Math.max(vira(lf, q), vira(lf, q3))); if (lf < q3 - 12) pingos(lf, q, '#d9822b'); else pingos(lf, q3, '#d9c48a'); som('player_cooking_add_item_in_recipe_01', { q: q3, causa: 'S', motivo: 'a batata cai na panela', db: -18 }); som('player_cooking_add_item_in_recipe_02', { q, causa: 'S', motivo: 'a cenoura cai na panela', db: -18 }); camera(c, E_FOG.x + .3, E_FOG.z + .1, zoom(lf, len, ME * 1.72, ME * 1.6), .5); },
  // T10: o prato certo já está servido; ele encosta na tigela e faz o gesto de parar
  (lf, f, len, c) => { hora(19.2, 19.25); const q = palavra(10, 'varie') + 10, tp = cabe(palavra(10, 'pare') - 6, 's_emotestop', len, 1.25); cena(10); corre(-1, 0, [[15.95, 5.7], [16.4, 4.3]]);
    seq(lf, f, E_MESA2, lerp(LESTE - .1, FRENTE + .3, sm((lf - q - 30) / 40)), [[0, 's_idle', { loop: true }], [toca(q, MID, 1, 30), 'Loot', { vel: 1, q0: 30, mis: 14, alvo: A10, mao: 'L' }], [q + 14, 's_idle', { mis: 18, loop: true }], [tp, 's_emotestop', { vel: 1.25, mis: 14 }]], OP);
    maos({});
    camera(c, E_MESA.x + lerp(.3, .16, sm(lf / len)), E_MESA.z + lerp(.05, .15, sm(lf / len)), zoom(lf, len, FE * 1.4, FE * 1.28)); },
  // T11: pergunta e acena; a câmera sobe até a cozinha inteira
  (lf, f, len, c) => { hora(19.25, 19.3); cena(11); corre(lf, len - 62, [[15.95, 5.7], [16.4, 4.3], [19.6, 3.7], [21.6, 4.1]]); gesto('L', .15, .14); zumbiFora(lf, 20.4, 16.6); const tm = cabe(palavra(11, 'Manda') - 4, 's_emotewavehi', len);
    seq(lf, f, E_MESA2, FRENTE + .3, [[-20, 's_idle', { loop: true }], [tm, 's_emotewavehi', { mis: 14 }]], OP);
    maos({}); if (lf >= tm) aceno();
    const t0 = len - 74; camera(c, lerp(E_MESA.x + .16, E_MESA.x + .8, sm((lf - t0) / 60)), lerp(E_MESA.z + .15, E_MESA.z + .05, sm((lf - t0) / 60)), lf < t0 ? lerp(FE * 1.28, FE * 1.26, lf / t0) : lerp(FE * 1.26, AB * 1.35, sm((lf - t0) / 58))); },
];
rodar(TOMADAS.map(fn => (lf, f, len, c) => { FQ = f; VAPOR = 0; CABECA = null; GESTO = null; prende([]); ITENS.panpia.position.copy(PAN0); FACA = 0; ZB.g.visible = false; RATINHO.visible = false; FX.forEach(m => { m.visible = false; }); fn(lf, f, len, c); }), {
  antes: f => { ZB.g.visible = false; MAPA.atualizar?.(f); },
  // fogão fechado: a luz do fogo no jogo é firme (IsoFire); sem o tremor da fogueira aberta
  depois: f => { scene.children.forEach(o => { if (o.isPointLight && o.userData.fonte === 'fogueira') o.intensity /= tremorFogo(f); });
    if (VAPOR) for (let i = 0; i < 3; i++) { const n = Math.floor((f + i * 14) / 42); puff(POT.x, POT.y - .02, POT.z, (f + i * 14) % 42, { n: 3, seed: 11 + n * 7 + i, life: 42, spread: .07, rise: .5, size: .045, color: '#d8d4cc', op: .24 * VAPOR }); } } });
window.__E65 = { P, RATINHO, porUid, ITENS, POT, A6, A8, A10, AEST, THREE, S, scene, PZ, MAPA, FOGAO, ZB };
