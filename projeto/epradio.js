// CURTA "CÂMBIO" (19/12, roteiros/curta-radio.md): a Comunidade do site como o rádio dos sobreviventes. Noite, 3 lugares, 3 pessoas:
// o NOVATO cercado na casa (cenarios.casaDentro; zumbis batendo nas tábuas da janela N), o FERREIRO na forja (cenarios.oficinaMetal) e o
// CAÇADOR na fogueira da mata (cenarios.floresta + fogueira do jogo camping_01_4). Cada um fala num walkie-talkie do jogo (Communications).
// Só o MUNDO (skill cinema-3d): os tempos, câmeras e quem atua em cada plano saem de epradio.plano.json ("lugar", "olho", "alvo", "atores").
// Luz: mapa de luz do jogo (luzmapa.js) por lugar, com vela, fogo da forja e fogueira (luz.js). Roupas do jogo (extra/zumbis.js vestidoCom).
import { THREE, PZ, pose, Z, U, livre, camP, scene, sun, dust, shards, puff, sparks } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, oficinaMetal, floresta, pecaDoJogo, solto } from './cenarios.js';
import { modoFP, fpCamera } from './tiles.js';
import { luzMapa } from './luzmapa.js';
import { luz } from './luz.js';
import { vestidoCom } from './extra/zumbis.js';
import { rosto, piscar, bocaDe } from './cinema/rosto.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const PL = window.PLANO, F = 30, q = s => Math.round(s * F);

// ---------- lugares (longe um do outro; só o do plano aparece) ----------
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
modoFP(true);   // câmera livre: árvores e mato do jogo em pé, girando para a lente
const CASA = casaDentro(0, 0, { barricadas: false }),   // tábuas 3D (item Plank) no lugar do desenho chapado
  FORJA = oficinaMetal(300, 0), RODA = [];
for (let a = 0; a < 6.28; a += .5) for (let r = 0; r < 3.2; r += .8) RODA.push([Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r)]);
const MATA = floresta(600, 0, { livre: RODA });
const LUG = { casa: CASA.C, forja: FORJA.C, mata: MATA.C };
const K = (l, i, j) => { const p = LUG[l].at(i, j); return { x: p.x, z: p.z }; };

// ---------- luz de cada lugar ----------
const LM = { casa: luzMapa(CASA.C, { i0: -4, j0: -4, i1: 12, j1: 12, ambiente: 'noite' }), forja: luzMapa(FORJA.C, { i0: -4, j0: -3, i1: 16, j1: 10, ambiente: 'noite' }),
  mata: luzMapa(MATA.C, { i0: -10, j0: -10, i1: 10, j1: 10, ambiente: 'noite' }) };
const L = PL.luzes;
const FONTES = { casa: [[luz('Base.CandleLit', { mapa: LM.casa, raio: L.vela[2], forca: L.vela[3] }), L.vela]], forja: [[luz('fogo', { mapa: LM.forja, raio: L.forja[2], forca: L.forja[3] }), L.forja], [luz('Base.Lantern_HurricaneLit', { mapa: LM.forja }), L.lampiao]],
  mata: [[luz('fogueira', { mapa: LM.mata, raio: L.fogueira[2] }), L.fogueira]] };

// luar: entra pelas frestas da janela tapada (N). Grade: fonte fria fraca logo dentro da janela; modelos: luz direcional azul de cima/trás
const LUA = { cor: [.32, .42, .95], raio: L.lua[2], brilho: L.lua[3], curva: 1.3, x: 0, z: 0, k: 1, ang: 0, cone: 0 }; LM.casa.add(LUA);
const LUAR = new THREE.DirectionalLight('#7d9bff', 0); scene.add(LUAR); scene.add(LUAR.target);
// vela: na grade só um clarão fraco (a parede lê a luz do ladrilho inteiro e ficaria clara); o calor no rosto vem de uma luz pontual só nos modelos
Object.assign(FONTES.casa[0][0], { brilho: L.vela[3], curva: 2.5 }); FONTES.forja[1][0].brilho = L.lampiao[2];
const VELAL = new THREE.PointLight('#ff9a40', 0, 2.6, 2); scene.add(VELAL);
// fogo do forno nos modelos da forja (bigorna, ferreiro, toco): a grade de luz só pinta o chão e as paredes; sem isto a bigorna de ferro ficava preta
const FORNOL = new THREE.PointLight('#ff8a3a', 0, 5, 1.6); scene.add(FORNOL);
// ---------- itens do jogo ----------
for (const c of ['Communications', 'LightSource', 'ToolWeapon', 'Camping', 'Cooking', 'Food', 'Bag', 'SportsWeapon', 'Weapon', 'FireSource', 'Avulso', 'Material', 'MaterialWeapon']) await PZ.addModelos((await import(`./assets/pz/itens/${c}.js`)).default);
const medida = (g, lado) => { const t = new THREE.Box3().setFromObject(g).getSize(V(0, 0, 0)); g.scale.multiplyScalar(lado / Math.max(t.x, t.y, t.z, .001)); return g; };
const VELA = solto(CASA.C, medida(PZ.itemModel('candleground'), .14), ...L.vela.slice(0, 1), .0, L.vela[1]);
const LAMP = solto(FORJA.C, medida(PZ.itemModel('lantern_hurricane'), .32), L.lampiao[0], .62, L.lampiao[1]);
// identidade de cada lugar: objetos do jogo no tamanho do jogo (props.<lugar> = [[malha, i, j, ry, deita?]])
const itemJogo = n => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, 1.94);
for (const [l, lista] of Object.entries(PL.props || {})) for (const [n, i, j, ry, deita] of lista) if (PZ.MODELS.mesh[n]) solto(LUG[l], itemJogo(n), i, 0, j, { ry, deita: !!deita });
// ---------- elementos 3D no lugar dos desenhos chapados (19/12, Bruno) ----------
// peça do jogo com o maior lado em `lado` m, centrada na origem do grupo (base em y 0 se `base`), comprimento no eixo x
const peca = (n, lado, base) => { const m = medida(itemJogo(n), lado), w = new THREE.Group(); w.add(m); const b = new THREE.Box3().setFromObject(m), s = b.getSize(V(0, 0, 0)), c = b.getCenter(V(0, 0, 0));
  m.position.sub(c); if (base) m.position.y += s.y / 2; if (s.z > s.x) m.rotation.y = Math.PI / 2; m.traverse(o => { if (o.isMesh) o.castShadow = true; }); return w; };
const poe = (C, g, x, y, z, rx = 0, ry = 0, rz = 0) => { g.position.set(x, y, z); g.rotation.set(rx, ry, rz, 'YXZ'); C.G.add(g); return g; };
// tábuas pregadas nas janelas (N em (3,0), W em (0,3)): 4 tábuas tortas, com frestas por onde se veem os zumbis
const TB = PL.tabuasMedida;   // [comprimento, espessura×, distância da parede]: do tamanho do caixilho, rente à parede (antes sobrava para os lados e flutuava)
for (const [y, rz, d] of PL.tabuas) { const t1 = poe(CASA.C, peca('plank', TB[0]), 3 + d, y, -.5 + TB[2], 0, 0, rz), t2 = poe(CASA.C, peca('plank', TB[0]), -.5 + TB[2], y + .03, 3 - d, 0, Math.PI / 2, -rz); t1.scale.y = t2.scale.y = TB[1]; }   // tábua do jogo é fina no modelo do item: 2,2× na altura = largura de tábua de barricada
// fogueira 3D: anel de pedras e lenha do jogo + chamas (sprites aditivos) e leito de brasas
const chamaTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 96, 2, 32, 84, 40); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.35, 'rgba(255,190,90,.85)'); g.addColorStop(1, 'rgba(255,90,20,0)');
  x.fillStyle = g; x.beginPath(); x.moveTo(32, 2); x.bezierCurveTo(52, 50, 62, 90, 32, 126); x.bezierCurveTo(2, 90, 12, 50, 32, 2); x.fill(); return new THREE.CanvasTexture(c); })();
const chamas = (C, x, y, z, n, alt, raio) => Array.from({ length: n }, (_, i) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamaTex, color: ['#fff0c0', '#ffb040', '#ff6a20'][i % 3], transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  m.center.set(.5, .05); C.G.add(m); return { m, x, y, z, alt, raio, i }; });
const brasa = (C, x, y, z, r) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: '#ff5a18', transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); C.G.add(m); return m; };
// poeira no feixe de luar da janela (casa): pontos frios que flutuam devagar; detalhe para a sala não ficar lisa
const POE = (() => { const n = 90, a = new Float32Array(n * 3), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: '#b8c8ff', size: .012, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); CASA.C.G.add(m); return { m, a, n }; })();
const R7 = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283, g = poe(MATA.C, peca(k % 3 ? 'largestone' : 'largestone2', .17 + R7(k) * .05, true), Math.cos(a) * .4, 0, Math.sin(a) * .4, 0, a * 2.3);
  g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiplyScalar(.55); if (o.material.emissive) o.material.emissive.multiplyScalar(.3); } }); }   // pedra de fogueira: escura de fuligem
for (let k = 0; k < 4; k++) { const a = k / 4 * 3.1416 + .3; poe(MATA.C, peca('firewood', .5, true), Math.cos(a) * .06, .02 + k * .035, Math.sin(a) * .06, 0, a, 0); }
const FOGOS = [...chamas(MATA.C, 0, .06, 0, 16, .62, .16), ...chamas(FORJA.C, PL.forno[0], PL.forno[1], PL.forno[2], 7, .22, .1), ...chamas(CASA.C, ...PL.chamaVela, 2, .06, .002)];
const BRASAS = [brasa(MATA.C, 0, .03, 0, .38), brasa(FORJA.C, PL.forno[0], PL.forno[1] + .01, PL.forno[2], .22)];
// 3D no lugar das caixas de desenho (rascunho 4, Bruno: "bigorna totalmente bugada"): a bigorna e as mesas da forja são desenhos do jogo numa caixa,
// que só funcionam na câmera isométrica. Na câmera livre saem: bigorna do jogo (malha Base.BlacksmithAnvil) num toco (malha Log em pé)
const esconde = (C, pts) => C.G.children.forEach(o => { if (pts.some(([i, j]) => Math.abs(o.position.x - i) < .45 && Math.abs(o.position.z - j) < .45) && o.isMesh && /crafted_/.test(o.material?.map?.image?.src || '')) o.visible = false; });
esconde(FORJA.C, PL.forja3d.esconde);
// malha em pé (maior lado na vertical), com `alt` m de altura (só estica na vertical) e a base no chão em (i, j)
const empe = (C, n, alt, i, j, ry = 0) => { const m = itemJogo(n), w = new THREE.Group(), g = new THREE.Group(); w.add(m); g.add(w);
  const s0 = new THREE.Box3().setFromObject(w).getSize(V(0, 0, 0)); if (s0.z >= s0.x && s0.z >= s0.y) w.rotation.x = Math.PI / 2; else if (s0.x >= s0.y) w.rotation.z = Math.PI / 2;
  g.updateMatrixWorld(true); let b = new THREE.Box3().setFromObject(g); g.scale.y = alt / (b.max.y - b.min.y); g.updateMatrixWorld(true); b = new THREE.Box3().setFromObject(g);
  const c = b.getCenter(V(0, 0, 0)); w.position.set(-c.x, -b.min.y / g.scale.y, -c.z); g.position.set(i, 0, j); g.rotation.y = ry; C.G.add(g); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; };
const [bi, bj] = PL.forja3d.bigorna, TOCO = empe(FORJA.C, 'log', PL.forja3d.toco, bi, bj, .3);
// a malha Base.BlacksmithAnvil vem com o "para cima" no eixo Z do arquivo (0,26 m; largura 0,18 em Y): gira PL.forja3d.ergue em X para ficar em pé
const BIG = (() => { const m = medida(itemJogo('blacksmithanviluntreated'), .62), w = new THREE.Group(), g = new THREE.Group(); w.add(m); w.rotation.x = PL.forja3d.ergue; g.add(w);
  g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g), c = b.getCenter(V(0, 0, 0)); w.position.set(-c.x, -b.min.y, -c.z);
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); return poe(FORJA.C, g, bi, PL.forja3d.toco, bj, 0, .08, 0); })();
const topoB = PL.forja3d.toco;
BIG.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.set(PL.forja3d.cor); if (o.material.emissive) o.material.emissive.set('#000'); o.material.metalness = .25; o.material.roughness = .5; } });   // ferro batido: escuro, com brilho do fogo
const topoBig = new THREE.Box3().setFromObject(BIG).max.y - FORJA.C.G.position.y;
for (const [n, i, y, j, ry, deita] of PL.forja3d.itens) if (PZ.MODELS.mesh[n]) solto(FORJA.C, itemJogo(n), i, y, j, { ry, deita: !!deita });
// rascunho 6 (Bruno: "walkie-talkie na bigorna e batendo sem sentido"): o rádio vai para um toco baixo ao lado; na bigorna, a barra de ferro
// em brasa (malha Base.IronBarStockHalf) que ele martela, segura pela tenaz do jogo; brilha laranja e esfria um pouco entre as marteladas
const MR = PL.forja3d.mesaRadio, TOCO2 = empe(FORJA.C, 'log', MR[2], MR[0], MR[1], 1.1);
const RADIO_MESA = solto(FORJA.C, medida(PZ.itemModel(PL.atores.b.radio), .2), MR[0], MR[2], MR[1], { ry: .5, deita: true });
const BARRA = (() => { const B0 = PL.forja3d.barra, g = poe(FORJA.C, peca(B0[0], B0[1], true), bi + B0[2], topoBig, bj + B0[3], 0, B0[4], 0);
  g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ff5a10'); o.material.emissiveIntensity = 2.2; } }); return g; })();
const TENAZ = PL.forja3d.tenaz ? poe(FORJA.C, peca('kitchentongs', PL.forja3d.tenaz[0], true), bi + PL.forja3d.tenaz[1], topoBig + .005, bj + PL.forja3d.tenaz[2], 0, PL.forja3d.tenaz[3], 0) : null;
if (TENAZ) TENAZ.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiplyScalar(.4); } });   // aço velho, não branco
// mata: o caçador sentado num tronco do jogo (malha Log deitada), não no chão torto
const TRONCO = poe(MATA.C, peca('log', PL.mata3d.tronco[3], true), PL.mata3d.tronco[0], 0, PL.mata3d.tronco[1], 0, PL.mata3d.tronco[2], 0);

// mata (rascunho 6, Bruno: "acampamento liso"): itens soltos de props.mata + pedras espalhadas e animais do jogo ao fundo
for (const [n, i, j, lado, ry] of (PL.mata3d.pecas || [])) poe(MATA.C, peca(n, lado, true), i, 0, j, 0, ry, 0);   // peças do jogo no tamanho real (maior lado = lado m)
const BICHOS = (PL.mata3d.bichos || []).map(([key, k, i, j, ry, clip, vel]) => { const g = PZ.animalPZ(key, 1.94 * k); const P0 = MATA.C.at(i, j); g.position.set(P0.x, 0, P0.z); g.rotation.y = ry; scene.add(g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return { g, clip, vel: vel ?? 1, fase: i * 13 }; });
const ESPETO = (() => { const E = PL.atores.c.espeto; if (!E) return null; const g = new THREE.Group(); const pau = medida(itemJogo('woodenstick'), E[0]); g.add(pau);
  const carne = medida(itemJogo(E[1]), E[2]); carne.position.set(...E[3]); g.add(carne); return g; })();

// ---------- quem atua: roupas originais do jogo ----------
const ROUPA = PL.atores;
const H = {};
for (const [k, r] of Object.entries(ROUPA)) { H[k] = await vestidoCom(r.roupa, scene, { hair: r.cabelo, hairColor: r.corCabelo, skin: r.pele, tintas: r.tintas || {} });
  H[k].g.traverse(m => { if (m.isMesh) m.castShadow = true; }); H[k].g.visible = false; }
// rosto: boca pela voz (out/radio-voz/boca.json, da trilha), piscada e sobrancelha pela emoção do plano (atores.<k>.rosto = [[t, sob, raiva]])
const BOCA_J = (() => { try { const x = new XMLHttpRequest(); x.open('GET', 'out/radio-voz/boca.json', false); x.send(); return JSON.parse(x.responseText); } catch (e) { console.warn('rosto: sem out/radio-voz/boca.json'); return {}; } })();
const BOCA = bocaDe(BOCA_J, PL.falas), ROSTO = Object.fromEntries(Object.keys(H).map(k => [k, rosto(H[k])]));
// expressão (rascunho 6, Bruno: "expressões conforme a fala/take"): atores.<k>.rosto = [[t, sob, raiva, sorri]], muda em 8 quadros
const emocao = (k, f) => { const L0 = ROUPA[k].rosto || [[0, 0, 0, 0]]; let i = 0; L0.forEach((e, n) => { if (f >= q(e[0])) i = n; }); const e = L0[i], p = L0[Math.max(0, i - 1)], u = sm((f - q(e[0])) / 8);
  return [1, 2, 3].map(j => lerp(p[j] || 0, e[j] || 0, i ? u : 1)); };
await PZ.addClips('s_idle', 's_walk', 's_satchair_1hand', 's_satagainstwall_idle', 's_satagainstwall_getup', 's_idle_usemegaphone', 's_idlehammer_surface', 's_emoteyes', 's_emotewavehi', 's_emoteundecided', 's_idleeatingoffstick');
// walkie-talkie do jogo na mão direita (a do megafone no jogo), na mesma relação Prop × mão do curta-site
const PEGA = { R: [[.079, -.014, .019], [.045, -.113, -.039, .992]], L: [[.079, .016, .024], [.998, .041, -.048, .01]] };
const naMao = (h, lado, m, giro, desloca = [0, 0, 0]) => { const B = h.pz.bones, s = B.Bip01_Prop1.getWorldScale(V(0, 0, 0)).x; m.updateMatrixWorld(true);
  const c = new THREE.Box3().setFromObject(m).getCenter(V(0, 0, 0)); m.position.sub(c).add(V(...desloca));
  const r = new THREE.Group(); r.add(m); r.rotation.set(...giro); const g = new THREE.Group(); g.add(r); g.scale.setScalar(1 / s);
  const [t, qq] = PEGA[lado], d = new THREE.Group(); d.position.set(...t); d.quaternion.set(...qq).normalize(); B[`Bip01_${lado}_Hand`].add(d); d.add(g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; };
const RADIO = {}, MART = {};
for (const [k, r] of Object.entries(ROUPA)) RADIO[k] = naMao(H[k], 'R', medida(PZ.itemModel(r.radio), .2), PL.radio.giro, PL.radio.desloca);
const ESPM = ESPETO ? naMao(H.c, PL.atores.c.espetoMao || 'L', ESPETO, PL.atores.c.espetoGiro || [0, 0, 0]) : null;
MART.b = naMao(H.b, 'R', medida(PZ.itemModel('hammer'), .32), PL.forja3d.martGiro || [0, 0, -Math.PI / 2], PL.forja3d.martDesloca || [0, 0, 0]);   // rascunho 6: cabeça do martelo para fora do punho (estava ao contrário)
// LED do rádio: ponto verde que acende quando a voz daquele rádio está no ar
const LED = {}; for (const k of Object.keys(RADIO)) { const m = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), new THREE.MeshBasicMaterial({ color: '#7dff6a', toneMapped: false }));
  m.position.set(...PL.radio.led); RADIO[k].children[0].add(m); LED[k] = m; }

// ---------- ATUAÇÃO VIVA (rascunho 5, Bruno: "personagens duros, parece stop-motion") ----------
// As poses de sentar do jogo são de 1 quadro (paradas). Por cima da animação (posClip do pz.js), cada um respira, balança o peso, mexe a cabeça
// no ritmo da própria voz e escuta os outros olhando o rádio. O rádio sobe à boca só para falar (camada s_idle_usemegaphone com peso) e desce
// para o colo/peito ao ouvir. atores.<k>.acenos = [t] concorda com a cabeça; atores.<k>.olhaJanela = [t] (novato): olha a janela de relance.
const _p1 = V(0, 0, 0), _q1 = new THREE.Quaternion(), _s1 = V(0, 0, 0), _qa1 = new THREE.Quaternion(), _qw1 = new THREE.Quaternion();
const giraW = (b, eixo, ang) => { if (!ang) return; b.parent.matrixWorld.decompose(_p1, _q1, _s1); _qw1.setFromAxisAngle(eixo, ang); _qa1.copy(_q1).invert().multiply(_qw1).multiply(_q1); b.quaternion.premultiply(_qa1); };
const refaz = h => { for (const b of h.pz.order) { b.updateMatrix(); b.matrixWorld.multiplyMatrices(b.parent.matrixWorld, b.matrix); } };
const rampa = (f, a, b, ent, sai) => Math.min(sm((f - q(a - ent)) / q(ent)), 1 - sm((f - q(b)) / q(sai)));   // 0→1 antes de a, 1 até b, →0 depois
const FALAS_DE = Object.fromEntries(Object.entries(PL.atores).map(([k, r]) => [k, PL.falas.filter(x => x.voz === r.voz)]));
const radioPeso = (k, f) => { const r = ROUPA[k]; if (r.semRadio && f >= q(r.semRadio)) return 0;
  const fala = Math.max(0, ...FALAS_DE[k].map(x => rampa(f, x.t, x.t + x.dur, .45, .55)));   // sobe antes de apertar o botão, desce depois
  const ouve = Math.max(0, ...PL.falas.filter(x => x.voz !== r.voz).map(x => rampa(f, x.t, x.t + x.dur, .35, .7)));
  return Math.max(fala, .42 * ouve, r.radioBase ?? .18); };
let FR = 0;
const mastiga = (k, f) => { const r = ROUPA[k]; if (!r.come) return 0; const fala = Math.max(0, ...FALAS_DE[k].map(x => rampa(f, x.t, x.t + x.dur, .3, .4)));
  return (1 - fala) * .28 * Math.max(0, Math.sin(f * .55)) * (.6 + .4 * Math.sin(f * .07)); };
const AMP = PL.atuacao || {};
const vivo = k => h => { const f = FR, B = h.pz.bones, r = ROUPA[k], a = AMP[k] || {}, ry = h.g.rotation.y, ph = k.charCodeAt(0) * 1.7;
  const X = V(Math.cos(ry), 0, -Math.sin(ry)), Y = V(0, 1, 0), Zf = V(Math.sin(ry), 0, Math.cos(ry));
  const voz = BOCA(r.voz, f), voz2 = (BOCA(r.voz, f - 3) + BOCA(r.voz, f - 6)) / 2, falando = Math.max(0, ...FALAS_DE[k].map(x => rampa(f, x.t, x.t + x.dur, .15, .3)));
  const ouvindo = radioPeso(k, f) > .3 && !falando ? 1 : 0;
  // respiração (4 s; mais curta com medo) e peso do corpo
  const resp = Math.sin(f / F * 6.283 / (a.resp ?? 3.8) + ph);
  giraW(B.Bip01_Spine1, X, (a.peito ?? .022) * resp); giraW(B.Bip01_Spine1, Y, (a.balanco ?? .03) * Math.sin(f * .019 + ph) + .015 * Math.sin(f * .047 + ph));
  giraW(B.Bip01_Spine1, Zf, .012 * Math.sin(f * .023 + ph * 2)); refaz(h);
  if (B.Bip01_L_Clavicle) { giraW(B.Bip01_L_Clavicle, X, -.012 * resp); giraW(B.Bip01_R_Clavicle, X, -.012 * resp); refaz(h); }
  // cabeça: falando = acompanha a voz (acentos), ouvindo = baixa para o rádio e inclina; sempre um pouco viva
  const acen = Math.max(0, ...(r.acenos || []).map(t => { const x = (f - q(t)) / F; return x > 0 && x < .9 ? Math.sin(x / .9 * Math.PI * 2) * (1 - x / .9) : 0; }));
  const jan = Math.max(0, ...(r.olhaJanela || []).map(t => rampa(f, t, t + .7, .25, .35)));
  giraW(B.Bip01_Neck, X, falando * (.07 * voz + .05 * (voz - voz2)) + ouvindo * .1 + .17 * acen - jan * .25);
  giraW(B.Bip01_Head, X, falando * .06 * voz + .02 * Math.sin(f * .11 + ph) + .14 * acen - jan * .1);
  giraW(B.Bip01_Head, Y, falando * .06 * Math.sin(f * .09 + ph) + .07 * Math.sin(f * .027 + ph) + .03 * Math.sin(f * .071) + jan * (a.janela ?? .5));
  giraW(B.Bip01_Head, Zf, ouvindo * .09 + .03 * Math.sin(f * .021 + ph)); refaz(h);
  // mão livre (esquerda) marca o ritmo quando fala
  const g = (a.gesto ?? .6) * falando;
  if (g > .01) { const bate = Math.max(0, voz - voz2) * 1.6 + .25 * voz;
    giraW(B.Bip01_L_UpperArm, X, -g * (.18 + .12 * Math.sin(f * .05 + ph))); refaz(h);
    giraW(B.Bip01_L_Forearm, X, -g * (.35 + .5 * bate)); giraW(B.Bip01_L_Hand, Zf, -g * .25 * Math.sin(f * .13)); refaz(h); } };
for (const k of Object.keys(H)) H[k].posClip = vivo(k);

// ---------- zumbis do lado de fora da janela da casa ----------
await PZ.addClips('z_doorclaw', 'z_door');
const ZJ = PL.zumbis.map((p, n) => ({ h: Z[n], ...p }));

// ---------- tempo: o que cada ator faz ----------
// atuação: atores.<k>.clipes = [[t, clipe, repete?, emCima?]]; emCima = clipe do tronco por cima (sentado falando no rádio)
const SEG = Object.fromEntries(Object.entries(ROUPA).map(([k, r]) => [k, r.clipes.map(([t, n, rep, cima]) => ({ a: q(t), n, rep, cima }))]));
const clipDe = (k, f) => { const L0 = SEG[k]; let i = 0; L0.forEach((s, n) => { if (f >= s.a) i = n; }); const s = L0[i], x = f - s.a;
  const um = (n, x, rep) => rep === 'rev' ? [n, Math.max(0, PZ.clipLen(n) - 1 - x), false] : rep ? [n, x, true] : [n, Math.min(x, PZ.clipLen(n) - 1), false];   // 'rev': tocado ao contrário (sentar → levantar)
  const c = um(s.n, x, s.rep); if (s.cima) c[3] = um(s.cima, x, true);
  if (i > 0 && x < 8) { const p = L0[i - 1], cp = um(p.n, f - p.a, p.rep); c[4] = [cp[0], cp[1], cp[2], 1 - sm(x / 8)]; }   // mistura de 8 quadros entre clipes
  return c; };
const falaNoAr = (k, f) => PL.falas.some(x => f >= q(x.t) && f < q(x.t + x.dur) && (!ROUPA[k].semRadio || x.t < ROUPA[k].semRadio));   // LED acende ao transmitir e ao receber

const CUT = i => window.__CUTS[i];
let CUR = 0;
const wp = (h, b) => h.pz.bones[b].getWorldPosition(V(0, 0, 0));
const mundo = f => { const p = PL.planos[CUR], lug = window.__CAMX?.lugar || p.lugar;   // __CAMX: câmera de teste no navegador
  Object.entries(LUG).forEach(([n, C]) => { if (n === lug) C.show(); });
  dust.visible = false; shards.forEach(s => { s.m.visible = false; });
  // atores do lugar
  for (const [k, r] of Object.entries(ROUPA)) { const h = H[k], on = r.lugar === lug && (!r.sai || f < q(r.sai)); h.g.visible = on; if (!on) continue;
    let [x, z] = [r.pos[0], r.pos[1]], ry = r.ry;   // anda = [[t, x, z]...]: caminho por pontos; olha para onde anda; no fim, ryFim
    if (r.anda && f >= q(r.anda[0][0])) { const A = r.anda; let s = 0; while (s < A.length - 2 && f >= q(A[s + 1][0])) s++; const a = A[s], b = A[s + 1], u = clamp((f - q(a[0])) / (q(b[0]) - q(a[0])));
      x = lerp(a[1], b[1], u); z = lerp(a[2], b[2], u); ry = Math.atan2(b[1] - a[1], b[2] - a[2]); if (u >= 1 && r.ryFim != null) ry = lerp(ry, r.ryFim, sm((f - q(b[0])) / 10)); }
    FR = f; h.camadaUp = ['s_idle_usemegaphone', f, true, radioPeso(k, f), r.come ? /Spine|Neck|Head|R_Clavicle|R_UpperArm|R_Forearm|R_Hand|R_Finger/ : undefined];
    h.camadaUp0 = r.come ? [r.come[0], f * (r.come[1] ?? 1), true, r.come[2] ?? 1, /L_Clavicle|L_UpperArm|L_Forearm|L_Hand|L_Finger/] : null;   // rascunho 6: o caçador come no espeto enquanto conversa
    const P0 = K(lug, x, z); pose(h, { x: P0.x, z: P0.z, ry, clip: clipDe(k, f) }); PZ.apoiar(h, 0);
    const [sob, raiva, sorri] = emocao(k, f); ROSTO[k]({ boca: Math.max(BOCA(r.voz, f), mastiga(k, f)), olho: piscar(f, k.charCodeAt(0) * 13), sob, raiva, sorri });
    RADIO[k].visible = !r.semRadio || f < q(r.semRadio); LED[k].visible = falaNoAr(k, f) && Math.sin(f * 1.3) > -.6;
    if (MART[k]) MART[k].visible = !!r.martelo && f >= q(r.martelo); }
  BICHOS.forEach(b => { b.g.visible = lug === 'mata'; if (lug === 'mata') PZ.animalClip(b.g, b.clip, f * b.vel + b.fase, true); });
  // zumbis na janela
  ZJ.forEach(z => { z.h.g.visible = lug === 'casa'; if (lug !== 'casa') return; const P0 = K('casa', z.pos[0], z.pos[1]); pose(z.h, { x: P0.x, z: P0.z, ry: z.ry, clip: [z.clip, f * z.vel + z.fase, true] }); PZ.apoiar(z.h, 0); });
  // luzes do lugar
  for (const [s, c] of FONTES[lug]) { const P0 = K(lug, c[0], c[1]); s.set(f, P0.x, P0.z, 1); }
  const W = K('casa', L.lua[0], L.lua[1]); LUA.x = W.x; LUA.z = W.z; LUA.k = lug === 'casa' ? 1 : 0;
  LM[lug].update(f);
  FOGOS.forEach(({ m, x, y, z, alt, raio, i }) => { const per = 11 + R7(i + 70) * 9, a = ((f + R7(i + 71) * per) % per) / per, tr = Math.sin(f * (.7 + R7(i + 73) * .6) + i * 1.7), r0 = raio * (.3 + R7(i + 72) * .7), ang = i * 2.4 + Math.sin(f * .07 + i) * .4;
    const hh = alt * (.55 + .6 * R7(i + 74)) * (1 + .22 * tr) * (1 - a * .4); m.position.set(x + Math.cos(ang) * r0 + tr * alt * .04, y + a * alt * .12, z + Math.sin(ang) * r0); m.scale.set(hh * .5, hh, 1); m.material.opacity = .55 - a * .25; });
  BRASAS.forEach((b, i) => { b.material.opacity = .55 + .2 * Math.sin(f * .5 + i) + .1 * Math.sin(f * 1.3 + 1); });
  RADIO_MESA.visible = f >= q(ROUPA.b.semRadio);
  VELAL.intensity = lug === 'casa' ? L.vela[4] * (.92 + .05 * Math.sin(f * .9) + .03 * Math.sin(f * 2.3)) : 0; { const c = K('casa', L.vela[0], L.vela[1]); VELAL.position.set(c.x, .32, c.z); }
  FORNOL.intensity = lug === 'forja' ? L.forja[4] * (.88 + .08 * Math.sin(f * .8) + .04 * Math.sin(f * 2.9 + 1)) : 0; { const c = K('forja', PL.forno[0], PL.forno[2] + .5); FORNOL.position.set(c.x, PL.forno[1] + .35, c.z); }
  LUAR.intensity = lug === 'casa' ? L.lua[4] : 0; if (lug === 'casa') { const A0 = K('casa', 2.4, 1); LUAR.position.set(A0.x + .5, 3.2, A0.z - 4); LUAR.target.position.set(A0.x, .8, A0.z); LUAR.target.updateMatrixWorld(); }
  POE.m.visible = lug === 'casa'; if (lug === 'casa') for (let k = 0; k < POE.n; k++) { const u = R7(k + 300), v = R7(k + 301), w = R7(k + 302), t = f / 30;
    POE.a.set([2.2 + u * 1.6 + Math.sin(t * .3 + k) * .08, .5 + ((v * 1.6 + t * .03 * (w - .4)) % 1.6 + 1.6) % 1.6, -.4 + w * 1.4 + Math.cos(t * .25 + k) * .06], k * 3); }
  if (lug === 'casa') POE.m.geometry.attributes.position.needsUpdate = true;
  if (lug === 'mata') { const c = K('mata', 0, 0);
    for (let k = 0; k < 4; k++) { const fa = (f + k * 45) % 180, P1 = K('mata', -3 + k * 2, -2.5 + (k % 2) * 5); puff(P1.x, .05, P1.z, fa, { n: 3, seed: 80 + k + Math.floor((f + k * 45) / 180) * 4, life: 180, spread: 1.4, rise: .12, size: 1.6, color: '#5a6a80', op: .06 }); }   // névoa rasteira na mata
    for (let k = 0; k < 2; k++) puff(c.x, .25, c.z, (f + k * 20) % 40, { n: 6, seed: 9 + Math.floor((f + k * 20) / 40) * 7 + k, life: 40, spread: .25, rise: 1.4, size: .35, color: '#2a2420', op: .22 });   // fumaça da fogueira
    for (let k = 0; k < 3; k++) puff(c.x, .3, c.z, (f + k * 9) % 26, { n: 3, seed: 40 + Math.floor((f + k * 9) / 26) * 5 + k, life: 26, spread: .18, rise: 1.6, size: .035, color: '#ffb050', op: 1 }); }   // brasas subindo
  if (lug === 'forja') { const c = K('forja', L.forja[0], L.forja[1]); puff(c.x, 1.1, c.z, f % 50, { n: 5, seed: 3 + Math.floor(f / 50), life: 50, spread: .3, rise: 1.6, size: .4, color: '#3a3430', op: .2 });   // fumaça da forja
    const b = ROUPA.b; if (b.martelo != null && f >= q(b.martelo + .5)) { const x = (f - q(b.martelo + .5)) % q(.75), P0 = K('forja', bi + .1, bj - .02); puff(P0.x, topoBig + .02, P0.z, x, { n: 9, seed: 7 + Math.floor(f / 22) * 3, life: 10, spread: .3, rise: .45, size: .028, color: '#ffd27a', op: 1 }); } }   // faíscas a cada martelada
  return p; };

// ---------- câmera: olho e alvo por plano (no lugar, em ladrilhos), [início, fim] anda ao longo do plano ----------
const TREMOR = PL.tremor.map(q);
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
const vale = (v, u) => Array.isArray(v[0]) ? v[0].map((a, i) => lerp(a, v[1][i], u)) : v;
const take = i => (lf, f, len) => { CUR = i; const p0 = mundo(f), p = window.__CAMX ? { ...p0, ...window.__CAMX } : p0, u = sm(lf / Math.max(1, len - 1));
  const [oi, oy, oj] = vale(p.olho, u), [ai, ay, aj] = vale(p.alvo, u), O = K(p.lugar, oi, oj), A = K(p.lugar, ai, aj);
  const fov = Array.isArray(p.lente) ? lerp(p.lente[0], p.lente[1], u) : (p.lente || 40);
  const olho = V(O.x, oy, O.z).add(mao(f, p.mao ?? .012));
  const t = TREMOR.reduce((m, b) => Math.max(m, f >= b && f < b + 9 ? .02 * (1 - (f - b) / 9) : 0), 0); if (t && p.lugar === 'casa') olho.add(V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(t));
  const alvo = p.segue ? (() => { const g = H[p.segue].g.position; return V(g.x, ay, g.z); })() : V(A.x, ay, A.z);   // "segue": a câmera mira o ator (caminhada)
  livre(olho, alvo, fov); const gi = Array.isArray(p.giro) ? lerp(p.giro[0], p.giro[1], u) : (p.giro || 0); if (gi) camP.rotateZ(gi); fpCamera(camP);
  PRETO.style.opacity = p.preto ? sm((lf - (len - p.preto)) / p.preto) : 0;
  const ant = PL.planos[i - 1], prox = PL.planos[i + 1];
  let e = 0; if (ant && ant.lugar !== p0.lugar && lf < TRANS.depois) e = 1 - lf / TRANS.depois; if (prox && prox.lugar !== p0.lugar && lf >= len - TRANS.antes) e = Math.max(e, (lf - (len - TRANS.antes) + 1) / (TRANS.antes + 1));
  estatica(e * TRANS.forca, f);
  if (e > 0) camP.position.x += (((f * 7919) % 13) / 13 - .5) * .03 * e; };
const PRETO = document.getElementById('preto');
// transição entre lugares (rascunho 5): o corte passa pelo rádio — 2 quadros de estática antes e 4 depois, com o chiado na trilha (epradio.sfx.py)
const EST = document.getElementById('estatica'), ESTX = EST.getContext('2d'), ESTI = ESTX.createImageData(270, 480);
const estatica = (v, f) => { EST.style.opacity = v.toFixed(3); if (v <= 0) return; const d = ESTI.data; let x = (f * 2654435761) >>> 0;
  for (let i = 0; i < d.length; i += 4) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const row = (i / 4 / 270) | 0, lin = (row + f * 37) % 61 < 3 ? 90 : 0, c = (x & 255) * .75 + lin;
    d[i] = c * .85; d[i + 1] = c * .92; d[i + 2] = c; d[i + 3] = 255; } ESTX.putImageData(ESTI, 0, 0); };
const TRANS = PL.transicao || { antes: 2, depois: 4, forca: .55 };
window.__R = { LM, FONTES, LUA, LUAR, VELAL, H, LUG, K, camP };   // sondas no navegador
run(PL.planos.map((_, i) => take(i)));
