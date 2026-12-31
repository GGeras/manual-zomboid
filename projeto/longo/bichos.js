// longo/bichos.js (kit) — BICHOS VIVOS (30/12, Klistro: "variedade de animais, posicionamento mais natural, animal reagindo"; "1 animal
// replicado em vários takes não é aceitável"). Cada lugar tem vários grupos do jogo (malha, raça e clipes originais), um por tomada ao ar
// livre, em rodízio. O bicho anda, para e come; se o personagem ou um zumbi chega perto, ele levanta a cabeça, olha e foge para o outro
// lado. Posição do MUNDO (nunca presa à câmera), só em lugar livre e visível. O passo e o apoio no chão são medidos na própria malha.
import { THREE, PZ } from '../engine.js';
import { scene } from './motor.js';
import { linha } from './luta.js';

const R = n => { const v = Math.sin(n * 71.7 + 2.3) * 43758.5453; return v - Math.floor(v); };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
// k = escala do catálogo (1,94 × k); vel/run em m/s; perto = distância em que se assusta
const ESP = {
  veado: { malha: 'A_deer', c: 'deer', k: .65, vel: .6, run: 3.4, perto: 6 }, corca: { malha: 'A_doe', c: 'doe', k: .6, vel: .55, run: 3.2, perto: 6 },
  filhote: { malha: 'A_fawn', c: 'fawn', k: .74, vel: .55, run: 3, perto: 6 },
  guaxinim: { malha: 'A_raccoon', c: 'raccoon', k: .74, vel: .42, run: 1.8, perto: 4 },
  coelho: { malha: 'A_rabbit', c: 'rabbit', k: .74, vel: .35, run: 2.8, perto: 4.5, raca: 'cottontail' }, coelhoB: { malha: 'A_rabbit', c: 'rabbit', k: .74, vel: .35, run: 2.8, perto: 4.5, raca: 'swamp' },
  laparo: { malha: 'A_kitten', c: 'kitten', k: .74, vel: .3, run: 2.4, perto: 4, raca: 'cottontail' },
  rato: { malha: 'A_rat', c: 'rat', k: .74, vel: .5, run: 2, perto: 3 }, camundongo: { malha: 'A_mouse', c: 'mouse', k: .74, vel: .4, run: 1.6, perto: 2.5 },
  galinha: { malha: 'A_hen', c: 'hen', k: 1, vel: .35, run: 1.8, perto: 3 }, leghorn: { malha: 'A_hen', c: 'hen', k: 1, vel: .35, run: 1.8, perto: 3, raca: 'leghorn' },
  galo: { malha: 'A_rooster', c: 'rooster', k: 1, vel: .4, run: 1.9, perto: 3 }, pinto: { malha: 'A_chick', c: 'chick', k: .74, vel: .28, run: 1.2, perto: 3 },
  peru: { malha: 'A_turkey', c: 'turkey', k: .74, vel: .4, run: 1.9, perto: 4 }, peruzinho: { malha: 'A_poult', c: 'poult', k: .74, vel: .3, run: 1.4, perto: 4 },
  porco: { malha: 'A_pig', c: 'pig', k: .5, vel: .4, run: 1.8, perto: 3 }, leitao: { malha: 'A_piglet', c: 'piglet', k: .74, vel: .4, run: 1.8, perto: 3 },
  ovelha: { malha: 'A_sheep', c: 'sheep', k: .82, vel: .4, run: 2.2, perto: 4 }, cordeiro: { malha: 'A_lamb', c: 'lamb', k: .74, vel: .4, run: 2.2, perto: 4 },
  carneiro: { malha: 'A_ram', c: 'ram', k: .74, vel: .4, run: 2.2, perto: 4 },
  vaca: { malha: 'A_cow', c: 'cow', k: .74, vel: .45, run: 2.4, perto: 4, raca: 'holstein' }, bezerro: { malha: 'A_calf', c: 'calf', k: .74, vel: .45, run: 2.4, perto: 4, raca: 'simmental' },
  touro: { malha: 'A_bull', c: 'cow', k: .74, vel: .4, run: 2.2, perto: 3, raca: 'simmental' },
};
// grupos por lugar: mãe e cria juntas, bando pequeno ou um só. A cidade tem bicho do mato e de resto; o quintal, criação.
export const GRUPOS = {
  rua: [['corca', 'filhote'], ['guaxinim'], ['coelho', 'laparo'], ['veado'], ['rato', 'rato'], ['peru', 'peruzinho', 'peruzinho'], ['coelhoB'], ['camundongo', 'rato']],
  carros: [['guaxinim', 'guaxinim'], ['rato', 'camundongo'], ['coelhoB'], ['veado'], ['rato', 'rato', 'rato']],
  portao: [['galo', 'galinha', 'pinto', 'pinto'], ['porco', 'leitao', 'leitao'], ['ovelha', 'cordeiro'], ['vaca', 'bezerro'], ['leghorn', 'galinha'], ['carneiro', 'ovelha'], ['peru', 'peru']],
  casaSuburbio: [['coelho'], ['leghorn', 'pinto', 'pinto'], ['guaxinim'], ['corca'], ['rato']],
};

export function criaBichos(L) {
  const moldes = new Map(), planos = new Map(), paredes = new Map(), medidas = new Map(), usados = new Map(), RC = new THREE.Raycaster(), olheiro = new THREE.PerspectiveCamera(40, 16 / 9, .05, 500);
  const livre = (m, x, z, r = .3) => m.livre(x - m.O.x, z - m.O.z, r) && (!m.longe || m.longe(x - m.O.x, z - m.O.z, r)) && !(m.raiz.userData.pegadas || []).some(p => Math.hypot(x - m.O.x - p.x, z - m.O.z - p.z) < p.r + .25);
  const tapa = m => { let v = paredes.get(m); if (!v) { m.raiz.updateMatrixWorld(true); v = [...m.solidos.children]; m.raiz.traverse(o => { if (/^(veiculo|sucata)/.test(o.userData.uid || '')) v.push(o); }); paredes.set(m, v); } return v; };
  const quat = [], altos = new Map(), cx = new THREE.Box3();
  const altura = nome => { let h = altos.get(nome); if (h === undefined) { const o = corpo(nome, 0), e = ESP[nome]; PZ.animalClip(o, clipe(e, '_idle'), 0, true); o.updateMatrixWorld(true);
    cx.makeEmpty(); o.userData.anim.order.forEach(b => cx.expandByPoint(b.getWorldPosition(new THREE.Vector3()))); const t = cx.getSize(new THREE.Vector3()); altos.set(nome, h = t.y * 1.2); meios.set(nome, Math.max(t.x, t.z) * .5 + .15); } return h; };
  const meios = new Map(), meio = nome => (altura(nome), meios.get(nome));   // meio corpo: do centro ao focinho
  function corpo(nome, i) {
    const e = ESP[nome], chave = nome + '#' + i; let o = moldes.get(chave);
    if (!o) { o = PZ.animalPZ(e.malha, 1.94 * e.k, e.raca || null); o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); scene.add(o); o.visible = false; moldes.set(chave, o); }
    return o;
  }
  const clipe = (e, nome) => { for (const n of [nome, nome === '_eat' ? '_idle2' : '_idle', '_idle', '_walk']) if (PZ.MODELS.clips[e.c + n]) return e.c + n; return null; };
  // passo (m por quadro) = quanto o pé apoiado vai para trás; apoio = altura do pé mais baixo. Medidos na malha, sem número chutado.
  function mede(o, nome, c) {
    const chave = nome + c; let r = medidas.get(chave); if (r) return r;
    const pes = o.userData.anim.order.filter(b => /(Toe0|Finger0)$/.test(b.name)), pos = [], n = PZ.clipLen(c);
    const guarda = [o.position.clone(), o.rotation.y]; o.position.set(0, 0, 0); o.rotation.y = 0;
    for (let f = 0; f < n - 1; f++) { PZ.animalClip(o, c, f, true); o.updateMatrixWorld(true); pos.push(pes.map(b => b.getWorldPosition(new THREE.Vector3()))); }
    o.position.copy(guarda[0]); o.rotation.y = guarda[1];
    let soma = 0, q = 0, chao = Infinity;
    pes.forEach((_, p) => { const ys = pos.map(x => x[p].y), lo = Math.min(...ys), hi = Math.max(...ys); chao = Math.min(chao, lo);
      for (let f = 1; f < pos.length; f++) { const d = pos[f - 1][p].z - pos[f][p].z; if (d > 0 && pos[f][p].y < lo + (hi - lo) * .2 && pos[f - 1][p].y < lo + (hi - lo) * .2) { soma += d; q++; } } });
    r = { passo: q ? soma / q : .03, apoio: Number.isFinite(chao) ? .012 - chao : .02 }; medidas.set(chave, r); return r;
  }
  function visto(m, r, x, z) {
    const { olho, W, H } = r, p = new THREE.Vector3(x, .3, z), v = p.clone().sub(olho), d = v.length(); p.project(olheiro);
    const px = (p.x + 1) / 2, py = (1 - p.y) / 2; if (p.z > 1 || d > 19 || px < (r.lado > 1 ? .3 : .05) || px > .95 || py < .18 || py > .92) return false;
    RC.set(olho, v.divideScalar(d)); RC.far = d - .4; return !RC.intersectObjects(tapa(m), true).length;
  }
  // onde e quando: lugar livre à vista, ao fundo do assunto; o susto é quando alguém chega a menos de `perto`
  function plano({ tm, l, k, r, dur }) {
    const m = L[l], g = GRUPOS[l], { olho, alvo, fov, W, H } = r, n = Math.hypot(alvo.x - olho.x, alvo.z - olho.z) || 1, fx = (alvo.x - olho.x) / n, fz = (alvo.z - olho.z) / n, dx = -fz, dz = fx;
    olheiro.fov = fov; olheiro.aspect = W / H; olheiro.position.copy(olho); olheiro.lookAt(alvo); if (r.lado > 1) olheiro.setViewOffset(W, H, -r.lado, 0, W, H); else olheiro.clearViewOffset(); olheiro.updateProjectionMatrix(); olheiro.updateMatrixWorld(true);
    // gente e zumbi ao longo da tomada
    const perigos = [], zs = (tm.z || []).map(e => e.linha ? (e.f ??= linha(e.linha)) : e);
    for (let s = 0; s <= dur; s += .2) { const a = tm.a?.(l, s)?.p; if (a) perigos.push([s, a.x, a.z]);
      for (const z of zs) if (typeof z === 'function') { const q = z(l, s); perigos.push([s, q.x, q.z]); } }
    perigos.sort((a, b) => a[0] - b[0]);
    // começa calmo: de preferência longe de gente no início da tomada (pasta, depois percebe, depois foge)
    const lado = k % 2 ? 1 : -1, calmo0 = (x, z) => perigos.every(([s, px, pz]) => s > 1.4 || Math.hypot(px - x, pz - z) > 4.5);
    let base = null;
    busca: for (const exige of [true, false]) for (const longe of [3.4, 4.6, 2.4, 6, 1.6, 8, .8]) for (const q of [lado, -lado]) for (const fora of [2.2, 1.3, 3.2, .6, 4.4, 0]) {
      const x = alvo.x + fx * longe + dx * q * fora, z = alvo.z + fz * longe + dz * q * fora;
      if ((!exige || calmo0(x, z)) && livre(m, x, z, .95) && visto(m, r, x, z)) { base = { x, z, vx: -dx * q, vz: -dz * q }; break busca; }
    }
    if (!base) return [];
    // o próximo grupo do lugar que dá para ver deste plano (rato a 18 m some): tamanho mínimo na tela, sem repetir o anterior
    const d0 = Math.hypot(olho.x - base.x, olho.z - base.z, olho.y), fracao = n2 => altura(n2) / (2 * d0 * Math.tan(fov * Math.PI / 360));
    const feitos = usados.get(l) || []; let gi = feitos.length;
    for (let t = 0; t < g.length; t++) { const c = g[(feitos.length + t) % g.length]; if (fracao(c[0]) >= .028 && c !== g[feitos.at(-1)]) { gi = (feitos.length + t) % g.length; break; } }
    usados.set(l, [...feitos, gi % g.length]); const nomes = g[gi % g.length];
    return nomes.map((nome, i) => {
      const e = ESP[nome], a = i * 2.4 + R(k) * 6.28, raio = i ? .55 + .25 * R(k + i) : 0;
      const mc = meio(nome);
      let x = base.x + Math.cos(a) * raio, z = base.z + Math.sin(a) * raio; if (i && !livre(m, x, z, mc)) { x = base.x - base.vx * .55 * i; z = base.z - base.vz * .55 * i; }
      if (!livre(m, x, z, mc)) return null;
      const giro = (R(k * 3 + i) - .5) * .9, c = Math.cos(giro), sn = Math.sin(giro), vx = base.vx * c - base.vz * sn, vz = base.vx * sn + base.vz * c;
      const reto = ate => { for (let d = .25; d < ate + .2; d += .25) if (!livre(m, x + vx * Math.min(d, ate), z + vz * Math.min(d, ate), mc)) return false; return true; };   // o caminho todo, não só o fim
      let anda = .8 + R(k + i * 7) * 1.8; while (anda > 0 && !reto(e.vel * anda)) anda -= .3; anda = Math.max(0, anda);
      let nota = null, susto = null, de = null;   // percebe a 1,7 × a distância de fuga; foge quando chega perto
      for (const [s, px, pz] of perigos) { const d = Math.min(s, anda, nota ?? Infinity) * e.vel, dist = Math.hypot(px - x - vx * d, pz - z - vz * d);
        if (nota === null && dist < e.perto * 1.7) { nota = s + .2 + i * .18; de = [px, pz]; }
        if (dist < e.perto) { susto = Math.max(s + .2 + i * .18, nota + .7); de = [px, pz]; break; } }
      const ate0 = Math.min(nota ?? anda, anda) * e.vel, px0 = x + vx * ate0, pz0 = z + vz * ate0;
      let fuga = null;
      if (susto !== null) { const u = Math.atan2(px0 - de[0], pz0 - de[1]);
        for (const g2 of [0, .6, -.6, 1.2, -1.2, 1.9, -1.9]) { const hx = Math.sin(u + g2), hz = Math.cos(u + g2); let ate = 0; while (ate < 6 && livre(m, px0 + hx * (ate + .4), pz0 + hz * (ate + .4), mc)) ate += .4; if (ate >= 1.2) { fuga = { vx: hx, vz: hz, ate }; break; } } }
      return { nome, e, i, x, z, vx, vz, anda, nota, susto: fuga ? susto : null, de, fuga };
    }).filter(Boolean);
  }
  const mistura = (o, antes, q, agora) => { antes(); o.userData.anim.order.forEach((b, i) => (quat[i] ??= new THREE.Quaternion()).copy(b.quaternion)); agora(); if (q < 1) o.userData.anim.order.forEach((b, i) => b.quaternion.slerp(quat[i], 1 - sm(q))); };
  function posa(o, b, s, k) {
    const e = b.e, walk = clipe(e, '_walk'), m = mede(o, b.nome, walk), rumo = Math.atan2(b.vx, b.vz), anda = c => f => PZ.animalClip(o, c, f, true);
    const come = clipe(e, '_eat'), andou = e.vel * Math.min(s, b.anda), x = b.x + b.vx * andou, z = b.z + b.vz * andou;
    const calmo = t => { if (t < b.anda) anda(walk)(e.vel * t / m.passo); else anda(come)((t - b.anda) * 24 + R(k + b.i) * 90); };
    let px = x, pz = z, ry = rumo;
    if (b.nota === null || s < b.nota) {
      if (s < b.anda) calmo(s); else mistura(o, () => anda(walk)(e.vel * b.anda / m.passo), (s - b.anda) / .4, () => calmo(s));
    } else {
      // percebeu: para, vira para o perigo e levanta a cabeça; se chegar perto, corre para o outro lado
      const viu = clipe(e, '_alert') || clipe(e, '_idle'), ate0 = e.vel * Math.min(b.nota, b.anda);
      px = b.x + b.vx * ate0; pz = b.z + b.vz * ate0;
      const paraEle = Math.atan2(b.de[0] - px, b.de[1] - pz), gira = (a, c, q) => a + Math.atan2(Math.sin(c - a), Math.cos(c - a)) * sm(q);
      if (b.susto === null || s < b.susto) { const t = s - b.nota; ry = gira(rumo, paraEle, t / .5); mistura(o, () => calmo(b.nota), t / .3, () => anda(viu)(t * 24)); }
      else {
        const t = s - b.susto, f = b.fuga, corre = clipe(e, PZ.MODELS.clips[e.c + '_run'] ? '_run' : '_runfast'), mr = mede(o, b.nome + 'r', corre), d = Math.min(f.ate, e.run * t);
        const fugaRy = Math.atan2(f.vx, f.vz), antes = () => anda(viu)((b.susto - b.nota) * 24);
        px += f.vx * d; pz += f.vz * d; ry = gira(paraEle, fugaRy, t / .25);
        if (d < f.ate) mistura(o, antes, t / .2, () => anda(corre)(d / mr.passo));
        else mistura(o, () => anda(corre)(f.ate / mr.passo), (t - f.ate / e.run) / .3, () => anda(clipe(e, '_idle'))(s * 24));
      }
    }
    o.visible = true; o.position.set(px, m.apoio, pz); o.rotation.y = ry; o.updateMatrixWorld(true);
  }
  window.__bichos = () => [...planos].map(([k, p]) => [k, p.map(b => [b.nome, +b.x.toFixed(1), +b.z.toFixed(1), +b.anda.toFixed(1), b.nota === null ? null : +b.nota.toFixed(1), b.susto === null ? null : +b.susto.toFixed(1)])]);
  return {
    esconde() { for (const o of moldes.values()) o.visible = false; },
    mostra({ tm, l, k, vista, s, dur }) {
      if (!GRUPOS[l]) return;
      let p = planos.get(k); if (p === undefined) { const r = vista(); planos.set(k, p = r ? plano({ tm, l, k, r, dur }) : []); }
      for (const b of p) { const o = corpo(b.nome, b.i); posa(o, b, s, k); }
    },
  };
}
