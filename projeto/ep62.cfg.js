// EP 62 — Flexão não dá fôlego (B42.22). Roteiro: roteiros/ep62-exercicio-certo.md (revisor-roteiro 22/12).
// Fatos (info-validada): exe-xp-repeticao, exe-folego-repeticao, perk-textos, xp-barra-nivel, exe-forca-por-folego, fad-exercicio-atraso, exe-regioes, exe-textos-distensao, exe-onde-treinar.
const LAB = 'PROJECT ZOMBOID · <b>EXERCÍCIO</b>';
const TXT = [
  "Você fez flexão atrás de flexão para ganhar fôlego. Não ganhou nada. Por quê?",
  "Porque são duas habilidades. Força aumenta seu golpe e o peso que carrega. Aptidão Física é o fôlego: você cansa mais devagar.",
  "É que a flexão só treina Força. Cada uma dá seis de XP, a experiência que sobe o nível.",
  "Então, para ganhar fôlego, faça agachamento: quatro de XP de Aptidão Física.",
  "E onde se treina? Abra a aba Saúde e clique em Exercitar-se.",
  "E se você achar um Haltere, um peso de mão? Cada repetição dá sete vírgula dois de XP de Força, mas cansa mais.",
  "Gastando o mesmo fôlego, a flexão rende mais Força que o Haltere.",
  "Mas o treino dá Distensão Muscular: uma dor que só começa doze horas depois.",
  "Na manhã seguinte, onde dói? Do agachamento, nas pernas. Da flexão, nos braços e no peito.",
  "Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior. Vai sair amanhã? Treine pouco hoje.",
  "Resumindo: flexão para Força, agachamento para fôlego. Qual você faz? Manda pra quem só faz flexão."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  vivo: { cor: 1.2, contraste: 1.05, brilho: 1.5 },
  // roupa de treino do jogo, de quem está há dias fechado na academia: suada, suja, com sangue velho
  visual: { itens: ['Vest_DefaultTEXTURE', 'Shorts_LongSport', 'Shoes_BlueTrainers', 'Hat_Sweatband', 'Gloves_FingerlessGloves'], gasto: { sangue: { chest: .35, stomach: .3, larmr: .3 }, sujeira: .55 } },
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.6, 0.5, 0.5, 0.5, 0.6, 0.5, 0.6, 0.9, 0.5, 0.5, 1.0],
  T: [0, 5.98, 14.94, 22.75, 27.87, 33.09, 42.44, 47.66, 53.94, 60.59, 68.78], END: 75.93,
  PAL: [],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'FLEXÃO', b: 'NÃO DÁ FÔLEGO', col: 'red', size: 100 },
    { i: 1, a: 'SÃO DUAS', b: 'HABILIDADES', col: 'yellow', size: 100 },
    { i: 2, a: 'FLEXÃO', b: 'SÓ TREINA FORÇA', col: 'yellow', size: 96 },
    { i: 3, a: 'QUER FÔLEGO?', b: 'FAÇA AGACHAMENTO', col: 'green', size: 92 },
    { i: 4, a: 'ONDE TREINAR', b: 'NA ABA SAÚDE', col: 'yellow', size: 96 },
    { i: 5, a: 'ACHOU HALTERE?', b: 'DÁ MAIS FORÇA', col: 'yellow', size: 92 },
    { i: 6, a: 'FLEXÃO GANHA', b: 'DO HALTERE', col: 'green', size: 100 },
    { i: 7, a: 'A DOR SÓ VEM', b: '12 HORAS DEPOIS', col: 'red', size: 96 },
    { i: 8, a: 'MANHÃ SEGUINTE', b: 'ONDE DÓI?', col: 'red', size: 96 },
    { i: 9, a: 'VAI SAIR AMANHÃ?', b: 'TREINE POUCO HOJE', col: 'red', size: 88 },
    { i: 10, a: 'QUAL EXERCÍCIO', b: 'VOCÊ FAZ?', col: 'green', size: 96 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, C = '#5AD1E6';
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const FORCA = 'Item_Dumbbell', FOLEGO = 'Status_DifficultyBreathing', DOR = 'Mood_Pained';
    // o quadro entra 4 quadros antes do 1º item: nunca aparece vazio
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };

    tira(0, b(0, { n: FOLEGO, titulo: 'FLEXÕES', cor: R, at: na(0, 'nada') }, [{ cel: [{ n: FOLEGO, lab: 'APTIDÃO FÍSICA', val: '+0', cor: R, borda: R, at: na(0, 'nada') }], max: 340 }]));
    tira(1, b(1, { n: FORCA, titulo: 'DUAS HABILIDADES', cor: C, at: na(1, 'Força') }, [{ cel: [
      { n: FORCA, lab: 'FORÇA', val: 'GOLPE E CARGA', cor: A, borda: A, at: na(1, 'Força') },
      { n: FOLEGO, lab: 'APTIDÃO FÍSICA', val: 'FÔLEGO', cor: C, borda: C, at: na(1, 'Aptidão') }], max: 340 }]));
    tira(2, b(2, { n: FORCA, titulo: 'CADA FLEXÃO', cor: V, at: na(2, 'seis') }, [{ conta: [{ n: FORCA, lab: 'FORÇA', de: 0, ate: 6, un: 'XP', cor: V, at: na(2, 'seis') }] }]));
    tira(3, b(3, { n: FOLEGO, titulo: 'CADA AGACHAMENTO', cor: V, at: na(3, 'quatro') }, [{ conta: [{ n: FOLEGO, lab: 'APTIDÃO FÍSICA', de: 0, ate: 4, un: 'XP', cor: V, at: na(3, 'quatro') }] }]));
    tira(4, b(4, { n: FORCA, titulo: 'ONDE TREINAR', cor: C, at: na(4, 'Saúde') }, [{ cel: [
      { lab: 'ABRA A ABA', val: 'SAÚDE', cor: C, at: na(4, 'Saúde') }, { s: '→', cor: C, at: na(4, 'Exercitar') - 2 },
      { lab: 'CLIQUE EM', val: 'EXERCITAR-SE', cor: A, borda: A, at: na(4, 'Exercitar') }], max: 340 }]));
    tira(5, b(5, { n: FORCA, titulo: 'XP DE FORÇA', cor: V, at: na(5, 'sete') }, [{ cel: [
      { n: FORCA, lab: 'HALTERE', val: '7,2', de: 0, ate: 7.2, fmt: v => v.toFixed(1).replace('.', ','), cor: V, borda: V, at: na(5, 'sete') }, { s: 'vs', at: na(5, 'sete') + 10 },
      { lab: 'FLEXÕES', val: '6', cor: B, at: na(5, 'sete') + 12, derivado: 'dito na T2 (exe-xp-repeticao)' }], max: 340 }, { frase: 'HALTERE CANSA MAIS', cor: R, at: na(5, 'cansa') }]));
    // proporção real: 4,0 contra 3,7 de XP por 1% de fôlego (exe-forca-por-folego); sem número na tela
    tira(6, b(6, { n: FORCA, titulo: 'FORÇA PELO MESMO FÔLEGO', cor: C, at: na(6, 'flexão') }, [
      { barra: [[40, C, 'FLEXÕES']], rot: 'FLEXÕES', alt: 64, at: na(6, 'flexão') }, { barra: [[37, B, 'HALTERE'], [3, 'transparent', '']], rot: 'HALTERE', alt: 64, at: na(6, 'Haltere') }]));
    tira(7, b(7, { n: DOR, titulo: 'DISTENSÃO MUSCULAR', cor: R, at: na(7, 'Distensão') }, [{ frase: 'DOR DO TREINO', cor: B, at: na(7, 'Distensão') }, { conta: [{ n: DOR, lab: 'A DOR COMEÇA EM', de: 0, ate: 12, un: 'H', cor: R, at: na(7, 'doze') }] }]));
    tira(8, b(8, { n: DOR, titulo: 'MANHÃ SEGUINTE', cor: R, at: na(8, 'manhã') }, [{ cel: [
      { lab: 'AGACHAMENTOS', val: 'PERNAS', cor: R, borda: R, at: na(8, 'pernas') }, { lab: 'FLEXÕES', val: 'BRAÇOS E PEITO', cor: R, borda: R, at: na(8, 'braços') }], max: 340 }]));
    tira(9, b(9, { n: DOR, titulo: 'COM DOR', cor: R, at: na(9, 'devagar') }, [{ lista: [{ n: DOR, txt: 'PERNAS → MAIS LENTO', at: na(9, 'devagar') }, { n: DOR, txt: 'BRAÇOS → LUTA PIOR', at: na(9, 'luta') }] }, { frase: 'SAI AMANHÃ? TREINE POUCO', cor: A, at: na(9, 'Treine') }]));
    b(10, { n: FORCA, titulo: 'TREINE CERTO', cor: C, at: na(10, 'flexão') }, [{ lista: [{ n: FORCA, txt: 'FLEXÕES: FORÇA', at: na(10, 'flexão') }, { n: FOLEGO, txt: 'AGACHAMENTOS: APTIDÃO FÍSICA', at: na(10, 'agachamento') }] }, { frase: 'MANDA PRA QUEM SÓ FAZ FLEXÃO', cor: A, at: na(10, 'Manda') }]);
  },
};
