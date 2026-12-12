// EP 44 — Roupa — cenas 3D (rascunho v1, 12/12/2026). Lugar: casaDentro() (nicho "Interior da casa"), o QUARTO (i 0..5, j 8..12).
// Roupas = malhas e texturas originais do jogo: vestidas com pele (PZ.vestir / troca da textura da jaqueta do jogo, que é a mesma malha
// Bob_Jacket da Jaqueta de Bombeiro e da Militar); dobradas na cama e na cômoda = malha de chão do jogo (WorldStaticModel *_Ground).
// Botas Militares = textura do corpo (no jogo não têm malha). Personagem pega a peça (gesto do jogo) e só então ela aparece no corpo e some do móvel.
import { THREE, PZ, pose, S, Z, light, scene, U } from './engine.js';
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
// dy = altura do colchão desenhado acima da caixa do móvel (medido no navegador 12/12: cabeceira +0,09, pé da cama +0,22)
const sobre = (nome, mv, me, x, z, ry, dy = 0) => { const g = solto(KC, me, x, (mv ? mv.userData.h : .05) + dy, z, { ry, deita: true, sobre: mv }); OBJ[nome] = g; return g; };
const chao = (nome, me, x, z, ry) => { const g = solto(KC, me, x, .045, z, { ry }); OBJ[nome] = g; return g; };
const peca = k => PZ.propMesh(k, k);
// cama (i 2, j 8..9): duas colunas × três linhas de peças dobradas, a cabeceira (travesseiro) livre
sobre('bombeiro', CAMA, peca('chao_jacket_fireman'), 2.2, 8.55, Math.PI / 2, .09);
sobre('couroJ', CAMA, peca('chao_jacket_leather'), 1.8, 8.55, Math.PI / 2, .09);
sobre('couroC', CAMA, peca('chao_trousers_leather'), 1.8, 9.15, 0, .22);
sobre('militar', CAMA, peca('chao_jacket_camogreen'), 2.2, 9.1, Math.PI / 2, .22);
// criado-mudo (i 1, j 8): pele de ovelha e acolchoada empilhadas; botas ao pé da cama
sobre('ovelhaJ', CRIADO, peca('chao_jacket_sheepskin'), 1.0, 8.0, .2);
chao('ovelhaC', peca('chao_trousers_sheepskin'), .75, 9.3, .4);
chao('acolch', peca('chao_jacket_padded'), .8, 10.1, -.3);
chao('botas', peca('chao_boots_army'), 2.1, 10.05, .5);
// cômoda (i 5, j 8): colete de receptor e luvas de hóquei
sobre('colete', COMODA, peca('chao_catchervest'), 4.85, 8.0, 0);
sobre('luvas', COMODA, peca('chao_icehockeygloves'), 5.25, 8.05, .6);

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
const IDA = [[K(1.5, 11.2).x, K(1.5, 11.2).z], [K(4.6, 11.2).x, K(4.6, 11.2).z]];
const SY = .64;
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: CAMV }, o, { clip: [name, lf, o.loop !== false, o.up, o.mix] })); PZ.apoiar(S, 0); };
const foco = (c, p, h = 6.2) => camOn(c, p.x, p.z, h, SY);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const L = n => PZ.clipLen(n) - 1;
// gesto do jogo uma vez (mistura de 7 quadros na entrada e na saída) sobre o s_idle
const gesto = (p, lf, nome, ini, ry = CAMV, sp = 1) => { const d = L(nome) / sp, t = lf - ini, F = 7;
  if (t < 0 || t >= d) return clip('s_idle', lf, { x: p.x, z: p.z, ry });
  const w = sm(Math.min(t / F, (d - t) / F)); clip('s_idle', lf, { x: p.x, z: p.z, ry, mix: [nome, t * sp, false, w, 0] }); };
// pega no móvel: vira para ele, faz o gesto e volta de frente; devolve o quadro em que a peça passa para o corpo (meio do gesto)
const pega = (p, lf, ry, nome = 's_lootmid', ini = 6) => { const d = L(nome), meio = ini + d * .55, volta = ini + d + 4;
  const rot = lf < volta ? ry : ry + (CAMV - ry) * sm((lf - volta) / 14);
  gesto(p, lf, nome, ini, rot); return meio; };
const andar = (pts, lf, nome = 's_walk') => { const q = rota(pts, lf / 30, VEL[nome] || VEL.s_walk); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const vaiVolta = (lf, nome) => { const Lr = Math.hypot(IDA[1][0] - IDA[0][0], IDA[1][1] - IDA[0][1]), tf = Lr / (VEL[nome] || VEL.s_walk) * 30;
  andar((Math.floor(lf / tf) % 2) ? [IDA[1], IDA[0]] : IDA, lf % tf, nome); };
const semZumbi = () => Z.forEach(z => { z.g.visible = false; });
const zClip = (z, name, lf, o = {}) => { z.g.visible = true; pose(z, Object.assign({ clip: [name, lf, o.loop !== false] }, o)); PZ.apoiar(z, 0); };
const TANQUE = { jaq: 'bombeiro', pecas: ['colete', 'luvas'], botas: true };

const TOMADAS = [
  // 0 gancho: só o Colete de Receptor (sem jaqueta, braço de fora); zumbi chega e morde o braço
  (lf, f, len, c) => { veste({ jaq: null, pecas: ['colete'] }); noMovel('colete'); const hit = Math.min(40, len * .3), a = lf - hit;
    zClip(Z[0], a < 0 ? 'z_walk' : 'z_bite', a < 0 ? lf * 1.1 : a, { x: lerp(P.x - 2.2, P.x - .75, easeOut(clamp(lf / hit))), z: P.z - .1, ry: Math.PI / 2, loop: a < 0 });
    if (a < 0) clip('s_idle', lf, { x: P.x, z: P.z, ry: -Math.PI / 2 + .3 }); else clip(a < L('s_bitedefend') ? 's_bitedefend' : 's_painarm', a < L('s_bitedefend') ? a : a - L('s_bitedefend'), { x: P.x, z: P.z, ry: -Math.PI / 2 + .3, loop: a >= L('s_bitedefend') });
    foco(c, K(3.0, 10.3), lerp(5.6, 5.0, easeOut(clamp(lf / len)))); },
  // 1 defesa = chance: o personagem de sempre no quarto, olha a roupa
  (lf, f, len, c) => { veste(); noMovel(); gesto(P, lf, 's_lookleft', 18); foco(c, P); },
  // 2 cada peça só onde cobre (a aba Proteção ocupa o alto): parado
  (lf, f, len, c) => { veste(); noMovel(); gesto(P, lf, 's_lookright', 30); foco(c, P); },
  // 3 pega a Jaqueta de Bombeiro na cama e veste
  (lf, f, len, c) => { const m = pega(P_CAMA, lf, RY_CAMA, 's_lootmid'); const ok = lf >= m;
    veste({ jaq: ok ? 'bombeiro' : 'padrao' }); noMovel(...(ok ? ['bombeiro'] : [])); foco(c, K(2.9, 9.4)); },
  // 4 pega o Colete de Receptor na cômoda
  (lf, f, len, c) => { const m = pega(P_COM, lf, RY_COM, 's_lootmid'); const ok = lf >= m;
    veste({ jaq: 'bombeiro', pecas: ok ? ['colete'] : [] }); noMovel('bombeiro', ...(ok ? ['colete'] : [])); foco(c, K(4.6, 9.4)); },
  // 5 pega as Luvas de Hóquei no Gelo na cômoda
  (lf, f, len, c) => { const m = pega(P_COM, lf, RY_COM, 's_lootmid'); const ok = lf >= m;
    veste({ jaq: 'bombeiro', pecas: ok ? ['colete', 'luvas'] : ['colete'] }); noMovel('bombeiro', 'colete', ...(ok ? ['luvas'] : [])); foco(c, K(4.6, 9.4)); },
  // 6 o preço: golpe mais lento (taco, zumbi recebe)
  (lf, f, len, c) => { veste(Object.assign({ taco: true }, TANQUE)); noMovel('bombeiro', 'colete', 'luvas', 'botas'); const sp = .7, d = L('s_attackbat') / sp, ini = 20, t = lf - ini;
    clip(t >= 0 && t < d ? 's_attackbat' : 's_idlebat', t >= 0 && t < d ? t * sp : lf, { x: P.x, z: P.z, ry: -Math.PI / 2 + .3, loop: !(t >= 0 && t < d) });
    const hitF = ini + d * .55; zClip(Z[0], lf < hitF ? 'z_idle' : 'z_hit', lf < hitF ? lf : lf - hitF, { x: P.x - 1.05, z: P.z - .1, ry: Math.PI / 2, loop: lf < hitF });
    foco(c, K(3.0, 10.3), 5.6); },
  // 7 desconforto: se espreguiça incomodado
  (lf, f, len, c) => { veste(TANQUE); noMovel('bombeiro', 'colete', 'luvas', 'botas'); gesto(P, lf, 's_stretch', 12); foco(c, P); },
  // 8 calor: enxuga o suor
  (lf, f, len, c) => { veste(TANQUE); noMovel('bombeiro', 'colete', 'luvas', 'botas'); gesto(P, lf, 's_wipe', 10); foco(c, P); },
  // 9 não remenda / pode furar: olha a manga
  (lf, f, len, c) => { veste(TANQUE); noMovel('bombeiro', 'colete', 'luvas', 'botas'); gesto(P, lf, 's_lookleft', 14); foco(c, P); },
  // 10 couro: pega na cama e veste jaqueta e calça de couro
  (lf, f, len, c) => { const m = pega(P_CAMA, lf, RY_CAMA, 's_lootmid'); const ok = lf >= m;
    veste(ok ? { jaq: null, pecas: ['couroJ', 'couroC'] } : {}); noMovel(...(ok ? ['couroJ', 'couroC'] : [])); foco(c, K(2.9, 9.4)); },
  // 11 militar: pega na cama
  (lf, f, len, c) => { const m = pega(P_CAMA, lf, RY_CAMA, 's_lootmid'); const ok = lf >= m;
    veste({ jaq: ok ? 'militar' : 'padrao' }); noMovel(...(ok ? ['militar'] : [])); foco(c, K(2.9, 9.4)); },
  // 12 frio: Pele de Ovelha (jaqueta e calça) vestida; a Acolchoada fica no chão
  (lf, f, len, c) => { veste({ jaq: null, pecas: ['ovelhaJ', 'ovelhaC'] }); noMovel('ovelhaJ', 'ovelhaC'); gesto(P, lf, 's_thumbsup', 20); foco(c, K(2.6, 10.2), 6.4); },
  // 13 peso: Jaqueta de Bombeiro vestida, joinha
  (lf, f, len, c) => { veste({ jaq: 'bombeiro' }); noMovel('bombeiro'); gesto(P, lf, 's_thumbsup', 24); foco(c, P); },
  // 14 Carga: conjunto todo + mochila, anda devagar pelo quarto
  (lf, f, len, c) => { veste(Object.assign({ mochila: true }, TANQUE)); noMovel('bombeiro', 'colete', 'luvas', 'botas'); vaiVolta(lf, lf < 40 ? 's_walk' : 's_walkslow'); camOn(c, S.g.position.x - .3, S.g.position.z - .3, 6.6, SY); },
  // 15 Dessensibilização: o tanque sem desconforto — joinha
  (lf, f, len, c) => { veste(TANQUE); noMovel('bombeiro', 'colete', 'luvas', 'botas'); gesto(P, lf, 's_thumbsup', 18); foco(c, P); },
  // 16 fecho: o personagem de sempre, as peças de volta nos móveis
  (lf, f, len, c) => { veste(); noMovel(); gesto(P, lf, 's_lookright', 30); foco(c, P, lerp(6.2, 7.0, easeOut(clamp(lf / len)))); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { dentro(f); semZumbi(); fn(lf, f, len, c); }));
