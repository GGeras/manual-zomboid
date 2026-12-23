// EP 63 — A revista vale um nível — cenas 3D. Roteiro: roteiros/ep63-revistas-receitas.md; decupagem: ep63.tomadas.json (9 tomadas).
// Lugar: a oficina do Sandbox (assets/sandbox/oficinaMetal.cena.json). T0–T1: uma luta só, do pátio para dentro, e o portão fechado na cara da horda.
// T2 prateleira, T3 bancada, T4–T7 bigorna e forja; T8 de volta ao portão, que segura os zumbis. O martelo que mata é o que forja.
import { THREE, PZ, S, Z, scene, U, burst } from './engine.js';
import { camOn, sombras, umaLuz, portaoTela } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pocaSangue, moscas } from './animacoes.js';
import { zumbiDoTraje } from './extra/zumbis.js';
import * as CL2 from './extra/clima2.js';
import { montarSandbox } from './cena.js';
import { preparaElenco, atua, vida } from './elenco.js';
import { rodar, palavra, prepara, seq, junto, maos, hora, luz, som, cenario, quem, aceno, encosta, lampiao, sm, mundoDoJogo, zumbiEm, horda, ritmo, CLIPES_HORDA_1H, PLANO } from './tomada.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara(...CLIPES_HORDA_1H, 's_read', 's_lootmid', 's_lootlow', 's_idle', 's_walk', 's_walknoaim1hand', 's_idlenoaim1hand', 's_idlehammer_surface', 's_emoteno', 's_emoteyes', 's_emoteundecided', 's_emotewavehi', 's_emotewipebrow');
await preparaElenco('z_doorbang', 'z_doorclaw', 'z_doorshoulder');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/oficinaMetal.cena.json');
delete CENA.clima;
// fora: forja elétrica, martelo e alicate errados (entram os da receita), móvel no caminho do portão
const FORA = new Set(['l0', 'l13', 'l14', 'l5', 'l6', 'l31', 'l33', 'l39', 'l40', 'l41', 'l42', 'l43', 'l44', 'l45', 'l48', 'l49', 'l54', 'l79', 'l80', 'l81', 'l82', 'l83', 'l84', 'l85', 'l110', 'l86', 'l87', 'l88']);
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item) && !FORA.has(o.uid));
const novo = (uid, item, x, z, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
novo('forja_fogueira', 'movel.crafted_01_61', 8, 6.4);   // Forja Primitiva: anel de pedra com brasa + bigorna de pedra (2 ladrilhos)
novo('caixa_red', 'movel.location_business_machinery_01_32', 5, 14, { rot: 2 });
const TOPO = .94;   // alto da bigorna (0,465 do toco + 0,47)
{ const u = id => CENA.objetos.find(o => o.uid === id); u('l4').y = .465; u('l17').x = 5.6; u('l20').x = 8.1; Object.assign(u('l36'), { x: 5.6, z: 8 }); }
[[7, 3]].forEach(([x, z]) => novo('janela_n' + x, 'movel.fixtures_windows_01_24', x, z));
novo('lampada', 'movel.lighting_outdoor_01_49', 19, 17);
novo('sucata', 'objeto.ironscrap', 12.0, 8.16, { y: TOPO });
novo('pinca', 'objeto.tongs', 12.0, 7.72, { y: TOPO });
novo('encabecar', 'objeto.headertool', 12.9, 9.1);
novo('pregos', 'objeto.nails', 12.0, 8.12, { y: TOPO });
novo('martelo', 'objeto.smithinghammer', 12.0, 7.92, { y: TOPO + .02 });
novo('revista', 'objeto.magazineground', 17.45, 3.64, { y: .84 });
novo('revista2', 'objeto.magazineground', 9.55, 3.2, { y: .72 });
novo('carvao3', 'objeto.charcoal_ground', 9.0, 8.7);
{ const u = id => CENA.objetos.find(o => o.uid === id); Object.assign(u('l1'), { x: 9.1, z: 9.3 }); Object.assign(u('l2'), { x: 9.6, z: 9.1 }); }
[['objeto.ironore', 9, 12.6], ['objeto.ironchunk', 12.7, 12.2], ['objeto.copperscrap', 8.3, 13.6], ['objeto.ironore', 13.3, 13.6]].forEach(([it, x, z], i) => novo('chao' + i, it, x, z));
// o terreno do mapa acaba em 34 × 28: grama e mata em volta, para a câmera aberta não mostrar o vazio
for (let x = -16; x < 50; x++) for (let z = -14; z < 46; z++) if (x < 0 || z < 0 || x >= 34 || z >= 28) CENA.pisos.push({ x, z, andar: 0, tex: 'grama' });
[[-3, 24], [-6, 17], [-4, 31], [2, 33], [7, 36], [13, 32], [19, 34], [26, 31], [-9, 27], [-5, 8], [-8, 1], [3, -4], [10, -6], [17, -4], [24, -6]].forEach(([x, z], i) => novo('mata' + i, 'vegetacao.arvore_riverbirch_jumbo', x, z));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x, y, Z0 + z);
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
// revista aberta no tamanho dela (scale .4 do jogo), não no do catálogo; toco mais estreito para ele ficar de pé junto da bigorna sem entrar na madeira
['revista', 'revista2'].forEach(u => porUid(u).scale.multiplyScalar(.52));
porUid('l3').scale.set(.74, .62, .95); porUid('l3').traverse(m => { ['h', 'tampo'].forEach(k => { if (typeof m.userData[k] === 'number') m.userData[k] *= .62; }); });
// a tábua do meio da prateleira é desenho do sprite do jogo: a revista apoia nela
porUid('revista').userData.semApoio = 'tábua desenhada da prateleira';
await PZ.loadIso();
const PORTAO = portaoTela(MAPA.C.G, 10, 16);   // vão x 10–14 da parede da frente (z 16)
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
window.__TILES.push((async () => { for (const c of ['ToolWeapon', 'Tool', 'RecipeResource']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const V = await Promise.all(ELENCO.map(([t, seed, g]) => zumbiDoTraje(t, scene, { seed, extra: { gasto: g } }))); V.forEach((v, k) => { if (Z[k + 1]) Z[k + 1].g.visible = false; Z[k + 1] = v; v.g.visible = false; umaLuz(v.g); }); })());
cenario(MAPA.C.G);
luz({ metade: 15, estacao: 'verao', sol: .75, solForte: true });
lampiao(porUid('forja_fogueira'), { item: 'fogueira', raio: 4 });
const FOGO = [0, 9].map(k => { const c = CL2.chama(k); c.m.scale.setScalar(.42); MAPA.C.G.add(c.m); return c; });
const FAISCA = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .03), new THREE.MeshBasicMaterial({ color: '#ffb347' })); m.visible = false; scene.add(m); return m; });

// ---------- gente ----------
const G1 = { sangue: { chest: 1, neck: .8, stomach: .7, larmr: .6, ulegl: .5 }, sujeira: .8 }, G2 = { sangue: { back: 1, head: .7, uarml: .8, llegr: .8 }, sujeira: .9 }, G3 = { sangue: { neck: 1, uarmr: .7, handl: .8, ulegr: .6 }, sujeira: 1 };
// Z[1..8] a horda da luta (nenhum repetido); Z[9..13] os que chegam atrás e ficam no portão; Z[14..17] corpos que já estavam no pátio
const ELENCO = [['MetalWorker_M', 3, G1], ['Waiter_Diner_F', 4, G2], ['Farmer_M', 5, G3], ['ConstructionWorker_M', 7, G1], ['Biker_M', 9, G2], ['Nurse_F', 2, G3], ['Trucker_M', 8, G1], ['DressNormal_F', 22, G2],
  ['Mechanic_M', 6, G1], ['HonorStudent_F', 16, G3], ['Fossoil_M', 23, G2], ['Chef_M', 11, G1], ['GigaMart_Employee_F', 19, G2],
  ['Postal_M', 6, G2], ['Camper_F', 12, G1], ['Hunter_M', 18, G3], ['Evacuee_F', 14, G2]];
const MARTELO = 'smithinghammer', REVISTA = 'magazine', PINCA = 'tongs';
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const SUL = 0, LESTE = Math.PI / 2, NORTE = Math.PI, FRENTE = Math.PI / 4;
const camera = (c, x, z, h) => camOn(c, x, z, h, .45);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));

// ---------- sangue, corpos e sons ----------
const MOSCAS = moscas(40), POCAS = {}, MEDIDO = {};
for (let i = 1; i <= 17; i++) POCAS[i] = [.9, 1.25].map((k, j) => { const g = pocaSangue(0, 0, k); g.rotation.y = i * 1.3 + j * 2; umaLuz(g); g.visible = false; return g; });
const poca = (z, i, chave, u, final) => { const V = MEDIDO[chave] ??= (() => { final(); z.g.updateMatrixWorld(true); PZ.sync(z); z.g.updateMatrixWorld(true); return ['Bip01_Head', 'Bip01_Spine1'].map(n => z.pz.bones[n].getWorldPosition(new THREE.Vector3())); })();
  POCAS[i].forEach((g, k) => { const c = clamp((u - 22 - k * 6) / 60); g.visible = c > 0; g.position.set(V[k].x, 0, V[k].z); g.crescer(c); }); return V[1]; };
const sangue = (g, u, E, ry) => { if (g.tipo !== 'empurra') burst(E.x, g.tipo === 'chao' ? .2 : 1.1, E.z, u, g.tipo === 'bate' ? 8 : 14, 3 + g.t % 37, ry, .4); };
const sons = (g, l, z) => { if (g.tipo === 'empurra') return; som('batSwing', { q: Math.max(0, l - 5), causa: 'S', motivo: 'o martelo corta o ar', db: -24 });
  som('melee_hit_small_hammer_heavy_01', { q: l, causa: g.tipo === 'chao' ? 'S' : z.g, motivo: 'o martelo acerta o zumbi', db: -15 }); };
const morto = (z, u, i, final) => { const k = Z.indexOf(z); poca(z, k, 'A' + k, u, final); };
const passos = len => { for (let q = 0; q < len - 14; q += 6) som('PZ_FootSteps_Concrete_01', { q, causa: 'S', motivo: 'passo dele no concreto', db: -23 }); };

// ---------- a luta: do pátio para dentro da oficina, uma só, T0–T1; em "travada" ele empurra o portão, em "não" nega ----------
const MORTE_FRENTE = { morte: 'z_deathleft' };
const A = horda({ mao: 1, tomadas: [0, 1], p0: P(11.35, 21.3), estar: { gesto: 's_shove', p: P(11.35, 13.75) }, vr: .038, rumo: SUL, leque: .14, zumbis: () => [1, 2, 3, 4, 5, 6, 7, 8].map(i => Z[i]), sangue, sons, morto,
  golpes: ({ q }) => { const L = ritmo(14, q(0, 'zero'), [q(0, 'carvão'), q(0, 'forja')], 50);
    const G = L.map((t, i) => [t, 'mata', { ang: [-.9, .12, .55, .08][i % 4] }]); G.push([q(1, 'travada') + 8, 'gesto', { clip: 's_shove', recua: 34 }], [q(1, 'não') - 8, 'gesto', { clip: 's_emoteno', vel: 1.2 }]); return G; } });
const ABERTO = 1.2;   // folha da esquerda aberta para dentro; a da direita já está fechada
const tPortao = () => A.plano().G.find(g => g.clip === 's_shove').t;
const portao = t => PORTAO.abre(ABERTO * (1 - sm((t - tPortao() + 1) / 13)), 0);

// os cinco que vinham atrás: andam pelo pátio desde a T0 e batem na tela quando o portão fecha
const VAGAS = [[10.35, 'z_doorbang'], [12.6, "z_doorclaw"], [13.1, 'z_doorbang'], [13.75, 'z_doorclaw'], [14.6, 'z_idle']];
const DE = [[8.4, 26], [13.4, 28.6], [14.4, 27.2], [15.2, 21], [16.6, 26]];
// cada um sai na hora certa para chegar à tela logo depois que ela fecha (nunca alcança quem recua)
const ANDAM = {}, chegam = t => VAGAS.forEach(([x, bate], k) => { const [a, b] = DE[k], z = k === 4 ? 17.6 : 16.62, vai = { vai: { ...xz(P(x, z)), ry: NORTE } }, o = { em: { ...xz(P(a, b)), ry: NORTE }, semente: 5 + k * 3 };
  const n = ANDAM[k] ??= atua(Z[9 + k], 0, [vai], o).fim, sai = Math.max(1, Math.round(tPortao() + 16 + k * 9 - n));
  atua(Z[9 + k], Math.max(0, t), [{ faz: 'z_idle', loop: true, dur: sai }, vai, { faz: bate, loop: true, dur: 1e6 }], o); });
const xz = p => ({ x: p.x, z: p.z });
const caidos = () => [...A.plano().ZS.map(z => { const e = z.ev[z.ev.length - 1]; return { x: e.E.x - Math.sin(e.ry) * .9, z: e.E.z - Math.cos(e.ry) * .9, ry: 0 }; }), ...MORTOS.map(([, p]) => ({ x: p.x, z: p.z, ry: 0 }))];
// depois: a vida deles no portão continua sozinha, no relógio do vídeo
const cerco = (lf, f) => vida(lf, f, { zumbis: [9, 10, 11, 12, 13].map(i => Z[i]), semente: 4, corpos: caidos(), come: false, area: { x0: X0 + 12.6, x1: X0 + 16, z0: Z0 + 17.2, z1: Z0 + 21 }, portas: [10.4, 12.3, 13, 13.7].map(x => ({ ...xz(P(x, 16.55)), ry: NORTE })), longe: [{ ...xz(P(12, 8)), r: 3 }] });
const batidas = (len, qs) => qs.forEach((q, i) => { if (q < len - 12) som(['thump1', 'thump2', 'thumpa1'][i % 3], { q, causa: PORTAO.g, motivo: 'zumbi batendo na tela do portão', db: -24 }); });
const MORTOS = [[14, P(17.4, 21.8), .6, 'z_death'], [15, P(8.4, 19.4), 2.4, 'z_deathleft'], [16, P(19.2, 24.4), -1.1, 'z_deathleft'], [17, P(7.2, 23.2), 2.1, 'z_death']];
const mortos = f => MORTOS.forEach(([i, p, ry, clip]) => { const final = () => zumbiEm(Z[i], p, ry, [[-90, clip]], { fundo: true }); final(); const v = poca(Z[i], i, 'M' + i, 200, final); MOSCAS(v.x, v.z, f + i * 37, 7, .7); });

// ---------- pontos de trabalho ----------
const mostraObj = (uid, v) => { const o = porUid(uid); if (o) o.visible = v; };
// objetos da bigorna e da prateleira: cada tomada diz o que está à vista
const mesa = (o = {}) => { mostraObj('sucata', o.sucata ?? true); mostraObj('pinca', o.pinca ?? true); mostraObj('pregos', !!o.pregos); mostraObj('encabecar', o.encabecar ?? true); mostraObj('martelo', !!o.martelo); mostraObj('revista', !!o.revista); mostraObj('revista2', !!o.revista2); };
const REV_PRAT = P(17.95, 4.12, .84), E_PRAT = encosta('s_lootmid', REV_PRAT, { ry: -NORTE * .82, mao: 'L' });
// a revista fica a 12 cm da borda da bancada; ele para com o quadril a 35 cm dela e a mão termina o caminho (IK)
const REV_BANC = P(10.1, 3.84, .76), E_BANC = encosta('s_lootmid', P(10.1, 3.92, .88), { ry: 2.6, mao: 'L' });
const BIG = P(12.1, 8.45, .8), E_BIG = encosta('s_lootmid', P(11.94, 8.45, .94), { ry: LESTE, mao: 'L' }), CARV = P(10.1, 9.6, .2), E_CARV = encosta('s_lootlow', CARV, { ry: -LESTE * .4 });
// trilho: chaves [quadro, ponto, rumo?]; sem rumo, olha para onde anda. O caminho é a média de ± 10 quadros: arranca e para em rampa e faz a curva redonda; o giro é limitado
const trilhoEm = (K, t) => { let i = 0; while (i + 1 < K.length && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1] || a, k = clamp((t - a[0]) / Math.max(1, b[0] - a[0]));
  return { x: lerp(a[1].x, b[1].x, k), z: lerp(a[1].z, b[1].z, k), alvo: b[2] ?? null, atual: a[2] ?? null, anda: Math.hypot(a[1].x - b[1].x, a[1].z - b[1].z) > .05, dir: Math.atan2(b[1].x - a[1].x, b[1].z - a[1].z), falta: b[0] - t }; };
const media = (K, t, R) => { let x = 0, z = 0, n = 0; for (let d = -R; d <= R; d++) { const e = trilhoEm(K, t + d); x += e.x; z += e.z; n++; } return new THREE.Vector3(x / n, 0, z / n); };
const trilho = (lf, K) => { const quer = t => { const e = trilhoEm(K, t); return e.anda && (e.falta > 12 || e.alvo == null) ? e.dir : e.alvo ?? e.atual; };
  let r = quer(0) ?? 0, v = 0; for (let t = 1; t <= lf; t++) { const d = quer(t); if (d == null) continue; const e = Math.atan2(Math.sin(d - r), Math.cos(d - r)); v = lerp(v, clamp(e * .22, -.13, .13), .35); r += v; } return { p: media(K, lf, 10), ry: r }; };
const olho = (lf, K) => media(K, lf, 26);   // a câmera anda mais macio que ele
const folheia = (qs, n = 'player_reading_book_page_flip_01') => qs.forEach(q => som(n, { q, causa: 'S', motivo: 'ele mexe na revista', db: -20 }));

const TOMADAS = [
  // T0 gancho: do alto, a oficina com a forja acesa e a horda vindo pelo pátio; desce até ele, que recua para o portão batendo com o martelo
  (lf, f, len, c) => { hora(13, 13.05); mesa(); const t = A.t(lf); A.cena(lf, f); chegam(t); portao(t); maos({ R: MARTELO }); passos(len); const m = A.centro(lf, .9), k = sm(lf / 80);
    camera(c, lerp(X0 + 10, m.x, k), lerp(Z0 + 14.5, m.z, k), lf < 80 ? zoom(lf, 80, GE * 1.55, GE * .92) : lerp(GE * .92, AB * 1.18, sm((lf - 80) / (len - 80)))); },
  // T1: o último cai na entrada; ele recua, empurra o portão em "travada" e nega em "não"; os outros batem na tela
  (lf, f, len, c) => { hora(13.06, 13.1); mesa(); const t = A.t(lf); A.cena(lf, f); chegam(t); portao(t); maos({ R: MARTELO }); passos(len); const g = tPortao() - (t - lf);
    som('thumpsqueak1', { q: g + 1, causa: PORTAO.g, motivo: 'o portão de tela fecha', db: -17 }); batidas(len, [g + 70, g + 104, g + 131]);
    const m = A.centro(lf, 1.2); camera(c, m.x + .25, m.z, zoom(lf, len, AB * .84, AB * .92)); },
  // T2: a sala das prateleiras (o martelo já está no inventário); tira a revista, lê e confirma
  (lf, f, len, c) => { hora(13.15, 13.2); const tr = Math.max(34, palavra(2, 'revista') - 4), tl = Math.max(tr + 74, palavra(2, 'dezessete') - 12), ty = palavra(2, 'habilidade') - 4, LE = P(18.9, 5.9);
    const K = [[-10, P(19.2, 6.4)], [tr - 14, E_PRAT.p, E_PRAT.ry], [tl - 34, E_PRAT.p, E_PRAT.ry], [tl - 2, LE, FRENTE], [len + 40, LE, FRENTE]], { p, ry } = trilho(lf, K);
    seq(lf, f, p, ry, [[0, 's_walk', { loop: true }], [tr - 8, 's_lootmid', { vel: 1.2, alvo: REV_PRAT, mao: 'L', q0: 30 }], [tl - 36, 's_walk', { loop: true }], [tl, 's_read', { vel: .6, loop: true }]], { semGesto: true, semGiro: true });
    if (lf >= ty) junto('s_emoteyes', ty, ty + 44, { parte: 'cabeca', vel: 1 });
    const pega = tr + 12; mesa({ revista: lf < pega }); maos({}, [{ q: pega, mao: 'L', pega: REVISTA }]);
    som('player_rummage_in_inventory_loop_02', { q: tr, causa: 'S', motivo: 'a mão tira a revista da prateleira', db: -22 }); som('player_reading_book_open_01', { q: tl + 4, causa: 'S', motivo: 'ele abre a revista', db: -19 }); folheia([tl + 70]);
    const o = olho(lf, K); camera(c, o.x - .2, o.z - .1, zoom(lf, len, AB * .8, ME * .98)); },
  // T3: lê na bancada; larga no "meio", pega de volta em "recomeça" e relê do começo
  (lf, f, len, c) => { hora(13.35, 13.4); const LER = 1.72, tm = palavra(3, 'meio') - 8, tp = palavra(3, 'recomeça') - 6, q1 = tm + 24, q2 = tp + 20, tz = q2 + 16;
    seq(lf, f, E_BANC.p, lerp(LER, E_BANC.ry, sm((lf - tm + 38) / 26)), [[0, 's_read', { q0: 40, vel: .6, loop: true }], [tm, 's_lootmid', { vel: 1.2, alvo: REV_BANC, mao: 'L', q0: 30 }], [q2 - 22, 's_lootmid', { vel: 1.2, alvo: REV_BANC, mao: 'L', q0: 30 }], [tz, 's_read', { vel: .6, loop: true }]], { semGesto: true, semGiro: true });
    if (lf >= q1) junto('s_emoteno', q1 + 6, q1 + 44, { parte: 'cabeca', vel: 1.4 });
    mesa({ revista2: lf >= q1 && lf < q2 }); maos({ L: REVISTA }, [{ q: q1, mao: 'L', larga: REVISTA }, { q: q2, mao: 'L', pega: REVISTA }]);
    folheia([14]); som('player_reading_magazine_close_01', { q: q1, causa: 'S', motivo: 'ele larga a revista na bancada', db: -18 }); som('player_reading_book_open_01', { q: tz + 4, causa: 'S', motivo: 'ele abre a revista de novo', db: -19 });
    camera(c, E_BANC.p.x + .1, E_BANC.p.z + .1, zoom(lf, len, ME * 1.08, FE * 1.12)); },
  // T4: chega à bigorna (a revista foi para o inventário); pega a pinça em "prego", fica em dúvida em "zero"
  (lf, f, len, c) => { hora(13.7, 13.75); A.corpos(); portao(1e4); cerco(lf, f); const tp = palavra(4, 'prego') - 4, tz = palavra(4, 'zero') - 10, chega = Math.min(tp - 16, 58), pin = tp + 20, solta = tz - 6;
    const K = [[-10, P(10.75, 6.2)], [chega, E_BIG.p, LESTE], [len + 40, E_BIG.p, LESTE]], { p, ry } = trilho(lf, K);
    seq(lf, f, p, ry, [[0, 's_walk', { loop: true }], [chega + 4, 's_lootmid', { mis: 14, vel: 1, alvo: BIG, mao: 'L', q0: 10 }], [tz, 's_emoteundecided', { vel: 1.3 }]], { semGesto: true, semGiro: true });
    mesa({ pinca: lf < pin || lf >= solta }); maos({}, [{ q: pin, mao: 'L', pega: PINCA }, { q: solta, mao: 'L', larga: PINCA }]);
    som('player_rummage_in_inventory_loop_02', { q: pin - 4, causa: 'S', motivo: 'a mão pega a pinça', db: -22 });
    const o = olho(lf, K); camera(c, o.x + .1, o.z + .9, zoom(lf, len, AB * 1.12, AB * 1.04)); },
  // T5 VIRADA: nega com a revista na mão, guarda, junta o carvão e volta com o martelo; em "escuro" nega com a cabeça
  (lf, f, len, c) => { hora(13.95, 14); A.corpos(); portao(1e4); cerco(lf, f); const tn = palavra(5, 'Não') - 4, ti = palavra(5, 'inventário') - 20, tr = ti + 88, te = palavra(5, 'Só'), volta = tr + 104;
    const K = [[0, E_BIG.p, LESTE], [ti + 14, E_BIG.p, LESTE], [tr - 24, E_CARV.p, E_CARV.ry], [tr + 46, E_CARV.p, E_CARV.ry], [volta, E_BIG.p, LESTE], [len + 40, E_BIG.p, LESTE]], { p, ry } = trilho(lf, K);
    seq(lf, f, p, ry, [[0, 's_idle', { loop: true }], [6, 's_read', { q0: 60, vel: .5, loop: true }], [tn, 's_emoteno', { vel: 1.4 }], [Math.min(ti, tn + 40), 's_idle', { mis: 10, loop: true }], [ti + 12, 's_walk', { loop: true }], [tr - 4, 's_lootlow', { mis: 18, vel: 1.4, alvo: CARV }], [tr + 40, 's_walknoaim1hand', { mis: 20, loop: true }], [volta + 2, 's_idlenoaim1hand', { mis: 14, loop: true }]], { semGesto: true, semGiro: true });
    if (lf >= te) junto('s_emoteno', Math.max(te, volta + 4), Math.max(te, volta + 4) + 50, { parte: 'cabeca', vel: 1 });
    mesa(); mostraObj('l2', lf < tr + 14);
    maos({ L: REVISTA }, [{ q: ti + 4, mao: 'L', larga: REVISTA }, { q: tr + 48, mao: 'R', pega: MARTELO }]);
    som('player_reading_magazine_close_01', { q: ti + 3, causa: 'S', motivo: 'ele fecha e guarda a revista', db: -18 }); som('player_rummage_in_inventory_loop_02', { q: tr + 8, causa: 'S', motivo: 'ele junta o carvão', db: -22 }); passos(len);
    const o = olho(lf, K); camera(c, o.x + .15, o.z + .2, zoom(lf, len, ME * .98, ME * 1.05)); },
  // T6: martela; a cada batida, faísca; em "saem" os pregos aparecem na bigorna e ele confirma
  (lf, f, len, c) => { hora(14.1, 14.15); A.corpos(); portao(1e4); cerco(lf, f); const ts = palavra(6, 'saem') - 2, V = .7, N = PZ.clipLen('s_idlehammer_surface') - 1, per = N / V;
    seq(lf, f, E_BIG.p, LESTE, [[0, 's_idlenoaim1hand', { loop: true }], [8, 's_idlehammer_surface', { loop: true, vel: V, acao: 'TA:HammerMetalStanding' }], [ts, 's_idlenoaim1hand', { mis: 14, loop: true }]], { semGesto: true, semGiro: true });
    if (lf >= ts) junto('s_emoteyes', ts + 14, ts + 60, { parte: 'cabeca', vel: 1 });
    mesa({ pinca: false, sucata: lf < ts, pregos: lf >= ts }); maos({ R: MARTELO, L: PINCA });
    for (let n = 0; n * per + 30 < ts; n++) { const q = 8 + Math.round(n * per + BATE / V); som('player_crafting_smash_metal_dry_0' + (1 + n % 2), { q, causa: 'S', motivo: 'o martelo bate no metal', db: -17 }); faisca(lf - q, n); }
    som('player_crafting_smash_metal_stop_01', { q: ts, causa: 'S', motivo: 'fim da receita: surgem os pregos', db: -16 });
    camera(c, E_BIG.p.x - .05, E_BIG.p.z + .5, zoom(lf, len, FE * 1.1, FE * 1.02)); },
  // T7: resumo: pousa as ferramentas, abre a revista em "leia", guarda em "guarde", junta os pregos em "pregos" e pega o martelo de volta
  (lf, f, len, c) => { hora(14.2, 14.24); A.corpos(); portao(1e4); cerco(lf, f); const tl = Math.max(46, palavra(7, 'leia') - 6), tg = palavra(7, 'guarde') - 4, tp = Math.max(tg + 24, palavra(7, 'pregos') - 12);
    seq(lf, f, E_BIG.p, LESTE, [[0, 's_idlenoaim1hand', { loop: true }], [14, 's_lootmid', { mis: 16, vel: 1.3, alvo: BIG, mao: 'L', q0: 32 }], [tl, 's_read', { q0: 10, vel: .6, loop: true }], [tg, 's_idle', { mis: 10, loop: true }], [tp, 's_lootmid', { vel: 1.2, alvo: BIG, mao: 'L', q0: 30 }], [tp + 44, 's_idlenoaim1hand', { mis: 14, loop: true }]], { semGesto: true, semGiro: true });
    const pou = 34, jun = tp + 20; mesa({ sucata: false, pregos: lf < jun, pinca: lf >= pou, martelo: lf >= pou && lf < tp + 50 }); maos({ R: MARTELO, L: PINCA }, [{ q: pou, mao: 'R', larga: MARTELO }, { q: pou, mao: 'L', larga: PINCA }, { q: tl, mao: 'L', pega: REVISTA }, { q: tg + 6, mao: 'L', larga: REVISTA }, { q: tp + 50, mao: 'R', pega: MARTELO }]);
    som('player_reading_magazine_close_01', { q: tg + 5, causa: 'S', motivo: 'ele fecha e guarda a revista', db: -18 }); som('player_rummage_in_inventory_loop_02', { q: jun - 4, causa: 'S', motivo: 'a mão junta os pregos', db: -22 });
    camera(c, E_BIG.p.x + .15, E_BIG.p.z + .8, zoom(lf, len, AB * 1.14, AB * 1.08)); },
  // T8: de frente para o portão, recua de martelo na mão; acena em "Manda"; a câmera sobe e mostra a oficina inteira e a horda na tela
  (lf, f, len, c) => { hora(14.25, 14.3); A.corpos(); portao(1e4); cerco(lf, f); mesa({ sucata: false, pinca: true }); const tm = palavra(8, 'Manda') - 6, a = P(11.9, 12.9), b = P(11.7, 10.4), k = clamp(lf / (len - 24)), px = lerp(a.x, b.x, k), pz = lerp(a.z, b.z, k), u = sm((lf - tm) / Math.max(1, len - tm - 20));
    seq(lf, f, new THREE.Vector3(px, 0, pz), SUL + .25 * sm((lf - tm + 12) / 14), [[0, 's_walkbwdaim1hand', { loop: true }]], { novo: true, semGesto: true, semGiro: true });
    if (lf >= tm - 8) { junto('s_emotewavehi', tm, len - 6, { parte: 'bracoE', vel: .9 }); aceno(); }
    maos({ R: MARTELO }); passos(len); batidas(len, [10, 46, 80]);
    camera(c, lerp(px + .2, X0 + 11.4, u), lerp(pz + .8, Z0 + 13.2, u), lerp(zoom(lf, len, ME * 1.05, ME * 1.12), GE * 1.2, u)); },
];
const BATE = 14;   // quadro do s_idlehammer_surface em que a cabeça do martelo chega embaixo
function faisca(u, n) { if (u < 0 || u > 12) return; FAISCA.forEach((m, i) => { const a = i * 2.4 + n, v = .5 + ((i * 7 + n) % 5) * .16, t = u / 30; m.visible = true; m.position.set(BIG.x + .26 + Math.cos(a) * v * t, TOPO + .05 + (1.1 + (i % 4) * .35) * t - 4.9 * t * t, BIG.z + Math.sin(a) * v * t); m.scale.setScalar(1 - u / 13); }); }
rodar(TOMADAS.map(fn => (lf, f, len, c) => { fn(lf, f, len, c); mortos(f); }), { antes: f => { MOSCAS.zera(); FAISCA.forEach(m => { m.visible = false; }); Object.values(POCAS).flat().forEach(g => { g.visible = false; }); mostraObj('l2', true);
  FOGO.forEach((c, i) => { c.em(8.35 + i * .25, .22, 6.9 + i * .05); c.set(f); }); MAPA.atualizar?.(f); Z.forEach(z => { z.g.visible = false; }); } });
window.__E63 = { ANDAM, tPortao, P, porUid, S, Z, scene, THREE, PZ, A, MAPA, PORTAO, E_BIG, E_BANC, E_PRAT, E_CARV, BIG };
