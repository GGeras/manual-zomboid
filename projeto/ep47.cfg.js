// EP 47 — Corte Ruim (B42.22) — RASCUNHO v1 (14/12/2026). Lugar: fazenda() (nicho "Abate e esquartejar").
// Montado só das fontes atuais (roteiros/ep47-corte-ruim.md, info-validada/abate.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ABATE</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 6.16, 15.37, 23.64, 33.54, 42.2, 52.21, 64.45, 79.52, 89.05], END: 100.19,
  scenes: Array.from({ length: 10 }, (_, k) => ({ at: k, lab: k > 0 && k < 9 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'ABATE 0', b: 'CORTE RUIM' },
    { i: 1, a: 'CADA CARNE', b: '3 CORTES', col: 'bone' },
    { i: 2, a: 'O CORTE', b: 'MUDA A FOME', col: 'bone', size: 110 },
    { i: 3, a: 'QUEM DECIDE', b: 'NÍVEL DE ABATE', col: 'green', size: 100 },
    { i: 4, a: 'SEM NÍVEL', b: 'NÃO ADIANTA' },
    { i: 5, a: 'MAIS NÍVEL', b: 'MAIS CARNE', col: 'green' },
    { i: 6, a: 'COMO SOBE?', b: 'ESQUARTEJANDO', col: 'bone', size: 100 },
    { i: 7, a: 'O COMEÇO', b: 'É O MAIS LENTO', col: 'yellow', size: 100 },
    { i: 8, a: 'SUBA O NÍVEL', b: 'ANTES', col: 'green' },
    { i: 9, a: 'ESQUARTEJOU', b: 'NO ZERO?', col: 'bone' },
  ],
  extras(H) {
    const { F, M, el } = H, fr = (i, k = 0) => Math.round(F[i] + (F[i + 1] !== undefined ? (F[i + 1] - F[i]) : 200) * k);
    // barras comparadas: [rótulo, fração 0..1, cor, texto à direita]
    const barras = (k, linhas, at, top) => linhas.map(([rot, v, cor, txt], n) => { const id = 'b' + k + '_' + top + '_' + n;
      const box = el('div', null, `<div style="display:flex;justify-content:space-between;font:800 38px/1 Inter,sans-serif;color:var(--bone);margin-bottom:8px;text-shadow:0 3px 10px #000"><span>${rot}</span><span style="color:${cor}">${txt}</span></div>` +
        `<div style="height:34px;border:4px solid #0d0b0b;border-radius:9px;overflow:hidden;background:#0d0b0b"><i id="${id}i" style="display:block;height:100%;width:${Math.round(v * 100)}%;background:${cor};transform-origin:left center"></i></div>`, H.sc(k), `position:absolute;left:160px;top:${top + n * 104}px;width:760px`); box.id = id;
      M.enter('#' + id, { at: at + n * 9, frames: 9, ease: 'snapSettle', from: { y: 30 } }); M.kf('#' + id + 'i', 'scaleX', [[at + n * 9 + 3, 0], [at + n * 9 + 15, 1, 'softLand']]); return id; });
    const V = '#8fe04a', A = '#ffb020', R = '#e0263f';
    // 1: os três cortes, um por palavra
    H.items(1, [['Base.Steak', 'CORTE NOBRE', fr(1, .62)], ['Base.Steak', 'CORTE COMUM', fr(1, .76)], ['Base.Steak', 'CORTE RUIM', fr(1, .9)]], { top: 1380, size: 170, gap: 40 });
    // 2: fome por corte
    barras(2, [['CORTE NOBRE', 1, V, 'FOME ×3'], ['CORTE COMUM', .667, A, 'FOME ×2'], ['CORTE RUIM', .333, R, 'FOME ×1']], fr(2, .22), 1320);
    // 3: Abate 0 = chance zero
    barras(3, [['ABATE', .02, R, 'NÍVEL 0']], fr(3, .2), 1340);
    H.stamp(3, 'CORTE BOM: 0', fr(3, .62), 1490);
    // 4: o que entra na chance
    H.chip(4, 'TAMANHO × CARNE × NÍVEL', F[4] + 14, 'top:1400px');
    H.chip(4, 'NÍVEL 0 = CHANCE 0', fr(4, .6), 'top:1520px;color:#e0263f');
    // 5: quantidade
    H.chip(5, 'A CADA 2 NÍVEIS: +10%', fr(5, .38), 'top:1400px');
    H.stamp(5, 'NÍVEL 10: +50%', fr(5, .8), 1500, true);
    // 6: XP por item
    H.chip(6, 'CADA ITEM TIRADO = XP DE ABATE', fr(6, .55), 'top:1440px;font-size:38px');
    // 7: XP nobre × ruim
    barras(7, [['CORTE NOBRE', 1, V, 'XP ×3'], ['CORTE RUIM', .333, R, 'XP ×1']], fr(7, .12), 1340);
    // 9: chamada
    H.chip(9, 'MANDA PRA QUEM SÓ TIRA CORTE RUIM', fr(9, .5), 'top:1440px;font-size:36px');
  },
};
