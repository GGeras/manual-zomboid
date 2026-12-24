// EP 66 — 40 carnes no freezer (B42.22). Roteiro: roteiros/ep66-comida-estragando.md (v2, 24/12).
// Fatos (info-validada): est-estados, est-congela, est-descongela, est-idade-guardada, est-batata, comida-carne-bovina, ene-corte-luz, movel-appliances-refrigeration-01-0, est-freezer-em-cima.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>GELADEIRA</b>';
const TXT = [
  "Seu freezer tem quarenta carnes. Se a energia cair, todas apodrecem em pouco mais de quatro dias.",
  "Primeiro, o básico: a carne envelhece. Vai de Fresco a Não Fresco e termina Podre.",
  "Fora da geladeira, a Carne Bovina fica fresca por dois dias. Com quatro, está podre.",
  "Para parar isso, guarde a carne no freezer, a parte de cima da geladeira.",
  "Em quatro horas, ela congela e para de envelhecer.",
  "Só que o freezer precisa de energia. No modo de jogo Apocalipse, ela acaba entre os dias catorze e trinta.",
  "Agora, o detalhe. Sem energia, a carne descongela em uma hora e meia e volta a envelhecer.",
  "E congelar não rejuvenesce: ela continua com a idade que tinha.",
  "A que entrou fresca dura até quatro dias. A quase podre estraga primeiro.",
  "Então, congele a carne ainda fresca. Sem energia, coma a carne do freezer primeiro.",
  "E guarde batata. Fora da geladeira, só apodrece em duzentos e oitenta dias.",
  "Resumindo: congele a carne fresca e guarde batata.",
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
  pausas: [1.2, 0.8, 1.2, 0.8, 0.8, 1.2, 0.8, 0.8, 0.8, 0.8, 1.2, 0.8, 0.8],
  T: [0.0, 8.16, 15.22, 21.7, 26.57, 30.07, 36.66, 43.27, 47.36, 52.22, 58.2, 63.79, 67.67], END: 72.28,
  PAL: [[0, 0.31, 0.78, 1.16, 1.54, 2.7, 2.96, 3.04, 3.34, 4.34, 4.58, 5.3, 5.56, 5.78, 6.06, 6.13, 6.5], [0.31, 1.16, 1.22, 2.32, 2.4, 2.7, 3.84, 4.08, 4.24, 4.68, 4.8, 4.92, 5.44, 5.6, 5.94], [0.28, 0.58, 0.7, 1.44, 1.46, 1.72, 2.12, 2.36, 2.8, 2.89, 3.14, 4.02, 4.27, 4.78, 5.0], [0.3, 0.42, 0.68, 1.42, 1.7, 1.74, 2.06, 2.53, 2.74, 2.94, 3.2, 3.36, 3.54, 3.68], [0.29, 0.42, 0.61, 1.23, 1.33, 1.85, 2.03, 2.19, 2.31], [0.31, 0.47, 0.59, 0.87, 0.99, 1.35, 1.59, 2.25, 2.37, 2.59, 2.77, 2.93, 3.71, 3.81, 4.07, 4.25, 4.41, 4.8, 4.91, 5.4], [0.3, 0.88, 0.98, 1.8, 1.98, 2.8, 2.82, 3.16, 3.82, 3.82, 4.14, 4.4, 4.68, 5.02, 5.18, 5.36, 5.52], [0.31, 0.37, 0.87, 0.91, 1.87, 1.97, 2.39, 2.61, 2.67, 2.89, 3.07], [0.3, 0.4, 0.48, 0.7, 1.04, 1.26, 1.74, 1.74, 2.5, 2.6, 2.94, 3.36, 3.74], [0.29, 1.18, 1.58, 1.68, 1.96, 2.12, 2.98, 3.26, 3.94, 4.06, 4.22, 4.4, 4.59, 4.84], [0.3, 0.38, 0.76, 1.54, 1.76, 1.86, 2.38, 2.51, 3.04, 3.22, 3.63, 3.66, 3.66], [0.28, 1.14, 1.57, 1.69, 1.91, 2.37, 2.47, 2.77], [0.29, 0.59, 0.93, 1.17, 1.37, 2.11, 2.43, 2.51, 2.73, 2.97, 3.37]],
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
    { i: 8, a: 'FRESCA OU', b: 'QUASE PODRE', col: 'yellow', size: 96 },
    { i: 9, a: 'CONGELE FRESCA', b: 'E COMA PRIMEIRO', col: 'green', size: 88 },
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
      { n: CP, lab: 'FICAM', val: 'PODRES', cor: X, borda: X, at: na(0, 'apodrecem') }, seta(R, na(0, 'pouco')),
      { n: 'Item_AlarmClock', lab: 'POUCO MAIS DE', val: '4 DIAS', de: 0, ate: 4, fmt: v => v + ' DIAS', fr: 16, cor: R, at: na(0, 'pouco') }], max: 260 }]);
    // T1 (B): os três estados
    b(1, { n: C, titulo: 'IDADE DA CARNE', cor: A, at: na(1, 'Fresco') }, [{ cel: [
      { n: C, val: 'FRESCO', cor: V, at: na(1, 'Fresco') }, seta(A, na(1, 'Não')), { n: C, val: 'NÃO FRESCO', cor: A, at: na(1, 'Não') }, seta(X, na(1, 'Podre')), { n: CP, val: 'PODRE', cor: X, borda: X, at: na(1, 'Podre') }], max: 260 }]);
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
      { conta: [{ n: LZ, lab: 'DO DIA', de: 0, ate: 14, cor: A, fr: 16, at: na(5, 'catorze') }, { n: LZ, lab: 'AO DIA', de: 14, ate: 30, cor: R, fr: 16, at: na(5, 'trinta') }] }]);
    // T6 (B): 1 h 30
    b(6, { n: C, titulo: 'SEM ENERGIA', cor: R, at: na(6, 'descongela') }, [{ cel: [
      { n: 'Item_AlarmClock', lab: 'DESCONGELA EM', val: '1 H 30', derivado: 'uma hora e meia = 1 h 30 = 90 minutos', de: 0, ate: 90, fmt: v => v < 60 ? Math.round(v) + ' MIN' : '1 H ' + String(Math.round(v - 60)).padStart(2, '0'), fr: 26, cor: B, at: na(6, 'uma') }, seta(R, na(6, 'volta')),
      { n: C, lab: 'E VOLTA A', val: 'ENVELHECER', cor: R, borda: R, at: na(6, 'volta') }], max: 340 }]);
    // T7 (A): a virada: dois cartões iguais, sem seta (nada muda)
    b(7, { n: C, titulo: 'A IDADE NÃO VOLTA', cor: X, at: na(7, 'continua') }, [{ cel: [{ n: C, lab: 'ANTES DO FREEZER', val: 'NÃO FRESCO', cor: A, borda: A, at: na(7, 'continua') }, { n: C, lab: 'DEPOIS DO FREEZER', val: 'NÃO FRESCO', cor: A, borda: A, at: na(7, 'idade') }], max: 400 }]);
    // T8 (B): os dois lados
    b(8, { n: C, titulo: 'COMO ENTROU NO FREEZER', cor: X, at: na(8, 'fresca') }, [{ lados: [{ certo: true, n: C, lab: 'FRESCA', val: 'ATÉ 4 DIAS', at: na(8, 'fresca') }, { certo: false, n: C, lab: 'QUASE PODRE', val: 'ESTRAGA ANTES', at: na(8, 'quase') }] }]);
    // T9 (B): o que fazer
    b(9, { n: C, titulo: 'CARNE NO FREEZER', cor: V, at: na(9, 'congele') }, [{ lista: [{ n: C, txt: 'CONGELE AINDA FRESCA', ok: true, at: na(9, 'congele') }, { n: LZ, txt: 'SEM ENERGIA: COMA PRIMEIRO', ok: true, at: na(9, 'coma') }] }]);
    // T10 (B): 280 dias
    b(10, { n: BT, titulo: 'BATATA FORA DA GELADEIRA', cor: V, at: na(10, 'batata') }, [{ cel: [{ n: BT, lab: 'SÓ APODRECE EM', val: '280 DIAS', de: 0, ate: 280, fmt: v => Math.round(v) + ' DIAS', fr: 34, cor: V, borda: V, at: na(10, 'duzentos') }], max: 420 }]);
    // T11 (B): a regra
    b(11, { n: LZ, titulo: 'ANTES DO FIM DA ENERGIA', cor: V, at: na(11, 'congele') }, [{ lista: [{ n: C, txt: 'CONGELE CARNE FRESCA', ok: true, at: na(11, 'congele') }, { n: BT, txt: 'GUARDE BATATA', ok: true, at: na(11, 'guarde') }] }]);
    // T12 (C): a pergunta
    b(12, { n: CP, titulo: 'QUANTAS VOCÊ JÁ PERDEU?', cor: A, at: na(12, 'carnes') }, [{ cel: [CP, 'Item_ChickenRotten', 'Item_SteakRotten', 'Item_FishFilletRotten', 'Item_PotatoRotten'].map((n, i) => ({ n, at: na(12, 'carnes') + i * 4 })) }]);
  },
};
