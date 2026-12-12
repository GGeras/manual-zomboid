// EP 45 — Arma corpo a corpo (B42.22) — RASCUNHO v2 (12/12/2026: roteiro v2, 21 falas). Lugar: oficinaMetal() (nicho "Forja e metal").
// Montado só das fontes atuais (roteiros/ep45-arma.md, info-validada/arma-corpo-a-corpo.md, ficha-armas.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ARMA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Crowbar', 'Item_Katana', 'Item_Axe', 'Item_WoodAxe', 'Item_Sledgehamer', 'Item_Machete_Forged'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 5.67, 12.43, 18.66, 24.56, 30.63, 42.21, 47.61, 51.78, 58.28, 66.88, 78.04, 87.44, 93.46, 101.57, 110.58, 118.93, 128.66, 137.63, 150.98, 158.1], END: 163.21,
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
  // Modais (rodada 3, 12/12, Bruno): cada elemento entra na palavra da fala que o cita, com entrada animada (deslize do bloco, ênfase de escala
  // no número). Tempo = fração da fala medida no áudio (tools/palavras_tempo.py na voz provisória); acompanha a voz real porque segue C(k)/fim(k).
  // Padrão único para todas as modais: cabeçalho (ícone 110 + nome), linha (ícone 88 + rótulo 44 px, número 84 px), largura 900, faixa 565–1000 (abaixo da etiqueta BUILD)
  extras(H) {
    const { C, M } = H, NF = 21, fim = k => k + 1 < NF ? C(k + 1) : H.VO_END;
    const at = (k, f) => Math.round(C(k) + 1 + f * (fim(k) - C(k)));
    if (!document.getElementById('m45css')) { const st = document.createElement('style'); st.id = 'm45css'; st.textContent = `
      .m45{position:absolute;left:90px;width:900px;box-sizing:border-box;display:flex;align-items:center;gap:20px;padding:6px 24px;min-height:96px;
        background:rgba(13,11,11,.9);border:3px solid rgba(239,229,207,.5);border-radius:10px;box-shadow:0 10px 26px rgba(0,0,0,.55);
        font:800 44px/1 var(--mono);color:var(--bone);letter-spacing:1px;white-space:nowrap}
      .m45.cab{min-height:124px;font-size:48px;border-color:rgba(239,229,207,.85)}
      .m45.cab img{width:104px;height:104px}
      .m45.cond{font-size:40px}
      .m45 img{image-rendering:pixelated;width:84px;height:84px;flex:none;display:block}
      .m45 .p{display:inline-flex;align-items:center;gap:14px}
      .m45 .d{margin-left:auto}
      .m45 .d ~ .d{margin-left:0}
      .m45 .n{font:900 84px/1 var(--mono);letter-spacing:0}
      .m45 .barra{display:block;width:300px;height:40px;border:4px solid var(--bone);padding:4px;background:rgba(0,0,0,.5);box-sizing:content-box}
      .m45 .barra i{display:block;width:100%;height:100%;transform-origin:left center}`; document.head.appendChild(st); }
    const IT = n => (window.PZ_ITENS || {})[n] || [n, n];
    const ic = n => `<img src="./assets/items/${IT(n)[0]}.png">`;
    const nm = n => IT(n)[1];
    const G = 'color:var(--green)', R = 'color:var(--red2)';
    let uid = 0; const nid = () => 'm45_' + (uid++);
    // barra única contínua da dica do item (a cor vai de vermelho a verde pelo valor, sem blocos)
    const cor = v => `hsl(${Math.round(v * 120)},78%,46%)`;
    const barras = [];
    const barra = (v, t, keys) => { const id = nid(); barras.push([id, keys || [[t, 0], [t + 14, v]]]); return `<span class="barra"><i id="${id}" style="background:${cor(v)}"></i></span>`; };
    // bloco: partes [html, quadro, tipo ('n' número com ênfase, 'd' alinhado à direita), estilo]; o bloco desliza com a 1ª parte e cada parte entra na sua palavra
    const bloco = (k, top, partes, cls = '', est = '') => { const bid = nid(), ids = partes.map(() => nid());
      const html = partes.map(([h, , tipo = '', st = ''], i) => `<span id="${ids[i]}" class="p${tipo.includes('d') ? ' d' : ''}${tipo.includes('n') ? ' n' : ''}" style="${st}">${h}</span>`).join('');
      H.el('div', 'm45 ' + cls, html, H.sc(k), `top:${top}px;${est}`).id = bid;
      M.enter('#' + bid, { at: partes[0][1], frames: 8, ease: 'snapSettle', from: { x: -90 } });
      partes.forEach(([, t, tipo = ''], i) => { if (i === 0 && !tipo.includes('n')) return;
        M.enter('#' + ids[i], tipo.includes('n') ? { at: t, frames: 9, ease: 'crashIn', from: { scale: 2.4 } } : { at: t, frames: 7, ease: 'softLand', from: { x: 40 } }); });
      for (let i = barras.length - 1; i >= 0; i--) if (document.getElementById(barras[i][0])) { const [id, keys] = barras.splice(i, 1)[0]; M.kf('#' + id, 'scaleX', keys); }
      return bid; };
    // pilha de blocos de cima para baixo: [partes, classe]
    const pilha = (k, top, lista, est) => { let y = top; return lista.map(([partes, cls]) => { const b = bloco(k, y, partes, cls, est); y += cls === 'cab' ? 136 : 108; return b; }); };
    const cab = (k, n, f, nome) => [[[ic(n) + (nome ?? nm(n)), at(k, f)]], 'cab'];
    const CB = 'Base.Crowbar', KT = 'Base.Katana', FC = 'Base.Machete', BB = 'Base.Axe', LN = 'Base.WoodAxe', MR = 'Base.Sledgehammer', WS = 'Base.Whetstone';
    // barra em degraus (HUD de baixo): fica no valor de cada nível até o próximo entrar
    const degraus = (ats, vals) => { const k = []; ats.forEach((t, i) => { if (i) k.push([t - 1, vals[i - 1]]); k.push([t, vals[i], i ? 'snap' : undefined]); }); return k; };
    // 0: gancho — "pé de cabra … mil e cinquenta golpes. A katana, cento e cinquenta"
    pilha(0, 565, [
      [[[ic(CB) + nm(CB), at(0, .05)], ['1.050', at(0, .30), 'nd', G]]],
      [[[ic(KT) + nm(KT), at(0, .55)], ['150', at(0, .68), 'nd', R]]]]);
    // 1: condição descendo um ponto a cada golpe que acerta
    H.bar(1, 'CONDIÇÃO', [[C(1) + 70, 1], [C(1) + 80, .93, 'snap'], [C(1) + 134, .93], [C(1) + 140, .86, 'snap']], { color: 'var(--green)', text: '−1 ponto' });
    // 2: Manutenção 0 → 10 no Pé de Cabra (armcc-desgaste-exemplos)
    pilha(2, 565, [cab(2, CB, .33),
      [[['Manutenção 0', at(2, .49)], ['1.050', at(2, .55), 'nd']]],
      [[['Manutenção 10', at(2, .64)], ['1.200', at(2, .71), 'nd', G]]]]);
    // 3: peso (2 · 2 · 2 · 3 · 3 · 6) e fôlego
    H.items(3, [[CB, '2'], [KT, '2'], [FC, '2'], [BB, '3'], [LN, '3'], [MR, '6']].map(([n, t], i) => [n, t, at(3, .17) + i * 4]), { top: 575, size: 130, gap: 10 });
    bloco(3, 1470, [['Mais leve = mais golpes', at(3, .52)]]);
    H.bar(3, 'FÔLEGO', [[at(3, .52), 1], [at(3, .82), .35]], { color: 'var(--bone)' });
    // 4: Pé de Cabra — cansa pouco, dura mais, sem conserto
    pilha(4, 565, [cab(4, CB, 0),
      [[['Fôlego', at(4, .28)], ['2', at(4, .30), 'nd', G]]],
      [[['Dura', at(4, .45)], ['1.050', at(4, .47), 'nd', G]]],
      [[['Conserto', at(4, .73)], ['✗', at(4, .78), 'nd', R]]]]);
    // 5: Ataque Múltiplo com Armas (Sandbox): desligado no Apocalipse; ligado, o 2º zumbi leva metade
    { const t = at(5, .64); bloco(5, 565, [['Ataque Múltiplo com Armas', at(5, .25)]], 'cab');
      const a = bloco(5, 701, [['Apocalipse', at(5, .38)], ['desligado', at(5, .40), 'd', R]]); M.hide('#' + a, t);
      bloco(5, 701, [['Ligado', t + 2], ['2º zumbi', at(5, .72)], ['½', at(5, .83), 'nd', R]]); }
    // 6: Machado para Lenha — crítico 50%
    pilha(6, 565, [cab(6, LN, .02), [[['Crítico', at(6, .52)], ['50%', at(6, .66), 'nd', G]]]]);
    // 7: fôlego por golpe: 9 × 3
    pilha(7, 565, [[[['Fôlego por golpe', at(7, 0)]], 'cab'],
      [[[ic(LN) + nm(LN), at(7, .10)], ['9', at(7, .23), 'nd', R]]],
      [[[ic(BB) + nm(BB), at(7, .47)], ['3', at(7, .62), 'nd', G]]]]);
    // 8: Machado de Bombeiro — cansa pouco, conserta com fita ou cola
    pilha(8, 565, [cab(8, BB, .02),
      [[['Fôlego', at(8, .38)], ['3', at(8, .42), 'nd', G]]],
      [[['Conserta com', at(8, .51)], [ic('Base.DuctTape'), at(8, .65), 'd'], ['ou', at(8, .75), 'd'], [ic('Base.Glue'), at(8, .79), 'd']]]]);
    // 9: dica do item — duas barras únicas e contínuas (Condição do Cabo / da Cabeça); o cabo quebra; cabeça + Cabo Grande = arma de volta
    { const q = at(9, .40);   // "Cabo quebrou?": a barra do cabo zera
      pilha(9, 565, [cab(9, BB, .02),
        [[['Condição do Cabo', at(9, .20)], [barra(.3, 0, [[at(9, .20), 0], [at(9, .20) + 14, .3], [q, .3], [q + 5, 0, 'snap']]), at(9, .20), 'd']], 'cond'],
        [[['Condição da Cabeça', at(9, .28)], [barra(.85, at(9, .28)), at(9, .28), 'd']], 'cond']]);
      bloco(9, 917, [[ic('Base.FireAxeHead'), at(9, .53)], ['+', at(9, .60)], [ic('Base.LongHandle'), at(9, .62)], ['=', at(9, .78)], [ic(BB), at(9, .79)], ['✓', at(9, .84), 'nd', G]]); }
    // 10: sem fio — dano máximo 2 → 1,4; perde o crítico; desgaste vai para a cabeça
    H.bar(10, 'FIO', [[at(10, .10), 1], [at(10, .30), .02]], { color: 'var(--bone)' });
    pilha(10, 565, [
      [[['Dano máx', at(10, .30)], ['2', at(10, .31), 'nd'], ['→', at(10, .36), 'd'], ['1,4', at(10, .38), 'nd', R]]],
      [[['Crítico', at(10, .58)], ['0%', at(10, .63), 'nd', R]]],
      [[['Desgaste', at(10, .71)], ['→ Cabeça', at(10, .86), 'd']]]]);
    // 11: risco por passo na Pedra de Amolar (11 − Manutenção)%
    pilha(11, 565, [cab(11, WS, .07),
      [[['Manutenção 0', at(11, .37)], ['11%', at(11, .38), 'nd', R]]],
      [[['Manutenção 10', at(11, .77)], ['1%', at(11, .78), 'nd', G]]]]);
    // 12: Marreta — peso 6 (Pé de Cabra 2); fôlego 24 (Pé de Cabra 2)
    pilha(12, 565, [cab(12, MR, .02),
      [[['Peso', at(12, .20)], ['6', at(12, .27), 'nd', R], [ic(CB) + '2', at(12, .44), 'd']]],
      [[['Fôlego', at(12, .58)], ['24', at(12, .64), 'nd', R], [ic(CB) + '2', at(12, .70), 'd']]]]);
    // 13: menu do jogo "Destruir": paredes, portas, barricadas
    pilha(13, 565, [cab(13, MR, .16, 'Destruir'),
      [[['Paredes', at(13, .22)], ['Portas', at(13, .31)], ['Barricadas', at(13, .42)]]]]);
    // 14: Katana — dano 8, dura 150, sem conserto nem afiar
    pilha(14, 565, [cab(14, KT, 0),
      [[['Dano', at(14, .07)], ['8', at(14, .09), 'nd', G]]],
      [[['Dura', at(14, .27)], ['150', at(14, .32), 'nd', R]]],
      [[['Conserto', at(14, .53)], ['✗', at(14, .56), 'n', R], ['Afiar', at(14, .78), 'd'], ['✗', at(14, .84), 'nd', R]]]], 'left:40px;width:720px');   // estreita: o personagem fica à direita, atrás da bancada
    // 15: Facão — uma mão, dano 2 a 3, dá para afiar
    pilha(15, 565, [cab(15, FC, .02),
      [[['Uma mão', at(15, .16)]]],
      [[['Dano', at(15, .30)], ['2 a 3', at(15, .37), 'nd']]],
      [[[ic(WS) + 'Afiar', at(15, .49)], ['✓', at(15, .58), 'nd', G]]]]);
    // 16: duas mãos com a outra ocupada
    pilha(16, 565, [[[[ic(LN), at(16, .07)], ['+', at(16, .26)], [ic('Base.Garbagebag'), at(16, .28)], ['mão ocupada', at(16, .29), 'd']], 'cab'],
      [[['Dano', at(16, .34)], ['−', at(16, .39), 'nd', R]]],
      [[['Mais lento', at(16, .47)], ['23%', at(16, .58), 'nd', R]]],
      [[['Cansa mais', at(16, .79)]]]]);
    // 17: Força 0 / 10 (barra sem escala do jogo)
    { const [, f0, f10] = pilha(17, 565, [[[['Força', at(17, 0)]], 'cab'],
        [[['Força 0', at(17, .13)], ['×0,75', at(17, .38), 'nd', R]]],
        [[['Força 10', at(17, .66)], ['×1,25', at(17, .75), 'nd', G]]]]);
      H.bar(17, 'FORÇA', [[at(17, .13), .02], [at(17, .66) - 1, .02], [at(17, .66), 1, 'snap']], { color: 'var(--green)' }); }
    // 18: Machado de Bombeiro, Machados 0 / 7 / 10: dano máximo (Força 5) — o golpe no zumbi cai em cada número
    pilha(18, 565, [cab(18, BB, .21),
      [[['Machados 0', at(18, .34)], ['0,6', at(18, .51), 'nd', R]]],
      [[['Machados 7', at(18, .64)], ['2,4', at(18, .69), 'nd']]],
      [[['Machados 10', at(18, .81)], ['3,1', at(18, .84), 'nd', G]]]]);
    H.bar(18, 'DANO MÁXIMO', degraus([at(18, .51), at(18, .69), at(18, .84)], [.19, .77, 1]), { color: 'var(--green)' });
    // 19: nível 10: Machados é o que mais sobe; golpe até 30% mais rápido
    { const [, , a, b] = pilha(19, 565, [[[['Nível 10 · dano', at(19, .02)]], 'cab'],
        [[['Machados', at(19, .02)], ['×1,56', at(19, .18), 'nd', G]]],
        [[['Contundentes Longos', at(19, .12)], ['×1,44', at(19, .13), 'd']]],
        [[['Lâminas Longas', at(19, .15)], ['×1,2', at(19, .16), 'd']]]]);
      const t = at(19, .33); M.hide('#' + a, t); M.hide('#' + b, t);
      bloco(19, 809, [['Golpe', t + 2], ['+30%', at(19, .52), 'nd', G], ['mais rápido', at(19, .70), 'd']]); }
    // 20: fecho
    H.items(20, [[CB, 'DURAR', at(20, .03)], [LN, 'BATER', at(20, .12)], [BB, 'CANSAR MENOS', at(20, .22)]], { top: 575, size: 170, gap: 40 });
    bloco(20, 815, [['Comenta', at(20, .74)]]);
  }
};
