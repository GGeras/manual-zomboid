---
tema: cozinhar
status: validado
atualizado: 2026-11-19
---
# Cozinhar — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| cozinha-agua | Água contaminada: 'Imprópria para consumo. Esterilize em um forno ou sobre o fogo.' Beber quando o aviso sumir | B42.22 | arquivos do jogo do Jose (B42.22): lua/shared/Translate/PTBR/Tooltip.json (Tooltip_item_TaintedWater) | 14 |
| cozinha-carne-crua | Carne crua é perigosa crua (DangerousUncooked) e pode dar Mal-estar; cozinhar antes | B42.22 | arquivos do jogo do Jose (B42.22): scripts/generated/items/food.txt (Steak/Chicken DangerousUncooked = true) + PTBR Moodles_Sick = Mal-estar | 14 |
| cozinha-energia | Fogão elétrico e micro-ondas precisam de energia; a rede cai em semanas no padrão Apocalipse e não volta | B42.22 | arquivos do jogo do Jose (B42.22): lua/shared/Sandbox/Apocalypse.lua (ElecShut/ElecShutModifier 14) + pzfans cooking B42.20.4 | 14 |
| cozinha-fogo-sem-luz | Sem energia: fogueira, lareira e churrasqueira cozinham | B42.22 | pzfans cooking (B42.20.4); lareira confirmada pelo Jose (18/11) | 14 |
| cozinha-panela | Ensopado: panela com água, até 6 ingredientes, cozinha no fogo (Panela de Ensopado) | B42.22 | arquivos do jogo do Jose (B42.22): scripts/generated/evolvedrecipes.txt (Stew MaxItems 6, MinimumWater, Cookable) + PTBR ItemName | 14 |
| cozinha-podre | Comida podre só entra em receita com Culinária 7 e rende pouco | B42.20.4 | pzfans cooking (B42.20.4) + pzwiki Cooking (concorda no nível 7) | 14 |
| cozinha-queimada | Comida que passa do tempo no fogo queima; queimada não serve como ingrediente; tirar quando pronta | B42.20.4 | arquivos do jogo do Jose (B42.22): food.txt (MinutesToCook/MinutesToBurn) + pzfans cooking B42.20.4 | 14 |
| cozinha-nivel-nutricao | Prato montado (sopa, ensopado, salada, sanduíche etc.): cada nível de Culinária faz o ingrediente gastar 3% menos de si para dar a mesma fome ao prato (nível 10: 30% menos) e multiplica as calorias e nutrientes que ele passa por 1 + nível/15 (nível 5: ×1,33; nível 10: ×1,67) | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): EvolvedRecipe.addItem (getPerkLevel Cooking; gasto = uso × (1 − 3 × nível/100); calorias, proteínas, carboidratos e gorduras × (nível/15 + 1)) | |
| cozinha-podre-rende | Ingrediente podre só entra no prato com Culinária 7 ou mais; com 7–8 ele passa só 5% da fome que tem, com 9–10 passa 10% | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): EvolvedRecipe.isItemUsableInRecipe (isRotten e nível < 7 bloqueia) + EvolvedRecipe.addItem (nível 7/8: 0,05 × fome; 9/10: 0,1 × fome) | |
| cog-cozinhar | Cozinhar não tira o veneno do cogumelo | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar Food.update (ao cozinhar limpa só isTainted; não chama setPoisonPower) | |
| cog-prato-caveira | Cogumelo com veneno posto num prato passa a força inteira para o prato, e quem montou vê a caveira nele mesmo sem Herbalista (outra pessoa só vê com Culinária 5 ou mais) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar EvolvedRecipe.addPoison (soma poisonPower; modData addedPoisonBy = nome de quem montou) + IsoGameCharacter.isKnownPoison + media/lua/client/ISUI/ISInventoryPane.lua linha 2331; Salada: base Tigela | |
| est-cozinhar-idade | Cozinhar carne não zera a idade dela; só panelas e tigelas de arroz e de macarrão ficam com idade zero ao cozinhar | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar Food.update (setAge(0) só para RicePot, PastaPot, RicePan, PastaPan, WaterPotRice, WaterPotPasta, WaterSaucepanRice, WaterSaucepanPasta, RiceBowl, PastaBowl) | |
| prato-variedade | Prato montado (sopa, ensopado, salada etc.) começa com tristeza e tédio 0, seja qual for o valor do arquivo. Cada ingrediente diferente tira 5 de tristeza | B42.22 | jar EvolvedRecipe.addItem (setUnhappyChange(0) e setBoredomChange(0) ao criar; depois tristeza −(5 − 5 × repetições)) | |
| prato-repetido | Ingrediente repetido no mesmo prato: o 2º igual não muda a tristeza, o 3º põe 5, o 4º põe 10 ou mais; o prato para em +25. Seis iguais chegam a +25 em qualquer nível de Culinária. A comparação é pelo item exato (Lata de Milho e Milho são diferentes) | B42.22 | jar EvolvedRecipe.addItem (conta getFullType em extraItems; teto 25.0) | |
| prato-limite-nivel | Culinária 0: do 4º ingrediente em diante há penalidade mesmo sem repetir. Tristeza acumulada com 1 a 6 diferentes: −5, −10, −15, −15, −10, 0. Do nível 3 em diante: −5 por ingrediente até −30. Nos níveis 1 e 2 a conta é irregular (6 diferentes: −35 e −45) | B42.22 | jar EvolvedRecipe.addItem (se extraItems.size() − 2 > nível: repetições += size − 2 − nível × 3) | |
| prato-tempero | Tempero não conta no limite de ingredientes e cada tipo entra uma vez por prato, com pelo menos 1 ingrediente já dentro (sopa, ensopado, salada, frigideira). Tira da tristeza e do tédio 2 vezes o que ele usa: Sal 2 e 2; Cubo de Caldo 6 e 6 no ensopado | B42.22 | jar EvolvedRecipe.useSpice (uso × 200 em UnhappyChange e BoredomChange; entra em spices, não em extraItems), isSpiceAdded, checkItemCanBeUse (canAddSpicesEmpty); items EvolvedRecipe Stew:1 (Salt), Stew:3 (BouillonCube) | |
| prato-cozido-fome | Comida cozida mata 30% mais fome que a mesma comida crua (fome × 1,3); vale para o prato montado | B42.22 | jar Food.getHungerChange (isCooked: × 1.3) | |
| prato-queimado-humor | Comida queimada acrescenta 20 de tristeza e 20 de tédio e mata só 1/3 da fome | B42.22 | jar Food.getUnhappyChange e getBoredomChange (burnt +20), getHungerChange (÷ 3) | |
| prato-maximos | Máximo de ingredientes: Sopa, Ensopado e Salada 6; Frigideira (legumes) 4; Sanduíche 4; Macarrão e Arroz na Panela 5; Omelete 3 | B42.22 | scripts/generated/evolvedrecipes.txt (MaxItems); referencias/dados-do-jogo/pratos-evoluidos.md | |
