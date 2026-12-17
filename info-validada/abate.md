---
tema: abate
status: validado
atualizado: 2026-12-14
---
# Abate e carne — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Menus e nomes (PTBR oficial): habilidade **Abate**, ação **Esquartejar**, **Gancho de Açougueiro**, cortes **Corte Nobre / Corte Comum / Corte Ruim**, **Carne Bovina**, **Bife**, **Tendão de Animal**, **Recolher Ossos do Esqueleto**. Não prometer quantidade final de carne: depende de tamanho e carne do animal.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| aba-faca | Esquartejar exige uma arma com a etiqueta de abate (faca e outras lâminas); sem ela o menu fica indisponível com "Requer uma Faca." | B42.22 | arquivos do jogo B42.22 do Jose: media/lua/client/ISUI/Animal/ISAnimalContextMenu.lua (ItemTag BUTCHER_ANIMAL) + PTBR Tooltip_Animal_NoKnifeButcher, ContextMenu_ButcherAnimal | 38 |
| aba-chao-menos | Esquartejar no chão dá menos carne e nenhum couro; o jogo avisa na dica "Se esquartejar sem um Gancho de Açougueiro, você obterá menos carne e nenhum couro." | B42.22 | arquivos do jogo B42.22 do Jose: PTBR Tooltip_Animal_BetterOnHook + ISAnimalContextMenu.lua (dica só nos animais que vão ao gancho) | 38 |
| aba-gancho-fator | Na conta do jogo, a quantidade de partes é multiplicada por 0,6 no chão e por 2,8 no gancho: o gancho rende cerca de 4,7 vezes mais; no chão a carne também vale menos (fome x0,6 por corte) | B42.22 | arquivos do jogo B42.22 do Jose: media/lua/shared/Definitions/animal/ButcheringUtil.lua (addAnimalPart: fromGround 0.6 / 2.8; giveMeatModified: hungerBoost*0.6) | 38 |
| aba-gancho-receita | Gancho de Açougueiro: categoria Fazenda, Carpintaria nível 3, martelo, 2 Tábuas, 2 Pregos e 1 Gancho Grande; dá 30 de XP de Carpintaria | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/entities/animals/workstations/entity_butcher_hook.txt + nomes em itens.tsv | 38 |
| aba-gancho-quem | Vão ao gancho: vaca, touro, bezerro, ovelha, carneiro, porca, porco, cervo, cerva e filhote de veado; galinha, peru e coelho não vão | B42.22 | arquivos do jogo B42.22 do Jose: media/lua/shared/Definitions/animal/AnimalAvatarDefinition.lua (hook = true) | 38 |
| aba-nivel-quantidade | A cada 2 níveis de Abate o máximo de carne sobe 10% (nível 10: +50%) | B42.22 | arquivos do jogo B42.22 do Jose: ButcheringUtil.lua (addAnimalPart: skillIndex = floor(nivel/2)/10 + 1) | 38 |
| aba-nivel-corte | O nível de Abate decide o corte: com Abate 0 toda a carne sai Corte Ruim; chance de corte nobre/comum = base x tamanho x carne do animal x nível/7. Fome do corte: nobre x3, comum x2, ruim x1 | B42.22 | arquivos do jogo B42.22 do Jose: ButcheringUtil.lua (getPartChance, giveMeatModified) + AnimalPartsDefinitions.lua (baseChance 20 / 50, hungerBoost 3 / 2 / 1) | 38 |
| aba-xp | Cada item tirado dá XP de Abate, e o corte nobre dá o triplo do ruim (nobre x2,4, comum x1,6, ruim x0,8 do XP base; vaca: 25 por item) | B42.22 | arquivos do jogo B42.22 do Jose: ButcheringUtil.lua (giveMeatModified: (variantes+1-i)*0.8) + AnimalPartsDefinitions.lua (xpPerItem) | 38 |
| aba-xp-animal | O XP de Abate por item tirado muda com o animal: vaca, touro, cervo macho e cerva 25; bezerro, porco, porca e filhote de veado 18; leitão 12; ovelha, carneiro e guaxinim 10; galinha, galo, peru, coelho e rato 7; cordeiro 6; camundongo 5; pintinho, filhote de peru e filhote de coelho 3 (antes do multiplicador do corte) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Definitions/animal/AnimalPartsDefinitions.lua (xpPerItem de cada raça) | 47 |
| aba-inteiro | Galinha, galo e peru saem inteiros (Frango (Inteiro), Peru (Inteiro)) e não têm Corte Nobre, Comum nem Ruim; os três cortes só existem em Bife, Carne Bovina, Carne de Porco, Costeleta de Porco, Costeleta de Carneiro, Carne de Coelho e Carne de Veado | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Definitions/animal/AnimalPartsDefinitions.lua (parts Base.ChickenWhole / Base.TurkeyWhole; AnimalPartsDefinitions.meat[...].variants) | 47 |
| aba-tamanho | O tamanho e a carne do animal multiplicam quantos pedaços de carne saem e quanta fome cada pedaço mata (fome, calorias, proteína e gordura x tamanho x carne do animal x corte) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Definitions/animal/ButcheringUtil.lua (addAnimalPart: minNb/maxNb x getAnimalSize x meatRatio; modifyMeat: ratio = size x meatRatio x hungerBoost) | 47 |
| aba-vaca | A vaca dá Bife, Carne Bovina e Tendão de Animal; a base é 10 a 18 de cada carne e 3 a 7 de tendão, antes do tamanho, da carne do animal, do gancho e do nível | B42.22 | arquivos do jogo B42.22 do Jose: AnimalPartsDefinitions.lua (cowparts) + nomes em itens.tsv | 38 |
| aba-tempo | Corpo com mais de 12 h de morto rende cada vez menos; se já apodreceu, a carne sai podre | B42.22 | arquivos do jogo B42.22 do Jose: ButcheringUtil.lua (deathAge > 12: divide por deathAge/13; rotten) | 38 |
| aba-atropelado | Animal atropelado rende metade e com carne bem pior (proporção de 0,2 a 0,4) | B42.22 | arquivos do jogo B42.22 do Jose: ButcheringUtil.lua (roadKill: minNb/2, maxNb/2, meatRatio 0.2-0.4) | 38 |
| aba-sangue | No gancho, com um balde na mochila o sangue é coletado; sem balde, escorre (Sangrar) | B42.22 | arquivos do jogo B42.22 do Jose: media/lua/client/ISUI/Animal/ISButcherHookUI.lua + PTBR IGUI_ButcherHook_Gather, IGUI_ButcherHook_Bleed, Tooltip_Animal_OptionalBucketButcher | 38 |
| aba-sujeira | Esquartejar suja o personagem de sangue; cada nível de Abate reduz as manchas (sorteio de 0 a 22 menos 2 por nível, mais o sangue que o animal ainda tinha) | B42.22 | arquivos do jogo B42.22 do Jose: ButcheringUtil.lua (butcherAnimalFromGround: bloodNb) | 38 |
| aba-esqueleto | Depois de esquartejar o corpo vira esqueleto sangrento, de onde se recolhem ossos; cabeça e crânio, penas das aves e crias de fêmea prenhe também saem | B42.22 | arquivos do jogo B42.22 do Jose: ButcheringUtil.lua (skeleton, getAnimalBones, head, feather, wasPregnant) + PTBR ContextMenu_GetBones | 38 |
| aba-tempo-metade | Na conta do jogo, depois de 12 h o rendimento é dividido por (horas de morto ÷ 13): com 26 h, metade dos pedaços e cada um com metade da carne; com 39 h, um terço. A carne do corpo também pesa na chance de corte nobre e comum | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Definitions/animal/ButcheringUtil.lua (addAnimalPart: deathAge > 12, delta = deathAge/13 em minNb, maxNb e meatRatio; giveMeatModified: getPartChance usa meatRatio) | 55 |

## Reserva / dúvida (não usar em vídeo)
- Couro e pele: só no gancho (pele não processada); o processamento vira tema do EP39. Fora do EP38.
