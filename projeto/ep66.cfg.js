// EP 66 — 40 carnes no freezer (B42.22). Roteiro: roteiros/ep66-comida-estragando.md (v2, 24/12).
// Fatos (info-validada): est-estados, est-congela, est-descongela, est-idade-guardada, est-batata, comida-carne-bovina, ene-corte-luz, movel-appliances-refrigeration-01-0, est-freezer-em-cima.
// Notas laterais: est-geladeira, est-cozinhar-idade, comp-podre, cocho-podre, comida-coxa-de-frango, comida-bacon, comida-presunto, comida-salame, comida-cebola, cons-vegetais, comida-lata-fechada, comida-macarrao, comida-manteiga-de-amendoim, ene-gerador-consumo, ene-gerador-falha.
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
  "Sem energia, coma primeiro a carne do freezer.",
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
  pausas: [1.1, 0.55, 0.95, 0.4, 0.4, 0.85, 0.65, 0.6, 1.05, 0.5, 1.0, 0.13, 0.1],
  T: [0.0, 7.43, 14.86, 21.26, 25.21, 28.8, 35.66, 42.58, 46.75, 52.18, 55.68, 61.27, 66.05], END: 69.84,
  PAL: [[0, 0.26, 0.56, 0.75, 1.4, 2.44, 2.64, 2.68, 2.92, 3.74, 3.98, 4.66, 4.92, 5.12, 5.42, 5.47, 5.94], [0.41, 1.25, 1.31, 1.53, 2.51, 2.71, 2.83, 3.37, 3.51, 3.67, 4.23, 4.47, 4.75, 5.45, 5.85, 5.93, 6.05], [0.41, 0.64, 0.72, 1.52, 1.56, 1.74, 2.14, 2.36, 2.78, 3.2, 3.2, 4.0, 4.25, 4.82, 5.06], [0.41, 0.78, 1.02, 1.08, 1.3, 1.46, 2.1, 2.18, 2.4, 2.56, 2.86, 2.98], [0.41, 0.56, 0.79, 1.31, 1.39, 1.93, 2.17, 2.47, 2.61], [0.41, 0.48, 0.66, 0.94, 1.42, 1.62, 2.44, 2.56, 2.72, 3.6, 3.66, 3.92, 4.12, 4.26, 4.76, 4.88, 5.48, 5.64, 5.8], [0.41, 0.48, 1.36, 1.52, 2.42, 2.42, 2.6, 3.18, 3.33, 3.56, 3.76, 3.9, 4.22, 4.58, 4.88, 5.08, 5.54, 5.7, 5.84], [0.41, 0.86, 0.97, 2.22, 2.34, 2.86, 3.08, 3.14, 3.38, 3.52], [0.41, 0.53, 0.61, 0.83, 1.33, 1.55, 2.1, 2.11, 2.91, 3.01, 3.31, 3.79, 4.25], [0.41, 0.6, 1.34, 1.52, 1.98, 2.1, 2.3, 2.46], [0.41, 0.48, 0.78, 1.48, 1.72, 1.88, 2.54, 2.66, 3.1, 3.44, 3.78, 3.78, 3.78], [0.41, 1.27, 1.63, 1.69, 1.89, 2.39, 2.59, 2.91, 3.39, 3.81, 3.99, 4.25], [0.39, 0.65, 0.95, 1.17, 1.33, 1.99, 2.29, 2.37, 2.53, 2.69, 3.11]],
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

    // notas laterais: o que a voz não diz (cocho, comp-podre, est-geladeira, ficha-comidas, ene-*); saem no corte
    const nota = (k, titulo, cor, itens, at) => Q.notas(k, { titulo, cor, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    const FRI = 'ui-jogo/inventario/Container_Fridge';
    nota(0, 'EM JOGO', R, [[C, 'CADA CARNE', '440 CAL', B], ['Status_Hunger', 'CADA UMA', 'TIRA 80 DE FOME', V], [C, 'AS 40', '17.600 CAL', R]], na(0, 'energia'));
    nota(1, 'E A PODRE?', X, [['ui-jogo/inventario/Container_Composter', 'COMPOSTEIRA', 'VIRA COMPOSTO', V], [CP, 'DAR A ANIMAL', 'ELE NÃO COME', R]], na(1, 'Não'));
    nota(2, 'PODRE EM', A, [['Item_Chicken', 'COXA DE FRANGO', '4 DIAS', R], ['Item_Bacon', 'BACON', '5 DIAS', A], ['Item_Ham', 'PRESUNTO', '10 DIAS', V], ['Item_Salami', 'SALAME', '15 DIAS', V]]);
    nota(3, 'NA GELADEIRA', G, [[C, 'FRESCA', '10 DIAS', V], [CP, 'PODRE EM', '20 DIAS', X], [LZ, 'SEM ENERGIA', 'PRAZO NORMAL', R]]);
    nota(4, 'ENVELHECE', G, [[C, 'NA MESA', 'NORMAL', R], [FRI, 'GELADEIRA', '5× MAIS LENTO', A]]);
    nota(5, 'OUTROS MODOS', A, [[LZ, 'EXTINÇÃO', 'MESMO PRAZO', A], [LZ, 'SURTO', 'ATÉ 2 MESES', V], [LZ, 'SEIS MESES DEPOIS', 'SEM LUZ', R]], na(5, 'Apocalipse'));
    nota(6, 'DESCONGELA EM', G, [[FRI, 'GELADEIRA LIGADA', '3 HORAS', V], [C, 'LUGAR QUENTE', '15 MIN', R]]);
    nota(7, 'E COZINHAR?', A, [[C, 'A CARNE', 'MANTÉM A IDADE', R], ['Item_PotFull', 'PANELA DE MACARRÃO', 'IDADE ZERA', V]]);
    nota(8, 'PODRE EM', X, [[C, 'ENTROU COM 1 DIA', '3 DIAS', V], [C, 'ENTROU COM 2 DIAS', '2 DIAS', A], [C, 'ENTROU COM 3 DIAS', '1 DIA', R]]);
    nota(9, 'GERADOR', A, [[GEL, 'LIGA O', 'FREEZER', V], ['Item_Generator', 'CONDIÇÃO ATÉ 20%', 'PODE PEGAR FOGO', R]]);
    nota(10, 'PODRE EM', A, [['Item_Cabbage', 'REPOLHO', '4 DIAS', R], ['Item_Carrots', 'CENOURA', '8 DIAS', A], ['Item_Tomato', 'TOMATE', '12 DIAS', A], ['Item_Onion', 'CEBOLA', '28 DIAS', V]]);
    nota(11, 'NÃO ESTRAGA', V, [['Item_CannedCorn', 'LATA FECHADA'], ['Item_SpagettiRaw', 'MACARRÃO'], ['Item_PeanutButter', 'MANTEIGA DE AMENDOIM']]);
    nota(12, 'PODRE EM', A, [[C, 'CARNE', '4 DIAS', R], [BT, 'BATATA', '280 DIAS', V], ['Item_CannedCorn', 'LATA FECHADA', 'NUNCA', V]]);

    // T0 gancho (A): 40 carnes, podres, mais de 4 dias
    b(0, { n: LZ, titulo: 'SE A ENERGIA CAIR', cor: R, at: na(0, 'quarenta') }, [{ cel: [
      { n: C, lab: 'NO FREEZER', val: '40', de: 0, ate: 40, fr: 20, cor: B, at: na(0, 'quarenta') }, seta(R, na(0, 'apodrecem')),
      { n: CP, lab: 'FICAM', val: 'PODRES', cor: X, borda: X, at: na(0, 'apodrecem') },
      { n: 'Item_AlarmClock', lab: 'POUCO MAIS DE', val: '4 DIAS', de: 0, ate: 4, fmt: v => v + ' DIAS', fr: 16, cor: R, at: na(0, 'pouco') - 3 }], max: 260 }]);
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
    b(10, { n: BT, titulo: 'BATATA FORA DA GELADEIRA', cor: V, at: na(10, 'batata') }, [{ cel: [{ n: BT, lab: 'BATATA', cor: V, at: na(10, 'geladeira') }, seta(V, na(10, 'duzentos')), { n: 'Item_AlarmClock', lab: 'SÓ APODRECE EM', val: '280 DIAS', de: 0, ate: 280, fmt: v => Math.round(v) + ' DIAS', fr: 8, cor: V, borda: V, at: na(10, 'duzentos') }], max: 420 }]);
    // T11 (B): a regra
    b(11, { n: LZ, titulo: 'ANTES DO FIM DA ENERGIA', cor: V, at: na(11, 'congele') }, [{ lista: [{ n: C, txt: 'CONGELE CARNE FRESCA', ok: true, at: na(11, 'congele') }, { n: BT, txt: 'GUARDE BATATA', ok: true, at: na(11, 'guarde') }] }]);
    // T12 (C): a pergunta
    b(12, { n: CP, titulo: 'CARNES PODRES', cor: A, at: na(12, 'perdeu') }, [{ cel: [CP, 'Item_ChickenRotten', 'Item_SteakRotten', 'Item_FishFilletRotten'].map((n, i) => ({ n, at: na(12, 'perdeu') + i * 4 })) }]);
  },
};
