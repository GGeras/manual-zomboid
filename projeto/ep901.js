// EP 901 — laboratório do mundo (ver ep901.cfg.js)
import { THREE, S, scene, PZ } from './engine.js';
import { camOn, sombras, umaLuz } from './cenarios.js';
import { montarSandbox } from './cena.js';
import { rodar, prepara, seq, hora, luz, maos, lampiao, cenario, mundoDoJogo, bichoDoJogo } from './tomada.js';
import { passa, rastro } from './passante.js';
import { tvLigada } from './mundo.js';
const Q = new URLSearchParams(location.search), CASA = Q.has('casa'), TV = Q.has('tv') || CASA, H = +(Q.get('h') || 20.6), ler = u => fetch(u).then(r => r.json());
if (Q.has('nuvens')) window.EP.mundo = { nuvens: +Q.get('nuvens') };
[...scene.children].forEach(c => { if (!c.isLight) c.visible = false; });
window.__TILES.push((async () => PZ.addModelos((await import('./assets/pz/itens/' + (await import('./assets/pz/itens/_index.js')).default.fryingpan.cat + '.js')).default))());
prepara('s_idle', 's_walk', 's_lootlow');
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i])), CENA = await ler(`./assets/sandbox/${CASA ? 'casaDentro' : TV ? 'rua' : 'lago'}.cena.json`);
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi|animal)\./.test(o.item) && o.item !== 'objeto.fryingpan'); delete CENA.clima;
const MAPA = await montarSandbox(CENA, catalogo, { x: 500, z: 500 }), W = (i, j) => new THREE.Vector3(500.5 + i, 0, 500.5 + j), C = CASA ? W(5.2, 7) : TV ? W(5, 15) : W(17.4, 19.6);
umaLuz(MAPA.C.G); sombras(MAPA.C.G); sombras(S.g); umaLuz(S.g); mundoDoJogo(MAPA.C.G, CENA.objetos, catalogo); cenario(MAPA.C.G);
if (CASA) { /* só a luz da janela */ } else if (TV) { let tv = null; MAPA.C.G.traverse(o => { if (!tv && /television/.test(o.userData.tile || '')) tv = o; }); tvLigada(tv); }
else { let fg = null; MAPA.C.G.traverse(o => { if (!fg && /^camping_01_[45]$/.test(o.userData.tile || '')) fg = o; }); lampiao(fg, { item: 'fogueira', raio: 6 }); }
luz({ metade: 12, estacao: 'verao', sol: .72 });
const GUAX = bichoDoJogo('A_raccoon'), SUL = Math.PI / 4, LESTE = Math.PI / 2;
const anda = q => { const u = Math.max(0, Math.min(1, (q - 10) / 90)); return new THREE.Vector3(C.x - 1 + 2.6 * u, 0, C.z); }, FIM = anda(200);
rastro({ T: 2, de: 12, ate: 98, em: anda, partes: 2 });
const cena = (c, p) => { hora(H); camOn(c, p.x, p.z, 7); }, ONDE = new THREE.Vector3(C.x - .55, 0, C.z + .5);
rodar([
  (lf, f, len, c) => { seq(lf, f, anda(0), SUL, [[0, 's_idle'], [25, 's_lootlow'], [80, 's_idle']], { novo: true }); maos({ R: 'fryingpan' }, [{ q: 45, mao: 'R', larga: 'fryingpan', chao: 'fryingpan', onde: ONDE }]); cena(c, C); },
  (lf, f, len, c) => { seq(lf, f, anda(0), SUL, [[0, 's_idle']], { novo: true }); maos({}); if (!TV) passa(GUAX, lf, 'raccoon_walk', { ref: C, tras: [2, 6], meia: 4, desde: 0 }); cena(c, C); },
  (lf, f, len, c) => { seq(lf, f, anda(lf), LESTE, [[0, 's_idle'], [10, 's_walk'], [100, 's_idle']], { novo: true }); maos({}); cena(c, C); },
  (lf, f, len, c) => { seq(lf, f, FIM, SUL, [[0, 's_idle']], { novo: true }); maos({}); cena(c, C); },
], { antes: f => MAPA.atualizar?.(f) });
