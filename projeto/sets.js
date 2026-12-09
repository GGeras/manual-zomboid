// sets.js — cenários e objetos reutilizáveis (casa em corte, banheiro, rio, fogueira, chuva, coletor, gerador)
// Tudo é prop(): fica escondido a cada frame e só aparece quando a cena chama a função.
import { THREE, prop, box, mat, puff, flashAt, U, PZ } from './engine.js';
const { R, clamp, lerp, T } = U;
const sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const shadowy = o => { o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; };

// ---------- casa em corte: cozinha (pia + fogão) à esquerda, banheiro (banheira + vaso + pia) à direita ----------
export const HX = 80, HZ = -5;
export const HOUSE = prop(new THREE.Group()); HOUSE.position.set(HX, 0, HZ);
const hadd = (o, x, y, z) => { o.position.set(x, y, z); HOUSE.add(o); return shadowy(o); };
function tiles(a, b, n = 8) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * 128 / n, j * 128 / n, 128 / n, 128 / n); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t; }
{ const out = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshLambertMaterial({ color: '#4c6b34' })); out.rotation.x = -Math.PI / 2; out.position.y = .01; out.receiveShadow = true; HOUSE.add(out);
  const k = new THREE.Mesh(new THREE.PlaneGeometry(5, 6), new THREE.MeshLambertMaterial({ map: tiles('#d8d2c2', '#8f8a7e') })); k.rotation.x = -Math.PI / 2; k.position.set(-1.5, .03, 0); k.receiveShadow = true; HOUSE.add(k);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(3, 6), new THREE.MeshLambertMaterial({ map: tiles('#e8eef0', '#9fb3bd', 12) })); b.rotation.x = -Math.PI / 2; b.position.set(2.5, .03, 0); b.receiveShadow = true; HOUSE.add(b);
  hadd(box(8, 2.6, .2, '#c9b48a'), 0, 1.3, -3); hadd(box(.2, 2.6, 6, '#bfa982'), -4, 1.3, 0);
  hadd(box(.16, 1.1, 2.4, '#bfa982'), 1, .55, -1.8);                 // meia-parede entre cozinha e banheiro
  hadd(box(8, .22, .22, '#8a6a46'), 0, .11, -2.88); hadd(box(.22, .22, 6, '#8a6a46'), -3.88, .11, 0);
}
export const winH = new THREE.MeshLambertMaterial({ color: '#cfe6ff', emissive: '#9cc8ff', emissiveIntensity: .7 });
hadd(new THREE.Mesh(new THREE.BoxGeometry(1.3, .9, .06), winH), -1.6, 1.65, -2.88);
// cozinha: bancada com pia e torneira, fogão
hadd(box(3.2, .9, .7, '#efe9dc'), -1.9, .45, -2.5); hadd(box(3.24, .06, .74, '#7a6a5a'), -1.9, .93, -2.5);
hadd(box(.7, .04, .5, '#b8bec4'), -1.6, .95, -2.5); hadd(box(.62, .02, .42, '#5c646b'), -1.6, .955, -2.5);   // cuba
const tap = new THREE.Group(); hadd(tap, -1.6, .96, -2.78); { const a = box(.05, .3, .05, '#c9ced3'); a.position.y = .15; tap.add(a); const b = box(.05, .05, .2, '#c9ced3'); b.position.set(0, .3, .08); tap.add(b); }
export const stream = new THREE.Mesh(new THREE.CylinderGeometry(.018, .022, 1, 8), new THREE.MeshLambertMaterial({ color: '#8fd0ff', emissive: '#3a8acc', emissiveIntensity: .4, transparent: true, opacity: .85 }));
stream.position.set(-1.6, 1.12, -2.62); HOUSE.add(stream);
hadd(box(.9, .9, .7, '#2e2e30'), .1, .45, -2.5);
[[-.2, -.15], [.2, -.15], [-.2, .15], [.2, .15]].forEach(([a, b]) => hadd(new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .02, 12), mat('#111')), .1 + a, .91, -2.5 + b));
// banheiro: banheira oca com nível de água, vaso, pia
export const tub = new THREE.Group(); hadd(tub, 2.6, 0, -2.25);   // exportada para a prévia do catálogo (objeto.tubWater)
[[0, .28, -.42, 1.8, .56, .1], [0, .28, .42, 1.8, .56, .1], [-.86, .28, 0, .1, .56, .9], [.86, .28, 0, .1, .56, .9], [0, .05, 0, 1.8, .1, .9]].forEach(([x, y, z, w, h, d]) => { const m = box(w, h, d, '#f4f4f0'); m.position.set(x, y, z); tub.add(m); });
export const tubWater = new THREE.Mesh(new THREE.BoxGeometry(1.6, .02, .74), new THREE.MeshLambertMaterial({ color: '#6fb6e6', emissive: '#2a6a99', emissiveIntensity: .35, transparent: true, opacity: .85 }));
tub.add(tubWater);
const toilet = new THREE.Group(); hadd(toilet, 3.4, 0, -.3); { const a = box(.42, .42, .5, '#f4f4f0'); a.position.y = .21; toilet.add(a); const b = box(.46, .5, .18, '#f4f4f0'); b.position.set(0, .65, -.22); toilet.add(b); }
export const lampH = new THREE.PointLight('#fff2d8', 1.5, 10, 1.3); lampH.position.set(0, 2.4, 0); HOUSE.add(lampH);
export const HA = (x, z) => ({ x: HX + x, z: HZ + z });          // posição local da casa -> mundo
export function house(o = {}) { HOUSE.visible = true; lampH.intensity = o.dark ? 0 : 1.5; winH.emissiveIntensity = o.dark ? .05 : .7;
  stream.visible = (o.flow ?? 0) > .02; stream.scale.set(lerp(.5, 1.8, clamp(o.flow ?? 0)), .3, lerp(.5, 1.8, clamp(o.flow ?? 0)));
  tubWater.position.y = lerp(.1, .5, clamp(o.tub ?? .45)); }
// panela (com água) e garrafa/copo seguros na mão: posicionar a cada frame
export const pot = prop(shadowy((() => { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(.2, .17, .2, 14, 1, true), mat('#5d636a', { side: THREE.DoubleSide })); p.position.y = .1; g.add(p);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .02, 14), mat('#4a4f55')); b.position.y = .01; g.add(b);
  [-1, 1].forEach(s => { const h = box(.08, .03, .04, '#2a2a2a'); h.position.set(s * .24, .17, 0); g.add(h); });
  const w = new THREE.Mesh(new THREE.CylinderGeometry(.185, .185, .01, 14), new THREE.MeshLambertMaterial({ color: '#6aa8d8', emissive: '#2a5a88', emissiveIntensity: .3 })); w.position.y = .15; g.add(w); g.userData.w = w; return g; })()));
export function potAt(x, y, z, water = 1, tint = 0) { pot.visible = true; pot.position.set(x, y, z); const w = pot.userData.w; w.visible = water > .02; w.position.y = lerp(.03, .16, water); w.material.color.set(tint ? '#7a8a4a' : '#6aa8d8'); }
// garrafa (EP09). Revisão 06/12 (Jose: "não está fiel ao jogo"): era um cilindro com tampa azul; agora é a malha e a textura do jogo
// (WaterBottle, a mesma do objeto.waterbottle aprovado). Na mão com animação do jogo vai no osso da arma (naMao), como a inHand aprovada.
export const bottle = prop(shadowy(PZ.itemModel('waterbottle')));

// ---------- rio / lago (margem de grama, água com ondinhas) ----------
export const RVX = -60, RVZ = -40;
export const RIVER = prop(new THREE.Group()); RIVER.position.set(RVX, 0, RVZ);
const rw = new THREE.MeshLambertMaterial({ color: '#3f7f9e', emissive: '#14384a', emissiveIntensity: .3 });
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshLambertMaterial({ color: '#4f6f36' })); g.rotation.x = -Math.PI / 2; g.position.y = .012; g.receiveShadow = true; RIVER.add(g);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), rw); w.rotation.x = -Math.PI / 2; w.position.set(0, .02, -8); RIVER.add(w);
  const bank = new THREE.Mesh(new THREE.PlaneGeometry(40, .6), new THREE.MeshLambertMaterial({ color: '#7a6a4a' })); bank.rotation.x = -Math.PI / 2; bank.position.set(0, .016, -.9); RIVER.add(bank);
  [[-3, -1.2], [3.5, -1.0], [-6, -.9], [6.5, -1.3]].forEach(([x, z], i) => { const r = new THREE.Mesh(new THREE.IcosahedronGeometry(.25 + R(i) * .2, 0), mat('#7d786e', { flatShading: true })); r.position.set(x, .08, z); RIVER.add(shadowy(r)); });
  [[-2, .8], [2.6, 1.2], [-4.6, 1.6], [4.8, .6]].forEach(([x, z], i) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.4 + R(i + 3) * .2, 0), mat(i % 2 ? '#2f4a24' : '#3d5e2c', { flatShading: true })); b.position.set(x, .3, z); RIVER.add(shadowy(b)); }); }
const ripples = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 28), new THREE.MeshBasicMaterial({ color: '#b8e2f2', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; RIVER.add(m); return m; });
export const RA = (x, z) => ({ x: RVX + x, z: RVZ + z });
export function river(f, o = {}) { RIVER.visible = true; rw.color.set('#3f7f9e');   // no jogo a água contaminada tem a mesma cor: só o aviso muda
  ripples.forEach((m, i) => { const a = ((T(f) * .5 + i / 8) % 1); m.position.set((R(i) - .5) * 10, .03, -1.6 - R(i + 4) * 5); m.scale.setScalar(.2 + a * 1.4); m.material.opacity = .45 * (1 - a); }); }

// ---------- fogueira com panela ----------
export const FIRE = prop(new THREE.Group());
{ for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, s = new THREE.Mesh(new THREE.IcosahedronGeometry(.12, 0), mat('#8a857a', { flatShading: true })); s.position.set(Math.cos(a) * .42, .07, Math.sin(a) * .42); FIRE.add(shadowy(s)); }
  [0, 1.1, 2.2].forEach(a => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .6, 6), mat('#5a3a22')); l.rotation.set(Math.PI / 2, 0, a); l.position.y = .08; FIRE.add(shadowy(l)); });
  [0, 2.1, 4.2].forEach(a => { const st = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, 1.1, 5), mat('#4a3020')); st.position.set(Math.cos(a) * .32, .5, Math.sin(a) * .32); st.rotation.set(Math.sin(a) * .32, 0, -Math.cos(a) * .32); FIRE.add(st); }); }
// revisão 04/12 (Jose: "não fiel / muito simples"): fogo como o do jogo — línguas de chama macias (sprite aditivo, miolo amarelo, borda
// laranja-avermelhada) que nascem na lenha, sobem afinando e se soltam, tremendo cada uma no seu ritmo; brasas subindo; brilho no chão; fumaça
const flameTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 92, 2, 32, 80, 60); gr.addColorStop(0, 'rgba(255,250,210,1)'); gr.addColorStop(.25, 'rgba(255,214,90,.95)'); gr.addColorStop(.55, 'rgba(255,120,30,.6)'); gr.addColorStop(1, 'rgba(200,40,10,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(32, 2); g.bezierCurveTo(52, 50, 62, 80, 50, 110); g.quadraticCurveTo(32, 128, 14, 110); g.bezierCurveTo(2, 80, 12, 50, 32, 2); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const flames = Array.from({ length: 11 }, (_, i) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: i % 3 === 0 ? '#ffd070' : '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.center.set(.5, .08); FIRE.add(m); return m; });
const EMB = 18, embPos = new Float32Array(EMB * 3), embers = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(embPos, 3)), new THREE.PointsMaterial({ color: '#ffb050', size: 3, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
embers.frustumCulled = false; FIRE.add(embers);
// revisão 04/12 (2ª, "luz muito simples"): o chão em volta acende com luz MACIA que cai devagar (sem o disco chapado) em duas camadas —
// miolo laranja forte perto da lenha e um halo largo e fraco — que tremem em ritmos diferentes, como a luz da fogueira do jogo nos ladrilhos
const luzTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.55)'); gr.addColorStop(.65, 'rgba(255,255,255,.15)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c); })();
const brilhoChao = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), new THREE.MeshBasicMaterial({ map: luzTex, color: '#ff8a30', transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending })); brilhoChao.rotation.x = -Math.PI / 2; brilhoChao.position.y = .03; FIRE.add(brilhoChao);
const halo = new THREE.Mesh(new THREE.CircleGeometry(3.2, 40), new THREE.MeshBasicMaterial({ map: luzTex, color: '#ff7a24', transparent: true, opacity: .2, depthWrite: false, blending: THREE.AdditiveBlending })); halo.rotation.x = -Math.PI / 2; halo.position.y = .025; FIRE.add(halo);
export function fire(x, z, f, o = {}) { FIRE.visible = true; FIRE.position.set(x, 0, z); const k = o.k ?? 1;
  flames.forEach((m, i) => { m.visible = k > .02; const per = 16 + R(i + 3) * 10, a = ((f + R(i) * per) % per) / per, solta = i > 6;   // ciclo de cada língua
    const r = solta ? .05 : .08 + R(i + 5) * .12, ang = i * 2.4 + Math.sin(f * .05 + i) * .3, tr = Math.sin(f * (.6 + R(i + 9) * .5) + i * 1.7);
    m.position.set(Math.cos(ang) * r + tr * .02, .1 + (solta ? .25 + a * .55 : a * .05), Math.sin(ang) * r);
    const h = (solta ? .22 * (1 - a) : (.42 + .2 * R(i + 1)) * (1 + .22 * tr) * (1 - a * .35)) * k; m.scale.set(h * .5, h, 1); m.material.opacity = solta ? (1 - a) * .8 : .95 - a * .3; });
  embers.visible = k > .02; for (let i = 0; i < EMB; i++) { const a = ((f * (.012 + R(i + 40) * .012) + R(i + 41)) % 1); embPos.set([(R(i + 42) - .5) * .3 + Math.sin(f * .07 + i) * .12 * a, .2 + a * 1.6, (R(i + 43) - .5) * .3], i * 3); }
  embers.geometry.attributes.position.needsUpdate = true; embers.material.opacity = .9 * k;
  const treme = .5 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .2 * Math.sin(f * 4.1 + 2);   // tremor de chama: três ritmos somados (-1..1)
  brilhoChao.visible = halo.visible = k > .02; brilhoChao.material.opacity = (.85 + .15 * treme) * k; brilhoChao.scale.setScalar(1 + .05 * treme); halo.material.opacity = (.4 + .06 * treme) * k;
  if (k > .02) { flashAt(x, .7, z, '#ff9a40', (2.1 + .35 * treme) * k, 8)   /* abaixo de 2,5: só luz, sem o fogo de boca do flashAt */; puff(x, .8, z, f % 40, { n: 3, seed: 9, life: 40, size: .16, rise: 1.6, color: '#5d574f', op: .3 }); } }

// ---------- chuva ----------
// revisão 04/12 (Jose: "muito simples"): chuva do jogo — muitos riscos finos e transparentes, inclinados pelo vento (que oscila devagar),
// de comprimentos e velocidades diferentes (perto: longos e claros; longe: curtos e apagados), e respingos no chão onde cada gota cai
const DROPS = 520;
const rainGeo = new THREE.BufferGeometry(); const rainPos = new Float32Array(DROPS * 6), rainCol = new Float32Array(DROPS * 6); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3)); rainGeo.setAttribute('color', new THREE.BufferAttribute(rainCol, 3));
export const RAIN = prop(new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .8, depthWrite: false })));
RAIN.frustumCulled = false;
const SPL = 90, splPos = new Float32Array(SPL * 3), SPLASH = prop(new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(splPos, 3)), new THREE.PointsMaterial({ color: '#e4eef6', size: 2.5, sizeAttenuation: false, transparent: true, opacity: .7, depthWrite: false })));
SPLASH.frustumCulled = false;
export function rain(cx, cz, f, k = 1) { RAIN.visible = SPLASH.visible = k > .02; RAIN.material.opacity = .8 * k; SPLASH.material.opacity = .7 * k;
  const vento = .1 + .06 * Math.sin(f * .013);
  for (let i = 0; i < DROPS; i++) { const perto = R(i + 33), x = cx + (R(i) - .5) * 14, z = cz + (R(i + 900) - .5) * 14, y = 7 - ((f * (.45 + perto * .3) + R(i + 400) * 7) % 7), l = .25 + perto * .4;
    rainPos.set([x + vento * y, y, z + vento * y * .4, x + vento * (y - l) - .02, y - l, z + vento * (y - l) * .4], i * 6);
    const c = .55 + perto * .4; rainCol.set([c * .9, c * .95, c, c * .75, c * .8, c * .85], i * 6); }
  for (let i = 0; i < SPL; i++) { const per = 6 + R(i + 70) * 6, ciclo = Math.floor((f + R(i + 71) * per) / per), a = ((f + R(i + 71) * per) % per) / per, sd = i * 7 + ciclo * 13;
    splPos.set([cx + (R(sd) - .5) * 12, .03 + a * .08, cz + (R(sd + 1) - .5) * 12], i * 3); }
  rainGeo.attributes.position.needsUpdate = true; rainGeo.attributes.color.needsUpdate = true; SPLASH.geometry.attributes.position.needsUpdate = true; }

// ---------- coletor de chuva (Build 42: barril de madeira + saco de lixo/lona esticado por cima como funil) ----------
export const COL = prop(new THREE.Group());
const colSeq = [];   // [objeto, ordem de montagem 0..1]
{ const N = 14, r = .44, H = 1.0;
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .06, 20), mat('#6e4c2c')); bottom.position.y = .03; COL.add(shadowy(bottom)); colSeq.push([bottom, 0]);
  for (let i = 0; i < N; i++) { const a = i / N * 6.283, w = 2 * Math.PI * r / N + .006;
    const st = box(w, H, .05, ['#8a6238', '#7d5732', '#93693d'][i % 3]); st.position.set(Math.sin(a) * r, H / 2, Math.cos(a) * r); st.rotation.y = a; COL.add(shadowy(st)); colSeq.push([st, .05 + i / N * .5]); }
  [.12, .5, .9].forEach((y, i) => { const h = new THREE.Mesh(new THREE.TorusGeometry(r + .03, .022, 6, 28), mat('#3b3b3d')); h.rotation.x = Math.PI / 2; h.position.y = y; COL.add(shadowy(h)); colSeq.push([h, .6 + i * .05]); });
  // saco de lixo preto: cai pra dentro como funil e sobra pendurado na borda
  const sheet = new THREE.Group(); sheet.position.y = H;
  const sag = new THREE.Mesh(new THREE.ConeGeometry(r + .06, .32, 20, 1, true), mat('#1c1d20', { side: THREE.DoubleSide })); sag.rotation.x = Math.PI; sag.position.y = -.14; sheet.add(sag);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(r + .07, r + .09, .2, 20, 1, true), mat('#1c1d20', { side: THREE.DoubleSide })); skirt.position.y = -.07; sheet.add(skirt);
  const tie = new THREE.Mesh(new THREE.TorusGeometry(r + .075, .018, 6, 28), mat('#b8a07a')); tie.rotation.x = Math.PI / 2; tie.position.y = -.1; sheet.add(tie);
  [0, 1.6, 3.2, 4.7].forEach(a => { const f = box(.12, .1, .04, '#1c1d20'); f.position.set(Math.sin(a) * (r + .1), -.2, Math.cos(a) * (r + .1)); f.rotation.y = a; sheet.add(f); });
  COL.add(shadowy(sheet)); colSeq.push([sheet, .82]); }
const colPool = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshLambertMaterial({ color: '#5f8aa6', emissive: '#1d3a4e', emissiveIntensity: .35 }));
colPool.rotation.x = -Math.PI / 2; COL.add(colPool);
export function collector(x, z, build = 1, water = 0) { COL.visible = true; COL.position.set(x, 0, z);
  colSeq.forEach(([o, t0]) => { const k = sm((build - t0) / .07); o.visible = k > .02; o.scale.setScalar(o === colSeq[colSeq.length - 1][0] ? lerp(.2, 1, k) : lerp(1.25, 1, k)); o.userData.y0 ??= o.position.y; o.position.y = o.userData.y0 + (1 - k) * .35; });
  colPool.visible = build >= 1 && water > .01; colPool.scale.setScalar(lerp(.06, .3, clamp(water))); colPool.position.y = 1.0 - .29 + water * .06; }
export const COL_TOP = 1.0;

// ---------- materiais e itens ----------
const plank = (x, z, r) => { const p = box(1.1, .05, .2, '#9a7346'); p.position.set(x, .03, z); p.rotation.y = r; return p; };
export const itPlanks = prop(new THREE.Group()); [[0, 0, .1], [0, .24, -.05], [.05, .1, .3]].forEach(([x, z, r], i) => { const p = plank(x, z, r); p.position.y = .03 + i * .05; itPlanks.add(p); }); shadowy(itPlanks);
export const itNails = prop(new THREE.Group()); { const b = box(.22, .12, .16, '#b8a07a'); b.position.y = .06; itNails.add(b); const l = box(.225, .05, .165, '#c8402a'); l.position.y = .07; itNails.add(l); } shadowy(itNails);
// revisão 09/12 (Jose, objeto.itBags "errado"; regra 14): eram uma bola preta feita à mão; agora 2 Sacos de Lixo do jogo (garbagebag_ground, lote Container)
if (!PZ.hasMesh('garbagebag_ground')) await PZ.addModelos((await import('./assets/pz/itens/Container.js')).default);
export const itBags = prop(new THREE.Group()); [[-.08, 0, .3], [.14, .12, -.5]].forEach(([x, z, r]) => { const b = PZ.itemModel('garbagebag_ground'); b.position.set(x, 0, z); b.rotation.y = r; itBags.add(b); }); shadowy(itBags);
export const itGas = prop(new THREE.Group()); { const b = box(.3, .38, .16, '#c8231e'); b.position.y = .19; itGas.add(b); const h = box(.18, .05, .05, '#2a2a2a'); h.position.y = .42; itGas.add(h); const s = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .14, 6), mat('#e0b020')); s.position.set(.12, .44, 0); s.rotation.z = -.6; itGas.add(s); } shadowy(itGas);
export const itMag = prop(new THREE.Group()); { const b = box(.3, .02, .4, '#e8d9a8'); itMag.add(b); const c = box(.26, .021, .2, '#c8402a'); c.position.z = -.08; itMag.add(c); const t = box(.2, .022, .04, '#222'); t.position.z = .1; itMag.add(t); } shadowy(itMag);
export const itScrap = prop(new THREE.Group()); { const b = box(.18, .04, .12, '#2e6b3a'); b.position.y = .03; itScrap.add(b); [[-.05, 0], [.04, .03], [.02, -.04]].forEach(([x, z]) => { const c = box(.04, .04, .04, '#d0b030'); c.position.set(x, .07, z); itScrap.add(c); }); } shadowy(itScrap);
export function item(o, x, y, z, ry = 0, s = 1) { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.setScalar(s); }
// coloca um item na mão direita do humano (segue o braço)
// rx: inclinação no sentido de quem segura (positivo = topo vai pra frente/derrama; negativo = topo vem pra boca)
// Revisão 04/12: com animação do jogo (h.clip) o item vai na mão do ESQUELETO DO JOGO (osso Bip01_R_Hand / L_Hand), não no boneco guia
// Revisão 04/12 (2ª, "não fidedigno / segurando errado"): item do jogo (PZ.itemModel) fica preso no osso da ARMA, como o jogo faz com o que
// está na mão (Bip01_Prop1 = mão direita, Bip01_Prop2 = esquerda): a malha na origem do osso, na orientação do jogo — alça/gargalo na palma.
// rx inclina em volta da mão (derramar / levar à boca). Outros objetos seguem pendurados na mão.
const _mao = new THREE.Vector3(), _off = new THREE.Vector3(), _M = new THREE.Matrix4(), _I = new THREE.Matrix4(), _qx = new THREE.Quaternion(), _ex = new THREE.Vector3();
// Revisão 07/12 (Jose: inHand "use a garrafa de objeto.bottle"; inHandL "coloque a alça do galão na mão dele"): a orientação do osso da arma
// virava a garrafa de gargalo para baixo atravessando a mão e deixava a mão no corpo do galão. Agora o item fica EM PÉ como no objeto.bottle
// aprovado, de frente com o corpo, e o ponto de pega (PEGA = fração da altura a partir da base) fica na palma (osso Prop):
// garrafa pega pelo meio; galão pego pela alça, no topo, com o corpo pendurado abaixo da mão e para fora da perna.
const PEGA = { waterbottle: [.5, 0], gascan: [.97, Math.PI, -Math.PI / 2, 0, .05] };   // [altura da pega (0 base, 1 topo), giro na vertical, giro x, giro z (o galão vem deitado), afasta da perna]
const _q = new THREE.Quaternion(), _eu = new THREE.Euler(), _up = new THREE.Vector3(0, 1, 0);
function naMao(h, o, lado, s, rx) { o.visible = true; h.g.updateMatrixWorld(true);
  if (h.pz && h.clip && o.userData.item) { PZ.sync(h); const b = h.pz.bones[lado === 'R' ? 'Bip01_Prop1' : 'Bip01_Prop2'], [pega, giro, ex = 0, ez = 0, fora = 0] = PEGA[o.userData.item] || [.5, 0];
    o.scale.setScalar(1); o.position.set(0, 0, 0); o.quaternion.setFromEuler(_eu.set(ex, 0, ez)); o.updateMatrixWorld(true);
    if (o.userData.alto == null) { const bb = new THREE.Box3().setFromObject(o); o.userData.alto = bb.getSize(_off).y; o.userData.base = bb.getCenter(new THREE.Vector3()).setY(bb.min.y); }
    const pre = _q.copy(o.quaternion);
    _mao.setFromMatrixPosition(b.matrixWorld);
    o.quaternion.setFromAxisAngle(_up, h.g.rotation.y + giro).multiply(pre); o.scale.setScalar(s);
    o.position.copy(_mao).sub(_off.copy(o.userData.base).applyAxisAngle(_up, h.g.rotation.y + giro).multiplyScalar(s)).y -= o.userData.alto * pega * s;
    o.position.add(_off.set((lado === 'R' ? 1 : -1) * fora, 0, 0).applyAxisAngle(_up, h.g.rotation.y));   // afasta da perna
    if (rx) { _ex.set(1, 0, 0).applyQuaternion(h.g.quaternion); _qx.setFromAxisAngle(_ex, rx);
      o.position.sub(_mao).applyQuaternion(_qx).add(_mao); o.quaternion.premultiply(_qx); }
    if (o.parent) { o.updateMatrix(); _M.multiplyMatrices(_I.copy(o.parent.matrixWorld).invert(), o.matrix); _M.decompose(o.position, o.quaternion, o.scale); }
    return; }
  if (h.pz && h.clip) { PZ.sync(h); const b = h.pz.bones['Bip01_' + lado + '_Hand'];
    _mao.setFromMatrixPosition(b.matrixWorld); if (o.userData.alto == null) { o.scale.setScalar(1); o.updateMatrixWorld(true); o.userData.alto = new THREE.Box3().setFromObject(o).getSize(_off).y; }
    _off.set(0, -.04 - o.userData.alto * s * .55, .03).applyEuler(h.g.rotation); o.position.copy(_mao).add(_off); }   // alça/gargalo na palma, corpo do item pendurado
  else o.position.copy(new THREE.Vector3(0, h.pz ? -h.pz.hand : -.36, .05).applyMatrix4((lado === 'R' ? h.aR : h.aL).el.matrixWorld));
  o.rotation.order = 'YXZ'; o.rotation.set(rx, h.g.rotation.y, 0); o.scale.setScalar(s); }
export function inHand(h, o, s = 1, rx = 0) { naMao(h, o, 'R', s, rx); }
export function inHandL(h, o, s = 1, rx = 0) { naMao(h, o, 'L', s, rx); }
