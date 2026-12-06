// EP 37 — Costura (B42.22) — RASCUNHO v2 (05/12): cenas animadas por tema. Lugar fixo: a sala/cozinha de casaDentro() (EP33/EP35).
// LUZ = a do EP35 (Jose, 04/12: "iluminação da casa MUITO FORTE"): sem abajur (poça laranja, brilho e PointLight), só as janelas; e o tileLuz('#b0a594') vem DEPOIS de TARDE.set()
// (luzInterior().set já chama tileLuz por dentro e sobrescrevia o do episódio).
// 0 zumbi ataca, furo na jaqueta · 1 camadas somam · 2 segura e fura · 3 agulha, linha, tecido · 4 couro > jeans > pano · 5 costura sobe · 6 remendar × acolchoar · 7 restaura · 8 um remendo por parte · 9 CTA
import { THREE, PZ, pose, S, Z, light, puff, scene, flashAt, U } from './engine.js';
import { run } from './ep3d.js';
import { casaDentro, luzInterior, tileLuz, camOn, clima, clarao, rota, VEL } from './cenarios.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], hora: 'tarde', frestas: true });
S.g.traverse(o => { o.renderOrder = 2; });

// ícones do jogo em sprite (sem modelo 3D extraído), por baixo do personagem
const sprite = (icon, tam) => { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  window.__TILES.push(new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => res(); im.src = './assets/items/' + icon + '.png'; }));
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); m.scale.set(tam, tam, 1); m.renderOrder = 1; m.visible = false; scene.add(m); return m; };
const SP = [];
const spr = (icon, tam = .4) => { const m = sprite(icon, tam); m.userData.tam = tam; SP.push(m); return m; };
const pos = (m, x, y, z, k = 1) => { m.visible = k > 0; m.position.set(x, y, z); const s = m.userData.tam * Math.max(k, .001); m.scale.set(s, s, 1); };
const pop = (lf, ini, dur = 8) => clamp((lf - ini) / dur);                    // 0→1
const ovr = k => { k = clamp(k); return 1 + Math.sin(k * Math.PI) * .35 - (1 - k) * 0; };   // salto ao entrar
const JAQ = spr('Item_JacketGreen', .5), JAQ2 = spr('Item_JacketGreen', .5), COURO = spr('Item_JacketLeatherBrown', .5);
const AGULHA = spr('Item_Needle', .32), LINHA = spr('Item_Thread', .32), PANO = spr('Item_ClothStripsBundle', .36), JEANS = spr('Item_DenimStrips', .36), TIRA = spr('Item_LeatherStrips', .36);
const BOTA = spr('Item_BootsHiking', .42), LUVA = spr('Item_GlovesLeatherBrown', .36), CAIXA = spr('Item_SewingBox', .4);
const FURO = spr('Item_JacketBlack', .1);   // marcador do furo (escuro); trocado por remendo nas cenas 5-8

const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: .8, clip: [name, lf, o.loop !== false, o.up] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0); };
const zClip = (z, name, lf, o = {}) => { pose(z, Object.assign({ clip: [name, lf, o.loop !== false] }, o)); PZ.apoiar(z, 0); };
const andar = (pts, lf, nome = 's_walk', vel = VEL.s_walk) => { const q = rota(pts, lf / 30, vel); clip(q.fim ? 's_idle' : nome, lf, { x: q.x, z: q.z, ry: q.ry }); return q; };
const p01 = (lf, len) => lf / Math.max(len, 1);
const SY = .62;
const brilho = (x, y, z, a, cor = '#ffe2c0') => flashAt(x, y, z, cor, Math.max(0, 1.6 - a * .12), 3.5);   // clarão curto que apaga em ~13 quadros

// ---------- luz (a do EP35) ----------
const limpa = () => { TARDE.off(); clima('', 0); clarao(0); SP.forEach(m => { m.visible = false; }); };
const dentro = f => { limpa(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#b0a594'); };

// ---------- pontos (cozinha/sala, como no EP35) ----------
const BANC = K(7.0, 1.25), PE = K(6.1, 1.45), VERB = K(7.4, .1), ENTRADA = K(3.6, 3.6), CENTRO = K(4.2, 2.6);
const RYB = face(PE.x, PE.z, VERB.x, VERB.z), CAMB = { x: (PE.x + VERB.x) / 2, z: (PE.z + VERB.z) / 2 };
const TAMPO = 1.08;                                  // altura do tampo da bancada
const BX = (d = 0) => K(6.85 + d, .12);                                      // pontos sobre a bancada
const cam = (c, z0, z1, lf, len, dx = 0) => camOn(c, CAMB.x + dx, CAMB.z, lerp(z0, z1, easeOut(p01(lf, len))), SY);

const TOMADAS = [
  // 0 — gancho: o zumbi avança pela sala, a jaqueta sofre o golpe e fica furada (marcador escuro no peito)
  (lf, f, len, c) => { dentro(f); const k = p01(lf, len), A = K(3.0, 2.4), B = K(5.2, 2.4), ZN = K(2.0, 2.4);
    const hit = len * .5, a = lf - hit;
    zClip(Z[0], a < 0 ? 'z_walk' : 'z_lunge', a < 0 ? lf * 1.1 : a, { x: lerp(ZN.x, B.x - .9, easeOut(clamp(lf / hit))), z: B.z, ry: Math.PI / 2, loop: a < 0 });
    clip(a < 0 ? 's_idle' : 's_hitreact', a < 0 ? lf : a, { x: B.x, z: B.z, ry: -Math.PI / 2, loop: a < 0 });
    if (a > 2) { brilho(B.x - .3, 1.3, B.z, a); puff(B.x - .3, 1.3, B.z, a, { n: 5, seed: 7, life: 14, size: .1, rise: .1, color: '#7a1010', op: .6 }); }
    pos(JAQ, B.x + .9, 1.9, B.z, easeOut(pop(lf, hit)) * ovr(pop(lf, hit, 10)));
    pos(FURO, B.x + .9, 1.95, B.z - .01, a > 4 ? ovr(pop(a, 4, 8)) : 0);
    camOn(c, B.x, B.z, lerp(8.2, 6.4, easeOut(k)), SY); },
  // 1 — camadas somam: ele de frente, peças entram uma sobre a outra acima dele (camiseta/jaqueta/couro), brilho a cada camada
  (lf, f, len, c) => { dentro(f); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB });
    const base = [CAMB.x, 2.3, CAMB.z + .2]; [[BOTA, -.55], [JAQ, 0], [COURO, .55]].forEach(([m, dx], n) => { const t = pop(lf, 10 + n * 14, 9); pos(m, base[0] + dx, base[1] + Math.sin((lf + n * 9) / 12) * .04, base[2], t ? easeOut(t) * ovr(t) : 0); });
    if (lf > 52) brilho(CAMB.x, 2.3, CAMB.z, lf - 52);
    cam(c, 7.0, 6.0, lf, len); },
  // 2 — segura e ainda fura: o golpe bate, ele aguenta (s_bitedefend), a jaqueta ganha o furo logo depois
  (lf, f, len, c) => { dentro(f); const B = K(5.2, 2.4), hit = len * .32, a = lf - hit;
    zClip(Z[0], a < 0 ? 'z_walk' : 'z_bite', a < 0 ? lf * 1.1 : a, { x: lerp(K(3.0, 2.4).x, B.x - .9, easeOut(clamp(lf / hit))), z: B.z, ry: Math.PI / 2, loop: a < 0 });
    clip(a < 0 ? 's_idle' : 's_bitedefend', a < 0 ? lf : a, { x: B.x, z: B.z, ry: -Math.PI / 2, loop: a < 0 });
    pos(JAQ, B.x + .9, 1.9, B.z, 1);
    pos(FURO, B.x + .9, 1.95, B.z - .01, a > len * .3 ? ovr(pop(a, len * .3, 8)) : 0);
    if (a > 0 && a < 10) brilho(B.x - .3, 1.3, B.z, a);
    camOn(c, B.x, B.z, lerp(7.6, 6.2, easeOut(p01(lf, len))), SY); },
  // 3 — à bancada: chega andando; agulha, linha e pano caem sobre ela, um por vez
  (lf, f, len, c) => { dentro(f); const q = andar([[ENTRADA.x, ENTRADA.z], [K(5.4, 2.1).x, K(5.4, 2.1).z], [PE.x, PE.z]], lf, 's_walk', VEL.s_walk * 1.1);
    [[AGULHA, -.4, 14], [LINHA, 0, 26], [PANO, .4, 38]].forEach(([m, d, ini]) => { const t = pop(lf, ini, 7), b = BX(d + .35); pos(m, b.x, lerp(TAMPO + .9, TAMPO + .12, easeOut(t)) + (t < 1 ? 0 : Math.sin((lf - ini) / 14) * .01), b.z, t ? 1 : 0); });
    camOn(c, lerp(q.x, CAMB.x, .5) + .2, lerp(q.z, CAMB.z, .5), lerp(7.6, 6.4, easeOut(p01(lf, len))), SY); },
  // 4 — couro > jeans > pano: três tecidos sobem à altura da proteção (degraus), um por vez
  (lf, f, len, c) => { dentro(f); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB });
    [[PANO, -.65, .2, 6], [JEANS, 0, .55, 22], [TIRA, .65, .9, 38]].forEach(([m, dx, h, ini]) => { const t = easeOut(pop(lf, ini, 10)); pos(m, CAMB.x + dx, TAMPO + .15 + h * t, CAMB.z + .25, t ? 1 : 0); });
    cam(c, 7.0, 6.2, lf, len); },
  // 5 — Costura sobe: ele costura (agachado, s_makinglow) e o remendo cresce na jaqueta, passo a passo
  (lf, f, len, c) => { dentro(f); const k = p01(lf, len); clip('s_makinglow', lf, { x: PE.x, z: PE.z, ry: RYB });
    pos(JAQ, CAMB.x, 1.9, CAMB.z + .2, 1); pos(FURO, CAMB.x, 1.95, CAMB.z + .19, 1);
    const step = Math.floor(k * 5); for (let n = 0; n < step; n++) puff(CAMB.x + (n - 2) * .1, 1.7, CAMB.z, (lf + n * 5) % 20, { n: 1, seed: n + 2, life: 20, size: .07, rise: .3, color: '#bfe27a', op: .5 });
    pos(PANO, CAMB.x, 1.95 + k * .08, CAMB.z + .17, .12 + k * .38);
    cam(c, 6.6, 5.6, lf, len); },
  // 6 — remendar furo × acolchoar: duas jaquetas lado a lado; a da esquerda fica só com o remendo, a da direita soma com a da roupa (remendo maior e com brilho)
  (lf, f, len, c) => { dentro(f); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB }); const t1 = easeOut(pop(lf, 8, 10)), t2 = easeOut(pop(lf, len * .5, 10));
    pos(JAQ, CAMB.x - .6, 2.1, CAMB.z + .2, t1); pos(PANO, CAMB.x - .6, 2.1, CAMB.z + .17, t1 * .18);
    pos(JAQ2, CAMB.x + .6, 2.1, CAMB.z + .2, t2); pos(JEANS, CAMB.x + .6, 2.1, CAMB.z + .17, t2 * .4); if (t2 > 0 && t2 < 1) brilho(CAMB.x + .6, 2.1, CAMB.z, lf - len * .5);
    cam(c, 6.8, 6.0, lf, len); },
  // 7 — Costura 8: ele costura, o furo se fecha como novo (marcador some, brilho verde)
  (lf, f, len, c) => { dentro(f); const k = p01(lf, len); clip('s_makinglow', lf, { x: PE.x, z: PE.z, ry: RYB });
    pos(JAQ, CAMB.x, 1.9, CAMB.z + .2, 1); pos(FURO, CAMB.x, 1.95, CAMB.z + .19, k < .55 ? 1 - k / .55 : 0);
    if (k > .55) { brilho(CAMB.x, 1.9, CAMB.z, lf - len * .55); puff(CAMB.x, 1.9, CAMB.z, lf - len * .55, { n: 8, seed: 4, life: 22, size: .09, rise: .4, color: '#8fe04a', op: .6 }); }
    cam(c, 6.4, 5.4, lf, len); },
  // 8 — um remendo por parte: peça com remendo; o segundo remendo vem e é barrado (volta quicando)
  (lf, f, len, c) => { dentro(f); clip('s_idle', lf, { x: PE.x, z: PE.z, ry: RYB }); const x0 = CAMB.x, y = 2.0;
    pos(JAQ, x0, y, CAMB.z + .2, 1); pos(PANO, x0 - .12, y, CAMB.z + .17, .2);
    const a = clamp((lf - 18) / 16), vai = a < .5 ? easeOut(a * 2) : 1 - Math.abs(Math.sin((a - .5) * Math.PI * 3)) * (1 - (a - .5) * 2);   // vai até a peça, bate e volta
    pos(JEANS, lerp(x0 + 1.0, x0 - .04, clamp(vai)), y + .12 * (1 - clamp(vai)), CAMB.z + .17, lf > 14 ? .22 : 0);
    if (lf > 32 && lf < 44) brilho(x0, y, CAMB.z, lf - 32);
    cam(c, 6.6, 5.9, lf, len); },
  // 9 — CTA: peças para escolher (jaqueta, bota, luva), ele de frente com joinha
  (lf, f, len, c) => { dentro(f); clip('s_thumbsup', lf, { x: PE.x, z: PE.z, ry: RYB, loop: false });
    [[JAQ, -.7], [BOTA, 0], [LUVA, .7]].forEach(([m, dx], n) => { const t = easeOut(pop(lf, 6 + n * 6, 8)); pos(m, CAMB.x + dx, 2.2 + Math.sin((lf + n * 8) / 11) * .04, CAMB.z + .2, t * ovr(pop(lf, 6 + n * 6, 10))); });
    cam(c, 6.8, 6.0, lf, len); },
];
window.EP.abertura = aberturaZumbi;
run(TOMADAS);
