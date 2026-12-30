// EP 74 — Dois zumbis, três vezes mais mordida (B42.22). Roteiro: roteiros/ep74-arranhao-corte-mordida.md.
// Fatos (info-validada): zum-ataque-ferida, zum-ataque-grupo, zum-ataque-costas, zum-ataque-onde, zum-arrastar, med-chance, med-knox-prazo, med-knox-painel, med-knox-mal-estar, med-mordida-inicio, cost-defesa, combate-pisao, combate-empurrao, combate-empurrao-derrubar, combate-costas-dano.
const LAB = 'PROJECT ZOMBOID · <b>COMBATE</b>';
const TXT = [
 "Esse segundo zumbi triplica a mordida. Mordida sempre passa o vírus.",
 "Um zumbi fere com arranhão, corte ou mordida. Cada um pode passar o vírus, que mata.",
 "No padrão do jogo, o arranhão passa o vírus sete vezes em cem. O corte, vinte e cinco. A mordida, cem.",
 "Só que não há cura, e a aba Saúde não mostra se o vírus pegou.",
 "Mas o que faz um ataque virar mordida? O que decide é quantos zumbis atacam você.",
 "Com um só, de frente, catorze em cada cem ferimentos são mordida. Com dois juntos, quarenta e quatro.",
 "Com três atacando juntos, você é derrubado e morre na hora.",
 "Segue o Manual: no próximo, qual profissão vale os seus pontos.",
 "Com a barra de espaço, empurre o zumbi antes do outro chegar.",
 "Se ele cambalear, outro empurrão derruba sempre.",
 "Recue e bata em um por vez. Vigie as costas: ali um zumbi dá trinta e nove mordidas em cem ferimentos.",
 "Resumindo: por trás ou em dupla, vem mais mordida. Não deixe chegar assim.",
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
  // edição dinâmica (padrão do EP73): cartão sozinho; closes fora da ação e trocas só quando o assunto muda
  edicao({ T, plano, troca }) {
    const P = (k, i, fim, alvo, z) => plano(T(k, i), fim, alvo, z);
    P(2, 0, T(2, 9) - .1, 'corpo', 1.08);
    troca(T(2), 'Mood_Zombified');
    P(3, 9, T(4) - .1, 'corpo', 1.15);
    P(4, 9, T(5) - .1, 'rosto', 1.4);
    troca(T(6), 'Mood_Dead');
    troca(T(8), 'Item_BaseballBat');
    troca(T(10), 'Status_InjuredMinor');
  },
  pausas: [1.1, 0.7, 0.7, 1.3, 0.7, 0.7, 1.1, 0.7, 0.7, 0.05, 1.1, 0.7, 0.1],
  T: [0.0, 5.01, 11.32, 18.88, 23.65, 29.19, 36.27, 40.84, 45.0, 48.79, 51.4, 58.59, 63.64], END: 66.61,
  PAL: [[0, 0.22, 0.62, 1.04, 1.74, 1.88, 2.68, 3.08, 3.54, 3.88, 4.06], [0.41, 0.51, 0.87, 1.15, 1.35, 2.15, 2.63, 2.79, 3.71, 3.89, 4.11, 4.29, 4.53, 4.73, 5.25, 5.45], [0.41, 0.48, 0.74, 0.88, 1.46, 1.52, 1.84, 2.06, 2.24, 2.74, 2.74, 3.1, 3.46, 3.9, 4.06, 4.6, 4.96, 5.08, 5.52, 5.66, 6.33], [0.41, 0.56, 0.68, 0.9, 0.9, 1.38, 1.68, 1.76, 1.94, 2.32, 2.54, 2.92, 3.12, 3.22, 3.36], [0.41, 0.51, 0.61, 0.69, 0.93, 1.13, 1.43, 1.75, 2.69, 2.79, 2.87, 3.27, 3.69, 3.85, 4.31, 4.73], [0.41, 0.51, 0.65, 1.13, 1.17, 1.86, 2.27, 2.51, 2.64, 2.99, 3.43, 3.59, 4.35, 4.51, 4.73, 5.11, 5.49, 5.66], [0.41, 0.49, 0.79, 1.21, 1.85, 2.01, 2.11, 2.65, 2.87, 3.13, 3.27], [0.41, 0.66, 0.74, 1.32, 1.4, 2.1, 2.22, 2.76, 3.0, 3.1, 3.18], [0.41, 0.48, 0.54, 0.74, 0.84, 1.46, 1.82, 1.96, 2.22, 2.58, 2.78, 2.96], [0.41, 0.51, 0.61, 1.39, 1.59, 1.97, 2.33], [0.44, 0.8, 1.06, 1.32, 1.48, 1.58, 1.74, 2.44, 2.72, 2.86, 3.56, 3.74, 3.9, 4.26, 4.52, 4.9, 5.02, 5.02, 5.56, 5.87, 5.96], [0.41, 1.13, 1.25, 1.53, 1.73, 1.85, 2.35, 2.47, 2.75, 3.51, 3.61, 3.97, 4.19], [0.42, 0.48, 1.07, 1.16, 1.62, 1.94, 2.06, 2.18]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [{ i: 0, a: "OUTRO ZUMBI:", b: "MORDIDA TRIPLA", col: "red", size: 96 }, { i: 1, a: "O QUE ELE", b: "FAZ COM VOCÊ", col: "yellow", size: 104 }, { i: 2, a: "CADA FERIDA,", b: "O RISCO MUDA", col: "red", size: 104 }, { i: 3, a: "A ABA SAÚDE", b: "NÃO AVISA", col: "yellow", size: 88 }, { i: 4, a: "O QUE FAZ", b: "VIRAR MORDIDA?", col: "yellow", size: 84 }, { i: 5, a: "DOIS JUNTOS", b: "É BEM PIOR", col: "red", size: 104 }, { i: 6, a: "COM TRÊS,", b: "MORTE", col: "red", size: 104 }, { i: 7, a: "PRÓXIMO:", b: "PROFISSÕES", col: "yellow", size: 96 }, { i: 8, a: "EMPURRE", b: "ANTES", col: "green", size: 104 }, { i: 9, a: "SEGUNDO", b: "EMPURRÃO", col: "green", size: 104 }, { i: 10, a: "VIGIE AS", b: "COSTAS", col: "red", size: 104 }, { i: 11, a: "NÃO DEIXE", b: "CHEGAR JUNTO", col: "green", size: 88 }, { i: 12, a: "QUANTOS", b: "DE UMA VEZ?", col: "yellow", size: 96 }],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); const ats = [h.at]; (function v(o) { if (Array.isArray(o)) o.forEach(v); else if (o && typeof o === 'object') { if (o.at != null) ats.push(o.at); Object.values(o).forEach(v); } })(linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), Math.max(...ats) + 62)); return id; };
    const nota = (k, titulo, cor, itens, at) => Q.notas(k, { titulo, cor, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, "PRAZO DO VÍRUS", A, [["Mood_Zombified", "MATA EM", "2 A 3 DIAS"], ["", "RESILIENTE", "PRAZO ×1,25"]].map(x => [...x, A]));
    nota(1, "ZUMBI EM PÉ", A, [["Status_InjuredMinor", "NUNCA FERE", "PERNA NEM PÉ"], ["", "PODE FERIR", "BRAÇO, TRONCO, PESCOÇO"]].map(x => [...x, A]));
    nota(2, "MORDIDA CHEGA", A, [["Status_InjuredMinor", "JÁ CHEGA", "SANGRA"], ["", "FERIDA", "INFECTADA"]].map(x => [...x, A]));
    nota(3, "SE FOR O VÍRUS", A, [["Mood_Nauseous", "MAL-ESTAR", "12 A 18 H"], ["", "NÁUSEA", "24 A 36 H"]].map(x => [...x, A]));
    nota(4, "CONTA COMO JUNTO", A, [["Mood_Zombified", "A MENOS DE", "1 QUADRADO"], ["", "E JÁ", "ATACANDO"]].map(x => [...x, A]));
    nota(5, "DEFESA DA ROUPA", A, [["Status_InjuredMinor", "É A CHANCE DE", "NÃO FERIR"], ["", "CAMADAS SOMAM", "ATÉ 100"]].map((x, i) => [...x, A, ...(i ? [na(5, 'cem')] : [])]));
    nota(6, "NO SANDBOX", A, [["Mood_Dead", "ZUMBI DE FORÇA FRACA", "SÃO 6"], ["", "SENTADO NO CHÃO", "NÃO VALE"]].map(x => [...x, A]));
    nota(7, "CASCA GROSSA", A, [["", "CHANCE DE ESCAPAR", "20%"], ["", "PELE FRÁGIL", "12%"]].map(x => [...x, A]));
    nota(8, "CAIU? PISE", A, [["", "PISAR NÃO", "GASTA A ARMA"], ["", "PISÃO DE BOTA MILITAR", "×2,5"]].map(x => [...x, A]));
    nota(9, "FORÇA 5 DESCANSADO", A, [["Item_BaseballBat", "1º EMPURRÃO DERRUBA", "45%"], ["Item_BaseballBat", "FÔLEGO, CARGA E PÂNICO", "REDUZEM"]].map(x => [...x, A]));
    nota(10, "TAMBÉM NO SEU GOLPE", A, [["", "ZUMBI DE LADO OU COSTAS", "DANO ×1,5"], ["", "O EMPURRÃO", "SEM BÔNUS"]].map((x, i) => [...x, A, ...(i ? [na(10, 'ali')] : [])]));
    nota(11, "1 ZUMBI, DE LADO", A, [["", "CHANCE DE ESCAPAR", "0%"], ["", "CHANCE DE MORDIDA", "+7"]].map(x => [...x, A]));
    nota(12, "ESCAPAR SEM FERIDA", A, [["Item_BaseballBat", "SEM ARMA", "11%"], ["Item_BaseballBat", "ARMA NÍVEL 10", "23%"]].map(x => [...x, A]));
    const Z = 'Mood_Zombified', F = 'Status_InjuredMinor', TACO = 'Item_BaseballBat';
    b(0, { n: Z, titulo: 'MORDIDA (DE FRENTE)', cor: R, at: na(0, 'triplica') }, [{ cel: [{ lab: '1 ZUMBI', val: '×1', derivado: 'base da comparação', at: na(0, 'segundo') }, { s: '→', at: na(0, 'triplica') }, { lab: '2 ZUMBIS', val: '×3', derivado: '44 ÷ 14 = 3,1', cor: R, borda: R, at: na(0, 'triplica') }] }]);
    b(1, { n: F, titulo: 'O ZUMBI FERE', cor: A, at: na(1, 'arranhão') }, [{ cel: [{ lab: 'ARRANHADO', at: na(1, 'arranhão') }, { lab: 'CORTE', at: na(1, 'corte') }, { lab: 'MORDIDO', cor: R, borda: R, at: na(1, 'mordida') }] }]);
    b(2, { n: Z, titulo: 'PASSA O VÍRUS (EM 100)', cor: R, at: na(2, 'sete') }, [{ conta: [{ lab: 'ARRANHÃO', de: 0, ate: 7, un: '%', cor: A, at: na(2, 'sete') }] }, { conta: [{ lab: 'CORTE', de: 7, ate: 25, un: '%', cor: A, at: na(2, 'vinte') }] }, { conta: [{ lab: 'MORDIDA', de: 25, ate: 100, un: '%', cor: R, at: na(2, 'mordida, cem') }] }]);
    b(3, { n: Z, titulo: 'ABA SAÚDE', cor: V, at: na(3, 'cura') }, [{ frase: 'SEM CURA', cor: R, at: na(3, 'cura') }, { frase: 'ABA SAÚDE: NADA', cor: R, at: na(3, 'Saúde') }]);
    b(4, { n: Z, titulo: 'ATAQUE', cor: A, at: na(4, 'quantos') }, [{ frase: 'QUANTOS JUNTOS?', cor: A, at: na(4, 'quantos') }]);
    b(5, { n: Z, titulo: 'FERIMENTO QUE É MORDIDA', cor: R, at: na(5, 'catorze') }, [{ conta: [{ lab: '1 ZUMBI', de: 0, ate: 14, un: '%', cor: A, at: na(5, 'catorze') }, { lab: '2 ZUMBIS', de: 14, ate: 44, un: '%', cor: R, at: na(5, 'quarenta') }] }]);
    b(6, { n: 'Mood_Dead', titulo: 'CERCADO', cor: R, at: na(6, 'três') }, [{ cel: [{ lab: '3 JUNTOS', n: Z, at: na(6, 'três') }, { s: '→', at: na(6, 'e morre') }, { lab: 'MORTE', n: 'Mood_Dead', cor: R, borda: R, at: na(6, 'e morre') }] }]);
    b(7, { n: TACO, titulo: 'ANTES QUE SEJA TARDE', cor: A, at: na(7, 'profissão') }, [{ frase: 'PRÓXIMO: PROFISSÃO E PONTOS', cor: A, at: na(7, 'profissão') }]);
    b(8, { n: TACO, titulo: 'EMPURRÃO', cor: V, at: na(8, 'barra') }, [{ frase: 'BARRA DE ESPAÇO', cor: A, at: na(8, 'barra') }, { frase: 'EMPURRE O ZUMBI', cor: V, at: na(8, 'empurre') }]);
    b(9, { n: TACO, titulo: 'CAMBALEANDO', cor: V, at: na(9, 'cambalear') }, [{ frase: 'EMPURRE DE NOVO → CAI', cor: V, at: na(9, 'outro') }]);
    b(10, { n: Z, titulo: 'MORDIDAS EM 100 FERIDAS', cor: R, at: na(10, 'trinta') }, [{ lados: [{ certo: true, faixa: 'DE FRENTE', val: '14%', derivado: 'chance de frente, já dita na T5', at: na(10, 'ali') }, { certo: false, faixa: 'COSTAS', val: '39%', at: na(10, 'trinta') }] }]);
    b(11, { n: TACO, titulo: 'RESUMO', cor: V, at: na(11, 'trás') }, [{ lista: [{ n: Z, txt: 'PELAS COSTAS', ok: false, at: na(11, 'trás') }, { n: Z, txt: 'DOIS JUNTOS', derivado: 'a fala diz "em dupla"', ok: false, at: na(11, 'dupla') }] }]);
    // T12: sem modal (loop com o quadro 0)
  },
};
