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
  pausas: [0.7, 0.6, 0.7, 0.4, 0.7, 1.0, 1.0, 0.8, 0.7, 0.7, 0.8, 0.1],
  T: [0.0, 4.34, 8.84, 16.17, 22.26, 31.97, 38.92, 47.67, 52.87, 60.16, 66.73, 74.41], END: 77.88,
  PAL: [[0.07, 0.46, 1.11, 1.64, 2.1, 2.48, 3.04, 3.17], [0.3, 1.0, 1.29, 1.73, 1.93, 2.53, 2.98, 3.08, 3.44], [0.3, 0.49, 0.71, 0.82, 1.02, 1.82, 2.78, 3.3, 3.52, 4.15, 4.46, 5.26, 5.45, 5.92, 6.34], [0.51, 1.22, 1.4, 2.08, 2.35, 3.58, 3.92, 4.22, 4.9, 5.1, 5.33], [0.29, 0.45, 0.66, 1.0, 1.38, 1.66, 2.34, 3.01, 3.14, 3.98, 4.23, 4.56, 4.68, 5.09, 5.74, 6.07, 6.28, 6.98, 7.27, 7.88, 8.06, 8.56, 8.69], [0.29, 0.69, 0.72, 0.94, 1.36, 1.36, 1.61, 1.64, 1.88, 2.56, 2.98, 3.24, 3.62, 3.81, 4.38, 4.6, 4.73, 4.92, 5.28, 5.39, 5.61], [0.31, 0.57, 1.67, 2.06, 2.53, 2.69, 2.9, 3.3, 3.79, 3.81, 4.87, 5.18, 5.46, 5.72, 5.87, 6.18, 6.74, 7.11, 7.37], [0.32, 0.8, 0.96, 1.59, 1.92, 2.62, 2.85, 3.25, 3.4, 3.81, 4.1], [0.31, 0.81, 1.35, 1.73, 1.87, 2.68, 3.02, 3.2, 4.14, 4.53, 4.7, 5.08, 5.47, 5.86, 6.22], [0.39, 0.77, 0.98, 1.13, 1.43, 1.97, 2.21, 2.61, 2.84, 3.71, 3.98, 4.86, 5.41], [0.62, 1.46, 1.78, 2.12, 2.67, 2.87, 3.31, 3.84, 3.95, 4.09, 4.94, 5.03, 5.18, 5.73, 6.26], [0.57, 0.73, 1.06, 1.21, 1.68, 1.78, 2.12, 2.3, 2.35]],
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
