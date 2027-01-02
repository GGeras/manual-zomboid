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
import { andante, quadroDe, perfil } from './passo.js';
const clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t)), sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const FPS = 30;
const n = c => (PZ.MODELS.clips[c] || {}).n || 2;
const quadro = (g, t) => { const f = (g.quadro || 0) + Math.max(0, t) * FPS * (g.vel || 1); return g.loop ? f % (n(g.clip) - 1) : Math.max(0, Math.min(n(g.clip) - 1, f)); };
// quanto o clipe do jogo anda para a frente até o quadro f (o pz zera esse deslocamento no corpo; aqui ele vira posição)
function raiz(clip, f, escala) {
  const d = PZ.MODELS.clips[clip]?.b?.Bip01; if (!d || !d.t.length) return 0;
  const m = d.t.length / 3, i = Math.min(m - 1, Math.floor(f)), j = Math.min(m - 1, i + 1), k = f - Math.floor(f);
  return (d.t[i * 3 + 1] + (d.t[j * 3 + 1] - d.t[i * 3 + 1]) * k - d.t[1]) * escala;
}
const giro = (a, b, q) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * q;

const FICA = /death|fall|flooron|sitground|vaultover_fail|_in$/;
export function linha(segs, o = {}) {
  const crua = (l, s, escala = 1.9) => {
    let x = 0, z = 0, ry = 0, ant = null;
    for (let i = 0; i < segs.length; i++) {
      const g = segs[i], prox = segs[i + 1], atual = !prox || s < prox.em, t = (atual ? s : prox.em) - g.em;
      if (g.de) { const a = P(l, g.de[0], g.de[1]); x = a.x; z = a.z; }
      let px = x, pz = z, mira = g.ry, anda = null;
      if (g.olha) { const o = P(l, g.olha[0], g.olha[1]); mira = Math.atan2(o.x - x, o.z - z); }
      // agachado ou curvado, primeiro se ergue e só depois anda: erguer andando fazia o pé deslizar (30/12)
      const ergue = ant && g.para && andante(g.clip) && /loot|sit|bent|craft|write|chop|heavy|spooked|aimbat/.test(ant.clip) ? .32 : 0;
      if (g.para) {
        const b = P(l, g.para[0], g.para[1]), dist = Math.hypot(b.x - x, b.z - z), dur = g.dur || dist / (g.anda || 1), q = andante(g.clip) ? perfil(t - ergue, dur) : clamp(t / dur);
        px = x + (b.x - x) * q; pz = z + (b.z - z) * q; anda = andante(g.clip) && { dist, dur, q };
        if (mira === undefined && dist > .05) mira = Math.atan2(b.x - x, b.z - z);
      }
      if (mira === undefined) mira = ry;
      // andando: o quadro segue a distância, e começa com os pés juntos (no quadro 0 o passo está aberto e a entrada arrastava o pé)
      const f = anda ? ((g.quadro ?? (/^s_walk(sneak)?$/.test(g.clip) ? 5 : 0)) + quadroDe(g.clip, anda.dist * anda.q)) % (n(g.clip) - 1) : quadro(g, t);
      if (g.raiz) { const d = raiz(g.clip, f, escala); px += Math.sin(mira) * d; pz += Math.cos(mira) * d; }
      const dur = g.mistura ?? .22, q = i ? sm((t - ergue) / dur) : 1;
      if (atual) {
        const parado = (o.guarda && !g.clip.startsWith('z_')) ? o.guarda : g.clip.startsWith('z_') ? 'z_idle' : 's_idle';
        // antes da hora de sair ele espera de pé (e não em pose de andar, "andando no lugar")
        if (i === 0 && t < 0 && g.para && andante(g.clip)) return { x, z, ry: mira, spec: [parado, (s * FPS) % (n(parado) - 1), true], clip: parado };
        if (ergue && t < ergue) { const w = sm(t / ergue);
          return { x, z, ry: giro(ry, mira, w), spec: [parado, (t * FPS) % (n(parado) - 1), true, null, [ant.clip, ant.fr !== undefined ? ant.fr : quadro(ant, ant.ate), !!ant.loop || ant.fr !== undefined, 1 - w]], clip: parado }; }
        // chegou: assenta na guarda (nada de continuar andando parado)
        if (anda && t - ergue >= anda.dur) { const base = g.clip.startsWith('z_') ? 'z_idle' : o.guarda || 's_idle', w = sm((t - ergue - anda.dur) / .3);
          return { x: px, z: pz, ry: i ? giro(ry, mira, q) : mira, spec: [base, ((t - ergue - anda.dur) * FPS + i * 17) % (n(base) - 1), true, null, w < 1 ? [g.clip, f, true, 1 - w] : null].slice(0, w < 1 ? 5 : 3), clip: base }; }
        const spec = [g.clip, f, anda ? true : !!g.loop];
        // ninguém congela no último quadro (bote curvado, golpe parado): acabou o clipe, volta à guarda respirando; queda e morte ficam
        const fim = !g.loop && !FICA.test(g.clip) && (t * FPS * (g.vel || 1) + (g.quadro || 0)) - (n(g.clip) - 1);
        if (fim > 0) { const base = g.clip.startsWith('z_') ? 'z_idle' : o.guarda || 's_idle', w = sm(fim / FPS / .35);
          return { x: px, z: pz, ry: i ? giro(ry, mira, q) : mira, spec: [base, (fim + i * 17) % (n(base) - 1), true, null, [g.clip, n(g.clip) - 1, false, 1 - w]], clip: base }; }
        if (ergue && q < 1) spec.push(null, [parado, (t * FPS) % (n(parado) - 1), true, 1 - q]);
        else if (ant && q < 1) spec.push(null, [ant.clip, ant.fr !== undefined ? ant.fr : quadro(ant, ant.ate + Math.max(0, t)), !!ant.loop || ant.fr !== undefined, 1 - q]);
        return { x: px, z: pz, ry: i ? giro(ry, mira, q) : mira, spec, clip: g.clip };
      }
      x = px; z = pz; ry = mira; ant = { ...g, ate: t, fr: anda ? f : undefined };
    }
  };
  // segs.desloca(s) = correção de distância do golpe (contato calibrado no boneco, motor.js)
  return (l, s, escala) => { const r = crua(l, s, escala), d = segs.desloca?.(s); if (d) { r.x += d[0]; r.z += d[1]; } return r; };
}

// ator coreografado, no formato de tomada do motor: a: coreo([...], { mao: 'peca' })
// por segmento (v10, 29/12): mao troca o que vai na mão a partir dali (texto, lista ou null) e vigia: [i, j] vira a cabeça para o ponto.
// o.reage = as reações à dica entram por cima (dir.js) · o.saque etc. vão junto para a tomada
// com algo na mão (31/12, Klistro 04:28): a guarda do taco (s_idlebat, s_walkbwdaimbat) passa a arma comprida por dentro da cabeça e
// levanta sacola como se fosse arma. Quem acaba o gesto descansa o braço (s_idle); a guarda pedida na tomada vira a de mira.
const GUARDA = { s_idlebat: 's_idleaimbat', s_walkbwdaimbat: 's_walkbwdnoaim1hand' };
export const coreo = (segs, o = {}) => {
  if (o.mao && !/vara/.test(o.mao)) for (const g of segs) if (GUARDA[g.clip]) g.clip = GUARDA[g.clip];
  const f = linha(segs, { guarda: o.mao && 's_idle' }), giroDe = a => Math.atan2(Math.sin(a), Math.cos(a));
  return Object.assign((l, s) => {
    const r = f(l, s);
    let mao = o.mao, j = -1; for (let i = 0; i < segs.length && s >= segs[i].em; i++) { j = i; if (segs[i].mao !== undefined) mao = segs[i].mao; }
    const cabeca = i => { const v = i >= 0 && segs[i].vigia; if (!v) return 0; const p = P(l, v[0], v[1]); return clamp(giroDe(Math.atan2(p.x - r.x, p.z - r.z) - r.ry), -1.15, 1.15); };
    const q = j < 0 ? 0 : sm((s - segs[j].em) / .4), olhar = j < 0 ? 0 : cabeca(j - 1) * (1 - q) + cabeca(j) * q;
    const clip = r.clip || r.spec[0];
    return { p: new THREE.Vector3(r.x, 0, r.z), ry: r.ry, clip, direto: r.spec, mao, olhar, reage: o.reage, emPe: !/loot|sit|dig|craft|making|journal|chop/.test(clip) };
  }, { segs, ...(o.saque ? { saque: true } : {}) });   // segs: o som do golpe (__golpes) e a medida da distância leem daqui
};

// SANGUE e TRANCO DE CÂMERA no quadro do contato: impactos = [[segundo, i, j, altura]]
export function criaImpactos(scene) {
  const geo = new THREE.SphereGeometry(.011, 5, 4), mat = new THREE.MeshLambertMaterial({ color: '#6e0a0a' });
  const gotas = Array.from({ length: 28 }, () => { const m = new THREE.Mesh(geo, mat); m.visible = false; m.userData.semLuz = true; scene.add(m); return m; });
  // mancha no chão: respingo irregular (um círculo liso parecia um disco solto)
  const tela = document.createElement('canvas'); tela.width = tela.height = 128; { const q = tela.getContext('2d'), r = i => { const v = Math.sin(i * 91.3 + 4.1) * 43758.5453; return v - Math.floor(v); };
    q.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { const a = r(i) * 6.28, d = i < 14 ? r(i + 1) * 20 : 22 + r(i + 2) * 40, t = i < 14 ? 11 + r(i + 3) * 14 : 1.5 + r(i + 4) * 5; q.beginPath(); q.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, t, t * (.6 + r(i + 5) * .4), a, 0, 7); q.fill(); } }
  const manchaG = new THREE.PlaneGeometry(2.4, 2.4), manchaM = new THREE.MeshLambertMaterial({ color: '#4a0808', map: new THREE.CanvasTexture(tela), transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const manchas = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(manchaG, manchaM); m.rotation.x = -Math.PI / 2; m.visible = false; m.userData.semLuz = true; scene.add(m); return m; });
  const R = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  return {
    atualiza(l, lista, s) {
      for (const g of gotas) g.visible = false; for (const m of manchas) m.visible = false;
      let nm = 0;
      (lista || []).forEach(([em, i, j, y = 1.5], k) => {
        const d = s - em; if (d < 0) return; const c = P(l, i, j);
        if (d < .6) gotas.forEach((g, q) => { const a = R(q + k * 31) * 6.28, v = .5 + R(q + 2) * 1.6, px = c.x + Math.cos(a) * v * d, pz = c.z + Math.sin(a) * v * d, py = y + (1 + R(q + 5) * 1.8) * d - 4.9 * d * d;
          g.visible = py > .02; g.position.set(px, py, pz); g.lookAt(px + Math.cos(a) * v, py + (1 + R(q + 5) * 1.8) - 9.8 * d, pz + Math.sin(a) * v); const e = .6 + R(q + 9); g.scale.set(e * .8, e * .8, e * 2.2); });   // gota esticada no rumo do voo
        for (let q = 0; q < 2 && nm < manchas.length; q++, nm++) { const m = manchas[nm], a = R(q + k * 7) * 6.28; m.visible = true; m.position.set(c.x + Math.cos(a) * .25 * q, .012 + nm * .0004, c.z + Math.sin(a) * .25 * q);
          m.scale.setScalar(clamp((d - .25) / .5) * (.16 + .12 * R(q + k)) + .001); }
      });
    },
    tranco(lista, s) { let a = 0; for (const [em] of lista || []) { const d = s - em; if (d >= 0 && d < .4) a += Math.exp(-d * 10) * Math.sin(d * 55) * .07; } return a; },
  };
}
