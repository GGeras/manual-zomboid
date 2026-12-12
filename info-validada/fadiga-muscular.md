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
| fad-exercicio-acumulo | Distensão guardada por repetição de exercício: 0,35 com Regularidade 0; 0,21 com 50; 0,06 com 100 (6× menos). Exercício pesado ×1,3; com Cansaço Intenso ou Cansaço Absurdo ×2. Guarda no máximo 150 por região | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): Fitness.incFutureStiffness (0,5 × (120 − regularidade) ÷ 170; FitnessHeavy ×1,3; TIRED ≥ 3 ×2; máx 150); nomes: referencias/dados-do-jogo/moodles.md | |
| fad-exercicio-atraso | A distensão do treino só começa 12 h de jogo depois; então, a cada 10 min, a região (braços, pernas, peito ou abdômen) ganha 2,5 de distensão até gastar o guardado (máximo 100 por parte). No painel aparece a partir de 5: abaixo de 20 é Distensão Muscular Leve, de 20 para cima Distensão Muscular | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): Fitness.update (72 × 10 min; increasePain 2,5), BodyPart.setStiffness (0–100) + arquivos do jogo B42.22 (Steam 26486631): media/lua/client/XpSystem/ISUI/ISHealthPanel.lua (stiffness ≥ 5; < 20 leve) | |
