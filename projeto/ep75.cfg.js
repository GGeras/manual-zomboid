// EP 75 — Nenhum traço dá Soldagem (B42.22). Roteiro: roteiros/ep75-profissao-pontos.md.
// Fatos (info-validada): criacao-pontos-v2, criacao-saldo-negativo, perso-profissao-pontos, prof-soldador, prof-mecanico, traco-sem-soldagem, traco-costureiro, cost-tempo-nivel, barr-custo-metal.
const LAB = 'PROJECT ZOMBOID · <b>CRIAÇÃO</b>';
const TXT = [
  "Começar sabendo soldar custa quatro pontos. O Alfaiate dá dois.",
  "Primeiro, o básico. Ao criar o personagem, você tem um saldo de pontos. Escolha a profissão, o trabalho antigo dele. Ela traz habilidade pronta.",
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
  T: [0.0, 4.99, 15.24, 21.54, 29.02, 38.07, 43.39, 49.83, 55.28, 63.61, 68.48, 73.36], END: 76.56,
  PAL: [[0.03, 0.49, 1.12, 1.6, 1.89, 2.21, 2.85, 3.27, 3.87, 4.08], [0.43, 0.78, 0.8, 1.45, 1.68, 1.95, 2.08, 2.75, 3.08, 3.32, 3.49, 3.88, 4.04, 4.31, 4.87, 5.13, 5.76, 5.96, 6.72, 7.15, 8.22, 8.52, 8.75, 9.41], [0.29, 0.53, 0.69, 0.92, 1.06, 1.65, 1.66, 2.56, 3.13, 3.54, 3.97, 4.02, 4.58, 5.21], [0.36, 0.62, 1.03, 1.22, 1.72, 2.28, 2.4, 3.17, 3.31, 3.87, 4.76, 4.95, 5.13, 5.41, 5.76, 6.28, 6.56, 6.62], [0.31, 0.58, 1.1, 1.1, 1.75, 2.21, 2.28, 2.88, 2.99, 3.72, 4.01, 4.47, 4.69, 5.03, 5.72, 6.01, 6.78, 7.4, 7.54, 7.89, 7.99], [0.28, 0.44, 0.71, 1.11, 1.39, 1.78, 2.53, 2.75, 3.19, 3.82, 4.06, 4.63], [0.32, 0.6, 1.68, 2.26, 2.65, 3.09, 3.37, 3.86, 4.37, 4.47, 4.82, 5.25], [0.29, 0.65, 0.84, 1.22, 1.51, 2.22, 3.28, 3.52, 3.79, 3.97, 4.08, 4.38, 4.47], [0.38, 0.59, 0.95, 1.2, 1.82, 2.03, 2.95, 3.21, 4.07, 4.58, 4.73, 4.98, 5.2, 5.34, 6.38, 7.08, 7.38], [0.33, 0.59, 0.95, 1.44, 1.57, 2.17, 2.23, 2.45, 3.05, 3.24, 3.56, 3.76], [0.3, 1.0, 1.46, 1.87, 2.29, 2.29, 2.71, 3.08, 3.43, 3.57, 3.79], [0.4, 0.56, 0.85, 1.34, 1.66, 1.92, 2.15, 2.46, 2.75]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "COMEÇAR SOLDANDO", b: "TEM PREÇO", col: 'red', size: 80 },
    { i: 1, a: "PRIMEIRO:", b: "A PROFISSÃO", col: 'yellow', size: 88 },
    { i: 2, a: "OS", b: "TRAÇOS", col: 'yellow', size: 104 },
    { i: 3, a: "ALFAIATE:", b: "A COSTURA", col: 'green', size: 96 },
    { i: 4, a: "SOLDADOR:", b: "O METAL", col: 'yellow', size: 88 },
    { i: 5, a: "OUTRO", b: "CAMINHO", col: 'green', size: 104 },
    { i: 6, a: "SOLDAGEM:", b: "SÓ PROFISSÃO", col: 'red', size: 88 },
    { i: 7, a: "O PRÓXIMO:", b: "O SURTO", col: 'yellow', size: 104 },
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
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens: itens.map(x => [...x, A]), at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    const TL = 'profession_tailor', MW = 'profession_metalworker', ME = 'profession_mechanic', CH = 'profession_burgerflipper';
    nota(0, "TAMBÉM DÁ PONTOS", [[CH, "CHAPISTA", "+2"], ['', "OS QUE DÃO", "SÓ TRÊS"]], na(0, "Alfaiate"));
    nota(1, "NA CRIAÇÃO", [['', "PERSONALIZADA", "+8 SEM BÔNUS"], ['profession_veteran2', "VETERANO", "−8"]], na(1, "básico"));
    nota(2, "REGRA DO SALDO", [['trait_allthumbs', "ABAIXO DE ZERO", "NÃO CONTINUA"], ['trait_artisan', "ZERO OU MAIS", "CONTINUA"]], na(2, "defeitos"));
    nota(3, "TEMPO DO REMENDO", [['Item_Needle', "CADA NÍVEL", "MAIS RÁPIDO"], ['Item_Needle', "NO NÍVEL 4", "16% MENOS"]], na(3, "remendar"));
    nota(4, "SOLDADOR", [[MW, "JÁ SABE", "36 RECEITAS"], ['Item_MetalBar', "BARRAS PEDEM", "3 HASTES"]], na(4, "metal"));
    nota(5, "COSTUREIRO", [['Item_Needle', "CUSTA", "4 PONTOS"], [TL, "+ ALFAIATE", "COSTURA 5"]], na(5, "traço"));
    nota(6, "BARRICADA DE METAL", [['Item_BlowTorch', "CADA UMA", "1 USO"], ['Item_SheetMetal', "PEDE", "1 CHAPA"]], na(6, "Soldagem"));
    nota(7, "VETERANO COMEÇA", [['profession_veteran2', "PONTARIA", "NÍVEL 2"], ['profession_veteran2', "RECARGA", "NÍVEL 2"]], na(7, "Segue"));
    nota(8, "CUSTAM MUITO", [['profession_smither', "FERREIRO", "−6"], ['profession_burglar2', "LADRÃO", "−6"]], na(8, "Soldador"));
    nota(9, "MECÂNICO JÁ SABE", [[ME, "VEÍCULOS", "POPULARES"], ['Item_Wrench', "E TAMBÉM", "ESPORTIVOS"]], na(9, "começa"));
    nota(10, "PARA GANHAR", [[CH, "CHAPISTA", "CULINÁRIA 2"], ['Item_Pan', "E O TRAÇO", "COZINHEIRO"]], na(10, "pontos"));
    nota(11, "ZERO PONTOS", [['profession_lumberjack', "LENHADOR", "CUSTA 0"], ['profession_lumberjack', "VEM COM", "MACHADO 2"]], na(11, "quatro"));

    b(0, { n: MW, titulo: 'SOLDAR', cor: R, at: na(0, 'quatro') }, [{ frase: 'SOLDADOR: −4 PONTOS', cor: R, at: na(0, 'quatro') }, { frase: 'ALFAIATE: +2 PONTOS', cor: V, at: na(0, 'Alfaiate') }]);
    b(1, { n: TL, titulo: 'PROFISSÃO', cor: A, at: na(1, 'profissão') }, [{ frase: 'O TRABALHO ANTIGO', cor: A, at: na(1, 'trabalho') }, { frase: 'HABILIDADE PRONTA', cor: V, at: na(1, 'habilidade pronta') }]);
    b(2, { n: 'trait_artisan', titulo: 'TRAÇOS', cor: A, at: na(2, 'Qualidade') }, [{ frase: 'QUALIDADE GASTA', cor: R, at: na(2, 'Qualidade gasta') }, { frase: 'DEFEITO DEVOLVE', cor: V, at: na(2, 'defeito devolve') }]);
    b(3, { n: TL, titulo: 'ALFAIATE', cor: V, at: na(3, 'Costura quatro') }, [{ frase: 'COSTURA 4', cor: V, at: na(3, 'Costura quatro') }, { frase: '+2 PONTOS', cor: V, at: na(3, 'dois pontos') }]);
    b(4, { n: MW, titulo: 'SOLDADOR', cor: A, at: na(4, 'Soldagem') }, [{ frase: 'SOLDAGEM 4', cor: V, at: na(4, 'Soldagem quatro') }, { frase: 'TRABALHO EM METAL', cor: A, at: na(4, 'metal') }]);
    b(5, { n: 'Item_Needle', titulo: 'PELO TRAÇO', cor: V, at: na(5, 'Costureiro') }, [{ frase: Q.traco('trait_tailor', 'COSTUREIRO', -4), at: na(5, 'Costureiro') }, { frase: 'COSTURA 1', cor: V, at: na(5, 'Costura um') }]);
    b(6, { n: MW, titulo: 'SOLDAGEM', cor: R, at: na(6, 'nenhum traço') }, [{ frase: 'COSTURA: TRAÇO OU PROFISSÃO', cor: V, at: na(6, 'nenhum traço') }, { frase: 'SOLDAGEM: SÓ PROFISSÃO', cor: R, at: na(6, 'profissão') }]);
    b(7, { n: 'profession_veteran2', titulo: 'PRÓXIMO VÍDEO', cor: A, at: na(7, 'Segue') }, [{ frase: 'APOCALIPSE OU SURTO', cor: A, at: na(7, 'Apocalipse') }]);
    b(8, { n: ME, titulo: 'MECÂNICO: −4 PONTOS', cor: A, at: na(8, 'Mecânico') }, [{ frase: 'MECÂNICA 4', cor: V, at: na(8, 'Mecânica quatro') }, { frase: 'PARA CARRO', cor: A, at: na(8, 'carro') }]);
    b(9, { n: ME, titulo: 'SOLDAGEM', cor: A, at: na(9, 'Soldagem um') }, [{ frase: 'MECÂNICO: SOLDAGEM 1', cor: R, at: na(9, 'Soldagem um') }, { frase: 'SOLDADOR: SOLDAGEM 4', cor: V, at: na(9, 'quatro') }]);
    b(10, { n: 'Item_BlowTorch', titulo: 'REGRA', cor: V, at: na(10, 'escolha') }, [{ frase: 'ESCOLHA PELO USO', cor: V, at: na(10, 'uso') }, { frase: '−4 SÓ SE PRECISAR', cor: A, at: na(10, 'quatro pontos') }]);
  },
};
