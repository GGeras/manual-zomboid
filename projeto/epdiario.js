// TEASER "Diário de sobrevivente" (10/12) — tudo do jogo: quarto e rua (cenarios.js), tábuas carpentry_01_13 na janela,
// livro da mão (BookHand.fbx + BookRed, anexo do jogo como no EP19), livro no chão (Book), mochila ALICE (itemModel, textura do jogo), sangue blood_floor_*,
// isqueiro = malha do jogo WorldItems/LighterDisposable.fbx (10/12) + luz quente com sombra; zumbis do jogo com z_walk / z_doorbang / z_lunge.
// Câmera LIVRE em perspectiva (livre() do engine, 10/12, Jose: "deve ser 3D e aproveitar os ângulos 3D"):
// canto do quarto, por cima do ombro, 1ª pessoa, chão, rua no nível dos olhos. As paredes N e W ficam ao fundo (as S/E não existem).
import { THREE, PZ, pose, S, Z, light, prop, U, livre, scene } from './engine.js';
import { run } from './ep3d.js';
import { quarto, rua, camOn, tileLuz, clima, PISO } from './cenarios.js';
import { WALL_H } from './tiles.js';
import { pocaSangue } from './animacoes.js';
const { clamp, lerp, easeOut, face } = U;

// ---------- quarto à noite, janela N pregada ----------
const QQ = quarto(300, 300, { cama: ['furniture_bedding_01_27', 'furniture_bedding_01_26'], semCadeira: true }), QC = QQ.C, A = QQ.at;   // cadeira = sprite plano (bugava no 1º plano)
// v4: paredes S e E do jogo (a câmera livre olha para todos os lados; no isométrico elas não existem)
for (let i = 0; i <= 6; i++) QC.parede('N', 'walls_interior_house_01_37', i, 6);
for (let j = 0; j <= 5; j++) QC.parede('W', 'walls_interior_house_01_36', 7, j);
// v6 (Jose: "padronize"): o mesmo lambri/rodapé das paredes N e W (walls_interior_detailing_01_33/32), na face voltada para o quarto
for (let i = 0; i <= 6; i++) QC.parede('N', 'walls_interior_detailing_01_33', i, 6, { off: -.012 });
for (let j = 0; j <= 5; j++) QC.parede('W', 'walls_interior_detailing_01_32', 7, j, { off: -.012 });
QC.parede('N', 'carpentry_01_13', 4, 0, { off: .05 });
// v7 (Jose: "a parede da porta está diferente"): a sanca do topo continua por cima do batente (como casaDentro) — só a parte de cima do desenho
QC.parede('W', 'walls_interior_detailing_01_32', 0, 4, { off: .012, de: WALL_H * .8 });
// v7 (Jose: "falta teto na casa"): forro de tábuas (piso de madeira do jogo, mais claro) na altura da parede, visível por baixo
{ const n0 = QC.G.children.length; QC.chao(PISO.madeira, -1, -1, 7, 7, { y: WALL_H + .01, tint: '#a89886' });
  QC.G.children.slice(n0).forEach(m => { if (m.material) m.material.side = THREE.DoubleSide; }); }   // barricada do jogo na janela (como casaDentro)
// os ladrilhos do jogo vêm em MeshBasicMaterial (não recebem luz): no quarto do teaser viram Lambert com o mesmo sprite,
// para que paredes, piso e móveis acompanhem a luz do isqueiro (10/12, Jose: "o quarto não está acompanhando a iluminação do isqueiro")
QC.G.traverse(m => { if (!m.isMesh || !m.material || !m.material.isMeshBasicMaterial || m.material.blending === THREE.AdditiveBlending) return; const o = m.material;
  m.material = new THREE.MeshLambertMaterial({ map: o.map, color: o.userData.tint ? o.userData.tint.clone() : o.color.clone(), alphaTest: o.alphaTest, side: o.side, transparent: o.transparent, opacity: o.opacity, depthWrite: o.depthWrite });
  m.material.userData = o.userData; m.receiveShadow = true; });
// ---------- rua (a horda) ----------
const RUA = rua(600, 600, 'verao'), R = RUA.at || RUA.C.at;

// zumbis extras para a horda (o motor tem 16); visibilidade controlada aqui
const ZX = Array.from({ length: 14 }, (_, i) => PZ.zumbiPZ(i + 16, scene)); const semZX = () => ZX.forEach(z => { z.g.visible = false; });
const HORDA = [...Z, ...ZX];
// v8 (Jose: "o personagem parece separado do cenário"): 1) o brilho próprio da roupa/pele (emissive .2 do pz.js) cai para quase nada e a cor
// desce para a faixa do quarto: ele passa a depender da mesma luz que o cenário; 3) sombra de contato suave sob os pés (no lugar do disco duro)
const SOMBRA_MAT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.45, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); })();
// v9: zumbi um pouco mais legível no escuro (brilho próprio .07; o personagem fica em .035)
[S, ...HORDA].forEach(h => { h.g.traverse(m => { if (m.isMesh && m.material && m.material.emissiveMap) { m.material = m.material.clone(); m.material.emissiveIntensity = h === S ? .035 : .07; m.material.color.setRGB(.86, .83, .8); } });
  if (h.shadow) { h.shadow.material = SOMBRA_MAT; h.shadow.scale.setScalar(1.05); } });
// ---------- objetos (malhas e texturas do jogo, iguais às do catálogo) ----------
const BOOK = new THREE.Group();
{ const me = PZ.propMesh('w_bookhand', 'bookred'); me.material.side = THREE.DoubleSide;
  const M = new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1));
  me.applyMatrix4(M); BOOK.add(me); }
PZ.attach(S, 'Bip01_Prop2', BOOK);
// v8/v10 (Jose: "a folha passando quando o efeito sonoro é emitido"; v10: "girando na direção errada do livro"):
// a LOMBADA corre no eixo x da malha; a página da DIREITA do leitor é o -z (conferido na câmera por cima do ombro); a folha gira da direita para a esquerda.
// v11: medido nos vértices da superfície da página na malha BookHand: a dobra (lombada) fica em z = -0,017, y = 0,030; a página direita vai
// até z = -0,122 (0,105 de largura), altura em x = ±0,079; UV direto da ilha da página: u = 0,445 (dobra) → 0,739 (borda), v = 0,032 → 0,442 em x.
const FW = .105, FH = .158, Z0 = -.017;
const FOLHA = new THREE.Mesh(new THREE.PlaneGeometry(FH, FW, 1, 14), new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }));
BOOK.children[0].add(FOLHA); FOLHA.visible = false;
const _fp = FOLHA.geometry.attributes.position, _fx = Array.from({ length: _fp.count }, (_, i) => _fp.getY(i) + FW / 2);   // distância de cada vértice à dobra
{ const fuv = FOLHA.geometry.attributes.uv; for (let i = 0; i < _fp.count; i++) fuv.setXY(i, .445 + _fx[i] / FW * (.739 - .445), .032 + (_fp.getX(i) + FH / 2) / FH * (.442 - .032));
  fuv.needsUpdate = true; FOLHA.material.map = BOOK.children[0].material.map; FOLHA.material.needsUpdate = true; }
// giro com aceleração suave (smootherstep); a ponta solta ATRASA em relação à dobra (o papel arrasta no ar: curva na subida e na descida),
// a ponta descola um pouco antes do giro; deitada, a folha segue o abaulado da página (sobe da dobra até o meio e desce na borda)
const _ss = x => x * x * x * (x * (x * 6 - 15) + 10);
const vira = u => { const th = Math.PI * _ss(u), arr = Math.sin(th) * .95, desc = Math.sin(Math.PI * Math.min(1, u * 3)) * .14 * (1 - u), deitada = Math.abs(Math.cos(th));
  for (let i = 0; i < _fp.count; i++) { const d = _fx[i], r = d / FW, a = th - arr * Math.pow(r, 1.6) + desc * r * r, bojo = .011 * Math.sin(Math.PI * Math.min(1, r * 1.25)) * deitada;
    _fp.setZ(i, Z0 - Math.cos(a) * d); _fp.setY(i, .0315 + bojo + Math.sin(a) * d); }
  _fp.needsUpdate = true; FOLHA.geometry.computeVertexNormals(); FOLHA.geometry.computeBoundingSphere(); FOLHA.visible = u > 0 && u < 1; };
const FLIP = [53, 74];   // quadros do plano 1 = chiado do player_reading_book_page_flip_01 (0,9–1,45 s depois do início do som, que entra no quadro 30)
// isqueiro na mão: malha do jogo (eixo longo = X) girada em pé dentro de um suporte preso no Bip01_Prop1; PONTA = onde sai a chama
const ISQ = new THREE.Group(), ISQ_M = PZ.itemModel('w_lighter', 'lighterdisposable'); ISQ.add(ISQ_M);
// o osso da mão já tem a escala do jogo (~1,86): a malha entra em 1/1,94 (tamanho real, 8 cm); sem giro o eixo longo fica em pé e a tampa de metal para cima (conferido 10/12)
ISQ_M.scale.setScalar(1 / 1.94); PZ.attach(S, 'Bip01_Prop1', ISQ);
let ISQ_MESH; ISQ_M.traverse(o => { if (o.isMesh) ISQ_MESH = o; }); ISQ_MESH.geometry.computeBoundingBox();
const _gb = ISQ_MESH.geometry.boundingBox, PONTA_L = new THREE.Vector3(window.ISQ_PX ?? _gb.max.x, (_gb.min.y + _gb.max.y) / 2, (_gb.min.z + _gb.max.z) / 2);
const topo = () => ISQ_MESH.localToWorld(PONTA_L.clone());   // ponta da tampa, no espaço da malha   // chama sai do topo
const noChao = (m, t, rx = 0) => { const o = PZ.itemModel(m, t), g = new THREE.Group(); o.rotation.x = rx; g.add(o); o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o); o.position.y -= bb.min.y;
  g.traverse(x => { if (x.isMesh) { x.castShadow = x.receiveShadow = true; } }); return prop(g); };
const LIVRO_CHAO = noChao('w_book', 'book', -Math.PI / 2),   // v10: deitado (a malha vinha em pé na lombada)
  MOCHILA = noChao('bag_alice', 'alicepack_green'), ISQ_CHAO = noChao('w_lighter', 'lighterdisposable');   // v10: o isqueiro caído (a chama do plano 7 sai dele)
const PORTA = A(.9, 4);   // por dentro da porta (parede W, j = 4)
MOCHILA.position.set(PORTA.x + .25, .03, PORTA.z - .55); MOCHILA.rotation.y = 1.1;
const PORTA0 = QQ.porta.position.x, PORTA_Y = QQ.porta.position.y;
// v8 (Jose: "a porta pisca e some"): a folha cai para dentro girando na base (dobradiça no chão, junto da parede W) e fica deitada no assoalho
QQ.porta.material.side = THREE.DoubleSide; const XW = -.48;   // plano da porta: x local = -0,5 + off 0,02
// v9: deitada, a porta recebe menos luz: clareia um pouco para não virar 'tapete'
const PORTA_COR = QQ.porta.material.color.clone();
const derruba = th => { const p = QQ.porta, fi = -th; p.material.color.copy(PORTA_COR).multiplyScalar(1 + .6 * th / (Math.PI / 2)); p.rotation.z = fi; p.position.x = PORTA0 + XW - XW * Math.cos(fi); p.position.y = PORTA_Y - XW * Math.sin(fi) + .035 * (th / (Math.PI / 2)); };
const queda = t => { if (t < 0) return 0; const u = t / 8; if (u < 1) return Math.PI / 2 * u * u;   // cai acelerando (8 quadros)
  return Math.PI / 2 - Math.abs(Math.sin((t - 8) * .9)) * .06 * Math.max(0, 1 - (t - 8) / 7); };   // quica de leve e assenta
const POCA = pocaSangue(PORTA.x + .5, PORTA.z + .1, .8);
// sangue espalhado do take final (manchas do jogo): da porta até o canto onde ele se escondeu
// sangue mais escuro (as manchas do jogo são MeshBasic e não escurecem com a noite)
// v10: manchas do jogo em Lambert (recebem a mesma luz do quarto: escuras longe da chama, vermelhas perto) — em Basic ficavam vermelho vivo "acesas" no escuro
const escurece = g => g.traverse(m => { if (!m.material || !m.material.map) return; const o = m.material;
  m.material = new THREE.MeshLambertMaterial({ map: o.map, color: '#8a2a24', transparent: true, alphaTest: o.alphaTest, depthWrite: false, polygonOffset: true, polygonOffsetFactor: o.polygonOffsetFactor, polygonOffsetUnits: o.polygonOffsetUnits }); });
const SANGUE_FIM = [[.6, 3.6, 1], [1.4, 3.0, .9], [2.2, 2.2, .8], [2.9, 1.3, 1.1], [3.3, .7, 1.2], [1.2, 4.4, .7]].map(([i, j, k]) => { const a = A(i, j); return pocaSangue(a.x, a.z, k); }); [POCA, ...SANGUE_FIM].forEach(escurece);

// ---------- luz do isqueiro: ponto quente com sombra, tremendo; o resto do quarto quase no escuro ----------
const LUZ = new THREE.PointLight('#ff7a1e', 0, 11, 1.1);   // v5: laranja de chama, fraca e espalhada (decay baixo, alcance maior)
LUZ.castShadow = true; LUZ.shadow.mapSize.set(1024, 1024); LUZ.shadow.bias = -.002; scene.add(LUZ);
const brilhoTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(.25, 'rgba(255,170,70,.8)'); g.addColorStop(1, 'rgba(255,120,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const BRILHO = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); BRILHO.scale.setScalar(.07); scene.add(BRILHO);
const _v = new THREE.Vector3(); LUZ.shadow.camera.near = .1; LUZ.shadow.radius = 4; ISQ.traverse(o => { if (o.isMesh) o.castShadow = false; });
// 2) borda quente: luz fraca da cor da chama atrás dele (do lado oposto à câmera), só com o isqueiro aceso — recorta o contorno com a MESMA luz da parede
const BORDA = new THREE.PointLight('#ff8a2a', 0, 2.6, 2); scene.add(BORDA); let OLHO = null;
// preenchimento quente fraco no quarto todo enquanto a chama está acesa: a luz se espalha em vez de virar "lanterna"
const QUENTE = new THREE.AmbientLight('#ff8a3a', 0); scene.add(QUENTE);
// pai = cena (chama no chão) ou o próprio isqueiro (chama presa na ponta: anda junto com a mão, sem descolar)
const chamaEm = (p, f, k = 1, pai = scene, esc = 1) => { const t = 1 + Math.sin(f * .7) * .05 + Math.sin(f * 1.9 + 1) * .035 + Math.sin(f * 4.3) * .02;
  if (LUZ.parent !== pai) { pai.add(LUZ); pai.add(BRILHO); }
  LUZ.position.set(p.x, p.y + .04 / esc, p.z); LUZ.intensity = .9 * t * k; QUENTE.intensity = .22 * t * k;
  BRILHO.position.set(p.x, p.y + .014 / esc, p.z); BRILHO.center.set(.5, .15); BRILHO.visible = k > 0; BRILHO.scale.set(.016 * t / esc, .03 * t / esc, 1); };
const _ws = new THREE.Vector3();
const chama = (f, k = 1) => { PZ.sync(S); ISQ.updateMatrixWorld(true); const p = ISQ.worldToLocal(topo()); ISQ.getWorldScale(_ws); chamaEm(p, f, k, ISQ, _ws.x); };
const apaga = () => { LUZ.intensity = 0; QUENTE.intensity = 0; BRILHO.visible = false; };
const escuro = () => scene.traverse(o => { if (o.isHemisphereLight) o.intensity *= .45; else if (o.isDirectionalLight) o.intensity *= .15; });   // noite sem luz: só o isqueiro ilumina

const so = (o = {}) => { S.bat.visible = false; S.hammer.visible = false; BOOK.visible = !!o.livro; ISQ.visible = !!o.isq; };
const clip = (name, f, o = {}) => { pose(S, Object.assign({ clip: [name, f, o.loop !== false] }, o)); so(o); PZ.apoiar(S, o.base || 0); };
const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const olhos = () => { const h = S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3()); return h.add(V(0, .08, 0)); };
const FIM = document.getElementById('fim'), FIM_LOGO = document.getElementById('fimLogo');
const noite = () => { FIM.style.opacity = 0; semZX(); scene.fog = NEVOA_SALA; S.pz.bones.Bip01_Head.scale.setScalar(1); QQ.porta.visible = true; QQ.porta.rotation.z = 0; QQ.porta.material.color.copy(PORTA_COR); QQ.porta.position.x = PORTA0; QQ.porta.position.y = PORTA_Y; BORDA.intensity = 0; FOLHA.visible = false; light('dark'); escuro(); clima('', 0); tileLuz('#262c3c'); QC.show(); apaga();
  LIVRO_CHAO.visible = MOCHILA.visible = POCA.visible = ISQ_CHAO.visible = false; SANGUE_FIM.forEach(m => m.visible = false); };
const NEVOA_SALA = new THREE.Fog('#05060a', 6, 14), NEVOA_RUA = new THREE.Fog('#0b1018', 5, 24);
const p01 = (lf, len) => lf / Math.max(len, 1);
const JAN = A(4, .9), CAD = A(4.2, 2.4), CANTO = A(3.15, .55);   // frente da janela / perto da cadeira / esconderijo (entre a cama e a janela)

// ---------- câmera ----------
// (Jose, 10/12) planos gerais PARADOS; tremor só quando passa o medo junto dele (corrida, esconderijo, porta).
const V = (x, y, z) => new THREE.Vector3(x, y, z);
QC.G.updateMatrixWorld(true); const VAO = (() => { const b = new THREE.Box3().setFromObject(QQ.porta); return V((b.min.x + b.max.x) / 2, 0, (b.min.z + b.max.z) / 2); })();   // centro do vão da porta (mundo)
const CAMINHO = new THREE.CatmullRomCurve3([V(VAO.x - 2.2, 0, VAO.z + .25), V(VAO.x - .8, 0, VAO.z + .05), V(VAO.x, 0, VAO.z), V(VAO.x + .9, 0, VAO.z - .15), V(CANTO.x + .6, 0, CANTO.z + .9)], false, 'centripetal');
const mao3 = (f, a = .015) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);   // câmera na mão (respira)
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
const olhar = (olho, alvo, f, fov = 60, a = 0) => { OLHO = olho.clone().add(mao3(f, a)).add(tremor(f)); livre(OLHO, alvo, fov); };
const frente = ry => V(Math.sin(ry), 0, Math.cos(ry));
const pancada = (lf, ts, d = 8, amp = .05) => Math.max(0, ...ts.map(t => lf >= t && lf < t + d ? (1 - (lf - t) / d) * amp : 0));
const BATE = [8, 22, 34, 44];   // pancadas na porta (quadros do plano 5); a última quebra
// segurar o isqueiro à frente: pernas na animação pedida, braços no Bob_IdleReadBook (duas mãos à frente, como protegendo a chama)
const segura = (base, f, o) => { pose(S, Object.assign({ clip: [base, f, true, ['s_read', 24, true]] }, o)); so({ isq: true, livro: o.livro }); PZ.apoiar(S, 0); };

// 2) borda quente e 4) acabamento: granulação (fixa por quadro, igual em toda renderização) por cima da imagem inteira
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
const _h = new THREE.Vector3(), _d = new THREE.Vector3();
const borda = () => { if (!(LUZ.intensity > 0) || !S.g.visible || !OLHO || LUZ.parent !== ISQ) { BORDA.intensity = 0; return; }
  S.pz.bones.Bip01_Spine1.getWorldPosition(_h); _d.subVectors(_h, OLHO).setY(0).normalize();
  BORDA.position.copy(_h).addScaledVector(_d, .7).add(V(0, .25, 0)); BORDA.intensity = LUZ.intensity * .55; };
const TAKES = [
  // 0 — PLANO GERAL, canto alto do quarto, câmera parada: escuro; o isqueiro acende e revela o quarto
  (lf, f, len, c) => { noite(); c.cam(CAD.x, CAD.z, 4); const k = p01(lf, len), ry = face(CAD.x, CAD.z, JAN.x, JAN.z);
    segura('s_idle', f * .4, { x: CAD.x, z: CAD.z, ry }); if (lf > 12) chama(f, easeOut(clamp((lf - 12) / 8)));
    const canto = A(6.3, 5.3); olhar(V(canto.x, 2.2, canto.z), V(CAD.x, 1.0, CAD.z), f, lerp(46, 40, k)); },
  // 1 — POR CIMA DO OMBRO: o diário aberto, a chama ao lado da página
  (lf, f, len, c) => { noite(); c.cam(CAD.x, CAD.z, 4); const ry = face(CAD.x, CAD.z, JAN.x, JAN.z), k = p01(lf, len);
    segura('s_idle', f * .3, { x: CAD.x, z: CAD.z, ry, livro: true }); chama(f); vira(clamp((lf - FLIP[0]) / (FLIP[1] - FLIP[0])));   // Bob_Idle a 30%: respiração contida (lendo parado)
    olhar(V(CAD.x + .32, 2.12 - k * .06, CAD.z + .62 - k * .1), V(CAD.x - .02, 1.05, CAD.z - .42), f, 40); },   // v10: mais alto e mais perto do ombro: o livro aberto inteiro no quadro (o braço tapava a folha)
  // 2 — NO CHÃO, câmera deslizando devagar: sangue e a mochila; ele ao fundo, a luz do isqueiro chegando
  (lf, f, len, c) => { noite(); c.cam(CAD.x, CAD.z, 4); const k = p01(lf, len); MOCHILA.visible = true;   // v7 (Jose): sem sangue antes dos zumbis entrarem
    const p = A(2.5, 3.2); segura('s_idle', f, { x: p.x, z: p.z, ry: face(p.x, p.z, PORTA.x, PORTA.z) }); chama(f);
    const o = A(2.9, 4.5); olhar(V(o.x - k * .35, .22, o.z), V(PORTA.x - .5, .32, PORTA.z - .2), f, 50); },
  // 3 — A RUA, câmera baixa e parada: a horda (30 zumbis) enche a rua e vem rápido até a câmera; névoa dá profundidade
  (lf, f, len, c) => { light('dark'); clima('', 0); tileLuz('#3e4862'); apaga(); RUA.C.show(); scene.fog = NEVOA_RUA; S.g.visible = false; semZX();
    const k = p01(lf, len), o = R(5, .5); c.cam(o.x, o.z, 6);
    HORDA.forEach((z, i) => { const fila = Math.floor(i / 5), col = i % 5, a = R(1.2 - fila * 1.5 - (i * .37 % .6), -1.0 + col * .62 + (i * .53 % .3));
      const x = a.x + k * 2.6, ry = face(x, a.z, o.x, o.z + (col - 2) * .3);
      pose(z, { x, z: a.z, ry, clip: [i % 3 ? 'z_walk' : 'z_walk3', f * 1.35 + i * 7, true] }); PZ.apoiar(z, 0); z.g.visible = true; });
    olhar(V(o.x, 1.25, o.z), V(o.x - 5, 1.15, o.z), f, lerp(48, 40, easeOut(k))); },
  // 4 — ESCONDIDO (medo: câmera tremida): no chão entre a cama e a janela, o rosto iluminado pelo isqueiro, segurando o grito
  (lf, f, len, c) => { noite(); c.cam(CANTO.x, CANTO.z, 4); MOCHILA.visible = true;
    const ry = face(CANTO.x, CANTO.z, PORTA.x, PORTA.z + 2), k = p01(lf, len);
    pose(S, { x: CANTO.x, z: CANTO.z, ry, clip: ['s_sitground', lf, true, ['s_read', 24, true]] }); so({ isq: true }); PZ.apoiar(S, 0); chama(f, .55);
    TREME = .005 + pancada(lf, [12, 50], 8, .03); const fr = frente(ry);
    olhar(V(CANTO.x + fr.x * 1.6, .8, CANTO.z + fr.z * 1.6), V(CANTO.x, .72, CANTO.z), f, lerp(40, 30, easeOut(k)), .01); TREME = 0; },
  // 5 — A PORTA (1ª pessoa, sentado; a mão com o isqueiro no quadro): pancadas; na última a porta cai e eles entram
  (lf, f, len, c) => { noite(); c.cam(CANTO.x, CANTO.z, 4); LIVRO_CHAO.visible = true;
    const QUEBRA = BATE[BATE.length - 1], b = pancada(lf, BATE, 6, 1), quebrou = lf >= QUEBRA;
    if (quebrou) derruba(queda(lf - QUEBRA)); else QQ.porta.position.x = PORTA0 + Math.sin(lf * 3.1) * .06 * b;
    LIVRO_CHAO.position.set(CANTO.x - 1.25, .01, CANTO.z + 1.7); LIVRO_CHAO.rotation.y = .7;
    if (quebrou) { const t = lf - QUEBRA; [0, 1, 2, 3].forEach(i => {   // v6: caminho em curva suave pelo vão da porta; virada contínua; passo no ritmo do deslocamento
      const u = Math.max(0, (t - i * 9) * .0115); if (u <= 0) { Z[i].g.visible = false; return; }
      const q = CAMINHO.getPointAt(Math.min(1, u)), tg = CAMINHO.getTangentAt(Math.min(1, u)), bal = Math.sin((t - i * 9) * .21) * .025;
      pose(Z[i], { x: q.x + tg.z * bal, z: q.z - tg.x * bal, ry: Math.atan2(tg.x, tg.z) + bal * 2, clip: [i === 0 ? 'z_walk3' : 'z_walk', (t - i * 9) * 1.1 + i * 13, true] }); PZ.apoiar(Z[i], 0); Z[i].g.visible = true; }); }
    const ry7 = face(CANTO.x, CANTO.z, PORTA.x, PORTA.z);
    pose(S, { x: CANTO.x, z: CANTO.z, ry: ry7, clip: ['s_sitground', lf, true, ['s_read', 24, true]] }); so({ isq: true }); PZ.apoiar(S, 0); semCabeca(true); chama(f, .55);
    TREME = pancada(lf, BATE, 8, .025) + (quebrou ? .015 : 0);
    olhar(olhos().addScaledVector(frente(ry7), -.12).add(V(0, .12, 0)).addScaledVector(V(Math.cos(ry7), 0, -Math.sin(ry7)), .3), V(PORTA.x - .6, .2, PORTA.z), f, 78, .008); TREME = 0; },   // v10: olhando pelo pé da cama, cabeça escondida, joelho/perna no quadro (regra da 1ª pessoa)
  // 6 — a mensagem (preto)
  (lf, f, len, c) => { noite(); tileLuz('#000000'); S.g.visible = false; QC.G.visible = false; c.cam(CAD.x, CAD.z, 3); livre(null); },
  // 7 — DEPOIS, plano geral parado: o quarto vazio, porta arrombada, sangue até o esconderijo, a mochila, o diário e o isqueiro caído aceso
  (lf, f, len, c) => { noite(); c.cam(CAD.x, CAD.z, 4); S.g.visible = false; derruba(Math.PI / 2); const k = p01(lf, len);
    SANGUE_FIM.forEach(m => { m.visible = true; m.crescer(1); }); MOCHILA.visible = LIVRO_CHAO.visible = true; LIVRO_CHAO.position.set(CANTO.x + .5, .03, CANTO.z + .6);
    ISQ_CHAO.visible = true; ISQ_CHAO.position.set(CANTO.x + .3, 0, CANTO.z + .9); ISQ_CHAO.rotation.y = 2.2; chamaEm(V(CANTO.x + .3, .035, CANTO.z + .9), f, .4);
    const canto = A(6.2, 5.2); const alvo = A(2.9, 1.5); olhar(V(canto.x - k * .3, 2.15 - k * .15, canto.z - k * .3), V(alvo.x, .2, alvo.z), f, 50); },   // v10: enquadra o esconderijo (diário + isqueiro caído) com o rastro de sangue
  // 8 — FINAL: logo do canal + "novidades em breve no canal"; o vídeo some de leve no preto
  (lf, f, len, c) => { noite(); tileLuz('#000000'); S.g.visible = false; QC.G.visible = false; c.cam(CAD.x, CAD.z, 3); livre(null);
    const k = clamp(lf / 18), sai = clamp((lf - (len - 40)) / 40);
    FIM.style.opacity = easeOut(k) * (1 - sai); FIM_LOGO.style.transform = `scale(${lerp(.94, 1, easeOut(clamp(lf / 60)))})`; },
];
run(TAKES.map(fn => (lf, f, len, c) => { OLHO = null; fn(lf, f, len, c); borda(); grao(f); }));
