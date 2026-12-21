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
  "Resumindo: lance a boia longe da margem e, no personagem novo, ponha bônus em Pesca.",
  "Tem bônus em Pesca? Manda pra quem só pesca na beira.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,   // 20/12 (linha K): os sons de ação saem do quadro do evento (som() do kit, projeto/tomada.js); ambiente fica no ep.json
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.0, 0.8, 1.2, 0.8, 1.2, 0.8, 0.8, 0.8, 1.2, 0.8, 0.5],
  T: [0.0, 7.03, 13.68, 17.33, 24.78, 34.32, 38.95, 46.83, 53.44, 58.85, 64.91], END: 68.79,   // 20/12: voz provisória sem a fala 9 (TV); o previa.bat refaz com a voz
  PAL: [[0.05, 0.55, 0.91, 1.2, 2.08, 2.19, 2.48, 2.83, 4.52, 4.81, 5.47, 5.8], [0.3, 0.95, 1.08, 2.0, 2.31, 2.82, 2.98, 3.27, 3.34, 3.49, 3.91, 4.17, 4.95, 5.28, 5.36], [0.3, 0.7, 1.49, 1.81, 1.99, 2.23], [0.3, 1.01, 1.12, 1.26, 1.54, 1.71, 1.97, 3.04, 3.18, 3.54, 4.3, 4.35, 4.46, 4.8, 4.96, 5.29, 5.76, 5.81, 6.16, 6.16], [0.26, 0.93, 1.02, 1.34, 1.5, 1.88, 1.97, 2.21, 2.82, 2.99, 3.34, 3.96, 4.2, 4.4, 4.78, 5.18, 6.05, 6.28, 6.62, 6.78, 7.01, 7.33, 7.45, 7.86, 8.13], [0.3, 0.43, 0.53, 0.69, 0.97, 1.09, 1.58, 1.92, 2.21, 2.23, 2.69, 3.06, 3.19, 3.48, 3.77], [0.3, 0.46, 0.66, 0.86, 1.44, 1.58, 1.73, 1.88, 2.5, 2.59, 2.82, 3.65, 3.93, 4.2, 4.41, 5.12, 5.44, 5.68, 5.84, 6.07, 6.44, 6.58, 6.68], [0.3, 0.36, 0.69, 1.05, 1.37, 1.82, 1.99, 2.33, 2.7, 2.98, 3.24, 3.76, 4.13, 4.72, 4.97, 5.41, 5.57], [0.28, 0.48, 0.58, 0.85, 0.97, 1.49, 1.7, 1.96, 2.28, 2.4, 2.58, 3.35, 3.71, 4.02], [0.29, 1.15, 1.65, 1.8, 1.99, 2.22, 2.34, 2.9, 2.94, 3.11, 3.7, 4.32, 4.58, 4.85, 5.06], [0.3, 0.51, 0.82, 1.04, 1.74, 2.05, 2.21, 2.43, 2.61, 2.91, 3.05]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'ESSE PEIXE VALIA', b: 'CADÊ O RESTO?', col: 'red', size: 96 },   // 21/12 (revisores + TÍTULO REPETE A MODAL): os números ficam na modal; o título fecha na pergunta
    { i: 1, a: 'A XP DA PESCA', b: 'VEM DO TAMANHO', col: 'bone', size: 92 },
    { i: 2, a: 'LIXO', b: 'QUASE NADA', col: 'yellow', size: 100 },   // 21/12: o 1 XP fica na modal
    { i: 3, a: 'NO COMEÇO', b: 'SÓ PEIXE LEVE', col: 'yellow', size: 100 },   // 21/12: o "Pesca 0" fica na modal
    { i: 4, a: 'BOIA NA MARGEM', b: 'PEIXE ENCOLHE', col: 'red', size: 92 },
    { i: 5, a: 'O QUE CORTA', b: 'É OUTRA COISA', col: 'bone', size: 100 },
    { i: 6, a: 'SEM BÔNUS', b: 'A XP DESPENCA', col: 'red', size: 100 },   // 21/12: o ¼ fica na modal
    { i: 7, a: 'SUBIR DE NÍVEL', b: 'DEZENAS DE PEIXES', col: 'red', size: 92 },   // 21/12 (revisores): o "= 525" lia como Pesca valendo 525; nível e XP ficam na modal
    { i: 8, a: 'COM BÔNUS', b: 'A XP INTEIRA', col: 'green', size: 100 },   // 21/12: o ×4 fica na modal
    { i: 9, a: 'BOIA LONGE', b: 'BÔNUS EM PESCA', col: 'green', size: 92 },
    { i: 10, a: 'MANDA PRA QUEM', b: 'PESCA NA BEIRA', col: 'bone', size: 92, d: 66 },   // autorrevisão: a 2ª linha entra em "só pesca na beira" (ritmo: nada novo > 3 s na T10 sem modal)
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
    // T1 (B): a XP vem do tamanho → 1 cm = 2 XP (20/12: sem o "30 cm · 60 XP", que a voz não diz)
    tira(1, b(1, { n: PESCA, titulo: 'XP DO PEIXE', at: na(1, 'tamanho') - 4 }, [{ cel: [
      { n: BASS, lab: 'VEM DO', val: 'TAMANHO', cor: A, at: na(1, 'tamanho') }, { s: '→', at: na(1, 'dois') - 2 },
      { n: BASS, lab: 'POR CM', val: '2 XP', cor: V, borda: V, at: na(1, 'dois') }] }]));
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
