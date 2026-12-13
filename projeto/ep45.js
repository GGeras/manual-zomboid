// EP 45 — Arma corpo a corpo — cenas 3D (final 13/12/2026: 13 falas, voz real). Lugar: oficinaMetal() (nicho "Forja e metal"), luz do fim de tarde com as forjas acesas.
// Armas = malhas e texturas do jogo (catálogo): na bancada (Mesa de Troncos) Pé de Cabra, Katana, Facão, Fita Isolante, Cola e Pedra de Amolar;
// na outra Mesa de Troncos o Machado de Bombeiro e o Taco; Machado para Lenha deitado na tora; Marreta no chão ao lado da bigorna.
// Na mão: PZ.attach(S, 'Bip01_Prop1', malha). Zumbis chegam pelo lado aberto do pátio (leste), pelo cascalho, sem cruzar bancada nem forja.
import { THREE, PZ, pose, S, Z, light, scene, puff, U } from './engine.js';
import { run } from './ep3d.js';
import { oficinaMetal, camOn, solto, VEL } from './cenarios.js';
import { tileLuz } from './tiles.js';
import { aberturaZumbi } from './animacoes.js';
const { clamp, lerp, easeOut } = U;

window.EP.abertura = aberturaZumbi;
const X0 = 40, Z0 = 40, { C: OF, E } = oficinaMetal(X0, Z0);
const PI = Math.PI, CAM = PI / 4;
const W = (i, j) => [X0 + i, Z0 + j];

// ---------- objetos do jogo apoiados ----------
const MESA_Y = .62;   // tampo da Mesa de Troncos (crafted_02_90/91), o mesmo do EP42
const OBJ = window.__OBJ45 = {};
// solto() do cenarios.js: deita a malha (maior face para baixo), assenta a base em y; 'frente' = centro da mesa (o objeto desenha na frente do sprite dela)
const deitada = (me, x, y, z, ry = 0, mesa) => solto(OF, me, x - X0, y, z - Z0, { ry, deita: true, frente: mesa });
S.g.updateMatrixWorld(true);
const MAO_S = S.pz.bones.Bip01_Prop1.getWorldScale(new THREE.Vector3()).x;   // escala do osso da mão: a malha solta fica do mesmo tamanho que na mão
const SOLTO = (nome, tex) => { const g = new THREE.Group(); g.add(PZ.propMesh(nome, tex)); g.scale.setScalar(MAO_S); return g; };   // malha crua do jogo na escala do personagem (mesmo tamanho que na mão)
const [mfx, mfz] = W(E.mesaFerro.i + .5, E.mesaFerro.j), [mlx, mlz] = W(E.mesaLivros.i + .5, E.mesaLivros.j);
// 'frente' = canto da frente da caixa das 2 peças da mesa (i + 1,5; j + 0,5): tudo o que fica na mesa é puxado para a frente da caixa (senão some dentro dela)
const MF = [E.mesaFerro.i + 1.5, E.mesaFerro.j + .5], ML = [E.mesaLivros.i + 1.5, E.mesaLivros.j + .5];
OBJ.crowbar = deitada(SOLTO('w_crowbar', 'w_crowbar'), mfx - .62, MESA_Y, mfz - .22, .1, MF);
OBJ.axe = deitada(SOLTO('w_axe', 'fireaxe'), mlx - .3, MESA_Y, mlz - .2, .1, ML);
OBJ.bat = deitada(SOLTO('w_bat', 'baseballbat'), mlx + .35, MESA_Y, mlz - .25, -.2, ML);
OBJ.sledge = deitada(SOLTO('w_sledgehammer', 'w_sledgehammer'), ...(([x, z]) => [x, .02, z])(W(E.bigorna.i + .45, E.bigorna.j + 1.2)), .9);
window.__TILES.push((async () => { try {
  for (const c of ['Weapon', 'GardeningWeapon', 'Material', 'Tool']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = (n, k = 1) => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, k);   // medido 12/12: com 1,94 a Katana dava 2,4 m; com 1 = 1,2 m, Facão 0,65 m
  OBJ.katana = deitada(it('katana'), mfx + .05, MESA_Y, mfz - .32, 0, MF);
  OBJ.machete = deitada(it('machete'), mfx - .12, MESA_Y, mfz - .02, -.05, MF);
  OBJ.tape = deitada(it('ducttape', 1.4), mfx + .6, MESA_Y, mfz + .08, 0, MF);
  OBJ.glue = deitada(it('glue', 1.4), mfx + .62, MESA_Y, mfz - .18, .3, MF);
  OBJ.whet = deitada(it('whetstone', 1.94), mfx + .32, MESA_Y, mfz + .1, .4, MF);
  const [tx, tz] = W(E.bigorna.i - 2.6, E.bigorna.j + 3.9);
  OBJ.log = deitada(it('log', 1.94), tx, .02, tz, .6);
  OBJ.woodaxe = deitada(SOLTO('w_woodaxe', 'w_woodaxe'), tx, new THREE.Box3().setFromObject(OBJ.log).max.y, tz, -.9);
  // item do jogo (em metros) preso ao osso de pega como as armas do jogo (w_knife: pega na origem, lâmina em +y, lado fino em x; medido 12/12):
  // eixo comprido da malha (x) vira +y do osso; 'pega' = ponto do eixo x que fica na mão; giro z: −90° se a ponta útil está em −x, +90° se em +x
  const naPega = (m, pega, giro) => { m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3());
    const r = new THREE.Group(); m.position.set(-pega, -c.y, -c.z); r.add(m); r.rotation.z = giro; const g = new THREE.Group(); g.add(r); g.scale.setScalar(1 / MAO_S); return g; };
  // o osso de pega (Prop1/Prop2) só vai à mão nos clipes de arma; no idle comum fica solto (prévia 12/12: Facão voando). Prende o item num nó
  // filho do osso da MÃO, na relação Prop × mão medida no clipe de arma do jogo (s_attackbat, guarda: o pé-de-cabra na mão), e segue a mão em todo quadro
  const PEGA = { Bip01_R_Hand: [[.079, -.014, .019], [.045, -.113, -.039, .992]], Bip01_L_Hand: [[.079, .016, .024], [.998, .041, -.048, .01]] };
  const naMaoOsso = (mao, obj) => { const [t, q] = PEGA[mao], d = new THREE.Group(); d.position.set(...t); d.quaternion.set(...q).normalize();
    S.pz.bones[mao].add(d); d.add(obj); return obj; };
  // Facão pelo CABO (prévia 12/12, Bruno 01:18 e 01:53): o cabo (lado estreito) é o +x da malha; lâmina para a frente
  { const m = it('machete'); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m); OBJ.macheteMao = naMaoOsso('Bip01_R_Hand', naPega(m, bb.max.x - .06, -PI / 2)); }
  OBJ.macheteMao.visible = false;
  // Lanterna na mão esquerda (objeto.handtorchground, Bip01_Prop2): cabo em −x, cabeça (larga) em +x = facho para a frente
  await PZ.addModelos((await import('./assets/pz/itens/LightSource.js')).default);
  { const m = it('handtorchground'); m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m); OBJ.lanterna = naMaoOsso('Bip01_L_Hand', naPega(m, bb.min.x + .06, PI / 2)); }
  OBJ.lanterna.visible = false;
} catch (e) { console.warn('ep45 lotes:', e); } })());

// ---------- armas na mão (malhas do jogo, osso da mão como no jogo) ----------
const MAO = { crowbar: ['w_crowbar', 'w_crowbar'], axe: ['w_axe', 'fireaxe'], woodaxe: ['w_woodaxe', 'w_woodaxe'], sledge: ['w_sledgehammer', 'w_sledgehammer'] };
Object.keys(MAO).forEach(k => { MAO[k] = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh(...MAO[k])); MAO[k].visible = false; });
const naMao = (k, esq) => { esquerda(esq); Object.entries(MAO).forEach(([n, m]) => m.visible = n === k); if (OBJ.macheteMao) OBJ.macheteMao.visible = k === 'machete';
  S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = true; };
// saco de lixo SEGURADO na mão esquerda: malha do jogo GarbageBag_LHand (com pele), parte presa ao Bip01_Prop2 segue a mão na relação do bind
const SACO = PZ.vestir(S, 'garbagehand', 'M_garbagehand', 'garbagebag_hand'); SACO.visible = false;
{ const sk = SACO.skeleton, i = sk.bones.indexOf(S.pz.bones.Bip01_Prop2), m = sk.bones.indexOf(S.pz.bones.Bip01_L_Hand);
  if (i >= 0 && m >= 0) { const af = new THREE.Group(); af.rotation.set(0, .3, 0); S.pz.bones.Bip01_L_Hand.add(af);
    const h = new THREE.Object3D(), d = new THREE.Object3D(); d.matrixAutoUpdate = false; d.matrix.copy(sk.boneInverses[m].clone().multiply(sk.boneInverses[i].clone().invert()));
    af.add(h, d); sk.bones[m] = h; sk.bones[i] = d; } }
const esquerda = k => { SACO.visible = k === 'saco'; if (OBJ.lanterna) OBJ.lanterna.visible = k === 'lanterna'; };
// objeto na mão some da bancada/chão
const mostra = (k, on) => { if (OBJ[k]) OBJ[k].visible = on; };
const bancada = () => ['crowbar', 'axe', 'bat', 'sledge', 'katana', 'machete', 'tape', 'glue', 'whet', 'woodaxe', 'log'].forEach(k => mostra(k, true));

// ---------- parede W do muro (ladrilho 0, 5): a que a Marreta derruba ----------
const PAREDE = OF.G.children.filter(m => m.userData.tile === 'walls_pedra_96' && Math.round(m.position.x) === 0 && Math.round(m.position.z) === 5);

// ---------- luz (fim de tarde; forjas acesas fixas, como o EP42) ----------
const gl0 = document.getElementById('gl');
{ const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(ellipse 70% 52% at 50% 56%, rgba(255,255,255,1) 0%, rgba(226,226,234,1) 62%, rgba(150,152,168,1) 100%)'; gl0.parentNode.insertBefore(d, gl0.nextSibling); }
const FOGO = [[E.f1.i, E.f1.j], [5, E.f2.j], [9, E.f3.j]].map(([fi, fj]) => { const [x, z] = W(fi, fj + .55);
  const l = new THREE.PointLight('#ff9550', 5.5, 6.5, 2); l.position.set(x, .45, z); scene.add(l); return l; });
const luz = () => { light('dawn');
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 1.75; o.color.set('#b4bccd'); o.groundColor.set('#2c2a28'); } if (o.isDirectionalLight) { o.intensity = 2.9; o.color.set('#ffb070'); } });
  tileLuz('#d2d4dc'); FOGO.forEach(o => o.visible = true); };

// ---------- lugares ----------
const BANCO = W(E.mesaFerro.i + .5, E.mesaFerro.j - .9);          // atrás da bancada, de frente para a câmera (como num balcão)
const BANCO2 = W(E.mesaLivros.i + .5, E.mesaLivros.j - .9);       // atrás da 2ª Mesa de Troncos (Machado de Bombeiro)
const MARR = W(E.bigorna.i + .45, E.bigorna.j + .62);              // ao lado da bigorna, de frente para a Marreta no chão
const ARENA = W(E.bigorna.i - .6, E.bigorna.j + 3.4);              // cascalho/grama livre na frente das estações: golpes
const MURO = W(.85, 5.0);                                           // diante da parede W (ladrilho 0, 5)
const RY_Z = PI / 2;                                                // virado para leste: o lado aberto, por onde os zumbis chegam

const clip = (name, lf, p, o = {}) => { pose(S, { x: p[0], z: p[1], ry: o.ry ?? CAM, clip: [name, lf, o.loop !== false, o.up, o.mix] }); PZ.apoiar(S, 0); };
const zClip = (z, name, lf, o = {}) => { pose(z, Object.assign({ clip: [name, lf, o.loop !== false] }, o)); PZ.apoiar(z, 0); };
const foco = (c, p, h = 6.2, sy = .63) => camOn(c, p[0], p[1], h, sy);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const N = n => PZ.clipLen(n) - 1;
// golpe do jogo misturado com a guarda (6 quadros na entrada, 10 na saída); t = quadros desde o início do golpe
const golpe = (p, lf, t, o = {}) => { const n = o.clip || 's_attackbat', g = o.guarda || 's_idlebat', ry = o.ry ?? CAM;
  if (t < 0 || t > N(n)) return clip(g, lf, p, { ry, mix: o.mix });
  const w = clamp(Math.min(t / 6, (N(n) - t) / 10)); clip(g, lf, p, { ry, mix: [n, t, false, sm(w), 0] }); };
const IMP = { s_attackbat: 6, s_attack2h: 22 };   // quadro do impacto (medido 12/12 no navegador: mão do golpe no ponto mais à frente / mais baixo)
// zumbi (v4/v5, 13/12, Bruno: "nada de correr parado" e "nada de zumbi colado sem morder"): nunca espera encostado no personagem.
// Anda de verdade até o alcance d; o golpe pega no passo (final 13/12: sem Zombie_Lunge antes, ver abaixo).
// Golpe sem morte: tranco e recuo de R (flinch do jogo); se sobra tempo, espera no z_idle LONGE (d + R) e volta andando a tempo do próximo bote.
// golpes = [[quadro do impacto, morre]]
// o Zombie_Lunge do jogo leva o corpo ~0,6 m para a frente: no bote os braços encostavam no personagem e, no golpe, o zumbi voltava num salto.
// Agora ele vem ANDANDO até o alcance e o golpe pega no passo (sem bote): nada de braço colado, nada de salto
const LUN = 0, PICO = .3, DZ = 1.5;   // LUN = 0: sem bote antes do golpe; alcance 1,5 m
const zumbi = (zi, f, lf, a, alvo, ini, golpes = [], o = {}) => { if (lf < ini) return;   // ainda fora do pátio
  const [ax, az] = a, dx = alvo[0] - ax, dz = alvo[1] - az, D = Math.hypot(dx, dz), ry = Math.atan2(dx, dz), d = o.d ?? DZ, ux = dx / D, uz = dz / D;
  const vel = VEL.z_walk * 1.25 / 30, L0 = Math.max(0, D - d);
  const at = s => ({ x: ax + ux * s, z: az + uz * s, ry });
  const em = (s, p) => { pose(Z[zi], { ...at(s), ...p }); PZ.apoiar(Z[zi], 0); };
  const anda = s => zClip(Z[zi], zi % 2 ? 'z_walk2' : 'z_walk', f + zi * 7, at(s));
  const bote = (s, t) => em(s, { attack: (lf - t + LUN) / LUN * PICO });
  const g0 = golpes.length ? golpes[0][0] : Infinity;
  if (lf < g0 - LUN) { const s = Math.min((lf - ini) * vel, L0); return s < L0 ? anda(s) : zClip(Z[zi], 'z_idle', f + zi * 5, at(L0)); }
  for (let i = 0; i < golpes.length; i++) { const [t, morre] = golpes[i], nx = golpes[i + 1]?.[0];
    if (lf < t) return bote(L0, t);
    if (morre) return em(L0, { dead: lf - t, deadStyle: o.estilo ?? zi % 3 });
    if (nx == null) return em(L0, { flinch: lf - t, flinchDist: .3 });
    const livre = nx - LUN - t, R = livre > 45 ? .45 : .12, volta = nx - LUN - Math.round(R / vel);   // recua mais quando há tempo de voltar andando
    if (lf < Math.max(t + 1, volta)) return em(L0, { flinch: lf - t, flinchDist: R });
    if (lf < nx - LUN) return anda(L0 - R + (lf - volta) * vel); }
  return zClip(Z[zi], 'z_idle', f + zi * 5, at(L0)); };
// ponto de partida (na direção de 'rumo', visto do alvo) para chegar ao alcance d no quadro t (bote incluso) saindo no quadro 0
const desde = (rumo, alvo, t, d = DZ) => { const dx = rumo[0] - alvo[0], dz = rumo[1] - alvo[1], D = Math.hypot(dx, dz), L = d + t / 30 * VEL.z_walk * 1.25; return [alvo[0] + dx / D * L, alvo[1] + dz / D * L]; };
// ponto de chegada do zumbi (para o personagem bater nele)
const chega = (a, alvo, d = 1.05) => { const dx = alvo[0] - a[0], dz = alvo[1] - a[1], D = Math.hypot(dx, dz); return [a[0] + dx / D * (D - d), a[1] + dz / D * (D - d)]; };
const para = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]);
const B = IMP.s_attackbat, H2 = IMP.s_attack2h;
const Z1 = W(E.bigorna.i + 1.8, E.bigorna.j + 2.6), Z2 = W(E.bigorna.i + 2.6, E.bigorna.j + 5.4);   // de onde chegam (leste, lado aberto). v5: mais de lado na tela (antes vinha na direção da câmera e parecia colado no personagem)

// pegar da mesa EM PÉ (final 13/12, Bruno 00:20 e 00:34: s_lootmid agachava no ar): trecho curto do s_making, mãos na mesa
const PEGAR = (t0, d = 26) => ['s_making', t0, t0 + d, { wi: t0 > 0 ? 8 : 0, wo: 8 }];
// gesto do jogo por cima da base (entra em wi quadros, sai em wo); t0 = quadro em que o gesto começa; loop: segura até t1 (s_breath2h, s_lookleft)
const gesto = (p, lf, base, n, t0, o = {}) => { const loop = o.t1 != null, t = lf - t0, L = loop ? o.t1 - t0 : N(n), wi = o.wi ?? 6, wo = o.wo ?? 8;
  if (t < 0 || t > L) return clip(base, lf, p, { ry: o.ry });
  const w = clamp(Math.min(wi ? t / wi : 1, (L - t) / wo)); clip(base, lf, p, { ry: o.ry, mix: [n, t, loop, sm(w), 0] }); };
// vários gestos na mesma cena: o primeiro cujo intervalo contém lf
const gestos = (p, lf, base, lista, ry) => { for (const [n, t0, t1, o = {}] of lista) { const L = t1 != null ? t1 : t0 + N(n); if (lf >= t0 && lf <= L) return gesto(p, lf, base, n, t0, { ry, t1, ...o }); } clip(base, lf, p, { ry }); };
// virar para o alvo (reação: percebe o zumbi chegando) entre t0 e t1
const vira = (lf, t0, t1, r0, r1) => { let d = r1 - r0; d = Math.atan2(Math.sin(d), Math.cos(d)); return r0 + d * sm((lf - t0) / Math.max(1, t1 - t0)); };
const COSTA = [ARENA[0] + .75, ARENA[1] + .05];   // v5: centro entre o personagem e o zumbi, que agora chega pelo lado

// final (13/12): voz real do ElevenLabs (~71 s). Impactos no quadro da palavra (tools/palavras_tempo.py na voz real); som no mesmo quadro (ep45.ep.json sfx)
const TOMADAS = [
  // 0 gancho: Pé de Cabra e Katana lado a lado na bancada; o personagem atrás, de frente: joinha no "mil e cinquenta", olha para a Katana no "cento e cinquenta"
  (lf, f, len, c) => { naMao(); gestos(BANCO, lf, 's_idle', [['s_thumbsup', 32], ['s_lookleft', 76, 135, { wi: 10, wo: 12 }]], CAM);
    foco(c, [mfx + .1, mfz + .2], lerp(4.6, 4.0, easeOut(clamp(lf / len))), .5); },
  // 1 desgaste: o zumbi chega andando, dá o bote e leva dois golpes (68 e 134; o 2º derruba); o personagem vira para ele e depois volta para a câmera
  (lf, f, len, c) => { naMao('crowbar'); mostra('crowbar', false); const h1 = 62, h2 = 150, g1 = h1 - B, g2 = h2 - B, a1 = chega(Z1, ARENA), rz = para(ARENA, a1);
    const ry = lf < 176 ? vira(lf, 0, 24, CAM, rz) : vira(lf, 180, 210, rz, CAM);
    if (lf < 176) golpe(ARENA, lf, lf < g2 ? lf - g1 : lf - g2, { ry }); else gestos(ARENA, lf, 's_idlebat', [['s_breath2h', 176, len + 30, { wi: 8 }]], ry);
    zumbi(1, f, lf, desde(Z1, ARENA, h1 - LUN), ARENA, 0, [[h1, false], [h2, true]]);
    foco(c, COSTA, 5.6); },
  // 2 Pé de Cabra: pega da bancada; no "não tem conserto" olha para a Fita e a Cola na bancada
  (lf, f, len, c) => { const pega = 14; if (lf < pega) naMao(); else { naMao('crowbar'); mostra('crowbar', false); }
    gestos(BANCO, lf, 's_idlebat', [PEGAR(0), ['s_lookright', 80, len + 20, { wi: 10 }]], CAM);
    foco(c, BANCO, 5.4, .72); },
  // 3 Machado para Lenha: golpe no "crítico" derruba o zumbi; no "só que cansa" fica ofegante (s_breath2h)
  (lf, f, len, c) => { naMao('woodaxe'); mostra('woodaxe', false); const h = 92, a1 = chega(Z1, ARENA), rz = para(ARENA, a1), ry = vira(lf, 0, 20, CAM, rz);
    if (lf < 160) golpe(ARENA, lf, lf - (h - B), { ry }); else gestos(ARENA, lf, 's_idlebat', [['s_breath2h', 160, len + 30, { wi: 10 }]], vira(lf, 160, 190, rz, CAM));
    zumbi(4, f, lf, desde(Z1, ARENA, h - LUN), ARENA, 0, [[h, true]]);
    foco(c, COSTA, 5.8); },
  // 4 Machado de Bombeiro: pega na 2ª mesa; no "conserta com fita ou cola" olha para a bancada
  (lf, f, len, c) => { const pega = 14; if (lf < pega) naMao(); else { naMao('axe'); mostra('axe', false); }
    gestos(BANCO2, lf, 's_idlebat', [PEGAR(0), ['s_lookleft', 94, len + 20, { wi: 10 }]], CAM);
    foco(c, [BANCO2[0] - .2, BANCO2[1] + .6], 5.6, .7); },
  // 5 cabo e cabeça: "Cabo quebrou?" → larga o machado na mesa e monta (s_making); "o machado volta" → pega de volta
  (lf, f, len, c) => { const m0 = 12, m1 = 92, pega = 84, naMesa = lf >= m0 + 8 && lf < pega;
    if (naMesa) { naMao(); mostra('axe', true); } else { naMao('axe'); mostra('axe', false); }
    gestos(BANCO2, lf, 's_idlebat', [['s_making', m0, m1, { wi: 10, wo: 8 }]], CAM);
    foco(c, BANCO2, 5.0, .74); },
  // 6 sem fio: o 1º golpe (no "sem fio") só faz o zumbi cambalear; o 2º (no "crítico") derruba
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); const h1 = 42, h2 = 90, a1 = chega(Z1, ARENA), ry = para(ARENA, a1);
    golpe(ARENA, lf, lf < h2 - B ? lf - (h1 - B) : lf - (h2 - B), { ry });
    zumbi(5, f, lf, desde(Z1, ARENA, h1 - LUN), ARENA, 0, [[h1, false], [h2, true]]); foco(c, COSTA, 5.6, .68); },
  // 7 Marreta (v5, 13/12: sem s_lootlow, que agachava no ar): chega andando com a Marreta pesada (s_walk2h) até a bigorna e para ofegante
  // ("cansa doze vezes mais"); corte no "O forte dela": derruba a parede de pedra (impactos 136 e 212)
  (lf, f, len, c) => { const corte = 78, chegou = 30, v = VEL.s_walk * .8 / 30, ini = [MARR[0] + .63 * chegou * v, MARR[1] + .77 * chegou * v], rr = para(ini, MARR);
    naMao('sledge'); mostra('sledge', false);
    if (lf < corte) { if (lf < chegou) { const k = (chegou - lf) / chegou;   // anda do começo ao fim do trecho: sem andar no lugar
        clip('s_walk2h', lf, [lerp(MARR[0], ini[0], k), lerp(MARR[1], ini[1], k)], { ry: rr }); }
      else gestos(MARR, lf, 's_idle2h', [['s_breath2h', chegou, corte + 10, { wi: 8 }]], vira(lf, chegou, chegou + 15, rr, .15));
      foco(c, [MARR[0], MARR[1] + .9], 5.6, .68); return; }
    naMao('sledge'); mostra('sledge', false); const i1 = 100, i2 = 176, g1 = i1 - H2, g2 = i2 - H2;
    golpe(MURO, lf, lf < g2 ? lf - g1 : lf - g2, { clip: 's_attack2h', guarda: 's_idle2h', ry: -PI / 2 });
    PAREDE.forEach(m => m.visible = lf < i2);
    if (lf >= i2) for (let i = 0; i < 4; i++) puff(MURO[0] - 1.35, .3 + i * .35, MURO[1], lf - i2 + i * 2, { n: 6, seed: i, life: 40, size: .12, rise: .3, color: '#b8ae9c', op: .7 });
    if (lf >= i1 && lf < i1 + 8) c.shake(lf - i1, .08); if (lf >= i2) c.shake(lf - i2, .16);
    foco(c, [MURO[0] - .3, MURO[1]], 5.6); },
  // 8 Katana sobre a bancada: no "não conserta e não tem como afiar" olha para a Pedra de Amolar
  (lf, f, len, c) => { naMao(); gestos(BANCO, lf, 's_idle', [['s_lookright', 66, 135, { wi: 10, wo: 10 }]], CAM);
    foco(c, [mfx + .05, mfz], lerp(4.2, 3.8, easeOut(clamp(lf / len))), .5); },
  // 9 Facão pelo cabo na direita; no "a outra mão fica livre" pega a lanterna com a esquerda
  (lf, f, len, c) => { const pega = 14, p2 = 76; if (lf < pega) naMao(); else { naMao('machete', lf >= p2 ? 'lanterna' : undefined); mostra('machete', false); }
    gestos(BANCO, lf, 's_idle', [PEGAR(0), PEGAR(p2 - 14)], CAM);
    foco(c, BANCO, 4.6, .74); },
  // 10 duas mãos com a outra ocupada: olha o saco de lixo na mão; no "bate mais devagar" golpe no ar a 77% da velocidade
  (lf, f, len, c) => { naMao('woodaxe', 'saco'); mostra('woodaxe', false); const g = 92;
    if (lf < g) gestos(ARENA, lf, 's_idlebat', [['s_lookleft', 30, 80, { wi: 10, wo: 10 }]], CAM);
    else golpe(ARENA, lf, (lf - g) * .77, { ry: CAM });
    foco(c, ARENA, 5.6, .7); },
  // 11 nível na arma: o zumbi vem de longe; o personagem percebe e vira; golpe fraco no "zero vírgula seis" (só cambaleia), forte no "três vírgula um" (derruba)
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); const h1 = 130, h2 = 226, a1 = chega(Z1, ARENA), rz = para(ARENA, a1), ry = vira(lf, 60, 95, CAM, rz);
    if (lf < h1 - B - 2) gestos(ARENA, lf, 's_idlebat', [['s_lookright', 30, 70, { wi: 8, wo: 8 }]], ry);
    else golpe(ARENA, lf, lf < h2 - B ? lf - (h1 - B) : lf - (h2 - B), { ry });
    zumbi(6, f, lf, desde(Z1, ARENA, h1 - LUN), ARENA, 0, [[h1, false], [h2, true]]); foco(c, COSTA, 5.6, .74); },
  // 12 fecho: as armas na bancada; joinha no "Comenta"
  (lf, f, len, c) => { naMao(); gestos(BANCO, lf, 's_idle', [['s_thumbsup', 92]], CAM); foco(c, [mfx + .3, mfz - .2], lerp(5.0, 6.0, easeOut(clamp(lf / len))), .68); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { OF.G.visible = true; luz(); bancada(); PAREDE.forEach(m => m.visible = true); fn(lf, f, len, c); }));
