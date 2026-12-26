// EP 68 — Conserva que nasce podre (B42.22). Roteiro: roteiros/ep68-conserva-podre.md (v2, 25/12).
// Fatos (info-validada): cons-idade-herda, cons-vegetais, cons-podre, cons-idade-podre, cons-cozido, cons-idade-conta, cons-geladeira, cons-quantidade, cons-receita, cons-sem-fogo, cons-fogo-tempo, cons-soma, cons-tampa, cons-xp, cons-aprender, cons-abrir.
// Modais só pelo kit (Q.bloco): entram na palavra e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>CONSERVA</b>';
const TXT = [
  "Essa conserva nasceu podre. E o tomate que entrou nela não estava.",
  "Primeiro: tomate fica fresco por quatro dias. Depois vira Não Fresco, e só apodrece no dia doze.",
  "Até lá, a receita da conserva aceita o tomate. Ela só recusa vegetal podre.",
  "Só que o pote herda a idade do tomate.",
  "Tomate de dois dias gastou metade do prazo de fresco. O pote nasce com metade gasta.",
  "Tomate de oito dias gastou esse prazo duas vezes. É o limite do pote: ele nasce podre.",
  "E cozinhar não zera a idade. O prazo aumenta, mas a parte gasta cresce junto.",
  "Segue o Manual: no próximo, o ovo que nunca vira pintinho.",
  "Com tomate colhido na hora, o pote cozido fica fresco até setecentos e trinta dias.",
  "Com tomate de dois dias, sobram trezentos e quarenta. Cada dia de tomate parado tira cento e noventa e cinco do pote.",
  "Vai fazer só amanhã? Guarde o tomate na geladeira ligada: ele envelhece cinco vezes mais devagar.",
  "Resumindo: faça a conserva no dia da colheita.",
  "Quantos dias tem o tomate do seu pote?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // horta no verão (P20): camiseta clara, jardineira, botas de trabalho e chapéu de palha, com terra; sem mochila
  visual: { itens: ['Tshirt_DefaultTEXTURE_TINT', 'Dungarees', 'Shoes_WorkBoots', 'Hat_StrawHat'], gasto: { sujeira: .3 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.12 },
  OFF: 0.1, cauda: 36,
  pausas: [1.1, 0.7, 1.1, 0.7, 0.7, 1.1, 0.7, 1.1, 0.7, 1.1, 1.1, 0.7, 0.1],
  T: [0.0, 5.05, 13.49, 19.61, 22.56, 28.79, 35.41, 40.58, 45.09, 50.17, 57.76, 65.0, 68.25], END: 70.73,
  PAL: [[0, 0.22, 0.82, 1.1, 1.82, 2.16, 2.24, 2.56, 2.68, 2.92, 3.16, 3.32], [0.41, 1.15, 1.65, 1.91, 2.39, 2.59, 3.01, 3.75, 4.11, 4.53, 4.71, 5.49, 5.59, 5.75, 6.25, 6.45, 6.69], [0.41, 0.59, 1.11, 1.19, 1.55, 1.67, 2.19, 2.57, 2.69, 3.41, 3.57, 3.85, 4.36, 4.81], [0.41, 0.57, 0.69, 0.83, 1.31, 1.69, 1.79, 2.03, 2.19], [0.41, 0.7, 0.86, 1.12, 1.5, 1.9, 2.32, 2.54, 2.84, 2.96, 3.66, 3.8, 4.12, 4.48, 4.62, 5.06], [0.41, 0.69, 0.87, 1.27, 1.59, 2.03, 2.17, 2.53, 2.85, 3.65, 3.77, 3.83, 4.09, 4.27, 4.95, 5.05, 5.45], [0.41, 0.49, 0.93, 1.15, 1.51, 1.65, 2.29, 2.35, 2.61, 3.33, 3.43, 3.55, 3.81, 4.23, 4.69], [0.34, 0.7, 0.8, 1.34, 1.46, 1.86, 2.32, 2.5, 2.66, 2.98, 3.3], [0.41, 0.49, 0.83, 1.19, 1.35, 1.93, 1.97, 2.19, 2.61, 2.83, 3.25, 3.77, 4.29, 4.29, 4.29], [0.31, 0.49, 0.87, 1.01, 1.29, 1.67, 2.27, 2.68, 2.77, 3.47, 3.77, 4.05, 4.15, 4.49, 5.03, 5.12, 5.46, 5.65, 5.87, 5.87, 5.87, 6.47], [0.42, 0.48, 0.72, 0.88, 1.56, 1.82, 1.84, 2.18, 2.3, 2.72, 3.52, 3.6, 4.04, 4.48, 4.86, 5.1], [0.41, 1.24, 1.5, 1.6, 2.1, 2.2, 2.46, 2.6], [0.37, 0.67, 0.87, 1.07, 1.15, 1.47, 1.59, 1.73]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'ESSA CONSERVA', b: 'NASCEU PODRE', col: 'red', size: 92 },
    { i: 1, a: 'O PRAZO', b: 'DO TOMATE', col: 'yellow', size: 104 },
    { i: 2, a: 'A RECEITA', b: 'ACEITA', col: 'green', size: 104 },
    { i: 3, a: 'O POTE HERDA', b: 'A IDADE', col: 'red', size: 96 },
    { i: 4, a: 'METADE NO', b: 'TOMATE E POTE', col: 'yellow', size: 92 },
    { i: 5, a: 'OITO DIAS:', b: 'NASCE PODRE', col: 'red', size: 100 },
    { i: 6, a: 'COZINHAR', b: 'NÃO ZERA', col: 'red', size: 104 },
    { i: 7, a: 'O PRÓXIMO', b: 'É O OVO', col: 'yellow', size: 104 },
    { i: 8, a: 'COLHEU', b: 'GUARDOU', col: 'green', size: 104 },
    { i: 9, a: 'CADA DIA', b: 'CUSTA CARO', col: 'red', size: 104 },
    { i: 10, a: 'SÓ AMANHÃ?', b: 'GELADEIRA', col: 'green', size: 96 },
    { i: 11, a: 'NO DIA DA', b: 'COLHEITA', col: 'green', size: 104 },
    { i: 12, a: 'QUANTOS DIAS', b: 'TEM O SEU?', col: 'yellow', size: 96 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const TM = 'Item_Tomato', PO = 'Item_JarBrown', RP = 'Item_CabbageRotten', OV = 'Item_Egg', AL = 'Item_AlarmClock';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); if (k + 1 < NF) esconde(id, fr(k + 1, 0)); return id; };
    // notas laterais: o que a voz e a modal não dizem; saem no corte
    const nota = (k, titulo, cor, itens, at) => Q.notas(k, { titulo, cor, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, 'POR POTE', A, [[TM, 'TOMATE', '4 UNIDADES', B], ['Item_Cabbage', 'REPOLHO', '2 UNIDADES', B]], na(0, 'tomate'));
    nota(1, 'FRESCO POR', A, [['Item_Cabbage', 'REPOLHO', '2 DIAS', R], ['Item_Radish', 'RABANETE', '3 DIAS', A], ['Item_Carrots', 'CENOURA', '6 DIAS', V], ['Item_Potato', 'BATATA', '28 DIAS', V]], na(1, 'fresco'));
    nota(2, 'TAMBÉM VAI', A, [['Item_Vinegar', 'VINAGRE E SAL'], ['Item_WaterDrop', 'ÁGUA', '0,5 L', B], ['Item_KnifeChopping', 'FACA OU CUTELO', 'NÃO SOME', V]], na(2, 'receita'));
    nota(3, 'IDADES MISTAS', A, [[TM, 'VALE A IDADE', 'DO 1º USADO', A], [PO, 'CALORIAS E FOME', 'SOMAM TODOS', V]], na(3, 'Só'));
    nota(4, 'SEM COZINHAR', A, [[PO, 'POTE FRESCO', '30 DIAS', V], [PO, 'POTE PODRE', 'EM 60 DIAS', R]], na(4, 'fresco'));
    nota(5, 'NASCE PODRE COM', A, [['Item_Radish', 'RABANETE', '6 DIAS', R], ['Item_Potato', 'BATATA', '56 DIAS', R]], na(5, 'dias'));
    nota(6, 'NO FOGO', A, [[PO, 'FICA PRONTO', 'EM 60 MIN', V], [PO, 'QUEIMA', 'EM 120 MIN', R]], na(6, 'cozinhar'));
    nota(7, 'CADA PREPARO', A, [[null, 'DÁ EXPERIÊNCIA', 'DE CULINÁRIA', V], ['Item_JarLid', 'PODE GASTAR', 'A TAMPA', A]], na(7, 'Segue'));
    nota(8, 'MAIS PRAZO', A, [[PO, 'PODRE SÓ EM', '1.560 DIAS', V], ['ui-jogo/inventario/Container_Fridge', 'FRESCO, GELADEIRA', '3.650 DIAS', V]], na(8, 'hora'));
    nota(9, 'CADA DIA TIRA', R, [['Item_Cabbage', 'REPOLHO', '390 DIAS', R], ['Item_Potato', 'BATATA', 'CERCA DE 28', A]], na(9, 'Cada'));
    nota(10, 'COM ENERGIA', A, [[TM, 'TOMATE FRESCO', '20 DIAS', V], ['Item_TomatoRotten', 'TOMATE PODRE', 'EM 60 DIAS', R]], na(10, 'geladeira'));
    nota(11, 'APRENDER', A, [['profession_chef2', 'CHEF E FAZENDEIRO', 'JÁ SABEM', V], [null, 'SOZINHO, EM', 'CULINÁRIA 8', A]], na(11, 'Resumindo'));
    nota(12, 'POTE ABERTO', A, [['Item_CannedTomatoOpen', 'FICA FRESCO', '2 DIAS', V], ['Item_CannedTomatoOpen', 'APODRECE', 'EM 4 DIAS', R]], na(12, 'Quantos'));

    // T0 gancho (A): pote podre × tomate não podre
    b(0, { n: PO, titulo: 'CONSERVA DE TOMATE', cor: R, at: ini(0) + 4 }, [{ lados: [{ certo: false, n: PO, lab: 'POTE', val: 'PODRE', faixa: 'NA MÃO', at: na(0, 'podre') }, { certo: true, n: TM, lab: 'TOMATE', val: 'NÃO PODRE', faixa: 'NA MESA', at: na(0, 'tomate') }] }]);
    // T1 (B): barra do tomate, 12 partes
    b(1, { n: TM, titulo: 'TOMATE FORA DA GELADEIRA', cor: A, at: na(1, 'quatro') }, [
      { barra: [[4, V, 'FRESCO 4']], rot: 'FRESCO', n: TM, at: na(1, 'quatro') },
      { barra: [[8, A, 'NÃO FRESCO']], rot: 'DEPOIS', n: TM, at: na(1, 'dias') },
      { frase: 'PODRE NO DIA 12', cor: R, at: na(1, 'apodrece') }]);
    // T2 (B): o que entra
    b(2, { n: PO, titulo: 'ENTRA NO POTE?', cor: A, at: na(2, 'aceita') }, [{ lados: [{ certo: true, n: TM, lab: 'NÃO FRESCO', val: 'ENTRA', at: na(2, 'aceita') }, { certo: false, n: RP, lab: 'PODRE', val: 'NÃO ENTRA', at: na(2, 'Ela') }] }]);
    // T3 (B): a idade passa
    b(3, { n: PO, titulo: 'IDADE DO POTE', cor: A, at: na(3, 'que') }, [{ muda: [{ n: TM, lab: 'TOMATE', val: 'IDADE', at: na(3, 'que') }, { n: PO, lab: 'POTE', val: 'A MESMA', cor: A, at: na(3, 'herda') }] }]);
    // T4 (B): metade faz metade
    b(4, { n: TM, titulo: 'PRAZO DE FRESCO', cor: A, at: na(4, 'metade') }, [
      { barra: [[1, A, 'GASTA'], [1, V, '']], rot: 'TOMATE DE 2 DIAS', n: TM, at: na(4, 'metade') },
      { barra: [[1, A, 'GASTA'], [1, V, '']], rot: 'POTE', n: PO, at: na(4, 'pote') }]);
    // T5 (B): 8 dias, duas vezes
    b(5, { n: TM, titulo: 'TOMATE DE 8 DIAS', cor: R, at: na(5, 'gastou') }, [
      { barra: [[1, A, '1ª VEZ'], [1, 'rgba(0,0,0,0)', '']], rot: 'TOMATE', n: TM, at: na(5, 'gastou') },
      { barra: [[1, 'rgba(0,0,0,0)', ''], [1, A, '2ª VEZ']], rot: 'DE NOVO', n: TM, at: na(5, 'duas') },
      { barra: [[1, R, 'PODRE']], rot: 'POTE', n: PO, at: na(5, 'limite') }]);
    // T6 (A): sem escala
    b(6, { n: PO, titulo: 'O FOGO NÃO ZERA A IDADE', cor: R, at: na(6, 'zera') }, [
      { barra: [[1, R, ''], [3, '#4a4a4a', ''], [4, 'rgba(0,0,0,0)', '']], rot: 'SEM FOGO', at: na(6, 'zera') },
      { barra: [[2, R, ''], [6, V, '']], rot: 'COM FOGO', at: na(6, 'aumenta') }]);
    // T7 (B): o próximo
    b(7, { n: OV, titulo: 'COMIDA QUE NÃO ACABA', cor: A, at: na(7, 'ovo') }, [{ frase: 'O OVO QUE NUNCA VIRA PINTINHO', cor: A, at: na(7, 'ovo') }]);
    // T8 (B): 730
    b(8, { n: PO, titulo: 'POTE COZIDO: QUANTO DURA', cor: V, at: na(8, 'cozido') }, [{ conta: [{ n: TM, lab: 'COLHIDO HOJE', de: 0, ate: 730, un: 'DIAS', cor: V, fr: 20, at: na(8, 'setecentos') }] }]);
    // T9 (B): 340 e −195
    b(9, { n: PO, titulo: 'POTE COZIDO: QUANTO DURA', cor: A, at: na(9, 'Com') }, [{ conta: [{ n: TM, lab: 'HOJE', de: 730, ate: 730, cor: V, at: na(9, 'tomate'), derivado: 'prazo do pote colhido hoje, dito na tomada anterior' }, { n: TM, lab: '2 DIAS', de: 730, ate: 340, cor: A, fr: 20, at: na(9, 'trezentos') }] }, { frase: 'CADA DIA PARADO: −195', cor: R, at: na(9, 'cento') }]);
    // T10 (B): geladeira
    b(10, { n: TM, titulo: 'TOMATE GUARDADO', cor: A, at: na(10, 'amanhã') }, [{ lados: [{ certo: false, n: TM, lab: 'FORA', val: 'NORMAL', faixa: 'BANCADA', at: na(10, 'amanhã') }, { certo: true, n: 'ui-jogo/inventario/Container_Fridge', lab: 'GELADEIRA', val: 'PRAZO 5×', faixa: 'LIGADA', at: na(10, 'cinco') }] }]);
    // T11 (B): a regra
    b(11, { n: PO, titulo: 'RESUMO', cor: V, at: na(11, 'faça') }, [{ lista: [{ n: PO, txt: 'CONSERVA NO MESMO DIA', ok: true, at: na(11, 'faça') }, { n: TM, txt: 'TOMATE PARADO', ok: false, at: na(11, 'conserva') }] }]);
    // T12: sem modal embaixo (a pergunta fica com o personagem)
  },
};
