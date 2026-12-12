// EP 44 — Roupa — cenas 3D (rascunho v2, 12/12/2026: sem zumbi — Bruno: "não tem necessidade, ainda mais dentro da casa"; mais ação do personagem e objetos do catálogo). Lugar: casaDentro() (nicho "Interior da casa"), o QUARTO (i 0..5, j 8..12).
// Roupas = malhas e texturas originais do jogo: vestidas com pele (PZ.vestir / troca da textura da jaqueta do jogo, que é a mesma malha
// Bob_Jacket da Jaqueta de Bombeiro e da Militar); dobradas na cama e na cômoda = malha de chão do jogo (WorldStaticModel *_Ground).
// Botas Militares = textura do corpo (no jogo não têm malha). Personagem pega a peça (gesto do jogo) e só então ela aparece no corpo e some do móvel.
import { THREE, PZ, pose, S, Z, light, scene, U } from './engine.js';   // Z só para esconder os zumbis do motor
import { run } from './ep3d.js';
import { casaDentro, solto, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
import MODELOS from './assets/pz/models.js';
const { clamp, lerp, easeOut } = U;

window.EP.abertura = aberturaZumbi;
const CASA = casaDentro(-60, 80, { preparado: false }), KC = CASA.C, K = KC.at;
S.g.traverse(o => { o.renderOrder = 2; });

// ---------- móveis do quarto (os do próprio lugar) ----------
const movel = (tile, jmin) => KC.G.children.find(m => m.userData.tile === tile && m.position.z >= jmin && m.userData.h);
const CAMA = movel('furniture_bedding_01_26', 8), COMODA = movel('furniture_storage_01_13', 8), CRIADO = movel('furniture_storage_01_48', 8);
const OBJ = window.__OBJ44 = {};
// v2 (Bruno: "elementos no chão e na cama atravessando"): tudo deitado (maior face para baixo) e desenhado NA FRENTE do sprite do móvel
// (frente = centro do móvel, como a mesa do EP43). dy = colchão desenhado acima da caixa (medido no navegador)
const sobre = (nome, mv, me, x, z, ry, dy = 0, fr = null) => { const g = solto(KC, me, x, (mv ? mv.userData.h : .05) + dy, z, { ry, deita: true, frente: fr || [Math.round(x), Math.round(z)] }); OBJ[nome] = g; return g; };
const chao = (nome, me, x, z, ry, y = .05) => { const g = solto(KC, me, x, y, z, { ry, deita: true }); OBJ[nome] = g; return g; };
const peca = k => PZ.propMesh(k, k);
const NA_CAMA = [2, 8.5];
// cama (colchão desenhado em x 1,7..2,5): duas colunas × duas linhas (medido no navegador 12/12) de peças dobradas, a cabeceira (travesseiro) livre
sobre('bombeiro', CAMA, peca('chao_jacket_fireman'), 2.3, 8.45, Math.PI / 2, .09, NA_CAMA);
sobre('couroJ', CAMA, peca('chao_jacket_leather'), 1.95, 8.45, Math.PI / 2, .09, NA_CAMA);
sobre('couroC', CAMA, peca('chao_trousers_leather'), 1.95, 8.95, 0, .09, NA_CAMA);
sobre('militar', CAMA, peca('chao_jacket_camogreen'), 2.3, 8.95, Math.PI / 2, .09, NA_CAMA);
// pé da cama, no chão (tábuas): pilha de frio (pele de ovelha) e a acolchoada; botas encostadas
chao('ovelhaJ', peca('chao_jacket_sheepskin'), 1.6, 10.05, .15);
chao('ovelhaC', peca('chao_trousers_sheepskin'), 2.15, 10.1, -.1);
chao('acolch', peca('chao_jacket_padded'), 1.0, 10.2, -.35);
chao('botas', peca('chao_boots_army'), .6, 10.75, .5, .03);
// cômoda (i 5, j 8): colete de receptor e luvas de hóquei
sobre('colete', COMODA, peca('chao_catchervest'), 4.85, 8.0, 0);
sobre('luvas', COMODA, peca('chao_icehockeygloves'), 5.25, 8.05, .6);
// criado-mudo (i 1, j 8): costura (cena do remendo) — caixa de costura, tiras de couro, pano e linha (malhas do jogo, lotes)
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
  ovelhaC: PZ.vestir(S, 'ovelhaC', 'M_suittrousers', 'suittrousersmesh_sheepskin')
};
// veste({ jaq: 'padrao' | 'bombeiro' | 'militar' | null, pecas: [...], botas, mochila, taco })
const veste = (o = {}) => { const jaq = o.jaq === undefined ? 'padrao' : o.jaq;
  JAQ.visible = !!jaq; if (jaq) JAQ.material.map = jaq === 'padrao' ? JAQ_PADRAO : T_JAQ[jaq];
  JAQ.material.color.set(jaq === 'padrao' ? '#ffffff' : '#ffffff');
  const fecha = jaq || (o.pecas || []).some(p => p === 'couroJ' || p === 'ovelhaJ');   // braço coberto: a pele some por baixo da manga
  BODY.material.map = o.botas ? (fecha ? B_BOTAS : B_BOTAS_SEMJAQ) : (fecha ? BODY_PADRAO : B_SEMJAQ);
  Object.entries(V).forEach(([n, m]) => m.visible = (o.pecas || []).includes(n));
  if (PACK) PACK.visible = !!o.mochila; S.bat.visible = !!o.taco; if (S.hammer) S.hammer.visible = false; };
// cor da jaqueta padrão do SOBREVIVENTE (tinta verde) vem da textura montada: a troca de map já leva a cor certa
const noMovel = (...vis) => Object.entries(OBJ).forEach(([n, g]) => g.visible = !vis.length || !vis.includes(n));   // esconde as peças que estão no corpo

// ---------- luz: a mesma da casa nos episódios do arco (fim de tarde), constante no vídeo inteiro ----------
const gl0 = document.getElementById('gl');
{ const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(ellipse 70% 52% at 50% 56%, rgba(255,255,255,1) 0%, rgba(226,226,234,1) 62%, rgba(150,152,168,1) 100%)'; gl0.parentNode.insertBefore(d, gl0.nextSibling); }
const dentro = () => { clima('', 0); clarao(0); light('dawn'); KC.show();
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 1.75; o.color.set('#b4bccd'); o.groundColor.set('#2c2a28'); } if (o.isDirectionalLight) { o.intensity = 2.9; o.color.set('#ffb070'); } });
  tileLuz('#d2d4dc'); };

// ---------- pontos (ladrilhos do quarto) ----------
const CAMV = Math.PI / 4;                    // de frente para a câmera (+x +z)
const P = K(3.4, 10.4);                      // meio do quarto, no tapete
const P_CAMA = K(2.95, 8.85), RY_CAMA = -Math.PI / 2;   // ao lado da cama, virado para ela (−x)
const P_COM = K(5.05, 8.95), RY_COM = Math.PI;          // na frente da cômoda, virado para ela (−z)
const P_PE = K(1.9, 10.75), RY_PE = Math.PI;            // pé da cama, de frente para a pilha do chão (−z)
const P_CRI = K(1.05, 8.95), RY_CRI = Math.PI;          // na frente do criado-mudo (costura)
const ENTRA = K(4.6, 11.6);                             // vem do vão da porta do quarto
const IDA = [[K(1.5, 11.2).x, K(1.5, 11.2).z], [K(4.6, 11.2).x, K(4.6, 11.2).z]];
const SY = .64;
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: CAMV }, o, { clip: [name, lf, o.loop !== false, o.up, o.mix] })); PZ.apoiar(S, 0); };
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const L = n => PZ.clipLen(n) - 1;
// câmera: aproxima ou afasta devagar durante o take (prende o olho sem tremer)
const foco = (c, p, lf, len, h0 = 6.4, h1 = 5.8) => camOn(c, p.x, p.z, lerp(h0, h1, sm(lf / Math.max(len, 1))), SY);
// gesto do jogo uma vez (mistura de 7 quadros) sobre o s_idle; devolve true enquanto toca
const gesto = (p, lf, nome, ini, ry = CAMV, sp = 1) => { const d = L(nome) / sp, t = lf - ini, F = 7;
  if (t < 0 || t >= d) { clip('s_idle', lf, { x: p.x, z: p.z, ry }); return false; }
  const w = sm(Math.min(t / F, (d - t) / F)); clip('s_idle', lf, { x: p.x, z: p.z, ry, mix: [nome, t * sp, false, w, 0] }); return true; };
// sequência de gestos [[nome, ini], ...] no mesmo lugar
const gestos = (p, lf, lista, ry = CAMV) => { for (const [n, a, sp] of lista) if (lf >= a && lf < a + L(n) / (sp || 1)) return gesto(p, lf, n, a, ry, sp || 1); clip('s_idle', lf, { x: p.x, z: p.z, ry }); };
// giro de 360° no próprio eixo mostrando a roupa (passos curtos do jogo enquanto vira), como no EP43
const giro = (p, lf, ini, dur = 70) => { const t = clamp((lf - ini) / dur), a = 2 * Math.PI * sm(t), v = Math.abs(sm(clamp((lf + 1 - ini) / dur)) - sm(clamp((lf - 1 - ini) / dur))) * Math.PI / 2 * dur / 30;
  clip('s_idle', lf, { x: p.x, z: p.z, ry: CAMV + a, mix: t > 0 && t < 1 ? ['s_walkslow', lf * .9, true, clamp(v * 9) * .85, 0] : undefined }); };
// pega no móvel: vira para ele, gesto do jogo, volta de frente; devolve o quadro em que a peça passa para o corpo (meio do gesto)
const pega = (p, lf, ry, nome = 's_lootmid', ini = 6) => { const d = L(nome), meio = ini + d * .55, volta = ini + d + 2;
  if (lf < volta) gesto(p, lf, nome, ini, ry); else clip('s_idle', lf, { x: p.x, z: p.z, ry: ry + (CAMV - ry) * sm((lf - volta) / 14) });
  return { meio, fim: volta + 14 }; };
// anda de a até b e depois fica (vira para a câmera)
const vaiAte = (a, b, lf, nome = 's_walk') => { const q = rota([[a.x, a.z], [b.x, b.z]], lf / 30, VEL[nome] || VEL.s_walk);
  if (!q.fim) { clip(nome, lf, { x: q.x, z: q.z, ry: q.ry }); return -1; } const tf = Math.hypot(b.x - a.x, b.z - a.z) / (VEL[nome] || VEL.s_walk) * 30; clip('s_idle', lf, { x: b.x, z: b.z, ry: q.ry + (CAMV - q.ry) * sm((lf - tf) / 12) }); return lf - tf; };
// vai e volta na faixa livre do quarto: 40 quadros andando normal, depois devagar (posição contínua: soma a distância de cada trecho)
const naFaixa = lf => { const Lr = Math.hypot(IDA[1][0] - IDA[0][0], IDA[1][1] - IDA[0][1]), d = Math.min(lf, 40) / 30 * VEL.s_walk + Math.max(0, lf - 40) / 30 * VEL.s_walkslow;
  const n = Math.floor(d / Lr), r = d - n * Lr; return rota(n % 2 ? [IDA[1], IDA[0]] : IDA, r, 1); };
const vaiVolta = lf => { const q = naFaixa(lf); clip(lf < 40 ? 's_walk' : 's_walkslow', lf, { x: q.x, z: q.z, ry: q.ry }); };
const semZumbi = () => Z.forEach(z => { z.g.visible = false; });
const TANQUE = { jaq: 'bombeiro', pecas: ['colete', 'luvas'], botas: true };
const NO_CORPO_TANQUE = ['bombeiro', 'colete', 'luvas', 'botas'];
// golpe no ar com o taco (sp < 1 = mais lento), duas vezes
const golpes = (p, lf, sp, ini = 14, ry = CAMV - .5) => { const d = L('s_attackbat') / sp;
  for (const a of [ini, ini + d + 16]) if (lf >= a && lf < a + d) return clip('s_attackbat', (lf - a) * sp, { x: p.x, z: p.z, ry, loop: false });
  clip('s_idlebat', lf, { x: p.x, z: p.z, ry }); };

const TOMADAS = [
  // 0 gancho: só o Colete de Receptor (sem jaqueta, braço de fora); gira mostrando que o braço fica de fora, olha o braço
  (lf, f, len, c) => { veste({ jaq: null, pecas: ['colete'] }); noMovel('colete');
    if (lf < 76) giro(P, lf, 4, 70); else gestos(P, lf, [['s_lookright', 78]]); foco(c, P, lf, len, 6.0, 5.2); },
  // 1 defesa = chance: entra no quarto e para no meio; olha a roupa
  (lf, f, len, c) => { veste(); noMovel(); const t = vaiAte(ENTRA, P, lf); if (t >= 0) gestos(P, t, [['s_lookleft', 16], ['s_lookright', 70]]); foco(c, K(3.6, 10.7), lf, len, 6.6, 6.0); },
  // 2 cada peça só onde cobre (a aba Proteção ocupa o alto): gira devagar mostrando jaqueta e calça
  (lf, f, len, c) => { veste(); noMovel(); giro(P, lf, 20, 110); foco(c, P, lf, len, 6.2, 6.2); },
  // 3 pega a Jaqueta de Bombeiro na cama, veste, mostra
  (lf, f, len, c) => { const g = pega(P_CAMA, lf, RY_CAMA); const ok = lf >= g.meio;
    if (lf >= g.fim) giro(P_CAMA, lf, g.fim + 4, 64); veste({ jaq: ok ? 'bombeiro' : 'padrao' }); noMovel(...(ok ? ['bombeiro'] : [])); foco(c, K(2.9, 9.4), lf, len, 5.8, 5.2); },
  // 4 pega o Colete de Receptor na cômoda; joinha (tronco no máximo)
  (lf, f, len, c) => { const g = pega(P_COM, lf, RY_COM); const ok = lf >= g.meio; if (lf >= g.fim) gestos(P_COM, lf, [['s_thumbsup', g.fim + 2]]);
    veste({ jaq: 'bombeiro', pecas: ok ? ['colete'] : [] }); noMovel('bombeiro', ...(ok ? ['colete'] : [])); foco(c, K(4.6, 9.4), lf, len, 5.8, 5.2); },
  // 5 pega as Luvas de Hóquei no Gelo; gira mostrando o conjunto
  (lf, f, len, c) => { const g = pega(P_COM, lf, RY_COM); const ok = lf >= g.meio; if (lf >= g.fim) giro(P_COM, lf, g.fim + 2, 64);
    veste({ jaq: 'bombeiro', pecas: ok ? ['colete', 'luvas'] : ['colete'] }); noMovel('bombeiro', 'colete', ...(ok ? ['luvas'] : [])); foco(c, K(4.6, 9.4), lf, len, 5.6, 5.4); },
  // 6 o preço: golpe no ar com o taco, mais lento (−30%), duas vezes
  (lf, f, len, c) => { veste(Object.assign({ taco: true }, TANQUE)); noMovel(...NO_CORPO_TANQUE); golpes(P, lf, .7); foco(c, P, lf, len, 5.6, 5.0); },
  // 7 desconforto: se espreguiça e respira fundo, incomodado
  (lf, f, len, c) => { veste(TANQUE); noMovel(...NO_CORPO_TANQUE); gestos(P, lf, [['s_stretch', 8], ['s_breath', 8 + L('s_stretch') + 4]]); foco(c, P, lf, len, 6.0, 5.4); },
  // 8 calor: enxuga o suor duas vezes
  (lf, f, len, c) => { veste(TANQUE); noMovel(...NO_CORPO_TANQUE); gestos(P, lf, [['s_wipe', 8], ['s_wipe', 8 + L('s_wipe') + 10]]); foco(c, P, lf, len, 5.6, 5.0); },
  // 9 não remenda: vai à caixa de costura no criado-mudo, mexe nela e olha a manga (o rasgo soa)
  (lf, f, len, c) => { veste(TANQUE); noMovel(...NO_CORPO_TANQUE); const t = vaiAte(P, P_CRI, lf);
    if (t >= 0) { if (t < L('s_lootmid') + 20) gesto(P_CRI, t, 's_lootmid', 4, RY_CRI); else gestos(P_CRI, t - L('s_lootmid') - 20, [['s_lookleft', 0]], RY_CRI + (CAMV - RY_CRI) * sm((t - L('s_lootmid') - 20) / 12)); }
    foco(c, K(1.9, 9.6), lf, len, 6.0, 5.6); },
  // 10 couro: pega na cama, veste jaqueta e calça, gira, joinha
  (lf, f, len, c) => { const g = pega(P_CAMA, lf, RY_CAMA); const ok = lf >= g.meio; if (lf >= g.fim) { if (lf < g.fim + 70) giro(P_CAMA, lf, g.fim + 2, 64); else gestos(P_CAMA, lf, [['s_thumbsup', g.fim + 72]]); }
    veste(ok ? { jaq: null, pecas: ['couroJ', 'couroC'] } : {}); noMovel(...(ok ? ['couroJ', 'couroC'] : [])); foco(c, K(2.9, 9.4), lf, len, 5.8, 5.2); },
  // 11 militar: pega na cama, gira, joinha
  (lf, f, len, c) => { const g = pega(P_CAMA, lf, RY_CAMA); const ok = lf >= g.meio; if (lf >= g.fim) { if (lf < g.fim + 70) giro(P_CAMA, lf, g.fim + 2, 64); else gestos(P_CAMA, lf, [['s_thumbsup', g.fim + 72]]); }
    veste({ jaq: ok ? 'militar' : 'padrao' }); noMovel(...(ok ? ['militar'] : [])); foco(c, K(2.9, 9.4), lf, len, 5.8, 5.2); },
  // 12 frio: de camiseta tremendo (causa), pega a pele de ovelha no chão (pé da cama), veste e fica bem (efeito)
  (lf, f, len, c) => { const tr = 50; let ok = false;
    if (lf < tr) gesto(P_PE, lf, 's_shiver', 0, CAMV, 1); else { const g = pega(P_PE, lf - tr, RY_PE, 's_lootlow', 2); ok = lf - tr >= g.meio; if (lf - tr >= g.fim) gestos(P_PE, lf - tr, [['s_thumbsup', g.fim + 4]]); }
    veste(ok ? { jaq: null, pecas: ['ovelhaJ', 'ovelhaC'] } : { jaq: null }); noMovel(...(ok ? ['ovelhaJ', 'ovelhaC'] : [])); foco(c, K(1.8, 10.3), lf, len, 5.8, 5.4); },
  // 13 peso: Jaqueta de Bombeiro vestida; gira e joinha (vestida pesa pouco)
  (lf, f, len, c) => { veste({ jaq: 'bombeiro' }); noMovel('bombeiro'); if (lf < 80) giro(P, lf, 6, 70); else gestos(P, lf, [['s_thumbsup', 82]]); foco(c, P, lf, len, 6.0, 5.4); },
  // 14 Carga: conjunto todo + mochila; anda normal, depois devagar, e para sem fôlego
  (lf, f, len, c) => { veste(Object.assign({ mochila: true }, TANQUE)); noMovel(...NO_CORPO_TANQUE);
    const pare = len - 70; if (lf < pare) vaiVolta(lf); else { const q = naFaixa(pare); gesto(q, lf, 's_breath', pare + 4, q.ry + (CAMV - q.ry) * sm((lf - pare) / 12)); }
    camOn(c, S.g.position.x - .3, S.g.position.z - .3, 6.4, SY); },
  // 15 Dessensibilização: o tanque sem desconforto — alonga à vontade e joinha
  (lf, f, len, c) => { veste(TANQUE); noMovel(...NO_CORPO_TANQUE); gestos(P, lf, [['s_thumbsup', 10]]); foco(c, P, lf, len, 5.8, 5.2); },
  // 16 fecho: o personagem de sempre, as peças de volta nos móveis; gira e encara a câmera
  (lf, f, len, c) => { veste(); noMovel(); if (lf < 76) giro(P, lf, 4, 70); else gestos(P, lf, [['s_lookright', 80]]); foco(c, P, lf, len, 6.0, 7.0); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(f); semZumbi(); fn(lf, f, len, c); }));
