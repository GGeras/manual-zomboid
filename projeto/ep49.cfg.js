// EP 49 — Pesca na chuva (B42.22) — v2 (15/12/2026, roteiro v5). Roteiro: roteiros/ep49-pesca-chuva.md.
// v5 (Bruno 15/12: "mesmas regras do 48: escala, modal, luz, roteiro; pesca é o que o público mais valoriza"): o código do jogo mostrou que a chuva
// também sobe a CHANCE de morder (Bobber.lua attractFish), então "na chuva num dia bom não adianta" caiu; entram anzol, horário, neblina/vento,
// janela de pesca e distância da boia. Fatos (info-validada/pesca.md): pesca-chance, pesca-espera, pesca-temperatura, pesca-hora-clima,
// pesca-janela, pesca-perto, pesca-margem, pesca-anzol. Lugar: o lago novo do Sandbox (assets/sandbox/lago.cena.json, Jose 15/12), píer.
// Modais só pelo kit H.modal, todas no Q.bloco (v4: cabeçalho ícone + título, corpo em células/barras/frase): entram na palavra (fr) e saem por
// Q.esconde (fade de 6 quadros) quando a fala seguinte começa; um bloco por vez. Ritmo (v4): pausas por fala no ep49.ep.json ("pausas").
// Ícones do jogo: Item_FishingRod, Item_FishHook, Item_Paperclip, Item_Nails, Item_bobber, Item_AlarmClock, Item_Fish_BassLargemouth, Item_Fish_Bluegill;
// moodles do jogo: Status_Wet (chuva).
const LAB = 'PROJECT ZOMBOID · <b>PESCA</b>';
const TXT = [
  "Num dia bom de chuva, com anzol de verdade, toda tentativa vira mordida. Mas um clima apaga esse bônus.",
  "Com a boia na água, o jogo espera um tempo e sorteia a mordida. A chance começa em oitenta por cento.",
  "Anzol de verdade multiplica por um vírgula dois. A chuva, por mais um vírgula dois. Passou de cem: morde sempre.",
  "E a espera tem um mínimo. De quinze a vinte e nove graus, você já está nele.",
  "Mas de zero a catorze graus a espera aumenta, e a chuva traz ela de volta ao mínimo.",
  "Amanhecer e fim de tarde valem o mesmo que a chuva: das quatro às sete, e das dezoito às vinte e uma.",
  "E os dois somam. Entre zero e menos dez graus, só a chuva não encurta a espera. Chuva no amanhecer, sim.",
  "Agora o que apaga tudo: com neblina ou vento forte, a chuva não conta, e a chance de morder cai.",
  "E a janela de pesca só mostra a neblina a partir de Pesca seis. O vento, só com Pesca oito.",
  "Por fim, distância. Boia a menos de três quadrados de você deixa cada nova espera três vezes maior.",
  "E perto da margem, a espera dobra e vem mais peixe pequeno. Pesca longe da beira.",
  "Resumindo: chuva sem neblina nem vento, anzol de verdade e boia longe. Vai pescar.",
  "Manda pra quem guarda a vara quando chove.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  pausas: [1.0, 0.75, 1.15, 0.75, 0.75, 0.75, 1.15, 0.75, 1.15, 0.75, 1.15, 0.9, 0.6],  // = "pausas" do ep49.ep.json (silêncio depois de cada fala): as marcas na palavra contam só a parte falada
  T: [0.0, 9.88, 17.56, 25.8, 31.63, 38.46, 45.15, 54.67, 62.19, 70.33, 77.27, 82.63, 90.55], END: 93.66,
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'CHUVA + ANZOL', b: 'MORDE SEMPRE' },
    { i: 1, a: 'A CHANCE', b: 'COMEÇA EM 80%', col: 'bone', size: 100 },
    { i: 2, a: 'PASSOU DE 100%', b: 'MORDE SEMPRE', col: 'green', size: 100 },
    { i: 3, a: 'A ESPERA', b: 'TEM MÍNIMO', col: 'bone', size: 100 },
    { i: 4, a: 'DE 0 A 14 °C', b: 'CHUVA CONSERTA', col: 'yellow', size: 100 },
    { i: 5, a: 'AMANHECER E', b: 'FIM DE TARDE', col: 'yellow', size: 100 },
    { i: 6, a: 'OS DOIS', b: 'SOMAM', col: 'green', size: 100 },
    { i: 7, a: 'NEBLINA E VENTO', b: 'APAGAM A CHUVA', col: 'red', size: 100 },
    { i: 8, a: 'A JANELA', b: 'NÃO AVISA', col: 'red', size: 100 },
    { i: 9, a: 'BOIA PERTO', b: 'ESPERA ×3', col: 'red', size: 100 },
    { i: 10, a: 'MARGEM', b: 'ESPERA ×2', col: 'red', size: 100 },
    { i: 11, a: 'CHUVA · ANZOL', b: 'BOIA LONGE', col: 'green', size: 100 },
    { i: 12, a: 'MANDA PRA QUEM', b: 'GUARDA A VARA', col: 'bone' },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, R, A, bloco, esconde } = Q;
    const E = window.EP, voz = i => { const d = (i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]; return Math.max(.5, 1 - (E.pausas[i] || 0) / d); };   // parte falada do trecho (sem a pausa)
    const na = (i, frag) => { const t = TXT[i]; const p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"'); return fr(i, p / t.length * voz(i)); };   // quadro em que a voz chega à palavra
    const ROD = 'Item_FishingRod', HOOK = 'Item_FishHook', BASS = 'Item_Fish_BassLargemouth', GILL = 'Item_Fish_Bluegill', BOIA = 'Item_bobber';
    const CLIPE = 'Item_Paperclip', PREGO = 'Item_Nails', RELOGIO = 'Item_AlarmClock', CHUVA = 'Status_Wet', FRIO = 'Status_TemperatureLow';
    const VENTO = 'Status_Windchill', NEBLINA = 'weather/fog_0', PESCA = 'trait_fishing';
    const pc = v => Math.round(v) + '%';
    const XIS = '<svg width="58" height="58" viewBox="0 0 46 46"><path d="M11 11L35 35M35 11L11 35" fill="none" stroke="#e0263f" stroke-width="8" stroke-linecap="round"/></svg>';
    // v4 (Bruno 15/12: "sempre um ícone de referência; títulos e estruturas padronizadas e harmônicas em posição, margem, padding e fontes"):
    // TODA modal é um Q.bloco (ep-core.js): o mesmo quadro de 800 px no topo da faixa, cabeçalho com ícone do jogo + título (+ selo), e o corpo
    // em células (ícone · rótulo · valor), barras de espera (mesma escala 1.000) ou uma frase. Ícones do jogo: itens (vara, anzol, clipe, pregos,
    // boia, despertador, peixes), moodles (Molhado = chuva, Temperatura baixa = frio, Vento frio = vento), habilidade Pesca (trait_fishing) e a
    // textura de neblina do jogo (assets/weather/fog_0, em círculo). O bloco fica até a fala seguinte começar (cobre a pausa entre as falas).
    const ESC = 1000, seg = (d, cor, t) => [[d, cor, t], [ESC - d, 'transparent', '']];   // esperas do código: mínimo 500 · 650 · 1.000

    // 0 gancho (A, pesca-chance): CHUVA + ANZOL = MORDIDA 100%; em "Mas um": o bônus da chuva tem um clima que apaga
    const b0 = bloco(0, { n: ROD, titulo: 'CHANCE DE MORDER', at: na(0, 'chuva') }, [{ cel: [
      { n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, at: na(0, 'chuva') }, { s: '+', at: na(0, 'anzol') - 2 },
      { n: HOOK, lab: 'ANZOL', val: '×1,2', cor: V, at: na(0, 'anzol') }, { s: '=', at: na(0, 'toda') - 2 },
      { n: BASS, lab: 'MORDIDA', val: '100%', de: 80, ate: 100, fmt: pc, fr: 16, cor: V, borda: V, at: na(0, 'toda') }] }]);
    esconde(b0, na(0, 'Mas um') - 1);
    const b0b = bloco(0, { n: CHUVA, titulo: 'BÔNUS DA CHUVA', tag: 'CUIDADO', cor: R, at: na(0, 'Mas um') }, [{ cel: [
      { n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, at: na(0, 'Mas um') }, { s: '→', cor: R, at: na(0, 'apaga') - 2 },
      { icone: XIS, lab: 'UM CLIMA', val: 'APAGA', cor: R, borda: R, at: na(0, 'apaga') }] }]);
    esconde(b0b, fr(1, 0));

    // 1 (pesca-chance): boia na água → o jogo espera → sorteio de 80%
    const b1 = bloco(1, { n: BOIA, titulo: 'A MORDIDA É SORTEADA', at: na(1, 'boia') }, [{ cel: [
      { n: BOIA, lab: 'BOIA', val: 'NA ÁGUA', at: na(1, 'boia') }, { s: '→', at: na(1, 'espera') - 2 },
      { n: RELOGIO, lab: 'O JOGO', val: 'ESPERA', cor: A, at: na(1, 'espera') }, { s: '→', at: na(1, 'sorteia') - 2 },
      { n: BASS, lab: 'SORTEIO', val: '80%', de: 0, ate: 80, fmt: pc, fr: Math.max(12, na(1, 'oitenta') - na(1, 'sorteia')), cor: V, borda: V, at: na(1, 'sorteia') }] }]);
    esconde(b1, fr(2, 0));

    // 2 (A, pesca-anzol + pesca-chance): os três anzóis; depois a conta 80% × 1,2 (anzol) × 1,2 (chuva) = 115% → morde sempre
    const b2 = bloco(2, { n: HOOK, titulo: 'O ANZOL MULTIPLICA', at: na(2, 'Anzol') }, [{ cel: [
      { n: CLIPE, lab: 'CLIPE', val: '×0,8', cor: R, at: na(2, 'Anzol') }, { n: PREGO, lab: 'PREGOS', val: '×1', cor: A, at: na(2, 'Anzol') + 5 },
      { n: HOOK, lab: 'ANZOL', val: '×1,2', cor: V, borda: V, at: na(2, 'multiplica') }] }]);
    esconde(b2, na(2, 'A chuva') - 1);
    const b2b = bloco(2, { n: BASS, titulo: 'A CONTA DA MORDIDA', at: na(2, 'A chuva') }, [{ cel: [
      { n: HOOK, lab: '80% × ANZOL', val: '96%', de: 80, ate: 96, fmt: pc, fr: 10, at: na(2, 'A chuva') }, { s: '→', at: na(2, 'por mais') - 2 },
      { n: CHUVA, lab: '× CHUVA', val: '115%', de: 96, ate: 115, fmt: pc, fr: 14, cor: V, at: na(2, 'por mais') }, { s: '→', at: na(2, 'Passou') - 2 },
      { n: BASS, lab: 'MORDE', val: Q.SIM, cor: V, borda: V, at: na(2, 'morde sempre') }] }]);
    esconde(b2b, fr(3, 0));

    // 3 (pesca-espera, pesca-temperatura): a espera tem mínimo; 15 a 29 °C = mínimo
    const b3 = bloco(3, { n: RELOGIO, titulo: 'TEMPO DE ESPERA', at: na(3, 'espera') }, [{ barra: seg(500, V, 'MÍNIMO'), rot: '15 A 29 °C', at: na(3, 'quinze') }]);
    esconde(b3, fr(4, 0));
    // 4: 0 a 14 °C = espera maior; com chuva volta ao mínimo
    const b4 = bloco(4, { n: FRIO, titulo: 'ESPERA NO FRESCO', at: na(4, 'zero a catorze') }, [
      { barra: seg(650, A, 'MAIOR'), rot: '0 A 14 °C', n: FRIO, at: na(4, 'zero a catorze') + 4 },
      { barra: seg(500, V, 'MÍNIMO'), rot: '+ CHUVA', n: CHUVA, at: na(4, 'a chuva') }]);
    esconde(b4, fr(5, 0));
    // 5 (pesca-hora-clima): amanhecer e fim de tarde ×1,2 = o mesmo que a chuva
    const b5 = bloco(5, { n: RELOGIO, titulo: 'HORÁRIO BOM', tag: '×1,2', cor: A, at: na(5, 'Amanhecer') }, [{ cel: [
      { n: RELOGIO, lab: 'AMANHECER', val: '4H–7H', cor: A, at: na(5, 'Amanhecer') }, { n: RELOGIO, lab: 'FIM DE TARDE', val: '18H–21H', cor: A, at: na(5, 'fim de tarde') },
      { s: '=', at: na(5, 'valem') }, { n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, borda: V, at: na(5, 'chuva') }] }]);
    esconde(b5, fr(6, 0));
    // 6: os dois somam; entre 0 e −10 °C só a chuva não encurta (1.000 = igual), chuva no amanhecer encurta (650)
    const b6 = bloco(6, { n: CHUVA, titulo: 'OS DOIS SOMAM', cor: V, at: na(6, 'os dois') }, [{ cel: [
      { n: CHUVA, lab: 'CHUVA', val: '×1,2', cor: V, at: na(6, 'os dois') }, { s: '+', at: na(6, 'somam') - 2 }, { n: RELOGIO, lab: 'HORÁRIO', val: '×1,2', cor: A, at: na(6, 'somam') }] }]);
    esconde(b6, na(6, 'Entre zero') - 1);
    const b6b = bloco(6, { n: FRIO, titulo: 'ESPERA DE 0 A −10 °C', at: na(6, 'Entre zero') }, [
      { barra: seg(1000, R, 'IGUAL'), rot: 'SÓ CHUVA', n: CHUVA, at: na(6, 'só a chuva') },
      { barra: seg(650, V, 'MENOR'), rot: 'CHUVA + AMANHECER', n: RELOGIO, at: na(6, 'Chuva no amanhecer') }]);
    esconde(b6b, fr(7, 0));

    // 7 (pesca-hora-clima + pesca-chance): neblina ou vento forte ×0,8 e a chuva não conta; a chance cai: 115% → 77% (80% × 0,8 × 1,2 do anzol)
    const b7 = bloco(7, { n: VENTO, titulo: 'O QUE APAGA A CHUVA', cor: R, at: na(7, 'neblina') }, [{ cel: [
      { n: NEBLINA, lab: 'NEBLINA', val: '×0,8', cor: R, at: na(7, 'neblina') }, { n: VENTO, lab: 'VENTO FORTE', val: '×0,8', cor: R, at: na(7, 'vento') },
      { s: '→', cor: R, at: na(7, 'a chuva') - 2 }, { n: CHUVA, lab: 'CHUVA', val: Q.NAO, cor: R, borda: R, at: na(7, 'não conta') }] }]);
    esconde(b7, na(7, 'chance de morder') - 1);
    const b7b = bloco(7, { n: BASS, titulo: 'CHANCE DE MORDER', cor: R, at: na(7, 'chance de morder') }, [{ cel: [
      { n: CHUVA, lab: 'CHUVA + ANZOL', val: '115%', cor: V, at: na(7, 'chance de morder') }, { s: '→', cor: R, at: na(7, 'chance de morder') + 5 },
      { n: NEBLINA, lab: 'NEBLINA + ANZOL', val: '77%', de: 115, ate: 77, fmt: pc, fr: 18, cor: R, borda: R, at: na(7, 'cai') - 4 }] }]);
    esconde(b7b, fr(8, 0));

    // 8 (pesca-janela): a janela de pesca do jogo (IG_UI PT-BR) só mostra "Tempo: Ruim" com Pesca 6 e "Vento: Ruim" com Pesca 8; antes, "Desconhecido"
    const b8 = bloco(8, { n: PESCA, titulo: 'JANELA DE PESCA', at: na(8, 'janela') }, [{ cel: [
      { n: NEBLINA, lab: 'COM PESCA 6', val: 'TEMPO: RUIM', cor: R, at: na(8, 'Pesca seis') }, { n: VENTO, lab: 'COM PESCA 8', val: 'VENTO: RUIM', cor: R, at: na(8, 'Pesca oito') }] }]);
    esconde(b8, na(8, 'Pesca oito') + 16);
    const b8b = bloco(8, { n: PESCA, titulo: 'ANTES DISSO, A JANELA MOSTRA', cor: A, at: na(8, 'Pesca oito') + 16 }, [{ frase: 'DESCONHECIDO', cor: A, at: na(8, 'Pesca oito') + 18 }]);
    esconde(b8b, fr(9, 0));

    // 9 (pesca-perto): boia a < 3 quadrados = cada nova espera ×3
    const b9 = bloco(9, { n: BOIA, titulo: 'DISTÂNCIA DA BOIA', cor: R, at: na(9, 'distância') }, [{ cel: [
      { n: BOIA, lab: 'BOIA PERTO', val: '< 3 QUADRADOS', cor: R, at: na(9, 'Boia') }, { s: '→', cor: R, at: na(9, 'cada nova') - 2 },
      { n: RELOGIO, lab: 'CADA NOVA ESPERA', val: '×3', cor: R, borda: R, at: na(9, 'três vezes') }] }]);
    esconde(b9, fr(10, 0));

    // 10 (pesca-margem): margem = espera ×2 e mais peixe pequeno (médio e grande pela metade); a regra: longe da beira
    const b10 = bloco(10, { n: BOIA, titulo: 'PERTO DA MARGEM', cor: R, at: na(10, 'margem') }, [{ cel: [
      { n: RELOGIO, lab: 'ESPERA', val: '×2', cor: R, borda: R, at: na(10, 'dobra') }, { s: '+', at: na(10, 'vem mais') - 2 },
      { n: GILL, lab: 'PEIXE PEQUENO', val: 'MAIS', cor: A, at: na(10, 'peixe pequeno') }, { n: BASS, lab: 'PEIXE GRANDE', val: '÷2', cor: R, at: na(10, 'peixe pequeno') + 5 }] }]);
    esconde(b10, na(10, 'Pesca longe') - 1);
    const b10b = bloco(10, { n: BOIA, titulo: 'ONDE JOGAR A BOIA', cor: V, at: na(10, 'Pesca longe') }, [{ cel: [
      { n: BOIA, lab: 'LONGE DA BEIRA', val: Q.SIM, cor: V, borda: V, at: na(10, 'longe da beira') }], max: 320 }]);
    esconde(b10b, fr(11, 0));

    // 11 regra prática (A): os três itens que marcam, um por vez
    const b11 = bloco(11, { n: ROD, titulo: 'RESUMINDO', cor: V, at: na(11, 'Resumindo') }, [{ cel: [
      { n: CHUVA, lab: 'CHUVA', val: 'SEM NEBLINA', cor: V, borda: V, at: na(11, 'chuva') }, { n: HOOK, lab: 'ANZOL', val: 'DE VERDADE', cor: V, borda: V, at: na(11, 'anzol') },
      { n: BOIA, lab: 'BOIA', val: 'LONGE', cor: V, borda: V, at: na(11, 'boia longe') }] }]);
    esconde(b11, fr(12, 0));
    // 12: chamada falada, sem modal (título grande + joinha)
  },
};
