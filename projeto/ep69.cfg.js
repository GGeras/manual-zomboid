// EP 69 — O ovo que nunca vira pintinho (B42.22). Roteiro: roteiros/ep69-ovo-pintinho.md (v2).
// Fatos (info-validada): os do cabeçalho do roteiro. Modais só pelo kit (Q.bloco): entram na palavra e saem na fala seguinte.
const LAB = 'PROJECT ZOMBOID · <b>OVOS</b>';
const TXT = [
  "Esse ovo nunca vai virar pintinho. E o erro não foi da galinha.",
  "Primeiro: galinha bota até sem galo. Mas só choca o ovo fertilizado, de galinha que cruzou.",
  "O galo precisa ficar na mesma Zona de Criação da galinha. Você marca essa área no ícone Zoneamento.",
  "Um cruzamento vale catorze dias: todo ovo desse prazo sai fertilizado. Ovo botado antes continua comum.",
  "Quer conferir? Do sexto dia em diante, a descrição diz Fertilizado.",
  "Ninguém precisa chocar: no ninho, no chão ou com você, o tempo corre sozinho.",
  "Só que a geladeira ligada acaba com a fertilização em poucos minutos de jogo.",
  "Segue o Manual: no próximo, a horta de julho que morre em agosto.",
  "O freezer faz igual. E tirar não resolve: o ovo nunca mais vira pintinho.",
  "Então guarde o ovo de comer na geladeira. O de chocar fica fora: fertilizado não apodrece.",
  "Em vinte e um dias, o ovo choca e nasce o pintinho.",
  "Resumindo: para ter pintinho, deixe o galo na mesma zona e o ovo longe da geladeira.",
  "Quantos pintinhos você já gelou sem saber?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // trato das aves de manhã, no verão (P20): camisa xadrez, jeans e bota de borracha; sem chapéu, sem mochila
  visual: { itens: ['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_Wellies'], gasto: { sujeira: .2 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.07 },
  OFF: 0.1, cauda: 24,
  pausas: [0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.1],
  T: [0.0, 4.2, 10.95, 17.27, 24.36, 28.66, 34.37, 39.49, 44.89, 49.96, 56.45, 60.97, 66.79], END: 70.13,
  PAL: [[0.05, 0.46, 0.7, 1.01, 1.17, 1.57, 2.55, 2.75, 2.76, 3.02, 3.25, 3.35, 3.49], [0.34, 0.98, 1.38, 1.65, 2.09, 2.31, 2.98, 3.21, 3.31, 3.56, 3.78, 4.02, 5.32, 5.44, 5.9, 6.08], [0.31, 0.49, 0.92, 1.42, 1.74, 1.89, 2.18, 2.48, 2.54, 2.95, 3.14, 3.78, 4.19, 4.46, 4.73, 5.02, 5.2, 5.5], [0.3, 0.48, 1.1, 1.38, 1.75, 1.91, 2.21, 2.61, 3.02, 3.29, 3.47, 4.63, 5.05, 5.54, 5.91, 6.4], [0.29, 0.5, 1.38, 1.62, 1.84, 2.15, 2.17, 2.46, 2.64, 3.15, 3.3], [0.3, 0.64, 1.18, 2.05, 2.22, 2.67, 2.68, 2.91, 3.28, 3.35, 3.75, 3.99, 4.33, 4.68], [0.28, 0.64, 0.66, 0.89, 1.42, 1.77, 2.18, 2.4, 2.6, 3.46, 3.53, 3.8, 4.32, 4.56], [0.3, 0.7, 0.86, 1.45, 1.71, 2.67, 2.85, 3.24, 3.45, 3.81, 3.98, 4.25, 4.42], [0.34, 0.52, 0.85, 1.13, 1.54, 1.66, 2.06, 2.18, 2.65, 2.79, 3.13, 3.5, 3.69, 4.09], [0.47, 0.76, 1.02, 1.09, 1.55, 1.81, 2.08, 2.25, 3.27, 3.42, 3.56, 4.0, 4.32, 4.64, 5.46, 5.6], [0.3, 0.44, 0.82, 1.34, 1.59, 2.32, 2.58, 2.85, 3.14, 3.31, 3.42, 3.76], [0.3, 0.93, 1.23, 1.43, 2.15, 2.52, 2.78, 2.99, 3.2, 3.53, 4.08, 4.36, 4.49, 4.7, 4.96, 5.04], [0.42, 0.83, 1.54, 1.89, 2.1, 2.48, 2.72]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'ESSE OVO', b: 'NÃO VAI CHOCAR', col: 'red', size: 92 },
    { i: 1, a: 'SEM GALO', b: 'TEM OVO', col: 'yellow', size: 104 },
    { i: 2, a: 'GALO NA', b: 'MESMA ZONA', col: 'yellow', size: 100 },
    { i: 3, a: 'UM CRUZAMENTO', b: 'TEM PRAZO', col: 'green', size: 90 },
    { i: 4, a: 'COMO', b: 'CONFERIR', col: 'yellow', size: 104 },
    { i: 5, a: 'CHOCA', b: 'SOZINHO', col: 'green', size: 104 },
    { i: 6, a: 'A GELADEIRA', b: 'TIRA TUDO', col: 'red', size: 100 },
    { i: 7, a: 'O PRÓXIMO', b: 'É A HORTA', col: 'yellow', size: 104 },
    { i: 8, a: 'TIRAR', b: 'NÃO RESOLVE', col: 'red', size: 100 },
    { i: 9, a: 'SEPARE', b: 'OS OVOS', col: 'green', size: 104 },
    { i: 10, a: 'NASCEU O', b: 'PINTINHO', col: 'green', size: 104 },
    { i: 11, a: 'GALO PERTO', b: 'OVO FORA', col: 'green', size: 100 },
    { i: 12, a: 'QUANTOS VOCÊ', b: 'JÁ GELOU?', col: 'yellow', size: 96 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const OV = 'Item_Egg', GA = 'Item_Chicken_HenBrown', GL = 'Item_Chicken_RoosterBrown', PI = 'Item_Chicken_Chick', ZN = 'ui-jogo/hud/AnimalZone_On_128', GD = 'ui-jogo/inventario/Container_Fridge', FZ = 'ui-jogo/inventario/Container_Freezer', TU = 'Item_Haytuft';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); if (k + 1 < NF) esconde(id, fr(k + 1, 0)); return id; };
    // notas laterais: o que a voz e a modal não dizem; saem no corte
    const nota = (k, titulo, itens, at, cor = A) => Q.notas(k, { titulo, cor, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, 'OVO DE COMER', [[OV, 'CALORIAS', '63', B], [OV, 'FOME', '−7', V]], na(0, 'E o erro') - 15);
    nota(1, 'POSTURA', [[GA, 'CADA GALINHA', '1 OVO POR DIA', B], [GL, 'UM GALO ATENDE', 'VÁRIAS', V]], na(1, 'galo'));
    nota(2, 'ZONEAMENTO', [[ZN, 'O ÍCONE FICA', 'NO TOPO, À ESQ.', B], [ZN, 'ZONAS ENCOSTADAS', 'VALEM POR UMA', A]], na(2, 'galinha'));
    nota(3, 'NO COCHO', [[TU, 'VALE CAPIM', 'FENO OU GRAMA', V], [GA, 'TAMBÉM COME', 'INSETOS', B], ['Item_WaterDrop', 'ÁGUA', 'EM OUTRO COCHO', A]], na(3, 'catorze'));
    nota(4, 'NA DESCRIÇÃO', [[OV, 'MAIS DE', '126 HORAS', A], [OV, 'ANTES DISSO', 'SEM AVISO', R]], na(4, 'sexto dia'));
    nota(5, 'E TAMBÉM', [[OV, 'EM RECIPIENTE', 'CHOCA IGUAL', V], [PI, 'NO INVENTÁRIO', 'NASCE ITEM', B]], na(5, 'com você'));
    nota(6, 'NA GELADEIRA', [[GD, 'SEM ENERGIA', 'NÃO TIRA', V], ['Item_AlarmClock', 'VELOC. NORMAL', '~17 s REAIS', R]], na(6, 'ligada'));
    nota(7, 'SEM FERTILIZAÇÃO', [[OV, 'OVO GELADO', 'SÓ DE COMER', R], [OV, 'OVO ESQUENTADO', 'PERDE TAMBÉM', A]], na(7, 'Segue'));
    nota(8, 'AGORA É COMIDA', [[OV, 'COZINHA EM', '4 MIN', V], [OV, 'QUEIMA EM', '20 MIN', R], [OV, 'COMER CRU', 'PERIGOSO', A]], na(8, 'tirar'));
    nota(9, 'FORA DA GELADEIRA', [[OV, 'COMUM, FRESCO', '14 DIAS', V], [OV, 'COMUM, PODRE', '21 DIAS', R]], na(9, 'geladeira'));
    nota(10, 'PINTINHO', [[PI, 'VIRA ADULTO EM', '132 A 141 DIAS', B], [PI, 'PESA', '50 A 200 g', V]], na(10, 'dias'));
    nota(11, 'DENTRO DA ZONA', [[ZN, 'COCHO, GALINHEIRO', 'FICAM DENTRO', V], [ZN, 'MENOS DE 40 QUADR.', 'CRESCE MENOS', R]], na(11, 'zona'));
    nota(12, 'OVO DE PERU', [['Item_Egg_Turkey', 'CHOCA EM', '28 DIAS', B], ['Item_Egg_Turkey', 'PERUS CRUZAM', 'ABRIL E MAIO', A]], na(12, 'pintinhos'));

    b(0, { n: OV, titulo: 'ESSE OVO', cor: R, at: na(0, 'ovo') }, [{ cel: [{ n: OV, lab: 'OVO', at: na(0, 'ovo') }, { s: '✗', cor: R, at: na(0, 'nunca') }, { n: PI, lab: 'PINTINHO', at: na(0, 'vai') }], max: 340 }]);
    b(1, { n: OV, titulo: 'QUAL OVO CHOCA', cor: A, at: na(1, 'sem galo') }, [{ lados: [{ certo: false, n: GA, lab: 'SEM GALO', val: 'DE COMER', at: na(1, 'sem galo') }, { certo: true, n: GL, lab: 'FERTILIZADO', val: 'PINTINHO', at: na(1, 'fertilizado') }] }]);
    b(2, { n: ZN, titulo: 'ZONA DE CRIAÇÃO', cor: A, at: na(2, 'Zona de Criação') }, [{ cel: [{ n: GL, lab: 'GALO + GALINHA', val: 'MESMA ZONA', cor: V, at: na(2, 'Zona de Criação') }], max: 360 }, { frase: 'ÍCONE ZONEAMENTO → ADICIONAR ZONA', cor: B, fs: 30, at: na(2, 'marca') }]);
    b(3, { n: GL, titulo: '1 CRUZAMENTO', cor: V, at: na(3, 'cruzamento') }, [{ conta: [{ n: OV, lab: 'VALE', de: 0, ate: 14, un: 'DIAS', cor: V, fr: 22, at: na(3, 'catorze') }] }, { frase: 'BOTADO ANTES: COMUM', cor: R, at: na(3, 'fertilizado') }]);
    b(4, { n: OV, titulo: 'COMO CONFERIR', cor: A, at: na(4, 'sexto dia') }, [{ cel: [{ n: OV, lab: 'DO 6º DIA', val: 'EM DIANTE', cor: A, at: na(4, 'sexto dia') }], max: 360 }, { frase: 'DESCRIÇÃO: FERTILIZADO', cor: V, at: na(4, 'em diante') }]);
    b(5, { n: OV, titulo: 'ONDE CHOCA', cor: V, at: na(5, 'ninho') }, [{ cel: [{ n: OV, lab: 'NINHO', val: '✓', cor: V, at: na(5, 'ninho') }, { n: OV, lab: 'CHÃO', val: '✓', cor: V, at: na(5, 'chão') }, { n: OV, lab: 'COM VOCÊ', val: '✓', cor: V, at: na(5, 'com você') - 9 }], max: 300 }]);
    b(6, { n: GD, titulo: 'GELADEIRA LIGADA', cor: R, at: na(6, 'geladeira') }, [{ muda: [{ n: OV, lab: 'OVO', val: 'FERTILIZADO', at: na(6, 'geladeira') }, { n: OV, lab: 'OVO', val: 'SEM FERTILIZAÇÃO', cor: R, at: na(6, 'fertilização') }] }, { frase: 'POUCOS MINUTOS DE JOGO', cor: R, at: na(6, 'fertilização') + 8 }]);
    b(7, { n: 'Item_Potato', titulo: 'NOVA SÉRIE: RENDA O DOBRO', cor: A, at: na(7, 'Manual') }, [{ frase: 'A HORTA DE JULHO QUE MORRE EM AGOSTO', cor: A, fs: 34, at: na(7, 'próximo') }]);
    b(8, { n: FZ, titulo: 'FREEZER LIGADO: IGUAL', cor: R, at: na(8, 'freezer') }, [{ frase: 'TIROU → NÃO VOLTA', cor: R, at: na(8, 'resolve') }]);
    b(9, { n: OV, titulo: 'SEPARE OS OVOS', cor: V, at: na(9, 'comer') }, [{ lados: [{ certo: true, n: GD, lab: 'COMER', val: 'GELADEIRA', at: na(9, 'comer') }, { certo: true, n: PI, lab: 'CHOCAR', val: 'FORA DELA', at: na(9, 'chocar') }] }]);
    b(10, { n: PI, titulo: 'CHOCA SOZINHO', cor: V, at: na(10, 'vinte e um') }, [{ conta: [{ n: OV, lab: 'OVO FERTILIZADO', de: 0, ate: 21, un: 'DIAS', cor: V, fr: 22, at: na(10, 'vinte e um') }] }, { frase: 'NASCE O PINTINHO', cor: V, at: na(10, 'o ovo') }]);
    b(11, { n: PI, titulo: 'PINTINHO:', cor: V, at: na(11, 'pintinho') }, [{ lista: [{ n: GL, txt: 'GALO NA MESMA ZONA', ok: true, at: na(11, 'galo') }, { n: GD, txt: 'OVO LONGE DA GELADEIRA', ok: true, at: na(11, 'zona') }] }]);
    // T12: sem modal embaixo (a pergunta fica com a voz)
  },
};
