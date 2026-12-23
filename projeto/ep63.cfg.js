// EP 63 — A revista vale um nível (B42.22). Roteiro: roteiros/ep63-revistas-receitas.md.
// Fatos (info-validada/receitas.md): rec-travada, rec-aprende-fim, rec-mag-ferraria, rec-pregos, rec-nivel-continua, rec-revista-mao.
// Modais só pelo kit H.modal (Q.bloco / Q.receita): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>FERRARIA</b>';
const TXT = [
  "Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?",
  "Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu.",
  "Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal.",
  "Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero.",
  "Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero.",
  "A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro.",
  "Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos.",
  "Resumindo: leia a revista até o fim, guarde com você e faça seus pregos.",
  "Qual receita travou para você? Manda pra quem joga revista fora.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  vivo: { cor: 1.2, contraste: 1.06, brilho: 1.3 },   // terra quente, metal escuro e brasa
  // roupa de ferreiro no verão (Bruno 22/12: nada da verde básica): camisa jeans, avental, luva de couro, bota preta e faixa na testa; sangue da luta e fuligem
  visual: { itens: ['Shirt_Denim', 'Apron_Black', 'Trousers_Denim', 'Shoes_WorkBoots', 'Gloves_LeatherGloves', 'Hat_BandanaTied'],
    texturas: { Shirt_Denim: 'zt_clothes_shirt_tshirt_textures_shirt_denimlight', Trousers_Denim: 'zt_clothes_trousers_mesh_trousersmesh_denimblack', Gloves_LeatherGloves: 'leathergloves_brown', Hat_BandanaTied: 'zt_clothes_hat_headbandimp_red' },
    gasto: { sangue: { chest: .5, stomach: .45, larmr: .8, uarmr: .5, handr: .7, larml: .4, ulegr: .5, llegl: .4 }, rasgo: ['llegr', 'ulegl'], rasgoPintura: ['uarml', 'larmr'], sujeira: .75 } },
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 6,
  fps: 60,
  pausas: [0.7, 1.2, 1.0, 1.0, 1.2, 1.2, 1.2, 0.9, 1.3],
  T: [0.0, 7.88, 14.42, 22.24, 28.43, 35.25, 45.45, 56.08, 61.18], END: 66.86,
  PAL: [[0, 0.24, 0.56, 1.26, 1.62, 1.76, 2.68, 3.02, 3.34, 3.54, 4.72, 5.14, 5.72, 5.94, 6.18, 6.96, 7.14], [0.2, 0.44, 0.62, 1.02, 1.16, 2.48, 2.64, 2.92, 3.14, 3.34, 3.52, 4.08, 4.16, 4.32, 4.78, 5.02], [0, 0.46, 0.92, 1.12, 1.18, 1.72, 1.78, 2.08, 2.3, 2.46, 2.86, 2.92, 3.5, 5.11, 5.34, 5.62, 5.66, 6.1, 6.28, 6.54], [0, 0.46, 0.58, 0.74, 1.06, 1.3, 1.52, 1.64, 2.62, 2.78, 3.04, 3.22, 3.66, 3.7, 4.1, 4.36, 4.56, 5.0, 5.16], [0.47, 0.99, 1.59, 1.83, 2.09, 2.23, 2.97, 3.09, 3.37, 3.73, 4.15, 4.47, 4.59, 4.89, 5.13, 5.39, 5.53], [0.11, 0.39, 1.15, 1.35, 1.67, 1.77, 2.11, 3.09, 3.27, 3.41, 3.55, 4.31, 4.49, 4.67, 4.79, 5.57, 5.63, 6.03, 6.45, 6.67, 6.79, 7.05, 7.17, 8.03, 8.31, 8.47, 8.63, 8.75], [0.19, 0.49, 0.67, 0.77, 1.01, 1.13, 1.51, 1.65, 2.41, 2.69, 2.83, 3.31, 3.47, 3.95, 4.07, 5.65, 6.01, 6.27, 6.75, 7.03, 7.13, 7.47, 7.67, 8.33, 8.79, 8.97], [0.2, 1.06, 1.32, 1.42, 1.78, 1.94, 2.06, 2.72, 3.02, 3.12, 3.48, 3.68, 3.9, 4.06], [0.56, 1.12, 1.5, 1.8, 1.94, 2.82, 3.12, 3.2, 3.34, 3.66, 3.94]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'TEM TUDO', b: 'E FAZ ZERO PREGOS', col: 'red', size: 100 },
    { i: 1, a: 'RECEITA TRAVADA', b: 'APARECE, MAS NÃO FAZ', col: 'red', size: 88 },
    { i: 2, a: 'QUEM ENSINA', b: 'É A REVISTA', col: 'yellow', size: 100 },
    { i: 3, a: 'LEIA ATÉ O FIM', b: 'PAROU, PERDEU TUDO', col: 'red', size: 92 },
    { i: 4, a: 'LEU TUDO?', b: 'AINDA FALTA O NÍVEL', col: 'yellow', size: 92 },
    { i: 5, a: 'GUARDE A REVISTA', b: 'ELA VALE UM NÍVEL', col: 'green', size: 88 },
    { i: 6, a: 'NA FORJA', b: 'DEZ PREGOS DE UMA VEZ', col: 'green', size: 88 },
    { i: 7, a: 'RESUMINDO', b: 'PARA FAZER PREGOS', col: 'green', size: 100 },
    { i: 8, a: 'QUAL RECEITA', b: 'TRAVOU PARA VOCÊ?', col: 'yellow', size: 92 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const REV = 'Item_MagazineBlacksmith1', PREGO = 'Item_Nails', SUC = 'Item_IronScrap', CARV = 'Item_Charcoal', MART = 'Item_SmithingHammer', PINCA = 'Item_Tongs';
    // o quadro entra 4 quadros antes do 1º item: nunca aparece vazio
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };

    // T0 gancho (A): o que ele tem acende na palavra; no fim, zero
    tira(0, b(0, { n: PREGO, titulo: 'TEM TUDO, FAZ ZERO', cor: R, at: na(0, 'sucata') }, [{ cel: [
      { n: SUC, lab: 'SUCATA', val: 'TEM', cor: V, at: na(0, 'sucata') }, { n: CARV, lab: 'CARVÃO', val: 'TEM', cor: V, at: na(0, 'carvão') }, { n: MART, lab: 'MARTELO', val: 'TEM', cor: V, at: na(0, 'ferramentas') },
      { s: '→', cor: R, at: na(0, 'zero') - 2 }, { n: PREGO, lab: 'PREGOS', val: '0', cor: R, borda: R, at: na(0, 'zero') }] }]));
    // T1 (B): a receita na lista, com o texto do jogo
    tira(1, b(1, { n: PREGO, titulo: 'FORJAR PREGOS', cor: R, at: na(1, 'travada') }, [
      { frase: 'TRAVADA', cor: R, fs: 56, at: na(1, 'travada') }, { frase: 'APARECE NA LISTA', cor: A, at: na(1, 'lista') }, { frase: '“Você não aprendeu esta receita.”', cor: B, at: na(1, 'não') }]));
    // T2 (B): nome e número na voz; depois o que é Ferraria
    tira(2, b(2, { n: REV, titulo: 'QUEM ENSINA?', cor: A, at: na(2, 'revista') }, [
      { conta: [{ n: REV, lab: 'FERRARIA DO DIA A DIA', de: 0, ate: 17, un: 'RECEITAS', cor: A, at: na(2, 'dezessete') }] }, { frase: 'FERRARIA: FORJAR METAL', cor: V, at: na(2, 'habilidade') }]));
    // T3 (B): a leitura cheia até a metade e a barra que zera
    tira(3, b(3, { n: REV, titulo: 'LER A REVISTA', cor: R, at: na(3, 'fim') }, [
      { barra: [[1, V, 'ATÉ O FIM: APRENDE']], rot: 'LEITURA', alt: 64, at: na(3, 'fim') },
      { barra: [[1, R, 'PAROU'], [1, 'transparent', '']], rot: 'LEITURA', alt: 64, at: na(3, 'meio') },
      { frase: 'RECOMEÇA DO ZERO', cor: R, fs: 50, at: na(3, 'zero') }]));
    // T4 (B): pede × tem
    tira(4, b(4, { n: MART, titulo: 'FERRARIA', cor: R, at: na(4, 'Ferraria') }, [{ cel: [
      { n: PREGO, lab: 'O PREGO PEDE', val: '1', cor: A, borda: A, at: na(4, 'um,') }, { s: 'vs', at: na(4, 'zero') - 2 }, { n: MART, lab: 'VOCÊ TEM', val: '0', cor: R, borda: R, at: na(4, 'zero') }], max: 340 }]));
    // T5 VIRADA (A)
    tira(5, b(5, { n: REV, titulo: 'REVISTA NO INVENTÁRIO', cor: A, at: na(5, 'inventário') }, [
      { frase: 'RECEITA JÁ APRENDIDA', cor: B, at: na(5, 'aprendida') }, { frase: '1 NÍVEL A MENOS', cor: A, fs: 64, at: na(5, 'um nível') }, { frase: 'NO ESCURO NÃO VALE', cor: R, at: na(5, 'escuro') }]));
    // T6 (B): a ficha da receita ao lado; o resultado na palavra
    Q.receita(6, { ing: [[CARV, 2, 'CARVÃO'], [SUC, 1, 'SUCATA']], res: PREGO, nome: 'PREGOS', at: na(6, 'dois'), ate: fr(7, 0) });
    tira(6, b(6, { n: MART, titulo: 'FORJAR PREGOS', cor: V, at: na(6, 'Martelo') }, [{ cel: [
      { n: MART, lab: 'MARTELO', val: 'DE FERREIRO', cor: B, at: na(6, 'Martelo') }, { n: PINCA, lab: 'PINÇA', val: 'DE FERREIRO', cor: B, at: na(6, 'Pinça') }, { n: 'Item_HeaderTool', lab: 'FERRAMENTA DE', val: 'ENCABEÇAMENTO', cor: B, at: na(6, 'Encabeçamento') }] },
      { conta: [{ n: PREGO, lab: 'PREGOS', de: 0, ate: 10, cor: V, at: na(6, 'dez') }] }]));
    // T7 (B): a lista para salvar
    tira(7, b(7, { n: REV, titulo: 'PARA FAZER PREGOS', cor: V, at: na(7, 'fim') }, [{ lista: [
      { n: REV, txt: 'LEIA ATÉ O FIM', at: na(7, 'fim') }, { n: REV, txt: 'GUARDE A REVISTA', at: na(7, 'guarde') }, { n: PREGO, txt: 'FAÇA OS PREGOS', at: na(7, 'pregos') }] }]));
  },
};
