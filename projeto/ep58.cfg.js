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
  "E precisa de luz: no escuro, o jogo trava com \"Muito escuro para ler.\" Um Lampião aceso na mão resolve.",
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
  T: [0.0, 4.31, 8.92, 19.36, 26.31, 31.75, 39.24, 45.05, 53.34, 58.53, 64.75, 68.81], END: 73.53,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.08, 0.43, 0.78, 1.03, 1.27, 1.39, 1.6, 1.67, 2.83, 2.95, 3.21, 3.39], [0.34, 1.24, 1.52, 1.69, 1.75, 2.21, 2.25, 2.46, 2.58, 2.82, 3.17, 3.27], [0.34, 1.0, 1.12, 2.03, 2.16, 2.56, 2.81, 2.94, 3.63, 3.78, 4.35, 4.55, 4.71, 4.77, 5.16, 5.43, 6.53, 6.72, 7.03, 7.24, 7.33, 7.55, 7.65, 8.04, 8.83, 8.95, 9.12, 9.25, 9.39], [0.35, 0.5, 0.7, 0.82, 1.51, 1.69, 2.36, 2.46, 2.84, 3.11, 3.6, 4.36, 4.77, 5.06, 5.46, 5.9, 6.0], [0.35, 0.56, 0.67, 1.2, 1.53, 1.75, 1.76, 2.22, 2.44, 2.69, 3.0, 3.29, 3.35, 3.65, 3.88, 4.08, 4.41, 4.49], [0.34, 0.44, 0.93, 1.1, 1.61, 1.86, 2.24, 2.35, 2.65, 3.02, 3.23, 3.48, 3.79, 4.14, 4.92, 5.17, 5.19, 5.46, 5.76, 5.87, 6.03], [0.34, 0.95, 1.12, 1.17, 1.5, 1.59, 2.66, 3.03, 3.52, 3.6, 4.23, 4.42, 4.89, 5.1], [0.35, 0.66, 0.84, 0.95, 1.29, 1.59, 1.94, 2.03, 2.45, 3.35, 3.56, 4.12, 4.2, 4.44, 4.63, 5.08, 5.17, 5.71, 5.86, 6.19, 6.46, 6.56, 6.69, 6.95], [0.35, 0.61, 0.69, 1.26, 1.28, 1.85, 1.96, 2.43, 2.67, 2.79, 3.02, 3.13, 3.43, 3.61, 4.02, 4.15], [0.34, 0.45, 0.73, 0.96, 1.16, 1.32, 1.55, 2.13, 2.32, 2.75, 3.09, 3.31, 3.76, 3.98, 4.04, 4.71, 4.81], [0.35, 1.23, 1.37, 1.67, 1.69, 1.99, 2.07, 2.47, 2.62, 2.75, 3.0, 3.07], [0.34, 0.58, 0.74, 1.11, 1.27, 1.46, 2.4, 2.69, 2.84, 2.88, 3.13, 3.32, 3.55, 3.65]],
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
    const LIVRO = 'Item_Book8', MARTELO = 'Item_Hammer', VELA = 'Item_CandleLit', LAMPIAO = 'Item_Lantern_Hurricane', CINZA = '#4a4440';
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
      { n: LIVRO, lab: 'AVISO', val: 'Muito escuro para ler.', cor: R, borda: R, at: na(5, 'trava') }, { s: '→', at: na(5, 'Lampião') },
      { n: LAMPIAO, lab: 'ACESO NA MÃO', val: 'LÊ', cor: V, borda: V, at: na(5, 'resolve') }], max: 360 }]));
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
