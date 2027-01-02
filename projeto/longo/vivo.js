// CENA VIVA (29/12, Klistro aprovou o piloto da abertura): o mesmo padrão em todas as tomadas, sem escrever uma a uma.
// Câmera: cortes pela duração, com ângulo e distância diferentes. Ator: nunca plantado (anda um passo, age, volta). Mundo: vento e zumbi ao longe.

const curva = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const ORIG = new Map();
export const lembra = o => { if (!ORIG.has(o)) ORIG.set(o, { p: o.position.clone(), r: o.rotation.clone(), s: o.scale.clone() }); return ORIG.get(o); };
export const repoe = () => { for (const [o, b] of ORIG) { o.position.copy(b.p); o.rotation.copy(b.r); o.scale.copy(b.s); o.userData.voando = false; } };

// CÂMERA DE CINEMA (29/12, Klistro: "meio tontura"; "takes mais longe, duração melhor, o cenário nos ângulos"): o primeiro plano é sempre
// aberto, um movimento só por plano (avanço lento, sem girar em volta), corte só quando a tomada é longa e sempre do mesmo lado da ação.
// planos: { ate: fração, tipo?, c: [[az, altura, distância] de, para] } a partir do plano da tomada. novo = primeira tomada no lugar; k varia.
// (29/12, Klistro: "gostei das câmeras do começo e do fim") com ele em cena os cortes passam pelos planos de cinema do diretor:
// grua que desce ao chegar num lugar, herói baixo, rosto na reação, detalhe nas mãos, de cima; sem ele, aberto, médio e baixo.
export function cortes(tm, dur, { novo = false, k = 0 } = {}) {
  const [a, b] = tm.c, az = (a[0] + b[0]) / 2, el = (a[1] + b[1]) / 2, d = Math.sqrt(a[2] * b[2]);
  const q = (giro, alt, dist) => [az + giro, Math.max(4, Math.min(58, alt)), d * dist];
  // altura do plano aberto: a da tomada, rasante (céu e telhados) ou de cima (o desenho do lugar)
  const alto = d < 2.6 ? el : [el, Math.max(6, el - 11), Math.min(38, el + 11)][k % 3];
  const geral = { c: [q(-2.5, alto, 1.16), q(2.5, alto, 1.02)] }, lado = k % 2 ? 1 : -1;
  const medio = { c: [q(32 * lado, el + 6, 1), q(32 * lado, el + 6, .92)] }, baixo = { c: [q(-24 * lado, el - 9, 1.02), q(-24 * lado, el - 9, 1.1)] };
  const t = tipo => ({ tipo, c: tm.c });
  let lista;
  if (!tm.a) lista = dur < 4.5 ? [geral] : dur < 8.5 ? [geral, medio] : [geral, medio, baixo];
  else {
    const abre = novo && d >= 2.6 ? t('desce') : [geral, t('heroi'), t('topo'), medio][k % 4];
    const meio = [t('heroi'), t('rosto'), t('detalhe'), medio][(k + 1) % 4], fecha = [t('grua'), t('detalhe'), baixo][k % 3];
    lista = dur < 4.2 ? [abre] : dur < 7.5 ? [abre, meio] : [abre, meio, fecha];
  }
  const corta = lista.length === 3 ? [.4, .71, 1] : lista.length === 2 ? [.54, 1] : [1];
  return lista.map((p, i) => ({ ...p, ate: corta[i] }));
}

const ACOES = { loja: ['s_lootmid', 's_lootlow'], mercado: ['s_loothigh', 's_lootmid'], garagem: ['s_lootmid', 's_idlemaking_surface'], vestiario: ['s_loothigh', 's_lootlow'],
  rua: ['s_emotewipebrow', 's_lootlow'], carros: ['s_lootmid', 's_emotewipebrow'], portao: ['s_emotewipebrow', 's_lootlow'], casaDentro: ['s_lootmid', 's_lootlow'], casaSuburbio: ['s_lootmid', 's_emotewipebrow'] };
const PARADO = /^s_(idle$|emoteshrug|thumbsup|emotewipebrow|lootlow|lootmid)/;
// o ator nunca fica mais de 2 s no mesmo gesto: troca e vira o corpo, no mesmo lugar (passo sem destino virava andar parado)
function ronda(a, clips) {
  return Object.assign((l, s, e) => {
    const q = a(l, s, e); if (!PARADO.test(q.clip) || q.direto) return q;
    // quem chegou andando conta o tempo desde a chegada: contando do começo da tomada, o corpo virava de uma vez no passo final
    const agir = 2.1, tp = q.veio != null && q.t != null ? q.t : s, n = Math.floor(tp / agir), r = tp - n * agir;
    if (!n) return q;
    // no mesmo lugar: troca de gesto e vira o corpo um pouco (andar só quando há aonde ir)
    const k = curva(r / .5), antes = [0, .45, -.35][(n - 1) % 3], agora = [0, .45, -.35][n % 3];
    return { ...q, clip: clips[(n - 1) % clips.length], t: r, ry: q.ry + antes + (agora - antes) * k, de: n > 1 ? clips[(n - 2) % clips.length] : q.clip, veio: undefined };
  }, a);
}

// zumbis ao longe, andando na faixa de trás de cada lugar aberto
const AO_LONGE = { rua: [[3, 18.9, 30, 19.1], [34, 25.4, 8, 25.2]], carros: [[3, 16.2, 27, 16.4], [28, 15.2, 6, 15.6]], portao: [[3, 20, 26, 20.4], [25, 22, 6, 21.6]], casaSuburbio: [[3, 26, 24, 26.4], [28, 27, 8, 26.6]] };   // nos fundos: a faixa antiga (z 17) passava por dentro da casa

export function anima(TOM, de = 0) {
  TOM.forEach((tm, k) => {
    if (k < de || tm.folha || !tm.c) return;
    if (!tm.planos) tm.auto = true;
    tm.tremor ??= 1;
    const fora = AO_LONGE[tm.l]; if (fora) tm.vento ??= 2;
    if (fora && !tm.z && k % 2 === 0) {
      // só a faixa do lado de lá: entre a câmera e ele o zumbi de fundo tapava a cena (30/12)
      const lado = Math.cos((tm.c[0]?.[0] ?? 0) * Math.PI / 180) >= 0 ? 1 : -1, al = Array.isArray(tm.al) ? (Array.isArray(tm.al[0]) ? tm.al[0] : tm.al[0] === 'a' ? null : tm.al) : null;
      const zc = al ? al[2] : tm.a?.(tm.l, 0, 1.9)?.p ? tm.a(tm.l, 0, 1.9).p.z % 100 : fora.reduce((t, f) => t + f[1], 0) / fora.length;
      tm.z = fora.filter(f => (f[1] - zc) * lado < -1).map(([x0, z0, x1, z1], i) => [x0 + (k % 7), z0, 'z_walk', { para: [x1, z1], vel: .5 + .1 * i }]);
    }
    if (tm.a && !tm.a.pega && !tm.a.saque && !tm.entra && ACOES[tm.l]) tm.a = ronda(tm.a, ACOES[tm.l]);
  });
}

// o item que a dica cita dá um pulinho e cresce (tomada com vários itens: um por vez); alto ou girando parecia solto do chão
export function salta({ tm, s, dur }, PROPS) {
  if (!tm.auto || !Array.isArray(tm.p) || !tm.n) return;
  const itens = tm.p.filter(n => PROPS[n]?.userData.item);
  itens.slice(0, 4).forEach((n, i) => { const o = PROPS[n], d = (s - (i + .35) * dur / Math.min(4, itens.length)) / .7; if (d <= 0 || d >= 1 || !o.visible) return;
    lembra(o); const arco = Math.sin(d * Math.PI); o.position.y += arco * .09; o.scale.multiplyScalar(1 + .14 * arco); o.userData.voando = true; });
}
