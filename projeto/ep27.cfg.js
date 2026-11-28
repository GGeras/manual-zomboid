// EP 27 — Resfriado e Doença (B42.22) — v7 (28/11): roteiro e cenas refeitos nas regras novas.
const LAB = 'PROJECT ZOMBOID · <b>RESFRIADO</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Tissue", "Item_CommonMallow", "Item_LemonGrass", "Item_Soap", "Item_Pot_Forged_Stew", "trait_resilient", "trait_pronetoillness"],
  OFF: 1.3,
  luz: { padrao: 'interior-tarde', 0: 'exterior-noite', 1: 'chuva', 2: 'chuva', 5: 'exterior-dia', 6: 'exterior-dia', 7: 'exterior-dia', 8: 'interior-noite', 13: 'chuva' },
  T: [0.0, 3.61, 8.25, 10.07, 17.89, 23.65, 32.35, 37.56, 42.57, 49.06, 53.09, 55.99, 61.7, 67.62], END: 74.37,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10, lab: LAB }, { at: 11, lab: LAB }, { at: 12, lab: LAB }, { at: 13 }],
  titles: [
    { i: 0, a: "Um espirro", b: "te entrega", aSize: 110, size: 128 },
    { i: 1, a: "Molhado ou", b: "congelando", aSize: 104, size: 120 },
    { i: 2, a: "Tempo demais", b: "= resfriado", aSize: 96, size: 120 },
    { i: 3, a: "Resfriado:", b: "4 níveis", col: 'yellow', aSize: 104, size: 128 },
    { i: 4, a: "Espirro,", b: "depois tosse", aSize: 104, size: 112 },
    { i: 5, a: "Agachado...", b: "atchim!", aSize: 104, size: 128 },
    { i: 6, a: "Lenço de Papel", b: "abafa", col: 'green', aSize: 90, size: 128 },
    { i: 7, a: "Malva-comum", b: "alivia", col: 'green', aSize: 96, size: 128 },
    { i: 8, a: "Doença é", b: "outro aviso", aSize: 104, size: 120 },
    { i: 9, a: "Cozinhar", b: "reduz o risco", col: 'green', aSize: 104, size: 104 },
    { i: 10, a: "Capim-limão", b: "trata", col: 'green', aSize: 96, size: 128 },
    { i: 11, a: "Tome", b: "banho", col: 'green', aSize: 110, size: 128 },
    { i: 12, a: "Traços", b: "que contam", col: 'yellow', aSize: 110, size: 120 },
    { i: 13, a: "Leve com você:", b: "lenço e malva", col: 'green', aSize: 88, size: 104 }
  ],
  extras(H) {
    const { F, C, M, el } = H;
    // P(i, k) = fração k da cena i (mesma conta do len * k do ep27.js e do "k" dos sons)
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const Y = '#ffb020', RD = '#ff3d55', G = '#8fe04a', B = '#efe5cf';
    const tag = (k, txt, col, at, end, top = 590, left = 60) => { const id = H.chip(k, txt, at, `${left === 'C' ? 'left:0;right:0;margin:0 auto' : left === 'R' ? 'right:60px' : 'left:' + left + 'px'};width:max-content;white-space:nowrap;top:${top}px;color:${col};font:800 44px/1.15 var(--mono);padding:16px 26px;border-color:${col}`); if (end != null) M.hide('#' + id, end); return id; };
    el('style', null, `.moodle{width:160px;height:160px}.mtag{width:240px;font-size:32px;line-height:1.2;margin-top:24px;white-space:nowrap;text-align:center}
      .tr{position:absolute;left:70px;width:940px;height:200px;box-sizing:border-box;background:rgba(10,10,10,.94);border:3px solid #8a8a7a;display:grid;grid-template-columns:190px 1fr 200px;align-items:center;font-family:var(--mono)}
      .tr img{width:140px;height:140px;margin-left:30px;image-rendering:pixelated}.tr .nm{font:800 52px/1.1 var(--mono);color:#fff}.tr .ds{font:700 34px/1.3 var(--mono);margin-top:10px;color:${B}}
      .tr .cst{font:800 64px/1 var(--mono);text-align:right;padding-right:36px;white-space:nowrap}`, document.head);
    const mood = (k, ic, tg, at, off, left = 700, top = 590) => { const id = H.moodle(k, ic, tg, at, false, off, top), m = document.getElementById(id); m.style.left = left + 'px'; m.nextElementSibling.style.left = (left - 40) + 'px'; return id; };
    const row = (k, list, o = {}) => H.items(k, list, Object.assign({ top: 580, size: 190, gap: 30 }, o));
    // 0 gancho
    tag(0, "ATCHIM!", Y, P(0, 0.40), P(0, 0.62), 600);
    tag(0, "A HORDA ESCUTOU", RD, P(0, 0.62), null, 600);
    // 1 causa
    mood(1, 'pz:Status_Wet', "MOLHADO", P(1, 0.14), null, 160, 570);
    mood(1, 'pz:Status_TemperatureLow', "CONGELANDO", P(1, 0.56), null, 620, 570);
    // 2 resfriado
    tag(2, "MUITO TEMPO ASSIM", Y, P(2, 0.10), P(2, 0.52), 600);
    tag(2, "→ RESFRIADO", RD, P(2, 0.52), null, 600);
    // 3 níveis (um por vez, empilhados)
    tag(3, "1 · NARIZ ESCORRENDO", B, P(3, 0.24), null, 570);
    tag(3, "2 · RESFRIADO", Y, P(3, 0.44), null, 678);
    tag(3, "3 · RESFRIADO FORTE", Y, P(3, 0.60), null, 786);
    tag(3, "4 · RESFRIADO TERRÍVEL", RD, P(3, 0.76), null, 894);
    // 4 sintomas
    tag(4, "ESPIRROS", Y, P(4, 0.14), P(4, 0.42), 600);
    tag(4, "DEPOIS, TOSSE", Y, P(4, 0.42), P(4, 0.66), 600);
    tag(4, "MAL E MAIS LENTO", RD, P(4, 0.66), null, 600);
    // 5 exemplo
    tag(5, "AGACHADO, EM SILÊNCIO", B, P(5, 0.08), P(5, 0.38), 600);
    tag(5, "ZUMBIS POR PERTO", Y, P(5, 0.38), P(5, 0.66), 600);
    tag(5, "BARULHO ATRAI ZUMBI", RD, P(5, 0.72), null, 600);
    // 6 lenço
    row(6, [["Item_Tissue", "LENÇO DE PAPEL", P(6, 0.10)]], { left: 60, size: 290 });
    tag(6, "EQUIPE O LENÇO", G, P(6, 0.30), P(6, 0.66), 640, 'R');
    tag(6, "SOM ABAFADO ✓", G, P(6, 0.66), null, 640, 'R');
    // 7 malva
    row(7, [["Item_CommonMallow", "MALVA-COMUM", P(7, 0.16)]], { left: 80 });
    tag(7, "ALIVIA O RESFRIADO", G, P(7, 0.34), P(7, 0.60), 640, 'R');
    tag(7, "ACHE NA COLETA", G, P(7, 0.60), null, 640, 'R');
    // 8 doença
    mood(8, 'pz:Mood_Ill', "DOENÇA", P(8, 0.08), null, 720, 580);
    tag(8, "MAL-ESTAR", B, P(8, 0.20), P(8, 0.70), 570);
    tag(8, "NÁUSEA", Y, P(8, 0.30), P(8, 0.70), 678);
    tag(8, "DOENÇA", Y, P(8, 0.40), P(8, 0.70), 786);
    tag(8, "FEBRE", RD, P(8, 0.50), P(8, 0.70), 894);
    tag(8, "\"VIRAR COMIDA DE RATO\"", RD, P(8, 0.72), null, 860);
    // 9 cozinhar
    row(9, [["Item_Pot_Forged_Stew", "ENSOPADO", P(9, 0.14)]], { left: 80 });
    tag(9, "MENOS INTOXICAÇÃO", G, P(9, 0.52), null, 640, 'R');
    // 10 capim
    row(10, [["Item_LemonGrass", "CAPIM-LIMÃO", P(10, 0.26)]], { left: 80 });
    tag(10, "INTOXICAÇÃO LEVE ✓", G, P(10, 0.55), null, 640, 'R');
    // 11 banho
    tag(11, "FERIDA SUJA INFECCIONA", RD, P(11, 0.20), P(11, 0.62), 600, 'C');
    row(11, [["Item_Soap", "SABÃO", P(11, 0.64)]], { left: 80 });
    tag(11, "LIMPA MELHOR ✓", G, P(11, 0.76), null, 640, 'R');
    // 12 traços
    let n = 0; const card = (k, ic, nm, ds, pts, col, at, top) => { const e = el('div', 'tr ins', `<img src="assets/items/${ic}.png"><div><div class="nm">${nm}</div><div class="ds">${ds}</div></div><div class="cst" style="color:${col}">${pts}</div>`, H.sc(k), `top:${top}px;border-color:${col}`); e.id = 'tr27' + (n++);
      M.enter('#' + e.id, { at, frames: 10, ease: 'snapSettle', from: { x: -60, opacity: 0 } }); };
    tag(12, "CUSTO EM PONTOS", Y, P(12, 0.14), null, 525, 'C');
    card(12, 'trait_resilient', 'Resiliente', 'menos doença<br>zumbifica devagar', '−4', RD, P(12, 0.28), 620);
    card(12, 'trait_pronetoillness', 'Baixa Imunidade', 'mais doença<br>zumbifica rápido', '+4', G, P(12, 0.68), 835);
    // 13 fecho
    row(13, [["Item_Tissue", "LENÇO", P(13, 0.28)], ["Item_CommonMallow", "MALVA", P(13, 0.46)]], { top: 560, size: 180 });
    tag(13, "SALVA E COMENTA", G, P(13, 0.74), null, 840, 300);
  }
};
