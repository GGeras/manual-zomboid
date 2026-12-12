---
tema: fadiga-muscular
status: validado
atualizado: 2026-11-23
---
# Fadiga muscular — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| fad-nome | No painel de saúde aparece "Distensão Muscular" ou "Distensão Muscular Leve" na parte do corpo | B42.22 | arquivos do jogo B42.22: IG_UI IGUI_health_Stiffness / IGUI_health_MinorStiffness | 22 |
| fad-reduz | Força e a habilidade do tipo da arma reduzem a distensão causada por armas corpo a corpo | B42.22 | arquivos do jogo B42.22: UI.json UI_quick_tip52 + IG_UI IGUI_perks_Axe/Blunt/Strength_Description | 22 |
| fad-exercicio | Exercício: "Cuidado com as Distensões Musculares, ou no dia seguinte você sentirá dores terríveis" | B42.22 | arquivos do jogo B42.22: SurvivalGuide_exercise_description | 22 |
| fad-carga | Carregar peso demais causa distensão nas costas/tronco | B42.20.4 | projectzomboid.wiki/guides/encumbrance (42.20.4) + projectzomboid.wiki/guides/muscle-strain (B42, 2026) | 22, 23 |
| fad-arma | Arma mais pesada cansa mais o braço | B42.21 | build42guide.wiki/survival/build-42-combat (42.21/42.22) + projectzomboid.wiki/guides/muscle-strain (B42, 2026) | 22 |
| fad-pisao | Pisar em zumbi caído custa menos esforço que um golpe | B42.21 | build42guide.wiki/survival/build-42-combat (42.21/42.22) + projectzomboid.wiki/guides/muscle-strain (B42, 2026) | 22 |
| fad-perna | Correr cansa as pernas: a Distensão Muscular aparece também nas pernas | B42.22 | confirmado no jogo pelo Jose (B42.22, 23/11/2026) + projectzomboid.wiki/guides/muscle-strain (B42, 2026) | 22 |
| fad-analgesico | Analgésico tira a dor, mas não apaga a distensão | B42 | projectzomboid.wiki/guides/muscle-strain (B42, 2026) | 22 |
| fad-cerca-queda | Chance (%) de cair ao pular cerca: base 0 andando; +10 correndo; +10 por nível de fôlego (Sem Fôlego…Exaustão), +10 por nível de Embriagado, +13 por nível de Carga Pesada, +5 por nível de Dor; Desastrado +10, Gracioso −10; Muito Abaixo do Peso +30, Muito Acima do Peso +20, Acima do Peso +10; −1 por nível de Aptidão Física | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): ClimbOverFenceState.shouldFallAfterVaultOver (VaultOverSprint 10; ENDURANCE×10, DRUNK×10, HEAVY_LOAD×13, PAIN×5; CLUMSY, GRACEFUL, VERY_UNDERWEIGHT 20+10, OBESE 20, OVERWEIGHT 10; −Fitness; Rand.Next(100)) | |
