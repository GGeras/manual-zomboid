// EP 36 — Armadilhas (B42.22) — FINAL; v3 (05/12, pedido do Jose): tudo na floresta() (cenario.floresta), com as armadilhas ORIGINAIS do jogo
// (constructedobjects_01, pares aberta/fechada de media/lua/server/Traps/TrapDefinition.lua). Animais e iscas = ícones do jogo (não há modelo 3D).
import { THREE, PZ, pose, S, Z, zWalk, light, waves, U } from './engine.js';
import { run } from './ep3d.js';
import { floresta, camOn, rota, VEL, clima, tileLuz } from './cenarios.js';
import { aberturaZumbi, armadilhaJogo, iconeChao, noChao, pulinho, bichoVem, sombraBicho, sumirAosPoucos, PARA_CAM } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;
const LIVRE = []; for (let i = -4; i <= 4; i++) for (let j = -3; j <= 4; j++) LIVRE.push([i, j]);
// floresta() já vem com a mata viva (vento, passarinho, luz da copa, luar): cenarios.js. Armadilhas e bichos: animacoes.js
const F = floresta(150, 150, { livre: LIVRE }), C = F.C, A = (i, j) => C.at(i, j);
const SY = .62;

const ARM = [];
const armadilha = (tipo, i, j) => { const t = armadilhaJogo(C, tipo, i, j); ARM.push(t); return t; };
const GAIOLA = armadilha('gaiola', 0, 0), CAIXA = armadilha('caixa', -1.2, 1.2), LACO = armadilha('laco', 1.2, -1.2);
const GRAVETOS = armadilha('gravetos', 1.2, -1.2);

// ícones do jogo no chão (animal, isca, ratoeira)
const ICO = [];
const ico = (nome, s) => { const m = iconeChao(nome, s); ICO.push(m); return m; };
const em = (m, i, j, y, k) => noChao(m, C, i, j, y, k);
const COELHO = ico('Item_Rabbit', .55), COELHO2 = ico('Item_Rabbit', .42), ESQUILO = ico('Item_Squirrel', .55), RATO = ico('Item_Mouse', .42);
const CENOURA = ico('Item_Carrots', .38), AMENDOIM = ico('Item_Peanut', .42), QUEIJO = ico('Item_Cheese', .36), RATOEIRA = ico('Item_Mousetrap', .6);
const REPOLHO = ico('Item_Cabbage', .42), PODRE = ico('Item_CabbageRotten', .42);
const SOMBRAS = [COELHO, COELHO2, ESQUILO, RATO].map(sombraBicho);
const pulo = pulinho;
const vem = (m, k, a, b, i0, j0, i1, j1) => bichoVem(m, C, k, a, b, i0, j0, i1, j1);
const sumir = o => sumirAosPoucos(S, o);

const base = (f, noite = false) => { sumir(1); light(noite ? 'dark' : 'day'); tileLuz(noite ? new THREE.Color(.76, .85, 1.21) : new THREE.Color(1.31, 1.31, 1.24));
  clima(noite ? '' : 'sol', noite ? 0 : .5); C.show(); F.vida(f, noite ? .25 : 1, noite); ARM.forEach(t => t.off()); ICO.forEach(m => { m.visible = false; }); pose(S, { vis: false }); };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const virado = (i, j, ti, tj) => { const a = A(i, j), b = A(ti, tj); return { x: a.x, z: a.z, ry: face(a.x, a.z, b.x, b.z) }; };
const andar = (de, para, lf) => { const a = A(...de), b = A(...para), q = rota([[a.x, a.z], [b.x, b.z]], lf / 30, VEL.s_walk); clip(q.fim ? 's_idle' : 's_walk', lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const cam = (c, i, j, h, sy = SY) => { const p = A(i, j); camOn(c, p.x, p.z, h, sy, .4); };

// o laço da última cena fica no centro da fila
const LACO_C = armadilha('laco', 0, 0);
const TOMADAS = [
  // 0 — armadilha armada; ele vai embora e só então o coelho entra: a porta fecha
  (lf, f, len, c) => { base(f); const k = lf / len; andar([.35, -1.35], [-3.6, -5.6], Math.max(0, lf - len * .04)); sumir(clamp((.53 - k) / .16)); if (k > .53) pose(S, { vis: false });
    const pego = vem(COELHO, k, .56, .82, -3.4, -.6, -.35, .35); GAIOLA.set(pego); if (pego) COELHO.visible = false; else em(CENOURA, .15, .15, .22);
    cam(c, 0, 0, lerp(9.5, 7, easeOut(clamp(k)))); },
  // 1 — cada animal com a sua isca: gaiola + coelho + cenoura · caixa + esquilo + manteiga de amendoim · ratoeira + rato + queijo
  (lf, f, len, c) => { base(f); const k = lf / len;
    CAIXA.set(false); GAIOLA.set(false); em(RATOEIRA, 1.2, -1.2, .22);
    if (k > .27) { em(CENOURA, -.9, 1.5, .25); vem(COELHO, k, .27, .38, -2.8, 2.8, -.7, 2.05); }
    if (k > .5) { em(AMENDOIM, .3, .3, .25); vem(ESQUILO, k, .5, .6, -.4, 3, .55, .95); }
    if (k > .74) { em(QUEIJO, 1.5, -.9, .27); vem(RATO, k, .74, .84, 3.4, .2, 1.95, -.55); }
    cam(c, 0, 0, lerp(10.6, 9.8, easeOut(clamp(k))), .62); },
  // 2 — isca fresca: ele agachado na armadilha; o repolho apodrece antes, a cenoura aguenta
  (lf, f, len, c) => { base(f); const k = lf / len; GAIOLA.set(false); CAIXA.set(false); clip('s_lootlow', lf, virado(1.45, -.2, 0, 0));
    const podre = clamp((k - .52) / .14); em(REPOLHO, -.9, 1.55, .3, 1 - podre); em(PODRE, -.9, 1.55, .3, podre); if (k > .66) em(CENOURA, .2, .3, .3);
    cam(c, .2, .05, lerp(10, 9.4, easeOut(clamp(k)))); },
  // 3 — noite: os animais só aparecem agora e vão até as armadilhas
  (lf, f, len, c) => { base(f, true); F.luar(.345); const k = lf / len; GAIOLA.set(false); CAIXA.set(false); LACO.set(false);
    vem(COELHO, k, .12, .5, -4, .4, -.7, .6); vem(ESQUILO, k, .3, .68, -2.2, 3.8, -.6, 1.9); vem(COELHO2, k, .45, .85, 4, -.2, 1.8, -.6);
    cam(c, 0, 0, lerp(11, 9.8, easeOut(clamp(k)))); },
  // 4 — o lugar manda: mata fechada, vários bichos em volta das armadilhas
  (lf, f, len, c) => { base(f); const k = lf / len; GAIOLA.set(false); LACO.set(false); CAIXA.set(false);
    vem(COELHO, k, .05, .4, -4, -1.5, -1.2, .1); vem(COELHO2, k, .18, .55, 3.5, 2.5, .9, 1.2); vem(ESQUILO, k, .1, .45, .5, -4, -.2, -1.8);
    cam(c, 0, 0, lerp(8, 12.5, easeOut(clamp(k)))); },
  // 5 — subiu de nível: recolhe a armadilha (ela some) e coloca de novo (volta)
  (lf, f, len, c) => { base(f); const k = lf / len; clip('s_lootlow', lf, virado(1.45, -.2, 0, 0)); if (k < .45 || k > .68) GAIOLA.set(false);
    cam(c, .4, .2, 6); },
  // 6 — capturou: coelho na armadilha fechada, ele recolhe; a isca foi junto, coloca outra
  (lf, f, len, c) => { base(f); const k = lf / len; clip('s_lootlow', lf, virado(1.45, -.2, 0, 0)); GAIOLA.set(k < .34);
    if (k > .1 && k < .45) em(COELHO, .1, .1, lerp(.45, 1.25, easeOut(clamp((k - .1) / .25))), 1 - clamp((k - .37) / .08));
    if (k > .64) em(CENOURA, .15, .15, lerp(.8, .22, easeOut(clamp((k - .64) / .14))));
    cam(c, .65, -.05, 6.4); },
  // 7 — o bicho preso faz barulho: a armadilha treme, ondas de som e zumbis saindo do mato
  (lf, f, len, c) => { base(f, true); F.luar(.22); const k = lf / len; GAIOLA.set(true); GAIOLA.treme(Math.sin(lf * 1.9) * .035 * (Math.sin(lf / 7) > -.2 ? 1 : 0));
    em(COELHO, .05, .05, .95 + pulo(lf / 9, .08)); waves(GAIOLA.p.x, GAIOLA.p.z, lf - 6, { period: 16, maxR: 5 });
    [[1, -6.5, 1.5], [4, -1, -6.5], [7, -5.5, -4]].forEach(([z, i, j], n) => { const u = clamp((k - .2 - n * .07) / .9); if (k < .2 + n * .07) return;
      const a = A(i, j), x = lerp(a.x, GAIOLA.p.x, u * .55), zz = lerp(a.z, GAIOLA.p.z, u * .55); zWalk(Z[z], n, f, x, zz, face(a.x, a.z, GAIOLA.p.x, GAIOLA.p.z), .7); PZ.apoiar(Z[z], 0); });
    cam(c, -1, -1, lerp(8, 10.5, easeOut(clamp(k)))); },
  // 8 — qual você monta? caixa · (laço) · gravetos lado a lado, ele olhando
  (lf, f, len, c) => { base(f); CAIXA.set(false); LACO_C.set(false); GRAVETOS.set(false); clip('s_idle', lf, virado(-2.1, -2.1, 0, 0));
    cam(c, -.3, -.3, lerp(10.8, 10, easeOut(clamp(lf / len)))); }
];
window.EP.abertura = aberturaZumbi;
// sombra acompanha o bicho visível
run(TOMADAS.map(t => (lf, f, len, c) => { t(lf, f, len, c); SOMBRAS.forEach(s => s()); }));
