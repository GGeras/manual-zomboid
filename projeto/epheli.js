// CURTA "Helicóptero" (13/12) — skill cinema-3d. Só o MUNDO: o mapa da Sandbox "Acampamento do helicóptero"
// (assets/sandbox/acampamentoHelicoptero.cena.json, cópia adaptada do cenario.sb_acampamentoMata) montado pelo cena.js,
// o caçador do curta (epheli.cfg.js) e zumbis do jogo. O helicóptero NUNCA aparece (no jogo é invisível: só o som);
// a câmera "aereo" é o ponto de vista dele. Uma linha do tempo contínua (mundo(f)); cada plano do epheli.plano.json só escolhe a câmera.
// v2 (Bruno 13/12): mata fechada com o acampamento como a única clareira, anel de árvores grandes em volta (ele não vê o que vem),
// noite muito escura com a FOGUEIRA como a luz da cena (materiais Lambert), hordas de tamanhos e velocidades diferentes pelas trilhas.
// v3 (Bruno 13/12, 2ª rodada): acampamento compacto (cabana com telhado 3D do jogo, fogueira na frente da porta), fogueira nova
// (pedras e lenha 3D do jogo + chamas em camadas), mata mais fechada e mais escura; ele REAGE: recua da mata, olha para os lados e
// corre para dentro da cabana; do alto as árvores do jogo ficam de frente para a câmera (como o desenho isométrico) e nunca coladas nela.
// v4 (Bruno 13/12, 3ª rodada): nenhum zumbi (nem som) antes do helicóptero ir embora; eles saem devagar da neblina pelas trilhas e ele os vê
// de longe, recua, olha em volta, corre para a cabana e FECHA A PORTA (porta 3D do jogo, aberta no começo); objetos sem brilho próprio
// (só a fogueira e a lua os iluminam), escala real, mata que balança no vento, o mato perto do fogo faz sombra.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, puff } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { fpCamera } from './tiles.js';
import { montarSandbox } from './cena.js';
import { fire, FIRE } from './sets.js';
import { aplicarCeu } from './ceu.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const RH = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const ler = async u => (await fetch(u)).json();
const angulo = (a, b, t) => a + ((((b - a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI) * t;   // giro pelo lado mais curto

// ---------- cenário ----------
const CENA = await ler('./assets/sandbox/acampamentoHelicoptero.cena.json');
const CATALOGO = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
// v19: placas2d = árvores e moitas como os desenhos do jogo de frente para a câmera (a main passou a montar em 3D/caixas: do alto virava blocos)
const MAPA = await montarSandbox({ ...CENA, clima: null, placas2d: true }, CATALOGO);
if (MAPA.faltando.length) console.warn('heli: itens que o vídeo não sabe colocar:', MAPA.faltando);
const O = 500.5, W = (x, z) => ({ x: O + x, z: O + z });   // ladrilho da Sandbox → mundo
const CC = W(38.0, 41.6), FOGO = W(38.2, 43.2), SENTA = W(39.25, 44.35), CLAREIRA = W(41.2, 42.4), R_ACAMP = 5.0;
const PORTA_F = W(37.0, 40.35), PORTA_D = W(37.0, 38.85);   // v7: no meio do vão novo (36,6–37,4)   // v6: no meio do vão medido (36,91–37,41)   // na frente da porta da cabana e lá dentro (perto dela: alcança a porta para fechar)
const NMAPA = CENA.largura;
// as mesmas trilhas do gerador do mapa (rumo em graus e curva): ponto da trilha i a r m do meio do acampamento
const TRILHAS = [[-40, .10], [15, -.08], [70, .12], [118, -.10], [245, .07], [290, -.12], [328, .09]];
const trilha = (i, r) => { const [g, cur] = TRILHAS[i], s = r - R_ACAMP + 1, a = g * Math.PI / 180 + cur * s / 10 * Math.sin(s / 7 + i); return { x: CC.x + Math.sin(a) * r, z: CC.z + Math.cos(a) * r }; };
// o primeiro zumbi vem pela trilha 2 (a leste): é para lá que ele vira quando o mato mexe
const T1 = trilha(2, 9.5), RY_MATA = Math.atan2(T1.x - CLAREIRA.x, T1.z - CLAREIRA.z);
const noMapa = p => p.x - O > 1.5 && p.x - O < NMAPA - 1.5 && p.z - O > 1.5 && p.z - O < NMAPA - 1.5;

// luz coerente: chão, mato, árvores e a cabana do jogo recebem a luz da fogueira e da lua (Lambert, como no Perdido)
{ const troca = new Map(); MAPA.C.G.traverse(m => { if (!m.isMesh || m.material.type !== 'MeshBasicMaterial' || !m.material.map) return;
    let n = troca.get(m.material); if (!n) { const b = m.material; n = new THREE.MeshLambertMaterial({ map: b.map, transparent: b.transparent, alphaTest: b.alphaTest, side: b.side, depthWrite: b.depthWrite, opacity: b.opacity, polygonOffset: b.polygonOffset, polygonOffsetFactor: b.polygonOffsetFactor, polygonOffsetUnits: b.polygonOffsetUnits }); troca.set(b, n); }
    m.material = n; m.receiveShadow = true; }); }
MAPA.C.G.traverse(m => { if (m.isMesh && !m.userData.tile) { m.castShadow = true; m.receiveShadow = true; } });   // objetos 3D e telhado: sombra da fogueira
// v4: a malha do jogo no projeto tem 20% de brilho próprio (emissive: a textura acende sozinha). À noite isso descola o objeto do cenário
// (o balde parecia aceso): aqui só a fogueira e a lua iluminam. O personagem e os zumbis guardam um resto (leitura da silhueta).
const apaga = (g, k) => g.traverse(m => { if (m.isMesh && m.material) [].concat(m.material).forEach(mt => { if ('emissiveIntensity' in mt) mt.emissiveIntensity = k; }); });
apaga(MAPA.C.G, 0);
// v6 (Bruno, 00:10: "vegetação bugada, textura 2D em bloco/cortada; não usar itens assim"): f_bushes_1_113…122 do jogo são só a CAMADA de
// flores/frutos que o jogo desenha por cima de um arbusto; sozinhos viravam um bloco de pontos. Aqui todo arbusto é um arbusto inteiro (108/111).
{ const ld = new THREE.TextureLoader(), BASE = ['f_bushes_1_108', 'f_bushes_1_111'].map(n => { const t = ld.load(`./assets/tiles/${n}.png`); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; return t; }), feito = new Map();
  MAPA.C.G.traverse(m => { const src = m.isMesh && m.material?.map?.image?.src; const r = src && /f_bushes_1_(11[3-9]|12[0-2])\.png/.exec(src); if (!r) return;
    let n = feito.get(m.material); if (!n) { n = m.material.clone(); n.map = BASE[+r[1] % 2]; feito.set(m.material, n); } m.material = n; m.userData.mat0 = n; }); }
// v7 (Bruno, 00:07: "o mapa continua entrando no chão; coloque em outro lugar"): o mapa vai para cima do BANCO de tábuas do jogo (crafted_02),
// na ponta perto do fogo, deitado sobre a madeira (a altura do tampo é medida por um raio de cima para baixo no próprio banco)
MAPA.C.G.updateMatrixWorld(true); const BANCO = MAPA.C.G.children.find(o => o.userData.item === 'movel.crafted_02_58'), MAPA_EM = W(36.56, 43.95);
MAPA.C.G.traverse(m => { if (m.userData.item === 'modelo.map') { const rc = new THREE.Raycaster(V(MAPA_EM.x, 3, MAPA_EM.z), V(0, -1, 0)), hit = BANCO && rc.intersectObject(BANCO, true)[0];
    m.position.x += MAPA_EM.x - m.getWorldPosition(V()).x; m.position.z += MAPA_EM.z - m.getWorldPosition(V()).z; m.rotation.y += .9; m.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(m); m.position.y += (hit ? hit.point.y : .33) + .004 - bb.min.y; }
  if (m.userData.item === 'modelo.map') m.traverse(k => { if (k.isMesh) { k.castShadow = false; k.receiveShadow = false; k.geometry = k.geometry.clone(); const n = k.geometry.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, -1, 0); } }); });   // v5: o mapa dobrado é quase plano: normal única (-y aqui = para cima depois do espelho x do itemModel; a da malha ficava de costas para o fogo: preto) e sem sombra nas próprias dobras
{ const fx = 500.5 + 38.2, fz = 500.5 + 43.2; MAPA.C.G.traverse(m => { if (m.isMesh && m.userData.tile && m.userData.base && Math.hypot(m.userData.base.x + m.parent.position.x - fx, m.userData.base.z + m.parent.position.z - fz) < 11) m.castShadow = true; }); }   // mato e troncos perto do fogo: sombra comprida para fora

// ---------- linha do tempo dele (s) ----------
const Q = s => s * 30;
// v7 (Bruno, 00:30–00:32: "o take tem que ser maior; os zumbis chegam instantaneamente"): 5,4 s de TENSÃO inseridos aos 29,8 s — o mato mexe
// em volta dele, de vários lados, antes do 1º zumbi sair aos poucos da neblina. QT = tempo da v6 → tempo novo (depois de 29,8 s, +5,4 s).
const DT = 5.4, QT = s => Q(s < 29.8 ? s : s + DT), TENSO0 = Q(29.8);
// v8 (Bruno, 00:42: "depois de olhar de um lado para o outro, pegue o balde com água e apague a fogueira; só depois corra para a casa"):
// 2,55 s novos aos 43,5 s (o balde); tudo o que era da v7 depois disso anda +2,55 s.
const DT2 = 2.55;
const UP = Q(12.3), UP_FIM = UP + 70, ANDA = Q(15.0), CHEGA = Q(18.3), PARA = Q(28.6), VIRA = QT(30.3), RECUA = QT(31.6), RECUA_FIM = QT(34.8), CORRE = QT(39.4) + Q(DT2);
const RY_FOGO = Math.atan2(FOGO.x - SENTA.x, FOGO.z - SENTA.z), RY_ANDA = Math.atan2(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const RUMO = .45, RY_VEM = RUMO + Math.PI, RY_VAI = RUMO;   // o helicóptero passa no rumo .45
const PASSO_W = .065, PASSO_LENTO = .046, PASSO_CORRE = .093;   // m por quadro do clipe (s_walk, s_walkslow, s_run: medidos nos episódios)
const LEN = Math.hypot(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const ARR_A = 24, V_ANDA = LEN / (CHEGA - ANDA - ARR_A / 2);   // v6: arranca devagar (os primeiros passos são a virada do fogo para a clareira)
const andou = f => { const l = f - ANDA; if (l <= 0) return 0; return Math.min(LEN, l < ARR_A ? V_ANDA * l * l / (2 * ARR_A) : V_ANDA * (ARR_A / 2 + l - ARR_A)); };
// recua (de frente para a mata, andando de costas) 1,4 m na direção da fogueira
const RECUO = 1.4, RECUADO = { x: CLAREIRA.x - Math.sin(RY_MATA) * RECUO, z: CLAREIRA.z - Math.cos(RY_MATA) * RECUO };
const recuou = f => sm((f - RECUA) / (RECUA_FIM - RECUA)) * RECUO;
// v8 o balde: do recuo ele vira para a fogueira e dá um passo (PEGA), abaixa e pega o balde cheio do chão (clipe s_pickup do jogo), anda com ele
// nas duas mãos (s_walk2h) até 1,2 m do fogo (JOGA) e o lança no fogo (s_shove: o empurrão de duas mãos do jogo). Tudo numa linha até o fogo.
const DIR_F = (() => { const dx = FOGO.x - RECUADO.x, dz = FOGO.z - RECUADO.z, L = Math.hypot(dx, dz); return { x: dx / L, z: dz / L }; })();
const RY_F = Math.atan2(DIR_F.x, DIR_F.z), PEGA = { x: RECUADO.x + DIR_F.x * .25, z: RECUADO.z + DIR_F.z * .25 }, JOGA = { x: FOGO.x - DIR_F.x * 1.45, z: FOGO.z - DIR_F.z * 1.45 };   // v10: 1,45 m do fogo (a água voa ~1 m)
const VAI_BALDE = Q(43.6), PEGA_T = Q(44.45), ANDA2 = Q(45.75), JOGA_T = Q(46.2), PK_FIM = 34, VP = PK_FIM / (ANDA2 - PEGA_T);   // v9: o s_pickup só até a mão subir à cintura (quadro 34; depois o clipe leva a mão ao peito, guardar no inventário)
// v10: o arremesso no s_dig (cavar) do jogo: 22 = em pé inclinando, 40 = embaixo, 49–56 = ergue e vira (a água sai), 58 = no alto; depois abaixa (66–70)
const DIG0 = JOGA_T - 4, VIRA_J = .45, DIG = f => { const a = 22 + Math.max(0, f - DIG0) * 1.7; return a <= 58 ? a : Math.min(70, 58 + (a - 58) / 1.7); };
const L2 = Math.hypot(JOGA.x - PEGA.x, JOGA.z - PEGA.z), andou2 = f => L2 * sm((f - ANDA2) / (JOGA_T - ANDA2));
// corrida: de onde jogou a água até a frente da porta e para dentro (3 m/s depois de arrancar)
const ROTA = [JOGA, PORTA_F, PORTA_D], SEG = [Math.hypot(PORTA_F.x - JOGA.x, PORTA_F.z - JOGA.z), Math.hypot(PORTA_D.x - PORTA_F.x, PORTA_D.z - PORTA_F.z)];
const VCORRE = 3.0 / 30, ARRANCA = 8, TOTAL = SEG[0] + SEG[1];
// v11 (Bruno: "entrando na casa e fechando a porta: mais natural, menos duro, mais rápido"): antes ele chegava a 3 m/s e PARAVA seco, ficava
// 0,3 s parado, virava parado e só então empurrava a porta. Agora freia nos últimos passos (desaceleração constante, sem tranco), já vai
// virando enquanto freia e empurra a porta no mesmo embalo; a porta bate 0,3 s mais cedo.
const DEC = .42;   // m de frenagem (dentro da cabana)
const correu = f => { const l = f - CORRE; if (l <= 0) return 0; const d = l < ARRANCA ? VCORRE * l * l / (2 * ARRANCA) : VCORRE * (ARRANCA / 2 + l - ARRANCA);
  if (d <= TOTAL - DEC) return d; const x = Math.min(2, (d - TOTAL + DEC) / DEC); return TOTAL - DEC + DEC * (x - x * x / 4); };
const CHEGOU = CORRE + ARRANCA / 2 + (TOTAL + DEC) / VCORRE, GIRA_P = CHEGOU - 11;   // para de vez; começa a virar para a porta (freando)
const EMPURRA = CHEGOU - 5, FECHA0 = EMPURRA + 6, FECHA1 = FECHA0 + 9;   // v17 (revisão doc 16, regra 1.5): 9 quadros (0,3 s); com 5 a folha não aparecia no vão: a porta "piscava" de aberta a fechada   // empurra a porta ainda no embalo (o jogo não tem clipe de fechar porta: o empurrão)
const naRota = d => d <= SEG[0] ? { x: lerp(ROTA[0].x, ROTA[1].x, d / SEG[0]), z: lerp(ROTA[0].z, ROTA[1].z, d / SEG[0]) } : { x: lerp(ROTA[1].x, ROTA[2].x, (d - SEG[0]) / SEG[1]), z: lerp(ROTA[1].z, ROTA[2].z, (d - SEG[0]) / SEG[1]) };
const RY_CORRE = Math.atan2(PORTA_F.x - JOGA.x, PORTA_F.z - JOGA.z), RY_PORTA = Math.atan2(PORTA_D.x - PORTA_F.x, PORTA_D.z - PORTA_F.z);
const posS = f => { if (f >= CORRE) return naRota(correu(f));
  if (f >= ANDA2) { const u = andou2(f) / L2; return { x: lerp(PEGA.x, JOGA.x, u), z: lerp(PEGA.z, JOGA.z, u) }; }
  if (f >= VAI_BALDE) { const u = sm((f - VAI_BALDE) / (PEGA_T - VAI_BALDE)); return { x: lerp(RECUADO.x, PEGA.x, u), z: lerp(RECUADO.z, PEGA.z, u) }; }
  if (f >= RECUA) { const r = recuou(f); return { x: CLAREIRA.x - Math.sin(RY_MATA) * r, z: CLAREIRA.z - Math.cos(RY_MATA) * r }; }
  if (f < ANDA) return SENTA; const u = andou(f) / LEN; return { x: lerp(EMPE.x, CLAREIRA.x, u), z: lerp(EMPE.z, CLAREIRA.z, u) }; };
let EMPE = SENTA, ESC_ANDA = 1;   // onde ele fica em pé (medido no levantar: planta) e a escala do passo até a clareira
// v6 (Bruno 13/12, revisão): ele vira o corpo DANDO PASSOS (o clipe de andar no lugar enquanto gira), nunca girando parado sobre os pés
const GIRA0 = Q(23.2), GIRA1 = Q(24.6), VOLTA = CHEGA + 24, VIRA_FIM = VIRA + 26;
// v7 (Bruno, 00:20–00:27: "parado igual um manequim"): o rotor chegando por cima, ele se ENCOLHE (agacha, como no modo furtivo do jogo),
// acompanha o helicóptero agachado (passos agachados) e só se levanta quando ele vai embora, tremendo
const AGACHA = Q(21.0), LEVANTA2 = Q(25.9);
// tensão: o mato mexe à esquerda (R1), depois atrás dele (R2), depois perto da trilha (R3, é o 1º zumbi passando); ele vira em passos
const nrm = a => Math.atan2(Math.sin(a), Math.cos(a));
const R1 = nrm(RY_VAI - 1.3), R2 = nrm(RY_VAI + 2.5), MEXE1 = Q(30.5), MEXE2 = Q(32.0), MEXE3 = Q(34.2), GT1 = [Q(30.85), Q(31.55)], GT2 = [Q(32.35), Q(33.4)];
// v8 (Bruno, 00:21–00:26: "revise a velocidade e a direção: olhando o helicóptero e acompanhando com o corpo"): a direção do helicóptero a cada
// quadro é a do plano aéreo (rumo .45, passa de -34 a 30 m em 5 s, 24 m ao lado, 26 m de altura); o corpo a segue com o atraso de quem gira em
// passos agachados (filtro de 0,35 s, sempre pelo lado em que o helicóptero passa) e a cabeça vai na frente. Antes: meia-volta de 1,4 s pelo
// lado mais curto, às vezes ao contrário do helicóptero.
const HR = V(Math.sin(RUMO), 0, Math.cos(RUMO)), HL = V(HR.z, 0, -HR.x);
const heliRY = f => { const s = -34 + 64 * (f - Q(21.8)) / Q(5.0); return Math.atan2(HR.x * s + HL.x * 24, HR.z * s + HL.z * 24); };
const H0F = Math.floor(CHEGA - 40), HB = [], HC = [], HACC = [];
{ let u = heliRY(H0F), c = u, acc = 0; for (let f = H0F; f <= TENSO0 + 3; f++) { u += nrm(heliRY(f) - u); HB.push(u); const nc = c + (u - c) * (1 - Math.exp(-1 / 10.5)); acc += Math.abs(nc - c); c = nc; HC.push(c); HACC.push(acc); } }
const tabela = (T, f) => { const x = clamp(f - H0F, 0, T.length - 1.001), i = Math.floor(x); return lerp(T[i], T[i + 1], x - i); };
const corpoH = f => tabela(HC, f), RY_HF = nrm(corpoH(TENSO0));
const ryTenso = f => f < GT2[0] ? angulo(RY_HF, R1, sm((f - GT1[0]) / (GT1[1] - GT1[0]))) : angulo(R1, R2, sm((f - GT2[0]) / (GT2[1] - GT2[0])));
const ryS = f => { if (f < ANDA) return RY_FOGO; if (f < ANDA + 30) return angulo(RY_FOGO, RY_ANDA, sm((f - ANDA) / 30));   // vira andando, não parado
  if (f < CHEGA - 18) return RY_ANDA; if (f < TENSO0) return angulo(RY_ANDA, corpoH(f), sm((f - CHEGA + 18) / 42));   // v8: vira para o barulho e o acompanha (passos agachados)
  if (f < VIRA) return ryTenso(f);   // v7: o mato mexe de um lado, depois do outro: ele vira em passos para cada barulho
  if (f < VAI_BALDE) return angulo(R2, RY_MATA, sm((f - VIRA) / (VIRA_FIM - VIRA)));   // vira para a trilha (o barulho que ficou)
  if (f < CORRE) return angulo(RY_MATA, RY_F, sm((f - VAI_BALDE) / (PEGA_T - VAI_BALDE - 3))) - VIRA_J * sm((f - DIG0 + 8) / 12);   // v8: vira em passos para o balde e o fogo; v10: abre o corpo para a esquerda antes de jogar
  const d = correu(f); if (f >= FECHA1 + 7) return angulo(0, Math.PI, sm((f - FECHA1 - 7) / 13));   // porta fechada: vira para dentro (encosta nela)
  if (f >= GIRA_P) return angulo(RY_PORTA, 0, sm((f - GIRA_P) / 11));   // vira de frente para a porta freando
  return d < SEG[0] - .5 ? angulo(RY_F - VIRA_J, RY_CORRE, sm((f - CORRE) / 10)) : angulo(RY_CORRE, RY_PORTA, sm((d - SEG[0] + .5) / 1)); };
// v11 (Bruno, 00:30: "respiração forte demais, movimentando muito o corpo"): o s_breath do jogo é a respiração de quem correu (o tronco
// inteiro sobe e desce); aqui ele entra com 38% do peso e 20% mais lento — o medo fica na cabeça, nos ombros e no ritmo, não no corpo balançando
const FOLEGO = .38, RITMO = .8;
const RESPIRA = (k, v = 1.3) => f => ['s_idle', f, true, null, ['s_breath', f * v * RITMO, true, k * FOLEGO]];
// v7: em pé com medo — a respiração forte do jogo por cima do parado (mais rápida = mais medo)
const MEDO = (k, v) => f => ['s_idle', f, true, null, ['s_breath', f * v * RITMO, true, k * FOLEGO]];
const TRECHOS = [
  [0, 0, f => ['s_sitground', f * .5, true]],
  [UP, 8, f => ['s_sitground_in', 70 - (f - UP), false]],   // levantar = sentar ao contrário (o jogo não tem clipe de levantar do chão); pés plantados (mundo)
  [UP_FIM, 10, RESPIRA(.8)],
  [ANDA, 10, f => ['s_walkslow', andou(f) * ESC_ANDA / PASSO_LENTO + Math.max(0, f - CHEGA) * .8, true]],   // vai devagar; os últimos passos já virando para o barulho
  [VOLTA, 12, RESPIRA(.8)],
  [AGACHA, 20, f => ['s_sneakidle', f, true]],   // v7: o rotor chega por cima e ele se encolhe; v8: gira agachado com os pés dando passos (IK: ikPassos)
  [LEVANTA2, 26, MEDO(1, 1.7)],   // levanta devagar quando o barulho vai embora, tremendo
  [PARA, 14, MEDO(.7, 1)],
  [GT1[0], 10, MEDO(1, 1.6)],   // v7 tensão: vira para cada barulho; v8: os passos dos giros são de verdade (IK), o corpo parado com medo por cima
  [VIRA_FIM, 10, RESPIRA(.9, 1.4)],
  [RECUA, 10, f => ['s_walkslow', 400 - recuou(f) / PASSO_LENTO, true]],   // anda de costas: o clipe de andar ao contrário, no passo medido
  [RECUA_FIM, 10, RESPIRA(.9, 1.4)],
  [QT(38.1), 10, RESPIRA(1, 1.5)],
  [PEGA_T - 3, 8, f => ['s_pickup', Math.min(PK_FIM, Math.max(0, f - PEGA_T) * VP), false]],   // abaixa, pega o balde pela alça, levanta até a cintura
  [ANDA2 - 6, 14, f => ['s_walk2h', 8 + andou2(f) / PASSO_2H, true]],   // anda com o balde pendurado pela alça (s_walk2h: braços pesados ao lado do corpo)
  [DIG0, 8, f => ['s_dig', DIG(f), false]],   // v10: o corpo do arremesso: abaixa com o balde e ergue jogando (cavar do jogo); a alça na mão esquerda do clipe
  [CORRE, 5, f => ['s_run', correu(f) / PASSO_CORRE, true]],
  [EMPURRA - 3, 7, f => ['s_shove', Math.max(0, f - EMPURRA + 3) * 1.35, false]],   // v11: do correr direto para o empurrão (sem parar em pé antes)
  [EMPURRA + 19, 12, f => ['s_idle', f, true, null, ['s_breath', f * 1.4, true, .6]]]];   // ofegante encostado na porta (60%: o fôlego de quem correu, sem balançar o corpo todo)
// olhar para o céu (Bob_LookUp do jogo) só no tronco e na cabeça, com peso que sobe e desce devagar: as pernas ficam as do clipe de baixo
// (a pose do jogo é agachada de corpo inteiro: era o "sentado no ar")
const ceu = f => .55 * sm((f - UP_FIM + 6) / 14) * (1 - sm((f - ANDA) / 12)) + .4 * sm((f - ANDA) / 12) * (1 - sm((f - CHEGA + 20) / 20))
  + sm((f - CHEGA + 20) / 40) * (1 - .45 * sm((f - Q(25.2)) / Q(2.4))) * (1 - sm((f - Q(27.6)) / Q(1.2)));
// v7 (Bruno, 00:11 e 00:18: "desliza", "a cabeça teleporta"): na troca de clipe a raiz do anterior entrava na mistura (o corpo pulava 9 cm e
// voltava deslizando) e a mistura vinha DEPOIS da camada de olhar para o céu (a cabeça caía por 12 quadros e subia). Agora: mistura no lugar
// (mix[5]) e antes da camada de cima (mix[7], pz.js); a respiração por cima entra devagar depois da troca.
const clipS = f => { let k = 0; TRECHOS.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = TRECHOS[k][2](f), b = TRECHOS[k][1]; if (k > 0 && f - TRECHOS[k][0] < b) { const p = TRECHOS[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - TRECHOS[k][0]) / b), 0, true, null, true]; }
  else if (c[4]) c[4] = [c[4][0], c[4][1], c[4][2], c[4][3] * sm((f - TRECHOS[k][0] - b) / 18), 0, true, null, true];
  const w = f < CORRE ? ceu(f) : 0; if (w > .01) c[3] = ['s_lookup', 0, false, 'Spine1|Head', w]; return c; };
// cabeça para os lados por cima da animação: ouve o mato antes de virar; depois olha para um lado e para o outro (eles vêm de todo lado)
// v7 tensão: a cabeça vai antes do corpo para cada barulho (rápida, assustada) e o corpo a alcança em passos
const cabTenso = f => { if (f < TENSO0 || f >= VIRA_FIM) return 0; let alvo = RY_HF;
  if (f >= MEXE1 + 3) alvo = angulo(RY_HF, R1, sm((f - MEXE1 - 3) / 7)); if (f >= MEXE2 + 3) alvo = angulo(R1, R2, sm((f - MEXE2 - 3) / 9));
  if (f >= MEXE3 + 3) alvo = angulo(R2, RY_MATA, .55 * sm((f - MEXE3 - 3) / 10));
  if (f >= VIRA) alvo = angulo(angulo(R2, RY_MATA, .55), RY_MATA, sm((f - VIRA) / 12));
  return clamp(nrm(alvo - ryS(f)), -1.15, 1.15); };
// v8: a cabeça segue o helicóptero na frente do corpo; e procura o balde antes de virar para ele
const cabHeli = f => { if (f < CHEGA - 18 || f >= TENSO0) return 0; const w = sm((f - CHEGA + 18) / 30) * (1 - sm((f - Q(29.0)) / (TENSO0 - Q(29.0))));
  return w * clamp(nrm(tabela(HB, f) - ryS(f)), -.7, .7); };
const cabBalde = f => { if (f < Q(43.35) || f >= PEGA_T) return 0; return clamp(nrm(RY_F - ryS(f)), -.9, .9) * sm((f - Q(43.35)) / 9) * (1 - sm((f - PEGA_T + 8) / 8)); };
const olharS = f => cabTenso(f) + cabHeli(f) + cabBalde(f)
  + .85 * sm((f - QT(35.9)) / 14) * (1 - sm((f - QT(36.6)) / 14)) - .85 * sm((f - QT(36.8)) / 14) * (1 - sm((f - QT(37.7)) / 16));

// ---------- zumbis ----------
// (1) os primeiros (v4, Bruno: "aparecem aos poucos, devagar, do meio do mato/neblina"): ninguém na mata antes do helicóptero ir embora.
//     O 0 vem pela trilha 2, de frente para ele, e é visto de longe (12 m, na neblina); os outros saem entre os troncos, um de cada vez,
//     de vários lados (ele olha em volta). [rumo do meio do acampamento (rad) ou trilha, de onde (m), até onde (m), início (s), m/s]
// v7: os tempos daqui são os da v6 (+5,4 s na conta); o 1º sai de mais fundo (12,4 m) e mais cedo: está no mesmo ponto da v6 quando aparece
const VIGIA = [{ tr: 2, r0: 12.4, rf: 4.6, t0: 24.1, v: .4 }, { a: RY_MATA + .75, r0: 10.6, rf: 5.4, t0: 32.0, v: .4 }, { a: RY_MATA - .8, r0: 10.8, rf: 5.6, t0: 32.8, v: .42 },
  { tr: 1, r0: 11.2, rf: 5.8, t0: 33.6, v: .4 }, { a: RY_MATA + 1.6, r0: 10.2, rf: 6.0, t0: 34.2, v: .38 }, { tr: 3, r0: 11.4, rf: 5.6, t0: 34.8, v: .44 },
  { a: RY_MATA - 1.7, r0: 10.6, rf: 6.2, t0: 35.4, v: .4 }, { tr: 5, r0: 11.6, rf: 6.2, t0: 35.8, v: .46 }];
const VIG = VIGIA.map((g, k) => { const p0 = g.tr !== undefined ? trilha(g.tr, g.r0) : { x: CC.x + Math.sin(g.a) * g.r0, z: CC.z + Math.cos(g.a) * g.r0 };
  const pf = g.tr !== undefined ? trilha(g.tr, g.rf) : { x: CC.x + Math.sin(g.a) * g.rf, z: CC.z + Math.cos(g.a) * g.rf };
  return { x0: p0.x, z0: p0.z, xf: pf.x, zf: pf.z, t0: Q(g.t0 + DT), v: g.v * (.9 + RH(k + 14) * .2) / 30, ry0: Math.atan2(pf.x - p0.x, pf.z - p0.z) }; });
const APARECE = Q(27.0 + DT);   // antes disso não existe zumbi na cena (nem na mata escura)
// (2) hordas (Bruno: "várias hordas, em velocidades e quantidades diferentes"): trilha (ou mata: tr = -1 com rumo a), quantos, m/s, início,
//     e a que distância do meio do acampamento a cabeça da horda está no fim (50 s); largura da coluna (m)
const HORDAS = [
  { tr: 0, n: 61, v: .42, t0: 23.5, fim: 6.6, larg: 2.2 }, { tr: 1, n: 22, v: .62, t0: 24.5, fim: 6.3, larg: 1.2 },
  { tr: 2, n: 74, v: .30, t0: 22.8, fim: 7.6, larg: 2.8 }, { tr: 3, n: 14, v: .74, t0: 26.0, fim: 6.3, larg: 1 },
  { tr: 4, n: 48, v: .36, t0: 23.0, fim: 7.0, larg: 2.2 }, { tr: 5, n: 35, v: .50, t0: 25.0, fim: 6.6, larg: 1.8 },
  { tr: 6, n: 64, v: .27, t0: 22.4, fim: 8.6, larg: 3 }, { tr: -1, a: 3.45, n: 19, v: .33, t0: 24.0, fim: 7.8, larg: 4 },
  { tr: -1, a: 1.9, n: 16, v: .40, t0: 24.6, fim: 7.4, larg: 4 }, { tr: -1, a: 5.0, n: 13, v: .55, t0: 25.4, fim: 6.8, larg: 3 }];
const rumoMata = (a, r) => ({ x: CC.x + Math.sin(a) * r, z: CC.z + Math.cos(a) * r });
const MEMBROS = [];   // { h, k, dr, lat, v, t0 }: dr = atraso na coluna (m), lat = deslocamento lateral (m)
// v17 (revisão pelo doc 16, seção 7: "horda com espaço >= 1,2 m, nunca em fila"): pelo menos 2 faixas, 1,4 m entre faixas e 1,5 m na
// faixa (faixas vizinhas desencontradas). Na mesma faixa quem vem atrás anda um pouco mais rápido e chega no seu lugar: a distância
// entre dois vizinhos só diminui até a do fim, nunca abaixo de 1,2 m (e ninguém ultrapassa ninguém).
HORDAS.forEach((H, hi) => { const linhas = Math.max(2, Math.round(H.larg / .9)), nf = Math.ceil(H.n / linhas);
  for (let j = 0; j < H.n; j++) { const fila = Math.floor(j / linhas), fx = j % linhas, s = MEMBROS.length;
    MEMBROS.push({ h: hi, dr: fila * 1.5 + (fx % 2) * .75 + (RH(s + 210) - .5) * .3, lat: (fx - (linhas - 1) / 2) * 1.4 + (RH(s + 220) - .5) * .1,
      v: H.v * (.92 + .16 * fila / Math.max(1, nf - 1)) * (1 + (RH(hi * 10 + fx + 230) - .5) * .06) / 30, t0: Q(H.t0 + DT + fila * .05 + RH(s + 240) * .4) }); } });
const ptHorda = (H, r, lat) => { const p = H.tr >= 0 ? trilha(H.tr, r) : rumoMata(H.a, r), q = H.tr >= 0 ? trilha(H.tr, r + .5) : rumoMata(H.a, r + .5);
  const dx = q.x - p.x, dz = q.z - p.z, L = Math.hypot(dx, dz) || 1; return { x: p.x - dz / L * lat, z: p.z + dx / L * lat, ry: Math.atan2(-dx, -dz) }; };
const rMax = (H, lat) => { let r = 38; while (r > 12 && !noMapa(ptHorda(H, r, lat))) r -= .5; return r; };
MEMBROS.forEach(m => { const H = HORDAS[m.h]; m.r0 = H.fim + m.dr + m.v * 30 * (50 + DT + DT2 - (m.t0 / 30)); m.rMax = rMax(H, m.lat); });   // v17: sem encurtar o caminho (quem começaria fora do mapa só aparece ao entrar nele: não se amontoam na borda)   // v8: o fim é DT2 mais tarde: saem do mesmo jeito, um pouco mais de longe
const NZ = VIG.length + MEMBROS.length, ZS = [...Z]; for (let i = Z.length; i < NZ; i++) ZS.push(PZ.zumbiPZ(i, scene));
ZS.forEach(z => { z.g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); apaga(z.g, .03); }); apaga(S.g, .035);   // v16: brilho próprio do sobrevivente no número do doc 16 (regra 1.3: ~0,035)
const ZCLIP = ['z_walk', 'z_walk2', 'z_walk3'], ZPASSO = [.0406, .0347, .0472];
const naZ = (k, f) => {
  if (k < VIG.length) { const T = VIG[k], dx = T.xf - T.x0, dz = T.zf - T.z0, L = Math.hypot(dx, dz), d = Math.min(Math.max(0, f - T.t0) * T.v, L);
    return { x: T.x0 + dx / L * d, z: T.z0 + dz / L * d, ry: angulo(T.ry0, Math.atan2(dx, dz), sm((f - T.t0) / 30)), d, anda: f > T.t0 && d < L - .02 }; }
  const m = MEMBROS[k - VIG.length], H = HORDAS[m.h], d = Math.max(0, f - m.t0) * m.v, r = Math.max(R_ACAMP + 1.2, m.r0 - d), p = ptHorda(H, Math.min(r, m.rMax), m.lat);
  return { x: p.x, z: p.z, ry: f < m.t0 ? p.ry + (RH(k + 300) - .5) * 2.4 : angulo(p.ry + (RH(k + 300) - .5) * 2.4, p.ry, sm((f - m.t0) / 24)), d, anda: f > m.t0 && r > R_ACAMP + 1.25, fora: r > m.rMax + .01 }; };

// ---------- fogueira nova (Bruno: "mais bonita/realista") ----------
// a base é a do jogo (no mapa: campfirematerials, anel de pedras e lenha em estrela, malhas 3D); do sets.js só ficam o brilho no chão,
// as brasas e a fumaça. As chamas são línguas em três camadas (miolo claro, corpo laranja, ponta vermelha), cada uma no seu ritmo,
// com o vento puxando as pontas; sem o clarão branco chapado de antes.
FIRE.children.forEach(m => { if (m.isMesh && !m.material.map) m.visible = false; });   // pedras e varetas de forma simples do sets.js: fora
const lingua = (seed, a, b) => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 128, 0, 0); gr.addColorStop(0, a); gr.addColorStop(.45, b); gr.addColorStop(1, 'rgba(120,20,0,0)'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(32 + (RH(seed) - .5) * 14, 2); const w = 20 + RH(seed + 1) * 8, ond = (RH(seed + 2) - .5) * 16;
  g.bezierCurveTo(32 + w * .6 + ond, 40, 32 + w + ond * .3, 84, 32 + w * .7, 112); g.quadraticCurveTo(32, 130, 32 - w * .7, 112); g.bezierCurveTo(32 - w - ond * .3, 84, 32 - w * .5 + ond, 40, 32 + (RH(seed) - .5) * 14, 2); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const CAMADAS = [   // [quantas, raio da base, altura, largura, cores, opacidade]
  [7, .22, .5, .26, ['rgba(255,120,40,.9)', 'rgba(200,45,10,.5)'], .32],
  [9, .15, .42, .2, ['rgba(255,190,80,1)', 'rgba(255,110,30,.7)'], .55],
  [6, .07, .26, .13, ['rgba(255,250,215,1)', 'rgba(255,205,110,.85)'], .55]];
const CHAMAS = []; CAMADAS.forEach(([n, r, h, w, cores, op], ci) => { for (let i = 0; i < n; i++) { const s = ci * 20 + i;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: lingua(s + 900, ...cores), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op, fog: false }));
  sp.center.set(.5, .05); scene.add(sp); CHAMAS.push({ sp, a: i / n * Math.PI * 2 + RH(s + 3), r: r * (.6 + RH(s + 4) * .6), h: h * (.75 + RH(s + 5) * .5), w, op, per: 14 + RH(s + 6) * 14, fase: RH(s + 7) }); } });
const chamas = (f, K = 1) => { const vx = .05 + .04 * Math.sin(f * .021);   // vento leve: as pontas tombam para +x
  CHAMAS.forEach((c, i) => { const ciclo = ((f / c.per + c.fase) % 1), tr = Math.sin(f * (.5 + RH(i + 40) * .6) + i * 1.9), puls = 1 + .2 * tr - .25 * ciclo;
    c.sp.position.set(FOGO.x + Math.cos(c.a + f * .01) * c.r + vx * ciclo, .06 + ciclo * .05, FOGO.z + Math.sin(c.a + f * .01) * c.r);
    c.sp.scale.set(c.w * (1 + .15 * Math.sin(f * .7 + i)), c.h * puls, 1); c.sp.material.rotation = -vx * 1.6 + tr * .06; c.sp.material.opacity = c.op * (1 - ciclo * .35) * K; c.sp.visible = K > .01; if (K < 1) c.sp.scale.y *= .35 + .65 * K; }); };

// ---------- luz: noite muito escura; a fogueira é a luz da cena ----------
const COR = '#0b1019', NEVOA = new THREE.Fog(COR, 5, 24);
scene.fog = NEVOA; scene.background = new THREE.Color(COR);
// v19 (regras 3D, céu 360° do ceu.js): o jogo não tem céu; noite com lua pintada em código, a lua na direção da luz da lua (sun, ~60° de altura).
// Só aparece onde a câmera olha para cima entre as copas (00:15–00:22); a neblina segue escondendo o fundo da mata.
aplicarCeu(THREE, scene, 'noite-lua', { largura: 2048, sol: { azim: 324, elev: 60 } });
const LUZ_FOGO = new THREE.PointLight('#ff8636', 0, 17, 2);   // v7: queda física (2): a luz cai ao longo da parede da cabana em vez de lavar tudo igual
LUZ_FOGO.castShadow = true; LUZ_FOGO.shadow.mapSize.set(1024, 1024); LUZ_FOGO.shadow.bias = -.004; LUZ_FOGO.shadow.camera.near = .2; scene.add(LUZ_FOGO);
const BRUMA = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  for (let k = 0; k < 14; k++) { const cx = 30 + RH(k + 700) * 68, cy = 40 + RH(k + 710) * 48, r = 18 + RH(k + 720) * 26, g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(120,135,160,.26)'); g.addColorStop(1, 'rgba(120,135,160,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(c); })();
const NUVENS = [];   // bruma rente ao chão, entre os troncos em volta da clareira (o fogo não chega nela: fica fria)
for (let k = 0; k < 150; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRUMA, transparent: true, depthWrite: false, fog: true }));
  const a = RH(k + 3810) * Math.PI * 2, r = R_ACAMP + .8 + Math.pow(RH(k + 3820), .8) * 18; sp.userData = { op: .4 + RH(k + 800) * .35, v: .004 + RH(k + 840) * .006,
    p: V(CC.x + Math.cos(a) * r, .3 + RH(k + 3830) * 1.6, CC.z + Math.sin(a) * r) };
  const dc = sp.userData.p, cab = dc.x > O + 33.6 && dc.x < O + 40.6 && dc.z > O + 34.6 && dc.z < O + 40.4; if (cab) sp.userData.op = 0;   // v7: nada de bruma dentro da cabana (aparecia clara pelo vão da porta)
  const e = 4 + RH(k + 3850) * 5; sp.scale.set(e * 1.8, e * .45, 1); scene.add(sp); NUVENS.push(sp); }
const bruma = (f, o) => NUVENS.forEach((sp, k) => { const p = sp.userData.p; sp.position.set(p.x + Math.sin(f * sp.userData.v + k) * 1.6, p.y, p.z + Math.cos(f * sp.userData.v * .7 + k) * 1.2);
  const dc = sp.position.distanceTo(o), alto = lerp(1, .15, sm((o.y - 4) / 12));   // do alto vira mancha: quase some
  sp.material.opacity = sp.userData.op * alto * sm((dc - 4) / 6); });
// fogo vivo: três ritmos somados e um "sopro" lento (a luz respira nos troncos em volta)
const chama = f => .55 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .15 * Math.sin(f * 5.1 + 2) + .25 * Math.sin(f * .11);
const BRASA = new THREE.Color('#ff4a18'), VIVO = new THREE.Color('#ff8636');
const luz = (f, K = 1) => { hemi.color.set('#34446a'); hemi.groundColor.set('#070706'); sun.color.set('#8ea2d2');
  const t = chama(f), br = 3.4 * (1 + .22 * Math.sin(f * .13) + .1 * Math.sin(f * .71));   // v8: apagada, só a brasa respira
  LUZ_FOGO.intensity = 36 * (1 + .12 * t) * K + br * (1 - K); LUZ_FOGO.color.copy(VIVO).lerp(BRASA, 1 - K); LUZ_FOGO.position.set(FOGO.x + Math.sin(f * .7) * .05, .8 + .04 * t, FOGO.z + Math.cos(f * .9) * .05); };

// ---------- porta 3D do jogo (porta_madeira) no vão da parede de toras (walls_logs_11): aberta para dentro; ele entra e a fecha ----------
const PORTA = PZ.porta('madeira'); PORTA.updateMatrixWorld(true);
// v7 (Bruno, 00:40: "a porta está muito ruim, encaixe melhor"): o vão do desenho walls_logs_11 do jogo é desenho em perspectiva (0,5 m, torto):
// nenhuma porta encaixa nele. Agora a parede da porta é a parede LISA de toras do jogo (walls_logs_1) com um vão de verdade recortado no
// tamanho da porta do jogo (folha 0,80 × 1,96 m, sem esticar) e um batente de tábuas em volta; atrás do vão, o escuro de dentro da cabana.
const VAO = { x0: 36.6, x1: 37.4, alto: 1.99 }, BAT = .075, ZP0 = 39.5;
{ let porta = null, lisa = null; MAPA.C.G.traverse(m => { if (!m.isMesh) return; if (m.userData.tile === 'walls_logs_11') porta = m; if (m.userData.tile === 'walls_logs_1' && !lisa) lisa = m; });
  const img = lisa.material.map.image; if (img.complete === false) await new Promise(r => img.addEventListener('load', r, { once: true }));   // ImageBitmap já vem pronto
  const cv = document.createElement('canvas'); cv.width = img.naturalWidth || img.width; cv.height = img.naturalHeight || img.height; const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
  porta.updateMatrixWorld(true); const G = porta.geometry, P = G.attributes.position, UV = G.attributes.uv;
  const furo = [W(VAO.x0 - BAT, ZP0), W(VAO.x1 + BAT, ZP0)].map(w => porta.worldToLocal(V(w.x, 0, w.z)));
  const yb = porta.worldToLocal(V(W(37, ZP0).x, 0, W(37, ZP0).z)).y, yt = porta.worldToLocal(V(W(37, ZP0).x, VAO.alto + BAT, W(37, ZP0).z)).y;
  for (const fc of [4, 5]) {   // as duas faces grandes da caixa (frente e verso): mapa afim (x, y) → (u, v) pelos cantos da face
    const i = fc * 4, px = k => P.getX(i + k), py = k => P.getY(i + k), u = k => UV.getX(i + k), v = k => UV.getY(i + k);
    const dx = px(1) - px(0), dy = py(2) - py(0), du = (u(1) - u(0)) / dx, dv = (v(2) - v(0)) / dy;
    const U = x => u(0) + (x - px(0)) * du, Vv = y => v(0) + (y - py(0)) * dv;
    const xs = [U(furo[0].x), U(furo[1].x)].map(q => q * cv.width), ys = [Vv(yb), Vv(yt)].map(q => (1 - q) * cv.height);
    g.clearRect(Math.min(...xs), Math.min(...ys), Math.abs(xs[1] - xs[0]), Math.abs(ys[1] - ys[0])); }
  const t = new THREE.CanvasTexture(cv), t0 = lisa.material.map; ['colorSpace', 'magFilter', 'minFilter', 'wrapS', 'wrapT', 'flipY', 'anisotropy'].forEach(k => { t[k] = t0[k]; });
  const mt = lisa.material.clone(); mt.map = t; mt.alphaTest = Math.max(.5, mt.alphaTest || 0); porta.material = mt;
  // batente: tábuas da própria porta do jogo (mesma madeira), por dentro do recorte
  const mad = new THREE.MeshLambertMaterial({ map: PORTA.children[0].children.find(m => m.isMesh)?.material?.map || null, color: '#a08468' });
  const tab = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .16), mad), c = W(x, ZP0); m.position.set(c.x, y, c.z); m.castShadow = m.receiveShadow = true; scene.add(m); };
  tab(BAT, VAO.alto + BAT, VAO.x0 - BAT / 2, (VAO.alto + BAT) / 2); tab(BAT, VAO.alto + BAT, VAO.x1 + BAT / 2, (VAO.alto + BAT) / 2); tab(VAO.x1 - VAO.x0 + 2 * BAT, BAT, (VAO.x0 + VAO.x1) / 2, VAO.alto + BAT / 2);
  // dentro da cabana: escuro (antes o vão mostrava a neblina clara do outro lado); sem chão (o piso do jogo fica)
  const esc = new THREE.MeshLambertMaterial({ color: '#2a2018', side: THREE.BackSide }), nada = new THREE.MeshBasicMaterial({ visible: false });
  const dentro = new THREE.Mesh(new THREE.BoxGeometry(4.86, 2.44, 3.86), [esc, esc, esc, nada, esc, esc]), cd = W(37.0, 37.5); dentro.position.set(cd.x, 1.22, cd.z); dentro.receiveShadow = true; scene.add(dentro);
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.42), new THREE.MeshLambertMaterial({ color: '#2a2018' })), cf = W(37.0, 38.42);   // 1 m para dentro (atrás dele e da folha aberta): a bruma de fora não aparece pelo vão
  fundo.position.set(cf.x, 1.21, cf.z); fundo.receiveShadow = true; scene.add(fundo); }
// as paredes de toras fazem sombra (a luz da fogueira entra pelo vão da porta e não atravessa as paredes)
MAPA.C.G.traverse(m => { if (m.isMesh && /^walls_logs/.test(m.userData.tile || '')) m.castShadow = true; });
{ const b = new THREE.Box3().setFromObject(PORTA), c = b.getCenter(new THREE.Vector3()), v = W((VAO.x0 + VAO.x1) / 2, ZP0); PORTA.position.set(v.x - c.x, 0, v.z - c.z); }
scene.add(PORTA); apaga(PORTA, 0);
const ABERTA = -1.72;   // dobradiça no lado leste; ângulo negativo = folha para dentro
const porta = f => { let a = ABERTA;
  if (f >= FECHA0) { const u = clamp((f - FECHA0) / (FECHA1 - FECHA0)); a = ABERTA * (1 - u * u); if (f > FECHA1) a = .045 * Math.sin((f - FECHA1) * .9) * Math.exp(-(f - FECHA1) * .35); }   // bate e treme
  else a = ABERTA + .03 * Math.sin(f * .05);   // o vento mexe a porta aberta
  PORTA.userData.abrir(a); };

// v7 (Bruno: "a cabana, o balde e alguns detalhes parecem colados por cima, ignorando a iluminação"): sombra de contato (o escuro onde
// o objeto encosta no chão, que a luz da fogueira sozinha não faz) embaixo de cada objeto 3D do acampamento e em volta da base da cabana
const SOMBRA = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.78)'); gr.addColorStop(.45, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
const BASE_PAREDE = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); return new THREE.CanvasTexture(c); })();
const contato = (x, z, sx, sz, op, tex = SOMBRA, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: op, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, .014, z); m.renderOrder = 1; scene.add(m); return m; };
MAPA.C.G.children.filter(o => o.userData.item === 'modelo.bucket').forEach(o => o.removeFromParent());   // v8: o balde (vazio) da parede sai; o cheio fica ao lado do fogo
MAPA.C.G.children.forEach(o => { if (!o.visible || !/^(modelo|objeto|movel)\./.test(o.userData.item || '')) return; const b = new THREE.Box3().setFromObject(o); if (b.isEmpty() || b.max.y < .08) return;
  const c = b.getCenter(V()); if (Math.hypot(c.x - FOGO.x, c.z - FOGO.z) > 12) return; contato(c.x, c.z, (b.max.x - b.min.x) * 1.5 + .18, (b.max.z - b.min.z) * 1.5 + .18, .75); });
{ const L = (x0, z0, x1, z1, fora) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, len = Math.hypot(x1 - x0, z1 - z0);   // faixa escura rente à parede, sumindo para fora
    contato(cx + fora[0] * .22, cz + fora[1] * .22, len + .3, .45, .85, BASE_PAREDE, Math.atan2(fora[0], fora[1])); };
  const a = W(34.5, 35.5), b = W(39.5, 39.5); L(a.x, b.z, b.x, b.z, [0, 1]); L(a.x, a.z, b.x, a.z, [0, -1]); L(a.x, a.z, a.x, b.z, [-1, 0]); L(b.x, a.z, b.x, b.z, [1, 0]); }

// ---------- v8: o balde d'água (malha e textura do jogo: Bucket_Ground_Fluid = WorldItems/BucketFull + BucketFullWater_New) ----------
const BALDE = PZ.itemModel('bucketfull_water'); { const h = new THREE.Box3().setFromObject(BALDE).max.y; BALDE.scale.multiplyScalar(.30 / h); }   // v9: 30 cm de altura (o tamanho do jogo; o modelo vinha com 58 cm)
BALDE.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); apaga(BALDE, 0); scene.add(BALDE);
const BH = new THREE.Box3().setFromObject(BALDE).max.y;   // altura do balde (a boca)
const BSOMBRA = contato(0, 0, .5, .5, .7);
const GOTA = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, 'rgba(225,238,250,1)'); gr.addColorStop(.5, 'rgba(190,212,232,.6)'); gr.addColorStop(1, 'rgba(190,212,232,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })();

// ---------- mundo no quadro f ----------
// levantar (v6, Bruno: "desliza de leve e flutua"): o clipe do jogo tem a raiz andando para a frente, que o motor zera; aqui os pés
// ficam plantados onde ele vai ficar em pé (o corpo sobe sobre eles) e nenhum pé sai do chão. Peso sobe com o levantar.
const pes = () => { const a = S.pz.bones.Bip01_L_Foot.getWorldPosition(V()), b = S.pz.bones.Bip01_R_Foot.getWorldPosition(V()); return { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, y: Math.min(a.y, b.y) }; };
const F_PLANTA = 42;   // quadro do clipe (ao contrário) em que os pés encostam embaixo dele e o corpo começa a subir
const PE_PLANTA = (() => { const mede = c => { pose(S, { x: SENTA.x, z: SENTA.z, ry: RY_FOGO, clip: c }); PZ.apoiar(S, 0); const q = pes(); return { x: q.x - SENTA.x, z: q.z - SENTA.z }; };
  const a = mede(['s_sitground_in', F_PLANTA, false]), b = mede(clipS(ANDA - 1)); EMPE = { x: SENTA.x + a.x - b.x, z: SENTA.z + a.z - b.z };
  ESC_ANDA = Math.hypot(CLAREIRA.x - EMPE.x, CLAREIRA.z - EMPE.z) / LEN; return a; })();   // v7: medido no último quadro parado (antes: no 1º do parado; 2 cm de pulo ao começar a andar)
const planta = f => { if (f < UP + 70 - F_PLANTA - 4 || f >= ANDA) return;
  const k = sm((f - (UP + 70 - F_PLANTA - 4)) / 6), q = pes();
  S.g.position.x += (SENTA.x + PE_PLANTA.x - q.x) * k; S.g.position.z += (SENTA.z + PE_PLANTA.z - q.z) * k; S.g.position.y -= Math.max(0, q.y - .12) * k; PZ.sync(S); };

// v7 (Bruno, 00:11: "ainda desliza ao levantar"): no clipe do jogo (sentar ao contrário) as pernas descruzam ARRASTANDO os dois pés no chão
// ao mesmo tempo. Aqui cada pé dá um passo: um fica plantado enquanto o outro sobe e vai para o lugar (IK de perna coxa–canela–pé), depois o outro.
const PASSO_UP = (() => { const m = i => { pose(S, { x: SENTA.x, z: SENTA.z, ry: RY_FOGO, clip: ['s_sitground_in', Math.max(0, 70 - i), false] }); PZ.apoiar(S, 0);
    const B = S.pz.bones, l = B.Bip01_L_Foot.getWorldPosition(V()), r = B.Bip01_R_Foot.getWorldPosition(V()), mx = (l.x + r.x) / 2, mz = (l.z + r.z) / 2;
    return { L: V(l.x - mx, l.y, l.z - mz), R: V(r.x - mx, r.y, r.z - mz) }; };
  return { a: m(Q(13.4) - UP), b: m(Q(14.72) - UP), L: [Q(13.75), Q(14.18)], R: [Q(14.18), Q(14.62)] }; })();
// v8: o passo do s_walk2h (m por quadro do clipe), medido no pé de apoio; a mão que chega mais baixo no s_pickup (é nela que o balde fica,
// no chão, exatamente onde a mão encosta: pega sem pular); as mãos durante o arremesso (a água sai da boca do balde nesses quadros)
const PASSO_2H = (() => { const pz = []; for (let k = 0; k <= 20; k++) { pose(S, { x: 0, z: 0, ry: 0, clip: ['s_walk2h', k, true] }); PZ.apoiar(S, 0); const l = S.pz.bones.Bip01_L_Foot.getWorldPosition(V()), r = S.pz.bones.Bip01_R_Foot.getWorldPosition(V()); pz.push(l.y < r.y ? l.z : r.z); }
  let s = 0, n = 0; for (let k = 1; k < pz.length; k++) { const d = pz[k - 1] - pz[k]; if (d > 0 && d < .15) { s += d; n++; } } return n ? s / n : .05; })();
// v11: a PALMA (o meio da mão fechada, onde a alça passa): 80% do caminho do pulso ao dedo do meio (como no empunhar.js)
const palmaDe = l => { const B = S.pz.bones, h = B[`Bip01_${l}_Hand`].getWorldPosition(V()); return h.lerp(B[`Bip01_${l}_Finger1`].getWorldPosition(V()), .8); };
const PEGA_MAO = (() => { let b = null; for (let k = 10; k <= 40; k++) { pose(S, { x: PEGA.x, z: PEGA.z, ry: RY_F, clip: ['s_pickup', k, false] }); PZ.apoiar(S, 0);
    for (const l of ['R', 'L']) { const q = S.pz.bones[`Bip01_${l}_Hand`].getWorldPosition(V()); if (!b || q.y < b.p.y) b = { k, l, p: q, palma: palmaDe(l) }; } } return b; })();
// v11: o balde no chão gira para a alça deitada ficar do lado dele, embaixo da palma que desce (a malha do jogo tem a alça DEITADA na lateral)
const FG = PEGA_T + PEGA_MAO.k / VP, DG = (() => { const dx = PEGA.x - PEGA_MAO.palma.x, dz = PEGA.z - PEGA_MAO.palma.z, l = Math.hypot(dx, dz) || 1; return { x: dx / l, z: dz / l }; })();
const YG = Math.atan2(-DG.z, DG.x), BALDE_CHAO = { x: PEGA_MAO.palma.x - DG.x * .12, z: PEGA_MAO.palma.z - DG.z * .12 };
const MAOS = new Map(); const maos = f => { const k = Math.round(f); if (!MAOS.has(k)) { const p = posS(k); pose(S, { x: p.x, z: p.z, ry: ryS(k), clip: clipS(k) }); PZ.apoiar(S, 0);
    MAOS.set(k, { L: S.pz.bones.Bip01_L_Hand.getWorldPosition(V()), R: S.pz.bones.Bip01_R_Hand.getWorldPosition(V()), PL: palmaDe('L'), PR: palmaDe('R'), ry: ryS(k) }); } return MAOS.get(k); };
for (let k = Math.floor(FG) - 40; k <= CORRE + 6; k++) maos(k);   // tudo medido agora: durante o vídeo nada muda a pose dele fora do quadro
const _pq = new THREE.Quaternion(), _wq = new THREE.Quaternion(), _dq = new THREE.Quaternion(), _A = V(), _B = V(), _C = V(), _u = V(), _w = V(), _n = V(), EIXO_Y = V(0, 1, 0);
const giraMundo = (b, dq) => { b.parent.getWorldQuaternion(_pq); b.getWorldQuaternion(_wq); b.quaternion.copy(_pq.invert().multiply(dq).multiply(_wq)); b.updateMatrixWorld(true); };
const ikPe = (lado, T) => { const B = S.pz.bones, th = B[`Bip01_${lado}_Thigh`], ca = B[`Bip01_${lado}_Calf`], pe = B[`Bip01_${lado}_Foot`];
  th.getWorldPosition(_A); ca.getWorldPosition(_B); pe.getWorldPosition(_C);
  const a = _A.distanceTo(_B), b = _B.distanceTo(_C), c = clamp(_A.distanceTo(T), Math.abs(a - b) + .01, a + b - .004);
  _u.subVectors(_A, _B).normalize(); _w.subVectors(_C, _B).normalize(); _n.crossVectors(_u, _w); if (_n.lengthSq() < 1e-8) return; _n.normalize();
  const cur = Math.acos(clamp(_u.dot(_w), -1, 1)), want = Math.acos(clamp((a * a + b * b - c * c) / (2 * a * b), -1, 1));
  giraMundo(ca, _dq.setFromAxisAngle(_n, want - cur));   // joelho: dobra até a distância certa
  pe.getWorldPosition(_C); giraMundo(th, _dq.setFromUnitVectors(_u.subVectors(_C, _A).normalize(), _w.subVectors(T, _A).normalize())); };   // quadril: aponta o pé no alvo
const passoUp = (f, lado) => { const P = PASSO_UP, [t0, t1] = P[lado], s = sm((f - t0) / (t1 - t0)), a = P.a[lado], b = P.b[lado], fx = SENTA.x + PE_PLANTA.x, fz = SENTA.z + PE_PLANTA.z;
  return V(fx + lerp(a.x, b.x, s), lerp(a.y, b.y, s) + .1 * Math.sin(Math.PI * s), fz + lerp(a.z, b.z, s)); };
const ikLevanta = f => { const w = sm((f - Q(13.35)) / 5) * (1 - sm((f - Q(14.62)) / 6)); if (w <= 0) return;
  for (const lado of ['L', 'R']) { const atual = S.pz.bones[`Bip01_${lado}_Foot`].getWorldPosition(V()); ikPe(lado, atual.lerp(passoUp(f, lado), w)); } };
// v7: virar a cabeça (escutar, olhar para os lados) PELAS ROTAÇÕES dos ossos. O h.olhar do motor mexia só na matriz final, que o render
// recalcula a partir das rotações: no vídeo a cabeça nunca virava ("manequim"). Dividido entre peito, pescoço e cabeça, em volta do eixo vertical.
const GIRO_CAB = [['Bip01_Spine1', .2], ['Bip01_Neck', .35], ['Bip01_Head', .45]];
let FM = 0, AJUSTA = false;   // quadro do mundo (o motor chama posClip a cada sync); AJUSTA: só depois de medir o apoio e os pés (planta)
// v21 (Bruno 16/12: "personagem menos duro, ombros soltos, o corpo conversa por si só"): camada de corpo por cima do clipe do jogo, pela
// emoção de cada momento (tens, 0 = cansado e solto, 1 = travado de medo): ombros caídos → sobem e travam; peito respira devagar → curto e
// rápido; o tronco fecha para a frente no medo; balanço leve do peso. No susto sobe de uma vez; no alívio solta o ar e os ombros caem.
const TENS = [[0, 0], [9.4, 0], [10.4, .35], [13.8, .4], [14.6, .55], [20.6, .6], [21.6, .75], [26.4, .7], [27.4, .5], [29.8, .55], [31.2, .85],
  [31.95, .85], [32.1, 1.0], [33.0, .95], [33.25, .45], [33.9, .3], [34.3, .4], [35.0, .9], [36.5, 1.0], [43.0, 1.0], [44.0, .7]];
const tensao = f => { const s = f / 30; let i = 0; while (i < TENS.length - 2 && s >= TENS[i + 1][0]) i++; const [a0, b0] = TENS[i], [a1, b1] = TENS[i + 1]; return lerp(b0, b1, sm((s - a0) / (a1 - a0))); };
const FASE = [0]; for (let f = 1; f < 2400; f++) FASE.push(FASE[f - 1] + 2 * Math.PI * (.22 + .5 * tensao(f)) / 30);   // respiração: ritmo pela emoção, fase contínua
const _r = V(), _fw = V(), _d = V(), _ax = V(), _p0 = V(), _p1 = V();
const gm = (b, q) => { if (b) giraMundo(b, q); };   // osso que a malha não tem: pula
const corpoVivo = f => { const T = tensao(f), w = 1 - .65 * sm((f - VAI_BALDE + 10) / 20), x = clamp(f, 0, 2398), i = Math.floor(x), fa = lerp(FASE[i], FASE[i + 1], x - i);
  const br = Math.sin(fa), ry = ryS(f), B = S.pz.bones; _fw.set(Math.sin(ry), 0, Math.cos(ry)); _r.set(Math.cos(ry), 0, -Math.sin(ry));
  gm(B.Bip01_Spine, _dq.setFromAxisAngle(_fw, w * .022 * Math.sin(f * .019 + 1.3) * (1 - .5 * T)));   // o peso passa de uma perna para a outra
  gm(B.Bip01_Spine1, _dq.setFromAxisAngle(_r, w * ((.02 + .08 * T) - .018 * br * (1 + T))));   // fecha para a frente no medo; o peito abre na inspiração
  gm(B.Bip01_Neck, _dq.setFromAxisAngle(_r, w * (.05 * T - .012 * br)));
  for (const L of ['L', 'R']) { const c = B[`Bip01_${L}_Clavicle`], u = B[`Bip01_${L}_UpperArm`]; if (!c || !u) continue; c.getWorldPosition(_p0); u.getWorldPosition(_p1);
    _ax.crossVectors(_d.subVectors(_p1, _p0), EIXO_Y); if (_ax.lengthSq() < 1e-8) continue; _ax.normalize();
    giraMundo(c, _dq.setFromAxisAngle(_ax, w * (-.07 + .2 * T + .035 * br * (.5 + T) + (L === 'L' ? .012 : -.008)))); } };
S.posClip = () => { if (!AJUSTA) return; corpoVivo(FM); const g = olharS(FM); if (Math.abs(g) > 1e-4) GIRO_CAB.forEach(([n, k]) => giraMundo(S.pz.bones[n], _dq.setFromAxisAngle(EIXO_Y, g * k))); ikLevanta(FM); ikPassos(FM); ikBalde(FM); };
const _bq = new THREE.Quaternion(), _bx = new THREE.Quaternion(), EIXO_X = V(1, 0, 0);
// v9 (Bruno, 00:43–00:50): o balde tem um caminho só, medido no corpo dele, e as MÃOS vão até o balde. (1) pegar: a mão esquerda desce até a
// ALÇA do balde no chão e sobe com ele; (2) andar: pendurado pela alça, balançando com o passo (pêndulo).
// v10 (Bruno, 00:45–00:47: "muito bug e baixa qualidade de realidade"): (3) o arremesso refeito com o CORPO do jogo: a base é o s_dig (cavar:
// abaixa com as duas mãos na frente e os joelhos dobrados, e ergue jogando para a frente) — o peso do balde passa pelas pernas, como de verdade.
// A ALÇA fica sempre na mão esquerda do próprio clipe (braço do jogo, sem IK); a direita vai ao FUNDO do balde por IK e o vira em volta da alça
// até a boca apontar para o fogo. A água sai pela boca em massa (balística de verdade: 9,8 m/s², abre no ar em gotas) e espirra no fogo;
// vapor, faíscas e a fogueira morrendo conforme a água chega. (4) ele abaixa o balde vazio e o larga ao lado quando vira para correr.
// v11 (Bruno, 00:45–00:47: "a mão do personagem está atravessando totalmente o balde"). Três causas, medidas na malha e nos ossos:
//   1. a malha do balde do jogo tem a ALÇA DEITADA na lateral (o arco desce até 10 cm do chão); o balde era pendurado num ponto 3,5 cm acima
//      da boca onde não havia alça nenhuma: a mão ficava dentro da boca. Agora a alça é ARTICULADA (gira no pino de verdade): deitada no chão,
//      a mão a levanta, fica em pé enquanto ele carrega e acompanha o arremesso;
//   2. o balde ia no PULSO (osso da mão), não na palma: os dedos (8 cm) entravam no balde. Agora a alça passa pelo meio da mão fechada
//      (dedos do jogo fechados em volta, da pegada do s_attack2h) e o balde é medido a partir dali;
//   3. o eixo do giro do arremesso era perpendicular ao pino da alça (a alça teria de torcer). Agora o balde vira EM VOLTA do pino, como de
//      verdade, e a outra mão vai por fora: primeiro na lateral de baixo, depois embaixo do fundo; e, no pegar e no carregar, a mão livre nunca entra no balde.
const PIV = V(.025, .23, 0), LALCA = .163, DOBRADA = -2.525, EIXO_Z = V(0, 0, 1);   // pino da alça (eixo z do balde), raio do arco, ângulo deitada (medidos)
const topo = a => V(PIV.x - LALCA * Math.sin(a), PIV.y + LALCA * Math.cos(a), 0);   // o meio do arco da alça (onde a mão pega), no balde
const corpo = f => { const p = posS(Math.round(f)), r = ryS(Math.round(f)); return { o: V(p.x, 0, p.z), ry: r }; };
const esquerda = f => V(-1, 0, 0).applyAxisAngle(EIXO_Y, ryS(Math.round(f)));   // o lado esquerdo dele no mundo
const qBalde = (yaw, tilt) => new THREE.Quaternion().setFromAxisAngle(EIXO_Y, yaw).multiply(_bx.setFromAxisAngle(EIXO_Z, tilt));   // + = boca para -x do balde
const PG0 = FG - 10, PG1 = FG + 8, PG2 = FG + 20;   // a mão chega na alça deitada; levanta a alça (o balde ainda no chão); o balde sai do chão
const CHAO_P = V(BALDE_CHAO.x, 0, BALDE_CHAO.z), CHAO_Q = new THREE.Quaternion().setFromAxisAngle(EIXO_Y, YG);
const naAlca = (a, fora = 0) => topo(a).add(V(fora, fora * .4, 0)).applyQuaternion(CHAO_Q).add(CHAO_P);   // a alça do balde no chão, no ângulo a, no mundo; fora: a palma por fora (os dedos enganchados na alça, sem entrar na parede)
const ABRE = .2, ABRE_C = .07;   // a mão abre para fora ao levantar; e carrega um pouco afastada (o balde não bate na perna)
const palmaClip = f => maos(f).PL.clone();
// o ALVO da palma da mão que segura (a esquerda, do clipe), quadro a quadro; o balde pendura dele
const alvoL = f => { const n = palmaClip(f);
  if (f < PG0) return n;
  if (f < FG) return n.lerp(naAlca(DOBRADA, .055), sm((f - PG0) / (FG - PG0)));
  if (f < PG1) { const u = sm((f - FG) / (PG1 - FG)); return naAlca(DOBRADA * (1 - u), .055 * (1 - u)); }
  const fora = (ABRE * (1 - sm((f - ANDA2 + 1) / 10)) + ABRE_C * sm((f - ANDA2 + 6) / 10)) * sm((f - PG1) / 10) * (1 - sm((f - DIG0) / 8));
  n.addScaledVector(esquerda(f), fora); const u = sm((f - PG1) / (PG2 - PG1)), g = naAlca(0); n.lerpVectors(g, n, u); n.y = Math.max(n.y, topo(0).y); return n; };
// pendurado pela alça: o fundo atrasa no embalo da mão (pêndulo amortecido); a alça em pé; o balde gira do jeito do chão para o do corpo
const pendurado = f => { const h = alvoL(f), v = alvoL(f + 2).sub(alvoL(f - 2)).multiplyScalar(.25).setY(0), c = corpo(f), y = angulo(YG, c.ry, sm((f - PG1) / 14));
  const q = new THREE.Quaternion().setFromAxisAngle(EIXO_Y, y), ang = Math.min(.32, v.length() * 7); if (ang > 1e-3 && f > PG1) q.premultiply(_bq.setFromAxisAngle(V(0, 1, 0).cross(v).normalize().negate(), ang));
  return { p: h.clone().sub(topo(0).applyQuaternion(q)), q, a: 0 }; };
// o arremesso: quadro do s_dig (c) → giro do balde em volta do pino (+ = boca para o fogo). 40 = embaixo, 47–55 = ergue e vira (a água sai), 58 = no alto
const TILT = [[22, 0], [34, -.12], [41, -.22], [46, .3], [50, 1.05], [54, 1.85], [58, 2.2], [62, 1.85], [66, 1.35], [70, 1.2]];
const tiltDe = c => { let i = 0; while (i < TILT.length - 2 && c >= TILT[i + 1][0]) i++; const [c0, a0] = TILT[i], [c1, a1] = TILT[i + 1]; return lerp(a0, a1, sm((c - c0) / (c1 - c0))); };
// segura: a alça na palma esquerda do clipe; a alça fica quase em pé no mundo (a mão puxa por cima) e o balde gira em volta do pino
const segura = f => { const c = DIG(f), h = alvoL(f), t = tiltDe(c), yaw = angulo(ryS(Math.round(f)), Math.atan2(FOGO.x - h.x, FOGO.z - h.z) + Math.PI / 2, sm((c - 30) / 12)), q = qBalde(yaw, t), a = clamp(-t * .8, -2.3, 2.3);
  return { p: h.clone().sub(topo(a).applyQuaternion(q)), q, tilt: t, a }; };
const SOLTA = CORRE - 1, JA = DIG0 - 2;   // larga o balde vazio quando vira para correr; JA: a direita começa a ir ao balde
const baldeEm = f => { if (f < FG) return { p: CHAO_P.clone(), q: CHAO_Q.clone(), a: DOBRADA };
  if (f < PG1) return { p: CHAO_P.clone(), q: CHAO_Q.clone(), a: DOBRADA * (1 - sm((f - FG) / (PG1 - FG))) };
  if (f < DIG0) return pendurado(f); const s = segura(Math.min(f, SOLTA)); if (f < DIG0 + 6) { const h = pendurado(f), u = sm((f - DIG0) / 6); s.p.lerpVectors(h.p, s.p, u); s.q.slerpQuaternions(h.q, s.q, u); s.a = lerp(0, s.a, u); } return s; };
const BALDE_V = PZ.itemModel('bucket'); BALDE_V.scale.copy(BALDE.scale); BALDE_V.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); apaga(BALDE_V, 0); scene.add(BALDE_V);
// a alça articulada: os vértices do arco (entre o anel do fundo e o da boca) giram em volta do pino; as normais junto
const ALCAS = [BALDE, BALDE_V].map(B => { B.position.set(0, 0, 0); B.quaternion.identity(); B.updateMatrixWorld(true); const vs = [], attrs = new Set();
  B.traverse(m => { if (!m.isMesh) return; m.frustumCulled = false; m.geometry = m.geometry.clone(); const P = m.geometry.attributes.position, N = m.geometry.attributes.normal, inv = m.matrixWorld.clone().invert();
    const nm = new THREE.Matrix3().getNormalMatrix(m.matrixWorld), nmi = new THREE.Matrix3().getNormalMatrix(inv);
    for (let i = 0; i < P.count; i++) { const w = V().fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld);
      if (w.y > .02 && w.y < .262 && Math.abs(w.y - .06) > .006 && Math.abs(w.y - .25) > .006) { vs.push({ P, N, i, w, n: N ? V().fromBufferAttribute(N, i).applyMatrix3(nm).normalize() : null, inv, nmi }); attrs.add(P); if (N) attrs.add(N); } } });
  return { vs, attrs, a: DOBRADA }; });
const _rz = new THREE.Quaternion(), _va = V(), _vn = V();
const alcaEm = (k, a) => { const A = ALCAS[k]; if (Math.abs(A.a - a) < 1e-4) return; A.a = a; _rz.setFromAxisAngle(EIXO_Z, a - DOBRADA);
  A.vs.forEach(v => { _va.copy(v.w).sub(PIV).applyQuaternion(_rz).add(PIV).applyMatrix4(v.inv); v.P.setXYZ(v.i, _va.x, _va.y, _va.z);
    if (v.n) { _vn.copy(v.n).applyQuaternion(_rz).applyMatrix3(v.nmi).normalize(); v.N.setXYZ(v.i, _vn.x, _vn.y, _vn.z); } }); A.attrs.forEach(x => { x.needsUpdate = true; }); };
// solto: cai com a velocidade da mão, gira, bate, quica baixo e deita de lado (o meio do balde na altura do raio), rola um pouco; a alça cai
const QUEDA = (() => { const s0 = baldeEm(SOLTA - 2), s1 = baldeEm(SOLTA); return { p: s1.p, v: s1.p.clone().sub(s0.p).multiplyScalar(.5), q: s1.q, tilt: s1.tilt, a: s1.a }; })();
const balde = f => { let p, q, a;
  if (f < SOLTA) ({ p, q, a } = baldeEm(f));
  else { const t = f - SOLTA, g = 9.8 / 900, v = QUEDA.v, y0 = QUEDA.p.y, T1 = (v.y + Math.sqrt(v.y * v.y + 2 * g * y0)) / g;
    const tc = Math.min(t, T1), arr = Math.min(t, T1) + Math.min(Math.max(0, t - T1), 10) * .35; p = QUEDA.p.clone().add(V(v.x, 0, v.z).multiplyScalar(arr)); p.y = Math.max(0, y0 + v.y * tc - .5 * g * tc * tc);
    const tq = t - T1; if (tq > 0 && tq < 6) p.y += .035 * Math.sin(Math.PI * tq / 6);
    const deita = sm((t - T1 * .6) / 8), ry = new THREE.Euler().setFromQuaternion(QUEDA.q, 'YXZ').y + .5 * sm(t / (T1 + 10));
    q = qBalde(ry, lerp(QUEDA.tilt, Math.PI / 2, deita)); p.y += .135 * deita * (tq > 0 ? 1 : 0); a = lerp(QUEDA.a, 1.45, sm(t / 7)); }
  const cheio = f < VAZIO; BALDE.visible = cheio; BALDE_V.visible = !cheio; const B = cheio ? BALDE : BALDE_V; alcaEm(cheio ? 0 : 1, a);
  B.position.copy(p); B.quaternion.copy(q); BSOMBRA.position.set(p.x, .014, p.z); BSOMBRA.material.opacity = .7 * (1 - sm(p.y / .5)); };
// IK de braço (ombro–cotovelo–mão), igual ao da perna
const ikMembro = (n0, n1, n2, T) => { const B = S.pz.bones, th = B[n0], ca = B[n1], pe = B[n2];
  th.getWorldPosition(_A); ca.getWorldPosition(_B); pe.getWorldPosition(_C);
  const a = _A.distanceTo(_B), b = _B.distanceTo(_C), c = clamp(_A.distanceTo(T), Math.abs(a - b) + .01, a + b - .004);
  _u.subVectors(_A, _B).normalize(); _w.subVectors(_C, _B).normalize(); _n.crossVectors(_u, _w); if (_n.lengthSq() < 1e-8) return; _n.normalize();
  const cur = Math.acos(clamp(_u.dot(_w), -1, 1)), want = Math.acos(clamp((a * a + b * b - c * c) / (2 * a * b), -1, 1));
  giraMundo(ca, _dq.setFromAxisAngle(_n, want - cur)); pe.getWorldPosition(_C); giraMundo(th, _dq.setFromUnitVectors(_u.subVectors(_C, _A).normalize(), _w.subVectors(T, _A).normalize())); };
// v11: a PALMA vai ao alvo (o pulso fica onde a mão fechada precisa: duas passadas, a mão gira com o braço)
const ikPalma = (lado, T, w) => { if (w <= 0) return; for (let it = 0; it < 2; it++) { const h = S.pz.bones[`Bip01_${lado}_Hand`].getWorldPosition(V()), o = palmaDe(lado).sub(h);
    ikMembro(`Bip01_${lado}_UpperArm`, `Bip01_${lado}_Forearm`, `Bip01_${lado}_Hand`, h.clone().lerp(T.clone().sub(o), w)); } };
// dedos fechados em volta de um cabo (a pegada do s_attack2h do jogo, quadro 25: as duas mãos no cabo), medidos uma vez
const DEDOS = (() => { pose(S, { x: 0, z: 0, ry: 0, clip: ['s_attack2h', 25, false] }); const r = {};
  for (const l of ['L', 'R']) r[l] = Object.keys(S.pz.bones).filter(n => n.startsWith(`Bip01_${l}_Finger`)).map(n => [S.pz.bones[n], S.pz.bones[n].quaternion.clone()]); return r; })();
const fecha = (l, w) => { if (w <= 0) return; DEDOS[l].forEach(([b, q]) => b.quaternion.slerp(q, w)); S.pz.bones[`Bip01_${l}_Hand`].updateMatrixWorld(true); };
// a mão livre nunca entra no balde: pulso e palma medidos no balde; dentro do cilindro (raio 18,5 cm, do fundo à alça) → empurrada para fora
const _iq = new THREE.Quaternion();
const parede = y => .10 + .038 * clamp(y / .30);   // o raio do balde na altura y (fundo 10 cm, boca 13,8 cm)
const foraDoBalde = (lado, b, rente = false) => { _iq.copy(b.q).invert(); let pior = null; const B = S.pz.bones;   // rente: só a parede (a mão que pega a alça); senão uma folga larga
  for (const P of [B[`Bip01_${lado}_Hand`].getWorldPosition(V()), palmaDe(lado), B[`Bip01_${lado}_Finger0`].getWorldPosition(V()), B[`Bip01_${lado}_Finger1`].getWorldPosition(V())]) {
    const l = P.clone().sub(b.p).applyQuaternion(_iq), r = Math.hypot(l.x, l.z), R = rente ? parede(l.y) + .018 : .185;
    if (l.y > -.04 && l.y < (rente ? .3 : .44) && r < R) { const d = r < .01 ? V(R + .015, 0, 0) : V(l.x, 0, l.z).multiplyScalar((R + .015 - r) / r); if (!pior || d.length() > pior.length()) pior = d; } }
  if (!pior) return; const h = S.pz.bones[`Bip01_${lado}_Hand`].getWorldPosition(V()); ikMembro(`Bip01_${lado}_UpperArm`, `Bip01_${lado}_Forearm`, `Bip01_${lado}_Hand`, h.add(pior.applyQuaternion(b.q))); };
// pegar: a palma vai à alça deitada, levanta a alça e sobe com o balde; andar: o balde pendura da palma; arremesso: a alça na palma do clipe,
// a direita na lateral de baixo e depois embaixo do fundo (por fora)
const ikBalde = f => { if (f < PG0 - 24 || f > SOLTA + 6) return;
  const b = baldeEm(Math.min(f, SOLTA - 1)); 
  const wL = f < SOLTA ? sm((f - PG0 + 2) / 6) : 1 - sm((f - SOLTA) / 5); if (wL > 0) ikPalma('L', alvoL(Math.min(f, SOLTA)), wL); fecha('L', sm((f - FG + 4) / 5) * (f < SOLTA ? 1 : 1 - sm((f - SOLTA) / 4))); if (f < PG1) foraDoBalde('L', b, true);
  if (f < JA) { foraDoBalde('R', b); return; }
  const lado = V(.15, .07, 0).applyQuaternion(b.q).add(b.p), fundo = V(.05, -.03, 0).applyQuaternion(b.q).add(b.p), wR = sm((f - JA) / 7) * (1 - sm((DIG(f) - 60) / 4));
  if (wR > 0) { ikPalma('R', lado.lerp(fundo, sm((f - DIG0 - 4) / 8)), wR); fecha('R', .7 * wR); } foraDoBalde('R', b); };   // primeiro no lado do balde, depois embaixo do fundo
// ---------- a água: massa que sai pela boca, cada gota balística até um ponto do fogo; espirra ao bater ----------
const boca = f => { const b = baldeEm(f); return b.p.clone().add(V(-.11, BH * .96, 0).applyQuaternion(b.q)); };   // a borda da frente da boca (por onde a água escorre)
const cDe = c => { let f = DIG0; while (DIG(f) < c && f < CORRE) f += .25; return f; };   // quadro em que o s_dig chega ao quadro c
const AGUA0 = cDe(49), AGUA1 = cDe(56.5), VAZIO = Math.ceil(cDe(57.5));
const NA = 520, G9 = 9.8 / 900, AG = [];
for (let i = 0; i < NA; i++) { const u = i / NA, te = AGUA0 + (AGUA1 - AGUA0) * Math.pow(u, .8) + (RH(i + 600) - .5) * .6, b = baldeEm(te), p0 = boca(te);
  const a = RH(i + 610) * 6.283, rr = .12 * Math.sqrt(RH(i + 620)); p0.add(V(Math.cos(a) * rr * .4, 0, Math.sin(a) * rr).applyQuaternion(b.q));   // na boca (elipse virada)
  const ra = RH(i + 630) * 6.283, rd = .42 * Math.pow(RH(i + 640), .7) * (.55 + .45 * u), alvo = V(FOGO.x + Math.cos(ra) * rd, .06 + RH(i + 650) * .05, FOGO.z + Math.sin(ra) * rd);
  const T = Math.max(7, Math.hypot(alvo.x - p0.x, alvo.z - p0.z) / (.068 + RH(i + 660) * .014)), v0 = alvo.clone().sub(p0).multiplyScalar(1 / T); v0.y += .5 * G9 * T;
  const r = (.0045 + RH(i + 670) * .006) * (1.35 - .55 * u), sp = RH(i + 680) < .55;   // as primeiras saem grossas (o miolo da massa), depois finas
  AG.push({ te, p0, v0, T, r, sp, vs: V((RH(i + 690) - .5) * .05, .012 + RH(i + 700) * .035, (RH(i + 710) - .5) * .05), ls: 6 + RH(i + 720) * 7 }); }
const TH = Math.min(...AG.map(g => g.te + g.T)), TH1 = Math.max(...AG.map(g => g.te + g.T));   // a primeira e a última água no fogo
const AGUA = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshPhongMaterial({ color: '#6f8598', specular: '#ffcf9a', shininess: 90, transparent: true, opacity: .42, depthWrite: false }), NA);
AGUA.frustumCulled = false; AGUA.castShadow = false; scene.add(AGUA);
const _m4 = new THREE.Matrix4(), _q4 = new THREE.Quaternion(), _s4 = V(1, 1, 1), _p4 = V(), _v4 = V(), _Y = V(0, 1, 0);
const agua = f => { let n = 0;
  AG.forEach(g => { const a = f - g.te; if (a < 0) return; let esc = 0;
    if (a <= g.T) { _p4.copy(g.p0).addScaledVector(g.v0, a); _p4.y -= .5 * G9 * a * a; _v4.copy(g.v0); _v4.y -= G9 * a; esc = 1; }
    else if (g.sp && a - g.T < g.ls) { const b = a - g.T; _p4.copy(g.p0).addScaledVector(g.v0, g.T); _p4.y -= .5 * G9 * g.T * g.T; _p4.addScaledVector(g.vs, b); _p4.y += -.5 * G9 * b * b + 0; _p4.y = Math.max(.03, _p4.y);
      _v4.copy(g.vs); _v4.y -= G9 * b; esc = .55 * (1 - b / g.ls); }
    if (esc <= 0) return; const sp = _v4.length(), lo = 1 + Math.min(2.4, sp * 40) * (a <= g.T ? 1 : .4);   // esticada no sentido da velocidade (gota caindo)
    _q4.setFromUnitVectors(_Y, _v4.normalize()); _s4.set(g.r * esc * (1 + .25 * Math.min(1, a / 6)), g.r * esc * lo, g.r * esc); _m4.compose(_p4, _q4, _s4); AGUA.setMatrixAt(n++, _m4); });
  AGUA.count = n; AGUA.instanceMatrix.needsUpdate = true; AGUA.visible = n > 0; };
// a fogueira morre conforme a água chega (do primeiro ao último jato), a brasa fica
const vivo = f => 1 - sm((f - TH) / (TH1 - TH + 8));
// faíscas e cinza que a água levanta (laranja, aditivas, poucas)
const FAISCAS = []; for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GOTA, color: '#ff9a3c', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sp.visible = false; scene.add(sp);
  FAISCAS.push({ sp, t0: TH + RH(i + 900) * (TH1 - TH + 4), v: V((RH(i + 910) - .5) * .05, .03 + RH(i + 920) * .05, (RH(i + 930) - .5) * .05), life: 12 + RH(i + 940) * 16, s: .018 + RH(i + 950) * .02 }); }
const faiscas = f => FAISCAS.forEach(k => { const a = f - k.t0; k.sp.visible = a >= 0 && a < k.life; if (!k.sp.visible) return;
  k.sp.position.set(FOGO.x + k.v.x * a, .12 + k.v.y * a - .5 * G9 * .25 * a * a, FOGO.z + k.v.z * a); k.sp.scale.setScalar(k.s * (1 - a / k.life * .5)); k.sp.material.opacity = (1 - a / k.life) * .9; });
const FUMACA = scene.children.filter(m => m.isSprite && m.material.map && m.material.color.getHexString() === '9a958c');   // as nuvens do puff (engine)
// o vapor: um rolo que sobe rápido na hora (claro embaixo, da brasa) e depois a fumaça fina da brasa molhada
const vapor = f => { const a = f - TH; if (a < 0) return;
  puff(FOGO.x, .18, FOGO.z, a, { n: 14, seed: 77, life: 80, spread: .32, rise: 2.4, size: .26, color: '#6f6a64', op: .34 });
  puff(FOGO.x, .15, FOGO.z, a - 5, { n: 8, seed: 78, life: 90, spread: .28, rise: 2.0, size: .2, color: '#5a5550', op: .28 });
  for (let j = 0; j < 2; j++) { const b = a - 50 - j * 40; if (b >= 0) puff(FOGO.x, .15, FOGO.z, b % 80, { n: 4, seed: 90 + j * 7 + Math.floor(b / 80) * 13, life: 80, spread: .2, rise: 1.6, size: .13, color: '#4c4a46', op: .24 }); } };
// v8 (Bruno: "transições fluidas, sem teleportar/deslizar"): nos giros (agachado sob o helicóptero, a tensão, a virada para a trilha, a virada
// para o balde) e no pegar o balde, os pés ficam PLANTADOS no chão; quando o corpo se afasta 5,5 cm do lugar que o clipe quer para um pé, esse pé
// dá um passo (0,3 s, sobe 8 cm) até onde o clipe o quer; o outro fica. O clipe de baixo é o parado (idle, agachado, com medo), sem andar no lugar.
const PASSOS = [[VOLTA, LEVANTA2 + 22], [TENSO0, VIRA_FIM + 14], [VAI_BALDE - 8, CORRE - 2]], PLANO_PES = new Map();
{ const E = .055, D = 9;
  for (const [fa, fb] of PASSOS) { const ideal = [];
    for (let f = fa; f <= fb + D; f++) { const p = posS(f); pose(S, { x: p.x, z: p.z, ry: ryS(f), clip: clipS(f) }); PZ.apoiar(S, 0); ideal.push({ L: S.pz.bones.Bip01_L_Foot.getWorldPosition(V()), R: S.pz.bones.Bip01_R_Foot.getWorldPosition(V()) }); }
    const pl = { L: ideal[0].L.clone(), R: ideal[0].R.clone() }; let passo = null, ultimo = null; const n = fb - fa;
    for (let i = 0; i <= n; i++) { const id = ideal[i];
      if (passo && i >= passo.i1) { pl[passo.lado] = passo.b.clone(); ultimo = passo.lado; passo = null; }
      if (!passo) { const eL = Math.hypot(id.L.x - pl.L.x, id.L.z - pl.L.z), eR = Math.hypot(id.R.x - pl.R.x, id.R.z - pl.R.z);
        let lado = Math.max(eL, eR) > E ? (eL > eR ? 'L' : 'R') : null; if (lado && lado === ultimo && Math.min(eL, eR) > E * .6) lado = lado === 'L' ? 'R' : 'L';
        if (lado) passo = { lado, i0: i, i1: i + D, a: pl[lado].clone(), b: ideal[Math.min(i + D, ideal.length - 1)][lado].clone() }; }
      const pos = { L: V(pl.L.x, id.L.y, pl.L.z), R: V(pl.R.x, id.R.y, pl.R.z) };
      if (passo) { const u = sm((i - passo.i0) / D), q = pos[passo.lado]; q.x = lerp(passo.a.x, passo.b.x, u); q.z = lerp(passo.a.z, passo.b.z, u); q.y += .08 * Math.sin(Math.PI * u); }
      PLANO_PES.set(fa + i, { L: pos.L, R: pos.R, w: sm(i / 6) * (1 - sm((i - n + 6) / 6)) }); } } }
const ikPassos = f => { const k = Math.round(f), q = PLANO_PES.get(k); if (!q || q.w <= 0) return; for (const lado of ['L', 'R']) { const atual = S.pz.bones[`Bip01_${lado}_Foot`].getWorldPosition(V()); ikPe(lado, atual.lerp(q[lado], q.w)); } };
const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); S.pz.bones.Bip01_Head.children.forEach(m => { if (m.isMesh) m.visible = !v; }); PZ.sync(S); };   // v5: o chapéu (preso no osso da cabeça) entrava no quadro da 1ª pessoa
// v10: as pedras e a lenha rente ao fogo estouravam em branco (a 30 cm da luz): material mais escuro só nelas (uma vez, com a cena montada)
let ESCURO = false; const escurece = () => { if (ESCURO) return; ESCURO = true; const _b = new THREE.Box3(), _c = V(0, 0, 0), fora = [S.g, BALDE, BALDE_V];
  scene.traverse(m => { if (!m.isMesh || !m.material?.color || m.material.type !== 'MeshLambertMaterial') return; for (let o = m; o; o = o.parent) if (fora.includes(o)) return;
    _b.setFromObject(m); if (_b.isEmpty()) return; _b.getCenter(_c); if (_b.max.y < .34 && Math.hypot(_c.x - FOGO.x, _c.z - FOGO.z) < .78) { m.material = m.material.clone(); m.material.color.multiplyScalar(.4); } }); };
// v16 (revisão pelo doc 16, regra 1.3 "personagem integrado"; 00:07, 00:10, 00:44, 00:46): a menos de 1 m da fogueira o colete laranja e a
// roupa estouravam (pareciam acesos). A cor dele escurece até 30% quanto mais perto do fogo vivo; longe dele ou com o fogo apagado, igual
const S_MATS = []; S.g.traverse(m => { if (m.isMesh && m.material) [].concat(m.material).forEach(mt => { if (mt.color && !S_MATS.includes(mt)) { mt.userData.c0 = mt.color.clone(); S_MATS.push(mt); } }); });
const pertoDoFogo = f => { const d = Math.hypot(S.g.position.x - FOGO.x, S.g.position.z - FOGO.z), k = 1 - .45 * (1 - sm((d - .9) / 1.8)) * vivo(f);   // v17: até 45% (com 30% o colete e as mãos ainda estouravam aos 00:05)
  S_MATS.forEach(mt => mt.color.copy(mt.userData.c0).multiplyScalar(k)); };
// v20 (Bruno 15/12: "imersão, tensão, susto, alívio e mais medo"): o susto falso. O mato de trás (R2) explode e é um CERVO (animal.deer do
// catálogo, malha e clipe deer_run do jogo) fugindo pela clareira, a 2 m dele, para o outro lado da mata: alívio curto. Ele fugia de alguma coisa
// (o galho que estala perto da trilha logo depois é o 1º zumbi). Tempos no mundo (s): sai às 31,95 e some na mata às ~33,6.
// v21 (Bruno 16/12: "muitos takes teleportando"): o mundo é contínuo nos cortes. Plano i mostra o trecho w(i)→w(i+1) no tempo do plano
// (velocidade VEL[i], 0,86–1,15); só o plano com "elipse" começa num tempo novo. O pivô fica em t + 0,2 s (onde o corte cai).
const PLW = window.PLANO.planos, VEL = PLW.map((p, i) => { const n = PLW[i + 1]; return n && !n.elipse ? (n.w - p.w) / (n.t - p.t) : 1; });
const mundoDe = (i, fv) => Q(PLW[i].w + .2) + (fv - Q(PLW[i].t + .2)) * VEL[i];   // quadro do vídeo → quadro do mundo
const fimMundo = i => i + 1 < PLW.length ? mundoDe(i, Q(PLW[i + 1].t + .2)) : 1e9;
// a janela do 1º zumbi saindo da neblina (trilha aberta, neblina medida nele, silhueta) vai até o fim do plano por cima do ombro: nada muda no meio do plano
const ZFIM = (() => { const i = PLW.findIndex(p => p.camera === 'ombro'); return i < 0 ? Q(38.2) : fimMundo(i); })();
const CERVO_T0 = Q(31.95), CERVO_V = 7.6 / 30;   // m por quadro (corrida de cervo, ~27 km/h)
const CERVO = PZ.animalPZ('A_deer', 1.94 * .65); scene.add(CERVO); CERVO.visible = false;
CERVO.traverse(m => { if (m.isMesh) { m.castShadow = true; if (m.material) { m.material = m.material.clone(); m.material.emissive?.set('#000000'); } } });
// o cervo cruza o primeiro plano da câmera do susto (marco 'clareira'): a 2 m da lente, entre ela e ele, saindo do lado do mato de trás (R2)
const CERVO_P = (window.PLANO.planos.find(p => p.marco === 'clareira' && p.angulo != null) || { angulo: R2 }), CERVO_U = { x: Math.sin(CERVO_P.angulo), z: Math.cos(CERVO_P.angulo) };
const CERVO_D = Math.max(1.6, (Array.isArray(CERVO_P.dist) ? CERVO_P.dist[0] : CERVO_P.dist || 4) - 2.0), CERVO_N0 = { x: -CERVO_U.z, z: CERVO_U.x };
const CERVO_S = Math.sign(CERVO_N0.x * Math.sin(R2) + CERVO_N0.z * Math.cos(R2)) || 1, CERVO_N = { x: CERVO_N0.x * CERVO_S, z: CERVO_N0.z * CERVO_S };
const CERVO_A = { x: CLAREIRA.x + CERVO_U.x * CERVO_D + CERVO_N.x * 6.5, z: CLAREIRA.z + CERVO_U.z * CERVO_D + CERVO_N.z * 6.5 };
const CERVO_B = { x: CLAREIRA.x + CERVO_U.x * (CERVO_D + 1.2) - CERVO_N.x * 8, z: CLAREIRA.z + CERVO_U.z * (CERVO_D + 1.2) - CERVO_N.z * 8 };
const CERVO_L = Math.hypot(CERVO_B.x - CERVO_A.x, CERVO_B.z - CERVO_A.z), CERVO_RY = Math.atan2(CERVO_B.x - CERVO_A.x, CERVO_B.z - CERVO_A.z);
const CERVO_FIM = CERVO_T0 + CERVO_L / CERVO_V;
const cervo = f => { const d = (f - CERVO_T0) * CERVO_V; CERVO.visible = f >= CERVO_T0 - 1 && f <= CERVO_FIM + 2; if (!CERVO.visible) return;
  const u = Math.max(0, d) / CERVO_L;
  CERVO.position.set(CERVO_A.x + (CERVO_B.x - CERVO_A.x) * u, 0, CERVO_A.z + (CERVO_B.z - CERVO_A.z) * u); CERVO.rotation.y = CERVO_RY + Math.PI; PZ.animalClip(CERVO, 'deer_run', Math.max(0, f - CERVO_T0) * 1.15 + 3, true); };
const mundo = f => { FM = f; AJUSTA = false; escurece(); const K = vivo(f); luz(f, K); MAPA.atualizar(f); porta(f); fire(FOGO.x, FOGO.z, f, { k: 1.1 * K }); FIRE.children.forEach(m => { if (m.isSprite) m.visible = false; }); chamas(f, K);
  const p = posS(f); pose(S, { x: p.x, z: p.z, ry: ryS(f), clip: clipS(f) }); S.olhar = 0; S.g.visible = true; pertoDoFogo(f);
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; PZ.apoiar(S, 0); semCabeca(false); planta(f); AJUSTA = true; PZ.sync(S); balde(f); agua(f); faiscas(f); vapor(f); cervo(f);
  ZS.forEach((z, k) => { const q = naZ(k, f), pz = k < VIG.length ? q.d : q.d + k * 3;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: q.anda ? [ZCLIP[k % 3], pz / ZPASSO[k % 3] + k * 7, true] : ['z_idle', f * .6 + k * 5, true] }); PZ.apoiar(z, 0); z.g.visible = k === 0 ? f >= VIG[0].t0 : f >= APARECE && !q.fora; });   // v7: o 1º já anda no fundo da mata (longe, no escuro) enquanto o mato mexe
  { const k = sm((f - Q(36.0)) / 12) * (f < ZFIM ? 1 : 0); ZS[0].g.traverse(m => { if (m.isMesh && m.material) { const mt = m.material; if (!mt.userData.cor0) mt.userData.cor0 = mt.color.clone(); mt.color.copy(mt.userData.cor0).multiplyScalar(1 - .86 * k); } }); }   // v6: no plano por cima do ombro dele o 1º zumbi é só a silhueta escura contra a neblina
  sun.position.set(CC.x - 10, 30, CC.z - 14); sun.target.position.set(CC.x, 0, CC.z); sun.target.updateMatrixWorld();
  return p; };

// ---------- câmera ----------
// v21 (câmera mais suave): mão = respiração do operador (ondas lentas que não se repetem), não um seno só
const onda = (f, s) => .62 * Math.sin(f * .047 + s) + .28 * Math.sin(f * .113 + s * 2.3) + .1 * Math.sin(f * .29 + s * 4.1);
const mao = (f, a) => V(onda(f, 0) * a, onda(f, 1.7) * a * .7, onda(f, 3.1) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * .83) + .5 * Math.sin(f * 1.91 + 2), Math.sin(f * 1.07 + 1) + .5 * Math.sin(f * 2.3), Math.sin(f * .71 + 4) + .5 * Math.sin(f * 1.63 + 3)).multiplyScalar(TREME * .7) : V(0, 0, 0);
// sprite do jogo (árvore, moita, capim) colado na câmera ou entre ela e o alvo vira cartão: some o plano todo (medido antes, como no Perdido)
const PLACAS = []; MAPA.C.G.updateMatrixWorld(true); MAPA.C.G.traverse(m => { if (m.isMesh && m.userData.base && m.userData.tile) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
  PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone()), (bb.max.x - bb.min.x) / 2 * Math.abs(m.scale.x), bb.max.y * Math.abs(m.scale.y), true]); } });
MAPA.C.G.children.forEach(o => { if (o.userData.telhado || /^(floors|blends|walls)/.test(o.userData.tile || '') || PLACAS.some(([m]) => m === o) || o === BANCO || o.userData.item === 'modelo.map') return;   /* v7: o banco e o mapa em cima dele são o assunto do plano: nunca saem */ const b = new THREE.Box3().setFromObject(o); if (b.isEmpty() || b.max.y < .25) return;
  const c = b.getCenter(new THREE.Vector3()); PLACAS.push([o, c, Math.min(.6, Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2), b.max.y, false]); });
PLACAS.forEach(([m]) => { const t = m.material?.map; if (t && t.magFilter !== THREE.LinearFilter) { t.magFilter = THREE.LinearFilter; t.needsUpdate = true; } });   // sprite ampliado: suave, sem mosaico
let MEDIR = null, OCULTAS = null; const OCULTAS_PLANO = {};
// final (Bruno: "ao subir a câmera o espectador verá a quantidade absurda de zumbis"): a árvore que fica na frente de um zumbi vira
// translúcida (o desenho continua lá, a mata não abre buraco) e a horda aparece através dela
const FANTASMA = new Map(), fantasma = mt => { let g = FANTASMA.get(mt); if (!g) { g = mt.clone(); g.transparent = true; g.opacity = .3; g.alphaTest = .08; g.depthWrite = false; FANTASMA.set(mt, g); } return g; };
PLACAS.forEach(p => { p[0].userData.mat0 = p[0].material; });
const ZP = [], VE_HORDA = QT(42.6) + Q(DT2);
const tapa = (b, o, a, meia) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (t < 0 || t > .97) return false; return Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) < meia * .85 + .35; };
const ELE = new THREE.Vector3();
const tapa3 = (b, o, a, meia, H) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (t < 0 || t > .985 || Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) > meia + 1.1) return false; return o.y + (a.y - o.y) * t < H * 1.15; };
// do alto (helicóptero, abertura, final) a árvore do jogo é um desenho feito para ser visto de ~30° de cima: ela vira de FRENTE para a
// câmera (gira em pé e deita para trás o ângulo da câmera), e o desenho aparece inteiro, como no jogo — sem o risco fino nem a placa torta
// v7 tensão: as moitas da borda que mexem — uma em cada lado de onde vem o barulho (perto da trilha é o 1º zumbi passando por dentro do mato)
const MOITAS = new Map(); [[R1, MEXE1, 1], [R2, MEXE2, 1], [R2 + .45, MEXE2 + 10, .6], [RY_MATA + .35, MEXE3, .75]].forEach(([a, t0, amp], j) => {
  const alvo = { x: CLAREIRA.x + Math.sin(a) * 5.6, z: CLAREIRA.z + Math.cos(a) * 5.6 }; let best = -1, bd = 2.6;
  PLACAS.forEach(([m, b, meia, H, giram], i) => { if (!giram || H > 3 || H < .5 || MOITAS.has(i)) return; const d = Math.hypot(b.x - alvo.x, b.z - alvo.z); if (d < bd) { bd = d; best = i; } });
  if (best >= 0) MOITAS.set(best, { t0, amp, j }); });
// v8: a trilha do 1º zumbi fica aberta na vista dele (o mato da borda que tapava a linha entre os olhos dele e o zumbi sai do plano dos olhos)
const TRILHA_LIVRE = new Set(); { const olho = V(CLAREIRA.x, 1.6, CLAREIRA.z); for (let t = 35.4; t <= 38.2; t += .2) { const z = naZ(0, Q(t)), zp = V(z.x, 1.2, z.z);
  PLACAS.forEach(([m, b, meia, H, giram], i) => { if (giram && tapa(b, olho, zp, meia)) TRILHA_LIVRE.add(i); }); } }
const mexe = (i, f) => { const q = MOITAS.get(i); if (!q) return [0, 0]; const e = sm((f - q.t0) / 4) * (1 - sm((f - q.t0 - 20) / 16)); if (e <= 0) return [0, 0];
  return [q.amp * e * (.05 * Math.sin(f * 1.3 + q.j)), q.amp * e * (.13 * Math.sin(f * 1.9 + q.j * 2) + .06 * Math.sin(f * 3.7 + q.j))]; };
const inclina = o => { const k = sm((o.y - 5) / 9); PLACAS.forEach(([m, b, , H, giram], i) => { if (!giram) return; const ry = Math.atan2(o.x - b.x, o.z - b.z), mx = mexe(i, FQ);
  const vento = (H > 2 ? .012 : .03) * Math.sin(FQ * (.045 + (b.x * 7.3 % 1) * .03) + b.x * .9 + b.z * .6);   // a mata viva: copa e moita balançam no vento, cada uma no seu ritmo
  m.rotation.set(-Math.atan2(o.y - b.y, Math.hypot(o.x - b.x, o.z - b.z)) * k + mx[0], ry, vento + mx[1], 'YXZ'); }); };
const ocultasDo = (i, fn, f0, len, c, v = 1) => { if (OCULTAS_PLANO[i]) return OCULTAS_PLANO[i]; MEDIR = [];
  for (let l = 0; l <= len; l += 4) fn(l, f0 + l * v, len, c); fn(len, f0 + len * v, len, c); const pts = MEDIR; MEDIR = null; const set = new Set();
  PLACAS.forEach(([m, b, meia], k) => { if (pts.some(([o, al]) => o.y <= 6 && (tapa(b, o, al, meia) || Math.hypot(b.x - o.x, b.z - o.z) < 2.2 + meia))) set.add(k); });
  return (OCULTAS_PLANO[i] = set); };
// v11 (Bruno, 00:36–00:37: "corte seco, muito ruim; mantenha a fluidez nas transições"): plano com "funde": N no plano = os N primeiros
// quadros SAEM da câmera do plano anterior (medida no mesmo quadro do mundo) e chegam na dele: dos olhos dele a câmera recua pela cabeça e
// para por cima do ombro, sem corte. A cabeça dele volta a aparecer quando a câmera sai dela.
let CAPTURA = null, FUNDE = null;
const olhar = (olho, alvo, f, fov = 50, a = 0) => { let o = olho.clone().add(mao(f, a)).add(tremor(f));
  if (CAPTURA) { CAPTURA.o = o; CAPTURA.alvo = alvo.clone(); CAPTURA.fov = fov; return; }
  if (FUNDE) { const s = FUNDE.s, d0 = FUNDE.alvo.clone().sub(FUNDE.o).normalize(), d1 = alvo.clone().sub(o).normalize(), L = lerp(FUNDE.alvo.distanceTo(FUNDE.o), alvo.distanceTo(o), s);
    const ida = o.clone().sub(FUNDE.o), lat = V(-d0.z, 0, d0.x).normalize(); if (ida.dot(lat) < 0) lat.negate();   // em arco: sobe e sai pelo lado do ombro (em linha reta atravessava o corpo dele)
    const arco = Math.sin(Math.PI * Math.min(1, s * 1.15)); o = FUNDE.o.clone().lerp(o, s).addScaledVector(V(0, 1, 0), .55 * arco).addScaledVector(lat, .35 * arco);
    alvo = o.clone().addScaledVector(d0.lerp(d1, s).normalize(), L); fov = lerp(FUNDE.fov, fov, s); semCabeca(o.distanceTo(cabeca()) < .12); }
  if (MEDIR) { MEDIR.push([o.clone(), alvo.clone()]); return; }
  livre(o, alvo, fov);
  // v16 (revisão pelo doc 16, 00:48: a parede ao lado da porta saía branca): o vapor do fogo apagado nascia a 1–2 m da câmera da corrida e
  // cobria meia parede. Fumaça perto da lente some aos poucos (partícula suave); a 2 m ou mais fica igual
  FUMACA.forEach(m => { if (m.visible) m.material.opacity *= sm((m.position.distanceTo(o) - m.scale.x * .5 - .25) / 1.2); });
  if (o.y <= 6) { if (OCULTAS) PLACAS.forEach(([m], i) => { m.visible = !OCULTAS.has(i) && !(FQ >= Q(35.2) && FQ < ZFIM && TRILHA_LIVRE.has(i)); m.material = m.userData.mat0; }); }
  else { const horda = FQ > VE_HORDA; if (horda) { ZP.length = 0; ZS.forEach(z => ZP.push(V(z.g.position.x, 1, z.g.position.z))); }
    PLACAS.forEach(([m, b, meia, H, giram]) => {   // câmera no alto: decide a cada quadro; sai o que tapa a linha de visão e o que fica perto demais (vira borrão)
      m.visible = !giram || !(tapa3(b, o, alvo, meia, H) || tapa3(b, o, ELE.set(S.g.position.x, 1, S.g.position.z), meia, H) || o.distanceTo(b) < 9 + H * .6);   // objeto 3D nunca sai no meio do plano (o balde piscava)
      if (giram) m.material = horda && m.visible && ZP.some(z => tapa3(b, o, z, meia, H)) ? fantasma(m.userData.mat0) : m.userData.mat0; }); }
  const d = o.distanceTo(alvo), alto = sm((o.y - 8) / 30);   // de perto a mata some no escuro logo atrás; do alto (helicóptero, final) a neblina abre
  NEVOA.near = lerp(d * .35 + 1.5, d * .7, alto); NEVOA.far = lerp(d + 8 + d * .2, d * 1.45 + 26, alto);
  if (o.y <= 6 && FQ >= Q(35.9) && FQ < ZFIM) { const z = naZ(0, FQ), dz = Math.hypot(z.x - o.x, z.z - o.z), k = sm((FQ - Q(36.2)) / Q(1.0));   // v8: ele vê o 1º zumbi sair AOS POUCOS da neblina (o mesmo nos dois planos)
    NEVOA.far = dz + lerp(-.6, 2.4, k); NEVOA.near = Math.min(NEVOA.near, dz - 4.5); } bruma(f, o); fpCamera(camP); inclina(o);
  const lua = sm((o.y - 5) / 22), ve = 1 - sm((o.distanceTo(cabeca()) - .35) / 1.6), fp = 1 + 1.5 * ve;   // pelos olhos dele, de costas para o fogo, a vista se acostuma ao escuro (v11: sem salto quando a câmera sai dos olhos)
  scene.backgroundIntensity = lerp(.7, 1.9, ve);   // v19: céu de lua (ceu.js) atrás das copas; pelos olhos dele o céu clareia (silhueta), como antes o CEU_LUA
  // v11 (luz): quando a água apaga o fogo a cena caía no preto (Y 34 aos 50 s, abaixo do padrão 55–85). Agora a LUA assume aos poucos conforme
  // o fogo morre (o olho se acostuma ao escuro): azul frio no lugar do laranja, a mesma direção da lua de sempre, sem fonte nova
  const apagou = 1 - vivo(FQ);
  hemi.intensity = .8 * (1 + 2.3 * lua) * fp * (1 + 1.25 * apagou); sun.intensity = .66 * (1 + 3.3 * lua) * fp * (1 + 1.6 * apagou); };   // do alto a lua desenha as copas e as hordas
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
const MARCOS = { fogo: () => V(FOGO.x, 0, FOGO.z), mapa: () => V(MAPA_EM.x, 0, MAPA_EM.z),   // v7: o mapa dobrado em cima do banco
  corrida: () => V(W(37.0, 39.9).x, 0, W(37.0, 39.9).z), balde: () => V(BALDE_CHAO.x, 0, BALDE_CHAO.z), joga: () => V(JOGA.x, 0, JOGA.z), meio: () => V((JOGA.x + FOGO.x) / 2, 0, (JOGA.z + FOGO.z) / 2), clareira: () => V(CLAREIRA.x, 0, CLAREIRA.z), mata: () => { const z = naZ(0, FQ); return V(z.x, 0, z.z); } };
const CEU_LUA = new THREE.Color('#2c3c5c');
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
let FQ = 0;   // quadro atual: a frente dele (k.ry) muda ao longo do curta
// v21: a câmera segue com peso (operador): a frente e a posição dele que a câmera usa são a média dos últimos 12 quadros (pesos em
// triângulo); o corpo vira e a câmera o alcança, sem girar presa a ele
const SUAVE = 12, sua = f => { let x = 0, z = 0, s = 0, c = 0, w0 = 0; for (let j = 0; j < SUAVE; j++) { const w = SUAVE - j, g = Math.max(0, f - j), p = posS(g), r = ryS(g);
  x += p.x * w; z += p.z * w; s += Math.sin(r) * w; c += Math.cos(r) * w; w0 += w; } return { x: x / w0, z: z / w0, ry: Math.atan2(s, c) }; };
const CAM = criarCameras({ mundo: f => { FQ = f; mundo(f); return sua(f); }, olhar, cabeca, semCabeca, get ry() { return sua(FQ).ry; }, treme: a => { TREME = a; },
  zumbi: (f, i) => naZ(i, f), marco: n => MARCOS[n]() });
// v17 (doc 16, seção 7: tempos de ação num lugar só): o som lê os tempos de PLANO.acao; aqui o vídeo confere se a animação ainda bate (1 quadro)
{ const A = window.PLANO.acao || {}, med = { agua0: AGUA0, th: TH, fecha: FECHA1 };
  for (const k in med) if (A[k] != null && Math.abs(med[k] / 30 - A[k]) > 1 / 30) console.error(`plano.acao.${k} = ${A[k]} s, mas a animação dá ${(med[k] / 30).toFixed(2)} s: atualizar o epheli.plano.json`); }
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
const PL = window.PLANO.planos, UNIAO = {};
// v20 edição (Bruno 15/12: duração de cada take pensada para imersão): cada plano aponta para um trecho do TEMPO DO MUNDO (plano.w, s;
// sem w = continua do plano anterior). O mundo é a mesma linha do tempo contínua; a montagem escolhe o que entra e quanto dura.
window.__VEL = VEL; const fM = mundoDe;
run(TAKES.map((fn, i) => (lf, fv, len, c) => { const f = fM(i, fv); FQ = f; OCULTAS = ocultasDo(i, fn, f - lf * VEL[i], len, c, VEL[i]); FQ = f; if (i < TAKES.length - 1) PRETO.style.opacity = 0;
  const n = PL[i].funde; if (n && i > 0 && lf < n) { const lp = Math.round((PL[i].t - PL[i - 1].t) * 30);
    const ant = ocultasDo(i - 1, TAKES[i - 1], f - lf - lp, lp, c); FQ = f; OCULTAS = UNIAO[i] || (UNIAO[i] = new Set([...ant, ...OCULTAS])); CAPTURA = {};   // o mato escondido pelos dois planos (nada aparece do nada)
    TAKES[i - 1](lp, f, lp, c); const cap = CAPTURA; CAPTURA = null; FUNDE = { ...cap, s: sm(lf / n) }; }
  fn(lf, f, len, c); FUNDE = null; grao(f); }));
