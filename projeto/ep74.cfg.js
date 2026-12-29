// EP 74 — Dois zumbis, três vezes mais mordida (B42.22). Roteiro: roteiros/ep74-arranhao-corte-mordida.md.
// Fatos (info-validada): zum-ataque-ferida, zum-ataque-grupo, zum-ataque-costas, zum-ataque-onde, zum-arrastar, med-chance, med-knox-prazo, med-knox-painel, med-knox-mal-estar, med-mordida-inicio, cost-defesa, combate-pisao, combate-empurrao, combate-empurrao-derrubar, combate-costas-dano.
const LAB = 'PROJECT ZOMBOID · <b>COMBATE</b>';
const TXT = [
 "Esse segundo zumbi triplica a mordida. Mordida sempre passa o vírus.",
 "Um zumbi fere com arranhão, corte ou mordida. Cada um pode passar o vírus, que mata.",
 "No padrão do jogo, o arranhão passa o vírus sete vezes em cem. O corte, vinte e cinco. A mordida, cem.",
 "Só que a aba Saúde não mostra se o vírus pegou. E não há cura.",
 "Mas o que faz um ataque virar mordida? O que decide é quantos zumbis atacam você.",
 "Com um só, de frente, catorze em cada cem ferimentos são mordida. Com dois juntos, quarenta e quatro.",
 "Com três atacando juntos, você é derrubado e morre na hora.",
 "Segue o Manual: no próximo, qual profissão vale os seus pontos.",
 "Antes do outro chegar, empurre o zumbi com a barra de espaço.",
 "Se ele cambalear, outro empurrão derruba sempre.",
 "Recue e bata em um por vez. Vigie as costas: ali um zumbi dá trinta e nove mordidas em cem ferimentos.",
 "Resumindo: contra a mordida, não deixe dois chegarem juntos, nem um por trás.",
 "E você, quantos zumbis encara de uma vez?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  visual: { itens: ['Tshirt_DefaultTEXTURE_TINT', 'Trousers_Denim', 'Shoes_HikingBoots'], gasto: { sangue: { larml: .8 }, sujeira: .15 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.1 },
  OFF: 0.1, cauda: 36,
  pausas: [1.1, 0.7, 0.7, 0.7, 0.7, 0.7, 1.1, 0.7, 0.7, 0.05, 1.1, 0.7, 0.1],
  T: [0.0, 4.99, 11.6, 18.76, 25.25, 31.69, 39.19, 44.82, 49.29, 55.32, 59.13, 67.48, 74.56], END: 77.31,
  PAL: [[0.28, 0.59, 1.05, 1.42, 1.95, 2.12, 2.6, 3.1, 3.4, 3.63, 3.8], [0.29, 0.55, 0.98, 1.33, 1.43, 2.99, 3.17, 3.38, 3.94, 4.3, 4.36, 4.66, 5.0, 5.17, 5.53, 5.69], [0.28, 0.52, 0.87, 1.08, 1.85, 2.04, 2.47, 2.66, 2.9, 3.06, 3.27, 3.59, 3.77, 3.87, 4.05, 4.73, 5.18, 5.51, 5.98, 6.11, 6.47], [0.3, 0.66, 0.98, 1.05, 1.62, 2.15, 2.25, 2.65, 2.75, 3.06, 3.44, 3.99, 4.09, 4.22, 4.45], [0.45, 0.78, 0.95, 1.21, 1.41, 1.45, 2.01, 2.27, 3.07, 3.28, 3.41, 4.06, 4.22, 4.51, 4.93, 5.37], [0.34, 0.49, 0.78, 0.96, 1.17, 1.84, 2.33, 2.5, 2.95, 3.07, 3.89, 3.99, 4.63, 4.83, 5.05, 5.42, 5.95, 6.18], [0.61, 0.84, 1.07, 1.64, 2.13, 2.75, 2.77, 3.44, 3.6, 3.88, 4.19], [0.29, 0.64, 0.77, 1.16, 1.41, 2.14, 2.27, 2.95, 3.17, 3.48, 3.54], [0.48, 0.94, 1.04, 1.4, 2.02, 2.43, 2.65, 3.03, 3.11, 3.36, 3.65, 3.83], [0.56, 0.77, 1.01, 1.75, 2.1, 3.02, 3.52], [0.16, 0.58, 0.73, 0.96, 1.19, 1.29, 1.56, 1.75, 2.17, 2.33, 3.06, 3.5, 3.67, 3.93, 4.05, 4.59, 4.95, 5.4, 5.99, 6.35, 6.61], [0.41, 1.9, 2.27, 2.47, 3.0, 3.25, 3.51, 3.65, 4.06, 4.59, 4.71, 4.88, 5.04], [0.44, 0.58, 0.94, 1.11, 1.5, 1.92, 2.03, 2.36]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [{ i: 0, a: "ESSE SEGUNDO", b: "ZUMBI", col: "red", size: 96 }, { i: 1, a: "O QUE ELE", b: "FAZ COM VOCÊ", col: "yellow", size: 104 }, { i: 2, a: "CADA FERIDA,", b: "O RISCO MUDA", col: "red", size: 104 }, { i: 3, a: "A ABA SAÚDE", b: "NÃO AVISA", col: "yellow", size: 88 }, { i: 4, a: "O QUE FAZ", b: "VIRAR MORDIDA?", col: "yellow", size: 84 }, { i: 5, a: "DOIS JUNTOS", b: "É BEM PIOR", col: "red", size: 104 }, { i: 6, a: "COM TRÊS,", b: "MORTE", col: "red", size: 104 }, { i: 7, a: "PRÓXIMO:", b: "PROFISSÕES", col: "yellow", size: 96 }, { i: 8, a: "EMPURRE", b: "ANTES", col: "green", size: 104 }, { i: 9, a: "SEGUNDO", b: "EMPURRÃO", col: "green", size: 104 }, { i: 10, a: "VIGIE AS", b: "COSTAS", col: "red", size: 104 }, { i: 11, a: "NÃO DEIXE", b: "CHEGAR JUNTO", col: "green", size: 88 }, { i: 12, a: "QUANTOS", b: "DE UMA VEZ?", col: "yellow", size: 96 }],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); const ats = [h.at]; (function v(o) { if (Array.isArray(o)) o.forEach(v); else if (o && typeof o === 'object') { if (o.at != null) ats.push(o.at); Object.values(o).forEach(v); } })(linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), Math.max(...ats) + 62)); return id; };
    const nota = (k, titulo, cor, itens, at) => Q.notas(k, { titulo, cor, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, "PRAZO DO VÍRUS", A, [["Mood_Zombified", "MATA EM", "2 A 3 DIAS"], ["Item_BaseballBat", "RESILIENTE", "PRAZO ×1,25"]].map(x => [...x, A]));
    nota(1, "ZUMBI EM PÉ", A, [["Status_InjuredMinor", "NUNCA FERE", "PERNA NEM PÉ"], ["Item_BaseballBat", "PODE FERIR", "BRAÇO, TRONCO, PESCOÇO"]].map(x => [...x, A]));
    nota(2, "MORDIDA CHEGA", A, [["Status_InjuredMinor", "JÁ CHEGA", "SANGRA"], ["Item_BaseballBat", "E COM", "INFECÇÃO"]].map(x => [...x, A]));
    nota(3, "DEPOIS DE PEGAR", A, [["Mood_Nauseous", "MAL-ESTAR", "12 A 18 H"], ["Item_BaseballBat", "NÁUSEA", "24 A 36 H"]].map(x => [...x, A]));
    nota(4, "CONTA COMO JUNTO", A, [["Mood_Zombified", "A MENOS DE", "1 QUADRADO"], ["Item_BaseballBat", "E JÁ", "ATACANDO"]].map(x => [...x, A]));
    nota(5, "DEFESA DA ROUPA", A, [["Status_InjuredMinor", "É A CHANCE DE", "NÃO FERIR"], ["Item_BaseballBat", "CAMADAS SOMAM", "ATÉ 100"]].map(x => [...x, A]));
    nota(6, "NO SANDBOX", A, [["Mood_Dead", "ZUMBI DE FORÇA FRACA", "SÃO 6"], ["Item_BaseballBat", "SENTADO NO CHÃO", "NÃO VALE"]].map(x => [...x, A]));
    nota(7, "CASCA GROSSA", A, [["Item_BaseballBat", "CHANCE DE ESCAPAR", "20%"], ["Item_BaseballBat", "PELE FRÁGIL", "12%"]].map(x => [...x, A]));
    nota(8, "CAIU? PISE", A, [["Item_BaseballBat", "PISAR NÃO", "GASTA A ARMA"], ["Item_BaseballBat", "PISÃO DE BOTA MILITAR", "×2,5"]].map(x => [...x, A]));
    nota(9, "FORÇA 5 DESCANSADO", A, [["Item_BaseballBat", "1º EMPURRÃO DERRUBA", "45%"], ["Item_BaseballBat", "FÔLEGO, CARGA E PÂNICO", "REDUZEM"]].map(x => [...x, A]));
    nota(10, "TAMBÉM NO SEU GOLPE", A, [["Item_BaseballBat", "ZUMBI DE LADO OU COSTAS", "DANO ×1,5"], ["Item_BaseballBat", "O EMPURRÃO", "SEM BÔNUS"]].map(x => [...x, A]));
    nota(11, "DE LADO TAMBÉM", A, [["Item_BaseballBat", "CHANCE DE ESCAPAR", "0%"], ["Item_BaseballBat", "CHANCE DE MORDIDA", "+7"]].map(x => [...x, A]));
    nota(12, "ESCAPAR SEM FERIDA", A, [["Item_BaseballBat", "SEM ARMA", "11%"], ["Item_BaseballBat", "ARMA NÍVEL 10", "23%"]].map(x => [...x, A]));
    const Z = 'Mood_Zombified', F = 'Status_InjuredMinor', TACO = 'Item_BaseballBat';
    b(0, { n: Z, titulo: 'MORDIDA (DE FRENTE)', cor: R, at: na(0, 'triplica') }, [{ cel: [{ lab: '1 ZUMBI', val: '×1', derivado: 'base da comparação', at: na(0, 'segundo') }, { s: '→', at: na(0, 'triplica') }, { lab: '2 ZUMBIS', val: '×3', derivado: '44 ÷ 14 = 3,1', cor: R, borda: R, at: na(0, 'triplica') }] }]);
    b(1, { n: F, titulo: 'O ZUMBI FERE', cor: A, at: na(1, 'arranhão') }, [{ cel: [{ lab: 'ARRANHADO', at: na(1, 'arranhão') }, { lab: 'CORTE', at: na(1, 'corte') }, { lab: 'MORDIDO', cor: R, borda: R, at: na(1, 'mordida') }] }]);
    b(2, { n: Z, titulo: 'PASSA O VÍRUS (EM 100)', cor: R, at: na(2, 'sete') }, [{ conta: [{ lab: 'ARRANHÃO', de: 0, ate: 7, un: '%', cor: A, at: na(2, 'sete') }] }, { conta: [{ lab: 'CORTE', de: 7, ate: 25, un: '%', cor: A, at: na(2, 'vinte') }] }, { conta: [{ lab: 'MORDIDA', de: 25, ate: 100, un: '%', cor: R, at: na(2, 'cem') }] }]);
    b(3, { n: Z, titulo: 'ABA SAÚDE', cor: V, at: na(3, 'Saúde') }, [{ frase: 'ABA SAÚDE: NADA', cor: V, at: na(3, 'Saúde') }, { frase: 'SEM CURA', cor: V, at: na(3, 'cura') }]);
    b(4, { n: Z, titulo: 'ATAQUE', cor: A, at: na(4, 'quantos') }, [{ frase: 'QUANTOS JUNTOS?', cor: A, at: na(4, 'quantos') }]);
    b(5, { n: Z, titulo: 'FERIMENTO QUE É MORDIDA', cor: R, at: na(5, 'catorze') }, [{ conta: [{ lab: '1 ZUMBI', de: 0, ate: 14, un: '%', cor: A, at: na(5, 'catorze') }, { lab: '2 ZUMBIS', de: 14, ate: 44, un: '%', cor: R, at: na(5, 'quarenta') }] }]);
    b(6, { n: 'Mood_Dead', titulo: 'CERCADO', cor: R, at: na(6, 'três') }, [{ cel: [{ lab: '3 JUNTOS', n: Z, at: na(6, 'três') }, { s: '→', at: na(6, 'morre') }, { lab: 'MORTE', n: 'Mood_Dead', cor: R, borda: R, at: na(6, 'morre') }] }]);
    b(7, { n: TACO, titulo: 'ANTES QUE SEJA TARDE', cor: A, at: na(7, 'profissão') }, [{ frase: 'PRÓXIMO: PROFISSÃO E PONTOS', cor: A, at: na(7, 'profissão') }]);
    b(8, { n: TACO, titulo: 'EMPURRÃO', cor: V, at: na(8, 'empurre') }, [{ frase: 'EMPURRE O ZUMBI', cor: V, at: na(8, 'empurre') }, { frase: 'BARRA DE ESPAÇO', cor: A, at: na(8, 'espaço') }]);
    b(9, { n: TACO, titulo: 'CAMBALEANDO', cor: V, at: na(9, 'cambalear') }, [{ frase: 'EMPURRE DE NOVO → CAI', cor: V, at: na(9, 'outro') }]);
    b(10, { n: Z, titulo: 'MORDIDAS EM CADA 100', cor: R, at: na(10, 'trinta') }, [{ lados: [{ certo: true, faixa: 'DE FRENTE', val: '14%', derivado: 'chance de frente, já dita na T5', at: na(10, 'um') }, { certo: false, faixa: 'COSTAS', val: '39%', at: na(10, 'trinta') }] }]);
    b(11, { n: TACO, titulo: 'RESUMO', cor: V, at: na(11, 'dois') }, [{ lista: [{ n: Z, txt: 'DOIS JUNTOS', ok: false, at: na(11, 'dois') }, { n: Z, txt: 'PELAS COSTAS', ok: false, at: na(11, 'trás') }] }]);
    // T12: sem modal (loop com o quadro 0)
  },
};
