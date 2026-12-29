// EP 75 — Nenhum traço dá Soldagem (B42.22). Roteiro: roteiros/ep75-profissao-pontos.md.
// Fatos (info-validada): criacao-pontos-v2, criacao-saldo-negativo, perso-profissao-pontos, prof-soldador, prof-mecanico, traco-sem-soldagem, traco-costureiro, cost-tempo-nivel, barr-custo-metal.
const LAB = 'PROJECT ZOMBOID · <b>CRIAÇÃO</b>';
const TXT = [
  "Começar sabendo soldar custa quatro pontos. O Alfaiate dá dois.",
  "Ao criar o personagem, você tem um saldo de pontos. Escolha a profissão, o trabalho antigo dele. Ela traz habilidade pronta.",
  "Já os traços são qualidades e defeitos. Qualidade gasta ponto do saldo, defeito devolve.",
  "O Alfaiate traz Costura quatro, a habilidade de remendar roupa. E os dois pontos dele entram no saldo.",
  "O Soldador traz Soldagem quatro, o trabalho em metal. Um exemplo é barricar porta, ou seja, reforçar com Chapa de Aço.",
  "Só que Costura tem outro caminho: o traço Costureiro dá Costura um.",
  "Já Soldagem, nenhum traço dá. Na criação, ela só vem de profissão.",
  "Segue o Manual: no próximo, Apocalipse ou Surto, o que muda no jogo.",
  "Para Soldagem alta, escolha o Soldador. O Mecânico custa o mesmo, mas traz Mecânica quatro, para carro.",
  "Ele também começa com Soldagem um, bem abaixo do quatro do Soldador.",
  "Resumindo: escolha pelo uso e pague quatro pontos só se precisar.",
  "E você, pagaria quatro pontos para soldar essa porta?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  visual: { itens: ['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_WorkBoots'], gasto: { sujeira: .35 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.12 },
  OFF: 0.1, cauda: 36,
  pausas: [0.9, 0.7, 0.9, 0.7, 0.9, 0.7, 0.9, 0.7, 0.9, 0.7, 0.9, 0.1],
  T: [0.0, 5.09, 14.66, 21.15, 29.04, 38.44, 44.07, 50.56, 56.21, 65.07, 70.1, 75.16], END: 78.49,
  PAL: [[0.03, 0.59, 1.12, 1.61, 1.93, 2.27, 2.92, 3.0, 3.87, 4.25], [0.29, 0.57, 0.62, 0.86, 1.49, 2.09, 2.33, 2.53, 2.93, 3.11, 3.37, 3.96, 4.22, 4.9, 5.11, 6.09, 6.57, 7.55, 7.84, 8.1, 8.9], [0.29, 0.54, 0.73, 0.97, 1.1, 1.7, 1.7, 2.64, 3.21, 3.64, 3.92, 4.16, 4.75, 5.52], [0.38, 0.68, 1.32, 1.64, 2.29, 2.57, 2.79, 3.58, 3.73, 4.19, 5.19, 5.38, 5.56, 5.77, 6.1, 6.3, 6.76, 6.79], [0.3, 0.58, 1.15, 1.16, 1.83, 2.17, 2.38, 3.03, 3.12, 3.88, 4.19, 4.65, 4.8, 5.25, 5.98, 6.3, 7.1, 7.73, 7.87, 8.25, 8.36], [0.27, 0.72, 0.89, 1.27, 1.46, 1.9, 2.74, 2.96, 3.47, 4.14, 4.38, 5.0], [0.33, 0.63, 1.77, 2.37, 2.82, 3.26, 3.57, 4.09, 4.59, 4.72, 5.09, 5.54], [0.33, 0.7, 0.92, 1.35, 1.63, 2.38, 3.47, 3.71, 4.0, 4.18, 4.27, 4.62, 4.74], [0.37, 0.75, 1.19, 1.57, 1.93, 2.17, 3.17, 3.43, 4.36, 4.92, 5.11, 5.47, 5.64, 5.79, 6.88, 7.63, 7.96], [0.33, 0.6, 1.0, 1.52, 1.64, 2.32, 2.61, 2.74, 3.25, 3.47, 3.78, 3.99], [0.31, 1.05, 1.75, 2.01, 2.48, 2.73, 3.14, 3.51, 3.72, 3.82, 4.05], [0.42, 0.57, 0.9, 1.17, 1.58, 1.87, 2.14, 2.37, 2.73]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "SOLDAR CUSTA", b: "4 PONTOS", col: 'red', size: 80 },
    { i: 1, a: "A PROFISSÃO", b: "VEM PRIMEIRO", col: 'yellow', size: 88 },
    { i: 2, a: "OS", b: "TRAÇOS", col: 'yellow', size: 104 },
    { i: 3, a: "ALFAIATE:", b: "A COSTURA", col: 'green', size: 96 },
    { i: 4, a: "SOLDADOR:", b: "O METAL", col: 'yellow', size: 88 },
    { i: 5, a: "OUTRO", b: "CAMINHO", col: 'green', size: 104 },
    { i: 6, a: "SOLDAGEM:", b: "SÓ PROFISSÃO", col: 'red', size: 88 },
    { i: 7, a: "APOCALIPSE", b: "OU SURTO?", col: 'yellow', size: 104 },
    { i: 8, a: "MESMO PREÇO,", b: "OUTRA COISA", col: 'yellow', size: 88 },
    { i: 9, a: "MECÂNICO:", b: "SOLDA BAIXA", col: 'red', size: 96 },
    { i: 10, a: "ESCOLHA", b: "PELO USO", col: 'green', size: 104 },
    { i: 11, a: "VOCÊ", b: "PAGARIA?", col: 'yellow', size: 104 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - 30)); };
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); const ats = [h.at]; (function v(o) { if (Array.isArray(o)) o.forEach(v); else if (o && typeof o === 'object') { if (o.at != null) ats.push(o.at); Object.values(o).forEach(v); } })(linhas); if (k + 1 < NF) esconde(id, Math.max(fr(k + 1, 0), Math.max(...ats) + 62)); return id; };
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens: itens.map(x => x.length > 3 ? [x[0], x[1], x[2], A, x[3]] : [...x, A]), at: at ?? ini(k) + 4, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    const TL = 'profession_tailor', MW = 'profession_metalworker', ME = 'profession_mechanic', CH = 'profession_burgerflipper';
    nota(0, "TAMBÉM DÁ PONTOS", [[CH, "CHAPISTA", "+2"], ['', "OS QUE DÃO", "SÓ TRÊS"]]);
    nota(1, "NA CRIAÇÃO", [['', "SEM BÔNUS", "+8 PONTOS"], ['profession_veteran2', "VETERANO", "−8"], ['profession_lumberjack', "LENHADOR", "CUSTA 0", fr(1, 0) + 80]]);
    nota(2, "REGRA DO SALDO", [['trait_allthumbs', "ABAIXO DE ZERO", "NÃO CONTINUA"], ['trait_artisan', "ZERO OU MAIS", "CONTINUA"]]);
    nota(3, "TEMPO DO REMENDO", [['Item_Needle', "CADA NÍVEL", "MAIS RÁPIDO"], ['Item_Needle', "NO NÍVEL 4", "16% MENOS"]]);
    nota(4, "SOLDADOR", [[MW, "JÁ SABE", "36 RECEITAS"], ['Item_MetalBar', "BARRAS PEDEM", "3 HASTES"], [MW, "CUSTA", "4 PONTOS", fr(4, 0) + 150]]);
    nota(5, "COSTUREIRO", [['Item_Needle', "CUSTA", "4 PONTOS"], [TL, "+ ALFAIATE", "COSTURA 5"]]);
    nota(6, "BARRICADA DE METAL", [['Item_BlowTorch', "CADA UMA", "1 USO"], ['Item_SheetMetal', "PEDE", "1 CHAPA"]]);
    nota(7, "VETERANO COMEÇA", [['profession_veteran2', "PONTARIA", "NÍVEL 2"], ['profession_veteran2', "RECARGA", "NÍVEL 2"]]);
    nota(8, "CUSTAM MUITO", [['profession_smither', "FERREIRO", "−6"], ['profession_burglar2', "LADRÃO", "−6"], [ME, "MECÂNICO", "CUSTA 4", fr(8, 0) + 115]]);
    nota(9, "MECÂNICO JÁ SABE", [[ME, "MANUTENÇÃO", "POPULARES"], ['Item_Wrench', "PESADOS", "ESPORTIVOS"]]);
    nota(10, "DÁ PONTOS", [[CH, "CHAPISTA", "CULINÁRIA 2"], ['Item_Pan', "E O TRAÇO", "COZINHEIRO"]]);
    nota(11, "ZERO PONTOS", [['profession_lumberjack', "LENHADOR", "CUSTA 0"], ['profession_lumberjack', "VEM COM", "MACHADO 2"]]);

    b(0, { n: MW, titulo: 'SOLDAR', cor: R, at: na(0, 'quatro') }, [{ frase: 'SOLDADOR: −4 PONTOS', cor: R, at: na(0, 'quatro') }, { frase: 'ALFAIATE: +2 PONTOS', cor: V, at: na(0, 'Alfaiate') }]);
    b(1, { n: TL, titulo: 'PROFISSÃO', cor: A, at: na(1, 'profissão') }, [{ frase: 'O TRABALHO ANTIGO', cor: A, at: na(1, 'trabalho') }, { frase: 'HABILIDADE PRONTA', cor: V, at: na(1, 'habilidade pronta') }]);
    b(2, { n: 'trait_artisan', titulo: 'TRAÇOS', cor: A, at: na(2, 'Qualidade') }, [{ frase: 'QUALIDADE GASTA', cor: R, at: na(2, 'Qualidade gasta') }, { frase: 'DEFEITO DEVOLVE', cor: V, at: na(2, 'defeito devolve') }]);
    b(3, { n: TL, titulo: 'ALFAIATE', cor: V, at: na(3, 'Costura quatro') }, [{ frase: 'COSTURA 4', cor: V, at: na(3, 'Costura quatro') }, { frase: '+2 PONTOS', cor: V, at: na(3, 'dois pontos') }]);
    b(4, { n: MW, titulo: 'SOLDADOR', cor: A, at: na(4, 'Soldagem') }, [{ frase: 'SOLDAGEM 4', cor: V, at: na(4, 'Soldagem quatro') }, { frase: 'TRABALHO EM METAL', cor: A, at: na(4, 'metal') }]);
    b(5, { n: 'Item_Needle', titulo: 'PELO TRAÇO', cor: V, at: na(5, 'Costureiro') }, [{ frase: Q.traco('trait_tailor', 'COSTUREIRO', -4), at: na(5, 'Costureiro') }, { frase: 'COSTURA 1', cor: V, at: na(5, 'Costura um') }]);
    b(6, { n: MW, titulo: 'SOLDAGEM', cor: R, at: na(6, 'nenhum traço') }, [{ frase: 'COSTURA: TRAÇO OU PROFISSÃO', cor: V, at: na(6, 'nenhum traço') }, { frase: 'SOLDAGEM: SÓ PROFISSÃO', cor: R, at: na(6, 'profissão') }]);
    b(7, { n: 'profession_veteran2', titulo: 'PRÓXIMO VÍDEO', cor: A, at: na(7, 'Segue') }, [{ frase: 'APOCALIPSE OU SURTO', cor: A, at: na(7, 'Apocalipse') }]);
    b(8, { n: ME, titulo: 'MECÂNICO: −4 PONTOS', cor: A, at: na(8, 'Mecânico') }, [{ frase: 'MECÂNICA 4', cor: V, at: na(8, 'Mecânica quatro') }]);
    b(9, { n: ME, titulo: 'SOLDAGEM', cor: A, at: na(9, 'Soldagem um') }, [{ frase: 'MECÂNICO: SOLDAGEM 1', cor: R, at: na(9, 'Soldagem um') }, { frase: 'SOLDADOR: SOLDAGEM 4', cor: V, at: na(9, 'quatro') }]);
    b(10, { n: 'Item_BlowTorch', titulo: 'REGRA', cor: V, at: na(10, 'escolha') }, [{ frase: 'ESCOLHA PELO USO', cor: V, at: na(10, 'uso') }, { frase: '−4 SÓ SE PRECISAR', cor: A, at: na(10, 'quatro pontos') }]);
  },
};
