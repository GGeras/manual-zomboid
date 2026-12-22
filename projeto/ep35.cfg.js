// EP 35 — Conservas (B42.22). Roteiro v2: roteiros/ep35-conservas.md (21/12, refeito no kit; v1 em versoes/ep35-v1/).
// Fatos: info-validada/conservas.md. Prazos em dias de jogo, padrão Apocalipse, fora da geladeira.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>CONSERVAS</b>';
const TXT = [
  "Sem cozinhar, o pote de conserva que você guardou está podre em sessenta dias.",
  "Primeiro, o básico: o repolho cru só fica fresco por dois dias e apodrece em quatro.",
  "A saída é a conserva, o vegetal guardado no pote: junte tampa, vinagre, sal, água e uma faca.",
  "Agora, como fazer: aprenda a receita na revista American Homesteading ou no nível oito de Culinária.",
  "Chef, Fazendeiro, Cozinheiro e Jardineiro já começam sabendo a receita.",
  "Cada pote pede uma quantidade certa, como quatro tomates ou dois repolhos, e o vegetal não pode estar podre.",
  "Depois, cozinhe o pote fechado no fogão por sessenta minutos, e ele fica fresco por setecentos e trinta dias.",
  "Agora, o detalhe: preparar pode desgastar a tampa, e no nível zero de Culinária desgasta sempre.",
  "E depois de aberto o prazo muda: fresco só dois dias e podre em quatro.",
  "Resumindo: cozinhe todo pote e abra só na hora de comer.",
  "Você guarda primeiro o tomate ou o repolho? Manda pra quem deixa a colheita apodrecer.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.38, 2.14, 2.51, 1.31, 1.25, 1.9, 1.2, 1.79, 2.23, 0.98, 0.5],
  T: [0.0, 6.51, 14.02, 22.48, 29.33, 34.73, 42.48, 50.32, 57.51, 63.44, 68.07], END: 73.72,
  PAL: [[0, 0.4, 1.4, 1.44, 1.8, 1.96, 2.5, 2.56, 2.82, 3.38, 3.7, 4.14, 4.47, 4.7], [0.05, 0.95, 1.01, 1.91, 1.95, 2.29, 2.53, 2.85, 3.11, 3.51, 3.73, 3.91, 4.25, 4.59, 5.07, 5.35], [0.16, 0.4, 0.8, 0.94, 1.02, 1.76, 1.82, 2.22, 2.68, 2.84, 3.38, 3.82, 4.22, 4.82, 5.28, 5.5, 5.6, 5.76], [0, 0.9, 0.98, 1.78, 2.02, 2.1, 2.54, 2.68, 3.04, 3.66, 4.18, 4.38, 4.48, 4.81, 5.04, 5.24], [0.95, 0.95, 1.75, 2.19, 2.33, 2.87, 3.05, 3.53, 3.89, 3.97], [0, 0.45, 0.81, 1.07, 1.25, 1.57, 2.13, 2.41, 2.73, 3.25, 3.41, 3.61, 4.45, 4.49, 4.55, 4.95, 5.09, 5.35, 5.55], [0, 0.82, 1.22, 1.3, 1.54, 2.1, 2.26, 2.6, 2.89, 3.06, 3.52, 4.26, 4.38, 4.64, 5.04, 5.36, 5.62, 5.88, 6.1], [0, 0.8, 0.9, 1.4, 1.76, 2.02, 2.58, 2.66, 3.08, 3.52, 3.62, 3.88, 4.18, 4.34, 4.8, 5.13], [0, 0.37, 0.65, 0.81, 1.11, 1.27, 1.45, 2.03, 2.35, 2.57, 2.83, 3.09, 3.23, 3.53, 3.65], [0.46, 1.18, 1.66, 2.08, 2.38, 2.54, 2.78, 3.12, 3.28, 3.48, 3.6], [0.53, 0.95, 1.33, 1.57, 1.73, 2.17, 2.33, 2.41, 3.13, 3.4, 3.55, 3.75, 4.01, 4.19, 4.47]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'POTE FECHADO', b: 'NÃO SALVA', col: 'red', size: 96 },
    { i: 1, a: 'REPOLHO CRU', b: 'DURA POUCO', col: 'yellow', size: 96, d: 75 },
    { i: 2, a: 'A SAÍDA', b: 'É A CONSERVA', col: 'green', size: 96 },
    { i: 3, a: 'ANTES DE TUDO', b: 'APRENDA', col: 'yellow', size: 96 },
    { i: 4, a: 'JÁ NASCE', b: 'SABENDO', col: 'green', size: 96 },
    { i: 5, a: 'A MEDIDA', b: 'DE CADA POTE', col: 'green', size: 96 },
    { i: 6, a: 'AGORA SIM', b: 'VAI AO FOGO', col: 'green', size: 96 },
    { i: 7, a: 'CUIDADO', b: 'COM A TAMPA', col: 'red', size: 96, d: 75 },
    { i: 8, a: 'ABRIU?', b: 'O PRAZO MUDA', col: 'yellow', size: 96 },
    { i: 9, a: 'REGRA', b: 'DA CONSERVA', col: 'green', size: 96 },
    { i: 10, a: 'MANDA PRA QUEM', b: 'PERDE COLHEITA', col: 'red', size: 88, d: 80 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30), fr(i, 0) + dur(i) - 30)); };
    const POTE = 'Item_JarBrown', VAZIO = 'Item_JarEmpty2', TAMPA = 'Item_JarLid', REP = 'Item_Cabbage', TOM = 'Item_Tomato', PODRE = 'Item_CabbageRotten',
      VIN = 'Item_Vinegar', SAL = 'Item_Salt', AGUA = 'Item_WaterBottle_Full', FACA = 'Item_KnifeChopping', REV = 'Item_MagazineFarming5';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = p.cel ? p.cel[0] : p; if (c0.at != null) { if (c0.at > h.at + 1) h.at = c0.at - 1; else c0.at = h.at + 1; } return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0) + 30); };   // segura 1 s na tomada seguinte (a última peça entra na palavra e fica 2 s)

    tira(0, b(0, { n: POTE, titulo: 'POTE SEM COZINHAR', cor: R, at: ini(0) }, [{ cel: [
      { n: POTE, lab: 'FECHADO', at: na(0, 'pote') }, { s: '→', cor: R, at: na(0, 'podre') },
      { n: PODRE, lab: 'PODRE EM', val: '60 DIAS', cor: R, borda: R, at: na(0, 'sessenta') }], max: 320 }]));
    tira(1, b(1, { n: REP, titulo: 'REPOLHO CRU', at: na(1, 'repolho') }, [{ cel: [
      { n: REP, lab: 'FRESCO', val: '2 DIAS', cor: A, at: na(1, 'dois') }, { s: '→', cor: R, at: na(1, 'apodrece') },
      { n: PODRE, lab: 'PODRE EM', val: '4 DIAS', cor: R, borda: R, at: na(1, 'quatro') }], max: 320 }]));
    tira(2, b(2, { n: VAZIO, titulo: 'A RECEITA LEVA', cor: V, at: na(2, 'conserva') }, [
      { cel: [{ n: VAZIO, lab: 'POTE', at: na(2, 'pote') }, { n: TAMPA, lab: 'TAMPA', at: na(2, 'tampa') }, { n: VIN, lab: 'VINAGRE', at: na(2, 'vinagre') }], max: 220 },
      { cel: [{ n: SAL, lab: 'SAL', at: na(2, 'sal,') }, { n: AGUA, lab: 'ÁGUA', at: na(2, 'água') }, { n: FACA, lab: 'FACA (FICA)', at: na(2, 'faca') }], max: 220 }]));
    tira(3, b(3, { n: REV, titulo: 'APRENDER A RECEITA', cor: A, at: na(3, 'aprenda') }, [{ cel: [
      { n: REV, lab: 'AMERICAN HOMESTEADING', at: na(3, 'revista') }, { s: 'OU', cor: A, at: na(3, 'ou no') },
      { n: REV, lab: 'CULINÁRIA NÍVEL', val: '8', cor: A, borda: A, at: na(3, 'oito') }], max: 340 }]));
    tira(4, b(4, { n: 'profession_chef2', titulo: 'JÁ SABEM', cor: V, at: na(4, 'Chef') }, [{ cel: [
      { n: 'profession_chef2', lab: 'CHEF', at: na(4, 'Chef') }, { n: 'profession_farmer2', lab: 'FAZENDEIRO', at: na(4, 'Fazendeiro') },
      { n: 'trait_cook', lab: 'COZINHEIRO', at: na(4, 'Cozinheiro') }, { n: 'trait_gardener', lab: 'JARDINEIRO', at: na(4, 'Jardineiro') }], max: 200 }]));
    tira(5, b(5, { n: VAZIO, titulo: 'POR POTE', cor: V, at: na(5, 'quantidade') }, [{ cel: [
      { n: TOM, lab: 'TOMATES', val: '4', cor: V, borda: V, at: na(5, 'quatro') }, { s: 'OU', at: na(5, 'ou dois') },
      { n: REP, lab: 'REPOLHOS', val: '2', cor: V, borda: V, at: na(5, 'dois') }], max: 300 }, { frase: 'PODRE NÃO ENTRA', cor: R, at: na(5, 'não pode') }]));
    tira(6, b(6, { n: POTE, titulo: 'COZINHAR O POTE', cor: V, at: na(6, 'cozinhe') }, [{ cel: [
      { n: POTE, lab: 'NO FOGÃO', val: '60 MIN', cor: A, at: na(6, 'sessenta') }, { s: '→', cor: V, at: na(6, 'fresco') },
      { n: POTE, lab: 'FRESCO POR', val: '730 DIAS', cor: V, borda: V, at: na(6, 'setecentos') }], max: 320 }]));
    tira(7, b(7, { n: TAMPA, titulo: 'A TAMPA PODE DESGASTAR', cor: R, at: na(7, 'tampa') }, [{ cel: [
      { n: TAMPA, lab: 'CULINÁRIA NÍVEL', val: '0', cor: R, at: na(7, 'zero') }, { s: '→', cor: R, at: na(7, 'desgasta sempre') },
      { n: TAMPA, lab: 'DESGASTA', val: 'SEMPRE', cor: R, borda: R, at: na(7, 'sempre') }], max: 320 }]));
    tira(8, b(8, { n: VAZIO, titulo: 'POTE ABERTO', cor: A, at: na(8, 'aberto') }, [{ cel: [
      { n: POTE, lab: 'FRESCO', val: '2 DIAS', cor: A, at: na(8, 'dois') }, { s: '→', cor: R, at: na(8, 'e podre') },
      { n: PODRE, lab: 'PODRE EM', val: '4 DIAS', cor: R, borda: R, at: na(8, 'quatro') }], max: 320 }]));
    tira(9, b(9, { n: POTE, titulo: 'REGRA', cor: V, at: na(9, 'cozinhe') }, [{ cel: [
      { n: POTE, lab: 'COZINHE', val: Q.SIM, cor: V, borda: V, at: na(9, 'cozinhe') }, { n: VAZIO, lab: 'ABRA SÓ PRA COMER', val: Q.SIM, cor: V, borda: V, at: na(9, 'abra') }], max: 380 }]));
  },
};
