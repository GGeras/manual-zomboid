// EP 47 — Corte Ruim (B42.22) — RASCUNHO v4 (14/12/2026). Roteiro v2: qual animal treina Abate mais rápido (roteiros/ep47-corte-ruim.md).
// Lugar: pátio do couro/abate do EP39 (patioAbate). Fatos: info-validada/abate.md. Voz provisória (Piper): o previa.bat refaz T e END.
const LAB = 'PROJECT ZOMBOID · <b>ABATE</b>';
const TXT = [
  "Abate zero: toda carne sai Corte Ruim. E o animal que você esquarteja decide quanto tempo isso dura.",
  "Cada pedaço tirado dá experiência de Abate. Mas cada animal paga um valor diferente.",
  "Vaca, touro e cervo: vinte e cinco por pedaço.",
  "Porco e bezerro: dezoito. Ovelha e carneiro: dez.",
  "Galinha e coelho: só sete. E o frango sai inteiro: nem tem Corte Nobre.",
  "E o bicho grande dá mais pedaços: só de base, a vaca dá de dez a dezoito bifes.",
  "Na mesma espécie, o maior e mais carnudo dá mais carne, e cada pedaço mata mais fome.",
  "Ele também tem mais chance de Corte Nobre. Mas com Abate zero, essa chance é zero.",
  "Então treine no rebanho comum. O maior e mais carnudo, guarde pra quando o nível subir.",
  "Qual bicho você esquarteja primeiro? Manda pra quem ainda treina na galinha.",
];
window.TXT = TXT;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  T: [0.0, 6.88, 11.81, 15.01, 18.82, 23.43, 28.33, 34.21, 38.71, 43.33], END: 46.68,
  scenes: Array.from({ length: 10 }, (_, k) => ({ at: k, lab: k > 0 && k < 9 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'ABATE 0', b: 'CORTE RUIM' },
    { i: 1, a: 'CADA ANIMAL', b: 'PAGA UM XP', col: 'bone', size: 100 },
    { i: 2, a: 'OS GRANDES', b: '25 XP', col: 'green' },
    { i: 3, a: 'OS MÉDIOS', b: '18 E 10', col: 'yellow' },
    { i: 4, a: 'OS PEQUENOS', b: 'SÓ 7', col: 'red', size: 100 },
    { i: 5, a: 'BICHO GRANDE', b: 'MAIS PEDAÇOS', col: 'bone', size: 100 },
    { i: 6, a: 'MAIOR', b: 'MATA MAIS FOME', col: 'green', size: 100 },
    { i: 7, a: 'CORTE NOBRE', b: 'NO ZERO: 0' },
    { i: 8, a: 'TREINE', b: 'NO COMUM', col: 'green' },
    { i: 9, a: 'QUAL BICHO', b: 'PRIMEIRO?', col: 'bone' },
  ],
  extras(H) {
    const { F, M } = H, fr = (i, k = 0) => Math.round(F[i] + (F[i + 1] !== undefined ? (F[i + 1] - F[i]) : 200) * k);
    const na = (i, frag) => { const t = TXT[i]; return fr(i, Math.max(0, t.indexOf(frag)) / t.length); };   // quadro em que a voz chega à palavra
    // Faixa das modais: y 1285–1545 (abaixo dos pés dele, acima da descrição do app). Padrão único: quadro escuro centralizado, rótulo ≥ 28 px.
    const CX = 'left:0;right:0;margin:0 auto;width:max-content;max-width:980px;text-align:center;white-space:nowrap;box-sizing:border-box;';
    const chip = (k, html, at, top, cor) => H.chip(k, html, at, CX + `top:${top}px` + (cor ? `;color:${cor}` : ''));
    const barras = (k, linhas, top) => linhas.map(([rot, v, cor, txt, at], n) => { const w = 640;
      const id = H.chip(k, `<div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:28px"><span>${rot}</span><span style="color:${cor}">${txt}</span></div>` +
        `<div style="height:16px;border-radius:5px;overflow:hidden;background:#0d0b0b"><i style="display:block;height:100%;width:${Math.round(v * 100)}%;background:${cor};transform-origin:left center"></i></div>`, at, CX + `top:${top + n * 86}px;width:${w + 50}px;padding:8px 22px 10px`);
      const i = document.querySelector('#' + id + ' i'); i.id = id + 'i'; M.kf('#' + id + 'i', 'scaleX', [[at + 3, 0], [at + 15, 1, 'softLand']]); return id; });
    // quadro de inventário do jogo: ícone 120 px, nome 28 px; altura fixa para que quadro, passo e número fiquem do mesmo tamanho
    const ALT = 228, item = (k, nome, tag, at, left, size = 250) => { const id = H.item(k, nome, tag, at, { left, top: 1285, size }); const e = document.getElementById(id);
      e.style.height = ALT + 'px'; e.style.boxSizing = 'border-box'; const b = e.querySelector('b'); if (b) b.style.cssText += ';font-size:28px;white-space:nowrap';
      const im = e.querySelector('img'); im.style.width = im.style.height = '120px'; return id; };
    // linha de valor dentro do quadro (XP, quantidade), entra 6 quadros depois do ícone, na cor do valor
    const valor = (id, html, at, cor) => { const v = document.createElement('div'); v.id = id + 'v'; v.innerHTML = html;
      v.style.cssText = `margin-top:8px;padding:3px 14px;border-radius:6px;font:800 30px/1.1 var(--mono);letter-spacing:1px;white-space:nowrap;color:#0d0b0b;background:${cor}`;
      document.getElementById(id).appendChild(v); M.enter('#' + v.id, { at: at + 6, frames: 8, ease: 'snapSettle', from: { scale: .4, y: 10 } }); return v.id; };
    // quadro só de texto, do mesmo tamanho do quadro de item (passo de um processo ou número grande)
    const caixa = (k, html, at, left, size, cor = 'var(--bone)') => H.chip(k, html, at, `left:${left}px;top:1285px;width:${size}px;height:${ALT}px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.1;padding:10px;color:${cor};border-color:${cor}`);
    const seta = (k, at, x) => H.chip(k, '›', at, `left:${x - 22}px;top:${1285 + ALT / 2 - 34}px;width:44px;padding:8px 0;text-align:center;font-size:44px;background:none;border:none;color:var(--bone)`);
    const selo = (k, txt, at, top, ok, fs = 52) => { const id = H.stamp(k, txt, at, top, ok); document.getElementById(id).style.cssText += `;font-size:${fs}px;white-space:nowrap`; return id; };
    const V = '#8fe04a', A = '#ffb020', R = '#e0263f';
    // fila de quadros que termina em x 940 (à direita ficam os botões do app); lista = [[ícone ou null, rótulo, palavra, valor?, cor?, html da caixa?]]
    const fila = (k, lista, sz = 272, gap = 16, setas = false) => { const x0 = 940 - (lista.length * sz + (lista.length - 1) * gap);
      return lista.map(([ic, nome, w, val, cor, html], n) => { const x = x0 + n * (sz + gap), at = na(k, w);
        if (setas && n) seta(k, at - 2, x - gap / 2);
        const id = ic ? item(k, ic, nome, at, x, sz) : caixa(k, html, at, x, sz, cor);
        if (ic && val) valor(id, val, at, cor); return id; }); };
    // 0: Abate zero → toda carne Corte Ruim (o nível, depois o resultado no ícone do jogo)
    fila(0, [[null, '', 'Abate zero', 0, R, '<span style="font-size:30px">ABATE</span><span style="font-size:96px">0</span>'],
      ['Base.Steak', 'BIFE', 'Corte Ruim', 'CORTE RUIM', R]], 272, 60, true);
    // 1: o processo — esquartejar → pedaço → XP de Abate
    fila(1, [['Base.HuntingKnife', 'ESQUARTEJAR', 'Cada pedaço'], ['Base.Steak', 'PEDAÇO', 'pedaço tirado'],
      [null, '', 'experiência', 0, V, '<span style="font-size:64px">+XP</span><span style="font-size:30px;margin-top:8px">ABATE</span>']], 250, 50, true);
    // 2–4: o ícone do jogo de cada animal citado, na palavra, com o XP por pedaço (a placa no mundo repete o valor sobre o corpo)
    fila(2, [['Item_CowBlack_Dead', 'VACA', 'Vaca', '25 XP', V], ['Item_CowBlackMale_Dead', 'TOURO', 'touro', '25 XP', V], ['Item_DeerMale_Dead', 'CERVO MACHO', 'cervo', '25 XP', V]]);
    fila(3, [['Item_PigPink_Dead', 'PORCO', 'Porco', '18 XP', A], ['Item_CowBlack_Calf_Dead', 'BEZERRO', 'bezerro', '18 XP', A], ['Item_SheepWhite_Dead', 'OVELHA', 'Ovelha', '10 XP', A]]);
    fila(4, [['Item_Chicken_HenBrown_Dead', 'GALINHA', 'Galinha', '7 XP', R], ['Item_RabbitDead', 'COELHO MACHO', 'coelho', '7 XP', R],
      ['Base.ChickenWhole', 'FRANGO (INTEIRO)', 'frango', 'SEM CORTES', R]]);
    // 5: a vaca dá mais pedaços — o Bife do jogo e a base que sobe de 10 a 18
    fila(5, [['Base.Steak', 'BIFE', 'só de base', 'POR VACA', V], [null, '', 'dez a dezoito', 0, V, '<span style="font-size:30px">BASE</span><span style="font-size:72px;margin:6px 0">10–18</span><span style="font-size:30px">BIFES</span>']], 272, 60, true);
    // 6: tamanho e carne do animal (sem escala)
    barras(6, [['TOURO MENOR: CARNE', .5, A, 'MENOS', na(6, 'o maior')], ['TOURO MAIOR: CARNE', 1, V, 'MAIS', na(6, 'o maior') + 8]], 1285);
    chip(6, 'E CADA PEDAÇO MATA MAIS FOME', na(6, 'cada pedaço'), 1470, V);
    // 7: chance de Corte Nobre no zero
    barras(7, [['CHANCE DE CORTE NOBRE', .02, R, 'ABATE 0', na(7, 'Mas com')]], 1300);
    selo(7, 'CHANCE: 0', na(7, 'é zero'), 1430);
    // 8: conselho — agora o rebanho comum, depois o maior
    fila(8, [['Item_CowBlack_Dead', 'REBANHO COMUM', 'rebanho comum', 'TREINE AGORA', V], ['Item_CowBlackMale_Dead', 'O MAIOR', 'O maior', 'COM NÍVEL', A]], 300, 40, true);
    // 9: chamada
    chip(9, 'MANDA PRA QUEM TREINA NA GALINHA', na(9, 'Manda'), 1380);
  },
};
