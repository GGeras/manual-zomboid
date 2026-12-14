// ANIMAÇÕES E EFEITOS DOS EPISÓDIOS (04/12, regra do Jose): o que é criado ou mudado durante a edição de um vídeo mora aqui
// (ou em AJUSTE_CLIP no pz.js), entra no catálogo e sobe à Central "para revisão", com antes e depois, no render FINAL.
// Cada função tem uma linha em ANIMACOES (o catalogo.py lê essa lista; a prévia é o trecho do episódio de exemplo).
// Regra do arquivo: mudou a função = o hash muda = o item volta para "a revisar".
import { pose, light, Z, S, PZ, U, THREE, prop, hemi, sun, scene, livre, camP, cam } from './engine.js';
const { clamp, lerp, easeOut } = U;

// nome, onde ver (ep, cena, trecho em fração da cena; cena -1 = a abertura antes da 1ª frase) e quando usar
export const ANIMACOES = {
  aberturaZumbi: { nome: 'Abertura padrão do canal, fluida: zumbi no vermelho avança na câmera', ep: '33', cena: -1, uso: 'primeiro segundo de todo vídeo (mesmo take, nunca com o cenário do episódio)' },
  aberturaFogueira: { nome: 'Abertura nova v4 (proposta 14/12) "Noite na mata": 2 s de ambientação no acampamento (geral + fogo; luz do jogo, objetos do catálogo, abrigo coberto, zumbis em silhueta) e o manual que fecha e abre no episódio', ep: '46', cena: -1, uso: 'abertura dos vídeos de dicas, sem som de susto: await prepararAbertura(); window.EP.abertura = aberturaFogueira; OFF: 2.0 no cfg' },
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
// e a transição da marca: o manual fecha sobre a cena e abre no episódio (cada vídeo é uma página do manual).
// Uso no episódio, ANTES de montar o cenário dele:  await prepararAbertura(); window.EP.abertura = aberturaFogueira;   e OFF: 2.0 no cfg
// (a duração vem do OFF; o som assets/base/abertura-fogueira.wav, de pipeline/abertura_som.py, é montado para 2,0 s).
let _AB = null;
const AB0 = 900, AB_CORTE = .54, AB_FECHA = 8, AB_ABRE = 11;   // canto do mundo do acampamento; cortes (fração); quadros do manual fechando / abrindo
export async function prepararAbertura() {
  if (_AB) return; const [CE, TL, ST, CN] = await Promise.all([import('./cena.js'), import('./tiles.js'), import('./sets.js'), import('./cenarios.js')]);
  const ler = u => fetch(u).then(r => r.json()), cat = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
  const cena = await ler('./assets/sandbox/acampamentoMata.cena.json'); cena.objetos = cena.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete cena.clima;
  // v4 (Bruno: "cenário liso, vazio, sem clima, sem iluminação, sem objetos"; "põe telhado no abrigo"): o acampamento de quem mora ali.
  // telhado = piso de tábuas no andar de cima (como o jogador cobre o abrigo no jogo); objetos = malhas do jogo do catálogo, no chão ou no banco
  // v5 (Bruno: "falta telhado 3D"; "personagem sentado no banco"; "objetos randomizados e jogados: revise a lógica e a posição"):
  // cada coisa no lugar onde quem mora ali deixaria. Malhas do jogo do catálogo; o que está "no banco" fica na altura do assento.
  const obj = (item, x, z, o = {}) => cena.objetos.push({ uid: 'ab' + cena.objetos.length, item, categoria: item.split('.')[0], x, z, andar: 0, rot: 0, w: 1, d: 1, ...o });
  cena.objetos = cena.objetos.filter(o => !/mug_metal|bag_duffel/.test(o.item));
  [ // no banco dele (x 18–19, z 19): lampião de um lado, rádio do outro; o taco encostado no chão, à mão
    ['objeto.lantern_hurricane', 19.25, 19.0, { y: .49 }], ['objeto.radiored_ground', 17.85, 19.0, { y: .49, giro: [0, 25, 0] }], ['objeto.baseballbat', 17.15, 19.1, { giro: [0, 10, 0] }], ['objeto.canteenclay_ground', 19.1, 19.6], ['objeto.lantern_hurricane', 15.8, 18.3],   // e um lampião ao lado da porta do abrigo
    // cozinha: junto da panela e do outro banco (x 21, z 22–23)
    ['objeto.cooler_ground', 22.0, 21.3, { giro: [0, 90, 0] }], ['objeto.canopendogfood', 20.95, 21.15], ['objeto.cancloseddogfood', 21.2, 21.4], ['objeto.mug_metal', 21.0, 22.0, { y: .49 }],
    // energia e ferramentas: encostados na parede leste do abrigo, em fila
    ['modelo.generator', 18.75, 15.4, { giro: [0, 90, 0] }], ['objeto.gascan_ground', 18.6, 16.45], ['objeto.toolbox_ground', 18.6, 17.2, { giro: [0, 90, 0] }],
    // dormir: junto da barraca (x 12, z 21)
    ['objeto.sleepingbag_rolled_green', 13.1, 21.3, { giro: [0, 90, 0] }], ['objeto.bag_duffel', 13.0, 22.4, { giro: [0, 90, 0] }], ['objeto.firstaidkit_camping', 13.6, 22.9],
    // caça: o rifle e o crânio junto da mesa de limpar caça (x 22, z 12)
    ['objeto.huntingrifle', 21.5, 12.9, { giro: [0, 90, 0] }], ['objeto.deerstag_skull', 23.9, 12.9],
    // a mata fecha em volta e a estrada abandonada passa ao fundo
    ['veiculo.car_pickupburnt', 10.4, 26.2, { w: 2, d: 5, rot: 1, giro: [0, 14, 0] }], ['veiculo.car_smallcar_burnt', 26.8, 26.4, { w: 2, d: 5, giro: [0, -20, 0] }],
    ['vegetacao.arvore_virginiapine', 15.2, 25.6], ['vegetacao.arvore_canadianhemlock', 17.6, 28.2], ['vegetacao.arvore_virginiapine', 22.4, 27.4], ['vegetacao.arvore_americanholly', 11.6, 23.4],
    ['vegetacao.arvore_riverbirch', 25.2, 19.4], ['vegetacao.arvore_virginiapine', 19.4, 11.2], ['vegetacao.arvore_canadianhemlock', 11.6, 12.6], ['vegetacao.arvore_dogwood', 25.0, 12.0],
    ['vegetacao.arvore_virginiapine', 20.6, 13.0], ['objeto.ARBUSTO', 16.6, 24.4], ['objeto.ARBUSTO', 23.4, 24.8], ['objeto.ARBUSTO', 11.8, 17.4]].forEach(a => obj(...a));
  const mapa = await CE.montarSandbox(cena, cat, { x: AB0, z: AB0 }); TL.modoFP(false); mapa.C.G.visible = false;   // o cenário do episódio volta a ser montado no modo normal
  const G = prop(new THREE.Group());                                             // luzes: só contam enquanto o grupo está visível
  const fogo = new THREE.PointLight('#ff8a30', 0, 16, 1.15), lua = new THREE.DirectionalLight('#8fa6e0', 0), frio = new THREE.AmbientLight('#2c3a58', 0), lamp = new THREE.PointLight('#ffb060', 0, 6, 1.5), lamp2 = new THREE.PointLight('#ffc070', 0, 3.2, 1.4); G.add(fogo, lua, lua.target, frio, lamp, lamp2);
  fogo.castShadow = true; fogo.shadow.mapSize.set(1024, 1024); fogo.shadow.bias = -.004; fogo.shadow.radius = 5; fogo.shadow.camera.near = .15;   // o fogo projeta as sombras compridas do acampamento
  const livro = PZ.propMesh('w_bookhand', 'bookred'); livro.material.side = THREE.DoubleSide;   // pegada do livro medida no teaser (capa3d.js 'diario')
  livro.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(.0177, .0107, .0062), new THREE.Quaternion().setFromEuler(new THREE.Euler(...[-11.7984, 87.0744, -81.8605].map(d => d * Math.PI / 180), 'XYZ')), new THREE.Vector3(1, 1, 1)));
  const LV = prop(new THREE.Group(), S.pz.bones.Bip01_Prop2); LV.add(livro);
  const lenha = ST.FIRE.children.filter(o => o.isMesh && /Icosahedron|Cylinder/.test(o.geometry.type));   // pedras e gravetos feitos à mão do efeito: a cena já tem a fogueira do jogo (regra 14)
  // camada de cinema (só na abertura): vinheta + o MANUAL, duas capas de couro com o emblema do canal partido no meio
  const main = document.getElementById('main'), div = (css, pai = main) => { const d = document.createElement('div'); d.style.cssText = css; pai.appendChild(d); return d; };
  const vin = div('position:absolute;inset:0;pointer-events:none;z-index:30;display:none;background:radial-gradient(78% 60% at 50% 52%,rgba(0,0,0,0) 55%,rgba(0,0,0,.62) 100%)');
  const man = div('position:absolute;inset:0;pointer-events:none;z-index:60;display:none;perspective:2600px;overflow:hidden');
  const couro = 'position:absolute;top:0;width:50%;height:100%;backface-visibility:hidden;background-color:#3a0a0d;';
  const emb = lado => `background-image:url(./assets/logo/logo-emblema-1x1.png),radial-gradient(120% 70% at ${lado ? 0 : 100}% 50%,#7a1418 0%,#3a0a0d 62%,#210506 100%);background-repeat:no-repeat;background-size:860px 860px,100% 100%;background-position:${lado ? '-430px' : 'calc(100% + 430px)'} 50%,0 0;`;
  const capaE = div(couro + emb(0) + 'left:0;transform-origin:0 50%', man), capaD = div(couro + emb(1) + 'left:50%;transform-origin:100% 50%', man);
  CN.telhadoDuasAguas(mapa.C, 13, 17, 14, 17, '#9a7850');   // telhado 3D de duas águas, de tábuas (o mesmo da cabana do lago)
  mapa.C.G.traverse(o => { if (/^ab\d/.test(o.userData.uid || '') && !o.userData.abEsc && o.children[0] && !o.isMesh) { o.userData.abEsc = 1; if (!/car_|arvore|ARBUSTO|arbusto/.test(o.name)) o.scale.multiplyScalar(.74); } });   // objetos do chão um pouco menores: lidos de perto pela câmera de cinema
  // luz como no jogo (luzmapa.js): noite escura de verdade; só o fogo e os lampiões abrem clarão no chão, nas paredes e nas árvores
  const LZ = await import('./luzmapa.js'), LF = await import('./luz.js'), { LUZ_ITEM } = await import('./assets/luzes.js');
  const LM = LZ.luzMapa(mapa.C, { i0: -2, j0: -2, i1: 40, j1: 40, ambiente: 'noite' }), kL = Object.keys(LUZ_ITEM).find(k => /Lantern_Hurricane/i.test(k)) || Object.keys(LUZ_ITEM).find(k => /Lantern/i.test(k));
  const luzes = { LM, fogo: LF.luz('fogueira', { mapa: LM, raio: 8 }), l1: LF.luz(kL, { mapa: LM }), l2: LF.luz(kL, { mapa: LM }) };
  _AB = { luzes, mapa, G, fogo, lua, frio, lamp, lamp2, LV, TL, ST, CN, lenha, vin, man, capaE, capaD, nevoa: new THREE.FogExp2('#0a101e', .038) };
}
const AB = { fogo: [AB0 + 20.1, AB0 + 21.1], ele: [AB0 + 19.0, AB0 + 19.68], lamp: [AB0 + 16.3, AB0 + 18.8], lamp2: [AB0 + 19.75, AB0 + 19.5],   // ladrilhos da cena: fogueira (g11), o lugar dele e o lampião do abrigo (g6)
  zs: [[6, 1.64, 3.44, 0], [2, 1.79, 4.63, 9], [11, 3.25, 3.93, 17]] };                 // zumbis: [modelo, distância dele, desvio de lado, fase]; parados atrás dele, do lado oposto ao fogo
const _za = new THREE.Vector3();
export function aberturaFogueira(f, dur, ctx) {
  const A = _AB; if (!A) return; const kc = Math.round(AB_CORTE * dur), n = f < kc ? 0 : 1, u = n ? clamp((f - kc) / (dur - kc)) : clamp(f / kc);   // plano e quanto dele já passou
  if (!A.antes) { A.antes = Object.values(S.pz.meshes).map(m => [m, m.visible]); A.antes.forEach(([m]) => { if (m.userData.extra) m.visible = false; }); if (S.pz.meshes.pack) S.pz.meshes.pack.visible = true;   // personagem padrão: sem as peças que o episódio veste
    A.fog0 = scene.fog; A.lenha.forEach(o => { o.visible = false; });
    A.zcor = []; AB.zs.forEach(([m]) => Z[m].g.traverse(o => [].concat(o.material || []).forEach(x => { if (x.color) { A.zcor.push([x, x.color.clone()]); x.color.multiplyScalar(.16); } }))); }   // zumbis = silhuetas
  A.mapa.C.show(); A.G.visible = A.LV.visible = true; A.vin.style.display = 'block'; scene.fog = A.nevoa; light('dark'); hemi.intensity = .3; sun.color.set('#8fa6e0'); sun.intensity = .9; A.luzOn = true;   // sun = a lua: sombra das árvores no chão
  const [fx, fz] = AB.fogo, [ex, ez] = AB.ele, treme = .5 * Math.sin(f * .9) + .3 * Math.sin(f * 2.3 + 1) + .2 * Math.sin(f * 4.1 + 2);
  A.ST.fire(fx, fz, f); A.fogo.position.set(fx, .6, fz); const raio = n ? 0 : Math.max(0, 1 - Math.abs(f - 9) / 2.5) + .6 * Math.max(0, 1 - Math.abs(f - 14) / 2);   // relâmpago ao longe no plano geral: dois clarões frios
  A.luzes.fogo.set(f, fx, fz, 1); A.luzes.l1.set(f, AB.lamp[0], AB.lamp[1], 1); A.luzes.l2.set(f, AB.lamp2[0], AB.lamp2[1], n ? .3 : .7); A.luzes.LM.ambiente(.08 + raio * .42).update(f);   // o relâmpago clareia a mata inteira por um instante
  hemi.intensity = .16 + raio * .5; sun.color.set('#8fa6e0'); sun.intensity = .35 + raio * 1.5;
  A.fogo.intensity = (n ? 1.8 : 8.5) + 1.4 * treme; A.frio.intensity = (n ? .5 : .7) + raio * 4;
  A.lamp.position.set(AB.lamp[0], 1.1, AB.lamp[1]); A.lamp.intensity = 4.5; A.lamp2.position.set(AB.lamp2[0], .35, AB.lamp2[1]); A.lamp2.intensity = (n ? 1.0 : 2.4) + .2 * treme;   // luz saindo pela porta do abrigo e o lampião ao lado dele                                             // o lampião do abrigo aceso: segundo ponto de luz
  A.CN.neblina(f, n ? .13 : .2, { cor: '#8fa0c0' });                                                                    // neblina do jogo passando devagar
  // ninguém age: ele sentado, lendo (só a respiração do clipe); os zumbis do jogo parados atrás dele, na borda da luz
  const dl = Math.hypot(ex - fx, ez - fz), D = { x: (ex - fx) / dl, z: (ez - fz) / dl }, L = { x: -D.z, z: D.x };       // D = do fogo para ele; L = de lado
  AB.zs.forEach(([m, d, lat, fase]) => { const x = ex + D.x * d + L.x * lat, z = ez + D.z * d + L.z * lat; pose(Z[m], { x, z, ry: U.face(x, z, ex, ez), clip: ['z_idle', f * .5 + fase, true] }); });
  pose(S, { x: ex, z: ez, ry: U.face(ex, ez, fx, fz), clip: ['s_satchair', 20 + f * .35, true, ['s_read', 24 + f * .3, true]] }); S.bat.visible = false; S.hammer.visible = false; S.posClip = null; PZ.apoiar(S, 0);
  let olho, alvo, fov, luaDe;
  if (n === 0) { olho = { x: fx + lerp(7.0, 6.5, u), y: lerp(5.7, 4.9, u), z: fz + lerp(8.7, 8.1, u) }; alvo = { x: fx - 1.2, y: .6, z: fz - 1.0 }; fov = 44; luaDe = [-8, 10, -10]; }
  else { const d = lerp(1.6, 1.48, u); olho = { x: fx - D.x * d + L.x * -.75, y: .8, z: fz - D.z * d + L.z * -.75 }; alvo = { x: ex + .32, y: 1.1, z: ez }; fov = 46; luaDe = [D.x * 9, 10, D.z * 9]; }
  A.lua.position.set(ex + luaDe[0], luaDe[1], ez + luaDe[2]); A.lua.target.position.set(ex, 0, ez); A.lua.intensity = (n ? 1.3 : 1.2) + raio * 4;   // luar por trás de quem está em quadro (contraluz)
  ctx.cam(fx, fz, 6, 1); livre(olho, alvo, fov); A.TL.fpCamera(camP);
  // transição: o manual fecha sobre a cena (bate no último quadro) — abrir é com aberturaFogueira.fim()
  const fc = clamp((f - (dur - AB_FECHA)) / (AB_FECHA - 2)), q = fc * fc * fc; A.man.style.display = fc > 0 ? 'block' : 'none';
  A.capaE.style.transform = `translateX(${-100 * (1 - q)}%)`; A.capaD.style.transform = `translateX(${100 * (1 - q)}%)`; A.capaE.style.opacity = A.capaD.style.opacity = 1;
}
// depois da abertura (ep3d.js chama a cada quadro com f = quadros desde o fim dela): o manual abre como livro e mostra o episódio; depois devolve o mundo
aberturaFogueira.fim = f => { const A = _AB; if (!A) return; if (A.luzOn) { A.luzes.LM.desligar(); A.luzOn = false; }
  if (A.antes) { S.posClip = null; A.zcor.forEach(([x, c]) => x.color.copy(c)); A.antes.forEach(([m, v]) => { m.visible = v; }); A.antes = null; A.lenha.forEach(o => { o.visible = true; }); scene.fog = A.fog0; livre(null); A.CN.neblina(0, 0); A.mapa.C.G.visible = false; A.ST.FIRE.visible = false; A.vin.style.display = 'none'; }
  const a = clamp(f / AB_ABRE), q = a * a * (3 - 2 * a); A.man.style.display = f >= 0 && a < 1 ? 'block' : 'none';
  A.capaE.style.transform = `rotateY(${-104 * q}deg)`; A.capaD.style.transform = `rotateY(${104 * q}deg)`; A.capaE.style.opacity = A.capaD.style.opacity = a < .8 ? 1 : (1 - a) / .2; };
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
// Fica logo depois da tela 3D no DOM (títulos e modais desenham por cima) e segue o objeto pela câmera. Uso:
//   const seta = setaObjeto();  ... a cada quadro: seta(objeto3D ou null, quadro da cena)
export function setaObjeto(cor = '#ffb020') {
  const GL = document.getElementById('gl'), el = document.createElement('div'); el.textContent = '▼';
  el.style.cssText = `position:absolute;left:0;top:0;pointer-events:none;font:900 58px/1 Inter,sans-serif;color:${cor};text-shadow:0 3px 10px #000,0 0 2px #000;display:none`;
  GL.after(el);
  return (o, lf) => { if (!o || !o.visible) { el.style.display = 'none'; return; }
    const b = new THREE.Box3().setFromObject(o), v = new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y + .06, (b.min.z + b.max.z) / 2).project(cam);
    const x = GL.offsetLeft + (v.x + 1) / 2 * GL.clientWidth, y = GL.offsetTop + (1 - v.y) / 2 * GL.clientHeight, entra = clamp(lf / 8), bob = Math.sin(lf / 5) * 9;
    el.style.display = 'block'; el.style.opacity = entra; el.style.transform = `translate(${x - 29}px, ${y - 64 + bob - (1 - entra) * 30}px)`; };
}
