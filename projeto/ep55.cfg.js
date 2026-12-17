// EP 55 — Abate: o relógio do corpo (B42.22). Roteiro: roteiros/ep55-abate-relogio.md (v1).
// Fatos (info-validada/abate.md): aba-tempo, aba-tempo-metade, aba-atropelado, aba-gancho-quem, aba-gancho-fator, aba-gancho-receita.
// Modais só pelo kit H.modal (Q.bloco / Q.receita / Q.ficha): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>ABATE</b>';
const TXT = [
  "Deixou o cervo pra amanhã? Com vinte e seis horas, metade sumiu, e a que sobrou vale metade.",
  "Matou? O relógio começou.",
  "Até doze horas, não perde nada.",
  "Passou disso, cada hora tira um pouco.",
  "Com vinte e seis, são metade dos pedaços, e cada um com metade da carne.",
  "Com trinta e nove, um terço. E a chance de corte bom cai junto.",
  "Se apodreceu, a carne sai podre.",
  "E o atropelado? Metade dos pedaços, com carne bem pior.",
  "Então leva pra casa e pendura no gancho: rende quase cinco vezes mais que no chão.",
  "O gancho: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande.",
  "Esquarteja no mesmo dia. Manda pra quem deixa a caça pra amanhã.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  pausas: [.9, 3.2, .6, .6, .6, .6, .9, .9, .6, .6, .5],
  T: [0.0, 7.33, 11.48, 14.04, 16.74, 21.73, 26.04, 28.77, 33.0, 38.81, 43.95], END: 48.03,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.1, 0.45, 0.5, 0.81, 0.94, 1.69, 1.93, 2.5, 2.72, 2.91, 3.31, 3.63, 4.24, 4.41, 4.67, 5.08, 5.51, 5.93], [0.25, 0.44, 0.47, 0.81], [0.24, 0.6, 0.8, 1.31, 1.5, 1.85], [0.24, 0.57, 1.21, 1.38, 1.7, 1.86, 2.06], [0.27, 0.42, 0.75, 0.92, 1.26, 1.41, 1.96, 2.14, 2.86, 3.04, 3.49, 3.67, 3.75, 4.14, 4.22], [0.27, 0.42, 0.7, 0.74, 1.25, 1.43, 2.17, 2.3, 2.36, 2.62, 2.75, 3.09, 3.32, 3.43], [0.27, 0.44, 1.14, 1.28, 1.56, 1.74], [0.25, 0.42, 0.44, 1.27, 1.96, 2.07, 2.57, 2.95, 3.31, 3.34], [0.25, 0.43, 0.71, 0.86, 1.07, 1.12, 1.57, 1.72, 2.38, 2.7, 3.42, 3.72, 4.12, 4.26, 4.96, 5.1], [0.26, 0.38, 0.53, 1.08, 1.46, 2.25, 2.57, 3.14, 3.36, 3.67, 3.83, 3.91, 4.33], [0.27, 0.92, 0.98, 1.39, 1.95, 2.22, 2.34, 2.37, 2.64, 2.75, 2.9, 3.03]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: '26 HORAS', b: 'METADE DE TUDO', col: 'red', size: 100 },
    { i: 1, a: 'MATOU?', b: 'O RELÓGIO CORRE', col: 'bone', size: 100 },
    { i: 2, a: 'ATÉ 12 HORAS', b: 'NÃO PERDE NADA', col: 'green', size: 92 },
    { i: 3, a: 'PASSOU DISSO', b: 'PERDE POR HORA', col: 'yellow', size: 92 },
    { i: 4, a: '26 HORAS', b: 'METADE E METADE', col: 'red', size: 100 },
    { i: 5, a: '39 HORAS', b: 'UM TERÇO', col: 'red', size: 100 },
    { i: 6, a: 'APODRECEU', b: 'CARNE PODRE', col: 'red', size: 100 },
    { i: 7, a: 'ATROPELADO', b: 'RENDE METADE', col: 'yellow', size: 100 },
    { i: 8, a: 'NO GANCHO', b: 'QUASE 5 VEZES', col: 'green', size: 100 },
    { i: 9, a: 'O GANCHO', b: 'CARPINTARIA 3', col: 'bone', size: 100 },
    { i: 10, a: 'NO MESMO DIA', b: 'MANDA PRA QUEM CAÇA', col: 'green', size: 84 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const RELOGIO = 'Item_Pocketwatch', CERVO = 'Item_DeerMale_Dead', CARNE = 'Item_Venison', PODRE = 'Item_VenisonRotten', FACA = 'Item_HuntingKnife';
    const GANCHO = 'Item_MeatHook', MARTELO = 'Item_Hammer', TABUA = 'Item_Plank', PREGO = 'Item_Nails';
    const b = (k, h, linhas) => { const p = linhas[0]; if (p.cel) p.cel[0].at = h.at + 4; else if (p.at != null) p.at = h.at + 4; return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    tira(0, b(0, { n: RELOGIO, titulo: '26 HORAS DE MORTO', cor: R, at: ini(0) + 4 }, [{ cel: [
      { n: CERVO, lab: 'PEDAÇOS', val: '½', cor: R, borda: R, at: na(0, 'metade') }, { s: '×', at: na(0, 'e a que') },
      { n: CARNE, lab: 'CARNE', val: '½', cor: R, borda: R, at: na(0, 'vale') }] }]));
    tira(1, b(1, { n: RELOGIO, titulo: 'O RELÓGIO DO CORPO', cor: A, at: ini(1) }, [{ cel: [
      { n: CERVO, lab: 'MORTO HÁ', val: '0 H', cor: A, borda: A, at: na(1, 'O relógio') }] , max: 420 }]));
    tira(2, b(2, { n: RELOGIO, titulo: 'PRAZO', cor: V, at: ini(2) }, [{ barra: [[12, V, 'CHEIO'], [27, 'transparent', '']], rot: '12 H', at: na(2, 'doze') }]));
    tira(3, b(3, { n: RELOGIO, titulo: 'DEPOIS DE 12 H', cor: A, at: ini(3) }, [
      { barra: [[12, V, ''], [9, A, ''], [9, R, ''], [9, '#6b1118', '']], rot: 'CAINDO', at: na(3, 'cada hora') }]));
    tira(4, b(4, { n: CARNE, titulo: 'COM 26 HORAS', cor: R, tag: '26 H', at: ini(4) }, [{ cel: [
      { n: CERVO, lab: 'PEDAÇOS', val: '½', cor: R, borda: R, at: na(4, 'metade dos') }, { s: '+', at: na(4, 'e cada') },
      { n: CARNE, lab: 'CARNE DE CADA', val: '½', cor: R, borda: R, at: na(4, 'metade da') }] }]));
    tira(5, b(5, { n: RELOGIO, titulo: 'PEDAÇOS QUE SOBRAM', cor: R, at: ini(5) }, [
      { barra: [[100, V, 'TUDO']], rot: '12 H', at: ini(5) + 4 }, { barra: [[50, A, '½'], [50, 'transparent', '']], rot: '26 H', at: ini(5) + 10 },
      { barra: [[33, R, '⅓'], [67, 'transparent', '']], rot: '39 H', at: na(5, 'um terço') }]));
    Q.ficha(5, { n: FACA, lab: 'CORTE NOBRE', val: 'CAI ↓', cor: R, at: na(5, 'corte bom'), ate: fr(6, 0) });
    tira(6, b(6, { n: PODRE, titulo: 'APODRECEU', cor: R, at: ini(6) }, [{ cel: [
      { n: CERVO, lab: 'CORPO', val: 'PODRE', cor: R, at: na(6, 'apodreceu') }, { s: '→', at: na(6, 'a carne') },
      { n: PODRE, lab: 'CARNE', val: 'PODRE', cor: R, borda: R, at: na(6, 'podre') }] }]));
    tira(7, b(7, { n: CERVO, titulo: 'ATROPELADO', cor: A, at: ini(7) }, [{ cel: [
      { n: CERVO, lab: 'PEDAÇOS', val: '½', cor: A, borda: A, at: na(7, 'Metade') }, { s: '+', at: na(7, 'com carne') },
      { n: CARNE, lab: 'CARNE', val: 'PIOR', cor: R, borda: R, at: na(7, 'pior') }] }]));
    tira(8, b(8, { n: GANCHO, titulo: 'CHÃO × GANCHO', cor: V, at: ini(8) }, [{ cel: [
      { n: CARNE, lab: 'NO CHÃO', val: '×0,6', cor: R, at: na(8, 'gancho:') }, { s: '→', at: na(8, 'rende') },
      { n: GANCHO, lab: 'NO GANCHO', val: '×2,8', cor: V, at: na(8, 'rende') + 6 }, { s: '=', at: na(8, 'cinco') - 3 },
      { n: CARNE, lab: 'RENDE', val: '×4,7', cor: V, borda: V, at: na(8, 'cinco') }] , max: 200 }]));
    Q.receita(9, { ing: [[TABUA, 2, 'TÁBUAS'], [PREGO, 2, 'PREGOS'], [GANCHO, 1, 'GANCHO']], res: GANCHO, nome: 'GANCHO DE<br>AÇOUGUEIRO',
      req: ['MARTELO', 'CARPINTARIA 3'], at: na(9, 'Carpintaria'), ate: fr(10, 0) });
    b(10, { n: CERVO, titulo: 'REGRA', cor: V, at: ini(10) }, [{ frase: 'ESQUARTEJE ANTES DE 12 H', cor: V, at: na(10, 'no mesmo') }]);
  },
};
