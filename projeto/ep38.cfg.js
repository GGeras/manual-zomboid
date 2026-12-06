// EP 38 — Abate e carne (B42.22) — RASCUNHO v1 (06/12): voz provisória (Piper); T/END são refeitos pelo previa.bat (aplicar_tempos.py).
// Fonte: roteiros/ep38-abate.md · fatos: info-validada/abate.md (só os números de lá; nenhuma quantidade final de carne é prometida).
// Nomes na tela só de nomes-ptbr.md. "Faca", "balde", "vaca" ficam só na fala; na tela, ícone.
// W(i, 'trecho') = quadro em que a voz chega ao trecho (proporção de letras).
const LAB = 'PROJECT ZOMBOID · <b>ABATE</b>';
const TXT = [
  "Esquartejou o animal no chão? Perdeu carne e todo o couro.",
  "No gancho, o mesmo animal rende quase cinco vezes mais.",
  "Primeiro, uma faca. Sem ela o menu fica fechado.",
  "O gancho você mesmo faz: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande.",
  "Vaca, porco, ovelha e cervo vão ao gancho. Galinha, peru e coelho, não.",
  "Com Abate zero, toda a carne sai Corte Ruim. O nível é que traz o Corte Nobre.",
  "E a cada dois níveis, até cinquenta por cento mais carne.",
  "Esperou demais? Depois de doze horas, rende cada vez menos.",
  "Atropelado, só metade, e com carne bem pior.",
  "Leve um balde: no gancho, o sangue é coletado. Sem ele, escorre.",
  "No fim, sobra o esqueleto, e dele saem os ossos.",
  "Você já esquartejou no chão sem saber?"
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Steak", "Item_SteakRotten", "Item_HuntingKnife", "Item_Hammer", "Item_Plank", "Item_Nails", "Item_LargeHook", "Item_MeatHook", "Item_Bucket", "Item_Bones", "Item_Skull_CowFemale"],
  OFF: 1.3,
  luz: { padrao: 'exterior-dia' },
  T: [0.0, 4.76, 9.14, 13.62, 21.5, 29.19, 35.14, 40.65, 46.11, 48.38, 54.0, 58.79], END: 62.21,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10, lab: LAB }, { at: 11 }],
  titles: [
    { i: 0, a: "No chão:", b: "menos carne", aSize: 110, size: 120 },
    { i: 1, a: "No gancho:", b: "4,7× mais", col: 'green', aSize: 110, size: 128 },
    { i: 2, a: "Primeiro:", b: "uma faca", col: 'yellow', aSize: 110, size: 128 },
    { i: 3, a: "O gancho", b: "você faz", col: 'green', aSize: 110, size: 128 },
    { i: 4, a: "Quem vai", b: "ao gancho", col: 'green', aSize: 110, size: 120 },
    { i: 5, a: "Abate decide", b: "o corte", col: 'yellow', aSize: 110, size: 120 },
    { i: 6, a: "Nível:", b: "+50% de carne", col: 'green', aSize: 110, size: 100 },
    { i: 7, a: "Esperou?", b: "rende menos", aSize: 110, size: 120 },
    { i: 8, a: "Atropelado:", b: "só metade", col: 'yellow', aSize: 110, size: 120 },
    { i: 9, a: "Balde:", b: "sangue coletado", col: 'yellow', aSize: 110, size: 100 },
    { i: 10, a: "Sobra o", b: "esqueleto", col: 'green', aSize: 110, size: 120 },
    { i: 11, a: "No chão,", b: "sem saber?", aSize: 110, size: 120 }
  ],
  extras(H) {
    const { F, C, M, el } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    let n = 0; const nid = p => 'k38' + p + (n++);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    // um cartão de item por vez (lista falada): ícone do jogo + nome, no instante da palavra
    const item = (k, nome, t, at, off) => H.item(k, nome, t, at, { left: 425, top: 560, size: 220, off });
    // régua de quadrados (como as barras de habilidade do jogo): total, acesos, cor, instante
    const regua = (k, titulo, total, acesos, col, at, top, end) => {
      const par = el('div', null, '', H.sc(k), `position:absolute;left:60px;width:960px;top:${top}px;height:210px;background:rgba(14,14,12,.88);border:2px solid #6a6a5a;border-radius:12px;box-shadow:0 10px 26px rgba(0,0,0,.55)`); par.id = nid('rg');
      M.enter('#' + par.id, { at, frames: 10, ease: 'snapSettle', from: { y: 40, opacity: 0 } });
      el('div', null, titulo, par, `position:absolute;left:112px;top:22px;font:900 44px/1 var(--mono);color:${B}`);
      const w = Math.floor(740 / total);
      for (let q = 0; q < total; q++) { el('div', null, '', par, `position:absolute;left:${112 + q * w}px;top:96px;width:${w - 14}px;height:56px;border-radius:6px;background:rgba(255,255,255,.08);border:2px solid rgba(239,229,207,.3)`);
        if (q < acesos) { const l = el('div', null, '', par, `position:absolute;left:${112 + q * w}px;top:96px;width:${w - 14}px;height:56px;border-radius:6px;background:${col};border:2px solid ${col}`); l.id = nid('lq'); M.hide('#' + l.id, 0); M.show('#' + l.id, at + 10 + q * 4); } }
      if (end != null) M.hide('#' + par.id, end); return par; };

    // 0 — gancho: esquartejar no chão perde carne e couro (a dica do jogo, em PTBR, linha a linha; sem print = texto do fato)
    seq(0, [["Se esquartejar sem um Gancho de Açougueiro,", B, W(0, 'Esquartejou'), null]], 560, 30);
    seq(0, [["você obterá menos carne e nenhum couro.", B, W(0, 'Perdeu'), null]], 630, 30);
    seq(0, [["✗ COURO", RD, W(0, 'todo o couro'), null]], 850, 52);

    // 1 — o mesmo animal: chão x0,6 contra gancho x2,8 → cerca de 4,7 vezes
    H.item(1, 'Item_Steak', 'CHÃO x0,6', W(1, 'No gancho'), { left: 150, top: 560, size: 220 });
    H.item(1, 'Item_Steak', 'GANCHO x2,8', W(1, 'rende'), { left: 710, top: 560, size: 220 });
    { const id = nid('ct'); el('div', 'chip', '0,0×', H.sc(1), `left:0;right:0;margin:0 auto;width:max-content;text-align:center;top:850px;color:${G};font:800 96px/1.1 var(--mono);padding:24px 44px;border-color:${G}`).id = id;
      M.enter('#' + id, { at: W(1, 'quase'), frames: 9, ease: 'snapSettle', from: { scale: 1.6 } }); M.count('#' + id, { at: W(1, 'quase'), from: 0, to: 4.7, frames: 36, round: false, format: v => '≈ ' + v.toFixed(1).replace('.', ',') + '×' }); }

    // 2 — a faca: sem ela o menu fica fechado (réplica em texto do jogo: "Esquartejar" apagado + "Requer uma Faca.")
    seq(2, [["Esquartejar — Requer uma Faca.", '#8a8a7a', W(2, 'Primeiro'), W(2, 'uma faca')]], 600, 36);
    item(2, 'Item_HuntingKnife', 'FACA', W(2, 'uma faca'), null);
    seq(2, [["MENU FECHADO", RD, W(2, 'Sem ela'), null]], 850, 44);

    // 3 — fazer o gancho: um cartão por palavra, no instante dela
    regua(3, 'CARPINTARIA', 10, 3, G, W(3, 'Carpintaria'), 580, W(3, 'martelo'));
    item(3, 'Item_Hammer', 'MARTELO', W(3, 'martelo'), W(3, 'duas tábuas'));
    item(3, 'Item_Plank', '2× TÁBUAS', W(3, 'duas tábuas'), W(3, 'dois pregos'));
    item(3, 'Item_Nails', '2× PREGOS', W(3, 'dois pregos'), W(3, 'um gancho'));
    item(3, 'Item_LargeHook', 'GANCHO GRANDE', W(3, 'um gancho'), null);
    seq(3, [["GANCHO DE AÇOUGUEIRO", G, W(3, 'O gancho'), null]], 850, 40);
    seq(3, [["+30 XP CARPINTARIA", Y, W(3, 'um gancho') + 20, null]], 950, 34);

    // 4 — quem vai ao gancho: vaca, porco, ovelha e cervo ✓; galinha, peru e coelho ✗ (os modelos de vaca, ovelha e galinha estão na cena)
    // lista com ícone (arte do jogo: animal abatido) e nome, um por vez no instante da palavra
    seq(4, [["✓ VAI AO GANCHO", G, W(4, 'Vaca'), null]], 488, 32);
    H.items(4, [["Item_CowBlack_Dead", "VACA", W(4, 'Vaca')], ["Item_PigPink_Dead", "PORCO", W(4, 'porco')], ["Item_SheepWhite_Dead", "OVELHA", W(4, 'ovelha')], ["Item_DeerMale_Dead", "CERVO", W(4, 'cervo')]], { top: 594, size: 140, gap: 14 });
    seq(4, [["✗ NÃO VAI", RD, W(4, 'Galinha'), null]], 790, 32);
    H.items(4, [["Item_Chicken_HenWhite_Dead", "GALINHA", W(4, 'Galinha')], ["Item_Turkey_Dead", "PERU", W(4, 'peru')], ["Item_RabbitDead", "COELHO", W(4, 'coelho')]], { top: 894, size: 140, gap: 14 });

    // 5 — o nível de Abate decide o corte (fome do corte: ruim x1, comum x2, nobre x3)
    H.panel(5, 'CORTE', [['CORTE RUIM', 'FOME x1', `color:${RD}`], ['CORTE COMUM', 'FOME x2', `color:${Y}`], ['CORTE NOBRE', 'FOME x3', `color:${G}`]], W(5, 'Corte Ruim'), { style: 'left:120px;top:580px;width:840px' });
    seq(5, [["ABATE 0 = SÓ CORTE RUIM", RD, W(5, 'Com Abate'), W(5, 'O nível')], ["O NÍVEL TRAZ O NOBRE", G, W(5, 'O nível'), null]], 850, 40);

    // 6 — a cada 2 níveis, +10%; no nível 10, +50%
    regua(6, 'ABATE: A CADA 2 NÍVEIS +10%', 10, 10, G, W(6, 'E a cada'), 600, null);
    seq(6, [["+10% A CADA 2 NÍVEIS", Y, W(6, 'E a cada'), W(6, 'até')], ["NÍVEL 10: +50%", G, W(6, 'até'), null]], 850, 44);

    // 7 — tempo e atropelado: 12 h, depois cada vez menos; atropelado rende metade
    { const id = nid('ct'); el('div', 'chip', '0 H', H.sc(7), `left:0;right:0;margin:0 auto;width:max-content;text-align:center;top:530px;color:${Y};font:800 80px/1.1 var(--mono);padding:24px 44px;border-color:${Y}`).id = id;
      M.enter('#' + id, { at: W(7, 'Depois de'), frames: 9, ease: 'snapSettle', from: { scale: 1.6 } }); M.count('#' + id, { at: W(7, 'Depois de'), from: 0, to: 12, frames: 36, round: true, format: v => v + ' H' }); }
    H.item(7, 'Item_Steak', 'FRESCO', W(7, 'Esperou'), { left: 460, top: 690, size: 150, off: W(7, 'rende cada') });
    H.item(7, 'Item_SteakRotten', 'PODRE', W(7, 'rende cada'), { left: 460, top: 690, size: 150 });
    seq(7, [["DEPOIS DE 12 H: RENDE MENOS", RD, W(7, 'Depois de'), null]], 890, 34);

    // 8 — atropelado: take próprio na estrada; a carne rende metade
    { const id = nid('ct'); el('div', 'chip', '50%', H.sc(8), `left:0;right:0;margin:0 auto;width:max-content;text-align:center;top:530px;color:${Y};font:800 80px/1.1 var(--mono);padding:24px 44px;border-color:${Y}`).id = id;
      M.enter('#' + id, { at: W(8, 'metade') - 6, frames: 9, ease: 'snapSettle', from: { scale: 1.6 } }); }
    seq(8, [["ATROPELADO: METADE", Y, W(8, 'só metade') - 6, W(8, 'pior') - 4], ["E CARNE BEM PIOR", RD, W(8, 'pior') - 4, null]], 710, 34);

    // 9 — balde: no gancho o sangue é coletado; sem ele, escorre
    item(9, 'Item_Bucket', 'BALDE', W(9, 'balde'), null);
    seq(9, [["COM BALDE: SANGUE COLETADO", G, W(9, 'no gancho'), W(9, 'Sem ele')], ["SEM BALDE: ESCORRE", RD, W(9, 'Sem ele'), null]], 850, 38);

    // 10 — ossos do esqueleto
    H.items(11, [["Item_Bones", "OSSOS", W(10, 'ossos')], ["Item_Skull_CowFemale", "CRÂNIO", W(10, 'ossos') + 8]], { top: 540, size: 170, gap: 60 });
    seq(10, [["RECOLHER OSSOS DO ESQUELETO", Y, W(10, 'esqueleto'), null]], 790, 32);

    // 11 — CTA
    seq(11, [["COMENTA AÍ", G, P(11, .55), null]], 850, 44);
  }
};
