// EP 76 — Apocalipse ou Surto: o mesmo zumbi, o pico mais cedo (B42.22). Roteiro: roteiros/ep76-apocalipse-surto.md.
// Fatos (info-validada): sbx-zumbi-igual, sbx-pico-dia, zum-padrao, sbx-predefinicao, sbx-saque-muda, zum-velocidade, combate-ataque-multiplo, combate-empurrao-derrubar, combate-golpes-acumulados, sbx-taco-alvos, combate-zumbi-caido, combate-costas-dano, sbx-pico-tamanho, sbx-ferimento, sbx-saque-igual, sono-cama-mult, barr-resistencia, zum-barricada-dano, barr-custo-tabua, barr-lados, barr-tabuas-soma, barr-ferr, barr-visao, barr-luz.
const LAB = 'PROJECT ZOMBOID · <b>SANDBOX</b>';
const TXT = [
 "No Surto: mesmo zumbi, oito dias a menos.",
 "Apocalipse e Surto são pacotes prontos do Novo Jogo.",
 "O zumbi é o mesmo. Velocidade, força e visão são iguais, e nenhum deles corre.",
 "Agora, a luta. No Apocalipse, cada golpe acerta só um zumbi.",
 "Já o Surto liga o Ataque Múltiplo com Armas. O Taco de Beisebol acerta até dois zumbis. No segundo, só metade do dano.",
 "Só que a partida tem um dia de pico. Nele, o jogo quer metade a mais de zumbis que no começo.",
 "No Apocalipse, esse pico é no dia vinte e oito. No Surto, é no dia vinte: oito dias antes.",
 "Segue o Manual: no próximo, o preço de dormir no chão.",
 "Então barrique portas e janelas. Leve um martelo, tábuas e dois pregos para cada uma.",
 "Clique com o botão direito na porta ou janela e escolha Barricar, Tábuas.",
 "Resumindo: no Surto, barrique a casa antes do dia vinte. Quer mais tempo? Escolha Apocalipse.",
 "E você, vai encarar o Surto ou o Apocalipse?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.06, brilho: 1.18 },
  OFF: 0.1, cauda: 36,
  pausas: [0.7, 0.6, 1.1, 0.4, 0.7, 1.2, 1.0, 0.8, 0.7, 0.7, 0.8, 0.1],
  T: [0.0, 4.03, 7.72, 13.71, 18.54, 26.59, 33.25, 40.12, 44.22, 49.98, 54.75, 61.19], END: 64.65,
  PAL: [[0, 0.16, 0.94, 1.32, 2.24, 2.56, 2.9, 3.06], [0.41, 0.95, 1.15, 1.49, 1.67, 2.07, 2.65, 2.81, 3.01], [0.41, 0.5, 0.74, 0.8, 0.86, 1.58, 2.54, 2.7, 2.88, 3.2, 3.42, 3.78, 4.22, 4.52, 4.8], [0.41, 1.03, 1.09, 1.97, 2.07, 2.93, 3.07, 3.45, 3.79, 4.13, 4.35], [0.34, 0.52, 0.64, 1.06, 1.4, 1.48, 1.66, 2.18, 2.38, 3.24, 3.42, 3.56, 3.79, 4.06, 4.48, 4.74, 5.02, 5.8, 5.96, 6.62, 6.76, 7.18, 7.34], [0.41, 0.55, 0.67, 0.73, 1.15, 1.35, 1.51, 1.75, 1.85, 2.5, 3.27, 3.31, 3.49, 3.69, 4.21, 4.31, 4.55, 4.65, 5.01, 5.13, 5.23], [0.41, 0.45, 1.27, 1.41, 1.73, 1.83, 1.89, 1.94, 2.18, 2.33, 3.11, 3.27, 3.93, 3.97, 4.07, 4.35, 5.05, 5.35, 5.63], [0.41, 0.62, 0.72, 1.42, 1.58, 2.32, 2.38, 2.7, 2.88, 3.1, 3.32], [0.41, 0.7, 1.02, 1.54, 1.66, 2.48, 2.66, 2.78, 3.44, 3.82, 3.94, 4.14, 4.54, 4.76, 5.02], [0.41, 0.58, 0.78, 0.84, 1.04, 1.26, 1.5, 1.78, 1.94, 2.34, 2.52, 2.9, 3.74], [0.41, 1.23, 1.37, 2.03, 2.29, 2.47, 2.69, 3.03, 3.21, 3.24, 3.71, 4.09, 4.25, 4.91, 5.25], [0.41, 0.47, 0.75, 1.17, 1.55, 1.61, 2.09, 2.29, 2.35]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "NO SURTO:", b: "8 DIAS A MENOS", col: 'red', size: 88 },
    { i: 1, a: "APOCALIPSE", b: "E SURTO", col: 'yellow', size: 104 },
    { i: 2, a: "O ZUMBI", b: "É O MESMO", col: 'green', size: 104 },
    { i: 3, a: "APOCALIPSE:", b: "GOLPE SIMPLES", col: 'yellow', size: 104 },
    { i: 4, a: "SURTO:", b: "GOLPE DUPLO", col: 'red', size: 104 },
    { i: 5, a: "O DIA", b: "DO PICO", col: 'yellow', size: 104 },
    { i: 6, a: "QUANDO É", b: "O PICO?", col: 'red', size: 104 },
    { i: 7, a: "O PRÓXIMO:", b: "DORMIR NO CHÃO", col: 'yellow', size: 88 },
    { i: 8, a: "BARRIQUE", b: "A BASE", col: 'green', size: 104 },
    { i: 9, a: "BARRICAR", b: "(TÁBUAS)", col: 'green', size: 104 },
    { i: 10, a: "ANTES DO", b: "PICO", col: 'red', size: 104 },
    { i: 11, a: "SURTO OU", b: "APOCALIPSE?", col: 'yellow', size: 104 },
  ],
  // edição dinâmica (canal/edicao-dinamica.md, padrão do EP73): troca com item só quando o assunto muda; closes curtos entre as ações
  edicao({ T, plano, troca, sobe }) {
    sobe(T(2), T(3), 170); sobe(T(4), T(5), 230); sobe(T(5), T(6), 130); sobe(T(6), T(7), 190);   // cartão alto cobria as pernas
    troca(T(2), 'Mood_Zombified'); troca(T(3), 'Item_BaseballBat'); troca(T(5), 'Mood_Panicked'); troca(T(8), 'Item_Hammer');
    plano(T(1, 7), T(2) - .25, 'rosto', 1.4);
    plano(T(6, 14), T(7) - .25, 'corpo', 1.3);
    plano(T(10, 9), T(11) - .25, 'rosto', 1.4);
  },
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); const ats = [h.at]; (function v(o) { if (Array.isArray(o)) o.forEach(v); else if (o && typeof o === 'object') { if (o.at != null) ats.push(o.at); Object.values(o).forEach(v); } })(linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), Math.max(...ats) + 62)); return id; };
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, "IGUAL EM AMBOS", [["Mood_Zombified", "TRANSMITE", "SANGUE E SALIVA", A], ["Mood_Zombified", "COGNIÇÃO", "NAVEGAÇÃO BÁSICA", A]]);
    nota(1, "SAQUE NO SURTO", [["Item_Hammer", "FERRAMENTA", "APARECEM MAIS", A], ["Item_Book", "LIVROS", "APARECEM MAIS", A]]);
    nota(2, "CAMBALEANTES", [["Mood_Zombified", "METADE", "RÁPIDOS", A], ["Mood_Zombified", "OUTRA METADE", "COMUNS", A]]);
    nota(3, "DICAS DE LUTA", [["Item_BaseballBat", "CAMBALEIA", "EMPURRE E ELE CAI", A], ["Item_BaseballBat", "4º GOLPE NO MESMO ZUMBI", "DANO ×3", A]]);
    nota(4, "ONDE BATER", [["Item_BaseballBat", "ZUMBI NO CHÃO", "MIRE NA CABEÇA", A], ["Item_BaseballBat", "PEGANDO DE COSTAS", "DANO ×1,5", A]]);
    nota(5, "FERIMENTOS NO SURTO", [["Item_Bandage", "GRAVIDADE DOS FERIMENTOS", "BAIXA", A], ["Item_Bandage", "CORTE E ARRANHÃO", "METADE DO TEMPO DE CURA", A]]);
    nota(6, "SAQUE IGUAL", [["Item_Bandage", "REMÉDIO E MUNIÇÃO", "IGUAIS NOS DOIS", A], ["Item_Bread", "COMIDA", "IGUAL NOS DOIS", A]]);
    nota(7, "BARRICADA", [["Item_Plank", "UMA TÁBUA", "1.000 DE VIDA", A], ["Item_Plank", "UM ZUMBI SOZINHO", "JÁ GASTA", A]]);
    nota(8, "POR LADO", [["Item_Plank", "CABEM ATÉ", "4 TÁBUAS", A], ["Item_Plank", "O DANO GASTA", "UMA TÁBUA POR VEZ", A]]);
    nota(9, "FRESTAS", [["Item_Plank", "COM 3 TÁBUAS", "NÃO SE VÊ FORA", A], ["Item_Plank", "COM 2 TÁBUAS", "AINDA SE VÊ", A]]);
    nota(10, "À NOITE", [["Item_Sheet", "COM LUZ ACESA", "FECHE A CORTINA", A], ["Item_Sheet", "PELA JANELA", "ZUMBI TE VÊ", A]]);
    nota(11, "MAIS SAQUE NO SURTO", [["Item_Backpack", "GERADORES", "DEIXAM DE SER RAROS", A], ["Item_Pot", "UTENSÍLIOS DE COZINHA", "APARECEM BEM MAIS", A]]);
    const BAT = 'Item_BaseballBat', PL = 'Item_Plank', HM = 'Item_Hammer';
    b(0, { n: BAT, titulo: 'NO SURTO', cor: R, at: 4 }, [{ frase: 'MESMO ZUMBI', cor: A, at: na(0, 'zumbi') }, { frase: '8 DIAS A MENOS ATÉ O PICO', cor: R, at: na(0, 'oito') }]);
    b(1, { n: BAT, titulo: 'PREDEFINIÇÕES', cor: A, at: na(1, 'pacotes') }, [{ cel: [{ n: BAT, lab: 'SURTO', val: 'PACOTE', cor: R, at: na(1, 'pacotes') }, { n: BAT, lab: 'APOCALIPSE', val: 'PACOTE', cor: A, at: na(1, 'pacotes') }], max: 369 }, { frase: 'NOVO JOGO', cor: A, at: na(1, 'prontos') }]);
    b(2, { n: BAT, titulo: 'IGUAL EM AMBOS', cor: V, at: na(2, 'Velocidade') }, [{ frase: 'MESMA VELOCIDADE', cor: V, at: na(2, 'Velocidade') }, { frase: 'MESMA FORÇA', cor: V, at: na(2, 'força') }, { frase: 'MESMA VISÃO', cor: V, at: na(2, 'visão') }]);
    b(3, { n: BAT, titulo: 'APOCALIPSE', cor: A, at: na(3, 'cada golpe') }, [{ frase: '1 ZUMBI POR GOLPE', cor: A, at: na(3, 'cada golpe') }]);
    b(4, { n: BAT, titulo: 'SURTO', cor: R, at: na(4, 'Ataque') }, [{ frase: 'ATAQUE MÚLTIPLO: LIGADO', cor: R, at: na(4, 'Ataque') }, { frase: 'TACO: ATÉ 2', cor: A, at: na(4, 'até dois') }, { frase: '2º ZUMBI: METADE DO DANO', cor: A, at: na(4, 'segundo') }]);
    b(5, { n: BAT, titulo: 'DIA DO PICO', cor: A, at: na(5, 'dia de pico') }, [{ cel: [{ n: BAT, lab: 'COMEÇO', val: 'MENOS', cor: B, at: na(5, 'pico') }, { n: BAT, lab: 'PICO', val: 'METADE A MAIS', cor: R, at: na(5, 'Nele') }], max: 369 }]);
    b(6, { n: BAT, titulo: 'PICO DE ZUMBIS', cor: R, at: na(6, 'vinte e oito') }, [{ conta: [{ n: BAT, lab: 'APOCALIPSE · DIA', de: 0, ate: 28, cor: A, at: na(6, 'vinte e oito') }] }, { conta: [{ n: BAT, lab: 'SURTO · DIA', de: 0, ate: 20, cor: R, at: na(6, 'dia vinte:') }] }]);
    b(7, { n: PL, titulo: 'ANTES QUE SEJA TARDE', cor: A, at: na(7, 'Manual') }, [{ frase: 'O PREÇO DE DORMIR NO CHÃO', cor: A, at: na(7, 'próximo') }]);
    b(8, { n: HM, titulo: 'PARA BARRICAR', cor: V, at: na(8, 'martelo') }, [{ frase: 'MARTELO', cor: V, at: na(8, 'martelo') }, { frase: 'TÁBUAS', cor: V, at: na(8, 'tábuas') }, { frase: '2 PREGOS POR TÁBUA', cor: A, at: na(8, 'dois pregos') }]);
    b(9, { n: HM, titulo: 'NA PORTA OU JANELA', cor: V, at: na(9, 'botão') }, [{ frase: 'BOTÃO DIREITO', cor: V, at: na(9, 'botão') }, { frase: 'BARRICAR (TÁBUAS)', cor: A, at: na(9, 'escolha') }]);
    b(10, { n: PL, titulo: 'RESUMO', cor: V, at: na(10, 'Surto') }, [{ frase: 'SURTO: BARRIQUE ANTES DO DIA 20', cor: R, at: na(10, 'Surto') }, { frase: 'MAIS TEMPO: APOCALIPSE', cor: A, at: na(10, 'Quer') }]);
  },
};
