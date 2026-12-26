// EP 67 — Não mate o coelho da armadilha — cenas 3D. Roteiro: roteiros/ep67-coelho-vivo.md; decupagem: ep67.tomadas.json (14 tomadas).
// Lugares: a floresta do Sandbox (T0–T2, 7 h) e o cercado das ovelhas da fazenda do Sandbox (T3–T13, 8 h 20 → 10 h), manhã de verão.
import { THREE, PZ, S, scene, U, pose } from './engine.js';
import { camOn, sombras, umaLuz, cochoCheio } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, prepara, seq, maos, hora, luz, som, cenario, sm, mundoDoJogo, aceno, poe, bichoDoJogo, quem, tamanho, TAM_K, PLANO, noColo, velDoClipe, ESC } from './tomada.js';
import { ik } from './empunhar.js';
import { horda, fundo } from './combate.js';
import { lamps } from './engine.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_lootmid', 's_lootlow', 's_holding', 's_emoteno', 's_emotestop', 's_emoteshrug', 's_emotewavehi', 's_emotewipebrow', 's_attackfloorstab', 's_attackknife01_hit', 's_shove', 's_petchicken_chick', 's_petpiglet_small', 'z_walk', 'z_idle', 'z_death');

// ---------- lugares ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const abre = async (nome, x, z, tira) => { const c = await ler(`./assets/sandbox/${nome}.cena.json`); delete c.clima; delete c.camera;
  c.objetos = c.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !tira(o)); return { c, x, z }; };
// mata: sem o coelho morto do acampamento, sem tocos gigantes e sem árvore entre a câmera e as duas armadilhas
const planta = o => /^vegetacao\./.test(o.item), perto = (o, x, z, r) => Math.hypot(o.x - x, o.z - z) < r;
const naFrente = o => /arvore|e_stumps/.test(o.item) && o.x > 15 && o.x < 38 && o.z > 20 && o.z < 42 && (o.x - 21) + (o.z - 26.5) > 3.5;
const FL = await abre('floresta', 500, 500, o => ['l17', 'l18', 'l23', 'l27', 'l28', 'l34', 'l39'].includes(o.uid) || naFrente(o) || (planta(o) && (perto(o, 21.4, 27, 1) || perto(o, 23.9, 29.7, 1))));
// fazenda: saem ovelhas, esterco, abrigo, galinheiro e reboque (tapavam o ninho e sobravam); os cochos entram por aqui
const FZ = await abre('fazenda', 700, 500, o => ['l5', 'l7', 'l94', 'l116', 'l117', 'l118', 'l126', 'l127', 'l139', 'l152', 'l153'].includes(o.uid) || (/^vegetacao\.arvore/.test(o.item) && o.x > 24 && o.x < 44 && o.z > 30));
// curral gramado: a terra escura do mapa deixava a cena apagada
FZ.c.pisos.forEach(p => { if (p.x >= 18 && p.x <= 40 && p.z >= 22 && p.z <= 44) { if (p.tex === 'terra_escura') p.tex = 'terra'; else if (p.tex === 'terra' && !(p.x >= 26 && p.x <= 28 && p.z >= 31)) p.tex = 'grama'; } });
const novo = (L, uid, item, x, z, giro = 0) => L.c.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, giro, 0] });
const TUFOS = ['d_plants_1_57', 'd_plants_1_20', 'd_generic_1_38', 'd_plants_1_51', 'd_generic_1_24', 'd_plants_1_33', 'd_generic_1_6', 'd_plants_1_38'];
// capim em grade torta, fora do caminho dos pés e dos bichos
const semear = (L, pre, x0, x1, z0, z1, passo, livre) => { let n = 0; for (let x = x0; x <= x1; x += passo) for (let z = z0; z <= z1; z += passo) { const jx = x + Math.sin(x * 7.3 + z * 3.1) * .55, jz = z + Math.cos(x * 2.7 + z * 9.7) * .55;
  if (!livre.some(([a, b, r]) => Math.hypot(jx - a, jz - b) < r)) novo(L, pre + n, 'vegetacao.' + TUFOS[n % TUFOS.length], +jx.toFixed(2), +jz.toFixed(2)); n++; } };
semear(FL, 'mato', 16.5, 30, 21, 34, 1.7, [[21.2, 26.8, 1.3], [24, 29.7, 1.2], [22.6, 28.6, 1]]);
semear(FZ, 'capim', 22.6, 34, 24.8, 40, 1.55, [[27.6, 28.4, 1.8], [26.8, 31.4, 1.6], [27.1, 33.6, 1.5], [28.2, 35, 1.3], [25.6, 27.4, 1.6], [28.2, 27.4, 1.6], [28.1, 30.6, 1.4], [25.4, 28.3, 1.2]]);
const M1 = await montarSandbox(FL.c, catalogo, { x: FL.x, z: FL.z }), M2 = await montarSandbox(FZ.c, catalogo, { x: FZ.x, z: FZ.z });
const F = (x, z, y = 0) => new THREE.Vector3(FL.x + x + .5, y, FL.z + z + .5), P = (x, z, y = 0) => new THREE.Vector3(FZ.x + x + .5, y, FZ.z + z + .5);
// as duas armadilhas abertas: o desenho do jogo para a armadilha montada no chão
for (const [uid, i, j] of [['caixa1', 21, 26], ['caixa2', 24, 29]]) { const m = M1.C.junto([['constructedobjects_01_4', 0, 0]], i, j); [].concat(m).forEach(o => { o.userData.uid = uid; o.userData.item = 'objeto.trapbox'; }); }

// cochos: vazios (T3–T7) e com o conteúdo do jogo (T8 em diante; o de água enche primeiro, o de comida depois)
const A = 'location_farm_accesories_01_', vazio = (i, j) => M2.C.junto([[A + 6, 0, 0], [A + 7, 1, 0]], i, j);
const COCHO = { aguaV: vazio(25.4, 27), racaoV: vazio(27.6, 27), agua: cochoCheio(M2.C, 25.4, 27, true), racao: cochoCheio(M2.C, 27.6, 27, false) };
for (const [k, o] of Object.entries(COCHO)) [].concat(o).forEach(m => { m.userData.uid = 'cocho_' + k; });
const cochos = (agua, racao) => { COCHO.agua.visible = agua; COCHO.aguaV.visible = !agua; COCHO.racao.visible = racao; COCHO.racaoV.visible = !racao; };

// porteira do cercado: a malha do jogo vem inteira (2 folhas); a folha oeste vira uma peça própria e gira na dobradiça do mourão
const FOLHA = (() => { let m = null; scene.traverse(o => { if (o.userData.uid === 'l115') o.traverse(x => { if (x.isMesh && x.getWorldPosition(new THREE.Vector3()).x > 600) m = x; }); });
  const g = m.geometry, P = g.attributes.position, I = g.index.array, a = [], b = [];
  for (let i = 0; i < I.length; i += 3) ((P.getX(I[i]) + P.getX(I[i + 1]) + P.getX(I[i + 2])) / 3 < 1.945 ? a : b).push(I[i], I[i + 1], I[i + 2]);
  const ga = g.clone(), gb = g.clone(); ga.setIndex(a); gb.setIndex(b); const f = m.clone(); f.geometry = ga; m.geometry = gb; m.parent.add(f); return f; })();
const porteira = k => { FOLHA.rotation.y = 1.45 * k; };
// ---------- itens (malhas do jogo) ----------
// só as malhas usadas: o lote inteiro estoura a memória do navegador
for (const [l, n] of Object.entries({ Food: ['haytuft', 'mushroomgeneric1'], Avulso: ['trapbox', 'jarfoodred', 'bucketwood_hand_fluid'], Weapon: ['huntingknife'], Cooking: ['cookingpotground'], Teddy: ['toybear'], Memento: ['toycar'], Camping: ['compassdirectional'], Bunny: ['plushierabbit_ground'], Material: ['log'] })) {
  const o = (await import(`./assets/pz/itens/${l}.js`)).default, so = (t, ks) => Object.fromEntries(ks.filter(k => k in t).map(k => [k, t[k]])); await PZ.addModelos({ mesh: so(o.mesh, n), tex: so(o.tex, n) }); }
const ITENS = {};
const poeItem = (uid, M, L, x, z, y = 0, giro = 0, tam) => { let m; try { m = PZ.itemModel(uid.split('#')[0]); } catch (e) { console.warn('EP67 sem malha', uid); return null; }
  const g = new THREE.Group(), t = new THREE.Box3().setFromObject(m, true).getSize(new THREE.Vector3()), mx = Math.max(t.x, t.y, t.z), alvo = tam || (tamanho(uid.split('#')[0]) * TAM_K);
  if (alvo) m.scale.multiplyScalar(alvo / mx); g.add(m); g.rotation.y = giro * Math.PI / 180; scene.add(g); g.position.set(L.x + x + .5, 0, L.z + z + .5); g.updateMatrixWorld(true);
  g.position.y += y - new THREE.Box3().setFromObject(g, true).min.y; g.userData.item = uid.split('#')[0]; g.userData.uid = uid; umaLuz(g); sombras(g); ITENS[uid] = g; return g; };
poeItem('toybear', M1, FL, 22.6, 25.2, 0, 40); poeItem('log', M1, FL, 19.3, 27.9, 0, 60); poeItem('compassdirectional', M1, FL, 25.1, 30.2, 0, 20); poeItem('mushroomgeneric1', M1, FL, 22.6, 29.9, 0, 0);
poeItem('haytuft#ninho', M2, FZ, 28.15, 30.6, 0, 20); poeItem('haytuft#ninho2', M2, FZ, 27.9, 30.4, 0, 110); poeItem('haytuft#chao', M2, FZ, 26.3, 28.35, 0, 70); poeItem('log#toco', M2, FZ, 29.3, 30.9, 0, 10);
{ const t = new THREE.Box3().setFromObject(ITENS['log#toco'], true).max.y; poeItem('jarfoodred', M2, FZ, 29.3, 30.9, t, 0); }
poeItem('bucketwood_hand_fluid', M2, FZ, 28.0, 31.0, 0, 0); poeItem('bucketwood_hand_fluid#largado', M2, FZ, 24.85, 28.55, 0, 40);
poeItem('toycar', M2, FZ, 29.2, 33.9, 0, 50); poeItem('plushierabbit_ground', M2, FZ, 29.8, 27.2, 0, 200); poeItem('trapbox', M2, FZ, 25.6, 31.5, 0, 30); poeItem('cookingpotground', M2, FZ, 29.1, 31.8, 0, 0);
// cada coisa só na tomada em que a ficha a põe
const SO_EM = { toybear: [0, 1], log: [0, 1], compassdirectional: [2], mushroomgeneric1: [2], toycar: [3, 4], plushierabbit_ground: [11] };
const mostra = (...l) => { const ok = new Set(l); for (const k of ['haytuft#ninho', 'haytuft#ninho2', 'haytuft#chao', 'log#toco', 'jarfoodred', 'bucketwood_hand_fluid', 'bucketwood_hand_fluid#largado', 'trapbox', 'cookingpotground']) if (ITENS[k]) ITENS[k].visible = ok.has(k); };

// ---------- bichos ----------
// pelo escuro sumia no capim: a cor do próprio desenho sobe um pouco
const bicho = (malha, raca) => { const g = bichoDoJogo(malha, raca); umaLuz(g);
  g.traverse(o => { if (o.isMesh && o.material.map) { const m = o.material.clone(); m.color.multiplyScalar(1.45); o.material = m; } }); return g; };
const MACHO = bicho('A_rabbit'), FEMEA = bicho('A_rabbit', 'cottontail'), CERVO = bicho('A_deer'), PORCO = bicho('A_pig');
MACHO.scale.setScalar(1.4); FEMEA.scale.setScalar(1.4);
const FILHOTES = [null, 'cottontail', 'swamp', null, 'cottontail'].map(r => bicho('A_kitten', r));
FILHOTES.forEach(g => g.scale.setScalar(1.5));
const ry = (a, b) => Math.atan2(b.x - a.x, b.z - a.z), FR = Math.PI / 4;
const fica = (g, p, rumo, clip, f, acao) => poe(g, p, rumo, clip, f, { acao });
// anda de a até b a partir do quadro t0, na velocidade que as patas pedem (sem deslizar); chegando, fica no clipe de parado
const vaiB = (g, a, b, lf, t0, parado, { corre = false, fim = null, acao = false, clip = null } = {}) => { const anda = clip || (corre ? 'rabbit_run' : 'rabbit_walk'), D = a.distanceTo(b);
  const v = lf > t0 ? velDoClipe(g, anda) : null, d = v ? v.ate(lf - t0) : 0, andando = d > 0 && d < D, p = a.clone().lerp(b, clamp(d / D));
  let cheg = t0; if (v && d >= D) while (cheg < lf && v.ate(cheg - t0) < D) cheg++;
  const r = ry(a, b), rf = fim ?? r;
  poe(g, p, lf <= t0 ? rf : andando ? r : r + Math.atan2(Math.sin(rf - r), Math.cos(rf - r)) * sm(clamp((lf - cheg) / 18)), andando ? anda : parado, andando ? (lf - t0) % v.n : lf * .8, { acao }); return p; };
const ZH = await horda(['zumbi.traje_farmer_m']), ZB = ZH[0];
// contorno da Zona de Criação no chão (o jogo não tem print do Zoneamento nas referências: só a linha)
const ZONA = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: '#7be08a', transparent: true, opacity: .85, depthWrite: false });
  const lado = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), b = new THREE.Mesh(new THREE.BoxGeometry(x1 === x0 ? .1 : L, .012, x1 === x0 ? L : .1), m); b.position.set(FZ.x + (x0 + x1) / 2, .03, FZ.z + (z0 + z1) / 2); b.userData.uid = 'efeito.zona'; ZONA.add(b); };
  lado(22.25, 24.25, 32.75, 24.25); lado(22.25, 32.75, 32.75, 32.75); lado(22.25, 24.25, 22.25, 32.75); lado(32.75, 24.25, 32.75, 32.75); scene.add(ZONA); }

// tufos que encostavam na cabeça dele em quadro
scene.traverse(o => { if (['mato19', 'capim25'].includes(o.userData.uid)) o.visible = false; });
for (const M of [M1, M2]) { umaLuz(M.C.G); sombras(M.C.G); }
sombras(S.g); umaLuz(S.g);
mundoDoJogo(M1.C.G, FL.c.objetos, catalogo); mundoDoJogo(M2.C.G, FZ.c.objetos, catalogo); cenario(scene); luz({ estacao: 'verão', sol: .72, solForte: true, ganho: 1.14 });
// as 3 lâmpadas antigas do motor não têm fonte na cena
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// ---------- ajudas ----------
// nas tomadas em que a nota lateral cobria o assunto, a mira anda um pouco para a esquerda da tela
const COM_NOTA = [0, 3, 4, 5, 7, 9, 10, 11];
const camera = (c, p, h, sy = .45) => { const d = COM_NOTA.includes(window.__tomadaK) ? h * .045 : 0; camOn(c, p.x - d, p.z + d, h, sy); };
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const { fechado: FE, medio: ME, aberto: AB } = PLANO;
const meio = (a, b, k = .5) => a.clone().lerp(b, k);
const na = (k, w) => palavra(k, w);
const ele = (lf, f, p, rumo, segs) => seq(lf, f, p, rumo, segs, { novo: true, semExpr: true, semGiro: true, semGesto: true, rumoFixo: true });
const vira = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(clamp(k));
const PARADO = [0, 's_idle', { loop: true }];
// anda em linha reta de a até b terminando no quadro t1 (s_walk), depois segs
const andar = (lf, f, a, b, t1, fim, depois = []) => { const p = a.clone().lerp(b, clamp(lf / t1)), r = lf < t1 ? ry(a, b) : fim;
  return ele(lf, f, p, r, [[0, 's_walk', { loop: true, vel: .9 }], [t1, 's_idle', { loop: true, mis: 12 }], ...depois]); };
// coelho no colo: k = 1 preso ao peito, 0 = no chão onde o poe() deixou (aplicado em depois(), já com a pose final)
let COLO = null, MAO = null;
const colo = (g, chao, rumo, k = 1) => { poe(g, chao, rumo, 'rabbit_idle', 0, { acao: true }); COLO = [g, k]; };
const poePos = fn => { const antes = S.posClip, f = h => { antes?.(h); fn(h); }; f.antes = antes; f.ep67 = true; S.posClip = f; };
const tiraPos = () => { while (S.posClip && (S.posClip.ep67 || S.posClip.colo)) S.posClip = S.posClip.antes; };
// o osso do item (Prop1) é animado à parte nos clipes de golpe e solta a faca da mão: aqui ele fica preso à palma, na pegada do andar
const PEGADA = new THREE.Matrix4().compose(new THREE.Vector3(.068, -.02, .02), new THREE.Quaternion(0, -.77, .01, .638).normalize(), new THREE.Vector3(1, 1, 1));
const prendeFaca = h => { const B = h.pz.bones, pr = B.Bip01_Prop1; h.g.updateMatrixWorld(true);
  pr.parent.matrixWorld.clone().invert().multiply(B.Bip01_R_Hand.matrixWorld).multiply(PEGADA).decompose(pr.position, pr.quaternion, pr.scale); pr.updateMatrixWorld(true); };
// mão direita na tranca da folha (o ponto gira junto com ela)
const naTranca = (w, h) => { if (w <= .001) return; const B = h.pz.bones; h.g.updateMatrixWorld(true); FOLHA.updateMatrixWorld(true);
  const alvo = FOLHA.localToWorld(new THREE.Vector3(1.8, .93, .07)), m = B.Bip01_R_Hand.getWorldPosition(new THREE.Vector3()), r = h.g.rotation.y;
  ik(B, 'R', m.lerp(alvo, w), new THREE.Vector3(-Math.cos(r), -.8, Math.sin(r))); };
const ambiente = () => { mostra(); ZB.g.visible = false; ZONA.visible = false; COLO = null; MAO = null; tiraPos(); cochos(false, false); porteira(0);
  const T = window.__tomadaK ?? 0; for (const [k, l] of Object.entries(SO_EM)) if (ITENS[k]) ITENS[k].visible = l.includes(T); };

const BOCA = F(21.35, 26.95), AG = F(20.75, 27.4), CX2 = F(24, 29.6), G2 = F(23.2, 29.35), AG2 = F(22.55, 29.0), FEM2 = F(23.85, 29.8);
// fazenda: cada tomada começa onde a anterior parou; ele anda sempre em passo de gente (PASSO m por quadro), sem pular de lugar
const MF = P(26.6, 30.4), FORA = P(27.83, 33.93), PE = P(27.3, 34.3), G = P(27.35, 33.55), META = P(26.95, 31.95), DENTRO = P(27.48, 31.58), NINHO = P(28.1, 30.55),
  MAE = DENTRO, PAI = P(26.35, 30.85), CANTO = P(28.5, 31.1), PN = P(27.45, 30.55), AGUA = P(25.4, 28.1), RACAO = P(27.2, 28.2), COCHO_F = P(28.3, 28.55), PORTAO = P(27, 32.4);
const PASSO = .038, FIL = [[27.95, 30.9], [28.15, 31.2], [27.8, 30.65], [28.25, 30.85], [28.0, 31.45]];
const filhotes = lf => FIL.forEach(([x, z], i) => fica(FILHOTES[i], P(x, z), FR + i * 1.3, i % 2 ? 'kitten_eat' : 'kitten_idle', lf * .8 + i * 9, i < 3));
const LADO = FR + 80 * Math.PI / 180;
const dur = k => Math.round((window.EP.T[k + 1] - window.EP.T[k]) * 30), dist = (a, b) => Math.hypot(b.x - a.x, b.z - a.z), passos = (a, b) => Math.round(dist(a, b) / PASSO) + 8;
const rumoDe = (a, b) => ry(a, b), vai = (a, b, lf, t0, t1) => a.clone().lerp(b, clamp((lf - t0) / Math.max(1, t1 - t0)));
// onde a T7 para (ele segue andando no corte) e onde a T8 chega
const saiT7 = () => palavra(7, 'conserva') + 10, fimT7 = () => PN.clone().lerp(AGUA, clamp((dur(7) - saiT7()) * PASSO / dist(PN, AGUA)));
const TOMADAS = [
  // T0 gancho: a faca para a um palmo do coelho; nega; guarda a faca
  (lf, f, len, c) => { hora(7.0, 7.05); const tv = na(0, 'Vivo');
    ele(lf, f, AG, ry(AG, BOCA), [[-14, 's_attackfloorstab', { vel: .45, ate: .5 }], [24, 's_emoteno', { vel: 1, mis: 16 }], [tv + 14, 's_lootlow', { vel: .5, mis: 18, loop: true }]]);
    maos({ R: lf < tv + 30 ? 'huntingknife' : null }, []);
    fica(MACHO, BOCA, FR - Math.PI / 2, lf > 28 ? 'rabbit_idle2' : 'rabbit_idle', lf * .8, true);
    camera(c, meio(AG, BOCA, .55), zoom(lf, len, FE * 1.05, FE * 1.5), .46); },
  // T1: verificar a armadilha e pegar o coelho nas duas mãos
  (lf, f, len, c) => { hora(7.15, 7.2); const t = 30, tc = na(1, 'Cruza'), ant = na(0, 'Vivo') + 14 - dur(0);
    ele(lf, f, AG, vira(ry(AG, BOCA), FR, (lf - tc) / 24), [[ant, 's_lootlow', { vel: .5, loop: true }], [t + 16, 's_idle', { loop: true, mis: 22 }]]); maos({});
    if (lf < t - 8) fica(MACHO, BOCA, FR - Math.PI / 2, 'rabbit_idle', lf * .8, true); else colo(MACHO, BOCA, FR - Math.PI / 2, sm((lf - t + 8) / 20));
    fica(CERVO, F(18, 21.6), FR + .6, 'deer_idle', lf * .6);
    camera(c, meio(AG, BOCA, .2), zoom(lf, len, ME, ME * .88), .46); },
  // T2: leva o macho até a segunda armadilha, onde está a fêmea, e põe na grama
  (lf, f, len, c) => { hora(7.35, 7.4); const a = AG, t1 = passos(AG, AG2), tn = na(2, 'nome');
    andar(lf, f, a, AG2, t1, ry(AG2, G2), [[Math.max(t1, tn - 6), 's_lootlow', { vel: .6, mis: 18 }], [tn + 34, 's_idle', { loop: true, mis: 22 }]]); maos({});
    colo(MACHO, G2, ry(G2, CX2), 1 - sm((lf - tn - 2) / 18));
    vaiB(FEMEA, CX2, FEM2, lf, tn + 18, lf > na(2, 'Fêmea') ? 'rabbit_idle2' : 'rabbit_eat', { acao: true, fim: ry(FEM2, G2) });
    camera(c, lf < t1 ? meio(a, CX2, .35 + .35 * sm(lf / t1)) : meio(AG2, CX2, .55), zoom(lf, len, ME * 1.25, ME * 1.05), .46); },
  // T3: chega à porteira com a fêmea; o contorno da zona aparece no chão
  (lf, f, len, c) => { hora(8.3, 8.35); const a = P(23.6, 34.35), t1 = passos(a, PE), tz = na(3, 'área');
    andar(lf, f, a, PE, t1, LADO); maos({}); colo(FEMEA, FORA, Math.PI);
    ZONA.visible = lf >= tz; vaiB(MACHO, P(26.2, 29.9), MF, lf, 30, 'rabbit_eat', { fim: FR, acao: true });
    fica(PORCO, P(24.6, 38.6), FR + .5, 'pig_idle', lf * .6);
    const k = sm((lf - 20) / 50); camera(c, meio(P(27, 30), PE, .25 + .7 * k), lerp(AB * 1.15, ME * 1.35, k), .46); som('pz_grassfoot_02', { q: 20, causa: 'S', motivo: 'passo na terra', db: -18 }); },
  // T4: põe a fêmea no chão do lado de fora; o macho vira de costas e come
  (lf, f, len, c) => { hora(8.4, 8.45); const tn = na(4, 'nem');
    ele(lf, f, PE, LADO, [[-4, 's_lootlow', { vel: .55 }], [40, 's_idle', { loop: true, mis: 22 }]]); maos({}); ZONA.visible = true;
    colo(FEMEA, FORA, Math.PI, 1 - sm((lf - 8) / 18));
    fica(MACHO, MF, lf < tn ? FR : lerp(FR, Math.PI + .4, sm((lf - tn) / 14)), lf < tn ? 'rabbit_idle' : 'rabbit_eat', lf * .8, true);
    camera(c, P(27, 32.8), zoom(lf, len, FE * 1.55, FE * 1.35), .46); },
  // T5: pega a fêmea, leva até a porteira, abre com a mão livre e põe dentro; o macho vai até ela
  (lf, f, len, c) => { hora(8.5, 8.55); const t0 = 46, tg = t0 + passos(PE, G), tp = tg + 30, t1 = tp + passos(G, META), ts = na(5, 'cruzam'); ZONA.visible = true;
    porteira(sm((lf - tg - 6) / 26));
    const q = lf < tp ? vai(PE, G, lf, t0, tg) : vai(G, META, lf, tp, t1);
    const r = lf < t1 ? vira(LADO, rumoDe(PE, META), (lf - t0 + 4) / 18) : vira(rumoDe(PE, META), rumoDe(META, DENTRO), (lf - t1) / 18);
    ele(lf, f, q, r, [[-20, 's_idle', { loop: true }], [20, 's_lootlow', { vel: .55, mis: 14 }], [t0 - 3, 's_walk', { loop: true, mis: 10 }], [tg, 's_idle', { loop: true, mis: 12 }], [tp - 3, 's_walk', { loop: true, mis: 10 }], [t1 - 2, 's_lootlow', { vel: .55, mis: 20 }], [t1 + 40, 's_idle', { loop: true, mis: 22 }]]); maos({});
    MAO = sm((lf - tg + 4) / 10) * (1 - sm((lf - tg - 20) / 10));
    if (lf < t1 + 6) colo(FEMEA, FORA, Math.PI, sm((lf - 28) / 16)); else colo(FEMEA, DENTRO, rumoDe(DENTRO, MF), 1 - sm((lf - t1 - 6) / 18));
    vaiB(MACHO, MF, PAI, lf, ts, 'rabbit_idle2', { acao: true, fim: rumoDe(PAI, DENTRO) });
    camera(c, P(26.9, 32.2), zoom(lf, len, ME * .92, ME * .8), .46); },
  // T6: chega ao ninho e levanta o feno: vazio; a mãe fraca
  (lf, f, len, c) => { hora(8.7, 8.75); const t1 = passos(META, PN), tm = na(6, 'Mãe');
    const r = lf < t1 ? vira(rumoDe(META, DENTRO), rumoDe(META, PN), lf / 14) : lf < tm ? vira(rumoDe(META, PN), rumoDe(PN, NINHO), (lf - t1) / 18) : vira(rumoDe(PN, NINHO), rumoDe(PN, MAE), (lf - tm) / 24);
    ele(lf, f, vai(META, PN, lf, 0, t1), r, [[-6, 's_walk', { loop: true }], [t1 - 2, 's_lootlow', { vel: .5, loop: true, mis: 16 }], [Math.max(tm, t1 + 30), 's_idle', { loop: true, mis: 26 }], [na(6, 'nenhum'), 's_emotewipebrow', { vel: 1.3, mis: 14 }]]);
    const q1 = t1 + 12, q2 = Math.max(tm, t1 + 30), feno = lf >= q1 && lf < q2; maos({}, [{ q: q1, mao: 'R', pega: 'haytuft' }, { q: q2, mao: 'R', larga: 'haytuft' }]); if (feno) mostra('haytuft#ninho2'); else mostra('haytuft#ninho', 'haytuft#ninho2');
    fica(FEMEA, MAE, FR - .6, 'rabbit_idle', lf * .35, true); fica(MACHO, PAI, FR + 1, 'rabbit_eat', lf * .8);
    camera(c, P(27.8, 30.9), zoom(lf, len, FE * 1.35, FE * 1.2), .47); },
  // T7: convite, com o pote de conserva na frente; pega o balde e sai para o cocho
  (lf, f, len, c) => { hora(8.85, 8.9); mostra('jarfoodred', 'log#toco'); const balde = P(28.0, 31.0), t0 = saiT7();
    const q = PN.clone().lerp(AGUA, clamp((lf - t0) * PASSO / dist(PN, AGUA)));
    ele(lf, f, q, lf < t0 ? vira(rumoDe(PN, MAE), rumoDe(PN, balde), lf / 18) : vira(rumoDe(PN, balde), rumoDe(PN, AGUA), (lf - t0 + 6) / 20), [[-4, 's_lootlow', { vel: .55 }], [34, 's_idle', { loop: true, mis: 20 }], [t0 - 3, 's_walk', { loop: true, mis: 10 }]]);
    maos({ R: lf >= 18 ? 'bucketwood_hand_fluid' : null }, []); if (lf < 18) mostra('jarfoodred', 'log#toco', 'bucketwood_hand_fluid');
    fica(MACHO, PAI, FR + 1, 'rabbit_eat', lf * .8, true); fica(FEMEA, MAE, FR - .6, 'rabbit_idle', lf * .5);
    camera(c, P(27.9, 30.6), zoom(lf, len, ME * 1.1, ME * 1.3), .46); },
  // T8: chega, põe água num cocho e feno no outro; a mãe vem comer
  (lf, f, len, c) => { hora(8.95, 9.0); const a = fimT7(), chegaA = Math.round(dist(a, AGUA) / PASSO), tq = chegaA + 20, sai = chegaA + 40, chega = sai + passos(AGUA, RACAO);
    const q = lf < sai ? vai(a, AGUA, lf, 0, chegaA) : vai(AGUA, RACAO, lf, sai, chega);
    const r = lf < sai ? vira(rumoDe(PN, AGUA), LADO, (lf - chegaA + 6) / 18) : lf < chega ? vira(LADO, rumoDe(AGUA, RACAO), (lf - sai + 4) / 16) : vira(rumoDe(AGUA, RACAO), LADO, (lf - chega) / 18);
    ele(lf, f, q, r, [[-6, 's_walk', { loop: true }], [chegaA - 2, 's_lootmid', { vel: .4, loop: false, mis: 14 }], [sai - 3, 's_walk', { loop: true, mis: 10 }], [chega - 2, 's_lootlow', { vel: .55, mis: 20 }], [chega + 26, 's_idle', { loop: true, mis: 18 }]]);
    maos({ R: lf < sai ? 'bucketwood_hand_fluid' : lf > sai + 8 && lf < chega + 14 ? 'haytuft' : null }, []); cochos(lf >= tq, lf >= chega + 14);
    if (lf >= sai) mostra('bucketwood_hand_fluid#largado', 'haytuft#chao'); else mostra('haytuft#chao');
    vaiB(FEMEA, MAE, COCHO_F, lf, 6, 'rabbit_eat', { fim: Math.PI - .3, acao: true }); fica(MACHO, PAI, Math.PI + .2, 'rabbit_eat', lf * .8, true);
    camera(c, meio(P(26, 29), P(27, 28.8), sm((lf - sai) / (chega - sai))), zoom(lf, len, ME * .95, ME * .85), .46); },
  // T9: pede calma; o zumbi chega na porteira, a fêmea dispara; ele vai até lá
  (lf, f, len, c) => { hora(9.1, 9.15); cochos(true, true); const tz = na(9, 'zumbi');
    const r = lf < len - 18 ? vira(LADO, rumoDe(RACAO, PORTAO), lf / 16) : vira(rumoDe(RACAO, PORTAO), 0, (lf - len + 18) / 18);
    ele(lf, f, vai(RACAO, PORTAO, lf, 0, len), r, [[-6, 's_walk', { loop: true }]]); maos({});
    fundo(ZH, lf, [{ de: { x: P(29.8, 36.6).x, z: P(29.8, 36.6).z }, ate: { x: P(27, 33.6).x, z: P(27, 33.6).z }, t0: 0 }], { bate: 'z_fenceclaw', vel: 3.9 / Math.max(30, tz + 24) });
    vaiB(FEMEA, COCHO_F, CANTO, lf, tz, 'rabbit_idle2', { corre: true, acao: true }); fica(MACHO, PAI, Math.PI + .2, 'rabbit_idle', lf * .8);
    camera(c, P(27, 31.2), zoom(lf, len, AB * .8, AB * .72), .46); som('zombierand1', { q: tz, causa: ZB.g, motivo: 'zumbi na porteira', db: -14 }); },
  // T10: por cima da porteira fechada: duas facadas e o corpo cai do lado de fora; a coelha encolhida no canto
  (lf, f, len, c) => { hora(9.2, 9.25); cochos(true, true); maos({ R: 'huntingknife' }, []);
    const h1 = na(10, 'perder') - 20, h2 = h1 + 30, golpe = [{ loop: false, mis: 8 }, { loop: true, mis: 10 }];
    ele(lf, f, PORTAO, 0, [[-6, 's_idle', { loop: true }], [h1, 's_attackknife01_hit', golpe[0]], [h1 + 22, 's_idle', golpe[1]], [h2, 's_attackknife01_hit', golpe[0]], [h2 + 22, 's_idle', golpe[1]]]);
    const cai = h2 + 6, n = PZ.clipLen('z_death'), zp = P(27, 33.45);
    const clip = lf < h1 + 6 ? ['z_fenceclaw', lf % (PZ.clipLen('z_fenceclaw') - 1), true] : lf < cai ? ['z_hit', Math.min(lf - h1 - 6, PZ.clipLen('z_hit') - 1), false] : ['z_death', Math.min(lf - cai, n - 1), false];
    pose(ZB, { x: zp.x, z: zp.z + .25 * sm((lf - cai) / 12), ry: Math.PI, clip }); ZB.g.scale.setScalar(ESC); ZB.g.visible = true; PZ.apoiar(ZB, 0);
    som('batSwing', { q: h1 + 2, causa: 'S', motivo: 'a faca corta o ar', db: -20 }); som('bathit', { q: cai, causa: ZB.g, motivo: 'a facada acerta o zumbi', db: -15 });
    fica(FEMEA, P(27.9, 31.2), FR, 'rabbit_idle2', lf * .6, true);
    camera(c, P(26.2, 33.4), zoom(lf, len, ME * .95, ME * .85), .46); },
  // T11: volta ao ninho cheio; nega que separe e faz carinho
  (lf, f, len, c) => { hora(9.6, 9.65); cochos(true, true); mostra('haytuft#ninho', 'haytuft#ninho2'); const t1 = passos(PORTAO, PN), tn = Math.max(na(11, 'Não'), t1 + 8), tm = Math.max(na(11, 'mama'), tn + 24), olha = rumoDe(PN, NINHO);
    const r = lf < t1 ? vira(0, rumoDe(PORTAO, PN), lf / 20) : lf < tm - 6 ? vira(rumoDe(PORTAO, PN), FR - .5, (lf - t1) / 22) : vira(FR - .5, olha, (lf - tm + 6) / 22);
    ele(lf, f, vai(PORTAO, PN, lf, 0, t1), r, [[-6, 's_walk', { loop: true }], [t1 - 2, 's_idle', { loop: true, mis: 14 }], [tn, 's_emoteno', { vel: 1, mis: 14 }], [tm - 6, 's_lootlow', { vel: .45, mis: 18, loop: true }]]); maos({ R: 'huntingknife' }, [{ q: t1 - 4, mao: 'R', larga: 'huntingknife' }]);
    fica(FEMEA, CANTO, FR - .6, 'rabbit_idle', lf * .8, true); filhotes(lf); fica(MACHO, PAI, FR, 'rabbit_eat', lf * .8);
    camera(c, P(27.9, 30.9), zoom(lf, len, FE * 1.2, FE * 1.1), .47); },
  // T12: a regra: o casal, a zona e os cochos
  (lf, f, len, c) => { hora(9.8, 9.85); cochos(true, true); mostra('haytuft#ninho');
    ele(lf, f, PN, vira(rumoDe(PN, NINHO), rumoDe(PN, CANTO), lf / 22), [[-60, 's_lootlow', { vel: .45, loop: true }], [24, 's_idle', { loop: true, mis: 22 }]]); maos({}); ZONA.visible = lf >= na(12, 'mesma');
    fica(FEMEA, CANTO, FR - .6, 'rabbit_eat', lf * .8, true); fica(MACHO, PAI, rumoDe(PAI, CANTO), 'rabbit_idle2', lf * .8, true); filhotes(lf);
    camera(c, P(27.6, 30.2), zoom(lf, len, ME * 1.1, ME), .46); },
  // T13: panela ou criação? dá de ombros, um filhote passa, acena; a câmera sobe
  (lf, f, len, c) => { hora(9.95, 10.0); cochos(true, true); mostra('trapbox', 'cookingpotground'); const tp = na(13, 'panela'), tc = na(13, 'criação');
    ele(lf, f, PN, vira(rumoDe(PN, CANTO), FR, lf / 22), [PARADO, [tp - 8, 's_emoteshrug', { vel: 1, mis: 14 }], [tc, 's_emotewavehi', { mis: 14 }]]); maos({}); if (lf >= tc) aceno();
    filhotes(lf); vaiB(FILHOTES[1], P(25.9, 32.2), P(29.6, 32.2), lf, tp, 'kitten_idle', { acao: true, clip: 'kitten_run' });
    fica(MACHO, PAI, FR, 'rabbit_eat', lf * .8, true); fica(FEMEA, CANTO, FR + .5, 'rabbit_idle', lf * .8, true);
    const k = sm((lf - tc - 16) / 45); camera(c, meio(PN, P(27.4, 30), k), lerp(ME * 1.05, AB * 1.4, k), .46); },
];
rodar(TOMADAS.map((fn, k) => (lf, f, len, c) => { window.__tomadaK = k; ambiente(); fn(lf, f, len, c); }), {
  antes: f => { M1.atualizar?.(f); M2.atualizar?.(f); },
  depois: () => { poePos(prendeFaca); if (COLO) noColo(...COLO); if (MAO) { const w = MAO; poePos(h => naTranca(w, h)); } } });
window.__E67 = { THREE, S, scene, PZ, M1, M2, P, F, ITENS, MACHO, FEMEA, FILHOTES };
