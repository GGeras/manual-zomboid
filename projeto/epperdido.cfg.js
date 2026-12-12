// CURTA "Perdido na mata" (12/12) — cinematográfico em 3D, com o pensamento dele em off. Tempos de cada plano (s) = roteiros/curta-perdido-na-mata.md.
// Sem abertura padrão (Bruno, 12/12). Tempos no ritmo das falas do pensamento dele (epperdido.sfx.py). Cada plano começa em T + 0,2 s (ep-core).
// visual: barba cerrada e cabelo médio do jogo (Bruno, 12/12: muito tempo no apocalipse); cor um pouco mais escura e suja
window.EP = { pz: true, visual: { hair: 'grungey', beard: 'full', hairColor: '#4a3626' }, T: [0, 3.8, 7.3, 11.7, 15.6, 19.4, 22.6, 27, 31.8], END: 35.9,
  scenes: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(at => ({ at })),
  titles: [], extras() {} };
