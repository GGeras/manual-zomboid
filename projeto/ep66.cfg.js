// EP 66 — 40 carnes no freezer (B42.22). Roteiro: roteiros/ep66-comida-estragando.md (v2, 24/12).
// Fatos (info-validada): est-estados, est-congela, est-descongela, est-idade-guardada, est-batata, comida-carne-bovina, ene-corte-luz, movel-appliances-refrigeration-01-0, est-freezer-em-cima.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>GELADEIRA</b>';
const TXT = [
  "Seu freezer tem quarenta carnes. Se a energia cair, todas apodrecem em pouco mais de quatro dias.",
  "Primeiro: a carne envelhece. Vai de Fresco a Não Fresco e termina Podre, conforme os dias passam.",
  "Fora da geladeira, a Carne Bovina fica fresca por dois dias. Com quatro, está podre.",
  "Então guarde a carne no freezer, a parte de cima da geladeira.",
  "Em quatro horas, ela congela e para de envelhecer.",
  "Mas o freezer precisa de energia. No modo Apocalipse, ela acaba entre os dias catorze e trinta da partida.",
  "O detalhe: sem energia, a carne descongela em uma hora e meia. E volta a envelhecer de onde parou.",
  "Congelar não rejuvenesce: ela continua com a idade que tinha.",
  "A que entrou fresca dura até quatro dias. A quase podre estraga primeiro.",
  "Por isso, sem energia, coma primeiro a carne do freezer.",
  "E guarde batata. Fora da geladeira, só apodrece em duzentos e oitenta dias.",
  "Resumindo: congele a carne fresca e guarde batata antes da energia acabar.",
  "Quantas carnes você já perdeu? Manda pra quem só estoca carne."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // casa no verão (P20): camisa havaiana, bermuda jeans e tênis
  visual: { itens: ['Shirt_HawaiianRed', 'Shorts_LongDenim', 'Shoes_BlueTrainers'], gasto: { sujeira: .2 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.15 },
  OFF: 2.0, cauda: 30,
  pausas: [1.1, 0.8, 1.2, 0.7, 0.7, 1.2, 0.8, 0.8, 0.8, 0.9, 1.2, 0.5, 0.5],
  T: [0.0, 8.0, 16.1, 23.34, 27.55, 31.75, 39.19, 45.71, 49.6, 54.6, 58.73, 65.59, 70.38], END: 74.8,
  PAL: [[0, 0.31, 0.78, 1.16, 1.56, 2.54, 2.84, 2.92, 3.3, 4.24, 4.44, 5.22, 5.46, 5.7, 6.02, 6.3, 6.5], [0.31, 1.3, 1.36, 1.64, 3.09, 3.26, 3.42, 3.9, 4.0, 4.16, 4.7, 4.84, 5.2, 5.98, 6.6, 6.72, 6.94], [0.28, 0.58, 0.68, 1.72, 1.74, 2.0, 2.42, 2.66, 3.1, 3.35, 3.5, 4.83, 5.01, 5.54, 5.74], [0.31, 0.68, 0.98, 1.04, 1.32, 1.66, 1.98, 2.36, 2.62, 2.8, 3.04, 3.18], [0.93, 1.06, 1.29, 1.87, 2.01, 2.53, 2.69, 2.89, 3.05], [0.31, 0.47, 0.57, 0.95, 1.29, 1.55, 2.43, 2.61, 2.83, 3.91, 4.07, 4.33, 4.57, 4.71, 5.15, 5.27, 5.74, 5.75, 5.91], [0.27, 0.35, 1.21, 1.35, 2.11, 2.13, 2.39, 3.01, 3.01, 3.18, 3.45, 3.64, 3.69, 4.33, 4.57, 4.75, 5.23, 5.37, 5.47], [0.31, 0.71, 0.77, 1.85, 1.95, 2.35, 2.57, 2.63, 2.93, 3.09], [0.29, 0.44, 0.5, 0.78, 1.2, 1.42, 1.91, 1.92, 2.76, 2.86, 3.14, 3.48, 3.86], [0, 0.38, 0.9, 1.08, 1.94, 2.06, 2.48, 2.62, 2.88, 3.22], [0.75, 0.93, 1.29, 2.27, 2.63, 2.71, 3.61, 3.91, 4.5, 4.65, 4.97, 4.97, 4.97], [0.28, 1.16, 1.51, 1.61, 1.81, 2.35, 2.47, 2.81, 3.23, 3.53, 3.73, 4.05], [0.22, 0.6, 0.96, 1.22, 1.42, 2.26, 2.59, 2.68, 2.86, 3.08, 3.52]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'QUARENTA CARNES', b: 'PARA PERDER', col: 'red', size: 88 },
    { i: 1, a: 'A CARNE', b: 'ENVELHECE', col: 'yellow', size: 104 },
    { i: 2, a: 'FORA DO FRIO', b: 'DURA POUCO', col: 'red', size: 96 },
    { i: 3, a: 'GUARDE A CARNE', b: 'NO FREEZER', col: 'green', size: 92 },
    { i: 4, a: 'CONGELADA', b: 'NÃO ENVELHECE', col: 'green', size: 92 },
    { i: 5, a: 'A ENERGIA', b: 'VAI ACABAR', col: 'red', size: 104 },
    { i: 6, a: 'SEM ENERGIA', b: 'DESCONGELA', col: 'red', size: 96 },
    { i: 7, a: 'CONGELAR NÃO', b: 'REJUVENESCE', col: 'red', size: 96 },
    { i: 8, a: 'A MAIS FRESCA', b: 'DURA MAIS', col: 'green', size: 96 },
    { i: 9, a: 'SEM ENERGIA', b: 'COMA A CARNE', col: 'green', size: 92 },
    { i: 10, a: 'A BATATA', b: 'DURA MUITO', col: 'green', size: 104 },
    { i: 11, a: 'CARNE FRESCA', b: 'E BATATA', col: 'green', size: 96 },
    { i: 12, a: 'QUANTAS VOCÊ', b: 'JÁ PERDEU?', col: 'yellow', size: 96 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const GEL = 'ui-jogo/inventario/Container_Freezer', X = '#9DBB4A', G = '#8FD0E8', C = 'Item_BeefLoin', CP = 'Item_BeefLoinRotten', LZ = 'Item_LightBulb', BT = 'Item_Potato';   // X = verde-mofo (a virada); G = gelo
    // o cabeçalho entra 4 quadros antes da 1ª peça
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); if (k + 1 < NF) esconde(id, fr(k + 1, 0)); return id; };
    const seta = (cor, at) => ({ s: '→', cor, at });

    // T0 gancho (A): 40 carnes, podres, mais de 4 dias
    b(0, { n: LZ, titulo: 'SE A ENERGIA CAIR', cor: R, at: na(0, 'quarenta') }, [{ cel: [
      { n: C, lab: 'NO FREEZER', val: '40', de: 0, ate: 40, fr: 20, cor: B, at: na(0, 'quarenta') }, seta(R, na(0, 'apodrecem')),
      { n: CP, lab: 'FICAM', val: 'PODRES', cor: X, borda: X, at: na(0, 'apodrecem') },
      { n: 'Item_AlarmClock', lab: 'POUCO MAIS DE', val: '4 DIAS', de: 0, ate: 4, fmt: v => v + ' DIAS', fr: 16, cor: R, at: na(0, 'pouco') }], max: 260 }]);
    // T1 (B): os três estados
    b(1, { n: C, titulo: 'IDADE DA CARNE', cor: A, at: na(1, 'envelhece') }, [{ cel: [
      { n: C, val: 'FRESCO', cor: V, at: na(1, 'envelhece') }, seta(A, na(1, 'Não')), { n: C, val: 'NÃO FRESCO', cor: A, at: na(1, 'Não') }, seta(X, na(1, 'Podre')), { n: CP, val: 'PODRE', cor: X, borda: X, at: na(1, 'Podre') }], max: 260 }]);
    // T2 (B): 2 e 4 dias
    b(2, { n: C, titulo: 'FORA DA GELADEIRA', cor: A, at: na(2, 'Bovina') }, [{ conta: [{ n: C, lab: 'FRESCA', de: 0, ate: 2, un: 'DIAS', cor: V, fr: 14, at: na(2, 'dois') }, { n: CP, lab: 'PODRE', de: 2, ate: 4, un: 'DIAS', cor: X, fr: 14, at: na(2, 'quatro') }] }]);
    // T3 (B): onde guardar
    b(3, { n: C, titulo: 'ONDE GUARDAR', cor: G, at: na(3, 'guarde') }, [{ cel: [
      { n: C, lab: 'CARNE', at: na(3, 'guarde') }, seta(G, na(3, 'freezer')),
      { n: GEL, lab: 'FREEZER', val: 'EM CIMA', cor: G, borda: G, at: na(3, 'freezer') }], max: 340 }]);
    // T4 (B): 4 horas e congela
    b(4, { n: C, titulo: 'NO FREEZER LIGADO', cor: G, at: na(4, 'quatro') }, [{ cel: [
      { n: 'Item_AlarmClock', lab: 'EM', val: '4 HORAS', de: 0, ate: 4, fmt: v => v + ' HORAS', fr: 20, cor: B, at: na(4, 'quatro') }, seta(G, na(4, 'congela')),
      { n: C, lab: 'CONGELADA', val: 'NÃO ENVELHECE', cor: G, borda: G, at: na(4, 'congela') }], max: 340 }]);
    // T5 (B): do dia 14 ao 30, no Apocalipse
    b(5, { n: LZ, titulo: 'FIM DA ENERGIA', cor: R, at: na(5, 'Apocalipse') }, [{ frase: 'MODO DE JOGO, APOCALIPSE', cor: B, fs: 34, at: na(5, 'Apocalipse') },
      { cel: [{ n: LZ, lab: 'ACABA ENTRE OS DIAS', val: '14 E 30', cor: R, borda: R, at: na(5, 'catorze') }], max: 420 }]);
    // T6 (B): 1 h 30
    b(6, { n: C, titulo: 'SEM ENERGIA', cor: R, at: na(6, 'descongela') }, [{ cel: [
      { n: 'Item_AlarmClock', lab: 'DESCONGELA EM', val: '1 H 30', derivado: 'uma hora e meia = 1 h 30 = 90 minutos', de: 0, ate: 90, fmt: v => v < 60 ? Math.round(v) + ' MIN' : '1 H ' + String(Math.round(v - 60)).padStart(2, '0'), fr: 26, cor: B, at: na(6, 'uma') }, seta(R, na(6, 'volta')),
      { n: C, lab: 'E VOLTA A', val: 'ENVELHECER', cor: R, borda: R, at: na(6, 'volta') }], max: 340 }]);
    // T7 (A): a virada: dois cartões iguais, sem seta (nada muda)
    b(7, { n: C, titulo: 'A IDADE NÃO VOLTA', cor: X, at: na(7, 'rejuvenesce') }, [{ cel: [{ n: C, lab: 'ANTES DO FREEZER', val: 'NÃO FRESCO', cor: A, borda: A, at: na(7, 'rejuvenesce') }, { n: C, lab: 'DEPOIS DO FREEZER', val: 'NÃO FRESCO', cor: A, borda: A, at: na(7, 'ela') }], max: 400 }]);
    // T8 (B): os dois lados
    b(8, { n: C, titulo: 'COMO ENTROU NO FREEZER', cor: X, at: na(8, 'fresca') }, [{ lados: [{ certo: true, n: C, lab: 'FRESCA', val: 'ATÉ 4 DIAS', at: na(8, 'quatro') }, { certo: false, n: C, lab: 'QUASE PODRE', val: 'ESTRAGA ANTES', at: na(8, 'quase') }] }]);
    // T9 (B): o que fazer
    b(9, { n: C, titulo: 'CARNE NO FREEZER', cor: V, at: na(9, 'energia') }, [{ cel: [{ n: LZ, lab: 'SEM ENERGIA', cor: R, at: na(9, 'energia') }, seta(V, na(9, 'coma')), { n: C, lab: 'CARNE DO FREEZER', val: 'COMA PRIMEIRO', cor: V, borda: V, at: na(9, 'coma') }], max: 340 }]);
    // T10 (B): 280 dias
    b(10, { n: BT, titulo: 'BATATA FORA DA GELADEIRA', cor: V, at: na(10, 'batata') }, [{ cel: [{ n: BT, lab: 'BATATA', cor: V, at: na(10, 'geladeira') }, seta(V, na(10, 'duzentos')), { n: 'Item_AlarmClock', lab: 'SÓ APODRECE EM', val: '280 DIAS', de: 0, ate: 280, fmt: v => Math.round(v) + ' DIAS', fr: 16, cor: V, borda: V, at: na(10, 'duzentos') }], max: 420 }]);
    // T11 (B): a regra
    b(11, { n: LZ, titulo: 'ANTES DO FIM DA ENERGIA', cor: V, at: na(11, 'congele') }, [{ lista: [{ n: C, txt: 'CONGELE CARNE FRESCA', ok: true, at: na(11, 'congele') }, { n: BT, txt: 'GUARDE BATATA', ok: true, at: na(11, 'guarde') }] }]);
    // T12 (C): a pergunta
    b(12, { n: CP, titulo: 'CARNES PODRES', cor: A, at: na(12, 'perdeu') }, [{ cel: [CP, 'Item_ChickenRotten', 'Item_SteakRotten', 'Item_FishFilletRotten'].map((n, i) => ({ n, at: na(12, 'perdeu') + i * 4 })) }]);
  },
};
