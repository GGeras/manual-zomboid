// EP 59 — A vaca pede o dobro (B42.22). Roteiro: roteiros/ep59-cercado-vaca.md (v1 + decisões do Bruno 18/12: gancho "8 vezes", T10 cortada).
// Fatos (info-validada/animais.md e abate.md): anim-cercado-lento, anim-vaca-vida, anim-galinha-vida, anim-peru-vida, anim-ovelha-vida, anim-porco-vida,
// aba-tamanho, anim-vaca-idade-peso, anim-porco-cria, anim-ordenha. Modais só pelo kit H.modal (Q.bloco): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>ANIMAIS</b>';
const TXT = [
  "Cercado pequeno faz a sua vaca crescer oito vezes mais devagar. E vaca menor rende menos carne.",
  "O jogo conta o cercado em quadrados. E cada bicho tem um mínimo.",
  "Galinha, perua, ovelha e porca: quarenta quadrados.",
  "Abaixo disso, ele cresce menos. A vaca pede outro número. Já chego nela.",
  "No abate, o tamanho multiplica a carne: mais pedaços, e cada um mata mais fome.",
  "E vaca adulta vai de trezentos e sessenta a novecentos e cinquenta quilos.",
  "O bezerro leva cento e oitenta dias pra virar vaca. Meio ano crescendo no lugar errado.",
  "A vaca pede oitenta quadrados. O dobro de todo o resto.",
  "Agora, se a pressa é carne: a porca dá de cinco a dez leitões por cria.",
  "Gestação de cento e vinte dias. Uma semana depois, já pode emprenhar de novo.",
  "Só não conta com leite de porca: o úbere é dos leitões. Ordenhar, só vaca e ovelha.",
  "Vaca, oitenta quadrados. O resto, quarenta. Mede antes de soltar o bicho.",
  "Quantos quadrados tem o seu cercado? Manda pra quem cria vaca no aperto.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.1, .75, .75, 1.1, .75, .75, .75, 1.1, .75, .75, 1.1, .75, .5],
  T: [0.0, 6.88, 12.35, 18.37, 25.15, 30.44, 35.45, 42.63, 47.63, 54.67, 60.68, 67.88, 74.05], END: 78.96,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.07, 0.65, 1.24, 1.44, 1.61, 1.73, 2.04, 2.43, 2.77, 3.0, 3.27, 4.11, 4.36, 4.71, 5.06, 5.29, 5.65], [0.58, 0.79, 1.03, 1.43, 1.5, 2.12, 2.32, 3.31, 3.54, 3.75, 4.17, 4.3, 4.43], [0.57, 1.45, 2.28, 3.3, 3.58, 4.31, 4.88], [0.31, 0.91, 1.31, 1.61, 1.79, 2.05, 2.45, 2.87, 3.31, 3.77, 4.51, 4.6, 5.18], [0.31, 0.4, 0.8, 1.02, 1.41, 1.97, 2.0, 2.73, 3.02, 3.45, 3.61, 3.81, 3.99, 4.32, 4.44], [0.3, 0.55, 0.88, 1.26, 1.39, 1.57, 2.02, 2.16, 2.6, 2.78, 3.3, 3.52, 3.86], [0.33, 0.48, 0.95, 1.26, 1.77, 1.93, 2.55, 2.85, 3.0, 3.46, 4.33, 4.47, 4.72, 5.38, 5.47, 5.74], [0.3, 0.5, 0.89, 1.12, 1.63, 2.41, 2.64, 2.91, 3.05, 3.4, 3.55], [0.31, 0.85, 1.2, 1.55, 2.05, 2.12, 3.21, 3.48, 4.25, 4.46, 4.55, 5.08, 5.28, 5.5, 6.0, 6.21], [0.31, 0.94, 1.17, 1.56, 1.77, 2.16, 2.72, 3.07, 3.5, 3.9, 3.96, 4.36, 4.81, 4.92], [0.27, 0.62, 0.81, 1.12, 1.18, 1.58, 1.78, 2.26, 2.38, 2.89, 3.11, 3.27, 4.06, 4.63, 4.79, 5.22, 5.52], [0.3, 0.89, 1.54, 2.24, 2.38, 2.75, 3.74, 4.28, 4.47, 4.65, 4.97, 5.13], [0.31, 0.6, 1.04, 1.08, 1.24, 1.24, 2.15, 2.45, 2.66, 2.85, 3.06, 3.35, 3.6]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'CERCADO PEQUENO', b: '8× MAIS DEVAGAR', col: 'red', size: 92 },
    { i: 1, a: 'O JOGO CONTA', b: 'EM QUADRADOS', col: 'bone', size: 96 },
    { i: 2, a: '40 QUADRADOS', b: 'O MÍNIMO DE 4 BICHOS', col: 'green', size: 80 },
    { i: 3, a: 'ABAIXO DISSO', b: 'CRESCE MENOS', col: 'red', size: 96 },
    { i: 4, a: 'TAMANHO', b: 'É CARNE', col: 'yellow', size: 100 },
    { i: 5, a: 'VACA ADULTA', b: '360 A 950 KG', col: 'yellow', size: 96 },
    { i: 6, a: 'BEZERRO', b: '180 DIAS', col: 'yellow', size: 100 },
    { i: 7, a: 'VACA PEDE', b: '80 QUADRADOS', col: 'red', size: 100 },
    { i: 8, a: 'PRESSA DE CARNE?', b: 'A PORCA', col: 'green', size: 92 },
    { i: 9, a: 'GESTAÇÃO', b: '120 DIAS', col: 'bone', size: 100 },
    { i: 10, a: 'LEITE DE PORCA?', b: 'NÃO', col: 'red', size: 96 },
    { i: 11, a: 'VACA 80', b: 'RESTO 40', col: 'green', size: 100 },
    { i: 12, a: 'E O SEU CERCADO?', b: 'QUANTOS QUADRADOS?', col: 'green', size: 84 },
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
    const b = (k, h, linhas) => { const p = linhas[0]; if (p.cel) p.cel[0].at = Math.max(p.cel[0].at, h.at + 4); else if (p.at != null) p.at = Math.max(p.at, h.at + 4); return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 gancho (nível A): ÷8 no crescimento; a carne cai junto; selo "? QUADRADOS" guarda a resposta até a T7
    tira(0, b(0, { n: VACA, titulo: 'CERCADO PEQUENO', cor: R, tag: '? QUADRADOS', at: ini(0) + 4 }, [{ cel: [
      { n: VACA, lab: 'CRESCE', val: '÷8', cor: R, borda: R, at: na(0, 'oito') }, { s: '→', at: na(0, 'E vaca') },
      { n: CARNE, lab: 'CARNE', val: 'MENOS', cor: R, borda: R, at: na(0, 'menos carne') }] }]));
    // T1 o termo: quadrado = ladrilho
    tira(1, b(1, { n: TRENA, titulo: 'COMO O JOGO MEDE', cor: A, at: ini(1) }, [{ frase: '1 QUADRADO = 1 LADRILHO', cor: A, at: na(1, 'quadrados') },
      { frase: 'CADA BICHO TEM UM MÍNIMO', cor: B, at: na(1, 'mínimo') }]));
    // T2 os quatro de 40, um por palavra
    tira(2, b(2, { n: TRENA, titulo: 'MÍNIMO DO CERCADO', cor: V, tag: '40', at: ini(2) }, [{ cel: [
      { n: GALINHA, lab: 'GALINHA', at: na(2, 'Galinha') }, { n: PERUA, lab: 'PERUA', at: na(2, 'perua') },
      { n: OVELHA, lab: 'OVELHA', at: na(2, 'ovelha') }, { n: PORCA, lab: 'PORCA', at: na(2, 'porca') }] },
      { frase: '40 QUADRADOS', cor: V, at: na(2, 'quarenta') }]));
    // T3 abaixo do mínimo: a barra de crescimento cai (÷8, sem escala); a vaca fica com "?"
    tira(3, b(3, { n: VACA, titulo: 'ABAIXO DO MÍNIMO', cor: R, at: ini(3) }, [
      { barra: [[8, R, ''], [56, 'transparent', '']], rot: 'CRESCE ÷8', at: na(3, 'cresce') },
      { cel: [{ n: VACA, lab: 'VACA', val: '?', cor: A, borda: A, at: na(3, 'outro número') }], max: 300 }]));
    // T4 tamanho multiplica pedaços e fome
    tira(4, b(4, { n: CARNE, titulo: 'TAMANHO × CARNE', cor: A, at: ini(4) }, [{ cel: [
      { n: CARNE, lab: 'PEDAÇOS', val: 'MAIS', cor: V, borda: V, at: na(4, 'mais pedaços') }, { s: '+', at: na(4, 'e cada') },
      { n: CARNE, lab: 'FOME', val: 'MAIS', cor: V, borda: V, at: na(4, 'mata') }] }]));
    // T5 (nível A âmbar): 360 → 950 kg, o número corre na fala
    tira(5, b(5, { n: VACA, titulo: 'PESO DA VACA ADULTA', cor: A, at: ini(5) }, [{ cel: [
      { n: VACA, lab: 'DE', val: '360 KG', cor: A, at: na(5, 'trezentos') }, { s: '→', at: na(5, 'a novecentos') },
      { n: VACA, lab: 'ATÉ', val: '950 KG', cor: A, borda: A, at: na(5, 'novecentos'), de: 360, ate: 950, fmt: v => Math.round(v) + ' KG' }] }]));
    // T6 bezerro → vaca: 180 dias
    tira(6, b(6, { n: BEZ, titulo: 'BEZERRO → VACA', cor: A, at: ini(6) }, [{ barra: [[180, A, '180 DIAS']], rot: 'CRESCER', n: RELOGIO, at: na(6, 'cento') },
      { frase: 'MEIO ANO NO CERCADO', cor: B, at: na(6, 'Meio ano') }]));
    // T7 virada (nível A vermelho): vaca 80 · resto 40 (fica até o corte)
    b(7, { n: VACA, titulo: 'MÍNIMO DO CERCADO', cor: R, tag: 'O DOBRO', at: ini(7) }, [{ cel: [
      { n: VACA, lab: 'VACA', val: '80', cor: R, borda: R, at: na(7, 'oitenta') }, { s: '×', at: na(7, 'O dobro') },
      { n: GALINHA, lab: 'O RESTO', val: '40', cor: B, at: na(7, 'O dobro') + 4 }] }]);
    // T8 porca: 5 a 10 leitões
    tira(8, b(8, { n: PORCA, titulo: 'PORCA', cor: V, at: ini(8) }, [{ cel: [
      { n: PORCA, lab: 'POR CRIA', val: '1', at: na(8, 'porca') }, { s: '→', at: na(8, 'cinco') },
      { n: LEITAO, lab: 'LEITÕES', val: '5 A 10', cor: V, borda: V, at: na(8, 'cinco') }] }]));
    // T9 gestação 120 + 7 dias
    tira(9, b(9, { n: PORCA, titulo: 'PORCA: CRIA SEGUIDA', cor: V, at: ini(9) }, [
      { barra: [[120, A, '120 DIAS'], [14, V, '+7']], rot: 'GESTAÇÃO', n: RELOGIO, at: na(9, 'cento') },
      { frase: '+7 DIAS: PODE EMPRENHAR', cor: V, at: na(9, 'Uma semana') }]));
    // T11 ordenha: vaca e ovelha sim, porca não
    tira(10, b(10, { n: LEITE, titulo: 'ORDENHAR', cor: A, at: ini(10) }, [{ cel: [
      { n: PORCA, lab: 'PORCA', val: Q.NAO, cor: R, borda: R, at: na(10, 'leite de porca') },
      { n: VACA, lab: 'VACA', val: Q.SIM, cor: V, at: na(10, 'Ordenhar') }, { n: OVELHA, lab: 'OVELHA', val: Q.SIM, cor: V, at: na(10, 'e ovelha') }] }]));
    // T12 regra prática
    b(11, { n: TRENA, titulo: 'REGRA', cor: V, at: ini(11) }, [{ cel: [
      { n: VACA, lab: 'VACA', val: '80', cor: R, borda: R, at: na(11, 'Vaca') }, { n: GALINHA, lab: 'O RESTO', val: '40', cor: V, at: na(11, 'O resto') }], max: 300 },
      { frase: 'MEDE ANTES DE SOLTAR', cor: V, at: na(11, 'Mede') }]);
  },
};
