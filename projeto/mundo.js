// mundo.js (Bruno 22/12: "simulando uma situação real, não um mundo parado") — o LUGAR vivo sem o episódio pedir: o mato, as flores e as árvores
// balançam na rajada do vento do jogo (extra/clima2.js) e a água ondula. Medido (pipeline/vivo.mjs): EP60, sem isto, tinha 0,7% do quadro vivo.
// Padrão no EP ≥ 63 (antes disso só com EP.mundo). EP.mundo: false desliga; { vento: 0..1, dir: 1|-1, nuvens: 0..1, agua: 0..1 } ajusta.
// O cenário entra sozinho: montarSandbox (cena.js) se apresenta em window.__MAPAS. Tudo é função do quadro (nenhum estado entre quadros).
import { THREE, scene } from './engine.js';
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

// fogueira acesa: brasa do jogo (camping_01_5, o desenho da fogueira acesa) + a chama animada Fire_01 por cima. A luz tremendo (tremorFogo) é acabamento
// de cinema: no código do jogo o raio e a cor da luz da fogueira são firmes (IsoFire.lightOscillator não é usado por método nenhum)
const BRASA = ligado() ? await new THREE.TextureLoader().loadAsync('assets/tiles/camping_01_5.png').then(t => { t.colorSpace = THREE.SRGBColorSpace; return t; }, () => null) : null;
export const tremorFogo = f => ligado() ? .88 + .07 * Math.sin(f * .37) + .05 * Math.sin(f * .83 + 1.7) : 1;
function fogueira(m, n) { if (BRASA && m.userData.tile === 'camping_01_4') m.traverse(x => { if (x.isMesh && x.material.map) { const b = BRASA.clone(); b.flipY = x.material.map.flipY; b.magFilter = x.material.map.magFilter; b.minFilter = x.material.map.minFilter; b.generateMipmaps = x.material.map.generateMipmaps; b.needsUpdate = true; x.material = x.material.clone(); x.material.map = b; } });
  const c = CL2.chama(n * 11), p = m.getWorldPosition(new THREE.Vector3()); m.parent.add(c.m); m.parent.worldToLocal(p); c.em(p.x, p.y + (m.isGroup ? .4 : .1), p.z); return { m, c }; }

// cortina: presa em cima, a barra anda de leve no plano da parede (EP.mundo.cortina: 0..1, 0 = janela fechada sem corrente de ar)
const _c = new THREE.Matrix4(), _bx = new THREE.Box3();
function cortina(m, f, k) { let u = m.userData.barra; if (!u) { m.updateMatrix(); const g = _bx.setFromObject(m), eN = g.max.x - g.min.x >= g.max.z - g.min.z; u = m.userData.barra = { eN, topo: g.max.y - m.parent.getWorldPosition(new THREE.Vector3()).y }; }
  const s = k * .07 * (.45 + .55 * Math.sin(f * .045 + m.position.x)) * Math.sin(f * .11 + m.position.z * 1.7); m.updateMatrix();
  _c.set(1, u.eN ? s : 0, 0, u.eN ? -s * u.topo : 0, 0, 1, 0, 0, 0, u.eN ? 0 : s, 1, u.eN ? 0 : -s * u.topo, 0, 0, 0, 1); m.matrixAutoUpdate = false; m.matrix.premultiply(_c); m.matrixWorldNeedsUpdate = true; }

// TV ligada (IsoTelevision.updateLightSource): luz azulada que muda sozinha: vermelho 0,58 + 0,25 × v, verde = azul 0,65 a 0,85, raio 1 + 3 × v.
// tvLigada(obj) no preparo do episódio, só quando a TV está ligada na fala (precisa de energia); devolve a luz
const TVS = [], sorte = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export function tvLigada(obj, o = {}) { const l = new THREE.PointLight('#ffffff', 0, 4, 1); l.userData.fonte = 'tv'; scene.add(l); TVS.push({ obj, l, fala: o.fala !== false }); return l; }
const luzTV = f => TVS.forEach((t, n) => { let v = t.obj; while (v && v.visible) v = v.parent; if (v) { t.l.intensity = 0; return; }
  const q = Math.floor(f / (t.fala ? 14 : 90)) * 7 + n * 31, k = t.fala ? sorte(q) : .6 + .4 * sorte(q), b = .65 + .2 * sorte(q + 3); t.obj.getWorldPosition(t.l.position); t.l.position.y += .9;
  t.l.color.setRGB(.58 + .25 * k, b, b, THREE.SRGBColorSpace); t.l.distance = 2 + 3 * k; t.l.intensity = 1.6 * (.45 + .55 * k); });

const LISTA = new WeakMap();
const partes = mp => { let r = LISTA.get(mp); if (r) return r; const aguas = [], plantas = [], fogos = [], cortinas = [];
  for (const C of [mp.C, mp.lugar]) if (C && C.G) { C.G.traverse(m => { if (m.userData.agua && m.material) aguas.push(m); if ((m.isMesh || m.isGroup) && /^camping_01_[45]$/.test(m.userData.tile || '')) fogos.push(m); if (/^fixtures_windows_curtains/.test(m.userData.tile || '') && m.parent.userData.tile !== m.userData.tile) cortinas.push(m); }); C.G.children.forEach(g => { if (PLANTA3D.test(g.userData.itemMapa || g.userData.item || '')) plantas.push(g); }); }
  LISTA.set(mp, r = { aguas, plantas, cortinas, fogos: [...new Map(fogos.map(m => { const p = m.getWorldPosition(new THREE.Vector3()); return [p.x.toFixed(1) + ',' + p.z.toFixed(1), m]; })).values()].map(fogueira) }); return r; };
/** Um quadro do lugar vivo. Chamado pelo rodar() do kit a cada quadro, depois da tomada (o mapa só aparece quando ela o mostra). */
export function mundoVivo(f) { if (!ligado()) return; const mapas = (window.__MAPAS || []).filter(m => m.C && m.C.G.visible !== false); if (!mapas.length) return;
  const o = typeof window.EP.mundo === 'object' ? window.EP.mundo : {}, chove = mapas.some(m => /vento|tempestade/.test(m.clima || '')), P = mapas.map(partes);
  P.forEach(p => p.aguas.forEach(m => agua(m.material))); P.forEach(p => { p.fogos.forEach(x => { x.c.m.visible = x.m.visible; x.c.set(f); }); if ((o.cortina ?? .5) > 0) p.cortinas.forEach(m => cortina(m, f, o.cortina ?? .5)); }); luzTV(f);
  U.uOndaT.value = f / 30; U.uOndaK.value = o.agua ?? 1;
  if (!chove) CL2.vento(f, o.vento ?? .4, { C: mapas.flatMap(m => [m.C, m.lugar]).filter(Boolean), alvos: P.flatMap(p => p.plantas), dir: o.dir, nuvens: o.nuvens ?? false }); }   // clima vento/tempestade do mapa já move tudo
