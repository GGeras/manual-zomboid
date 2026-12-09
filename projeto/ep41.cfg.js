// EP 41 — Cerâmica e vidro (B42.22) — RASCUNHO v2 (09/12/2026). Lugar: oficinaMetal() (nicho "Cerâmica e vidro"). Montado só das fontes atuais.
// Voz provisória (Piper) pelo previa.bat: ele refaz T e END. Número só os da tabela de fatos (info-validada/ceramica-vidro.md).
// W(i, 'trecho') = quadro em que a voz chega ao trecho da frase i (proporcional às letras; com `true`, a última ocorrência).
const LAB = 'PROJECT ZOMBOID · <b>CERÂMICA E VIDRO</b>';
const TXT = [
  "Vidro quebrado não é lixo. É matéria-prima.",
  "Seis cacos e um carvão, e o cadinho já sai com vidro fundido.",
  "Mas só na fornalha simples ou melhor. A primitiva funde ferro, e nada de vidro.",
  "A simples leva quarenta blocos de pedra e concreto. A primitiva, seis argilas e quatro pedras.",
  "O cadinho sai do torno de oleiro: uma argila, um saco de areia e Cerâmica um.",
  "Mas sai cru. Vai ao forno, com um tronco ou carvão e algo para acender o fogo.",
  "O forno leva vinte argilas e colher de pedreiro. O grande queima seis tijolos de uma vez; o pequeno, três.",
  "Sem caco, a areia serve: um saco e dois carvões.",
  "Para soprar falta o tubo: Cerâmica dois, duas argilas e água, na bancada. Também vai ao forno.",
  "Com tubo e alicate, o vidro vira peça: copo no nível dois, garrafa no três, pote no cinco, lanterna e taça no sete.",
  "A vidraça sai do molde de chapa, sem nível. O espelho pede Vidraria quatro e uma chapa pequena de aço.",
  "O cadinho também funde ferro: quatro carvões e um item grande de ferro. Quatro cadinhos e quatro carvões, num molde, fazem uma barra.",
  "E aço? Na fornalha avançada, com coque e calcário. O coque sai do forno abobadado: oito carvões viram quatro.",
  "Até a bigorna se funde: trinta e dois cadinhos de ferro, dez carvões e um molde cerâmico.",
  "Os livros de Cerâmica e de Vidraria vão do um ao nove. Ou leve o traço Artesanato: mais um nível nas duas.",
  "Espelho ou bigorna: o que você funde primeiro?"
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Glass_Broken", "Item_Charcoal", "Item_Ceramic_Crucible_Fired_Molten", "Item_RoughBlock", "Item_Clay", "Item_Rock", "Item_Sandbag", "Item_Ceramic_Crucible_Unfired", "Item_Ceramic_Crucible_Fired", "Item_Logs", "Item_ClayBrick_Fired", "Item_Bucket_Water", "Item_Ceramic_Glasspipe_Unfired", "Item_Ceramic_Glasspipe_Fired", "Item_DrinkingGlass", "Item_GlassBottle", "Item_GlassJar", "Item_Glass_HurricanLantern", "Item_GlassWine", "Item_GlassPane", "Item_ClayMold_GlassPane_Fired", "Item_Mirror", "Item_MetalSheetSmall", "Item_Ceramic_Crucible_MoltenIron", "Item_CeramicCast_LongBar_Fired", "Item_IronBar_Whole", "Item_CokeCoal", "Item_Limestone", "Item_Ceramic_Anvil_Fired", "Item_Anvil_Forged", "Item_Book_Generic"],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'exterior-dia' },
  T: [0.0, 3.52, 8.27, 14.27, 21.3, 27.16, 33.09, 40.95, 44.81, 51.85, 60.33, 67.91, 77.63, 85.7, 92.39, 100.25], END: 103.42,
  scenes: [{ at: 0 }].concat(Array.from({ length: 14 }, (_, k) => ({ at: k + 1, lab: LAB }))).concat([{ at: 15 }]),
  titles: [
    { i: 0, a: "Caco de vidro:", b: "matéria-prima", aSize: 100, size: 100 },
    { i: 1, a: "6 cacos + 1 carvão", b: "vira vidro", aSize: 82, size: 118, col: 'yellow' },
    { i: 2, a: "Vidro só na", b: "fornalha simples", aSize: 104, size: 92 },
    { i: 3, a: "Simples:", b: "40 blocos", aSize: 104, size: 124, col: 'green' },
    { i: 4, a: "Cadinho:", b: "argila + areia", aSize: 110, size: 100 },
    { i: 5, a: "Cru não serve:", b: "vai ao forno", aSize: 100, size: 100 },
    { i: 6, a: "Forno: 20 argilas", b: "3 ou 6 tijolos", aSize: 84, size: 98, col: 'yellow' },
    { i: 7, a: "Sem caco?", b: "areia serve", aSize: 110, size: 120 },
    { i: 8, a: "Tubo de sopro:", b: "Cerâmica 2", aSize: 100, size: 112, col: 'green' },
    { i: 9, a: "Tubo + alicate:", b: "vira peça", aSize: 96, size: 120 },
    { i: 10, a: "Vidraça: sem nível", b: "Espelho: 4", aSize: 80, size: 112, col: 'yellow' },
    { i: 11, a: "O cadinho funde", b: "ferro", aSize: 100, size: 128 },
    { i: 12, a: "Aço pede", b: "coque", aSize: 110, size: 128, col: 'green' },
    { i: 13, a: "32 cadinhos:", b: "uma bigorna", aSize: 104, size: 106, col: 'yellow' },
    { i: 14, a: "Livros 1 ao 9", b: "ou Artesanato", aSize: 104, size: 100 },
    { i: 15, a: "Espelho ou", b: "bigorna?", aSize: 110, size: 124, col: 'bone' }
  ],
  extras(H) {
    const n = TXT.length, F = H.F;
    const W = (i, s, last) => { const k = last ? TXT[i].lastIndexOf(s) : TXT[i].indexOf(s); if (k < 0) throw new Error('W: trecho "' + s + '" não está na frase ' + i);
      const a = F[i], b = i + 1 < n ? F[i + 1] : H.VO_END; return a + Math.round(k / TXT[i].length * (b - a)); };
    // fila de cartões de item centrada na tela; entrada = [ícone, rótulo, quadro, saiEm?, posição?]
    const cards = (k, list, o = {}) => { const sz = o.size || 150, gap = o.gap || 26, m = Math.max(...list.map((e, i) => e[4] ?? i)) + 1, w = m * sz + (m - 1) * gap, x0 = Math.round((1080 - w) / 2);
      return list.map(([nm, tg, at, off, slot], i) => H.item(k, nm, tg, at, { left: x0 + (slot ?? i) * (sz + gap), size: sz, top: o.top ?? 580, off })); };
    // chip de texto centrado (largura fixa: o texto nunca quebra de linha)
    const chip = (k, text, at, top, w = 560, off = null) => { const id = H.chip(k, text, at, `left:${Math.round((1080 - w) / 2)}px;top:${top}px;width:${w}px;text-align:center;box-sizing:border-box;white-space:nowrap`); if (off != null) H.M.hide('#' + id, off); return id; };
    // 0 — gancho
    cards(0, [['Item_Glass_Broken', 'CACOS', W(0, 'matéria')]], { size: 170, top: 600 });
    // 1 — seis cacos + um carvão = vidro fundido
    cards(1, [['Item_Glass_Broken', '6 CACOS', W(1, 'Seis')], ['Item_Charcoal', '1 CARVÃO', W(1, 'um carvão')], ['Item_Ceramic_Crucible_Fired_Molten', 'FUNDIDO', W(1, 'vidro fundido')]], { size: 170, gap: 50, top: 600 });
    // 2 — só a fornalha simples (ou melhor) funde vidro
    chip(2, 'SIMPLES: FERRO + VIDRO', W(2, 'simples'), 600, 700); chip(2, 'PRIMITIVA: SÓ FERRO', W(2, 'A primitiva'), 700, 700);
    // 3 — o que cada uma leva
    H.item(3, 'Item_RoughBlock', '40 BLOCOS', W(3, 'quarenta'), { left: 150, top: 580, size: 150 }); H.chip(3, 'SIMPLES', W(3, 'quarenta'), 'left:330px;top:640px;width:330px;text-align:center;box-sizing:border-box');
    H.item(3, 'Item_Clay', '6 ARGILAS', W(3, 'seis'), { left: 150, top: 790, size: 150 }); H.item(3, 'Item_Rock', '4 PEDRAS', W(3, 'quatro pedras'), { left: 326, top: 790, size: 150 });
    // 4 — cadinho no torno
    cards(4, [['Item_Clay', '1 ARGILA', W(4, 'uma argila')], ['Item_Sandbag', '1 SACO', W(4, 'um saco')], ['Item_Ceramic_Crucible_Unfired', 'CRU', W(4, 'Cerâmica um')]]); chip(4, 'CERÂMICA 1', W(4, 'Cerâmica um'), 800, 480);
    // 5 — cru ≠ pronto: forno com tronco ou carvão
    cards(5, [['Item_Ceramic_Crucible_Unfired', 'CRU', W(5, 'cru')], ['Item_Logs', 'TRONCO', W(5, 'tronco')], ['Item_Charcoal', 'CARVÃO', W(5, 'carvão')], ['Item_Ceramic_Crucible_Fired', 'QUEIMADO', W(5, 'acender')]]);
    // 6 — o forno: 20 argilas; grande 6 tijolos, pequeno 3
    cards(6, [['Item_Clay', '20 ARGILAS', W(6, 'vinte')], ['Item_ClayBrick_Fired', 'GRANDE 6', W(6, 'grande')], ['Item_ClayBrick_Fired', 'PEQUENO 3', W(6, 'pequeno')]], { size: 160 });
    // 7 — areia no lugar do caco
    cards(7, [['Item_Sandbag', '1 SACO', W(7, 'um saco')], ['Item_Charcoal', '2 CARVÕES', W(7, 'dois')], ['Item_Ceramic_Crucible_Fired_Molten', 'FUNDIDO', W(7, 'carvões')]], { size: 160 });
    // 8 — tubo de sopro (bancada) e forno
    cards(8, [['Item_Clay', '2 ARGILAS', W(8, 'duas argilas')], ['Item_Bucket_Water', 'ÁGUA', W(8, 'água')], ['Item_Ceramic_Glasspipe_Unfired', 'CRU', W(8, 'bancada'), W(8, 'forno'), 2], ['Item_Ceramic_Glasspipe_Fired', 'PRONTO', W(8, 'forno'), null, 2]], { size: 160 });
    chip(8, 'CERÂMICA 2', W(8, 'Cerâmica dois'), 810, 480);
    // 9 — peças sopradas e o nível de cada uma
    cards(9, [['Item_DrinkingGlass', 'COPO 2', W(9, 'copo')], ['Item_GlassBottle', 'GARRAFA 3', W(9, 'garrafa')], ['Item_GlassJar', 'POTE 5', W(9, 'pote')], ['Item_Glass_HurricanLantern', 'LANTERNA 7', W(9, 'lanterna')], ['Item_GlassWine', 'TAÇA 7', W(9, 'taça')]], { size: 160, gap: 12 });
    chip(9, 'VIDRARIA', W(9, 'vira peça'), 810, 400);
    // 10 — vidraça e espelho
    cards(10, [['Item_GlassPane', 'VIDRAÇA', W(10, 'vidraça')], ['Item_ClayMold_GlassPane_Fired', 'MOLDE', W(10, 'molde')], ['Item_Mirror', 'ESPELHO', W(10, 'espelho')], ['Item_MetalSheetSmall', 'CHAPA', W(10, 'chapa pequena')]], { size: 160, gap: 20 });
    chip(10, 'VIDRAÇA: SEM NÍVEL', W(10, 'sem nível'), 800, 560); chip(10, 'ESPELHO: VIDRARIA 4', W(10, 'Vidraria quatro'), 880, 560);
    // 11 — cadinho com ferro e a barra
    { const out = W(11, 'Quatro cadinhos'); cards(11, [['Item_Charcoal', '4 CARVÕES', W(11, 'quatro carvões'), out], ['Item_Ceramic_Crucible_MoltenIron', 'C/ FERRO', W(11, 'item grande'), out]], { size: 160 });
      chip(11, 'ITEM GRANDE DE FERRO', W(11, 'item grande'), 800, 560, out);
      cards(11, [['Item_Ceramic_Crucible_MoltenIron', '4 CADINHOS', out], ['Item_Charcoal', '4 CARVÕES', W(11, 'quatro carvões', true)], ['Item_CeramicCast_LongBar_Fired', 'MOLDE', W(11, 'molde')], ['Item_IronBar_Whole', 'BARRA', W(11, 'uma barra')]], { size: 160, gap: 16 }); }
    // 12 — aço: coque (forno abobadado) + calcário na fornalha avançada
    cards(12, [['Item_CokeCoal', 'COQUE', W(12, 'coque')], ['Item_Limestone', 'CALCÁRIO', W(12, 'calcário')], ['Item_Charcoal', '8 CARVÕES', W(12, 'oito')], ['Item_CokeCoal', '4 COQUES', W(12, 'quatro')]], { size: 160, gap: 20 });
    chip(12, 'FORNALHA AVANÇADA', W(12, 'fornalha avançada'), 800, 560); chip(12, 'FORNO ABOBADADO', W(12, 'forno abobadado'), 880, 560);
    // 13 — a bigorna: 32 cadinhos, 10 carvões, molde
    { const id = chip(13, '0 CADINHOS', W(13, 'trinta e dois'), 580, 560); H.M.count('#' + id, { at: W(13, 'trinta e dois'), from: 0, to: 32, frames: 36, round: true, format: v => v + ' CADINHOS' });
      cards(13, [['Item_Charcoal', '10 CARVÕES', W(13, 'dez carvões')], ['Item_Ceramic_Anvil_Fired', 'MOLDE', W(13, 'molde')], ['Item_Anvil_Forged', 'BIGORNA', W(13, 'molde') + 24]], { size: 160, top: 680 }); }
    // 14 — livros e o traço Artesanato
    cards(14, [['Item_Book_Generic', 'CERÂMICA', W(14, 'Cerâmica')], ['Item_Book_Generic', 'VIDRARIA', W(14, 'Vidraria')]], { size: 170, gap: 60 });
    chip(14, 'NÍVEL 1 AO 9', W(14, 'do um ao nove'), 820, 460); chip(14, 'ARTESANATO: +1 E +1', W(14, 'Artesanato'), 900, 560);
    // 15 — fecho
    cards(15, [['Item_Mirror', 'ESPELHO', W(15, 'Espelho')], ['Item_Anvil_Forged', 'BIGORNA', W(15, 'bigorna')]], { size: 170, gap: 60, top: 600 });
    chip(15, 'COMENTA AÍ', W(15, 'o que você'), 840, 440); H.follow(15, W(15, 'funde primeiro'));
  }
};
