// Filtros de cinema no 3D (13/12, curta "O começo"): profundidade de campo de verdade (o primeiro plano desfoca) e cor/efeito por "estado"
// (pensamento, fala, alerta...). Pega o renderer pelo scene.onBeforeRender e passa a desenhar a cena num alvo com profundidade, depois em 2 passes:
//   1) desfoque por profundidade (círculo de confusão; o que está mais perto que o foco "espalha" por cima do que está atrás) + borda desfocada
//   2) cor (saturação, contraste, tinta), aberração cromática, vinheta, pulso vermelho e flash.
// Uso: const F = filtros3d(scene); a cada quadro F.set({ foco: metros, abertura, borda, sat, contraste, tinta:[r,g,b], tintaK, aber, vinheta, pulso, flash }).
// O look do vídeo (halo, grão, vinheta base) continua no pipeline/cinema.py; isto só soma o que muda com a cena.
import { THREE } from './engine.js';

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const DOF = `varying vec2 vUv; uniform sampler2D tCor, tProf; uniform vec2 res; uniform float near, far, foco, abertura, maxR, borda, focoX, focoY;
float linZ(float d){ return near * far / (far - d * (far - near)); }
float coc(vec2 uv){ float z = linZ(texture2D(tProf, uv).x); float c = abertura * abs(z - foco) / max(z, .01);
  vec2 p = (uv - vec2(focoX, focoY)) * vec2(res.x / res.y, 1.); c += borda * maxR * smoothstep(.18, .62, length(p));
  return min(c, maxR); }
void main(){ float c0 = coc(vUv), z0 = linZ(texture2D(tProf, vUv).x); vec4 soma = vec4(texture2D(tCor, vUv).rgb, 1.);
  if (maxR > .5) { const int N = 72; const float GA = 2.39996;
    for (int i = 1; i < N; i++) { float r = maxR * sqrt(float(i) / float(N)); float a = float(i) * GA; vec2 o = vec2(cos(a), sin(a)) * r;
      vec2 uv = vUv + o / res; float cs = coc(uv), zs = linZ(texture2D(tProf, uv).x);
      float ce = zs < z0 - .05 ? cs : min(cs, c0);   // o que está na frente espalha por cima; o que está atrás não vaza no que está em foco
      float w = smoothstep(r - 1., r, ce);
      soma += vec4(texture2D(tCor, uv).rgb, 1.) * w; } }
  gl_FragColor = vec4(soma.rgb / soma.a, 1.); }`;
const COR = `varying vec2 vUv; uniform sampler2D tCor; uniform vec2 res; uniform float sat, contraste, tintaK, aber, vinheta, pulso, flash; uniform vec3 tinta;
void main(){ vec2 p = vUv - .5; float r2 = dot(p * vec2(res.x / res.y, 1.), p * vec2(res.x / res.y, 1.));
  vec2 d = normalize(p + 1e-5) * aber * (.3 + 2.2 * r2) / res;
  vec3 c = vec3(texture2D(tCor, vUv + d).r, texture2D(tCor, vUv).g, texture2D(tCor, vUv - d).b);
  float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, sat);
  c = max(vec3(0.), (c - .18) * contraste + .18);
  c = mix(c, c * tinta * 1.6, tintaK);
  float borda = smoothstep(.08, .55, r2);
  c *= 1. - vinheta * borda;
  c = mix(c, c * vec3(1.5, .3, .25) + vec3(.035, 0., 0.), pulso * (.35 + .65 * borda));
  c += flash;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`;

export function filtros3d(scene, W = 1080, H = 1920) {
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
  rt.depthTexture = new THREE.DepthTexture(W, H); rt.depthTexture.type = THREE.UnsignedIntType;
  const rt2 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
  const oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = g => { const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), g)); return s; };
  const u1 = { tCor: { value: rt.texture }, tProf: { value: rt.depthTexture }, res: { value: new THREE.Vector2(W, H) }, near: { value: .03 }, far: { value: 400 },
    foco: { value: 2 }, abertura: { value: 0 }, maxR: { value: 18 }, borda: { value: 0 }, focoX: { value: .5 }, focoY: { value: .5 } };
  const u2 = { tCor: { value: rt2.texture }, res: { value: new THREE.Vector2(W, H) }, sat: { value: 1 }, contraste: { value: 1 }, tinta: { value: new THREE.Vector3(1, 1, 1) },
    tintaK: { value: 0 }, aber: { value: 0 }, vinheta: { value: 0 }, pulso: { value: 0 }, flash: { value: 0 } };
  const s1 = quad(new THREE.ShaderMaterial({ uniforms: u1, vertexShader: VERT, fragmentShader: DOF, depthTest: false, depthWrite: false }));
  const s2 = quad(new THREE.ShaderMaterial({ uniforms: u2, vertexShader: VERT, fragmentShader: COR, depthTest: false, depthWrite: false }));
  const api = { ligado: new URLSearchParams(location.search).get('filtros') !== '0',
    set(o) { for (const [k, v] of Object.entries(o)) { if (k === 'tinta') u2.tinta.value.set(...v); else if (u1[k]) u1[k].value = v; else if (u2[k]) u2[k].value = v; } } };
  const antes = scene.onBeforeRender;
  scene.onBeforeRender = function (r, ...resto) { antes && antes.call(this, r, ...resto); if (r.__filtros) return; r.__filtros = true;
    const desenha = r.render.bind(r);
    r.render = (s, c) => { if (s !== scene || !api.ligado) return desenha(s, c);
      const alvo = r.getRenderTarget(); u1.near.value = c.near; u1.far.value = c.far;
      r.setRenderTarget(rt); desenha(s, c); r.setRenderTarget(rt2); desenha(s1, oc); r.setRenderTarget(alvo); desenha(s2, oc); }; };
  return api;
}
