// EP 48 — Sementes: o pacote que nunca acaba (B42.22) — RASCUNHO v2 (15/12/2026, roteiro v4 com mais informação). Roteiro: roteiros/ep48-semente-ponto.md.
// Lugar: horta() do EP28/EP34 (cenarios.js), canteiro de repolho. Fatos: info-validada/sementes.md (sem-*, rep-*) e agricultura (agr-*). Voz provisória (Piper): o previa.bat refaz T e END.
// Modais só pelo kit H.modal (ep-core.js): entram na palavra (Q.fr) e saem por Q.esconde (fade de 6 quadros) antes da frase seguinte; ≤2 ao mesmo tempo.
// Ícones do jogo: pacote = Item_Seeds_Lettuce (CabbageBagSeed2/_Empty), semente = Item_Seeds_Generic (CabbageSeed), repolho = Item_Cabbage.
const LAB = 'PROJECT ZOMBOID · <b>SEMENTES</b>';
const TXT = [
  "Um pacote de semente de repolho rende cinco quadrados. Bem usado, ele nunca acaba.",
  "Antes de abrir, lê o pacote: ele libera água, tempo e época no menu de plantar. Com Agricultura seis, nem precisa.",
  "Repolho pede água oitenta e se planta de fevereiro a julho. Março e maio podem render mais; julho é arriscado.",
  "Abriu: cinco sementes e o pacote vazio. Cada quadrado gasta uma.",
  "E repolho não se planta com a comida: só com a semente dele.",
  "Cada pé dá de dois a quatro repolhos. Com saúde alta, até nove: um pacote vira dezenas. Pulgões e lesmas tiram da conta.",
  "Agora o segredo: deixa o pé florescer antes de colher.",
  "Vem o repolho e no mínimo uma semente por pé. Cinco pés pagam o pacote.",
  "Só não demora: passou do florescer, apodrece.",
  "Cinco sementes e o pacote vazio viram pacote de novo. E semente não estraga.",
  "E o repolho ainda aguenta o inverno ao ar livre.",
  "Manda pra quem joga o pacote vazio fora.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 5.73, 13.42, 20.6, 25.32, 28.86, 35.33, 38.58, 43.69, 46.8, 52.48, 56.6], END: 58.59,
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: '1 PACOTE', b: 'NUNCA ACABA' },
    { i: 1, a: 'LÊ O', b: 'PACOTE', col: 'bone', size: 100 },
    { i: 2, a: 'FEV', b: 'A JULHO', col: 'green', size: 100 },
    { i: 3, a: 'CADA QUADRADO', b: 'GASTA 1', col: 'bone', size: 100 },
    { i: 4, a: 'REPOLHO', b: 'SÓ COM SEMENTE', col: 'red', size: 100 },
    { i: 5, a: 'ATÉ 9', b: 'POR PÉ', col: 'green', size: 100 },
    { i: 6, a: 'DEIXA', b: 'FLORESCER', col: 'yellow', size: 100 },
    { i: 7, a: '5 PÉS', b: 'PAGAM O PACOTE', col: 'green', size: 100 },
    { i: 8, a: 'PASSOU?', b: 'APODRECE', col: 'red', size: 100 },
    { i: 9, a: 'SOBROU?', b: 'VOLTA PRO PACOTE', col: 'green', size: 100 },
    { i: 10, a: 'AGUENTA', b: 'O INVERNO', col: 'bone', size: 100 },
    { i: 11, a: 'MANDA PRA', b: 'QUEM JOGA FORA', col: 'bone' },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, R, A } = Q;
    const na = (i, frag) => { const t = TXT[i]; return fr(i, Math.max(0, t.indexOf(frag)) / t.length); };   // quadro em que a voz chega à palavra
    const PAC = 'Item_Seeds_Lettuce', SEM = 'Item_Seeds_Generic', REP = 'Item_Cabbage';
    const n = v => Math.round(v);
    const contaLinha = (k, antes, de, ate, depois, at, top, cor) => { const id = Q.nid(); const m = Q.linha(k, `${antes}${Q.num(id, cor || V)}${depois}`, at, top, cor);
      document.getElementById(id).textContent = String(de); Q.conta('#' + id, at + 2, de, ate, n, 18); return m; };
    // 0 gancho (sem-pacote, sem-uma): pacote → cinco sementes
    const s0 = na(0, 'cinco');
    // v5.3 (Bruno 15/12, 00:06: cartão com tamanho de ícone + número mostrando só ícone): cada cartão leva rótulo e número
    const m0 = Q.fila(0, [{ n: PAC, lab: 'PACOTE', val: '1', at: na(0, 'pacote') }, { s: '→', at: s0 - 2 },
      { n: SEM, lab: 'QUADRADOS', val: '5', de: 0, ate: 5, fmt: n, fr: 14, cor: V, borda: V, at: s0 }], Q.TOPO, 260);
    Q.esconde(m0, fr(1, 0));
    // 1 (B, sem-ficha): ler o pacote libera a ficha da planta
    const m1a = Q.fila(1, [{ n: PAC, lab: 'LER', val: Q.SIM, cor: V, borda: V, at: na(1, 'lê o pacote') }], Q.TOPO, 220);
    const m1b = Q.linha(1, 'ÁGUA · TEMPO · ÉPOCA', na(1, 'água'), Q.TOPO + 210, V);
    Q.esconde(m1a, na(1, 'Com Agricultura') - 1);
    const m1c = Q.linha(1, 'AGRICULTURA 6 = JÁ MOSTRA', na(1, 'Com Agricultura'), Q.TOPO + 90, A);
    Q.esconde([m1b, m1c], fr(2, 0));
    // 2 (B, rep-agua, agr-mes-repolho-cenoura, rep-meses)
    const m2a = contaLinha(2, 'ÁGUA ', 0, 80, '', na(2, 'oitenta'), Q.TOPO);
    const m2b = Q.linha(2, 'PLANTIO: FEV → JUL', na(2, 'fevereiro'), Q.TOPO + 90, V);
    const m2c = Q.linha(2, 'MAR · MAI = CHANCE DE MAIS', na(2, 'Março'), Q.TOPO + 180, A);
    Q.esconde(m2a, na(2, 'Março') - 1);
    Q.esconde(m2b, na(2, 'julho é') - 1);
    const m2d = Q.linha(2, 'JUL = ARRISCADO', na(2, 'julho é'), Q.TOPO + 90, R);
    Q.esconde([m2c, m2d], fr(3, 0));
    // 3 (sem-pacote, sem-uma): variações (repolho, cenoura, batata contando até 5) → 1 PACOTE = 5 QUADRADOS
    const CEN = 'Item_Seeds_Carrot', BAT = 'Item_Seeds_Potato';
    const s3 = na(3, 'cinco sementes');
    const m3a = Q.fila(3, [PAC, CEN, BAT].map((it, k) => ({ n: it, lab: ['REPOLHO', 'CENOURAS', 'BATATA'][k], val: '5', de: 0, ate: 5, fmt: n, fr: 12, at: s3 + k * 4 })), Q.TOPO, 200);
    Q.esconde(m3a, na(3, 'Cada quadrado'));
    const m3b = contaLinha(3, '1 PACOTE = ', 1, 5, ' QUADRADOS', na(3, 'gasta'), Q.TOPO + 40);
    Q.esconde(m3b, fr(4, 0));
    // 4 (B, certo × errado, sem-direto)
    const m4 = Q.fila(4, [{ n: REP, lab: 'REPOLHO', val: Q.NAO, cor: R, borda: R, at: na(4, 'comida') }, { s: '→', at: na(4, 'semente') - 2 },
      { n: SEM, lab: 'SEMENTE', val: Q.SIM, cor: V, borda: V, at: na(4, 'semente') }], Q.TOPO, 260);
    Q.esconde(m4, fr(5, 0));
    // 5 (B, rep-colheita, custo-benefício): 2–4 por pé → saudável até 9 → 1 pacote = até 45
    const m5 = Q.fila(5, [{ n: REP, lab: 'SAÚDE 50', val: '2–4', at: na(5, 'dois') },
      { s: '→', at: na(5, 'Com saúde') - 2 },
      { n: REP, lab: 'SAÚDE ALTA', val: '9', de: 4, ate: 9, fmt: n, fr: 14, cor: V, borda: V, at: na(5, 'Com saúde') }], Q.TOPO, 260);
    Q.esconde(m5, na(5, 'um pacote') - 1);
    const m5b = contaLinha(5, '1 PACOTE = ATÉ ', 5, 45, ' REPOLHOS', na(5, 'um pacote'), Q.TOPO + 40);
    const m5c = Q.linha(5, 'PULGÕES · LESMAS = MENOS', na(5, 'Pulgões'), Q.TOPO + 130, R);
    Q.esconde([m5b, m5c], fr(6, 0));
    // 6: sem modal (seta no mundo sobre o quadrado florescendo, no ep48.js)
    // 7 (B, sem-paga): repolho + ≥1 semente por pé → 5 pés = 1 pacote ✓
    const m7 = Q.fila(7, [{ n: REP, lab: 'REPOLHO', val: Q.SIM, at: na(7, 'o repolho') }, { s: '+', at: na(7, 'uma semente') - 2 },
      { n: SEM, lab: 'POR PÉ', val: '≥ 1', cor: V, borda: V, at: na(7, 'uma semente') }], Q.TOPO, 240);
    Q.esconde(m7, na(7, 'Cinco pés') - 1);
    const m7b = Q.linha(7, '5 PÉS = 1 PACOTE ✓', na(7, 'Cinco pés'), Q.TOPO + 40, V);
    Q.esconde(m7b, fr(8, 0));
    // 8 (B, sem-apodrece)
    const m8 = Q.linha(8, 'PASSOU DO PONTO = APODRECE', na(8, 'apodrece'), Q.TOPO + 40, R);
    Q.esconde(m8, fr(9, 0));
    // 9 (A, a virada, sem-pacote + sem-nao-estraga): cinco sementes + pacote vazio → pacote cheio
    const m9 = Q.fila(9, [{ n: SEM, lab: 'SEMENTES', val: '5', de: 0, ate: 5, fmt: n, fr: 14, cor: V, borda: V, at: na(9, 'Cinco') }, { s: '+', at: na(9, 'pacote vazio') - 2 },
      { n: PAC, lab: 'VAZIO', val: '1', at: na(9, 'pacote vazio') }, { s: '→', at: na(9, 'vira') - 2 },
      { n: PAC, lab: 'CHEIO', val: Q.SIM, cor: V, borda: V, img: 104, at: na(9, 'vira') }], Q.TOPO, 230);
    document.getElementById(m9[m9.length - 1]).style.cssText += ';box-shadow:0 0 34px rgba(143,224,74,.55),0 10px 26px rgba(0,0,0,.55);border-width:5px';
    Q.esconde(m9, na(9, 'E semente') - 1);
    const m9b = Q.linha(9, 'NÃO ESTRAGA', na(9, 'não estraga'), Q.TOPO + 40, V);
    document.getElementById(m9b).style.cssText += ';font-size:52px;border-color:' + V;
    Q.esconde(m9b, fr(10, 0));
    // 10 (B, agr-inverno)
    const m10 = Q.fila(10, [{ n: REP, lab: 'INVERNO', val: Q.SIM, cor: V, borda: V, at: na(10, 'inverno') }], Q.TOPO, 260);
    Q.esconde(m10, fr(11, 0));
    // 11: chamada falada, sem modal
  },
};
