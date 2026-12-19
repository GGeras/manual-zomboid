// EP 60 — O peixe que valia 60 e deu 15 — cenas 3D (18/12/2026). Roteiro v1: roteiros/ep60-peixe-quinze.md (tomadas aprovadas 18/12, Bruno).
// Lugar: o lago do Sandbox (assets/sandbox/lago.cena.json), 4 pontos: ponta do píer (T0–T5, T14–T15), acampamento da beira (T6–T9),
// praia (T10–T11) e cabana de toras com TV (T12–T13). Decisão 18/12: a margem (T10) vem depois da virada.
// Luz: o relógio do jogo (luzDoDia) anda de 17 h a 20 h 30; um lampião aceso por ponto quando escurece (uma luz só por quadro).
// Ação do tema, do jogo: s_fishingidle / s_fishingcast / s_fishingstrike (Bob_Fishing*), s_fishingpickup_trash, s_fishpickup; reações do jogo
// de frente (s_emotethumbsdown, s_emoteshrug, s_emoteno, s_emoteundecided, s_thumbsup, s_emotewavebye). Itens de mão: malhas do jogo.
import { THREE, PZ, pose, S, scene, prop, U } from './engine.js';
import { run } from './ep3d.js';
import { camOn, sombras, luzDoDia, umaLuz, semAtravessar } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais, luzSandbox } from './animacoes.js';
import { montarSandbox } from './cena.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_fishingidle', 's_fishingcast', 's_fishingstrike', 's_fishingpickup_trash', 's_emotethumbsdown', 's_emoteshrug',
  's_emoteno', 's_emoteundecided', 's_emoteyes', 's_emotewavebye',
  's_fishingpull_l', 's_fishingpull_r', 's_fishingpull_centre', 's_fishingpull_l02', 's_fishingpull_r02', 's_fishingpull_centre02'));   // 19/12: a briga com o peixe (Bob_FishingPull_*)

// ---------- lugar: o lago, sem pessoas; objetos da pescaria em cada ponto ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/lago.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
// autorrevisão 18/12: o lampião do píer (l10) vai para a ponta, junto da caixa de pesca e dele (decupagem T0/T10: "nas tábuas do píer");
// longe (22,2; 29) ele não iluminava o assunto à noite (portão 1)
Object.assign(CENA.objetos.find(o => o.uid === 'l10'), { x: 25.2, z: 29.05 });   // 19/12 (Bruno: "objetos em cima da água"): nas tábuas, não na borda
Object.assign(CENA.objetos.find(o => o.uid === 'l2'), { x: 25.95, z: 28.7 });
Object.assign(CENA.objetos.find(o => o.uid === 'l9'), { x: 23.9, z: 27.2 });
Object.assign(CENA.objetos.find(o => o.uid === 'l5'), { x: 24.2, z: 26.4 });   // 19/12 (06 s): o balde saiu de trás do peixe na mão (T0–T1)   // 19/12: a rede saiu de baixo dos pés dele (ponta do píer)   // a vara do mapa vira a dele, pousada ao lado quando tira o peixe (T0–T1)
const novo = (uid, item, x, z, giro, o = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: o.rot || 0, w: o.w || 1, d: o.d || 1, giro, ...(o.y != null && { y: o.y }) });
novo('e1', 'objeto.tacklebox_ground', 24.75, 29.15, [0, 25, 0]);         // caixa de pesca na ponta do píer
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
  const OC = CENA.objetos.filter(o => /^(animal|objeto|movel)\./.test(o.item)).map(o => [o.x, o.z]);
  const PTS = [[26.3, 29.05], [15.45, 18.75], [16.65, 17.55], [15.4, 19.6], [11.85, 28.75], [15.9, 29.4], [11.75, 25.9], [9.75, 8.95], [10.4, 10.6], [14.7, 20.45]];
  const seg = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - ax - t * dx, z - az - t * dz); };
  const livre = (x, z) => OC.every(([a, b]) => Math.hypot(a - x, b - z) > .9) && PTS.every(([a, b]) => Math.hypot(a - x, b - z) > 1.0)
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
      if (catalogo[it]) novo('r23_' + n++, it, x, z, [0, Math.round(rnd() * 360), 0]); }
    if (g && rnd() < .2 && livre(p.x, p.z)) { const v = 'vegetacao.d_plants_1_' + pick([0, 1, 2, 3, 8, 9, 16, 17]); if (catalogo[v]) novo('r23p' + n++, v, p.x, p.z); } }); }
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
semAtravessar(MAPA.C.G, /^r23/);   // 19/12: nada do R23 atravessa cerca ou parede
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);
const ITEM = Object.fromEntries(CENA.objetos.map(o => [o.uid, o.item.split('.')[1]]));
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
umaLuz(MAPA.C.G);   // 19/12 (Bruno: "todos os elementos com a iluminação reagindo igualmente"): antes luzSandbox só em piso/parede/mato/eletro; móveis, bancos e mesa ficavam acesos à noite
sombras(MAPA.C.G); sombras(S.g);
// escala real: maior lado em metros (o catálogo monta malha de item em 1,94×). Autorrevisão 18/12 (R5): tamanho do JOGO, medido por
// pipeline/pz/tamanho_jogo.py (malha × Lcl Scaling × scale do model × 1,94): vara 1,354; lampião 0,396; caixa de pesca 0,376; cesto 0,462;
// caixa térmica 0,557; robalo de mão 0,539; bluegill de mão 0,191. O "_ground" dos peixes sai 1,35/1,25 m (scale do model de chão, não do
// peixe): o peixe no chão fica do tamanho do mesmo peixe na mão.
const TAM = { fishingrod_modern: 1.354, fishingrod_crafted: 1.8, fishingtackle: .09, bucket_ground: .344, largemouthbass_ground: .539, bluegill_ground: .191,
  cooler_ground: .557, fishingnet: .8, lantern_hurricane: .396, canoepadel: 1.4, beerbottleground: .24, tacklebox_ground: .376, fishingbasket_ground: .462 };
const _v = new THREE.Vector3(), _b = new THREE.Box3();
const medeEscala = (o, t) => { const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); _b.setFromObject(o).getSize(_v); o.rotation.copy(r);
  const m = Math.max(_v.x, _v.y, _v.z); if (m > .001) o.scale.multiplyScalar(t / m); o.updateMatrixWorld(true); };
MAPA.C.G.children.forEach(o => { const t = TAM[ITEM[o.userData.uid]]; if (t) medeEscala(o, t); });
// apoio: base de cada objeto solto no piso (y .012 do chão da Sandbox)
const apoia = (o, y = .012) => { o.updateMatrixWorld(true); _b.setFromObject(o); o.position.y += y - _b.min.y; o.updateMatrixWorld(true); };
['e1', 'e3', 'e4', 'e5', 'e6', 'l26'].forEach(u => { const o = porUid(u); if (o) apoia(o); });   // l26 frigideira do mapa: 3 cm dentro do chão (inspect)
// bancos e mesa do mapa (sprites sem altura): o topo é a altura em que o próprio mapa apoia os objetos (bancos .45, mesa .79), conferido de lado;
// com o topo declarado, a sonda de apoio mede os objetos em cima deles (portão 2)
[['l23', .45], ['l31', .79]].forEach(([u, h]) => { const o = porUid(u); if (o) o.userData.h = h; });
// l29 (caixinha de anzóis, 9 cm, no banco l24): invisível no quadro; o desenho do banco l24 tem pegada larga (pega a caixa térmica), então ela sai
{ const o = porUid('l29'); if (o) o.visible = false; }
const VARA_CHAO = MAPA.C.G.children.find(o => o.userData.uid === 'l2');   // vara deitada no píer (aparece quando ele larga a dele)
const PEIXE_PIER = porUid('l6');   // o robalo deitado no píer é o peixe da T0: só aparece depois que ele o larga (T2 em diante)
const LAMP_PIER = porUid('l10'), COOLER = porUid('e4'), CESTO = porUid('e3');

// ---------- itens de mão e de cena (malhas do jogo) ----------
let ROD = null, BASS = null, GILL = null, LIXO = null, LANT = null, BOIA = null, LAMP_CAMP = null, LAMP_PRAIA = null, LAMP_CABANA = null, VARA_AREIA = null;
const FILA = [], BASS_R0 = new THREE.Euler();
// R10 (autorrevisão): de perfil (fim da T0 e T1) o robalo pendurado vira o flanco para a câmera; de frente (T6–T8) fica como o jogo põe
const flanco = on => { if (BASS) BASS.children[0].rotation.copy(BASS_R0); if (BASS && on) BASS.children[0].rotation.set(0, 0, Math.PI / 2); };   // peixes em fileira (conta da T8 e da T13)
const PONTA = new THREE.Vector3();
const VARA_P = new THREE.Vector3(.0655, -.0649, -.0605), VARA_Q = new THREE.Quaternion(.2025, .1487, .525, .8132);   // encaixe do jogo (Prop2 −85,274°) medido no Prop1 (EP49)
const peca = (nome, m) => { const it = PZ.itemModel(nome, null, 1.94), g = new THREE.Group(); g.add(it); g.updateMatrixWorld(true); _b.setFromObject(it).getSize(_v);
  it.scale.multiplyScalar(m / Math.max(_v.x, _v.y, _v.z, .001)); g.updateMatrixWorld(true); _b.setFromObject(it); it.position.y -= _b.min.y;
  it.position.x -= (_b.min.x + _b.max.x) / 2; it.position.z -= (_b.min.z + _b.max.z) / 2; prop(g); scene.add(g); sombras(g); g.visible = false; return g; };
const naMao = (nome, m, osso = 'Bip01_Prop1') => { const me = PZ.propMesh(nome); me.geometry.computeBoundingBox(); const s = me.geometry.boundingBox.getSize(new THREE.Vector3());
  const k = m / Math.max(s.x, s.y, s.z) / 1.94; me.scale.multiplyScalar(k); const g = new THREE.Group(); g.add(me); PZ.attach(S, osso, g); g.visible = false; sombras(g); return g; };
window.__TILES.push((async () => {
  for (const c of ['FishingWeapon', 'Fishing', 'Avulso', 'LightSource', 'Food']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  ROD = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('fishingrod_modern')); ROD.visible = false; ROD.position.copy(VARA_P); ROD.quaternion.copy(VARA_Q);
  ROD.geometry.computeBoundingBox(); PONTA.set(ROD.geometry.boundingBox.max.x, .086, -.064); sombras(ROD);
  BASS = naMao('largemouthbass_hand_medium', .539); GILL = naMao('bluegill_hand_little', .191); LIXO = naMao('fishingtrash', .448);   // R5: tamanho do jogo
  BASS_R0.copy(BASS.children[0].rotation);
  LANT = naMao('lantern_hurricane_handleupon', .465);
  BOIA = peca('bobbermodel', .119); BOIA.userData.semApoio = true;
  LAMP_CAMP = peca('lantern_hurricane', .396); LAMP_PRAIA = peca('lantern_hurricane', .396); LAMP_CABANA = peca('lantern_hurricane', .396);
  VARA_AREIA = peca('fishingrod_modern', 1.354);
  for (let k = 0; k < 18; k++) FILA.push(peca('largemouthbass_ground', .539));
  // lampião do acampamento em cima da caixa térmica (topo medido)
  COOLER.updateMatrixWorld(true); _b.setFromObject(COOLER); LAMP_CAMP.position.set((_b.min.x + _b.max.x) / 2, _b.max.y, (_b.min.z + _b.max.z) / 2);
  LAMP_PRAIA.position.copy(W(11.0, 28.15, .012)); LAMP_CABANA.position.copy(W(10.45, 9.2, .012));
  VARA_AREIA.position.copy(W(11.4, 28.4, .012)); VARA_AREIA.rotation.y = 2.4;   // 19/12: atrás dele, na areia (PRAIA recuou da água)
  [S.g, ...FILA, BOIA, LAMP_CAMP, LAMP_PRAIA, LAMP_CABANA, VARA_AREIA].forEach(o => { if (o) umaLuz(o); });   // 19/12: a mesma luz no personagem e nos itens
})());
const LINHA = (() => { const l = prop(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 18 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: '#e6e6e6', transparent: true, opacity: .75 })));
  scene.add(l); l.visible = false; l.frustumCulled = false; return l; })();
const ANEIS = Array.from({ length: 3 }, () => { const m = prop(new THREE.Mesh(new THREE.RingGeometry(.8, 1, 28), new THREE.MeshBasicMaterial({ color: '#e8f2f8', transparent: true, opacity: 0, depthWrite: false })));
  m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const AGUA_Y = .012;
window.__E60 = { tip: () => { const p = vara(); return p && p.toArray().map(v => +v.toFixed(3)); } };
const vara = () => { if (!ROD) return null; ROD.visible = true; S.g.updateMatrixWorld(true); return ROD.localToWorld(PONTA.clone()); };
const linha = (a, p, barriga = .25) => { const g = LINHA.geometry.attributes.position, n = g.count, e = p.clone().add(new THREE.Vector3(0, .04, 0));
  for (let i = 0; i < n; i++) { const u = i / (n - 1); g.setXYZ(i, lerp(a.x, e.x, u), lerp(a.y, e.y, u) - barriga * 4 * u * (1 - u), lerp(a.z, e.z, u)); } g.needsUpdate = true; LINHA.visible = true; };
const boiaEm = (p, f, afunda = 0) => { if (!BOIA) return; BOIA.position.set(p.x, AGUA_Y + Math.sin(f / 30 * 5) * .008 - .06 * afunda, p.z); BOIA.rotation.z = Math.sin(f / 30 * 3) * .12; BOIA.visible = true; };
const aneis = (p, f, t0, forca = 1) => ANEIS.forEach((r, k) => { const a = (((f - t0 - k * 9) % 40) + 40) % 40 / 26; r.visible = a < 1; if (!r.visible) return;
  r.position.set(p.x, AGUA_Y + .01, p.z); r.scale.setScalar(.06 + a * .45 * forca); r.material.opacity = .5 * (1 - a) * (1 - a); });
const pesca = (f, alvo, mord = 0, t0 = -99) => { boiaEm(alvo, f, mord); const pt = vara(); if (pt && BOIA) linha(pt, BOIA.position, .3 * (1 - mord)); aneis(alvo, f, t0, 1 + mord); };
// respingo (19/12): 3 anéis rápidos + gotas (bolinhas do tamanho de gota, sobem e caem) no ponto p, a partir do quadro local t0
const RESP = Array.from({ length: 3 }, () => { const m = prop(new THREE.Mesh(new THREE.RingGeometry(.8, 1, 28), new THREE.MeshBasicMaterial({ color: '#eef6fb', transparent: true, opacity: 0, depthWrite: false })));
  m.rotation.x = -Math.PI / 2; scene.add(m); m.visible = false; return m; });
const GOTAS = Array.from({ length: 12 }, () => { const m = prop(new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), new THREE.MeshBasicMaterial({ color: '#eef6fb', transparent: true, opacity: .9 }))); scene.add(m); m.visible = false; return m; });
const respingo = (p, lf, t0, forca = 1) => { const u = lf - t0; if (u < 0 || u > 40) return;
  RESP.forEach((r, k) => { const a = (u - k * 5) / 30; if (a < 0 || a > 1) return; r.visible = true; r.position.set(p.x, AGUA_Y + .012, p.z); r.scale.setScalar((.05 + a * .5) * forca); r.material.opacity = .7 * (1 - a) * (1 - a); });
  GOTAS.forEach((g, k) => { const ang = k * 2.39 + t0 * .7, v = (.03 + (k % 4) * .008) * forca, h = .012 * (1 + (k % 3) * .4) * forca, y = v * u - .0035 * u * u; if (y < 0 || u === 0) return;
    g.visible = true; g.position.set(p.x + Math.cos(ang) * h * u, AGUA_Y + y, p.z + Math.sin(ang) * h * u); }); };
// arremesso (19/12, Bruno 20 s: "melhore a isca indo ao rio"): o s_fishingcast (a .8) recua a vara, passa por cima e solta no quadro 26 do clipe
// (ponta da vara medida: indo para a frente, no alto). Antes de soltar a boia pende 30 cm da ponta; solta da ponta, voa em arco (sai da ponta a ~3,5 m e desce em arco)
// por 22 quadros até o alvo, respinga e assenta; a linha sai da ponta, esticada no voo, e cede depois de cair
const SOLTA = 26 / .8, VOO = 22;
const lanca = (lf, f, tl, alvo, ry) => { const tr = tl + SOLTA, pt = vara(); if (!pt || !BOIA) return { caiu: false };
  if (lf < tr) { BOIA.position.set(pt.x, pt.y - .3, pt.z); BOIA.rotation.z = 0; BOIA.visible = true; linha(pt, BOIA.position.clone().add(new THREE.Vector3(0, -.04, 0)), 0); return { caiu: false }; }
  // de onde saiu: a ponta da vara no quadro da soltura (pose do jogo naquele quadro, refeita e desfeita aqui)
  const k = clamp((lf - tr) / VOO);
  if (k < 1) { ele(PE_ATUAL.p, ry, 's_fishingidle', f * .6, { mix: umaVez('s_fishingcast', tr, tl, .8, 6, 10) }); const p0 = vara();
    ele(PE_ATUAL.p, ry, 's_fishingidle', f * .6, { mix: umaVez('s_fishingcast', lf, tl, .8, 6, 10) });
    const x = lerp(p0.x, alvo.x, k), z = lerp(p0.z, alvo.z, k), y = lerp(p0.y, AGUA_Y, k * k) + Math.sin(Math.PI * k) * .4;
    BOIA.position.set(x, y, z); BOIA.rotation.z = k * 4; BOIA.visible = true; linha(vara(), BOIA.position, .04); return { caiu: false }; }
  boiaEm(alvo, f); respingo(alvo, lf, tr + VOO, 1); linha(vara(), BOIA.position, lerp(.03, .15, sm((lf - tr - VOO) / 18))); if (lf > tr + VOO + 30) aneis(alvo, f, 0);
  return { caiu: true, t: tr + VOO }; };
const PE_ATUAL = { p: null };
// alvo de enquadramento: um ponto (boia, peixe) acima das modais, como os pés dele (pesAcimaModais aceita qualquer objeto)
const ALVO_O = (() => { const o = new THREE.Object3D(); o.set = p => { o.position.set(p.x, AGUA_Y, p.z); o.updateMatrixWorld(true); return o; }; return o; })();
const bate = (lf, t, n = 16) => { const a = (lf - t) / n; return a < 0 || a > 1.6 ? 0 : a < .25 ? sm(a / .25) : 1 - sm((a - .25) / 1.35); };

// ---------- personagem ----------
const ele = (p, ry, clip, f, o = {}) => { pose(S, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, o.cima, o.mix] }); PZ.apoiar(S, o.base || 0);
  S.bat.visible = false; S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = false; if (S.shadow) S.shadow.visible = false; };
// clipe do jogo tocado uma vez a partir do quadro local t, misturado sobre a base (entra em `entra`, sai nos `sai` do fim)
const umaVez = (clip, lf, t, vel = .8, entra = 5, sai = 8, ate = 1) => { const n = Math.round(PZ.clipLen(clip) * ate), q = (lf - t) * vel; if (q < -entra * vel || q > n - 1) return undefined;
  return [clip, clamp(q, 0, n - 1), false, sm(clamp((lf - t + entra) / entra)) * (1 - sm(clamp((q - (n - 1 - sai * vel)) / (sai * vel)))), 0]; };
const fimDe = (clip, t, vel = .8, ate = 1) => t + Math.round(PZ.clipLen(clip) * ate) / vel;
// 19/12 (Bruno, 06 s: "orientação errada, muito de lado"): T0 fim e T1 sem o giro de perfil (RY1). Virado para o lago ele já fica 3/4 de frente
// para a câmera (para(PE, LONGE) = 1,32 rad; câmera 0,79) e a 2ª parte do s_fishpickup do jogo levanta o peixe ao lado do corpo e aponta para ele
const CAMV = Math.PI / 4, para = (p, q) => face(p.x, p.z, q.x, q.z), giro = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(k);
const FISGA = (lf, t) => umaVez('s_fishingstrike', lf, t - 2, .8, 4, 8, .52);   // só a 1ª metade (puxa a vara); a 2ª agacha
const pescar = (p, ry, f, lf, o = {}) => ele(p, ry, 's_fishingidle', f * .6, { mix: o.mix });

// ---------- pontos (coordenadas do mapa) ----------
const PE = W(26.3, 29.05), LONGE = W(30.8, 30.2), GERAL = W(24, 24);
const MEIO = k => new THREE.Vector3(lerp(PE.x, LONGE.x, k), 0, lerp(PE.z, LONGE.z, k)), ALVO3 = MEIO(.55);   // T3: a boia cai a 2,5 m, no quadro dele e acima das modais
const PEGA = 22;   // s_fishpickup: a mão chega à água no quadro 22 do clipe (o peixe aparece na mão dali)
// T6 (regra 18/12: câmera atrás não encara o sol baixo): ele chega de lado na tela (da direita para a esquerda), não de costas rumo ao sol do oeste
const CAMP = W(15.45, 18.75), CAMP_IN = W(16.65, 17.55), CAMP_ALTO = W(15.4, 19.6);
// 19/12 (Bruno, 31 s: "parece entrar na água"): a areia acaba em i 12,5 (ladrilho centrado); em 12,3 o agachar do s_fishpickup punha o pé na água → 0,65 m da beira
const PRAIA = W(11.85, 28.75), MARGEM = W(12.75, 28.9), BEIRA = W(14.9, 29.3), PRAIA_SAI = W(11.75, 25.9);
// T9 (autorrevisão 18/12): sentado a nordeste da TV, olhando para a tela, de LADO para a câmera (antes: de costas, vulto, TV fora do quadro)
const SENTA = W(9.75, 8.95), TVP = W(8, 10), CABANA = W(10.4, 10.6);
const mid = (a, b, k) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
// voo: chaves [quadro, ponto, altura]; zoom em escala (o ponto acompanha o tamanho do quadro); pés acima das modais só nos fechados (≤ 9)
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0] = ch[k], [t1, b, h1] = ch[Math.min(k + 1, ch.length - 1)], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0); camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, .45); if (h <= 9) pesAcimaModais(); };

// ---------- luz: o relógio do jogo + o lampião do ponto ----------
const LUZ = luzDoDia({ metade: 18 });
const LP = prop(new THREE.PointLight('#ffb060', 0, 7, 1.5)); scene.add(LP);
const TVL = prop(new THREE.PointLight('#9fc4ff', 0, 5, 1.6)); scene.add(TVL);
const BRILHO = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(.3, 'rgba(255,170,80,.45)'); r.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = prop(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.scale.set(.8, .8, 1); scene.add(sp); sp.visible = false; return sp; })();
// lampião aceso (k 0..1) no objeto; o clarão segue o objeto (no chão ou na mão)
const acende = (obj, k, f) => { if (!obj) return; obj.updateMatrixWorld(true); const p = obj.getWorldPosition(new THREE.Vector3()); _b.setFromObject(obj);
  LP.position.set(p.x, (_b.min.y + _b.max.y) / 2 + .12, p.z); LP.intensity = 6.5 * k * (1 + Math.sin(f * .31) * .03);
  BRILHO.visible = k > .02; BRILHO.position.set(p.x, (_b.min.y + _b.max.y) / 2, p.z); BRILHO.material.opacity = .85 * k; };
const hora = (h0, h1, lf, len) => LUZ.hora(lerp(h0, h1, clamp(lf / len)));
const seta = setaObjeto(), setaR = setaObjeto('#e0263f');
// cabana: o piso de cima (forro) e as paredes da frente saem nas tomadas de dentro, para a câmera ver o interior
const FORRO = [], tileDe = m => { for (let q = m, n = 0; q && n < 5; q = q.parent, n++) if (q.userData?.tile) return q.userData.tile; return ''; };
MAPA.C.G.updateMatrixWorld(true);
MAPA.C.G.traverse(m => { if (!m.isMesh) return; const p = m.getWorldPosition(new THREE.Vector3()), i = p.x - X0 - .5, j = p.z - Z0 - .5;
  const naCabana = i > 7 && i < 14 && j > 7 && j < 14;
  const bx = new THREE.Box3().setFromObject(m), alto = bx.min.y > 2.0 && bx.max.x > X0 + 7.5 && bx.min.x < X0 + 14.5 && bx.max.z > Z0 + 7.5 && bx.min.z < Z0 + 14.5;   // piso de cima em malha única (instanciada): a posição dela não é a do ladrilho
  if (alto || naCabana && (p.y > 2.0 || /^walls/.test(tileDe(m)) && (i > 12.4 || j > 12.4))) FORRO.push(m); });   // forro e paredes leste/sul (as da frente da câmera)
const dentro = on => FORRO.forEach(m => { m.visible = !on; });

const mundo = f => { MAPA.atualizar?.(f); dentro(false);
  [ROD, BASS, GILL, LIXO, LANT, BOIA, LAMP_CAMP, LAMP_PRAIA, LAMP_CABANA, VARA_AREIA, ...FILA].forEach(o => { if (o) o.visible = false; });
  flanco(false); LINHA.visible = false; [...ANEIS, ...RESP, ...GOTAS].forEach(r => { r.visible = false; }); LP.intensity = 0; TVL.intensity = 0; BRILHO.visible = false; seta(null, 0); setaR(null, 0);
  if (VARA_CHAO) VARA_CHAO.visible = false; if (PEIXE_PIER) PEIXE_PIER.visible = true; if (LAMP_CAMP) LAMP_CAMP.visible = true; if (LAMP_PRAIA) LAMP_PRAIA.visible = true; if (LAMP_CABANA) LAMP_CABANA.visible = true; };
// fileira de peixes no chão: n peixes a partir de `de`, um a cada `passo` na direção `dir`
// a fileira começa depois das toras do mapa (l38/l39 em x 13,6–13,9): antes, os primeiros peixes atravessavam as toras
const FILA0 = W(14.7, 20.45);
// cesto (T7 e T8): vira para o cesto, agacha (s_lootlow para a frente), no fundo troca o peixe e volta de pé (o mesmo clipe ao contrário)
const RYC = face(CAMP.x, CAMP.z, X0 + .5 + 15.0, Z0 + .5 + 19.2);   // cesto à esquerda dele na tela: agacha de perfil, mão e cesto visíveis (nunca de costas)
const cesto = (lf, t0, v) => { const n = PZ.clipLen('s_lootlow'), d = (n - 1) / v, u = lf - t0;
  return { q: clamp(u < d ? u * v : (2 * d - u) * v, 0, n - 1), fundo: u >= d, ativo: u >= 0 && u < 2 * d, fim: t0 + 2 * d }; };
const fila = (n, de, dir, passo = .48, y = .012) => FILA.forEach((o, k) => { o.visible = k < n; if (!o.visible) return; o.position.set(de.x + dir.x * passo * k, y, de.z + dir.z * passo * k); o.rotation.y = .5 + (k % 3) * .15; });

// fração da fala em que a voz chega à palavra (PAL), em quadros locais da tomada
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag); if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"');
  const w = t.slice(0, i).split(/\s+/).filter(Boolean).length; return E.PAL && E.PAL[k] && E.PAL[k][w] != null ? E.PAL[k][w] * 30 + 3 : len * i / t.length * .8; };

const TOMADAS = [
  // T0 gancho — alto: o lago e o píer (1,5 s) → desce até ele; a boia afunda, ele fisga (s_fishingstrike) e tira o peixe (s_fishpickup)
  (lf, f, len, c) => { hora(17, 17.1, lf, len); if (PEIXE_PIER) PEIXE_PIER.visible = false; const t = len * .34, tp = len * .56, n = PZ.clipLen('s_fishpickup');
    if (lf < tp) { pescar(PE, para(PE, LONGE), f, lf, { mix: FISGA(lf, t) }); pesca(f, LONGE, bate(lf, t), t); }
    else { const q = (lf - tp) * .8; ele(PE, para(PE, LONGE), 's_fishpickup', Math.min(q, n - 1), { loop: false, mix: q < 8 ? ['s_fishingidle', f * .6, true, 1 - sm(q / 8), 0] : undefined });
      if (BASS) BASS.visible = q >= PEGA; if (q < PEGA) respingo(W(26.85, 29.2), lf, tp + 4, .7); if (VARA_CHAO) VARA_CHAO.visible = true; }   // a mão chega à água no quadro 22 do clipe: o peixe sai dali   // larga a vara no píer para tirar o peixe (antes ela sumia da mão)
    voo(c, lf, [[0, GERAL, 20], [45, GERAL, 20], [len * .55, MEIO(.25), 8], [len, MEIO(.1), 6.2]]); },
  // T1 dois por centímetro — perto, de lado: segura o peixe (s_idle), o peixe inteiro na horizontal
  // 19/12: segue o mesmo s_fishpickup do fim da T0 (sem salto de pose), devagar, no trecho em que ele mostra o peixe (quadros ~74 → 134)
  (lf, f, len, c) => { hora(17.1, 17.25, lf, len); if (PEIXE_PIER) PEIXE_PIER.visible = false; const E = window.EP, L0 = (E.T[1] - E.T[0]) * 30, q0 = L0 * .44 * .8;
    ele(PE, para(PE, LONGE), 's_fishpickup', Math.min(q0 + lf * .3, 140), { loop: false }); if (BASS) { BASS.visible = true; seta(BASS, lf); } if (VARA_CHAO) VARA_CHAO.visible = true;
    voo(c, lf, [[0, MEIO(.05), 5.2], [len, PE, 4.6]]); },   // autorrevisão: mais perto, no peixe (R10); pés acima das modais
  // T2 lixo — outra lançada: puxa lixo (s_fishingpickup_trash) e reprova de frente (s_emotethumbsdown); o peixe da T0 no píer (l6)
  (lf, f, len, c) => { hora(17.4, 17.5, lf, len); const n = PZ.clipLen('s_fishingpickup_trash'), q = lf * .8, tq = fimDe('s_fishingpickup_trash', 0) - 4;
    if (lf < tq) { ele(PE, para(PE, LONGE), 's_fishingpickup_trash', Math.min(q, n - 1), { loop: false }); vara(); if (LIXO) LIXO.visible = q > n * .35; }
    else { ele(PE, giro(para(PE, LONGE), CAMV, (lf - tq) / 14), 's_idle', f * .8, { mix: umaVez('s_emotethumbsdown', lf, tq + 6) }); if (LIXO) LIXO.visible = true; }
    voo(c, lf, [[0, MEIO(.1), 8], [len, MEIO(.05), 7]]); },
  // T3 nível zero — de cima: lança (s_fishingcast) e espera; a boia longe com as ondulações
  (lf, f, len, c) => { hora(17.6, 17.75, lf, len); const tl = len * .12, ry = para(PE, LONGE); PE_ATUAL.p = PE;
    pescar(PE, ry, f, lf, { mix: umaVez('s_fishingcast', lf, tl, .8, 6, 10) }); lanca(lf, f, tl, ALVO3, ry);
    voo(c, lf, [[0, MEIO(.2), 7.2], [tl + SOLTA, MEIO(.28), 7.6], [len, MEIO(.33), 8.2]]); pesAcimaModais(ALVO_O.set(ALVO3)); },   // 19/12: a câmera acompanha a boia até a água (ele e a boia no quadro)
  // T4 margem — corte para a praia, aberto do alto: boia a poucos quadrados da areia (seta vermelha), lampião na areia
  // 19/12 (Bruno, 31 s: "animação muito rápida; trabalhe ele lutando com o peixe e pegando"): morde (boia afunda) → fisga (1ª metade do s_fishingstrike)
  // → briga de 3,7 s com os puxões do jogo (Bob_FishingPull_L/R/Centre, lado conforme o peixe), linha esticada até o peixe, que vem em zigue-zague
  // da boia até a beira respingando → larga a vara na areia e tira o peixe (s_fishpickup a .65), terminando mostrando o peixe
  (lf, f, len, c) => { hora(17.85, 18.0, lf, len); const tb = Math.round(len * .3), ts = tb + 36, FT = 110, tf = ts + FT, n = PZ.clipLen('s_fishpickup'), ry = para(PRAIA, BEIRA);
    const peixe = t => { const u = clamp((t - ts) / FT), b = mid(BEIRA, MARGEM, sm(u)), lado = Math.sin(u * Math.PI * 3) * .7 * (1 - u), dx = MARGEM.x - BEIRA.x, dz = MARGEM.z - BEIRA.z, d = Math.hypot(dx, dz);
      return new THREE.Vector3(b.x - dz / d * lado, 0, b.z + dx / d * lado); };
    if (lf < ts) { pescar(PRAIA, ry, f, lf, { mix: FISGA(lf, tb + 8) }); pesca(f, BEIRA, bate(lf, tb, 24), tb); if (lf < tb + 10) setaR(BOIA, lf - 10); if (lf >= tb) respingo(BEIRA, lf, tb, .6); }
    else if (lf < tf) { const SEG = 24, i = Math.floor((lf - ts) / SEG), u = lf - ts - i * SEG, P = peixe(lf);
      const fr = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), rel = (P.x - PRAIA.x) * fr.z - (P.z - PRAIA.z) * fr.x;   // > 0: o peixe à esquerda dele
      const pux = (k, t) => { const Q = peixe(ts + k * SEG + 12), r2 = (Q.x - PRAIA.x) * fr.z - (Q.z - PRAIA.z) * fr.x; return 's_fishingpull_' + (r2 > .25 ? 'l' : r2 < -.25 ? 'r' : 'centre') + (k % 2 ? '02' : ''); };
      const mix = i === 0 ? (u < 8 ? ['s_fishingidle', f * .6, true, 1 - sm(u / 8), 0] : undefined) : (u < 6 ? [pux(i - 1), 18, false, 1 - sm(u / 6), 0] : undefined);
      ele(PRAIA, ry, pux(i), Math.min(u * .8, 18), { loop: false, mix });
      boiaEm(P, f, .7); const pt = vara(); if (pt) linha(pt, BOIA.position, 0);
      const tR = ts + Math.floor((lf - ts) / 14) * 14; respingo(peixe(tR), lf, tR, .55 + .2 * Math.sin(tR)); }
    else { const q = (lf - tf) * .65; ele(PRAIA, ry, 's_fishpickup', Math.min(q, n - 1), { loop: false, mix: q < 8 ? ['s_fishingpull_centre', 18, false, 1 - sm(q / 8), 0] : undefined });
      if (GILL) GILL.visible = q >= PEGA; if (q < PEGA) respingo(MARGEM, lf, tf, .5); if (q < 12) vara(); else if (VARA_AREIA) VARA_AREIA.visible = true; }   // agachado, larga a vara na areia ao lado (a mesma da T5)
    voo(c, lf, [[0, W(13.4, 28.9), 10], [tb - 10, W(13.3, 28.95), 9.4], [ts + 20, W(13.0, 28.95), 8.2], [tf, W(12.6, 28.9), 6.6], [len, W(12.3, 28.85), 5.6]]);   // ele e a boia entre o título e as modais
    if (lf < tf) pesAcimaModais(ALVO_O.set(lf < ts ? BEIRA : peixe(lf))); else pesAcimaModais(ALVO_O.set(MARGEM)); },   // a boia e a briga acima das modais (antes atrás delas)
  // T5 re-gancho — na praia, a vara deitada na areia e o peixe pequeno na mão; vira de frente: "não é isso" (s_emoteno); câmera chega devagar
  (lf, f, len, c) => { hora(18.0, 18.15, lf, len); if (VARA_AREIA) VARA_AREIA.visible = true; if (GILL) GILL.visible = true;
    ele(PRAIA, giro(para(PRAIA, BEIRA), CAMV, lf / 14), 's_idle', f * .8, { mix: lf < 10 ? ['s_fishpickup', 66, false, 1 - sm(lf / 10), 0] : umaVez('s_emoteno', lf, len * .2) });   // 19/12: sai da pose do fim da T4 (sem salto)
    voo(c, lf, [[0, W(13.2, 28.8), 7.5], [len, PRAIA, 5.4]]); },
  // T6 VIRADA — acampamento no crepúsculo: chega andando com o peixe (s_walk), para, olha o peixe (s_idle) e reprova em "um quarto"
  (lf, f, len, c) => { hora(18.45, 18.65, lf, len); const tw = 38, k = clamp(lf / tw), p = mid(CAMP_IN, CAMP, k), r = para(CAMP_IN, CAMP);
    if (lf < tw) ele(p, r, 's_walk', lf * 1.0); else ele(CAMP, giro(r, CAMV, (lf - tw) / 14), 's_idle', f * .8, { mix: lf - tw < 8 ? ['s_walk', tw, true, 1 - sm((lf - tw) / 8), 0] : umaVez('s_emotethumbsdown', lf, na(6, 'um quarto', len) - 6) });
    if (BASS) BASS.visible = true; acende(LAMP_CAMP, 1, f);   // decupagem T6: o robalo do gancho; lampião aceso (personagem escuro 41 < 45)
    voo(c, lf, [[0, CAMP_ALTO, 13], [tw, CAMP, 7.5], [len, CAMP, 6]]); },
  // T7 nível 3 e dezenas de peixes — do alto: ele guarda o robalo no cesto (s_lootlow, agacha e volta: a mão fica vazia com motivo) e, de
  // frente, fica indeciso (s_emoteundecided) em "dezenas"; a fileira de peixes cresce para fora do quadro
  (lf, f, len, c) => { hora(18.8, 18.9, lf, len); const k = cesto(lf, 16, 1);
    if (k.ativo) { ele(CAMP, RYC, 's_lootlow', k.q, { loop: false }); if (BASS) BASS.visible = !k.fundo; }
    else if (lf < 16) { ele(CAMP, giro(CAMV, RYC, lf / 16), 's_idle', f * .8); if (BASS) BASS.visible = true; }
    else ele(CAMP, giro(RYC, CAMV, (lf - k.fim) / 16), 's_idle', f * .8, { mix: lf - k.fim < 8 ? ['s_lootlow', 0, false, 1 - sm((lf - k.fim) / 8), 0] : umaVez('s_emoteundecided', lf, na(7, 'dezenas', len) - 4) });
    fila(Math.min(18, Math.floor(clamp((lf - 4) / (len * .7)) * 18)), FILA0, { x: 1, z: 0 }, .6); acende(LAMP_CAMP, 1, f);
    voo(c, lf, [[0, W(15.5, 19.6), 7], [len, W(15.9, 19.9), 9.2]]); },   // 19/12: mais perto (ele e a fileira de peixes)
  // T8 quatro vezes — tira o peixe do cesto (s_lootlow: agacha, pega, levanta) e faz joinha (s_thumbsup) em "quatro vezes"; a fileira encolhe
  (lf, f, len, c) => { hora(18.9, 19.0, lf, len); const tj = na(8, 'quatro', len) - 8, n = PZ.clipLen('s_lootlow'), k = cesto(lf, 16, Math.max(1, 2 * (n - 1) / Math.max(30, tj - 46)));
    if (k.ativo) { ele(CAMP, RYC, 's_lootlow', k.q, { loop: false }); if (BASS) BASS.visible = k.fundo; }
    else if (lf < 16) ele(CAMP, giro(CAMV, RYC, lf / 16), 's_idle', f * .8);
    else { ele(CAMP, giro(RYC, CAMV, (lf - k.fim) / 16), 's_idle', f * .8, { mix: lf < tj ? (lf - k.fim < 8 ? ['s_lootlow', 0, false, 1 - sm((lf - k.fim) / 8), 0] : undefined) : umaVez('s_thumbsup', lf, tj) }); if (BASS) BASS.visible = true; }
    fila(Math.max(4, 18 - Math.floor(clamp((lf - k.fim) / 30) * 14)), FILA0, { x: 1, z: 0 }, .6); acende(LAMP_CAMP, 1, f);
    voo(c, lf, [[0, W(16, 20.1), 12], [len * .5, W(15.6, 19.2), 7], [len, W(15.5, 19.1), 6.2]]); },
  // T9 TV — dentro da cabana: sentado no chão (s_sitground) a menos de 5 quadrados da TV ligada; lampião no chão
  (lf, f, len, c) => { hora(19.6, 19.75, lf, len); dentro(true); ele(SENTA, para(SENTA, TVP), 's_sitground', f * .8); acende(LAMP_CABANA, .8, f);
    TVL.position.set(TVP.x + .6, 1.0, TVP.z); TVL.intensity = 3.2 + Math.sin(f * .9) * .4 + Math.sin(f * 2.3) * .25;
    voo(c, lf, [[0, W(9.2, 9.7), 6.2], [len, W(9.1, 9.6), 5]]); },
  // T10 regra prática — volta ao píer à noite: lança longe da beira (s_fishingcast → s_fishingidle); lampião aceso nas tábuas
  (lf, f, len, c) => { hora(20.1, 20.3, lf, len); const tl = len * .12, ry = para(PE, LONGE); PE_ATUAL.p = PE;
    pescar(PE, ry, f, lf, { mix: umaVez('s_fishingcast', lf, tl, .8, 6, 10) }); const L = lanca(lf, f, tl, LONGE, ry); if (L.caiu) seta(BOIA, lf - L.t);   // o mesmo arremesso da T3
    acende(LAMP_PIER, 1, f); voo(c, lf, [[0, MEIO(.2), 9.5], [len, MEIO(.3), 8.5]]); },   // 19/12: mais perto (antes 18 → 15)
  // T11 pergunta — vira de frente e acena (s_emotewavebye) com a vara; câmera fecha nele e sobe no fim
  (lf, f, len, c) => { hora(20.3, 20.5, lf, len); const tw = len * .3; pescar(PE, giro(para(PE, LONGE), CAMV, (lf - tw + 14) / 14), f, lf, { mix: umaVez('s_emotewavebye', lf, tw) });
    pesca(f, LONGE, 0); acende(LAMP_PIER, 1, f); voo(c, lf, [[0, MEIO(.1), 7], [len * .6, PE, 6], [len, GERAL, 16]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { mundo(f); fn(lf, f, len, c); }));
