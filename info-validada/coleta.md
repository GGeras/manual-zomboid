---
tema: coleta
status: validado
atualizado: 2026-11-23
---
# Coleta — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| col-modo | Habilidade "Coleta"; janela "Investigar Área" com "Ativar Modo de Busca"; a tecla End liga/desliga o Modo de Busca | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_perks_Foraging + UI.json UI_investigate_area_window_title, UI_enable_search_mode, UI_quick_tip57 | 21 |
| col-nivel | O nível de Coleta aumenta o raio de busca, a qualidade dos itens e as categorias que dá para achar | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_perks_Coleta_Description + IGUI_SearchMode_Tip_Skill_Text | 21 |
| col-raio | Raio base de busca vai de 3 quadrados (Coleta 0) a 10 (Coleta 10), antes de bônus e penalidades | B42.20 | build42guide.wiki/crafting/build-42-foraging (verificado 42.20) + pzfans foraging (42.19) | 21 |
| col-clima | Neblina, neve, nuvens e chuva atrapalham achar itens; guarda-chuva ajuda na chuva; no escuro é difícil, leve lanterna; agachar dá bônus | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_SearchMode_Tip_Weather_Text, Tip_Darkness_Text, Vision_Effect_Crouching | 21 |
| col-andar | Andar enquanto procura revela mais itens; evite andar em círculos | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_SearchMode_Tip_Finding_Text | 21 |
| col-onde | Lenha nas florestas, pedras nas estradas; frutas silvestres e cogumelos mais comuns em florestas (cogumelo depois da chuva); insetos mais comuns à noite | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_SearchMode_Tip_FirewoodStones/Berries/Mushrooms/Insects_Text | 21 |
| col-herbalista | O traço Herbalista ajuda a identificar as frutas silvestres e cogumelos seguros para comer | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_SearchMode_Tip_Berries_Text e Tip_Mushrooms_Text | 21 |
| col-estacao | Todo item natural depende do mês e da estação do ano | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_SearchMode_Tip_Seasons_Text | 21 |
| col-foco | Foco de Busca aumenta a chance de achar a categoria escolhida | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_SearchMode_Tip_SearchFocus_Text | 21 |
| cog-veneno-chance | Chance de o achado de cogumelos vir com veneno: 10% + 3% por nível de Coleta que falta para 10. Coleta 0: 40%; Coleta 5: 25%; Coleta 10: 10% (nunca zero) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Foraging/forageSystem.lua doPoisonItemSpawn (ZombRand(100) < poisonChance + (10 - perkLevel) * 3) + Categories/Mushrooms.lua (poisonChance = 10) | |
| cog-veneno-sorteio | O veneno é sorteado a cada achado, não por mundo nem por tipo; o achado (1 a 3 cogumelos) sai todo com veneno ou todo sem. A força é sorteada por cogumelo, de 6 a 50 | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Foraging/forageSystem.lua doPoisonItemSpawn (um ZombRand por achado; ZombRand(powerMin, powerMax) + 1 por item) + Mushrooms.lua (poisonPowerMin 5, poisonPowerMax 50, minCount 1, maxCount 3) | |
| cog-tipos-iguais | Os 7 cogumelos da mata (Cogumelos, MushroomGeneric1 a 7) têm a mesma chance e a mesma força de veneno: a aparência não indica nada | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Foraging/Categories/Mushrooms.lua (tabela única para os 7 tipos) | |
| cog-nome | Sem o conhecimento de Herbalista o cogumelo colhido aparece como "Cogumelo Desconhecido"; com ele, "Cogumelo" ou "Cogumelo Venenoso" com ícone de caveira, inclusive nos que já estavam guardados. O nível de Coleta sozinho não identifica | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/client/ISUI/ISInventoryPane.lua (nome, linhas 2106–2125; caveira, linha 2331) + projectzomboid.jar IsoGameCharacter.isKnownPoison (herbalistType: isRecipeActuallyKnown("Herbalist")) + PTBR IG_UI.json IGUI_UnknownMushroom, IGUI_PoisonousMushroom, IGUI_Mushroom | |
| cog-herbalista-fontes | O conhecimento de Herbalista vem do traço Herbalista, do traço Sobrevivencialista, da profissão Guarda Florestal ou de ler a "Revista: Sobrevivência na Natureza". A revista pode aparecer, por sorteio, em livraria, biblioteca e loja de camping, entre outros lugares | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/scripts/generated/characters/character_traits.txt e character_professions.txt (GrantedTraits herbalist_prof) + items/literature.txt HerbalistMag (LearnedRecipes = Herbalist;…) + PTBR ItemName.json; onde aparece: media/lua/server/Items/Distributions.lua (bookstore → BookstoreOutdoors, library → LibraryMagazines, camping → CampingStoreBooks, outdoorsupply → OutdoorSupplyMagazines) + ProceduralDistributions.lua (HerbalistMag em cada lista) | |
| col-xp-achado | Cada item achado no Modo de Busca dá XP de Coleta (no mínimo 1 antes dos multiplicadores) | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/server/Foraging/forageServer.lua linha 363 (giveXP a cada achado) + media/lua/shared/Foraging/forageSystem.lua giveXP (math.max(…, 1); addXp Perks.PlantScavenging) | |
| cog-meses | Cogumelos só aparecem na Coleta de março a novembro; agosto, setembro e outubro têm bônus | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Foraging/Categories/Mushrooms.lua (months 3–11, bonusMonths 8, 9, 10) | |
