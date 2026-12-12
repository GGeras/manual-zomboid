// CURTA "Perdido na mata" (12/12) — cinematográfico em 3D, com o pensamento dele em off. Tempos de cada plano (s) = roteiros/curta-perdido-na-mata.md.
// Sem abertura padrão (Bruno, 12/12). Tempos no ritmo das falas do pensamento dele (epperdido.sfx.py). Cada plano começa em T + 0,2 s (ep-core).
// visual (Bruno, 12/12): só neste curta, roupa de sobrevivente com peças do jogo — coturno (Shoes_ArmyBoots), camisa xadrez vermelha (Shirt_Lumberjack),
// calça camuflada (Trousers_CamoGreen), colar com cruz (Necklace_Crucifix), bandagem com sangue no antebraço (Bandage_LeftLowerArm_Blood); mochila do canal;
// barba cerrada e cabelo médio. Foge da regra 3 (personagem sempre igual): publicar só com o ok do Jose.
window.EP = { pz: true, visual: { hair: 'grungey', beard: 'full', hairColor: '#4a3626', layers: ['armyboots', 'shirt_lumberjackred', 'bandage_larm_blood'], masks: ['leftleg', 'rightleg', 'crotch'],
  wear: [['M_trousers', 'trousersmesh_camogreen'], ['M_necklace_crucifix', 'necklacecrucifix']] },
  titles: [], extras() {} };
// tempos dos planos, câmeras, falas, look e fps: epperdido.plano.json (skill cinema-3d). fps 24 → render a 120 fps (__SUBQ).
carregarPlano('epperdido.plano.json');
