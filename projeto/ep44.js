// EP 44 — Roupa — cenas 3D (rascunho v3, 12/12/2026: sem zumbi — Bruno: "não tem necessidade, ainda mais dentro da casa"; mais ação do personagem e objetos do catálogo). Lugar: casaDentro() (nicho "Interior da casa"), o QUARTO (i 0..5, j 8..12).
// v3 (Bruno 12/12): nada na cama (o desenho do colchão cortava as peças); cada conjunto aparece aberto no TAPETE (malha de chão do jogo, tamanho real)
// e os capacetes/coletes/luvas na cômoda; sem giro de 360°; Machado de Bombeiro (pegada do jogo, s_attack2h) no lugar do taco.
// v4 (Bruno 12/12): sem agachar ("parece sentado, não existe assento"): vestir = o gesto que o JOGO toca ao vestir (AnimSets WearClothing*:
// jaqueta/calça = Bob_BandageUpperBody, chapéu/capacete = Bob_BandageHead, mochila = Bob_IdleLooting_Mid); costura = Bob_IdleSewingCloth (em pé).
// Coerência: sem "entrar pela porta" (não havia de onde vir); cada cena começa onde a anterior parou; o machado mora encostado na cômoda
// (pega e devolve); nada passa perto da cama (a costura saiu do criado-mudo e foi para a cômoda). Capacete = cabelo do jogo para chapéu (ShortHat).
// Roupas = malhas e texturas originais do jogo: vestidas com pele (PZ.vestir / troca da textura da jaqueta do jogo, que é a mesma malha
// Bob_Jacket da Jaqueta de Bombeiro e da Militar); dobradas na cama e na cômoda = malha de chão do jogo (WorldStaticModel *_Ground).
// Botas Militares = textura do corpo (no jogo não têm malha). Personagem pega a peça (gesto do jogo) e só então ela aparece no corpo e some do móvel.
import { THREE, PZ, pose, S, Z, light, scene, U } from './engine.js';   // Z só para esconder os zumbis do motor
import { run } from './ep3d.js';
import { machadoNaMao } from './empunhar.js';
import { casaDentro, solto, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
import MODELOS from './assets/pz/models.js';
const { clamp, lerp, easeOut } = U;

window.EP.abertura = aberturaZumbi;
const CASA = casaDentro(-60, 80, { preparado: false }), KC = CASA.C, K = KC.at;

// ---------- móveis do quarto (os do próprio lugar) ----------
const movel = (tile, jmin) => KC.G.children.find(m => m.userData.tile === tile && m.position.z >= jmin && m.userData.h);
const COMODA = movel('furniture_storage_01_13', 8), CRIADO = movel('furniture_storage_01_48', 8);
const OBJ = window.__OBJ44 = {};
// malha de chão do jogo já nasce deitada (WorldStaticModel *_Ground): só apoia no piso, sem girar de lado (v2 virava e escurecia o avesso)
// y acima do desenho do tapete (com .012 o tapete cobria metade da peça: "atravessando o chão"); peça deitada recebe pouca luz direta:
// brilho próprio (emissive) .6 deixa a textura do jogo com a mesma leitura das peças vestidas (v2 parecia escurecida)
const clareia = (g, k = .6) => { g.traverse(m => { if (m.material && 'emissiveIntensity' in m.material) m.material.emissiveIntensity = k; }); return g; };
const chao = (nome, me, x, z, ry, y = .045) => { const g = clareia(solto(KC, me, x, y, z, { ry })); OBJ[nome] = g; return g; };
const sobre = (nome, mv, me, x, z, ry, dy = 0) => { const g = solto(KC, me, x, mv.userData.h + dy, z, { ry, frente: [Math.round(x), Math.round(z)] }); OBJ[nome] = g; return g; };
const peca = k => PZ.propMesh(k, k);
// tapete (i 2..4, j 10..12): cada conjunto aberto como "flat lay" na frente do personagem (só o do momento aparece)
// (medido no navegador 12/12): jaqueta logo à frente dele, calça embaixo dela — a roupa "deitada como um corpo"; extras à esquerda dele
const AX = [4.72, 9.38];   // machado deitado no chão, ao lado da cômoda (v5: em pé ele parecia flutuar)
const J = [3.6, 10.7, -Math.PI / 4], C2 = [4.1, 11.15, Math.PI / 4];
const lay = (nome, k, [x, z, ry], y) => chao(nome, peca(k), x, z, ry, y);
lay('bombeiro', 'chao_jacket_fireman', J); lay('calB', 'chao_trousers_fireman', C2, .035);
lay('militar', 'chao_jacket_camogreen', J); lay('calM', 'chao_trousers_camogreen', C2, .035); lay('bal', 'chao_bulletvest', [2.5, 10.9, -Math.PI / 4], .06);   // v6: calça militar no conjunto; colete ao lado
chao('botas', peca('chao_boots_army'), 4.7, 10.95, .8, .03);
lay('couroJ', 'chao_jacket_leather', J); lay('couroC', 'chao_trousers_leather', C2, .035);
lay('ovelhaJ', 'chao_jacket_sheepskin', J); lay('ovelhaC', 'chao_trousers_sheepskin', C2, .035);
chao('acolch', peca('chao_jacket_padded'), 2.45, 10.95, -Math.PI / 4);
// cômoda (i 5, j 8): colete de receptor, luvas de hóquei e os capacetes (malha estática do jogo, a mesma da cabeça)
sobre('colete', COMODA, peca('chao_catchervest'), 4.75, 7.98, 0, .01);
sobre('luvas', COMODA, peca('chao_icehockeygloves'), 5.25, 8.05, .6, .01);
// mochila do personagem (Mochila Grande de Trilha, malha do jogo) no chão do tapete, cena do peso
{ const m = PZ.propMesh('bag_bighiking', 'bighikingbaggreen'); m.scale.multiplyScalar(.9); chao('mochila', m, 2.55, 10.85, .9, 0); }
// cômoda (i 5, j 8): costura — caixa de costura, tiras de couro, pano e linha (malhas do jogo); só na cena da costura (v4: saiu do criado-mudo, junto da cama)
window.__TILES.push((async () => { try {
  for (const c of ['Container', 'Material', 'Tool']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = n => PZ.itemModel(n);
  const no = (nome, me, x, z, ry) => { OBJ[nome] = solto(KC, me, x, COMODA.userData.h, z, { ry, deita: true, frente: [5, 8] }); };
  no('cx', it('sewingbox'), 4.68, 8.0, .4); no('linha', it('thread'), 4.66, 8.27, .3); no('tiras', it('leatherstripsbundle'), 5.3, 7.98, 1.1); no('pano', it('rippedsheetsbundle'), 5.28, 8.26, -.5);
} catch (e) { console.warn('ep44 costura:', e); } })());
// ---------- roupas no corpo ----------
const JAQ = S.pz.meshes.wear0, PACK = S.pz.meshes.pack, BODY = S.pz.meshes.body;
const JAQ_PADRAO = JAQ.material.map, BODY_PADRAO = BODY.material.map;
const T_JAQ = { bombeiro: PZ.tex('jacket_fireman', null, undefined, true), militar: PZ.tex('jacket_camogreen', null, undefined, true) };
const SV = PZ.SOBREVIVENTE, corpo = (layers, masks) => PZ.texture([SV.skin, ...layers], { masks, seed: SV.seed, size: 1024, hd: true });
const LJ = SV.layers.slice(0, 2);   // jeans + camiseta
const B_SEMJAQ = corpo([...LJ, 'brownshoes'], []), B_BOTAS = corpo([...LJ, 'armyboots'], SV.masks), B_BOTAS_SEMJAQ = corpo([...LJ, 'armyboots'], []);
// calça do jogo (Bob_Trousers.x) vem em 2 partes: cada parte vira uma malha com pele; o par liga e desliga junto
{ const T = MODELOS.mesh.M_trousers; if (Array.isArray(T)) T.forEach((m, i) => { MODELOS.mesh['M_trousers_' + i] = m; }); }
const parTr = (key, tx) => { const ms = [0, 1].map(i => PZ.vestir(S, key + i, 'M_trousers_' + i, tx)); return { set visible(v) { ms.forEach(m => m.visible = v); }, get visible() { return ms[0].visible; } }; };
const V = {
  colete: PZ.vestir(S, 'colete', 'M_catchervest', 'vest_catchervest_blue', { folga: [1.12, 1.18] }),
  luvas: PZ.vestir(S, 'luvas', 'M_icehockeygloves', 'icehockeygloves_black'),
  couroJ: PZ.vestir(S, 'couroJ', 'M_jacketleather', 'jacketlong_brownleather'),
  couroC: parTr('couroC', 'trousers_leather_black'),
  ovelhaJ: PZ.vestir(S, 'ovelhaJ', 'M_jacketleather', 'jacket_sheepskin'),
  ovelhaC: PZ.vestir(S, 'ovelhaC', 'M_suittrousers', 'suittrousersmesh_sheepskin'),
  calB: parTr('calB', 'trousersmesh_fireman'),
  calM: parTr('calM', 'trousersmesh_camogreen'),
  bal: PZ.vestir(S, 'bal', 'M_bulletvest', 'vest_bulletcamogreen', { folga: [1.06, 1.1] }),
  capB: PZ.attach(S, 'Bip01_Head', PZ.propMesh('firemanhat', 'firemanhat')),
  capM: PZ.attach(S, 'Bip01_Head', PZ.propMesh('armyhelmet', 'armyhelmet'))
};
// cabelo com capacete: o jogo troca o cabelo curto pelo modelo "Hat" (hairStyles.xml: Short → alternate Group02 = Hat = Bob_Hair_ShortHat;
// Hat_Fireman e Hat_Army são m_HatCategory Group02) — o cabelo não atravessa o capacete
const CAB = S.pz.meshes.hair, CAB_H = PZ.vestir(S, 'cabeloHat', 'M_hair_shorthat', 'f_hair_white', { tint: PZ.SOBREVIVENTE.hairColor || '#4a2e1a' });
CAB_H.material.polygonOffset = false;
// Machado de Bombeiro no osso da arma (como no EP22): as animações 2H do jogo levam as duas mãos ao cabo
const AXE = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_axe', 'fireaxe'));
const MACH = machadoNaMao(S, AXE);
S.g.traverse(o => { o.renderOrder = 2; });
// capacetes e machado fora do corpo: cópia da malha na MESMA escala de quando estão na cabeça/mão
const copia = (src, me) => { src.updateWorldMatrix(true, false); me.scale.setScalar(Math.abs(src.getWorldScale(new THREE.Vector3()).y)); return me; };
window.__TILES.push((async () => { PZ.sync(S);
  const hB = copia(V.capB, PZ.propMesh('firemanhat', 'firemanhat')), hM = copia(V.capM, PZ.propMesh('armyhelmet', 'armyhelmet'));
  OBJ.capB = solto(KC, hB, 4.95, COMODA.userData.h + .005, 8.2, { ry: .5, frente: [5, 8] }); OBJ.capM = solto(KC, hM, 4.95, COMODA.userData.h + .005, 8.2, { ry: .5, frente: [5, 8] });
  OBJ.capM.position.x += .36; OBJ.capM.position.z -= .05;   // os dois capacetes cabem lado a lado na cômoda
  // machado em pé, encostado na lateral W da cômoda (cabo no chão, lâmina para cima): ele pega e devolve ali
  const ax = new THREE.Group(), am = copia(AXE, PZ.propMesh('w_axe', 'fireaxe')); am.rotation.z = Math.PI / 2; ax.add(am); OBJ.axe = clareia(solto(KC, ax, AX[0], .02, AX[1], { ry: .3 })); OBJ.axe.userData.am = am;
})());
// veste({ jaq: 'padrao' | 'bombeiro' | 'militar' | null, pecas: [...], botas, mochila, machado })
const veste = (o = {}) => { const jaq = o.jaq === undefined ? 'padrao' : o.jaq;
  JAQ.visible = !!jaq; if (jaq) JAQ.material.map = jaq === 'padrao' ? JAQ_PADRAO : T_JAQ[jaq];
  JAQ.material.color.set(jaq === 'padrao' ? '#ffffff' : '#ffffff');
  const fecha = jaq || (o.pecas || []).some(p => p === 'couroJ' || p === 'ovelhaJ');   // braço coberto: a pele some por baixo da manga
  BODY.material.map = o.botas ? (fecha ? B_BOTAS : B_BOTAS_SEMJAQ) : (fecha ? BODY_PADRAO : B_SEMJAQ);
  Object.entries(V).forEach(([n, m]) => m.visible = (o.pecas || []).includes(n));
  const chapeu = (o.pecas || []).some(p => p === 'capB' || p === 'capM'); if (CAB) CAB.visible = !chapeu; CAB_H.visible = chapeu;
  if (PACK) PACK.visible = !!o.mochila; S.bat.visible = false; if (S.hammer) S.hammer.visible = false; AXE.visible = !!o.machado; };
// cor da jaqueta padrão do SOBREVIVENTE (tinta verde) vem da textura montada: a troca de map já leva a cor certa
// só as peças do momento ficam à mostra no tapete/cômoda (as outras guardadas); o que está no corpo some do lugar
const mostra = (...vis) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = vis.includes(n); });

// ---------- luz: a mesma da casa nos episódios do arco (fim de tarde), constante no vídeo inteiro ----------
const gl0 = document.getElementById('gl');
{ const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(ellipse 70% 52% at 50% 56%, rgba(255,255,255,1) 0%, rgba(226,226,234,1) 62%, rgba(150,152,168,1) 100%)'; gl0.parentNode.insertBefore(d, gl0.nextSibling); }
const dentro = () => { clima('', 0); clarao(0); light('dawn'); KC.show();
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 1.75; o.color.set('#b4bccd'); o.groundColor.set('#2c2a28'); } if (o.isDirectionalLight) { o.intensity = 2.9; o.color.set('#ffb070'); } });
  tileLuz('#d2d4dc'); };

// ---------- pontos (ladrilhos do quarto) ----------
const CAMV = Math.PI / 4;                    // de frente para a câmera (+x +z)
const P = K(3.15, 10.25);                    // no tapete, atrás das peças abertas
const P_COM = K(5.05, 8.95), RY_COM = Math.PI;          // na frente da cômoda, virado para ela (−z)
const dir = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const RY_AX = Math.atan2(AX[0] - P_COM.x, AX[1] - P_COM.z);   // de P_COM para o machado encostado
const A_TAP = K(1.9, 10.6);                                   // ponta W do tapete (vai e volta da cena da carga): longe da cama (pé em j 9,5)
const SY = .71;   // v8: cabeça sempre abaixo da faixa das modais (y 510–990)
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: CAMV }, o, { clip: [name, lf, o.loop !== false, o.up, o.mix] })); PZ.apoiar(S, 0); };
const curto = a => Math.atan2(Math.sin(a), Math.cos(a));   // v9: giro sempre pelo lado mais curto
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const L = n => PZ.clipLen(n) - 1;
const foco = (c, p, lf, len, h0 = 6.4, h1 = 5.8, dx = 0, dz = 0) => camOn(c, p.x + dx, p.z + dz, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);
// câmera que acompanha o personagem (cenas em que ele anda): centro = o próprio corpo, sem tremer (raiz do clipe)
const segue = (c, lf, len, h0 = 6.2, h1 = 5.6) => camOn(c, S.g.position.x, S.g.position.z, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);
// ---------- roteiro de ações: [[ação, duração em quadros, opções], ...] tocadas em sequência ----------
// ação = clipe do jogo | 'idle' | 'vira' (gira para o ry pedido, com passos curtos) | 'anda' (até o ponto 'p'; o.clip = s_walk/s_walkslow)
// o.de = quadro do clipe onde o gesto começa e o.sp = velocidade (os gestos de vestir do jogo são laços longos: toca só o trecho que mostra a ação)
function acoes(lf, p0, ry0, lista) { let t = 0, p = p0, ry = ry0;
  for (const [a, d0, o = {}] of lista) { const d = d0 ?? L(a) / (o.sp || 1), u = lf - t;
    if (a === 'anda') { const q = o.p, v = VEL[o.clip || 's_walk'] || VEL.s_walk, dd = Math.hypot(q.x - p.x, q.z - p.z) / v * 30;
      if (lf < t + dd) { const r = rota([[p.x, p.z], [q.x, q.z]], u / 30, v); clip(o.clip || 's_walk', lf, { x: r.x, z: r.z, ry: r.ry }); return; }
      ry = dir(p, q); p = q; t += dd; continue; }
    if (lf < t + d) {
      if (a === 'idle') clip('s_idle', lf, { x: p.x, z: p.z, ry });
      else if (a === 'vira') { const r1 = ry + curto(o.ry - ry), k = sm(u / d), r = ry + (r1 - ry) * k, v = Math.abs(r1 - ry) / d * 30; clip('s_idle', lf, { x: p.x, z: p.z, ry: r, mix: ['s_walkslow', lf * .9, true, clamp(v * 1.2) * .7 * Math.sin(Math.PI * k), 0] }); }
      else if (a === 'olha') { const k = u / d, w = sm(Math.min(k / .35, (1 - k) / .35)); clip('s_idle', lf, { x: p.x, z: p.z, ry, mix: [o.d > 0 ? 's_lookleft' : 's_lookright', 0, true, w, 0] }); }
      else if (a === 'golpe') { pose(S, { x: p.x, z: p.z, ry, clip: MACH.ciclo(u * (o.sp || 1)) }); PZ.apoiar(S, 0); }
      else if (a === 'guarda') { pose(S, { x: p.x, z: p.z, ry, clip: MACH.ciclo(-1) }); PZ.apoiar(S, 0); }
      else { const F = o.inteiro ? 0 : 6, w = (F ? sm(Math.min(u / F, (d - u) / F)) : 1) * (o.peso || 1), g = (o.de || 0) + u * (o.sp || 1);
        if (o.inteiro) clip(a, g, { x: p.x, z: p.z, ry, loop: false }); else clip('s_idle', lf, { x: p.x, z: p.z, ry, mix: [a, g, !!o.loop, w, 0] }); }
      return; }
    t += d; if (a === 'vira') ry += curto(o.ry - ry); }
  clip('s_idle', lf, { x: p.x, z: p.z, ry }); }
// quadro em que a k-ésima ação chega à fração f (para trocar a roupa no meio do gesto)
const quando = (lista, k, f, p0) => { let t = 0, p = p0;
  for (let i = 0; i < lista.length; i++) { const [a, d0, o = {}] = lista[i];
    let d = d0 ?? L(a) / (o.sp || 1); if (a === 'anda') { d = Math.hypot(o.p.x - p.x, o.p.z - p.z) / (VEL[o.clip || 's_walk'] || VEL.s_walk) * 30; p = o.p; }
    if (i === k) return t + d * f; t += d; } return 1e9; };
const SOLTA = () => { MACH.solta(); S.posClip = null; };
const semZumbi = () => Z.forEach(z => { z.g.visible = false; });
const vestir = (o, extra = {}) => veste(Object.assign({}, o, extra));
// gestos de vestir do jogo (trecho do laço): jaqueta/calça e chapéu
const JAQ_G = ['s_band_up', 80, { de: 20, sp: 2.4 }], CAP_G = ['s_band_head', 66, { de: 0, sp: 1.7 }];
const PEGA = ['s_pickup', 44];               // pega/devolve o machado do chão: o jogo abaixa o tronco (Bob_FishingPickup, quadro 15 = mão no chão)
const BOMB_C = { jaq: 'bombeiro', pecas: ['calB', 'capB'] };
const TANQUE = { jaq: 'bombeiro', pecas: ['calB', 'capB', 'colete', 'luvas'], botas: true };
const MILIT = { jaq: 'militar', pecas: ['calM', 'bal', 'capM'], botas: true };
// o que fica guardado em cada momento: tapete = o conjunto da vez; cômoda = capacetes/colete/luvas que não estão no corpo; machado encostado se não está na mão
const BASE = ['bombeiro', 'calB', 'capB', 'colete', 'luvas', 'axe'];
const GUARD = ['capB', 'colete', 'luvas', 'axe'];   // depois do conjunto tanque: as peças tiradas voltam à cômoda
const tira = (lista, ...fora) => lista.filter(n => !fora.includes(n));

const TOMADAS = [
  // 0 gancho: só o Colete de Receptor (braço de fora); olha o braço e segura o braço (dor do jogo): o colete não cobre ali
  (lf, f, len, c) => { vestir({ jaq: null, pecas: ['colete'] }); mostra(...tira(BASE, 'colete'));
    acoes(lf, P, CAMV, [['idle', 10], ['olha', 30, { d: .7 }], ['s_painarm', null, { peso: .55 }]]); foco(c, P, lf, len, 5.6, 4.9, 0, -.1); },
  // 1 defesa = chance: já no quarto (v4: sem entrar pela porta), confere a própria jaqueta e ajeita na cintura
  (lf, f, len, c) => { vestir({}); mostra(...BASE); acoes(lf, P, CAMV, [['idle', 12], ['olha', 36, { d: -.7 }], ['olha', 36, { d: .7 }], ['s_tying', 96, { loop: true }], ['s_breath', null]]); foco(c, K(3.5, 10.7), lf, len, 7.0, 6.5); },
  // 2 cada peça só onde cobre: o conjunto de bombeiro aberto no tapete; ele confere as peças e olha o capacete na cômoda
  (lf, f, len, c) => { vestir({}); mostra(...BASE);
    acoes(lf, P, CAMV, [['idle', 16], ['olha', 44, { d: .7 }], ['idle', 8], ['olha', 44, { d: -.7 }], ['idle', 8], ['s_tying', 60]]); foco(c, K(3.4, 10.6), lf, len, 6.9, 6.5); },
  // 3 CONJUNTO BOMBEIRO: veste jaqueta e calça do tapete (gesto de vestir do jogo), vai à cômoda e põe o capacete
  (lf, f, len, c) => { const LI = [JAQ_G, ['vira', 12, { ry: dir(P, P_COM) }], ['anda', null, { p: P_COM }], ['vira', 8, { ry: RY_COM }], CAP_G, ['vira', 20, { ry: CAMV }], ['s_thumbsup', null]];
    const a = lf >= quando(LI, 0, .55, P), b = lf >= quando(LI, 4, .5, P); vestir({ jaq: a ? 'bombeiro' : 'padrao', pecas: [...(a ? ['calB'] : []), ...(b ? ['capB'] : [])] });
    mostra(...tira(BASE, ...(a ? ['bombeiro', 'calB'] : []), ...(b ? ['capB'] : []))); acoes(lf, P, CAMV, LI); segue(c, lf, len); },
  // 4 O PREÇO: olha para os lados (visão −25%), pega o machado encostado na cômoda e golpeia (−10%)
  (lf, f, len, c) => { const LI = [['olha', 32, { d: .7 }], ['olha', 32, { d: -.7 }], ['vira', 12, { ry: RY_AX }], PEGA, ['vira', 12, { ry: CAMV }], ['guarda', 6], ['golpe', MACH.N / .9 + 14, { sp: .9 }], ['guarda', 12]];
    const tem = lf >= quando(LI, 3, .35, P_COM); vestir(BOMB_C, { machado: tem }); mostra('colete', 'luvas', ...(tem ? [] : ['axe']));
    acoes(lf, P_COM, CAMV, LI); foco(c, P_COM, lf, len, 5.8, 5.2); },
  // 5 TANQUE: devolve o machado, veste o Colete de Receptor e as Luvas de Hóquei da cômoda; joinha
  (lf, f, len, c) => { const LI = [['vira', 10, { ry: RY_AX }], PEGA, ['vira', 16, { ry: RY_COM }], ['s_lootmid', null], ['s_lootmid', null], ['vira', 18, { ry: CAMV }], ['s_thumbsup', null]];
    const solta = lf >= quando(LI, 1, .35, P_COM), a = lf >= quando(LI, 3, .55, P_COM), b = lf >= quando(LI, 4, .55, P_COM);
    vestir({ jaq: 'bombeiro', pecas: ['calB', 'capB', ...(a ? ['colete'] : []), ...(b ? ['luvas'] : [])], botas: true }, { machado: !solta });
    mostra(...(solta ? ['axe'] : []), ...(a ? [] : ['colete']), ...(b ? [] : ['luvas'])); acoes(lf, P_COM, CAMV, LI); foco(c, P_COM, lf, len, 5.6, 5.1); },
  // 6 golpe −30%: o tanque pega o machado e golpeia BEM mais devagar (0,7)
  (lf, f, len, c) => { const sp = .7, LI = [['vira', 8, { ry: RY_AX }], PEGA, ['vira', 8, { ry: CAMV }], ['guarda', 6], ['golpe', MACH.N / sp + 18, { sp }]];
    const tem = lf >= quando(LI, 1, .35, P_COM); vestir(TANQUE, { machado: tem }); mostra(...(tem ? [] : ['axe'])); acoes(lf, P_COM, CAMV, LI); foco(c, P_COM, lf, len, 5.6, 5.0); },
  // 7 desconforto: devolve o machado, puxa a roupa pesada que incomoda (gesto de ajeitar do jogo), olha a manga e bufa (v9: sem alongar, lia como sono)
  (lf, f, len, c) => { const LI = [['vira', 8, { ry: RY_AX }], PEGA, ['vira', 10, { ry: CAMV }], ['s_band_up', 54, { de: 20, sp: 2.2 }], ['olha', 30, { d: .7 }], ['s_band_up', 40, { de: 30, sp: 2.2 }], ['s_breath', null]];
    const solta = lf >= quando(LI, 1, .35, P_COM); vestir(TANQUE, { machado: !solta }); mostra(...(solta ? ['axe'] : [])); acoes(lf, P_COM, CAMV, LI); foco(c, P_COM, lf, len, 5.4, 5.0); },
  // 8 calor: tira o capacete (gesto do jogo para chapéu), que volta para a cômoda, e enxuga o suor
  (lf, f, len, c) => { const LI = [['vira', 16, { ry: RY_COM }], CAP_G, ['vira', 16, { ry: CAMV }], ['s_wipe', null]];
    const t = lf >= quando(LI, 1, .5, P_COM); vestir({ jaq: 'bombeiro', pecas: ['calB', 'colete', 'luvas', ...(t ? [] : ['capB'])], botas: true }); mostra('axe', ...(t ? ['capB'] : []));
    acoes(lf, P_COM, CAMV, LI); foco(c, P_COM, lf, len, 5.4, 5.0); },
  // 9 não remenda: na cômoda, com a caixa de costura, tenta costurar (Bob_IdleSewingCloth, em pé) e desiste olhando a manga (som de rasgo)
  (lf, f, len, c) => { vestir({ jaq: 'bombeiro', pecas: ['calB', 'colete', 'luvas'], botas: true }); mostra('capB', 'axe', 'cx', 'linha', 'tiras', 'pano');
    acoes(lf, P_COM, CAMV, [['vira', 16, { ry: RY_COM }], ['s_sewing', 104, { loop: true }], ['vira', 16, { ry: CAMV }], ['olha', 34, { d: .7 }], ['s_breath', null]]); foco(c, P_COM, lf, len, 5.6, 5.0); },
  // 10 CONJUNTO MILITAR: vai ao tapete e veste jaqueta, calça, colete balístico e botas (um gesto só, a fala é curta); volta à cômoda e põe o capacete
  (lf, f, len, c) => { const LI = [['vira', 18, { ry: dir(P_COM, P) }], ['anda', null, { p: P }], ['vira', 12, { ry: CAMV }], JAQ_G, ['vira', 12, { ry: dir(P, P_COM) }], ['anda', null, { p: P_COM }], ['vira', 8, { ry: RY_COM }], CAP_G, ['vira', 18, { ry: CAMV }]];
    const a = lf >= quando(LI, 3, .55, P_COM), h = lf >= quando(LI, 7, .5, P_COM);
    vestir({ jaq: a ? 'militar' : 'padrao', pecas: [...(a ? ['calM', 'bal'] : []), ...(h ? ['capM'] : [])], botas: a });
    mostra(...GUARD, ...(a ? [] : ['militar', 'calM', 'bal', 'botas']), ...(h ? [] : ['capM'])); acoes(lf, P_COM, RY_COM, LI); segue(c, lf, len); },
  // 11 MILITAR prós e contras: pega o machado, golpe quase normal (0,97), devolve; olha para os lados (visão)
  (lf, f, len, c) => { const LI = [['vira', 8, { ry: RY_AX }], PEGA, ['vira', 10, { ry: CAMV }], ['guarda', 6], ['golpe', MACH.N / .97 + 14, { sp: .97 }], ['guarda', 6], ['vira', 8, { ry: RY_AX }], PEGA, ['vira', 10, { ry: CAMV }], ['olha', 34, { d: .7 }], ['olha', 34, { d: -.7 }]];
    const tem = lf >= quando(LI, 1, .35, P_COM) && lf < quando(LI, 7, .35, P_COM); vestir(MILIT, { machado: tem }); mostra(...tira(GUARD, ...(tem ? ['axe'] : [])));
    acoes(lf, P_COM, CAMV, LI); foco(c, P_COM, lf, len, 5.6, 5.1); },
  // 12 COURO: vai ao tapete, veste jaqueta e calça de couro e anda leve pelo tapete (ida e volta)
  (lf, f, len, c) => { const LI = [['vira', 18, { ry: dir(P_COM, P) }], ['anda', null, { p: P }], ['vira', 12, { ry: CAMV }], JAQ_G, ['vira', 12, { ry: dir(P, A_TAP) }], ['anda', null, { p: A_TAP }], ['vira', 16, { ry: dir(A_TAP, P) }], ['anda', null, { p: P }], ['vira', 12, { ry: CAMV }], ['s_thumbsup', null]];
    const a = lf >= quando(LI, 3, .55, P_COM); vestir(a ? { jaq: null, pecas: ['couroJ', 'couroC'] } : {}); mostra(...GUARD, ...(a ? [] : ['couroJ', 'couroC']));
    acoes(lf, P_COM, RY_COM, LI); segue(c, lf, len, 6.0, 5.6); },
  // 13 FRIO: de camiseta tremendo; veste a Pele de Ovelha do tapete e para de tremer (a Acolchoada fica ao lado)
  (lf, f, len, c) => { const LI = [['s_shiver', null], JAQ_G, ['idle', 10], ['s_thumbsup', null]];
    const a = lf >= quando(LI, 1, .55, P); vestir(a ? { jaq: null, pecas: ['ovelhaJ', 'ovelhaC'] } : { jaq: null }); mostra(...GUARD, 'acolch', ...(a ? [] : ['ovelhaJ', 'ovelhaC']));
    acoes(lf, P, CAMV, LI); foco(c, K(2.9, 10.6), lf, len, 5.8, 5.3); },
  // 14 peso: Jaqueta de Bombeiro vestida, a mochila no tapete; põe a mochila nas costas (gesto do jogo para mochila = Looting_Mid) sem esforço
  (lf, f, len, c) => { const LI = [['olha', 34, { d: .7 }], ['vira', 12, { ry: -Math.PI / 4 }], ['s_lootmid', null], ['vira', 12, { ry: CAMV }], ['s_thumbsup', null]]; const m = lf >= quando(LI, 2, .55, P);
    vestir({ jaq: 'bombeiro' }, { mochila: m }); mostra(...GUARD, ...(m ? [] : ['mochila'])); acoes(lf, P, CAMV, LI); foco(c, P, lf, len, 5.8, 5.2); },
  // 15 Carga: conjunto todo + mochila; vai pelo tapete normal, volta devagar, vai e volta devagar, e para sem fôlego (termina onde começou)
  (lf, f, len, c) => { vestir(TANQUE, { mochila: true }); mostra('axe');
    const LI = [['vira', 10, { ry: dir(P, A_TAP) }], ['anda', null, { p: A_TAP }], ['vira', 14, { ry: dir(A_TAP, P) }], ['anda', null, { p: P, clip: 's_walkslow' }], ['vira', 14, { ry: dir(P, A_TAP) }], ['anda', null, { p: A_TAP, clip: 's_walkslow' }], ['vira', 14, { ry: dir(A_TAP, P) }], ['anda', null, { p: P, clip: 's_walkslow' }], ['vira', 10, { ry: CAMV }], ['s_breath', null]];
    acoes(lf, P, CAMV, LI); camOn(c, S.g.position.x - .3, S.g.position.z - .3, 6.4, SY); },
  // 16 Dessensibilização: o tanque à vontade — alonga sem incômodo e joinha (o mesmo alongamento da cena 7, agora tranquilo)
  (lf, f, len, c) => { vestir(TANQUE); mostra('axe'); acoes(lf, P, CAMV, [['idle', 4], ['s_stretch', null, { inteiro: true }], ['s_thumbsup', null]]); foco(c, P, lf, len, 5.8, 5.2); },
  // 17 fecho: o personagem de sempre; olha para os lados e encara a câmera (a comparação dos três conjuntos fica no quadro)
  (lf, f, len, c) => { vestir({}); mostra(...GUARD); acoes(lf, P, CAMV, [['idle', 10], ['olha', 34, { d: .7 }], ['olha', 34, { d: -.7 }], ['s_thumbsup', null]]); foco(c, P, lf, len, 6.0, 7.0); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(f); semZumbi(); SOLTA(); fn(lf, f, len, c); }));
