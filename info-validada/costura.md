---
tema: costura
status: validado
atualizado: 2026-12-05
---
# Costura — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| cost-habilidade | Habilidade "Costura": aumenta a qualidade dos reparos em roupas e a proteção dos reforços aplicados a elas | B42.22 | arquivos do jogo B42.22: media/lua/shared/Translate/PTBR/IG_UI.json IGUI_perks_Tailoring_Description | |
| cost-material | Remendar pede Agulha, Linha e tecido limpo: Pano, Tiras de Jeans ou Tiras de Couro. Só em roupa que tem tipo de tecido | B42.22 | arquivos do jogo B42.22: media/lua/client/ISUI/ISInventoryPaneContextMenu.lua doClothingPatchMenu | ep37 |
| cost-defesa | A defesa da roupa na parte atingida é a chance de o ataque não ferir (arranhão, laceração e mordida); as camadas somam, até 100 | B42.22 | arquivos do jogo B42.22: projectzomboid.jar BodyDamage.AddRandomDamageFromZombie + IsoGameCharacter.getBodyPartClothingDefense | ep37 |
| cost-furo | Parte furada não dá defesa nenhuma naquela peça | B42.22 | arquivos do jogo B42.22: projectzomboid.jar zombie/inventory/types/Clothing.getDefForPart + IsoGameCharacter.getBodyPartClothingDefense | ep37 |
| cost-segurou-furou | Quando a roupa segura o ataque, ela ainda pode furar (chance mínima de 30%) | B42.22 | arquivos do jogo B42.22: projectzomboid.jar IsoGameCharacter.addHoleFromZombieAttacks | ep37 |
| cost-tecidos | Defesa máxima do remendo, arranhão/mordida: Pano 5/0; Jeans 10/5; Couro 20/10 | B42.22 | arquivos do jogo B42.22: projectzomboid.jar zombie/inventory/types/Clothing$ClothingPatchFabricType | ep37 |
| cost-nivel | O remendo cresce com Costura: máximo no nível 10; no nível 0 vale como nível 1 | B42.22 | arquivos do jogo B42.22: projectzomboid.jar zombie/inventory/types/Clothing$ClothingPatch.<init> + getScratchDefenseFromItem/getBiteDefenseFromItem | ep37 |
| cost-furo-remendo | Remendo em furo ("Remendar Furo"): a parte fica só com a defesa do remendo, sem a original da roupa | B42.22 | arquivos do jogo B42.22: projectzomboid.jar zombie/inventory/types/Clothing.getDefForPart (hasHole) | ep37 |
| cost-acolchoar | "Adicionar Acolchoamento" em parte inteira: a defesa do remendo soma com a da roupa | B42.22 | arquivos do jogo B42.22: projectzomboid.jar zombie/inventory/types/Clothing.getDefForPart + ISGarmentUI.lua doPatch | ep37 |
| cost-restaurar | Costura 8 ou mais, tecido igual ao da roupa e furo: "Será totalmente restaurado" (fecha o furo sem remendo) | B42.22 | arquivos do jogo B42.22: projectzomboid.jar zombie/inventory/types/Clothing.canFullyRestore/addPatch + Tooltip_FullyRestore | ep37 |
| cost-um-por-parte | Cabe um remendo por parte de cada peça | B42.22 | arquivos do jogo B42.22: media/lua/shared/TimedActions/ISRepairClothing.lua isValid | ep37 |
| cost-remover | Remover o remendo: chance de recuperar o tecido de 10% + 5% por nível; se cobria um furo, o furo volta | B42.22 | arquivos do jogo B42.22: media/lua/shared/TimedActions/ISRemovePatch.lua + projectzomboid.jar zombie/inventory/types/Clothing.removePatch | |
| cost-linha | Dá para tirar Linha de Pano ou Tiras de Jeans com agulha (Costura 1) | B42.22 | arquivos do jogo B42.22: media/scripts/generated/recipes/recipes_tailoring.txt PickThread | |
| cost-tiras | Pano sai rasgando roupa de algodão; Tiras de Jeans e de Couro pedem tesoura ou faca afiada | B42.22 | arquivos do jogo B42.22: media/scripts/generated/recipes/recipes.txt RipClothing/RipDenimClothing | |
| cost-xp | Cada remendo dá 2 de XP de Costura | B42.22 | arquivos do jogo B42.22: media/lua/shared/TimedActions/ISRepairClothing.lua | |
| cost-tempo-nivel | Tempo da ação de remendar: 150 − 6 × nível de Costura (nível 0 = 150; nível 4 = 126) | B42.22 | media/lua/shared/TimedActions/ISRepairClothing.lua, getDuration, linha 90 | |
