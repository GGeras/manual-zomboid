// EP 37 — Costura (B42.22) — RASCUNHO v1 (05/12): cenas simples, voz provisória; T/END são do Piper e o previa.bat reaplica os tempos.
// Fatos: info-validada/costura.md. Número só os da tabela. W(i, 'trecho') = quadro em que a voz chega ao trecho.
const LAB = 'PROJECT ZOMBOID · <b>COSTURA</b>';
const TXT = [
  "Furou a jaqueta? Aquela parte fica sem defesa nenhuma.",
  "A defesa da roupa é a chance de o ataque não te ferir. As camadas somam, até cem.",
  "E mesmo quando a roupa segura, ela ainda pode furar.",
  "Para remendar você precisa de agulha, linha e um tecido limpo.",
  "O couro protege mais que o jeans, e o jeans mais que o pano.",
  "O remendo cresce com a sua Costura, até o nível dez.",
  "Remendar o furo deixa só a defesa do remendo. Acolchoar uma parte inteira soma com a da roupa.",
  "Com Costura oito e o tecido igual ao da roupa, o furo se fecha como novo.",
  "Mas só cabe um remendo por parte de cada peça.",
  "Qual peça você remendaria primeiro?"
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_JacketGreen", "Item_JacketLeatherBrown", "Item_BootsHiking", "Item_GlovesLeatherBrown", "Item_Needle", "Item_Thread", "Item_ClothStripsBundle", "Item_DenimStrips", "Item_LeatherStrips"],
  OFF: 1.3,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 4.84, 10.72, 16.06, 21.86, 26.14, 31.12, 38.39, 44.18, 47.66], END: 50.08,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9 }],
  titles: [
    { i: 0, a: "Furou:", b: "defesa 0", aSize: 110, size: 120 },
    { i: 1, a: "Defesa soma", b: "até 100", aSize: 110, size: 120, col: 'green' },
    { i: 2, a: "Segura e", b: "ainda fura", aSize: 110, size: 120, col: 'yellow' },
    { i: 3, a: "Agulha, linha", b: "e tecido", aSize: 110, size: 120, col: 'green' },
    { i: 4, a: "Couro > jeans", b: "> pano", aSize: 110, size: 120, col: 'green' },
    { i: 5, a: "Costura", b: "até 10", aSize: 110, size: 120, col: 'yellow' },
    { i: 6, a: "Remendar ou", b: "acolchoar", aSize: 110, size: 120 },
    { i: 7, a: "Costura 8:", b: "restaura", aSize: 110, size: 120, col: 'green' },
    { i: 8, a: "1 remendo", b: "por parte", aSize: 110, size: 120 },
    { i: 9, a: "Qual peça", b: "primeiro?", aSize: 110, size: 120, col: 'green' }
  ],
  extras(H) {
    const { F, C, M, el } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    const item = (k, nome, t, at, off) => H.item(k, nome, t, at, { left: 425, top: 560, size: 220, off });
    seq(0, [["PARTE FURADA: DEFESA 0", RD, W(0, 'Aquela'), null]], 1420, 40);
    seq(1, [["DEFESA = CHANCE DE NÃO FERIR", G, W(1, 'chance'), W(1, 'As camadas')], ["CAMADAS SOMAM ATÉ 100", Y, W(1, 'As camadas'), null]], 1420, 38);
    seq(2, [["ROUPA SEGURA, MAS PODE FURAR", Y, W(2, 'ainda'), null]], 1420, 40);
    seq(3, [["AGULHA · LINHA · TECIDO LIMPO", G, W(3, 'agulha'), null]], 1420, 38);
    item(3, 'Item_Needle', 'AGULHA', W(3, 'agulha'), W(3, 'linha'));
    item(3, 'Item_Thread', 'LINHA', W(3, 'linha'), W(3, 'tecido'));
    item(3, 'Item_ClothStripsBundle', 'TECIDO', W(3, 'tecido'), null);
    H.items(4, [["Item_LeatherStrips", "COURO", W(4, 'couro')], ["Item_DenimStrips", "JEANS", W(4, 'o jeans')], ["Item_ClothStripsBundle", "PANO", W(4, 'pano')]], { top: 560, size: 170, gap: 40 });
    seq(4, [["COURO > JEANS > PANO", G, W(4, 'O couro'), null]], 1420, 40);
    seq(5, [["REMENDO CRESCE COM COSTURA (ATÉ 10)", Y, W(5, 'cresce'), null]], 1420, 36);
    seq(6, [["REMENDAR FURO: SÓ O REMENDO", Y, W(6, 'Remendar'), W(6, 'Acolchoar')], ["ACOLCHOAR: SOMA COM A ROUPA", G, W(6, 'Acolchoar'), null]], 1420, 38);
    seq(7, [["COSTURA 8 + MESMO TECIDO", Y, W(7, 'Com Costura'), W(7, 'o furo')], ["TOTALMENTE RESTAURADO", G, W(7, 'o furo'), null]], 1420, 38);
    seq(8, [["UM REMENDO POR PARTE", RD, W(8, 'só cabe'), null]], 1420, 40);
    seq(9, [["COMENTA AÍ", G, P(9, .6), null]], 1420, 44);
  }
};
