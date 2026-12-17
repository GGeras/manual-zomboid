// EP 54 — Barricada: qual segura mais e quanto custa (B42.22). Roteiro: roteiros/ep54-tabuas-barra.md (v5).
// Fatos (info-validada/barricadas.md): barr-ferr, barr-custo-tabua, barr-resistencia, barr-tabuas-soma, barr-vida, barr-custo-metal, barr-visao, barr-barras-visao.
// Modais só pelo kit H.modal (Q.bloco / Q.receita): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>BARRICADA</b>';
const TXT = [
  "Quatro tábuas seguram mais que barra de metal.",
  "Zumbi bate, a barricada gasta. Zerou, ele entra.",
  "Pra tábua: martelo na mão, uma tábua e dois pregos.",
  "Cada uma vale mil, e cabem quatro por lado.",
  "O zumbi quebra uma por vez: acabou a de fora, a próxima segura.",
  "Então quatro tábuas dão quatro mil. A barra de metal, três mil.",
  "E a barra pede maçarico de solda e três hastes de aço.",
  "A vantagem da barra é a fresta: dá pra ver lá fora.",
  "Agora a que ganha de todas.",
  "Chapa de metal: cinco mil, com uma só chapa de aço.",
  "Só que chapa tapa a vista, igual três tábuas ou mais.",
  "Sem maçarico, quatro tábuas. Manda pra quem só põe uma.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.1, 1.1, .75, .75, .75, 1.1, .75, 1.1, .75, 2.6, 1.1, .5],
  T: [0.0, 3.29, 7.87, 12.27, 15.43, 19.88, 24.29, 28.26, 32.24, 34.79, 40.86, 45.25], END: 48.95,   // voz real (ElevenLabs), com as pausas do ep.json: audio/n54.tempos.txt
  PAL: [[0.08, 0.48, 0.81, 1.27, 1.55, 1.67, 2.02, 2.1], [0.25, 0.66, 1.2, 1.26, 1.79, 2.56, 3.18, 3.55], [0.25, 0.47, 1.28, 1.73, 1.85, 2.31, 2.64, 2.85, 3.06, 3.24], [0.25, 0.55, 0.83, 0.97, 1.45, 1.68, 1.94, 2.19, 2.33], [0.25, 0.33, 0.63, 1.01, 1.29, 1.45, 2.04, 2.44, 2.61, 2.63, 3.07, 3.2, 3.47], [0.25, 0.84, 1.25, 1.64, 1.72, 2.07, 2.68, 2.77, 3.0, 3.07, 3.72, 4.0], [0.25, 0.43, 0.63, 0.85, 1.03, 1.59, 1.8, 2.18, 2.43, 2.63, 2.9, 3.0], [0.25, 0.32, 0.87, 1.12, 1.51, 1.59, 1.77, 2.3, 2.41, 2.59, 2.61, 2.74], [0.25, 0.81, 0.94, 1.08, 1.51, 1.61], [0.25, 0.63, 0.71, 1.25, 1.82, 2.29, 2.45, 2.68, 2.86, 3.12, 3.27], [0.25, 0.42, 0.61, 1.04, 1.41, 1.54, 2.01, 2.41, 2.75, 3.06, 3.18], [0.25, 0.48, 1.26, 1.69, 2.39, 2.72, 2.88, 3.01, 3.17, 3.38]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: '4 TÁBUAS', b: 'MAIS QUE BARRA', col: 'green', size: 100 },
    { i: 1, a: 'ZUMBI BATE', b: 'ELA GASTA', col: 'red', size: 100 },
    { i: 2, a: 'TÁBUA', b: 'MARTELO E PREGOS', col: 'bone', size: 96 },
    { i: 3, a: '1.000 CADA', b: 'ATÉ 4 POR LADO', col: 'green', size: 100 },
    { i: 4, a: 'UMA POR VEZ', b: 'A PRÓXIMA SEGURA', col: 'yellow', size: 90 },
    { i: 5, a: '4.000 × 3.000', b: 'TÁBUA VENCE', col: 'green', size: 96 },
    { i: 6, a: 'BARRA', b: 'PEDE MAÇARICO', col: 'bone', size: 100 },
    { i: 7, a: 'A FRESTA', b: 'DÁ PRA VER', col: 'green', size: 100 },
    { i: 8, a: 'E A QUE', b: 'GANHA DE TODAS', col: 'yellow', size: 100 },
    { i: 9, a: 'CHAPA', b: '5.000', col: 'green', size: 110 },
    { i: 10, a: 'O PORÉM', b: 'TAPA A VISTA', col: 'red', size: 100 },
    { i: 11, a: 'SEM MAÇARICO?', b: 'PONHA AS QUATRO', col: 'green', size: 88 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .7;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const TAB = 'Base.Plank', PREGO = 'Base.Nails', MART = 'Base.Hammer', MACA = 'Base.BlowTorch', HASTE = 'Base.MetalBar', CHAPA = 'Base.SheetMetal';
    const ZUMBI = 'Mood_Zombified';
    const b = (k, h, linhas) => { const p = linhas[0]; if (p.cel) p.cel[0].at = h.at + 4; else if (p.at != null) p.at = h.at + 4; return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    tira(0, b(0, { n: TAB, titulo: 'QUEM SEGURA MAIS', cor: V, at: ini(0) + 4 }, [{ cel: [
      { n: TAB, lab: '4 TÁBUAS', cor: V, borda: V }, { s: '>', at: na(0, 'mais') }, { n: HASTE, lab: 'BARRA', at: na(0, 'barra') }] }]));
    tira(1, b(1, { n: TAB, titulo: 'ZUMBI BATENDO', cor: R, at: ini(1) }, [
      { barra: [[34, V, ''], [33, A, ''], [33, R, '']], rot: 'VIDA', at: na(1, 'gasta') }, { frase: 'ZEROU: ELE ENTRA', cor: R, at: na(1, 'ele') }]));
    // T2: a receita ao lado diz o que gasta; embaixo, a praticidade (só martelo, sem solda)
    Q.receita(2, { ing: [[TAB, 1, 'TÁBUA'], [PREGO, 2, 'PREGOS']], res: TAB, nome: '1 TÁBUA<br>PREGADA', req: ['MARTELO'], at: na(2, 'martelo'), ate: fr(3, 0) });
    tira(2, Q.bloco(2, { n: MART, titulo: 'PRATICIDADE', cor: V, at: na(2, 'uma') }, [{ frase: 'SÓ MARTELO NA MÃO', cor: V, at: na(2, 'uma') + 4 }, { frase: 'NÃO PEDE MAÇARICO', at: na(2, 'dois') }]));
    tira(3, b(3, { n: TAB, titulo: 'CADA TÁBUA: +1.000', cor: V, tag: 'ATÉ 4', at: ini(3) }, [{ cel: [
      { n: TAB, lab: 'SOMA', val: '4.000', cor: V, borda: V, de: 1000, ate: 4000, fr: Math.max(24, dur(3) - 40), fmt: v => Math.max(1, Math.round(v / 1000)) + '.000' }], max: 420 },
      { frase: 'PREGUE UMA A UMA', at: na(3, 'cabem') }]));
    tira(4, b(4, { n: TAB, titulo: 'GASTA UMA POR VEZ', cor: A, at: ini(4) }, [{ cel: [
      { n: TAB, lab: 'TÁBUAS', val: '4', cor: B }, { s: '→', at: na(4, 'acabou') }, { n: TAB, lab: 'SOBRAM', val: '3', cor: A, borda: A, at: na(4, 'acabou') + 4 }] },
      { frase: 'AS 3 AINDA VALEM 3.000', cor: V, at: na(4, 'a próxima') }]));
    tira(5, b(5, { n: TAB, titulo: 'CUSTO-BENEFÍCIO', cor: V, at: ini(5) }, [
      { barra: [[4000, V, '4.000'], [1000, 'transparent', '']], rot: '4 TÁBUAS', at: na(5, 'quatro tábuas') },
      { barra: [[3000, A, '3.000'], [2000, 'transparent', '']], rot: 'BARRA', at: na(5, 'A barra') },
      { frase: 'TÁBUA: MAIS VIDA, SEM SOLDA', cor: V, at: na(5, 'três mil') }]));
    Q.receita(6, { ing: [[HASTE, 3, 'HASTES']], res: HASTE, nome: 'BARRAS DE<br>METAL', req: ['MAÇARICO', 'DE SOLDA'], at: na(6, 'maçarico'), ate: fr(7, 0) });
    tira(6, b(6, { n: HASTE, titulo: 'O QUE CADA UMA PEDE', cor: A, at: ini(6) }, [{ cel: [
      { n: PREGO, lab: '4 TÁBUAS', val: '8 PREGOS', cor: V, borda: V, at: ini(6) }, { n: MACA, lab: 'BARRA', val: 'SOLDA', cor: A, at: na(6, 'maçarico') }] }, { frase: 'BARRA: MAIS 3 HASTES DE AÇO', cor: A, at: na(6, 'três') }]));
    tira(7, b(7, { n: HASTE, titulo: 'DÁ PRA VER LÁ FORA', cor: V, at: ini(7) }, [{ cel: [
      { n: HASTE, lab: 'BARRA', val: Q.SIM, cor: V, borda: V, at: na(7, 'fresta') }, { n: TAB, lab: 'ATÉ 2 TÁBUAS', val: Q.SIM, cor: V, at: na(7, 'ver') }] }]));
    // T9: o resumo de vida em destaque (nível A): cartão maior, todas as barras com número, uma por vez, e a tela segura no fim
    { const t0 = ini(9), tc = na(9, 'cinco'), LIN = [['1 TÁBUA', 1000, R, t0 + 6], ['BARRA', 3000, A, t0 + 16], ['4 TÁBUAS', 4000, A, t0 + 26], ['CHAPA', 5000, V, Math.max(tc, t0 + 40)]];
      const id = Q.caixa(9, `<div style="display:flex;align-items:center;justify-content:center;gap:14px;font:900 40px/1 Inter,sans-serif"><div>${Q.img(CHAPA, 48)}</div>VIDA DE CADA UMA</div>` +
        LIN.map(([n, v, c], k) => `<div id="mkr${k}" style="display:flex;align-items:center;gap:16px;margin-top:14px"><div style="width:210px;text-align:left;font:800 34px/1 var(--mono)">${n}</div>` +
          `<div style="width:540px;height:52px;border-radius:8px;background:#0d0b0b;overflow:hidden"><i id="mkr${k}b" style="display:block;width:${540 * v / 5000}px;height:52px;background:${c};transform-origin:left center;font:900 38px/52px Inter,sans-serif;font-style:normal;color:#0d0b0b;text-align:center">${v / 1000}.000</i></div></div>`).join('') +
        `<div id="mkrfim" style="margin-top:16px;font:900 40px/1 Inter,sans-serif;color:${V}">CHAPA: 5× UMA TÁBUA</div>`,
        t0, `left:140px;top:1170px;width:800px;padding:14px 8px 16px;border-color:${V}`);
      LIN.forEach(([, , , at], k) => { H.M.enter('#mkr' + k, { at, frames: 9, ease: 'snapSettle', from: { y: 20, scale: 1.08 } }); H.M.kf(`#mkr${k}b`, 'scaleX', [[at + 2, 0], [at + 18, 1, 'softLand']]); });
      H.M.enter('#mkrfim', { at: LIN[3][3] + 40, frames: 10, ease: 'crashIn', from: { scale: 2 } }); tira(9, id); }
    tira(10, b(10, { n: CHAPA, titulo: 'DÁ PRA VER LÁ FORA?', cor: R, at: ini(10) }, [{ cel: [
      { n: CHAPA, lab: 'CHAPA', val: Q.NAO, cor: R, at: na(10, 'chapa') }, { n: TAB, lab: '3+ TÁBUAS', val: Q.NAO, cor: R, at: na(10, 'três') },
      { n: HASTE, lab: 'BARRA', val: Q.SIM, cor: V, borda: V, at: na(10, 'ou mais') }] },
      { frase: '2 TÁBUAS: 2.000 E AINDA VÊ', cor: V, at: na(10, 'ou mais') + 6 }]));
    b(11, { n: TAB, titulo: 'CUSTO DE 4 TÁBUAS', cor: V, tag: '4.000', at: ini(11) }, [{ cel: [
      { n: TAB, lab: 'TÁBUAS', val: '4', cor: B }, { n: PREGO, lab: 'PREGOS', val: '8', cor: B, at: na(11, 'quatro') }, { n: MART, lab: 'MARTELO', val: '1', cor: B, at: na(11, 'tábuas') }] },
      { frase: 'MANDA PRA QUEM SÓ PÕE UMA', cor: A, at: na(11, 'Manda') }]);
    // o que entra no meio do take conta como novidade na inspeção de ritmo (.ins)
    document.querySelectorAll('[id^="mq"],[id^="mk"],[id^="ms"]').forEach(e => e.classList.add('ins'));
  },
};
