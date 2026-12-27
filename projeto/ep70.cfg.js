// EP 70 — O mês errado mata a horta (B42.22). Roteiro: roteiros/ep70-calendario-horta.md.
// Fatos (info-validada): agr-inicio-julho, agr-mes-batata, agr-batata-mes-ruim, agr-menu-sem-aviso, agr-fora-do-mes, agr-mes-ruim-mata, agr-mes-rabanete, cou-bezerro, bat-meses, agr-pacotes-epoca, agr-mes-ruim-excecao, agr-mes-tomate, agr-mes-repolho-cenoura, agr-mes-couve-alface, agr-condenada-dobro, agr-melhor-mes-saude, agr-sem-nov-dez, agr-inverno, agr-risco-sorteio, sem-inteiro, sem-uma, sem-nao-estraga, sem-estagio, sem-apodrece.
const LAB = 'PROJECT ZOMBOID · <b>HORTA</b>';
const TXT = [
  "Sua batata de julho morre em agosto. E o jogo deixa você plantar.",
  "No modo Apocalipse, o jogo começa em nove de julho.",
  "Época de Plantio são os meses certos para plantar. Os da batata vão de fevereiro a abril.",
  "Julho fica fora. Mesmo assim, na terra arada, o menu Semear planta a batata sem reclamar.",
  "Só que ela nasce condenada e perde saúde mais depressa.",
  "E o pior: agosto é o mês ruim dela.",
  "Ao ar livre, planta no mês ruim dela quase sempre morre em menos de dois dias. Até a plantada na época certa.",
  "Segue o Manual: depois, a pele de bezerro que rende o dobro sem pelo.",
  "O que fazer em julho? Are a terra, escolha Semear e plante rabanete.",
  "É o Melhor Mês dele: a planta nasce com mais saúde.",
  "Guarde a batata para março e colha antes de agosto.",
  "Os pacotes de batata, rabanete, couve e alface ensinam a época.",
  "Resumindo: em julho, plante rabanete e deixe a batata para março.",
  "E a sua primeira batata, passou de agosto?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  visual: { itens: ['Shirt_Lumberjack', 'Dungarees', 'Shoes_WorkBoots', 'Hat_StrawHat'], gasto: { sujeira: .3 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.12 },
  OFF: 0.1, cauda: 36,
  pausas: [1.1, 0.7, 1.1, 0.7, 1.1, 0.7, 1.1, 1.1, 0.7, 0.7, 0.7, 1.1, 0.7, 0.1],
  T: [0.0, 5.63, 10.73, 17.9, 23.59, 28.02, 32.01, 39.98, 45.51, 50.61, 53.95, 57.42, 64.02, 68.88], END: 72.18,
  PAL: [[0.14, 0.48, 0.96, 1.08, 1.32, 1.63, 1.95, 2.88, 3.03, 3.25, 3.53, 3.89, 4.17], [0.31, 0.57, 0.98, 2.49, 2.7, 3.03, 3.42, 3.69, 4.07, 4.17], [0.46, 0.98, 1.15, 1.45, 1.53, 1.68, 2.09, 2.42, 2.67, 3.45, 3.67, 3.8, 4.39, 4.68, 4.87, 5.55, 5.79], [0.29, 0.58, 0.78, 0.98, 1.2, 1.66, 1.95, 2.29, 2.8, 2.99, 3.17, 3.49, 3.93, 4.06, 4.5, 4.69], [0.25, 0.61, 0.67, 1.08, 1.45, 2.07, 2.24, 2.58, 2.91, 3.09], [0.3, 0.61, 0.83, 1.45, 2.05, 2.23, 2.25, 2.5, 2.8], [0.3, 0.51, 0.79, 1.26, 1.59, 1.76, 2.0, 2.29, 2.49, 2.86, 3.1, 3.54, 3.8, 4.42, 4.53, 4.75, 5.47, 5.67, 5.93, 6.33, 6.58, 6.94], [0.29, 0.75, 0.89, 1.39, 1.78, 1.98, 2.29, 2.44, 2.86, 3.16, 3.54, 3.68, 4.04, 4.22], [0.3, 0.44, 0.63, 0.97, 1.19, 1.71, 2.15, 2.2, 2.55, 3.06, 3.37, 3.55, 3.79], [0.3, 0.51, 0.64, 0.91, 1.12, 1.45, 1.48, 1.79, 2.13, 2.21, 2.52], [0.5, 0.8, 0.92, 1.36, 1.57, 1.76, 1.96, 2.13, 2.4, 2.42], [0.29, 0.54, 1.16, 1.29, 2.2, 2.97, 3.6, 3.66, 4.39, 4.99, 5.14], [0.57, 1.26, 1.37, 1.58, 1.93, 2.48, 2.69, 2.99, 3.17, 3.56, 3.79], [0.79, 1.06, 1.13, 1.25, 1.68, 2.13, 2.46, 2.65]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "SUA BATATA", b: "DE JULHO", col: 'red', size: 104 },
    { i: 1, a: "O JOGO", b: "COMEÇA EM JULHO", col: 'yellow', size: 88 },
    { i: 2, a: "ÉPOCA DE", b: "PLANTIO", col: 'green', size: 104 },
    { i: 3, a: "O JOGO", b: "DEIXA PLANTAR", col: 'red', size: 88 },
    { i: 4, a: "NASCE", b: "CONDENADA", col: 'red', size: 104 },
    { i: 5, a: "AGOSTO:", b: "MÊS RUIM", col: 'red', size: 104 },
    { i: 6, a: "NO MÊS RUIM", b: "ELA MORRE", col: 'red', size: 104 },
    { i: 7, a: "O PRÓXIMO", b: "É O COURO", col: 'yellow', size: 104 },
    { i: 8, a: "EM JULHO:", b: "RABANETE", col: 'green', size: 104 },
    { i: 9, a: "MELHOR", b: "MÊS", col: 'green', size: 104 },
    { i: 10, a: "BATATA", b: "SÓ EM MARÇO", col: 'green', size: 88 },
    { i: 11, a: "LEIA OS", b: "PACOTES", col: 'yellow', size: 104 },
    { i: 12, a: "RESUMINDO", b: "JULHO E MARÇO", col: 'green', size: 88 },
    { i: 13, a: "PASSOU DE", b: "AGOSTO?", col: 'yellow', size: 104 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const PT = 'Item_Potato', RB = 'Item_Radish', SD = 'Item_Seeds_Radish';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); const ats = [h.at]; (function v(o) { if (Array.isArray(o)) o.forEach(v); else if (o && typeof o === 'object') { if (o.at != null) ats.push(o.at); Object.values(o).forEach(v); } })(linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), Math.max(...ats) + 62)); return id; };
    const nota = (k, titulo, cor, itens, at) => Q.notas(k, { titulo, cor, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, "OUTRAS ÉPOCAS", A, [["Item_Tomato", "TOMATE", "ABRIL A JUNHO", A], ["Item_Cabbage", "REPOLHO", "FEV. A JULHO", A]], na(0, "jogo"));
    nota(1, "PARA PLANTAR", A, [["Item_Potato", "BATATA SERVE", "INTEIRA, CRUA", A], ["Item_Potato", "POR QUADRADO", "1 SEMENTE", A]], na(1, "jogo"));
    nota(2, "OUTROS MESES", A, [["Item_Carrots", "CENOURA", "FEV. A JULHO", A], ["Item_Cabbage", "COUVE", "FEV. A AGOSTO", A]], na(2, "plantar"));
    nota(3, "COMO VER A ÉPOCA", A, [["Item_Potato", "AGRIC.", "NÍVEL 6", A], ["Item_Potato", "OU A RECEITA", "DA PLANTA", A]], na(3, "fora"));
    nota(4, "PLANTA CONDENADA", A, [["Item_Potato", "GANHA SAÚDE", "PELA METADE", A], ["Item_Potato", "NASCE COM", "37 A 43", A]], na(4, "saúde"));
    nota(5, "DEPOIS DE AGOSTO", A, [["Item_Potato", "BATATA RUIM", "ATÉ JANEIRO", A], ["Item_Potato", "NOV. E DEZ.", "NADA SE PLANTA", A]], na(5, "agosto"));
    nota(6, "QUEM RESISTE", A, [["Item_Carrots", "CENOURA", "DA FASE 4", A], ["Item_Cabbage", "COUVE", "DA FASE 3", A]], na(6, "planta"));
    nota(7, "NO INVERNO", A, [["Item_Cabbage", "AO AR LIVRE", "RESISTENTES", A], ["Item_Cabbage", "REPOLHO", "AGUENTA FRIO", A]], na(7, "Manual"));
    nota(8, "ATENÇÃO", A, [["Item_Radish", "AGOSTO", "NÃO IDEAL", A], ["Item_Radish", "MÊS RUIM", "SET. A JAN.", A]], na(8, "julho"));
    nota(9, "RABANETE DE JULHO", A, [["Item_Radish", "NASCE COM", "57 A 63", A], ["Item_Radish", "COLHE EM", "CERCA DE 30 DIAS", A]], na(9, "Mês"));
    nota(10, "GUARDANDO", A, [["Item_Potato", "SEMENTE", "NÃO VENCE", A], ["Item_Potato", "ABRIL", "NÃO IDEAL", A]], na(10, "batata"));
    nota(11, "MÊS DESFAVORÁVEL", A, [["Item_Cabbage", "AGRIC. 0", "55%", A], ["Item_Cabbage", "CADA NÍVEL", "−5 PONTOS", A]], na(11, "pacotes"));
    nota(12, "LEMBRE", A, [["Item_Potato", "BATATA EM JULHO", "CONDENADA", A], ["Item_Potato", "EM AGOSTO", "MÊS RUIM", A]], na(12, "Resumindo"));
    nota(13, "SEMENTE DA COLHEITA", A, [["Item_Potato", "SÓ SAI", "NA FLOR", A], ["Item_Potato", "PASSOU DISSO", "APODRECE", A]], na(13, "batata"));

    b(0, { n: PT, titulo: 'BATATA DE JULHO', cor: R, at: na(0, 'julho') }, [{ muda: [{ n: PT, lab: 'PLANTA', val: 'JULHO', at: na(0, 'julho') }, { n: PT, lab: 'AGOSTO', val: 'MORTA', cor: R, at: na(0, 'agosto') }] }]);
    b(1, { n: PT, titulo: 'MODO APOCALIPSE', cor: A, at: na(1, 'nove') }, [{ frase: 'COMEÇA EM 9 DE', cor: A, at: na(1, 'nove') }, { frase: 'JULHO', cor: A, at: na(1, 'julho') }]);
    b(2, { n: SD, titulo: 'ÉPOCA DE PLANTIO', cor: V, at: na(2, 'meses') }, [{ frase: 'OS MESES CERTOS', cor: V, at: na(2, 'meses') }, { frase: 'FEVEREIRO A ABRIL', cor: A, at: na(2, 'fevereiro') }]);
    b(3, { n: PT, titulo: 'MENU SEMEAR', cor: A, at: na(3, 'Semear') }, [{ lista: [{ n: PT, txt: 'SEMEAR: ACEITA EM JULHO', ok: true, at: na(3, 'Semear') }, { n: PT, txt: 'PLANTIO: NÃO IMPEDE', ok: true, at: na(3, 'reclamar') }] }]);
    b(4, { n: PT, titulo: 'FORA DA ÉPOCA', cor: A, at: na(4, 'condenada') }, [{ frase: 'CONDENADA', cor: A, at: na(4, 'condenada') }, { frase: 'PERDE SAÚDE MAIS DEPRESSA', cor: R, at: na(4, 'perde saúde') }]);
    b(5, { n: PT, titulo: 'AGOSTO', cor: R, at: na(5, 'agosto') }, [{ frase: 'AGOSTO', cor: R, at: na(5, 'agosto') }, { frase: 'MÊS RUIM DA BATATA', cor: R, at: na(5, 'mês ruim') }]);
    b(6, { n: PT, titulo: 'MÊS RUIM', cor: R, at: na(6, 'dois') }, [{ frase: 'MORTA EM MENOS DE 2 DIAS', cor: R, at: na(6, 'dois') }, { frase: 'MESMO PLANTADA NA ÉPOCA', cor: R, at: na(6, 'certa') }]);
    b(7, { n: 'Item_LeatherStrips', titulo: 'RENDA O DOBRO', cor: A, at: na(7, 'bezerro') }, [{ lados: [{ certo: false, n: 'Item_LeatherStrips', lab: 'COM PELO', val: 'RENDE MENOS', at: na(7, 'bezerro') }, { certo: true, n: 'Item_LeatherStrips', lab: 'SEM PELO', val: 'O DOBRO', at: na(7, 'pelo') }] }]);
    b(8, { n: RB, titulo: 'EM JULHO', cor: V, at: na(8, 'Are') }, [{ frase: 'ARAR A TERRA', cor: V, at: na(8, 'Are') }, { frase: '→ SEMEAR: RABANETE', cor: V, at: na(8, 'Semear') }]);
    b(9, { n: RB, titulo: 'MELHOR MÊS', cor: V, at: na(9, 'saúde') }, [{ frase: 'MAIS SAÚDE', cor: V, at: na(9, 'saúde') }]);
    b(10, { n: PT, titulo: 'BATATA', cor: V, at: na(10, 'março') }, [{ frase: 'MARÇO: MELHOR MÊS', cor: V, at: na(10, 'março') }, { frase: 'COLHA ANTES DE AGOSTO', cor: A, at: na(10, 'antes') }]);
    b(11, { n: SD, titulo: 'PACOTES DE SEMENTES', cor: A, at: na(11, 'batata') }, [{ frase: 'BATATA · RABANETE · COUVE · ALFACE', cor: A, at: na(11, 'batata') }, { frase: 'ENSINAM A ÉPOCA', cor: V, at: na(11, 'ensinam') }]);
    b(12, { n: RB, titulo: 'RESUMO', cor: V, at: na(12, 'rabanete') }, [{ lista: [{ n: RB, txt: 'JULHO: RABANETE', ok: true, at: na(12, 'rabanete') }, { n: PT, txt: 'MARÇO: BATATA', ok: true, at: na(12, 'março') }] }]);
    // T13: sem modal (a pergunta fica com a voz e a fileira morta)
  },
};
