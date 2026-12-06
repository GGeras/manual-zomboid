// ANIMAÇÕES E EFEITOS DOS EPISÓDIOS (04/12, regra do Jose): o que é criado ou mudado durante a edição de um vídeo mora aqui
// (ou em AJUSTE_CLIP no pz.js), entra no catálogo e sobe à Central "para revisão", com antes e depois, no render FINAL.
// Cada função tem uma linha em ANIMACOES (o catalogo.py lê essa lista; a prévia é o trecho do episódio de exemplo).
// Regra do arquivo: mudou a função = o hash muda = o item volta para "a revisar".
import { pose, light, Z, S, PZ, U, THREE, prop } from './engine.js';
const { clamp, lerp, easeOut } = U;

// nome, onde ver (ep, cena, trecho em fração da cena; cena -1 = a abertura antes da 1ª frase) e quando usar
export const ANIMACOES = {
  aberturaZumbi: { nome: 'Abertura padrão do canal, fluida: zumbi no vermelho avança na câmera', ep: '33', cena: -1, uso: 'primeiro segundo de todo vídeo (mesmo take, nunca com o cenário do episódio)' },
  moscas: { nome: 'Moscas em volta de cadáveres', ep: '33', cena: 4, uso: 'perigo de cadáveres (cad-moscas)' },
  gramaLeve: { nome: 'Grama rala sobre o chão liso', ep: '33', cena: 0, de: .1, ate: .6, uso: 'quintal e áreas abertas' },
  cheiro: { nome: 'Cheiro: nuvens esverdeadas até o personagem', ep: '33', cena: 1, uso: 'mau cheiro de cadáveres' },
  arremessoCorpo: { nome: 'Jogar cadáver por cima da cerca ou pela janela (par de animações do jogo)', ep: '33', cena: 7, de: .3, ate: 1, uso: 'throwBodyOverFence / throwBodyOutWindow' },
  sentarNaBeirada: { nome: 'Sentado na beirada da cama', ep: '33', cena: 6, uso: 'sem sono / mal-estar no quarto, sem entrar na cama' },
  fogueiraCadaveres: { nome: 'Fogueira de pedras com cadáveres, marca de cinzas e limpeza', ep: '33', cena: 11, uso: 'queimar na fogueira; a marca fica no chão até Limpar Cinzas (cad-marca)' },
  armadilhaJogo: { nome: 'Armadilhas do jogo no chão (aberta, fechada e tremendo com o bicho preso)', ep: '36', cena: 1, uso: 'armadilhas (arm-tipos, arm-barulho)' },
  iconeChao: { nome: 'Item do jogo como objeto no chão (bicho, isca), respeitando a profundidade', ep: '36', cena: 2, uso: 'bicho ou item sem modelo 3D' },
  bichoVem: { nome: 'Bicho chegando aos pulinhos, com sombra', ep: '36', cena: 3, uso: 'animais pequenos indo à isca' },
  ganchoAcougueiro: { nome: 'Gancho de Açougueiro (estrutura de tábuas com o gancho de ferro)', ep: '38', cena: 2, uso: 'abate: animal pendurado para esquartejar (aba-gancho-receita)' },
  pocaSangue: { nome: 'Poça de sangue no chão', ep: '38', cena: 8, uso: 'sangue que escorre sem balde (aba-sangue)' },
  esqueletoSangrento: { nome: 'Esqueleto sangrento do animal esquartejado', ep: '38', cena: 9, uso: 'depois de esquartejar (aba-esqueleto)' },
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

// ---------- EP38 (06/12): abate. Elementos NOVOS (sem sprite/modelo extraído do jogo): gancho, poça de sangue e esqueleto. Proporção ao modelo do animal (escala do EP16). ----------
const MAT = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const BX = (g, w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MAT(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
// Gancho de Açougueiro: dois postes de tábua, viga no alto e o gancho de ferro pendurado (ponta do gancho em y = 1.9 - 0.18). Devolve o grupo; o gancho fica em g.userData.ponta.
export function ganchoAcougueiro(x, z, ry = 0) {
  const g = new THREE.Group(), WD = '#8a6a45', IR = '#3c3f44';
  [-1, 1].forEach(s => BX(g, .14, 2.3, .14, WD, s * 1.1, 1.15, 0));
  BX(g, 2.5, .16, .16, WD, 0, 2.3, 0);
  [-1, 1].forEach(s => { const b = BX(g, .08, .7, .08, WD, s * .85, 2.0, 0); b.rotation.z = s * .7; });   // mãos-francesas
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .45, 8), MAT(IR, .5)); c.position.set(0, 2.05, 0); g.add(c);          // corrente
  const gancho = new THREE.Mesh(new THREE.TorusGeometry(.17, .03, 8, 14, Math.PI * 1.45), MAT(IR, .5)); gancho.position.set(0, 1.72, 0); gancho.rotation.z = -Math.PI * .55; g.add(gancho);
  g.position.set(x, 0, z); g.rotation.y = ry; g.userData.ponta = new THREE.Vector3(0, 1.72, 0); prop(g); return g;
}
// poça de sangue achatada no chão; k = 0..1 cresce
export function pocaSangue(x, z, k = 1) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(.6, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#5a0d12', transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.position.set(x, .05, z); m.scale.set(Math.max(.01, k), 1, Math.max(.01, k) * .8); m.renderOrder = 3; prop(m); return m;
}
// esqueleto sangrento de quadrúpede pendurado: coluna, costelas, crânio, patas (caixas de osso com manchas)
export function esqueletoSangrento(x, z, ry = 0) {
  const g = new THREE.Group(), O = '#d8cfb8', R = '#7a1a1f';
  BX(g, 1.3, .1, .1, O, 0, 1.0, 0);
  for (let i = 0; i < 6; i++) [-1, 1].forEach(s => { const r = BX(g, .05, .5, .05, i % 2 ? O : R, -.5 + i * .2, .76, s * .12); r.rotation.x = s * .25; });
  BX(g, .32, .22, .2, O, .8, 1.02, 0); [[-.55, -.14], [-.55, .14], [.45, -.14], [.45, .14]].forEach(([a, b]) => BX(g, .05, .62, .05, O, a, .5, b));
  g.position.set(x, 0, z); g.rotation.y = ry; prop(g); return g;
}
