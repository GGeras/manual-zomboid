// EP 52 — Armadilha: distância e bicho vivo — cenas 3D v1 (16/12/2026). Roteiro: roteiros/ep52-armadilha-vivo.md (v4).
// Lugar: floresta do Sandbox (assets/sandbox/floresta.cena.json), montada por montarSandbox; de manhã, sol baixo vindo do leste.
// Três pontos: clareira do acampamento (a "casa", armadilha de caixa), trilha para leste (a distância) e mata fechada (bichos vivos).
// Armadilhas, cenoura, bichos e clipes são itens do catálogo (malhas e clipes do jogo): objeto.trapbox/trapcage/trapsnare/trapstick/trapmouse,
// objeto.carrots_ground, objeto.deadsquirrel, animal.rabbit/raccoon/mouse com animacao.rabbit_idle/eat/dead. Personagem: PZ.SOBREVIVENTE, sem mochila.
import { THREE, PZ, pose, S, light, scene, prop, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota, VEL, neblina } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais, luzSandbox } from './animacoes.js';
import { montarSandbox } from './cena.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;

// ---------- lugar: o mapa da floresta com as armadilhas deste episódio ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/floresta.cena.json');
delete CENA.clima;
CENA.objetos = CENA.objetos.filter(o => !/^(animal|personagem|zumbi)\./.test(o.item) && o.uid !== 'l23');   // sem os bichos soltos e sem o coelho morto do acampamento
// o que tapa o assunto do lado da câmera sai nestes três pontos (só vegetação; o fundo da mata fica)
const limpa = (cx, cz) => { CENA.objetos = CENA.objetos.filter(o => !(/^vegetacao\./.test(o.item) && o.x > cx - 1.2 && o.x < cx + 5.5 && o.z > cz - 1.2 && o.z < cz + 5.5)); };
[[22.9, 29.4], [18.2, 30.6], [14.8, 28.2]].forEach(([x, z]) => limpa(x, z));
const obj = (uid, item, x, z, giro = 0, extra = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, giro, 0], ...extra });
// clareira do acampamento (a "casa"): caixa com isca, e as outras armadilhas junto, na beira da trilha
obj('e1', 'objeto.trapbox', 21, 26.5, 20); obj('e1c', 'objeto.carrots_ground', 21.1, 26.4, 0);
obj('e2', 'objeto.trapcage', 22.6, 27.6, 340); obj('e3', 'objeto.trapsnare', 23.9, 26.6, 10);
obj('e4', 'objeto.trapstick', 19.2, 28.2, 30); obj('e5', 'objeto.trapmouse', 20.4, 28.5, 80);
// mata fechada: bichos vivos junto das armadilhas
obj('m1', 'objeto.trapbox', 22.9, 29.0, 200); obj('m2', 'objeto.trapcage', 24.6, 30.2, 150); obj('m3', 'objeto.trapsnare', 21.4, 30.6, 100);
obj('b1', 'animal.rabbit', 23.0, 29.7, 140, { anim: 'animacao.rabbit_idle' }); obj('b2', 'animal.raccoon', 23.9, 29.0, 200, { anim: 'animacao.raccoon_idle' });
obj('b3', 'animal.mouse', 22.2, 29.1, 120, { anim: 'animacao.mouse_idle' }); obj('b4', 'objeto.deadsquirrel', 23.6, 30.9, 30);
// bicho morto na gaiola (fala 8) e coelhos vivos na clareira (fala 9)
obj('d1', 'animal.rabbit', 18.2, 30.6, 90, { anim: 'animacao.rabbit_dead' }); obj('d2', 'objeto.trapcage', 18.2, 30.6, 90);
obj('c1', 'animal.rabbit', 14.6, 28.0, 60, { anim: 'animacao.rabbit_eat' }); obj('c2', 'animal.rabbit-cottontail', 15.6, 28.9, 100, { anim: 'animacao.rabbit_idle2' });
obj('c3', 'animal.rabbit', 14.9, 27.1, 20, { anim: 'animacao.rabbit_idle' });
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);   // ladrilho → mundo (igual ao cena.js)
const ITEM = Object.fromEntries(CENA.objetos.map(o => [o.uid, o.item.split('.')[1]]));
const UID = Object.fromEntries(MAPA.C.G.children.filter(o => o.userData.uid).map(o => [o.userData.uid, o]));

luzSandbox(MAPA.C.G, { ceu: 1, recebe: me => me.isInstancedMesh || /^(floors|walls|blends_natural|e_|d_|f_)/.test((() => { for (let q = me, n = 0; q && n < 4; q = q.parent, n++) if (q.userData?.tile) return q.userData.tile; return ''; })()) });
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;
const BOLA = m => m.isMesh && m.geometry?.type === 'CircleGeometry' && m.material?.isMeshBasicMaterial && m.material.color?.getHex() === 0;
const sombras = g => g.traverse(m => { if (BOLA(m)) { m.visible = false; return; } if (m.isMesh && !m.material?.isMeshBasicMaterial && !m.isPoints) { m.castShadow = true; m.receiveShadow = true; } });
sombras(MAPA.C.G); sombras(S.g);

// escala real: o catálogo monta malha de item em 1,94×; cada objeto fica com o MAIOR LADO em metros reais
const TAM = { trapbox: .75, trapcage: .8, trapsnare: .6, trapstick: .65, trapmouse: .3, carrots_ground: .22, deadsquirrel: .3 };
{ const v = new THREE.Vector3(), cx = new THREE.Box3();
  MAPA.C.G.children.forEach(o => { const t = TAM[ITEM[o.userData.uid]]; if (!t || o.userData.esc52) return; o.userData.esc52 = 1;
    const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); cx.setFromObject(o).getSize(v); o.rotation.copy(r);
    const m = Math.max(v.x, v.y, v.z); if (m > .001) o.scale.multiplyScalar(t / m); }); }
// apoio no chão: base de cada malha na altura do piso (min.y = 0)
{ const cx = new THREE.Box3(); Object.keys(TAM).forEach(() => 0);
  MAPA.C.G.children.forEach(o => { if (!TAM[ITEM[o.userData.uid]]) return; o.updateMatrixWorld(true); cx.setFromObject(o); o.position.y -= cx.min.y; }); }

// ---------- personagem ----------
const ele = (p, ry, clip, f, o = {}) => { S.g.visible = true; pose(S, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(S, 0); S.bat.visible = false; S.hammer.visible = false; };
const mix = (de, f, k) => (k < 1 ? [de, f, true, 1 - sm(k), 0] : undefined);   // ponte de ~8 quadros entre dois clipes (§3a)
const sem = () => { pose(S, { vis: false }); };
const andar = (pts, lf, vel = 's_walk', ate = null) => { const q = rota(pts, lf / 30, VEL[vel]); ele({ x: q.x, z: q.z }, q.ry, q.fim ? 's_idle' : vel, lf); return q; };
const para = (p, q) => face(p.x, p.z, q.x, q.z);
const CAMV = Math.PI / 4;              // de frente para a câmera

// lugares (ladrilho do mapa)
const TRAP = W(21, 26.5);                         // a armadilha de caixa na clareira
const AGACHA = W(20.1, 26.0);                     // agachado junto da caixa, ao alcance da mão
const OUTRO = W(21.9, 27.4);                      // o outro lado da caixa (fala 10)
const PARADO = W(19.4, 25.3);                     // em pé na clareira, olhando a caixa
const TRILHA = [W(20.4, 26.3), W(24.5, 25.4), W(30.5, 26.8), W(36, 29)];   // trilha para leste
const MATA = W(25.4, 31.0);                       // mata fechada: bichos e armadilhas
const GAIOLA = W(18.2, 30.6), AGAIOLA = W(17.2, 29.9);   // gaiola com o coelho morto; ele agachado ao lado
const CLAREIRA = W(14.8, 28.2), ACOELHOS = W(17.0, 29.6);
const DUAS = W(21.5, 28.1), ADUAS = W(21.4, 27.0);   // gravetos e ratoeira lado a lado (take 3)
const CAM = (c, p, h, dx = 0, dz = 0, sy = .47) => camOn(c, p.x + dx, p.z + dz, h, sy);
const mid = (a, b, k) => ({ x: lerp(a.x, b.x, sm(k)), z: lerp(a.z, b.z, sm(k)) });
const ZOOM = (c, de, hDe, ate, hAte, lf, n = 24, d0 = 0) => { const k = clamp((lf - d0) / n); CAM(c, mid(de, ate, k), lerp(hDe, hAte, sm(k))); };

// ---------- luz: manhã, sol baixo do leste entre as árvores; a armadilha na mancha de sol ----------
const SOL = new THREE.Vector3(1, .34, -.5).normalize().multiplyScalar(40);
const manha = (f, sombra = 0) => { light('day'); hemi.color.set('#b9c8d8'); hemi.groundColor.set('#2a3226'); hemi.intensity = lerp(1.6, 1.9, sombra);
  sun.color.set('#ffbe84'); sun.intensity = lerp(3.3, .9, sombra); sun.position.copy(sun.target.position).add(SOL); neblina(f, .12, { at: [TRAP.x, 1, TRAP.z], raio: 420 }); };

const fr = (i, frag) => { const t = (window.TXT || [])[i] || '', E = window.EP, d = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i], v = Math.max(.5, 1 - (E.pausas[i] || 0) / d); return t ? Math.max(0, t.indexOf(frag)) / t.length * v : 0; };
const seta = setaObjeto(), setaR = setaObjeto('#e0263f');
// faixa no chão da trilha: mostra a distância que ele percorre (vermelha até completar, verde em 80)
const FAIXA = prop(new THREE.Mesh(new THREE.PlaneGeometry(1, .16), new THREE.MeshBasicMaterial({ color: '#e0263f', transparent: true, opacity: .85, depthWrite: false })));
FAIXA.rotation.x = -Math.PI / 2; scene.add(FAIXA); FAIXA.visible = false; FAIXA.renderOrder = 2;
const faixa = (a, b, cor) => { const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz); FAIXA.visible = L > .05; FAIXA.position.set((a.x + b.x) / 2, .04, (a.z + b.z) / 2);
  FAIXA.rotation.set(-Math.PI / 2, 0, -Math.atan2(dz, dx)); FAIXA.scale.set(Math.max(.01, L), 1, 1); FAIXA.material.color.set(cor); };
// visibilidade por take: o que não é do ponto some (corte entre takes, nunca dentro dele)
const GRUPOS = { casa: ['e1', 'e1c', 'e2', 'e3', 'e4', 'e5'], mata: ['m1', 'm2', 'm3', 'b1', 'b2', 'b3', 'b4'], morto: ['d1', 'd2'], clareira: ['c1', 'c2', 'c3'] };
const mundo = f => { MAPA.atualizar(f); if (S.shadow) S.shadow.visible = false; FAIXA.visible = false; seta(null, 0); setaR(null, 0); };
const so = (...gs) => { const ok = new Set(gs.flatMap(g => GRUPOS[g] || [g])); Object.values(GRUPOS).flat().forEach(u => { if (UID[u]) UID[u].visible = ok.has(u); }); };

const TOMADAS = [
  // 0 gancho — a clareira ao sol da manhã: ele parado olhando a caixa com isca; sem ação: a espera inútil é o assunto
  (lf, f, len, c) => { manha(f); so('e1', 'e1c'); ele(PARADO, para(PARADO, TRAP), 's_idle', f);
    ZOOM(c, W(22.5, 24), 10, W(20.3, 26.0), 7, lf, len * .9); },
  // 1 funciona assim — agacha e põe a isca (s_lootlow); perto das mãos; a cenoura já está na caixa (passagem em pé → agachado)
  (lf, f, len, c) => { manha(f); so('e1', 'e1c'); ele(AGACHA, para(AGACHA, TRAP), 's_lootlow', f * .8, { mix: mix('s_idle', f, lf / 10) });
    ZOOM(c, W(20.8, 26.0), 7.5, W(20.5, 26.2), 6.3, lf, len); },
  // 2 80 quadrados — levanta e anda pela trilha; a câmera sobe e mostra a distância; as três armadilhas ficam na clareira
  (lf, f, len, c) => { manha(f); so('e1', 'e1c', 'e2', 'e3'); const dist = rota(TRILHA.map(p => [p.x, p.z]), lf / 30, VEL.s_walk);
    ele({ x: dist.x, z: dist.z }, dist.ry, dist.fim ? 's_idle' : 's_walk', lf, { mix: mix('s_lootlow', lf * .8, lf / 10) });
    const k = clamp(lf / (len * .78)); faixa(TRAP, { x: dist.x, z: dist.z }, k >= 1 ? '#3fae5a' : '#e0263f');
    ZOOM(c, W(21.0, 26.0), 8, W(28, 26.6), 17, lf, len); },
  // 3 gravetos e ratoeira — corte para junto das duas (muda o assunto); ele para entre elas e olha; sem ação: compara as armadilhas
  (lf, f, len, c) => { manha(f); so('e4', 'e5'); ele(ADUAS, para(ADUAS, DUAS), 's_idle', f); ZOOM(c, W(21.4, 27.6), 7.5, W(21.4, 27.7), 6.5, lf, len); },
  // 4 perto demais — anda de volta para a caixa (s_walkslow), de costas para a câmera; sombra da mata
  (lf, f, len, c) => { manha(f, .8); so('e1', 'e1c'); const q = rota([[W(27.5, 25.8).x, W(27.5, 25.8).z], [PARADO.x + 1.3, PARADO.z + .6]], lf / 30, VEL.s_walkslow);
    ele({ x: q.x, z: q.z }, q.ry, q.fim ? 's_idle' : 's_walkslow', lf); CAM(c, { x: q.x - .8, z: q.z - .3 }, 8); },
  // 5 a isca corre risco — corte (passa o tempo): ele agachado olhando a armadilha SEM isca (a cenoura sumiu)
  (lf, f, len, c) => { manha(f); so('e1'); ele(AGACHA, para(AGACHA, TRAP), 's_lootlow', f * .8); ZOOM(c, W(20.9, 26.0), 7.5, W(20.6, 26.2), 6.3, lf, len); },
  // 6 62% — ele levanta e fica olhando a armadilha vazia; a câmera abre devagar
  (lf, f, len, c) => { manha(f); so('e1'); ele(AGACHA, para(AGACHA, TRAP), 's_idle', f, { mix: mix('s_lootlow', f * .8, lf / 12) }); ZOOM(c, W(20.7, 26.1), 6.5, W(21.4, 25.6), 9, lf, len); },
  // 7 pode vir vivo — mata fechada: coelho, guaxinim e rato vivos junto das armadilhas, o esquilo morto; câmera baixa na altura dos bichos
  (lf, f, len, c) => { manha(f, .4); so('mata'); sem(); ZOOM(c, W(23.6, 29.8), 5.6, W(23.0, 29.5), 4.4, lf, len); },
  // 8 fome e sede — corte em "demorou": ele agachado junto da gaiola com o coelho morto; a câmera chega
  (lf, f, len, c) => { manha(f, .8); so('morto'); ele(AGAIOLA, para(AGAIOLA, GAIOLA), 's_lootlow', f * .8); ZOOM(c, W(18.5, 30.3), 7, W(17.7, 30.2), 5.4, lf, len); },
  // 9 filhotes — coelhos vivos comendo na clareira; ele observa (sem ação: os coelhos são o assunto)
  (lf, f, len, c) => { manha(f); so('clareira'); ele(ACOELHOS, para(ACOELHOS, CLAREIRA), 's_idle', f); ZOOM(c, W(16.2, 28.6), 6.5, W(15.3, 28.3), 5.0, lf, len); },
  // 10 isca nova — corte: agacha do outro lado e repõe a cenoura (a cenoura volta pelo corte)
  (lf, f, len, c) => { manha(f); so('e1', 'e1c'); ele(OUTRO, para(OUTRO, TRAP), 's_lootlow', f * .8); ZOOM(c, W(21.9, 27.6), 7.5, W(21.5, 27.0), 6.3, lf, len); },
  // 11 resumindo — sai andando pela trilha; de cima, acompanha
  (lf, f, len, c) => { manha(f); so('e1', 'e1c', 'e2', 'e3'); const q = rota(TRILHA.map(p => [p.x, p.z]), lf / 30, VEL.s_walk);
    ele({ x: q.x, z: q.z }, q.ry, q.fim ? 's_idle' : 's_walk', lf); CAM(c, { x: q.x - .6, z: q.z - .6 }, 11); },
  // 12 chamada — de frente, joinha
  (lf, f, len, c) => { manha(f); so('e1', 'e1c'); const wj = sm(clamp((lf - 4) / 6)), P = W(21.6, 24.8);
    ele(P, CAMV, 's_idle', f, { mix: lf > 4 ? ['s_thumbsup', clamp((lf - 10) * .8, 0, PZ.clipLen('s_thumbsup') - 1), false, wj, 0] : undefined });
    ZOOM(c, W(23, 22), 9, W(21.6, 24.9), 6, lf, len); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { mundo(f); fn(lf, f, len, c); pesAcimaModais(); }));
