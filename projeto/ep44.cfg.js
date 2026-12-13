// EP 44 — Roupa (B42.22) — RASCUNHO v3 (12/12/2026: conjuntos Bombeiro e Militar, cada um com vantagens ✓ e desvantagens ✗; comparação no fecho). Lugar: casaDentro(), quarto (nicho "Interior da casa").
// Montado só das fontes atuais (roteiros/ep44-roupa.md, info-validada/roupa.md, costura.md, armadura.md, frio-e-calor.md). Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ROUPA</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 1.3, cauda: 45,
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 4.91, 11.05, 22.02, 29.87, 39.05, 45.94, 49.74, 55.7, 59.68, 65.06, 73.38, 82.43, 92.37, 100.65, 106.18, 114.17, 119.35], END: 122.62,
  scenes: Array.from({ length: 18 }, (_, k) => ({ at: k, lab: k > 0 && k < 17 ? LAB : undefined })),
  titles: [
    { i: 0, a: '80% NA MORDIDA', b: 'E O BRAÇO?' },
    { i: 1, a: 'DEFESA =', b: 'NÃO FERIR', col: 'bone' },
    { i: 2, a: 'SÓ ONDE', b: 'COBRE', col: 'bone' },
    { i: 3, a: 'CONJUNTO', b: 'BOMBEIRO', col: 'green' },
    { i: 4, a: 'BOMBEIRO', b: 'O PREÇO' },
    { i: 5, a: 'TRONCO', b: 'NO MÁXIMO', col: 'green' },
    { i: 6, a: 'GOLPE', b: '−30%' },
    { i: 7, a: 'SOMA', b: 'DESCONFORTO', size: 116 },
    { i: 8, a: 'ESQUENTA', b: 'NO CALOR' },
    { i: 9, a: 'NÃO DÁ', b: 'PARA REMENDAR', size: 104 },
    { i: 10, a: 'CONJUNTO', b: 'MILITAR', col: 'green' },
    { i: 11, a: 'MILITAR', b: 'PRÓS E CONTRAS', size: 104, col: 'bone' },
    { i: 12, a: 'COURO', b: 'O OUTRO LADO', col: 'green' },
    { i: 13, a: 'NO FRIO', b: 'PELE DE OVELHA', size: 104, col: 'bone' },
    { i: 14, a: 'VESTIDA', b: 'PESA 30%', col: 'green' },
    { i: 15, a: 'O PESO', b: 'DEIXA LENTO' },
    { i: 16, a: 'SEM', b: 'DESCONFORTO', size: 116, col: 'green' },
    { i: 17, a: 'QUAL VOCÊ', b: 'VESTE?' }
  ],
  // v7 (Bruno 12/12: "modal pequena, ícones pequenos, texto pequeno, falta de padronização"): UM modelo só para todas as modais.
  // Cartão = caixa do canal, sempre na mesma faixa (x 60–1020, y 510–990, entre o título e a cabeça), título em barra, linhas com
  // ícone do jogo de 88 px + texto 36 px + valor à direita (verde = vantagem, vermelho = desvantagem). Aba Proteção = mesma largura e altura.
  extras(H) {
    const { C, M, el } = H, NF = 18;
    const fim = k => k + 1 < NF ? C(k + 1) : window.__VO_END;
    let n = 0; const nid = p => 'e44' + p + (n++);
    const X = 60, W = 960, TOP = 510;
    if (!document.getElementById('st44')) { const st = document.createElement('style'); st.id = 'st44'; st.textContent = `
      .c44{background:rgba(14,12,12,.94);border:3px solid rgba(239,229,207,.4);border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.55);overflow:hidden}
      .c44 .ptitle{font:800 30px/1 var(--mono);letter-spacing:3px;padding:18px 26px;background:rgba(239,229,207,.08)}
      .c44 .row{align-items:center;gap:20px;padding:8px 26px;min-height:100px;box-sizing:border-box;font:700 36px/1.15 var(--mono);color:var(--bone)}
      .c44.cp44 .row{min-height:80px}
      .c44 .row+.row{border-top:2px solid rgba(239,229,207,.1)}
      .c44 .row span:first-child{display:flex;align-items:center;flex:1}
      .c44 .row span:last-child{font:800 40px/1 var(--mono);white-space:nowrap;color:inherit}
      .ic44{display:inline-block;vertical-align:middle;image-rendering:pixelated;flex:none;margin-right:20px}
      .mk44{font-size:40px;margin-right:20px;flex:none}
      .pr44{position:absolute;left:${X}px;top:${TOP}px;width:${W}px;height:480px;background:#080808;border:3px solid rgba(239,229,207,.4);border-radius:14px;overflow:hidden;font-family:'Noto Sans','DejaVu Sans',Arial,sans-serif;color:#fff;box-shadow:0 14px 40px rgba(0,0,0,.55)}
      .pr44 .tabs{display:flex;height:48px;border-bottom:1px solid #444}
      .pr44 .tabs span{padding:0 16px;font-size:22px;line-height:48px;color:#ddd;border-right:1px solid #333}
      .pr44 .tabs .on{background:#3a3a3a;color:#fff}
      .pr44 .sil{position:absolute;left:24px;top:60px;width:186px;height:412px}
      .pr44 .sil i{position:absolute;inset:0;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}
      .pr44 .hd,.pr44 .ln,.pr44 .lg{position:absolute;left:250px;right:30px;display:flex;align-items:center;font-size:30px}
      .pr44 .hd{top:70px;font-weight:700;color:#bbb}.pr44 .ln span:first-child,.pr44 .hd span:first-child{flex:1}
      .pr44 .ln span+span,.pr44 .hd span+span{width:150px;text-align:right;font-weight:700}
      .pr44 .lg{font-weight:600}
      .cmp44{position:absolute;left:${X}px;top:${TOP}px;width:${W}px}
      .cmp44 .r{display:grid;grid-template-columns:300px 1fr 1fr 1fr 1fr;align-items:center;height:88px;text-align:center;padding:0 22px;font:800 38px/1 var(--mono);color:var(--bone)}
      .cmp44 .r+.r{border-top:2px solid rgba(239,229,207,.1)}
      .cmp44 .r.h{height:56px;font-size:28px;color:#c9bfa8}.cmp44 .r span:first-child{text-align:left;display:flex;align-items:center}
      .cmp44 .g{color:var(--green)}.cmp44 .v{color:var(--red2)}`; document.head.appendChild(st); }
    const ic = (nm, sz = 88) => { const f = nm.includes('.') ? ((window.PZ_ITENS || {})[nm] || [nm])[0] : nm; return `<img class="ic44" src="./assets/items/${f}.png" style="width:${sz}px;height:${sz}px">`; };
    const md = (nm, sz = 88) => `<img class="ic44" src="./assets/moodles/${nm}.png" style="width:${sz}px;height:${sz}px">`;
    const OK = t => `<b class="mk44" style="color:var(--green)">✓</b>${t}`, NO = t => `<b class="mk44" style="color:var(--red2)">✗</b>${t}`;
    const VD = 'color:var(--green)', VM = 'color:var(--red2)';
    // cartão: linhas entram espalhadas pela fala (fração 'de' até 'ate' da cena); 'a0'/'a1' = quadros absolutos (opcional); off = some
    const card = (k, titulo, rows, o = {}) => { const a = o.a0 ?? Math.round(C(k) + (fim(k) - C(k)) * (o.de ?? .06)), b = o.a1 ?? Math.round(C(k) + (fim(k) - C(k)) * (o.ate ?? .78));
      const id = H.panel(k, titulo, rows, a, { style: `left:${X}px;top:${TOP}px;width:${W}px`, gap: Math.max(8, Math.round((b - a) / Math.max(1, rows.length))) });
      document.getElementById(id).classList.add('c44'); if (o.compacto) document.getElementById(id).classList.add('cp44'); if (o.off != null) M.hide('#' + id, o.off); return id; };

    // ---------- RÉPLICA da aba Proteção (print referencias/telas-do-jogo/aba-protecao-en.png; textos IG_UI.json PTBR 42.22) ----------
    // silhueta = as áreas do próprio print (assets/ui/protecao/*.png, uma por parte); cor pela defesa como no jogo (verde alto, laranja médio, vermelho baixo)
    const PARTES = ['cabeca', 'pescoco', 'torso_sup', 'torso_inf', 'braco_d', 'braco_e', 'antebraco_d', 'antebraco_e', 'mao_d', 'mao_e', 'virilha', 'coxa_d', 'coxa_e', 'canela_d', 'canela_e', 'pe_d', 'pe_e'];
    const NOME = { pescoco: 'Pescoço', torso_sup: 'Tórax', torso_inf: 'Abdômen', braco_d: 'Braço Direito', braco_e: 'Braço Esquerdo', antebraco_d: 'Antebraço Direito', antebraco_e: 'Antebraço Esquerdo',
      mao_d: 'Mão Direita', mao_e: 'Mão Esquerda', virilha: 'Virilha', coxa_d: 'Coxa Direita', coxa_e: 'Coxa Esquerda', canela_d: 'Canela Direita', canela_e: 'Canela Esquerda', cabeca: 'Cabeça' };
    const cor = v => v >= 60 ? '#22e022' : v >= 30 ? '#e0a020' : v > 0 ? '#e0405a' : '#3a3a3a';
    const mask = p => `-webkit-mask-image:url(./assets/ui/protecao/${p}.png);mask-image:url(./assets/ui/protecao/${p}.png)`;
    // estados: [[at, {parte: mordida}], ...]; linhas: [[at, parte, mordida, arranhão], ...]; legenda (sem tabela): [[at, html], ...] = peça e onde cobre
    const protecao = (k, at, estados, linhas = [], off = null, legenda = []) => {
      const p = el('div', 'pr44', `<div class="tabs"><span>Informações</span><span>Habilidades</span><span>Saúde</span><span class="on">Proteção</span><span>Temperatura</span></div>
        <div class="sil">${PARTES.map(q => `<i style="${mask(q)};background:${cor(0)}"></i>`).join('')}<i style="${mask('contorno')};background:#fff"></i></div>
        ${linhas.length ? '<div class="hd"><span>Parte</span><span>Mordida</span><span>Arranhão</span></div>' : ''}`, H.sc(k)); p.id = nid('pr');
      M.enter('#' + p.id, { at, frames: 12, ease: 'snapSettle', from: { y: 80, opacity: 0 } }); if (off != null) M.hide('#' + p.id, off);
      const sil = p.querySelector('.sil'), cont = sil.lastElementChild;
      estados.forEach(([a, mp]) => Object.entries(mp).forEach(([q, v]) => { const e = document.createElement('i'); e.id = nid('pt'); e.style.cssText = `${mask(q)};background:${cor(v)}`; sil.insertBefore(e, cont); M.hide('#' + e.id, 0); M.show('#' + e.id, a); }));
      linhas.forEach(([a, q, b, s], i) => { const e = el('div', 'ln', `<span>${NOME[q]}</span><span style="color:${b ? cor(b) : 'var(--red2)'}">${b}%</span><span style="color:${s ? cor(s) : 'var(--red2)'}">${s}%</span>`, p, `top:${122 + i * 56}px`); e.id = nid('ln'); M.hide('#' + e.id, 0); M.show('#' + e.id, a); });
      legenda.forEach(([a, html], i) => { const e = el('div', 'lg', html, p, `top:${80 + i * 128}px;height:110px`); e.id = nid('lg'); M.enter('#' + e.id, { at: a, frames: 7, from: { x: -40, opacity: 0 }, ease: 'softLand' }); });
      return p.id; };
    const set = (lista, v) => Object.fromEntries(lista.map(q => [q, v]));
    const JAQ = ['torso_sup', 'torso_inf', 'braco_d', 'braco_e', 'antebraco_d', 'antebraco_e', 'pescoco'], CAL = ['virilha', 'coxa_d', 'coxa_e', 'canela_d', 'canela_e'], COL = ['torso_sup', 'torso_inf'];
    const BOMB = 'Base.Jacket_Fireman', REC = 'Base.Vest_CatcherVest_Blue', HOQ = 'Base.Gloves_IceHockeyGloves', JCO = 'Base.Jacket_LeatherBrown', CCO = 'Base.Trousers_LeatherBlack',
      MIL = 'Base.Jacket_ArmyCamoGreen', JOV = 'Base.Jacket_SheepSkin', COV = 'Base.Trousers_SheepSkin', ACO = 'Base.Jacket_Padded',
      CAPB = 'Base.Hat_Fireman', CALB = 'Base.Trousers_Fireman', CAPM = 'Base.Hat_Army', BAL = 'Base.Vest_BulletArmy', BOT = 'Base.Shoes_ArmyBoots', CALM = 'Item_TrousersCamoGreen';
    const fr = (k, f) => Math.round(C(k) + (fim(k) - C(k)) * f);

    // 0: gancho — Colete de Receptor (80) → aba Proteção (tronco 80, braço 0) → resumo
    card(0, 'COLETE DE RECEPTOR', [[ic(REC) + 'Mordida', '80', VD]], { a0: C(0) + 8, a1: C(0) + 12, off: C(0) + 40 });
    protecao(0, C(0) + 40, [[C(0) + 46, set(COL, 80)], [C(0) + 78, { braco_d: 0, braco_e: 0, antebraco_d: 0, antebraco_e: 0 }]], [[C(0) + 52, 'torso_sup', 80, 100], [C(0) + 82, 'braco_d', 0, 0]], C(0) + 118);
    card(0, 'ONDE ELE PROTEGE', [[OK(ic(REC) + 'Tronco'), '80', VD], [NO('Braço'), '0', VM]], { a0: C(0) + 118, a1: C(0) + 140 });
    // 1: defesa = chance; camadas somam até 100
    card(1, 'DEFESA DA ROUPA', [[OK('Chance de a mordida não passar'), ''], [ic(BOMB) + ic(REC) + 'Camadas somam', '50+80', VD], ['Máximo', '100', VD]], { de: .15, ate: .85 });
    // 2: cada peça só onde cobre (aba Proteção acende por parte; à direita, a peça e onde cobre)
    protecao(2, C(2) + 10, [[C(2) + 60, set(JAQ, 100)], [C(2) + 130, set(CAL, 100)], [C(2) + 220, { cabeca: 100 }]], [], null,
      [[C(2) + 60, ic(BOMB) + 'Tronco, braços e pescoço'], [C(2) + 130, ic(CALB) + 'Virilha e pernas'], [C(2) + 220, ic(CAPB) + 'Cabeça: só o capacete']]);
    // 3: CONJUNTO BOMBEIRO — a cobertura (vantagem)
    card(3, 'BOMBEIRO · MORDIDA / ARRANHÃO', [[ic(CAPB) + 'Capacete', '70 · 80', VD], [ic(BOMB) + 'Jaqueta', '50 · 70', VD], [ic(CALB) + 'Calça', '20 · 30', 'color:#e0a020'], [OK('Cobre o corpo todo'), '']], { de: .06, ate: .85 });
    // 4: BOMBEIRO — o preço
    card(4, 'BOMBEIRO · O PREÇO', [[NO(ic(CAPB) + 'Visão'), '−25%', VM], [NO(ic(BOMB) + 'Golpe'), '−10%', VM], [NO(md('Mood_Discomfort') + 'Desconforto'), 'Leve', VM]], { de: .1, ate: .85 });
    // 5: TANQUE — + Colete de Receptor (tronco 100) + Luvas de Hóquei (mãos 80/100)
    protecao(5, C(5) + 8, [[C(5) + 12, Object.assign(set(JAQ, 50), set(CAL, 20), { cabeca: 70 })], [C(5) + 60, set(COL, 100)], [fr(5, .6), { mao_d: 80, mao_e: 80 }]],
      [[C(5) + 66, 'torso_sup', 100, 100], [C(5) + 72, 'torso_inf', 100, 100], [fr(5, .62), 'mao_d', 80, 100]]);
    // 6: golpe −10% por peça, −30% juntas
    card(6, 'VELOCIDADE DO GOLPE', [[ic(BOMB) + 'Jaqueta', '−10%', VM], [ic(REC) + 'Colete', '−10%', VM], [ic(HOQ) + 'Luvas', '−10%', VM], [NO('Juntas'), '−30%', VM]], { de: .06, ate: .75 });
    // 7: desconforto (moodle do jogo) + as peças que somam
    card(7, 'DESCONFORTO · SOMA', [[ic(CAPB, 72) + ic(BOMB, 72) + ic(CALB, 72) + ic(REC, 72) + ic(HOQ, 72), 'somam', VM], [NO(md('Mood_Discomfort') + 'Desconfortável e infeliz'), '', VM]], { de: .1, ate: .6 });
    // 8: calor
    card(8, 'CALOR', [[NO(md('Status_TemperatureHot') + 'Calor Desconfortável'), '', VM], [OK('Tire camadas'), '', VD]], { de: .1, ate: .65 });
    // 9: TANQUE — o resumo
    card(9, 'TANQUE · RESUMO', [[OK('Tronco'), '100', VD], [NO('Golpe'), '−30%', VM], [NO('Desconforto e calor'), ''], [NO('Remendar'), 'não dá', VM], [NO('Segurou? Pode furar'), '', VM]], { de: .04, ate: .8, compacto: true });
    // 10: CONJUNTO MILITAR — a cobertura
    card(10, 'MILITAR · MORDIDA / ARRANHÃO', [[ic(CAPM) + 'Capacete', '70 · 80', VD], [ic(CALM) + 'Calça', '10 · 20', 'color:#e0a020'], [ic(BOT) + 'Botas (pés)', '100 · 100', VD], [ic(BAL) + 'Colete · bala', '100', VD]], { de: .08, ate: .8 });
    // 11: MILITAR — prós e contras
    card(11, 'MILITAR · PRÓS E CONTRAS', [[OK(ic(MIL) + 'Golpe'), '−3%', VD], [NO(ic(CAPM) + 'Visão'), '−25%', VM], [NO(ic(CAPM) + ic(BAL) + 'Desconforto'), 'nível 2', VM]], { de: .05, ate: .75 });
    // 12: COURO — o outro lado
    card(12, 'COURO · PRÓS E CONTRAS', [[NO(ic(JCO) + ic(CCO) + 'Mordida'), '20 · 40', VM], [OK('Golpe'), '−3%', VD], [OK('Desconforto'), 'nenhum', VD], [OK(ic('Base.LeatherStrips') + 'Remenda'), '']], { de: .1, ate: .85 });
    // 13: FRIO — Pele de Ovelha × Acolchoada
    card(13, 'NO FRIO', [[OK(ic(JOV) + ic(COV) + 'Pele de Ovelha'), '20 · 40', VD], [OK(ic(COV) + 'Isolamento'), 'máximo', VD], [NO(ic(ACO) + 'Acolchoada'), '10', VM]], { de: .08, ate: .78 });
    // 14: peso vestida = 30%
    card(14, 'PESO DA JAQUETA', [[ic(BOMB) + 'Na mochila', '4'], [ic(BOMB) + 'Vestida (30%)', '1,2', VD]], { de: .1, ate: .6 });
    // 15: Carga deixa lento (barra sem escala)
    card(15, 'CARGA', [[md('Status_HeavyLoad') + 'Carga Pesada', '', VM], ['Passo sem Carga', '▮▮▮▮▮▮', VD], ['Passo com Carga', '▮▮▮▮', VM]], { de: .08, ate: .6 });
    // 16: Dessensibilização
    card(16, 'DESSENSIBILIZAÇÃO', [[ic('trait_desensitized') + 'Desconforto da roupa', '0', VD]], { de: .06, ate: .3 });
    // 17: fecho — comparação dos três conjuntos (números de info-validada/roupa.md), no mesmo cartão
    { const t = el('div', 'cmp44 c44', `<div class="ptitle">OS TRÊS CONJUNTOS</div><div class="r h"><span></span><span>CABEÇA</span><span>TRONCO</span><span>GOLPE</span><span>CONFORTO</span></div>
      <div class="r" id="cmpA"><span>${ic(CAPB, 72)}Bombeiro</span><span class="g">70</span><span>50</span><span class="v">−10%</span><span class="v">✗</span></div>
      <div class="r" id="cmpB"><span>${ic(CAPM, 72)}Militar</span><span class="g">70</span><span class="g">60</span><span class="g">−3%</span><span class="v">✗</span></div>
      <div class="r" id="cmpC"><span>${ic(JCO, 72)}Couro</span><span class="v">0</span><span class="v">20</span><span class="g">−3%</span><span class="g">✓</span></div>
      <div class="r" id="cmpD" style="display:block;line-height:88px;font-size:34px;color:var(--green)">Comenta qual você veste</div>`, H.sc(17)); t.id = nid('cmp');
      M.enter('#' + t.id, { at: C(17) + 4, frames: 10, ease: 'snapSettle', from: { y: 60, opacity: 0 } });
      ['cmpA', 'cmpB', 'cmpC', 'cmpD'].forEach((r, i) => M.enter('#' + r, { at: C(17) + 12 + i * (i < 3 ? 8 : 18), frames: 7, from: { x: -60 }, ease: 'softLand' })); }
  }
};
