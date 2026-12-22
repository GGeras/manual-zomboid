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
  PAL: [[0.05, 0.47, 1.45, 1.49, 1.85, 2.01, 2.55, 2.61, 2.87, 3.43, 3.75, 4.19, 4.47, 4.75], [0.14, 1.0, 1.06, 1.96, 2.0, 2.36, 2.58, 2.9, 3.14, 3.56, 3.78, 3.96, 4.3, 4.64, 5.14, 5.4], [0.21, 0.45, 0.85, 1.01, 1.05, 1.81, 1.87, 2.25, 2.73, 2.89, 3.38, 3.87, 4.29, 4.87, 5.33, 5.55, 5.65, 5.81], [0.07, 0.93, 1.03, 1.75, 2.07, 2.13, 2.59, 2.73, 3.09, 3.62, 4.15, 4.43, 4.53, 4.81, 5.09, 5.27], [0.05, 1.0, 1.8, 2.24, 2.38, 2.92, 3.12, 3.58, 3.94, 4.02], [0.19, 0.49, 0.87, 1.13, 1.29, 1.63, 2.21, 2.45, 2.77, 3.29, 3.47, 3.65, 4.45, 4.53, 4.59, 5.01, 5.13, 5.39, 5.59], [0.0, 0.9, 1.26, 1.36, 1.6, 2.16, 2.32, 2.64, 2.88, 3.12, 3.58, 4.3, 4.44, 4.7, 5.1, 5.34, 5.58, 5.82, 6.06], [0.0, 0.88, 0.94, 1.46, 1.82, 2.06, 2.62, 2.72, 3.12, 3.56, 3.68, 3.95, 4.22, 4.38, 4.84, 5.14], [0.0, 0.41, 0.71, 0.85, 1.15, 1.33, 1.51, 2.05, 2.39, 2.63, 2.85, 3.13, 3.27, 3.59, 3.69], [0.46, 1.24, 1.72, 2.14, 2.44, 2.58, 2.82, 3.16, 3.32, 3.52, 3.66], [0.67, 0.99, 1.37, 1.61, 1.79, 2.21, 2.37, 2.45, 3.19, 3.4, 3.61, 3.79, 4.07, 4.23, 4.53]],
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
