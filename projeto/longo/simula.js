// longo/simula.js (kit) — SIMULAÇÃO NA CENA (30/12, Klistro: "simulações muito fracas e simples", "sem sincronia"): o que a fala explica
// aparece no chão do lugar, na hora em que é dito. Tudo é função do tempo da tomada.
//   tm.ondas = [{ em, ate?, i, j | segue: true, r, cor, rotulo? }]   raio de barulho: a onda abre até r ladrilhos e fica pulsando
//   tm.cones = [{ em, ate?, i, j | segue: true, ry?, abre, r, cor, rotulo? }]   cone de visão ou de lanterna (abre = graus)
//   tm.blocos = [{ em, ate?, i, j, n, alivio?, alivioEm?, cor, rotulo?, depois? }]   n caixinhas empilham (o espaço ou o peso);
//     com alivio (0..1), essa fração fica verde e sobe sumindo: o que sobra é o que pesa nas costas
//     perde/perdeEm/voltaEm: as de cima ficam vermelhas e caem (capacidade perdida), e voltam; ritmo = s entre uma e outra
//     cresce: [[s, n, rotulo, cor]]: a pilha passa a ter n (entram na cor dada; as que sobram caem em vermelho)
//     limite: n: barra vermelha "LIMITE"; o que passa dela fica vermelho e pulsa
//   cones: r, ry aceitam [[s, v], ...] (o cone encurta, o zumbi vira) e rotulos: [[s, texto, cor]] troca nome e cor
//   tm.avisos = [{ em, ate?, i, j | segue, texto: '!' | '?', cor }]   marca em cima da cabeça
//   tm.visao = [{ em, ate?, i, j, para: [i, j] | 'ele', corta?: s, em2?: [i, j] }]   linha do olhar do zumbi; a partir de 'corta' para em em2 (o carro)
//   tm.corrida = { em, i, j, v, larga?, raias: [[rotulo, fator, cor]] }   setas no chão correndo lado a lado: quem leva bolsa fica para trás
import { THREE } from '../engine.js';

const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
// número fixo ou [[s, v], ...]: passa de um para o outro em .45 s
const no = (v, s) => { if (!Array.isArray(v)) return v; let k = 0; while (k + 1 < v.length && s >= v[k + 1][0]) k++; if (!k) return v[0][1]; let d = v[k][1] - v[k - 1][1]; if (v.giro) d = Math.atan2(Math.sin(d), Math.cos(d)); return v[k - 1][1] + d * sm((s - v[k][0]) / .45); };

export function criaSimula(scene, P) {
  const faixa = () => { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.7, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,1)'); q.fillStyle = g; q.fillRect(0, 0, 4, 64); return new THREE.CanvasTexture(c); };
  const FAIXA = faixa(), base = o => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, ...o });
  const poe = (m, ordem = 2) => { m.userData.semLuz = true; m.renderOrder = ordem; m.frustumCulled = false; m.visible = false; scene.add(m); return m; };
  const parede = new THREE.CylinderGeometry(1, 1, 1, 128, 1, true), disco = new THREE.CircleGeometry(1, 128), aro = new THREE.RingGeometry(.975, 1, 160);
  disco.rotateX(-Math.PI / 2); aro.rotateX(-Math.PI / 2);
  const ondas = [], cones = [], textos = new Map();
  function rotulo(texto, cor, copia = '') {
    const chave = texto + cor + copia; if (textos.has(chave)) return textos.get(chave);
    const c = document.createElement('canvas'), q = c.getContext('2d'); q.font = '800 64px Inter, system-ui, sans-serif'; c.width = Math.ceil(q.measureText(texto).width) + 56; c.height = 104;
    q.font = '800 64px Inter, system-ui, sans-serif'; q.fillStyle = 'rgba(14,13,12,.82)'; q.beginPath(); q.roundRect(0, 0, c.width, c.height, 18); q.fill(); q.fillStyle = cor; q.fillRect(0, c.height - 12, c.width, 12);
    q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(texto, c.width / 2, c.height / 2 - 2);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = poe(new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, depthWrite: false, transparent: true, sizeAttenuation: false })), 20);
    s.userData.prop = c.width / c.height; textos.set(chave, s); return s;
  }
  const onda = n => ondas[n] ??= { parede: poe(new THREE.Mesh(parede, base({ map: FAIXA }))), disco: poe(new THREE.Mesh(disco, base({}))), aro: poe(new THREE.Mesh(aro, base({})), 3), pulso: poe(new THREE.Mesh(aro, base({})), 3) };
  const cone = n => cones[n] ??= { chao: poe(new THREE.Mesh(new THREE.BufferGeometry(), base({}))), borda: poe(new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ transparent: true, depthWrite: false, fog: false })), 3), chave: '' };
  // pilha de caixinhas (espaço da bolsa / peso sentido): 4 de frente x 1 de fundo, sobe linha a linha
  const pilhas = [], cubo = new THREE.BoxGeometry(.13, .13, .13), aresta = new THREE.EdgesGeometry(cubo);
  // volume sem depender da luz da cena (lê de dia e de noite): topo claro, frente e lados mais escuros
  cubo.setAttribute('color', new THREE.Float32BufferAttribute([.7, .7, 1.12, .45, .9, .78].flatMap(v => Array(4).fill([v, v, v]).flat()), 3));
  const mancha = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), g = q.createRadialGradient(32, 32, 6, 32, 32, 32); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const chao = new THREE.PlaneGeometry(1, 1); chao.rotateX(-Math.PI / 2);
  const sombras = [], sombra = n => sombras[n] ??= poe(new THREE.Mesh(chao, base({ map: mancha, color: '#000' })), 1);
  const pilha = n => pilhas[n] ??= [];
  const caixinha = (lista, i) => { if (!lista[i]) { const m = poe(new THREE.Mesh(cubo, base({ depthWrite: true, vertexColors: true })), 4), a = new THREE.LineSegments(aresta, new THREE.LineBasicMaterial({ color: '#15130f', transparent: true, fog: false })); a.userData.semLuz = true; m.add(a); lista[i] = m; } return lista[i]; };
  const setas = [], bico = new THREE.BufferGeometry(); bico.setAttribute('position', new THREE.Float32BufferAttribute([.3, 0, 0, -.16, 0, -.24, -.04, 0, 0, .3, 0, 0, -.04, 0, 0, -.16, 0, .24], 3));
  const tira = new THREE.PlaneGeometry(1, .14); tira.rotateX(-Math.PI / 2);
  const linhas = [], linhaG = new THREE.BoxGeometry(.035, .035, 1);
  const olho = n => linhas[n] ??= poe(new THREE.Mesh(linhaG, base({})), 6);
  const barras = [], barraG = new THREE.BoxGeometry(1, .03, .17);
  const linhaDe = n => barras[n] ??= poe(new THREE.Mesh(barraG, base({ color: '#ff4a3d', depthWrite: false })), 5);
  const seta = n => setas[n] ??= { ponta: poe(new THREE.Mesh(bico, base({})), 3), rastro: poe(new THREE.Mesh(tira, base({}))) };
  // rótulo da demonstração não fica por baixo da ficha nem do selo: anda para o lado, na mesma altura e profundidade
  const PV3 = new THREE.Vector3(), DIREITA = new THREE.Vector3();
  function livra(cam, caixas) {
    const e = cam.projectionMatrix.elements; cam.updateMatrixWorld(); DIREITA.setFromMatrixColumn(cam.matrixWorld, 0);
    for (const s of textos.values()) {
      if (!s.visible) continue;
      const fundo = -PV3.copy(s.position).applyMatrix4(cam.matrixWorldInverse).z; if (fundo <= 0) continue;
      PV3.copy(s.position).project(cam); const x = (PV3.x + 1) * 960, y = (1 - PV3.y) * 540, meia = s.scale.x * e[0] * 480, alto = s.scale.y * e[5] * 270;
      let nx = x + meia > 0 && x - meia < 1920 ? Math.min(Math.max(x, 16 + meia), 1904 - meia) : x;   // cortado na borda: entra inteiro
      for (const [bx, by, bw, bh] of caixas) if (!(nx + meia <= bx || nx - meia >= bx + bw || y + alto <= by || y - alto >= by + bh)) nx = bx < 960 ? bx + bw + 12 + meia : bx - 12 - meia;
      if (Math.abs(nx - x) > 1) s.position.addScaledVector(DIREITA, (nx - x) / (e[0] * 960) * fundo);
    }
  }
  function esconde() { for (const m of linhas) if (m) m.visible = false; for (const m of barras) if (m) m.visible = false; for (const o of setas) if (o) for (const m of Object.values(o)) m.visible = false; for (const l of pilhas) if (l) for (const m of l) if (m) m.visible = false; for (const m of sombras) if (m) m.visible = false; for (const o of ondas) if (o) for (const m of Object.values(o)) m.visible = false; for (const c of cones) if (c) c.chao.visible = c.borda.visible = false; for (const s of textos.values()) s.visible = false; }
  return {
    livra,
    esconde,
    // ator = posição e rumo do personagem (para segue: true)
    quadro(l, tm, s, ator) {
      esconde(); if (tm.folha) return;
      (tm.ondas || []).forEach((w, n) => {
        const h0 = w.grande ? .056 : .036;
        const d = s - w.em; if (d < 0 || (w.ate !== undefined && s > w.ate)) return;
        const c = w.segue ? ator?.p : P(l, w.i, w.j); if (!c) return;
        const o = onda(n), some = w.ate === undefined ? 1 : sm((w.ate - s) / .3), r = Math.max(.05, w.r * (1 - Math.pow(1 - Math.min(1, d / .75), 3))), cor = w.cor || '#ff9d3c';
        for (const m of Object.values(o)) { m.material.color.set(cor); m.visible = true; }
        const k = w.forca ?? 1;
        o.parede.position.set(c.x, .45, c.z); o.parede.scale.set(r, .9, r); o.parede.material.opacity = .55 * some * k;
        o.disco.position.set(c.x, .045, c.z); o.disco.scale.set(r, 1, r); o.disco.material.opacity = .11 * some * k;
        o.aro.position.set(c.x, .08, c.z); o.aro.scale.set(r, 1, r); o.aro.material.opacity = .9 * some * k;
        const p = (d * .9) % 1; o.pulso.position.set(c.x, .1, c.z); o.pulso.scale.set(Math.max(.05, r * p), 1, Math.max(.05, r * p)); o.pulso.material.opacity = d > .75 ? .5 * (1 - p) * some * k : 0;
        // quem está dentro do raio ouve: um aviso sobe em cima de cada um (não é mecânica do jogo, é a explicação)
        (w.avisa || []).forEach((q, m) => { const t = rotulo('!', cor, n * 8 + m), e = sm((d - .5 - m * .12) / .25) * (1 - sm((d - 2.6) / .4)); if (e <= 0) return; const z = P(l, q[0], q[1]);
          t.position.set(z.x, 2.5 + e * .25, z.z); t.scale.set(.05 * t.userData.prop, .05, 1); t.material.opacity = e; t.visible = true; });
        if (w.rotulo) { const t = rotulo(w.rotulo, cor), a = w.az ?? .6; t.position.set(c.x + Math.sin(a) * r, 1.25, c.z + Math.cos(a) * r); t.scale.set(h0 * t.userData.prop, h0, 1); t.material.opacity = sm((d - .4) / .3) * some; t.visible = true; }
      });
      (tm.blocos || []).forEach((w, n) => {
        const d = s - w.em; if (d < 0 || (w.ate !== undefined && s > w.ate)) return;
        const c = P(l, w.i, w.j), lista = pilha(n), cor = w.cor || '#e8d9b0', some = w.ate === undefined ? 1 : sm((w.ate - s) / .3), leva = w.n * (w.alivio || 0), da = s - (w.alivioEm ?? w.em + 1.1), yaw = w.giro || 0;
        const passos = [[w.em, w.n, w.rotulo, cor], ...(w.cresce || [])], total = Math.max(...passos.map(p => p[1])), agora = passos.filter(p => s >= p[0]), atual = agora.at(-1)[1];
        const larg = w.col || (total > 24 ? 6 : 4), lim = w.limite ?? Infinity, ex = Math.cos(yaw), ez = -Math.sin(yaw);
        const sm0 = sombra(n); sm0.position.set(c.x, .02, c.z); sm0.rotation.y = yaw; sm0.scale.set(larg * .15 + .42, 1, .46); sm0.material.opacity = .5 * some * sm(d / .35); sm0.visible = true;
        for (let i = 0; i < total; i++) { const m = caixinha(lista, i), col = i % larg, lin = Math.floor(i / larg), k0 = passos.findIndex(p => p[1] > i);
          const antes = k0 > 0 ? Math.max(...passos.slice(0, k0).map(p => p[1])) : 0;
          let volta = null; if (i < atual) for (let k = agora.length - 1; k > 0; k--) if (agora[k - 1][1] <= i && agora[k][1] > i) { if (k > k0) volta = k; break; }
          const ent = volta !== null ? agora[volta][0] + (i - agora[volta - 1][1]) * .09 : k0 === 0 ? w.em + i * Math.min(.035, .8 / w.n) : passos[k0][0] + (i - antes) * (w.pinga ?? .05), e = sm((s - ent) / .22); if (e <= 0) continue;
          // caiu porque a capacidade encolheu (cresce) ou porque foi perdida (perde)
          let saiu = null; if (i >= atual) for (let k = agora.length - 1; k >= 0 && agora[k][1] <= i; k--) saiu = agora[k][0];
          const perdida = w.perde && i >= w.n - w.perde && s >= w.perdeEm && (w.voltaEm === undefined || s < w.voltaEm), q = perdida ? sm((s - w.perdeEm - (w.n - 1 - i) * (w.ritmo ?? .08)) / .35) : saiu !== null ? sm((s - saiu - (total - 1 - i) * .04) / .35) : 0;
          const alivia = i >= w.n - Math.round(leva) && i < w.n, a = alivia ? sm((da - (w.n - 1 - i) * .03) / .5) : 0, dx = (col - (larg - 1) / 2) * .15, passou = i >= lim, bate = passou ? 1 + .14 * Math.max(0, Math.sin(s * 9 - i)) : 1;
          m.position.set(c.x + ex * dx, .08 + lin * .15 + (passou ? .03 : 0) + (1 - e) * .5 + a * .55, c.z + ez * dx); m.rotation.set(0, yaw + a * 1.2, 0); { const tam = (.4 + .6 * e) * (1 - .45 * a) * bate, pouso = s - ent - .2, amassa = pouso > 0 && pouso < .22 ? Math.sin(Math.PI * pouso / .22) : 0;   // pousa amassando
            m.scale.set(tam * (1 + .16 * amassa), tam * (1 - .3 * amassa), tam * (1 + .16 * amassa)); }
          m.material.color.set(a > 0 ? '#63d86a' : passou ? '#ff4a3d' : (volta !== null ? agora[volta][3] : passos[k0][3]) || cor); m.material.opacity = some * (1 - .85 * a); m.children[0].material.opacity = some * (1 - a) * .8; m.visible = true;
          if (q > 0) { m.material.color.set('#ff4a3d'); m.position.x += q * .34 * ex; m.position.z += q * .34 * ez; m.position.y -= Math.min(q * .28, m.position.y - .07); m.rotation.z = -q * .9; m.material.opacity = some * (1 - .45 * q); } }
        const alto = .08 + Math.ceil(Math.max(Math.min(atual, total), lim === Infinity ? 0 : lim) / larg) * .15 + .22;
        if (lim !== Infinity) { const y = .08 + Math.ceil(lim / larg) * .15 - .06, barra = linhaDe(n), e = sm((d - .15) / .3); barra.position.set(c.x, y, c.z); barra.rotation.y = yaw; barra.scale.set(e * (larg * .15 + .3), 1, 1); barra.material.opacity = some; barra.visible = e > 0;
          const t = rotulo(w.rotuloLimite || 'LIMITE', '#ff4a3d', 'l' + n), x = larg * .075 + .42; t.position.set(c.x + ex * x, y, c.z + ez * x); t.scale.set(.034 * t.userData.prop, .034, 1); t.material.opacity = e * some; t.visible = true; }
        const depois = w.depois && da > .6, ultimo = [...agora].reverse().find(p => p[2]), texto = depois ? w.depois : ultimo?.[2];
        if (texto) { const t = rotulo(texto, depois ? '#63d86a' : ultimo[3] || cor, 'b' + n), desde = depois ? da - .6 : s - ultimo[0] - (ultimo === passos[0] ? .3 : 0); t.position.set(c.x, depois ? alto + .12 : alto, c.z); t.scale.set(.05 * t.userData.prop, .05, 1); t.material.opacity = sm(desde / .3) * some; t.visible = true; }
      });
      if (tm.corrida) { const w = tm.corrida, d = s - w.em;
        if (d >= 0) w.raias.forEach(([nome, fator, cor], n) => { const o = seta(n), c = P(l, w.i, w.j + n * (w.larga || .7)), x = c.x + d * w.v * fator;
          for (const m of Object.values(o)) { m.material.color.set(cor); m.visible = true; }
          o.ponta.position.set(x, .1, c.z); o.rastro.position.set((c.x + x) / 2, .07, c.z); o.rastro.scale.set(Math.max(.02, x - c.x), 1, 1); o.rastro.material.opacity = .5;
          const t = rotulo(nome, cor, 'c' + n); t.position.set(x - .2, .42 + n * .38, c.z); t.scale.set(.042 * t.userData.prop, .042, 1); t.material.opacity = sm(d / .3); t.visible = true; }); }
      (tm.avisos || []).forEach((w, n) => { const d = s - w.em; if (d < 0 || (w.ate !== undefined && s > w.ate)) return; const c = w.segue ? ator?.p : P(l, w.i, w.j); if (!c) return;
        const t = rotulo(w.texto || '!', w.cor || '#ff4a3d', 'a' + n), e = sm(d / .2) * (w.ate === undefined ? 1 : sm((w.ate - s) / .25)), pulo = d < .5 ? 1 + .5 * Math.exp(-d * 8) * Math.cos(d * 24) : 1;
        t.position.set(c.x, (w.y ?? 2.15) + e * .2, c.z); t.scale.set(.06 * t.userData.prop * pulo, .06 * pulo, 1); t.material.opacity = e; t.visible = true; });
      (tm.visao || []).forEach((w, n) => { const d = s - w.em; if (d < 0 || (w.ate !== undefined && s > w.ate)) return; const a = P(l, w.i, w.j); let b = w.para === 'ele' ? ator?.p : P(l, w.para[0], w.para[1]); if (!b) return;
        const cortado = w.corta !== undefined && s >= w.corta; if (cortado) b = P(l, w.em2[0], w.em2[1]);
        const o = olho(n), q = sm(d / .35), ax = a.x, az = a.z, bx = a.x + (b.x - a.x) * q, bz = a.z + (b.z - a.z) * q, len = Math.hypot(bx - ax, bz - az);
        o.position.set((ax + bx) / 2, w.y ?? 1.25, (az + bz) / 2); o.rotation.y = Math.atan2(ax - bx, az - bz); o.scale.set(1, 1, Math.max(.01, len)); o.material.color.set(cortado ? '#9aa0a6' : w.cor || '#ff4a3d');
        o.material.opacity = (.75 + .25 * Math.sin(s * 8)) * (w.ate === undefined ? 1 : sm((w.ate - s) / .3)); o.visible = true;
        if (cortado) { const t = rotulo(w.rotulo || 'não vê', '#63d86a', 'v' + n); t.position.set(bx, (w.y ?? 1.25) + .55, bz); t.scale.set(.046 * t.userData.prop, .046, 1); t.material.opacity = sm((s - w.corta) / .25); t.visible = true; } });
      (tm.cones || []).forEach((w, n) => {
        const d = s - w.em; if (d < 0 || (w.ate !== undefined && s > w.ate)) return;
        const c = w.segue ? ator?.p : P(l, w.i, w.j); if (!c) return;
        const nome = w.rotulos?.filter(q => s >= q[0]).at(-1), o = cone(n), some = (w.ate === undefined ? 1 : sm((w.ate - s) / .3)) * sm(d / .25), r = Math.max(.05, no(w.r, s) * sm(d / .6)), meia = (w.abre || 90) * Math.PI / 360, cor = nome?.[2] || w.cor || '#ffd86a';
        const chave = meia + '|' + (w.abre || 90);
        if (o.chave !== chave) { o.chave = chave; const v = [0, 0, 0], linhas = [], N = 40; for (let i = 0; i <= N; i++) { const a = -meia + 2 * meia * i / N; v.push(Math.sin(a), 0, Math.cos(a)); }
          const idx = []; for (let i = 1; i <= N; i++) idx.push(0, i, i + 1); o.chao.geometry.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); o.chao.geometry.setIndex(idx);
          const pt = i => [v[i * 3], 0, v[i * 3 + 2]]; linhas.push(...pt(0), ...pt(1), ...pt(0), ...pt(N + 1)); for (let i = 1; i <= N; i++) linhas.push(...pt(i), ...pt(i + 1));
          o.borda.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linhas, 3)); }
        const ry = w.ry === undefined ? ator?.ry ?? 0 : Array.isArray(w.ry) ? no(Object.assign(w.ry, { giro: 1 }), s) : w.ry;
        for (const m of [o.chao, o.borda]) { m.visible = true; m.material.color.set(cor); m.position.set(c.x, .09, c.z); m.rotation.y = ry; m.scale.set(r, 1, r); }
        o.chao.material.opacity = (w.forte ?? .2) * some; o.borda.material.opacity = .85 * some;
        const texto = nome?.[1] || w.rotulo;
        if (texto) { const t = rotulo(texto, cor, 'n' + n), q = w.onde ?? .8; t.position.set(c.x + Math.sin(ry) * r * q, w.alto ?? 1.15, c.z + Math.cos(ry) * r * q); t.scale.set(.046 * t.userData.prop, .046, 1); t.material.opacity = some; t.visible = true; }
      });
    },
  };
}
