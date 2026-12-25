// luzmapa.js — ILUMINAÇÃO DINÂMICA COMO NO JOGO (10/12). Desligada por padrão: só a cena que chamar luzMapa(C) usa;
// os cenários e episódios existentes continuam exatamente como estão.
//
// Como o jogo faz (LightingJNI, nativo): a luz é calculada por CANTO de ladrilho; cada sprite pega a luz do ladrilho onde está; as fontes
// (IsoLightSource: posição, raio, cor) e a lanterna (updateTorch: direção e cone) somam por cima do ambiente; parede bloqueia, janela deixa
// passar. O jar não traz a curva de queda (é C++): aqui ela é uma aproximação (suave, zero no raio), a calibrar com prints depois.
//
// Aqui: uma grade (DataTexture) com a luz de cada canto da cena, recalculada a cada quadro (depende só do quadro f: render determinístico).
//  • sprites (MeshBasicMaterial: chão, parede, móvel, árvore): cor × luz. Piso lê a luz do ponto (degradê entre cantos, como o jogo);
//    parede/objeto/sprite em pé lê a luz do ladrilho da base dele (como o jogo).
//  • modelos 3D (personagem, zumbi, objetos): ambiente pelas luzes do motor (hemi/sun, ajustadas ao ambiente) + a parte das fontes da grade.
//  • fogo, fumaça e brilhos (blending aditivo, Sprite, Points) não escurecem.
// Só ambiente (sem fontes, qualquer tamanho): luzMapa(null, { i0: 0, j0: 0, i1: 0, j1: 0, ambiente: t }) — a borda da grade se estende.
// Uso:  const LM = luzMapa(C, { i0, j0, i1, j1, ambiente: 'noite' });   // área em ladrilhos da cena C (tiles.js cena())
//       const L = luz('fogueira'); ... a cada quadro: L.set(f, x, z, k); LM.update(f)   (luz.js)
//       LM.ambiente(t)  // 0 = noite, .5 = sol baixo, 1 = sol alto (ou o nome). Fixo até ser mudado (nada de ciclo sozinho).
import { THREE, scene, hemi, sun, lamps } from './engine.js';
import { luzAutomatica } from './cenarios.js';   // 19/12: a mesma luz para tudo, sem aplicar à mão
import { JANELAS } from './assets/tiles/familias.js';

const JAN = new Set(JANELAS), ESC = 4;   // a textura guarda luz/4 (8 bits): permite luz até 4× a cor do ladrilho
// ambiente: multiplicador dos sprites (linear) e as luzes do motor para os modelos. sol alto = o visual de hoje (sprites já vêm iluminados).
export const AMBIENTES = {
  noite: { spr: [.11, .13, .21], hemi: ['#6a7898', '#1a1612', .22], sun: ['#9ab0ff', .08] },
  solBaixo: { spr: [.92, .74, .56], hemi: ['#ffd9b8', '#4a3a2a', 1.6], sun: ['#ffb070', 2.2] },
  solAlto: { spr: [1, 1, 1], hemi: ['#c4d2ee', '#4a4030', 2.3], sun: ['#ffe0b8', 2.4] },
};
const ORDEM = ['noite', 'solBaixo', 'solAlto'];
export function ambienteEm(t) {   // t 0..1 → mistura dos 3 ambientes
  if (typeof t === 'string') t = ORDEM.indexOf(t) / 2;
  t = Math.min(1, Math.max(0, t)); const u = t * 2, a = AMBIENTES[ORDEM[Math.min(1, Math.floor(u))]], b = AMBIENTES[ORDEM[Math.min(2, Math.floor(u) + 1)]], s = u - Math.min(1, Math.floor(u));
  const mix = (p, q) => p.map((v, k) => v + (q[k] - v) * s), cor = (p, q) => new THREE.Color(p).lerp(new THREE.Color(q), s);
  return { spr: mix(a.spr, b.spr), hemi: [cor(a.hemi[0], b.hemi[0]), cor(a.hemi[1], b.hemi[1]), a.hemi[2] + (b.hemi[2] - a.hemi[2]) * s],
    sun: [cor(a.sun[0], b.sun[0]), a.sun[1] + (b.sun[1] - a.sun[1]) * s], t };
}

// ---------- shader: uniforms globais (uma grade ativa por vez) ----------
const U = { uLuzOn: { value: 0 }, uLuzTex: { value: null }, uLuzO: { value: new THREE.Vector2() }, uLuzN: { value: new THREE.Vector2(1, 1) }, uLuzAmb: { value: new THREE.Vector3(1, 1, 1) } };
const AMOSTRA = 'vec3 luzEm(vec3 p) { return texture2D(uLuzTex, (p.xz - uLuzO) / uLuzN).rgb * ' + ESC.toFixed(1) + '; }\n';
const DECL = 'uniform float uLuzOn; uniform sampler2D uLuzTex; uniform vec2 uLuzO; uniform vec2 uLuzN; uniform vec3 uLuzAmb; varying vec3 vLuzP;\n';
function patch(m) {
  if (m.userData.luz !== undefined) return; m.userData.luz = false;
  if (m.userData.semLuz || m.blending !== THREE.NormalBlending || !(m.isMeshBasicMaterial || m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial)) return;
  const sprite = m.isMeshBasicMaterial, ant = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { if (ant) ant(sh, r); Object.assign(sh.uniforms, U);
    sh.vertexShader = DECL + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + (sprite
      ? '#ifdef USE_INSTANCING\n vLuzP = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;\n#else\n vLuzP = (modelMatrix * vec4(0., 0., 0., 1.)).xyz;\n#endif\n'   // piso: o ponto; resto: a base
      : '#ifdef USE_INSTANCING\n vLuzP = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;\n#else\n vLuzP = (modelMatrix * vec4(transformed, 1.)).xyz;\n#endif\n'));   // 19/12 (EP58): piso Lambert instanciado lia a luz da origem da cena, não do ladrilho
    sh.fragmentShader = DECL + AMOSTRA + (sprite
      ? sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n if (uLuzOn > .5) diffuseColor.rgb *= luzEm(vLuzP);')
      : sh.fragmentShader.replace('#include <opaque_fragment>', ' if (uLuzOn > .5) outgoingLight += diffuseColor.rgb * max(luzEm(vLuzP) - uLuzAmb, 0.);\n#include <opaque_fragment>')); };
  m.customProgramCacheKey = () => 'luzmapa' + (sprite ? 's' : 'm'); m.userData.luz = true; m.needsUpdate = true;
}

// ---------- a grade ----------
let ATIVO = null, ORIG = null;
export const mapaAtivo = () => ATIVO;
export function luzMapa(C, o = {}) { luzAutomatica({ luz: false });
  const i0 = o.i0 ?? -12, j0 = o.j0 ?? -12, i1 = o.i1 ?? 12, j1 = o.j1 ?? 12, nx = i1 - i0 + 2, nz = j1 - j0 + 2;   // cantos
  const dado = new Uint8Array(nx * nz * 4), tex = new THREE.DataTexture(dado, nx, nz, THREE.RGBAFormat);
  tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const L = new Float32Array(nx * nz * 3), fontes = new Set();
  let amb = ambienteEm(o.ambiente ?? 'noite');
  // a parede bloqueia o caminho da fonte até o canto? (cruza linha x = m + .5 → parede W do ladrilho m+1; z = n + .5 → parede N de n+1)
  const bloq = (ax, az, bx, bz) => { if (!C) return false;   // sem cena: só ambiente (cenário inteiro, ver catalogo.js ?luz=)
    const passa = n => !n || JAN.has(n);
    for (let m = Math.ceil(Math.min(ax, bx) - .5); m + .5 <= Math.max(ax, bx); m++) { const X = m + .5, t = (X - ax) / (bx - ax); if (!(t > .001 && t < .999)) continue;
      if (!passa(C.paredeEm('W', m + 1, Math.round(az + (bz - az) * t)))) return true; }
    for (let n = Math.ceil(Math.min(az, bz) - .5); n + .5 <= Math.max(az, bz); n++) { const Z = n + .5, t = (Z - az) / (bz - az); if (!(t > .001 && t < .999)) continue;
      if (!passa(C.paredeEm('N', Math.round(ax + (bx - ax) * t), n + 1))) return true; }
    return false; };
  const M = {
    C, fontes, tex, i0, j0, nx, add(s) { fontes.add(s); return s; }, remove(s) { fontes.delete(s); },
    ambiente(t) { amb = ambienteEm(t); return M; }, get amb() { return amb; },
    // liga a grade: material de tudo que está na cena passa a ler a luz (fogo/brilho fica de fora). Chamar a cada quadro (update já chama).
    update(f = 0) {
      ATIVO = M; scene.traverse(c => { if ((c.isMesh || c.isSkinnedMesh) && c.material) [].concat(c.material).forEach(patch); });
      const gx = C ? C.G.position.x : 0, gz = C ? C.G.position.z : 0;
      for (let k = 0; k < nx * nz; k++) { L[k * 3] = amb.spr[0]; L[k * 3 + 1] = amb.spr[1]; L[k * 3 + 2] = amb.spr[2]; }
      for (const s of fontes) { if (!(s.k > .01)) continue; const sx = s.x - gx, sz = s.z - gz, r = s.raio, dx = Math.sin(s.ang || 0), dz = Math.cos(s.ang || 0);
        const ka = Math.max(0, Math.floor(sx - r - i0 + .5)), kb = Math.min(nx - 1, Math.ceil(sx + r - i0 + .5)), la = Math.max(0, Math.floor(sz - r - j0 + .5)), lb = Math.min(nz - 1, Math.ceil(sz + r - j0 + .5));
        const k0 = s.brilho * s.k;
        for (let b = la; b <= lb; b++) for (let a = ka; a <= kb; a++) { const cx = i0 - .5 + a, cz = j0 - .5 + b, ex = cx - sx, ez = cz - sz, d = Math.hypot(ex, ez); if (d >= r) continue;
          let q = 1 - d / r; q = q * q * (3 - 2 * q);
          if (s.curva) q = Math.pow(q, s.curva);   // @luz:lampiao,vela — miolo menor: o clarão lê como um círculo, não como a tela toda acesa
          if (s.cone && d > .3) q *= Math.min(1, Math.max(0, ((ex * dx + ez * dz) / d - s.cone) / .1));   // borda do cone suave
          if (q <= 0 || bloq(sx, sz, cx, cz)) continue; const v = (b * nx + a) * 3;
          L[v] += s.cor[0] * q * k0; L[v + 1] += s.cor[1] * q * k0; L[v + 2] += s.cor[2] * q * k0; } }
      for (let k = 0; k < nx * nz; k++) for (let c = 0; c < 3; c++) dado[k * 4 + c] = Math.min(255, Math.round(L[k * 3 + c] / ESC * 255));
      tex.needsUpdate = true;
      lamps.forEach(l => { l.intensity = 0; });   // 19/12 (Bruno: "todos os elementos com a iluminação reagindo igualmente"): os 3 postes antigos do motor perto da origem acendiam só o personagem e os modelos
      U.uLuzOn.value = 1; U.uLuzTex.value = tex; U.uLuzO.value.set(gx + i0 - .5 - .5, gz + j0 - .5 - .5); U.uLuzN.value.set(nx, nz); U.uLuzAmb.value.set(...amb.spr);
      if (!ORIG) ORIG = { hc: hemi.color.clone(), hg: hemi.groundColor.clone(), hi: hemi.intensity, sc: sun.color.clone(), si: sun.intensity };   // para desligar() voltar como estava
      // modelos: o ambiente vem das luzes do motor (o luzEm deles só soma a parte das fontes)
      hemi.color.copy(amb.hemi[0]); hemi.groundColor.copy(amb.hemi[1]); hemi.intensity = amb.hemi[2]; sun.color.copy(amb.sun[0]); sun.intensity = amb.sun[1];
      return M; },
    desligar() { if (ATIVO !== M) return; U.uLuzOn.value = 0; ATIVO = null;   // só desliga se a grade ativa for esta   // volta ao visual de antes (sprites sem multiplicar; luzes do motor como estavam)
      if (ORIG) { hemi.color.copy(ORIG.hc); hemi.groundColor.copy(ORIG.hg); hemi.intensity = ORIG.hi; sun.color.copy(ORIG.sc); sun.intensity = ORIG.si; ORIG = null; } },
  };
  return M;
}
