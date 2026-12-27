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
  T: [0.0, 5.28, 9.06, 15.5, 21.96, 26.31, 29.53, 37.06, 42.29, 47.29, 50.91, 54.54, 59.75, 64.44], END: 67.16,
  PAL: [[0.08, 0.35, 0.85, 1.09, 1.33, 1.72, 2.07, 2.95, 3.2, 3.4, 3.68, 3.9, 4.18], [0.41, 0.57, 0.72, 1.68, 1.82, 2.06, 2.58, 2.64, 2.94, 3.12], [0.41, 0.73, 0.86, 1.06, 1.33, 1.61, 1.89, 2.27, 2.63, 3.37, 3.47, 3.59, 4.13, 4.31, 4.48, 5.2, 5.42], [0.41, 0.78, 1.09, 1.78, 2.07, 2.58, 2.73, 2.91, 3.57, 3.61, 4.01, 4.21, 4.8, 4.89, 5.31, 5.59], [0.41, 0.58, 0.68, 1.02, 1.15, 1.93, 2.1, 2.43, 2.69, 2.76], [0.4, 0.59, 0.82, 1.28, 1.77, 1.89, 2.11, 2.16, 2.4], [0.4, 0.52, 0.67, 1.29, 1.56, 1.64, 1.91, 2.13, 2.52, 2.97, 3.25, 3.64, 3.83, 4.15, 4.4, 4.45, 5.08, 5.31, 5.47, 5.72, 5.86, 6.22], [0.43, 0.73, 0.85, 1.38, 1.77, 2.02, 2.38, 2.47, 2.98, 3.05, 3.33, 3.53, 3.75, 3.94], [0.4, 0.48, 0.64, 0.88, 1.02, 1.62, 1.98, 1.99, 2.49, 2.95, 3.48, 3.69, 3.92], [0.41, 0.52, 0.7, 0.93, 1.11, 1.62, 1.75, 2.02, 2.36, 2.51, 2.79], [0.44, 0.74, 0.9, 1.33, 1.6, 1.84, 1.98, 2.16, 2.37, 2.54], [0.4, 0.53, 0.99, 1.08, 1.64, 2.42, 2.66, 2.69, 3.43, 3.8, 3.88], [0.43, 1.19, 1.4, 1.88, 2.09, 2.64, 2.84, 3.2, 3.29, 3.7, 3.87], [0.4, 0.57, 0.7, 0.79, 1.16, 1.62, 1.89, 2.03]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "SUA BATATA", b: "DE JULHO", col: 'red', size: 104 },
    { i: 1, a: "O JOGO", b: "COMEÇA EM JULHO", col: 'yellow', size: 88 },
    { i: 2, a: "ÉPOCA DE", b: "PLANTIO", col: 'green', size: 104 },
    { i: 3, a: "O JOGO", b: "DEIXA PLANTAR", col: 'red', size: 88 },
    { i: 4, a: "NASCE", b: "CONDENADA", col: 'red', size: 104 },
    { i: 5, a: "AGOSTO:", b: "MÊS RUIM", col: 'red', size: 104 },
    { i: 6, a: "NO MÊS RUIM", b: "QUASE SEMPRE", col: 'red', size: 104 },
    { i: 7, a: "O PRÓXIMO", b: "É O COURO", col: 'yellow', size: 104 },
    { i: 8, a: "EM JULHO:", b: "RABANETE", col: 'green', size: 104 },
    { i: 9, a: "MELHOR", b: "MÊS", col: 'green', size: 104 },
    { i: 10, a: "BATATA:", b: "MELHOR EM MARÇO", col: 'green', size: 80 },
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
    nota(7, "NO INVERNO", A, [["Item_Cabbage", "REPOLHO", "AGUENTA FRIO", A]], na(7, "Manual"));
    nota(8, "DESFAVORÁVEL", A, [["Item_Radish", "RABANETE", "AGOSTO", A], ["Item_Radish", "MÊS RUIM", "SET. A JAN.", A]], na(8, "julho"));
    nota(9, "RABANETE DE JULHO", A, [["Item_Radish", "NASCE COM", "57 A 63", A], ["Item_Radish", "COLHE EM", "CERCA DE 30 DIAS", A]], na(9, "Mês"));
    nota(10, "GUARDANDO", A, [["Item_Potato", "SEMENTE", "NÃO VENCE", A], ["Item_Potato", "ÉPOCA", "FEV. A ABRIL", A]], na(10, "batata"));
    nota(11, "MÊS DESFAVORÁVEL", A, [["Item_Cabbage", "CONDENADA", "55%", A], ["Item_Cabbage", "CADA NÍVEL", "−5 PONTOS", A]], na(11, "pacotes"));
    nota(12, "LEMBRE", A, [["Item_Potato", "BATATA EM JULHO", "CONDENADA", A], ["Item_Potato", "EM AGOSTO", "MÊS RUIM", A]], na(12, "Resumindo"));
    nota(13, "SEMENTE DA COLHEITA", A, [["Item_Potato", "SÓ SAI", "NA FLOR", A], ["Item_Potato", "PASSOU DISSO", "APODRECE", A]], na(13, "batata"));

    b(0, { n: PT, titulo: 'BATATA DE JULHO', cor: R, at: 4 }, [{ muda: [{ n: PT, lab: 'PLANTA', val: 'JULHO', at: 4 }, { n: PT, lab: 'AGOSTO', val: 'MORTA', cor: R, at: na(0, 'agosto') }] }]);
    b(1, { n: PT, titulo: 'MODO APOCALIPSE', cor: A, at: na(1, 'nove') }, [{ frase: 'COMEÇA EM', cor: A, at: na(1, 'começa') }, { frase: '9 DE JULHO', cor: A, at: na(1, 'nove') }]);
    b(2, { n: PT, titulo: 'ÉPOCA DE PLANTIO', cor: V, at: na(2, 'meses') }, [{ frase: 'OS MESES CERTOS', cor: V, at: na(2, 'meses') }, { frase: 'FEVEREIRO A ABRIL', cor: A, at: na(2, 'fevereiro') }]);
    b(3, { n: PT, titulo: 'MENU SEMEAR', cor: A, at: na(3, 'Semear') }, [{ frase: 'SEMEAR: ACEITA EM JULHO', cor: A, at: na(3, 'Semear') }, { frase: 'PLANTIO: NÃO IMPEDE', cor: A, at: na(3, 'reclamar') }]);
    b(4, { n: PT, titulo: 'FORA DA ÉPOCA', cor: A, at: na(4, 'condenada') }, [{ frase: 'CONDENADA', cor: A, at: na(4, 'condenada') }, { frase: 'PERDE SAÚDE MAIS DEPRESSA', cor: R, at: na(4, 'perde saúde') }]);
    b(5, { n: PT, titulo: 'AGOSTO', cor: R, at: na(5, 'agosto') }, [{ frase: 'MÊS RUIM DA BATATA', cor: R, at: na(5, 'mês ruim') }]);
    b(6, { n: PT, titulo: 'MÊS RUIM', cor: R, at: na(6, 'planta') }, [{ frase: 'PLANTADA EM MARÇO', cor: V, at: na(6, 'planta') }, { frase: 'QUASE SEMPRE MORRE', cor: R, at: na(6, 'quase') }, { frase: 'EM MENOS DE 2 DIAS', cor: R, at: na(6, 'dois') }]);
    b(7, { n: 'Item_LeatherStrips', titulo: 'RENDA O DOBRO', cor: A, at: na(7, 'bezerro') }, [{ lados: [{ certo: false, n: 'Item_LeatherStrips', lab: 'COM PELO', val: 'RENDE MENOS', at: na(7, 'bezerro') }, { certo: true, n: 'Item_LeatherStrips', lab: 'SEM PELO', val: 'O DOBRO', at: na(7, 'pelo') }] }]);
    b(8, { n: RB, titulo: 'EM JULHO', cor: V, at: na(8, 'Are') }, [{ frase: 'ARAR A TERRA', cor: V, at: na(8, 'Are') }, { frase: '→ SEMEAR: RABANETE', cor: V, at: na(8, 'Semear') }]);
    b(9, { n: RB, titulo: 'MELHOR MÊS', cor: V, at: na(9, 'saúde') }, [{ frase: 'MAIS SAÚDE', cor: V, at: na(9, 'saúde') }]);
    b(10, { n: PT, titulo: 'BATATA', cor: V, at: na(10, 'março') }, [{ frase: 'MARÇO: MELHOR MÊS', cor: V, at: na(10, 'março') }, { frase: 'COLHA ANTES DE AGOSTO', cor: A, at: na(10, 'colha') }]);
    b(11, { n: SD, titulo: 'PACOTES DE SEMENTES', cor: A, at: na(11, 'batata') }, [{ frase: 'BATATA · RABANETE · COUVE · ALFACE', cor: A, at: na(11, 'batata') }, { frase: 'ENSINAM A ÉPOCA', cor: V, at: na(11, 'ensinam') }]);
    b(12, { n: RB, titulo: 'RESUMO', cor: V, at: na(12, 'rabanete') }, [{ lista: [{ n: RB, txt: 'JULHO: RABANETE', ok: true, at: na(12, 'rabanete') }, { n: PT, txt: 'MARÇO: BATATA', ok: true, at: na(12, 'março') }] }]);
    // T13: sem modal (a pergunta fica com a voz e a fileira morta)
  },
};
