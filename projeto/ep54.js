// EP 54 — Barricada — cenas 3D. Roteiro: roteiros/ep54-tabuas-barra.md (decupagem T0–T11).
// Lugar: casaDentro com três janelas na parede do fundo (tábuas, barras, chapa), sprites de barricada do próprio jogo.
import { THREE, PZ, pose, S, scene, puff, prop, U } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, casaDentro, umaLuz, sombras, luzDoDia } from './cenarios.js';
import { aberturaFogueira, prepararAbertura } from './animacoes.js';
import { vestidoCom, zumbiDoTraje } from './extra/zumbis.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_thumbsup', 's_emotestop', 's_emoteno', 's_emoteyes', 's_emoteclap', 's_emoteundecided', 's_emotewavehi', 's_hammer', 's_blowtorch', 's_walk', 'z_doorbang', 'z_walk', 'z_idle'));

// ---------- lugar ----------
const JA = 1, JB = 3, JC = 5;   // janelas A (tábuas), B (barras), C (chapa)
const CASA = casaDentro(-60, 80, { janelasN: [JA, JB, JC], tv: false, barricadas: false, semCozinha: true }), CS = CASA.C;
const P = (i, j) => CS.at(i, j);
const TABUAS = [9, 11, 13, 15].map(n => CS.parede('N', 'carpentry_01_' + n, JA, 0, { off: .05 }));
const BARRA = CS.parede('N', 'constructedobjects_01_53', JB, 0, { off: .05 });
const CHAPA = CS.parede('N', 'constructedobjects_01_25', JC, 0, { off: .05 });
const MESA = CS.obj('furniture_tables_high_01_12', 2, .05, { m3d: true, w: .9, d: .9 });
// vidro da janela das barras meio transparente: o zumbi lá fora aparece pelas frestas
CS.G.children.filter(m => m.userData.tile === 'fixtures_windows_01_17' && Math.abs(m.position.x - JB) < .1).forEach(m => { const t = m.material.clone(); t.userData = m.material.userData; t.transparent = true; t.opacity = .4; t.alphaTest = .05; t.depthWrite = false; m.material = t; });
const CHAPA_P = CHAPA.position.clone();
const tabuas = n => TABUAS.forEach((m, i) => { m.visible = i === n - 1; });
const LUZ = luzDoDia();

// ---------- zumbis lá fora ----------
// trajes do jogo (os zumbis mais novos do catálogo). ZS = os que chegam nas janelas; LONGE = bando sorteado (semente fixa), visível por cima da parede
const ZS = [], LONGE = [];
const sorte = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(5422);
const TRAJES_Z = ['Generic01', 'Farmer', 'Generic02', 'ConstructionWorker', 'Generic03', 'Hunter', 'Camper', 'Generic04', 'Chef', 'Generic05', 'Inmate', 'Fisherman'];
const carregaZumbis = async () => { for (let k = 0; k < TRAJES_Z.length; k++) { const z = await zumbiDoTraje(TRAJES_Z[k], scene, { seed: 11 + k }); z.g.visible = false; (k < 3 ? ZS : LONGE).push(z); }
  // um por faixa de x (sem amontoar), distância, fase e passo sorteados
  LONGE.forEach((z, k) => { z.ronda = { i: -.6 + k * .92 + sorte() * .5, j: -1.6 - sorte() * 1.2, fase: Math.floor(sorte() * 90), anda: sorte() < .5, ry: (sorte() - .5) * 1.1 }; }); };
const ronda = f => LONGE.forEach(z => { const r = z.ronda, p = P(r.i + (r.anda ? Math.sin((f + r.fase * 7) * .012) * .35 : 0), r.j); z.g.visible = true;
  pose(z, { x: p.x, z: p.z, ry: r.ry, clip: [r.anda ? 'z_walk' : 'z_idle', f * .8 + r.fase, true] }); PZ.apoiar(z, 0); if (z.shadow) z.shadow.visible = false; });
const zumbi = (k, w, f, clip = 'z_doorbang', dx = 0) => { const z = ZS[k], p = P(w - .48 + dx, -.98); z.g.visible = true; pose(z, { x: p.x, z: p.z, ry: 0, clip: [clip, f * .8 + k * 11, true] }); PZ.apoiar(z, 0); if (z.shadow) z.shadow.visible = false; };

// ---------- elenco, mãos e objetos ----------
let H = null, HS = null, MARTELO, MACARICO, TABUA_MAO, HASTE_MAO, CHAPA_MAO, ITENS = {}, TAMPO = .68;
const cx = new THREE.Box3(), v = new THREE.Vector3();
const roupa = ['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_WorkBoots', 'Gloves_LeatherGloves'];
window.__TILES.push((async () => {
  await carregaZumbis();
  H = await vestidoCom(roupa, scene, { hair: 'short' }); HS = await vestidoCom([...roupa, 'Glasses_SafetyGoggles'], scene, { hair: 'short' });
  for (const h of [H, HS]) { h.g.visible = false; sombras(h.g); }
  for (const c of ['LightSource', 'ToolWeapon', 'MaterialWeapon', 'Material', 'JunkWeapon', 'Tool']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const mao = (h, osso, malha, tex, tam) => { const m = PZ.attach(h, osso, PZ.propMesh(malha, tex)); h.g.updateMatrixWorld(true); m.scale.multiplyScalar(tam / maior(m)); m.visible = false; return m; };
  MARTELO = mao(H, 'Bip01_Prop1', 'w_hammer', 'hammer', .34); TABUA_MAO = mao(H, 'Bip01_Prop2', 'plank', 'plank', 1.05); TABUA_MAO.rotateX(Math.PI / 2);
  MACARICO = mao(HS, 'Bip01_Prop1', 'w_blowtorch', 'blowtorch', .46); MACARICO.scale.x *= 2.6; MACARICO.scale.z *= 1.9; HASTE_MAO = mao(HS, 'Bip01_Prop2', 'steelrod', 'steelrod', .9); CHAPA_MAO = mao(HS, 'Bip01_Prop2', 'metalsheet', 'metalsheet', .9);
  // objeto do jogo apoiado pela base: maior lado em metros reais
  const novo = (n, m) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it);
    g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v); it.scale.multiplyScalar(m / Math.max(v.x, v.y, v.z, .001));
    g.updateMatrixWorld(true); cx.setFromObject(it); it.position.y -= cx.min.y; it.position.x -= (cx.min.x + cx.max.x) / 2; it.position.z -= (cx.min.z + cx.max.z) / 2; sombras(g); scene.add(g); return g; };
  CS.G.updateMatrixWorld(true); TAMPO = cx.setFromObject(MESA).max.y;
  const em = (nome, n, m, i, j, ry = 0, y = TAMPO) => { const g = novo(n, m), p = P(i, j); g.position.set(p.x, y, p.z); g.rotation.y = ry; g.visible = false; ITENS[nome] = g; };
  // tampo da mesa: 0,54 (x) × 0,99 (z), centro em P(2, .05). Lampião no centro; o resto em volta, comprido no sentido da mesa e todo dentro do tampo
  em('pregos', 'nails', .16, 1.9, .34, .5); em('caixa', 'nailsbox', .16, 2.13, .3, .3); em('marreta', 'clubhammer', .32, 1.9, -.25, .15); em('martelo2', 'hammerforged', .32, 2.13, -.22, -.2);
  em('haste1', 'steelrod', .72, 1.83, .05); em('haste2', 'steelrod', .72, 2.15, .06, .04); em('haste3', 'steelrod', .72, 2.21, .02, -.04);
  em('lampiao', 'lantern_hurricane_handleupon', .33, 2, .05); em('macarico', 'blowtorch', .28, 1.86, .33, .8);
  em('quebrada', 'plank_broken', .8, .35, .45, .5, .03);
  ITENS.macarico.rotation.z = Math.PI / 2; ITENS.macarico.position.y += .04;
  CS.G.updateMatrixWorld(true); sombras(CS.G);
  [CS.G, H.g, HS.g, ...ZS.map(z => z.g), ...LONGE.map(z => z.g), ...Object.values(ITENS)].forEach(o => umaLuz(o));
  acende(ITENS.lampiao);
})());

// ---------- lampião aceso ----------
// textura "aceso" do próprio jogo: o vidro (parte de cima do desenho) brilha sozinho; halo em volta e poça de luz no tampo
let HALO = null, POCA = null;
const mancha = (paradas) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  paradas.forEach(([p, cor]) => g.addColorStop(p, cor)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const acende = lamp => { lamp.traverse(o => { if (!o.isMesh) return; const img = o.material.map.image, c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0); x.fillStyle = '#000'; x.fillRect(0, c.height * .575, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; o.material = o.material.clone(); o.material.emissive.set('#ffd27a'); o.material.emissiveMap = t; o.material.emissiveIntensity = 1.5; o.castShadow = false; });
  const luzAd = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  HALO = new THREE.Sprite(new THREE.SpriteMaterial({ map: mancha([[0, 'rgba(255,225,150,.95)'], [.18, 'rgba(255,190,90,.55)'], [.5, 'rgba(255,150,50,.16)'], [1, 'rgba(255,140,40,0)']]), ...luzAd }));
  HALO.position.set(lamp.position.x, lamp.position.y + .14, lamp.position.z); scene.add(HALO);
  POCA = new THREE.Mesh(new THREE.PlaneGeometry(.54, .96), new THREE.MeshBasicMaterial({ map: mancha([[0, 'rgba(255,190,100,.28)'], [.55, 'rgba(255,160,60,.12)'], [1, 'rgba(255,140,40,0)']]), ...luzAd }));
  POCA.rotation.x = -Math.PI / 2; POCA.position.set(lamp.position.x, TAMPO + .004, lamp.position.z); scene.add(POCA); };
// chama: tremula de leve (mesma conta em qualquer quadro)
const lampiao = f => { if (!HALO) return; const k = 1 + .05 * Math.sin(f * .9) + .03 * Math.sin(f * 2.3 + 1.7), p = ITENS.lampiao.position;
  HALO.scale.setScalar(.75 * k); HALO.material.opacity = .75 * k; POCA.material.opacity = k; LUZ.PL.intensity = 5.5 * k; LUZ.PL.distance = 4.5; LUZ.PL.position.set(p.x + .12, TAMPO + .32, p.z + .28); };

// ---------- tamanho real (maior lado da malha, em metros) ----------
const maior = o => { let M = 0; o.updateMatrixWorld(true); o.traverse(m => { if (!m.isMesh) return; m.geometry.computeBoundingBox(); const g = m.geometry.boundingBox.getSize(new THREE.Vector3()), e = new THREE.Vector3().setFromMatrixScale(m.matrixWorld); M = Math.max(M, g.x * e.x, g.y * e.y, g.z * e.z); }); return M; };
// itens soltos da casa (casaDentro): escala real só neste episódio, com a base no mesmo lugar; o que está no chão assenta. Carregam depois: conferir a cada quadro
const CASA_TAM = { waterbottle: .24, beerbottle: .25, book_coffeetable: .3, tincanempty: .11 };
const FORA = ['carddeck', 'cigpack', 'cigarette2'];   // em cima da mesa de sprite (sem tampo medido): liam soltos no ar
const acerta = () => CS.G.traverse(o => { const n = o.userData.item; if (!n || o.userData.acertado) return; o.userData.acertado = true;
  if (FORA.includes(n)) { o.visible = false; return; } const m = CASA_TAM[n]; if (!m) return;
  o.parent.updateMatrixWorld(true); const a = new THREE.Box3().setFromObject(o); o.scale.multiplyScalar(m / maior(o)); o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o);
  const d = new THREE.Vector3((a.min.x + a.max.x - b.min.x - b.max.x) / 2, (a.min.y < .1 ? .015 : a.min.y) - b.min.y, (a.min.z + a.max.z - b.min.z - b.max.z) / 2);
  o.position.add(d.applyQuaternion(o.parent.getWorldQuaternion(new THREE.Quaternion()).invert())); });

// ---------- personagem ----------
const CAMV = Math.PI / 4;
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] && E.PAL[k][w] != null ? E.PAL[k][w] * 30 : len * i / t.length * .75; };
let QUEM = null;
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = false; const h = o.solda ? HS : H; QUEM = h; h.g.visible = true; (o.solda ? H : HS).g.visible = false;
  h.posClip = o.deitada ? () => dobra(h, ry) : null;
  pose(h, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(h, 0); if (h.shadow) h.shadow.visible = false;
  MARTELO.visible = !!o.martelo; TABUA_MAO.visible = !!o.tabua; if (o.tabua) { TABUA_MAO.matrixAutoUpdate = true; if (o.deitada) deitaTabua(h, ry); } MACARICO.visible = !!o.macarico; HASTE_MAO.visible = !!o.haste; CHAPA_MAO.visible = !!o.chapa; if (o.chapa) levaChapa(h, ry); };
// tábua deitada na mão: comprimento na horizontal (para onde o corpo olha), face larga para cima, segura pelo meio
const deitaTabua = (h, ry) => { h.g.updateMatrixWorld(true); const osso = TABUA_MAO.parent, { P3, frente, fora } = eixos(h, ry);
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry + Math.PI), esc = new THREE.Vector3(1, 1, 1).multiplyScalar(1.05 / 1.079);
  const meio = P3('Bip01_L_Hand').addScaledVector(fora, .02).addScaledVector(frente, .2); meio.y -= .045;
  const pos = meio.sub(new THREE.Vector3(0, 0, -.54).multiply(esc).applyQuaternion(q));
  TABUA_MAO.matrixAutoUpdate = false; TABUA_MAO.matrix.copy(osso.matrixWorld).invert().multiply(new THREE.Matrix4().compose(pos, q, esc)); TABUA_MAO.matrixWorldNeedsUpdate = true; };
// lado de fora do braço da tábua (horizontal, perpendicular ao corpo)
const eixos = (h, ry) => { const B = h.pz.bones, P3 = n => new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld);
  const frente = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry)), fora = P3('Bip01_L_UpperArm').sub(P3('Bip01_Spine1')).setY(0); fora.addScaledVector(frente, -fora.dot(frente)).normalize(); return { P3, frente, fora }; };
const dobra = (h, ry) => { h.g.updateMatrixWorld(true); const { P3, frente, fora } = eixos(h, ry);
  const braco = P3('Bip01_L_Forearm').sub(P3('Bip01_L_UpperArm')); giraOsso(h, 'Bip01_L_UpperArm', braco, braco.clone().normalize().addScaledVector(fora, .3));
  giraOsso(h, 'Bip01_L_Forearm', P3('Bip01_L_Hand').sub(P3('Bip01_L_Forearm')), frente.clone().addScaledVector(fora, .28).setY(.16)); };
// antebraço da mão da tábua dobrado para a frente e o braço um pouco aberto: a tábua vai apoiada na mão, sem atravessar o corpo
const giraOsso = (h, nome, de, para) => { const B = h.pz.bones[nome]; h.g.updateMatrixWorld(true);
  const c = new THREE.Vector3().setFromMatrixPosition(B.matrixWorld), q = new THREE.Quaternion().setFromUnitVectors(de.clone().normalize(), para.clone().normalize());
  const R = new THREE.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
  new THREE.Matrix4().copy(B.parent.matrixWorld).invert().multiply(R).multiply(B.matrixWorld).decompose(B.position, B.quaternion, B.scale); h.g.updateMatrixWorld(true); };
// chapa carregada em pé ao lado do corpo (do lado da câmera), comprida no sentido do passo, segura pela borda de cima. Placa de 0,9 × 0,55 m
const levaChapa = (h, ry) => { h.g.updateMatrixWorld(true); const osso = CHAPA_MAO.parent, B = h.pz.bones, pos = n => new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld);
  const lado = pos('Bip01_L_UpperArm').x + pos('Bip01_L_UpperArm').z > pos('Bip01_R_UpperArm').x + pos('Bip01_R_UpperArm').z ? 'L' : 'R';
  const up = new THREE.Vector3(0, 1, 0), tras = new THREE.Vector3(-Math.sin(ry), 0, -Math.cos(ry)), lateral = new THREE.Vector3().crossVectors(tras, up);
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(up, lateral, tras)), esc = new THREE.Vector3(.55 / .176, 1, .9 / .452);
  const fora = pos('Bip01_' + lado + '_UpperArm').sub(pos('Bip01_Spine1')).setY(0).normalize(), c = pos('Bip01_' + lado + '_Hand').addScaledVector(fora, .07); c.y -= .24;
  c.sub(new THREE.Vector3(0, .004, -.226).multiply(esc).applyQuaternion(q));
  CHAPA_MAO.matrixAutoUpdate = false; CHAPA_MAO.matrix.copy(osso.matrixWorld).invert().multiply(new THREE.Matrix4().compose(c, q, esc)); CHAPA_MAO.matrixWorldNeedsUpdate = true; };
// chama na ponta do maçarico (o bico)
const chama = (h, f) => { h.g.updateMatrixWorld(true); const p = MACARICO.localToWorld(new THREE.Vector3(0, .368, -.03)); puff(p.x, p.y, p.z, f % 5, { n: 6, seed: f % 4 + 2, life: 5, size: .05, rise: .05, color: f % 2 ? '#8fd8ff' : '#ffb347', op: .95 }); };
// parado, com os gestos do jogo por cima (entra e sai em mistura)
const atua = (lf, f, pos, ry, gestos = [], o = {}) => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, 's_idle', f * .8, { ...o, mix: m }); };
// junto da janela w, de frente para ela (um passo ao lado para não tapar o vão)
const NA_JANELA = w => { const p = P(w + (w === JA ? .22 : .32), .05), j = P(w, -.5); return { x: p.x, z: p.z, ry: face(p.x, p.z, j.x, j.z) }; };

const QUINTAL = .55;
// ---------- câmera: chaves [quadro, ponto, altura, perto]; perto = 1 sobe os pés acima das modais ----------
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0, p0 = 0] = ch[k], [t1, b, h1, p1 = 0] = ch[k + 1], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0);
  camOn(c, lerp(a.x, b.x, q) - QUINTAL, lerp(a.z, b.z, q) - QUINTAL, h * 1.18, .45, lerp(p0 ? .95 : 1, p1 ? .95 : 1, t)); };
const SALA = P(2.5, 2), JAN = w => P(w + .12, -.45);
// pancada do zumbi: a tábua treme e solta poeira (o bate do z_doorbang)
const pancada = f => { const k = f % 24; if (k > 5) return; TABUAS.forEach(m => { m.position.x = JA + (k % 2 ? .022 : -.022); }); const p = P(JA, -.4); puff(p.x, 1.3, p.z, k, { n: 5, seed: (f / 24 | 0) % 7 + 1, life: 7, size: .04, rise: -.2, color: '#c9ab84', op: .8 }); };
const faisca = (w, lf) => { const p = P(w + .12, -.3); puff(p.x, 1.25, p.z, lf % 9, { n: 5, seed: (lf / 9 | 0) % 5 + 3, life: 9, size: .035, rise: -.35, color: '#ffd070', op: .95 }); };
const limpa = () => { TABUAS.forEach(m => { m.position.x = JA; }); tabuas(0); BARRA.visible = false; CHAPA.visible = false; CHAPA.position.copy(CHAPA_P); [...ZS, ...LONGE].forEach(z => { z.g.visible = false; }); Object.values(ITENS).forEach(g => { g.visible = false; });
  ['lampiao'].forEach(n => { if (ITENS[n]) ITENS[n].visible = true; }); };
const mostra = (...ns) => ns.forEach(n => { if (ITENS[n]) ITENS[n].visible = true; });

const TOMADAS = [
  // T0 gancho: janela A com 4 tábuas, janela B com barras; aberto do alto e desce
  (lf, f, len, c) => { const w = x => na(0, x, len); tabuas(4); BARRA.visible = true; zumbi(0, JA, f); zumbi(1, JB, f + 9);
    atua(lf, f, P(2.15, .8), CAMV, [[w('mais'), 's_thumbsup']]); voo(c, lf, [[0, SALA, 13], [34, SALA, 12.4], [len, P(2.1, -.35), 6.8, 1]]); },
  // T1 zumbi bate: recua um passo da janela A, alerta
  (lf, f, len, c) => { const w = x => na(1, x, len); tabuas(4); BARRA.visible = true; zumbi(0, JA, f * 1.1); pancada(f);
    atua(lf, f, P(1.6, .7), lf < w('Zerou') ? face(P(1.6, .7).x, P(1.6, .7).z, P(1, -.5).x, P(1, -.5).z) : CAMV, [[w('Zerou'), 's_emotestop']]);
    voo(c, lf, [[0, JAN(JA), 6.4, 1], [len, JAN(JA), 5.9, 1]]); },
  // T2 o que a tábua pede: martelo e tábua na mão, pregos na mesa
  (lf, f, len, c) => { BARRA.visible = true; mostra('pregos', 'caixa', 'marreta', 'martelo2'); const p = P(1.35, .7);
    ele(p, CAMV + .45, 's_idle', f * .8, { martelo: true, tabua: true, deitada: true }); voo(c, lf, [[0, P(0.95, .1), 6.2, 1], [len, P(0.95, .1), 5.7, 1]]); },
  // T3 prega as quatro: cada martelada fecha um pedaço
  (lf, f, len, c) => { BARRA.visible = true; mostra('pregos', 'caixa'); const n = Math.min(4, Math.floor(clamp((lf - 8) / (len * .72)) * 4.001)); tabuas(n);
    const p = NA_JANELA(JA); ele(p, p.ry, 's_hammer', f * .8, { martelo: true, tabua: n < 4 });
    voo(c, lf, [[0, JAN(JA), 6.4, 1], [len, JAN(JA), 5.6, 1]]); },
  // T4 o zumbi quebra uma: 4 → 3, a tábua cai
  (lf, f, len, c) => { const w = x => na(4, x, len); BARRA.visible = true; const cai = w('acabou'); tabuas(lf < cai ? 4 : 3); zumbi(0, JA, f * 1.15); pancada(f);
    const q = ITENS.quebrada; if (q && lf >= cai) { q.visible = true; const t = clamp((lf - cai) / 10); q.position.y = lerp(1.35, .03, t * t); q.rotation.z = (1 - t) * .9; }
    atua(lf, f, P(1.65, .7), CAMV, [[cai + 6, 's_emoteno']], { martelo: true });
    voo(c, lf, [[0, JAN(JA), 5.9, 1], [len, JAN(JA), 5.5, 1]]); },
  // T5 a virada: entre as duas janelas, comemora
  (lf, f, len, c) => { const w = x => na(5, x, len); tabuas(3); BARRA.visible = true; atua(lf, f, P(2.2, .75), CAMV, [[w('quatro mil'), 's_emoteclap']]);
    voo(c, lf, [[0, P(2.1, -.35), 7.2, 1], [len, P(2.1, -.35), 6.7, 1]]); },
  // T6 o que a barra pede: solda com o maçarico, a barra se firma no fim
  (lf, f, len, c) => { tabuas(3); mostra('haste1', 'haste2', 'haste3'); const fim = len * .72; BARRA.visible = lf >= fim; const p = NA_JANELA(JB);
    ele(p, p.ry, 's_blowtorch', f * .8, { solda: true, macarico: true, haste: lf < fim }); if (lf > 6 && lf < fim + 6) { faisca(JB, lf); chama(HS, f); }
    voo(c, lf, [[0, JAN(JB), 6.2, 1], [len, JAN(JB), 5.5, 1]]); },
  // T7 a fresta: olha pelas barras, o zumbi anda lá fora
  (lf, f, len, c) => { const w = x => na(7, x, len); tabuas(3); BARRA.visible = true; zumbi(1, JB, f, 'z_walk', lerp(-.25, .25, lf / len));
    const q = P(JB + .95, .1), j = P(JB, -.5), p = { x: q.x, z: q.z, ry: face(q.x, q.z, j.x, j.z) }; atua(lf, f, p, lf < w('ver') ? p.ry : CAMV, [[w('ver'), 's_emoteyes']]);
    voo(c, lf, [[0, JAN(JB), 6.0, 1], [len, JAN(JB), 5.0, 1]]); },
  // T8 suspense: leva a chapa até a janela C
  (lf, f, len, c) => { tabuas(3); BARRA.visible = true; const q = rota([[P(3.4, 1.2).x, P(3.4, 1.2).z], [NA_JANELA(JC).x, NA_JANELA(JC).z]], lf / 30, VEL.s_walk * .9);
    ele(q, q.fim ? NA_JANELA(JC).ry : q.ry, q.fim ? 's_idle' : 's_walk', q.fim ? f * .8 : lf, { solda: true, chapa: true });
    voo(c, lf, [[0, P(4, -.2), 7.0, 1], [len, P(4.9, -.35), 6.2, 1]]); },
  // T9 solda a chapa e comemora
  (lf, f, len, c) => { const w = x => na(9, x, len); tabuas(3); BARRA.visible = true; const firma = w('cinco'); CHAPA.visible = true; if (lf < firma) { CHAPA.position.y -= .07; CHAPA.position.x += lf % 8 < 4 ? .012 : -.012; }   // encostada e solta até a solda firmar
    const p = NA_JANELA(JC);
    if (lf < firma + 8) { ele(p, p.ry, 's_blowtorch', f * .8, { solda: true, macarico: true }); if (lf > 4) { faisca(JC, lf); chama(HS, f); } }
    else atua(lf, f, p, CAMV, [[firma + 8, 's_emoteclap']], { solda: true, macarico: true });
    voo(c, lf, [[0, P(JC + .55, -.02), 6.5, 1], [len, P(JC + .55, -.02), 6.1, 1]]); },
  // T10 o porém: as três janelas, do alto, de frente para a câmera
  (lf, f, len, c) => { const w = x => na(10, x, len); tabuas(3); BARRA.visible = true; CHAPA.visible = true; [JA, JB, JC].forEach((j, k) => zumbi(k, j, f + k * 7));
    atua(lf, f, P(3.4, 1.0), CAMV, [[w('tapa'), 's_emoteundecided']]); voo(c, lf, [[0, P(3.1, -.3), 9.0, 1], [len, P(3.1, -.3), 8.4, 1]]); },
  // T11 regra: prega a quarta, acena; a câmera sobe
  (lf, f, len, c) => { const w = x => na(11, x, len); BARRA.visible = true; CHAPA.visible = true; zumbi(0, JA, f); const prega = Math.round(len * .34), m = w('Manda'); tabuas(lf < prega ? 3 : 4);
    const p = NA_JANELA(JA); if (lf < m) ele(p, p.ry, 's_hammer', f * .8, { martelo: true, tabua: lf < prega });
    else atua(lf, f, p, CAMV, [[m, 's_emotewavehi']], { martelo: true });
    voo(c, lf, [[0, JAN(JA), 5.8, 1], [m, JAN(JA), 6.0, 1], [len, SALA, 12.5]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { limpa(); if (!H) return; LUZ.hora(18.3); lampiao(f);
  CASA.atualizar?.(f); acerta(); ronda(f); CS.G.visible = true; fn(lf, f, len, c); }));
