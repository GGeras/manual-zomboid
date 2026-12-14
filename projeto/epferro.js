// CURTA "Ferro-velho" (13/12, revisão 3) — só o MUNDO (skill cinema-3d): o mapa da Sandbox (assets/sandbox/ferroVelhoCurta.cena.json, montarSandbox
// = o mesmo do vídeo), o mecânico (PZ.PERSONAGENS.mecanico via EP.visual) e os zumbis do jogo numa linha do tempo contínua.
// Câmeras e tempos: epferro.plano.json (a luta: plano.acao). História: trabalha na bateria → o alarme do carro dispara → só 3 zumbis saem do meio
// das carcaças (alívio) → vai até cada um e mata os três, cada um num lugar (o 3º vem do portão: ele corre) → calma, sangue na roupa → volta para a
// bateria → a câmera sobe: uma horda enorme vem para o ferro-velho (o alarme chamou).
// Clipes do jogo: s_makinglow, s_idle, s_wipe, s_hitreact, s_breath, s_idleaim1h, s_walkaim1h, s_attack1h(2,3), s_walk, s_walkslow, s_run, s_lootlow, s_packbox (rev. 8: carregar a bateria);
// z_walk, z_walk2, z_lunge, z_death, z_deathleft.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { fpCamera } from './tiles.js';
import { montarSandbox, PAREDES } from './cena.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
// rev. 8 (medidos no navegador): VEI = ladrilho ao lado do capô aberto; CARREGA_Q = quadro do Bob_IdlePackBox com as duas mãos na caixa;
// OLHA_CEU = quanto a cabeça sobe (rad) ajoelhado; BAT_DESLOCA = da média das palmas ao centro da bateria; BAT_GIRA = giro dela no corpo
// rev. 11 (Bruno: "aumente um pouco a bateria"): 0,39 m de comprimento; as mãos abrem junto (quadro 21,5 do Bob_IdlePackBox: palmas a 0,42 m)
const VEI = [22.4, 9.45], CARREGA_Q = 21.5, OLHA_CEU = 1.5, BAT_DESLOCA = V(0, -.1, .06), BAT_GIRA = Math.PI / 2;   // de uma palma à outra: o comprimento da bateria
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());
const ang = a => ((a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;   // diferença de ângulo em (−π, π]

// ---------- lugar: o mapa da Sandbox sem pessoas (ele e os zumbis andam aqui, pelo código) ----------
const PALCO = [...scene.children];
PALCO.forEach(c => { if (!c.isLight) c.visible = false; });   // palco padrão do engine (rua, casas) fora
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/ferroVelhoCurta.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
// rev. 4: o muro do mapa (chapa_ondulada = industry_trucks_01_34/35) é o desenho de uma PORTA DE GARAGEM do jogo (GarageDoor) repetida:
// errado. Ferro-velho do jogo é cercado de alambrado: fencing_01_56 (WallNTrans) e fencing_01_58 (WallWTrans), dá para ver o deserto através
PAREDES.alambrado = { nome: 'Alambrado', grupo: 'Metal', w: 'fencing_01_58', n: 'fencing_01_56', jw: null, jn: null, pw: null, pn: null, cor: '#8b8b86' };
CENA.paredes.forEach(p => { if (p.tex === 'chapa_ondulada') p.tex = 'alambrado'; });
// rev. 10 (Bruno: "o carro em que ele põe a bateria mais novo, no máximo arranhado ou vidro trincado; os outros mais quebrados, desmontados,
// enferrujados, com as peças do lado do carro de onde saíram"): ferrugem e dano do jogo (Veh_Rust, Veh_Damage1/2, pz.js vehicle) e rodas tiradas
// (o canto arria). kit = o que saiu daquele carro e fica no chão ao lado dele: roda (da roda tirada), disco (freio da roda tirada), pneus
// (rodas empilhadas), capo (capô arrancado na batida de frente), motor (peças do motor na frente), escape (escapamento atrás)
const DESMONTE = {
  f120: { item: 'veiculo.car_normal', dano1: .45 },   // o carro do conserto: inteiro (era o batido de frente); só riscos e vidro trincado
  h74: { ferrugem: .55, dano1: .7, dano2: .25, semRodas: [3], kit: [['roda', 3], ['disco', 3]] },
  h75: { ferrugem: .75, dano2: .45, kit: [['escape']] },
  h76: { ferrugem: .3 },
  g33: { ferrugem: .9, dano2: .6, semRodas: [1], kit: [['roda', 1], ['disco', 1]] },
  g48: { ferrugem: .8, dano2: .8, semRodas: [2], kit: [['roda', 2]] },
  g49: { ferrugem: .9, dano2: .5, kit: [['capo'], ['motor']] },
  g52: { ferrugem: .7, dano2: .7, kit: [['escape']] },
  g53: { ferrugem: .85, dano1: .6, semRodas: [0, 1], kit: [['pneus', 0], ['disco', 1]] },
  g59: { ferrugem: .7, dano2: .6, kit: [['motor']] },
  g110: { ferrugem: .8, dano2: .4 }, g111: { ferrugem: .6, dano1: .5 }, f129: { ferrugem: .7, dano2: .5 },
  f128: { ferrugem: 1, semRodas: [0, 1, 2, 3], kit: [['pneus', 2]] },
  r2: { ferrugem: .8 }, r3: { ferrugem: .9, dano2: .6, semRodas: [2, 3], kit: [['pneus', 3]] }, r4: { ferrugem: .85, kit: [['capo']] },
  r5: { ferrugem: .3, dano2: .5 }, r7: { ferrugem: .3, dano2: .5 }, r9: { ferrugem: .3, dano2: .5 }, r10: { ferrugem: .3, dano2: .5 } };
// rev. 12 (Bruno: "refinar o cenário em volta para um encerramento melhor"): a rodovia vista de cima tinha só 3 carros e nenhuma marca. Agora
// carcaças queimadas e batidas do jogo pelo acostamento (a pista do meio fica livre para os zumbis da rodovia), tortas como largadas na fuga
// [uid, veículo do catálogo, ladrilho i, j, giro 0..3, desvio (graus), cor, ferrugem]
[['x1', 'car_carnormal_burnt', 9.5, -.4, 1, 24], ['x2', 'car_smallcar_burnt', 13.2, 6.3, 3, -32], ['x3', 'car_pickupburnt', 26.5, 6.4, 1, 58],
  ['x4', 'car_suv_burnt', 45, -.6, 1, 12], ['x5', 'car_van_burnt', -7, 6.2, 3, -14], ['x6', 'car_moderncarburnt', 55, -.2, 1, 38],
  ['x7', 'car_offroadcrash_front', -22, .2, 1, -8, '#5b6b4a', .7], ['x8', 'car_smallcarcrash_left', 68, 6.0, 3, 20, '#c7bfa8', .6]]
  .forEach(([uid, v, x, z, rot, g, cor, ferrugem]) => CENA.objetos.push({ uid, item: 'veiculo.' + v, categoria: 'veiculo', x, z, andar: 0, rot, w: 2, d: 5, giro: [0, g, 0], ...(cor ? { cor, ferrugem, dano2: .6 } : {}) }));
CENA.objetos.forEach(o => DESMONTE[o.uid] && Object.assign(o, DESMONTE[o.uid]));
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j) => ({ x: X0 + .5 + i, z: Z0 + .5 + j });   // ladrilho da Sandbox → mundo (o mesmo do cena.js)
// rev. 3 (luz): os pisos e paredes do mapa eram MeshBasic tingidos (sem luz nem sombra: imagem chapada). Agora recebem a luz do sol e as sombras
// dos carros, da cerca e das pessoas; o que tem volume (paredes, cerca, caixas) também faz sombra
const MATL = new Map();
const acender = () => MAPA.C.G.traverse(o => { const m = o.material; if (!m || !m.isMeshBasicMaterial || o.userData.sangue) return;
  let n = MATL.get(m); if (!n) { n = new THREE.MeshLambertMaterial({ map: m.map, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest, side: m.side,
      depthWrite: m.depthWrite, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits });
    n.color.copy(m.color); MATL.set(m, n); }
  o.material = n; o.receiveShadow = true; if (o.geometry && o.geometry.type === 'BoxGeometry') o.castShadow = true; });
acender();
// alambrado: arame fino, o deserto aparece através (com mipmap o arame some ao longe como no jogo, em vez de virar um muro escuro)
{ const vistos = new Set(); MAPA.C.G.traverse(o => { if (!o.isMesh || !/^fencing_01_/.test(o.userData.tile || '')) return; o.castShadow = true; o.renderOrder = 2; const m = o.material; if (vistos.has(m)) return; vistos.add(m);
  m.transparent = true; m.alphaTest = .02; m.depthWrite = false; m.color.setScalar(1.35); m.map.generateMipmaps = true; m.map.minFilter = THREE.LinearMipmapLinearFilter; m.map.anisotropy = 8; m.map.needsUpdate = true; m.needsUpdate = true; }); }
let CARRO = null; MAPA.C.G.traverse(o => { if (o.userData && o.userData.kind === 'carnormalsmash_front' && Math.abs(o.position.z - 12.5) < .2) CARRO = o; });
// rev. 4 ("objetos brilhando, ignorando a luz"): os itens do jogo vêm com a própria textura acesa a 20% (emissiveMap, para não sumirem no escuro
// dos episódios); ao sol baixo e na sombra isso fazia o galão, a caixa de ferramentas e as peças brilharem. Aqui só o sol e o céu iluminam
// (os faróis do carro, userData.lm, continuam acendendo no alarme)
const LUZES = new Set(); MAPA.C.G.traverse(o => { if (o.userData && o.userData.lm) LUZES.add(o.userData.lm); });
MAPA.C.G.traverse(o => { const m = o.material; if (m && m.emissive && !LUZES.has(m) && m.emissiveMap) { m.emissiveIntensity = 0; m.needsUpdate = true; } });
// rev. 4 ("proporção fora de escala"): as malhas de item do jogo entram no tamanho do ícone de chão do jogo, maiores que o objeto real (roda com
// 1,1 m, caixa de ferramentas com 78 cm, ratos com 1 m, gerador com 1,2 m). Cada peça volta à maior medida real (m), só diminui
const REAL = { 'objeto.gascan': .42, 'objeto.gascan_ground': .45, 'objeto.jerrycan': .47, 'objeto.toolbox_ground': .5, 'objeto.wheel': .64, 'objeto.lugwrench': .5,
  'objeto.pipewrench': .45, 'objeto.carbatterycharger': .38, 'objeto.tirepump': .62, 'modelo.carjack': .72, 'modelo.cardoor': 1.15, 'modelo.carseat': 1.05,
  'objeto.engineparts': .6, 'modelo.generator': .7, 'objeto.biggastank': .95, 'objeto.gastank': .8, 'objeto.propanetank': .46, 'modelo.radio_black': .32,
  'objeto.smashedbottle': .26, 'modelo.beerbottle': .25, 'animal.rat': .32, 'animal.rat-white': .32, 'objeto.w_hammer': .33, 'objeto.w_blowtorch': .3,
  'objeto.w_hacksaw': .45, 'objeto.w_crowbar': .75, 'objeto.cigpack': .09, 'objeto.beercan_ground': .12, 'objeto.brakedisk': .3, 'objeto.carhood': 1.45,
  'objeto.cartrunklid': 1.2, 'objeto.calculator': .15, 'modelo.calculator': .15, 'modelo.carbattery': .39, 'objeto.unusablemetal': .8, 'objeto.suspension': .7,
  'objeto.muffler': 1.0, 'objeto.bowlground': .2, 'objeto.dogfoodbag': .5 };
{ const usados = new Set(), caixa = new THREE.Box3(), tam = new THREE.Vector3();
  CENA.objetos.filter(o => REAL[o.item]).forEach(o => { let g = null, bd = .6;
    MAPA.C.G.children.forEach(c => { if (c.type !== 'Group' || usados.has(c)) return; const d = Math.hypot(c.position.x - o.x, c.position.z - o.z); if (d < bd) { bd = d; g = c; } });
    if (!g) return; usados.add(g); const r = g.rotation.clone(); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true); caixa.setFromObject(g, true).getSize(tam); g.rotation.copy(r);
    const k = REAL[o.item] / Math.max(tam.x, tam.y, tam.z); if (k < .95) g.scale.multiplyScalar(k); }); }

// rev. 4: telhado 3D no galpão (o mapa só tem as paredes; vazio por cima). Duas águas de chapa ondulada do jogo: o desenho da parede
// walls_garage_02_2 endireitado (cada coluna do sprite isométrico sobe até alinhar o topo), com as ondas descendo o caimento; empenas da mesma chapa
// rev. 5 ("sobrou uma construção sem teto"): o escritório de tijolo (ladrilhos 31..37 × 8..12) também leva o telhado de chapa
const GALPOES = [{ x0: 504.97, x1: 517.03, z0: 518.97, z1: 529.03, h: 2.45, sobe: 1.0, beiral: .35 }, { x0: 530.97, x1: 537.03, z0: 507.97, z1: 512.03, h: 2.45, sobe: .55, beiral: .3 }];
const TELHADO = new THREE.Group(); scene.add(TELHADO);
{ const img = await new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = './assets/tiles/walls_garage_02_2.png'; });
  const c0 = document.createElement('canvas'); c0.width = img.width; c0.height = img.height; const x0 = c0.getContext('2d'); x0.drawImage(img, 0, 0);
  const d = x0.getImageData(0, 0, img.width, img.height).data, cols = [];
  for (let x = 0; x < img.width; x++) { let t = -1, b = -1; for (let y = 0; y < img.height; y++) if (d[(y * img.width + x) * 4 + 3] > 200) { if (t < 0) t = y; b = y; } if (t >= 0) cols.push([x, t, b]); }
  const meio = cols.slice(4, -4), h = Math.min(...meio.map(([, t, b]) => b - t)) - 4, c = document.createElement('canvas'); c.width = meio.length; c.height = h;
  const cx = c.getContext('2d'); meio.forEach(([x, t], i) => cx.drawImage(img, x, t + 2, 1, h, i, 0, 1, h));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 8;
  const mat = new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, color: '#c9b6a2' });   // chapa velha, um pouco enferrujada
  for (const G of GALPOES) { const zm = (G.z0 + G.z1) / 2, meia = (G.z1 - G.z0) / 2, inc = G.sobe / meia, topo = G.h + G.sobe;
  // quad em coordenadas do mundo; uv: u = metros ao longo do caimento (1 m = largura do desenho), v = metros ao longo do galpão (2,45 m = altura)
  const quad = (P, UV) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV.flat(), 2));
    g.setIndex(P.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; TELHADO.add(m); };
  const xa = G.x0 - G.beiral, xb = G.x1 + G.beiral, L = Math.hypot(meia + G.beiral, G.sobe + G.beiral * inc), V = l => l / 2.45;
  for (const s of [-1, 1]) { const ze = zm + s * (meia + G.beiral), ye = G.h - G.beiral * inc;
    quad([[xa, topo, zm], [xb, topo, zm], [xb, ye, ze], [xa, ye, ze]], [[0, V(0)], [0, V(xb - xa)], [L, V(xb - xa)], [L, V(0)]]); }
  for (const x of [G.x0 + .02, G.x1 - .02])   // empenas: o triângulo entre o alto da parede e a cumeeira
    quad([[x, G.h, G.z0], [x, G.h, G.z1], [x, topo, zm]], [[0, 0], [(G.z1 - G.z0), 0], [meia, G.sobe / 2.45]]); } }

// ---------- luz: fim de tarde no deserto (o frame() do engine chama light('day') a cada quadro: reaplicada no mundo(f)) ----------
// rev. 3: céu de pôr do sol (zênite azul → horizonte laranja, brilho em volta do sol), neblina de poeira da mesma cor do horizonte, sol baixo
// do oeste (sombras longas), sombra cobrindo o pátio inteiro
let LONGE = 0;   // 0..1: na subida final a neblina abre para mostrar a horda
const NEB = new THREE.Color('#c48c62'), SOL = V(-30, 11, -8);
const tarde = () => { scene.background.copy(NEB); scene.fog.color.copy(NEB); scene.fog.near = lerp(26, 85, LONGE); scene.fog.far = lerp(115, 300, LONGE);
  hemi.color.set('#a9bcd6'); hemi.groundColor.set('#8a6040'); hemi.intensity = 1.0; sun.color.set('#ffb070'); sun.intensity = 2.2; };
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 100 }); sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(4096, 4096); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.normalBias = .04;
const CEU = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { sol: { value: SOL.clone().normalize() }, hor: { value: new THREE.Vector3(.77, .55, .38) } },
  vertexShader: 'varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec3 vd; uniform vec3 sol, hor;
    void main(){ float h = vd.y; vec3 meio = vec3(.86, .6, .42), zen = vec3(.27, .38, .56);
      vec3 c = mix(hor, meio, smoothstep(0., .08, h)); c = mix(c, zen, smoothstep(.08, .55, h)); if (h < 0.) c = hor;
      float s = max(dot(vd, sol), 0.); c += vec3(1., .66, .36) * (pow(s, 60.) * .9 + pow(s, 8.) * .22);
      gl_FragColor = vec4(c, 1.); }` }));
CEU.renderOrder = -10; CEU.frustumCulled = false; scene.add(CEU);

// ---------- quem é quem ----------
const QF = s => Math.round((s + .3) * 30) - 3;   // segundo do plano → quadro a 30 fps (igual aos cortes: ep-core põe T + 0,2 s)
const ACAO = window.PLANO.acao;
// rev. 8 ("o pensamento ao mesmo tempo que ele arruma a bateria"): fala e helicóptero acontecem AJOELHADO, no conserto; CEUT = o olhar para o céu
const CEUT = ACAO.ceu;
const CUT = m => window.__CUTS[window.PLANO.planos.findIndex(p => p.marca === m)];   // corte do plano com essa "marca"
// lugares da luta (rev. 3: cada zumbi morre num lugar): P0 = a bateria; A = no corredor das carcaças (à frente); B = à esquerda, atrás da
// picape e do sedã; C = entre a bateria e o portão da rodovia
// rev. 5 ("posição da bateria sem sentido"): a bateria saiu do meio da lateral do carro para o chão logo à frente do para-choque, junto do
// capô aberto (ladrilho z 10,3 = frente do carro); ele se ajoelha ali, de costas para o carro (a câmera de frente não entra na lataria)
// rev. 11 (Bruno: "zumbi longe, teleportando; 2º atravessa parede"): lugares em plano.acao.lugares (ladrilhos), perto da bateria e no chão livre:
// A = o 1º vem pelo corredor entre as carcaças (sul); B = o 2º vem pela passagem entre os carros do oeste (antes saía de dentro do galpão);
// C = o 3º entra pelo portão da rodovia. Cada corpo cai longe do caminho seguinte dele
const LT = ACAO.lugares, LUG = Object.fromEntries(Object.entries(LT).map(([k, [i, j]]) => [k, W(i, j)]));
// rev. 16 (Bruno: "retocar a distância entre os zumbis e o personagem nos 3 takes"): chegam a 0,95–0,98 m (eram 0,72–0,8: medido, o peito dele
// ficava a 0,35–0,64 m da cabeça do zumbi; agora 0,56–0,84 m e a chave chega a 2–14 cm da cabeça no golpe). O 2º chega pela direção em que ele
// anda (B mudou no plano; ele andava 17–28° de lado para o zumbi, 00:40)
const ROTAS = [   // [caminho em ladrilhos], lugar do golpe, ângulo de chegada em volta dele (rad, 0 = +z), distância, velocidade (m/s), morte
  { pts: [[18.6, 24.5], [18.9, 19.0]], lug: 'A', a: -.1, r: .98, v: 1.05, morte: 'z_death' },
  { pts: [[10.5, 10.85], [16.4, 10.95]], lug: 'B', a: -2.4, r: .95, v: 1.1, morte: 'z_deathleft' },
  { pts: [[18.2, 3.2], [18.2, 6.0]], lug: 'C', a: Math.PI, r: .95, v: 1.0, morte: 'z_death' }];
const P0 = LUG.P0;
// rev. 8 ("no fim ele pega a bateria com as duas mãos e vai até um veículo"): V = ao lado do capô aberto do carro que ele conserta
LUG.V = W(VEI[0], VEI[1]); const FRENTE_V = { x: 523, z: 510.8 };   // o meio do para-choque, onde fica o capô aberto
const RY0 = 2.88;           // rev. 5: ajoelhado de frente para a bateria, o capô aberto atrás dele
// chave inglesa do jogo na mão direita: a malha de ARMA (weapons/1handed/Wrench.x, como o w_bat), presa no osso de arma do jogo
// (rev. 2: a malha de item ficava solta ao lado do punho)
// o osso de arma só fica na palma nos clipes de arma (no s_idle/s_makinglow ele anda solto): a chave vai presa na MÃO, no ponto que o
// Bip01_Prop1 ocupa no s_idlebat (medido aqui), e acompanha a mão em todos os clipes
// rev. 3: a medida tem de vir com o esqueleto SINCRONIZADO (PZ.sync); antes saía da pose anterior e a chave ficava a 37 cm da palma (voando)
// rev. 5 ("chave ainda torta na mão"): a chave é arma de UMA mão no jogo (Wrench: SwingAnim Bat sem TwoHandWeapon → AnimSet 1HDefault,
// Bob_Attack1Hand*); o jogo prende a malha no Bip01_Prop1 sem deslocamento. Medido na guarda de uma mão do jogo (s_idleaim1h), onde o Prop1
// fica na palma, e preso na mão nesse ponto (no s_idle/s_makinglow o Prop1 anda solto)
const CHAVE = new THREE.Group(); { pose(S, { x: P0.x, z: P0.z, ry: 0, clip: ['s_idleaim1h', 0, true] }); S.g.visible = true; S.clip = ['s_idleaim1h', 0, true]; PZ.sync(S); S.g.updateMatrixWorld(true);
  const L = S.pz.bones.Bip01_R_Hand.matrixWorld.clone().invert().multiply(S.pz.bones.Bip01_Prop1.matrixWorld); L.decompose(CHAVE.position, CHAVE.quaternion, CHAVE.scale); CHAVE.scale.setScalar(1);
  CHAVE.add(PZ.propMesh('w_wrench')); PZ.attach(S, 'Bip01_R_Hand', CHAVE); }
// rev. 8: para pegar a bateria com as duas mãos ele enfia a chave no cinto, do lado direito (a mesma malha, cabo para baixo)
const CINTO = PZ.propMesh('w_wrench'); CINTO.visible = false; scene.add(CINTO);

// a bateria do chão (malha do jogo, carbattery) e uma cópia dela que ele leva com as DUAS mãos no fim (rev. 8: fica entre as palmas)
let BAT_CHAO = null, BAT_MAO = null;
{ const o = CENA.objetos.find(o => o.uid === 'f122'); let bd = .6;   // a bateria do conserto (a outra fica na sucata)
  if (o) MAPA.C.G.children.forEach(c => { if (c.type !== 'Group') return; const d = Math.hypot(c.position.x - o.x, c.position.z - o.z); if (d < bd) { bd = d; BAT_CHAO = c; } });
  // rev. 13 (Bruno: "retoque ao pegar a bateria"): no chão ela fica atravessada na frente dele (comprimento de uma mão à outra), como ele a carrega;
  // antes girava ~100° no ar ao sair do chão
  if (BAT_CHAO) { BAT_CHAO.rotation.y = RY0 + BAT_GIRA; BAT_CHAO.updateMatrixWorld(true); }
  if (BAT_CHAO) { BAT_MAO = new THREE.Group(); const b = BAT_CHAO.clone(true); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); b.updateMatrixWorld(true);
    const cx = new THREE.Box3().setFromObject(b, true), cc = cx.getCenter(new THREE.Vector3()); b.position.sub(cc);
    BAT_MAO.add(b); BAT_MAO.userData.base = b; BAT_MAO.userData.chao = BAT_CHAO.getWorldPosition(new THREE.Vector3()).add(cc.clone().applyQuaternion(BAT_CHAO.getWorldQuaternion(new THREE.Quaternion())));
    BAT_MAO.userData.ry = BAT_CHAO.rotation.y; BAT_MAO.visible = false; scene.add(BAT_MAO); } }

// ---------- deserto em volta (rev. 2): areia do jogo até o horizonte, a rodovia seguindo dos dois lados, pedras, feno seco e galhos ----------
// tudo malha/sprite de chão do jogo (regra 14); o mapa ocupa os ladrilhos 0..39 × 0..31 (rodovia em j 0..5)
const NO_MAPA = (i, j) => i >= 0 && i <= 39 && j >= 0 && j <= 31, FAIXA = 'street_trafficlines_01_26';
MAPA.C.chao(['blends_natural_01_5', 'blends_natural_01_6', 'blends_natural_01_7', 'blends_natural_01_0'], -150, -110, 190, 170, { sorte: true, pula: (i, j) => NO_MAPA(i, j) || (j >= 0 && j <= 5), y: .006 });
MAPA.C.chao(['floors_exterior_street_01_0', 'floors_exterior_street_01_1', 'floors_exterior_street_01_2', 'floors_exterior_street_01_3', 'floors_exterior_street_01_4', 'floors_exterior_street_01_5'], -150, 0, 190, 5, { sorte: true, pula: NO_MAPA, y: .006 });
MAPA.C.chao('blends_street_01_5', -150, 6, 190, 6, { pula: NO_MAPA, y: .007 });
// rev. 12 (encerramento): de cima, a rodovia era uma faixa cinza lisa. Agora a faixa amarela tracejada do jogo no meio (street_trafficlines_01)
// e rachaduras do asfalto do jogo (d_streetcracks_1) em parte dos ladrilhos, dentro e fora do mapa
{ const hs = (i, j) => { const x = Math.sin(i * 41.3 + j * 289.1) * 43758.5453; return x - Math.floor(x); };
  MAPA.C.chao(FAIXA, -150, 3, 190, 3, { pula: i => i % 2 !== 0, y: .02 });
  MAPA.C.chao(Array.from({ length: 24 }, (_, k) => 'd_streetcracks_1_' + k), -150, 0, 190, 5, { sorte: true, seed: 3, pula: (i, j) => hs(i, j) > .2, y: .018 }); }   // só as rachaduras secas (0..23; as outras têm mato verde)
acender();
let SEM = 11; const rnd = () => (SEM = (SEM * 9301 + 49297) % 233280) / 233280;
for (const [arq, ks] of [['MaterialWeapon', ['stone']], ['Food', ['haytuft']], ['Material', ['twigs']], ['JunkWeapon', ['largebranch_broken']], ['AnimalPart', ['cow_skull']]])
  await import(`./assets/pz/itens/${arq}.js`).then(m => PZ.addModelos({ mesh: Object.fromEntries(ks.map(k => [k, m.default.mesh[k]])), tex: Object.fromEntries(Object.entries(m.default.tex).filter(([t]) => ks.includes(t))) }));
const DESERTO = new THREE.Group(); scene.add(DESERTO); const PEDRA_COR = new THREE.Color('#a8865e');   // cor de areia (sRGB)
const peca = (nome, i, j, esc, achata = 1, sombra = true) => { const g = PZ.itemModel(nome); g.scale.set(esc, esc * achata, esc); g.rotation.y = rnd() * 6.28;
  // rev. 12: a pedra do jogo é cinza-clara e, de cima, virava manchas brancas no deserto; tingida da cor da areia em volta (poeira por cima)
  const tinta = nome === 'stone' ? PEDRA_COR : null;
  g.traverse(o => { if (o.isMesh) { o.castShadow = sombra; o.material = o.material.clone(); o.material.color.multiplyScalar(.82 + rnd() * .2); if (tinta) o.material.color.multiply(tinta); if (o.material.emissive) o.material.emissiveIntensity = 0; } });   // rev. 12: sem o brilho próprio de 20% dos itens (as pedras brilhavam ao sol baixo)
  g.position.set(X0 + .5 + i, 0, Z0 + .5 + j); DESERTO.add(g); return g; };
const touceira = (i, j, e) => { for (let k = 0; k < 3 + (rnd() * 3 | 0); k++) peca(k % 3 ? 'haytuft' : 'twigs', i + (rnd() - .5) * e * .5, j + (rnd() - .5) * e * .5, e * (2.2 + rnd() * 1.6), 1.4); };   // planta seca: feno e gravetos do jogo juntos
const pedra = (i, j, e) => { peca('stone', i, j, e * (2.5 + rnd() * 4), .55 + rnd() * .4); if (rnd() < .5) peca('stone', i + (rnd() - .5) * 1.4, j + (rnd() - .5) * 1.4, e * (1.2 + rnd() * 1.6), .6); };
for (let n = 0; n < 900; n++) {   // mais perto do ferro-velho = mais denso; fora da pista
  const a = rnd() * 6.28, d = 24 + Math.pow(rnd(), 1.6) * 110, i = 20 + Math.sin(a) * d * 1.1, j = 16 + Math.cos(a) * d;
  if (NO_MAPA(Math.floor(i), Math.floor(j)) || (j > -1.5 && j < 7)) continue;
  const r = rnd(); if (r < .5) touceira(i, j, 1); else if (r < .85) pedra(i, j, 1); else if (r < .97) peca('largebranch_broken', i, j, 1.4 + rnd(), 1, d < 60); else peca('cow_skull', i, j, 1.1); }
for (let n = 0; n < 70; n++) {   // dentro da cerca: mato seco encostado nas paredes e pedras soltas (longe do caminho dos zumbis e dele)
  const lado = n % 4, t = rnd(), i = lado === 0 ? 4 + t * 33 : lado === 1 ? 4 + t * 33 : lado === 2 ? 3.6 : 37.4, j = lado === 0 ? 7.6 : lado === 1 ? 30.4 : 8 + t * 22;
  if (rnd() < .7) touceira(i, j, .55); else pedra(i, j, .35); }
for (let n = 0; n < 160; n++) {   // pátio: pedrinhas, gravetos e feno soltos na areia (o chão não fica liso); longe dele (3,5 m)
  const i = 4 + rnd() * 33, j = 8 + rnd() * 22; if (Math.hypot(i - 20.2, j - 12.9) < 3.5 || [[19.0, 16.0], [17.6, 17.9], [19.5, 11.3]].some(([a, b]) => Math.hypot(i - a, j - b) < 1.8)) continue;   // nem nos lugares da luta
  const r = rnd(); if (r < .45) peca('stone', i, j, .6 + rnd() * 1.1, .7, false); else if (r < .75) peca('twigs', i, j, .8 + rnd() * .6, 1, false); else peca('haytuft', i, j, .9 + rnd() * .9, 1.2, false); }
for (let n = 0; n < 50; n++) { const i = -60 + rnd() * 160, j = rnd() < .5 ? -1 - rnd() * 1.5 : 6.4 + rnd() * 1.2; if (!NO_MAPA(Math.floor(i), Math.floor(j))) touceira(i, j, .7); }   // capim seco na beira da rodovia
// rev. 3 (ambiente): feno seco do jogo rolando com o vento pelo deserto e pela rodovia, do oeste para o leste
// rev. 9 (Bruno: "deixe mais redondo e o giro mais fluido"): a bola é uma casca de tufos de feno e gravetos do jogo distribuídos por igual numa
// esfera (espiral de Fibonacci), cada um virado para fora, com um miolo de gravetos; rola sem escorregar (giro = distância / raio, no eixo
// perpendicular ao caminho, acumulado quadro a quadro), o vento acelera e freia em rajadas suaves e ela quica baixo
const FENO_R = .36;
const ROLA = [[-2.4, 1.5, -30, .9], [3.0, 2.0, 10, 1.1], [36, 1.6, -5, 1], [-14, 1.8, 40, .95]].map(([j, v, i0, esc], n0) => {
  const g = new THREE.Group(), b = new THREE.Group(); g.add(b); const N = 34, up = new THREE.Vector3(0, 1, 0);
  for (let n = 0; n < N + 8; n++) { const casca = n < N, y = casca ? 1 - (n + .5) / N * 2 : rnd() * 2 - 1, r = Math.sqrt(1 - y * y), a = n * 2.39996;
    const nv = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).normalize(), h = PZ.itemModel(casca && n % 3 ? 'haytuft' : 'twigs');
    h.quaternion.setFromUnitVectors(up, nv).multiply(new THREE.Quaternion().setFromAxisAngle(up, rnd() * 6.28));
    h.position.copy(nv).multiplyScalar(FENO_R * (casca ? .6 : .15 + rnd() * .25)); h.scale.setScalar(casca ? .62 + rnd() * .2 : .5 + rnd() * .2); b.add(h); }   // o tufo do jogo tem 0,53 m
  g.scale.setScalar(esc); g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material = o.material.clone(); o.material.color.multiplyScalar(.85 + rnd() * .15); } }); scene.add(g);
  // caminho no quadro f (distância com rajadas, deriva lateral lenta) e a rotação acumulada quadro a quadro (sem escorregar)
  const ph = rnd() * 6.28, dist = f => v * f / 30 + Math.sin(f / 41 + ph) * .55 + Math.sin(f / 17 + ph * 2) * .18;
  const em = f => { const d = dist(f), i = ((i0 + d + 70) % 170) - 70; return { d, p: W(i, j + Math.sin(d * .23 + ph) * .7) }; };
  const Q = [new THREE.Quaternion()], ax = new THREE.Vector3(), dq = new THREE.Quaternion();
  for (let f = 1; f <= 2400; f++) { const a = em(f - 1), c = em(f), dx = c.p.x - a.p.x, dz = c.p.z - a.p.z, s = Math.hypot(dx, dz);
    const q = Q[f - 1].clone(); if (s > 1e-6 && s < 1) { ax.set(dz, 0, -dx).normalize(); q.premultiply(dq.setFromAxisAngle(ax, s / (FENO_R * esc))); } Q.push(q); }
  return { g, b, em, Q, esc, ph }; });
const rolar = f => ROLA.forEach(r => { const k = clamp(Math.floor(f), 0, r.Q.length - 2), { d, p } = r.em(f), pulo = Math.pow(Math.max(0, Math.sin(d * 1.9 + r.ph)), 2) * .13;
  r.g.position.set(p.x, FENO_R * r.esc + pulo, p.z); r.b.quaternion.copy(r.Q[k]).slerp(r.Q[k + 1], clamp(f - k)); });   // entre quadros (render a 120 qps) também gira contínuo

// ---------- rev. 9 (Bruno: "areia lisa demais"): chão e detalhes do jogo em volta e dentro do ferro-velho ----------
// manchas irregulares dos pisos naturais do jogo (capim seco, terra, terra vermelha: blends_natural_01) por cima da areia; faixa de capim seco no pé
// do alambrado (o vento junta semente ali e ninguém pisa); terra batida e manchas de óleo (overlay_grime_floor_01) no pátio; sucata do jogo
// (rodas, capô, peças, tábuas, canos, latas, sacos de lixo, galões) encostada na cerca e solta no pátio. Nada no caminho dele e dos zumbis
for (const [arq, ks] of [['VehicleMaintenance', ['wheel', 'muffler', 'brakedisk', 'carhood', 'engineparts', 'jerrycan', 'gascan_ground']], ['MaterialWeapon', ['plank', 'leadpipe']],
  ['JunkWeapon', ['plank_broken', 'metalpipe_broken']], ['Junk', ['tincanempty', 'unusablemetal', 'unusablewood']], ['Container', ['garbagebag_ground']], ['Material', ['aluminumscrap', 'barbedwirestack']]])
  await import(`./assets/pz/itens/${arq}.js`).then(m => PZ.addModelos({ mesh: Object.fromEntries(ks.map(k => [k, m.default.mesh[k]])), tex: Object.fromEntries(Object.entries(m.default.tex).filter(([t]) => ks.includes(t))) }));
{ const TS = n => n.map(k => 'blends_natural_01_' + k), SECO = TS([48, 53, 54, 55]), TERRA = TS([64, 69, 70, 71]), VERM = TS([96, 101, 102, 103]), ESCURA = TS([80, 85, 86, 87]);
  const hs = (i, j, q) => { const x = Math.sin(i * 127.1 + j * 311.7 + q * 74.7) * 43758.5453; return x - Math.floor(x); };
  // caminhos dele e dos 3 zumbis (ladrilhos): ninguém tropeça em sucata nova
  const ACAO_PTS = [[LT.P0, ...ACAO.anda.map(a => LT[a[1]])], ...ROTAS.map(r => [...r.pts, LT[r.lug]])];   // rev. 11: do plano
  const dSeg = (x, y, [a, b], [c, d]) => { const vx = c - a, vy = d - b, u = clamp(((x - a) * vx + (y - b) * vy) / (vx * vx + vy * vy || 1)); return Math.hypot(x - a - vx * u, y - b - vy * u); };
  const livre = (i, j, r) => ACAO_PTS.every(L => L.slice(1).every((q, k) => dSeg(i, j, L[k], q) > r)) && CENA.objetos.every(o => Math.hypot(i - o.x, j - o.z) > (/^veiculo/.test(o.item) ? 2.3 : .9));
  const RODOVIA = j => j >= -1.5 && j <= 6.5, PORTAO_T = i => i > 16.5 && i < 22.5;
  // rev. 9: em ladrilho a mancha ficava quadriculada; agora é um decalque macio: os ladrilhos do jogo desenhados de cima (losango → quadrado,
  // 48 px por ladrilho) numa tela, com a borda sumindo aos poucos em contorno irregular (ruído), num plano por mancha
  const IMG = Object.fromEntries((await Promise.all([...SECO, ...TERRA, ...VERM, ...ESCURA].map(n => new Promise(res => { const im = new Image(); im.onload = () => res([n, im]); im.onerror = () => res(null); im.src = './assets/tiles/' + n + '.png'; })))).filter(Boolean)
    .map(([n, im]) => { const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const x = cv.getContext('2d'); x.drawImage(im, 0, 0); return [n, x.getImageData(0, 0, im.width, im.height).data]; }));
  const PXT = 48, TEXS = {};
  const texMancha = (tipos, n, q, tinta) => { const S = n * PXT, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), o = g.createImageData(S, S), d = o.data;
    const fa = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) { const ti = Math.floor(px / PXT), tj = Math.floor(py / PXT), src = IMG[tipos[Math.floor(hs(ti, tj, q) * tipos.length)]];
      const x = (px % PXT + .5) / PXT - .5, z = (py % PXT + .5) / PXT - .5, sx = clamp(Math.round(63 + (x - z) * 61), 1, 125), sy = clamp(Math.round(224 + (x + z) * 30.5), 193, 254), k = (sy * 128 + sx) * 4;
      const u = px / S * 2 - 1, v = py / S * 2 - 1, an = Math.atan2(v, u), r = Math.hypot(u, v) * (1 + .18 * Math.sin(an * 3 + fa[0]) + .1 * Math.sin(an * 5 + fa[1]));
      const ru = .5 + .25 * Math.sin(u * 7 + fa[2]) * Math.sin(v * 6 + fa[3]), a = clamp((1 - r) / .45) * (.55 + .45 * ru) * .8;
      const e = (py * S + px) * 4; d[e] = src[k] * tinta[0]; d[e + 1] = src[k + 1] * tinta[1]; d[e + 2] = src[k + 2] * tinta[2]; d[e + 3] = a * 255; }
    g.putImageData(o, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const TIPOS = { seco: [SECO, [1.08, .9, .62]], terra: [TERRA, [1, 1, 1]], verm: [VERM, [1, .96, .92]], escura: [ESCURA, [.95, .92, .9]] };   // capim do jogo puxado para palha (seco)
  for (const [k, [tp, tn]] of Object.entries(TIPOS)) TEXS[k] = [0, 1, 2, 3].map(q => texMancha(tp, 8, q * 7 + k.length, tn));
  const MANCHAS = new THREE.Group(); scene.add(MANCHAS);
  const mancha = (tipo, i, j, w, h, y = .016) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: TEXS[tipo][Math.floor(rnd() * 4)],
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    const p = W(i, j); m.position.set(p.x, y, p.z); m.rotation.y = rnd() * 6.28; m.receiveShadow = true; m.renderOrder = -1; MANCHAS.add(m); };
  for (let n = 0; n < 150; n++) { const a = rnd() * 6.28, d = 21 + Math.pow(rnd(), 1.3) * 55, r = rnd(), i = 20 + Math.sin(a) * d * 1.1, j = 16 + Math.cos(a) * d, w = 4 + rnd() * 9;   // deserto
    if (j > -1 - w / 2 && j < 6.5 + w / 2) continue; mancha(r < .35 ? 'seco' : r < .75 ? 'terra' : 'verm', i, j, w, w * (.6 + rnd() * .5)); }
  for (let x = 1; x <= 39; x += 3 + rnd() * 2) { if (!PORTAO_T(x)) mancha('seco', x, 7.3, 4 + rnd() * 2, 1.6); mancha('seco', x, 31.4, 4 + rnd() * 2, 2.2 + rnd()); }   // pé do alambrado, por fora
  for (let z = 8; z <= 31; z += 3 + rnd() * 2) { mancha('seco', 2.4, z, 2.2 + rnd(), 4 + rnd() * 2); mancha('seco', 38.6, z, 2.2 + rnd(), 4 + rnd() * 2); }
  for (let x = 4; x <= 37; x += 4 + rnd() * 3) { mancha('seco', x, 8.3, 3 + rnd() * 2, 1.2, .022); mancha('seco', x, 29.7, 3 + rnd() * 2, 1.3, .022); }   // por dentro (o pátio é pisado, só a beirada)
  for (let n = 0; n < 34; n++) mancha(rnd() < .55 ? 'terra' : 'escura', 5 + rnd() * 31, 9 + rnd() * 20, 2.5 + rnd() * 4, 2 + rnd() * 3, .022);   // pátio: terra batida e marcas
  for (let n = 0; n < 50; n++) { const lado = n % 4, t = rnd(), fo = .3 + rnd() * 1.2;   // touceiras de capim seco (3D) no pé de fora do alambrado
    const i = lado < 2 ? 3 + t * 35 : lado === 2 ? 3.6 - fo : 37.4 + fo, j = lado === 0 ? 7.6 - fo * .4 : lado === 1 ? 30.4 + fo : 8 + t * 22;
    if (!RODOVIA(j) && !(lado === 0 && PORTAO_T(i)) && livre(i, j, 1.2)) touceira(i, j, .6 + rnd() * .3); }
  const OLEO = Array.from({ length: 28 }, (_, k) => 'overlay_grime_floor_01_' + k).filter(k => ![4, 5, 6, 7].includes(+k.split('_').pop()));
  CENA.objetos.filter(o => /^veiculo/.test(o.item)).forEach((o, k) => { if (rnd() < .7) { const i = Math.round(o.x + (rnd() - .5) * 1.5), j = Math.round(o.z + (rnd() - .5) * 1.5); MAPA.C.chao(OLEO[k % OLEO.length], i, j, i, j, { y: .024 }); } });   // óleo pingado embaixo dos carros
  acender();
  // sucata 3D do jogo
  const SUC = [['jerrycan', 1, 1], ['gascan_ground', 1, 1],   // rev. 10: sem peças de carro soltas (vão para o lado do carro de onde saíram, abaixo)
    ['plank', 1, 1], ['plank_broken', 1, 1], ['leadpipe', 1, 1], ['metalpipe_broken', 1, 1], ['tincanempty', 1, 1], ['unusablemetal', 1.3, 1], ['unusablewood', 1.3, 1],
    ['garbagebag_ground', 1, 1], ['aluminumscrap', 1.3, 1], ['barbedwirestack', 1, 1]];
  const solta = (i, j) => { const [nm, e] = SUC[Math.floor(rnd() * SUC.length)]; peca(nm, i, j, e * (.9 + rnd() * .2), 1, true); };
  for (let n = 0; n < 70; n++) { const lado = n % 4, t = rnd(), fo = .7 + rnd() * 2.2;   // por fora do alambrado, encostada
    const i = lado < 2 ? 3 + t * 35 : lado === 2 ? 3.6 - fo : 37.4 + fo, j = lado === 0 ? 7.6 - fo * .5 : lado === 1 ? 30.4 + fo : 8 + t * 22;
    if (RODOVIA(j) || (lado === 0 && PORTAO_T(i)) || !livre(i, j, 1.4)) continue; solta(i, j); }
  for (let n = 0; n < 44; n++) { const lado = n % 4, t = rnd(), de = .5 + rnd() * .8;   // por dentro, no pé da cerca
    const i = lado < 2 ? 4.2 + t * 32.6 : lado === 2 ? 3.6 + de : 37.4 - de, j = lado === 0 ? 7.6 + de : lado === 1 ? 30.4 - de : 8.2 + t * 21.6;
    if ((lado === 0 && PORTAO_T(i)) || !livre(i, j, 1.6)) continue; solta(i, j); }
  for (let n = 0; n < 40; n++) { const i = 5 + rnd() * 31, j = 9 + rnd() * 20; if (livre(i, j, 1.6)) solta(i, j); }   // solta no pátio
  // rev. 10: as peças de cada carro desmontado, no chão ao lado dele (DESMONTE.kit), na medida real do REAL
  { const v3 = () => new THREE.Vector3(), cen = v3(), q = new THREE.Quaternion();
    const pw = (nome, p, real, med, ry, y = 0) => { const g = peca(nome, p.x - X0 - .5, p.z - Z0 - .5, real / med); g.rotation.y = ry; g.position.y = y; return g; };
    MAPA.C.G.children.filter(c => c.userData.script && DESMONTE[c.userData.uid]?.kit).forEach(c => { c.updateMatrixWorld(true); c.getWorldPosition(cen); c.getWorldQuaternion(q);
      const fwd = v3().set(1, 0, 0).applyQuaternion(q).setY(0).normalize(), ry = Math.atan2(-fwd.z, fwd.x), L = c.userData.ext[0] / 2, W2 = c.userData.ext[2] / 2;
      const roda = i => { const w = c.userData.wheels[i].getWorldPosition(v3()), out = w.clone().sub(cen); out.addScaledVector(fwd, -out.dot(fwd)).setY(0).normalize(); return { w, out }; };
      for (const [tipo, i] of DESMONTE[c.userData.uid].kit) {
        if (tipo === 'roda') { const { w, out } = roda(i); pw('wheel', w.clone().addScaledVector(out, .95).addScaledVector(fwd, (rnd() - .5) * .5), .64, 1.1, rnd() * 6.28); }   // deitada ao lado
        if (tipo === 'disco') { const { w, out } = roda(i); pw('brakedisk', w.clone().addScaledVector(out, .55).addScaledVector(fwd, i < 2 ? -.45 : .45), .3, .44, rnd() * 6.28); }
        if (tipo === 'pneus') { const { w, out } = roda(i), p = w.clone().addScaledVector(out, 1.05); pw('wheel', p, .64, 1.1, rnd() * 6.28); pw('wheel', p.clone().add(v3().set(.05, 0, -.04)), .64, 1.1, rnd() * 6.28, .16); }   // duas empilhadas
        if (tipo === 'capo') pw('carhood', cen.clone().addScaledVector(fwd, L + 1.2).addScaledVector(v3().set(-fwd.z, 0, fwd.x), .4), 1.45, 1.52, ry + .35);   // arrancado na batida, deitado na frente
        if (tipo === 'motor') pw('engineparts', cen.clone().addScaledVector(fwd, L + .55).addScaledVector(v3().set(-fwd.z, 0, fwd.x), -.45), .6, 1.16, rnd() * 6.28);
        if (tipo === 'escape') pw('muffler', cen.clone().addScaledVector(fwd, -L - .65).addScaledVector(v3().set(-fwd.z, 0, fwd.x), W2 * .35), 1.0, 1.1, ry + .15);   // tirado, atrás, no sentido do carro
      } }); }
  for (let n = 0; n < 14; n++) { const i = -30 + rnd() * 100, j = rnd() < .5 ? -1.8 - rnd() * 1.2 : 6.8 + rnd() * .8; if (!NO_MAPA(Math.floor(i), Math.floor(j)) && !PORTAO_T(i)) peca(rnd() < .5 ? 'tincanempty' : 'garbagebag_ground', i, j, 1, 1, true); } }   // beira da rodovia

// sangue na roupa: a textura do macacão e do corpo do jogo com manchas por cima (nível 0..3, um por zumbi morto)
const manchas = (map, n, seed) => { const img = map.image, c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0); let r = seed; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  x.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < n; i++) { const px = rnd() * c.width, py = rnd() * c.height, rr = (4 + rnd() * 16) * c.width / 1024;
    x.fillStyle = `rgba(${60 + rnd() * 30 | 0},${4 + rnd() * 8 | 0},${8 + rnd() * 6 | 0},${.55 + rnd() * .35})`;
    x.beginPath(); x.ellipse(px, py, rr, rr * (.5 + rnd()), rnd() * 3, 0, 7); x.fill();
    for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(px + (rnd() - .5) * rr * 4, py + (rnd() - .5) * rr * 4, rr * .25 * rnd() + 1, 0, 7); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = map.colorSpace; t.flipY = map.flipY; t.wrapS = map.wrapS; t.wrapT = map.wrapT; return t; };
const ROUPA = ['wear0', 'body'].map(k => S.pz.meshes[k]).filter(Boolean).map(me => {
  const base = me.material.map, nv = [base]; for (let l = 1; l <= 5; l++) nv.push(manchas(base, [0, 45, 85, 125, 175, 240][l], 7 + l * 13)); return { me, nv }; });   // rev. 11: um nível por golpe (5)
let SUJO = -1; const sujar = l => { if (l === SUJO) return; SUJO = l; ROUPA.forEach(({ me, nv }) => { me.material.map = nv[l]; me.material.needsUpdate = true; }); };

// sangue no chão (rev. 2): as manchas de chão do jogo (blood_floor_*), não mais discos chapados; crescem com o tempo
const POCAS = [];
const poca = (nome, x, z, tam, gira) => { const i = x - MAPA.C.G.position.x, j = z - MAPA.C.G.position.z; MAPA.C.chao(nome, 0, 0, 0, 0, { decalque: 1, y: 0 });
  const m = MAPA.C.G.children[MAPA.C.G.children.length - 1]; m.setMatrixAt(0, new THREE.Matrix4()); m.instanceMatrix.needsUpdate = true;
  m.position.set(i, .03 + POCAS.length * .0004, j); m.rotation.y = gira; m.material.color.set('#80584a'); m.visible = false; m.userData.tam = tam; m.userData.sangue = true; POCAS.push(m); return m; };
const sangra = (m, s) => { m.visible = s > 0; m.scale.set(m.userData.tam * s, 1, m.userData.tam * s); };

const POCAS_Z = [];

// ---------- linha do tempo (quadros a 30 fps; cortes de window.__CUTS; a luta em plano.acao) ----------
let TL = null;
const linha = () => { if (TL) return TL; const c = window.__CUTS;
  // rev. 11: golpes = uma lista por zumbi (o último mata); hits = todos, em ordem, com o clipe de golpe de cada um
  TL = { up: CUT('levanta') + 20, alarme: CUT('alarme') + 20, alivio: CUT('anda') + 30, firma: QF(ACAO.firma), kills: ACAO.golpes.map(g => QF(g[g.length - 1])), prim: ACAO.golpes.map(g => QF(g[0])),
    hits: ACAO.golpes.flatMap((g, z) => g.map((s, n) => ({ f: QF(s), z, n, ult: n === g.length - 1, a: golpeDe(z, n) }))), calma: QF(ACAO.calma), abaixa: QF(ACAO.abaixa), pega: QF(ACAO.pega) };
  TL.wipe = TL.up + 62; TL.susto = TL.alarme + 3; TL.vira = TL.alarme + 16; return TL; };
// rev. 5: golpes de UMA mão do jogo (1HDefault: Bob_Attack1Hand01/02/03_Hit), um por zumbi; HIT = quadro em que a chave chega à cabeça (medido)
// rev. 8: carregar com as duas mãos: o tronco no quadro do Bob_IdlePackBox do jogo em que as duas mãos seguram a caixa à frente (pernas do andar)
const CARREGA = ['s_packbox', CARREGA_Q, false];
const lento = f => sm((f - QF(CEUT.olha) + 6) / 12) * (1 - sm((f - QF(CEUT.volta)) / 15));
let TW = null; const trabalho = f => { if (!TW) { TW = [0]; for (let i = 1; i < 4000; i++) TW.push(TW[i - 1] + 1 - .85 * lento(i)); } return TW[clamp(Math.round(f), 0, 3999)]; };
// golpes de uma mão do jogo [clipe, quadro em que a chave chega à cabeça]; rev. 11 (Bruno, 00:44: "2 ou 3 golpes para matar o 3º"): o 3º leva
// golpe de lado, de volta e o de cima, que derruba
const ATQ = { s_attack1h: 12, s_attack1h2: 9, s_attack1h3: 8 };
const golpeDe = (z, n) => { const c = z === 2 ? ['s_attack1h3', 's_attack1h2', 's_attack1h'][n] : ['s_attack1h', 's_attack1h3'][z]; return [c, ATQ[c]]; };   // rev. 16 (Bruno, 00:40: "de lado, inclinado"): o 2º leva o golpe reto (o 1h2 torce o tronco para trás)
const inicioGolpe = h => h.f - h.a[1];   // quadro em que o golpe começa
// guarda de uma mão do jogo (Bob_IdleAim1Hand) e andar em guarda (Bob_WalkAim1Hand): a chave pronta, braço à frente (na 1ª pessoa aparece)
const GUARDA = f => ['s_idleaim1h', f, true];
// na 1ª pessoa (até o 1º zumbi) o tronco fica no quadro 20 do golpe de uma mão do jogo (Bob_Attack1Hand01, a volta do golpe): braço à frente e a chave
// erguida, dentro do quadro; na guarda do jogo a mão fica ao lado do quadril, fora da vista da 1ª pessoa
const PRONTO = ['s_attack1h', 20, false], ERGUE = .5;
S.pz.tronco = /Spine|Neck|Head|Clavicle|UpperArm|Forearm|_Hand|Finger|Prop/;   // a coluna toda segue a guarda (no padrão só do Spine1 para cima)

// ---------- ele anda (rev. 3): de um lugar a outro com o passo do jogo (s_walk / s_run); os pés acompanham o chão (fase = distância / passo) ----------
// velocidade sobe e desce nas pontas (rampa), o corpo vira junto com o primeiro passo; nada de girar parado no próprio eixo
// rev. 11 (Bruno: "pernas balançando/flutuando com a bateria"): passo medido de novo, travando o pé de apoio no chão (o s_walk andava 0,068 m por
// quadro e o código dizia 0,081: o pé escorregava); cansado = a volta depois da luta, devagar
const VEL = { anda: 1.4, corre: 3.6, cansado: 1.0 }, PASSO = { s_walk: .068, s_walkaim1h: .056, s_run: .2 }, RAMPA = .2;   // m por quadro do clipe
const trap = u => { u = clamp(u); const r = RAMPA, v = 1 / (1 - r); return u < r ? v * u * u / (2 * r) : u > 1 - r ? 1 - v * (1 - u) * (1 - u) / (2 * r) : v * (u - r / 2); };
let MOVS = null;
// rev. 9 (Bruno, 00:54: chegava ao lado do para-choque e girava 114° parado): a volta com a bateria até o capô é uma CURVA (Bézier): contorna o
// para-choque e chega já de frente para o motor; o corpo segue a curva com os passos. CURVA_V = quanto o ponto de controle recua da frente (m)
const CURVA_V = .42, CHEGA_V = .45;   // alça da Bézier (× corda); quanto da virada para o carro acontece andando
const movs = () => MOVS || (MOVS = (() => { let de = LUG.P0; return ACAO.anda.map(([s, nome, tipo, ch], i) => { const a = de, b = LUG[nome], f0 = QF(s); de = b;
  let c = null, c1 = null; if (i === 4) { const dx = FRENTE_V.x - b.x, dz = FRENTE_V.z - b.z, n = Math.hypot(dx, dz); c = { x: b.x - dx / n * CURVA_V, z: b.z - dz / n * CURVA_V };   // Bézier cúbica:
    // rev. 10 (00:55): sai na direção da corda e chega reta ao para-choque, alças iguais (a virada se espalha pelo caminho todo; antes era um gancho de 95° em 0,4 s)
    const ch = Math.hypot(b.x - a.x, b.z - a.z), K = ch * CURVA_V, tx = (b.x - a.x) / ch * (1 - CHEGA_V) + dx / n * CHEGA_V, tz = (b.z - a.z) / ch * (1 - CHEGA_V) + dz / n * CHEGA_V, tn = Math.hypot(tx, tz); c = { x: b.x - tx / tn * K, z: b.z - tz / tn * K }; c1 = { x: a.x + (b.x - a.x) / ch * K, z: a.z + (b.z - a.z) / ch * K }; }   // chega meio virado ao carro; o resto da virada é parado, com passos
  const P = [], A = [0]; for (let k = 0; k <= 60; k++) { const u = k / 60, v = 1 - u; P.push(c ? { x: v * v * v * a.x + 3 * v * v * u * c1.x + 3 * v * u * u * c.x + u * u * u * b.x, z: v * v * v * a.z + 3 * v * v * u * c1.z + 3 * v * u * u * c.z + u * u * u * b.z } : { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u }); }
  for (let k = 1; k <= 60; k++) A.push(A[k - 1] + Math.hypot(P[k].x - P[k - 1].x, P[k].z - P[k - 1].z));
  const em = s => { let k = 1; while (k < 60 && A[k] < s) k++; const p = P[k - 1], q = P[k], u = clamp((s - A[k - 1]) / (A[k] - A[k - 1] || 1)); return { x: p.x + (q.x - p.x) * u, z: p.z + (q.z - p.z) * u, ry: Math.atan2(q.x - p.x, q.z - p.z) }; };
  const d = A[60], f1 = ch ? QF(ch) : f0 + Math.round(d / (VEL[tipo] * (1 - RAMPA)) * 30);   // rev. 11: chegada marcada no plano (a luta: chega e golpeia)
  return { a, b, d, f0, f1, tipo, ry: em(.01).ry, em, curva: !!c }; }); })());
const ondeS = f => { let p = { x: P0.x, z: P0.z, m: null, d: 0 };
  for (const m of movs()) { if (f < m.f0) break; const u = trap((f - m.f0) / (m.f1 - m.f0)), q = m.em(u * m.d); p = { x: q.x, z: q.z, m: f < m.f1 ? m : null, d: u * m.d }; }
  return p; };

let TR = null;
const TRECHOS = () => { if (TR) return TR; const t = linha(), M = movs(), L = [
  [0, 0, f => ['s_makinglow', trabalho(f), true]],                              // rev. 8: as mãos quase param enquanto ele olha o céu
  [t.up, 48, f => ['s_idle', f - t.up, true]],                                   // levanta devagar: 1,6 s de mistura ajoelhado → em pé
  [t.wipe, 20, f => ['s_wipe', (f - t.wipe) * .85, false]],
  [t.wipe + 95, 24, f => ['s_idle', f - t.wipe, true]],
  [t.susto, 6, f => ['s_hitreact', f - t.susto, false]],
  [t.susto + 30, 18, f => GUARDA(f - t.susto)]];                                // rev. 5: depois do susto fica em guarda, olhando o zumbi
  // rev. 9 (Bruno: "o braço está esticado duro"): sem o tronco parado do PRONTO; na 1ª pessoa o braço é o da guarda e do andar do jogo
  // andando para a luta: o andar em guarda do jogo; correndo: o s_run inteiro; de volta à bateria: só o s_walk
  // rev. 11 (Bruno, 00:38: "andando de lado, duro"): o andar em guarda do jogo (Bob_WalkAim1Hand) é de lado; agora as pernas do s_walk e o tronco
  // da guarda de uma mão por cima
  M.forEach((m, i) => { const luta = i < 3, cl = m.tipo === 'corre' ? 's_run' : 's_walk', g0 = luta && inicioGolpe(t.hits.find(h => h.z === i));
    // rev. 10 (00:55 "inclinado e flutuando"): a passada acabava no meio (pé no ar) e esse quadro ficava parado na mistura com o parado;
    // agora a fase estica/encolhe um pouco para o último passo cair com os dois pés no chão (s_walk: quadros 7,8 e 17,8 do ciclo de 20)
    const bruto = m.d / PASSO[cl], ct = cl === 's_walk' ? [7.8, 17.8] : null, alvo = ct && Math.round((bruto - ct[0]) / 10) * 10 + ct[0], kf = ct && alvo > 4 ? alvo / bruto : 1;
    L.push([m.f0, 10, f => [cl, ondeS(f).d / PASSO[cl] * kf, true, i === 4 ? CARREGA : luta && cl === 's_walk' ? GUARDA(f) : null]]);
    if (i === 4) L.push([m.f1, 12, f => ['s_idle', f - m.f1, true, CARREGA]]);
    if (luta && m.f1 < g0 - 4) L.push([m.f1, 8, f => GUARDA(f - m.f1)]); });
  t.hits.forEach(h => { const g = inicioGolpe(h); L.push([g, 5, f => [h.a[0], f - g, false]]); if (h.ult && h.z < 2) L.push([g + 26, 10, f => GUARDA(f - h.f)]); });
  L.push([t.calma, 26, f => ['s_breath', (f - t.calma) * .8, true]]);
  L.push([M[3].f1, 12, f => ['s_breath', (f - t.calma) * .8, true]]);
  L.push([t.abaixa, 16, f => ['s_lootlow', Math.min((f - t.abaixa) * .55, 30), false]]);   // abaixa até a bateria
  L.push([t.pega, 24, f => ['s_idle', f - t.pega, true, CARREGA]]);                        // rev. 8: levanta com ela nas duas mãos (rev. 13: mais devagar, com o peso)
  return TR = L.sort((a, b) => a[0] - b[0]); };
const clipN = f => { const L = TRECHOS(), t = linha(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = L[k][2](f), b = L[k][1]; if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b), 0, false, p[3] || null]; }
  // virar parado (rev. 3, "girando no próprio eixo duro"): enquanto o corpo vira sem andar, entram passos do s_walkslow (pé de apoio troca)
  const gr = Math.abs(ang(ryS(f + 1) - ryS(f - 1))) / 2;
  // rev. 8 (revisão): a camada entra e sai suave perto do começo/fim de cada caminhada (ligava num quadro só: mãos e pés pulavam 0,2–0,5 m) e
  // mantém o tronco do clipe (as mãos na bateria ou na guarda não caem enquanto ele vira)
  if (!ondeS(f).m && !/^s_attack/.test(c[0]) && gr > .006 && !giroEm(f)) { const perto = Math.min(...movs().map(m => f < m.f0 ? m.f0 - f : f > m.f1 ? f - m.f1 : 0));
    const w = clamp((gr - .006) * 30) * .8 * sm(perto / 10) * (k > 0 ? sm((f - L[k][0] - b) / 8) : 1) * (L[k + 1] ? sm((L[k + 1][0] - f) / 8) : 1);   // e sai antes do próximo trecho
    if (w > .01 && !c[4]) c[4] = ['s_walkslow', ryS(f) * 9, true, w, 0, false, c[3] || null]; }
  // rev. 9 (Bruno: "não precisa forçar o braço, está esticado duro"): na 1ª pessoa até o 1º golpe a guarda do jogo fica só MEIO erguida (mistura
  // de ERGUE com o tronco do PRONTO): o cotovelo dobra, a chave fica na altura da barriga e o braço continua balançando com o passo
  return c; };
const ergueS = f => { const t = linha(); return ERGUE * sm((f - t.firma) / 20) * (1 - sm((f - (inicioGolpe(t.hits[0]) - 10)) / 8)); };   // camada h.camadaUp (pz.js)
// giro parado: o clipe de virar do jogo (entra misturado em 6 quadros); depois dele o clipe normal volta misturado com o último quadro do giro,
// girado de volta (mix[4]) porque o S.g já saltou para o ângulo final
const GSINAL = 1;
const clipS = f => { const g = giros().find(g => f >= g.s && f < g.e + 8), c = clipN(f); if (!g) return c;
  if (f < g.e) { const v = [g.clip, (f - g.s) * GV, false], w = 1 - sm((f - g.s) / 6); if (w > .001) v[4] = [c[0], c[1], c[2], w, 0, false, c[3] || null]; return v; }
  c[4] = [g.clip, 20, false, 1 - sm((f - g.e) / 8), -g.cd * GSINAL, false, null]; return c; };

// ---------- os 3 zumbis: saem depois do alarme, cada um de um lado, e chegam a ele no lugar de cada golpe ----------
const ZI = [2, 7, 5];
const ZPASSO = .0406;   // passo medido do z_walk (m por quadro do clipe)
let ZT = null;
const zumbis = () => { if (ZT) return ZT; const t = linha();
  ZT = ROTAS.map((r, k) => { const L0 = LUG[r.lug], fim = { x: L0.x + Math.sin(r.a) * r.r, z: L0.z + Math.cos(r.a) * r.r }, pts = [...r.pts.map(([i, j]) => W(i, j)), fim];
    let L = 0; const seg = pts.slice(1).map((b, i) => { const a = pts[i], d = Math.hypot(b.x - a.x, b.z - a.z); L += d; return d; });
    const chega = t.prim[k] - 9, sai = Math.max(t.alarme + 24, chega - L / r.v * 30);
    return { pts, seg, L, v: r.v, sai, chega, fim, lug: L0, morte: r.morte, kill: t.kills[k], hits: t.hits.filter(h => h.z === k).map(h => h.f), olhava: [2.3, -2.0, 1.7][k] }; });
  return ZT; };
// rev. 12 (Bruno: "ajustar a forma que os zumbis se comportam"): saíam andando no passo cheio no primeiro quadro; agora aceleram em 0,5 s
// (distância andada com rampa no começo; a fase do andar segue a mesma distância, sem patinar)
const zDist = (z, f) => { const T = z.chega - z.sai, u = clamp((f - z.sai) / T), r = Math.min(.3, 15 / T); return (u < r ? u * u / (2 * r) : u - r / 2) / (1 - r / 2) * z.L; };
const naRota = (z, f) => { let d = zDist(z, f), i = 0; while (i < z.seg.length - 1 && d > z.seg[i]) { d -= z.seg[i]; i++; }
  const a = z.pts[i], b = z.pts[i + 1], u = clamp(d / z.seg[i]); return { x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, ry: Math.atan2(b.x - a.x, b.z - a.z) }; };
// posição e pose do zumbi k no quadro f (também usado pela câmera "zumbi"); no fim do caminho vira para ele
const zEm = (k, f) => { const z = zumbis()[k], p = naRota(z, f), e = ondeS(f), para = Math.atan2(e.x - p.x, e.z - p.z), andar = k % 2 ? 'z_walk2' : 'z_walk';
  // rev. 12: antes do alarme cada um está parado (z_idle) no meio das carcaças, de costas para o carro; com o alarme vira para o som e só então
  // sai andando (a troca parado → andar misturada em 10 quadros)
  if (f < z.sai) { const ini = p.ry + z.olhava, vira = sm((f - z.sai + 30) / 30); return { ...p, ry: ini + ang(p.ry - ini) * vira, clip: ['z_idle', f * .8 + k * 13, true] }; }
  if (f < z.chega) { const vira = sm((f - z.chega + 25) / 25), c = [andar, zDist(z, f) / ZPASSO + k * 7, true];
    if (f - z.sai < 10) c[4] = ['z_idle', f * .8 + k * 13, true, 1 - sm((f - z.sai) / 10), 0, false, null];
    return { ...p, ry: p.ry + ang(para - p.ry) * vira, clip: c }; }
  // rev. 11: cada golpe que não mata empurra o zumbi para trás (recuo, z_hit / z_hitleft do jogo) e ele volta para cima; o último derruba.
  // rev. 12: o z_headreact_back do jogo é a reação DEITADO (cabeça a 14 cm do chão): no 2º golpe ele caía e levantava em 0,2 s; agora o z_hitleft (em pé)
  // Troca de clipe misturada em 4 quadros (antes trocava seco: o corpo dava um tranco)
  const e2 = ondeS(Math.min(f, z.kill)), pk = Math.atan2(e2.x - p.x, e2.z - p.z), H = z.hits, ult = H.length - 1;   // encara ele (o corpo não gira depois de cair)
  let rec = 0; H.forEach((h, n) => { const a = f - h; if (a >= 0) rec += n < ult ? ZREC * sm(a / 7) * (1 - sm((a - 12) / 12)) : .16 * sm(a / 9); });
  const q = { x: p.x - Math.sin(pk) * rec, z: p.z - Math.cos(pk) * rec, ry: pk };
  const SEG = [[z.chega, a => ['z_lunge', a * 1.2, false]]];
  H.forEach((h, n) => { if (n < ult) SEG.push([h, a => n % 2 ? ['z_hitleft', a, false] : ['z_hit', a * 1.1, false]], [h + 16, a => ['z_lunge', 5 + a * .9, false]]);
    else SEG.push([h, a => [z.morte, Math.min(a * .8, 44), false]]); });
  let i = 0; SEG.forEach((g, j) => { if (f >= g[0]) i = j; });
  const c = SEG[i][1](f - SEG[i][0]); c[3] = null;
  if (f - SEG[i][0] < 4) { const pc = i > 0 ? SEG[i - 1][1](f - SEG[i - 1][0]) : [k % 2 ? 'z_walk2' : 'z_walk', z.L / ZPASSO + k * 7, true]; c[4] = [pc[0], pc[1], pc[2], 1 - sm((f - SEG[i][0]) / 4), 0, false, null]; }
  return f < z.kill ? { ...q, clip: c } : { ...q, clip: c, morto: f - z.kill }; };
const ZREC = .3;   // m

// para onde ele olha: o corpo vira com os passos (ao sair andando, ou com o pé de apoio quando para); [quadro, ângulo, duração]
let RYK = null;
const para = (p, q) => Math.atan2(q.x - p.x, q.z - p.z);
const ryBase = () => RYK || (RYK = (() => { const t = linha(), M = movs(), Zs = zumbis(), K = [[t.vira, .45, 30], [t.susto + 34, para(P0, Zs[0].fim), 30]];   // rev. 5: depois do susto já encara o 1º zumbi
  M.forEach((m, i) => { K.push([m.f0 - 6, m.ry, i === 2 ? 14 : 18]);
    if (i < 3) K.push([inicioGolpe(t.hits.find(h => h.z === i)) - 8, para(m.b, Zs[i].fim), 8]); else K.push([m.f1 - 6, i === 4 ? para(m.b, FRENTE_V) : RY0, 22]); });
  // rev. 9 (Bruno, 00:45): sem a meia-volta para os corpos na calma (girava 180° e depois mais 141° para voltar à bateria); ele respira olhando
  // o 3º no chão, olha em volta (cabeça) e vira para a bateria com o giro do jogo antes de andar
  K.sort((a, b) => a[0] - b[0]);
  // rev. 8 (revisão): um giro termina antes do próximo começar (sobrepostos, a soma passava de meia-volta e ele girava 180° num quadro, 00:47,4)
  K.forEach((k, i) => { if (K[i + 1]) k[2] = Math.max(8, Math.min(k[2], K[i + 1][0] - k[0])); }); return K; })());
// rev. 9 (Bruno, 00:45: "virando no próprio eixo, duro"): giro parado = as animações de virar do jogo (Bob_IdleTurn45/90/180 e, na guarda,
// Bob_IdleAim1Hand_Turn45/90): os pés dão os passos do jogo. Durante o clipe o corpo (S.g) fica no ângulo de antes mais a sobra (giro pedido − giro
// do clipe); no fim o clipe já virou o corpo e o S.g salta junto (na tela não pula). A câmera segue o giro suave (ryS). Giro de sair andando: vira
// parado antes e só então anda. Só onde cabe (sem golpe, susto, caminhada, troca de trecho ou mão ocupada no meio)
const GD = 24, GV = 20 / GD, GIRO_MIN = .5;
let GIROS = null;
const giros = () => GIROS || (GIROS = (() => { const t = linha(), M = movs(), K = ryBase(), L = TRECHOS(), G = [];
  const ocupado = [[t.susto - 2, t.susto + 30], ...t.hits.map(h => [inicioGolpe(h) - 2, inicioGolpe(h) + 36]), [t.abaixa - 2, t.pega + 26], ...M.map(m => [m.f0, m.f1 + 2])];
  const misturaAte = s => Math.max(0, ...L.filter(x => x[0] <= s).map(x => x[0] + x[1]));
  let antes = RY0;
  K.forEach((k, i) => { const dl = ang(k[1] - antes); antes = k[1]; if (Math.abs(dl) < GIRO_MIN) return;
    const sai = M.find(m => Math.abs(m.f0 - 6 - k[0]) < 1);
    const s = Math.max(sai ? sai.f0 - 2 - GD : k[0], misturaAte(k[0])), e = s + GD;
    if (sai && e > sai.f0 - 2) return;
    if (ocupado.some(([a, b]) => s < b && e > a)) return;
    if (i > 0 && K[i - 1][0] + K[i - 1][2] > s) return; if (K[i + 1] && K[i + 1][0] < e) return;
    if (L.some(x => x[0] > s && x[0] < e)) return;
    let j = 0; L.forEach((x, q) => { if (s >= x[0]) j = q; }); const c = L[j][2](s); if (c[3]) return;   // (sem clipN: ele usa o ryS)
    const n = Math.abs(dl) < Math.PI * 3 / 8 ? 45 : Math.abs(dl) < Math.PI * 3 / 4 ? 90 : 180, mira = c[0] === 's_idleaim1h' && n < 180;
    G.push({ s, e, k: i, dl, cd: Math.sign(dl) * n * Math.PI / 180, clip: (mira ? 's_aimturn' : 's_turn') + n + (dl < 0 ? 'l' : 'r') }); });
  return G; })());
let RYK2 = null;
const ryKeys = () => RYK2 || (RYK2 = ryBase().map((k, i) => { const g = giros().find(g => g.k === i); return g ? [g.s, k[1], GD] : k; }));
const giroEm = f => GIROS && GIROS.find(g => f >= g.s - 2 && f < g.e + 10);
const ryS = f => { let ry = RY0; for (const [f0, alvo, d] of ryKeys()) ry += ang(alvo - ry) * sm((f - f0) / d);
  // na curva o corpo segue a tangente MÉDIA de ±0,6 s (o gancho do fim, perto do capô, se espalha pelos últimos passos: ~5°/quadro em vez de 15°)
  for (const m of movs()) if (m.curva && f > m.f0 - 6 && f < m.f1 + 12) { const tg = q => m.em(trap((q - m.f0) / (m.f1 - m.f0)) * m.d).ry, t0 = tg(f); let sa = 0, n = 0;
    for (let q = -18; q <= 18; q += 2) { const w0 = 1 - Math.abs(q) / 20; sa += ang(tg(f + q) - t0) * w0; n += w0; } const th = t0 + sa / n, w = sm((f - m.f0 + 6) / 12) * (1 - sm((f - m.f1) / 12)); ry += ang(th - ry) * w; }
  return ry; };
const ryG = f => { const g = giros().find(g => f >= g.s && f < g.e); return ryS(f) - (g ? g.cd * sm((f - g.s) / GD) : 0); };   // o ângulo do S.g
// a cabeça procura em volta na calma (por cima da animação: h.olhar)
// rev. 8: ajoelhado no conserto, ouve o rotor, ergue a cabeça para o céu (h.olharY) e segue o som (h.olhar); acalma, baixa e volta à bateria
const ceuS = f => sm((f - QF(CEUT.olha)) / 14) * (1 - sm((f - QF(CEUT.volta)) / 22));
const olharYS = f => ceuS(f) * (1 - sm((f - QF(CEUT.calmo)) / 30) * .35) * OLHA_CEU;
const olharS = f => { const t = linha(); if (f < QF(CEUT.volta) + 30) return ceuS(f) * (-.3 + sm((f - QF(CEUT.acompanha)) / 50) * .6); // rev. 11 (Bruno: "cansado e preocupado"): olha em volta também andando de volta para a bateria (o alarme ainda tocando)
  return sm((f - t.calma - 40) / 20) * (1 - sm((f - movs()[3].f1 + 6) / 14)) * Math.sin((f - t.calma - 40) / 22) * .65; };

// ---------- a horda (o alarme chama) ----------
// rev. 4 ("organize em grupos, quantidades e velocidades diferentes, não parecer que spawnou do nada"): grupos de tamanhos e passos diferentes
// vindo de todos os lados desde o alarme (já andando quando a câmera sobe), com retardatários; quem chega à cerca para e bate no alambrado
// (z_doorbang) ou fica parado atrás (z_idle) — ninguém atravessa a cerca; os da rodovia entram pelo portão. Cada um: caminho, atraso e passo
const CERCA = { x0: 503, x1: 538, z0: 507, z1: 531 }, PORTAO = [518.2, 521.8];   // alambrado (mundo) e o vão do portão no lado da rodovia
const CEN = { x: (CERCA.x0 + CERCA.x1) / 2, z: (CERCA.z0 + CERCA.z1) / 2 };
const naCerca = (sx, sz, dx, dz) => {   // onde a reta que sai de (sx, sz) na direção (dx, dz) encontra o alambrado, 0,45 m do lado de fora
  let t0 = -1e9, t1 = 1e9;
  for (const [o, d, lo, hi] of [[sx, dx, CERCA.x0, CERCA.x1], [sz, dz, CERCA.z0, CERCA.z1]]) { if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) return null; continue; }
    const a = (lo - o) / d, b = (hi - o) / d; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); }
  if (t0 > t1 || t0 < 0) return null; return { x: sx + dx * (t0 - .45), z: sz + dz * (t0 - .45) }; };
// rev. 5 ("perto demais da entrada; muitos no mesmo lugar; evite fila indiana"): cada grupo anda em formação LARGA (posições sorteadas numa
// elipse com no mínimo 1,2 m entre um e outro) e no mesmo passo do grupo, então ninguém encosta nem ocupa o lugar do outro; no último quadro a
// frente de cada grupo ainda está a 12–60 m do alambrado (vêm de longe, chamados pelo alarme); os da rodovia vêm espalhados pela pista e
// pelo acostamento; retardatários soltos pelo deserto
// [de onde vem (rad, 0 = +z, a partir do centro) ou 'leste'/'oeste' (rodovia), quantos, passo (m/s), distância da frente até a cerca no fim (m)]
// rev. 12 (Bruno: "mais uma ajustada na forma que os zumbis se comportam", encerramento): antes a frente de cada grupo ainda estava a 12–60 m
// da cerca no fim e, de cima, a horda mal aparecia. Agora os grupos mais rápidos já CHEGAM ao alambrado enquanto a câmera sobe: a primeira fila
// para e bate na cerca (z_doorbang do jogo), os de trás se amontoam (a formação encolhe) parados no z_idle, balançando; cada um com o seu passo
// (±12%), troca do andar para o parado misturada em 10 quadros. Os da rodovia vêm pela pista do meio (entre as carcaças) até o portão.
// resta < 0 = a frente chegou |resta|/passo segundos antes do fim
const GRUPOS = [[.15, 34, .72, -4], [.95, 12, .6, 5], [1.62, 26, .85, -6], [2.45, 8, .5, 12], [-2.35, 16, .66, 1], [-1.6, 28, .8, -5],
  [-.85, 9, 1.0, -8], [-.3, 22, .55, 7], [.55, 10, .7, 16], [-1.95, 7, .6, 22], ['leste', 16, .9, 3], ['oeste', 12, .7, 8]];
const HORDA = []; let NZ = 16;
{ let r = 11; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const fimF = QF(window.PLANO.fim), zr = W(0, 3.2).z, PG = { x: (PORTAO[0] + PORTAO[1]) / 2, z: zr };
  const formacao = (n, lado, fundo, sep) => { const P = [];   // n posições [lateral, fundo] na elipse, todas a mais de "sep" m uma da outra
    for (let i = 0; i < n; i++) for (let k = 0; k < 400; k++) { const a = rnd() * Math.PI * 2, q = Math.sqrt(rnd()), p = [Math.cos(a) * q * lado, Math.sin(a) * q * fundo];
      if (P.every(o => Math.hypot(o[0] - p[0], o[1] - p[1]) >= sep) || k === 399) { P.push(p); break; } }
    const f0 = Math.max(...P.map(p => p[1])); return P.map(p => [p[0], p[1] - f0]); };   // fundo <= 0: a frente do grupo fica no 0
  const novo = (alvo, u, v, resta, lat, dep, gi, cerca) => { const h = PZ.zumbiPZ(NZ++, scene); h.g.visible = false; h.shadow?.removeFromParent();
    const vi = v * (.88 + rnd() * .24), para = -dep * .5 + rnd() * .3;   // passo próprio; onde para (a formação encolhe pela metade no amontoado)
    // chega quando a distância (resta − dep + v·(fim − f)) vira "para"; quadro de chegada
    const fa = fimF - (para - (resta - dep)) * 30 / vi;
    HORDA.push({ h, alvo, u, v: vi, resta, lat, dep, fimF, para, fa, bate: cerca && para < .9, fase: rnd() * 40, ginga: rnd() * 6.28, desvio: (rnd() - .5) * .3,
      clip: ['z_walk', 'z_walk2', 'z_walk3', 'z_walk4'][(gi + HORDA.length) % 4] }); };
  GRUPOS.forEach(([de, n, v, resta], gi) => { let alvo, u;
    if (typeof de === 'number') { u = { x: -Math.sin(de), z: -Math.cos(de) }; alvo = naCerca(CEN.x - u.x * 200, CEN.z - u.z * 200, u.x, u.z); }
    else { const lado = de === 'leste' ? 1 : -1; u = { x: -lado, z: 0 }; alvo = { x: PG.x + lado * 3, z: zr }; }
    const R = .8 * Math.sqrt(n) + 1.2, F = formacao(n, typeof de === 'number' ? R * 1.25 : 1.5, typeof de === 'number' ? R : R * 2.2, 1.2);   // rodovia: na pista do meio
    F.forEach(([lat, dep]) => novo(alvo, u, v, resta, lat, dep, gi, typeof de === 'number')); });
  for (let i = 0; i < 16; i++) { const de = rnd() * 6.28, u = { x: -Math.sin(de), z: -Math.cos(de) }, alvo = naCerca(CEN.x - u.x * 200, CEN.z - u.z * 200, u.x, u.z);   // soltos
    novo(alvo, u, .45 + rnd() * .5, 8 + rnd() * 45, (rnd() - .5) * 6, 0, i, true); } }
const horda = (f, on) => HORDA.forEach(z => { z.h.g.visible = on; if (!on) return;
  // a frente do grupo está a "resta" m do alvo no último quadro e anda v m/s; cada um mantém o lugar na formação (lat, dep) e ginga um pouco
  const a = f - z.fa, chegou = a >= 0, d = chegou ? z.para : z.resta - z.dep + z.v * (z.fimF - f) / 30, nx = z.u.z, nz = -z.u.x;
  const l = z.lat + Math.sin(f / 37 + z.ginga) * (chegou ? .05 : .18), x = z.alvo.x - z.u.x * d + nx * l, zz = z.alvo.z - z.u.z * d + nz * l;
  const anda = [z.clip, (400 - Math.max(d, z.para)) / ZPASSO + z.fase, true];   // pés no chão: fase = distância andada (para no lugar da chegada)
  let clip = anda; if (chegou) { clip = z.bate ? ['z_doorbang', a * .9 + z.fase, true] : ['z_idle', a * .8 + z.fase, true]; if (a < 10) clip[4] = [anda[0], anda[1], true, 1 - sm(a / 10), 0, false, null]; }
  pose(z.h, { x, z: zz, ry: Math.atan2(z.u.x, z.u.z) + z.desvio * (chegou ? .3 : 1) + Math.sin(f / 23 + z.ginga) * .06, clip }); });

// rev. 12 (encerramento): corpos na rodovia, ao lado das carcaças (quem tentou fugir por ali): zumbis do jogo no último quadro da queda, no
// acostamento (fora da pista do meio, por onde a horda da rodovia passa), com a mancha de sangue do jogo embaixo
const CORPOS = [[11, .6, .4, 'z_death'], [25, 5.6, 2.2, 'z_deathleft'], [44.5, .4, -1.1, 'z_death'], [-5.5, 5.6, 2.9, 'z_deathleft']].map(([i, j, ry, c], k) => {
  const h = PZ.zumbiPZ(NZ++, scene); h.shadow?.removeFromParent(); const p = W(i, j);
  MAPA.C.chao('blood_floor_large_0' + (k + 1), Math.round(i), Math.round(j), Math.round(i), Math.round(j), { decalque: 1.4, y: .026 });
  return { h, x: p.x, z: p.z, ry, c }; });
const corpos = () => CORPOS.forEach(o => { o.h.g.visible = true; pose(o.h, { x: o.x, z: o.z, ry: o.ry, clip: [o.c, 44, false] }); PZ.apoiar(o.h, 0); });

// alarme do carro: os faróis piscam junto (luzes do jogo no veículo, userData.lm) até o fim
const farol = f => { const l = f - linha().alarme; if (!CARRO) return; CARRO.userData.lm.emissiveIntensity = l >= 0 ? (Math.floor(l / 9) % 2 ? .2 : 1) : 0; };

// ---------- o mundo no quadro f (igual em todos os planos) ----------
let RY = RY0;
// 1ª pessoa (rev. 2): some o pescoço junto (o toco do pescoço aparecia embaixo da câmera); o olho fica onde a cabeça estava (CABECA, medido na pose)
let CABECA = new THREE.Vector3(0, .1, 0);
// rev. 4: escondia o Bip01_Neck, mas no esqueleto do jogo os ombros (Clavicle) são filhos do pescoço: os braços e a chave sumiam junto na 1ª pessoa.
// Agora só a cabeça (boné, cabelo e barba vão com ela); a câmera fica um pouco à frente do pescoço
const semCabeca = v => { S.pz.esconde = v ? { Bip01_Head: .001 } : null; S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };   // o clipPose respeita h.pz.esconde
let PS = P0;
// rev. 8 (revisão): a chave vai para o cinto no quadro da volta à bateria em que a mão direita passa mais perto do quadril (antes pulava da mão,
// lá embaixo na bateria, para o quadril)
const cintoEm = () => { const q = S.pz.bones.Bip01_R_Thigh.getWorldPosition(new THREE.Vector3()), pv = S.pz.bones.Bip01_Pelvis.getWorldPosition(new THREE.Vector3());
  return q.addScaledVector(q.clone().sub(pv).setY(0).normalize(), .1).add(V(0, -.2, 0)); };
let TROCA = null;
const trocaF = () => { if (TROCA != null) return TROCA; const M = movs()[3]; let best = 1e9; TROCA = M.f1;
  S.camadaUp = null; for (let f = M.f0 + 8; f <= M.f1; f++) { const e = ondeS(f); pose(S, { x: e.x, z: e.z, ry: ryG(f), clip: clipS(f) }); PZ.sync(S); S.g.updateMatrixWorld(true);
    const d = S.pz.bones.Bip01_R_Hand.getWorldPosition(new THREE.Vector3()).distanceTo(cintoEm()); if (d < best) { best = d; TROCA = f; } }
  return TROCA; };
let troca = 1e9;
// rev. 11 (Bruno: "pernas balançando/flutuando" levando a bateria): o pé de apoio fica PRESO no chão. Quadro a quadro (do 0 ao fim, uma vez) o
// corpo é posto no caminho; se o pé que está no chão (dedo ou calcanhar, o mais baixo) se mexeu desde o quadro anterior, o corpo inteiro anda o
// contrário (o pé volta ao mesmo lugar). A diferença para o caminho volta aos poucos, no máximo 3,5 mm por quadro com o pé no chão (não se vê).
// O pé de apoio é o que está no chão e quase parado (o outro, em balanço, anda 10 cm por quadro). Altura: o apoiar() punha a cada quadro o
// ponto mais baixo no chão e o corpo descia até o dedo do pé em balanço raspar o chão (a perna "flutuava" e arrastava); agora vale a maior
// altura média de um passo (±10 quadros), presa a poucos cm da altura exata (não flutua nem afunda)
let TRAVA = null;
const travaEm = f => { if (!TRAVA) { const N = QF(window.PLANO.fim) + 40, pts = () => ['L', 'R'].map(s => { const b = S.pz.bones, t = b[`Bip01_${s}_Toe0`].getWorldPosition(new THREE.Vector3()),
      h = b[`Bip01_${s}_Foot`].getWorldPosition(new THREE.Vector3()); h.y -= .10; return { t, h }; });
    TRAVA = []; let ox = 0, oz = 0, prev = null;
    for (let q = 0; q < N; q++) { const e = ondeS(q), eg = ergueS(q); S.camadaUp = eg > .01 ? [...PRONTO, eg] : null; pose(S, { x: e.x, z: e.z, ry: ryG(q), clip: clipS(q) }); PZ.apoiar(S, 0); S.g.updateMatrixWorld(true);
      const P = pts(), Y = S.g.position.y; let best = null;
      if (prev) P.forEach((p, i) => { const k = p.t.y < p.h.y ? 't' : 'h', d = Math.hypot(p[k].x - prev[i][k].x, p[k].z - prev[i][k].z); if (p[k].y < .025 && prev[i][k].y < .04 && d < .06 && (!best || d < best.d)) best = { i, k, d }; });
      if (best) { const a = prev[best.i][best.k], b = P[best.i][best.k]; ox += a.x - b.x; oz += a.z - b.z; }
      const L = Math.hypot(ox, oz), cap = best ? .0035 : .02; if (L > cap) { ox *= (L - cap) / L; oz *= (L - cap) / L; } else { ox = 0; oz = 0; }
      prev = P; TRAVA.push([ox, oz, Y]); } }
  const k = clamp(f, 0, TRAVA.length - 1), i = Math.floor(k), u = k - i, a = TRAVA[i], b = TRAVA[Math.min(i + 1, TRAVA.length - 1)];
  let y = 0; for (let q = i - 10; q <= i + 10; q++) y += TRAVA[clamp(q, 0, TRAVA.length - 1)][2] / 21;
  const y0 = a[2] + (b[2] - a[2]) * u; y = clamp(y, y0 - .012, y0 + .015);   // média de um passo (sem o sobe-desce do apoiar), presa a +1,5/-1,2 cm do chão exato
  return { x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, y }; };
// rev. 14 (Bruno, 00:37–00:41: "muito inclinado/torto"): andando em guarda até o 1º e o 2º zumbi, o Bip01_Spine seguia o s_idleaim1h
// (S.pz.tronco = a coluna toda) por cima das pernas do s_walk: cabeça 0,25 m à frente da pélvis e tombada para o lado (~25°; andando
// normal são 6°). Nessas caminhadas a coluna de baixo segue o andar e só do Spine1 para cima segue a guarda (medido: reto, ±0,05 m);
// a troca é suave porque a mistura de entrada/saída do trecho cobre o osso
const TRONCO_TODO = S.pz.tronco, TRONCO_ANDA = /Spine1|Neck|Head|Clavicle|UpperArm|Forearm|_Hand|Finger|Prop/;
// na 1ª pessoa (até o corte depois do início da 1ª caminhada) fica como estava: a câmera é a cabeça e a chave no quadro depende dessa coluna
const guardaAndando = f => movs().slice(0, 2).some((m, i) => f >= m.f0 - 2 && f <= m.f1 + 10 && (i > 0 || f >= (window.__CUTS || []).find(c => c > m.f0)));
const mundo = f => { const t = linha(), c = window.__CUTS; troca = trocaF(); MAPA.atualizar(f);
  LONGE = sm((f - c[c.length - 1] - 60) / 150); tarde(); rolar(f);
  const e = ondeS(f), tv = travaEm(f); PS = { x: e.x + tv.x, z: e.z + tv.z };
  [S, ...ZI.map(i => Z[i])].forEach(h => h.shadow?.removeFromParent());   // rev. 9 (Bruno): só a sombra 3D do sol, sem o disco embaixo
  RY = ryS(f); S.g.visible = true; S.olharY = olharYS(f); const eg = ergueS(f); S.camadaUp = eg > .01 ? [...PRONTO, eg] : null; S.pz.tronco = guardaAndando(f) ? TRONCO_ANDA : TRONCO_TODO; pose(S, { x: PS.x, z: PS.z, ry: ryG(f), clip: clipS(f) }); S.olhar = olharS(f);
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; PZ.apoiar(S, 0); S.g.position.y = tv.y; semCabeca(false); S.g.updateMatrixWorld(true);
  const leva = f >= t.pega - 6, cinto = f >= troca; CHAVE.visible = !cinto; CINTO.visible = cinto;
  if (cinto) { CINTO.position.copy(cintoEm()); CINTO.rotation.set(0, RY, 0); } if (BAT_CHAO) BAT_CHAO.visible = !leva;
  if (BAT_MAO) { BAT_MAO.visible = leva; if (leva) {   // rev. 8: entre as palmas (as duas mãos), saindo do chão no gesto de pegar
    const m = S.pz.bones.Bip01_L_Hand.getWorldPosition(new THREE.Vector3()).add(S.pz.bones.Bip01_R_Hand.getWorldPosition(new THREE.Vector3())).multiplyScalar(.5).add(BAT_DESLOCA.clone().applyAxisAngle(V(0, 1, 0), RY));
    // rev. 13: sai do chão só quando as palmas já estão nela
    const u = sm((f - t.pega + 6) / 10); BAT_MAO.position.copy(BAT_MAO.userData.chao).lerp(m, u); BAT_MAO.rotation.set(0, BAT_MAO.userData.ry + ang(RY + BAT_GIRA - BAT_MAO.userData.ry) * u, 0); } }
  CABECA = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()).sub(S.pz.bones.Bip01_Neck.getWorldPosition(new THREE.Vector3()));
  sujar(t.hits.filter(h => f >= h.f).length);   // rev. 11: suja mais a cada golpe
  Z.forEach(z => { z.g.visible = false; }); POCAS.forEach(m => { m.visible = false; });
  zumbis().forEach((zz, k) => { if (f < t.alarme + 4) return;   // rev. 12: já parados ali desde o alarme (antes surgiam andando)
    const q = zEm(k, f), z = Z[ZI[k]]; z.g.visible = true;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: q.clip }); PZ.apoiar(z, 0);
    zz.hits.forEach((h, n) => puff(q.x, 1.55, q.z, f - h, { n: 9, seed: 17 + k * 5 + n * 11, life: 16, size: .07, spread: .3, rise: -.2, color: '#7a0d14', op: .85 }));   // jato de sangue a cada golpe
    if (q.morto >= 0) { const bx = q.x - Math.sin(q.ry) * .5, bz = q.z - Math.cos(q.ry) * .5;   // poça embaixo da cabeça
      const P = POCAS_Z[k] ||= [poca('blood_floor_large_0' + (1 + k * 2), bx - Math.sin(q.ry) * .45, bz - Math.cos(q.ry) * .45, 1.5, k * 2.1),
        poca('blood_floor_med_0' + (2 + k * 2), q.x + .3, q.z - .2, .9, k), poca('blood_floor_small_0' + (1 + k * 2), (q.x + zz.lug.x) / 2, (q.z + zz.lug.z) / 2, .7, k * 1.3)];
      sangra(P[0], sm((q.morto - 10) / 40)); sangra(P[1], sm((q.morto - 2) / 8)); sangra(P[2], q.morto >= 1 ? 1 : 0); } });
  horda(f, f >= c[c.length - 1]); corpos();
  farol(f);
  sun.position.set(PS.x + SOL.x, SOL.y, PS.z + SOL.z); sun.target.position.set(PS.x, 0, PS.z); sun.target.updateMatrixWorld();
  return PS; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
const olhar = (olho, alvo, f, fov = 50, a = 0, giro = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f)); livre(o, alvo, fov); if (giro) { camP.rotateZ(giro); camP.updateMatrixWorld(); } fpCamera(camP); CEU.position.copy(camP.position); };
const cabeca = () => S.pz.bones.Bip01_Neck.getWorldPosition(new THREE.Vector3()).add(CABECA);
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, get ry() { return RY; }, treme: a => { TREME = a; }, zumbi: (f, i) => zEm(i, f), ponto: a => { const w = W(a[0], a[2]); return V(w.x, a[1], w.z); } });
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
window.__ferro = { travaEm, DESERTO, MAPA, CENA, S, CHAVE, W, zEm, ondeS, HORDA, BAT_MAO, BAT_CHAO, LUG, linha, movs, clipS, TRECHOS, ryKeys, ryS, zumbis, giros, ryG, ROLA, Z, ZI };   // conferência no navegador
run(TAKES.map((fn, i) => (lf, f, len, c) => { if (i < TAKES.length - 1) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
