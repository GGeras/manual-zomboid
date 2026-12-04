// EP 33 — Cadáveres e Mau Cheiro (B42.22) — rascunho v2 (04/12): cenas à mão em ep33.js.
// T/END da voz do ElevenLabs (04/12, 68,4 s; check_vo.py + pausas). A prévia com voz provisória (previa-ep33.bat) sobrescreve: não rodar depois da voz real.
// Fatos: info-validada/cadaveres.md. W(i, 'trecho') = quadro em que a voz chega ao trecho (proporção de letras).
const LAB = 'PROJECT ZOMBOID · <b>CADÁVERES</b>';
const TXT = [
  "Os zumbis que você mata continuam te matando.",
  "É o cheiro: ficar muito tempo perto de cadáveres deixa o seu personagem doente.",
  "Começa com um mal-estar, vira náusea, depois doença e febre. Na febre a vida cai, e você pode morrer.",
  "Ela só começa com mais de cinco cadáveres por perto. Daí, quanto mais corpos e mais tempo ali, pior.",
  "O sinal de perigo são as moscas zumbindo.",
  "Aparece o moodle Mau Cheiro. Ele vai até Vapores Mortais: você não consegue respirar, saia daí.",
  "E com Mau Cheiro você nem consegue dormir.",
  "Arrasta o corpo para longe. Dá até pra jogar por cima da cerca ou pela janela.",
  "Com a pá, cava uma cova: cabem cinco corpos em cada uma.",
  "Ou queima: gasolina e uma fonte de fogo, longe da casa e com saco de areia por perto. O jogo diz que é melhor pras suas costas.",
  "Também dá com fogueira de três pedras: com ela apagada, coloque os mortos no mesmo quadrado e acenda.",
  "No chão sobra uma marca preta, que fica ali mesmo sem a fogueira. Pra tirar, é limpar as cinzas com vassoura ou pá.",
  "E máscara protege: de gás, respirador, cirúrgica ou de pó. A de gás precisa de filtro.",
  "Matou, limpou."
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_DustMask", "Item_GasMask", "Item_Lighter", "Item_Petrol", "Item_Respirator", "Item_Sandbag", "Item_Shovel", "Item_SurgicalMaskBlue"],
  OFF: 1.3,
  T: [0.0, 3.66, 8.46, 15.23, 21.79, 24.4, 30.25, 32.91, 37.06, 41.49, 48.18, 54.1, 60.9, 66.89], END: 68.9,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10, lab: LAB }, { at: 11, lab: LAB }, { at: 12, lab: LAB }, { at: 13 }],
  titles: [
    { i: 0, a: "O zumbi morto", b: "ainda mata", aSize: 96, size: 128 },
    { i: 1, a: "É o", b: "cheiro", aSize: 110, size: 128 },
    { i: 2, a: "Pode", b: "morrer", aSize: 110, size: 128 },
    { i: 3, a: "Mais de 5", b: "cadáveres", aSize: 96, size: 128 },
    { i: 4, a: "Moscas =", b: "perigo", aSize: 110, size: 128 },
    { i: 5, a: "Vapores", b: "mortais", aSize: 110, size: 128 },
    { i: 6, a: "Nem", b: "dormir", aSize: 110, size: 128 },
    { i: 7, a: "Arrasta", b: "pra longe", col: 'green', aSize: 110, size: 128 },
    { i: 8, a: "Cova:", b: "5 corpos", col: 'green', aSize: 110, size: 128 },
    { i: 9, a: "Ou", b: "queima", col: 'yellow', aSize: 110, size: 128 },
    { i: 10, a: "Fogueira:", b: "3 pedras", col: 'yellow', aSize: 110, size: 128 },
    { i: 11, a: "Marca", b: "no chão", aSize: 110, size: 128 },
    { i: 12, a: "Máscara", b: "protege", col: 'green', aSize: 110, size: 128 },
    { i: 13, a: "Matou,", b: "limpou", col: 'green', aSize: 110, size: 128 }
  ],
  extras(H) {
    const { F, C, M } = H;
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    const Y = '#ffb020', RD = '#ff3d55', G = '#8fe04a', B = '#efe5cf';
    H.el('style', null, '.moodle{left:760px;width:170px;height:170px}.mtag{left:700px;width:290px;font-size:30px;line-height:1.35;margin-top:40px}', document.head);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    const item = (k, n, t, at, off) => H.item(k, n, t, at, { left: k === 8 ? 700 : 425, top: 560, size: 220, off });
    H.moodle(0, 'pz:Mood_NoxiousSmell', "MAU CHEIRO", W(0, 'continuam'), false, null, 560);
    seq(1, [["PERTO DOS CORPOS", Y, W(1, 'ficar'), W(1, 'deixa')], ["MUITO TEMPO = DOENTE", RD, W(1, 'deixa'), null]]);
    // a doença sobe: um moodle por vez, com o nome do jogo (nomes-ptbr.md)
    seq(2, [["MAL-ESTAR", Y, W(2, 'mal-estar'), W(2, 'náusea')], ["NÁUSEA", Y, W(2, 'náusea'), W(2, 'doença')], ["DOENÇA", RD, W(2, 'doença'), W(2, 'febre')], ["FEBRE", RD, W(2, 'febre'), W(2, 'a vida')], ["A VIDA CAI", RD, W(2, 'a vida'), W(2, 'e você')], ["PODE MORRER", RD, W(2, 'e você'), null]]);
    H.moodle(2, 'pz:Mood_Ill', "DOENÇA", W(2, 'mal-estar'), false, null, 560);
    seq(3, [["ATÉ 5 CADÁVERES: NADA", G, W(3, 'Ela'), P(3, .27)], ["6 OU MAIS: ADOECE", RD, P(3, .27), W(3, 'quanto mais')], ["MAIS CORPOS = PIOR", Y, W(3, 'quanto mais'), W(3, 'e mais tempo')], ["MAIS TEMPO = PIOR", Y, W(3, 'e mais tempo'), null]]);
    seq(4, [["MOSCAS ZUMBINDO = PERIGO", RD, W(4, 'moscas'), null]]);
    seq(5, [["MAU CHEIRO", Y, W(5, 'Mau Cheiro'), P(5, .27)], ["ODOR HORRÍVEL", Y, P(5, .27), P(5, .38)], ["FEDOR INSUPORTÁVEL", RD, P(5, .38), W(5, 'Vapores')], ["VAPORES MORTAIS", RD, W(5, 'Vapores'), W(5, 'você não')], ["\"VOCÊ NÃO CONSEGUE RESPIRAR\"", RD, W(5, 'você não'), null]], 1420, 40);
    H.moodle(5, 'pz:Mood_NoxiousSmell', "MAU CHEIRO", W(5, 'Mau Cheiro'), false, null, 560);
    H.moodle(6, 'pz:Mood_NoxiousSmell', "MAU CHEIRO", W(6, 'Mau Cheiro'), false, null, 560);
    seq(6, [["SEM DORMIR ✗", RD, W(6, 'nem consegue'), null]]);
    seq(7, [["PEGAR CADÁVER", G, W(7, 'Arrasta'), W(7, 'Dá até')], ["JOGAR CADÁVER POR CIMA DA CERCA", Y, W(7, 'Dá até'), P(7, .73)], ["JOGAR CADÁVER PELA JANELA", Y, P(7, .73), null]], 1420, 34);
    item(8, 'Item_Shovel', 'PÁ', W(8, 'Com a pá'), W(8, 'cabem'));
    seq(8, [["CAVAR COVAS", G, W(8, 'cava'), W(8, 'cabem')], ["ENTERRAR CADÁVER (1/5)", B, W(8, 'cabem'), P(8, .66)], ["ENTERRAR CADÁVER (3/5)", B, P(8, .66), P(8, .78)], ["ENTERRAR CADÁVER (5/5)", G, P(8, .78), null]], 1420, 40);
    item(9, 'Item_Petrol', 'GASOLINA', W(9, 'gasolina'), W(9, 'e uma'));
    item(9, 'Item_Lighter', 'FOGO', W(9, 'e uma'), W(9, 'longe'));
    item(9, 'Item_Sandbag', 'AREIA PERTO', W(9, 'saco de areia'), null);
    seq(9, [["QUEIMAR CADÁVER", Y, W(9, 'queima'), W(9, 'longe')], ["LONGE DA CASA", G, W(9, 'longe'), W(9, 'O jogo')], ["\"MELHOR PARA SUAS COSTAS\"", B, W(9, 'O jogo'), null]], 1420, 40);
    seq(10, [["FOGUEIRA COM 3 PEDRAS", Y, W(10, 'fogueira'), W(10, 'com ela')], ["COLOCAR CADÁVER NA FOGUEIRA", G, W(10, 'com ela'), W(10, 'e acenda')], ["ACENDER FOGO", RD, W(10, 'e acenda'), null]], 1420, 34);
    seq(11, [["MARCA PRETA NO CHÃO", B, W(11, 'marca'), W(11, 'que fica')], ["FICA MESMO SEM A FOGUEIRA", Y, W(11, 'que fica'), W(11, 'Pra tirar')], ["LIMPAR CINZAS", G, W(11, 'Pra tirar'), W(11, 'com vassoura')], ["VASSOURA OU PÁ", G, W(11, 'com vassoura'), null]], 1420, 40);
    const masc = (n, t, frag, fim) => H.item(12, n, t, W(12, frag), { left: 425, top: 560, size: 220, off: fim ? W(12, fim) : undefined });
    masc('Item_GasMask', 'DE GÁS', 'de gás', 'respirador'); masc('Item_Respirator', 'RESPIRADOR', 'respirador', 'cirúrgica'); masc('Item_SurgicalMaskBlue', 'CIRÚRGICA', 'cirúrgica', 'ou de pó'); masc('Item_DustMask', 'DE PÓ', 'ou de pó', 'A de gás'); masc('Item_GasMask', 'COM FILTRO', 'A de gás');
    seq(12, [["MÁSCARA PROTEGE", G, W(12, 'máscara'), W(12, 'A de gás')], ["GÁS: PRECISA DE FILTRO", Y, W(12, 'A de gás'), null]]);
    seq(13, [["SALVA E COMENTA", G, P(13, .5), null]]);
  }
};
