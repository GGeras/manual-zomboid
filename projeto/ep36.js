// EP 36 — Armadilhas (B42.22) — RASCUNHO v2 (05/12, pedido do Jose): tudo na floresta() (cenario.floresta), com as armadilhas ORIGINAIS do jogo
// (constructedobjects_01, pares aberta/fechada de media/lua/server/Traps/TrapDefinition.lua). Animais e iscas = ícones do jogo (não há modelo 3D).
import { THREE, PZ, pose, S, Z, zWalk, light, waves, prop, U } from './engine.js';
import { run } from './ep3d.js';
import { floresta, camOn, rota, VEL, clima, tileLuz } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;
S.g.traverse(o => { o.renderOrder = 2; });
const LIVRE = []; for (let i = -4; i <= 4; i++) for (let j = -3; j <= 4; j++) LIVRE.push([i, j]);
const F = floresta(150, 150, { livre: LIVRE }), C = F.C, A = (i, j) => C.at(i, j);
const SY = .62;

// armadilha em um ponto: set(true) = fechada
const ARM = [];
const armadilha = (aberta, fechada, i, j) => { const a = C.placa('constructedobjects_01_' + aberta, i, j), b = C.placa('constructedobjects_01_' + fechada, i, j);
  const t = { i, j, p: A(i, j), set(f = false) { a.visible = !f; b.visible = f; return t; }, off() { a.visible = b.visible = false; }, treme(k) { b.position.x = b.userData.x + k; } };
  b.userData.x = b.position.x; ARM.push(t); return t; };
const GAIOLA = armadilha(8, 9, 0, 0), CAIXA = armadilha(4, 5, -1.2, 1.2), LACO = armadilha(16, 17, 1.2, -1.2);
const GRAVETOS = armadilha(13, 12, 1.2, -1.2);

// ícones do jogo no chão (animal, isca, ratoeira)
const ICO = [];
const ico = (nome, s = .55) => { const m = prop(PZ.icon3d(nome, s)); ICO.push(m); return m; };
const em = (m, i, j, y = .3, k = 1) => { const p = A(i, j); m.visible = k > .01; m.position.set(p.x, y, p.z); m.material.opacity = clamp(k); m.material.transparent = true; return m; };
const COELHO = ico('Item_Rabbit'), COELHO2 = ico('Item_Rabbit', .42), ESQUILO = ico('Item_Squirrel'), RATO = ico('Item_Mouse', .42);
const CENOURA = ico('Item_Carrots', .38), AMENDOIM = ico('Item_PeanutButter', .38), QUEIJO = ico('Item_Cheese', .36), RATOEIRA = ico('Item_Mousetrap', .6);
const REPOLHO = ico('Item_Cabbage', .42), PODRE = ico('Item_CabbageRotten', .42);
const pulo = (t, h = .22) => Math.abs(Math.sin(t * Math.PI)) * h;
// animal que vem pulando de (i0, j0) até (i1, j1) entre os momentos a e b (0..1 da cena)
const vem = (m, k, a, b, i0, j0, i1, j1) => { if (k < a) { m.visible = false; return false; } const u = clamp((k - a) / (b - a)); em(m, lerp(i0, i1, u), lerp(j0, j1, u), .3 + (u < 1 ? pulo(u * 4) : 0)); return u >= 1; };

// luar na clareira: mancha de luz suave no chão (dá contraste à noite sem clarear a mata)
const LUAR = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const m = prop(new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: '#8fa8ff', transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false })));
  const p = A(0, 0); m.position.set(p.x, .05, p.z); m.renderOrder = 1; return m; })();
const base = (f, noite = false) => { light(noite ? 'dark' : 'day'); tileLuz(noite ? new THREE.Color(.76, .85, 1.21) : new THREE.Color(1.31, 1.31, 1.24));
  clima(noite ? '' : 'sol', noite ? 0 : .5); C.show(); F.vida(f, noite ? .25 : 1); LUAR.visible = noite; ARM.forEach(t => t.off()); ICO.forEach(m => { m.visible = false; }); pose(S, { vis: false }); };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const virado = (i, j, ti, tj) => { const a = A(i, j), b = A(ti, tj); return { x: a.x, z: a.z, ry: face(a.x, a.z, b.x, b.z) }; };
const andar = (de, para, lf) => { const a = A(...de), b = A(...para), q = rota([[a.x, a.z], [b.x, b.z]], lf / 30, VEL.s_walk); clip(q.fim ? 's_idle' : 's_walk', lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const cam = (c, i, j, h, sy = SY) => { const p = A(i, j); camOn(c, p.x, p.z, h, sy, .4); };

// o laço da última cena fica no centro da fila
const LACO_C = armadilha(16, 17, 0, 0);
const TOMADAS = [
  // 0 — armadilha armada; ele vai embora e só então o coelho entra: a porta fecha
  (lf, f, len, c) => { base(f); const k = lf / len; andar([.9, .9], [-5.5, -5.5], Math.max(0, lf - len * .06)); if (k > .6) pose(S, { vis: false });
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
  (lf, f, len, c) => { base(f); const k = lf / len; GAIOLA.set(false); CAIXA.set(false); clip('s_lootlow', lf, virado(1.25, .55, 0, 0));
    const podre = clamp((k - .52) / .14); em(REPOLHO, -.9, 1.55, .3, 1 - podre); em(PODRE, -.9, 1.55, .3, podre); if (k > .66) em(CENOURA, .2, .3, .3);
    cam(c, -.2, .45, lerp(9.2, 8.4, easeOut(clamp(k)))); },
  // 3 — noite: os animais só aparecem agora e vão até as armadilhas
  (lf, f, len, c) => { base(f, true); LUAR.material.opacity = .345; const k = lf / len; GAIOLA.set(false); CAIXA.set(false); LACO.set(false);
    vem(COELHO, k, .12, .5, -4, .4, -.7, .6); vem(ESQUILO, k, .3, .68, -2.2, 3.8, -.6, 1.9); vem(COELHO2, k, .45, .85, 4, -.2, 1.8, -.6);
    cam(c, 0, 0, lerp(11, 9.8, easeOut(clamp(k)))); },
  // 4 — o lugar manda: mata fechada, vários bichos em volta das armadilhas
  (lf, f, len, c) => { base(f); const k = lf / len; GAIOLA.set(false); LACO.set(false); CAIXA.set(false);
    vem(COELHO, k, .05, .4, -4, -1.5, -1.2, .1); vem(COELHO2, k, .18, .55, 3.5, 2.5, .9, 1.2); vem(ESQUILO, k, .1, .45, .5, -4, -.2, -1.8);
    cam(c, 0, 0, lerp(8, 12.5, easeOut(clamp(k)))); },
  // 5 — subiu de nível: recolhe a armadilha (ela some) e coloca de novo (volta)
  (lf, f, len, c) => { base(f); const k = lf / len; clip('s_lootlow', lf, virado(1.15, .5, 0, 0)); if (k < .45 || k > .68) GAIOLA.set(false);
    cam(c, .4, .2, 6); },
  // 6 — capturou: coelho na armadilha fechada, ele recolhe; a isca foi junto, coloca outra
  (lf, f, len, c) => { base(f); const k = lf / len; clip('s_lootlow', lf, virado(1.15, .5, 0, 0)); GAIOLA.set(k < .34);
    if (k > .1 && k < .45) em(COELHO, .1, .1, lerp(.45, 1.25, easeOut(clamp((k - .1) / .25))), 1 - clamp((k - .37) / .08));
    if (k > .64) em(CENOURA, .15, .15, lerp(.8, .22, easeOut(clamp((k - .64) / .14))));
    cam(c, .4, .2, 6); },
  // 7 — o bicho preso faz barulho: a armadilha treme, ondas de som e zumbis saindo do mato
  (lf, f, len, c) => { base(f, true); LUAR.material.opacity = .22; const k = lf / len; GAIOLA.set(true); GAIOLA.treme(Math.sin(lf * 1.9) * .035 * (Math.sin(lf / 7) > -.2 ? 1 : 0));
    em(COELHO, .05, .05, .95 + pulo(lf / 9, .08)); waves(GAIOLA.p.x, GAIOLA.p.z, lf - 6, { period: 16, maxR: 5 });
    [[1, -6.5, 1.5], [4, -1, -6.5], [7, -5.5, -4]].forEach(([z, i, j], n) => { const u = clamp((k - .2 - n * .07) / .9); if (k < .2 + n * .07) return;
      const a = A(i, j), x = lerp(a.x, GAIOLA.p.x, u * .55), zz = lerp(a.z, GAIOLA.p.z, u * .55); zWalk(Z[z], n, f, x, zz, face(a.x, a.z, GAIOLA.p.x, GAIOLA.p.z), .7); PZ.apoiar(Z[z], 0); });
    cam(c, -1, -1, lerp(8, 10.5, easeOut(clamp(k)))); },
  // 8 — qual você monta? caixa · (laço) · gravetos lado a lado, ele olhando
  (lf, f, len, c) => { base(f); CAIXA.set(false); LACO_C.set(false); GRAVETOS.set(false); clip('s_idle', lf, virado(-1.7, -1.7, 0, 0));
    cam(c, -.3, -.3, lerp(10.8, 10, easeOut(clamp(lf / len)))); }
];
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
