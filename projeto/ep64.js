// EP 64 — Cogumelo venenoso: 4 em 10 — cenas 3D. Roteiro: roteiros/ep64-cogumelo-venenoso.md; decupagem: ep64.tomadas.json (10 tomadas).
// Lugar: a floresta do Sandbox, manhã de outono. Canteiro (T0, T8), toco (T1), outro canteiro (T2), tronco do acampamento (T3) e mesa (T4–T7, T9).
// Na mesa ele fica na ponta esquerda, de 3/4 para a câmera: o tampo sai para a direita do quadro e nada tapa o corpo.
import { nevoa3d } from './nevoa.js';   // antes do engine: troca o trecho de neblina dos materiais antes de compilar
import { THREE, PZ, S, scene, U } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { rodar, palavra, cabe, prepara, seq as seqKit, maos, hora, luz, som, cenario, junto, sm, mundoDoJogo, bichoDoJogo, tamanhoReal, luzOpcoes, poe, aceno, encosta, PLANO } from './tomada.js';
import { passa } from './passante.js';
import { firme, contatos, cabeca } from './firme.js';
import * as CL2 from './extra/clima2.js';
const { lerp, clamp } = U;
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
prepara('s_idle', 's_forage', 's_lootlow', 's_lootmid', 's_making', 's_read', 's_idleeating1hand', 's_emotepainstomach', 's_emoteno', 's_emotewavehi');

// ---------- lugar ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/floresta.cena.json');
delete CENA.clima;
// sem bicho nem gente soltos do mapa; a faca, a carne e a bússola saem do tampo para dar lugar à cesta, à tigela e à revista; a machadinha do toco e o rifle do banco também (sem apoio medido); coelho do varal, flor branca e pedra cortada (revisores, 24/12): liam como falha
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && !['l6', 'l7', 'l8', 'l18', 'l21', 'l23', 'l293', 'l442', 'l460'].includes(o.uid));
// o que tapa o assunto sai do corredor entre ele e a câmera (+x+z): árvore até 15 m, moita até 5 m; o fundo da mata fica
const FICA_VEG = ['l439', 'l39', 'l17'];
const abre = (cx, cz, lado = 3.6) => { CENA.objetos = CENA.objetos.filter(o => { if (FICA_VEG.includes(o.uid) || !/^vegetacao\.(arvore|f_|e_)/.test(o.item)) return true;
  const dx = o.x - cx, dz = o.z - cz, fundo = (dx + dz) / 1.414, lat = Math.abs(dx - dz) / 1.414; return !(lat < lado && fundo > -1.2 && fundo < (/arvore/.test(o.item) ? 15 : 5)); }); };
[[20.4, 28.6], [21.6, 33.8], [8.5, 15.7], [17.8, 24.2], [20, 17], [16.4, 19.4], [26.5, 23.5]].forEach(([x, z]) => abre(x, z));
const mexe = (uid, x, z) => { const o = CENA.objetos.find(q => q.uid === uid); if (o) { o.x = x; o.z = z; } };
mexe('l46', 20.8, 29); mexe('l47', 8.5, 15.3); mexe('l158', 8, 14.6); mexe('l439', 22.7, 27.4); mexe('l4', 18, 22.2);
const TAMPO = .78;   // tampo da mesa do acampamento; a 3D abaixo é a mesma altura (conferido na carga)
const novo = (uid, item, x, z, giro = 0, y = 0) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, giro, 0], ...(y ? { y } : {}) });
novo('c4', 'objeto.mushroomgeneric4', 20, 29.4, 40);
if (catalogo['vegetacao.d_floorleaves_1_11']) novo('cfolhas', 'vegetacao.d_floorleaves_1_11', 20.9, 28.4);
novo('azev', 'vegetacao.arvore_americanholly_muda', 27.4, 23.6); novo('bag1', 'objeto.hollyberries_ground', 26.9, 24.28, 30);   // pé de azevinho (T9): a baga venenosa do jogo
// toco: quatro tipos bem diferentes lado a lado
const TOCO = .6;
novo('t1', 'objeto.mushroomgeneric1', 20.93, 33.8, 20, TOCO); novo('t4', 'objeto.mushroomgeneric4', 21.11, 33.73, 200, TOCO); novo('t5', 'objeto.mushroomgeneric5', 20.9, 34.1, 90, TOCO); novo('t7', 'objeto.mushroomgeneric7', 21.2, 34.1, 300, TOCO);
// mesa: a cesta na ponta dele, com os cogumelos já colhidos; o ponto de trabalho ao lado
const CX = 19.86, CZ = 17.29, TX = 19.79, TZ = 16.98, BX = 19.76, BZ = 16.7;   // B = tigela da T7: bem à frente dele, longe da cesta
novo('mcesta', 'objeto.gardenbasket_ground', CX, CZ, 0, TAMPO);
novo('mc4', 'objeto.mushroomgeneric4', CX + .045, CZ, 0, TAMPO + .012); novo('mc1', 'objeto.mushroomgeneric1', CX - .05, CZ, 150, TAMPO + .016);   // no miolo: encostado na borda, atravessava o vime
novo('mm1', 'objeto.mushroomgeneric1', TX, TZ, 60, TAMPO);
novo('mrev0', 'objeto.survivalmag1', 20.5, 17.15, 25, TAMPO); novo('mrev1', 'objeto.survivalmag1', 19.86, 16.88, 80, TAMPO);
novo('mtig', 'objeto.bowlground', BX, BZ, 0, TAMPO); novo('msal', 'objeto.bowlsalad_ground', BX, BZ, 0, TAMPO); novo('mtc', 'objeto.mushroomgeneric1', BX, BZ, 60, TAMPO + .04); novo('msal9', 'objeto.bowlsalad_ground', 20.4, 17.1, 0, TAMPO);

// chão da mata: miúdos 3D do jogo em volta de cada ponto, sorteio fixo, longe dos alvos e dos pés
{ let sem = 6401; const rnd = () => { sem = (sem * 16807) % 2147483647; return (sem - 1) / 2147483646; };
  const LIVRE = [[20.4, 28.2], [20.4, 29], [20.8, 29], [20, 29.4], [21.9, 33.8], [21, 34], [8.5, 16.1], [8.5, 15.3], [17.8, 24.2], [17, 25], [16, 24], [19, 22], [19.3, 16.9], [18.6, 18.4], [18.5, 20], [18, 20], [19, 20], [19.5, 20], [18, 22.2], [16.4, 19.4], [17, 23.3], [16.4, 22.6], [15.7, 22], [26.5, 23.5], [27.1, 23.5], [26.9, 24.2], [26.8, 23.8]];
  const longe = (x, z, r) => LIVRE.every(([a, b]) => Math.hypot(a - x, b - z) > r) && !(x > 19 && x < 22 && z > 16 && z < 18);
  const MIUDO = [['objeto.grasstuft', 10], ['objeto.treebranch', 2], ['objeto.stone', 2], ['objeto.flatstone', 1], ['objeto.pinecone', 3], ['objeto.dandelion_ground', 1], ['objeto.nettles_ground', 2]].flatMap(([i, k]) => Array(k).fill(i)).filter(i => catalogo[i]);
  const POSTOS = []; let n = 0; [[20.4, 28.6, 3.2, 24], [21.4, 33.6, 2.8, 18], [8.5, 15.8, 3.2, 24], [17.6, 24.2, 2.6, 14], [19.4, 17.2, 3, 16], [26.9, 23.7, 2.4, 14]].forEach(([cx, cz, r, k]) => {
    for (let t = 0; t < k * 8 && k > 0; t++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (!longe(x, z, .75) || POSTOS.some(q => Math.hypot(q[0] - x, q[1] - z) < .6)) continue; POSTOS.push([x, z]);
      novo('chao' + n++, MIUDO[Math.floor(rnd() * MIUDO.length)], +x.toFixed(2), +z.toFixed(2), Math.round(rnd() * 360)); k--; } }); }

CENA.objetos = CENA.objetos.filter(o => !(/^chao/.test(o.uid) && /dandelion/.test(o.item) && Math.hypot(o.x - 26.9, o.z - 23.7) < 2.5));   // na T9 a flor encostava no contorno da cabeça
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const P = (x, z, y = 0) => new THREE.Vector3(X0 + x + .5, y, Z0 + z + .5);   // o mapa centra o objeto no ladrilho (+.5)
// mesa em 3D (o desenho plano do mapa escondia o que fica em cima; mesmo modelo do EP57, assets/tiles/moveis3d.json)
{ const d = await ler('./assets/tiles/moveis3d.json'), it = d.itens['carpentry_01_24'], m = d.modelos[it.m];
  const tex = await new THREE.TextureLoader().loadAsync(m.tex); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }), g = new THREE.Group();
  for (const [w, h, p, x, y, z, faces] of m.caixas) { const cx = new THREE.BoxGeometry(w, h, p).translate(x, y, z), uv = cx.attributes.uv;
    faces.forEach(([u0, v0, u1, v1], f) => { for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0)); });
    const me = new THREE.Mesh(cx, mat); me.castShadow = me.receiveShadow = true; g.add(me); }
  g.rotation.y = it.base * Math.PI / 2; const b3 = new THREE.Group().add(g); b3.position.set(X0 + 21, 0, Z0 + 17.5); scene.add(b3);
  const plano = MAPA.C.G.children.find(o => o.userData.uid === 'l5'); plano.visible = false; plano.userData.fora = true;
  b3.updateMatrixWorld(true); const cx = new THREE.Box3().setFromObject(b3), topo = cx.max.y; b3.userData.tile = 'carpentry_01_24'; b3.userData.h = topo; window.__mesa = cx;
  MAPA.C.G.children.forEach(o => { if (/^(m[a-z]|l9$|l10$)/.test(o.userData.uid || '') && o.position.y > .5) o.position.y += topo - TAMPO; }); }
const porUid = uid => MAPA.C.G.children.find(o => o.userData.uid === uid);
['mc4', 'mc1'].forEach(u => { porUid(u).userData.dentro = 'gardenbasket_ground'; }); Object.assign(porUid('mtc').userData, { dentro: 'bowlground', semApoio: true }); ['t1', 't4', 't5', 't7'].forEach(u => { porUid(u).userData.semApoio = true; });   // na cesta; no toco (vegetação: a sonda não mede o topo)
await PZ.addModelos((await import('./assets/pz/itens/Food.js')).default);
await PZ.addModelos((await import('./assets/pz/itens/RecipeResource.js')).default);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g);
// medidas de verdade para o corpo dele (m): no jogo o item miúdo é exagerado (cogumelo na mão 32 cm, revista fechada 51 cm)
tamanhoReal({ mushroomgeneric1: .16, mushroomgeneric1_hand: .16, mushroomgeneric4: .135, mushroomgeneric4_hand: .135, mushroomgeneric5: .17, mushroomgeneric7: .14, hollyberries_ground: .2, survivalmag1: .3, magazine: .4,
  dandelion_ground: .3, flatstone: .36, stone: .24, pinecone: .12, mug_metal: .13, cookingpotforgedground: .36 });
mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo);
cenario(MAPA.C.G);
// sol filtrado pela bruma: sombra macia (portão da luz: em neblina, sombra ≥ 0,9 do chão); quem traz o sol é o feixe entre as copas (nevoa3d)
luz({ metade: 14, estacao: 'outono', sol: .3, solForte: true, ganho: 1.2 });
// ---------- vida ao fundo ----------
const COELHO = bichoDoJogo('A_rabbit');
umaLuz(COELHO); sombras(COELHO);

// folhas de outono caindo devagar com o vento: recorte do desenho de folhas do chão do jogo, em forma de folha (só ambiente, longe do corpo dele)
const FOLHAS = await (async () => { const im = await new THREE.ImageLoader().loadAsync('./assets/tiles/d_floorleaves_1_11.png').catch(() => null);
  const N = 32, g = new THREE.Group(); g.userData.uid = 'efeito.folhas'; g.userData.semApoio = true; scene.add(g);
  const mats = [['#b8793a', '#7a4a22'], ['#c79a45', '#8a5f28'], ['#9c5a2c', '#5f3519']].map(([a, b]) => { const c = document.createElement('canvas'); c.width = 48; c.height = 32; const x = c.getContext('2d');
    x.beginPath(); x.moveTo(2, 16); x.bezierCurveTo(12, 0, 32, 0, 46, 16); x.bezierCurveTo(32, 32, 12, 32, 2, 16); x.clip(); x.fillStyle = a; x.fillRect(0, 0, 48, 32); if (im) { x.globalAlpha = .6; x.drawImage(im, 44, 216, 28, 17, 0, 0, 48, 32); x.globalAlpha = 1; }
    x.strokeStyle = b; x.lineWidth = 2; x.beginPath(); x.moveTo(2, 16); x.lineTo(46, 16); for (const k of [14, 24, 34]) { x.moveTo(k, 16); x.lineTo(k + 7, 7); x.moveTo(k, 16); x.lineTo(k + 7, 25); } x.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshLambertMaterial({ map: t, alphaTest: .4, side: THREE.DoubleSide }); });
  const geo = new THREE.PlaneGeometry(.13, .087), R = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  const L = Array.from({ length: N }, (_, n) => { const m = new THREE.Mesh(geo, mats[n % 3]); g.add(m); return m; });
  return (f, c) => { const t = f / 30; L.forEach((m, n) => { const r1 = R(n + 3), r2 = R(n + 57), r3 = R(n + 111), q = (t * (.42 + r3 * .25) + r1 * 3.4) % 3.4;
    m.position.set(c.x + (r1 * 7.3 % 1 - .5) * 9 + q * .35 + Math.sin(t * 1.4 + n) * .22, 3.4 - q, c.z + (r2 - .5) * 9 - q * .35 + Math.cos(t * 1.1 + n * 1.7) * .18);
    m.rotation.set(t * (1.1 + r2) + n, n * 2.1 + Math.sin(t + n) * .8, Math.sin(t * 1.7 + n) * .9);
    // nasce e some aos poucos (sem pisca na volta ao alto) e nunca passa entre ele e a câmera (+x+z)
    const dx = m.position.x - c.x, dz = m.position.z - c.z, frente = sm((dx + dz) / 1.414 + .6), lado = sm((Math.abs(dx - dz) / 1.414 - .8) / .5);
    const k = sm(q / .5) * sm((3.4 - q) / .4) * (1 - frente * (1 - lado)); m.visible = k > .01; m.scale.setScalar(Math.max(.01, k)); }); }; })();

// ---------- pontos ----------
const FRENTE = Math.PI / 4, LESTE = Math.PI / 2;
const { fechado: FE, medio: ME, aberto: AB, geral: GE } = PLANO;
const camera = (c, x, z, h, sy = .45) => camOn(c, x, z, h, sy);
const zoom = (lf, len, a, b) => a * Math.pow(b / a, sm(lf / len));
const mostra = (uid, v) => { const o = porUid(uid); if (o) o.visible = v; };
const SOLTOS = ['mcesta', 'mc4', 'mc1', 'mm1', 'mrev0', 'mrev1', 'mtig', 'mtc', 'msal', 'msal9', 't1', 't4', 't5', 't7', 'bag1'];
const cena = (...l) => { SOLTOS.forEach(u => mostra(u, l.includes(u))); ['l45', 'l46', 'l47', 'c4'].forEach(u => mostra(u, true)); };
// corpo firme (Bruno, 24/12): pose do clipe do jogo, clipes de mexer nas coisas suavizados, e a mão só anda até o alvo na hora do contato
firme({ s_lootmid: 4, s_lootlow: 3, s_forage: 3, s_making: 2, s_emoteno: 2, s_emotewavehi: 2, s_emotepainstomach: 2 }, { s_lootmid: .4, s_lootlow: .5, s_forage: .6, s_making: .5 }, ['mushroomgeneric1_hand', 'mushroomgeneric4_hand', 'hollyberries_ground']);
const C1 = P(20.4, 29, .27), C8 = P(20.8, 29, .27), C2 = P(8.5, 15.3, .27);
const E0 = encosta('s_lootlow', C1, { mao: 'R' }), E8 = encosta('s_lootlow', C8, { mao: 'R' }), E2 = encosta('s_lootlow', C2, { mao: 'R' });
const C9 = P(26.9, 24.2, .27), E9 = encosta('s_lootlow', C9, { mao: 'L' }), T1A = P(20.93, 33.8, TOCO + .13), T1B = P(21.11, 33.73, TOCO + .13), E1 = { p: P(21.18, 33.5), ry: -.2 };
// a mão encosta no chão no clipe de coletar (s_forage: direita no quadro 226, esquerda no 221), não no de pegar (para a 25 cm): o corpo fica onde ela cai no item
const CHAO = { R: [226, .17, .206], L: [221, -.084, .4] };
[[E0, C1, 'R'], [E2, C2, 'R'], [E8, C8, 'R'], [E9, C9, 'L']].forEach(([E, C, l]) => { const [, x, z] = CHAO[l], s = Math.sin(E.ry), k = Math.cos(E.ry); E.p.set(C.x - x * k - z * s, 0, C.z + x * s - z * k); });
const P3 = P(17.8, 24.2), MESA = P(19.42, 17), P5 = P(16.4, 19.4), CESTA = P(CX - .06, CZ - .03, TAMPO + .2), TRAB = P(TX, TZ, TAMPO + .05), MESA9 = P(19.42, 16.77), REV = P(19.74, 16.88, TAMPO + .09);
let ALVO = null;   // alvo da seta neste quadro (desenhada depois da câmera da tomada)
const COGR = 'mushroomgeneric1_hand', SETA = setaObjeto(), TIG = P(BX, BZ, TAMPO + .16), MESA7 = P(19.42, BZ - .1), MESA6 = P(19.47, 17.16);
// começo do clipe para a mão tocar o alvo no quadro q (contato = quadro medido do clipe)
const toca = (q, contato, vel, q0 = 0) => Math.max(0, Math.round(q - (contato - q0) / vel));
const LOW = 19, MID = 64;
const seq = (lf, f, p, ry, segs, o) => { contatos(segs.filter(([, n, op]) => /^Loot/.test(n) && op.alvo).map(([t, n, op]) => { const baixo = n === 'Loot:low', q = t + ((baixo ? LOW : MID) - (op.q0 || 0)) / op.vel; return { q, clip: baixo ? 's_lootlow' : 's_lootmid', mao: op.mao, alvo: op.alvo, ...(baixo ? {} : { antes: 28, fica: 14, depois: 24 }) }; }), lf);
  cabeca(segs.map(([t, n, op], k) => /^(Loot|Craft)/.test(n) && op.alvo ? { de: k ? t : -99, ate: segs[k + 1] ? segs[k + 1][0] + 8 : 9999, alvo: op.alvo, max: 28 } : op.cima ? { de: t, ate: segs[k + 1] ? segs[k + 1][0] + 8 : 9999, cima: op.cima } : null).filter(Boolean));
  return seqKit(lf, f, p, ry, segs, { ...o, semExpr: true }); };
let NEVOA = null;   // desenhada uma vez por quadro em `depois`: dentro da tomada, o ensaio do kit a repetia centenas de vezes (30 s no 1º quadro)
const nevoa = (f, k, p, o = {}) => { NEVOA = [k, p, o]; };   // o: ajuste da tomada (altura, clareira, feixe)
// procurar e colher (T0, T2, T8): agachado o tempo todo; em `q` a mão direita pega o cogumelo do chão
const colhe = (lf, f, E, alvo, uid, q, seta = 0, fim = 26) => { ALVO = lf >= seta && lf < q - fim ? [porUid(uid), lf - seta] : null;   // assunto pequeno no chão: seta até a mão chegar (K6)
  const t = q + 6;
  seq(lf, f, E.p, E.ry, [[0, 'Forage', { vel: 1, q0: CHAO.R[0] - q, loop: true }], [t, 'Loot:low', { vel: .8, q0: 24, mis: 18 }]], { novo: true, semGesto: true, semGiro: true });
  if (lf >= q) mostra(uid, false); maos({}, [{ q, mao: 'R', pega: COGR }]);
  [42, 200].forEach(k => { if (k < t - 6) som('bushes1', { q: k, causa: 'S', motivo: 'a mão afasta as folhas', db: -22 }); }); };

const TOMADAS = [
  // T0 gancho: procura e colhe; a câmera chega da mata até perto
  (lf, f, len, c) => { hora(8, 8.05); cena(); mostra('l46', false); mostra('c4', false); colhe(lf, f, E0, C1, 'l45', palavra(0, 'cogumelo'), -3, 44);
    const k = sm(lf / 150); nevoa(f, .15, E0.p); camera(c, lerp(E0.p.x - 1.2, E0.p.x, k), lerp(E0.p.z - 1.2, E0.p.z + .2, k), lf < 45 ? lerp(ME * 1.48, ME * 1.42, lf / 45) : zoom(Math.min(lf - 45, 34), 34, ME * 1.42, ME * .95)); },
  // T1: no toco, troca um tipo por outro
  (lf, f, len, c) => { hora(8.1, 8.15); const q1 = Math.max(22, palavra(1, 'olhar') + 8), q2 = palavra(1, 'tipos');
    cena('t5', 't7', ...(lf >= q1 ? ['t1'] : []), ...(lf < q2 ? ['t4'] : []));
    seq(lf, f, E1.p, E1.ry, [[0, 'Loot', { vel: .6, q0: Math.round(MID - .6 * q1), alvo: T1A, mao: 'L' }], [q1 + 7, 's_idle', { mis: 14, loop: true }], [toca(q2, MID, .9, 40), 'Loot', { vel: .9, q0: 40, mis: 16, alvo: T1B, mao: 'L' }], [q2 + 14, 's_idle', { mis: 18, loop: true }]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos({ L: COGR }, [{ q: q1, mao: 'L', larga: COGR }, { q: q2, mao: 'L', pega: 'mushroomgeneric4_hand' }]);
    nevoa(f, .2, E1.p, { h: .5, limpo: 3.8 }); camera(c, E1.p.x - .3, E1.p.z, zoom(lf, len, FE * 1.12, FE * .92)); },
  // T2: outro canteiro; um coelho come perto da folhagem
  (lf, f, len, c) => { hora(8.4, 8.5); cena(); colhe(lf, f, E2, C2, 'l47', palavra(2, 'sorteia'));
    COELHO.visible = true; poe(COELHO, P(7.35, 15.05), 2.36, 'rabbit_eat', f);
    nevoa(f, .15, E2.p, { feixe: .06 }); camera(c, E2.p.x, E2.p.z - .1, zoom(lf, len, ME * 1.12, ME * .9)); },
  // T3: come e passa mal
  (lf, f, len, c) => { hora(8.7, 8.9); cena(); const tm = palavra(3, 'Mal-estar') - 6, some = palavra(3, 'comer') + 6;
    seq(lf, f, P3, FRENTE, [[0, 'Eat', { vel: 1, q0: 103, loop: true }], [tm, 's_emotepainstomach', { vel: .5, q0: 26, mis: 20, cima: 30 }]], { novo: true, semGesto: true, semGiro: true });
    maos({ L: COGR }, [{ q: some, mao: 'L', larga: COGR }]);
    som('PZ_Eating', { q: some - 4, causa: 'S', motivo: 'a mordida', db: -18 });
    nevoa(f, .17, P3, { feixe: .05 }); camera(c, P3.x, P3.z, zoom(lf, len, FE * 1.08, FE * 1)); },
  // T4: pega o cogumelo da mesa, olha e guarda na cesta
  (lf, f, len, c) => { hora(9, 9.1); const q1 = Math.max(34, palavra(4, 'qual')), q2 = palavra(4, 'itens') + 4;
    cena('mcesta', 'mc4', 'mrev0', ...(lf < q1 ? ['mm1'] : []), ...(lf >= q2 - 25 ? ['mc1'] : []));
    seq(lf, f, MESA, LESTE, [[0, 's_idle', { loop: true }], [toca(q1, MID, 1, 30), 'Loot', { vel: 1, q0: 30, alvo: TRAB, mao: 'L' }], [q1 + 12, 's_read', { vel: .3, q0: 60, mis: 16 }], [toca(q2, MID, .9, 30), 'Loot', { vel: .9, q0: 30, mis: 14, alvo: CESTA, mao: 'L' }], [q2 + 24, 's_idle', { mis: 16, loop: true }]], { novo: true, semGesto: true, semGiro: true });
    maos({}, [{ q: q1, mao: 'L', pega: COGR }, { q: q2 - 25, mao: 'L', larga: COGR }]);   // assim que a mão chega: parado na borda, atravessava o vime
    nevoa(f, .13, MESA, { feixe: .07 }); camera(c, MESA.x + .3, MESA.z, zoom(lf, len, ME * 1.03, ME * .9)); },
  // T5: lê a revista diante da barraca
  (lf, f, len, c) => { hora(9.2, 9.4); cena('mcesta', 'mc4', 'mc1');
    seq(lf, f, P5, FRENTE, [[0, 'Read:book', { vel: .7, q0: 20, loop: true }]], { novo: true, semGesto: true, semGiro: true });
    maos({ L: 'magazine' }); som('player_reading_book_page_flip_01', { q: 124, causa: 'S', motivo: 'vira a página', db: -18 });
    nevoa(f, .05, P5); camera(c, P5.x, P5.z, zoom(lf, len, FE * 1.25, FE)); },
  // T6: do alto: tira da cesta, vê e devolve
  (lf, f, len, c) => { hora(9.45, 9.5); const q1 = Math.max(34, palavra(6, 'venenoso')), q2 = palavra(6, 'guardados');
    cena('mcesta', 'mc4', 'mrev1', ...(lf < q1 || lf >= q2 - 20 ? ['mc1'] : []));
    seq(lf, f, MESA6, LESTE, [[0, 'Loot', { vel: 1, q0: 30, alvo: CESTA, mao: 'R' }], [q1 + 10, 's_read', { vel: .5, q0: 60, mis: 16 }], [toca(q2, MID, .9, 30), 'Loot', { vel: .9, q0: 30, mis: 14, alvo: CESTA, mao: 'R' }], [q2 + 14, 's_idle', { mis: 16, loop: true }]], { novo: true, semGesto: true, semGiro: true });
    maos({}, [{ q: q1, mao: 'R', pega: COGR }, { q: q2 - 20, mao: 'R', larga: COGR }]);
    som('PZ_OpenBag', { q: 8, causa: porUid('mcesta'), motivo: 'a mão entra na cesta', db: -20 });
    nevoa(f, .13, MESA, { h: .5, feixe: .07 }); camera(c, MESA.x + .35, MESA.z + .1, zoom(lf, len, ME * 1.54, ME * 1.39), .5); },
  // T7: monta a salada na tigela e recusa
  (lf, f, len, c) => { hora(9.6, 9.7); const qs = palavra(7, 'aparecer') - 4, tn = cabe(palavra(7, 'não') - 14, 's_emoteno', len, 1), q1 = palavra(7, 'Monte') + 14;
    cena('mcesta', 'mc4', ...(lf >= qs ? ['msal'] : lf >= q1 - 13 ? ['mtig', 'mtc'] : ['mtig']));
    seq(lf, f, MESA7, LESTE, [[0, 's_read', { vel: .4, q0: 60 }], [toca(q1, MID, 1, 30), 'Loot', { vel: 1, q0: 30, mis: 14, alvo: TIG, mao: 'R' }], [q1 + 7, 'Craft', { vel: 1, mis: 14, loop: true, alvo: TIG, mao: 'R' }], [Math.min(qs + 6, tn - 12), 's_idle', { mis: 18, loop: true }], [tn, 's_emoteno', { vel: 1, mis: 16 }]], { novo: true, semGesto: true, semGiro: true });
    maos({ R: COGR }, [{ q: q1 - 13, mao: 'R', larga: COGR }]);
    som('player_cooking_add_item_in_recipe_01', { q: q1 - 13, causa: porUid('mtig'), motivo: 'o cogumelo entra na tigela', db: -18 });
    nevoa(f, .1, MESA7); camera(c, MESA7.x + .1, MESA7.z, zoom(lf, len, FE * .92, FE * .8)); },
  // T8: de volta ao canteiro: cada achado treina a Coleta
  (lf, f, len, c) => { hora(9.8, 9.85); cena(); mostra('l45', false); mostra('c4', false); colhe(lf, f, E8, C8, 'l46', palavra(8, 'achado'));
    nevoa(f, .16, E8.p, { manchas: .6 }); camera(c, E8.p.x, E8.p.z + .1, zoom(lf, len, ME * 1.14, ME * .9)); },
  // T9: chega ao pé do azevinho, procura no chão, pega a baga e se levanta olhando para ela
  (lf, f, len, c) => { hora(9.87, 9.92); cena('bag1'); mostra('l320', false); const q = palavra(9, 'Eles') + 4, t = q + 6; ALVO = lf >= q - 130 && lf < q - 24 ? [porUid('bag1'), lf - q + 130] : null;
    seq(lf, f, E9.p, E9.ry, [[0, 's_idle', { loop: true }], [6, 'Forage', { vel: .8, q0: CHAO.L[0] - (q - 6) * .8, mis: 64, loop: true, cima: 14 }], [t, 'Loot:low', { vel: .8, q0: 24, mis: 12 }], [q + 28, 's_read', { vel: .3, q0: 60, mis: 28, loop: true }]], { novo: true, semGesto: true, semGiro: true });
    if (lf >= q) mostra('bag1', false); maos({}, [{ q, mao: 'L', pega: 'hollyberries_ground' }]);
    [60, 190].forEach(k => som('bushes1', { q: k, causa: 'S', motivo: 'a mão afasta as folhas', db: -22 }));
    nevoa(f, .12, E9.p); camera(c, E9.p.x + .3, E9.p.z + .1, zoom(lf, len, FE * 1.2, FE * 1.12)); },
  // T10: pousa a revista, pergunta e acena; a câmera sobe até o acampamento inteiro
  (lf, f, len, c) => { hora(9.95, 10); const q1 = Math.max(36, palavra(10, 'antes')), tm = cabe(palavra(10, 'Manda') - 6, 's_emotewavehi', len);
    cena('mcesta', 'mc4', 'mc1', 'msal9', ...(lf >= q1 ? ['mrev1'] : []));
    seq(lf, f, MESA9, lerp(LESTE, FRENTE, sm((lf - q1 - 26) / 26)), [[0, 's_idle', { loop: true }], [toca(q1 - 2, MID, 1, 30), 'Loot', { vel: 1, q0: 30, mis: 16, alvo: REV, mao: 'L' }], [q1 + 12, 's_idle', { mis: 16, loop: true }], [tm, 's_emotewavehi', { mis: 24 }]], { novo: true, semGesto: true, semGiro: true, ancora: true });
    maos({ L: 'survivalmag1' }, [{ q: q1, mao: 'L', larga: 'survivalmag1' }]);
    if (lf >= tm) aceno();
    nevoa(f, .1, MESA); camera(c, MESA.x + .2, MESA.z + .1, lf < len - 70 ? zoom(lf, len - 70, FE * 1.47, FE * 1.36) : lerp(FE * 1.36, AB * 1.3, sm((lf - len + 70) / 66))); },
];
const F0 = window.__CUTS[0], F1 = window.__CUTS[10];   // a manhã abre do começo ao fim do vídeo
rodar(TOMADAS.map(fn => (lf, f, len, c) => { ALVO = null; aceno(); fn(lf, f, len, c); FOLHAS(f, S.g.position); }), { depois: f => { if (NEVOA) { const [k, p, o] = NEVOA, a = sm((f - F0) / (F1 - F0)); nevoa3d(f, { k: k * 2.8, centro: p, h: lerp(.75, .5, a), limpo: 2.4, longe: lerp(.62, .34, a), manchas: lerp(.6, .9, a), feixe: lerp(.08, .1, a), ...o }); } SETA(...(ALVO || [null, 0])); }, antes: f => { nevoa3d(f, null); luzOpcoes().sol = lerp(.16, .18, sm((f - F0) / (F1 - F0))); COELHO.visible = false; MAPA.atualizar?.(f); CL2.vento(f, .7, { C: [MAPA.C, MAPA.lugar].filter(Boolean), nuvens: false }); } });
window.__E64 = { TIG, REV, TRAB, CESTA, T1A, T1B, C1, C2, C8, P, porUid, THREE, S, scene, PZ, MAPA, E0, E1, E2, E8, MESA };
