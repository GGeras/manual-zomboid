// EP 57 — A isca some: qual armadilha guarda a isca (B42.22). Roteiro: roteiros/ep57-isca-some.md (v2).
// Fatos (info-validada/): arm-isca-dia, arm-isca-some, arm-presas, arm-isca-fresca, arm-isca-dura, arm-isca-certa, arm-vivo, arm-receitas.
// Modais só pelo kit H.modal (Q.bloco / Q.receita / Q.ficha): entram na palavra (E.PAL) e saem por Q.esconde na fala seguinte.
const LAB = 'PROJECT ZOMBOID · <b>ARMADILHAS</b>';
const TXT = [
  "Sua isca some sem bicho nenhum. No Laço, em sete de cada dez dias.",
  "É sorteio por hora: no Laço, uma em vinte. Então, o que guarda a isca?",
  "Caixa e Gravetos, uma em vinte e cinco: perdem um pouco menos.",
  "A campeã é a Ratoeira: perde em só um de cada três dias.",
  "Mas só pega rato e camundongo.",
  "Pro coelho, sobra a Gaiola: uma em trinta, e ainda perde mais da metade.",
  "E a isca ainda envelhece lá dentro: velha, não pega nada.",
  "Alface e pão: três dias.",
  "Cereal, amendoim e manteiga de amendoim nunca estragam.",
  "Só que coelho e guaxinim recusam as três.",
  "Pra eles, a que mais dura é a batata: vinte e oito dias.",
  "Pega um pouco menos que a cenoura, mas dura muito mais.",
  "E as três que nunca estragam? São a isca do esquilo.",
  "A Gaiola: cinco arames, alicate e Armadilhas três.",
  "Então: Gaiola com batata pro coelho, manteiga de amendoim pro esquilo.",
  "Que isca você usava? Manda pra quem arma Laço com cenoura.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [.6, .9, .5, .5, .8, .9, .5, .9, .9, .6, .5, .6, .9, .6, .6, .5],
  T: [0.0, 5.17, 10.91, 16.25, 20.67, 23.37, 30.7, 36.26, 39.14, 44.92, 48.83, 53.54, 57.76, 62.21, 67.37, 73.11], END: 78.03,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.18, 0.47, 0.85, 1.26, 1.35, 1.72, 2.25, 2.44, 2.7, 2.98, 3.29, 3.6, 3.95, 4.22], [0.3, 0.49, 0.92, 1.03, 1.45, 1.59, 2.2, 2.54, 2.8, 3.46, 3.87, 4.02, 4.15, 4.54, 4.63], [0.31, 0.92, 1.1, 2.11, 2.6, 2.85, 3.19, 3.41, 3.72, 4.12, 4.22, 4.58], [0.51, 0.68, 1.16, 1.25, 1.38, 1.85, 2.33, 2.48, 2.81, 3.0, 3.17, 3.57, 3.83], [0.3, 0.51, 0.61, 0.94, 1.33, 1.51], [0.27, 0.51, 1.2, 1.56, 1.68, 2.88, 3.44, 3.72, 4.56, 5.06, 5.35, 5.69, 5.78, 6.06], [0.42, 0.82, 0.91, 1.43, 1.96, 2.77, 3.15, 3.5, 3.84, 4.19, 4.62], [0.29, 0.88, 1.08, 1.43, 1.69], [0.34, 0.64, 1.12, 1.33, 2.29, 2.49, 3.24, 4.01], [0.26, 0.68, 0.9, 1.18, 1.4, 2.21, 2.9, 2.97], [0.48, 0.67, 1.01, 1.11, 1.32, 1.47, 1.89, 2.31, 2.6, 3.24, 3.55, 3.77, 4.15], [0.3, 0.79, 0.87, 1.19, 1.58, 1.61, 1.88, 2.7, 2.76, 3.15, 3.59], [0.31, 0.51, 0.73, 0.77, 1.08, 1.36, 2.11, 2.16, 2.46, 2.88, 3.04], [0.5, 0.66, 1.1, 1.55, 2.56, 3.28, 3.49, 4.31], [0.3, 0.81, 1.16, 1.24, 2.23, 2.39, 3.33, 3.84, 3.97, 4.49, 4.61], [0.29, 0.53, 0.7, 0.98, 1.91, 2.36, 2.58, 3.0, 3.18, 3.68, 3.78]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'A ISCA SOME', b: 'SEM BICHO NENHUM', col: 'red', size: 92 },
    { i: 1, a: 'SORTEIO', b: 'POR HORA', col: 'yellow', size: 100 },
    { i: 2, a: 'CAIXA E GRAVETOS', b: '1 EM 25', col: 'bone', size: 88 },
    { i: 3, a: 'A CAMPEÃ', b: 'RATOEIRA', col: 'green', size: 100 },
    { i: 4, a: 'MAS SÓ PEGA', b: 'RATO', col: 'yellow', size: 100 },
    { i: 5, a: 'PRO COELHO', b: 'GAIOLA', col: 'yellow', size: 100 },
    { i: 6, a: 'ISCA VELHA', b: 'NÃO PEGA NADA', col: 'red', size: 96 },
    { i: 7, a: 'ALFACE E PÃO', b: '3 DIAS', col: 'red', size: 100 },
    { i: 8, a: 'NUNCA', b: 'ESTRAGAM', col: 'green', size: 100 },
    { i: 9, a: 'COELHO RECUSA', b: 'AS TRÊS', col: 'red', size: 96 },
    { i: 10, a: 'BATATA', b: '28 DIAS', col: 'green', size: 100 },
    { i: 11, a: 'PEGA MENOS', b: 'DURA MUITO MAIS', col: 'green', size: 92 },
    { i: 12, a: 'AS TRÊS?', b: 'ISCA DO ESQUILO', col: 'bone', size: 96 },
    { i: 13, a: 'A GAIOLA', b: 'ARMADILHAS 3', col: 'bone', size: 100 },
    { i: 14, a: 'GAIOLA + BATATA', b: 'PRO COELHO', col: 'green', size: 92 },
    { i: 15, a: 'QUE ISCA', b: 'VOCÊ USAVA?', col: 'bone', size: 100 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const LACO = 'Base.TrapSnare', CAIXA = 'Base.TrapBox', GRAV = 'Base.TrapStick', GAIOLA = 'Base.TrapCage', RATOEIRA = 'Base.TrapMouse';
    const RELOGIO = 'Base.Pocketwatch', CENOURA = 'Base.Carrots', BATATA = 'Base.Potato', CEREAL = 'Base.Cereal', AMEND = 'Base.Peanuts', MANT = 'Base.PeanutButter';
    const ALFACE = 'Base.Lettuce', PAO = 'Base.Bread', ARAME = 'Base.Wire', ALICATE = 'Base.Pliers', ESQUILO = 'Base.DeadSquirrel';
    const COELHO = 'Item_Rabbit', GUAX = 'Item_Raccoon', RATO = 'Item_Rat', CAMUND = 'Item_Mouse', VELHA = 'Item_LettuceRotten';
    const b = (k, h, linhas) => { const p = linhas[0], a = p.cel ? p.cel.find(c => !c.s).at : p.at; if (a != null) h.at = Math.max(h.at, a - 4); return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia: o quadro entra junto do 1º item
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 · nível A: a perda do vídeo
    tira(0, b(0, { n: LACO, titulo: 'LAÇO · 1 DIA SEM CAPTURA', cor: R, tag: 'ISCA', at: ini(0) + 4 }, [
      { cel: [{ n: LACO, lab: 'A ISCA SOME', val: '~7 EM 10', cor: R, borda: R, at: na(0, 'sete') }], max: 420 },
      { frase: 'SEM BICHO NENHUM', cor: R, at: na(0, 'dez') + 4 }]));
    // T1 · sorteio por hora (abre a pergunta)
    tira(1, b(1, { n: RELOGIO, titulo: 'SORTEIO A CADA HORA', cor: A, at: ini(1) }, [
      { cel: [{ n: RELOGIO, lab: 'CADA HORA', val: '1 SORTEIO', at: na(1, 'por hora') }, { s: '→', at: na(1, 'no Laço') },
        { n: LACO, lab: 'LAÇO', val: '1 EM 20', cor: R, borda: R, at: na(1, 'uma em') }] }]));
    // T2 · caixa e gravetos ao lado do laço
    tira(2, b(2, { n: RELOGIO, titulo: 'CHANCE DE SUMIR POR HORA', cor: B, at: ini(2) }, [
      { cel: [{ n: LACO, lab: 'LAÇO', val: '1 EM 20', cor: R, at: ini(2) + 4 },
        { n: CAIXA, lab: 'CAIXA', val: '1 EM 25', cor: A, borda: A, at: na(2, 'uma em') }, { n: GRAV, lab: 'GRAVETOS', val: '1 EM 25', cor: A, borda: A, at: na(2, 'uma em') + 4 }] }]));
    // T3 · ranking por dia: a ratoeira acende
    tira(3, b(3, { n: RATOEIRA, titulo: 'ISCA SOME EM 1 DIA', cor: V, at: ini(3) }, [
      { cel: [{ n: LACO, lab: 'LAÇO', val: '~7 EM 10', cor: R, at: ini(3) + 4 }, { n: CAIXA, lab: 'CAIXA', val: '~6 EM 10', cor: A, at: ini(3) + 10 },
        { n: RATOEIRA, lab: 'RATOEIRA', val: '~3 EM 10', cor: V, borda: V, at: na(3, 'campeã') }] }]));
    // T4 · só rato e camundongo
    tira(4, b(4, { n: RATOEIRA, titulo: 'RATOEIRA PEGA', cor: A, at: ini(4) }, [
      { cel: [{ n: RATO, lab: 'RATO', val: '✓', cor: V, borda: V, at: na(4, 'rato') }, { n: CAMUND, lab: 'CAMUNDONGO', val: '✓', cor: V, borda: V, at: na(4, 'camundongo') },
        { n: COELHO, lab: 'COELHO', val: '✕', cor: R, borda: R, at: na(4, 'camundongo') + 10 }] }]));
    // T5 · gaiola: por hora → por dia
    tira(5, b(5, { n: GAIOLA, titulo: 'GAIOLA', cor: A, tag: 'COELHO', at: ini(5) }, [
      { cel: [{ n: RELOGIO, lab: 'POR HORA', val: '1 EM 30', cor: A, at: na(5, 'uma em') }, { s: '→', at: na(5, 'e ainda') },
        { n: GAIOLA, lab: 'SOME EM 1 DIA', val: '~5,5 EM 10', cor: R, borda: R, at: na(5, 'mais da') }] }]));
    // T6 · a isca envelhece 1 por dia
    tira(6, b(6, { n: VELHA, titulo: 'ISCA NA ARMADILHA', cor: R, at: ini(6) }, [
      { barra: [[30, V, 'FRESCA'], [25, A, ''], [20, '#b5651d', ''], [25, R, 'VELHA']], rot: '1 POR DIA', at: na(6, 'envelhece') },
      { frase: 'VELHA = NÃO PEGA NADA', cor: R, at: na(6, 'velha') }]));
    // T7 · alface e pão
    tira(7, b(7, { n: VELHA, titulo: 'DURA FRESCA', cor: R, at: ini(7) }, [
      { cel: [{ n: ALFACE, lab: 'ALFACE', val: '3 DIAS', cor: R, borda: R, at: na(7, 'Alface') }, { n: PAO, lab: 'PÃO', val: '3 DIAS', cor: R, borda: R, at: na(7, 'pão') }], max: 300 }]));
    // T8 · as três que não estragam
    tira(8, b(8, { n: CEREAL, titulo: 'NUNCA ESTRAGAM', cor: V, at: ini(8) }, [
      { cel: [{ n: CEREAL, lab: 'CEREAL', at: na(8, 'Cereal') }, { n: AMEND, lab: 'AMENDOINS', at: na(8, 'amendoim') }, { n: MANT, lab: 'MANTEIGA DE AMENDOIM', at: na(8, 'manteiga') }] }]));
    // T9 · nível A: a virada (capa)
    tira(9, b(9, { n: COELHO, titulo: 'RECUSAM AS TRÊS', cor: R, tag: 'VIRADA', at: ini(9) }, [
      { cel: [{ n: COELHO, lab: 'COELHO', at: na(9, 'coelho') }, { n: GUAX, lab: 'GUAXINIM', at: na(9, 'guaxinim') }, { s: '✕', cor: R, at: na(9, 'recusam') },
        { n: CEREAL, lab: 'CEREAL', borda: R, at: na(9, 'recusam') + 3 }, { n: AMEND, lab: 'AMENDOINS', borda: R, at: na(9, 'recusam') + 6 }, { n: MANT, lab: 'MANTEIGA', borda: R, at: na(9, 'recusam') + 9 }] }]));
    // T10 · a batata
    tira(10, b(10, { n: BATATA, titulo: 'PRA COELHO E GUAXINIM', cor: V, at: ini(10) }, [
      { cel: [{ n: BATATA, lab: 'BATATA DURA', val: '28 DIAS', cor: V, borda: V, at: na(10, 'batata'), de: 0, ate: 28, fmt: v => Math.round(v) + ' DIAS' }], max: 420 }]));
    // T11 · batata × cenoura: chance sem número; os dias na mesma escala
    tira(11, b(11, { n: BATATA, titulo: 'BATATA × CENOURA', cor: V, at: ini(11) }, [
      { barra: [[28, V, '28 DIAS']], rot: 'BATATA', n: BATATA, at: na(11, 'mas dura') },
      { barra: [[6, A, '6'], [22, 'transparent', '']], rot: 'CENOURA', n: CENOURA, at: na(11, 'muito') }]));
    Q.ficha(11, { n: CENOURA, lab: 'PEGA MAIS', val: 'CENOURA', cor: A, at: na(11, 'Pega'), ate: fr(12, 0) });
    // T12 · as três são do esquilo
    tira(12, b(12, { n: ESQUILO, titulo: 'ISCA DO ESQUILO', cor: B, at: ini(12) }, [
      { cel: [{ n: MANT, lab: 'MANTEIGA DE AMENDOIM', at: na(12, 'São') }, { n: CEREAL, lab: 'CEREAL', at: na(12, 'São') + 4 }, { n: AMEND, lab: 'AMENDOINS', at: na(12, 'São') + 8 }] }]));
    // T13 · receita da Gaiola (lateral) + bloco
    Q.receita(13, { ing: [[ARAME, 5, 'ARAMES']], res: GAIOLA, nome: 'ARMADILHA<br>DE GAIOLA', req: ['ALICATE', 'ARMADILHAS 3'], at: na(13, 'cinco'), ate: fr(14, 0) });
    tira(13, b(13, { n: GAIOLA, titulo: 'ARMADILHA DE GAIOLA', cor: V, at: ini(13) }, [
      { cel: [{ n: ARAME, lab: 'ARAME', val: '×5', at: na(13, 'cinco') }, { s: '+', at: na(13, 'alicate') }, { n: ALICATE, lab: 'ALICATE', at: na(13, 'alicate') },
        { s: '+', at: na(13, 'Armadilhas') }, { n: GAIOLA, lab: 'ARMADILHAS', val: '3', cor: V, borda: V, at: na(13, 'Armadilhas') }] }]));
    // T14 · regra prática
    b(14, { n: GAIOLA, titulo: 'REGRA · NA GAIOLA', cor: V, at: ini(14) }, [
      { cel: [{ n: BATATA, lab: 'COELHO', val: 'BATATA', cor: V, borda: V, at: na(14, 'batata') }, { n: MANT, lab: 'ESQUILO', val: 'MANTEIGA', cor: V, borda: V, at: na(14, 'manteiga') }], max: 320 }]);
    // T15 · sem modal: a pergunta fica sozinha
  },
};
