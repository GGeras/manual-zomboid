// TEASER "Diário de sobrevivente" (10/12) — anúncio do canal, câmera colada no personagem (opção A do Jose: por cima do ombro).
// Tempos de cada plano (s) = roteiros/teaser-diario-de-sobrevivente.md. Sem voz ainda (narração do diário entra pelo ElevenLabs).
// Sem abertura padrão do canal (Jose, 10/12): o teaser começa direto no quarto escuro.
window.EP = { pz: true, altaRes: true, T: [0, 3, 6, 9.5, 13, 16, 18.5, 20.5, 23.5], END: 28.5,
  scenes: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(at => ({ at })),
  titles: [{ i: 6, a: 'QUANTO TEMPO', b: 'VOCÊ DURARIA?' }], extras() {} };