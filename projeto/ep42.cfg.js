// EP 42 — Armadura completa (B42.22) — RASCUNHO v2 (10/12/2026). Lugar: oficinaMetal() (nicho "Armaduras", escolha do Jose).
// v2 (Jose): mais itens nos modais (ingredientes, ferramentas, peças), desfile de peças vestidas, sem zumbi no fim.
// Montado só das fontes atuais (roteiro, info-validada/armadura.md, canal/, APIs). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ARMADURA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Metal_Cuirass', 'Item_Helmet_Metal_Crude', 'Item_Gorget_Metal', 'Item_Vambrace', 'Item_Greave', 'Item_MetalSheetSmall', 'Item_Charcoal', 'Item_LeatherStrips', 'Item_BeltBuckle_Forged'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' }, semSombraPng: true,
  T: [0.0, 4.09, 8.59, 17.46, 23.55, 30.47, 38.67, 44.38, 48.38, 54.06, 63.1, 70.07, 76.34, 88.26, 96.78, 103.67, 109.2], END: 114.39,
  scenes: Array.from({ length: 17 }, (_, k) => ({ at: k, lab: k > 0 && k < 16 ? LAB : undefined })),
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
    { i: 9, a: 'TEM MAIS', b: 'PEÇA', col: 'bone' },
    { i: 10, a: 'COURO', b: '× METAL', col: 'bone' },
    { i: 11, a: 'VIRAR TANQUE?', b: 'NÃO' },
    { i: 12, a: 'DESCONFORTO', b: 'EXTREMO' },
    { i: 13, a: 'MELHOR NEGÓCIO', b: 'BRAÇAL', col: 'green' },
    { i: 14, a: 'CUIDADO', b: '2 PEÇAS' },
    { i: 15, a: 'UM TRAÇO', b: 'IGNORA', col: 'green' },
    { i: 16, a: 'TUDO OU', b: 'O QUE VALE?' }
  ],
  // faixa livre entre o título (termina em 490 px) e a cabeça do personagem (≥ 1000 px): modais em 510–980
  extras(H) {
    const { C } = H, I = (n, t, at) => [n, t, at], NF = 17;
    const fim = k => k + 1 < NF ? C(k + 1) : H.VO_END;
    const centro = id => { const e = document.getElementById(id); e.style.left = '475px'; e.nextElementSibling.style.left = '445px'; };   // moodle no meio (direita = botões do app)
    const chip = (k, html, at, top) => H.chip(k, html, at, `left:230px;top:${top}px;width:620px;text-align:center`);
    // seq: chips em sequência no mesmo lugar (um sai quando o outro entra), espalhados pela fala k
    const seq = (k, top, list) => { const a = C(k), b = fim(k), n = list.length; let prev = null;
      list.forEach((html, i) => { const at = Math.round(a + (b - a) * (i + 1) / (n + 1)); if (prev) H.M.hide('#' + prev, at); prev = chip(k, html, at, top); }); };
    // ícone do item no título da modal (padrão: título sempre com o ícone certo)
    const ic = n => { const r = (window.PZ_ITENS || {})[n]; if (!r) throw new Error('item sem ícone: ' + n); return `<img src="./assets/items/${r[0]}.png" style="width:56px;height:56px;vertical-align:middle;margin-right:14px">`; };
    const pan = (k, t, rows, at, top = 520) => H.panel(k, t, rows, at, { style: `left:190px;top:${top}px;width:700px`, gap: 45 });
    // fila de itens com entrada escalonada (ícone + rótulo; 'Base.X' = ícone do jogo)
    const fila = (k, list, top, o = {}) => { const a = C(k) + (o.d ?? 10), passo = o.passo ?? 10; return H.items(k, list.map(([n, t], i) => I(n, t, a + i * passo)), Object.assign({ top, size: 150, gap: 18 }, o)); };
    const fila2 = (k, list, top, o = {}) => { const a = C(k), b = fim(k); return H.items(k, list.map(([n, t], i) => I(n, t, Math.round(a + (b - a) * (i + .5) / (list.length + .5)))), Object.assign({ top, size: 150, gap: 18 }, o)); };
    // 0: as duas armaduras
    fila(0, [['Base.Cuirass_Metal', 'METAL'], ['Base.Cuirass_CoatOfPlates', 'PLACAS']], 560, { size: 190, gap: 120, d: 20, passo: 20 });
    // 1: mesma defesa
    fila(1, [['Base.Cuirass_Metal', 'METAL'], ['Base.Cuirass_CoatOfPlates', 'PLACAS']], 520, { size: 190, gap: 120 });
    chip(1, '<b>80</b> mordida · <b>90</b> arranhão', C(1) + 20, 740);
    chip(1, 'Peso <b>4</b> · Peso <b>4</b>', C(1) + 50, 820);
    // 2 e 3: receitas — ingredientes e ferramentas
    chip(2, 'Ferraria <b>6</b> · Costura <b>3</b>', C(2) + 10, 520);
    fila(2, [['Item_Charcoal', '17'], ['Item_MetalSheetSmall', '8'], ['Item_LeatherStrips', '6'], ['Item_BeltBuckle_Forged', '4']], 610, { passo: 18 });
    fila(2, [['Base.BallPeenHammer', 'MARTELO'], ['Base.Tongs', 'PINÇA'], ['Base.Needle', 'AGULHA'], ['Base.Awl', 'SOVELA']], 810, { d: 120, passo: 15, size: 120 });
    chip(3, 'Ferraria <b>8</b> · Costura <b>4</b>', C(3) + 10, 520);
    fila(3, [['Item_Charcoal', '25'], ['Item_MetalSheetSmall', '12'], ['Item_LeatherStrips', '6'], ['Item_BeltBuckle_Forged', '4']], 610, { passo: 12 });
    seq(3, 820, ['<b>+8</b> carvões · <b>+4</b> chapas', 'Mesmas ferramentas']);
    // 4: corpo (placas × metal)
    pan(4, ic('Base.Cuirass_CoatOfPlates') + 'PLACAS × METAL', [['Corrida', '0,95 × 0,9'], ['Combate', '0,97 × 0,95'], ['Desconforto', '0,15 × 0,2']], C(4) + 20);
    seq(4, 860, ['Mesmo peso: <b>4</b>', 'Bala: <b>15</b> × <b>20</b>']);
    // 5: aprender
    pan(5, ic('Base.Cuirass_Metal') + 'SEM APRENDER', [['Armadura de Metal', 'Ferraria 9'], ['Armadura de Placas', 'Ferraria 10']], C(5) + 20);
    fila(5, [['Base.Cuirass_Metal', '9'], ['Base.Cuirass_CoatOfPlates', '10']], 760, { d: 70, passo: 20 });
    // 6 a 8: peças, cada uma com a receita
    H.item(6, 'Base.Hat_MetalHelmet', 'CAPACETE', C(6) + 10, { left: 445, top: 520, size: 190 });
    fila(6, [['Item_Charcoal', '9'], ['Item_MetalSheetSmall', '4'], ['Item_LeatherStrips', '1']], 780, { d: 40 });
    H.item(7, 'Base.Gorget_Metal', 'GORJAL', C(7) + 10, { left: 445, top: 520, size: 190 });
    fila(7, [['Item_Charcoal', '5'], ['Item_MetalSheetSmall', '2'], ['Item_LeatherStrips', '1']], 780, { d: 30 });
    fila(8, [['Base.Vambrace_Left', 'BRAÇAL'], ['Base.Greave_Left', 'CANELEIRA']], 520, { size: 190, gap: 120 });
    fila(8, [['Item_Charcoal', '3'], ['Item_MetalSheetSmall', '1'], ['Item_LeatherStrips', '2'], ['Item_BeltBuckle_Forged', '2']], 740, { d: 40 });
    chip(8, 'Ferraria <b>4</b> · Costura <b>2</b>', C(8) + 90, 920);
    // 9: desfile — cada peça entra quando o personagem a veste (um quarto da fala cada)
    { const a = C(9), b = fim(9), q = i => Math.round(a + (b - a) * i / 4) + 3;
      [['Base.ThighMetal_L', 'COXOTE'], ['Base.Shoulderpad_Metal_L', 'OMBREIRA'], ['Base.Vambrace_FullMetal_Left', 'BRAÇAL'], ['Base.Codpiece_Metal', 'COQUILHA']]
        .forEach(([n, t], i) => H.item(9, n, t, q(i), { left: 110 + i * 220, top: 540, size: 190 }));
      seq(9, 830, ['Coxote <b>80</b> · <b>90</b>', 'Ombreira <b>60</b> · <b>80</b>', 'Braçal completo <b>100</b> · <b>100</b>', 'Pede Ferraria <b>8</b>']); }
    // 10: couro × metal
    pan(10, ic('Base.Jacket_Hide') + 'MORDIDA', [['Jaqueta de Pele', '10'], ['Armadura de Metal', '80']], C(10) + 20);
    fila(10, [['Base.Jacket_Hide', '10'], ['Base.Cuirass_Metal', '80']], 760, { d: 50, passo: 25 });
    // 11 e 12: desconforto soma → Extremo
    centro(H.moodle(11, 'pz:Mood_Discomfort', 'DESCONFORTO', C(11) + 30, false, null, 540, 1));
    seq(11, 760, ['Cada peça soma', 'Todas juntas?']);
    fila2(11, [['Base.Cuirass_CoatOfPlates', '0,15'], ['Base.Hat_MetalHelmet', '0,2'], ['Base.Gorget_Metal', '0,3'], ['Base.Vambrace_Left', '0,05'], ['Base.Greave_Left', '0,05']], 850, { size: 120, gap: 14 });
    pan(12, 'SOMA DO DESCONFORTO', [['Placas', '0,15'], ['Capacete', '0,2'], ['Gorjal', '0,3'], ['2 Braçais + 2 Caneleiras', '0,2'], ['Total', '0,85', 'color:var(--red2)']], C(12) + 10);
    seq(12, 900, ['Acima de <b>0,8</b>: Extremo', '"Desconfortável e infeliz"', 'É o equilíbrio da armadura']);
    // 13: custo-benefício
    pan(13, ic('Base.Vambrace_Left') + 'BRAÇAL DE METAL', [['Chapas', '1'], ['Mordida · Arranhão', '80 · 90'], ['Desconforto', '0,05'], ['Corrida', 'não muda', 'color:var(--green)']], C(13) + 20);
    seq(13, 880, ['<b>1</b> chapa = <b>80</b> de mordida', 'Quase nenhum desconforto']);
    // 14: cuidado
    fila(14, [['Base.Gorget_Metal', 'GORJAL'], ['Base.Greave_Left', 'CANELEIRA']], 520, { size: 190, gap: 120 });
    pan(14, 'CUIDADO', [['Gorjal: desconforto', '0,3', 'color:var(--red2)'], ['Caneleira: corrida', '0,9', 'color:var(--red2)']], C(14) + 40, 740);
    // 15: traço
    H.item(15, 'trait_desensitized', 'TRAÇO', C(15) + 10, { left: 445, top: 520, size: 190 });
    seq(15, 800, ['Dessensibilização', 'Ignora o desconforto']);
    // 16: fecho
    seq(16, 560, ['Tudo de metal?', 'Ou só o que vale?', 'Comenta']);
  }
};
