// EP 46 — Pote aberto (B42.22) — RASCUNHO v3 (14/12/2026: modais com ícones, contadores e comparações na mesma escala). Lugar: casaDentro(), cozinha (nicho "Interior da casa").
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
    const { F, M, el } = H, fr = (i, k = 0) => Math.round(F[i] + (F[i + 1] !== undefined ? (F[i + 1] - F[i]) : 200) * k);
    // Faixa das modais: y 1285–1545 (abaixo dos pés dele, acima da descrição do app). Padrão único (regra 4 de qualidade-de-take):
    // quadro escuro, ícone do jogo 92 px, rótulo 28 px (mono), valor 46 px; verde = fresco/bom, âmbar = passando, vermelho = podre/perde.
    const V = '#8fe04a', A = '#ffb020', R = '#e0263f', B = '#efe5cf';
    let nn = 0; const nid = p => 'e46' + p + (nn++);
    const ico = n => { const r = (window.PZ_ITENS || {})[n]; if (!r) throw new Error('item sem ícone: ' + n); return r[0]; };
    const IMG = (n, sz = 92) => `<img src="./assets/items/${ico(n)}.png" style="width:${sz}px;height:${sz}px;image-rendering:pixelated;display:block;margin:0 auto">`;
    const caixa = (k, html, at, st, from = { y: 30, scale: 1.15 }) => { const id = nid('c');
      el('div', null, html, H.sc(k), 'position:absolute;box-sizing:border-box;background:rgba(13,11,11,.88);border:3px solid rgba(239,229,207,.45);border-radius:10px;box-shadow:0 10px 26px rgba(0,0,0,.55);color:' + B + ';font:800 28px/1.1 var(--mono);letter-spacing:1px;text-align:center;white-space:nowrap;' + st).id = id;
      M.enter('#' + id, { at, frames: 9, ease: 'snapSettle', from }); return id; };
    // cartão: ícone do jogo + rótulo + valor (o valor pode contar de "de" até "ate")
    const card = (k, item, lab, at, left, top, o = {}) => { const vid = nid('v');
      const id = caixa(k, IMG(item, o.img) + `<div style="margin-top:6px;color:${o.lcor || B}">${lab}</div>` + (o.val != null ? `<div id="${vid}" style="font:900 ${o.vs || 46}px/1 Inter,sans-serif;margin-top:6px;color:${o.cor || B}">${o.val}</div>` : ''),
        at, `left:${left}px;top:${top}px;width:${o.w || 220}px;padding:10px 8px 12px` + (o.borda ? `;border-color:${o.borda}` : ''), { scale: 2, y: 30 });
      if (o.de != null) M.count('#' + vid, { at: at + 8, from: o.de, to: o.ate, frames: o.fr || 24, format: o.fmt }); return id; };
    // sinal grande entre cartões (→ + = ✕ ✓)
    const sinal = (k, txt, at, left, top, cor = B, size = 64) => { const id = nid('s');
      el('div', null, txt, H.sc(k), `position:absolute;left:${left}px;top:${top}px;width:80px;text-align:center;font:900 ${size}px/1 Inter,sans-serif;color:${cor};text-shadow:0 4px 14px #000`).id = id;
      M.enter('#' + id, { at, frames: 8, ease: 'crashIn', from: { scale: 2.4 } }); return id; };
    // linha de texto num quadro centralizado
    const linha = (k, html, at, top, cor = B, w) => caixa(k, html, at, `left:0;right:0;margin:0 auto;${w ? 'width:' + w + 'px' : 'width:max-content'};top:${top}px;padding:14px 24px;font-size:32px;color:${cor}`);
    // barra de dias: segmentos proporcionais aos dias (fresco verde, passando âmbar, podre vermelho), crescem da esquerda; ícone do jogo à esquerda
    const dias = (k, rot, segs, at, top, n) => { const w = 600, tot = segs.reduce((a, s) => a + s[0], 0);
      const id = caixa(k, `<div style="display:flex;align-items:center;gap:16px">${n ? IMG(n, 72) : ''}<div><div style="margin-bottom:8px;text-align:left">${rot}</div><div style="display:flex;height:38px;width:${w}px;border-radius:6px;overflow:hidden;background:#0d0b0b">` +
        segs.map(([d, cor, t], i) => `<i id="${'b' + nn + 's' + i}" style="display:block;flex:none;width:${Math.max(4, Math.round(w * d / tot))}px;background:${cor};transform-origin:left center;font:800 28px/38px Inter,sans-serif;color:#0d0b0b;text-align:center;font-style:normal;overflow:hidden">${t || ''}</i>`).join('') + '</div></div></div>',
        at, `left:0;right:0;margin:0 auto;width:max-content;top:${top}px;padding:12px 22px 14px`, { y: 30, scale: 1.1 });
      const b = nn - 1; segs.forEach((s, i) => M.kf('#b' + b + 's' + i, 'scaleX', [[at + 4 + i * 8, 0], [at + 16 + i * 8, 1, 'softLand']])); return id; };
    const conta = (sel, at, de, ate, fmt, fr = 22) => M.count(sel, { at, from: de, to: ate, frames: fr, format: fmt });
    const selo = (k, txt, at, top, ok) => { const id = H.stamp(k, txt, at, top, ok); document.getElementById(id).style.cssText += ';font-size:52px;white-space:nowrap;width:max-content;left:0;right:0;margin:0 auto;padding:14px 30px'; return id; };
    const D = v => v + ' DIAS';

    // 0: fechado 730 → aberto 2 (o número despenca na frente dele)
    card(0, 'Base.CannedTomato', 'FECHADO', fr(0, .06), 150, 1295, { w: 300, val: '0 DIAS', cor: V, de: 0, ate: 730, fmt: D, borda: V });
    sinal(0, '→', fr(0, .5), 490, 1365);
    card(0, 'Base.CannedTomato_Open', 'ABERTO', fr(0, .55), 630, 1295, { w: 300, val: '730 DIAS', cor: R, de: 730, ate: 2, fmt: D, fr: 26, borda: R });
    // 1: foi ao fogo: fresco 730, podre só em 1560
    dias(1, 'POTE COZIDO · FRESCO <b style="color:' + V + '">730</b> DIAS', [[730, V, 'FRESCO'], [830, A, '']], fr(1, .12), 1290, 'Base.CannedTomato');
    { const v = nid('n'); linha(1, `PODRE SÓ NO DIA <b id="${v}" style="color:${R}">0</b>`, fr(1, .55), 1450); conta('#' + v, fr(1, .55) + 6, 0, 1560, null, 26); }
    // 2: fechado não come → abrir
    card(2, 'Base.CannedTomato', 'FECHADO', fr(2, .05), 170, 1290, { w: 260, borda: R });
    sinal(2, '✕', fr(2, .2), 380, 1270, R, 70);
    sinal(2, '→', fr(2, .4), 470, 1340);
    card(2, 'Base.CannedTomato_Open', 'ABERTO', fr(2, .45), 590, 1290, { w: 260, borda: V });
    sinal(2, '✓', fr(2, .6), 800, 1270, V, 70);
    linha(2, 'ABRIR POTE DE CONSERVA', fr(2, .55), 1460);
    // 3: aberto: 2 dias fresco, podre no 4º (contador de dias)
    { const v = nid('n'); dias(3, `POTE ABERTO · DIA <b id="${v}">0</b>`, [[2, V, 'FRESCO'], [1, A, ''], [1, R, 'PODRE']], fr(3, .2), 1290, 'Base.CannedTomato_Open'); conta('#' + v, fr(3, .3), 0, 4, null, 60); }
    selo(3, 'DIA 4: PODRE', fr(3, .74), 1440);
    // 4: tomate cru 12 × pote aberto 4 (mesma escala)
    { const a = nid('n'); dias(4, `TOMATE CRU · PODRE EM <b id="${a}" style="color:${V}">0</b> DIAS`, [[12, V, '']], fr(4, .1), 1285, 'Base.Tomato'); conta('#' + a, fr(4, .1) + 6, 0, 12); }
    { const b = nid('n'); dias(4, `POTE ABERTO · PODRE EM <b id="${b}" style="color:${R}">0</b> DIAS`, [[4, R, ''], [8, 'rgba(0,0,0,0)', '']], fr(4, .5), 1418, 'Base.CannedTomato_Open'); conta('#' + b, fr(4, .5) + 6, 0, 4); }
    // 5: 4 tomates = 1 pote (um a um), soma fome e calorias
    [0, 1, 2, 3].forEach(n => { card(5, 'Base.Tomato', 'TOMATE', fr(5, .12 + n * .07), 60 + n * 175, 1295, { w: 135, img: 76 }); if (n) sinal(5, '+', fr(5, .12 + n * .07), 60 + n * 175 - 60, 1328, B, 48); });
    sinal(5, '=', fr(5, .44), 725, 1322);
    card(5, 'Base.CannedTomato', '1 POTE', fr(5, .46), 815, 1295, { w: 200, img: 76, borda: V });
    linha(5, `<span style="color:${V}">FOME + CALORIAS</span> DOS 4`, fr(5, .62), 1462);
    // 6: abra um por vez: os fechados guardam 730, o aberto só 2
    [['Base.CannedCabbage', 0], ['Base.CannedCarrots', 1], ['Base.CannedPotato', 2]].forEach(([n, i]) => card(6, n, 'FECHADO', fr(6, .08 + i * .06), 70 + i * 240, 1295, { w: 220, img: 80, val: '730', cor: V }));
    card(6, 'Base.CannedTomato_Open', 'ABERTO', fr(6, .4), 790, 1295, { w: 220, img: 80, val: '2', cor: R, borda: R });
    // 7: nada vai para o lixo: a tampa volta ao abrir, o pote volta ao comer
    card(7, 'Base.JarLid', 'TAMPA DE POTE', fr(7, .22), 120, 1295, { w: 390, val: '↩ AO ABRIR', vs: 34, cor: V });
    card(7, 'Base.EmptyJar', 'POTE', fr(7, .58), 570, 1295, { w: 390, val: '↩ AO COMER', vs: 34, cor: V });
    // 8: cuide da tampa: Culinária ↑ chance ↓; no nível 0 sempre gasta
    card(8, 'Base.JarLid', 'TAMPA DE POTE', fr(8, .06), 80, 1300, { w: 300, borda: A });
    caixa(8, `CULINÁRIA <b style="color:${V}">↑</b>`, fr(8, .38), 'left:420px;top:1295px;width:580px;padding:12px 16px;font-size:32px');
    caixa(8, `CHANCE DE GASTAR <b style="color:${V}">↓</b>`, fr(8, .5), 'left:420px;top:1372px;width:580px;padding:12px 16px;font-size:32px');
    caixa(8, `<span style="color:${R}">NÍVEL 0: SEMPRE GASTA</span>`, fr(8, .74), `left:420px;top:1449px;width:580px;padding:12px 16px;font-size:32px;border-color:${R}`);
    // 9: sem fogo × com fogo na MESMA escala (60 dias some perto de 1560)
    { const a = nid('n'); dias(9, `SEM FOGO · PODRE EM <b id="${a}" style="color:${R}">0</b> DIAS`, [[30, V, ''], [30, A, ''], [1500, 'rgba(0,0,0,0)', '']], fr(9, .12), 1285, 'Base.CannedTomato'); conta('#' + a, fr(9, .12) + 6, 0, 60); }
    { const b = nid('n'); dias(9, `COM FOGO · PODRE EM <b id="${b}" style="color:${V}">0</b> DIAS`, [[730, V, 'FRESCO 730'], [830, A, '']], fr(9, .55), 1418, 'Base.CannedTomato'); conta('#' + b, fr(9, .55) + 6, 0, 1560, null, 26); }
    // 10: chamada
    card(10, 'Base.CannedTomato_Open', 'ABERTO', fr(10, .1), 110, 1295, { w: 240, val: '2 DIAS', cor: R, borda: R });
    caixa(10, 'MANDA PRA QUEM<br>DEIXA APODRECER', fr(10, .4), 'left:390px;top:1318px;width:580px;padding:18px 16px;font-size:34px;line-height:1.3');
  },
};
