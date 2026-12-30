// Runner 3D genérico: escolhe a cena pelo frame, aplica "punch" de câmera na entrada e tremida de impacto.
import { cv, setCam as cam0, frame, draw, desenhaSo, U, Z, S, pose, light, cam, scene, THREE, PZ } from './engine.js';
import './edicao.js';   // edição dinâmica: só age com EP.edicao (canal/edicao-dinamica.md)
// RELÓGIO POR TOMADA (26/12, EP ≥ 67; EP.relogio: 'tomada' | 'video'). Vento, água, poeira, câmera na mão e clipes em laço usavam o quadro
// do VÍDEO: uma fala 0,4 s mais longa mudava todos os quadros seguintes e o render refazia o vídeo inteiro. Aqui o relógio da imagem é o da
// tomada (lf) mais uma semente do TEXTO da fala: tomada que não mudou = quadros iguais, mesmo que ande no tempo ou entre uma fala nova.
// Só a IMAGEM usa este relógio. Linha do tempo (som, o que fica mudado entre tomadas) continua em window.__CUTS.
const PAGINA = +((location.pathname.match(/ep(\d+)\.html/) || [])[1] || 0);
const porTomada = () => { const v = window.EP && window.EP.relogio; return v ? v === 'tomada' : PAGINA >= 67 && PAGINA < 900; };
const semente = k => { const s = String((window.TXT || [])[k] ?? k); let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return (1 + h % 500) * 600; };
window.__relogio = (k, lf) => porTomada() ? semente(k) + lf : window.__CUTS[k] + lf;
export function run(shots) {
  const CUTS = window.__CUTS, RED = window.__RED, END = Math.round(window.__DUR * 30);
  let st = { f: 0, shake: 0, s0: 0 };
  const ctx = {
    F: window.__F, C: i => window.__F[i] - 3, END,
    cam(tx, tz, h, ty = 1.5) { const age = st.f - st.s0; cam0(tx, tz, h, ty, { f: st.f, shake: st.shake, punch: st.k === 0 ? 0 : 1 - U.easeOut(age / 12) }); },
    shake(age, amp = .18) { if (age >= 0 && age < 12) st.shake = Math.max(st.shake, amp * (1 - age / 12)); }
  };
  // 60 FPS DE VERDADE (Bruno 22/12, EP61; EP.fps = 60): o kit posa por quadro inteiro de 30; o meio quadro é a média das duas poses vizinhas
  // (posição, giro, escala e câmera de todo objeto à vista nas duas). No corte, no salto > 0,6 m (objeto reaproveitado) e no fim vale o quadro de antes.
  const foto = () => { const m = new Map(); scene.traverseVisible(o => { if (o !== scene) m.set(o, o.matrixAutoUpdate ? { p: o.position.clone(), q: o.quaternion.clone(), r: o.rotation.clone(), s: o.scale.clone() } : { p: new THREE.Vector3().setFromMatrixPosition(o.matrix), M: o.matrix.clone() }); });
    return { m, c: ['left', 'right', 'top', 'bottom', 'zoom'].map(k => cam[k]), p: cam.position.clone(), q: cam.quaternion.clone() }; };
  function meio(f) { const sd = window.__SEMDESENHO, seg = x => x < (window.__INTRO || 0) ? -1 : CUTS.reduce((k, c, i) => x >= c ? i : k, 0);
    if (seg(f) !== seg(f + 1) || f + 1 >= END) return quadro30(f);
    window.__SEMDESENHO = true; quadro30(f + 1); const b = foto(); quadro30(f); const a = foto(); window.__SEMDESENHO = sd;
    a.m.forEach((A, o) => { const B = b.m.get(o); if (!B || A.p.distanceTo(B.p) > .6 && !o.isLight) return; // matriz pronta (vento do jogo: cisalhamento) mistura elemento a elemento; decompor e recompor perdia a inclinação e as plantas pulavam no meio quadro (EP68, 26/12)
      if (A.M) { if (!B.M) return; A.M.elements.forEach((e, i) => { o.matrix.elements[i] = (e + B.M.elements[i]) / 2; }); o.matrixWorldNeedsUpdate = true; } else { if (B.M) return; o.position.copy(A.p).lerp(B.p, .5); o.quaternion.copy(A.q).slerp(B.q, .5); o.scale.copy(A.s).lerp(B.s, .5); } });
    ['left', 'right', 'top', 'bottom', 'zoom'].forEach((k, i) => { cam[k] = (a.c[i] + b.c[i]) / 2; }); cam.position.copy(a.p).lerp(b.p, .5); cam.quaternion.copy(a.q).slerp(b.q, .5); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); scene.updateMatrixWorld(true);
    desenhaSo();
    // devolve o quadro f como estava: a mistura deixava x e z do giro em π, e quem só mexe em rotation.y piscava no quadro seguinte (porta do EP62, 23/12)
    a.m.forEach((A, o) => { if (A.M) { o.matrix.copy(A.M); o.matrixWorldNeedsUpdate = true; } else { o.position.copy(A.p); o.rotation.copy(A.r); o.scale.copy(A.s); } });
    scene.updateMatrixWorld(true); }
  function render(t) { const x = t * 30; if (window.EP && window.EP.fps === 60 && Math.abs(x - Math.floor(x) - .5) < .02) return meio(Math.floor(x)); return quadro30(null, t); }
  function quadro30(f0, t) {
    const f = f0 != null ? f0 : window.__SUBQ ? Math.round(t * 120) / 4 : Math.round(t * 30);   // __SUBQ (curta Perdido, 13/12): quarto de quadro = 60 e 24 fps de verdade
    let k = 0; CUTS.forEach((c, i) => { if (f >= c) k = i; });
    const fv = f < (window.__INTRO || 0) ? f : window.__relogio(k, f - CUTS[k]); frame(fv); st.f = fv; st.shake = 0; st.k = k;
    st.s0 = fv - (f - CUTS[k]); const len = (k + 1 < CUTS.length ? CUTS[k + 1] : END) - CUTS[k];
    const INTRO = window.__INTRO || 0;
    if (window.EP.abertura && window.EP.abertura.semSusto) ['scarefx', 'introflash'].forEach(i => { const e = document.getElementById(i); if (e) e.style.display = 'none'; });   // 14/12: abertura sem susto
    if (f < INTRO && window.EP.abertura) { cv.style.visibility = 'visible'; window.EP.abertura(f, INTRO, ctx); draw(); return; }   // 04/12: abertura do episódio (animacoes.js)
    if (f < INTRO) { // susto de abertura: zumbi avança na câmera
      cv.style.visibility = 'visible'; light('red'); const z = Z[15], p = U.clamp((f - 4) / 8), zx = 24 + p * 1.2;
      ctx.shake(f - 9, .12); cam0(24.6, -1.4, U.lerp(3.6, 2.6, U.easeOut(f / INTRO)), 1.4, { f, shake: st.shake });
      pose(z, { x: zx, z: -2 + p * 1.2, ry: Math.PI / 4, ph: f * .4, amp: .3, bite: U.clamp((f - 6) / 10) }); draw(); return;
    }
    if (window.EP.abertura && window.EP.abertura.fim) window.EP.abertura.fim(f - INTRO);
    const show = !RED[k] && shots[k];
    cv.style.visibility = show ? 'visible' : 'hidden';
    if (show) { if (window.__edicao) cam.clearViewOffset(); window.__edicaoIni?.(); shots[k](f - CUTS[k], fv, len, ctx); window.__edicao?.(f / 30); draw(); window.__edicaoDepois?.(); }
  }
  // sonda para a inspeção automática (pipeline/inspect.mjs): onde o personagem está na tela e se algo o esconde
  const ray = new THREE.Raycaster(), v = new THREE.Vector3(), BAIXO = new THREE.Vector3(0, -1, 0);
  const seen = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const inside = (o, root) => { for (let p = o; p; p = p.parent) if (p === root) return true; return false; };
  let MOV = null;
  function probe(h) {
    if (!h.g.visible || cv.style.visibility === 'hidden') return null; h.g.updateMatrixWorld(true);
    const pts = [h.neck, h.spine, h.hips].map(o => o.getWorldPosition(new THREE.Vector3()));
    let hid = 0; const scr = pts.map(p => { v.copy(p).project(cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; });
    { v.copy(pts[0]).add(new THREE.Vector3(0, .12, 0)).project(cam); scr.push([(v.x + 1) / 2, (1 - v.y) / 2]); }   // scr[3] = meio da cabeça (rosto) — regra 4.3: modal não cobre a cabeça
    pts.forEach(p => { const d = p.clone().sub(cam.position).normalize(); ray.set(cam.position, d); ray.camera = cam; ray.far = cam.position.distanceTo(p) - .05;
      const hit = ray.intersectObjects(scene.children, true).find(x => x.object.isMesh && seen(x.object) && !inside(x.object, h.g) && !x.object.userData.tile && !x.object.isInstancedMesh && !x.object.material.transparent && x.object.geometry.type !== 'PlaneGeometry');
      if (hit) hid++; });
    let feet = null; if (h.pz && h.pz.bones.Bip01_L_Toe0) feet = Math.min(...['Bip01_L_Toe0', 'Bip01_R_Toe0', 'Bip01_L_Foot', 'Bip01_R_Foot'].map(n => h.pz.bones[n].getWorldPosition(new THREE.Vector3()).y)) - h.g.position.y;
    // regra 4.7: contato com a superfície (pontos do jogo: sola, calcanhar, joelho, nádega). piso = quanto o ponto mais baixo fica acima (+) ou abaixo (−) do apoio.
    let piso = null, assento = null; const ud = h.userData || {}; if (PZ && h.pz && h.pz.bones.Bip01_L_Toe0 && typeof ud.apoio === 'number') { piso = PZ.contatoMin(h) - ud.apoio;
      if (typeof ud.assento === 'number') assento = PZ.nadega(h) - ud.assento; }
    // regra 4.6: personagem ATRAVESSANDO móvel (cadeira, poltrona, mesa, bancada…): quadril, peito ou pés dentro da caixa de um móvel do cenário
    // (sentado vale: o quadril fica ACIMA do assento). Caixas dos sprites do jogo (obj/assento) — chão, paredes e placas não entram.
    if (!MOV) { MOV = []; scene.traverse(o => { if (o.isMesh && o.userData.tile && o.geometry.type === 'BoxGeometry' && !/^(floors|blends|walls|fencing|fixtures_windows|f_bushes|e_|vegetation|lighting|carpentry_01_(8|9|1[0-5]))/.test(o.userData.tile)) MOV.push(o); }); }
    const corpo = [pts[1], pts[2]]; if (h.pz && h.pz.bones.Bip01_L_Toe0) ['Bip01_L_Toe0', 'Bip01_R_Toe0', 'Bip01_L_Calf', 'Bip01_R_Calf'].forEach(n => corpo.push(h.pz.bones[n].getWorldPosition(new THREE.Vector3())));
    const bb = new THREE.Box3(), atravessa = [];
    MOV.forEach(o => { if (!seen(o)) return; o.updateMatrixWorld(); bb.setFromObject(o); bb.min.x += .1; bb.min.z += .1; bb.max.x -= .1; bb.max.z -= .1; bb.max.y -= .04;
      if (corpo.some(p => bb.containsPoint(p))) atravessa.push(o.userData.tile); });
    // portões (20/12): caixa do CORPO INTEIRO na tela (topo da cabeça, mãos, pés), para corte na borda, cabeça no título e tamanho
    let box = null; if (h.pz && h.pz.bones.Bip01_Head) { const B = h.pz.bones, q = [];
      const cab = B.Bip01_Head.getWorldPosition(new THREE.Vector3()); q.push(cab.clone().add(new THREE.Vector3(0, .16, 0)));
      ['Bip01_L_Toe0', 'Bip01_R_Toe0', 'Bip01_L_Foot', 'Bip01_R_Foot', 'Bip01_L_Hand', 'Bip01_R_Hand'].forEach(n => B[n] && q.push(B[n].getWorldPosition(new THREE.Vector3())));
      box = caixaTela(q); }
    return { scr, hid, feet, y: h.g.position.y, piso, assento, atravessa: [...new Set(atravessa)], box };
  }
  // qualidade-de-take 2 (15/12): OBJETO apoiado na superfície. Toda malha de item do jogo (PZ.itemModel / PZ.propMesh: userData.item) solta no
  // cenário tem a base (min.y da caixa) no piso ou no topo do móvel que está embaixo dela. Fora da conta: item preso a osso (mão, costas, cinto),
  // item dentro de personagem/zumbi e o que a cena marcar com userData.semApoio = true (pendurado, arremessado, caindo de propósito).
  // Também fora: item apoiado no desenho de um móvel-sprite (solto com o.sobre/o.frente: userData.sobreSprite), conferido de lado, como o sprite.
  // Superfícies: piso (0 e a altura do grupo da cena) e o topo de cada móvel do jogo (userData.tile + userData.h) cuja pegada contém o centro do objeto.
  // d = base − superfície mais próxima (m). A inspeção só avisa objeto PARADO (mesma posição em 2 sondagens).
  function objetos() {
    if (cv.style.visibility === 'hidden') return [];
    const preso = o => { for (let p = o.parent; p; p = p.parent) { if (p.isBone || p.userData.semApoio || p.userData.sobreSprite) return true; if (p === S.g || Z.some(z => z.g === p)) return true; } return false; };
    const itens = [], moveis = [], pisos = []; scene.updateMatrixWorld(true);
    scene.traverse(o => { if (o.isInstancedMesh && o.renderOrder === -1 && seen(o)) pisos.push(o); });   // ladrilhos de C.chao
    scene.traverse(o => { if (o.userData.item && seen(o) && !o.userData.semApoio && !o.userData.sobreItem && !preso(o)) { let dentro = false; for (let p = o.parent; p; p = p.parent) if (p.userData.item) dentro = true; if (!dentro) itens.push(o); }
      else if (o.userData.tile && typeof o.userData.h === 'number' && seen(o) && !/^(floors|blends|walls|fencing|f_bushes|e_(?!stumps)|vegetation|lighting)/.test(o.userData.tile)) moveis.push(o); });
    const bb = new THREE.Box3(), bm = new THREE.Box3(), c = new THREE.Vector3(), w = new THREE.Vector3(), out = [];
    cam.updateMatrixWorld(); const quadro = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));   // só o que aparece no quadro (18/12)
    const tops = moveis.map(m => { bm.setFromObject(m); return { n: m.userData.tile, x0: bm.min.x + .03, x1: bm.max.x - .03, z0: bm.min.z + .03, z1: bm.max.z - .03, y: m.getWorldPosition(w).y + m.userData.h }; });
    itens.forEach(o => { bb.setFromObject(o); if (bb.isEmpty() || !quadro.intersectsBox(bb)) return; bb.getCenter(c); let raiz = o; while (raiz.parent && raiz.parent !== scene) raiz = raiz.parent;
      // EP58 (18/12): o chão de verdade (C.chao: piso a 1–2 cm, tapete a 3 cm) também é superfície, não só o y = 0
      ray.set(v.set(c.x, bb.min.y + .25, c.z), BAIXO); ray.far = .6; const ch = ray.intersectObjects(pisos, false); ray.far = Infinity;
      const sup = [{ n: 'piso', y: 0 }, { n: 'piso', y: raiz.getWorldPosition(w).y }, ...(ch.length ? [{ n: 'piso', y: ch[0].point.y }] : []), ...tops.filter(t => c.x > t.x0 && c.x < t.x1 && c.z > t.z0 && c.z < t.z1)];
      const perto = sup.reduce((a, s) => Math.abs(bb.min.y - s.y) < Math.abs(bb.min.y - a.y) ? s : a);
      const corta = sup.find(s => bb.min.y < s.y - .02 && bb.max.y > s.y + .02);   // a superfície passa pelo meio do objeto
      const sobMovel = sup.some(s => s.n !== 'piso' && s.y > bb.max.y);            // embaixo/dentro de um móvel (prateleira): "flutuando" não vale
      out.push({ n: o.userData.item, pos: [c.x, bb.min.y, c.z].map(q => +q.toFixed(2)), d: +(bb.min.y - (corta || perto).y).toFixed(3), em: (corta || perto).n, corta: !!corta, sobMovel }); });
    return out;
  }
  // portões (20/12): pontos 3D -> caixa na tela [x0, y0, x1, y1] (0..1); ponto atrás da câmera vira null
  function caixaTela(q) { let x0 = 9, y0 = 9, x1 = -9, y1 = -9; for (const p of q) { v.copy(p).project(cam); if (v.z > 1) continue; const x = (v.x + 1) / 2, y = (1 - v.y) / 2;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return x1 < x0 ? null : [x0, y0, x1, y1]; }
  // portões (20/12): bichos no quadro (userData.anim): caixa na tela e quanto dela fica DENTRO do quadro (corte na borda)
  // caixa pelos OSSOS do bicho (pose do quadro) + 8% de carne: a caixa da malha é a da pose de origem e saía inflada (falso aviso no EP59)
  function bichos() { const out = [], bb = new THREE.Box3(), w3 = new THREE.Vector3(), w4 = new THREE.Vector3(); scene.traverse(o => { if (!o.userData.anim || !seen(o)) return; const an = o.userData.anim;
      if (an.order && an.order.length) { o.updateMatrixWorld(true); bb.makeEmpty(); an.order.forEach(b => bb.expandByPoint(b.getWorldPosition(w3))); const sz = bb.getSize(w4); bb.expandByScalar(Math.max(sz.x, sz.y, sz.z) * .08); }
      else bb.setFromObject(o); if (bb.isEmpty()) return;
      const q = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) q.push(new THREE.Vector3(x, y, z));
      const b = caixaTela(q); if (!b) return; const area = (b[2] - b[0]) * (b[3] - b[1]); if (area <= 0) return;
      const ix = Math.max(0, Math.min(b[2], 1) - Math.max(b[0], 0)), iy = Math.max(0, Math.min(b[3], 1) - Math.max(b[1], 0));
      bb.getCenter(w3); const d = S.g.visible ? Math.hypot(w3.x - S.g.position.x, w3.z - S.g.position.z) : 99;   // perto do personagem = alvo da ação
      out.push({ n: o.userData.anim.key || 'bicho', box: b.map(x => +x.toFixed(3)), dentro: +(ix * iy / area).toFixed(2), d: +d.toFixed(1) }); }); return out; }
  // portões (20/12, R11/R23 que voltaram 3 vezes no EP59): grade de raios da câmera. vazio = raio que não acerta nada (preto além do mapa);
  // liso = raio que cai no chão sem NADA (planta, pedra, móvel, item, bicho, personagem) a menos de 1,2 m. Retorna as frações (0..1).
  function quadro() { if (cv.style.visibility === 'hidden') return null; scene.updateMatrixWorld(true); cam.updateMatrixWorld();
    const CH = /^(floors|blends)/, cel = new Map(), K = (x, z) => Math.floor(x / 1.2) + ',' + Math.floor(z / 1.2), w = new THREE.Vector3();
    scene.traverse(o => { if (!seen(o)) return; const t = o.userData.tile; if ((t && !CH.test(t) && !o.isInstancedMesh) || /^(vegetacao|objeto|movel|veiculo|animal)\./.test(o.userData.itemMapa || '') || o.userData.item || o.userData.anim || o === S.g) { o.getWorldPosition(w); cel.set(K(w.x, w.z), 1); } });
    const perto = p => { for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) if (cel.has(K(p.x + dx * 1.2, p.z + dz * 1.2))) return true; return false; };
    let n = 0, vaz = 0, chao = 0, liso = 0; const NX = 9, NY = 14;
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const sx = (i + .5) / NX, sy = .22 + (j + .5) / NY * .62;   // faixa do 3D (abaixo do título, acima da descrição)
      ray.setFromCamera(new THREE.Vector2(sx * 2 - 1, 1 - sy * 2), cam); ray.far = Infinity; n++;
      const hit = ray.intersectObjects(scene.children, true).find(x => seen(x.object) && (x.object.isMesh || x.object.isSprite) && !(x.object.material && x.object.material.visible === false));
      if (!hit) { vaz++; continue; } const ob = hit.object, t = ob.userData.tile || '';
      if (ob.isInstancedMesh || CH.test(t) || ob.geometry && ob.geometry.type === 'PlaneGeometry' && !t) { chao++; if (!perto(hit.point)) liso++; } }
    return { vazio: +(vaz / n).toFixed(2), chao: +(chao / n).toFixed(2), liso: +(liso / n).toFixed(2) }; }
  window.__quadro = () => { try { return { ...quadro(), bichos: bichos() }; } catch (e) { console.warn('sonda do quadro:', e); return null; } };
  window.__probe = () => { let O = []; try { O = objetos(); } catch (e) { console.warn("sonda de objetos:", e); } let B = []; try { B = bichos(); } catch (e) { } return { S: probe(S), Z: Z.filter(z => z.g.visible).length, O, B }; };   // erro na sonda de objetos nunca derruba a inspeção
  const orig = window.__seek; window.__seek = t => { orig(t); render(t); }; Promise.all(window.__TILES || []).then(() => { render(0); window.__resolveWorld(); });   // espera os sprites do jogo (tiles.js)
}
