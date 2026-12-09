// EP 37 — Costura (B42.22) — v5 (05/12): voz real ElevenLabs sincronizada por palavra, ataque na rua com transições misturadas; voz provisória; T/END são do Piper e o previa.bat reaplica os tempos.
// Fatos: info-validada/costura.md. Número só os da tabela. W(i, 'trecho') = quadro em que a voz chega ao trecho.
const LAB = 'PROJECT ZOMBOID · <b>COSTURA</b>';
const TXT = [
  "Furou a jaqueta? Aquela parte fica sem defesa nenhuma.",
  "A defesa da roupa é a chance de o ataque não te ferir. As camadas somam, até cem.",
  "E mesmo quando a roupa segura, ela ainda pode furar.",
  "Para remendar você precisa de agulha, linha e um tecido limpo.",
  "O couro protege mais que o jeans, e o jeans mais que o pano.",
  "O remendo cresce com a sua Costura, até o nível dez.",
  "Remendar o furo deixa só a defesa do remendo. Acolchoar uma parte inteira soma com a da roupa.",
  "Com Costura oito e o tecido igual ao da roupa, o furo se fecha como novo.",
  "Mas só cabe um remendo por parte de cada peça.",
  "Qual peça você remendaria primeiro?"
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Trousers", "Item_JacketGreen", "Item_JacketLeatherBrown", "Item_BootsHiking", "Item_GlovesLeatherBrown", "Item_Needle", "Item_Thread", "Item_ClothStripsBundle", "Item_DenimStrips", "Item_LeatherStrips"],
  OFF: 1.3, cauda: 45,
  // VOZ REAL: segundo (no áudio) em que cada trecho é dito, medido pelas pausas do n37_elevenlabs.mp3. Voz nova = medir de novo.
  voz: { fim: 45.69, marcas: [{ 'Aquela': 1.37 }, { 'chance': 6.45, 'As camadas': 8.64 }, { 'segura': 12.55, 'ainda': 13.68 },
    { 'agulha': 17.55, 'linha': 17.98, 'tecido': 18.55 }, { 'couro': 20.58, 'o jeans': 21.95, 'e o jeans': 22.35, 'o pano': 23.1 },
    { 'cresce': 25.25, 'até': 26.88, 'dez': 27.6 }, { 'Remendar': 28.99, 'Acolchoar': 32.34 },
    { 'Com Costura': 35.79, 'tecido igual': 37.05, 'o furo': 38.45 }, { 'um remendo': 41.35, 'por parte': 41.98 }, {}] },
  pausa: 1.1,                                    // silêncio depois de cada frase (s): o mesmo PZ_TTS_GAP do previa-ep37.bat; W() conta só a fala
  luz: { padrao: 'interior-tarde' },
  T: [0.0, 5.03, 11.58, 15.81, 20.39, 24.73, 28.99, 35.79, 40.72, 44.07], END: 45.69,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9 }],
  titles: [
    { i: 0, a: "Furou:", b: "defesa 0", aSize: 110, size: 120 },
    { i: 1, a: "Defesa soma", b: "até 100", aSize: 110, size: 120, col: 'green' },
    { i: 2, a: "Segura e", b: "ainda fura", aSize: 110, size: 120, col: 'yellow' },
    { i: 3, a: "Agulha, linha", b: "e tecido", aSize: 110, size: 120, col: 'green' },
    { i: 4, a: "Couro > jeans", b: "> pano", aSize: 110, size: 120, col: 'green' },
    { i: 5, a: "Costura", b: "até 10", aSize: 110, size: 120, col: 'yellow' },
    { i: 6, a: "Remendar ou", b: "acolchoar", aSize: 110, size: 120 },
    { i: 7, a: "Costura 8:", b: "restaura", aSize: 110, size: 120, col: 'green' },
    { i: 8, a: "1 remendo", b: "por parte", aSize: 110, size: 120 },
    { i: 9, a: "Qual peça", b: "primeiro?", aSize: 110, size: 120, col: 'green' }
  ],
  extras(H) {
    const { F, C, M, el } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const LEN = i => (i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i);
    const P = (i, k) => Math.round(C(i) + k * Math.max(LEN(i) - Math.round((window.EP.pausa || 0) * 30), LEN(i) * .6));   // fração da FALA, sem a pausa
    const real = Math.abs(window.EP.END - window.EP.voz.fim) < .1;                 // tempos da voz real aplicados?
    const W = (i, frag) => { const s = real ? window.EP.voz.marcas[i][frag] : undefined;
      return s !== undefined ? Math.round((s + window.EP.OFF) * 30) - 3 : P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length); };
    window.EP.quando = W;                                   // ep37.js usa para aproximar a câmera na palavra
    el('style', null, `
      .jan{position:absolute;background:rgba(14,12,12,.9);border:3px solid rgba(239,229,207,.55);border-radius:12px;box-shadow:0 18px 44px rgba(0,0,0,.6);overflow:hidden}
      .jan>header{display:flex;justify-content:center;align-items:center;height:64px;background:rgba(239,229,207,.12);border-bottom:2px solid rgba(239,229,207,.3);font:800 28px/1 var(--mono);letter-spacing:3px;white-space:nowrap}
      .abs{position:absolute;white-space:nowrap}
      .rot{font:800 28px/1 var(--mono);letter-spacing:2px}
      .num{font:900 96px/1 "Inter";letter-spacing:-3px}
      .trilho{position:absolute;height:44px;border:4px solid var(--bone);padding:4px;background:rgba(0,0,0,.55)}
      .trilho i{display:block;width:100%;height:100%;transform-origin:0 50%}
      .ico{position:absolute;image-rendering:pixelated}
      .casa{position:absolute;width:62px;height:62px;border:4px solid rgba(239,229,207,.5);background:rgba(0,0,0,.55)}
      .casa i{display:block;width:100%;height:100%;background:var(--green)}
      .vaga{position:absolute;border:3px solid rgba(239,229,207,.22);border-radius:10px;background:rgba(239,229,207,.05)}
    `, document.head);
    // GRADE ÚNICA: toda janela ocupa o mesmo retângulo (x 140–940, y 580–980); dentro, o corpo vai de y 64 a 400 e o meio é x = LARG / 2
    const TOPO = 580, ALT = 400, ESQ = 140, LARGO = 800, LARG = 794, TERCO = [132, 397, 662];
    let n = 0; const id = () => 'v' + (n++);
    const add = (pai, cls, html, style) => { const e = el('div', cls, html, pai, style); e.id = id(); return e; };
    const entra = (e, at, from = { y: 22 }, frames = 14, ease = 'softLand') => { e.classList.add('ins'); M.enter('#' + e.id, { at, frames, ease, from }); return e; };
    const bate = (e, at) => entra(e, at, { scale: 1.7 }, 12, 'snapSettle');
    const janela = (k, titulo, at, left = ESQ, w = LARGO) => { const e = add(H.sc(k), 'jan ui', `<header><span>${titulo}</span></header>`, `left:${left}px;top:${TOPO}px;width:${w}px;height:${ALT}px`);
      M.enter('#' + e.id, { at, frames: 14, ease: 'softLand', from: { y: 36, scale: .95 } }); return e; };
    const txt = (j, t, x, y, cor = B, cls = 'rot', w) => add(j, 'abs ' + cls, t, `left:${x}px;top:${y}px;color:${cor}` + (w ? `;width:${w}px;text-align:center` : ''));
    const meio = (j, t, y, cor = B) => txt(j, t, 0, y, cor, 'rot', LARG);
    const ico = (j, nome, x, y, s) => { const e = el('img', 'ico', null, j, `left:${x}px;top:${y}px;width:${s}px;height:${s}px`); e.src = `./assets/items/${nome}.png`; e.id = id(); return e; };
    const barra = (j, x, y, w, cor, keys) => { const t = add(j, 'trilho', '<i></i>', `left:${x}px;top:${y}px;width:${w}px`); const i = t.firstChild; i.id = id(); i.style.background = cor; M.kf('#' + i.id, 'scaleX', keys); return t; };
    const ok = (j, x, y, at, bom = true, s = 56) => bate(add(j, 'abs', `<svg width="${s}" height="${s}" viewBox="0 0 200 200" style="position:static;display:block"><circle cx="100" cy="100" r="92" fill="${bom ? G : '#e0263f'}"/><path d="${bom ? 'M52 104 L88 138 L150 68' : 'M62 62 L138 138 M138 62 L62 138'}" stroke="#0d0b0b" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`, `left:${x}px;top:${y}px`), at);
    const vaga = (j, c, y, h) => add(j, 'vaga', '', `left:${TERCO[c] - 120}px;top:${y}px;width:240px;height:${h}px`);

    // 0 — furo: a defesa daquela parte esvazia até zero
    { const t = Math.max(W(0, 'Aquela'), 80), j = janela(0, 'JAQUETA · PARTE FURADA', t);
      ico(j, 'Item_JacketGreen', 56, 122, 220); txt(j, 'DEFESA DA PARTE', 320, 130);
      barra(j, 320, 176, 410, RD, [[t, 1], [t + 22, 1], [t + 52, 0, 'softInOut']]);
      entra(txt(j, '0', 320, 244, RD, 'num'), t + 52); entra(txt(j, 'NADA NESSA PEÇA', 410, 282, RD), t + 56); }
    // 1 — o que é defesa; depois as camadas somam
    { const t = W(1, 'chance'), c = W(1, 'As camadas'), j = janela(1, 'DEFESA DA ROUPA', C(1) + 8);
      entra(meio(j, 'CHANCE DE O ATAQUE NÃO FERIR', 90, G), t);
      ['ARRANHÃO', 'LACERAÇÃO', 'MORDIDA'].forEach((s, i) => entra(txt(j, s, TERCO[i] - 120, 138, B, 'rot', 240), t + 8 + i * 8));
      ['Item_TShirtCamoGreen', 'Item_JacketGreen', 'Item_JacketLeatherBrown'].forEach((nome, i) => bate(ico(j, nome, TERCO[i] - 55, 174, 110), c + i * 18));
      barra(j, 44, 294, 698, G, [[0, 0], [c, 0], [c + 14, .3, 'softLand'], [c + 18, .3], [c + 32, .6, 'softLand'], [c + 36, .6], [c + 50, 1, 'softLand']]);
      entra(meio(j, 'CAMADAS SOMAM · MÁXIMO 100', 358, Y), c + 42, { x: -20 }); }
    // 2 — segurou, mas ainda pode furar
    { const s = W(2, 'segura'), f = W(2, 'ainda'), j = janela(2, 'ROUPA SEGUROU O ATAQUE', C(2) + 8);
      ico(j, 'Item_JacketGreen', 66, 100, 200);
      ok(j, 330, 120, s + 6); entra(txt(j, 'SEM FERIMENTO', 410, 134, G), s + 10);
      ok(j, 330, 212, f, false); entra(txt(j, 'PODE FURAR', 410, 226, RD), f + 4);
      entra(meio(j, 'CHANCE DE FURAR: MÍNIMO 30%', 334, Y), f + 16); }
    // 3 — material: lista marcada item por item, na palavra
    { const j = janela(3, 'PARA REMENDAR', C(3) + 8);
      [['Item_Needle', 'AGULHA', W(3, 'agulha')], ['Item_Thread', 'LINHA', W(3, 'linha')], ['Item_ClothStripsBundle', 'TECIDO LIMPO', W(3, 'tecido')]].forEach(([i, nome, at], r) => {
        const y = 80 + r * 90; entra(ico(j, i, 60, y, 76), at, { x: -50 }); entra(txt(j, nome, 176, y + 24), at + 4, { x: -30 }); ok(j, 670, y + 10, at + 12); });
      entra(meio(j, 'PANO · TIRAS DE JEANS · TIRAS DE COURO', 360, G), W(3, 'tecido') + 20); }
    // 4 — três tecidos: defesa máxima do remendo (arranhão / mordida), uma coluna por tecido
    { const j = janela(4, 'DEFESA MÁXIMA DO REMENDO', C(4) + 4);
      [['Item_LeatherStrips', 'COURO', 20, 10, W(4, 'couro'), G], ['Item_DenimStrips', 'JEANS', 10, 5, W(4, 'o jeans'), Y], ['Item_ClothStripsBundle', 'PANO', 5, 0, W(4, 'o pano'), RD]].forEach(([i, nome, a, m, dito, cor], c) => { const at = dito - 8;
        const x = TERCO[c] - 120; M.enter('#' + vaga(j, c, 76, 312).id, { at, frames: 14, ease: 'softLand', from: { y: 22 } });
        entra(txt(j, nome, x, 88, cor, 'rot', 240), at); entra(ico(j, i, TERCO[c] - 45, 118, 90), at + 3);
        [['ARRANHÃO', a, 212], ['MORDIDA', m, 294]].forEach(([r, v, y]) => { entra(txt(j, r, x, y, B, 'rot', 240), at + 6); entra(barra(j, x + 18, y + 30, 140, cor, [[at, 0], [at + 5, 0], [at + 22, v / 20, 'softLand']]), at + 6); entra(txt(j, String(v), x + 170, y + 38, cor, 'rot', 56), at + 12, { x: -12 }); }); }); }
    // 5 — régua de Costura 0 → 10
    { const t = W(5, 'cresce'), fim = W(5, 'dez') + 4, j = janela(5, 'HABILIDADE: COSTURA', C(5) + 8), passo = Math.max(4, Math.floor((fim - t) / 10));
      for (let i = 0; i < 10; i++) { const q = add(j, 'casa', '<i></i>', `left:${43 + i * 72}px;top:112px`); const c = q.firstChild; c.id = id(); M.kf('#' + c.id, 'opacity', [[0, 0], [t + i * passo, 0], [t + i * passo + 5, 1]]); }
      entra(meio(j, 'FORÇA DO REMENDO ↑', 212, G), t + 6 * passo, { x: -20 }); barra(j, 43, 252, 700, G, [[t, .1], [t + 10 * passo, 1, 'linear']]);
      entra(meio(j, 'MÁXIMO NO NÍVEL 10', 346, Y), W(5, 'até') + 6); }
    // 6 — remendar furo × acolchoar: duas janelas iguais
    { const r = W(6, 'Remendar'), a = W(6, 'Acolchoar');
      const e = janela(6, 'REMENDAR FURO', r, ESQ, 392), d = janela(6, 'ACOLCHOAMENTO', a, ESQ + 408, 392);
      [[e, r, B, Y], [d, a, B, G]].forEach(([j]) => { txt(j, 'ROUPA', 32, 96); txt(j, 'REMENDO', 32, 214); });
      barra(e, 32, 134, 314, B, [[r, 1], [r + 20, 1], [r + 42, 0, 'softInOut']]); ok(e, 296, 82, r + 42, false, 46);
      barra(e, 32, 252, 314, Y, [[r, 0], [r + 42, 0], [r + 60, .4, 'softLand']]); entra(txt(e, 'SÓ O REMENDO', 0, 340, Y, 'rot', 386), r + 60);
      barra(d, 32, 134, 314, B, [[a, 0], [a + 12, 0], [a + 30, .55, 'softLand']]); ok(d, 296, 82, a + 30, true, 46);
      barra(d, 32, 252, 314, G, [[a, 0], [a + 30, 0], [a + 48, .4, 'softLand']]); entra(txt(d, 'SOMA OS DOIS', 0, 340, G, 'rot', 386), a + 48); }
    // 7 — Costura 8 + mesmo tecido: o furo fecha
    { const t = C(7) + 8, m = W(7, 'tecido igual'), f = W(7, 'o furo'), j = janela(7, 'RESTAURAR O FURO', t);
      ok(j, 60, 100, t + 14); entra(txt(j, 'COSTURA 8 OU MAIS', 140, 114), t + 12, { x: -30 });
      ok(j, 60, 184, m + 8); entra(txt(j, 'TECIDO IGUAL AO DA ROUPA', 140, 198), m + 4, { x: -30 });
      ico(j, 'Item_JacketGreen', 620, 108, 130);
      bate(add(j, 'abs', 'TOTALMENTE RESTAURADO', `left:47px;top:278px;width:700px;text-align:center;padding:16px 0;border:6px solid ${G};color:${G};font:900 44px/1 'Inter';letter-spacing:1px`), f + 4); }
    // 8 — um remendo por parte: o segundo é barrado
    { const t = C(8) + 8, s = W(8, 'um remendo'), j = janela(8, 'CADA PARTE DA PEÇA', t);
      const quadro = (x, borda) => add(j, 'abs', '', `left:${x}px;top:98px;width:200px;height:200px;border:5px dashed ${borda};border-radius:12px`);
      quadro(132, G); quadro(462, RD); bate(ico(j, 'Item_DenimStrips', 162, 128, 140), t + 10); ok(j, 304, 80, s);
      M.enter('#' + ico(j, 'Item_LeatherStrips', 492, 128, 140).id, { at: s + 10, frames: 16, ease: 'snapSettle', from: { x: 140 } }); ok(j, 527, 163, s + 28, false, 70);
      entra(txt(j, '1º REMENDO', 132, 330, G, 'rot', 200), t + 14); entra(txt(j, '2º NÃO CABE', 462, 330, RD, 'rot', 200), s + 32); }
    // 9 — escolha: três peças para o público
    { const j = janela(9, 'QUAL VOCÊ REMENDA?', C(9) + 6);
      [['Item_JacketGreen', 'JAQUETA'], ['Item_Trousers', 'CALÇA'], ['Item_BootsHiking', 'BOTA']].forEach(([i, nome], c) => {
        const at = C(9) + 14 + c * 10; M.enter('#' + vaga(j, c, 80, 236).id, { at, frames: 14, ease: 'softLand', from: { y: 22 } }); entra(ico(j, i, TERCO[c] - 70, 100, 140), at + 3); entra(txt(j, nome, TERCO[c] - 120, 268, B, 'rot', 240), at + 6); });
      entra(meio(j, 'COMENTA AÍ ↓', 344, G), P(9, .6), { x: -20 }); }
  }
};
