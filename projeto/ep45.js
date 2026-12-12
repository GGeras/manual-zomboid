// EP 45 — Arma corpo a corpo — cenas 3D (rascunho v1, 12/12/2026). Lugar: oficinaMetal() (nicho "Forja e metal"), luz do fim de tarde com as forjas acesas.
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
OBJ.crowbar = deitada(SOLTO('w_crowbar', 'w_crowbar'), mfx - .78, MESA_Y, mfz, .1, MF);
OBJ.axe = deitada(SOLTO('w_axe', 'fireaxe'), mlx - .25, MESA_Y, mlz, .1, ML);
OBJ.bat = deitada(SOLTO('w_bat', 'baseballbat'), mlx + .4, MESA_Y, mlz - .05, -.2, ML);
OBJ.sledge = deitada(SOLTO('w_sledgehammer', 'w_sledgehammer'), ...(([x, z]) => [x, .02, z])(W(E.bigorna.i + .45, E.bigorna.j + 1.2)), .9);
window.__TILES.push((async () => { try {
  for (const c of ['Weapon', 'GardeningWeapon', 'Material', 'Tool']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  const it = (n, k = 1) => PZ.itemModel(n, (PZ.MODELS.mesh[n] || {}).tex || n, k);   // medido 12/12: com 1,94 a Katana dava 2,4 m; com 1 = 1,2 m, Facão 0,65 m
  OBJ.katana = deitada(it('katana'), mfx + .08, MESA_Y, mfz - .2, 0, MF);
  OBJ.machete = deitada(it('machete'), mfx - .1, MESA_Y, mfz + .18, -.05, MF);
  OBJ.tape = deitada(it('ducttape', 1.4), mfx + .78, MESA_Y, mfz + .3, 0, MF);
  OBJ.glue = deitada(it('glue', 1.4), mfx + .8, MESA_Y, mfz + .02, .3, MF);
  OBJ.whet = deitada(it('whetstone', 1.94), mfx + .45, MESA_Y, mfz + .3, .4, MF);
  const [tx, tz] = W(E.bigorna.i - 2.6, E.bigorna.j + 3.9);
  OBJ.log = deitada(it('log', 1.94), tx, .02, tz, .6);
  OBJ.woodaxe = deitada(SOLTO('w_woodaxe', 'w_woodaxe'), tx, new THREE.Box3().setFromObject(OBJ.log).max.y, tz, -.9);
  // Facão na mão (o item do jogo não traz a pega do osso): comprido no eixo x da malha; em pé no osso (giro y 90°) com a ponta da pega na mão (conferido 12/12)
  OBJ.macheteMao = PZ.attach(S, 'Bip01_Prop1', (() => { const g = new THREE.Group(), m = it('machete'); let me; m.traverse(o => { if (o.isMesh) me = o; });
    me.geometry.computeBoundingBox(); m.position.x = -(me.geometry.boundingBox.min.x + .06) * m.scale.x; g.add(m); g.rotation.y = PI / 2; g.scale.setScalar(1 / MAO_S); return g; })());
  OBJ.macheteMao.visible = false;
} catch (e) { console.warn('ep45 lotes:', e); } })());

// ---------- armas na mão (malhas do jogo, osso da mão como no jogo) ----------
const MAO = { crowbar: ['w_crowbar', 'w_crowbar'], axe: ['w_axe', 'fireaxe'], woodaxe: ['w_woodaxe', 'w_woodaxe'], sledge: ['w_sledgehammer', 'w_sledgehammer'] };
Object.keys(MAO).forEach(k => { MAO[k] = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh(...MAO[k])); MAO[k].visible = false; });
const naMao = k => { Object.entries(MAO).forEach(([n, m]) => m.visible = n === k); if (OBJ.macheteMao) OBJ.macheteMao.visible = k === 'machete';
  S.bat.visible = false; if (S.hammer) S.hammer.visible = false; if (S.pz.meshes.pack) S.pz.meshes.pack.visible = true; };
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
// zumbi chegando de (a) até a distância d do alvo; leva o golpe no quadro hit (morre se morre = true)
const zumbi = (zi, f, lf, a, alvo, ini, hit, o = {}) => { if (lf < ini) return;   // ainda fora do pátio
  const [ax, az] = a, dx = alvo[0] - ax, dz = alvo[1] - az, D = Math.hypot(dx, dz), ry = Math.atan2(dx, dz);
  const anda = Math.min(Math.max(0, lf - ini) / 30 * VEL.z_walk * 1.25, Math.max(0, D - (o.d ?? 1.05))), x = ax + dx / D * anda, z = az + dz / D * anda;
  if (hit != null && lf >= hit) { if (o.morre !== false) pose(Z[zi], { x, z, ry, dead: lf - hit, deadStyle: o.estilo ?? zi % 3 }); else pose(Z[zi], { x, z, ry, flinch: lf - hit });
    return; }
  zClip(Z[zi], anda > 0 && anda < D - (o.d ?? 1.05) ? (zi % 2 ? 'z_walk2' : 'z_walk') : 'z_idle', f + zi * 7, { x, z, ry }); };

const TOMADAS = [
  // 0 gancho: Pé de Cabra e Katana lado a lado na bancada; o personagem atrás, de frente
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .1, mfz + .2], lerp(4.6, 4.0, easeOut(clamp(lf / len))), .5); },
  // 1 desgaste: Pé de Cabra na mão; zumbi chega e leva dois golpes (o 1º derruba, o 2º no chão)
  (lf, f, len, c) => { naMao('crowbar'); mostra('crowbar', false); const g1 = 30, g2 = 88;
    golpe(ARENA, lf, lf < g2 ? lf - g1 : lf - g2, { ry: RY_Z });
    zumbi(1, f, lf, W(E.bigorna.i + 3.2, E.bigorna.j + 3.6), ARENA, -40, g2 + IMP.s_attackbat, { morre: true });
    if (lf >= g1 + IMP.s_attackbat && lf < g2 + IMP.s_attackbat) pose(Z[1], { x: ARENA[0] + 1.05, z: ARENA[1] + .1, ry: -RY_Z, flinch: lf - g1 - IMP.s_attackbat });
    foco(c, [ARENA[0] + .5, ARENA[1]], 5.6); },
  // 2 peso: as armas na bancada; o personagem atrás
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .3, mfz], 5.4, .52); },
  // 3 a conta: mexe nas armas da bancada
  (lf, f, len, c) => { naMao(); clip('s_lootmid', Math.min(lf, N('s_lootmid')), BANCO, { loop: false }); foco(c, [mfx, mfz], 5.0, .55); },
  // 4 Pé de Cabra: pega da bancada e segura
  (lf, f, len, c) => { const pega = 36; if (lf < pega) { naMao(); clip('s_lootmid', lf + 10, BANCO, { loop: false }); } else { naMao('crowbar'); mostra('crowbar', false); clip('s_idlebat', lf, BANCO); }
    foco(c, BANCO, 5.4); },
  // 5 Machado para Lenha: golpe que pega dois zumbis
  (lf, f, len, c) => { naMao('woodaxe'); mostra('woodaxe', false); const g = 70, h = g + IMP.s_attackbat;
    golpe(ARENA, lf, lf - g, { ry: RY_Z });
    zumbi(2, f, lf, W(E.bigorna.i + 3.4, E.bigorna.j + 3.0), ARENA, -20, h, { d: 1.0 });
    zumbi(3, f, lf, W(E.bigorna.i + 3.6, E.bigorna.j + 5.0), [ARENA[0] - .1, ARENA[1] + .8], -10, h, { d: .95, morre: false });
    foco(c, [ARENA[0] + .6, ARENA[1]], 6.0); },
  // 6 cansa 3× o de Bombeiro: respira pesado com o machado
  (lf, f, len, c) => { naMao('woodaxe'); mostra('woodaxe', false); clip('s_breath2h', lf, ARENA, { ry: CAM }); foco(c, ARENA, 5.2); },
  // 7 Machado de Bombeiro: segura atrás da 2ª mesa (Fita Isolante e Cola estão na bancada ao lado)
  (lf, f, len, c) => { const pega = 30; if (lf < pega) { naMao(); clip('s_lootmid', lf + 10, BANCO2, { loop: false }); } else { naMao('axe'); mostra('axe', false); clip('s_idlebat', lf, BANCO2); }
    foco(c, [BANCO2[0] - .2, BANCO2[1] + .6], 5.6); },
  // 8 Marreta: levanta do chão com esforço, respira; zumbis chegam pelo lado aberto e leva golpe pesado
  (lf, f, len, c) => { const pega = 40, g = Math.min(len - 80, N('s_lootlow') + 6), h = g + IMP.s_attack2h;
    if (lf < N('s_lootlow')) { if (lf < pega) { naMao(); } else { naMao('sledge'); mostra('sledge', false); } clip('s_lootlow', lf, MARR, { ry: 0, loop: false }); }
    else if (lf < g) { naMao('sledge'); mostra('sledge', false); clip('s_breath2h', lf, MARR, { ry: .15 }); }
    else { naMao('sledge'); mostra('sledge', false); golpe(MARR, lf, lf - g, { clip: 's_attack2h', guarda: 's_idle2h', ry: .15 }); }
    zumbi(4, f, lf, W(E.bigorna.i + .7, E.bigorna.j + 4.1), MARR, 0, h, { d: 1.15 });
    zumbi(5, f, lf, W(E.bigorna.i - .5, E.bigorna.j + 4.5), [MARR[0] - .3, MARR[1] + .85], 6, h, { d: 1.0 });
    foco(c, [MARR[0], MARR[1] + .9], 6.0); },
  // 9 Destruir: golpes pesados na parede de pedra; no 2º a parede cai (poeira)
  (lf, f, len, c) => { naMao('sledge'); mostra('sledge', false); const g1 = 15, g2 = 15 + N('s_attack2h') + 4, cai = g2 + IMP.s_attack2h;
    golpe(MURO, lf, lf < g2 ? lf - g1 : lf - g2, { clip: 's_attack2h', guarda: 's_idle2h', ry: -PI / 2 });
    PAREDE.forEach(m => m.visible = lf < cai);
    if (lf >= cai) for (let i = 0; i < 4; i++) puff(MURO[0] - 1.35, .3 + i * .35, MURO[1], lf - cai + i * 2, { n: 6, seed: i, life: 40, size: .12, rise: .3, color: '#b8ae9c', op: .7 });
    if (lf >= g1 + IMP.s_attack2h && lf < g1 + IMP.s_attack2h + 8) c.shake(lf - g1 - IMP.s_attack2h, .08); if (lf >= cai) c.shake(lf - cai, .16);
    foco(c, [MURO[0] - .3, MURO[1]], 5.6); },
  // 10 Katana sobre a bancada
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .05, mfz], lerp(4.2, 3.8, easeOut(clamp(lf / len))), .5); },
  // 11 Facão: pega da bancada (a Pedra de Amolar fica ao lado) e segura com uma mão
  (lf, f, len, c) => { const pega = 32; if (lf < pega) { naMao(); clip('s_lootmid', lf + 10, BANCO, { loop: false }); } else { naMao('machete'); mostra('machete', false); clip('s_idle', lf, BANCO); }
    foco(c, BANCO, 5.0); },
  // 12 duas mãos com a outra ocupada: o Machado para Lenha na guarda
  (lf, f, len, c) => { naMao('woodaxe'); mostra('woodaxe', false); clip('s_idlebat', lf, ARENA); foco(c, ARENA, 5.2); },
  // 13 Força: golpes no ar com o Pé de Cabra
  (lf, f, len, c) => { naMao('crowbar'); mostra('crowbar', false); golpe(ARENA, lf, (lf - 20) % 70, { ry: RY_Z }); foco(c, ARENA, 5.6); },
  // 14 nível: Machado de Bombeiro na guarda
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); clip('s_idlebat', lf, ARENA); foco(c, ARENA, 5.4); },
  // 15 velocidade: golpes cada vez mais seguidos
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); const per = Math.round(lerp(70, 44, clamp(lf / len))); golpe(ARENA, lf, (lf - 15) % per, { ry: RY_Z }); foco(c, ARENA, 5.6); },
  // 16 fecho: as armas na bancada; o personagem atrás, de frente
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .3, mfz - .2], lerp(5.0, 6.0, easeOut(clamp(lf / len))), .55); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { OF.G.visible = true; luz(); bancada(); PAREDE.forEach(m => m.visible = true); fn(lf, f, len, c); }));
