// EP 56 — Podre vira minhoca (B42.22). Roteiro: roteiros/ep56-composta-minhoca.md (v2, tomadas aprovadas 18/12, Bruno).
// Fatos: comp-minhoca, cocho-podre, fome-cozida-velha-queimada, fome-podre-chance, cozinha-podre-rende, comp-podre, comp-tempo, comp-retirar,
// comp-planta, adubo-dose, comp-receita, pesca-minhoca, arm-isca-certa. Modais só pelo kit H.modal (Q.bloco / Q.receita): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>HORTA</b>';
const TXT = [
  "Comida podre não é lixo: ela faz nascer minhoca. Mas só com um detalhe.",
  "No cocho, o bicho não come.",
  "Comer? Mata menos da metade da fome e ainda pode intoxicar.",
  "Na panela só entra com Culinária sete, e quase não rende.",
  "O lugar dele é a composteira: em duas semanas, vira composto.",
  "Pra tirar o composto, leva um saco: cada saco tira dez por cento.",
  "Na horta, composto vale uma vez por planta e não mata.",
  "Já fertilizante repetido pode matar.",
  "Não tem composteira? Com Carpintaria três, tábua e prego, você faz.",
  "O detalhe: com duas minhocas frescas lá dentro, cada item compostado cria mais uma.",
  "Só não no inverno, se a composteira estiver ao ar livre.",
  "E minhoca é isca: serve na vara e na armadilha de pássaro.",
  "Estragou? Composteira, com duas minhocas dentro.",
  "O que você faz com comida podre? Manda pra quem joga tudo fora.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.1, .75, .75, 1.1, .75, .75, .75, .9, 1.1, 1.2, .75, 1.1, .75, .5],
  T: [0.0, 5.97, 8.83, 14.22, 19.61, 25.0, 31.05, 36.26, 39.43, 45.32, 52.61, 57.73, 63.68, 68.16], END: 73.23,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.12, 0.68, 0.94, 1.18, 1.39, 1.85, 2.19, 2.43, 2.82, 3.74, 4.01, 4.04, 4.32, 4.55], [0.31, 0.67, 0.98, 1.08, 1.64, 1.74], [0.44, 0.98, 1.34, 1.74, 1.91, 2.43, 2.63, 3.0, 3.15, 3.56, 3.92], [0.3, 0.54, 0.98, 1.25, 1.62, 1.68, 2.29, 3.02, 3.3, 3.62, 3.91], [0.32, 0.44, 0.94, 1.35, 1.43, 1.72, 2.62, 2.68, 2.92, 3.49, 3.96], [0.28, 0.47, 0.9, 1.05, 2.16, 2.53, 2.7, 3.27, 3.54, 3.99, 4.27, 4.45, 4.79], [0.44, 0.73, 1.19, 1.72, 2.07, 2.42, 2.81, 3.06, 3.69, 3.8, 4.13], [0.31, 0.64, 1.22, 1.85, 2.06], [0.32, 0.6, 0.75, 1.68, 1.85, 3.06, 3.57, 3.84, 3.94, 4.32, 4.75], [0.31, 0.44, 1.85, 2.02, 2.31, 2.82, 3.27, 3.56, 3.91, 4.29, 4.7, 5.48, 5.48, 5.76], [0.27, 0.73, 0.9, 1.2, 1.74, 1.85, 2.14, 2.96, 3.66, 3.77, 4.04], [0.32, 0.58, 1.18, 1.24, 1.75, 2.12, 2.2, 2.5, 2.85, 3.05, 3.71, 4.17], [0.36, 1.19, 1.97, 2.19, 2.71, 3.4], [0.27, 0.38, 0.52, 0.94, 1.19, 1.36, 1.81, 2.57, 2.86, 3.07, 3.27, 3.57, 3.92]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'COMIDA PODRE', b: 'NÃO É LIXO', col: 'green', size: 100 },
    { i: 1, a: 'NO COCHO', b: 'O BICHO NÃO COME', col: 'red', size: 92 },
    { i: 2, a: 'COMER PODRE?', b: 'MENOS DA METADE', col: 'red', size: 92 },
    { i: 3, a: 'NA PANELA', b: 'SÓ COM CULINÁRIA 7', col: 'yellow', size: 84 },
    { i: 4, a: 'COMPOSTEIRA', b: '2 SEMANAS', col: 'green', size: 100 },
    { i: 5, a: 'TIRAR COMPOSTO', b: '10% POR SACO', col: 'bone', size: 92 },
    { i: 6, a: 'COMPOSTO', b: 'NÃO MATA', col: 'green', size: 100 },
    { i: 7, a: 'FERTILIZANTE', b: 'REPETIDO MATA', col: 'red', size: 92 },
    { i: 8, a: 'FAÇA A SUA', b: 'CARPINTARIA 3', col: 'bone', size: 100 },
    { i: 9, a: 'O DETALHE', b: '2 MINHOCAS FRESCAS', col: 'green', size: 84 },
    { i: 10, a: 'INVERNO', b: 'AO AR LIVRE NÃO', col: 'red', size: 92 },
    { i: 11, a: 'MINHOCA', b: 'É ISCA', col: 'bone', size: 100 },
    { i: 12, a: 'ESTRAGOU?', b: 'COMPOSTEIRA', col: 'green', size: 100 },
    { i: 13, a: 'E VOCÊ?', b: 'MANDA PRA QUEM JOGA FORA', col: 'green', size: 64 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL && E.PAL[i] ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const TOMATE = 'Item_TomatoRotten', MINHOCA = 'Item_Worm', BATATA = 'Item_PotatoRotten', COCHO = 'Item_FeedingTrough', MACA = 'Item_AppleRotten', FOME = 'Status_Hunger';
    const PANELA = 'Item_Saucepan', COMPOSTEIRA = 'ui-jogo/inventario/Container_Composter', SACO = 'Item_SandbagEmpty', COMPOSTO = 'Item_Compost', FERT = 'Item_TZ_IndieStoneNPK';
    const TABUA = 'Item_Plank', PREGO = 'Item_Nails', VARA = 'Item_FishingRod', GRAVETOS = 'Item_TrapStick';
    const b = (k, h, linhas) => { const p = linhas[0], a0 = p.cel ? p.cel[0].at : p.at; if (a0 != null && a0 - 4 > h.at) h.at = a0 - 4; return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia: o quadro entra 4 quadros antes do 1º elemento
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 promessa com o "?" guardado até a T9
    tira(0, b(0, { n: TOMATE, titulo: 'COMIDA PODRE', cor: V, at: na(0, 'podre') }, [{ cel: [
      { n: TOMATE, lab: 'PODRE', val: 'LIXO?', cor: A, at: na(0, 'lixo') }, { s: '→', at: na(0, 'ela faz') },
      { n: MINHOCA, lab: 'MINHOCA', val: '?', cor: V, borda: V, at: na(0, 'minhoca') }] }]));
    // T1 cocho
    tira(1, b(1, { n: COCHO, titulo: 'COCHO', cor: R, at: ini(1) }, [{ cel: [
      { n: BATATA, lab: 'PODRE', val: 'NINGUÉM COME', cor: R, borda: R, at: na(1, 'bicho') }], max: 460 }]));
    // T2 fome: fresco inteiro × podre menos da metade (÷2,2), e o risco
    tira(2, b(2, { n: FOME, titulo: 'FOME QUE MATA', cor: R, at: ini(2) }, [
      { barra: [[100, V, 'INTEIRA']], rot: 'FRESCA', n: 'Item_Apple', at: na(2, 'Mata') },
      { barra: [[45, R, ''], [55, 'transparent', '']], rot: 'PODRE', n: MACA, at: na(2, 'metade') },
      { frase: 'E PODE INTOXICAR', cor: R, at: na(2, 'intoxicar') }]));
    // T3 panela
    tira(3, b(3, { n: PANELA, titulo: 'NA PANELA', cor: A, at: ini(3) }, [
      { cel: [{ n: PANELA, lab: 'CULINÁRIA', val: '7+', cor: A, borda: A, at: na(3, 'Culinária') }], max: 320 },
      { barra: [[8, A, ''], [92, 'transparent', '']], rot: 'RENDE', n: FOME, at: na(3, 'quase') }]));
    // T4 composteira: 2 semanas (padrão Apocalipse)
    tira(4, b(4, { n: COMPOSTEIRA, titulo: 'COMPOSTEIRA', cor: V, tag: 'APOCALIPSE', at: ini(4) }, [
      { barra: [[14, V, '2 SEMANAS']], rot: 'VIRA COMPOSTO', n: TOMATE, at: na(4, 'duas semanas') }]));
    // T5 saco
    tira(5, b(5, { n: COMPOSTO, titulo: 'RETIRAR COMPOSTO', cor: A, at: ini(5) }, [{ cel: [
      { n: SACO, lab: 'SACO', at: na(5, 'saco:') }, { s: '=', at: na(5, 'cada saco') },
      { n: COMPOSTO, lab: 'POR SACO', val: '10%', cor: V, borda: V, at: na(5, 'dez') }] }]));
    // T6 + T7 nível A dividido: composto ✓ × fertilizante 2× ✕ (a T7 completa a mesma modal)
    tira(6, b(6, { n: COMPOSTO, titulo: 'COMPOSTO × FERTILIZANTE', cor: V, at: ini(6) }, [{ cel: [
      { n: COMPOSTO, lab: 'COMPOSTO ✓', val: 'NÃO MATA', cor: V, borda: V, at: na(6, 'não mata') }], max: 360 }]));
    tira(7, b(7, { n: COMPOSTO, titulo: 'COMPOSTO × FERTILIZANTE', cor: R, at: fr(7, 0) }, [{ cel: [
      { n: COMPOSTO, lab: 'COMPOSTO ✓', val: 'NÃO MATA', cor: V, borda: V, at: fr(7, 0) }, { s: '×', at: na(7, 'fertilizante') },
      { n: FERT, lab: 'FERTILIZ. 2×', val: 'MATA', cor: R, borda: R, at: na(7, 'matar') }], max: 330 }]));
    // T8 receita da Composteira (Básica)
    Q.receita(8, { ing: [[TABUA, 4, 'TÁBUAS'], [PREGO, 4, 'PREGOS']], res: COMPOSTEIRA, nome: 'COMPOSTEIRA<br>(BÁSICA)',
      req: ['MARTELO', 'CARPINTARIA 3'], at: na(8, 'Carpintaria'), ate: fr(9, 0) });
    // T9 nível A: a resposta do gancho
    tira(9, b(9, { n: MINHOCA, titulo: 'O DETALHE', cor: V, tag: 'FRESCAS', at: ini(9) }, [
      { cel: [{ n: MINHOCA, lab: 'MINHOCAS', val: '2', cor: V, at: na(9, 'duas') }, { s: '+', at: na(9, 'cada item') },
        { n: TOMATE, lab: 'PODRE', val: '1', at: na(9, 'compostado') }, { s: '=', at: na(9, 'cria') },
        { n: MINHOCA, lab: 'NOVA', val: '+1', cor: V, borda: V, at: na(9, 'mais uma') }] },
      { cel: [{ n: MINHOCA, lab: 'DENTRO', val: '4', de: 2, ate: 4, fr: 40, cor: V, borda: V, at: na(9, 'mais uma') + 4 }], max: 300 }]));
    // T10 exceção
    tira(10, b(10, { n: 'Status_TemperatureLow', titulo: 'INVERNO', cor: R, at: ini(10) }, [{ frase: 'AO AR LIVRE: SEM MINHOCA NOVA', cor: R, at: na(10, 'ao ar') }]));
    // T11 isca
    tira(11, b(11, { n: MINHOCA, titulo: 'MINHOCA É ISCA', cor: A, at: ini(11) }, [{ cel: [
      { n: VARA, lab: 'VARA', at: na(11, 'vara') }, { s: '·', at: na(11, 'na armadilha') },
      { n: GRAVETOS, lab: 'GRAVETOS', at: na(11, 'armadilha') }], max: 300 }]));
    // T12 regra prática
    b(12, { n: COMPOSTEIRA, titulo: 'REGRA', cor: V, at: ini(12) }, [{ frase: 'PODRE → COMPOSTEIRA + 2 MINHOCAS', cor: V, at: na(12, 'Composteira') }]);
  },
};
