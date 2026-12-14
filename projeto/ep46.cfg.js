// EP 46 — Pote aberto (B42.22) — RASCUNHO v1 (14/12/2026). Lugar: casaDentro(), cozinha (nicho "Interior da casa").
// Montado só das fontes atuais (roteiros/ep46-pote-aberto.md, info-validada/conservas.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>CONSERVAS</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  luz: { padrao: 'interior-dia' },
  T: [0.0, 5.54, 11.54, 15.37, 21.31, 26.46, 33.71, 37.22, 43.98, 50.49, 57.07], END: 61.91,
  scenes: Array.from({ length: 11 }, (_, k) => ({ at: k, lab: k > 0 && k < 10 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'FECHADO', b: '730 DIAS', col: 'green' },
    { i: 1, a: 'FOI AO FOGO', b: 'FRESCO 730 DIAS', col: 'green', size: 100 },
    { i: 2, a: 'PARA COMER', b: 'TEM QUE ABRIR', col: 'bone', size: 104 },
    { i: 3, a: 'ABERTO', b: 'SÓ 2 DIAS' },
    { i: 4, a: 'MENOS QUE', b: 'O TOMATE CRU', size: 104 },
    { i: 5, a: '1 POTE =', b: '4 TOMATES', col: 'green' },
    { i: 6, a: 'ABRA', b: '1 POR VEZ', col: 'green' },
    { i: 7, a: 'NADA VAI', b: 'PARA O LIXO', col: 'bone', size: 110 },
    { i: 8, a: 'CUIDE', b: 'DA TAMPA', col: 'yellow' },
    { i: 9, a: 'SEM FOGO', b: 'DURA MENOS' },
    { i: 10, a: 'QUANTOS POTES', b: 'VOCÊ JÁ PERDEU?', col: 'bone', size: 96 },
  ],
  extras(H) {
    const { F, C, M, el } = H, fr = (i, k = 0) => Math.round(F[i] + (F[i + 1] !== undefined ? (F[i + 1] - F[i]) : 200) * k);
    // barra de dias: segmentos coloridos (fresco verde, passado amarelo, podre vermelho), um por dia ou por trecho
    const dias = (k, rot, segs, at, top) => { const id = 'd' + k + '_' + top, w = 760, tot = segs.reduce((a, s) => a + s[0], 0);
      const box = el('div', null, `<div style="font:800 40px/1 Inter,sans-serif;color:var(--bone);margin-bottom:12px;text-shadow:0 3px 10px #000">${rot}</div><div style="display:flex;height:44px;border:4px solid #0d0b0b;border-radius:10px;overflow:hidden;background:#0d0b0b">` +
        segs.map(([n, cor, t], i) => `<i id="${id}s${i}" style="display:block;width:${Math.round(w * n / tot)}px;background:${cor};transform-origin:left center;font:800 26px/44px Inter,sans-serif;color:#0d0b0b;text-align:center;font-style:normal">${t || ''}</i>`).join('') + '</div>', H.sc(k), `position:absolute;left:160px;top:${top}px;width:${w + 8}px`); box.id = id;
      M.enter('#' + id, { at, frames: 9, ease: 'snapSettle', from: { y: 30 } });
      segs.forEach((s, i) => M.kf(`#${id}s${i}`, 'scaleX', [[at + 4 + i * 8, 0], [at + 14 + i * 8, 1, 'softLand']])); return id; };
    const V = '#8fe04a', A = '#ffb020', R = '#e0263f';
    // 0: 730 dias → 2 dias
    H.stamp(0, 'ABERTO: 2 DIAS', fr(0, .62), 1430);
    // 1: pote fechado
    H.item(1, 'Base.CannedTomato', null, fr(1, .25), { left: 465, top: 1380 });
    // 2: receita do jogo
    H.chip(2, 'ABRIR POTE DE CONSERVA', fr(2, .5), 'top:1440px');
    // 3: 2 dias fresco, podre no 4º
    dias(3, 'POTE ABERTO', [[2, V, 'FRESCO · 2 DIAS'], [2, A, ''], [.5, R, 'PODRE']], fr(3, .3), 1400);
    // 4: tomate cru 12 × pote aberto 4
    dias(4, 'TOMATE CRU · PODRE EM 12 DIAS', [[12, V, '']], F[4] + 14, 1340);
    dias(4, 'POTE ABERTO · PODRE EM 4 DIAS', [[4, R, ''], [8, 'rgba(0,0,0,0)', '']], F[4] + 30, 1500);
    // 5: 4 tomates em 1 pote
    H.items(5, [0, 1, 2, 3].map(n => ['Base.Tomato', n === 3 ? '×4' : '', fr(5, .34) + n * 5]), { top: 1380, size: 130 });
    H.chip(5, 'FOME E CALORIAS DOS 4', fr(5, .66), 'top:1570px');
    // 7: tampa e pote voltam
    H.items(7, [['Base.JarLid', null, fr(7, .32)], ['Base.EmptyJar', null, fr(7, .7)]], { top: 1380 });
    // 8: Culinária ↑ chance ↓
    H.item(8, 'Base.JarLid', null, F[8] + 12, { left: 465, top: 1340 });
    H.chip(8, 'CULINÁRIA ↑ · CHANCE DE GASTAR ↓', fr(8, .55), 'top:1570px;font-size:38px');
    // 9: sem fogo × com fogo
    dias(9, 'SEM FOGO · FRESCO 30 · PODRE EM 60', [[30, V, ''], [30, A, ''], [4, R, '']], fr(9, .3), 1340);
    H.chip(9, 'COM FOGO: FRESCO 730 DIAS', fr(9, .75), 'top:1520px;color:#8fe04a');
    // 10: chamada
    H.chip(10, 'MANDA PRA QUEM DEIXA APODRECER', fr(10, .5), 'top:1440px;font-size:38px');
  },
};
