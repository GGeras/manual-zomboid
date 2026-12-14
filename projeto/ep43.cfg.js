// EP 43 — Mochila (B42.22) — RASCUNHO v1 (11/12/2026). Lugar: casaDentro() (nicho "Interior da casa"), mesa grande na sala com as mochilas.
// Montado só das fontes atuais (roteiros/ep43-mochila.md, info-validada/mochila.md, carga.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>MOCHILA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // revisão 14/12: o SOBREVIVENTE fixo saiu sem mochila (Jose); este episódio é sobre mochilas e veste a Grande de Trilha do jogo (troca em ep43.js)
  visual: { pack: ['M_hikingbag', 'bighikingbaggreen', '#8a6a48', 3.2] },
  itens: ['Item_AliceBag', 'Item_Framepack_Large_2', 'Item_Garbagebag', 'Item_WaterBottle'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 4.52, 7.46, 11.35, 16.16, 21.71, 25.99, 30.45, 34.1, 37.62, 47.1, 55.76, 64.03, 69.84, 75.18, 81.51, 89.77, 98.81], END: 106.0,
  scenes: Array.from({ length: 18 }, (_, k) => ({ at: k, lab: k > 0 && k < 17 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'MESMA CARGA', b: 'PESA 3,6', col: 'green' },
    { i: 1, a: 'GUARDADA', b: 'PESA 20' },
    { i: 2, a: 'SÓ ALIVIA', b: 'EQUIPADA', col: 'bone' },
    { i: 3, a: 'A CONTA', b: 'DO JOGO', col: 'bone' },
    { i: 4, a: 'MILITAR', b: 'ALIVIA MAIS', col: 'green' },
    { i: 5, a: 'COM ARMAÇÃO', b: 'CARREGA MAIS', col: 'green' },
    { i: 6, a: 'CHEIA PESA', b: 'MAIS QUE 2×' },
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
    const chip = (k, html, at, top, w = 620) => H.chip(k, html, at, `left:${540 - w / 2}px;top:${top}px;width:${w}px;text-align:center;white-space:nowrap`);
    const seq = (k, top, list) => { const a = C(k), b = fim(k), n = list.length; let prev = null;
      list.forEach((html, i) => { const at = Math.round(a + (b - a) * (i + 1) / (n + 1)); if (prev) H.M.hide('#' + prev, at); prev = chip(k, html, at, top); }); };
    const pan = (k, t, rows, at, top = 520, gap = 45) => H.panel(k, t, rows, at, { style: `left:190px;top:${top}px;width:700px`, gap });
    // ícone do jogo dentro do texto do modal (item 'Base.X' ou arquivo de assets/items): o espectador vê DO QUE se fala
    // ícones nos modais (refino 11/12): tamanho por uso — linha de painel 64, par comparado 52 (com "+"), chip 52; sempre centrados na linha
    if (!document.getElementById('ic43')) { const st = document.createElement('style'); st.id = 'ic43'; st.textContent = `
      .row{align-items:center;padding:10px 22px;gap:18px}.row span:first-child{display:flex;align-items:center}
      .ic43{display:inline-block;vertical-align:middle;image-rendering:pixelated;flex:none;margin-right:16px}
      .chip .ic43{margin:-12px 12px -12px 0}.chip .ic43.seg{margin-left:28px}
      .par43{display:inline-flex;align-items:center;margin-right:16px}.par43 .ic43{margin-right:0}.par43 i{font:800 26px/1 var(--mono);color:#c9bfa8;margin:0 6px;font-style:normal}
      .vaz43{display:inline-block;width:52px;flex:none}.pzitem b{padding:0 8px}`; document.head.appendChild(st); }
    const ic = (n, sz = 64, cls = '') => { const f = n.includes('.') ? ((window.PZ_ITENS || {})[n] || [n])[0] : n; return `<img class="ic43 ${cls}" src="./assets/items/${f}.png" style="width:${sz}px;height:${sz}px">`; };
    const par = (a, b, sz = 52) => `<span class="par43">${ic(a, sz)}<i>+</i>${b ? ic(b, sz) : '<span class="vaz43"></span>'}</span>`;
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
    pan(7, 'VELOCIDADE', [[par(MIL, null).replace('<i>+</i>', '<i style="visibility:hidden">+</i>') + 'Vazia', '▮▮▮▮▮▮'], [par(MIL, 'Base.TinnedBeans') + 'Cheia', '▮▮▮▮', 'color:var(--red2)']], C(7) + 15);
    pan(8, 'CHEIAS: QUEM PERDE MENOS', [[ic(MIL) + 'Militar', '▮▮▮▮'], [ic(ARM) + 'Com Armação', '▮▮▮▮▮', 'color:var(--green)']], C(8) + 15);
    // 9: receita
    chip(9, '<span style="font-size:29px;letter-spacing:1px">' + ic('Base.Hammer', 46) + 'Carpintaria <b>6</b>' + ic('Base.Needle', 46, 'seg') + 'Costura <b>7</b></span>', C(9) + 10, 520, 600);
    fila(9, [['Base.Plank', '2'], ['Base.Nails', '4'], ['Base.Hammer', ''], ['Base.Saw', '']], 610, { passo: 12, size: 130 });
    fila(9, [['Base.Leather_Crude_Large_Tan', '2'], ['Base.LeatherStrips', '8'], ['Base.Thread_Sinew', '8'], ['Base.Awl', '']], 800, { d: 70, passo: 12, size: 130 });
    // 10: aprender
    seq(10, 520, [ic('profession_tailor') + 'Alfaiate', ic('trait_tailor') + 'Costureiro', ic('Base.TailoringMag9') + 'Revista: Exploradores Alpinos', ic('Base.PackFrameLarge') + 'Pesquisar Receita']);
    H.item(10, 'Base.TailoringMag9', 'REVISTA', C(10) + 40, { left: 340, top: 640, size: 170 });
    H.item(10, 'Base.PackFrameLarge', 'ARMAÇÃO', C(10) + 60, { left: 570, top: 640, size: 170 });
    // 11: a do meio
    H.item(11, 'Base.Bag_BigHikingBag', 'GRANDE DE TRILHA', C(11) + 10, { left: 440, top: 520, size: 190 });
    seq(11, 800, ['Cabe <b>22</b> · reduz <b>80%</b>', ic(TRI, 52) + '<b>4,85</b> × ' + ic(MIL, 52, 'seg') + '<b>4,8</b> cheias']);
    // 12 e 13: espaço no corpo
    fila(12, [['Base.Bag_ALICEpack', 'COSTAS'], ['Base.Bag_Satchel_Leather', 'TRANSVERSAL'], ['Base.Bag_ChestRig', 'PEITO']], 520, { size: 172, gap: 36, passo: 18 });
    chip(12, '+ as duas mãos', C(12) + 80, 760);
    pan(13, 'CABE · REDUZ', [[ic(BOR) + 'Bornal de Couro', '13 · 65%'], [ic(COL) + 'Colete de Carga', '5 · 85%', 'color:var(--green)']], C(13) + 15);
    // 14: não combinam
    pan(14, 'NÃO VAI JUNTO ✗', [[par(COL, 'Base.Bag_FannyPackFront') + 'Pochete', '✗', 'color:var(--red2)'], [par(COL, 'Base.JacketLong_Black') + 'Casaco de Couro', '✗', 'color:var(--red2)'], [par(COL, 'Base.Jacket_Padded') + 'Jaqueta Acolchoada', '✗', 'color:var(--red2)'], [par(MIL, 'Base.Shoulderpad_Metal_L') + 'Ombreira', '✗', 'color:var(--red2)']], C(14) + 15, 520, 28);
    // 15: saco na mão
    H.item(15, 'Base.Garbagebag', 'SACO DE LIXO', C(15) + 10, { left: 440, top: 520, size: 180 });
    seq(15, 790, ['Cabe <b>20</b> · reduz <b>50%</b>', ic('Base.BaseballBat', 52) + 'Golpe <b style="color:var(--red2)">5%</b> mais lento']);
    // 16: Organizado
    fila(16, [['trait_organized', 'ORGANIZADO'], ['trait_disorganized', 'DESORGANIZADO']], 520, { size: 160, gap: 120, passo: 30 });
    seq(16, 790, [ic(MIL, 52) + 'Militar: <b>28</b> → <b style="color:var(--green)">36</b>', ic('trait_disorganized', 52) + 'Desorganizado: <b style="color:var(--red2)">−30%</b>']);
    // 17: fecho
    fila(17, [['Base.Bag_ALICEpack', 'ALIVIAR'], ['Base.Bag_CraftedFramepack_Large3', 'CARREGAR'], ['Base.Bag_BigHikingBag', 'NO MEIO']], 540, { size: 150, gap: 50, passo: 14 });
    chip(17, 'Comenta', C(17) + 60, 780);
  }
};
