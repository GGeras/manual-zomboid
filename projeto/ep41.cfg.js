// EP 41 — Cerâmica e vidro (B42.22) — RASCUNHO v3 (09/12/2026). Lugar: oficinaMetal() (nicho "Cerâmica e vidro"). Montado só das fontes atuais.
// Voz provisória (Piper) pelo previa.bat: ele refaz T e END. Número só os da tabela de fatos (info-validada/ceramica-vidro.md).
// W(i, 'trecho') = quadro em que a voz chega ao trecho da frase i (proporcional às letras; com `true`, a última ocorrência).
const LAB = 'PROJECT ZOMBOID · <b>CERÂMICA E VIDRO</b>';
const TXT = [
  "Vidro quebrado não é lixo. É matéria-prima.",
  "Seis cacos e um carvão, e o cadinho já sai com vidro fundido.",
  "Mas só na fornalha simples ou melhor. A primitiva funde ferro, e nada de vidro.",
  "A simples leva quarenta blocos de pedra e concreto. A primitiva, seis argilas e quatro pedras.",
  "Sem caco, a areia serve: um saco e dois carvões.",
  "O cadinho sai do torno de oleiro: uma argila, um saco de areia e Cerâmica um.",
  "Mas sai cru. Vai ao forno, com um tronco ou carvão e algo para acender o fogo.",
  "O forno leva vinte argilas e colher de pedreiro. O grande queima seis tijolos de uma vez; o pequeno, três.",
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
  itens: ["Item_Glass_Broken", "Item_Charcoal", "Item_Ceramic_Crucible_Fired_Molten", "Item_RoughBlock", "Item_Clay", "Item_Rock", "Item_Sandbag", "Item_Ceramic_Crucible_Unfired", "Item_Ceramic_Crucible_Fired", "Item_Logs", "Item_ClayBrick_Fired", "Item_Bucket_Water", "Item_Ceramic_Glasspipe_Unfired", "Item_Ceramic_Glasspipe_Fired", "Item_DrinkingGlass", "Item_GlassBottle", "Item_GlassJar", "Item_Glass_HurricanLantern", "Item_GlassWine", "Item_GlassPane", "Item_ClayMold_GlassPane_Fired", "Item_Mirror", "Item_MetalSheetSmall", "Item_Ceramic_Crucible_MoltenIron", "Item_CeramicCast_LongBar_Fired", "Item_IronBar_Whole", "Item_CokeCoal", "Item_Limestone", "Item_Ceramic_Anvil_Fired", "Item_Anvil_Forged", "Item_Book_Generic", "Item_IronScrap", "Item_Lighter", "Item_SteelChunk"],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'exterior-dia' },
  T: [0.0, 3.53, 8.16, 14.07, 22.72, 27.58, 34.48, 41.03, 49.49, 58.54, 67.6, 76.2, 86.14, 95.37, 103.1, 111.08], END: 115.15,
  scenes: [{ at: 0 }].concat(Array.from({ length: 14 }, (_, k) => ({ at: k + 1, lab: LAB }))).concat([{ at: 15 }]),
  titles: [{"i": 0, "a": "Caco de vidro:", "b": "matéria-prima", "aSize": 100, "size": 100}, {"i": 1, "a": "6 cacos + 1 carvão", "b": "vira vidro", "aSize": 82, "size": 118, "col": "yellow"}, {"i": 2, "a": "Vidro só na", "b": "fornalha simples", "aSize": 104, "size": 92}, {"i": 3, "a": "Simples:", "b": "40 blocos", "aSize": 104, "size": 124, "col": "green"}, {"i": 4, "a": "Sem caco?", "b": "areia serve", "aSize": 110, "size": 120}, {"i": 5, "a": "Cadinho:", "b": "argila + areia", "aSize": 110, "size": 100}, {"i": 6, "a": "Cru não serve:", "b": "vai ao forno", "aSize": 100, "size": 100}, {"i": 7, "a": "Forno: 20 argilas", "b": "3 ou 6 tijolos", "aSize": 84, "size": 98, "col": "yellow"}, {"i": 8, "a": "Tubo de sopro:", "b": "Cerâmica 2", "aSize": 100, "size": 112, "col": "green"}, {"i": 9, "a": "Tubo + alicate:", "b": "vira peça", "aSize": 96, "size": 120}, {"i": 10, "a": "Vidraça: sem nível", "b": "Espelho: 4", "aSize": 80, "size": 112, "col": "yellow"}, {"i": 11, "a": "O cadinho funde", "b": "ferro", "aSize": 100, "size": 128}, {"i": 12, "a": "Aço pede", "b": "coque", "aSize": 110, "size": 128, "col": "green"}, {"i": 13, "a": "32 cadinhos:", "b": "uma bigorna", "aSize": 104, "size": 106, "col": "yellow"}, {"i": 14, "a": "Livros 1 ao 9", "b": "ou Artesanato", "aSize": 104, "size": 100}, {"i": 15, "a": "Espelho ou", "b": "bigorna?", "aSize": 110, "size": 124, "col": "bone"}],
  extras(H) {
    const n = TXT.length, F = H.F, M = H.M; let uid = 0;
    const W = (i, s, last) => { const k = last ? TXT[i].lastIndexOf(s) : TXT[i].indexOf(s); if (k < 0) throw new Error('W: trecho "' + s + '" não está na frase ' + i);
      const a = F[i], b = i + 1 < n ? F[i + 1] : H.VO_END; return a + Math.round(k / TXT[i].length * (b - a)); };
    const img = (nm, h = 54) => nm ? (nm.startsWith('tile:') ? `<img src="./assets/tiles/${nm.slice(5)}.png" style="height:${h + 14}px;width:${h}px;object-fit:contain;object-position:50% 70%">` : `<img src="./assets/items/${nm}.png" style="height:${h}px;width:${h}px;object-fit:contain">`) : `<span style="width:${h}px;display:inline-block"></span>`;
    // MODAL DO MENU DA BANCADA (09/12, pedido do Jose): nome da estação + linhas de receita com o ícone do jogo, uma linha por palavra da fala.
    // Não é réplica de print (ainda não há print da janela de receitas em referencias/telas-do-jogo): layout próprio, textos do jogo (PTBR).
    // linhas: [ícone | 'tile:sprite' | null, nome, quantidade, quadro, saiEm?, 'cab'?]
    // v5 (Jose: modais fora de harmonia, ícones/números pequenos, só completavam no fim do take): painel fixo e alinhado, ÍCONE GRANDE à esquerda,
    // NOME no meio e QUANTIDADE grande à direita (coluna própria, alinhada pela direita). Tudo entra nos primeiros ~0,7 s do take (linhas em cascata
    // rápida): quem bate o olho já lê a receita inteira; a fala só acompanha. Largura 800 (x 140–940: fora da coluna de botões do app).
    // linhas: [ícone | 'tile:sprite' | null, nome, quantidade, (ignorado), (ignorado), 'cab'?]
    const modal = (k, estacao, sprite, rows, o = {}) => { const s = H.sc(k), id = 'mdl' + (uid++), w = 800, n = rows.length, rh = rows.length > 4 ? 96 : 108, top = o.top ?? 580;
      const BB = {"crafted_02_10": [17, 25, 110, 246], "crafted_01_58": [9, 44, 108, 252], "crafted_01_69": [1, 133, 117, 239], "crafted_01_56": [31, 166, 113, 240], "crafted_01_112": [32, 155, 94, 242], "crafted_01_65": [38, 172, 89, 220], "crafted_01_16": [10, 3, 123, 249]};
      const ic = nm => { if (!nm) return ''; if (!nm.startsWith('tile:')) return `<img src="./assets/items/${nm}.png" style="height:88px;width:88px;object-fit:contain">`;
        const n = nm.slice(5), b = BB[n] || [0, 0, 128, 256], bw = b[2] - b[0], bh = b[3] - b[1], k = Math.min(100 / bw, 112 / bh);   // recorte do desenho (sem o vazio do ladrilho), centralizado
        return `<span style="display:block;width:100px;height:112px;position:relative;overflow:hidden"><img src="./assets/tiles/${n}.png" style="position:absolute;width:${128 * k}px;height:${256 * k}px;left:${(100 - bw * k) / 2 - b[0] * k}px;top:${(112 - bh * k) / 2 - b[1] * k}px;image-rendering:auto"></span>`; };
      const box = H.el('div', 'panel', `<div class="ptitle" style="display:flex;align-items:center;gap:16px;padding:8px 22px;height:122px;box-sizing:border-box;font-size:34px;letter-spacing:3px">${sprite ? `<span style="width:100px;display:flex;justify-content:center">${ic(sprite)}</span>` : ''}<span>${estacao}</span></div>` + rows.map((r, i) => r[5]
        ? `<div id="${id}r${i}" class="row" style="height:64px;display:flex;align-items:center;padding:0 22px;background:rgba(239,229,207,.14);font-size:30px;font-weight:800;letter-spacing:3px;white-space:nowrap">${r[1]}</div>`
        : `<div id="${id}r${i}" class="row" style="display:grid;grid-template-columns:96px 1fr auto;align-items:center;column-gap:18px;height:${rh}px;padding:0 22px;box-sizing:border-box"><span style="display:flex;justify-content:center">${ic(r[0])}</span><span style="font-size:38px;line-height:1.06;overflow-wrap:anywhere">${r[1]}</span><span style="font-size:${(r[2] || '').length > 8 ? 40 : 58}px;font-weight:900;text-align:right;min-width:150px;white-space:nowrap;color:${r[2] === '✓' ? '#8be06a' : '#ffd24a'}">${r[2] || ''}</span></div>`).join(''), s, `left:${Math.round((1080 - w) / 2)}px;top:${top}px;width:${w}px`);
      box.id = id; const t0 = o.at ?? (H.F[k] + 3); M.enter('#' + id, { at: t0, frames: 8, ease: 'snapSettle', from: { y: -30, scale: .96 } });
      rows.forEach((r, i) => M.enter(`#${id}r${i}`, { at: t0 + 4 + i * 3, frames: 7, from: { x: -40 }, ease: 'softLand' }));
      if (o.off != null) M.hide('#' + id, o.off); return id; };
    const chip = (k, text, at, top, w = 560) => H.chip(k, text, at, `left:${Math.round((1080 - w) / 2)}px;top:${top}px;width:${w}px;text-align:center;box-sizing:border-box;white-space:nowrap`);
    const SIM = 'tile:crafted_01_16';
    // 0 — gancho
    modal(0, 'VIDRO QUEBRADO', 'Item_Glass_Broken', [['Item_Glass_Broken', 'Vidro Quebrado', 'matéria-prima', W(0, 'matéria')]]);
    // 1 — seis cacos + um carvão
    modal(1, 'FORNALHA SIMPLES', SIM, [['Item_Glass_Broken', 'Vidro Quebrado', '6', W(1, 'Seis')], ['Item_Charcoal', 'Carvão', '1', W(1, 'um carvão')], ['Item_Ceramic_Crucible_Fired', 'Cadinho Pequeno', 'vazio', W(1, 'cadinho')], ['Item_Ceramic_Crucible_Fired_Molten', 'Cadinho c/ Vidro Fundido', '✓', W(1, 'vidro fundido')]]);
    // 2 — só a simples (ou melhor) funde vidro
    modal(2, 'QUEM FUNDE VIDRO', null, [['tile:crafted_01_112', 'Fornalha Primitiva', 'só ferro', W(2, 'A primitiva')], [SIM, 'Fornalha Simples', 'ferro e vidro', W(2, 'simples')], ['tile:crafted_02_10', 'Fornalha Avançada', 'ferro e vidro', W(2, 'ou melhor')]]);
    // 3 — o que cada uma leva
    modal(3, 'CONSTRUIR FORNALHA', null, [[null, 'FORNALHA SIMPLES', '', W(3, 'A simples'), null, 1], ['Item_RoughBlock', 'Blocos de Pedra', '40', W(3, 'quarenta')], ['Item_Clay', 'Concreto', '', W(3, 'concreto')], [null, 'FORNALHA PRIMITIVA', '', W(3, 'A primitiva'), null, 1], ['Item_Clay', 'Argilas', '6', W(3, 'seis')], ['Item_Rock', 'Pedras', '4', W(3, 'quatro pedras')]]);
    // 4 — areia no lugar do caco
    modal(4, 'FORNALHA SIMPLES', SIM, [['Item_Sandbag', 'Saco de Areia', '1', W(4, 'um saco')], ['Item_Charcoal', 'Carvão', '2', W(4, 'dois')], ['Item_Ceramic_Crucible_Fired', 'Cadinho Pequeno', 'vazio', W(4, 'areia')], ['Item_Ceramic_Crucible_Fired_Molten', 'Cadinho c/ Vidro Fundido', '✓', W(4, 'carvões')]]);
    // 5 — torno de oleiro
    modal(5, 'TORNO DE OLEIRO', 'tile:crafted_01_65', [['Item_Clay', 'Argila', '1', W(5, 'uma argila')], ['Item_Sandbag', 'Saco de Areia', '1', W(5, 'um saco')], ['Item_Ceramic_Crucible_Unfired', 'Cadinho (Não Queimado)', 'Cerâmica 1', W(5, 'Cerâmica um')]]);
    // 6 — forno: cru ≠ pronto
    modal(6, 'FORNO AVANÇADO', 'tile:crafted_01_58', [['Item_Ceramic_Crucible_Unfired', 'Cadinho (Não Queimado)', '1', W(6, 'cru')], ['Item_Logs', 'Tronco ou Carvão', '1', W(6, 'tronco')], ['Item_Lighter', 'Acender o fogo', '1', W(6, 'acender')], ['Item_Ceramic_Crucible_Fired', 'Cadinho Pequeno', '✓', W(6, 'fogo')]]);
    // 7 — construir o forno
    modal(7, 'FORNO PRIMITIVO · AVANÇADO', 'tile:crafted_01_56', [['Item_Clay', 'Argilas', '20', W(7, 'vinte')], ['Item_MasonsTrowel', 'Colher de Pedreiro', '', W(7, 'colher')], ['Item_ClayBrick_Fired', 'Forno Avançado queima', '6 tijolos', W(7, 'grande')], ['Item_ClayBrick_Fired', 'Forno Primitivo queima', '3 tijolos', W(7, 'pequeno')]]);
    // 8 — tubo de sopro na bancada
    modal(8, 'BANCADA DE CERÂMICA', 'tile:crafted_01_69', [['Item_Clay', 'Argilas', '2', W(8, 'duas argilas')], ['Item_Bucket_Water', 'Água', '', W(8, 'água')], ['Item_Ceramic_Glasspipe_Unfired', 'Tubo (Não Queimado)', 'Cerâmica 2', W(8, 'bancada'), W(8, 'forno')], ['Item_Ceramic_Glasspipe_Fired', 'Tubo de Sopro de Vidro', '✓', W(8, 'forno')]]);
    // 9 — soprar
    modal(9, 'VIDRARIA · SOPRAR', 'Item_DrinkingGlass', [['Item_DrinkingGlass', 'Copo', 'nível 2', W(9, 'copo')], ['Item_GlassBottle', 'Garrafa', 'nível 3', W(9, 'garrafa')], ['Item_GlassJar', 'Pote', 'nível 5', W(9, 'pote')], ['Item_Glass_HurricanLantern', 'Vidro de Lanterna', 'nível 7', W(9, 'lanterna')], ['Item_GlassWine', 'Taça de Vinho', 'nível 7', W(9, 'taça')]]);
    // 10 — vidraça e espelho
    modal(10, 'MOLDE CERÂMICO PARA CHAPA', 'Item_ClayMold_GlassPane_Fired', [['Item_GlassPane', 'Vidraça', 'sem nível', W(10, 'vidraça')], ['Item_ClayMold_GlassPane_Fired', 'Molde Cerâmico para Chapa', '', W(10, 'molde')], ['Item_Mirror', 'Espelho', 'Vidraria 4', W(10, 'Vidraria quatro')], ['Item_MetalSheetSmall', 'Chapa de Aço - Pequena', '1', W(10, 'chapa pequena')]]);
    // 11 — ferro no cadinho, depois a barra
    { const out = W(11, 'Quatro cadinhos');
      modal(11, 'FORNALHA SIMPLES', SIM, [['Item_Charcoal', 'Carvão', '4', W(11, 'quatro carvões'), out - 8], ['Item_IronChunk', 'Item grande de ferro', '1', W(11, 'item grande'), out - 8], ['Item_Ceramic_Crucible_MoltenIron', 'Cadinho c/ Ferro', '✓', W(11, 'item grande') + 18, out - 8]], { off: out - 8 });
      modal(11, 'FORNALHA SIMPLES · BARRA', SIM, [['Item_Ceramic_Crucible_MoltenIron', 'Cadinhos c/ Ferro', '4', out], ['Item_Charcoal', 'Carvão', '4', W(11, 'quatro carvões', true)], ['Item_CeramicCast_LongBar_Fired', 'Molde Cerâmico para Barra', '', W(11, 'molde')], ['Item_IronBar_Whole', 'Barra de Ferro', '1', W(11, 'uma barra')]], { at: out }); }
    // 12 — aço
    modal(12, 'AÇO · COQUE', 'tile:crafted_02_10', [[null, 'FORNALHA AVANÇADA', '', W(12, 'fornalha avançada'), null, 1], ['Item_CokeCoal', 'Carvão Coque', '', W(12, 'coque')], ['Item_Limestone', 'Calcário', '', W(12, 'calcário')], [null, 'FORNO ABOBADADO', '', W(12, 'forno abobadado'), null, 1], ['Item_Charcoal', 'Carvão', '8', W(12, 'oito')], ['Item_CokeCoal', 'Carvão Coque', '4', W(12, 'quatro')]]);
    // 13 — a bigorna
    {
      modal(13, 'FORNALHA SIMPLES · BIGORNA', SIM, [['Item_Ceramic_Crucible_MoltenIron', 'Cadinhos c/ Ferro', '32', W(13, 'trinta e dois')], ['Item_Charcoal', 'Carvão', '10', W(13, 'dez carvões')], ['Item_Ceramic_Anvil_Fired', 'Molde para Bigorna', '', W(13, 'molde')], ['Item_Anvil_Forged', 'Bigorna de Ferreiro', '✓', W(13, 'molde') + 24]]); }
    // 14 — livros
    modal(14, 'LIVROS', 'Item_Book_Generic', [['Item_Book_Generic', 'Cerâmica I a V', '1 ao 9', W(14, 'Cerâmica')], ['Item_Book_Generic', 'Vidraria I a V', '1 ao 9', W(14, 'Vidraria')], [null, 'Traço Artesanato', '+1 nível', W(14, 'Artesanato')]]);
    // 15 — fecho
    modal(15, 'O QUE VOCÊ FUNDE PRIMEIRO?', null, [['Item_Mirror', 'Espelho', 'Vidraria 4', W(15, 'Espelho')], ['Item_Anvil_Forged', 'Bigorna de Ferreiro', '32', W(15, 'bigorna')]]);
    chip(15, 'COMENTA AÍ', W(15, 'o que você'), 930, 440); H.follow(15, W(15, 'funde primeiro'));
  }
};
