// EP 40 — Ferraria (B42.22) — RASCUNHO v3 (08/12/2026; v3 = fornalha simples sem bigorna na cena 3 (Alvenaria); v2 = v2 = revisão dos ícones: ícones trocam junto com a fala, carvão na receita do pedaço, armadura com o ícone da armadura, livros 1 ao 10; rótulos curtos de 1 linha): roteiro em roteiros/ep40-ferraria.md; fatos em info-validada/ferraria.md (fer-*).
// Voz provisória (Piper) pelo previa.bat: ele refaz T e END. Número só os da tabela de fatos. W(i, 'trecho') = quadro em que a voz chega ao trecho.
const LAB = 'PROJECT ZOMBOID · <b>FERRARIA</b>';
const TXT = [
  "Sucata de ferro não vira nada com a pinça errada.",
  "Tudo começa no carvão. Dois troncos no poço de carvão rendem doze carvões.",
  "A forja vem em três: primitiva, simples e avançada. Cada uma faz o que a anterior faz.",
  "A primitiva leva dez pedras e uma bigorna de pedra. A simples pede trinta blocos de pedra e uma bigorna de ferreiro. Já a fornalha simples não leva bigorna: quarenta blocos de pedra. E com o traço Alvenaria, você já começa sabendo construir.",
  "Na forja, a sucata vira pedaço: dois carvões, martelo e pinça de ferreiro.",
  "Quatro pedaços e quatro carvões fazem uma barra. Ferraria zero, e já dá experiência.",
  "Precisa de menos? Um pedaço e um carvão fazem um quarto de barra. Aqui a pinça de madeira serve.",
  "Mas só nisso. A pinça de ferreiro você mesmo forja.",
  "Ela pede Ferraria um, três carvões e dois quartos de barra. No nível três, o jogo ensina sozinho.",
  "Chapa de aço pede Ferraria quatro. A chapa pequena é a base das armaduras.",
  "Os livros de Ferraria vão do um ao dez, em cinco volumes.",
  "Ou comece com Conhecimento em Ferraria: seis pontos, e já vem com Ferraria dois.",
  "Você forjaria primeiro a pinça ou a armadura?"
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_IronScrap", "Item_IronChunk", "Item_IronBar_Whole", "Item_IronBar_Quarter", "Item_IronBar_Half", "Item_Charcoal", "Item_Logs", "Item_BlacksmithTongs", "Item_TwigTongs", "Item_Hammer", "Item_Anvil_Stone", "Item_Anvil_Forged", "Item_Rock", "Item_SheetMetal", "Item_MetalSheetSmall", "Item_SteelChunk", "Item_Book_Generic", "Item_Bellows_Large", "Item_Bucket", "Item_RoughBlock", "Item_Metal_Cuirass", "trait_blacksmith", "trait_mason"],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'exterior-dia' },
  T: [0.0, 3.41, 8.64, 15.02, 29.46, 34.76, 39.96, 46.11, 49.47, 55.55, 60.21, 63.61, 68.19], END: 70.65,
  scenes: [{ at: 0 }].concat(Array.from({ length: 11 }, (_, k) => ({ at: k + 1, lab: LAB }))).concat([{ at: 12 }]),
  titles: [
    { i: 0, a: "Pinça errada:", b: "sucata parada", aSize: 100, size: 100 },
    { i: 1, a: "2 troncos", b: "12 carvões", aSize: 110, size: 120, col: 'yellow' },
    { i: 2, a: "3 forjas", b: "uma por nível", aSize: 110, size: 110, col: 'green' },
    { i: 3, a: "Construir", b: "forja e fornalha", aSize: 110, size: 96, col: 'green' },
    { i: 4, a: "Sucata →", b: "pedaço", aSize: 110, size: 120, col: 'green' },
    { i: 5, a: "4 pedaços", b: "= 1 barra", aSize: 110, size: 120, col: 'yellow' },
    { i: 6, a: "Quarto de", b: "barra", aSize: 110, size: 120, col: 'green' },
    { i: 7, a: "A pinça", b: "você forja", aSize: 110, size: 120, col: 'yellow' },
    { i: 8, a: "Pinça:", b: "Ferraria 1", aSize: 110, size: 120, col: 'yellow' },
    { i: 9, a: "Chapa de aço:", b: "Ferraria 4", aSize: 100, size: 100, col: 'yellow' },
    { i: 10, a: "5 livros", b: "do 1 ao 10", aSize: 110, size: 120, col: 'green' },
    { i: 11, a: "Já começa", b: "com Ferraria 2", aSize: 110, size: 100, col: 'green' },
    { i: 12, a: "Pinça ou", b: "armadura?", aSize: 110, size: 120, col: 'green' }
  ],
  extras(H) {
    const { F, C, M } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 40) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    // 0 — gancho: a pinça de madeira não pega a sucata
    H.items(0, [["Item_IronScrap", "SUCATA", W(0, 'Sucata')], ["Item_TwigTongs", "PINÇA", W(0, 'pinça')]], { top: 560, size: 190, gap: 60 });
    seq(0, [["PINÇA ERRADA", RD, W(0, 'com a pinça'), null]], 1420, 44);
    // 1 — carvão
    H.items(1, [["Item_Logs", "2 TRONCOS", W(1, 'Dois troncos')], ["Item_Charcoal", "12 CARVÕES", W(1, 'doze')]], { top: 560, size: 190, gap: 60 });
    seq(1, [["POÇO DE CARVÃO", Y, W(1, 'poço'), W(1, 'rendem')], ["2 TRONCOS → 12 CARVÕES", G, W(1, 'rendem'), null]], 1420, 40);
    // 2 — três forjas, uma por palavra
    seq(2, [["FORJA PRIMITIVA", B, W(2, 'primitiva'), W(2, 'simples')], ["FORJA SIMPLES", B, W(2, 'simples'), W(2, 'avançada')], ["FORJA AVANÇADA", B, W(2, 'avançada'), W(2, 'Cada')], ["CADA UMA FAZ O DA ANTERIOR", G, W(2, 'Cada'), null]], 1420, 40);
    // 3 — como construir
    // primitiva → simples: os ícones trocam junto com a fala (antes ficavam os da primitiva na parte da simples)
    H.items(3, [["Item_Rock", "10 PEDRAS", W(3, 'dez pedras')], ["Item_Anvil_Stone", "BIGORNA", W(3, 'bigorna de pedra')]], { top: 540, size: 170, gap: 60, off: W(3, 'A simples') });
    H.items(3, [["Item_RoughBlock", "30 BLOCOS", W(3, 'trinta')], ["Item_Anvil_Forged", "BIGORNA", W(3, 'uma bigorna de ferreiro')]], { top: 540, size: 170, gap: 60, off: W(3, 'Já a fornalha') });
    // fornalha simples (fer-fornalha-simples, fer-fornalha-traco): 40 blocos e SEM bigorna; o traço Alvenaria (ou Conhecimento em Ferraria) já traz a receita
    H.items(3, [["Item_RoughBlock", "40 BLOCOS", W(3, 'quarenta')], ["trait_mason", "ALVENARIA", W(3, 'Alvenaria')]], { top: 540, size: 170, gap: 60 });
    seq(3, [["PRIMITIVA: PEDRAS + BIGORNA DE PEDRA", G, W(3, 'primitiva'), W(3, 'A simples')], ["SIMPLES: 30 BLOCOS DE PEDRA", Y, W(3, 'A simples'), W(3, 'uma bigorna de ferreiro')], ["+ BIGORNA DE FERREIRO", Y, W(3, 'uma bigorna de ferreiro'), W(3, 'Já a fornalha')],
      ["FORNALHA SIMPLES: SEM BIGORNA", G, W(3, 'Já a fornalha'), W(3, 'Alvenaria')], ["ALVENARIA: JÁ SABE CONSTRUIR", G, W(3, 'Alvenaria'), null]], 1420, 34);
    // 4 — sucata → pedaço
    H.items(4, [["Item_IronScrap", "SUCATA", W(4, 'sucata')], ["Item_Charcoal", "2 CARVÕES", W(4, 'dois carvões')], ["Item_IronChunk", "PEDAÇO", W(4, 'pedaço')]], { top: 540, size: 170, gap: 40 });
    seq(4, [["2 CARVÕES", Y, W(4, 'dois carvões'), W(4, 'martelo')], ["+ MARTELO", B, W(4, 'martelo'), W(4, 'pinça de ferreiro')], ["+ PINÇA DE FERREIRO", G, W(4, 'pinça de ferreiro'), null]], 1420, 42);
    // 5 — pedaços → barra
    H.items(5, [["Item_IronChunk", "4 PEDAÇOS", W(5, 'Quatro pedaços')], ["Item_Charcoal", "4 CARVÕES", W(5, 'quatro carvões')], ["Item_IronBar_Whole", "1 BARRA", W(5, 'uma barra')]], { left: 130, top: 540, size: 150, gap: 24 });
    seq(5, [["FERRARIA 0", G, W(5, 'Ferraria zero'), W(5, 'experiência')], ["JÁ DÁ EXPERIÊNCIA", Y, W(5, 'experiência'), null]], 1420, 42);
    // 6 — quarto de barra com a pinça de madeira
    H.items(6, [["Item_IronChunk", "1 PEDAÇO", W(6, 'Um pedaço')], ["Item_Charcoal", "1 CARVÃO", W(6, 'um carvão')], ["Item_IronBar_Quarter", "QUARTO", W(6, 'quarto')]], { left: 130, top: 540, size: 150, gap: 24 });
    seq(6, [["PINÇA DE MADEIRA SERVE", G, W(6, 'pinça de madeira'), null]], 1420, 42);
    // 7 — só nisso; a de ferreiro se forja
    H.items(7, [["Item_TwigTongs", "MADEIRA", W(7, 'Mas só')], ["Item_BlacksmithTongs", "FERREIRO", W(7, 'A pinça de ferreiro')]], { top: 540, size: 190, gap: 60 });
    seq(7, [["MADEIRA: QUARTO E MEIA BARRA", Y, W(7, 'Mas só'), W(7, 'A pinça de ferreiro')], ["A DE FERREIRO: VOCÊ FORJA", G, W(7, 'A pinça de ferreiro'), null]], 1420, 38);
    // 8 — receita da pinça
    H.items(8, [["Item_Charcoal", "3 CARVÕES", W(8, 'três carvões')], ["Item_IronBar_Quarter", "2 QUARTOS", W(8, 'dois quartos')], ["Item_BlacksmithTongs", "PINÇA", W(8, 'No nível')]], { top: 540, size: 170, gap: 40 });
    seq(8, [["FERRARIA 1", Y, W(8, 'Ferraria um'), W(8, 'No nível')], ["NÍVEL 3: O JOGO ENSINA SOZINHO", G, W(8, 'No nível'), null]], 1420, 38);
    // 9 — chapa de aço
    H.items(9, [["Item_SheetMetal", "CHAPA", W(9, 'Chapa de aço')], ["Item_MetalSheetSmall", "PEQUENA", W(9, 'chapa pequena')], ["Item_Metal_Cuirass", "ARMADURA", W(9, 'base')]], { top: 540, size: 170, gap: 40 });
    seq(9, [["FERRARIA 4", Y, W(9, 'Ferraria quatro'), W(9, 'A chapa')], ["BASE DAS ARMADURAS", G, W(9, 'base'), null]], 1420, 44);
    // 10 — livros
    // fer-livros: I a V, dois níveis cada (I = 1–2 … V = 9–10); antes o chip dizia "1 ao 9", contra a fala e o título
    H.items(10, [["Item_Book_Generic", "FERRARIA I<br>NÍV. 1-2", W(10, 'um')], ["Item_Book_Generic", "FERRARIA III<br>NÍV. 5-6", W(10, 'ao dez')], ["Item_Book_Generic", "FERRARIA V<br>NÍV. 9-10", W(10, 'ao dez')]], { top: 540, size: 180, gap: 40 });
    seq(10, [["5 VOLUMES · NÍVEL 1 AO 10", G, W(10, 'cinco'), null]], 1420, 42);
    // 11 — traço
    H.item(11, 'trait_blacksmith', 'CONHECIMENTO', W(11, 'Conhecimento'), { left: 410, top: 540, size: 260 });
    seq(11, [["CUSTA 6 PONTOS", Y, W(11, 'seis'), W(11, 'e já vem')], ["FERRARIA +2", G, W(11, 'e já vem'), null]], 1420, 44);
    // 12 — CTA
    H.items(12, [["Item_BlacksmithTongs", "PINÇA", P(12, .05)], ["Item_Metal_Cuirass", "ARMADURA", P(12, .15)]], { top: 520, size: 190, gap: 70 });
    seq(12, [["COMENTA AÍ", G, P(12, .6), null]], 1420, 44);
  }
};
