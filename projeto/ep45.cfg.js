// EP 45 — Arma corpo a corpo (B42.22) — RASCUNHO v2 (12/12/2026: roteiro v2, 21 falas). Lugar: oficinaMetal() (nicho "Forja e metal").
// Montado só das fontes atuais (roteiros/ep45-arma.md, info-validada/arma-corpo-a-corpo.md, ficha-armas.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ARMA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Crowbar', 'Item_Katana', 'Item_Axe', 'Item_WoodAxe', 'Item_Sledgehamer', 'Item_Machete_Forged'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 5.15, 11.36, 17.13, 22.44, 27.83, 38.45, 43.36, 47.04, 53.04, 60.94, 71.43, 80.01, 85.48, 92.85, 101.14, 108.9, 117.76, 125.95, 138.36, 144.87], END: 149.3,
  scenes: Array.from({ length: 21 }, (_, k) => ({ at: k, lab: k > 0 && k < 20 ? LAB : undefined })),
  titles: [
    { i: 0, a: '1.050 GOLPES', b: 'CONTRA 150', col: 'green' },
    { i: 1, a: 'TODA ARMA', b: 'GASTA' },
    { i: 2, a: 'MANUTENÇÃO', b: 'FAZ DURAR', col: 'green' },
    { i: 3, a: 'AGORA', b: 'O PESO', col: 'bone' },
    { i: 4, a: 'PÉ DE CABRA', b: 'DURA MAIS', col: 'green' },
    { i: 5, a: 'VÁRIOS ZUMBIS', b: 'NUM GOLPE?', col: 'bone' },
    { i: 6, a: 'MACHADO', b: 'PARA LENHA', col: 'green' },
    { i: 7, a: 'CANSA', b: '3× MAIS' },
    { i: 8, a: 'DE BOMBEIRO', b: 'O EQUILÍBRIO', col: 'green' },
    { i: 9, a: 'CABO', b: 'E CABEÇA', col: 'bone' },
    { i: 10, a: 'SEM FIO', b: 'PERDE DANO' },
    { i: 11, a: 'AFIAR', b: 'TEM RISCO', col: 'bone' },
    { i: 12, a: 'MARRETA', b: 'PESA 6' },
    { i: 13, a: 'DERRUBA', b: 'PAREDE', col: 'green' },
    { i: 14, a: 'KATANA', b: 'DANO 8', col: 'bone' },
    { i: 15, a: 'FACÃO', b: 'UMA MÃO', col: 'green' },
    { i: 16, a: 'OUTRA MÃO', b: 'OCUPADA' },
    { i: 17, a: 'FORÇA', b: 'CONTA', col: 'bone' },
    { i: 18, a: 'NÍVEL', b: 'NA ARMA', col: 'green' },
    { i: 19, a: 'MACHADOS', b: 'SOBE MAIS', col: 'green' },
    { i: 20, a: 'QUAL', b: 'VOCÊ LEVA?' }
  ],
  // faixa livre entre o título e a cabeça do personagem: modais em 510–980
  extras(H) {
    const { C } = H, NF = 21, fim = k => k + 1 < NF ? C(k + 1) : H.VO_END;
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
    const G = 'color:var(--green)', R = 'color:var(--red2)';
    // resultado de cada nível, um por vez: barra do nível + número grande (o anterior sai quando o próximo entra)
    const niveis = (k, nome, lista, a0, top = 560) => { const a = C(k) + a0, b = fim(k) - 10, n = lista.length; let prev = []; const ats = [];
      lista.forEach(([v, html], i) => { const at = Math.round(a + (b - a) * i / n); prev.forEach(id => H.M.hide('#' + id, at));
        prev = [chip(k, nome + ' <b>' + v + '</b>', at, top, 520), H.big(k, html, at + 6, `top:${top + 100}px;font-size:130px`)]; ats.push(at); }); return ats; };
    // barra em degraus: fica no valor de cada nível até o próximo entrar
    const degraus = (ats, vals) => { const k = []; ats.forEach((t, i) => { if (i) k.push([t - 1, vals[i - 1]]); k.push([t, vals[i], i ? 'snap' : undefined]); }); return k; };
    // 0: gancho — os dois contadores, um de cada vez
    seq(0, 540, [ic(CB, 52) + 'Pé de Cabra <b style="color:var(--green)">1.050</b>', ic(KT, 52) + 'Katana <b style="color:var(--red2)">150</b>'], 20);
    // 1: condição descendo um ponto a cada golpe que acerta
    H.bar(1, 'CONDIÇÃO', [[C(1) + 70, 1], [C(1) + 80, .93, 'snap'], [C(1) + 134, .93], [C(1) + 140, .86, 'snap']], { color: 'var(--green)', text: '−1 ponto' });
    // 2: Manutenção 0 → 10: golpes do Pé de Cabra (armcc-desgaste-exemplos)
    H.item(2, CB, null, C(2) + 6, { left: 120, top: 540, size: 130 });
    { const ats = niveis(2, 'Manutenção', [['0', '<span style="color:var(--bone)">1.050</span>'], ['3', '<span style="color:var(--bone)">1.095</span>'], ['5', '<span style="color:var(--bone)">1.125</span>'], ['10', '<span style="color:var(--green)">1.200</span>']], 20);
      H.bar(2, 'MANUTENÇÃO', degraus(ats, [.02, .3, .5, 1]), { color: 'var(--green)' }); }
    // 3: peso (2 · 2 · 2 · 3 · 3 · 6) e fôlego
    H.items(3, [[CB, '2', C(3) + 10], [KT, '2', C(3) + 16], [FC, '2', C(3) + 22], [BB, '3', C(3) + 28], [LN, '3', C(3) + 34], [MR, '6', C(3) + 40]], { top: 600, size: 110, gap: 10 });
    chip(3, 'Mais leve = mais golpes', C(3) + 70, 770);
    H.bar(3, 'FÔLEGO', [[C(3) + 60, 1], [fim(3) - 20, .35]], { color: 'var(--bone)' });
    // 4: Pé de Cabra
    H.item(4, CB, null, C(4) + 8, { left: 440, top: 520, size: 190 });
    seq(4, 790, ['Fôlego <b style="color:var(--green)">2</b>', 'Conserto <b style="color:var(--red2)">✗</b>'], 30);
    // 5: Ataque Múltiplo (Sandbox) e dano do 2º zumbi
    seq(5, 540, ['Ataque Múltiplo', 'Apocalipse: <b style="' + R + '">desligado</b>', 'Ligado: 2º zumbi <b style="' + R + '">½</b>'], 10);
    // 6: Machado para Lenha
    H.item(6, LN, null, C(6) + 8, { left: 440, top: 520, size: 190 });
    chip(6, 'Crítico <b style="color:var(--green)">50%</b>', C(6) + 50, 790);
    // 7: fôlego por golpe
    pan(7, 'FÔLEGO POR GOLPE', [[ic(LN) + 'Machado para Lenha', '9', R], [ic(BB) + 'Machado de Bombeiro', '3', G]], C(7) + 8);
    // 8: Machado de Bombeiro
    H.item(8, BB, null, C(8) + 8, { left: 440, top: 520, size: 190 });
    seq(8, 790, ['Fôlego <b style="color:var(--green)">3</b>', ic('Base.DuctTape', 52) + 'Fita Isolante', ic('Base.Glue', 52) + 'Cola'], 30);
    // 9: dica do item (duas barras) e troca do cabo
    pan(9, ic(BB, 52) + 'MACHADO DE BOMBEIRO', [['Condição do Cabo', '▮▮▯▯▯▯', R], ['Condição da Cabeça', '▮▮▮▮▮▯', G]], C(9) + 8, 520, 20);
    { const a = C(9) + 110, b = fim(9) - 10, d = Math.round((b - a) / 3); let p = null;
      [ic('Base.LongHandle_Broken', 52) + 'Cabo Grande Quebrado', ic('Base.FireAxeHead', 52) + '+ ' + ic('Base.LongHandle', 52) + 'Cabo Grande', ic(BB, 52) + 'Volta <b style="' + G + '">✓</b>'].forEach((h, i) => {
        if (p) H.M.hide('#' + p, a + i * d); p = chip(9, h, a + i * d, 800, 700); }); }
    // 10: fio descendo; dano máximo 2 → 1,4; crítico 0%
    H.bar(10, 'FIO', [[C(10) + 20, 1], [C(10) + 140, .02]], { color: 'var(--bone)' });
    seq(10, 560, ['Dano máx <b>2</b> → <b style="' + R + '">1,4</b>', 'Crítico <b style="' + R + '">0%</b>', 'Desgaste vai para a cabeça'], 20);
    // 11: risco por passo na Pedra de Amolar (11 − Manutenção)%
    H.item(11, 'Base.Whetstone', null, C(11) + 6, { left: 120, top: 540, size: 130 });
    niveis(11, 'Manutenção', [['0', '<span style="color:var(--red2)">11%</span>'], ['5', '<span style="color:var(--bone)">6%</span>'], ['10', '<span style="color:var(--green)">1%</span>']], 30);
    // 12: Marreta
    H.item(12, MR, null, C(12) + 8, { left: 440, top: 520, size: 190 });
    seq(12, 790, ['Peso <b style="color:var(--red2)">6</b>', 'Fôlego <b style="color:var(--red2)">24</b> × <b>2</b>'], 30);
    // 13: menu do jogo
    chip(13, ic(MR, 52) + '<b>Destruir</b>', C(13) + 20, 540, 420);
    seq(13, 700, ['Paredes', 'Portas', 'Barricadas'], 60);
    // 14: Katana
    H.item(14, KT, null, C(14) + 8, { left: 440, top: 520, size: 190 });
    seq(14, 790, ['Dano <b style="color:var(--green)">8</b>', 'Dura <b style="color:var(--red2)">150</b>', 'Conserto <b style="color:var(--red2)">✗</b>', 'Afiar <b style="color:var(--red2)">✗</b>'], 25);
    // 15: Facão
    H.item(15, FC, null, C(15) + 8, { left: 440, top: 520, size: 190 });
    seq(15, 790, ['Uma mão', 'Dano <b>2</b> a <b>3</b>', ic('Base.Whetstone', 52) + 'Dá para afiar'], 25);
    // 16: duas mãos com a outra ocupada
    chip(16, ic(LN, 52) + '+ ' + ic('Base.Garbagebag', 52), C(16) + 10, 540, 360);
    seq(16, 700, ['<b style="color:var(--red2)">−</b> dano', '<b style="color:var(--red2)">23%</b> mais lento', 'Cansa mais'], 40);
    // 17: Força 0 / 5 / 10 (barra sem escala do jogo: aba de habilidades sem print da B42)
    { const ats = niveis(17, 'Força', [['0', '<span style="color:var(--red2)">×0,75</span>'], ['5', '<span style="color:var(--bone)">×1</span>'], ['10', '<span style="color:var(--green)">×1,25</span>']], 10);
      H.bar(17, 'FORÇA', degraus(ats, [.02, .5, 1]), { color: 'var(--green)' }); }
    // 18: Machado de Bombeiro, Machados 0 / 7 / 10: dano máximo (Força 5) — um golpe no zumbi por nível
    H.item(18, BB, null, C(18) + 6, { left: 120, top: 540, size: 130 });
    { const L = fim(18) - C(18), ats = niveis(18, 'Machados', [['0', '<span style="color:var(--red2)">0,6</span>'], ['7', '<span style="color:var(--bone)">2,4</span>'], ['10', '<span style="color:var(--green)">3,1</span>']], Math.round(L * .2));
      H.bar(18, 'DANO MÁXIMO', degraus(ats, [.19, .77, 1]), { color: 'var(--green)' }); }
    // 19: tabela do nível 10 e velocidade
    pan(19, 'NÍVEL 10 · DANO', [['Machados', '×1,56', G], ['Contundentes Longos · Lanças', '×1,44'], ['Lâminas Longas', '×1,2']], C(19) + 8, 520, 14);
    chip(19, 'Golpe <b style="color:var(--green)">+30%</b> mais rápido', C(19) + 110, 860, 640);
    // 20: fecho
    H.items(20, [[CB, 'DURAR', C(20) + 10], [LN, 'BATER', C(20) + 22], [BB, 'CANSAR MENOS', C(20) + 34]], { top: 540, size: 150, gap: 50 });
    chip(20, 'Comenta', C(20) + 70, 780, 360);
  }
};
