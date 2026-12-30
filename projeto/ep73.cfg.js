// EP 73 — Dois ícones, um quarto do golpe (B42.22). Roteiro: roteiros/ep73-moodle-limiar.md.
// Fatos (info-validada): os do cabeçalho do roteiro. Modais só pelo kit (Q.bloco): entram na palavra e saem na fala seguinte.
const LAB = 'PROJECT ZOMBOID · <b>MOODLES</b>';
const TXT = ["Esse ícone rouba metade do seu golpe.",
  "Ele se chama Sem Fôlego. É um moodle: um aviso de como o personagem está.",
  "A fome só vira ícone depois de um tempo sem comer. Ela tem quatro níveis.",
  "Fome Leve e Sede Leve são o primeiro nível. Nele, você carrega o mesmo peso. Coma e beba logo.",
  "Só que no segundo nível de fome ou sede, você carrega menos peso.",
  "Mas fôlego e sono enfraquecem o golpe já no primeiro nível. O do sono é Sonolência.",
  "Cada um dos dois corta o golpe corpo a corpo pela metade. Juntos, sobra só um quarto.",
  "Segue o Manual: no próximo, o que decide entre arranhão e mordida.",
  "Agora, como resolver. O sono só sai dormindo. Uma cama confortável dá o melhor resultado.",
  "Para o fôlego, pare de lutar. Em pé, ele volta devagar. Sentado no chão ou num banco, volta cinco vezes mais rápido.",
  "Resumindo: coma e beba no primeiro ícone. Sem fôlego, descanse. Com sono, durma antes do golpe.",
  "E na sua última luta, qual ícone estava aceso?"];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // noite de outono na mata (P20): jaqueta verde, jeans e bota marrom; sem mochila e sem chapéu
  visual: { itens: ['Jacket_ArmyOliveDrab', 'Tshirt_DefaultTEXTURE_TINT', 'Trousers_Denim', 'Shoes_WorkBoots'], gasto: { sujeira: .25 } },
  sfxDaCena: true,
  mundo: true,
  itens: [],
  vivo: { cor: 1.08, contraste: 1.04, brilho: 1.3 },
  OFF: 0.1, cauda: 36,
  pausas: [0.6, 0.35, 0.35, 0.35, 0.8, 0.35, 0.7, 0.8, 0.35, 0.7, 0.35, 0.1],
  T: [0.0, 3.13, 8.24, 14.03, 21.35, 26.3, 32.92, 39.59, 44.96, 52.85, 63.07, 71.31], END: 74.15,
  PAL: [[0.17, 0.63, 1.09, 1.41, 1.89, 2.08, 2.24], [0.32, 0.65, 0.8, 1.28, 1.6, 2.22, 2.48, 2.53, 2.96, 2.97, 3.52, 3.57, 3.85, 4.01, 4.58], [0.3, 0.56, 0.9, 1.11, 1.45, 2.05, 2.41, 2.45, 2.65, 2.98, 3.1, 3.83, 4.32, 4.58, 5.0], [0.31, 0.62, 0.91, 1.29, 1.55, 1.81, 1.93, 2.04, 2.6, 2.9, 3.63, 4.15, 4.71, 4.92, 5.17, 5.58, 6.3, 6.41, 6.74], [0.27, 0.41, 0.64, 0.75, 1.18, 1.49, 1.6, 1.94, 2.34, 2.59, 2.98, 3.43, 3.86], [0.25, 0.57, 0.92, 1.09, 1.61, 2.46, 2.63, 3.02, 3.18, 3.38, 3.74, 4.37, 4.59, 4.89, 5.24, 5.53], [0.3, 0.81, 0.98, 1.33, 1.38, 1.91, 2.04, 2.27, 2.76, 2.98, 3.45, 3.78, 4.42, 4.81, 5.25, 5.42, 5.74], [0.31, 0.64, 0.8, 1.44, 1.71, 2.23, 2.32, 2.42, 3.09, 3.31, 3.96, 4.05], [0.3, 0.99, 1.23, 2.27, 2.53, 2.95, 3.26, 3.52, 4.43, 4.75, 5.0, 5.91, 6.12, 6.4, 6.71], [0.32, 0.51, 0.74, 1.49, 1.81, 1.94, 2.53, 3.3, 3.65, 4.04, 4.8, 5.9, 6.53, 6.68, 6.93, 7.23, 7.48, 7.88, 8.08, 8.45, 8.74, 8.99], [0.58, 2.18, 2.66, 2.92, 3.26, 3.32, 3.88, 4.47, 4.68, 5.04, 5.98, 6.3, 6.65, 7.0, 7.38, 7.51], [0.29, 0.46, 0.52, 0.63, 0.95, 1.3, 1.46, 1.87, 2.23]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "ESSE ÍCONE:", b: "METADE DO GOLPE", col: "red", size: 96 },
    { i: 1, a: "SEM", b: "FÔLEGO", col: "yellow", size: 104 },
    { i: 2, a: "A FOME", b: "TEM LIMITE", col: "yellow", size: 100 },
    { i: 3, a: "PRIMEIRO", b: "NÍVEL", col: "green", size: 104 },
    { i: 4, a: "SEGUNDO", b: "NÍVEL", col: "red", size: 104 },
    { i: 5, a: "SONO E", b: "FÔLEGO", col: "red", size: 104 },
    { i: 6, a: "OS DOIS:", b: "UM QUARTO", col: "red", size: 104 },
    { i: 7, a: "O PRÓXIMO:", b: "A MORDIDA", col: "yellow", size: 100 },
    { i: 8, a: "O SONO:", b: "DORMINDO", col: "green", size: 104 },
    { i: 9, a: "O FÔLEGO:", b: "SENTADO", col: "green", size: 104 },
    { i: 10, a: "A REGRA", b: "DO GOLPE", col: "green", size: 104 },
    { i: 11, a: "QUAL ÍCONE", b: "ESTAVA ACESO?", col: "yellow", size: 88 },
  ],
  // edição (canal/edicao-dinamica.md): um cartão por vez, texto da própria fala; a câmera é parada por tomada (ep73.js)
  edicao({ T, cartao, troca, seguir }) {
    const FO = 'Status_DifficultyBreathing', SO = 'Mood_Sleepy', FM = 'Status_Hunger', SD = 'Status_Thirst', CG = 'Status_HeavyLoad';
    const fim = k => (k < 11 ? T(k + 1) : this.END) - .25;
    // [início, ícones, título, valor, cor] em sequência na tomada: cada um vai até o próximo
    const seq = (k, l) => l.forEach(([w, ic, titulo, valor, cor], i) => cartao(T(k, w), l[i + 1] ? T(k, l[i + 1][0]) : fim(k), { ic, titulo, valor, cor }));
    seq(1, [[3, [FO], 'SEM FÔLEGO', 'É UM MOODLE', 'a']]);
    seq(2, [[1, [FM], 'FOME', 'VIRA ÍCONE', 'a'], [13, [FM], 'FOME', '4 NÍVEIS', 'a']]);
    seq(3, [[0, [FM, SD], '1º NÍVEL', 'FOME E SEDE LEVE', 'v'], [11, [FM, SD], '1º NÍVEL', 'MESMO PESO', 'v'], [15, [FM, SD], '1º NÍVEL', 'COMA E BEBA', 'v']]);
    seq(4, [[3, [CG], '2º NÍVEL', 'MENOS PESO', 'r']]);
    seq(5, [[4, [FO, SO], 'JÁ NO 1º NÍVEL', 'GOLPE FRACO', 'r']]);
    seq(6, [[4, [FO], 'CADA UM', 'METADE', 'a'], [12, [FO, SO], 'OS DOIS', '1/4 DO GOLPE', 'r']]);
    seguir(T(7) + .5, T(8) - .3, { texto: 'A MORDIDA' });
    seq(8, [[4, [SO], 'SONO', 'SÓ DORMINDO', 'v'], [9, [SO], 'CAMA CONFORTÁVEL', 'MELHOR SONO', 'v']]);
    seq(9, [[2, [FO], 'FÔLEGO', 'PARE DE LUTAR', 'a'], [6, [FO], 'EM PÉ', 'VOLTA DEVAGAR', 'a'], [17, [FO], 'SENTADO', '5× MAIS RÁPIDO', 'v']]);
    cartao(T(10, 1), fim(10), { cor: 'v', lista: [{ ic: FM, txt: 'COMA E BEBA', t: T(10, 1) }, { ic: FO, txt: 'SEM FÔLEGO: DESCANSE', t: T(10, 7) }, { ic: SO, txt: 'COM SONO: DURMA', t: T(10, 10) }] });
    troca(T(2), 'Item_CannedCorn'); troca(T(5), 'Mood_Sleepy'); troca(T(8), 'Item_Pillow'); troca(T(10), 'Item_BaseballBat');
  },
  extras(H) {
    // sem modais nem notas laterais do kit: só o ícone do moodle no gancho e no fim
    H.moodle(0, 'pz:Status_DifficultyBreathing', '', -40, false, null, 1330, 1);
    H.moodle(11, 'pz:Status_DifficultyBreathing', '', H.modal.fr(11, 0), false, null, 620, 1);
  },
};
