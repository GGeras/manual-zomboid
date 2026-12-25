// mundo.js (Bruno 22/12: "simulando uma situação real, não um mundo parado") — o LUGAR vivo sem o episódio pedir: o mato, as flores e as árvores
// balançam na rajada do vento do jogo (extra/clima2.js) e a água ondula. Medido (pipeline/vivo.mjs): EP60, sem isto, tinha 0,7% do quadro vivo.
// Padrão no EP ≥ 63 (antes disso só com EP.mundo). EP.mundo: false desliga; { vento: 0..1, dir: 1|-1, nuvens: 0..1, agua: 0..1, janela: 0..1 } ajusta.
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

// QUARTO FECHADO (23/12): pela janela entra a luz de fora no piso com a sombra da folhagem balançando no vento (na chuva, a água escorrendo no vidro) e a poeira
// aparece no feixe. Acabamento de cinema (CLAUDE.md 14): não muda dado nenhum. Força pela luz de fora (sol); EP.mundo.janela: 0..1, 0 desliga
const VJ = 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }';
const FJ = `varying vec2 vU; uniform float t, k, chuva, n; uniform vec3 cor;
  float folhas( vec2 p ) { float s = .35 * sin( t * .9 + n ) + .18 * sin( t * 2.3 + n * 2.0 ); p.x += s * ( .4 + p.y * .5 ); p.y += .12 * sin( t * 1.3 + p.x );
    float a = sin( p.x * 5.1 + 1.7 * sin( p.y * 3.3 + n ) ) * sin( p.y * 5.7 + 1.3 * sin( p.x * 2.9 - n ) ), b = sin( p.x * 11.0 + t * .8 + 2.0 * sin( p.y * 6.0 ) ) * sin( p.y * 12.0 - t * .6 );
    return smoothstep( -.25, .35, a + b * .35 ); }
  float agua( vec2 p ) { float r = 0.0; for ( int i = 0; i < 3; i ++ ) { float q = float( i ), c = p.x * ( 7.0 + q * 4.0 ) + .6 * sin( p.y * 5.0 + q * 2.0 + n ), l = floor( c ), v = fract( sin( l * 91.7 + q * 17.0 + n ) * 437.5 );
      r += smoothstep( .22, .0, abs( fract( c ) - .5 ) ) * smoothstep( .0, .5, fract( p.y * .8 - t * ( .25 + .5 * v ) + v ) ); } return .75 - .5 * clamp( r, 0.0, 1.0 ); }
  void main() { vec2 e = smoothstep( vec2( 0.0 ), vec2( .1, .07 ), vU ) * smoothstep( vec2( 0.0 ), vec2( .1, .16 ), 1.0 - vU );
    float barra = smoothstep( .012, .045, abs( vU.x - .5 ) ) * smoothstep( .012, .04, abs( vU.y - .5 ) ), v = mix( folhas( vU * vec2( 1.0, 1.7 ) ), agua( vU ), chuva );
    gl_FragColor = vec4( cor, e.x * e.y * barra * ( .22 + .78 * v ) * k ); }`;
const SOL = () => scene.children.find(l => l.isDirectionalLight), _lua = new THREE.Color('#7f9fe0'), lerp = (a, b, t) => a + (b - a) * t;
function janela(C, j, n) { const o = j.lado === 'o', g = new THREE.Group(), L = .62, F = 1.75, D = .4;   // meia largura não: L = largura do vidro, F = até onde entra, D = desvio do sol
  const pt = (u, v) => { const a = .12 + F * v, b = (u - .5) * L * (1 + .25 * v) + D * v; return o ? [j.x - .5 + a, j.y + .035, j.z + b] : [j.x + b, j.y + .035, j.z - .5 + a]; };
  const geo = new THREE.BufferGeometry(), P = [], uv = [], ix = [], N = 6; for (let r = 0; r <= N; r++) for (const u of [0, 1]) { P.push(...pt(u, r / N)); uv.push(u, r / N); if (r < N) { const q = r * 2; if (u) ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(ix);
  const mat = new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, k: { value: 0 }, chuva: { value: 0 }, n: { value: n * 1.7 }, cor: { value: new THREE.Color() } }, vertexShader: VJ, fragmentShader: FJ, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const luz = new THREE.Mesh(geo, mat), Q = 34, pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(Q * 3), 3));
  const po = new THREE.Points(pg, new THREE.PointsMaterial({ size: .028, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); po.frustumCulled = false; po.userData.uid = 'efeito.poeira_ar'; luz.userData.uid = 'efeito.luz_janela'; luz.userData.luzViva = true; luz.renderOrder = 3; g.add(luz, po); C.G.add(g);
  return { set(f, forca, chove) { const s = SOL(), dia = window.LUZ_DIA ?? Math.min(1, (s ? s.intensity : 0) / 2.4), N = window.LUZ_NOITE ?? (dia < .35 ? 1 : 0), k = forca * (lerp(dia, .2, N)) * (chove ? .55 : 1);
    mat.uniforms.t.value = f / 30; mat.uniforms.k.value = k * .5; mat.uniforms.chuva.value = chove ? 1 : 0; mat.uniforms.cor.value.set(chove ? '#c9d6df' : '#ffe0a8').lerp(_lua, N); po.material.color.copy(mat.uniforms.cor.value); po.material.opacity = Math.min(.8, k * 1.1);
    const a = pg.attributes.position; for (let q = 0; q < Q; q++) { const r = i => { const x = Math.sin((q * 7 + i) * 12.9898 + n * 3.1) * 43758.5453; return x - Math.floor(x); }, v = r(1), h = ((r(2) - f / 30 * (.01 + .02 * r(3))) % 1 + 1) % 1, [x, , z] = pt(r(4) + .05 * Math.sin(f * .02 + q), v * .9);
      a.setXYZ(q, x + .06 * Math.sin(f * .013 + q * 2), j.y + .08 + h * 1.5 * (1 - v * .75), z + .06 * Math.sin(f * .017 + q * 3)); } a.needsUpdate = true; } }; }

// CHUVA × TELHADO (23/12): o risco e o respingo somem em cima do ladrilho coberto (a câmera do jogo tira o telhado da vista, mas a chuva não entra)
const UC = { uTeto: { value: null }, uTetoO: { value: new THREE.Vector4(0, 0, 1, 1) }, uTetoOn: { value: 0 } };
function semChuvaDentro(m) { if (OK.has(m)) return; OK.add(m); const ant = m.onBeforeCompile, k0 = m.customProgramCacheKey;
  m.onBeforeCompile = (sh, r) => { if (ant) ant.call(m, sh, r); Object.assign(sh.uniforms, UC);
    sh.vertexShader = 'varying vec2 vTeto; varying vec2 vPiso;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 oT = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        oT = instanceMatrix * oT;
      #endif
        oT = modelMatrix * oT; vTeto = oT.xz; vec3 oV = vec3( viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2] ); vPiso = oT.xz - oV.xz * oT.y / max( oV.y, .1 ); }`);   // vPiso: o chão que está atrás da gota na tela
    sh.fragmentShader = 'varying vec2 vTeto; varying vec2 vPiso; uniform sampler2D uTeto; uniform vec4 uTetoO; uniform float uTetoOn;\nbool coberto( vec2 p ) { vec2 q = ( p - uTetoO.xy ) / uTetoO.zw; return q.x > 0.0 && q.y > 0.0 && q.x < 1.0 && q.y < 1.0 && texture2D( uTeto, q ).r > .5; }\n' + sh.fragmentShader.replace('void main() {', `void main() {
      if ( uTetoOn > .5 && ( coberto( vTeto ) || coberto( vPiso ) ) ) discard;`); };
  m.customProgramCacheKey = () => (k0 ? k0.call(m) : '') + '|teto'; m.needsUpdate = true; }
function telhado(mapas) { const mp = mapas.find(m => m.cobertos); UC.uTetoOn.value = mp ? 1 : 0; if (!mp) return; const c = mp.cobertos, t = c.tex ??= Object.assign(new THREE.DataTexture(Uint8Array.from({ length: c.d.length * 4 }, (_, i) => c.d[i >> 2] * 255), c.w, c.h), { needsUpdate: true });
  const p = mp.C.G.getWorldPosition(new THREE.Vector3()); UC.uTeto.value = t; UC.uTetoO.value.set(p.x - 1.5, p.z - 1.5, c.w, c.h);
  [...scene.children.filter(m => m.userData.chuva), ...CL2.malhasDaChuva()].forEach(m => semChuvaDentro(m.material)); }

const LISTA = new WeakMap();
const partes = mp => { let r = LISTA.get(mp); if (r) return r; const aguas = [], plantas = [], fogos = [], cortinas = [];
  for (const C of [mp.C, mp.lugar]) if (C && C.G) { C.G.traverse(m => { if (m.userData.agua && m.material) aguas.push(m); if ((m.isMesh || m.isGroup) && /^camping_01_[45]$/.test(m.userData.tile || '')) fogos.push(m); if (/^fixtures_windows_curtains/.test(m.userData.tile || '') && m.parent.userData.tile !== m.userData.tile) cortinas.push(m); }); C.G.children.forEach(g => { if (PLANTA3D.test(g.userData.itemMapa || g.userData.item || '')) plantas.push(g); }); }
  LISTA.set(mp, r = { janelas: (mp.janelas || []).map((j, n) => janela(mp.C, j, n)), aguas, plantas, cortinas, fogos: [...new Map(fogos.map(m => { const p = m.getWorldPosition(new THREE.Vector3()); return [p.x.toFixed(1) + ',' + p.z.toFixed(1), m]; })).values()].map(fogueira) }); return r; };
/** Um quadro do lugar vivo. Chamado pelo rodar() do kit a cada quadro, depois da tomada (o mapa só aparece quando ela o mostra). */
export function mundoVivo(f) { if (!ligado()) return; const mapas = (window.__MAPAS || []).filter(m => m.C && m.C.G.visible !== false); if (!mapas.length) return;
  const o = typeof window.EP.mundo === 'object' ? window.EP.mundo : {}, chove = mapas.some(m => /vento|tempestade/.test(m.clima || '')), P = mapas.map(partes);
  P.forEach(p => p.aguas.forEach(m => agua(m.material))); P.forEach(p => { p.fogos.forEach(x => { x.c.m.visible = x.m.visible; x.c.set(f); }); if ((o.cortina ?? .5) > 0) p.cortinas.forEach(m => cortina(m, f, o.cortina ?? .5)); }); luzTV(f);
  mapas.forEach((m, i) => P[i].janelas.forEach(j => j.set(f, o.janela ?? .8, /chuva|tempestade/.test(m.clima || ''))));
  telhado(mapas); U.uOndaT.value = f / 30; U.uOndaK.value = o.agua ?? 1;
  if (!chove) CL2.vento(f, o.vento ?? .4, { C: mapas.flatMap(m => [m.C, m.lugar]).filter(Boolean), alvos: P.flatMap(p => p.plantas), dir: o.dir, nuvens: o.nuvens ?? false }); }   // clima vento/tempestade do mapa já move tudo
