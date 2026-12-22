---
tema: sementes
status: validado
atualizado: 2026-12-05
---
# Sementes e reserva da horta — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Prazos de crescimento dependem da velocidade de plantio do sandbox: não prometer dias fixos.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| sem-estagio | A semente só sai da colheita quando a planta passa do ponto maduro e fica "Florescendo"; colher antes disso não dá semente | B42.22 | arquivos do jogo B42.22: media/lua/server/Farming/farming_vegetableconf.lua grow() (nbOfGrow == fullGrown → hasSeed) + SFarmingSystem.lua harvest(); farming_vegetableconf.lua getObjectPhase (hasSeed → Farming_In_bloom); PTBR Farming.json | |
| sem-quantidade | Na colheita com sementes vem metade do número de colhidos (arredondado para baixo, mínimo 1), além da colheita | B42.22 | arquivos do jogo B42.22: media/lua/server/Farming/SFarmingSystem.lua harvest() (seedPerVeg padrão 0,5) | |
| sem-apodrece | Esperou demais depois do estágio de sementes: a planta apodrece | B42.22 | arquivos do jogo B42.22: media/lua/server/Farming/farming_vegetableconf.lua grow() (nbOfGrow > fullGrown → rottenThis; prazo rotTime ou metade de timeToGrow) | |
| sem-cuidado | A planta só chega às sementes se continuar com água suficiente e sem doença forte | B42.22 | arquivos do jogo B42.22: media/lua/server/Farming/farming_vegetableconf.lua grow()/badPlant() | |
| sem-direto | Repolho, cenoura, brócolis, couve-flor, alface, couve, espinafre, rabanete, nabo e beterraba só se plantam com a semente própria | B42.22 | arquivos do jogo B42.22: media/lua/server/Farming/farming_vegetableconf_vegetables.lua seedName/seedTypes (Turnip: TurnipSeed) | |
| sem-proprio | Batata, batata-doce, cebola, alho, milho, ervilha e soja podem ser plantados com o próprio alimento | B42.22 | arquivos do jogo B42.22: media/lua/server/Farming/farming_vegetableconf_vegetables.lua seedTypes | |
| sem-inteiro | Para plantar o alimento ele precisa estar inteiro, não podre, não cozido e não queimado | B42.22 | arquivos do jogo B42.22: media/lua/client/Farming/ISUI/ISFarmingMenu.lua predicateGoodSeed | |
| sem-fruto | "Coletar Sementes" tira semente de tomate, pimentão, pepino, abóbora, melancia, abobrinha, morango, habanero e jalapeño: 1 fruto inteiro dá 1 semente, com faca ou pinça; aceita até fruto podre | B42.22 | arquivos do jogo B42.22: media/scripts/generated/recipes/recipes_farming.txt CollectSeeds + Tooltip_Recipe_RequireWholeVegetable | |
| sem-uma | Cada quadrado plantado gasta 1 semente | B42.22 | arquivos do jogo B42.22: media/lua/client/Farming/ISUI/ISFarmingMenu.lua canPlow (seedAvailable/1) | |
| sem-pacote | Abrir um pacote dá 5 sementes e o pacote vazio; 5 sementes e um pacote vazio voltam a formar um pacote | B42.22 | arquivos do jogo B42.22: media/scripts/generated/recipes/recipes_farming.txt OpenPacketOfSeeds/PutSeedsInPacket | |
| sem-nao-estraga | Os itens "Sementes de ..." de repolho, cenoura e batata não têm prazo de validade; já o tomate fresco dura 4 dias e apodrece em 12 | B42.22 | arquivos do jogo B42.22: media/scripts/generated/items/normal.txt e food.txt (DaysFresh/DaysTotallyRotten) | |
| sem-ficha | Ler o pacote de sementes (ou o pacote vazio) de repolho ensina a receita da época do repolho; com ela, ou com Agricultura 6, o menu de plantar mostra a ficha da planta: nível de água, tempo de crescer e época de plantio | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/scripts/generated/items (CabbageBagSeed2/_Empty: LearnedRecipes base:cabbage growing season, ReadType photo); media/lua/client/Farming/ISUI/ISFarmingMenu.lua canPlow/plantInfo (isRecipeActuallyKnown or getPerkLevel(Farming) >= 6) | 48 |
| rep-agua | Repolho pede nível de água 80 no solo | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/server/Farming/farming_vegetableconf_vegetables.lua Cabbages waterLvl 80 / waterNeeded 80 | 48 |
| rep-meses | Repolho: melhor mês março e maio (chance de colheita extra, maior com Agricultura alta); julho é mês desfavorável (chance de a planta nascer condenada). Vale com "Estações de Crescimento das Plantas" ligada, o padrão | B42.22 | arquivos do jogo B42.22 (Steam 26486631): farming_vegetableconf_vegetables.lua Cabbages bestMonth {3,5} riskMonth {7}; SPlantGlobalObject.lua seed() (isBestMonth: ZombRand(20) < 9+skill → bonusYield; isRiskMonth: ZombRand(20) < 11−skill → cursed); Sandbox/Apocalypse.lua PlantGrowingSeasons = true | 48 |
| rep-colheita | Cada pé de repolho dá 2 a 4 repolhos com saúde 50; cada 10 de saúde acima disso soma 1, até 6 a 8 (7 a 9 com a colheita extra do melhor mês); pulgão e lesma tiram | B42.22 | arquivos do jogo B42.22 (Steam 26486631): farming_vegetableconf.lua getVegetablesNumber (healthModifier, minVegAutorized/maxVegAutorized, bonusYield, pestModifier); Cabbages minVeg 2 maxVeg 4 minVegAutorized 6 maxVegAutorized 8 | 48 |
| sem-paga | Colhendo florescendo, cada pé devolve pelo menos 1 semente: 5 pés florescendo devolvem 5 ou mais sementes, o bastante para um pacote | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/server/Farming/SFarmingSystem.lua harvest() (math.max(floor(numberOfVeg × 0,5), 1)) + recipes_farming.txt PutSeedsInPacket | 48 |
| agr-pacotes-epoca | Os pacotes de sementes de rabanete, couve, alface e batata também ensinam a época da própria planta, como o de repolho | B42.22 | media/scripts/generated/items/literature.txt (RedRadishBagSeed2, KaleBagSeed, LettuceBagSeed, PotatoBagSeed2: ReadType photo, LearnedRecipes "… growing season") | |
