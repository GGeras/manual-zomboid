// EP 67 — Não mate o coelho da armadilha (B42.22). Roteiro: roteiros/ep67-coelho-vivo.md (v2, 25/12).
// Fatos (info-validada): arm-vivo, coe-vivo-manso, coe-armadilha-idade, ani-zona-criacao, ani-zona-cruza, coe-ano-todo, anim-coelho-cria, anim-vaca-cria,
// ani-mae-fraca, ani-fome-vida, ani-cocho, ani-estresse-gestacao, ani-estresse-causa, coe-filhote-mama, comida-carne-de-coelho e os das notas laterais.
// Sem abertura (EP >= 67): o gancho está no quadro 0.
const LAB = 'PROJECT ZOMBOID · <b>COELHOS</b>';
const TXT = [
  "Não mate o coelho da armadilha. Vivo, ele começa uma criação.",
  "Coelho adulto pego vivo já tem seis meses. Cruza na hora ou em poucas semanas.",
  "Falta o par: um Coelho Macho e um Coelho Fêmea. O nome mostra o sexo.",
  "Agora, solte os dois numa Zona de Criação: a área que você marca no ícone Zoneamento.",
  "Com a fêmea fora da zona, o macho nem procura por ela.",
  "Dentro, eles cruzam. A gestação leva quarenta e três dias; a da vaca, duzentos e oitenta.",
  "Só que a ninhada pode ser zero. Mãe com menos de metade da vida não dá nenhum filhote.",
  "Segue o Manual: no próximo, a conserva que já nasce podre.",
  "Com fome ou sede, a mãe perde vida. Deixe um cocho com água e outro com ração ou feno.",
  "Deixe a área calma: barulho e zumbi estressam a mãe.",
  "Muito estressada, ela pode perder a gestação.",
  "Nasceu? Não separe: o filhote mama na mãe.",
  "Resumindo: solte o casal de coelhos na mesma zona e alimente bem a mãe.",
  "E o seu próximo coelho: panela ou criação?"
];
window.TXT = TXT;
const NF = TXT.length;
window.EP = {
  pz: true, versao: 'BUILD 42.22',
  // mata de manhã (P20); na fazenda a roupa troca no episódio
  visual: { itens: ['Shirt_Lumberjack', 'Trousers_Denim', 'Shoes_ArmyBoots'], gasto: { sujeira: .25 } },
  sfxDaCena: true,
  itens: [],
  vivo: { cor: 1.1, contraste: 1.04, brilho: 1.08 },
  OFF: 0.1, cauda: 30,
  pausas: [0.5, 0.4, 0.9, 0.4, 0.8, 0.9, 1.2, 0.8, 0.9, 0.4, 0.5, 0.9, 1.0, 0.2],
  T: [0.0, 4.5, 9.95, 15.09, 20.56, 24.46, 31.0, 37.16, 41.38, 47.45, 50.84, 53.75, 57.5, 62.65], END: 65.82,
  PAL: [[0.09, 0.37, 0.68, 0.84, 1.08, 1.18, 2.34, 3.07, 3.44, 3.82, 4.02], [0.4, 0.8, 1.26, 1.64, 1.6, 2.21, 2.39, 2.39, 3.39, 3.67, 3.79, 4.25, 4.44, 4.53, 4.81], [0.44, 0.59, 0.74, 1.33, 1.49, 1.76, 2.07, 2.23, 2.28, 2.62, 3.4, 3.51, 3.79, 4.0, 4.19], [0.4, 0.97, 1.5, 1.73, 1.85, 2.15, 2.37, 2.55, 3.17, 3.24, 3.51, 3.53, 3.83, 4.18, 4.34, 4.65], [0.41, 0.66, 0.81, 1.06, 1.29, 1.47, 1.94, 2.0, 2.28, 2.45, 2.84, 2.99], [0.41, 1.02, 1.28, 1.95, 2.04, 2.58, 2.84, 3.33, 3.59, 3.3, 3.82, 4.33, 4.48, 4.97, 5.46, 5.62], [0.4, 0.6, 0.73, 0.82, 1.2, 1.45, 1.65, 2.38, 2.64, 2.71, 3.0, 3.14, 3.56, 3.64, 4.0, 4.1, 4.27, 4.5], [0.42, 0.72, 0.84, 1.36, 1.55, 2.12, 2.23, 2.73, 2.83, 2.96, 3.39], [0.41, 0.68, 0.97, 1.1, 1.52, 1.61, 1.86, 2.23, 2.8, 3.0, 3.14, 3.49, 3.81, 4.03, 4.28, 4.54, 4.67, 4.91, 5.14], [0.41, 0.62, 0.79, 0.99, 1.61, 2.11, 2.29, 2.48, 2.91, 3.15], [0.4, 0.76, 1.33, 1.54, 1.78, 1.97, 2.18], [0.4, 1.08, 1.31, 2.0, 2.09, 2.44, 2.82, 2.99], [0.43, 1.17, 1.58, 1.73, 2.02, 2.23, 2.46, 2.67, 2.89, 3.23, 3.26, 3.94, 4.15, 4.3], [0.4, 0.52, 0.69, 0.7, 1.06, 1.62, 2.15, 2.32]],
  scenes: Array.from({ length: NF }, (_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: 'NÃO MATE', b: 'O COELHO', col: 'red', size: 112 },
    { i: 1, a: 'ADULTO EM', b: 'SEIS MESES', col: 'green', size: 104 },
    { i: 2, a: 'FALTA', b: 'O PAR', col: 'yellow', size: 112 },
    { i: 3, a: 'ZONA DE', b: 'CRIAÇÃO', col: 'green', size: 112 },
    { i: 4, a: 'FORA DA ZONA', b: 'NÃO CRUZA', col: 'red', size: 96 },
    { i: 5, a: 'COELHA', b: 'PRENHA', col: 'green', size: 100 },
    { i: 6, a: 'NINHADA', b: 'ZERO', col: 'red', size: 120 },
    { i: 7, a: 'PRÓXIMO:', b: 'CONSERVA PODRE', col: 'yellow', size: 90 },
    { i: 8, a: 'ÁGUA E', b: 'COMIDA', col: 'green', size: 112 },
    { i: 9, a: 'ÁREA', b: 'CALMA', col: 'red', size: 120 },
    { i: 10, a: 'ESTRESSE', b: 'PERDE A CRIA', col: 'red', size: 100 },
    { i: 11, a: 'NÃO', b: 'SEPARE', col: 'green', size: 120 },
    { i: 12, a: 'CASAL, ZONA', b: 'E COMIDA', col: 'green', size: 96 },
    { i: 13, a: 'PANELA OU', b: 'CRIAÇÃO?', col: 'yellow', size: 100 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, B, esconde } = Q, E = window.EP, ini = i => fr(i, 0) + 2, dur = i => Math.round(((i + 1 < E.T.length ? E.T[i + 1] : E.END) - E.T[i]) * 30);
    // quadro em que a voz chega à palavra (E.PAL; sem PAL, proporção do texto na parte falada)
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); if (p < 0) throw new Error('fala ' + i + ' sem "' + frag + '"');
      const w = t.slice(0, p).split(/\s+/).filter(Boolean).length, fal = Math.max(.5, dur(i) / 30 - (E.pausas[i] || 0));
      const seg = E.PAL[i] && E.PAL[i][w] != null ? E.PAL[i][w] : p / t.length * fal;
      return Math.max(ini(i), Math.min(fr(i, 0) + Math.round(seg * 30) - 2, fr(i, 0) + dur(i) - (i === 12 ? 82 : 74))); };
    const RB = 'Item_Rabbit', TB = 'Item_TrapBox', RL = 'Item_AlarmClock', ZN = 'ui-jogo/hud/Zone_Animal_On', CO = 'ui-jogo/construcao/Build_TroughWoodLong';
    const b = (k, h, linhas) => { const p = linhas[0], c0 = (p.cel || p.conta || p.muda || p.lados || p.lista || [p])[0]; if (c0.at > h.at + 4) h.at = c0.at - 4; else c0.at = h.at + 4; h.cresce = true; const id = Q.bloco(k, h, linhas); if (k + 1 < NF) esconde(id, fr(k + 1, 0)); return id; };
    const seta = (cor, at) => ({ s: '→', cor, at });
    // notas laterais: dado validado que a voz e a modal não dizem; uma por tomada, sai no corte
    const nota = (k, titulo, cor, itens, at) => Q.notas(k, { titulo, cor, itens, at: at ?? ini(k) + 12, ate: k + 1 < NF ? fr(k + 1, 0) : null });
    nota(0, 'NA ARMADILHA', A, [['Item_Raccoon', 'GUAXINIM', 'PODE VIR VIVO', V], ['Item_Squirrel', 'ESQUILO', 'SÓ MORTO', R], ['Item_Bird', 'PÁSSARO', 'SÓ MORTO', R]], na(0, 'coelho'));
    nota(1, 'COELHO VIVO', A, [[RL, 'CRUZA COM', '189 A 202 DIAS'], [RB, 'PESO', '2 A 7 KG'], [TB, 'XP VIVO', '10 A 19', V]], na(1, 'adulto'));
    nota(2, 'PEGAR OUTRO', A, [['Item_Carrots', 'ISCA BOA', 'CENOURA', V], [RL, 'SÓ CAI', '19H ÀS 5H'], [TB, 'MELHOR LUGAR', 'MATA FECHADA']], na(2, 'Falta'));
    nota(3, 'REGRAS DA ZONA', V, [[CO, 'COCHO', 'DENTRO DELA'], [ZN, 'VACA PEDE', '80 QUADR. +'], [ZN, 'GALINHA PEDE', '40 QUADR. +']], na(3, 'solte'));
    nota(4, 'ÉPOCA DE CRUZAR', A, [[RB, 'COELHO', 'O ANO TODO', V], [null, 'OVELHA', 'SET. A FEV.'], [null, 'PORCA', 'SET. A FEV.']], na(4, 'fêmea'));
    nota(5, 'GESTAÇÕES', A, [['Item_Rat', 'RATO FÊMEA', '23 DIAS'], ['Item_Raccoon', 'GUAXINIM', '35 DIAS'], [null, 'PORCA', '120 DIAS']], na(5, 'gestação'));
    nota(6, 'CRIA NORMAL', A, [[RB, 'COELHA', '3 A 7', V], [null, 'PORCA', '5 A 10'], ['Item_Rat', 'RATO FÊMEA', '2 A 10']], na(6, 'ninhada'));
    nota(7, 'MÃE FRACA?', V, [['Status_Hunger', 'SEM FOME E SEDE', 'A VIDA VOLTA'], ['Item_Grasstuft', 'CAPIM DO CHÃO', 'ELA PASTA']], na(7, 'Segue'));
    nota(8, 'NO COCHO', A, [['Item_Bucket_Water', 'ÁGUA E COMIDA', 'NUNCA JUNTAS', R], ['Item_Grasstuft', 'GRAMA CORTADA', 'É CAPIM']], na(8, 'cocho'));
    nota(9, 'ESTRESSE', A, [['Mood_Stressed', 'GENTE CORRENDO', 'ESTRESSA'], ['Mood_Panicked', 'BARULHO ALTO', 'ELE FOGE']], na(9, 'Deixe'));
    nota(10, 'RISCO DE PERDER', R, [['Mood_Stressed', 'ESTRESSE', 'ACIMA DE 80', R], [RB, 'CADA SORTEIO', '1 EM 50']], na(10, 'Muito'));
    nota(11, 'NOVA CRIA APÓS', A, [[RB, 'COELHA', '20 DIAS', V], [null, 'PORCA', '7 DIAS'], [null, 'VACA', '70 DIAS']], na(11, 'Nasceu'));
    nota(12, 'SAIBA TAMBÉM', A, [[RB, 'BARULHO', 'ATRAI ZUMBI', R], [RB, 'COELHO', 'NÃO FORÇA CERCA', V], [RB, 'LEITE', 'SÓ DO FILHOTE']], na(12, 'solte'));
    nota(13, 'CARNE DE COELHO', A, [['Status_Hunger', 'FOME', '−30', V], ['Item_Rabbitmeat', 'CALORIAS', '969'], ['Item_Rabbitmeat', 'CRUA', 'PERIGOSA', R]], na(13, 'E o seu'));

    // T0 gancho (A)
    b(0, { n: TB, titulo: 'COELHO NA ARMADILHA', cor: R, at: na(0, 'Não mate') }, [{ cel: [
      { n: RB, lab: 'COELHO', val: 'NÃO MATE', cor: R, borda: R, at: na(0, 'Não mate') }, seta(V, na(0, 'Vivo')),
      { n: RB, lab: 'FILHOTES', val: 'CRIAÇÃO', cor: V, borda: V, at: na(0, 'criação') }], max: 400 }]);
    // T1 (B)
    b(1, { n: RB, titulo: 'PEGO VIVO', cor: A, at: na(1, 'adulto') }, [{ cel: [
      { n: RL, lab: 'ADULTO', val: '6 MESES', cor: B, at: na(1, 'seis') }, seta(V, na(1, 'Cruza')),
      { n: RB, lab: 'CRUZA', val: 'NA HORA OU EM SEMANAS', cor: V, borda: V, at: na(1, 'Cruza') }], max: 400 }]);
    // T2 (B): o par
    b(2, { n: RB, titulo: 'O PAR', cor: A, at: na(2, 'Coelho Macho') }, [{ cel: [
      { n: RB, val: 'COELHO MACHO', cor: '#8FD0E8', borda: '#8FD0E8', at: na(2, 'Coelho Macho') },
      { n: RB, val: 'COELHO FÊMEA', cor: A, borda: A, at: na(2, 'Coelho Fêmea') }], max: 420 }, { frase: 'O NOME MOSTRA O SEXO', fs: 30, at: na(2, 'nome') }]);
    // T3 (B)
    b(3, { n: ZN, titulo: 'ZONA DE CRIAÇÃO', cor: V, at: na(3, 'Zona') }, [{ cel: [
      { n: ZN, val: 'ZONEAMENTO', cor: V, at: na(3, 'Zona') }, seta(V, na(3, 'Zoneamento') + 6), { n: ZN, val: 'ADICIONAR ZONA', cor: V, borda: V, at: na(3, 'Zoneamento') + 10 }], max: 420 }]);
    // T4 (B)
    b(4, { n: ZN, titulo: 'FORA DA ZONA', cor: R, at: na(4, 'fora') }, [{ cel: [
      { n: RB, lab: 'FÊMEA', val: 'FORA', cor: R, at: na(4, 'fora') }, seta(R, na(4, 'nem')), { n: RB, lab: 'MACHO', val: 'NÃO CRUZA', cor: R, borda: R, at: na(4, 'nem') }], max: 360 }]);
    // T5 (B)
    b(5, { n: RL, titulo: 'GESTAÇÃO', cor: V, at: na(5, 'gestação') }, [
      { conta: [{ n: RB, lab: 'COELHA', de: 0, ate: 43, un: 'DIAS', cor: V, fr: 20, at: na(5, 'quarenta') }] },
      { conta: [{ n: null, lab: 'VACA', de: 0, ate: 280, un: 'DIAS', cor: B, fr: 20, at: na(5, 'duzentos') }] }]);
    // T6 (A): a virada
    b(6, { n: RB, titulo: 'MÃE FRACA NO PARTO', cor: R, at: na(6, 'zero') }, [{ cel: [
      { n: 'Status_InjuredMajor', lab: 'VIDA DA MÃE', val: 'MENOS DA METADE', cor: R, at: na(6, 'metade') }, seta(R, na(6, 'nenhum')), { n: RB, lab: 'NINHADA', val: '0 FILHOTES', cor: R, borda: R, at: na(6, 'nenhum') }], max: 420 }]);
    // T7 (B): convite
    b(7, { n: 'Item_Carrots', titulo: 'COMIDA QUE NÃO ACABA', cor: A, at: na(7, 'próximo') }, [{ frase: 'A CONSERVA QUE JÁ NASCE PODRE', cor: A, fs: 36, at: na(7, 'próximo') + 4 }]);
    // T8 (B)
    b(8, { n: CO, titulo: 'FOME OU SEDE → PERDE VIDA', cor: R, at: na(8, 'fome') }, [{ cel: [
      { n: 'Item_Bucket_Water', lab: 'UM COCHO', val: 'ÁGUA', cor: '#8FD0E8', borda: '#8FD0E8', at: na(8, 'água') },
      { n: 'Item_Grasstuft', lab: 'OUTRO COCHO', val: 'RAÇÃO OU FENO', cor: V, borda: V, at: na(8, 'outro') }], max: 420 }]);
    // T9 (B)
    b(9, { n: 'Mood_Stressed', titulo: 'ÁREA CALMA', cor: R, at: na(9, 'barulho') }, [{ cel: [
      { n: 'Mood_Panicked', val: 'BARULHO E ZUMBI', cor: R, at: na(9, 'barulho') }, seta(R, na(9, 'estressam')), { n: 'Mood_Stressed', val: 'ESTRESSE', cor: R, borda: R, at: na(9, 'estressam') }], max: 400 }]);
    // T10 (B)
    b(10, { n: 'Mood_Stressed', titulo: 'ESTRESSE ALTO', cor: R, at: na(10, 'estressada') }, [{ frase: 'PODE PERDER A GESTAÇÃO', cor: R, fs: 40, at: na(10, 'perder') }]);
    // T11 (B)
    b(11, { n: RB, titulo: 'NASCEU', cor: V, at: na(11, 'Nasceu') }, [{ cel: [
      { n: RB, lab: 'FILHOTE', val: 'NÃO SEPARE', cor: V, at: na(11, 'Não') }, seta(V, na(11, 'mama')), { n: RB, lab: 'ELE MAMA', val: 'NA MÃE', cor: V, borda: V, at: na(11, 'mama') }], max: 340 }]);
    // T12 (B): a regra
    b(12, { n: RB, titulo: 'CRIAR COELHO', cor: V, at: na(12, 'casal') }, [{ lista: [
      { n: RB, txt: 'CASAL', ok: true, at: na(12, 'casal') }, { n: ZN, txt: 'MESMA ZONA', ok: true, at: na(12, 'mesma') }, { n: CO, txt: 'MÃE ALIMENTADA', ok: true, at: na(12, 'alimente') }] }]);
    // T13 (C): a pergunta
    b(13, { n: RB, titulo: 'E O SEU COELHO?', cor: A, at: na(13, 'panela') }, [{ cel: [
      { n: 'Item_Rabbitmeat', val: 'PANELA', at: na(13, 'panela') }, { n: RB, val: 'CRIAÇÃO', cor: V, borda: V, at: na(13, 'criação') }], max: 340 }]);
  },
};
