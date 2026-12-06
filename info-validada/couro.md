---
tema: couro
status: validado
atualizado: 2026-12-06
---
# Couro e peles — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Nomes (PTBR oficial): **Pele Grande/Média/Pequena (Bruta)**, **Couro Grande/Médio/Pequeno (Bruto)** e **(Bruto, Molhado)**, **Raspadeira**, **Raspadeira de Osso**, **Tigela de Mistura para Curtimento com Cérebro**, **Cérebro de Animal**, **Tiras de Couro**, **Saco de Pele**, **Mochila Pequena de Couro**, **Jaqueta de Pele**; ações **Remover Carne**, **Remover Pelo**, **Curtir Couro**, **Secar Couro**. Gancho e Esquartejar: ver `abate.md`.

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

## Reserva / dúvida (não usar em vídeo)
- Prazo para secar: o script traz 604800 sem unidade clara (parece 7 dias, mas não confirmado no jar). Não afirmar dias.
- De onde vem o Cérebro de Animal: o item existe (tag animalbrain), mas nenhuma regra de abate ou receita que o entregue foi achada. Não afirmar a origem.
- Pele com pelo curtida ("Couro de Angus (Com Pelo)") existe e serve às peças de pele; não é essencial para o vídeo.
