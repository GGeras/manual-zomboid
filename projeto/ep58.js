// EP 58 — 30% lido é nada — cenas 3D (prévia da v2, 18/12). Roteiro: roteiros/ep58-livro-metade.md (decupagem T0–T12).
// Lugar: casaDentro (nicho "Interior da casa") com os 4 cantos do roteiro: (1) sala com a poltrona de leitura, a estante cheia e a janela
// com tábuas; (2) mesa de estudo na sala (mesa e cadeira do jogo); (3) oficina no cômodo ao lado (bancada 3D, tábuas, pregos, lampião);
// (4) varanda da porta lateral com a van-biblioteca do jogo na chuva. Luz: mapa de luz do jogo (luzmapa.js) + vela e lampião (luz.js; na T5 o lampião aceso na mão).
// Personagem com roupa de casa do jogo (roteiro R4): Shirt_Lumberjack, Trousers_Denim, Shoes_Brown, Glasses_Reading (+ Jacket_PaddedDOWN na chuva). 19/12: suéter → flanela (furos da malha)
import { THREE, PZ, pose, S, Z, light, scene, U, cam, prop } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, solto, camOn, clima, clarao, rota, VEL, pocas, chuvaChao, umaLuz, sombras, PISO, arvore } from './cenarios.js';
import { rain } from './sets.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais, setaObjeto } from './animacoes.js';
import { luzMapa } from './luzmapa.js';
import { luz } from './luz.js';
import { vestidoCom } from './extra/zumbis.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_emoteshrug', 's_emoteno', 's_emoteyes', 's_emotewavehi', 's_emoteundecided', 's_idleflashlight', 's_lootlow', 's_walk', 's_emoteyawn2h', 's_thumbsup', 's_idlehammer_surface', 's_lootmid'));

// ---------- lugar: a casa (cenario.casaDentro) ----------
const CASA = casaDentro(-60, 80, { preparado: false }), C = CASA.C, K = C.at;
// variações do roteiro: estante baixa (_19) e estante branca (_44) do jogo na parede N da sala, ao lado da estante cheia
const EST19 = C.obj('furniture_shelving_01_19', 2, 0, { m3d: true }), EST44 = C.obj('furniture_shelving_01_44', 5, 0, { m3d: true });   // autorrevisão 18/12 (R9): 3D, os volumes ficam em cima
// canto 2: mesa de estudo (mesa longa clara do jogo, 3D para o que fica no tampo) e cadeira da casa virada para ela (frente E)
// autorrevisão 18/12 (R9): cadeira 3D do jogo (a mesma _56 da cozinha, frente E); o sprite cobria as pernas dele sentado à mesa
const MESA = C.obj('furniture_tables_high_01_13', 5, 6, { m3d: true }), CAD = C.obj('furniture_seating_indoor_01_56', 4, 6, { m3d: true });
// 19/12 (Bruno, 13 s: "posição da mesa, coloque de lado, não reta"): a mesa gira 90° — ele senta no lado comprido, não na ponta
MESA.rotation.y = Math.PI / 2; MESA.updateMatrixWorld(true);
window.__E58 = { MESA };   // sonda (conferência de quadros)
// autorrevisão 18/12: as 2 poltronas de couro da sala viram o modelo 3D do jogo (a caixa projetada do sprite entortava as pernas dele sentado)
C.G.children.filter(o => o.userData.tile === 'furniture_seating_indoor_02_45').forEach(o => { o.visible = false; C.obj('furniture_seating_indoor_02_45', Math.round(o.position.x), Math.round(o.position.z), { m3d: true }); });
// 19/12 (Bruno, 01 s: "ajuste a textura da poltrona"): a textura do modelo 3D (projetada do sprite do jogo) saía borrada e riscada de perto (filtro linear
// esticando o pixel do sprite) e com faces sem desenho em cinza. Agora: pixel nítido como no jogo (Nearest, com mipmap para longe) e as faces cinza
// recebem o couro do próprio sprite (a média do couro com a variação do desenho), sem cor inventada
const POLT_FEITA = new Set(); let poltOk = false;
const poltronaNitida = () => { if (poltOk) return; const feitos = POLT_FEITA; let falta = false;
  C.G.traverse(o => { const t = o.isMesh && o.material?.map; if (!t || feitos.has(t)) return; let p = o; while (p && p.userData?.tile !== 'furniture_seating_indoor_02_45') p = p.parent; if (!p) return; feitos.add(t);
    const im = t.image; if (!im || !im.width) { falta = true; return; } const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, cv.width, cv.height), a = d.data, couro = [];
    for (let k = 0; k < a.length; k += 4) if (a[k + 3] > 200 && a[k] > a[k + 2] + 15) couro.push(k);
    for (let k = 0; k < a.length; k += 4) { const cinza = a[k + 3] > 200 && Math.abs(a[k] - a[k + 2]) < 4 && Math.abs(a[k] - a[k + 1]) < 4 && (a[k] === 108 || a[k] === 45);
      if (cinza && couro.length) { const q = couro[(k * 2654435761 >>> 0) % couro.length]; a[k] = a[q]; a[k + 1] = a[q + 1]; a[k + 2] = a[q + 2]; } }
    x.putImageData(d, 0, 0); t.image = cv; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; }); poltOk = feitos.size > 0 && !falta; };
// canto 3: oficina no cômodo ao lado (quarto da casa): bancada 3D do jogo encostada na parede do lado da câmera
const BANC = C.obj('furniture_tables_high_01_12', 4, 11.6, { m3d: true });
// 19/12 (Bruno, 08 s, 47 s e 01:12: "ajuste a orientação da mesa e do personagem nela"): ele martelava na ponta estreita da bancada. Bancada girada 90°
// (tampo i 3,5–4,5 · j 11,33–11,87), ele no meio do lado comprido, de frente para a câmera, com a tábua sob o martelo
BANC.rotation.y = Math.PI / 2; BANC.updateMatrixWorld(true);
const topo = m => (m && m.userData && m.userData.h) || .675;
// regra nova (18/12): porta no caminho entra aberta com o desenho aberto do jogo. T4 sai pela porta da sala (W, j 6): fechada _4 → aberta _6 (moveis.js "ab")
const PORTA_F = C.G.children.filter(o => o.userData.tile === 'fixtures_doors_01_4'), PORTA_A = C.parede('W', 'fixtures_doors_01_6', 0, 6, { off: .02 });
const porta = aberta => { PORTA_F.forEach(o => { o.visible = !aberta; }); if (PORTA_A) PORTA_A.visible = aberta; };
// revisão ângulo/cenário 18/12 (Bruno: "o que mostra no ângulo da câmera"): com ele lá fora (T4, T12), a parede W da casa ficava entre a câmera e ele
// (metade de baixo do quadro). Como o jogo faz com a parede na frente de quem está atrás dela: parede W cortada baixa (o mesmo corte das paredes do lado da câmera)
// + a ponta da parede N do quarto (j 8, i 0..2), que fica entre a câmera e a porta da sala
const PAREDE_W = C.G.children.filter(o => (o.position.x === 0 && o.position.z >= 0 && o.position.z <= 12 && /^(walls_interior_house_01_(36|44|46)|walls_interior_detailing_01_32|fixtures_windows_01_16|fixtures_windows_curtains_01_28|carpentry_01_12|walls_decoration_01_52)$/.test(o.userData.tile || ''))
  || (o.position.z === 8 && o.position.x >= 0 && o.position.x <= 2 && /^walls_interior_(house|detailing)_01_\d+$/.test(o.userData.tile || '')));
const CORTE_W = [], corteN = C.G.children.length; for (let j = 0; j <= 12; j++) if (j !== 6) C.parede('W', 'walls_interior_house_01_36', 0, j, { h: .42 });
for (let i = 0; i <= 2; i++) C.parede('N', 'walls_interior_house_01_37', i, 8, { h: .42 }); CORTE_W.push(...C.G.children.slice(corteN));
// 19/12 (Bruno, 13 s: "a parede tampando a câmera"): na mesa de estudo (T2, T3, T7) a parede entre a sala e a oficina (linha j 8, i 2–5) fica entre a câmera e ele.
// Mesmo corte baixo do jogo (parede do lado da câmera), com o mesmo desenho de cada trecho
const PAREDE_8 = C.G.children.filter(o => o.position.z === 8 && o.position.x >= 2 && o.position.x <= 5 && o.visible && /^walls_interior_(house|detailing)_01_\d+$/.test(o.userData.tile || ''));
const CORTE_8 = [], corte8 = C.G.children.length; PAREDE_8.filter(o => /house/.test(o.userData.tile)).forEach(o => C.parede('N', o.userData.tile, o.position.x, 8, { h: .42 })); CORTE_8.push(...C.G.children.slice(corte8));
CORTE_8.forEach(o => { o.visible = false; });
const corta8 = sim => { PAREDE_8.forEach(o => { o.visible = !sim; }); CORTE_8.forEach(o => { o.visible = sim; }); };
const cortaW = sim => { PAREDE_W.forEach(o => { o.visible = !sim; }); CORTE_W.forEach(o => { o.visible = sim; }); if (sim) { PORTA_F.forEach(o => { o.visible = false; }); if (PORTA_A) PORTA_A.visible = false; } };

// 19/12 (Bruno: "cenário ao final do vídeo vazio"): o lado de fora da porta vira a frente de uma casa do jogo, com os mesmos elementos aprovados
// da rua (cenarios.js rua): rua de asfalto e calçada ao longo da casa, entrada de asfalto onde a van para, postes, placa, árvores, arbustos
// junto da parede e o carro de um vizinho parado na rua. Só sprites e modelos do jogo
C.chao(PISO.grama, -18, -10, -11, 16, { seed: 4, sorte: true });
C.chao([PISO.asfalto[0]], -10, -10, -9, 16, { y: .02 }); C.chao([PISO.calcada[0]], -8, -10, -8, 16, { y: .025 });
C.chao([PISO.asfalto[0]], -7, 5, -2, 7, { y: .02 });
[[-8, 1], [-8, 12]].forEach(([i, j]) => C.obj('lighting_outdoor_01_1', i, j, { w: .3, d: .3 })); C.obj('street_decoration_01_0', -8, 9, { w: .5, d: .5 });
[[-6, 1], [-5, 11], [-3, 13], [-13, 3], [-13, 10]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k + 2));
[[-1, 1], [-1, 3], [-1, 10], [-1, 12], [-6, 9]].forEach(([i, j], k) => C.obj(['f_bushes_1_100', 'f_bushes_1_101', 'f_bushes_1_103', 'f_bushes_1_105'][k % 4], i, j, { w: .6, d: .6 }));
{ const car = PZ.vehicle('normal', '#2f4a6b'); car.position.set(-9.5, 0, 11.5); car.rotation.y = 0; C.G.add(car); }

// ---------- itens do jogo (malha + textura do jogo), assentados pela base ----------
const OBJ = {}; window.__E58.OBJ = OBJ;
let H = null, H2 = null, LIVRO = null, LIVRO2 = null, MART = null, LAMPM = null, VAN = null, RATO = null, GUAX = null;
const cx = new THREE.Box3(), v3 = new THREE.Vector3();
const medida = (g, lado) => { cx.setFromObject(g).getSize(v3); g.scale.multiplyScalar(lado / Math.max(v3.x, v3.y, v3.z, .001)); };
window.__TILES.push((async () => {
  for (const c of ['LightSource', 'ToolWeapon', 'Material', 'MaterialWeapon', 'Household', 'Junk', 'Container', 'Food', 'GardeningWeapon', 'WaterContainer']) { try { await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default); } catch (e) { console.warn('EP58 lote', c, e.message); } }
  const it = n => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94);
  const poe = (nome, malha, i, y, j, lado, ry = 0, deita = false, pe = false) => { if (!PZ.hasMesh(malha)) { console.warn('EP58 sem malha', malha); return; } const g = it(malha); medida(g, lado); if (pe) g.rotation.z = Math.PI / 2;   // pe: livro em pé na prateleira, lombada para a câmera
    OBJ[nome] = solto(C, g, i, y, j, { ry, deita }); return OBJ[nome]; };
  // 19/12 (Bruno: "falta vegetação, ferramentas/objetos"; R5): gramado da frente com malhas 3D do jogo (tufo de grama, dente-de-leão, pedra) e
  // plantas do jogo (desenho), sorteio fixo; livre o caminho porta → van (j 4,5–7,5), a entrada de asfalto e a calçada. Canto de jardim junto do
  // arbusto do lado da casa: ancinho e enxada deitados e um balde do jogo
  { let sem = 5811; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; }; let n = 0;
    const zonas = [[-6.8, -1.3, 0, 4.3, 22], [-6.8, -1.3, 7.8, 13.8, 26], [-17.8, -11.2, -9, 15.8, 46]];
    zonas.forEach(([i0, i1, j0, j1, k]) => { for (let t = 0; t < k; t++) { const i = i0 + rnd() * (i1 - i0), j = j0 + rnd() * (j1 - j0), r = rnd();
      if (r < .62) poe('tufo' + n++, 'grasstuft', i, 0, j, .34 + rnd() * .14, rnd() * 6.28); else if (r < .8) poe('flor' + n++, 'dandelion_ground', i, 0, j, .26, rnd() * 6.28);
      else if (r < .88) poe('pedra' + n++, 'stone', i, 0, j, .16, rnd() * 6.28); else C.obj('d_plants_1_' + [0, 1, 2, 3, 8, 9][Math.floor(rnd() * 6)], Math.round(i), Math.round(j), { w: .5, d: .5 }); } });
    poe('ancinho', 'rake', -1.9, 0, 9.4, 1.3, .3, true); poe('enxada', 'gardenhoe', -2.3, 0, 10.4, 1.2, -.2, true); poe('baldeJ', 'bucket_ground', -1.6, 0, 11.1, .34); }
  // canto 1: vela na estante baixa, lampião no chão ao lado da poltrona, livros em fila na estante baixa (T10)
  poe('vela', 'candleground', 2.33, topo(EST19), -.22, .14, 0, false, true);   // 19/12: vela acesa em pé (deitada não faz sentido)   // autorrevisão 18/12: dentro do tampo medido da estante 3D (i 1,6–2,4 · j −0,38 a −0,06)
  poe('lampSala', 'lantern_hurricane', .95, .03, 1.25, .32); if (OBJ.lampSala) OBJ.lampSala.userData.p0 = OBJ.lampSala.position.clone();   // autorrevisão 18/12: no tapete (3 cm), não a 4,5 cm
  // autorrevisão 18/12 (T10 da v2): os 5 volumes EM PÉ, em fila na estante baixa (deitados um sobre o outro liam como um livro só)
  [0, 1, 2, 3, 4].forEach(k => poe('vol' + k, 'bookfancyclosed', 2.07 + k * .05, topo(EST19), -.22, .2, 0, false, true));
  // canto 2: vela e despertador na mesa de estudo
  poe('velaMesa', 'candleground', 5.05, topo(MESA), 6.3, .14, 0, false, true);   // 19/12: dentro do tampo da mesa girada (i 4,73–5,27 · j 5,5–6,5)
  poe('relogio', 'alarmclock', 4.95, topo(MESA), 5.75, .15, -Math.PI / 4);
  poe('livroMesa', 'bookfancyclosed', 4.86, topo(MESA), 6.05, .22, Math.PI / 2);   // 19/12 (Bruno, 28 s): pousado na mesa enquanto ele boceja
  // canto 3: lampião, tábuas e pregos na bancada; livro fechado parado ao lado
  // autorrevisão 18/12: tudo DENTRO do tampo medido da bancada (i 3,73–4,27 · j 11,10–12,10); lampião, pregos e livro estavam no ar ao lado dela
  // 19/12: tampo girado (i 3,5–4,5 · j 11,33–11,87): tábua no meio, ao longo do lado dele (sob o martelo); livro parado na ponta esquerda; lampião e pregos no fundo
  poe('lampBanc', 'lantern_hurricane', 4.36, topo(BANC), 11.74, .32); poe('tabua', 'plank', 4.0, topo(BANC), 11.55, .9, Math.PI / 2, true);
  poe('pregos', 'nails', 4.12, topo(BANC), 11.76, .1); poe('livroBanc', 'bookfancyclosed', 3.66, topo(BANC), 11.72, .22, 0);
  poe('martBanc', 'hammer', 4.3, topo(BANC), 11.4, .3, Math.PI / 2, true);   // T10: o martelo que ele pega depois de pousar o livro
  // 19/12 (Bruno, 50 s: "quarto vazio, ambientação fraca"): a oficina ganha o que uma oficina do jogo tem, tudo malha + textura do jogo (catálogo aprovado),
  // encostado na parede do lado da câmera e no canto W, longe do caminho dele: caixa de ferramentas, pilha de toras, tábuas empilhadas, marreta, pé de cabra, caixa de pregos
  poe('of_caixaFerr', 'toolbox_ground', 4.95, .012, 11.15, .5, -.35);
  poe('of_toras', 'fourlogsstack', .55, .012, 11.85, 1.0, Math.PI / 2);
  [0, 1, 2].forEach(k => poe('of_tabua' + k, 'plank', 2.05 + k * .03, .012 + k * .028, 12.12 - k * .1, .9, 0, true));
  poe('of_marreta', 'sledgehammer', 3.05, .012, 12.2, .9, .25, true); poe('of_pe', 'crowbar', 1.35, .012, 12.25, .6, -.2, true);
  poe('of_pregosCx', 'nailsbox', 3.88, topo(BANC), 11.76, .12, .4);
  // canto 4: lampião na varanda (T12)
  poe('lampVar', 'lantern_hurricane', -.55, .012, 6.9, .32);   // no chão de fora (1,2 cm), não a 4,5 cm
  Object.values(OBJ).forEach(g => { g.visible = false; });

  // 19/12: o suéter do jogo (malha bob_jumper, a mesma de todos os suéteres) tem 2 furos na barriga que apareciam como triângulos pretos → camisa de flanela do jogo (pintada no corpo, sem malha)
  H = await vestidoCom(['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_Brown', 'Glasses_Reading'], scene, { hair: 'short' }); H.g.visible = false; sombras(H.g);
  // 19/12 (Bruno: "a blusa atravessa ele"): o capuz levantado da Jacket_Padded deixava o cabelo atravessar e o suéter vazava por baixo → jaqueta do jogo com o capuz abaixado, sem o suéter
  H2 = await vestidoCom(['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_Brown', 'Glasses_Reading', 'Jacket_PaddedDOWN'], scene, { hair: 'short' }); H2.g.visible = false; sombras(H2.g);
  [H.g, H2.g].forEach(g => g.traverse(o => { o.renderOrder = 2; }));   // sentado: o personagem vem depois do móvel em que encosta (como no EP19)
  // livro aberto na mão = malha do jogo (BookHand) com o anexo do jogo (models_items.txt "model Book"), como no EP19
  const livro = () => { const G = new THREE.Group(), me = PZ.propMesh('w_bookhand', PZ.hasTex?.('bookbrown') ? 'bookbrown' : 'bookred'); me.material.side = THREE.DoubleSide;
    me.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1)));
    G.add(me); return G; };
  LIVRO = PZ.attach(H, 'Bip01_Prop2', livro()); LIVRO2 = PZ.attach(H2, 'Bip01_Prop2', livro()); Object.assign(window.__E58, { H, H2 });
  MART = PZ.attach(H, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer'));
  // 19/12 (Bruno, 43 s: "a lanterna fica bugada na mão" → "use um lampião como referência"): como o jogo, model Lantern_Hurricane_HandleUp
  // (apagado) e Lantern_Hurricane_HandleUpOn (aceso: a mesma malha com a textura _LIT), na mão direita; pendura pela alça (penduraLamp).
  // No osso da mão (o Prop1 do jogo fica a 55 cm da mão com o braço parado): a alça (topo da malha, 11 cm) no punho fechado, 7 cm abaixo do pulso
  try { const lp = n => { const g = new THREE.Group(), me = PZ.propMesh(n, n); me.position.y = -.112 - .07 / 1.858; g.add(me); return PZ.attach(H, 'Bip01_R_Hand', g); };
    LAMPM = { off: lp('lantern_hurricane_handleup'), on: lp('lantern_hurricane_handleupon') };
    // aceso: o vidro da textura _LIT brilha sozinho (a chama não depende da luz que ela mesma faz)
    LAMPM.on.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.emissive.set('#ffc27a'); o.material.emissiveIntensity = .95; } }); } catch (e) { console.warn('EP58 lampião', e.message); }
  [LIVRO, LIVRO2, MART, LAMPM && LAMPM.off, LAMPM && LAMPM.on].forEach(o => { if (o) o.visible = false; });
  await PZ.loadVeiculos(['stepvan-stepvan_library_1']); VAN = PZ.vehicle('stepvan-stepvan_library_1'); scene.add(VAN); sombras(VAN); VAN.visible = false;
  RATO = PZ.animalPZ('A_mouse', 1.94); prop(RATO); sombras(RATO); RATO.visible = false; GUAX = PZ.animalPZ('A_raccoon', 1.94); prop(GUAX); GUAX.visible = false;
  C.G.updateMatrixWorld(true); [C.G, H.g, H2.g, VAN, RATO, GUAX, ...Object.values(OBJ)].forEach(o => o && umaLuz(o));
})());

// ---------- luz: uma grade do jogo para a casa inteira + as fontes do roteiro ----------
const LM = luzMapa(C, { i0: -9, j0: -3, i1: 11, j1: 14, ambiente: 'noite' });
const L_VELA = luz('Base.CandleLit', { mapa: LM }), L_VELA2 = luz('Base.CandleLit', { mapa: LM }), L_LAMP = luz('Base.Lantern_HurricaneLit', { mapa: LM }), L_MAO = luz('Base.Lantern_HurricaneLit', { mapa: LM, cor: [1, .7, .38], brilho: .45, curva: 1.4, raio: 7 });   // 19/12 (Bruno, 43 s): lampião aceso na mão, luz amarela/laranja fraca e ampla: um terço da força do lampião do chão (.45), queda suave e longa (curva 1,4, raio 7): mais forte só perto dele
const FONTES = [L_VELA, L_VELA2, L_LAMP, L_MAO]; window.__LM = LM;
const P = (i, j) => K(i, j);

// ---------- pontos (coordenadas do cenário) ----------
const SEAT = K(.22, 2), FRONT = K(.85, 2), RY_POLT = Math.PI / 2;                 // poltrona na parede W, frente E
const CADEIRA = K(4.15, 6), RY_CAD = Math.PI / 2;                                  // cadeira da mesa de estudo, frente E (para a mesa e a câmera)
const BANCADA = K(4, 10.98), RY_BANC = 0;   // 19/12: no meio do lado comprido da bancada girada (borda j 11,33)   // 19/12 (Bruno: "personagem entrando dentro da mesa"): 27 cm mais para trás, as pernas fora da bancada                                          // em pé atrás da bancada, virado para +z (a câmera vê o rosto)
const ESTANTE = K(1.55, .5), RY_EST = Math.atan2(2.17 - 1.55, -.22 - .5);              // ângulo 18/12: ao lado da estante baixa, de perfil para a câmera (mão e fila à vista)
const PORTA = K(-.35, 6), VANP = K(-4.6, 6.2), VAN_LADO = K(-3.2, 6.6), VARANDA = K(-2.3, 7.4);

// ---------- personagem ----------
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] && E.PAL[k].length ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
let quem = null;
const ator = (h, p, ry, clip, o = {}) => { [H, H2].forEach(x => { if (x) x.g.visible = x === h; }); S.g.visible = false; quem = h;
  pose(h, { x: p.x, z: p.z, ry, clip }); PZ.apoiar(h, o.base || 0); if (h.shadow) h.shadow.visible = !o.sentado;
  if (LIVRO) { LIVRO.visible = h === H && !!o.livro; LIVRO2.visible = h === H2 && !!o.livro; } if (MART) MART.visible = !!o.martelo; if (LAMPM) { LAMPM.off.visible = o.lamp === 'off'; LAMPM.on.visible = o.lamp === 'on'; } };
// lampião pendurado pela alça: o peso deixa ele em pé (só o rumo do corpo), qualquer que seja o giro da mão
const _qp = new THREE.Quaternion(), _qy = new THREE.Quaternion(), _Yx = new THREE.Vector3(0, 1, 0), _pl = new THREE.Vector3();
const penduraLamp = h => { if (!LAMPM) return null; h.g.updateMatrixWorld(true); _qy.setFromAxisAngle(_Yx, h.g.rotation.y);
  [LAMPM.off, LAMPM.on].forEach(o => { o.parent.getWorldQuaternion(_qp); o.quaternion.copy(_qp.invert().multiply(_qy)); o.updateMatrixWorld(true); });
  (LAMPM.on.visible ? LAMPM.on : LAMPM.off).getWorldPosition(_pl); return { x: _pl.x, z: _pl.z }; };
// gestos de pé: [[quadro, clipe]] por mistura (7 quadros entrando, 9 saindo) sobre o parado; o.ler = lendo de pé entre os gestos
const giro2 = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(clamp(k));
const gesto = (lf, f, gestos, baseClip = 's_idle') => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  // 19/12 (revisão total): base de leitura toca devagar e com a mesma calma da poltrona, que sai 8 quadros antes do gesto
  if (baseClip === 's_read') { if (!m) { const perto = gestos.reduce((d, [t0, nome]) => { const fim = t0 + PZ.clipLen(nome) / .8; return Math.min(d, lf < t0 ? t0 - lf : lf >= fim ? lf - fim : 0); }, 1e9);
    m = ['s_read', LER_Q, true, CALMA * sm(clamp(perto / 8)), 0]; } return ['s_read', f * LER_V, true, undefined, m]; }
  return [baseClip, f * .8, true, undefined, m]; };
// sentado lendo (Bob_SatChair + Bob_IdleReadBook no tronco, como o jogo mistura); gesto sentado = o tronco troca para o emote do jogo
// 19/12 (Bruno: "a animação de ler sentado movimenta demais o personagem"): a leitura toca mais devagar (0,3 → 0,2) e com metade da amplitude
// (mistura de 50% com um quadro parado do próprio clipe); o gesto entra e sai por mistura (7 quadros entrando, 9 saindo) em vez de trocar seco,
// e a calma sai 8 quadros antes do gesto (sem tranco na troca)
const CALMA = .5, LER_V = .2, LER_Q = 30;
const sentado = (lf, f, gestos = [], desde = -1e9) => { let mix = null, perto = Math.max(0, lf - desde - 10);   // desde: quadro em que a leitura começa (a calma entra depois de 10 quadros)
  gestos.forEach(([t0, nome, t1]) => { const n = PZ.clipLen(nome), fim = t1 ?? t0 + n / .8; perto = Math.min(perto, lf < t0 ? t0 - lf : lf >= fim ? lf - fim : 0);
    if (lf >= t0 && lf < fim) mix = ['s_satchair', f * .4, true, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0, undefined, [nome, Math.min((lf - t0) * .8, n - 1), false]]; });
  if (!mix) mix = ['s_satchair', 0, true, CALMA * sm(clamp(perto / 8)), 0, undefined, ['s_read', LER_Q, true]];
  return ['s_satchair', f * .4, true, ['s_read', f * LER_V, true], mix]; };
// chegada de uma caminhada: quadro em que ele para (para a troca andar → parado sair por mistura)
const chega = (t0, pts) => t0 + pts.slice(1).reduce((d, q, i) => d + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0) / VEL.s_walk * 30;
const anda = (lf, t0, pts, h = H) => { const q = rota(pts, Math.max(0, lf - t0) / 30, VEL.s_walk); return { p: { x: q.x, z: q.z }, ry: q.ry, fim: q.fim || lf < t0 }; };

// ---------- bichos ----------
const bicho = (g, p, ry, clip, fq, loop = true) => { if (!g) return; g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0);
  try { PZ.animalClip(g, clip, fq, loop); } catch (e) {} g.updateMatrixWorld(true); g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); cx.setFromObject(g, true); g.position.y += .01 - cx.min.y; };
const corre = (g, a, b, lf, t0, t1, clip = 'mouse_run') => { const k = clamp((lf - t0) / (t1 - t0)); if (lf < t0 || lf > t1) { if (g) g.visible = false; return; }
  bicho(g, { x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) }, Math.atan2(b.x - a.x, b.z - a.z), clip, lf * 1.2); };

// ---------- câmera ----------
// voo: mostra o lugar do alto e desce/sobe em movimento contínuo até o assunto. Chaves [quadro, ponto, altura, perto]
const voo = (c, lf, ch, sy = .6) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0, p0 = 0] = ch[k], [t1, b, h1, p1 = 0] = ch[Math.min(k + 1, ch.length - 1)], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0);
  camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, sy); const w = lerp(p0, p1, t);
  if (w > 0 && quem) { const de = cam.position.clone(); pesAcimaModais(quem.g); cam.position.lerpVectors(de, cam.position.clone(), w); cam.updateMatrixWorld(); } };
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
const JANELA_N = K(2.6, -.6), CHUVA_N = K(3, -7.8), JANELA_SALA = entre(SEAT, K(-.5, 3), .5), CHUVA_W = K(-8.8, 2.5);   // ângulo 18/12: a janela W (com tábuas) fica logo atrás da poltrona   // T0: a janela com tábuas da sala vista do alto, com a chuva caindo lá fora
const CASA_ALTO = K(3, 4.5), SALA = K(1.4, 2.2), MESA_V = entre(CADEIRA, K(5, 6), .45), OFICINA = K(3.4, 10.6), FORA = K(-2.6, 6.3);
const SETA = setaObjeto();
const lampVolta = () => { const o = OBJ.lampSala; if (o && o.userData.p0) { o.position.copy(o.userData.p0); o.rotation.y = 0; } };

// ---------- estado de cada tomada ----------
const mostra = (...ns) => Object.entries(OBJ).forEach(([n, g]) => { g.visible = ns.includes(n) || /^(vol|of_|tufo|flor|pedra)/.test(n) || /^(ancinho|enxada|baldeJ)$/.test(n) || n === 'vela' || n === 'lampSala' || n === 'velaMesa' || n === 'relogio' || n === 'lampBanc' || n === 'tabua' || n === 'pregos'; });
let chuva = 0;
const amb = (t, o = {}) => { light(t < .25 ? 'night' : 'day'); LM.ambiente(t); clima(o.chuva ? 'chuva' : '', o.chuva ? .45 : 0); chuva = o.chuva ? 1 : 0; };
// fontes: [luz, ponto, k, ang]
const acende = (f, lista) => { FONTES.forEach(L => L.set(f, 0, 0, 0)); lista.forEach(([L, p, k = 1, ang = 0]) => L.set(f, p.x, p.z, k, ang)); };
const pVela = () => P(2.33, -.22), pVelaMesa = () => P(5.05, 6.3), pLampSala = () => P(.95, 1.25), pLampBanc = () => P(4.1, 11.93), pLampVar = () => P(-.55, 6.9);
pocas(C, [[-2.5, 5.2, 1.2, .8], [-4.2, 7.9, 1.4, .9], [-1.6, 8.2, .9, .6], [-5.6, 4.8, 1.1, .7]]);

const TOMADAS = [
  // T0 gancho: noite de chuva, 21 h; lendo na poltrona → fecha o livro e dá de ombros em "zero". Câmera: a casa do alto → fecha no livro
  (lf, f, len, c) => { const w = x => na(0, x, len); amb(0); mostra(); acende(f, [[L_VELA, pVela()], [L_LAMP, pLampSala()]]);
    ator(H, SEAT, RY_POLT, sentado(lf, f, [[w('zero') - 6, 's_emoteshrug']]), { livro: lf < w('zero') - 2, sentado: true });
    rain(CHUVA_W.x, CHUVA_W.z, f, 1);   // chove lá fora, a oeste da janela atrás da poltrona (o quadrado da chuva para antes da parede W: não cai dentro da sala)
    voo(c, lf, [[0, JANELA_SALA, 5.6, 1], [50, JANELA_SALA, 5.2, 1],   // ângulo 18/12: a janela molhada E ele lendo na poltrona já no 1º quadro (antes ele só entrava no último segundo)
       [len - 20, entre(SEAT, FRONT, .5), 4.2, 1], [len, entre(SEAT, FRONT, .5), 3.8, 1]]); },
  // T1 oficina, 21 h 30: martela a tábua na bancada; o livro parado ao lado (marcador em 30%); rato corre no rodapé
  (lf, f, len, c) => { amb(0); mostra('livroBanc'); acende(f, [[L_LAMP, pLampBanc()]]);
    ator(H, BANCADA, RY_BANC, ['s_idlehammer_surface', f * .8, true], { martelo: true });
    corre(RATO, K(4.3, 9.8), K(2.6, 10.0), lf, 24, 24 + 55);   // ângulo 18/12: atravessa o chão atrás dele, no meio do quadro e acima das modais (antes sumia atrás da bancada, no escuro)   // autorrevisão 18/12: no chão ao lado dele, de lado para a câmera e acima da faixa das modais (antes: atrás da modal)
    voo(c, lf, [[0, entre(BANCADA, K(4, 11.6), .5), 4.6, 1], [len, entre(K(4.6, 11.7), BANCADA, .35), 3.9, 1]]); SETA(lf > len * .55 ? OBJ.livroBanc : null, lf - len * .55); },
  // T2 mesa de estudo, 22 h: senta com o livro, vela acesa; "não é a metade" = não com a cabeça, de frente
  (lf, f, len, c) => { const w = x => na(2, x, len); amb(0); mostra(); corta8(true); acende(f, [[L_VELA2, pVelaMesa()]]);
    // ângulo 18/12: o "não" do jogo (s_emoteno) só no pescoço e na cabeça; os braços seguem lendo (antes o tronco inteiro trocava e sacudia o livro)
    const kn = lf - w('não é'), nn = PZ.clipLen('s_emoteno') / .8;
    H.camadaUp = kn >= 0 && kn < nn ? ['s_emoteno', kn * .8, false, sm(clamp(Math.min(kn / 7, (nn - kn) / 9))), /Neck|Head/] : null;
    ator(H, CADEIRA, RY_CAD, sentado(lf, f), { livro: true, sentado: true });
    voo(c, lf, [[0, MESA_V, 3.6, 1], [w('não é') - 4, MESA_V, 4.0, 1], [len, entre(CADEIRA, MESA_V, .3), 4.6, 1]], .58); },
  // T3 o custo: amanheceu (corte); 10 h → 18 h na mesa, o sol vira laranja e a vela acende no fim; boceja; rato passa no chão em sombra
  (lf, f, len, c) => { const k = clamp(lf / (len * .85)), t = lerp(.95, .4, k); amb(t); corta8(true); acende(f, [[L_VELA2, pVelaMesa(), sm((k - .85) / .15)]]);
    // 19/12 (Bruno, 28 s: "a animação de sono junto do livro na mão"): o bocejo do jogo é com as 2 mãos; o livro balançava no rosto.
    // Agora o livro fica pousado na mesa durante o bocejo (mãos livres) e volta à mão depois
    const b0 = Math.round(len * .5), bN = Math.round(PZ.clipLen('s_emoteyawn2h') / .8), pousa = lf >= b0 - 3 && lf < b0 + bN + 3;
    mostra(...(pousa ? ['livroMesa'] : []));
    ator(H, CADEIRA, RY_CAD, sentado(lf, f, [[b0, 's_emoteyawn2h', b0 + bN]]), { livro: !pousa, sentado: true });
    corre(RATO, K(6.2, 7.4), K(3.2, 7.3), lf, len * .3, len * .3 + 60);
    camOn(c, MESA_V.x, MESA_V.z, 4.6, .58); pesAcimaModais(H.g); },
  // T4 varanda, 19 h, chuva: com a jaqueta, sai pela porta e anda até a van-biblioteca; lê na porta lateral; guaxinim embaixo da van
  // 19/12 (Bruno, 31 s: "faça a chuva acabando, não faz sentido ir ler na chuva"): a chuva para no 1º segundo e meio com ele parado na porta;
  // só então sai (poças ficam, sem anéis)
  (lf, f, len, c) => { const kc = 1 - sm(lf / 45), SAI = 34; amb(0); clima(kc > .02 ? 'chuva' : '', .45 * kc); chuva = kc; mostra(); porta(true); cortaW(true); VAN.visible = true; VAN.position.set(VANP.x, 0, VANP.z); VAN.rotation.y = Math.PI / 2;
    if (VAN.userData.lm) VAN.userData.lm.emissiveIntensity = 1.2;
    const RT = [[PORTA.x, PORTA.z], [VAN_LADO.x, VAN_LADO.z]], a = anda(lf, SAI, RT, H2), tc = chega(SAI, RT), lendo = lf >= tc, saindo = lf >= SAI;
    // 19/12 (revisão total): na chegada o andar sai por mistura (9 quadros) e ele gira para a van em 14 quadros; o livro abre com a leitura já entrando
    const ry4 = lendo ? giro2(a.ry, Math.PI * .35, (lf - tc) / 14) : a.ry;
    ator(H2, a.p, ry4, lendo ? ['s_read', f * LER_V, true, undefined, lf < tc + 9 ? ['s_walk', (lf - SAI) * .8, true, 1 - sm((lf - tc) / 9), 0] : ['s_read', LER_Q, true, CALMA * sm((lf - tc - 9) / 10), 0]]
      : saindo ? ['s_walk', (lf - SAI) * .8, true, undefined, lf < SAI + 8 ? ['s_idle', f * .8, true, 1 - sm((lf - SAI) / 8), 0] : undefined] : ['s_idle', f * .8, true], { livro: lendo && lf >= tc + 4 });
    bicho(GUAX, K(-4.3, 5.4), .6, 'raccoon_idle', f * .8);
    acende(f, [[L_LAMP, P(-3.6, 6.9)]]); rain(FORA.x, FORA.z, f, kc); chuvaChao(f, kc);
    voo(c, lf, [[0, entre(PORTA, VANP, .3), 8], [45, entre(PORTA, VANP, .35), 7.5], [len, entre(VAN_LADO, VANP, .25), 5.2, 1]]); },   // ângulo 18/12: ele saindo da porta e a van no mesmo quadro desde o 1º segundo
  // T5 23 h na sala: lendo em pé à luz da vela, ela apaga (corte de luz com motivo), só o azul da chuva; "não sei" com a mão livre (o livro fica na outra);
  // agacha e pega o Lampião do chão; acende na palavra e volta a ler com ele na mão
  // 19/12 (Bruno, 43 s: "a lanterna fica bugada na mão e o ambiente fica iluminado como lâmpada... use um lampião como referência, luz amarela/alaranjada
  // saindo do lampião ligado, não forte, ampla e suave, decaindo conforme a distância"): a lanterna sai; o Lampião do jogo (malha e textura acesa) na mão
  // direita, pendurado pela alça; a luz sai DELE (posição medida a cada quadro), acende em 0,6 s e balança com o braço
  (lf, f, len, c) => { const w = x => na(5, x, len), apaga = 6, acendeT = w('Lampião'), LL = PZ.clipLen('s_lootlow') / .8;
    const p = K(1.05, 2.15), ry = Math.PI / 4 + .3, chao = { x: p.x + Math.sin(ry) * .5, z: p.z + Math.cos(ry) * .5 };   // o lampião no chão, à frente dele (a câmera vê a mão pegar)
    // pega o lampião do chão logo depois do "não sei" e acende já com ele na mão, subindo (na palavra "aceso" ou logo depois de pegar)
    const pega = Math.max(apaga + 20 + PZ.clipLen('s_emoteundecided') / .8 - 4, w('Lampião') - Math.round(LL * .48) - 6), pegouT = pega + LL * .48, pegou = lf >= pegouT;
    const acesoT = Math.max(pegouT + 10, w('aceso')), aceso = lf >= acesoT; window.__E58.t5 = { pega, pegouT, acesoT };
    amb(.06);   // a sala no escuro: só o azul da chuva, mas ele ainda se lê (o assunto não some no fundo) mostra(); OBJ.vela && (OBJ.vela.visible = true);
    if (OBJ.lampSala) { OBJ.lampSala.position.x = chao.x - C.G.position.x; OBJ.lampSala.position.z = chao.z - C.G.position.z; OBJ.lampSala.rotation.y = ry; OBJ.lampSala.visible = !pegou; }
    const kV = 1 - clamp((lf - apaga) / 8);
    // "não sei" (s_emoteundecided) só na cabeça e no braço direito: o esquerdo segue com o livro
    const g0 = apaga + 20, gn = PZ.clipLen('s_emoteundecided') / .8, kg = lf - g0;
    // depois de pegar: o braço direito segura o lampião à frente, ao lado do livro (o braço da luz de mão do jogo, s_idleflashlight); o esquerdo lê
    const kb = pegou ? sm(clamp((lf - (pega + LL * .8)) / 10)) : 0;
    H.camadaUp = kg >= 0 && kg < gn ? ['s_emoteundecided', kg * .8, false, sm(clamp(Math.min(kg / 7, (gn - kg) / 9))), /Neck|Head|R_(Clavicle|UpperArm|Forearm|Hand|Finger)/]
      : kb > 0 ? ['s_idleflashlight', f * .3, true, kb, /R_(Clavicle|UpperArm|Forearm|Hand|Finger)/] : null;
    ator(H, p, ry, gesto(lf, f, [[pega, 's_lootlow']], 's_read'), { livro: true, lamp: pegou ? (aceso ? 'on' : 'off') : null });
    // a leitura em pé fica calma (a mesma da poltrona) fora do gesto de pegar
    const lm = penduraLamp(H), kL = aceso ? sm((lf - acesoT) / 18) : 0;
    acende(f, [[L_VELA, pVela(), kV], ...(lm ? [[L_MAO, lm, kL]] : [])]);
    voo(c, lf, [[0, entre(p, SEAT, .3), 4.6, 1], [len, entre(p, chao, .3), 4.2, 1]]); },
  // T6 manhã (corte, 9 h): oficina clara; martela. Câmera: aberto da oficina em "Agora o ponto" → fecha no martelo em "triplica"
  (lf, f, len, c) => { const w = x => na(6, x, len); amb(.9); mostra(); acende(f, []);
    ator(H, BANCADA, RY_BANC, ['s_idlehammer_surface', f * .8, true], { martelo: true });
    voo(c, lf, [[0, OFICINA, 10], [Math.max(20, w('triplica') - 16), entre(BANCADA, K(4, 11.6), .5), 4.4, 1], [len, entre(BANCADA, K(4, 11.6), .5), 4.0, 1]], .42); },
  // T7 10 h (corte): à mesa, câmera fechada de cima no livro aberto (os décimos); abre para o rosto e dá de ombros em "ignora"
  (lf, f, len, c) => { const w = x => na(7, x, len), ig = w('ignora'); amb(.92); mostra(); corta8(true); acende(f, []);
    ator(H, CADEIRA, RY_CAD, sentado(lf, f, [[ig - 8, 's_emoteshrug']]), { livro: true, sentado: true });
    const LIV = entre(CADEIRA, K(4.9, 6), .35); voo(c, lf, [[0, LIV, 2.3, 0], [Math.max(10, w('abaixo') - 10), LIV, 2.5, 0], [Math.max(20, ig - 6), entre(CADEIRA, MESA_V, .6), 4.0, 1], [len, entre(CADEIRA, MESA_V, .6), 4.2, 1]], .45); },
  // T8 10 h 30 na poltrona (passagem: senta), o livro no clarão da manhã; "sim" com a cabeça ao cruzar a marca
  (lf, f, len, c) => { const w = x => na(8, x, len); amb(.95); mostra(); acende(f, []);
    const SENTA = 44; if (lf < SENTA) { const k = sm(lf / 30); ator(H, entre(FRONT, SEAT, k), RY_POLT, ['s_satchairin', lf * .9, false], { livro: true, sentado: true }); }
    // 19/12 (revisão total): o sentar vai até o fim (44 quadros) e se mistura à leitura em 10 (antes cortava no meio, no quadro 26, e a pose pulava) e o livro já vem na mão
    else { const cl = sentado(lf, f, [[w('quarenta') + 6, 's_emoteyes']], SENTA); if (lf < SENTA + 10) cl[4] = ['s_satchairin', SENTA * .9 * .7, false, 1 - sm((lf - SENTA) / 10), 0];   // o sentar toca a 0,7 (AJUSTE_CLIP): a mistura parte do mesmo quadro
      ator(H, SEAT, RY_POLT, cl, { livro: true, sentado: true }); }
    voo(c, lf, [[0, entre(SEAT, FRONT, .6), 4.8, 1], [w('quarenta'), entre(SEAT, FRONT, .6), 3.3, 1], [len, entre(SEAT, FRONT, .5), 4.0, 1]]); },
  // T9 10 h 40: levanta e vai à estante; pega o volume na prateleira baixa (lootlow); travelling pela fila
  (lf, f, len, c) => { const w = x => na(9, x, len); amb(.95); mostra(); acende(f, []);
    const RT = [[FRONT.x, FRONT.z], [ESTANTE.x, ESTANTE.z]], a = anda(lf, 0, RT), tc = chega(0, RT);
    // ângulo 18/12: os volumes estão no tampo da estante baixa → pega na altura do tampo (s_lootmid), o volume V sai da fila e fica na mão
    const g0 = w('dez') - 8, pegou = lf >= g0 + PZ.clipLen('s_lootmid') / .8 * .5; if (OBJ.vol4) OBJ.vol4.visible = !pegou;
    // 19/12 (revisão total): parou → o andar sai por mistura (9 quadros) e ele gira para a estante em 14 (antes virava e trocava de pose num quadro)
    const parado = lf >= tc, cl9 = parado ? gesto(lf, f, [[g0, 's_lootmid']], pegou ? 's_read' : 's_idle') : ['s_walk', lf * .8, true];
    if (parado && lf < tc + 9 && !cl9[4]) cl9[4] = ['s_walk', lf * .8, true, 1 - sm((lf - tc) / 9), 0];
    ator(H, a.p, parado ? giro2(a.ry, RY_EST, (lf - tc) / 14) : a.ry, cl9, { livro: pegou });
    SETA(lf > w('quatro') && !pegou ? OBJ.vol4 : null, lf - w('quatro'));
    voo(c, lf, [[0, entre(FRONT, ESTANTE, .3), 4.6, 1], [Math.max(12, w('quatro') - 4), K(1.95, .2), 3.9, 0], [len, K(1.95, .2), 3.7, 0]], .5); },   // ele e a fila no meio do quadro   // a fila dos volumes no meio do quadro, fora dos botões do app
  // T10 17 h (corte), sol baixo: lê em pé na bancada → pousa o livro e martela
  (lf, f, len, c) => { const w = x => na(10, x, len), troca = w('pegar'), LM2 = Math.round(PZ.clipLen('s_lootmid') / .8 * .6), g1 = Math.max(20, troca - LM2), troca2 = Math.max(troca, g1 + LM2);
    amb(.55); acende(f, []);
    // autorrevisão 18/12 (regra 3a): nada de troca seca livro→martelo. Pousa o livro no tampo e pega o martelo de lá, cada um com o clipe do jogo
    // 19/12 (revisão total): os 2 pegar se sobrepunham (com a voz nova o 1º começava antes do corte e o 2º cortava o 1º no meio: a pose pulava 27 cm).
    // Agora um gesto só: no fundo do movimento pousa o livro e pega o martelo (a mão troca um pelo outro no tampo)
    const troco = lf >= g1 + LM2 * .5; mostra(...(troco ? ['livroBanc'] : ['martBanc']));
    const mao = { livro: !troco, martelo: troco };
    // 19/12 (revisão total): a leitura calma; o 1º pegar parte da leitura (antes partia do parado: a pose pulava no 1º quadro do gesto);
    // o martelo entra por mistura com o fim do 2º pegar (antes trocava seco no meio do gesto)
    if (lf < troca2) ator(H, BANCADA, RY_BANC, gesto(lf, f, [[g1, 's_lootmid']], troco ? 's_idle' : 's_read'), mao);
    else ator(H, BANCADA, RY_BANC, ['s_idlehammer_surface', (lf - troca2) * .8, true, undefined, lf < troca2 + 10 ? ['s_lootmid', Math.min((lf - g1) * .8, PZ.clipLen('s_lootmid') - 1), false, 1 - sm((lf - troca2) / 10), 0] : undefined], mao);
    corre(RATO, K(2.6, 10.0), K(4.4, 9.8), lf, troca2 + 4, troca2 + 44);   // ângulo 18/12: o mesmo chão claro atrás dele, no meio do quadro;   // autorrevisão 18/12: foge do barulho, no quadro (antes: fora dele)
    voo(c, lf, [[0, entre(BANCADA, K(4, 11.6), .5), 4.8, 1], [len, entre(BANCADA, K(4, 11.6), .6), 3.9, 1]]); },
  // T11 18 h 30, céu laranja e roxo: na varanda com o livro fechado acena; guaxinim sai de baixo da van; câmera sobe à rua
  (lf, f, len, c) => { const w = x => na(11, x, len); amb(.3); mostra('lampVar'); cortaW(true); VAN.visible = true; VAN.position.set(VANP.x, 0, VANP.z); VAN.rotation.y = Math.PI / 2;
    acende(f, [[L_LAMP, pLampVar()]]);
    ator(H, VARANDA, Math.PI / 4, gesto(lf, f, [[w('Manda'), 's_emotewavehi']]));
    corre(GUAX, K(-4.3, 5.4), K(-6.5, 3.2), lf, 12, len, 'raccoon_walk');
    voo(c, lf, [[0, entre(VARANDA, VANP, .3), 6.0, 1], [w('Manda') + 20, entre(VARANDA, VANP, .3), 6.4, 1], [len, entre(FORA, CASA_ALTO, .4), 15]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { poltronaNitida(); clarao(0); Z.forEach(z => { z.g.visible = false; }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; C.show?.();
  porta(false); cortaW(false); lampVolta(); if (!H) return; H.camadaUp = null; if (VAN) VAN.visible = false; [RATO, GUAX].forEach(g => { if (g) g.visible = false; }); SETA(null, 0); rain(0, 0, f, 0);
  fn(lf, f, len, c); LM.update(f); }));
