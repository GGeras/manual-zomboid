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
  pz: true, versao: 'BUILD 42.22', sfxDaCena: true, itens: [],
  vivo: { cor: 1.1, contraste: 1.06, brilho: 1.18 },
  OFF: 0.1, cauda: 36, semAbertura: true,
  pausas: [0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.1],
  T: [0.0, 3.04, 7.42, 10.58, 15.54, 23.32, 27.29, 33.74, 37.37, 42.35, 45.67, 52.08, 60.29, 66.31], END: 68.6,
  PAL: [[0.04, 0.51, 0.7, 1.38, 1.65, 1.81, 2.4, 2.49], [0.42, 0.72, 1.11, 1.41, 1.65, 1.77, 2.04, 2.79, 2.95, 3.25, 3.72], [0.41, 1.15, 1.44, 1.76, 2.29], [0.42, 0.78, 0.86, 1.42, 1.5, 2.08, 2.28, 2.38, 2.88, 3.02, 3.23, 3.41, 4.14, 4.16], [0.4, 1.21, 1.28, 1.92, 2.11, 2.4, 2.62, 2.74, 3.51, 3.57, 3.94, 4.33, 4.5, 4.8, 5.1, 5.15, 5.94, 6.01, 6.49, 6.86, 7.03], [0.41, 0.61, 0.64, 0.74, 1.03, 1.41, 1.75, 1.85, 2.58, 2.8, 3.14, 3.43], [0.4, 0.64, 0.96, 1.04, 1.72, 1.82, 2.21, 2.46, 2.53, 3.15, 3.22, 3.6, 3.73, 4.05, 4.85, 4.95, 5.45, 5.71], [0.4, 0.61, 0.99, 1.77, 1.97, 2.13, 2.37, 2.83], [0.42, 0.74, 0.85, 1.41, 1.58, 2.15, 2.31, 2.7, 3.05, 3.22, 3.44, 3.57, 3.86, 4.05], [0.4, 0.81, 1.12, 1.3, 1.78, 1.87, 2.33, 2.51, 2.65], [0.4, 0.47, 0.78, 0.89, 1.09, 1.48, 2.02, 2.15, 2.53, 2.7, 3.31, 3.6, 3.71, 4.35, 4.4, 4.75, 5.33, 5.63, 5.74], [0.42, 0.68, 0.96, 1.54, 1.89, 2.02, 2.4, 2.52, 2.97, 3.32, 3.61, 3.7, 4.28, 4.49, 4.66, 5.15, 5.39, 5.73, 5.91, 6.09, 6.32, 7.22, 7.39], [0.4, 0.88, 0.99, 1.05, 1.21, 1.69, 2.21, 2.51, 2.72, 3.26, 3.54, 4.39, 4.58, 5.18], [0.4, 0.67, 0.81, 0.92, 1.35, 1.55]],
  scenes: TXT.map((_, k) => ({ at: k, lab: LAB })),
  titles: [
    { i: 0, a: "DORMIU", b: "NO CHÃO?", col: 'red', size: 104 },
    { i: 1, a: "O QUE É", b: "CHÃO", col: 'yellow', size: 104 },
    { i: 2, a: "CADA LUGAR", b: "DESCANSA", col: 'green', size: 96 },
  ],
  extras(H) {
    const Q = H.modal, { fr, V, A, R, esconde } = Q, E = window.EP;
    const na = (i, frag) => { const t = TXT[i], p = t.indexOf(frag); const w = t.slice(0, p).split(/\s+/).filter(Boolean).length; return fr(i, 0) + Math.round((E.PAL[i]?.[w] ?? 1) * 30) - 2; };
    const b = (k, h, linhas) => { const id = Q.bloco(k, h, linhas); esconde(id, fr(k + 1, 0)); return id; };
    const nota = (k, titulo, itens, at) => Q.notas(k, { titulo, cor: A, itens, at, ate: fr(k + 1, 0) });
    b(1, { n: 'Item_Mattress', titulo: 'CHÃO', cor: R, at: na(1, 'móvel'), cresce: true }, [{ frase: 'SEM MÓVEL NEM SACO', cor: R, at: na(1, 'móvel') + 4 }]);
    b(2, { n: 'Mood_Sleepy', titulo: 'SONOLÊNCIA', cor: A, at: na(2, 'Dormindo'), cresce: true }, [{ frase: 'SÓ SAI DORMINDO', cor: A, at: na(2, 'Dormindo') + 4 }, { frase: 'CADA LUGAR DESCANSA DIFERENTE', cor: V, at: na(2, 'diferente') }]);
    nota(1, 'BLOQUEIO', [['Mood_Panicked', 'COM PÂNICO', 'NÃO DEIXA DORMIR', A]], na(1, 'embaixo'));
    nota(2, 'ANTES DE DESCANSAR', [['Mood_Sleepy', 'PEGAR NO SONO', 'ATÉ LÁ NÃO DESCANSA', A]], na(2, 'lugar'));
  },
};
