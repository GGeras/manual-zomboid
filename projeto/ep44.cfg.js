// EP 44 — Roupa (B42.22) — RASCUNHO v3 (12/12/2026: conjuntos Bombeiro e Militar, cada um com vantagens ✓ e desvantagens ✗; comparação no fecho). Lugar: casaDentro(), quarto (nicho "Interior da casa").
// Montado só das fontes atuais (roteiros/ep44-roupa.md, info-validada/roupa.md, costura.md, armadura.md, frio-e-calor.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ROUPA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 5.93, 15.86, 26.63, 35.46, 45.38, 54.96, 61.51, 67.3, 71.9, 78.9, 88.76, 99.17, 109.77, 119.98, 127.77, 137.57, 143.29], END: 148.0,
  scenes: Array.from({ length: 18 }, (_, k) => ({ at: k, lab: k > 0 && k < 17 ? LAB : undefined })),
  titles: [
    { i: 0, a: '80% NA MORDIDA', b: 'E O BRAÇO?' },
    { i: 1, a: 'DEFESA =', b: 'NÃO FERIR', col: 'bone' },
    { i: 2, a: 'SÓ ONDE', b: 'COBRE', col: 'bone' },
    { i: 3, a: 'CONJUNTO', b: 'BOMBEIRO', col: 'green' },
    { i: 4, a: 'BOMBEIRO', b: 'O PREÇO' },
    { i: 5, a: 'TRONCO', b: 'NO MÁXIMO', col: 'green' },
    { i: 6, a: 'GOLPE', b: '−30%' },
    { i: 7, a: 'SOMA', b: 'DESCONFORTO' },
    { i: 8, a: 'ESQUENTA', b: 'NO CALOR' },
    { i: 9, a: 'NÃO DÁ', b: 'PARA REMENDAR' },
    { i: 10, a: 'CONJUNTO', b: 'MILITAR', col: 'green' },
    { i: 11, a: 'MILITAR', b: 'PRÓS E CONTRAS', col: 'bone' },
    { i: 12, a: 'COURO', b: 'O OUTRO LADO', col: 'green' },
    { i: 13, a: 'NO FRIO', b: 'PELE DE OVELHA', col: 'bone' },
    { i: 14, a: 'VESTIDA', b: 'PESA 30%', col: 'green' },
    { i: 15, a: 'O PESO', b: 'DEIXA LENTO' },
    { i: 16, a: 'SEM', b: 'DESCONFORTO', col: 'green' },
    { i: 17, a: 'QUAL VOCÊ', b: 'VESTE?' }
  ],
  // faixa livre entre o título (termina em 490 px) e a cabeça do personagem: modais em 510–980
  extras(H) {
    const { C, M, el } = H, NF = 18;
    const fim = k => k + 1 < NF ? C(k + 1) : window.__VO_END;
    let n = 0; const nid = p => 'e44' + p + (n++);
    const chip = (k, html, at, top, w = 640) => H.chip(k, html, at, `left:${540 - w / 2}px;top:${top}px;width:${w}px;text-align:center;white-space:nowrap`);
    const seq = (k, top, list, w) => { const a = C(k), b = fim(k), q = list.length; let prev = null;
      list.forEach((html, i) => { const at = Math.round(a + (b - a) * (i + 1) / (q + 1)); if (prev) M.hide('#' + prev, at); prev = chip(k, html, at, top, w); }); };
    const pan = (k, t, rows, at, top = 520, gap = 45) => H.panel(k, t, rows, at, { style: `left:190px;top:${top}px;width:700px`, gap });
    if (!document.getElementById('st44')) { const st = document.createElement('style'); st.id = 'st44'; st.textContent = `
      .row{align-items:center;padding:10px 22px;gap:18px;font-size:30px}.row span:first-child{display:flex;align-items:center}
      .ic44{display:inline-block;vertical-align:middle;image-rendering:pixelated;flex:none;margin-right:16px}
      .chip .ic44{margin:-22px 14px -22px 0}
      .pr44{position:absolute;left:170px;top:505px;width:740px;height:470px;background:#080808;border:1px solid #5a5a5a;font-family:'Noto Sans','DejaVu Sans',Arial,sans-serif;color:#fff;box-shadow:0 10px 40px rgba(0,0,0,.6)}
      .pr44 .tabs{display:flex;height:34px;border-bottom:1px solid #444}
      .pr44 .tabs span{padding:0 12px;font-size:17px;line-height:34px;color:#ddd;border-right:1px solid #333}
      .pr44 .tabs .on{background:#3a3a3a;color:#fff}
      .pr44 .sil{position:absolute;left:18px;top:46px;width:190px;height:421px}
      .pr44 .sil i{position:absolute;inset:0;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
      .pr44 .hd,.pr44 .ln{position:absolute;left:240px;right:24px;display:flex;font-size:21px}
      .pr44 .hd{top:52px;font-weight:600}.pr44 .ln span:first-child,.pr44 .hd span:first-child{flex:1}
      .pr44 .ln span+span,.pr44 .hd span+span{width:120px;text-align:right}`; document.head.appendChild(st); }
    const ic = (nm, sz = 92) => { const f = nm.includes('.') ? ((window.PZ_ITENS || {})[nm] || [nm])[0] : nm; return `<img class="ic44" src="./assets/items/${f}.png" style="width:${sz}px;height:${sz}px">`; };

    // ---------- RÉPLICA da aba Proteção (print referencias/telas-do-jogo/aba-protecao-en.png; textos IG_UI.json PTBR 42.22) ----------
    // silhueta = as áreas do próprio print (assets/ui/protecao/*.png, uma por parte); cor pela defesa como no jogo (verde alto, laranja médio, vermelho baixo)
    const PARTES = ['cabeca', 'pescoco', 'torso_sup', 'torso_inf', 'braco_d', 'braco_e', 'antebraco_d', 'antebraco_e', 'mao_d', 'mao_e', 'virilha', 'coxa_d', 'coxa_e', 'canela_d', 'canela_e', 'pe_d', 'pe_e'];
    const NOME = { pescoco: 'Pescoço', torso_sup: 'Tórax', torso_inf: 'Abdômen', braco_d: 'Braço Direito', braco_e: 'Braço Esquerdo', antebraco_d: 'Antebraço Direito', antebraco_e: 'Antebraço Esquerdo',
      mao_d: 'Mão Direita', mao_e: 'Mão Esquerda', virilha: 'Virilha', coxa_d: 'Coxa Direita', coxa_e: 'Coxa Esquerda', canela_d: 'Canela Direita', canela_e: 'Canela Esquerda', cabeca: 'Cabeça' };
    const cor = v => v >= 60 ? '#22e022' : v >= 30 ? '#e0a020' : v > 0 ? '#e0405a' : '#3a3a3a';
    const mask = p => `-webkit-mask-image:url(./assets/ui/protecao/${p}.png);mask-image:url(./assets/ui/protecao/${p}.png)`;
    // estados: [[at, {parte: mordida}], ...] — cada estado acende as partes por cima do anterior (só aparece, nada pisca)
    // linhas: [[at, parte, mordida, arranhão], ...] — lista da direita (Parte · Mordida · Arranhão)
    const protecao = (k, at, estados, linhas = [], off = null) => {
      const p = el('div', 'pr44', `<div class="tabs"><span>Informações</span><span>Habilidades</span><span>Saúde</span><span class="on">Proteção</span><span>Temperatura</span></div>
        <div class="sil">${PARTES.map(q => `<i style="${mask(q)};background:${cor(0)}"></i>`).join('')}<i style="${mask('contorno')};background:#fff"></i></div>
        <div class="hd"><span>Parte</span><span>Mordida</span><span>Arranhão</span></div>`, H.sc(k)); p.id = nid('pr');
      M.enter('#' + p.id, { at, frames: 12, ease: 'snapSettle', from: { y: 80, opacity: 0 } }); if (off != null) M.hide('#' + p.id, off);
      const sil = p.querySelector('.sil'), cont = sil.lastElementChild;
      estados.forEach(([a, mp]) => Object.entries(mp).forEach(([q, v]) => { const e = document.createElement('i'); e.id = nid('pt'); e.style.cssText = `${mask(q)};background:${cor(v)}`; sil.insertBefore(e, cont); M.hide('#' + e.id, 0); M.show('#' + e.id, a); }));
      linhas.forEach(([a, q, b, s], i) => { const e = el('div', 'ln', `<span>${NOME[q]}</span><span style="color:${cor(b)}">${b}%</span><span style="color:${cor(s)}">${s}%</span>`, p, `top:${92 + i * 34}px`); e.id = nid('ln'); M.hide('#' + e.id, 0); M.show('#' + e.id, a); });
      return p.id; };
    const set = (lista, v) => Object.fromEntries(lista.map(q => [q, v]));
    const JAQ = ['torso_sup', 'torso_inf', 'braco_d', 'braco_e', 'antebraco_d', 'antebraco_e', 'pescoco'], CAL = ['virilha', 'coxa_d', 'coxa_e', 'canela_d', 'canela_e'], COL = ['torso_sup', 'torso_inf'];
    const BOMB = 'Base.Jacket_Fireman', REC = 'Base.Vest_CatcherVest_Blue', HOQ = 'Base.Gloves_IceHockeyGloves', JCO = 'Base.Jacket_LeatherBrown', CCO = 'Base.Trousers_LeatherBlack',
      MIL = 'Base.Jacket_ArmyCamoGreen', JOV = 'Base.Jacket_SheepSkin', COV = 'Base.Trousers_SheepSkin', ACO = 'Base.Jacket_Padded',
      CAPB = 'Base.Hat_Fireman', CALB = 'Base.Trousers_Fireman', CAPM = 'Base.Hat_Army', BAL = 'Base.Vest_BulletArmy', BOT = 'Base.Shoes_ArmyBoots', CALM = 'Item_TrousersCamoGreen';

    // ---------- quadros v3 (Bruno 12/12: "refine os conteúdos das modais", "falar bem das vantagens e desvantagens") ----------
    // regra visual: ✓ verde = vantagem, ✗ vermelho = desvantagem; número sempre de info-validada/roupa.md; cada linha entra junto da fala
    const G = t => `<b style="color:var(--green)">${t}</b>`, R = t => `<b style="color:var(--red2)">${t}</b>`;
    const OK = t => `<b style="color:var(--green);margin-right:14px">✓</b>${t}`, NO = t => `<b style="color:var(--red2);margin-right:14px">✗</b>${t}`;
    // painel cujas linhas entram espalhadas pela fala (de 'de' até 'ate', em fração da cena)
    const pc = (k, titulo, rows, top = 520, de = .08, ate = .8) => { const a = C(k), b = fim(k), n = rows.length, at = Math.round(a + (b - a) * de), g = Math.max(8, Math.round((b - a) * (ate - de) / Math.max(1, n)));
      return H.panel(k, titulo, rows, at, { style: `left:150px;top:${top}px;width:780px`, gap: g }); };
    // peças do conjunto numa fileira (ícone do jogo + número), entram uma a uma
    const fila = (k, lista, top = 515, de = .05, ate = .75, size = 120) => { const a = C(k), b = fim(k), n = lista.length;
      H.items(k, lista.map(([id, rot], i) => [id, rot, Math.round(a + (b - a) * (de + (ate - de) * i / Math.max(1, n - 1 || 1)))]), { top, size, gap: 30 }); };

    // 0: gancho — Colete de Receptor (80) e o braço de fora
    chip(0, ic(REC, 80) + 'Colete de Receptor · mordida ' + G('80'), C(0) + 10, 520, 700);
    protecao(0, C(0) + 40, [[C(0) + 46, set(COL, 80)], [C(0) + 78, { braco_d: 0, braco_e: 0, antebraco_d: 0, antebraco_e: 0 }]], [[C(0) + 52, 'torso_sup', 80, 100], [C(0) + 82, 'braco_d', 0, 0]], C(0) + 118);
    chip(0, G('✓') + ' tronco 80 · ' + R('✗') + ' braço 0', C(0) + 120, 640, 620);
    // 1: defesa = chance; camadas somam até 100
    seq(1, 540, ['Defesa = chance de a mordida ' + G('não passar'), ic(BOMB, 80) + '50 + ' + ic(REC, 80) + '80 → ' + G('100') + ' (máximo)'], 800);
    // 2: cada peça só onde cobre; cabeça só o capacete
    protecao(2, C(2) + 10, [[C(2) + 60, set(JAQ, 100)], [C(2) + 130, set(CAL, 100)], [C(2) + 220, { cabeca: 100 }]], [], null);
    seq(2, 990, [ic(BOMB, 72) + 'Jaqueta: tronco, braços, pescoço', ic(CALB, 72) + 'Calça: virilha e pernas', ic(CAPB, 72) + 'Cabeça: só o capacete'], 700);
    // 3: CONJUNTO BOMBEIRO — a cobertura (vantagem)
    pc(3, 'BOMBEIRO · MORDIDA / ARRANHÃO', [[ic(CAPB) + 'Capacete de Bombeiro', '70 · 80', 'color:var(--green)'], [ic(BOMB) + 'Jaqueta de Bombeiro', '50 · 70', 'color:var(--green)'], [ic(CALB) + 'Calça de Bombeiro', '20 · 30']], 520, .06, .7);
    chip(3, G('✓') + ' cabeça, tronco, braços e pernas', C(3) + Math.round((fim(3) - C(3)) * .82), 880, 640);
    // 4: BOMBEIRO — o preço
    pc(4, 'BOMBEIRO · O PREÇO', [[NO(ic(CAPB, 72) + 'Visão'), '−25%', 'color:var(--red2)'], [NO(ic(BOMB, 72) + 'Golpe'), '−10%', 'color:var(--red2)'], [NO('<img class="ic44" src="./assets/moodles/Mood_Discomfort.png" style="width:72px;height:72px">Desconforto'), 'Leve', 'color:var(--red2)']], 520, .1, .85);
    // 5: TANQUE — + Colete de Receptor (tronco 100) + Luvas de Hóquei (mãos 80/100)
    protecao(5, C(5) + 8, [[C(5) + 12, Object.assign(set(JAQ, 50), set(CAL, 20), { cabeca: 70 })], [C(5) + 60, set(COL, 100)], [Math.round(C(5) + (fim(5) - C(5)) * .6), { mao_d: 80, mao_e: 80 }]],
      [[C(5) + 66, 'torso_sup', 100, 100], [C(5) + 72, 'torso_inf', 100, 100], [Math.round(C(5) + (fim(5) - C(5)) * .62), 'mao_d', 80, 100]]);
    // 6: golpe −10% por peça, −30% juntas
    pc(6, 'VELOCIDADE DO GOLPE', [[ic(BOMB) + 'Jaqueta de Bombeiro', '−10%', 'color:var(--red2)'], [ic(REC) + 'Colete de Receptor', '−10%', 'color:var(--red2)'], [ic(HOQ) + 'Luvas de Hóquei no Gelo', '−10%', 'color:var(--red2)'], ['<b>Juntas</b>', '−30%', 'color:var(--red2);font-size:1.15em']], 520, .06, .75);
    // 7: desconforto (moodle do jogo) + as peças que somam
    H.moodle(7, 'pz:Mood_Discomfort', 'DESCONFORTO', C(7) + 20, false, null, 540, 2);
    chip(7, ic(CAPB, 72) + ic(BOMB, 72) + ic(CALB, 72) + ic(REC, 72) + ic(HOQ, 72) + ' somam', C(7) + 60, 800, 560);
    // 8: calor
    H.moodle(8, 'pz:Status_TemperatureHot', 'CALOR', C(8) + 20, false, null, 540, 2);
    chip(8, 'No calor: ' + G('tire camadas'), C(8) + 70, 800, 520);
    // 9: TANQUE — o resumo
    pc(9, 'TANQUE · RESUMO', [[OK('Tronco'), '100', 'color:var(--green)'], [NO('Golpe'), '−30%', 'color:var(--red2)'], [NO('Desconforto e calor'), ''], [NO('Remendar'), 'não dá', 'color:var(--red2)'], [NO('Segurou a mordida?'), 'pode furar', 'color:var(--red2)']], 520, .04, .8);
    // 10: CONJUNTO MILITAR — a cobertura
    pc(10, 'MILITAR · MORDIDA / ARRANHÃO', [[ic(CAPM) + 'Capacete Militar', '70 · 80', 'color:var(--green)'], [ic(BOT) + 'Botas Militares (pés)', '100 · 100', 'color:var(--green)'], [ic(CALM) + 'Calça Militar (pernas)', '10 · 20'], [ic(BAL) + 'Colete Balístico · bala', '100', 'color:var(--green)']], 520, .08, .8);
    // 11: MILITAR — prós e contras
    pc(11, 'MILITAR · PRÓS E CONTRAS', [[OK(ic(MIL, 72) + 'Golpe'), 'só −3%', 'color:var(--green)'], [NO(ic(CAPM, 72) + 'Visão'), '−25%', 'color:var(--red2)'], [NO(ic(CAPM, 72) + ic(BAL, 72) + 'Desconforto'), 'nível 2', 'color:var(--red2)']], 520, .05, .75);
    // 12: COURO — o outro lado
    pc(12, 'COURO · PRÓS E CONTRAS', [[NO(ic(JCO, 72) + ic(CCO, 72) + 'Mordida · arranhão'), '20 · 40', 'color:var(--red2)'], [OK('Golpe'), 'só −3%', 'color:var(--green)'], [OK('Desconforto'), 'nenhum', 'color:var(--green)'], [OK(ic('Base.LeatherStrips', 72) + 'Remenda com Tiras de Couro'), '']], 520, .1, .85);
    // 13: FRIO — Pele de Ovelha × Acolchoada
    pc(13, 'NO FRIO', [[OK(ic(JOV, 72) + ic(COV, 72) + 'Pele de Ovelha'), '20 · 40', 'color:var(--green)'], [OK(ic(COV, 72) + 'Calça: isolamento'), 'máximo', 'color:var(--green)'], [NO(ic(ACO, 72) + 'Acolchoada: mordida'), '10', 'color:var(--red2)']], 520, .08, .78);
    // 14: peso vestida = 30%
    H.item(14, BOMB, null, C(14) + 8, { left: 445, top: 515, size: 190 });
    seq(14, 790, ['Na mochila: peso <b>4</b>', 'Vestida: ' + G('1,2') + ' (30%)'], 640);
    // 15: Carga deixa lento (barra sem escala)
    H.moodle(15, 'pz:Status_HeavyLoad', 'CARGA', C(15) + 30, false, null, 530, 2);
    pan(15, 'VELOCIDADE DO PASSO', [['Sem Carga', '▮▮▮▮▮▮', 'color:var(--green)'], ['Com Carga', '▮▮▮▮', 'color:var(--red2)']], C(15) + 90, 790, 20);
    // 16: Dessensibilização
    H.item(16, 'trait_desensitized', 'DESSENSIBILIZAÇÃO', C(16) + 8, { left: 425, top: 515, size: 220 });
    chip(16, 'Desconforto da roupa: ' + G('0'), C(16) + 50, 830, 620);
    // 17: fecho — comparação dos três conjuntos (números de info-validada/roupa.md)
    if (!document.getElementById('st44b')) { const st = document.createElement('style'); st.id = 'st44b'; st.textContent = `
      .cmp44{position:absolute;left:90px;top:510px;width:900px;background:rgba(14,12,12,.93);border:3px solid rgba(239,229,207,.35);border-radius:14px;font:800 30px/1 var(--mono);color:var(--bone);padding:8px 18px}
      .cmp44 .r{display:grid;grid-template-columns:280px 1fr 1fr 1fr 1fr;align-items:center;height:68px;text-align:center}
      .cmp44 .r:first-child{height:44px;font-size:21px;color:#c9bfa8}.cmp44 .r span:first-child{text-align:left;display:flex;align-items:center}
      .cmp44 .g{color:var(--green)}.cmp44 .v{color:var(--red2)}`; document.head.appendChild(st); }
    { const t = el('div', 'cmp44', `<div class="r"><span></span><span>CABEÇA</span><span>TRONCO</span><span>GOLPE</span><span>CONFORTO</span></div>
      <div class="r" id="cmpA"><span>${ic(CAPB, 80)}Bombeiro</span><span class="g">70</span><span>50</span><span class="v">−10%</span><span class="v">✗</span></div>
      <div class="r" id="cmpB"><span>${ic(CAPM, 80)}Militar</span><span class="g">70</span><span class="g">60</span><span class="g">−3%</span><span class="v">✗</span></div>
      <div class="r" id="cmpC"><span>${ic(JCO, 80)}Couro</span><span class="v">0</span><span class="v">20</span><span class="g">−3%</span><span class="g">✓</span></div>`, H.sc(17)); t.id = nid('cmp');
      M.enter('#' + t.id, { at: C(17) + 4, frames: 10, ease: 'snapSettle', from: { y: 60, opacity: 0 } });
      ['cmpA', 'cmpB', 'cmpC'].forEach((r, i) => M.enter('#' + r, { at: C(17) + 12 + i * 8, frames: 7, from: { x: -60 }, ease: 'softLand' })); }
    chip(17, 'Comenta qual você veste', C(17) + 50, 850, 560);
  }
};
