// EP 62 — Flexão não dá fôlego (B42.22). Roteiro: roteiros/ep62-exercicio-certo.md (revisado 22/12).
// Fatos (info-validada): exe-xp-repeticao, exe-folego-repeticao, perk-textos, xp-barra-nivel, exe-forca-por-folego, fad-exercicio-atraso, exe-regioes, exe-textos-distensao, exe-onde-treinar.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>ACADEMIA</b>';
const TXT = [
  "Você fez flexão atrás de flexão para ganhar fôlego. Não ganhou nada. Por quê?",
  "Porque são duas habilidades. Força aumenta seu golpe e o peso que carrega. Aptidão Física cuida do fôlego: você cansa mais devagar.",
  "É que a flexão só treina Força. Cada uma vale seis de XP de base, a experiência que sobe o nível.",
  "Então, para ganhar fôlego, faça agachamento. Cada um dá quatro de XP de Aptidão Física.",
  "Abra a aba Saúde e clique em Exercitar-se. Ali, escolha o exercício.",
  "E se você achar um Haltere, um peso de mão? No Desenvolvimento com Halteres, cada repetição vale sete vírgula dois. É XP de Força, mas cansa mais.",
  "Gastando o mesmo fôlego, a flexão rende mais Força que o Haltere.",
  "Mas o treino dá Distensão Muscular: uma dor que só começa doze horas de jogo depois.",
  "No dia seguinte, o agachamento dói nas pernas. A flexão dói nos braços e no peito.",
  "Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior. Vai sair amanhã? Hoje, treine menos.",
  "Resumindo: faça flexão para Força, agachamento para fôlego. Qual você faz? Manda pra quem só faz flexão."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // roupa de treino do jogo (P20), com suor, sujeira e sangue do próprio jogo (pedido do EP61: roupa do episódio, gasta)
  visual: { itens: ['Tshirt_Sport', 'Shorts_LongSport_Red', 'Socks_Ankle_White', 'Shoes_BlueTrainers', 'Hat_Sweatband'],
    gasto: { sangue: { chest: .35, larmr: .5, handr: .6, handl: .35, llegl: .3 }, sujeira: .55 } },
  vivo: { cor: 1.2, contraste: 1.06, brilho: 1.32 },
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.6, 1.0, 0.7, 0.7, 1.0, 0.7, 0.7, 0.7, 0.8, 1.0, 1.0],
  T: [0.0, 5.19, 14.53, 21.3, 27.14, 32.43, 41.74, 45.77, 51.0, 56.31, 64.58], END: 72.24,
  PAL: [[0, 0.24, 0.5, 0.76, 1.14, 1.46, 1.88, 2.06, 2.28, 3.2, 3.46, 3.72, 4.32, 4.58], [0.23, 0.43, 0.59, 0.87, 2.05, 2.35, 2.77, 2.93, 3.27, 3.59, 3.69, 3.93, 4.09, 5.11, 5.61, 5.99, 6.49, 6.61, 7.41, 7.63, 8.03, 8.27], [0.17, 0.37, 0.47, 0.51, 0.91, 1.11, 1.51, 2.41, 2.63, 2.79, 3.45, 3.45, 3.61, 3.85, 4.07, 4.85, 4.97, 5.45, 5.73, 6.05, 6.15], [0.12, 0.58, 0.82, 1.02, 1.88, 2.04, 3.12, 3.36, 3.52, 3.96, 4.0, 4.2, 4.5, 4.62, 5.12], [0, 0.56, 0.66, 0.82, 1.28, 1.44, 1.56, 1.76, 2.82, 3.34, 3.68, 3.74], [0, 0.39, 0.45, 0.65, 0.97, 1.23, 1.71, 1.79, 2.05, 2.19, 2.91, 3.05, 3.73, 3.88, 4.51, 4.73, 5.29, 5.7, 5.9, 6.31, 7.13, 7.25, 7.49, 7.77, 8.25, 8.37, 8.67], [0.2, 0.66, 0.76, 0.88, 1.56, 1.6, 1.94, 2.28, 2.42, 2.74, 2.96, 2.96], [0, 0.45, 0.53, 0.81, 0.97, 1.51, 2.27, 2.43, 2.67, 2.83, 2.97, 3.48, 3.75, 4.07, 4.23, 4.45], [0.16, 0.38, 0.52, 1.18, 1.22, 1.7, 2.02, 2.12, 3.12, 3.26, 3.62, 3.86, 3.94, 4.36, 4.52, 4.58], [0.13, 0.39, 0.47, 0.95, 1.43, 1.55, 1.71, 1.93, 2.87, 2.95, 3.05, 3.52, 3.87, 4.03, 4.91, 5.01, 5.21, 6.53, 7.13, 7.35], [0.26, 1.0, 1.2, 1.6, 1.76, 2.34, 2.78, 2.98, 4.06, 4.2, 4.42, 5.4, 5.72, 5.8, 5.96, 6.16, 6.32]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'MUITA FLEXÃO', b: 'SEM FÔLEGO', col: 'red', size: 100 },
    { i: 1, a: 'SÃO DUAS', b: 'HABILIDADES', col: 'yellow', size: 96 },
    { i: 2, a: 'FLEXÃO TREINA', b: 'SÓ A FORÇA', col: 'yellow', size: 92 },
    { i: 3, a: 'QUER FÔLEGO?', b: 'AGACHE', col: 'green', size: 100 },
    { i: 4, a: 'ONDE TREINAR', b: 'NA ABA SAÚDE', col: 'green', size: 96 },
    { i: 5, a: 'E O HALTERE?', b: 'DÁ MAIS FORÇA', col: 'yellow', size: 92 },
    { i: 6, a: 'MESMO FÔLEGO', b: 'FLEXÃO GANHA', col: 'green', size: 96 },
    { i: 7, a: 'DEPOIS DO TREINO', b: 'A DOR VEM', col: 'red', size: 96 },
    { i: 8, a: 'NO DIA SEGUINTE', b: 'ONDE DÓI', col: 'red', size: 92 },
    { i: 9, a: 'VAI SAIR AMANHÃ?', b: 'TREINE MENOS', col: 'red', size: 88 },
    { i: 10, a: 'E VOCÊ', b: 'QUAL VOCÊ FAZ?', col: 'green', size: 96 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const HAL = 'Item_Dumbbell', FOL = 'Status_DifficultyBreathing', DOR = 'Mood_Pained';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.lados || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };

    tira(0, b(0, { n: FOL, titulo: 'FLEXÕES', cor: R, at: na(0, 'nada') }, [{ cel: [{ n: FOL, lab: 'APTIDÃO FÍSICA', val: '+0', cor: R, borda: R, at: na(0, 'nada'), derivado: 'a fala diz que não ganhou nada (exe-xp-repeticao)' }], max: 360 }]));
    tira(1, b(1, { n: HAL, titulo: 'DUAS HABILIDADES', cor: A, at: na(1, 'Força') }, [{ cel: [
      { n: HAL, lab: 'FORÇA', val: 'BATE MAIS FORTE', cor: A, borda: A, at: na(1, 'Força') },
      { n: FOL, lab: 'APTIDÃO FÍSICA', val: 'CANSA DEVAGAR', cor: B, at: na(1, 'Aptidão') }] }]));
    tira(2, b(2, { n: HAL, titulo: 'FLEXÕES', cor: V, at: na(2, 'flexão') }, [{ frase: 'TREINA SÓ FORÇA', cor: A, at: na(2, 'flexão') }, { conta: [{ n: HAL, lab: 'XP BASE DE FORÇA', de: 0, ate: 6, cor: V, at: na(2, 'seis') }] }, { frase: 'XP SOBE O NÍVEL', cor: B, at: na(2, 'experiência') }]));
    tira(3, b(3, { n: FOL, titulo: 'AGACHAMENTOS', cor: V, at: na(3, 'fôlego') }, [{ frase: 'PARA FÔLEGO, AGACHE', cor: A, at: na(3, 'fôlego') }, { conta: [{ n: FOL, lab: 'APTIDÃO, XP BASE', de: 0, ate: 4, cor: V, at: na(3, 'quatro') }] }, { frase: 'SOBE APTIDÃO FÍSICA', cor: B, at: na(3, 'Aptidão') }]));
    tira(4, b(4, { n: FOL, titulo: 'ONDE TREINAR', cor: A, at: na(4, 'Saúde') }, [{ cel: [
      { n: FOL, lab: 'ABRA', val: 'ABA SAÚDE', cor: A, at: na(4, 'Saúde') }, { s: '→', at: na(4, 'Exercitar-se') - 2 },
      { n: HAL, lab: 'CLIQUE', val: 'EXERCITAR-SE', cor: V, borda: V, at: na(4, 'Exercitar-se') }], max: 340 }]));
    tira(5, b(5, { n: HAL, titulo: 'XP BASE DE FORÇA', cor: A, at: na(5, 'sete') }, [{ cel: [
      { n: HAL, lab: 'HALTERE', val: '7,2', de: 0, ate: 7.2, fmt: v => v.toFixed(1).replace('.', ','), cor: V, borda: V, at: na(5, 'sete') },
      { s: 'vs', at: na(5, 'sete') + 6 }, { n: HAL, lab: 'FLEXÕES', val: '6', cor: B, at: na(5, 'sete') + 8, derivado: 'dito na T2' }], max: 340 },
      { frase: 'CANSA MAIS', cor: R, at: na(5, 'cansa') }]));
    tira(6, b(6, { n: HAL, titulo: 'FORÇA PELO MESMO FÔLEGO', cor: V, at: na(6, 'flexão') }, [
      { barra: [[40, V, 'FLEXÕES']], rot: 'FLEXÃO', at: na(6, 'flexão') },
      { barra: [[37, B, 'HALTERE'], [3, 'transparent', '']], rot: 'HALTERE', at: na(6, 'Haltere') },
      { frase: 'XP DE FORÇA POR FÔLEGO', cor: B, at: na(6, 'Haltere') + 8 }]));
    tira(7, b(7, { n: DOR, titulo: 'DISTENSÃO MUSCULAR', cor: R, at: na(7, 'Distensão') }, [{ conta: [{ n: DOR, lab: 'A DOR COMEÇA EM', de: 0, ate: 12, un: 'H', cor: R, at: na(7, 'doze') }] }, { frase: 'NÃO DÓI NA HORA', cor: A, at: na(7, 'só') }]));
    tira(8, b(8, { n: DOR, titulo: 'ONDE DÓI', cor: R, at: na(8, 'pernas') }, [{ cel: [
      { n: DOR, lab: 'AGACHAMENTOS', val: 'PERNAS', cor: R, at: na(8, 'pernas') },
      { n: DOR, lab: 'FLEXÕES', val: 'BRAÇOS E PEITO', cor: R, at: na(8, 'braços') }] }]));
    tira(9, b(9, { n: DOR, titulo: 'DISTENSÃO', cor: R, at: na(9, 'devagar') }, [
      { cel: [{ n: DOR, lab: 'PERNAS', val: 'MAIS LENTO', cor: R, at: na(9, 'devagar') }, { n: DOR, lab: 'BRAÇOS', val: 'LUTA PIOR', cor: R, at: na(9, 'luta') }] },
      { frase: 'HOJE: TREINE MENOS', cor: V, at: na(9, 'menos') }]));
    b(10, { n: HAL, titulo: 'TREINE CERTO', cor: A, at: na(10, 'flexão') }, [{ lista: [{ n: HAL, txt: 'FLEXÕES: FORÇA', at: na(10, 'flexão') }, { n: FOL, txt: 'AGACHAMENTOS: FÔLEGO', at: na(10, 'agachamento') }] }]);
  },
};
