// EP 47 — Corte Ruim (B42.22) — RASCUNHO v3 (14/12/2026). Lugar: fazenda() (nicho "Abate e esquartejar").
// Montado só das fontes atuais (roteiros/ep47-corte-ruim.md, info-validada/abate.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ABATE</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 4.2, 10.37, 16.42, 22.24, 28.07, 34.64, 40.2, 46.19, 52.31], END: 58.21,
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
    const { F, M } = H, fr = (i, k = 0) => Math.round(F[i] + (F[i + 1] !== undefined ? (F[i + 1] - F[i]) : 200) * k);
    // Faixa das modais: y 1285–1545 (abaixo dos pés dele, acima da descrição do app). Padrão único: quadro escuro centralizado, rótulo 34 px.
    const CX = 'left:0;right:0;margin:0 auto;width:max-content;max-width:980px;text-align:center;white-space:nowrap;box-sizing:border-box;';
    const chip = (k, html, at, top, cor) => H.chip(k, html, at, CX + `top:${top}px` + (cor ? `;color:${cor}` : ''));
    // barra comparada: [rótulo, fração 0..1, cor, texto à direita, quadro em que entra]
    const barras = (k, linhas, top) => linhas.map(([rot, v, cor, txt, at], n) => { const w = 640;
      const id = H.chip(k, `<div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:28px"><span>${rot}</span><span style="color:${cor}">${txt}</span></div>` +
        `<div style="height:16px;border-radius:5px;overflow:hidden;background:#0d0b0b"><i style="display:block;height:100%;width:${Math.round(v * 100)}%;background:${cor};transform-origin:left center"></i></div>`, at, CX + `top:${top + n * 86}px;width:${w + 50}px;padding:8px 22px 10px`);
      const i = document.querySelector('#' + id + ' i'); i.id = id + 'i'; M.kf('#' + id + 'i', 'scaleX', [[at + 3, 0], [at + 15, 1, 'softLand']]); return id; });
    const item = (k, nome, tag, at, n, de) => { const sz = 250, gap = 30, x0 = Math.round((1080 - (de * sz + (de - 1) * gap)) / 2);
      const id = H.item(k, nome, tag, at, { left: x0 + n * (sz + gap), top: 1300, size: sz }); const b = document.querySelector('#' + id + ' b'); if (b) b.style.cssText += ';font-size:28px;white-space:nowrap';
      const im = document.querySelector('#' + id + ' img'); im.style.width = im.style.height = '120px'; return id; };
    const selo = (k, txt, at, top, ok) => { const id = H.stamp(k, txt, at, top, ok); document.getElementById(id).style.cssText += ';font-size:52px;white-space:nowrap'; return id; };
    const V = '#8fe04a', A = '#ffb020', R = '#e0263f';
    // 0: Abate zero
    barras(0, [['ABATE', .02, R, 'NÍVEL 0', fr(0, .4)]], 1380);
    // 1: os três cortes, um por palavra
    item(1, 'Base.Steak', 'CORTE NOBRE', fr(1, .5), 0, 3); item(1, 'Base.Steak', 'CORTE COMUM', fr(1, .68), 1, 3); item(1, 'Base.Steak', 'CORTE RUIM', fr(1, .86), 2, 3);
    // 2: fome por corte
    barras(2, [['CORTE NOBRE', 1, V, 'FOME ×3', fr(2, .3)], ['CORTE COMUM', .667, A, 'FOME ×2', fr(2, .66)], ['CORTE RUIM', .333, R, 'FOME ×1', fr(2, .82)]], 1285);
    // 3: Abate 0 = chance zero
    barras(3, [['ABATE', .02, R, 'NÍVEL 0', fr(3, .25)]], 1300);
    selo(3, 'CORTE BOM: 0', fr(3, .68), 1420);
    // 4: o que entra na chance
    chip(4, 'TAMANHO × CARNE × NÍVEL', fr(4, .2), 1330);
    chip(4, 'NÍVEL 0 = CHANCE 0', fr(4, .65), 1440, R);
    // 5: quantidade
    chip(5, 'A CADA 2 NÍVEIS: +10% DE CARNE', fr(5, .35), 1320);
    selo(5, 'NÍVEL 10: +50%', fr(5, .78), 1430, true);
    // 6: XP por item
    chip(6, 'CADA ITEM TIRADO = XP DE ABATE', fr(6, .5), 1380);
    // 7: XP nobre × ruim
    barras(7, [['CORTE NOBRE', 1, V, 'XP ×3', fr(7, .2)], ['CORTE RUIM', .333, R, 'XP ×1', fr(7, .55)]], 1310);
    // 8: conselho
    chip(8, 'MELHOR ANIMAL: SÓ COM NÍVEL', fr(8, .45), 1380, V);
    // 9: chamada
    chip(9, 'ABATE 0 = CORTE RUIM', fr(9, .3), 1330, R);
    chip(9, 'MANDA PRA QUEM SÓ TIRA CORTE RUIM', fr(9, .72), 1440);
  },
};
