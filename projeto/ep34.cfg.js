// EP 34 — Sementes (B42.22) — RASCUNHO v1 (05/12). Fatos: info-validada/sementes.md. W(i, 'trecho') = quadro em que a voz chega ao trecho.
const LAB = 'PROJECT ZOMBOID · <b>SEMENTES</b>';
const TXT = [
 "Não joga fora o tomate podre: ele ainda dá semente.",
 "Com uma faca ou pinça, Coletar Sementes tira uma semente de cada tomate. Pimentão, pepino e abóbora também.",
 "Cada semente planta um quadrado. Juntou várias, montou o canteiro.",
 "E a batata nem precisa disso: planta a própria batata, se estiver inteira, crua e sem estar podre.",
 "Já o repolho só dá semente se passar do ponto, até aparecer como Florescendo.",
 "Aí você leva a colheita e ainda ganha sementes: metade do número de colhidos.",
 "Mas continue cuidando. Faltou água ou veio doença forte, ela não chega lá. E se esperar demais, apodrece.",
 "O que você plantaria primeiro: tomate ou batata?"
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_TomatoRotten", "Item_Tomato", "Item_Seeds_Tomato", "Item_Seeds_Generic", "Item_Potato", "Item_PotatoRotten", "Item_KnifeParing", "Item_Tweezers", "Item_BellPepper", "Item_Cucumber", "Item_Pumpkin", "Item_Cabbage", "Item_WateringCan"],
  OFF: 1.3,
  luz: { padrao: 'exterior-dia', 0: 'interior-tarde', 1: 'interior-tarde' },
  T: [0.0, 3.45, 11.14, 15.32, 21.42, 26.59, 31.27, 38.67], END: 41.8,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7 }],
  titles: [
    { i: 0, a: "Tomate podre", b: "vira horta", aSize: 96, size: 120, col: 'green' },
    { i: 1, a: "Coletar", b: "Sementes", aSize: 110, size: 120, col: 'yellow' },
    { i: 2, a: "1 semente:", b: "1 quadrado", aSize: 104, size: 112, col: 'green' },
    { i: 3, a: "Batata planta", b: "batata", aSize: 90, size: 120 },
    { i: 4, a: "Repolho:", b: "Florescendo", aSize: 110, size: 104, col: 'yellow' },
    { i: 5, a: "Colheita", b: "+ sementes", aSize: 110, size: 110, col: 'green' },
    { i: 6, a: "Não largue", b: "a planta", aSize: 104, size: 120 },
    { i: 7, a: "Tomate ou", b: "batata?", aSize: 104, size: 120, col: 'green' }
  ],
  extras(H) {
    const { F, C, M } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * (i + 1 < F.length ? C(i + 1) - C(i) : Math.round((window.EP.END - window.EP.T[i]) * 30)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    // chip centralizado; end = quadro em que some
    const tag = (k, txt, col, at, end, top = 580, fs = 40) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;white-space:nowrap;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:16px 28px;border-color:${col}`); if (end != null) M.hide('#' + id, end); };
    const row = (k, list, top = 580, size = 170) => H.items(k, list, { top, size, gap: 36 });
    // 0 gancho
    tag(0, "TOMATE PODRE", RD, W(0, 'tomate'), W(0, 'ele ainda'), 580);
    tag(0, "AINDA DÁ SEMENTE ✓", G, W(0, 'ele ainda'), null, 580);
    // 1 ferramenta e outros frutos
    H.items(1, [['Item_KnifeParing', 'FACA', W(1, 'faca')], ['Item_Tweezers', 'PINÇA', W(1, 'pinça')]], { top: 560, size: 170, gap: 36, off: W(1, 'Pimentão') });
    tag(1, "COLETAR SEMENTES", Y, W(1, 'Coletar'), W(1, 'Pimentão'), 790);
    tag(1, "1 TOMATE = 1 SEMENTE", G, W(1, 'uma semente de'), W(1, 'Pimentão'), 872);
    H.items(1, [['Item_BellPepper', 'PIMENTÃO', W(1, 'Pimentão')], ['Item_Cucumber', 'PEPINO', W(1, 'pepino')], ['Item_Pumpkin', 'ABÓBORA', W(1, 'abóbora')]], { top: 560, size: 170, gap: 36 });
    // 2 plantar
    H.item(2, 'Item_Seeds_Tomato', 'SEMENTE', W(2, 'semente'), { left: 440, top: 580, size: 190 });
    tag(2, "JUNTOU VÁRIAS: CANTEIRO", G, W(2, 'Juntou'), null, 800, 36);
    // 3 batata
    H.item(3, 'Item_Potato', 'BATATA', W(3, 'batata'), { left: 440, top: 560, size: 190 });
    tag(3, "INTEIRA ✓", G, W(3, 'inteira'), null, 780, 34);
    tag(3, "CRUA ✓", G, W(3, 'crua'), null, 870, 34);
    tag(3, "PODRE ✗", RD, W(3, 'sem estar'), null, 960, 34);
    tag(3, "PLANTA O PRÓPRIO ALIMENTO", B, P(3, .08), W(3, 'própria'), 800, 34);
    tag(3, "BATATA VIRA PLANTIO", G, W(3, 'própria'), W(3, 'inteira'), 800, 34);
    // 4 florescendo
    tag(4, "PRONTA PARA COLHEITA", B, P(4, .08), W(4, 'até aparecer'), 580, 38);
    tag(4, "FLORESCENDO", Y, W(4, 'Florescendo'), null, 580, 48);
    tag(4, "PASSOU DO PONTO", G, W(4, 'passar'), null, 690, 36);
    // 5 quantidade (exemplo)
    H.item(5, 'Item_Cabbage', 'COLHEITA', W(5, 'colheita'), { left: 440, top: 560, size: 190 });
    tag(5, "EXEMPLO: 4 REPOLHOS", B, W(5, 'metade'), null, 780, 34);
    tag(5, "+ 2 SEMENTES", G, W(5, 'do número'), null, 870, 40);
    // 6 cuidado
    H.item(6, 'Item_WateringCan', 'ÁGUA', W(6, 'continue'), { left: 440, top: 560, size: 190 });
    tag(6, "SEM ÁGUA OU DOENTE ✗", RD, W(6, 'Faltou'), W(6, 'ela não'), 815, 36);
    tag(6, "NÃO CHEGA A FLORESCER", RD, W(6, 'ela não'), W(6, 'E se'), 815, 36);
    tag(6, "ESPEROU DEMAIS: APODRECE", RD, W(6, 'E se'), null, 815, 34);
    tag(6, "PERDEU A SEMENTE", RD, W(6, 'apodrece'), null, 910, 36);
    // 7 CTA
    row(7, [['Item_Tomato', 'TOMATE', W(7, 'tomate')], ['Item_Potato', 'BATATA', W(7, 'batata')]], 580, 180);
    tag(7, "COMENTA AÍ", G, P(7, 1.1), null, 820, 36);
  }
};
