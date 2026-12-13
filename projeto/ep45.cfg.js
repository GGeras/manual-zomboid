// EP 45 — Arma corpo a corpo (B42.22) — RASCUNHO v4 (13/12/2026: roteiro v3, 13 falas, ~1:30). Lugar: oficinaMetal() (nicho "Forja e metal").
// Montado só das fontes atuais (roteiros/ep45-arma.md, info-validada/arma-corpo-a-corpo.md, ficha-armas.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ARMA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Crowbar', 'Item_Katana', 'Item_Axe', 'Item_WoodAxe', 'Item_Sledgehamer', 'Item_Machete_Forged'],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 4.79, 12.80, 16.79, 25.44, 30.70, 34.69, 38.53, 45.10, 49.87, 53.88, 58.25, 66.65], END: 71.65,
  scenes: Array.from({ length: 13 }, (_, k) => ({ at: k, lab: k > 0 && k < 12 ? LAB : undefined })),
  titles: [
    { i: 0, a: '1.050 GOLPES', b: 'CONTRA 150', col: 'green' },
    { i: 1, a: 'TODA ARMA', b: 'GASTA' },
    { i: 2, a: 'PÉ DE CABRA', b: 'DURA MAIS', col: 'green' },
    { i: 3, a: 'MACHADO', b: 'PARA LENHA', col: 'green' },
    { i: 4, a: 'DE BOMBEIRO', b: 'O EQUILÍBRIO', col: 'green' },
    { i: 5, a: 'CABO', b: 'E CABEÇA', col: 'bone' },
    { i: 6, a: 'SEM FIO', b: 'PERDE DANO' },
    { i: 7, a: 'MARRETA', b: 'PARA PAREDE' },
    { i: 8, a: 'KATANA', b: 'DANO 8', col: 'bone' },
    { i: 9, a: 'FACÃO', b: 'UMA MÃO', col: 'green' },
    { i: 10, a: 'OUTRA MÃO', b: 'OCUPADA' },
    { i: 11, a: 'NÍVEL', b: 'NA ARMA', col: 'green' },
    { i: 12, a: 'QUAL', b: 'VOCÊ LEVA?' }
  ],
  // Modais (rodada 3, 12/12, Bruno): cada elemento entra na palavra da fala que o cita, com entrada animada (deslize do bloco, ênfase de escala
  // no número). Tempo = fração da fala medida no áudio (tools/palavras_tempo.py na voz provisória); acompanha a voz real porque segue C(k)/fim(k).
  // Padrão único para todas as modais: cabeçalho (ícone 110 + nome), linha (ícone 88 + rótulo 44 px, número 84 px), largura 900, faixa 565–1000 (abaixo da etiqueta BUILD)
  extras(H) {
    const { C, M } = H, NF = 13, fim = k => k + 1 < NF ? C(k + 1) : H.VO_END;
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
    // 0: gancho — "pé de cabra … mil e cinquenta golpes. A katana, só cento e cinquenta"
    pilha(0, 565, [
      [[[ic(CB) + nm(CB), at(0, .05)], ['1.050', at(0, .26), 'nd', G]]],
      [[[ic(KT) + nm(KT), at(0, .55)], ['150', at(0, .65), 'nd', R]]]]);
    // 1: condição desce um ponto em cada golpe que acerta (impactos da cena: 68 e 134); Manutenção 10 leva o Pé de Cabra a 1.200
    H.bar(1, 'CONDIÇÃO', [[C(1) + 68, 1], [C(1) + 72, .93, 'snap'], [C(1) + 134, .93], [C(1) + 138, .86, 'snap']], { color: 'var(--green)', text: '−1 ponto' });
    pilha(1, 565, [cab(1, CB, .54),
      [[['Manutenção 0', at(1, .55)], ['1.050', at(1, .58), 'nd']]],
      [[['Manutenção 10', at(1, .64)], ['1.200', at(1, .82), 'nd', G]]]]);
    // 2: Pé de Cabra — cansa pouco, dura mais, sem conserto
    pilha(2, 565, [cab(2, CB, .01),
      [[['Fôlego', at(2, .30)], ['2', at(2, .33), 'nd', G]]],
      [[['Dura', at(2, .47)], ['1.050', at(2, .57), 'nd', G]]],
      [[['Conserto', at(2, .73)], ['✗', at(2, .79), 'nd', R]]]]);
    // 3: Machado para Lenha — crítico 50%; depois o fôlego por golpe: 9 × 3 do de Bombeiro
    { const [, cr] = pilha(3, 565, [cab(3, LN, .02), [[['Crítico', at(3, .36)], ['50%', at(3, .51), 'nd', G]]]]), t = at(3, .58);
      M.hide('#' + cr, t);
      bloco(3, 701, [[ic(LN) + 'Fôlego', t + 2], ['9', at(3, .73), 'nd', R]]);
      bloco(3, 809, [[ic(BB) + 'Fôlego', at(3, .84)], ['3', at(3, .90), 'nd', G]]); }
    // 4: Machado de Bombeiro — cansa pouco, conserta com fita ou cola
    pilha(4, 565, [cab(4, BB, .04),
      [[['Fôlego', at(4, .40)], ['3', at(4, .46), 'nd', G]]],
      [[['Conserta com', at(4, .58)], [ic('Base.DuctTape'), at(4, .71), 'd'], ['ou', at(4, .77), 'd'], [ic('Base.Glue'), at(4, .80), 'd']]]]);
    // 5: dica do item — Condição do Cabo zera ("quebrou?"); cabeça + Cabo Grande = machado de volta
    { const q = at(5, .11);
      pilha(5, 565, [cab(5, BB, .01),
        [[['Condição do Cabo', at(5, .03)], [barra(.3, 0, [[at(5, .03), 0], [at(5, .03) + 10, .3], [q, .3], [q + 5, 0, 'snap']]), at(5, .03), 'd']], 'cond'],
        [[['Condição da Cabeça', at(5, .24)], [barra(.85, at(5, .24)), at(5, .24), 'd']], 'cond']]);
      bloco(5, 917, [[ic('Base.FireAxeHead'), at(5, .27)], ['+', at(5, .38)], [ic('Base.LongHandle'), at(5, .40)], ['=', at(5, .63)], [ic(BB), at(5, .68)], ['✓', at(5, .79), 'nd', G]]); }
    // 6: sem fio — dano máximo 2 → 1,4 e crítico 0%
    H.bar(6, 'FIO', [[at(6, .30), 1], [at(6, .40), .02]], { color: 'var(--bone)' });
    pilha(6, 565, [cab(6, BB, .03),
      [[['Dano máx', at(6, .50)], ['2', at(6, .52), 'nd'], ['→', at(6, .55), 'd'], ['1,4', at(6, .57), 'nd', R]]],
      [[['Crítico', at(6, .74)], ['0%', at(6, .80), 'nd', R]]]]);
    // 7: Marreta — fôlego 24 × 2 do Pé de Cabra; depois "Destruir": paredes, portas, barricadas
    { const t = at(7, .45), ids = pilha(7, 565, [cab(7, MR, .03),
        [[['Fôlego', at(7, .11)], ['24', at(7, .17), 'nd', R], [ic(CB) + '2', at(7, .34), 'd']]]]);
      ids.forEach(id => M.hide('#' + id, t));
      pilha(7, 565, [cab(7, MR, .47, 'Destruir'),
        [[['Paredes', at(7, .64)], ['Portas', at(7, .74)], ['Barricadas', at(7, .80)]]]]); }
    // 8: Katana — dano 8, sem conserto nem afiar
    pilha(8, 565, [cab(8, KT, .01),
      [[['Dano', at(8, .15)], ['8', at(8, .21), 'nd', G]]],
      [[['Conserto', at(8, .51)], ['✗', at(8, .56), 'nd', R]]],
      [[[ic(WS) + 'Afiar', at(8, .80)], ['✗', at(8, .86), 'nd', R]]]], 'left:40px;width:720px');   // estreita: o personagem fica à direita, atrás da bancada
    // 9: Facão — uma mão, dá para afiar, a outra mão livre
    pilha(9, 565, [cab(9, FC, .04),
      [[['Uma mão', at(9, .12)]]],
      [[[ic(WS) + 'Afiar', at(9, .42)], ['✓', at(9, .51), 'nd', G]]],
      [[['Outra mão livre', at(9, .55)], ['✓', at(9, .83), 'nd', G]]]]);
    // 10: duas mãos com a outra ocupada
    pilha(10, 565, [[[[ic(LN), at(10, .07)], ['+', at(10, .26)], [ic('Base.Garbagebag'), at(10, .30)], ['mão ocupada', at(10, .35), 'd']], 'cab'],
      [[['Dano', at(10, .53)], ['−', at(10, .57), 'nd', R]]],
      [[['Mais lento', at(10, .71)], ['23%', at(10, .83), 'nd', R]]]]);
    // 11: nível na arma — Machado de Bombeiro (Força 5), dano máximo com Machados 0 e 10; o golpe no zumbi cai em cada número
    pilha(11, 565, [cab(11, BB, .27),
      [[['Machados 0', at(11, .40)], ['0,6', at(11, .51), 'nd', R]]],
      [[['Machados 10', at(11, .74)], ['3,1', at(11, .88), 'nd', G]]]]);
    H.bar(11, 'DANO MÁXIMO', degraus([at(11, .51), at(11, .88)], [.19, 1]), { color: 'var(--green)' });
    // 12: fecho
    H.items(12, [[CB, 'DURAR', at(12, .05)], [LN, 'BATER', at(12, .14)], [BB, 'CANSAR MENOS', at(12, .24)]], { top: 575, size: 170, gap: 40 });
    bloco(12, 815, [['Comenta', at(12, .76)]]);
  }
};
