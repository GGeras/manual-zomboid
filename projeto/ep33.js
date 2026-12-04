// EP 33 — Cadáveres e Mau Cheiro (B42.22) — cenas à mão (04/12): sai o rascunho automático do auto3d.js.
// Lugar: a casa (casaDentro por dentro; fachada + quintal por fora). Animações originais do jogo; as de cadáver extraídas em 04/12:
// s_drag/z_dragged (arrastar), s_throwwin/z_thrownwin (arremesso, com a raiz do jogo), s_dig, s_cough, s_vomit. Efeitos novos: animacoes.js.
// 0 cadáveres na porta · 1 cheiro · 2 a doença sobe até a morte · 3 acumulando · 4 moscas · 5 tosse e sai · 6 sem sono · 7 arrasta / cerca / janela
// 8 cova · 9 queima com gasolina · 10 fogueira de pedras · 11 marca de cinzas · 12 máscaras · 13 quintal limpo
import { THREE, PZ, pose, S, Z, light, prop, puff, flashAt, U } from './engine.js';
import { run } from './ep3d.js';
import { FIRE, fire } from './sets.js';
import { PISO, arvore, casaFora, casaDentro, luzInterior, camOn, clima, clarao, tileLuz } from './cenarios.js';
import { cena } from './tiles.js';
import { aberturaZumbi, moscas as criaMoscas, gramaLeve, cheiro, fogueiraCadaveres, arremessoCorpo, sentarNaBeirada } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

// ---------- dentro da casa (herança: completa, estante cheia, rack de TV, janelas barricadas) ----------
const CASA = casaDentro(-60, 80), KC = CASA.C, K = KC.at;
const NOITE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], abajur: [0, 1], hora: 'noite', frestas: true });

// ---------- fachada + quintal ----------
const Q = cena(100, 100), Qa = Q.at;
Q.chao(PISO.grama, -16, -14, 22, 20, { seed: 3 });
casaFora(Q, -6, 1, -6, -2, { janelas: [-3, 0], porta: -5, cortina: 'fixtures_windows_curtains_01_10', fechada: true });
Q.chao('floors_exterior_tilesandstone_01_0', -5, -1, -5, 5, { y: .02 });
for (let n = 0; n < 26; n++) { const i = -13 + n * 1.15, k = -9 - (n * 7 % 4); n % 3 ? arvore(Q, i, k, 'verao', n) : Q.placa(n % 2 ? 'e_canadianhemlock_1_3' : 'e_virginiapine_1_3', i, k); }
[[-10, -4], [-11, 2], [-10, 8], [13, -4], [14, -1], [10, -8], [-9, -5], [12, 5]].forEach(([i, j], k) => k % 2 ? arvore(Q, i, j, 'verao', k) : Q.placa('e_virginiapine_1_3', i, j));
[-6, -2, 1.75].forEach((i, k) => Q.placa(['f_bushes_1_105', 'd_plants_1_33', 'f_bushes_1_67'][k], i, -.7, { fz: .25 }));
[[2, -6], [5, -4], [8, -5], [13.4, .4], [-8, 0], [-8, 4]].forEach(([i, j], k) => Q.placa(['f_bushes_1_101', 'f_bushes_1_108', 'f_bushes_1_64', 'f_bushes_1_67'][k % 4], i, j, { fz: .2 }));
for (let i = 3; i <= 14; i++) if (i !== 7) Q.parede('N', 'fencing_01_5', i, -3);
Q.chao(PISO.terra, 6, 1, 11, 5, { y: .016, seed: 5 });
gramaLeve(Q, -9, -1, 15, 12, (i, j) => (i > -6.4 && i < -2.4 && j < 1.7) || (i > 5.4 && i < 12.4 && j > .4 && j < 6) || (i > -5.6 && i < -4.4 && j < 5.6) || (i > 2.6 && i < 5.6 && j > 5.6 && j < 8.4));
for (let n = 0; n < 14; n++) { const i = -8 + (n * 37 % 220) / 10, k = 4.6 + (n * 53 % 80) / 10; if ((i > 5 && i < 12.5 && k < 6) || (i > 2.6 && i < 5.6 && k > 5.6 && k < 8.4)) continue;
  Q.placa(['e_newgrass_1_40', 'e_newgrass_1_41', 'd_plants_1_29', 'd_generic_1_21'][n % 4], i, k, { fz: .15 }); }
const FOG = fogueiraCadaveres(Q, 4, 7);
// janela aberta (só no arremesso): esconde a cortina da janela i = 0 e mostra a janela do jogo aberta
const CORT = Q.G.children.filter(m => m.userData.tile === 'fixtures_windows_curtains_01_10' && Math.abs(m.position.x - (Qa(0, -1).x - Q.G.position.x)) < .55);
const ABERTAJ = (() => { const antes = new Set(Q.G.children); Q.parede('N', 'fixtures_windows_01_19', 0, -1, { off: .03 }); return Q.G.children.filter(m => !antes.has(m)); })();

// covas do jogo (ISEmptyGraves), 2 quadrados em fila: aberta = _32 + _33; fechada = _40 + _41
const novaCova = (a, b, i, j) => { const antes = new Set(Q.G.children); [[a, i], [b, i + 1]].forEach(([n, q]) => Q.chao('location_community_cemetary_01_' + n, q, j, q, j, { y: .036 })); return Q.G.children.filter(m => !antes.has(m)); };
const ABERTA = novaCova(32, 33, 8, 3), FECHADA = novaCova(40, 41, 8, 3);
const mostra = (l, v) => l.forEach(m => m.visible = v);

// ---------- objetos ----------
const PA = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_shovel', 'w_shovel'));
const GAL = prop(PZ.itemModel('gascan'));
const moscas = criaMoscas(36);
// ---------- atores ----------
const clip = (name, f, o = {}) => { pose(S, Object.assign({ ry: Math.PI / 2, clip: [name, f, o.loop !== false] }, o)); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, o.base || 0); };
const zClip = (z, name, f, o = {}) => { pose(z, Object.assign({ clip: [name, f, o.loop !== false] }, o)); PZ.apoiar(z, o.base || 0); };
const corpo = (n, x, z, ry) => zClip(Z[n], 'z_floorback', n * 9, { x, z, ry, loop: false });
const PILHA = [[0, 0, .3], [.55, .35, 2.2], [-.5, .45, -1.2], [.15, -.45, 1.5], [-.15, .2, -2.6], [.65, -.25, .9], [-.65, -.2, 1.8], [.2, .65, -.6]];
const pilha = (x, z, n = 6, base = 0) => PILHA.slice(0, n).forEach(([dx, dz, ry], i) => corpo(i, x + dx, z + dz, ry));
const semS = () => { S.g.visible = false; };
const andar = (a, b, t, v) => { const L = Math.hypot(b.x - a.x, b.z - a.z), k = clamp(t * v / L); return { x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k), fim: k >= 1, ry: face(a.x, a.z, b.x, b.z) }; };
const p01 = (lf, len) => lf / Math.max(len, 1);

const arremesso = (t, p, ry) => arremessoCorpo(Z[0], t, p, ry);
// altura do colchão da casa (o desenho da própria cama)
const CAMA = (() => { let h = .5; CASA.C.G.traverse(m => { if (m.isMesh && m.userData.tile === 'furniture_bedding_01_26') { m.geometry.computeBoundingBox(); h = m.geometry.boundingBox.max.y; } }); return h; })();

// ---------- cenas ----------
const limpa = () => { moscas.zera(); FOG.estado(''); mostra(CORT, true); mostra(ABERTAJ, false); PA.visible = false; mostra(ABERTA, false); mostra(FECHADA, false); NOITE.off(); clarao(0); clima('', 0); };
const fora = (k = 'dawn') => { light(k); Q.show(); tileLuz(k === 'dawn' ? '#ffe6cc' : '#ffffff'); };
const PORTA = Qa(-4.4, .1);   // frente da porta

const TOMADAS = [
  // 0 — gancho: corpos na porta da base; ele chega e para
  (lf, f, len, c) => { fora('day'); pilha(PORTA.x, PORTA.z); moscas(PORTA.x, PORTA.z, f, 18);
    const a = Qa(-1.9, 2.7), b = Qa(-3.3, 1.7), q = andar(a, b, lf / 30, .9);
    flashAt(q.x + .7, 1.5, q.z + .9, '#ffe2c0', 2.4, 4.5);
    if (q.fim) clip('s_idle', lf, { x: q.x, z: q.z, ry: face(q.x, q.z, PORTA.x, PORTA.z) }); else clip('s_walk', lf, { x: q.x, z: q.z, ry: q.ry });
    camOn(c, PORTA.x + .6, PORTA.z + .6, lerp(7.2, 6.2, easeOut(p01(lf, len))), .505); },
  // 1 — é o cheiro: parado perto da pilha, as nuvens saem dos corpos até ele
  (lf, f, len, c) => { fora('day'); pilha(PORTA.x, PORTA.z); moscas(PORTA.x, PORTA.z, f, 16);
    const k = p01(lf, len), p = Qa(-3.0, 1.9), ry = face(p.x, p.z, PORTA.x, PORTA.z);
    flashAt(p.x + .4, 1.4, p.z + .6, '#ffe2c0', .8, 4);
    if (k < .55) clip('s_idle', lf, { x: p.x, z: p.z, ry }); else clip('s_cough', lf - Math.round(len * .55), { x: p.x, z: p.z, ry });
    cheiro(puff, PORTA, p, f, clamp(k * 3));
    camOn(c, PORTA.x + .5, PORTA.z + .9, lerp(5.8, 5.2, easeOut(k)), .51); },
  // 2 — a doença sobe: tosse (mal-estar), vomita (náusea), passa a mão no rosto (doença/febre) e cai (morte)
  (lf, f, len, c) => { fora(); const k = p01(lf, len), p = Qa(-2.6, 2.5), ry = face(p.x, p.z, PORTA.x, PORTA.z);
    pilha(PORTA.x, PORTA.z); moscas(PORTA.x, PORTA.z, f, 22); cheiro(puff, PORTA, p, f, 1 - clamp((k - .8) * 5));
    flashAt(p.x + .4, 1.5, p.z + .7, '#ffe2c0', 1.1, 4);
    const o = { x: p.x, z: p.z, ry }, de = q => lf - Math.round(len * q);
    // tosse → vomita → dor de cabeça → fica PARADO (04/12, Jose: sem pular de animação); cada troca é misturada em 10 quadros
    const SEG = [[0, 's_cough', true], [.22, 's_vomit', false], [.46, 's_painhead1', true], [.66, 's_idle', true]];
    const n = SEG.reduce((m, s, i) => (k >= s[0] ? i : m), 0), [q, nome, loop] = SEG[n], w = n ? clamp(de(q) / 10) : 1, ant = SEG[n - 1];
    clip(nome, n ? Math.max(0, de(q)) : lf, { ...o, clip: [nome, n ? Math.max(0, de(q)) : lf, loop, null, w < 1 ? [ant[1], de(ant[0]), ant[2], 1 - w] : null] });
    camOn(c, p.x - .2, p.z - .1, lerp(5.2, 4.4, easeOut(k)), .56, .8); },
  // 1 — só começa com mais de cinco cadáveres (o sexto cai quando a frase diz); mais corpos e mais tempo = pior; no fim ele tosse
  (lf, f, len, c) => { fora('day'); const k = p01(lf, len), n = k < .3 ? 3 + Math.min(3, Math.floor(k / .09)) : 6 + Math.min(2, Math.floor((k - .3) / .17)); pilha(PORTA.x, PORTA.z, n);
    moscas(PORTA.x, PORTA.z, f, Math.round(lerp(2, 18, clamp((k - .2) / .5))));
    const p = Qa(-3.2, 1.6), ry = face(p.x, p.z, PORTA.x, PORTA.z);
    flashAt(p.x + .4, 1.4, p.z + .6, '#ffe2c0', .7, 4);
    if (k < .72) clip('s_idle', lf, { x: p.x, z: p.z, ry }); else clip('s_cough', lf - Math.round(len * .72), { x: p.x, z: p.z, ry, loop: false });
    camOn(c, PORTA.x + .5, PORTA.z + .6, lerp(5.8, 6.6, easeOut(k)), .56); },
  // 2 — moscas: de perto
  (lf, f, len, c) => { fora('day'); semS(); pilha(PORTA.x, PORTA.z); moscas(PORTA.x, PORTA.z, f, 36, 1.0);
    camOn(c, PORTA.x, PORTA.z, lerp(4.8, 3.6, easeOut(p01(lf, len))), .55, .5); },
  // 3 — Mau Cheiro até Vapores Mortais: tosse perto da pilha e sai dali
  (lf, f, len, c) => { fora('day'); pilha(PORTA.x, PORTA.z); moscas(PORTA.x, PORTA.z, f, 24);
    const k = p01(lf, len), p = Qa(-3.2, 1.6), t0 = Math.round(len * .76);
    if (lf < t0) clip('s_cough', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, PORTA.x, PORTA.z) });
    else { const b = Qa(-4.4, 3.0), q = andar(p, b, (lf - t0) / 30, Math.hypot(b.x - p.x, b.z - p.z) / ((len - t0) / 30)); clip('s_walk', lf, { x: q.x, z: q.z, ry: q.ry }); }
    for (let i = 0; i < 5; i++) puff(PORTA.x + (i - 2) * .35, .3, PORTA.z + (i % 2) * .4 - .2, (f + i * 11) % 44, { n: 2, seed: i + 2, life: 44, size: .3, rise: .8, color: '#7d8a3c', op: .22 + .2 * clamp(k * 2) });
    camOn(c, PORTA.x + .1, PORTA.z + .8, lerp(6.2, 7.2, easeOut(k)), .53); },
  // 6 — nem dorme: noite no quarto, sentado na beirada da cama, passa a mão no rosto
  (lf, f, len, c) => { light('dark'); KC.show(); NOITE.set(f); tileLuz('#8e9ac0');
    sentarNaBeirada(lf, K(2.52, 9.15), Math.PI / 2, CAMA);
    flashAt(K(.4, 9).x, 1.3, K(.4, 9).z, '#8fa8e8', .7, 5);
    camOn(c, K(2.5, 9.3).x, K(2.5, 9.3).z, lerp(5.4, 4.4, easeOut(p01(lf, len))), .6); },
  // 7 — arrasta o corpo de costas; joga por cima da cerca; joga pela janela (cortes nas palavras da voz)
  (lf, f, len, c) => { const k = p01(lf, len); fora('day');
    if (k < .30) { const a = Qa(1.5, 1.0), b = Qa(-2.5, 5.0), q = andar(a, b, lf / 30, .5), ry = 2.356, d = .5;
      clip('s_drag', lf, { x: q.x, z: q.z, ry }); zClip(Z[0], 'z_dragged', lf, { x: q.x + Math.sin(ry) * d, z: q.z + Math.cos(ry) * d, ry });
      camOn(c, q.x + .3, q.z - .3, 4.8, .58); }
    else if (k < .73) { const t = 16 + (lf - Math.round(len * .30)) * 1.25, w = Qa(10, -3.5), p = { x: w.x, z: w.z + .8 };   // cerca (borda norte do ladrilho j = -3) nas costas dele, como no clipe: gira e joga por cima
      arremesso(Math.min(t, 90), p, 0);
      puff(w.x, .1, w.z - 1.0, t - 76, { n: 5, seed: 21, life: 22, size: .14, rise: .3, color: '#8a7a5a', op: .55 });
      camOn(c, w.x, w.z + .1, 5.6, .57, .8); }
    else { const t = (lf - Math.round(len * .73)) * 1.4 + 36, w = Qa(0, -1.5), p = { x: w.x, z: w.z - .85 };   // de dentro para fora, pela janela aberta (a janela nas costas dele)
      mostra(CORT, false); mostra(ABERTAJ, true);
      arremesso(t, p, Math.PI); semS();   // ele está dentro da casa
      puff(w.x, .1, w.z + 1.1, t - 76, { n: 5, seed: 22, life: 22, size: .14, rise: .3, color: '#8a7a5a', op: .55 });
      camOn(c, w.x - .2, w.z + .7, 5.0, .54, .8); } },
  // 6 — cava com a pá; a cova abre e recebe os corpos
  (lf, f, len, c) => { fora('day'); const k = p01(lf, len), cova = Qa(8.25, 3), p = Qa(7.05, 3.02);
    PA.visible = true;
    clip('s_dig', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, cova.x, cova.z) });
    for (let i = 0; i < 3; i++) puff(cova.x + i * .25 - .25, .1, cova.z, (lf + i * 17) % 45, { n: 3, seed: i + 5, life: 45, size: .1, rise: .35, color: '#6b4a28', op: .8 });
    mostra(ABERTA, k > .25);
    [[9.6, 4.3, 1.2], [10.2, 3.3, 2.4], [9.2, 5.0, .2]].forEach(([i, j, ry], n) => { if (k < .62 + n * .1) { const q = Qa(i, j); corpo(n, q.x, q.z, ry); } });
    camOn(c, cova.x, cova.z + .4, lerp(5.8, 5.0, easeOut(k)), .56, .6); },
  // 7 — queima: galão, acende agachado, o fogo toma a pilha longe da casa
  (lf, f, len, c) => { fora(); const k = p01(lf, len), x = Qa(9, 3), p = { x: x.x - 1.35, z: x.z + .35 };
    pilha(x.x, x.z, 4); GAL.visible = true; GAL.position.set(p.x - .15, 0, p.z + .75);
    const ry = face(p.x, p.z, x.x, x.z);
    if (k < .5) clip('s_lightfire', lf, { x: p.x, z: p.z, ry });
    else { const b = { x: p.x - .55, z: p.z + .15 }, q = andar(p, b, (lf - len * .5) / 30, .75); if (q.fim) clip('s_idle', lf, { x: q.x, z: q.z, ry }); else clip('s_walkslow', lf, { x: q.x, z: q.z, ry: q.ry }); }
    const fk = clamp((k - .46) * 5);
    if (fk > .02) { fire(x.x, x.z, f, { k: fk * 2.6 });
      FIRE.children.forEach(m => { if (m.isMesh && m.geometry.type !== 'CircleGeometry') m.visible = false; });
      for (let i = 0; i < 4; i++) puff(x.x + (i - 1.5) * .3, 1.0, x.z + (i % 2) * .3 - .15, (f + i * 9) % 36, { n: 2, seed: i + 31, life: 36, size: .26 * fk, rise: 1.7, color: '#2e2924', op: .5 }); }
    camOn(c, x.x - .8, x.z + .2, lerp(5.0, 6.6, easeOut(clamp((k - .5) * 2.5))), .58, .6); },
  // 10 — fogueira de 3 pedras: apagada, ele arrasta o corpo para o mesmo quadrado e acende
  (lf, f, len, c) => { fora(); const k = p01(lf, len), x = Qa(4, 7);
    const acesa = k > .77; FOG.estado(acesa ? 'acesa' : 'apagada');
    const n = k < .22 ? 0 : k < .62 ? 1 : k < .72 ? 2 : 3;
    [.22, .62, .72].forEach((q, i) => puff(x.x + i * .2 - .2, .15, x.z + .2, lf - Math.round(len * q), { n: 6, seed: i + 51, life: 20, size: .16, rise: .35, color: '#8a7a5a', op: .6 }));
    [[.05, .05, .4], [-.15, .2, 2.3], [.2, -.12, -1.3]].slice(0, n).forEach(([dx, dz, ry], i) => corpo(i + 1, x.x + dx, x.z + dz, ry));
    if (k >= .22 && k < .62) { const a = { x: x.x + 2.75, z: x.z - .72 }, b = { x: x.x + .95, z: x.z - .2 }, q = andar(a, b, (lf - len * .22) / 30, Math.hypot(a.x - b.x, a.z - b.z) / (len * .4 / 30)), ry = face(b.x, b.z, a.x, a.z);
      clip('s_drag', lf, { x: q.x, z: q.z, ry }); zClip(Z[0], 'z_dragged', lf, { x: q.x + Math.sin(ry) * .5, z: q.z + Math.cos(ry) * .5, ry }); }
    else { const p = { x: x.x - 1.0, z: x.z + .3 }, ry = face(p.x, p.z, x.x, x.z); flashAt(p.x, 1.4, p.z + .8, '#ffe2c0', .6, 4);
      clip(k < .22 ? 's_lootlow' : k < .66 ? 's_idle' : 's_lightfire', lf, { x: p.x, z: p.z, ry }); }
    if (acesa) { fire(x.x, x.z, f, { k: clamp((k - .77) * 9) * 1.8 }); FIRE.children.forEach(m => { if (m.isMesh && m.geometry.type !== 'CircleGeometry') m.visible = false; }); }
    // o arrasto é um corte próprio, com a câmera parada: o personagem atravessa a tela puxando o corpo até a fogueira, sem parar
    const u = clamp((k - .22) / .4), arr = k >= .22 && k < .62;
    camOn(c, arr ? x.x + 1.4 : x.x - .1, arr ? x.z - .4 : x.z, arr ? lerp(7.5, 7.1, u) : lerp(5.8, 4.8, easeOut(k)), .56, .5); },
  // 11 — queimou: os corpos somem, a fogueira é desmontada e a marca preta de cinzas continua no chão; no "Pra tirar" ele limpa com a pá
  (lf, f, len, c) => { fora(); const k = p01(lf, len), x = Qa(4, 7), p = { x: x.x - 1.0, z: x.z + .3 }, ry = face(p.x, p.z, x.x, x.z), l = { x: x.x - 1.2, z: x.z };
    if (k < .14) { FOG.estado('acesa'); [[.05, .05, .4], [-.15, .2, 2.3], [.2, -.12, -1.3]].forEach(([dx, dz, r], i) => corpo(i + 1, x.x + dx, x.z + dz, r));
      fire(x.x, x.z, f, { k: 1.8 * (1 - clamp((k - .09) * 20)) + .4 }); FIRE.children.forEach(m => { if (m.isMesh && m.geometry.type !== 'CircleGeometry') m.visible = false; }); }
    else { FOG.estado(k < .34 ? 'apagada' : k < .9 ? 'cinzas' : ''); if (k < .34) FOG.cinzas(true); }
    for (let i = 0; i < 4; i++) puff(x.x + (i - 1.5) * .22, .15, x.z + (i % 2) * .2 - .1, (f + i * 9) % 40, { n: 2, seed: i + 41, life: 40, size: .16, rise: 1.0, color: '#3a342e', op: .45 * (1 - clamp((k - .2) * 3)) });
    flashAt(x.x + .3, 1.2, x.z + .9, '#ffe2c0', .7, 4);
    if (k < .20) clip('s_idle', lf, { x: p.x, z: p.z, ry }); else if (k < .36) clip('s_lootlow', lf - Math.round(len * .2), { x: p.x, z: p.z, ry });
    else if (k < .58) clip('s_idle', lf, { x: p.x, z: p.z, ry });
    else { const q = andar(p, l, (lf - len * .58) / 30, .6);
      if (!q.fim) clip('s_walkslow', lf, { x: q.x, z: q.z, ry: q.ry });
      else { PA.visible = k < .95; clip(k < .92 ? 's_dig' : 's_idle', lf, { x: l.x, z: l.z, ry: face(l.x, l.z, x.x, x.z) });
        if (k < .9) for (let i = 0; i < 3; i++) puff(x.x + i * .2 - .2, .08, x.z, (lf + i * 17) % 45, { n: 3, seed: i + 71, life: 45, size: .08, rise: .25, color: '#4a423a', op: .7 }); } }
    puff(x.x, .12, x.z, lf - Math.round(len * .89), { n: 10, seed: 81, life: 28, size: .18, rise: .4, color: '#4a423a', op: .6 });
    camOn(c, x.x - .55, x.z + .05, lerp(5.7, 5.3, easeOut(clamp(k * 1.4))), .61, .3); },
  // 8 — máscaras: de frente para a pilha, os ícones entram na tela
  (lf, f, len, c) => { fora('day'); pilha(PORTA.x, PORTA.z); moscas(PORTA.x, PORTA.z, f, 16);
    const p = Qa(-2.9, 1.8); flashAt(p.x + .4, 1.4, p.z + .6, '#ffe2c0', .9, 4); clip('s_idle', lf, { x: p.x, z: p.z, ry: face(p.x, p.z, PORTA.x, PORTA.z) });
    camOn(c, p.x - .3, p.z - .2, lerp(6.0, 5.4, easeOut(p01(lf, len))), .56); },
  // 9 — matou, limpou: porta livre, cova fechada, joinha
  (lf, f, len, c) => { fora('day'); mostra(FECHADA, true); PA.visible = false; const p = Qa(7.7, 1.9), g = Qa(8.5, 3);
    clip('s_thumbsup', lf, { x: p.x, z: p.z, ry: Math.PI / 4, loop: false });
    camOn(c, g.x - .3, g.z - .5, lerp(4.6, 6.0, easeOut(p01(lf, len))), .6, .7); },
];
// abertura: o take padrão do canal, fluido (animacoes.js)
window.EP.abertura = aberturaZumbi;
run(TOMADAS.map(fn => (...a) => { limpa(); return fn(...a); }));
