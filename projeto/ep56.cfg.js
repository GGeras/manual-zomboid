// EP 56 — Podre vira minhoca (B42.22). Roteiro: roteiros/ep56-composta-minhoca.md (v2, tomadas aprovadas 18/12, Bruno).
// Fatos: comp-minhoca, cocho-podre, fome-cozida-velha-queimada, fome-podre-chance, cozinha-podre-rende, comp-podre, comp-tempo, comp-retirar,
// comp-planta, adubo-dose, comp-receita, pesca-minhoca, arm-isca-certa. Modais só pelo kit H.modal (Q.bloco / Q.receita): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>HORTA</b>';
const TXT = [
  "Comida podre não é lixo: faz nascer minhoca. Mas só com um detalhe.",
  "No cocho, o bicho não come.",
  "Comer mata pouca fome e pode intoxicar; panela pede Culinária sete.",
  "O lugar dele é a composteira: em duas semanas, vira composto.",
  "Pra tirar, leva um saco: cada saco tira dez por cento.",
  "Composto não mata a planta; fertilizante repetido pode matar.",
  "Sem composteira? Carpintaria três, tábua e prego: você faz.",
  "O detalhe: com duas minhocas frescas dentro, cada podre cria mais uma.",
  "Só não no inverno, com a composteira ao ar livre.",
  "Minhoca é isca: na vara e na armadilha de pássaro.",
  "Estragou? Composteira com duas minhocas. Manda pra quem joga fora.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.7, 0.4, 0.7, 0.4, 0.4, 0.4, 0.7, 0.4, 0.4, 0.7, 0.5],
  T: [0.0, 4.96, 7.47, 13.25, 18.29, 23.42, 27.95, 32.99, 38.39, 42.79, 48.65], END: 54.5,   // provisório: o previa.bat refaz com a voz
  PAL: [[0.07, 0.58, 0.88, 1.1, 1.29, 1.66, 1.85, 2.23, 3.12, 3.36, 3.48, 3.71, 3.94], [0.32, 0.62, 0.98, 1.11, 1.64, 1.73], [0.29, 0.65, 1.05, 1.45, 1.88, 2.05, 2.35, 3.38, 3.96, 4.2, 4.79], [0.31, 0.44, 0.94, 1.35, 1.42, 1.72, 2.62, 2.91, 3.18, 3.82, 4.12], [0.29, 0.5, 1.43, 1.85, 2.14, 2.79, 3.21, 3.54, 3.87, 3.88, 4.2], [0.45, 0.92, 0.99, 1.35, 1.54, 1.89, 2.79, 3.32, 3.65], [0.27, 0.54, 1.38, 2.74, 3.23, 3.72, 3.84, 4.19, 4.45], [0.42, 0.55, 2.01, 2.16, 2.43, 2.9, 3.2, 3.52, 3.83, 4.07, 4.46, 4.53], [0.44, 0.82, 1.02, 1.16, 1.97, 2.08, 2.31, 3.15, 3.41, 3.72], [0.3, 1.13, 1.34, 2.34, 2.6, 2.85, 3.12, 3.27, 3.97, 4.48], [0.36, 1.21, 1.99, 2.25, 2.36, 3.74, 4.22, 4.42, 4.58, 4.99]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'COMIDA PODRE', b: 'NÃO É LIXO', col: 'green', size: 100 },
    { i: 1, a: 'NO COCHO', b: 'O BICHO NÃO COME', col: 'red', size: 92 },
    { i: 2, a: 'COMER PODRE?', b: 'POUCA FOME', col: 'red', size: 100 },
    { i: 3, a: 'COMPOSTEIRA', b: '2 SEMANAS', col: 'green', size: 100 },
    { i: 4, a: 'TIRAR COMPOSTO', b: '10% POR SACO', col: 'bone', size: 92 },
    { i: 5, a: 'COMPOSTO NÃO MATA', b: 'FERTILIZANTE 2× MATA', col: 'red', size: 76 },
    { i: 6, a: 'FAÇA A SUA', b: 'CARPINTARIA 3', col: 'bone', size: 100 },
    { i: 7, a: 'O DETALHE', b: '2 MINHOCAS FRESCAS', col: 'green', size: 84 },
    { i: 8, a: 'INVERNO', b: 'AO AR LIVRE NÃO', col: 'red', size: 92 },
    { i: 9, a: 'MINHOCA', b: 'É ISCA', col: 'bone', size: 100 },
    { i: 10, a: 'ESTRAGOU?', b: 'COMPOSTEIRA', col: 'green', size: 100 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL && E.PAL[i] ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 30)); };
    const TOMATE = 'Item_TomatoRotten', MINHOCA = 'Item_Worm', BATATA = 'Item_PotatoRotten', COCHO = 'Item_FeedingTrough', MACA = 'Item_AppleRotten', FOME = 'Status_Hunger';
    const PANELA = 'Item_Saucepan', COMPOSTEIRA = 'ui-jogo/inventario/Container_Composter', SACO = 'Item_SandbagEmpty', COMPOSTO = 'Item_Compost', FERT = 'Item_TZ_IndieStoneNPK';
    const TABUA = 'Item_Plank', PREGO = 'Item_Nails', VARA = 'Item_FishingRod', GRAVETOS = 'Item_TrapStick';
    const b = (k, h, linhas) => { const p = linhas[0], a0 = p.cel ? p.cel[0].at : p.at; if (a0 != null && a0 - 4 > h.at) h.at = a0 - 4; return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia: o quadro entra 4 quadros antes do 1º elemento
    const fim = k => (k + 1 < NF ? fr(k + 1, 0) : null), tira = (k, id) => { const f = fim(k); if (f != null) esconde(id, f); };

    // T0 promessa com o "?" guardado até a T9
    tira(0, b(0, { n: TOMATE, titulo: 'COMIDA PODRE', cor: V, at: na(0, 'podre') }, [{ cel: [
      { n: TOMATE, lab: 'PODRE', val: 'LIXO?', cor: A, at: na(0, 'lixo') }, { s: '→', at: na(0, 'faz nascer') },
      { n: MINHOCA, lab: 'MINHOCA', val: '?', cor: V, borda: V, at: na(0, 'minhoca') }] }]));
    // T1 cocho
    tira(1, b(1, { n: COCHO, titulo: 'COCHO', cor: R, at: ini(1) }, [{ cel: [
      { n: BATATA, lab: 'PODRE', val: 'NINGUÉM COME', cor: R, borda: R, at: na(1, 'bicho') }], max: 460 }]));
    // T2 comer × panela: fresco inteiro × podre menos da metade, o risco e a Culinária 7 da panela
    tira(2, b(2, { n: FOME, titulo: 'PODRE: COMER OU COZINHAR?', cor: R, at: ini(2) }, [
      { barra: [[100, V, 'INTEIRA']], rot: 'FRESCA', n: 'Item_Apple', at: na(2, 'Comer') },
      { barra: [[45, R, ''], [55, 'transparent', '']], rot: 'PODRE', n: MACA, at: na(2, 'pouca') },
      { frase: 'E PODE INTOXICAR', cor: R, at: na(2, 'intoxicar') },
      { cel: [{ n: PANELA, lab: 'PANELA · CULINÁRIA', val: '7+', cor: A, borda: A, at: na(2, 'Culinária') }], max: 360 }]));
    // T3 composteira: 2 semanas (padrão Apocalipse)
    tira(3, b(3, { n: COMPOSTEIRA, titulo: 'COMPOSTEIRA', cor: V, tag: 'APOCALIPSE', at: ini(3) }, [
      { barra: [[14, V, '2 SEMANAS']], rot: 'VIRA COMPOSTO', n: TOMATE, at: na(3, 'duas semanas') }]));
    // T4 saco
    tira(4, b(4, { n: COMPOSTO, titulo: 'RETIRAR COMPOSTO', cor: A, at: ini(4) }, [{ cel: [
      { n: SACO, lab: 'SACO', at: na(4, 'saco:') }, { s: '=', at: na(4, 'cada saco') },
      { n: COMPOSTO, lab: 'POR SACO', val: '10%', cor: V, borda: V, at: na(4, 'dez') }] }]));
    // T5 nível A: composto ✓ × fertilizante 2× ✕
    tira(5, b(5, { n: COMPOSTO, titulo: 'COMPOSTO × FERTILIZANTE', cor: R, at: ini(5) }, [{ cel: [
      { n: COMPOSTO, lab: 'COMPOSTO ✓', val: 'NÃO MATA', cor: V, borda: V, at: na(5, 'Composto') }, { s: '×', at: na(5, 'fertilizante') },
      { n: FERT, lab: 'FERTILIZ. 2×', val: 'MATA', cor: R, borda: R, at: na(5, 'matar') }], max: 330 }]));
    // T6 receita da Composteira (Básica)
    Q.receita(6, { ing: [[TABUA, 4, 'TÁBUAS'], [PREGO, 4, 'PREGOS']], res: COMPOSTEIRA, nome: 'COMPOSTEIRA<br>(BÁSICA)',
      req: ['MARTELO', 'CARPINTARIA 3'], at: na(6, 'Carpintaria'), ate: fr(7, 0) });
    // T7 nível A: a resposta do gancho
    tira(7, b(7, { n: MINHOCA, titulo: 'O DETALHE', cor: V, tag: 'FRESCAS', at: ini(7) }, [
      { cel: [{ n: MINHOCA, lab: 'MINHOCAS', val: '2', cor: V, at: na(7, 'duas') }, { s: '+', at: na(7, 'cada') },
        { n: TOMATE, lab: 'PODRE', val: '1', at: na(7, 'podre cria') }, { s: '=', at: na(7, 'cria') },
        { n: MINHOCA, lab: 'NOVA', val: '+1', cor: V, borda: V, at: na(7, 'mais uma') }] },
      { cel: [{ n: MINHOCA, lab: 'DENTRO', val: '4', de: 2, ate: 4, fr: 40, cor: V, borda: V, at: na(7, 'mais uma') + 4 }], max: 300 }]));
    // T8 exceção
    tira(8, b(8, { n: 'Status_TemperatureLow', titulo: 'INVERNO', cor: R, at: ini(8) }, [{ frase: 'AO AR LIVRE: SEM MINHOCA NOVA', cor: R, at: na(8, 'ao ar') }]));
    // T9 isca
    tira(9, b(9, { n: MINHOCA, titulo: 'MINHOCA É ISCA', cor: A, at: ini(9) }, [{ cel: [
      { n: VARA, lab: 'VARA', at: na(9, 'vara') }, { s: '·', at: na(9, 'na armadilha') },
      { n: GRAVETOS, lab: 'GRAVETOS', at: na(9, 'armadilha') }], max: 300 }]));
    // T10 regra prática, sai antes do pedido
    esconde(b(10, { n: COMPOSTEIRA, titulo: 'REGRA', cor: V, at: ini(10) }, [{ frase: 'PODRE → COMPOSTEIRA + 2 MINHOCAS', cor: V, at: na(10, 'Composteira') }]), na(10, 'Manda'));
  },
};
