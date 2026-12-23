// EP 62 — Flexão não dá fôlego (B42.22). Roteiro: roteiros/ep62-exercicio-certo.md (revisado 22/12).
// Fatos (info-validada): exe-xp-repeticao, exe-folego-repeticao, perk-textos, xp-barra-nivel, exe-forca-por-folego, fad-exercicio-atraso, exe-regioes, exe-textos-distensao, exe-onde-treinar.
// Modais só pelo kit H.modal (Q.bloco): entram na palavra (PAL da voz) e saem quando a fala seguinte começa.
const LAB = 'PROJECT ZOMBOID · <b>ACADEMIA</b>';
const TXT = [
  "Você fez flexão atrás de flexão para ganhar fôlego. Não ganhou nada. Por quê?",
  "Porque são duas habilidades. Força aumenta seu golpe e o peso que carrega. Aptidão Física cuida do fôlego: você cansa mais devagar.",
  "É que a flexão só treina Força. Cada uma vale seis de XP de base, a experiência que sobe o nível.",
  "Então, para ganhar fôlego, faça agachamento. Cada um dá quatro de XP de Aptidão Física.",
  "Abra a aba Saúde e clique em Exercitar-se. Ali, escolha o exercício.",
  "E se você achar um Haltere, um peso de mão? No Desenvolvimento com Halteres, cada repetição vale sete vírgula dois. É XP de Força, mas cansa mais.",
  "Gastando o mesmo fôlego, a flexão rende mais Força que o Haltere.",
  "Mas o treino dá Distensão Muscular: uma dor que só começa doze horas de jogo depois.",
  "No dia seguinte, o agachamento dói nas pernas. A flexão dói nos braços e no peito.",
  "Com a perna doendo, você anda mais devagar. Com o braço doendo, luta pior. Vai sair amanhã? Hoje, treine menos.",
  "Resumindo: faça flexão para Força, agachamento para fôlego. Qual você faz? Manda pra quem só faz flexão."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // roupa de treino do jogo (P20), com suor, sujeira e sangue do próprio jogo (pedido do EP61: roupa do episódio, gasta)
  visual: { itens: ['Tshirt_Sport', 'Shorts_LongSport_Red', 'Socks_Ankle_White', 'Shoes_BlueTrainers', 'Hat_Sweatband'],
    gasto: { sangue: { chest: .35, larmr: .5, handr: .6, handl: .35, llegl: .3 }, sujeira: .55 } },
  vivo: { cor: 1.2, contraste: 1.06, brilho: 1.32 },
  sfxDaCena: true,
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [0.9, 1.0, 0.7, 0.7, 2.6, 0.7, 0.7, 0.7, 0.8, 1.0, 1.0],
  T: [0.0, 5.53, 14.65, 21.26, 27.03, 33.69, 43.51, 48.17, 53.73, 59.15, 67.06], END: 74.93,
  PAL: [[0, 0.28, 0.56, 1.12, 1.42, 1.64, 2.14, 2.32, 2.54, 3.4, 3.54, 3.78, 4.62, 4.62], [0.25, 0.55, 0.79, 1.11, 2.29, 2.69, 3.15, 3.31, 3.71, 3.95, 4.05, 4.29, 4.45, 5.29, 5.65, 6.01, 6.43, 6.55, 7.37, 7.55, 7.97, 8.17], [0.41, 0.47, 0.55, 0.59, 1.01, 1.17, 1.43, 2.31, 2.47, 2.73, 3.06, 3.37, 3.55, 3.89, 4.11, 4.71, 4.77, 5.17, 5.39, 5.57, 5.65], [0.26, 0.96, 1.02, 1.22, 2.04, 2.16, 3.12, 3.26, 3.52, 3.76, 4.08, 4.28, 4.6, 4.82, 5.14], [0.31, 0.62, 0.67, 0.87, 1.31, 1.63, 1.85, 2.09, 3.31, 3.93, 4.17, 4.25], [0, 0.51, 0.53, 0.75, 1.05, 1.32, 1.85, 1.93, 2.13, 2.29, 2.89, 2.95, 3.61, 4.01, 4.39, 4.61, 5.17, 5.49, 5.81, 6.44, 6.81, 6.97, 7.17, 7.45, 8.11, 8.19, 8.59], [0.21, 0.77, 0.91, 1.03, 1.83, 1.85, 2.27, 2.59, 2.77, 3.15, 3.31, 3.31], [0.21, 0.55, 0.67, 0.95, 1.21, 1.75, 2.61, 2.77, 3.03, 3.19, 3.31, 3.81, 4.11, 4.39, 4.57, 4.79], [0.33, 0.47, 0.61, 1.31, 1.37, 1.79, 2.15, 2.27, 3.05, 3.19, 3.67, 3.91, 3.99, 4.49, 4.63, 4.71], [0.23, 0.49, 0.57, 0.83, 1.39, 1.55, 1.73, 1.97, 2.73, 2.83, 2.89, 3.23, 3.81, 4.13, 4.79, 4.89, 5.05, 5.83, 6.31, 6.55], [0.38, 1.22, 1.48, 1.94, 2.12, 2.88, 3.38, 3.62, 4.34, 4.44, 4.66, 5.38, 5.68, 5.74, 5.9, 6.04, 6.34]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'MUITA FLEXÃO', b: 'SEM FÔLEGO', col: 'red', size: 100 },
    { i: 1, a: 'SÃO DUAS', b: 'HABILIDADES', col: 'yellow', size: 96 },
    { i: 2, a: 'FLEXÃO TREINA', b: 'SÓ A FORÇA', col: 'yellow', size: 92 },
    { i: 3, a: 'QUER FÔLEGO?', b: 'AGACHE', col: 'green', size: 100 },
    { i: 4, a: 'ONDE TREINAR', b: 'NA ABA SAÚDE', col: 'green', size: 96 },
    { i: 5, a: 'E O HALTERE?', b: 'DÁ MAIS FORÇA', col: 'yellow', size: 92 },
    { i: 6, a: 'MESMO FÔLEGO', b: 'FLEXÃO GANHA', col: 'green', size: 96 },
    { i: 7, a: 'DEPOIS DO TREINO', b: 'A DOR VEM', col: 'red', size: 96 },
    { i: 8, a: 'NO DIA SEGUINTE', b: 'ONDE DÓI', col: 'red', size: 92 },
    { i: 9, a: 'COM DOR', b: 'VOCÊ PIORA', col: 'red', size: 100 },
    { i: 10, a: 'QUAL VOCÊ FAZ?', b: 'MANDA PRO AMIGO', col: 'green', size: 80 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const HAL = 'Item_Dumbbell', FOL = 'Status_DifficultyBreathing', DOR = 'Mood_Pained';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.lados || p.lista || [p])[0]; if (c0.at != null) { if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; } return Q.bloco(k, h, linhas); };
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };

    // modais (Bruno 23/12: refinamento): cartões na largura toda, número grande, a caixa cresce a cada palavra (cresce)
    tira(0, b(0, { n: FOL, titulo: 'FLEXÕES', cor: R, at: na(0, 'nada') }, [{ conta: [{ n: FOL, lab: 'APTIDÃO FÍSICA', de: 0, ate: 0, fmt: () => '+0', cor: R, at: na(0, 'nada'), derivado: 'a fala diz que não ganhou nada (exe-xp-repeticao)' }] }]));
    tira(1, b(1, { n: HAL, titulo: 'DUAS HABILIDADES', cor: A, at: na(1, 'Força') }, [{ cel: [
      { n: HAL, lab: 'FORÇA', val: 'GOLPE + CARGA', cor: A, borda: A, at: na(1, 'Força') },
      { n: FOL, lab: 'APTIDÃO FÍSICA', val: 'CANSA DEVAGAR', cor: B, at: na(1, 'Aptidão') }], max: 369 }]));
    tira(2, b(2, { n: HAL, titulo: 'FLEXÕES: SÓ FORÇA', cor: A, at: na(2, 'flexão'), cresce: true }, [{ conta: [{ n: HAL, lab: 'XP BASE DE FORÇA', de: 0, ate: 6, cor: V, at: na(2, 'seis') }] }, { frase: 'XP SOBE O NÍVEL', cor: B, at: na(2, 'experiência') }]));
    tira(3, b(3, { n: FOL, titulo: 'AGACHAMENTOS: FÔLEGO', cor: V, at: na(3, 'fôlego'), cresce: true }, [{ conta: [{ n: FOL, lab: 'XP BASE DE APTIDÃO', de: 0, ate: 4, cor: V, at: na(3, 'quatro') }] }, { frase: 'SOBE APTIDÃO FÍSICA', cor: B, at: na(3, 'Aptidão') }]));
    // T4: réplica das telas do jogo (referencias/telas-do-jogo/aba-saude-ok.png e janela-exercicio-en.png; textos PTBR 42.22):
    // em "Saúde" a aba Saúde com o botão; em "Exercitar-se" o botão acende e abre a janela; em "escolha" marca Flexões
    const { el, M } = H;
    el('style', null, `
      .hp{position:absolute;left:156px;top:690px;width:480px;height:540px;transform:scale(1.6);transform-origin:0 0;background:#080808;border:1px solid #5a5a5a;font-family:'Noto Sans','DejaVu Sans',Arial,sans-serif;color:#fff}
      .hp .tb{height:26px;border-bottom:1px solid #333;position:relative}
      .hp .tb i{position:absolute;top:4px;width:16px;height:16px;border:1.5px solid #ddd;border-radius:50%;font:700 11px/16px Arial;text-align:center;font-style:normal;color:#ddd}
      .hp .tabs{display:flex;height:28px;border-bottom:1px solid #444}
      .hp .tabs span{padding:0 9px;font-size:13px;line-height:28px;color:#ddd;border-right:1px solid #333}
      .hp .tabs .on{background:#3a3a3a;color:#fff}
      .hp .ex{position:absolute;left:227px;top:62px;width:139px;height:27px;border:1.5px solid #ddd;font:400 16px/27px 'Noto Sans','DejaVu Sans',Arial;text-align:center}
      .hp .lb{position:absolute;left:227px;font-size:16px;font-weight:400}
      .hp .pt{position:absolute;left:227px;width:214px;background:#2c2c2c;padding:4px 6px 6px;font-size:14px;font-weight:600}
      .hp .pt div{color:#e0405a;padding-left:16px}
      .hp .ft{position:absolute;left:10px;bottom:12px;font-size:14px;color:#ddd}
      .ex2{position:absolute;left:14px;top:990px;width:392px;height:220px;transform:scale(2.68);transform-origin:0 0;background:#0d0d0d;border:1px solid #5a5a5a;font-family:'Noto Sans','DejaVu Sans',Arial,sans-serif;color:#fff;font-size:9.6px;line-height:11px}
      .ex2 *{position:absolute;white-space:nowrap}
      .ex2 h{left:0;right:0;top:8px;text-align:center;font:600 11px/13px 'Noto Sans',Arial}
      .ex2 .r{left:7px;width:8px;height:8px;border:1px solid #ddd;border-radius:50%}
      .ex2 .o{left:21px}
      .ex2 .off{color:#6c6c6c;border-color:#555}
      .ex2 .sel{background:#2fe52f;box-shadow:inset 0 0 0 1.5px #0d0d0d}
      .ex2 .bt{height:16px;border:1px solid #ccc;text-align:center;line-height:16px}
      .ex2 .dt{left:196px;top:28px;width:190px;white-space:normal}`, document.head);
    const BX = 3, BY = 70, SC = 1.39;
    const BODY = `<svg width="${124 * SC}" height="${300 * SC}" viewBox="0 0 124 300" style="position:absolute;left:${BX}px;top:${BY}px"><path d="M57.3 2.0 62.5 2.0 65.9 2.5 67.6 3.5 69.0 4.5 70.0 5.7 70.8 6.9 71.5 8.2 71.8 10.4 71.8 13.4 72.3 15.4 73.3 16.4 73.8 19.1 73.8 23.7 73.0 26.9 71.5 28.9 70.8 31.1 70.8 33.7 70.5 35.5 70.0 36.3 69.8 38.2 70.0 41.1 70.5 43.1 71.7 44.4 73.7 46.0 76.7 47.8 79.6 49.3 82.4 50.5 84.3 51.0 85.5 51.0 86.9 51.3 88.6 51.9 90.8 53.4 93.2 55.8 95.1 58.0 96.2 59.8 96.8 61.3 96.8 62.5 97.0 63.5 97.5 64.3 97.8 69.6 97.8 79.2 97.5 84.5 97.0 85.3 96.8 86.1 96.8 86.7 97.0 87.5 97.5 88.3 97.8 92.8 97.8 101.0 98.0 105.5 98.5 106.3 98.8 107.3 98.8 108.5 99.3 110.5 100.3 113.3 100.8 117.6 100.8 123.2 101.0 126.5 101.5 127.3 101.8 130.1 101.8 134.7 102.0 137.4 102.5 138.4 102.8 139.4 102.8 140.4 103.0 141.4 103.5 142.4 103.8 143.1 103.8 143.7 104.0 144.2 104.5 144.8 106.0 145.5 108.3 146.5 111.6 149.2 115.7 153.6 117.8 156.4 117.8 157.4 117.6 158.2 117.2 158.6 116.0 158.8 113.8 158.8 112.5 159.1 112.0 159.6 111.8 160.4 111.8 161.4 112.3 163.4 113.3 166.4 113.8 168.9 113.8 170.9 113.5 172.4 112.8 173.4 112.1 174.1 111.4 174.6 109.5 174.8 106.3 174.8 103.9 174.5 102.1 173.8 100.7 173.0 99.7 172.0 98.9 170.9 98.3 169.6 98.0 168.4 98.0 167.4 97.8 166.4 97.2 165.4 96.8 163.9 96.2 161.9 95.8 160.4 95.2 159.4 94.5 155.9 93.5 149.9 92.0 144.6 90.0 140.2 89.0 137.7 89.0 137.1 88.2 134.9 86.8 130.9 86.0 128.4 86.0 127.3 85.5 125.6 84.5 123.2 84.0 117.2 84.0 107.6 83.8 102.3 83.2 101.5 83.0 99.6 82.8 96.9 82.6 95.5 82.2 95.5 81.5 96.8 80.3 99.5 79.8 104.8 79.8 113.0 80.3 118.2 81.3 120.6 81.8 122.3 81.8 123.5 82.5 125.7 84.0 129.1 84.8 131.9 84.8 133.9 85.0 135.4 85.5 136.4 85.8 137.9 85.8 139.9 86.0 141.4 86.5 142.4 86.8 153.1 86.8 173.7 86.5 184.4 86.0 185.4 85.8 187.6 85.8 191.2 85.5 193.4 85.0 194.4 84.8 195.9 84.8 197.9 83.8 201.7 81.8 207.1 80.8 212.6 80.8 218.2 81.3 222.4 82.3 225.4 82.8 231.4 82.8 240.4 82.5 245.4 82.0 246.4 81.8 247.4 81.8 248.4 81.3 250.2 80.3 252.6 79.8 254.4 79.8 255.4 79.5 256.4 79.0 257.4 78.8 258.9 78.8 260.9 78.5 262.4 78.0 263.4 77.8 265.4 77.8 268.4 78.3 271.2 79.3 273.6 79.6 276.6 79.4 280.1 79.6 282.6 80.4 284.1 80.8 285.1 80.8 285.7 81.3 286.4 82.3 287.4 82.8 288.9 82.8 290.9 82.6 292.2 82.2 292.6 78.0 292.8 69.8 292.8 65.1 292.1 63.7 290.7 63.0 287.7 63.0 283.1 63.2 280.4 63.8 279.4 64.0 276.9 64.0 272.9 64.5 269.6 65.5 267.2 66.0 264.4 66.0 261.4 65.8 259.4 65.2 258.4 65.0 256.4 65.0 253.4 64.8 251.4 64.2 250.4 64.0 248.2 64.0 244.6 63.8 242.4 63.2 241.4 63.0 237.2 63.0 229.6 63.2 225.4 63.8 224.4 64.0 223.4 64.0 222.4 64.5 220.6 65.5 218.2 66.0 216.4 66.0 215.4 65.5 213.6 64.5 211.2 64.0 208.7 64.0 206.1 63.8 204.4 63.2 203.4 63.0 201.9 63.0 199.9 62.8 198.4 62.2 197.4 62.0 196.2 62.0 194.6 61.8 193.4 61.2 192.4 61.0 190.9 61.0 188.9 60.8 187.6 60.4 187.2 59.9 187.2 59.1 187.6 58.8 188.9 58.8 190.9 58.5 192.4 58.0 193.4 57.8 194.6 57.8 196.2 57.5 197.4 57.0 198.4 56.8 199.9 56.8 201.9 56.5 203.4 56.0 204.4 55.8 206.1 55.8 208.7 55.3 211.2 54.3 213.6 53.8 215.4 53.8 216.4 54.0 217.4 54.5 218.4 54.8 219.1 54.8 219.7 55.0 220.4 55.5 221.4 55.8 222.4 55.8 223.4 56.0 224.4 56.5 225.4 56.8 229.6 56.8 237.2 56.5 241.4 56.0 242.4 55.8 244.6 55.8 248.2 55.5 250.4 55.0 251.4 54.8 253.4 54.8 256.4 54.5 258.4 54.0 259.4 53.8 261.4 53.8 264.4 54.3 267.2 55.3 269.6 55.8 272.9 55.8 276.9 56.0 279.4 56.5 280.4 56.8 283.1 56.8 287.7 56.1 290.7 54.7 292.1 50.0 292.8 41.8 292.8 37.6 292.6 37.2 292.2 37.0 290.9 37.0 288.9 37.5 287.4 38.5 286.4 39.0 285.7 39.0 285.1 39.4 284.1 40.1 282.6 40.4 280.1 40.1 276.6 40.5 273.6 41.5 271.2 42.0 268.4 42.0 265.4 41.8 263.4 41.2 262.4 41.0 260.9 41.0 258.9 40.8 257.4 40.2 256.4 40.0 255.4 40.0 254.4 39.8 253.4 39.2 252.4 39.0 251.7 39.0 251.1 38.8 250.4 38.2 249.4 38.0 248.4 38.0 247.4 37.8 246.4 37.2 245.4 37.0 240.4 37.0 231.4 37.5 225.4 38.5 222.4 39.0 218.2 39.0 212.6 38.0 207.1 36.0 201.7 35.0 197.9 35.0 195.9 34.8 194.4 34.2 193.4 34.0 191.2 34.0 187.6 33.8 185.4 33.2 184.4 33.0 173.7 33.0 153.1 33.2 142.4 33.8 141.4 34.0 139.9 34.0 137.9 34.2 136.4 34.8 135.4 35.0 133.9 35.0 131.9 35.8 129.1 37.2 125.7 38.0 123.5 38.0 122.3 38.5 120.6 39.5 118.2 40.0 113.0 40.0 104.8 39.5 99.5 38.3 96.8 37.6 95.5 37.2 95.5 37.0 96.9 36.8 99.6 36.5 101.5 36.0 102.3 35.8 107.6 35.8 117.2 35.3 123.2 34.3 125.6 33.8 127.3 33.8 128.4 33.5 129.4 33.0 130.4 32.3 132.6 31.3 136.2 29.8 140.2 27.8 144.6 26.3 149.9 25.3 155.9 24.6 159.4 24.1 160.4 23.8 161.1 23.8 161.7 23.3 163.2 22.3 165.6 21.8 167.4 21.8 168.4 21.5 169.6 20.8 170.9 20.0 172.0 19.0 173.0 17.6 173.8 15.9 174.5 13.3 174.7 9.9 174.6 7.6 173.9 6.5 172.6 6.0 170.9 6.0 168.9 6.2 167.4 6.8 166.4 7.2 164.4 7.8 161.4 7.8 159.6 7.2 159.1 6.0 158.8 3.8 158.8 2.6 158.6 2.2 158.2 2.0 157.4 2.0 156.4 2.3 155.4 2.9 154.4 5.0 152.2 8.4 148.8 11.4 146.5 13.8 145.5 15.2 144.8 15.8 144.2 16.0 143.7 16.0 143.1 16.2 142.4 16.8 141.4 17.0 140.4 17.0 139.4 17.2 138.4 17.8 137.4 18.0 134.7 18.0 130.1 18.2 127.3 18.8 126.5 19.0 123.2 19.0 117.6 19.2 114.3 19.8 113.5 20.0 112.5 20.0 111.3 20.5 109.3 21.5 106.5 22.0 101.0 22.0 92.8 22.2 88.3 22.8 87.5 23.0 86.7 23.0 86.1 22.8 85.3 22.2 84.5 22.0 79.2 22.0 69.6 22.2 64.3 22.8 63.5 23.0 62.5 23.0 61.3 23.6 59.8 24.6 58.0 26.4 55.8 28.9 53.4 32.4 51.7 36.8 50.5 40.9 49.0 44.6 46.8 47.3 45.0 49.0 43.3 49.8 41.1 50.0 38.2 49.8 36.3 49.2 35.5 49.0 33.7 49.0 31.1 48.2 28.9 46.8 26.9 46.0 23.7 46.0 19.1 46.5 16.4 47.5 15.4 48.0 13.4 48.0 10.4 48.3 8.2 48.9 6.9 49.7 5.7 50.7 4.5 52.0 3.5 53.7 2.7 54.6 2.2 54.7 2.0Z" fill="#0c0c0c" stroke="#f4f4f4" stroke-width=".9" stroke-linejoin="round"/></svg>`;
    const sa = fr(4, 0) + 4, ex = na(4, 'Exercitar-se'), es = na(4, 'Ali') + 6, ok = Math.min(es + 70, fr(5, 0) - 45), fim = ok + 7;
    el('div', null, '', H.sc(4), 'position:absolute;left:0;top:420px;width:1080px;height:1500px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.55) 180px)').id = 'e62veu';
    M.hide('#e62veu', 0); M.show('#e62veu', sa); M.kf('#e62veu', 'opacity', [[sa, 0], [sa + 16, 1], [fim - 4, 1], [fim + 14, 0]]); M.hide('#e62veu', fim + 14);
    const hp = el('div', 'hp', `<div class="tb"><i style="left:6px">×</i><i style="left:28px">i</i></div><div class="tabs"><span>Informações</span><span>Habilidades</span><span class="on">Saúde</span><span>Proteção</span><span>Temperatura</span></div>${BODY}
      <div style="position:absolute;left:180px;top:95px;width:24px;height:236px;background:linear-gradient(#fff,#d8d8d8 30%,#6a6a6a 70%,#141414);border:1px solid #555"></div>
      <svg width="36" height="33" viewBox="0 0 26 24" style="position:absolute;left:174px;top:341px"><path d="M13 22 C2 14 0 8 4 4 C8 0 12 3 13 6 C14 3 18 0 22 4 C26 8 24 14 13 22 Z" fill="#9a3f74" stroke="#e7a6c8" stroke-width="1.3"/></svg>
      <div class="ex">Exercitar-se</div><div class="lb" style="top:104px">Estado Geral do Corpo</div><div class="lb" style="top:126px;color:#ff9fae">OK</div>
      <div class="ex" id="e62bt" style="background:#2f7d2f">Exercitar-se</div>
      <div class="ft">Clique com o botão direito para exibir o menu Tratamento</div>`, H.sc(4)); hp.id = 'e62hp';
    M.enter('#e62hp', { at: sa, frames: 10, ease: 'snapSettle', from: { y: 90 } }); M.kf('#e62hp', 'opacity', [[sa, 0], [sa + 16, 1], [ex + 10, 1], [ex + 20, 0]]);   // some junto com a entrada da janela: sem estalo de brilho M.hide('#e62bt', 0); M.show('#e62bt', ex - 4); M.hide('#e62hp', ex + 20);
    const op = [['Agachamentos'], ['Flexões'], ['Abdominais'], ['Burpees'], ['Rosca com Barra (Requer Barra de Pesos)', 1], ['Desenvolvimento com Halteres (Requer Haltere)', 1], ['Rosca de Bíceps (Requer Haltere)', 1]];
    const jan = el('div', 'ex2', `<h>Exercitar-se</h>${op.map(([n, off], k) => `<i class="r${off ? ' off' : ''}" style="top:${37 + k * 14}px"></i><span class="o${off ? ' off' : ''}" style="top:${37 + k * 14}px">${n}</span>`).join('')}
      <i id="e62lin" style="left:3px;top:33px;width:172px;height:16px;background:rgba(143,224,74,.28);border:1px solid #8fe04a"></i><i class="r sel" id="e62sel" style="top:37px"></i>
      <div class="dt" id="e62dt">Melhoram a aptidão física quando feitos regularmente.<br>Causa dores musculares nas pernas, reduzindo a velocidade de movimento.</div>
      <div style="left:7px;top:141px;width:105px;height:12px;border:1px solid #aaa;text-align:center;line-height:12px"><i style="left:0;top:0;width:6px;height:12px;background:#1f8f1f"></i>Regularidade</div>
      <span style="left:7px;top:158px">Tempo (minutos)</span><div class="bt" style="left:7px;top:171px;width:22px">10</div><div class="bt" style="left:32px;top:171px;width:16px">+</div><div class="bt" style="left:51px;top:171px;width:16px">-</div>
      <div class="bt" id="e62ok" style="left:7px;top:196px;width:70px">Ok</div><div class="bt off" style="left:81px;top:196px;width:70px">Cancelar</div><div class="bt" style="left:314px;top:196px;width:70px">Fechar</div>`, H.sc(4)); jan.id = 'e62jan';
    M.hide('#e62jan', 0); M.enter('#e62jan', { at: ex + 10, frames: 8, ease: 'snapSettle', from: { y: 90, opacity: 0 } });
    ['#e62sel', '#e62dt', '#e62lin'].forEach(q => { M.hide(q, 0); M.show(q, es); });
    // cursor do jogo: vai ao botão e clica; vai à linha e marca; vai ao Ok e clica (a janela fecha e ele começa a agachar)
    const seta = '<svg width="70" height="96" viewBox="0 0 40 55"><path d="M2 2 L2 44 L13 34 L21 52 L28 49 L20 31 L36 31 Z" fill="#fff" stroke="#000" stroke-width="3"/></svg>';
    el('div', null, seta, H.sc(4), 'position:absolute;left:0;top:0').id = 'e62cur';
    const anel = (id, x, y, at) => { el('div', null, '', H.sc(4), `position:absolute;left:${x - 45}px;top:${y - 45}px;width:90px;height:90px;box-sizing:border-box;border:6px solid #8fe04a;border-radius:50%`).id = id;
      M.hide('#' + id, 0); M.show('#' + id, at); M.kf('#' + id, 'scale', [[at, .25], [at + 9, 1.3, 'softLand']]); M.kf('#' + id, 'opacity', [[at, 1], [at + 4, 1], [at + 10, 0]]); M.hide('#' + id, at + 11); };
    // pontos na tela: botão da aba (.hp: 276,1040 ×1,1) e linha/Ok da janela (.ex2: 30,1010 ×2,6)
    const BT = [156 + 296 * 1.6, 690 + 76 * 1.6], LN = [14 + 40 * 2.68, 990 + 42 * 2.68], OKB = [14 + 42 * 2.68, 990 + 204 * 2.68];
    M.cursor('#e62cur', { keys: [[sa, 1000, 1700, 1, 0], [ex - 4, BT[0], BT[1], 1, 0], [ex + 10, BT[0], BT[1], 1, 0], [es - 2, LN[0], LN[1], 1, 0], [ok - 18, LN[0], LN[1], 1, 0], [ok - 2, OKB[0], OKB[1], 1, 0]], ease: 'glide' });
    M.hide('#e62cur', 0); M.show('#e62cur', sa); M.hide('#e62cur', fim);
    anel('e62c1', BT[0], BT[1], ex - 4); anel('e62c2', LN[0], LN[1], es); anel('e62c3', OKB[0], OKB[1], ok);
    M.kf('#e62jan', 'opacity', [[fim, 1], [fim + 9, 0, 'softLand']]); M.hide('#e62jan', fim + 9);
    tira(5, b(5, { n: HAL, titulo: 'XP BASE DE FORÇA', cor: A, at: na(5, 'sete') }, [{ cel: [
      { n: HAL, lab: 'HALTERE', val: '7,2', de: 0, ate: 7.2, fmt: v => v.toFixed(1).replace('.', ','), fr: 8, cor: V, borda: V, at: na(5, 'sete') },
      { s: 'vs', at: na(5, 'sete') + 6 }, { n: HAL, lab: 'FLEXÕES', val: '6', cor: B, at: na(5, 'sete') + 8, derivado: 'dito na T2' }], max: 340 },
      { frase: 'CANSA MAIS', cor: R, at: na(5, 'cansa') }]));
    tira(6, b(6, { n: HAL, titulo: 'FORÇA PELO MESMO FÔLEGO', cor: V, at: na(6, 'flexão') }, [
      { barra: [[40, V, '']], rot: 'FLEXÃO', n: HAL, alt: 58, at: na(6, 'flexão') },
      { barra: [[37, B, ''], [3, 'transparent', '']], rot: 'HALTERE', n: HAL, alt: 58, at: na(6, 'Haltere') },
      { frase: 'FLEXÃO RENDE MAIS ✓', cor: V, fs: 44, at: na(6, 'Haltere') + 8 }]));
    tira(7, b(7, { n: DOR, titulo: 'DISTENSÃO MUSCULAR', cor: R, at: na(7, 'Distensão'), cresce: true }, [{ conta: [{ n: DOR, lab: 'A DOR COMEÇA EM', de: 0, ate: 12, un: 'H', cor: R, at: na(7, 'doze') }] }, { frase: 'NÃO DÓI NA HORA', cor: A, at: na(7, 'só') }]));
    tira(8, b(8, { n: DOR, titulo: 'ONDE DÓI', cor: R, at: na(8, 'pernas') }, [{ cel: [
      { n: DOR, lab: 'AGACHAMENTOS', val: 'PERNAS', cor: R, at: na(8, 'pernas') },
      { n: DOR, lab: 'FLEXÕES', val: 'BRAÇOS E PEITO', cor: R, at: na(8, 'braços') }] }]));
    tira(9, b(9, { n: DOR, titulo: 'DISTENSÃO', cor: R, at: na(9, 'devagar') }, [
      { cel: [{ n: DOR, lab: 'PERNAS', val: 'MAIS LENTO', cor: R, at: na(9, 'devagar') }, { n: DOR, lab: 'BRAÇOS', val: 'LUTA PIOR', cor: R, at: na(9, 'luta') }] },
      { frase: 'HOJE: TREINE MENOS', cor: V, at: na(9, 'menos') }]));
    b(10, { n: HAL, titulo: 'TREINE CERTO', cor: A, at: na(10, 'flexão') }, [{ lista: [{ n: HAL, txt: 'FLEXÕES: FORÇA', at: na(10, 'flexão') }, { n: FOL, txt: 'AGACHAMENTOS: FÔLEGO', at: na(10, 'agachamento') }] }]);
  },
};
