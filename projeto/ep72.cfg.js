// EP 72 — Bolsa dentro da mochila (B42.23). Roteiro: roteiros/ep72-bolsa-na-mochila.md.
const LAB = 'PROJECT ZOMBOID · <b>INVENTÁRIO</b>';
const TXT = [
 "Essa bolsa extra engoliu sua mochila. E foi você que guardou.",
 "Você já usa uma Mochila Militar nas costas e achou uma Bolsa de Viagem.",
 "Cada mochila tem um limite de peso. O da Militar é vinte e oito.",
 "A Bolsa de Viagem está cheia, dezoito em itens. Sozinha, pesa um.",
 "Ela também alivia o peso dos itens, na mão ou vestida.",
 "Então, quanto ela ocupa dentro da mochila?",
 "Guardada, o alívio dela não vale: ela ocupa dezenove dos vinte e oito. Ela não aumenta nem um de espaço.",
 "Segue o Manual: no próximo, o ícone que corta a força do golpe.",
 "Tire a Bolsa de Viagem de dentro da mochila e segure na mão.",
 "Os vinte e oito da mochila ficam livres.",
 "Só que você sente mais peso. Guardada, você sentia três vírgula quarenta e cinco. Na mão, sente sete vírgula dois.",
 "E bolsa na mão deixa você mais lento, mais ainda quando cheia.",
 "Resumindo: deixe a bolsa cheia fora da mochila, na mão.",
 "E a sua bolsa cheia, onde está agora?"
];
window.TXT = TXT;
const NF = TXT.length;
const MODAIS = [[[["bolsa extra", "BOLSA CHEIA DENTRO", "A"], ["engoliu", "E O ESPAÇO?", "C"]], ["ONDE ACHAR", "mochila", [["Item_AliceBag", "LOJA DE CAMPING", "MOCHILA MILITAR"], ["Item_Duffelbag", "LOJA DE CAMPING", "BOLSA DE VIAGEM"]]]], [[["Mochila Militar", "MOCHILA MILITAR: COSTAS", "B"], ["Bolsa de Viagem", "BOLSA DE VIAGEM: ACHADA", "C"]], ["MOCHILA MILITAR", "Mochila", [["Item_AliceBag", "VAZIA PESA", "2"], ["Item_Duffelbag", "NA CORRIDA", "×0,94"]]]], [[["limite de peso", "LIMITE DE PESO", "C"], ["vinte e oito", "28", "B"]], ["MOCHILA MILITAR", "mochila", [["Item_AliceBag", "ALIVIA", "85%"], ["Item_Duffelbag", "VAZIA E VESTIDA", "SENTE 0,6"]]]], [[["Bolsa de Viagem", "BOLSA DE VIAGEM", "C"], ["dezoito", "ITENS DENTRO: 18", "B"], ["um", "BOLSA VAZIA: PESA 1", "C"]], ["BOLSA DE VIAGEM", "cheia", [["Item_Duffelbag", "ALIVIA", "65%"], ["Item_Duffelbag", "NA CORRIDA", "×0,95"]]]], [[["alivia", "ALIVIA O PESO DOS ITENS", "B"], ["na mão", "NA MÃO ✓", "C"], ["vestida", "VESTIDA ✓", "C"]], ["QUANDO ALIVIA", "alivia", [["Item_Duffelbag", "NO INVENTÁRIO", "NÃO ALIVIA"], ["Item_Duffelbag", "A BOLSA EM SI", "PESA 30% DELA"]]]], [[["dentro", "DENTRO DA MOCHILA", "B"], ["mochila", "OCUPA ?", "C"]], ["LENTIDÃO DA MILITAR", "dentro", [["Item_AliceBag", "VAZIA", "−0,06"], ["Item_Duffelbag", "CHEIA", "−0,09"]]]], [[["dezenove", "OCUPA 19", "A"], ["vinte e oito", "DE 28", "C"], ["não aumenta", "ESPAÇO A MAIS: NENHUM", "C"]], ["NA MOCHILA", "Guardada", [["Item_Duffelbag", "SOBRAM", "9 DE PESO"], ["Item_Duffelbag", "OCUPA", "BOLSA + ITENS"]]]], [[["próximo", "PRÓXIMO: O ÍCONE QUE CORTA A FORÇA DO GOLPE", "B"]], ["VALE SABER", "Segue", [["Item_Duffelbag", "VAZIA, DENTRO", "OCUPA SÓ 1"], ["Item_AliceBag", "CHEIA E VESTIDA", "PESA 4,8"]]]], [[["Tire", "TIRE A BOLSA DE VIAGEM", "B"], ["dentro", "DE DENTRO", "C"], ["na mão", "SEGURE NA MÃO ✓", "C"]], ["NA MÃO", "mochila", [["Item_Duffelbag", "QUALQUER MÃO", "ALIVIA"], ["Item_Duffelbag", "A BOLSA VAZIA", "SENTE 0,3"]]]], [[["vinte e oito", "OCUPADO: 0 DE 28", "B"], ["livres", "LIVRES ✓", "C"]], ["AS DUAS JUNTAS", "mochila", [["Item_Duffelbag", "ESPAÇO TOTAL", "46"], ["Item_AliceBag", "UMA NA OUTRA", "SÓ 28"]]]], [[["três", "GUARDADA: 3,45", "B"], ["sete", "NA MÃO: 7,2", "C"]], ["A BOLSA SOZINHA", "peso", [["Item_Duffelbag", "NA MÃO", "PESA 6,6"], ["Item_AliceBag", "O RESTO", "É A MOCHILA"]]]], [[["lento", "BOLSA NA MÃO → MAIS LENTO", "B"], ["cheia", "CHEIA: MAIS AINDA", "C"]], ["VELOCIDADE", "lento", [["Item_Duffelbag", "CHEIA TIRA", "1,5 VEZES A VAZIA"], ["Item_Duffelbag", "CADA BOLSA", "TIRA A SUA"]]]], [[["bolsa cheia", "BOLSA CHEIA ✓", "B"], ["fora", "FORA DA MOCHILA ✓", "C"], ["na mão", "NA MÃO ✓", "C"]], ["CAPACIDADE", "bolsa", [["Item_AliceBag", "MOCHILA MILITAR", "CABE 28"], ["Item_Duffelbag", "BOLSA DE VIAGEM", "CABE 18"]]]], [[], ["NA MOCHILA", "bolsa", [["Item_Duffelbag", "VAZIA DENTRO", "SOBRAM 27"], ["Item_AliceBag", "CHEIA FORA", "MOCHILA INTEIRA"]]]]];
window.EP = {
  pz: true, versao: 'BUILD 42.23',
  visual: { mochila: ['alice'], itens: ['Tshirt_WhiteTINT', 'Trousers_Denim', 'Shoes_TrainerTINT'] },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.1 },
  OFF: 0.1, cauda: 36,
  pausas: [1.1, 0.7, 0.7, 0.7, 0.7, 0.7, 1.1, 1.1, 0.7, 0.7, 0.7, 0.7, 1.1, 0.1],
  T: [0.0, 6.02, 12.13, 17.31, 23.17, 28.88, 33.26, 41.88, 48.31, 53.62, 57.07, 65.59, 70.53, 76.56], END: 80.64,
  PAL: [[0.34, 0.8, 1.34, 1.75, 2.73, 2.89, 3.76, 4.0, 4.18, 4.57, 4.71], [0.29, 0.77, 0.95, 1.42, 1.66, 2.15, 2.84, 2.88, 3.3, 3.54, 4.13, 4.48, 4.87, 5.0], [0.28, 0.59, 1.19, 1.34, 1.56, 2.01, 2.02, 2.73, 2.89, 3.02, 3.42, 3.53, 4.09, 4.24], [0.3, 0.54, 0.89, 0.99, 1.57, 1.94, 2.31, 2.93, 3.23, 3.68, 4.42, 4.91], [0.33, 0.7, 0.98, 1.34, 1.57, 2.1, 2.31, 3.43, 3.66, 4.33, 4.5], [0.29, 0.83, 1.18, 2.04, 2.5, 2.84, 2.97], [0.52, 1.28, 1.54, 2.12, 2.38, 2.59, 3.2, 3.49, 3.89, 4.35, 4.53, 4.82, 4.97, 5.79, 6.08, 6.14, 6.69, 6.86, 7.05, 7.26], [0.32, 0.57, 0.68, 1.53, 1.83, 2.61, 2.89, 3.46, 3.75, 4.18, 4.44, 4.8, 4.92], [0.39, 0.84, 1.08, 1.45, 1.59, 2.11, 2.23, 2.58, 2.69, 3.58, 3.71, 4.24, 4.42], [0.37, 0.63, 1.04, 1.29, 1.5, 1.64, 2.25, 2.43], [0.3, 0.63, 0.76, 1.12, 1.39, 1.64, 2.31, 3.03, 3.44, 3.73, 4.03, 4.42, 4.99, 5.17, 5.93, 6.15, 6.46, 6.76, 7.27, 7.72], [0.32, 0.57, 0.93, 1.09, 1.36, 1.83, 2.16, 2.34, 3.01, 3.32, 3.68, 4.03], [0.62, 1.31, 1.62, 1.86, 2.29, 2.84, 3.18, 3.3, 4.4, 4.64], [0.74, 1.11, 1.39, 1.63, 1.99, 2.56, 2.88, 3.21]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "BOLSA", b: "EXTRA", col: 'red', size: 104 },
    { i: 1, a: "MILITAR E", b: "DE VIAGEM", col: 'yellow', size: 104 },
    { i: 2, a: "LIMITE:", b: "VINTE E OITO", col: 'yellow', size: 88 },
    { i: 3, a: "BOLSA", b: "CHEIA", col: 'yellow', size: 104 },
    { i: 4, a: "ELA", b: "ALIVIA", col: 'green', size: 104 },
    { i: 5, a: "E DENTRO", b: "DA MOCHILA?", col: 'yellow', size: 88 },
    { i: 6, a: "19", b: "DE 28", col: 'red', size: 104 },
    { i: 7, a: "O PRÓXIMO", b: "É O ÍCONE", col: 'yellow', size: 104 },
    { i: 8, a: "SEGURE", b: "NA MÃO", col: 'green', size: 104 },
    { i: 9, a: "28", b: "LIVRES", col: 'green', size: 104 },
    { i: 10, a: "MAIS", b: "PESO", col: 'red', size: 104 },
    { i: 11, a: "MAIS", b: "LENTO", col: 'red', size: 104 },
    { i: 12, a: "RESUMINDO", b: "FORA, NA MÃO", col: 'green', size: 88 },
    { i: 13, a: "E A SUA?", b: "ONDE ESTÁ?", col: 'yellow', size: 88 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.toLowerCase().indexOf(frag.toLowerCase()); if (p < 0) return ini(i);
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const VERM = [0, 6, 10, 11], VERDE = [4, 8, 9, 12];
    MODAIS.forEach(([mods, nota], k) => {
      const cor = VERM.includes(k) ? R : VERDE.includes(k) ? V : A;
      if (nota) Q.notas(k, { titulo: nota[0], cor: A, itens: nota[2].map(([n, a, b]) => [n, a, b, A]), at: na(k, nota[1]), ate: k + 1 < NF ? fr(k + 1, 0) : null });
      if (!mods.length) return;
      const ic = /mochila|Militar/i.test(mods[0][1]) ? 'Item_AliceBag' : 'Item_Duffelbag';
      let ult = 0; const linhas = mods.map(([p, txt]) => { const at = Math.max(k === 0 && !ult ? 4 : na(k, p), ult + 6); ult = at; return { frase: txt, cor, at }; });
      const h = { n: ic, titulo: linhas[0].frase, cor, at: linhas[0].at - 4, cresce: true };
      const resto = linhas.length > 1 ? linhas.slice(1) : linhas;
      if (linhas.length > 1) h.at = linhas[0].at; const id = Q.bloco(k, h, resto);
      if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), ult + 62));
    });
  },
};
