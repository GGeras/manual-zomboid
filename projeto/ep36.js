// EP 36 — Armadilhas (B42.22) — RASCUNHO v3 (05/12, pedido do Jose): tudo na floresta() (cenario.floresta), com as armadilhas ORIGINAIS do jogo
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

// ---- ambientação (05/12, pedido do Jose: mata mais viva e fiel ao jogo) — só no EP36, floresta() intacta; sprites originais ----
const R = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const VENTO = [];
const planta = (n, i, j, esc = 1, vento = 0) => { const m = C.placa(n, i, j); m.scale.set(esc * (R(i * 7 + j) < .5 ? -1 : 1), esc, 1); if (vento) VENTO.push({ m, q: m.quaternion.clone(), a: vento, f: R(i + j * 3) * 6 }); return m; };
// corredor das armadilhas livre: nada entre a câmera e a fila (diagonal |i + j| < 1,6 com |i - j| < 4)
const livre = (i, j) => !(i + j > -1.7 && i + j < 3.1 && Math.abs(i - j) < 4.6) && Math.hypot(i, j) > 1.9;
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
// sombra redonda sob os bichos
const sombra = () => { const m = prop(new THREE.Mesh(new THREE.CircleGeometry(.2, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: .32, depthWrite: false }))); m.renderOrder = 1; return m; };

// armadilha em um ponto: set(true) = fechada
const ARM = [];
const armadilha = (aberta, fechada, i, j) => { const a = C.placa('constructedobjects_01_' + aberta, i, j), b = C.placa('constructedobjects_01_' + fechada, i, j);
  const t = { i, j, p: A(i, j), set(f = false) { a.visible = !f; b.visible = f; return t; }, off() { a.visible = b.visible = false; }, treme(k) { b.position.x = b.userData.x + k; } };
  b.userData.x = b.position.x; ARM.push(t); return t; };
const GAIOLA = armadilha(8, 9, 0, 0), CAIXA = armadilha(4, 5, -1.2, 1.2), LACO = armadilha(16, 17, 1.2, -1.2);
const GRAVETOS = armadilha(13, 12, 1.2, -1.2);

// ícones do jogo no chão (animal, isca, ratoeira)
const ICO = [];
// o ícone respeita a profundidade (quem está na frente tampa): é puxado para a câmera só o bastante para ficar à frente da armadilha
const PARA_CAM = new THREE.Vector3(1, .82, 1).normalize().multiplyScalar(.8);
const ico = (nome, s = .55) => { const m = prop(PZ.icon3d(nome, s)); m.material.depthTest = true; m.material.alphaTest = .05; m.renderOrder = 3; ICO.push(m); return m; };
const em = (m, i, j, y = .3, k = 1) => { const p = A(i, j); m.visible = k > .01; m.position.set(p.x, y, p.z).add(PARA_CAM); m.material.opacity = clamp(k); m.material.transparent = true; return m; };
const COELHO = ico('Item_Rabbit'), COELHO2 = ico('Item_Rabbit', .42), ESQUILO = ico('Item_Squirrel'), RATO = ico('Item_Mouse', .42);
const CENOURA = ico('Item_Carrots', .38), AMENDOIM = ico('Item_Peanut', .42), QUEIJO = ico('Item_Cheese', .36), RATOEIRA = ico('Item_Mousetrap', .6);
const REPOLHO = ico('Item_Cabbage', .42), PODRE = ico('Item_CabbageRotten', .42);
const SOMBRAS = [[COELHO, sombra()], [COELHO2, sombra()], [ESQUILO, sombra()], [RATO, sombra()]];
// passarinho ciscando no fundo: pula de leve e muda de lado
const PASSARO = ico('Item_Bird', .3);
const pulo = (t, h = .22) => Math.abs(Math.sin(t * Math.PI)) * h;
// animal que vem pulando de (i0, j0) até (i1, j1) entre os momentos a e b (0..1 da cena)
const vem = (m, k, a, b, i0, j0, i1, j1) => { if (k < a) { m.visible = false; return false; } const u = clamp((k - a) / (b - a)); em(m, lerp(i0, i1, u), lerp(j0, j1, u), .3 + (u < 1 ? pulo(u * 4) : 0)); return u >= 1; };

// luar na clareira: mancha de luz suave no chão (dá contraste à noite sem clarear a mata)
const LUAR = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const m = prop(new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: '#8fa8ff', transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false })));
  const p = A(0, 0); m.position.set(p.x, .05, p.z); m.renderOrder = 1; return m; })();
// luz filtrada pela copa (05/12, final: leve reforço de imersão, nada do que existia muda): manchas de sol no chão de dia e fachos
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
// ele some aos poucos ao entrar no mato (com a voz real a cena ficou curta: sem isto ele sumia de uma vez, ainda no quadro)
const sumir = o => S.g.traverse(m => { if (!m.material) return; [].concat(m.material).forEach(x => { x.userData.op ??= [x.transparent, x.opacity]; const [t, v] = x.userData.op; x.transparent = o < 1 || t; x.opacity = v * o; }); });
const base = (f, noite = false) => { sumir(1); light(noite ? 'dark' : 'day'); tileLuz(noite ? new THREE.Color(.76, .85, 1.21) : new THREE.Color(1.31, 1.31, 1.24));
  clima(noite ? '' : 'sol', noite ? 0 : .5); C.show(); F.vida(f, noite ? .25 : 1); LUAR.visible = noite; copa(f, noite); ARM.forEach(t => t.off()); ICO.forEach(m => { m.visible = false; }); pose(S, { vis: false }); vento(f);
  if (!noite) { const t = f / 30, p = Math.floor(t / 1.6); em(PASSARO, -2.5 + R(p) * 1.1 + (R(p + 1) - R(p)) * .3, -2.3 - R(p + 9) * .9, .17 + (t % 1.6 < .25 ? pulo((t % 1.6) * 4, .16) : 0)); } };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const virado = (i, j, ti, tj) => { const a = A(i, j), b = A(ti, tj); return { x: a.x, z: a.z, ry: face(a.x, a.z, b.x, b.z) }; };
const andar = (de, para, lf) => { const a = A(...de), b = A(...para), q = rota([[a.x, a.z], [b.x, b.z]], lf / 30, VEL.s_walk); clip(q.fim ? 's_idle' : 's_walk', lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const cam = (c, i, j, h, sy = SY) => { const p = A(i, j); camOn(c, p.x, p.z, h, sy, .4); };

// o laço da última cena fica no centro da fila
const LACO_C = armadilha(16, 17, 0, 0);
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
  (lf, f, len, c) => { base(f, true); LUAR.material.opacity = .345; const k = lf / len; GAIOLA.set(false); CAIXA.set(false); LACO.set(false);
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
  (lf, f, len, c) => { base(f, true); LUAR.material.opacity = .22; const k = lf / len; GAIOLA.set(true); GAIOLA.treme(Math.sin(lf * 1.9) * .035 * (Math.sin(lf / 7) > -.2 ? 1 : 0));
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
run(TOMADAS.map(t => (lf, f, len, c) => { t(lf, f, len, c); SOMBRAS.forEach(([m, s]) => { s.visible = m.visible && m.position.y < .9; if (s.visible) { s.position.copy(m.position).sub(PARA_CAM); s.position.y = .04; } }); }));
