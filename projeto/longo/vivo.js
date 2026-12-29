// CENA VIVA (29/12, Klistro aprovou o piloto da abertura): o mesmo padrão em todas as tomadas, sem escrever uma a uma.
// Câmera: cortes pela duração, com ângulo e distância diferentes. Ator: nunca plantado (anda um passo, age, volta). Mundo: vento e zumbi ao longe.

const curva = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const ORIG = new Map();
export const lembra = o => { if (!ORIG.has(o)) ORIG.set(o, { p: o.position.clone(), r: o.rotation.clone(), s: o.scale.clone() }); return ORIG.get(o); };
export const repoe = () => { for (const [o, b] of ORIG) { o.position.copy(b.p); o.rotation.copy(b.r); o.scale.copy(b.s); } };

// planos: [fração final, giro de rumo, soma de altura, fator de distância] a partir do plano da tomada
export function cortes(tm, dur) {
  const [a, b] = tm.c, v = (q, az, el, d) => [q[0] + az, Math.max(5, Math.min(62, q[1] + el)), q[2] * d];
  const aberto = { ate: 1, c: [v(a, -12, 4, 1.12), v(b, 8, 0, .92)] };
  if (dur < 3) return [aberto];
  const perto = { c: [v(a, 52, -12, .72), v(b, 34, -14, .62)] }, outro = { c: [v(a, -58, -4, .95), v(b, -34, -8, .78)] };
  if (dur < 5.5) return [{ ...aberto, ate: .52 }, { ...perto, ate: 1 }];
  return [{ ...aberto, ate: .36 }, { ...perto, ate: .68 }, { ...outro, ate: 1 }];
}

const PASSO = .75, VEL = 1.1;
const ACOES = { loja: ['s_lootmid', 's_lootlow'], mercado: ['s_loothigh', 's_lootmid'], garagem: ['s_lootmid', 's_idlemaking_surface'], vestiario: ['s_loothigh', 's_lootlow'],
  rua: ['s_emotewipebrow', 's_lootlow'], carros: ['s_lootmid', 's_emotewipebrow'], portao: ['s_emotewipebrow', 's_lootlow'], casaDentro: ['s_lootmid', 's_lootlow'], casaSuburbio: ['s_lootmid', 's_emotewipebrow'] };
const PARADO = /^s_(idle$|emoteshrug|thumbsup|emotewipebrow|lootlow|lootmid)/;
// o ator age no ponto, dá um passo para o lado, age de novo e volta (nunca mais de 2 s no mesmo gesto)
function ronda(a, clips) {
  return Object.assign((l, s, e) => {
    const q = a(l, s, e); if (!PARADO.test(q.clip) || q.direto) return q;
    const ida = PASSO / VEL, agir = 1.7, ciclo = 2 * (agir + ida), n = Math.floor(s / ciclo), r = s - n * ciclo;
    const lado = { x: Math.cos(q.ry) * PASSO, z: -Math.sin(q.ry) * PASSO }, rumo = Math.atan2(lado.x, lado.z);
    const em = k => { const p = q.p.clone(); p.x += lado.x * k; p.z += lado.z * k; return p; };
    if (r < agir) return { ...q, clip: n || r > .9 ? clips[0] : q.clip, t: r };
    if (r < agir + ida) return { ...q, p: em(curva((r - agir) / ida)), ry: rumo, clip: 's_walk', t: r - agir };
    if (r < 2 * agir + ida) return { ...q, p: em(1), clip: clips[1], t: r - agir - ida };
    return { ...q, p: em(1 - curva((r - 2 * agir - ida) / ida)), ry: rumo + Math.PI, clip: 's_walk', t: r - 2 * agir - ida };
  }, a);
}

// zumbis ao longe, andando na faixa de trás de cada lugar aberto
const AO_LONGE = { rua: [[3, 18.9, 30, 19.1], [34, 25.4, 8, 25.2]], carros: [[3, 16.2, 27, 16.4], [28, 15.2, 6, 15.6]], portao: [[3, 20, 26, 20.4], [25, 22, 6, 21.6]], casaSuburbio: [[3, 17.4, 24, 17], [23, 18.4, 5, 18]] };

export function anima(TOM, de = 0) {
  TOM.forEach((tm, k) => {
    if (k < de || tm.folha || !tm.c) return;
    if (!tm.planos) tm.auto = true;
    tm.tremor ??= 1.8;
    const fora = AO_LONGE[tm.l]; if (fora) tm.vento ??= 2;
    if (fora && !tm.z && k % 2 === 0) tm.z = fora.map(([x0, z0, x1, z1], i) => [x0 + (k % 7), z0, 'z_walk', { para: [x1, z1], vel: .5 + .1 * i }]);
    if (tm.a && !tm.a.pega && !tm.a.saque && !tm.entra && ACOES[tm.l]) tm.a = ronda(tm.a, ACOES[tm.l]);
  });
}

// o item que a dica cita salta, gira e assenta (tomada com vários itens: um por vez)
export function salta({ tm, s, dur }, PROPS) {
  if (!tm.auto || !Array.isArray(tm.p) || !tm.n) return;
  const itens = tm.p.filter(n => PROPS[n]?.userData.item);
  itens.slice(0, 4).forEach((n, i) => { const o = PROPS[n], d = (s - (i + .35) * dur / Math.min(4, itens.length)) / .7; if (d <= 0 || d >= 1 || !o.visible) return;
    lembra(o); const arco = Math.sin(d * Math.PI); o.position.y += arco * .45; o.rotation.y += curva(d) * Math.PI * 2; });
}
