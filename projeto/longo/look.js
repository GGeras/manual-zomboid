// longo/look.js (kit) — uma luz só para tudo e o acabamento de cinema do vídeo longo (25/12, rascunho 3; Bruno: "parece que cada take/elemento
// está reagindo com a iluminação de uma forma", "mais shaders/bonito", "falta dimensão"). Céu em shader (sol no mesmo lugar da luz),
// tabela de luz por hora e clima, água com reflexo, e o pós: sombra de contato, neblina de distância, brilho, desfoque de lente, cor.
// Tudo é função do tempo (nada acumula de um quadro para o outro).
import { uT, uVento } from './mundo.js';
import { R, ponto, fumaca, chama } from './tex.js';
import { THREE } from '../engine.js';
const clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t)), sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };

// ---------- tabela de luz ----------
//        h     sol        força  céu-amb     chão-amb   amb   zênite     horizonte  neblina    dens   névoa-baixa  sombra(tom)  luz(tom)
const DIA = [
  [0, '#9db4ff', 1.15, '#5a6cab', '#1b1d2a', 1.7, '#070b18', '#1d2840', '#1a2438', .016, .25, [.86, .93, 1.12], [1, 1, 1.04]],
  [5, '#9db4ff', 1.15, '#5a6cab', '#1b1d2a', 1.7, '#0b1024', '#2a3455', '#222c48', .018, .45, [.86, .93, 1.12], [1, 1, 1.04]],
  [6.6, '#ffb48c', 2.3, '#a9b8dc', '#4c3c36', 1.9, '#3d5788', '#efbca2', '#d6b6b2', .012, .48, [.9, .93, 1.1], [1.07, 1, .93]],
  [8, '#ffd5a6', 3.0, '#bccdea', '#57462f', 1.95, '#4677b6', '#dcd8cc', '#c4ced4', .012, .45, [.93, .96, 1.07], [1.05, 1, .95]],
  [11, '#fff0d8', 3.4, '#c2d6f4', '#5e4e34', 2.0, '#3c70b4', '#bcd5e8', '#b4c9d8', .008, .12, [.95, .98, 1.04], [1.02, 1, .98]],
  [15, '#ffe4b8', 3.5, '#c2d0ee', '#5e4a30', 1.95, '#3a68aa', '#c8d5dc', '#bac6cc', .008, .08, [.94, .97, 1.05], [1.04, 1, .96]],
  [17, '#ffbb6c', 3.8, '#bdb4d6', '#543c27', 1.8, '#3a5790', '#f2c08a', '#d6ac86', .011, .18, [.9, .92, 1.1], [1.09, 1, .9]],
  [18.6, '#ff9048', 3.3, '#a095c6', '#42311f', 1.75, '#2f3f6a', '#ea9a5c', '#c48866', .014, .3, [.88, .9, 1.14], [1.1, .99, .88]],
  [20, '#a8bcff', 1.3, '#6c7ab4', '#1d1f2c', 1.75, '#0d1530', '#33406a', '#222e4e', .016, .35, [.86, .93, 1.13], [1, 1, 1.05]],
  [24, '#9db4ff', 1.15, '#5a6cab', '#1b1d2a', 1.7, '#070b18', '#1d2840', '#1a2438', .016, .25, [.86, .93, 1.12], [1, 1, 1.04]],
];
export function luzEm(h, ceu, az) {
  h = ((h % 24) + 24) % 24; let k = 0; while (k < DIA.length - 2 && h >= DIA[k + 1][0]) k++;
  const a = DIA[k], b = DIA[k + 1], t = clamp((h - a[0]) / (b[0] - a[0]));
  const c = i => new THREE.Color(a[i]).lerp(new THREE.Color(b[i]), t), n = i => a[i] + (b[i] - a[i]) * t, v = i => a[i].map((x, j) => x + (b[i][j] - x) * t);
  const L = { h, solCor: c(1), sol: n(2), ceuAmb: c(3), chaoAmb: c(4), amb: n(5), zenite: c(6), horizonte: c(7), neblina: c(8), dens: n(9), baixa: n(10), sombra: v(11), realce: v(12), sat: 1.1, nuvens: .32, chuva: 0, noite: h < 5.6 || h > 19.6 ? 1 : 0, exp: 1.0 };
  if (ceu === 'noite-lua') { L.noite = 1; }
  if (L.noite) { L.amb *= 1.45; L.sol *= 1.35; L.exp = 1.22; }
  if (ceu === 'chuva') { L.sol *= .34; L.solCor.lerp(new THREE.Color('#c4d2e4'), .8); L.ceuAmb.lerp(new THREE.Color('#a4b2c4'), .75); L.amb *= 1.16; L.zenite.set('#454d58'); L.horizonte.set('#8b959d'); L.neblina.set('#7d888f'); L.dens = .026; L.baixa = .4; L.sat = .86; L.nuvens = 1; L.chuva = 1; L.sombra = [.93, .98, 1.08]; L.realce = [.98, 1, 1.02]; }
  if (ceu === 'dia-nublado') { L.sol *= .48; L.solCor.lerp(new THREE.Color('#e4e8ec'), .6); L.amb *= 1.12; L.zenite.set('#76818e'); L.horizonte.set('#c2c8cc'); L.neblina.set('#b4bbc0'); L.dens = .016; L.sat = .96; L.nuvens = .82; }
  // sol contra céu (29/12, Klistro: "elementos sem gerar sombra, soltos"): de dia o sol manda e o céu só preenche, para a sombra aparecer
  if (!L.noite && ceu !== 'chuva' && ceu !== 'dia-nublado') { L.sol *= 1.14; L.amb *= .86; }
  const dia = h > 6 && h < 19.8, q = dia ? (h - 6) / 13.8 * Math.PI : 2.2, el = dia ? .2 + .82 * Math.sin(q) : .8;
  L.dir = new THREE.Vector3(Math.cos(q) * Math.cos(el), Math.sin(el), Math.max(.3, Math.sin(q)) * Math.cos(el)).normalize();
  // az (graus, o mesmo da câmera): o sol do lugar vem de lado para as câmeras dele — a sombra aparece no chão e o rosto não fica no escuro
  if (az !== undefined) { const e = dia ? .2 + .66 * Math.sin(q) : .8, a = az * Math.PI / 180; L.dir.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)); }
  return L;
}

// ---------- céu ----------
const RUIDO = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float nz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fb(vec2 p){ float s = 0.0, a = .5; for(int i=0;i<5;i++){ s += a*nz(p); p = mat2(1.6,1.2,-1.2,1.6)*p; a *= .5; } return s; }`;
function criaCeu(scene) {
  const U = { uT, uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uNeb: { value: new THREE.Color() }, uSol: { value: new THREE.Vector3(0, 1, 0) }, uSolCor: { value: new THREE.Color() }, uNuv: { value: .3 }, uNoite: { value: 0 } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 32), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `uniform float uT, uNuv, uNoite; uniform vec3 uZen, uHor, uNeb, uSol, uSolCor; varying vec3 vD; ${RUIDO}
    void main(){ vec3 d = normalize(vD); float y = max(d.y, 0.0);
      vec3 c = mix(uHor, uZen, pow(y, .55));
      float s = max(dot(d, uSol), 0.0);
      c += uSolCor * (pow(s, 6.0) * .22 + pow(s, 60.0) * .5) * (1.0 - uNoite * .6);
      vec2 p = d.xz / (y + .16) * 1.15 + vec2(uT * .006, uT * .0022);
      float n = fb(p * 1.3); float dn = smoothstep(.78 - uNuv * .55, .98 - uNuv * .45, n) * smoothstep(.015, .16, d.y);
      float borda = fb(p * 1.3 + uSol.xz * .18);
      vec3 claro = mix(uHor * 1.25 + .16, uSolCor * 1.05 + .08, .45 + .4 * pow(s, 3.0)); vec3 escuro = mix(uZen, uHor, .5) * .82;
      vec3 nc = mix(escuro, claro, clamp(1.15 - (borda - n * .55) * 1.9, 0.0, 1.0)) * (1.0 - uNoite * .72);
      c = mix(c, nc, dn * .93);
      c += vec3(1.0, .96, .86) * smoothstep(.99935, .99975, dot(d, uSol)) * (1.0 - dn) * (uNoite > .5 ? 1.6 : 5.0) * step(uNuv, .7);
      if (uNoite > .5) { vec2 g = floor(vec2(atan(d.z, d.x) * 260.0, d.y * 380.0)); c += vec3(.9, .93, 1.0) * step(.9965, h21(g)) * (.45 + .55 * sin(uT * 2.0 + h21(g + 3.0) * 40.0)) * smoothstep(.05, .3, d.y) * (1.0 - dn); }
      c = mix(c, uNeb, exp(-abs(d.y) * 14.0) * .85);
      gl_FragColor = vec4(c, 1.0); }` }));
  m.renderOrder = -10; m.frustumCulled = false; m.userData.semLuz = true; scene.add(m);
  return { malha: m, poe(L) { U.uZen.value.copy(L.zenite); U.uHor.value.copy(L.horizonte); U.uNeb.value.copy(L.neblina); U.uSol.value.copy(L.dir); U.uSolCor.value.copy(L.solCor); U.uNuv.value = L.nuvens; U.uNoite.value = L.noite; } };
}

// ---------- água ----------
export function criaAgua(ter, nivel) {
  if (!ter.temAgua) return null;
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const k of ter.agua) { const [x, z] = k.split(',').map(Number); x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); z0 = Math.min(z0, z); z1 = Math.max(z1, z + 1); }
  x0 -= 1.6; x1 += 1.6; z0 -= 1.6; z1 += 1.6;
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, Math.ceil((x1 - x0) * 3), Math.ceil((z1 - z0) * 3)); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
  const P = g.attributes.position, fundo = new Float32Array(P.count); for (let i = 0; i < P.count; i++) fundo[i] = nivel - ter.altura(P.getX(i), P.getZ(i)); g.setAttribute('fundo', new THREE.BufferAttribute(fundo, 1));
  const U = { uT, uOrig: { value: new THREE.Vector2() }, tRefl: { value: null }, uTexM: { value: new THREE.Matrix4() }, uSol: { value: new THREE.Vector3(0, 1, 0) }, uSolCor: { value: new THREE.Color() }, uRaso: { value: new THREE.Color() }, uLeito: { value: new THREE.Color() }, uCeuA: { value: new THREE.Color() }, uFundoC: { value: new THREE.Color() }, uEspuma: { value: new THREE.Color() }, uChuva: { value: 0 }, uBoia: { value: new THREE.Vector4() }, uVentoA: uVento };
  const mat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: true,
    vertexShader: 'attribute float fundo; uniform mat4 uTexM; varying float vF; varying vec3 vW; varying vec4 vR; void main(){ vF = fundo; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uTexM * w; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uT, uChuva, uVentoA; uniform vec2 uOrig; uniform vec3 uSol, uSolCor, uRaso, uFundoC, uEspuma, uLeito, uCeuA; uniform vec4 uBoia; uniform sampler2D tRefl; varying float vF; varying vec3 vW; varying vec4 vR; ${RUIDO}
    float onda(vec2 p){ float t = uT;
      float h = sin(dot(p, vec2(1.9, .7)) + t * 1.3) * .012 + sin(dot(p, vec2(-1.1, 2.7)) + t * 1.7) * .008;
      h += (nz(p * 1.9 + vec2(t * .28, t * .12)) - .5) * .05 + (nz(p * 4.3 - vec2(t * .2, -t * .36)) - .5) * .022 + (nz(p * 9.0 + t * .5) - .5) * .008;
      h *= uVentoA;
      if (uBoia.w > .5) { float d = distance(p, uBoia.xz - uOrig); h += sin(d * 34.0 - t * 7.0) * exp(-d * 3.2) * .012; }
      if (uChuva > .0) { for (int k = 0; k < 2; k++) { vec2 q = p * (2.2 + float(k)) + float(k) * 17.3; vec2 c = floor(q), f = fract(q) - .5; float fase = fract(t * 1.4 + h21(c)); float r = length(f - (vec2(h21(c + 1.7), h21(c + 9.1)) - .5) * .4); h += sin((r - fase * .5) * 46.0) * smoothstep(.1, .0, abs(r - fase * .5)) * (1.0 - fase) * .02 * uChuva; } }
      return h; }
    // peixes: um por célula de 3,6 quadrados, nadando em volta do centro dela (só aparecem na parte funda)
    float peixe(vec2 p){ vec2 c = floor(p / 3.6); float s = h21(c + 7.3); if (s < .25) return 0.0;
      vec2 ce = (c + .5) * 3.6 + (vec2(h21(c + 1.7), h21(c + 4.1)) - .5) * .7; float w = (.35 + .35 * h21(c + 2.9)) * (s > .6 ? 1.0 : -1.0); float a = uT * w + s * 31.0; float r = .45 + .55 * h21(c + 5.5);
      vec2 pos = ce + vec2(cos(a), sin(a)) * r, dir = vec2(-sin(a), cos(a)) * sign(w); vec2 d = p - pos; float x = dot(d, dir), y = dot(d, vec2(-dir.y, dir.x));
      y += sin(x * 17.0 - uT * 9.0 - s * 20.0) * .03 * smoothstep(.1, -.3, x);
      float corpoP = length(vec2(x / .27, y / (.075 - .03 * smoothstep(0.0, -.27, x)))); float cauda = length(vec2((x + .31) / .07, y / .07));
      return max(smoothstep(1.25, .55, corpoP), smoothstep(1.2, .6, cauda) * .8); }
    void main(){ vec2 p = vW.xz - uOrig; float e = .035;
      float h0 = onda(p); vec3 N = normalize(vec3(-(onda(p + vec2(e, 0.0)) - h0) / e, 1.0, -(onda(p + vec2(0.0, e)) - h0) / e));
      vec3 V = normalize(cameraPosition - vW);
      float fres = .025 + .975 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
      vec2 uv = vR.xy / vR.w + N.xz * .075;
      vec3 refl = texture2D(tRefl, uv).rgb;
      float prof = smoothstep(0.0, .85, vF);
      vec3 corpo = mix(uRaso, uFundoC, prof) * (.75 + .25 * N.y);
      // manchas largas (lodo, alga) e leito de seixos onde é raso: nada de azul chapado
      float man = nz(p * .55 + vec2(uT * .03, 0.0)) * .65 + nz(p * 1.6 - vec2(0.0, uT * .05)) * .35;
      corpo = mix(corpo, corpo * vec3(.7, 1.25, .8), smoothstep(.45, .75, man) * .7) * (.72 + .56 * man);
      float seixo = nz(p * 7.0) * nz(p * 13.0 + 3.1);
      corpo = mix(corpo, uLeito * (.45 + 1.3 * seixo), (1.0 - prof) * .55);
      float cau = pow(1.0 - abs(nz(p * 2.6 + vec2(uT * .25, 0.0)) - nz(p * 2.6 - vec2(0.0, uT * .2))), 9.0);
      corpo += uSolCor * cau * .11 * (1.0 - prof * .75);
      corpo *= 1.0 - .5 * peixe(p) * smoothstep(.18, .5, vF) * (1.0 - uChuva * .5);
      vec3 c = mix(corpo, refl, clamp(fres * 1.15 + .12, 0.0, 1.0));
      // relevo das ondas visível também de cima: face virada para o sol clara, a outra escura
      vec2 sd = normalize(uSol.xz + vec2(.001, .002));
      float incl = dot(N.xz, sd);
      c *= 1.0 + clamp(incl * 3.4, -.3, .42);
      c += uCeuA * smoothstep(.015, .13, -incl) * .16;
      vec3 Rr = reflect(-V, N); float g = max(dot(Rr, uSol), 0.0);
      c += uSolCor * (pow(g, 420.0) * 7.0 + pow(g, 60.0) * .18) * (1.0 - uChuva);
      // cintilação: pontos de luz que acendem e apagam na crista
      float cint = nz(p * 31.0 + vec2(uT * 1.6, -uT * .9)) * nz(p * 23.0 - vec2(uT * 1.1, uT * .8));
      c += (uSolCor * .5 + uCeuA * .6) * smoothstep(.66, .86, cint) * smoothstep(.02, .09, incl) * smoothstep(14.0, 5.0, distance(cameraPosition, vW)) * (1.0 - uChuva) * .55;
      float esp = smoothstep(.11, .0, vF) * smoothstep(.42, .78, nz(p * 6.0 + vec2(uT * .35, -uT * .25)) + .22 * sin(vF * 95.0 - uT * 2.4));
      c = mix(c, uEspuma, esp * .75);
      float a = mix(.34, .93, prof); a = clamp(max(a, fres * 1.3), 0.0, 1.0); a = max(a, esp * .8);
      a *= smoothstep(-.03, .01, vF);
      gl_FragColor = vec4(c, a); }` });
  const m = new THREE.Mesh(g, mat); m.position.y = nivel; m.userData.semLuz = true; m.userData.agua = true; m.renderOrder = 2;
  return { malha: m, U, nivel, poe(L) { U.uSol.value.copy(L.dir); U.uSolCor.value.copy(L.solCor).multiplyScalar(L.sol / 3.4);
    const luz = new THREE.Color().copy(L.solCor).multiplyScalar(L.sol * .16).add(new THREE.Color().copy(L.ceuAmb).multiplyScalar(L.amb * .2));
    U.uRaso.value.set('#4c9c8c').multiply(luz); U.uFundoC.value.set('#14505c').multiply(luz); U.uLeito.value.set('#9a8a5c').multiply(luz); U.uCeuA.value.copy(L.ceuAmb).multiplyScalar(L.amb * .42); U.uEspuma.value.set('#eef6f4').multiply(luz); U.uChuva.value = L.chuva; } };
}

// ---------- pós-processamento ----------
const VS = 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const AO_NEBLINA = `uniform sampler2D tCor, tZ; uniform mat4 uInvP, uCam; uniform vec2 uPx; uniform vec3 uNeb, uSolD, uSolCor; uniform float uDens, uBaixa, uBase, uFoco, uDof, uEscala, uNoite; varying vec2 vU; ${RUIDO}
float dist(vec2 uv){ float z = texture2D(tZ, uv).x; vec4 p = uInvP * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); return -p.z / p.w; }
void main(){
  vec3 c = texture2D(tCor, vU).rgb; float z = texture2D(tZ, vU).x;
  vec4 pv = uInvP * vec4(vU * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); pv /= pv.w; vec3 pw = (uCam * pv).xyz; vec3 ro = uCam[3].xyz; vec3 rd = normalize(pw - ro);
  float d = -pv.z; bool ceu = z > .999999;
  if (!ceu) {
    float raio = clamp(.42 * uEscala / d, 3.0, 60.0); float giro = h21(gl_FragCoord.xy) * 6.283; float oc = 0.0;
    for (int i = 0; i < 9; i++) { float a = giro + float(i) * 2.39996, r = raio * (.18 + .82 * (float(i) + .5) / 9.0); vec2 o = vec2(cos(a), sin(a)) * r * uPx;
      float d1 = dist(vU + o), d2 = dist(vU - o); float med = .5 * (d1 + d2); float dif = d - med - .012 - d * .0025;
      float perto = step(abs(d - d1), .9) * step(abs(d - d2), .9);
      oc += clamp(dif / .16, 0.0, 1.0) * perto; }
    c *= 1.0 - clamp(oc / 9.0 * 1.5, 0.0, .62);
  }
  float horiz = max(dot(rd, uSolD), 0.0);
  vec3 cn = uNeb + uSolCor * pow(horiz, 5.0) * .34 * (1.0 - uNoite);
  float dm = ceu ? 0.0 : length(pw - ro);
  float alt = exp(-max(pw.y - uBase, 0.0) * .16);
  float f = (1.0 - exp(-uDens * max(dm - 9.0, 0.0))) * mix(.45, 1.0, alt);
  f += uBaixa * exp(-max(pw.y - uBase, 0.0) * 2.4) * (1.0 - exp(-max(dm - 4.0, 0.0) * .035)) * (.6 + .8 * nz(pw.xz * .35));
  f = clamp(f, 0.0, .9);
  if (!ceu) c = mix(c, cn, f);
  else c += uSolCor * pow(horiz, 10.0) * .18 * (1.0 - uNoite);
  float dd = ceu ? 200.0 : d;
  float coc = clamp(abs(dd - uFoco) / dd * uDof * clamp((dd > uFoco ? 1.0 : 1.35), 0.0, 2.0), 0.0, 1.0);
  if (dd < uFoco * 1.25 && dd > uFoco * .8) coc *= .15;
  gl_FragColor = vec4(c, coc);
}`;
const BRILHO = `uniform sampler2D tCor; uniform vec2 uPx; uniform float uCorte; varying vec2 vU;
void main(){ vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i == 0 || i == 2 ? -1.0 : 1.0, i < 2 ? -1.0 : 1.0) * uPx; vec3 c = texture2D(tCor, vU + o).rgb; float l = dot(c, vec3(.2126, .7152, .0722)); s += c * max(l - uCorte, 0.0) / max(l, .001); } gl_FragColor = vec4(s * .25, 1.0); }`;
const BORRA = `uniform sampler2D tCor; uniform vec2 uDir; varying vec2 vU;
void main(){ vec3 s = texture2D(tCor, vU).rgb * .227; float p[4]; p[0] = .1945; p[1] = .1216; p[2] = .054; p[3] = .0162;
  for (int i = 0; i < 4; i++) { vec2 o = uDir * (float(i) + 1.0) * 1.25; s += (texture2D(tCor, vU + o).rgb + texture2D(tCor, vU - o).rgb) * p[i]; } gl_FragColor = vec4(s, 1.0); }`;
const FINAL = `uniform sampler2D tCor, tB1, tB2; uniform vec2 uPx; uniform float uMax, uExp, uSat, uBloom, uVin, uT; uniform vec3 uSombra, uRealce; varying vec2 vU; ${RUIDO}
vec3 ombro(vec3 x){ return mix(x, .72 + .28 * (1.0 - exp(-(x - .72) / .42)), step(.72, x)); }
void main(){
  vec4 m = texture2D(tCor, vU); vec3 s = m.rgb; float peso = 1.0; float raio = m.a * uMax;
  if (raio > .6) { float giro = h21(gl_FragCoord.xy) * 6.283;
    for (int i = 0; i < 28; i++) { float a = giro + float(i) * 2.39996, r = sqrt((float(i) + .5) / 28.0) * raio; vec4 q = texture2D(tCor, vU + vec2(cos(a), sin(a)) * r * uPx);
      float w = clamp(q.a * uMax - r + 1.5, 0.0, 1.0); w = max(w, step(m.a, q.a + .02) * .35); s += q.rgb * w; peso += w; } }
  vec3 c = s / peso;
  c += (texture2D(tB1, vU).rgb * .6 + texture2D(tB2, vU).rgb) * uBloom;
  c *= uExp;
  c = ombro(c);
  vec3 g = pow(max(c, 0.0), vec3(1.0 / 2.2));
  float l = dot(g, vec3(.299, .587, .114));
  g = mix(vec3(l), g, uSat);
  g *= mix(uSombra, uRealce, smoothstep(.12, .78, l));
  g = mix(g, g * g * (3.0 - 2.0 * g), .2);
  vec2 v = (vU - .5) * vec2(1.0, .72); g *= 1.0 - uVin * smoothstep(.24, .66, length(v));
  g += (h21(gl_FragCoord.xy + fract(uT * 13.7) * 311.0) - .5) * .018;
  gl_FragColor = vec4(g, 1.0);
}`;

export function criaLook({ renderer, scene, W, H, hemi, sun }) {
  const original = renderer.render.bind(renderer);
  const alvo = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
  const cena = alvo(W, H, { samples: 4, depthBuffer: true }); cena.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
  const comp = alvo(W, H), b1 = alvo(W / 4, H / 4), b1b = alvo(W / 4, H / 4), b2 = alvo(W / 8, H / 8), b2b = alvo(W / 8, H / 8), refl = alvo(W / 2, H / 2, { depthBuffer: true });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); qs.add(quad); quad.frustumCulled = false; qs.matrixWorldAutoUpdate = true;
  const passo = (frag, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: frag, depthTest: false, depthWrite: false });
  const mNeb = passo(AO_NEBLINA, { tCor: { value: cena.texture }, tZ: { value: cena.depthTexture }, uInvP: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Matrix4() }, uPx: { value: new THREE.Vector2(1 / W, 1 / H) }, uNeb: { value: new THREE.Color() }, uSolD: { value: new THREE.Vector3() }, uSolCor: { value: new THREE.Color() }, uDens: { value: .01 }, uBaixa: { value: 0 }, uBase: { value: 0 }, uFoco: { value: 6 }, uDof: { value: 1 }, uEscala: { value: 1000 }, uNoite: { value: 0 } });
  const mBri = passo(BRILHO, { tCor: { value: comp.texture }, uPx: { value: new THREE.Vector2(1 / W, 1 / H) }, uCorte: { value: .92 } });
  const mBor = passo(BORRA, { tCor: { value: null }, uDir: { value: new THREE.Vector2() } });
  const mFim = passo(FINAL, { tCor: { value: comp.texture }, tB1: { value: b1.texture }, tB2: { value: b2.texture }, uPx: { value: new THREE.Vector2(1 / W, 1 / H) }, uMax: { value: 9 }, uExp: { value: 1 }, uSat: { value: 1.1 }, uBloom: { value: .32 }, uVin: { value: .34 }, uT, uSombra: { value: new THREE.Vector3(1, 1, 1) }, uRealce: { value: new THREE.Vector3(1, 1, 1) } });
  const faz = (mat, para) => { quad.material = mat; renderer.setRenderTarget(para); original(qs, qc); };
  const borra = (a, b, w, h) => { mBor.uniforms.tCor.value = a.texture; mBor.uniforms.uDir.value.set(1 / w, 0); faz(mBor, b); mBor.uniforms.tCor.value = b.texture; mBor.uniforms.uDir.value.set(0, 1 / h); faz(mBor, a); };

  const ceu = criaCeu(scene);
  scene.background = null;
  const contra = new THREE.DirectionalLight('#cfe0ff', .6); contra.castShadow = false; scene.add(contra, contra.target);
  let L = luzEm(12), agua = null, foco = 6, dof = 1;
  const rcam = new THREE.PerspectiveCamera(), bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
  function reflexo(cam) {
    const h = agua.nivel; rcam.position.set(cam.position.x, 2 * h - cam.position.y, cam.position.z);
    const d = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion); d.y *= -1; const up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); up.y *= -1;
    rcam.up.copy(up); rcam.lookAt(d.add(rcam.position)); rcam.updateMatrixWorld(); rcam.projectionMatrix.copy(cam.projectionMatrix);
    agua.U.uTexM.value.copy(bias).multiply(rcam.projectionMatrix).multiply(rcam.matrixWorldInverse);
    // corte oblíquo: nada abaixo da água entra no reflexo
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -h).applyMatrix4(rcam.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = rcam.projectionMatrix.elements;
    const q = new THREE.Vector4((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(q)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1 - .003; e[14] = cp.w;
    rcam.projectionMatrixInverse.copy(rcam.projectionMatrix).invert();
    agua.malha.visible = false; renderer.setRenderTarget(refl); renderer.clear(); original(scene, rcam); agua.malha.visible = true; agua.U.tRefl.value = refl.texture;
  }
  renderer.render = (s, cam) => {
    if (s !== scene || !cam.isPerspectiveCamera) return original(s, cam);
    cam.updateMatrixWorld();
    if (agua && agua.malha.visible && agua.malha.parent?.visible !== false) reflexo(cam);
    renderer.setRenderTarget(cena); renderer.clear(); original(s, cam);
    const u = mNeb.uniforms; u.uInvP.value.copy(cam.projectionMatrixInverse); u.uCam.value.copy(cam.matrixWorld); u.uNeb.value.copy(L.neblina); u.uSolD.value.copy(L.dir); u.uSolCor.value.copy(L.solCor); u.uDens.value = L.dens; u.uBaixa.value = L.baixa * .42; u.uNoite.value = L.noite; u.uFoco.value = foco; u.uDof.value = dof; u.uEscala.value = H / (2 * Math.tan(cam.fov * Math.PI / 360));
    faz(mNeb, comp);
    mBri.uniforms.uCorte.value = L.noite ? .55 : .9; faz(mBri, b1); borra(b1, b1b, W / 4, H / 4);
    mBor.uniforms.tCor.value = b1.texture; mBor.uniforms.uDir.value.set(1 / (W / 8), 0); faz(mBor, b2b); mBor.uniforms.tCor.value = b2b.texture; mBor.uniforms.uDir.value.set(0, 1 / (H / 8)); faz(mBor, b2);
    const f = mFim.uniforms; f.uExp.value = L.exp; f.uSat.value = L.sat; f.uBloom.value = L.noite ? .7 : .3; f.uSombra.value.fromArray(L.sombra); f.uRealce.value.fromArray(L.realce);
    faz(mFim, null);
  };

  sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; sun.shadow.radius = 2.5;
  return {
    original,
    agua(a) { agua = a; if (a) a.poe(L); },   // a água recebe a mesma luz já no primeiro quadro do trecho
    // a mesma luz para tudo: sol, céu, chão e contraluz
    luz(h, c, az) { L = luzEm(h, c, az); sun.color.copy(L.solCor); sun.intensity = L.sol; hemi.color.copy(L.ceuAmb); hemi.groundColor.copy(L.chaoAmb); hemi.intensity = L.amb; ceu.poe(L); if (agua) agua.poe(L);
      scene.fog.near = 500; scene.fog.far = 1000; return L; },
    // chamar depois de posicionar a câmera: sombra em volta do alvo, contraluz oposto ao sol, foco no alvo
    camera(cam, alvoV, o = {}) { const d = cam.position.distanceTo(alvoV), meio = clamp(d * 1.6, 18, 30);
      // a caixa da sombra avança no sentido do olhar: o que está atrás do alvo (carros da fila, fundo da rua) também assenta
      const sv = new THREE.Vector3().subVectors(alvoV, cam.position).setY(0).normalize().multiplyScalar(meio * .35).add(alvoV);
      Object.assign(sun.shadow.camera, { left: -meio, right: meio, top: meio, bottom: -meio, near: 1, far: 90 }); sun.shadow.camera.updateProjectionMatrix();
      sun.target.position.copy(sv); sun.target.updateMatrixWorld(); sun.position.copy(sv).addScaledVector(L.dir, 40); sun.updateMatrixWorld();
      const tras = new THREE.Vector3().subVectors(alvoV, cam.position).setY(0).normalize(); contra.position.copy(alvoV).addScaledVector(tras, 12).add(new THREE.Vector3(-tras.z * 8, 9, tras.x * 8)); contra.target.position.copy(alvoV); contra.target.updateMatrixWorld();
      contra.color.copy(L.solCor).lerp(L.ceuAmb, .45); contra.intensity = L.noite ? .7 : .9 * (1 - L.chuva * .6);
      foco = o.foco ?? d; dof = o.dof ?? clamp(3.4 / Math.max(d, 1.2), .12, 1.1); mFim.uniforms.uMax.value = 10; },
    get L() { return L; },
  };
}

// ---------- vida: pólen, borboletas, pássaros, folhas, vaga-lumes, fogo, fumaça ----------
export function criaVida(scene) {
  const g = new THREE.Group(); g.userData.semLuz = true; scene.add(g);
  const pontos = (n, mat) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const p = new THREE.Points(geo, mat); p.frustumCulled = false; p.userData.semLuz = true; g.add(p); return p; };
  const polen = pontos(140, new THREE.PointsMaterial({ map: ponto('255,240,200', .1), size: .019, transparent: true, depthWrite: false, opacity: .4, blending: THREE.AdditiveBlending }));
  const vaga = pontos(90, new THREE.PointsMaterial({ map: ponto('190,255,120', .15), size: .09, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  vaga.material.color.setScalar(2.4);
  const asa = cor => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.02, .07, .09, .08, .085, .02); s.bezierCurveTo(.08, -.01, .04, -.015, .05, -.045); s.bezierCurveTo(.03, -.06, .005, -.03, 0, 0); const geo = new THREE.ShapeGeometry(s); geo.rotateX(-Math.PI / 2); return new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: cor, emissive: cor, emissiveIntensity: .25, side: THREE.DoubleSide })); };
  const borb = Array.from({ length: 7 }, (_, i) => { const c = ['#f2a93a', '#f4f0e0', '#e86a4a', '#8ab4ff'][i % 4], o = new THREE.Group(), e = asa(c), d = asa(c); d.scale.x = -1; o.add(e, d); g.add(o); return { o, e, d }; });
  const passaro = () => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .08, -.32, 0, -.06, 0, 0, -.04, 0, 0, .08, 0, 0, -.04, .32, 0, -.06], 3)); geo.computeVertexNormals(); return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#20242a', side: THREE.DoubleSide })); };
  const aves = Array.from({ length: 7 }, () => { const m = passaro(); m.userData.semLuz = true; g.add(m); return m; });
  const folhaG = new THREE.CircleGeometry(.04, 6); folhaG.scale(1, .6, 1);
  const folhas = Array.from({ length: 40 }, (_, i) => { const c = ['#c98a2c', '#9a5a1e', '#d8a83a', '#8a7a2a'][i % 4], m = new THREE.Mesh(folhaG, new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .1, side: THREE.DoubleSide })); g.add(m); return m; });
  // fogo: até 2 fogueiras
  const chT = chama(), fuT = fumaca(), sprite = (map, cor, add = false) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: cor, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.userData.semLuz = true; g.add(s); return s; };
  const fogos = [0, 1].map(() => ({ ch: Array.from({ length: 5 }, () => sprite(chT, '#ffffff', true)), fu: Array.from({ length: 10 }, () => sprite(fuT, '#b8b4ae')), br: Array.from({ length: 14 }, () => sprite(ponto('255,170,60', .3), '#ffffff', true)), luz: new THREE.PointLight('#ff9a3c', 0, 9, 1.6) }));
  for (const f of fogos) { g.add(f.luz); for (const s of f.ch) s.material.color.setScalar(1.6); }
  const vapor = Array.from({ length: 8 }, () => sprite(fuT, '#eef0f2'));
  return { grupo: g,
    // o = { t, alvo, L, chuva, fogos: [{x, y, z}], vapor: {x, y, z} | null, fogoForca }
    atualiza(o) {
      const { t, alvo, L, olho } = o, dia = !L.noite, seco = !L.chuva;
      polen.visible = dia && seco; if (polen.visible) { const P = polen.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const bx = (R(i) - .5) * 14, by = R(i + .3) * 1.5, bz = (R(i + .6) - .5) * 14, fx = alvo.x + ((bx + t * .12 + Math.sin(t * .4 + i) * .4 + 700) % 14) - 7, fz = alvo.z + ((bz + t * .05 + Math.cos(t * .33 + i * 2) * .4 + 700) % 14) - 7;
          P.setXYZ(i, fx, .15 + by + Math.sin(t * .7 + i * 3) * .12, fz); } P.needsUpdate = true; polen.material.opacity = L.h > 16 || L.h < 8.6 ? .55 : .3; }
      vaga.visible = !dia && seco; if (vaga.visible) { const P = vaga.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const pisca = Math.sin(t * (1.3 + R(i) * 1.5) + i * 7) > .1;
          P.setXYZ(i, alvo.x + (R(i) - .5) * 13 + Math.sin(t * .5 + i) * .5, pisca ? .25 + R(i + .4) * 1.5 + Math.sin(t * .8 + i * 2) * .2 : -20, alvo.z + (R(i + .7) - .5) * 13 + Math.cos(t * .43 + i) * .5); } P.needsUpdate = true; }
      borb.forEach((b, i) => { b.o.visible = dia && seco && L.h > 7.5 && L.h < 18; if (!b.o.visible) return; const w = .22 + R(i) * .2, x = alvo.x + Math.sin(t * w + i * 2.4) * (2.2 + R(i + 1) * 3) + Math.sin(t * 1.9 + i) * .3, z = alvo.z + Math.cos(t * w * 1.3 + i * 4.1) * (2 + R(i + 2) * 3) + Math.cos(t * 2.3 + i) * .25, y = .5 + R(i + 3) * .8 + Math.sin(t * 3.1 + i * 5) * .16;
        b.o.rotation.y = Math.atan2(x - b.o.position.x, z - b.o.position.z) || i; b.o.position.set(x, y, z); b.o.visible = !olho || b.o.position.distanceTo(olho) > 3.2; const bate = Math.sin(t * 17 + i * 3) * 1.1; b.e.rotation.z = bate; b.d.rotation.z = -bate; });
      aves.forEach((a, i) => { a.visible = dia && seco; const f = ((t * .022 + i * .013 + R(Math.floor(t * .022 + i * .013)) ) % 1); a.position.set(alvo.x - 45 + f * 90 + (i % 3) * 1.6, 11 + (i % 4) * .7 + Math.sin(t * .8 + i) * .4, alvo.z - 34 + (i % 4) * 2.1); a.rotation.set(0, Math.PI / 2, Math.sin(t * 7 + i * 2) * .25); a.scale.set(1, 1, 1); a.scale.x = .6 + .4 * Math.abs(Math.cos(t * 7 + i * 2)); });
      folhas.forEach((f, i) => { f.visible = seco && dia; if (!f.visible) return; const p = (t * (.11 + R(i) * .08) + R(i + .2)) % 1, x = alvo.x + (R(i + .4) - .5) * 12 + Math.sin(p * 9 + i) * .5, z = alvo.z + (R(i + .6) - .5) * 12 + Math.cos(p * 7 + i * 2) * .5; f.position.set(x, 3.6 * (1 - p), z); f.visible = !olho || f.position.distanceTo(olho) > 3; f.rotation.set(t * 2.1 + i, t * 1.3 + i * 2, Math.sin(t * 2 + i)); });
      fogos.forEach((f, k) => { const q = o.fogos?.[k], on = !!q; f.luz.intensity = on ? (L.noite ? 11 : 3.2) * (.86 + .14 * Math.sin(t * 13 + k) * Math.sin(t * 7.3)) : 0; if (on) f.luz.position.set(q.x, (q.y || 0) + .55, q.z);
        f.ch.forEach((s, i) => { s.visible = on; if (!on) return; const fl = Math.sin(t * (9 + i * 2.3) + i * 4) * .5 + Math.sin(t * (15 + i) + i) * .3, h = .42 + (i === 0 ? .2 : 0) + fl * .09; s.scale.set(.24 + fl * .03, h, 1); s.position.set(q.x + Math.cos(i * 2.5) * .08 * (i > 0), (q.y || 0) + h * .46, q.z + Math.sin(i * 2.5) * .08 * (i > 0)); });
        f.fu.forEach((s, i) => { s.visible = on; if (!on) return; const p = (t * .16 + i / f.fu.length) % 1; s.position.set(q.x + Math.sin(t * .9 + i) * .2 * p + p * p * .6, (q.y || 0) + .6 + p * 2.6, q.z + Math.cos(t * .7 + i) * .2 * p); s.scale.setScalar(.25 + p * 1.1); s.material.opacity = .34 * sm(p * 5) * (1 - p); });
        f.br.forEach((s, i) => { s.visible = on; if (!on) return; const p = (t * (.5 + R(i) * .5) + R(i + 1)) % 1; s.position.set(q.x + Math.sin(p * 9 + i) * .16 * (1 + p), (q.y || 0) + .15 + p * 1.6, q.z + Math.cos(p * 8 + i * 2) * .16 * (1 + p)); s.scale.setScalar(.035 * (1 - p)); }); });
      vapor.forEach((s, i) => { const q = o.vapor; s.visible = !!q; if (!q) return; const p = (t * .34 + i / vapor.length) % 1; s.position.set(q.x + Math.sin(t * 1.4 + i) * .07 * p, q.y + p * .75, q.z + Math.cos(t * 1.1 + i * 2) * .07 * p); s.scale.setScalar(.1 + p * .36); s.material.opacity = .3 * sm(p * 6) * (1 - p); });
    } };
}
