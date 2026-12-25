// CURTA "Helicóptero" (13/12) — cinematográfico em 3D (skill cinema-3d). Sem abertura padrão; logo no fim.
// Personagem do curta (Bruno, 13/12: personagem diferente do manual de dicas, roupa que faz sentido na história): caçador acampado na mata,
// tudo do jogo — chapéu camuflado (Hat_BonnieHat_CamoGreen), colete de caça laranja (Vest_Hunting_Orange: quer ser visto do alto),
// camisa de manga longa camuflada (Tshirt_LongSleeve_HuntingCamo), calça camuflada (Trousers_HuntingCamo), bota de trilha (Shoes_HikingBoots),
// cabelo curto de chapéu (Bob_Hair_ShortHat) e cavanhaque (Bob_Beard_Goatee) ruivo-escuro. Sem mochila: ela fica na barraca.
window.EP = { pz: true, visual: { skin: 'malebody04', hair: 'shorthat', beard: 'goatee', hairColor: '#7a4a2a', pack: null,
  layers: ['armyboots_desert', 'tshirt_longsleeve_camotree'], masks: ['leftleg', 'rightleg', 'crotch'],
  wear: [['M_trousers', 'trousers_camotree'], ['M_huntingvest', 'huntingvest_orange']], hat: ['m_bonniehat', 'bonniehat_camogreen'] },
  titles: [], extras() {} };
// tempos dos planos, câmeras, falas, look e fps: epheli.plano.json. fps 24 → render a 120 fps (__SUBQ).
carregarPlano('epheli.plano.json');
