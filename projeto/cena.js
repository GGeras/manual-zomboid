// cena.js — monta no vídeo a cena salva pela Sandbox da Central (.cena.json), com o mesmo código dos episódios
// (tiles.js para sprites, pz.js para malhas, veículos, animais e personagens). Como cada item entra vem do campo
// "cena" do catalogo.json (pipeline/catalogo.py). A página precisa de window.EP.pz = true.
//   const S = await montarSandbox(cena, catalogo);   // catalogo = { id: item }
//   S.atualizar(quadro);  S.camera();  S.faltando (itens que o vídeo ainda não sabe colocar)
// Cena com take (câmera guardada na Sandbox): S.camera() usa a câmera livre e devolve true; paredes ganham espessura
// e os móveis entram em 3D (pipeline/pz/moveis3d.py). Sem take devolve false e a câmera é a do episódio (setCam).
// O vídeo mostra a faixa central 9:16 do visor (a Sandbox tem o "Quadro do vídeo").
import { THREE, scene, PZ, S as SOBREV, Z, pose, setCam, livre, camP, ACTD, relogio } from './engine.js';
import * as TL from './tiles.js';
import META from './assets/tiles/meta.js';
import GIROS from './assets/tiles/giros.js';
import PALETAS from './assets/tiles/paletas.js';

// chãos e paredes-base do jogo (pipeline/pz/tiles_bases.py): as mesmas da Sandbox
export const PISOS = Object.fromEntries(Object.entries(PALETAS.pisos).map(([k, v]) => [k, v.sprites]));
export const PAREDES = PALETAS.paredes;   // w/n = parede; jw/jn = janela; pw/pn = vão de porta (null = o jogo não tem)

const giro = rot => -rot * Math.PI / 2;

// Ações v3 do engine (acao.* do catálogo; clipe 'acao_<nome>') em loop: o mesmo pose()/jogo() dos episódios, com o tempo
// dando a volta a cada `periodo` quadros. p(f) = parâmetros do pose no quadro f do loop; arma = taco na mão (golpes e guarda).
const L = n => PZ.clipLen(n) - 1;
const golpe = (k, base) => { const d = ACTD[k][0], per = Math.max(d + 12, L(base)); return { arma: true, periodo: () => per, p: f => ({ guard: 1, [k]: f <= d ? f / d : -1 }) }; };
const parado = (k, base, v = 1) => ({ periodo: () => L(base), p: () => ({ [k]: v }) });
export const ACOES = {
  swing: golpe('swing', 's_idlebat'), shove: golpe('shove', 's_idlebat'), stomp: golpe('stomp', 's_idlebat'),
  guard: { ...parado('guard', 's_idlebat'), arma: true }, slump: parado('slump', 's_breath'), crouch: parado('crouch', 's_sneakidle'),
  hold: parado('hold', 's_read'), lean: parado('lean', 's_idle', .5),
  sit: { periodo: () => L('s_sitground_in') + L('s_sitground'), p: f => ({ sit: Math.min(1, f / L('s_sitground_in')) }) },
  flinch: { periodo: () => L('z_hit') + 30, p: f => ({ flinch: f }) },
  attack: { periodo: () => L('z_lunge'), p: f => ({ attack: Math.max(.001, f / L('z_lunge')) }) },
  bite: { periodo: () => L('z_bite'), p: f => ({ bite: Math.max(.001, f / L('z_bite')) }) },
  zdead1: { periodo: () => L('z_deathleft') + 30, p: f => ({ dead: f, deadStyle: 1 }) },
  zdead2: { periodo: () => L('z_death') + 30, p: f => ({ dead: f, deadStyle: 2 }) },
  jolt: { periodo: () => 30, p: f => ({ dead: 999, deadStyle: 0, jolt: f }) },
};
export const acaoDoClipe = clip => /^acao_/.test(clip || '') ? ACOES[clip.slice(5)] : null;
// para onde a frente de cada malha olha; a Sandbox usa frente = -z no giro 0
const FRENTE = { malha: 0, veiculo: Math.PI / 2, animal: Math.PI, pessoa: Math.PI };

// peças montadas por código: cenarios.js (com o C da cena) e sets.js (grupos prontos, que o vídeo esconde a cada quadro: vai a cópia)
// árvore e arbusto variam pelo ladrilho (k), como no jogo: a mesma peça repetida não vira cópia idêntica
// plantio_<cultura> e veg_<grupo> (vegetacao.js): o desenho escolhido na Sandbox (o.anim = nome do sprite; padrão: saudável no último
// estágio / 1º desenho do tileset), em placas cruzadas: plantio como planta({ d3 }), folhas como o arbusto3d
export function spriteVegetal(VG, nome, s) {
  const P = nome.startsWith('plantio_') && VG.VEG.plantio[nome.slice(8)], G = nome.startsWith('veg_') && VG.VEG.grupos[nome.slice(4)];
  const lista = P ? Object.values(P.estados).flat() : G ? G.sprites.map(([n]) => n) : [];
  return s && lista.includes(s) ? s : P ? P.estados.saudavel[P.estados.saudavel.length - 1] : lista[0];
}
function pecaDeCodigo(nome, C, i, j, CN, SETS, VG, anim) {
  const k = Math.abs(Math.floor(i) * 73856093 ^ Math.floor(j) * 19349663) >>> 0;
  // revisão 14/12 (Bruno: o catálogo é para a Sandbox): árvores e arbustos em 3D (placas cruzadas com os desenhos do jogo), como no catálogo
  if (nome === 'arvore') return CN.arvore3d(C, i, j, 'verao', k % 2);
  if (nome.startsWith('arvore_')) { const esp = nome.slice(7);   // espécie do jogo (vegetacao.js); bordo e azevinho: árvore em caixas (XL)
    return VG.arvoreEspecie(C, i, j, esp, { k: k % 2, d3: true, ...(VG.CAIXAS.has(esp) ? { tam: 'xl' } : {}) }); }
  if (nome.startsWith('plantio_')) return VG.cruzadas(C, i, j, [spriteVegetal(VG, nome, anim)]);
  if (nome.startsWith('veg_')) return CN.arbusto3d(C, i, j, spriteVegetal(VG, nome, anim));
  if (nome === 'ARBUSTO') return CN.arbusto3d(C, i, j, CN.ARBUSTO[k % CN.ARBUSTO.length]);
  if (nome === 'arbustoFruta') return CN.arbustoFruta3d(C, i, j, k);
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

export async function montarSandbox(cena, catalogo, { x = 500, z = 500 } = {}) {
  // anim da Sandbox = 'animacao.<clipe>'; as ações v3 (clipe 'acao_<nome>') vivem no item acao.<nome>
  const animDe = a => a && (catalogo[a]?.cena || catalogo[a.replace(/^animacao\.acao_/, 'acao.')]?.cena);
  const itens = cena.objetos.map(o => ({ o, c: catalogo[o.item]?.cena, anim: animDe(o.anim) }));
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
  const VG = usaveis.some(i => i.c.como === 'codigo' && /^(arvore|plantio|veg)_/.test(i.c.peca)) ? await import('./vegetacao.js') : null;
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
  }

  for (const { o, c, anim } of usaveis) {
    const girado = o.rot % 2 ? [o.d, o.w] : [o.w, o.d];
    // posição livre (x, z com fração), altura sobre o piso (o.y) e giro livre nos 3 eixos (o.giro, graus; ordem Y, X, Z), como no montador da Sandbox
    const cx = o.x + (girado[0] - 1) / 2, cz = o.z + (girado[1] - 1) / 2, y = o.andar * TL.WALL_H + (o.y || 0);
    const [gx, gy, gz] = (o.giro || [0, 0, 0]).map(v => v * Math.PI / 180);
    const por = (obj, frente) => { obj.position.set(cx, y, cz); obj.rotation.set(gx, frente + giro(o.rot) + gy, gz, 'YXZ'); obj.userData.uid = o.uid; C.G.add(obj); return obj; };   // uid (13/12): o episódio acha o objeto do mapa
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
    else if (c.como === 'codigo') pecaDeCodigo(c.peca, C, cx, cz, CN, SETS, VG, o.anim);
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
      const clip = anim?.como === 'pose' && anim.de !== 'animal' ? anim.clip : (zumbi ? 'z_idle' : 's_idle'), acao = acaoDoClipe(clip);
      anims.push(f => { h.g.visible = true; if (!zumbi) { const com = !anim || !!acao?.arma; if (h.bat) h.bat.visible = com; if (h.hammer) h.hammer.visible = false; }
        const lugar = { x: x + .5 + cx, z: z + .5 + cz, ry: FRENTE.pessoa + giro(o.rot) };
        if (acao) { const q = f % acao.periodo(); relogio(q); pose(h, { ...lugar, ...acao.p(q) }); } else pose(h, { ...lugar, clip: [clip, f, true] });
        h.g.position.y += y; });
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
