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

// ---------- 4. TELA QUEBRADA (celular trincado) ----------
// Cobre o quadro inteiro e usa a própria imagem do vídeo. impacto = [x, y] em 0..1 (y de baixo para cima).
// update(q): 0–3 o vidro trinca inteiro, 4–7 o painel apaga · até `volta` a imagem retorna coluna por coluna, das bordas para o impacto,
// com as linhas de pixel bugando de ponta a ponta · depois ficam as trincas e umas poucas linhas presas.
export function criarTelaQuebrada({ impacto = [.5, .5], volta = 84, aspecto = 9 / 16 } = {}) {
  const A = [], NR = 13; for (let i = 0; i < NR; i++) A.push((i + .85 * (RND(i + 3) - .5)) / NR * Math.PI * 2 - Math.PI);
  // trincas: raios quase retos até a borda, ramos, estilhaço miúdo no impacto (vermelho = trinca, verde = brilho da lasca)
  const cv = document.createElement('canvas'); cv.height = 1920; cv.width = Math.round(1920 * aspecto); const x = cv.getContext('2d'), W = cv.width, H = cv.height, cx = impacto[0] * W, cy = (1 - impacto[1]) * H;
  x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.lineCap = 'round'; x.globalCompositeOperation = 'lighter';
  const raio = (px, py, a, l, w, s, ramo) => { const n = Math.max(3, Math.round(l / 85)); let X = px, Y = py;
    for (let i = 1; i <= n; i++) { const d = l * i / n, j = (RND(s + i * 3.7) - .5) * 15, nx = px + Math.cos(a) * d - Math.sin(a) * j, ny = py + Math.sin(a) * d + Math.cos(a) * j, g = w * (1 - .55 * i / n);
      for (const [c, k] of [['rgba(0,60,0,1)', 5], ['rgba(255,0,0,1)', 1]]) { x.strokeStyle = c; x.lineWidth = Math.max(1, g * k); x.beginPath(); x.moveTo(X, Y); x.lineTo(nx, ny); x.stroke(); }
      if (ramo && i > 1 && RND(s + i * 9.1) > .66) raio(nx, ny, a + (RND(s + i) > .5 ? 1 : -1) * (.35 + .5 * RND(s + i * 2)), l * (.14 + .22 * RND(s + i * 5)), g * .6, s + i * 31, false);
      X = nx; Y = ny; } };
  A.forEach((a, i) => raio(cx, cy, -a, RND(i + 55) > .42 ? 2300 : 260 + 520 * RND(i + 58), 1.9 + 1.5 * RND(i + 70), i * 101 + 11, true));
  for (let i = 0; i < 30; i++) raio(cx, cy, RND(i + 400) * 6.283, 40 + 190 * RND(i + 440) ** 2, 2.4, i * 17 + 900, false);
  for (const R of [58, 128, 250, 430]) for (let i = 0; i < NR; i++) { if (RND(R + i) < .6) continue; const a = -A[i], b = -A[(i + 1) % NR] - (i === NR - 1 ? Math.PI * 2 : 0), r1 = R * (.85 + .3 * RND(R + i * 2)), r2 = R * (.85 + .3 * RND(R + i * 3));
    x.strokeStyle = 'rgba(220,0,0,1)'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); x.lineTo(cx + Math.cos(b) * r2, cy + Math.sin(b) * r2); x.stroke(); }
  const tr = new THREE.CanvasTexture(cv); tr.anisotropy = 4;
  const U = { img: { value: null }, tr: { value: tr }, q: { value: 0 }, volta: { value: volta }, c: { value: new THREE.Vector2(...impacto) }, asp: { value: aspecto }, ang: { value: A } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }',
    fragmentShader: `precision highp float; varying vec2 u; uniform sampler2D img, tr; uniform float q, volta, asp, ang[${NR}]; uniform vec2 c;
float h(float n){ return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ru(float x){ float i = floor(x), f = fract(x); return mix(h(i), h(i + 1.), f * f * (3. - 2. * f)); }
vec3 pal(float k){ k *= 9.; return k < 1. ? vec3(.05,.12,1.) : k < 2. ? vec3(.1,.85,.1) : k < 3. ? vec3(1.,.08,.06) : k < 4. ? vec3(.1,.9,.95) : k < 5. ? vec3(.95,.1,.75) : k < 6. ? vec3(.8,.85,1.) : k < 7. ? vec3(1.,.8,.05) : k < 8. ? vec3(.1,.45,1.) : vec3(.5,.95,.15); }
void main(){
  vec2 d = vec2((u.x - c.x) * asp, u.y - c.y); float r = length(d), a = atan(d.y, d.x);
  // caco: cada setor entre dois raios desloca um pouco a imagem (refração do vidro)
  float id = 0.; for (int i = 0; i < ${NR}; i++) if (a > ang[i]) id += 1.; id = mod(id, ${NR}.);
  float abre = step(r, (q + .6) * .36);                                                    // a trinca corre do impacto até as bordas em ~3 quadros
  vec2 caco = (vec2(h(id + 5.), h(id + 45.)) - .5) * .022 * abre;
  // colunas do painel, de fora a fora, levemente arqueadas
  float X = u.x + .012 * (u.x - .5) * sin(u.y * 2.6), g = floor(X * 46.), fx = X * 300., f = floor(fx);
  float borda = abs(u.x - c.x) / max(c.x, 1. - c.x), ordem = clamp(.72 * (1. - borda) + .28 * h(g + 3.), 0., 1.);
  float ret = mix(13., volta - 8., ordem) + 5. * (h(f + 9.) - .5), idade = q - ret;  // quadro em que esta coluna volta
  float pulso = h2(vec2(g, floor(q / 3.)));
  float morto = step(idade, 0.);
  if (idade > -9. && idade <= 0.) morto = step(.45, pulso);                          // tenta voltar, pisca
  if (idade > 0. && idade < 12.) morto = step(.8, pulso);                            // voltou, ainda falha
  morto *= step(3.5, q) * max(step(6.5, q), step(.45, h2(vec2(floor(X * 11.), 3.))));   // o painel apaga em dois tempos
  // imagem: coluna recém-voltada chega rasgada na vertical e com as cores separadas, e assenta
  float inst = exp(-max(idade, 0.) / 7.) * step(3.5, q), rasgo = inst * (h2(vec2(g, floor(q / 2.))) - .5) * .22;
  float faixa = step(.93, h2(vec2(floor(u.y * 34.), floor(q / 2.)))) * (1. - smoothstep(volta * .6, volta + 6., q)) * .03;
  vec2 p = clamp(u + caco + vec2(faixa, rasgo), .001, .999); float sep = .0016 * abre + .012 * inst;
  vec3 cor = vec3(texture2D(img, p + vec2(sep, 0.)).r, texture2D(img, p).g, texture2D(img, p - vec2(sep, 0.)).b);
  // painel morto: preto com feixes de linhas coloridas (largura e densidade variam, como no print)
  float dens = smoothstep(.34, .6, ru(X * 13. + 4.)), larg = floor(X * 150.), lig = step(h(larg + 21.), .16 + .84 * dens);
  float tom = h(larg + 77.) < .55 ? h(larg + 130.) : h(f + 170.); vec3 lin = pal(tom) * (.55 + .45 * h(f + 230.)) * lig;
  lin *= .82 + .18 * step(.5, fract(u.y * 320.)); lin *= smoothstep(.5, .34, abs(fract(X * 150.) - .5)) ;
  float corte = c.y - .03 + .3 * (h(floor(X * 24.) + 8.) - .2); if (u.y < corte && h(larg + 300.) > .62) lin *= .12;   // linhas interrompidas na altura do impacto
  lin *= .8 + .35 * step(.5, h2(vec2(larg, floor(q / 2.))));
  cor = mix(cor, lin, morto);
  // blocos xadrez perto do impacto (circuito em curto), somem junto com a volta
  for (int i = 0; i < 4; i++) { float k = float(i); vec2 o = c + vec2((h(k + 60.) - .62) * .62, -.06 - .3 * h(k + 64.)), t = vec2(.09 + .13 * h(k + 70.), .03 + .05 * h(k + 75.)); vec2 w = abs(u - o);
    float on = step(w.x, t.x) * step(w.y, t.y) * step(5., q) * step(q, volta * (.35 + .16 * k)) * step(.25, h2(vec2(k, floor(q / 3.)))); 
    float gr = step(.42, h(floor(u.y * 260.) + k * 9.)) * step(.35, h(f + k * 13.)); vec3 b = mix(vec3(1., .95, .35), vec3(.75, .85, 1.), step(.5, h(k + 81.))); cor = mix(cor, b * gr * (.45 + .55 * h(larg + k)), on * .92); }
  // linhas presas: finas, de ponta a ponta; piscam e umas poucas ficam até o fim
  for (int i = 0; i < 16; i++) { float k = float(i), px = h(k * 3.3 + 500.), fim = i < 6 ? 1e4 : volta * (.55 + .06 * k), vivo = step(3., q) * step(q, fim) * step(i < 6 ? .08 : .4, h2(vec2(k, floor(q / 3.))));
    float l = smoothstep(.0021, .0012, abs(X - px)); cor = mix(cor, pal(h(k + 530.)) * 1.05, l * vivo); }
  // linha de varredura: o painel tentando religar, um risco horizontal de borda a borda
  float y0 = 1. - fract((q - 10.) / 23.), v = step(10., q) * step(q, volta); cor += vec3(.55, .75, 1.) * v * smoothstep(.004, .0, abs(u.y - y0)) * .8;
  // mancha de cristal líquido vazado em volta do impacto
  float man = r + .03 * sin(a * 5.) + .02 * sin(a * 11. + 2.), raioM = .075 * smoothstep(0., 5., q); cor *= mix(1., smoothstep(raioM * .55, raioM * 1.25, man), step(.5, q) * .93);
  // vidro
  vec3 t = texture2D(tr, u).rgb; float tri = t.r * abre, sombra = texture2D(tr, u + vec2(-.0028, .0016)).r * abre;
  cor *= 1. - .6 * sombra * (1. - tri); cor += t.g * abre * .35; cor = mix(cor, vec3(.93, .97, 1.), tri * .9);
  cor += vec3(1.) * .28 * exp(-q * 1.1) * smoothstep(.55, 0., r);                     // estalo de luz só no ponto do soco
  gl_FragColor = vec4(cor, 1.); }` });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.frustumCulled = false; m.renderOrder = 9999; m.visible = false;
  const tam = new THREE.Vector2(); m.onBeforeRender = R => { R.getDrawingBufferSize(tam);   // copia o quadro já desenhado e o redesenha quebrado
    const t = U.img.value; if (!t || t.image.width !== tam.x || t.image.height !== tam.y) { t?.dispose(); U.img.value = new THREE.FramebufferTexture(tam.x, tam.y); U.img.value.minFilter = U.img.value.magFilter = THREE.LinearFilter; }
    R.copyFramebufferToTexture(U.img.value); };
  return { malha: m, update: q => { m.visible = q >= 0; U.q.value = q; } }; }

// ---------- 5 e 6. CARAS: triste e brava ----------
// Origem entre os olhos, na superfície do rosto, frente em +Z (prender ao osso da cabeça). boca = volume da voz 0..1.
const tuboAfinado = (pts, r, mat, seg = 24) => { const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(c, seg, r, 8), P = g.attributes.position, v = new THREE.Vector3(), o = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, o); const k = .35 + .65 * Math.sin(Math.PI * clamp(i / seg, .04, .96)); for (let j = 0; j <= 8; j++) { const n = i * 9 + j; v.fromBufferAttribute(P, n).sub(o).multiplyScalar(k).add(o); P.setXYZ(n, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return new THREE.Mesh(g, mat); };
// globo com o desenho do olho projetado de frente
const globo = (r, desenho) => { const c = document.createElement('canvas'); c.width = c.height = 512; desenho(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const g = new THREE.SphereGeometry(r, 40, 28), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / r * .5 + .5, P.getY(i) / r * .5 + .5); g.scale(1, 1, .5);
  return comContorno(g, new THREE.MeshLambertMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .45 }), .0035); };

export function criarCaraTriste({ pele = '#c99a78', cabelo = '#3a2418' } = {}) {
  const G = new THREE.Group(), R = .062, OL = [];
  const iris = x => { x.fillStyle = '#fdfdff'; x.fillRect(0, 0, 512, 512); const b = x.createRadialGradient(256, 256, 190, 256, 256, 256); b.addColorStop(0, 'rgba(170,180,225,0)'); b.addColorStop(1, 'rgba(150,160,215,.8)'); x.fillStyle = b; x.fillRect(0, 0, 512, 512);
    x.save(); x.translate(256, 262); x.beginPath(); x.arc(0, 0, 186, 0, 7); x.clip(); const g = x.createRadialGradient(0, 0, 90, 0, 0, 186); g.addColorStop(0, '#8fb2f2'); g.addColorStop(.55, '#4a6fd0'); g.addColorStop(1, '#1c2c7c'); x.fillStyle = g; x.fillRect(-200, -200, 400, 400);
    for (let i = 0; i < 46; i++) { x.rotate(6.283 / 46); x.fillStyle = i % 2 ? 'rgba(20,30,95,.75)' : 'rgba(190,210,255,.45)'; x.beginPath(); x.moveTo(-5 - 4 * RND(i), -186); x.lineTo(5 + 4 * RND(i), -186); x.lineTo(0, -118 - 25 * RND(i + 9)); x.fill(); } x.restore();
    x.lineWidth = 9; x.strokeStyle = '#10163f'; x.beginPath(); x.arc(256, 262, 186, 0, 7); x.stroke(); x.fillStyle = '#05050a'; x.beginPath(); x.arc(256, 262, 116, 0, 7); x.fill(); };
  const mP = new THREE.MeshLambertMaterial({ color: pele, side: THREE.DoubleSide }), mC = new THREE.MeshLambertMaterial({ color: cabelo }), mB = new THREE.MeshBasicMaterial({ color: '#ffffff' }), mT = new THREE.MeshBasicMaterial({ color: '#35150f' });
  const mL = new THREE.MeshPhongMaterial({ color: '#8fc4ff', emissive: '#2c5fa8', specular: '#ffffff', shininess: 120, transparent: true, opacity: .86 });
  for (const s of [-1, 1]) { const g = new THREE.Group(), o = globo(R, iris); g.add(o); g.position.set(s * .062, 0, .02); G.add(g);
    const br = [[.018, .021, .0125], [-.02, -.022, .006], [.028, -.012, .004]].map(([a, b, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mB); m.scale.z = .3; m.position.set(a, b, R * .5 * Math.sqrt(1 - (a * a + b * b) / (R * R)) + .001); m.userData.p = m.position.clone(); g.add(m); return m; });
    // pálpebra caída para fora e sobrancelha que sobe no meio
    const pg = new THREE.SphereGeometry(R * 1.07, 32, 14, 0, Math.PI * 2, 0, Math.PI * .36); pg.scale(1, 1, .56); const pal = comContorno(pg, mP, .003); pal.rotation.z = -s * .42; g.add(pal);
    // lâmina d'água acumulada na borda de baixo
    const ag = new THREE.SphereGeometry(R * 1.02, 28, 8, 0, Math.PI * 2, Math.PI * .74, Math.PI * .26); ag.scale(1, 1, .56); const agua = new THREE.Mesh(ag, mL); g.add(agua);
    const sob = tuboAfinado([[-s * .045, .098, .022], [-s * .012, .092, .03], [s * .03, .074, .028], [s * .058, .05, .012]], .0075, mC); g.add(sob); OL.push({ g, s, br, pal, agua, sob }); }
  // boca em arco para baixo, com beiço tremendo; abre um pouco na fala
  const BOCA = new THREE.Group(); BOCA.position.set(0, -.112, .012); G.add(BOCA); const arco = tuboAfinado([[-.044, -.02, -.008], [-.028, -.001, .004], [0, .008, .008], [.028, -.001, .004], [.044, -.02, -.008]], .0048, mT), vao = new THREE.Mesh(new THREE.CircleGeometry(.024, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#2a0b0c' })); vao.position.set(0, -.013, .006);
  const bei = tuboAfinado([[-.018, -.03, 0], [0, -.025, .007], [.018, -.03, 0]], .0035, mT, 12); BOCA.add(arco, vao, bei);
  // lágrimas: gota que cresce na borda, escorre pela bochecha e cai
  const gp = [[0, .036]]; for (let i = 1; i <= 14; i++) { const a = i / 14 * Math.PI; gp.push([.0135 * Math.sin(a) * Math.pow(Math.sin(a / 2), 1.2), .036 - .052 * (1 - Math.cos(a)) / 2]); }
  const GOTA = new THREE.LatheGeometry(gp.reverse().map(p => new THREE.Vector2(Math.max(p[0], .0001), p[1])), 20), LAG = Array.from({ length: 6 }, (_, i) => { const m = comContorno(GOTA, mL, .0018), l = new THREE.Mesh(new THREE.SphereGeometry(.0028, 8, 6), mB); l.position.set(.004, -.005, .0125); m.add(l); G.add(m); return m; });
  G.visible = false;
  const update = (q, dur = 50, boca = 0) => { G.visible = q >= 1 && q < dur; if (!G.visible) return; const e = sm((q + 1) / 6) * (1 - sm((q - dur + 4) / 4)), k = Math.max(.02, e + mola(q - 6, .14, 1, 5));
    OL.forEach(({ g, s, br, pal, agua, sob }, i) => { g.scale.setScalar(k); g.position.y = .004 + .0012 * Math.sin(q * 1.9 + i); br.forEach((b, j) => { b.position.x = b.userData.p.x + .0022 * Math.sin(q * 1.5 + j * 2); b.position.y = b.userData.p.y + .0018 * Math.sin(q * 1.9 + j); b.scale.set(1 + .12 * Math.sin(q * 1.3 + j), 1 + .12 * Math.cos(q * 1.1 + j), .3); });
      const pisca = sm((q - 25) / 2) - sm((q - 28) / 3); pal.rotation.x = .12 + .75 * pisca; agua.scale.setScalar(1 + .015 * Math.sin(q * 1.2)); sob.position.y = .004 * Math.sin(q * .9); });
    BOCA.scale.setScalar(Math.max(.02, e)); BOCA.position.x = .0016 * Math.sin(q * 2.7); vao.scale.y = .15 + 1.0 * clamp(boca); bei.position.y = -.022 * clamp(boca) + .0016 * Math.sin(q * 3.3);
    LAG.forEach((m, i) => { const s = i % 2 ? 1 : -1, c = (q - 9 - i * 6) % 36, cr = sm(c / 8), ca = Math.max(0, c - 8); m.visible = q >= 9 + i * 6 && c >= 0; const y = -.058 - .0012 * ca * ca * .28 - .0022 * ca; m.position.set(s * (.066 + .004 * Math.sin(c * .3)), y, .05); m.scale.set(cr * .95, cr * (1 + .02 * ca), cr * .95); if (y < -.5) m.visible = false; }); };
  return { grupo: G, update }; }

// Brava: bocarra com dentes e língua, sobrancelha em V, fogo saindo da cabeça, ondas de raiva dos lados e vermelho comendo as bordas do quadro.
// grupo = preso à cabeça · tela = malha de quadro inteiro (scene.add)
const RUIDO = `float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ return .5 * vn(p) + .27 * vn(p * 2.1 + 7.) + .15 * vn(p * 4.3 + 3.) + .08 * vn(p * 8.7); }`;
// placa que encara a câmera, mas continua em pé na direção +Y do grupo
const EMPE = `vec4 empe(vec2 p){ vec4 o = modelViewMatrix * vec4(0., 0., 0., 1.); vec3 up = (modelViewMatrix * vec4(0., 1., 0., 0.)).xyz; float k = length(up); up /= k; vec3 la = normalize(cross(up, normalize(-o.xyz))); o.xyz += (la * p.x + up * p.y) * k; return projectionMatrix * o; }`;
export function criarCaraBrava() {
  const G = new THREE.Group(), verm = new THREE.MeshLambertMaterial({ color: '#d81f12', emissive: '#4a0500' }), dente = new THREE.MeshLambertMaterial({ color: '#f6efe4', emissive: '#6b655c' });
  const olho = x => { x.fillStyle = '#fffdf8'; x.fillRect(0, 0, 512, 512); const g = x.createRadialGradient(256, 256, 170, 256, 256, 256); g.addColorStop(0, 'rgba(255,170,130,0)'); g.addColorStop(1, 'rgba(240,120,80,.75)'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = 'rgba(215,40,25,.65)'; x.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; x.beginPath(); x.moveTo(256 + Math.cos(a) * 250, 256 + Math.sin(a) * 250); x.quadraticCurveTo(256 + Math.cos(a + .15) * 190, 256 + Math.sin(a + .15) * 190, 256 + Math.cos(a - .05) * (120 + 40 * RND(i)), 256 + Math.sin(a - .05) * (120 + 40 * RND(i))); x.stroke(); } };
  const OL = [-1, 1].map(s => { const g = new THREE.Group(), o = globo(.056, olho); o.scale.set(1, .9, 1); g.add(o); const pu = new THREE.Group(); pu.add(...[[.0165, '#7a1a08', 0], [.0135, '#e0651c', .0012], [.0075, '#0a0303', .0024]].map(([r, c, z]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), new THREE.MeshBasicMaterial({ color: c })); m.scale.z = .28; m.position.z = z; return m; })); pu.position.set(-s * .006, -.006, .0275); g.add(pu); g.position.set(s * .06, .002, .018); G.add(g);
    const b = new THREE.CapsuleGeometry(.0185, .082, 8, 18), sob = comContorno(b, verm, .003); sob.rotation.z = Math.PI / 2 + s * .5; sob.position.set(s * .056, .046, .042); G.add(sob); return { g, s, pu, sob }; });
  const ruga = [-1, 1].map(s => { const m = comContorno(new THREE.SphereGeometry(.016, 16, 12), verm, .0025); m.scale.set(.7, 1.3, .7); m.position.set(s * .009, .03, .05); G.add(m); return m; });
  // bocarra: trapézio arredondado (mais larga embaixo), lábio grosso, dentes irregulares e língua
  const B = new THREE.Group(); B.position.set(0, -.055, .045); G.add(B);
  const C = [[-.052, 0], [0, .008], [.052, 0], [.074, -.03], [.088, -.085], [.082, -.128], [.05, -.142], [0, -.145], [-.05, -.142], [-.082, -.128], [-.088, -.085], [-.074, -.03]].map(p => new THREE.Vector3(p[0], p[1], 0)), cur = new THREE.CatmullRomCurve3(C, true, 'centripetal');
  const forma = new THREE.Shape(cur.getPoints(70).map(p => new THREE.Vector2(p.x, p.y))), fundo = new THREE.Mesh(new THREE.ShapeGeometry(forma), new THREE.MeshBasicMaterial({ color: '#1c0303', side: THREE.DoubleSide })); B.add(fundo); B.add(comContorno(new THREE.TubeGeometry(cur, 80, .0115, 10, true), verm, .003));
  const caixa = (w, h) => { const s = new THREE.Shape(), r = .004; s.moveTo(-w / 2, h / 2); s.lineTo(w / 2, h / 2); s.lineTo(w / 2 - .001, -h / 2 + r); s.quadraticCurveTo(w / 2 - .001, -h / 2, w / 2 - r, -h / 2); s.lineTo(-w / 2 + r, -h / 2); s.quadraticCurveTo(-w / 2 + .001, -h / 2, -w / 2 + .001, -h / 2 + r); return new THREE.ExtrudeGeometry(s, { depth: .006, bevelEnabled: true, bevelSize: .0012, bevelThickness: .0015, bevelSegments: 2 }); };
  const sup = new THREE.Group(), inf = new THREE.Group(); B.add(sup, inf); [[-.052, .019, .024], [-.031, .021, .03], [-.0095, .0205, .033], [.0125, .0215, .029], [.034, .02, .033], [.054, .018, .023]].forEach(([x, w, h], i) => { const m = comContorno(caixa(w, h), dente, .0014); m.position.set(x, -.003 - h / 2 - Math.abs(x) * .12, .003); m.rotation.z = (RND(i + 3) - .5) * .12; sup.add(m); });
  [[-.052, .022, .018], [-.028, .024, .022], [-.002, .026, .03], [.025, .024, .023], [.05, .022, .017]].forEach(([x, w, h], i) => { const m = comContorno(caixa(w, h), dente, .0014); m.rotation.z = Math.PI + (RND(i + 13) - .5) * .14; m.position.set(x, -.139 + h / 2 + Math.abs(x) * .1, .009); m.rotation.y = 0; inf.add(m); });
  const ling = new THREE.Group(), ml = new THREE.MeshPhongMaterial({ color: '#e2605c', emissive: '#5c1414', specular: '#ffc9c0', shininess: 40 }); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.SphereGeometry(.029, 22, 16), ml); m.scale.set(1, .72, .3); m.position.set(s * .019, 0, 0); m.rotation.z = s * .25; ling.add(m); } ling.position.set(0, -.096, .003); B.add(ling);
  // fogo: coluna branca no miolo, amarela e laranja nas pontas
  const FU = { q: { value: 0 }, f: { value: 0 } }, fogo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: FU, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 u; ${EMPE} void main(){ u = uv; gl_Position = empe(vec2(position.x * .34, (position.y + .5) * .66)); }`,
    fragmentShader: `precision highp float; varying vec2 u; uniform float q, f; ${RUIDO} void main(){ float t = q * .085, y = u.y / max(f, .01); float n = fbm(vec2(u.x * 5., u.y * 3.4 - t * 3.2)), n2 = fbm(vec2(u.x * 11. + 4., u.y * 6. - t * 5.));
      float x = abs(u.x - .5 + (n - .5) * .22 * u.y) * 2., larg = mix(.6, .86, smoothstep(0., .25, y)) * (1. - pow(clamp(y, 0., 1.), 2.2) * .75); float c = (larg - x) * 1.6 + (n - .5) * .9 * (.25 + y) + (n2 - .5) * .45 * y - smoothstep(.55, 1., y) * .75;
      if (c < .0 || y > 1.15) discard; vec3 k = c < .1 ? vec3(.86, .13, .03) : c < .24 ? vec3(1., .45, .05) : c < .42 ? vec3(1., .83, .2) : vec3(1., .99, .9); gl_FragColor = vec4(k, smoothstep(0., .03, y) ); }` }));
  fogo.position.set(0, .075, -.09); fogo.frustumCulled = false; fogo.renderOrder = 5; G.add(fogo);
  const BR = Array.from({ length: 18 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.006), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffd24a' : '#ff7a1e', fog: false })); G.add(m); return m; }), LUZ = new THREE.PointLight('#ff7a2a', 0, 3, 1.5); LUZ.position.set(0, .3, .2); G.add(LUZ);
  // ondas de raiva dos dois lados
  const ON = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 1, 130), new THREE.ShaderMaterial({ uniforms: { q: FU.q, f: FU.f, s: { value: s } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec2 u; uniform float q, s; ${EMPE} float on(float y){ return s * (.2 + .17 * (1. - y) * (1. - y)) + .017 * sin(y * 46. - q * .9) + .008 * sin(y * 21. + q * .5); }
      void main(){ u = uv; float d = (on(u.y + .004) - on(u.y - .004)) / (.008 * .78); vec2 n = normalize(vec2(1., -d)); gl_Position = empe(vec2(on(u.y), -.52 + .78 * u.y) + n * position.x * .0105); }`,
    fragmentShader: 'varying vec2 u; uniform float q, f; void main(){ if (1. - u.y > f * 1.05) discard; vec3 c = mix(vec3(1.), .55 + .45 * cos(6.283 * (u.y * 1.3 - q * .03 + vec3(0., .33, .67))), .55 * smoothstep(.2, .6, u.y)); gl_FragColor = vec4(c, .92); }' })); m.frustumCulled = false; m.renderOrder = 4; G.add(m); return m; });
  // vermelho que invade o quadro pelas bordas, com textura de tinta
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: FU, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy * 2., 0., 1.); }',
    fragmentShader: `precision highp float; varying vec2 u; uniform float q, f; ${RUIDO} void main(){ vec2 d = abs(u - .5) * 2.; float b = max(d.x * .86, u.y > .5 ? d.y : d.y * .9), n = fbm(u * vec2(9., 16.) + floor(q / 3.) * 3.7), g = fbm(u * vec2(60., 105.) + floor(q / 3.));
      float v = b + (n - .5) * .34, m = smoothstep(.86, .9, v + (g - .5) * .3) * .85, w = smoothstep(.25, 1.1, b) * .4; float a = max(m, w) * f; gl_FragColor = vec4(mix(vec3(.95, .12, .06), vec3(.72, .03, .03), n), a); }` })); tela.frustumCulled = false; tela.renderOrder = 9990; tela.visible = false;
  G.visible = false;
  const update = (q, dur = 60, boca = 0) => { const on = q >= 0 && q < dur; G.visible = on && q >= 1; tela.visible = on; if (!on) { LUZ.intensity = 0; return; } const e = sm((q + 1) / 5),   // a cara fica até o corte; só o fogo apaga antes
      k = Math.max(.02, e + mola(q - 5, .18, 1.1, 5)), tr = a => Math.sin(q * a) * .0018 * e;
    FU.q.value = q; FU.f.value = clamp(sm(q / 8) + mola(q - 8, .08, .9, 5)) * (1 - sm((q - dur + 4) / 4)); fogo.visible = FU.f.value > .1; LUZ.intensity = 2.2 * FU.f.value * (1 + .25 * Math.sin(q * 2.3));
    OL.forEach(({ g, s, pu, sob }, i) => { g.scale.setScalar(k * (1 + (i ? .1 : 0))); pu.position.x = -s * .006 + tr(4.1 + i); pu.position.y = -.006 + tr(5.3 + i); sob.scale.setScalar(k); sob.position.y = .052 - .005 * e + tr(3.7 + i) * 1.4; }); ruga.forEach((m, i) => { m.scale.set(.7 * k, 1.3 * k, .7 * k); m.position.x = (i ? 1 : -1) * .009 + tr(4.4); });
    const ab = e * (.95 + .25 * clamp(boca * 1.5) + .05 * Math.sin(q * 2.9)); B.scale.set(Math.max(.02, e * (1.14 - .06 * boca)), Math.max(.02, ab * 1.05), Math.max(.02, e)); B.position.x = tr(6.1); sup.scale.y = inf.scale.y = 1; ling.position.y = -.096 + .006 * Math.sin(q * 2.1); ling.rotation.z = .08 * Math.sin(q * 1.7);
    BR.forEach((m, i) => { const c = (q * .045 + RND(i)) % 1, x = (RND(i + 9) - .5) * .22; m.visible = q > 8; m.position.set(x * (1 + c) + .02 * Math.sin(q * .4 + i), .12 + c * .55, -.06 + .05 * RND(i + 4)); m.scale.setScalar((1 - c) * 1.2 * e); m.rotation.set(q * .3, q * .4 + i, 0); }); };
  return { grupo: G, tela, update }; }
