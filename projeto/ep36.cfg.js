// EP 36 — Armadilhas (B42.22) — RASCUNHO v2 (05/12): floresta com armadilhas do jogo, voz provisória; T/END são do Piper e o previa.bat reaplica os tempos.
// Fatos: info-validada/armadilhas.md. Número só os da tabela. W(i, 'trecho') = quadro em que a voz chega ao trecho.
const LAB = 'PROJECT ZOMBOID · <b>ARMADILHAS</b>';
const TXT = [
  "Sua armadilha só pega alguma coisa quando você vai embora.",
  "Cada animal só vem com a isca dele: coelho quer cenoura, esquilo quer manteiga de amendoim, rato quer queijo.",
  "E a isca tem que estar fresca: o repolho dura dois dias, a cenoura seis.",
  "Coelho, esquilo e guaxinim só caem das sete da noite às cinco da manhã.",
  "O lugar também manda: na mata a chance é bem maior do que na cidade.",
  "Subiu de nível em Armadilhas? Recolha e coloque de novo: vale o nível da hora em que você colocou.",
  "Capturou? A isca some. Coloque outra.",
  "E o bicho preso faz barulho: pode atrair zumbi.",
  "Qual armadilha você montaria primeiro?"
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Carrots", "Item_PeanutButter", "Item_Cheese", "Item_Cabbage", "Item_CabbageRotten", "Item_Rabbit", "Item_Squirrel", "Item_Mouse", "Item_Mousetrap"],
  OFF: 1.3,
  luz: { padrao: 'exterior-dia', 3: 'exterior-noite', 7: 'exterior-noite' },
  T: [0.0, 5.29, 14.51, 20.58, 26.74, 32.98, 40.21, 44.49, 48.4], END: 51.05,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8 }],
  titles: [
    { i: 0, a: "Armadilha:", b: "só longe", aSize: 110, size: 120 },
    { i: 1, a: "Isca certa", b: "por animal", aSize: 110, size: 120, col: 'green' },
    { i: 2, a: "Isca fresca:", b: "2 a 6 dias", aSize: 110, size: 120, col: 'yellow' },
    { i: 3, a: "Só à noite:", b: "19h às 5h", aSize: 110, size: 120 },
    { i: 4, a: "O lugar", b: "manda", aSize: 110, size: 120, col: 'green' },
    { i: 5, a: "Subiu", b: "nível?", aSize: 110, size: 120, col: 'yellow' },
    { i: 6, a: "Capturou:", b: "isca some", aSize: 110, size: 120 },
    { i: 7, a: "Preso faz", b: "barulho", aSize: 110, size: 120 },
    { i: 8, a: "Qual você", b: "monta?", aSize: 110, size: 120, col: 'green' }
  ],
  extras(H) {
    const { F, C, M, el } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    const item = (k, nome, t, at, off) => H.item(k, nome, t, at, { left: 400, top: 560, size: 270, off });
    seq(0, [["ARMADILHA COM ISCA", Y, W(0, 'só pega'), W(0, 'quando')], ["SÓ CAPTURA COM VOCÊ LONGE", RD, W(0, 'quando'), W(0, 'embora')], ["VOCÊ SAI, O BICHO VEM", G, W(0, 'embora'), null]], 1420, 40);
    item(1, 'Item_Carrots', 'COELHO: CENOURA', W(1, 'coelho'), W(1, 'esquilo'));
    item(1, 'Item_PeanutButter', 'ESQUILO: AMENDOIM', W(1, 'esquilo'), W(1, 'rato'));
    item(1, 'Item_Cheese', 'RATO: QUEIJO', W(1, 'rato'), null);
    item(2, 'Item_Cabbage', 'REPOLHO: 2 DIAS', W(2, 'repolho'), W(2, 'a cenoura'));
    item(2, 'Item_Carrots', 'CENOURA: 6 DIAS', W(2, 'a cenoura'), null);
    seq(2, [["ISCA SÓ FRESCA", Y, W(2, 'fresca'), null]], 1420, 40);
    seq(3, [["COELHO · ESQUILO · GUAXINIM: 19H–5H", Y, W(3, 'só caem'), W(3, 'às cinco')], ["DE DIA ELES NÃO CAEM", RD, W(3, 'às cinco'), null]], 1420, 36);
    seq(4, [["MATA RENDE MAIS", G, W(4, 'na mata'), W(4, 'do que')], ["CIDADE RENDE MENOS", RD, W(4, 'do que'), null]], 1420, 40);
    seq(5, [["SUBIU DE NÍVEL: RECOLOQUE", Y, W(5, 'Recolha'), W(5, 'vale')], ["VALE O NÍVEL DE QUANDO COLOCOU", G, W(5, 'vale'), null]], 1420, 36);
    seq(6, [["CAPTUROU: ISCA CONSUMIDA", RD, W(6, 'A isca'), W(6, 'Coloque')], ["COLOQUE OUTRA", G, W(6, 'Coloque'), null]], 1420, 40);
    seq(7, [["BICHO PRESO FAZ BARULHO", RD, W(7, 'faz barulho'), null]], 1420, 40);
    seq(8, [["COMENTA AÍ", G, P(8, .6), null]], 1420, 44);
  }
};
