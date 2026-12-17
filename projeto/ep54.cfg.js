// EP 54 — Barricada: qual segura mais e quanto custa (B42.22). Roteiro: roteiros/ep54-tabuas-barra.md (v5).
// Fatos (info-validada/barricadas.md): barr-ferr, barr-custo-tabua, barr-resistencia, barr-tabuas-soma, barr-vida, barr-custo-metal, barr-visao, barr-barras-visao.
// Modais só pelo kit H.modal (Q.bloco / Q.receita): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>BARRICADA</b>';
const TXT = [
  "Quatro tábuas seguram mais que barra de metal.",
  "Zumbi bate, a barricada gasta. Zerou, ele entra.",
  "Pra tábua: martelo na mão, uma tábua e dois pregos.",
  "Cada uma vale mil, e cabem quatro por lado.",
  "O zumbi quebra uma por vez: acabou a de fora, a próxima segura.",
  "Então quatro tábuas dão quatro mil. A barra de metal, três mil.",
  "E a barra pede maçarico de solda e três hastes de aço.",
  "A vantagem da barra é a fresta: dá pra ver lá fora.",
  "Agora a que ganha de todas.",
  "Chapa de metal: cinco mil, com uma só chapa de aço.",
  "Só que chapa tapa a vista, igual três tábuas ou mais.",
  "Sem maçarico, quatro tábuas. Manda pra quem só põe uma.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.1, 1.1, .75, .75, .75, 1.1, .75, 1.1, .75, .75, 1.1, .5],
  T: [0.0, 4.0, 8.5, 13.0, 17.0, 22.0, 27.5, 32.0, 36.0, 39.0, 44.0, 48.5], END: 53.0,   // provisório: o previa.bat refaz com a voz
  PAL: [],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: '4 TÁBUAS', b: 'MAIS QUE BARRA', col: 'green', size: 100 },
    { i: 1, a: 'ZUMBI BATE', b: 'ELA GASTA', col: 'red', size: 100 },
    { i: 2, a: 'TÁBUA', b: 'MARTELO E PREGOS', col: 'bone', size: 96 },
    { i: 3, a: '1.000 CADA', b: 'ATÉ 4 POR LADO', col: 'green', size: 100 },
    { i: 4, a: 'UMA POR VEZ', b: 'A PRÓXIMA SEGURA', col: 'yellow', size: 90 },
    { i: 5, a: '4.000 × 3.000', b: 'TÁBUA VENCE', col: 'green', size: 96 },
    { i: 6, a: 'BARRA', b: 'PEDE MAÇARICO', col: 'bone', size: 100 },
    { i: 7, a: 'A FRESTA', b: 'DÁ PRA VER', col: 'green', size: 100 },
    { i: 8, a: 'E A QUE', b: 'GANHA DE TODAS', col: 'yellow', size: 100 },
    { i: 9, a: 'CHAPA', b: '5.000', col: 'green', size: 110 },
    { i: 10, a: 'O PORÉM', b: 'TAPA A VISTA', col: 'red', size: 100 },
    { i: 11, a: 'SEM MAÇARICO?', b: 'PONHA AS QUATRO', col: 'green', size: 88 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .7;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const TAB = 'Base.Plank', PREGO = 'Base.Nails', MART = 'Base.Hammer', MACA = 'Base.BlowTorch', HASTE = 'Base.MetalBar', CHAPA = 'Base.SheetMetal';
    const ZUMBI = 'Mood_Zombified';
    const b = (k, h, linhas) => { const p = linhas[0]; if (p.cel) p.cel[0].at = h.at + 4; else if (p.at != null) p.at = h.at + 4; return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    tira(0, b(0, { n: TAB, titulo: 'QUEM SEGURA MAIS', cor: V, at: ini(0) + 4 }, [{ cel: [
      { n: TAB, lab: '4 TÁBUAS', cor: V, borda: V }, { s: '>', at: na(0, 'mais') }, { n: HASTE, lab: 'BARRA', at: na(0, 'barra') }] }]));
    tira(1, b(1, { n: TAB, titulo: 'DURABILIDADE', cor: R, at: ini(1) }, [
      { barra: [[34, V, ''], [33, A, ''], [33, R, '']], rot: 'GASTA', at: na(1, 'gasta') }]));
    Q.receita(2, { ing: [[TAB, 1, 'TÁBUA'], [PREGO, 2, 'PREGOS']], res: TAB, nome: '1 TÁBUA<br>PREGADA', req: ['MARTELO'], at: na(2, 'martelo'), ate: fr(3, 0) });
    tira(3, b(3, { n: TAB, titulo: 'CADA TÁBUA: 1.000', cor: V, tag: 'ATÉ 4', at: ini(3) }, [{ cel: [
      { n: TAB, lab: 'SOMA', val: '4.000', cor: V, borda: V, de: 1000, ate: 4000, fr: Math.max(24, dur(3) - 40), fmt: v => Math.max(1, Math.round(v / 1000)) + '.000' }], max: 420 }]));
    tira(4, b(4, { n: TAB, titulo: 'UMA POR VEZ', cor: A, at: ini(4) }, [{ cel: [
      { n: TAB, lab: 'TÁBUAS', val: '4', cor: B }, { s: '→', at: na(4, 'acabou') }, { n: TAB, lab: 'SOBRAM', val: '3', cor: A, borda: A, at: na(4, 'a próxima') }] }]));
    tira(5, b(5, { n: TAB, titulo: 'QUEM SEGURA MAIS', cor: V, at: ini(5) }, [
      { barra: [[4000, V, '4.000'], [1000, 'transparent', '']], rot: '4 TÁBUAS', at: na(5, 'quatro tábuas') },
      { barra: [[3000, A, '3.000'], [2000, 'transparent', '']], rot: 'BARRA', at: na(5, 'A barra') }]));
    Q.receita(6, { ing: [[HASTE, 3, 'HASTES']], res: HASTE, nome: 'BARRAS DE<br>METAL', req: ['MAÇARICO', 'DE SOLDA'], at: na(6, 'maçarico'), ate: fr(7, 0) });
    tira(7, b(7, { n: HASTE, titulo: 'BARRAS DE METAL', cor: V, at: ini(7) }, [{ cel: [
      { n: ZUMBI, lab: 'LÁ FORA', val: 'DÁ PRA VER', cor: V, borda: V, at: na(7, 'ver') }], max: 420 }]));
    tira(9, b(9, { n: CHAPA, titulo: 'O RANKING', cor: V, tag: '1 CHAPA', at: ini(9) }, [
      { barra: [[1000, R, ''], [4000, 'transparent', '']], rot: '1 TÁBUA', at: ini(9) + 4 }, { barra: [[3000, A, ''], [2000, 'transparent', '']], rot: 'BARRA', at: ini(9) + 10 },
      { barra: [[4000, A, ''], [1000, 'transparent', '']], rot: '4 TÁBUAS', at: ini(9) + 16 }, { barra: [[5000, V, '5.000']], rot: 'CHAPA', at: na(9, 'cinco') }]));
    tira(10, b(10, { n: CHAPA, titulo: 'DÁ PRA VER LÁ FORA?', cor: R, at: ini(10) }, [{ cel: [
      { n: CHAPA, lab: 'CHAPA', val: Q.NAO, cor: R, at: na(10, 'chapa') }, { n: TAB, lab: '3+ TÁBUAS', val: Q.NAO, cor: R, at: na(10, 'três') },
      { n: HASTE, lab: 'BARRA', val: Q.SIM, cor: V, borda: V, at: na(10, 'ou mais') }] }]));
    b(11, { n: TAB, titulo: 'SEM MAÇARICO', cor: V, at: ini(11) }, [{ frase: 'PONHA AS QUATRO', cor: V, at: na(11, 'quatro') }]);
  },
};
