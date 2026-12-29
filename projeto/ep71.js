// EP 71 — Couro de bezerro: 6 ou 12 tiras — cenas 3D. Roteiro: roteiros/ep71-couro-bezerro.md; decupagem: ep71.tomadas.json (13 tomadas).
// Lugar: o pátio do couro da fazenda (patioAbate): gancho, cavalete, barril e suporte numa fila (i = -3) e três mesas atrás (i = -4,1). Manhã de verão.
// Ele fica atrás da estação (lado oeste) e olha para +x, de três quartos para a câmera; o que está na mão e a estação aparecem sem ele tapar.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { fazenda, patioAbate, PISO, camOn, sombras, umaLuz, enfeita } from './cenarios.js';
import { rodar, prepara, palavra, seq, maos, mostra as palma, hora, luz, som, cenario, sm, poe, bichoDoJogo, tamanho, TAM_K, PLANO } from './tomada.js';
const { lerp, clamp } = U;
const DEC = (await fetch('./ep71.tomadas.json', { cache: 'no-store' }).then(r => r.json())).tomadas;

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_holding', 's_making', 's_tanbucket', 's_hammer_kneel', 's_sewing', 's_emoteundecided', 's_emoteno', 's_emoteyes', 's_thumbsup');

const FZ = fazenda(-10, 75), PA = patioAbate(FZ, { mesasVazias: true, m3d: true, estrado: false }), { C, W, JS, JM, IM, MESAS, HOOK } = PA, IMx = IM;

HOOK.visible = false;   // o gancho de abate não entra neste episódio
const P = (i, j, y = 0) => { const p = W(i, j); return new THREE.Vector3(p.x, y, p.z); };
// estações 30 cm para o leste: o pé do clipe não entra no móvel
C.G.children.filter(o => /^crafted_05_7[346]$/.test(o.userData.tile || '')).forEach(o => { o.position.x += .3; if (o.userData.tile === 'crafted_05_73') o.position.z += .46; if (o.userData.tile === 'crafted_05_76') o.position.z += .62; });
C.G.updateMatrixWorld(true);
// o gado do fundo entrava cortado pela borda do quadro
C.G.children.filter(o => { let a = false; o.traverse(m => { if (m.isSkinnedMesh) a = true; }); return a; }).forEach(o => { o.visible = false; });
// borda terra × grama quebrada e mourão nas pontas soltas da cerca
[[-4, -1], [-7, 6], [1, 5], [4, 7]].forEach(([i, j]) => C.chao(PISO.terra, i, j, i, j, { y: .031, seed: 5 }));
[[2, 6], [2, 8], [-11, 0]].forEach(([i, j]) => C.mourao('fencing_01_19', i, j));
// suportes: o pequeno (crafted_05_74) já vem no pátio; o médio (108 + 109) entra no lugar dele na T9
const SUP_P = C.G.children.filter(o => o.userData.tile === 'crafted_05_74');
const SUP_M = C.junto([['crafted_05_108', 0, 0], ['crafted_05_109', 1, 0]], -4, JS.suporte);   // um ladrilho para trás: não passa na frente dele
const RAIO = new THREE.Raycaster();
const topo = (i, j, max = 1.5) => { RAIO.set(P(i, j, max), new THREE.Vector3(0, -1, 0)); const h = RAIO.intersectObject(C.G, true).find(o => o.object.visible && o.object.isMesh); return h ? Math.max(0, h.point.y) : 0; };
const MESA_Y = topo(IMx, JM[1]);

// ---------- itens (malhas do jogo) ----------
const NOMES = ['leather_black_small', 'leather_crude_medium', 'leather_crudetainted_medium', 'leatherstrips', 'fleshingtool', 'fleshing_tool_bone', 'crudeleatherbag_ground', 'roupa_bag_hidesack_rhand', 'bowlbraintan', 'needle', 'twine', 'awl_leather', 'scissors', 'huntingknife', 'hammer'];
const IDX = (await import('./assets/pz/itens/_index.js')).default;
for (const c of new Set(NOMES.map(n => IDX[n]?.cat).filter(Boolean))) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
const ITENS = {};
const poeItem = (uid, malha, i, j, o = {}) => { if (!PZ.hasMesh(malha)) { console.warn('EP71 sem malha', malha); return; }
  const m = PZ.itemModel(malha, (PZ.MODELS.mesh[malha] || {}).tex || malha), g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3());
  // o saco vestido não tem medida de chão no jogo: tamanho da mochila de couro ao lado
  const alvo = (tamanho(malha) && tamanho(malha) * TAM_K) || (malha === 'roupa_bag_hidesack_rhand' ? .3 : 0); if (alvo) m.scale.multiplyScalar(alvo / Math.max(t.x, t.y, t.z));
  g.add(m); g.rotation.y = (o.giro || 0) * Math.PI / 180; scene.add(g); g.position.copy(P(i, j)); g.updateMatrixWorld(true);
  g.position.y += (o.y ?? MESA_Y) - new THREE.Box3().setFromObject(g, true).min.y; g.userData.uid = uid; g.userData.item = malha; umaLuz(g); sombras(g); g.visible = false; ITENS[uid] = g; return g; };
const TIRA = .75;   // revisores 29/12: a .5 pareciam veio da madeira: maiores, grossas e claras
// tiras soltas e contáveis (revisores 28/12: juntas viravam uma chapa): grade com vão, comprimento em i; 6 = 2 × 3, 12 = 3 × 4
const tiras = (uid, n, i, j, passo = .048) => { for (let k = 0; k < n; k++) { const g = poeItem(uid + k, 'leatherstrips', i, j + (k - (n - 1) / 2) * passo, { y: MESA_Y, giro: 90 }); g.scale.set(.17, TIRA * 2.2, 1); g.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.setRGB(1.7, 1.45, 1.15); } }); g.updateMatrixWorld(true); g.position.y += MESA_Y - new THREE.Box3().setFromObject(g, true).min.y; g.userData.dentro = true; } };
const T = (uid, n) => Array.from({ length: n }, (_, k) => uid + k);
tiras('g6', 6, IMx, 7.15); tiras('g12', 12, IMx, 7.66); tiras('t6', 6, IMx, 4.9, .065); tiras('m6', 6, IMx, 4.57); tiras('m12', 12, IMx, 5.1);
// as do lado "com pelo" ficam escuras: os dois montes não se confundem
for (let k = 0; k < 6; k++) ITENS['m6' + k].traverse(m => { if (m.isMesh) m.material.color.setRGB(.75, .62, .52); });
poeItem('tigela', 'bowlbraintan', IMx, 4.9);
poeItem('seco', 'leather_black_small', IMx, 4.9); poeItem('faca', 'huntingknife', IMx, 5.3);
poeItem('mochila', 'crudeleatherbag_ground', IMx, 2.05); poeItem('saco', 'roupa_bag_hidesack_rhand', IMx, 2.6); poeItem('sacoNovo', 'roupa_bag_hidesack_rhand', IMx, 2.3);
poeItem('medioMesa', 'leather_crudetainted_medium', IMx, 2.3); poeItem('barbante', 'twine', IMx, 1.9); poeItem('furador', 'awl_leather', IMx, 2.75); poeItem('rasp2', 'fleshingtool', IMx, 2.6);
// PELE ABERTA do jogo (models Pelt_Ground com pelo e Leather_Ground sem pelo; revisores 29/12: a enrolada parecia um cano)
// folha: a malha em pé (comprimento em y, frente para +z) num grupo; dobra = [meia largura do apoio]: cavalgando a viga ou a boca do barril
const folha = (uid, malha, lado, dobra) => { const m = PZ.itemModel(malha, malha); m.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(m, true), tam = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), e = lado / Math.max(tam.x, tam.y, tam.z), g = new THREE.Group();
  m.traverse(x => { if (!x.isMesh) return; const G = x.geometry.clone().applyMatrix4(x.matrixWorld), a = G.attributes.position;
    for (let k = 0; k < a.count; k++) { const u = (a.getX(k) - c.x) * e, d = (a.getZ(k) - c.z) * e, f = (a.getY(k) - c.y) * e;
      if (dobra == null) { a.setXYZ(k, u, -d, f); continue; }
      const dentro = Math.abs(d) <= dobra; a.setXYZ(k, dentro ? d : Math.sign(d) * (dobra + .012), dentro ? f + .012 : -(Math.abs(d) - dobra), u); }
    G.computeVertexNormals(); G.computeBoundingBox(); G.computeBoundingSphere(); const mat = x.material.clone(); mat.side = THREE.DoubleSide; g.add(new THREE.Mesh(G, mat)); });
  scene.add(g); g.userData.uid = uid; if (/^m(Pelo|Lisa|Tira)$/.test(uid)) g.userData.item = malha; if (uid === 'mPelo') g.userData.semApoio = 'na mão dele'; umaLuz(g); sombras(g); g.visible = false; ITENS[uid] = g; return g; };
folha('cavPelo', 'pele_aberta', .8, .12).position.set(-12.75, 1.17, 79.21); folha('cavLisa', 'couro_aberto', .8, .12).position.set(-12.75, 1.17, 79.21);
for (const [u, m] of [['supPelo', 'pele_aberta']]) { const g = folha(u, m, 1.0); g.position.set(-12.7, 1.05, 83.8); g.rotation.y = Math.PI / 4; }
folha('barPelo', 'pele_aberta', .75, .16).position.set(-12.68, .6, 81.68); folha('barLisa', 'couro_aberto', .75, .16).position.set(-12.64, .6, 81.68);
folha('mPelo', 'pele_aberta', .55); folha('mLisa', 'couro_aberto', .52); folha('mTira', 'couro_aberto', .48);
// na mão: depois da pose, no meio das duas mãos (duas = true) ou pendurada na direita, de frente para a câmera
const NA_MAO = [], naMao = (...a) => NA_MAO.push(a);   // depois da pose (rodar › depois): a pele fica NA mão, não onde a mão estava
const poeNaMao = ([uid, duas, dy = 0]) => { const g = ITENS[uid], B = S.pz.bones, a = B.Bip01_R_Hand.getWorldPosition(new THREE.Vector3());
  if (duas) a.add(B.Bip01_L_Hand.getWorldPosition(new THREE.Vector3())).multiplyScalar(.5);
  g.position.copy(a); g.position.y += dy + (duas ? .06 : 0); g.position.x += duas ? .24 : .1; g.position.z += .06; g.rotation.set(duas ? -1.35 : 0, Math.PI / 4, 0, 'YXZ'); g.updateMatrixWorld(true); };
for (const [u, j] of [['mTira', 4.9], ['mLisa', 2.3]]) { const g = ITENS[u]; g.rotation.set(-Math.PI / 2, 0, 0); g.position.copy(P(IMx, j)); g.position.y = MESA_Y; g.updateMatrixWorld(true); g.position.y += MESA_Y - new THREE.Box3().setFromObject(g, true).min.y; const raiz = new THREE.Group(); scene.add(raiz); raiz.add(g); }
const noTopo = (uid, malha, i, j, y) => poeItem(uid, malha, i, j, { y: y ?? topo(i, j) });
folha('encostado', 'couro_aberto', .8).position.set(-12.45, .04, 82.55); ITENS.encostado.rotation.set(-Math.PI / 2, Math.PI / 4, 0, 'YXZ'); poeItem('barbanteChao', 'twine', -2.2, JS.suporte + .65, { y: 0 });
const mostra = (...l) => { const V = new Set(l.flat()); for (const [k, g] of Object.entries(ITENS)) g.visible = V.has(k); };

// ---------- bichos ----------
const bicho = (m, raca) => { const g = bichoDoJogo(m, raca); umaLuz(g); return g; };
const GAL = bicho('A_hen'), OVE = bicho('A_sheep');
const ry = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const cisca = (i, j, olha, lf) => poe(GAL, P(i, j), ry(P(i, j), olha), 'hen' + (Math.floor(lf / 75) % 2 ? '_idle' : '_eat'), lf * .7);

// capim e plantas rasteiras nas beiras do pátio (R23) que balançam no vento (P33): o meio (mesas, estações e caminho) fica livre
enfeita(C, [-9, -2, 2, 13], { n: 85, seed: 71, esc: (i, j) => i > -2.1 && j > 1 && j < 9.5 ? .45 : .72, livre: (i, j) => (i > -4.9 && i < -2.1 && j > .4 && j < 10.2) || (i > -2.6 && i < -.3 && j > 6.8 && j < 10.4) || Math.hypot(i + 7.4, j - 9.5) < 1.3 });
C.chao(PISO.grama, -16, 15, 16, 26, { seed: 9, sorte: true });   // o canto do mapa não entra no plano aberto
// pedra atrás da cabeça (luz: tangente) sai; o caixote do canto vai 50 cm para trás
C.G.children.filter(o => o.userData.tile === 'd_generic_1_81').forEach(o => { o.visible = false; });
C.G.children.filter(o => o.userData.tile === 'carpentry_02_116').forEach(o => { o.position.z -= .5; });
(window.__MAPAS ??= []).push({ C, lugar: null, clima: '' });
umaLuz(C.G); sombras(C.G); sombras(S.g); umaLuz(S.g); cenario(C.G); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: 1.03 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// quatro tamanhos de plano (> 25% entre eles); o mais fechado fica acima do limite do desenho do chão
const GANCHO = [4.7 / PZ.fatorJogo(), 4.05 / PZ.fatorJogo()];   // D25/C9: quadro 0 de perto, fecha até 1,4 s
const { fechado: FE } = PLANO, PERTO = FE * 1.12, MEIO = FE * 1.56, ABERTO = FE * 2.1;
// alvo da câmera: mesas olhadas por trás (i = -4,9) e estações pela frente (i = -2,8): as duas fileiras nunca dão o mesmo plano
const VM = j => P(-5.4, j), VE = j => P(-3.3, j);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const camera = (c, p, h, sy = .46) => { camOn(c, p.x, p.z, h, sy); S.g.updateMatrixWorld(true); S.g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); };
const LESTE = Math.PI / 2, FRENTE = Math.PI / 4;
// ele atrás da mesa (j) e atrás da estação (j)
const AM = j => P(IMx - .62, j), AE = j => P(-3.82, j), M = j => P(IMx, j), E = j => P(-2.7, j);
// raiz para a mão de contato cair na pele do cavalete (s_making: +26 cm em x, -9 em z) e na boca do barril (s_tanbucket: +41 cm)
const NO_CAV = () => P(-3.16, JS.cavalete + .71), NO_BALDE = () => P(-3.1, JS.balde + .41);
const horas = k => hora(...DEC[k].hora);
const para = (s, a, b) => s.map(([t, n, o]) => [t, n, { loop: true, mis: 14, ...o }]);
const toca = (id, q, causa, motivo, db = -16) => som(id, { q, causa, motivo, db });

const FANT = [];
SUP_M.traverse(m => { if (m.isMesh) FANT.push([m, m.material, Object.assign(m.material.clone(), { transparent: true, opacity: .4, depthWrite: false })]); });
const fantasma = on => FANT.forEach(([m, cheio, leve]) => { m.material = on ? leve : cheio; });
const TOMADAS = [
  // T0 gancho (29/12): de perto, a pele na mão; em "bezerro" as 12 tiras da frente somem (perda) e sobram 6, a câmera fecha;
  // em "Ou doze" abre o plano médio com as 6 e as 12 de volta na mesa
  (lf, f, len, c) => { const p = AM(7.55), some = 24, abre = palavra(0, 'Ou') - 6, k = lf < some ? 1 : 1 - sm((lf - some) / 6);
    mostra(T('g6', 6), k > .02 ? T('g12', 12) : []); T('g12', 12).forEach(u => ITENS[u].scale.set(.17, TIRA * 2.2, 1).multiplyScalar(Math.max(.02, k)));
    seq(lf, f, p, FRENTE + .2, [[-4, 's_emoteundecided', {}], [len - 50, 's_idle', { loop: true, mis: 16 }]]);
    maos({}); palma({ mao: 'R', alt: .2 });
    const w = sm((lf - abre) / 24);
    camera(c, meio(P(-4.35, 7.5), P(-4.55, 7.55), w), lerp(lerp(GANCHO[0], GANCHO[1], sm(lf / 40)), GANCHO[1] * 1.2, w), .47);
    ITENS.mPelo.visible = true; naMao('mPelo', false, -.3); },
  // T1: raspa a carne no cavalete
  (lf, f, len, c) => { const p = NO_CAV(); mostra('cavPelo');
    seq(lf, f, p, LESTE, [[0, 's_making', { loop: true }]]); maos({ R: 'fleshingtool' });
    toca('scrapingWood', 20, 'S', 'a raspadeira passa na pele');
    camera(c, VE(JS.cavalete).add(new THREE.Vector3(.2, 0, .9)), zoom(lf, len, PERTO * 1.07, PERTO * 1.04)); },
  // T2: a pele com pelo entra no barril
  (lf, f, len, c) => { const p = NO_BALDE(); mostra('tigela'); toca('waterSplash', 24, 'S', 'a pele entra na mistura do barril');
    seq(lf, f, p, LESTE, [[0, 's_tanbucket', { loop: true }]]); maos({}); cisca(-5.2, 5.6, p, lf); ITENS.barPelo.visible = true;
    camera(c, P(-3.4, JS.balde), zoom(lf, len, MEIO * 1.05, MEIO * 1.03), .5); },
  // T3: corta o couro seco em tiras
  (lf, f, len, c) => { const p = AM(4.9), q = Math.round(len * .6); mostra('faca', T('t6', 6).slice(0, Math.max(0, Math.floor((lf - q + 30) / 8))), lf < q - 22 ? 'mTira' : []);
    seq(lf, f, p, LESTE - .25, [[0, 's_making', { loop: true }]]); maos({ R: 'scissors' });
    toca('player_haircut_scissors_Loop_01', 10, 'S', 'a tesoura corta o couro');
    camera(c, VM(4.9), zoom(lf, len, PERTO * 1.02, PERTO * .99), .48); },
  // T4: a outra pele, curtida com pelo, no suporte; ele nega
  (lf, f, len, c) => { const p = AE(JS.suporte); mostra('supPelo', T('g6', 6));
    seq(lf, f, p, FRENTE, [[0, 's_idle', { loop: true }], [14, 's_emoteno', { vel: 1 }], [palavra(4, 'Ficam') - 16, 's_emoteundecided', { vel: .9, mis: 14 }], [len - 20, 's_idle', { loop: true, mis: 16 }]]);
    maos({ R: 'fleshingtool' });
    camera(c, VE(JS.suporte), zoom(lf, len, MEIO * 1.01, MEIO * .99)); },
  // T5: a virada: raspa o pelo, a pele muda e as tiras vão a 12
  (lf, f, len, c) => { const p = NO_CAV(), v = Math.round(len * .42); mostra(lf < v ? 'cavPelo' : 'cavLisa');
    seq(lf, f, p, LESTE, [[0, 's_making', { loop: true }], [len - 84, 's_emoteyes', { mis: 16 }]]);
    maos({ R: 'fleshingtool' }); cisca(-5.2, 4.4, p, lf); toca('scrapingWood', 16, 'S', 'a raspadeira tira o pelo');
    camera(c, P(-3.55, JS.cavalete), zoom(lf, len, PERTO * 1.04, PERTO * 1.01)); },
  // T6: a pele média no barril: mesma mistura
  (lf, f, len, c) => { const p = NO_BALDE(); mostra('tigela');
    seq(lf, f, p, LESTE, [[0, 's_tanbucket', { loop: true }]]); maos({}); ITENS.barLisa.visible = true; toca('waterSplash', 24, 'S', 'a pele entra na mistura do barril'); cisca(-5.2, 6.5, p, lf);
    camera(c, VE(JS.balde), zoom(lf, len, MEIO * 1.06, MEIO * 1.08), .5); },
  // T7: convite, com a mochila e a bolsa na mesa
  (lf, f, len, c) => { const p = AM(2.3); mostra('mochila', 'saco');
    seq(lf, f, p, FRENTE + .15, [[0, 's_idle', { loop: true }], [10, 's_thumbsup', {}], [len - 40, 's_idle', { loop: true, mis: 16 }]]);
    maos({}); cisca(-5.2, 3.2, p, lf);
    camera(c, VM(2.3), zoom(lf, len, MEIO * 1.01, MEIO * .99)); },
  // T8: o passo: raspadeira de osso no cavalete
  (lf, f, len, c) => { const p = NO_CAV(); mostra('cavPelo', 'rasp2');
    seq(lf, f, p, LESTE, [[0, 's_making', { loop: true }]]); maos({ R: 'fleshing_tool_bone' });
    toca('scrapingWood', 18, 'S', 'a raspadeira na pele');
    camera(c, VE(JS.cavalete), zoom(lf, len, MEIO * 1.09, MEIO * 1.07)); },
  // T9: monta o suporte médio
  (lf, f, len, c) => { const p = P(-2.55, JS.suporte - .75); mostra('encostado', 'barbanteChao');
    SUP_P.forEach(o => { o.visible = false; }); SUP_M.visible = true; fantasma(false);
    seq(lf, f, p, -.2, [[0, 's_hammer_kneel', { loop: true }]]); maos({ R: 'hammer' });
    toca('PZ_Hammer', 20, 'S', 'o martelo monta o suporte');
    camera(c, VE(JS.suporte), zoom(lf, len, ABERTO * 1.01, ABERTO * .99)); },
  // T10: o couro médio vira o Saco de Pele
  (lf, f, len, c) => { const p = P(IMx - .8, 2.12), q = Math.round(len * .5); mostra(lf < q ? 'mLisa' : 'sacoNovo', 'barbante', 'furador');
    seq(lf, f, p, LESTE - .25, [[0, 's_sewing', { loop: true }]]); maos({ R: 'needle' });
    toca('player_crafting_sew_start_01', 6, 'S', 'a agulha entra no couro'); toca('player_crafting_sew_loop_01', 32, 'S', 'a costura do couro');
    camera(c, P(-5.0, 2.3), zoom(lf, len, PERTO * 1.02, PERTO * .99), .48); },
  // T11: resumo: 6 de um lado, 12 do outro
  (lf, f, len, c) => { const p = AM(4.9); mostra(T('m6', 6), T('m12', 12));
    seq(lf, f, p, FRENTE + .2, [[0, 's_idle', { loop: true }], [Math.round(len * .5), 's_emoteyes', {}], [len - 30, 's_idle', { loop: true, mis: 14 }]]);
    maos({ R: 'fleshingtool' });
    camera(c, P(-6.1, 4.3), zoom(lf, len, MEIO * 1.01, MEIO * .99)); },
  // T12: a pergunta, com a pele de novo na mão e o enquadramento do quadro 0 (o vídeo recomeça sem emenda)
  (lf, f, len, c) => { const p = AM(7.55); mostra(T('g6', 6), T('g12', 12));
    seq(lf, f, p, FRENTE + .2, [[0, 's_idle', { loop: true }], [10, 's_emoteundecided', { vel: .7 }], [len - 42, 's_idle', { loop: true, mis: 16 }]]);
    maos({}); palma({ mao: 'R', alt: .2 }); poe(OVE, P(-7.4, 9.5), ry(P(-7.4, 9.5), p), 'sheep_eat', lf * .6);
    // a ficha sai aos 2,5 s; só então a câmera anda até o enquadramento do quadro 0 (o vídeo recomeça sem emenda)
    camera(c, meio(VM(7.55), P(-4.35, 7.5), .45 + .55 * sm((lf - (len - 60)) / 56)), zoom(lf, len, PERTO, GANCHO[0]), .47); ITENS.mPelo.visible = true; naMao('mPelo', false, -.3); },
];
rodar(TOMADAS.map((fn, k) => (lf, f, len, c) => { horas(k); fn(lf, f, len, c); }), {
  depois: () => NA_MAO.splice(0).forEach(poeNaMao), antes: () => { NA_MAO.length = 0; C.show(); mostra([]); T('g12', 12).forEach(u => ITENS[u].scale.set(.17, TIRA * 2.2, 1)); GAL.visible = OVE.visible = false; SUP_M.visible = false; SUP_P.forEach(o => { o.visible = true; }); } });
window.__E71 = { THREE, S, scene, PZ, C, P, ITENS, topo };
