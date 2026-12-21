// EP 60 — O peixe que valia 60 e deu 15 (B42.22). Roteiro: roteiros/ep60-peixe-quinze.md (v1, tomadas aprovadas 18/12 pelo Bruno).
// Decisões de 18/12: corte para ≤65 s (pausas 0,4/0,7; saem peixe curto, vara deitada, cabana em 2 tomadas, barra 525 vira célula); margem antes do re-gancho; "35 peixes" → "dezenas de peixes" e "14 peixes" → "um monte de peixes" (contas novas fora).
// Fatos (info-validada): xp-pesca, pesca-nivel-peso, pesca-margem, xp-bonus-inicial, xp-life-and-living, xp-midia, pesca-onde, xp-life-and-living-pesca, xp-vhs-pesca (19/12).
// Modais só pelo kit H.modal (Q.bloco / Q.ficha): entram na palavra (PAL da voz) e saem por Q.esconde quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>PESCA</b>';
const TXT = [
  "Esse peixe valia sessenta de XP em Pesca. Seu personagem ganhou quinze. Cadê o resto da XP?",
  "Primeiro, o básico: na Pesca, são dois de XP por centímetro de peixe.",
  "Pescou lixo? Um só de XP: quase nada.",
  "Agora, o peso: no nível zero, um quilo e quatrocentos é o máximo que morde.",
  "Com a boia perto da margem, metade dos peixes médios e grandes vira peixe pequeno. Vale onde a boia cai, esteja você onde estiver.",
  "Mas o que corta os sessenta para quinze é outra coisa, e quase ninguém sabe.",
  "É o bônus inicial, que vem da profissão e dos traços. Sem bônus de Pesca, toda XP de Pesca vale só um quarto.",
  "O nível três pede quinhentos e vinte e cinco de XP: sem bônus, são dezenas de peixes.",
  "Com um ponto de bônus, o mesmo peixe dá os sessenta: quatro vezes mais.",
  "Resumindo: lance a boia longe da margem e ponha bônus em Pesca no personagem novo.",
  "Tem bônus em Pesca? Manda pra quem só pesca na beira.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,   // 20/12 (linha K): os sons de ação saem do quadro do evento (som() do kit, projeto/tomada.js); ambiente fica no ep.json
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.5, 0.6, 0.5, 0.5, 0.5, 0.6, 2.0, 1.4, 1.6, 0.6, 0.5],
  T: [0.0, 8.44, 14.0, 17.98, 23.59, 32.37, 37.18, 46.32, 53.24, 58.91, 64.18], END: 68.12,   // 20/12: voz provisória sem a fala 9 (TV); o previa.bat refaz com a voz
  PAL: [[0.06, 0.32, 0.88, 1.32, 2.08, 2.27, 2.87, 3.33, 4.19, 4.44, 4.94, 5.52, 6.69, 7.0, 7.1, 7.4, 7.6], [0.3, 0.98, 1.02, 1.54, 1.74, 2.24, 2.78, 3.04, 3.22, 3.68, 3.96, 4.5, 4.82], [0.3, 0.52, 1.56, 1.68, 1.92, 2.05, 2.83, 3.07], [0.3, 0.91, 0.94, 1.34, 1.64, 1.96, 2.74, 2.92, 3.14, 3.31, 4.18, 4.26, 4.36, 4.68, 4.92], [0.3, 0.41, 0.53, 0.77, 1.15, 1.39, 1.99, 2.33, 2.51, 2.83, 3.37, 3.53, 3.79, 4.23, 4.43, 5.29, 5.87, 6.07, 6.23, 6.48, 7.09, 7.37, 7.69, 7.91], [0.29, 0.43, 0.54, 0.61, 1.01, 1.11, 1.47, 1.81, 2.07, 2.31, 2.53, 2.97, 3.39, 3.63, 3.85], [0.31, 0.38, 0.52, 0.84, 1.32, 1.6, 1.78, 1.92, 2.46, 2.58, 2.72, 3.8, 3.94, 4.34, 4.44, 5.13, 5.26, 5.56, 5.9, 6.3, 6.58, 6.78, 6.98], [0.3, 0.4, 0.62, 0.96, 1.32, 1.72, 2.16, 2.32, 2.4, 2.56, 2.8, 3.68, 3.88, 4.32, 4.5, 5.0, 5.12], [0.3, 0.42, 0.62, 0.8, 1.0, 1.46, 1.56, 1.72, 2.2, 2.36, 2.5, 3.26, 3.45, 3.74], [0.39, 1.07, 1.27, 1.43, 1.67, 1.91, 2.13, 2.59, 2.75, 2.99, 3.39, 3.53, 3.89, 4.01, 4.53], [0.3, 0.4, 0.8, 0.91, 1.64, 1.88, 2.04, 2.22, 2.4, 2.84, 2.94]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),   // 21/12 (3ª revisão, T12: o kicker em toda tomada com título, inclusive a 1ª e a última)
  titles: [
    { i: 0, a: 'ESSE PEIXE VALIA', b: 'CADÊ O RESTO?', col: 'red', size: 96 },   // 21/12 (revisores + TÍTULO REPETE A MODAL): os números ficam na modal; o título fecha na pergunta
    { i: 1, a: 'A XP DA PESCA', b: 'VEM DO TAMANHO', col: 'bone', size: 92 },
    { i: 2, a: 'LIXO', b: 'QUASE NADA', col: 'yellow', size: 100 },   // 21/12: o 1 XP fica na modal
    { i: 3, a: 'NO COMEÇO', b: 'SÓ PEIXE LEVE', col: 'yellow', size: 100 },   // 21/12: o "Pesca 0" fica na modal
    { i: 4, a: 'BOIA NA MARGEM', b: 'METADE VIRA PEQUENO', col: 'red', size: 92 },
    { i: 5, a: 'O QUE CORTA', b: 'É OUTRA COISA', col: 'bone', size: 100 },
    { i: 6, a: 'SEM BÔNUS', b: 'SÓ UM QUARTO', col: 'red', size: 100 },   // 21/12: o ¼ fica na modal
    { i: 7, a: 'SUBIR DE NÍVEL', b: 'DEZENAS DE PEIXES', col: 'red', size: 92 },   // 21/12 (revisores): o "= 525" lia como Pesca valendo 525; nível e XP ficam na modal
    { i: 8, a: 'COM BÔNUS', b: 'A XP INTEIRA', col: 'green', size: 100 },   // 21/12: o ×4 fica na modal
    { i: 9, a: 'BOIA LONGE', b: 'BÔNUS EM PESCA', col: 'green', size: 92 },
    { i: 10, a: 'MANDA PRA QUEM', b: 'PESCA NA BEIRA', col: 'bone', size: 92 },   // autorrevisão: a 2ª linha entra em "pesca na beira" (ritmo: nada novo > 3 s na T10 sem modal); o d sai do PAL, abaixo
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
    const LIXO = 'Item_Seaweed';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = p.cel ? p.cel[0] : p; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };   // nunca entra vazia: o quadro entra 4 quadros antes do 1º item
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 gancho (A): +60 XP em "sessenta"; em "quinze" o 60 vira "+15 ?" vermelho (o "?" só se explica na T6)
    const b0 = b(0, { n: PESCA, titulo: 'XP DE PESCA', at: na(0, 'sessenta') - 4 }, [{ cel: [
      { n: BASS, lab: 'ESSE PEIXE', val: '+60', cor: V, borda: V, at: na(0, 'sessenta') }], max: 300 }]);
    esconde(b0, na(0, 'quinze') - 2);
    tira(0, b(0, { n: PESCA, titulo: 'XP DE PESCA', tag: '?', cor: R, at: na(0, 'quinze') - 2 }, [{ cel: [
      { n: BASS, lab: 'VALIA', val: '+60', cor: A, at: na(0, 'quinze') - 2 }, { s: '→', cor: R, at: na(0, 'quinze') },
      { n: BASS, lab: 'GANHOU', val: '+15 ?', cor: R, borda: R, at: na(0, 'quinze') + 2 }] }]));
    // T1 (B): 2 XP por centímetro de peixe (20/12: sem o "30 cm · 60 XP", que a voz não diz)
    // 21/12 (3ª revisão, F-1: o "2 XP" entrava 0,5 s antes de "dois" para ficar 2 s na tela): a fala põe o "dois" no meio ("são dois de XP por
    // centímetro de peixe") e a célula entra NA palavra, com a fala seguindo enquanto ela fica na tela
    tira(1, b(1, { n: PESCA, titulo: 'XP DO PEIXE', at: na(1, 'dois') - 4 }, [{ cel: [
      { n: BASS, lab: 'POR CM DE PEIXE', val: '2 XP', cor: V, borda: V, at: na(1, 'dois') }], max: 360 }]));
    // T2 (B): lixo pescado = 1 XP (ícone e nome do jogo)
    tira(2, b(2, { n: LIXO, titulo: 'LIXO PESCADO', cor: A, at: ini(2) }, [{ cel: [
      { n: LIXO, lab: 'LIXO DE PESCA', val: '1 XP', cor: A, borda: A, at: na(2, 'Um só') }], max: 360 }]));
    // T3 (B): Pesca 0 → até 1,4 kg
    tira(3, b(3, { n: PESCA, titulo: 'MAIOR PEIXE QUE MORDE', at: ini(3) }, [{ cel: [
      { n: PESCA, lab: 'PESCA', val: '0', at: na(3, 'zero') }, { s: '→', at: na(3, 'um quilo') - 2 },
      { n: BASS, lab: 'ATÉ', val: '1,4 kg', cor: A, borda: A, at: na(3, 'um quilo') }] }]));
    // T4 (B): margem: médio + grande → metade vira pequeno
    tira(4, b(4, { n: BOIA, titulo: 'BOIA PERTO DA MARGEM', cor: R, at: na(4, 'margem') }, [{ cel: [
      { n: BASS, lab: 'MÉDIO + GRANDE', val: '½', cor: R, borda: R, at: na(4, 'metade') }, { s: '→', cor: R, at: na(4, 'vira') },
      { n: GILL, lab: 'VIRA', val: 'PEQUENO', cor: R, at: na(4, 'peixe pequeno') }] },
      { frase: 'VALE ONDE A BOIA CAI', cor: A, at: na(4, 'Vale') }]));   // 19/12: pesca-onde (21/12: a fala sem o "não", como a voz diz)
    // T5 re-gancho (C): o laço da T0, pequeno
    tira(5, b(5, { n: PESCA, titulo: 'O QUE CORTA?', cor: R, at: na(5, 'sessenta') }, [{ cel: [
      { n: BASS, lab: 'VALIA', val: '60', cor: A, at: na(5, 'sessenta') }, { s: '→', cor: R, at: na(5, 'quinze') - 2 },
      { n: BASS, lab: 'GANHOU', val: '15 ?', cor: R, borda: R, at: na(5, 'quinze') }], max: 220 }]));
    // T6 VIRADA (A): bônus de Pesca na criação: SEM → ×¼; o "+15 ?" perde o "?"
    // 20/12: sem o "60 vira +15" (a voz não diz 60 nem 15 aqui): o ¼ entra em "um quarto"
    // 21/12 (revisores): a voz cita "profissão e traços" e nada na tela dizia: a 1ª linha entra na palavra
    tira(6, b(6, { n: PESCA, titulo: 'BÔNUS DE PESCA', tag: 'NA CRIAÇÃO', cor: R, at: ini(6) }, [{ frase: 'PROFISSÃO + TRAÇOS → BÔNUS', cor: A, at: na(6, 'profissão') }, { cel: [
      { n: PESCA, lab: 'SEM BÔNUS', val: 'DE PESCA', cor: R, at: na(6, 'Sem bônus') }, { s: '→', cor: R, at: na(6, 'toda XP') },
      { n: PESCA, lab: 'TODA XP', val: '×¼', cor: R, borda: R, at: na(6, 'um quarto') }] }]));
    // T7 (A secundário): 525 ÷ 15 por peixe → dezenas de peixes (sem o resultado calculado)
    // 20/12: sem o "0 → 3" e o "15 por peixe" (a voz não diz): nível 3 = 525 XP → sem bônus = dezenas de peixes
    tira(7, b(7, { n: PESCA, titulo: 'NÍVEL 3 DE PESCA', cor: R, at: na(7, 'três') - 4 }, [{ cel: [
      { n: PESCA, lab: 'NÍVEL 3', val: '525 XP', cor: A, at: na(7, 'quinhentos') }, { s: '→', cor: R, at: na(7, 'sem bônus') },
      { n: BASS, lab: 'SEM BÔNUS', val: 'DEZENAS', cor: R, borda: R, at: na(7, 'dezenas') }] }]));
    // T8 (B): sem ×¼ → 15 ✕ · bônus 1 ×1 → 60 ✓
    // 20/12: cada número na palavra que a voz diz (antes "SEM BÔNUS ×¼ · 15" entrava no início da tomada, sem a voz dizer)
    // 21/12 (revisores: "60 XP = ×4" lia errado): o mesmo peixe lado a lado, sem bônus (o 15 da T0) → com 1 ponto (60), e o ×4 embaixo
    tira(8, b(8, { n: PESCA, titulo: 'O MESMO PEIXE', cor: V, at: na(8, 'mesmo peixe') - 4 }, [{ cel: [
      { n: BASS, lab: 'SEM BÔNUS', val: '15 XP', cor: R, at: na(8, 'mesmo peixe'), derivado: '60 × ¼ (xp-pesca, xp-bonus-inicial): o mesmo 15 do gancho (T0) e do re-gancho (T5)' }, { s: '→', cor: V, at: na(8, 'sessenta') - 2 },
      { n: BASS, lab: 'BÔNUS +1', val: '60 XP', cor: V, borda: V, at: na(8, 'sessenta') }] },
      { frase: '×4 DE XP', cor: V, at: na(8, 'quatro') }]));
    // T9 regra prática (B): duas células com ✓ (20/12: a T9 antiga, TV/VHS, saiu inteira: teto de 75 s)
    tira(9, b(9, { n: ROD, titulo: 'REGRA', cor: V, at: ini(9) }, [{ cel: [
      { n: BOIA, lab: 'BOIA LONGE DA MARGEM', val: Q.SIM, cor: V, borda: V, at: na(9, 'margem') }, { n: PESCA, lab: 'BÔNUS EM PESCA NA CRIAÇÃO', val: Q.SIM, cor: V, borda: V, at: na(9, 'bônus') }], max: 380 }]));   // 21/12: "na criação" como na T6
    // T10: sem modal (a pergunta sozinha)
  },
};
// 21/12 (4ª revisão, F-1: a 2ª linha da T10 entrava 0,3 s antes de "pesca" com o d fixo em 66): o atraso sai do PAL da voz (2 quadros antes da palavra)
{ const t10 = window.EP.titles.find(t => t.i === 10), w = TXT[10].split(/\s+/).indexOf('pesca'); t10.d = Math.round(window.EP.PAL[10][w] * 30) + 3 - 2; }
