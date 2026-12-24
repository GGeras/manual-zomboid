// EP 63 — A revista vale um nível (B42.22). Roteiro: roteiros/ep63-revistas-receitas.md.
// Fatos (info-validada/receitas.md): rec-travada, rec-aprende-fim, rec-mag-ferraria, rec-pregos, rec-nivel-continua, rec-revista-mao.
// Modais só pelo kit H.modal (Q.bloco / Q.receita): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>FERRARIA</b>';
const TXT = [
  "Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?",
  "Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu.",
  "Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal.",
  "Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero.",
  "Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero. E agora?",
  "A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro, sem luz para ler.",
  "Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos de uma vez.",
  "Resumindo: leia a revista até o fim e guarde com você. Depois, faça seus pregos na forja.",
  "Qual receita travou para você? Manda pra quem joga revista fora.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  vivo: { cor: 1.06, contraste: 1.08, brilho: 1.7 },   // terra quente, metal escuro e brasa
  // roupa de ferreiro no verão (Bruno 22/12: nada da verde básica): camisa jeans, avental, luva de couro, bota preta e faixa na testa; sangue da luta e fuligem
  visual: { itens: ['Shirt_Denim', 'Apron_White', 'Trousers_Denim', 'Shoes_WorkBoots', 'Gloves_LeatherGloves', 'Hat_BandanaTied'],
    texturas: { Shirt_Denim: 'zt_clothes_shirt_tshirt_textures_shirt_denimlight', Trousers_Denim: 'zt_clothes_trousers_mesh_trousersmesh_denimlight', Gloves_LeatherGloves: 'leathergloves_brown', Hat_BandanaTied: 'zt_clothes_hat_headbandimp_red' },
    gasto: { sangue: { chest: .5, stomach: .45, larmr: .8, uarmr: .5, handr: .7, larml: .4, ulegr: .5, llegl: .4 }, rasgo: ['llegr', 'ulegl'], rasgoPintura: ['uarml', 'larmr'], sujeira: .75 } },
  mundo: { janela: 1.6 },   // sol baixo do entardecer entra mais pela janela
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 52,   // 1,7 s depois da fala: ele ainda mata os últimos do portão (T8)
  fps: 60,
  pausas: [1.2, 1.2, 1.0, 1.2, 1.2, 1.2, 1.2, 1.2, 1.3],
  T: [0.0, 8.18, 14.99, 22.74, 29.34, 36.74, 47.29, 58.24, 65.15], END: 70.37,
  PAL: [[0, 0.26, 0.66, 1.64, 2.1, 2.24, 3.0, 3.24, 3.54, 3.72, 4.54, 4.92, 5.48, 5.6, 5.98, 6.82, 7.0], [0.22, 0.58, 0.8, 1.3, 1.46, 2.54, 2.68, 2.96, 3.2, 3.4, 3.56, 4.28, 4.46, 4.6, 5.08, 5.38], [0.13, 0.53, 0.99, 1.23, 1.29, 1.82, 1.95, 2.35, 2.55, 2.69, 3.05, 3.22, 3.71, 4.93, 5.13, 5.59, 5.65, 6.11, 6.25, 6.57], [0, 0.52, 0.64, 0.82, 1.22, 1.44, 1.8, 1.92, 2.56, 2.72, 2.98, 3.14, 3.64, 3.7, 4.1, 4.46, 4.72, 5.16, 5.32], [0.08, 0.56, 1.3, 1.52, 1.78, 1.92, 2.78, 2.88, 3.22, 3.6, 4.0, 4.32, 4.7, 4.8, 4.98, 5.22, 5.34, 6.06, 6.14], [0.22, 0.52, 0.86, 1.44, 1.88, 1.94, 2.24, 3.04, 3.2, 3.34, 3.48, 4.22, 4.44, 4.58, 4.64, 5.28, 5.34, 5.66, 6.12, 6.4, 6.58, 6.84, 6.98, 7.74, 7.94, 8.04, 8.16, 8.26, 8.82, 8.98, 9.18, 9.36], [0.15, 0.63, 0.89, 1.09, 1.37, 1.63, 1.95, 2.11, 2.79, 3.09, 3.23, 3.67, 3.97, 4.49, 4.61, 5.81, 5.95, 6.23, 6.69, 6.97, 7.09, 7.47, 7.69, 8.41, 8.61, 8.89, 9.33, 9.47, 9.57], [0.32, 1.24, 1.54, 1.64, 2.02, 2.24, 2.36, 2.6, 2.86, 3.18, 3.28, 3.94, 4.64, 4.86, 5.06, 5.4, 5.54], [0.25, 0.49, 0.85, 1.19, 1.33, 2.07, 2.4, 2.47, 2.69, 2.91, 3.21]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'TEM TUDO', b: 'E FAZ ZERO PREGOS', col: 'red', size: 100 },
    { i: 1, a: 'RECEITA TRAVADA', b: 'APARECE, MAS NÃO FAZ', col: 'red', size: 88 },
    { i: 2, a: 'QUEM ENSINA', b: 'É A REVISTA', col: 'green', size: 100 },
    { i: 3, a: 'LEIA ATÉ O FIM', b: 'PAROU, PERDEU TUDO', col: 'red', size: 92 },
    { i: 4, a: 'LEU TUDO?', b: 'AINDA FALTA O NÍVEL', col: 'red', size: 92 },
    { i: 5, a: 'GUARDE A REVISTA', b: 'ELA AJUDA NA FORJA', col: 'green', size: 88 },
    { i: 6, a: 'NA FORJA', b: 'AGORA SAI PREGO', col: 'green', size: 88 },
    { i: 7, a: 'LEIA TUDO', b: 'E GUARDE A REVISTA', col: 'green', size: 92 },
    { i: 8, a: 'QUAL RECEITA', b: 'TRAVOU PARA VOCÊ?', col: 'green', size: 92 },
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
    const FORJA = '<div style="width:58px;height:56px;background:url(./assets/tiles/crafted_01_62.png) -4px -84px/72px 144px no-repeat"></div>';   // Forja Primitiva acesa: sprite do jogo
    // o quadro entra 4 quadros antes do 1º item: nunca aparece vazio
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } h.cresce = true; return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };

    // T0 gancho (A): o que ele tem acende na palavra; no fim, zero
    tira(0, b(0, { titulo: 'O QUE VOCÊ TEM', cor: R, at: na(0, 'sucata') }, [{ cel: [
      { n: SUC, lab: 'SUCATA', val: 'TEM', cor: V, at: na(0, 'sucata') }, { n: CARV, lab: 'CARVÃO', val: 'TEM', cor: V, at: na(0, 'carvão') }, { n: MART, lab: '<span style="letter-spacing:-1.5px">MARTELO</span>', val: 'TEM', cor: V, at: na(0, 'ferramentas') }, { icone: FORJA, lab: 'FORJA', val: 'ACESA', cor: V, at: na(0, 'forja') },
      { s: '→', cor: R, at: na(0, 'zero') - 8 }, { n: PREGO, lab: 'PREGOS', val: '0', cor: R, borda: R, at: na(0, 'zero') - 6 }] }]));
    // T1 (B): a receita na lista, com o texto do jogo
    tira(1, b(1, { n: PREGO, titulo: 'RECEITA DE PREGOS', cor: R, at: na(1, 'travada') }, [
      { frase: 'TRAVADA', cor: R, fs: 56, at: na(1, 'travada') }, { frase: '“Você não aprendeu esta receita.”', cor: B, at: na(1, 'mas') }]));
    // T2 (B): nome e número na voz; depois o que é Ferraria
    tira(2, b(2, { n: REV, titulo: 'FERRARIA DO DIA A DIA', cor: A, at: na(2, 'revista') }, [
      { conta: [{ n: REV, lab: 'ENSINA', de: 17, ate: 17, un: 'RECEITAS', cor: A, at: na(2, 'dezessete') }] }, { frase: 'FERRARIA: FORJAR METAL', cor: B, at: na(2, 'habilidade') }]));
    // T3 (B): a leitura cheia até a metade e a barra que zera
    tira(3, b(3, { n: REV, titulo: 'LER A REVISTA', cor: R, at: na(3, 'fim') }, [
      { barra: [[1, V, 'ATÉ O FIM: APRENDE']], rot: 'LEITURA', alt: 64, at: na(3, 'fim') },
      { barra: [[1, 'transparent', `<span style="color:${R}">NÃO APRENDE</span>`]], rot: 'PAROU NO MEIO', alt: 64, at: na(3, 'não aprende') }]));
    // T4 (B): pede × tem
    tira(4, b(4, { n: MART, titulo: 'NÍVEL DE FERRARIA', cor: R, at: na(4, 'Ferraria') }, [{ conta: [
      { lab: 'O PREGO PEDE', de: 1, ate: 1, cor: A, at: na(4, 'um,') }, { lab: 'VOCÊ TEM', de: 0, ate: 0, cor: R, at: na(4, 'zero') }] }]));
    // T5 VIRADA (A)
    tira(5, b(5, { n: REV, titulo: 'O QUE O PREGO PEDE', cor: A, at: na(5, 'inventário') }, [
      { muda: [{ n: PREGO, lab: 'PEDE FERRARIA', val: '1', faixa: 'SEM A REVISTA', at: na(5, 'inventário') + 4 }, { n: PREGO, lab: 'PEDE FERRARIA', val: '0', faixa: 'COM A REVISTA', cor: V, derivado: 'Ferraria 1 pedida menos o nível que a revista cobre (rec-revista-mao)', at: na(5, 'um nível') }] }, { frase: 'NO ESCURO NÃO VALE', cor: R, at: na(5, 'escuro') - 2 }]));
    // T6 (B): a ficha da receita ao lado; o resultado na palavra
    Q.receita(6, { ing: [[CARV, 2, 'CARVÃO'], [SUC, 1, 'SUCATA', na(6, 'uma')]], res: PREGO, nome: 'PREGOS', resAt: na(6, 'saem'), at: na(6, 'dois'), ate: fr(7, 0) });
    esconde(b(6, { n: MART, titulo: 'O QUE USAR', cor: V, at: na(6, 'Martelo') }, [{ lista: [
      { n: MART, txt: 'MARTELO DE FERREIRO', at: na(6, 'Martelo') }, { n: PINCA, txt: 'PINÇA DE FERREIRO', at: na(6, 'Pinça') }, { n: 'Item_HeaderTool', txt: 'FERRAMENTA DE ENCABEÇAMENTO', at: na(6, 'Ferramenta') }] }]), na(6, 'saem'));
    tira(6, b(6, { n: PREGO, titulo: 'PREGOS', cor: V, at: na(6, 'dez') }, [{ conta: [{ n: PREGO, lab: 'SAEM', de: 0, ate: 10, fr: 8, un: 'PREGOS', cor: V, at: na(6, 'dez') }] }]));
    // T7 (B): a lista para salvar
    tira(7, b(7, { n: REV, titulo: 'PARA FAZER PREGOS', cor: V, at: na(7, 'fim') }, [{ lista: [
      { n: REV, txt: 'LEIA ATÉ O FIM', at: na(7, 'fim') }, { n: REV, txt: 'GUARDE A REVISTA', at: na(7, 'guarde') }, { n: PREGO, txt: 'FAÇA OS PREGOS', at: na(7, 'Depois') }] }]));
  },
};
