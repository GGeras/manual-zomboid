// EP 48 — Sementes: o pacote que nunca acaba — cenas 3D (rascunho v3, 15/12/2026). Roteiro v5: roteiros/ep48-semente-ponto.md.
// Lugar: a horta NOVA do Sandbox (assets/sandbox/horta.cena.json, Jose 15/12: casa de campo, horta cercada com 8 culturas, bancada de mudas,
// composteira, galinhas), montada por montarSandbox (o mesmo da Sandbox). Bruno 15/12: "mesmo take o vídeo todo, sem ações, câmera perto demais"
// → cada fala tem lugar e ação próprios (ler na bancada, plantar, colher, andar pelo canteiro), câmera mais aberta mostrando a horta.
// Fileira de repolho do mapa (z 23, x 18..34, o corredor é x 26): estágios do jogo (farming_vegetableconf_vegetables_sprites.lua Cabbages):
// _1 terra arada · _16 semente · _22 pronto · _21 florescendo (dá semente) · _23 podre.
// Clipes do jogo (catálogo, a revisar): s_walk, s_walkslow, s_read, s_makinglow, s_lootlow, s_making, s_thumbsup, s_idle.
import { THREE, PZ, pose, S, light, scene, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, rota } from './cenarios.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais, luzSandbox } from './animacoes.js';
import { montarSandbox } from './cena.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

// palco padrão do engine fora (antes da abertura, que monta o dela)
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;

// ---------- lugar: o mapa da horta, sem pessoas ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/horta.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
// fileira de repolho: 5 quadrados arados para plantar (x 27..31), 2 florescendo (23, 24), 1 podre (25); o resto pronto
const EST = { 27: 1, 28: 1, 29: 1, 30: 1, 31: 1, 23: 21, 24: 21, 25: 23 };
CENA.objetos.forEach(o => { if (/^vegetacao\.plantio_Cabbages_\d$/.test(o.item) && o.z === 23 && EST[o.x]) o.anim = 'vegetation_farming_01_' + EST[o.x]; });
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j) => ({ x: X0 + .5 + i, z: Z0 + .5 + j });   // ladrilho → mundo (igual ao cena.js)
const uidDe = (x, z) => CENA.objetos.find(o => /^vegetacao\.plantio_Cabbages_\d$/.test(o.item) && o.x === x && o.z === z)?.uid;
const malhas = uid => { const l = []; MAPA.C.G.traverse(o => { if (o.userData && o.userData.uid === uid && o.parent === MAPA.C.G) l.push(o); }); return l; };
// troca de estágio: placa nova com o sprite do jogo no lugar da original (mesma posição); ver(x, est) liga só a do estágio pedido
const PLANTA = {};
const estagios = (x, lista) => { const orig = malhas(uidDe(x, 23)); const base = orig[0];
  PLANTA[x] = { _orig: orig };
  lista.forEach(e => { const m = MAPA.C.placa('vegetation_farming_01_' + e, 0, 0, { fz: .3 }); m.position.copy(base.position); m.visible = false; PLANTA[x][e] = m; }); };
const ver = (x, e) => { const P = PLANTA[x]; P._orig.forEach(m => { m.visible = false; }); Object.keys(P).forEach(k => { if (k !== '_orig') P[k].visible = +k === e; }); };
[27, 28, 29, 30, 31].forEach(x => estagios(x, [1, 16]));
estagios(20, [22, 1]);
const ALVO = x => { const p = PLANTA[x] ? PLANTA[x]._orig[0].getWorldPosition(new THREE.Vector3()) : null; const m = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .3), new THREE.MeshBasicMaterial({ visible: false }));
  m.position.set(p.x, .5, p.z); m.userData.semApoio = true; scene.add(m); return m; };
estagios(23, [21]); estagios(25, [23]);
const FLOR = ALVO(23), PODRE = ALVO(25);
luzSandbox(MAPA.C.G, { ceu: 1, recebe: me => me.isInstancedMesh || /^(floors|walls|vegetation_farming|blends_natural|e_|d_|f_)/.test((() => { for (let q = me, n = 0; q && n < 4; q = q.parent, n++) if (q.userData?.tile) return q.userData.tile; return ''; })()) });   // v5.2: plantas e mato recebem a sombra do sol
// sol do tema (Bruno 15/12): manhã clara de plantio, sol quente e baixo; sombra 3D de verdade (mapa de sombra do sol) em tudo que tem malha,
// nunca a sombra redonda genérica (o disco preto do humanPZ/animais some). Caixa da sombra cobre o plano aberto da horta (h 18).
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;
const BOLA = m => m.isMesh && m.geometry?.type === 'CircleGeometry' && m.material?.isMeshBasicMaterial && m.material.color?.getHex() === 0;
const sombras = g => g.traverse(m => { if (BOLA(m)) { m.visible = false; m.userData.semBola = 1; return; } if (m.isMesh && !m.material?.isMeshBasicMaterial && !m.isPoints) { m.castShadow = true; m.receiveShadow = true; } });
sombras(MAPA.C.G); sombras(S.g);
// v5.2 (Bruno 15/12: "mais de tarde, laranja, mais luz e sombra, natural"): sol baixo de fim de tarde vindo da esquerda-fundo, sombras longas;
// céu mais fraco e quente para a sombra ter contraste; os desenhos chapados (plantas, móveis) ganham o mesmo tom quente
const SOL = () => { hemi.color.set('#d29a6e'); hemi.groundColor.set('#341f10'); hemi.intensity = 1.15; sun.color.set('#ff8838'); sun.intensity = 4.8; };
const SOLDIR = new THREE.Vector3(-1, .42, -.25).normalize().multiplyScalar(40);
const solTarde = () => { sun.position.copy(sun.target.position).add(SOLDIR); };
{ const QUENTE = new THREE.Color(1, .74, .5); MAPA.C.G.traverse(m => { const x = m.isMesh && m.material; if (!x || Array.isArray(x) || x.userData.tarde) return; x.userData.tarde = 1;
  if (x.isMeshBasicMaterial && x.map) x.color.multiply(QUENTE); else if (x.emissive && x.emissiveMap) x.emissive.multiply(QUENTE); }); }   // a parte acesa sozinha do piso também esquenta
// escala real (Bruno 15/12: balde, enxada, foice fora de escala): o catálogo monta malha de item em 1,94× (pz.js itemModel); aqui cada objeto
// solto fica com o MAIOR LADO em metros reais, medido na caixa da malha (mesma regra do AB_TAM da abertura, animacoes.js). Móveis e plantas ficam como vêm.
const TAM = { bucket_ground: .32, gardenhoe: 1.45, gardenhoeforged: 1.45, gardenfork: 1.2, handscythe: .5, wateringcanground: .45, gardensprayground: .5,
  fertilizer_ground: .45, dirtbag_ground: .6, compostbag: .6, bag_gunny_ground: .7, gardenbasket_ground: .45, bowlcraftedfired: .18, lantern_hurricane: .28,
  jarfoodtomatoes_ground: .15, jarfoodcarrots_ground: .15, jarfoodcabbage_ground: .15, cuttingboard_wood_ground: .38, carrots_ground: .2, cabbage_ground: .2,
  corn_ground: .25, lettuce_ground: .2, apple_ground: .08 };
{ const itemDe = Object.fromEntries(CENA.objetos.map(o => [o.uid, o.item.split('.')[1]])), v = new THREE.Vector3(), cx = new THREE.Box3();
  MAPA.C.G.children.forEach(o => { const t = TAM[itemDe[o.userData.uid]]; if (!t || o.userData.esc48) return; o.userData.esc48 = 1;
    const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); cx.setFromObject(o).getSize(v); o.rotation.copy(r);
    const m = Math.max(v.x, v.y, v.z); if (m > .001) o.scale.multiplyScalar(t / m); }); }

// ---------- personagem ----------
const ele = (x, z, ry, clip, f, o = {}) => { pose(S, { x, z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(S, 0);
  S.bat.visible = false; S.hammer.visible = false; };
const para = (p, i, j) => { const q = W(i, j); return face(p.x, p.z, q.x, q.z); };
const mix = (de, f, k) => (k < 1 ? [de, f, true, 1 - sm(k), 0] : undefined);   // ponte de 8 quadros entre dois clipes (§3a)
const giro = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(k);

// lugares (ladrilho do mapa)
const BANC = W(20.6, 6.2);            // de pé na frente da bancada de mudas (z 5)
const PLANTAR = W(29, 22.15);         // na faixa de terra entre as fileiras 21 e 23, de frente para os 5 arados
const COLHER = W(20, 22.15), FLORP = W(23.5, 22.15);
const CAM = (c, p, h, dx = 0, dz = 0) => camOn(c, p.x + dx, p.z + dz, h, .47);
// câmera (Bruno 15/12): aberta mostrando a horta inteira; aproxima só para demonstrar (ação na mão), como o cam/desliza do EP47
const GERAL = W(22, 17), HG = 17;                       // a horta toda: casa, bancada, 8 fileiras, galinheiro
const mid = (a, b, k) => ({ x: lerp(a.x, b.x, sm(k)), z: lerp(a.z, b.z, sm(k)) });
const ZOOM = (c, de, hDe, ate, hAte, lf, n = 24, d0 = 0) => { const k = clamp((lf - d0) / n); CAM(c, mid(de, ate, k), lerp(hDe, hAte, sm(k))); };
const CAMV = Math.PI / 4;              // de frente para a câmera

const TXT0 = window.TXT || [], fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length : 0; };
const seta = setaObjeto(), setaR = setaObjeto('#e0263f');
const mundo = f => { light('day'); SOL(); MAPA.atualizar(f); if (S.shadow) S.shadow.visible = false;
  const F = window.__F || [], depois = (i, d = 0) => F[i] != null && f >= F[i] + d;   // continuidade: o que foi plantado/colhido fica assim até o fim
  [27, 28, 29, 30, 31].forEach(x => ver(x, depois(4) ? 16 : 1)); ver(20, depois(5, 30) ? 1 : 22); ver(23, 21); ver(25, 23); seta(null, 0); setaR(null, 0); };

const TOMADAS = [
  // 0 gancho — plano aberto da horta; ele entra andando pela faixa de terra até a fileira de repolho (s_walk)
  (lf, f, len, c) => { const r = rota([[W(17.6, 22.15).x, W(17.6, 22.15).z], [COLHER.x + 1.5, COLHER.z]], lf / 30, 1.35);
    ele(r.x, r.z, r.fim ? giro(r.ry, CAMV, (lf - 75) / 10) : r.ry, r.fim ? 's_idle' : 's_walk', f * .8); CAM(c, mid(GERAL, W(21, 20), lf / len), lerp(HG, 15, sm(lf / len))); },
  // 1 ler o pacote — na bancada de mudas, lendo (s_read, o pacote é literatura no jogo: ReadType photo)
  (lf, f, len, c) => { ele(BANC.x, BANC.z, para(BANC, 20.6, 5), 's_read', lf * .8); ZOOM(c, W(21, 12), 15, W(21.4, 6.8), 7.5, lf, 30, 6); },
  // 2 água e época — plano aberto sobre as 8 fileiras; ele anda devagar pela faixa olhando o canteiro (s_walkslow)
  (lf, f, len, c) => { const r = rota([[W(21, 22.15).x, W(21, 22.15).z], [W(26.4, 22.15).x, W(26.4, 22.15).z]], lf / 30, .75);
    ele(r.x, r.z, r.fim ? giro(r.ry, para(W(26.4, 22.15), 26.4, 23), (lf - len * .7) / 10) : r.ry, r.fim ? 's_idle' : 's_walkslow', f * .8); ZOOM(c, W(21.4, 6.8), 7.5, W(24, 20), 15, lf, 30); },
  // 3 plantar — ajoelhado na terra (s_makinglow); cada arado vira semente (_16) um a um, na contagem
  (lf, f, len, c) => { ele(PLANTAR.x, PLANTAR.z, para(PLANTAR, 29, 23), 's_makinglow', lf * .8);
    [27, 28, 29, 30, 31].forEach((x, k) => { if (lf >= len * (.3 + k * .13)) ver(x, 16); }); ZOOM(c, W(24, 20), 15, W(29, 22.65), 7, lf, 26); },
  // 4 comida × semente — levanta (ponte do s_makinglow para o s_idle) e vira para a câmera; os 5 plantados
  (lf, f, len, c) => { [27, 28, 29, 30, 31].forEach(x => ver(x, 16));
    ele(PLANTAR.x, PLANTAR.z, giro(para(PLANTAR, 29, 23), CAMV, (lf - 8) / 10), 's_idle', f * .8, { mix: mix('s_makinglow', (len + lf) * .8, lf / 8) }); ZOOM(c, W(29, 22.65), 7, W(26, 21.5), 12, lf, 30); },
  // 5 colheita — no repolho pronto, pega do chão (s_lootlow); o quadrado fica só com a terra depois da colheita
  (lf, f, len, c) => { ele(COLHER.x, COLHER.z, para(COLHER, 20, 23), 's_lootlow', lf * .8); if (lf > 30) ver(20, 1); ZOOM(c, W(26, 21.5), 12, W(21, 22.65), 7, lf, 24); },
  // 6 deixa florescer — anda até o pé florescendo (s_walk) e olha para ele; seta no mundo
  (lf, f, len, c) => { ver(20, 1); const r = rota([[COLHER.x, COLHER.z], [FLORP.x, FLORP.z]], lf / 30, 1.35);
    ele(r.x, r.z, r.fim ? giro(r.ry, para(FLORP, 23, 23), (lf - 50) / 8) : r.ry, r.fim ? 's_idle' : 's_walk', f * .8); if (lf >= 20) seta(FLOR, lf - 20); ZOOM(c, W(21, 22.65), 7, W(22.5, 22.4), 10, lf, 30); },
  // 7 semente por pé — ajoelha no florescendo e colhe (s_makinglow); a seta fica
  (lf, f, len, c) => { ver(20, 1); ele(FLORP.x, FLORP.z, para(FLORP, 23, 23), 's_makinglow', lf * .8, { mix: mix('s_idle', f * .8, lf / 8) }); seta(FLOR, lf + 40); ZOOM(c, W(22.5, 22.4), 10, W(24, 22.65), 6.5, lf, 20); },
  // 8 apodrece — levanta e vira para o pé podre ao lado; seta vermelha nele
  (lf, f, len, c) => { ver(20, 1); ele(FLORP.x, FLORP.z, giro(para(FLORP, 23, 23), para(FLORP, 25, 23), lf / 12), 's_idle', f * .8, { mix: mix('s_makinglow', (lf + 200) * .8, lf / 8) });
    setaR(PODRE, lf); ZOOM(c, W(24, 22.65), 6.5, W(25, 22.8), 7, lf, 16); },
  // 9 pacote de novo — corte para a bancada: ele monta o pacote em pé (s_making); a modal A carrega a virada
  (lf, f, len, c) => { ele(BANC.x, BANC.z, para(BANC, 20.6, 5), 's_making', lf * .8); ZOOM(c, W(21, 12), 14, W(21.4, 6.8), 8, lf, 30); },
  // 10 inverno — plano bem aberto da horta inteira (casa, fileiras, galinhas); ele parado na bancada, de frente
  (lf, f, len, c) => { ele(BANC.x, BANC.z, giro(para(BANC, 20.6, 5), CAMV, lf / 12), 's_idle', f * .8); ZOOM(c, W(21.4, 6.8), 8, GERAL, HG + 1, lf, 40); },
  // 11 chamada — de frente, joinha do jogo (s_thumbsup, mistura de 6 quadros); câmera volta a ele
  (lf, f, len, c) => { const t = lf - 4, n = PZ.clipLen('s_thumbsup') / .8;
    ele(BANC.x, BANC.z, CAMV, 's_idle', f * .8, { mix: t > 0 ? ['s_thumbsup', Math.min(t * .8, PZ.clipLen('s_thumbsup') - 1), false, sm(clamp(Math.min(t / 6, (n - t) / 10))), 0] : undefined });
    ZOOM(c, GERAL, HG + 1, W(21.2, 8), 11, lf, 24); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { mundo(f); fn(lf, f, len, c); solTarde(); pesAcimaModais(); }));
