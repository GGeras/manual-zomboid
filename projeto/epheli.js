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
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { fpCamera } from './tiles.js';
import { montarSandbox } from './cena.js';
import { fire, FIRE } from './sets.js';
const { clamp, lerp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const RH = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const ler = async u => (await fetch(u)).json();
const angulo = (a, b, t) => a + ((((b - a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI) * t;   // giro pelo lado mais curto

// ---------- cenário ----------
const CENA = await ler('./assets/sandbox/acampamentoHelicoptero.cena.json');
const CATALOGO = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const MAPA = await montarSandbox({ ...CENA, clima: null }, CATALOGO);
if (MAPA.faltando.length) console.warn('heli: itens que o vídeo não sabe colocar:', MAPA.faltando);
const O = 500.5, W = (x, z) => ({ x: O + x, z: O + z });   // ladrilho da Sandbox → mundo
const CC = W(38.0, 41.6), FOGO = W(38.2, 43.2), SENTA = W(39.25, 44.35), CLAREIRA = W(41.2, 42.4), R_ACAMP = 5.0;
const PORTA_F = W(37.16, 40.35), PORTA_D = W(37.16, 38.85);   // v6: no meio do vão medido (36,91–37,41)   // na frente da porta da cabana e lá dentro (perto dela: alcança a porta para fechar)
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
MAPA.C.G.updateMatrixWorld(true); MAPA.C.G.traverse(m => { if (m.userData.item === 'modelo.map') { const bb = new THREE.Box3().setFromObject(m); m.position.y += .006 - bb.min.y; }   // v6 (Bruno, 00:08: "o mapa entra no chão"): a malha desce abaixo do pivô; a dobra mais baixa encosta no chão
  if (m.userData.item === 'modelo.map') m.traverse(k => { if (k.isMesh) { k.castShadow = false; k.receiveShadow = false; k.geometry = k.geometry.clone(); const n = k.geometry.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, -1, 0); } }); });   // v5: o mapa dobrado é quase plano: normal única (-y aqui = para cima depois do espelho x do itemModel; a da malha ficava de costas para o fogo: preto) e sem sombra nas próprias dobras
{ const fx = 500.5 + 38.2, fz = 500.5 + 43.2; MAPA.C.G.traverse(m => { if (m.isMesh && m.userData.tile && m.userData.base && Math.hypot(m.userData.base.x + m.parent.position.x - fx, m.userData.base.z + m.parent.position.z - fz) < 11) m.castShadow = true; }); }   // mato e troncos perto do fogo: sombra comprida para fora

// ---------- linha do tempo dele (s) ----------
const Q = s => s * 30;
const UP = Q(12.3), UP_FIM = UP + 70, ANDA = Q(15.0), CHEGA = Q(18.3), PARA = Q(28.6), VIRA = Q(30.3), RECUA = Q(31.6), RECUA_FIM = Q(34.8), CORRE = Q(39.4);
const RY_FOGO = Math.atan2(FOGO.x - SENTA.x, FOGO.z - SENTA.z), RY_ANDA = Math.atan2(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const RUMO = .45, RY_VEM = RUMO + Math.PI, RY_VAI = RUMO;   // o helicóptero passa no rumo .45
const PASSO_W = .065, PASSO_LENTO = .046, PASSO_CORRE = .093;   // m por quadro do clipe (s_walk, s_walkslow, s_run: medidos nos episódios)
const LEN = Math.hypot(CLAREIRA.x - SENTA.x, CLAREIRA.z - SENTA.z);
const ARR_A = 24, V_ANDA = LEN / (CHEGA - ANDA - ARR_A / 2);   // v6: arranca devagar (os primeiros passos são a virada do fogo para a clareira)
const andou = f => { const l = f - ANDA; if (l <= 0) return 0; return Math.min(LEN, l < ARR_A ? V_ANDA * l * l / (2 * ARR_A) : V_ANDA * (ARR_A / 2 + l - ARR_A)); };
// recua (de frente para a mata, andando de costas) 1,4 m na direção da fogueira
const RECUO = 1.4, RECUADO = { x: CLAREIRA.x - Math.sin(RY_MATA) * RECUO, z: CLAREIRA.z - Math.cos(RY_MATA) * RECUO };
const recuou = f => sm((f - RECUA) / (RECUA_FIM - RECUA)) * RECUO;
// corrida: do ponto onde parou até a frente da porta e para dentro (3 m/s depois de arrancar)
const ROTA = [RECUADO, PORTA_F, PORTA_D], SEG = [Math.hypot(PORTA_F.x - RECUADO.x, PORTA_F.z - RECUADO.z), Math.hypot(PORTA_D.x - PORTA_F.x, PORTA_D.z - PORTA_F.z)];
const VCORRE = 3.0 / 30, ARRANCA = 8, TOTAL = SEG[0] + SEG[1];
const correu = f => { const l = f - CORRE; if (l <= 0) return 0; const d = l < ARRANCA ? VCORRE * l * l / (2 * ARRANCA) : VCORRE * (ARRANCA / 2 + l - ARRANCA); return Math.min(d, TOTAL); };
const CHEGOU = CORRE + ARRANCA / 2 + TOTAL / VCORRE;   // quadro em que entra (≈ 41 s)
const EMPURRA = CHEGOU + 9, FECHA0 = EMPURRA + 7, FECHA1 = FECHA0 + 7;   // vira para a porta e a empurra (o jogo não tem clipe de fechar porta: o empurrão)
const naRota = d => d <= SEG[0] ? { x: lerp(ROTA[0].x, ROTA[1].x, d / SEG[0]), z: lerp(ROTA[0].z, ROTA[1].z, d / SEG[0]) } : { x: lerp(ROTA[1].x, ROTA[2].x, (d - SEG[0]) / SEG[1]), z: lerp(ROTA[1].z, ROTA[2].z, (d - SEG[0]) / SEG[1]) };
const RY_CORRE = Math.atan2(PORTA_F.x - RECUADO.x, PORTA_F.z - RECUADO.z), RY_PORTA = Math.atan2(PORTA_D.x - PORTA_F.x, PORTA_D.z - PORTA_F.z);
const posS = f => { if (f >= CORRE) return naRota(correu(f));
  if (f >= RECUA) { const r = recuou(f); return { x: CLAREIRA.x - Math.sin(RY_MATA) * r, z: CLAREIRA.z - Math.cos(RY_MATA) * r }; }
  if (f < ANDA) return SENTA; const u = andou(f) / LEN; return { x: lerp(EMPE.x, CLAREIRA.x, u), z: lerp(EMPE.z, CLAREIRA.z, u) }; };
let EMPE = SENTA, ESC_ANDA = 1;   // onde ele fica em pé (medido no levantar: planta) e a escala do passo até a clareira
// v6 (Bruno 13/12, revisão): ele vira o corpo DANDO PASSOS (o clipe de andar no lugar enquanto gira), nunca girando parado sobre os pés
const GIRA0 = Q(23.2), GIRA1 = Q(24.6), VOLTA = CHEGA + 24, VIRA_FIM = VIRA + 26;
const ryS = f => { if (f < ANDA) return RY_FOGO; if (f < ANDA + 30) return angulo(RY_FOGO, RY_ANDA, sm((f - ANDA) / 30));   // vira andando, não parado
  if (f < CHEGA - 18) return RY_ANDA; if (f < GIRA0) return angulo(RY_ANDA, RY_VEM, sm((f - CHEGA + 18) / 42));   // vira para o barulho nos últimos passos
  if (f < VIRA) return angulo(RY_VEM, RY_VAI, sm((f - GIRA0) / (GIRA1 - GIRA0)));   // acompanha o helicóptero que passa por cima: meia-volta em passos
  if (f < CORRE) return angulo(RY_VAI, RY_MATA, sm((f - VIRA) / (VIRA_FIM - VIRA)));   // vira para o barulho do mato
  const d = correu(f); if (f >= FECHA1 + 10) return angulo(0, Math.PI, sm((f - FECHA1 - 10) / 16));   // porta fechada: vira para dentro (encosta nela)
  if (f >= CHEGOU) return angulo(RY_PORTA, 0, sm((f - CHEGOU) / 9));   // vira de frente para a porta
  return d < SEG[0] - .5 ? angulo(RY_MATA, RY_CORRE, sm((f - CORRE) / 7)) : angulo(RY_CORRE, RY_PORTA, sm((d - SEG[0] + .5) / 1)); };
const RESPIRA = (k, v = 1.3) => f => ['s_idle', f, true, null, ['s_breath', f * v, true, k]];
const TRECHOS = [
  [0, 0, f => ['s_sitground', f * .5, true]],
  [UP, 8, f => ['s_sitground_in', 70 - (f - UP), false]],   // levantar = sentar ao contrário (o jogo não tem clipe de levantar do chão); pés plantados (mundo)
  [UP_FIM, 10, RESPIRA(.8)],
  [ANDA, 10, f => ['s_walkslow', andou(f) * ESC_ANDA / PASSO_LENTO + Math.max(0, f - CHEGA) * .8, true]],   // vai devagar; os últimos passos já virando para o barulho
  [VOLTA, 12, RESPIRA(.8)],
  [GIRA0, 8, f => ['s_walkslow', 200 + (f - GIRA0) * .8, true]],   // meia-volta em passos curtos
  [GIRA1, 10, RESPIRA(1, 1.5)],
  [PARA, 14, RESPIRA(.45, .7)],
  [VIRA, 8, f => ['s_walkslow', 300 + (f - VIRA) * .9, true]],   // vira para o mato em passos
  [VIRA_FIM, 10, RESPIRA(.9, 1.4)],
  [RECUA, 10, f => ['s_walkslow', 400 - recuou(f) / PASSO_LENTO, true]],   // anda de costas: o clipe de andar ao contrário, no passo medido
  [RECUA_FIM, 10, RESPIRA(.9, 1.4)],
  [Q(38.1), 10, RESPIRA(1, 1.5)],
  [CORRE, 5, f => ['s_run', correu(f) / PASSO_CORRE, true]],
  [CHEGOU, 6, f => ['s_idle', f, true, null, ['s_breath', f * 1.5, true, 1]]],
  [EMPURRA, 4, f => ['s_shove', (f - EMPURRA) * 1.1, false]],
  [EMPURRA + 26, 12, f => ['s_idle', f, true, null, ['s_breath', f * 1.6, true, 1]]]];
// olhar para o céu (Bob_LookUp do jogo) só no tronco e na cabeça, com peso que sobe e desce devagar: as pernas ficam as do clipe de baixo
// (a pose do jogo é agachada de corpo inteiro: era o "sentado no ar")
const ceu = f => .55 * sm((f - UP_FIM + 6) / 14) * (1 - sm((f - ANDA) / 12)) + .4 * sm((f - ANDA) / 12) * (1 - sm((f - CHEGA + 20) / 20))
  + sm((f - CHEGA + 20) / 40) * (1 - .45 * sm((f - Q(25.2)) / Q(2.4))) * (1 - sm((f - Q(27.6)) / Q(1.2)));
const clipS = f => { let k = 0; TRECHOS.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = TRECHOS[k][2](f), b = TRECHOS[k][1]; if (k > 0 && f - TRECHOS[k][0] < b) { const p = TRECHOS[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - TRECHOS[k][0]) / b)]; }
  const w = f < CORRE ? ceu(f) : 0; if (w > .01) c[3] = ['s_lookup', 0, false, 'Spine1|Head', w]; return c; };
// cabeça para os lados por cima da animação: ouve o mato antes de virar; depois olha para um lado e para o outro (eles vêm de todo lado)
const olharS = f => .8 * (sm((f - Q(29.7)) / 24) - sm((f - Q(30.8)) / 18))
  + .85 * sm((f - Q(35.9)) / 14) * (1 - sm((f - Q(36.6)) / 14)) - .85 * sm((f - Q(36.8)) / 14) * (1 - sm((f - Q(37.7)) / 16));

// ---------- zumbis ----------
// (1) os primeiros (v4, Bruno: "aparecem aos poucos, devagar, do meio do mato/neblina"): ninguém na mata antes do helicóptero ir embora.
//     O 0 vem pela trilha 2, de frente para ele, e é visto de longe (12 m, na neblina); os outros saem entre os troncos, um de cada vez,
//     de vários lados (ele olha em volta). [rumo do meio do acampamento (rad) ou trilha, de onde (m), até onde (m), início (s), m/s]
const VIGIA = [{ tr: 2, r0: 10.6, rf: 4.6, t0: 28.6, v: .4 }, { a: RY_MATA + .75, r0: 10.6, rf: 5.4, t0: 32.0, v: .4 }, { a: RY_MATA - .8, r0: 10.8, rf: 5.6, t0: 32.8, v: .42 },
  { tr: 1, r0: 11.2, rf: 5.8, t0: 33.6, v: .4 }, { a: RY_MATA + 1.6, r0: 10.2, rf: 6.0, t0: 34.2, v: .38 }, { tr: 3, r0: 11.4, rf: 5.6, t0: 34.8, v: .44 },
  { a: RY_MATA - 1.7, r0: 10.6, rf: 6.2, t0: 35.4, v: .4 }, { tr: 5, r0: 11.6, rf: 6.2, t0: 35.8, v: .46 }];
const VIG = VIGIA.map((g, k) => { const p0 = g.tr !== undefined ? trilha(g.tr, g.r0) : { x: CC.x + Math.sin(g.a) * g.r0, z: CC.z + Math.cos(g.a) * g.r0 };
  const pf = g.tr !== undefined ? trilha(g.tr, g.rf) : { x: CC.x + Math.sin(g.a) * g.rf, z: CC.z + Math.cos(g.a) * g.rf };
  return { x0: p0.x, z0: p0.z, xf: pf.x, zf: pf.z, t0: Q(g.t0), v: g.v * (.9 + RH(k + 14) * .2) / 30, ry0: Math.atan2(pf.x - p0.x, pf.z - p0.z) }; });
const APARECE = Q(27.0);   // antes disso não existe zumbi na cena (nem na mata escura)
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
HORDAS.forEach((H, hi) => { const linhas = Math.max(1, Math.round(H.larg / .9));
  for (let j = 0; j < H.n; j++) { const fila = Math.floor(j / linhas), s = MEMBROS.length;
    MEMBROS.push({ h: hi, dr: fila * (.75 + RH(s + 200) * .6) + RH(s + 210) * .5, lat: ((j % linhas) - (linhas - 1) / 2) * .9 + (RH(s + 220) - .5) * .5, v: H.v * (.86 + RH(s + 230) * .28) / 30, t0: Q(H.t0 + RH(s + 240) * 1.4) }); } });
const ptHorda = (H, r, lat) => { const p = H.tr >= 0 ? trilha(H.tr, r) : rumoMata(H.a, r), q = H.tr >= 0 ? trilha(H.tr, r + .5) : rumoMata(H.a, r + .5);
  const dx = q.x - p.x, dz = q.z - p.z, L = Math.hypot(dx, dz) || 1; return { x: p.x - dz / L * lat, z: p.z + dx / L * lat, ry: Math.atan2(-dx, -dz) }; };
const rMax = (H, lat) => { let r = 38; while (r > 12 && !noMapa(ptHorda(H, r, lat))) r -= .5; return r; };
MEMBROS.forEach(m => { const H = HORDAS[m.h]; m.r0 = Math.min(H.fim + m.dr + m.v * 30 * (50 - (m.t0 / 30)), rMax(H, m.lat)); });
const NZ = VIG.length + MEMBROS.length, ZS = [...Z]; for (let i = Z.length; i < NZ; i++) ZS.push(PZ.zumbiPZ(i, scene));
ZS.forEach(z => { z.g.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); apaga(z.g, .03); }); apaga(S.g, .05);
const ZCLIP = ['z_walk', 'z_walk2', 'z_walk3'], ZPASSO = [.0406, .0347, .0472];
const naZ = (k, f) => {
  if (k < VIG.length) { const T = VIG[k], dx = T.xf - T.x0, dz = T.zf - T.z0, L = Math.hypot(dx, dz), d = Math.min(Math.max(0, f - T.t0) * T.v, L);
    return { x: T.x0 + dx / L * d, z: T.z0 + dz / L * d, ry: angulo(T.ry0, Math.atan2(dx, dz), sm((f - T.t0) / 30)), d, anda: f > T.t0 && d < L - .02 }; }
  const m = MEMBROS[k - VIG.length], H = HORDAS[m.h], d = Math.max(0, f - m.t0) * m.v, r = Math.max(R_ACAMP + 1.2, m.r0 - d), p = ptHorda(H, r, m.lat);
  return { x: p.x, z: p.z, ry: f < m.t0 ? p.ry + (RH(k + 300) - .5) * 2.4 : angulo(p.ry + (RH(k + 300) - .5) * 2.4, p.ry, sm((f - m.t0) / 24)), d, anda: f > m.t0 && r > R_ACAMP + 1.25 }; };
window.__S = () => S; window.__cena = () => ({ camP, scene, THREE }); window.__naZ = (k, t) => naZ(k, t * 30); window.__mapa = MAPA; window.__dbg = () => ({ cam: camP.position.toArray().map(v => +(v - 500.5).toFixed(2)), ele: [S.g.position.x - 500.5, S.g.position.z - 500.5].map(v => +v.toFixed(2)), tempos: [CORRE, CHEGOU, EMPURRA, FECHA0, FECHA1].map(q => +(q / 30).toFixed(2)) }); window.__zumbis = f => ZS.map((_, k) => { const q = naZ(k, f * 30); return Math.hypot(q.x - CC.x, q.z - CC.z).toFixed(1); });   // conferência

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
const chamas = f => { const vx = .05 + .04 * Math.sin(f * .021);   // vento leve: as pontas tombam para +x
  CHAMAS.forEach((c, i) => { const ciclo = ((f / c.per + c.fase) % 1), tr = Math.sin(f * (.5 + RH(i + 40) * .6) + i * 1.9), puls = 1 + .2 * tr - .25 * ciclo;
    c.sp.position.set(FOGO.x + Math.cos(c.a + f * .01) * c.r + vx * ciclo, .06 + ciclo * .05, FOGO.z + Math.sin(c.a + f * .01) * c.r);
    c.sp.scale.set(c.w * (1 + .15 * Math.sin(f * .7 + i)), c.h * puls, 1); c.sp.material.rotation = -vx * 1.6 + tr * .06; c.sp.material.opacity = c.op * (1 - ciclo * .35); });; };

// ---------- luz: noite muito escura; a fogueira é a luz da cena ----------
const COR = '#0b1019', NEVOA = new THREE.Fog(COR, 5, 24);
scene.fog = NEVOA; scene.background = new THREE.Color(COR);
const LUZ_FOGO = new THREE.PointLight('#ff8636', 0, 17, 1.75); LUZ_FOGO.castShadow = true; LUZ_FOGO.shadow.mapSize.set(1024, 1024); LUZ_FOGO.shadow.bias = -.004; LUZ_FOGO.shadow.camera.near = .2; scene.add(LUZ_FOGO);
const BRUMA = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  for (let k = 0; k < 14; k++) { const cx = 30 + RH(k + 700) * 68, cy = 40 + RH(k + 710) * 48, r = 18 + RH(k + 720) * 26, g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(120,135,160,.26)'); g.addColorStop(1, 'rgba(120,135,160,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(c); })();
const NUVENS = [];   // bruma rente ao chão, entre os troncos em volta da clareira (o fogo não chega nela: fica fria)
for (let k = 0; k < 150; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: BRUMA, transparent: true, depthWrite: false, fog: true }));
  const a = RH(k + 3810) * Math.PI * 2, r = R_ACAMP + .8 + Math.pow(RH(k + 3820), .8) * 18; sp.userData = { op: .4 + RH(k + 800) * .35, v: .004 + RH(k + 840) * .006,
    p: V(CC.x + Math.cos(a) * r, .3 + RH(k + 3830) * 1.6, CC.z + Math.sin(a) * r) };
  const e = 4 + RH(k + 3850) * 5; sp.scale.set(e * 1.8, e * .45, 1); scene.add(sp); NUVENS.push(sp); }
const bruma = (f, o) => NUVENS.forEach((sp, k) => { const p = sp.userData.p; sp.position.set(p.x + Math.sin(f * sp.userData.v + k) * 1.6, p.y, p.z + Math.cos(f * sp.userData.v * .7 + k) * 1.2);
  const dc = sp.position.distanceTo(o), alto = lerp(1, .15, sm((o.y - 4) / 12));   // do alto vira mancha: quase some
  sp.material.opacity = sp.userData.op * alto * sm((dc - 4) / 6); });
// fogo vivo: três ritmos somados e um "sopro" lento (a luz respira nos troncos em volta)
const chama = f => .55 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .15 * Math.sin(f * 5.1 + 2) + .25 * Math.sin(f * .11);
const luz = f => { hemi.color.set('#34446a'); hemi.groundColor.set('#070706'); sun.color.set('#8ea2d2');
  const t = chama(f); LUZ_FOGO.intensity = 30 * (1 + .12 * t); LUZ_FOGO.position.set(FOGO.x + Math.sin(f * .7) * .05, .8 + .04 * t, FOGO.z + Math.cos(f * .9) * .05); };

// ---------- porta 3D do jogo (porta_madeira) no vão da parede de toras (walls_logs_11): aberta para dentro; ele entra e a fecha ----------
const PORTA = PZ.porta('madeira'); PORTA.updateMatrixWorld(true);
// v6 (Bruno, 00:41: "a porta não encaixa no portal"): o vão do desenho walls_logs_11 do jogo, medido na textura, vai de x 36,91 a 37,41 e
// até 2,07 m (lintel de toras); a folha do jogo (0,80 × 1,96 m) ficava meio escondida atrás das toras. Aqui ela tem a medida do vão.
const VAO = { x0: 36.905, x1: 37.41, alto: 2.07 };
{ const sx = (VAO.x1 - VAO.x0 + .03) / .796, sy = VAO.alto / 1.96;   // a escala vai na FOLHA (filha da dobradiça): girando ela não entorta
  PORTA.children[0].children.forEach(me => { me.scale.set(sx, sy, 1); me.position.x *= sx; me.position.y *= sy; }); PORTA.children[0].position.y *= sy; PORTA.updateMatrixWorld(true); }
{ const b = new THREE.Box3().setFromObject(PORTA), c = b.getCenter(new THREE.Vector3()), v = W((VAO.x0 + VAO.x1) / 2, 39.5); PORTA.position.set(v.x - c.x, 0, v.z - c.z - .03); }
scene.add(PORTA); apaga(PORTA, 0);
const ABERTA = -1.72;   // dobradiça no lado leste; ângulo negativo = folha para dentro
const porta = f => { let a = ABERTA;
  if (f >= FECHA0) { const u = clamp((f - FECHA0) / (FECHA1 - FECHA0)); a = ABERTA * (1 - u * u); if (f > FECHA1) a = .045 * Math.sin((f - FECHA1) * .9) * Math.exp(-(f - FECHA1) * .35); }   // bate e treme
  else a = ABERTA + .03 * Math.sin(f * .05);   // o vento mexe a porta aberta
  PORTA.userData.abrir(a); };

// ---------- mundo no quadro f ----------
// levantar (v6, Bruno: "desliza de leve e flutua"): o clipe do jogo tem a raiz andando para a frente, que o motor zera; aqui os pés
// ficam plantados onde ele vai ficar em pé (o corpo sobe sobre eles) e nenhum pé sai do chão. Peso sobe com o levantar.
const pes = () => { const a = S.pz.bones.Bip01_L_Foot.getWorldPosition(V()), b = S.pz.bones.Bip01_R_Foot.getWorldPosition(V()); return { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, y: Math.min(a.y, b.y) }; };
const F_PLANTA = 42;   // quadro do clipe (ao contrário) em que os pés encostam embaixo dele e o corpo começa a subir
const PE_PLANTA = (() => { const mede = c => { pose(S, { x: SENTA.x, z: SENTA.z, ry: RY_FOGO, clip: c }); PZ.apoiar(S, 0); const q = pes(); return { x: q.x - SENTA.x, z: q.z - SENTA.z }; };
  const a = mede(['s_sitground_in', F_PLANTA, false]), b = mede(['s_idle', 0, true]); EMPE = { x: SENTA.x + a.x - b.x, z: SENTA.z + a.z - b.z }; ESC_ANDA = Math.hypot(CLAREIRA.x - EMPE.x, CLAREIRA.z - EMPE.z) / LEN; return a; })();
const planta = f => { if (f < UP + 70 - F_PLANTA - 4 || f >= ANDA) return;
  const k = sm((f - (UP + 70 - F_PLANTA - 4)) / 6), q = pes();
  S.g.position.x += (SENTA.x + PE_PLANTA.x - q.x) * k; S.g.position.z += (SENTA.z + PE_PLANTA.z - q.z) * k; S.g.position.y -= Math.max(0, q.y - .12) * k; PZ.sync(S); };

const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); S.pz.bones.Bip01_Head.children.forEach(m => { if (m.isMesh) m.visible = !v; }); PZ.sync(S); };   // v5: o chapéu (preso no osso da cabeça) entrava no quadro da 1ª pessoa
const mundo = f => { luz(f); MAPA.atualizar(f); porta(f); fire(FOGO.x, FOGO.z, f, { k: 1.1 }); FIRE.children.forEach(m => { if (m.isSprite) m.visible = false; }); chamas(f);
  const p = posS(f); pose(S, { x: p.x, z: p.z, ry: ryS(f), clip: clipS(f) }); S.olhar = olharS(f); S.g.visible = true;
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; PZ.apoiar(S, 0); semCabeca(false); planta(f);
  ZS.forEach((z, k) => { const q = naZ(k, f), pz = k < VIG.length ? q.d : q.d + k * 3;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: q.anda ? [ZCLIP[k % 3], pz / ZPASSO[k % 3] + k * 7, true] : ['z_idle', f * .6 + k * 5, true] }); PZ.apoiar(z, 0); z.g.visible = f >= APARECE; });
  { const k = f >= Q(31.2) && f < Q(32.4) ? 1 : 0; ZS[0].g.traverse(m => { if (m.isMesh && m.material) { const mt = m.material; if (!mt.userData.cor0) mt.userData.cor0 = mt.color.clone(); mt.color.copy(mt.userData.cor0).multiplyScalar(1 - .86 * k); } }); }   // v6: no plano por cima do ombro dele o 1º zumbi é só a silhueta escura contra a neblina
  sun.position.set(CC.x - 10, 30, CC.z - 14); sun.target.position.set(CC.x, 0, CC.z); sun.target.updateMatrixWorld();
  return p; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
// sprite do jogo (árvore, moita, capim) colado na câmera ou entre ela e o alvo vira cartão: some o plano todo (medido antes, como no Perdido)
const PLACAS = []; MAPA.C.G.updateMatrixWorld(true); MAPA.C.G.traverse(m => { if (m.isMesh && m.userData.base && m.userData.tile) { m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox;
  PLACAS.push([m, m.parent.localToWorld(m.userData.base.clone()), (bb.max.x - bb.min.x) / 2 * Math.abs(m.scale.x), bb.max.y * Math.abs(m.scale.y), true]); } });
MAPA.C.G.children.forEach(o => { if (o.userData.telhado || /^(floors|blends|walls)/.test(o.userData.tile || '') || PLACAS.some(([m]) => m === o)) return; const b = new THREE.Box3().setFromObject(o); if (b.isEmpty() || b.max.y < .25) return;
  const c = b.getCenter(new THREE.Vector3()); PLACAS.push([o, c, Math.min(.6, Math.max(b.max.x - b.min.x, b.max.z - b.min.z) / 2), b.max.y, false]); });
PLACAS.forEach(([m]) => { const t = m.material?.map; if (t && t.magFilter !== THREE.LinearFilter) { t.magFilter = THREE.LinearFilter; t.needsUpdate = true; } });   // sprite ampliado: suave, sem mosaico
let MEDIR = null, OCULTAS = null; const OCULTAS_PLANO = {};
// final (Bruno: "ao subir a câmera o espectador verá a quantidade absurda de zumbis"): a árvore que fica na frente de um zumbi vira
// translúcida (o desenho continua lá, a mata não abre buraco) e a horda aparece através dela
const FANTASMA = new Map(), fantasma = mt => { let g = FANTASMA.get(mt); if (!g) { g = mt.clone(); g.transparent = true; g.opacity = .3; g.alphaTest = .08; g.depthWrite = false; FANTASMA.set(mt, g); } return g; };
PLACAS.forEach(p => { p[0].userData.mat0 = p[0].material; });
const ZP = [], VE_HORDA = Q(42.6);
const tapa = (b, o, a, meia) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (t < 0 || t > .97) return false; return Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) < meia * .85 + .35; };
const ELE = new THREE.Vector3();
const tapa3 = (b, o, a, meia, H) => { const dx = a.x - o.x, dz = a.z - o.z, L2 = dx * dx + dz * dz || 1, t = ((b.x - o.x) * dx + (b.z - o.z) * dz) / L2;
  if (t < 0 || t > .985 || Math.hypot(b.x - (o.x + dx * t), b.z - (o.z + dz * t)) > meia + 1.1) return false; return o.y + (a.y - o.y) * t < H * 1.15; };
// do alto (helicóptero, abertura, final) a árvore do jogo é um desenho feito para ser visto de ~30° de cima: ela vira de FRENTE para a
// câmera (gira em pé e deita para trás o ângulo da câmera), e o desenho aparece inteiro, como no jogo — sem o risco fino nem a placa torta
const inclina = o => { const k = sm((o.y - 5) / 9); PLACAS.forEach(([m, b, , H, giram]) => { if (!giram) return; const ry = Math.atan2(o.x - b.x, o.z - b.z);
  const vento = (H > 2 ? .012 : .03) * Math.sin(FQ * (.045 + (b.x * 7.3 % 1) * .03) + b.x * .9 + b.z * .6);   // a mata viva: copa e moita balançam no vento, cada uma no seu ritmo
  m.rotation.set(-Math.atan2(o.y - b.y, Math.hypot(o.x - b.x, o.z - b.z)) * k, ry, vento, 'YXZ'); }); };
const ocultasDo = (i, fn, f0, len, c) => { if (OCULTAS_PLANO[i]) return OCULTAS_PLANO[i]; MEDIR = [];
  for (let l = 0; l <= len; l += 4) fn(l, f0 + l, len, c); fn(len, f0 + len, len, c); const pts = MEDIR; MEDIR = null; const set = new Set();
  PLACAS.forEach(([m, b, meia], k) => { if (pts.some(([o, al]) => o.y <= 6 && (tapa(b, o, al, meia) || Math.hypot(b.x - o.x, b.z - o.z) < 2.2 + meia))) set.add(k); });
  return (OCULTAS_PLANO[i] = set); };
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f));
  if (MEDIR) { MEDIR.push([o.clone(), alvo.clone()]); return; }
  livre(o, alvo, fov);
  if (o.y <= 6) { if (OCULTAS) PLACAS.forEach(([m], i) => { m.visible = !OCULTAS.has(i); m.material = m.userData.mat0; }); }
  else { const horda = FQ > VE_HORDA; if (horda) { ZP.length = 0; ZS.forEach(z => ZP.push(V(z.g.position.x, 1, z.g.position.z))); }
    PLACAS.forEach(([m, b, meia, H, giram]) => {   // câmera no alto: decide a cada quadro; sai o que tapa a linha de visão e o que fica perto demais (vira borrão)
      m.visible = !giram || !(tapa3(b, o, alvo, meia, H) || tapa3(b, o, ELE.set(S.g.position.x, 1, S.g.position.z), meia, H) || o.distanceTo(b) < 9 + H * .6);   // objeto 3D nunca sai no meio do plano (o balde piscava)
      if (giram) m.material = horda && m.visible && ZP.some(z => tapa3(b, o, z, meia, H)) ? fantasma(m.userData.mat0) : m.userData.mat0; }); }
  const d = o.distanceTo(alvo), alto = sm((o.y - 8) / 30);   // de perto a mata some no escuro logo atrás; do alto (helicóptero, final) a neblina abre
  NEVOA.near = lerp(d * .35 + 1.5, d * .7, alto); NEVOA.far = lerp(d + 8 + d * .2, d * 1.45 + 26, alto); bruma(f, o); fpCamera(camP); inclina(o);
  const lua = sm((o.y - 5) / 22); const fp = o.distanceTo(cabeca()) < .5 ? 2.5 : 1;   // pelos olhos dele, de costas para o fogo, a vista se acostuma ao escuro
  scene.background.set(fp > 1 ? '#2c3c5c' : COR);   // céu de lua atrás das copas (silhueta)
  hemi.intensity = .8 * (1 + 2.3 * lua) * fp; sun.intensity = .66 * (1 + 3.3 * lua) * fp; };   // do alto a lua desenha as copas e as hordas
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
const MARCOS = { fogo: () => V(FOGO.x, 0, FOGO.z), mapa: () => V(W(39.75, 43.82).x, 0, W(39.75, 43.82).z),   // v5: o mapa dobrado ao lado da mochila
  corrida: () => V(W(37.2, 39.9).x, 0, W(37.2, 39.9).z), clareira: () => V(CLAREIRA.x, 0, CLAREIRA.z), mata: () => { const z = naZ(0, FQ); return V(z.x, 0, z.z); } };
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
let FQ = 0;   // quadro atual: a frente dele (k.ry) muda ao longo do curta
const CAM = criarCameras({ mundo: f => { FQ = f; return mundo(f); }, olhar, cabeca, semCabeca, get ry() { return ryS(FQ); }, treme: a => { TREME = a; },
  zumbi: (f, i) => naZ(i, f), marco: n => MARCOS[n]() });
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { FQ = f; OCULTAS = ocultasDo(i, fn, f - lf, len, c); FQ = f; if (i < TAKES.length - 1) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
