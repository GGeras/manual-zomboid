// EP 58 — Livros de habilidade: 30% lido é nada (B42.22). Roteiro: roteiros/ep58-livro-metade.md (v2, 13 tomadas T0–T12).
// Fatos (info-validada/livros-de-habilidade.md, leitura.md, xp.md): livro-limiar, livro-mult, livro-nivel, livro-exemplo, livro-parcial,
// livro-volumes, leit-tempo, livro-retoma, leit-escuro, xp-regras. Modais só pelo kit H.modal (Q.bloco): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>LEITURA</b>';
const TXT = [
  "Leu trinta por cento do livro de Carpintaria? O bônus é zero.",
  "Martelando, sua XP sai igual à de quem nunca abriu o livro.",
  "Primeiro, o básico: o livro não dá nível, ele multiplica a XP que você ganha praticando. E esse bônus só liga num ponto exato, que não é a metade.",
  "Pra ler o volume um inteiro, são duzentas e vinte páginas: sete horas e vinte de jogo.",
  "Cansou no meio? Pode parar: as páginas lidas ficam salvas, até se você pegar outra cópia do livro.",
  "E precisa de luz: no escuro, o jogo trava com \"Muito escuro para ler.\" Uma Lanterna acesa na mão resolve.",
  "Agora, como o bônus é calculado. Lido inteiro, o volume um triplica a XP.",
  "Cada dez por cento lido vale um décimo disso. Com trinta, o bônus fica abaixo de um, e abaixo de um o jogo ignora.",
  "Então o detalhe é este: no volume um, o bônus só liga em quarenta por cento.",
  "Nos volumes mais altos é mais fácil: no quatro e no cinco, dez por cento já liga.",
  "Resumindo: no volume um, passe dos quarenta antes de pegar no martelo.",
  "Lê tudo antes ou sai martelando? Manda pra quem largou o livro no começo.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.8, 1.0, 0.8, 0.8, 0.8, 1.2, 0.8, 1.2, 0.8, 1.2, 0.8, 0.5],
  T: [0.0, 4.71, 10.88, 23.15, 29.81, 37.63, 45.6, 52.51, 63.23, 69.61, 76.24, 81.52], END: 86.67,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.06, 0.28, 0.69, 0.79, 1.18, 1.28, 1.51, 1.6, 2.69, 2.95, 3.36, 3.58], [0.3, 1.09, 1.23, 1.63, 1.9, 2.8, 3.11, 3.39, 3.49, 4.24, 4.49, 4.84], [0.37, 1.03, 1.48, 2.09, 2.34, 2.8, 2.94, 3.1, 3.99, 4.47, 5.27, 5.42, 5.47, 5.67, 6.0, 6.25, 7.34, 7.73, 8.14, 8.59, 8.8, 9.23, 9.34, 9.64, 10.14, 10.5, 10.63, 10.74, 11.0], [0.42, 0.63, 0.86, 1.01, 1.68, 1.86, 2.46, 2.65, 3.07, 3.29, 3.86, 4.64, 4.97, 5.24, 5.39, 5.57, 5.79], [0.33, 0.73, 0.86, 1.38, 1.65, 2.35, 2.6, 3.16, 3.57, 3.99, 4.69, 4.92, 5.1, 5.46, 5.74, 6.16, 6.57, 6.66], [0.28, 0.46, 1.04, 1.2, 1.72, 1.99, 2.39, 2.59, 2.86, 3.3, 3.52, 3.82, 4.33, 4.63, 5.23, 5.34, 5.59, 5.89, 6.38, 6.52, 6.58], [0.3, 1.39, 1.84, 2.04, 2.41, 2.6, 3.27, 3.61, 4.16, 4.37, 4.81, 5.03, 5.6, 6.04], [0.3, 0.62, 0.85, 0.94, 1.37, 1.63, 2.04, 2.27, 2.77, 3.4, 3.63, 4.39, 4.63, 5.19, 5.55, 6.08, 6.65, 7.31, 7.64, 8.22, 8.31, 8.43, 8.67, 9.18], [0.29, 0.56, 0.75, 1.15, 1.36, 1.71, 1.87, 2.69, 2.84, 3.03, 3.51, 3.68, 4.12, 4.24, 4.93, 5.12], [0.29, 0.54, 1.14, 1.48, 1.86, 1.99, 2.28, 2.79, 3.08, 3.38, 3.55, 3.69, 4.13, 4.26, 4.52, 4.96, 5.07], [0.57, 0.92, 0.92, 1.13, 1.48, 1.91, 2.19, 2.88, 3.2, 3.37, 3.77, 3.91], [0.28, 0.62, 0.89, 1.11, 1.45, 1.57, 2.36, 2.73, 2.79, 2.96, 3.28, 3.5, 3.73, 3.81]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: '30% LIDO', b: 'BÔNUS ZERO', col: 'red', size: 100 },
    { i: 1, a: 'MARTELANDO', b: 'XP DE QUEM NÃO LEU', col: 'red', size: 84 },
    { i: 2, a: 'UM PONTO EXATO', b: 'NÃO É A METADE', col: 'yellow', size: 92 },
    { i: 3, a: 'O CUSTO', b: '7 H 20 DE JOGO', col: 'bone', size: 100 },
    { i: 4, a: 'CANSOU?', b: 'A PÁGINA FICA SALVA', col: 'green', size: 88 },
    { i: 5, a: 'NO ESCURO', b: 'NÃO LÊ', col: 'red', size: 100 },
    { i: 6, a: 'AGORA O PONTO', b: 'VOL. I = ×3', col: 'green', size: 96 },
    { i: 7, a: 'ABAIXO DE ×1', b: 'O JOGO IGNORA', col: 'red', size: 96 },
    { i: 8, a: 'VOLUME I', b: 'LIGA EM 40%', col: 'green', size: 100 },
    { i: 9, a: 'VOL. IV E V', b: 'LIGAM EM 10%', col: 'green', size: 100 },
    { i: 10, a: '40% PRIMEIRO', b: 'MARTELO DEPOIS', col: 'green', size: 96 },
    { i: 11, a: 'LÊ OU MARTELA?', b: 'MANDA PRA QUEM LARGOU', col: 'bone', size: 80 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] && E.PAL[i].length ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const LIVRO = 'Item_Book8', MARTELO = 'Item_Hammer', VELA = 'Item_CandleLit', LANTERNA = 'Item_Flashlight2', CINZA = '#4a4440';
    const b = (k, h, linhas) => { const p = linhas[0], a0 = p.cel ? p.cel[0].at : p.at; if (a0 != null) h.at = Math.max(h.at, a0 - 4); return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia: o quadro espera o 1º elemento
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 · A: 30% lido → carimbo BÔNUS: ZERO em "zero"
    tira(0, b(0, { n: LIVRO, titulo: 'CARPINTARIA I', cor: R, at: na(0, 'trinta') }, [
      { barra: [[30, A, '30%'], [70, CINZA, '']], rot: 'LIDO', at: na(0, 'trinta') },
      { frase: 'BÔNUS: ZERO', cor: R, at: na(0, 'zero') }]));
    // T1 · B: duas linhas iguais, na ordem da fala: "sua XP" (30% lido) "sai igual" (=) "à de quem nunca abriu" (sem livro)
    // autorrevisão 18/12: a 2ª célula entra em "nunca" (antes as duas juntas em "igual" e nada novo até o corte: 2,9 s parado)
    tira(1, b(1, { n: MARTELO, titulo: 'XP DE CARPINTARIA', cor: R, at: ini(1) }, [{ cel: [
      { n: LIVRO, lab: '30% LIDO', val: 'NORMAL', cor: R, borda: R, at: na(1, 'sua XP') }, { s: '=', at: na(1, 'igual') },
      { n: MARTELO, lab: 'SEM LIVRO', val: 'NORMAL', at: na(1, 'nunca') }] }]));
    // T2 · C: existe um ponto (?) e a metade sai riscada
    tira(2, b(2, { n: LIVRO, titulo: 'ONDE O LIVRO LIGA', cor: A, at: ini(2) }, [
      { barra: [[100, CINZA, '?']], rot: 'PONTO', at: na(2, 'ponto') },
      { barra: [[50, R, '✕ 50%'], [50, 'transparent', '']], rot: 'METADE', at: na(2, 'não é') }]));
    // T3 · B: o custo do Volume I (o "2 min" fica só na tela)
    tira(3, b(3, { n: LIVRO, titulo: 'VOL. I ATÉ O FIM', cor: A, at: ini(3) }, [{ cel: [
      { n: LIVRO, lab: 'PÁGINAS', val: '220', at: na(3, 'duzentas') }, { s: '×', at: na(3, 'duzentas') + 6 },
      { n: 'Item_AlarmClock', lab: 'CADA', val: '2 MIN', at: na(3, 'duzentas') + 12 }, { s: '=', at: na(3, 'sete') },
      { n: 'Item_AlarmClock', lab: 'DE JOGO', val: '7 H 20', cor: A, borda: A, at: na(3, 'sete') }] }]));
    // T4 · C: estado
    tira(4, b(4, { n: LIVRO, titulo: 'PAROU DE LER?', cor: V, at: ini(4) }, [{ frase: 'PÁGINA SALVA NO PERSONAGEM', cor: V, at: na(4, 'salvas') }]));
    // T5 · B: aviso do jogo e a saída
    tira(5, b(5, { n: VELA, titulo: 'SEM LUZ', cor: R, at: ini(5) }, [{ cel: [
      { n: LIVRO, lab: 'AVISO', val: 'Muito escuro para ler.', cor: R, borda: R, at: na(5, 'trava') }, { s: '→', at: na(5, 'Lanterna') },
      { n: LANTERNA, lab: 'ACESA NA MÃO', val: 'LÊ', cor: V, borda: V, at: na(5, 'resolve') }], max: 360 }]));
    // T6 · B: número único
    tira(6, b(6, { n: LIVRO, titulo: 'VOL. I INTEIRO', cor: V, at: ini(6) }, [{ cel: [
      { n: MARTELO, lab: 'XP DE PRATICAR', val: '×3', cor: V, borda: V, at: na(6, 'triplica') }], max: 420 }]));
    // T7 · B: 10 fatias acendendo uma a uma; com 30% fica abaixo de ×1 e o jogo ignora (T7+T8 da v2 numa fala)
    tira(7, b(7, { n: LIVRO, titulo: '10% = 1/10 DO ×3', cor: A, at: ini(7) }, [
      { barra: Array.from({ length: 10 }, (_, k) => [10, k < 3 ? A : CINZA, '']), rot: 'LIDO', at: na(7, 'dez') },
      { cel: [{ n: LIVRO, lab: 'COM 30%', val: 'MENOS DE ×1', cor: A, at: na(7, 'trinta') }, { s: '→', at: na(7, 'o jogo') },   // autorrevisão 18/12: entra em "trinta" (antes em "abaixo": 3,9 s sem nada novo)
        { n: MARTELO, lab: 'O JOGO', val: 'IGNORA', cor: R, borda: R, at: na(7, 'ignora') }], max: 300 }]));
    // T8 · A: o "?" da T2 vira 40% e acende ×1,2
    tira(8, b(8, { n: LIVRO, titulo: 'VOL. I · ONDE LIGA', cor: V, tag: '40%', at: ini(8) }, [
      { barra: [[40, V, '40%'], [60, CINZA, '']], rot: 'LIDO', at: na(8, 'quarenta') },
      { frase: 'COM 40%: XP ×1,2', cor: V, at: na(8, 'quarenta') + 14 }]));
    // T9 · B: a tabela inteira; IV e V acendem em "dez"
    const vol = (n, lab, val, at, cor) => ({ n: 'Item_Book8', _v: n, lab, val, at, cor, borda: cor });
    tira(9, b(9, { n: LIVRO, titulo: 'LIGA EM', cor: V, at: ini(9) }, [{ cel: [
      vol(1, 'I', '40%', ini(9) + 4), vol(2, 'II', '30%', ini(9) + 8), vol(3, 'III', '20%', ini(9) + 12),
      vol(4, 'IV', '10%', na(9, 'dez'), V), vol(5, 'V', '10%', na(9, 'dez') + 4, V)] }]));
    // T10 · C: regra prática
    b(10, { n: MARTELO, titulo: 'REGRA', cor: V, at: ini(10) }, [{ frase: '40% PRIMEIRO, MARTELO DEPOIS', cor: V, at: na(10, 'passe') }]);
    // T11: sem modal (a pergunta fica sozinha)
  },
};
// autorrevisão 18/12 (T12 da v2): a 2ª linha do título do fecho entra na palavra "Manda" (antes junto da 1ª: 3,9 s sem nada novo no fim)
window.EP.titles[11].d = Math.round(window.EP.PAL[11][TXT[11].slice(0, TXT[11].indexOf('Manda')).split(/\s+/).filter(Boolean).length] * 30);
