// EP 35 — Conservas (B42.22) — RASCUNHO v1 (04/12): voz REAL do ElevenLabs (04/12, 44,7 s, check_vo.py: Narração OK, custo 0,055); T/END = início de cada frase (−0,1 s) e END = duração + 0,5 s. A previa.bat mantém esta voz (audio\n35_elevenlabs.mp3).
// Fatos: info-validada/conservas.md. Prazos em dias de jogo, padrão Apocalipse, fora da geladeira. Número só os da tabela.
// W(i, 'trecho') = quadro em que a voz chega ao trecho (proporção de letras).
const LAB = 'PROJECT ZOMBOID · <b>CONSERVAS</b>';
const TXT = [
  "Colheu o repolho? Em quatro dias ele apodrece.",
  "Cru, ele fica fresco só dois dias.",
  "A saída é a conserva: pote, tampa, vinagre, sal, água e o vegetal. E uma faca.",
  "A receita precisa ser aprendida: na revista American Homesteading, com profissão ou traço certo, ou com Culinária oito.",
  "Cada pote leva uma quantidade: quatro tomates ou dois repolhos.",
  "Fechou? Ainda falta o fogo. Sem cozinhar, o pote apodrece em sessenta dias.",
  "Cozido, ele fica fresco por setecentos e trinta dias.",
  "E vegetal podre não entra na receita.",
  "Só abra na hora de comer: aberto, dura dois dias fresco e apodrece em quatro. A tampa volta para você.",
  "O que você guardaria primeiro: tomate ou repolho?"
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Cabbage", "Item_CabbageRotten", "Item_JarBrown", "Item_JarLid", "Item_JarEmpty2", "profession_chef2", "profession_farmer2", "trait_cook", "trait_gardener", "Item_Vinegar", "Item_Salt", "Item_WaterBottle_Full", "Item_Tomato", "Item_KnifeChopping", "Item_MagazineFarming5"],
  OFF: 1.3,
  luz: { padrao: 'interior-tarde', 0: 'exterior-dia', 1: 'exterior-dia' },
  T: [0.0, 3.7, 6.52, 12.93, 20.01, 24.19, 29.21, 32.81, 35.32, 41.79], END: 45.25,
  scenes: [{ at: 0 }, { at: 1, lab: LAB }, { at: 2, lab: LAB }, { at: 3, lab: LAB }, { at: 4, lab: LAB }, { at: 5, lab: LAB }, { at: 6, lab: LAB }, { at: 7, lab: LAB }, { at: 8, lab: LAB }, { at: 9 }],
  titles: [
    { i: 0, a: "Repolho:", b: "4 dias", aSize: 110, size: 128 },
    { i: 1, a: "Fresco só", b: "2 dias", aSize: 110, size: 128 },
    { i: 2, a: "A saída:", b: "conserva", col: 'green', aSize: 110, size: 120 },
    { i: 3, a: "Receita", b: "aprendida", col: 'yellow', aSize: 110, size: 120 },
    { i: 4, a: "Quantidade", b: "por pote", col: 'green', aSize: 100, size: 120 },
    { i: 5, a: "Fechou?", b: "falta o fogo", aSize: 110, size: 100 },
    { i: 6, a: "Cozido:", b: "730 dias", col: 'green', aSize: 110, size: 128 },
    { i: 7, a: "Podre", b: "não entra", aSize: 110, size: 128 },
    { i: 8, a: "Aberto:", b: "dura pouco", col: 'yellow', aSize: 110, size: 120 },
    { i: 9, a: "Tomate ou", b: "repolho?", col: 'green', aSize: 110, size: 120 }
  ],
  extras(H) {
    const { F, C, M, el } = H, G = '#8fe04a', RD = '#ff3d55', Y = '#ffb020', B = '#efe5cf';
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : Math.round(window.__DUR * 30)) - C(i)));
    const W = (i, frag) => P(i, Math.max(0, TXT[i].indexOf(frag)) / TXT[i].length);
    let n = 0; const nid = p => 'k35' + p + (n++);
    // um chip por vez: cada um sai quando o próximo entra
    const seq = (k, lista, top = 1420, fs = 44) => lista.forEach(([txt, col, at, end]) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); });
    // um cartão de item por vez (lista falada): ícone do jogo + nome, no instante da palavra
    const item = (k, nome, t, at, off) => H.item(k, nome, t, at, { left: 425, top: 560, size: 220, off });
    // barra sem escala (regra 1: número só se validado; a barra não leva valor)
    el('style', null, `.barra{position:absolute;left:60px;width:960px;background:rgba(14,14,12,.78);border:2px solid #6a6a5a;border-radius:12px;padding:16px 22px;font:800 30px/1.2 var(--mono);color:${B}}
      .barra .tr{height:34px;margin-top:10px;background:#2a2a24;border-radius:6px;overflow:hidden}.barra .tr i{display:block;height:100%;transform-origin:left}`, document.head);
    const barra = (k, nome, keys, col, at, end, top) => { const id = nid('bi'); const e = el('div', 'barra', `${nome}<div class="tr"><i id="${id}" style="background:${col};width:100%"></i></div>`, H.sc(k), `top:${top}px`);
      e.id = nid('br'); M.enter('#' + e.id, { at, frames: 9, ease: 'snapSettle', from: { y: 30, opacity: 0 } }); M.kf('#' + id, 'scaleX', keys); if (end != null) M.hide('#' + e.id, end); return id; };
    // 0 — gancho: colhe o repolho
    item(0, 'Item_Cabbage', 'REPOLHO', W(0, 'o repolho'), null);
    seq(0, [["COLHEU ✓", G, W(0, 'Colheu'), W(0, 'Em quatro')], ["EM 4 DIAS: PODRE", RD, W(0, 'Em quatro'), null]], 1420, 44);
    // 1 — fresco só 2 dias → podre em 4 (barra de frescor cai, sem escala)
    item(1, 'Item_Cabbage', 'FRESCO', W(1, 'Cru'), W(1, 'dois'));
    barra(1, 'FRESCOR DO REPOLHO', [[P(1, 0.05), 1], [P(1, 0.95), .06, 'softInOut']], G, P(1, 0.10), null, 900);
    seq(1, [["CRU: FRESCO 2 DIAS", Y, W(1, 'dois'), null]], 1420, 40);
    // 2 — lista falada: um cartão por nome, no instante da palavra
    item(2, 'Item_JarEmpty2', 'POTE', W(2, 'pote'), W(2, 'tampa'));
    item(2, 'Item_JarLid', 'TAMPA', W(2, 'tampa'), W(2, 'vinagre'));
    item(2, 'Item_Vinegar', 'VINAGRE', W(2, 'vinagre'), W(2, 'sal,'));
    item(2, 'Item_Salt', 'SAL', W(2, 'sal,'), W(2, 'água'));
    item(2, 'Item_WaterBottle_Full', 'ÁGUA', W(2, 'água'), W(2, 'e o vegetal'));
    item(2, 'Item_Tomato', 'VEGETAL', W(2, 'e o vegetal'), W(2, 'E uma faca'));
    item(2, 'Item_KnifeChopping', 'FACA', W(2, 'uma faca'), null);
    seq(2, [["CONSERVA EM POTE", G, W(2, 'conserva'), null]], 1420, 40);
    // 3 — a receita precisa ser aprendida: revista, profissões e traços com o ícone do jogo, e a régua de Culinária (10 quadrados, 8 acesos) como na interface do jogo
    item(3, 'Item_MagazineFarming5', 'REVISTA', W(3, 'revista'), W(3, 'com profissão'));
    const card = (nome, tag, at, left) => H.item(3, nome, tag, at, { left, top: 560, size: 200 });
    card('profession_chef2', 'CHEF', W(3, 'profissão'), 76); card('profession_farmer2', 'FAZENDEIRO', W(3, 'profissão') + 6, 292);
    card('trait_cook', 'COZINHEIRO', W(3, 'traço'), 508); card('trait_gardener', 'JARDINEIRO', W(3, 'traço') + 6, 724);
    { const par = el('div', null, '', H.sc(3), 'position:absolute;left:60px;width:960px;top:840px;height:210px;background:rgba(14,14,12,.88);border:2px solid #6a6a5a;border-radius:12px;box-shadow:0 10px 26px rgba(0,0,0,.55)'); par.id = nid('cu'); M.enter('#' + par.id, { at: W(3, 'ou com'), frames: 10, ease: 'snapSettle', from: { y: 40, opacity: 0 } });
      el('div', null, 'CULINÁRIA', par, `position:absolute;left:112px;top:22px;font:900 44px/1 var(--mono);color:${B}`);
      for (let q = 0; q < 10; q++) { el('div', null, '', par, `position:absolute;left:${112 + q * 74}px;top:96px;width:56px;height:56px;border-radius:6px;background:rgba(255,255,255,.08);border:2px solid rgba(239,229,207,.3)`);
        if (q < 8) { const l = el('div', null, '', par, `position:absolute;left:${112 + q * 74}px;top:96px;width:56px;height:56px;border-radius:6px;background:${G};border:2px solid ${G}`); l.id = nid('lq'); M.hide('#' + l.id, 0); M.show('#' + l.id, W(3, 'oito') - 8 * 3 + q * 3); } } }
    seq(3, [["APRENDER A RECEITA", Y, W(3, 'precisa'), W(3, 'na revista')], ["AMERICAN HOMESTEADING", B, W(3, 'na revista'), W(3, 'com profissão')], ["PROFISSÃO OU TRAÇO", G, W(3, 'com profissão'), W(3, 'ou com')], ["OU CULINÁRIA 8", Y, W(3, 'ou com'), null]], 1420, 38);
    // 4 — a conta de cada pote: um cartão por vegetal
    item(4, 'Item_Tomato', '4 TOMATES', W(4, 'quatro tomates'), W(4, 'ou dois'));
    item(4, 'Item_Cabbage', '2 REPOLHOS', W(4, 'dois repolhos'), null);
    seq(4, [["UMA QUANTIDADE POR POTE", Y, W(4, 'Cada'), null]], 1420, 40);
    // 5 — fechou, mas sem fogo: o frescor do pote cai até apodrecer em 60 dias
    item(5, 'Item_JarBrown', 'FECHADO', W(5, 'Fechou'), W(5, 'Sem cozinhar'));
    seq(5, [["AINDA FALTA O FOGO", Y, W(5, 'Ainda'), W(5, 'Sem cozinhar')], ["SEM COZINHAR: PODRE EM 60 DIAS", RD, W(5, 'Sem cozinhar'), null]], 1420, 36);
    barra(5, 'FRESCOR DO POTE (SEM COZINHAR)', [[P(5, 0.55), 1], [P(5, 0.97), .05, 'softInOut']], RD, P(5, 0.52), null, 900);
    // 6 — cozido: contador sobe até 730 dias de frescor
    seq(6, [["POTE COZIDO", G, W(6, 'Cozido'), W(6, 'fresco')]], 1420, 44);
    { const id = nid('ct'); el('div', 'chip', '0 DIAS', H.sc(6), `left:0;right:0;margin:0 auto;width:max-content;text-align:center;top:560px;color:${G};font:800 96px/1.1 var(--mono);padding:24px 44px;border-color:${G}`).id = id;
      M.enter('#' + id, { at: W(6, 'fresco'), frames: 9, ease: 'snapSettle', from: { scale: 1.6 } }); M.count('#' + id, { at: W(6, 'fresco'), from: 0, to: 730, frames: 44, round: true, format: v => v + ' DIAS' }); }
    seq(6, [["FRESCO", G, W(6, 'fresco'), null]], 1420, 44);
    barra(6, 'FRESCOR DO POTE (COZIDO)', [[P(6, 0.30), .08], [P(6, 0.90), 1, 'softInOut']], G, P(6, 0.28), null, 900);
    // 7 — vegetal podre não entra
    item(7, 'Item_CabbageRotten', 'PODRE', W(7, 'vegetal podre'), null);
    seq(7, [["✗ NÃO ENTRA NA RECEITA", RD, W(7, 'não entra'), null]], 1420, 40);
    // 8 — abrir: aberto dura pouco, a tampa volta (sem animação de abrir do jogo extraída: ícones)
    item(8, 'Item_JarBrown', 'FECHADO', W(8, 'Só abra'), W(8, 'aberto'));
    item(8, 'Item_JarEmpty2', 'ABERTO', W(8, 'aberto'), W(8, 'A tampa'));
    item(8, 'Item_JarLid', 'TAMPA', W(8, 'A tampa'), null);
    seq(8, [["ABERTO: FRESCO 2 DIAS", Y, W(8, 'aberto'), W(8, 'e apodrece')], ["PODRE EM 4 DIAS", RD, W(8, 'e apodrece'), W(8, 'A tampa')], ["A TAMPA VOLTA", G, W(8, 'A tampa'), null]], 1420, 40);
    // 9 — CTA
    H.items(9, [["Item_Tomato", "TOMATE", W(9, 'tomate')], ["Item_Cabbage", "REPOLHO", W(9, 'repolho')]], { top: 560, size: 170, gap: 60 });
    seq(9, [["COMENTA AÍ", G, P(9, .6), null]], 1420, 44);
  }
};
