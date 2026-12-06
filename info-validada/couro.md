---
tema: couro
status: validado
atualizado: 2026-12-06
---
# Couro e peles — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Nomes (PTBR oficial): **Cavalete para Amaciar Couro**, **Barril de Tanino**, **Suporte para Secagem de Couro (Grande/Médio/Pequeno)**, **Descarnar Cabeça de Animal**, **Vara Longa**, **Barbante**, **Pele Grande/Média/Pequena (Bruta)**, **Couro Grande/Médio/Pequeno (Bruto)** e **(Bruto, Molhado)**, **Raspadeira**, **Raspadeira de Osso**, **Tigela de Mistura para Curtimento com Cérebro**, **Cérebro de Animal**, **Tiras de Couro**, **Saco de Pele**, **Mochila Pequena de Couro**, **Jaqueta de Pele**; ações **Remover Carne**, **Remover Pelo**, **Curtir Couro**, **Secar Couro**. Gancho e Esquartejar: ver `abate.md`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| cou-so-gancho | A pele só sai do animal no gancho de açougueiro ("Pele ... (Não Processada)"); esquartejado no chão, o animal não dá couro | B42.22 | arquivos do jogo B42.22 do Jose: media/lua/shared/Definitions/animal/ButcheringUtil.lua + PTBR Tooltip_Animal_BetterOnHook | 39 |
| cou-cadeia | Da pele ao couro: Remover Carne (pele não processada vira pele com pelo), Remover Pelo (vira pele bruta), Curtir Couro (vira couro bruto molhado) e Secar (vira couro bruto, pronto para uso) | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/entities/animals/craftRecipes/recipes_leather_prep.txt (RemoveFlesh, RemoveFur, TanLeather, Dry*Leather) | 39 |
| cou-raspadeira | Remover Carne e Remover Pelo pedem uma Raspadeira ("Para remover carne/pelo da pele."); ela gasta com o uso | B42.22 | arquivos do jogo B42.22 do Jose: recipes_leather_prep.txt (tag fleshingtool, MayDegradeLight) + PTBR Tooltip_item_FleshingTool | 39 |
| cou-raspadeira-fazer | Raspadeira de Osso: Entalhe 2, faca/cutelo/serra e 1 Osso de Animal; Raspadeira de metal: Ferraria 3, carvão, barra, martelo, pinça, cinzel e 2 cabos pequenos | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated (CarveFleshingTool, Forge_Fleshing_Tool) + nomes em itens.tsv | 39 |
| cou-curtimento | Curtir Couro precisa de uma Tigela de Mistura para Curtimento com Cérebro; a tigela volta vazia depois | B42.22 | arquivos do jogo B42.22 do Jose: recipes_leather_prep.txt (TanLeather: tag braintan, saída Base.Bowl) | 39 |
| cou-mistura | A mistura de curtimento se faz com uma Tigela com água (0,3) e 1 Cérebro de Animal | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/recipes/recipes_baking.txt (CreateBrainTan) | 39 |
| cou-tamanhos | Três tamanhos de pele: grande (vaca, touro), média (bezerro, ovelha, porco, cervo) e pequena (cordeiro, leitão, filhote de veado, coelho, guaxinim) | B42.22 | arquivos do jogo B42.22 do Jose: recipes_leather_prep.txt (RemoveFurMapper) | 39 |
| cou-secar | Todo couro curtido sai molhado e precisa secar antes do uso (Secar Couro Grande, Médio e Pequeno) | B42.22 | arquivos do jogo B42.22 do Jose: recipes_leather_prep.txt (Dry*Leather) | 39 |
| cou-tiras | Couro seco vira Tiras de Couro com faca afiada ou tesoura: grande 25, médio 12, pequeno 6 | B42.22 | arquivos do jogo B42.22 do Jose: recipes_leather_prep.txt (CutUpLeather_Large/Medium/Small) | 39 |
| cou-saco | Saco de Pele: Costura 1, couro médio, agulha ou furador e linha ou barbante | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated (SewHideSack) | 39 |
| cou-mochila | Mochila Pequena de Couro: Costura 5, couro médio, tesoura ou faca, agulha, furador, 2 linhas grossas e 2 tiras de couro ou cordas | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated (SewCrudeLeatherBackpack) | 39 |
| cou-jaqueta | Jaqueta de Pele: Costura 4, couro médio, 3 botões e 4 linhas grossas | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated (SewHideJacket) | 39 |
| cou-luvas-calca | Luvas de Couro e Calça de Couro feitas à mão pedem Costura 6; só aceitam couro sem pelo (as peças de pele aceitam com pelo) | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated (SewLeatherGloves, SewLeatherPants: tag leathercrudetanned) | 39 |
| cou-estacoes | Cada etapa tem sua estação: Remover Carne e Remover Pelo no Cavalete para Amaciar Couro, Curtir no Barril de Tanino e Secar num Suporte para Secagem de Couro (grande, médio ou pequeno, conforme a pele) | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/entities/animals/workstations/entity_leather_prep.txt (CraftBench Recipes; DryingCraftLogic) + PTBR Tooltip_Leather_SofteningBeam/TanninBarrel/DryingRack | 39 |
| cou-estacoes-fazer | Cavalete e Barril de Tanino: martelo, 2 Tábuas e 2 Pregos cada. Suporte de secagem grande ou médio: 6 Varas Longas, 8 Barbantes, 2 Pregos, martelo e serra; o pequeno: Carpintaria 1, 4 Varas Longas, 4 Barbantes, 1 Prego, martelo e serra | B42.22 | arquivos do jogo B42.22 do Jose: entity_leather_prep.txt (CraftRecipe de SofteningBeam, TanninBarrel, DryingRackLarge/Medium/Small) + nomes em itens.tsv | 39 |
| cou-secar-prazo | O couro leva 7 dias de jogo para secar com 20 °C ou mais (a 40 °C, metade); abaixo de 20 °C seca bem mais devagar (10 °C: 28 dias) e a 0 °C ou menos não seca. Chuva sobre o suporte ao ar livre molha o couro e para a secagem | B42.22 | arquivos do jogo B42.22 do Jose: recipes_leather_prep.txt (time = 604800 s de jogo = 7 dias) + jar: DryingCraftLogic.onUpdate/getDryingFactor (2,4 s de jogo por tick; fator = temperatura/20, ao quadrado abaixo de 20 °C, no máximo 2; temperatura do ar do local; chuva fora de casa soma umidade e trava o tempo) + EntitySimulation.getGameSecondsPerTick | 39 |
| cou-cerebro | O Cérebro de Animal vem da cabeça: esquartejado, o animal solta a cabeça (conforme o animal) e Descarnar Cabeça de Animal, com faca ou cutelo, dá o crânio e o cérebro; cabeça podre não dá cérebro | B42.22 | arquivos do jogo B42.22 do Jose: media/lua/shared/Definitions/animal/ButcheringUtil.lua (head) + media/scripts/generated/recipes/recipes_baking.txt (SliceHead, HeadSkullMapper) + jar: RecipeCodeOnCreate.sliceAnimalHead (ANIMAL_BRAIN só se a cabeça não está podre) + PTBR Recipe_SliceHead | 39 |

## Reserva / dúvida (não usar em vídeo)
- Pele com pelo curtida ("Couro de Angus (Com Pelo)") existe e serve às peças de pele; não é essencial para o vídeo.
