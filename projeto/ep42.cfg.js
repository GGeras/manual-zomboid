// EP 42 — Armadura completa (B42.22) — RASCUNHO v1 (10/12/2026). Lugar: oficinaMetal() (nicho "Armaduras", escolha do Jose).
// Montado só das fontes atuais (roteiro v2, info-validada/armadura.md, canal/, APIs). Voz provisória (Piper): o previa.bat refaz T e END.
// Números só os da tabela de fatos.
const LAB = 'PROJECT ZOMBOID · <b>ARMADURA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Metal_Cuirass', 'Item_Helmet_Metal_Crude', 'Item_Gorget_Metal', 'Item_Vambrace', 'Item_Greave', 'Item_MetalSheetSmall', 'Item_Charcoal', 'Item_LeatherStrips', 'Item_BeltBuckle_Forged'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'exterior-dia' },
  T: [0.0, 3.66, 7.66, 15.93, 21.5, 27.72, 35.16, 40.31, 43.89, 48.97, 55.31, 61.02, 71.96, 79.85, 86.05, 91.09], END: 95.76,
  scenes: Array.from({ length: 16 }, (_, k) => ({ at: k, lab: k > 0 && k < 15 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'A MAIS CARA', b: 'PROTEGE IGUAL' },
    { i: 1, a: 'MORDIDA 80', b: 'ARRANHÃO 90', col: 'bone' },
    { i: 2, a: 'DE METAL', b: '8 CHAPAS', col: 'bone' },
    { i: 3, a: 'DE PLACAS', b: '12 CHAPAS', col: 'bone' },
    { i: 4, a: 'A DIFERENÇA', b: 'É NO CORPO', col: 'green' },
    { i: 5, a: 'PRECISA', b: 'APRENDER' },
    { i: 6, a: 'CAPACETE', b: '100 · 100', col: 'green' },
    { i: 7, a: 'GORJAL', b: '100 · 100', col: 'green' },
    { i: 8, a: 'BRAÇAL E CANELEIRA', b: '1 CHAPA', col: 'bone', aSize: 84 },
    { i: 9, a: 'COURO', b: '× METAL', col: 'bone' },
    { i: 10, a: 'VIRAR TANQUE?', b: 'NÃO' },
    { i: 11, a: 'DESCONFORTO', b: 'EXTREMO' },
    { i: 12, a: 'MELHOR NEGÓCIO', b: 'BRAÇAL', col: 'green' },
    { i: 13, a: 'CUIDADO', b: '2 PEÇAS' },
    { i: 14, a: 'UM TRAÇO', b: 'IGNORA', col: 'green' },
    { i: 15, a: 'TUDO OU', b: 'O QUE VALE?' }
  ],
  // modais: faixa de cima (y ≤ 1260); personagem na faixa de baixo (camOn sy .74)
  extras(H) {
    const { C } = H, I = (n, t, at) => [n, t, at];
    const centro = id => { const e = document.getElementById(id); e.style.left = '475px'; e.nextElementSibling.style.left = '445px'; };   // moodle no meio (direita = botões do app)
    // faixa livre entre o título (termina em 490 px) e a cabeça do personagem (≥ 1000 px): modais em 510–980
    const chip = (k, html, at, top) => H.chip(k, html, at, `left:230px;top:${top}px;width:620px;text-align:center`);
    const meio = (k, html, top = 830) => chip(k, html, Math.round((C(k) + C(k + 1)) / 2), top);
    // seq: chips em sequência no mesmo lugar (um sai quando o outro entra), espalhados pela fala k
    const seq = (k, top, list) => { const a = C(k), b = k + 1 < 16 ? C(k + 1) : H.VO_END, n = list.length; let prev = null;
      list.forEach((html, i) => { const at = Math.round(a + (b - a) * (i + 1) / (n + 1)); if (prev) H.M.hide('#' + prev, at); prev = chip(k, html, at, top); }); };
    const pan = (k, t, rows, at, top = 520) => H.panel(k, t, rows, at, { style: `left:190px;top:${top}px;width:700px`, gap: 45 });
    // 1: as duas armaduras, mesma defesa
    H.items(1, [I('Item_Metal_Cuirass', 'METAL', C(1)), I('Item_Metal_Cuirass', 'PLACAS', C(1) + 8)], { top: 520, size: 190, gap: 120 });
    chip(1, '<b>80</b> mordida · <b>90</b> arranhão', C(1) + 20, 800);
    // 2 e 3: receitas
    chip(2, 'Ferraria <b>6</b> · Costura <b>3</b>', C(2) + 10, 520);
    H.items(2, [I('Item_Charcoal', '17', C(2) + 30), I('Item_MetalSheetSmall', '8', C(2) + 55), I('Item_LeatherStrips', '6', C(2) + 80), I('Item_BeltBuckle_Forged', '4', C(2) + 100)], { top: 620, size: 170 });
    chip(3, 'Ferraria <b>8</b> · Costura <b>4</b>', C(3) + 10, 520);
    H.items(3, [I('Item_Charcoal', '25', C(3) + 30), I('Item_MetalSheetSmall', '12', C(3) + 50), I('Item_LeatherStrips', '6', C(3) + 60), I('Item_BeltBuckle_Forged', '4', C(3) + 70)], { top: 620, size: 170 });
    meio(3, '<b>+8</b> carvões · <b>+4</b> chapas', 850);
    // 4: corpo (placas × metal)
    pan(4, 'PLACAS × METAL', [['Corrida', '0,95 × 0,9'], ['Combate', '0,97 × 0,95'], ['Desconforto', '0,15 × 0,2']], C(4) + 20);
    meio(4, 'Mesmo peso: <b>4</b>', 860);
    // 5: aprender
    pan(5, 'SEM APRENDER', [['Armadura de Metal', 'Ferraria 9'], ['Armadura de Placas', 'Ferraria 10']], C(5) + 20);
    seq(5, 800, ['Receita a aprender', 'Sem ela: Ferraria <b>9</b> ou <b>10</b>']);
    // 6 a 8: peças
    H.item(6, 'Item_Helmet_Metal_Crude', 'CAPACETE', C(6) + 10, { left: 440, top: 520, size: 200 });
    meio(6, 'Ferraria <b>6</b> · <b>4</b> chapas', 830);
    H.item(7, 'Item_Gorget_Metal', 'GORJAL', C(7) + 10, { left: 440, top: 520, size: 200 });
    meio(7, 'Ferraria <b>6</b> · <b>2</b> chapas', 830);
    H.items(8, [I('Item_Vambrace', 'BRAÇAL', C(8) + 10), I('Item_Greave', 'CANELEIRA', C(8) + 18)], { top: 520, size: 180, gap: 120 });
    seq(8, 810, ['Ferraria <b>4</b> · Costura <b>2</b>', '<b>1</b> chapa · <b>2</b> tiras · <b>2</b> fivelas', '<b>3</b> carvões cada']);
    // 9: couro × metal
    pan(9, 'MORDIDA', [['Jaqueta de Pele', '10'], ['Armadura de Metal', '80']], C(9) + 20);
    meio(9, 'Metal: <b>8×</b> mais', 800);
    // 10 e 11: desconforto soma → Extremo
    centro(H.moodle(10, 'pz:Mood_Discomfort', 'DESCONFORTO', C(10) + 30, false, null, 540, 1));
    pan(11, 'SOMA DO DESCONFORTO', [['Placas', '0,15'], ['Capacete', '0,2'], ['Gorjal', '0,3'], ['2 Braçais + 2 Caneleiras', '0,2'], ['Total', '0,85', 'color:var(--red2)']], C(11) + 10);
    seq(11, 900, ['Acima de <b>0,8</b>: Extremo', '"Desconfortável e infeliz"', 'É o equilíbrio da armadura']);
    // 12: custo-benefício
    pan(12, 'BRAÇAL DE METAL', [['Chapas', '1'], ['Mordida · Arranhão', '80 · 90'], ['Desconforto', '0,05'], ['Corrida', 'não muda', 'color:var(--green)']], C(12) + 20);
    // 13: cuidado
    pan(13, 'CUIDADO', [['Gorjal: desconforto', '0,3', 'color:var(--red2)'], ['Caneleira: corrida', '0,9', 'color:var(--red2)']], C(13) + 10);
    // 14: traço
    H.item(14, 'trait_desensitized', 'TRAÇO', C(14) + 10, { left: 440, top: 520, size: 200 });
    meio(14, 'Dessensibilização', 800);
    seq(2, 850, ['Martelo de Bola', 'Pinça de Ferreiro', 'Agulha · Sovela']);
    meio(10, 'Cada peça soma', 760);
    seq(12, 880, ['<b>1</b> chapa = <b>80</b> de mordida', 'Quase nenhum desconforto']);
    meio(13, 'Gorjal: a que mais incomoda', 760);
    // 15: fecho
    seq(15, 560, ['Tudo de metal?', 'Ou só o que vale?', 'Comenta']);
  }
};
