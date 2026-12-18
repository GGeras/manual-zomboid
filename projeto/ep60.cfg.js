// EP 60 — O peixe que valia 60 e deu 15 (B42.22). Roteiro: roteiros/ep60-peixe-quinze.md (v1, tomadas aprovadas 18/12 pelo Bruno).
// Decisões de 18/12: margem (T10) depois da virada; "35 peixes" → "dezenas de peixes" e "14 peixes" → "um monte de peixes" (contas novas fora).
// Fatos (info-validada): xp-pesca, pesca-nivel-peso, pesca-margem, xp-bonus-inicial, xp-life-and-living, xp-midia.
// Modais só pelo kit H.modal (Q.bloco / Q.ficha): entram na palavra (PAL da voz) e saem por Q.esconde quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>PESCA</b>';
const TXT = [
  "Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze.",
  "Na Pesca, a XP vem do tamanho: dois por centímetro.",
  "Lixo pescado? Um só.",
  "No nível zero de Pesca, o maior peixe que pode morder pesa um quilo e quatrocentos.",
  "Então no começo só vem peixe leve. E peixe curto dá pouca XP.",
  "Mas o que corta os sessenta para quinze é outra coisa.",
  "Sem bônus de Pesca na criação do personagem, toda XP de Pesca vale só um quarto.",
  "O nível três de Pesca pede quinhentos e vinte e cinco de XP.",
  "Sem bônus, são dezenas de peixes de trinta centímetros.",
  "Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais.",
  "E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno.",
  "E tem um atalho sem vara.",
  "Na TV, o canal Life and Living tem dezessete falas que ensinam Pesca.",
  "Sem bônus, valem mais que um monte de peixes desses.",
  "Pesque longe da beira e, no personagem novo, ponha bônus em Pesca.",
  "Seu personagem tem bônus em Pesca? Manda pra quem só pesca na beira.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.1, .75, 1.2, .75, 1.1, .75, 1.0, .75, .9, .9, 1.1, .6, .9, 1.1, .75, .5],
  T: [0.0, 6.27, 10.51, 14.1, 20.05, 26.11, 30.02, 37.14, 41.26, 46.71, 52.02, 59.03, 61.83, 67.89, 73.11, 79.54], END: 85.16,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.34, 0.73, 1.01, 1.25, 1.96, 2.1, 2.52, 2.59, 2.92, 3.24, 4.36, 4.64], [0.29, 0.6, 0.96, 1.21, 1.34, 1.67, 1.83, 2.34, 2.37, 2.56], [0.64, 1.07, 1.93, 2.13], [0.31, 0.5, 0.88, 1.34, 1.36, 2.06, 2.14, 2.35, 2.83, 2.93, 3.21, 3.47, 3.84, 4.0, 4.42, 4.54], [0.35, 0.8, 0.95, 1.5, 1.72, 1.99, 2.36, 3.1, 3.35, 3.75, 4.05, 4.32, 4.85], [0.45, 0.82, 0.97, 1.17, 1.42, 1.5, 2.03, 2.36, 2.63, 2.75, 3.08], [0.27, 0.59, 1.43, 1.63, 1.94, 2.03, 2.56, 2.71, 3.57, 3.83, 4.23, 4.68, 4.95, 5.33, 5.47, 5.65], [0.3, 0.49, 0.87, 0.89, 1.14, 1.41, 1.78, 2.28, 2.44, 2.76, 2.9, 3.22, 3.42], [0.3, 0.53, 1.44, 1.83, 2.66, 2.87, 3.19, 3.41, 3.85], [0.33, 0.56, 0.67, 0.92, 1.07, 1.47, 1.51, 1.96, 2.23, 2.43, 2.61, 3.62, 4.03, 4.51], [0.44, 0.62, 0.73, 0.89, 1.24, 1.51, 1.67, 2.5, 3.09, 3.37, 3.87, 4.21, 4.38, 4.57, 5.15, 5.41], [0.42, 0.72, 1.04, 1.32, 1.85, 1.97], [0.28, 0.51, 0.66, 0.87, 1.16, 1.65, 1.82, 2.07, 2.31, 3.24, 3.6, 3.86, 4.87], [0.28, 0.64, 1.43, 1.95, 2.24, 2.34, 2.57, 2.88, 3.03, 3.43], [0.29, 0.6, 0.89, 1.32, 1.69, 2.69, 2.89, 3.53, 4.16, 4.47, 5.01, 5.25], [0.26, 0.56, 1.31, 1.59, 2.17, 2.42, 3.29, 3.7, 3.9, 3.91, 4.15, 4.58, 4.65]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'VALIA 60 XP', b: 'DEU 15', col: 'red', size: 100 },
    { i: 1, a: 'A XP DA PESCA', b: 'VEM DO TAMANHO', col: 'bone', size: 92 },
    { i: 2, a: 'LIXO', b: 'DÁ 1 XP', col: 'yellow', size: 100 },
    { i: 3, a: 'PESCA 0', b: 'SÓ PEIXE LEVE', col: 'yellow', size: 100 },
    { i: 4, a: 'PEIXE CURTO', b: 'POUCA XP', col: 'yellow', size: 100 },
    { i: 5, a: 'O QUE CORTA', b: 'É OUTRA COISA', col: 'bone', size: 100 },
    { i: 6, a: 'SEM BÔNUS', b: 'XP VALE ¼', col: 'red', size: 100 },
    { i: 7, a: 'PESCA 3', b: '525 DE XP', col: 'bone', size: 100 },
    { i: 8, a: 'SEM BÔNUS', b: 'DEZENAS DE PEIXES', col: 'red', size: 84 },
    { i: 9, a: 'COM BÔNUS', b: '4 VEZES MAIS', col: 'green', size: 100 },
    { i: 10, a: 'BOIA NA MARGEM', b: 'PEIXE ENCOLHE', col: 'red', size: 92 },
    { i: 11, a: 'UM ATALHO', b: 'SEM VARA', col: 'bone', size: 100 },
    { i: 12, a: 'LIFE AND LIVING', b: '17 FALAS', col: 'green', size: 100 },
    { i: 13, a: 'SEM BÔNUS', b: 'VALE MAIS', col: 'green', size: 100 },
    { i: 14, a: 'LONGE DA BEIRA', b: 'BÔNUS EM PESCA', col: 'green', size: 92 },
    { i: 15, a: 'MANDA PRA QUEM', b: 'PESCA NA BEIRA', col: 'bone', size: 92 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const BASS = 'Item_Fish_BassLargemouth', GILL = 'Item_Fish_Bluegill', ROD = 'Item_FishingRod', BOIA = 'Item_bobber', PESCA = 'trait_fishing';
    const LIXO = 'Item_Seaweed', TV = 'Item_Television';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = p.cel ? p.cel[0] : p; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };   // nunca entra vazia: o quadro entra 4 quadros antes do 1º item
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 gancho (A): +60 XP em "sessenta"; em "quinze" o 60 vira "+15 ?" vermelho (o "?" só se explica na T6)
    const b0 = b(0, { n: PESCA, titulo: 'XP DE PESCA', at: na(0, 'sessenta') - 4 }, [{ cel: [
      { n: BASS, lab: 'ESSE PEIXE', val: '+60', cor: V, borda: V, at: na(0, 'sessenta') }], max: 300 }]);
    esconde(b0, na(0, 'quinze') - 2);
    tira(0, b(0, { n: PESCA, titulo: 'XP DE PESCA', tag: '?', cor: R, at: na(0, 'quinze') - 2 }, [{ cel: [
      { n: BASS, lab: 'VALIA', val: '+60', cor: A, at: na(0, 'quinze') - 2 }, { s: '→', cor: R, at: na(0, 'quinze') },
      { n: BASS, lab: 'GANHOU', val: '+15 ?', cor: R, borda: R, at: na(0, 'quinze') + 2 }] }]));
    // T1 (B): 1 cm = 2 XP; contador 0 → 60 (peixe de 30 cm, exemplo do próprio fato)
    tira(1, b(1, { n: PESCA, titulo: 'XP DO PEIXE', at: ini(1) }, [{ cel: [
      { n: BASS, lab: '1 CM', val: '2 XP', cor: V, at: na(1, 'tamanho') }, { s: '→', at: na(1, 'dois') },
      { n: BASS, lab: 'PEIXE DE 30 CM', val: '60 XP', de: 0, ate: 60, fmt: v => Math.round(v) + ' XP', fr: 18, cor: V, borda: V, at: na(1, 'centímetro') }] }]));
    // T2 (B): lixo pescado = 1 XP (ícone e nome do jogo)
    tira(2, b(2, { n: LIXO, titulo: 'LIXO PESCADO', cor: A, at: ini(2) }, [{ cel: [
      { n: LIXO, lab: 'LIXO DE PESCA', val: '1 XP', cor: A, borda: A, at: na(2, 'Um só') }], max: 360 }]));
    // T3 (B): Pesca 0 → até 1,4 kg
    tira(3, b(3, { n: PESCA, titulo: 'MAIOR PEIXE QUE MORDE', at: ini(3) }, [{ cel: [
      { n: PESCA, lab: 'PESCA', val: '0', at: na(3, 'nível zero') }, { s: '→', at: na(3, 'maior') },
      { n: BASS, lab: 'ATÉ', val: '1,4 kg', cor: A, borda: A, at: na(3, 'um quilo') }] }]));
    // T4 (B): peixe leve × XP pouca (sem número novo)
    tira(4, b(4, { n: PESCA, titulo: 'NO COMEÇO', cor: A, at: ini(4) }, [{ cel: [
      { n: GILL, lab: 'PEIXE LEVE', val: 'SÓ ELE', cor: A, at: na(4, 'peixe leve') }, { s: '→', at: na(4, 'E peixe') },
      { n: GILL, lab: 'PEIXE CURTO', val: 'POUCA XP', cor: R, borda: R, at: na(4, 'pouca') }] }]));
    // T5 re-gancho (C): o laço da T0, pequeno
    tira(5, b(5, { n: PESCA, titulo: 'O QUE CORTA?', cor: R, at: na(5, 'sessenta') }, [{ cel: [
      { n: BASS, lab: 'VALIA', val: '60', cor: A, at: na(5, 'sessenta') }, { s: '→', cor: R, at: na(5, 'quinze') - 2 },
      { n: BASS, lab: 'GANHOU', val: '15 ?', cor: R, borda: R, at: na(5, 'quinze') }], max: 220 }]));
    // T6 VIRADA (A): bônus de Pesca na criação: SEM → ×¼; o "+15 ?" perde o "?"
    tira(6, b(6, { n: PESCA, titulo: 'BÔNUS DE PESCA', tag: 'NA CRIAÇÃO', cor: R, at: ini(6) }, [{ cel: [
      { n: PESCA, lab: 'SEM BÔNUS', val: '×¼', cor: R, borda: R, at: na(6, 'Sem bônus') + 4 }, { s: '→', cor: R, at: na(6, 'toda XP') },
      { n: BASS, lab: '60 VIRA', val: '+15', de: 60, ate: 15, fmt: v => '+' + Math.round(v), fr: 18, cor: R, borda: R, at: na(6, 'um quarto') }] },
      { frase: 'TODA XP DE PESCA VALE ¼', cor: R, at: na(6, 'um quarto') + 8 }]));
    // T7 (B): Pesca 0 → 3 pede 525 no total
    tira(7, b(7, { n: PESCA, titulo: 'PESCA 0 → 3', at: ini(7) }, [{ barra: [[525, A, '525 XP']], rot: 'NÍVEL 3', n: PESCA, at: na(7, 'quinhentos') }]));
    // T8 (A secundário): 525 ÷ 15 por peixe → dezenas de peixes (sem o resultado calculado)
    tira(8, b(8, { n: BASS, titulo: 'SEM BÔNUS, ATÉ O NÍVEL 3', cor: R, at: ini(8) }, [{ cel: [
      { n: PESCA, lab: 'META', val: '525 XP', at: ini(8) + 4 }, { s: '÷', at: na(8, 'são') }, { n: BASS, lab: 'POR PEIXE', val: '15 XP', cor: R, at: na(8, 'são') + 4 },
      { s: '=', cor: R, at: na(8, 'dezenas') - 2 }, { n: BASS, lab: 'PEIXES', val: 'DEZENAS', cor: R, borda: R, at: na(8, 'dezenas') }] }]));
    // T9 (B): sem ×¼ → 15 ✕ · bônus 1 ×1 → 60 ✓
    tira(9, b(9, { n: PESCA, titulo: 'O MESMO PEIXE', cor: V, at: ini(9) }, [{ cel: [
      { n: BASS, lab: 'SEM BÔNUS ×¼', val: '15', cor: R, at: ini(9) + 4 }, { s: '→', at: na(9, 'bônus') },
      { n: BASS, lab: 'BÔNUS 1 ×1', val: '60', cor: V, borda: V, at: na(9, 'sessenta') }, { s: '=', cor: V, at: na(9, 'quatro') - 2 },
      { n: PESCA, lab: 'XP', val: '×4', cor: V, borda: V, at: na(9, 'quatro') }] }]));
    // T10 (B): margem: médio + grande → metade vira pequeno
    tira(10, b(10, { n: BOIA, titulo: 'BOIA PERTO DA MARGEM', cor: R, at: na(10, 'margem') }, [{ cel: [
      { n: BASS, lab: 'MÉDIO + GRANDE', val: '½', cor: R, borda: R, at: na(10, 'metade') }, { s: '→', cor: R, at: na(10, 'vira') },
      { n: GILL, lab: 'VIRA', val: 'PEQUENO', cor: R, at: na(10, 'peixe pequeno') }] }]));
    // T11: sem modal (só a promessa)
    // T12 (B): ficha do canal + bloco das falas
    Q.ficha(12, { n: TV, lab: 'LIFE AND LIVING', val: 'CANAL DE TV', cor: V, at: na(12, 'canal'), ate: fim(12) });
    tira(12, b(12, { n: TV, titulo: 'FALAS QUE ENSINAM PESCA', cor: V, at: na(12, 'dezessete') - 4 }, [{ cel: [
      { n: TV, lab: 'FALAS', val: '17', de: 0, ate: 17, fmt: v => Math.round(v), fr: 16, cor: V, borda: V, at: na(12, 'dezessete') }, { s: '×', at: na(12, 'ensinam') },
      { n: PESCA, lab: 'CADA', val: '50 XP', cor: V, at: na(12, 'ensinam') + 3 }, { n: PESCA, lab: 'ATÉ', val: 'PESCA 3', at: na(12, 'Pesca') }] }]));
    // T13 (B): sem bônus 12,5 por fala → mais que um monte de peixes
    tira(13, b(13, { n: TV, titulo: 'SEM BÔNUS', cor: V, at: ini(13) }, [{ cel: [
      { n: TV, lab: 'CADA FALA', val: '12,5 XP', cor: A, at: ini(13) + 4 }, { s: '>', cor: V, at: na(13, 'mais que') },
      { n: BASS, lab: 'PEIXES', val: 'UM MONTE', cor: V, borda: V, at: na(13, 'monte') }] }]));
    // T14 regra prática (B): duas células com ✓
    tira(14, b(14, { n: ROD, titulo: 'REGRA', cor: V, at: ini(14) }, [{ cel: [
      { n: BOIA, lab: 'LONGE DA BEIRA', val: Q.SIM, cor: V, borda: V, at: na(14, 'beira') }, { n: PESCA, lab: 'BÔNUS EM PESCA', val: Q.SIM, cor: V, borda: V, at: na(14, 'bônus') }], max: 330 }]));
    // T15: sem modal (a pergunta sozinha)
  },
};
