// EP 76 — Apocalipse ou Surto: o mesmo zumbi, o pico mais cedo (B42.22). Roteiro: roteiros/ep76-apocalipse-surto.md.
// Fatos (info-validada): sbx-zumbi-igual, sbx-pico-dia, zum-padrao, sbx-predefinicao, sbx-saque-muda, zum-velocidade, combate-ataque-multiplo, combate-empurrao-derrubar, combate-golpes-acumulados, sbx-taco-alvos, combate-zumbi-caido, combate-costas-dano, sbx-pico-tamanho, sbx-ferimento, sbx-saque-igual, sono-cama-mult, barr-resistencia, zum-barricada-dano, barr-custo-tabua, barr-lados, barr-tabuas-soma, barr-ferr, barr-visao, barr-luz.
const LAB = 'PROJECT ZOMBOID · <b>SANDBOX</b>';
const TXT = [
 "No Surto: mesmo zumbi, oito dias a menos.",
 "Primeiro: Apocalipse e Surto são pacotes prontos do Novo Jogo.",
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
  T: [0.0, 4.07, 8.91, 15.78, 21.49, 30.63, 37.19, 45.44, 50.26, 56.94, 63.16, 70.54], END: 73.85,
  PAL: [[0.06, 0.42, 1.04, 1.56, 2.0, 2.38, 2.89, 2.99], [0.49, 0.92, 1.93, 2.09, 2.45, 2.64, 3.19, 3.53, 3.54, 3.88], [0.3, 0.46, 0.68, 0.76, 0.99, 1.73, 2.37, 2.89, 3.09, 3.51, 3.88, 4.3, 4.48, 5.21, 5.7], [0.27, 1.19, 1.39, 2.0, 2.27, 3.46, 3.79, 4.03, 4.66, 4.84, 5.03], [0.3, 0.65, 0.79, 1.09, 1.58, 1.58, 2.15, 2.81, 2.96, 3.73, 3.97, 4.26, 4.37, 4.95, 5.35, 5.68, 5.88, 6.53, 6.81, 7.26, 7.53, 8.02, 8.15], [0.25, 0.38, 0.64, 0.65, 1.03, 1.25, 1.34, 1.51, 1.77, 2.39, 2.75, 2.99, 3.34, 3.53, 4.09, 4.29, 4.42, 4.6, 4.93, 5.05, 5.26], [0.31, 0.53, 1.56, 1.94, 2.38, 2.51, 2.68, 3.02, 3.52, 3.56, 4.53, 4.84, 5.33, 5.49, 5.66, 5.77, 6.29, 6.65, 6.88], [0.3, 0.75, 0.92, 1.53, 1.82, 2.68, 2.74, 3.05, 3.19, 3.54, 3.81], [0.31, 0.77, 1.28, 1.6, 1.72, 2.45, 2.75, 2.91, 3.76, 4.12, 4.28, 4.59, 4.95, 5.32, 5.67], [0.36, 0.73, 0.93, 1.08, 1.58, 2.11, 2.36, 2.71, 2.82, 3.77, 4.05, 4.53, 5.08], [0.6, 1.4, 1.72, 2.03, 2.54, 2.76, 3.17, 3.66, 3.76, 3.9, 4.7, 4.93, 5.21, 5.52, 5.98], [0.54, 0.7, 1.01, 1.17, 1.59, 1.69, 2.01, 2.23, 2.34]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "MESMO ZUMBI", b: "PICO MAIS CEDO", col: 'red', size: 88 },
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
    nota(0, "IGUAL EM AMBOS", [["Mood_Zombified", "TRANSMISSÃO", "SANGUE E SALIVA", A], ["Mood_Zombified", "COGNIÇÃO", "NAVEGAÇÃO BÁSICA", A]], na(0, "Surto"));
    nota(1, "SAQUE NO SURTO", [["Item_Hammer", "FERRAMENTAS", "APARECEM MAIS", A], ["Item_Book", "LIVROS DE HABILIDADE", "APARECEM MAIS", A]], na(1, "pacotes"));
    nota(2, "PASSO DO ZUMBI", [["Mood_Zombified", "METADE", "CAMBALEANTE RÁPIDO", A], ["Mood_Zombified", "OUTRA METADE", "CAMBALEANTE", A]], na(2, "corre"));
    nota(3, "DICAS DE LUTA", [["Item_BaseballBat", "ZUMBI CAMBALEANDO", "EMPURRE E ELE CAI", A], ["Item_BaseballBat", "4º GOLPE NO MESMO ZUMBI", "DANO ×3", A]], na(3, "golpe"));
    nota(4, "ONDE BATER", [["Item_BaseballBat", "ZUMBI NO CHÃO", "MIRE NA CABEÇA", A], ["Item_BaseballBat", "PEGANDO DE COSTAS", "DANO ×1,5", A]], na(4, "Surto"));
    nota(5, "FERIMENTOS NO SURTO", [["Item_Bandage", "GRAVIDADE DOS FERIMENTOS", "BAIXA", A], ["Item_Bandage", "CORTE E ARRANHÃO", "METADE DO TEMPO DE CURA", A]], na(5, "zumbis"));
    nota(6, "SAQUE IGUAL", [["Item_Bandage", "REMÉDIO E MUNIÇÃO", "IGUAIS NOS DOIS", A], ["Item_Bread", "COMIDA", "IGUAL NOS DOIS", A]], na(6, "antes"));
    nota(7, "BARRICADA", [["Item_Plank", "UMA TÁBUA", "1.000 DE VIDA", A], ["Item_Plank", "UM ZUMBI SOZINHO", "JÁ GASTA", A]], na(7, "Segue"));
    nota(8, "POR LADO", [["Item_Plank", "CABEM ATÉ", "4 TÁBUAS", A], ["Item_Plank", "O DANO GASTA", "UMA TÁBUA POR VEZ", A]], na(8, "janelas"));
    nota(9, "FRESTAS", [["Item_Plank", "COM 3 TÁBUAS", "NÃO SE VÊ FORA", A], ["Item_Plank", "COM 2 TÁBUAS", "AINDA SE VÊ", A]], na(9, "porta"));
    nota(10, "À NOITE", [["Item_Sheet", "COM LUZ ACESA", "FECHE A CORTINA", A], ["Item_Sheet", "PELA JANELA", "ZUMBI TE VÊ", A]], na(10, "casa"));
    nota(11, "MAIS SAQUE NO SURTO", [["Item_Backpack", "GERADORES", "DEIXAM DE SER RAROS", A], ["Item_Pot", "UTENSÍLIOS DE COZINHA", "APARECEM BEM MAIS", A]], na(11, "Apocalipse"));
    const BAT = 'Item_BaseballBat', PL = 'Item_Plank', HM = 'Item_Hammer';
    b(0, { n: BAT, titulo: 'NO SURTO', cor: R, at: 4 }, [{ frase: 'MESMO ZUMBI', cor: A, at: na(0, 'zumbi') }, { frase: '8 DIAS A MENOS ATÉ O PICO', cor: R, at: na(0, 'menos') }]);
    b(1, { n: BAT, titulo: 'PREDEFINIÇÕES', cor: A, at: na(1, 'pacotes') }, [{ cel: [{ n: BAT, lab: 'SURTO', val: 'PACOTE', cor: R, at: na(1, 'pacotes') }, { n: BAT, lab: 'APOCALIPSE', val: 'PACOTE', cor: A, at: na(1, 'pacotes') }], max: 369 }, { frase: 'NOVO JOGO', cor: A, at: na(1, 'Novo Jogo') }]);
    b(2, { n: BAT, titulo: 'IGUAL EM AMBOS', cor: V, at: na(2, 'Velocidade') }, [{ frase: 'MESMA VELOCIDADE', cor: V, at: na(2, 'Velocidade') }, { frase: 'MESMA FORÇA', cor: V, at: na(2, 'força') }, { frase: 'MESMA VISÃO', cor: V, at: na(2, 'visão') }]);
    b(3, { n: BAT, titulo: 'APOCALIPSE', cor: A, at: na(3, 'um zumbi') }, [{ frase: '1 ZUMBI POR GOLPE', cor: A, at: na(3, 'um zumbi') }]);
    b(4, { n: BAT, titulo: 'SURTO', cor: R, at: na(4, 'Ataque') }, [{ frase: 'ATAQUE MÚLTIPLO: LIGADO', cor: R, at: na(4, 'Ataque') }, { frase: 'TACO: ATÉ 2', cor: A, at: na(4, 'até dois') }, { frase: '2º ZUMBI: METADE DO DANO', cor: A, at: na(4, 'dano') }]);
    b(5, { n: BAT, titulo: 'DIA DO PICO', cor: A, at: na(5, 'dia de pico') }, [{ cel: [{ n: BAT, lab: 'COMEÇO', val: 'MENOS', cor: B, at: na(5, 'começo') }, { n: BAT, lab: 'PICO', val: 'METADE A MAIS', cor: R, at: na(5, 'metade a mais') }], max: 369 }]);
    b(6, { n: BAT, titulo: 'PICO DE ZUMBIS', cor: R, at: na(6, 'vinte e oito') }, [{ conta: [{ n: BAT, lab: 'APOCALIPSE · DIA', de: 0, ate: 28, cor: A, at: na(6, 'vinte e oito') }] }, { conta: [{ n: BAT, lab: 'SURTO · DIA', de: 0, ate: 20, cor: R, at: na(6, 'dia vinte:') }] }]);
    b(7, { n: PL, titulo: 'ANTES QUE SEJA TARDE', cor: A, at: na(7, 'Manual') }, [{ frase: 'O PREÇO DE DORMIR NO CHÃO', cor: A, at: na(7, 'dormir') }]);
    b(8, { n: HM, titulo: 'PARA BARRICAR', cor: V, at: na(8, 'martelo') }, [{ frase: 'MARTELO', cor: V, at: na(8, 'martelo') }, { frase: 'TÁBUAS', cor: V, at: na(8, 'tábuas') }, { frase: '2 PREGOS POR TÁBUA', cor: A, at: na(8, 'dois pregos') }]);
    b(9, { n: HM, titulo: 'NA PORTA OU JANELA', cor: V, at: na(9, 'botão') }, [{ frase: 'BOTÃO DIREITO', cor: V, at: na(9, 'botão') }, { frase: 'BARRICAR (TÁBUAS)', cor: A, at: na(9, 'Barricar') }]);
    b(10, { n: PL, titulo: 'RESUMO', cor: V, at: na(10, 'Surto') }, [{ frase: 'SURTO: BARRIQUE ANTES DO DIA 20', cor: R, at: na(10, 'Surto') }, { frase: 'MAIS TEMPO: APOCALIPSE', cor: A, at: na(10, 'Apocalipse') }]);
  },
};
