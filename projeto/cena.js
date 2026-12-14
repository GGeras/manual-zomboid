// cena.js — monta no vídeo a cena salva pela Sandbox da Central (.cena.json), com o mesmo código dos episódios
// (tiles.js para sprites, pz.js para malhas, veículos, animais e personagens). Como cada item entra vem do campo
// "cena" do catalogo.json (pipeline/catalogo.py). A página precisa de window.EP.pz = true.
//   const S = await montarSandbox(cena, catalogo);   // catalogo = { id: item }
//   S.atualizar(quadro);  S.camera();  S.faltando (itens que o vídeo ainda não sabe colocar)
// Cena com take (câmera guardada na Sandbox): S.camera() usa a câmera livre e devolve true; paredes ganham espessura
// e os móveis entram em 3D (pipeline/pz/moveis3d.py). Sem take devolve false e a câmera é a do episódio (setCam).
// O vídeo mostra a faixa central 9:16 do visor (a Sandbox tem o "Quadro do vídeo").
import { THREE, scene, PZ, S as SOBREV, Z, pose, setCam, livre, camP } from './engine.js';
import * as TL from './tiles.js';
import META from './assets/tiles/meta.js';
import GIROS from './assets/tiles/giros.js';
import PALETAS from './assets/tiles/paletas.js';

// chãos e paredes-base do jogo (pipeline/pz/tiles_bases.py): as mesmas da Sandbox
export const PISOS = Object.fromEntries(Object.entries(PALETAS.pisos).map(([k, v]) => [k, v.sprites]));
export const PAREDES = PALETAS.paredes;   // w/n = parede; jw/jn = janela; pw/pn = vão de porta (null = o jogo não tem)

const giro = rot => -rot * Math.PI / 2;
// para onde a frente de cada malha olha; a Sandbox usa frente = -z no giro 0
const FRENTE = { malha: 0, veiculo: Math.PI / 2, animal: Math.PI, pessoa: Math.PI };

// peças montadas por código: cenarios.js (com o C da cena) e sets.js (grupos prontos, que o vídeo esconde a cada quadro: vai a cópia)
// árvore e arbusto variam pelo ladrilho (k), como no jogo: a mesma peça repetida não vira cópia idêntica
function pecaDeCodigo(nome, C, i, j, CN, SETS, VG, tam) {
  const k = Math.abs(Math.floor(i) * 73856093 ^ Math.floor(j) * 19349663) >>> 0;
  if (nome === 'arvore') return CN.arvore(C, i, j, 'verao', k % 2);
  if (nome.startsWith('arvore_')) return VG.arvoreEspecie(C, i, j, nome.slice(7), { k: k % 2, tam });   // espécie do jogo (vegetacao.js); o.tam na cena (13/12): muda/normal/jumbo/xl/xxl
  if (nome === 'ARBUSTO') return C.placa(CN.ARBUSTO[k % CN.ARBUSTO.length], i, j);
  if (nome === 'arbustoFruta') return CN.arbustoFruta(C, i, j, k);
  if (nome === 'collector') SETS.collector(0, 0);
  const o = (nome === 'collector' ? SETS.COL : SETS[nome]).clone();
  o.traverse(m => (m.visible = nome !== 'collector' || m.visible)); o.visible = true; o.position.set(C.x(i) - C.G.position.x, 0, C.z(j) - C.G.position.z); C.G.add(o); return o;
}

const lotes = new Map();
async function carregarItem(c) {
  if (PZ.hasMesh(c.malha) || c.arq === 'models') return;
  if (!lotes.has(c.arq)) lotes.set(c.arq, import('./assets/pz/' + c.arq + '.js').then(m => PZ.addModelos(m.default)));
  await lotes.get(c.arq);
}

let moveis3d = null;
async function movel3d(sprite) {
  const d = await (moveis3d ||= fetch(new URL('./assets/tiles/moveis3d.json', import.meta.url)).then(r => r.json()));
  const item = d.itens[sprite];
  if (!item) return null;
  const m = d.modelos[item.m], tex = await new THREE.TextureLoader().loadAsync(m.tex);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide }), g = new THREE.Group();
  for (const [w, h, p, x, y, z, faces] of m.caixas) {
    const caixa = new THREE.BoxGeometry(w, h, p).translate(x, y, z), uv = caixa.attributes.uv;
    faces.forEach(([u0, v0, u1, v1], f) => { for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0)); });
    const me = new THREE.Mesh(caixa, mat); me.castShadow = true; g.add(me);
  }
  g.rotation.y = item.base * Math.PI / 2;   // o modelo olha para +z; o item pode ser o desenho de outro lado
  return new THREE.Group().add(g);
}

// TELHADO 3D (13/12, curta Helicóptero): duas águas com as tábuas do jogo (textura.telhado_*: o topo plano roofs_NN_54/55 é um losango;
// desentortado num quadrado, vira a tábua de 1 ladrilho, repetida pela água) e as empenas com a mesma parede da casa (o sprite da
// parede W ou N com a UV da parede de perto, como um 2º andar cortado no triângulo). Cumeeira ao longo do lado maior.
//   cena.telhados = [{ x0, z0, x1, z1 (ladrilhos de dentro da casa), tex: 'roofs_01_54', parede: 'tora', altura: 1.3, beiral: .3 }]
const imagem = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('telhado: falta ' + src)); i.src = src; });
async function telhado(C, t, faltando) {
  const def = PAREDES[t.parede || 'tora'], H = TL.WALL_H, alt = t.altura ?? 1.3, b = t.beiral ?? .3, aoX = t.x1 - t.x0 >= t.z1 - t.z0;
  if (!def || !META[t.tex || 'roofs_01_54']) { faltando.push('telhado ' + (t.tex || '') + ' ' + (t.parede || '')); return; }
  const im = await imagem('./assets/tiles/' + (t.tex || 'roofs_01_54') + '.png'), cy = im.height - 32;   // centro do losango (âncora do piso)
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  g.setTransform(1, 1, -2, 2, 2 * cy, -2 * cy); g.drawImage(im, 0, 0);   // (x, y) do losango → (u, v) do quadrado; as tábuas correm ao longo de v
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 4;
  // em coordenadas da casa: c = ao longo da cumeeira, s = de um beiral ao outro
  const [c0, c1, s0, s1] = aoX ? [t.x0 - .5, t.x1 + .5, t.z0 - .5, t.z1 + .5] : [t.z0 - .5, t.z1 + .5, t.x0 - .5, t.x1 + .5], sm = (s0 + s1) / 2, meia = (s1 - s0) / 2;
  const ang = Math.atan2(alt, meia), L = c1 - c0 + 2 * b, rampa = (meia + b) / Math.cos(ang), M = new THREE.MeshBasicMaterial({ map: tx, side: THREE.DoubleSide });
  const poe = (m, c, y, s, rx) => { if (aoX) { m.position.set(c, y, s); m.rotation.x = rx; } else { m.position.set(s, y, c); m.rotation.set(0, Math.PI / 2, 0); m.rotateX(rx); }
    m.userData.telhado = true; m.castShadow = m.receiveShadow = true; C.G.add(m); return m; };
  for (const lado of [-1, 1]) {   // cada água: tábua fina, a UV conta 1 ladrilho por metro (tábuas descendo a água)
    const geo = new THREE.BoxGeometry(L, .07, rampa), uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L, uv.getY(i) * rampa);
    const sMeio = sm + lado * (meia + b) / 2, yMeio = H + alt - alt * (meia + b) / 2 / meia + .035;   // meio da água (da cumeeira ao beiral)
    poe(new THREE.Mesh(geo, M), (c0 + c1) / 2, yMeio, sMeio, lado * ang); }
  poe(new THREE.Mesh(new THREE.BoxGeometry(L, .1, .22), M), (c0 + c1) / 2, H + alt + .06, sm, 0);   // cumeeira
  // empenas: um pedaço por ladrilho da parede de ponta, com a UV da parede de perto (uvDireto do tiles.js) e subido um andar
  const sp = await imagem('./assets/tiles/' + (aoX ? def.w : def.n) + '.png'), tp = new THREE.Texture(sp); tp.colorSpace = THREE.SRGBColorSpace; tp.needsUpdate = true;
  const MP = new THREE.MeshBasicMaterial({ map: tp, alphaTest: .45, side: THREE.DoubleSide }), topo = s => alt * Math.max(0, 1 - Math.abs(s - sm) / meia);
  for (const cp of [c0, c1]) for (let j = s0 + .5; j < s1; j++) {
    const cortes = [j - .5, ...(sm > j - .5 && sm < j + .5 ? [sm] : []), j + .5], pos = [], uvs = [];
    const uvDe = (r, y) => { const u = r + .5, px = aoX ? 66 - u * 64 : 60 + u * 64, py = 195 + u * 32 - (y / H) * 193.5; return [px / sp.width, 1 - py / sp.height]; };
    for (let k = 0; k < cortes.length - 1; k++) { const a = cortes[k], e = cortes[k + 1], q = [[a, 0], [e, 0], [e, topo(e)], [a, 0], [e, topo(e)], [a, topo(a)]];
      q.forEach(([s, y]) => { pos.push(...(aoX ? [cp, H + y, s] : [s, H + y, cp])); uvs.push(...uvDe(s - j, y)); }); }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    const m = new THREE.Mesh(ge, MP); m.userData.telhado = true; m.castShadow = m.receiveShadow = true; C.G.add(m); }
}

export async function montarSandbox(cena, catalogo, { x = 500, z = 500 } = {}) {
  const itens = cena.objetos.map(o => ({ o, c: catalogo[o.item]?.cena, anim: o.anim && catalogo[o.anim]?.cena }));
  const faltando = itens.filter(i => !i.c).map(i => i.o.item);
  const usaveis = itens.filter(i => i.c);
  for (const { c } of usaveis) {
    if (c.como === 'malha') await carregarItem(c);
    else if (c.como === 'veiculo') await PZ.loadVeiculos([c.tipo]);
    else if (c.como === 'iso' || c.como === 'porta' && c.chave.startsWith('cerca_')) await PZ.loadIso();
  }

  const take = cena.camera;
  TL.modoFP(!!take);
  const usaCodigo = usaveis.some(i => i.c.como === 'codigo');
  const CN = (cena.lugar || cena.clima || usaCodigo) ? await import('./cenarios.js') : null;
  const SETS = (usaCodigo || cena.clima === 'chuva') ? await import('./sets.js') : null;
  const VG = usaveis.some(i => i.c.como === 'codigo' && i.c.peca.startsWith('arvore_')) ? await import('./vegetacao.js') : null;
  // lugar pronto (cenarios.js), no meio do terreno: o mesmo código dos episódios, travado
  let lugar = null;
  if (cena.lugar) {
    if (!CN[cena.lugar]) faltando.push('lugar ' + cena.lugar);
    else (lugar = CN[cena.lugar](x + .5 + Math.floor((cena.largura || 1) / 2), z + .5 + Math.floor((cena.profundidade || 1) / 2)).C).show();
  }
  const C = TL.cena(x + .5, z + .5);   // ladrilho (i, j) da cena ocupa [i, i+1) como na Sandbox
  const anims = [], pessoas = {};

  // pisos: uma chamada por textura e andar (mesma variação por ladrilho da Sandbox)
  const grupos = new Map();
  for (const p of cena.pisos) {
    const k = p.andar + '|' + p.tex;
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(p);
  }
  for (const [k, ts] of grupos) {
    const [andar, tex] = k.split('|'), lista = PISOS[tex];
    if (!lista) { faltando.push('piso ' + tex); continue; }
    const tem = new Set(ts.map(t => t.x + ',' + t.z)), xs = ts.map(t => t.x), zs = ts.map(t => t.z);
    C.chao(lista, Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs), { pula: (i, j) => !tem.has(i + ',' + j), y: .012 + andar * TL.WALL_H, encaixe: !!take });
  }

  for (const p of cena.paredes) {
    const def = PAREDES[p.tex];
    if (!def) { faltando.push('parede ' + p.tex); continue; }
    const l = p.lado === 'o' ? 'w' : 'n', lado = l.toUpperCase();
    let nome = p.abertura === 'janela' && def['j' + l] || def[l];
    const o = { y: p.andar * TL.WALL_H, ...(take && { h: TL.WALL_H, encaixe: true }) };   // de perto, a sobra acima do desenho aparecia
    if (p.abertura === 'porta') {
      const vao = def['p' + l];
      if (META[vao]) nome = vao; else o.de = TL.WALL_H * .8;   // o jogo não tem o vão: só a faixa de cima
    }
    C.parede(lado, nome, p.x, p.z, o);
    if (p.barricada) C.parede(lado, 'carpentry_01_' + (6 + 2 * Math.min(4, p.barricada) + (l === 'n' ? 1 : 0)), p.x, p.z, { y: o.y, off: p.off ?? .06 });   // 13/12: janela barricada (1 a 4 tábuas do jogo); p.off = lado das tábuas (+ = ladrilho da parede, - = o vizinho)
  }
  for (const t of cena.telhados || []) await telhado(C, t, faltando);   // telhado 3D com a tábua do jogo (13/12)

  for (const { o, c, anim } of usaveis) {
    const girado = o.rot % 2 ? [o.d, o.w] : [o.w, o.d];
    // posição livre (x, z com fração), altura sobre o piso (o.y) e giro livre nos 3 eixos (o.giro, graus; ordem Y, X, Z), como no montador da Sandbox
    const cx = o.x + (girado[0] - 1) / 2, cz = o.z + (girado[1] - 1) / 2, y = o.andar * TL.WALL_H + (o.y || 0);
    const [gx, gy, gz] = (o.giro || [0, 0, 0]).map(v => v * Math.PI / 180);
    const por = (obj, frente) => { obj.userData.item = o.item; if (o.escala) obj.scale.setScalar(o.escala); obj.position.set(cx, y, cz); obj.rotation.set(gx, frente + giro(o.rot) + gy, gz, 'YXZ'); obj.userData.uid = o.uid; C.G.add(obj); return obj; };   // uid (13/12): o episódio acha o objeto do mapa
    const movel = take && c.como === 'sprite' && await movel3d(c.sprite);
    if (movel) por(movel, 0);
    else if (c.como === 'sprite' && c.partes) {   // móvel de vários ladrilhos: cada parte no seu ladrilho, do lado que o giro pede
      const L = ['S', 'E', 'N', 'W'], lado = L[(L.indexOf(c.base) - o.rot % 4 + 4) % 4], ps = c.partes[lado] || c.partes[c.base];
      for (const [nome, px, py] of ps) { const m = C.obj(nome, o.x + px, o.z + py); m.position.y = y; }
    } else if (c.como === 'sprite') {   // o giro troca o desenho (lados [S, E, N, W] do jogo); sem o lado, fica o do catálogo
      const l = GIROS[c.sprite], base = l ? l.indexOf(c.sprite) : -1, nome = base >= 0 && l[(base - o.rot + 4) % 4] || c.sprite;
      const m = C.obj(nome, cx, cz); m.position.y = y; }
    else if (c.como === 'malha') { const g = new THREE.Group(); g.add(PZ.itemModel(c.malha, c.tex)); por(g, FRENTE.malha); }
    else if (c.como === 'iso') { const g = new THREE.Group(); g.add(PZ.objetoIso(c.nome)); por(g, FRENTE.malha); }
    else if (c.como === 'codigo') pecaDeCodigo(c.peca, C, cx, cz, CN, SETS, VG, o.tam);
    else if (c.como === 'roupa') { const g = new THREE.Group(), p = PZ.pecaDeRoupa(c.malha, c.tex); g.add(p); g.updateMatrixWorld(true); p.position.y = -new THREE.Box3().setFromObject(g, true).min.y; por(g, FRENTE.pessoa); }
    else if (c.como === 'porta') por(PZ.porta(c.chave), FRENTE.malha);
    else if (c.como === 'veiculo') por(PZ.vehicle(c.tipo, o.cor || 'vermelho', { ferrugem: o.ferrugem, dano1: o.dano1, dano2: o.dano2, semRodas: o.semRodas }), FRENTE.veiculo);   // 13/12: ferrugem, dano e rodas tiradas (pz.js)   // o.cor (13/12): pintura do carro na cena ('#rrggbb' ou faixa da PALETA_VEICULO)
    else if (c.como === 'animal') {
      const a = por(PZ.animalPZ(c.malha, 1.94 * c.escala, c.raca || null), FRENTE.animal);
      const clip = anim?.como === 'pose' && anim.de === 'animal' ? anim.clip : c.clips + '_idle';
      anims.push(f => PZ.animalClip(a, clip, f, true));
    } else if (c.como === 'zumbi' || c.como === 'sobrevivente' || c.como === 'personagem') {
      const zumbi = c.como === 'zumbi';
      // personagem de curta (pz.js PERSONAGENS): um humanPZ próprio por cena; o S do engine some para não aparecer junto
      const h = zumbi ? Z[c.n] : c.como === 'personagem' ? (pessoas[c.chave] ||= (SOBREV.g.visible = false, PZ.humanPZ(PZ.PERSONAGENS[c.chave], scene))) : SOBREV;
      const clip = anim?.como === 'pose' && anim.de !== 'animal' ? anim.clip : (zumbi ? 'z_idle' : 's_idle');
      anims.push(f => { h.g.visible = true; if (!zumbi) { const com = !anim; if (h.bat) h.bat.visible = com; if (h.hammer) h.hammer.visible = false; } pose(h, { x: x + .5 + cx, z: z + .5 + cz, ry: FRENTE.pessoa + giro(o.rot), clip: [clip, f, true] }); h.g.position.y += y; });
    } else faltando.push(o.item);
  }

  await Promise.all(window.__TILES || []);
  C.show();
  // clima: o mesmo código dos episódios (chuva de sets.js; neve, neblina e calor de cenarios.js), em volta do que a câmera olha
  const meio = take ? take.alvo : [(cena.largura || 1) / 2, 0, (cena.profundidade || 1) / 2];
  if (cena.clima) anims.push(f => { const px = x + meio[0], pz = z + meio[2];
    if (cena.clima === 'chuva') { SETS.rain(px, pz, f); CN.clima('chuva'); }
    else if (cena.clima === 'neve') { CN.neve(px, pz, f); CN.clima('neve'); }
    else if (cena.clima === 'neblina') CN.neblina(f, .7, { at: [px, 0, pz] });
    else if (cena.clima === 'calor') CN.calor(f, 1); });
  // céu 360° (ceu.js, 13/12): só com take guardado (câmera livre olha o horizonte); a cor de cinema (look) é do pos.py
  if (cena.ceu && take) { const CEU = await import('./ceu.js'); if (CEU.CEUS[cena.ceu]) CEU.aplicarCeu(THREE, scene, cena.ceu, { largura: 2048 }); }
  const camera = () => {
    if (!take) return false;
    const [px, py, pz] = take.pos, [tx, ty, tz] = take.alvo;
    setCam(x + tx, z + tz, 6, ty, { still: true });   // o sol e a sombra acompanham o alvo
    livre({ x: x + px, y: py, z: z + pz }, { x: x + tx, y: ty, z: z + tz }, take.fov);
    TL.fpCamera(camP);
    return true;
  };
  return { C, lugar, faltando, camera, atualizar: f => { C.show(); lugar?.show(); anims.forEach(a => a(f)); } };
}
