// EP 58 — Livros de habilidade: 30% lido é nada (B42.22). Roteiro: roteiros/ep58-livro-metade.md (v2, 13 tomadas T0–T12).
// Fatos (info-validada/livros-de-habilidade.md, leitura.md, xp.md): livro-limiar, livro-mult, livro-nivel, livro-exemplo, livro-parcial,
// livro-volumes, leit-tempo, livro-retoma, leit-escuro, xp-regras. Modais só pelo kit H.modal (Q.bloco): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>LEITURA</b>';
const TXT = [
  "Leu trinta por cento do livro de Carpintaria? Bônus zero.",
  "Martelando, sua XP sai igual à de quem nunca abriu o livro.",
  "O livro só liga num ponto exato. E não é a metade.",
  "Até lá, você paga: duzentas e vinte páginas, sete horas e vinte de jogo.",
  "Cansou? Pode parar: as páginas ficam salvas, até em outra cópia do livro.",
  "No escuro, o jogo trava: \"Muito escuro para ler.\" Lanterna acesa na mão resolve.",
  "Agora o ponto. Inteiro, o volume um triplica a XP.",
  "Cada dez por cento lido vale um décimo disso.",
  "Com trinta, fica abaixo de um, e abaixo de um o jogo ignora.",
  "No volume um, o bônus só liga em quarenta por cento.",
  "Nos volumes quatro e cinco, dez por cento já liga.",
  "Então, no volume um, passe dos quarenta antes de pegar no martelo.",
  "Lê tudo antes ou sai martelando? Manda pra quem largou o livro no começo.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [.5, .5, .8, .5, .5, .8, .5, .5, .5, .5, .8, .5, .5],
  T: [0.0, 3.98, 9.76, 14.46, 20.91, 26.45, 32.12, 36.92, 40.49, 46.05, 50.42, 55.51, 60.41], END: 65.56,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.07, 0.28, 0.69, 0.79, 1.18, 1.28, 1.52, 1.62, 2.6, 3.14], [0.3, 1.13, 1.29, 1.66, 1.94, 2.78, 3.08, 3.23, 3.38, 3.86, 4.54, 4.81], [0.31, 0.54, 0.74, 0.95, 1.18, 1.32, 1.74, 2.99, 3.14, 3.28, 3.31, 3.46], [0.28, 0.54, 0.75, 1.36, 1.79, 2.37, 2.52, 2.82, 3.94, 4.62, 4.86, 5.0, 5.32, 5.49], [0.45, 1.19, 1.46, 2.18, 2.41, 2.75, 3.13, 3.37, 3.81, 4.01, 4.34, 4.73, 4.82], [0.3, 0.55, 0.91, 1.14, 1.5, 2.02, 2.58, 2.99, 3.29, 3.34, 3.57, 3.93, 4.29, 4.45, 4.64], [0.33, 1.11, 1.43, 1.82, 2.37, 2.59, 3.11, 3.36, 4.12, 4.2], [0.29, 0.62, 0.63, 0.94, 1.35, 1.64, 2.04, 2.25, 2.76], [0.39, 0.62, 1.2, 1.53, 2.12, 2.31, 2.8, 3.1, 3.67, 3.77, 3.93, 4.13, 4.58], [0.32, 0.55, 0.93, 1.36, 1.57, 1.91, 2.05, 2.42, 2.64, 3.15, 3.35], [0.44, 0.73, 1.22, 1.69, 1.8, 2.99, 3.32, 3.55, 3.88, 4.07], [0.31, 0.86, 0.96, 1.59, 2.18, 2.53, 2.76, 3.12, 3.39, 3.52, 3.79, 3.88], [0.28, 0.64, 0.89, 1.19, 1.45, 1.59, 2.37, 2.57, 2.8, 2.96, 3.45, 3.52, 3.84, 4.0]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: '30% LIDO', b: 'BÔNUS ZERO', col: 'red', size: 100 },
    { i: 1, a: 'MARTELANDO', b: 'XP DE QUEM NÃO LEU', col: 'red', size: 84 },
    { i: 2, a: 'UM PONTO EXATO', b: 'NÃO É A METADE', col: 'yellow', size: 92 },
    { i: 3, a: 'O CUSTO', b: '7 H 20 DE JOGO', col: 'bone', size: 100 },
    { i: 4, a: 'CANSOU?', b: 'A PÁGINA FICA SALVA', col: 'green', size: 88 },
    { i: 5, a: 'NO ESCURO', b: 'NÃO LÊ', col: 'red', size: 100 },
    { i: 6, a: 'AGORA O PONTO', b: 'VOL. I = ×3', col: 'green', size: 96 },
    { i: 7, a: 'CADA 10%', b: 'UM DÉCIMO', col: 'bone', size: 100 },
    { i: 8, a: 'ABAIXO DE ×1', b: 'O JOGO IGNORA', col: 'red', size: 96 },
    { i: 9, a: 'VOLUME I', b: 'LIGA EM 40%', col: 'green', size: 100 },
    { i: 10, a: 'VOL. IV E V', b: 'LIGAM EM 10%', col: 'green', size: 100 },
    { i: 11, a: '40% PRIMEIRO', b: 'MARTELO DEPOIS', col: 'green', size: 96 },
    { i: 12, a: 'LÊ OU MARTELA?', b: 'MANDA PRA QUEM LARGOU', col: 'bone', size: 80 },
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
    // T1 · B: duas linhas iguais
    tira(1, b(1, { n: MARTELO, titulo: 'XP DE CARPINTARIA', cor: R, at: ini(1) }, [{ cel: [
      { n: MARTELO, lab: 'SEM LIVRO', val: 'NORMAL', at: na(1, 'sua XP') }, { s: '=', at: na(1, 'igual') },
      { n: LIVRO, lab: '30% LIDO', val: 'NORMAL', cor: R, borda: R, at: na(1, 'igual') }] }]));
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
    // T7 · B: 10 fatias acendendo uma a uma
    tira(7, b(7, { n: LIVRO, titulo: '10% = 1/10 DO ×3', cor: A, at: ini(7) }, [
      { barra: Array.from({ length: 10 }, () => [10, A, '']), rot: 'LIDO', at: na(7, 'dez') }]));
    // T8 · B: abaixo da linha ×1 apaga
    tira(8, b(8, { n: LIVRO, titulo: 'COM 30% LIDO', cor: R, at: ini(8) }, [{ cel: [
      { n: LIVRO, lab: 'MULTIPLICA', val: 'MENOS DE ×1', cor: A, at: na(8, 'abaixo') }, { s: '→', at: na(8, 'o jogo') },
      { n: MARTELO, lab: 'O JOGO', val: 'IGNORA', cor: R, borda: R, at: na(8, 'ignora') }], max: 360 }]));
    // T9 · A: o "?" da T2 vira 40% e acende ×1,2
    tira(9, b(9, { n: LIVRO, titulo: 'VOL. I · ONDE LIGA', cor: V, tag: '40%', at: ini(9) }, [
      { barra: [[40, V, '40%'], [60, CINZA, '']], rot: 'LIDO', at: na(9, 'quarenta') },
      { frase: 'COM 40%: XP ×1,2', cor: V, at: na(9, 'quarenta') + 14 }]));
    // T10 · B: a tabela inteira; IV e V acendem em "dez"
    const vol = (n, lab, val, at, cor) => ({ n: 'Item_Book8', _v: n, lab, val, at, cor, borda: cor });
    tira(10, b(10, { n: LIVRO, titulo: 'LIGA EM', cor: V, at: ini(10) }, [{ cel: [
      vol(1, 'I', '40%', ini(10) + 4), vol(2, 'II', '30%', ini(10) + 8), vol(3, 'III', '20%', ini(10) + 12),
      vol(4, 'IV', '10%', na(10, 'dez'), V), vol(5, 'V', '10%', na(10, 'dez') + 4, V)] }]));
    // T11 · C: regra prática
    b(11, { n: MARTELO, titulo: 'REGRA', cor: V, at: ini(11) }, [{ frase: '40% PRIMEIRO, MARTELO DEPOIS', cor: V, at: na(11, 'passe') }]);
    // T12: sem modal (a pergunta fica sozinha)
  },
};
