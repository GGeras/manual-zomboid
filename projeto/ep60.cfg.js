// EP 60 — O peixe que valia 60 e deu 15 (B42.22). Roteiro: roteiros/ep60-peixe-quinze.md (v1, tomadas aprovadas 18/12 pelo Bruno).
// Decisões de 18/12: corte para ≤65 s (pausas 0,4/0,7; saem peixe curto, vara deitada, cabana em 2 tomadas, barra 525 vira célula); margem antes do re-gancho; "35 peixes" → "dezenas de peixes" e "14 peixes" → "um monte de peixes" (contas novas fora).
// Fatos (info-validada): xp-pesca, pesca-nivel-peso, pesca-margem, xp-bonus-inicial, xp-life-and-living, xp-midia, pesca-onde, xp-life-and-living-pesca, xp-vhs-pesca (19/12).
// Modais só pelo kit H.modal (Q.bloco / Q.ficha): entram na palavra (PAL da voz) e saem por Q.esconde quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>PESCA</b>';
const TXT = [
  "Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze.",
  "Primeiro, o básico: na Pesca, a XP vem do tamanho do peixe, dois por centímetro.",
  "Pescou lixo? Um só de XP.",
  "Agora, o que deixa o peixe pequeno. No nível zero, o maior peixe que morde pesa um quilo e quatrocentos.",
  "E com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, não onde você está.",
  "Mas o que corta os sessenta para quinze é outra coisa, e quase ninguém sabe.",
  "É o bônus inicial, que vem da profissão e dos traços. Sem bônus de Pesca, toda XP de Pesca vale só um quarto.",
  "O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes.",
  "Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais.",
  "E tem um atalho sem vara: na TV, o canal Life and Living ensina Pesca às seis da tarde do primeiro e do terceiro dia. E três fitas VHS também ensinam.",
  "Resumindo: lance a boia longe da margem e, no personagem novo, ponha bônus em Pesca.",
  "Tem bônus em Pesca? Manda pra quem só pesca na beira.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.0, 0.8, 1.2, 0.8, 1.2, 0.8, 0.8, 0.8, 0.8, 1.2, 0.8, 0.5],
  T: [0.0, 6.22, 13.45, 17.18, 24.65, 36.19, 41.82, 49.39, 56.64, 61.85, 75.09, 83.69], END: 87.85,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.32, 0.71, 1.08, 1.4, 2.06, 2.22, 2.57, 2.69, 3.28, 3.45, 4.38, 4.69], [0.34, 1.81, 2.05, 3.05, 3.19, 4.06, 4.25, 4.45, 4.63, 4.75, 5.23, 5.25, 5.48, 5.74, 5.91], [0.5, 0.85, 1.42, 1.93, 2.05, 2.43], [0.33, 0.81, 0.98, 1.12, 1.69, 1.77, 2.12, 2.89, 3.06, 3.52, 3.81, 3.93, 4.08, 4.57, 4.66, 5.03, 5.24, 5.49, 5.83, 6.11], [0.44, 0.63, 0.72, 0.9, 1.24, 1.52, 1.65, 2.5, 3.08, 3.37, 3.68, 3.92, 4.21, 4.51, 5.15, 5.54, 6.19, 6.81, 7.24, 7.61, 7.73, 8.66, 9.05, 9.35, 10.03], [0.3, 0.64, 0.8, 0.98, 1.24, 1.31, 1.76, 2.07, 2.35, 2.39, 2.82, 3.56, 3.76, 4.04, 4.55], [0.32, 0.63, 0.79, 1.25, 1.63, 1.74, 1.91, 2.04, 2.44, 2.63, 2.87, 3.59, 3.88, 4.21, 4.39, 4.74, 5.06, 5.15, 5.48, 5.77, 6.16, 6.47, 6.66], [0.29, 0.45, 0.79, 1.11, 1.49, 2.07, 2.4, 2.67, 2.9, 3.38, 3.65, 4.3, 4.54, 5.07, 5.29, 5.91, 6.08], [0.33, 0.57, 0.67, 0.92, 1.07, 1.46, 1.77, 2.07, 2.42, 2.49, 2.71, 3.62, 4.03, 4.5], [0.33, 0.55, 0.74, 0.79, 1.37, 1.56, 2.4, 2.63, 2.79, 2.97, 3.28, 3.88, 4.26, 4.81, 5.61, 6.92, 7.21, 7.27, 7.42, 7.84, 7.93, 8.46, 8.56, 8.7, 9.12, 9.53, 9.77, 10.15, 10.54, 10.71, 11.28], [0.33, 2.05, 2.58, 2.66, 2.98, 3.43, 3.79, 4.51, 4.95, 5.14, 5.88, 6.4, 6.84, 7.39, 7.45], [0.32, 0.46, 0.85, 1.0, 1.83, 2.23, 2.46, 2.69, 2.89, 3.2, 3.36]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'VALIA 60 XP', b: 'DEU 15', col: 'red', size: 100 },
    { i: 1, a: 'A XP DA PESCA', b: 'VEM DO TAMANHO', col: 'bone', size: 92 },
    { i: 2, a: 'LIXO', b: 'DÁ 1 XP', col: 'yellow', size: 100 },
    { i: 3, a: 'PESCA 0', b: 'SÓ PEIXE LEVE', col: 'yellow', size: 100 },
    { i: 4, a: 'BOIA NA MARGEM', b: 'PEIXE ENCOLHE', col: 'red', size: 92 },
    { i: 5, a: 'O QUE CORTA', b: 'É OUTRA COISA', col: 'bone', size: 100 },
    { i: 6, a: 'SEM BÔNUS', b: 'XP VALE ¼', col: 'red', size: 100 },
    { i: 7, a: 'PESCA 3 = 525 XP', b: 'DEZENAS DE PEIXES', col: 'red', size: 84 },
    { i: 8, a: 'COM BÔNUS', b: '4 VEZES MAIS', col: 'green', size: 100 },
    { i: 9, a: 'LIFE AND LIVING', b: '18H · DIAS 1 E 3', col: 'green', size: 92 },   // 19/12: horário do jogo (xp-life-and-living-pesca)
    { i: 10, a: 'BOIA LONGE', b: 'BÔNUS EM PESCA', col: 'green', size: 92 },
    { i: 11, a: 'MANDA PRA QUEM', b: 'PESCA NA BEIRA', col: 'bone', size: 92, d: 66 },   // autorrevisão: a 2ª linha entra em "só pesca na beira" (ritmo: nada novo > 3 s na T11 sem modal)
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
    const LIXO = 'Item_Seaweed', TV = 'Item_Television', VHS = 'Item_Cassette3';   // VHS - Comercial (Icon = Cassette3)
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
    // T4 (B): margem: médio + grande → metade vira pequeno
    tira(4, b(4, { n: BOIA, titulo: 'BOIA PERTO DA MARGEM', cor: R, at: na(4, 'margem') }, [{ cel: [
      { n: BASS, lab: 'MÉDIO + GRANDE', val: '½', cor: R, borda: R, at: na(4, 'metade') }, { s: '→', cor: R, at: na(4, 'vira') },
      { n: GILL, lab: 'VIRA', val: 'PEQUENO', cor: R, at: na(4, 'peixe pequeno') }] },
      { frase: 'CONTA ONDE A BOIA CAI, NÃO ONDE VOCÊ ESTÁ', cor: A, at: na(4, 'Vale') }]));   // 19/12: pesca-onde
    // T5 re-gancho (C): o laço da T0, pequeno
    tira(5, b(5, { n: PESCA, titulo: 'O QUE CORTA?', cor: R, at: na(5, 'sessenta') }, [{ cel: [
      { n: BASS, lab: 'VALIA', val: '60', cor: A, at: na(5, 'sessenta') }, { s: '→', cor: R, at: na(5, 'quinze') - 2 },
      { n: BASS, lab: 'GANHOU', val: '15 ?', cor: R, borda: R, at: na(5, 'quinze') }], max: 220 }]));
    // T6 VIRADA (A): bônus de Pesca na criação: SEM → ×¼; o "+15 ?" perde o "?"
    tira(6, b(6, { n: PESCA, titulo: 'BÔNUS DE PESCA', tag: 'NA CRIAÇÃO', cor: R, at: ini(6) }, [{ cel: [
      { n: PESCA, lab: 'SEM BÔNUS', val: '×¼', cor: R, borda: R, at: na(6, 'Sem bônus') + 4 }, { s: '→', cor: R, at: na(6, 'toda XP') },
      { n: BASS, lab: '60 VIRA', val: '+15', de: 60, ate: 15, fmt: v => '+' + Math.round(v), fr: 18, cor: R, borda: R, at: na(6, 'um quarto') }] },
      { frase: 'TODA XP DE PESCA VALE ¼', cor: R, at: na(6, 'um quarto') + 8 }]));
    // T7 (A secundário): 525 ÷ 15 por peixe → dezenas de peixes (sem o resultado calculado)
    tira(7, b(7, { n: BASS, titulo: 'PESCA 0 → 3, SEM BÔNUS', cor: R, at: na(7, 'quinhentos') - 4 }, [{ cel: [
      { n: PESCA, lab: 'NÍVEL 3', val: '525 XP', cor: A, at: na(7, 'quinhentos') }, { s: '÷', at: na(7, 'sem bônus') }, { n: BASS, lab: 'POR PEIXE', val: '15 XP', cor: R, at: na(7, 'sem bônus') + 4 },   // autorrevisão: o 15 sem bônus entra em "sem bônus" (antes 3,5 s sem nada novo)
      { s: '=', cor: R, at: na(7, 'dezenas') - 2 }, { n: BASS, lab: 'PEIXES', val: 'DEZENAS', cor: R, borda: R, at: na(7, 'dezenas') }] }]));
    // T8 (B): sem ×¼ → 15 ✕ · bônus 1 ×1 → 60 ✓
    tira(8, b(8, { n: PESCA, titulo: 'O MESMO PEIXE', cor: V, at: ini(8) }, [{ cel: [
      { n: BASS, lab: 'SEM BÔNUS ×¼', val: '15', cor: R, at: ini(8) + 4 }, { s: '→', at: na(8, 'bônus') },
      { n: BASS, lab: 'BÔNUS 1 ×1', val: '60', cor: V, borda: V, at: na(8, 'sessenta') }, { s: '=', cor: V, at: na(8, 'quatro') - 2 },
      { n: PESCA, lab: 'XP', val: '×4', cor: V, borda: V, at: na(8, 'quatro') }] }]));
    // T9 (B): ficha do canal + bloco das falas
    Q.ficha(9, { n: TV, lab: 'LIFE AND LIVING', val: 'CANAL DE TV', cor: V, at: na(9, 'Life'), ate: fim(9) });
    // 19/12 (Bruno): horário e dia do Life and Living + as fitas VHS (xp-life-and-living-pesca, xp-vhs-pesca)
    const b9 = b(9, { n: TV, titulo: 'PESCA NA TV', cor: V, at: na(9, 'seis') - 4 }, [{ cel: [
      { n: TV, lab: 'DIA 1', val: '18H', cor: V, borda: V, at: na(9, 'seis') }, { n: TV, lab: 'DIA 3', val: '18H', cor: V, borda: V, at: na(9, 'terceiro') },
      { n: PESCA, lab: 'CADA FALA', val: '50 XP', at: na(9, 'terceiro') + 8 }] }]);
    esconde(b9, na(9, 'três fitas') - 2);
    tira(9, b(9, { n: VHS, titulo: 'FITAS VHS QUE ENSINAM PESCA', cor: V, at: na(9, 'três fitas') }, [
      { frase: 'SOBREVIVÊNCIA NA NATUREZA EP01 · EP02', cor: V, at: na(9, 'fitas') + 2 },
      { frase: 'PESCA MELHOR COM JASON MASTER (RARA)', cor: A, at: na(9, 'também') }]));
    // T10 regra prática (B): duas células com ✓
    tira(10, b(10, { n: ROD, titulo: 'REGRA', cor: V, at: ini(10) }, [{ cel: [
      { n: BOIA, lab: 'BOIA LONGE DA MARGEM', val: Q.SIM, cor: V, borda: V, at: na(10, 'margem') }, { n: PESCA, lab: 'BÔNUS EM PESCA', val: Q.SIM, cor: V, borda: V, at: na(10, 'bônus') }], max: 330 }]));
    // T11: sem modal (a pergunta sozinha)
  },
};
