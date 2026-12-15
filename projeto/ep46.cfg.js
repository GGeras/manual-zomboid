// EP 46 — Pote aberto (B42.22) — FINAL (14/12/2026: voz real do ElevenLabs, tempos de audio/n46.tempos.txt). v8 ( câmera mais aberta, cozinha mais clara, nome da conserva sempre numa linha. v7: abertura nova v14, refino: ✕/✓ desenhados, sombra nos ícones, pés nunca atrás das modais, borda lisa nos móveis, seta mais viva. v6: modais num padrão único, vitrine das 10 conservas na cena 9, título mais alto. v5: geladeira e congelador nas cenas 5–7; modais com ícones, contadores e comparações na mesma escala). Lugar: casaDentro(), cozinha (nicho "Interior da casa").
// Montado só das fontes atuais (roteiros/ep46-pote-aberto.md, info-validada/conservas.md). Voz real (ElevenLabs): o final.bat aplica audio/n46.tempos.txt em T e END.
const LAB = 'PROJECT ZOMBOID · <b>CONSERVAS</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  luz: { padrao: 'interior-dia' },
  T: [0.0, 5.11, 10.83, 14.39, 20.70, 24.38, 30.47, 38.78, 46.75, 54.39, 67.00, 70.07, 75.95, 81.50, 88.56], END: 93.73,
  scenes: Array.from({ length: 15 }, (_, k) => ({ at: k, lab: k > 0 && k < 14 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'FECHADO', b: '730 DIAS', col: 'green' },
    { i: 1, a: 'FOI AO FOGO', b: 'FRESCO 730 DIAS', col: 'green', size: 100 },
    { i: 2, a: 'PARA COMER', b: 'TEM QUE ABRIR', col: 'bone', size: 104 },
    { i: 3, a: 'ABERTO', b: 'SÓ 2 DIAS' },
    { i: 4, a: 'MENOS QUE', b: 'O TOMATE CRU', size: 104 },
    { i: 5, a: 'NA GELADEIRA', b: '5× MAIS LENTO', col: 'green', size: 100 },
    { i: 6, a: 'ABERTO', b: '2 → 10 DIAS', col: 'green' },
    { i: 7, a: 'CONGELADO', b: 'NÃO ESTRAGA', col: 'green', size: 104 },
    { i: 8, a: '1 POTE =', b: '4 TOMATES', col: 'green' },
    { i: 9, a: '10 CONSERVAS', b: '1 RECEITA SÓ', col: 'green', size: 104 },
    { i: 10, a: 'ABRA', b: '1 POR VEZ', col: 'green' },
    { i: 11, a: 'NADA VAI', b: 'PARA O LIXO', col: 'bone', size: 110 },
    { i: 12, a: 'CUIDE', b: 'DA TAMPA', col: 'yellow' },
    { i: 13, a: 'SEM FOGO', b: 'DURA MENOS' },
    { i: 14, a: 'QUANTOS POTES', b: 'VOCÊ JÁ PERDEU?', col: 'bone', size: 96 },
  ],
  extras(H) {
    const { F, M, el } = H, fr = (i, k = 0) => Math.round(F[i] + (F[i + 1] !== undefined ? (F[i + 1] - F[i]) : 200) * k);
    // v6: título 45 px mais alto (sobra mais vão para a cena 3D, que ficou mais perto)
    el('style', null, '.lab{top:141px!important}.t1{top:205px!important}.t2{top:317px!important}', document.head);
    // PADRÃO ÚNICO DAS MODAIS (v6, Bruno 14/12: "padronizar/harmonizar"): faixa y 1285–1545 (abaixo dos pés, acima da descrição do app).
    // Um só cartão (ícone do jogo 80 px · rótulo 28 px mono · número 44 px, ou texto 34 px), uma só fileira centrada com espaçamento
    // automático e sinal (→ + = ✕) no vão, uma só barra de dias (mesma escala quando compara), uma só linha de conclusão.
    // Cor: verde = fresco/bom, âmbar = passando/normal, vermelho = podre/perde. Entrada igual em tudo (snapSettle, 9 quadros).
    const V = '#8fe04a', A = '#ffb020', R = '#e0263f', B = '#efe5cf', ICO = 80, TOPO = 1295;
    let nn = 0; const nid = p => 'e46' + p + (nn++);
    const ico = n => { const r = (window.PZ_ITENS || {})[n]; if (!r) throw new Error('item sem ícone: ' + n); return r[0]; };
    const IMG = (n, sz = ICO) => `<img src="./assets/items/${ico(n)}.png" style="width:${sz}px;height:${sz}px;image-rendering:pixelated;display:block;margin:0 auto;filter:drop-shadow(0 4px 3px rgba(0,0,0,.6))">`;
    const QUADRO = 'position:absolute;box-sizing:border-box;background:rgba(13,11,11,.88);border:3px solid rgba(239,229,207,.45);border-radius:10px;box-shadow:0 10px 26px rgba(0,0,0,.55);color:' + B + ';font:800 28px/1.1 var(--mono);letter-spacing:1px;text-align:center;white-space:nowrap;';
    const caixa = (k, html, at, st, from = { y: 30, scale: 1.15 }) => { const id = nid('c');
      el('div', null, html, H.sc(k), QUADRO + st).id = id; M.enter('#' + id, { at, frames: 9, ease: 'snapSettle', from }); return id; };
    const conta = (sel, at, de, ate, fmt, fr = 22) => M.count(sel, { at, from: de, to: ate, frames: fr, format: fmt });
    // cartão: ícone + rótulo + valor (número 44 px; texto 34 px); o número pode contar de "de" até "ate"
    const card = (k, c, left, top, w) => { const vid = nid('v'), txt = typeof c.val === 'string' && !/^[\d.,]+( DIAS?| H)?$/.test(c.val);
      const id = caixa(k, IMG(c.n, c.img) + `<div style="margin-top:6px;color:${c.lcor || B}">${c.lab}</div>` + (c.val != null ? `<div id="${vid}" style="font:900 ${txt ? 34 : 44}px/1 Inter,sans-serif;margin-top:8px;color:${c.cor || B}">${c.val}</div>` : ''),
        c.at, `left:${left}px;top:${top}px;width:${w}px;padding:10px 8px 12px` + (c.borda ? `;border-color:${c.borda}` : ''), { scale: 2, y: 30 });
      if (c.de != null) conta('#' + vid, c.at + 8, c.de, c.ate, c.fmt, c.fr || 24); return id; };
    const sinal = (k, txt, at, cx, top, cor = B) => { const id = nid('s');
      el('div', null, txt, H.sc(k), `position:absolute;left:${cx - 40}px;top:${top}px;width:80px;text-align:center;font:900 56px/1 Inter,sans-serif;color:${cor};text-shadow:0 4px 14px #000`).id = id;
      M.enter('#' + id, { at, frames: 8, ease: 'crashIn', from: { scale: 2.4 } }); return id; };
    // fileira: cartões e sinais na ordem, centrada na tela (largura útil 960); devolve os ids (para esconder juntos)
    const fila = (k, itens, top = TOPO, max = 400) => { const nc = itens.filter(c => !c.s).length, vaos = itens.filter(c => c.s).length;
      const w = Math.min(max, Math.floor((960 - vaos * 76 - (nc - 1 - vaos > 0 ? (nc - 1 - vaos) * 20 : 0)) / nc));
      const tot = nc * w + vaos * 76 + Math.max(0, nc - 1 - vaos) * 20; let x = (1080 - tot) / 2, ant = null; const ids = [];
      const alto = itens.some(c => c.val != null) ? 186 : 136;
      itens.forEach(c => { if (c.s) { ids.push(sinal(k, c.s, c.at, x + 38, top + alto / 2 - 30, c.cor)); x += 76; ant = 's'; return; }
        if (ant === 'c') x += 20; ids.push(card(k, c, Math.round(x), top, w)); x += w; ant = 'c'; });
      return ids; };
    // linha de conclusão num quadro centralizado
    const linha = (k, html, at, top, cor = B) => caixa(k, html, at, `left:0;right:0;margin:0 auto;width:max-content;top:${top}px;padding:14px 24px;font-size:32px;color:${cor}`);
    // barra de dias: segmentos proporcionais aos dias (fresco verde, passando âmbar, podre vermelho), crescem da esquerda; ícone à esquerda
    const dias = (k, rot, segs, at, top, n) => { const w = 600, tot = segs.reduce((a, s) => a + s[0], 0);
      const id = caixa(k, `<div style="display:flex;align-items:center;gap:16px">${n ? IMG(n) : ''}<div><div style="margin-bottom:8px;text-align:left">${rot}</div><div style="display:flex;height:38px;width:${w}px;border-radius:6px;overflow:hidden;background:#0d0b0b">` +
        segs.map(([d, cor, t], i) => `<i id="${'b' + nn + 's' + i}" style="display:block;flex:none;width:${Math.max(4, Math.round(w * d / tot))}px;background:${cor};transform-origin:left center;font:800 28px/38px Inter,sans-serif;color:#0d0b0b;text-align:center;font-style:normal;overflow:hidden">${t || ''}</i>`).join('') + '</div></div></div>',
        at, `left:0;right:0;margin:0 auto;width:max-content;top:${top}px;padding:10px 22px 12px`, { y: 30, scale: 1.1 });
      const b = nn - 1; segs.forEach((s, i) => M.kf('#b' + b + 's' + i, 'scaleX', [[at + 4 + i * 8, 0], [at + 16 + i * 8, 1, 'softLand']])); return id; };
    const selo = (k, txt, at, top) => { const id = H.stamp(k, txt, at, top, false); document.getElementById(id).style.cssText += ';font-size:52px;white-space:nowrap;width:max-content;left:0;right:0;margin:0 auto;padding:14px 30px'; return id; };
    const esconde = (ids, at) => ids.forEach(id => M.hide('#' + id, at));
    // ✕ e ✓ desenhados (a fonte não tem o glifo grosso: saía fino e torto)
    const MARCA = (d, cor) => `<svg width="38" height="38" viewBox="0 0 46 46" style="position:static;display:block;margin:0 auto"><path d="${d}" fill="none" stroke="${cor}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const NAO = MARCA('M11 11L35 35M35 11L11 35', R), SIM = MARCA('M8 24L19 35L38 11', V);
    const D = v => v + ' DIAS', TOM = 'Base.CannedTomato', ABE = 'Base.CannedTomato_Open';

    // 0: fechado 730 → aberto 2 (o número despenca)
    fila(0, [{ n: TOM, lab: 'FECHADO', val: '0 DIAS', cor: V, borda: V, de: 0, ate: 730, fmt: D, at: fr(0, .06) }, { s: '→', at: fr(0, .5) },
      { n: ABE, lab: 'ABERTO', val: '730 DIAS', cor: R, borda: R, de: 730, ate: 2, fmt: D, fr: 26, at: fr(0, .55) }], TOPO, 330);
    // 1: foi ao fogo: fresco 730, podre só em 1560
    dias(1, 'POTE COZIDO · FRESCO <b style="color:' + V + '">730</b> DIAS', [[730, V, 'FRESCO'], [830, A, '']], fr(1, .12), 1290, TOM);
    { const v = nid('n'); linha(1, `PODRE SÓ NO DIA <b id="${v}" style="color:${R}">0</b>`, fr(1, .55), 1450); conta('#' + v, fr(1, .55) + 6, 0, 1560, null, 26); }
    // 2: fechado não come → abrir
    fila(2, [{ n: TOM, lab: 'FECHADO', val: NAO, borda: R, at: fr(2, .05) }, { s: '→', at: fr(2, .3) }, { n: ABE, lab: 'ABERTO', val: SIM, borda: V, at: fr(2, .35) }], 1285, 300);
    linha(2, 'ABRIR POTE DE CONSERVA', fr(2, .55), 1488);
    // 3: aberto: 2 dias fresco, podre no 4º (contador de dias)
    { const v = nid('n'); dias(3, `POTE ABERTO · DIA <b id="${v}">0</b>`, [[2, V, 'FRESCO'], [1, A, ''], [1, R, 'PODRE']], fr(3, .2), 1290, ABE); conta('#' + v, fr(3, .3), 0, 4, null, 60); }
    selo(3, 'DIA 4: PODRE', fr(3, .74), 1440);
    // 4: tomate cru 12 × pote aberto 4 (mesma escala)
    { const a = nid('n'); dias(4, `TOMATE CRU · PODRE EM <b id="${a}" style="color:${V}">0</b> DIAS`, [[12, V, '']], fr(4, .1), 1285, 'Base.Tomato'); conta('#' + a, fr(4, .1) + 6, 0, 12); }
    { const b = nid('n'); dias(4, `POTE ABERTO · PODRE EM <b id="${b}" style="color:${R}">0</b> DIAS`, [[4, R, ''], [8, 'rgba(0,0,0,0)', '']], fr(4, .5), 1418, ABE); conta('#' + b, fr(4, .5) + 6, 0, 4); }
    // 5: geladeira ligada: o tempo passa a 0,2 (5× mais devagar)
    fila(5, [{ n: ABE, lab: 'FORA', val: '1 DIA', cor: A, at: fr(5, .45) }, { s: '→', at: fr(5, .55) }, { n: ABE, lab: 'GELADEIRA LIGADA', val: '0,2 DIA', cor: V, borda: V, at: fr(5, .6) }], 1285);
    linha(5, `VALE TAMBÉM PARA O <span style="color:${V}">CONGELADOR</span>`, fr(5, .78), 1482);
    // 6: aberto 4 → 20 (mesma escala); depois o fechado 730 → 3650
    { const a = nid('n'), b = nid('n');
      const d1 = dias(6, `ABERTO FORA · PODRE EM <b id="${a}" style="color:${R}">0</b> DIAS`, [[2, V, ''], [2, A, ''], [16, 'rgba(0,0,0,0)', '']], fr(6, .04), 1285, ABE); conta('#' + a, fr(6, .04) + 6, 0, 4);
      const d2 = dias(6, `NA GELADEIRA · PODRE EM <b id="${b}" style="color:${V}">0</b> DIAS`, [[10, V, 'FRESCO 10'], [10, A, '']], fr(6, .2), 1418, ABE); conta('#' + b, fr(6, .2) + 6, 0, 20, null, 24);
      esconde([d1, d2], fr(6, .56)); }
    { const sai = fr(6, .58);
      fila(6, [{ n: TOM, lab: 'FECHADO FORA', val: '730 DIAS', cor: A, at: sai }, { s: '→', at: sai + 8 }, { n: TOM, lab: 'NA GELADEIRA', val: '730 DIAS', cor: V, borda: V, de: 730, ate: 3650, fmt: D, fr: 28, at: sai + 10 }]); }
    // 7: congelador ligado: congela em 4 h e para de envelhecer; sem energia, prazo normal
    esconde(fila(7, [{ n: TOM, lab: 'NO CONGELADOR', val: '0 H', de: 0, ate: 4, fmt: v => v + ' H', fr: 20, at: fr(7, .05) }, { s: '→', at: fr(7, .2) },
      { n: TOM, lab: 'CONGELADO', val: 'NÃO ENVELHECE', cor: V, borda: V, at: fr(7, .24) }]), fr(7, .64));
    linha(7, `<span style="color:${R}">SEM ENERGIA:</span> PRAZO NORMAL`, fr(7, .66), 1380);
    // 8: 4 tomates = 1 pote (um a um), soma fome e calorias
    fila(8, [0, 1, 2, 3].flatMap(n => (n ? [{ s: '+', at: fr(8, .12 + n * .07) }] : []).concat([{ n: 'Base.Tomato', lab: 'TOMATE', at: fr(8, .12 + n * .07) }]))
      .concat([{ s: '=', at: fr(8, .44) }, { n: TOM, lab: '1 POTE', borda: V, at: fr(8, .46) }]), TOPO);
    linha(8, `<span style="color:${V}">FOME + CALORIAS</span> DOS 4`, fr(8, .62), 1458);
    // 9: VITRINE — as 10 conservas do jogo (cons-quantidade: o vegetal e quantos vão em 1 pote), em cascata na ordem da fala
    { const VEG = [['Base.Tomato', 'TOMATE', 4], ['Base.Cabbage', 'REPOLHO', 2], ['Base.Potato', 'BATATA', 3], ['Base.Eggplant', 'BERINJELA', 3], ['Base.Leek', 'ALHO-PORÓ', 4],
        ['Base.Carrots', 'CENOURAS', 5], ['Base.Broccoli', 'BRÓCOLIS', 5], ['Base.BellPepper', 'PIMENTÃO', 6], ['Base.RedRadish', 'RABANETE', 15], ['Base.FishRoe', 'OVAS DE PEIXE', 1]];
      const W = 190, G = 8, X0 = (1080 - (5 * W + 4 * G)) / 2, at0 = fr(9, .1), passo = Math.max(4, Math.round((fr(9, .72) - at0) / VEG.length));
      VEG.forEach(([n, nome, q], i) => { const col = i % 5, lin = Math.floor(i / 5), at = at0 + i * passo;
        caixa(9, `<div style="position:relative">${IMG(n, 64)}<b style="position:absolute;right:2px;top:-4px;font:900 30px/1 Inter,sans-serif;color:${V};text-shadow:0 2px 6px #000">×${q}</b></div>` +
          `<div style="margin-top:6px;line-height:1;letter-spacing:0;display:flex;justify-content:center"><span style="flex:none;transform:scaleX(${Math.min(1, (W - 18) / (nome.length * 17.6)).toFixed(3)})">${nome}</span></div>`, at,
          `left:${Math.round(X0 + col * (W + G))}px;top:${1285 + lin * 132}px;width:${W}px;height:124px;padding:8px 6px`, { scale: 2, y: 30 }); }); }
    // 10: abra um por vez: os fechados guardam 730, o aberto só 2
    fila(10, [['Base.CannedCabbage', 0], ['Base.CannedCarrots', 1], ['Base.CannedPotato', 2]].map(([n, i]) => ({ n, lab: 'FECHADO', val: '730', cor: V, at: fr(10, .08 + i * .06) }))
      .concat([{ n: ABE, lab: 'ABERTO', val: '2', cor: R, borda: R, at: fr(10, .4) }]));
    // 11: nada vai para o lixo: a tampa volta ao abrir, o pote volta ao comer
    fila(11, [{ n: 'Base.JarLid', lab: 'TAMPA DE POTE', val: '↩ AO ABRIR', cor: V, at: fr(11, .22) }, { n: 'Base.EmptyJar', lab: 'POTE', val: '↩ AO COMER', cor: V, at: fr(11, .58) }]);
    // 12: cuide da tampa: Culinária ↑ chance ↓; no nível 0 sempre gasta
    fila(12, [{ n: 'Base.JarLid', lab: 'TAMPA DE POTE', borda: A, at: fr(12, .06) }], 1295, 300).forEach(id => { document.getElementById(id).style.left = '60px'; });
    caixa(12, `CULINÁRIA <b style="color:${V}">↑</b>`, fr(12, .38), 'left:390px;top:1290px;width:630px;padding:12px 16px;font-size:32px');
    caixa(12, `CHANCE DE GASTAR <b style="color:${V}">↓</b>`, fr(12, .5), 'left:390px;top:1370px;width:630px;padding:12px 16px;font-size:32px');
    caixa(12, `<span style="color:${R}">NÍVEL 0: SEMPRE GASTA</span>`, fr(12, .74), `left:390px;top:1450px;width:630px;padding:12px 16px;font-size:32px;border-color:${R}`);
    // 13: sem fogo × com fogo na MESMA escala (60 dias some perto de 1560)
    { const a = nid('n'); dias(13, `SEM FOGO · PODRE EM <b id="${a}" style="color:${R}">0</b> DIAS`, [[30, V, ''], [30, A, ''], [1500, 'rgba(0,0,0,0)', '']], fr(13, .12), 1285, TOM); conta('#' + a, fr(13, .12) + 6, 0, 60); }
    { const b = nid('n'); dias(13, `COM FOGO · PODRE EM <b id="${b}" style="color:${V}">0</b> DIAS`, [[730, V, 'FRESCO 730'], [830, A, '']], fr(13, .55), 1418, TOM); conta('#' + b, fr(13, .55) + 6, 0, 1560, null, 26); }
    // 14: chamada
    fila(14, [{ n: ABE, lab: 'ABERTO', val: '2 DIAS', cor: R, borda: R, at: fr(14, .1) }], 1295, 260).forEach(id => { document.getElementById(id).style.left = '80px'; });
    caixa(14, 'MANDA PRA QUEM<br>DEIXA APODRECER', fr(14, .4), 'left:370px;top:1330px;width:630px;padding:18px 16px;font-size:34px;line-height:1.3');
  },
};
