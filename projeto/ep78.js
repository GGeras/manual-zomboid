// EP 78 — A fogueira na sala. Lugar: casaDentro() (nicho "Interior da casa"), noite de outono: sala em tábua sem tapete, quarto em carpete.
// 1ª entrega: só a AMOSTRA (gancho + apagar o fogo); as outras tomadas entram depois do ok.
import { THREE, PZ, S, scene, U, lamps } from './engine.js';
import { casaDentro, solto, camOn, sombras, semSombraSol, umaLuz } from './cenarios.js';
import { FIRE, fire } from './sets.js';
import { rodar, prepara, seq, maos, hora, luz, som, cenario, sm, mundoDoJogo, palavra } from './tomada.js';
const { lerp, clamp } = U;
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
prepara('s_idle', 's_walk', 's_sitground_warmhands', 's_emotespooked', 's_idlepour_bucket');

const CASA = casaDentro(-60, 80, { tapete: false, preparado: false, quadros: true, pisoQuarto: ['floors_interior_carpet_01_8'] }), KC = CASA.C, K = KC.at;
const P = (x, z) => { const v = K(x, z); return new THREE.Vector3(v.x, 0, v.z); };
const peca = (me, x, z, y = 0, ry = 0) => solto(KC, me, x, y, z, { ry });
const malha = n => { try { return PZ.itemModel(n); } catch (e) { try { return PZ.propMesh(n, n); } catch (e2) { console.warn('EP78 sem malha', n); return new THREE.Group(); } } };
// fogueiras (pedras e lenha do jogo) e o que fica em volta
const F1 = [2.7, 3.7], F2 = [2.6, 9.8];
const BASE1 = peca(malha('campfirematerials'), ...F1), BASE2 = peca(malha('campfirematerials'), ...F2);
[[3.35, 3.2], [3.5, 3.35], [3.42, 3.05]].forEach(([x, z], i) => peca(malha('firewood'), x, z, .02, i * .7));
peca(malha('cookingpot'), 2.15, 4.25, .02, 1.2);
KC.show(); KC.G.updateMatrixWorld(true);
umaLuz(KC.G); sombras(KC.G); umaLuz(S.g); semSombraSol(S.g);
mundoDoJogo(KC.G, [], {}); cenario(KC.G); luz({ estacao: 'outono', ganho: 1.25 });
lamps.forEach(l => { l.intensity = 0; l.visible = false; });

// luz do fogo: quente, baixa, com sombra que treme
const FL = new THREE.PointLight('#ff8a35', 0, 11, 1.5); FL.castShadow = true; FL.shadow.mapSize.set(1024, 1024); FL.shadow.bias = -.004; scene.add(FL);
const AZ = new THREE.PointLight('#8fa6d8', 5, 14, 1.4); scene.add(AZ);
const chama = (p, f, k) => { fire(p.x, p.z, f, { k }); FIRE.children.forEach(m => { if (m.isMesh && m.geometry.type !== 'CircleGeometry') m.visible = false; });
  FL.position.set(p.x + .15, .85, p.z + .15); FL.intensity = (4.6 + Math.sin(f * .9) * 1.1 + Math.sin(f * 2.3) * .6) * Math.max(.12, Math.min(1.2, k)); };
const pontos = (n, cor, tam, add = true) => { const a = new Float32Array(n * 3), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const cv = document.createElement('canvas'); cv.width = cv.height = 32; const cx = cv.getContext('2d'), gr = cx.createRadialGradient(16, 16, 1, 16, 16, 15); gr.addColorStop(0, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 32, 32);
  const m = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), color: cor, size: tam, sizeAttenuation: false, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); m.frustumCulled = false; m.visible = false; scene.add(m); return { m, a }; };
// brasa que salta para a tábua (ameaça) e a marca que ela deixa
const BRASA = pontos(14, '#ffb347', 16), MARCA = new THREE.Mesh(new THREE.CircleGeometry(.16, 20), new THREE.MeshBasicMaterial({ color: '#3a1a08', transparent: true, opacity: 0, depthWrite: false }));
MARCA.rotation.x = -Math.PI / 2; scene.add(MARCA);
const AGUA = pontos(70, '#a9d4ff', 13, false), VAPOR = pontos(50, '#c9c9c9', 46, false); VAPOR.m.material.opacity = .22;
// área 2×2 do Apagar Fogo no chão
const AREA = new THREE.Group(); scene.add(AREA);
for (const [x, z, w, d] of [[0, -1, 2, .05], [0, 1, 2, .05], [-1, 0, .05, 2], [1, 0, .05, 2], [0, 0, .03, 2], [0, 0, 2, .03]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .02, d), new THREE.MeshBasicMaterial({ color: '#57e06a', transparent: true, opacity: 0, depthWrite: false })); m.position.set(x, 0, z); AREA.add(m); }
const limpa = () => { MARCA.scale.setScalar(1); [BRASA, AGUA, VAPOR].forEach(o => o.m.visible = false); MARCA.material.opacity = 0; AREA.children.forEach(m => m.material.opacity = 0); FIRE.visible = false; FL.intensity = 0; };
const R = (i) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); };

const rumo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const S0 = P(2.05, 3.05), FOGO1 = P(...F1), TABUA = P(3.45, 4.35), S1 = P(2.5, 8.75), S1a = P(3.6, 8.7), FOGO2 = P(...F2);

const TOMADAS = [
  // T0 gancho: esquentando as mãos; a brasa salta para a tábua; susto e ele levanta olhando o chão
  (lf, f, len, c) => { hora(21.0, 21.03); limpa(); BASE1.visible = true; BASE2.visible = false;
    AZ.position.set(S0.x - 1.5, 2.2, S0.z - 1.5); chama(FOGO1, f, .85);
    const q = 30;
    seq(lf, f, S0, rumo(S0, FOGO1), [[0, 's_sitground_warmhands', { loop: true, vel: .8 }], [q + 10, 's_emotespooked', { mis: 14, fica: true, vel: .9 }]], { semGesto: true, semGiro: true });
    maos({});
    const u = clamp((lf - q) / 14);
    if (lf >= q) { BRASA.m.visible = true; for (let i = 0; i < 14; i++) { const v = clamp(u * (1 + R(i) * .3)), p = FOGO1.clone().lerp(TABUA, v);
        BRASA.a.set([p.x + (R(i + 1) - .5) * .25 * v, .15 + Math.sin(v * Math.PI) * (.5 + R(i + 2) * .35) + .02, p.z + (R(i + 3) - .5) * .25 * v], i * 3); } BRASA.m.geometry.attributes.position.needsUpdate = true; }
    MARCA.position.set(TABUA.x, .035, TABUA.z); MARCA.material.opacity = u >= 1 ? .75 + .2 * Math.sin(f * .6) : 0;
    som('campfire', { q: 0, causa: 'S', motivo: 'a fogueira', db: -14 }); som('PZ_Fire', { q: q + 12, causa: 'S', motivo: 'a brasa na tábua', db: -16 });
    const z = sm((lf - 20) / (len - 40)); camOn(c, lerp(FOGO1.x - .15, TABUA.x - .45, z), lerp(FOGO1.z - .15, TABUA.z - .45, z), lerp(5.4, 4.6, z), .52, .7); },
  // T1: chega com o balde, o 2×2 aparece, joga a água e o fogo baixa com vapor
  (lf, f, len, c) => { hora(21.7, 21.73); limpa(); BASE1.visible = false; BASE2.visible = true;
    AZ.position.set(S1.x + 2, 2.4, S1.z + .5);
    const qa = 42, qj = Math.max(70, palavra(1, 'Apagar') + 4), ap = sm((lf - qj - 10) / 45);
    chama(FOGO2, f, lerp(1.25, .1, ap));
    const u = clamp(lf / qa), p = S1a.clone().lerp(S1, u), r = lerp(rumo(S1a, S1), rumo(S1, FOGO2), sm((lf - qa + 8) / 16));
    seq(lf, f, p, r, [[0, 's_walk', { loop: true, vel: .85 }], [qa, 's_idle', { loop: true, mis: 12 }], [qj - 30, 's_idlepour_bucket', { mis: 12, vel: .9 }]], { semGesto: true, semGiro: true });
    maos({ R: 'bucket' });
    AREA.position.set(FOGO2.x, .05, FOGO2.z); const a = sm((lf - qa + 6) / 10) * .9; AREA.children.forEach(m => m.material.opacity = a);
    if (lf >= qj && lf < qj + 50) { S.g.updateMatrixWorld(true); const h = S.pz.bones.Bip01_R_Hand.getWorldPosition(new THREE.Vector3()); AGUA.m.visible = true;
      for (let i = 0; i < 70; i++) { const v = ((lf - qj) / 20 + R(i)) % 1, q = h.clone().lerp(FOGO2, v); AGUA.a.set([q.x + (R(i + 1) - .5) * .25 * v, Math.max(.08, lerp(h.y - .1, .12, v * v)), q.z + (R(i + 2) - .5) * .25 * v], i * 3); } AGUA.m.geometry.attributes.position.needsUpdate = true; }
    if (lf >= qj + 14) { VAPOR.m.visible = true; for (let i = 0; i < 50; i++) { const v = ((lf - qj) / 55 + R(i + 7)) % 1; VAPOR.a.set([FOGO2.x + (R(i + 3) - .5) * (.4 + v), .15 + v * 1.6, FOGO2.z + (R(i + 4) - .5) * (.4 + v)], i * 3); } VAPOR.m.geometry.attributes.position.needsUpdate = true; }
    som('PZ_Fire', { q: 0, causa: 'S', motivo: 'o carpete queimando', db: -14 }); som('waterSplash', { q: qj + 8, causa: 'S', motivo: 'a água caindo', db: -8 });
    const z = sm(lf / (len - 10)); camOn(c, FOGO2.x - .1, lerp(S1.z + .3, FOGO2.z - .2, z), lerp(6.6, 5.2, z), .52, .8); },
  // T2: um litro por quadrado: joga de novo, de perto; o fogo morre e fica a marca no carpete
  (lf, f, len, c) => { hora(21.72, 21.75); limpa(); BASE1.visible = false; BASE2.visible = true; AZ.position.set(S1.x + 2, 2.4, S1.z + .5);
    const qj = 24, ap = sm((lf - qj - 8) / 36); chama(FOGO2, f, lerp(.58, .001, ap));
    seq(lf, f, S1, rumo(S1, FOGO2), [[-12, 's_idlepour_bucket', { mis: 8, vel: .9 }], [78, 's_idle', { loop: true, mis: 16 }]], { semGesto: true, semGiro: true });
    maos({ R: 'bucket' });
    AREA.position.set(FOGO2.x, .05, FOGO2.z); AREA.children.forEach(m => m.material.opacity = .9 * (1 - sm((lf - 60) / 20)));
    MARCA.position.set(FOGO2.x, .06, FOGO2.z); MARCA.scale.setScalar(3.6); MARCA.material.opacity = .6 * ap;
    if (lf >= qj && lf < qj + 44) { S.g.updateMatrixWorld(true); const h = S.pz.bones.Bip01_R_Hand.getWorldPosition(new THREE.Vector3()); AGUA.m.visible = true;
      for (let i = 0; i < 70; i++) { const v = ((lf - qj) / 20 + R(i)) % 1, q = h.clone().lerp(FOGO2, v); AGUA.a.set([q.x + (R(i + 1) - .5) * .25 * v, Math.max(.08, lerp(h.y - .1, .12, v * v)), q.z + (R(i + 2) - .5) * .25 * v], i * 3); } AGUA.m.geometry.attributes.position.needsUpdate = true; }
    if (lf >= qj + 8) { VAPOR.m.visible = true; for (let i = 0; i < 50; i++) { const v = ((lf - qj) / 55 + R(i + 7)) % 1; VAPOR.a.set([FOGO2.x + (R(i + 3) - .5) * (.4 + v), .15 + v * 1.6, FOGO2.z + (R(i + 4) - .5) * (.4 + v)], i * 3); } VAPOR.m.geometry.attributes.position.needsUpdate = true; }
    som('waterSplash', { q: qj + 8, causa: 'S', motivo: 'a água caindo', db: -8 });
    const z = sm(lf / len); camOn(c, lerp(FOGO2.x, FOGO2.x + .15, z), lerp(FOGO2.z - .35, FOGO2.z - .2, z), lerp(4.6, 5.0, z), .52, .8); },
];
rodar(TOMADAS.map(fn => (lf, f, len, c) => { KC.show(); fn(lf, f, len, c); }));
