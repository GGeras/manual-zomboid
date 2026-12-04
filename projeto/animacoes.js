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
