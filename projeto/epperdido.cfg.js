// CURTA "Perdido na mata" (12/12) — cinematográfico em 3D, com o pensamento dele em off. Tempos de cada plano (s) = roteiros/curta-perdido-na-mata.md.
window.__SUBQ = true;   // 60 fps de verdade (meio-quadro, ep3d.js); a 30 fps não muda nada
// Sem abertura padrão (Bruno, 12/12). Tempos no ritmo das falas do pensamento dele (epperdido.sfx.py). Cada plano começa em T + 0,2 s (ep-core).
// visual (Bruno, 12/12): só neste curta, roupa de sobrevivente com peças do jogo — coturno (Shoes_ArmyBoots), camisa xadrez vermelha (Shirt_Lumberjack),
// calça camuflada (Trousers_CamoGreen), colar com cruz (Necklace_Crucifix), bandagem com sangue no antebraço (Bandage_LeftLowerArm_Blood); mochila do canal;
// barba cerrada e cabelo médio. Foge da regra 3 (personagem sempre igual): publicar só com o ok do Jose.
window.EP = { pz: true, visual: { hair: 'grungey', beard: 'full', hairColor: '#4a3626', layers: ['armyboots', 'shirt_lumberjackred', 'bandage_larm_blood'], masks: ['leftleg', 'rightleg', 'crotch'],
  wear: [['M_trousers', 'trousersmesh_camogreen'], ['M_necklace_crucifix', 'necklacecrucifix']] }, T: [0, 3.8, 7.3, 11.7, 15.6, 19.4, 22.9, 26.1, 30.5, 35.3], END: 39.4,   // 5 = acende o cigarro (Bruno, 12/12)
  scenes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(at => ({ at })),
  titles: [], extras() {} };
