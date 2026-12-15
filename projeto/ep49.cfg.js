// EP 49 — Pesca na chuva (B42.22) — RASCUNHO v1 (15/12/2026). Roteiro v4: roteiros/ep49-pesca-chuva.md (a chuva só conserta o dia fresco).
// Lugar: lago (cenarios.js, nicho "pesca"), como está. Fatos: info-validada pesca-espera, pesca-temperatura, pesca-hora-clima. Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>PESCA</b>';
const TXT = [
  "Pescar na chuva num dia bom não adianta nada.",
  "A espera até o peixe morder tem um piso, e o dia bom já está nele.",
  "Mas de zero a catorze graus a espera aumenta, e a chuva traz de volta ao piso.",
  "Abaixo de zero, a chuva sozinha não muda nada.",
  "Dia fresco e chovendo? Vai pescar.",
  "Manda pra quem guarda a vara quando chove.",
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 3.84, 8.73, 14.27, 17.96, 20.49], END: 23.24,
  scenes: Array.from({ length: 6 }, (_, k) => ({ at: k, lab: k > 0 && k < 5 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'CHUVA NO DIA BOM', b: 'NÃO MUDA NADA', size: 100 },
    { i: 1, a: 'A ESPERA', b: 'TEM PISO', col: 'green' },
    { i: 2, a: 'DE 0 A 14 °C', b: 'CHUVA AJUDA', col: 'yellow', size: 100 },
    { i: 3, a: 'ABAIXO DE 0', b: 'NÃO MUDA', col: 'red' },
    { i: 4, a: 'DIA FRESCO', b: 'VAI PESCAR', col: 'green' },
    { i: 5, a: 'GUARDA A VARA', b: 'NA CHUVA?', col: 'bone', size: 100 },
  ],
  extras(H) {
    // uma modal só (kit H.modal, faixa y 1285–1545): ESPERA ATÉ MORDER. Barras proporcionais à espera do código (pesca-espera):
    // piso 500, 0 a 14 °C 650, abaixo de 0 °C 1.000 (com ou sem chuva). Sem número na tela; mais curta = melhor.
    const Q = H.modal, { fr, V, A, R } = Q, M = window.__M;
    const na = (i, frag) => { const t = TXT[i]; return fr(i, Math.max(0, t.indexOf(frag)) / t.length); };   // quadro em que a voz chega à palavra
    const W = 330, PISO = 500, MAX = 1000, b = Q.nid();
    const LIN = [   // [rótulo, espera do código, cor, quadro em que entra]
      ['DIA BOM', 500, V, na(0, 'dia bom')],
      ['  + CHUVA', 500, V, na(0, 'nada')],
      ['0 A 14 °C', 650, A, na(2, 'aumenta')],
      ['  + CHUVA', 500, V, na(2, 'traz de volta')],
      ['ABAIXO DE 0 °C', 1000, R, na(3, 'Abaixo de zero')],
      ['  + CHUVA', 1000, R, na(3, 'a chuva')],
    ];
    const xp = Math.round(W * PISO / MAX);
    const html = `<div style="position:relative;text-align:left">` +
      `<div style="display:flex;align-items:center;height:32px;margin-bottom:4px"><span style="width:250px">ESPERA ATÉ MORDER</span>` +
      `<span id="${b}p" class="ins" style="margin-left:${14 + xp - 40}px;color:${V};font-size:24px">PISO</span></div>` +
      LIN.map(([lab, d, cor], i) => `<div id="${b}r${i}" class="ins" style="display:flex;align-items:center;height:32px;opacity:0">` +
        `<span style="width:250px;white-space:pre;color:${i % 2 ? '#c9c0ad' : '#efe5cf'}">${lab}</span>` +
        `<span style="display:block;width:${W}px;height:20px;margin-left:14px;background:#0d0b0b;border-radius:4px;overflow:hidden">` +
        `<i id="${b}b${i}" style="display:block;height:20px;width:${Math.round(W * d / MAX)}px;background:${cor};transform-origin:left center"></i></span></div>`).join('') +
      `<div id="${b}l" style="position:absolute;left:${250 + 14 + xp}px;top:36px;bottom:0;border-left:3px dashed ${V};opacity:0"></div></div>`;
    const id = Q.caixa(0, html, LIN[0][3], 'left:0;right:0;margin:0 auto;width:max-content;top:1288px;padding:10px 22px 12px');
    document.getElementById('main').appendChild(document.getElementById(id));   // fica nas falas 1 a 4 (a seção da cena 0 some no corte)
    LIN.forEach(([, , , at], i) => { M.kf(`#${b}r${i}`, 'opacity', [[at, 0], [at + 3, 1]]); M.kf(`#${b}b${i}`, 'scaleX', [[at, 0], [at + 12, 1, 'softLand']]); });
    // PISO: linha tracejada no fim das barras verdes (fala 2, na palavra "piso")
    const tp = na(1, 'piso');
    M.kf(`#${b}p`, 'opacity', [[0, 0], [tp, 0], [tp + 6, 1]]); M.kf(`#${b}l`, 'opacity', [[tp, 0], [tp + 6, 1]]);
    // saída: fade de 6 quadros terminando no início da regra prática (fala 5)
    Q.esconde([id], fr(4, 0));
  },
};
