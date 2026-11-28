// EP 27 — Resfriado e Doença (B42.22) — v7 (28/11): um lugar para cada assunto, só sprites e modelos do jogo.
// 0 rua à noite: agachado, espirra, os zumbis viram e vêm · 1–2 rua de bairro na chuva · 3 quarto, sentado · 4 quarto: espirro, tosse, andar lento
// 5 rua de dia: furtivo, espirro alto → horda · 6 mesmo lugar com o Lenço: abafado, ninguém vira · 7 floresta (Coleta) · 8 quarto à noite (Doença)
// 9 fogão · 10 cozinha · 11 banheiro · 12 sala · 13 rua na chuva
import { THREE, PZ, pose, S, Z, light, puff, waves, scene, U } from './engine.js';
import { run } from './ep3d.js';
import { rua, quarto, casaDentro, floresta, luzInterior, camOn as camOn0, rota, clima, clarao, tileLuz, pocas, chuvaChao } from './cenarios.js';
import { cena } from './tiles.js';
import { rain, potAt, pot } from './sets.js';
const { clamp, lerp, easeOut } = U;
// pés sempre acima da área de descrição do app: quanto mais fechada a câmera, mais alto o personagem
const camOn = (c, x, z, h, sy) => camOn0(c, x, z, h, Math.min(sy, (1470 - 1650 / h) / 1920));

// ---------- lugares ----------
const RNO = rua(0, 200, 'verao', { bairro: true }), NC = RNO.C, N = NC.at;
[['trash_01_27', -3, -.2], ['d_trash_1_9', 2.2, 2.3], ['trash_01_24', 5, .4], ['d_trash_1_13', -5, 2.2]].forEach(([n, i, j]) => NC.placa(n, i, j));
// esconderijo do gancho: UM caixote na grama, afastado da calçada, entre o sobrevivente e os zumbis
NC.obj('carpentry_01_16', -.55, 3.45, { w: .85, d: .85 });
const RUA = rua(300, 0, 'chuva'), RC = RUA.C, R = RC.at;
const Q = quarto(-120, 60, { cama: ['furniture_bedding_01_27', 'furniture_bedding_01_26'] }), QC = Q.C, A = QC.at;
const QT = luzInterior(QC, { janelas: [['N', 4]], hora: 'tarde' });
const QN = luzInterior(QC, { janelas: [['N', 4]], abajur: [1, 0], hora: 'noite', lua: true });
// quarto habitado: criado-mudo, cômoda com vaso, estante, relógio, quadros, caixas, mesa e lixeira (móveis encostados e virados para dentro)
QC.obj('furniture_storage_01_48', 3, 0, { w: .6, d: .6 }); QC.obj('furniture_shelving_01_40', 0, 0);
QC.obj('furniture_storage_01_12', 0, 1.3); QC.obj('vegetation_indoor_01_0', 0, 1.3, { w: .96, d: .96 });
QC.parede('N', 'walls_decoration_01_105', 3, 0, { off: .016 }); QC.parede('W', 'walls_decoration_01_52', 0, 3, { off: .015 });
QC.obj('carpentry_01_16', 6.1, 2.2, { w: .75, d: .75 }); 
const RDI = rua(300, 220, 'verao', { bairro: true }), DC = RDI.C, D = DC.at;
[['trash_01_33', -4, 2.3], ['d_trash_1_0', 4.2, -.3], ['trash_01_18', 6, 2.2]].forEach(([n, i, j]) => DC.placa(n, i, j));
const FL = floresta(150, 150, { livre: [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [1, -1], [2, 0], [-2, 0], [2, 1], [1, 2]] }), FC = FL.C, FA = FL.at;
// moita e pés de planta onde ele colhe (o pé colhido some quando a erva vai para a mão)
FC.obj('f_bushes_1_101', -1.0, .5, { w: .6, d: .6 }); FC.obj('f_bushes_1_105', .9, -.9, { w: .6, d: .6 }); FC.placa('d_plants_1_33', 1.9, -.1, { fz: .3 }); FC.placa('d_plants_1_32', -.5, 1.8, { fz: .3 });
const PLANTA = [FC.placa('d_plants_1_32', .82, .72, { fz: .3 })]; PLANTA.forEach(m => m.scale.multiplyScalar(.7));
const CASA = casaDentro(-60, 80, { completa: true, pia: 'fixtures_sinks_01_9', rackTV: true }), KC = CASA.C, K = KC.at;
[['d_trash_1_13', 1.6, 6.4], ['trash_01_33', 8.4, 6.5]].forEach(([n, i, j]) => KC.placa(n, i, j));
const TARDE = luzInterior(KC, { janelas: [['N', 3], ['W', 3]], abajur: [0, 1], hora: 'tarde' });
// banheiro: azulejo, pia do jogo na parede, janela com cortina, armário
const BC = cena(-220, 140), B = BC.at;
{ const W = i => 'walls_interior_house_01_' + i;
  BC.chao('blends_natural_01_16', -8, -8, 12, 12, { seed: 3 }); BC.chao('floors_interior_tilesandwood_01_0', 0, 0, 5, 5, { y: .02 });
  for (let i = 0; i <= 5; i++) BC.parede('N', W(i === 4 ? 45 : 37), i, 0);
  for (let j = 0; j <= 5; j++) BC.parede('W', W(j === 3 ? 44 : 36), 0, j);
  BC.parede('N', W(38), 0, 0);
  BC.parede('N', 'fixtures_windows_01_17', 4, 0, { off: .02 }); BC.parede('N', 'fixtures_windows_curtains_01_30', 4, 0, { off: .035 });
  BC.parede('W', 'fixtures_windows_01_16', 0, 3, { off: .02 }); BC.parede('W', 'fixtures_windows_curtains_01_28', 0, 3, { off: .035 });
  // pia DE BANCADA em cima da bancada (mesmo ladrilho, como na cozinha do jogo): nada flutua; frente para dentro do cômodo (S)
  [1, 2, 3].forEach(i => BC.obj('fixtures_counters_01_45', i, 0)); BC.obj('fixtures_sinks_01_9', 2, 0, { w: .96, d: .96 }); BC.obj('furniture_storage_02_33', 5, 0, { w: .9, d: .7 });
  BC.obj('furniture_storage_01_12', 0, 1); BC.obj('vegetation_indoor_01_0', 0, 1, { w: .96, d: .96 }); BC.obj('furniture_shelving_01_40', 0, 0);
  BC.obj('trashcontainers_01_16', 4, .05, { w: .5, d: .5 }); BC.obj('carpentry_01_16', 4.0, 1.5, { w: .7, d: .7 }); BC.obj('trashcontainers_01_24', .15, 4.2, { w: .55, d: .55 });
  BC.parede('N', 'walls_decoration_01_41', 2, 0, { off: .015 }); BC.parede('N', 'walls_decoration_01_105', 3, 0, { off: .016 });
  [['floors_rugs_01_6', 1, 1], ['floors_rugs_01_7', 2, 1], ['floors_rugs_01_0', 1, 2], ['floors_rugs_01_1', 2, 2]].forEach(([n, i, j]) => BC.chao(n, i, j, i, j, { y: .03 }));
  BC.parede('W', 'walls_decoration_01_52', 0, 1.5, { off: .015 }); BC.placa('d_trash_1_9', 4.2, 4.2); }
const BANHO = luzInterior(BC, { janelas: [['N', 4], ['W', 3]], hora: 'tarde' });

// ---------- itens na mão: ícone original do jogo (não há malha 3D das ervas nos arquivos do projeto) ----------
const erva = n => { const t = new THREE.TextureLoader().load(`./assets/items/${n}.png`); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = t.minFilter = THREE.NearestFilter;
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, alphaTest: .3 })); m.visible = false; m.renderOrder = 6; m.material.depthTest = false; scene.add(m); return m; };
const MALVA = erva('Item_CommonMallow'), CAPIM = erva('Item_LemonGrass');
const naMao = (m, osso, s = .3) => { S.g.updateMatrixWorld(true); m.position.copy(S.pz.bones[osso].getWorldPosition(new THREE.Vector3())); m.position.x += .07; m.position.z += .07; m.position.y += .04; m.scale.set(s, s, 1); m.visible = true; };
// panela de ensopado no fogão: cópia fiel da panela do EP26 v4 (28/11)
const mat = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));
const malha = (g, geo, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); g.add(q); return q; };
// casca aberta (tigela/panela): perfil girado [raio, altura]
const casca = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 28);
// ensopado: caldo + pedaços (carne, batata, cenoura, verde)
const ensopado = (g, r, y, n, tam) => { const caldo = malha(g, new THREE.CircleGeometry(r, 28), mat('#9a4a1e', { emissive: '#2a1004' }), 0, y, 0); caldo.rotation.x = -Math.PI / 2;
  const cores = ['#5a2a14', '#e0b858', '#e8701c', '#6a9a34', '#e0b858', '#5a2a14'], l = [];
  for (let k = 0; k < n; k++) { const a = k * 2.4, d = r * .82 * Math.sqrt((k + .5) / n), t = tam * (.8 + .4 * U.R(k * 5 + 1));
    const q = malha(g, new THREE.DodecahedronGeometry(t), mat(cores[k % 6], { emissive: new THREE.Color(cores[k % 6]).multiplyScalar(.18) }), Math.cos(a) * d, y + t * .25, Math.sin(a) * d); q.rotation.set(a, k, a * 2); q.scale.y = .7; l.push(q); }
  return l; };
const naCena = (g, ordem) => { g.traverse(o => { o.renderOrder = ordem; }); g.visible = false; scene.add(g); return g; };

// panela de ensopado em cima do fogão (a altura vem do próprio sprite do fogão)
const fogao = KC.G.children.find(o => o.userData.tile === 'appliances_cooking_01_13');
const FOGAO_H = (fogao && fogao.userData.h) || 1.05, FP = K(8, .05);
const POT = new THREE.Group(), ferro = mat('#34363c', { side: THREE.DoubleSide, emissive: '#0c0d10' }), borda = mat('#8a8e96', { emissive: '#1c1e22' });
malha(POT, casca([[0, 0], [.17, 0], [.205, .03], [.215, .2]]), ferro);
malha(POT, new THREE.TorusGeometry(.215, .014, 8, 32), borda, 0, .2, 0).rotation.x = Math.PI / 2;
[-1, 1].forEach(l => { const a = malha(POT, new THREE.TorusGeometry(.055, .014, 8, 16, Math.PI), borda, l * .22, .15, 0); a.rotation.set(Math.PI / 2, 0, -l * Math.PI / 2); });
const PEDACOS = ensopado(POT, .2, .165, 16, .036);
const BOLHAS = [0, 1, 2, 3, 4].map(() => malha(POT, new THREE.SphereGeometry(.022, 10, 8), mat('#d88a48', { transparent: true, opacity: .9, emissive: '#40200a' })));
const COLHERAO = new THREE.Group(); malha(COLHERAO, new THREE.CylinderGeometry(.012, .014, .36, 8), mat('#b98a52', { emissive: '#24180a' }), 0, .17, 0); POT.add(COLHERAO);
const CHAMA = []; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; CHAMA.push(malha(POT, new THREE.ConeGeometry(.022, .07, 6), new THREE.MeshBasicMaterial({ color: k % 2 ? '#4aa0ff' : '#ffa030', transparent: true, opacity: .9 }), Math.cos(a) * .2, .0, Math.sin(a) * .2)); }
POT.position.set(FP.x, FOGAO_H + .015, FP.z); naCena(POT, 3);
const ferver = lf => { POT.visible = true;
  PEDACOS.forEach((q, k) => { q.position.y = .172 + .012 * Math.sin(lf * .22 + k * 1.7); });
  BOLHAS.forEach((q, k) => { const t = ((lf + k * 7) % 24) / 24, c = Math.floor((lf + k * 7) / 24) + k * 9, a = U.R(c) * 6.28, d = .15 * Math.sqrt(U.R(c + 3)); q.position.set(Math.cos(a) * d, .17, Math.sin(a) * d); q.scale.setScalar(.3 + t); q.visible = t < .85; });
  const g = .9; COLHERAO.position.set(Math.cos(g) * .06, .1, Math.sin(g) * .06); COLHERAO.rotation.set(Math.sin(g) * .45, 0, -Math.cos(g) * .45);
  CHAMA.forEach((q, k) => { q.scale.y = .8 + .35 * Math.sin(lf * .8 + k * 2.1); });
  for (let i = 0; i < 6; i++) puff(FP.x, FOGAO_H + .28, FP.z, (lf + i * 7) % 42, { n: 2, seed: i, life: 42, size: .09, rise: .75, color: '#f4f4f4', op: .45 }); };
const TACO = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_bat', 'baseballbat'));
const hide = () => { MALVA.visible = CAPIM.visible = TACO.visible = false; };
const clip = (name, lf, o = {}) => { pose(S, Object.assign({ ry: Math.PI / 2, clip: [name, lf, o.loop !== false, o.up, o.mix] }, o)); S.bat.visible = false; S.hammer.visible = false;
  hide(); TACO.visible = !!o.bat; PZ.apoiar(S, 0); S.userData.assento = o.assento; S.shadow.visible = !o.assento; };
const zClip = (z, name, lf, o = {}) => { pose(z, Object.assign({ clip: [name, lf, o.loop !== false] }, o)); PZ.apoiar(z, 0); };
// ---------- espirro / tosse: o jogo não tem animação própria nos arquivos usados — antecipa, joga a cabeça (mistura com a pose curvada) e volta ----------
const golpe = (a, forte = 1) => a < -9 || a > 18 ? 0 : a < 0 ? -.0 : a < 4 ? a / 4 * forte : a < 9 ? forte : forte * (1 - (a - 9) / 9);
// partículas da boca + anéis de barulho (raio = alcance); age = quadros desde o espirro
const atchim = (c, age, o = {}) => { if (age < 0) return; const p = S.g.position, ry = S.g.rotation.y, h = o.h ?? 1.5;
  S.g.updateMatrixWorld(true); const hv = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());   // gotículas saem da boca (osso da cabeça)
  puff(hv.x + Math.sin(ry) * .3, hv.y - .02, hv.z + Math.cos(ry) * .3, age, { n: o.n ?? 16, seed: 9, life: 16, spread: .2, rise: -.2, size: o.size ?? .013, color: '#f4fbff', op: .95 });
  if (o.maxR !== 0) waves(p.x, p.z, age - 2, { period: 9, life: 30, maxR: o.maxR ?? 5, color: o.cor ?? '#ffd27a', until: o.until ?? 20 });
  if (o.tremor) c.shake(age, o.tremor); };
const tosse = (lf, ev) => Math.max(golpe(lf - ev, .8), golpe(lf - ev - 16, .6));
const mistura = (w, lf) => w > .01 ? ['s_painhead1', 30, false, clamp(w)] : undefined;
// ---------- ambientes ----------
const POSTE = new THREE.PointLight('#ffc98a', 0, 6, 1.4); scene.add(POSTE);   // luz quente de poste no personagem (cena noturna)
const base = () => { clarao(0); clima('', 0); pot.visible = false; POT.visible = false; hide(); PLANTA.forEach(m => { m.visible = true; }); POSTE.intensity = 0; };
const noiteRua = f => { base(); light('dark'); NC.show(); tileLuz('#969eb8'); POSTE.position.set(N(.8, 3.2).x, 2.4, N(.8, 3.2).z); POSTE.intensity = 7; };
const chuva = (f, cx, cz) => { base(); light('day'); RC.show(); clima('chuva', .7); tileLuz('#c4ccd8'); rain(cx, cz, f, 1);
  if (!chuva.ok) { pocas(RC, [[-2, 2.3, .8, .45], [1.5, .6, 1.1, .6], [3.2, 2.1, .6, .35], [-4.5, 1.3, 1.3, .6]]); chuva.ok = true; } chuvaChao(f); };
const dia = (C, tint = '#fff2de') => { base(); light('day'); C.show(); tileLuz(tint); };
const casaT = f => { base(); light('dawn'); KC.show(); TARDE.set(f); tileLuz('#fff2e0'); CASA.poltrona.sobrepor(false); };
const quartoT = f => { base(); light('dawn'); QC.show(); QT.mostrar(true); QN.mostrar(false); QT.set(f); tileLuz('#fff0dc'); };
const quartoN = f => { base(); light('dark'); QC.show(); QT.mostrar(false); QN.mostrar(true); QN.set(f); tileLuz('#a49a90'); };
const SYr = .7;
// horda do condomínio/centro: parada de costas → vira para o personagem → anda (pés na velocidade do corpo)
const horda = (f, lf, vira, lista, alvo) => lista.forEach(([zi, x, z, ry0], n) => { const a = lf - vira - n * 4, dx = alvo.x - x, dz = alvo.z - z, d = Math.hypot(dx, dz), ry1 = Math.atan2(dx, dz);
  if (a < 0) return zClip(Z[zi], 'z_idle', f + zi * 11, { x, z, ry: ry0 });
  const t = easeOut(clamp(a / 12)); let dr = ry1 - ry0; while (dr > Math.PI) dr -= 2 * Math.PI; while (dr < -Math.PI) dr += 2 * Math.PI;
  const anda = Math.min(Math.max(0, a - 12) / 30 * .6, Math.max(0, d - 1.6));
  zClip(Z[zi], anda > 0 ? (zi % 2 ? 'z_walk2' : 'z_walk') : 'z_idle', f + zi * 11, { x: x + dx / d * anda, z: z + dz / d * anda, ry: ry0 + dr * t }); });

run([
  // 0 — gancho: rua à noite, agachado entre zumbis de costas; espirra; todos viram
  (lf, f, len, c) => { noiteRua(f); const ev = len * .40, w = golpe(lf - ev), p = N(0, 4.05);
    if (lf < ev - 5) clip('s_forage', 18 + Math.sin(lf / 9) * 2, { x: p.x, z: p.z, ry: .35 }); else clip('s_sneakidle', lf, { x: p.x, z: p.z, ry: .35, mix: mistura(w, lf) }); atchim(c, lf - ev, { h: 1.2, maxR: 7, tremor: .12 });
    const q = (i, j) => [N(i, j).x, N(i, j).z]; horda(f, lf, ev + 10, [[0, ...q(-3.4, .8), -2.2], [3, ...q(.6, -.3), 3.1], [5, ...q(3.5, .9), 2.2], [8, ...q(-1.7, .1), -2.8]], p);
    camOn(c, p.x - .3, p.z - 1.0, lerp(9.0, 8.0, easeOut(clamp(lf / len))), .63); },
  // 1 — chuva: anda pela rua e se molha
  (lf, f, len, c) => { const t = lf / 30, p = rota([[-3.2, 1.2], [4, 1.2]], t, 1.35), q = R(p.x, p.z); chuva(f, q.x, q.z);
    clip('s_walk', lf, { x: q.x, z: q.z, ry: p.ry }); zClip(Z[2], 'z_walk', f, { x: R(-6.5 + t * .5, .2).x, z: R(0, .2).z, ry: Math.PI / 2 });
    camOn(c, q.x + .1, q.z, 7.0, SYr); },
  // 2 — encharcado e com frio, parado tremendo: o resfriado
  (lf, f, len, c) => { const q = R(1.0, 1.3); chuva(f, q.x, q.z); clip('s_shiver', lf, { x: q.x, z: q.z, ry: .65 });
    atchim(c, lf - len * .62, { h: 1.5, maxR: 0 }); camOn(c, q.x, q.z, lerp(5.8, 4.8, easeOut(clamp(lf / len))), SYr); },
  // 3 — os 4 níveis: sentado na cadeira do quarto
  (lf, f, len, c) => { quartoT(f); const p = A(5, 3.05); clip('s_satchair', lf, { x: p.x, z: p.z, ry: 0, up: ['s_painhead1', 30 + (lf % 40)], assento: Q.cadeira.userData.hs });
    camOn(c, A(4.1, 2.2).x, A(4.1, 2.2).z, lerp(8.0, 7.0, clamp(lf / len)), .59); },
  // 4 — espirro, depois tosse, depois lento
  (lf, f, len, c) => { quartoT(f); const e1 = len * .18, e2 = len * .45, k = len * .66;
    if (lf < k) { const p = A(3.2, 3.3), w = lf < e2 - 9 ? golpe(lf - e1) : tosse(lf, e2); clip('s_idle', lf, { x: p.x, z: p.z, ry: .7, mix: mistura(w, lf) });
      atchim(c, lf - e1, { maxR: 0 }); if (lf > e2 - 2) { atchim(c, lf - e2, { maxR: 0, n: 9 }); } camOn(c, p.x, p.z, 4.8, .575); }
    else { const r = rota([[3.2, 3.3], [4.6, 4.2]], (lf - k) / 30, .75), q = A(r.x, r.z); clip('s_walkslow', lf - k, { x: q.x, z: q.z, ry: r.ry }); camOn(c, A(3.8, 3.7).x, A(3.8, 3.7).z, 5.4, .58); } },
  // 5 — exemplo: furtivo perto dos zumbis... espirro; eles viram
  (lf, f, len, c) => { dia(DC); const ev = len * .66, r = rota([[-1.2, 2.4], [3, 2.4]], Math.min(lf, ev - 6) / 30, .55), q = D(r.x, r.z), w = golpe(lf - ev);
    clip(lf < ev - 6 ? 's_sneak' : 's_sneakidle', lf < ev - 6 ? lf * .8 : lf, { x: q.x, z: q.z, ry: r.ry, mix: mistura(w, lf) }); atchim(c, lf - ev, { h: 1.2, maxR: 6.5, cor: '#d83040', tremor: .14 });
    const z = (i, j) => [D(i, j).x, D(i, j).z]; horda(f, lf, ev + 8, [[1, ...z(-2.8, .2), -2.5], [4, ...z(.2, -.3), 3.1], [6, ...z(3.4, .5), 2.4], [9, ...z(1.7, .8), 2.9]], q);
    camOn(c, D(.2, 1.7).x, D(.2, 1.7).z, lerp(9.0, 7.8, easeOut(clamp(lf / len))), .575); },
  // 6 — mesmo lugar, com o Lenço: espirro abafado, ninguém vira
  (lf, f, len, c) => { dia(DC); const ev = len * .62, q = D(.6, 2.4), w = golpe(lf - ev, .6);
    clip('s_sneakidle', lf, { x: q.x, z: q.z, ry: Math.PI / 2, mix: mistura(w, lf) }); atchim(c, lf - ev, { h: 1.2, maxR: .8, cor: '#8fe04a', n: 5, size: .009, until: 0 });
    const z = (i, j) => [D(i, j).x, D(i, j).z]; horda(f, lf, 1e9, [[1, ...z(-2.8, .2), -2.5], [4, ...z(.2, -.3), 3.1], [6, ...z(3.4, .5), 2.4]], q);
    camOn(c, D(.5, 1.95).x, D(.5, 1.95).z, 7.4, .565); },
  // 7 — Coleta no mato: chega no pé da planta, agacha, colhe (o pé some e a Malva-comum fica na mão)
  (lf, f, len, c) => { base(); light('day'); FC.show(); FL.vida(f, 1); tileLuz(new THREE.Color(1.38, 1.32, 1.18)); const k = len * .17, col = len * .62;
    if (lf < k) { const r = rota([[-.7, 0], [.2, .4]], lf / 30, 1.15), q = FA(r.x, r.z); clip(r.fim ? 's_idle' : 's_walk', lf, { x: q.x, z: q.z, ry: r.ry }); }
    else { const q = FA(.2, .4); clip('s_forage', lf - k, { x: q.x, z: q.z, ry: 1.0 }); if (lf > col) { PLANTA[0].visible = false; naMao(MALVA, 'Bip01_Prop1', .3); } }
    FC.show(); PLANTA[0].visible = lf <= col; camOn(c, FA(.35, .45).x, FA(.35, .45).z, lerp(5.6, 4.6, easeOut(clamp(lf / len))), SYr); },
  // 8 — Doença: calafrio de pé → curva com ânsia → desaba sentado no chão, mão na cabeça
  (lf, f, len, c) => { quartoN(f); tileLuz('#c4baae'); const p = A(3.4, 3.2), k1 = len * .24, k2 = len * .64, bamb = Math.sin(lf * .11) * .09; POSTE.position.set(p.x + .9, 1.7, p.z + .9); POSTE.intensity = 3;
    if (lf < k1) clip('s_shiver', lf, { x: p.x + bamb * .4, z: p.z, ry: .7 + bamb });
    else if (lf < k2) { const a = lf - k1, ansia = Math.pow(Math.max(0, Math.sin(a / 22 * Math.PI * 2)), 2);   // dois a três engulhos
      clip('s_sneakidle', a, { x: p.x + Math.sin(.7) * ansia * .07, z: p.z + Math.cos(.7) * ansia * .07, ry: .7 + bamb * .5, mix: ['s_painhead1', 30, false, clamp(.25 + .7 * ansia)] });
      if (ansia > .6) atchim(c, a % 22 - 5, { h: 1.05, maxR: 0, n: 7, size: .012 }); }
    else if (lf < k2 + 40) clip('s_sitground_in', (lf - k2) * 1.4, { x: p.x, z: p.z, ry: .7, loop: false });
    else clip('s_sitground', lf, { x: p.x + bamb * .25, z: p.z, ry: .7 + bamb * .4, up: ['s_painhead1', 20 + (lf % 100)] });
    camOn(c, A(3.2, 2.4).x, A(3.2, 2.4).z, lerp(7.0, 5.8, easeOut(clamp(lf / len))), .575); },
  // 9 — cozinhar: panela de ensopado fervendo no fogão (a mesma do EP26); no meio, punch-in na panela
  (lf, f, len, c) => { casaT(f); const p = K(7.2, 1.05), ry = Math.atan2(FP.x - p.x, FP.z - p.z); clip('s_idle', lf, { x: p.x, z: p.z, ry }); ferver(lf);
    const q = easeOut(clamp((lf - len * .34) / 12));
    camOn(c, lerp(K(7.4, 1.4).x, (p.x + FP.x) / 2 + .18, q), lerp(K(7.4, 1.4).z, (p.z + FP.z) / 2 - .08, q), lerp(6.8, 5.0, q) - .2 * clamp(lf / len), lerp(.64, .6, q)); },
  // 10 — mastiga o Capim-limão (erva na mão)
  (lf, f, len, c) => { casaT(f); const p = K(6.0, 4.4); clip('s_pills', lf, { x: p.x, z: p.z, ry: .8 }); naMao(CAPIM, 'Bip01_Prop2', .22); camOn(c, p.x + .1, p.z, lerp(5.2, 4.4, easeOut(clamp(lf / len))), SYr); },
  // 11 — banho: lava-se na pia da bancada; a água cai da torneira na cuba
  (lf, f, len, c) => { base(); light('dawn'); BC.show(); BANHO.set(f); tileLuz('#e2d8c8'); const p = B(1.78, .82), s = B(2.16, .06); clip('s_idle', lf, { x: p.x, z: p.z, ry: 2.55, up: ['s_wipe', lf] });
    [0, 8, 16].forEach((d, n) => puff(s.x - .05, 1.22, s.z + .12, (lf + d) % 24, { n: 5, seed: 12 + n, life: 24, spread: .12, rise: -.35, size: .035, color: '#9fd4ff', op: .85 }));
    camOn(c, B(1.95, .75).x, B(1.95, .75).z, lerp(5.8, 4.8, easeOut(clamp(lf / len))), SYr); },
  // 12 — traços: sala, parado, respirando
  (lf, f, len, c) => { casaT(f); const p = K(3.6, 3.4); clip(lf < len * .6 ? 's_idle' : 's_stretch', lf < len * .6 ? lf : lf - len * .6, { x: p.x, z: p.z, ry: .75, loop: lf < len * .6 }); camOn0(c, p.x, p.z, 8.2, .69); },
  // 13 — fecho: na chuva, parado com o taco; zumbis ao longe
  (lf, f, len, c) => { const q = R(.2, 1.4); chuva(f, q.x, q.z); clip('s_idlebat', lf, { x: q.x, z: q.z, ry: .7, bat: true });
    [[2, -5.8, 2.1], [7, -4.8, .5], [10, 5.8, .5]].forEach(([zi, i, j]) => { const d = lf / 30 * .45, a = Math.atan2(.2 - i, 1.4 - j), z = R(i + Math.sin(a) * d, j + Math.cos(a) * d); zClip(Z[zi], zi % 2 ? 'z_walk2' : 'z_walk', f + zi * 9, { x: z.x, z: z.z, ry: a }); });
    camOn(c, q.x - .4, q.z - .4, lerp(5.4, 6.8, easeOut(clamp(lf / len))), .575); },
]);
