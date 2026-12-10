// cena.js — monta no vídeo a cena salva pela Sandbox da Central (.cena.json), com o mesmo código dos episódios
// (tiles.js para sprites, pz.js para malhas, veículos, animais e personagens). Como cada item entra vem do campo
// "cena" do catalogo.json (pipeline/catalogo.py). A página precisa de window.EP.pz = true.
//   const S = await montarSandbox(cena, catalogo);   // catalogo = { id: item }
//   S.atualizar(quadro);  S.camera();  S.faltando (itens que o vídeo ainda não sabe colocar)
import { THREE, scene, PZ, S as SOBREV, Z, pose } from './engine.js';
import * as TL from './tiles.js';
import META from './assets/tiles/meta.js';
import GIROS from './assets/tiles/giros.js';

const n4 = (p, ids) => ids.map(i => p + i);
// mesmas chaves e sprites de plataforma/app/src/sandbox/montador.ts (mudou lá, muda aqui)
export const PISOS = {
  grama: n4('blends_natural_01_', [16, 21, 22, 23]), terra: n4('blends_natural_01_', [64, 69, 70, 71]),
  asfalto: n4('floors_exterior_street_01_', [0, 1, 2, 3, 4, 5]), calcada: n4('floors_exterior_tilesandstone_01_', [0, 1, 2]),
  madeira: ['floors_interior_tilesandwood_01_42'], cozinha: ['floors_interior_tilesandwood_01_0'],
};
// [parede W, parede N, canto, janela W, janela N]; vão de porta do jogo = parede + 10
const PARTES = { siding: ['walls_exterior_house_01_', [32, 33, 34, 40, 41]], tijolo: ['walls_exterior_house_01_', [4, 5, 6, 12, 13]],
  bege: ['walls_interior_house_01_', [36, 37, 38, 44, 45]], tora: ['walls_logs_', [0, 1, 2, 8, 9]] };

const giro = rot => -rot * Math.PI / 2;
// para onde a frente de cada malha olha; a Sandbox usa frente = -z no giro 0
const FRENTE = { malha: 0, veiculo: Math.PI / 2, animal: Math.PI, pessoa: Math.PI };

const lotes = new Map();
async function carregarItem(c) {
  if (PZ.hasMesh(c.malha) || c.arq === 'models') return;
  if (!lotes.has(c.arq)) lotes.set(c.arq, import('./assets/pz/' + c.arq + '.js').then(m => PZ.addModelos(m.default)));
  await lotes.get(c.arq);
}

export async function montarSandbox(cena, catalogo, { x = 500, z = 500 } = {}) {
  const itens = cena.objetos.map(o => ({ o, c: catalogo[o.item]?.cena, anim: o.anim && catalogo[o.anim]?.cena }));
  const faltando = itens.filter(i => !i.c).map(i => i.o.item);
  const usaveis = itens.filter(i => i.c);
  for (const { c } of usaveis) {
    if (c.como === 'malha') await carregarItem(c);
    else if (c.como === 'veiculo') await PZ.loadVeiculos([c.tipo]);
    else if (c.como === 'iso') await PZ.loadIso();
  }

  const C = TL.cena(x + .5, z + .5);   // ladrilho (i, j) da cena ocupa [i, i+1) como na Sandbox
  const anims = [];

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
    C.chao(lista, Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs), { pula: (i, j) => !tem.has(i + ',' + j), y: .012 + andar * TL.WALL_H });
  }

  for (const p of cena.paredes) {
    const def = PARTES[p.tex];
    if (!def) { faltando.push('parede ' + p.tex); continue; }
    const [pre, ids] = def, n = p.lado === 'o' ? 0 : 1, lado = p.lado === 'o' ? 'W' : 'N';
    let nome = pre + ids[p.abertura === 'janela' ? n + 3 : n];
    const o = { y: p.andar * TL.WALL_H };
    if (p.abertura === 'porta') {
      const vao = pre + (ids[n] + 10);
      if (META[vao]) nome = vao; else o.de = TL.WALL_H * .8;   // sprite do vão não extraído: só a faixa de cima
    }
    C.parede(lado, nome, p.x, p.z, o);
  }

  for (const { o, c, anim } of usaveis) {
    const girado = o.rot % 2 ? [o.d, o.w] : [o.w, o.d];
    const cx = o.x + (girado[0] - 1) / 2, cz = o.z + (girado[1] - 1) / 2, y = o.andar * TL.WALL_H;
    const por = (obj, frente) => { obj.position.set(cx, y, cz); obj.rotation.y = frente + giro(o.rot); C.G.add(obj); return obj; };
    if (c.como === 'sprite') {   // o giro troca o desenho (lados [S, E, N, W] do jogo); sem o lado, fica o do catálogo
      const l = GIROS[c.sprite], base = l ? l.indexOf(c.sprite) : -1, nome = base >= 0 && l[(base - o.rot + 4) % 4] || c.sprite;
      const m = C.obj(nome, cx, cz); m.position.y = y; }
    else if (c.como === 'malha') { const g = new THREE.Group(); g.add(PZ.itemModel(c.malha, c.tex)); por(g, FRENTE.malha); }
    else if (c.como === 'iso') { const g = new THREE.Group(); g.add(PZ.objetoIso(c.nome)); por(g, FRENTE.malha); }
    else if (c.como === 'veiculo') por(PZ.vehicle(c.tipo, 'vermelho'), FRENTE.veiculo);
    else if (c.como === 'animal') {
      const a = por(PZ.animalPZ(c.malha, 1.94 * c.escala, c.raca || null), FRENTE.animal);
      const clip = anim?.como === 'pose' && anim.de === 'animal' ? anim.clip : c.clips + '_idle';
      anims.push(f => PZ.animalClip(a, clip, f, true));
    } else if (c.como === 'zumbi' || c.como === 'sobrevivente') {
      const zumbi = c.como === 'zumbi';
      const h = zumbi ? Z[c.n] : SOBREV;
      const clip = anim?.como === 'pose' && anim.de !== 'animal' ? anim.clip : (zumbi ? 'z_idle' : 's_idle');
      anims.push(f => { h.g.visible = true; if (!zumbi) { const com = !anim; if (h.bat) h.bat.visible = com; if (h.hammer) h.hammer.visible = false; } pose(h, { x: x + .5 + cx, z: z + .5 + cz, ry: FRENTE.pessoa + giro(o.rot), clip: [clip, f, true] }); h.g.position.y += y; });
    } else faltando.push(o.item);
  }

  await Promise.all(window.__TILES || []);
  C.show();
  return { C, faltando, atualizar: f => anims.forEach(a => a(f)) };
}
