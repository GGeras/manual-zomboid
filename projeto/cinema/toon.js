// ELEMENTOS TOON 3D (curta 3D: figurino e efeito livres, CLAUDE.md regra 17), a partir das referências do Jose (15/12):
//  - criarMarreta(): marreta de brinquedo do Chapolin (cabeça vermelha sanfonada, cabo amarelo com anéis e bola)
//  - criarPiao():    redemoinho denso da transformação (cúpula com os olhos repetidos no giro, camadas até o chão, estouro de fumaça)
//  - criarOlhos():   olhos ovais que saltam do rosto com rastro
// Tudo é função do quadro local (30 fps), sem estado: funciona com __seek. Ver cada um sozinho: projeto/toon-visor.html
import * as THREE from '../runtime/hero3d/vendor/three.module.js';

const TINTA = '#17120f';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const mola = (q, a, w, d) => q < 0 ? 0 : a * Math.cos(q * w) * Math.exp(-q / d);
const RND = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// contorno de desenho: a mesma malha, virada do avesso e engordada `e` metros (só aparece na silhueta)
const contorno = e => new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { e: { value: e }, cor: { value: new THREE.Color(TINTA) } },
  vertexShader: `uniform float e; void main(){ vec4 p = vec4(position, 1.); vec3 n = normal;
    #ifdef USE_INSTANCING
      p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
    #endif
    p = modelViewMatrix * p; p.xyz += normalize(normalMatrix * n) * e; gl_Position = projectionMatrix * p; }`,
  fragmentShader: 'uniform vec3 cor; void main(){ gl_FragColor = vec4(cor, 1.); }' });
const comContorno = (geo, mat, e) => { const g = new THREE.Group(), m = new THREE.Mesh(geo, mat); m.castShadow = true; g.add(m, new THREE.Mesh(geo, contorno(e))); return g; };

// ---------- 1. MARRETA ----------
// Origem = onde a mão fecha; cabo em +Y, cabeça no alto, faces de bater em ±Z (mesma convenção da MARRETA do epsite.js).
// userData.alcance = distância da mão ao centro da cabeça · userData.aperta(k, lado) = sanfona amassa (k 0..1; lado +1/-1 = face ±Z)
export function criarMarreta({ escala = 1 } = {}) {
  const G = new THREE.Group(), M = new THREE.Group(); G.add(M); M.scale.setScalar(escala);
  const verm = new THREE.MeshPhongMaterial({ color: '#e3120f', specular: '#ffb9a8', shininess: 70, emissive: '#3a0302', side: THREE.DoubleSide });
  const amar = new THREE.MeshPhongMaterial({ color: '#ffd900', specular: '#fff6c0', shininess: 45, emissive: '#3d2c00' });
  const torno = (pts, n = 48) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(Math.max(p[0], .0001), p[1])), n);
  const HY = .56, cabeca = new THREE.Group(); cabeca.position.y = HY; M.add(cabeca);
  const mesh = (geo, mat, pai) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; pai.add(m); return m; };
  // miolo liso, mais fino que as sanfonas, com friso nas duas pontas
  const miolo = mesh(torno([[.108, -.085], [.122, -.08], [.122, -.066], [.112, -.06], [.112, .06], [.122, .066], [.122, .08], [.108, .085]]), verm, cabeca); miolo.rotation.x = Math.PI / 2;
  // sanfona: colar gordo e arredondado junto do miolo, 7 gomos em V e a face de bater
  const pts = [[.1, 0]]; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; pts.push([.118 + .04 * Math.sin(a), .004 + .03 * (1 - Math.cos(a))]); }
  const N = 7, P = .0285, y0 = .064;
  for (let i = 0; i < N; i++) { const r = .156 - .0012 * i, y = y0 + i * P; pts.push([r - .021, y + .003], [r - .004, y + P * .42], [r, y + P * .5], [r - .004, y + P * .58]); }
  const fim = y0 + N * P; pts.push([.132, fim], [.134, fim + .006], [.128, fim + .012]);
  const tampa = [[.128, fim + .012], [.12, fim + .0125], [.1, fim + .008], [0, fim + .008]];
  const SANF = [1, -1].map(s => { const g = new THREE.Group(); g.position.z = s * .075; g.rotation.x = s * Math.PI / 2; mesh(torno(pts), verm, g); mesh(torno(tampa), verm, g); cabeca.add(g); return g; });
  // pino amarelo no alto da cabeça (o cabo atravessa)
  const pino = new THREE.Shape(), a = .034, b = .024, r = .01; pino.moveTo(-a + r, -b); pino.lineTo(a - r, -b); pino.quadraticCurveTo(a, -b, a, -b + r); pino.lineTo(a, b - r); pino.quadraticCurveTo(a, b, a - r, b);
  pino.lineTo(-a + r, b); pino.quadraticCurveTo(-a, b, -a, b - r); pino.lineTo(-a, -b + r); pino.quadraticCurveTo(-a, -b, -a + r, -b);
  const pm = mesh(new THREE.ExtrudeGeometry(pino, { depth: .03, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 3 }), amar, cabeca); pm.rotation.x = -Math.PI / 2; pm.position.y = .104;
  // cabo: pá larga e chata perto da cabeça, afina, punho com 6 anéis e bola na ponta
  const c = [[0, -.125]]; for (let i = 1; i <= 12; i++) { const t = -Math.PI / 2 + i / 12 * Math.PI * .86; c.push([.037 * Math.cos(t), -.088 + .037 * Math.sin(t)]); }
  for (let i = 0; i < 6; i++) { const y = -.045 + i * .034, R = .0215 + i * .0012; c.push([R, y], [R + .0045, y + .006], [R + .0045, y + .012], [R, y + .018]); }
  c.push([.029, .165], [.036, .23], [.045, .32], [.049, .4], [.049, HY - .1]);
  const cabo = mesh(torno(c, 28), amar, M); { const p = cabo.geometry.attributes.position;       // achata só a pá
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * lerp(1, .62, sm((p.getY(i) - .16) / .16))); cabo.geometry.computeVertexNormals(); }
  const argola = mesh(new THREE.TorusGeometry(.009, .003, 6, 14), amar, M); argola.position.y = -.132;
  G.userData.alcance = HY * escala;
  G.userData.aperta = (k = 0, lado = 1) => SANF.forEach((s, i) => { const q = (lado > 0) === (i === 0) ? clamp(k) : 0; s.scale.set(1 + .22 * q, 1 - .62 * q, 1 + .22 * q); });
  return G; }

// ---------- fumaça densa: bolas 3D com contorno só na silhueta do conjunto ----------
const FUMO_GEO = new THREE.IcosahedronGeometry(1, 4);
const criarFumaca = (n, e = .012) => { const g = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ color: '#f4f0e6', emissive: '#8d877b' });
  const a = new THREE.InstancedMesh(FUMO_GEO, mat, n), b = new THREE.InstancedMesh(FUMO_GEO, contorno(e), n); a.frustumCulled = b.frustumCulled = false; b.instanceMatrix = a.instanceMatrix; g.add(b, a);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
  g.userData.poe = (i, x, y, z, r, achata = 1) => { r = r > .012 ? r : 0; a.setMatrixAt(i, M.compose(p.set(x, r ? y : -50, z), q, s.set(r || 1e-5, (r || 1e-5) * achata, r || 1e-5))); a.instanceMatrix.needsUpdate = true; };
  return g; };

// olho oval de mangá (frente em +Z): branco, contorno e pupila pequena
const olhoOval = (w, h, e, pup = .2) => { const g = new THREE.Group(), geo = new THREE.SphereGeometry(1, 32, 22); geo.scale(w, h, w * .55);
  g.add(comContorno(geo, new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#9a9a94' }), e));
  const pg = new THREE.SphereGeometry(1, 18, 12); pg.scale(w * pup, h * pup * 1.15, w * .12); const p = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color: '#0c0a0a' })); p.position.z = w * .53; g.add(p); g.userData.pupila = p; return g; };

// ---------- 2. PIÃO / REDEMOINHO ----------
// Centro no chão, altura ~1,95 m. Cores: [antes, depois]; cada uma {cupula, camadas} (a cor nova sobe do chão para a cabeça na troca).
// update(q, dur) → { cobre, troca }: cobre = esconder o personagem; troca = já está com a roupa nova.
export function criarPiao({ antes = { cabelo: '#4a2c1c', camadas: ['#3f7a45', '#3f7a45', '#3f7a45', '#2f5da0', '#2f5da0', '#2f5da0', '#6b4128'] },
  depois = { cabelo: '#d3121c', camadas: ['#e0201b', '#e0201b', '#ffd21a', '#ffc21a', '#c4121a', '#c4121a', '#8a0a0a'] } } = {}) {
  const G = new THREE.Group(), PIAO = new THREE.Group(); G.add(PIAO);
  // pincelada de velocidade: base clara, faixas da roupa e riscos de nanquim que afinam nas pontas
  const risco = (cores, semente) => { const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#f6f1e4'; x.fillRect(0, 0, 1024, 128);
    const traco = (cor, y, w, x0, l) => { x.fillStyle = cor; for (const d of [-1024, 0]) { x.beginPath(); x.moveTo(x0 + d, y); x.quadraticCurveTo(x0 + d + l / 2, y - w, x0 + d + l, y); x.quadraticCurveTo(x0 + d + l / 2, y + w, x0 + d, y); x.fill(); } };
    for (let i = 0; i < 16; i++) traco(cores, 8 + RND(semente + i) * 112, 9 + 12 * RND(semente + i + 50), RND(semente + i + 90) * 1024, 380 + 520 * RND(semente + i + 130));
    for (let i = 0; i < 15; i++) traco(TINTA, 4 + RND(semente + i + 200) * 120, 1.6 + 3.4 * RND(semente + i + 250), RND(semente + i + 290) * 1024, 180 + 520 * RND(semente + i + 330));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
  const matR = (cor, s) => new THREE.MeshLambertMaterial({ map: risco(cor, s), emissive: '#ffffff', emissiveIntensity: .0 });
  const esfera = new THREE.SphereGeometry(1, 56, 28), N = antes.camadas.length;
  // camadas: discos gordos que encolhem até o chão
  const CAM = antes.camadas.map((cor, i) => { const u = i / (N - 1), A = matR(cor, i * 400 + 3), D = matR(depois.camadas[i], i * 400 + 3), g = comContorno(esfera, A, .013);
    g.userData = { A, D, u, y: lerp(1.27, .1, u), r: lerp(.6, .2, Math.pow(u, .8)), h: lerp(.17, .12, u) }; PIAO.add(g); return g; });
  // cúpula (a cabeça borrada no giro) com os olhos repetidos na borda e o cabelo em caracóis
  const CUP = new THREE.Group(), RC = .7, HC = .33; PIAO.add(CUP); const cupA = matR(antes.cabelo, 9001), cupD = matR(depois.cabelo, 9001);
  const cup = comContorno(esfera, cupA, .015); cup.scale.set(RC, HC, RC); CUP.add(cup);
  const OLHOS = new THREE.Group(); CUP.add(OLHOS);
  for (let i = 0; i < 8; i++) { const par = new THREE.Group(), fi = .16, a = i / 8 * Math.PI * 2; for (const s of [-1, 1]) { const o = olhoOval(.066, .108, .01, .27); o.position.x = s * .064; par.add(o); }
    par.position.set(Math.sin(a) * RC * 1.0, HC * Math.sin(fi) + .03, Math.cos(a) * RC * 1.0); par.rotation.y = a; par.rotation.z = .12 * (i % 2 ? 1 : -1); OLHOS.add(par); }
  const pelo = new THREE.MeshLambertMaterial({ color: antes.cabelo, emissive: '#120a06' }), CAB = new THREE.Group(); CUP.add(CAB);
  for (let i = 0; i < 7; i++) { const p = []; for (let k = 0; k <= 22; k++) { const t = k / 22, an = t * 5.2, r = .085 * (1 - t * .72); p.push(new THREE.Vector3(.09 - r * Math.cos(an) - .02, r * Math.sin(an) + .05, 0)); }
    const m = comContorno(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 30, .017, 8), pelo, .008), a = i / 7 * Math.PI * 2, R = i % 2 ? .2 : .4; m.position.set(Math.sin(a) * R, HC * Math.sqrt(1 - (R / RC) ** 2) - .02, Math.cos(a) * R); m.rotation.y = a * 1.7; CAB.add(m); }
  // riscos de velocidade em volta (claros: o fundo do especial é escuro)
  const RISCOS = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .007, 5, 40, .7 + RND(i) * .9), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ffffff' : '#ffe27a', fog: false })); G.add(m); return m; });
  const FUMO = criarFumaca(46); G.add(FUMO); G.visible = false;
  const CORPELO = [new THREE.Color(antes.cabelo), new THREE.Color(depois.cabelo)];
  const update = (q, dur = 44) => { const u = q / dur; G.visible = q >= 0 && u <= 1.3; if (!G.visible) return { cobre: false, troca: u >= .5 };
    const ent = sm(u / .12), fim = .86, vivo = u < fim, anti = sm((u - (fim - .1)) / .1);                     // anti: encolhe antes do estouro
    PIAO.visible = vivo; const k = ent * (1 - .14 * anti), vy = ent * (1 + .12 * anti) + mola(q - dur * .12, .05, 1.2, 5);
    PIAO.scale.set(Math.max(k, .01), Math.max(vy, .01), Math.max(k, .01));
    if (vivo) { const vel = .55 + .5 * sm(u / .4);
      CAM.forEach((g, i) => { const d = g.userData, w = q * vel * .9 - i * .75, novo = u > .62 - .3 * d.u; g.children[0].material = novo ? d.D : d.A;   // troca sobe do chão
        g.position.set(.07 * Math.sin(w) * (1 - d.u * .6), d.y + .012 * Math.sin(q * 1.7 + i), .07 * Math.cos(w) * (1 - d.u * .6));
        g.scale.set(d.r * (1 + .07 * Math.sin(w * 1.3)), d.h, d.r * (1 + .07 * Math.cos(w * 1.3))); g.rotation.set(.13 * Math.sin(w), 0, .13 * Math.cos(w)); d.A.map.offset.x = d.D.map.offset.x = -(q * .17 + i * .21) % 1; });
      const w = q * vel * .9; CUP.position.set(.05 * Math.sin(w), 1.52 + .02 * Math.sin(q * 1.3), .05 * Math.cos(w)); CUP.rotation.set(.09 * Math.sin(w), 0, .09 * Math.cos(w));
      const novo = u > .64; cup.children[0].material = novo ? cupD : cupA; cupA.map.offset.x = cupD.map.offset.x = -(q * .15) % 1; pelo.color.copy(CORPELO[novo ? 1 : 0]);
      OLHOS.rotation.y = q * .21; CAB.rotation.y = q * .6; }
    RISCOS.forEach((m, i) => { m.visible = vivo && ent > .5; m.position.y = .25 + i * .2; const r = lerp(.45, .95, i / 8) * ent * (1 + .08 * Math.sin(q + i)); m.scale.setScalar(r); m.rotation.set(Math.PI / 2 + .12 * Math.sin(q * .5 + i), 0, q * (.7 + .1 * (i % 3)) + i * 2.1); });
    // poeira no chão enquanto gira; no fim, PÓ: a fumaça cobre tudo, abre e some encolhendo
    const b = (u - fim + .05) / (1.3 - fim + .05), poe = FUMO.userData.poe;
    for (let i = 0; i < 46; i++) { if (i < 14) { const a = i / 14 * 6.283 + q * .25, f = (q * .07 + RND(i)) % 1; poe(i, Math.cos(a) * (.3 + .35 * f), .06 + .12 * f, Math.sin(a) * (.3 + .35 * f), vivo ? ent * .13 * Math.sin(Math.PI * clamp(f * .9 + .1)) : 0, .8); continue; }
      const j = i - 14, h = 1 - 2 * (j + .5) / 32, rr = Math.sqrt(1 - h * h), a = j * 2.39996; if (b < 0) { poe(i, 0, 0, 0, 0); continue; }
      const ab = 1 - Math.pow(1 - clamp(b), 3), R = .2 + (.48 + .3 * RND(j + 17)) * ab, tam = (.17 + .2 * RND(j + 7)) * sm(b / .12) * (1 - sm((b - .25 - .2 * RND(j + 60)) / .4));
      poe(i, Math.cos(a) * rr * R, 1 + h * (.62 + .5 * ab) + .12 * b, Math.sin(a) * rr * R, tam); }
    return { cobre: u > .1 && u < fim + .03, troca: u >= .5 }; };
  return { grupo: G, update }; }

// ---------- 3. OLHOS QUE SALTAM ----------
// Origem entre os dois olhos, frente do rosto em +Z. update(q, dur): 0–3 recuo, 3–7 salto, tremida, últimos 5 quadros voltam com tranco.
export function criarOlhos({ distancia = .62, tamanho = 1 } = {}) {
  const G = new THREE.Group(), w = .088 * tamanho, h = .15 * tamanho;
  // par da frente + 3 ecos menores no caminho (o rastro da referência)
  const PARES = [1, .62, .42, .28].map((k, i) => { const g = new THREE.Group(), o = [-1, 1].map(s => { const e = olhoOval(w, h, .008 / Math.max(k, .5), i ? .0001 : .17); g.add(e); e.userData.lado = s; return e; }); g.userData = { k, o }; G.add(g); return g; });
  // estalo pontudo atrás dos olhos e riscos de velocidade
  const pontas = (n, r0, r1) => { const s = new THREE.Shape(); for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, r = i % 2 ? r0 : r1 * (.78 + .22 * RND(i % (n * 2))); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } return s; };
  const ESTALO = new THREE.Group(); { const f = new THREE.Mesh(new THREE.ShapeGeometry(pontas(13, .27, .47)), new THREE.MeshBasicMaterial({ color: '#ffd92e', side: THREE.DoubleSide, fog: false })), t = new THREE.Mesh(new THREE.ShapeGeometry(pontas(13, .292, .502)), new THREE.MeshBasicMaterial({ color: TINTA, side: THREE.DoubleSide, fog: false })); t.position.z = -.004; ESTALO.add(t, f); } G.add(ESTALO);
  const RISCOS = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(.006, 1, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })); m.rotation.x = Math.PI / 2; const g = new THREE.Group(); g.add(m); g.userData.a = i / 14 * 6.283 + RND(i) * .3; G.add(g); return g; });
  G.visible = false;
  const salto = (q, dur) => q < 3 ? -.03 * sm(q / 3) : (sm((q - 3) / 4) + (q > 7 ? mola(q - 7, .13, 1.25, 5) - .13 * Math.exp(-(q - 7) / 2) : 0)) * (1 - sm((q - dur + 5) / 4));
  const update = (q, dur = 34) => { G.visible = q >= 0 && q < dur; if (!G.visible) return;
    const s = salto(q, dur), ab = clamp(s), tr = q > 7 && q < dur - 5 ? 1 : 0;
    PARES.forEach((g, i) => { const { k, o } = g.userData, si = i ? salto(q - i * .9, dur) : s, z = distancia * (i ? si * [0, .6, .36, .17][i] : s), esc = i ? k * clamp(si * 1.2) : lerp(.34, 1, ab);
      g.visible = esc > .05 && (!i || ab > .25); g.position.z = z; const sx = 1 - .12 * clamp(Math.abs(s - salto(q - 1, dur)) * 3), sep = lerp(.036, w * 1.16, i ? k * .9 : ab);
      o.forEach(e => { e.scale.set(esc * sx, esc * (1 + .1 * (1 - sx)), esc); e.position.set(e.userData.lado * sep + tr * .006 * Math.sin(q * 5.1 + e.userData.lado), tr * .008 * Math.sin(q * 6.7 + e.userData.lado * 2) + (i ? 0 : .02 * ab * e.userData.lado), 0);
        e.userData.pupila.scale.setScalar(i ? 1 : lerp(2.1, 1, ab)); }); });
    ESTALO.visible = ab > .3; ESTALO.position.z = -.3; ESTALO.scale.setScalar(Math.max(.01, ab * (1 + .07 * Math.sin(q * 1.9)))); ESTALO.rotation.z = Math.floor(q / 3) * .24;
    RISCOS.forEach((g, i) => { const on = q > 3 && ab > .3; g.visible = on; const l = (.16 + .2 * RND(i + 5)) * ab, z = ((q * .09 + RND(i + 20)) % 1) * distancia * .8, r = .27 + .07 * RND(i + 33); g.position.set(Math.cos(g.userData.a) * r, Math.sin(g.userData.a) * r, z); g.scale.set(1, 1, Math.max(l, .01)); }); };
  return { grupo: G, update }; }
