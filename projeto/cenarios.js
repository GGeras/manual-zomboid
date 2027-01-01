// cenarios.js — lugares completos montados com os sprites ORIGINAIS do jogo (tiles.js).
// Regra do canal (revisão 2026-11-20): lugar nunca vazio — rua com casas, árvores, grama e postes; casa com móveis e eletrodomésticos;
// fazenda com cercados, feno e cocho. Cada função devolve { C (cena), pontos úteis }. Chame .show() na cena do episódio.
import { THREE, PZ, S, prop, box, mat, U, W, H, cam, scene, light, hemi, sun, dust, OLHO_Y } from './engine.js';
import { iconeChao, noChao, pulinho } from './animacoes.js';
import { cena, tileLuz, WALL_H, PX_Y, ehFP, alfaSh } from './tiles.js';
export { tileLuz, WALL_H };
const { R, clamp, lerp, T } = U;
const n4 = (p, ids) => ids.map(i => p + i);
export const PISO = {
  grama: n4('blends_natural_01_', [16, 21, 22, 23]), gramaSeca: n4('blends_natural_01_', [32, 37, 38, 39]), terra: n4('blends_natural_01_', [64, 69, 70, 71]),
  neve: n4('e_newgrassbase_snow_1_', [16, 21, 22, 23]), asfalto: n4('floors_exterior_street_01_', [0, 1, 2, 3, 4, 5]), calcada: n4('floors_exterior_tilesandstone_01_', [0, 1, 2]),
  madeira: ['floors_interior_tilesandwood_01_42'], cozinha: ['floors_interior_tilesandwood_01_0'], telhado: ['floors_exterior_street_01_16'],
};
// paredes do jogo: [W, N, canto, janela W, janela N] (walls_*_house_01: cada grupo de 16 tem duas cores)
// toras: janela de cada borda certa (_8 = W, _9 = N; a 'tora' da horta tem as duas trocadas)
const VAO = { siding: 'walls_exterior_house_01_43', tijolo: 'walls_exterior_house_01_15' };   // parede com vão de porta (DoorWallN do jogo)
const PAR = { tora: [0, 1, 2, 9, 8].map(i => 'walls_logs_' + i), toras: [0, 1, 2, 8, 9].map(i => 'walls_logs_' + i), siding: [32, 33, 34, 40, 41].map(i => 'walls_exterior_house_01_' + i), tijolo: [4, 5, 6, 12, 13].map(i => 'walls_exterior_house_01_' + i),
  bege: [36, 37, 38, 44, 45].map(i => 'walls_interior_house_01_' + i), azul: [64, 65, 66, 72, 73].map(i => 'walls_interior_house_01_' + i) };

// ---------- coisas soltas / em cima de móveis (10/12, Jose): malhas do jogo, sempre assentadas (nunca afundadas no chão) ----------
const OLHO = new THREE.Vector3(1, OLHO_Y, 1).normalize();   // = DIR do engine (câmera ortográfica: andar nessa direção não muda a posição na tela)
// lotes de objetos do jogo (assets/pz/itens) carregados só quando a cena pede; o render espera (window.__TILES)
const comLotes = (lotes, fn) => window.__TILES.push((async () => { try { for (const c of lotes) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default); fn(); } catch (e) { console.warn('cenarios lotes:', e); } })());
// põe a malha CENTRADA em (x, z) com a base em y. deita: escolhe a posição mais baixa (arma/faca deitada). sobre: móvel (C.obj) em que está em
// cima — anda para a câmera até sair da caixa dele (na tela fica no mesmo lugar). frente: [cx, cz] de um móvel composto (mesa grande) que o desenho não pode cobrir.
export function solto(C, me, x, y, z, o = {}) { const g = new THREE.Group(), w = new THREE.Group(); w.add(me); g.add(w);
  const caixa = () => { g.updateMatrixWorld(true); return new THREE.Box3().setFromObject(g); };
  if (o.deita) { let melhor = null; [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]].forEach(([rx, rz]) => { w.rotation.set(rx, 0, rz); const h = caixa().getSize(new THREE.Vector3()).y; if (!melhor || h < melhor.h - 1e-4) melhor = { h, rx, rz }; });
    w.rotation.set(melhor.rx, 0, melhor.rz); }
  const bb = caixa(), meio = bb.getCenter(new THREE.Vector3()); w.position.set(-meio.x, -bb.min.y, -meio.z); g.rotation.y = o.ry || 0;
  const p = new THREE.Vector3(x, y, z);
  if (o.sobre) { const b = o.sobre; b.geometry.computeBoundingBox(); const m = b.geometry.boundingBox.max, c = b.position;
    const t = Math.min((c.x + m.x - x) / OLHO.x, (m.y - y) / OLHO.y, (c.z + m.z - z) / OLHO.z); if (t > 0) p.addScaledVector(OLHO, t + .04); }
  if (o.frente) { const s = ((o.frente[0] - p.x) + (o.frente[1] - p.z)) / Math.SQRT2; if (s > -.1) p.addScaledVector(OLHO, (s + .12) / Math.hypot(OLHO.x, OLHO.z)); }
  g.position.copy(p); if (o.sobre || o.frente) g.userData.sobreSprite = true;   // apoiado no desenho de um móvel-sprite (empurrado para a câmera): a sonda de objetos não mede sprite (qualidade-de-take 2)
  me.traverse(m => { m.castShadow = !o.sobre && !o.frente; }); C.G.add(g); return g; }
const itemJogo = (n, k = 1.94) => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, k);

// fachada de casa vista da rua: parede da frente (N do ladrilho j0) + lateral (W do ladrilho i1+1) + telhado plano. Janela nas posições dadas.
export function casaFora(C, i0, i1, j0, j1, o = {}) { const P = PAR[o.parede || 'siding'], jan = o.janelas || [], tint = o.tint;
  for (let i = i0; i <= i1; i++) { const w = jan.includes(i);
    // o.vao (10/12, 1ª pessoa): parede com o vão da porta do jogo (DoorWallN) no ladrilho i; o.porta3d = folha 3D do jogo (PZ.porta) no vão
    if (i === o.vao && VAO[o.parede || 'siding']) { C.parede('N', VAO[o.parede || 'siding'], i, j1 + 1, { tint });
      if (o.porta3d) { const d = PZ.porta(o.porta3d); d.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(d), c = b.getCenter(new THREE.Vector3());   // vão do desenho: x de -0,40 a +0,36 do centro do ladrilho
        d.position.set(C.x(i) - C.G.position.x - .02 - c.x, 0, C.z(j1 + 1) - C.G.position.z - .5 - c.z); C.G.add(d); (C.portas = C.portas || []).push(d); } continue; }
    C.parede('N', P[w ? 4 : 1], i, j1 + 1, { tint });
    if (i === o.porta) C.parede('N', 'fixtures_doors_01_5', i, j1 + 1, { off: .03 });   // EP31: porta (só a folha) SOBRE a parede inteira — sem parede por baixo ficava um buraco com grama atrás
    if (w) { const v = vidro(C, i, j1 + 1, 'N'); if (o.vaoInteiro) { v.scale.set(1.25, 1.2, 1); v.position.y += .2; }   // revisão 07/12 (horta): o fundo escuro cobre o vão inteiro (aparecia a grama de trás ao lado da cortina)
      if (o.caixilho) { C.parede('N', 'fixtures_windows_01_17', i, j1 + 1, { off: .02, tint }); C.parede('N', 'fixtures_windows_curtains_01_30', i, j1 + 1, { off: .035, tint }); }   // janela inteira: caixilho + cortina aberta
      else C.parede('N', o.cortina || 'fixtures_windows_curtains_01_10', i, j1 + 1, { off: -.06, tint }); } }   // regra 4.4: cortina da parede N = desenho da borda N
  if (o.fechada) {   // EP31: caixa fechada (oeste + fundos + leste), sem sobras: o canto-V do jogo (sprite 34 = parede N + parede W do MESMO ladrilho) só vale no canto de trás/esquerda, DENTRO do contorno
    for (let j = j0; j <= j1; j++) { const w = jan.includes('w' + j); C.parede('W', P[w ? 3 : 0], i1 + 1, j, { tint }); if (w) { vidro(C, i1 + 1, j, 'W');
      if (o.caixilho) { C.parede('W', 'fixtures_windows_01_16', i1 + 1, j, { off: .02, tint }); C.parede('W', 'fixtures_windows_curtains_01_28', i1 + 1, j, { off: .035, tint }); } } }   // leste
    for (let j = j0 + 1; j <= j1; j++) C.parede('W', P[0], i0, j, { tint });                                                                       // oeste
    for (let i = i0 + 1; i <= i1; i++) C.parede('N', P[1], i, j0, { tint });                                                                       // fundos
    C.parede('N', P[2], i0, j0, { tint });   // canto de trás/esquerda (V)
    if (o.canto) C.placa(o.canto, i1 + 1, j1 + 1, { fz: .05, tint }); }   // o.canto: quina da frente (cabana de toras: as toras cruzadas do jogo)
  else if (!o.semLeste) {   // o.semLeste (EP31): fachada contínua, sem parede lateral solta entre casas
    for (let j = j0; j <= j1; j++) { const w = jan.includes('w' + j); C.parede('W', P[w ? 3 : 0], i1 + 1, j, { tint }); if (w) vidro(C, i1 + 1, j, 'W'); }
    C.parede('N', P[2], i1 + 1, j1 + 1, { tint }); }
  C.chao(o.telhado || PISO.telhado, i0, j0, i1, j1, { y: WALL_H + .02, tint: o.tetoTint || tint });
  // interior escuro atrás das janelas (vidro)
}
// telhado de duas águas (revisão 04/12, 2ª, Jose: "adicionar telhado à cabana"): o casaFora só tampa a caixa com um piso plano. Cumeeira ao
// longo de x, beiral de 0,18, tábuas escuras em faixas e as empenas (triângulos) com a mesma cor das toras. Telhado do jogo (roofs_*) ainda não extraído.
export function telhadoDuasAguas(C, i0, i1, j0, j1, cor) { const G = C.G, x0 = C.x(i0) - G.position.x - .5 - .18, x1 = C.x(i1) - G.position.x + .5 + .18;
  const z0 = C.z(j0) - G.position.z - .5, z1 = C.z(j1) - G.position.z + .5, zm = (z0 + z1) / 2, y0 = WALL_H + .02, h = .85, b = .18;
  const tab = document.createElement('canvas'); tab.width = 64; tab.height = 256; const x = tab.getContext('2d'); const c = new THREE.Color(cor);
  for (let k = 0; k < 16; k++) { const v = .82 + ((k * 37) % 7) / 30; x.fillStyle = '#' + c.clone().multiplyScalar(v).getHexString(); x.fillRect(0, k * 16, 64, 15); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, k * 16 + 15, 64, 1); }
  const t = new THREE.CanvasTexture(tab); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, (x1 - x0) / 1.2);
  const agua = (za, luz) => { const g = new THREE.BufferGeometry(), za2 = za + (za < zm ? -b : b), ya2 = y0 - h * b / (zm - z0);
    g.setAttribute('position', new THREE.Float32BufferAttribute([x0, ya2, za2, x1, ya2, za2, x1, y0 + h, zm, x0, ya2, za2, x1, y0 + h, zm, x0, y0 + h, zm], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0], 2));
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(luz, luz, luz), side: THREE.DoubleSide })); G.add(m); };
  agua(z0, .7); agua(z1, 1);   // água do fundo mais escura (sombra), a da frente (sul) recebe a luz
  const empena = (xe, luz) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([xe, y0, z0, xe, y0, z1, xe, y0 + h, zm], 3));
    G.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c.clone().multiplyScalar(luz).offsetHSL(0, 0, .06), side: THREE.DoubleSide }))); };
  empena(x0 + .18, .75); empena(x1 - .18, 1.05); }
function vidro(C, i, j, lado, y = 0, luz = null) { const g = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), luz || new THREE.MeshBasicMaterial({ color: '#1d2a33' }));
  if (lado === 'N') g.position.set(C.x(i) - C.G.position.x, 1.25 + y, C.z(j) - C.G.position.z - .62); else { g.rotation.y = Math.PI / 2; g.position.set(C.x(i) - C.G.position.x - .62, 1.25 + y, C.z(j) - C.G.position.z); }
  C.G.add(g); return g; }

// árvore do jogo = tronco/galhos (e_redmaple_1_3) + copa da estação por cima (verão _15/_14; outono _19; inverno: galhos com neve _7)
// 1ª pessoa (10/12): árvore inteira do B42 (JumboTreesBigs2x.pack, XL), uma placa só que gira para a câmera; espécies alternadas
const ARV_FP = { verao: ['e_redmapleJUMBOXL_1_3', 'e_americanlindenJUMBOXL_1_3', 'e_riverbirchJUMBOXL_1_3', 'e_redmapleJUMBOXL_1_9', 'e_canadianhemlockJUMBOXL_1_0', 'e_americanlindenJUMBOXL_1_9', 'e_virginiapineJUMBOXL_1_0'],
  outono: ['e_redmapleJUMBOXL_1_4', 'e_canadianhemlockJUMBOXL_1_0'], inverno: ['e_redmapleJUMBOXL_1_0', 'e_canadianhemlockJUMBOXL_1_6'] };
export function arvore(C, i, j, est = 'verao', k = 0) { if (ehFP()) { const L = ARV_FP[est] || ARV_FP.verao; return C.placa(L[k % L.length], i, j); }
  if (est === 'inverno') return C.placa(k % 2 ? 'e_redmaple_1_6' : 'e_redmaple_1_7', i, j);
  C.placa(k % 2 ? 'e_redmaple_1_2' : 'e_redmaple_1_3', i, j); return C.placa(est === 'outono' ? 'e_redmaple_1_19' : k % 2 ? 'e_redmaple_1_14' : 'e_redmaple_1_15', i, j, { fz: .55 }); }

// árvore 3D (revisão 14/12, Jose): os mesmos desenhos do jogo da arvore() (tronco e_redmaple_1_3/_2 + copa da estação), cada um em placas cruzadas
// (C.cruzada): tronco em 2 (0° e 90°), copa em 3 girada 15° (nunca no mesmo plano do tronco). Para vídeo 3D / câmera livre; os lugares seguem com arvore()
export function arvore3d(C, i, j, est = 'verao', k = 0) {   // devolve o grupo da árvore, com a origem no pé (girar = girar no lugar)
  const g = new THREE.Group(), P = est === 'inverno' ? [[k % 2 ? 'e_redmaple_1_6' : 'e_redmaple_1_7', {}]]
    : [[k % 2 ? 'e_redmaple_1_2' : 'e_redmaple_1_3', { n: 2 }], [est === 'outono' ? 'e_redmaple_1_19' : k % 2 ? 'e_redmaple_1_14' : 'e_redmaple_1_15', { n: 3, ry: Math.PI / 12 }]];
  P.forEach(([n, o]) => { const p = C.cruzada(n, 0, 0, o); g.add(p); }); g.position.set(i, 0, j); C.G.add(g); return g; }

// ---------- RUA DE BAIRRO (EP18): estação = 'verao' | 'inverno' | 'chuva' | 'calor' (verão de seca: grama queimada, asfalto desbotado, sombras duras) ----------
// estrada ao longo de x nas linhas j = 0..1, calçadas j = -1 e j = 2, jardins e duas casas ao fundo, grama, árvores e postes na frente.
export function rua(x0, z0, est = 'verao', o = {}) {   // o.muro = [i0, i1]: muro alto de tábuas do jogo no lugar das cerquinhas (EP23); o.carro = [x, z]
  // o.postes = posição dos postes (EP22: o da calçada da frente passava na frente do personagem)
  const C = cena(x0, z0), inv = est === 'inverno', chu = est === 'chuva', cal = est === 'calor';
  const gr = inv ? PISO.neve : PISO.grama, tA = inv ? '#e9eef6' : chu ? '#a9b2bc' : cal ? '#efe4cf' : null, tR = inv ? '#d8dde6' : cal ? '#fff4e2' : null;
  C.chao(gr, -16, -14, 16, 12, { seed: 3, tint: cal ? '#f2cf7e' : null });   // calor: grama do jogo queimada pelo sol (tinta amarelada)
  // o.bairro (EP24 v7): UM só modelo de calçada e de asfalto (sem sortear), cerca contínua e detalhes de bairro
  const asf = o.bairro ? [PISO.asfalto[0]] : PISO.asfalto, calc = o.bairro ? [PISO.calcada[0]] : PISO.calcada;
  C.chao(asf, -16, 0, 16, 1, { y: .02, tint: tA });
  C.chao(calc, -16, -1, 16, -1, { y: .025, tint: tR }); C.chao(calc, -16, 2, 16, 2, { y: .025, tint: tR });
  C.chao(calc, -6, -4, -6, -2, { y: .025, tint: tR }); C.chao(calc, 5, -4, 5, -2, { y: .025, tint: tR });   // caminhos até as portas
  const tetoNeve = inv ? '#f4f7fb' : null;
  if (o.casas) o.casas.forEach(([a, b, oo]) => casaFora(C, a, b, -12, -5, Object.assign({ tetoTint: tetoNeve }, oo)));   // o.casas (EP31): fileira de casas [[i0, i1, {parede, janelas, cortina, semLeste}], ...]
  else {
  casaFora(C, -11, -2, -12, -5, { parede: 'siding', janelas: [-9, -4, 'w-7', 'w-10'], tetoTint: tetoNeve, cortina: 'fixtures_windows_curtains_01_26' });
  casaFora(C, 2, 10, -12, -5, { parede: 'tijolo', janelas: [3, 8, 'w-8'], tetoTint: tetoNeve, cortina: 'fixtures_windows_curtains_01_10' }); }
  // cerquinhas brancas na frente das casas
  if (o.muro) for (let i = o.muro[0]; i <= o.muro[1]; i++) C.parede('N', 'walls_exterior_wooden_01_25', i, -1, { tint: tR });
  else if (o.bairro) { for (let i = -16; i <= 16; i++) if (i !== -6 && i !== 5) C.parede('N', 'fencing_01_5', i, -1, { tint: tR }); bairro(C); }   // cerca em sequência; só abre nos caminhos
  else for (let i = -11; i <= -2; i++) if (i !== -6) C.parede('N', 'fencing_01_5', i, -1, { tint: tR });
  // árvores (verão: verde cheio; inverno: galhos com neve) e arbustos
  const TREES = [[-13, -3], [0, -3], [12, -3], [-8, 5], [7, 6], [14, 4], [-15, 7], ...(cal ? [[-5, 4]] : [])];   // calor: árvore extra na frente = a sombra para onde se foge
  TREES.forEach(([i, j], k) => arvore(C, i, j, inv ? 'inverno' : 'verao', k));
  // sol a pino: sombra dura e escura de cada árvore no chão (é ali que se foge do calor)
  // tamanho da copa da árvore (≈ 2 ladrilhos), deitada para longe do sol (sol no alto à direita da tela → sombra para +z), base presa no tronco
  if (cal) TREES.forEach(([i, j]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 32), sombraMat); m.rotation.x = -Math.PI / 2; m.scale.set(1.05, 1.3, 1);
    m.position.set(C.x(i) - C.G.position.x + .05, .035, C.z(j) - C.G.position.z + .7); C.G.add(m); });
  const ar = inv ? ['f_bushes_1_28', 'f_bushes_1_29', 'f_bushes_1_30'] : ['f_bushes_1_100', 'f_bushes_1_101', 'f_bushes_1_103', 'f_bushes_1_105'];
  [[-10, -4], [-3, -4], [3, -4], [9, -4], [cal ? 12 : -3, cal ? 6 : 4], [3, 4], [10, 3], [-12, 4]].forEach(([i, j], k) => C.obj(ar[k % ar.length], i, j, { w: .6, d: .6 }));
  if (!inv) [[-1, 6], [5, 9], [-6, 8]].forEach(([i, j], k) => C.obj('f_bushes_1_' + (64 + k * 3), i, j, { w: .5, d: .5 }));
  // postes de rua na calçada
  (o.postes ?? [[-9, 2], [6, 2]]).forEach(([i, j]) => C.obj('lighting_outdoor_01_1', i, j, { w: .3, d: .3 }));
  if (!cal && !o.muro && !o.semPlaca) C.obj('street_decoration_01_0', -4, 2, { w: .5, d: .5 });   // calor: sem a placa (ficava atrás dos textos)
  // carro estacionado (modelo original do jogo)
  const car = PZ.vehicle('normal', inv ? '#5a6f8a' : '#7a1f1c'); car.position.set(o.carro?.[0] ?? -11, 0, o.carro?.[1] ?? 1.15); car.scale.setScalar(1); C.G.add(car);
  return { C, at: C.at, chao: { x: x0, z: z0 } };
}

// detalhes de bairro (EP24 v7): caixas de correio, lixeiras, hidrante, bueiro, arbustos junto à cerca, grama alta e flores — sprites do jogo.
// Faixa do personagem e dos zumbis (j 0..1) fica livre.
function bairro(C, correio = []) {
  correio.forEach(([i, j]) => C.placa('street_decoration_01_18', i, j));   // caixa de correio só onde fizer sentido (portão de casa) — EP24 v8
  [['trashcontainers_01_0', 1.5, -1.1], ['trashcontainers_01_16', 2.35, -1.1], ['trashcontainers_01_24', 6.4, -1.1], ['trashcontainers_01_0', -9, -1.1]].forEach(([n, i, j]) => C.placa(n, i, j));
  C.placa('street_decoration_01_12', -2.6, 2.35);                                                                            // hidrante
  C.chao('street_decoration_01_15', 4, 0, 4, 0, { y: .035 });                                                                // bueiro
  [[-9, 101], [-4, 108], [-2.6, 64], [0, 101], [.8, 67], [3.2, 108], [7.3, 101], [9, 64]].forEach(([i, n]) => C.placa('f_bushes_1_' + n, i, -1.9, { fz: .2 }));
  const capim = [40, 41, 42, 43, 16, 17, 18, 64, 65, 66];
  for (let k = 0; k < 90; k++) { const i = -12 + U.R(k * 5 + 1) * 24, frente = k % 3 === 0, j = frente ? 2.9 + U.R(k * 7 + 2) * 3.4 : -4.2 + U.R(k * 7 + 2) * 2.2;
    if (!frente && (Math.abs(i + 6) < .8 || Math.abs(i - 5) < .8)) continue;
    C.placa('e_newgrass_1_' + capim[k % capim.length], i, j, { fz: .15 }); }
  [[-3.5, 3.4, 28], [1.6, 4.2, 44], [5.6, 3.2, 28], [-.4, -3.1, 44]].forEach(([i, j, n]) => C.placa('d_plants_1_' + n, i, j, { fz: .2 }));
}

// cocho do jogo já CHEIO (15/12): a peça vazia com o conteúdo do próprio jogo por cima (FeedingTroughDefinitions.lua: comida farm_01_28..31, água
// farm_01_60..63). Entra no Sandbox como objeto.cocho_comida e objeto.cocho_agua. (i, j) = ladrilho noroeste; aoLongoDeX = deitado em x, senão em z
export function cochoCheio(C, i, j, agua = false, aoLongoDeX = true, d3 = false) {
  const A = 'location_farm_accesories_01_', F = n => 'farm_01_' + (n + (agua ? 32 : 0));
  const p = aoLongoDeX ? [[A + 6, F(30), 0, 0], [A + 7, F(31), 1, 0]] : [[A + 5, F(29), 0, 0], [A + 4, F(28), 0, 1]];
  if (d3) return p.flatMap(([c, f, di, dj]) => [c, f].map(n => C.obj(n, i + di, j + dj, { w: 1, d: 1 })));   // câmera livre: caixas (o desenho único só vale na câmera do jogo)
  return C.junto(p.flatMap(([c, f, di, dj]) => [[c, di, dj], [f, di, dj]]), i, j);
}

// porteira de ferro do jogo FECHADA, 2 ladrilhos com o mourão (fixtures_doors_fences_01): objeto.porteira_ferro no Sandbox (15/12). (i, j) = ladrilho noroeste
// Kit do jogo (window.__JOGO, 21/12; portão PEÇA FALTANDO A16): a porteira de ferro do jogo é a Double Door de 4 peças (newtiledefinitions,
// assets/tiles/moveis.js fixtures_doors_fences_01_120). Pelo jogo (IsoDoor.DoubleDoorWestClosedYOffset 0,−1,−2,−3: a folha W segue para o norte) e pelo desenho: W de norte a sul = 113 (mourão no norte), 112 (roda),
// 121 (roda), 120 (folha para o norte); N de oeste a leste = 114 (mourão no oeste), 115, 122, 123. As 2 peças de antes eram meia porteira
// (episódios publicados seguem assim)
export function porteiraFerro(C, i, j, aoLongoDeX = true) {
  const F = n => 'fixtures_doors_fences_01_' + n;
  // 23/12 (Jose: "adapte o objeto para 3D"): malha inteira das 4 peças, com a origem no canto do 1º ladrilho; EP até o 62 segue com o desenho
  // fora do kit (Sandbox) = só a 1ª folha, 2 ladrilhos, como nas cenas salvas. O giro vai no miolo: o de fora é do montador
  if (em3d('porteira_ferro')) { const g = C.peca3d(window.__JOGO ? 'porteira_ferro' : 'porteira_folha', i - .5, j - .5); if (g) { g.children[0].rotation.y = aoLongoDeX ? 0 : -Math.PI / 2; return [g]; } }
  if (window.__JOGO) return (aoLongoDeX ? [114, 115, 122, 123].map((n, k) => ['N', n, k, 0]) : [113, 112, 121, 120].map((n, k) => ['W', n, 0, k])).map(([l, n, di, dj]) => C.face(l, F(n), i + di, j + dj));
  return (aoLongoDeX ? [['N', 114, 0, 0], ['N', 115, 1, 0]] : [['W', 113, 0, 0], ['W', 112, 0, 1]]).map(([l, n, di, dj]) => C.face(l, F(n), i + di, j + dj));
}

// PORTÃO DE TELA do jogo em 3D, duas folhas de 2 ladrilhos (EP63; fixtures_doors_fences_01_66 e _75, malha do jogo): fecha um vão de 4 ladrilhos na borda norte.
// (x, z) = canto noroeste do vão no mundo. Antes: await PZ.loadIso(). Devolve { g, abre(esq, dir) }: ângulo de cada folha em rad, 0 = fechada, + = para dentro (−z)
// PRATELEIRA GRANDE DE METAL com vãos (furniture_shelving_01_26, 2 ladrilhos, lado S) — Bruno 23/12 "preencha as prateleiras".
// O móvel do mapa é uma caixa fechada com o desenho por fora: objeto na tábua sumia dentro dela. Aqui a caixa vira 3 tábuas e 4 colunas com o MESMO desenho
// do jogo projetado (medidas tiradas do sprite), e o objeto apoia na tábua, atrás das colunas da frente e debaixo da tábua de cima.
export const TABUAS = [.07, .846, 1.627];
export function prateleiraVazada(no) { const cx = []; no.traverse(m => { if (m.isMesh && m.userData.caixaJogo && m.geometry.type === 'BoxGeometry') cx.push(m); });
  const c = cx[0], P = c.geometry.attributes.position, V = c.geometry.attributes.uv, v = k => new THREE.Vector3().fromBufferAttribute(P, k), o = v(0), eixo = {};
  for (let k = 1; k < P.count; k++) { const d = v(k).sub(o); ['x', 'y', 'z'].forEach(e => { if (Math.abs(d[e]) > .01 && Math.abs(d.length() - Math.abs(d[e])) < 1e-4) eixo[e] = [(V.getX(k) - V.getX(0)) / d[e], (V.getY(k) - V.getY(0)) / d[e]]; }); }
  // vizinho reto que não divide face com o vértice 0: vem de um vizinho dele (o desenho é projeção reta, a conta é a mesma na caixa inteira)
  if (!(eixo.x && eixo.y && eixo.z)) for (let a = 0; a < P.count; a++) for (let b = a + 1; b < P.count; b++) { const d = v(b).sub(v(a)); ['x', 'y', 'z'].forEach(e => { if (!eixo[e] && Math.abs(d[e]) > .01 && Math.abs(d.length() - Math.abs(d[e])) < 1e-4) eixo[e] = [(V.getX(b) - V.getX(a)) / d[e], (V.getY(b) - V.getY(a)) / d[e]]; }); }
  const uv = g => { const q = g.attributes.position, U = new Float32Array(q.count * 2); for (let k = 0; k < q.count; k++) for (let j = 0; j < 2; j++) U[k * 2 + j] = (j ? V.getY(0) : V.getX(0)) + (q.getX(k) - o.x) * eixo.x[j] + (q.getY(k) - o.y) * eixo.y[j] + (q.getZ(k) - o.z) * eixo.z[j]; g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); return g; };
  const X0 = -.41, X1 = 1.4, ZA = -.315, ZF = .385, peca = (x0, y0, z0, x1, y1, z1, tampo) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const m = new THREE.Mesh(uv(g), c.material); m.userData = { ...c.userData, h: y1, tampo: tampo ?? y1, caixaJogo: true }; m.position.copy(c.position); c.parent.add(m); return m; };
  TABUAS.forEach(y => peca(X0, y - .055, ZA, X1, y, ZF, y));
  [[X0, ZF - .03], [X1 - .16, ZF - .03], [X0, ZA], [X1 - .13, ZA]].forEach(([x, z]) => peca(x, 0, z, x + .16, 2, z + .03));
  cx.forEach(m => m.parent.remove(m)); no.userData.vazada = true;
  no.traverse(m => { if (m.userData.h > 1.99 && !m.geometry?.type?.startsWith('Box')) m.userData.h = m.userData.tampo = TABUAS[2]; });   // o tampo do móvel inteiro é a tábua de cima, não a ponta da coluna
  return no; }
// PENDURAR no painel perfurado ou na parede (fundo, lado norte): a ferramenta fica em pé, chata contra o painel, no tamanho do jogo. x, y = centro no mundo; z = face do painel
export function pendura(no, x, y, z, vira = false) { no.rotation.set(0, 0, 0); no.updateWorldMatrix(true, true); const s = new THREE.Box3().setFromObject(no, true).getSize(new THREE.Vector3()), e = ['x', 'y', 'z'].sort((a, b) => s[b] - s[a]);   // maior → em pé; menor → contra o painel
  const eixo = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) }, Y = new THREE.Vector3(0, vira ? -1 : 1, 0), Z = new THREE.Vector3(0, 0, 1), X = new THREE.Vector3().crossVectors(Y, Z);
  if (new THREE.Vector3().crossVectors(eixo[e[0]], eixo[e[2]]).dot(eixo[e[1]]) < 0) X.negate();
  const A = new THREE.Matrix4().makeBasis(eixo[e[1]], eixo[e[0]], eixo[e[2]]), M = new THREE.Matrix4().makeBasis(X, Y, Z).multiply(A.transpose()); no.quaternion.setFromRotationMatrix(M); no.updateWorldMatrix(true, true);
  const b = new THREE.Box3().setFromObject(no, true), c = b.getCenter(new THREE.Vector3()); no.position.x += x - c.x; no.position.y += y - c.y; no.position.z += z + .004 - b.min.z; no.updateWorldMatrix(true, true); no.traverse(m => { m.userData.semApoio = 'pendurado no painel'; m.userData.pendurado = true; }); }
// ARRUMAR: colunas = [[nó, nó…]…] da esquerda para a direita; cada coluna é uma pilha (de baixo para cima). Espaço igual entre as colunas, tudo dentro das colunas
// da prateleira, apoiado de verdade na tábua (medido na malha, já no tamanho do jogo: chamar depois do mundoDoJogo). z = recuo (0 fundo … 1 frente)
export function arruma(no, tabua, colunas, { z = .5, de = -.2, ate = 1.2 } = {}) { no.updateWorldMatrix(true, false); const w = new THREE.Vector3().setFromMatrixPosition(no.matrixWorld), B = n => { n.updateWorldMatrix(true, true); return new THREE.Box3().setFromObject(n, true); };
  const L = colunas.map(p => Math.max(...p.map(n => { const b = B(n); return b.max.x - b.min.x; }))), folga = (ate - de - L.reduce((a, b) => a + b, 0)) / Math.max(1, colunas.length - 1);
  if (folga < 0) console.warn('KIT: prateleira cheia demais', no.userData.uid, 'tábua', tabua, 'sobra', folga.toFixed(2)); let x = colunas.length === 1 ? (de + ate - L[0]) / 2 : de;
  colunas.forEach((p, i) => { let y = TABUAS[tabua] + .002; p.forEach(n => { const b = B(n), c = b.getCenter(new THREE.Vector3()), fz = (b.max.z - b.min.z) / 2, lo = w.z - .29 + fz, hi = w.z + .345 - fz;
    n.position.x += w.x + x + L[i] / 2 - c.x; n.position.z += (hi > lo ? lo + (hi - lo) * z : (lo + hi) / 2) - c.z; n.position.y += y - b.min.y; y += b.max.y - b.min.y + .002; n.updateWorldMatrix(true, true); }); x += L[i] + folga; }); }
// EM FILA: objetos soltos em cima de bancada, mesa ou carrinho (EP63, "revise os posicionamentos"): de A a B com espaço igual, sem um entrar no outro, base no tampo.
// a, b = [x, z] no mundo; y = tampo. Medido na malha: chamar depois do mundoDoJogo
export function emFila(nos, a, b, y) { const B = n => { n.updateWorldMatrix(true, true); return new THREE.Box3().setFromObject(n, true); }, ex = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]) ? 'x' : 'z', k = ex === 'x' ? 0 : 1, T = Math.abs(b[k] - a[k]), sg = Math.sign(b[k] - a[k]) || 1;
  const L = nos.map(n => { const q = B(n); return q.max[ex] - q.min[ex]; }), soma = L.reduce((p, q) => p + q, 0), folga = (T - soma) / Math.max(1, nos.length - 1); if (folga < .02 && nos.length > 1) console.warn('KIT: fila cheia demais', nos.map(n => n.userData.uid).join(', '), folga.toFixed(2));
  let c = nos.length === 1 ? (T - L[0]) / 2 : 0; nos.forEach((n, i) => { const m = c + L[i] / 2, f = T ? m / T : 0, q = B(n), o = q.getCenter(new THREE.Vector3()); n.position.x += a[0] + (b[0] - a[0]) * f - o.x; n.position.z += a[1] + (b[1] - a[1]) * f - o.z; n.position.y += y + .002 - q.min.y; n.updateWorldMatrix(true, true); c += L[i] + folga; }); }
export function portaoTela(raiz, x, z) { const g = new THREE.Group(), E = PZ.porta('cerca_75'), D = PZ.porta('cerca_66'); g.add(E, D); raiz.add(g);
  // o grupo do mapa tem a origem no CENTRO do ladrilho e a parede corre na BORDA: sem o meio ladrilho o portão ficava 50 cm à frente da parede e fora do vão (Bruno 23/12)
  g.position.set(x - .5, 0, z - .5 - .02);
  // cada folha encosta no poste dela, o poste encosta na ponta da parede: vão de 4 m = poste + folha + folha + poste
  const cx = o => { g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o, true), p = g.getWorldPosition(new THREE.Vector3()); return [b.min.x - p.x, b.max.x - p.x]; };
  D.position.x += 4 - cx(D)[1];
  const poste = D.children.find(m => m.isMesh).clone(), PE = new THREE.Group(); PE.add(poste); g.add(PE);   // o poste do jogo (PostBone) também do lado esquerdo
  PE.position.x -= cx(PE)[0]; E.position.x += cx(PE)[1] + .01 - cx(E)[0];
 
  g.userData.uid = 'portao_tela'; g.updateMatrixWorld(true); return { g, E, D, abre: (e = 0, d = 0) => { E.userData.abrir(e); D.userData.abrir(-d); } }; }

// peças do jogo que são só desenho no mapa (não viram móvel no inventário), para colocar numa cena: objeto.<nome> no catálogo (15/12).
// [tipo, sprites]: 'pe' = em pé; 'caixa' = ladrilho cheio; 'chao' = pintado no chão; 'grupo' = várias peças num objeto ([sprite, di, dj], di/dj a partir do noroeste)
// galinheiro = lua/shared/Definitions/animal/HutchDefinitions.lua (hutchhen): base _50, extras _42/_43/_41 e a porta com rampa aberta _46/_47
const FZ = n => 'location_farm_accesories_01_' + n;
export const PECAS_JOGO = {
  galinheiro: ['grupo', [[FZ(41), 0, 0], [FZ(43), 1, 0], [FZ(50), 0, 1], [FZ(42), 1, 1], [FZ(46), 0, 1], [FZ(47), 1, 1]]],
  abrigo_animal: ['caixa', [FZ(114)]],
  fogueira: ['caixa', ['camping_01_4']], lenha_empilhada: ['caixa', ['camping_01_32']],
  placa_pare: ['pe', ['street_decoration_01_0']], placa_curva: ['pe', ['street_roadsigns_01_9']], poste_rua: ['pe', ['lighting_outdoor_01_1']],
  caixa_correio: ['pe', ['street_decoration_01_18']], caixa_correio_azul: ['caixa', ['street_decoration_01_8']], hidrante: ['pe', ['street_decoration_01_12']],
  cone_transito: ['pe', ['street_decoration_01_26']], barril_transito: ['pe', ['street_decoration_01_27']], barreira_concreto: ['caixa', ['street_decoration_01_28']], bueiro: ['chao', ['street_decoration_01_15']],
  // faixa pintada (17/12, 1 item por pintura): 1/2 amarela em x, 3 branca em x, 4/5 branca em z (vaga), 6/7 branca grossa em x
  ...Object.fromEntries(['street_trafficlines_01_26', 'street_trafficlines_01_30', 'street_trafficlines_01_14', 'street_trafficlines_01_8', 'street_trafficlines_01_0', 'street_trafficlines_01_49', 'street_trafficlines_01_34'].map((n, k) => ['faixa_rua_' + (k + 1), ['chao', [n]]])),
};
// peças em 3D com o desenho do jogo (Jose, 16/12): nome -> chave no assets/tiles/moveis3d.json (pipeline/pz/moveis3d.py, família 'rua').
// (i, j) = centro da peça (cocho: o meio dos 2 ladrilhos, deitado em x)
export const PECAS_3D = {
  caixa_correio: 'street_decoration_01_18', caixa_correio_azul: 'street_decoration_01_8', cone_transito: 'street_decoration_01_26',
  barril_transito: 'street_decoration_01_27', barreira_concreto: 'street_decoration_01_28', bueiro: 'street_decoration_01_15',
  cocho_comida: 'cocho_comida', cocho_agua: 'cocho_agua',
  hidrante: 'street_decoration_01_12', poste_rua: 'lighting_outdoor_01_1', placa_pare: 'street_decoration_01_0', placa_curva: 'street_roadsigns_01_9',
  fogueira: 'camping_01_5', galinheiro: 'galinheiro', porteira_ferro: 'porteira_ferro',
};
// peças que ganharam 3D em 23/12: episódio até o 62 (publicado ou em montagem) segue com o desenho de antes; daí em diante, Sandbox e catálogo usam o 3D
const PECA_NOVA = /^(hidrante|poste_rua|placa_pare|placa_curva|fogueira|galinheiro|porteira_ferro)$/, epN = () => +((/ep(\d+)\.html/.exec(typeof location === 'undefined' ? '' : location.pathname) || [])[1] || 99);
export const em3d = nome => !!PECAS_3D[nome] && (!PECA_NOVA.test(nome) || epN() >= 63);
export function peca3d(C, nome, i, j) { return C.peca3d(PECAS_3D[nome], i, j); }
export function pecaDoJogo(C, nome, i, j, o = {}) {
  const [tipo, l] = PECAS_JOGO[nome], n = l[(o.v || 0) % l.length];
  if (tipo === 'chao') { C.chao([n], 0, 0, 0, 0, { y: .03 }); const m = C.G.children[C.G.children.length - 1]; m.position.set(i, 0, j); return m; }
  if (tipo === 'grupo') return o.d3 ? l.map(([s, di, dj]) => C.obj(s, i + di, j + dj, { w: 1, d: 1 })) : C.junto(l, i, j);
  return tipo === 'pe' ? C.placa(n, i, j, { fz: .3 }) : C.obj(n, i, j, { w: .98, d: .98 });
}

// ---------- FAZENDA (EP16): três cercados separados (vaca, ovelha, galinhas), celeiro, feno, cocho ----------
// cerca de madeira de criação: location_farm_accesories_01 (postes + tábuas). Cercado = retângulo de ladrilhos (i0..i1, j0..j1).
export function cercado(C, i0, i1, j0, j1, o = {}) { const N = o.n || 'fencing_01_17', Wn = o.w || 'fencing_01_16', gate = o.portao || [];
  (C.cercas ||= []).push({ i0, i1, j0, j1, portao: gate });   // lido por fecharCercas() (fim do arquivo)
  for (let i = i0; i <= i1; i++) { if (!gate.includes('n' + i)) C.parede('N', N, i, j0); if (!gate.includes('s' + i)) C.parede('N', N, i, j1 + 1); }
  for (let j = j0; j <= j1; j++) { if (!gate.includes('w' + j)) C.parede('W', Wn, i0, j); if (!gate.includes('e' + j)) C.parede('W', Wn, i1 + 1, j); }
}
// ---------- vida no chão (revisão 07/12, Jose: fazenda/horta/lago "mais vida, detalhes, chão diferente, bordas"): só sprites do jogo ----------
// enfeita(C, [i0, j0, i1, j1], { n, seed, livre(i, j) }): capim alto, plantas rasteiras, folhas e gravetos espalhados em manchas (sem grade);
// livre(i, j) = true deixa o ponto vazio (trilhas, cercados, ponto de câmera). borda(C, [i0, j0, i1, j1], o): mata fechada nas 4 bordas do mapa
const R7 = s => { const x = Math.sin(s * 78.233 + 12.9898) * 43758.5453; return x - Math.floor(x); };
const CAPIM = [16, 17, 18, 24, 25, 26, 27, 28, 29, 40, 41, 42, 43, 48, 49, 50, 51, 64, 65, 66].map(n => 'e_newgrass_1_' + n);
const RASTEIRA = [24, 25, 28, 29, 32, 33, 36, 37, 44, 45, 48, 49, 52, 53, 60, 61, 62].map(n => 'd_plants_1_' + n);
export function enfeita(C, [i0, j0, i1, j1], o = {}) { const n = o.n || 60, sd = o.seed || 1, livre = o.livre || (() => false);
  for (let g = 0; g < n; g++) { const gi = i0 + R7(sd + g) * (i1 - i0), gj = j0 + R7(sd + g + 500) * (j1 - j0), k = 2 + Math.floor(R7(sd + g + 900) * 4);
    for (let q = 0; q < k; q++) { const i = gi + (R7(sd + g * 7 + q + 1300) - .5) * 1.6, j = gj + (R7(sd + g * 7 + q + 1700) - .5) * 1.6; if (livre(i, j)) continue;
      const t = R7(sd + g * 7 + q + 2100), nm = t < .62 ? CAPIM[(g * 3 + q) % CAPIM.length] : t < .9 ? RASTEIRA[(g + q * 5) % RASTEIRA.length] : 'd_generic_1_' + [46, 48, 51, 52, 53, 80, 81][(g + q) % 7];
      const m = C.placa(nm, i, j, { fz: .3 }); if (o.marca) m.userData.tile = nm;   // o portão de chão liso vê a planta e o kit tira a que cobre os pés
      m.scale.multiplyScalar((o.tam || 1) * (.75 + R7(sd + g + q + 2500) * .5)); if (R7(sd + g + q + 2900) < .5) m.scale.x *= -1; } }
  if (o.folhas) for (let g = 0; g < o.folhas; g++) { const i = Math.round(i0 + R7(sd + g + 3300) * (i1 - i0)), j = Math.round(j0 + R7(sd + g + 3700) * (j1 - j0)); if (!livre(i, j)) C.chao('d_floorleaves_1_' + [0, 1, 2, 4, 5, 6, 8, 9][g % 8], i, j, i, j, { y: .016 }); }
}
export function borda(C, [i0, j0, i1, j1], o = {}) { const sd = o.seed || 3, passo = o.passo || 2.2, aberto = o.aberto || (() => false);
  const ARV = (i, j, k) => { const t = k % 5; if (t === 0) return C.placa('e_canadianhemlock_1_' + (k % 2 ? 3 : 2), i, j); if (t === 1) return C.placa('e_virginiapine_1_' + (k % 2 ? 3 : 2), i, j);
    if (t === 2) { C.placa('e_americanlinden_1_3', i, j); return C.placa('e_americanlinden_1_15', i, j, { fz: .55 }); } if (t === 3) { C.placa('e_riverbirch_1_3', i, j); return C.placa('e_riverbirch_1_15', i, j, { fz: .55 }); }
    return arvore(C, i, j, 'verao', k); };
  const pts = [];
  for (let x = i0; x <= i1; x += passo) pts.push([x, j0], [x, j1]); for (let z = j0 + passo; z < j1; z += passo) pts.push([i0, z], [i1, z]);
  pts.forEach(([i, j], k) => { const ii = i + (R7(sd + k) - .5) * 1.2, jj = j + (R7(sd + k + 70) - .5) * 1.2; if (aberto(ii, jj)) return;
    const m = ARV(ii, jj, k + sd); if (m) { const e = .8 + R7(sd + k + 140) * .4; m.scale.set(e * (R7(sd + k + 210) < .5 ? -1 : 1), e, 1); }
    C.obj(['f_bushes_1_100', 'f_bushes_1_101', 'f_bushes_1_103', 'f_bushes_1_105', 'f_bushes_1_111', 'f_bushes_1_64', 'f_bushes_1_67', 'f_bushes_1_70'][k % 8], ii + (R7(k + 300) - .5) * 1.4 + .8, jj + (R7(k + 330) - .5) * 1.4 + .8, { w: .55, d: .55 }); });
}
// animal do jogo parado no cenário (malha + 1 quadro do idle/comendo do jogo), com o casco/pé no chão; escala do EP16 (vaca .74, ovelha .82, ave 1)
const ESC_ANIMAL = { A_cow: .74, A_sheep: .82, A_hen: 1, A_rooster: 1 }, CLIPE_ANIMAL = { A_cow: 'cow', A_sheep: 'sheep', A_hen: 'hen', A_rooster: 'rooster' };
// kit do jogo (window.__JOGO, Bruno 21/12): bicho na escala do jogo (ModelScale 1,5, sem multiplicador próprio: V10)
export function animalParado(C, key, i, j, ry, o = {}) { const g = PZ.animalPZ(key, window.__JOGO ? PZ.ESCALA_JOGO : 1.94 * ESC_ANIMAL[key]); g.position.set(i, 0, j); g.rotation.y = ry; C.G.add(g);
  PZ.animalClip(g, CLIPE_ANIMAL[key] + (o.come ? '_eat' : '_idle'), o.quadro || 0, true); g.updateMatrixWorld(true); g.traverse(m => { if (m.isSkinnedMesh) m.skeleton.update(); });
  g.position.y += .02 - new THREE.Box3().setFromObject(g, true).min.y; return g; }

export function fazenda(x0, z0, o = {}) {   // o.producao (EP29): cercado C com 2 cochos separados (ração e água), feno e espaço para o balde; { producao: false } = como era no EP16
  // Revisão do catálogo 04/12 (Jose): o PADRÃO passa a ser o da produção (EP29) — cochos inteiros, feno inteiro (o feno em caixa era
  // cortado e sumia na grama), galinheiro no cercado C — e cada cercado tem 2 cochos inteiros (ração e água).
  o = { ...o, producao: o.producao ?? true };
  const C = cena(x0, z0);
  C.chao(PISO.grama, -16, -14, 16, 14, { seed: 5, sorte: true }); C.chao(PISO.terra, -1, -12, 0, 12, { y: .02, seed: 2, sorte: true });   // trilha de terra no meio
  // celeiro vermelho ao fundo (paredes do jogo: location_barn_01) e telhado
  // revisão 04/12 (Jose: "parede de madeira sem sentido lógico"): o celeiro era só uma parede comprida. Agora tem a porta larga aberta no fim
  // da trilha (i −1..0), o interior escuro e o feno GUARDADO lá dentro (no jogo o feno fica no celeiro, não solto no pasto)
  const PORTA_CEL = [-1, 0];
  for (let i = -12; i <= 9; i++) if (!PORTA_CEL.includes(i)) C.parede('N', 'location_barn_01_1', i, -11);
  C.parede('N', 'location_barn_01_2', 10, -11); C.chao(PISO.telhado, -12, -16, 9, -12, { y: WALL_H + .02, tint: '#b07060' });
  fundoEscuro(C, PORTA_CEL[0], PORTA_CEL[1], -11.9, WALL_H, 0, '#1a120c'); C.chao(PISO.terra, PORTA_CEL[0], -12, PORTA_CEL[1], -11, { y: .021, seed: 3 });
  // revisão 05/12 (Jose: "bugado", na porta do celeiro): os 2 sprites de feno em caixa (farm_01_8 / farm_01_14) são cortados — apareciam em pedaços sobre o interior escuro; saíram
  // três cercados: A (vacas) à esquerda, B (ovelhas) à direita, C (galinhas) na frente à direita
  // revisão 04/12 (Jose: "adicione uma portinhola"): cada cercado tem a passagem voltada para a trilha do meio (A: leste, B: oeste, C: norte)
  // 10/12 (Jose: "porteira ocupa 2 espaços, fechada"): o vão tem 2 ladrilhos, com a porteira de metal do jogo FECHADA (a _124 de antes é a ABERTA)
  const portao = o.producao ? (window.__JOGO ? { A: ['e-5', 'e-4', 'e-3', 'e-2'], B: ['w-5', 'w-4', 'w-3', 'w-2'], C: ['w2', 'w3', 'w4', 'w5'] } : { A: ['e-4', 'e-3'], B: ['w-4', 'w-3'], C: ['w2', 'w3'] }) : { A: [], B: [], C: [] };   // kit (21/12): a porteira do jogo tem 4 ladrilhos   // revisão 07/12 (Jose: "a porta do cercado das galinhas deve ser aqui", ladrilho (1, 2)): C abre para a trilha, a oeste, em j 2
  cercado(C, -11, -3, -8, -1, { portao: portao.A }); cercado(C, 2, 10, -8, -1, { portao: portao.B }); cercado(C, 2, 8, 2, 7, { portao: portao.C });
  // porteira fechada de cada cercado: borda W = fixtures_doors_fences_01_113 (com o mourão) + _112 no ladrilho seguinte; { portaoMetal: false } = estacas de madeira
  if (o.producao) { const mt = o.portaoMetal ?? true, folha = (i, j) => { const j0 = j < 0 ? j - 1 : j;   // kit: as 4 peças do jogo (A e B: j −5…−2; C: j 2…5)
      if (mt && window.__JOGO) { porteiraFerro(C, i, j0, false); return; }
      if (mt) { C.parede('W', 'fixtures_doors_fences_01_113', i, j); C.parede('W', 'fixtures_doors_fences_01_112', i, j + 1); }
      else (window.__JOGO ? [0, 1, 2, 3].map(k => j0 + k) : [j, j + 1]).forEach(k => C.parede('W', 'fencing_01_4', i, k, { tint: '#d9b886' })); };
    folha(-2, -4); folha(2, -4); folha(2, 2); }   // A (vão a leste), B e C (vão a oeste)
  // feno, cochos, sal, comedouros
  if (!o.producao) { [[-10, -7], [-9, -7], [-4, -7]].forEach(([i, j]) => C.obj('farm_01_8', i, j, { w: .8, d: .8 })); }
  // revisão 04/12 (Jose: "cochos em fileira, sempre encostados na cerca, cada um no seu cercado"; "fenos soltos sem sentido"):
  // A: 2 cochos (_4 + _5, 2 ladrilhos) em fila na cerca oeste; B: em fila na cerca leste; feno solto saiu (vai guardado no celeiro)
  // 10/12 (Jose: "use textura do jogo cheio de comida/água"): o cocho com o conteúdo do próprio jogo por cima (FeedingTroughDefinitions.lua:
  // comida farm_01_28..31, água farm_01_60..63), as 2 metades num desenho só. O 1º cocho de cada cercado tem comida, o 2º água
  const cocho = (agua, i, j, aoLongoDeX) => { const cheio = o.vida ?? true, A = 'location_farm_accesories_01_', F = n => 'farm_01_' + (n + (agua ? 32 : 0));
    const p = aoLongoDeX ? [[A + 6, F(30), 0, 0], [A + 7, F(31), 1, 0]] : [[A + 5, F(29), 0, 0], [A + 4, F(28), 0, 1]];
    C.junto(p.flatMap(([c, f, di, dj]) => cheio ? [[c, di, dj], [f, di, dj]] : [[c, di, dj]]), i, j); };
  if (o.producao) { [-10.55, 9.55].forEach(i => { cocho(false, i, -7); cocho(true, i, -4.6); }); }
  else { C.obj('location_farm_accesories_01_4', -6, -7); C.obj('location_farm_accesories_01_5', 6, -7); }
  C.obj('location_farm_accesories_01_12', -10, -2, { w: .4, d: .4 });
  // revisão 04/12, 2ª (Jose: "cercado para vaca / para ovelha com elementos"): cada cercado ganha o abrigo de animal do jogo (_114) no canto do
  // fundo, o cocho de ração (_14) e o sal (_12) — todos encostados na cerca
  if (o.producao) { C.placa('location_farm_accesories_01_114', -11, -8); C.placa('location_farm_accesories_01_114', 10, -8);
    // revisão 05/12 (Jose: "remova elemento sobrando", nos cercados A e B): saiu o cocho de ração (_14) extra; cada cercado já tem os 2 cochos em fila na cerca
    C.obj('location_farm_accesories_01_12', 9, -2, { w: .4, d: .4 }); }
  if (!o.producao) { C.obj('location_farm_accesories_01_14', 7, 3); C.obj('farm_01_14', 3, 6, { w: .8, d: .8 }); }
  C.obj('location_farm_accesories_01_36', 12, 3, { w: .6, d: .6 });   // espantalho
  // EP29: galinheiro do jogo (location_farm_accesories_01_42, porta aberta) + abrigo pequeno (_50) + 2 cochos inteiros (ração e água) + fardo de feno (_12); sem o feno-lâmina e o cocho meio-feno do EP16
  if (o.producao) { [[0.6, 8.5], [10.5, 8.8], [11.5, 1.2], [-12.5, -8.5], [-1.5, 3.8], [9.8, -9.2]].forEach(([i, j], k) => C.obj('f_bushes_1_' + [100, 103, 105, 101, 103, 100][k], i, j, { w: .6, d: .6 }));   // EP29: mais vegetação em volta dos cercados
    [[-6, 8], [13, 4]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k + 2)); }
  // EP29: UM galinheiro (_42, porta aberta) e 2 cochos inteiros (_4) como sprite inteiro (placa): a caixa recortava o desenho
  // revisão 04/12, 2ª (Jose): galinheiro ENCOSTADO no canto NE do cercado C (i 8, j 2) com o abrigo ao lado na cerca norte; os 2 cochos
  // giram para o outro eixo (saem da cerca oeste ao longo de x): o desenho do cocho espelhado na horizontal é o mesmo cocho no eixo trocado
  if (o.producao) { C.placa('location_farm_accesories_01_42', 8, 2.1); C.placa('location_farm_accesories_01_50', 7, 2.1);
    // revisão 07/12 (Jose: "os cochos do galinheiro devem estar aqui", ladrilho (6.9, 5.8)): os 2 cochos saem da cerca oeste (a porta agora é lá) e vão para o canto SE do cercado
    cocho(false, 6, 5.2, true); cocho(true, 6, 6.6, true); }   // 10/12: o desenho do jogo no eixo trocado (_6 + _7), sem espelhar
  [[-14, -4], [13, -6], [-14, 6], [14, 9], [-7, 10]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k));
  [[-5, 4], [-9, 6], [11, 0], [-13, 2]].forEach(([i, j], k) => C.obj('f_bushes_1_' + [100, 103, 105, 101][k], i, j, { w: .6, d: .6 }));
  // ---- revisão 07/12 (Jose: "mais vida no mapa: detalhes, chão de textura diferente, ambientação nas bordas, animais em cada cercado, cochos
  // cheios, 1 de comida e 1 de água por cercado"). Só sprites e modelos do jogo; { vida: false } desliga tudo isto, { animais: false } só os bichos ----
  if (o.vida ?? true) {
    const dentro = (i, j) => (i > -11.6 && i < -2.4 && j > -8.6 && j < -.4) || (i > 1.4 && i < 10.6 && j > -8.6 && j < -.4) || (i > 1.4 && i < 8.6 && j > 1.4 && j < 7.6);
    // chão: terra pisada na frente dos cochos (onde o bicho come), sobras de capim do jogo e folhas
    [[-10, -7, -10, -3], [10, -7, 10, -3], [6, 5, 7, 6]].forEach(([a, b, c, d], k) => C.chao(PISO.terra, a, b, c, d, { y: .015, seed: 11 + k, sorte: true }));
    // 10/12 (Jose: "reduza grama/repetição, principalmente no cercado"): dentro dos cercados, terra pisada em manchas e nenhum capim; fora, só
    // tufos esparsos sorteados (antes havia um capim por ladrilho no mapa inteiro, em diagonais)
    const R = (i, j, s) => R7(i * 31.7 + j * 57.3 + s);
    // uma mancha contínua de terra em cada cercado (onde o bicho pisa), de borda irregular — quadrados soltos formavam xadrez
    const manchas = [[-8.2, -4.6, 2.9, 3.3], [7.6, -4.6, 2.9, 3.3], [5, 4.6, 2.9, 2.6]];
    C.chao(PISO.terra, -11, -8, 10, 7, { y: .014, seed: 6, sorte: true, pula: (i, j) => !dentro(i, j) || !manchas.some(([x, z, a, b]) => Math.hypot((i - x) / a, (j - z) / b) < .85 + R(i, j, 2) * .35) });
    C.chao(['blends_grassoverlays_01_8', 'blends_grassoverlays_01_9', 'blends_grassoverlays_01_16', 'blends_grassoverlays_01_17'], -15, -10, 15, 13, { y: .013, seed: 4, sorte: true,
      pula: (i, j) => dentro(i, j) || R(i, j, 5) > .16 });
    const trilha = (i, j) => i > -1.8 && i < .8;
    enfeita(C, [-15, -10, 15, 13], { n: 30, seed: 17, folhas: 18, livre: (i, j) => dentro(i, j) || trilha(i, j) || (j < -10) });
    // capim alto encostado na cerca, por fora (onde a roçadeira não passa)
    for (let k = 0; k < 46; k++) { const t = k / 46, lado = k % 4, [i, j] = lado === 0 ? [-11.6 + t * 4 * 9, -8.7] : lado === 1 ? [1.4 + t * 4 * 9, -8.7] : lado === 2 ? [-11.8, -8 + t * 4 * 7] : [10.8, -8 + t * 4 * 7];
      if (R7(k + 77) < .27 && i > -11.8 && i < 10.8 && !trilha(i, j)) { const m = C.placa(CAPIM[k % CAPIM.length], i, j, { fz: .3 }); m.scale.multiplyScalar(.8 + R7(k + 40) * .4); } }
    // bordas do mapa: mata fechada (árvores e arbustos do jogo) em volta de tudo, menos atrás do celeiro e na frente da trilha
    borda(C, [-16, -10, 16, 14], { seed: 8, aberto: (i, j) => j < -9 || (j > 12 && i > -3 && i < 2) });
    // detalhes do jogo perto do celeiro: lenha empilhada, toras, caixote, barril de chuva, pedras e tronco caído
    C.placa('camping_01_32', -4.2, -9.6); C.placa('camping_01_34', -3.2, -9.7); C.placa('camping_01_24', 3.4, -9.6); C.obj('carpentry_02_116', 2.2, -9.7, { w: .8, d: .8 });
    C.obj('carpentry_02_122', 1.4, -10, { w: .6, d: .6 }); C.placa('d_generic_1_50', -13, 10.5); C.placa('d_generic_1_5', 12.4, 11.2); C.placa('d_generic_1_5', -12.6, -6.2);
    // animais em cada cercado: vacas no A, ovelhas no B, galinhas e galo no C (modelos e idle do jogo)
    if (o.animais ?? true) {
      [[-7, -5.5, .6, 0], [-5.4, -2.2, 2.4, 60], [-8.4, -2.8, -1.2, 120]].forEach(([i, j, ry, q], k) => animalParado(C, 'A_cow', i, j, ry, { quadro: q, come: k === 1 }));
      [[6, -6, -.8, 0], [7.6, -3.4, 2.8, 40], [4.8, -2.6, .3, 90], [8.4, -6.6, -2.2, 150]].forEach(([i, j, ry, q], k) => animalParado(C, 'A_sheep', i, j, ry, { quadro: q, come: k % 2 === 1 }));
      [[4.2, 3.4, .4, 0], [3.4, 5.4, 2.6, 30], [5, 4.6, -1, 70], [7.2, 3.4, 1.6, 110]].forEach(([i, j, ry, q], k) => animalParado(C, 'A_hen', i, j, ry, { quadro: q, come: k % 2 === 0 }));
      animalParado(C, 'A_rooster', 4.4, 6.2, -.6, { quadro: 20 }); }
  }
  return { C, at: C.at, A: C.at(-7, -4.5), B: C.at(6, -4.5), G: C.at(5, 4.5) };
}

// ---------- CASA POR DENTRO (EP17 / EP19): sala + cozinha, paredes do jogo atrás (N e W), móveis originais ----------
// Interior i 0..9, j 0..7. Janela na parede N em i = 5 (barricadas) e na parede W em j = 3. Lado de fora: grama, cerca, árvores.
// Revisão do catálogo 04/12 (Jose): o PADRÃO passa a ser a casa herdada (completa, estante cheia, rack de TV, pia de bancada,
// janelas barricadas) + quarto ao sul (j 8..11) + paredes externas do lado da câmera cortadas baixas (como o jogo mostra por dentro).
// Cada opção ainda pode ser desligada (ex.: { completa: false }, { barricadas: false }, { quarto: false }).
export function casaDentro(x0, z0, o = {}) {
  const SANCA = WALL_H * .8;   // vão de porta: a sanca do rodapé passa por cima (revisão 04/12, 2ª)
  const C = cena(x0, z0), P = PAR[o.parede || 'bege'], E = PAR.siding;
  const completa = o.completa ?? true, rackTV = o.rackTV ?? true, pia = o.pia ?? 'fixtures_sinks_01_9', tvI = o.tvI ?? 4;
  const barricadas = o.barricadas ?? !o.janelaLivre, comQuarto = o.quarto ?? true;
  C.chao(PISO.grama, -10, -10, 18, 16, { seed: 9, sorte: o.gramaSorte ?? true });   // 19/12 (Bruno, EP58: "textura do chão replicada"): sorteio sem as diagonais da conta padrão
  C.chao(PISO.madeira, 0, 0, 5, 7, { y: .02 }); C.chao(PISO.cozinha, 6, 0, 9, 7, { y: .02 });
  // 04/12 (Jose: "aumente o tapete"): tapete 4×3 do jogo (i 1..4, j 3..5), com a mesa de centro em cima: cantos 6/7/0/1, bordas 2 (W) 5 (N) 3 (E) 4 (S), miolo 60
  // revisão 04/12: tapete na frente da TV (i tvI-2..tvI+1, j 2..4), embaixo da mesa de centro e das poltronas
  // revisão 05/12 (Jose: "reduza um pouco o tapete e centralize ele na sala"): tapete 4×2 (era 4×3) no CENTRO da sala (piso i 0..5, j 0..7 → centro 2,5 × 3,5), em i 1..4, j 3..4
  // revisão 07/12 (Jose: "centralize melhor o tapete"): o tapete fica no centro do conjunto da sala — entre as 2 poltronas da parede W (j 2 e 4,
  // centro j 3) e com a mesa de centro no meio: 4×3 do jogo em i 1..4, j 2..4 (o 4×2 em j 3..4 ficava deslocado para o quarto)
  // revisão 07/12 (Jose: "aumente o tapete e remova a mesa"): tapete 5×5 (i 1..5, j 1..5), centro (3, 3) da sala; a mesa de centro saiu e o chão ganhou loot
  const RT = { i0: 1, i1: 5, j0: 1, j1: 5 };
  if (o.tapete ?? true) for (let i = RT.i0; i <= RT.i1; i++) for (let j = RT.j0; j <= RT.j1; j++) { const W = i === RT.i0, E = i === RT.i1, N = j === RT.j0, S = j === RT.j1;
    const n = N ? (W ? 6 : E ? 7 : 5) : S ? (W ? 0 : E ? 1 : 4) : W ? 2 : E ? 3 : 60; C.chao('floors_rugs_01_' + n, i, j, i, j, { y: .03 }); }
  const winN = o.janelaN ?? 3, winW = o.janelaW ?? 3;
  const win2 = o.janelaN2 ?? -1;   // 2ª janela na parede do fundo (cozinha), opcional
  // o.janelasN (EP54): lista de janelas na parede do fundo, sem cortina (o que está lá fora aparece pelo vidro); sem a opção = como antes
  const JN = o.janelasN ?? [winN, win2].filter(i => i >= 0);
  for (let i = 0; i <= 9; i++) C.parede('N', P[JN.includes(i) ? 4 : 1], i, 0);
  const porta = completa ? 6 : -1;   // casa completa: porta de madeira (batente + porta do jogo) na parede W
  for (let j = 0; j <= 7; j++) C.parede('W', j === porta ? 'walls_interior_house_01_46' : P[j === winW ? 3 : 0], 0, j);
  C.parede('N', P[2], 0, 0);
  // REGRA 4.8 (25/11, Jose): TODO vão de janela na parede ganha a JANELA (caixilho do jogo) e a cortina — nunca fica só o buraco
  JN.forEach(i => { C.parede('N', 'fixtures_windows_01_17', i, 0, { off: .02 }); if (!o.janelasN) C.parede('N', 'fixtures_windows_curtains_01_30', i, 0, { off: .035 }); });
  if (winW >= 0) { C.parede('W', 'fixtures_windows_01_16', 0, winW, { off: .02 }); C.parede('W', 'fixtures_windows_curtains_01_28', 0, winW, { off: .035 }); }
  // 04/12: as 2 janelas barricadas com as tábuas do jogo (herança EP25/26); o.janelaLivre (EP17: o episódio barrica na cena) deixa livre
  if (barricadas) { JN.forEach(i => C.parede('N', 'carpentry_01_13', i, 0, { off: .05 })); if (winW >= 0) C.parede('W', 'carpentry_01_12', 0, winW, { off: .05 }); }
  // lado de fora da janela N: grama, cerca e árvore (aparecem pelo vão)
  for (let i = -3; i <= 12; i++) C.parede('N', 'fencing_01_5', i, -5);
  arvore(C, 2, -4, 'verao', 0); arvore(C, 8, -6, 'verao', 1); C.obj('f_bushes_1_101', 4, -2, { w: .6, d: .6 });
  // REGRA 4.4 (22/11): móvel ENCOSTADO na parede e com o desenho virado para dentro do cômodo (frente S na parede N, frente E na parede W).
  // Linha j = 0 encosta na parede N; coluna i = 0 encosta na parede W. Janelas (N em winN e win2, W em winW) ficam livres.
  // cozinha (fundo à direita): bancada com pia, [janela], fogão, geladeira — todos de frente para o cômodo (S)
  const livreN = i => JN.includes(i);
  // 04/12: geladeira _0 (porta para S, de frente para o cômodo); a _1 tem a porta para E (ficava de lado)
  const FRENTE = {};   // os móveis da linha da cozinha, por coluna (faca na bancada, panela no fogão)
  [[6, 'fixtures_counters_01_45'], [7, 'fixtures_counters_01_45'], [8, 'appliances_cooking_01_13'], [9, 'appliances_refrigeration_01_0']].forEach(([i, n]) => {
    if (!livreN(i) && !o.semCozinha) FRENTE[i] = C.obj(n, i, 0, n.includes('refrigeration') ? { w: .85, d: .85 } : {}); });
  // 10/12 (Jose: "adicione elementos... faca na bancada, panela no fogão")
  if (o.utensilios ?? true) { if (FRENTE[7]) solto(C, PZ.weapon('w_kitchenknife', 'w_kitchenknife'), 7.05, .87, -.05, { deita: true, ry: .9, sobre: FRENTE[7] });
    if (FRENTE[8]) comLotes(['Cooking'], () => solto(C, itemJogo('cookingpotground', 1.4), 7.9, .87, -.1, { ry: .6, sobre: FRENTE[8] })); }
  // o.pia = sprite de pia DE BANCADA (mesmo ladrilho e mesma âncora da bancada: assenta no tampo como no jogo; EP22, 25/11 — a _1 é pia de banheiro e sobrava para fora)
  // 04/12: a pia dupla de bancada (_9) virou o padrão (a _1 de banheiro em cima da bancada não fazia sentido); pia: null = sem pia
  // 04/12 (Jose: "melhore a ambientação"): armários de parede do jogo (mesma madeira da bancada _45, portas para S) em cima das bancadas
  if ((o.armarios ?? true) && !o.semCozinha) [6, 7].filter(i => !livreN(i)).forEach(i => C.obj('fixtures_counters_01_26', i, 0, { yb: 141 }));
  if (!livreN(6) && pia && !o.semCozinha) { if (pia === 'fixtures_sinks_01_1') C.obj(pia, 6, 0, { w: .6, d: .6, h: 1.05 }); else C.obj(pia, 6, 0, { w: .96, d: .96 }); }
  // mesa da cozinha com cadeiras viradas PARA a mesa (ao sul da mesa = frente N; a leste = frente W)
  // 04/12: a _29 era só metade de uma mesa de 2 ladrilhos (cortada) -> mesa de madeira INTEIRA de 1 ladrilho (_12, a que segurava a TV)
  // revisão 04/12 (Jose: "procure referência de uma sala com mesa no jogo"): conjunto de jantar como nas casas do jogo — mesa no meio da cozinha
  // e 4 cadeiras do mesmo jogo, uma de cada lado, todas viradas para a mesa (S: frente N; L: frente W; O: frente E; N: frente S)
  // revisão 04/12, 2ª (Jose: "trocar por mesa grande e ajustar cadeiras"): mesa de jantar de 2 ladrilhos do jogo (_0 + _1, de madeira, ao longo
  // de x) em i 7..8, j 4, com 6 cadeiras viradas para ela: 2 ao norte (frente S), 2 ao sul (frente N) e 1 em cada cabeceira (O: frente E; L: frente W)
  // as 2 metades como placa (desenho inteiro, sem a caixa recortar o tampo; no jogo as metades se encostam na âncora do ladrilho)
  const jantar = o.jantar ?? true;   // EP72: jantar:false = o episódio põe a própria mesa (3D, com objeto em cima)
  if (jantar) C.junto([['furniture_tables_high_01_0', 0, 0], ['furniture_tables_high_01_1', 1, 0]], 7, 4);   // 10/12: as 2 metades num desenho só (sem rachadura)
  // 10/12 (Jose: "adicione baralho e cigarros" na mesa)
  if (jantar) comLotes(['Junk'], () => { const em = (me, x, z, ry) => solto(C, me, x, .85, z, { ry, frente: [7.5, 4] });
    em(itemJogo('carddeck'), 7.25, 3.95, .4); em(PZ.propMesh('cigpack', 'cigarettepack'), 7.75, 4.1, .9); em(itemJogo('cigarette2'), 7.9, 3.9, 2.1); });
  // revisão 05/12 (Jose: "3 cadeiras com direção errada"): conferindo os desenhos, a _58 olha para O e a _59 para N (a ordem é a mesma da _8.._11: L, S, O, N) —
  // as 2 do sul (_58) e a da cabeceira leste (_59) estavam viradas para o lado errado. Sul = _59 (frente N); leste = _58 (frente O)
  if (jantar) { [7, 8].forEach(i => { C.obj('furniture_seating_indoor_01_57', i, 3); C.obj('furniture_seating_indoor_01_59', i, 5); });
    C.obj('furniture_seating_indoor_01_56', 6, 4); C.obj('furniture_seating_indoor_01_58', 9, 4); }
  // sala: estante e cômoda na parede N (frente S), TV na parede N, duas poltronas na parede W (frente E), abajur, planta, tapete
  const estante = C.obj('furniture_shelving_01_40', 0, 0, { inteiro: false, m3d: o.estante3d ?? false });   // m3d: false = textura própria (estante cheia)
  // o.estanteCheia (EP25 v8): sprite da estante do jogo com as lombadas pintadas nas prateleiras (assets/estante_cheia.png)
  if (o.estanteCheia ?? true) { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter;
    window.__TILES.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => res(); im.src = './assets/estante_cheia.png'; })); estante.material.map = t; }
  const comoda = C.obj('furniture_storage_01_13', 1, 0); if (o.janelasN?.includes(1)) comoda.visible = false;
  // 11/12 (Bruno: "remova o vaso de planta do móvel, troque por outra coisa do catálogo, 3D"): em cima da cômoda, malhas do jogo
  // (catálogo aprovado): porta-joias e despertador. Antes: vaso de planta (sprite vegetation_indoor_01_0)
  // posições medidas sobre o tampo (a cômoda tem frente para +z): sem 'frente' (empurrava para fora do móvel); mostrador virado à câmera
  if ((o.enfeites ?? true) && !o.janelaLivre && !livreN(1)) comLotes(['Household', 'Container'], () => { const em = (me, x, z, ry) => solto(C, me, x, comoda.userData.h, z, { ry });
    em(itemJogo('alarmclock', .9), 1.15, .1, Math.PI * 1.25); em(itemJogo('jewellerybox_fancy', 2.08), 1.4, .06, Math.PI * 1.25); });   // escala real: despertador ~15 cm, porta-joias ~20 cm
  // TV em cima de uma mesinha (no chão ela parecia caída)
  // o.rackTV = TV no rack do jogo (EP22, 25/11): a TV já é desenhada na altura de apoio; só sobe 7 px do desenho para assentar no meio do tampo
  // o.tvI: afasta a TV da bancada para o tampo não cortar o aparelho (EP24 v8). 04/12: padrão = rack do jogo em i = 4 (longe da cozinha)
  // revisão 04/12 (Jose: "televisão cortada na quina"): a TV vira placa (desenho inteiro); a caixa recortava as quinas do aparelho
  if (!livreN(tvI) && (o.tv ?? true)) { if (rackTV) { C.rack = C.obj('furniture_tables_low_01_13', tvI, 0, { w: .96, d: .96 }); C.placa('appliances_television_01_1', tvI + .1, .1, { fz: .62, px: 7 }); }   // revisão 05/12 (Jose: "enquadramento da TV em cima do móvel"): a base do aparelho ficava na metade de trás do tampo; desce ~.1 ladrilho em i e j para assentar no centro do tampo
    else { const TV = C.obj('furniture_tables_high_01_12', 5, 0, { w: .8, d: .8 }); C.obj('appliances_television_01_1', 5, 0, { w: .7, d: .7, dy: TV.userData.h * .86 }); } }
  if (!completa) C.placa('lighting_indoor_01_on_58', 0, 2, { fz: .2, solida: true });   // 25/11: abajur de pé = placa (sprite inteiro); antes era o interruptor (lighting_indoor_01_0) em pé no chão
  if (!completa) [4, 5].forEach(j => { if (j !== winW) C.obj('furniture_seating_indoor_01_8', 0, j); });
  let poltrona = null;
  if (completa) {
    // ---- casa COMPLETA (EP19, 23/11): detalhes de construção + canto de leitura com luz de verdade ----
    // rodapé de madeira em todas as paredes (menos no vão da porta), porta fechada no batente
    for (let i = 0; i <= 9; i++) C.parede('N', 'walls_interior_detailing_01_33', i, 0, { off: .012 });
    for (let j = 0; j <= 7; j++) if (j !== porta) C.parede('W', 'walls_interior_detailing_01_32', 0, j, { off: .012 });
    C.parede('W', 'fixtures_doors_01_4', 0, porta, { off: .02 });
    // revisão 04/12, 2ª (Jose: "faixa de madeira no topo da parede"): a sanca do rodapé continua por cima do vão da porta (só a parte de cima do desenho)
    C.parede('W', 'walls_interior_detailing_01_32', 0, porta, { off: .012, de: SANCA });
    // quadros e relógio na parede (desenho da mesma borda — regra 4.4)
    if (o.quadros ?? true) { if (!o.janelasN) C.parede('N', 'walls_decoration_01_41', tvI === 4 ? 5.3 : 4, 0, { off: .015 }); if (!o.janelasN) C.parede('N', 'walls_decoration_01_105', 1, 0, { off: .015 });
    C.parede('W', 'walls_decoration_01_52', 0, 4.5, { off: .015 }); }   // EP72: quadros:false (peças de parede fora da caixa do jogo nos portões)
    // canto de leitura: poltrona de couro encostada na parede W (frente E) com abajur de pé aceso ao lado
    poltrona = C.assento('furniture_seating_indoor_02_45', 0, 2, { encosto: 'W', hs: .486, w: 1, d: 1 }); if (o.poltronas === false) poltrona.visible = false;   // 04/12, 2ª: caixa do ladrilho inteiro (a de .9 cortava o braço da poltrona)   // assento na altura do jogo (Bob_SatChair: nádega a 0,486 — regra 4.7)
    // 25/11: placa (antes a caixa de .35 cortava a base e a cúpula — EP23/EP24). o.abajurAceso (EP24 v7, padrão EP22): peça sólida + camada de luz por cima
    // revisão 04/12 (Jose: "abajur cortado na quina"): mais à frente da quina (fz .2 -> .55), a cúpula não entra mais nas paredes N/W
    // revisão 05/12 (Jose: "ajuste a iluminação do abajur"): padrão = aceso como no jogo (peça sólida + camada de luz suave); só { abajurAceso: false } volta à placa sólida única
    if (o.abajurAceso ?? true) { C.placa('lighting_indoor_01_58', 0, 1, { fz: .55 }); C.placa('lighting_indoor_01_on_58', 0, 1, { fz: .56, op: .999 }); }
    else C.placa('lighting_indoor_01_on_58', 0, 1, { fz: .55, solida: true });
    // revisão 04/12 (Jose: "melhore o posicionamento das poltronas"): como numa sala do jogo, as 2 poltronas de couro (mesmo jogo da de leitura)
    // ficam de frente para a TV (frente N), com a mesa de centro entre elas e a TV, tudo em cima do tapete; a parede W fica livre até a porta
    // revisão 04/12, 2ª (Jose): a poltrona da sala vai para a parede W (frente E) com 1 ladrilho de espaço da de leitura (j 2 → j 4); a outra,
    // solta no meio da sala, saiu. A mesa de centro fica no CENTRO do tapete (i tv0..tv0+3, j 2..4). Mesa de VIDRO do jogo: o sprite
    // (furniture_tables_low_01_*) ainda não foi extraído — até lá fica a de madeira do jogo
    // revisão 07/12 (Jose: "mesa bonita maior igual no jogo"): mesa de madeira de 2 ladrilhos do jogo (furniture_tables_high_01_0 + _1, a mesma
    // da cozinha aprovada) no centro do tapete, ao longo de x; as 2 metades como placa (desenho inteiro, emenda sem risco, como na cozinha)
    // revisão 07/12 (Jose: "remova a mesa, coloque loot no chão"): sem mesa. 10/12 (Jose: "objetos no chão mais naturais"): em vez de espalhados
    // no meio do tapete, ficam onde se largam — ao lado das poltronas e perto do rack; o meio fica livre. Só malhas e texturas do jogo
    comLotes(['Cooking', 'Junk', 'Communications'], () => { const em = (me, x, z, ry, deita) => solto(C, me, x, .045, z, { ry, deita });
      em(PZ.propMesh('book_coffeetable', 'book_coffeetable'), .95, 2.75, 1.9, true);   // 11/12 (Bruno: "livro pequeno"): livro grande de mesa do jogo (Book_CoffeeTable, 30 cm) em(itemJogo('mugwhite'), .85, 3.2, .8);                              // leitura: livro e caneca
      em(PZ.itemModel('beerbottle', 'beerbottle'), 1.0, 3.55, 0); em(PZ.itemModel('beerbottle', 'beerbottle'), 1.4, 3.8, .7, true); em(itemJogo('tincanempty'), 1.05, 3.9, 1.2);   // poltrona da sala
      // 11/12 (Bruno: "rádio muito grande no chão, em pé no móvel do lado"): rádio do jogo (model Radio, RadioBlack, 30 cm) em pé no rack, ao lado da TV
      if (C.rack) solto(C, PZ.propMesh('radio_black', 'radio_black'), tvI - .3, C.rack.userData.h, .25, { ry: Math.PI / 4, frente: [tvI, 0] });
      else if (o.tv ?? true) em(itemJogo('radioblack_ground'), 3.05, .6, .5); });
    { const p2 = C.assento('furniture_seating_indoor_02_45', 0, 4, { encosto: 'W', hs: .486, w: 1, d: 1 }); if (o.poltronas === false) p2.visible = false; }
    // porta e arredor (Jose: "melhore a porta e seu arredor"): capacho na frente da porta, caminho de pedra até o quintal, arbustos e luz de fora
    // revisão 05/12 (Jose: "poste adicionado errado", "piso adicionado errado"): saíram o poste de rua e o caminho de pedra de fora da porta
    C.chao('floors_rugs_01_60', 0, porta, 0, porta, { y: .03 });
    C.obj('f_bushes_1_101', -1, porta - 1.4, { w: .6, d: .6 }); C.obj('f_bushes_1_103', -1, porta + 1.4, { w: .6, d: .6 });
  }
  // ---- QUARTO (04/12, Jose: "adicione um quarto nessa área"): ao sul da sala, i 0..5, j 8..11 ----
  // Parede entre sala e quarto e paredes externas do lado da câmera (S e E) CORTADAS BAIXAS, como o jogo mostra a casa por dentro:
  // a parede inteira tapava a sala. Mesmo desenho do jogo, só a parte de baixo (o.h). Vão da porta do quarto em i = 4.
  const BAIXA = { h: .42 };
  if (comQuarto) {
    // revisão 05/12 (Jose: "aumente um pouco o quarto"): o quarto ganha 1 linha ao sul (j 8..12, era 8..11)
    const QJ = 12;
    C.chao(o.pisoQuarto ?? PISO.madeira, 0, 8, 5, QJ, { y: .02 });   // EP78: quarto de carpete
    for (let j = 8; j <= QJ; j++) C.parede('W', P[0], 0, j);
    if (completa) for (let j = 8; j <= QJ; j++) C.parede('W', 'walls_interior_detailing_01_32', 0, j, { off: .012 });
    // revisão 04/12 (Jose: "quarto muito mal construído" / "melhore a divisa do quarto"): a divisa sala | quarto vira parede interna INTEIRA
    // do jogo (é a parede do fundo do quarto: cabeceira, criado-mudo e guarda-roupa encostam nela), com batente de porta do jogo (_47) em i = 4 e rodapé
    for (let i = 0; i <= 5; i++) C.parede('N', i === 4 ? 'walls_interior_house_01_47' : P[1], i, 8);
    if (completa) for (let i = 0; i <= 5; i++) C.parede('N', 'walls_interior_detailing_01_33', i, 8, { off: .012, de: i === 4 ? SANCA : 0 });
    for (let i = 0; i <= 5; i++) C.parede('N', E[1], i, QJ + 1, BAIXA);           // fundo da casa (lado da câmera)
    for (let j = 8; j <= QJ; j++) C.parede('W', E[0], 6, j, BAIXA);
    // cama de madeira (cabeceira na parede, colchão na altura do jogo), criado-mudo e guarda-roupa do jogo, tapete e quadro
    const PE = C.obj('furniture_bedding_01_26', 2, 9, { d: 1.0, dz: -.03 });
    C.assento('furniture_bedding_01_27', 2, 8, { encosto: 'N', hs: PE.userData.h, d: 1.0, dz: .05 });
    // revisão 04/12, 2ª (Jose: "revisar o quarto para ser igual a um quarto do jogo, tapete e móvel bugado"): a cristaleira (storage_02_33,
    // móvel de sala com vidro) saiu; no lugar, a cômoda do jogo (frente S) encostada na parede; tapete 3×2 inteiro (cantos + bordas) aos pés da cama
    const CRIADO = C.obj('furniture_storage_01_48', 1, 8, { w: .6, d: .55 }); C.obj('furniture_storage_01_13', 5, 8);
    // revisão 05/12 (Jose: "centralize o tapete"): tapete 4×2 centrado na largura do quarto (i 1..4 → centro 2,5, igual ao do piso i 0..5), aos pés da cama
    [[6, 5, 5, 7], [0, 4, 4, 1]].forEach((L, r) => L.forEach((n, k) => C.chao('floors_rugs_01_' + n, 1 + k, 10 + r, 1 + k, 10 + r, { y: .03 })));
    C.parede('W', 'walls_decoration_01_52', 0, 9.5, { off: .015 });
    // revisão 07/12 (Jose: "coloque armas e elementos do jogo para passar a ideia de preparado/militar"): canto de quem se preparou, na parede W
    // do quarto (j 10..12), só com malhas e texturas do jogo: escopeta e escopeta de bomba encostadas na parede, caixote de madeira do jogo
    // (carpentry_02_116) no canto, pistola M9 e faca de caça no tapete, machado de incêndio encostado na parede, mochila militar ALICE e bolsa
    // de viagem no chão, galão e garrafas de água de reserva. { preparado: false } tira
    if (o.preparado ?? true) {
      const enc = (n, t, j, gira) => { const w = PZ.weapon(n, t), g = new THREE.Group(); g.add(w); w.rotation.x = -Math.PI / 2 + .1;   // em pé, topo encostado na parede W
        g.rotation.y = -Math.PI / 2 + gira; g.position.set(-.3, .02, j); C.G.add(g); w.traverse(m => { m.castShadow = true; }); return g; };
      enc('w_shotgun', 'shotgun', 10.15, 0); enc('w_pump', 'pumpaction_shotgun', 10.55, .15);
      C.obj('carpentry_02_116', 0, 12, { w: .8, d: .8 });
      // 10/12 (Jose: "arma dentro do chão, coloque no criado"): a pistola vai deitada em cima do criado-mudo; a faca de caça fica no tapete, assentada
      solto(C, PZ.weapon('w_m9', 'm9_pistol'), 1.05, .87, 7.95, { deita: true, ry: 2.2, sobre: CRIADO });
      solto(C, PZ.weapon('w_knife', 'huntingknife'), 1.2, .045, 10.8, { deita: true, ry: .4 });
      enc('w_axe', 'fireaxe', 9.8, -.15);
      const chao = (n, t, x, z, ry) => { const g = PZ.itemModel(n, t); g.position.set(x, .03, z); g.rotation.y = ry; C.G.add(g); return g; };
      const bolsa = (n, t, x, z, ry, rx = 0, k = 1) => { const me = PZ.propMesh(n, t), g = new THREE.Group(); g.add(me); me.rotation.x = rx; me.scale.setScalar(k); me.updateMatrixWorld(true);   // tamanho do jogo (como a bolsa do lago)
        const bb = new THREE.Box3().setFromObject(me); me.position.y -= bb.min.y; g.position.set(x, .03, z); g.rotation.y = ry; me.castShadow = true; C.G.add(g); return g; };
      bolsa('bag_alice', 'alicepack_green', .45, 11.2, Math.PI / 2 + .3); bolsa('bag_duffel', 'duffelbaggreen', 1.2, 12.2, -.4, -Math.PI / 2);
      bolsa('gascan', 'gascan', 1.0, 11.65, .4, -Math.PI / 2, 1.94); [[.3, 10.9], [.42, 10.98], [.36, 10.78]].forEach(([x, z], k) => chao('waterbottle', 'waterbottle', x + .5, z + .9, k));
    }
  }
  // paredes externas do lado da câmera (cortadas baixas): cozinha ao sul (j = 8) e a leste (i = 10)
  for (let i = comQuarto ? 6 : 0; i <= 9; i++) C.parede('N', E[1], i, 8, BAIXA);
  for (let j = 0; j <= 7; j++) C.parede('W', E[0], 10, j, BAIXA);
  return { C, at: C.at, P, poltrona };
}

// ---------- câmera: põe o personagem numa faixa da tela (sy = fração da altura, 0 = topo) para os modais ficarem acima dele ----------
// regra da revisão: modal nunca cobre o personagem/a animação → personagem na faixa de baixo (sy ≈ .74), modais na faixa de cima.
const UPV = new THREE.Vector3(0, 1, 0).addScaledVector(OLHO, -OLHO.y).normalize();
export function camOn(c, x, z, h, sy = .74, y = 1) { const k = (sy - .5) * h * .86; c.cam(x + UPV.x * k, z + UPV.z * k, h, y + UPV.y * k); }

// ---------- andar de verdade: a animação do jogo é "no lugar" (o jogo move o corpo); aqui o corpo anda junto, sem patinar ----------
// pts = [[x, z], ...]; v = unidades/s (s_walk ≈ 1.35; s_walkslow ≈ .75). Devolve {x, z, ry, fim}
export function rota(pts, t, v) { let d = t * v; for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az);
    if (d <= L) { const k = d / L; return { x: ax + (bx - ax) * k, z: az + (bz - az) * k, ry: Math.atan2(bx - ax, bz - az), fim: false }; } d -= L; }
  const n = pts.length, [ax, az] = pts[n - 2], [bx, bz] = pts[n - 1]; return { x: bx, z: bz, ry: Math.atan2(bx - ax, bz - az), fim: true }; }
export const VEL = { s_walk: 1.35, s_walkslow: .75, z_walk: .55, s_sneak: .55 };   // s_sneak = andar agachado (Bob_WalkLowSneak) tocado a .8

// ---------- LUZ DE INTERIOR (regra 4.5, 23/11): a luz vem de algum lugar ----------
// luzInterior(C, { janelas: [['N', i] | ['W', j]], abajur: [i, j], hora: 'tarde' | 'noite' }) → { set(f) } — chamar set(f) em todo quadro da cena.
// janela = facho de sol no chão (com a cruz do caixilho) + poeira no ar; abajur = poça de luz quente no chão e na parede + luz de verdade no personagem
const gradTex = (fn, w = 256, h = 256) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); fn(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const addMat = (map, op) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
// gradeLuz (revisão 04/12, 2ª): luz de chão como a da B42 — uma malha com um vértice por CANTO de ladrilho; cada canto recebe o nível nivel(a, b)
// (a = de lado, b = para dentro do cômodo, em ladrilhos, a partir de (x0, z0)) em `niv` degraus, e a cor se mistura dentro do ladrilho.
// N = true: b anda em +z (janela na parede N); false: b anda em +x (parede W). meio = true: grade centrada em (x0, z0) (abajur).
function gradeLuz(x0, z0, N, la, lb, nivel, cor, niv, meio = false) { const c = new THREE.Color(cor), na = 2 * la + 1, nb = meio ? 2 * lb + 1 : lb + 1;
  const geo = new THREE.PlaneGeometry(na, nb, na, nb).rotateX(-Math.PI / 2).translate(0, 0, meio ? 0 : nb / 2), P = geo.attributes.position, col = new Float32Array(P.count * 3);
  for (let k = 0; k < P.count; k++) { const a = P.getX(k), b = P.getZ(k), v = Math.ceil(Math.max(0, Math.min(1, nivel(a, b))) * niv) / niv; col.set([c.r * v, c.g * v, c.b * v], k * 3);
    if (!N) P.setXYZ(k, b, 0, a); }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.set(x0, .045, z0); return m; }
export function luzInterior(C, o = {}) {
  const G = C.G, X = i => C.x(i) - G.position.x, Z = j => C.z(j) - G.position.z, noite = o.hora === 'noite', parts = [];
  const sol = gradTex((x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,226,170,1)'); g.addColorStop(.55, 'rgba(255,200,130,.55)'); g.addColorStop(1, 'rgba(255,190,120,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.85)'; x.fillRect(w / 2 - 5, 0, 10, h); x.fillRect(0, h * .42, w, 9);   // cruz do caixilho
    x.fillRect(0, 0, 14, h); x.fillRect(w - 14, 0, 14, h); });
  // noite: o.lua = luar azulado entrando pela janela (EP20); sem o.lua a janela fica escura
  const lua = gradTex((x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(170,200,255,1)'); g.addColorStop(.55, 'rgba(140,175,240,.5)'); g.addColorStop(1, 'rgba(120,160,230,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.85)'; x.fillRect(w / 2 - 5, 0, 10, h); x.fillRect(0, h * .42, w, 9); x.fillRect(0, 0, 14, h); x.fillRect(w - 14, 0, 14, h); });
  // o.facho (EP24 v8): o sol vem de UMA direção só (a·h, b·h por metro de altura) para as duas paredes; a mancha no chão é a projeção do
  // vidro (começa afastada da parede, na largura da janela, com os vidros divididos e borda macia) e a própria janela fica clara.
  const FA = .7, FB = 1.15, H0 = .9, H1 = 1.9, MEIA = .27;
  // o.frestas (EP25 v8): janela TAPADA com tábuas — a luz só passa pelas frestas: riscos no chão, lâminas de luz no ar e cômodo mais escuro
  const frestas = o.frestas && gradTex((x, w, h) => { x.filter = 'blur(4px)'; x.fillStyle = noite ? 'rgba(165,195,255,.95)' : 'rgba(255,214,150,.95)';
    [[26, 16], [104, 11], [176, 20], [232, 8]].forEach(([y, a]) => { x.fillRect(24, y, 96, a); x.fillRect(134, y + 3, 98, a * .8); }); });
  const lamina = o.frestas && gradTex((x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); const c = noite ? '170,200,255' : '255,220,160';
    g.addColorStop(0, `rgba(${c},1)`); g.addColorStop(.5, `rgba(${c},.45)`); g.addColorStop(1, `rgba(${c},0)`); x.filter = 'blur(5px)'; x.fillStyle = g; x.fillRect(14, 0, w - 28, h); });
  // o.progressiva = n (EP25): a janela nº n de o.janelas está sendo tapada AO VIVO — set(f, tabuas) com 0 a 3 (fração = tábua entrando).
  // Alturas medidas no desenho: vidro 0,91–1,85 · 1ª tábua cobre 1,12–1,60 · 2ª sobe até 1,76 · 3ª desce até 0,93 (sobram frestas).
  const ABERTO_H = [[[.9, 1.9]], [[.9, 1.12], [1.60, 1.9]], [[.9, 1.12], [1.76, 1.9]]];
  const parcial = n => gradTex((x, w, h) => { x.filter = 'blur(5px)'; x.fillStyle = noite ? 'rgba(165,195,255,.95)' : 'rgba(255,214,150,.95)';
    ABERTO_H[n].forEach(([a, b]) => { const y0 = (a - H0) / (H1 - H0) * h, y1 = (b - H0) / (H1 - H0) * h;
      for (let y = Math.max(18, y0); y < Math.min(h - 18, y1); y += 2) { const v = 1 - .3 * y / h; x.globalAlpha = v; x.fillRect(22, y, 98, 2); x.fillRect(134, y, 98, 2); } }); x.globalAlpha = 1; });
  const PARCIAL = o.progressiva !== undefined && [0, 1, 2].map(parcial);
  const vidros = o.facho && gradTex((x, w, h) => { x.filter = 'blur(7px)'; for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) {
    x.fillStyle = noite ? `rgba(165,195,255,${.95 - b * .12})` : `rgba(255,214,150,${.95 - b * .12})`; x.fillRect(22 + a * 112, 22 + b * 72, 98, 60); } });
  const brilho = o.facho && gradTex((x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); const c = noite ? '170,200,255' : '255,225,170';
    g.addColorStop(0, `rgba(${c},1)`); g.addColorStop(.5, `rgba(${c},.45)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const prog = [];
  if (o.facho && !(noite && !o.lua)) (o.janelas || []).forEach(([lado, n], nj) => { const viva = o.progressiva === nj;
    const chaoP = (u, h) => lado === 'N' ? [X(n) + (u - .5) * 2 * MEIA + FA * h, .045, Z(0) - .5 + FB * h] : [X(0) - .5 + FA * h, .045, Z(n) + (u - .5) * 2 * MEIA + FB * h];
    const g = new THREE.PlaneGeometry(1, 1), P = g.attributes.position;
    for (let v = 0; v < 4; v++) { const u = P.getX(v) + .5, h = P.getY(v) < 0 ? H1 : H0; P.setXYZ(v, ...chaoP(u, h)); }
    P.needsUpdate = true; const m = new THREE.Mesh(g, addMat(frestas || vidros, .3)); m.userData.op = o.frestas ? (noite ? .3 : .5) : noite ? .17 : .3; G.add(m); parts.push(m);
    if (viva) { prog.push({ m, op: m.userData.op, peso: p => p[3] });
      PARCIAL.forEach((t, k) => { const mk = new THREE.Mesh(g, addMat(t, .3)); mk.userData.op = [.5, .56, .56][k] * (noite ? .6 : 1); G.add(mk); parts.push(mk); prog.push({ m: mk, op: mk.userData.op, peso: p => p[k] }); }); }
    if (o.frestas) [1.06, 1.38, 1.72].forEach((hs, n2) => { const q = new THREE.PlaneGeometry(1, 1), Q = q.attributes.position;
      for (let v = 0; v < 4; v++) { const u = Q.getX(v) + .5, longe = Q.getY(v) < 0; const p = longe ? chaoP(u, hs) : lado === 'N' ? [X(n) + (u - .5) * 2 * MEIA, hs, Z(0) - .42] : [X(0) - .42, hs, Z(n) + (u - .5) * 2 * MEIA]; Q.setXYZ(v, ...p); }
      Q.needsUpdate = true; const lm = new THREE.Mesh(q, addMat(lamina, .1)); lm.userData.op = (noite ? .09 : .15) * (n2 === 1 ? .75 : 1); lm.renderOrder = 3; G.add(lm); parts.push(lm);
      // lâmina no ar: fica mais forte enquanto a altura dela ainda está aberta; some se a tábua tapar
      if (viva) prog.push({ m: lm, op: lm.userData.op, peso: p => p[3] + p.slice(0, 3).reduce((t, v, k) => t + v * (ABERTO_H[k].some(([a, b]) => hs >= a && hs <= b) ? 1.8 : .15), 0) }); });
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(.85, 1.35), addMat(brilho, .2)); gl.userData.op = o.frestas ? (noite ? .04 : .08) : noite ? .09 : .2;
    if (lado === 'N') gl.position.set(X(n), 1.4, Z(0) - .43); else { gl.rotation.y = Math.PI / 2; gl.position.set(X(0) - .43, 1.4, Z(n)); } G.add(gl); parts.push(gl);
    if (viva) prog.push({ m: gl, op: gl.userData.op, peso: p => p[3] + p[0] * 3.4 + p[1] * 2.4 + p[2] * 1.7 });
    const N = 45, dust = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: noite ? '#cfe0ff' : '#ffe8c0', size: .022, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending }));
    dust.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); dust.userData = { N, feixe: (k, f) => { const r1 = U.R(k * 3 + 1), r2 = U.R(k * 7 + 2), r3 = U.R(k * 11 + 5), h = H0 + r2 * (H1 - H0), t = (r3 + f * .0012 * (1 + r1)) % 1;
      const p = chaoP(r1, h); return lado === 'N' ? [p[0] - FA * h * (1 - t), h * (1 - t), Z(0) - .45 + (FB * h + .05) * t] : [X(0) - .45 + (FA * h + .05) * t, h * (1 - t), p[2] - FB * h * (1 - t)]; } }; G.add(dust); parts.push(dust); });
  if (!o.facho) (o.janelas || []).forEach(([lado, n]) => { if (noite && !o.lua) return;
    // revisão 04/12 (Jose: "não fiel / muito simples"): a luz da janela no jogo acende LADRILHOS (blocos com degraus de claridade)
    // revisão 04/12 (2ª, "efeito muito simples"): como a B42 — nível por CANTO de ladrilho, misturado dentro do ladrilho (gradeLuz): o facho
    // sai da janela, abre e vai para o lado do sol da tarde, caindo em degraus; sem os quadrados soltos
    const cor = noite ? '#a9c2f0' : '#ffd9a0', paredeN = lado === 'N';
    const [I1, J1] = o.sala ?? ((o.janelas || []).some(([l]) => l === 'W') ? [9, 7] : [6, 5]);   // cômodo (último ladrilho): a luz não passa das paredes
    const dentro = (a, b) => { const wx = paredeN ? X(n) + a : X(0) - .5 + b, wz = paredeN ? Z(0) - .5 + b : Z(n) + a; return wx >= X(0) - .51 && wx <= X(I1) + .49 && wz >= Z(0) - .51 && wz <= Z(J1) + .49; };   // canto na parede do fundo = 0: a luz não vaza para fora
    const m = gradeLuz(paredeN ? X(n) : X(0) - .5, paredeN ? Z(0) - .5 : Z(n), paredeN, 4, 4, (a, b) => b < 0 || !dentro(a, b) ? 0 : (1 - b / 4.2) * Math.max(0, 1 - Math.abs(a - b * .45) / (.9 + b * .45)), cor, 5);
    m.userData.op = noite ? .42 : .62; G.add(m); parts.push(m);
    // poeira dentro do facho
    const N = 70, pos = new Float32Array(N * 3), dust = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: noite ? '#cfe0ff' : '#ffe8c0', size: .035, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending }));
    dust.geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3)); dust.userData = { lado, n, N }; G.add(dust); parts.push(dust); });
  let lamp = null;
  if (o.abajur) { const [i, j] = o.abajur, q = noite ? 1 : .7;
    const poca = gradTex((x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,196,120,1)'); g.addColorStop(.45, 'rgba(255,170,90,.45)'); g.addColorStop(1, 'rgba(255,150,70,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    // revisão 04/12: a luz do abajur no chão também em ladrilhos (degraus pela distância, raio de 2 ladrilhos), como o jogo
    // revisão 04/12 (2ª): círculo de luz da B42 em volta do abajur — nível por canto de ladrilho (gradeLuz), raio de 3 ladrilhos, sem passar das paredes
    const chao = new THREE.Group(), cl = gradeLuz(X(i), Z(j), true, 3, 3, (a, b) => X(i) + a < X(0) - .5 || Z(j) + b < Z(0) - .5 ? 0 : Math.max(0, 1 - Math.hypot(a, b) / 3.2), '#ffbf78', 5, true);
    cl.userData.base = .75; chao.add(cl); G.add(chao);
    const parede = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.2), addMat(poca, .38 * q)); parede.rotation.y = Math.PI / 2; parede.position.set(X(0) - .48, 1.5, Z(j)); G.add(parede);
    const pl = new THREE.PointLight('#ffb870', 6 * q, 4.5, 1.6); pl.position.set(X(i) + .2, 1.55, Z(j) + .2); G.add(pl); lamp = { chao, parede, pl, q }; }
  const vin = layer('vinheta', 'mix-blend-mode:multiply;');
  return { set(f, tabuas = 3) {
      // quanto do cômodo continua claro: 1 = janela livre, 0 = toda tapada
      const t = Math.max(0, Math.min(3, tabuas)), peso = [0, 1, 2, 3].map(k => Math.max(0, 1 - Math.abs(t - k))), claro = o.progressiva === undefined ? 0 : peso[0] + peso[1] * .55 + peso[2] * .28;
      const mist = (a, b) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), claro).getHexString();
      tileLuz(o.frestas ? (noite ? '#857a74' : mist('#d9c3a6', '#fff8ee')) : noite ? '#9c8f82' : '#f0dfc6');
      vin.style.background = `radial-gradient(ellipse at 45% 55%, rgba(255,255,255,1) 42%, rgba(${noite ? '40,30,30' : '120,95,75'},1) 100%)`; vin.style.opacity = noite ? .95 : o.frestas ? .8 - .35 * claro : .55;
      parts.forEach(p => { if (!p.isPoints) { p.material.opacity = p.userData.op ? p.userData.op * (1 + .08 * Math.sin(f * .02)) : .42 + .06 * Math.sin(f * .02); return; }
        if (p.userData.feixe) { const a = p.geometry.attributes.position; for (let k = 0; k < p.userData.N; k++) a.setXYZ(k, ...p.userData.feixe(k, f)); a.needsUpdate = true; return; }
        const { lado, n, N } = p.userData, a = p.geometry.attributes.position;
        for (let k = 0; k < N; k++) { const r1 = U.R(k * 3 + 1), r2 = U.R(k * 7 + 2), r3 = U.R(k * 11 + 5), t = f * .004 + r3;
          const along = (r1 * 2.2), across = (r2 - .5) * .8 + Math.sin(t * 6 + k) * .05, y = .2 + ((r3 * 2.1 + f * .0025 * (1 + r1)) % 2.1);
          if (lado === 'N') a.setXYZ(k, X(n) + across + along * .35, y, Z(0) - .4 + along); else a.setXYZ(k, X(0) - .4 + along, y, Z(n) + across + along * .35); }
        a.needsUpdate = true; });
      prog.forEach(q => { q.m.material.opacity = q.op * q.peso(peso) * (1 + .08 * Math.sin(f * .02)); });
      if (lamp) { const fl = 1 + .025 * Math.sin(f * .7) * Math.sin(f * .31); lamp.pl.intensity = 6 * lamp.q * fl; lamp.chao.children.forEach(m => { m.material.opacity = m.userData.base * lamp.q * fl; }); } },
    off() { if (vin) vin.style.opacity = 0; },
    // liga/desliga tudo desta luz (duas luzes no mesmo cômodo: noite com abajur e manhã com sol — EP20)
    mostrar(on) { parts.forEach(p => { p.visible = on; }); if (lamp) [lamp.chao, lamp.parede, lamp.pl].forEach(m => { m.visible = on; }); } };
}

const sombraMat = new THREE.MeshBasicMaterial({ color: '#1f1608', transparent: true, opacity: .42, depthWrite: false });
// ---------- clima ----------
// neve caindo: flocos (pontos) numa caixa em volta do ponto (x, z)
const NF = 700, snowGeo = new THREE.BufferGeometry(), snowPos = new Float32Array(NF * 3); snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
const SNOW = prop(new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: '#ffffff', size: 7, sizeAttenuation: false, transparent: true, opacity: .9, depthWrite: false }))); SNOW.frustumCulled = false;
// revisão 04/12 (Jose: "não fiel / muito simples"): como a neve do jogo — floco macio (não quadrado), caindo em diagonal com o vento,
// que vem em rajadas (o ângulo muda devagar), cada floco balançando no seu ritmo
const rajada = f => .5 + .3 * Math.sin(f * .011) + .2 * Math.sin(f * .027 + 1.3);
export function neve(x, z, f, k = 1) { SNOW.visible = k > .02; SNOW.material.opacity = .9 * k; if (!SNOW.material.map) { SNOW.material.map = soft(); SNOW.material.size = 8; SNOW.material.needsUpdate = true; }
  const v = rajada(f);
  for (let i = 0; i < NF; i++) { const fall = (f * (.035 + R(i + 77) * .03) + R(i + 9) * 8) % 8, y = 8 - fall, sw = Math.sin(f * (.04 + R(i + 3) * .03) + i) * .28, vento = fall * (.12 + .3 * v);
    snowPos.set([x + (R(i) - .5) * 22 + sw - vento, y, z + (R(i + 500) - .5) * 22 + sw * .6 - vento * .45], i * 3); }
  snowGeo.attributes.position.needsUpdate = true; }
// NEVE v2 (EP28, 29/11): flocos redondos e macios em duas camadas (fundo: miúdos e lentos; frente: maiores e rápidos), com vento de lado e balanço; não mexe na neve() dos vídeos antigos.
let SOFT = null;
function soft() { if (SOFT) return SOFT; const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  SOFT = new THREE.CanvasTexture(cv); SOFT.colorSpace = THREE.SRGBColorSpace; return SOFT; }
const CAMS = [{ n: 520, size: 9, op: .7, vel: .022, seed: 300 }, { n: 150, size: 20, op: .95, vel: .05, seed: 900 }].map(c => {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(c.n * 3); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = prop(new THREE.Points(geo, new THREE.PointsMaterial({ map: soft(), color: '#ffffff', size: c.size, sizeAttenuation: false, transparent: true, opacity: c.op, depthWrite: false }))); pts.frustumCulled = false;
  return Object.assign(c, { geo, pos, pts }); });
// revisão 04/12 (2ª, "não fiel a neve no chão / muito simples"): os flocos também CHEGAM ao chão — pontinhos brancos assentam onde cada floco
// cai, ficam um tempo e somem no branco (a neve do jogo vai cobrindo o piso em pontos, não fica só no ar). Ciclo de 120 quadros (loop sem salto).
const NCH = 700, chGeo = new THREE.BufferGeometry(), chPos = new Float32Array(NCH * 3); chGeo.setAttribute('position', new THREE.BufferAttribute(chPos, 3));
const CHAO_NEVE = prop(new THREE.Points(chGeo, new THREE.PointsMaterial({ color: '#f4f8ff', size: 6, sizeAttenuation: false, transparent: true, opacity: .85, depthWrite: false }))); CHAO_NEVE.frustumCulled = false;
export function nevada(x, z, f, k = 1) { CHAO_NEVE.visible = k > .02; CHAO_NEVE.material.opacity = .85 * k; if (!CHAO_NEVE.material.map) { CHAO_NEVE.material.map = soft(); CHAO_NEVE.material.needsUpdate = true; }
  for (let i = 0; i < NCH; i++) { const a = ((f + R(i + 4100) * 120) % 120) / 120, vivo = a < .75, s = Math.floor((f + R(i + 4100) * 120) / 120) * 31 + i;
    chPos.set([x + (R(s + 4200) - .5) * 18, vivo ? .035 : -5, z + (R(s + 4300) - .5) * 18], i * 3); }
  chGeo.attributes.position.needsUpdate = true;
  CAMS.forEach(c => { c.pts.visible = k > .02; c.pts.material.opacity = c.op * k;
    const v = rajada(f + c.seed);   // revisão 04/12: vento em rajadas (diagonal muda devagar), balanço próprio de cada floco
    for (let i = 0; i < c.n; i++) { const fall = (f * (c.vel + R(i + c.seed) * c.vel * .8) + R(i + c.seed + 9) * 8) % 8, y = 8 - fall, sw = Math.sin(f * (.025 + R(i + c.seed + 4) * .03) + i * 1.7) * .32, vento = fall * (.12 + .32 * v);
      c.pos.set([x + (R(i + c.seed + 1) - .5) * 22 + sw - vento, y, z + (R(i + c.seed + 500) - .5) * 22 + sw * .6 - vento * .45], i * 3); }
    c.geo.attributes.position.needsUpdate = true; }); }
// NEVE NO CHÃO v3 (EP28, 29/11): placas irregulares de neve, com a terra/grama aparecendo por baixo (referência: neve do jogo em manchas). Textura de ruído, 5 variações.
let PLACAS = null;
function placas() { if (PLACAS) return PLACAS; const N = 160, h = (x, y, sd) => { const v = Math.sin(x * 127.1 + y * 311.7 + sd * 74.7) * 43758.5453; return v - Math.floor(v); };
  const vn = (x, y, sd) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), w = yf * yf * (3 - 2 * yf);
    return (h(xi, yi, sd) * (1 - u) + h(xi + 1, yi, sd) * u) * (1 - w) + (h(xi, yi + 1, sd) * (1 - u) + h(xi + 1, yi + 1, sd) * u) * w; };
  PLACAS = [0, 1, 2, 3, 4].map(sd => { const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), im = g.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (x / N - .5) * 2, dy = (y / N - .5) * 2, d = Math.hypot(dx, dy);
      const n = vn(x / 22, y / 22, sd) * .55 + vn(x / 9, y / 9, sd + 7) * .3 + vn(x / 3.5, y / 3.5, sd + 13) * .15, v = (1 - d * 1.05) + (n - .5) * 1.0;
      const t = Math.min(1, Math.max(0, (v - .08) / .2)), a = t * t * (3 - 2 * t), tex = (vn(x / 2.2, y / 2.2, sd + 21) - .5) * 26, o = (y * N + x) * 4;
      im.data[o] = 238 + tex * .6; im.data[o + 1] = 244 + tex * .6; im.data[o + 2] = 252 + tex * .3; im.data[o + 3] = a * 255; }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; });
  return PLACAS; }
// lista = [i, j, largura, profundidade, opacidade] em tiles
// revisão 04/12 (Jose: "melhore o posicionamento/direcionamento e ordem"): cada placa segue a grade dos ladrilhos (largura no eixo i,
// profundidade no eixo j, como a neve do jogo assenta por ladrilho; só um desvio pequeno), e a ordem de desenho vai do fundo para a frente
// (i + j), então a placa da frente sempre fica por cima da de trás.
export function manchasNeve(C, lista, o = {}) { const G = new THREE.Group(), T = placas();
  lista.map((p, n) => [p, n]).sort((a, b) => (a[0][0] + a[0][1]) - (b[0][0] + b[0][1])).forEach(([[i, j, w, d, op], n], ordem) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: T[n % T.length], transparent: true, opacity: op ?? .95, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = (R(n + 31) - .5) * .24; m.scale.set(w, d, 1); m.position.set(i, (o.y ?? .03) + ordem * .0008, j); m.renderOrder = -10 + ordem; G.add(m); }); C.G.add(G); return G; }
// poças de chuva no chão (como no jogo: manchas escuras e brilhantes) com pingos fazendo anéis
// revisão 04/12 (Jose: "não fiel / muito simples"): poça do jogo (B42) = água rasa de contorno irregular, escura e com o reflexo claro do céu,
// e cada pingo abre um anel duplo pequeno e rápido em ponto aleatório da poça (muitos pingos ao mesmo tempo)
let POCA_T = null;
function pocaTex() { if (POCA_T) return POCA_T; const N = 128, h = (x, y, sd) => { const v = Math.sin(x * 127.1 + y * 311.7 + sd * 74.7) * 43758.5453; return v - Math.floor(v); };
  const vn = (x, y, sd) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), w = yf * yf * (3 - 2 * yf);
    return (h(xi, yi, sd) * (1 - u) + h(xi + 1, yi, sd) * u) * (1 - w) + (h(xi, yi + 1, sd) * (1 - u) + h(xi + 1, yi + 1, sd) * u) * w; };
  POCA_T = [0, 1, 2].map(sd => { const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), im = g.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const d = Math.hypot((x / N - .5) * 2, (y / N - .5) * 2), n = vn(x / 18, y / 18, sd) * .7 + vn(x / 6, y / 6, sd + 5) * .3;
      const a = Math.min(1, Math.max(0, ((1 - d) + (n - .5) * .9 - .12) / .1)), ceu = Math.max(0, 1 - Math.abs(y / N - .35 - (x / N) * .2) * 4) * .5, o = (y * N + x) * 4;
      im.data[o] = 44 + 120 * ceu; im.data[o + 1] = 58 + 128 * ceu; im.data[o + 2] = 72 + 136 * ceu; im.data[o + 3] = a * (170 + 40 * ceu); }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; }); return POCA_T; }
const POCAS = prop(new THREE.Group()), rings = [];
export function pocas(C, lista) { lista.forEach(([i, j, w, d], n) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: pocaTex()[n % 3], transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.scale.set(w, d, 1); m.position.set(C.x(i), .04, C.z(j)); POCAS.add(m);
  for (let r = 0; r < 7; r++) { const g = new THREE.Group(); [[.9, 1, .75], [.5, .58, .45]].forEach(([a, b, op]) => { const q = new THREE.Mesh(new THREE.RingGeometry(a, b, 20), new THREE.MeshBasicMaterial({ color: '#dbe8f3', transparent: true, opacity: 0, depthWrite: false })); q.rotation.x = -Math.PI / 2; q.userData.op = op; g.add(q); });
    g.userData = { x: C.x(i), z: C.z(j), w, d, s: n * 13 + r }; POCAS.add(g); rings.push(g); } }); }
export function chuvaChao(f, k = 1) { POCAS.visible = true;   // k: força da chuva (0 = parou: poças ficam, sem anéis)
  rings.forEach(g => { const u = g.userData, per = 14 + R(u.s + 5) * 10, ciclo = Math.floor((f + R(u.s) * per) / per), a = ((f + R(u.s) * per) % per) / per, sd = u.s + ciclo * 17;
  g.position.set(u.x + (R(sd + 1) - .5) * u.w * 1.2, .045, u.z + (R(sd + 2) - .5) * u.d * 1.2); g.scale.setScalar(.04 + a * .2); g.children.forEach(q => { q.material.opacity = q.userData.op * (1 - a) * (1 - a) * k; }); }); }

// ---------- camadas de tela (por cima do 3D, por baixo dos textos) ----------
// 'gelo': bordas congeladas; 'sol': brilho forte e quente de verão; 'chuva': tela mais fria e escura
const LAYER = {}; function layer(k, css) { if (LAYER[k]) return LAYER[k]; const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0;' + css;
  const gl = document.getElementById('gl'); gl.parentNode.insertBefore(d, gl.nextSibling); return LAYER[k] = d; }
// ---------- CALOR (EP18 v3): ar tremendo (miragem), cor queimada, sol estourando com raios, borda quente que pulsa ----------
// calor(f, k): k 0..1.4 (1 = sol forte; >1 = insolação/hipertermia). pulse 0..1 = batida do coração na borda vermelha.
// revisão 04/12 (Jose: "não está fidedigno ao jogo"): o jogo NÃO desenha miragem, raios de sol nem borda vermelha no calor — o calor aparece
// no moodle e na luz forte do dia de verão. Ficou só a luz: dia claro, quente e saturado (sobe com k), sem distorcer a imagem.
// pulse (insolação) escurece de leve a imagem na batida, como a tela pesada do jogo com o moodle alto; tilt (tontura do EP18) mantido.
// revisão 04/12 (2ª, "nada acontecendo / não fiel / muito simples"): além da luz, o calor agora mostra o que o jogo mostra — a luz quente do sol
// de verão nos ladrilhos (tileLuz, mais amarela com k) e, com o.moodle, o moodle do jogo (Status_TemperatureHot) no canto da tela, com o
// fundo do nível (Calor Desconfortável → Hipertermia, cores do jogo) que pula quando o nível muda, como no HUD. A prévia junta a animação
// original de enxugar o suor (s_wipe, como no EP18).
const NIV_CALOR = ['#c9a1a1', '#c96a6a', '#b8323e', '#8e0f1f'];
let MOODLE_K = -1, MOODLE_F = 0;
function moodleCalor(f, k, on) { const L = layer('calorM', 'right:36px;top:330px;left:auto;bottom:auto;width:112px;height:112px;');
  if (!L.firstChild) { L.parentNode.appendChild(L); L.style.zIndex = 5; }   // HUD: por cima das camadas de cor do clima
  if (!L.firstChild) L.innerHTML = '<i style="position:absolute;inset:0;background:#c9a1a1;-webkit-mask:url(./assets/moodles/_Moodles_BGsolid.png) center/100% 100%;mask:url(./assets/moodles/_Moodles_BGsolid.png) center/100% 100%"></i>'
    + '<img src="./assets/moodles/_Moodles_BGoutline.png" style="position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated">'
    + '<img src="./assets/moodles/Status_TemperatureHot.png" style="position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated">';
  if (!on) { L.style.opacity = 0; return; }
  const n = Math.max(0, Math.min(3, Math.floor((k - .5) / .25)));   // k 0,5–1,5 → 4 níveis
  if (n !== MOODLE_K) { MOODLE_K = n; MOODLE_F = f; } const a = f - MOODLE_F, pulo = a >= 0 && a < 12 ? 1 + .25 * Math.exp(-a / 3) * Math.cos(a * .9) : 1;
  L.firstChild.style.background = NIV_CALOR[n]; L.style.transform = `scale(${pulo.toFixed(3)})`; L.style.opacity = 1; }
export function calor(f, k = 1, pulse = 0, tilt = 0, o = {}) { const gl = document.getElementById('gl');
  gl.style.transform = tilt ? `scale(${1 + .05 * Math.abs(tilt) + .02}) rotate(${(tilt * Math.sin(f * .045)).toFixed(3)}deg)` : '';
  gl.style.filter = `saturate(${(1.1 + .12 * k).toFixed(3)}) sepia(${(.06 + .08 * k).toFixed(3)}) brightness(${(1.04 + .05 * k - .08 * pulse).toFixed(3)}) contrast(1.04)`;
  const L = layer('calor', ''); L.style.background = 'linear-gradient(180deg, rgba(255,226,160,.55) 0%, rgba(255,214,140,.25) 45%, rgba(255,200,120,.12) 100%)';
  L.style.mixBlendMode = 'soft-light'; L.style.opacity = Math.min(1, .5 + .35 * k);
  tileLuz(new THREE.Color('#ffffff').lerp(new THREE.Color('#ffe2b0'), Math.min(1, .55 * k)));   // sol de verão nos ladrilhos (EP18 usa #fff1d6 com k = 1)
  moodleCalor(f, k, !!o.moodle);
  const V = layer('calorV', ''); V.style.opacity = 0; }
export function calorOff() { { const gl = document.getElementById('gl'); if (gl) { gl.style.filter = ''; gl.style.transform = ''; } } ['calor', 'calorV', 'calorM'].forEach(n => { if (LAYER[n]) LAYER[n].style.opacity = 0; }); MOODLE_K = -1; }   // a luz dos ladrilhos volta no show() de cada cena
// clarão de corte/raio (k 0..1). Revisão 04/12 (Jose: "não fiel / muito simples"): como o relâmpago do jogo, a luz CLAREIA a cena (modo screen,
// branco-azulado, mais forte no alto) em vez de cobrir com um lençol branco; k = 1 ainda estoura em branco no corte.
// raio(f, f0): curva do relâmpago do jogo — dois/três piscos rápidos que decaem (para usar em k)
export function clarao(k, cor = '#fff') { const L = layer('clarao', ''); k = Math.max(0, Math.min(1, k)); const luz = cor === '#fff';   // cor própria (ex.: vermelho do EP17) = tinta chapada, como antes
  L.style.background = luz ? 'linear-gradient(180deg, #f4f7ff 0%, #eef3ff 35%, rgba(214,226,255,.8) 100%)' : cor; L.style.mixBlendMode = luz && k < .95 ? 'screen' : 'normal'; L.style.opacity = k; }
export function raio(f, f0 = 0) { const a = f - f0; if (a < 0 || a > 30) return 0; const pis = [[0, 1], [4, .55], [9, .85], [15, .3]];
  return Math.max(0, ...pis.map(([t, v]) => a >= t ? v * Math.exp(-(a - t) / 2.2) : 0)) * .9; }
// revisão 04/12 (Jose: "não fiel / muito simples"): o jogo não pinta borda de gelo nem sol na tela — cada clima é a COR DA LUZ do mundo
// (gradação por cima da imagem, sem tapar o centro) mais o que o jogo mostra de verdade: a neblina cinza-leitosa que engole o fundo,
// a chuva escurecendo e esfriando tudo, a neve clareando e esfriando, o gelo (frio intenso) azulando e tirando a cor.
const CLIMA = {
  sol: { b: 'linear-gradient(180deg, rgba(255,232,170,.5), rgba(255,214,150,.2))', m: 'soft-light' },
  chuva: { b: 'linear-gradient(180deg, rgba(36,48,66,.55), rgba(28,38,52,.35))', m: 'multiply', f: 'saturate(.8) brightness(.95)' },
  neblina: { b: 'linear-gradient(180deg, rgba(196,202,204,.92) 0%, rgba(192,198,200,.72) 30%, rgba(186,192,194,.42) 62%, rgba(180,186,188,.3) 100%)', m: 'normal', f: 'saturate(.75) contrast(.9)' },
  neve: { b: 'linear-gradient(180deg, rgba(222,232,248,.55) 0%, rgba(214,226,246,.25) 60%, rgba(214,226,246,.15) 100%)', m: 'screen', f: 'saturate(.85)' },
  gelo: { b: 'linear-gradient(180deg, rgba(150,180,230,.6), rgba(170,195,235,.45))', m: 'soft-light', f: 'saturate(.6) brightness(1.03) hue-rotate(-6deg)' } };
// ---------- NEBLINA do jogo (09/12, regra 14): texturas originais media/textures/weather (fognew/fog_0..3 + fogcircle_tex) ----------
// O jogo desenha a névoa por cima do mundo: nuvens que se repetem e andam com o vento, e um círculo limpo em volta do personagem (fogcircle_tex).
// neblina(f, k, o): k 0..1 (densidade); o.at = [x, y, z] do personagem (o círculo segue ele na tela); o.raio = raio do círculo em px (1080 de largura);
// o.cor = cor da névoa (noite: mais escura); o.vento = [vx, vy] px por quadro. neblina(f, 0) desliga.
const NEB_IMG = await Promise.all(['fog_0', 'fog_2', 'fogcircle_tex'].map(n => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = './assets/weather/' + n + '.png'; })));
let NEB = null; const _nv = new THREE.Vector3();
{ const im = NEB_IMG[2]; if (im) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), p = d.data; let mx = 1;
  for (let i = 3; i < p.length; i += 4) mx = Math.max(mx, p[i]); for (let i = 3; i < p.length; i += 4) p[i] = Math.min(255, p[i] * 255 / mx); g.putImageData(d, 0, 0); NEB_IMG[2] = c; } }   // borda do fogcircle_tex vai a alfa 220: normaliza para 255 (sem linha na borda do quadrado)
export function neblina(f, k = 1, o = {}) {
  if (!NEB) { const d = layer('neblina3', ''), c = document.createElement('canvas'); c.width = W; c.height = H; c.style.cssText = 'width:100%;height:100%;display:block'; d.appendChild(c);
    const t = document.createElement('canvas'); t.width = W; t.height = H; NEB = { d, c, x: c.getContext('2d'), t, tx: t.getContext('2d') }; }
  NEB.d.style.opacity = k > .01 ? 1 : 0; if (k <= .01) return;
  const { x, tx, t } = NEB, [n0, n1, circ] = NEB_IMG, [vx, vy] = o.vento || [1.1, .35];
  tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, W, H);
  const cam0 = (img, esc, ox, oy, a) => { if (!img) return; const pt = tx.createPattern(img, 'repeat'); pt.setTransform(new DOMMatrix().translate(ox, oy).scale(esc)); tx.globalAlpha = a; tx.fillStyle = pt; tx.fillRect(0, 0, W, H); };   // padrão repetido: sem emenda entre os ladrilhos da textura
  cam0(n0, 3.2, f * vx, f * vy, 1); cam0(n1, 4.6, -f * vx * .55 + 300, f * vy * .7 + 140, .85);   // duas camadas em velocidades diferentes (paralaxe)
  tx.globalAlpha = 1; tx.globalCompositeOperation = 'source-in'; tx.fillStyle = o.cor || '#cfd3d6'; tx.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  x.globalAlpha = .55 * k; x.fillStyle = o.cor || '#cfd3d6'; x.fillRect(0, 0, W, H);   // véu por baixo das nuvens
  x.globalAlpha = .9 * k; x.drawImage(t, 0, 0);
  if (circ) {   // abre a visão em volta do personagem: o miolo transparente do fogcircle_tex apaga a névoa
    let cx = W / 2, cy = H * .55; if (o.at) { _nv.set(...o.at).project(cam); cx = (_nv.x + 1) / 2 * W; cy = (1 - _nv.y) / 2 * H; }
    const r = o.raio || 330, m = NEB.m || (NEB.m = document.createElement('canvas')); m.width = W; m.height = H; const mx = m.getContext('2d');
    const ix = Math.round(cx - r), iy = Math.round(cy - r * .62), iw = Math.round(2 * r), ih = Math.round(2 * r * .62);
    mx.fillStyle = '#fff'; mx.fillRect(0, 0, W, H); mx.clearRect(ix + 2, iy + 2, iw - 4, ih - 4); mx.drawImage(circ, ix, iy, iw, ih);   // achatado como o chão isométrico
    x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(m, 0, 0); x.globalCompositeOperation = 'source-over'; }
}
export function clima(kind, k = 1) {
  if (kind !== 'calor') calorOff();
  Object.keys(CLIMA).forEach(n => { const c = CLIMA[n], L = layer(n, ''); L.style.background = c.b; L.style.mixBlendMode = c.m; L.style.opacity = n === kind ? k : 0; });
  const c = CLIMA[kind], gl = document.getElementById('gl'); if (kind !== 'calor' && gl) gl.style.filter = c && c.f && k > .05 ? c.f : ''; }

// ---------- SOBRADO visto de fora (EP17): dois andares, janelas no térreo e no andar de cima, telhado, jardim ----------
// fachada = paredes N da linha j = 0 (térreo y = 0, andar de cima y = WALL_H); casa ocupa j < 0. Janelas em i = jan (térreo) e i = janCima.
export function sobrado(x0, z0, o = {}) {
  const C = cena(x0, z0), P = PAR[o.parede || 'siding'], jan = o.jan ?? [-2, 2], cima = o.janCima ?? [0, 3];
  C.chao(PISO.grama, -14, -12, 14, 12, { seed: 4 }); C.chao(PISO.calcada, -1, 1, -1, 6, { y: .025 });
  for (let i = -4; i <= 4; i++) { const w = jan.includes(i), wc = cima.includes(i);
    C.parede('N', P[w ? 4 : 1], i, 0); C.parede('N', P[wc ? 4 : 1], i, 0, { y: WALL_H });
    if (w) vidro(C, i, 0, 'N', 0, i === jan[0] ? o.luz : null); if (wc) vidro(C, i, 0, 'N', WALL_H, o.luzCima); }
  for (let j = -6; j <= -1; j++) { C.parede('W', P[0], 5, j); C.parede('W', P[j === -3 ? 3 : 0], 5, j, { y: WALL_H }); if (j === -3) vidro(C, 5, j, 'W', WALL_H); }
  C.parede('N', P[2], 5, 0); C.parede('N', P[2], 5, 0, { y: WALL_H });
  // casa FECHADA (revisão 22/11): paredes de trás (N em j = -6) e do lado oeste (W em i = -4) nos dois andares, piso do térreo e do 2º andar
  for (let i = -4; i <= 4; i++) { C.parede('N', P[1], i, -6); C.parede('N', P[1], i, -6, { y: WALL_H }); }
  for (let j = -6; j <= -1; j++) { C.parede('W', P[0], -4, j); C.parede('W', P[0], -4, j, { y: WALL_H }); }
  C.parede('N', P[2], -4, -6); C.parede('N', P[2], -4, -6, { y: WALL_H });
  C.chao(PISO.madeira, -4, -6, 4, -1, { y: .02 }); C.chao(PISO.madeira, -4, -6, 4, -1, { y: WALL_H + .02 });
  C.chao(PISO.telhado, -4, -6, 4, -1, { y: WALL_H * 2 + .02, tint: o.tetoTint || '#8a7464' });
  C.obj('fixtures_doors_01_1', -1, 0, { w: .9, d: .2, dz: -.4, h: 2.2 });
  [[-6, 2], [7, 3], [-9, -4], [9, -6]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k));
  [[-3, 1], [1, 1], [4, 1]].forEach(([i, j], k) => C.obj('f_bushes_1_' + [100, 103, 105][k], i, j, { w: .5, d: .5 }));
  for (let i = -8; i <= 8; i++) if (i !== -1) C.parede('N', 'fencing_01_5', i, 7);
  return { C, at: C.at };
}
// cone de luz saindo da janela para fora, no chão (como no jogo: a luz do cômodo se espalha em cone pela janela)
const coneTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 0, 4, 64, 0, 128);
  gr.addColorStop(0, 'rgba(255,214,140,1)'); gr.addColorStop(.55, 'rgba(255,190,110,.45)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
// revisão 04/12 (Jose: "no jogo a luz é atualizada em blocos, replique"): a luz do jogo é por LADRILHO — cada ladrilho dentro do facho
// recebe um nível de claridade (degraus, borda dura), que cai com a distância e para os lados. Devolve um grupo (.visible liga/desliga).
// revisão 04/12 (2ª, "não fiel / muito simples"): a luz da B42 é por ladrilho, mas cada CANTO de ladrilho tem o seu nível e o jogo mistura os
// quatro cantos dentro do ladrilho — degraus na distância, sem borda dura nem quadrado chapado. Uma malha com um vértice por canto de
// ladrilho (nível em degraus, cor da luz) e mistura aditiva; a luz cai com a distância e para os lados, e um brilho fraco fica na janela.
// Devolve um grupo (.visible liga/desliga; .material = o material do facho, como antes).
// revisão 09/12 (Jose: "não está fiel ao jogo"): sem os 6 degraus de cor; como a luz do jogo, o valor fica em cada canto de ladrilho e se mistura entre eles
export function coneLuz(C, i, j, o = {}) { const L = o.len || 4.5, W0 = .9, W1 = o.wide || 4.2, g = new THREE.Group();
  const x0 = C.x(i) - C.G.position.x, z0 = C.z(j) - C.G.position.z, cor = new THREE.Color(o.cor || '#ffcf8a');
  const nx = 2 * Math.ceil(W1 / 2) + 3, nz = Math.ceil(L) + 3, geo = new THREE.PlaneGeometry(nx, nz, nx * 4, nz * 4).rotateX(-Math.PI / 2).translate(0, 0, nz / 2 - .5);
  const P = geo.attributes.position, col = new Float32Array(P.count * 3);
  for (let k = 0; k < P.count; k++) { const a = P.getX(k), b = P.getZ(k), w = W0 + (W1 - W0) * Math.min(1, Math.max(0, b) / L);
    const borda = Math.min(1, Math.max(0, (w / 2 + .6 - Math.abs(a)) / 1.1)) * Math.min(1, Math.max(0, (b + .5) / .8));   // borda macia (sem degrau de ladrilho)
    let v = borda * borda * (3 - 2 * borda) * (1 - Math.max(0, b) / (L + 1.2)) * (1 - .55 * Math.abs(a) / (w / 2 + .5));
    v = Math.max(0, v); col.set([cor.r * v, cor.g * v, cor.b * v], k * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.position.set(x0, .05, z0); g.add(m); g.material = m.material;
  const brilho = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .9), new THREE.MeshBasicMaterial({ map: coneTex, transparent: true, opacity: .35, blending: THREE.AdditiveBlending, depthWrite: false }));
  brilho.rotation.x = -Math.PI / 2; brilho.position.set(x0, .055, z0 - .1); g.add(brilho);
  C.G.add(g); return g; }

// ---------- mata viva (05/12, pedido do Jose no EP36: mais fiel ao jogo, real e viva; virou herança da floresta) ----------
// chão com folhas e capim, touceiras de samambaia e flores, tocos, árvores no fundo, vento, passarinho (se Item_Bird estiver em EP.itens),
// luz filtrada pela copa (sol de dia, fachos frios à noite) e luar na clareira. o.corredor(i, j) = false onde nada alto pode nascer.
function mataViva(C, o) {
  const A = (i, j) => C.at(i, j), R = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
  S.g.traverse(m => { m.renderOrder = 2; });   // o personagem desenha depois das manchas de luz
  const VENTO = [];
  const planta = (n, i, j, esc = 1, vento = 0) => { const m = C.placa(n, i, j); m.scale.set(esc * (R(i * 7 + j) < .5 ? -1 : 1), esc, 1); if (vento) VENTO.push({ m, q: m.quaternion.clone(), a: vento, f: R(i + j * 3) * 6 }); return m; };
  // corredor da ação livre: nada entre a câmera e a fila do meio (diagonal |i + j| < 1,6 com |i - j| < 4)
  const livre = o.corredor || ((i, j) => !(i + j > -1.7 && i + j < 3.1 && Math.abs(i - j) < 4.6) && Math.hypot(i, j) > 1.9);
  // chão da mata: folhas caídas e capim ralo espalhados (rente ao chão)
  for (let k = 0; k < 150; k++) { const i = (R(k) - .5) * 16, j = (R(k + 200) - .5) * 16; if (Math.hypot(i, j) < 1.1) continue;
    const folha = k % 3 === 0; planta(folha ? 'd_floorleaves_1_' + [0, 1, 2, 4, 5, 6, 8, 9][k % 8] : 'd_generic_1_' + [5, 6, 7, 44, 45, 46][k % 6], i, j, folha ? .7 + R(k + 5) * .3 : .8 + R(k + 5) * .4); }
  // samambaias, mato florido e capim alto em touceiras na borda da clareira (balançam com o vento)
  const VERDE = ['d_generic_1_48', 'd_generic_1_49', 'd_generic_1_50', 'd_generic_1_51', 'd_generic_1_80', 'd_generic_1_81', 'd_generic_1_82', 'd_generic_1_86', 'd_generic_1_87', 'd_plants_1_48', 'd_plants_1_49', 'd_plants_1_52', 'd_plants_1_53', 'e_newgrass_1_40', 'e_newgrass_1_64', 'e_newgrass_1_16'];
  for (let k = 0; k < 120; k++) { const a = R(k + 300) * Math.PI * 2, r = 2.2 + R(k + 400) * 4.6, i = Math.cos(a) * r, j = Math.sin(a) * r; if (!livre(i, j)) continue;
    planta(VERDE[k % VERDE.length], i, j, .75 + R(k + 500) * .4, .02 + R(k + 600) * .025); }
  for (let k = 0; k < 26; k++) { const i = (R(k + 700) - .5) * 13, j = (R(k + 800) - .5) * 13; if (livre(i, j)) planta('d_plants_1_' + [24, 25, 36, 37, 60, 61, 4][k % 7], i, j, .9, .015); }
  // tocos, tronco caído, galhos e pedras
  [['d_generic_1_31', -2.9, -1.2], ['d_generic_1_9', 2.6, 1.4], ['d_generic_1_10', -3.6, 3.1], ['d_generic_1_11', 1.4, 2.7], ['d_generic_1_12', -1.2, -3], ['d_generic_1_22', 3.4, -3.2], ['d_generic_1_24', -4.2, -3.6], ['d_generic_1_52', 3.1, .4], ['d_generic_1_53', -.9, 3.3]].forEach(([n, i, j]) => planta(n, i, j));
  // arbustos e árvores fechando o fundo (atrás da fila: nunca tapam o personagem nem a armadilha)
  [['vegetation_foliage_01_8', -4.3, -1.4], ['vegetation_foliage_01_10', -1.5, -4.4], ['vegetation_foliage_01_9', 1.8, -5], ['vegetation_foliage_01_11', -3.4, -2.9], ['f_bushes_1_108', -5, 1.6], ['f_bushes_1_113', 3.6, -4.4], ['f_bushes_1_117', -6, -3]].forEach(([n, i, j], k) => planta(n, i, j, .9 + R(k) * .2, .012));
  [['americanlinden', -5.4, -4.2, 15], ['riverbirch', -2.6, -6.4, 15], ['americanlinden', -7, -.6, 14], ['riverbirch', 1.2, -7, 15]].forEach(([n, i, j, v]) => { planta(`e_${n}_1_3`, i, j); const m = C.placa(`e_${n}_1_${v}`, i, j, { fz: .55 }); VENTO.push({ m, q: m.quaternion.clone(), a: .012, f: i }); });
  const EIXO = new THREE.Vector3(0, 0, 1);
  const vento = f => VENTO.forEach(v => v.m.quaternion.copy(v.q).multiply(new THREE.Quaternion().setFromAxisAngle(EIXO, v.a * (Math.sin(f / 17 + v.f) * .7 + Math.sin(f / 7.3 + v.f * 2) * .3))));
  // passarinho ciscando no fundo: pula de leve e muda de lado
  const passaro = (window.EP.itens || []).includes('Item_Bird') ? iconeChao('Item_Bird', .3) : null;
  // luar na clareira: mancha de luz suave no chão (dá contraste à noite sem clarear a mata)
  const LUAR = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    const m = prop(new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: '#8fa8ff', transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false })));
    const p = A(0, 0); m.position.set(p.x, .05, p.z); m.renderOrder = 1; return m; })();
  // luz filtrada pela copa (05/12, final: leve reforço de imersão): manchas de sol no chão de dia e fachos
  // frios e fracos à noite; respiram devagar, no ritmo do vento
  const COPA = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
    for (let k = 0; k < 34; k++) { const a = R(k + 900) * Math.PI * 2, d = Math.sqrt(R(k + 950)) * 90, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, r = 9 + R(k + 970) * 22;
      const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, 'rgba(255,255,255,.55)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2); }
    return new THREE.CanvasTexture(cv); })();
  const MANCHAS = [[.2, -.2, 4.2], [-2.6, 1.9, 3], [2.3, -2.4, 2.8], [-1.8, -2.6, 3.2], [2.7, 2.1, 2.4]].map(([i, j, s], k) => {
    const m = prop(new THREE.Mesh(new THREE.PlaneGeometry(s, s).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: COPA, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })));
    const p = A(i, j); m.position.set(p.x, .045 + k * .001, p.z); m.rotation.y = R(k + 40) * 6; m.renderOrder = 1; m.userData = { x: p.x, z: p.z, f: k * 1.7 }; return m; });
  const copa = (f, noite) => MANCHAS.forEach(m => { const { x, z, f: fase } = m.userData, t = f / 30; m.visible = true;
    m.material.color.set(noite ? '#7f9cff' : '#ffd58a'); m.material.opacity = (noite ? .1 : .22) * (1 + .22 * Math.sin(t * 1.1 + fase) + .1 * Math.sin(t * 2.7 + fase * 2));
    m.position.x = x + Math.sin(t * .8 + fase) * .06; m.position.z = z + Math.cos(t * .6 + fase) * .05; });
  return {
    luar: op => { LUAR.material.opacity = op; },
    anima(f, noite) { vento(f); LUAR.visible = noite; LUAR.material.opacity = .3; copa(f, noite);
      if (!passaro) return; passaro.visible = false;
      if (!noite) { const t = f / 30, p = Math.floor(t / 1.6); noChao(passaro, C, -2.5 + R(p) * 1.1 + (R(p + 1) - R(p)) * .3, -2.3 - R(p + 9) * .9, .17 + (t % 1.6 < .25 ? pulinho((t % 1.6) * 4, .16) : 0)); } }
  };
}

// ---------- FLORESTA (EP21, 24/11): mato do jogo para a coleta — só UMA camada de chão (sem asfalto embaixo: o chão não pisca) ----------
// Sprites originais (Tiles2x.pack): relva blends_natural_01 (+ manchas de terra), árvores e_americanlinden/e_canadianhemlock/e_virginiapine/e_riverbirch
// (tronco + copa da estação), arbustos f_bushes_1_108–122, moitas de capim e_newgrass_1, plantas rasteiras d_plants_1, pedras/tronco caído/galhos d_generic_1.
// Clareira no meio (onde ele procura); árvores em volta e mais densas no fundo, como a floresta do jogo. o.livre = ladrilhos que ficam vazios.
export const ARBUSTO = ['f_bushes_1_108', 'f_bushes_1_111', 'f_bushes_1_113', 'f_bushes_1_114', 'f_bushes_1_117', 'f_bushes_1_119', 'f_bushes_1_120', 'f_bushes_1_121', 'f_bushes_1_122'];
const CAPIM_F = [40, 41, 42, 43, 16, 17, 18, 64, 65, 66].map(n => 'e_newgrass_1_' + n);
export function floresta(x0, z0, o = {}) {
  const C = cena(x0, z0), R = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const ep = (location.pathname.match(/ep(\d+)\.html$/) || [])[1], densa = o.densa ?? !['21', '25', '27'].includes(ep);
  C.chao(PISO.grama, -16, -16, 16, 16, { seed: 21, tint: densa ? '#a3ae94' : null });   // mata densa (revisão 07/12): relva na sombra da copa, mais escura
  // (sem manchas de terra em ladrilho: no mato do jogo o chão é relva contínua; a terra em losango ficava artificial)
  // variação de porte (tamanho) e espelhamento (a árvore é um sprite de frente para a câmera; "rotação" = virar o sprite) por árvore, com semente fixa (prévia sempre igual)
  const varia = (m, s) => { const esc = .82 + R(s) * .4; m.scale.set(esc * (R(s + 50) < .5 ? -1 : 1), esc, 1); };
  const tronco = (n, i, j, verde, s = 0) => { const m1 = C.placa(`e_${n}_1_3`, i, j); varia(m1, s);
    if (verde) { const m2 = C.placa(`e_${n}_1_${verde}`, i, j, { fz: .55 }); varia(m2, s); } };
  // árvores: fundo (N e W da clareira) bem fechado; lados abertos; nada entre a câmera e o personagem.
  // 24/11 (pedido do Jose, EP21 v4): bem mais árvores, em profundidades diferentes (perto/meio/fundo), posição com leve jitter (menos "grade")
  const AR = [[-7, -6], [-4, -8], [-1, -7], [2, -8], [5, -6], [8, -8], [-9, -2], [-8, 2], [-10, 5], [9, -3], [-6, -10], [0, -11], [4, -11], [-12, -4], [11, -7], [7, 7], [-6, 8],
    // fundo mais fechado
    [-3, -9], [1, -10], [6, -9], [-11, -8], [10, -9], [-8, -9], [3, -11], [-13, 2], [12, -2], [-11, 8], [10, 6], [13, -5],
    // meio, mais esparsas e perto das bordas, sem tapar o personagem nem o loot (zona central ±2 livre)
    [-6, 4], [6, -4], [-9, -5], [8, 4], [-4, 7], [5, 8], [-10, -2], [9, 1],
    // perto (frente, cantos — longe do centro de câmera)
    [-11, 7], [11, 5], [-7, -3], [7, 9]];
  AR.forEach(([i, j], k) => { const s = k * 7 + 1, ii = i + (R(s + 20) - .5) * 1.1, jj = j + (R(s + 30) - .5) * 1.1, t = k % 4;
    if (t === 0) tronco('americanlinden', ii, jj, k % 8 ? 15 : 14, s); else if (t === 1) { const m = C.placa('e_canadianhemlock_1_' + (k % 3 ? 3 : 2), ii, jj); varia(m, s); }
    else if (t === 2) { const m = C.placa('e_virginiapine_1_' + (k % 3 ? 3 : 2), ii, jj); varia(m, s); } else tronco('riverbirch', ii, jj, 15, s); });
  // arbustos espalhados (caixa baixa: quem passa atrás some atrás); posição e tamanho com leve jitter (menos "grade", 24/11 pedido do Jose)
  const livre = new Set((o.livre || []).map(([i, j]) => i + ',' + j));
  [[-5, -3], [-3, -5], [3, -4], [6, -2], [-6, 1], [5, 3], [-4, 5], [8, 1], [-2, -4], [1, -5], [7, -4], [-8, -5], [-7, 2], [2, 5], [-1, -6], [6, 3]].forEach(([i, j], k) => {
    if (livre.has(i + ',' + j)) return; const s = k * 11 + 3, esc = .85 + R(s) * .5;
    C.obj(ARBUSTO[k % ARBUSTO.length], i + (R(s + 5) - .5) * .4, j + (R(s + 6) - .5) * .4, { w: .6 * esc, d: .6 * esc }); });
  // capim alto, plantas rasteiras, pedras, galhos e um tronco caído (sprites em pé, de frente para a câmera)
  for (let k = 0; k < 100; k++) { const i = Math.round((R(k) - .5) * 28), j = Math.round((R(k + 99) - .5) * 28); if (livre.has(i + ',' + j) || (Math.abs(i) < 2 && Math.abs(j) < 2)) continue;
    const n = k % 5 === 0 ? 'd_plants_1_' + [28, 29, 32, 33, 44, 45, 61, 62][k % 8] : 'e_newgrass_1_' + [40, 41, 42, 43, 16, 17, 18, 64, 65, 66][k % 10];
    C.placa(n, i + (R(k + 7) - .5) * .5, j + (R(k + 3) - .5) * .5); }
  [[-3, 3, 34], [4, -1, 35], [-5, -1, 51], [2, 6, 54], [6, 5, 34], [-7, 4, 35]].forEach(([i, j, n]) => C.placa('d_generic_1_' + n, i, j));
  [[3, 1, 20], [-4, -2, 24], [1, -3, 21], [-6, 6, 42]].forEach(([i, j, n]) => C.placa('d_generic_1_' + n, i, j));
  // ---- EP21 v5 (24/11, pedido do Jose: floresta menos "superficial") — só sprites originais já no repo ----
  const perto = (i, j, r) => Math.hypot(i, j) < r || livre.has(Math.round(i) + ',' + Math.round(j));
  // anel externo de árvores (profundidade: o fundo nunca fica vazio)
  for (let k = 0; k < 34; k++) { const a = k / 34 * Math.PI * 2 + R(k + 400) * .3, r = 13 + R(k + 410) * 3.5, ii = Math.cos(a) * r, jj = Math.sin(a) * r, s = k * 13 + 500;
    if (ii > 9 && jj > 6) continue;   // canto da câmera aberto
    const t = k % 4; if (t === 0) tronco('americanlinden', ii, jj, 15, s); else if (t === 1) { const m = C.placa('e_canadianhemlock_1_' + (k % 2 ? 3 : 2), ii, jj); varia(m, s); }
    else if (t === 2) { const m = C.placa('e_virginiapine_1_' + (k % 2 ? 3 : 2), ii, jj); varia(m, s); } else tronco('riverbirch', ii, jj, 15, s); }
  // sub-bosque: muitos arbustos de todas as espécies do jogo, em touceiras (2–4 juntos), longe da área de busca (raio 4,5)
  const ARB2 = ['f_bushes_1_28', 'f_bushes_1_29', 'f_bushes_1_30', 'f_bushes_1_64', 'f_bushes_1_67', 'f_bushes_1_70', 'f_bushes_1_96', 'f_bushes_1_100', 'f_bushes_1_101', 'f_bushes_1_103', 'f_bushes_1_105', ...ARBUSTO];
  for (let g = 0; g < 16; g++) { const a = R(g + 600) * Math.PI * 2, r = 5 + R(g + 610) * 7, gi = Math.cos(a) * r, gj = Math.sin(a) * r, n = 2 + Math.floor(R(g + 620) * 3);
    for (let k = 0; k < n; k++) { const ii = gi + (R(g * 9 + k + 630) - .5) * 1.8, jj = gj + (R(g * 9 + k + 640) - .5) * 1.8; if (perto(ii, jj, 4.5)) continue;
      const esc = .7 + R(g * 9 + k + 650) * .55; C.obj(ARB2[(g * 3 + k) % ARB2.length], ii, jj, { w: .55 * esc, d: .55 * esc }); } }
  // capim e plantas em manchas (relva densa onde não se anda; mais rala perto da clareira)
  for (let g = 0; g < 40; g++) { const gi = (R(g + 700) - .5) * 30, gj = (R(g + 710) - .5) * 30, n = 4 + Math.floor(R(g + 720) * 6);
    for (let k = 0; k < n; k++) { const ii = gi + (R(g * 11 + k + 730) - .5) * 2.2, jj = gj + (R(g * 11 + k + 740) - .5) * 2.2; if (perto(ii, jj, 2.2)) continue;
      const q = (g + k) % 7, nm = q === 0 ? 'd_plants_1_' + [28, 29, 32, 33, 44, 45, 61, 62][(g + k) % 8] : 'e_newgrass_1_' + [40, 41, 42, 43, 16, 17, 18, 64, 65, 66][(g * 3 + k) % 10];
      const m = C.placa(nm, ii, jj); if (m) m.scale.multiplyScalar(.8 + R(g * 11 + k + 750) * .45); } }
  // vida no ar: folhas caindo e pólen/insetos brilhando na luz (efeito leve; não cobre o personagem)
  const N = 90, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), cor = [new THREE.Color('#c8a040'), new THREE.Color('#9fbf4a'), new THREE.Color('#fff2b0')];
  for (let k = 0; k < N; k++) cor[k % 3].toArray(col, k * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const AR2 = prop(new THREE.Points(geo, new THREE.PointsMaterial({ size: 5, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: .85, depthWrite: false }))); AR2.frustumCulled = false;
  const vida = (f, k = 1) => { AR2.visible = k > .02; AR2.material.opacity = .85 * k; const c0 = C.at(0, 0);
    for (let n = 0; n < N; n++) { const r1 = R(n + 900), r2 = R(n + 910), r3 = R(n + 920), folha = n % 3 !== 2, t = f / 30;
      const y = folha ? 3.2 - ((t * (.35 + r3 * .3) + r1 * 3.2) % 3.2) : .4 + (Math.sin(t * .9 + n) * .5 + .5) * 1.4;
      const x = c0.x + (r1 - .5) * 14 + Math.sin(t * (folha ? 1.3 : .6) + n) * (folha ? .35 : .5), z = c0.z + (r2 - .5) * 14 + Math.cos(t * .8 + n * 1.7) * (folha ? .25 : .5);
      pos[n * 3] = x; pos[n * 3 + 1] = y; pos[n * 3 + 2] = z; }
    geo.attributes.position.needsUpdate = true; };
  // ---- revisão 07/12 (Jose: "mais volumoso e controlado, pedras grandes, árvores diferentes, bem denso, escuro, bonito e encantador") ----
  // mata FECHADA em volta da clareira (raio 5 livre para a câmera e o personagem): árvores grandes do jogo (JUMBO: tília, bordo, bétula,
  // cicuta e pinheiro) em camadas, chão de folhas, pedras grandes do jogo (sprite d_generic_1_5/_49 em escala maior) e tom mais escuro sob a copa.
  // { densa: false } desliga; EP21, 25 e 27 (anteriores) ficam como eram
  if (densa) {
    const SOMBRA = '#b4bea8', SOMBRA2 = '#9aa58f';   // sob a copa: sprites um pouco mais escuros (os do fundo, mais ainda)
    for (let i = -16; i <= 16; i++) for (let j = -16; j <= 16; j++) { const r = Math.hypot(i, j); if (r < 3.2 || R(i * 31 + j * 7 + 4000) < .35) continue;
      C.chao('d_floorleaves_1_' + [0, 1, 2, 4, 5, 6, 8, 9][Math.abs(i * 5 + j * 3) % 8], i, j, i, j, { y: .015, tint: r > 8 ? SOMBRA : null }); }
    const JUMBO = [['e_americanlindenJUMBO_1_1', 'e_americanlindenJUMBO_1_7'], ['e_redmapleJUMBO_1_1', 'e_redmapleJUMBO_1_7'], ['e_riverbirchJUMBO_1_1', 'e_riverbirchJUMBO_1_5'],
      ['e_canadianhemlockJUMBO_1_1'], ['e_virginiapineJUMBO_1_1'], ['e_redmapleJUMBO_1_0', 'e_redmapleJUMBO_1_6'], ['e_canadianhemlockJUMBO_1_0'], ['e_virginiapineJUMBO_1_0']];
    const usados = [];
    for (let k = 0; k < 260 && usados.length < 95; k++) { const a = R(k + 5000) * Math.PI * 2, r = 5.4 + Math.pow(R(k + 5100), .8) * 11, ii = Math.cos(a) * r, jj = Math.sin(a) * r;
      if (ii + jj > -1 && Math.abs(ii - jj) < 7.5) continue; if (livre.has(Math.round(ii) + ',' + Math.round(jj))) continue;   // faixa da câmera aberta: nenhuma árvore alta entre a câmera e a clareira
      if (usados.some(([x, z]) => Math.hypot(x - ii, z - jj) < 1.35)) continue; usados.push([ii, jj]);
      const par = JUMBO[(k * 5) % JUMBO.length], tint = r > 10 ? SOMBRA2 : SOMBRA, esc = .85 + R(k + 5200) * .35, vira = R(k + 5300) < .5 ? -1 : 1;
      par.forEach((n, q) => { const m = C.placa(n, ii, jj, { fz: .5 + q * .05, tint }); m.scale.set(esc * vira, esc, 1); }); }
    // pedras grandes (sprites de pedra do jogo, maiores) na borda da clareira e no meio da mata, com capim na base
    [[-5.2, -2.4], [4.6, -3.6], [-3.6, 5.2], [6.4, 1.6], [-7.6, 3.4], [1.4, -6.4], [-8.4, -5.6], [8.8, -6.2], [-1.6, 8.4], [10.4, -1]].forEach(([i, j], k) => {
      const m = C.placa(k % 3 === 2 ? 'd_generic_1_49' : 'd_generic_1_5', i, j, { fz: .35 }); m.scale.setScalar(2.6 + R(k + 5400) * .8);
      C.placa(CAPIM_F[k % CAPIM_F.length], i + .5, j + .4, { fz: .4 }); C.placa(CAPIM_F[(k + 3) % CAPIM_F.length], i - .45, j + .5, { fz: .4 }); });
  }
  // herança do EP36: a mata viva já vem ligada ({ viva: false } desliga). Os episódios 21, 25 e 27, anteriores, ficam como eram.
  if (!(o.viva ?? !['21', '25', '27'].includes(ep))) return { C, at: C.at, vida };
  const M = mataViva(C, o);
  // vida(f, k, noite): chamar a cada quadro (vento, passarinho, luz da copa e luar); luar(opacidade) depois dela, se a cena pedir
  return { C, at: C.at, vida: (f, k = 1, noite = false) => { vida(f, k); M.anima(f, noite); }, luar: M.luar };
}
// arbusto de frutinha do jogo: arbusto verde (f_bushes_1_117) + camada de frutinhas azuis por cima (f_bushes_1_95), um pouco maior para ficar na frente
// Revisão 06/12 (Jose, arbustoFruta: "certa, mas fraca"): _117 e _95 são só as flores e os frutos do jogo (camadas soltas, sem folhas),
// por isso o arbusto parecia ralo. Agora vão por cima de um arbusto cheio do jogo (_108), como as camadas do jogo.
// revisão 07/12 (Jose: "muito simples, e tem muitos outros"): arbusto cheio (2 copas do jogo sobrepostas, a de trás deslocada) com a fruta
// do jogo por cima (sprites de fruta/flor do f_bushes_1). 4 tipos; v escolhe (EP21 = tipo 0)
export const ARBUSTO_FRUTA = [['f_bushes_1_108', 'f_bushes_1_101', 'f_bushes_1_121'], ['f_bushes_1_105', 'f_bushes_1_111', 'f_bushes_1_120'],
  ['f_bushes_1_103', 'f_bushes_1_105', 'f_bushes_1_121'], ['f_bushes_1_101', 'f_bushes_1_108', 'f_bushes_1_117']];
export function arbustoFruta(C, i, j, v = 0) { const [b0, b1, fr] = ARBUSTO_FRUTA[v % ARBUSTO_FRUTA.length];
  const atras = C.placa(b1, i - .3, j - .3), fa = C.placa(fr, i - .3, j - .3, { fz: .52 });   // 2ª copa atrás, com fruta: arbusto mais cheio
  const base = C.obj(b0, i, j, { w: .6, d: .6 }), f = C.obj(fr, i, j, { w: .66, d: .66, h: base.userData.h + .01 }); return { base, f, atras, fa }; }

// arbustos 3D (revisão 14/12, Bruno: toda a vegetação como a árvore 3D aprovada): os mesmos desenhos do jogo em placas cruzadas (C.cruzada),
// grupo com a origem no pé. arbusto3d = 1 sprite de ARBUSTO; arbustoFruta3d = base + 2ª copa atrás + fruta, como arbustoFruta()
export function arbusto3d(C, i, j, n) { const g = new THREE.Group(); g.add(C.cruzada(n, 0, 0)); g.position.set(i, 0, j); C.G.add(g); return g; }
export function arbustoFruta3d(C, i, j, v = 0) { const [b0, b1, fr] = ARBUSTO_FRUTA[v % ARBUSTO_FRUTA.length], g = new THREE.Group();
  [[b1, -.3, { n: 2 }], [b0, 0, { n: 2, ry: Math.PI / 4 }], [fr, 0, { n: 2, ry: Math.PI / 4 }]].forEach(([n, d, o]) => { const p = C.cruzada(n, 0, 0, o); p.position.set(d, 0, d); g.add(p); });
  g.position.set(i, 0, j); C.G.add(g); return g; }

// ---------- QUARTO (EP20, 24/11): cama do jogo encostada na parede N, guarda-roupa, abajur de pé, cadeira, tapete, janela com cortina, porta ----------
// Cama de 2 ladrilhos (furniture_bedding_01_9 = cabeceira na borda N, _8 = pé ao sul). Colchão na altura das animações do jogo:
// Bob_Asleep deita com o ponto mais baixo do corpo a 0,62–0,64 (≈ altura da cama do jogo); deitado = apoiar no colchão (o corpo fica EM CIMA, regra 4.7).
export const COLCHAO = .62;
export function quarto(x0, z0, o = {}) {
  const C = cena(x0, z0), P = PAR.bege, porta = 4, jan = 4;
  C.chao(PISO.grama, -8, -8, 14, 14, { seed: 5 });
  C.chao(PISO.madeira, 0, 0, 6, 5, { y: .02 });
  // tapete 2×2 do jogo: 4 peças diferentes (cantos NW/NE/SW/SE) formam UM tapete — antes era a mesma peça repetida e aparecia a borda de cada ladrilho
  [['floors_rugs_01_6', 2, 2], ['floors_rugs_01_7', 3, 2], ['floors_rugs_01_0', 2, 3], ['floors_rugs_01_1', 3, 3]].forEach(([n, i, j]) => C.chao(n, i, j, i, j, { y: .03 }));
  for (let i = 0; i <= 6; i++) C.parede('N', P[i === jan ? 4 : 1], i, 0);
  for (let j = 0; j <= 5; j++) C.parede('W', j === porta ? 'walls_interior_house_01_46' : P[0], 0, j);
  C.parede('N', P[2], 0, 0);
  for (let i = 0; i <= 6; i++) C.parede('N', 'walls_interior_detailing_01_33', i, 0, { off: .012 });
  for (let j = 0; j <= 5; j++) if (j !== porta) C.parede('W', 'walls_interior_detailing_01_32', 0, j, { off: .012 });
  const PORTA = C.parede('W', 'fixtures_doors_01_4', 0, porta, { off: .02 });
  C.parede('N', 'fixtures_windows_01_17', jan, 0, { off: .02 });   // regra 4.8: o vão da janela leva a janela
  C.parede('N', o.cortinaAberta ? 'fixtures_windows_curtains_01_30' : 'fixtures_windows_curtains_01_26', jan, 0, { off: .035 });
  C.parede('N', 'walls_decoration_01_41', 1, 0, { off: .015 }); C.parede('W', 'walls_decoration_01_52', 0, 1.5, { off: .015 });
  for (let i = -3; i <= 10; i++) C.parede('N', 'fencing_01_5', i, -5);
  arvore(C, 3, -4, 'verao', 0); arvore(C, 7, -6, 'verao', 1);
  // cama: cabeceira (assento com encosto N) + pé; colchão na altura do jogo
  // altura do colchão = a do próprio desenho do pé da cama (caixa automática); a cabeceira usa a mesma altura → as duas peças casam
  const [CBC, CPE] = o.cama || ['furniture_bedding_01_9', 'furniture_bedding_01_8'];   // o.cama = [cabeceira, pé] (EP20 v4: cama boa de madeira 27/26)
  // 24/11 (Jose: "cama rachada no meio"): as duas caixas vão até a junta (j = 0,5) — antes sobrava 0,1 entre elas e o desenho "quebrava" ao meio
  // o.sacos (EP25, 25/11): sem cama de verdade — quarto triste com sacos de dormir no chão (o chamador põe os sacos)
  const PE = o.sacos ? { sobrepor() {}, userData: { h: .1 } } : C.obj(CPE, 2, 1, { d: 1.0, dz: -.03 }), colchao = PE.userData.h, CAMA = o.sacos ? { sobrepor() {} } : C.assento(CBC, 2, 0, { encosto: 'N', hs: colchao, d: 1.0, dz: .05 });
  C.obj('furniture_storage_02_33', 5, 0, { w: .9, d: .7 });                 // guarda-roupa encostado na parede N (frente S)
  // abajur de pé ao lado da cabeceira (placa: sprite inteiro). o.abajurAceso (EP22, 25/11): como no jogo — peça sólida (_58) + camada de luz (_on_58) por cima
  if (o.abajurAceso) { C.placa('lighting_indoor_01_58', 1, 0, { fz: .2 }); C.placa('lighting_indoor_01_on_58', 1, 0, { fz: .21, op: .999 }); }
  else C.placa('lighting_indoor_01_on_58', 1, 0, { fz: .2, solida: true });
  const CAD = C.assento('furniture_seating_indoor_01_57', 5, 3, { encosto: 'N', hs: .486 }); if (o.semCadeira) CAD.visible = false;   // cadeira solta no meio do quarto (EP22/24): some   // cadeira (frente S) — Bob_SatChair: nádega a 0,486
  const cama = { sobrepor: on => { CAMA.sobrepor(on); PE.sobrepor(on); } };
  return { C, at: C.at, cama, cadeira: CAD, porta: PORTA, colchao };
}

// ---------- HORTA (EP28): horta cercada atrás de casa rural — tudo sprite do jogo (B42.22) ----------
// Casa de madeira ao fundo (parede N em j = -5), quintal de grama, horta com cerca branca (fencing_01_4/5, portão aberto em i = 0 na frente),
// 4 canteiros (vegetation_farming_01: o mesmo desenho do jogo para cada planta e estágio): tomate (escora), batata, repolho, cenoura.
// Galpão de ferramentas (location_farm_accesories_01_42), barril de chuva com lona (carpentry_02_122), compostor (carpentry_02_117), espantalho.
// Fora da cerca: capim alto (e_newgrass_1 24–29 / 48–51). Estado de cada canteiro: H.planta(nome, 'ok'|'unhealthy'|'dying'|'dead', estágio).
// o.mato = ervas daninhas nos canteiros (e_newgrass_1 40–43, como no jogo: mato = capim no mesmo quadrado). o.inverno = grama com neve.
const HORTA_SPR = { tomate: 64, batata: 40, repolho: 16, cenoura: 32 };   // primeiro sprite de cada planta (farming_vegetableconf_vegetables_sprites.lua)
export function horta(x0, z0, o = {}) {
  const C = cena(x0, z0), inv = !!o.inverno, tn = inv ? '#e6ecf4' : null;
  C.chao(PISO.grama, -22, -22, 22, 22, { seed: 25, tint: inv ? '#8f9a96' : null });   // inverno: grama fria e escura; a neve vem em placas por cima
  casaFora(C, -10, 5, -15, -9, { parede: 'toras', fechada: true, caixilho: true, janelas: [-6, 2, 'w-12'], canto: 'walls_logs_3', vaoInteiro: o.rustica ?? true, tetoTint: inv ? '#f4f7fb' : '#c8a47c' });   // 10/12 (Jose: casa e janelas): caixa fechada, sem sobra de parede; janelas com caixilho, iguais dos 2 lados da porta
  // PISO da horta (v4, 29/11): só os 4 canteiros são terra; tudo em volta (borda, corredor central, corredor da frente) é laje de pedra clara (neve no inverno)
  // — assim o que é chão de plantação fica separado do caminho. Canteiros 3 x 2: tomate (-3..-1, -3..-2), batata (1..3, -3..-2), repolho (-3..-1, 0..1), cenoura (1..3, 0..1).
  const TERRA = ['blends_natural_01_96', 'blends_natural_01_101', 'blends_natural_01_102', 'blends_natural_01_103'], CAM = PISO.terra;
  for (const [i0, j0, i1, j1] of [[-3, -3, -1, -2], [1, -3, 3, -2], [-3, 0, -1, 1], [1, 0, 3, 1]]) C.chao(TERRA, i0, j0, i1, j1, { y: .018, seed: 4, tint: inv ? '#a9a39b' : null });
  for (const [i0, j0, i1, j1] of [[-4, -4, 4, -4], [-4, -1, 4, -1], [-4, 2, 4, 3], [-4, -3, -4, -2], [0, -3, 0, -2], [4, -3, 4, -2], [-4, 0, -4, 1], [0, 0, 0, 1], [4, 0, 4, 1]])
    C.chao(CAM, i0, j0, i1, j1, { y: .019, seed: 9, tint: inv ? '#b9b4ad' : '#d8c29b' });   // caminho: terra batida clara (textura do jogo), canteiro: terra escura
  // cerca de estacas branca (portão aberto na frente, i = 0)
  for (let i = -4; i <= 4; i++) { C.parede('N', 'fencing_01_5', i, -4, { tint: tn }); if (i !== 0) C.parede('N', 'fencing_01_5', i, 4, { tint: tn }); }
  for (let j = -4; j <= 3; j++) { C.parede('W', 'fencing_01_4', -4, j, { tint: tn }); C.parede('W', 'fencing_01_4', 5, j, { tint: tn }); }
  // cada peça da cerca só tem o mourão na ponta norte (fencing_01_4 e _5): as pontas sul e leste ficavam abertas (canto SE e lado esquerdo do portão).
  // fencing_01_7 = o mourão sozinho, no vértice norte do ladrilho: (5, 4) = canto SE; (0, 4) = lado esquerdo do portão.
  C.parede('N', 'fencing_01_7', 5, 4, { tint: tn }); C.parede('N', 'fencing_01_7', 0, 4, { tint: tn });
  // estágios: 0 = sulco vazio ... 5 = adulta; 7 = podre.
  // 6 quadrados por cultura, os 2 primeiros são os PRINCIPAIS (os que as falas mexem). Fileira da frente (junto ao corredor) madura, degradê para o fundo e para o centro.
  const POS = { tomate: [[-3, -2, 5], [-2, -2, 5], [-1, -2, 4], [-3, -3, 4], [-2, -3, 3], [-1, -3, 2]],
                batata: [[3, -2, 5], [2, -2, 5], [1, -2, 4], [3, -3, 4], [2, -3, 3], [1, -3, 2]],
                repolho: [[-3, 1, 5], [-2, 1, 5], [-1, 1, 4], [-3, 0, 4], [-2, 0, 3], [-1, 0, 2]],
                cenoura: [[3, 1, 5], [2, 1, 5], [1, 1, 4], [3, 0, 4], [2, 0, 3], [1, 0, 2]] };
  const est = o.estagio || {}, P = {}, PRINC = {};
  // o desenho do canteiro (128x256) tem o sulco de terra no chão na parte de baixo: em pé, o sulco afundava no piso e saía cortado pela metade.
  // Puxar a placa para a frente (fz) não muda nada na tela (câmera ortográfica), só tira o sulco de dentro do chão.
  const FZ = .66;
  for (const nome in POS) { PRINC[nome] = 2; P[nome] = POS[nome].map(([i, j, st0]) => {
    const v = { st: est[nome] ?? st0 }, base = HORTA_SPR[nome];
    v.ok = C.placa('vegetation_farming_01_' + (base + v.st), i, j, { fz: FZ });
    const k = base + 4;   // estágio adulto nos desenhos unhealthy/dying/dead
    for (const s of ['unhealthy', 'dying']) { v[s] = C.placa(`vegetation_farming_${s}_01_${k}`, i, j, { fz: FZ }); v[s].visible = false; }
    v.dead = C.placa(v.st >= 4 ? `vegetation_farming_dead_01_${k}` : 'vegetation_farming_01_' + base, i, j, { fz: FZ }); v.dead.visible = false;   // morta: adulta seca; muda nova = sulco vazio
    v.solo = C.placa('vegetation_farming_01_1', i, j, { fz: FZ - .05 }); v.solo.visible = false;   // terra arada (antes de plantar)
    return v; }); }
  // mato nos canteiros (opcional, ligado/desligado por cena)
  const MATO = [[-2, -2], [2, -2], [-2, 1], [2, 1]].map(([i, j], k) => { const m = C.placa('e_newgrass_1_' + (40 + k), i + .25, j + .2, { fz: .3 }); m.visible = !!o.mato; return m; });
  // galpão de ferramentas, barril de chuva, compostor, espantalho
  C.placa('location_farm_accesories_01_114', -7, -5, { fz: .5, tint: tn });   // galpão de ferramentas, fora da cerca, encostado no quintal
  C.obj('carpentry_02_122', -3, 3, { w: .55, d: .55, tint: tn }); C.obj('carpentry_02_117', 3, 3, { w: .9, d: .9, tint: tn });
  C.placa('location_farm_accesories_01_36', 0, -3, { fz: .3 });   // espantalho no corredor central, ao fundo
  // capim alto fora da cerca + árvores
  const CAP = [24, 25, 26, 27, 28, 29, 48, 49, 50, 51];
  for (let k = 0; k < 90; k++) { const a = k * 2.399, r = 6 + (k % 7) * 1.1, i = Math.round(Math.cos(a) * r), j = Math.round(Math.sin(a) * r * .8 + 2);
    if (j < -8 || (i >= -8 && i <= -6 && j >= -6 && j <= -4) || (Math.abs(i) <= 5 && j >= -5 && j <= 5)) continue; const m = C.placa('e_newgrass_1_' + CAP[k % CAP.length], i, j, { fz: .4, tint: tn }); if (inv) m.visible = false; }   // inverno: capim coberto de neve (o jogo esconde a relva)
  // mais grama: tufos curtos em volta da casa, do galinheiro e junto da cerca
  if (!inv) for (let i = -12; i <= 8; i++) for (const j of [-8, -4, 5, 6]) { if (Math.abs(i) <= 5 && j >= -4 && j <= 5) continue; if ((i * 7 + j * 3) % 3) C.placa('e_newgrass_1_' + CAP[Math.abs(i * 5 + j) % CAP.length], i + .3, j + .2, { fz: .35 }); }
  [[-12, -4], [11, -6], [-11, 7], [12, 8]].forEach(([i, j], k) => arvore(C, i, j, inv ? 'inverno' : 'verao', k));
  if (inv) { const MS = [];   // fora da horta: placas grandes; dentro: menores, deixando a terra dos canteiros aparecer
    for (let k = 0; k < 110; k++) { const i = -11 + R(k + 3) * 22, j = -10 + R(k + 41) * 20; if (Math.abs(i) < 5.2 && j > -5.2 && j < 4.6) continue; MS.push([i, j, 2.2 + R(k + 7) * 2.6, 1.8 + R(k + 19) * 2.2, .96]); }
    for (let k = 0; k < 44; k++) { const i = -4.3 + R(k + 111) * 8.6, j = -4.3 + R(k + 161) * 7.6; MS.push([i, j, 1.2 + R(k + 5) * 1.4, .9 + R(k + 8) * 1.0, .93]); }
    manchasNeve(C, MS); }   // neve em placas irregulares (inverno)
  // ---- revisão 07/12 (Jose: "melhore a casa, quero uma casa rústica e bonita"; "ambientação fraca, quero algo agro: plantio, enxadas, pá,
  // trilhas, bonito e aconchegante"). Só sprites e malhas do jogo; { rustica: false } desliga ----
  if (o.rustica ?? true) {
    // casa: telhado de duas águas de tábua (como a cabana do lago), porta de madeira na frente, floreira e arbustos junto da parede,
    // lenha empilhada, barril, caixotes, mesa de piquenique na frente e lampião (poste de luz do jogo não: rústico = sem poste)
    telhadoDuasAguas(C, -10, 5, -15, -9, inv ? '#e8edf3' : '#6b5236');
    C.parede('N', 'fixtures_doors_01_5', -2, -8, { off: .03, tint: tn });
    C.junto([['camping_01_24', 0, 0], ['camping_01_25', 1, 0]], -9.2, -7.7, { tint: tn });   // 10/12: pilha de toras INTEIRA (2 ladrilhos); as peças soltas eram metades
    C.obj('carpentry_02_122', 5.6, -8.1, { w: .55, d: .55, tint: tn }); C.obj('carpentry_02_116', 3.4, -7.8, { w: .8, d: .8, tint: tn });
    // 10/12 (Jose: "mesa bugada, mais afastada e por completo"): mesa de piquenique inteira (2×2 do jogo), no quintal a leste da horta
    C.junto([['camping_01_15', 0, 0], ['camping_01_14', 1, 0], ['camping_01_12', 0, 1], ['camping_01_13', 1, 1]], 8, -2, { tint: tn });
    if (!inv) { for (let i = -9; i <= 4; i++) if (i !== -2 && i !== -6 && i !== 2 && i !== -4 && i !== -3) C.placa(RASTEIRA[(i + 20) % RASTEIRA.length], i, -7.75, { fz: .3 });   // floreira na parede da frente
      [[-10.6, -8], [5.6, -9.4], [-10.8, -12], [.5, -7.7]].forEach(([i, j], k) => C.obj(['f_bushes_1_101', 'f_bushes_1_103', 'f_bushes_1_108', 'f_bushes_1_70'][k], i, j, { w: .55, d: .55 })); }
    // trilhas de terra batida: porta da casa -> volta pela lateral oeste da horta -> portão; e do portão para fora (sul)
    [[-2, -7, -2, -6], [-5, -6, -2, -6], [-5, -6, -5, 5], [-5, 5, 0, 5], [0, 5, 0, 9], [-7, -6, -6, -6]].forEach(([a, b, c, d], k) => C.chao(CAM, a, b, c, d, { y: .017, seed: 30 + k, tint: inv ? '#b9b4ad' : '#d8c29b' }));
    // ferramentas do jogo (10/12, Jose: "enxada e pá encostadas na construção"): na parede da frente da casa, topo apoiado na parede
    const encosta = (n, t, i, j, inc = .2) => { const w = PZ.weapon(n, t), g = new THREE.Group(); g.add(w); w.rotation.x = -Math.PI / 2 + inc; g.rotation.y = Math.PI; g.position.set(i, .02, j); w.traverse(m => { m.castShadow = true; }); C.G.add(g); return g; };
    encosta('w_shovel', 'w_shovel', -4.5, -8.22); encosta('w_hoe', 'w_hoe', -3.9, -8.25, .18); encosta('w_axe', 'fireaxe', -3.3, -8.25, .18);
    // plantio fora da cerca: 2 fileiras novas (sulco e mudas do jogo) ao longo da trilha oeste, e capim, flores e mato do jogo pelo terreno
    for (let j = -3; j <= 3; j++) [-7, -8].forEach((i, q) => C.placa('vegetation_farming_01_' + (HORTA_SPR[q ? 'batata' : 'repolho'] + [1, 2, 3][(j + 3 + q) % 3]), i, j, { fz: .66, tint: tn }));
    C.chao(['blends_natural_01_96', 'blends_natural_01_101', 'blends_natural_01_102'], -8, -3, -7, 3, { y: .016, seed: 6, tint: inv ? '#a9a39b' : null });
    if (!inv) { enfeita(C, [-20, -20, 20, 20], { n: 90, seed: 41, folhas: 30, livre: (i, j) => (i > -11.5 && i < 6.5 && j > -16 && j < -7) || (i > -5.5 && i < 5.5 && j > -5.5 && j < 5.5) || (i > -8.6 && i < -4.4 && j > -6.6 && j < 5.6) || (Math.abs(i) < .8 && j > 4) || (i > 7 && i < 10.6 && j > -3.2 && j < .2) });
      borda(C, [-20, -20, 20, 20], { seed: 12, passo: 2.4, aberto: (i, j) => i > 10 && j > 10 }); }
  }
  const H = { C, at: C.at, P, MATO,
    // estado de um canteiro: 'ok' | 'unhealthy' | 'dying' | 'dead'. Só as plantas já crescidas (estágio 4+) adoecem/secam; as mudas ficam como estão (só morrem de vez no 'dead').
    // solo = terra arada: com '*' vale para todos os quadrados; com um nome, só para os 2 principais (os extras seguem plantados).
    planta(nome, s = 'ok', solo = false) { (nome === '*' ? Object.keys(P) : [nome]).forEach(n => P[n].forEach((v, q) => {
      const arado = solo && (nome === '*' || q < PRINC[n]), adulta = v.st >= 4, vis = arado ? null : (s === 'dead' ? 'dead' : adulta ? s : 'ok');
      for (const k of ['ok', 'unhealthy', 'dying', 'dead']) v[k].visible = k === vis; v.solo.visible = arado; })); return H; },
    mato(on) { MATO.forEach(m => { m.visible = on; }); return H; },
    canteiro: nome => C.at(POS[nome][0][0], POS[nome][0][1]) };
  return H;
}

// ---------- EP23 v8 (26/11, Jose): um lugar diferente em cada take — centro, muro de condomínio, praça, academia e estrada ----------
// Convenção: parede/cerca "N" no ladrilho j fica na borda z = j − 0,5; a câmera olha de +x,+z (o fundo da tela é −z).
const T01 = (p, i) => p + '_' + i;
const lixo = (C, lista) => lista.forEach(([n, i, j]) => C.placa(n, i, j));
// plano escuro atrás de vitrines e janelas (o vidro do jogo é translúcido: sem isto aparecia o chão de trás)
function fundoEscuro(C, i0, i1, z, h, y = 0, cor = '#16191b') { const m = new THREE.Mesh(new THREE.PlaneGeometry(i1 - i0 + 1, h), new THREE.MeshBasicMaterial({ color: cor }));
  m.position.set((i0 + i1) / 2, y + h / 2, z); C.G.add(m); return m; }
const CONCRETO = 'floors_exterior_tilesandstone_01_0', PEDRA = 'floors_exterior_tilesandstone_01_1';
const posto = (C, lista) => lista.forEach(([i, j]) => C.obj('lighting_outdoor_01_1', i, j, { w: .3, d: .3 }));

// CENTRO: rua comercial — vitrines no térreo, 2 andares com janelas em cima, calçada com caixas de jornal, correio, hidrante, banco; avenida de faixa dupla.
export function centro(x0, z0) {
  const C = cena(x0, z0), W3 = i => T01('walls_commercial_03', i), W1 = i => T01('walls_commercial_01', i), D = i => T01('street_decoration_01', i);
  C.chao(CONCRETO, -26, -10, 26, 1, { y: .02 }); C.chao(PISO.asfalto, -26, 2, 26, 6, { y: .022 }); C.chao(CONCRETO, -26, 7, 26, 16, { y: .02 });
  C.chao('street_trafficlines_01_26', -26, 5, 26, 5, { y: .032 }); C.chao('street_trafficlines_01_30', -26, 4, 26, 4, { y: .032 });
  // prédios: [i0, i1, térreo (par de vitrine/parede), parede de cima, janela de cima]
  const PRE = [[-26, -15, [W3(49), W3(57)], W3(49), W3(57)], [-14, -9, [W1(81), W1(65)], W3(1), W3(9)], [-6, 0, [W1(33), W1(17)], W3(17), W3(25)],
    [1, 6, [W1(1), W1(81)], W3(33), W3(41)], [7, 13, [W3(1), W3(9)], W3(1), W3(9)], [14, 26, [W1(33), W1(17)], W3(49), W3(57)]];
  PRE.forEach(([a, b, t, u, uj]) => { for (let i = a; i <= b; i++) { const k = (i - a) % 3; C.parede('N', t[k === 1 ? 1 : 0], i, 0);
      C.parede('N', k === 1 ? uj : u, i, 0, { y: WALL_H }); C.parede('N', k === 2 ? uj : u, i, 0, { y: WALL_H * 2 }); }
    fundoEscuro(C, a, b, -.74, WALL_H * 3 - .1); C.chao(PISO.telhado, a, -9, b, -1, { y: WALL_H * 3 + .02, tint: '#8f8579' }); });
  // beco entre os prédios: caçambas e caixas
  for (let i = -8; i <= -7; i++) { C.parede('N', W3(1), i, -3); C.parede('N', W3(9), i, -3, { y: WALL_H }); C.parede('N', W3(1), i, -3, { y: WALL_H * 2 }); }
  C.obj('trashcontainers_01_8', -8, -2, { w: .9, d: .9 }); C.obj('trashcontainers_01_24', -7, -1, { w: .5, d: .5 });
  // calçada de cá da vitrine (j = 0, encostados no prédio)
  [[D(84), -12, -.12], [D(88), -4, -.12], [D(8), 3, -.1], [D(92), 9, -.12], ['trashcontainers_01_21', -1, -.1], ['trashcontainers_01_16', 12, -.1], ['trashcontainers_01_26', 5.6, -.15]].forEach(([n, i, j]) => C.obj(n, i, j - .08, { w: .45, d: .45 }));
  C.obj(D(12), -9, 3.1, { w: .35, d: .35 });
  // avenida e calçada da frente: cones, bueiro, parquímetros (baixos: não tapam o personagem)
  C.chao(D(15), -3, 3, -3, 3, { y: .034 }); C.chao(D(15), 8, 5, 8, 5, { y: .034 });
  [[D(26), -6, 3.4], [D(27), -5, 4.3], [D(26), 6.5, 3.1]].forEach(([n, i, j]) => C.obj(n, i, j, { w: .35, d: .35 }));
  [-10, -4, 2, 8, 14].forEach(i => C.obj(D(4), i, 7, { w: .2, d: .2 }));
  posto(C, [[-15, 7], [11, 7]]);
  lixo(C, [['trash_01_27', -10, .3], ['d_trash_1_9', -6, 2.4], ['trash_01_24', -2, 2.2], ['d_trash_1_13', 1, .2], ['trash_01_33', 4, 2.8], ['d_trash_1_0', 7, 1.9], ['trash_01_18', 10, 3.6], ['d_trash_1_9', -4, 5.8], ['trash_01_27', 3, 6.4]]);
  return { C, at: C.at };
}

// CONDOMÍNIO: a cerca alta de madeira do jogo (fencing_01_8/_9) fecha o estacionamento; prédios ao fundo; grama, calçada, grade de ferro preta e a rua na frente.
export function condominio(x0, z0) {
  const C = cena(x0, z0), W3 = i => T01('walls_commercial_03', i);
  C.chao(PISO.asfalto, -28, -4, 28, -1, { y: .021 }); C.chao(CONCRETO, -28, -16, 28, -5, { y: .02 });
  C.chao(PISO.grama, -28, 0, 28, 3, { seed: 7 }); C.chao(CONCRETO, -28, 4, 28, 5, { y: .022 }); C.chao(PISO.asfalto, -28, 6, 28, 12, { y: .02 }); C.chao(CONCRETO, -28, 13, 28, 18, { y: .02 });
  for (let i = -26; i <= 26; i += 3) C.chao('street_trafficlines_01_8', i, -4, i, -2, { y: .031 });   // vagas do estacionamento
  for (let i = -28; i <= 28; i++) C.parede('N', 'fencing_01_' + (((i % 2) + 2) % 2 === 0 ? 8 : 9), i, 0);   // muro de tábuas (print do Jose)
  for (let i = -28; i <= 28; i++) C.parede('N', 'fencing_01_1', i, 5);   // grade de ferro preta
  // prédios do condomínio/centro atrás do estacionamento
  [[-28, -17, W3(1), W3(9), 3], [-14, -5, W3(17), W3(25), 3], [-2, 8, W3(1), W3(9), 3], [11, 28, W3(49), W3(57), 3]].forEach(([a, b, p, j, n]) => {
    for (let i = a; i <= b; i++) for (let a2 = 0; a2 < n; a2++) C.parede('N', (i - a) % 2 ? j : p, i, -4, { y: WALL_H * a2 });
    fundoEscuro(C, a, b, -4.74, WALL_H * n - .1); C.chao(PISO.telhado, a, -10, b, -5, { y: WALL_H * n + .02, tint: '#8f8579' }); });
  C.obj('trashcontainers_01_8', -11, -2, { w: .9, d: .9 }); C.obj('trashcontainers_01_12', 1, -2, { w: .9, d: .9 }); C.obj('trashcontainers_01_11', 10, -2, { w: .9, d: .9 });
  [[-16, -2], [-3.5, -2.4], [6.5, -2.2], [17, -2]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k));
  [[-15, 0], [-10, 3.4], [7, -.2], [13, 3.2], [-21, 2.8]].forEach(([i, j], k) => C.obj('f_bushes_1_' + [100, 103, 105, 101, 100][k], i, j, { w: .45, d: .45 }));
  posto(C, [[-16, 4.6], [14, 4.6]]);
  lixo(C, [['trash_01_27', -9, .5], ['d_trash_1_9', -6, 2.6], ['trash_01_24', -4, .3], ['d_trash_1_13', -1, 3.1], ['trash_01_33', 3, 2.9], ['d_trash_1_0', 5, .6], ['trash_01_18', -2.4, 4.1],
    ['d_trash_1_9', 1.5, 3.8], ['trash_01_27', -12, 2.2], ['d_trash_1_13', 9, 2.0], ['trash_01_24', -5, 6.8], ['d_trash_1_0', 4, 7.4], ['trash_01_33', -14, .8]]);
  return { C, at: C.at };
}

// PRAÇA: caminho de pedra no meio do parque, chafariz, bancos, brinquedos, grade de ferro e árvores.
export function praca(x0, z0) {
  const C = cena(x0, z0), P = i => T01('location_community_park_01', i);
  C.chao(PISO.grama, -24, -14, 24, 14, { seed: 13 });
  C.chao(PEDRA, -24, 0, 24, 1, { y: .022 }); C.chao(PEDRA, -3, -4, 1, -1, { y: .021 });
  C.chao(PISO.terra, 5, -5, 11, -2, { y: .018, seed: 4 });   // areia do parquinho
  for (let i = -24; i <= 24; i++) if (i < -2 || i > 0) C.parede('N', 'fencing_01_1', i, -6);
  C.obj(P(48), -1, -2.6, { w: 1.3, d: 1.3 });
  C.obj(P(17), 6, -3.4, { w: 1.1, d: .8 }); C.obj(P(21), 9, -3, { w: 1, d: 1 }); C.obj(P(49), 11.5, -3.6, { w: .9, d: .9 });
  [[-8, -1], [-5, -1], [3.4, -1], [13, -1]].forEach(([i, j]) => C.obj('furniture_seating_outdoor_01_32', i, j - .1, { w: .8, d: .5 }));
  C.obj('trashcontainers_01_21', -6.6, -1, { w: .4, d: .4 }); C.obj('trashcontainers_01_21', 4.8, -1, { w: .4, d: .4 });
  posto(C, [[-11, -1.2], [8, -1.2]]);
  [[-13, -4], [-9, -4], [-6, -3.4], [3.4, -5], [14, -4], [-15, -9], [-7, -9], [1, -9], [8, -9], [15, -9], [-11, 6], [-2, 8], [7, 6], [13, 5], [-15, 4]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k));
  [[-11, -2], [-7, -5], [-4, -5], [2.4, -3.6], [4, -3], [-10, 3], [-5, 3.6], [1, 3.2], [5, 4], [10, 3], [-1, 5]].forEach(([i, j], k) => C.obj('f_bushes_1_' + [100, 101, 103, 105, 108, 111][k % 6], i, j, { w: .55, d: .55 }));
  for (let k = 0; k < 90; k++) { const i = (R(k + 3) - .5) * 34, j = (R(k + 50) - .5) * 18; if (j > -1.2 && j < 2.2) continue; C.placa('e_newgrass_1_' + [40, 41, 42, 43, 16, 17, 18, 64, 65, 66][k % 10], i, j); }
  lixo(C, [['trash_01_27', -4, 2.1], ['d_trash_1_9', 2, -.6], ['trash_01_33', 7, 2.3], ['d_trash_1_13', -9, .4], ['trash_01_24', 11, -.3]]);
  return { C, at: C.at };
}

// ACADEMIA: sala com parede de blocos e janelas, piso emborrachado, tatames, esteiras na parede do fundo e bancos de supino na lateral.
export function academia(x0, z0) {
  const C = cena(x0, z0), W3 = i => T01('walls_commercial_03', i), S1 = i => T01('recreational_sports_01', i);
  C.chao(PISO.grama, -10, -10, 18, 16, { seed: 17 }); C.chao(S1(22), 0, 0, 11, 9, { y: .02 });
  const JN = [2, 5, 8], JW = [2, 6];
  for (let i = 0; i <= 11; i++) C.parede('N', W3(JN.includes(i) ? 25 : 17), i, 0);
  for (let j = 0; j <= 9; j++) C.parede('W', W3(JW.includes(j) ? 24 : 16), 0, j);
  JN.forEach(i => C.parede('N', 'fixtures_windows_01_17', i, 0, { off: .02 })); JW.forEach(j => C.parede('W', 'fixtures_windows_01_16', 0, j, { off: .02 }));   // regra 4.8: vão com janela
  for (let i = -3; i <= 14; i++) C.parede('N', 'fencing_01_1', i, -4);
  [[1, -3], [6, -5], [10, -3], [-4, 2], [-5, 7]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k));
  // 10/12 (Jose: "elementos quebrados pela metade, posicionamento ruim, faltam halteres, bancos"): cada aparelho do jogo ocupa 2 ladrilhos e agora
  // vai com as DUAS metades num desenho só. Esteiras em fila na parede do fundo (frente S), bancos na parede W (frente E) e a segunda fila de bancos à direita
  const par = (a, b, eixoX, i, j) => C.junto([[S1(a), 0, 0], [S1(b), eixoX ? 1 : 0, eixoX ? 0 : 1]], i, j);
  [2.2, 4.2, 6.2, 8.2].forEach(i => par(39, 38, false, i, .05));   // esteiras
  [2.4, 4.8, 7.2].forEach(j => par(42, 43, true, .1, j));          // bancos de supino na parede W
  [2.4, 5.6].forEach(j => par(41, 40, false, 9.6, j));             // bancos à direita
  [[3, 4], [5, 4], [3, 7]].forEach(([i, j]) => { C.chao(S1(35), i, j, i, j, { y: .03 }); C.chao(S1(34), i, j + 1, i, j + 1, { y: .03 }); });   // colchonetes inteiros
  // halteres e barras do jogo (malhas das armas DumbBell e BarBell), em fileiras no chão
  const ferro = (n, x, z, ry) => solto(C, PZ.weapon(n, n), x, .045, z, { deita: true, ry });
  [0, 1, 2, 3, 4].forEach(k => { ferro('w_dumbbell', 6.6 + k * .42, 7.6, .1); ferro('w_dumbbell', 6.6 + k * .42, 8.3, -.15); });
  ferro('w_dumbbell', 4.4, 6.7, 1.2); ferro('w_dumbbell', 4.75, 6.9, .4);
  [[1.9, 3.5], [1.9, 5.9], [6.9, 4.4], [6.9, 5.1]].forEach(([x, z]) => ferro('w_barbell', x, z, Math.PI / 2));
  C.obj('vegetation_indoor_01_0', 10.8, .1, { w: .6, d: .6 }); C.obj('trashcontainers_01_21', .1, .1, { w: .4, d: .4 });
  C.parede('N', 'walls_decoration_01_105', 4, 0, { off: .015 }); C.parede('W', 'walls_decoration_01_52', 0, 4, { off: .015 });
  lixo(C, [['trash_01_27', 6.6, 2.4], ['d_trash_1_9', 2.2, 7.4], ['d_trash_1_13', 10.4, 8.2]]);
  return { C, at: C.at };
}

// ESTRADA: saída da cidade no meio da mata — faixa dupla, acostamento de terra, barreiras e cones de bloqueio, floresta dos dois lados.
export function estrada(x0, z0) {
  const C = cena(x0, z0), D = i => T01('street_decoration_01', i);
  C.chao(PISO.grama, -30, -16, 30, 16, { seed: 31 });
  C.chao(PISO.terra, -30, -1, 30, -1, { y: .018, seed: 2 }); C.chao(PISO.terra, -30, 4, 30, 4, { y: .018, seed: 5 });
  C.chao(PISO.asfalto, -30, 0, 30, 3, { y: .022 });
  C.chao('street_trafficlines_01_26', -30, 2, 30, 2, { y: .032 }); C.chao('street_trafficlines_01_30', -30, 1, 30, 1, { y: .032 });
  [[-12, -.1], [-9.5, -.1], [-11, 3.2]].forEach(([i, j]) => C.obj(D(28), i, j, { w: .95, d: .4 }));
  [[-7, .2], [-6, 2.9], [3, -.3], [9, 3.4]].forEach(([i, j]) => C.obj(D(26), i, j, { w: .35, d: .35 }));
  C.obj(D(27), -4, -.2, { w: .4, d: .4 });
  const tr = (i, j, k) => { const t = k % 3; if (t === 0) arvore(C, i, j, 'verao', k); else C.placa(t === 1 ? 'e_canadianhemlock_1_' + (k % 2 ? 3 : 2) : 'e_virginiapine_1_' + (k % 2 ? 3 : 2), i, j); };
  for (let k = 0; k < 46; k++) tr(-28 + k * 1.25 + (R(k) - .5) * .8, -2.4 - R(k + 20) * 1.6, k);
  for (let k = 0; k < 34; k++) tr(-28 + k * 1.7 + R(k + 40), -7.5 - R(k + 60) * 4, k + 1);
  for (let k = 0; k < 24; k++) tr(-28 + k * 2.4 + R(k + 80), 7.6 + R(k + 90) * 4, k + 2);
  for (let k = 0; k < 34; k++) C.obj('f_bushes_1_' + [100, 101, 103, 105, 108, 111, 114][k % 7], -27 + k * 1.65 + (R(k + 7) - .5), k % 2 ? -2.2 - R(k + 8) * .6 : 5.6 + R(k + 9) * .8, { w: .55, d: .55 });
  for (let k = 0; k < 130; k++) { const i = (R(k + 301) - .5) * 52, j = k % 2 ? -1.2 - R(k + 302) * 4 : 4.4 + R(k + 303) * 4; C.placa('e_newgrass_1_' + [40, 41, 42, 43, 16, 17, 18, 64, 65, 66][k % 10], i, j); }
  lixo(C, [['trash_01_27', -8, 1], ['d_trash_1_9', -3, 3.4], ['trash_01_33', 2, .1], ['d_trash_1_13', 7, 2.6], ['d_trash_1_0', 12, .4], ['trash_01_24', -14, 2.2]]);
  return { C, at: C.at };
}

// ---------- lago (EP30, 29/11) — lugar fixo da pesca (canal/lugares-de-gravacao.md) ----------
// Só sprites do jogo no chão e na vegetação: relva e terra (blends_natural_01), capim (e_newgrass_1), plantas (d_plants_1), pedras/galhos (d_generic_1),
// arbustos (f_bushes_1) e árvores (e_*). Água: plano na cor da água do jogo (a água da B42 é desenhada por shader; não há sprite de água no repo).
// Píer e juncos: fora até haver o sprite original. Margem na borda N do ladrilho j = 0; água em j < 0; personagem em (0, 1) olhando a água (−z).
export function lago(x0, z0, o = {}) {
  const C = cena(x0, z0), R2 = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
  const AGUA = '#3f7f9e';
  C.chao(PISO.grama, -22, 0, 22, 16, { seed: 30 });                       // margem de cá
  C.chao(PISO.terra, -22, 0, 22, 0, { y: .02, seed: 31 });                // barranco de terra rente à água
  [-6, -5, 3, 4, 5].forEach(i => C.chao(PISO.terra, i, 1, i, 1, { y: .02, seed: 32 + i }));   // terra pisada onde se pesca
  C.chao(PISO.grama, -22, -30, 22, -7, { seed: 33 });                    // margem de lá
  C.chao(PISO.terra, -22, -7, 22, -7, { y: .02, seed: 34 });             // barranco de lá
  // ÁGUA (v3, 29/11): textura procedural no lugar do plano liso — ondas, raso claro junto à margem, reflexo escuro da mata de lá, brilho que corre
  const cv2 = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const tile = (x, w, h, fn) => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { x.save(); x.translate(dx, dy); fn(); x.restore(); } };
  const baseTex = cv2(512, 512, (x, w, h) => { x.fillStyle = '#c9d6d8'; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 520; k++) { const px = R2(k) * w, py = R2(k + 900) * h, L = 18 + R2(k + 40) * 70, claro = R2(k + 77) > .55;
      tile(x, w, h, () => { x.fillStyle = claro ? 'rgba(255,255,255,' + (.05 + R2(k + 5) * .1) + ')' : 'rgba(40,70,80,' + (.04 + R2(k + 6) * .06) + ')'; x.beginPath(); x.ellipse(px, py, L, 1.6 + R2(k + 8) * 2.6, (R2(k + 9) - .5) * .08, 0, 6.29); x.fill(); }); } });
  baseTex.repeat.set(7, 1.4);
  const glintTex = cv2(512, 256, (x, w, h) => { x.clearRect(0, 0, w, h);
    for (let k = 0; k < 190; k++) { const px = R2(k + 300) * w, py = R2(k + 330) * h, L = 3 + R2(k + 350) * 9;
      tile(x, w, h, () => { const g = x.createLinearGradient(px - L, 0, px + L, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,' + (.35 + R2(k + 360) * .5) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(px - L, py, L * 2, 1.6 + R2(k + 370) * 1.4); }); } });
  glintTex.repeat.set(8, 1.6);
  const glintTex2 = glintTex.clone(); glintTex2.needsUpdate = true; glintTex2.repeat.set(5, 1.1);
  // faixa de profundidade: raso claro-esverdeado na margem de cá, mais fundo no meio, reflexo escuro da mata na margem de lá (v = 1 é o lado de lá)
  const prof = cv2(1024, 256, (x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0);
    g.addColorStop(0, 'rgba(140,170,140,.30)'); g.addColorStop(.06, 'rgba(120,165,155,.26)'); g.addColorStop(.16, 'rgba(100,150,155,.14)'); g.addColorStop(.3, 'rgba(10,40,60,.18)'); g.addColorStop(.6, 'rgba(10,50,70,.28)'); g.addColorStop(.82, 'rgba(18,48,42,.55)'); g.addColorStop(1, 'rgba(8,24,20,.85)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 90; k++) { const px = R2(k + 500) * w, ww = 6 + R2(k + 520) * 18, hh = 20 + R2(k + 540) * 70; tile(x, w, h, () => { const gg = x.createLinearGradient(0, 0, 0, hh); gg.addColorStop(0, 'rgba(6,22,18,' + (.1 + R2(k + 560) * .2) + ')'); gg.addColorStop(1, 'rgba(6,22,18,0)'); x.fillStyle = gg; x.fillRect(px, 0, ww, hh); }); } });
  prof.wrapS = THREE.ClampToEdgeWrapping; prof.wrapT = THREE.ClampToEdgeWrapping;
  const LW = 6.2, mAg = new THREE.MeshLambertMaterial({ color: AGUA, map: baseTex, emissive: '#16424f', emissiveIntensity: .35 }), corAg = mAg.color.clone();
  const ag = new THREE.Mesh(new THREE.PlaneGeometry(45, LW), mAg); ag.rotation.x = -Math.PI / 2; ag.position.set(0, .015, -LW / 2 - .05); ag.receiveShadow = true; C.G.add(ag);
  const cam2 = (tex, op, y, blend) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(45, LW), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, blending: blend || THREE.NormalBlending })); m.rotation.x = -Math.PI / 2; m.position.set(0, y, -LW / 2 - .05); C.G.add(m); return m; };
  cam2(prof, 1, .02); const gl1 = cam2(glintTex, .2, .03, THREE.AdditiveBlending), gl2 = cam2(glintTex2, .2, .032, THREE.AdditiveBlending);
  // MARGEM (v4): faixa de lama molhada (escura) do lado da terra, areia rasa do lado da água e linha de espuma irregular; tudo acompanha a luz (L.luz)
  const margTex = cv2(1024, 128, (x, w, h) => { x.clearRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(150,175,140,0)'); g.addColorStop(.3, 'rgba(160,178,140,.38)'); g.addColorStop(.5, 'rgba(205,212,195,.16)'); g.addColorStop(.56, 'rgba(58,44,30,.5)'); g.addColorStop(.8, 'rgba(58,44,30,.28)'); g.addColorStop(1, 'rgba(58,44,30,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 140; k++) { const px = R2(k + 1000) * w, py = h * (.44 + R2(k + 1040) * .1), L = 10 + R2(k + 1080) * 38; tile(x, w, h, () => { x.fillStyle = 'rgba(255,255,255,' + (.07 + R2(k + 1120) * .14) + ')'; x.beginPath(); x.ellipse(px, py, L, 1.6 + R2(k + 1160) * 3.2, 0, 0, 6.29); x.fill(); }); }
    for (let k = 0; k < 70; k++) { const px = R2(k + 1200) * w, py = h * (.58 + R2(k + 1240) * .22), L = 8 + R2(k + 1280) * 26; tile(x, w, h, () => { x.fillStyle = 'rgba(30,22,14,' + (.15 + R2(k + 1320) * .2) + ')'; x.beginPath(); x.ellipse(px, py, L, 2 + R2(k + 1360) * 3, 0, 0, 6.29); x.fill(); }); } });
  margTex.wrapS = THREE.RepeatWrapping; margTex.wrapT = THREE.ClampToEdgeWrapping; margTex.repeat.set(3, 1);
  const mMarg = new THREE.MeshBasicMaterial({ map: margTex, transparent: true, depthWrite: false }), marg = new THREE.Mesh(new THREE.PlaneGeometry(45, 1.5), mMarg); marg.rotation.x = -Math.PI / 2; marg.position.set(0, .05, -.02); C.G.add(marg);
  const mFar = mMarg.clone(); const margF = new THREE.Mesh(new THREE.PlaneGeometry(45, 1.5), mFar); margF.rotation.set(-Math.PI / 2, 0, Math.PI); margF.position.set(0, .05, -LW - .08); C.G.add(margF);
  const tintOver = [mMarg, mFar];
  const brilho = [];
  // NÉVOA (v3): camadas baixas de bruma sobre a água e a margem, que andam devagar (a névoa do jogo é um véu baixo e leitoso, não só distância)
  const nevTex = cv2(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h);
    for (let k = 0; k < 70; k++) { const px = R2(k + 600) * w, py = R2(k + 640) * h, r = 50 + R2(k + 680) * 110;
      tile(x, w, h, () => { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(235,240,240,' + (.16 + R2(k + 7) * .2) + ')'); g.addColorStop(1, 'rgba(235,240,240,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.29); x.fill(); }); } });
  const bancos = [[-9, 10, .9, 14, 5.5, .26], [7, 10, -.6, 12, 5, .24], [-2, 4, .5, 14, 6, .22], [5, -3, -.45, 16, 6.5, .36], [-8, -6, .7, 16, 6.5, .34], [0, 14, -.3, 18, 7, .18]].map(([x0, y0, v, w, h, op], k) => { const t = nevTex.clone(); t.needsUpdate = true; t.repeat.set(1.2, .6); t.offset.set(k * .17, k * .23);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, depthTest: false })); m.renderOrder = 5; m.visible = false; m.userData = { x0, y0, v, op, k }; C.G.add(m); return m; });
  const DIRC = OLHO.clone(), RGT = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), DIRC).normalize(), UPC = new THREE.Vector3().crossVectors(DIRC, RGT).normalize(), QC = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), DIRC);
  const bruma = [[.12, 1], [.45, -.7], [.9, .5], [1.5, -.4]].map(([y, v], k) => { const t = nevTex.clone(); t.needsUpdate = true; t.repeat.set(2.2 + k * .5, 1.1 + k * .2);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, y, -3); m.userData = { v, k }; m.visible = false; C.G.add(m); return m; });
  // ondulações (onde há peixe): anéis que abrem e somem, no ponto fixo da pescaria
  const ONDA = o.ondas || [[-.4, -2.7], [1.6, -3.7], [-2.2, -4.7]];
  const aneis = ONDA.flatMap(([i, j], q) => [0, 1, 2].map(n => { const m = new THREE.Mesh(new THREE.RingGeometry(.92, 1, 32), new THREE.MeshBasicMaterial({ color: '#d6eef8', transparent: true, opacity: 0, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(i, .035, j); m.userData = { q, n }; C.G.add(m); return m; }));
  // pedras e galhos na beira; capim alto e plantas da margem (sem tapar o ponto de pesca: i −2..2, j 0..3 livre)
  [[-3.4, .3, 24], [3.2, .2, 24], [-7.5, .4, 24], [8.6, .3, 24], [6, .5, 20], [-9.5, .5, 21]].forEach(([i, j, n]) => C.placa('d_generic_1_' + n, i, j));
  const livre = (i, j) => Math.abs(i) < 2.6 && j < 3.6;
  const CAP = [24, 25, 26, 27, 28, 29, 48, 49, 50, 51];
  for (let k = 0; k < 70; k++) { const i = (R2(k) - .5) * 30, j = .2 + R2(k + 50) * 9; if (livre(i, j)) continue;
    const m = C.placa(k % 6 === 0 ? 'd_plants_1_' + [32, 33, 61, 62, 28][k % 5] : 'e_newgrass_1_' + CAP[k % CAP.length], i, j, { fz: .3 }); if (m) m.scale.multiplyScalar(.8 + R2(k + 9) * .4); }
  // capim baixo colado na água dos dois lados do ponto
  for (let k = 0; k < 16; k++) { const i = (k < 8 ? -3.2 - k * 1.6 : 3.2 + (k - 8) * 1.6) + (R2(k + 70) - .5) * .5; C.placa('e_newgrass_1_' + [40, 41, 42, 43][k % 4], i, .15, { fz: .2 }); }
  // ambientação junto ao ponto de pesca (v3): touceiras baixas nas bordas da terra pisada, pedras na beira, plantas dos lados
  for (let k = 0; k < 16; k++) { const i = (R2(k + 800) - .5) * 5.6, j = 2.4 + R2(k + 820) * 2.4; if (Math.abs(i) < 1.2 && j < 3) continue; const m = C.placa('e_newgrass_1_' + [40, 41, 42, 43][k % 4], i, j, { fz: .2 }); if (m) m.scale.multiplyScalar(.7 + R2(k + 840) * .5); }
  [[-2.1, .3, 24], [2.3, .25, 20], [-1.4, 3.4, 21]].forEach(([i, j, n]) => C.placa('d_generic_1_' + n, i, j));
  [[-3, 1.8, 32], [3.1, 2.1, 33], [-2.6, 3.3, 61], [2.8, 3.6, 62]].forEach(([i, j, n]) => C.placa('d_plants_1_' + n, i, j, { fz: .3 }));
  // arbustos e árvores: margem de cá nos lados; mata fechada na margem de lá (fundo nunca vazio)
  [[-7, 2.5], [-10, 4], [7.5, 2.8], [10.5, 4.5], [-12.5, 1.5], [12.5, 1.8]].forEach(([i, j], k) => C.obj(ARBUSTO[k % ARBUSTO.length], i, j, { w: .6, d: .6 }));
  const ARV = ['americanlinden', 'canadianhemlock', 'virginiapine', 'riverbirch'];
  const tronco = (n, i, j, s) => { const esc = .85 + R2(s) * .35, flip = R2(s + 1) < .5 ? -1 : 1;
    if (n === 'americanlinden' || n === 'riverbirch') { [C.placa(`e_${n}_1_3`, i, j), C.placa(`e_${n}_1_15`, i, j, { fz: .55 })].forEach(m => m && m.scale.set(esc * flip, esc, 1)); }
    else { const m = C.placa(`e_${n}_1_${s % 2 ? 3 : 2}`, i, j); if (m) m.scale.set(esc * flip, esc, 1); } };
  for (let k = 0; k < 26; k++) tronco(ARV[k % 4], -20 + k * 1.6 + (R2(k + 200) - .5) * .8, -8.6 - R2(k + 210) * 4, k + 220);
  for (let k = 0; k < 22; k++) tronco(ARV[(k + 2) % 4], -19 + k * 1.8 + (R2(k + 260) - .5), -13.5 - R2(k + 270) * 4, k + 280);   // segunda fileira (mata fechada)
  [[-11, 6], [-14, 3], [11.5, 6.5], [14.5, 3.5], [-8.5, 8.5], [9, 9]].forEach(([i, j], k) => tronco(ARV[(k + 1) % 4], i, j, k + 300));
  for (let k = 0; k < 20; k++) C.obj(ARBUSTO[k % ARBUSTO.length], -17 + k * 1.8 + (R2(k + 400) - .5), -7.8 + (R2(k + 410) - .5) * .4, { w: .55, d: .55 });
  for (let k = 0; k < 30; k++) C.placa('e_newgrass_1_' + CAP[k % CAP.length], -20 + k * 1.4 + (R2(k + 430) - .5) * .6, -7.3, { fz: .3 });   // capim na beira de lá
  // bolsa de equipamento no chão, ao lado do ponto (Bolsa de Viagem: malha e textura do jogo; o sobrevivente segue com a mochila dele nas costas)
  let BAG = null;
  if (o.mochila !== false) { const me = PZ.propMesh('bag_duffel', 'duffelbaggreen'), g = new THREE.Group(); g.add(me); me.rotation.x = -Math.PI / 2; me.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(me); me.position.y -= bb.min.y; g.position.set(1.35, .03, 1.55); g.rotation.y = -.7; me.castShadow = true; C.G.add(g); BAG = g; }
  // revisão 04/12 (Jose: "adicione uma pequena cabana, vista por fora, construída à mão de madeira"): cabana de toras do jogo (walls_logs),
  // 3×2 ladrilhos, fechada, com porta e janela na frente, telhado de tábua escura; lenha empilhada do lado (camping_01_32/_25)
  if (o.cabana !== false) { casaFora(C, -6, -4, 3, 4, { parede: 'toras', fechada: true, porta: -5, janelas: [-4], cortina: 'fixtures_windows_curtains_01_10', tetoTint: '#6b5236' });
    // revisão 04/12, 2ª (Jose: "tronco rachado exibindo metade e metades longe"): a caixa cortava o desenho da lenha rachada pela metade e a
    // outra pilha ficava do outro lado da cabana. As duas viram placa (desenho inteiro) e ficam juntas, encostadas na parede leste
    C.placa('camping_01_32', -3.2, 3.9); C.placa('camping_01_25', -2.3, 4.5);
    telhadoDuasAguas(C, -6, -4, 3, 4, '#5b4632'); }
  // 04/12 (Jose: "adicione uma caixa de pesca nessa área"): caixa de pesca do jogo (malha Tacklebox e textura Tacklebox1) no chão, no ponto de pesca
  let CAIXA = null;
  if (o.caixaPesca !== false) { CAIXA = PZ.propMesh('tacklebox', 'tacklebox1'); CAIXA.position.set(.1, .03, 1.2); CAIXA.rotation.y = .5; C.G.add(CAIXA); }
  // revisão 07/12 (Jose: "mais imersivo, bonito, detalhado, usando elementos do jogo"): só sprites do jogo — trilha de terra da cabana
  // ao ponto, fogueira de pedras apagada (camping_01_6) com tora de sentar, pedras grandes e juncos na beira, folhas no chão da mata,
  // capim/plantas em manchas nas duas margens e mata fechada nas bordas. Ponto de pesca (i −2.6..2.6, j < 3.6) e cabana ficam livres. { imersivo: false } = como era
  if (o.imersivo ?? true) {
    [[-5, 5], [-4, 5], [-3, 5], [-2, 4], [-1, 3], [0, 2], [-6, 5]].forEach(([i, j], k) => C.chao(PISO.terra, i, j, i, j, { y: .02, seed: 60 + k }));
    C.placa('camping_01_6', -8.2, 6.4); C.obj('camping_01_34', -7, 7.3, { w: .8, d: .5 }); C.placa('d_generic_1_50', -9.3, 5.6);
    [[-4.6, .1, 5, 1.6], [4.4, .05, 49, 1.4], [-11, .2, 49, 1.8], [10.5, .1, 5, 1.7], [-15.5, .3, 5, 1.5], [15, .2, 49, 1.5], [-5, -7.6, 5, 1.6], [6, -7.5, 49, 1.5]]
      .forEach(([i, j, n, e]) => { const m = C.placa('d_generic_1_' + n, i, j); if (m) m.scale.multiplyScalar(e); });
    for (let k = 0; k < 24; k++) { const i = (k < 12 ? -5 - k * 1.3 : 5 + (k - 12) * 1.3) + (R2(k + 1500) - .5) * .6;
      const m = C.placa('d_plants_1_' + [44, 45, 52, 53][k % 4], i, .35 + R2(k + 1520) * .4, { fz: .2 }); if (m) m.scale.multiplyScalar(.9 + R2(k + 1540) * .4); }
    const livreL = (i, j) => (Math.abs(i) < 3 && j < 5) || (i > -7.5 && i < -1.5 && j > 2 && j < 6) || (i > -10 && i < -6 && j > 5 && j < 8) || j < .8;
    enfeita(C, [-20, 2, 20, 14], { n: 70, seed: 71, livre: livreL });
    enfeita(C, [-20, -21, 20, -8.5], { n: 50, seed: 73, folhas: 70 });
    borda(C, [-21, -27, 21, 15], { seed: 75, aberto: (i, j) => j > -7 && j < 1 });
  }
  const L = { C, at: C.at, AGUA, ONDA, BAG, CAIXA,
    // agua(f, {ondas: 0..1}): anima brilho e ondulações; ondas = 0 → sem peixe no ponto
    agua(f, op = {}) { const t = f / 30, kO = op.ondas ?? 1;
      baseTex.offset.x = t * .006; baseTex.offset.y = t * .002; glintTex.offset.x = t * .02; glintTex2.offset.x = -t * .013; glintTex2.offset.y = t * .004;
      const d = clamp(window.LUZ_DIA ?? 1); mAg.emissiveIntensity = .35 * d; mAg.color.copy(corAg).multiplyScalar(.55 + .45 * d);   // brilho próprio e reflexo seguem a hora (21/12, EP60: água mais clara à noite)
      gl1.material.opacity = (.17 + .06 * Math.sin(t * .9)) * d; gl2.material.opacity = (.12 + .05 * Math.sin(t * 1.3 + 1)) * d;
      aneis.forEach(m => { const { n } = m.userData, a = (t * .45 + n / 3) % 1; m.scale.setScalar(.12 + a * .9); m.material.opacity = .55 * (1 - a) * kO; });
      return L; },
    cor(c) { corAg.set(c); mAg.color.copy(corAg); return L; },
    // luz(c): cor da luz nos ladrilhos (margem, relva, plantas) e nas faixas da margem — muda junto com amanhecer/entardecer/chuva/neblina
    luz(c) { tileLuz(c); tintOver.forEach(m => m.color.set(c)); prof.userData.t = c; return L; },
    // nevoa(f, k): k 0..1 — bruma baixa andando sobre o lago (0 = desliga)
    nevoa(f, k = 0, alvo = [0, 0]) { const t = f / 30; const ctr = new THREE.Vector3(alvo[0] - C.G.position.x, 0, alvo[1] - C.G.position.z);
      bancos.forEach(m => { const { x0, y0, v, op, k: q } = m.userData; m.visible = k > .01; const x = ((x0 + v * t * .8 + 14) % 28 + 28) % 28 - 14;
        m.position.copy(ctr).addScaledVector(RGT, x).addScaledVector(UPC, y0 * .55 + Math.sin(t * .3 + q) * .4).addScaledVector(DIRC, 6 - q); m.quaternion.copy(QC); m.material.opacity = k * op * Math.max(0, 1 - Math.abs(x) / 14);
        m.material.map.offset.x = t * .01 * v; });
      bruma.forEach(m => { m.visible = k > .01; m.material.opacity = k * (.5 - m.userData.k * .07); m.material.map.offset.x = t * .012 * m.userData.v; m.material.map.offset.y = t * .006 * m.userData.v; }); return L; } };
  return L;
}

// ---------- OFICINA DE METAL (EP40, 08/12, pedido do Jose; revisão 08/12, 2ª do Bruno): lugar fixo de gravações de METAL, FORJA, SOLDA, cerâmica/vidro (fornos) e armaduras (EP40–42) ----------
// Separada do pátio do couro/abate (fazenda): aqui não tem animal. Ferraria PRIMITIVA, no meio do mato (revisão 08/12: sem tijolo, janela, cerca de casa nem máquina industrial):
//  · muro de PEDRA do jogo (entity StoneWall do B42: walls_logs_97 N, _96 W; cópias walls_pedra_97/96 sem a coluna branca de 2 px da borda, que virava risco entre as peças) ao fundo (N) e à esquerda (W); frente e direita abertas para a câmera
//  · piso de terra batida; faixa de lajes de pedra (tilesandstone_01_53) sob as forjas e a bigorna
//  · fileira de forjas ENCOSTADA no muro N, na ordem do jogo e com 1 ladrilho de vão: primitiva, simples, avançada (grades de entity_forge_i/ii/iii, face S)
//  · bigorna no toco em frente à forja simples; bancadas rústicas do jogo (Mesa de Troncos crafted_02_90/91; Mesa Rústica crafted_04_108/109) na linha j = 4, longe do lugar do ferreiro;
//    pedra de amolar no canto direito; Fornalha Simples no canto esquerdo, junto da forja primitiva (revisão 2); barris abaixo dela; barris encostados no muro W
//  · lajes de pedra = piso principal (forjas, bigorna, bancadas) com uma faixa de Cascalho do jogo (blends_street_01_55) em volta; trilha de terra pelo capim até o terreiro do CARVÃO (poço, toras); queimado só colado no poço
//  · bordas: árvores, arbustos e capim do jogo em volta (borda/enfeita), mata atrás do muro
// Retorna { C, E: { ...posições (ladrilho i, j) das estações }, ANV, MF, MT, ML, RODA, BANC } (RODA/BANC = sprites da roda e da bancada da olaria; null com { olaria: false }). Sprites ORIGINAIS: crafted_01_* / crafted_02_* / crafted_04_* / walls_logs_9x (Tiles2x.pack).
export function oficinaMetal(x0, z0, o = {}) {
  const C = cena(x0, z0), N = 13, M = 5;
  const LAJE = ['floors_exterior_tilesandstone_01_53'], QUEI = ['floors_burnt_01_1', 'floors_burnt_01_2'];
  C.chao(PISO.grama, -14, -10, N + 14, 30, { seed: 5 });
  const CASC = ['blends_street_01_48', 'blends_street_01_53', 'blends_street_01_54', 'blends_street_01_55'];   // Chão de Cascalho do jogo (GravelFloor / saco de cascalho: blends_street_01_55 e variações)
  // olaria (09/12): ver o bloco OLARIA abaixo. Ligada, forja + ligação + olaria viram UMA base (pedra no centro, cascalho na borda)
  const olaria = o.olaria !== false, OI = 12, OJ = 8, ON = 12, OM = 10;   // olaria: ladrilhos i 12..24, j 8..18 (6ª revisão: desce até a mureta sul); ligação: i 14..19, j 0..7
  const CHANFRO = [[12, 6], [13, 6], [12, 7], [13, 7]];   // 6ª revisão: quina forja → olaria em reta (cascalho seguido em x = 11,5)
  // 5ª revisão (Bruno: "fidedigno ao jogo, nada fora do jogo"): o jogo não tem mureta de pedra baixa. Muro do lado da câmera é desenhado como o jogo faz
  // no corte (cutaway): só a faixa de baixo do StoneWall, com a altura do molde do jogo (z_templates_wallcutaways_4/5: 20 px do desenho)
  const CORTE = { h: 20 * PX_Y };
  const BASE = [[0, 0, N, M], [N + 1, 0, 19, 7], [OI, OJ, OI + ON, OJ + OM], ...CHANFRO.map(([i, j]) => [i, j, i, j])], naBase = (i, j) => BASE.some(([a, b, c, d]) => i >= a && i <= c && j >= b && j <= d);
  if (!olaria) {
    C.chao(CASC, 0, 0, N, M, { seed: 7, y: .016 });                            // revisão 3: cascalho só numa faixa em volta das lajes
    C.chao(LAJE, 1, 1, N - 1, M - 1, { y: .02 });                                 // lajes de pedra = piso principal: forjas, bigorna e bancadas
  } else for (let i = 0; i <= OI + ON; i++) for (let j = 0; j <= OJ + OM; j++) {   // borda = ladrilho com vizinho fora da base (8 vizinhos)
    if (!naBase(i, j)) continue;
    let borda = false; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (!naBase(i + a, j + b)) borda = true;
    if (borda) C.chao(CASC, i, j, i, j, { seed: 7 + i * 31 + j * 7, y: .016 }); else C.chao(LAJE, i, j, i, j, { y: .02 });
  }
  [[6, 6], [6, 7], [7, 8], [7, 9], [6, 10], [6, 11]].forEach(([i, j], k) => C.chao(PISO.terra, i, j, i, j, { y: .016, seed: 20 + k }));   // trilha de terra pelo capim até o carvão
  C.chao(PISO.terra, 3, 12, 10, 17, { seed: 3, y: .016 });                     // terreiro do carvão (terra batida)
  [[5, 14], [8, 15], [7, 12]].forEach(([i, j], k) => C.chao(QUEI[k % 2], i, j, i, j, { y: .02, op: .55 }));   // um pouco de chão queimado, só junto do poço
  const J1 = 1, f = 'crafted_';
  // muro de pedra (StoneWall do jogo): muro N ao fundo e muro W à esquerda, encontrando-se no canto
  for (let i = 0; i <= (olaria ? 19 : N); i++) C.parede('N', 'walls_pedra_97', i, 0, { off: (i % 2) * .004 });   // com olaria: segue até a ligação   // (o canto _98 numa peça só cortava a face W: muro W começa no ladrilho 0)
  for (let j = 0; j <= M; j++) C.parede('W', 'walls_pedra_96', 0, j, { off: (j % 2) * .004 });
  const E = { f1: { i: 2, j: J1 }, f2: { i: 6, j: J1 }, f3: { i: 10, j: J1 }, bigorna: { i: 6, j: 3 }, amolar: { i: 13, j: 1 }, fornalha: { i: 1, j: 1 }, mesaFerro: { i: 3, j: 4 }, mesaTrabalho: { i: 11, j: 4 }, mesaLivros: { i: 8, j: 4 },
    poco: { i: 6, j: 13.5 }, barris: { i: 1, j: 3 }, toras: { i: 9.5, j: 15 } };
  const T = (n, i, j) => C.obj(n, i, j, { w: 1, d: 1, solida: true });
  // forjas do jogo (grade face S de cada entity_forge_*): peças em ladrilhos vizinhos, sem folga
  T(f + '01_61', 2, J1); T(f + '01_20', 3, J1);                                         // primitiva: anel de pedra com brasa + bigorna de pedra
  T(f + '01_42', 5, J1); T(f + '01_116', 6, J1); T(f + '01_38', 7, J1);                 // simples: forno de pedra + torre da chaminé + balde
  T(f + '02_26', 9, J1); T(f + '02_27', 10, J1); C.obj(f + '02_33', 11, J1, { w: 1, d: 1 }); T(f + '01_35', 9, J1 + 1); T(f + '01_55', 9, J1 + 2);   // avançada: torre + fole grande + bigorna + balde (fole sem 'solida': o vão do desenho virava quadrado preto no chão)
  const ANV = C.obj('crafted_01_18', E.bigorna.i, E.bigorna.j, { w: .72, d: .58 });        // bigorna de ferreiro no toco (caixa da largura do desenho: .5 cortava a ponta do chifre)
  C.obj('crafted_01_16', E.fornalha.i, E.fornalha.j, { w: 1, d: 1 });                     // Fornalha Simples (entity Smelting_Furnace, face S): funde o ferro; não leva bigorna
  C.obj('crafted_01_120', E.amolar.i, E.amolar.j, { w: .7, d: .7 });                      // pedra de amolar (entity Grindstone, face S)
  C.obj('crafted_02_48', E.barris.i, E.barris.j, { w: .7, d: .7 }); C.obj('crafted_02_51', E.barris.i, E.barris.j + 1, { w: .7, d: .7 });   // barris
  // bancadas do jogo (2 ladrilhos ao longo de i, face S): ferro (à esquerda da bigorna) = Mesa de Troncos; livros (à direita, perto) = Mesa de Troncos; trabalho (canto direito) = Mesa Rústica
  const mesa = (a, b, i, j) => [C.obj(a, i, j, { w: 1, d: 1 }), C.obj(b, i + 1, j, { w: 1, d: 1 })];   // caixa do ladrilho inteiro: o desenho ocupa a largura toda (menor cortava as pontas e a emenda)
  const MF = mesa('crafted_02_90', 'crafted_02_91', E.mesaFerro.i, E.mesaFerro.j);
  const MT = mesa('crafted_04_108', 'crafted_04_109', E.mesaTrabalho.i, E.mesaTrabalho.j);
  const ML = mesa('crafted_02_90', 'crafted_02_91', E.mesaLivros.i, E.mesaLivros.j);
  // terreiro do carvão: poço (2×2: 124 125 / 126), pilha de toras, barril de água e banco
  C.placa('crafted_01_124', E.poco.i, E.poco.j + 1); C.placa('crafted_01_125', E.poco.i + 1, E.poco.j + 1); C.placa('crafted_01_126', E.poco.i + 1, E.poco.j);
  if (o.olaria === false) for (let k = 0; k < 4; k++) C.placa('camping_01_32', E.toras.i + (k % 2) * .5, E.toras.j + Math.floor(k / 2) * .6);   // EP40 (aprovado) intacto
  else { C.placa('camping_01_32', Math.floor(E.toras.i), E.toras.j); C.placa('camping_01_34', Math.floor(E.toras.i) + 1, E.toras.j); }   // 6ª revisão: 1 pilha por ladrilho (antes 4 meio-sobrepostas, toras se cruzavam)
  C.obj('carpentry_02_52', 3.8, 14.2, { w: .7, d: .7 });   // (revisão: sem o caixote carpentry_02_16, que aparecia cortado como um armário) C.obj('carpentry_02_68', 4.6, 16.4, { w: .9, d: .9 });
  // ---------- OLARIA (09/12, anotação do Jose na Central: "área de trabalho de olaria/barro na área marcada, SEM ALTERAR o que já existe da forja") ----------
  // 2º setor, a sudeste da forja, no MESMO padrão dela (harmonia): muro de pedra N e W (o muro W é a divisão com a forja), faixa de cascalho e lajes de pedra;
  // ligado à forja por uma trilha de terra pelo capim. Estações = entities do jogo (media/scripts/generated/entities/pottery/workstations, grade face S:
  // 1ª linha em j, 2ª em j + 1; nomes do Translate/PTBR): Forno Avançado (Kiln_Large: crafted_01_58 / _57) e Forno Primitivo (Kiln_Small: _56) encostados no muro,
  // como as forjas; Prensa Manual (Hand_Press: _72) no canto direito; Roda de Oleiro Simples (Pottery_Wheel: _65 / _64) e Bancada de Cerâmica (Pottery_Bench: _69 / _68) no meio,
  // como a bigorna e as bancadas; barris de água (o barro pede água) abaixo do Forno Avançado. { olaria: false } = como era (EP40, aprovado).
  let RODA = null, BANC = null;
  if (olaria) {
    C.chao(PISO.grama, N + 15, -10, N + 19, 30, { seed: 6 });                                      // grama a mais a leste (a mata da olaria passa do gramado antigo)
    // revisão 09/12 (rascunho do Bruno no mapa): sem muro W da olaria nem o começo do muro N dela; muro de pedra contínuo:
    // N da forja até i 19, desce em x = 19.5 (borda W dos ladrilhos i 20, j 0..7) e segue como muro N da olaria (i 20..24).
    // 2ª revisão: ligação mais larga (i 14..19) para o caminho entre as áreas aparecer na frente do muro que desce
    // o trecho que desce fica do lado da câmera: cortado como o jogo corta (CORTE), a junção fica à vista na isométrica
    for (let j = 0; j <= 7; j++) C.parede('W', 'walls_pedra_96', 20, j, { ...CORTE, off: (j % 2) * .004 });
    for (let i = 20; i <= OI + ON; i++) C.parede('N', 'walls_pedra_97', i, OJ, { off: (i % 2) * .004 });
    Object.assign(E, { fornoAvancado: { i: 20, j: 9 }, fornoPrimitivo: { i: 23, j: 9 }, prensa: { i: 23, j: 12 }, roda: { i: 15, j: 12 }, bancadaCeramica: { i: 20, j: 12 }, barrisOlaria: { i: 13, j: 15 } });
    C.obj(f + '01_58', E.fornoAvancado.i, E.fornoAvancado.j, { w: 1, d: 1 }); T(f + '01_57', E.fornoAvancado.i, E.fornoAvancado.j + 1);   // chaminé sem 'solida' (vão do desenho)
    T(f + '01_56', E.fornoPrimitivo.i, E.fornoPrimitivo.j);
    C.obj(f + '01_72', E.prensa.i, E.prensa.j, { w: 1, d: 1 });
    RODA = [C.obj(f + '01_65', E.roda.i, E.roda.j, { w: 1, d: 1 }), C.obj(f + '01_64', E.roda.i, E.roda.j + 1, { w: 1, d: 1 })];
    BANC = [C.obj(f + '01_69', E.bancadaCeramica.i, E.bancadaCeramica.j, { w: 1, d: 1 }), C.obj(f + '01_68', E.bancadaCeramica.i, E.bancadaCeramica.j + 1, { w: 1, d: 1 })];
    C.obj('crafted_02_48', E.barrisOlaria.i, E.barrisOlaria.j, { w: .7, d: .7 }); C.obj('crafted_02_51', E.barrisOlaria.i, E.barrisOlaria.j + 1, { w: .7, d: .7 });
    // 7ª revisão: mesas do jogo entre as estações (Mesa de Troncos crafted_02_88..91, Mesa Rústica crafted_04_108..111; face S = ao longo de i, face E = ao longo de j)
    const mesaE = (a, b, i, j) => [C.obj(a, i, j, { w: 1, d: 1 }), C.obj(b, i, j + 1, { w: 1, d: 1 })];
    Object.assign(E, { mesaSecagem: { i: 19, j: 16 }, mesaModelagem: { i: 17, j: 12 }, mesaPrensa: { i: 23, j: 14 }, mesaBarro: { i: 15, j: 16 } });
    mesa('crafted_04_108', 'crafted_04_109', E.mesaSecagem.i, E.mesaSecagem.j);        // peças secando antes da queima (regra: ≥ 1 ladrilho livre entre estações e mesas)
    mesa('crafted_02_90', 'crafted_02_91', E.mesaModelagem.i, E.mesaModelagem.j);      // entre a Roda e a Bancada de Cerâmica
    mesaE('crafted_04_111', 'crafted_04_110', E.mesaPrensa.i, E.mesaPrensa.j);         // ao lado da Prensa, contra a mureta leste
    mesa('crafted_02_90', 'crafted_02_91', E.mesaBarro.i, E.mesaBarro.j);              // preparo do barro, junto dos barris
  }
  // 3ª revisão (rascunho do Bruno): com olaria, o pátio inteiro (forja, ligação, olaria e terreiro do carvão) fica fechado pelo StoneWall do jogo:
  // oeste (x = -0.5, lado do fundo) inteiro, como o muro W da forja; sul (z = 18.5) e leste (x = 24.5), do lado da câmera, cortados como o jogo (CORTE).
  // Sem capim/árvore dentro e a mata a 3 ladrilhos. (4ª revisão de capeamento/pilaretes removida: não existe no jogo.)
  const dentro = (i, j, m = 0) => i > -.5 - m && i < 24.5 + m && j > -.5 - m && j < 18.5 + m && !(i > 19.5 + m && j < 7.5 - m);
  if (olaria) {
    for (let j = M + 1; j <= 18; j++) C.parede('W', 'walls_pedra_96', 0, j, { off: (j % 2) * .004 });
    for (let i = 0; i <= 24; i++) C.parede('N', 'walls_pedra_97', i, 19, { ...CORTE, off: (i % 2) * .004 });
    for (let j = OJ; j <= 18; j++) C.parede('W', 'walls_pedra_96', 25, j, { ...CORTE, off: (j % 2) * .004 });
  }
  // natureza em volta (só sprites do jogo): mata atrás do muro e nas laterais, capim/plantas em manchas fora das áreas de trabalho
  if (!olaria) {
    const livre = (i, j) => (i > -1 && i < N + .8 && j > -.8 && j < M + 1) || (i > 5 && i < 8 && j > 5 && j < 12) || (i > 2.2 && i < 11 && j > 11.2 && j < 17.8);
    enfeita(C, [-5, -3, N + 5, 20], { n: 90, seed: 41, livre });
    enfeita(C, [-6, -9, N + 6, -1.5], { n: 40, seed: 43, folhas: 30 });
    borda(C, [-5, -4.5, N + 5, 21], { seed: 45 });
    [[-2.5, 7], [N + 2, 7.5], [-1.5, 11], [N + 1.5, 12], [1, 8.5], [12, 9.5]].forEach(([i, j], k) => C.obj(ARBUSTO[k % ARBUSTO.length], i, j, { w: .6, d: .6 }));
    [[-3, 3], [N + 3, 2], [N + 2.5, 15], [-2, 16]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k));
  } else {
    const AF = 3, livre = (i, j) => dentro(i, j, AF);
    enfeita(C, [-10, -10, 32, 26], { n: 340, seed: 41, livre });
    enfeita(C, [-9, -10, 31, -3], { n: 80, seed: 43, folhas: 40, livre });
    borda(C, [-7.5, -7, 29, 23.5], { seed: 45 });
    borda(C, [21, -4.5, 29, 4], { seed: 49, passo: 2.6, aberto: (i, j) => livre(i, j) });   // mata atrás do muro da junção
    [[-4.5, 3], [-5, 11], [-4.5, 17], [4, 22.5], [13, 23], [21, 22.5], [28, 12], [28.5, 18], [9, -4.5], [16, -4], [24, 3.5], [27.5, 6]]
      .forEach(([i, j], k) => C.obj(ARBUSTO[k % ARBUSTO.length], i, j, { w: .6, d: .6 }));
    [[-5.5, 7], [-5, 20], [8, 24], [18, 24.5], [28.5, 22], [28, 1], [22.5, -1.5], [3, -5]].forEach(([i, j], k) => arvore(C, i, j, 'verao', k));
  }
  return { C, E, ANV, MF, MT, ML, RODA, BANC };
}

// ---------- pátio do couro/abate (EP39, Jose 07/12) como lugar reutilizável (14/12, EP47) ----------
// Mesmo pátio do ep39.js (canal/lugares-de-gravacao.md, "fazenda · pátio do couro/abate"): faixa ao lado do celeiro (ladrilhos i −6…−1, j 0…10), sem capim,
// terra batida + estrado; linha de trabalho na ordem do processo (gancho crafted_04_120 → cavalete crafted_05_76 → barril crafted_05_73 → suporte crafted_05_74),
// 3 mesas furniture_tables_high_01_12 com as ferramentas do jogo em cima (malhas do jogo, regra 14). O EP39 continua com a cópia dele (aprovado).
// Use: const FZ = fazenda(-10, 75), PA = patioAbate(FZ). Devolve { C, W, JS, ST, JM, IM, MESAS, HOOK, assenta, pendura, ESC_VACA }.
const _pv = new THREE.Vector3(), _pb = new THREE.Box3(), _ps = new THREE.Vector3();
export function patioAbate(FZ, o = {}) {   // o.estrado = false: chão de terra batida, sem o piso de madeira (EP55)
  const C = FZ.C, W = (i, j) => C.at(i, j);
  { const A = W(-6.6, -.6), B = W(-.4, 11.2), x0 = Math.min(A.x, B.x), x1 = Math.max(A.x, B.x), z0 = Math.min(A.z, B.z), z1 = Math.max(A.z, B.z);   // pátio limpo: sem capim, flor e arbusto na faixa
    C.G.traverse(o => { if (o === C.G || !(o.isMesh || o.isSprite)) return; _pb.setFromObject(o); if (_pb.isEmpty()) return; if (/^(fencing|fixtures_doors_fences)/.test((o.userData && o.userData.tile) || '')) return;
      _pb.getSize(_ps); if (_ps.x > 3.5 || _ps.z > 3.5) return; o.getWorldPosition(_pv); if (_pv.x > x0 && _pv.x < x1 && _pv.z > z0 && _pv.z < z1) o.visible = false; }); }
  C.chao(PISO.terra, -6, 0, -1, 10, { y: .03, seed: 21 });
  if (o.estrado !== false) C.chao(PISO.madeira, -5, 0, -2, 10, { y: .035 });
  C.obj('carpentry_02_116', -5.8, .1, { w: .8, d: .8 }); C.placa('camping_01_32', -5.1, 10.1); C.placa('camping_01_34', -4.5, 10.2);
  const JS = { gancho: 1.0, cavalete: 3.6, balde: 6.2, suporte: 8.8 }, JM = [2.3, 4.9, 7.5], IM = -4.1;
  const ST = { gancho: W(-3, JS.gancho), cavalete: W(-3, JS.cavalete), balde: W(-3, JS.balde), suporte: W(-3, JS.suporte) };
  C.obj('crafted_05_76', -3, JS.cavalete, { w: .6, d: .6 }); C.obj('crafted_05_73', -3, JS.balde, { w: .5, d: .5 }); C.obj('crafted_05_74', -3, JS.suporte, { w: .9, d: .9 });
  const MESAS = JM.map(j => C.obj('furniture_tables_high_01_12', IM, j, { w: .8, d: .8 }));
  const ESC_MESA = { bowlground: .55, bowlbraintan: .55, animalbrain: 1, cuttingboard_wood_ground: .7, cow_skull: .7, bones_ground: .7, rolledhide_large: .6, twine: .5 };
  const TOPO = me => me.userData.h * .95, DEITA = { bowlground: -Math.PI / 2, bowlbraintan: -Math.PI / 2 };
  const NA_MESA = [
    [0, 'cuttingboard_wood_ground', -.05, -.08, .3], [0, 'bones_ground', .22, .24, .8], [0, 'whetstone', .24, -.26, 1.2], [0, 'sharpbone', -.26, .26, 2.0],   // EP47: tábua livre para a pilha de carne; o crânio foi para o chão (fora da mesa)
    [1, 'fleshingtool', -.12, -.18, .5], [1, 'fleshing_tool_bone', .15, -.15, 2.2], [1, 'bowlbraintan', -.1, .18, 0], [1, 'animalbrain', .2, .16, 1.0], [1, 'bowlground', .05, .02, 0],
    [2, 'leatherstripsbundle', -.15, -.15, .4], [2, 'scissorsblunt', .18, -.18, 2.6], [2, 'awl_leather', .2, .05, 1.4], [2, 'needle', .05, .1, .7], [2, 'twine', -.18, .15, 0], [2, 'rolledhide_large', .05, .26, 1.57]];
  window.__TILES = window.__TILES || [];
  window.__TILES.push((async () => { try { const IDX = (await import('./assets/pz/itens/_index.js')).default, cats = [...new Set(NA_MESA.map(([, n]) => IDX[n] && IDX[n].cat).filter(Boolean))];
    for (const c of cats) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
    NA_MESA.forEach(([m, n, di, dj, ry]) => { if (!PZ.hasMesh(n)) return; const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, window.__JOGO ? PZ.ESCALA_JOGO : 1.94 * (ESC_MESA[n] || 1)), g = new THREE.Group(); it.rotation.x = DEITA[n] || 0; g.add(it); g.rotation.y = ry; g.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(it); it.position.y -= bb.min.y; g.position.set(IM + .01 + di * .4, TOPO(MESAS[m]), JM[m] + .05 + dj * .4); C.G.add(g); });
  } catch (e) { console.warn('patioAbate mesas:', e); } })());
  // animal do jogo com a pose final do clipe (quadro 1 dos clipes de 2 quadros: *_dead, *_onhook) ASSENTADO: o ponto mais baixo da malha fica em yMin
  const assenta = (g, p, ry, nome, yMin = 0, esc = 1) => { g.visible = true; g.scale.setScalar(esc); g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, nome, 1, false); g.updateMatrixWorld(true);
    g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); _pb.setFromObject(g, true); g.position.y = yMin - _pb.min.y; g.updateMatrixWorld(true); return _pb.max.y - _pb.min.y; };
  // gancho do jogo (método do EP38/39): o poste cresce até a vaca pendurada (Cow_OnHook, escala .75) caber com a cabeça no chão
  const ESC_VACA = .75, prova = PZ.animalPZ('A_cow', 1.94 * .74), ALT = assenta(prova, { x: 0, z: 0 }, 0, 'cow_onhook', 0, ESC_VACA);
  const HOOK = C.placa('crafted_04_120', -3, JS.gancho), HKK = HOOK.geometry.parameters.width / 128, HRT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), HUP = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
  const HESC = Math.max(1, (ALT - .04) / (124 * HKK * HUP.y));
  { const P0 = HOOK.position.clone().addScaledVector(HUP, -96 * HKK); HOOK.scale.setScalar(HESC); HOOK.position.copy(P0).addScaledVector(HUP, 96 * HKK * HESC); HOOK.updateMatrix(); HOOK.updateMatrixWorld(true); }
  const HPT = HOOK.position.clone().addScaledVector(HUP, 28 * HKK * HESC).addScaledVector(HRT, -29 * HKK * HESC);
  const PENDURADA = { x: HPT.x + ST.gancho.x + 3, z: HPT.z + ST.gancho.z - JS.gancho };
  const pendura = (g, nome = 'cow_onhook', esc = ESC_VACA) => assenta(g, PENDURADA, 0, nome, .06, esc);
  return { C, W, JS, ST, JM, IM, MESAS, HOOK, PENDURADA, assenta, pendura, ESC_VACA };
}
// ---------- CENA NOVA: cerca fechada e luz única (17/12, EP55) ----------
// Opcionais: só muda quem chama; episódio antigo fica igual. Regras: canal/qualidade-de-take.md, "Regras obrigatórias da cena".
// fecharCercas(C): mourão do jogo em todo vértice onde há trilho (quinas, pontas, batentes) e sem capim, folhagem ou arbusto encostado.
// Lê os cercado() da cena; cerca feita com parede() entra em o.cercados = [{ i0, i1, j0, j1, portao }]. Chamar DEPOIS de espalhar a vegetação.
export function fecharCercas(C, o = {}) {
  const lista = o.cercados || C.cercas || [], nome = o.mourao || 'fencing_01_19', m = o.folga ?? 1.15, V = new Map();
  const seg = (i, j, di, dj) => [[i, j], [i + di, j + dj]].forEach(([a, b]) => V.set(a + ',' + b, [a, b]));
  lista.forEach(({ i0, i1, j0, j1, portao = [] }) => { for (let i = i0; i <= i1; i++) { if (!portao.includes('n' + i)) seg(i, j0, 1, 0); if (!portao.includes('s' + i)) seg(i, j1 + 1, 1, 0); }
    for (let j = j0; j <= j1; j++) { if (!portao.includes('w' + j)) seg(i0, j, 0, 1); if (!portao.includes('e' + j)) seg(i1 + 1, j, 0, 1); } });
  V.forEach(([i, j]) => C.mourao(nome, i, j));
  const perto = (x, z) => lista.some(({ i0, i1, j0, j1 }) => { const x0 = i0 - .5, x1 = i1 + .5, z0 = j0 - .5, z1 = j1 + .5;
    return x > x0 - m && x < x1 + m && (Math.abs(z - z0) < m || Math.abs(z - z1) < m) || z > z0 - m && z < z1 + m && (Math.abs(x - x0) < m || Math.abs(x - x1) < m); });
  C.G.children.forEach(x => { if (/^(e_newgrass|d_plants|d_generic|f_bushes|d_floorleaves)/.test(x.userData.tile || '') && !x.isInstancedMesh && perto(x.position.x, x.position.z)) x.visible = false; });
}
// umaLuz(raiz): sprite sem luz vira Lambert e modelo do jogo perde o brilho próprio; chão, cerca, planta, móvel, item, bicho e personagem passam a
// reagir ao mesmo sol, céu e lampião. Chamar quando os sprites e modelos já carregaram. userData.semLuz = true deixa de fora (cursor de obra).
const semDobra = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;'); };
const LUZ_FEITOS = new Map();   // material original → Lambert (um só por material em toda a cena: umaLuz e luzAutomatica dividem)
export function umaLuz(raiz) { raiz.updateMatrixWorld(true); const feitos = LUZ_FEITOS, q = new THREE.Quaternion();
  raiz.traverse(o => { if (!o.isMesh || o.userData.semLuz) return; const a = o.material; if (!a || Array.isArray(a)) return;
    if (a.isMeshLambertMaterial) { if (a.emissiveMap) a.emissiveIntensity = 0; return; }   // modelos do jogo: sem brilho próprio
    if (!a.isMeshBasicMaterial || a.blending === THREE.AdditiveBlending || !a.map && !a.userData.tint) return;
    const volume = o.parent?.parent?.userData?.h !== undefined && o.geometry.type === 'BoxGeometry' && !o.userData.tile;   // peça de móvel 3D: mantém as faces
    let m = feitos.get(a); if (!m) { m = new THREE.MeshLambertMaterial({ map: a.map, color: (a.userData.tint || a.color).clone(), alphaTest: a.alphaTest, side: a.side, transparent: a.transparent, opacity: a.opacity, depthWrite: a.depthWrite });
      const pre = a.map?.premultiplyAlpha;   // desenho do jogo pré-multiplicado (tiles.js alfaLimpo): divide pela alfa, sem borda branca
      m.onBeforeCompile = sh => { if (!volume) semDobra(sh); if (pre) alfaSh(sh); }; m.customProgramCacheKey = () => (volume ? 'vol' : 'chapa') + (pre ? '|alfa' : ''); feitos.set(a, m); }
    o.material = m; o.receiveShadow = true;
    if (!volume) { const g = o.geometry.clone(), up = new THREE.Vector3(0, 1, 0).applyQuaternion(o.getWorldQuaternion(q).invert()), n = new Float32Array(g.attributes.position.count * 3);
      for (let k = 0; k < n.length; k += 3) up.toArray(n, k); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); o.geometry = g; o.castShadow = false; }
    else o.castShadow = true; }); }
// luzAutomatica() (Bruno 19/12: "a iluminação deve reagir igual para todos os itens ao mesmo tempo, não cada um setado à mão"): ligada por
// luzDoDia() e luzMapa(). Antes de cada quadro, todo mesh novo da cena (chão, cerca, planta, móvel, item, bicho, personagem, o que o episódio
// puser depois) passa por umaLuz + sombras uma vez (userData.luzA). O que ficar sem luz (desenho sem Lambert, fora de semLuz/aditivo) sai no
// console como "LUZ:" com o nome: o q.mjs/prévia mostram, e a conferência de sombra (R24) acontece na criação, não na revisão do Bruno
let luzAutoLigada = false, luzAutoSoPoeira = true;
// o = { luz: false }: só tira a poeira (luzMapa: a grade do jogo já ilumina desenho e modelo juntos; trocar o material apagava a grade)
export function luzAutomatica(o = {}) { if (o.luz !== false) luzAutoSoPoeira = false; if (luzAutoLigada) return; luzAutoLigada = true; const avisados = new Set(), novos = [];
  const passa = () => { if (luzAutoSoPoeira) return; novos.length = 0; scene.traverse(o => { if (o.isMesh && !o.userData.luzA) novos.push(o); }); if (!novos.length) return;
    for (const o of novos) { o.userData.luzA = 1; if (o.userData.semLuz) continue; umaLuz(o); sombras(o);
      const m = o.material; if (o.visible && m && !Array.isArray(m) && m.isMeshBasicMaterial && m.map && m.blending !== THREE.AdditiveBlending) {
        const nome = o.userData.tile || o.userData.uid || o.parent?.userData?.uid || o.parent?.userData?.item || o.name || 'sem nome'; if (!avisados.has(nome)) { avisados.add(nome); console.warn('LUZ: sem luz', nome); } } } };
  // a "poeira no ar" do engine (pontos claros de 3 px) não existe no jogo: virava pixel branco solto no quadro (Bruno 19/12); some aqui
  const antes = scene.onBeforeRender; scene.onBeforeRender = (...a) => { dust.visible = false; passa(); if (antes) antes(...a); }; }
// semAtravessar(raiz, rx) (Bruno 19/12: "verifique se estão atravessando a cerca"): objeto posto pelo episódio (uid casa com rx) que cruza
// cerca, portão ou parede do mapa é empurrado para fora pelo lado mais perto (até 3 vezes); se não sair, some. Desenho de planta (sprite)
// conta pela base: a menos de .35 da linha da cerca, some. Devolve a lista do que mexeu, para o console da prévia
export function semAtravessar(raiz, rx, o = {}) { raiz.updateMatrixWorld(true); const B = [], mexeu = [], v = new THREE.Vector3(), bar = o.barreira || /fencing|fixtures_doors_fences|walls_/;
  raiz.traverse(m => { if (m.isMesh && bar.test(m.userData.tile || '')) { const b = new THREE.Box3().setFromObject(m), d = b.getSize(v);
    if (d.x < .1) { b.min.x -= .05; b.max.x += .05; } if (d.z < .1) { b.min.z -= .05; b.max.z += .05; } B.push(b); } });
  // kit (window.__JOGO, 21/12; portão ITEM ESCONDIDO NO MÓVEL): a caixa 3D do jogo de móvel que chega no chão (mesa, banco, bancada) também é barreira para
  // o que está no chão (o tampo cobre o que fica embaixo); o que está em cima dela (no tampo) não conta
  if (window.__JOGO) raiz.traverse(m => { if (!m.isMesh || !m.userData.caixaJogo || m.geometry?.type !== 'BoxGeometry') return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld); if (b.min.y < .1 && b.max.y > .2) { b.userData = { chao: b.max.y - .05 }; B.push(b); } });
  const cruza = bb => B.find(b => b.intersectsBox(bb) && !(b.userData && bb.min.y > b.userData.chao));
  for (const g of [...raiz.children]) { const u = g.userData.uid; if (!u || !rx.test(u) || !g.visible) continue;
    if (g.userData.tile && !g.userData.m3d) { const p = g.position; if (B.some(b => b.userData ? p.x > b.min.x && p.x < b.max.x && p.z > b.min.z && p.z < b.max.z : p.x > b.min.x - .35 && p.x < b.max.x + .35 && p.z > b.min.z - .35 && p.z < b.max.z + .35)) { g.visible = false; mexeu.push(u + ' (some)'); } continue; }
    let k = 0, bb = new THREE.Box3().setFromObject(g).expandByScalar(-.02), b;
    while ((b = cruza(bb)) && k++ < 3) { const dx = Math.min(bb.max.x - b.min.x, b.max.x - bb.min.x), dz = Math.min(bb.max.z - b.min.z, b.max.z - bb.min.z);
      if (dx < dz) g.position.x += (bb.getCenter(v).x < (b.min.x + b.max.x) / 2 ? -1 : 1) * (dx + .06); else g.position.z += (bb.getCenter(v).z < (b.min.z + b.max.z) / 2 ? -1 : 1) * (dz + .06);
      g.updateMatrixWorld(true); bb = new THREE.Box3().setFromObject(g).expandByScalar(-.02); }
    if (cruza(bb)) { g.visible = false; mexeu.push(u + ' (some)'); } else if (k) mexeu.push(u); }
  // kit: o que está no chão e fica ATRÁS da caixa do móvel na câmera do jogo (o raio até a câmera cruza a caixa) some — o móvel o tapava
  if (window.__JOGO) { const MV = B.filter(b => b.userData), R = new THREE.Ray(new THREE.Vector3(), new THREE.Vector3(1, OLHO_Y, 1).normalize());
    if (MV.length) for (const g of raiz.children) { const u = g.userData.uid; if (!u || !rx.test(u) || !g.visible) continue; const bb = new THREE.Box3().setFromObject(g); if (bb.isEmpty() || bb.max.y > .5) continue;
      const c = bb.getCenter(new THREE.Vector3()), h = bb.getSize(new THREE.Vector3()).multiplyScalar(.4);
      const pts = [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, e]) => new THREE.Vector3(c.x + a * h.x, bb.max.y, c.z + e * h.z));
      if (pts.some(q => MV.some(b => !b.containsPoint(q) && R.origin.copy(q) && R.intersectsBox(b)))) { g.visible = false; mexeu.push(u + ' (atrás do móvel)'); } } }
  if (mexeu.length) console.warn('CERCA: fora da cerca', mexeu.join(', ')); return mexeu; }
// sombras(g): o que é modelo com luz faz e recebe sombra; a mancha redonda falsa do pz.js sai
// interior: quem está dentro de casa não faz sombra de sol (portão SOMBRA DE SOL FORA DA CONDIÇÃO; EP72)
// travado: engine.js liga castShadow em toda a cena ao montar e a atribuição simples se perdia
export const semSombraSol = g => (g.userData.semSombraSol = true, g).traverse(m => { if (m.isMesh) Object.defineProperty(m, 'castShadow', { get: () => false, set: () => {}, configurable: true }); });
export const sombras = g => g.traverse(m => { if (m.isMesh && m.geometry?.type === 'CircleGeometry' && m.material?.color?.getHex() === 0) { m.visible = false; return; }
  if (m.isMesh && !m.material?.isMeshBasicMaterial && !m.isPoints) { m.castShadow = true; m.receiveShadow = true; } });
// luzDoDia(): o relógio do jogo move tudo junto. .hora(h) = cor do sol, céu e chão, altura e direção do sol (nasce em +x, passa por +z, se põe em −x);
// .lampiao(objeto, h) = acende o lampião quando escurece. o.metade = meio lado da área com sombra (m).
//             hora  sprites    céu        chão       hemi  sol        força
export const DIA_DO_JOGO = [[0, '#6674aa', '#94a4d8', '#22242e', 1.55, '#a8bcff', .8], [5.5, '#66709c', '#98a0c8', '#22222c', 1.3, '#b0b8ff', .8], [7.5, '#f6d9bc', '#e8d4d8', '#4a3a2c', 1.7, '#ffb878', 2.2],
  [10, '#ffffff', '#dfe6f5', '#5a4a30', 2.0, '#ffe6c4', 2.6], [14, '#fffaf0', '#dfe6f5', '#5a4a30', 2.0, '#ffedd0', 2.7], [16.5, '#ffdfae', '#f4d6b8', '#4e3a26', 1.8, '#ffb460', 2.9],
  [18, '#ffac66', '#ffbc92', '#44301e', 1.6, '#ff9442', 3.1], [19.3, '#c4705c', '#c890a0', '#2e2424', 1.4, '#ff7a40', 2.0], [20.5, '#747cae', '#9ca4d4', '#26262e', 1.6, '#a8bcff', .8], [24, '#6674aa', '#94a4d8', '#22242e', 1.55, '#a8bcff', .8]];
// 20/12 (L2, "personagem escuro" em 19 quadros do EP60): sem valores, o sol vence o céu (céu ×0,5, sol ×1,6), como o EP57/59 já usavam;
// hora() grava a direção do sol em window.SOL_DIR e o setCam do motor passa a seguir a hora (antes punha o sol fixo e era preciso chamar sol())
export function luzDoDia(o = {}) { const L = o.metade || 16; luzAutomatica();
  sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -L, right: L, top: L, bottom: -L, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;
  const PL = new THREE.PointLight('#ffb968', 0, 7, 1.4); scene.add(PL); const DIR = new THREE.Vector3(-6, 12, 9);
  const mistura = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString(), sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  return { PL,
    hora(h) { light('day'); PL.intensity = 0; h = ((h % 24) + 24) % 24; let k = 0; while (k < DIA_DO_JOGO.length - 2 && h >= DIA_DO_JOGO[k + 1][0]) k++;
      const a = DIA_DO_JOGO[k], b = DIA_DO_JOGO[k + 1], t = clamp((h - a[0]) / (b[0] - a[0]));
      hemi.color.set(mistura(a[2], b[2], t)); hemi.groundColor.set(mistura(a[3], b[3], t)); hemi.intensity = lerp(a[4], b[4], t); sun.color.set(mistura(a[5], b[5], t)); sun.intensity = lerp(a[6], b[6], t); hemi.intensity *= o.ceu ?? .5; sun.intensity *= o.sol ?? 1.6;
      const dia = h > 6 && h < 19.8, q = dia ? (h - 6) / 13.8 * Math.PI : 2.2, el = dia ? .16 + .95 * Math.sin(q) : .75;
      DIR.set(Math.cos(q) * Math.cos(el), Math.sin(el), Math.max(.25, Math.sin(q)) * Math.cos(el)).multiplyScalar(20); sun.position.copy(sun.target.position).add(DIR); window.SOL_DIR = DIR; },
    // sol() (19/12): o setCam do motor põe o sol num lugar fixo a cada quadro; chamar depois da câmera para a hora mover o sol e a sombra (R2)
    sol() { sun.position.copy(sun.target.position).add(DIR); sun.updateMatrixWorld(); },
    lampiao(obj, h) { const n = sm((h - 18.6) / 1.6); obj.visible = true; PL.intensity = 9 * n; PL.position.set(obj.position.x, .7, obj.position.z + .2); } };
}
// LUZ DE MODELO DO JOGO (22/12; portões PERSONAGEM MAIS ESCURO QUE O FUNDO e ITEM DA MÃO APAGADO): no jogo todo modelo 3D leva a luz do ladrilho
// por 0,45 de ambiente + duas direções fixas de 1,7/4 cada, em (±2, ±2, +1): uma do lado da câmera, outra de trás (ModelInstance$PlayerData.updateLights
// e ModelSlotRenderData.UpdateCharacter, jar 42; basicEffect.frag soma). Aqui a mesma forma, em linear e na proporção em que a face de cima, a +x e a +z
// levam exatamente a luz do ladrilho: chão, sprite (normal para cima) e móvel em caixa seguem na tabela; corpo, bicho e item ganham volume pela frente.
// VOLTA = a luz que o chão devolve ao que está de pé (preenchimento do ambiente, igual para tudo que recebe luz; calibrado, não é número do jogo).
// Fonte de item (decay 0): o modelo sem brilho próprio (item da mão, objeto, bicho) leva também a luz do LADRILHO aceso, como no jogo (o corpo já leva
// pelo kit); antes só a face virada para o lampião acendia e o peixe na mão virava silhueta.
// Só vale com o céu de luzDoJogo.hora(): a marca é céu = chão na hemisférica (a abertura e os episódios até o 59 usam cores diferentes: nada muda).
const MODELO_JOGO = { amb: .342, dir: .987, volta: 1.35, fonte: .7 };
// contraste (solForte, Bruno 22/12: "não recebem sombra, parecem descolados"): a face de pé levava ~2× o céu do chão e a sombra de outro corpo ou do carro
// sumia em cima dela; com contraste o céu na face de pé cai à metade (igual ao do chão) e a sombra pesa no corpo como pesa no asfalto
function luzDeModelo(contraste = 0) { const SC = THREE.ShaderChunk, F = v => v.toFixed(4); if (SC.lights_fragment_end.includes('MODELO_DO_JOGO')) return;
  SC.lights_fragment_end = `#if defined( RE_IndirectDiffuse ) && ( NUM_HEMI_LIGHTS > 0 )
	// MODELO_DO_JOGO (cenarios.js luzDeModelo)
	if ( hemisphereLights[ 0 ].skyColor == hemisphereLights[ 0 ].groundColor ) {
		vec3 upM = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
		vec3 frM = normalize( ( viewMatrix * vec4( 2.0, 1.0, 2.0, 0.0 ) ).xyz );
		vec3 trM = normalize( ( viewMatrix * vec4( - 2.0, 1.0, - 2.0, 0.0 ) ).xyz );
		float nuM = dot( geometryNormal, upM );
		float formaM = ${F(MODELO_JOGO.amb)} + ${F(MODELO_JOGO.dir)} * ( saturate( dot( geometryNormal, frM ) ) + saturate( dot( geometryNormal, trM ) ) );
		irradiance *= ( formaM + ${F(MODELO_JOGO.volta)} * ( 0.5 - 0.5 * nuM ) ) * ( 1.0 - ${F(contraste)} * clamp( 1.0 - nuM, 0.0, 1.0 ) );
		#if ( NUM_POINT_LIGHTS > 0 ) && ( defined( LAMBERT ) || defined( PHONG ) )
		if ( max( emissive.r, max( emissive.g, emissive.b ) ) < 0.001 ) {
			float peM = 1.0 - smoothstep( 0.75, 0.95, nuM );
			vec3 lvM; float dhM;
			#pragma unroll_loop_start
			for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
				if ( pointLights[ i ].decay == 0.0 && pointLights[ i ].distance > 0.0 ) {
					lvM = pointLights[ i ].position - geometryPosition;
					dhM = length( lvM - upM * dot( lvM, upM ) );
					irradiance += pointLights[ i ].color * saturate( 1.0 - dhM / pointLights[ i ].distance ) * peM * ${F(MODELO_JOGO.fonte)} * formaM * ( 1.0 - saturate( dot( geometryNormal, normalize( lvM ) ) ) );
				}
			}
			#pragma unroll_loop_end
		}
		#endif
	}
#endif
` + SC.lights_fragment_end;
  // o que já compilou (abertura, corpo) recompila com o trecho novo
  scene.traverse(o => { const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach(x => { x.needsUpdate = true; }); }); }
// luzDoJogo(J, o) (Bruno 21/12: "noite do jogo + fonte"): a luz por hora e estação é a TABELA DO JOGO (assets/pz/luz_do_jogo.json, gerada por
// pipeline/pz/luz_do_jogo.py de ClimateMain.lua + jar; nenhuma cor à mão). Só o kit (tomada.js) usa; luzDoDia/DIA_DO_JOGO ficam para os episódios até o 59.
//   tom do jogo (amb × Lerp(1, cor, força)) multiplica o desenho em sRGB: a luz do motor é esse tom em linear (^2,2) × π (Lambert = cor/π).
//   Noite: ~15% do brilho do meio-dia (piso NightDarkness 0,15 + lua até 0,075), cinza neutro (|R − B| ≈ 0). Dia ao meio-dia = desenho × 0,86/0,82/0,74.
//   O jogo não tem sol direcional: o motor guarda 25% da luz do dia no sol (sombra suave e forma do corpo; o chão na sombra fica em ≥ 0,75 dele),
//   sol com a direção da hora (nasce em +x, passa por +z, se põe em −x) e nada à noite. Neblina e fundo = ColFogNew do jogo (0,5/0,5/0,55) × a luz.
//   o = { estacao: 'verao'|'outono'|'inverno'|'primavera', lua: 0..1, sol: 0,25 (fração do sol), ganho: 1, metade: meio lado da sombra (m) }
export function luzDoJogo(J, o = {}) { const L = o.metade || 16; luzAutomatica(); luzDeModelo(o.solForte ? .5 : 0);
  sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -L, right: L, top: L, bottom: -L, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;
  // luz de item do jogo (cor 1 / 0,82 / 0,71; raio do lampião 15): o kit acende uma por fonte (tomada.js lampiao)
  const PL = new THREE.PointLight(new THREE.Color().setRGB(1, .8235, .7059, THREE.SRGBColorSpace), 0, 15, 0); scene.add(PL); const DIR = new THREE.Vector3(-6, 12, 9);
  const est = J.estacoes[o.estacao || 'verao'] || J.estacoes.verao, H0 = est.horas, H1 = (J.estacoes_lua || {})[o.estacao || 'verao'] || H0, lua = clamp(o.lua || 0);
  const linha = h => { h = ((h % 24) + 24) % 24; const k = Math.min(H0.length - 2, Math.floor(h * 20)), t = clamp(h * 20 - k);
    const a = H0[k].map((v, i) => lerp(v, H1[k][i], lua)), b = H0[k + 1].map((v, i) => lerp(v, H1[k + 1][i], lua)); return a.map((v, i) => lerp(v, b[i], t)); };
  const lum = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], DIA = linha(est.meio_dia), LDIA = lum(DIA.slice(2, 5)), SF = o.sol ?? .25, G = (o.ganho ?? 1) * Math.PI;
  const lin = v => Math.pow(Math.max(0, v), 2.2), cor = new THREE.Color();
  const api = { PL, J, est, info: null,
    // tom do jogo na hora h (sRGB, multiplica o desenho): de dia o tom do jogo; na noite, o cinza da noite com o brilho do piso (15% do meio-dia)
    tom(h) { const [, amb, r, g, b, n, ds] = linha(h), t = [r, g, b], k = (1 - n) + n * LDIA / Math.max(.05, lum(t)); return { rgb: t.map(v => amb * v * k), amb, n, ds }; },
    hora(h) { light('day'); PL.intensity = 0; const T = api.tom(h), h24 = ((h % 24) + 24) % 24, dia = h24 > est.nascer && h24 < est.por;
      const q = dia ? (h24 - est.nascer) / (est.por - est.nascer) * Math.PI : 2.2, el = dia ? .1 + .95 * Math.sin(q) : .75, vis = dia ? (1 - T.n) * clamp(Math.sin(q) / .12) : 0;
      // sol baixo pesa menos no chão e o céu pesa mais (22/12): a parte do sol acompanha a altura dele, sem degrau, e quem está contra a luz não perde o céu
      const Ll = T.rgb.map(lin), s = (o.sol ?? .25) * vis * (o.solForte ? clamp(Math.sin(el) / .3) : clamp(Math.sin(el) / .6));   // solForte (EP61, Bruno 22/12: "luz dinâmica fraca"): sol da manhã já vale quase inteiro
      hemi.color.setRGB(Ll[0] * (1 - s), Ll[1] * (1 - s), Ll[2] * (1 - s)); hemi.groundColor.copy(hemi.color); hemi.intensity = G;
      const se = Math.max(Math.sin(el), .3); sun.color.setRGB(Ll[0] * s / se, Ll[1] * s / se, Ll[2] * s / se); sun.intensity = G;
      // sol quente e sombra fria (solForte): a hora se lê na cor da face iluminada e da sombra, com o mesmo brilho total da tabela
      if (o.solForte) { sun.color.r *= 1.14; sun.color.g *= 1.0; sun.color.b *= .78; hemi.color.r *= .9; hemi.color.g *= 1.0; hemi.color.b *= 1.1; hemi.groundColor.copy(hemi.color); }
      DIR.set(Math.cos(q) * Math.cos(el), Math.sin(el), Math.max(.25, Math.sin(q)) * Math.cos(el)).multiplyScalar(20); sun.position.copy(sun.target.position).add(DIR); window.SOL_DIR = DIR; window.LUZ_DIA = clamp(lum(T.rgb) / LDIA); window.LUZ_NOITE = dia ? clamp(T.n) : 1;
      // neblina do jogo (ColFogNew) na luz da hora: a borda nunca é preto nem a grama do motor
      // (o tom de cor fica na cena; a neblina só escurece junto: cinza do jogo × brilho da hora)
      const nb = J.neblina || [.5, .5, .55], lz = Math.min(1, lum(T.rgb) / LDIA); cor.setRGB(nb[0] * lz, nb[1] * lz, nb[2] * lz, THREE.SRGBColorSpace);
      scene.background = scene.background && scene.background.isColor ? scene.background.copy(cor) : cor.clone(); if (scene.fog) scene.fog.color.copy(cor);
      return api.info = { h: h24, rgb: T.rgb, amb: T.amb, n: T.n, noite: !dia, luz: lum(T.rgb), nascer: est.nascer, por: est.por }; },
    sol() { sun.position.copy(sun.target.position).add(DIR); sun.updateMatrixWorld(); } };
  return api; }

// CENÁRIO BASE (Klistro, 29/12): o que a 1ª medição mais acusava em episódio novo (chão liso, vazio preto, mundo parado) já vem pronto.
// area = [i0, j0, i1, j1] onde a ação acontece (fica limpa); o.pontos = [[i, j, raio]] de móveis e marcas fora dela que também ficam limpos.
// A câmera olha de +i +j: deste lado só mato baixo, sem árvore. O mato balança sozinho (mundo.js, EP ≥ 63).
export function cenarioBase(C, [i0, j0, i1, j1], o = {}) {
  const sd = o.seed || 7, longe = o.longe || 12, pontos = o.pontos || [[(i0 + i1) / 2, (j0 + j1) / 2, 1]];
  const dentro = (i, j) => i > i0 && i < i1 && j > j0 && j < j1, // limpa o ponto da ação e o corredor dele até a câmera (+i +j): planta ali vira primeiro plano tapando o assunto
    acao = (i, j) => pontos.some(([a, b, r = 1]) => { const t = Math.max(0, Math.min(1.8, (i - a + j - b) / 2)); return Math.hypot(i - a - t, j - b - t) < r; });
  const R0 = [i0 - longe, j0 - longe, i1 + longe, j1 + longe];
  C.chao(o.piso || PISO.grama, ...R0.map(Math.round), { y: -.012, seed: sd, sorte: true });   // sob o piso do episódio: acaba o vazio preto
  const area = (i1 - i0 + 8) * (j1 - j0 + 8) - (i1 - i0) * (j1 - j0);
  enfeita(C, [i0 - 4, j0 - 4, i1 + 4, j1 + 4], { n: o.mato ?? Math.round(area * .45), seed: sd, folhas: o.folhas ?? 0, marca: true, livre: (i, j) => dentro(i, j) || acao(i, j) });
  // dentro do retângulo, mato rasteiro (menor): sem ele o meio é chão liso (R23); o kit já tira o que fica nos pés
  enfeita(C, [i0, j0, i1, j1], { n: o.miolo ?? Math.round((i1 - i0) * (j1 - j0) * .5), seed: sd + 41, tam: .5, marca: true, livre: acao });
  if (o.arvores !== false) borda(C, [i0 - 7, j0 - 7, i1 + 7, j1 + 7], { seed: sd, aberto: (i, j) => i > i1 || j > j1 });
}
