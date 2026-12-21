// EP 60 — O peixe que valia 60 e deu 15 — cenas 3D. Roteiro: roteiros/ep60-peixe-quinze.md; decupagem: ep60.tomadas.json (11 tomadas).
// 20/12 (Bruno): a T9 antiga (cabana/TV) saiu (teto de 75 s); o episódio passou para o KIT ÚNICO projeto/tomada.js: clipe pela ação do jogo
// (acao-clipe.json), mão de contato no alvo (contato.json), item certo em cada mão (malha de mão do jogo; ISPickupFishAction: a vara fica
// na direita, o peixe e o lixo entram na esquerda), hora/sol/lampião, enquadramento entre o título e as modais e sons no quadro do evento.
// Aqui só ficam o lugar, os pontos, os efeitos de água e linha, e os tempos — presos à palavra (palavra()) e ao fim da tomada (cabe()).
// Lugar: o lago do Sandbox (assets/sandbox/lago.cena.json): ponta do píer (T0–T3, T9–T10), praia (T4–T5) e acampamento da beira (T6–T8).
import { THREE, PZ, S, scene, prop, U, cam } from './engine.js';
import { camOn, sombras, umaLuz, semAtravessar } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq, maos, hora, luz, lampiao, som, cenario, quem, encosta, maoEm, malhaDaMao, sm, CAMV, mundoDoJogo, TAM_K, ESC, tamanho, peixeNoChao, PLANO, expr, atravessa, pontaPara, aposPose } from './tomada.js';
const { clamp, lerp, face } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara('Fishing:idle', 'Fishing:cast', 'Fishing:strike', 'Fishing:pickup', 'Fishing:pickuptrash', 'Loot', 's_idle', 's_walk',
  's_emotethumbsdown', 's_emoteno', 's_emoteundecided', 's_thumbsup', 's_emotewavebye');

// ---------- lugar: o lago, sem pessoas; objetos da pescaria em cada ponto ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/lago.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
// autorrevisão 18/12: o lampião do píer (l10) vai para a ponta, junto da caixa de pesca e dele (decupagem T0/T10: "nas tábuas do píer");
// longe (22,2; 29) ele não iluminava o assunto à noite (portão 1)
Object.assign(CENA.objetos.find(o => o.uid === 'l10'), { x: 25.8, z: 29.38 });   // 20/12: do lado da câmera (antes atrás dele: o rosto ficava sem luz à noite)   // 19/12 (Bruno: "objetos em cima da água"): nas tábuas, não na borda
Object.assign(CENA.objetos.find(o => o.uid === 'l2'), { x: 25.95, z: 28.7 });
Object.assign(CENA.objetos.find(o => o.uid === 'l6'), { x: 25.75, z: 27.35 });   // 21/12: o robalo da T0 deitado perto do 2º ponto (T2 no quadro fechado)
Object.assign(CENA.objetos.find(o => o.uid === 'l9'), { x: 23.9, z: 27.2 });
Object.assign(CENA.objetos.find(o => o.uid === 'l5'), { x: 24.2, z: 26.4 });   // 19/12 (06 s): o balde saiu de trás do peixe na mão (T0–T1)   // 19/12: a rede saiu de baixo dos pés dele (ponta do píer)   // a vara do mapa vira a dele, pousada ao lado quando tira o peixe (T0–T1)
const novo = (uid, item, x, z, giro, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: o.rot || 0, w: o.w || 1, d: o.d || 1, giro, ...(o.y != null && { y: o.y }) });
novo('e1', 'objeto.tacklebox_ground', 25.45, 28.9, [0, 25, 0]);          // caixa de pesca na ponta do píer (21/12: a 0,85 m dele, cabe no plano fechado da T1)
novo('e2m', 'movel.furniture_tables_low_01_13', 8, 10, undefined, { rot: 3 });   // 19/12 (Bruno: "ajuste a orientação do móvel da TV"): a frente do rack (prateleira) para o mesmo lado da tela                   // 19/12 (Bruno: "TV voando"): o desenho da TV do jogo fica na altura de um móvel → a mesinha do jogo embaixo
novo('e2', 'movel.appliances_television_01_0', 8, 10);                    // TV na cabana (frente para leste)
novo('e3', 'objeto.fishingbasket_ground', 15.0, 19.2, [0, 20, 0]);      // acampamento: cesto de pesca, ao alcance dele (T7 põe, T8 tira o peixe)
novo('e4', 'objeto.cooler_ground', 16.35, 19.0, [0, -15, 0]);             // acampamento: caixa térmica (lampião em cima)
novo('e5', 'objeto.bluegill_ground', 11.75, 27.75, [0, 60, 0]);           // praia: os pequenos da margem
novo('e6', 'objeto.bluegill_ground', 12.05, 28.05, [0, 140, 0]);   // 19/12: na areia (antes na água)
// R23 (Bruno 19/12: "cenário com a vida do lugar"): beira de lago no jogo tem mato, pedra e galho. Por ladrilho, sorteio fixo: grama = tufo de
// grama 3D, dente-de-leão, urtiga e plantas do jogo (desenho); terra = pedra, galho, pinha; areia da praia = pedra, pedra chata, galho trazido
// pela água. Nada na água nem nas tábuas do píer; longe dos objetos, dos pontos dele e do caminho da praia (PRAIA_SAI → PRAIA → BEIRA)
{ let sem = 6011; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; }, pick = a => a[Math.floor(rnd() * a.length)];
  const OC = CENA.objetos.filter(o => /^(animal|objeto|movel)\./.test(o.item)).map(o => [o.x, o.z]), POSTOS = [];   // POSTOS: os do R23 já postos (21/12: pedra dentro do galho)
  const PTS = [[26.3, 29.05], [15.45, 18.75], [16.65, 17.55], [15.4, 19.6], [11.85, 28.75], [15.9, 29.4], [11.75, 25.9], [9.75, 8.95], [10.4, 10.6], [14.7, 20.45]];
  const seg = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - t * dx, z - az - t * dz); };
  const livre = (x, z) => OC.every(([a, b]) => Math.hypot(a - x, b - z) > .9) && POSTOS.every(([a, b]) => Math.hypot(a - x, b - z) > .45) && PTS.every(([a, b]) => Math.hypot(a - x, b - z) > 1.0)
    && seg(x, z, [11.75, 25.9], [11.85, 28.75]) > .9 && seg(x, z, [11.85, 28.75], [15.9, 29.4]) > .9;
  const molhado = new Set(CENA.pisos.filter(p => /agua|tabuas/.test(p.tex)).map(p => p.x + ',' + p.z));
  const beira = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => molhado.has((i + a) + ',' + (j + b)));
  let n = 0; CENA.pisos.filter(p => p.x >= 3 && p.x <= 33 && p.z >= 5 && p.z <= 35 && !p.andar && !molhado.has(p.x + ',' + p.z)).forEach(p => {
    const g = /grama/.test(p.tex) && !/terra/.test(p.tex), areia = /areia/.test(p.tex), terra = !g && !areia;
    const vezes = g ? (rnd() < .55 ? 1 + (rnd() < .35) : 0) : areia ? (rnd() < (beira(p.x, p.z) ? .65 : .4) ? 1 + (rnd() < .3) : 0) : (rnd() < .6 ? 1 + (rnd() < .3) : 0);
    // 19/12 (31 s: pedra e galho na água): o ladrilho (i, j) é centrado em i, j ([i − 0,5; i + 0,5]); antes o sorteio ia de i + 0,2 a i + 0,8 e caía no vizinho (água)
    for (let k = 0; k < vezes; k++) { const x = p.x - .3 + rnd() * .6, z = p.z - .3 + rnd() * .6; if (!livre(x, z)) continue;
      const it = g ? (rnd() < .7 ? 'objeto.grasstuft' : pick(['objeto.dandelion_ground', 'objeto.nettles_ground'])) : areia ? pick(['objeto.stone', 'objeto.flatstone', 'objeto.flatstone', 'objeto.treebranch'])
        : pick(['objeto.stone', 'objeto.treebranch', 'objeto.pinecone', 'objeto.grasstuft']);
      if (catalogo[it]) { novo('r23_' + n++, it, x, z, [0, Math.round(rnd() * 360), 0]); POSTOS.push([x, z]); } }
    if (g && rnd() < .2 && livre(p.x, p.z)) { const v = 'vegetacao.d_plants_1_' + pick([0, 1, 2, 3, 8, 9, 16, 17]); if (catalogo[v]) novo('r23p' + n++, v, p.x, p.z); } }); }
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
semAtravessar(MAPA.C.G, /^r23/);   // 19/12: nada do R23 atravessa cerca ou parede
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);
const ITEM = Object.fromEntries(CENA.objetos.map(o => [o.uid, o.item.split('.')[1]]));
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
umaLuz(MAPA.C.G);   // 19/12 (Bruno: "todos os elementos com a iluminação reagindo igualmente"): antes luzSandbox só em piso/parede/mato/eletro; móveis, bancos e mesa ficavam acesos à noite
sombras(MAPA.C.G); sombras(S.g);
// ESCALA DO JOGO (Bruno 21/12, "o mundo cresce ×1,29"): objeto de malha e bicho do mapa no tamanho LINEAR do jogo (kit mundoDoJogo:
// tamanho_jogo.json, malha × scale do model × 1,5; pipeline/pz/tamanho_jogo.py), o personagem na escala 1,5 (0,60 do andar) e a câmera
// aproximando 1/0,81: o desenho (piso, cerca, móvel, árvore) fica 29% maior em volta dele, como no jogo.
// Peixe no chão: como no jogo, o model de chão × comprimento/100 (kit peixeNoChao, Fish.lua setWorldScale): robalo de 30 cm (o dos 60 de XP),
// bluegill pequeno de 12 cm (o bluegill vai até 20 cm; pequeno = até 13)
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
const TAM = { largemouthbass_ground: peixeNoChao('largemouthbass_ground', 30), bluegill_ground: peixeNoChao('bluegill_ground', 12) };
const _v = new THREE.Vector3(), _b = new THREE.Box3();
const medeEscala = (o, t) => { const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); _b.setFromObject(o).getSize(_v); o.rotation.copy(r);
  const m = Math.max(_v.x, _v.y, _v.z); if (m > .001) o.scale.multiplyScalar(t / m); o.updateMatrixWorld(true); };
MAPA.C.G.children.forEach(o => { const t = TAM[ITEM[o.userData.uid]]; if (t) medeEscala(o, t * TAM_K); });
// apoio: base de cada objeto solto no piso (y .012 do chão da Sandbox)
const apoia = (o, y = .012) => { o.updateMatrixWorld(true); _b.setFromObject(o); o.position.y += y - _b.min.y; o.updateMatrixWorld(true); };
['e1', 'e3', 'e4', 'e5', 'e6'].forEach(u => { const o = porUid(u); if (o) apoia(o); });
// l26 (frigideira do mapa, giro [90, 20, 0]: de pé, de fundo vermelho para a câmera, perto da fogueira): na tela caía na altura do peito dele, atrás,
// e parecia flutuar ao lado (revisores 21/12, T7–T8). Não é do assunto: sai, como a l27 e a l29
{ const o = porUid('l26'); if (o) o.visible = false; }
// bancos e mesa do mapa: o tampo vem do tileGeometry do jogo (motor, 21/12); nada de altura fixa aqui
// l29 (caixinha de anzóis, 9 cm, no banco l24): invisível no quadro; o desenho do banco l24 tem pegada larga (pega a caixa térmica), então ela sai
{ const o = porUid('l29'); if (o) o.visible = false; }
// l27 (peixe frito, 0% visível atrás do desenho da tora-banco l23 em todo quadro: portão ITEM ESCONDIDO NO MÓVEL): sai, como a l29
{ const o = porUid('l27'); if (o) o.visible = false; }
const VARA_CHAO = porUid('l2');   // a vara deitada do mapa: fica escondida (no jogo a vara não sai da mão para tirar o peixe)
const PEIXE_PIER = porUid('l6');   // o robalo deitado no píer é o da T0: só aparece depois (T2 em diante)
if (PEIXE_PIER) atravessa(PEIXE_PIER, .15);   // 21/12: de lado na tela (de ponta ficava com 48 px; ASSUNTO PEQUENO)
const LAMP_PIER = porUid('l10'), COOLER = porUid('e4'), CESTO = porUid('e3');
// os bluegills pequenos do mapa na areia: com o da mão no quadro liam como o mesmo peixe (portão MESMO ITEM DUPLICADO) e, de 27 px, nem
// se viam (ASSUNTO PEQUENO): saem da praia (T4 e T5 inteiras: sem estado mudando no corte); a prova da margem é a boia rente à beira
const GILLS_CHAO = MAPA.C.G.children.filter(o => ITEM[o.userData.uid] === 'bluegill_ground');
GILLS_CHAO.forEach(o => { o.visible = false; });

// ---------- itens de cena (malhas do jogo); os de MÃO são do kit (maos) ----------
const ROD = 'fishingrod_modern', BASS = 'largemouthbass_hand_medium', GILL = 'bluegill_hand_little', LIXO = 'fishingtrash';
let BOIA = null, LAMP_CAMP = null, LAMP_PRAIA = null;
const FILA = [];
// m = maior lado na referência 1,94 (tamanho_jogo.json); × TAM_K = escala do jogo
const peca = (nome, m) => { const it = PZ.itemModel(nome, null, 1.94), g = new THREE.Group(); g.add(it); g.updateMatrixWorld(true); _b.setFromObject(it).getSize(_v);
  it.scale.multiplyScalar(m * TAM_K / Math.max(_v.x, _v.y, _v.z, .001)); g.updateMatrixWorld(true); _b.setFromObject(it); it.position.y -= _b.min.y;
  it.position.x -= (_b.min.x + _b.max.x) / 2; it.position.z -= (_b.min.z + _b.max.z) / 2; prop(g); scene.add(g); sombras(g); g.visible = false; return g; };
window.__TILES.push((async () => {
  for (const c of ['FishingWeapon', 'Fishing', 'Avulso', 'LightSource', 'Food']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  BOIA = peca('bobbermodel', tamanho('bobbermodel') || .119); BOIA.userData.semApoio = true;   // tamanho do jogo (tamanho_jogo.json: 0,119 na referência 1,94)
  BOIA.userData.anima = 'a boia balança na água, voa no arremesso e corre com o peixe, como no jogo';   // portão OBJETO SE MOVEU
  LAMP_CAMP = peca('lantern_hurricane', .396); LAMP_PRAIA = peca('lantern_hurricane', .396);
  // fileira de "dezenas de peixes": peixes do lago do jogo, alternados (o portão reprova mais de 8 sprites iguais no quadro), cada um no
  // tamanho de chão do jogo (peixeNoChao) com o comprimento do topo do "médio" da espécie (robalo 30 cm como o da T0)
  // 21/12: só as espécies de ≥ 23 cm (≥ 70 px no plano fechado; as de 16 cm ficavam com 40 px)
  const ESP = [['largemouthbass_ground', 30], ['yellowperch_ground', 23], ['smallmouthbass_ground', 30], ['whitecrappie_ground', 23]].filter(([n]) => PZ.hasMesh(n));
  for (let k = 0; k < 18; k++) { const [n, cm] = ESP[k % ESP.length]; FILA.push(peca(n, peixeNoChao(n, cm) || .3)); }
  // lampião do acampamento em cima da caixa térmica (topo medido)
  COOLER.updateMatrixWorld(true); _b.setFromObject(COOLER); LAMP_CAMP.position.set((_b.min.x + _b.max.x) / 2, _b.max.y, (_b.min.z + _b.max.z) / 2);
  LAMP_PRAIA.position.copy(W(11.0, 29.35, .012));   // 21/12: à esquerda dele na tela (ele recuou na areia)
  [S.g, ...FILA, BOIA, LAMP_CAMP, LAMP_PRAIA].forEach(o => { if (o) umaLuz(o); });
  // o kit acende o mais perto dele quando escurece, com o raio e a força do lampião do jogo (Lantern_HurricaneLit: 15 ladrilhos, 1,5)
  // (21/12: o da praia acendia às 17 h 48: o jogo acende de 18 h 37 em diante no verão, 1,2 h antes do pôr do sol; portão LAMPIÃO DE DIA)
  lampiao(LAMP_CAMP, { id: 'lampiao_camp' }); lampiao(LAMP_PRAIA, { id: 'lampiao_praia' }); if (LAMP_PIER) lampiao(LAMP_PIER);
  // fogueira do acampamento (camping_01_4, desenho com chama): luz de fogo do jogo, acesa
  { let fg = null; MAPA.C.G.traverse(o => { if (!fg && o.userData.tile === 'camping_01_4') fg = o; }); if (fg) lampiao(fg, { item: 'fogueira', raio: 6 }); }
})());
cenario(MAPA.C.G);   // cercas e plantas do lugar (o kit tira planta de baixo dos pés e empurra bicho para fora da cerca)
// 21/12 (Bruno: "noite do jogo + fonte"): a luz é a tabela do jogo (verão, julho: o sol se põe às 19 h 49 e a noite fecha às 22 h 09),
// com lua (decupagem T9). A noite tem ~15–22% do brilho do dia, cinza; quem clareia o personagem é o lampião
luz({ metade: 18, estacao: 'verao', lua: 1 });

// ---------- água, boia e linha ----------
const LINHA = (() => { const l = prop(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 18 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: '#e6e6e6', transparent: true, opacity: .75 })));
  scene.add(l); l.visible = false; l.frustumCulled = false; return l; })();
const ANEIS = Array.from({ length: 3 }, () => { const m = prop(new THREE.Mesh(new THREE.RingGeometry(.8, 1, 28), new THREE.MeshBasicMaterial({ color: '#e8f2f8', transparent: true, opacity: 0, depthWrite: false })));
  m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const AGUA_Y = .012;
// ponta da vara: a malha de mão da direita (kit), na ponta medida da malha (EP49)
const PONTA = new THREE.Vector3();
const vara = () => { const me = malhaDaMao('R'); if (!me) return null; if (!PONTA.x) { me.geometry.computeBoundingBox(); PONTA.set(me.geometry.boundingBox.max.x, .086, -.064); }
  S.g.updateMatrixWorld(true); return me.localToWorld(PONTA.clone()); };
window.__E60 = { tip: () => { const p = vara(); return p && p.toArray().map(v => +v.toFixed(3)); }, pontos: () => ({ CAMP, RYC, CAMP_IN }) };
const linhaDe = (a, e, barriga) => { const g = LINHA.geometry.attributes.position, n = g.count;
  for (let i = 0; i < n; i++) { const u = i / (n - 1); g.setXYZ(i, lerp(a.x, e.x, u), lerp(a.y, e.y, u) - barriga * 4 * u * (1 - u), lerp(a.z, e.z, u)); } g.needsUpdate = true; };
const linha = (a, p, barriga = .25) => { const e = p.clone().add(new THREE.Vector3(0, .04, 0)); linhaDe(a, e, barriga); LINHA.visible = true; LINHA.userData.ult = { e, barriga }; };
// a ponta só vale com a pose final (o kit gira o punho depois do quadro do episódio): a linha é refeita no fim do posClip
aposPose(() => { const u = LINHA.userData.ult; if (!LINHA.visible || !u) return; const pt = vara(); if (pt) linhaDe(pt, u.e, u.barriga); });
const boiaEm = (p, f, afunda = 0) => { if (!BOIA) return; BOIA.position.set(p.x, AGUA_Y + Math.sin(f / 30 * 5) * .008 - .06 * afunda, p.z); BOIA.rotation.z = Math.sin(f / 30 * 3) * .12; BOIA.visible = true; };
const aneis = (p, f, t0, forca = 1) => ANEIS.forEach((r, k) => { const a = (((f - t0 - k * 9) % 40) + 40) % 40 / 26; r.visible = a < 1; if (!r.visible) return;
  r.position.set(p.x, AGUA_Y + .01, p.z); r.scale.setScalar(.06 + a * .45 * forca); r.material.opacity = .5 * (1 - a) * (1 - a); });
const pesca = (f, alvo, mord = 0, t0 = -99) => { boiaEm(alvo, f, mord); const pt = vara(); if (pt && BOIA) linha(pt, BOIA.position, .3 * (1 - mord)); aneis(alvo, f, t0, 1 + mord); };
// respingo: 3 anéis rápidos + gotas no ponto p, a partir do quadro local t0
const RESP = Array.from({ length: 3 }, () => { const m = prop(new THREE.Mesh(new THREE.RingGeometry(.8, 1, 28), new THREE.MeshBasicMaterial({ color: '#eef6fb', transparent: true, opacity: 0, depthWrite: false })));
  m.rotation.x = -Math.PI / 2; scene.add(m); m.visible = false; return m; });
const GOTAS = Array.from({ length: 12 }, () => { const m = prop(new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), new THREE.MeshBasicMaterial({ color: '#eef6fb', transparent: true, opacity: .9 }))); scene.add(m); m.visible = false; return m; });
const respingo = (p, lf, t0, forca = 1) => { const u = lf - t0; if (u < 0 || u > 40) return;
  RESP.forEach((r, k) => { const a = (u - k * 5) / 30; if (a < 0 || a > 1) return; r.visible = true; r.position.set(p.x, AGUA_Y + .012, p.z); r.scale.setScalar((.05 + a * .5) * forca); r.material.opacity = .7 * (1 - a) * (1 - a); });
  GOTAS.forEach((g, k) => { const ang = k * 2.39 + t0 * .7, v = (.03 + (k % 4) * .008) * forca, h = .012 * (1 + (k % 3) * .4) * forca, y = v * u - .0035 * u * u; if (y < 0 || u === 0) return;
    g.visible = true; g.position.set(p.x + Math.cos(ang) * h * u, AGUA_Y + y, p.z + Math.sin(ang) * h * u); }); };
const bate = (lf, t, n = 16) => { const a = (lf - t) / n; return a < 0 || a > 1.6 ? 0 : a < .25 ? sm(a / .25) : 1 - sm((a - .25) / 1.35); };
// arremesso: o s_fishingcast (a .8) solta a boia no quadro 26 do clipe; ela sai da ponta da vara (medida na pose daquele quadro), voa 22 quadros
// em arco até o alvo, respinga e assenta; a linha sai da ponta, esticada no voo, e cede depois de cair. corpo(l) = a pose da tomada no quadro l
const SOLTA = 26 / .8, VOO = 22;
const lanca = (lf, f, tl, alvo, corpo) => { const tr = tl + SOLTA; let pt = vara(); if (!pt || !BOIA) return { caiu: false, tr };
  if (lf < tr) { BOIA.position.set(pt.x, pt.y - .3, pt.z); BOIA.rotation.z = 0; BOIA.visible = true; linha(pt, BOIA.position.clone().add(new THREE.Vector3(0, -.04, 0)), 0); return { caiu: false, tr }; }
  const k = clamp((lf - tr) / VOO);
  if (k < 1) { corpo(Math.ceil(tr)); const p0 = vara(); corpo(lf); pt = vara();
    const x = lerp(p0.x, alvo.x, k), z = lerp(p0.z, alvo.z, k), y = lerp(p0.y, AGUA_Y, k * k) + Math.sin(Math.PI * k) * .4;
    BOIA.position.set(x, y, z); BOIA.rotation.z = k * 4; BOIA.visible = true; linha(pt, BOIA.position, .04); return { caiu: false, tr }; }
  boiaEm(alvo, f); respingo(alvo, lf, tr + VOO, 1); linha(vara(), BOIA.position, lerp(.03, .15, sm((lf - tr - VOO) / 18))); if (lf > tr + VOO + 30) aneis(alvo, f, 0);
  return { caiu: true, tr, t: tr + VOO }; };
// recolhe (21/12, ficha T0: a boia no quadro): tirado o peixe, a boia volta da água e fica pendurada 30 cm abaixo da ponta da vara (como no
// jogo, a linha recolhida); de = onde ela estava na água, t0 = quadro local em que o peixe sai
const recolhe = (lf, t0, de) => { const pt = vara(); if (!pt || !BOIA) return; const k = sm((lf - t0) / 22), y = lerp(AGUA_Y, pt.y - .3, k) + Math.sin(Math.PI * k) * .25;
  BOIA.position.set(lerp(de.x, pt.x, k), y, lerp(de.z, pt.z, k)); BOIA.rotation.z = (1 - k) * .3; BOIA.visible = true; linha(pt, BOIA.position.clone().add(new THREE.Vector3(0, .04, 0)), .02); };
const seta = setaObjeto(), setaR = setaObjeto('#e0263f'); let SETAS = [];   // a seta projeta depois do enquadramento (rodar.depois)
// alvo da seta sem malha à vista (a seta mede a caixa do objeto): um ponto de 2 cm
const ponto = () => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(.02, .02, .02), new THREE.MeshBasicMaterial({ visible: false })); g.add(m); return g; };
const PONTO_BOIA = ponto(), PONTO_PEIXE = ponto();
// T1 (revisores 21/12: o ▼ caía na bochecha): a seta vai na ponta do peixe mais longe da cabeça na tela, na altura do topo dele
const aoLado = me => { if (!me) return null; me.updateMatrixWorld(true); _b.setFromObject(me); const c = _b.getCenter(new THREE.Vector3()), hd = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
  const cd = cam.getWorldDirection(new THREE.Vector3()), rt = new THREE.Vector3().crossVectors(cd, new THREE.Vector3(0, 1, 0)).normalize(), s = Math.sign(c.clone().sub(hd).dot(rt)) || 1, sz = _b.getSize(new THREE.Vector3());
  const meia = (Math.abs(sz.x * rt.x) + Math.abs(sz.z * rt.z)) / 2; PONTO_PEIXE.position.copy(c).addScaledVector(rt, s * meia * .8); PONTO_PEIXE.position.y = _b.max.y; PONTO_PEIXE.updateMatrixWorld(true); return PONTO_PEIXE; };

// ---------- pontos (coordenadas do mapa) ----------
const para = (p, q) => face(p.x, p.z, q.x, q.z);
const PE = W(26.3, 29.05), LONGE = W(30.8, 30.2), PIER_G = W(25.6, 27.9), RY_LAGO = para(PE, LONGE);
const MEIO = k => new THREE.Vector3(lerp(PE.x, LONGE.x, k), 0, lerp(PE.z, LONGE.z, k)), ALVO3 = MEIO(.55);   // T3: a boia cai a 2,5 m, no quadro dele
// a água onde a mão esquerda chega no s_fishpickup / s_fishingpickup_trash (contato.json): o peixe e o lixo saem dali (mão no alvo por construção)
// T2 (outra lançada) num 2º ponto da borda do píer, 1,8 m do primeiro (o quadro, 2,2 m): o corte muda de lugar (CORTE SEM MUDANÇA / PLANO REPETIDO, G2/D3)
const PE2 = W(26.3, 27.25);   // o barril do mapa (carpentry_02_52) ocupa o ladrilho (26; 26): ele fica na tábua de cima
const AGUA_PE = maoEm('s_fishpickup', PE, RY_LAGO, 'L'), AGUA_LIXO = maoEm('s_fishingpickup_trash', PE2, RY_LAGO, 'L');
// praia: a areia acaba em i 12,5; o peixe pequeno é tirado na areia, no ponto da mão esquerda do s_fishpickup
// 21/12 (revisores: "vale onde a boia cai, não onde você está" sem prova): ele recua na areia (1,1 m da água) e a boia cai rente à margem (0,8 m)
const PRAIA = W(11.4, 28.8), MARGEM = W(12.7, 28.95), BEIRA = W(13.3, 29.1), RY_PRAIA = para(PRAIA, BEIRA);
const AREIA_PEGA = maoEm('s_fishpickup', PRAIA, RY_PRAIA, 'L');
// tufo de capim do mapa 1,4 m atrás dele na areia: na tela caía colado ao peito (portão ITEM SOLTO NO AR): sai o que fica a ≤ 1,6 m da PRAIA
MAPA.C.G.traverse(o => { if (o.userData.item !== 'grasstuft') return; const q = o.getWorldPosition(new THREE.Vector3()); if (Math.hypot(q.x - PRAIA.x, q.z - PRAIA.z) <= 1.6) { for (let g = o; g && g !== MAPA.C.G; g = g.parent) { g.visible = false; g.userData.fora = true; } } });
const mid = (a, b, k) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
// acampamento: de onde ele chega (CAMP_IN) e o lugar diante do cesto, medido pelo s_lootlow (mão direita na boca do cesto, de perfil para a câmera,
// longe da caixa térmica e das toras)
const CAMP_ALTO = W(15.4, 19.6);
const BOCA = (() => { CESTO.updateMatrixWorld(true); _b.setFromObject(CESTO); return new THREE.Vector3((_b.min.x + _b.max.x) / 2, Math.max(_b.max.y, .3) + .08, (_b.min.z + _b.max.z) / 2); })();   // a mão solta/pega o peixe logo acima da borda (o s_lootlow não alcança o fundo: portão MÃO LONGE DO ALVO)
const COOL_P = COOLER.getWorldPosition(new THREE.Vector3());
const CESTO_POS = encosta('s_lootlow', BOCA, { ry0: face(15.45, 18.75, 15.0, 19.2), livre: p => Math.hypot(p.x - COOL_P.x, p.z - COOL_P.z) > .55 && p.x > X0 + .5 + 14.2 });
const CAMP = CESTO_POS.p, RYC = CESTO_POS.ry;
// de onde ele chega (T6): 1,7 m (× ESC: o passo do corpo na escala do jogo) do CAMP, no rumo que passa mais longe da fogueira (camping_01_4, 15;17), da caixa térmica e do cesto, andando
// de lado para a câmera (nunca de frente/de costas). Antes a reta CAMP_IN → CAMP pisava na fogueira (inspect: pé dentro de camping_01_4)
const OBST = [[W(15, 17), 1.0], [COOL_P, .6 * ESC], [BOCA, .4 * ESC], [W(13.75, 20.45), .45]];   // caixa térmica e cesto: malhas na escala do jogo (× ESC)
const CAMP_IN = (() => { let best = null; for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12, q = new THREE.Vector3(CAMP.x + Math.sin(a) * 1.7 * ESC, 0, CAMP.z + Math.cos(a) * 1.7 * ESC);
  let folga = 9; for (let u = 0; u <= 1.001; u += .1) { const x = lerp(q.x, CAMP.x, u), z = lerp(q.z, CAMP.z, u); for (const [o, r] of OBST) folga = Math.min(folga, Math.hypot(x - o.x, z - o.z) - r); }
  const lado = Math.abs(Math.sin(face(q.x, q.z, CAMP.x, CAMP.z) - CAMV)); const sc = folga >= .3 ? 1 + lado * .3 : folga; if (!best || sc > best.sc) best = { sc, q, folga }; }
  if (best.folga < .1) console.error('KIT: caminho da T6 sem folga', best.folga.toFixed(2)); return best.q; })();
// fileira (21/12, revisores: peixes de 30–40 px soltos na grama): reta, deitada de lado na tela (o comprimento todo à vista), na frente dele
// (0,42 m para a câmera), do lado do cesto e para fora do quadro pela esquerda ("dezenas"); a 1ª junto da caixa térmica sem tocar nela
const TELA_D = { x: Math.SQRT1_2, z: -Math.SQRT1_2 }, FRENTE = { x: Math.SQRT1_2, z: Math.SQRT1_2 };
const FILA0 = new THREE.Vector3(CAMP.x + FRENTE.x * .42 + TELA_D.x * .2, 0, CAMP.z + FRENTE.z * .42 + TELA_D.z * .2), FILA_DIR = { x: -TELA_D.x, z: -TELA_D.z };
const fila = (n, de, dir, passo = .3, y = .012) => FILA.forEach((o, k) => { o.visible = k < n; if (!o.visible) return; o.position.set(de.x + dir.x * passo * k, y, de.z + dir.z * passo * k);
  if (o.userData.ryFila == null) { atravessa(o); o.userData.ryFila = o.rotation.y; } o.rotation.y = o.userData.ryFila + ((k % 3) - 1) * .06; });
// voo: chaves [quadro, ponto, altura]; zoom em escala. O enquadramento (título/modais/borda) é do kit
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0] = ch[k], [t1, b, h1] = ch[Math.min(k + 1, ch.length - 1)], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0); camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, .45); };
const dur = i => { const F = window.__F; return (i + 1 < F.length ? F[i + 1] : Math.round(window.__DUR * 30) + 3) - F[i]; };   // quadros da tomada i (de corte a corte)
const nq = c => PZ.clipLen(c);
// planos do kit (21/12, G2/D3: o corte sempre muda o plano ≥ 25%; no máximo 2 tomadas iguais no mesmo lugar)
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;

const mundo = f => { MAPA.atualizar?.(f); [BOIA, ...FILA].forEach(o => { if (o) o.visible = false; });
  LINHA.visible = false; [...ANEIS, ...RESP, ...GOTAS].forEach(r => { r.visible = false; }); SETAS = [];
  if (VARA_CHAO) VARA_CHAO.visible = false; if (PEIXE_PIER) PEIXE_PIER.visible = true; if (LAMP_CAMP) LAMP_CAMP.visible = true; if (LAMP_PRAIA) LAMP_PRAIA.visible = true; };

// ---------- tempos presos à fala ----------
// T0: a mão chega ao peixe (quadro 21 do s_fishpickup, a .8) em "Seu personagem"; a fisgada 48 quadros antes
const T0P = () => palavra(0, 'Seu') - 21 / .8, T0B = () => T0P() - 48;
// T4: morde em "margem"; briga até sobrar o s_fishpickup inteiro até mostrar o peixe (quadro 100) antes do corte
const T4 = len => { const tb = palavra(4, 'margem') + 6, ts = tb + 36, tf = Math.max(ts + 48, len - 100 / .8 - 3); return { tb, ts, tf }; };
const T4FIM = () => { const len = dur(4), { tf } = T4(len); return Math.min((len - 1 - tf) * .8, nq('s_fishpickup') - 1); };   // quadro do s_fishpickup no corte para a T5

const TOMADAS = [
  // T0 gancho — alto: o lago e o píer → desce até ele; a boia afunda, ele fisga (s_fishingstrike, 1ª metade) e tira o peixe (s_fishpickup):
  // a vara fica na direita, o robalo entra na esquerda no quadro do contato, saindo da água no ponto da mão
  (lf, f, len, c) => { hora(17, 17.1); if (PEIXE_PIER) PEIXE_PIER.visible = false; const tp = T0P(), t = T0B();
    const r = seq(lf, f, PE, RY_LAGO, [[0, 'Fishing:idle'], [t - 2, 'Fishing:strike', { ate: .52 }], [tp, 'Fishing:pickup', { q0: 0, alvo: AGUA_PE, mao: 'L' }]]);
    maos({ R: ROD }, [{ q: Math.ceil(tp + 21 / .8), mao: 'L', pega: BASS }]);
    if (lf < tp) { pesca(f, LONGE, bate(lf, t), t); if (lf > 45 && BOIA) quem(BOIA); if (BOIA) expr({ olha: BOIA, peso: .6 * sm((tp - 6 - lf) / 10) }); } else { if (r.q < 21) respingo(AGUA_PE, lf, tp + 4, .7); recolhe(lf, tp, LONGE); if (BOIA) quem(BOIA); }   // a boia (causa do respingo) acima das modais; depois pendurada na vara
    som('waterSplash', { q: Math.round(t), causa: BOIA, motivo: 'a boia afunda: o peixe morde', db: -17 }); som('getFish', { q: Math.ceil(tp + 21 / .8), causa: malhaDaMao('L'), motivo: 'o peixe sai da água na mão esquerda', db: -16 });
    // abre no geral (lago e píer, ABERTURA: ≥ 1,5 × a mediana) e desce devagar até o aberto, com o alvo quase parado (pan ≤ 0,35 da largura/s)
    voo(c, lf, [[0, PIER_G, 22], [30, PIER_G, 22], [125, MEIO(.48), AB], [len, MEIO(.15), ME]]); },   // fecha no médio ao tirar o peixe (revisores: pequeno)
  // T1 dois por centímetro — perto: segue o mesmo s_fishpickup do fim da T0, devagar, no trecho em que ele mostra o peixe
  (lf, f, len, c) => { hora(17.1, 17.25); if (PEIXE_PIER) PEIXE_PIER.visible = false; const q0 = Math.min((dur(0) - T0P()) * .8, 120);
    seq(lf, f, PE, RY_LAGO, [[0, 'Fishing:pickup', { q0, vel: .3, ate: 140 / 186 }]]);
    maos({ R: ROD, L: BASS }); SETAS.push([seta, () => aoLado(malhaDaMao('L')), lf]); recolhe(lf, -99, LONGE);
    voo(c, lf, [[0, MEIO(.06), FE], [len, PE, FE]]); },   // fechado: o peixe grande na tela (do aberto do fim da T0)
  // T2 lixo — outra lançada: tira lixo (s_fishingpickup_trash; o lixo entra na esquerda no contato) e reprova de frente em "Um só"
  (lf, f, len, c) => { hora(17.4, 17.5); const tg = cabe(palavra(2, 'Um só') - 6, 's_emotethumbsdown', len, 1);
    seq(lf, f, PE2, RY_LAGO, [[0, 'Fishing:pickuptrash', { q0: 0, vel: 1, alvo: AGUA_LIXO, mao: 'L' }], [tg, 's_emotethumbsdown', { vel: 1, volta: 's_fishingidle' }]]);
    maos({ R: ROD }, [{ q: 21, mao: 'L', pega: LIXO }]); if (lf < 21) respingo(AGUA_LIXO, lf, 6, .6);
    som('waterSplash', { q: 21, causa: malhaDaMao('L'), motivo: 'o lixo sai da água na mão esquerda', db: -18 });
    voo(c, lf, [[0, W(26.55, 26.95), FE], [len, W(26.45, 26.92), FE]]); },   // fechado, no 2º ponto do píer (do fechado da T1 em outro lugar)
  // T3 nível zero — de cima: lança (s_fishingcast) e espera; a boia longe com as ondulações
  (lf, f, len, c) => { hora(17.6, 17.75); const tl = palavra(3, 'Agora') + 20, segs = [[0, 'Fishing:idle'], [tl, 'Fishing:cast', { q0: 0 }], [tl + nq('s_fishingcast') / .8 - 8, 'Fishing:idle']];
    const corpo = l => { seq(l, f - lf + l, PE, RY_LAGO, segs); maos({ R: ROD }); };
    corpo(lf); const L = lanca(lf, f, tl, ALVO3, corpo); if (BOIA) quem(BOIA); if (L.caiu && BOIA) expr({ olha: BOIA, peso: .6 * sm((lf - L.t) / 12) });
    som('fishingline', { q: Math.ceil(L.tr), causa: BOIA, motivo: 'a linha corre: a boia solta da ponta da vara', db: -16 });
    voo(c, lf, [[0, MEIO(.3), AB], [len, MEIO(.36), AB * 1.06]]); },   // aberto: o píer até a boia (do fechado da T2)
  // T4 margem — praia, aberto do alto: a boia perto da beira afunda → fisga → briga com os puxões do jogo (lado conforme o peixe) → o peixe vem
  // em zigue-zague até a beira → tira na areia (s_fishpickup): a vara fica na direita, o peixe pequeno entra na esquerda
  (lf, f, len, c) => { hora(17.85, 18.0); const { tb, ts, tf } = T4(len), FT = tf - ts, SEG = 24;
    const peixe = t => { const u = clamp((t - ts) / FT), b = mid(BEIRA, MARGEM, sm(u)), lado = Math.sin(u * Math.PI * 3) * .7 * (1 - u), dx = MARGEM.x - BEIRA.x, dz = MARGEM.z - BEIRA.z, d = Math.hypot(dx, dz);
      return new THREE.Vector3(b.x - dz / d * lado, 0, b.z + dx / d * lado); };
    const fr = new THREE.Vector3(Math.sin(RY_PRAIA), 0, Math.cos(RY_PRAIA));
    const pux = k => { const Q = peixe(ts + k * SEG + 12), r2 = (Q.x - PRAIA.x) * fr.z - (Q.z - PRAIA.z) * fr.x; return 's_fishingpull_' + (r2 > .25 ? 'l' : r2 < -.25 ? 'r' : 'centre') + (k % 2 ? '02' : ''); };
    const segs = [[0, 'Fishing:idle'], [tb + 6, 'Fishing:strike', { ate: .52 }]];
    for (let k = 0; ts + k * SEG < tf; k++) segs.push([ts + k * SEG, pux(k), { q0: 0, ate: 19 / nq(pux(k)), acao: k % 2 ? 'Fishing:strikemedium' : 'Fishing:strike', mis: 6 }]);
    segs.push([tf, 'Fishing:pickup', { q0: 0, alvo: AREIA_PEGA, mao: 'L' }]);
    const r = seq(lf, f, PRAIA, RY_PRAIA, segs); maos({ R: ROD }, [{ q: Math.ceil(tf + 21 / .8), mao: 'L', pega: GILL }]);
    if (lf < ts) { pesca(f, BEIRA, bate(lf, tb, 24), tb); if (lf < tb + 10) SETAS.push([setaR, () => BOIA, lf - 10]); if (lf >= tb) respingo(BEIRA, lf, tb, .6); if (BOIA) quem(BOIA); }
    else if (lf < tf) { const P = peixe(lf); boiaEm(P, f, .7); const pt = vara(); if (pt) linha(pt, BOIA.position, 0); if (BOIA) quem(BOIA);
      const tR = ts + Math.floor((lf - ts) / 14) * 14; respingo(peixe(tR), lf, tR, .55 + .2 * Math.sin(tR)); }
    else if (r.q < 21) respingo(MARGEM, lf, tf, .5);
    // "vale onde a boia cai": a seta vermelha volta ao ponto da água onde a boia caiu (rente à margem), longe dele
    { const to = palavra(4, 'onde a boia cai') - 4; if (lf >= to) { PONTO_BOIA.position.set(BEIRA.x, AGUA_Y, BEIRA.z); PONTO_BOIA.updateMatrixWorld(true); SETAS.push([setaR, () => PONTO_BOIA, lf - to]); } }
    som('waterSplash', { q: Math.round(tb), causa: BOIA, motivo: 'a boia afunda perto da beira: o peixe morde', db: -17 }); som('getFish', { q: Math.ceil(tf + 21 / .8), causa: malhaDaMao('L'), motivo: 'o peixe pequeno sai na mão esquerda', db: -17 });
    voo(c, lf, [[0, W(12.95, 28.6), AB], [tb, W(12.9, 28.6), AB], [tf, W(12.35, 28.7), ME], [len, W(12.0, 28.8), ME]]); },   // praia: aberto → médio, ele e a boia no quadro; no fim desliza até ele (ritmo: novidade a cada 3 s)
  // T5 re-gancho — na praia, a vara na direita e o peixe pequeno na esquerda; sai da pose do fim da T4 e nega de frente (s_emoteno) em "outra coisa"
  (lf, f, len, c) => { hora(18.0, 18.15); const tn = cabe(palavra(5, 'outra coisa') - 6, 's_emoteno', len);
    seq(lf, f, PRAIA, RY_PRAIA, [[0, 's_idle'], [tn, 's_emoteno']], { de: ['s_fishpickup', T4FIM(), false], misDe: 12 });
    maos({ R: ROD, L: GILL }); voo(c, lf, [[0, W(11.8, 28.85), FE], [len, PRAIA, FE]]); },   // fechado (do médio do fim da T4)
  // T6 VIRADA — acampamento no crepúsculo: chega andando com o robalo na direita (s_walk), para diante do cesto e reprova em "um quarto"
  (lf, f, len, c) => { hora(19.9, 20.1); const tw = 38, k = clamp(lf / tw), p = mid(CAMP_IN, CAMP, k), r = para(CAMP_IN, CAMP), td = cabe(palavra(6, 'um quarto') - 6, 's_emotethumbsdown', len);
    seq(lf, f, lf < tw ? p : CAMP, r, [[0, 's_walk', { q0: 0, vel: 1 }], [tw, 's_idle'], [td, 's_emotethumbsdown']]);
    maos({ R: BASS }); const nw = nq('s_walk') / 2; for (let q = 6; q < tw; q += nw) som('PZ_grassFoot_01', { q: Math.round(q), causa: 'S', motivo: 'passo dele na grama (s_walk)', db: -20 });
    voo(c, lf, [[0, mid(CAMP_ALTO, CAMP_IN, .45), AB], [tw, mid(CAMP_ALTO, CAMP, .6), AB], [tw + 60, CAMP, ME], [len, CAMP, ME]]); },   // chega no aberto (ele entra a x ≤ 0,72), fecha no médio
  // T7 nível 3 e dezenas de peixes — do alto: agacha no cesto (s_lootlow), a mão direita leva o robalo para dentro no contato (fica no cesto);
  // levanta e, de frente, fica indeciso (s_emoteundecided) junto de "dezenas"; a fileira de peixes cresce para fora do quadro
  (lf, f, len, c) => { hora(21.0, 21.15); const tl = 40, tu = cabe(palavra(7, 'dezenas') - 4, 's_emoteundecided', len);
    seq(lf, f, CAMP, RYC, [[0, 's_idle'], [tl, 'Loot:low', { q0: 0, vel: 1, alvo: BOCA, mao: 'R', mis: 20 }], [tl + 40, 's_idle', { mis: 20 }], [Math.max(tl + 62, tu), 's_emoteundecided']]);
    maos({ R: BASS }, [{ q: tl + 19, mao: 'R', larga: BASS }]);
    fila(Math.min(18, Math.floor(clamp((lf - 4) / (len * .7)) * 18)), FILA0, FILA_DIR);
    // em "dezenas" ele olha a fileira (a cabeça; o corpo vira 3/4 para a câmera pelo kit: reação "suspiro")
    { const td = palavra(7, 'dezenas'); expr({ olha: FILA[3], peso: .7 * sm((lf - td + 8) / 10) * sm((td + 50 - lf) / 12) }); }
    const C7 = new THREE.Vector3(CAMP.x + FRENTE.x * .3, 0, CAMP.z + FRENTE.z * .3);
    voo(c, lf, [[0, C7, FE], [len, { x: C7.x - TELA_D.x * .35, z: C7.z - TELA_D.z * .35 }, FE * 1.05]]); },   // fechado: ele e a fileira (≥ 70 px por peixe), desliza para a esquerda com ela (do médio da T6)
  // T8 quatro vezes — tira o robalo do cesto (s_lootlow: a direita pega no contato), levanta e faz joinha (s_thumbsup, esquerda) em "quatro"
  // entra por corte (câmera mais alta: muda o plano); vira para o cesto, agacha e tira o robalo
  (lf, f, len, c) => { hora(21.3, 21.45); const tl = 40, tj = cabe(palavra(8, 'quatro') - 8, 's_thumbsup', len, 1);
    seq(lf, f, CAMP, RYC, [[0, 's_idle'], [tl, 'Loot:low', { q0: 0, vel: 1, alvo: BOCA, mao: 'R', mis: 20 }], [tl + 38, 's_idle', { mis: 20 }], [Math.max(tl + 60, tj), 's_thumbsup', { vel: 1 }]]);
    maos({}, [{ q: tl + 19, mao: 'R', pega: BASS }]);
    som('levelup', { q: palavra(8, 'quatro'), causa: 'S', motivo: 'o XP dele sobe: "quatro vezes"', db: -18 });
    fila(Math.max(4, 18 - Math.floor(clamp((lf - tl - 50) / 30) * 14)), FILA0, FILA_DIR);
    voo(c, lf, [[0, W(15.6, 19.4), ME], [len, W(15.5, 19.3), ME]]); },   // médio (do fechado da T7)
  // T9 regra prática — volta ao píer à noite: lança longe da beira (o mesmo arremesso da T3); lampião aceso nas tábuas (kit)
  (lf, f, len, c) => { hora(22.2, 22.35); const tl = palavra(9, 'lance') - 22, segs = [[0, 'Fishing:idle'], [tl, 'Fishing:cast', { q0: 0 }], [tl + nq('s_fishingcast') / .8 - 8, 'Fishing:idle']];
    const corpo = l => { seq(l, f - lf + l, PE, RY_LAGO, segs); maos({ R: ROD }); };
    corpo(lf); const L = lanca(lf, f, tl, LONGE, corpo); if (L.caiu) SETAS.push([seta, () => BOIA, lf - L.t]); if (BOIA) quem(BOIA); if (L.caiu && BOIA) expr({ olha: BOIA, peso: .6 * sm((lf - L.t) / 12) });
    som('fishingline', { q: Math.ceil(L.tr), causa: BOIA, motivo: 'a linha corre: a boia solta da ponta da vara', db: -16 });
    voo(c, lf, [[0, MEIO(.42), GE], [Math.round(len * .6), MEIO(.46), GE], [len, MEIO(.3), GE * .85]]); },   // geral: o píer, a boia longe da beira e o lago (do médio da T8); no fim aproxima dele (LUZ PULOU NO CORTE)
  // T10 pergunta — vira de frente e acena (s_emotewavebye, esquerda) com a vara na direita; câmera fecha nele e sobe no fim
  (lf, f, len, c) => { hora(22.35, 22.5); const tw = cabe(palavra(10, 'Manda') - 10, 's_emotewavebye', len);
    pontaPara(LONGE);   // a linha está na água: no aceno a vara segue apontando para a boia (revisores 21/12: a ponta ia ao chão)
    seq(lf, f, PE, RY_LAGO, [[0, 'Fishing:idle'], [tw, 's_emotewavebye', { volta: 's_fishingidle' }]]); maos({ R: ROD });
    pesca(f, LONGE, 0); voo(c, lf, [[0, MEIO(.12), ME], [Math.max(40, len - 110), PE, FE], [len - 72, PE, FE], [len, MEIO(.2), 20]]); },   // entra no médio (do geral da T9, a mesma parte do píer no quadro), fecha nele e sobe no fim (FECHO)
];
// seta: a de cada tomada projeta com a câmera final; a que não foi pedida no quadro some (era o ▼ da T1 que ficava na tela nas seguintes)
rodar(TOMADAS, { antes: f => mundo(f), depois: () => { [seta, setaR].forEach(fn => { if (!SETAS.some(x => x[0] === fn)) fn(null, 0); }); SETAS.forEach(([fn, o, l]) => fn(o(), l)); } });
