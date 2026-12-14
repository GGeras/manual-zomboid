// ANIMAÇÕES E EFEITOS DOS EPISÓDIOS (04/12, regra do Jose): o que é criado ou mudado durante a edição de um vídeo mora aqui
// (ou em AJUSTE_CLIP no pz.js), entra no catálogo e sobe à Central "para revisão", com antes e depois, no render FINAL.
// Cada função tem uma linha em ANIMACOES (o catalogo.py lê essa lista; a prévia é o trecho do episódio de exemplo).
// Regra do arquivo: mudou a função = o hash muda = o item volta para "a revisar".
import { pose, light, Z, S, PZ, U, THREE, prop, hemi, sun, scene, livre, camP } from './engine.js';
const { clamp, lerp, easeOut } = U;

// nome, onde ver (ep, cena, trecho em fração da cena; cena -1 = a abertura antes da 1ª frase) e quando usar
export const ANIMACOES = {
  aberturaZumbi: { nome: 'Abertura padrão do canal, fluida: zumbi no vermelho avança na câmera', ep: '33', cena: -1, uso: 'primeiro segundo de todo vídeo (mesmo take, nunca com o cenário do episódio)' },
  aberturaFogueira: { nome: 'Abertura nova (proposta 14/12): acampamento à noite, o sobrevivente lê o manual à luz da fogueira, zumbi em silhueta na mata', ep: '46', cena: -1, uso: 'abertura dos vídeos de dicas, sem som de susto: await prepararAbertura(); window.EP.abertura = aberturaFogueira (som: assets/base/abertura-fogueira.wav)' },
  moscas: { nome: 'Moscas em volta de cadáveres', ep: '33', cena: 4, uso: 'perigo de cadáveres (cad-moscas)' },
  gramaLeve: { nome: 'Grama rala sobre o chão liso', ep: '33', cena: 0, de: .1, ate: .6, uso: 'quintal e áreas abertas' },
  cheiro: { nome: 'Cheiro: nuvens esverdeadas até o personagem', ep: '33', cena: 1, uso: 'mau cheiro de cadáveres' },
  arremessoCorpo: { nome: 'Jogar cadáver por cima da cerca ou pela janela (par de animações do jogo)', ep: '33', cena: 7, de: .3, ate: 1, uso: 'throwBodyOverFence / throwBodyOutWindow' },
  sentarNaBeirada: { nome: 'Sentado na beirada da cama', ep: '33', cena: 6, uso: 'sem sono / mal-estar no quarto, sem entrar na cama' },
  fogueiraCadaveres: { nome: 'Fogueira de pedras com cadáveres, marca de cinzas e limpeza', ep: '33', cena: 11, uso: 'queimar na fogueira; a marca fica no chão até Limpar Cinzas (cad-marca)' },
  armadilhaJogo: { nome: 'Armadilhas do jogo no chão (aberta, fechada e tremendo com o bicho preso)', ep: '36', cena: 1, uso: 'armadilhas (arm-tipos, arm-barulho)' },
  iconeChao: { nome: 'Item do jogo como objeto no chão (bicho, isca), respeitando a profundidade', ep: '36', cena: 2, uso: 'bicho ou item sem modelo 3D' },
  bichoVem: { nome: 'Bicho chegando aos pulinhos, com sombra', ep: '36', cena: 3, uso: 'animais pequenos indo à isca' },
  pocaSangue: { nome: 'Sangue no chão com as manchas do jogo (blood_floor_*), crescendo aos poucos', ep: '38', cena: 9, uso: 'sangue que escorre sem balde (aba-sangue)' },
  sumirAosPoucos: { nome: 'Personagem some aos poucos ao entrar no mato', ep: '36', cena: 0, de: 0, ate: .55, uso: 'ir embora sem sumir de uma vez no quadro' },
};

// ---------- abertura (04/12, Jose: "deve ser o mesmo take dos anteriores" e "a animação do zombie antiga deve ser fluida"): o MESMO take
// padrão do canal (fundo vermelho, mesmo zumbi e enquadramento; avança, dá o bote com a mordida do jogo e termina de pé encarando).
// O salto do take antigo: avanço em 8 quadros e troca seca da pose para a mordida. Agora: z_walk misturado em z_bite e curvas contínuas.
export function aberturaZumbi(f, dur, ctx) {
  light('red'); const s = x => { x = clamp(x); return x * x * (3 - 2 * x); }, p = s(f / (dur * .8)), b = s((f - 3) / (dur * .8)), w = s((f - 4) / 11);
  ctx.shake(f - Math.round(dur * .45), .1); ctx.cam(24.6, -1.4, lerp(3.6, 2.6, U.easeOut(clamp(f / dur))), 1.4);
  const mordida = ['z_bite', b * (PZ.clipLen('z_bite') - 1), false];
  pose(Z[15], { x: 24 + p * 1.2, z: -2 + p * 1.2, ry: Math.PI / 4, clip: w < 1 ? ['z_walk', f * 1.1 + 8, true, null, [...mordida, w]] : mordida });
}

// ---------- abertura nova (14/12, Bruno: "remova o som de susto, chama a atenção mas incomoda; algo melhor, único, animação profissional";
// "não copie a antiga; o mesmo vale para cenário, animação e posição de câmera") ----------
// Ideia da marca: no meio do apocalipse, quem lê o manual passa a noite vivo. Nada do take antigo: cenário = "Acampamento na mata" do catálogo
// (cenario.sb_acampamentoMata, aprovado), à noite; câmera de cinema (perspectiva, baixa, atrás do fogo, deslizando de lado); o personagem fixo
// sentado no chão (s_sitground) lendo o livro do jogo (w_bookhand + s_read) à luz da fogueira; ao fundo, entre as árvores, um zumbi passa em
// silhueta sem vê-lo. Sem vermelho, sem grito, sem tremor, sem clarão. Som: assets/base/abertura-fogueira.wav (pipeline/abertura_som.py).
// Uso no episódio, ANTES de montar o cenário dele:  await prepararAbertura(); window.EP.abertura = aberturaFogueira;
let _AB = null;
const AB0 = 900;                                                                 // canto do mundo onde o acampamento mora (longe de qualquer cenário)
export async function prepararAbertura() {
  if (_AB) return; const [CE, TL, ST, CN] = await Promise.all([import('./cena.js'), import('./tiles.js'), import('./sets.js'), import('./cenarios.js')]);
  const ler = u => fetch(u).then(r => r.json()), cat = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
  const cena = await ler('./assets/sandbox/acampamentoMata.cena.json'); cena.objetos = cena.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete cena.clima;
  const mapa = await CE.montarSandbox(cena, cat, { x: AB0, z: AB0 }); TL.modoFP(false); mapa.C.G.visible = false;   // o cenário do episódio volta a ser montado no modo normal
  const G = prop(new THREE.Group());                                             // luzes: só contam enquanto o grupo está visível
  const fogo = new THREE.PointLight('#ff8a30', 0, 9, 1.2), lua = new THREE.DirectionalLight('#8fa6e0', 0), frio = new THREE.AmbientLight('#2c3a58', 0); G.add(fogo, lua, lua.target, frio);
  const livro = PZ.propMesh('w_bookhand', 'bookred'); livro.material.side = THREE.DoubleSide;   // pegada do livro medida no teaser (capa3d.js 'diario')
  livro.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1)));
  const LV = prop(new THREE.Group(), S.pz.bones.Bip01_Prop2); LV.add(livro);
  const lenha = ST.FIRE.children.filter(o => o.isMesh && /Icosahedron|Cylinder/.test(o.geometry.type));   // pedras e gravetos feitos à mão do efeito: a cena já tem a fogueira do jogo (regra 14)
  _AB = { mapa, G, fogo, lua, frio, LV, TL, ST, CN, lenha, nevoa: new THREE.Fog('#0a0f1c', 7, 30) };
}
const AB = { fogo: [AB0 + 20.1, AB0 + 21.1], ele: [AB0 + 19.05, AB0 + 22.35] };  // ladrilhos da cena: fogueira (g11) e o lugar dele, ao lado do tronco-banco
export function aberturaFogueira(f, dur, ctx) {
  const A = _AB; if (!A) return; const s = x => { x = clamp(x); return x * x * (3 - 2 * x); }, u = f / dur;
  if (!A.antes) { A.antes = Object.values(S.pz.meshes).map(m => [m, m.visible]); A.antes.forEach(([m]) => { if (m.userData.extra) m.visible = false; }); if (S.pz.meshes.pack) S.pz.meshes.pack.visible = true;   // personagem padrão: sem as peças que o episódio veste
    A.fog0 = scene.fog; A.lenha.forEach(o => { o.visible = false; }); }
  A.mapa.C.show(); A.G.visible = A.LV.visible = true; scene.fog = A.nevoa; light('dark'); hemi.intensity = .3; sun.intensity = 0;
  const [fx, fz] = AB.fogo, [ex, ez] = AB.ele, treme = .5 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .2 * Math.sin(f * 4.1 + 2);
  A.ST.fire(fx, fz, f); A.fogo.position.set(fx, .55, fz); A.fogo.intensity = 6 + .9 * treme; A.frio.intensity = 1.1;
  A.lua.position.set(ex - 9, 10, ez + 9); A.lua.target.position.set(ex, 0, ez); A.lua.intensity = 1.3;                // luar frio por trás: recorta árvores e a silhueta
  // ele: sentado no chão, virado para o fogo, lendo; no fim levanta os olhos do livro (ouviu algo na mata)
  pose(S, { x: ex, z: ez, ry: U.face(ex, ez, fx, fz), clip: ['s_sitground', 20 + f * .5, true, ['s_read', 24 + f * .4, true]] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
  // zumbi do jogo ao fundo, entre as árvores: atravessa devagar, em silhueta, sem olhar para ele
  const zx = ex - 2.0 - u * .9, zz = ez + 3.8 - u * .5; pose(Z[6], { x: zx, z: zz, ry: Math.PI / 3 + Math.PI, clip: ['z_walk2', f * .8, true] });
  // câmera de cinema: baixa, do outro lado do fogo; desliza de lado e fecha um pouco (chamas e brasas passam na frente = profundidade)
  const k = s(u), olho = { x: fx + 2.0 + k * .28, y: .95, z: fz - 1.4 + k * .2 }, alvo = { x: ex, y: .72, z: ez };
  ctx.cam(fx, fz, 6, 1); livre(olho, alvo, lerp(40, 36, k)); A.TL.fpCamera(camP);
}
aberturaFogueira.fim = () => { const A = _AB; if (!A || !A.antes) return; A.antes.forEach(([m, v]) => { m.visible = v; }); A.antes = null; A.lenha.forEach(o => { o.visible = true; }); scene.fog = A.fog0; livre(null); A.mapa.C.G.visible = false; A.ST.FIRE.visible = false; };   // devolve o mundo do episódio (ep3d.js chama depois da abertura)
aberturaFogueira.semSusto = true;   // ep3d.js: desliga a vinheta vermelha do susto; build.py: troca scare.wav por abertura-fogueira.wav

// ---------- moscas: pontos escuros em órbita, cada um no seu ritmo. zera() no começo de cada quadro ----------
export function moscas(max = 36) {
  const M = Array.from({ length: max }, () => prop(new THREE.Mesh(new THREE.SphereGeometry(.013, 5, 4), new THREE.MeshBasicMaterial({ color: '#0c0b09' })))); let n = 0;
  const f_ = (x, z, f, q = 14, r = .8) => { for (let i = 0; i < q && n < M.length; i++, n++) { const m = M[n], v = .13 + (i % 5) * .035, a = f * v * (i % 2 ? 1 : -1) + i * 2.4, s = r * (.35 + (i % 4) * .22);
    m.visible = true; m.position.set(x + Math.cos(a) * s + Math.sin(f * .41 + i) * .09, .45 + (i % 6) * .13 + Math.sin(f * .33 + i * 1.7) * .1, z + Math.sin(a * 1.13) * s * .8); } };
  f_.zera = () => { n = 0; }; return f_;
}

// ---------- grama rala (04/12, Jose: "leves detalhes de grama, ao invés do chão liso"): capins baixos do jogo espalhados por igual ----------
const CAPIM = [16, 17, 18, 19, 20, 21].map(n => 'blends_grassoverlays_01_' + n).concat(['d_generic_1_21']);
export function gramaLeve(C, i0, j0, i1, j1, fora = () => false, passo = 1.55) {
  let n = 0; for (let j = j0; j <= j1; j += passo) for (let i = i0; i <= i1; i += passo, n++) {
    const a = i + ((n * 37) % 17) / 17 * .8 - .4, b = j + ((n * 53) % 13) / 13 * .8 - .4; if ((n * 7) % 10 < 2 || fora(a, b)) continue;
    C.placa(CAPIM[(n * 5) % CAPIM.length], a, b, { fz: .08 }); }
}

// ---------- cheiro: nuvens baixas esverdeadas que saem da pilha e chegam ao personagem ----------
export function cheiro(puff, de, ate, f, k = 1) {
  for (let i = 0; i < 8; i++) { const t = (f + i * 7) % 56, u = t / 56;
    puff(lerp(de.x, ate.x, u * .9) + Math.sin(i * 2.1) * .35, .25 + u * 1.15, lerp(de.z, ate.z, u * .9) + Math.cos(i * 1.7) * .3, t, { n: 2, seed: i + 2, life: 56, size: .22 + .12 * u, rise: .25, color: '#8b9c3e', op: .34 * k }); }
}

// ---------- fogueira de pedras + marca de cinzas (jogo: camping_01_6 apagada, _4 acesa; floors_burnt_01_1 = o que sobra do corpo queimado) ----------
export function fogueiraCadaveres(C, i, j) {
  const pega = fn => { const antes = new Set(C.G.children); fn(); return C.G.children.filter(m => !antes.has(m)); };
  const apagada = pega(() => C.placa('camping_01_6', i, j)), acesa = pega(() => C.placa('camping_01_4', i, j));
  const cinzas = pega(() => C.chao('floors_burnt_01_1', i, j, i, j, { y: .045, decalque: 1.5 }));
  const mostra = (l, v) => l.forEach(m => { m.visible = v; });
  return { estado(s) { mostra(apagada, s === 'apagada'); mostra(acesa, s === 'acesa'); mostra(cinzas, s === 'cinzas'); }, cinzas: v => mostra(cinzas, v) };
}

// ---------- arremesso do JOGO (04/12, Jose: "desproporção e nem perto de fidedigno"): thrower s_throwwin + corpo z_thrownwin, mesma origem e
// rumo; o movimento (altura e distância) é o dos próprios clipes. O obstáculo fica ATRÁS de quem arremessa (ele gira e joga). d = corpo à frente.
// O CORPO NÃO leva apoiar(): grudar no chão a cada quadro tirava o voo (04/12: "não pega altura"). Só sobe se algo entrar no chão.
export function arremessoCorpo(corpoZ, f, p, ry, d = .3) {
  pose(S, { x: p.x, z: p.z, ry, clip: ['s_throwwin', f, false] }); S.bat.visible = false; S.hammer.visible = false; PZ.apoiar(S, 0);
  pose(corpoZ, { x: p.x + Math.sin(ry) * d, z: p.z + Math.cos(ry) * d, ry, clip: ['z_thrownwin', f, false] }); corpoZ.g.position.y = 0; PZ.sync(corpoZ);
  corpoZ.g.position.y = Math.max(0, -PZ.contatoMin(corpoZ)); PZ.sync(corpoZ); corpoZ.userData = {}; }

// ---------- sentado na beirada: o quadril vai para o ponto pedido e a nádega fica na altura do colchão (nunca dentro da cama) ----------
const _v = new THREE.Vector3();
export function sentarNaBeirada(f, alvo, ry, altura) {
  pose(S, { x: alvo.x, z: alvo.z, ry, clip: ['s_satchair', f, true, ['s_satwipehead', f, true]] }); S.bat.visible = false; S.hammer.visible = false; S.g.position.y = 0; PZ.sync(S);
  S.pz.bones.Bip01_Pelvis.getWorldPosition(_v); S.g.position.x += alvo.x - _v.x; S.g.position.z += alvo.z - _v.z; S.g.position.y = altura - (_v.y - PZ.CONTATO.nadega); PZ.sync(S); S.userData = {}; }

// ---------- armadilhas do jogo (05/12, EP36): sprites constructedobjects_01, pares aberta/fechada de TrapDefinition.lua ----------
export function armadilhaJogo(C, tipo, i, j) {
  const [aberta, fechada] = { caixote: [2, 3], caixa: [4, 5], gaiola: [8, 9], gravetos: [13, 12], laco: [16, 17] }[tipo];
  const a = C.placa('constructedobjects_01_' + aberta, i, j), b = C.placa('constructedobjects_01_' + fechada, i, j), x = b.position.x;
  const t = { i, j, p: C.at(i, j), set(f = false) { a.visible = !f; b.visible = f; return t; }, off() { a.visible = b.visible = false; }, treme(k) { b.position.x = x + k; } };
  return t;
}

// ---------- item do jogo no chão: respeita a profundidade (quem está na frente tampa); puxado para a câmera só o bastante ----------
export const PARA_CAM = new THREE.Vector3(1, .82, 1).normalize().multiplyScalar(.8);
export function iconeChao(nome, s = .55) { const m = prop(PZ.icon3d(nome, s)); m.material.depthTest = true; m.material.alphaTest = .05; m.renderOrder = 3; return m; }
export function noChao(m, C, i, j, y = .3, k = 1) { const p = C.at(i, j); m.visible = k > .01; m.position.set(p.x, y, p.z).add(PARA_CAM); m.material.opacity = clamp(k); m.material.transparent = true; return m; }

// ---------- bicho chegando aos pulinhos de (i0, j0) até (i1, j1) entre os momentos a e b (0..1 da cena); true = chegou ----------
export const pulinho = (t, h = .22) => Math.abs(Math.sin(t * Math.PI)) * h;
export function bichoVem(m, C, k, a, b, i0, j0, i1, j1) { if (k < a) { m.visible = false; return false; } const u = clamp((k - a) / (b - a)); noChao(m, C, lerp(i0, i1, u), lerp(j0, j1, u), .3 + (u < 1 ? pulinho(u * 4) : 0)); return u >= 1; }
// sombra redonda sob o bicho; chamar o retorno no fim de cada quadro
export function sombraBicho(m) {
  const s = prop(new THREE.Mesh(new THREE.CircleGeometry(.2, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: .32, depthWrite: false }))); s.renderOrder = 1;
  return () => { s.visible = m.visible && m.position.y < .9; if (s.visible) { s.position.copy(m.position).sub(PARA_CAM); s.position.y = .04; } };
}

// ---------- personagem some aos poucos (o: 1 = inteiro, 0 = sumido); chamar com 1 no começo de cada quadro ----------
export function sumirAosPoucos(h, o) { h.g.traverse(m => { if (!m.material) return; [].concat(m.material).forEach(x => { x.userData.op ??= [x.transparent, x.opacity]; const [t, v] = x.userData.op; x.transparent = o < 1 || t; x.opacity = v * o; }); }); }

// ---------- EP38 (06/12): abate. Gancho = sprite do jogo crafted_04_120; vaca pendurada = clipe Cow_OnHook; esqueleto = malha Cow_Skeleton (extraídos do jogo). ----------
// sangue no chão = as manchas do jogo (assets/tiles/blood_floor_*: 64×32 px = um ladrilho no tamanho 1x), deitadas no piso com a mesma
// projeção dos ladrilhos (tiles.js). Antes (v1) era um disco vermelho feito à mão. m.crescer(k), k = 0..1: as manchas aparecem uma a uma,
// da pequena à grande, como o sangue escorrendo; m.visible liga e desliga tudo.
const SANGUE = [['blood_floor_small_03', 0, 0], ['blood_floor_small_06', .28, -.12], ['blood_floor_med_02', -.22, .1], ['blood_floor_med_05', .1, .26],
  ['blood_floor_large_01', -.05, -.05], ['blood_floor_large_03', .34, .18], ['blood_floor_large_05', -.3, -.22]];
const KS = Math.SQRT2 / 64, DS = new THREE.Vector3(1, .82, 1).normalize(), RS = new THREE.Vector3(1, 0, -1).normalize(), US = new THREE.Vector3(0, 1, 0).addScaledVector(DS, -DS.y).normalize();
function manchaGeo() { const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), p = g.attributes.position, uv = g.attributes.uv, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); uv.setXY(i, (32 + v.dot(RS) / KS) / 64, 1 - (16 - v.dot(US) / KS) / 32); } return g; }
function manchaTex(n) { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter;
  const pr = new Promise(res => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; res(); }; im.onerror = () => { console.warn('tile ausente: ' + n); res(); }; im.src = './assets/tiles/' + n + '.png'; });
  if (window.__TILES) window.__TILES.push(pr); return t; }
export function pocaSangue(x, z, k = 1) {
  const g = new THREE.Group(), geo = manchaGeo();
  SANGUE.forEach(([n, dx, dz], i) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: manchaTex(n), color: '#b8b8b8', transparent: true, alphaTest: .05, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 - i * .1 }));
    m.position.set(dx * k, .03 + i * .001, dz * k); m.scale.setScalar(Math.max(.6, k)); m.renderOrder = 3; g.add(m); });
  g.position.set(x, 0, z); g.crescer = f => g.children.forEach((m, i) => { m.visible = f >= i / SANGUE.length; }); g.crescer(1); prop(g); return g;
}
