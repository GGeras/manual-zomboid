// EP 49 — Pesca na chuva (B42.22) — v2 (15/12/2026, roteiro v5). Roteiro: roteiros/ep49-pesca-chuva.md.
// v5 (Bruno 15/12: "mesmas regras do 48: escala, modal, luz, roteiro; pesca é o que o público mais valoriza"): o código do jogo mostrou que a chuva
// também sobe a CHANCE de morder (Bobber.lua attractFish), então "na chuva num dia bom não adianta" caiu; entram anzol, horário, neblina/vento,
// janela de pesca e distância da boia. Fatos (info-validada/pesca.md): pesca-chance, pesca-espera, pesca-temperatura, pesca-hora-clima,
// pesca-janela, pesca-perto, pesca-margem, pesca-anzol. Lugar: o lago novo do Sandbox (assets/sandbox/lago.cena.json, Jose 15/12), píer.
// Modais só pelo kit H.modal: entram na palavra (fr) e saem por Q.esconde (fade de 6 quadros) antes da frase seguinte; ≤2 ao mesmo tempo.
// Ícones do jogo: Item_FishingRod, Item_FishHook (anzol de pesca), Item_Fish_BassLargemouth, Item_Fish_Bluegill.
const LAB = 'PROJECT ZOMBOID · <b>PESCA</b>';
const TXT = [
  "Num dia bom de chuva, com anzol de verdade, toda tentativa vira mordida. Mas um clima apaga esse bônus.",
  "Com a boia na água, o jogo espera um tempo e sorteia a mordida. A chance começa em oitenta por cento.",
  "Anzol de verdade multiplica por um vírgula dois. A chuva, por mais um vírgula dois. Passou de cem: morde sempre.",
  "E a espera tem um mínimo. De quinze a vinte e nove graus, você já está nele.",
  "Mas de zero a catorze graus a espera aumenta, e a chuva traz ela de volta ao mínimo.",
  "Amanhecer e fim de tarde valem o mesmo que a chuva: das quatro às sete, e das dezoito às vinte e uma.",
  "E os dois somam. Entre zero e menos dez graus, só a chuva não encurta a espera. Chuva no amanhecer, sim.",
  "Agora o que apaga tudo: com neblina ou vento forte, a chuva não conta, e a chance de morder cai.",
  "E a janela de pesca só mostra a neblina a partir de Pesca seis. O vento, só com Pesca oito.",
  "Por fim, distância. Boia a menos de três quadrados de você deixa cada nova espera três vezes maior.",
  "E perto da margem, a espera dobra e vem mais peixe pequeno. Pesca longe da beira.",
  "Resumindo: chuva sem neblina nem vento, anzol de verdade e boia longe. Vai pescar.",
  "Manda pra quem guarda a vara quando chove.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 6.14, 12.03, 18.4, 22.83, 27.93, 33.6, 39.71, 45.37, 50.66, 56.38, 61.4, 65.89], END: 68.6,
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'CHUVA + ANZOL', b: 'MORDE SEMPRE' },
    { i: 1, a: 'A CHANCE', b: 'COMEÇA EM 80%', col: 'bone', size: 100 },
    { i: 2, a: 'PASSOU DE 100%', b: 'MORDE SEMPRE', col: 'green', size: 100 },
    { i: 3, a: 'A ESPERA', b: 'TEM MÍNIMO', col: 'bone', size: 100 },
    { i: 4, a: 'DE 0 A 14 °C', b: 'CHUVA CONSERTA', col: 'yellow', size: 100 },
    { i: 5, a: 'AMANHECER E', b: 'FIM DE TARDE', col: 'yellow', size: 100 },
    { i: 6, a: 'OS DOIS', b: 'SOMAM', col: 'green', size: 100 },
    { i: 7, a: 'NEBLINA E VENTO', b: 'APAGAM A CHUVA', col: 'red', size: 100 },
    { i: 8, a: 'A JANELA', b: 'NÃO AVISA', col: 'red', size: 100 },
    { i: 9, a: 'BOIA PERTO', b: 'ESPERA ×3', col: 'red', size: 100 },
    { i: 10, a: 'MARGEM', b: 'ESPERA ×2', col: 'red', size: 100 },
    { i: 11, a: 'CHUVA · ANZOL', b: 'BOIA LONGE', col: 'green', size: 100 },
    { i: 12, a: 'MANDA PRA QUEM', b: 'GUARDA A VARA', col: 'bone' },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, R, A, B } = Q;
    const na = (i, frag) => { const t = TXT[i]; const p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"'); return fr(i, p / t.length); };   // quadro em que a voz chega à palavra
    const ROD = 'Item_FishingRod', HOOK = 'Item_FishHook', BASS = 'Item_Fish_BassLargemouth', GILL = 'Item_Fish_Bluegill';
    const pc = v => Math.round(v) + '%';
    // chip de condição (sem ícone do jogo para clima/hora: texto curto, cor do efeito)
    const chip = (k, lab, val, cor, at) => ({ lab, val, cor, borda: cor, at });

    // 0 gancho (A, pesca-chance): CHUVA + ANZOL = 100% (na ordem da fala) (o número conta até 100 na palavra "mordida")
    const m0 = Q.fila(0, [chip(0, 'CHUVA', '×1,2', V, na(0, 'chuva')), { s: '+', at: na(0, 'anzol') - 2 },
      { n: HOOK, lab: 'ANZOL', val: '×1,2', at: na(0, 'anzol') }, { s: '=', at: na(0, 'toda') - 2 },
      { n: ROD, lab: 'MORDIDA', val: '100%', de: 80, ate: 100, fmt: pc, fr: 16, cor: V, borda: V, at: na(0, 'toda') }], Q.TOPO, 230);
    Q.esconde(m0, na(0, 'Mas um') - 1);
    const m0b = Q.linha(0, 'MAS UM CLIMA APAGA ISSO', na(0, 'Mas um'), Q.TOPO + 40, R);
    Q.esconde(m0b, fr(1, 0));

    // 1 (pesca-chance): espera → sorteio; chance base 80%
    const m1a = Q.linha(1, 'ESPERA → SORTEIO', na(1, 'espera'), Q.TOPO + 10);
    const id1 = Q.nid(); const m1b = Q.linha(1, `CHANCE BASE ${Q.num(id1, V)}`, na(1, 'A chance'), Q.TOPO + 110);
    document.getElementById(id1).textContent = '0%'; Q.conta('#' + id1, na(1, 'oitenta') - 2, 0, 80, pc, 16);
    Q.esconde([m1a, m1b], fr(2, 0));

    // 2 (A, pesca-chance + pesca-anzol): 80% × 1,2 (anzol) = 96% × 1,2 (chuva) = 115% → sempre. Clipe de papel ×0,8 é o contraste
    const m2 = Q.fila(2, [{ n: HOOK, lab: 'ANZOL', val: '96%', de: 80, ate: 96, fmt: pc, fr: 14, at: na(2, 'Anzol') },
      { s: '×', at: na(2, 'A chuva') - 2 }, { lab: 'CHUVA', val: '115%', de: 96, ate: 115, fmt: pc, fr: 14, cor: V, borda: V, at: na(2, 'A chuva') }, { s: '→', at: na(2, 'Passou') - 2 },
      { n: ROD, lab: 'MORDE', val: Q.SIM, cor: V, borda: V, at: na(2, 'morde sempre') }], Q.TOPO, 240);
    Q.esconde(m2, fr(3, 0));

    // 3–6: barra da ESPERA (pesca-espera, pesca-temperatura, pesca-hora-clima). Esperas do código: mínimo 500 · 650 · 1.000; mesma escala (1.000)
    const barra = (k, rot, segs, at, top) => Q.dias(k, rot, segs, at, top);
    const ESC = 1000, seg = (d, cor, t) => [[d, cor, t], [ESC - d, 'transparent', '']];
    // 3: 15 a 29 °C = mínimo
    const m3 = barra(3, '15 A 29 °C · ESPERA', seg(500, V, 'MÍNIMO'), na(3, 'De quinze'), Q.TOPO);
    Q.esconde(m3, fr(4, 0));
    // 4: 0 a 14 °C = 650 → com chuva = mínimo
    const m4a = barra(4, '0 A 14 °C', seg(650, A, ''), na(4, 'aumenta'), Q.TOPO);
    const m4b = barra(4, '0 A 14 °C + CHUVA', seg(500, V, 'MÍNIMO'), na(4, 'a chuva'), Q.TOPO + 128);
    Q.esconde([m4a, m4b], fr(5, 0));
    // 5: horário bom ×1,2 = igual à chuva
    const m5 = Q.fila(5, [chip(5, 'AMANHECER', '4H – 7H', A, na(5, 'quatro')), chip(5, 'FIM DE TARDE', '18H – 21H', A, na(5, 'dezoito')),
      { s: '=', at: na(5, 'dezoito') + 8 }, chip(5, 'CHUVA', '×1,2', V, na(5, 'dezoito') + 10)], Q.TOPO, 230);
    Q.esconde(m5, fr(6, 0));
    // 6: entre 0 e −10 °C: só chuva = 1.000 (igual), chuva + amanhecer = 650
    const m6a = barra(6, '0 A −10 °C + CHUVA', seg(1000, R, ''), na(6, 'só a chuva'), Q.TOPO);
    const m6b = barra(6, '+ CHUVA + AMANHECER', seg(650, A, ''), na(6, 'Chuva no amanhecer'), Q.TOPO + 128);
    Q.esconde([m6a, m6b], fr(7, 0));

    // 7 (pesca-hora-clima): neblina / vento forte → chuva ✕, chance cai (×0,8)
    const m7 = Q.fila(7, [chip(7, 'NEBLINA', '×0,8', R, na(7, 'neblina')), chip(7, 'VENTO FORTE', '×0,8', R, na(7, 'vento')),
      { s: '→', at: na(7, 'a chuva') - 2 }, { lab: 'CHUVA', val: Q.NAO, cor: R, borda: R, at: na(7, 'não conta') }], Q.TOPO, 230);
    Q.esconde(m7, fr(8, 0));

    // 8 (pesca-janela): textos da janela de pesca do jogo (IG_UI PT-BR): "Tempo: Ruim" só com Pesca 6; "Vento: Ruim" só com Pesca 8; antes, "Desconhecido"
    const j8 = (txt, nv, cor, at, top) => Q.linha(8, `<span style="color:${cor}">${txt}</span> <span style="color:#c9c0ad;font-size:26px">· PESCA ${nv}</span>`, at, top);
    const m8a = j8('TEMPO: RUIM', 6, R, na(8, 'neblina'), Q.TOPO + 10);
    const m8b = j8('VENTO: RUIM', 8, R, na(8, 'O vento'), Q.TOPO + 110);
    const m8c = Q.linha(8, '<span style="color:#c9c0ad">ANTES: DESCONHECIDO</span>', na(8, 'Pesca oito') + 6, Q.TOPO + 200);
    Q.esconde([m8a, m8b, m8c], fr(9, 0));

    // 9 (pesca-perto): boia a < 3 quadrados = espera ×3
    const m9 = Q.fila(9, [{ lab: 'BOIA A < 3 QUADRADOS', val: '×3', cor: R, borda: R, at: na(9, 'Boia') }, { s: '→', at: na(9, 'três vezes') - 2 },
      { lab: 'CADA NOVA ESPERA', val: '3×', cor: R, at: na(9, 'três vezes') }], Q.TOPO, 330);
    Q.esconde(m9, fr(10, 0));

    // 10 (pesca-margem): margem = espera ×2 e peixe menor (médio e grande pela metade)
    const m10 = Q.fila(10, [{ lab: 'MARGEM', val: '×2', cor: R, borda: R, at: na(10, 'dobra') }, { s: '→', at: na(10, 'peixe pequeno') - 2 },
      { n: GILL, lab: 'PEQUENO', val: '+', cor: A, at: na(10, 'peixe pequeno') }, { n: BASS, lab: 'GRANDE', val: '÷2', cor: R, at: na(10, 'peixe pequeno') + 4 }], Q.TOPO, 230);
    Q.esconde(m10, na(10, 'Pesca longe') - 1);
    const m10b = Q.linha(10, 'LONGE DA BEIRA ✓', na(10, 'Pesca longe'), Q.TOPO + 40, V);
    Q.esconde(m10b, fr(11, 0));

    // 11 regra prática (A): os três itens que marcam, um por vez
    const m11 = Q.fila(11, [chip(11, 'CHUVA', 'SEM NEBLINA', V, na(11, 'chuva')), { n: HOOK, lab: 'ANZOL', val: Q.SIM, cor: V, borda: V, at: na(11, 'anzol') },
      { n: ROD, lab: 'BOIA', val: 'LONGE', cor: V, borda: V, at: na(11, 'boia longe') }], Q.TOPO, 250);
    Q.esconde(m11, fr(12, 0));
    // 12: chamada falada, sem modal
  },
};
