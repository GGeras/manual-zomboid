// EP 49 — Pesca na chuva (B42.22) — v2 (15/12/2026, roteiro v5). Roteiro: roteiros/ep49-pesca-chuva.md.
// v5 (Bruno 15/12: "mesmas regras do 48: escala, modal, luz, roteiro; pesca é o que o público mais valoriza"): o código do jogo mostrou que a chuva
// também sobe a CHANCE de morder (Bobber.lua attractFish), então "na chuva num dia bom não adianta" caiu; entram anzol, horário, neblina/vento,
// janela de pesca e distância da boia. Fatos (info-validada/pesca.md): pesca-chance, pesca-espera, pesca-temperatura, pesca-hora-clima,
// pesca-janela, pesca-perto, pesca-margem, pesca-anzol. Lugar: o lago novo do Sandbox (assets/sandbox/lago.cena.json, Jose 15/12), píer.
// Modais só pelo kit H.modal: entram na palavra (fr) e saem por Q.esconde (fade de 6 quadros) antes da frase seguinte; ≤2 ao mesmo tempo.
// Ícones do jogo: Item_FishingRod, Item_FishHook, Item_Paperclip, Item_Nails, Item_bobber, Item_AlarmClock, Item_Fish_BassLargemouth, Item_Fish_Bluegill;
// moodles do jogo: Status_Wet (chuva).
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
  T: [0.0, 9.48, 17.01, 24.7, 30.38, 37.06, 43.6, 52.57, 59.94, 67.53, 74.32, 79.13, 86.75], END: 89.86,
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
    const BOIA = 'Item_bobber', CLIPE = 'Item_Paperclip', PREGO = 'Item_Nails', RELOGIO = 'Item_AlarmClock', CHUVA = 'Status_Wet';
    const pc = v => Math.round(v) + '%';
    // v3 (Bruno 15/12: "revise o uso da modal e seus tamanhos; takes vazios podem ter mais informação/exemplo visual"): todo cartão com
    // ícone do jogo (item ou moodle) e largura cheia da faixa; cada fala ganha modal desde o começo (sem trecho vazio); a chuva é sempre o
    // moodle Molhado (Status_Wet), o horário o Despertador (Item_AlarmClock), a boia o ícone Item_bobber.

    // 0 gancho (A, pesca-chance): CHUVA + ANZOL = 100% (na ordem da fala) (o número conta até 100 na palavra "mordida")
    const m0 = Q.fila(0, [{ n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, borda: V, at: na(0, 'chuva') }, { s: '+', at: na(0, 'anzol') - 2 },
      { n: HOOK, lab: 'ANZOL', val: '×1,2', at: na(0, 'anzol') }, { s: '=', at: na(0, 'toda') - 2 },
      { n: ROD, lab: 'MORDIDA', val: '100%', de: 80, ate: 100, fmt: pc, fr: 16, cor: V, borda: V, at: na(0, 'toda') }], Q.TOPO, 260);
    Q.esconde(m0, na(0, 'Mas um') - 1);
    const m0b = Q.fila(0, [{ n: CHUVA, lab: 'BÔNUS DA CHUVA', val: 'UM CLIMA APAGA', cor: R, borda: R, at: na(0, 'Mas um') }], Q.TOPO, 520);
    Q.esconde(m0b, fr(1, 0));

    // 1 (pesca-chance): boia na água → espera → sorteio de 80%
    const m1 = Q.fila(1, [{ n: BOIA, lab: 'BOIA NA ÁGUA', val: 'ESPERA', cor: A, at: na(1, 'boia') }, { s: '→', at: na(1, 'sorteia') - 2 },
      { n: ROD, lab: 'SORTEIO', val: '80%', de: 0, ate: 80, fmt: pc, fr: 16, cor: V, borda: V, at: na(1, 'sorteia') }], Q.TOPO, 340);
    Q.esconde(m1, fr(2, 0));

    // 2 (A, pesca-anzol + pesca-chance): os três anzóis (clipe ×0,8 · pregos ×1 · anzol de verdade ×1,2), depois a conta 80% × 1,2 × 1,2 = 115%
    const m2a = Q.fila(2, [{ n: CLIPE, lab: 'CLIPE', val: '×0,8', cor: R, at: na(2, 'Anzol') }, { n: PREGO, lab: 'PREGOS', val: '×1', cor: A, at: na(2, 'Anzol') + 4 },
      { n: HOOK, lab: 'ANZOL', val: '×1,2', cor: V, borda: V, at: na(2, 'multiplica') }], Q.TOPO, 250);
    Q.esconde(m2a, na(2, 'A chuva') - 1);
    const m2 = Q.fila(2, [{ n: HOOK, lab: 'ANZOL', val: '96%', de: 80, ate: 96, fmt: pc, fr: 10, at: na(2, 'A chuva') },
      { s: '×', at: na(2, 'A chuva') + 4 }, { n: CHUVA, lab: 'CHUVA', val: '115%', de: 96, ate: 115, fmt: pc, fr: 14, cor: V, borda: V, at: na(2, 'por mais') }, { s: '→', at: na(2, 'Passou') - 2 },
      { n: ROD, lab: 'MORDE', val: Q.SIM, cor: V, borda: V, at: na(2, 'morde sempre') }], Q.TOPO, 250);
    Q.esconde(m2, fr(3, 0));

    // 3–6: barra da ESPERA (pesca-espera, pesca-temperatura, pesca-hora-clima), com o Despertador do jogo. Esperas do código: mínimo 500 · 650 · 1.000; mesma escala (1.000)
    const barra = (k, rot, segs, at, top) => Q.dias(k, rot, segs, at, top, RELOGIO);
    const ESC = 1000, seg = (d, cor, t) => [[d, cor, t], [ESC - d, 'transparent', '']];
    // 3: 15 a 29 °C = mínimo
    const m3 = barra(3, 'ESPERA · 15 A 29 °C', seg(500, V, 'MÍNIMO'), na(3, 'mínimo'), Q.TOPO + 20);
    Q.esconde(m3, fr(4, 0));
    // 4: 0 a 14 °C = 650 → com chuva = mínimo
    const m4a = barra(4, '0 A 14 °C', seg(650, A, 'MAIOR'), na(4, 'zero a catorze'), Q.TOPO);
    const m4b = barra(4, '0 A 14 °C + CHUVA', seg(500, V, 'MÍNIMO'), na(4, 'a chuva'), Q.TOPO + 128);
    Q.esconde([m4a, m4b], fr(5, 0));
    // 5: horário bom ×1,2 = igual à chuva
    const m5 = Q.fila(5, [{ n: RELOGIO, lab: 'AMANHECER', val: '4H–7H', cor: A, borda: A, at: na(5, 'quatro') }, { n: RELOGIO, lab: 'FIM DE TARDE', val: '18H–21H', cor: A, borda: A, at: na(5, 'dezoito') },
      { s: '=', at: na(5, 'dezoito') + 8 }, { n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, borda: V, at: na(5, 'dezoito') + 10 }], Q.TOPO, 240);
    const m5a = Q.fila(5, [{ n: RELOGIO, lab: 'HORÁRIO BOM', val: '×1,2', cor: A, borda: A, at: na(5, 'Amanhecer') }, { s: '=', at: na(5, 'valem') }, { n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, borda: V, at: na(5, 'chuva') }], Q.TOPO, 300);
    Q.esconde(m5a, na(5, 'quatro') - 1);
    Q.esconde(m5, fr(6, 0));
    // 6: os dois somam; entre 0 e −10 °C: só chuva = 1.000 (igual), chuva + amanhecer = 650
    const m6s = Q.fila(6, [{ n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, at: na(6, 'os dois') }, { s: '+', at: na(6, 'somam') - 2 }, { n: RELOGIO, lab: 'HORÁRIO', val: '×1,2', cor: A, at: na(6, 'somam') }], Q.TOPO, 300);
    Q.esconde(m6s, na(6, 'zero e menos dez') - 1);
    const m6a = barra(6, '0 A −10 °C + CHUVA', seg(1000, R, 'IGUAL'), na(6, 'zero e menos dez'), Q.TOPO);
    const m6b = barra(6, '+ CHUVA + AMANHECER', seg(650, A, 'MENOR'), na(6, 'Chuva no amanhecer'), Q.TOPO + 128);
    Q.esconde([m6a, m6b], fr(7, 0));

    // 7 (pesca-hora-clima + pesca-chance): neblina / vento forte → chuva ✕; a chance cai: 80% × 0,8 × 1,2 (anzol) = 77% (dia bom, cardume normal)
    const m7 = Q.fila(7, [{ lab: 'NEBLINA', val: '×0,8', cor: R, borda: R, at: na(7, 'neblina') }, { lab: 'VENTO FORTE', val: '×0,8', cor: R, borda: R, at: na(7, 'vento') },
      { s: '→', at: na(7, 'a chuva') - 2 }, { n: CHUVA, lab: 'CHUVA', val: Q.NAO, cor: R, borda: R, at: na(7, 'não conta') }], Q.TOPO + 20, 250);
    Q.esconde(m7, na(7, 'chance de morder') - 1);
    const m7b = Q.fila(7, [{ n: ROD, lab: 'CHANCE DE MORDER', val: '77%', de: 115, ate: 77, fmt: pc, fr: 18, cor: R, borda: R, at: na(7, 'chance de morder') }], Q.TOPO, 420);
    Q.esconde(m7b, fr(8, 0));

    // 8 (pesca-janela): linhas da janela de pesca do jogo (IG_UI PT-BR): "Tempo: Ruim" só com Pesca 6; "Vento: Ruim" só com Pesca 8; antes, "Desconhecido"
    const m8 = Q.fila(8, [{ n: ROD, lab: 'PESCA 6', val: 'TEMPO: RUIM', cor: R, borda: R, at: na(8, 'neblina') }, { n: ROD, lab: 'PESCA 8', val: 'VENTO: RUIM', cor: R, borda: R, at: na(8, 'O vento') }], Q.TOPO, 360);
    Q.esconde(m8, na(8, 'Pesca oito') + 10);
    const m8c = Q.fila(8, [{ n: ROD, lab: 'ANTES', val: 'DESCONHECIDO', at: na(8, 'Pesca oito') + 10 }], Q.TOPO, 420);
    Q.esconde(m8c, fr(9, 0));

    // 9 (pesca-perto): boia a < 3 quadrados = cada nova espera ×3
    const m9 = Q.fila(9, [{ n: BOIA, lab: 'BOIA < 3 QUADRADOS', val: 'PERTO', cor: R, borda: R, at: na(9, 'Boia') }, { s: '→', at: na(9, 'três vezes') - 2 },
      { n: RELOGIO, lab: 'CADA NOVA ESPERA', val: '×3', cor: R, borda: R, at: na(9, 'três vezes') }], Q.TOPO, 340);
    Q.esconde(m9, fr(10, 0));

    // 10 (pesca-margem): margem = espera ×2 e peixe menor (médio e grande pela metade)
    const m10 = Q.fila(10, [{ n: RELOGIO, lab: 'MARGEM', val: '×2', cor: R, borda: R, at: na(10, 'dobra') }, { s: '→', at: na(10, 'peixe pequeno') - 2 },
      { n: GILL, lab: 'PEQUENO', val: '+', cor: A, at: na(10, 'peixe pequeno') }, { n: BASS, lab: 'GRANDE', val: '÷2', cor: R, at: na(10, 'peixe pequeno') + 4 }], Q.TOPO, 240);
    Q.esconde(m10, na(10, 'Pesca longe') - 1);
    const m10b = Q.fila(10, [{ n: BOIA, lab: 'LONGE DA BEIRA', val: Q.SIM, cor: V, borda: V, at: na(10, 'Pesca longe') }], Q.TOPO, 420);
    Q.esconde(m10b, fr(11, 0));

    // 11 regra prática (A): os três itens que marcam, um por vez
    const m11 = Q.fila(11, [{ n: CHUVA, lab: 'CHUVA', val: 'SEM NEBLINA', cor: V, borda: V, at: na(11, 'chuva') }, { n: HOOK, lab: 'ANZOL', val: Q.SIM, cor: V, borda: V, at: na(11, 'anzol') },
      { n: BOIA, lab: 'BOIA', val: 'LONGE', cor: V, borda: V, at: na(11, 'boia longe') }], Q.TOPO, 260);
    Q.esconde(m11, fr(12, 0));
    // 12: chamada falada, sem modal
  },
};
