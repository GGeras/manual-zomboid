// mundo.js (Bruno 22/12: "simulando uma situação real, não um mundo parado") — o LUGAR vivo sem o episódio pedir: o mato, as flores e as árvores
// balançam na rajada do vento do jogo (extra/clima2.js) e a água ondula. Medido (pipeline/vivo.mjs): EP60, sem isto, tinha 0,7% do quadro vivo.
// Padrão no EP ≥ 63 (antes disso só com EP.mundo). EP.mundo: false desliga; { vento: 0..1, dir: 1|-1, nuvens: 0..1, agua: 0..1 } ajusta.
// O cenário entra sozinho: montarSandbox (cena.js) se apresenta em window.__MAPAS. Tudo é função do quadro (nenhum estado entre quadros).
import { THREE } from './engine.js';
import * as CL2 from './extra/clima2.js';
const NN = (/ep(\d+)/.exec(location.pathname) || [])[1];
export const ligado = () => { const v = window.EP && window.EP.mundo; return v ?? +NN >= 63; };
const PLANTA3D = /grasstuft|nettles|dandelion|plantain|comfrey|sage|mallow|ginseng|treebranch_leaf/;

// água: brilho em ondas pelo ponto do mundo, andando com o vento; a cor média da água fica a do desenho (a informação não muda)
const U = { uOndaT: { value: 0 }, uOndaK: { value: 0 } }, OK = new WeakSet();
function agua(m) { if (OK.has(m)) return; OK.add(m); const ant = m.onBeforeCompile, k0 = m.customProgramCacheKey;
  m.onBeforeCompile = (sh, r) => { if (ant) ant.call(m, sh, r); Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec2 vOnda;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 oW = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        oW = instanceMatrix * oW;
      #endif
        vOnda = ( modelMatrix * oW ).xz; }`);
    sh.fragmentShader = 'varying vec2 vOnda; uniform float uOndaT; uniform float uOndaK;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      { vec2 p = vOnda + .16 * vec2( sin( vOnda.y * 3.1 + uOndaT * 1.1 ), sin( vOnda.x * 2.7 - uOndaT * .9 ) );
        float a = sin( p.x * 5.2 - p.y * 3.4 - uOndaT * 1.9 ), b = sin( p.x * 2.3 + p.y * 6.1 + uOndaT * 1.4 ), c = sin( ( p.x - p.y ) * 1.1 - uOndaT * .8 );
        float o = a * b * .6 + c * .4;
        diffuseColor.rgb *= 1.0 + uOndaK * ( o * .22 + pow( max( 0.0, a * b ), 6.0 ) * .55 ); }`); };
  m.customProgramCacheKey = () => (k0 ? k0.call(m) : '') + '|onda'; m.needsUpdate = true; }

const LISTA = new WeakMap();
const partes = mp => { let r = LISTA.get(mp); if (r) return r; const aguas = [], plantas = [];
  for (const C of [mp.C, mp.lugar]) if (C && C.G) { C.G.traverse(m => { if (m.userData.agua && m.material) aguas.push(m); }); C.G.children.forEach(g => { if (PLANTA3D.test(g.userData.itemMapa || g.userData.item || '')) plantas.push(g); }); }
  LISTA.set(mp, r = { aguas, plantas }); return r; };
/** Um quadro do lugar vivo. Chamado pelo rodar() do kit a cada quadro, depois da tomada (o mapa só aparece quando ela o mostra). */
export function mundoVivo(f) { if (!ligado()) return; const mapas = (window.__MAPAS || []).filter(m => m.C && m.C.G.visible !== false); if (!mapas.length) return;
  const o = typeof window.EP.mundo === 'object' ? window.EP.mundo : {}, chove = mapas.some(m => /vento|tempestade/.test(m.clima || '')), P = mapas.map(partes);
  P.forEach(p => p.aguas.forEach(m => agua(m.material))); U.uOndaT.value = f / 30; U.uOndaK.value = o.agua ?? 1;
  if (!chove) CL2.vento(f, o.vento ?? .4, { C: mapas.flatMap(m => [m.C, m.lugar]).filter(Boolean), alvos: P.flatMap(p => p.plantas), dir: o.dir, nuvens: o.nuvens ?? false }); }   // clima vento/tempestade do mapa já move tudo
