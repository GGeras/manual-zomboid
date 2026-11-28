// EP 26 — Fome e Peso do Corpo (B42.22) — FINAL v5 (28/11): tabela das faixas de peso (cenas 5–7).
// T/END = voz do ElevenLabs (28/11), conferida com check_vo.py + silencedetect.
const LAB = 'PROJECT ZOMBOID · <b>FOME E PESO</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Apple", "Item_Cabbage", "Item_Carrots", "Item_BerryBlue", "Item_Butter", "Item_Lard", "Item_VegetableOil", "Item_Chocolate", "Item_Icecream", "Item_Cheese", "Item_Bacon", "Item_Steak", "Item_Pot_Forged_Stew"],
  OFF: 1.3,
  luz: { padrao: 'interior-tarde', 11: 'exterior-dia' },
  T: [0.0, 5.17, 16.99, 25.92, 28.59, 34.37, 42.81, 55.77, 66.7, 72.84, 79.53, 82.99, 87.38, 93.51], END: 100.69,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10, lab: LAB }, { at: 11, lab: LAB }, { at: 12, lab: LAB }, { at: 13 }],
  titles: [
    { i: 0, a: "Sem fome", b: "e magro?", col: 'yellow', aSize: 110, size: 128 },
    { i: 1, a: "Fome é", b: "um moodle", aSize: 110, size: 128 },
    { i: 2, a: "Peso é", b: "caloria", col: 'yellow', aSize: 110, size: 128 },
    { i: 3, a: "Fruta e", b: "legume", col: 'green', aSize: 110, size: 128 },
    { i: 4, a: "Estes", b: "engordam", col: 'yellow', aSize: 110, size: 128 },
    { i: 5, a: "Faixas", b: "de peso", col: 'green', aSize: 110, size: 128 },
    { i: 6, a: "Magro", b: "demais", aSize: 110, size: 128 },
    { i: 7, a: "Pesado", b: "demais", aSize: 110, size: 128 },
    { i: 8, a: "Na", b: "prática", col: 'green', aSize: 110, size: 128 },
    { i: 9, a: "Cozinhar", b: "compensa", col: 'green', aSize: 110, size: 128 },
    { i: 10, a: "Carne crua?", b: "Não", aSize: 110, size: 128 },
    { i: 11, a: "No inverno", b: "gasta mais", col: 'yellow', aSize: 110, size: 110 },
    { i: 12, a: "Modo", b: "Apocalipse", aSize: 110, size: 110 },
    { i: 13, a: "Duas", b: "contas", col: 'green', aSize: 110, size: 128 }
  ],
  extras(H) {
    const { F, C, M } = H;
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? F[i + 1] : window.__VO_END) - F[i]));
    const G = '#8fe04a', Y = '#ffb020', R = '#ff3d55', B = '#efe5cf';
    // chip centralizado; end = quadro em que some
    const tag = (k, txt, col, a, b, top = 580) => { const id = H.chip(k, txt, P(k, a), `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;white-space:nowrap;text-align:center;top:${top}px;color:${col};font:800 40px/1.15 var(--mono);padding:16px 28px;border-color:${col}`); if (b != null) M.hide('#' + id, P(k, b)); };
    H.el('style', null, '.moodle{left:840px;width:150px;height:150px}.mtag{left:805px;width:220px;font-size:20px;line-height:1.1;margin-top:18px;white-space:nowrap;text-align:center}', document.head);
    // fileira de itens: [ícone, rótulo, fração da fala]
    const row = (k, list, top = 580, end = null) => H.items(k, list.map(([n, t, a]) => [n, t, P(k, a)]), { top, size: 150, gap: 26, off: end == null ? null : P(k, end) });

    // 0 gancho
    H.moodle(0, 'pz:Status_Hunger', 'FOME', P(0, .06), false, P(0, .46), 580);
    tag(0, 'FOME: ZERADA ✓', G, .46, null);
    tag(0, 'PESO: CAINDO ↓', R, .72, null, 690);
    // 1 fome
    H.moodle(1, 'pz:Status_Hunger', 'FOME', P(1, .24), false, null, 580);
    tag(1, 'DUAS CONTAS', B, .02, .30, 830);
    tag(1, 'FOME LEVE', Y, .46, .56, 830);
    tag(1, 'FOME', Y, .56, .63, 830);
    tag(1, 'FOME INTENSA', R, .63, .71, 830);
    tag(1, 'MORRENDO DE FOME', R, .71, .85, 830);
    tag(1, 'TIRA SUAS FORÇAS', R, .85, null, 830);
    // 2 calorias
    row(2, [['Item_Butter', 'MANTEIGA', .06], ['Item_Apple', 'FRUTA', .14], ['Item_Chocolate', 'CHOCOLATE', .22], ['Item_Cabbage', 'LEGUME', .30]]);
    tag(2, 'CALORIA = ENERGIA', Y, .22, .52, 800);
    tag(2, '"DIETA BALANCEADA"', B, .56, null, 800);
    tag(2, 'GANHA OU PERDE PESO', R, .78, null, 910);
    // 3 fruta e legume
    row(3, [['Item_Apple', 'FRUTA', .02], ['Item_Carrots', 'LEGUME', .14], ['Item_BerryBlue', 'FRUTA', .26], ['Item_Cabbage', 'LEGUME', .38]]);
    tag(3, 'MATA A FOME ✓', G, .50, .72, 780);
    tag(3, 'SEM ENGORDAR ✓', G, .74, null, 780);
    // 4 engordam
    row(4, [['Item_Butter', 'MANTEIGA', .08], ['Item_Lard', 'BANHA', .19], ['Item_VegetableOil', 'ÓLEO', .30], ['Item_Chocolate', 'CHOCOLATE', .41]]);
    row(4, [['Item_Icecream', 'SORVETE', .52], ['Item_Cheese', 'QUEIJO', .64], ['Item_Bacon', 'CARNE', .76]], 780);
    tag(4, 'ENGORDAM ↑', Y, .86, null, 985);
    // 5–7 faixas de peso: tabela que se monta linha a linha (da mais magra para a mais pesada)
    const LIN = [['EMACIAÇÃO', '50 OU MENOS', R], ['MUITO ABAIXO DO PESO', '50 A 65', R], ['ABAIXO DO PESO', '65 A 75', Y], ['IDEAL', '75 A 85', G], ['ACIMA DO PESO', '85 A 100', Y], ['MUITO ACIMA DO PESO', '100 OU MAIS', R]];
    const INI = { 2: 70, 3: 80, 4: 95 };   // peso inicial só onde há fonte da 42.22 (pzfans)
    // linha n na cena k, entra na fração a; on = destacada
    const lin = (k, n, a, on, b = null) => { const [nome, faixa, col] = LIN[n], c = on ? col : '#a89f8c';
      const id = H.chip(k, `<span style="float:left">${nome}${INI[n] ? ` <small style="font-size:22px;color:#efe5cf">· INÍCIO ${INI[n]}</small>` : ''}</span><span style="float:right">${faixa} KG</span>`, P(k, a), `left:0;right:0;margin:0 auto;width:760px;box-sizing:border-box;top:${580 + n * 72}px;color:${c};border-color:${on ? col : '#55504a'};font:800 28px/1.1 var(--mono);padding:9px 16px;white-space:nowrap`); if (b != null) M.hide('#' + id, P(k, b)); };
    // 5 faixas: o ideal
    tag(5, 'PESO EM FAIXAS', B, .04, .26, 700);
    lin(5, 3, .28, true);
    tag(5, 'NENHUM TRAÇO DE PESO', G, .52, .76, 1030);
    tag(5, 'COMEÇO NORMAL: 80 KG', B, .78, null, 1030);
    // 6 magro
    lin(6, 3, 0, false); lin(6, 2, .10, true); lin(6, 1, .34, true); lin(6, 0, .56, true);
    tag(6, 'POUCA FORÇA', R, .74, .82, 1030); tag(6, 'POUCA RESISTÊNCIA', R, .82, .91, 1030); tag(6, 'MAIS LESÃO', R, .91, null, 1030);
    // 7 pesado
    [0, 1, 2, 3].forEach(n => lin(7, n, 0, false)); lin(7, 4, .08, true); lin(7, 5, .30, true);
    tag(7, 'CORRE MAIS DEVAGAR', R, .56, .70, 1030); tag(7, 'RESISTÊNCIA BAIXA', R, .70, .86, 1030); tag(7, 'MAIS LESÃO', R, .86, null, 1030);
    // 8 prática
    tag(8, 'MAGRO? ENGORDE', Y, .12, .60);
    row(8, [['Item_Butter', 'MANTEIGA', .24], ['Item_Chocolate', 'CHOCOLATE', .34], ['Item_Bacon', 'CARNE', .44]], 700, .60);
    tag(8, 'PESADO? ALIVIE', G, .62, null);
    row(8, [['Item_Apple', 'FRUTA', .74], ['Item_Carrots', 'LEGUME', .84]], 700);
    // 9 cozinhar
    row(9, [['Item_Pot_Forged_Stew', 'ENSOPADO', .08]], 580);
    tag(9, 'MAIS NUTRITIVA ✓', G, .30, .52, 800);
    tag(9, 'SEGURA A FOME ✓', G, .52, .76, 800);
    tag(9, 'MENOS INTOXICAÇÃO ✓', G, .76, null, 800);
    // 10 carne crua
    row(10, [['Item_Steak', 'CRUA ✗', .08]], 580);
    H.moodle(10, 'pz:Mood_Ill', 'MAL-ESTAR', P(10, .55), false, null, 580);
    // 11 inverno
    H.moodle(11, 'pz:Status_TemperatureLow', 'FRIO', P(11, .06), false, null, 580);
    tag(11, 'GASTA MAIS CALORIAS', Y, .22, .64, 800);
    tag(11, 'BEM ALIMENTADO ✓', G, .66, null, 800);
    // 12 modo
    tag(12, 'MODO APOCALIPSE', B, .12, null);
    tag(12, 'SISTEMA DE NUTRIÇÃO ✓', G, .34, null, 690);
    tag(12, 'DESLIGADO:', R, .62, null, 800);
    tag(12, 'PESO NÃO MUDA', R, .74, null, 910);
    // 13 fecho
    H.moodle(13, 'pz:Status_Hunger', 'FOME', P(13, .14), false, null, 580);
    tag(13, 'MOODLE = FOME', Y, .20, .42, 790);
    tag(13, 'CALORIA = PESO', G, .42, .68, 790);
    tag(13, 'SALVA E COMENTA', G, .68, .84, 790); tag(13, 'FALTA OU SOBRA?', Y, .84, null, 790);
  }
};
