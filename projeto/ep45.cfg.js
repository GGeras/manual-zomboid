// EP 45 — Arma corpo a corpo (B42.22) — RASCUNHO v1 (12/12/2026). Lugar: oficinaMetal() (nicho "Forja e metal").
// Montado só das fontes atuais (roteiros/ep45-arma.md, info-validada/arma-corpo-a-corpo.md, ficha-armas.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ARMA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Crowbar', 'Item_Katana', 'Item_Axe', 'Item_WoodAxe', 'Item_Sledgehamer', 'Item_Machete_Forged'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 5.15, 11.36, 17.32, 22.95, 29.85, 35.92, 39.6, 49.18, 54.65, 62.03, 69.35, 77.11, 85.97, 93.6, 102.43, 108.98], END: 113.41,
  scenes: Array.from({ length: 17 }, (_, k) => ({ at: k, lab: k > 0 && k < 16 ? LAB : undefined })),
  titles: [
    { i: 0, a: '1.050 GOLPES', b: 'CONTRA 150', col: 'green' },
    { i: 1, a: 'TODA ARMA', b: 'GASTA' },
    { i: 2, a: 'ANTES DE TUDO', b: 'O PESO', col: 'bone' },
    { i: 3, a: 'QUANTO', b: 'DURA', col: 'bone' },
    { i: 4, a: 'PÉ DE CABRA', b: 'DURA MAIS', col: 'green' },
    { i: 5, a: 'MACHADO', b: 'PARA LENHA', col: 'green' },
    { i: 6, a: 'CANSA', b: '3× MAIS' },
    { i: 7, a: 'DE BOMBEIRO', b: 'O EQUILÍBRIO', col: 'green' },
    { i: 8, a: 'MARRETA', b: 'PESA 6' },
    { i: 9, a: 'DERRUBA', b: 'PAREDE', col: 'green' },
    { i: 10, a: 'KATANA', b: 'DANO 8', col: 'bone' },
    { i: 11, a: 'FACÃO', b: 'UMA MÃO', col: 'green' },
    { i: 12, a: 'MÃO OCUPADA', b: 'PERDE' },
    { i: 13, a: 'FORÇA', b: 'CONTA', col: 'bone' },
    { i: 14, a: 'NÍVEL', b: 'NA ARMA', col: 'bone' },
    { i: 15, a: 'GOLPE', b: 'MAIS RÁPIDO', col: 'green' },
    { i: 16, a: 'QUAL', b: 'VOCÊ LEVA?' }
  ],
  // faixa livre entre o título e a cabeça do personagem: modais em 510–980
  extras(H) {
    const { C } = H, NF = 17, fim = k => k + 1 < NF ? C(k + 1) : H.VO_END;
    const chip = (k, html, at, top, w = 620) => H.chip(k, html, at, `left:${540 - w / 2}px;top:${top}px;width:${w}px;text-align:center;white-space:nowrap`);
    // um elemento por vez: cada chip entra e o anterior sai
    const seq = (k, top, list, a0 = 0) => { const a = C(k) + a0, b = fim(k), n = list.length; let prev = null;
      list.forEach((html, i) => { const at = Math.round(a + (b - a) * i / n) + 8; if (prev) H.M.hide('#' + prev, at); prev = chip(k, html, at, top); }); };
    const pan = (k, t, rows, at, top = 520, gap = 45) => H.panel(k, t, rows, at, { style: `left:190px;top:${top}px;width:700px`, gap });
    if (!document.getElementById('ic45')) { const st = document.createElement('style'); st.id = 'ic45'; st.textContent = `
      .row{align-items:center;padding:10px 22px;gap:18px}.row span:first-child{display:flex;align-items:center}
      .ic45{display:inline-block;vertical-align:middle;image-rendering:pixelated;flex:none;margin-right:16px}
      .chip .ic45{margin:-12px 12px -12px 0}`; document.head.appendChild(st); }
    const ic = (n, sz = 64) => { const f = ((window.PZ_ITENS || {})[n] || [n])[0]; return `<img class="ic45" src="./assets/items/${f}.png" style="width:${sz}px;height:${sz}px">`; };
    const CB = 'Base.Crowbar', KT = 'Base.Katana', FC = 'Base.Machete', BB = 'Base.Axe', LN = 'Base.WoodAxe', MR = 'Base.Sledgehammer';
    // 0: gancho — os dois contadores, um de cada vez
    seq(0, 540, [ic(CB, 52) + 'Pé de Cabra <b style="color:var(--green)">1.050</b>', ic(KT, 52) + 'Katana <b style="color:var(--red2)">150</b>'], 20);
    // 1: condição descendo um ponto a cada golpe que acerta
    H.bar(1, 'CONDIÇÃO', [[C(1) + 40, 1], [C(1) + 62, .93, 'snap'], [C(1) + 120, .93], [C(1) + 142, .86, 'snap']], { color: 'var(--green)', text: '−1 ponto' });
    // 2: peso (2 · 2 · 2 · 3 · 3 · 6) e fôlego
    H.items(2, [[CB, '2', C(2) + 10], [KT, '2', C(2) + 16], [FC, '2', C(2) + 22], [BB, '3', C(2) + 28], [LN, '3', C(2) + 34], [MR, '6', C(2) + 40]], { top: 600, size: 110, gap: 10 });
    chip(2, 'Mais leve = mais golpes', C(2) + 70, 770);
    H.bar(2, 'FÔLEGO', [[C(2) + 60, 1], [fim(2) - 20, .35]], { color: 'var(--bone)' });
    // 3: a conta
    pan(3, 'QUANTO DURA', [[ic(CB) + 'Condição × desgaste', '15 × 70']], C(3) + 10);
    seq(3, 760, ['+ Manutenção', '+ nível da arma ÷ 2'], 50);
    // 4: Pé de Cabra
    H.item(4, CB, null, C(4) + 8, { left: 440, top: 520, size: 190 });
    seq(4, 790, ['Até <b>3</b> zumbis', 'Fôlego <b style="color:var(--green)">2</b>', 'Conserto <b style="color:var(--red2)">✗</b>'], 30);
    // 5: Machado para Lenha
    H.item(5, LN, null, C(5) + 8, { left: 440, top: 520, size: 190 });
    seq(5, 790, ['Até <b>3</b> zumbis', 'Crítico <b style="color:var(--green)">50%</b>'], 40);
    // 6: fôlego por golpe
    pan(6, 'FÔLEGO POR GOLPE', [[ic(LN) + 'Machado para Lenha', '9', 'color:var(--red2)'], [ic(BB) + 'Machado de Bombeiro', '3', 'color:var(--green)']], C(6) + 8);
    // 7: Machado de Bombeiro
    H.item(7, BB, null, C(7) + 8, { left: 440, top: 520, size: 190 });
    seq(7, 790, ['Fôlego <b style="color:var(--green)">3</b>', ic('Base.DuctTape', 52) + 'Fita Isolante', ic('Base.Glue', 52) + 'Cola', 'Dura <b style="color:var(--green)">455</b> golpes'], 30);
    // 8: Marreta
    H.item(8, MR, null, C(8) + 8, { left: 440, top: 520, size: 190 });
    seq(8, 790, ['Peso <b style="color:var(--red2)">6</b>', 'Fôlego <b style="color:var(--red2)">24</b> × <b>2</b>'], 30);
    // 9: menu do jogo
    chip(9, ic(MR, 52) + '<b>Destruir</b>', C(9) + 20, 540, 420);
    seq(9, 700, ['Paredes', 'Portas', 'Barricadas'], 60);
    // 10: Katana
    H.item(10, KT, null, C(10) + 8, { left: 440, top: 520, size: 190 });
    seq(10, 790, ['Dano <b style="color:var(--green)">8</b>', 'Dura <b style="color:var(--red2)">150</b>', 'Conserto <b style="color:var(--red2)">✗</b>', 'Afiar <b style="color:var(--red2)">✗</b>'], 25);
    // 11: Facão
    H.item(11, FC, null, C(11) + 8, { left: 440, top: 520, size: 190 });
    seq(11, 790, ['Uma mão', 'Dano <b>2</b> a <b>3</b>', ic('Base.Whetstone', 52) + 'Dá para afiar'], 25);
    // 12: duas mãos com a outra ocupada
    chip(12, ic(LN, 52) + '+ ' + ic('Base.Garbagebag', 52), C(12) + 10, 540, 360);
    seq(12, 700, ['<b style="color:var(--red2)">−</b> dano', '<b style="color:var(--red2)">23%</b> mais lento', 'Cansa mais'], 40);
    // 13: Força (barra sem escala do jogo: aba de habilidades sem print da B42)
    H.bar(13, 'FORÇA', [[C(13) + 20, .02], [fim(13) - 40, 1]], { color: 'var(--green)', count: { at: C(13) + 20, from: 0, to: 10, frames: Math.max(30, fim(13) - 60 - C(13)), round: true } });
    seq(13, 600, ['Força 10: <b style="color:var(--green)">+25%</b>', 'Força 0: <b style="color:var(--red2)">−25%</b>'], 30);
    // 14: nível na arma
    pan(14, 'DANO POR NÍVEL', [['Contundentes Longos', ''], ['Machados', ''], ['Lanças', '']], C(14) + 8);
    seq(14, 820, ['Nível 3: <b style="color:var(--green)">+10%</b>', 'Nível 7: <b style="color:var(--green)">+20%</b>'], 50);
    // 15: velocidade
    H.bar(15, 'VELOCIDADE DO GOLPE', [[C(15) + 20, .4], [fim(15) - 30, .9]], { color: 'var(--green)' });
    seq(15, 600, ['Nível na arma: <b style="color:var(--green)">+3%</b>', 'Aptidão Física: <b style="color:var(--green)">+2%</b>'], 20);
    // 16: fecho
    H.items(16, [[CB, 'DURAR', C(16) + 10], [LN, 'BATER', C(16) + 22], [BB, 'CANSAR MENOS', C(16) + 34]], { top: 540, size: 150, gap: 50 });
    chip(16, 'Comenta', C(16) + 70, 780, 360);
  }
};
