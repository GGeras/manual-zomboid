// EP 52 — Armadilha: distância e bicho vivo — cenas 3D v2 (16/12/2026: ajustes dos EP50/51 — palavra medida no áudio, reações de frente, seta, câmera que acompanha). Roteiro: roteiros/ep52-armadilha-vivo.md (v4).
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
[[22.9, 29.4], [18.2, 30.6], [14.8, 28.2], [22.2, 25.6]].forEach(([x, z]) => limpa(x, z));
const obj = (uid, item, x, z, giro = 0, extra = {}) => CENA.objetos.push({ uid, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, giro: [0, giro, 0], ...extra });
// clareira do acampamento (a "casa"): caixa com isca, e as outras armadilhas junto, na beira da trilha
obj('e1', 'objeto.trapbox', 21, 26.5, 20); obj('e1c', 'objeto.carrots_ground', 21.1, 26.4, 0);
obj('e2', 'objeto.trapcage', 22.6, 27.6, 340); obj('e3', 'objeto.trapsnare', 23.9, 26.6, 10);
obj('e4', 'objeto.trapstick', 19.2, 28.2, 30); obj('e5', 'objeto.trapmouse', 20.4, 28.5, 80);
// v3: coelhos das três raças do jogo junto das armadilhas
obj('r0', 'animal.rabbit', 21.8, 25.9, 300, { anim: 'animacao.rabbit_idle' }); obj('r1', 'animal.rabbit-cottontail', 23.3, 26.9, 300, { anim: 'animacao.rabbit_eat' });
obj('r2', 'animal.rabbit-swamp', 24.6, 25.9, 300, { anim: 'animacao.rabbit_idle' });
// quem cai na de gravetos (pássaro) e na ratoeira (rato e camundongo)
obj('p1', 'objeto.deadbird', 19.6, 28.6, 60); obj('p2', 'animal.rat', 20.9, 28.9, 250, { anim: 'animacao.rat_idle' }); obj('p3', 'animal.mouse-white', 20.2, 29.1, 40, { anim: 'animacao.mouse_idle' });
// mata fechada: bichos vivos junto das armadilhas
obj('m1', 'objeto.trapbox', 22.9, 29.0, 200); obj('m2', 'objeto.trapcage', 24.6, 30.2, 150); obj('m3', 'objeto.trapsnare', 21.4, 30.6, 100);
obj('b1', 'animal.rabbit', 23.0, 29.7, 140, { anim: 'animacao.rabbit_idle' }); obj('b2', 'animal.raccoon', 23.9, 29.0, 200, { anim: 'animacao.raccoon_idle' });
obj('b3', 'animal.rat-white', 22.3, 29.9, 120, { anim: 'animacao.rat_idle' }); obj('b4', 'objeto.deadsquirrel', 22.9, 30.5, 30);
obj('b5', 'objeto.deadbird', 23.6, 30.2, 100); obj('b6', 'animal.rabbit-cottontail', 23.7, 29.7, 180, { anim: 'animacao.rabbit_eat' }); obj('b7', 'animal.rabbit-swamp', 22.3, 29.0, 90, { anim: 'animacao.rabbit_eat' });
// bicho morto na gaiola (fala 8) e coelhos vivos na clareira (fala 9)
obj('d1', 'animal.rabbit', 18.2, 30.6, 90, { anim: 'animacao.rabbit_dead' }); obj('d2', 'objeto.trapcage', 18.2, 30.6, 90);
obj('c1', 'animal.rabbit', 14.6, 28.0, 60, { anim: 'animacao.rabbit_eat' }); obj('c2', 'animal.rabbit-cottontail', 15.6, 28.9, 100, { anim: 'animacao.rabbit_idle' });
obj('c3', 'animal.rabbit-swamp', 14.9, 27.1, 20, { anim: 'animacao.rabbit_idle' });
// filhotes (rabkitten) em volta da coelha: aparecem no corte de "de três a sete"
[['kitten', 14.27, 28.26, 280], ['kitten-cottontail', 14.88, 27.58, 100], ['kitten-swamp', 13.93, 27.82, 300], ['kitten', 14.39, 27.29, 80], ['kitten-cottontail', 13.93, 27.33, 110]].forEach(([k, x, z, g], n) => obj('k' + n, 'animal.' + k, x, z, g, { anim: 'animacao.kitten_' + (n % 2 ? 'eat' : 'idle') }));
window.__TILES.push(PZ.addClips('s_lootlow', 's_thumbsup', 's_emoteno', 's_emoteyes', 's_emoteshrug', 's_emoteclap', 's_emotewipebrow', 's_emotethumbsdown', 's_emotestop', 's_emotewavehi', 's_emoteundecided'));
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
const TAM = { trapbox: .75, trapcage: .8, trapsnare: .6, trapstick: .65, trapmouse: .3, carrots_ground: .22, deadsquirrel: .3, deadbird: .25 };
{ const v = new THREE.Vector3(), cx = new THREE.Box3();
  MAPA.C.G.children.forEach(o => { const t = TAM[ITEM[o.userData.uid]]; if (!t || o.userData.esc52) return; o.userData.esc52 = 1;
    const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); cx.setFromObject(o).getSize(v); o.rotation.copy(r);
    const m = Math.max(v.x, v.y, v.z); if (m > .001) o.scale.multiplyScalar(t / m); }); }
// apoio no chão: base de cada malha na altura do piso (min.y = 0)
{ const cx = new THREE.Box3(); Object.keys(TAM).forEach(() => 0);
  MAPA.C.G.children.forEach(o => { if (!TAM[ITEM[o.userData.uid]]) return; o.updateMatrixWorld(true); cx.setFromObject(o); o.position.y -= cx.min.y; }); }

// bichos: o clipe de repouso do jogo deixa a malha (rato: 1/3 do corpo) abaixo do piso; a cada quadro o ponto mais baixo encosta no chão
const BICHOS = CENA.objetos.filter(o => /^animal\./.test(o.item)).map(o => UID[o.uid]).filter(Boolean), PONTO = new THREE.Vector3();
const apoiaBichos = () => BICHOS.forEach(g => { g.updateMatrixWorld(true); let y = Infinity;
  g.traverse(m => { if (!m.isMesh) return; const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i++) { PONTO.fromBufferAttribute(P, i); if (m.isSkinnedMesh) m.applyBoneTransform(i, PONTO); y = Math.min(y, PONTO.applyMatrix4(m.matrixWorld).y); } });
  if (y < Infinity) g.position.y -= y; });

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
const OUTRO = W(21.9, 25.9);                      // o outro lado da caixa (fala 10)
const PARADO = W(19.4, 25.3);                     // em pé na clareira, olhando a caixa
const TRILHA = [W(20.4, 26.3), W(24.5, 25.4), W(30.5, 26.8), W(36, 29)];   // trilha para leste
const MATA = W(25.4, 31.0);                       // mata fechada: bichos e armadilhas
const GAIOLA = W(18.2, 30.6), AGAIOLA = W(17.4, 31.3);   // gaiola com o coelho morto; ele agachado ao lado
const CLAREIRA = W(14.8, 28.2), ACOELHOS = W(14.0, 29.4);
const DUAS = W(21.5, 28.1), ADUAS = W(19.8, 27.4);   // gravetos e ratoeira lado a lado (take 3)
const AMATA = W(21.8, 30.5), FIM = W(21.6, 24.8);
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
const GRUPOS = { casa: ['e1', 'e1c', 'e2', 'e3', 'e4', 'e5'], mata: ['m1', 'm2', 'm3', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], morto: ['d1', 'd2'], clareira: ['c1', 'c2', 'c3'], bichos: ['r0', 'r1', 'r2', 'p1', 'p2', 'p3'], filhotes: ['k0', 'k1', 'k2', 'k3', 'k4'] };
const mundo = f => { MAPA.atualizar(f); apoiaBichos(); if (S.shadow) S.shadow.visible = false; FAIXA.visible = false; seta(null, 0); setaR(null, 0); };
// close no bicho: árvores e moitas que ficam entre a câmera e o alvo somem só naquele plano (troca no corte)
const VEG = CENA.objetos.filter(o => /^vegetacao\./.test(o.item));
const abre = a => VEG.forEach(o => { const m = UID[o.uid]; if (!m) return; const dx = o.x + .5 + X0 - a?.x, dz = o.z + .5 + Z0 - a?.z;
  m.visible = !(a && dx + dz > -1 && dx + dz < 18 && Math.abs(dx - dz) < 6); });
const so = (...gs) => { const ok = new Set(gs.flatMap(g => GRUPOS[g] || [g])); Object.values(GRUPOS).flat().forEach(u => { if (UID[u]) UID[u].visible = ok.has(u); }); };

// ---------- v2: palavra → quadro, reações de frente, seta e câmera (padrão dos EP50/51) ----------
// quadro (dentro do take) em que a palavra é dita: E.PAL, medido no áudio; sem ele, proporcional
const na = (k, frag, len) => { const E = window.EP, t = window.TXT[k], i = t.indexOf(frag);
  if (i < 0) throw new Error('fala ' + k + ' sem "' + frag + '"'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length;
  return E.PAL[k] ? E.PAL[k][w] * 30 : len * i / t.length * .85; };
const giro = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(k);
// atua: base parada + [[quadro, clipe, laço, duração]]; cada gesto entra por mistura (7 quadros) e sai para o parado (9)
const atua = (lf, f, len, pos, ry, gestos = []) => { let m;
  gestos.forEach(([t0, nome, loop = false, dur], i) => { const n = PZ.clipLen(nome), prox = gestos[i + 1] ? gestos[i + 1][0] + 4 : len + 9;
    const fim = Math.min(t0 + (dur || (loop ? len + 9 : n / .8)), prox); if (lf < t0 || lf >= fim) return;
    const t = (lf - t0) * .8; m = [nome, loop ? t % n : Math.min(t, n - 1), loop, sm(clamp(Math.min((lf - t0) / 7, (fim - lf) / 9))), 0]; });
  ele(pos, ry, 's_idle', f * .8, { mix: m }); };
// agachado mexendo (até o quadro `ate`), depois levanta e vira para a câmera com os gestos
const mexe = (lf, f, len, pos, alvoObj, ate, gestos = []) => atua(lf, f, len, pos, giro(para(pos, alvoObj), CAMV, (lf - ate) / 12), [[0, 's_lootlow', true, ate + 6], ...gestos]);
// plano: [[quadro, alvo, altura inicial, altura final]] (+1,5 m: a cabeça não entra no título); o assunto citado pela seta também fica acima da modal — o último plano cujo quadro já passou vale (corte na palavra, aproximação lenta)
const plano = (c, lf, len, ...ps) => { let k = 0; ps.forEach((q, i) => { if (lf >= q[0]) k = i; }); const [t0, a, h0, h1] = ps[k], t1 = ps[k + 1] ? ps[k + 1][0] : len;
  const perto = ps[k][4], h = lerp(h0, h1, sm((lf - t0) / Math.max(1, t1 - t0)));
  camOn(c, a.x, a.z, (perto ? 0 : 1.5) + h, .45); if (perto) { abre(a); pesAcimaModais(UID[perto], 1180); return; }
  pesAcimaModais(); if (FOCO && UID[FOCO]?.visible) pesAcimaModais(UID[FOCO], 1240); };
let FOCO = null;   // assunto do take, sempre acima da faixa das modais
const entre = (a, b, k = .5) => ({ x: lerp(a.x, b.x, k), z: lerp(a.z, b.z, k) });
// seta no item citado: [[quadro, uid]] (depois da câmera ajustada)
const aponta = (lf, ...passos) => { let o, t = 0; passos.forEach(([t0, u]) => { if (lf >= t0) { o = u && UID[u]; t = t0; } }); seta(o || null, lf - t); };
const anda = (pts, lf, ate, f) => { const q = rota(pts.map(p => [p.x, p.z]), Math.min(lf, ate) / 30, VEL.s_walk); return { x: q.x, z: q.z, ry: q.ry, parou: q.fim || lf >= ate }; };

const TOMADAS = [
  // 0 gancho: parado junto da caixa com isca, de frente; dá de ombros em "não pega", limpa o suor em "perde"
  (lf, f, len, c) => { const w = x => na(0, x, len); FOCO = 'e1'; manha(f); so('e1', 'e1c', 'r0'); atua(lf, f, len, PARADO, CAMV, [[w('não pega'), 's_emoteshrug'], [w('E ainda'), 's_emotewipebrow']]);
    plano(c, lf, len, [0, entre(PARADO, TRAP), 6.6, 5.8], [w('pega coelho'), entre(TRAP, W(21.8, 25.9)), 2.9, 2.6, 'r0'], [w('E ainda'), entre(PARADO, TRAP, .75), 4.6, 4.3]); aponta(lf, [w('Armadilha'), 'e1'], [w('a isca'), 'e1c']); },
  // 1 põe a isca agachado; em "vai embora" levanta e acena; em "sorteia" confirma
  (lf, f, len, c) => { const w = x => na(1, x, len); FOCO = 'e1'; manha(f); so('e1', 'e1c', 'r0');
    mexe(lf, f, len, AGACHA, TRAP, w('vai embora') - 6, [[w('vai embora') + 6, 's_emotewavehi'], [w('ela sorteia'), 's_emoteyes']]);
    plano(c, lf, len, [0, entre(AGACHA, TRAP), 4.4, 4.0], [w('vai embora'), entre(AGACHA, TRAP, .3), 5.6, 5.2], [w('ela sorteia'), entre(TRAP, W(21.8, 25.9)), 3.0, 2.6, 'r0']); aponta(lf, [w('a isca'), 'e1c'], [w('vai embora'), null]); },
  // 2 anda pela trilha com a faixa da distância (vermelha → verde no "oitenta"); para de frente; a câmera acompanha
  (lf, f, len, c) => { const w = x => na(2, x, len), v = w('oitenta') + 10; manha(f); so('e1', 'e1c', 'e2', 'e3', 'r0', 'r1', 'r2'); const q = anda(TRILHA, lf, v, f);
    if (!q.parou) ele(q, q.ry, 's_walk', lf); else atua(lf, f, len, q, giro(q.ry, CAMV, (lf - v) / 12), [[v + 4, 's_emotestop'], [w('pedaço'), 's_emoteyes']]);
    faixa(TRAP, q, lf >= w('oitenta') ? '#3fae5a' : '#e0263f');
    plano(c, lf, len, [0, W(22.95, 27.25), 2.9, 2.7, 'e2'], [w('as que'), W(24.25, 26.25), 2.7, 2.5, 'e3'], [w('oitenta'), entre(TRAP, q, .85), 7.2, 6.6], [w('Um quadrado'), q, 4.8, 4.4]); aponta(lf, [w('Caixa'), 'e1'], [w('gaiola'), 'e2'], [w('laço'), 'e3'], [w('as que'), null]); },
  // 3 gravetos e ratoeira, ele de frente entre as duas; indeciso em "trinta", confirma em "quinze"
  (lf, f, len, c) => { const w = x => na(3, x, len); FOCO = 'e5'; manha(f); so('e4', 'e5', 'p1', 'p2', 'p3'); atua(lf, f, len, ADUAS, CAMV, [[w('pede trinta'), 's_emoteundecided'], [w('quinze'), 's_emoteyes']]);
    plano(c, lf, len, [0, entre(ADUAS, W(19.2, 28.2)), 5.6, 5.0], [w('que só'), W(19.4, 28.4), 2.3, 2.1, 'p1'], [w('E a ratoeira'), W(20.5, 28.8), 2.3, 2.0, 'p2']); aponta(lf, [w('gravetos'), 'e4'], [w('E a ratoeira'), 'e5']); },
  // 4 volta andando; em "nem sorteia" para: mão de parar, não, e dá de ombros em "online"
  (lf, f, len, c) => { const w = x => na(4, x, len), v = w('ela nem'); manha(f, .8); so('e1', 'e1c', 'r0'); const q = anda([W(25.4, 25.7), W(21.6, 25.2)], lf, v, f);
    if (!q.parou) ele(q, q.ry, 's_walk', lf); else atua(lf, f, len, q, giro(q.ry, CAMV, (lf - v) / 12), [[v + 2, 's_emotestop'], [w('sorteia'), 's_emoteno'], [w('online'), 's_emoteshrug']]);
    plano(c, lf, len, [0, entre(q, TRAP, .1), 5.6, 5.0], [v + 20, entre(TRAP, W(21.8, 25.9)), 2.8, 2.5, 'r0'], [w('E jogando'), q, 4.4, 4.1]); aponta(lf, [v, 'e1'], [w('E jogando'), null]); },
  // 5 (corte, passa o tempo) a isca sumiu: agachado olhando; em "com você" levanta e dá de ombros
  (lf, f, len, c) => { const w = x => na(5, x, len); FOCO = 'e1'; manha(f); so('e1'); mexe(lf, f, len, AGACHA, TRAP, w('com você') - 8, [[w('com você') + 4, 's_emoteshrug']]);
    plano(c, lf, len, [0, entre(AGACHA, TRAP, .7), 4.2, 3.8], [w('A cada'), entre(AGACHA, TRAP), 5.0, 4.6], [w('com você'), AGACHA, 4.4, 4.1]); aponta(lf, [w('a isca'), 'e1']); },
  // 6 62%: limpa o suor, polegar para baixo em "sessenta"
  (lf, f, len, c) => { const w = x => na(6, x, len); FOCO = 'e1'; manha(f); so('e1'); atua(lf, f, len, AGACHA, CAMV, [[w('chance'), 's_emotewipebrow'], [w('sessenta'), 's_emotethumbsdown']]);
    plano(c, lf, len, [0, entre(AGACHA, TRAP), 4.6, 5.0], [w('passa de'), AGACHA, 4.3, 4.0]); aponta(lf, [w('caixa'), 'e1'], [w('a chance'), null]); },
  // 7 mata: bichos vivos; ele de frente atrás deles: confirma nos vivos, nega nos mortos
  (lf, f, len, c) => { const w = x => na(7, x, len); FOCO = 'b1'; manha(f, .4); so('mata'); atua(lf, f, len, AMATA, CAMV, [[w('podem'), 's_emoteyes'], [w('sempre'), 's_emotethumbsdown']]);
    plano(c, lf, len, [0, entre(AMATA, W(23.0, 29.6), .6), 5.4, 4.6], [w('Coelho'), W(23.0, 29.6), 2.6, 2.4, 'b1'], [w('guaxinim'), W(23.9, 29.0), 2.8, 2.6, 'b2'], [w('rato'), W(22.3, 29.9), 2.2, 2.0, 'b3'], [w('Esquilo'), W(23.2, 30.4), 2.4, 2.2, 'b4']);
    aponta(lf, [w('Coelho'), 'b1'], [w('guaxinim'), 'b2'], [w('rato'), 'b3'], [w('Esquilo'), 'b4'], [w('pássaro'), 'b5']); },
  // 8 agachado junto da gaiola; em "demorou" levanta de frente e nega
  (lf, f, len, c) => { const w = x => na(8, x, len); FOCO = 'd2'; manha(f, .8); so('morto'); mexe(lf, f, len, AGAIOLA, GAIOLA, w('Você demorou') - 4, [[w('Ele pode'), 's_emoteno']]);
    plano(c, lf, len, [0, entre(AGAIOLA, GAIOLA, .6), 4.8, 4.3], [w('a cada hora'), GAIOLA, 3.2, 2.9], [w('Você demorou'), entre(AGAIOLA, GAIOLA, .35), 4.2, 3.9]); aponta(lf, [w('Vivo'), 'd2']); },
  // 9 coelhos na clareira; palmas em "de três a sete"
  (lf, f, len, c) => { const w = x => na(9, x, len); FOCO = 'c1'; manha(f); so('clareira', ...(lf >= w('de três') ? ['filhotes'] : [])); atua(lf, f, len, ACOELHOS, CAMV, [[w('vale mais'), 's_emoteyes'], [w('de três'), 's_emoteclap']]);
    plano(c, lf, len, [0, entre(ACOELHOS, CLAREIRA, .55), 5.6, 5.0], [w('uma coelha'), W(15.0, 28.3), 4.0, 3.6, 'c1'], [w('de três'), W(14.6, 28.2), 2.8, 2.4, 'c1']); aponta(lf, [w('uma coelha'), 'c1'], [w('filhotes'), null]); },
  // 10 (corte) do outro lado: repõe a cenoura; joinha em "Coloque"
  (lf, f, len, c) => { const w = x => na(10, x, len); FOCO = 'e1'; manha(f); so('e1', 'e1c'); mexe(lf, f, len, OUTRO, TRAP, w('antes') - 4, [[w('antes') + 8, 's_thumbsup']]);
    plano(c, lf, len, [0, entre(OUTRO, TRAP), 4.4, 4.0], [w('Coloque'), entre(OUTRO, TRAP, .4), 4.8, 4.5]); aponta(lf, [w('A isca'), 'e1c']); },
  // 11 resumindo: sai andando e para de frente em "isca nova"; confirma e bate palmas
  (lf, f, len, c) => { const w = x => na(11, x, len), v = w('isca nova'); manha(f); so('e1', 'e1c', 'e2', 'e3', 'r0', 'r1', 'r2'); const q = anda(TRILHA, lf, v, f);
    if (!q.parou) ele(q, q.ry, 's_walk', lf); else atua(lf, f, len, q, giro(q.ry, CAMV, (lf - v) / 12), [[v + 4, 's_emoteyes'], [w('ronda'), 's_emoteclap']]);
    plano(c, lf, len, [0, W(22.95, 27.25), 3.2, 2.8, 'e2'], [w('a oitenta'), entre(TRAP, q, .9), 6.6, 7.4], [v, q, 4.8, 4.4]); aponta(lf, [w('caixa'), 'e1'], [w('gaiola'), 'e2'], [w('laço'), 'e3'], [w('a oitenta'), null]); },
  // 12 chamada: acena e faz joinha
  (lf, f, len, c) => { const w = x => na(12, x, len); manha(f); so('e1', 'e1c'); atua(lf, f, len, FIM, CAMV, [[2, 's_emotewavehi'], [w('quintal') - 8, 's_thumbsup']]);
    plano(c, lf, len, [0, FIM, 4.6, 5.2]); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { mundo(f); abre(null); FOCO = null; fn(lf, f, len, c); }));
