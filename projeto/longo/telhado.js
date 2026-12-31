// longo/telhado.js (kit) — telhado de duas águas nas casas dos mapas (29/12, Klistro: "revise os telhados das casas").
// Os mapas da Sandbox só têm paredes: cada casa aparecia como caixa aberta. Aqui as casas são achadas pelas paredes (preenchimento de fora
// para dentro) e ganham telhado com telhas, beiral, cumeeira, empena na cor da parede e chaminé. some(olho, alvo): o telhado sai quando a
// câmera ou o assunto estão dentro da casa, ou quando ele fica na frente do assunto.
export function criaTelhados({ THREE, altura = 2.45 }) {
  const R = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const COR = ['#7a3b2e', '#3f454c', '#5d4434', '#4f5a47'];
  const PAREDE = { siding: '#b9b2a2', tijolo: '#8a4a38', bege: '#c9b994', azul_claro: '#93a9b8', verde_claro: '#9bb093', amarelo_claro: '#cdbb7a', laranja_claro: '#c58f63', reboco_creme: '#d3c7a8', tabua_vermelha: '#8c3f33' };
  const mats = new Map();
  function telha(cor) {
    if (mats.has(cor)) return mats.get(cor);
    const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'), base = new THREE.Color(cor);
    q.fillStyle = '#' + base.getHexString(); q.fillRect(0, 0, 256, 256);
    for (let l = 0; l < 8; l++) { const y = l * 32;
      for (let i = -1; i < 9; i++) { const x = i * 32 + (l % 2) * 16; q.fillStyle = '#' + base.clone().multiplyScalar(.82 + R(l * 17 + i) * .34).getHexString(); q.fillRect(x + 1, y, 30, 30); }
      q.fillStyle = 'rgba(0,0,0,.42)'; q.fillRect(0, y + 28, 256, 4); q.fillStyle = 'rgba(255,255,255,.08)'; q.fillRect(0, y, 256, 3); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    const m = new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide }); mats.set(cor, m); return m;
  }
  const liso = cor => new THREE.MeshLambertMaterial({ color: cor, side: THREE.DoubleSide });
  const malha = (pos, uv, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m; };

  // casas: ladrilhos que o preenchimento de fora não alcança; cômodos vizinhos (parede no meio) viram a mesma casa
  function casas(cena) {
    const W = cena.largura, H = cena.profundidade, v = new Set(), h = new Set(), tex = new Map();
    for (const p of cena.paredes || []) { if (/^cerca/.test(p.tex) || p.andar) continue; (p.lado === 'o' ? v : h).add(p.x + ',' + p.z); tex.set(p.x + ',' + p.z, p.tex); }
    const fora = new Set(), pilha = [[-1, -1]];
    while (pilha.length) { const [x, z] = pilha.pop(), k = x + ',' + z; if (x < -1 || z < -1 || x > W || z > H || fora.has(k)) continue; fora.add(k);
      if (!v.has(k)) pilha.push([x - 1, z]); if (!v.has((x + 1) + ',' + z)) pilha.push([x + 1, z]);
      if (!h.has(k)) pilha.push([x, z - 1]); if (!h.has(x + ',' + (z + 1))) pilha.push([x, z + 1]); }
    const visto = new Set(), lista = [];
    for (let x = 0; x < W; x++) for (let z = 0; z < H; z++) {
      if (fora.has(x + ',' + z) || visto.has(x + ',' + z)) continue;
      const fila = [[x, z]]; let x0 = x, x1 = x + 1, z0 = z, z1 = z + 1, n = 0, parede = null; visto.add(x + ',' + z);
      while (fila.length) { const [i, j] = fila.pop(); n++; x0 = Math.min(x0, i); x1 = Math.max(x1, i + 1); z0 = Math.min(z0, j); z1 = Math.max(z1, j + 1); parede ||= tex.get(i + ',' + j);
        for (const q of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) { const k = q[0] + ',' + q[1]; if (!fora.has(k) && !visto.has(k)) { visto.add(k); fila.push(q); } } }
      if (n >= 6) lista.push({ x0, x1, z0, z1, parede });
    }
    return lista;
  }

  function telhado({ x0, x1, z0, z1, parede }, k) {
    const g = new THREE.Group(); g.userData.uid = 'telhado';
    const aoX = x1 - x0 >= z1 - z0, b = .45, L = aoX ? x1 - x0 : z1 - z0, M = aoX ? z1 - z0 : x1 - x0, alto = Math.min(2.3, Math.max(1.1, M * .24));
    // coordenadas locais: c ao longo da cumeeira, s de um beiral ao outro (a = meia largura)
    const a = M / 2, p = (c, y, s) => aoX ? [x0 + c, y, z0 + a + s] : [x0 + a + s, y, z0 + c];
    const mat = telha(COR[k % COR.length]), y0 = altura - .02, ya = y0 - alto * b / a, inc = Math.hypot(a + b, alto + alto * b / a);
    for (const l of [-1, 1]) {
      const A = p(-b, ya, l * (a + b)), B = p(L + b, ya, l * (a + b)), C = p(L + b, y0 + alto, 0), D = p(-b, y0 + alto, 0), u = (L + 2 * b) / 2, t = inc / 2;
      g.add(malha([...A, ...B, ...C, ...A, ...C, ...D], [0, 0, u, 0, u, t, 0, 0, u, t, 0, t], mat));
      // testeira do beiral: a borda ganha espessura
      const E = p(-b, ya - .12, l * (a + b)), F = p(L + b, ya - .12, l * (a + b));
      g.add(malha([...E, ...F, ...B, ...E, ...B, ...A], [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], liso('#e3dccb')));
    }
    const emp = liso(PAREDE[parede] || '#b9b2a2');
    for (const c of [0, L]) g.add(malha([...p(c, y0, -a), ...p(c, y0, a), ...p(c, y0 + alto, 0)], [0, 0, 1, 0, .5, 1], emp));
    const caixa = (w, h, d, m, [x, y, z]) => { const q = new THREE.Mesh(new THREE.BoxGeometry(aoX ? w : d, h, aoX ? d : w), m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; g.add(q); };
    caixa(L + 2 * b, .12, .26, liso('#2e2a27'), p(L / 2, y0 + alto + .03, 0));
    const c = L * (k % 2 ? .24 : .74), s = -a * .45, yc = y0 + alto * (1 - Math.abs(s) / a);
    caixa(.62, 1.1, .62, liso('#7d4738'), p(c, yc + .35, s)); caixa(.76, .1, .76, liso('#3a3431'), p(c, yc + .95, s));
    g.userData.caixa = new THREE.Box3(new THREE.Vector3(x0 - b, 0, z0 - b), new THREE.Vector3(x1 + b, y0 + alto, z1 + b));
    g.userData.cobre = new THREE.Box3(new THREE.Vector3(x0 - b, ya - .1, z0 - b), new THREE.Vector3(x1 + b, y0 + alto, z1 + b));
    // só as paredes: o beiral não conta para "assunto dentro da casa" nem para "telhado na frente" (31/12, Klistro: casa vista de fora sempre com telhado)
    g.userData.miolo = new THREE.Box3(new THREE.Vector3(x0 + .12, 0, z0 + .12), new THREE.Vector3(x1 - .12, y0 + alto, z1 - .12));
    g.userData.tampa = new THREE.Box3(new THREE.Vector3(x0, ya, z0), new THREE.Vector3(x1, y0 + alto, z1));
    return g;
  }

  const todos = [], finos = [], raio = new THREE.Ray(), ponto = new THREE.Vector3(), O = new THREE.Vector3(), A = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0), di = new THREE.Vector3(), la = new THREE.Vector3(), ci = new THREE.Vector3(), v = new THREE.Vector3();
  // teto de dentro (mapa `fechada`): só existe para a câmera que está dentro da casa; não faz sombra (o sol segue entrando)
  const TETO = new THREE.MeshLambertMaterial({ color: '#cfc6b2', emissive: '#4a463d', side: THREE.FrontSide });
  function teto({ x0, x1, z0, z1 }) {
    const g = new THREE.Group(); g.userData.semLuz = true; g.userData.uid = 'teto';
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), TETO); m.rotation.x = Math.PI / 2; m.position.set((x0 + x1) / 2, altura + .02, (z0 + z1) / 2); g.add(m);
    const viga = new THREE.MeshLambertMaterial({ color: '#6d5a44' });
    for (let x = x0 + 1.7; x < x1 - .5; x += 1.7) { const v = new THREE.Mesh(new THREE.BoxGeometry(.14, .1, z1 - z0), viga); v.position.set(x, altura - .03, (z0 + z1) / 2); g.add(v); }
    g.visible = false; return g;
  }
  const tetos = [];
  return {
    // monta os telhados de um mapa (cena.paredes) dentro da raiz dele, que está em origem; devolve as casas em coordenada do mundo
    monta(cena, raiz, origem, fechada = false) { return casas(cena).map((c, k) => { const g = telhado(c, k + cena.largura); g.userData.firme = fechada; raiz.add(g); todos.push({ g, origem });
      if (fechada) { const t = teto(c); raiz.add(t); tetos.push({ t, c, origem }); }
      return { x0: c.x0 + origem.x, x1: c.x1 + origem.x, z0: c.z0 + origem.z, z1: c.z1 + origem.z }; }); },
    // qualquer bloco que deve sumir como o telhado (casa do fundo)
    bloco(g, caixa, origem) { g.userData.caixa = g.userData.cobre = caixa; g.userData.fundo = true; todos.push({ g, origem }); },
    // coisa fina (poste, fio): pontos ao longo dela; some quando qualquer um cai no quadro na frente do assunto
    fino(g, pontos, origem) { finos.push({ g, pontos, origem }); },
    // fov vertical e des = desvio do quadro (setViewOffset) em coordenada de tela
    some(olho, alvo, fov = 40, des = 0) {
      for (const { t, c, origem } of tetos) { const x = olho.x - origem.x, z = olho.z - origem.z; t.visible = x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1 && olho.y < altura; }
      di.set(alvo.x - olho.x, alvo.y - olho.y, alvo.z - olho.z); const ate = di.length() + .5; di.normalize(); la.crossVectors(di, UP).normalize(); ci.crossVectors(la, di);
      const tv = Math.tan(fov * Math.PI / 360), th = tv * 16 / 9;
      for (const { g, pontos, origem } of finos) g.visible = !pontos.some(p => { v.set(p.x + origem.x - olho.x, p.y - olho.y, p.z + origem.z - olho.z); const f = v.dot(di), x = v.dot(la) / (f * th);
        return f > 0 && f < ate && x > -1.12 - des && x < 1.12 - des && Math.abs(v.dot(ci)) < f * tv * 1.12; });
      for (const { g, origem } of todos) {
        O.set(olho.x - origem.x, olho.y, olho.z - origem.z); A.set(alvo.x - origem.x, alvo.y, alvo.z - origem.z);
        // sai só com a câmera dentro (ou encostada), com o assunto dentro da casa ou quando tapa o assunto: perto ou no canto do quadro, fica
        const casa = !g.userData.fundo, dentro = g.userData.caixa.containsPoint(O) || (casa ? g.userData.miolo : g.userData.caixa).containsPoint(A) || g.userData.cobre.distanceToPoint(O) < (casa ? .35 : 3.2), longe = O.distanceTo(A);
        raio.origin.copy(O); raio.direction.copy(A).sub(O).normalize();
        let frente = raio.intersectBox(casa ? g.userData.tampa : g.userData.cobre, ponto) && ponto.distanceTo(O) < longe;
        // casa do fundo também sai quando ocupa a parte de baixo do quadro (vira um tampo na frente da cena)
        if (!frente && g.userData.fundo) for (const q of [-.7, 0, .7]) { raio.direction.copy(di).addScaledVector(la, q * th).addScaledVector(ci, -.65 * tv).normalize();
          if (raio.intersectBox(g.userData.cobre, ponto) && ponto.distanceTo(O) < longe + 2) { frente = true; break; } }
        g.visible = !(dentro || frente);
      }
    },
  };
}
