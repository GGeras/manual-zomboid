// EP 31 — Helicóptero (B42.22) — RASCUNHO v4 (02/12): roteiro de 14 frases (o que é → quando → aviso → o que faz → alcance → depois → outros eventos → 2 reações → o que fazer).
// T/END são ESCRITOS pelo .bat (ferramentas/aplicar_tempos.py) a partir da voz provisória; troque pela voz do ElevenLabs depois (check_vo.py).
// Fatos: info-validada/helicoptero.md (heli-config, heli-quando, heli-radio, heli-invisivel, heli-segue, heli-depois, heli-som). Nada de número sem fonte.
// Sincronia: W(i, 'trecho') = quadro em que a voz chega ao trecho da frase i (proporção de letras) — cada elemento da tela entra na palavra que o explica.
const LAB = 'PROJECT ZOMBOID · <b>HELICÓPTERO</b>';
const TXT = [
  "Um dia, você vai ouvir um helicóptero. E todo zumbi da região vai ouvir também.",
  "Isso é um evento do jogo. Nas opções, o helicóptero pode ser: nunca, uma vez, às vezes ou frequentemente. No modo Apocalipse, ele vem uma vez só.",
  "Esse dia é sorteado quando o mundo começa. Ele cai em algum momento entre a sexta e a nona noite.",
  "Nesse dia, a janela abre entre nove da manhã e seis da tarde. E o helicóptero fica no ar de uma a quatro horas.",
  "O jogo avisa. Depois da previsão do tempo, o rádio de emergência anuncia atividade aérea. Mas nem todo rádio pega essa frequência, e ela muda de mapa para mapa.",
  "O helicóptero em si, você nunca vê. E nem adianta atirar: o jogo avisa que você não pode atirar no helicóptero.",
  "O que você ouve é o barulho. Ele procura um jogador, num raio grande.",
  "O som foi feito para chegar longe. Zumbis de uma área enorme ouvem, e vão atrás do barulho.",
  "Se ele te vê, passa a te seguir. E o barulho vai junto com ele. A horda também.",
  "Quando ele vai embora, o barulho some, mas os zumbis não. A região da sua base pode estar cheia deles.",
  "O helicóptero não é o único. Os metaeventos, como tiros ao longe, também atraem zumbis. No Apocalipse, eles acontecem às vezes.",
  "Quando ele chegar, você pode reagir de duas formas. Se estava na rua e ele te viu, corra para longe da base. Assim os zumbis não infestam o seu abrigo.",
  "Se estava dentro de casa, ou de outra construção, fique escondido e espere ele ir embora. Ele precisa te achar primeiro.",
  "Então, ouviu o aviso no rádio? Fique dentro de casa, em silêncio e com tudo trancado. E espere passar."
];
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: ["Item_Radio"],
  OFF: 1.3,
  T: [0.0, 8.48, 18.82, 27.28, 36.93, 49.01, 58.95, 65.36, 75.18, 81.27, 90.49, 100.73, 113.12, 122.07], END: 129.46,
  scenes: TXT.map((_, i) => i === 0 || i === TXT.length - 1 ? { at: i } : { at: i, lab: LAB }),
  titles: [
    { i: 0, a: "Você ouve.", b: "Eles também.", aSize: 110, size: 128 },
    { i: 1, a: "Evento", b: "do jogo", col: 'yellow', aSize: 110, size: 128 },
    { i: 2, a: "Sorteado:", b: "noite 6 a 9", col: 'yellow', aSize: 110, size: 128 },
    { i: 3, a: "De dia:", b: "9h às 18h", col: 'yellow', aSize: 110, size: 128 },
    { i: 4, a: "O rádio", b: "avisa", col: 'green', aSize: 110, size: 128 },
    { i: 5, a: "Não dá pra", b: "ver nem atirar", aSize: 100, size: 118 },
    { i: 6, a: "Procura", b: "um jogador", aSize: 110, size: 128 },
    { i: 7, a: "O som", b: "chega longe", aSize: 110, size: 128 },
    { i: 8, a: "Te viu?", b: "Te segue", aSize: 110, size: 128 },
    { i: 9, a: "Ele vai.", b: "Eles ficam.", aSize: 110, size: 128 },
    { i: 10, a: "Outros", b: "eventos", col: 'yellow', aSize: 110, size: 128 },
    { i: 11, a: "Te viu na rua:", b: "corra longe", aSize: 100, size: 120 },
    { i: 12, a: "Dentro de casa:", b: "fique escondido", col: 'green', aSize: 96, size: 112 },
    { i: 13, a: "Dentro de casa,", b: "quieto", col: 'green', aSize: 96, size: 128 }
  ],
  extras(H) {
    const { F, C, M, el } = H;
    const DUR = () => Math.round(window.__DUR * 30);
    const P = (i, k) => Math.round(C(i) + k * ((i + 1 < F.length ? C(i + 1) : DUR()) - C(i)));
    const W = (i, frag, from = 0) => { const p = TXT[i].indexOf(frag, from); return P(i, Math.max(0, p) / TXT[i].length); };
    const Y = '#ffb020', RD = '#ff3d55', G = '#8fe04a', B = '#efe5cf', DIM = '#7a7a6a';
    let n = 0; const nid = p => 'k31' + p + (n++);
    // um elemento por vez: cada chip entra na palavra e sai quando o próximo entra (ou no fim da frase)
    const tag = (k, txt, col, at, end, top = 1560, fs = 46) => { const id = H.chip(k, txt, at, `left:0;right:0;margin:0 auto;width:max-content;max-width:960px;text-align:center;top:${top}px;color:${col};font:800 ${fs}px/1.15 var(--mono);padding:18px 30px;border-color:${col}`); if (end != null) M.hide('#' + id, end); return id; };
    const seq = (k, lista, top = 1560, fs = 46) => lista.forEach(([txt, col, at, end]) => tag(k, txt, col, at, end, top, fs));
    el('style', null, `.cal{position:absolute;left:60px;width:960px;display:grid;grid-template-columns:repeat(9,1fr);gap:10px}
      .cal b{height:96px;border-radius:10px;border:3px solid #4a4a3e;background:#1b1b17;color:#6a6a5a;font:800 40px/96px var(--mono);text-align:center}
      .cal b.on{background:#ffb020;border-color:#ffb020;color:#0d0b0b}
      .rel{position:absolute;left:60px;width:960px;height:56px;background:#1b1b17;border:3px solid #4a4a3e;border-radius:10px;overflow:hidden}
      .rel i{position:absolute;top:0;bottom:0;background:${Y};transform-origin:left}
      .dist{position:absolute;left:60px;width:960px;box-sizing:border-box;background:rgba(14,14,12,.82);border:2px solid #6a6a5a;border-radius:12px;padding:16px 22px;font:800 32px/1.2 var(--mono);color:${B}}
      .dist .tr{height:34px;background:#2a2a24;border-radius:7px;overflow:hidden;margin-top:12px}.dist .tr i{display:block;height:100%;transform-origin:left;background:${RD}}
      .dist .lb{display:flex;justify-content:space-between;margin-top:8px;font-size:28px;color:${DIM}}`, document.head);

    // 0 — gancho: o nome do evento, depois o alcance
    seq(0, [["HELICÓPTERO", RD, W(0, 'helicóptero'), W(0, 'todo zumbi')], ["TODO ZUMBI OUVE", Y, W(0, 'todo zumbi'), null]]);
    // 1 — o que é: evento do jogo → opção → as 4 frequências (uma por vez) → Apocalipse
    seq(1, [["EVENTO DO JOGO", B, W(1, 'Isso'), W(1, 'Nas opções')], ["OPÇÃO: HELICÓPTERO", Y, W(1, 'Nas opções'), W(1, 'nunca')],
      ["NUNCA", DIM, W(1, 'nunca'), W(1, 'uma vez')], ["UMA VEZ", G, W(1, 'uma vez'), W(1, 'às vezes')], ["ÀS VEZES", Y, W(1, 'às vezes'), W(1, 'frequentemente')],
      ["FREQUENTEMENTE", RD, W(1, 'frequentemente'), W(1, 'No modo')], ["APOCALIPSE = UMA VEZ", G, W(1, 'No modo'), null]]);
    // 2 — quando: sorteado no início → noites 1–9, com 6 a 9 acendendo uma a uma
    tag(2, "SORTEADO NO INÍCIO DO MUNDO", Y, W(2, 'sorteado'), W(2, 'Ele cai'), 1300, 40);
    { const id = nid('cal'); const e = el('div', 'cal', Array.from({ length: 9 }, (_, i) => `<b id="${id}_${i}">${i + 1}</b>`).join(''), H.sc(2), 'top:1380px'); e.id = id;
      M.enter('#' + id, { at: W(2, 'entre'), frames: 9, ease: 'snapSettle', from: { y: 30, opacity: 0 } });
      const marca = [[5, W(2, 'sexta')], [6, W(2, 'sexta') + 10], [7, W(2, 'nona') - 8], [8, W(2, 'nona')]];
      marca.forEach(([i, at]) => { const t = document.getElementById(`${id}_${i}`); t.style.background = Y; t.style.borderColor = Y; t.style.color = '#0d0b0b'; M.kf('#' + id + '_' + i, 'scale', [[at - 1, .6], [at + 3, 1.18, 'crashIn'], [at + 10, 1, 'softLand']]); M.kf('#' + id + '_' + i, 'opacity', [[at - 2, .15], [at, 1]]); });
      tag(2, "NOITE 6 · 7 · 8 · 9", Y, W(2, 'sexta'), null, 1530, 42); }
    // 3 — janela do dia: régua de 24 h com 9h–18h; depois a duração
    { const id = nid('rel'); const e = el('div', 'rel', `<i id="${id}f" style="left:${9 / 24 * 100}%;width:${9 / 24 * 100}%"></i>`, H.sc(3), 'top:1400px'); e.id = id;
      M.enter('#' + id, { at: P(3, .05), frames: 9, ease: 'snapSettle', from: { y: 30, opacity: 0 } });
      M.kf('#' + id + 'f', 'scaleX', [[W(3, 'nove'), 0], [W(3, 'nove') + 26, 1, 'softInOut']]);
      seq(3, [["9H", Y, W(3, 'nove'), W(3, 'seis')], ["18H", Y, W(3, 'seis'), W(3, 'E o helicóptero')], ["NO AR: 1 A 4 HORAS", RD, W(3, 'uma a quatro'), null]], 1490, 46); }
    // 4 — rádio: ícone + previsão → atividade aérea
    H.item(4, 'Item_Radio', 'RÁDIO', W(4, 'Depois'), { left: 445, top: 1180, size: 190 });
    seq(4, [["PREVISÃO DO TEMPO", B, W(4, 'previsão'), W(4, 'atividade')], ["ATIVIDADE AÉREA", RD, W(4, 'atividade'), W(4, 'Mas nem')], ["NEM TODO RÁDIO PEGA", Y, W(4, 'Mas nem'), W(4, 'e ela muda')], ["MUDA EM CADA MAPA", B, W(4, 'e ela muda'), null]], 1440, 44);
    // 5 — invisível e intocável
    seq(5, [["NUNCA SE VÊ", RD, W(5, 'nunca vê'), W(5, 'nem adianta')], ["NÃO DÁ PRA ATIRAR", RD, W(5, 'atirar'), W(5, 'o jogo avisa que')],
      ["\"VOCÊ NÃO PODE ATIRAR NO HELICÓPTERO.\"", B, W(5, 'você não pode'), null]], 1560, 40);
    // 6 — procura um jogador num raio grande
    seq(6, [["O BARULHO", Y, W(6, 'barulho'), W(6, 'procura')], ["PROCURA UM JOGADOR", RD, W(6, 'procura'), W(6, 'raio')], ["RAIO GRANDE", RD, W(6, 'raio'), null]]);
    // 7 — alcance: medidor de distância cresce junto com o anel de som (3D)
    { const id = nid('dist'), bar = nid('db'); const e = el('div', 'dist', `SOM NA REGIÃO<div class="tr"><i id="${bar}" style="width:100%"></i></div><div class="lb"><span>PERTO</span><span>LONGE</span></div>`, H.sc(7), 'top:1300px'); e.id = id;
      M.enter('#' + id, { at: W(7, 'O som'), frames: 9, ease: 'snapSettle', from: { y: 30, opacity: 0 } });
      M.kf('#' + bar, 'scaleX', [[W(7, 'O som'), 0], [W(7, 'Zumbis') - 4, .5, 'softInOut'], [P(7, .96), 1, 'softInOut']]);
      seq(7, [["FEITO PARA CHEGAR LONGE", Y, W(7, 'foi feito'), W(7, 'Zumbis')], ["ZUMBI DE LONGE TAMBÉM VEM", RD, W(7, 'Zumbis'), null]], 1500, 40); }
    // 8 — te viu → te segue → a horda junto
    seq(8, [["ELE TE VÊ", RD, W(8, 'Se ele'), W(8, 'passa')], ["ELE TE SEGUE", RD, W(8, 'passa'), W(8, 'E o barulho')], ["O BARULHO VAI JUNTO", Y, W(8, 'E o barulho'), W(8, 'A horda')], ["A HORDA TAMBÉM", RD, W(8, 'A horda'), null]]);
    // 9 — depois: ele vai, eles ficam, base cercada
    seq(9, [["HELICÓPTERO FOI EMBORA", B, W(9, 'vai embora'), W(9, 'mas os zumbis')], ["OS ZUMBIS FICAM", RD, W(9, 'mas os zumbis'), W(9, 'A região')], ["BASE CERCADA", RD, W(9, 'base'), null]], 1560, 44);
    // 10 — outros eventos
    seq(10, [["NÃO É O ÚNICO", B, W(10, 'não é'), W(10, 'Os metaeventos')], ["METAEVENTO", Y, W(10, 'metaeventos'), W(10, 'tiros')], ["TIROS AO LONGE", B, W(10, 'tiros'), W(10, 'No Apocalipse')], ["APOCALIPSE: ÀS VEZES", Y, W(10, 'No Apocalipse'), null]], 1560, 44);
    // 11 — dica: duas formas de reagir → na rua e ele te viu → corra longe da base
    seq(11, [["DUAS FORMAS DE REAGIR", Y, W(11, 'Quando'), W(11, 'Se estava')], ["NA RUA E ELE TE VIU", RD, W(11, 'Se estava'), W(11, 'corra')], ["CORRA LONGE DA BASE", G, W(11, 'corra'), W(11, 'Assim')], ["BASE SEM ZUMBIS", G, W(11, 'Assim'), null]], 1440, 44);
    // 12 — dica: dentro de casa ou construção → escondido → espere → ele precisa te achar
    seq(12, [["DENTRO DE CASA", B, W(12, 'Se estava'), W(12, 'fique')], ["FIQUE ESCONDIDO", G, W(12, 'fique'), W(12, 'espere')], ["ESPERE ELE IR EMBORA", G, W(12, 'espere'), W(12, 'Ele precisa')], ["ELE PRECISA TE ACHAR", Y, W(12, 'Ele precisa'), null]], 1440, 44);
    // 13 — o que fazer: um por vez
    H.item(13, 'Item_Radio', 'AVISO', W(13, 'ouviu'), { left: 445, top: 1180, size: 190 });
    seq(13, [["DENTRO DE CASA", G, W(13, 'dentro'), W(13, 'em silêncio')], ["EM SILÊNCIO", G, W(13, 'em silêncio'), W(13, 'trancado')], ["TUDO TRANCADO", G, W(13, 'trancado'), W(13, 'E espere')], ["ESPERE PASSAR", G, W(13, 'E espere'), null]], 1440, 46);
  }
};
