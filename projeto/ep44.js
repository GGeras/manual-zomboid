// EP 44 — Roupa — cenas 3D (rascunho v3, 12/12/2026: sem zumbi — Bruno: "não tem necessidade, ainda mais dentro da casa"; mais ação do personagem e objetos do catálogo). Lugar: casaDentro() (nicho "Interior da casa"), o QUARTO (i 0..5, j 8..12).
// v3 (Bruno 12/12): nada na cama (o desenho do colchão cortava as peças); cada conjunto aparece aberto no TAPETE (malha de chão do jogo, tamanho real)
// e os capacetes/coletes/luvas na cômoda; sem giro de 360°; Machado de Bombeiro (pegada do jogo, s_attack2h) no lugar do taco.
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
const J = [3.6, 10.7, -Math.PI / 4], C2 = [4.1, 11.15, Math.PI / 4];
const lay = (nome, k, [x, z, ry], y) => chao(nome, peca(k), x, z, ry, y);
lay('bombeiro', 'chao_jacket_fireman', J); lay('calB', 'chao_trousers_fireman', C2, .035);
lay('militar', 'chao_jacket_camogreen', J); lay('bal', 'chao_bulletvest', [4.05, 11.05, -Math.PI / 4], .06);
chao('botas', peca('chao_boots_army'), 4.7, 10.95, .8, .03);
lay('couroJ', 'chao_jacket_leather', J); lay('couroC', 'chao_trousers_leather', C2, .035);
lay('ovelhaJ', 'chao_jacket_sheepskin', J); lay('ovelhaC', 'chao_trousers_sheepskin', C2, .035);
chao('acolch', peca('chao_jacket_padded'), 2.45, 10.95, -Math.PI / 4);
// cômoda (i 5, j 8): colete de receptor, luvas de hóquei e os capacetes (malha estática do jogo, a mesma da cabeça)
sobre('colete', COMODA, peca('chao_catchervest'), 4.75, 7.98, 0, .01);
sobre('luvas', COMODA, peca('chao_icehockeygloves'), 5.25, 8.05, .6, .01);
// mochila do personagem (Mochila Grande de Trilha, malha do jogo) no chão do tapete, cena do peso
{ const m = PZ.propMesh('bag_bighiking', 'bighikingbaggreen'); m.scale.multiplyScalar(.9); chao('mochila', m, 2.55, 10.85, .9, 0); }
// criado-mudo (i 1, j 8): costura — caixa de costura, tiras de couro, pano e linha (malhas do jogo)
const FIXOS = [];
window.__TILES.push((async () => { try {
  for (const c of ['Container', 'Material', 'Tool']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = n => PZ.itemModel(n);
  const no = (me, x, z, ry) => { const g = solto(KC, me, x, CRIADO.userData.h, z, { ry, deita: true, frente: [1, 8] }); FIXOS.push(g); return g; };
  no(it('sewingbox'), .95, 7.95, .4); no(it('leatherstripsbundle'), 1.25, 8.12, 1.1); no(it('rippedsheetsbundle'), .78, 8.2, -.5); no(it('thread'), 1.18, 7.85, .3);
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
  bal: PZ.vestir(S, 'bal', 'M_bulletvest', 'vest_bulletcamogreen', { folga: [1.06, 1.1] }),
  capB: PZ.attach(S, 'Bip01_Head', PZ.propMesh('firemanhat', 'firemanhat')),
  capM: PZ.attach(S, 'Bip01_Head', PZ.propMesh('armyhelmet', 'armyhelmet'))
};
// Machado de Bombeiro no osso da arma (como no EP22): as animações 2H do jogo levam as duas mãos ao cabo
const AXE = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_axe', 'fireaxe'));
const MACH = machadoNaMao(S, AXE);
S.g.traverse(o => { o.renderOrder = 2; });
// capacetes e machado fora do corpo: cópia da malha na MESMA escala de quando estão na cabeça/mão
const copia = (src, me) => { src.updateWorldMatrix(true, false); me.scale.setScalar(Math.abs(src.getWorldScale(new THREE.Vector3()).y)); return me; };
window.__TILES.push((async () => { PZ.sync(S);
  const hB = copia(V.capB, PZ.propMesh('firemanhat', 'firemanhat')), hM = copia(V.capM, PZ.propMesh('armyhelmet', 'armyhelmet'));
  OBJ.capB = solto(KC, hB, 4.95, COMODA.userData.h + .005, 8.2, { ry: .5, frente: [5, 8] }); OBJ.capM = solto(KC, hM, 4.95, COMODA.userData.h + .005, 8.2, { ry: .5, frente: [5, 8] });
  const ax = new THREE.Group(), am = copia(AXE, PZ.propMesh('w_axe', 'fireaxe')); am.rotation.z = Math.PI / 2; ax.add(am); OBJ.axe = clareia(solto(KC, ax, 2.65, .045, 10.95, { ry: 1.1 }));
})());
// veste({ jaq: 'padrao' | 'bombeiro' | 'militar' | null, pecas: [...], botas, mochila, machado })
const veste = (o = {}) => { const jaq = o.jaq === undefined ? 'padrao' : o.jaq;
  JAQ.visible = !!jaq; if (jaq) JAQ.material.map = jaq === 'padrao' ? JAQ_PADRAO : T_JAQ[jaq];
  JAQ.material.color.set(jaq === 'padrao' ? '#ffffff' : '#ffffff');
  const fecha = jaq || (o.pecas || []).some(p => p === 'couroJ' || p === 'ovelhaJ');   // braço coberto: a pele some por baixo da manga
  BODY.material.map = o.botas ? (fecha ? B_BOTAS : B_BOTAS_SEMJAQ) : (fecha ? BODY_PADRAO : B_SEMJAQ);
  Object.entries(V).forEach(([n, m]) => m.visible = (o.pecas || []).includes(n));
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
const RY_CHAO = CAMV;                        // de frente para o tapete (as peças ficam entre ele e a câmera)
const P_COM = K(5.05, 8.95), RY_COM = Math.PI;          // na frente da cômoda, virado para ela (−z)
const P_CRI = K(1.05, 8.95), RY_CRI = Math.PI;          // na frente do criado-mudo (costura)
const ENTRA = K(4.6, 11.6);                             // vem do vão da porta do quarto
const IDA = [[K(1.5, 11.6).x, K(1.5, 11.6).z], [K(4.6, 11.6).x, K(4.6, 11.6).z]];
const SY = .64;
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: CAMV }, o, { clip: [name, lf, o.loop !== false, o.up, o.mix] })); PZ.apoiar(S, 0); };
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const L = n => PZ.clipLen(n) - 1;
const foco = (c, p, lf, len, h0 = 6.4, h1 = 5.8, dx = 0, dz = 0) => camOn(c, p.x + dx, p.z + dz, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);
// câmera que acompanha o personagem (cenas em que ele anda do tapete à cômoda): centro = o próprio corpo, sem tremer (raiz do clipe)
const segue = (c, lf, len, h0 = 6.2, h1 = 5.6) => camOn(c, S.g.position.x, S.g.position.z, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);
// ---------- roteiro de ações: [[ação, duração em quadros, opções], ...] tocadas em sequência no mesmo lugar ----------
// ação = clipe do jogo (gesto inteiro) | 'idle' | 'vira' (gira para o ry pedido, com passos curtos) | 'anda' (até o ponto 'p')
// cada ação devolve onde o personagem está; 'em' marca o quadro de um evento (troca de roupa) para a cena
function acoes(lf, p0, ry0, lista) { let t = 0, p = p0, ry = ry0;
  for (const [a, d0, o = {}] of lista) { const d = d0 ?? L(a) / (o.sp || 1), u = lf - t;
    if (a === 'anda') { const q = o.p, Ld = Math.hypot(q.x - p.x, q.z - p.z), dd = Ld / (VEL[o.clip || 's_walk'] || VEL.s_walk) * 30;
      if (lf < t + dd) { const r = rota([[p.x, p.z], [q.x, q.z]], u / 30, VEL[o.clip || 's_walk'] || VEL.s_walk); clip(o.clip || 's_walk', lf, { x: r.x, z: r.z, ry: r.ry }); return; }
      ry = Math.atan2(q.x - p.x, q.z - p.z); p = q; t += dd; continue; }
    if (lf < t + d) {
      if (a === 'idle') clip('s_idle', lf, { x: p.x, z: p.z, ry });
      else if (a === 'vira') { const r1 = o.ry, k = sm(u / d), r = ry + (r1 - ry) * k, v = Math.abs(r1 - ry) / d * 30; clip('s_idle', lf, { x: p.x, z: p.z, ry: r, mix: ['s_walkslow', lf * .9, true, clamp(v * 1.2) * .7 * Math.sin(Math.PI * k), 0] }); }
      else if (a === 'golpe') { pose(S, { x: p.x, z: p.z, ry, clip: MACH.ciclo(u * (o.sp || 1)) }); PZ.apoiar(S, 0); }
      else if (a === 'guarda') { pose(S, { x: p.x, z: p.z, ry, clip: MACH.ciclo(-1) }); PZ.apoiar(S, 0); }
      else { const F = o.inteiro ? 0 : 6, w = F ? sm(Math.min(u / F, (d - u) / F)) : 1; if (o.inteiro) clip(a, u * (o.sp || 1), { x: p.x, z: p.z, ry, loop: false }); else clip('s_idle', lf, { x: p.x, z: p.z, ry, mix: [a, u * (o.sp || 1), !!o.loop, w, 0] }); }
      return; }
    t += d; if (a === 'vira') ry = o.ry; }
  clip('s_idle', lf, { x: p.x, z: p.z, ry }); }
// quadro em que a k-ésima ação chega à fração f (para trocar a roupa no meio do gesto de pegar)
const quando = (lista, k, f = .55, p0 = null) => { let t = 0, p = p0;
  for (let i = 0; i < lista.length; i++) { const [a, d0, o = {}] = lista[i];
    let d = d0 ?? L(a) / (o.sp || 1); if (a === 'anda') { d = Math.hypot(o.p.x - p.x, o.p.z - p.z) / (VEL[o.clip || 's_walk'] || VEL.s_walk) * 30; p = o.p; }
    if (i === k) return t + d * f; t += d; } return 1e9; };
const SOLTA = () => { MACH.solta(); S.posClip = null; };
// golpe e guarda são o clipe INTEIRO do jogo (s_attack2h): o osso da arma (Prop1) leva o machado junto das duas mãos; nada misturado por cima
const comMachado = () => { MACH.solta(); S.posClip = null; };
const semZumbi = () => Z.forEach(z => { z.g.visible = false; });
const BOMB_C = { jaq: 'bombeiro', pecas: ['calB', 'capB'] };
const TANQUE = { jaq: 'bombeiro', pecas: ['calB', 'capB', 'colete', 'luvas'], botas: true };
const MILIT = { jaq: 'militar', pecas: ['bal', 'capM'], botas: true };
const vestir = (o, extra = {}) => veste(Object.assign({}, o, extra));

const TOMADAS = [
  // 0 gancho: só o Colete de Receptor (braço de fora); olha o braço e segura o braço (dor do jogo): o colete não cobre ali
  (lf, f, len, c) => { vestir({ jaq: null, pecas: ['colete'] }); mostra();
    acoes(lf, P, CAMV, [['idle', 10], ['s_lookleft', 30], ['s_painarm', null]]); foco(c, P, lf, len, 5.6, 4.9, 0, -.1); },
  // 1 defesa = chance: entra no quarto pelo vão da porta, para no tapete e olha a roupa do corpo
  (lf, f, len, c) => { vestir({}); mostra(); acoes(lf, ENTRA, CAMV, [['anda', null, { p: P }], ['vira', 14, { ry: CAMV }], ['s_lookright', 36], ['s_lookleft', 36], ['s_breath', null]]); foco(c, K(3.5, 10.7), lf, len, 6.6, 6.0); },
  // 2 cada peça só onde cobre: o conjunto de bombeiro aberto no tapete; ele se abaixa e confere a jaqueta, depois olha a cômoda (capacete)
  (lf, f, len, c) => { vestir({}); mostra('bombeiro', 'calB', 'capB');
    acoes(lf, P, CAMV, [['idle', 20], ['s_lootlow', null], ['idle', 30], ['vira', 18, { ry: CAMV - 1.2 }], ['s_lookleft', 34], ['vira', 16, { ry: CAMV }]]); foco(c, K(3.3, 10.8), lf, len, 6.4, 6.0); },
  // 3 CONJUNTO BOMBEIRO: pega jaqueta e calça no tapete (veste), vai à cômoda e põe o capacete; joinha
  (lf, f, len, c) => { const LI = [['idle', 4], ['s_lootlow', null], ['vira', 12, { ry: CAMV - .6 }], ['anda', null, { p: P_COM }], ['vira', 8, { ry: RY_COM }], ['s_loothigh', null], ['vira', 14, { ry: CAMV }], ['s_thumbsup', null]];
    const a = lf >= quando(LI, 1, .55, P), b = lf >= quando(LI, 5, .55, P); vestir({ jaq: a ? 'bombeiro' : 'padrao', pecas: [...(a ? ['calB'] : []), ...(b ? ['capB'] : [])] });
    mostra(...(a ? [] : ['bombeiro', 'calB']), ...(b ? [] : ['capB'])); acoes(lf, P, CAMV, LI); segue(c, lf, len); },
  // 4 O PREÇO: olha para os lados (visão −25%), pega o machado do chão e golpeia; enxuga o suor (desconforto)
  (lf, f, len, c) => { const LI = [['s_lookleft', 28], ['s_lookright', 28], ['vira', 12, { ry: CAMV - 1.4 }], ['s_lootlow', null], ['vira', 12, { ry: CAMV - .3 }], ['guarda', 8], ['golpe', MACH.N / .9 + 14, { sp: .9 }], ['guarda', 12]];
    const tem = lf >= quando(LI, 3, .55); vestir(BOMB_C, { machado: tem }); mostra(...(tem ? [] : ['axe']));
    acoes(lf, P, CAMV, LI); const g0 = quando(LI, 5, 0); comMachado(tem && lf >= g0, lf < quando(LI, 6, 0) ? 0 : (lf - quando(LI, 6, 0)) * .9);
    foco(c, P, lf, len, 5.8, 5.2); },
  // 5 TANQUE: na cômoda, veste o Colete de Receptor e depois as Luvas de Hóquei; joinha
  (lf, f, len, c) => { const LI = [['anda', null, { p: P_COM }], ['vira', 8, { ry: RY_COM }], ['s_lootmid', null], ['s_lootmid', null], ['vira', 14, { ry: CAMV }], ['s_thumbsup', null]];
    const a = lf >= quando(LI, 2, .55, P), b = lf >= quando(LI, 3, .55, P); vestir({ jaq: 'bombeiro', pecas: ['calB', 'capB', ...(a ? ['colete'] : []), ...(b ? ['luvas'] : [])], botas: true });
    mostra(...(a ? [] : ['colete']), ...(b ? [] : ['luvas'])); SOLTA(); acoes(lf, P, CAMV, LI); segue(c, lf, len, 5.8, 5.3); },
  // 6 golpe −30%: o tanque golpeia com o Machado de Bombeiro BEM mais devagar (0,7), duas vezes
  (lf, f, len, c) => { vestir(TANQUE, { machado: true }); mostra(); const sp = .7, d = MACH.N / sp, LI = [['guarda', 10], ['golpe', d + 18, { sp }], ['golpe', d + 18, { sp }]];
    acoes(lf, P_COM, CAMV, LI); const u = lf - 10, g = u < 0 ? 0 : (u % (d + 18)) * sp; comMachado(true, g); foco(c, P_COM, lf, len, 5.6, 5.0); },
  // 7 desconforto: tenta se alongar dentro da roupa pesada e bufa
  (lf, f, len, c) => { vestir(TANQUE); mostra(); SOLTA(); acoes(lf, P_COM, CAMV, [['idle', 8], ['s_stretch', null, { inteiro: true }], ['s_breath', null]]); foco(c, P_COM, lf, len, 5.4, 5.0); },
  // 8 calor: tira o capacete (tirar camadas), que volta para a cômoda, e enxuga o suor
  (lf, f, len, c) => { const LI = [['vira', 8, { ry: RY_COM }], ['s_loothigh', null], ['vira', 10, { ry: CAMV }], ['s_wipe', null]];
    const tira = lf >= quando(LI, 1, .5); vestir({ jaq: 'bombeiro', pecas: ['calB', 'colete', 'luvas', ...(tira ? [] : ['capB'])], botas: true }); mostra(...(tira ? ['capB'] : []));
    SOLTA(); acoes(lf, P_COM, CAMV, LI); foco(c, P_COM, lf, len, 5.4, 5.0); },
  // 9 não remenda: vai à caixa de costura no criado-mudo, tenta costurar (gesto do jogo) e desiste olhando a manga (som de rasgo)
  (lf, f, len, c) => { vestir({ jaq: 'bombeiro', pecas: ['calB', 'colete', 'luvas'], botas: true }); mostra('capB'); SOLTA();
    acoes(lf, P_COM, CAMV, [['anda', null, { p: P_CRI }], ['vira', 10, { ry: RY_CRI }], ['s_making', 76, { loop: true }], ['vira', 12, { ry: CAMV }], ['s_lookleft', 34]]); segue(c, lf, len, 6.0, 5.4); },
  // 10 CONJUNTO MILITAR: no tapete pega jaqueta, colete balístico e botas (um gesto só, a fala é curta); na cômoda põe o capacete
  (lf, f, len, c) => { const LI = [['idle', 4], ['s_lootlow', null], ['vira', 12, { ry: CAMV - .6 }], ['anda', null, { p: P_COM }], ['vira', 8, { ry: RY_COM }], ['s_loothigh', null], ['vira', 14, { ry: CAMV }]];
    const a = lf >= quando(LI, 1, .55, P), b = a, h = lf >= quando(LI, 5, .55, P);
    vestir({ jaq: a ? 'militar' : 'padrao', pecas: [...(a ? ['bal'] : []), ...(h ? ['capM'] : [])], botas: b });
    mostra(...(a ? [] : ['militar', 'bal']), ...(b ? [] : ['botas']), ...(h ? [] : ['capM'])); SOLTA(); acoes(lf, P, CAMV, LI); segue(c, lf, len); },
  // 11 MILITAR prós e contras: golpe quase normal (0,97), depois olha para os lados (visão) e mexe os ombros (desconforto)
  (lf, f, len, c) => { const d = MACH.N / .97, LI = [['guarda', 8], ['golpe', d + 14, { sp: .97 }], ['guarda', 6], ['s_lookleft', 34], ['s_lookright', 34], ['s_stretch', null]];
    const gl = quando(LI, 2, 1); vestir(MILIT, { machado: lf < gl }); mostra(...(lf < gl ? [] : ['axe'])); acoes(lf, P_COM, CAMV, LI);
    comMachado(lf < gl, lf < 8 ? 0 : (lf - 8) * .97); foco(c, P_COM, lf, len, 5.6, 5.1); },
  // 12 COURO: no tapete veste jaqueta e calça de couro; anda agachado, leve (s_sneak), e volta
  (lf, f, len, c) => { const LI = [['idle', 6], ['s_lootlow', null], ['vira', 12, { ry: CAMV - 1.57 }], ['anda', null, { p: K(1.9, 10.4), clip: 's_sneak' }], ['vira', 14, { ry: CAMV }], ['s_thumbsup', null]];
    const a = lf >= quando(LI, 1, .55, P); vestir(a ? { jaq: null, pecas: ['couroJ', 'couroC'] } : {}); mostra(...(a ? [] : ['couroJ', 'couroC'])); SOLTA();
    acoes(lf, P, CAMV, LI); segue(c, lf, len, 6.0, 5.6); },
  // 13 FRIO: de camiseta tremendo; veste a Pele de Ovelha do tapete e para de tremer (a Acolchoada fica ao lado)
  (lf, f, len, c) => { const LI = [['s_shiver', null], ['s_lootlow', null], ['idle', 10], ['s_thumbsup', null]];
    const a = lf >= quando(LI, 1, .55); vestir(a ? { jaq: null, pecas: ['ovelhaJ', 'ovelhaC'] } : { jaq: null }); mostra('acolch', ...(a ? [] : ['ovelhaJ', 'ovelhaC'])); SOLTA();
    acoes(lf, P, CAMV, LI); foco(c, K(2.9, 10.6), lf, len, 5.8, 5.3); },
  // 14 peso: Jaqueta de Bombeiro vestida, a mochila no chão; põe a mochila nas costas sem esforço (vestida pesa pouco)
  (lf, f, len, c) => { const LI = [['s_lookleft', 34], ['vira', 12, { ry: CAMV - 1.4 }], ['s_lootlow', null], ['vira', 12, { ry: CAMV }], ['s_thumbsup', null]]; const m = lf >= quando(LI, 2, .55);
    vestir({ jaq: 'bombeiro' }, { mochila: m }); mostra(...(m ? [] : ['mochila'])); SOLTA(); acoes(lf, P, CAMV, LI); foco(c, P, lf, len, 5.8, 5.2); },
  // 15 Carga: conjunto todo + mochila; anda normal, depois devagar, e para sem fôlego
  (lf, f, len, c) => { vestir(TANQUE, { mochila: true }); mostra(); SOLTA();
    const pare = len - 70; if (lf < pare) vaiVolta(lf); else { const q = naFaixa(pare); acoes(lf - pare, q, q.ry, [['vira', 12, { ry: CAMV }], ['s_breath', null]]); }
    camOn(c, S.g.position.x - .3, S.g.position.z - .3, 6.4, SY); },
  // 16 Dessensibilização: o tanque à vontade — alonga sem incômodo e joinha (o mesmo alongamento da cena 7, agora tranquilo)
  (lf, f, len, c) => { vestir(TANQUE); mostra(); SOLTA(); acoes(lf, P, CAMV, [['idle', 4], ['s_stretch', null, { inteiro: true }], ['s_thumbsup', null]]); foco(c, P, lf, len, 5.8, 5.2); },
  // 17 fecho: o personagem de sempre; olha para os lados e encara a câmera (a comparação dos três conjuntos fica no quadro)
  (lf, f, len, c) => { vestir({}); mostra(); SOLTA(); acoes(lf, P, CAMV, [['idle', 10], ['s_lookleft', 34], ['s_lookright', 34], ['s_thumbsup', null]]); foco(c, P, lf, len, 6.0, 7.0); }
];
// vai e volta na faixa livre do quarto: 40 quadros andando normal, depois devagar (posição contínua)
function naFaixa(lf) { const Lr = Math.hypot(IDA[1][0] - IDA[0][0], IDA[1][1] - IDA[0][1]), d = Math.min(lf, 40) / 30 * VEL.s_walk + Math.max(0, lf - 40) / 30 * VEL.s_walkslow;
  const n = Math.floor(d / Lr), r = d - n * Lr; const q = rota(n % 2 ? [IDA[1], IDA[0]] : IDA, r, 1); return { x: q.x, z: q.z, ry: q.ry }; }
function vaiVolta(lf) { const q = naFaixa(lf); clip(lf < 40 ? 's_walk' : 's_walkslow', lf, { x: q.x, z: q.z, ry: q.ry }); }
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(f); semZumbi(); S.posClip = null; fn(lf, f, len, c); }));
