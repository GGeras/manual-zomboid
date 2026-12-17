---
tema: agricultura
status: validado
atualizado: 2026-12-17
---
# Agricultura — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Arquivos: `lua/server/Farming/` do jogo B42.22 do Jose. Padrão Apocalipse: `PlantGrowingSeasons = true` (`lua/shared/Sandbox/Apocalypse.lua`).

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| agr-meses-plantio | Cada planta tem meses de plantio (Época de Plantio) | B42.22 | arquivos do jogo B42.22 do Jose: farming_vegetableconf_vegetables.lua sowMonth; PTBR Farming.json Farming_Tooltip_InSeason | 28 |
| agr-fora-do-mes | Plantou fora dos meses de plantio: a planta nasce condenada (cursed) e perde mais saúde (multiplicador ×2) | B42.22 | arquivos do jogo B42.22 do Jose: SPlantGlobalObject.lua seed() (not isSowMonth → cursed); SFarmingSystem.lua changeHealth badMultiplier | 28 |
| agr-sem-nov-dez | Nenhuma planta tem novembro ou dezembro nos meses de plantio | B42.22 | arquivos do jogo B42.22 do Jose: sowMonth de todas as plantas em farming_vegetableconf_vegetables.lua e _herbs.lua (meses 2 a 10) | 28 |
| agr-mes-batata | Batata: plantio de fevereiro a abril | B42.22 | arquivos do jogo B42.22 do Jose: farming_vegetableconf_vegetables.lua Potatoes sowMonth {2,3,4} | 28 |
| agr-mes-tomate | Tomate: plantio de abril a junho | B42.22 | arquivos do jogo B42.22 do Jose: farming_vegetableconf_vegetables.lua Tomato sowMonth {4,5,6} | 28 |
| agr-mes-repolho-cenoura | Repolho e cenoura: plantio de fevereiro a julho | B42.22 | arquivos do jogo B42.22 do Jose: farming_vegetableconf_vegetables.lua Cabbages e Carrots sowMonth {2..7} | 28 |
| agr-agua-nivel | Cada planta pede um nível de água no solo (Nível de água na planta) | B42.22 | arquivos do jogo B42.22 do Jose: props waterLvl / waterNeeded; PTBR Farming.json Farming_Water_levels | 28 |
| agr-agua-tomate-cenoura | Tomate pede água alta (70); a cenoura, depois do primeiro estágio, pede bem menos (30) | B42.22 | arquivos do jogo B42.22 do Jose: Tomato waterLvl 70; Carrots waterNeeded 70 (início) e waterLvl 30 (demais estágios); farming_vegetableconf.lua grow() | 28 |
| agr-agua-falta | Água um pouco abaixo: cresce mais devagar; bem abaixo: não cresce e perde saúde | B42.22 | arquivos do jogo B42.22 do Jose: farming_vegetableconf.lua calcWater (−10% atrasa, −30% não cresce, abaixo disso −2); SFarmingSystem.lua changeHealth | 28 |
| agr-chuva | A chuva rega as plantas ao ar livre | B42.22 | arquivos do jogo B42.22 do Jose: SFarmingSystem.lua checkWater (isRaining and exterior) | 28 |
| agr-mato-dobro | Mato (Ervas Daninhas) no quadrado dobra a perda de saúde; somado à planta condenada, o efeito se multiplica | B42.22 | arquivos do jogo B42.22 do Jose: SFarmingSystem.lua changeHealth (hasWeeds → badMultiplier ×2); PTBR Farming_Weeds | 28 |
| agr-mato-doenca | Planta doente com mato dá chance dupla de a doença passar para as plantas vizinhas | B42.22 | arquivos do jogo B42.22 do Jose: SFarmingSystem.lua diseaseClosePlant (hasWeeds → segunda rolagem) | 28 |
| agr-inverno | No inverno, ao ar livre, só as plantas resistentes ao frio escapam; o repolho é uma delas | B42.22 | arquivos do jogo B42.22 do Jose: SFarmingSystem.lua changeHealth (Winter and not coldHardy → cursed); Cabbages coldHardy = true | 28 |
| bat-agua | Batata pede nível de água 70 do plantio até a planta crescer pela primeira vez e 60 daí em diante | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/server/Farming/farming_vegetableconf_vegetables.lua Potatoes (waterNeeded 70, waterLvl 60); farming_vegetableconf.lua grow() | 53 |
| bat-meses | Batata: março é o melhor mês (chance de colheita extra) e abril é mês de risco (chance de a planta nascer condenada) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): farming_vegetableconf_vegetables.lua Potatoes bestMonth {3} riskMonth {4}; SPlantGlobalObject.lua seed() | 53 |
| bat-colheita | Cada pé de batata dá 3 ou 4 batatas com saúde 50; cada 10 de saúde acima soma 1, até 5 a 9 (mais 1 com a colheita extra); pulgão tira, lesma não ataca a batata | B42.22 | arquivos do jogo B42.22 (Steam 26486631): farming_vegetableconf.lua getVegetablesNumber + Potatoes minVeg 3 maxVeg 4 minVegAutorized 5 maxVegAutorized 9 slugsProof | 53 |
| comp-podre | A composteira transforma comida podre em composto e consome o item; esterco também vale. A minhoca não é consumida | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar IsoCompost.update (isRotten ou tag IsCompostable; só Base.Worm tem base:cantcompost) | 56 |
| comp-tempo | Tempo de compostagem no padrão Apocalipse: 2 semanas | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar SandboxOptions.getCompostHours (opção 2 = 336 h) + media/lua/shared/Sandbox/Apocalypse.lua CompostTime = 2 | 56 |
| comp-minhoca | Com 2 ou mais minhocas frescas na composteira, cada item compostado cria uma minhoca nova. Composteira ao ar livre no inverno não cria | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar IsoCompost.update | 56 |
| comp-receita | Composteira (Básica): Carpintaria 3. Composteira (Artesanal): Carpintaria 6. As duas: martelo, 4 Tábuas e 4 Pregos | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/scripts/generated/entities/outdoors/entity_composter.txt + media/lua/client/Entity (CraftRecipe_BuildMenu.lua) | 56 |
| comp-retirar | Retirar composto precisa de um Saco de Composto não cheio ou de um saco vazio, com pelo menos 2,5% na composteira; 10% por saco | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/client/ISUI/ISWorldObjectContextMenu.lua handleCompost | 56 |
| comp-planta | Composto vale uma vez por planta, adianta o crescimento e não mata a planta | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/server/Farming/SPlantGlobalObject.lua fertilize/fertilize2 (compostPlant) | 56 |
| adubo-dose | Fertilizante repetido na mesma planta tira saúde: na 2ª dose −25; da 3ª em diante amaldiçoa a planta e pode matar | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/server/Farming/SPlantGlobalObject.lua fertilize | 56 |
