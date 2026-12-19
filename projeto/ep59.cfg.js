// EP 59 — A vaca pede o dobro (B42.22). Roteiro: roteiros/ep59-cercado-vaca.md (v1 + decisões do Bruno 18/12: gancho "8 vezes", T10 cortada; 2ª rodada ≤65 s: 12 falas).
// Fatos (info-validada/animais.md e abate.md): anim-cercado-lento, anim-vaca-vida, anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida,
// aba-tamanho, anim-vaca-idade-peso, anim-porco-cria, anim-ordenha. Modais só pelo kit H.modal (Q.bloco): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>ANIMAIS</b>';
const TXT = [
  "Cercado pequeno faz a sua vaca crescer oito vezes mais devagar.",
  "E vaca menor rende menos carne no abate.",
  "Primeiro, o básico: o jogo mede o tamanho do cercado em quadrados, e cada bicho pede um mínimo.",
  "Galinha, perua, ovelha e porca pedem quarenta.",
  "Abaixo disso, o bicho cresce bem mais devagar.",
  "E por que isso pesa tanto na vaca? Adulta, ela vai de trezentos e sessenta a novecentos e cinquenta quilos.",
  "E o bezerro leva cento e oitenta dias pra virar vaca.",
  "Agora, o detalhe: a vaca pede oitenta quadrados. O dobro dos outros bichos.",
  "E se tem pressa de carne? A porca dá de cinco a dez leitões por cria.",
  "Leite de porca? Não. Ordenhar, só vaca e ovelha: o leite da porca é dos leitões.",
  "Resumindo: Vaca, oitenta. O resto, quarenta. Mede antes de soltar o bicho.",
  "Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.8, 1.0, 0.8, 0.8, 1.2, 0.8, 1.2, 0.8, 0.8, 1.2, 0.8, 0.5],
  T: [0.0, 4.6, 8.51, 15.41, 21.36, 25.58, 33.82, 38.86, 45.61, 51.13, 58.72, 65.26], END: 70.17,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.06, 0.65, 1.23, 1.45, 1.62, 1.73, 2.06, 2.43, 2.76, 3.0, 3.27], [0.31, 0.56, 0.9, 1.25, 1.52, 1.92, 2.27, 2.46], [0.4, 1.03, 1.2, 1.94, 2.13, 2.4, 2.64, 2.8, 3.19, 3.39, 3.76, 3.92, 4.51, 4.69, 4.88, 5.08, 5.49, 5.55], [0.55, 1.77, 2.97, 3.7, 3.86, 4.27, 4.67], [0.29, 0.86, 1.29, 1.58, 1.87, 2.24, 2.37, 2.58], [0.59, 0.79, 0.94, 0.98, 1.16, 1.38, 1.53, 1.74, 2.2, 3.35, 3.9, 4.13, 4.18, 4.81, 4.94, 5.46, 5.73, 6.38, 6.54, 7.07], [0.32, 0.55, 0.77, 1.22, 1.56, 1.93, 2.14, 2.83, 2.99, 3.14, 3.46], [0.52, 1.43, 1.57, 2.5, 2.67, 3.12, 3.52, 3.97, 4.74, 4.74, 5.13, 5.28, 5.72], [0.54, 0.69, 0.88, 1.09, 1.31, 1.48, 2.15, 2.4, 2.85, 3.08, 3.27, 3.53, 3.74, 3.97, 4.33, 4.52], [0.49, 0.82, 0.99, 1.29, 1.61, 2.27, 2.43, 2.83, 3.22, 4.07, 4.42, 4.78, 5.11, 5.64, 5.85, 6.0], [0.55, 1.2, 1.74, 2.57, 2.71, 3.21, 4.06, 4.37, 4.77, 4.96, 5.3, 5.44], [0.28, 0.59, 1.07, 1.23, 1.3, 1.4, 2.14, 2.66, 2.85, 3.05, 3.11, 3.57, 3.68]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'CERCADO PEQUENO', b: '8× MAIS DEVAGAR', col: 'red', size: 92 },
    { i: 1, a: 'VACA MENOR', b: 'MENOS CARNE', col: 'red', size: 96 },
    { i: 2, a: 'O JOGO CONTA', b: 'EM QUADRADOS', col: 'bone', size: 96 },
    { i: 3, a: '40 QUADRADOS', b: 'O MÍNIMO DE 4 BICHOS', col: 'green', size: 80 },
    { i: 4, a: 'ABAIXO DISSO', b: 'CRESCE MENOS', col: 'red', size: 96 },
    { i: 5, a: 'VACA ADULTA', b: '360 A 950 KG', col: 'yellow', size: 96 },
    { i: 6, a: 'BEZERRO', b: '180 DIAS', col: 'yellow', size: 100 },
    { i: 7, a: 'VACA PEDE', b: '80 QUADRADOS', col: 'red', size: 100 },
    { i: 8, a: 'PRESSA DE CARNE?', b: 'A PORCA', col: 'green', size: 92 },
    { i: 9, a: 'LEITE DE PORCA?', b: 'NÃO', col: 'red', size: 96 },
    { i: 10, a: 'VACA 80', b: 'RESTO 40', col: 'green', size: 100 },
    { i: 11, a: 'E O SEU CERCADO?', b: 'QUANTOS QUADRADOS?', col: 'green', size: 84 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] && E.PAL[i].length ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const VACA = 'Item_CowBlackWhite_Dead', BEZ = 'Item_CowSpotted_Calf', PORCA = 'Item_PigPink_Dead', LEITAO = 'Item_PigWhite_Piglet', GALINHA = 'Item_Chicken_HenBrown',
      PERUA = 'Item_TurkeyHen', OVELHA = 'Item_SheepWhite_Dead', CARNE = 'Item_Steak', TRENA = 'Item_MeasuringTape', RELOGIO = 'Item_Watch_Brown', LEITE = 'Item_Bucket_Milk';
    // a modal nunca fica vazia (autorrevisão 18/12): o cabeçalho entra 6 quadros antes do 1º elemento, na palavra dele, e não no começo da tomada
    const b = (k, h, linhas) => { const p = linhas[0], e0 = p.cel ? p.cel[0] : p; if (e0.at != null) { h.at = Math.max(h.at, e0.at - 6); e0.at = Math.max(e0.at, h.at + 4); } return Q.bloco(k, h, linhas); };
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 gancho (nível A): ÷8 no crescimento; selo "? QUADRADOS" guarda a resposta até a virada (T7)
    tira(0, b(0, { n: VACA, titulo: 'CERCADO PEQUENO', cor: R, tag: '? QUADRADOS', at: ini(0) + 4 }, [{ cel: [
      { n: VACA, lab: 'CRESCE', val: '÷8', cor: R, borda: R, at: na(0, 'oito') }] }]));
    // T1 a carne cai junto (tamanho multiplica pedaços e fome)
    tira(1, b(1, { n: CARNE, titulo: 'NO ABATE', cor: R, at: ini(1) }, [{ cel: [
      { n: VACA, lab: 'VACA', val: 'MENOR', cor: A, at: na(1, 'menor') }, { s: '→', at: na(1, 'rende') },
      { n: CARNE, lab: 'CARNE', val: 'MENOS', cor: R, borda: R, at: na(1, 'menos carne') }] }]));
    // T2 o termo: quadrado = ladrilho
    tira(2, b(2, { n: TRENA, titulo: 'COMO O JOGO MEDE', cor: A, at: ini(2) }, [{ frase: '1 QUADRADO = 1 LADRILHO', cor: A, at: na(2, 'quadrados') },
      { frase: 'CADA BICHO TEM UM MÍNIMO', cor: B, at: na(2, 'mínimo') }]));
    // T3 os quatro de 40, um por palavra
    tira(3, b(3, { n: TRENA, titulo: 'MÍNIMO DO CERCADO', cor: V, tag: '40', at: ini(3) }, [{ cel: [
      { n: GALINHA, lab: 'GALINHA', at: na(3, 'Galinha') }, { n: PERUA, lab: 'PERUA', at: na(3, 'perua') },
      { n: OVELHA, lab: 'OVELHA', at: na(3, 'ovelha') }, { n: PORCA, lab: 'PORCA', at: na(3, 'porca') }] },
      { frase: '40 QUADRADOS', cor: V, at: na(3, 'quarenta') }]));
    // T4 abaixo do mínimo: a barra de crescimento cai (÷8, sem escala)
    tira(4, b(4, { n: VACA, titulo: 'ABAIXO DO MÍNIMO', cor: R, at: ini(4) }, [
      { barra: [[8, R, ''], [56, 'transparent', '']], rot: 'CRESCE ÷8', at: na(4, 'cresce') }]));
    // T5 (nível A âmbar): 360 → 950 kg, o número corre na fala
    tira(5, b(5, { n: VACA, titulo: 'PESO DA VACA ADULTA', cor: A, at: ini(5) }, [{ cel: [
      { n: VACA, lab: 'DE', val: '360 KG', cor: A, at: na(5, 'trezentos') }, { s: '→', at: na(5, 'a novecentos') },
      { n: VACA, lab: 'ATÉ', val: '950 KG', cor: A, borda: A, at: na(5, 'novecentos'), de: 360, ate: 950, fmt: v => Math.round(v) + ' KG' }] }]));
    // T6 bezerro → vaca: 180 dias
    tira(6, b(6, { n: BEZ, titulo: 'BEZERRO → VACA', cor: A, at: ini(6) }, [{ barra: [[180, A, '180 DIAS']], rot: 'CRESCER', n: RELOGIO, at: na(6, 'cento') }]));
    // T7 virada (nível A vermelho): vaca 80 · resto 40 (fica até o corte)
    b(7, { n: VACA, titulo: 'MÍNIMO DO CERCADO', cor: R, tag: 'O DOBRO', at: ini(7) }, [{ cel: [
      { n: VACA, lab: 'VACA', val: '80', cor: R, borda: R, at: na(7, 'oitenta') }, { s: '×', at: na(7, 'O dobro') },
      { n: GALINHA, lab: 'O RESTO', val: '40', cor: B, at: na(7, 'O dobro') + 4 }] }]);
    // T8 porca: 5 a 10 leitões; gestação 120 + 7 dias (antiga T9) na linha de baixo
    tira(8, b(8, { n: PORCA, titulo: 'PORCA', cor: V, at: ini(8) }, [{ cel: [
      { n: PORCA, lab: 'POR CRIA', val: '1', at: na(8, 'porca') }, { s: '→', at: na(8, 'cinco') },
      { n: LEITAO, lab: 'LEITÕES', val: '5 A 10', cor: V, borda: V, at: na(8, 'cinco') }] },
      { barra: [[120, A, '120 DIAS'], [14, V, '+7']], rot: 'GESTAÇÃO', n: RELOGIO, at: na(8, 'por cria') }]));
    // T9 ordenha: vaca e ovelha sim, porca não
    tira(9, b(9, { n: LEITE, titulo: 'ORDENHAR', cor: A, at: ini(9) }, [{ cel: [
      { n: PORCA, lab: 'PORCA', val: Q.NAO, cor: R, borda: R, at: na(9, 'Leite de porca') },
      { n: VACA, lab: 'VACA', val: Q.SIM, cor: V, at: na(9, 'só vaca') }, { n: OVELHA, lab: 'OVELHA', val: Q.SIM, cor: V, at: na(9, 'e ovelha') }] }]));
    // T10 regra prática (largura padrão das células: com max 300 a 2ª cobria a 1ª)
    b(10, { n: TRENA, titulo: 'REGRA', cor: V, at: ini(10) }, [{ cel: [
      { n: VACA, lab: 'VACA', val: '80', cor: R, borda: R, at: na(10, 'Vaca') }, { n: GALINHA, lab: 'O RESTO', val: '40', cor: V, at: na(10, 'O resto') }] },
      { frase: 'MEDE ANTES DE SOLTAR', cor: V, at: na(10, 'Mede') }]);
  },
};
