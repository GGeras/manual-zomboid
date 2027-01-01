// EP 77 — Dormir no chão (B42.22). Roteiro: roteiros/ep77-dormir-no-chao.md.
// Fatos (info-validada): sono-cama-mult, sono-duracao, sono-onde-dormir, sono-pegar-no-sono, sono-bloqueio-regra, sono-limiar.
const LAB = 'PROJECT ZOMBOID · <b>NOITE NA BASE</b>';
const TXT = [
 "Dormiu no chão? Você vai acordar mais cedo.",
 "Sem móvel nem saco de dormir embaixo, o jogo considera chão.",
 "Dormindo, cada lugar descansa diferente.",
 "Dormindo no chão, o cansaço sai com sessenta por cento da velocidade do sofá.",
 "Agora, o tempo. Para tirar todo o cansaço, o sofá precisa de doze horas de sono. O chão precisa de vinte.",
 "Só que o chão também encurta o sono: você levanta mais cedo.",
 "Quando bate a Sonolência, o primeiro aviso de sono, o sofá dá sete horas. No chão, nem cinco.",
 "São menos horas, e cada hora descansa menos.",
 "Segue o Manual: no próximo, a fogueira dentro de casa que pode virar incêndio.",
 "Quase toda cama descansa mais rápido que o sofá.",
 "O saco de dormir rende noventa por cento do sofá. Dentro da barraca, o saco descansa igual ao sofá.",
 "Sem nada disso, leve um travesseiro na mão. No chão, o cansaço sai com setenta e cinco por cento da velocidade do sofá.",
 "Resumindo: no chão você acorda antes. Use cama, sofá ou saco; sem eles, travesseiro.",
 "Onde o seu personagem dorme hoje?"
];
window.TXT = TXT;
window.EP = {
  m3d: true, sfxDaCena: true,   // móveis em 3D com a arte do jogo (assento de verdade para sentar)
  pz: true, versao: 'BUILD 42.22', sfxDaCena: true, itens: [],
  vivo: { cor: 1.1, contraste: 1.06, brilho: 1.18 },
  OFF: 0.1, cauda: 36, semAbertura: true,
  pausas: [0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.1],
  T: [0.0, 3.04, 7.42, 10.58, 15.54, 23.32, 27.29, 33.74, 37.37, 42.35, 45.67, 52.08, 59.21, 65.87], END: 68.16,
  PAL: [[0, 0.36, 0.5, 1.3, 1.6, 1.74, 2.06, 2.24], [0.41, 0.6, 1.14, 1.24, 1.62, 1.72, 1.94, 2.82, 2.9, 3.1, 3.68], [0.41, 1.16, 1.3, 1.66, 2.1], [0.41, 0.7, 0.86, 1.46, 1.52, 1.92, 2.18, 2.38, 2.88, 3.02, 3.26, 3.56, 3.92, 4.22], [0.41, 1.08, 1.1, 1.88, 2.04, 2.3, 2.6, 2.72, 3.54, 3.6, 3.88, 4.18, 4.5, 4.8, 5.08, 5.26, 5.92, 6.02, 6.32, 6.68, 7.03], [0.41, 0.56, 0.68, 0.76, 0.94, 1.41, 1.78, 1.88, 2.76, 2.76, 3.12, 3.26], [0.41, 0.53, 0.81, 0.93, 1.73, 1.81, 2.05, 2.37, 2.51, 3.11, 3.25, 3.57, 3.73, 4.09, 4.79, 4.93, 5.45, 5.71], [0.41, 0.56, 0.84, 1.26, 1.66, 1.98, 2.3, 2.72], [0.41, 0.67, 0.77, 1.39, 1.51, 2.15, 2.23, 2.63, 2.93, 3.13, 3.43, 3.63, 3.85, 4.17], [0.41, 0.65, 0.91, 1.33, 1.77, 2.01, 2.35, 2.53, 2.61], [0.41, 0.49, 0.77, 0.85, 1.11, 1.47, 2.02, 2.15, 2.35, 2.63, 3.29, 3.57, 3.69, 4.15, 4.43, 4.73, 5.17, 5.47, 5.71], [0.41, 0.6, 0.86, 1.54, 1.72, 1.86, 2.36, 2.48, 3.0, 3.06, 3.64, 3.68, 4.14, 4.38, 4.66, 5.15, 5.26, 5.52, 5.63, 5.76, 6.02, 6.44, 6.68], [0.19, 0.99, 1.15, 1.47, 1.67, 2.11, 2.85, 2.99, 3.61, 4.07, 4.27, 5.07, 5.21, 5.79], [0.41, 0.57, 0.67, 0.75, 1.23, 1.61]],
  scenes: TXT.map((_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "DORMIU", b: "NO CHÃO?", col: 'red', size: 104 },
    { i: 1, a: "O QUE É", b: "CHÃO", col: 'yellow', size: 104 },
    { i: 2, a: "CADA LUGAR", b: "DESCANSA", col: 'green', size: 96 },
    { i: 3, a: "NO CHÃO", b: "MAIS LENTO", col: 'red', size: 104 },
    { i: 4, a: "QUANTO", b: "TEMPO", col: 'yellow', size: 104 },
    { i: 5, a: "ACORDA", b: "MAIS CEDO", col: 'red', size: 100 },
    { i: 6, a: "SOFÁ", b: "× CHÃO", col: 'yellow', size: 104 },
    { i: 7, a: "SONO", b: "PIOR", col: 'red', size: 104 },
    { i: 8, a: "SEGUE O", b: "MANUAL", col: 'green', size: 104 },
    { i: 9, a: "NA", b: "CAMA", col: 'green', size: 104 },
    { i: 10, a: "SACO DE", b: "DORMIR", col: 'yellow', size: 104 },
    { i: 11, a: "COM", b: "TRAVESSEIRO", col: 'green', size: 92 },
    { i: 12, a: "NO", b: "RESUMO", col: 'yellow', size: 104 },
    { i: 13, a: "ONDE ELE", b: "DORME?", col: 'red', size: 104 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, esconde } = Q, E = window.EP;
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); const w = t.slice(0, p).split(/\s+/).filter(Boolean).length; return fr(i, 0) + Math.round((E.PAL[i]?.[w] ?? 1) * 30) - 2; };
    const b = (k, h, linhas) => { const id = Q.bloco(k, h, linhas); esconde(id, fr(k + 1, 0)); return id; };
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens, at, ate: fr(k + 1, 0) });
    b(1, { n: 'Item_Mattress', titulo: 'CHÃO', cor: R, at: na(1, 'móvel'), cresce: true }, [{ frase: 'SEM MÓVEL NEM SACO', cor: R, at: na(1, 'chão') }]);
    b(2, { n: 'Mood_Sleepy', titulo: 'SONOLÊNCIA', cor: A, at: na(2, 'Dormindo'), cresce: true }, [{ frase: 'SÓ SAI DORMINDO', cor: A, at: na(2, 'Dormindo') + 4 }, { frase: 'CADA LUGAR DESCANSA DIFERENTE', cor: V, at: na(2, 'diferente') }]);
    nota(1, 'BLOQUEIO', [['Mood_Panicked', 'COM PÂNICO', 'NÃO DEIXA DORMIR', A]], na(1, 'embaixo'));
    nota(2, 'ANTES DE DESCANSAR', [['Mood_Sleepy', 'PEGAR NO SONO', 'ATÉ LÁ NÃO DESCANSA', A]], na(2, 'lugar'));
    const fr_ = (t, cor, at) => ({ frase: t, cor, at });
    b(3, { n: 'Mood_Sleepy', titulo: 'VELOCIDADE DO DESCANSO', cor: A, at: na(3, 'chão') }, [{ conta: [{ lab: 'CHÃO', ate: 60, un: '%', cor: R, at: na(3, 'chão') }, { lab: 'SOFÁ', derivado: 'sofá é a base da comparação', ate: 100, un: '%', cor: V, at: na(3, 'sofá') }] }]);
    nota(3, 'NO CHÃO', [['Mood_Sleepy', 'PEGAR NO SONO', 'PODE DEMORAR MAIS', A]], na(3, 'cansaço'));
    b(4, { n: 'Mood_Sleepy', titulo: 'PARA TIRAR TODO O CANSAÇO', cor: A, at: na(4, 'doze') }, [{ conta: [{ lab: 'SOFÁ', ate: 12, un: ' H', cor: V, at: na(4, 'doze') }, { lab: 'CHÃO', ate: 20, un: ' H', cor: R, at: na(4, 'vinte') }] }]);
    nota(4, 'PARTE FINAL', [['Mood_Sleepy', 'FIM DA BARRA', 'DESCANSA MAIS DEVAGAR', A]], na(4, 'cansaço'));
    b(5, { n: 'Item_Mattress', titulo: 'NO CHÃO', cor: R, at: na(5, 'encurta') }, [fr_('SONO MAIS CURTO', R, na(5, 'encurta') + 4)]);
    nota(5, 'TRAÇOS', [['Mood_Sleepy', 'DORMINHOCO', 'DORME MAIS', A]], na(5, 'sono'));
    b(6, { n: 'Mood_Sleepy', titulo: 'NA SONOLÊNCIA', cor: A, at: na(6, 'sete') }, [{ cel: [{ lab: 'SOFÁ', val: '7 H', cor: V, at: na(6, 'sete') }, { lab: 'CHÃO', val: 'MENOS DE 5 H', cor: R, at: na(6, 'nem cinco') }] }]);
    nota(6, 'PARA DEITAR', [['Mood_Sleepy', 'QUASE DESCANSADO', 'NÃO DÁ PARA DORMIR', A]], na(6, 'Quando'));
    b(7, { n: 'Mood_Sleepy', titulo: 'PERDE EM DOBRO', cor: R, at: na(7, 'menos horas') }, [{ frase: 'MENOS HORAS', cor: R, at: na(7, 'menos horas') + 4 }, { frase: 'E DESCANSO MAIS LENTO', cor: A, at: na(7, 'descansa') }]);
    nota(7, 'DEPOIS DE ACORDAR', [['Mood_Sleepy', 'DORMIR DE NOVO', 'SÓ APÓS 1 HORA', A]], na(7, 'menos'));
    b(8, { n: 'Mood_Sleepy', titulo: 'NOITE NA BASE', cor: A, at: na(8, 'Manual') }, [fr_('FOGUEIRA DENTRO DE CASA', A, na(8, 'fogueira'))]);
    b(9, { n: 'Item_Pillow', titulo: 'CAMA', cor: V, at: na(9, 'cama') }, [{ frase: 'QUASE TODA: MAIS RÁPIDA', cor: V, at: na(9, 'cama') + 4 }, { frase: 'QUE O SOFÁ', cor: A, at: na(9, 'sofá') }]);
    nota(9, 'CAMA BOA', [['Item_Pillow', 'COM TRAVESSEIRO', 'DESCANSA AINDA MAIS', A]], na(9, 'rápido'));
    b(10, { n: 'Item_SleepingBag', titulo: 'SACO DE DORMIR', cor: A, at: na(10, 'noventa') }, [{ conta: [{ lab: 'NO CHÃO', ate: 90, un: '%', cor: A, at: na(10, 'noventa') }, { lab: 'NA BARRACA: SOFÁ', derivado: 'na barraca o saco vale o sofá, a base', ate: 100, un: '%', cor: V, at: na(10, 'barraca') }] }]);
    nota(10, 'ALTA QUALIDADE', [['Item_SleepingBag', 'FORA DA BARRACA', 'RENDE IGUAL AOS OUTROS', A]], na(10, 'saco'));
    b(11, { n: 'Item_Pillow', titulo: 'TRAVESSEIRO NA MÃO', cor: V, at: na(11, 'travesseiro') }, [{ conta: [{ lab: 'CHÃO', derivado: 'retoma o 60% já falado na T3', ate: 60, un: '%', cor: R, at: na(11, 'No') }, { lab: 'COM TRAVESSEIRO', ate: 75, un: '%', cor: V, at: na(11, 'setenta') }] }]);
    nota(11, 'TRAVESSEIRO', [['Item_Pillow', 'TAMBÉM VALE', 'NO CHÃO DO MESMO QUADRADO', A]], na(11, 'mão'));
    b(12, { n: 'Mood_Sleepy', titulo: 'CHÃO: ACORDA ANTES', cor: R, at: na(12, 'chão') }, [fr_('CAMA, SOFÁ OU SACO', V, na(12, 'cama')), fr_('SEM ELES: TRAVESSEIRO', A, na(12, 'travesseiro'))]);
  },
};
