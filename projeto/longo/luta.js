// longo/luta.js (kit) — COREOGRAFIA: cada corpo tem uma linha do tempo de animações do jogo, encadeadas e misturadas, com o deslocamento de cada uma.
// Regra (26/12, Klistro: "lutas horríveis, stop-motion"): ninguém fica repetindo um clipe no lugar; todo golpe tem preparo, contato e REAÇÃO no
// mesmo quadro (tranco, cambaleio, queda), e quem cai continua caído. Tudo é função pura do tempo.
//
// linha([[seg, seg, ...]]) -> (l, s, escala) => { x, z, ry, spec }   (spec = o campo `clip` do pose do engine)
// seg = { em: segundos na tomada, clip, loop?, vel?: velocidade do clipe, mistura?: s, de?: [i,j] (teleporta no início: só no 1º),
//         para?: [i,j] + dur (anda até lá; sem dur: pela velocidade `anda`), anda?: m/s, ry? | olha?: [i,j], raiz?: true (o corpo anda o que o
//         clipe do jogo anda: cambaleio, queda), quadro?: começa neste quadro }
import { THREE, PZ } from '../engine.js';
import { P } from './motor.js';
import { NATURAL } from './realismo.js';
const clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t)), sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const FPS = 30;
const n = c => (PZ.MODELS.clips[c] || {}).n || 2;
const quadro = (g, t) => { const f = (g.quadro || 0) + Math.max(0, t) * FPS * (g.vel || 1); return g.loop ? f % (n(g.clip) - 1) : Math.min(n(g.clip) - 1, f); };
// quanto o clipe do jogo anda para a frente até o quadro f (o pz zera esse deslocamento no corpo; aqui ele vira posição)
function raiz(clip, f, escala) {
  const d = PZ.MODELS.clips[clip]?.b?.Bip01; if (!d || !d.t.length) return 0;
  const m = d.t.length / 3, i = Math.min(m - 1, Math.floor(f)), j = Math.min(m - 1, i + 1), k = f - Math.floor(f);
  return (d.t[i * 3 + 1] + (d.t[j * 3 + 1] - d.t[i * 3 + 1]) * k - d.t[1]) * escala;
}
const giro = (a, b, q) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * q;

const FICA = /death|fall|flooron|sitground|_in$/;
export function linha(segs, o = {}) {
  return (l, s, escala = 1.9) => {
    let x = 0, z = 0, ry = 0, ant = null;
    for (let i = 0; i < segs.length; i++) {
      const g = segs[i], prox = segs[i + 1], atual = !prox || s < prox.em, t = (atual ? s : prox.em) - g.em;
      if (g.de) { const a = P(l, g.de[0], g.de[1]); x = a.x; z = a.z; }
      let px = x, pz = z, mira = g.ry, andou = null;
      if (g.olha) { const o = P(l, g.olha[0], g.olha[1]); mira = Math.atan2(o.x - x, o.z - z); }
      if (g.para) {
        const b = P(l, g.para[0], g.para[1]), dist = Math.hypot(b.x - x, b.z - z), dur = g.dur || dist / (g.anda || 1), q = clamp(t / dur);
        px = x + (b.x - x) * q; pz = z + (b.z - z) * q;
        if (NATURAL[g.clip]) andou = dist * q * FPS / NATURAL[g.clip] % Math.max(1, n(g.clip) - 1);
        if (mira === undefined && dist > .05) mira = Math.atan2(b.x - x, b.z - z);
      }
      if (mira === undefined) mira = ry;
      const f = andou ?? quadro(g, t);
      if (g.raiz) { const d = raiz(g.clip, f, escala); px += Math.sin(mira) * d; pz += Math.cos(mira) * d; }
      const dur = g.mistura ?? .22, q = i ? sm(t / dur) : 1;
      if (atual) {
        const spec = [g.clip, f, !!g.loop];
        // ninguém congela no último quadro (bote curvado, golpe parado): acabou o clipe, volta à guarda respirando; queda e morte ficam
        const fim = !g.loop && !FICA.test(g.clip) && (t * FPS * (g.vel || 1) + (g.quadro || 0)) - (n(g.clip) - 1);
        if (fim > 0) { const base = g.clip.startsWith('z_') ? 'z_idle' : o.guarda || 's_idle', w = sm(fim / FPS / .35);
          return { x: px, z: pz, ry: i ? giro(ry, mira, q) : mira, spec: [base, (fim + i * 17) % (n(base) - 1), true, null, [g.clip, n(g.clip) - 1, false, 1 - w]], clip: base }; }
        if (ant && q < 1) spec.push(null, [ant.clip, ant.andou ?? quadro(ant, ant.ate + Math.max(0, t)), !!ant.loop, 1 - q]);
        return { x: px, z: pz, ry: i ? giro(ry, mira, q) : mira, spec, clip: g.clip };
      }
      x = px; z = pz; ry = mira; ant = { ...g, ate: t, andou };
    }
  };
}

// ator coreografado, no formato de tomada do motor: a: coreo([...], { mao: 'peca' })
export const coreo = (segs, o = {}) => { const f = linha(segs, { guarda: o.mao && 's_idlebat' }); return (l, s) => { const r = f(l, s); return { p: new THREE.Vector3(r.x, 0, r.z), ry: r.ry, clip: r.clip, direto: r.spec, mao: o.mao }; }; };

// SANGUE e TRANCO DE CÂMERA no quadro do contato: impactos = [[segundo, i, j, altura]]
export function criaImpactos(scene) {
  const geo = new THREE.SphereGeometry(.018, 5, 4), mat = new THREE.MeshLambertMaterial({ color: '#7a0d0d' });
  const gotas = Array.from({ length: 28 }, () => { const m = new THREE.Mesh(geo, mat); m.visible = false; m.userData.semLuz = true; scene.add(m); return m; });
  const manchaG = new THREE.CircleGeometry(1, 14), manchaM = new THREE.MeshLambertMaterial({ color: '#4a0808', transparent: true, opacity: .8, depthWrite: false });
  const manchas = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(manchaG, manchaM); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
  const R = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  return {
    atualiza(l, lista, s) {
      for (const g of gotas) g.visible = false; for (const m of manchas) m.visible = false;
      let nm = 0;
      (lista || []).forEach(([em, i, j, y = 1.5], k) => {
        const d = s - em; if (d < 0) return; const c = P(l, i, j);
        if (d < .6) gotas.forEach((g, q) => { const a = R(q + k * 31) * 6.28, v = .5 + R(q + 2) * 1.6, px = c.x + Math.cos(a) * v * d, pz = c.z + Math.sin(a) * v * d, py = y + (1 + R(q + 5) * 1.8) * d - 4.9 * d * d;
          g.visible = py > .02; g.position.set(px, py, pz); g.scale.setScalar(.6 + R(q + 9)); });
        for (let q = 0; q < 2 && nm < manchas.length; q++, nm++) { const m = manchas[nm], a = R(q + k * 7) * 6.28; m.visible = true; m.position.set(c.x + Math.cos(a) * .25 * q, .012 + nm * .0004, c.z + Math.sin(a) * .25 * q);
          m.scale.setScalar(clamp((d - .25) / .5) * (.16 + .12 * R(q + k)) + .001); }
      });
    },
    tranco(lista, s) { let a = 0; for (const [em] of lista || []) { const d = s - em; if (d >= 0 && d < .4) a += Math.exp(-d * 10) * Math.sin(d * 55) * .07; } return a; },
  };
}
