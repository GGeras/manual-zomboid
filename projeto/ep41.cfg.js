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
  luz: { padrao: 'interior-tarde' }, semSombraPng: true,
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
    const modal = (k, estacao, sprite, rows, o = {}) => { const s = H.sc(k), id = 'mdl' + (uid++), w = 800, n = rows.filter(r => !r[5]).length, rh = rows.length > 5 ? 88 : 98, top = o.top ?? 580, IC = 88;
      const BB = {"crafted_01_112": [32, 155, 94, 242], "crafted_01_16": [10, 111, 122, 248], "crafted_01_56": [31, 166, 113, 241], "crafted_01_57": [2, 83, 121, 252], "crafted_01_64": [11, 127, 121, 249], "crafted_01_68": [7, 131, 127, 248]};
      // padrão único (hierarquia): ÍCONE 88×88 · NOME 38 px · QUANTIDADE 58 px (número) com rótulo 26 px ao lado; título da estação 36 px; cabeçalho de grupo 28 px
      const ic = nm => { if (!nm) return ''; if (nm === 'comp:blast') { const k = IC / 330, P = [['crafted_02_11', 0, 0], ['crafted_02_9', 1, 0], ['crafted_02_8', 0, 1], ['crafted_02_10', 1, 1]];
          return `<span style="display:block;width:${IC}px;height:${IC}px;position:relative;overflow:hidden">${P.map(([n, di, dj]) => `<img src="./assets/tiles/${n}.png" style="position:absolute;width:${128 * k}px;height:${256 * k}px;left:${(IC - 192 * k) / 2 + ((di - dj) * 64 + 64) * k}px;top:${(di + dj) * 32 * k}px">`).join('')}</span>`; } if (!nm.startsWith('tile:')) return `<img src="./assets/items/${nm}.png" style="height:${IC - 8}px;width:${IC - 8}px;object-fit:contain">`;
        const n = nm.slice(5), b = BB[n] || [0, 0, 128, 256], bw = b[2] - b[0], bh = b[3] - b[1], k = Math.min(IC / bw, IC / bh);
        return `<span style="display:block;width:${IC}px;height:${IC}px;position:relative;overflow:hidden"><img src="./assets/tiles/${n}.png" style="position:absolute;width:${128 * k}px;height:${256 * k}px;left:${(IC - bw * k) / 2 - b[0] * k}px;top:${(IC - bh * k) / 2 - b[1] * k}px"></span>`; };
      const qtd = q => { q = q || ''; if (q[0] === '~') return `<b style="font-size:38px;color:#ffd24a">${q.slice(1)}</b>`; if (q === '✓') return `<b style="font-size:58px;color:#8be06a">✓</b>`;
        let m = q.match(/^(\+?\d+)\s*(.*)$/); if (m) return `<b style="font-size:58px;color:#ffd24a">${m[1]}</b>${m[2] ? `<small style="font-size:30px;margin-left:8px;color:#d8c9a8;font-weight:700">${m[2]}</small>` : ''}`;
        m = q.match(/^(\D+?)\s(\d+)$/); if (m) return `<small style="font-size:30px;margin-right:8px;color:#d8c9a8;font-weight:700">${m[1]}</small><b style="font-size:58px;color:#ffd24a">${m[2]}</b>`;
        return q ? `<b style="font-size:38px;color:#ffd24a">${q}</b>` : ''; };
      const dest = `<span style="position:absolute;inset:0;background:rgba(255,210,74,.16);box-shadow:inset 6px 0 0 #ffd24a;opacity:0;pointer-events:none"></span>`;
      const box = H.el('div', 'panel', `<div class="ptitle" style="display:flex;align-items:center;gap:18px;padding:0 22px;height:112px;box-sizing:border-box;font-size:36px;letter-spacing:3px">${sprite ? `<span style="width:${IC}px;display:flex;justify-content:center">${ic(sprite)}</span>` : ''}<span>${estacao}</span></div>` + rows.map((r, i) => r[5]
        ? `<div id="${id}r${i}" class="row" style="height:56px;display:flex;align-items:center;padding:0 22px;background:rgba(239,229,207,.14);font-size:28px;font-weight:800;letter-spacing:3px;white-space:nowrap">${r[1]}</div>`
        : `<div id="${id}r${i}" class="row" style="position:relative;display:grid;grid-template-columns:${IC}px 1fr auto;align-items:center;column-gap:18px;height:${rh}px;padding:0 22px;box-sizing:border-box">${dest}<span style="display:flex;justify-content:center;align-items:center;height:${IC}px">${ic(r[0])}</span><span style="font-size:38px;line-height:1.06;overflow-wrap:anywhere">${r[1]}</span><span style="display:flex;align-items:baseline;justify-content:flex-end;min-width:200px;white-space:nowrap">${qtd(r[2])}</span></div>`).join(''), s, `left:${Math.round((1080 - w) / 2)}px;top:${top}px;width:${w}px`);
      box.id = id; const t0 = o.at ?? (H.F[k] + 3); M.enter('#' + id, { at: t0, frames: 8, ease: 'snapSettle', from: { y: -30, scale: .96 } });
      rows.forEach((r, i) => { M.enter(`#${id}r${i}`, { at: t0 + 4 + i * 3, frames: 7, from: { x: -40 }, ease: 'softLand' });
        if (!r[5] && r[3] != null && r[3] > t0 + 10) M.kf(`#${id}r${i} > span:first-child`, 'opacity', [[0, 0], [r[3] - 3, 0], [r[3] + 3, 1], [r[3] + 30, 1], [r[3] + 40, 0]]); });   // a linha acende quando a fala chega nela
      if (o.off != null) M.hide('#' + id, o.off); return id; };
    const chip = (k, text, at, top, w = 560) => H.chip(k, text, at, `left:${Math.round((1080 - w) / 2)}px;top:${top}px;width:${w}px;text-align:center;box-sizing:border-box;white-space:nowrap`);
    const SIM = 'tile:crafted_01_16';
    // 0 — gancho
    modal(0, 'VIDRO QUEBRADO', 'Item_Glass_Broken', [['Item_Glass_Broken', 'Vidro Quebrado', 'matéria-prima', W(0, 'matéria')]]);
    // 1 — seis cacos + um carvão
    modal(1, 'FORNALHA SIMPLES', SIM, [['Item_Glass_Broken', 'Vidro Quebrado', '6', W(1, 'Seis')], ['Item_Charcoal', 'Carvão', '1', W(1, 'um carvão')], ['Item_Ceramic_Crucible_Fired', 'Cadinho Pequeno', 'vazio', W(1, 'cadinho')], ['Item_Ceramic_Crucible_Fired_Molten', 'Cadinho c/ Vidro Fundido', '✓', W(1, 'vidro fundido')]]);
    // 2 — só a simples (ou melhor) funde vidro
    modal(2, 'QUEM FUNDE VIDRO', 'Item_Ceramic_Crucible_Fired_Molten', [['tile:crafted_01_112', 'Fornalha Primitiva', 'só ferro', W(2, 'A primitiva')], [SIM, 'Fornalha Simples', 'ferro e vidro', W(2, 'simples')], ['comp:blast', 'Fornalha Avançada', 'ferro e vidro', W(2, 'ou melhor')]]);
    // 3 — o que cada uma leva
    modal(3, 'CONSTRUIR FORNALHA', SIM, [[null, 'FORNALHA SIMPLES', '', W(3, 'A simples'), null, 1], ['Item_RoughBlock', 'Blocos de Pedra', '40', W(3, 'quarenta')], ['Item_MetalBucket_Concrete', 'Concreto', '', W(3, 'concreto')], [null, 'FORNALHA PRIMITIVA', '', W(3, 'A primitiva'), null, 1], ['Item_Clay', 'Argilas', '6', W(3, 'seis')], ['Item_Rock', 'Pedras', '4', W(3, 'quatro pedras')]]);
    // 4 — areia no lugar do caco
    modal(4, 'FORNALHA SIMPLES', SIM, [['Item_Sandbag', 'Saco de Areia', '1', W(4, 'um saco')], ['Item_Charcoal', 'Carvão', '2', W(4, 'dois')], ['Item_Ceramic_Crucible_Fired', 'Cadinho Pequeno', 'vazio', W(4, 'areia')], ['Item_Ceramic_Crucible_Fired_Molten', 'Cadinho c/ Vidro Fundido', '✓', W(4, 'carvões')]]);
    // 5 — torno de oleiro
    modal(5, 'TORNO DE OLEIRO', 'tile:crafted_01_64', [['Item_Clay', 'Argila', '1', W(5, 'uma argila')], ['Item_Sandbag', 'Saco de Areia', '1', W(5, 'um saco')], ['Item_Ceramic_Crucible_Unfired', 'Cadinho (Não Queimado)', 'Cerâmica 1', W(5, 'Cerâmica um')]]);
    // 6 — forno: cru ≠ pronto
    modal(6, 'FORNO AVANÇADO', 'tile:crafted_01_57', [['Item_Ceramic_Crucible_Unfired', 'Cadinho (Não Queimado)', '1', W(6, 'cru')], ['Item_Logs', 'Tronco ou Carvão', '1', W(6, 'tronco')], ['Item_Lighter', 'Acender o fogo', '1', W(6, 'acender')], ['Item_Ceramic_Crucible_Fired', 'Cadinho Pequeno', '✓', W(6, 'fogo')]]);
    // 7 — construir o forno
    modal(7, 'FORNO PRIMITIVO · AVANÇADO', 'tile:crafted_01_56', [['Item_Clay', 'Argilas', '20', W(7, 'vinte')], ['Item_MasonsTrowel', 'Colher de Pedreiro', '', W(7, 'colher')], ['Item_ClayBrick_Fired', 'Forno Avançado queima', '6 tijolos', W(7, 'grande')], ['Item_ClayBrick_Fired', 'Forno Primitivo queima', '3 tijolos', W(7, 'pequeno')]]);
    // 8 — tubo de sopro na bancada
    modal(8, 'BANCADA DE CERÂMICA', 'tile:crafted_01_68', [['Item_Clay', 'Argilas', '2', W(8, 'duas argilas')], ['Item_Bucket_Water', 'Água', '', W(8, 'água')], ['Item_Ceramic_Glasspipe_Unfired', 'Tubo (Não Queimado)', 'Cerâmica 2', W(8, 'bancada'), W(8, 'forno')], ['Item_Ceramic_Glasspipe_Fired', 'Tubo de Sopro de Vidro', '✓', W(8, 'forno')]]);
    // 9 — soprar
    modal(9, 'VIDRARIA · SOPRAR', 'Item_DrinkingGlass', [['Item_DrinkingGlass', 'Copo', 'nível 2', W(9, 'copo')], ['Item_GlassBottle', 'Garrafa', 'nível 3', W(9, 'garrafa')], ['Item_GlassJar', 'Pote', 'nível 5', W(9, 'pote')], ['Item_Glass_HurricanLantern', 'Vidro de Lanterna', 'nível 7', W(9, 'lanterna')], ['Item_GlassWine', 'Taça de Vinho', 'nível 7', W(9, 'taça')]]);
    // 10 — vidraça e espelho
    modal(10, 'MOLDE CERÂMICO PARA CHAPA', 'Item_ClayMold_GlassPane_Fired', [['Item_GlassPane', 'Vidraça', 'sem nível', W(10, 'vidraça')], ['Item_ClayMold_GlassPane_Fired', 'Molde Cerâmico para Chapa', '', W(10, 'molde')], ['Item_Mirror', 'Espelho', 'Vidraria 4', W(10, 'Vidraria quatro')], ['Item_MetalSheetSmall', 'Chapa de Aço - Pequena', '1', W(10, 'chapa pequena')]]);
    // 11 — ferro no cadinho, depois a barra
    { const out = W(11, 'Quatro cadinhos');
      modal(11, 'FORNALHA SIMPLES', SIM, [['Item_Charcoal', 'Carvão', '4', W(11, 'quatro carvões'), out - 8], ['Item_IronChunk', 'Item grande de ferro', '1', W(11, 'item grande'), out - 8], ['Item_Ceramic_Crucible_MoltenIron', 'Cadinho c/ Ferro', '✓', W(11, 'item grande') + 18, out - 8]], { off: out - 8 });
      modal(11, 'FORNALHA SIMPLES · BARRA', SIM, [['Item_Ceramic_Crucible_MoltenIron', 'Cadinhos c/ Ferro', '4', out], ['Item_Charcoal', 'Carvão', '4', W(11, 'quatro carvões', true)], ['Item_CeramicCast_LongBar_Fired', 'Molde Cerâmico para Barra', '', W(11, 'molde')], ['Item_IronBar_Whole', 'Barra de Ferro', '1', W(11, 'uma barra')]], { at: out }); }
    // 12 — aço
    modal(12, 'AÇO · COQUE', 'comp:blast', [[null, 'FORNALHA AVANÇADA', '', W(12, 'fornalha avançada'), null, 1], ['Item_CokeCoal', 'Carvão Coque', '', W(12, 'coque')], ['Item_Limestone', 'Calcário', '', W(12, 'calcário')], [null, 'FORNO ABOBADADO', '', W(12, 'forno abobadado'), null, 1], ['Item_Charcoal', 'Carvão', '8', W(12, 'oito')], ['Item_CokeCoal', 'Carvão Coque', '4', W(12, 'quatro')]]);
    // 13 — a bigorna
    {
      modal(13, 'FORNALHA SIMPLES · BIGORNA', SIM, [['Item_Ceramic_Crucible_MoltenIron', 'Cadinhos c/ Ferro', '32', W(13, 'trinta e dois')], ['Item_Charcoal', 'Carvão', '10', W(13, 'dez carvões')], ['Item_Ceramic_Anvil_Fired', 'Molde para Bigorna', '', W(13, 'molde')], ['Item_Anvil_Forged', 'Bigorna de Ferreiro', '✓', W(13, 'molde') + 24]]); }
    // 14 — livros
    modal(14, 'LIVROS', 'Item_Book_Generic', [['Item_Book_Generic', 'Cerâmica I a V', '~1 a 9', W(14, 'Cerâmica')], ['Item_Book_Generic', 'Vidraria I a V', '~1 a 9', W(14, 'Vidraria')], [null, 'Traço Artesanato', '+1 nível', W(14, 'Artesanato')]]);
    // 15 — fecho
    modal(15, 'VOCÊ FUNDE PRIMEIRO?', 'Item_Mirror', [['Item_Mirror', 'Espelho', 'Vidraria 4', W(15, 'Espelho')], ['Item_Anvil_Forged', 'Bigorna de Ferreiro', '32', W(15, 'bigorna')]]);
    chip(15, 'COMENTA AÍ', W(15, 'o que você'), 970, 440); H.follow(15, W(15, 'funde primeiro'));
  }
};
