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
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.6, 1.8, 2.65, 1.6, 1.9, 2.4, 2.0, 0.9, 2.3, 1.3, 1.4],
  T: [0.0, 6.1, 13.8, 21.22, 27.87, 36.04, 43.31, 49.89, 53.76, 59.45, 65.39], END: 72.77,
  PAL: [[0.04, 0.2, 0.56, 0.86, 1.01, 1.52, 1.64, 2.12, 2.45, 2.89, 3.12, 3.32, 3.7, 3.79, 4.04, 4.69, 4.86, 5.3, 5.52], [0.3, 1.01, 1.12, 2.02, 2.45, 2.69, 3.11, 3.2, 3.68, 4.38, 4.84, 4.92, 5.28, 5.51], [0.3, 0.67, 0.89, 1.0, 1.69, 1.8, 2.05, 2.25, 3.23, 3.46, 3.65, 4.13, 4.46, 4.74], [0.0, 0.45, 0.7, 1.27, 1.35, 1.73, 2.7, 2.79, 3.66, 3.73, 4.09, 4.19, 4.5, 4.91, 5.0], [0.29, 0.93, 1.27, 1.38, 1.76, 2.58, 2.64, 2.97, 3.5, 3.7, 3.96, 4.69, 4.76, 5.13, 5.22, 5.56, 5.85, 6.06], [0.0, 0.37, 0.58, 1.37, 1.49, 1.75, 1.86, 2.19, 2.59, 2.63, 2.86, 2.97, 3.91, 4.27, 4.37, 4.79], [0.3, 0.4, 0.5, 1.25, 1.58, 1.7, 2.04, 2.52, 2.82, 3.27, 3.36, 3.51, 3.81, 3.89, 4.4, 4.63], [0.3, 0.49, 0.75, 0.97, 1.11, 1.31, 1.58, 2.29, 2.42, 2.45, 2.68, 2.76], [0.0, 0.39, 0.62, 0.91, 1.1, 1.64, 2.08, 2.24, 2.63, 2.77, 3.11, 3.26, 3.42], [0.3, 0.61, 1.44, 1.56, 1.78, 1.86, 2.4, 2.54, 2.71, 3.23, 3.51, 3.72, 4.24, 4.44], [0.3, 1.04, 1.53, 1.63, 2.0, 2.93, 3.02, 3.1, 3.38, 3.66, 3.89, 4.42, 4.76, 4.91, 5.11, 5.25, 5.5]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'UM NÍVEL', b: 'PELO PREÇO DE TODOS', col: 'red', size: 92 },
    { i: 1, a: 'FORÇA E MACHADOS', b: 'QUAL É A DIFERENÇA?', col: 'yellow', size: 92 },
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
    const TACO = 'Item_BaseballBat', MACHADO = 'Item_Axe', BOLSA = 'Item_Duffelbag';
    // o quadro entra 4 quadros antes do 1º item: nunca aparece vazio
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };

    // T0 gancho (A): os dois preços lado a lado; o da Força em destaque
    tira(0, b(0, { n: TACO, titulo: 'XP PEDIDA', cor: A, at: na(0, 'Força') }, [{ cel: [
      { n: TACO, lab: 'FORÇA, UM NÍVEL', val: '30.000', cor: A, borda: A, at: na(0, 'Força'), derivado: 'nível 6 de Força, o primeiro que se sobe (hab-xp-nivel, perso-forca-aptidao-inicial)' },
      { s: 'vs', at: na(0, 'Machados') - 2 },
      { n: MACHADO, lab: 'MACHADOS, 0 A 10', val: '32.775', cor: B, at: na(0, 'Machados'), derivado: 'soma dos dez níveis de habilidade comum (hab-xp-nivel)' }], max: 340 }]));
    // T1 (B): cada nome com o seu objeto
    tira(1, b(1, { n: TACO, titulo: 'HABILIDADES', cor: A, at: na(1, 'bater') }, [{ cel: [
      { n: TACO, lab: 'FORÇA', val: 'BATER', cor: A, borda: A, at: na(1, 'bater') },
      { n: BOLSA, lab: 'FORÇA', val: 'CARREGAR', cor: A, borda: A, at: na(1, 'carregar') },
      { n: MACHADO, lab: 'MACHADOS', val: 'MACHADO', cor: B, at: na(1, 'Machados') }] }]));
    // T2 (B): três passos, cada um na sua palavra
    tira(2, b(2, { n: TACO, titulo: 'XP', cor: A, at: na(2, 'fazendo') }, [{ cel: [
      { n: TACO, lab: 'VOCÊ', val: 'FAZ', cor: B, at: na(2, 'fazendo') }, { s: '→', cor: A, at: na(2, 'barra') - 2 },
      { n: TACO, lab: 'BARRA', val: 'CHEIA', cor: A, at: na(2, 'barra') }, { s: '→', cor: V, at: na(2, 'nível') - 2 },
      { n: TACO, lab: 'NÍVEL', val: '+1', cor: V, borda: V, at: na(2, 'nível') }] }]));
    // T3 (B): a barra zera e o contador sobe até o 75
    tira(3, b(3, { n: MACHADO, titulo: 'MACHADOS', at: na(3, 'recomeça') }, [
      { frase: 'BARRA VOLTA AO COMEÇO', cor: A, at: na(3, 'recomeça') },
      { conta: [{ n: MACHADO, lab: 'NÍVEL 1', de: 0, ate: 75, un: 'XP', cor: A, at: na(3, 'setenta') }] }]));
    // T4 (B): a mesma linha das duas tabelas; o 1.500 conta a partir do 75 da T3
    tira(4, b(4, { n: TACO, titulo: 'XP DO NÍVEL 1', cor: R, at: na(4, 'Força') }, [{ cel: [
      { n: MACHADO, lab: 'MACHADOS', val: '75', cor: B, at: na(4, 'Força'), derivado: 'dito na T3 (hab-xp-nivel)' }, { s: 'vs', at: na(4, 'mil') - 2 },
      { n: TACO, lab: 'FORÇA E APTIDÃO', val: '1.500', de: 75, ate: 1500, fmt: v => Math.round(v).toLocaleString('pt-BR'), cor: R, borda: R, at: na(4, 'mil') }], max: 340 }, { frase: 'FÔLEGO É A APTIDÃO FÍSICA', cor: A, at: na(4, 'fôlego') }]));
    // T5 (C): apoio curto
    tira(5, b(5, { n: TACO, titulo: 'FORÇA E APTIDÃO FÍSICA', cor: V, at: na(5, 'criar') }, [{ frase: 'SEM MEXER NA CRIAÇÃO', cor: A, at: na(5, 'criar') }, { conta: [{ n: TACO, lab: 'COMEÇA NO NÍVEL', de: 0, ate: 5, cor: V, at: na(5, 'cinco') }] }]));
    // T6 VIRADA (A): a barra de níveis cheia até o meio × a de XP com um pedaço pequeno (37.500 de 487.500)
    tira(6, b(6, { n: TACO, titulo: 'NÍVEL 5 DE 10', cor: R, at: na(6, 'metade') }, [
      { barra: [[5, V, 'METADE'], [5, 'transparent', '']], rot: 'NÍVEIS', at: na(6, 'metade') },
      { barra: [[37500, R, ''], [450000, 'transparent', '']], rot: 'XP', at: na(6, 'décimo') },
      { frase: 'NEM UM DÉCIMO DA XP', cor: R, at: na(6, 'décimo') }]));
    // T7 (B): o número do gancho volta explicado
    tira(7, b(7, { n: TACO, titulo: 'FORÇA', cor: A, at: na(7, 'seis') }, [{ conta: [{ n: TACO, lab: 'NÍVEL 6', de: 0, ate: 30000, un: 'XP', cor: A, at: na(7, 'trinta') }] }]));
    // T8 (B): o ganho na palavra
    tira(8, b(8, { n: TACO, titulo: 'ACERTAR UM ZUMBI', cor: V, at: na(8, 'Força') - 4 }, [{ cel: [{ n: TACO, lab: 'XP DE FORÇA', val: '+1', cor: V, borda: V, at: na(8, 'Força') }], max: 340 }]));
    // T9 (B): condição → resultado
    tira(9, b(9, { n: BOLSA, titulo: 'ANDAR CARREGADO', cor: V, at: na(9, 'metade') }, [{ cel: [
      { n: BOLSA, lab: 'PESO', val: 'MAIS DA METADE', cor: A, at: na(9, 'metade') }, { s: '→', cor: V, at: na(9, 'Força') - 2 },
      { n: TACO, lab: 'FORÇA', val: 'ÀS VEZES', cor: V, borda: V, at: na(9, 'Força') }], max: 340 }]));
    // T10 (B): a lista para salvar
    b(10, { n: TACO, titulo: 'FORÇA', cor: A, at: na(10, 'lute') }, [{ lista: [{ n: TACO, txt: 'LUTE', at: na(10, 'lute') }, { n: BOLSA, txt: 'CARREGUE PESO', at: na(10, 'peso') }] }, { frase: 'MANDA PRA QUEM TREINA MACHADO', cor: A, at: na(10, 'Manda') }]);
  },
};
