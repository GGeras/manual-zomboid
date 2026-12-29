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
    { i: 8, a: 'PARA FAZER', b: 'REMOVER PELO', col: 'yellow', size: 100 },
    { i: 9, a: 'OUTRO', b: 'SUPORTE', col: 'yellow', size: 104 },
    { i: 10, a: 'COM ELE', b: 'SACO DE PELE', col: 'green', size: 96 },
    { i: 11, a: 'TIRE O PELO', b: 'ANTES', col: 'green', size: 100 },
    { i: 12, a: 'SEIS', b: 'OU DOZE?', col: 'yellow', size: 104 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(p / t.length * fal * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens: itens.map(([n, l, v, c]) => [n, l, v, c]), at: Math.min(at ?? ini(k) + 12, fr(k, 0) + Math.max(14, dur(k) - 140)), ate: k + 1 < NF ? fr(k + 1, 0) : fr(k, 0) + 76 });
    const b = (k, h, linhas) => { const ult = Math.max(...linhas.flatMap(l => (l.cel || l.conta || l.muda || l.lados || l.lista || [l]).map(c => c.at || 0))); const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), ult + 62)); /* a última linha fica 2 s */ return id; };
    nota(0, "PELE POR TAMANHO", [["Item_LeatherHide_CowBlack", "VACA E TOURO", "PELE GRANDE", B], ["Item_LeatherHide_SheepWhite", "OVELHA E PORCO", "PELE MÉDIA", V]], na(0, "bezerro"));
    nota(1, "PARA MONTAR O CAVALETE", [["Item_Hammer", "FERRAMENTA", "MARTELO", B], ["Item_Nails", "MATERIAL", "2 TÁBUAS E 2 PREGOS", V]], na(1, "carne"));
    nota(2, "A MISTURA E O COURO", [["Item_BrainTan", "TIGELA COM ÁGUA", "+ 1 CÉREBRO", B], ["Item_LeatherHide_CrudeTainted", "COURO CURTIDO", "SAI MOLHADO", V]], na(2, "couro"));
    nota(3, "USOS DAS TIRAS", [["Item_LeatherStrips", "CINTO: 2", "COSTURA 2", B], ["Item_LeatherStrips", "MOCHILA P.", "2 TIRAS", V]], na(3, "tiras"));
    nota(4, "SE FICAR COM PELO", [["Item_Sack_StitchedHide", "SACO DE PELE", "NÃO ENTRA", B], ["Item_Thread", "CHAPÉU (COSTURA 4)", "ACEITA COM PELO", V]], na(4, "pelo"));
    nota(5, "OUTRAS PEÇAS DE COURO MÉDIO", [["Item_Button", "JAQUETA DE PELE", "3 BOTÕES", B], ["Item_Thread", "MOCHILA PEQUENA", "COSTURA 5", V]], na(5, "pele"));
    nota(6, "NA SECAGEM", [["Item_LeatherHide_CrudeTainted", "CHUVA NO SUPORTE", "MOLHA O COURO", B], ["Item_LeatherHide_CrudeTainted", "NEVE", "MOLHA METADE", V]], na(6, "seca"));
    nota(7, "TIRAS DE COURO", [["Item_LeatherStrips", "CADA TIRA PESA", "0,2", B], ["Item_LeatherStrips", "SERVE PARA", "AMARRAR", V]], na(7, "Manual"));
    nota(8, "COMO FAZER A RASPADEIRA", [["Item_FleshingTool", "DE OSSO", "ENTALHE 2 E 1 OSSO", B], ["Item_FleshingTool", "DE METAL", "FERRARIA 3", V]], na(8, "cavalete"));
    nota(9, "SUPORTE MÉDIO PEDE", [["Item_Branch", "VARAS LONGAS", "6", B], ["Item_Twine", "BARBANTES", "8", V]], na(9, "detalhe"));
    nota(10, "O SACO DE PELE", [["Item_Sack_StitchedHide", "CAPACIDADE", "20", B], ["Item_Sack_StitchedHide", "PESO DO CONTEÚDO", "REDUZ 50%", V]], na(10, "Saco"));
    nota(11, "SÓ NO GANCHO", [["Item_LeatherHide_CowBlack", "NO CHÃO", "SEM PELE", B], ["Item_LeatherHide_SheepWhite", "OVELHA", "E CERVO", V]], na(11, "Resumindo"));
    nota(12, "OUTRAS PEÇAS DE COURO", [["Item_LeatherHide_Crude", "LUVAS E CALÇA", "COSTURA 6", B], ["Item_LeatherHide_Crude", "LUVAS E CALÇA", "SÓ SEM PELO", V]], na(12, "pele"));
    b(0, { n: 'Item_LeatherStrips', titulo: 'TIRAS DE COURO', cor: A, at: na(0, 'seis') }, [{ cel: [{ n: 'Item_LeatherStrips', lab: 'TIRAS', val: '6', cor: B, at: na(0, 'seis') }, { s: 'OU', cor: A, at: na(0, 'Ou') }, { n: 'Item_LeatherStrips', lab: 'TIRAS', val: '12', cor: V, at: na(0, 'Ou') }], max: 320 }]);
    b(1, { n: 'Item_Hammer', titulo: 'CAVALETE', cor: A, at: na(1, 'Cavalete') }, [{ frase: 'TIRAR A CARNE', cor: A, at: na(1, 'Cavalete') }]);
    b(2, { n: 'Item_BrainTan', titulo: 'BARRIL DE TANINO', cor: A, at: na(2, 'curtir') }, [{ frase: 'CURTIR: MISTURA DE CÉREBRO', cor: A, at: na(2, 'curtir') }]);
    b(3, { n: 'Item_LeatherStrips', titulo: 'COURO PEQUENO', cor: R, at: na(3, 'pequeno') }, [{ frase: 'PELE PEQUENA', cor: R, at: na(3, 'pequeno') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'COM PELO', de: 0, ate: 6, un: 'TIRAS', cor: R, fr: 18, at: na(3, 'seis') - 2 }] }]);
    b(4, { n: 'Item_LeatherStrips', titulo: 'CURTIDO', cor: R, at: na(4, 'curtido') }, [{ frase: 'O PELO FICA', cor: R, at: na(4, 'curtido') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'COM PELO', de: 0, ate: 6, un: 'TIRAS', cor: R, fr: 14, at: na(4, 'Ficam') - 4 }] }]);
    b(5, { n: 'Item_LeatherStrips', titulo: 'ANTES DE CURTIR', cor: V, at: na(5, 'antes') }, [{ frase: 'PEQUENA → MÉDIA', cor: V, at: na(5, 'média') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'SEM PELO', de: 6, ate: 12, un: 'TIRAS', cor: V, fr: 24, at: na(5, 'rende') }] }]);
    b(6, { n: 'Item_BrainTan', titulo: 'MESMO CUSTO', cor: V, at: na(6, 'mistura') }, [{ frase: 'MESMA MISTURA', cor: V, at: na(6, 'mistura') }]);
    b(7, { n: 'Item_LeatherStrips', titulo: 'RENDA O DOBRO', cor: A, at: na(7, 'Manual') }, [{ frase: 'PRÓXIMO: A BOLSA NA MOCHILA', cor: A, fs: 34, at: na(7, 'bolsa') }]);
    b(8, { n: 'Item_FleshingTool', titulo: 'NO CAVALETE', cor: A, at: na(8, 'raspadeira') }, [{ frase: 'RASPADEIRA', cor: A, at: na(8, 'raspadeira') }]);
    b(9, { n: 'Item_Branch', titulo: 'SECAGEM', cor: A, at: na(9, 'couro') }, [{ frase: 'COURO MÉDIO → SUPORTE MÉDIO', cor: A, fs: 34, at: na(9, 'suporte') }]);
    b(10, { n: 'Item_Sack_StitchedHide', titulo: 'SACO DE PELE', cor: V, at: na(10, 'Saco') }, [{ frase: 'COSTURA 1', cor: V, at: na(10, 'um,') }]);
    b(11, { n: 'Item_LeatherStrips', titulo: 'RESUMINDO', cor: V, at: na(11, 'Resumindo') }, [{ frase: 'TIRE O PELO ANTES', cor: V, at: na(11, 'tire') }, { conta: [{ n: 'Item_LeatherStrips', lab: 'SEM PELO', de: 0, ate: 12, un: 'TIRAS', cor: V, fr: 18, at: na(11, 'doze') }] }]);
    b(12, { n: 'Item_LeatherStrips', titulo: 'TIRAS DE COURO', cor: A, at: na(12, 'seis') }, [{ frase: '6 OU 12 TIRAS?', cor: A, at: na(12, 'seis') }]);
  },
};
