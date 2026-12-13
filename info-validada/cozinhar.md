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
