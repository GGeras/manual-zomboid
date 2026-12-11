// EP 43 — Mochila (B42.22) — RASCUNHO v1 (11/12/2026). Lugar: casaDentro() (nicho "Interior da casa"), mesa grande na sala com as mochilas.
// Montado só das fontes atuais (roteiros/ep43-mochila.md, info-validada/mochila.md, carga.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>MOCHILA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_AliceBag', 'Item_Framepack_Large_2', 'Item_Garbagebag', 'Item_WaterBottle'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 5.86, 10.26, 15.13, 22.91, 30.1, 36.51, 41.18, 45.68, 49.98, 62.94, 74.15, 84.67, 92.54, 98.83, 107.64, 116.58, 127.8], END: 133.7,
  scenes: Array.from({ length: 18 }, (_, k) => ({ at: k, lab: k > 0 && k < 17 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'MESMA CARGA', b: 'PESA 3,6', col: 'green' },
    { i: 1, a: 'GUARDADA', b: 'PESA 20' },
    { i: 2, a: 'SÓ ALIVIA', b: 'EQUIPADA', col: 'bone' },
    { i: 3, a: 'A CONTA', b: 'DO JOGO', col: 'bone' },
    { i: 4, a: 'MILITAR', b: 'ALIVIA MAIS', col: 'green' },
    { i: 5, a: 'COM ARMAÇÃO', b: 'CARREGA MAIS', col: 'green' },
    { i: 6, a: 'CHEIA', b: 'MAIS QUE O DOBRO' },
    { i: 7, a: 'TODA MOCHILA', b: 'DEIXA LENTO', col: 'bone' },
    { i: 8, a: 'A TROCA', b: 'DA ARMAÇÃO', col: 'bone' },
    { i: 9, a: 'VOCÊ MESMO', b: 'FAZ', col: 'green' },
    { i: 10, a: 'PRECISA', b: 'APRENDER' },
    { i: 11, a: 'NO MEIO', b: 'TRILHA GRANDE', col: 'bone' },
    { i: 12, a: 'NÃO SÓ', b: 'AS COSTAS', col: 'green' },
    { i: 13, a: 'BORNAL', b: 'E COLETE', col: 'bone' },
    { i: 14, a: 'NÃO COMBINAM', b: 'CUIDADO' },
    { i: 15, a: 'SACO NA MÃO', b: 'PARA A VOLTA', col: 'bone' },
    { i: 16, a: 'ORGANIZADO', b: '+30%', col: 'green' },
    { i: 17, a: 'QUAL VAI', b: 'NAS COSTAS?' }
  ],
  // faixa livre entre o título (termina em 490 px) e a cabeça do personagem: modais em 510–980
  extras(H) {
    const { C } = H, I = (n, t, at) => [n, t, at], NF = 18;
    const fim = k => k + 1 < NF ? C(k + 1) : H.VO_END;
    const chip = (k, html, at, top) => H.chip(k, html, at, `left:230px;top:${top}px;width:620px;text-align:center`);
    const seq = (k, top, list) => { const a = C(k), b = fim(k), n = list.length; let prev = null;
      list.forEach((html, i) => { const at = Math.round(a + (b - a) * (i + 1) / (n + 1)); if (prev) H.M.hide('#' + prev, at); prev = chip(k, html, at, top); }); };
    const pan = (k, t, rows, at, top = 520) => H.panel(k, t, rows, at, { style: `left:190px;top:${top}px;width:700px`, gap: 45 });
    // ícone do jogo dentro do texto do modal (item 'Base.X' ou arquivo de assets/items): o espectador vê DO QUE se fala
    const ic = (n, sz = 64) => { const f = n.includes('.') ? ((window.PZ_ITENS || {})[n] || [n])[0] : n; return `<img src="./assets/items/${f}.png" style="width:${sz}px;height:${sz}px;vertical-align:middle;margin:-10px 14px -8px 0;image-rendering:pixelated">`; };
    const MIL = 'Base.Bag_ALICEpack', ARM = 'Base.Bag_CraftedFramepack_Large3', TRI = 'Base.Bag_BigHikingBag', BOR = 'Base.Bag_Satchel_Leather', COL = 'Base.Bag_ChestRig';
    const fila = (k, list, top, o = {}) => { const a = C(k) + (o.d ?? 10), passo = o.passo ?? 10; return H.items(k, list.map(([n, t], i) => I(n, t, a + i * passo)), Object.assign({ top, size: 150, gap: 18 }, o)); };
    // 0: a mesma carga, na mochila nas costas
    fila(0, [['Base.TinnedBeans', ''], ['Base.WaterBottle', ''], ['Base.Bandage', '']], 540, { size: 130, passo: 6 });
    chip(0, 'Carga <b>20</b> → <b style="color:var(--green)">3,6</b>', C(0) + 40, 740);
    // 1: guardada no inventário
    H.item(1, 'Base.Bag_ALICEpack', 'NO INVENTÁRIO', C(1) + 10, { left: 440, top: 520, size: 190 });
    chip(1, 'Carga <b style="color:var(--red2)">20</b>', C(1) + 40, 800);
    // 2: equipada = vestida ou na mão
    fila(2, [['Base.Bag_ALICEpack', 'VESTIDA ✓'], ['Base.Garbagebag', 'NA MÃO ✓']], 520, { size: 170, gap: 120, passo: 25 });
    chip(2, 'Guardada no inventário: <b style="color:var(--red2)">✗</b>', C(2) + 70, 800);
    // 3: a conta
    pan(3, 'MOCHILA EQUIPADA', [[ic('Base.TinnedBeans') + 'O que vai dentro', '− redução'], [ic(MIL) + 'A mochila em si', '30%']], C(3) + 15);
    // 4 e 5: as campeãs
    H.item(4, 'Base.Bag_ALICEpack', 'MOCHILA MILITAR', C(4) + 10, { left: 440, top: 520, size: 190 });
    seq(4, 800, ['Cabe <b>28</b>', 'Reduz <b style="color:var(--green)">85%</b>']);
    H.item(5, 'Base.Bag_CraftedFramepack_Large3', 'GRANDE COM ARMAÇÃO', C(5) + 10, { left: 440, top: 520, size: 190 });
    seq(5, 800, ['Cabe <b>35</b>', 'Reduz <b>75%</b>']);
    // 6: cheias no corpo
    pan(6, 'CHEIA, NO CORPO', [[ic(MIL) + 'Militar (28)', '4,8', 'color:var(--green)'], [ic(ARM) + 'Com Armação (35)', '9,95', 'color:var(--red2)']], C(6) + 15);
    // 7 e 8: lentidão (barra sem escala)
    pan(7, 'VELOCIDADE', [[ic(MIL, 56) + '<span style="display:inline-block;width:70px"></span>Vazia', '▮▮▮▮▮▮'], [ic(MIL, 56) + ic('Base.TinnedBeans', 56) + 'Cheia', '▮▮▮▮', 'color:var(--red2)']], C(7) + 15);
    pan(8, 'CHEIAS: QUEM PERDE MENOS', [[ic(MIL) + 'Militar', '▮▮▮▮'], [ic(ARM) + 'Com Armação', '▮▮▮▮▮', 'color:var(--green)']], C(8) + 15);
    // 9: receita
    chip(9, ic('Base.Hammer', 56) + 'Carpintaria <b>6</b> · ' + ic('Base.Needle', 56) + 'Costura <b>7</b>', C(9) + 10, 520);
    fila(9, [['Base.Plank', '2'], ['Base.Nails', '4'], ['Base.Hammer', ''], ['Base.Saw', '']], 610, { passo: 12, size: 130 });
    fila(9, [['Base.Leather_Crude_Large_Tan', '2'], ['Base.LeatherStrips', '8'], ['Base.Thread_Sinew', '8'], ['Base.Awl', '']], 800, { d: 70, passo: 12, size: 130 });
    // 10: aprender
    seq(10, 520, [ic('profession_tailor') + 'Alfaiate', ic('trait_tailor') + 'Costureiro', ic('Base.TailoringMag9') + 'Revista: Exploradores Alpinos', ic('Base.PackFrameLarge') + 'Pesquisar Receita']);
    H.item(10, 'Base.TailoringMag9', 'REVISTA', C(10) + 40, { left: 340, top: 640, size: 170 });
    H.item(10, 'Base.PackFrameLarge', 'ARMAÇÃO', C(10) + 60, { left: 570, top: 640, size: 170 });
    // 11: a do meio
    H.item(11, 'Base.Bag_BigHikingBag', 'GRANDE DE TRILHA', C(11) + 10, { left: 440, top: 520, size: 190 });
    seq(11, 800, ['Cabe <b>22</b> · reduz <b>80%</b>', ic(TRI, 56) + '<b>4,85</b> × ' + ic(MIL, 56) + '<b>4,8</b> cheias']);
    // 12 e 13: espaço no corpo
    fila(12, [['Base.Bag_ALICEpack', 'COSTAS'], ['Base.Bag_Satchel_Leather', 'TRANSVERSAL'], ['Base.Bag_ChestRig', 'PEITO']], 520, { size: 150, gap: 50, passo: 18 });
    chip(12, '+ as duas mãos', C(12) + 80, 760);
    pan(13, 'CABE · REDUZ', [[ic(BOR) + 'Bornal de Couro', '13 · 65%'], [ic(COL) + 'Colete de Carga', '5 · 85%', 'color:var(--green)']], C(13) + 15);
    // 14: não combinam
    pan(14, 'NÃO VAI JUNTO ✗', [[ic(COL, 56) + ic('Base.Bag_FannyPackFront', 56) + 'Pochete', '✗', 'color:var(--red2)'], [ic(COL, 56) + ic('Base.JacketLong_Black', 56) + 'Casaco de Couro', '✗', 'color:var(--red2)'], [ic(COL, 56) + ic('Base.Jacket_Padded', 56) + 'Jaqueta Acolchoada', '✗', 'color:var(--red2)'], [ic(MIL, 56) + ic('Base.Shoulderpad_Metal_L', 56) + 'Ombreira', '✗', 'color:var(--red2)']], C(14) + 15);
    // 15: saco na mão
    H.item(15, 'Base.Garbagebag', 'SACO DE LIXO', C(15) + 10, { left: 440, top: 520, size: 180 });
    seq(15, 790, ['Cabe <b>20</b> · reduz <b>50%</b>', ic('Base.BaseballBat', 56) + 'Golpe <b style="color:var(--red2)">5%</b> mais lento']);
    // 16: Organizado
    fila(16, [['trait_organized', 'ORGANIZADO'], ['trait_disorganized', 'DESORGANIZADO']], 520, { size: 160, gap: 120, passo: 30 });
    seq(16, 790, [ic(MIL, 56) + 'Militar: <b>28</b> → <b style="color:var(--green)">36</b>', ic('trait_disorganized', 56) + 'Desorganizado: <b style="color:var(--red2)">−30%</b>']);
    // 17: fecho
    fila(17, [['Base.Bag_ALICEpack', 'ALIVIAR'], ['Base.Bag_CraftedFramepack_Large3', 'CARREGAR'], ['Base.Bag_BigHikingBag', 'NO MEIO']], 540, { size: 150, gap: 50, passo: 14 });
    chip(17, 'Comenta', C(17) + 60, 780);
  }
};
