---
tema: armadilhas
status: validado
atualizado: 2026-12-05
---
# Armadilhas — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| arm-habilidade | Habilidade "Armadilhas": aumenta as chances de capturar um animal em uma armadilha e permite fabricar armadilhas melhores | B42.22 | arquivos do jogo B42.22: media/lua/shared/Translate/PTBR/IG_UI.json IGUI_perks_Trapping_Description | |
| arm-tipos | 6 armadilhas: Armadilha de Caixa (dois modelos), Armadilha de Gaiola, Armadilha de Laço, Armadilha de Gravetos e Ratoeira | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/TrapDefinition.lua + ItemName.json | |
| arm-presas | Gravetos pega só pássaro; Ratoeira só camundongo e rato; Caixa, Gaiola e Laço pegam coelho, esquilo e guaxinim | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/TrapDefinition.lua | |
| arm-longe | A armadilha com isca só captura quando você está longe o bastante (área descarregada); a conta é feita a cada hora do jogo | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua checkForAnimal + SurvivalGuide_trapping_description | ep36 |
| arm-isca-certa | Cada animal só vem com a isca dele. Ex.: coelho e guaxinim: Cenouras 45, Alface, Repolho e Pimentão 40; esquilo: Manteiga de Amendoim e Cereal 45, Amendoins, Maçã e Milho 40; pássaro: insetos, minhoca e pão 50; camundongo e rato: Queijo 60 | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/TrapDefinition.lua | ep36 |
| arm-isca-fresca | A isca só funciona fresca e envelhece 1 por dia na armadilha. Ex. em dias: Repolho 2; Alface e Pão 3; Tomate e Minhoca 4; Maçã e Pimentão 5; Cenouras 6; Queijo e insetos 14; Batata 28; Cereal, Amendoins e Manteiga de Amendoim não estragam | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua checkBaitFreshness/EveryDays + projectzomboid.jar isItemFresh + items DaysFresh | ep36 |
| arm-isca-some | A cada hora sem captura a isca pode sumir (chance: Laço 1/20, Caixa e Gravetos 1/25, Gaiola 1/30, Ratoeira 1/60), mesmo com você perto | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua checkDestroy + media/lua/server/Traps/TrapDefinition.lua trapStrength | |
| arm-recolocar | Capturou, a isca é consumida: tem que colocar outra | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua setAnimal/removeBait | ep36 |
| arm-horario | Coelho, esquilo e guaxinim só caem das 19h às 5h; pássaro, rato e camundongo a qualquer hora | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/TrapDefinition.lua minHour/maxHour + media/lua/server/Traps/STrapGlobalObject.lua checkTime | ep36 |
| arm-lugar | O lugar manda. Coelho, esquilo e guaxinim: cidade 2, vegetação 10, mata 12, mata fechada 15. Pássaro: fazenda 35, cidade 30, mata 20. Camundongo: fazenda 60, cidade 50, mata 10. Rato: fazenda 50, cidade 30, mata 10 | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/TrapDefinition.lua zone | ep36 |
| arm-nivel | Cada nível de Armadilhas soma 1,5 nas duas rolagens (isca+armadilha e lugar). Vale o nível de quem colocou, na hora de colocar: subiu de nível, recolha e coloque de novo | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua testForAnimal + media/lua/shared/Traps/TrapSystem.lua initObjectModData | ep36 |
| arm-colocar | Não dá para colocar junto de cerca que se pula, de janela, em árvore ou fora de chão firme | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/BuildingObjects/TrapBO.lua isValid + media/lua/server/Traps/STrapGlobalObject.lua checkForWallExploit | |
| arm-quebra | Longe e sem captura, há chance pequena a cada hora de a armadilha ser destruída, deixando material no chão | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua checkDestroy/spawnDestroyItems | |
| arm-barulho | Animal preso faz barulho que pode atrair zumbis (perto de você) | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua addSound + STrapSystem.lua EveryTenMinutes | ep36 |
| arm-vivo | Coelho, guaxinim, rato e camundongo podem sair vivos; quanto mais tempo presos, mais fome e sede (podem morrer). Pássaro e esquilo saem mortos | B42.22 | arquivos do jogo B42.22: media/lua/server/Traps/STrapGlobalObject.lua addAliveAnimal + media/lua/server/Traps/TrapDefinition.lua canBeAlive | |
| arm-aprender | Revista "Caça de Animais de Pequeno Porte" ensina o Laço; "The Hunter", Caixa de madeira e Gravetos; "Reserva de Vida Selvagem", Caixa e Gaiola. Sem revista: Gravetos no nível 2, Caixa de madeira 4, Gaiola 5, Laço 6, Caixa 8 | B42.22 | arquivos do jogo B42.22: media/scripts/generated/items/literature.txt LearnedRecipes + media/scripts/generated/recipes/recipes_trapping.txt AutoLearnAny | ep36 |
| arm-comeca | Guarda Florestal começa sabendo as cinco receitas; o traço Trilheiro, Gravetos, Laço e Caixa de madeira | B42.22 | arquivos do jogo B42.22: media/scripts/generated/characters/character_professions.txt + character_traits.txt GrantedRecipes | |
| arm-receitas | Gravetos: 4 gravetos + barbante. Laço: tábua + 2 barbantes (serra; Armadilhas 1). Caixa de madeira: 3 tábuas + 5 pregos (serra, martelo). Caixa: 4 tábuas + 7 pregos (serra, martelo; Carpintaria 1, Armadilhas 2). Gaiola: 5 arames (alicate; Armadilhas 3) | B42.22 | arquivos do jogo B42.22: media/scripts/generated/recipes/recipes_trapping.txt | |
