---
tema: conservas
status: validado
atualizado: 2026-12-04
---
# Conservas em pote — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Conferido na instalação 42.22.2. Dias = idade do item no padrão Apocalipse (velocidade de apodrecimento normal), fora da geladeira.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| cons-receita | "Preparar Pote de Conserva": Pote + Tampa de Pote + vegetais (ou ovas) + Vinagre + Sal + 0,5 L de água; precisa de faca ou cutelo, que não é consumido (pode se desgastar de leve) | B42.22 | arquivos do jogo B42.22: recipes_jarring.txt craftRecipe MakeJar + PTBR Recipes.json e ItemName.json | 35, 46 |
| cons-quantidade | Por pote: 2 repolhos, 3 batatas, 3 berinjelas, 4 tomates, 4 alhos-porós, 5 cenouras, 5 brócolis, 6 pimentões, 15 rabanetes ou 1 porção de ovas de peixe | B42.22 | arquivos do jogo B42.22: recipes_jarring.txt MakeJar (quantidades) + items/food.txt (valores do pote batem: tomate ×4, repolho ×2) | 35, 46 |
| cons-aprender | A receita precisa ser aprendida: revista "American Homesteading", profissão Chef ou Fazendeiro, traço Cozinheiro ou Jardineiro, ou sozinho em Culinária 8 | B42.22 | arquivos do jogo B42.22: MakeJar NeedToBeLearn/AutoLearnAny + literature.txt FarmingMag5 + character_professions.txt + character_traits.txt + PTBR | 35 |
| cons-podre | Vegetal podre não entra na receita | B42.22 | arquivos do jogo B42.22: projectzomboid.jar InputScript.passesRottenTest + MakeJar sem a marca AllowRottenItem | 35 |
| cons-sem-fogo | Fechar o pote não basta: sem cozinhar ele fica fresco 30 dias e apodrece em 60 ("Cozinhe para conservar por mais tempo.") | B42.22 | arquivos do jogo B42.22: items/food.txt Canned* DaysFresh 30 / DaysTotallyRotten 60 + PTBR Tooltip_item_CookForPreservation | 35 |
| cons-cozido | Pote cozido passa a ficar fresco 730 dias e só apodrece em 1560; o desgaste que ele já tinha é mantido na mesma proporção | B42.22 | arquivos do jogo B42.22: projectzomboid.jar RecipeCodeOnCooked.cannedFood + Food.getFoodRotSpeed (normal = 1,0) + Apocalypse.lua FoodRotSpeed = 3 | 35 |
| cons-fogo-tempo | No item do pote: 60 minutos para cozinhar e 120 para queimar | B42.22 | arquivos do jogo B42.22: items/food.txt Canned* MinutesToCook / MinutesToBurn | 35 |
| cons-abrir | Fechado não dá para comer. "Abrir Pote de Conserva" devolve a tampa; aberto, os vegetais ficam frescos 2 dias e apodrecem em 4 (ovas: 3 e 5). Depois de consumido volta o Pote | B42.22 | arquivos do jogo B42.22: recipes_jarring.txt OpenJarOfFood + items/food.txt CantEat, Canned*_Open, ReplaceOnUse + jar RecipeCodeOnCreate.applyLidCondition | 35 |
| cons-tampa | Preparar conserva pode gastar a condição da tampa; quanto maior a Culinária, menor a chance (no nível 0 sempre gasta) | B42.22 | arquivos do jogo B42.22: projectzomboid.jar RecipeCodeOnCreate.modifyLidCondition + normal.txt JarLid ConditionMax 10 | 35 |
| cons-soma | O pote soma as calorias e a fome dos vegetais usados | B42.22 | arquivos do jogo B42.22: projectzomboid.jar RecipeCodeOnCreate.copyFoodValuesFromList | 35 |
| cons-vegetais | Vegetal cru (fresco / podre, em dias): repolho 2/4, rabanete 3/7, tomate 4/12, brócolis 4/6, berinjela, alho-poró e pimentão 5/8, cenoura 6/8, ovas 14/21, batata 28/280 | B42.22 | arquivos do jogo B42.22: items/food.txt DaysFresh / DaysTotallyRotten | 35 |
| cons-onde | Pote e Tampa de Pote podem aparecer em cozinha, caixa de conservas (CrateCanning), casa rural (Homesteading) e lixeiras; a revista também em livraria de fazenda, biblioteca e sala | B42.22 | arquivos do jogo B42.22: lua/server/Items/ProceduralDistributions.lua (EmptyJar, JarLid, FarmingMag5) | 35 |
| cons-caixa | 6 potes + 6 tampas sem dano podem ser guardados numa caixa de potes ("PutJarsInBox") | B42.22 | arquivos do jogo B42.22: recipes_packing.txt | |
| cons-geladeira | Na geladeira ou no congelador com energia, a comida envelhece a 0,2 da velocidade (padrão Apocalipse): o prazo fica 5 vezes maior. Pote aberto de vegetais: fresco 10 dias, podre em 20; pote cozido fechado: fresco 3650 dias. Sem energia, envelhece no ritmo normal | B42.22 | arquivos do jogo B42.22: projectzomboid.jar Food.updateAge (isInFridge/isInFreezer + haveElectricity → idade × getFridgeFactor) + Food.getFridgeFactor (opção 3 = 0,2) + Apocalypse.lua FridgeFactor = 3 | 46 |
| cons-congelado | No congelador ligado o pote congela em 4 horas de jogo (os potes não têm CantBeFrozen); congelado, não envelhece | B42.22 | arquivos do jogo B42.22: projectzomboid.jar Food.updateFreezing (+100 a cada 4 h), Food.setFreezingTime (100 = congelado), Food.isFreezing (isPowered), Food.updateAge (congelado: idade × 0) + items/food.txt Canned* sem CantBeFrozen | 46 |
| cons-custo | Pontos na criação: Chef gasta 2, Fazendeiro 0, Cozinheiro 3, Jardineiro 2. Chef começa com Culinária 4; Cozinheiro com Culinária 2 | B42.22 | arquivos do jogo B42.22: character_professions.txt e character_traits.txt (Cost, XPBoosts) | |
| cons-xp | Preparar o pote dá experiência de Culinária | B42.22 | arquivos do jogo B42.22: recipes_jarring.txt MakeJar xpAward Cooking:10 | |
| apod-velocidade | A velocidade de apodrecer vem do sandbox: do mais rápido ao mais lento 1,7 · 1,4 · 1,0 (normal) · 0,7 · 0,4; o Apocalipse usa o normal | B42.22 | arquivos do jogo B42.22: projectzomboid.jar Food.getFoodRotSpeed + Apocalypse.lua FoodRotSpeed = 3 | |
| est-geladeira | Na geladeira ligada, qualquer comida envelhece a 0,2 da velocidade no Apocalipse: o prazo fica 5 vezes maior (Carne Bovina: fresca 10 dias em vez de 2) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar Food.updateAge + getFridgeFactor (opção 3 = 0,2) + media/lua/shared/Sandbox/Apocalypse.lua; 2 ÷ 0,2 = 10 | |
| est-congela | No freezer ligado a comida que pode congelar congela em 4 horas; congelada, não envelhece | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar Food.updateFreezing (+100 a cada 4 h) e Food.updateAge (congelado × 0) + items/food.txt (CantBeFrozen nos que não congelam) | |
| est-descongela | Fora do freezer, ou com ele sem energia, a comida descongela em 1 h 30; em geladeira ligada leva 3 horas; em recipiente quente, 6 vezes mais rápido (15 min) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar Food.updateFreezing (1.5 h; × 2 em geladeira isPowered; ÷ 6 com temperatura > 1) | |
| est-idade-guardada | Congelar não rejuvenesce: ao descongelar, a comida continua da idade que tinha | B42.22 | arquivos do jogo B42.22 (Steam 26486631): projectzomboid.jar Food.updateAge (congelado só para de somar) e Food.updateFreezing (não chama setAge) | |
