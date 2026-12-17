// EP 53 — Batata: uma vira até nove (B42.22). Roteiro: roteiros/ep53-plantar-batata.md (v5, tomadas aprovadas 17/12).
// Modais só pelo kit H.modal (Q.bloco): entram na palavra e saem por Q.esconde.
const LAB = 'PROJECT ZOMBOID · <b>HORTA</b>';
const TXT = [
  "Uma batata na terra pode virar nove.",
  "Não precisa de semente: a própria batata vai pra terra.",
  "Só inteira: podre, cozida ou queimada não serve.",
  "Cada quadrado gasta uma.",
  "Mas olha o mês: fevereiro a abril. Março pode render mais.",
  "Abril é arriscado, e fora da época a planta já nasce condenada.",
  "Depois é água: do plantio até a muda crescer, setenta. Daí em diante, sessenta. Chuva ajuda.",
  "Arranca o mato. Ele dobra o estrago, ainda mais numa planta condenada.",
  "E colhe: de três a quatro por pé. Planta bem saudável, até nove.",
  "Guarda umas cruas. Ela só apodrece em duzentos e oitenta dias.",
  "Planta com quem joga com você: manda este vídeo."
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  itens: [],
  OFF: 2.0, cauda: 30,
  pausas: [1.4, 1.0, 1.4, 1.4, 0.7, 0.9, 2.4, 0.9, 1.0, 1.7, 0.5],   // tempo de ler a última informação (~2 s) antes do corte
  T: [0.0, 3.69, 8.2, 13.1, 16.07, 21.17, 26.98, 36.5, 42.51, 48.31, 54.5], END: 59.2,   // voz real (ElevenLabs): audio/n53.tempos.txt
  PAL: [[0.1, 0.43, 0.82, 0.85, 1.25, 1.46, 1.69], [0.25, 0.37, 0.77, 0.86, 1.57, 1.75, 2.02, 2.54, 2.62, 2.76], [0.26, 0.56, 1.36, 1.68, 2.14, 2.34, 2.98, 3.1], [0.25, 0.5, 1.01, 1.25], [0.25, 0.36, 0.59, 0.81, 1.32, 1.82, 1.99, 2.96, 3.5, 3.65, 3.96], [0.24, 0.48, 0.58, 1.6, 1.78, 2.11, 2.34, 2.72, 2.88, 3.03, 3.23, 3.5], [0.27, 0.53, 0.8, 1.39, 1.53, 1.85, 2.49, 2.6, 2.86, 3.26, 4.42, 4.62, 4.75, 5.05, 6.29, 6.73], [0.24, 0.44, 0.62, 1.37, 1.62, 1.87, 1.87, 2.65, 2.93, 3.11, 3.33, 3.49], [0.25, 0.39, 1.13, 1.38, 1.66, 1.92, 2.28, 2.47, 3.12, 3.45, 3.66, 4.33, 4.69], [0.27, 0.55, 0.8, 1.44, 1.76, 1.97, 2.54, 2.74, 3.07, 3.27, 3.66], [0.25, 0.55, 0.67, 0.89, 1.19, 1.27, 2.01, 2.24, 2.42]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: k > 0 && k < NF - 1 ? LAB : undefined })),
  titles: [
    { i: 0, a: 'UMA BATATA', b: 'VIRA ATÉ 9', col: 'green', size: 100 },
    { i: 1, a: 'SEM SEMENTE', b: 'PLANTE A BATATA', col: 'bone', size: 92 },
    { i: 2, a: 'SÓ INTEIRA', b: 'PODRE NÃO SERVE', col: 'red', size: 92 },
    { i: 3, a: 'CADA QUADRADO', b: 'GASTA UMA', col: 'bone', size: 92 },
    { i: 4, a: 'FEV A ABR', b: 'MARÇO RENDE MAIS', col: 'green', size: 92 },
    { i: 5, a: 'ABRIL É RISCO', b: 'FORA, CONDENADA', col: 'red', size: 92 },
    { i: 6, a: 'ÁGUA 70 E 60', b: 'CHUVA AJUDA', col: 'bone', size: 100 },
    { i: 7, a: 'ARRANCA O MATO', b: 'DANO EM DOBRO', col: 'yellow', size: 92 },
    { i: 8, a: '3 A 4 POR PÉ', b: 'ATÉ 9', col: 'green', size: 100 },
    { i: 9, a: '280 DIAS', b: 'ATÉ APODRECER', col: 'green', size: 100 },
    { i: 10, a: 'PLANTA EM DUPLA?', b: 'MANDA ESTE VÍDEO', col: 'green', size: 88 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q;
    const E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL), sempre com tempo de ler antes do corte
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, seg = E.PAL[i] ? E.PAL[i][w] : p / t.length * dur(i) / 30 * .85;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 3, fr(i, 0) + dur(i) - 24)); };
    const GOTA = '<svg width="24" height="32" viewBox="0 0 24 32" style="position:static;display:inline-block;vertical-align:-6px;margin-right:10px"><path d="M12 2C7 11 3 16 3 21a9 9 0 0 0 18 0C21 16 17 11 12 2Z" fill="#4d9be0"/></svg>';
    const BAT = 'Item_Potato', PODRE = 'Item_PotatoRotten', PA = 'Item_HandShovel', AGUA = 'Item_Bucket_Water';
    const b = (k, h, linhas) => { const p = linhas[0]; if (p.cel) p.cel[0].at = h.at + 4; else if (p.at != null) p.at = h.at + 4; return Q.bloco(k, h, linhas); };   // a modal nunca entra vazia
    const tira = (k, id) => { if (k + 1 < NF) esconde(id, fr(k + 1, 0)); };
    const MESES = (abril, fora) => 'JFMAMJJASOND'.split('').map((m, i) => [1, i === 3 && abril ? R : i === 2 ? V : i === 1 || i === 3 ? A : fora ? '#5a1a1f' : '#3a3530', m]);

    tira(0, b(0, { n: BAT, titulo: 'UMA NA TERRA', cor: V, at: ini(0) + 4 }, [{ cel: [
      { n: BAT, lab: 'PLANTA', val: '1', cor: B }, { s: '→', at: na(0, 'virar') }, { n: BAT, lab: 'COLHE ATÉ', val: '9', cor: V, borda: V, at: na(0, 'nove') }] }]));
    tira(1, b(1, { n: BAT, titulo: 'SEM SACO DE SEMENTE', cor: V, at: ini(1) }, [{ cel: [
      { n: BAT, lab: 'BATATA', val: '=', cor: B }, { n: PA, lab: 'MUDA', val: 'NA TERRA', cor: V, borda: V, at: na(1, 'vai') }] }]));
    tira(2, b(2, { n: BAT, titulo: 'QUAL SERVE', cor: R, at: ini(2) }, [{ cel: [
      { n: BAT, lab: 'INTEIRA', val: '✓', cor: V, borda: V }, { n: PODRE, lab: 'PODRE', val: '✕', cor: R, at: na(2, 'podre') },
      { n: BAT, lab: 'COZIDA', val: '✕', cor: R, at: na(2, 'cozida') }, { n: BAT, lab: 'QUEIMADA', val: '✕', cor: R, at: na(2, 'queimada') }] }]));
    tira(3, b(3, { n: BAT, titulo: 'O GASTO', cor: A, at: ini(3) }, [{ cel: [
      { n: BAT, lab: 'BATATA', val: '1', cor: A }, { s: '→', at: na(3, 'gasta') }, { n: PA, lab: 'QUADRADO', val: '1', cor: A, borda: A, at: na(3, 'gasta') + 4 }] }]));
    tira(4, b(4, { n: BAT, titulo: 'MESES DE PLANTIO', cor: V, at: ini(4) }, [
      { barra: MESES(false, false), rot: 'ANO', at: ini(4) + 4 }, { frase: 'MARÇO: PODE RENDER MAIS', cor: V, at: na(4, 'Março') }]));
    tira(5, b(5, { n: PODRE, titulo: 'MÊS DE RISCO', cor: R, at: ini(5) }, [
      { barra: MESES(true, true), rot: 'ANO', at: ini(5) + 4 }, { frase: 'FORA DA ÉPOCA: CONDENADA', cor: R, at: na(5, 'fora') }]));
    tira(6, b(6, { n: AGUA, titulo: 'ÁGUA DA PLANTA', cor: V, at: ini(6) }, [
      { barra: [[70, '#4d9be0', '70'], [30, 'transparent', '']], rot: 'DO PLANTIO<br>ATÉ CRESCER', at: na(6, 'setenta') },
      { barra: [[60, '#4d9be0', '60'], [40, 'transparent', '']], rot: 'DEPOIS QUE<br>CRESCEU', at: na(6, 'sessenta') }, { frase: GOTA + 'CHUVA AJUDA', cor: '#7ab8ee', at: na(6, 'Chuva') }]));
    tira(7, b(7, { n: BAT, titulo: 'MATO NO QUADRADO', cor: A, at: ini(7) }, [{ cel: [
      { n: BAT, lab: 'ESTRAGO', val: '×2', cor: R, borda: R, at: na(7, 'dobra') }] }]));
    tira(8, b(8, { n: BAT, titulo: 'POR PÉ', cor: V, at: ini(8) }, [{ cel: [
      { n: BAT, lab: 'NORMAL', val: '3 A 4', cor: B, at: na(8, 'três') }, { s: '→', at: na(8, 'Planta') - 4 }, { n: BAT, lab: 'SAUDÁVEL', val: 'ATÉ 9', de: 3, ate: 9, fmt: v => 'ATÉ ' + Math.round(v), fr: 30, cor: V, borda: V, at: na(8, 'Planta') }] }]));
    tira(9, b(9, { n: BAT, titulo: 'BATATA CRUA', cor: V, at: ini(9) }, [
      { barra: [[28, A, ''], [252, V, '280 DIAS']], rot: 'DURA', at: na(9, 'apodrece') }, { frase: 'FRESCA ATÉ 28 DIAS', cor: B, at: na(9, 'oitenta') }]));
    b(10, { n: BAT, titulo: 'REGRA', cor: V, at: ini(10) }, [{ frase: 'PLANTE EM MARÇO', cor: V, at: na(10, 'manda') }]);
  },
};
