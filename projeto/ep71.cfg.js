// EP 71 — Couro de bezerro: 6 ou 12 tiras (B42.22). Roteiro: roteiros/ep71-couro-bezerro.md.
// Fatos (info-validada): os do cabeçalho do roteiro. Modais só pelo kit (Q.bloco): entram na palavra e saem na fala seguinte.
const LAB = 'PROJECT ZOMBOID · <b>COURO</b>';
const TXT = [
  "Essa pele de bezerro rende seis tiras. Ou doze. Depende de um passo.",
  "Primeiro, o básico: tire a carne no Cavalete para Amaciar Couro. O pelo fica.",
  "No Barril de Tanino, curtir com mistura de cérebro faz couro. Até com pelo.",
  "Com pelo, o couro é pequeno. Seco no suporte, ele dá seis tiras.",
  "Só que, depois de curtido, o pelo não sai mais. Ficam seis tiras.",
  "Tire o pelo antes de curtir, e a mesma pele vira média. Couro médio rende doze tiras.",
  "E tem mais: gasta a mesma mistura de cérebro e seca no mesmo tempo.",
  "Segue o Manual: no próximo, a bolsa que não ajuda dentro da mochila.",
  "Para tirar o pelo, leve uma raspadeira ao cavalete e escolha Remover Pelo.",
  "Mas tem um detalhe: couro médio pede outro suporte de secagem. Monte o médio.",
  "E o couro médio faz o Saco de Pele, com Costura um, a habilidade de costurar.",
  "Resumindo: tire o pelo antes de curtir. São doze tiras em vez de seis.",
  "Sua pele de bezerro vai dar seis tiras ou doze?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // pátio do couro no verão (P20): camisa xadrez, jeans e bota; sem chapéu, sem mochila
  visual: { itens: ['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_Black'], gasto: { sujeira: .2 } },
  sfxDaCena: true,
  mundo: true,   // vento e vida no fundo (P33)
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.09 },
  PAL: [[0, 0.2, 0.5, 0.68, 1.22, 1.7, 1.86, 2.66, 2.94, 3.56, 3.9, 4.12, 4.24], [0.41, 1.1, 1.14, 2.12, 2.2, 2.34, 2.6, 2.76, 3.26, 3.56, 4.2, 4.66, 4.78, 4.94], [0.39, 0.47, 0.73, 0.83, 1.49, 1.79, 1.99, 2.35, 2.51, 2.97, 3.23, 3.85, 4.15, 4.35], [0.35, 0.51, 1.09, 1.17, 1.37, 1.43, 2.19, 2.51, 2.63, 3.41, 3.51, 3.69, 4.01], [0.41, 0.62, 1.18, 1.6, 1.67, 2.44, 2.68, 2.9, 3.1, 3.42, 4.14, 4.48, 4.78], [0.41, 0.59, 0.69, 0.91, 1.35, 1.51, 1.95, 2.35, 2.43, 2.71, 3.09, 3.39, 4.11, 4.27, 4.67, 5.12, 5.33], [0.41, 0.5, 0.58, 1.26, 1.54, 1.76, 2.04, 2.46, 2.62, 3.1, 3.32, 3.66, 3.8, 4.06], [0.41, 0.64, 0.72, 1.32, 1.4, 2.1, 2.18, 2.58, 2.74, 2.9, 3.28, 3.54, 3.72], [0.41, 0.53, 0.75, 0.91, 1.49, 1.59, 1.81, 2.43, 2.53, 3.05, 3.27, 3.71, 4.21], [0.41, 0.52, 0.64, 0.72, 1.44, 1.58, 2.02, 2.28, 2.68, 3.14, 3.36, 4.2, 4.38, 4.52], [0.37, 0.49, 0.55, 0.75, 1.13, 1.33, 1.47, 1.83, 1.93, 2.41, 2.57, 3.0, 3.41, 3.45, 3.93, 4.05], [0.41, 1.17, 1.35, 1.45, 1.71, 2.19, 2.39, 3.11, 3.35, 3.57, 4.07, 4.13, 4.27, 4.49], [0.41, 0.61, 0.75, 0.91, 1.33, 1.47, 1.97, 1.97, 2.55, 2.58]],
  OFF: 0.1, cauda: 24,
  pausas: [0.55, 0.4, 0.4, 1.2, 0.6, 1.1, 0.8, 0.8, 0.5, 0.4, 1.0, 0.5, 0.1],
  T: [0.0, 4.9, 10.33, 15.11, 20.62, 26.37, 33.14, 38.16, 42.77, 47.66, 52.61, 57.87, 62.93], END: 66.42,
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'COM PELO VOCÊ', b: 'PERDE METADE', col: 'red', size: 104 },
    { i: 1, a: 'PRIMEIRO', b: 'TIRE A CARNE', col: 'yellow', size: 100 },
    { i: 2, a: 'O JOGO DEIXA', b: 'CURTIR COM PELO', col: 'red', size: 86 },
    { i: 3, a: 'COM PELO', b: 'SÓ SEIS', col: 'red', size: 104 },
    { i: 4, a: 'DEPOIS DE CURTIR', b: 'O PELO FICA', col: 'red', size: 84 },
    { i: 5, a: 'SEM PELO', b: 'VIRA MÉDIA', col: 'green', size: 104 },
    { i: 6, a: 'MESMO CUSTO', b: 'O DOBRO', col: 'green', size: 96 },
    { i: 7, a: 'O PRÓXIMO', b: 'É A BOLSA', col: 'yellow', size: 104 },
    { i: 8, a: 'PARA TIRAR', b: 'O PELO', col: 'yellow', size: 100 },
    { i: 9, a: 'OUTRO', b: 'SUPORTE', col: 'yellow', size: 104 },
    { i: 10, a: 'COURO MÉDIO', b: 'SACO DE PELE', col: 'green', size: 96 },
    { i: 11, a: 'TIRE O PELO', b: 'ANTES', col: 'green', size: 100 },
    { i: 12, a: 'SEIS', b: 'OU DOZE?', col: 'yellow', size: 104 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0)), seg = E.PAL && E.PAL[i] && E.PAL[i][t.slice(0, p).split(' ').filter(Boolean).length];
      const q = seg != null ? Math.round(seg * 30) : Math.round(p / t.length * fal * 30) - 2;
      return Math.max(ini(i), Math.min(fr(i, 0) + q, fr(i, 0) + dur(i) - 30)); };
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens: itens.map(([n, l, v, c]) => [n, l, v, c]), at: Math.min(at ?? ini(k) + 12, fr(k, 0) + Math.max(14, dur(k) - 140)), ate: k + 1 < NF ? fr(k + 1, 0) : fr(k, 0) + 82 });
    const b = (k, h, linhas) => { const ult = Math.max(...linhas.flatMap(l => (l.cel || l.conta || l.muda || l.lados || l.lista || [l]).map(c => c.at || 0))); const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), ult + 62)); /* a última linha fica 2 s */ return id; };
    nota(0, "PELE POR TAMANHO", [["Item_LeatherHide_CowBlack", "VACA E TOURO", "PELE GRANDE", B], ["Item_LeatherHide_SheepWhite", "OVELHA E PORCO", "PELE MÉDIA", B]], na(0, "bezerro"));
    nota(1, "PARA MONTAR O CAVALETE", [["Item_Hammer", "FERRAMENTA", "MARTELO", B], ["Item_Nails", "MATERIAL", "2 TÁBUAS E 2 PREGOS", B]], na(1, "carne"));
    nota(2, "A MISTURA E O COURO", [["Item_BrainTan", "TIGELA COM ÁGUA", "+ 1 CÉREBRO", B], ["Item_LeatherHide_CrudeTainted", "COURO CURTIDO", "SAI MOLHADO", B]], na(2, "couro"));
    nota(3, "USOS DAS TIRAS", [["Item_LeatherStrips", "CINTO: 2", "COSTURA 2", B], ["Item_LeatherStrips", "MOCHILA P.", "2 TIRAS", B]], na(3, "tiras"));
    nota(4, "SE FICAR COM PELO", [["Item_Sack_StitchedHide", "SACO DE PELE", "NÃO ENTRA", R], ["Item_Thread", "CHAPÉU (COSTURA 4)", "ACEITA COM PELO", V]], na(4, "pelo"));
    nota(5, "OUTRAS PEÇAS DE COURO MÉDIO", [["Item_Button", "JAQUETA DE PELE", "3 BOTÕES", B], ["Item_Thread", "MOCHILA PEQUENA", "COSTURA 5", V]], na(5, "pele"));
    nota(6, "NA SECAGEM", [["Item_LeatherHide_CrudeTainted", "CHUVA NO SUPORTE", "MOLHA O COURO", B], ["Item_LeatherHide_CrudeTainted", "NEVE", "MOLHA METADE", R]], na(6, "seca"));
    nota(7, "TIRAS DE COURO", [["Item_LeatherStrips", "CADA TIRA PESA", "0,2", B], ["Item_LeatherStrips", "SERVE PARA", "AMARRAR", B]], na(7, "Manual"));
    nota(8, "COMO FAZER A RASPADEIRA", [["Item_FleshingTool", "DE OSSO", "ENTALHE 2 E 1 OSSO", B], ["Item_FleshingTool", "DE METAL", "FERRARIA 3", B]], na(8, "cavalete"));
    nota(9, "SUPORTE MÉDIO PEDE", [["Item_Branch", "VARAS LONGAS", "6", B], ["Item_Twine", "BARBANTES", "8", B]], na(9, "detalhe"));
    nota(10, "O SACO DE PELE", [["Item_Sack_StitchedHide", "CAPACIDADE", "20", B], ["Item_Sack_StitchedHide", "PESO DO CONTEÚDO", "REDUZ 50%", V]], na(10, "Saco"));
    nota(11, "NO AÇOUGUE", [["Item_LeatherHide_CowBlack", "PELE SÓ SAI", "NO GANCHO", B], ["Item_LeatherHide_SheepWhite", "NO CHÃO", "SEM COURO", R]], na(11, "Resumindo"));
    nota(12, "OUTRAS PEÇAS DE COURO", [["Item_LeatherHide_Crude", "LUVAS E CALÇA", "COSTURA 6", B], ["Item_LeatherHide_Crude", "LUVAS E CALÇA", "SÓ SEM PELO", B]], na(12, "pele"));
    b(0, { n: 'Item_LeatherStrips', titulo: 'TIRAS DE COURO', cor: A, at: na(0, 'seis') }, [{ cel: [{ n: 'Item_LeatherStrips', lab: 'TIRAS', val: '6', cor: B, at: na(0, 'seis') }, { s: 'OU', cor: A, at: na(0, 'Ou') }, { n: 'Item_LeatherStrips', lab: 'TIRAS', val: '12', cor: V, at: na(0, 'Ou') }], max: 320 }]);
    b(1, { n: 'Item_Hammer', titulo: 'CAVALETE', cor: A, at: na(1, 'Cavalete') }, [{ frase: 'TIRAR A CARNE', cor: A, at: na(1, 'Cavalete') }]);
    b(2, { n: 'Item_BrainTan', titulo: 'BARRIL DE TANINO', cor: A, at: na(2, 'curtir') }, [{ frase: 'CURTIR: MISTURA DE CÉREBRO', cor: A, at: na(2, 'curtir') }, { frase: 'COM PELO: ACEITA', cor: V, at: na(2, 'cérebro') }]);
    b(3, { n: 'Item_LeatherStrips', titulo: 'COURO PEQUENO', cor: R, at: na(3, 'pequeno') }, [{ frase: 'PELE PEQUENA', cor: R, at: na(3, 'pequeno') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'COM PELO', de: 0, ate: 6, un: 'TIRAS', cor: R, fr: 18, at: na(3, 'seis') - 9 }] }]);
    b(4, { n: 'Item_LeatherStrips', titulo: 'CURTIDO', cor: R, at: na(4, 'curtido') }, [{ frase: 'O PELO FICA', cor: R, at: na(4, 'curtido') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'COM PELO', de: 0, ate: 6, un: 'TIRAS', cor: R, fr: 14, at: na(4, 'sai') }] }]);
    b(5, { n: 'Item_LeatherStrips', titulo: 'ANTES DE CURTIR', cor: V, at: na(5, 'antes') }, [{ frase: 'PEQUENA → MÉDIA', cor: V, at: na(5, 'média') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'SEM PELO', de: 6, ate: 12, un: 'TIRAS', cor: V, fr: 24, at: na(5, 'rende') }] }]);
    b(6, { n: 'Item_BrainTan', titulo: 'MESMO CUSTO', cor: V, at: na(6, 'mistura') }, [{ frase: 'MESMA MISTURA', cor: V, at: na(6, 'mistura') }, { frase: 'MESMO TEMPO', cor: V, at: na(6, 'cérebro') }]);
    b(7, { n: 'Item_LeatherStrips', titulo: 'RENDA O DOBRO', cor: A, at: na(7, 'Manual') }, [{ frase: 'PRÓXIMO: A BOLSA NA MOCHILA', cor: A, fs: 34, at: na(7, 'bolsa') }]);
    b(8, { n: 'Item_FleshingTool', titulo: 'NO CAVALETE', cor: A, at: na(8, 'raspadeira') }, [{ frase: 'RASPADEIRA', cor: A, at: na(8, 'raspadeira') }, { frase: 'REMOVER PELO', cor: A, at: na(8, 'cavalete') }]);
    b(9, { n: 'Item_Branch', titulo: 'SECAGEM', cor: A, at: na(9, 'couro') }, [{ frase: 'COURO MÉDIO → SUPORTE MÉDIO', cor: A, fs: 34, at: na(9, 'suporte') }]);
    b(10, { n: 'Item_Sack_StitchedHide', titulo: 'SACO DE PELE', cor: V, at: na(10, 'Saco') }, [{ frase: 'COSTURA 1', cor: V, at: na(10, 'um,') }]);
    b(11, { n: 'Item_LeatherStrips', titulo: 'RESUMINDO', cor: V, at: na(11, 'Resumindo') }, [{ frase: 'TIRE O PELO ANTES', cor: V, at: na(11, 'tire') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'SEM PELO', de: 0, ate: 12, un: '', cor: V, fr: 18, at: na(11, 'antes') }, { n: 'Item_LeatherStrips', lab: 'COM PELO', de: 0, ate: 6, un: '', cor: R, fr: 10, at: na(11, 'antes') }] }]);
    b(12, { n: 'Item_LeatherStrips', titulo: 'TIRAS DE COURO', cor: A, at: na(12, 'pele') }, [{ frase: '6 OU 12 TIRAS?', cor: A, at: na(12, 'pele') }]);
  },
};
