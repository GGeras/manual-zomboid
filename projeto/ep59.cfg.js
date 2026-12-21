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
  T: [0.0, 4.61, 8.42, 15.36, 19.59, 23.75, 31.22, 35.58, 41.57, 46.63, 53.93, 60.51], END: 65.09,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.08, 0.61, 1.29, 1.41, 1.56, 1.75, 2.0, 2.5, 2.89, 3.27, 3.39], [0.4, 0.5, 0.73, 1.27, 1.64, 1.84, 2.27, 2.47], [0.41, 1.0, 1.12, 2.06, 2.16, 2.47, 2.77, 2.88, 3.18, 3.35, 3.75, 3.92, 4.88, 5.03, 5.24, 5.41, 5.78, 5.91], [0.4, 1.09, 1.4, 2.13, 2.39, 2.92, 3.21], [0.41, 0.89, 1.53, 1.63, 1.88, 2.36, 2.56, 2.78], [0.41, 0.52, 0.67, 0.86, 1.11, 1.39, 1.66, 1.81, 2.66, 3.45, 3.63, 3.77, 3.91, 4.37, 4.58, 5.04, 5.22, 5.91, 6.14, 6.61], [0.41, 0.53, 0.7, 1.22, 1.41, 1.74, 1.98, 2.51, 2.51, 2.79, 2.99], [0.4, 1.6, 1.77, 2.03, 2.23, 2.37, 2.76, 3.11, 3.99, 4.22, 4.48, 4.6, 4.9], [0.4, 0.51, 0.6, 0.76, 1.0, 1.08, 1.97, 2.17, 2.56, 2.69, 2.77, 3.22, 3.45, 3.67, 4.14, 4.32], [0.41, 0.8, 0.8, 1.51, 2.29, 2.95, 2.97, 3.41, 3.65, 4.53, 4.82, 5.3, 5.46, 5.69, 5.79, 6.02], [0.42, 1.38, 1.94, 2.84, 2.92, 3.59, 4.56, 4.82, 5.1, 5.32, 5.54, 5.74], [0.42, 0.68, 1.06, 1.16, 1.28, 1.46, 2.32, 2.64, 2.78, 2.94, 2.94, 3.37, 3.44]],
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
    // T2 o termo: o jogo mede em quadrados (20/12, revisor: "ladrilho" não está no nomes-ptbr nem na fala)
    tira(2, b(2, { n: TRENA, titulo: 'COMO O JOGO MEDE', cor: A, at: ini(2) }, [{ frase: 'O CERCADO É MEDIDO EM QUADRADOS', cor: A, at: na(2, 'quadrados') },
      { frase: 'CADA BICHO TEM UM MÍNIMO', cor: B, at: na(2, 'mínimo') }]));
    // T3 os quatro de 40, um por palavra
    tira(3, b(3, { n: TRENA, titulo: 'MÍNIMO DO CERCADO', cor: V, at: ini(3) }, [{ cel: [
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
    // T8 porca: 5 a 10 leitões por cria (só o que a fala diz)
    tira(8, b(8, { n: PORCA, titulo: 'PORCA', cor: V, at: ini(8) }, [{ cel: [
      { n: PORCA, lab: 'POR CRIA', val: '1', at: na(8, 'porca') }, { s: '→', at: na(8, 'cinco') },
      { n: LEITAO, lab: 'LEITÕES', val: '5 A 10', cor: V, borda: V, at: na(8, 'cinco') }] }]));   // 20/12 (revisor fala × tela): a gestação (120 dias) não é dita na fala → saiu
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
