// longo/cidade.js (kit) — fundo de cidade (29/12, Klistro: "melhore os cenários"): casas vizinhas ao longe (com o telhado do telhado.js) e postes
// com fios ao longo da rua, para o plano aberto ter profundidade. Só cenário: nada aqui é mecânica do jogo. Coordenadas em ladrilhos do mapa.
// cidade(lugar, { casas: [[x, z, largura, fundo, cor?]], postes: [{ z, de, ate, cada }] }, telhados)
export function criaCidade({ THREE, altura = 2.45 }) {
  const R = i => { const v = Math.sin(i * 91.7 + 12.3) * 43758.5453; return v - Math.floor(v); };
  const COR = ['#b9b2a2', '#93a9b8', '#c9b994', '#9bb093', '#8a4a38', '#d3c7a8'];
  function fachada(cor, larg, k) {
    const c = document.createElement('canvas'); c.width = Math.round(larg * 64); c.height = 160; const q = c.getContext('2d');
    q.fillStyle = cor; q.fillRect(0, 0, c.width, c.height);
    for (let y = 0; y < 160; y += 11) { q.fillStyle = 'rgba(0,0,0,.14)'; q.fillRect(0, y, c.width, 2); }
    const porta = Math.floor(R(k) * Math.max(1, larg - 2)) + 1;
    for (let i = 0; i < larg - 1; i++) { const x = i * 64 + 34;
      if (i === porta) { q.fillStyle = '#4f3724'; q.fillRect(x, 52, 40, 108); q.fillStyle = '#c9b36a'; q.fillRect(x + 30, 106, 5, 5); continue; }
      if (i % 2) continue;
      q.fillStyle = '#ddd6c6'; q.fillRect(x - 4, 46, 52, 62); q.fillStyle = '#1d2630'; q.fillRect(x, 50, 44, 54); q.fillStyle = '#ddd6c6'; q.fillRect(x + 20, 50, 4, 54); q.fillRect(x, 75, 44, 4);
      if (R(k + i * 7) > .55) { q.fillStyle = '#6a523a'; q.save(); q.translate(x + 22, 72); q.rotate((R(i + k) - .5) * .7); q.fillRect(-30, -5, 60, 10); q.restore(); } }
    q.fillStyle = 'rgba(30,20,8,.22)'; q.fillRect(0, 138, c.width, 22);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.MeshLambertMaterial({ map: t });
  }
  const liso = cor => new THREE.MeshLambertMaterial({ color: cor });
  const peca = (g, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  const tubo = (g, a, b, r, mat) => { const d = b.clone().sub(a), m = peca(g, new THREE.CylinderGeometry(r, r, d.length(), 5), mat, 0, 0, 0); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; };

  return function cidade(L, { casas = [], postes = [] }, telhados) {
    casas.forEach(([x, z, w, d, cor], k) => {
      const tom = cor || COR[(k * 5 + Math.round(x)) % COR.length], g = new THREE.Group(); g.userData.uid = 'casa-fundo';
      const longa = fachada(tom, w, k + x), curta = fachada(tom, d, k + z), lisa = liso(tom);
      peca(g, new THREE.BoxGeometry(w, altura - .03, d), [curta, curta, lisa, lisa, longa, longa], x + w / 2, (altura - .03) / 2, z + d / 2);
      L.raiz.add(g);
      telhados.bloco(g, new THREE.Box3(new THREE.Vector3(x - .2, 0, z - .2), new THREE.Vector3(x + w + .2, altura, z + d + .2)), L.O);
      const paredes = [];
      for (let i = x; i < x + w; i++) paredes.push({ x: i, z, lado: 'n', tex: 'siding' }, { x: i, z: z + d, lado: 'n', tex: 'siding' });
      for (let j = z; j < z + d; j++) paredes.push({ x, z: j, lado: 'o', tex: 'siding' }, { x: x + w, z: j, lado: 'o', tex: 'siding' });
      telhados.monta({ largura: x + w + 1 + k, profundidade: z + d + 1, paredes }, L.raiz, L.O);
    });
    const madeira = liso('#4a3626'), fio = liso('#161412'), louca = liso('#cfd6d0');
    for (const { z, de, ate, cada = 8 } of postes) {
      let antes = null;
      for (let x = de, i = 0; x <= ate; x += cada, i++) {
        const g = new THREE.Group(); g.userData.uid = 'poste'; const topo = 5.6, pontos = [];
        for (let y = 0; y <= topo; y += .35) pontos.push(new THREE.Vector3(x, y, z));
        peca(g, new THREE.CylinderGeometry(.09, .13, topo, 8), madeira, x, topo / 2, z).rotation.z = (R(x + z) - .5) * .06;
        peca(g, new THREE.BoxGeometry(.1, .1, 1.3), madeira, x, topo - .35, z);
        for (const l of [-.55, .55]) peca(g, new THREE.CylinderGeometry(.035, .05, .12, 6), louca, x, topo - .25, z + l);
        if (antes != null) for (const l of [-.55, .55]) { let p = new THREE.Vector3(antes, topo - .2, z + l);
          for (let n = 1; n <= 5; n++) { const f = n / 5, q = new THREE.Vector3(antes + (x - antes) * f, topo - .2 - Math.sin(f * Math.PI) * .45, z + l); tubo(g, p, q, .012, fio);
            for (let m = 0; m < 4; m++) pontos.push(p.clone().lerp(q, m / 4)); p = q; } }
        antes = x; L.raiz.add(g); telhados?.fino(g, pontos, L.O);
      }
    }
  };
}
