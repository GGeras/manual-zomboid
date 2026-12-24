// EP 65 — O ensopado que deixa triste (B42.22). Roteiro: roteiros/ep65-pratos-evoluidos.md (v2, 24/12).
// Fatos (info-validada): tri-acoes-lentas, prato-repetido, ted-tri-limiar, cozinha-panela, prato-menu, prato-variedade, prato-limite-nivel, prato-xp.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>COZINHA</b>';
const TXT = [
  "Seis latas de milho no ensopado. Você comeu tudo e ficou mais triste. Por quê?",
  "Primeiro, o básico: o ensopado você monta na panela, com até seis ingredientes.",
  "Encha uma panela com água, clique nela com o botão direito e escolha Criar Ensopado. Depois, leve ao fogo.",
  "E o humor? No começo, cada ingrediente diferente tira cinco de tristeza.",
  "Só que repetir estraga. O segundo milho não muda nada. Do terceiro em diante, cada um põe tristeza.",
  "Por isso, seis milhos dão vinte e cinco de tristeza. Acima de vinte, você fica Triste, e suas ações passam a demorar mais.",
  "Então é só variar até seis? Não, se a sua Culinária for zero. Ela é a habilidade de cozinhar.",
  "Com zero, o quarto ingrediente diferente não ajuda. O quinto já devolve tristeza.",
  "Então, com Culinária zero, ponha três diferentes e pare: isso tira quinze de tristeza.",
  "Cada ingrediente posto treina a Culinária. No nível três, seis diferentes tiram trinta de tristeza.",
  "Resumindo: varie o ensopado e, com Culinária zero, pare no terceiro ingrediente.",
  "O que vai no seu? Manda pra quem só põe milho."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // roupa de cozinha no inverno (P20): suéter, avental de churrasco, calça verde-oliva e sapato marrom; respingo leve
  visual: { itens: ['Jumper_RoundNeck', 'Apron_BBQ', 'Trousers_OliveDrab', 'Shoes_Brown'], gasto: { sujeira: .25 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.12, contraste: 1.04, brilho: 1.5 },
  OFF: 2.0, cauda: 30,
  pausas: [1.2, 0.8, 1.2, 0.8, 0.6, 1.2, 0.8, 0.8, 0.8, 1.2, 0.8, 0.8],
  T: [0.0, 6.13, 11.76, 19.41, 24.26, 30.69, 38.81, 45.15, 50.67, 56.38, 62.78, 68.0], END: 71.77,
  PAL: [[0, 0.38, 0.76, 0.9, 1.18, 1.28, 2.48, 2.68, 3.02, 3.24, 3.54, 3.78, 4.04, 4.82, 4.86], [0.3, 0.83, 0.87, 1.65, 1.75, 2.27, 2.49, 2.81, 2.93, 3.59, 3.79, 3.97, 4.29], [0.3, 0.48, 0.64, 0.98, 1.14, 1.92, 2.16, 2.54, 2.72, 2.82, 3.04, 3.36, 3.7, 4.04, 4.32, 5.36, 6.1, 6.26, 6.44], [0.29, 0.37, 0.47, 1.05, 1.13, 1.89, 2.05, 2.55, 2.97, 3.27, 3.55, 3.71], [0.31, 0.46, 0.6, 0.96, 1.84, 2.0, 2.22, 2.54, 2.66, 2.88, 3.6, 3.88, 4.26, 4.36, 4.94, 5.1, 5.26, 5.48], [0.31, 0.39, 1.01, 1.21, 1.57, 1.69, 1.91, 2.03, 2.19, 2.33, 3.25, 3.63, 3.81, 4.37, 4.55, 4.79, 5.17, 5.53, 5.69, 5.99, 6.35, 6.43, 6.67], [0.31, 0.59, 0.65, 0.73, 1.03, 1.21, 1.95, 2.51, 2.61, 2.67, 2.79, 3.23, 3.43, 4.23, 4.47, 4.61, 4.67, 5.11, 5.27], [0.3, 0.41, 1.13, 1.19, 1.41, 1.93, 2.29, 2.61, 3.51, 3.67, 3.85, 4.05, 4.31], [0.31, 0.85, 0.91, 1.35, 2.01, 2.19, 2.41, 2.85, 3.01, 3.63, 3.83, 4.09, 4.41, 4.55], [0.31, 0.4, 0.94, 1.36, 1.64, 1.76, 2.64, 2.68, 2.88, 3.52, 3.64, 4.04, 4.42, 4.68, 4.86], [0.3, 0.78, 1.22, 1.3, 1.84, 2.18, 2.22, 2.68, 3.44, 3.58, 3.72, 4.08], [0.3, 0.38, 0.46, 0.62, 0.72, 1.56, 1.89, 1.98, 2.16, 2.34, 2.6]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'COMEU TUDO', b: 'E FICOU TRISTE', col: 'red', size: 96 },
    { i: 1, a: 'O ENSOPADO', b: 'VOCÊ MONTA', col: 'yellow', size: 96 },
    { i: 2, a: 'PANELA COM ÁGUA', b: 'BOTÃO DIREITO', col: 'yellow', size: 88 },
    { i: 3, a: 'DIFERENTE', b: 'TIRA TRISTEZA', col: 'green', size: 96 },
    { i: 4, a: 'REPETIR', b: 'ESTRAGA', col: 'red', size: 104 },
    { i: 5, a: 'SEIS MILHOS', b: 'DÃO TRISTEZA', col: 'red', size: 96 },
    { i: 6, a: 'SÓ VARIAR?', b: 'TEM LIMITE', col: 'yellow', size: 100 },
    { i: 7, a: 'CULINÁRIA ZERO', b: 'O QUINTO PIORA', col: 'red', size: 88 },
    { i: 8, a: 'TRÊS DIFERENTES', b: 'E PARE', col: 'green', size: 90 },
    { i: 9, a: 'COZINHE', b: 'PARA TREINAR', col: 'green', size: 100 },
    { i: 10, a: 'VARIE E PARE', b: 'NO TERCEIRO', col: 'green', size: 96 },
    { i: 11, a: 'O QUE VAI', b: 'NO SEU?', col: 'yellow', size: 104 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, { M } = H;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const X = '#E5482F', MI = 'Item_CannedCornOpen', ER = 'Item_CannedPeasOpen', TO = 'Item_CannedTomatoOpen', PF = 'Item_PotFull', TR = 'Mood_Sad';   // vermelho-tomate = a virada
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } h.cresce = true; return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };
    const seta = (cor, at) => ({ s: '→', cor, at });

    // T0 gancho (A): seis latas e o ícone do jogo que elas trazem
    tira(0, b(0, { n: MI, titulo: 'ENSOPADO DE MILHO', cor: R, at: na(0, 'Seis') }, [{ cel: [
      { n: MI, lab: 'LATAS DE MILHO', val: '6', de: 0, ate: 6, cor: B, fr: 12, at: na(0, 'Seis') }, seta(R, na(0, 'triste') - 3),
      { n: TR, lab: 'VOCÊ FICA', val: 'TRISTE', cor: R, borda: R, at: na(0, 'triste') }], max: 340 }]));
    // T1 (B): quanto cabe
    tira(1, b(1, { n: PF, titulo: 'PANELA DE ENSOPADO', cor: A, at: na(1, 'panela') }, [
      { frase: 'VOCÊ ESCOLHE O QUE ENTRA', cor: B, fs: 36, at: na(1, 'panela') },
      { conta: [{ n: 'Item_Pot', lab: 'CABEM ATÉ', de: 0, ate: 6, un: 'INGREDIENTES', cor: A, fr: 14, at: na(1, 'com até') }] }]));
    // T2 (B): o caminho no jogo
    tira(2, b(2, { n: 'Item_Pot', titulo: 'ENSOPADO: COMO COMEÇAR', cor: A, at: na(2, 'panela') }, [{ cel: [
      { n: 'Item_Pot', lab: 'PANELA', val: 'COM ÁGUA', at: na(2, 'panela') }, seta(A, na(2, 'botão') - 3),
      { n: 'Item_Pot', lab: 'BOTÃO DIREITO', val: 'CRIAR ENSOPADO', cor: A, borda: A, at: na(2, 'botão') }, seta(A, na(2, 'Depois') - 3),
      { n: PF, lab: 'DEPOIS', val: 'LEVE AO FOGO', at: na(2, 'Depois') }], max: 340 }]));
    // T3 (B): diferente tira 5
    tira(3, b(3, { n: ER, titulo: 'INGREDIENTE DIFERENTE', cor: V, at: na(3, 'ingrediente') }, [
      { frase: 'CADA UM TIRA', cor: B, fs: 34, at: na(3, 'ingrediente') },
      { conta: [{ n: TR, lab: 'TRISTEZA A MENOS', de: 0, ate: 5, cor: V, fr: 20, at: na(3, 'diferente') }] }]));
    // T4 (B): o segundo e o terceiro milho
    tira(4, b(4, { n: MI, titulo: 'MILHO REPETIDO', cor: R, at: na(4, 'segundo') }, [{ cel: [
      { n: MI, lab: 'SEGUNDO', val: 'NÃO MUDA', cor: B, at: na(4, 'segundo') }, seta(R, na(4, 'terceiro') - 3),
      { n: TR, lab: 'TERCEIRO', val: 'PÕE TRISTEZA', cor: R, borda: R, at: na(4, 'terceiro') }], max: 360 }]));
    // T5 (B): paga o gancho e diz o que o Triste muda
    tira(5, b(5, { n: MI, titulo: 'SEIS MILHOS', cor: R, at: na(5, 'seis') }, [{ cel: [
      { n: MI, lab: 'TRISTEZA', val: '25', de: 0, ate: 25, cor: R, fr: 20, at: na(5, 'vinte e cinco') }, seta(R, na(5, 'Triste') - 3),
      { n: TR, lab: 'ACIMA DE 20', val: 'TRISTE', cor: R, borda: R, at: na(5, 'Triste') }, seta(R, na(5, 'suas') - 3),
      { n: 'Item_AlarmClock', lab: 'SUAS AÇÕES', val: 'MAIS LENTAS', cor: R, at: na(5, 'suas') }], max: 340 }]));
    // T6 (B): a habilidade no zero
    tira(6, b(6, { n: PF, titulo: 'HABILIDADE: CULINÁRIA', cor: X, at: na(6, 'Culinária') }, [
      { cel: [{ n: PF, lab: 'CULINÁRIA', val: 'NÍVEL 0', cor: X, borda: X, at: na(6, 'zero') }], max: 340 },
      { frase: 'A HABILIDADE DE COZINHAR', cor: B, fs: 36, at: na(6, 'Ela') }]));
    // T7 (A): a virada
    tira(7, b(7, { n: PF, titulo: 'COM CULINÁRIA 0', cor: X, at: na(7, 'quarto') }, [{ cel: [
      { n: TO, lab: 'QUARTO', val: 'NÃO AJUDA', cor: B, at: na(7, 'quarto') }, seta(X, na(7, 'O quinto') - 3),
      { n: 'Item_CannedCarrotsOpen', lab: 'QUINTO', val: 'PIORA', cor: X, borda: X, at: na(7, 'O quinto') }], max: 360 }]));
    // T8 (B): três e pare
    tira(8, b(8, { n: PF, titulo: 'CULINÁRIA 0: TRÊS E PARE', cor: V, at: na(8, 'três') }, [{ conta: [
      { n: ER, lab: 'DIFERENTES', de: 0, ate: 3, cor: V, fr: 10, at: na(8, 'três') }, { n: TR, lab: 'TRISTEZA A MENOS', de: 0, ate: 15, cor: V, fr: 20, at: na(8, 'isso') }] }]));
    // T9 (B): cada ingrediente sobe um pouco a barra; o nível 3 só entra quando a voz diz
    tira(9, b(9, { n: PF, titulo: 'HABILIDADE: CULINÁRIA', cor: V, at: na(9, 'treina') }, [
      { barra: [[1, V, ''], [4, 'rgba(239,229,207,.12)', '']], rot: 'TREINO', n: PF, at: na(9, 'treina') },
      { conta: [{ n: PF, lab: 'NÍVEL', de: 0, ate: 3, cor: V, fr: 14, at: na(9, 'três') }, { n: TR, lab: 'TRISTEZA A MENOS', de: 0, ate: 30, cor: V, fr: 20, at: na(9, 'tiram') }] }]));
    // T10 (B): a regra
    tira(10, b(10, { n: PF, titulo: 'ENSOPADO', cor: V, at: na(10, 'varie') }, [{ lista: [
      { n: ER, txt: 'VARIE OS INGREDIENTES', ok: true, at: na(10, 'varie') }, { n: PF, txt: 'CULINÁRIA 0: PARE NO TERCEIRO', ok: true, at: na(10, 'com Culinária') }] }]));
    // T11 (C): a pergunta
    b(11, { n: 'Item_BowlFull', titulo: 'SEU ENSOPADO', cor: A, at: na(11, 'seu') }, [{ frase: 'O QUE VAI NELE?', cor: B, fs: 42, at: na(11, 'seu') }]);
  },
};
