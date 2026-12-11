---
tema: armadura
status: validado
atualizado: 2026-12-10
---
# Armadura de metal — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Nomes (PTBR oficial, ItemName.json / Recipes / IG_UI): habilidades **Ferraria** e **Costura**; itens **Armadura Corporal de Metal**, **Armadura Corporal de Placas**, **Capacete Rudimentar de Metal**, **Gorjal de Metal**, **Caneleira de Metal**, **Braçal de Metal**, **Chapa de Aço - Pequena**, **Tiras de Couro**, **Fivela**, **Martelo de Bola**, **Pinça de Ferreiro**, **Sovela**, **Agulha**; receitas **Forjar Armadura Corporal de Metal**, **Forjar Armadura Corporal de Placas**, **Forjar Capacete de Metal**. Defesa em %. Não dar tempo em minutos (o `time` é unidade do jogo).

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| arm-corporal-receita | Forjar Armadura Corporal de Metal pede Ferraria 6 e Costura 3, e gasta 17 carvões, 8 Chapas de Aço - Pequenas, 6 Tiras de Couro e 4 Fivelas (mais Martelo de Bola, Pinça de Ferreiro, Agulha, Sovela e linha grossa) | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/entities/blacksmith/craftRecipes/recipes_blacksmith_armor.txt (Forge_Body_Armor) | 42 |
| arm-placas-receita | Forjar Armadura Corporal de Placas pede Ferraria 8 e Costura 4, e gasta 25 carvões, 12 Chapas de Aço - Pequenas, 6 Tiras de Couro e 4 Fivelas | B42.22 | idem (Forge_CoatOfPlates) | 42 |
| arm-forja-aprender | As duas armaduras corporais precisam ser aprendidas; sem isso, o jogo libera sozinho só em Ferraria 9 (de Metal) e Ferraria 10 (de Placas) | B42.22 | idem (NeedToBeLearn = true; AutoLearnAll = Blacksmith:9 / Blacksmith:10) | 42 |
| arm-corporais-defesa | Armadura Corporal de Metal e de Placas têm a mesma defesa contra mordida (80) e arranhão (90) e o mesmo peso (4); a de Placas tem menos defesa contra bala (15 contra 20) | B42.22 | arquivos do jogo B42.22 do Jose: media/scripts/generated/items/clothing.txt (Cuirass_Metal, Cuirass_CoatOfPlates: BiteDefense, ScratchDefense, BulletDefense, Weight) | 42 |
| arm-placas-movimento | A de Placas atrapalha menos: velocidade de corrida 0,95 contra 0,9, velocidade de combate 0,97 contra 0,95, desconforto 0,15 contra 0,2 | B42.22 | idem (RunSpeedModifier, CombatSpeedModifier, DiscomfortModifier) | 42 |
| arm-capacete | Capacete Rudimentar de Metal: Ferraria 6 e Costura 3, 9 carvões, 4 Chapas de Aço - Pequenas e 1 Tira de Couro; defesa 100 contra mordida e 100 contra arranhão, peso 2 | B42.22 | recipes_blacksmith_armor.txt (Forge_Metal_Helmet) + clothing.txt (Hat_MetalHelmet) | 42 |
| arm-gorjal | Gorjal de Metal: Ferraria 6 e Costura 3, 5 carvões e 2 Chapas de Aço - Pequenas; defesa 100 contra mordida e 100 contra arranhão, desconforto 0,3 | B42.22 | recipes_blacksmith_armor.txt (Forge_Gorget) + clothing.txt (Gorget_Metal) | 42 |
| arm-membros | Braçal de Metal e Caneleira de Metal: Ferraria 4 e Costura 2, 3 carvões, 1 Chapa de Aço - Pequena, 2 Tiras de Couro e 2 Fivelas cada; defesa (mordida / arranhão): Braçal 80 / 90, Caneleira 60 / 80; a Caneleira baixa a corrida para 0,9 | B42.22 | recipes_blacksmith_armor.txt (Assemble_Forearm_Armor, Assemble_Shin_Armor) + clothing.txt (Vambrace_Left, Greave_Left) | 42 |
