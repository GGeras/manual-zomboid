// Prévia de um item do catálogo (pipeline/previas_catalogo.py):
//   animacao.s_* / animacao.z_*  -> vídeo em loop (sobrevivente / zumbi 0)
//   personagem.sobrevivente      -> imagem do SOBREVIVENTE parado (s_idle)
//   personagem.<chave>           -> imagem do personagem de curta PZ.PERSONAGENS[chave] parado (s_idle)
//   zumbi.NN                     -> imagem do zumbi NN (Z[NN] = PZ.ZUMBIS[NN]) parado (z_idle)
//   animacao.cow_* / sheep_* / hen_* / rooster_* -> vídeo em loop do animal (escala do EP16)
//   animal.<cow|sheep|sheared|hen|rooster> -> animal parado (idle) girando 360° (4 s)
//   cenario.<fn>&mapa=1          -> mapa grande em pedaços: window.__mapa() e window.__pedaco(i, j) (pipeline/mapa_catalogo.mjs)
//   objeto.* / veiculo.* / modelo.* (malhas de models.js) -> vídeo girando 360° (4 s); veiculo.car_<chave>-<skin> = skin do script (add_veiculos.py)
//   clima.* / acao.* / efeito.* / objeto.* (sets.js, cenarios.js) -> vídeo montado em catalogo-prev.js
// Contrato do render.mjs: window.__duration + window.__seek(t). shot.mjs espera window.__done.
import { setCam, frame, draw, pose, light, S, Z, PZ, scene, THREE, cam } from './engine.js';
import * as CEN from './cenarios.js';
import { tileLuz } from './tiles.js';
import { montar, IDS } from './catalogo-prev.js';
import { luzMapa } from './luzmapa.js';
// luz do ambiente (10/12): &luz=noite | solBaixo | solAlto | 0..1 (0 = noite, 1 = sol alto) aplica o mapa de luz só de ambiente na prévia
// (mapa_catalogo.mjs gera as 3 versões dos cenários). &controle=1: controle deslizante em tempo real (só para abrir no navegador; não usar no render).
const _q = new URLSearchParams(location.search), _l = _q.get('luz');
let LUZ_T = _l == null ? null : (isNaN(+_l) ? _l : +_l); const LM_AMB = luzMapa(null, { i0: 0, j0: 0, i1: 0, j1: 0 });
const fim = () => { if (LUZ_T != null) LM_AMB.ambiente(LUZ_T).update(0); else LM_AMB.desligar(); draw(); };

// textura do jogo de cada malha (mesmo par usado nos episódios; sem par = mesmo nome)
const TEX = {
  w_bat: 'baseballbat', w_lighter: 'lighterdisposable', w_hammer: 'hammer', w_crowbar: 'w_crowbar', w_knife: 'huntingknife', w_handgun: 'handgun', w_shotgun: 'shotgun', w_axe: 'fireaxe',
  w_m9: 'm9_pistol', w_pump: 'pumpaction_shotgun', w_blowtorch: 'blowtorch', w_book: 'book', w_hacksaw: 'hacksaw', w_bookhand: 'bookred',
  bag_school: 'schoolbag_blue', bag_duffel: 'duffelbaggreen', bag_hiking: 'hikingbaggreen', bag_bighiking: 'bighikingbaggreen',
  bag_alice: 'alicepack_green', cigarette: 'cigarette_lit', cigpack: 'cigarettepack',
  M_body: 'malebody02', F_body: 'femalebody01', M_jacket: 'jacket_white', F_jacket: 'jacket_white', M_hoodie: 'hoodieup_white',
  F_hoodie: 'hoodieup_white', F_trousers: 'trousersmesh_denim', M_schoolbag: 'schoolbag_blue', F_schoolbag: 'schoolbag_blue',
  M_hikingbag: 'bighikingbaggreen', F_hikingbag: 'bighikingbaggreen', tacklebox: 'tacklebox1',
  M_boilersuit: 'boilersuit_grey', baseballcapreverse: 'baseballcapwhitetint',
};
// revisão 14/12 (Jose: "Render erro"): peças vestidas do EP42/EP43 sem par de textura saíam transparentes; par = o mesmo dos episódios (PZ.vestir)
const TEX_VESTIR = { greave_l: 'greaves_left', greave_r: 'greaves_right', M_alicepack: 'alicepack_green', M_chestrig: 'chestrig', M_codpiece: 'codpiece_metal', M_cuirass: 'cuirass_metal', M_cuirassfull: 'cuirass_coatofplates', M_framepack3: 'craftedframepack_lrg3', M_garbagehand: 'garbagebag_hand', M_gorget: 'gorget_metal', M_necklace_crucifix: 'necklacecrucifix', M_satchel: 'satchel_leather', shoulderpad_l: 'metalshoulderpads', shoulderpad_r: 'metalshoulderpads', vambrace_l: 'vambrace', vambrace_r: 'vambrace', vambracefull_l: 'vambracefullmetal', vambracefull_r: 'vambracefullmetal' };
// revisão 17/12 (Jose: "render erro"): as demais peças do EP44 e a jaqueta acolchoada (textureChoices do clothingItem do jogo)
const TEX_VESTIR2 = { M_bulletvest: 'vest_bulletcamogreen', M_catchervest: 'vest_catchervest_blue', M_icehockeygloves: 'icehockeygloves_black', M_jacketleather: 'jacketlong_brownleather', M_jacketpadded: 'paddedjacket', M_suittrousers: 'suittrousersmesh_sheepskin' };
// chapéus do jogo (23/12: a prévia saía vazia por falta do par de textura)
const TEX_CHAPEU = { baseballcap: 'baseballcapgreen', bonniehat: 'bonniehat_camoolivedrab', rainhat: 'fishermanrainhat', woolyhat: 'woolyhat_white', cowboyhat: 'cowboyhat_brown' };
const texDe = n => TEX_CHAPEU[n] || TEX_VESTIR2[n] || TEX_VESTIR[n] || TEX[n] || (/^[mf]_hair/i.test(n) ? (n.startsWith('F_') ? 'f_hair_brown' : 'hairshort') : n);

// ângulo do 1º quadro (rad a mais) de quem começava mostrando o verso em branco (revisão 17/12, Jose: cartão "textura faltando"; no jogo o verso é branco)
const GIRO_INI = { card_birthday: Math.PI };

// malha girando: monta o objeto, centraliza no chão e enquadra pela caixa
function giro(n, cat) {
  const bar = n.match(/^([MF])_beard_(\w+)$/);   // barba (revisão 14/12, Jose: "não renderizou"): como o cabelo, só existe tingida e no rosto -> num personagem, girando
  if (bar) return { h: PZ.humanPZ({ sex: bar[1], skin: bar[1] === 'M' ? 'malebody02' : 'femalebody01', layers: [['tshirt_white', '#d9d4c5'], ['clothingjeanstint', '#3d5f96'], 'brownshoes'], hair: 'short', hairColor: '#4a2e1a', beard: bar[2], seed: 3 }, scene), alto: 2.4, cy: 1.0 };
  const cab = n.match(/^([MF])_hair_(\w+)$/);
  if (cab) {   // cabelo: só existe tingido e preso na cabeça -> num personagem sem roupa extra, girando
    const h = PZ.humanPZ({ sex: cab[1], skin: cab[1] === 'M' ? 'malebody02' : 'femalebody01', layers: [['tshirt_white', '#d9d4c5'], ['clothingjeanstint', '#3d5f96'], 'brownshoes'], hair: cab[2], hairColor: '#4a2e1a', seed: 3 }, scene);
    return { h, alto: 2.4, cy: 1.0 };
  }
  let o;
  if (cat === 'veiculo') o = PZ.vehicle(n.replace('car_', ''));
  else if (/^a_/.test(n)) o = PZ.animal(n);
  else o = PZ.itemModel(n, texDe(n));
  if (TEX_CHAPEU[n]) o.rotation.z -= Math.PI / 2;   // a malha vem deitada (osso da cabeça): copa para cima
  const g = new THREE.Group(); g.add(o); scene.add(g);
  const bb = new THREE.Box3().setFromObject(g), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
  o.position.x -= c.x; o.position.z -= c.z; o.position.y -= bb.min.y;
  const alto = Math.max(sz.y, Math.hypot(sz.x, sz.z) * 1.6, cat === "veiculo" ? .25 : .1);   /* revisão 09/12 (pillbottle): quadro 9:16, objeto deitado/comprido cabe pela largura */   // revisão 09/12: chaveiro, agulha, anzol e lâmina sumiam num quadro de 25 cm ("prévia vazia")
  return { g, alto, cy: sz.y / 2, ini: GIRO_INI[n] || 0 };
}

const id = new URLSearchParams(location.search).get('id') || 'animacao.s_idle';
// objetos do jogo em lotes (add_itens.py): acha o lote da categoria no índice e carrega só ele (arquivo grande)
{ const n = (new URLSearchParams(location.search).get('id') || '').split('.')[1];
  if (n && !PZ.hasMesh(n)) { const IDX = (await import('./assets/pz/itens/_index.js')).default; if (IDX[n]) await PZ.addModelos((await import('./assets/pz/itens/' + IDX[n].cat + '.js')).default); }
  if (/^veiculo\./.test(new URLSearchParams(location.search).get('id') || '') && PZ.veiculos()[n.split('-')[0]]) await PZ.loadVeiculos([n]); }   // veículos (add_veiculos.py): malha + skin sob demanda
const [cat, nome] = id.split('.');
const ANTES = [...scene.children];   // o que o palco já tinha (rua, faixa amarela em y=.01, caixas...): objeto e bicho giram SEM isso (revisão 08/12: pedaço da faixa cortava o objeto pequeno, 'atravessa')

const LX = 500, LZ = 500;
let CENA_SB = null, h, clip, FR, zumbi, obj = null, bicho = null, mapa = null, extra = null;
// animais: mesma escala do EP16 (vaca na altura do peito do personagem); câmera pelo tamanho
const BICHO = { cow: ['A_cow', .74, 7, .7], sheep: ['A_sheep', .82, 4, .45], hen: ['A_hen', 1, 2.2, .22], rooster: ['A_rooster', 1, 2.4, .25], cowskel: ['A_cowskel', .74, 7, .7],   // cowskel (EP38): esqueleto da vaca, usa os clipes cow_*
  sheared: ['A_sheared', .82, 4, .45], pig: ['A_pig', .5, 2.6, .3], boar: ['A_boar', .5, 2.6, .3], deer: ['A_deer', .65, 4, .5], doe: ['A_doe', .6, 4, .5] };   // lote 07/12: porco e veado (textura do jogo); boar usa os clipes pig_*, doe os deer_*
// lote 2 (07/12): os demais animais do jogo. [malha, prefixo dos clipes]: escala do jogo (1.44 = a da vaca) e câmera pela caixa do animal (auto)
const NOVOS = { bull: ['A_bull', 'cow'], calf: ['A_calf', 'calf'], ram: ['A_ram', 'ram'], ramsheared: ['A_ramsheared', 'ram'], lamb: ['A_lamb', 'lamb'], chick: ['A_chick', 'chick'],
  piglet: ['A_piglet', 'piglet'], fawn: ['A_fawn', 'fawn'], mouse: ['A_mouse', 'mouse'], rabbit: ['A_rabbit', 'rabbit'], kitten: ['A_kitten', 'kitten'], raccoon: ['A_raccoon', 'raccoon'],
  rat: ['A_rat', 'rat'], turkey: ['A_turkey', 'turkey'], poult: ['A_poult', 'poult'],
  cowtex: ['A_cowtex', 'cow'], sheeptex: ['A_sheeptex', 'sheep'] };   // mega revisão 07/12: 2ª/3ª textura da vaca e ovelha rambouillet (malha da espécie, add_animais.py TEXTURAS)
const CLIPDE = { boar: 'pig', sheared: 'sheep', cowskel: 'cow' };   // malhas sem clipes próprios usam os da espécie (mega revisão 07/12: a corça tem os doe_* dela)
// mega revisão 07/12: malhas de abate (<esp>headless, <esp>skel, <esp>skelnh) e animal podre (<esp>podre) usam os clipes da espécie; prévia = deitado morto (<pref>_dead do jogo)
const ESP = { cow: 'cow', bull: 'cow', calf: 'calf', sheep: 'sheep', sheared: 'sheep', ram: 'ram', ramsheared: 'ram', lamb: 'lamb', hen: 'hen', rooster: 'rooster', chick: 'chick', pig: 'pig', boar: 'pig',
  piglet: 'piglet', deer: 'deer', doe: 'doe', fawn: 'fawn', turkey: 'turkey', poult: 'poult', rabbit: 'rabbit', kitten: 'kitten', raccoon: 'raccoon', rat: 'rat', mouse: 'mouse' };
const mortoDe = n => { const m = n.match(/^([a-z]+?)(podre|headless|skelnh|skel)$/); return m && ESP[m[1]] ? { key: 'A_' + n, k: .74, auto: true, pref: ESP[m[1]], morto: true } : null; };
const [nomeBase, raca] = nome.split('-');   // 'cow-holstein' = vaca da raça holstein (textura do jogo)
const bichoDe = n => BICHO[n] ? { key: BICHO[n][0], k: BICHO[n][1], alto: BICHO[n][2], cy: BICHO[n][3], pref: CLIPDE[n] || n } : NOVOS[n] ? { key: NOVOS[n][0], k: .74, auto: true, pref: NOVOS[n][1] } : mortoDe(n);
const novoBicho = (n, gira) => { const d = bichoDe(n); return { g: PZ.animalPZ(d.key, 1.94 * d.k, raca), alto: d.alto, cy: d.cy, auto: d.auto, gira }; };
if (cat === 'animacao' && /^[sz]_/.test(nome) && !PZ.CLIPS.includes(nome)) await PZ.addClips(nome);   // clipe em lote (assets/pz/clips)
if (cat === 'animacao' && !/^[sz]_/.test(nome)) { const CA = await import('./extra/clips_animais.js'); if (CA.CLIPS_ANIMAIS[nome]) await CA.addClipsAnimais(nome); }   // 15/12: clipes de animal em lote (a_<pasta>.js)
if (cat === 'animacao' && /^[sz]_/.test(nome)) { clip = nome; zumbi = nome.startsWith('z_'); h = zumbi ? Z[0] : S; FR = Math.min(Math.max(PZ.clipLen(nome) - 1, 30), 180); }
else if (cat === 'animacao' && /_onhook$/.test(nome)) { extra = montar(cat, nome); FR = extra.FR; }   // pendurado no gancho do jogo (catalogo-prev.js)
else if (cat === 'animacao' && bichoDe(nome.split('_')[0])) {
  bicho = novoBicho(nome.split('_')[0]); scene.add(bicho.g); clip = nome; FR = Math.min(Math.max(PZ.clipLen(nome) - 1, 30), 180);
}
else if (cat === 'animal' && bichoDe(nomeBase)) {   // animal parado (idle do jogo) girando 360°; sheared = ovelha tosquiada (malha A_sheared)
  bicho = novoBicho(nomeBase, true); scene.add(bicho.g); clip = bichoDe(nomeBase).pref + (bichoDe(nomeBase).morto ? '_dead' : '_idle'); FR = 120;
}
else if (cat === 'cenario' && (CENA_SB = await fetch('./assets/sandbox/' + nome.replace(/^sb_/, '') + '.cena.json').then(r => r.json(), () => null))) {   // lugar montado na Sandbox (assets/sandbox/<fn>.cena.json): o mesmo montarSandbox do vídeo
  const ler = u => fetch(u).then(r => r.json());
  const cat_ = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
  const cena = CENA_SB;   // 15/12: cenario.<fn> com arquivo próprio = a versão nova do lugar (a função de cenarios.js fica para os episódios antigos)
  const r = await (await import('./cena.js')).montarSandbox({ ...cena, camera: null, clima: undefined }, cat_, { x: LX, z: LZ });   // mapa: sem take (câmera dos vídeos) e sem clima (a neblina apagaria o mapa)
  if (r.faltando.length) console.warn('catalogo: fora do vídeo:', r.faltando.join(', '));
  r.atualizar(0); mapa = r.C; FR = 1;
}
else if (cat === 'cenario' && typeof CEN[nome] === 'function' && !IDS.cenario.includes(nome)) {   // peças (casaFora, cercado, raio): vídeo do catalogo-prev.js
  const r = CEN[nome](LX, LZ);   // longe da rua padrão do motor (como nos episódios); o .json desconta (LX, LZ): ladrilho (i, j) = (i, j)
  if (!r || !r.C) throw new Error('catalogo: ' + nome + ' não devolve uma cena (C)');
  mapa = r.C; FR = 1;
}
else if (cat === 'personagem' && nome === 'sobrevivente') { clip = 's_idle'; zumbi = false; h = S; FR = 1; }
else if (cat === 'personagem' && PZ.PERSONAGENS[nome]) { clip = 's_idle'; zumbi = false; S.g.visible = false; h = PZ.humanPZ(PZ.PERSONAGENS[nome], scene); FR = 1; }   // personagens dos curtas (pz.js PERSONAGENS)
else if (cat === 'acao' && nome.startsWith('rosto_')) {   // expressão facial (expressoes.js): rosto neutro → expressão → neutro, de frente, com piscada
  const X = await import('./expressoes.js'), n = nome.slice(6); if (!X.EXPRESSOES[n]) throw new Error('catalogo: expressão ausente: ' + n);
  const hp = new THREE.Vector3(), fw = new THREE.Vector3(), sua = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }; h = null; FR = 90;
  extra = { FR, render(f) { S.bat.visible = false; if (S.hammer) S.hammer.visible = false; pose(S, { x: 0, z: 0, ry: .6, clip: ['s_idle', f, true] });
    const pk = f > 40 && f < 45 ? [.45, .05, .3, .75][f - 41] : 1, e = X.rosto(S, { de: 'neutro', para: n, k: sua((f - 14) / 8) * (1 - sua((f - 74) / 10)) }); if (pk < 1 && e.olho > .3) X.rosto(S, { ...e, olho: e.olho * pk });
    setCam(0, 0, 4.2, 1.0, { still: true }); PZ.sync(S); S.g.updateMatrixWorld(true); S.pz.bones.Bip01_Head.getWorldPosition(hp); S.g.getWorldDirection(fw);
    cam.position.copy(hp).addScaledVector(fw, 12).add(new THREE.Vector3(0, 3.1, 0)); cam.up.set(0, 1, 0); cam.lookAt(hp.x, hp.y + .06, hp.z); const a = .72; cam.top = a / 2; cam.bottom = -a / 2; cam.right = a / 2 * 9 / 16; cam.left = -cam.right; cam.zoom = 1; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); } }; }
else if (cat === 'zumbi' && /^\d+$/.test(nome) && Z[+nome]) { clip = 'z_idle'; zumbi = true; h = Z[+nome]; FR = 1; }
else if (id === 'modelo.tacklebox') { extra = montar(cat, nome); FR = extra.FR; }   // no chão ao lado do personagem (catalogo-prev.js)
else if (['objeto', 'veiculo', 'modelo'].includes(cat) && (PZ.hasMesh(nome) || (cat === 'veiculo' && PZ.veiculos()[nomeBase]))) { obj = giro(nome, cat); FR = 120; }   // veiculo.car_<chave>[-<skin>]
else if ((extra = await montar(cat, nome))) FR = extra.FR;   // await: prévia que carrega dados (tela.item)
else throw new Error('catalogo: prévia ainda não suportada para ' + id);
if (h && !PZ.CLIPS.includes(clip)) throw new Error('catalogo: animação ausente: ' + clip);
// objeto que o jogo põe na mão nesse clipe (revisão 15/12, Jose: "atualize a prévia antiga"): malha do jogo no osso do jogo; a linha entra no hash da animação (catalogo.py)
const NA_MAO = {
  s_crowbar_r_fail: ['w_crowbar', 'w_crowbar'],
};
if (cat === 'animacao' && NA_MAO[nome]) PZ.attach(S, 'Bip01_Prop1', PZ.propMesh(...NA_MAO[nome])).visible = true;
const aj = (cat === 'animacao' && (PZ.AJUSTE_CLIP || {})[clip]) || {};   // correções da revisão (pz.js AJUSTE_CLIP)
if (aj.previa) FR = Math.max(FR, Math.round(aj.previa * 30));
if (aj.vel) FR = Math.min(Math.max(FR, Math.round((PZ.clipLen(clip) - 1) / aj.vel)), 240);
if (aj.roupa && !zumbi) { S.g.visible = false; h = PZ.humanPZ(Object.assign({}, PZ.SOBREVIVENTE, PZ.ROUPAS[aj.roupa]), scene); }
window.__duration = FR / 30;

// revisão 07/12 (Jose: objeto pequeno "entra no chão", bicho "atravessa"): objetos e animais giram em (0, 0), onde não há piso: apareciam soltos sobre um
// pedaço da faixa amarela da rua. Disco de grama neutro sob eles, com sombra, só nesses tipos (o resto da prévia fica como estava).
const CHAO = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshLambertMaterial({ color: '#68794d' }));
CHAO.rotation.x = -Math.PI / 2; CHAO.position.y = -.001; CHAO.receiveShadow = true; CHAO.visible = false; scene.add(CHAO);

function soChao() { for (const c of ANTES) if (!c.isLight && c !== CHAO) c.visible = false; }   // revisão 08/12: esconde o palco inteiro (luzes ficam)
function render(t) {
  const f = Math.min(FR - 1, Math.round(t * 30));
  frame(f); light('day');
  if (mapa) { S.g.visible = false; tileLuz('#ffffff'); mapa.show(); if (!mapaCam) enquadrar(); else aplicar(); fim(); return; }
  if (extra) { extra.render(f); fim(); return; }
  CHAO.visible = !!(bicho || obj);
  if (bicho) {
    soChao(); S.g.visible = false; const ryB = -.9 + (bicho.gira ? f / FR * Math.PI * 2 : 0); (bicho.pai || bicho.g).rotation.y = ryB; PZ.animalClip(bicho.g, clip, f, true);
    if (bicho.auto && !bicho.medido) {   // revisão 07/12 (Jose: "atravessa objeto ou corpo", animais do lote 2): mede o clipe INTEIRO (não só o quadro 0), apoia o bicho no chão
      // (menor y de todo o clipe = 0) e centraliza em x/z; o giro passa para um grupo-pai, para ele girar em torno do próprio centro. Só malhas novas (os aprovados ficam como estão)
      const gr = bicho.g, ry0 = gr.rotation.y, un = new THREE.Box3(); gr.rotation.y = 0;
      for (let q = 0; q < FR; q += Math.max(1, Math.round(FR / 12))) { PZ.animalClip(gr, clip, q, true); gr.updateMatrixWorld(true); gr.traverse(m => { if (m.isSkinnedMesh) { m.skeleton.update(); m.computeBoundingBox(); } }); un.union(new THREE.Box3().setFromObject(gr)); }   // revisão 09/12: o three guarda a caixa do 1º quadro (SkinnedMesh.boundingBox); sem recalcular, o bicho andando saía do quadro e passava pela câmera
      const c = un.getCenter(new THREE.Vector3()), sz = un.getSize(new THREE.Vector3());
      const pai = new THREE.Group(); scene.add(pai); pai.add(gr); gr.position.set(-c.x, -un.min.y, -c.z); gr.rotation.y = 0; pai.rotation.y = ryB; bicho.pai = pai;
      bicho.alto = Math.max(sz.y * 1.9, Math.hypot(sz.x, sz.z) * 2.6, .5);   /* revisão 09/12: quadro 9:16, o bicho comprido cabe pela largura */ bicho.cy = sz.y / 2; bicho.medido = true; }
    setCam(0, 0, bicho.alto, bicho.cy, { still: true }); fim(); return;
  }
  if (obj) {   // 360° em FR quadros, câmera enquadrando a altura do objeto
    soChao(); S.g.visible = false; const ry = .6 + (obj.ini || 0) + f / FR * Math.PI * 2;
    if (obj.h) pose(obj.h, { x: 0, z: 0, ry, clip: ['s_idle', 0, true] }); else obj.g.rotation.y = ry;
    setCam(0, 0, obj.alto * 1.9, obj.cy, { still: true }); fim(); return;
  }
  if (zumbi || h !== S) S.g.visible = false; else { S.bat.visible = false; if (S.hammer) S.hammer.visible = false; }
  const ry = .6, d = (aj.anda || 0) * f / 30;   // anda: desloca na direção do corpo (frente = +z girado por ry)
  pose(h, { x: Math.sin(ry) * d, z: Math.cos(ry) * d, ry, clip: [clip, f, true] });
  if (aj.apoio) PZ.apoiar(h, 0);
  setCam(0, 0, 4.2, 1.0, { still: true });
  fim();
}
let _t = 0; window.__seek = t => render(_t = t);
window.__luz = t => { LUZ_T = t; };   // mapa_catalogo.mjs: troca a luz do ambiente entre os pedaços (null = como hoje = sol alto)
if (_q.get('controle')) { if (LUZ_T == null) LUZ_T = 1; const d = document.createElement('div');
  d.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:99;background:rgba(0,0,0,.75);color:#fff;font:600 15px sans-serif;padding:8px 14px;border-radius:8px;display:flex;gap:10px;align-items:center';
  d.innerHTML = 'noite <input type="range" min="0" max="1" step="0.01" style="width:260px"> sol alto'; const r = d.querySelector('input'); r.value = typeof LUZ_T === 'number' ? LUZ_T : { noite: 0, solBaixo: .5, solAlto: 1 }[LUZ_T];
  r.oninput = () => { LUZ_T = +r.value; render(_t); }; document.body.appendChild(d); }

// ---------- mapa em pedaços (câmera dos vídeos, sem perspectiva) ----------
// Câmera ortográfica fixa: andar o alvo ao longo de R (direita da tela) e U (cima da tela) desloca a imagem exatamente.
const ALTO = 14;                           // altura (mundo) de cada pedaço: ~160 px por unidade no canvas 1080x1920
let mapaCam = null, alvo = new THREE.Vector3();
function aplicar() { setCam(alvo.x, alvo.z, ALTO, alvo.y, { still: true }); }
function enquadrar() {
  mapa.show(); setCam(0, 0, ALTO, 0, { still: true }); cam.updateMatrixWorld(true);
  const R = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), Uv = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
  const D = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
  // revisão 07/12: animais do jogo no lugar (fazenda) são malhas com esqueleto; a caixa sem precisão (geometria crua, fora da escala dos ossos)
  // estourava o mapa (111×32 pedaços). Malha com esqueleto entra pela caixa precisa (pose atual); o resto como antes
  const bb = new THREE.Box3(); mapa.G.updateMatrixWorld(true);
  mapa.G.traverse(o => { if (!o.isMesh || !o.visible) return; if (o.isSkinnedMesh) { o.skeleton.update(); bb.union(new THREE.Box3().setFromObject(o, true)); } else bb.union(new THREE.Box3().setFromObject(o)); });
  let r0 = 1e9, r1 = -1e9, u0 = 1e9, u1 = -1e9;
  for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) {
    const p = new THREE.Vector3(x, y, z); r0 = Math.min(r0, p.dot(R)); r1 = Math.max(r1, p.dot(R)); u0 = Math.min(u0, p.dot(Uv)); u1 = Math.max(u1, p.dot(Uv)); }
  r0 -= 3; r1 += 3; u0 -= 3; u1 += 3;   // folga: telhados e copas passam da caixa; o vazio é cortado depois (cropdetect)
  const w = cam.right - cam.left, hh = cam.top - cam.bottom, nx = Math.ceil((r1 - r0) / w), ny = Math.ceil((u1 - u0) / hh);
  const dd = bb.getCenter(new THREE.Vector3()).dot(D);   // profundidade do lugar: alvo da câmera nela (senão a neblina apaga tudo)
  mapaCam = { R, U: Uv, D, dd, r0, u1, w, h: hh, nx, ny, ppu: 1920 / hh };
}
window.__mapa = () => { render(0); const m = mapaCam;
  // pixel (px, py) do mapa emendado -> ponto no plano da imagem: O + R*px/ppu - U*py/ppu; no chão: andar ao longo de D até y = 0
  const O = m.R.clone().multiplyScalar(m.r0).add(m.U.clone().multiplyScalar(m.u1)).sub(new THREE.Vector3(LX, 0, LZ));
  return { nx: m.nx, ny: m.ny, ppu: m.ppu, O: O.toArray(), R: m.R.toArray(), U: m.U.toArray(), D: m.D.toArray() }; };
window.__pedaco = (i, j) => { const m = mapaCam;
  alvo = m.R.clone().multiplyScalar(m.r0 + m.w * (i + .5)).add(m.U.clone().multiplyScalar(m.u1 - m.h * (j + .5))).add(m.D.clone().multiplyScalar(m.dd));
  render(0); };
Promise.all(window.__TILES || []).then(() => { render(0); window.__done = true; window.__pronto(); });   // espera os sprites do jogo
