// EP 49 — Pesca na chuva — cenas 3D v2 (15/12/2026). Roteiro v5: roteiros/ep49-pesca-chuva.md.
// Lugar: o lago NOVO do Sandbox (assets/sandbox/lago.cena.json, Jose 15/12: lago com praia, píer de pesca, cabana de toras, acampamento),
// montado por montarSandbox (o mesmo da Sandbox). Ponto de pesca = ponta do píer (ladrilhos x 22–26, z 26–29), de pé como no jogo,
// lançando para leste (lago aberto, longe da beira). Mesmas regras do EP48 (Bruno 15/12): escala real dos objetos, sombra 3D do sol
// (nunca a redonda), luz do tema, câmera aberta mostrando o lugar e perto só para demonstrar, uma ação com sentido por fala.
// Luz do tema: fim de tarde chuvoso (18h–21h é o horário bom da pesca, pesca-hora-clima): céu azul-acinzentado, sol baixo e fraco atrás das
// nuvens vindo do oeste, lampião aceso na ponta do píer. Clima por fala: chuva (0–5, 9–12), frio com neve velha no chão (6), neblina (7–8).
// Animações de PESCA do jogo (v3, Bruno 15/12: "existe no jogo a animação"): media/anims_X/Bob/Bob_Fishing*.x → s_fishidle (segurando a vara),
// s_fishstrike (fisgada), s_fishcast (lançar), s_fishbait (trocar a isca, de pé; tirou o s_makinglow, que parecia sentar no ar), s_fishpull.
// Vara de Pesca (malha fishingrod_modern) presa ao osso Bip01_Prop1 como no jogo: a animação move a vara; a linha sai da ponta até a boia.
// v6 (Bruno 15/12: "segurando com as duas mãos juntas e uma leve postura"): pegada por cima do clipe (pegada(), IK do empunhar.js), a vara
// passando pelas duas palmas e o tronco um pouco para a frente; câmeras mais calmas (zoom 30–50% mais longo).
// Outros clipes: s_shiver (misturado meio a meio no parado de pesca, no frio), s_thumbsup (chamada). Nada de clipe sentado (s_lookleft/right, s_makinglow).
import { THREE, PZ, pose, S, light, scene, prop, U, hemi, sun } from './engine.js';
import { run } from './ep3d.js';
import { camOn, clima, manchasNeve, neblina } from './cenarios.js';
import { rain } from './sets.js';
import { aberturaFogueira, prepararAbertura, setaObjeto, pesAcimaModais, luzSandbox } from './animacoes.js';
import { montarSandbox } from './cena.js';
import { gira, ik, tronco } from './empunhar.js';
const { clamp, lerp, face } = U, sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const ler = url => fetch(url, { cache: 'no-store' }).then(r => r.json());

// palco padrão do engine fora (antes da abertura, que monta o dela)
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
await prepararAbertura(); window.EP.abertura = aberturaFogueira;

// ---------- lugar: o mapa do lago, sem pessoas ----------
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/lago.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
// ajuste do cenário só neste vídeo (o lago.cena.json do Jose fica igual): a caixa de anzóis e a linha saem da mesa do acampamento e vão
// para a ponta do píer, junto da isca, onde ele troca o anzol (fala 2)
Object.assign(CENA.objetos.find(o => o.uid === 'l34'), { x: 23.9, z: 28.95, y: 0, giro: [0, 25, 0] });
Object.assign(CENA.objetos.find(o => o.uid === 'l35'), { x: 24.25, z: 28.75, y: 0 });
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j, y = 0) => new THREE.Vector3(X0 + .5 + i, y, Z0 + .5 + j);   // ladrilho → mundo (igual ao cena.js)
const ITEM = Object.fromEntries(CENA.objetos.map(o => [o.uid, o.item.split('.')[1]]));
const doMapa = nome => MAPA.C.G.children.filter(o => ITEM[o.userData.uid] === nome);

luzSandbox(MAPA.C.G, { ceu: 1, recebe: me => me.isInstancedMesh || /^(floors|walls|blends_natural|e_|d_|f_)/.test((() => { for (let q = me, n = 0; q && n < 4; q = q.parent, n++) if (q.userData?.tile) return q.userData.tile; return ''; })()) });
// sombra 3D do sol em tudo que tem malha; a sombra redonda genérica (disco preto) some (Bruno 15/12)
sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, far: 90 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.map?.dispose(); sun.shadow.map = null;
const BOLA = m => m.isMesh && m.geometry?.type === 'CircleGeometry' && m.material?.isMeshBasicMaterial && m.material.color?.getHex() === 0;
const sombras = g => g.traverse(m => { if (BOLA(m)) { m.visible = false; return; } if (m.isMesh && !m.material?.isMeshBasicMaterial && !m.isPoints) { m.castShadow = true; m.receiveShadow = true; } });
sombras(MAPA.C.G); sombras(S.g);

// escala real: o catálogo monta malha de item em 1,94× (pz.js itemModel); cada objeto solto fica com o MAIOR LADO em metros reais (regra do EP48)
const TAM = { fishingrod_modern: 2.0, fishingrod_crafted: 1.8, fishingtackle: .09, bucket_ground: .32, largemouthbass_ground: .42, bluegill_ground: .2,
  cooler_ground: .6, fishingnet: .8, lantern_hurricane: .28, canoepadel: 1.4, beerbottleground: .24, axe_old: .75, fryingpan: .45, fishfried_ground: .22,
  mug_metal: .1, bluecatfish_ground: .6, knifefillet: .28, boxoffishinghooks: .12, fishingline: .08, bighikingbag_ground: .7, log: 1.2 };
{ const v = new THREE.Vector3(), cx = new THREE.Box3();
  MAPA.C.G.children.forEach(o => { const t = TAM[ITEM[o.userData.uid]]; if (!t || o.userData.esc49) return; o.userData.esc49 = 1;
    const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); cx.setFromObject(o).getSize(v); o.rotation.copy(r);
    const m = Math.max(v.x, v.y, v.z); if (m > .001) o.scale.multiplyScalar(t / m); }); }

// ---------- Vara de Pesca na mão e boia: malhas do jogo ----------
let ROD = null, BOIA = null; const PONTA = new THREE.Vector3();
const linhaDe = () => { const l = prop(new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 18 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: '#e6e6e6', transparent: true, opacity: .75 }))); scene.add(l); l.visible = false; l.frustumCulled = false; return l; };
const LINHA = linhaDe();
const ANEIS = Array.from({ length: 3 }, () => { const m = prop(new THREE.Mesh(new THREE.RingGeometry(.8, 1, 28), new THREE.MeshBasicMaterial({ color: '#e8f2f8', transparent: true, opacity: 0, depthWrite: false })));
  m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
window.__TILES.push((async () => {
  for (const c of ['FishingWeapon', 'Fishing']) await PZ.addModelos((await import('./assets/pz/itens/' + c + '.js')).default);
  ROD = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('fishingrod_modern')); ROD.visible = false;   // na mão como no jogo (malha crua no osso)
  ROD.geometry.computeBoundingBox(); const bb = ROD.geometry.boundingBox; PONTA.set(bb.max.x, .086, -.064);   // cabo em x 0, ponta em x máx (eixo da vara: y .086; z vai de +.03 a −.064 na malha)
  const boia = () => { const it = PZ.itemModel('bobbermodel', null, 1.94); const g = new THREE.Group(); g.add(it); const b = new THREE.Box3().setFromObject(it).getSize(new THREE.Vector3());
    it.scale.multiplyScalar(.12 / Math.max(b.x, b.y, b.z)); prop(g); scene.add(g); g.visible = false; sombras(g); return g; };   // boia: 12 cm (o real ~5 cm some no celular; os anéis na água ajudam a achar)
  BOIA = boia(); sombras(ROD); })());
// vara(): a vara na mão (segue a animação); devolve a ponta no mundo
const _ws = new THREE.Vector3();
const escala = () => { if (ROD.userData.esc) return; S.g.updateMatrixWorld(true); ROD.parent.getWorldScale(_ws);
  ROD.userData.esc = 2.0 / (_ws.x * PONTA.x * ROD.scale.x); ROD.scale.multiplyScalar(ROD.userData.esc); };   // vara com 2 m (escala real)
const vara = () => { if (!ROD) return null; ROD.visible = true; escala(); S.g.updateMatrixWorld(true); return ROD.localToWorld(PONTA.clone()); };
// v7 (Bruno 15/12): corpo DE FRENTE para a água (VIRA); trocar a isca com a vara numa mão à frente, ponta para cima (ISCA).
// PEGADA COM AS DUAS MÃOS (v6, Bruno 15/12: "deve ser com as duas mãos juntas e uma leve postura"): no parado de pesca do jogo as mãos ficam
// lado a lado na cintura e o osso Bip01_Prop1 a ~10 cm delas, então a vara passava por cima das mãos, presa pela ponta do cabo. Por cima do
// clipe (posClip, como o empunhar.js): o eixo da vara segue o osso Prop1 do jogo (mesma direção, +ELEVA de inclinação, então a fisgada e o
// lançamento continuam do jogo); as duas mãos vão por IK para cima desse eixo, VAO cm uma da outra (a de trás no cabo, a da frente depois do
// molinete); a vara é recolocada passando pelas duas palmas; o tronco inclina um pouco para a frente (LEAN) e os ombros descem com os braços.
// PEGA = peso (0 = vara solta no osso como antes; as tomadas misturam nas trocas de clipe).
const V3 = THREE.Vector3, Q4 = THREE.Quaternion, ELEVA = .26, VAO = .2, TRAS = .07, LEAN = .09, ALTO = .05;
const EIXO = new V3(1.354, 0, -.094).normalize(), EIXO0 = new V3(0, .086, .03);   // eixo do cabo na malha (cm do jogo) e o ponto dele no x 0
const _P = n => new V3().setFromMatrixPosition(S.pz.bones[n].matrixWorld);
const palma = L => _P(`Bip01_${L}_Hand`).lerp(_P(`Bip01_${L}_Finger1`), .55);
let PEGA = 0, ISCA = 0;
// isca: mão esquerda a [frente, esquerda, altura] do Spine1 (m); vara [virada para a esquerda, inclinação (rad), cabo atrás da palma (m)]
const ISCA_P = [.25, .18, -.1], ISCA_D = [1.1, .75, .3];
const pegada = () => { if (!ROD) return; const w2 = PEGA, wi = ISCA, wt = Math.min(1, w2 + wi);
  if (wt <= 0) { ROD.position.set(0, 0, 0); ROD.quaternion.identity(); return; }
  escala(); const B = S.pz.bones, up = new V3(0, 1, 0); S.g.updateMatrixWorld(true);
  // postura: tronco um pouco para a frente
  const T = tronco(S), fh = T.fwd.clone().setY(0).normalize(), esq = new V3().crossVectors(up, fh);
  gira(B.Bip01_Spine1, new Q4().setFromAxisAngle(new V3().crossVectors(T.up, T.fwd).normalize(), LEAN * wt));
  const braco = (L, alvo, w, polo) => { const U = B[`Bip01_${L}_UpperArm`], F = B[`Bip01_${L}_Forearm`], antes = [U.quaternion.clone(), F.quaternion.clone()];
    for (let k = 0; k < 3; k++) { const off = palma(L).sub(_P(`Bip01_${L}_Hand`)); ik(B, L, alvo.clone().sub(off), polo); }
    const nv = [U.quaternion.clone(), F.quaternion.clone()]; U.quaternion.copy(antes[0]).slerp(nv[0], w); F.quaternion.copy(antes[1]).slerp(nv[1], w); U.updateMatrixWorld(true); };
  const poloDe = (L, C) => up.clone().negate().addScaledVector(_P(`Bip01_${L}_UpperArm`).sub(C).setY(0).normalize(), .7);
  // a vara (no mundo) passando pela palma `a` na direção `dd`, com o fim do cabo `tras` atrás dela
  const varaEm = (a, dd, tras) => { const yv = up.clone().addScaledVector(dd, -up.dot(dd)).normalize();
    const R = new THREE.Matrix4().makeBasis(dd, yv, new V3().crossVectors(dd, yv)).multiply(new THREE.Matrix4().makeBasis(EIXO, up, new V3().crossVectors(EIXO, up)).transpose());
    const q = new Q4().setFromRotationMatrix(R), s = _ws.x * ROD.scale.x; return { q, p: a.clone().addScaledVector(EIXO0.clone().addScaledVector(EIXO, tras / s).applyQuaternion(q), -s) }; };
  ROD.parent.updateMatrixWorld(true); ROD.parent.getWorldScale(_ws);
  let vA = null, vB = null;
  if (w2 > 0) {   // DUAS MÃOS: eixo = direção do Prop1 do jogo virada para a frente do corpo (VIRA) e mais inclinada (ELEVA); mãos no meio, à frente
    const rv = new Q4().setFromAxisAngle(up, VIRA), piv = _P('Bip01_Spine1');
    const d0 = new V3(1, 0, 0).transformDirection(B.Bip01_Prop1.matrixWorld), hz = d0.clone().setY(0).normalize().applyQuaternion(rv);
    const pit = Math.min(1.2, Math.asin(clamp(d0.y, -1, 1)) + ELEVA), d = hz.multiplyScalar(Math.cos(pit)).addScaledVector(up, Math.sin(pit));
    const pr = palma('R'), pl = palma('L'), [tr, fr] = pl.clone().sub(pr).dot(d) > 0 ? ['R', 'L'] : ['L', 'R'];
    const C = pr.add(pl).multiplyScalar(.5).sub(piv).applyQuaternion(rv).add(piv).addScaledVector(fh, FRENTE).addScaledVector(up, ALTO);
    braco(tr, C.clone().addScaledVector(d, -VAO / 2), w2, poloDe(tr, C)); braco(fr, C.clone().addScaledVector(d, VAO / 2), w2, poloDe(fr, C));
    const a = palma(tr); vA = varaEm(a, palma(fr).sub(a).normalize(), TRAS); }
  if (wi > 0) {   // ISCA: a mão esquerda segura a vara à frente da barriga, ponta para cima e para a esquerda; a direita faz o gesto do jogo (s_fishbait)
    const piv = _P('Bip01_Spine1'), C = piv.clone().addScaledVector(fh, ISCA_P[0]).addScaledVector(esq, ISCA_P[1]).addScaledVector(up, ISCA_P[2]);
    braco('L', C, wi, poloDe('L', C));
    const hz = fh.clone().applyAxisAngle(up, ISCA_D[0]), d = hz.multiplyScalar(Math.cos(ISCA_D[1])).addScaledVector(up, Math.sin(ISCA_D[1]));
    vB = varaEm(palma('L'), d, ISCA_D[2]); }
  const v = vA && vB ? { p: vA.p.lerp(vB.p, wi / (w2 + wi)), q: vA.q.slerp(vB.q, wi / (w2 + wi)) } : (vA || vB), pai = ROD.parent;
  const qp = pai.getWorldQuaternion(new Q4()).invert();
  ROD.position.set(0, 0, 0).lerp(pai.worldToLocal(v.p), wt); ROD.quaternion.identity().slerp(qp.multiply(v.q), wt); ROD.updateMatrixWorld(true); };
// boia na água: balança na chuva; afunda (0..1) na mordida; anéis na água a cada toque; linha da ponta da vara até ela (com barriga)
const linha = (L, a, p, barriga = .25) => { const g = L.geometry.attributes.position, n = g.count, e = p.clone().add(new THREE.Vector3(0, .04, 0));
  for (let i = 0; i < n; i++) { const u = i / (n - 1); g.setXYZ(i, lerp(a.x, e.x, u), lerp(a.y, e.y, u) - barriga * 4 * u * (1 - u), lerp(a.z, e.z, u)); } g.needsUpdate = true; L.visible = true; };
const AGUA_Y = .012;
const boiaEm = (B, p, f, afunda = 0) => { if (!B) return; B.position.set(p.x, AGUA_Y + Math.sin(f / 30 * 5) * .008 - .06 * afunda, p.z); B.rotation.z = Math.sin(f / 30 * 3) * .12; B.visible = true; };
const aneis = (p, f, t0, forca = 1) => ANEIS.forEach((r, k) => { const a = (f - t0 - k * 7) / 26; r.visible = a > 0 && a < 1; if (!r.visible) return;
  r.position.set(p.x, AGUA_Y + .01, p.z); r.scale.setScalar(.06 + a * .45 * forca); r.material.opacity = .55 * (1 - a) * (1 - a); });
// pesca(f, alvo, mordida): k da mordida 0..1 (boia afunda; a fisgada é o clipe s_fishstrike do jogo, em pescar())
const pesca = (f, alvo, mord = 0, t0 = -99) => { boiaEm(BOIA, alvo, f, mord); const ponta = vara(); if (ponta) linha(LINHA, ponta, BOIA.position, .3 * (1 - mord));
  aneis(alvo, f, t0, 1 + mord); };

// ---------- personagem ----------
const ele = (p, ry, clip, f, o = {}) => { PEGA = o.pega ?? 0; ISCA = o.isca ?? 0; S.posClip = pegada; pose(S, { x: p.x, z: p.z, ry, clip: [clip, f, o.loop !== false, undefined, o.mix] }); PZ.apoiar(S, 0);
  S.bat.visible = false; S.hammer.visible = false; };
const mix = (de, f, k) => (k < 1 ? [de, f, true, 1 - sm(k), 0] : undefined);   // ponte de 8 quadros entre dois clipes (§3a)
// um clipe do jogo tocado uma vez a partir de `t` (quadro local), misturado sobre a base: entra em 4 quadros, sai nos 8 do fim
const umaVez = (clip, lf, t, vel = .8, entra = 4, sai = 8, ate = 1) => { const n = Math.round(PZ.clipLen(clip) * ate), q = (lf - t) * vel; if (q < -entra * vel || q > n - 1) return undefined;
  return [clip, clamp(q, 0, n - 1), false, sm(clamp((lf - t + entra) / entra)) * (1 - sm(clamp((q - (n - 1 - sai * vel)) / (sai * vel)))), 0]; };
// pescar: de pé com a vara (s_fishidle, o parado de pesca do jogo); na mordida em `t`, a fisgada do jogo (s_fishstrike)
// RYP: os clipes de pesca do jogo deixam o corpo ~95° de lado em relação ao s_idle (a vara sai à frente dele); somar RYP põe a vara apontando para `ry`
const RYP = 1.66;
// VIRA (v7, Bruno 15/12: "está de lado, direcionado errado"): o corpo fica de FRENTE para a água; só a vara e os braços seguem o eixo do clipe
// do jogo, virados VIRA (rad) em torno do tronco; as mãos vêm FRENTE (m) para diante da barriga. CORPO = o que ainda gira a raiz do clipe.
const VIRA = 1.66, FRENTE = .22, CORPO = RYP - VIRA;
const RB = -.5;   // isca (take 2): de frente para a câmera, um pouco virado para a caixa de anzóis
// fisgada: só a 1ª metade do s_fishstrike (puxa a vara para cima); a 2ª metade agacha para pegar o peixe (parecia sentar no ar)
const FISGA = (lf, t) => umaVez('s_fishstrike', lf, t - 2, .8, 4, 8, .52);
const pescar = (p, ry, f, lf, t = -999, o = {}) => ele(p, ry + CORPO, 's_fishidle', f * .6, { mix: o.mix || FISGA(lf, t), pega: o.pega ?? 1 });
const giro = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * sm(k);
const para = (p, q) => face(p.x, p.z, q.x, q.z);
const CAMV = Math.PI / 4;              // de frente para a câmera

// lugares (ladrilho do mapa)
const PE = W(26.3, 29.35);             // de pé na quina sudeste da ponta do píer (o barril de chuva fica atrás, sem tapar a vara)
const LONGE = W(30.8, 30.2);           // boia longe: lago aberto, 4,5 quadrados dele, longe das margens
const PERTO = W(28.0, 29.9);           // boia a menos de 3 quadrados
const CAIXA = W(23.55, 28.4);          // ajoelhado junto da isca/anzóis na ponta do píer
const LAMP = W(22.2, 29);              // lampião do mapa (objeto.lantern_hurricane)
const PRAIA = W(12.3, 28.7);           // na areia da praia oeste (fala 10)
const BEIRA = W(15.9, 29.4);           // boia de beira: 3,6 quadrados dele, colada na margem (pesca-margem)
const CAM = (c, p, h, dx = 0, dz = 0) => camOn(c, p.x + dx, p.z + dz, h, .47);
const MEIO = k => new THREE.Vector3(lerp(PE.x, LONGE.x, k), 0, lerp(PE.z, LONGE.z, k));   // entre ele e a boia
const GERAL = W(24, 24), HG = 22;      // o lago, o píer e a cabana atrás
const mid = (a, b, k) => ({ x: lerp(a.x, b.x, sm(k)), z: lerp(a.z, b.z, sm(k)) });
const ZOOM = (c, de, hDe, ate, hAte, lf, n = 24, d0 = 0) => { const k = clamp((lf - d0) / n); CAM(c, mid(de, ate, k), lerp(hDe, hAte, sm(k))); };

// ---------- luz e clima do tema ----------
// fim de tarde chuvoso: céu azul-acinzentado, sol baixo e fraco (atrás das nuvens) vindo do oeste, sombra longa e macia; lampião quente no píer
const LUZ = { chuva: { ceu: '#9aacbf', chao: '#2a3036', i: 1.7, sol: '#ffa064', si: 2.2 }, frio: { ceu: '#b4c6dc', chao: '#2c3440', i: 1.7, sol: '#d4e2ff', si: 1.6 },
  neblina: { ceu: '#b0b8bc', chao: '#30363a', i: 1.8, sol: '#ffd0a8', si: .8 }, tarde: { ceu: '#b39a92', chao: '#2e2826', i: 1.6, sol: '#ff8a40', si: 3.4 } };
const SOLDIR = new THREE.Vector3(-1, .32, -.45).normalize().multiplyScalar(40);
const solTarde = () => { sun.position.copy(sun.target.position).add(SOLDIR); };
const lamp = prop(new THREE.PointLight('#ffb060', 2.2, 6, 1.6)); scene.add(lamp); lamp.position.set(LAMP.x, .55, LAMP.z);
const BRILHO = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,214,140,1)'); r.addColorStop(.3, 'rgba(255,170,80,.45)'); r.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = prop(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); sp.scale.set(.9, .9, 1); sp.position.set(LAMP.x, .22, LAMP.z); scene.add(sp); return sp; })();
const FRIO = new THREE.Color(.8, .86, .95);   // os desenhos chapados (mato, móveis) ganham o tom frio da chuva
MAPA.C.G.traverse(m => { const x = m.isMesh && m.material; if (!x || Array.isArray(x) || x.userData.t49) return; x.userData.t49 = 1;
  if (x.isMeshBasicMaterial && x.map) x.color.multiply(FRIO); else if (x.emissive && x.emissiveMap) x.emissive.multiply(FRIO); });
const NEVE = manchasNeve(MAPA.C, [[24, 25, 1.4, 1.1, .8], [22.6, 28.9, 1.2, .9, .7], [25.5, 26.4, 1, .9, .75], [20, 24, 2, 1.4, .85], [18.5, 27.5, 1.6, 1.2, .8], [27.6, 15.6, 2.4, 1.6, .85], [21, 15.8, 2, 1.4, .85]].map(([i, j, w, d, o]) => [i + .5, j + .5, w, d, o]), { y: .03 });
NEVE.visible = false;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const tempo = (f, modo = 'chuva', k = 1) => { const L = LUZ[modo], B = LUZ.chuva, q = modo === 'tarde' ? k : 1; light('day');
  const mx = (a, b) => _c1.set(a).lerp(_c2.set(b), q);
  if (modo === 'tarde') { hemi.color.copy(mx(B.ceu, L.ceu)); hemi.groundColor.copy(mx(B.chao, L.chao)); hemi.intensity = lerp(B.i, L.i, q); sun.color.copy(mx(B.sol, L.sol)); sun.intensity = lerp(B.si, L.si, q); }
  else { hemi.color.set(L.ceu); hemi.groundColor.set(L.chao); hemi.intensity = L.i; sun.color.set(L.sol); sun.intensity = L.si; }
  const chove = modo !== 'neblina' || k < 1; rain(PE.x + 2, PE.z, f, chove ? 1 : .6); clima(modo === 'frio' ? 'neve' : 'chuva', modo === 'frio' ? .3 : modo === 'tarde' ? lerp(.28, .16, q) : .28);
  lamp.intensity = modo === 'frio' ? 1.6 : 2.2 + Math.sin(f * .3) * .08; NEVE.visible = modo === 'frio'; neblina(f, modo === 'neblina' ? k * .68 : 0, { at: [PE.x, 1, PE.z], raio: 420 }); BRILHO.material.opacity = modo === 'frio' ? .5 : .85; };

// fr(i, frag): fração do trecho em que a voz diz `frag` (só a parte falada: o trecho inclui a pausa depois da fala, EP.pausas)
const TXT0 = window.TXT || [], VOZ = i => { const E = window.EP, d = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]; return Math.max(.5, 1 - ((E.pausas || [])[i] || 0) / d); };
const fr = (i, frag) => { const t = TXT0[i] || ''; return t ? Math.max(0, t.indexOf(frag)) / t.length * VOZ(i) : 0; };
const seta = setaObjeto(), setaR = setaObjeto('#e0263f');
// anel vermelho de 3 quadrados em volta dele (pesca-perto): mostra a distância na água
const RAIO3 = prop(new THREE.Group()); RAIO3.rotation.x = -Math.PI / 2; scene.add(RAIO3);
RAIO3.add(new THREE.Mesh(new THREE.RingGeometry(2.86, 3.06, 72), new THREE.MeshBasicMaterial({ color: '#e0263f', transparent: true, opacity: 1, depthWrite: false })));
RAIO3.add(new THREE.Mesh(new THREE.CircleGeometry(2.86, 72), new THREE.MeshBasicMaterial({ color: '#e0263f', transparent: true, opacity: .16, depthWrite: false })));
const raio3 = op => { RAIO3.visible = op > .01; RAIO3.children[0].material.opacity = op; RAIO3.children[1].material.opacity = .16 * op; };
const mundo = f => { MAPA.atualizar(f); if (S.shadow) S.shadow.visible = false;
  if (BOIA) BOIA.visible = false; LINHA.visible = false; if (ROD) ROD.visible = false; ANEIS.forEach(r => { r.visible = false; });
  raio3(0); seta(null, 0); setaR(null, 0); };
// mordida em `t` (quadro local): boia afunda e volta, e a vara dá o tranco
const bate = (lf, t, n = 16) => { const a = (lf - t) / n; return a < 0 || a > 1.6 ? 0 : a < .25 ? sm(a / .25) : 1 - sm((a - .25) / 1.35); };

const TOMADAS = [
  // 0 gancho — plano aberto do lago na chuva ao entardecer; desce para a ponta do píer: ele pescando, a boia afunda em "mordida" e ele fisga
  (lf, f, len, c) => { tempo(f); const t = len * fr(0, 'mordida') - 6; pescar(PE, para(PE, LONGE), f, lf, t); pesca(f, LONGE, bate(lf, t), t);
    ZOOM(c, GERAL, HG, MEIO(.35), 8.5, lf, len * .55); },
  // 1 espera e sorteio — perto da boia e da linha; a boia fica parada, depois o toque no "sorteia"
  (lf, f, len, c) => { tempo(f); const t = len * fr(1, 'sorteia'); pescar(PE, para(PE, LONGE), f, lf); pesca(f, LONGE, bate(lf, t, 12), t);
    ZOOM(c, MEIO(.35), 8.5, MEIO(.62), 6.2, lf, 42); },
  // 2 anzol de verdade — de pé na ponta do píer, junto da caixa de anzóis e da isca, troca a isca/anzol (s_fishbait do jogo, em pé; a boia
  // está recolhida: sem linha na água)
  (lf, f, len, c) => { tempo(f); const n = PZ.clipLen('s_fishbait'), q = lf * .7; const rb = CAMV + RB, ki = sm(clamp(lf / 8));
    ele(CAIXA, rb, 's_fishbait', Math.min(q, n - 1), { loop: false, mix: mix('s_fishidle', f * .6, lf / 8), pega: 1 - ki, isca: ki });
    if (q > n - 1) { const kv = sm(clamp((q - n + 1) / 6)); ele(CAIXA, rb, 's_fishidle', f * .6, { mix: ['s_fishbait', n - 1, false, 1 - kv, 0], pega: kv, isca: 1 - kv }); }
    vara(); ZOOM(c, MEIO(.2), 9, W(24.6, 28.6), 6.4, lf, 38); },
  // 3 a espera tem mínimo — de volta ao ponto (corte com motivo: anzol trocado), plano médio; a boia afunda logo (dia bom = mínimo)
  (lf, f, len, c) => { tempo(f); const t = len * .62; pescar(PE, para(PE, LONGE), f, lf, t); pesca(f, LONGE, bate(lf, t), t);
    ZOOM(c, MEIO(.25), 9.5, MEIO(.4), 8, lf, len); },
  // 4 dia fresco — a boia demora (parada a fala toda) até "mínimo": aí afunda e ele fisga
  (lf, f, len, c) => { tempo(f); const t = len * fr(4, 'ao mínimo'); pescar(PE, para(PE, LONGE), f, lf, t); pesca(f, LONGE, bate(lf, t), t);
    ZOOM(c, MEIO(.4), 8, MEIO(.5), 7.4, lf, len); },
  // 5 horário bom — plano aberto do lago no entardecer (o próprio fim de tarde do vídeo); ele vira o corpo para o sol baixo do oeste e a luz esquenta
  (lf, f, len, c) => { tempo(f, 'tarde', sm(clamp(lf / 24)) * (1 - sm(clamp((lf - len + 14) / 14)))); const a = para(PE, LONGE);
    pescar(PE, giro(a, a - .7, clamp((lf - 12) / 16) - clamp((lf - len + 26) / 16)), f, lf);
    pesca(f, LONGE, 0); ZOOM(c, MEIO(.5), 7.4, W(26, 25.5), 15, lf, 40); },
  // 6 frio (0 a −10 °C) — corte para o frio: neve velha no píer, luz azul; ele treme segurando a vara (s_shiver misturado no parado de pesca);
  // a boia só afunda em "Chuva no amanhecer, sim" e ele fisga
  (lf, f, len, c) => { tempo(f, 'frio'); const t = len * fr(6, 'sim') - 4;
    pescar(PE, para(PE, LONGE), f, lf, t, { mix: lf < t - 8 ? ['s_shiver', f * .8, true, .55, -CORPO] : FISGA(lf, t) }); pesca(f, LONGE, bate(lf, t), t);
    ZOOM(c, W(26, 25.5), 13, MEIO(.3), 8.4, lf, 42); },
  // 7 neblina e vento — a névoa do jogo entra e engole o lago; ele gira o corpo olhando em volta
  (lf, f, len, c) => { tempo(f, 'neblina', sm(lf / 30)); const a = para(PE, LONGE); pescar(PE, a + .45 * Math.sin(Math.PI * clamp((lf - 14) / 50)) - .35 * Math.sin(Math.PI * clamp((lf - 64) / 50)), f, lf);
    pesca(f, LONGE, 0); ZOOM(c, MEIO(.3), 8.4, MEIO(.15), 11, lf, len); },
  // 8 janela de pesca — ainda na neblina, plano médio parado nele (as linhas da janela são as modais)
  (lf, f, len, c) => { tempo(f, 'neblina'); pescar(PE, para(PE, LONGE), f, lf); pesca(f, LONGE, 0); ZOOM(c, MEIO(.15), 11, MEIO(.25), 8.6, lf, len); },
  // 9 distância — a névoa abre; plano de cima: a boia CAÍDA PERTO (dentro do anel de 3 quadrados, vermelho); em "três vezes" ele relança
  // com o lançamento do jogo (s_fishcast) e a boia voa num arco até o lago aberto
  (lf, f, len, c) => { tempo(f); const tl = len * fr(9, 'três vezes') + 10, nc = PZ.clipLen('s_fishcast'), tc = tl - 24;   // o clipe solta a linha ~2/3 dele
    pescar(PE, para(PE, LONGE), f, lf, -999, { mix: umaVez('s_fishcast', lf, tc, .8, 6, 10) });
    const k = clamp((lf - tl) / 18), alvo = new THREE.Vector3(lerp(PERTO.x, LONGE.x, sm(k)), 0, lerp(PERTO.z, LONGE.z, sm(k)));
    boiaEm(BOIA, alvo, f); if (k > 0 && k < 1) BOIA.position.y += Math.sin(Math.PI * k) * 1.6;
    const ponta = vara(); if (ponta) linha(LINHA, ponta, BOIA.position, .18);
    if (k >= 1) aneis(LONGE, f, tl + 18); else if (k <= 0) aneis(PERTO, f, -99);
    RAIO3.position.set(PE.x, AGUA_Y + .02, PE.z); raio3(.9 * sm(clamp(lf / 10)) * (1 - sm(clamp((lf - tl - 30) / 12))));
    if (k <= 0) setaR(BOIA, lf); else if (k >= 1) seta(BOIA, lf - tl - 18); ZOOM(c, MEIO(.3), 10, MEIO(.45), 11.5, lf, 32); },
  // 10 margem — corte para a praia oeste: ele pesca na beira (seta vermelha na boia); em "Pesca longe" volta à ponta do píer (seta verde)
  (lf, f, len, c) => { tempo(f); const tv = len * fr(10, 'Pesca longe') - 3;
    if (lf < tv) { rain(PRAIA.x + 2, PRAIA.z, f, 1); pescar(PRAIA, para(PRAIA, BEIRA), f, lf); pesca(f, BEIRA, 0); setaR(BOIA, lf - 10); const m = W(14.2, 28.9); ZOOM(c, m, 10, m, 8.6, lf, tv); }
    else { pescar(PE, para(PE, LONGE), f, lf); pesca(f, LONGE, 0); seta(BOIA, lf - tv - 4); ZOOM(c, MEIO(.4), 9.5, MEIO(.45), 9, lf - tv, 38); } },
  // 11 regra prática — plano aberto do lago na chuva ao entardecer; a boia afunda e ele fisga (s_fishstrike)
  (lf, f, len, c) => { tempo(f); const t = len * fr(11, 'Vai pescar') - 4; pescar(PE, para(PE, LONGE), f, lf, t); pesca(f, LONGE, bate(lf, t, 20), t);
    ZOOM(c, MEIO(.45), 10, GERAL, HG - 1, lf, 52); },
  // 12 chamada — vira de frente e faz joinha (s_thumbsup misturado no parado de pesca); vara na mão; câmera volta a ele
  (lf, f, len, c) => { tempo(f); const wj = sm(clamp((lf - 4) / 6)); pescar(PE, giro(para(PE, LONGE), CAMV, lf / 12), f, lf, -999, { mix: lf > 4 ? ['s_thumbsup', clamp((lf - 10) * .8, 0, PZ.clipLen('s_thumbsup') - 1), false, wj, -CORPO] : undefined, pega: 1 - wj });
    pesca(f, LONGE, 0); ZOOM(c, GERAL, HG - 1, MEIO(.1), 9, lf, 34); },
];
run(TOMADAS.map(fn => (lf, f, len, c) => { mundo(f); fn(lf, f, len, c); solTarde(); pesAcimaModais(); }));
