// EP 47 — Corte Ruim (B42.22) — FINAL v2 (14/12/2026: modais no padrão default H.modal, o do EP46; só as modais mudaram). Roteiro v2: qual animal treina Abate mais rápido (roteiros/ep47-corte-ruim.md).
// Lugar: pátio do couro/abate do EP39 (patioAbate). Fatos: info-validada/abate.md. Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ABATE</b>';
const TXT = [
  "Abate zero: toda carne sai Corte Ruim. E o animal que você esquarteja decide quanto tempo isso dura.",
  "Cada pedaço tirado dá experiência de Abate. Mas cada animal paga um valor diferente.",
  "Vaca, touro e cervo: vinte e cinco por pedaço.",
  "Porco e bezerro: dezoito. Ovelha e carneiro: dez.",
  "Galinha e coelho: só sete. E o frango sai inteiro: nem tem Corte Nobre.",
  "E o bicho grande dá mais pedaços: só de base, a vaca dá de dez a dezoito bifes.",
  "Na mesma espécie, o maior e mais carnudo dá mais carne, e cada pedaço mata mais fome.",
  "Ele também tem mais chance de Corte Nobre. Mas com Abate zero, essa chance é zero.",
  "Então treine no rebanho comum. O maior e mais carnudo, guarde pra quando o nível subir.",
  "Qual bicho você esquarteja primeiro? Manda pra quem ainda treina na galinha.",
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 6.88, 11.81, 15.01, 18.82, 23.43, 28.33, 34.21, 38.71, 43.33], END: 46.68,
  scenes: Array.from({ length: 10 }, (_, k) => ({ at: k, lab: k > 0 && k < 9 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'ABATE 0', b: 'CORTE RUIM' },
    { i: 1, a: 'CADA ANIMAL', b: 'PAGA UM XP', col: 'bone', size: 100 },
    { i: 2, a: 'OS GRANDES', b: '25 XP', col: 'green' },
    { i: 3, a: 'OS MÉDIOS', b: '18 E 10', col: 'yellow' },
    { i: 4, a: 'OS PEQUENOS', b: 'SÓ 7', col: 'red', size: 100 },
    { i: 5, a: 'BICHO GRANDE', b: 'MAIS PEDAÇOS', col: 'bone', size: 100 },
    { i: 6, a: 'MAIOR', b: 'MATA MAIS FOME', col: 'green', size: 100 },
    { i: 7, a: 'CORTE NOBRE', b: 'NO ZERO: 0' },
    { i: 8, a: 'TREINE', b: 'NO COMUM', col: 'green' },
    { i: 9, a: 'QUAL BICHO', b: 'PRIMEIRO?', col: 'bone' },
  ],
  extras(H) {
    // modais no padrão default (H.modal do ep-core.js, o do EP46; 14/12): faixa y 1285–1545, cartão, fileira centrada, linha, barra, selo
    const Q = H.modal, { fr, V, A, R } = Q;
    const na = (i, frag) => { const t = TXT[i]; return fr(i, Math.max(0, t.indexOf(frag)) / t.length); };   // quadro em que a voz chega à palavra
    const VACA = 'Item_CowBlack_Dead', TOURO = 'Item_CowBlackMale_Dead', BIFE = 'Base.Steak';
    // 0: Abate zero → toda carne Corte Ruim
    Q.fila(0, [{ lab: 'ABATE', val: '0', cor: R, borda: R, at: na(0, 'Abate zero') }, { s: '→', at: na(0, 'Corte Ruim') - 2 },
      { n: BIFE, lab: 'BIFE', val: 'CORTE RUIM', cor: R, borda: R, at: na(0, 'Corte Ruim') }], Q.TOPO, 330);
    // 1: o processo — esquartejar → pedaço → XP de Abate
    Q.fila(1, [{ n: 'Base.HuntingKnife', lab: 'ESQUARTEJAR', at: na(1, 'Cada pedaço') }, { s: '→', at: na(1, 'pedaço tirado') - 2 },
      { n: BIFE, lab: 'PEDAÇO', at: na(1, 'pedaço tirado') }, { s: '→', at: na(1, 'experiência') - 2 },
      { lab: 'ABATE', val: '+XP', cor: V, borda: V, at: na(1, 'experiência') }]);
    // 2–4: o ícone do jogo de cada animal citado, na palavra, com o XP por pedaço (a placa no mundo repete o valor sobre o corpo)
    const bichos = (k, lista, cor) => Q.fila(k, lista.map(([n, lab, w, val]) => ({ n, lab, val, cor, at: na(k, w) })));
    bichos(2, [[VACA, 'VACA', 'Vaca', '25 XP'], [TOURO, 'TOURO', 'touro', '25 XP'], ['Item_DeerMale_Dead', 'CERVO MACHO', 'cervo', '25 XP']], V);
    bichos(3, [['Item_PigPink_Dead', 'PORCO', 'Porco', '18 XP'], ['Item_CowBlack_Calf_Dead', 'BEZERRO', 'bezerro', '18 XP'], ['Item_SheepWhite_Dead', 'OVELHA', 'Ovelha', '10 XP']], A);
    bichos(4, [['Item_Chicken_HenBrown_Dead', 'GALINHA', 'Galinha', '7 XP'], ['Item_RabbitDead', 'COELHO MACHO', 'coelho', '7 XP'], ['Base.ChickenWhole', 'FRANGO (INTEIRO)', 'frango', 'SEM CORTES']], R);
    // 5: a vaca dá mais pedaços — de base, 10 a 18 bifes
    Q.fila(5, [{ n: VACA, lab: 'VACA', at: na(5, 'só de base') }, { s: '→', at: na(5, 'dez a dezoito') - 2 },
      { n: BIFE, lab: 'BIFES (BASE)', val: '10–18', cor: V, borda: V, at: na(5, 'dez a dezoito') }], Q.TOPO, 330);
    // 6: na mesma espécie, o maior dá mais carne (sem escala) e cada pedaço mata mais fome
    Q.fila(6, [{ n: TOURO, lab: 'MENOR', val: 'MENOS CARNE', cor: A, at: na(6, 'o maior') }, { s: '→', at: na(6, 'o maior') + 6 },
      { n: TOURO, lab: 'MAIOR', val: 'MAIS CARNE', cor: V, borda: V, at: na(6, 'o maior') + 8 }], 1285, 330);
    Q.linha(6, `CADA PEDAÇO <span style="color:${V}">MATA MAIS FOME</span>`, na(6, 'cada pedaço'), 1488);
    // 7: chance de Corte Nobre no zero
    Q.dias(7, `CORTE NOBRE · <span style="color:${R}">ABATE 0</span>`, [[1, R, ''], [99, 'rgba(0,0,0,0)', '']], na(7, 'Mas com'), 1290, BIFE);
    Q.selo(7, 'CHANCE: 0', na(7, 'é zero'), 1440);
    // 8: conselho — agora o rebanho comum, depois o maior
    Q.fila(8, [{ n: VACA, lab: 'REBANHO COMUM', val: 'TREINE AGORA', cor: V, borda: V, at: na(8, 'rebanho comum') }, { s: '→', at: na(8, 'O maior') - 2 },
      { n: TOURO, lab: 'O MAIOR', val: 'COM NÍVEL', cor: A, at: na(8, 'O maior') }], Q.TOPO, 330);
    // 9: chamada
    Q.fila(9, [{ n: 'Item_Chicken_HenBrown_Dead', lab: 'GALINHA', val: '7 XP', cor: R, borda: R, at: fr(9, .1) }], 1295, 260).forEach(id => { document.getElementById(id).style.left = '60px'; });
    Q.caixa(9, 'MANDA PRA QUEM<br>TREINA NA GALINHA', na(9, 'Manda'), 'left:340px;top:1330px;width:600px;padding:18px 16px;font-size:34px;line-height:1.3');
  },
};
