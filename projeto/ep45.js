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
// zumbi chegando de (a) até a distância d do alvo, SEM SALTO (prévia 12/12, Bruno 00:07): para onde a caminhada chegou e leva os golpes ali mesmo.
// golpes = [[quadro, morre]] (o último pode matar); entre um golpe e outro só recua o pouco do próprio tranco
const zumbi = (zi, f, lf, a, alvo, ini, golpes = [], o = {}) => { if (lf < ini) return;   // ainda fora do pátio
  // causa e efeito (prévia 12/12, Bruno 00:32): anda até o alcance, avança e tenta agarrar (Zombie_Lunge do jogo) até levar o golpe;
  // cambaleia (tranco de .12 para trás) e volta a avançar; a posição segue contínua entre os estados (bote, tranco, queda), sem salto
  const [ax, az] = a, dx = alvo[0] - ax, dz = alvo[1] - az, D = Math.hypot(dx, dz), ry = Math.atan2(dx, dz), d = o.d ?? 1.05, ux = dx / D, uz = dz / D;
  const vel = VEL.z_walk * 1.25 / 30, tA = ini + Math.max(0, D - d) / vel;
  const lun = (t, t0) => Math.sin(((t - t0) % 34) / 34 * Math.PI) * .12, rcu = n => .12 * (1 - Math.exp(-Math.min(n, 40) / 5));
  let s = Math.min(Math.max(0, Math.min(lf, golpes.length ? golpes[0][0] : Infinity) - ini) * vel, Math.max(0, D - d)), b0 = tA;
  const em = (p) => { pose(Z[zi], { x: ax + ux * s, z: az + uz * s, ry, ...p }); PZ.apoiar(Z[zi], 0); };
  for (let i = 0; i < golpes.length; i++) { const [t, morre] = golpes[i], nx = golpes[i + 1]?.[0]; if (lf < t) break;
    if (t >= b0) s += lun(t, b0);
    if (morre) return em({ dead: lf - t, deadStyle: o.estilo ?? zi % 3 });
    if (nx != null && nx < t + 44) { if (lf < nx) return em({ flinch: lf - t, flinchDist: .12 }); s -= rcu(nx - t); b0 = Infinity; continue; }
    if (lf < t + 44) return em({ flinch: lf - t, flinchDist: .12 });
    s -= rcu(44); b0 = t + 44; }
  if (lf >= b0) return em({ attack: ((lf - b0) % 34) / 34 });
  zClip(Z[zi], zi % 2 ? 'z_walk2' : 'z_walk', f + zi * 7, { x: ax + ux * s, z: az + uz * s, ry }); };
// ponto de partida (na direção de 'rumo', visto do alvo) para chegar ao alcance d no quadro t saindo no quadro 0: entra andando de fora do quadro
const desde = (rumo, alvo, t, d = 1.05) => { const dx = rumo[0] - alvo[0], dz = rumo[1] - alvo[1], D = Math.hypot(dx, dz), L = d + t / 30 * VEL.z_walk * 1.25; return [alvo[0] + dx / D * L, alvo[1] + dz / D * L]; };
// ponto de chegada do zumbi (para o personagem bater nele)
const chega = (a, alvo, d = 1.05) => { const dx = alvo[0] - a[0], dz = alvo[1] - a[1], D = Math.hypot(dx, dz); return [a[0] + dx / D * (D - d), a[1] + dz / D * (D - d)]; };
const para = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]);
const B = IMP.s_attackbat, H2 = IMP.s_attack2h;
const Z1 = W(E.bigorna.i + 2.2, E.bigorna.j + 4.4), Z2 = W(E.bigorna.i + 2.6, E.bigorna.j + 5.4);   // de onde chegam (sudeste, lado aberto)

const TOMADAS = [
  // 0 gancho: Pé de Cabra e Katana lado a lado na bancada; o personagem atrás, de frente
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .1, mfz + .2], lerp(4.6, 4.0, easeOut(clamp(lf / len))), .5); },
  // 1 desgaste: Pé de Cabra; o zumbi chega andando e leva dois golpes no mesmo lugar (o 2º derruba)
  (lf, f, len, c) => { naMao('crowbar'); mostra('crowbar', false); const g1 = 70, g2 = 128, alvo = chega(Z1, ARENA);
    golpe(ARENA, lf, lf < g2 ? lf - g1 : lf - g2, { ry: para(ARENA, alvo) });
    zumbi(1, f, lf, Z1, ARENA, -20, [[g1 + B, false], [g2 + B, true]]);
    foco(c, [ARENA[0] + .5, ARENA[1] + .4], 5.6); },
  // 2 Manutenção: conserta/trabalha na bancada (o contador do Pé de Cabra sobe no HUD)
  (lf, f, len, c) => { naMao(); clip('s_making', lf, BANCO); foco(c, [mfx, mfz], 5.2, .7); },
  // 3 peso: as armas na bancada; o personagem atrás
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .3, mfz], 5.4, .64); },
  // 4 Pé de Cabra: pega da bancada e segura
  (lf, f, len, c) => { const pega = 36; if (lf < pega) { naMao(); clip('s_lootmid', lf + 10, BANCO, { loop: false }); } else { naMao('crowbar'); mostra('crowbar', false); clip('s_idlebat', lf, BANCO); }
    foco(c, BANCO, 5.4, .72); },
  // 5 Ataque Múltiplo: os dois chegam andando; o golpe sai quando o 2º entra no alcance e pega os dois (1º cai; o 2º leva metade, cambaleia,
  // volta a avançar e é finalizado no 2º golpe)
  (lf, f, len, c) => { naMao('crowbar'); mostra('crowbar', false); const a1 = chega(Z1, ARENA), ry = para(ARENA, a1), A3 = [ARENA[0] - .15, ARENA[1] + .75];
    const hit = 250, g = hit - B, g2 = hit + 60, P2 = desde(Z1, ARENA, hit - 2), P3 = desde(Z2, A3, hit - 12, .95);
    golpe(ARENA, lf, lf < g2 - 4 ? lf - g : lf - g2, { ry });
    zumbi(2, f, lf, P2, ARENA, 0, [[hit, true]]);
    zumbi(3, f, lf, P3, A3, 0, [[hit + 2, false], [g2 + B, true]], { d: .95 });
    foco(c, [ARENA[0] + .6, ARENA[1] + .5], 6.0, .7); },
  // 6 Machado para Lenha: pega da tora e golpeia um zumbi
  (lf, f, len, c) => { naMao('woodaxe'); mostra('woodaxe', false); const g = 90, a1 = chega(Z1, ARENA);
    golpe(ARENA, lf, lf - g, { ry: para(ARENA, a1) }); zumbi(4, f, lf, Z1, ARENA, 0, [[g + B, true]]);
    foco(c, [ARENA[0] + .5, ARENA[1] + .4], 5.8); },
  // 7 cansa 3× o de Bombeiro: respira pesado com o machado
  (lf, f, len, c) => { naMao('woodaxe'); mostra('woodaxe', false); clip('s_breath2h', lf, ARENA, { ry: CAM }); foco(c, ARENA, 5.2); },
  // 8 Machado de Bombeiro: pega na 2ª mesa (Fita Isolante e Cola estão na bancada ao lado)
  (lf, f, len, c) => { const pega = 30; if (lf < pega) { naMao(); clip('s_lootmid', lf + 10, BANCO2, { loop: false }); } else { naMao('axe'); mostra('axe', false); clip('s_idlebat', lf, BANCO2); }
    foco(c, [BANCO2[0] - .2, BANCO2[1] + .6], 5.6, .7); },
  // 9 cabo e cabeça: segura o Machado de Bombeiro (a dica do item e a troca do cabo no HUD)
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); clip('s_idlebat', lf, BANCO2); foco(c, BANCO2, 5.0, .74); },
  // 10 sem fio: golpes no zumbi com o Machado de Bombeiro
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); const g1 = 60, g2 = 170, a1 = chega(Z1, ARENA);
    golpe(ARENA, lf, lf < g2 ? lf - g1 : lf - g2, { ry: para(ARENA, a1) });
    zumbi(5, f, lf, Z1, ARENA, -30, [[g1 + B, false], [g2 + B, false]]); foco(c, [ARENA[0] + .5, ARENA[1] + .4], 5.6, .68); },
  // 11 afiar: trabalha na bancada com a Pedra de Amolar
  (lf, f, len, c) => { naMao(); clip('s_making', lf, BANCO); foco(c, [mfx + .35, mfz - .2], 5.0, .7); },
  // 12 Marreta: levanta do chão com esforço, respira; zumbis chegam pelo lado aberto e leva golpe pesado
  (lf, f, len, c) => { const pega = 40, g = Math.min(len - 80, N('s_lootlow') + 6), h = g + H2;
    if (lf < N('s_lootlow')) { if (lf < pega) { naMao(); } else { naMao('sledge'); mostra('sledge', false); } clip('s_lootlow', lf, MARR, { ry: 0, loop: false }); }
    else if (lf < g) { naMao('sledge'); mostra('sledge', false); clip('s_breath2h', lf, MARR, { ry: .15 }); }
    else { naMao('sledge'); mostra('sledge', false); golpe(MARR, lf, lf - g, { clip: 's_attack2h', guarda: 's_idle2h', ry: .15 }); }
    zumbi(4, f, lf, W(E.bigorna.i + .7, E.bigorna.j + 4.1), MARR, 0, [[h, true]], { d: 1.15 });
    zumbi(5, f, lf, W(E.bigorna.i - .5, E.bigorna.j + 4.5), [MARR[0] - .3, MARR[1] + .85], 6, [[h + 2, true]], { d: 1.0 });
    foco(c, [MARR[0], MARR[1] + .9], 6.0, .68); },
  // 13 Destruir: golpes pesados na parede de pedra; no 2º a parede cai (poeira)
  (lf, f, len, c) => { naMao('sledge'); mostra('sledge', false); const g1 = 15, g2 = 15 + N('s_attack2h') + 4, cai = g2 + H2;
    golpe(MURO, lf, lf < g2 ? lf - g1 : lf - g2, { clip: 's_attack2h', guarda: 's_idle2h', ry: -PI / 2 });
    PAREDE.forEach(m => m.visible = lf < cai);
    if (lf >= cai) for (let i = 0; i < 4; i++) puff(MURO[0] - 1.35, .3 + i * .35, MURO[1], lf - cai + i * 2, { n: 6, seed: i, life: 40, size: .12, rise: .3, color: '#b8ae9c', op: .7 });
    if (lf >= g1 + H2 && lf < g1 + H2 + 8) c.shake(lf - g1 - H2, .08); if (lf >= cai) c.shake(lf - cai, .16);
    foco(c, [MURO[0] - .3, MURO[1]], 5.6); },
  // 14 Katana sobre a bancada
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .05, mfz], lerp(4.2, 3.8, easeOut(clamp(lf / len))), .5); },
  // 15 Facão pelo cabo na direita, lanterna na esquerda (a Pedra de Amolar fica na bancada)
  (lf, f, len, c) => { const pega = 32; if (lf < pega) { naMao(); clip('s_lootmid', lf + 10, BANCO, { loop: false }); } else { naMao('machete', 'lanterna'); mostra('machete', false); clip('s_idle', lf, BANCO); }
    foco(c, BANCO, 4.6, .74); },
  // 16 duas mãos com a outra ocupada: Machado para Lenha e saco de lixo na outra mão
  (lf, f, len, c) => { naMao('woodaxe', 'saco'); mostra('woodaxe', false); clip('s_idle', lf, ARENA); foco(c, ARENA, 5.6, .7); },
  // 17 Força: golpes no ar com o Pé de Cabra, um em cada fala (Força 0 e Força 10)
  (lf, f, len, c) => { naMao('crowbar'); mostra('crowbar', false); const gs = [102, 201], k = gs.filter(t => lf >= t).pop(); golpe(ARENA, lf, k == null ? -1 : lf - k, { ry: RY_Z }); foco(c, ARENA, 5.6, .68); },
  // 18 nível na arma: Machado de Bombeiro, um golpe no zumbi por nível (0 / 7 / 10); o 3º derruba
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); const gs = [212, 284, 344].map(t => t - B);   // impacto na fala de cada número (0,6 · 2,4 · 3,1)
    const a1 = chega(Z1, ARENA), k = gs.filter(t => lf >= t).pop();
    golpe(ARENA, lf, k == null ? -1 : lf - k, { ry: para(ARENA, a1) });
    zumbi(6, f, lf, Z1, ARENA, -60, [[gs[0] + B, false], [gs[1] + B, false], [gs[2] + B, true]]); foco(c, [ARENA[0] + .5, ARENA[1] + .4], 5.6, .74); },
  // 19 tabela: Machado de Bombeiro na guarda
  (lf, f, len, c) => { naMao('axe'); mostra('axe', false); clip('s_idlebat', lf, ARENA); foco(c, ARENA, 5.4); },
  // 20 fecho: as armas na bancada; o personagem atrás, de frente
  (lf, f, len, c) => { naMao(); clip('s_idle', lf, BANCO); foco(c, [mfx + .3, mfz - .2], lerp(5.0, 6.0, easeOut(clamp(lf / len))), .68); }
];
run(TOMADAS.map(fn => (lf, f, len, c) => { OF.G.visible = true; luz(); bancada(); PAREDE.forEach(m => m.visible = true); fn(lf, f, len, c); }));
