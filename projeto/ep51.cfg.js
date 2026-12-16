// EP 51 — Curativo sujo (B42.22) — v2 (16/12/2026, roteiro v4; Bruno: modais cedo, fichas, reações de frente). Roteiro: roteiros/ep51-curativo-sujo.md.
// Fatos (info-validada): med-dano-ferida, med-curativo-cura, med-curativo-sujo-pior, med-sujo-ou-nada, med-antibiotico, med-esterilizar, med-pano-dura, med-vida-curativo.
// Lugar: casaDentro (quarto à noite, lampião na cabeceira; cozinha para a água quente). Modais só pelo kit H.modal (Q.bloco): entram na palavra, saem por Q.esconde.
// Voz provisória: T e END são estimados por caracteres; o previa.bat refaz com a voz. Ícones: Item_Bandage, Item_BandageDirty, Item_Rag, Item_RagDirty, Item_Antibiotics, Item_Pot, Item_Alcohol, Item_Vodka, Item_Whiskey.
const LAB = 'PROJECT ZOMBOID · <b>CURATIVO</b>';
const TXT = [
  "Curativo sujo infecciona mais. Mas arrancar e ficar sem nada é pior.",
  "Toda ferida aberta tira a sua vida aos poucos. No arranhão e no corte, o curativo para essa perda.",
  "E a ferida fecha muito mais rápido: o arranhão, quinze vezes. O corte, cinquenta.",
  "Só que o curativo suja com o tempo. E sujo, o risco de infecção no arranhão fica quatro vezes maior que com um limpo.",
  "Calma: essa é a infecção da ferida, não a do zumbi. Essa tem tratamento.",
  "Agora o erro: arrancar o sujo e não pôr outro. O arranhão volta a tirar vida e fica aberto quinze vezes mais tempo.",
  "Então, se você não tem outro limpo, deixa o sujo. Ele ainda protege e ainda cura.",
  "E tem um curativo que não deixa infeccionar: o esterilizado. Enquanto ele não suja, o risco é zero.",
  "Você faz em casa: um pano limpo e meio litro de água quente. Álcool isopropílico, vodka ou uísque também servem.",
  "Pano sujo não serve direto. Lave com água primeiro, e só depois esterilize.",
  "E um pano só costuma não bastar: no começo do jogo, ele suja antes de o arranhão fechar. A bandagem dura mais.",
  "No painel de saúde apareceu curativo sujo? Troque por um esterilizado.",
  "Resumindo: deixe panos esterilizados prontos, e só tire o sujo pra trocar.",
  "Manda pra quem arranca o curativo e sai andando."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  pausas: [1.1, 0.75, 0.75, 1.1, 0.75, 0.75, 0.75, 1.1, 0.75, 0.75, 1.1, 0.75, 0.75, 0.6],  // = "pausas" do ep51.ep.json
  // estimativa por caracteres (~14,2 car/s) + pausas; o previa.bat troca pelos tempos da voz
  T: [0.0, 6.76, 14.7, 22.28, 30.8, 38.93, 48.58, 55.55, 64.7, 74.07, 79.67, 89.28, 94.88, 100.69], END: 103.97,
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'SEM NADA', b: 'É PIOR', col: 'red' },
    { i: 1, a: 'FERIDA ABERTA', b: 'TIRA VIDA', col: 'red', size: 100 },
    { i: 2, a: 'ARRANHÃO ×15', b: 'CORTE ×50', col: 'green', size: 100 },
    { i: 3, a: 'CURATIVO SUJO', b: 'RISCO ×4', col: 'yellow', size: 100 },
    { i: 4, a: 'INFECÇÃO DA FERIDA', b: 'TEM TRATAMENTO', col: 'bone', size: 90 },
    { i: 5, a: 'SEM NADA', b: '15× MAIS ABERTA', col: 'red', size: 100 },
    { i: 6, a: 'SEM OUTRO LIMPO?', b: 'DEIXA O SUJO', col: 'yellow', size: 100 },
    { i: 7, a: 'ESTERILIZADO', b: 'RISCO 0', col: 'green' },
    { i: 8, a: 'PANO + ÁGUA', b: 'QUENTE 0,5 L', col: 'bone', size: 100 },
    { i: 9, a: 'LAVE ANTES', b: 'DEPOIS ESTERILIZE', col: 'bone', size: 100 },
    { i: 10, a: 'UM PANO', b: 'NÃO BASTA', col: 'yellow', size: 100 },
    { i: 11, a: 'CURATIVO SUJO?', b: 'TROQUE', col: 'yellow', size: 100 },
    { i: 12, a: 'SÓ TIRE', b: 'PARA TROCAR', col: 'green', size: 100 },
    { i: 13, a: 'MANDA PRA QUEM', b: 'ARRANCA CURATIVO', col: 'bone', size: 92 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, R, A, B, img, bloco, esconde } = Q;
    const E = window.EP, voz = i => { const d = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]; return Math.max(.5, 1 - (E.pausas[i] || 0) / d); };
    const na = (i, frag) => { const t = TXT[i]; const p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"'); return fr(i, .02 + p / t.length * .14); };   // v2 (Bruno 16/12): tudo entra no primeiro terço do take, na ordem da fala, para dar tempo de ler
    // fichas ao lado do personagem (ícone do jogo + 2 linhas): informação a mais, entra no começo e sai com a fala seguinte
    const chip = (i, s, n, l1, l2, cor = B) => { const id = Q.caixa(i, `${/^(Mood|Status)_/.test(n) ? `<div style="width:74px;margin:0 auto;padding:6px 0;background:url(./assets/moodles/_Moodles_BGsolid.png) center/contain no-repeat">${img(n, 62)}</div>` : img(n, 62)}<div style="margin-top:6px">${l1}</div><div style="margin-top:6px;font:900 30px/1 Inter,sans-serif;color:${cor}">${l2}</div>`,
      fr(i, .08 + s * .14), `left:28px;top:${600 + s * 205}px;width:250px;padding:10px 6px 12px;border-color:${cor}`); esconde(id, i + 1 < E.T.length ? fr(i + 1, 0) : Math.round(E.END * 30) - 2); };
    const BAND = 'Item_Bandage', SUJA = 'Item_BandageDirty', PANO = 'Item_Rag', PANOS = 'Item_RagDirty', ANTI = 'Item_Antibiotics',
      PANELA = 'Item_Pot', ALC = 'Item_Alcohol', VODKA = 'Item_Vodka', UISQUE = 'Item_Whiskey';
    const XIS = '<svg width="58" height="58" viewBox="0 0 46 46"><path d="M11 11L35 35M35 11L11 35" fill="none" stroke="#e0263f" stroke-width="8" stroke-linecap="round"/></svg>';
    const OK = '<svg width="58" height="58" viewBox="0 0 46 46"><path d="M9 24L19 34L38 11" fill="none" stroke="#8fe04a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    // 0 gancho (B): CURATIVO SUJO (âmbar) · SEM NADA ✕ (vermelho)
    const b0 = bloco(0, { n: SUJA, titulo: 'CURATIVO SUJO × SEM NADA', at: na(0, 'Curativo') }, [{ cel: [
      { n: SUJA, lab: 'CURATIVO SUJO', val: 'INFECCIONA +', cor: A, borda: A, at: na(0, 'sujo') }, { s: '×', at: na(0, 'Mas') - 2 },
      { icone: XIS, lab: 'SEM NADA', val: 'PIOR', cor: R, borda: R, at: na(0, 'sem nada') }] }]);
    esconde(b0, fr(1, 0));
    // 1 (B): sem curativo perde vida → com curativo parou
    const b1 = bloco(1, { n: BAND, titulo: 'FERIDA ABERTA', at: na(1, 'Toda') }, [{ cel: [
      { icone: XIS, lab: 'SEM CURATIVO', val: 'PERDE VIDA', cor: R, at: na(1, 'tira') }, { s: '→', at: na(1, 'o curativo') - 2 },
      { n: BAND, lab: 'COM CURATIVO', val: 'PAROU', cor: V, borda: V, at: na(1, 'para essa') }] }]);
    esconde(b1, fr(2, 0));
    // 2 (B): arranhão ×15 · corte ×50, contando
    const b2 = bloco(2, { n: BAND, titulo: 'FECHA MAIS RÁPIDO', at: na(2, 'fecha') }, [{ cel: [
      { n: BAND, lab: 'ARRANHÃO', val: '×<b id="n51a">1</b>', cor: V, borda: V, at: na(2, 'quinze') },
      { n: BAND, lab: 'CORTE', val: '×<b id="n51b">1</b>', cor: V, borda: V, at: na(2, 'cinquenta') }] }]);
    Q.conta('#n51a', na(2, 'quinze'), 1, 15, null, 10); Q.conta('#n51b', na(2, 'cinquenta'), 1, 50, null, 14);
    esconde(b2, fr(3, 0));
    // 3 (B): limpo ×1 → sujo ×4 (vermelho)
    const b3 = bloco(3, { n: SUJA, titulo: 'RISCO NO ARRANHÃO', at: na(3, 'suja') }, [{ cel: [
      { n: BAND, lab: 'LIMPO', val: '×1', cor: V, borda: V, at: na(3, 'limpo') }, { s: '→', at: na(3, 'quatro') - 2 },
      { n: SUJA, lab: 'SUJO', val: '×4', cor: R, borda: R, at: na(3, 'quatro') }] }]);
    esconde(b3, fr(4, 0));
    // 4 (B): da ferida · tem tratamento ✓ / do zumbi · sem cura ✕
    const b4 = bloco(4, { n: ANTI, titulo: 'DUAS INFECÇÕES', at: na(4, 'Calma') }, [{ cel: [
      { n: ANTI, lab: 'DA FERIDA', val: 'TEM TRATAMENTO', cor: V, borda: V, at: na(4, 'essa é') }, { s: '×', at: na(4, 'não a do') - 2 },
      { icone: XIS, lab: 'DO ZUMBI', val: 'SEM CURA', cor: R, borda: R, at: na(4, 'zumbi') }] }]);
    esconde(b4, fr(5, 0));
    // 5 (A): barra COM CURATIVO (1) × SEM NADA (15, vermelho), mesma escala
    const b5 = bloco(5, { n: BAND, titulo: 'TEMPO COM A FERIDA ABERTA', tag: '15× MAIS', cor: R, at: na(5, 'Agora') }, [
      { barra: [[1, V, ''], [14, 'transparent', '']], rot: 'COM CURATIVO · 1', at: na(5, 'arrancar') },
      { barra: [[15, R, '']], rot: 'SEM NADA · <b id="n51c" style="color:' + R + '">1</b>', at: na(5, 'quinze') }]);
    Q.conta('#n51c', na(5, 'quinze'), 1, 15, null, 14);
    esconde(b5, fr(6, 0));
    // 6: frase âmbar
    const b6 = bloco(6, { n: SUJA, titulo: 'SEM OUTRO LIMPO', at: na(6, 'Então') }, [{ frase: 'DEIXA O SUJO', cor: A, at: na(6, 'deixa') }]);
    esconde(b6, fr(7, 0));
    // 7 (A): limpo ×1 → esterilizado 0 (verde), contador até 0
    const b7 = bloco(7, { n: PANO, titulo: 'RISCO DE INFECÇÃO', tag: 'RISCO ZERO', cor: V, at: na(7, 'esterilizado') }, [{ cel: [
      { n: BAND, lab: 'LIMPO', val: '×1', cor: A, at: na(7, 'esterilizado') }, { s: '→', at: na(7, 'risco é zero') - 2 },
      { n: PANO, lab: 'ESTERILIZADO', val: '×<b id="n51d">1</b>', cor: V, borda: V, at: na(7, 'zero') }] }]);
    Q.conta('#n51d', na(7, 'zero'), 1, 0, null, 12);
    esconde(b7, fr(8, 0));
    // 8 (B): pano + água quente 0,5 L = pano esterilizado; depois álcool, vodka, uísque
    const b8 = bloco(8, { n: PANELA, titulo: 'ESTERILIZAR EM CASA', at: na(8, 'Você faz') }, [{ cel: [
      { n: PANO, lab: 'PANO', val: 'LIMPO', at: na(8, 'pano') }, { s: '+', at: na(8, 'meio') - 2 },
      { n: PANELA, lab: 'ÁGUA QUENTE', val: '0,5 L', cor: A, at: na(8, 'meio') }] }, { cel: [
      { n: ALC, lab: 'ÁLCOOL', val: 'OU', at: na(8, 'Álcool') }, { n: VODKA, lab: 'VODKA', val: 'OU', at: na(8, 'vodka') }, { n: UISQUE, lab: 'UÍSQUE', val: 'TAMBÉM', at: na(8, 'uísque') }] }]);
    esconde(b8, fr(9, 0));
    // 9 (B): sujo → lavar → água quente → pronto
    const b9 = bloco(9, { n: PANOS, titulo: 'PANO SUJO', at: na(9, 'Pano sujo') }, [{ cel: [
      { n: PANOS, lab: 'SUJO', val: 'LAVAR', cor: A, at: na(9, 'Lave') }, { s: '→', at: na(9, 'esterilize') - 2 },
      { n: PANO, lab: 'ÁGUA QUENTE', val: 'PRONTO', cor: V, borda: V, at: na(9, 'esterilize') }] }]);
    esconde(b9, fr(10, 0));
    // 10 (B): barra arranhão × pano × bandagem, mesma escala, sem número
    const b10 = bloco(10, { n: PANO, titulo: 'QUANTO DURA', at: na(10, 'um pano') }, [
      { barra: [[10, A, '']], rot: 'ARRANHÃO FECHAR', at: na(10, 'arranhão') },
      { barra: [[6, R, '']], rot: 'PANO SUJA', at: na(10, 'suja antes') },
      { barra: [[12, V, '']], rot: 'BANDAGEM DURA MAIS', at: na(10, 'A bandagem') }]);
    esconde(b10, fr(11, 0));
    // 11 (B): texto do jogo "Curativo Sujo" → Bandagem (Esterilizada)
    const b11 = bloco(11, { n: SUJA, titulo: 'PAINEL DE SAÚDE', at: na(11, 'painel') }, [{ cel: [
      { n: SUJA, lab: 'CURATIVO SUJO', val: 'APARECEU', cor: A, borda: A, at: na(11, 'apareceu') }, { s: '→', at: na(11, 'Troque') - 2 },
      { n: BAND, lab: 'BANDAGEM', val: 'ESTERILIZADA', cor: V, borda: V, at: na(11, 'esterilizado') }] }]);
    esconde(b11, fr(12, 0));
    // 12: regra prática
    const b12 = bloco(12, { n: PANO, titulo: 'REGRA PRÁTICA', cor: V, at: na(12, 'Resumindo') }, [{ frase: 'SÓ TIRE PARA TROCAR ✓', cor: V, at: na(12, 'só tire') }]);
    esconde(b12, fr(13, 0));
    // 13: chamada, sem modal
    // ---------- fichas (só o que está em info-validada) ----------
    chip(0, 0, 'Mood_Pained', 'ARRANCOU?', 'É PIOR', R); chip(0, 1, PANELA, 'ÁGUA QUENTE', 'RESOLVE', V);
    chip(1, 0, 'Status_InjuredMinor', 'MORDIDA', 'DANO 0', V); chip(1, 1, 'Item_Splint', 'FRATURA', 'SÓ TALA', A);
    chip(2, 0, 'Status_InjuredMajor', 'MORDIDA', '×20', V); chip(2, 1, 'Status_Bleeding', 'SANGRAMENTO', '×10', V);
    chip(3, 0, 'Status_InjuredMinor', 'SEM NADA', 'RISCO ×2', A); chip(3, 1, 'Status_InjuredMajor', 'CORTE SUJO', 'RISCO ×3', R);
    chip(4, 0, 'Item_AlcoholWipes', 'LENÇOS', 'AJUDAM', V); chip(4, 1, 'Mood_Zombified', 'ZUMBI', 'SEM CURA', R);
    chip(5, 0, 'Mood_Pained', 'VIDA', 'CAINDO', R); chip(5, 1, SUJA, 'COM O SUJO', 'NÃO CAI', V);
    chip(6, 0, SUJA, 'CURA IGUAL', '✓', V); chip(6, 1, 'Status_InjuredMinor', 'INFECÇÃO', 'SOBE', A);
    chip(7, 0, PANO, 'PANO', 'LIMPO', B); chip(7, 1, BAND, 'BANDAGEM', 'LIMPA', B);
    chip(8, 0, PANELA, 'NA ÁGUA', '0,5 L', A); chip(8, 1, ALC, 'NO ÁLCOOL', '0,1 L', A);
    chip(9, 0, 'Item_WaterBottle', 'PARA LAVAR', '0,5 L', A); chip(9, 1, PANOS, 'SUJO', 'DIRETO NÃO', R);
    chip(10, 0, 'Item_Bandaid', 'BAND-AID', 'DURA MENOS', A); chip(10, 1, 'trait_firstaid', '1º SOCORROS', 'DURA MAIS', V);
    chip(11, 0, 'Status_Bleeding', 'FERIDA FUNDA', 'SUJA 17×', R); chip(11, 1, BAND, 'PRIMEIRO', 'ESTERILIZE', V);
    chip(12, 0, PANO, 'PANOS', 'PRONTOS', V); chip(12, 1, PANELA, 'ÁGUA', 'QUENTE', A);
    chip(13, 0, SUJA, 'ARRANCAR?', 'NÃO', R); chip(13, 1, PANELA, 'ÁGUA QUENTE', 'RISCO 0', V);
  },
};
