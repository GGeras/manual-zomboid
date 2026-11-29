// EP 29 — Animais Produção (B42.22) — RASCUNHO v1 (29/11): tempos alinhados à voz ElevenLabs (n29.mp3); overlays por frase (roteiros/ep29-animais-producao.md).
// Nada de número que não esteja na fala ou em info-validada/animais.md; chips ≤ 24 letras; um elemento por vez. Sem modelo 3D de bezerro/pintinho: ícones do jogo.
const LAB = 'PROJECT ZOMBOID · <b>ANIMAIS PRODUÇÃO</b>';
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ['Item_Egg', 'Item_Bucket_Milk', 'Item_Bucket_Empty', 'Item_Bucket_Water', 'Item_SheepShears', 'Item_WoolRaw', 'Item_AnimalFeed', 'Item_FeedingTrough', 'Item_CleaningLiquid', 'Item_Dung_Chicken',
    'Item_Chicken_HenBrown', 'Item_Chicken_HenBrown_Dead', 'Item_Chicken_RoosterBrown', 'Item_Chicken_Chick', 'Item_CowBrown_Calf', 'Item_Head_CowFemale_Brown', 'Item_Head_Sheep_White', 'Item_Head_Chicken_Hen'],
  OFF: 1.3,
  T: [0.0, 4.38, 8.46, 13.88, 18.2, 24.62, 30.99, 36.99, 42.0, 46.73, 52.65, 58.28], END: 64.41,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9, lab: LAB }, { at: 10, lab: LAB }, { at: 11, lab: LAB }],
  titles: [
    { i: 0, a: "Galinheiro", b: "sujo", aSize: 96, size: 110 },
    { i: 1, a: "Limpe", b: "", aSize: 96, size: 110 },
    { i: 2, a: "Área de", b: "animais", aSize: 96, size: 110 },
    { i: 3, a: "Dois", b: "cochos", aSize: 96, size: 110 },
    { i: 4, a: "Água no", b: "cocho", aSize: 96, size: 110 },
    { i: 5, a: "Um ovo", b: "por dia", aSize: 96, size: 110 },
    { i: 6, a: "Ovo", b: "fecundado", aSize: 96, size: 110 },
    { i: 7, a: "Leite", b: "", aSize: 96, size: 110 },
    { i: 8, a: "Sem ordenha:", b: "seca", aSize: 96, size: 110 },
    { i: 9, a: "Lã e", b: "cria", aSize: 96, size: 110 },
    { i: 10, a: "Estresse", b: "", aSize: 96, size: 110 },
    { i: 11, a: "Qual você", b: "criaria?", aSize: 96, size: 110 }
  ],
  extras(H) {
    const { F, C, M, el } = H, G = '#8fe04a', RD = '#ff3d55', B = '#efe5cf', Y = '#ffb020', GR = 'rgba(255,255,255,.5)';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? F[i + 1] : window.__VO_END) - F[i]));
    let n = 0; const nid = p => 'k' + p + (n++);
    const tag = (k, txt, col, at, end, top = 1150) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;top:${top}px;color:${col};font:800 50px/1 var(--mono);padding:18px 34px;border-color:${col}`); if (end != null) M.hide('#' + id, end); return id; };
    const row = (k, list, o = {}) => H.items(k, list, Object.assign({ top: 860, size: 190, gap: 22 }, o));
    const pop = (id, at, from = { y: 50, opacity: 0 }) => M.enter('#' + id, { at, frames: 8, ease: 'snapSettle', from });
    const span = (id, at, end) => { M.hide('#' + id, 0); M.show('#' + id, at); if (end != null) M.hide('#' + id, end); };
    el('style', null, `
      .ui{position:absolute;background:rgba(16,14,13,.94);border:3px solid rgba(239,229,207,.45);border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.7);overflow:hidden;color:var(--bone)}
      .ui .hd{height:66px;font:800 28px/66px var(--mono);letter-spacing:4px;padding-left:24px;background:rgba(239,229,207,.08);border-bottom:2px solid rgba(239,229,207,.25)}
      .ui img,.aw img{image-rendering:pixelated}
      .card{position:absolute;width:300px;height:330px;text-align:center;font:800 34px/1 var(--mono)}
      .card img{width:150px;height:150px;margin:40px auto 24px;display:block}
      .mb{position:absolute;left:90px;width:900px;height:96px}
      .mb b{position:absolute;left:0;top:0;font:800 30px/1 var(--mono);letter-spacing:3px}
      .mb div{position:absolute;left:0;right:0;top:42px;height:44px;border-radius:8px;background:rgba(13,11,11,.8);border:2px solid rgba(239,229,207,.35);overflow:hidden}
      .mb i{position:absolute;left:0;top:0;bottom:0;width:100%;transform-origin:left center}
      .aw{position:absolute;left:20px;width:1040px;background:rgba(18,17,15,.95);border:2px solid #5d5d5d;box-shadow:0 20px 60px rgba(0,0,0,.7);color:#fff;font-family:Inter,Arial,sans-serif;overflow:hidden}
      .aw .tb{height:46px;background:#232220;border-bottom:2px solid #4a4a4a;position:relative}
      .aw .tb s{position:absolute;top:8px;width:28px;height:28px;border:2px solid #ddd;border-radius:50%;font:700 18px/26px Inter;text-align:center;text-decoration:none;color:#ddd}
      .aw .av{position:absolute;left:24px;top:76px;width:190px;height:190px;border:2px solid #9a9a9a;background:linear-gradient(#8e8e8e,#2f2f2f);display:flex;align-items:center;justify-content:center}
      .aw .nm{position:absolute;left:250px;top:66px;font:500 40px/1.2 Inter;border-bottom:2px solid #888;padding-bottom:6px}
      .aw .rn{position:absolute;left:740px;top:70px;background:#000;border:1px solid #333;font:600 26px/44px Inter;padding:0 22px}
      .aw .r{position:absolute;left:0;width:420px;text-align:right;font:500 27px/1 Inter;color:#fff}
      .aw .v{position:absolute;left:436px;font:500 27px/1 Inter;color:${GR};white-space:nowrap}
      .hl{position:absolute;left:226px;width:800px;height:44px;border:3px solid ${Y};border-radius:6px;box-shadow:0 0 18px rgba(255,176,32,.5)}
      .gt{font:700 36px/1.35 var(--mono);padding:24px 28px}
      .mapb{position:absolute;border-radius:6px}
      .wave{position:absolute;border:5px solid ${B};border-radius:50%;opacity:0}`, document.head);
    const panel = (k, head, at, style) => { const p = el('div', 'ui', head ? `<div class="hd">${head}</div>` : '', H.sc(k), style); p.id = nid('p'); M.enter('#' + p.id, { at, frames: 12, ease: 'snapSettle', from: { y: 100, scale: .92, opacity: 0 } }); return p; };
    const card = (par, x, icon, name, at, col = B, y = 80) => { const c = el('div', 'card ins', `${icon ? `<img src="./assets/items/${icon}.png">` : ''}<div style="color:${col}">${name}</div>`, par, `left:${x}px;top:${y}px`); c.id = nid('c'); pop(c.id, at); return c.id; };
    const img = (par, icon, style) => { const e = el('img', null, null, par, 'position:absolute;image-rendering:pixelated;' + style); e.src = `./assets/items/${icon}.png`; e.id = nid('im'); return e.id; };
    // barras "espelho" grandes (sem números): COMIDA / ÁGUA / CALMA
    const mirror = (k, name, top, at, keys, col = G) => { const b = el('div', 'mb ins', `<b style="color:${col}">${name}</b><div><i style="background:${col}"></i></div>`, H.sc(k), `top:${top}px`); b.id = nid('mb');
      pop(b.id, at, { x: -80, opacity: 0 }); if (keys) M.kf('#' + b.id + ' i', 'scaleX', keys); return b.id; };
    // RÉPLICA da janela "Informações do Animal" (B42): vals = { saude:[[at,txt],...], apar:[...], atit:[...] }
    const ROWS = [['Tipo', 'Vaca'], ['Raça', 'Angus'], ['Sexo', 'Fêmea'], ['Idade', 'Adulto'], ['Saúde', 'saude'], ['Aparência', 'apar'], ['Atitude', 'atit'], ['Zona de Criação', 'Fazenda']];
    const RY = i => 150 + i * 46;
    const awin = (k, at, top, vals, o = {}) => { const w = el('div', 'aw', `<div class="tb"><s style="left:12px">✕</s><s style="left:52px">i</s></div>
      <div class="av"><img src="./assets/items/${o.av || 'Item_Head_CowFemale_Brown'}.png" style="width:130px;height:130px"></div><div class="nm">${o.nome || 'Vaca'}</div><div class="rn">Renomear</div>`, H.sc(k), `top:${top}px;height:${o.h || 540}px`); w.id = nid('aw');
      M.enter('#' + w.id, { at, frames: 12, ease: 'snapSettle', from: { y: 120, scale: .9, opacity: 0 } });
      ROWS.forEach(([lab, v], i) => { el('div', 'r', lab, w, `top:${RY(i)}px`);
        if (!vals[v]) { el('div', 'v', v, w, `top:${RY(i)}px`); return; }
        vals[v].forEach(([t0, txt, col], j) => { const e = el('div', 'v ins', txt, w, `top:${RY(i)}px` + (col ? `;color:${col}` : '')); e.id = nid('v'); span(e.id, t0, j + 1 < vals[v].length ? vals[v][j + 1][0] : null); }); });
      return w; };
    const hl = (w, row, at, end) => { const h = el('div', 'hl', '', w, `top:${RY(row) - 10}px`); h.id = nid('hl'); span(h.id, at, end); M.kf('#' + h.id, 'opacity', [[at, 0], [at + 4, 1], [at + 14, .55, 'softInOut'], [at + 24, 1, 'softInOut']]); return h.id; };

    // ---- overlays por frase. P(i, k) = quadro a k (0..1) da frase i. Fatos: info-validada/animais.md; pendentes marcados PEND (rascunho/ep29-animais-pendentes.md) ----
    // 0 — gancho (PEND: sujeira mata): esterco no chão, galinha morta
    tag(0, 'GALINHEIRO SUJO', RD, P(0, .08), P(0, .52), 1100);
    H.item(0, 'Item_Dung_Chicken', 'SUJEIRA', P(0, .22), { left: 150, top: 760, size: 190, off: P(0, .56) });
    H.item(0, 'Item_Chicken_HenBrown_Dead', 'MORREU', P(0, .62), { left: 440, top: 760, size: 200 });

    // 1 — limpe (PEND: água + item de limpeza; o jogo não nomeia o item no que foi confirmado)
    row(1, [['Item_Bucket_Water', 'ÁGUA', P(1, .20)], ['Item_CleaningLiquid', 'LIMPEZA', P(1, .38)]], { size: 190, gap: 60, top: 820, off: P(1, .66) });
    tag(1, 'LIMPO ✓', G, P(1, .68), null, 1090);

    // 2 — área de animais (PEND: abrigo): contorno 3D + 3 coisas, uma por vez
    tag(2, 'ÁREA DE ANIMAIS', Y, P(2, .10), P(2, .50), 1100);
    row(2, [['Item_AnimalFeed', 'COMIDA', P(2, .44)], ['Item_Bucket_Water', 'ÁGUA', P(2, .62)]], { size: 180, gap: 70, top: 820 });
    tag(2, 'ABRIGO', G, P(2, .80), null, 1090);

    // 3 — dois cochos (ani-cocho): ração num, água no outro
    const p3 = panel(3, 'COCHOS', P(3, .30), 'left:90px;top:520px;width:900px;height:470px');
    card(p3, 70, 'Item_FeedingTrough', 'COCHO 1', P(3, .34)); card(p3, 530, 'Item_FeedingTrough', 'COCHO 2', P(3, .62));
    tag(3, 'RAÇÃO', Y, P(3, .46), P(3, .62), 1060); tag(3, 'ÁGUA', Y, P(3, .70), P(3, .86), 1060); tag(3, '2 COCHOS', G, P(3, .88), null, 1060);

    // 4 — água (ani-agua-botao-direito) e chuva (PEND: cocho vazio sem telhado junta chuva). O nome PT-BR da opção NÃO está confirmado: chip genérico
    tag(4, 'BOTÃO DIREITO', Y, P(4, .12), P(4, .46), 1000);
    H.item(4, 'Item_Bucket_Water', 'ÁGUA', P(4, .26), { left: 445, top: 780, size: 190, off: P(4, .48) });
    tag(4, 'CHUVA ENCHE O COCHO', G, P(4, .62), null, 1000);

    // 5 — lucro (ani-ovo-dia, ani-galinheiro-20)
    H.item(5, 'Item_Egg', 'OVO', P(5, .26), { left: 445, top: 800, size: 200, off: P(5, .52) });
    tag(5, '1 OVO POR DIA', G, P(5, .34), P(5, .56), 1080);
    H.item(5, 'Item_Chicken_HenBrown', 'ATÉ 20 AVES', P(5, .68), { left: 400, top: 780, size: 220 });

    // 6 — galo e ovo fecundado (ani-ovo): galo → ovo → pintinho
    const p6 = panel(6, 'SÓ OVO FECUNDADO CHOCA', P(6, .30), 'left:40px;top:560px;width:1000px;height:420px');
    card(p6, 30, 'Item_Chicken_RoosterBrown', 'GALO', P(6, .34)); card(p6, 350, 'Item_Egg', 'FECUNDADO', P(6, .52)); card(p6, 670, 'Item_Chicken_Chick', 'PINTINHO', P(6, .74), G);

    // 7 — vaca: só depois que emprenha (ani-produto); balde
    tag(7, 'PRENHA', Y, P(7, .18), P(7, .36), 1060); tag(7, 'ALGUNS DIAS DEPOIS', Y, P(7, .38), P(7, .56), 1060);
    H.item(7, 'Item_Bucket_Milk', 'LEITE ✓', P(7, .66), { left: 445, top: 780, size: 200 });
    tag(7, '"ORDENHAR"', G, P(7, .70), null, 1080);

    // 8 — leite seca (ani-produto: sem ordenhar seca; PEND: "poucos dias" só confirmado para ovelha, e o bezerro mamar para a vaca)
    H.item(8, 'Item_CowBrown_Calf', 'BEZERRO', P(8, .12), { left: 150, top: 780, size: 190, off: P(8, .34) });
    tag(8, 'NINGUÉM ORDENHA', RD, P(8, .36), P(8, .62), 1080);
    tag(8, 'POUCOS DIAS', RD, P(8, .62), null, 1080);
    H.stamp(8, 'SECOU', P(8, .84), 1300);

    // 9 — ovelha: lã (ani-produto) e cria de setembro a fevereiro (ani-ovelha-cria). PEND: "A vaca, o ano inteiro" — sem faixa da vaca até confirmar
    const MOSTRAR_VACA_ANO = false;
    const p9 = panel(9, 'LÃ', P(9, .04), 'left:40px;top:470px;width:1000px;height:330px');
    card(p9, 60, 'Item_SheepShears', 'TOSQUIA', P(9, .08), B, 20); card(p9, 560, 'Item_WoolRaw', 'LÃ ✓', P(9, .24), G, 20);
    M.hide('#' + p9.id, P(9, .40));
    const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'], OVELHA = [8, 9, 10, 11, 0, 1];
    const p9b = panel(9, 'OVELHA CRUZA', P(9, .40), 'left:40px;top:470px;width:1000px;height:' + (MOSTRAR_VACA_ANO ? 470 : 330) + 'px');
    MESES.forEach((m, i) => { const on = OVELHA.includes(i), cell = el('div', 'ins', m, p9b, `position:absolute;left:${34 + i * 78}px;top:130px;width:68px;height:150px;border-radius:8px;border:3px solid ${on ? G : 'rgba(239,229,207,.3)'};background:${on ? 'rgba(143,224,74,.18)' : 'rgba(13,11,11,.6)'};color:${on ? G : GR};font:800 24px/150px var(--mono);text-align:center`);
      cell.id = nid('mo'); pop(cell.id, P(9, .44) + i * 2); });
    tag(9, 'SETEMBRO A FEVEREIRO', G, P(9, .70), null, 1060);

    // 10 — estresse (ani-estresse): zumbi, barulho, correria; podem fugir
    tag(10, 'ZUMBI', RD, P(10, .06), P(10, .30), 900);
    H.moodle(10, 'pz:Mood_Stressed', 'ESTRESSE', P(10, .30), false, P(10, .88));
    mirror(10, 'CALMA', 1020, P(10, .32), [[0, 1], [P(10, .34), 1], [P(10, .46), .55, 'softInOut'], [P(10, .62), .3, 'softInOut'], [P(10, .78), .1, 'softInOut']], Y);
    tag(10, 'BARULHO', RD, P(10, .46), P(10, .62), 880); tag(10, 'CORRERIA', RD, P(10, .62), P(10, .78), 880);
    H.stamp(10, 'PODEM FUGIR', P(10, .84), 860);

    // 11 — CTA: um ícone por palavra
    row(11, [['Item_Head_Chicken_Hen', 'GALINHA', P(11, .56)], ['Item_Head_CowFemale_Brown', 'VACA', P(11, .72)], ['Item_Head_Sheep_White', 'OVELHA', P(11, .88)]], { size: 170, gap: 50, top: 860 });
  }
};
