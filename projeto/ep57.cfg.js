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
  T: [0.0, 8.21, 17.05, 21.77, 27.6, 34.67, 44.77, 53.97, 60.85, 66.38, 71.28, 76.03, 82.54], END: 87.47,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.03, 0.36, 0.86, 1.1, 1.32, 2.4, 2.91, 3.07, 3.38, 4.12, 4.33, 4.8, 5.13, 5.91, 6.13, 6.47, 6.64, 7.02, 7.04], [0.39, 0.81, 0.91, 1.55, 1.79, 2.06, 2.34, 2.62, 2.98, 3.23, 3.57, 3.97, 4.18, 4.37, 4.99, 5.34, 6.04, 6.22, 7.13, 7.59, 7.67], [0.3, 0.51, 0.81, 0.93, 1.11, 1.18, 1.8, 2.19, 2.35, 2.86, 3.13, 3.36, 3.39], [0.43, 0.58, 1.07, 1.21, 1.38, 1.84, 2.13, 2.26, 2.38, 2.53, 2.73, 3.19, 3.19, 3.5, 3.53, 3.82, 4.11, 4.46, 4.59], [0.27, 0.5, 1.01, 1.17, 1.61, 1.77, 1.94, 2.67, 2.95, 3.34, 3.68, 3.91, 4.38, 4.62, 4.77, 4.88, 5.36, 5.56], [0.29, 1.09, 1.3, 1.7, 2.74, 2.94, 3.43, 3.68, 4.36, 5.34, 5.75, 6.45, 7.18, 7.39, 8.04, 8.41, 8.67, 8.82, 9.13], [0.27, 0.8, 1.11, 1.31, 1.86, 2.13, 2.34, 3.13, 3.43, 4.05, 4.96, 5.07, 5.81, 6.19, 6.82, 7.31], [0.3, 1.13, 1.27, 1.83, 2.04, 2.39, 2.75, 3.34, 3.83, 4.0, 4.66, 5.22, 5.69], [0.49, 0.7, 1.02, 1.14, 1.6, 1.81, 1.98, 2.58, 2.82, 3.13, 3.76, 4.06, 4.3, 4.67], [0.3, 0.57, 0.77, 1.06, 1.44, 1.77, 1.89, 2.14, 2.78, 3.15, 3.61, 4.03], [0.32, 0.51, 0.77, 1.08, 1.18, 1.57, 2.16, 2.47, 2.66, 2.87, 3.04], [0.32, 1.14, 1.65, 2.09, 2.71, 2.84, 3.74, 3.89, 4.37, 4.51, 5.07, 5.18], [0.29, 0.6, 0.77, 1.08, 1.91, 2.18, 2.36, 2.57, 2.96, 3.62, 3.79]],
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
    Q.ficha(5, { n: ALFACE, lab: 'ALFACE E PÃO', val: '3 DIAS', cor: R, at: na(5, 'não'), ate: fr(6, 0) });
    // T6 · as três que não estragam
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
