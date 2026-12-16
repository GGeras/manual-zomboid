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
  T: [0.0, 6.51, 14.45, 22.03, 30.55, 38.68, 48.33, 55.3, 64.45, 73.82, 79.42, 89.03, 94.63, 100.44], END: 103.97,
  PAL: [[0.09, 0.83, 1.23, 2.02, 2.18, 2.27, 3.45, 3.61, 3.96, 4.21, 4.83, 5.08], [0.3, 0.62, 1.01, 1.54, 2.12, 2.38, 2.55, 2.98, 3.12, 3.82, 3.91, 4.79, 4.93, 5.04, 5.66, 5.9, 6.45, 6.62, 7.01], [0.55, 0.98, 1.2, 1.73, 2.12, 2.5, 2.77, 3.5, 3.68, 4.4, 4.76, 5.41, 5.66, 6.09], [0.31, 0.68, 0.73, 1.0, 1.66, 1.95, 2.03, 2.23, 2.75, 2.82, 3.14, 3.37, 3.72, 4.0, 4.43, 4.77, 5.34, 5.64, 6.05, 6.35, 6.54, 6.82, 7.02, 7.18], [0.59, 1.42, 2.56, 2.74, 2.94, 3.65, 3.86, 4.73, 4.97, 5.18, 5.34, 6.12, 6.58, 6.89], [0.32, 1.03, 1.19, 1.66, 2.2, 2.42, 2.94, 3.22, 3.29, 3.56, 4.0, 4.34, 5.06, 5.46, 5.63, 6.01, 6.46, 6.66, 7.09, 7.6, 7.98, 8.3, 8.69], [0.3, 0.76, 0.77, 1.28, 1.43, 1.6, 2.06, 2.56, 2.95, 3.23, 3.52, 3.9, 4.44, 5.15, 5.33, 5.93], [0.38, 0.6, 0.78, 0.95, 1.58, 1.79, 1.99, 2.55, 3.7, 3.92, 5.15, 5.81, 6.19, 6.31, 6.88, 7.06, 7.54, 7.74], [0.3, 0.78, 0.94, 1.14, 1.74, 1.86, 2.25, 2.66, 2.83, 3.05, 3.37, 3.49, 3.84, 4.56, 5.02, 6.65, 7.16, 7.59, 7.94, 8.3], [0.31, 0.68, 0.93, 1.14, 1.44, 2.13, 2.3, 2.56, 2.86, 3.44, 3.59, 3.8, 4.17], [0.34, 0.73, 0.97, 1.28, 1.48, 2.11, 2.32, 3.03, 3.29, 3.82, 3.92, 4.39, 4.75, 5.09, 5.42, 5.61, 5.77, 6.61, 7.06, 7.28, 8.0, 8.27], [0.31, 0.56, 0.94, 1.09, 1.47, 2.09, 2.98, 3.31, 3.59, 3.8, 3.9], [0.52, 1.33, 1.73, 2.08, 3.03, 3.27, 3.43, 3.57, 3.98, 4.3, 4.5, 4.7], [0.55, 0.94, 1.12, 1.23, 1.59, 1.76, 2.14, 2.34, 2.5]],   // segundo de cada palavra dentro do take, medido no áudio (aplicar_tempos.py)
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
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // v3 (16/12, Bruno): o quadro e a 1ª célula abrem o take; o resto entra na palavra dita (E.PAL), no máximo 1,8 s antes do corte para dar tempo de ler
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 54)); };
    // fichas ao lado do personagem (ícone do jogo + 2 linhas): informação a mais, entra no começo e sai com a fala seguinte
    const chip = (i, s, n, l1, l2, cor, frag) => { const id = Q.caixa(i, `${/^(Mood|Status)_/.test(n) ? `<div style="width:74px;margin:0 auto;padding:6px 0;background:url(./assets/moodles/_Moodles_BGsolid.png) center/contain no-repeat">${img(n, 62)}</div>` : img(n, 62)}<div style="margin-top:6px">${l1}</div><div style="margin-top:6px;font:900 30px/1 Inter,sans-serif;color:${cor}">${l2}</div>`,
      frag ? na(i, frag) : ini(i) + 6, `left:28px;top:${600 + s * 205}px;width:250px;padding:10px 6px 12px;border-color:${cor}`); esconde(id, i + 1 < E.T.length ? fr(i + 1, 0) : Math.round(E.END * 30) - 2); };
    const BAND = 'Item_Bandage', SUJA = 'Item_BandageDirty', PANO = 'Item_Rag', PANOS = 'Item_RagDirty', ANTI = 'Item_Antibiotics',
      PANELA = 'Item_Pot', ALC = 'Item_Alcohol', VODKA = 'Item_Vodka', UISQUE = 'Item_Whiskey';
    const XIS = '<svg width="58" height="58" viewBox="0 0 46 46"><path d="M11 11L35 35M35 11L11 35" fill="none" stroke="#e0263f" stroke-width="8" stroke-linecap="round"/></svg>';
    const OK = '<svg width="58" height="58" viewBox="0 0 46 46"><path d="M9 24L19 34L38 11" fill="none" stroke="#8fe04a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    // 0 gancho (B): CURATIVO SUJO (âmbar) · SEM NADA ✕ (vermelho)
    const b0 = bloco(0, { n: SUJA, titulo: 'CURATIVO SUJO × SEM NADA', at: ini(0) }, [{ cel: [
      { n: SUJA, lab: 'CURATIVO SUJO', val: 'INFECCIONA +', cor: A, borda: A, at: ini(0) + 4 }, { s: '×', at: na(0, 'Mas') - 2 },
      { icone: XIS, lab: 'SEM NADA', val: 'PIOR', cor: R, borda: R, at: na(0, 'sem nada') }] }]);
    esconde(b0, fr(1, 0));
    // 1 (B): sem curativo perde vida → com curativo parou
    const b1 = bloco(1, { n: BAND, titulo: 'FERIDA ABERTA', at: ini(1) }, [{ cel: [
      { icone: XIS, lab: 'SEM CURATIVO', val: 'PERDE VIDA', cor: R, at: ini(1) + 4 }, { s: '→', at: na(1, 'o curativo') - 2 },
      { n: BAND, lab: 'COM CURATIVO', val: 'PAROU', cor: V, borda: V, at: na(1, 'para essa') }] }]);
    esconde(b1, fr(2, 0));
    // 2 (B): arranhão ×15 · corte ×50, contando
    const b2 = bloco(2, { n: BAND, titulo: 'FECHA MAIS RÁPIDO', at: ini(2) }, [{ cel: [
      { n: BAND, lab: 'ARRANHÃO', val: '×<b id="n51a">1</b>', cor: V, borda: V, at: ini(2) + 4 },
      { n: BAND, lab: 'CORTE', val: '×<b id="n51b">1</b>', cor: V, borda: V, at: na(2, 'cinquenta') }] }]);
    Q.conta('#n51a', na(2, 'quinze'), 1, 15, null, 10); Q.conta('#n51b', na(2, 'cinquenta'), 1, 50, null, 14);
    esconde(b2, fr(3, 0));
    // 3 (B): limpo ×1 → sujo ×4 (vermelho)
    const b3 = bloco(3, { n: SUJA, titulo: 'RISCO NO ARRANHÃO', at: ini(3) }, [{ cel: [
      { n: BAND, lab: 'LIMPO', val: '×1', cor: V, borda: V, at: ini(3) + 4 }, { s: '→', at: na(3, 'quatro') - 2 },
      { n: SUJA, lab: 'SUJO', val: '×4', cor: R, borda: R, at: na(3, 'quatro') }] }]);
    esconde(b3, fr(4, 0));
    // 4 (B): da ferida · tem tratamento ✓ / do zumbi · sem cura ✕
    const b4 = bloco(4, { n: ANTI, titulo: 'DUAS INFECÇÕES', at: ini(4) }, [{ cel: [
      { n: ANTI, lab: 'DA FERIDA', val: 'TEM TRATAMENTO', cor: V, borda: V, at: ini(4) + 4 }, { s: '×', at: na(4, 'não a do') - 2 },
      { icone: XIS, lab: 'DO ZUMBI', val: 'SEM CURA', cor: R, borda: R, at: na(4, 'zumbi') }] }]);
    esconde(b4, fr(5, 0));
    // 5 (A): barra COM CURATIVO (1) × SEM NADA (15, vermelho), mesma escala
    const b5 = bloco(5, { n: BAND, titulo: 'TEMPO COM A FERIDA ABERTA', tag: '15× MAIS', cor: R, at: ini(5) }, [
      { barra: [[1, V, ''], [14, 'transparent', '']], rot: 'COM ELE · 1', at: ini(5) + 4 },
      { barra: [[15, R, '']], rot: 'SEM NADA · <b id="n51c" style="color:' + R + '">1</b>', at: na(5, 'quinze') }]);
    Q.conta('#n51c', na(5, 'quinze'), 1, 15, null, 14);
    esconde(b5, fr(6, 0));
    // 6: frase âmbar
    const b6 = bloco(6, { n: SUJA, titulo: 'SEM OUTRO LIMPO', at: na(6, 'deixa') - 4 }, [{ frase: 'DEIXA O SUJO', cor: A, at: na(6, 'deixa') }]);
    esconde(b6, fr(7, 0));
    // 7 (A): limpo ×1 → esterilizado 0 (verde), contador até 0
    const b7 = bloco(7, { n: PANO, titulo: 'RISCO DE INFECÇÃO', tag: 'RISCO ZERO', cor: V, at: ini(7) }, [{ cel: [
      { n: BAND, lab: 'LIMPO', val: '×1', cor: A, at: ini(7) + 4 }, { s: '→', at: na(7, 'risco é zero') - 2 },
      { n: PANO, lab: 'ESTERILIZADO', val: '×<b id="n51d">1</b>', cor: V, borda: V, at: na(7, 'zero') }] }]);
    Q.conta('#n51d', na(7, 'zero'), 1, 0, null, 12);
    esconde(b7, fr(8, 0));
    // 8 (B): pano + água quente 0,5 L = pano esterilizado; depois álcool, vodka, uísque
    const b8 = bloco(8, { n: PANELA, titulo: 'ESTERILIZAR EM CASA', at: ini(8) }, [{ cel: [
      { n: PANO, lab: 'PANO', val: 'LIMPO', at: ini(8) + 4 }, { s: '+', at: na(8, 'meio') - 2 },
      { n: PANELA, lab: 'ÁGUA QUENTE', val: '0,5 L', cor: A, at: na(8, 'meio') }] }, { cel: [
      { n: ALC, lab: 'ÁLCOOL', val: 'OU', at: na(8, 'Álcool') }, { n: VODKA, lab: 'VODKA', val: 'OU', at: na(8, 'vodka') }, { n: UISQUE, lab: 'UÍSQUE', val: 'TAMBÉM', at: na(8, 'uísque') }] }]);
    esconde(b8, fr(9, 0));
    // 9 (B): sujo → lavar → água quente → pronto
    const b9 = bloco(9, { n: PANOS, titulo: 'PANO SUJO', at: ini(9) }, [{ cel: [
      { n: PANOS, lab: 'SUJO', val: 'LAVAR', cor: A, at: ini(9) + 4 }, { s: '→', at: na(9, 'esterilize') - 2 },
      { n: PANO, lab: 'ÁGUA QUENTE', val: 'PRONTO', cor: V, borda: V, at: na(9, 'esterilize') }] }]);
    esconde(b9, fr(10, 0));
    // 10 (B): barra arranhão × pano × bandagem, mesma escala, sem número
    const b10 = bloco(10, { n: PANO, titulo: 'QUANTO DURA', at: ini(10) }, [
      { barra: [[10, A, '']], rot: 'ARRANHÃO FECHAR', at: ini(10) + 4 },
      { barra: [[6, R, '']], rot: 'PANO SUJA', at: na(10, 'suja antes') },
      { barra: [[12, V, '']], rot: 'BANDAGEM DURA MAIS', at: na(10, 'A bandagem') }]);
    esconde(b10, fr(11, 0));
    // 11 (B): texto do jogo "Curativo Sujo" → Bandagem (Esterilizada)
    const b11 = bloco(11, { n: SUJA, titulo: 'PAINEL DE SAÚDE', at: ini(11) }, [{ cel: [
      { n: SUJA, lab: 'CURATIVO SUJO', val: 'APARECEU', cor: A, borda: A, at: ini(11) + 4 }, { s: '→', at: na(11, 'Troque') - 2 },
      { n: BAND, lab: 'BANDAGEM', val: 'ESTERILIZADA', cor: V, borda: V, at: na(11, 'esterilizado') }] }]);
    esconde(b11, fr(12, 0));
    // 12: regra prática
    const b12 = bloco(12, { n: PANO, titulo: 'REGRA PRÁTICA', cor: V, at: na(12, 'só tire') - 4 }, [{ frase: 'SÓ TIRE PARA TROCAR ✓', cor: V, at: na(12, 'só tire') }]);
    esconde(b12, fr(13, 0));
    // 13: chamada, sem modal
    // ---------- fichas (só o que está em info-validada) ----------
    chip(0, 0, 'Mood_Pained', 'ARRANCOU?', 'É PIOR', R, 'arrancar'); chip(0, 1, PANELA, 'ÁGUA QUENTE', 'RESOLVE', V, 'pior');
    chip(1, 0, 'Status_InjuredMinor', 'MORDIDA', 'DANO 0', V, 'Toda'); chip(1, 1, 'Item_Splint', 'FRATURA', 'SÓ TALA', A, 'No arranhão');
    chip(2, 0, 'Status_InjuredMajor', 'MORDIDA', '×20', V, 'o arranhão'); chip(2, 1, 'Status_Bleeding', 'SANGRAMENTO', '×10', V, 'O corte');
    chip(3, 0, 'Status_InjuredMinor', 'SEM NADA', 'RISCO ×2', A, 'risco'); chip(3, 1, 'Status_InjuredMajor', 'CORTE SUJO', 'RISCO ×3', R, 'quatro');
    chip(4, 0, 'Item_AlcoholWipes', 'LENÇOS', 'AJUDAM', V, 'tratamento'); chip(4, 1, 'Mood_Zombified', 'ZUMBI', 'SEM CURA', R, 'zumbi');
    chip(5, 0, 'Mood_Pained', 'VIDA', 'CAINDO', R, 'tirar'); chip(5, 1, SUJA, 'COM O SUJO', 'NÃO CAI', V, 'fica aberto');
    chip(6, 0, SUJA, 'CURA IGUAL', '✓', V, 'ainda cura'); chip(6, 1, 'Status_InjuredMinor', 'INFECÇÃO', 'SOBE', A, 'deixa');
    chip(7, 0, PANO, 'PANO', 'LIMPO', B, 'esterilizado'); chip(7, 1, BAND, 'BANDAGEM', 'LIMPA', B, 'Enquanto');
    chip(8, 0, PANELA, 'NA ÁGUA', '0,5 L', A, 'meio'); chip(8, 1, ALC, 'NO ÁLCOOL', '0,1 L', A, 'Álcool');
    chip(9, 0, 'Item_WaterBottle', 'PARA LAVAR', '0,5 L', A, 'Lave'); chip(9, 1, PANOS, 'SUJO', 'DIRETO NÃO', R, 'não serve');
    chip(10, 0, 'Item_Bandaid', 'BAND-AID', 'DURA MENOS', A, 'um pano'); chip(10, 1, 'trait_firstaid', '1º SOCORROS', 'DURA MAIS', V, 'A bandagem');
    chip(11, 0, 'Status_Bleeding', 'FERIDA FUNDA', 'SUJA 17×', R, 'painel'); chip(11, 1, BAND, 'PRIMEIRO', 'ESTERILIZE', V, 'esterilizado');
    chip(12, 0, PANO, 'PANOS', 'PRONTOS', V, 'panos'); chip(12, 1, PANELA, 'ÁGUA', 'QUENTE', A, 'só tire');
    chip(13, 0, SUJA, 'ARRANCAR?', 'NÃO', R, 'arranca'); chip(13, 1, PANELA, 'ÁGUA QUENTE', 'RISCO 0', V, 'sai');
  },
};
