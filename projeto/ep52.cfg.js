// EP 52 — Armadilha: distância e bicho vivo (B42.22) — v2 (16/12/2026, ajustes dos EP50/51: modais no começo do take, palavra medida, fichas). Roteiro: roteiros/ep52-armadilha-vivo.md (v4, texto aprovado pelo Jose).
// Fatos (info-validada/armadilhas.md): arm-longe, arm-distancia, arm-presas, arm-isca-some, arm-isca-dia, arm-vivo, arm-vivo-horas, arm-recolocar, anim-coelho-cria.
// Lugar: floresta (Sandbox, assets/sandbox/floresta.cena.json). Modais só pelo kit H.modal (Q.bloco): entram na palavra (na) e saem por Q.esconde.
// Ícones do jogo: Item_TrapBox, Item_TrapCage, Item_TrapSnare, Item_TrapStick, Item_Mousetrap, Item_Carrots, Item_AlarmClock, Item_Rabbit, Item_Raccoon,
// Item_Rat, Item_Squirrel, Item_Bird; moodles Status_Hunger e Status_Thirst.
const LAB = 'PROJECT ZOMBOID · <b>ARMADILHAS</b>';
const TXT = [
  "Armadilha do lado de casa não pega coelho com você ali. E ainda perde a isca.",
  "Funciona assim: você põe a isca e vai embora. A cada hora do jogo, ela sorteia se pegou um bicho.",
  "Mas longe quanto? Caixa, gaiola e laço, as que pegam coelho: oitenta quadrados de você. Um quadrado é um pedaço do piso do jogo.",
  "A de gravetos, que só pega pássaro, pede trinta. E a ratoeira, quinze.",
  "Chegou mais perto que isso, ela nem sorteia. E jogando online, vale qualquer jogador por perto.",
  "Enquanto isso, a isca corre risco. A cada hora sem pegar nada, ela pode sumir, com você perto ou longe.",
  "Na caixa, em um dia inteiro, a chance de perder a isca passa de sessenta por cento.",
  "E quando pega? Coelho, guaxinim e rato podem vir vivos. Esquilo e pássaro, sempre mortos.",
  "Vivo, ele sente fome e sede a cada hora preso. Você demorou? Ele pode morrer lá dentro.",
  "E vivo ele vale mais: uma coelha dá de três a sete filhotes por cria.",
  "Pegou um? A isca foi embora junto. Coloque outra antes de sair.",
  "Resumindo: caixa, gaiola e laço a oitenta quadrados da base, isca nova e ronda todo dia.",
  "Manda pra quem montou armadilha no quintal.",
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 45,
  pausas: [.9, .6, .6, .6, .9, .6, .9, .6, .6, .9, .6, .6, .5],   // = "pausas" do ep52.ep.json (silêncio depois de cada fala)
  T: [0.0, 6.63, 15.55, 26.64, 32.04, 40.65, 50.49, 57.23, 66.27, 73.34, 78.09, 84.02, 92.57], END: 96.6,            // provisório: o previa.bat refaz com a voz (aplicar_tempos.py)
  PAL: [[0.25, 0.91, 1.07, 1.42, 1.59, 1.93, 2.07, 2.48, 2.87, 2.92, 3.29, 4.25, 4.54, 4.93, 5.2, 5.39], [0.29, 0.81, 1.09, 1.49, 1.59, 1.89, 2.21, 2.29, 2.55, 3.35, 3.61, 4.74, 5.19, 5.36, 5.71, 6.14, 6.47, 6.69, 7.29, 7.45], [0.44, 0.69, 1.07, 1.7, 2.2, 2.7, 2.91, 3.49, 3.7, 4.21, 4.7, 5.79, 6.5, 7.03, 7.15, 7.96, 8.14, 8.63, 8.84, 8.92, 9.36, 9.59, 9.92, 10.12], [0.28, 0.45, 0.6, 1.62, 1.77, 1.96, 2.43, 3.44, 3.79, 5.69, 5.82, 6.0, 6.5], [1.52, 1.76, 1.87, 2.06, 2.2, 2.62, 3.17, 3.36, 4.14, 4.29, 4.9, 5.69, 6.06, 6.48, 6.98, 7.16], [0.28, 0.94, 1.47, 1.66, 2.12, 2.53, 3.05, 3.29, 3.66, 4.0, 4.29, 4.63, 5.51, 5.92, 6.29, 6.9, 7.0, 7.27, 7.57, 7.63], [-1.38, -1.11, 0.3, 0.59, 0.97, 1.21, 2.05, 2.47, 2.69, 3.02, 3.33, 3.47, 3.99, 4.35, 4.67, 5.12, 5.28], [0.42, 0.59, 0.99, 1.7, 2.52, 3.79, 4.1, 4.55, 4.84, 5.07, 5.98, 6.7, 6.88, 7.63, 8.09], [0.32, 0.61, 0.9, 1.13, 1.53, 1.6, 2.02, 2.2, 2.37, 2.73, 3.33, 3.76, 4.66, 5.09, 5.41, 5.74, 5.98], [0.32, 0.51, 0.8, 1.22, 1.54, 1.78, 2.19, 2.47, 2.62, 2.77, 2.88, 2.96, 3.3, 3.82, 3.95], [0.55, 0.97, 1.06, 1.23, 1.71, 1.79, 2.3, 3.13, 3.62, 4.07, 4.37, 4.58], [0.63, 1.87, 2.78, 3.42, 3.54, 3.93, 4.09, 4.74, 5.52, 5.73, 6.4, 6.86, 7.04, 7.19, 7.52, 7.77], [0.52, 1.03, 1.27, 1.42, 1.73, 2.6, 2.79]],   // segundo de cada palavra dentro do take, medido no áudio (aplicar_tempos.py)
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'PERTO DE CASA', b: 'NÃO PEGA', col: 'red' },
    { i: 1, a: 'VOCÊ LONGE', b: '1 SORTEIO POR HORA', col: 'bone', size: 92 },
    { i: 2, a: '80 QUADRADOS', b: 'DE VOCÊ', col: 'red', size: 100 },
    { i: 3, a: 'GRAVETOS 30', b: 'RATOEIRA 15', col: 'yellow', size: 100 },
    { i: 4, a: 'MAIS PERTO', b: 'NEM SORTEIA', col: 'red', size: 100 },
    { i: 5, a: 'A ISCA', b: 'PODE SUMIR', col: 'yellow', size: 100 },
    { i: 6, a: '1 DIA NA CAIXA', b: '62% DE PERDER', col: 'red', size: 100 },
    { i: 7, a: 'PODE VIR VIVO', b: 'OU MORTO', col: 'bone', size: 100 },
    { i: 8, a: 'VIVO PASSA', b: 'FOME E SEDE', col: 'red', size: 100 },
    { i: 9, a: 'COELHA VIVA', b: '3 A 7 FILHOTES', col: 'green', size: 100 },
    { i: 10, a: 'ISCA NOVA', b: 'ANTES DE SAIR', col: 'green', size: 100 },
    { i: 11, a: '80 QUADRADOS', b: 'RONDA TODO DIA', col: 'green', size: 100 },
    { i: 12, a: 'MANDA PRA QUEM', b: 'FEZ ARMADILHA', col: 'bone', size: 90 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, R, A, B, img, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), no máximo 1,8 s antes do corte para dar tempo de ler
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 54)); };
    // a 1ª modal de cada fala abre o take (quadro + 1ª célula); o resto entra na palavra
    const abertas = new Set(), bloco = (k, h, linhas) => { if (linhas[0].frase != null) linhas[0].at = h.at + 4; if (!abertas.has(k)) { abertas.add(k); h.at = ini(k); const l = linhas[0], c = l.cel ? l.cel.find(x => x.at != null) : l; c.at = ini(k) + 4; } return Q.bloco(k, h, linhas); };
    const CAIXA = 'Item_TrapBox', GAIOLA = 'Item_TrapCage', LACO = 'Item_TrapSnare', GRAVETO = 'Item_TrapStick', RATOEIRA = 'Item_Mousetrap';
    const CENOURA = 'Item_Carrots', RELOGIO = 'Item_AlarmClock', COELHO = 'Item_Rabbit', GUAXINIM = 'Item_Raccoon', RATO = 'Item_Rat', ESQUILO = 'Item_Squirrel', PASSARO = 'Item_Bird';
    const FOME = 'Status_Hunger', SEDE = 'Status_Thirst';
    const pc = v => Math.round(v) + '%', num = v => Math.round(v) + '';
    const ESC = 80, seg = (d, cor, t) => [[d, cor, t], [ESC - d, 'transparent', '']];   // barras de distância na mesma escala (80 quadrados)

    // 0 gancho (B): você perto → coelho não vem, isca some
    const b0 = bloco(0, { n: CAIXA, titulo: 'COM VOCÊ POR PERTO', cor: R, at: na(0, 'não pega') }, [{ cel: [
      { n: COELHO, lab: 'COELHO', val: Q.NAO, cor: R, at: na(0, 'não pega') }, { s: '+', at: na(0, 'perde') - 2 },
      { n: CENOURA, lab: 'ISCA', val: 'SOME', cor: R, borda: R, at: na(0, 'perde') }] }]);
    esconde(b0, fr(1, 0));

    // 1 (B, arm-longe): isca → você longe → 1 sorteio por hora
    const b1 = bloco(1, { n: RELOGIO, titulo: 'COMO FUNCIONA', at: na(1, 'isca') }, [{ cel: [
      { n: CENOURA, lab: 'ISCA', val: 'NA ARMADILHA', at: na(1, 'isca') }, { s: '→', at: na(1, 'embora') - 2 },
      { n: CAIXA, lab: 'VOCÊ', val: 'LONGE', cor: V, at: na(1, 'embora') }, { s: '→', at: na(1, 'A cada hora') - 2 },
      { n: RELOGIO, lab: 'SORTEIO', val: '1 POR HORA', cor: A, borda: A, at: na(1, 'A cada hora') }] }]);
    esconde(b1, fr(2, 0));

    // 2 (A, arm-distancia + arm-presas): contador 0 → 80 quadrados; vermelho até chegar, verde no 80
    const b2 = bloco(2, { n: CAIXA, titulo: 'DISTÂNCIA MÍNIMA', cor: R, at: na(2, 'Caixa') }, [{ cel: [
      { n: CAIXA, lab: 'CAIXA', at: na(2, 'Caixa') }, { n: GAIOLA, lab: 'GAIOLA', at: na(2, 'gaiola') }, { n: LACO, lab: 'LAÇO', at: na(2, 'laço') },
      { s: '→', at: na(2, 'oitenta') - 2 },
      { n: CAIXA, lab: 'QUADRADOS', val: '80', de: 0, ate: 80, fmt: num, fr: Math.max(14, na(2, 'de você') - na(2, 'oitenta')), cor: V, borda: V, at: na(2, 'oitenta') }] }]);
    esconde(b2, na(2, 'Um quadrado') - 1);
    const b2b = bloco(2, { n: CAIXA, titulo: 'UM QUADRADO', cor: A, at: na(2, 'Um quadrado') }, [{ frase: 'É UM PEDAÇO DO PISO DO JOGO', cor: A, at: na(2, 'pedaço') }]);
    esconde(b2b, fr(3, 0));

    // 3 (B, arm-distancia): 80 · 30 · 15 na mesma escala
    const b3 = bloco(3, { n: GRAVETO, titulo: 'CADA UMA TEM A SUA', at: na(3, 'gravetos') }, [
      { barra: seg(80, V, '80'), rot: 'COELHO', n: CAIXA, at: na(3, 'gravetos') - 6 },
      { barra: seg(30, A, '30'), rot: 'GRAVETOS', n: GRAVETO, at: na(3, 'trinta') },
      { barra: seg(15, A, '15'), rot: 'RATOEIRA', n: RATOEIRA, at: na(3, 'quinze') }]);
    esconde(b3, fr(4, 0));

    // 4 (B): perto demais = sem sorteio
    const b4 = bloco(4, { n: CAIXA, titulo: 'PERTO DEMAIS', cor: R, at: na(4, 'nem sorteia') }, [{ cel: [
      { n: CAIXA, lab: 'MAIS PERTO QUE ISSO', val: 'SEM SORTEIO', cor: R, borda: R, at: na(4, 'nem sorteia') }] , max: 420 }]);
    esconde(b4, fr(5, 0));

    // 5 (B, arm-isca-some): isca, 1 em 25 por hora (Armadilha de Caixa)
    const b5 = bloco(5, { n: CENOURA, titulo: 'A ISCA CORRE RISCO', cor: A, at: na(5, 'isca corre') }, [{ cel: [
      { n: CENOURA, lab: 'ISCA', val: 'PODE SUMIR', cor: A, at: na(5, 'ela pode sumir') }, { s: '·', at: na(5, 'com você') - 2 },
      { n: RELOGIO, lab: 'CAIXA · POR HORA', val: '1 EM 25', cor: A, borda: A, at: na(5, 'A cada hora') }] }]);
    esconde(b5, fr(6, 0));

    // 6 (A, arm-isca-dia): 1 dia → 62% de perder a isca (vermelho)
    const b6 = bloco(6, { n: CENOURA, titulo: 'UM DIA NA CAIXA', cor: R, at: na(6, 'dia inteiro') }, [{ cel: [
      { n: CENOURA, lab: 'ISCA PERDIDA', val: '62%', de: 0, ate: 62, fmt: pc, fr: Math.max(16, na(6, 'sessenta') - na(6, 'chance')), cor: R, borda: R, at: na(6, 'chance') }] , max: 420 }]);
    esconde(b6, fr(7, 0));

    // 7 (B, arm-vivo): vivo ✓ (coelho, guaxinim, rato), um a um; depois sempre morto ✕ (esquilo, pássaro)
    const b7 = bloco(7, { n: COELHO, titulo: 'PODE VIR VIVO', cor: V, at: na(7, 'Coelho') }, [{ cel: [
      { n: COELHO, lab: 'COELHO', val: Q.SIM, cor: V, at: na(7, 'Coelho') }, { n: GUAXINIM, lab: 'GUAXINIM', val: Q.SIM, cor: V, at: na(7, 'guaxinim') },
      { n: RATO, lab: 'RATO', val: Q.SIM, cor: V, at: na(7, 'rato') }] }]);
    esconde(b7, na(7, 'Esquilo') - 1);
    const b7b = bloco(7, { n: ESQUILO, titulo: 'SEMPRE MORTO', cor: R, at: na(7, 'Esquilo') }, [{ cel: [
      { n: ESQUILO, lab: 'ESQUILO', val: Q.NAO, cor: R, at: na(7, 'Esquilo') }, { n: PASSARO, lab: 'PÁSSARO', val: Q.NAO, cor: R, at: na(7, 'pássaro') }], max: 420 }]);
    esconde(b7b, fr(8, 0));

    // 8 (B, arm-vivo + arm-vivo-horas): fome e sede crescendo (sem número: o jogo não dá)
    const b8 = bloco(8, { n: FOME, titulo: 'PRESO, HORA A HORA', cor: R, at: na(8, 'fome') }, [
      { barra: [[70, R, 'CRESCE'], [30, 'transparent', '']], rot: 'FOME', n: FOME, at: na(8, 'fome') },
      { barra: [[70, R, 'CRESCE'], [30, 'transparent', '']], rot: 'SEDE', n: SEDE, at: na(8, 'sede') }]);
    esconde(b8, na(8, 'Você demorou') - 1);
    const b8b = bloco(8, { n: COELHO, titulo: 'VOCÊ DEMOROU', cor: R, at: na(8, 'Você demorou') }, [{ frase: 'ELE PODE MORRER LÁ DENTRO', cor: R, at: na(8, 'Ele pode') }]);
    esconde(b8b, fr(9, 0));

    // 9 (B, anim-coelho-cria): coelha → 3 a 7 filhotes
    const b9 = bloco(9, { n: COELHO, titulo: 'COELHO VIVO VALE MAIS', cor: V, at: na(9, 'coelha') }, [{ cel: [
      { n: COELHO, lab: 'COELHA', val: '1 CRIA', at: na(9, 'coelha') }, { s: '→', at: na(9, 'de três') - 2 },
      { n: COELHO, lab: 'FILHOTES', val: '3 A 7', cor: V, borda: V, at: na(9, 'de três') }] }]);
    esconde(b9, fr(10, 0));

    // 10 (C, arm-recolocar): isca nova
    const b10 = bloco(10, { n: CENOURA, titulo: 'ISCA NOVA', cor: V, at: na(10, 'Coloque') }, [{ cel: [
      { n: CENOURA, lab: 'CENOURAS', val: 'ISCA NOVA', cor: V, borda: V, at: na(10, 'Coloque') }], max: 420 }]);
    esconde(b10, fr(11, 0));

    // 11 regra prática (B): 80 quadrados ✓ · isca nova ✓ · todo dia ✓, um por vez
    const b11 = bloco(11, { n: CAIXA, titulo: 'RESUMINDO', cor: V, at: na(11, 'caixa') }, [{ cel: [
      { n: CAIXA, lab: 'DISTÂNCIA', val: '80 ✓', cor: V, borda: V, at: na(11, 'oitenta') }, { n: CENOURA, lab: 'ISCA', val: 'NOVA ✓', cor: V, borda: V, at: na(11, 'isca nova') },
      { n: RELOGIO, lab: 'RONDA', val: 'TODO DIA ✓', cor: V, borda: V, at: na(11, 'todo dia') }] }]);
    esconde(b11, fr(12, 0));
    // 12: chamada falada, sem modal
    // ---------- fichas ao lado do personagem (só o que está em info-validada/armadilhas.md e ficha-animais.md) ----------
    const chip = (i, s, n, l1, l2, cor, frag) => { const id = Q.caixa(i, `${/^(Mood|Status)_/.test(n) ? `<div style="width:74px;margin:0 auto;padding:6px 0;background:url(./assets/moodles/_Moodles_BGsolid.png) center/contain no-repeat">${img(n, 62)}</div>` : img(n, 62)}<div style="margin-top:6px">${l1}</div><div style="margin-top:6px;font:900 30px/1 Inter,sans-serif;color:${cor}">${l2}</div>`,
      frag ? na(i, frag) : ini(i) + 6, `left:28px;top:${560 + s * 205}px;width:272px;padding:10px 6px 12px;border-color:${cor}`); if (i + 1 < E.T.length) esconde(id, fr(i + 1, 0)); };
    const PREGO = 'Item_Nails', ARAME = 'Item_Wire', BARBANTE = 'Item_Twine', TABUA = 'Item_Plank', LIVRO = 'Item_Book';
    chip(0, 0, COELHO, 'COELHO', 'NÃO CAI', R, 'não pega'); chip(0, 1, CENOURA, 'ISCA', 'SOME', A, 'perde');
    // receita (arm-receitas): ingredientes somados e, embaixo da seta, o item feito
    const HASTE = 'Item_WoodenStick';
    const craft = (i, ing, res, nome, de, ate) => {
      const um = ([ic, q, n]) => `<div style="display:grid;grid-template-columns:64px 160px;column-gap:14px;align-items:center;justify-content:center;height:72px">${img(ic, 64)}<div style="text-align:left"><div style="font:900 40px/1 Inter,sans-serif">×${q}</div><div style="margin-top:6px;font:800 28px/1 var(--mono)">${n}</div></div></div>`;
      const id = Q.caixa(i, `<div style="margin-bottom:10px;font:800 28px/1 var(--mono);color:${A}">RECEITA</div>` + ing.map(um).join('<div style="margin:2px 0;font:900 40px/1 Inter,sans-serif">+</div>') +
        `<div style="margin:4px 0 8px;font:900 48px/1 Inter,sans-serif;color:${V}">↓</div><div style="margin:0 8px;padding:10px 4px 12px;border:3px solid ${V};border-radius:10px">${img(res, 84)}<div style="margin-top:6px;font:900 30px/1.1 Inter,sans-serif;color:${V}">ARMADILHA<br>${nome}</div></div>`,
        de, `left:28px;top:560px;width:272px;padding:12px 6px;border-color:${V}`); esconde(id, ate); };
    craft(1, [[TABUA, 4, 'TÁBUAS'], [PREGO, 7, 'PREGOS']], CAIXA, 'DE CAIXA', na(1, 'isca'), fr(2, 0));
    craft(2, [[ARAME, 5, 'ARAMES']], GAIOLA, 'DE GAIOLA', na(2, 'gaiola'), na(2, 'Um quadrado') - 1);
    craft(2, [[TABUA, 1, 'TÁBUA'], [BARBANTE, 2, 'BARBANTES']], LACO, 'DE LAÇO', na(2, 'Um quadrado'), fr(3, 0));
    craft(3, [[HASTE, 4, 'HASTES'], [BARBANTE, 1, 'BARBANTE']], GRAVETO, 'DE GRAVETOS', na(3, 'gravetos'), fr(4, 0));
    chip(4, 0, CAIXA, 'JANELA', 'NÃO COLOCA', R, 'Chegou'); chip(4, 1, GAIOLA, 'ÁRVORE', 'NÃO COLOCA', R, 'qualquer');
    chip(5, 0, LACO, 'LAÇO · HORA', '1 EM 20', A, 'A cada'); chip(5, 1, GAIOLA, 'GAIOLA · HORA', '1 EM 30', A, 'com você');
    chip(6, 0, LACO, 'LAÇO · DIA', '~71%', R, 'chance'); chip(6, 1, GAIOLA, 'GAIOLA · DIA', '~56%', A, 'passa');
    chip(7, 0, RATO, 'CAMUNDONGO', 'PODE VIR VIVO', V, 'rato');
    chip(8, 0, COELHO, 'SAIU VIVO', 'NAS 2 MÃOS', V, 'demorou');
    chip(9, 0, COELHO, 'GESTAÇÃO', '43 DIAS', B, 'coelha'); chip(9, 1, COELHO, 'NOVA CRIA', '+20 DIAS', A, 'filhotes');
    chip(10, 0, CAIXA, 'LONGE', 'PODE QUEBRAR', R, 'Pegou'); chip(10, 1, CENOURA, 'CENOURA', 'DURA 6 DIAS', B, 'Coloque');
    chip(11, 0, LIVRO, 'RECEITA', 'EM REVISTA', B, 'caixa'); chip(11, 1, GRAVETO, 'G. FLORESTAL', 'JÁ SABE', B, 'ronda');
    chip(12, 0, CAIXA, 'PERTO?', 'NÃO PEGA', R, 'armadilha'); chip(12, 1, RELOGIO, 'RONDA', 'TODO DIA', V, 'quintal');
  },
};
