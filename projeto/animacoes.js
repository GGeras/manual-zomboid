// ANIMAÇÕES E EFEITOS DOS EPISÓDIOS (04/12, regra do Jose): o que é criado ou mudado durante a edição de um vídeo mora aqui
// (ou em AJUSTE_CLIP no pz.js), entra no catálogo e sobe à Central "para revisão", com antes e depois, no render FINAL.
// Cada função tem uma linha em ANIMACOES (o catalogo.py lê essa lista; a prévia é o trecho do episódio de exemplo).
// Regra do arquivo: mudou a função = o hash muda = o item volta para "a revisar".
import { pose, light, Z, S, PZ, U, THREE, prop, hemi, sun, scene, livre, camP, cam } from './engine.js';
const { clamp, lerp, easeOut } = U;

// nome, onde ver (ep, cena, trecho em fração da cena; cena -1 = a abertura antes da 1ª frase) e quando usar
// ---------- apoio no chão (EP52): o ponto mais baixo da malha animada encosta no piso, a cada quadro ----------
//   const apoia = apoiaNoChao([g1, g2]);  ... a cada quadro, depois de animar: apoia()
export function apoiaNoChao(grupos) { const L = grupos.filter(Boolean), p = new THREE.Vector3();
  return () => L.forEach(g => { g.updateMatrixWorld(true); let y = Infinity;
    g.traverse(m => { if (!m.isMesh) return; const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); if (m.isSkinnedMesh) m.applyBoneTransform(i, p); y = Math.min(y, p.applyMatrix4(m.matrixWorld).y); } });
    if (y < Infinity) g.position.y -= y; }); }
export const ANIMACOES = {
  apoiaNoChao: { nome: 'Bicho apoiado no chão: o ponto mais baixo da malha animada encosta no piso (rato não afunda)', ep: '52', cena: 7, uso: 'animais com clipe de repouso em qualquer cenário' },
  aberturaZumbi: { nome: 'Abertura antiga do canal (até o EP45), fluida: zumbi no vermelho avança na câmera', ep: '33', cena: -1, uso: 'primeiro segundo de todo vídeo (mesmo take, nunca com o cenário do episódio)' },
  aberturaFogueira: { nome: 'Abertura padrão do canal desde 14/12 (v14, decisão do Bruno) "Noite na mata": 2 s de ambientação no acampamento vivo (geral com mata, lago e lua + fogo; bichos do jogo, vento, faíscas, fumaça, vaga-lumes, zumbis na neblina) e o manual que fecha e abre no episódio', ep: '46', cena: -1, uso: 'abertura dos vídeos de dicas, sem som de susto: await prepararAbertura(); window.EP.abertura = aberturaFogueira; OFF: 2.0 no cfg' },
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
  luzSandbox: { nome: 'Luz e sombra da Sandbox no vídeo: piso e parede recebem a luz da cena e a sombra real do personagem e dos objetos (céu do cômodo + sol)', ep: '46', cena: 0, uso: 'cenas internas com cenário em sprite (casaDentro etc.): troca o chapado pela luz da Sandbox' },
  setaObjeto: { nome: 'Seta âmbar balançando em cima do objeto de que a fala trata, seguindo-o na tela', ep: '46', cena: 0, uso: 'objeto pequeno no quadro do celular (pote na bancada, item na mesa)' },
  pesAcimaModais: { nome: 'Câmera desce o que falta para os pés do personagem nunca ficarem atrás das modais (raiz acima de y 1248)', ep: '46', cena: 5, uso: 'padrão de todo episódio com modais na faixa de baixo (H.modal): chamar a cada quadro depois da tomada' },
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

// ---------- abertura nova, v3 (14/12, Bruno: "sem som de susto"; "não copie a antiga: cenário, animação e câmera novos"; v1 "pobre, sem
// ambientação, ângulo de câmera, bons elementos 3D e transição"; v2 "direção errada: no máximo 2 s, foco total em ambientação, esqueça
// movimentos, ações e reações") ----------
// "NOITE NA MATA": 2 s de ambientação pura no "Acampamento na mata" do catálogo (cenario.sb_acampamentoMata). Ninguém age: ele lê parado,
// os zumbis estão imóveis na borda da luz. O que vive é o lugar: fogo e brasas, lampião do abrigo, luar frio, neblina passando, estrelas.
//   1 GERAL  do alto, entre as árvores: o acampamento aceso no meio da mata escura (câmera quase parada, descendo devagar)
//   2 FOGO   rente ao chão, por entre as chamas: ele lendo o manual, as silhuetas na neblina atrás
// e a transição da marca: a capa do manual toma a cena queimando a partir da fogueira e queima de novo para mostrar o episódio (abQueima).
// Uso no episódio, ANTES de montar o cenário dele:  await prepararAbertura(); window.EP.abertura = aberturaFogueira;   e OFF: 2.0 no cfg
// (a duração vem do OFF; o som assets/base/abertura-fogueira.wav, de pipeline/abertura_som.py, é montado para 2,0 s).
let _AB = null;
const AB0 = 900, AB_CORTE = .54, AB_FECHA = 10, AB_ABRE = 15;   // canto do mundo do acampamento; cortes (fração); quadros do manual fechando / abrindo
// AB_ABRE = fim da transição: o ep-core.js segura título e modais até __INTRO + 15 quadros (window.__TRANS_END); mudou aqui, muda lá (EP.transicao)
// e o portão pipeline/tela.mjs reprova título/modal visível com a capa (#abManual) na tela.
const _R = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // sorteio fixo por índice: cada partícula tem o seu ritmo
export async function prepararAbertura() {
  if (_AB) return; const [CE, TL, ST, CN, CEU] = await Promise.all([import('./cena.js'), import('./tiles.js'), import('./sets.js'), import('./cenarios.js'), import('./ceu.js')]);
  const ler = u => fetch(u).then(r => r.json()), cat = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
  const cena = await ler('./assets/sandbox/acampamentoMata.cena.json'); cena.objetos = cena.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete cena.clima;
  cena.paredes.forEach(p => { p.tex = 'tabua_escura'; });   // v13 (Bruno: "troque a parede para outra do tema que funcione"): a tora do jogo tem pontas salientes desenhadas para a vista isométrica e não fecha a quina em 3D; a tábua escura do jogo (location_shop_bargNclothes_01) é lisa e as duas faces se encontram sem peça de quina
  // v4 (Bruno: "cenário liso, vazio, sem clima, sem iluminação, sem objetos"; "põe telhado no abrigo"): o acampamento de quem mora ali.
  // v5 (Bruno: "falta telhado 3D"; "personagem sentado no banco"; "objetos randomizados e jogados: revise a lógica e a posição"):
  // cada coisa no lugar onde quem mora ali deixaria. Malhas do jogo do catálogo; o que está "no banco" fica na altura do assento.
  // v6 (Bruno: "preciso de um cenário mais vivo"): o lugar vive sem ninguém agir. Ele senta de costas para a mata (o fundo do plano 2 deixa de
  // ser a parede do abrigo); o plano geral olha para o norte, com o abrigo num canto, a mata e a lua ao fundo; os bichos do cenário ganham o
  // clipe do jogo; vento nas árvores, faíscas, fumaça, vapor da panela, vaga-lumes, mariposas no lampião, capim nas bordas da clareira.
  const obj = (item, x, z, o = {}) => cena.objetos.push({ uid: 'ab' + cena.objetos.length, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
  const mv = (uid, p) => Object.assign(cena.objetos.find(o => o.uid === uid) || {}, p);
  cena.objetos = cena.objetos.filter(o => !/mug_metal|bag_duffel/.test(o.item));
  // v7 (Bruno: "sentado bugado, sem encosto"; "banco feito à mão"): os bancos em caixa pintada saem; entram o modelo 3D do próprio sprite do jogo
  // (moveis3d.json): cadeira de madeira com encosto para ele, de frente para o fogo e de costas para a mata, e o banco de tábua junto do abrigo
  cena.objetos = cena.objetos.filter(o => !/^g1[45]$/.test(o.uid)); mv('g16', { x: 22.4, z: 22.7 }); mv('g17', { x: 19.0, z: 22.3 });
  mv('g48', { x: 23.7, z: 20.3, giro: [0, 110, 0] }); mv('g47', { x: 16.2, z: 21.9, giro: [0, 40, 0] });   // guaxinim rondando a caixa térmica; coelho na beira da clareira
  mv('g44', { x: 21.9, z: 10.2, giro: [0, 20, 0] }); mv('g45', { x: 23.3, z: 10.9, giro: [0, 150, 0] }); mv('g46', { x: 22.7, z: 11.8, giro: [0, 60, 0] });   // cervos na borda norte da mata
  [ // ao lado da cadeira dele: a caneca e o taco no chão, à mão
    ['objeto.mug_metal', 19.0, 22.45], ['objeto.baseballbat', 20.22, 22.5, { giro: [0, 8, 0] }],   // v8: o taco ao lado da cadeira, no sentido em que ele está sentado, cabo para trás
    // no banco do abrigo: lampião e cantil; outro lampião ao lado da porta
    ['objeto.lantern_hurricane', 17.25, 19.08, { y: .47 }], ['objeto.canteenclay_ground', 16.5, 19.08, { y: .47 }], ['objeto.lantern_hurricane', 15.8, 18.3],
    // cozinha: junto da panela e do banco dele
    ['objeto.cooler_ground', 22.3, 21.6, { giro: [0, 90, 0] }], ['objeto.canopendogfood', 21.6, 21.2], ['objeto.cancloseddogfood', 21.85, 21.4], ['objeto.firewoodbundle', 22.7, 19.7, { giro: [0, 30, 0] }],
    // energia e ferramentas: encostados na parede leste do abrigo, em fila
    ['modelo.generator', 18.75, 15.4, { giro: [0, 90, 0] }], ['objeto.gascan_ground', 18.6, 16.45], ['objeto.toolbox_ground', 18.6, 17.2, { giro: [0, 90, 0] }],
    // dormir: junto da barraca (x 12, z 21)
    ['objeto.sleepingbag_rolled_green', 13.1, 21.3, { giro: [0, 90, 0] }], ['objeto.bag_duffel', 13.0, 22.4, { giro: [0, 90, 0] }], ['objeto.firstaidkit_camping', 13.6, 22.9],
    // caça: o rifle e o crânio junto da mesa de limpar caça (x 22, z 12)
    ['objeto.huntingrifle', 21.5, 12.9, { giro: [0, 90, 0] }], ['objeto.deerstag_skull', 23.9, 12.9],
    // a mata fecha em volta e a estrada abandonada passa ao fundo
    ['veiculo.car_pickupburnt', 10.4, 26.2, { w: 2, d: 5, rot: 1, giro: [0, 14, 0] }], ['veiculo.car_smallcar_burnt', 26.8, 26.4, { w: 2, d: 5, giro: [0, -20, 0] }],
    ['vegetacao.arvore_virginiapine_normal', 15.2, 25.6], ['vegetacao.arvore_canadianhemlock_normal', 17.6, 28.2], ['vegetacao.arvore_americanholly_xl', 11.6, 23.4],
    ['vegetacao.arvore_riverbirch_normal', 25.2, 19.4], ['vegetacao.arvore_virginiapine_normal', 19.4, 11.2], ['vegetacao.arvore_canadianhemlock_normal', 11.6, 12.6], ['vegetacao.arvore_dogwood_normal', 25.0, 12.0],
    ['vegetacao.arvore_virginiapine_normal', 20.6, 13.0], ['vegetacao.arvore_canadianhemlock_normal', 23.9, 8.6], ['vegetacao.arvore_virginiapine_normal', 17.4, 9.4], ['vegetacao.arvore_redmaple_xl', 21.6, 7.4],
    ['objeto.ARBUSTO', 16.6, 24.4], ['objeto.ARBUSTO', 23.4, 24.8], ['objeto.ARBUSTO', 11.8, 17.4], ['objeto.ARBUSTO', 24.6, 13.4], ['objeto.ARBUSTO', 18.2, 11.6], ['objeto.ARBUSTO', 25.2, 22.6]].forEach(a => obj(...a));
  for (let i = 0; i < 34; i++) { const lado = i % 4, t = _R(i + 60), e = _R(i + 61) * 1.1;   // capim solto nas bordas da clareira (x 11–24, z 12–23), não no meio
    const [x, z] = lado === 0 ? [11 + t * 13, 23.2 + e] : lado === 1 ? [24 + e, 13 + t * 10] : lado === 2 ? [19 + t * 5.5, 11.4 + e] : [19.5 + t * 4.5, 23.2 + e * 1.6];
    obj('objeto.grasstuft', x, z, { giro: [0, Math.round(_R(i + 62) * 360), 0] }); }
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + .2; obj('objeto.stone', 19.6 + Math.cos(a) * .5, 20.6 + Math.sin(a) * .5, { giro: [0, Math.round(_R(i + 90) * 360), 0] }); }   // fogueira: roda de pedras do jogo
  [[-.1, .06, 20], [.09, -.05, 95], [.02, .1, 150]].forEach(([dx, dz, g]) => obj('objeto.firewood', 19.6 + dx, 20.6 + dz, { y: .06, giro: [0, g, 0] }));   // e lenha do jogo cruzada no meio
  // chão da mata (v7, "ambiente liso"): pedras, cogumelos, galhos, gravetos, pinhas e lenha, malhas do jogo, espalhados fora do miolo da clareira
  const CHAO = ['stone', 'flatstone', 'mushroomgeneric1', 'mushroomgeneric3', 'mushroomgeneric5', 'mushroomsbutton', 'largebranch', 'largebranch_broken', 'twigs', 'woodenstick_broken', 'pinecone', 'stone', 'twigs', 'acorn_ground'];
  for (let i = 0; i < 70; i++) { const x = 9 + _R(i + 200) * 18, z = 8 + _R(i + 201) * 21, miolo = x > 13 && x < 22.5 && z > 13.5 && z < 22.2, perto = Math.hypot(x - 19.6, z - 20.6) < 1.6 || Math.hypot(x - 19.6, z - 22.6) < 1.1;
    if (perto || (miolo && _R(i + 202) < .8)) continue; obj('objeto.' + CHAO[i % CHAO.length], x, z, { giro: [0, Math.round(_R(i + 203) * 360), 0] }); }
  const mapa = await CE.montarSandbox(cena, cat, { x: AB0, z: AB0 }), C = mapa.C; C.semConferir = true; C.abertura = true;   // abertura aprovada (14/12): a direção dos sprites dela não volta em cada inspeção
  // capim baixo, médio e alto, plantas rasteiras, pedras e folhas caídas (sprites do jogo, cenarios.js enfeita) e a mata fechando em volta (borda)
  const clareira = (i, j) => i > 11.5 && i < 23.8 && j > 12.3 && j < 23.2, abrigo = (i, j) => i > 12 && i < 18.6 && j > 13.2 && j < 18.4;
  CN.enfeita(C, [6, 5.5, 31, 32], { n: 300, seed: 11, folhas: 70, livre: (i, j) => clareira(i, j) || j < 5 || (i > 20.9 && i < 22.5 && j > 23 && j < 27) });
  CN.enfeita(C, [11.5, 12.3, 23.8, 23.2], { n: 20, seed: 47, folhas: 16, livre: (i, j) => abrigo(i, j) || (i > 18.4 && j > 21) || Math.hypot(i - 19.6, j - 20.6) < 2.3 || Math.hypot(i - 19.6, j - 22.6) < 1.2 });
  CN.borda(C, [8.5, 6.5, 28.5, 29.5], { seed: 5, passo: 2.6, aberto: (i, j) => (j > 24 && i > 19 && i < 25.5) || (j < 8 && i > 18 && i < 26) });
  TL.modoFP(false); C.G.visible = false;   // o cenário do episódio volta a ser montado no modo normal
  const cadeira = C.obj('furniture_seating_indoor_01_59', 19.6, 22.6, { m3d: true }), banco = C.obj('crafted_02_58', 16, 19, { m3d: true }), banco2 = C.obj('crafted_02_58', 21.3, 19.2, { m3d: true }); C.G.updateMatrixWorld(true);   // v10: banco de tábua do outro lado do fogo, de frente para ele
  { const b = new THREE.Box3().setFromObject(cadeira), c = b.getCenter(new THREE.Vector3()); cadeira.position.x += AB.fogo[0] - c.x; cadeira.position.z += AB.fogo[1] + 2.0 - c.z; }
  { const alvo = [AB.fogo[0] + 1.55, AB.fogo[1] - 1.05], b = new THREE.Box3(), c = new THREE.Vector3(); banco2.rotation.y += Math.atan2(alvo[0] - AB.fogo[0], alvo[1] - AB.fogo[1]) + Math.PI; banco2.updateMatrixWorld(true); b.setFromObject(banco2).getCenter(c); banco2.position.x += alvo[0] - c.x; banco2.position.z += alvo[1] - c.z; }   // v11: o banco perto do fogo, de frente para ele, inteiro no quadro   // a cadeira de frente para o fogo, a 2 m
  const G = prop(new THREE.Group());                                             // luzes: só contam enquanto o grupo está visível
  const fogo = new THREE.PointLight('#ff8a30', 0, 6.5, 1.6), lua = new THREE.DirectionalLight('#8fa6e0', 0), frio = new THREE.AmbientLight('#2c3a58', 0), lamp = new THREE.PointLight('#ffb060', 0, 6, 1.5), lamp2 = new THREE.PointLight('#ffc070', 0, 3.2, 1.4); G.add(fogo, lua, lua.target, frio, lamp, lamp2);
  fogo.castShadow = true; fogo.shadow.mapSize.set(1024, 1024); fogo.shadow.bias = -.004; fogo.shadow.radius = 5; fogo.shadow.camera.near = .15;   // o fogo projeta as sombras compridas do acampamento
  const livro = PZ.propMesh('w_bookhand', 'bookred'); livro.material.side = THREE.DoubleSide;   // pegada do livro medida no teaser (capa3d.js 'diario')
  livro.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1)));
  const LV = prop(new THREE.Group(), S.pz.bones.Bip01_Prop2); LV.add(livro);
  const lenha = ST.FIRE.children.filter(o => o.isMesh && /Icosahedron|Cylinder/.test(o.geometry.type));   // pedras e gravetos feitos à mão do efeito: a cena já tem a fogueira do jogo (regra 14)
  // camada de cinema (só na abertura): vinheta + a capa do MANUAL (couro com o emblema do canal), desenhada num canvas que queima
  const main = document.getElementById('main'), div = (css, pai = main) => { const d = document.createElement('div'); d.style.cssText = css; pai.appendChild(d); return d; };
  const vin = div('position:absolute;inset:0;pointer-events:none;z-index:30;display:none;background:radial-gradient(82% 64% at 50% 50%,rgba(0,0,0,0) 58%,rgba(0,0,0,.5) 100%)');
  const man = div('position:absolute;inset:0;pointer-events:none;z-index:60;display:none;perspective:2600px;overflow:hidden'); man.id = 'abManual';


  // v10 (Bruno: "transição simples/genérica, cara de ferramenta pronta"): a página do manual QUEIMA. Uma frente de brasa sai da fogueira e toma a
  // cena, deixando a capa do manual; no episódio a capa queima do meio para fora, em buracos de papel, com fagulhas subindo. Tudo desenhado
  // aqui (campo de ruído próprio, borda incandescente), nada de cortina ou virada de livro.
  const QW = 540, QH = 960, qc = document.createElement('canvas'); qc.width = QW; qc.height = QH; qc.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; man.appendChild(qc);
  const pag = document.createElement('canvas'); pag.width = QW; pag.height = QH; { const g = pag.getContext('2d'), r = g.createRadialGradient(QW / 2, QH / 2, 40, QW / 2, QH / 2, QH * .62); r.addColorStop(0, '#7a1418'); r.addColorStop(.62, '#3a0a0d'); r.addColorStop(1, '#180304'); g.fillStyle = r; g.fillRect(0, 0, QW, QH);
    const im = new Image(); im.src = './assets/logo/logo-emblema-1x1.png'; await new Promise(ok => { im.onload = im.onerror = ok; }); if (im.width) g.drawImage(im, QW / 2 - 215, QH / 2 - 215, 430, 430); }
  const QUEIMA = (() => { const h = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); }, sm = t => t * t * (3 - 2 * t);
    const vn = (x, y) => { const ix = Math.floor(x), iy = Math.floor(y), fx = sm(x - ix), fy = sm(y - iy); return lerp(lerp(h(ix, iy), h(ix + 1, iy), fx), lerp(h(ix, iy + 1), h(ix + 1, iy + 1), fx), fy); };
    const N = QW * QH, d0 = new Float32Array(N), d1 = new Float32Array(N); let a0 = 9, b0 = -9, a1 = 9, b1 = -9;
    for (let y = 0, i = 0; y < QH; y++) for (let x = 0; x < QW; x++, i++) { const n = .5 * vn(x / 90, y / 90) + .3 * vn(x / 34 + 7, y / 34 + 3) + .2 * vn(x / 11 + 19, y / 11 + 5);
      d0[i] = Math.hypot(x - QW * .08, (y - QH * .8) * .8) / QH + (n - .5) * .5; d1[i] = Math.hypot(x - QW * .5, (y - QH * .46) * .7) / QH * .55 + n * .75;
      a0 = Math.min(a0, d0[i]); b0 = Math.max(b0, d0[i]); a1 = Math.min(a1, d1[i]); b1 = Math.max(b1, d1[i]); }
    for (let i = 0; i < N; i++) { d0[i] = (d0[i] - a0) / (b0 - a0); d1[i] = (d1[i] - a1) / (b1 - a1); }
    return { d: [d0, d1], pg: pag.getContext('2d').getImageData(0, 0, QW, QH).data, g: qc.getContext('2d'), im: qc.getContext('2d').createImageData(QW, QH), W: QW, H: QH }; })();
  // v14 (Bruno: "revise a harmonia do restante da casa, telhado e encontro de telha com parede"): sai o telhado de cor chapada (CN.telhadoDuasAguas,
  // desenhado à mão e fora da luz). Entra a telha do jogo (roofs_02_0) desentortada do desenho isométrico e repetida ladrilho a ladrilho nas duas
  // águas; a empena é a mesma tábua da parede (continua as ripas para cima) e tudo lê a luz do fogo como a parede (userData.tile no mesmo padrão).
  { const C = mapa.C, G = C.G, B = .22, HT = 1.05, x0 = C.x(13) - G.position.x - .5, x1 = C.x(17) - G.position.x + .5, z0 = C.z(14) - G.position.z - .5, z1 = C.z(17) - G.position.z + .5, zm = (z0 + z1) / 2, y0 = TL.WALL_H;
    // a parede do motor sobe WALL_H + 0,2 (tiles.js), com uma faixa vazia do desenho no topo, e furava a água do telhado: aqui ela termina em WALL_H
    // (o vértice desce e a textura acompanha, sem achatar o desenho)
    G.traverse(o => { if (!o.isMesh || !/^location_shop_bargNclothes_01/.test(o.userData.tile || '') || o.userData.abTopo) return; o.userData.abTopo = 1; const P = o.geometry.attributes.position, U = o.geometry.attributes.uv, T = TL.WALL_H;
      for (let k = 0; k < P.count; k++) { if (P.getY(k) <= T + .001) continue; const f = k - k % 4; let b = -1; for (let n = f; n < f + 4 && n < P.count; n++) if (n !== k && P.getY(n) < T && Math.abs(P.getX(n) - P.getX(k)) + Math.abs(P.getZ(n) - P.getZ(k)) < .001) b = n;
        if (b >= 0) { const r = (T - P.getY(b)) / (P.getY(k) - P.getY(b)); U.setXY(k, U.getX(b) + (U.getX(k) - U.getX(b)) * r, U.getY(b) + (U.getY(k) - U.getY(b)) * r); } P.setY(k, T); }
      P.needsUpdate = U.needsUpdate = true; });
    const sprite = async n => { const im = new Image(); im.src = './assets/tiles/' + n + '.png'; await new Promise(ok => { im.onload = im.onerror = ok; }); return im; };
    // retângulo W×H a partir do paralelogramo do sprite: canto P, lado E (vira x) e lado D (vira y), com folga m para não trazer o contorno
    const reto = (im, P, E, D, W, H, m = 0) => { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
      const px = P[0] + m * (E[0] + D[0]), py = P[1] + m * (E[1] + D[1]), k = 1 - 2 * m, a = E[0] * k / W, b = E[1] * k / W, c = D[0] * k / H, d = D[1] * k / H, det = a * d - b * c;
      g.imageSmoothingEnabled = false; g.setTransform(d / det, -b / det, -c / det, a / det, -(d * px - c * py) / det, (b * px - a * py) / det); if (im.width) g.drawImage(im, 0, 0);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; return t; };
    const telha = reto(await sprite('roofs_02_0'), [63, 127], [64, 33], [-63, 95], 128, 192, .03), tabua = reto(await sprite('location_shop_bargNclothes_01_24'), [65, 1], [-64, 31], [0, 193], 64, 192);
    const peca = (pos, uv, map, luz) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, color: new THREE.Color(luz, luz, luz), side: THREE.DoubleSide })); m.userData.tile = 'location_shop_bargNclothes_01_abrigo'; G.add(m); return m; };
    const xa = x0 - B, xb = x1 + B, dy = HT / (zm - z0), nv = 2 * (zm - z0 + B) / (zm - z0);   // 2 fiadas de telha por ladrilho de profundidade
    [[z0 - B, .6], [z1 + B, 1]].forEach(([ze, luz]) => { const ye = y0 + .035 - dy * B, yr = y0 + .035 + HT,   // 3,5 cm acima do topo da parede: a quina de fora da tábua (6 cm de espessura) não atravessa a água
       u0 = xa - x0, u1 = xb - x0;
      peca([xa, ye, ze, xb, ye, ze, xb, yr, zm, xa, ye, ze, xb, yr, zm, xa, yr, zm], [u0, 0, u1, 0, u1, nv, u0, 0, u1, nv, u0, nv], telha, luz); });
    [[x0 - .031, .7], [x1 + .031, 1]].forEach(([xe, luz]) => peca([xe, y0, z0, xe, y0, z1, xe, y0 + HT, zm], [0, 1, z1 - z0, 1, (z1 - z0) / 2, 1 + HT / TL.WALL_H], tabua, luz)); }
  // v8 (Bruno: "taco, balde, gerador, galão e demais objetos com a escala errada, muito grande"): o catálogo monta toda malha de item em 1,94×
  // (pz.js itemModel), o que deixa o taco do chão com 1,86 m ao lado de um personagem de ~1,8 m. Aqui cada objeto fica com o MAIOR LADO em metros
  // reais (AB_TAM), medido na caixa da malha e proporcional ao personagem. Carros, árvores e móveis ficam como vêm.
  { const itemDe = Object.fromEntries(cena.objetos.map(o => [o.uid, o.item.split('.')[1]])), v = new THREE.Vector3(), cx = new THREE.Box3();
    mapa.C.G.traverse(o => { const t = AB_TAM[itemDe[o.userData.uid]]; if (!t || o.isMesh || o.userData.abEsc) return; o.userData.abEsc = 1;
      const r = o.rotation.clone(); o.rotation.set(0, 0, 0); o.updateMatrixWorld(true); cx.setFromObject(o).getSize(v); o.rotation.copy(r); const m = Math.max(v.x, v.y, v.z); if (m > .001) o.scale.multiplyScalar(t / m); }); }
  mapa.C.G.traverse(m => { if (m.isMesh && /^location_shop_bargNclothes_01/.test(m.userData.tile || '')) [].concat(m.material).forEach(x => { if (x.color && !x.userData.abTom) { x.userData.abTom = 1; x.color.multiplyScalar(.58); } }); });   // v9: a tora clara do abrigo era a superfície mais acesa do quadro
  // luz como no jogo (luzmapa.js): noite escura de verdade; só o fogo e os lampiões abrem clarão no chão, nas paredes e nas árvores
  const LZ = await import('./luzmapa.js'), LF = await import('./luz.js'), { LUZ_ITEM } = await import('./assets/luzes.js');
  const LM = LZ.luzMapa(mapa.C, { i0: -2, j0: -2, i1: 40, j1: 40, ambiente: 'noite' }), kL = Object.keys(LUZ_ITEM).find(k => /Lantern_Hurricane/i.test(k)) || Object.keys(LUZ_ITEM).find(k => /Lantern/i.test(k));
  const luzes = { LM, fogo: LF.luz('fogueira', { mapa: LM, raio: 6.5 }), l1: LF.luz(kL, { mapa: LM }), l2: LF.luz(kL, { mapa: LM }) };
  // ---- o que vive (v6) ----
  const bichos = [['g48', 'raccoon_idle2', .9, 0], ['g47', 'rabbit_eat', 1, 5], ['g44', 'deer_alert', .5, 0], ['g45', 'doe_eat', .8, 11], ['g46', 'fawn_idle2', .8, 3]].map(([uid, clip, v, fase]) => { let a = null; mapa.C.G.traverse(o => { if (o.userData.uid === uid && !a) a = o; }); return a && { a, clip, v, fase }; }).filter(Boolean);
  const plantas = [], _w = new THREE.Vector3(); mapa.C.G.updateMatrixWorld(true);   // árvores e arbustos (placas do jogo): balançam com o vento
  mapa.C.G.traverse(m => { const t = m.userData.tile; if (m.isMesh && t && /^(e_|f_bushes|d_plants|d_generic)/.test(t) && m.userData.base) { m.getWorldPosition(_w); plantas.push({ m, fase: _R(plantas.length + 80) * 6.28, amp: /^e_newgrass|^d_plants/.test(t) ? .06 : /^e_/.test(t) ? .016 : /^d_generic/.test(t) ? 0 : .04, x: _w.x - AB0, z: _w.z - AB0 }); } });
  const ponto = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const pontos = (n, tam) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ map: ponto, size: tam, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.frustumCulled = false; G.add(p); return p; };
  const nuvem = (n, cor, soma) => Array.from({ length: n }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ponto, color: cor, transparent: true, opacity: 0, depthWrite: false, fog: !soma, blending: soma ? THREE.AdditiveBlending : THREE.NormalBlending })); G.add(s); return s; });
  const chamaTex = ST.FIRE.children.find(o => o.isSprite).material.map;   // a língua de chama do efeito do catálogo (sets.js fire)
  const chamas = Array.from({ length: 18 }, (_, i) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamaTex, color: i % 3 === 0 ? '#fff0b8' : i % 3 === 1 ? '#ffb040' : '#ff6a20', transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); m.center.set(.5, .06); G.add(m); return m; });
  const brasa = new THREE.Mesh(new THREE.CircleGeometry(.5, 24), new THREE.MeshBasicMaterial({ map: ponto, color: '#ff4a10', transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); brasa.rotation.x = -Math.PI / 2; G.add(brasa);
  // filtro.noite do catálogo (cinema/looks.json; a mesma receita do pipeline/cinema.py: halo quente nas luzes, curva base, azul nas sombras, menos cor, curva de celular), aplicado só ao 3D da abertura
  { const LK = await ler('./cinema/looks.json'), K = LK.looks.noite, pts = t => t.split(' ').map(q => q.split('/').map(Number)), curva = P => x => { for (let i = 1; i < P.length; i++) if (x <= P[i][0]) return lerp(P[i - 1][1], P[i][1], (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return P[P.length - 1][1]; };
    const base = curva(pts(K.base)), cel = curva(pts(LK.celular)), cb = Object.fromEntries(K.cor.split(':').map(q => q.split('=')).map(([k, v]) => [k, +v])), sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
    const celS = x => lerp(x, cel(x), .35), tab = fn => Array.from({ length: 33 }, (_, i) => clamp(fn(i / 32)).toFixed(4)).join(' '), can = c => x => { const v = base(x), ws = 1 - sm(0, .5, v), wh = sm(.5, 1, v); return (v + (cb[c + 's'] || 0) * ws + (cb[c + 'm'] || 0) * (1 - ws - wh) + (cb[c + 'h'] || 0) * wh - .5) * K.contraste + .5; };
    const f3 = t => ['R', 'G', 'B'].map((c, i) => `<feFunc${c} type="table" tableValues="${Array.isArray(t) ? t[i] : t}"/>`).join(''), h = K.halo * .5;
    div('position:absolute;width:0;height:0;overflow:hidden').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg"><filter id="abNoite" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
      <feComponentTransfer in="SourceGraphic" result="hl">${f3('0 0 0 0 0 0 0 .25 .5 .75 1')}</feComponentTransfer><feGaussianBlur in="hl" stdDeviation="26" result="hb"/>
      <feColorMatrix in="hb" type="matrix" values="${h} 0 0 0 0  0 ${.6 * h} 0 0 0  0 0 ${.42 * h} 0 0  0 0 0 1 0" result="hc"/><feBlend in="SourceGraphic" in2="hc" mode="screen" result="a"/>
      <feComponentTransfer in="a" result="b">${f3(['r', 'g', 'b'].map(c => tab(can(c))))}</feComponentTransfer><feColorMatrix in="b" type="saturate" values="${K.sat}" result="c"/>
      <feComponentTransfer in="c" result="d">${f3(tab(celS))}</feComponentTransfer></filter></svg>`; }
  const FX = { chamas, brasa, fa: pontos(AB_N.fa, .075), vl: pontos(AB_N.vl, .13), mar: pontos(AB_N.mar, .05), fum: nuvem(10, '#807870'), vap: nuvem(4, '#cfd6e2'), halo: nuvem(3, '#ffa040', true) };
  // v10 (Bruno, print marcado: "objetos ignorando a iluminação do cenário e as sombras"): o material de item do catálogo tem 20% de brilho próprio
  // (pz.js material: emissive) e a parte do fogo na grade soma igual em todas as faces. Aqui cada objeto ganha material próprio: quase sem brilho
  // próprio, fogo pela face (lado virado para a fogueira aceso, o outro na sombra, mesma cor/raio da grade) e uma sombra no chão, esticada para longe do fogo.
  const AB_U = { uAbFogo: { value: new THREE.Vector3() }, uAbCor: { value: new THREE.Vector3() }, uAbR: { value: 6.5 }, uAbFogoW: { value: new THREE.Vector3() }, uAbAmb: { value: new THREE.Vector3(.11, .13, .21) } }; let sombras = 0;
  { const itemDe = Object.fromEntries(cena.objetos.map(o => [o.uid, o.item])), cx = new THREE.Box3(), v = new THREE.Vector3(), c = new THREE.Vector3(); mapa.C.G.updateMatrixWorld(true);
    const mat = m => { const k = m.clone(); k.emissiveIntensity = .02; k.userData = { semLuz: true };
      k.onBeforeCompile = sh => { Object.assign(sh.uniforms, AB_U); sh.fragmentShader = 'uniform vec3 uAbFogo; uniform vec3 uAbCor; uniform float uAbR;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', '{ vec3 Ld = uAbFogo + vViewPosition; float d = length(Ld); float q = clamp(1. - d / uAbR, 0., 1.); q = q * q * (3. - 2. * q); /* normais das malhas de item vêm invertidas (x espelhado no catálogo) */ outgoingLight += diffuseColor.rgb * uAbCor * q * (.22 + .78 * max(-dot(normalize(normal), Ld / d), 0.)); }\n#include <opaque_fragment>'); };
      k.customProgramCacheKey = () => 'abobj'; return k; };
    const sm = new THREE.MeshBasicMaterial({ map: ponto, color: '#000000', transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40 });   // v11: a sombra piscava (mesma profundidade do chão) sm.userData.semLuz = true;
    [...mapa.C.G.children].forEach(o => { if (!/^(objeto|modelo)\./.test(itemDe[o.userData.uid] || '')) return; let tem = false;
      o.traverse(m => { if (m.isMesh && m.material && m.material.isMeshLambertMaterial) { m.material = mat(m.material); m.castShadow = true; m.receiveShadow = false; tem = true; } }); if (!tem) return;
      cx.setFromObject(o); cx.getSize(v); cx.getCenter(c); if (cx.min.y > .2 || v.y < .015) return; const dx = c.x - AB.fogo[0], dz = c.z - AB.fogo[1], D = Math.hypot(dx, dz), q = clamp(1 - D / 7.5); if (q <= 0 || D < .9) return;   // pedras e lenha da fogueira: sem sombra (ficaria por cima da chama)
      const pe = Math.max(.08, Math.min(v.x, v.z) * .5 + Math.max(v.x, v.z) * .5), L = clamp(v.y * D / .55, .06, 1.3), s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sm.clone()); s.material.userData.semLuz = true; s.material.opacity = Math.sqrt(q);
      s.rotation.set(-Math.PI / 2, 0, -Math.atan2(dz, dx)); s.scale.set(pe * 1.25 + L, pe * 1.25, 1); s.position.set(c.x + dx / D * L * .5, .035 + sombras * .0015, c.z + dz / D * L * .5); s.renderOrder = 6 + sombras++; G.add(s); }); }
  // v11 ("quina da cabana pior"): sai o esteio redondo. A parede lia a luz por painel (um valor por ladrilho: degraus de claro e escuro na quina);
  // agora as toras (e a quina do jogo, walls_logs_3) leem o fogo ponto a ponto, com a mesma cor, raio e ambiente da grade
  { const luzW = m => { m.userData.semLuz = true; m.onBeforeCompile = sh => { Object.assign(sh.uniforms, AB_U);
        sh.vertexShader = 'varying vec3 vAbW;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vAbW = (modelMatrix * vec4(transformed, 1.)).xyz;');
        sh.fragmentShader = 'uniform vec3 uAbFogoW; uniform vec3 uAbCor; uniform vec3 uAbAmb; uniform float uAbR; varying vec3 vAbW;\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n { float q = clamp(1. - distance(vAbW.xz, uAbFogoW.xz) / uAbR, 0., 1.); q = q * q * (3. - 2. * q); diffuseColor.rgb *= uAbAmb + uAbCor * q; }'); };
      m.customProgramCacheKey = () => 'abpar'; m.needsUpdate = true; return m; };
        mapa.C.G.traverse(m => { if (m.isMesh && /^location_shop_bargNclothes_01/.test(m.userData.tile || '')) [].concat(m.material).forEach(x => { if (!x.userData.abPar) { x.userData.abPar = 1; luzW(x); } }); });
  }
  const lu = CEU.CEUS['noite-lua'], ceu = CEU.texturaCeu(THREE, { ...lu, estrelas: 1, sol: { ...lu.sol, disco: 0, brilho: 0, halo: 0 } }, { largura: 4096 });   // céu de noite do canal (ceu.js), sem a lua dele: a lua é a de baixo, baixa, ao norte, por trás da mata
  const domo = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), new THREE.MeshBasicMaterial({ map: ceu, side: THREE.BackSide, fog: false, toneMapped: false, depthTest: false, depthWrite: false })); ceu.mapping = THREE.UVMapping; domo.scale.x = -1; domo.renderOrder = -10; domo.frustumCulled = false; G.add(domo);
  const longe = new THREE.Mesh(new THREE.CircleGeometry(300, 40), new THREE.MeshBasicMaterial({ color: '#070c16', fog: false, toneMapped: false })); longe.rotation.x = -Math.PI / 2; longe.position.set(AB0 + 18, -.06, AB0 + 18); G.add(longe);
  const luaTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.2, 'rgba(255,255,255,1)'); r.addColorStop(.235, 'rgba(200,215,255,.42)'); r.addColorStop(.5, 'rgba(150,175,255,.13)'); r.addColorStop(1, 'rgba(120,150,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const luaS = new THREE.Sprite(new THREE.SpriteMaterial({ map: luaTex, color: '#eef2ff', transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending })); luaS.scale.setScalar(12); G.add(luaS);   // além do mapa: bruma até o horizonte, não o vazio preto   // céu numa cúpula em volta da câmera (o fundo da cena é do motor)
  _AB = { cadeira, luzes, mapa, G, fogo, lua, frio, lamp, lamp2, LV, TL, ST, CN, lenha, vin, man, QUEIMA, AB_U, bichos, plantas, FX, domo, luaS, nevoa: new THREE.FogExp2('#16213a', .03) };
}
const AB_N = { fa: 110, vl: 48, mar: 8 };
const AB_TAM = { baseballbat: .86, generator: .62, gascan_ground: .36, bucket: .32, cooler_ground: .5, huntingrifle: 1.1, toolbox_ground: .45, cookingpot: .3, mug_metal: .1, lantern_hurricane: .28, bag_duffel: .7,   // maior lado de cada objeto, em metros
  stone: .2, firewood: .42, w_axe: .8, largebranch: 1.3, canopendogfood: .11, cancloseddogfood: .11, firewoodbundle: .45, sleepingbag_rolled_green: .45, firstaidkit_camping: .25, deerstag_skull: .45, canteenclay_ground: .22,
  kettle_copper: .22, campfirematerials: .95, twigsbundle: .3, matchbox: .06, waterbottle: .24, bag_bighiking: .7, fourlogsstack: .8, threelogsstack: .8, twologsstack: .8, w_book: .24, flatstone: .25, pinecone: .1,
  mushroomgeneric1: .1, mushroomgeneric3: .1, mushroomgeneric5: .1, acorn_ground: .04, twigs: .4, woodenstick_broken: .6, largebranch_broken: .9, tacklebox: .4, deadrabbit: .45, deadsquirrel: .3 };
const AB = { fogo: [AB0 + 20.1, AB0 + 21.1], ele: [AB0 + 20.1, AB0 + 23.1], lamp: [AB0 + 16.3, AB0 + 18.8], lamp2: [AB0 + 17.75, AB0 + 19.5], panela: [AB0 + 20.9, AB0 + 21.6],   // ladrilhos da cena: fogueira (g11), o lugar dele no banco, o lampião da porta e o do banco do abrigo
  zs: [[[6, 19.3, 10.4, 0], [2, 16.9, 11.3, 9], [11, 25.6, 9.6, 17]], [[6, 22.4, 28.2, 0], [2, 18.6, 29.2, 9], [11, 24.4, 26.8, 17]]],   // zumbis [modelo, x, z, fase] por plano: parados entre as árvores, na borda da luz
  mato: [[17.1, 24.9, 1.3], [23.9, 25.3, 1.3], [12.3, 17.9, 1.2], [21.5, 10.8, 2.2], [25.6, 17.5, 1.8], [19.5, 26.8, 2.2], [24.5, 13.2, 1.6], [16.5, 22.6, 1.4], [25.4, 22.8, 1.4], [18.6, 12.0, 1.6], [22.8, 23.9, 1.2]],   // onde os vaga-lumes ficam: arbustos e beira da mata
  some1: [[22.45, 28.7]] };                                                           // árvore que taparia a câmera do plano geral
// a queima do manual: m = 0 a capa toma a cena a partir da fogueira; m = 1 a capa queima em buracos e mostra o episódio. p = 0..1
function abQueima(Q, m, p, f) { const d = Q.d[m], o = Q.im.data, pg = Q.pg, e = .07, lim = p * (1 + 2 * e) - e;
  for (let i = 0, k = 0; i < d.length; i++, k += 4) { const v = m ? d[i] - lim : lim - d[i];
    if (v <= 0) { o[k + 3] = 0; continue; } if (v >= e) { o[k] = pg[k]; o[k + 1] = pg[k + 1]; o[k + 2] = pg[k + 2]; o[k + 3] = 255; continue; }
    const u = v / e; if (u < .3) { const w = u / .3; o[k] = 255; o[k + 1] = 200 + 40 * w; o[k + 2] = 90 + 60 * w; o[k + 3] = 110 + 145 * w; }   // a frente: brasa branca-amarela
    else if (u < .62) { const w = (u - .3) / .32; o[k] = 255 - 40 * w; o[k + 1] = 240 - 170 * w; o[k + 2] = 150 - 140 * w; o[k + 3] = 255; }   // laranja
    else { const w = (u - .62) / .38; o[k] = lerp(215, 22, w); o[k + 1] = lerp(70, 6, w); o[k + 2] = lerp(10, 4, w); o[k + 3] = 255; } }   // papel carbonizado, antes da capa
  const g = Q.g; g.putImageData(Q.im, 0, 0); g.globalCompositeOperation = 'lighter';   // fagulhas soltas da borda, subindo
  for (let i = 0; i < 46; i++) { const per = 16 + _R(i + 300) * 14, a = ((f + _R(i + 301) * per) % per) / per, x = _R(i + 302) * Q.W + Math.sin(f * .3 + i) * 8, y = (_R(i + 303) * 1.2 - a * .28) * Q.H, b = Math.sin(Math.PI * a) * Math.sin(Math.PI * clamp(p)) * .95, r = 1.2 + _R(i + 304) * 2.2;
    g.fillStyle = `rgba(255,${150 + Math.round(_R(i + 305) * 80)},50,${b.toFixed(3)})`; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); }
  g.globalCompositeOperation = 'source-over'; }
function abVida(A, f, n) { const [fx, fz] = AB.fogo, X = A.FX, V = [.3, -.12], at = o => { o.geometry.attributes.position.needsUpdate = o.geometry.attributes.color.needsUpdate = true; };
  let p = X.fa.geometry.attributes.position.array, c = X.fa.geometry.attributes.color.array;                // faíscas: sobem tremendo, o vento leva, apagam no alto
  for (let i = 0; i < AB_N.fa; i++) { const per = 30 + _R(i) * 34, a = ((f + _R(i + 9) * per) % per) / per, h = a * (1.2 + _R(i + 3) * 3.0), b = Math.pow(1 - a, 1.4) * (.55 + .45 * Math.sin(f * 1.9 + i * 5.1));
    p.set([fx + (_R(i + 5) - .5) * .34 + V[0] * h * h * .16 + Math.sin(f * .19 + i * 2.3) * .09 * h, .35 + h, fz + (_R(i + 7) - .5) * .34 + V[1] * h * h * .16 + Math.cos(f * .23 + i * 1.7) * .09 * h], i * 3); c.set([b, b * (.62 - a * .3), b * (.22 - a * .2)], i * 3); } at(X.fa);
  p = X.vl.geometry.attributes.position.array; c = X.vl.geometry.attributes.color.array;                    // vaga-lumes: piscam devagar, cada um no seu tempo
  for (let i = 0; i < AB_N.vl; i++) { const [zx, zz, zr] = AB.mato[i % AB.mato.length], b = Math.pow(Math.max(0, Math.sin(f * (.1 + _R(i + 21) * .09) + _R(i + 22) * 6.28)), 3);
    p.set([AB0 + zx + (_R(i + 23) - .5) * 2 * zr + Math.sin(f * .035 + i) * .3, .3 + _R(i + 24) * 1.3 + Math.sin(f * .05 + i * 1.3) * .12, AB0 + zz + (_R(i + 25) - .5) * 2 * zr + Math.cos(f * .03 + i * 2) * .3], i * 3); c.set([.7 * b, b, .28 * b], i * 3); } at(X.vl);
  p = X.mar.geometry.attributes.position.array; c = X.mar.geometry.attributes.color.array;                  // mariposas em volta dos lampiões
  for (let i = 0; i < AB_N.mar; i++) { const L = i % 2 ? AB.lamp : AB.lamp2, y0 = i % 2 ? .4 : .82, r = .1 + _R(i + 31) * .2, a = f * (.42 + _R(i + 32) * .3) * (i % 3 ? 1 : -1) + i * 2;
    p.set([L[0] + Math.cos(a) * r, y0 + Math.sin(a * 1.7 + i) * .1, L[1] + Math.sin(a) * r], i * 3); c.set([.6, .52, .36], i * 3); } at(X.mar);
  X.chamas.forEach((m, i) => { const per = 11 + _R(i + 70) * 9, a = ((f + _R(i + 71) * per) % per) / per, solta = i % 6 === 5, r = solta ? .06 : .04 + _R(i + 72) * .2, ang = i * 2.4 + Math.sin(f * .07 + i) * .4, tr = Math.sin(f * (.7 + _R(i + 73) * .6) + i * 1.7);   // línguas altas, em três cores, cada uma no seu ciclo
    const h = solta ? .3 * (1 - a) : (.55 + .6 * _R(i + 74)) * (1 + .25 * tr) * (1 - a * .4) * (1 - r * 1.6); m.position.set(fx + Math.cos(ang) * r + tr * .03 + V[0] * .05, .12 + (solta ? .5 + a * .9 : a * .08), fz + Math.sin(ang) * r); m.scale.set(h * .46, h, 1); m.material.opacity = (n ? .5 : 1) * (solta ? (1 - a) * .45 : .5 - a * .22); });
  X.brasa.position.set(fx, .06, fz); X.brasa.material.opacity = .5 + .2 * Math.sin(f * .5) + .1 * Math.sin(f * 1.3 + 1);   // leito de brasas pulsando
  X.fum.forEach((s, i) => { const a = ((f + i * 7) % 70) / 70, h = a * 5.4; s.position.set(fx + V[0] * h * h * .1 + Math.sin(i * 2.1 + f * .02) * .5 * a, 1 + h, fz + V[1] * h * h * .1);   // fumaça: laranja embaixo (o fogo), azulada no alto (a lua)
    s.scale.setScalar(.6 + a * 2.8); s.material.opacity = .26 * Math.sin(Math.PI * Math.min(1, a * 1.1)); s.material.color.setRGB(lerp(.5, .2, a), lerp(.3, .24, a), lerp(.18, .34, a)); });
  X.vap.forEach((s, i) => { const a = ((f + i * 9) % 36) / 36; s.position.set(AB.panela[0] + Math.sin(f * .1 + i) * .04, .32 + a * .7, AB.panela[1]); s.scale.setScalar(.14 + a * .3); s.material.opacity = .22 * Math.sin(Math.PI * a); });   // vapor da panela
  const treme = .5 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .2 * Math.sin(f * 4.1 + 2);            // clarão no ar em volta do fogo e dos lampiões (a luz pega na neblina)
  [[fx, .7, fz, n ? 1.6 : 2.2, (n ? .05 : .08) + .02 * treme], [AB.lamp2[0], .68, AB.lamp2[1], .7, .22 + .03 * treme], [AB.lamp[0], .2, AB.lamp[1], .7, .22 - .03 * treme]].forEach(([x, y, z, e, o], i) => { const s = X.halo[i]; s.position.set(x, y, z); s.scale.setScalar(e); s.material.opacity = o; });
  A.bichos.forEach(b => PZ.animalClip(b.a, b.clip, f * b.v + b.fase, true));                                // bichos do cenário com o clipe do jogo
  A.plantas.forEach(q => { q.m.rotation.z = q.amp * (Math.sin(f * .11 + q.fase) + .4 * Math.sin(f * .27 + q.fase * 2)); if (AB.some1.some(([x, z]) => Math.hypot(q.x - x, q.z - z) < .7)) q.m.visible = !!n; });   // vento
}
export function aberturaFogueira(f, dur, ctx) {
  const A = _AB; if (!A) return; const kc = Math.round(AB_CORTE * dur), n = f < kc ? 0 : 1, u = n ? clamp((f - kc) / (dur - kc)) : clamp(f / kc);   // plano e quanto dele já passou
  if (!A.antes) { A.antes = Object.values(S.pz.meshes).map(m => [m, m.visible]); A.antes.forEach(([m]) => { if (m.userData.extra) m.visible = false; }); if (S.pz.meshes.pack) S.pz.meshes.pack.visible = true;   // personagem padrão: sem as peças que o episódio veste
    A.sh = [S, ...AB.zs.flat().map(([m]) => Z[m])].map(h => h.g.children.find(o => o.isMesh && o.geometry.type === 'CircleGeometry')).filter(Boolean).map(o => { const m = o.material, v = [o, o.position.y, m.polygonOffset, m.polygonOffsetFactor, m.polygonOffsetUnits, m.depthWrite];   // v12: a sombra redonda do personagem piscava contra o chão (mesma profundidade)
      o.position.y = .03; m.polygonOffset = true; m.polygonOffsetFactor = -4; m.polygonOffsetUnits = -40; m.depthWrite = false; m.needsUpdate = true; return v; });
    A.fog0 = scene.fog; A.lenha.forEach(o => { o.visible = false; });
    A.zcor = []; AB.zs[0].forEach(([m]) => Z[m].g.traverse(o => [].concat(o.material || []).forEach(x => { if (x.color) { A.zcor.push([x, x.color.clone()]); x.color.multiplyScalar(.1); } }))); }   // zumbis = silhuetas
  A.mapa.C.show(); A.G.visible = A.LV.visible = true; A.vin.style.display = 'block'; scene.fog = A.nevoa; light('dark'); A.nevoa.color.set(n ? '#0a101c' : '#0e1628'); A.nevoa.density = n ? .055 : .026; A.luzOn = true;   // céu de noite com lua (ceu.js) no lugar do fundo chapado
  const [fx, fz] = AB.fogo, [ex, ez] = AB.ele, treme = .5 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .2 * Math.sin(f * 4.1 + 2);
  A.ST.fire(fx, fz, f, { k: .8 }); document.getElementById('gl').style.filter = 'url(#abNoite)'; A.fogo.position.set(fx, .6, fz); const raio = n ? 0 : .3 * (Math.max(0, 1 - Math.abs(f - 9) / 2.5) + .6 * Math.max(0, 1 - Math.abs(f - 14) / 2));   // relâmpago ao longe no plano geral: dois clarões frios
  A.luzes.fogo.set(f, fx, fz, .85); { const lf = A.luzes.fogo, kk = (lf.brilho ?? 1) * .85 * (1 + .06 * treme); A.AB_U.uAbCor.value.set(lf.cor[0] * kk, lf.cor[1] * kk, lf.cor[2] * kk); A.AB_U.uAbFogoW.value.set(fx, .45, fz); A.AB_U.uAbAmb.value.set(...A.luzes.LM.amb.spr); } A.luzes.l1.set(f, AB.lamp[0], AB.lamp[1], .12); A.luzes.l2.set(f, AB.lamp2[0], AB.lamp2[1], .1); A.luzes.LM.ambiente(raio * .42).update(f);   // o relâmpago clareia a mata inteira por um instante
  hemi.intensity += raio * .5; sun.intensity += raio * 1.5;   // v7: cenário e modelos na MESMA luz (a grade do jogo: ambiente de noite + fogo + lampiões); nada de luz extra só nos modelos
  A.fogo.intensity = .3 + .09 * treme; A.frio.intensity = raio * 3;   // o ponto de luz do fogo fica só para a sombra e o volume dos modelos
  A.lamp.position.set(AB.lamp[0], 1.1, AB.lamp[1]); A.lamp.intensity = 0; A.lamp2.position.set(AB.lamp2[0], .85, AB.lamp2[1]); A.lamp2.intensity = 0;   // luz saindo pela porta do abrigo e o lampião do banco
  A.CN.neblina(f, n ? .05 : .1, { cor: '#8fa0c0' });                                                                    // neblina do jogo passando devagar
  // ninguém age: ele sentado, lendo (só a respiração do clipe); os zumbis do jogo parados entre as árvores, na borda da luz
  const dl = Math.hypot(ex - fx, ez - fz), D = { x: (ex - fx) / dl, z: (ez - fz) / dl }, L = { x: -D.z, z: D.x };       // D = do fogo para ele; L = de lado
  AB.zs[n].forEach(([m, x, z, fase]) => pose(Z[m], { x: AB0 + x, z: AB0 + z, ry: U.face(AB0 + x, AB0 + z, ex, ez), clip: ['z_idle', f * .5 + fase, true] }));
  pose(S, { x: ex, z: ez + .04, ry: U.face(ex, ez, fx, fz), clip: ['s_satchair', 20 + f * .35, true, ['s_read', 24 + f * .3, true]] }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; PZ.apoiar(S, 0);
  let olho, alvo, fov;
  if (n === 0) { olho = { x: AB0 + lerp(23.3, 23.0, u), y: lerp(3.5, 3.25, u), z: AB0 + lerp(31.4, 30.8, u) }; alvo = { x: AB0 + 20.4, y: 1.35, z: AB0 + 18.8 }; fov = 44; }   // GERAL: do sul, entre as árvores; o abrigo num canto, a mata e a lua ao fundo
  else { const d = lerp(1.6, 1.48, u); olho = { x: fx - D.x * d + L.x * .55, y: .8, z: fz - D.z * d + L.z * .55 }; alvo = { x: ex - .3, y: 1.1, z: ez }; fov = 46; }   // FOGO: rente ao chão, por entre as chamas; atrás dele, a mata
  A.lua.position.set(ex - 2, 5, ez - 12); A.lua.target.position.set(ex, 0, ez); A.lua.intensity = .12 + raio * 4;   // luar vindo do norte, de onde a lua está no céu
  ctx.cam(fx, fz, 6, 1); livre(olho, alvo, fov); A.TL.fpCamera(camP); A.domo.position.copy(camP.position); camP.updateMatrixWorld(true); A.AB_U.uAbFogo.value.set(fx, .45, fz).applyMatrix4(camP.matrixWorldInverse.copy(camP.matrixWorld).invert()); A.luaS.position.set(camP.position.x - .17 * 46, camP.position.y + .062 * 46, camP.position.z - .948 * 46); abVida(A, f, n);
  // transição: a capa do manual toma a cena queimando (cobre tudo no último quadro) — abrir é com aberturaFogueira.fim()
  const fc = clamp((f - (dur - AB_FECHA)) / (AB_FECHA - 1)); A.man.style.display = fc > 0 ? 'block' : 'none'; if (fc > 0) abQueima(A.QUEIMA, 0, Math.pow(fc, 1.1), f);

}
// depois da abertura (ep3d.js chama a cada quadro com f = quadros desde o fim dela): o manual abre como livro e mostra o episódio; depois devolve o mundo
aberturaFogueira.fim = f => { const A = _AB; if (!A) return; if (A.luzOn) { A.luzes.LM.desligar(); A.luzOn = false; }
  if (A.antes) { S.posClip = null; A.zcor.forEach(([x, c]) => x.color.copy(c)); A.antes.forEach(([m, v]) => { m.visible = v; }); A.antes = null; A.sh.forEach(([o, y, po, pf, pu, dw]) => { o.position.y = y; Object.assign(o.material, { polygonOffset: po, polygonOffsetFactor: pf, polygonOffsetUnits: pu, depthWrite: dw }); o.material.needsUpdate = true; }); A.lenha.forEach(o => { o.visible = true; }); scene.fog = A.fog0; livre(null); A.CN.neblina(0, 0); A.mapa.C.G.visible = false; A.ST.FIRE.visible = false; A.vin.style.display = 'none'; document.getElementById('gl').style.filter = ''; }
  const a = clamp(f / AB_ABRE); A.man.style.display = f >= 0 && a < 1 ? 'block' : 'none'; if (f >= 0 && a < 1) abQueima(A.QUEIMA, 1, Math.pow(a, .85), f + 57); };

aberturaFogueira.semSusto = true;   // ep3d.js: desliga a vinheta vermelha e o clarão do susto; build.py: troca scare.wav por abertura-fogueira.wav e não põe o logo solto por cima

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
  const [aberta, fechada] = { caixote: [3, 2], caixa: [4, 5], gaiola: [8, 9], gravetos: [13, 12], laco: [16, 17], ratoeira: [18, 19] }[tipo];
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
// sombra redonda sob o bicho: DESLIGADA (Bruno 15/12, só sombra 3D); fica a função para os episódios antigos não quebrarem
export function sombraBicho(m) {
  const s = prop(new THREE.Mesh(new THREE.CircleGeometry(.2, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: .32, depthWrite: false, visible: false }))); s.renderOrder = 1;   // Bruno 15/12: sombra redonda desligada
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
/** Uma mancha solta do jogo (blood_floor_<nome>), do tamanho de um ladrilho: pingo de quem anda sangrando (rastro, passante.js). */
export function manchaSangue(nome) { const m = new THREE.Mesh(manchaGeo(), new THREE.MeshBasicMaterial({ map: manchaTex('blood_floor_' + nome), color: '#b8b8b8', transparent: true, alphaTest: .05, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.renderOrder = 3; return m; }
export function pocaSangue(x, z, k = 1) {
  const g = new THREE.Group(), geo = manchaGeo();
  SANGUE.forEach(([n, dx, dz], i) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: manchaTex(n), color: '#b8b8b8', transparent: true, alphaTest: .05, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 - i * .1 }));
    m.position.set(dx * k, .03 + i * .001, dz * k); m.scale.setScalar(Math.max(.6, k)); m.renderOrder = 3; g.add(m); });
  g.position.set(x, 0, z); g.crescer = f => g.children.forEach((m, i) => { m.visible = f >= i / SANGUE.length; }); g.crescer(1); prop(g); return g;
}

// ---------- luz e sombra da Sandbox (14/12, Bruno: "iluminação e sombra igual do Sandbox"): plataforma/app/src/sandbox/luzes.ts no vídeo ----------
// No vídeo os desenhos do jogo são MeshBasicMaterial: chapados, sem luz nem sombra. Como na Sandbox (materialIluminado), piso e parede
// viram um material que recebe luz e sombra: uma parte acesa sozinha (PROPRIA: o desenho já vem iluminado pelo jogo) e o resto vindo
// do sol e do céu da cena (RECEBIDA). Dentro de casa o céu cai (o.ceu, como o mapa de céu da Sandbox) e o sol direto fica: é ele que a
// sombra tira, por isso a sombra do personagem e dos objetos aparece no piso. O móvel em sprite fica como está: a caixa dele é a projeção
// do desenho (2,9 m de altura), e luz ou sombra nela sairiam tortas. Números da Sandbox (escolha visual, não do jogo).
// Uso: luzSandbox(C.G, { ceu: .3 }) a cada quadro (só converte o que falta). Os episódios que não chamam continuam iguais.
export const LUZ_PROPRIA = .35, LUZ_RECEBIDA = .72;
const LUZ_FEITO = new Map();
function luzMaterial(m, o) {
  if (LUZ_FEITO.has(m)) return LUZ_FEITO.get(m);
  let n = m;
  if (m.isMeshBasicMaterial && m.blending === THREE.NormalBlending && !m.transparent && m.map) {   // só desenho do jogo (nada de brilho nem película)
    const base = m.color.clone(), ceu = o.ceu ?? 1;
    n = new THREE.MeshLambertMaterial({ map: m.map, emissiveMap: m.map, alphaTest: m.alphaTest, side: m.side, depthWrite: m.depthWrite,
      color: base.clone().multiplyScalar(LUZ_RECEBIDA), emissive: base.clone().multiplyScalar(LUZ_PROPRIA * ceu) });
    if (ceu < 1) { n.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', `irradiance *= ${ceu.toFixed(3)};\n#include <lights_fragment_end>`); };
      n.customProgramCacheKey = () => 'luz-sandbox-' + ceu.toFixed(3); }
    n.userData = { ...m.userData, luzSandbox: true };
  }
  LUZ_FEITO.set(m, n); return n;
}
const tileDe = me => { for (let p = me, n = 0; p && n < 4; p = p.parent, n++) if (p.userData && p.userData.tile) return p.userData.tile; return ''; };
export function luzSandbox(grupo, o = {}) {
  const recebe = o.recebe || (me => me.isInstancedMesh || /^(floors|walls)/.test(tileDe(me)));
  grupo.traverse(me => {
    if (!me.isMesh || !me.material || Array.isArray(me.material) || !recebe(me)) return;
    const n = luzMaterial(me.material, o); if (n === me.material && !n.userData.luzSandbox) return;
    me.material = n; me.receiveShadow = true;
  });
}

// ---------- seta no objeto (14/12): o assunto pequeno no quadro do celular ganha uma seta âmbar que balança em cima dele ----------
// Fica depois da tela 3D e do degradê do título no DOM (títulos e modais desenham por cima) e segue o objeto pela câmera. Uso:
//   const seta = setaObjeto();  ... a cada quadro: seta(objeto3D ou null, quadro da cena)
export function setaObjeto(cor = '#ffb020') {
  const GL = document.getElementById('gl'), el = document.createElement('div'); el.textContent = '▼';
  el.style.cssText = `position:absolute;left:0;top:0;pointer-events:none;font:900 58px/1 Inter,sans-serif;color:${cor};text-shadow:0 3px 10px #000,0 0 2px #000;display:none`;
  (document.getElementById('shade') || GL).after(el);   // depois do degradê do título: a seta não escurece
  return (o, lf) => { if (!o || !o.visible) { el.style.display = 'none'; return; }
    const b = new THREE.Box3().setFromObject(o), v = new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y + .06, (b.min.z + b.max.z) / 2).project(cam);
    const x = GL.offsetLeft + (v.x + 1) / 2 * GL.clientWidth, y = GL.offsetTop + (1 - v.y) / 2 * GL.clientHeight, entra = clamp(lf / 8), bob = Math.sin(lf / 5) * 9;
    el.style.display = 'block'; el.style.opacity = entra; el.style.transform = `translate(${x - 29}px, ${y - 64 + bob - (1 - entra) * 30}px)`; };
}

// ---------- pés acima das modais (14/12, padrão do EP46): modais na faixa y 1285–1545 (H.modal no ep-core.js) ----------
// Depois da tomada, se a raiz do personagem (os pés) cai abaixo de max na tela (andando, ou num móvel mais perto da câmera que o alvo),
// a câmera desce o que falta; parado no lugar certo nada muda. Uso: run(TOMADAS.map(fn => (lf, f, len, c) => { fn(lf, f, len, c); pesAcimaModais(); }))
export function pesAcimaModais(alvo = S.g, max = 1248) {
  cam.updateMatrixWorld(); const v = alvo.getWorldPosition(new THREE.Vector3()).project(cam), py = (1 - v.y) / 2 * 1920;
  if (py <= max) return 0; const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), d = py - max;
  cam.position.addScaledVector(up, -d * (cam.top - cam.bottom) / cam.zoom / 1920); cam.updateMatrixWorld(); return d;
}
