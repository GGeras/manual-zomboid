# Traços

GERADO por `ferramentas/dados_jogo/extrair.py` (não editar). Fonte: `characters/character_traits.txt` + PTBR UI.json. Build Steam 26486631.
Dado bruto do jogo: para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).

Custo positivo = traço bom (gasta pontos); negativo = traço ruim (dá pontos).

| traço PT-BR | id | custo | só de profissão | descrição do jogo | XP inicial | receitas | exclui |
|---|---|---|---|---|---|---|---|
| Atlético | base:athletic | 10 |  | Velocidade de corrida maior.<br>Pode correr por mais tempo sem se cansar. | Aptidão Física +4 |  | Acima do Peso, Em Forma, Muito Acima do Peso, Fora de Forma, Sedentário, Muito Abaixo do Peso, Fumante |
| Musculoso | base:strong | 10 |  | Maior capacidade de repelir alvos com armas corpo a corpo.<br>Maior capacidade de carga. | Força +4 |  | Fraco, Forte, Franzino |
| Casca Grossa | base:thickskinned | 8 |  | Menor chance de sofrer arranhões ou mordidas. |  |  | Pele Frágil |
| Caçador | base:hunter | 8 |  |  | Pontaria +1, Rastreamento +1, Sneak +1, Lâminas Curtas +1, Abate +1 | Fazer Armadilha de Gravetos, Fazer Armadilha, Fazer Armadilha de Caixa, Fazer Armadilha de Caixa, Fazer Armadilha de Gaiola, MakeStagHeadTrophy |  |
| Habilidoso | base:handy | 8 |  | Constrói estruturas com mais rapidez e resistência. | Entalhamento +1, Manutenção +1, Alvenaria +1, Carpintaria +1 | Colocar Arame Farpado na Vassoura, Fazer Taco de Beisebol de Parafuso de Metal, Fazer Arma de Disco de Freio, Fazer Maul com Balde, Reforçar Taco de Beisebol, Reforçar Arma Curta, Reforçar Arma, Fazer Arma com Cabeça de Garfo de Jardim, Fazer Maul com Chaleira, Fazer Arma com Prego de Trilho de Trem, Fazer Clava de Prego de Trilho de Trem, MakeRailspikeIronPipe, MakeRailspikeLongHandle, MakeRailspikeWeapon, Fazer Arma com Pontas de Ancinho, Fazer Tábua com Serra, Fazer Clava com Lâmina de Serra, Fazer Lâmina de Serra com Cabo Longo, Fazer Tábua com Lâmina de Serra, Fazer Perna de Mesa com Lâmina de Serra, Fazer Arma de Madeira com Lâmina de Serra, Reforçar Arma com Placa de Metal, Fazer Clava com Cabeça de Pá, MakeScrewdriver |  |
| Sobrevivencialista | base:wildernessknowledge | 8 |  | Pode encontrar ervas medicinais e usá-las para preparar medicamentos e cataplasmas, além de fabricar ferramentas simples de pedra e osso.<br>Acende fogueiras mais rápido. | PlantScavenging +1, Lascamento +1, Manutenção +1, Entalhamento +1 | Remédios Herbais, Esculpir Lâmina de Pedra, RemakeLongStoneBlade, Esculpir Lâmina Longa de Pedra, Fazer Foice de Lâmina de Pedra, Queimar Lança, Moer Banana-da-terra, Moer Confrei, Moer Alho Selvagem, Amarrar na Ponta da Lança, Amarrar na Ponta da Lança com Arame, Afiar Osso Longo, Esculpir Anzol de Pesca de Osso, Esculpir Agulha de Costura de Osso, MakeBoneAwl, MakeStoneAwl, Esculpir Cinzel de Pedra, Esculpir Broca de Pedra, Entalhar Cabeça de Machado Grande de Pedra, Fazer Cabeça de Maul de Pedra, Clava de Osso, Esculpir Cabeça de Machado de Osso, Fazer Machado de Mandíbula, Fazer Vara de Pescar, Fazer Armadilha, MakeStoneBladeSaw, CarveBucket, CarveFleshingTool, Fazer Pedra de Amolar Rústica |  |
| Aprendiz Rápido | base:fastlearner | 6 |  | Ganha mais XP. |  |  | Engenhoso, Aprendiz Lento |
| Audição Aguçada | base:keenhearing | 6 |  | Raio de percepção maior. |  |  | Surdo, Ruim de Audição |
| Brigão | base:brawler | 6 |  |  | Machados +1, Contundentes Longos +1 | Colocar Arame Farpado na Vassoura, Fazer Taco de Beisebol de Parafuso de Metal, Reforçar Taco de Beisebol, Reforçar Arma Curta, Reforçar Arma, Reforçar Arma com Placa de Metal |  |
| Cicatrização Rápida | base:fasthealer | 6 |  | Se recupera rapidamente de ferimentos e doenças. |  |  | Cicatrização Lenta |
| Conhecimento em Ferraria | base:blacksmith | 6 |  | Pode usar uma bigorna para criar itens de metal. | Ferraria +2, Manutenção +1 | Advanced_Forge, Blast_Furnace, Charcoal_Burner_MetalDrum, Charcoal_Pit, Dome_Kiln, Forge, Smelting_Furnace, Forge_Primitive_Forge, Primitive_Furnace, Forge_Baking_Pan, Forge_Baking_Tray, Forge_Bucket, Forge_Ball_Peen_Hammer_Head, Forge_Clawhammer_Head, Forge_Cooking_Pot, Forge_Corkscrew, Forge_Crowbar, Forge_Crude_Shortsword_Blade, Forge_Crude_Sword_Blade, Forge_Door_Knob, Forge_Fine_Butter_Knives, Forge_Fine_Forks, Forge_Fine_Spoons, Forge_Fishing_Hooks, Forge_Forceps, Forge_Forks, Forge_Frying_Pan, Forge_Garden_Hoe_Head, Forge_Gardening_Trowel, Forge_Hand_Scythe_Head, Forge_Hinge, Forge_Hunting_Knife_Blade, Forge_Kettle, Forge_Kitchen_Knife_Blade, Forge_Large_Knife_Blade, Forge_Machete_Blade, Forge_Masons_Chisel, Forge_Masons_Trowel, Forge_Meat_Cleaver_Blade, Forge_Metalworking_Chisel, Forge_Metalworking_Pliers, Forge_Metalworking_Punch, Forge_File, Forge_Drill, Forge_Nails, Forge_Needle, Forge_Pick_Axe_Head, Forge_Roasting_Pan, Forge_Saucepan, Forge_Saw, Forge_Scissors, Forge_Scythe_Head, Forge_Spade_Head, Forge_Sheep_Shears, Forge_Sledgehammer_Head, Forge_Small_Knife, Forge_Small_Steel_Sheet, Forge_Smithing_Hammer_Head, Forge_Spoons, Forge_Steel_Sheet, Forge_Straight_Razor, Forge_Sword_Blade, Forge_Tongs, Forge_Tweezers, Fazer Pedra de Amolar Rústica, Forge_Heading_Tool, Forge_Draw_Plate, ForgeMaceHead, MakeSpikedClub, ForgeSpearHead, ForgeLongSpearHead, Forge_Wood_Axe_Head, Forge_Old_Axe_Head, Forge_Hand_Axe_Head, Forge_Fleshing_Tool, Forge_Cup, Forge_Buckle, Forge_Lantern, Forge_Carpentry_Chisel, Forge_Wrench | Conhecimento em Ferraria |
| Em Forma | base:fit | 6 |  |  | Aptidão Física +2 |  | Atlético, Muito Acima do Peso, Fora de Forma, Acima do Peso, Sedentário |
| Ex-Escoteiro | base:formerscout | 6 |  | Acende fogueiras mais rápido. | Primeiros Socorros +1, PlantScavenging +1, Pesca +1 | Fazer Vara de Pescar, Consertar Vara de Pescar, Fazer Engordo |  |
| Forte | base:stout | 6 |  | Maior capacidade de repelir alvos com armas corpo a corpo.<br>Maior capacidade de carga. | Força +2 |  | Fraco, Musculoso, Franzino |
| Atirador de Tiro ao Alvo | base:target_shooter | 5 |  |  | Pontaria +1 |  |  |
| Ginasta | base:gymnast | 5 |  |  | Lightfoot +1, Agilidade +1 |  |  |
| Trilheiro | base:hiker | 5 |  |  | PlantScavenging +1, Armadilhas +1 | Fazer Armadilha de Gravetos, Fazer Armadilha, Fazer Armadilha de Caixa |  |
| Corajoso | base:brave | 4 |  | Menor propensão a entrar em pânico. |  |  | Covarde, Agorafóbico, Claustrofóbico, Dessensibilização |
| Corredor | base:jogger | 4 |  |  | Corrida +1 |  |  |
| Costureiro | base:tailor | 4 |  |  | Costura +1 | KnitBalaclavaFace, KnitBalaclavaFull, KnitBeany, KnitDoily, KnitLegwarmers, KnitScarf, KnitSocks, KnitSweaterVest, KnitWoolyHat, SewCrudeLeatherBackpack, SewHideBoots, SewHidePants, SewHideSleepingBag, SewHideCoat, SewHideHoodie, SewHideJacket, SewHideRobe, SewHideHat, MakeTarpChestRig, AssembleSmallFramepack, AssembleLargeFramepack, AssembleAdvancedFramepack, AssembleAdvancedLargeFramepack, MakeGarbageBagTankTop, MakeTarpTankTop, MakeGarbageBagDress, MakeTarpDress, WeaveTwineShoes, SewLeatherCodpiece, SewLeatherGorget, SewHolster, SewHolsterDouble, MakeWesternBoots, SewBelt, SewLeatherToolRoll, SewSandals, SewLeatherGloves, SewLeatherWaterBag, SewBandolier, SewShellsBandolier, SewHideWallet, SewFurredHideCoat, SewFurredHideJacket, SewLeatherGaiter, SewLeatherVambrace, SewElbowPads, SewKneePads, SewLeatherPants, SewHideFannyBag, SewClothSatchel, SewDressKnees, SewLongjohns, SewShirt, SewSkirtKnees, SewTrousers, SewDressLong, SewLongjohnsBottom, SewShirtSleeveless, SewSkirtLong |  |
| Discreto | base:inconspicuous | 4 |  | Menor chance de chamar a atenção dos zumbis. |  |  | Chamativo |
| Faz-tudo | base:tinkerer | 4 |  |  | Manutenção +1 |  |  |
| Gracioso | base:graceful | 4 |  | Faz menos barulho ao se mover. |  |  | Desastrado |
| Herbalista | base:herbalist | 4 |  | Pode encontrar ervas medicinais e usá-las para preparar medicamentos e cataplasmas. | PlantScavenging +1 | Remédios Herbais, Moer Banana-da-terra, Moer Confrei, Moer Alho Selvagem, base:black sage growing season, base:broadleaf plantain growing season, base:comfrey growing season, base:common mallow growing season, base:wild garlic growing season | Herbalista |
| Jogador de Beisebol | base:baseballplayer | 4 |  |  | Contundentes Longos +1 | CarveBat |  |
| Olhos de Águia | base:eagleeyed | 4 |  | Transição de visibilidade mais rápida.<br>Arco de visão maior.<br>Miras de armas mais eficazes a longa distância. |  |  | Miopia |
| Organizado | base:organized | 4 |  | Maior capacidade de armazenamento nos recipientes. |  |  | Desorganizado |
| Pescador | base:fishing | 4 |  |  | Pesca +1 | Fazer Vara de Pescar, Consertar Vara de Pescar, Fazer Engordo |  |
| Resiliente | base:resilient | 4 |  | Menor propensão a doenças.<br>Zumbificação mais lenta. |  |  | Baixa Imunidade |
| Viciado em Adrenalina | base:adrenalinejunkie | 4 |  | Move-se mais rápido quando entra em pânico intenso. |  |  | Agorafóbico, Claustrofóbico, Covarde, Dessensibilização |
| Cozinheiro | base:cook | 3 |  | Conhece receitas culinárias. | Culinária +2, Abate +1 | Fazer Massa de Bolo, Preparar Massa de Torta, Preparar Massa de Pão, Preparar Baguete, Preparar Biscoitos, Preparar Biscoitos de Chocolate, Preparar Biscoitos de Aveia, Preparar Biscoitos Amanteigados, Preparar Biscoitos de Açúcar, Preparar Pizza, Preparar 2 Anéis de Cebola Empanados, Preparar Camarão Empanado, Fazer 4 Rolinhos de Repolho, Fazer Pote de Produtos, Fazer Guacamole | Cozinheiro |
| Engenhoso | base:crafty | 3 |  | Ganha mais XP em habilidades de Fabricação. |  |  | Aprendiz Rápido, Aprendiz Lento |
| Madrugador | base:needslesssleep | 3 |  | Precisa dormir menos. |  |  | Dorminhoco |
| Mecânico Amador | base:mechanics | 3 |  | Conhece modelos de veículos comuns e comerciais, além de saber consertá-los. | Mecânica +1 | Basic Mechanics, Intermediate Mechanics | Mecânico Amador |
| Olhos de Gato | base:nightvision | 3 |  | Melhor visão noturna. |  |  |  |
| Alvenaria | base:mason | 2 |  | Melhor ao construir estruturas de pedra e tijolo. | Alvenaria +2 | Advanced_Forge, Blast_Furnace, Dome_Kiln, Forge, Smelting_Furnace, Forge_Primitive_Forge, Primitive_Furnace |  |
| Andarilho | base:outdoorsman | 2 |  | Sofre menos com condições climáticas adversas. |  |  |  |
| Artesanato | base:artisan | 2 |  | Melhor em trabalhos com cerâmica e vidro. | Vidraria +1, Cerâmica +1 | MakeGlassJar, MakeGlassBottle, MakeDrinkingGlass, MakeWineGlass, MakeGlassPanel, MakeLanternGlass |  |
| Entalhamento | base:whittler | 2 |  | Pode entalhar itens de madeira e osso. | Entalhamento +2 | Afiar Osso, Afiar Osso Longo, Afiar Mandíbula, Esculpir Anzol de Pesca de Osso, Esculpir Agulha de Costura de Osso, CarveKnittingNeedles, CarveBat, Esculpir Cabeça de Machado de Osso, MakeBoneAwl, Esculpir Miçanga Grande de Osso, Esculpir 4 Miçangas Grandes de Osso, Entalhar Garfo de Madeira, Esculpir Garfo de Osso, CarveWoodenSpade, CarveGoblets, CarveBucket, CarveFleshingTool, CarveShortBat, CarveWhistle |  |
| Estômago Pequeno | base:lighteater | 2 |  | Precisa comer com menos frequência. |  |  | Comilão, Muito Acima do Peso |
| Estômago de Ferro | base:irongut | 2 |  | Menor chance de ter intoxicação alimentar. |  |  | Estômago Fraco |
| Hidratado | base:lowthirst | 2 |  | Precisa de menos água para sobreviver. |  |  | Sedento |
| Inventor | base:inventive | 2 |  | Precisa de níveis de habilidade menores para pesquisar receitas a partir de itens ou aprendê-las automaticamente. |  |  | Inventor |
| Jardineiro | base:gardener | 2 |  |  | Agricultura +1 | Fazer Cura Moscas com Cigarros, Fazer Cura Moscas com Tabaco Solto, Fazer Cura Moscas com Tabaco Mascável, Fazer Cura Mofo, Fazer Cura para Pulgões, Fazer Espantalho, base:carrot growing season, base:broccoli growing season, base:radish growing season, base:strawberry growing season, base:tomato growing season, base:potato growing season, base:cabbage growing season, base:corn growing season, base:kale growing season, base:sweet potato growing season, base:green pea growing season, base:onion growing season, base:garlic growing season, base:soybean growing season, base:basil growing season, base:chives growing season, base:cilantro growing season, base:oregano growing season, base:parsley growing season, base:sage growing season, base:rosemary growing season, base:thyme growing season, base:hops growing season, base:sugar beet growing season, base:bell pepper growing season, base:cauliflower growing season, base:cucumber growing season, base:habanero growing season, base:jalapeno growing season, base:leek growing season, base:lettuce growing season, base:pumpkin growing season, base:spinach growing season, base:sunflower growing season, base:turnip growing season, base:watermelon growing season, base:zucchini growing season, base:chamomile growing season, base:lemongrass growing season, base:marigold growing season, base:mint growing season, base:black sage growing season, base:broadleaf plantain growing season, base:comfrey growing season, base:common mallow growing season, base:wild garlic growing season, base:rose growing season, base:poppy growing season, base:lavender growing season, Fazer Pote de Produtos |  |
| Leitura Dinâmica | base:fastreader | 2 |  | Leva menos tempo para ler livros. |  |  | Leitura Lenta, Analfabeto |
| Mãos Ágeis | base:dextrous | 2 |  | Transfere itens do inventário rapidamente.<br>Sobe cordas mais depressa e tem menos chance de cair.<br>Leva menos tempo para posicionar a arma para o disparo. |  |  | Desajeitado |
| Nutricionista | base:nutritionist | 2 |  | Permite ver os valores nutricionais de qualquer alimento. |  |  | Nutricionista |
| Primeiros Socorros | base:firstaid | 2 |  |  | Primeiros Socorros +1 |  |  |
| Bom de Volante | base:speeddemon | 1 |  | Dirige muito rápido. |  |  | Ruim de Volante |
| Abaixo do Peso | base:underweight | 0 | profissão | Pouca força, pouca resistência e maior propensão a lesões. | Aptidão Física +-1 |  | Muito Acima do Peso, Muito Abaixo do Peso, Acima do Peso |
| Acima do Peso | base:overweight | 0 | profissão | Velocidade de corrida reduzida, pouca resistência e maior propensão a lesões. | Aptidão Física +-1 |  | Atlético, Em Forma, Emaciação, Muito Abaixo do Peso, Abaixo do Peso |
| Boa Pontaria | base:marksman | 0 | profissão | Maior precisão e dano com armas de fogo.<br>Recarga mais rápida. |  |  |  |
| Conhecimento em Ferraria | base:blacksmith2 | 0 | profissão | Pode usar uma bigorna para criar itens de metal. |  |  | Conhecimento em Ferraria |
| Coruja da Noite | base:nightowl | 0 | profissão | Requer pouco sono.<br>Fica mais alerta mesmo dormindo. |  |  |  |
| Cozinheiro | base:cook2 | 0 | profissão | Conhece receitas culinárias. |  |  | Cozinheiro |
| Dessensibilização | base:desensitized | 0 | profissão | Propensão muito menor ao pânico. <br>Ignora o desconforto. |  |  | Viciado em Adrenalina, Agorafóbico, Corajoso, Claustrofóbico, Covarde, Hemofóbico |
| Especialista em Machados | base:axeman | 0 | profissão | Corta árvores com mais eficiência.<br>Golpeia mais rápido com machados. |  |  |  |
| Herbalista | base:herbalist_prof | 0 | profissão | Pode encontrar ervas medicinais e usá-las para preparar medicamentos e cataplasmas. | PlantScavenging +1 | Remédios Herbais, Moer Banana-da-terra, Moer Confrei, Moer Alho Selvagem, base:black sage growing season, base:broadleaf plantain growing season, base:comfrey growing season, base:common mallow growing season, base:wild garlic growing season | Herbalista |
| Inventor | base:inventive_prof | 0 | profissão | Precisa de níveis de habilidade menores para pesquisar receitas a partir de itens ou aprendê-las automaticamente. |  |  | Inventor |
| Ladrão | base:burglar | 0 | profissão | Pode fazer ligação direta em veículos. Menor chance de quebrar travas de janelas. |  |  |  |
| Mecânico Amador | base:mechanics2 | 0 | profissão | Conhece modelos de veículos comuns e comerciais, além de saber consertá-los. |  |  | Mecânico Amador |
| Muito Abaixo do Peso | base:very underweight | 0 | profissão | Força e resistência muito baixas, além de maior propensão a lesões. | Aptidão Física +-2 |  | Atlético, Muito Acima do Peso, Acima do Peso, Comilão, Abaixo do Peso |
| Muito Acima do Peso | base:obese | 0 | profissão | Velocidade de corrida reduzida, resistência muito baixa e maior propensão a lesões. | Aptidão Física +-2 |  | Atlético, Emaciação, Em Forma, Estômago Pequeno, Muito Abaixo do Peso, Abaixo do Peso, Acima do Peso |
| Nutricionista | base:nutritionist2 | 0 | profissão | Permite ver os valores nutricionais de qualquer alimento. |  |  | Nutricionista |
| Ruim de Volante | base:sundaydriver | -1 |  | Dirige muito devagar. |  |  | Bom de Volante |
| Covarde | base:cowardly | -2 |  | Propensão muito maior a entrar em pânico. |  |  | Viciado em Adrenalina, Corajoso, Dessensibilização |
| Desajeitado | base:allthumbs | -2 |  | Transfere itens do inventário lentamente. Não consegue fabricar nada enquanto caminha.<br>Sobe cordas mais devagar e tem maior chance de cair.<br>Leva mais tempo para posicionar a arma para o disparo. |  |  | Mãos Ágeis |
| Desastrado | base:clumsy | -2 |  | Faz mais barulho ao se mover. |  |  | Gracioso |
| Estômago Fraco | base:weakstomach | -2 |  | Maior chance de ter intoxicação alimentar. |  |  | Estômago de Ferro |
| Leitura Lenta | base:slowreader | -2 |  | Demora mais para ler livros e outros textos. |  |  | Leitura Dinâmica, Analfabeto |
| Metabolismo Acelerado | base:weightloss | -2 |  | Tendência permanente a perder peso. Começa com o traço Abaixo do Peso. |  |  | Metabolismo Lento |
| Metabolismo Lento | base:weightgain | -2 |  | Tendência permanente a ganhar peso. Começa com o traço Acima do Peso. |  |  | Metabolismo Acelerado |
| Miopia | base:shortsighted | -2 |  | Menor distância de visão.<br>Transição de visibilidade mais lenta.<br>Miras de armas menos eficazes. |  |  | Olhos de Águia |
| Sedento | base:highthirst | -2 |  | Precisa de mais água para sobreviver. |  |  | Hidratado |
| Cicatrização Lenta | base:slowhealer | -3 |  | Recupera-se lentamente de ferimentos e doenças. |  |  | Cicatrização Rápida |
| Fumante | base:smoker | -3 |  | A tristeza aumenta quando não fuma tabaco.<br>O estresse e a tristeza diminuem depois de fumar tabaco. |  |  | Atlético |
| Agorafóbico | base:agoraphobic | -4 |  | Entra em pânico quando está ao ar livre. |  |  | Viciado em Adrenalina, Corajoso, Dessensibilização, Claustrofóbico |
| Baixa Imunidade | base:pronetoillness | -4 |  | Maior propensão a doenças.<br>Zumbificação mais rápida. |  |  | Resiliente |
| Chamativo | base:conspicuous | -4 |  | Maior chance de chamar a atenção dos zumbis. |  |  | Discreto |
| Claustrofóbico | base:claustrophobic | -4 |  | Entra em pânico em ambientes internos pequenos. |  |  | Viciado em Adrenalina, Agorafóbico, Corajoso, Dessensibilização |
| Comilão | base:heartyappetite | -4 |  | Precisa comer com mais frequência. |  |  | Estômago Pequeno, Muito Abaixo do Peso |
| Dorminhoco | base:needsmoresleep | -4 |  | Precisa dormir mais. |  |  | Madrugador |
| Ruim de Audição | base:hardofhearing | -4 |  | Raio de percepção menor.<br>Alcance auditivo menor. |  |  | Surdo, Audição Aguçada |
| Combatente Relutante | base:pacifist | -5 |  | Ganho reduzido de XP de combate. |  |  |  |
| Hemofóbico | base:hemophobic | -5 |  | Entra em pânico ao prestar primeiros socorros em si.<br>Não consegue prestar primeiros socorros a outras pessoas.<br>Fica sob estresse quando está coberto de sangue. |  |  | Dessensibilização |
| Ofegante | base:asthmatic | -5 |  | Perde resistência mais rápido. |  |  |  |
| Aprendiz Lento | base:slowlearner | -6 |  | Ganha menos XP. |  |  | Engenhoso, Aprendiz Rápido |
| Desorganizado | base:disorganized | -6 |  | Menor capacidade de armazenamento nos recipientes.<br>Afeta recipientes no mundo e bolsas, mas não o inventário principal. |  |  | Organizado |
| Fora de Forma | base:out of shape | -6 |  | Pouca resistência e regeneração lenta. | Aptidão Física +-2 |  | Atlético, Em Forma, Sedentário |
| Fraco | base:feeble | -6 |  | Menor capacidade de repelir alvos com armas corpo a corpo.<br>Menor capacidade de carga. | Força +-2 |  | Forte, Musculoso, Franzino |
| Sono Leve | base:insomniac | -6 |  | Diminui o cansaço mais lentamente ao dormir. |  |  |  |
| Pele Frágil | base:thinskinned | -8 |  | Maior chance de sofrer arranhões ou mordidas de zumbis. |  |  | Casca Grossa |
| Analfabeto | base:illiterate | -10 |  | Não consegue ler nenhum livro nem texto encontrado no mundo. |  |  | Leitura Dinâmica, Leitura Lenta |
| Emaciação | base:emaciated | -10 | profissão | Pouca força, pouca resistência e maior propensão a lesões. |  |  | Muito Acima do Peso, Acima do Peso |
| Franzino | base:weak | -10 |  | Capacidade muito menor de repelir alvos com armas corpo a corpo.<br>Capacidade de carga extremamente baixa. | Força +-5 |  | Fraco, Forte, Musculoso |
| Sedentário | base:unfit | -10 |  | Resistência muito baixa e regeneração de resistência lenta. | Aptidão Física +-4 |  | Atlético, Em Forma, Fora de Forma |
| Surdo | base:deaf | -12 |  | Não ouve nenhum som. |  |  | Ruim de Audição, Audição Aguçada |
