// EP 55 — O relógio do corpo — cenas 3D. Roteiro: roteiros/ep55-abate-relogio.md.
// 16/12 (Bruno, 2ª volta): cada tomada é um lugar montado com o que já existe — mata densa 3D (floresta), pátio de abate do EP39 (lugar fixo do nicho)
// e a estrada com faixas; caçador com traje camuflado do jogo, rifle com clarão do jogo.
import { THREE, PZ, pose, S, light, scene, cam, puff, prop, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, floresta, arvore3d, fazenda, patioAbate, estrada, neblina } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, pesAcimaModais } from './animacoes.js';
import { vestidoCom } from './extra/zumbis.js';
import * as FX from './extra/fx.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;
window.__TILES.push(PZ.addClips('s_lootlow', 's_thumbsup', 's_emoteno', 's_emoteshrug', 's_emoteyes', 's_emotesmellbad', 's_emotethumbsdown', 's_emotewavehi', 's_hammer', 's_making', 's_walk', 's_idleaimrifle', 's_attackrifle', 's_idlehammer_surface', 's_walkrifle'));

// ---------- lugares ----------
const FZ = fazenda(-10, 75), PA = patioAbate(FZ, { estrado: false }), { C: CF, W } = PA;
{ const R = k => { const x = Math.sin(k * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };
  const mato = [40, 41, 42, 43, 16, 17, 18].map(n => 'e_newgrass_1_' + n), seco = ['d_generic_1_46', 'd_generic_1_51', 'd_generic_1_52', 'd_generic_1_53', 'd_generic_1_80', 'd_generic_1_81'];
  for (let k = 0; k < 90; k++) { const i = -7.5 + R(k) * 8, j = -1.5 + R(k + 200) * 13; if (i > -4.7 && i < -2.3 && j > -.5 && j < 3.5) continue;
    try { if (k % 3 === 0) CF.chao('d_floorleaves_1_' + [0, 1, 2, 4, 5, 6, 8, 9][k % 8], Math.round(i), Math.round(j), Math.round(i), Math.round(j), { y: .042 + k * .00002 });
      else { const m = CF.placa(k % 3 === 1 ? mato[k % mato.length] : seco[k % seco.length], i, j); m.scale.setScalar(.45 + R(k + 400) * .35); } } catch (e) {} } }
// cercas fechadas: cada peça do jogo só traz o poste de um lado; mourão (fencing_01_19) em todo vértice onde há trilho (quinas, pontas e batentes)
const CERCADOS = [[-11, -3, -8, -1, ['e-4', 'e-3']], [2, 10, -8, -1, ['w-4', 'w-3']], [2, 8, 2, 7, ['w2', 'w3']]];
{ const V = new Map(), seg = (i, j, di, dj) => [[i, j], [i + di, j + dj]].forEach(([a, b]) => V.set(a + ',' + b, [a, b]));
  CERCADOS.forEach(([i0, i1, j0, j1, gate]) => { for (let i = i0; i <= i1; i++) { seg(i, j0, 1, 0); seg(i, j1 + 1, 1, 0); }
    for (let j = j0; j <= j1; j++) { if (!gate.includes('w' + j)) seg(i0, j, 0, 1); if (!gate.includes('e' + j)) seg(i1 + 1, j, 0, 1); } });
  V.forEach(([i, j]) => CF.mourao('fencing_01_19', i, j)); }
// nada de capim, folhagem ou arbusto encostado na cerca (o desenho em pé passava por cima dos trilhos)
const pertoCerca = (x, z, m = 1.15) => CERCADOS.some(([i0, i1, j0, j1]) => { const x0 = i0 - .5, x1 = i1 + .5, z0 = j0 - .5, z1 = j1 + .5;
  const h = x > x0 - m && x < x1 + m && (Math.abs(z - z0) < m || Math.abs(z - z1) < m), v = z > z0 - m && z < z1 + m && (Math.abs(x - x0) < m || Math.abs(x - x1) < m); return h || v; });
CF.G.children.forEach(o => { if (/^(e_newgrass|d_plants|d_generic|f_bushes|d_floorleaves)/.test(o.userData.tile || '') && !o.isInstancedMesh && pertoCerca(o.position.x, o.position.z)) o.visible = false; });
// bancadas em 3D (o desenho em pé da mesa 2D cortava tudo o que estava em cima)
const BANCADAS = PA.MESAS.map(m => { m.visible = false; return CF.obj('furniture_tables_high_01_12', m.position.x, m.position.z, { m3d: true }); });
const TAMPO = .675;
const MATA = floresta(200, 200, { densa: true, livre: [...Array(15).keys()].flatMap(a => [...Array(15).keys()].map(b => [a - 8, b - 7])).filter(([i, j]) => Math.abs(j - 2 * i) <= 4 || (i > -2 && j > -2)) });   // clareira: linha do tiro, fuga e frente da câmera
const EST = estrada(300, 300);
const LUGARES = [FZ, MATA, EST];
const sombras = g => g.traverse(m => { if (m.isMesh && m.geometry?.type === 'CircleGeometry' && m.material?.color?.getHex() === 0) { m.visible = false; return; }
  if (m.isMesh && !m.material?.isMeshBasicMaterial && !m.isPoints) { m.castShadow = true; m.receiveShadow = true; } });
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;

// ---------- uma luz só para tudo (Bruno, 17/12) ----------
// os sprites do cenário eram materiais sem luz (só uma tinta), enquanto personagem, itens e bichos seguiam sol, céu e lampião. Agora tudo é Lambert.
const semDobra = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;'); };
function umaLuz(raiz) { raiz.updateMatrixWorld(true); const feitos = new Map(), q = new THREE.Quaternion();
  raiz.traverse(o => { if (!o.isMesh || o.userData.semLuz) return; const a = o.material; if (!a || Array.isArray(a)) return;
    if (a.isMeshLambertMaterial) { if (a.emissiveMap) a.emissiveIntensity = 0; return; }   // modelos do jogo: sem brilho próprio
    if (!a.isMeshBasicMaterial || a.blending === THREE.AdditiveBlending || !a.map && !a.userData.tint) return;
    const volume = o.parent?.parent?.userData?.h !== undefined && o.geometry.type === 'BoxGeometry' && !o.userData.tile;   // peça de móvel 3D: mantém as faces
    let m = feitos.get(a); if (!m) { m = new THREE.MeshLambertMaterial({ map: a.map, color: (a.userData.tint || a.color).clone(), alphaTest: a.alphaTest, side: a.side, transparent: a.transparent, opacity: a.opacity, depthWrite: a.depthWrite });
      if (!volume) m.onBeforeCompile = semDobra; m.customProgramCacheKey = () => volume ? 'vol' : 'chapa'; feitos.set(a, m); }
    o.material = m; o.receiveShadow = true;
    if (!volume) { const g = o.geometry.clone(), up = new THREE.Vector3(0, 1, 0).applyQuaternion(o.getWorldQuaternion(q).invert()), n = new Float32Array(g.attributes.position.count * 3);
      for (let k = 0; k < n.length; k += 3) up.toArray(n, k); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); o.geometry = g; o.castShadow = false; }
    else o.castShadow = true; }); }

// ---------- elenco ----------
const cx = new THREE.Box3();
const bicho = (key, k = .65) => { const g = PZ.animalPZ(key, 1.94 * k); prop(g); sombras(g); g.visible = false; return g; };
const deita = (g, p, ry, nome, yMin = .03, q = 1) => { g.visible = true; g.position.set(p.x, 0, p.z); g.rotation.set(0, ry, 0); PZ.animalClip(g, nome, q, false); g.updateMatrixWorld(true);
  g.traverse(o => { if (o.isSkinnedMesh) o.skeleton.update(); }); cx.setFromObject(g, true); g.position.y += yMin - cx.min.y; };
const VIVO = bicho('A_deer'), PEND = bicho('A_deer'), PODRE = bicho('A_deerpodre'), CORCA = bicho('A_doe');
// malhas de abate do jogo: sem o couro e sem a cabeça (textura Deer_Skinned) e a carcaça já desossada (Skeleton_Butchered)
const PELADO = bicho('A_deerheadless'), OSSADA = bicho('A_deerskelnh');
const FAMILIA = [bicho('A_doe'), bicho('A_fawn'), bicho('A_fawn')];

// gancho do pátio (feito para a vaca) reescalado para o cervo pendurado encaixar
const HOOK = PA.HOOK, HKK = HOOK.geometry.parameters.width / 128;
const HRT = new THREE.Vector3(1, 0, 0).applyQuaternion(HOOK.quaternion), HUP = new THREE.Vector3(0, 1, 0).applyQuaternion(HOOK.quaternion);
deita(PEND, { x: 0, z: 0 }, 0, 'deer_onhook', 0); cx.setFromObject(PEND, true); const ALT = cx.max.y - cx.min.y; PEND.visible = false;
{ const s0 = HOOK.scale.x, s1 = (ALT + .3) / (124 * HKK * HUP.y), P0 = HOOK.position.clone().addScaledVector(HUP, -96 * HKK * s0); HOOK.scale.setScalar(s1); HOOK.position.copy(P0).addScaledVector(HUP, 96 * HKK * s1); HOOK.updateMatrix(); HOOK.updateMatrixWorld(true);
  var escHook = k => { [HOOK, FANTASMA, OBRAHOOK].forEach(m => { if (!m) return; m.scale.setScalar(s1 * k); m.position.copy(P0).addScaledVector(HUP, 96 * HKK * s1 * k); m.updateMatrix(); m.updateMatrixWorld(true); }); };
  var PE = P0.clone().addScaledVector(HRT, 20 * HKK * s1 * .68);   // pé do poste (lado direito do desenho)
  var HPT = HOOK.position.clone().addScaledVector(HUP, 28 * HKK * s1).addScaledVector(HRT, -29 * HKK * s1); }
const POSTE = { x: PE.x + PA.ST.gancho.x + 3, z: PE.z + PA.ST.gancho.z - PA.JS.gancho };
console.log('EP55 poste', JSON.stringify(POSTE), JSON.stringify(PA.ST.gancho));
const PENDURADO = { x: HPT.x + PA.ST.gancho.x + 3, z: HPT.z + PA.ST.gancho.z - PA.JS.gancho };
const NO_GANCHO = (() => { const x = PENDURADO.x - .47, z = PENDURADO.z + .47; return { x, z, ry: face(x, z, PENDURADO.x, PENDURADO.z) }; })();

// ---------- caçador, rifle, ferramentas e carne ----------
let FANTASMA = null, OBRAHOOK = null, H = null, RIFLE = null, FACA = null, MART = null, CARNES = [], PODRES = [], OBRA = [], LAMP = null, PICAPE = null, PORTA = null;
const MESA = PA.MESAS[0], TOPO = TAMPO;
window.__TILES.push((async () => {
  H = await vestidoCom(['Tshirt_HuntingCamo','Jacket_HuntingCamo', 'Trousers_HuntingCamo', 'Shoes_WorkBoots', 'Hat_BaseballCap_HuntingCamo'], scene, { hair: 'short' }); H.g.visible = false; sombras(H.g);
  await FX.pronto();
  for (const c of ['Food', 'LightSource', 'Weapon', 'ToolWeapon', 'MaterialWeapon', 'Material', 'VehicleMaintenance']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default).catch?.(() => {});
  await PZ.addModelos((await import('./assets/pz/armas_mao.js')).default); RIFLE = FX.armaNaMao(H, 'HuntingRifle', { malha: 'w_msr788' }); FACA = PZ.attach(H, 'Bip01_Prop1', PZ.propMesh('w_knife', 'huntingknife'));
  const novo = (n, m, pai) => { const it = PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n), g = new THREE.Group(); g.add(it);
    const v = new THREE.Vector3(); g.updateMatrixWorld(true); cx.setFromObject(it).getSize(v); it.scale.multiplyScalar(m / Math.max(v.x, v.y, v.z, .001));
    g.updateMatrixWorld(true); cx.setFromObject(it); it.position.y -= cx.min.y; it.position.x -= (cx.min.x + cx.max.x) / 2; it.position.z -= (cx.min.z + cx.max.z) / 2; sombras(g); pai.add(g); g.visible = false; return g; };
  const noTopo = n => ({ x: MESA.position.x + (n % 2 ? .14 : -.14), z: MESA.position.z + [.12, -.08, -.28, .28][Math.floor(n / 2)] });   // as que sobram ficam no meio do tampo
  for (let n = 0; n < 8; n++) { const g = novo('venison', .26, CF.G), p = noTopo(n); g.position.set(p.x, TOPO, p.z); CARNES.push(g); }
  for (let n = 0; n < 4; n++) { const g = novo('venisonrotten', .26, CF.G), p = noTopo(n + 2); g.position.set(p.x, TOPO, p.z); PODRES.push(g); }
  // obra do gancho (no jogo é construção: martelo, tábuas, pregos e gancho grande): material no chão ao lado do poste
  const obra = (n, m, di, dj, y, ry) => { const g = novo(n, m, scene); g.position.set(POSTE.x + di, y, POSTE.z + dj); g.rotation.y = ry; OBRA.push(g); };
  obra('plank', .95, .2, .95, .045, 1.25); obra('plank', .95, .35, 1.0, .09, 1.45); obra('nails', .2, .95, .55, .045, 0); obra('largehook', .42, .75, .95, .045, 1);
  // fantasma verde da construção (como o cursor de obra do jogo) e o poste que vai se firmando a cada martelada
  const copia = (cor, op) => { const m = HOOK.clone(); m.material = new THREE.MeshBasicMaterial({ map: HOOK.material.map, alphaTest: .05, side: THREE.DoubleSide }); m.material.color.set(cor); m.material.transparent = true; m.material.opacity = op; m.material.depthWrite = false; m.renderOrder = 3; m.visible = false; HOOK.parent.add(m); return m; };
  FANTASMA = copia('#7dff88', .72); OBRAHOOK = copia('#ffffff', 0); FANTASMA.userData.semLuz = true;   // o verde é o cursor de obra (não é objeto da cena)
  RIFLE.visible = false; MART = PZ.attach(H, 'Bip01_Prop1', PZ.propMesh('w_hammer', 'hammer')); MART.visible = false;
  LAMP = novo('lantern_hurricane', .36, scene); LAMP.position.set(PENDURADO.x + .55, .05, PENDURADO.z + .45);
  await PZ.loadVeiculos(['pickuptruckcrash_front']); PICAPE = PZ.vehicle('pickuptruckcrash_front', 'vermelho'); scene.add(PICAPE); sombras(PICAPE);
  if (PZ.hasMesh('cardoor')) { PORTA = novo('cardoor', .9, scene); }
  CF.G.updateMatrixWorld(true); sombras(CF.G); sombras(MATA.C.G); sombras(EST.C.G);
  [CF.G, MATA.C.G, EST.C.G, MARCAS, LAMP, PICAPE, PORTA, H.g, VIVO, PEND, PELADO, OSSADA, PODRE, CORCA, ...FAMILIA, ...OBRA].forEach(o => o && umaLuz(o));
})());

for (const [n, i, j] of [['verao', -4, 1], ['verao', 3.5, -.5], ['verao', -3.5, -4], ['verao', 2.5, -6], ['verao', -2, -6]]) try { arvore3d(MATA.C, i, j, n, Math.round(i * 3 + j)); } catch (e) { console.warn('EP55 arvore', e.message); }

// ---------- estrada: marcas de pneu, sangue, pneu solto e rachaduras ----------
const ESTP = (i, j, y = 0) => { const p = EST.at(i, j); return new THREE.Vector3(p.x, y, p.z); };
{ const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d');   // frenagem: duas trilhas que curvam até o carro
  [88, 168].forEach(y0 => { for (let k = 0; k < 260; k++) { const t = k / 260, x = 20 + t * 980, y = y0 + 46 * t * t * t; g.fillStyle = `rgba(12,11,11,${.15 + .65 * t})`; g.fillRect(x, y - 11, 6, 9 + (k % 3)); g.fillRect(x, y + 3, 6, 7); } });
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 1.9), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2;
  m.position.copy(ESTP(-3.6, 1.0, .05)); m.renderOrder = 2; scene.add(m); m.visible = false; var MARCAS = m; }
['blood_floor_large_01', 'blood_floor_med_02', 'blood_floor_small_03', 'blood_floor_med_05', 'blood_floor_large_03'].forEach((n, k) => { const [i, j] = [[2.6, 1.9], [2.0, 1.5], [1.4, 1.3], [3.3, 2.5], [2.9, 2.2]][k];
  try { EST.C.chao(n, Math.round(i), Math.round(j), Math.round(i), Math.round(j), { y: .045 + k * .001, tint: '#8c5c5c' }); } catch (e) { console.warn('EP55', n, e.message); } });
[['d_streetcracks_1_0', -1, 2.4], ['d_streetcracks_1_3', 4.5, .6], ['d_streetcracks_1_6', -7, 2.2]].forEach(([n, i, j]) => { try { EST.C.placa(n, i, j); } catch (e) { console.warn('EP55', n, e.message); } });
try { EST.C.obj('location_business_machinery_01_48', 1.0, 3.0, { w: .4, d: .4 }); } catch (e) { console.warn('EP55 pneu', e.message); }

// ---------- luz: cor dos sprites (tileLuz) + luzes do motor; lampião é uma luz de ponto ----------
const PL = new THREE.PointLight('#ffb968', 0, 7, 1.4); scene.add(PL);
// sol do dia do jogo: nasce no leste (+x), passa pelo sul (+z) e se põe no oeste (−x); cor, altura, sombra e luz do chão mudam juntas com a hora
//             hora  sprites    céu        chão       hemi  sol        força
const DIA = [[0, '#6674aa', '#94a4d8', '#22242e', 1.55, '#a8bcff', .8], [5.5, '#66709c', '#98a0c8', '#22222c', 1.3, '#b0b8ff', .8], [7.5, '#f6d9bc', '#e8d4d8', '#4a3a2c', 1.7, '#ffb878', 2.2],
  [10, '#ffffff', '#dfe6f5', '#5a4a30', 2.0, '#ffe6c4', 2.6], [14, '#fffaf0', '#dfe6f5', '#5a4a30', 2.0, '#ffedd0', 2.7], [16.5, '#ffdfae', '#f4d6b8', '#4e3a26', 1.8, '#ffb460', 2.9],
  [18, '#ffac66', '#ffbc92', '#44301e', 1.6, '#ff9442', 3.1], [19.3, '#c4705c', '#c890a0', '#2e2424', 1.4, '#ff7a40', 2.0], [20.5, '#747cae', '#9ca4d4', '#26262e', 1.6, '#a8bcff', .8], [24, '#6674aa', '#94a4d8', '#22242e', 1.55, '#a8bcff', .8]];
const mistura = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
const luzHora = h => { light('day'); PL.intensity = 0; h = ((h % 24) + 24) % 24; let k = 0; while (k < DIA.length - 2 && h >= DIA[k + 1][0]) k++;
  const a = DIA[k], b = DIA[k + 1], t = clamp((h - a[0]) / (b[0] - a[0]));
  hemi.color.set(mistura(a[2], b[2], t)); hemi.groundColor.set(mistura(a[3], b[3], t)); hemi.intensity = lerp(a[4], b[4], t); sun.color.set(mistura(a[5], b[5], t)); sun.intensity = lerp(a[6], b[6], t); hemi.intensity *= .8; sun.intensity *= .74;
  const dia = h > 6 && h < 19.8, q = dia ? (h - 6) / 13.8 * Math.PI : 2.2, el = dia ? .16 + .95 * Math.sin(q) : .75;
  sun.position.copy(sun.target.position).add(new THREE.Vector3(Math.cos(q) * Math.cos(el), Math.sin(el), Math.max(.25, Math.sin(q)) * Math.cos(el)).multiplyScalar(20)); };
// lampião acende quando escurece
const lampiao = h => { const n = sm((h - 18.6) / 1.6); LAMP.visible = true; PL.intensity = 9 * n; PL.position.set(LAMP.position.x, .7, LAMP.position.z + .2); };

// ---------- personagem (o caçador H) ----------
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = false; H.g.visible = true; pose(H, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(H, o.base || 0); if (H.shadow) H.shadow.visible = false;
  RIFLE.visible = !!o.rifle; FACA.visible = !!o.faca; MART.visible = !!o.martelo; };
const CAMV = Math.PI / 4;
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
const atua = (lf, f, pos, ry, gestos = [], o = {}) => { let m;
  gestos.forEach(([t0, nome], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : 1e9, fim = Math.min(t0 + n / .8, prox);
    if (lf < t0 || lf >= fim) return; const t = (lf - t0) * .8; m = [nome, Math.min(t, n - 1), false, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, 's_idle', f * .8, { ...o, mix: m }); };
const plano = (c, lf, len, ...ps) => { let k = 0; ps.forEach((q, i) => { if (lf >= q[0]) k = i; }); const [t0, a, h0, h1, solto] = ps[k], t1 = ps[k + 1] ? ps[k + 1][0] : len;
  camOn(c, a.x, a.z, lerp(h0, h1, sm((lf - t0) / Math.max(1, t1 - t0))), .45); if (!solto) pesAcimaModais(H.g); };
// voo (Bruno, 17/12): mostra o lugar do alto e desce/sobe em movimento contínuo até o assunto. Chaves [quadro, ponto, altura, perto];
// perto = 1 só nos enquadramentos fechados (aí os pés sobem acima das modais; no plano aberto a câmera não é empurrada)
const voo = (c, lf, ch) => { let k = 0; while (k < ch.length - 2 && lf >= ch[k + 1][0]) k++; const [t0, a, h0, p0 = 0] = ch[k], [t1, b, h1, p1 = 0] = ch[k + 1], t = sm((lf - t0) / Math.max(1, t1 - t0));
  const h = h0 * Math.pow(h1 / h0, t), q = h1 === h0 ? t : (h - h0) / (h1 - h0);   // zoom em escala: o ponto acompanha o tamanho do quadro
  camOn(c, lerp(a.x, b.x, q), lerp(a.z, b.z, q), h, .45); const w = lerp(p0, p1, t);
  if (w > 0) { const de = scene && cam.position.clone(); pesAcimaModais(H.g); cam.position.lerpVectors(de, cam.position.clone(), w); cam.updateMatrixWorld(); } };
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });

const limpa = () => { escHook(1); HOOK.visible = true; if (FANTASMA) FANTASMA.visible = OBRAHOOK.visible = false; [VIVO, PEND, PELADO, OSSADA, PODRE, CORCA, ...FAMILIA].forEach(b => { b.visible = false; }); [...CARNES, ...PODRES, ...OBRA].forEach(g => { g.visible = false; g.scale.setScalar(1); });
  [LAMP, PICAPE, PORTA, MARCAS].forEach(g => { if (g) g.visible = false; }); };
const so = L => LUGARES.forEach(x => { x.C.G.visible = x === L; });
const patio = h => { so(FZ); luzHora(h); };
const pendurado = (g = PEND) => deita(g, PENDURADO, 0, 'deer_onhook', .06);
const carnes = (n, esc = 1) => CARNES.forEach((g, i) => { g.visible = i < n; g.scale.setScalar(esc); });
const M0 = { x: MESA.getWorldPosition(new THREE.Vector3()).x, z: MESA.getWorldPosition(new THREE.Vector3()).z };
const NA_MESA = { x: M0.x + .55, z: M0.z - .8 };
CF.G.traverse(o => { if (o.userData?.tile === 'crafted_05_76') o.visible = false; });   // cavalete tapava a bancada
const CENA_GANCHO = entre(PENDURADO, NO_GANCHO);
// vistas do alto: a fazenda inteira (cercados, celeiro, pátio) e o pátio com os cercados em volta
const SITIO = CF.at(-1.5, -1), PATIO = CF.at(-2.5, 1.5);

// mata: caçador embaixo/à esquerda do quadro, cervo ao fundo à direita (distância de 6 ladrilhos)
const CACADOR = MATA.at(1, 3), ALVO = MATA.at(-1.2, -2.4);
// fêmea e filhotes junto do macho; fogem para o fundo da mata no tiro: [bicho, ponto, rumo da fuga, atraso em quadros, clipes]
const FOGE = [[FAMILIA[0], MATA.at(-.3, -2.9), [-1, -.45], 2, 'doe'], [FAMILIA[1], MATA.at(-2.0, -1.7), [-1, -.6], 5, 'fawn'], [FAMILIA[2], MATA.at(-2.3, -2.6), [-.9, -.55], 8, 'fawn']];
const familia = (lf, f, tiro) => FOGE.forEach(([g, p, [dx, dz], at, pre], k) => { const t = lf - tiro - at, parado = Math.atan2(k ? -1 : -.6, k === 2 ? -.4 : .5);
  if (t < 0) { deita(g, p, lf > tiro ? Math.atan2(dx, dz) : parado, pre + (lf > tiro ? '_alert' : k === 1 ? '_idle2' : '_idle'), .02, f + k * 17); return; }
  const n = Math.hypot(dx, dz), d = Math.min(t / 30 * (k ? 2.3 : 2.6), 9) / n; deita(g, { x: p.x + dx * d, z: p.z + dz * d }, Math.atan2(dx, dz), pre + '_run', .02 + Math.abs(Math.sin(t * .42 + k)) * .09, (t * .9) % Math.max(1, PZ.clipLen(pre + '_run') - 1)); });
const RY_TIRO = face(CACADOR.x, CACADOR.z, ALVO.x, ALVO.z);
// nada de moita na frente do corpo caído nem entre o caçador e o cervo
window.__TILES.push((async () => { MATA.C.G.updateMatrixWorld(true); const b = new THREE.Box3(), t = new THREE.Vector3(), m = new THREE.Vector3(), alvos = [ALVO, { x: ALVO.x + .9, z: ALVO.z + .9 }, { x: ALVO.x + 1.7, z: ALVO.z + 1.9 }];
  MATA.C.G.traverse(o => { if (o === MATA.C.G || !(o.isMesh || o.isSprite)) return; b.setFromObject(o); if (b.isEmpty()) return; b.getSize(t); if (t.x > 2.6 || t.z > 2.6 || t.y < .25) return; b.getCenter(m);
    if (alvos.some(p => Math.hypot(m.x - p.x, m.z - p.z) < 1.3)) o.visible = false; }); })());
// estrada: picape atravessada depois da frenagem, corça à frente dela
const CARRO = ESTP(.2, .8), CAIDA = ESTP(2.4, 2.1), OLHA = ESTP(3.6, 1.5);

const TOMADAS = [
  // 0 gancho: cervo pendurado no pátio, caçador ao lado com a faca (manhã do dia seguinte)
  (lf, f, len, c) => { const w = x => na(0, x, len); patio(9.2); pendurado(); atua(lf, f, NO_GANCHO, CAMV, [[w('pra amanhã'), 's_emoteshrug'], [w('metade sumiu'), 's_emoteno']], { faca: true });
    const d = Math.max(112, w('pra amanhã') + 40); voo(c, lf, [[0, SITIO, 20], [46, SITIO, 17.5], [d, CENA_GANCHO, 6, 1], [w('Com vinte'), CENA_GANCHO, 5.4, 1], [len, CENA_GANCHO, 4.6, 1]]); },
  // 1 mata densa no fim de tarde: o cervo com a fêmea e dois filhotes; tiro, a família foge, ele vai até o macho
  (lf, f, len, c) => { const TIRO = 30; so(MATA); luzHora(lerp(17.6, 18.3, lf / len)); sun.intensity = 4.6; hemi.intensity = 2.6; hemi.color.set('#ffb478'); hemi.groundColor.set('#6a3410');   // fim de tarde bem laranja
    if (lf < TIRO + 3) deita(VIVO, ALVO, -Math.PI / 2, 'deer_idle', .02, f); else deita(VIVO, ALVO, -Math.PI / 2, 'deer_death', .02, Math.min((lf - TIRO - 3) * .8, PZ.clipLen('deer_death') - 1 || 30));
    familia(lf, f, TIRO);
    cx.setFromObject(VIVO, true); const CORPO = lf < TIRO + 3 ? ALVO : { x: (cx.min.x + cx.max.x) / 2, z: (cx.min.z + cx.max.z) / 2 };   // onde o corpo caiu de verdade
    const ANDA = TIRO + 62, q = rota([[CACADOR.x, CACADOR.z], [ALVO.x - .2, ALVO.z + 1.5]], Math.max(0, lf - ANDA) / 30, VEL.s_walk * 1.25);
    if (lf < TIRO) ele(CACADOR, RY_TIRO, 's_idleaimrifle', f * .8, { rifle: true });
    else if (lf < ANDA) ele(CACADOR, RY_TIRO, lf < TIRO + 30 ? 's_attackrifle' : 's_idleaimrifle', lf < TIRO + 30 ? (lf - TIRO) * .9 : f * .8, { rifle: true, loop: lf >= TIRO + 30 });
    else ele(q, q.ry, q.fim ? 's_idle' : 's_walkrifle', lf, { rifle: true });
    FX.disparo(RIFLE, lf - TIRO, { tiro: 1, luz: 1 }); if (lf >= TIRO && lf < TIRO + 26) puff(CACADOR.x + .35, 1.3, CACADOR.z - .8, lf - TIRO, { n: 9, seed: 3, life: 24, size: .14, rise: .3, color: '#e0c8b0', op: .5 });
    // câmeras: 1) geral empurrando para dentro · 2) perto do caçador na mira · 3) corta no bando no tiro e acompanha a fuga · 4) acompanha o caçador até o cervo
    const corte = (p, h0, h1, t0, t1) => camOn(c, p.x, p.z, lerp(h0, h1, sm((lf - t0) / (t1 - t0))), .45);
    if (lf < 22) corte(entre(CACADOR, ALVO, .55), 15.0, 9.0, 0, 22);
    else if (lf < TIRO + 3) corte(entre(CACADOR, ALVO, .1), 5.4, 4.6, 22, TIRO + 3);
    else if (lf < ANDA) { const k = sm((lf - TIRO - 10) / 45); corte({ x: ALVO.x - 2.4 * k, z: ALVO.z - 1.2 * k }, 6.4, 8.0, TIRO + 3, ANDA); }
    else corte(entre(q, CORPO, .6), 7.2, 6.0, ANDA, len); },
  // 2 até 12 h: esquarteja no gancho e a carne vai enchendo a mesa; o sol sobe (9 h → 15 h)
  (lf, f, len, c) => { patio(lerp(9, 15, lf / len)); const SEM = Math.round(len * .3), FIM = Math.round(len * .74);   // couro sai, a carne enche a mesa, sobra a carcaça
    pendurado(lf < SEM ? PEND : lf < FIM ? PELADO : OSSADA); carnes(Math.min(8, Math.floor(Math.max(0, lf - SEM) / Math.max(1, (FIM - SEM) / 8))));
    [SEM, FIM].forEach((t, k) => { if (lf >= t && lf < t + 16) puff(PENDURADO.x - .2, 1.0, PENDURADO.z + .2, lf - t, { n: 9, seed: 21 + k, life: 16, size: .11, rise: .25, color: k ? '#e8dcc8' : '#a8745a', op: .7 }); });
    ele(NO_GANCHO, NO_GANCHO.ry, 's_making', f * .8, { faca: true }); puff(PENDURADO.x, .9, PENDURADO.z - .2, lf % 20, { n: 2, seed: 5, life: 20, size: .05, rise: -.2, color: '#7a1010', op: .5 });
    plano(c, lf, len, [0, entre(CENA_GANCHO, M0, .4), 7.4, 6.8]); },
  // 3 passou disso: o sol cruza o céu, fica laranja e anoitece (15 h → 22 h); o lampião acende
  (lf, f, len, c) => { const h = lerp(15, 22, clamp(lf / (len * .82))); patio(h); pendurado(); lampiao(h);
    ele(NO_GANCHO, NO_GANCHO.ry, 's_idle', f * .8); voo(c, lf, [[0, CENA_GANCHO, 6.6, 1], [len * .5, PATIO, 13], [len, PATIO, 14]]); },
  // 4 26 h: a noite vira manhã (dia seguinte, 11 h); metade dos pedaços some e o que sobra encolhe
  (lf, f, len, c) => { const w = x => na(4, x, len); const h = lerp(4, 11, sm(lf / 40)); patio(h); const m = w('metade dos') + 4, m2 = w('metade da') + 4;
    carnes(lf < m ? 8 : 4, 1 - .2 * sm((lf - m2) / 10)); atua(lf, f, NA_MESA, CAMV, [[m2 + 8, 's_emotethumbsdown']]);
    plano(c, lf, len, [0, entre(M0, NA_MESA, .4), 4.8, 4.3]); },
  // 5 39 h: o segundo dia vai acabando (14 h → 23 h); um terço
  (lf, f, len, c) => { const w = x => na(5, x, len); const h = lerp(14, 23, clamp(lf / (len * .8))); patio(h); lampiao(h); carnes(lf < w('um terço') ? 4 : 3, .85); atua(lf, f, NA_MESA, CAMV, [[w('um terço') + 6, 's_emoteno']]);
    plano(c, lf, len, [0, entre(M0, NA_MESA, .4), 4.8, 4.3]); },
  // 6 apodreceu: carne podre na mesa, corpo podre no estrado; tapa o nariz
  (lf, f, len, c) => { patio(12); PODRES.forEach(g => { g.visible = true; }); const p = NA_MESA;
    const d = { x: p.x + .75, z: p.z + .65 }; deita(PODRE, d, -Math.PI / 4, 'deer_dead', .06); atua(lf, f, p, CAMV, [[6, 's_emotesmellbad']]);   // de lado para a câmera, em chão livre (longe do poste e acima da modal)
    plano(c, lf, len, [0, entre(p, d, .55), 6.4, 5.8]); },
  // 7 estrada: marcas de frenagem, picape batida atravessada e a corça na pista
  (lf, f, len, c) => { const w = x => na(7, x, len); so(EST); luzHora(15.5); sun.intensity *= .72; hemi.intensity *= .85; MARCAS.visible = true;
    PICAPE.visible = true; PICAPE.position.set(CARRO.x, 0, CARRO.z); PICAPE.rotation.y = Math.PI / 2 - .42; if (PORTA) { PORTA.visible = true; const p = ESTP(.6, 3.2); PORTA.position.set(p.x, .04, p.z); PORTA.rotation.y = .9; }
    deita(CORCA, CAIDA, Math.PI * .8, 'deer_dead', .05); atua(lf, f, OLHA, CAMV, [[w('bem pior') - 4, 's_emoteshrug']]);
    puff(CARRO.x + 1.1, 1.1, CARRO.z + .1, lf % 36, { n: 6, seed: 9, life: 36, size: .2, rise: .5, color: '#8a8a88', op: .35 });
    const m = w('Metade'); voo(c, lf, [[0, ESTP(-1.5, 1.4), 17], [m - 10, entre(ESTP(-3, 1.1), CAIDA, .6), 11], [m + 14, entre(CARRO, OLHA, .75), 7, 1], [len, entre(CARRO, OLHA, .75), 6.4, 1]]); },
  // 8 no gancho rende: joinha
  (lf, f, len, c) => { const w = x => na(8, x, len); patio(10.5); pendurado(); carnes(8); const p = { x: NO_GANCHO.x + .1, z: NO_GANCHO.z + .9 };
    atua(lf, f, p, CAMV, [[w('rende'), 's_thumbsup']]); const r = w('rende'); voo(c, lf, [[0, SITIO, 18], [r - 6, entre(CENA_GANCHO, M0, .4), 7.6, 1], [len, entre(CENA_GANCHO, M0, .4), 7, 1]]); },
  // 9 o gancho é uma CONSTRUÇÃO: fantasma verde no lugar, ele martela (animação "Build" do jogo, 0,8×) e o poste se firma a cada golpe
  (lf, f, len, c) => { escHook(.68); patio(10.5); OBRA.forEach(g => { g.visible = true; }); const PRONTO = Math.round(len * .76), P = PA.ST.gancho;
    const p = { x: POSTE.x - .4, z: POSTE.z + .44 }, alvo = POSTE;
    const golpes = Math.floor(clamp((lf - 8) / (PRONTO - 8)) * 6) / 6;
    HOOK.visible = lf >= PRONTO; FANTASMA.visible = lf < PRONTO; OBRAHOOK.visible = lf < PRONTO && golpes > 0; OBRAHOOK.material.opacity = golpes * .9;
    if (lf < PRONTO) { ele(p, face(p.x, p.z, alvo.x, alvo.z), 's_hammer', f * .8, { martelo: true }); puff(alvo.x - .05, 1.15, alvo.z + .1, lf % 20, { n: 4, seed: 11, life: 14, size: .05, rise: .1, color: '#c9a878', op: .8 }); }
    else { atua(lf, f, { x: POSTE.x + .75, z: POSTE.z - .1 }, CAMV, [[PRONTO + 4, 's_thumbsup']]); puff(alvo.x, .4, alvo.z, lf - PRONTO, { n: 12, seed: 13, life: 24, size: .18, rise: .5, color: '#cdb48c', op: .6 }); }
    const alto = { x: alvo.x - .75, z: alvo.z - .35 }; plano(c, lf, len, [0, alto, 7.4, 6.8], [PRONTO, alto, 7.2, 7.6]); },   // enquadra o poste inteiro, com o braço e o gancho
  // 10 fecho: fim de tarde, cervo no gancho atrás; acena
  (lf, f, len, c) => { const w = x => na(10, x, len); patio(lerp(16.8, 18.3, lf / len)); pendurado(PELADO); carnes(8); const p = { x: PENDURADO.x + .45, z: PENDURADO.z + .95 };
    atua(lf, f, p, CAMV, [[4, 's_emoteyes'], [w('Manda'), 's_emotewavehi']], { faca: true });
    const m = w('Manda') + 34; voo(c, lf, [[0, entre(p, PENDURADO, .4), 6, 1], [m, entre(p, PENDURADO, .4), 5.4, 1], [len, SITIO, 18]]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { neblina(0, 0); limpa(); if (!H) return; LUGARES.forEach(L => L.atualizar?.(f)); fn(lf, f, len, c); }));
