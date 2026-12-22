// EP 61 — O nível que vale dez (B42.22). Roteiro: roteiros/ep61-xp-por-nivel.md (v1, revisor-roteiro sem achado em 22/12).
// Fatos (info-validada): hab-xp-nivel, perso-forca-aptidao-inicial, armcc-nivel-arma, perk-textos, xp-barra-nivel, xp-fisico-ponto-partida, xp-corpo-a-corpo, xp-movimento.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>XP E NÍVEIS</b>';
const TXT = [
  "O primeiro nível de Força que você sobe custa quase o mesmo que levar Machados do zero ao dez.",
  "Primeiro, o básico: Força é bater e carregar mais; Machados é lutar com machado.",
  "XP é a experiência que você ganha fazendo. Encheu a barra, sobe um nível.",
  "A cada nível, a barra recomeça. Em Machados, o nível um pede setenta e cinco.",
  "Agora, Força e Aptidão Física, o seu fôlego, são mais caras: o nível um pede mil e quinhentos.",
  "A boa notícia: se você não mexer nisso ao criar o personagem, começa no nível cinco.",
  "Mas o detalhe: cinco de dez parece metade, e não é nem um décimo da XP.",
  "Só o nível seis pede trinta mil. É a conta do começo.",
  "E de onde vem XP? Acertar um zumbi dá só um de Força.",
  "Andar carregado, com mais da metade do peso máximo, também dá Força, às vezes.",
  "Resumindo: lute e carregue peso. Em que nível está sua Força? Manda pra quem só treina machado.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  // roupa de quem está há dias na estrada (Bruno 22/12): mesma roupa de sempre, com sangue, rasgo e sujeira do próprio jogo
  vivo: { cor: 1.25, contraste: 1.06, brilho: 1.48 },   // cor mais viva (Bruno 22/12: "vídeo vivido")
  visual: { itens: ['Shirt_Lumberjack', 'Vest_Hunting_Khaki', 'Trousers_Denim', 'Shoes_ArmyBoots', 'Gloves_FingerlessLeatherGloves', 'Kneepad_Left_Tactical', 'Hat_BandanaMask'],
    texturas: { Shirt_Lumberjack: 'shirt_lumberjackred', Trousers_Denim: 'zt_clothes_trousers_mesh_trousersmesh_denimblack', Hat_BandanaMask: 'zt_clothes_hat_bandanamask_black', Gloves_FingerlessLeatherGloves: 'zt_clothes_gloves_fingerlessleathergloves_brown' },
    gasto: { sangue: { chest: .75, stomach: .5, larmr: .8, handr: .8, handl: .5, uarml: .35, ulegr: .6, llegl: .5 }, rasgo: ['ulegr', 'llegl'], rasgoPintura: ['uarml', 'larmr'], sujeira: .6 } },
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 30,
  fps: 60,   // final em 60 quadros (Bruno 22/12)
  pausas: [0.6, 1.8, 2.6, 1.5, 1.9, 2.15, 1.8, 0.9, 2.2, 1.3, 1.2],
  T: [0.0, 5.79, 13.51, 20.63, 27.1, 35.3, 42.19, 48.67, 53.09, 58.89, 64.86], END: 72.08,
  PAL: [[0, 0.12, 0.36, 0.64, 0.82, 1.2, 1.4, 1.6, 2.08, 2.46, 2.94, 3.12, 3.36, 3.58, 3.78, 4.3, 4.67, 4.84, 5.26], [0.27, 1.05, 1.13, 2.03, 2.43, 2.65, 2.97, 3.23, 3.53, 4.27, 4.83, 5.21, 5.51, 5.79], [0.03, 0.59, 1.13, 1.21, 1.63, 1.87, 2.07, 2.35, 3.23, 3.51, 3.59, 4.17, 4.49, 4.49], [0, 0.51, 0.77, 1.41, 1.41, 1.65, 2.57, 2.69, 3.45, 3.49, 3.49, 3.93, 4.03, 4.57, 4.75], [0.06, 1.18, 1.38, 1.6, 1.92, 2.68, 2.76, 2.82, 3.5, 3.66, 3.92, 4.7, 4.76, 5.15, 5.16, 5.51, 5.63, 5.96], [0, 0.48, 0.62, 1.4, 1.5, 1.68, 1.9, 2.26, 2.54, 2.66, 2.9, 3.04, 3.82, 4.12, 4.36, 4.65], [0.13, 0.55, 0.67, 1.38, 1.71, 1.95, 2.13, 2.41, 3.07, 3.39, 3.49, 3.61, 3.75, 3.87, 4.35, 4.51], [0.09, 0.63, 0.73, 1.16, 1.29, 1.83, 2.01, 2.73, 2.81, 2.89, 3.15, 3.29], [0, 0.45, 0.59, 0.69, 0.95, 1.73, 2.15, 2.27, 2.65, 2.79, 2.99, 3.33, 3.47], [0.17, 0.71, 1.25, 1.47, 1.67, 1.81, 2.21, 2.35, 2.55, 2.99, 3.41, 3.61, 4.29, 4.45], [0.36, 1.14, 1.38, 1.72, 2.12, 2.76, 2.86, 2.96, 3.18, 3.56, 3.56, 4.22, 4.57, 4.64, 4.78, 4.94, 5.26]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'UM NÍVEL', b: 'QUASE O PREÇO DE DEZ', col: 'red', size: 88 },
    { i: 1, a: 'FORÇA É BATER', b: 'E CARREGAR MAIS', col: 'yellow', size: 92 },
    { i: 2, a: 'O QUE É XP', b: 'VOCÊ GANHA FAZENDO', col: 'yellow', size: 92 },
    { i: 3, a: 'SUBIU DE NÍVEL', b: 'A BARRA RECOMEÇA', col: 'yellow', size: 92 },
    { i: 4, a: 'FORÇA E FÔLEGO', b: 'PEDEM MUITO MAIS', col: 'red', size: 96 },
    { i: 5, a: 'A BOA NOTÍCIA', b: 'VOCÊ JÁ SAI NA FRENTE', col: 'green', size: 88 },
    { i: 6, a: 'PARECE METADE', b: 'MAS NÃO É', col: 'red', size: 100 },
    { i: 7, a: 'SÓ O PRÓXIMO', b: 'JÁ CUSTA TUDO ISSO', col: 'yellow', size: 92 },
    { i: 8, a: 'BATER EM ZUMBI', b: 'RENDE MUITO POUCO', col: 'red', size: 92 },
    { i: 9, a: 'ANDAR COM PESO', b: 'TAMBÉM TREINA', col: 'green', size: 96 },
    { i: 10, a: 'QUAL É O NÍVEL', b: 'DA SUA FORÇA?', col: 'green', size: 96 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const FORCA = 'Item_Dumbbell', MACHADO = 'Item_Axe', BOLSA = 'Item_Duffelbag';
    // o quadro entra 4 quadros antes do 1º item: nunca aparece vazio
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };

    // T0 gancho (A): os dois preços lado a lado; o da Força em destaque
    tira(0, b(0, { n: FORCA, titulo: 'XP PEDIDA', cor: A, at: na(0, 'Força') }, [{ cel: [
      { n: FORCA, lab: 'FORÇA, UM NÍVEL', val: '30.000', cor: A, borda: A, at: na(0, 'Força'), derivado: 'nível 6 de Força, o primeiro que se sobe (hab-xp-nivel, perso-forca-aptidao-inicial)' },
      { s: 'vs', at: na(0, 'Machados') - 2 },
      { n: MACHADO, lab: 'MACHADOS, 0 A 10', val: '32.775', cor: B, at: na(0, 'Machados'), derivado: 'soma dos dez níveis de habilidade comum (hab-xp-nivel)' }], max: 340 }]));
    // T1 (B): cada nome com o seu objeto
    tira(1, b(1, { n: FORCA, titulo: 'HABILIDADES', cor: A, at: na(1, 'bater') }, [{ cel: [
      { n: FORCA, lab: 'FORÇA', val: 'BATER', cor: A, borda: A, at: na(1, 'bater') },
      { n: BOLSA, lab: 'FORÇA', val: 'CARREGAR', cor: A, borda: A, at: na(1, 'carregar') },
      { n: MACHADO, lab: 'MACHADOS', val: 'LUTAR', cor: B, at: na(1, 'Machados') }] }]));
    // T2 (B): três passos, cada um na sua palavra
    tira(2, b(2, { n: FORCA, titulo: 'XP', cor: A, at: na(2, 'fazendo') }, [
      { frase: 'VOCÊ FAZ, GANHA XP', cor: B, at: na(2, 'fazendo') }, { barra: [[1, A, 'BARRA CHEIA']], rot: 'XP', at: na(2, 'barra') },
      { frase: 'NÍVEL +1', cor: V, fs: 44, at: na(2, 'nível') }]));
    // T3 (B): a barra zera e o contador sobe até o 75
    tira(3, b(3, { n: MACHADO, titulo: 'MACHADOS', at: na(3, 'recomeça') }, [
      { barra: [[4, A, ''], [96, 'transparent', '']], rot: 'XP DE NOVO', at: na(3, 'recomeça') },
      { conta: [{ n: MACHADO, lab: 'NÍVEL 1', de: 0, ate: 75, un: 'XP', cor: A, at: na(3, 'setenta') }] }]));
    // T4 (B): a mesma linha das duas tabelas; o 1.500 conta a partir do 75 da T3
    tira(4, b(4, { n: FORCA, titulo: 'XP DO NÍVEL 1', cor: R, at: na(4, 'Força') }, [{ cel: [
      { n: MACHADO, lab: 'MACHADOS', val: '75', cor: B, at: na(4, 'Força'), derivado: 'dito na T3 (hab-xp-nivel)' }, { s: 'vs', at: na(4, 'mil') - 2 },
      { n: FORCA, lab: 'FORÇA E APTIDÃO', val: '1.500', de: 75, ate: 1500, fmt: v => Math.round(v).toLocaleString('pt-BR'), cor: R, borda: R, at: na(4, 'mil') }], max: 340 }, { frase: 'FÔLEGO É A APTIDÃO FÍSICA', cor: A, at: na(4, 'fôlego') }]));
    // T5 (C): apoio curto
    tira(5, b(5, { n: FORCA, titulo: 'FORÇA E APTIDÃO FÍSICA', cor: V, at: na(5, 'criar') }, [{ frase: 'SEM MEXER NA CRIAÇÃO', cor: A, at: na(5, 'criar') }, { conta: [{ n: FORCA, lab: 'COMEÇA NO NÍVEL', de: 0, ate: 5, cor: V, at: na(5, 'cinco') }] }]));
    // T6 VIRADA (A): a barra de níveis cheia até o meio × a de XP com um pedaço pequeno (37.500 de 487.500)
    tira(6, b(6, { n: FORCA, titulo: 'NÍVEL 5 DE 10', cor: R, at: na(6, 'metade') }, [
      { barra: [[5, V, 'METADE'], [5, 'transparent', '']], rot: 'NÍVEIS', alt: 64, at: na(6, 'metade') },
      { barra: [[37500, R, ''], [450000, 'transparent', '']], rot: 'XP', alt: 64, at: na(6, 'décimo') - 3 },
      { frase: 'NEM UM DÉCIMO DA XP', cor: R, fs: 50, at: na(6, 'décimo') - 3 }]));
    // T7 (B): o número do gancho volta explicado
    tira(7, b(7, { n: FORCA, titulo: 'FORÇA', cor: A, at: na(7, 'seis') }, [{ conta: [{ n: FORCA, lab: 'NÍVEL 6', de: 0, ate: 30000, un: 'XP', cor: A, at: na(7, 'trinta') }] }]));
    // T8 (B): o ganho na palavra
    tira(8, b(8, { n: FORCA, titulo: 'ACERTAR UM ZUMBI', cor: V, at: na(8, 'Força') - 4 }, [{ cel: [{ n: FORCA, lab: 'XP DE FORÇA', val: '+1', cor: V, borda: V, at: na(8, 'Força') }], max: 340 }]));
    // T9 (B): condição → resultado
    tira(9, b(9, { n: BOLSA, titulo: 'ANDAR CARREGADO', cor: V, at: na(9, 'metade') }, [{ cel: [
      { n: BOLSA, lab: 'PESO', val: 'MAIS DA METADE', cor: A, at: na(9, 'metade') }, { s: '→', cor: V, at: na(9, 'Força') - 2 },
      { n: FORCA, lab: 'FORÇA', val: 'ÀS VEZES', cor: V, borda: V, at: na(9, 'Força') }], max: 340 }]));
    // T10 (B): a lista para salvar
    b(10, { n: FORCA, titulo: 'FORÇA', cor: A, at: na(10, 'lute') }, [{ lista: [{ n: FORCA, txt: 'LUTE', at: na(10, 'lute') }, { n: BOLSA, txt: 'CARREGUE PESO', at: na(10, 'peso') }] }, { frase: 'MANDA PRA QUEM TREINA MACHADO', cor: A, at: na(10, 'Manda') }]);
  },
};
