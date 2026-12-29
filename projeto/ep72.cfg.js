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
window.EP = {
  pz: true, m3d: true, versao: 'BUILD 42.23',
  visual: { mochila: ['alice'], itens: ['Tshirt_WhiteTINT', 'Trousers_Denim', 'Shoes_TrainerTINT'] },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.1 },
  OFF: 0.1, cauda: 32,
  pausas: [0.7,0.7,0.8,0.7,1.0,0.7,0.9,0.85,1.2,1.0,0.7,1.2,0.85,0],
  T: [0.0, 4.56, 9.04, 13.7, 18.74, 22.95, 25.87, 33.17, 37.7, 41.85, 44.92, 52.87, 57.55, 61.98], END: 64.34,
  PAL: [[0.29, 0.71, 1.22, 1.71, 2.43, 2.54, 3.34, 3.55, 3.71, 4.05, 4.16], [0.3, 0.7, 0.87, 1.3, 1.54, 1.96, 2.58, 2.61, 2.99, 3.2, 3.44, 3.77, 4.13, 4.33], [0.28, 0.54, 1.06, 1.18, 1.31, 1.66, 1.82, 2.44, 2.59, 2.82, 3.28, 3.45, 3.66, 3.83], [0.3, 0.5, 0.86, 1.01, 1.57, 2.01, 2.18, 2.78, 2.96, 3.34, 3.79, 4.23], [0.32, 0.64, 0.91, 1.22, 1.45, 1.9, 2.08, 3.06, 3.27, 3.85, 4.0], [0.3, 0.75, 1.08, 1.6, 2.18, 2.5, 2.61], [0.46, 1.0, 1.12, 1.61, 1.82, 2.04, 2.47, 2.77, 3.21, 3.7, 3.9, 4.14, 4.29, 5.06, 5.36, 5.37, 5.9, 6.02, 6.21, 6.39], [0.29, 0.63, 0.75, 1.39, 1.66, 2.33, 2.42, 2.87, 3.1, 3.72, 3.98, 4.28, 4.41], [0.36, 0.73, 0.93, 1.3, 1.42, 1.85, 1.96, 2.29, 2.38, 3.15, 3.25, 3.65, 3.83], [0.36, 0.58, 0.78, 0.85, 1.19, 1.27, 1.78, 2.09], [0.29, 0.58, 0.68, 1.03, 1.48, 1.54, 2.09, 2.73, 3.09, 3.32, 3.61, 4.13, 4.65, 4.75, 5.32, 5.55, 5.8, 6.1, 6.42, 6.91], [0.31, 0.51, 0.85, 0.97, 1.24, 1.63, 1.89, 2.09, 2.67, 2.94, 3.27, 3.6], [0.55, 1.19, 1.69, 1.87, 2.31, 2.56, 2.86, 3.01, 3.94, 4.18], [0.65, 0.93, 1.17, 1.37, 1.69, 2.41, 2.7, 2.9]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "SUA MOCHILA", b: "ENCHEU", col: 'red', size: 104 },
    { i: 1, a: "MILITAR E", b: "DE VIAGEM", col: 'yellow', size: 104 },
    { i: 2, a: "LIMITE:", b: "VINTE E OITO", col: 'yellow', size: 88 },
    { i: 3, a: "BOLSA", b: "CHEIA", col: 'yellow', size: 104 },
    { i: 4, a: "ELA", b: "ALIVIA", col: 'green', size: 104 },
    { i: 5, a: "E DENTRO", b: "DA MOCHILA?", col: 'yellow', size: 88 },
    { i: 6, a: "NADA", b: "A MAIS", col: 'red', size: 104 },
    { i: 7, a: "O PRÓXIMO", b: "É O ÍCONE", col: 'yellow', size: 104 },
    { i: 8, a: "SEGURE", b: "NA MÃO", col: 'green', size: 104 },
    { i: 9, a: "MOCHILA", b: "LIVRE", col: 'green', size: 104 },
    { i: 10, a: "MAIS", b: "PESO", col: 'red', size: 104 },
    { i: 11, a: "MAIS", b: "LENTO", col: 'red', size: 104 },
    { i: 12, a: "RESUMINDO", b: "FORA, NA MÃO", col: 'green', size: 88 },
    { i: 13, a: "E A SUA?", b: "ONDE ESTÁ?", col: 'yellow', size: 88 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.toLowerCase().indexOf(frag.toLowerCase()); if (p < 0) return ini(i);
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); const ats = [h.at]; (function v(o) { if (Array.isArray(o)) o.forEach(v); else if (o && typeof o === 'object') { if (o.at != null) ats.push(o.at); Object.values(o).forEach(v); } })(linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), Math.max(...ats) + 62)); return id; };
    Q.notas(0, { titulo: "ONDE ACHAR", cor: A, itens: [["Item_AliceBag", "CAMPING", "MILITAR", A], ["Item_Duffelbag", "CAMPING", "VIAGEM", A]], at: fr(0, 0) + 20, ate: fr(1, 0) });
    Q.notas(1, { titulo: "MILITAR", cor: A, itens: [["Item_AliceBag", "VAZIA PESA", "2", A], ["Item_AliceBag", "NA CORRIDA", "×0,94", A]], at: fr(1, 0) + 8, ate: fr(2, 0) });
    Q.notas(2, { titulo: "MILITAR", cor: A, itens: [["Item_AliceBag", "ALIVIA", "85%", A], ["Item_AliceBag", "VAZIA E VESTIDA", "SENTE 0,6", A]], at: fr(2, 0) + 8, ate: fr(3, 0) });
    Q.notas(3, { titulo: "VIAGEM", cor: A, itens: [["Item_Duffelbag", "ALIVIA", "65%", A], ["Item_Duffelbag", "NA CORRIDA", "×0,95", A]], at: fr(3, 0) + 8, ate: fr(4, 0) });
    Q.notas(4, { titulo: "QUANDO ALIVIA", cor: A, itens: [["Item_Duffelbag", "NO INVENTÁRIO", "NÃO ALIVIA", A], ["Item_Duffelbag", "ELA MESMA", "PESA 30%", A]], at: fr(4, 0) + 8, ate: fr(5, 0) });
    Q.notas(5, { titulo: "LENTIDÃO", cor: A, itens: [["Item_AliceBag", "VAZIA", "−0,06", A], ["Item_AliceBag", "CHEIA", "−0,09", A]], at: fr(5, 0) + 8, ate: fr(6, 0) });
    Q.notas(6, { titulo: "NA MOCHILA", cor: A, itens: [["Item_Duffelbag", "SOBRAM", "9 DE PESO", A], ["Item_Duffelbag", "OCUPA", "BOLSA + ITENS", A]], at: na(6, "dezenove"), ate: fr(7, 0) });
    Q.notas(7, { titulo: "VALE SABER", cor: A, itens: [["Item_Duffelbag", "VAZIA, DENTRO", "OCUPA SÓ 1", A], ["Item_AliceBag", "CHEIA E VESTIDA", "PESA 4,8", A]], at: fr(7, 0) + 8, ate: fr(8, 0) });
    Q.notas(8, { titulo: "NA MÃO", cor: A, itens: [["Item_Duffelbag", "QUALQUER MÃO", "ALIVIA", A], ["Item_Duffelbag", "A BOLSA VAZIA", "SENTE 0,3", A]], at: fr(8, 0) + 8, ate: fr(9, 0) });
    Q.notas(9, { titulo: "SEPARADAS", cor: A, itens: [["Item_Duffelbag", "ESPAÇO TOTAL", "46", A], ["Item_AliceBag", "UMA NA OUTRA", "SÓ 28", A]], at: fr(9, 0) + 8, ate: fr(10, 0) });
    Q.notas(10, { titulo: "SÓ A BOLSA", cor: A, itens: [["Item_Duffelbag", "NA MÃO", "PESA 6,6", A], ["Item_AliceBag", "O RESTO", "É A MOCHILA", A]], at: fr(10, 0) + 8, ate: fr(11, 0) });
    Q.notas(11, { titulo: "VELOCIDADE", cor: A, itens: [["Item_Duffelbag", "CHEIA TIRA", "1,5× A VAZIA", A], ["Item_Duffelbag", "CADA BOLSA", "TIRA A SUA", A]], at: fr(11, 0) + 8, ate: fr(12, 0) });
    Q.notas(12, { titulo: "CAPACIDADE", cor: A, itens: [["Item_AliceBag", "MILITAR", "CABE 28", A], ["Item_Duffelbag", "VIAGEM", "CABE 18", A]], at: fr(12, 0) + 8, ate: fr(13, 0) });
    Q.notas(13, { titulo: "NA MOCHILA", cor: A, itens: [["Item_Duffelbag", "VAZIA DENTRO", "SOBRAM 27", A], ["Item_AliceBag", "CHEIA FORA", "TUDO LIVRE", A]], at: na(13, "bolsa"), ate: null });
    // MODAIS (Klistro, 29/12): cabeçalho curto + desenho do que a voz diz; nada escrito duas vezes; cada peça entra na sua palavra
    const BOL = 'Item_Duffelbag', MIL = 'Item_AliceBag', cel = (...c) => ({ cel: c, max: 330 });
    b(0, { n: BOL, titulo: "QUEM ENCHEU?", cor: R, at: 4 }, [cel({ n: BOL, lab: 'BOLSA', val: 'EXTRA', at: 4 }, { s: '→', at: na(0, "engoliu") }, { n: MIL, lab: 'MOCHILA', val: 'CHEIA', cor: R, borda: R, at: na(0, "engoliu") })]);
    b(1, { n: MIL, titulo: "O QUE VOCÊ TEM", cor: A, at: na(1, "Mochila Militar") }, [cel({ n: MIL, lab: 'MILITAR', val: 'NAS COSTAS', at: na(1, "Mochila Militar") }, { n: BOL, lab: 'VIAGEM', val: 'ACHADA', cor: A, borda: A, at: na(1, "Bolsa de Viagem") })]);
    b(2, { n: MIL, titulo: "LIMITE DE PESO", cor: A, at: na(2, "limite de peso") }, [{ conta: [{ n: MIL, lab: 'MILITAR', de: 0, ate: 28, cor: A, at: na(2, "vinte e oito") }] }]);
    b(3, { n: BOL, titulo: "BOLSA DE VIAGEM", cor: A, at: na(3, "Bolsa de Viagem") }, [cel({ n: 'Item_CannedCorn', lab: 'ITENS', val: '18', cor: A, borda: A, at: na(3, "dezoito") }, { n: BOL, lab: 'SOZINHA', val: '1', at: na(3, "um") })]);
    b(4, { n: BOL, titulo: "ALIVIA OS ITENS", cor: V, at: na(4, "alivia") }, [{ lista: [{ n: BOL, txt: 'NA MÃO', at: na(4, "na mão") }, { n: BOL, txt: 'VESTIDA', at: na(4, "vestida") }] }]);
    b(5, { n: MIL, titulo: "DENTRO DA MOCHILA", cor: A, at: na(5, "dentro") }, [cel({ n: BOL, lab: 'BOLSA', val: 'CHEIA', at: na(5, "dentro") }, { s: '→', at: na(5, "mochila") }, { n: MIL, lab: 'OCUPA', val: '?', cor: A, borda: A, at: na(5, "mochila") })]);
    b(6, { n: BOL, titulo: "BOLSA GUARDADA", cor: R, at: na(6, "dezenove") }, [{ n: MIL, rot: 'OCUPA', alt: 60, barra: [[19, R, '19'], [9, '#3a3330', '']], at: na(6, "dezenove") }, { frase: "ESPAÇO A MAIS: NENHUM", cor: R, at: na(6, "não aumenta") }]);
    b(7, { n: BOL, titulo: "PRÓXIMO VÍDEO", cor: A, at: na(7, "próximo") }, [{ frase: "O ÍCONE QUE CORTA", cor: B, fs: 44, at: na(7, "próximo") }, { frase: "A FORÇA DO GOLPE", cor: A, fs: 44, at: na(7, "força") }]);
    b(8, { n: BOL, titulo: "TROQUE DE LUGAR", cor: V, at: na(8, "Tire") }, [{ muda: [{ n: MIL, faixa: 'SAI DA', lab: 'MOCHILA', at: na(8, "Tire") }, { n: BOL, faixa: 'VAI PARA', lab: 'MÃO', cor: V, at: na(8, "na mão") }] }]);
    b(9, { n: MIL, titulo: "DE VOLTA", cor: V, at: na(9, "vinte e oito") }, [{ n: MIL, rot: 'LIVRE', alt: 60, barra: [[28, V, '28']], at: na(9, "vinte e oito") }, { frase: "PARA OUTROS ITENS", cor: V, at: na(9, "livres") }]);
    b(10, { n: BOL, titulo: "PESO QUE VOCÊ SENTE", cor: R, at: na(10, "três") }, [{ rot: 'GUARDADA', alt: 54, barra: [[3.45, B, '3,45'], [3.75, 'transparent', '']], at: na(10, "três") }, { rot: 'NA MÃO', alt: 54, barra: [[7.2, R, '7,2']], at: na(10, "sete") }]);
    b(11, { n: BOL, titulo: "NA MÃO, MAIS LENTO", cor: R, at: na(11, "lento") }, [{ rot: 'VAZIA', alt: 54, barra: [[2, A, 'LENTO'], [1, 'transparent', '']], at: na(11, "lento") }, { rot: 'CHEIA', alt: 54, barra: [[3, R, 'MAIS LENTO']], at: na(11, "cheia") }]);
    b(12, { n: BOL, titulo: "BOLSA CHEIA", cor: V, at: na(12, "bolsa cheia") }, [{ lista: [{ n: MIL, txt: 'FORA DA MOCHILA', at: na(12, "fora") }, { n: BOL, txt: 'NA MÃO', at: na(12, "na mão") }] }]);
    b(13, { n: BOL, titulo: "ONDE ESTÁ A SUA?", cor: A, at: na(13, "bolsa") }, [cel({ n: MIL, lab: 'MOCHILA', val: '?', at: na(13, "bolsa") }, { n: BOL, lab: 'MÃO', val: '?', cor: A, borda: A, at: na(13, "onde") })]);
  },
};
