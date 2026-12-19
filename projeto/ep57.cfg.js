// EP 57 — A isca some: qual armadilha guarda a isca (B42.22). Roteiro: roteiros/ep57-isca-some.md (v3 curta, ≤65 s).
// Fatos (info-validada/): arm-isca-dia, arm-isca-some, arm-presas, arm-isca-fresca, arm-isca-dura, arm-isca-certa, arm-vivo, arm-receitas.
// Modais só pelo kit H.modal (Q.bloco / Q.receita / Q.ficha): entram na palavra (E.PAL) e saem por Q.esconde na fala seguinte.
const LAB = 'PROJECT ZOMBOID · <b>ARMADILHAS</b>';
const TXT = [
  "Sua isca some da armadilha mesmo sem bicho nenhum: no Laço, isso acontece em sete de cada dez dias.",
  "Primeiro, o básico: a cada hora sem bicho, o jogo sorteia se a isca some. Então, qual armadilha guarda a isca?",
  "A Caixa e a de Gravetos perdem um pouco menos que o Laço.",
  "A campeã é a Ratoeira: perde em só um de cada três dias, mas só pega rato e camundongo.",
  "Pro coelho, a melhor é a Gaiola, mas ainda perde a isca em mais da metade dos dias.",
  "Agora, o segundo problema: a isca só funciona fresca, e ela envelhece lá dentro. Isca velha não pega nada.",
  "Alface e pão duram só três dias. Já Cereal, amendoim e manteiga de amendoim não estragam nunca.",
  "Agora, o detalhe que pega muita gente: coelho e guaxinim recusam essas três.",
  "Pra eles, a isca que mais dura é a batata: vinte e oito dias.",
  "Pega um pouco menos bicho que a cenoura, mas dura muito mais.",
  "E as três que nunca estragam? São a isca do esquilo.",
  "Resumindo: Gaiola com batata pro coelho, e manteiga de amendoim pro esquilo.",
  "Que isca você usava? Manda pra quem arma Laço com cenoura.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.0, 0.8, 0.8, 0.8, 1.2, 0.8, 1.2, 0.8, 0.8, 0.8, 1.2, 0.8, 0.5],
  T: [0.0, 8.21, 17.05, 21.77, 27.6, 34.67, 44.77, 54.27, 61.15, 66.69, 71.58, 76.33, 82.85], END: 87.77,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.03, 0.38, 0.71, 1.11, 1.35, 2.4, 2.9, 3.08, 3.37, 4.12, 4.36, 4.8, 5.12, 5.91, 6.13, 6.47, 6.65, 7.04, 7.16], [0.4, 0.8, 0.92, 1.54, 1.78, 2.28, 2.62, 2.63, 3.23, 3.35, 3.77, 4.19, 4.39, 4.52, 4.99, 5.34, 6.05, 6.22, 7.13, 7.59, 7.67], [0.29, 0.52, 0.93, 1.11, 1.31, 1.48, 2.01, 2.34, 2.55, 2.87, 3.33, 3.36, 3.61], [0.43, 0.58, 1.01, 1.07, 1.21, 1.68, 2.0, 2.14, 2.27, 2.38, 2.54, 2.94, 3.18, 3.2, 3.53, 3.53, 3.96, 4.23, 4.44], [0.27, 0.34, 0.68, 1.03, 1.62, 1.77, 1.98, 2.67, 2.96, 3.35, 3.68, 3.92, 4.37, 4.48, 4.77, 4.87, 5.36, 5.57], [0.29, 1.08, 1.3, 1.7, 2.74, 2.98, 3.42, 3.67, 4.36, 5.34, 5.75, 6.47, 7.2, 7.39, 8.05, 8.42, 8.66, 8.82, 9.15], [0.28, 0.91, 1.1, 1.31, 1.86, 2.16, 2.35, 3.18, 3.48, 3.81, 4.45, 5.01, 5.68, 5.84, 6.78, 6.94, 7.79], [0.29, 1.13, 1.26, 1.83, 2.04, 2.23, 2.6, 3.34, 3.84, 4.03, 4.86, 5.47, 5.94], [0.49, 0.73, 1.1, 1.17, 1.6, 1.83, 1.98, 2.59, 2.82, 3.13, 3.77, 4.07, 4.32, 4.68], [0.29, 0.55, 0.82, 1.14, 1.5, 1.76, 1.89, 2.13, 2.78, 3.1, 3.36, 3.72], [0.31, 0.51, 0.74, 0.76, 1.08, 1.37, 2.17, 2.47, 2.65, 2.89, 3.05], [0.33, 1.15, 1.55, 1.66, 2.72, 3.01, 3.74, 3.89, 4.37, 4.52, 5.09, 5.18], [0.29, 0.54, 0.7, 0.98, 1.9, 2.17, 2.36, 2.56, 3.08, 3.47, 3.62]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'A ISCA SOME', b: 'SEM BICHO NENHUM', col: 'red', size: 92 },
    { i: 1, a: 'QUAL GUARDA', b: 'A ISCA?', col: 'yellow', size: 100 },
    { i: 2, a: 'CAIXA E GRAVETOS', b: '1 EM 25', col: 'bone', size: 88 },
    { i: 3, a: 'A CAMPEÃ', b: 'RATOEIRA', col: 'green', size: 100 },
    { i: 4, a: 'PRO COELHO', b: 'GAIOLA', col: 'yellow', size: 100 },
    { i: 5, a: 'ISCA VELHA', b: 'NÃO PEGA NADA', col: 'red', size: 96 },
    { i: 6, a: 'NUNCA', b: 'ESTRAGAM', col: 'green', size: 100 },
    { i: 7, a: 'COELHO RECUSA', b: 'AS TRÊS', col: 'red', size: 96 },
    { i: 8, a: 'BATATA', b: '28 DIAS', col: 'green', size: 100 },
    { i: 9, a: 'PEGA MENOS', b: 'DURA MUITO MAIS', col: 'green', size: 92 },
    { i: 10, a: 'AS TRÊS?', b: 'ISCA DO ESQUILO', col: 'bone', size: 96 },
    { i: 11, a: 'GAIOLA + BATATA', b: 'PRO COELHO', col: 'green', size: 92 },
    { i: 12, a: 'QUE ISCA', b: 'VOCÊ USAVA?', col: 'bone', size: 100 },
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
    // T1 · a pergunta, com o sorteio por hora do Laço (era a T1 falada da v2)
    tira(1, b(1, { n: RELOGIO, titulo: 'SORTEIO A CADA HORA', cor: A, at: ini(1) }, [
      { cel: [{ n: RELOGIO, lab: 'CADA HORA', val: '1 SORTEIO', at: ini(1) + 2 }, { s: '→', at: na(1, 'armadilha') },
        { n: LACO, lab: 'LAÇO', val: '1 EM 20', cor: R, borda: R, at: na(1, 'armadilha') + 4 }] }]));
    // T2 · caixa e gravetos ao lado do laço
    tira(2, b(2, { n: RELOGIO, titulo: 'CHANCE DE SUMIR POR HORA', cor: B, at: ini(2) }, [
      { cel: [{ n: LACO, lab: 'LAÇO', val: '1 EM 20', cor: R, at: ini(2) + 2 },
        { n: CAIXA, lab: 'CAIXA', val: '1 EM 25', cor: A, borda: A, at: na(2, 'Caixa') + 4 }, { n: GRAV, lab: 'GRAVETOS', val: '1 EM 25', cor: A, borda: A, at: na(2, 'Gravetos') }] }]));
    // T3 · a ratoeira campeã, mas só rato e camundongo (T3 + T4 da v2)
    tira(3, b(3, { n: RATOEIRA, titulo: 'RATOEIRA · ISCA SOME EM 1 DIA', cor: V, at: ini(3) }, [
      { cel: [{ n: RATOEIRA, lab: 'RATOEIRA', val: '~3 EM 10', cor: V, borda: V, at: na(3, 'campeã') }, { s: '·', at: na(3, 'mas') },
        { n: RATO, lab: 'RATO', val: '✓', cor: V, at: na(3, 'rato') }, { n: CAMUND, lab: 'CAMUNDONGO', val: '✓', cor: V, at: na(3, 'camundongo') }] }]));
    // T4 · gaiola: por hora → por dia
    tira(4, b(4, { n: GAIOLA, titulo: 'GAIOLA', cor: A, tag: 'COELHO', at: ini(4) }, [
      { cel: [{ n: RELOGIO, lab: 'POR HORA', val: '1 EM 30', cor: A, at: na(4, 'Gaiola') }, { s: '→', at: na(4, 'ainda') },
        { n: GAIOLA, lab: 'SOME EM 1 DIA', val: '~5,5 EM 10', cor: R, borda: R, at: na(4, 'mais da') }] }]));
    // T5 · a isca envelhece 1 por dia; alface e pão (T7 da v2) em ficha lateral
    tira(5, b(5, { n: VELHA, titulo: 'ISCA NA ARMADILHA', cor: R, at: ini(5) }, [
      { barra: [[30, V, 'FRESCA'], [25, A, ''], [20, '#b5651d', ''], [25, R, 'VELHA']], rot: '1 POR DIA', at: na(5, 'envelhece') },
      { frase: 'VELHA = NÃO PEGA NADA', cor: R, at: na(5, 'velha') }]));
    // T6 · as três que não estragam
    Q.ficha(6, { n: ALFACE, lab: 'ALFACE E PÃO', val: '3 DIAS', cor: R, at: na(6, 'Alface'), ate: fr(7, 0) });   // 19/12: a fala 6 é que cita alface e pão (a ficha estava na 5)
    tira(6, b(6, { n: CEREAL, titulo: 'NUNCA ESTRAGAM', cor: V, at: ini(6) }, [
      { cel: [{ n: CEREAL, lab: 'CEREAL', at: na(6, 'Cereal') }, { n: AMEND, lab: 'AMENDOINS', at: na(6, 'amendoim') }, { n: MANT, lab: 'MANTEIGA DE AMENDOIM', at: na(6, 'manteiga') }] },
      { frase: 'NÃO ENVELHECEM NA ARMADILHA', cor: V, at: na(6, 'estragam') }]));   // arm-isca-fresca; fecha a fala sem 3 s parados
    // T7 · nível A: a virada (capa)
    tira(7, b(7, { n: COELHO, titulo: 'RECUSAM AS TRÊS', cor: R, tag: 'VIRADA', at: ini(7) }, [
      { cel: [{ n: COELHO, lab: 'COELHO', at: na(7, 'coelho') }, { n: GUAX, lab: 'GUAXINIM', at: na(7, 'guaxinim') }, { s: '✕', cor: R, at: na(7, 'recusam') },
        { n: CEREAL, lab: 'CEREAL', borda: R, at: na(7, 'recusam') + 3 }, { n: AMEND, lab: 'AMENDOINS', borda: R, at: na(7, 'recusam') + 6 }, { n: MANT, lab: 'MANTEIGA', borda: R, at: na(7, 'recusam') + 9 }] }]));
    // T8 · a batata: entra em "dura" e conta até 28 em "vinte e oito"
    tira(8, b(8, { n: BATATA, titulo: 'PRA COELHO E GUAXINIM', cor: V, at: ini(8) }, [
      { cel: [{ n: BATATA, lab: 'BATATA DURA', val: '28 DIAS', cor: V, borda: V, at: na(8, 'dura'), de: 0, ate: 28, fmt: v => Math.round(v) + ' DIAS' }], max: 420 }]));
    // T9 · batata × cenoura: chance sem número; os dias na mesma escala
    tira(9, b(9, { n: BATATA, titulo: 'BATATA × CENOURA', cor: V, at: ini(9) }, [
      { barra: [[28, V, '28 DIAS']], rot: 'BATATA', n: BATATA, at: na(9, 'mas dura') },
      { barra: [[6, A, '6'], [22, 'transparent', '']], rot: 'CENOURA', n: CENOURA, at: na(9, 'muito') }]));
    Q.ficha(9, { n: CENOURA, lab: 'PEGA MAIS', val: 'CENOURA', cor: A, at: na(9, 'Pega'), ate: fr(10, 0) });
    // T10 · as três são do esquilo: entra na pergunta ("as três")
    tira(10, b(10, { n: ESQUILO, titulo: 'ISCA DO ESQUILO', cor: B, at: ini(10) }, [
      { cel: [{ n: MANT, lab: 'MANTEIGA DE AMENDOIM', at: na(10, 'três') }, { n: CEREAL, lab: 'CEREAL', at: na(10, 'três') + 4 }, { n: AMEND, lab: 'AMENDOINS', at: na(10, 'três') + 8 }] }]));
    // T11 · regra prática + receita da Gaiola em lateral (T13 da v2: 5 arames, alicate, Armadilhas 3)
    Q.receita(11, { ing: [[ARAME, 5, 'ARAMES']], res: GAIOLA, nome: 'ARMADILHA<br>DE GAIOLA', req: ['ALICATE', 'ARMADILHAS 3'], at: na(11, 'Gaiola'), ate: fr(12, 0) });
    b(11, { n: GAIOLA, titulo: 'REGRA · NA GAIOLA', cor: V, at: ini(11) }, [
      { cel: [{ n: BATATA, lab: 'COELHO', val: 'BATATA', cor: V, borda: V, at: na(11, 'batata') }, { n: MANT, lab: 'ESQUILO', val: 'MANTEIGA', cor: V, borda: V, at: na(11, 'manteiga') }], max: 320 }]);
    // T12 · a fala cita Laço e cenoura (seção 4: item citado tem modal): só uma ficha lateral pequena, a pergunta continua sozinha no centro
    Q.ficha(12, { n: LACO, lab: 'MANDA PRA QUEM ARMA', val: 'LAÇO + CENOURA', cor: A, at: na(12, 'Laço') });   // entra no item citado
  },
};
