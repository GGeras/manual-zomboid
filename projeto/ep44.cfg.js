// EP 44 — Roupa (B42.22) — RASCUNHO v1 (12/12/2026). Lugar: casaDentro(), quarto (nicho "Interior da casa").
// Montado só das fontes atuais (roteiros/ep44-roupa.md, info-validada/roupa.md, costura.md, armadura.md, frio-e-calor.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ROUPA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 5.93, 15.86, 25.86, 33.87, 38.68, 43.94, 51.37, 57.65, 62.25, 69.33, 79.93, 89.28, 99.5, 107.28, 117.08, 122.8], END: 127.37,
  scenes: Array.from({ length: 17 }, (_, k) => ({ at: k, lab: k > 0 && k < 16 ? LAB : undefined })),
  titles: [
    { i: 0, a: '80% NA MORDIDA', b: 'E O BRAÇO?' },
    { i: 1, a: 'DEFESA =', b: 'NÃO FERIR', col: 'bone' },
    { i: 2, a: 'SÓ ONDE', b: 'COBRE', col: 'bone' },
    { i: 3, a: 'BOMBEIRO', b: '50 · 70', col: 'green' },
    { i: 4, a: 'TRONCO', b: 'NO MÁXIMO', col: 'green' },
    { i: 5, a: 'HÓQUEI', b: 'NAS MÃOS', col: 'green' },
    { i: 6, a: 'O PREÇO', b: 'GOLPE −30%' },
    { i: 7, a: 'SOMA', b: 'DESCONFORTO' },
    { i: 8, a: 'ESQUENTA', b: 'NO CALOR' },
    { i: 9, a: 'NÃO DÁ', b: 'PARA REMENDAR' },
    { i: 10, a: 'COURO', b: 'O OUTRO LADO', col: 'green' },
    { i: 11, a: 'MILITAR', b: 'NO MEIO', col: 'bone' },
    { i: 12, a: 'NO FRIO', b: 'PELE DE OVELHA', col: 'bone' },
    { i: 13, a: 'VESTIDA', b: 'PESA 30%', col: 'green' },
    { i: 14, a: 'O PESO', b: 'DEIXA LENTO' },
    { i: 15, a: 'SEM', b: 'DESCONFORTO', col: 'green' },
    { i: 16, a: 'QUAL VOCÊ', b: 'VESTE?' }
  ],
  // faixa livre entre o título (termina em 490 px) e a cabeça do personagem: modais em 510–980
  extras(H) {
    const { C, M, el } = H, NF = 17;
    const fim = k => k + 1 < NF ? C(k + 1) : window.__VO_END;
    let n = 0; const nid = p => 'e44' + p + (n++);
    const chip = (k, html, at, top, w = 640) => H.chip(k, html, at, `left:${540 - w / 2}px;top:${top}px;width:${w}px;text-align:center;white-space:nowrap`);
    const seq = (k, top, list, w) => { const a = C(k), b = fim(k), q = list.length; let prev = null;
      list.forEach((html, i) => { const at = Math.round(a + (b - a) * (i + 1) / (q + 1)); if (prev) M.hide('#' + prev, at); prev = chip(k, html, at, top, w); }); };
    const pan = (k, t, rows, at, top = 520, gap = 45) => H.panel(k, t, rows, at, { style: `left:190px;top:${top}px;width:700px`, gap });
    if (!document.getElementById('st44')) { const st = document.createElement('style'); st.id = 'st44'; st.textContent = `
      .row{align-items:center;padding:10px 22px;gap:18px}.row span:first-child{display:flex;align-items:center}
      .ic44{display:inline-block;vertical-align:middle;image-rendering:pixelated;flex:none;margin-right:16px}
      .chip .ic44{margin:-12px 12px -12px 0}
      .pr44{position:absolute;left:170px;top:505px;width:740px;height:470px;background:#080808;border:1px solid #5a5a5a;font-family:'Noto Sans','DejaVu Sans',Arial,sans-serif;color:#fff;box-shadow:0 10px 40px rgba(0,0,0,.6)}
      .pr44 .tabs{display:flex;height:34px;border-bottom:1px solid #444}
      .pr44 .tabs span{padding:0 12px;font-size:17px;line-height:34px;color:#ddd;border-right:1px solid #333}
      .pr44 .tabs .on{background:#3a3a3a;color:#fff}
      .pr44 .sil{position:absolute;left:18px;top:46px;width:190px;height:421px}
      .pr44 .sil i{position:absolute;inset:0;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
      .pr44 .hd,.pr44 .ln{position:absolute;left:240px;right:24px;display:flex;font-size:21px}
      .pr44 .hd{top:52px;font-weight:600}.pr44 .ln span:first-child,.pr44 .hd span:first-child{flex:1}
      .pr44 .ln span+span,.pr44 .hd span+span{width:120px;text-align:right}`; document.head.appendChild(st); }
    const ic = (nm, sz = 64) => { const f = nm.includes('.') ? ((window.PZ_ITENS || {})[nm] || [nm])[0] : nm; return `<img class="ic44" src="./assets/items/${f}.png" style="width:${sz}px;height:${sz}px">`; };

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
      MIL = 'Base.Jacket_ArmyCamoGreen', JOV = 'Base.Jacket_SheepSkin', COV = 'Base.Trousers_SheepSkin', ACO = 'Base.Jacket_Padded';

    // 0: gancho — Colete de Receptor (80 de mordida) e o braço de fora
    chip(0, ic(REC, 52) + 'Colete de Receptor · mordida <b style="color:var(--green)">80</b>', C(0) + 12, 520, 700);
    protecao(0, C(0) + 60, [[C(0) + 66, set(COL, 80)], [C(0) + 96, { braco_d: 0 }]], [[C(0) + 72, 'torso_sup', 80, 100], [C(0) + 100, 'braco_d', 0, 0]], null);
    // 1: defesa = chance de não ferir; camadas somam até 100
    seq(1, 540, ['Defesa = chance de a mordida <b>não passar</b>', 'Camada + camada → até <b style="color:var(--green)">100</b>'], 760);
    // 2: cada peça só onde cobre
    protecao(2, C(2) + 10, [[C(2) + 70, set(JAQ, 100)], [C(2) + 150, set(CAL, 100)]], [], null);
    seq(2, 990, ['Jaqueta: tronco, braços, pescoço', 'Calça: virilha e pernas', 'Colete: só o tronco'], 640);
    // 3: Jaqueta de Bombeiro 50/70 (tronco, braços, pescoço)
    protecao(3, C(3) + 40, [[C(3) + 50, set(JAQ, 50)]], [[C(3) + 58, 'torso_sup', 50, 70], [C(3) + 64, 'braco_d', 50, 70], [C(3) + 70, 'pescoco', 50, 70]]);
    // 4: + Colete de Receptor: tronco 100
    protecao(4, C(4) + 30, [[C(4) + 10, set(JAQ, 50)], [C(4) + 50, set(COL, 100)]], [[C(4) + 56, 'torso_sup', 100, 100], [C(4) + 62, 'torso_inf', 100, 100], [C(4) + 68, 'braco_d', 50, 70]]);
    // 5: Luvas de Hóquei no Gelo 80/100
    protecao(5, C(5) + 30, [[C(5) + 10, Object.assign(set(JAQ, 50), set(COL, 100))], [C(5) + 46, { mao_d: 80, mao_e: 80 }]], [[C(5) + 52, 'mao_d', 80, 100], [C(5) + 58, 'mao_e', 80, 100]]);
    // 6: golpe 10% mais lento por peça, 30% juntas
    pan(6, 'VELOCIDADE DO GOLPE', [[ic(BOMB) + 'Jaqueta de Bombeiro', '−10%', 'color:var(--red2)'], [ic(REC) + 'Colete de Receptor', '−10%', 'color:var(--red2)'], [ic(HOQ) + 'Luvas de Hóquei no Gelo', '−10%', 'color:var(--red2)'], ['<b>Juntas</b>', '−30%', 'color:var(--red2)']], C(6) + 15, 520, 30);
    // 7: desconforto
    H.moodle(7, 'pz:Mood_Discomfort', 'DESCONFORTO', C(7) + 30, false, null, 560, 2);
    // 8: calor
    H.moodle(8, 'pz:Status_TemperatureHot', 'CALOR', C(8) + 30, false, null, 560, 2);
    // 9: não remenda; segurou e ainda pode furar
    pan(9, 'REMENDAR', [[ic(BOMB) + 'Jaqueta de Bombeiro', '✗', 'color:var(--red2)'], [ic(REC) + 'Colete de Receptor', '✗', 'color:var(--red2)'], [ic(HOQ) + 'Luvas de Hóquei no Gelo', '✗', 'color:var(--red2)']], C(9) + 12, 520, 25);
    chip(9, 'Segurou a mordida? <b style="color:var(--red2)">Pode furar</b>', C(9) + 90, 820, 700);
    // 10: couro 20/40, golpe −3%, remenda com Tiras de Couro
    H.items(10, [[JCO, null, C(10) + 10], [CCO, null, C(10) + 22]], { top: 520, size: 170, gap: 90 });
    seq(10, 780, ['Mordida <b>20</b> · arranhão <b>40</b>', ic('Base.BaseballBat', 52) + 'Golpe só <b>−3%</b> · sem desconforto', ic('Base.LeatherStrips', 52) + 'Remenda com Tiras de Couro <b style="color:var(--green)">✓</b>'], 760);
    // 11: militar 30/50, −3%, remenda com pano
    H.item(11, MIL, null, C(11) + 10, { left: 445, top: 520, size: 190 });
    seq(11, 800, ['Mordida <b>30</b> · arranhão <b>50</b>', ic('Base.BaseballBat', 52) + 'Golpe <b>−3%</b> · sem desconforto', ic('Base.RippedSheets', 52) + 'Remenda com Pano <b style="color:var(--green)">✓</b>'], 760);
    // 12: frio — Pele de Ovelha 20/40, calça isola ao máximo; Acolchoada só 10 de mordida
    H.items(12, [[JOV, null, C(12) + 10], [COV, null, C(12) + 22], [ACO, null, C(12) + 120]], { top: 520, size: 160, gap: 60 });
    seq(12, 790, ['Pele de Ovelha: <b>20</b> · <b>40</b>', 'Calça: isolamento <b style="color:var(--green)">máximo</b>', ic(ACO, 52) + 'Acolchoada: mordida <b style="color:var(--red2)">10</b>'], 760);
    // 13: peso vestida = 30%
    H.item(13, BOMB, null, C(13) + 10, { left: 445, top: 520, size: 190 });
    seq(13, 800, ['No inventário: peso <b>4</b>', 'Vestida: <b style="color:var(--green)">1,2</b>'], 640);
    // 14: Carga deixa lento (barra sem escala)
    H.moodle(14, 'pz:Status_HeavyLoad', 'CARGA', C(14) + 40, false, null, 540, 2);
    pan(14, 'VELOCIDADE', [['Sem Carga', '▮▮▮▮▮▮'], ['Com Carga', '▮▮▮▮', 'color:var(--red2)']], C(14) + 90, 800, 20);
    // 15: Dessensibilização
    H.item(15, 'trait_desensitized', 'DESSENSIBILIZAÇÃO', C(15) + 10, { left: 425, top: 520, size: 230 });
    chip(15, 'Desconforto da roupa: <b style="color:var(--green)">0</b>', C(15) + 60, 830, 680);
    // 16: fecho
    H.items(16, [[BOMB, 'TANQUE', C(16) + 10], [JCO, 'COURO', C(16) + 22], [MIL, 'MILITAR', C(16) + 34]], { top: 540, size: 160, gap: 50 });
    chip(16, 'Comenta', C(16) + 60, 790, 360);
  }
};
