// EP 30 — Pesca (B42.22) — RASCUNHO v1 (29/11): tempos da voz ElevenLabs (n30.mp3). Fatos: info-validada/pesca.md.
// Painéis 2D: um elemento por vez, chips curtos, ícones originais. Peixe só em ícone. Sem print do minigame: medidor de tensão = barra sem número.
// PENDENTE: nomes PT-BR dos itens (vara improvisada, linha de pesca, barbante, clipe, minhoca) a conferir em Translate/PTBR da 42.22.
const LAB = 'PROJECT ZOMBOID · <b>PESCA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_FishingRod', 'Item_FishingRod_crafted', 'Item_FishingLine', 'Item_Twine', 'Item_FishHook', 'Item_Paperclip', 'Item_Worm', 'Item_Fish_Bluegill', 'trait_fishing'],
  OFF: 1.3,
  luz: { padrao: 'exterior-dia', 0: 'dawn', 1: 'dawn', 7: 'chuva', 8: 'neblina', 9: 'exterior-tarde', 10: 'dawn' },
  T: [0.0, 4.21, 13.03, 16.14, 21.7, 27.57, 33.97, 38.34, 44.41, 47.43, 52.74], END: 58.79,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10, lab: LAB }],
  titles: [
    { i: 0, a: "Não é", b: "azar", aSize: 96, size: 110 },
    { i: 1, a: "Nível define", b: "o peso", aSize: 96, size: 110 },
    { i: 2, a: "O que", b: "levar", aSize: 96, size: 110 },
    { i: 3, a: "Vara e", b: "linha", aSize: 96, size: 110 },
    { i: 4, a: "Anzol e", b: "minhoca", aSize: 96, size: 110 },
    { i: 5, a: "Como", b: "lançar", aSize: 96, size: 110 },
    { i: 6, a: "Tensão", b: "", col: 'yellow', aSize: 96, size: 110 },
    { i: 7, a: "Melhor", b: "hora", col: 'green', aSize: 96, size: 110 },
    { i: 8, a: "O que", b: "atrapalha", aSize: 96, size: 110 },
    { i: 9, a: "Silêncio", b: "", aSize: 96, size: 110 },
    { i: 10, a: "Qual", b: "horário?", col: 'green', aSize: 96, size: 110 }
  ],
  extras(H) {
    const { F, C, M, el } = H;
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const Y = '#ffb020', RD = '#ff3d55', G = '#8fe04a', B = '#efe5cf', AZ = '#4aa8ff', DIM = '#3a3a32';
    let n = 0; const nid = p => 'k30' + p + (n++);
    const tag = (k, txt, col, at, end, top = 800, left = 60, fs = 40) => { const id = H.chip(k, txt, at, `${left === 'C' ? 'left:0;right:0;margin:0 auto' : left === 'R' ? 'right:60px' : 'left:' + left + 'px'};width:max-content;white-space:nowrap;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:14px 24px;border-color:${col}`); if (end != null) M.hide('#' + id, end); return id; };
    el('style', null, `.niv{position:absolute;left:60px;width:960px;box-sizing:border-box;background:rgba(14,14,12,.82);border:2px solid #6a6a5a;border-radius:12px;padding:18px 22px;font:800 34px/1.2 var(--mono);color:${B}}
      .niv .q{display:grid;grid-template-columns:repeat(10,1fr);gap:8px;margin-top:14px}.niv .q b{height:46px;border-radius:5px;background:${DIM}}
      .cmp{position:absolute;left:60px;width:960px;box-sizing:border-box;background:rgba(14,14,12,.82);border:2px solid #6a6a5a;border-radius:12px;padding:16px 22px;display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:center;font:800 32px/1.2 var(--mono);color:${B}}
      .cmp img{width:110px;height:110px;image-rendering:pixelated}.cmp .tr{height:30px;background:#2a2a24;border-radius:6px;overflow:hidden;margin-top:10px}.cmp .tr i{display:block;height:100%;transform-origin:left}`, document.head);
    // barra de nível de 10 quadrados (nível da habilidade): acende até "ate" no quadro "at2"
    const nivel = (k, at, keys, top) => { const e = el('div', 'niv', `PESCA<div class="q">${Array.from({ length: 10 }, (_, i) => `<b id="k30q${k}_${i}"></b>`).join('')}</div>`, H.sc(k), `top:${top}px`);
      e.id = nid('niv'); M.enter('#' + e.id, { at, frames: 9, ease: 'snapSettle', from: { y: 30, opacity: 0 } });
      keys.forEach(([f, ate]) => { for (let i = 0; i < ate; i++) M.kf(`#k30q${k}_${i}`, 'opacity', [[f - 1, .25], [f + i * 2, 1]]); });
      for (let i = 0; i < 10; i++) document.getElementById(`k30q${k}_${i}`).style.background = Y; return e.id; };
    // comparação: ícone + nome + barra sem número (keys = escala da barra)
    const cmp = (k, ic, nome, col, w, at, end, top) => { const id = nid('cb'); const e = el('div', 'cmp', `<img src="assets/items/${ic}.png"><div>${nome}<div class="tr"><i id="${id}" style="background:${col};width:100%"></i></div></div>`, H.sc(k), `top:${top}px`);
      e.id = nid('cm'); M.enter('#' + e.id, { at, frames: 9, ease: 'snapSettle', from: { x: -60, opacity: 0 } }); M.kf('#' + id, 'scaleX', [[at + 4, 0], [at + 20, w, 'softInOut']]); if (end != null) M.hide('#' + e.id, end); return id; };
    const row = (k, list, o = {}) => H.items(k, list, Object.assign({ top: 580, size: 190, gap: 30 }, o));

    // 0 — gancho: sombra grande passa sob a boia (3D); trava
    tag(0, "PEIXE GRANDE", Y, P(0, 0.18), P(0, 0.55), 600, 'C');
    tag(0, "TRAVADO", RD, P(0, 0.55), null, 600, 'C');
    // 1 — nível × peso máximo (números validados: pesca-nivel-peso)
    nivel(1, P(1, 0.10), [[P(1, 0.12), 0], [P(1, 0.72), 10]], 560);
    tag(1, "NÍVEL 0 · ATÉ 1,4 KG", Y, P(1, 0.40), P(1, 0.70), 800);
    tag(1, "NÍVEL 10 · ATÉ 45 KG", G, P(1, 0.72), null, 800);
    // 2 — o que levar: um ícone por palavra
    row(2, [['Item_FishingRod', 'VARA', P(2, 0.08)], ['Item_FishingLine', 'LINHA', P(2, 0.30)], ['Item_FishHook', 'ANZOL', P(2, 0.50)], ['Item_Worm', 'ISCA', P(2, 0.70)]], { size: 170, gap: 24 });
    // 3 — vara improvisada × vara (tensão 0,8 × 1) → barbante × linha (quebra)
    cmp(3, 'Item_FishingRod_crafted', 'VARA IMPROVISADA', RD, .8, P(3, 0.06), P(3, 0.50), 560);
    cmp(3, 'Item_FishingRod', 'VARA DE PESCA', G, 1, P(3, 0.18), P(3, 0.50), 760);
    tag(3, "AGUENTA MENOS TENSÃO", RD, P(3, 0.30), P(3, 0.50), 960);
    cmp(3, 'Item_Twine', 'BARBANTE', RD, .9, P(3, 0.54), null, 560);
    cmp(3, 'Item_FishingLine', 'LINHA DE PESCA', G, .35, P(3, 0.66), null, 760);
    tag(3, "BARRA = QUANTO ARREBENTA", Y, P(3, 0.80), null, 960, 60, 34);
    // 4 — anzol × clipe → minhoca
    cmp(4, 'Item_FishHook', 'ANZOL', G, 1, P(4, 0.04), P(4, 0.52), 560);
    cmp(4, 'Item_Paperclip', 'CLIPE DE PAPEL', RD, .66, P(4, 0.16), P(4, 0.52), 760);
    tag(4, "ANZOL FISGA MAIS", G, P(4, 0.30), P(4, 0.52), 960);
    row(4, [['Item_Worm', 'MINHOCA', P(4, 0.56)]], { left: 80, size: 250 });
    tag(4, "ATRAI MAIS ESPÉCIES", G, P(4, 0.74), null, 640, 'R');
    // 5 — lançar
    tag(5, "PERTO DA ÁGUA", B, P(5, 0.04), P(5, 0.30), 600);
    tag(5, "POSIÇÃO DE COMBATE", Y, P(5, 0.30), P(5, 0.56), 600);
    tag(5, "MIRE NAS ONDULAÇÕES", AZ, P(5, 0.42), P(5, 0.70), 708);
    tag(5, "BOTÃO ESQUERDO", G, P(5, 0.72), null, 600);
    tag(5, "LANÇA E RECOLHE", G, P(5, 0.80), null, 708);
    // 6 — tensão: sobe → alivia → arrebenta (barra sem número)
    const ten = cmp(6, 'Item_FishingLine', 'TENSÃO DA LINHA', Y, .5, P(6, 0.04), null, 560);
    M.kf('#' + ten, 'scaleX', [[P(6, 0.12), .5], [P(6, 0.34), .9, 'softInOut'], [P(6, 0.52), .45, 'softInOut'], [P(6, 0.74), .5], [P(6, 0.90), 1, 'softInOut']]);
    tag(6, "BOTÃO DIREITO: AFROUXA", G, P(6, 0.38), P(6, 0.70), 780);
    tag(6, "FORÇOU DEMAIS: ARREBENTA", RD, P(6, 0.74), null, 780);
    // 7 — hora e chuva
    tag(7, "04h–06h · AMANHECER", Y, P(7, 0.10), P(7, 0.42), 600);
    tag(7, "18h–20h · ANOITECER", Y, P(7, 0.42), P(7, 0.78), 600);
    tag(7, "CHUVA", AZ, P(7, 0.80), null, 600);
    tag(7, "MORDE MAIS", G, P(7, 0.86), null, 708);
    // 8 — o que atrapalha: um por palavra
    tag(8, "NEBLINA", RD, P(8, 0.08), null, 570);
    H.moodle(8, 'pz:Status_Windchill', "VENTO", P(8, 0.36), false, null, 700);
    H.moodle(8, 'pz:Status_TemperatureLow', "FRIO FORTE", P(8, 0.62), false, null, 700);
    // 9 — silêncio
    tag(9, "SILÊNCIO", G, P(9, 0.04), P(9, 0.30), 600, 'C');
    tag(9, "BARULHO ESPANTA O CARDUME", RD, P(9, 0.32), P(9, 0.64), 600, 'C', 36);
    tag(9, "ZUMBI PERTO = SEM PEIXE", RD, P(9, 0.66), null, 600, 'C', 36);
    // 10 — fecho
    row(10, [['Item_Worm', 'MINHOCA', P(10, 0.06)], ['Item_Fish_Bluegill', 'PEIXE PEQUENO', P(10, 0.18)]], { size: 180 });
    tag(10, "O GRANDE VEM COM O NÍVEL", Y, P(10, 0.36), P(10, 0.62), 840, 'C', 36);
    tag(10, "AMANHECER OU ANOITECER?", G, P(10, 0.66), null, 840, 'C', 36);
  }
};
