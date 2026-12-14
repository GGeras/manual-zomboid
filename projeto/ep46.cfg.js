// EP 46 — Pote aberto (B42.22) — RASCUNHO v2 (14/12/2026). Lugar: casaDentro(), cozinha (nicho "Interior da casa").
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
    // Faixa das modais: y 1285–1545 (abaixo dos pés dele, acima da descrição do app). Padrão único: quadro escuro centralizado, rótulo 34 px.
    const CX = 'left:0;right:0;margin:0 auto;width:max-content;max-width:980px;text-align:center;white-space:nowrap;box-sizing:border-box;';
    const chip = (k, html, at, top, cor) => H.chip(k, html, at, CX + `top:${top}px` + (cor ? `;color:${cor}` : ''));
    // barra de dias: segmentos coloridos (fresco verde, passado amarelo, podre vermelho), proporcionais aos dias
    const dias = (k, rot, segs, at, top) => { const w = 640, tot = segs.reduce((a, s) => a + s[0], 0);
      const id = H.chip(k, `<div style="margin-bottom:8px;font-size:30px">${rot}</div><div style="display:flex;height:30px;border-radius:6px;overflow:hidden;background:#0d0b0b">` +
        segs.map(([n, cor, t], i) => `<i data-s="${i}" style="display:block;width:${Math.round(w * n / tot)}px;background:${cor};transform-origin:left center;font:800 20px/30px Inter,sans-serif;letter-spacing:0;color:#0d0b0b;text-align:center;font-style:normal">${t || ''}</i>`).join('') + '</div>', at, CX + `top:${top}px;width:${w + 50}px;padding:12px 22px 14px`);
      document.querySelectorAll('#' + id + ' i').forEach((e, i) => { e.id = id + 's' + i; M.kf('#' + e.id, 'scaleX', [[at + 4 + i * 8, 0], [at + 14 + i * 8, 1, 'softLand']]); }); return id; };
    // ícone do jogo com o nome oficial numa linha só, todos do mesmo tamanho
    const item = (k, nome, at, n = 0, de = 1, tag) => { const sz = 250, gap = 30, x0 = Math.round((1080 - (de * sz + (de - 1) * gap)) / 2);
      const id = H.item(k, nome, tag, at, { left: x0 + n * (sz + gap), top: 1285, size: sz }); const b = document.querySelector('#' + id + ' b'); if (b) b.style.cssText += ';font-size:22px;white-space:nowrap';
      const im = document.querySelector('#' + id + ' img'); im.style.width = im.style.height = '120px'; return id; };
    const selo = (k, txt, at, top, ok) => { const id = H.stamp(k, txt, at, top, ok); document.getElementById(id).style.cssText += ';font-size:52px;white-space:nowrap'; return id; };
    const V = '#8fe04a', A = '#ffb020', R = '#e0263f';
    // 0: 730 dias → 2 dias
    selo(0, 'ABERTO: 2 DIAS', fr(0, .5), 1370);
    // 1: pote fechado que foi ao fogo
    item(1, 'Base.CannedTomato', fr(1, .2));
    chip(1, 'FOI AO FOGO', fr(1, .62), 1478, V);
    // 2: receita do jogo
    chip(2, 'ABRIR POTE DE CONSERVA', fr(2, .45), 1380);
    // 3: 2 dias fresco, podre no 4º
    dias(3, 'POTE ABERTO', [[2, V, 'FRESCO · 2 DIAS'], [2, A, ''], [1, R, 'PODRE']], fr(3, .25), 1300);
    selo(3, 'DIA 4: PODRE', fr(3, .72), 1450);
    // 4: tomate cru 12 × pote aberto 4
    dias(4, 'TOMATE CRU · PODRE EM 12 DIAS', [[12, V, '']], fr(4, .12), 1285);
    dias(4, 'POTE ABERTO · PODRE EM 4 DIAS', [[4, R, ''], [8, 'rgba(0,0,0,0)', '']], fr(4, .52), 1412);
    // 5: 4 tomates em 1 pote
    item(5, 'Base.Tomato', fr(5, .3), 0, 2, '4 TOMATES'); item(5, 'Base.CannedTomato', fr(5, .42), 1, 2);
    chip(5, 'FOME E CALORIAS DOS 4', fr(5, .68), 1478, V);
    // 6: só na hora de comer
    chip(6, 'SÓ NA HORA DE COMER', fr(6, .5), 1380);
    // 7: tampa e pote voltam
    item(7, 'Base.JarLid', fr(7, .28), 0, 2); item(7, 'Base.EmptyJar', fr(7, .62), 1, 2);
    // 8: Culinária ↑ chance ↓
    item(8, 'Base.JarLid', fr(8, .1));
    chip(8, 'CULINÁRIA ↑ · CHANCE DE GASTAR ↓', fr(8, .55), 1478);
    // 9: sem fogo × com fogo
    dias(9, 'SEM FOGO · PODRE EM 60 DIAS', [[30, V, '30'], [30, A, '60'], [6, R, '']], fr(9, .2), 1290);
    chip(9, 'COM FOGO: FRESCO 730 DIAS', fr(9, .66), 1440, V);
    // 10: chamada
    chip(10, 'MANDA PRA QUEM DEIXA APODRECER', fr(10, .45), 1380);
  },
};
