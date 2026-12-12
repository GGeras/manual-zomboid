---
tema: fome-e-peso
status: validado
atualizado: 2026-11-28
---
# Fome e peso do corpo — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| fome-niveis | Fome: Fome Leve, Fome, Fome Intensa, Morrendo de Fome ("A fome está tirando suas forças"). Moodle novo da B42 quando come bem: Saciado, Bem Alimentado, Empanturrado, Cheio até Estourar | B42.22 | arquivos do jogo B42.22: media/lua/shared/Translate/PTBR/Moodles.json Moodles_Hungry_* e Moodles_FoodEaten_* | 26 |
| peso-dieta | O próprio jogo avisa: "Lembre-se de ter uma dieta balanceada ou você pode ganhar ou perder peso!" | B42.22 | arquivos do jogo B42.22: SurvivalGuide_eating_drinking_description | 26 |
| peso-calorias | Peso depende de calorias, não do moodle de fome: caldo, frutas e legumes matam a fome sem engordar; manteiga, banha, óleo, chocolate, sorvete, queijo e carne gorda engordam | B42.20.3 | projectzomboid.wiki/guides/nutrition-weight (42.20.3) | 26 |
| peso-tracos | Abaixo do Peso / Muito Abaixo do Peso / Emaciação: pouca força, pouca resistência, mais lesões. Acima do Peso / Muito Acima do Peso: corrida mais lenta, resistência baixa, mais lesões | B42.22 | arquivos do jogo B42.22: UI.json UI_trait_underweight/veryunderweight/emaciated/overweight/obese desc | 26 |
| peso-sistema | Modo Apocalipse: "Sistema de Nutrição" ligado — o valor nutricional afeta a condição física; desligado, ninguém ganha nem perde peso | B42.22 | arquivos do jogo B42.22: Sandbox/Apocalypse.lua Nutrition = true + Sandbox_Nutrition_tooltip | 26 |
| peso-cozida | Refeição cozida é mais nutritiva, sacia por mais tempo e reduz o risco de intoxicação alimentar | B42.22 | arquivos do jogo B42.22: SurvivalGuide_entrie8moreinfo | 26, 27 |
| peso-inverno | No inverno você gasta mais calorias; bem alimentado resiste mais ao frio | B42.22 | projectzomboid.wiki/guides/nutrition-weight (42.20.3) + arquivos do jogo B42.22: SurvivalGuide_entrie11moreinfo | 26 |
| peso-agua-auto | Água limpa no inventário principal é bebida automaticamente para controlar a sede (padrão) | B42.22 | arquivos do jogo B42.22: SurvivalGuide_eating_drinking_description | 26 |
| peso-faixas | Faixas de peso (traço automático): Emaciação ≤50 kg; Muito Abaixo do Peso 50–65; Abaixo do Peso 65–75; sem traço 75–85; Acima do Peso 85–100; Muito Acima do Peso ≥100. Peso inicial: 80 kg (padrão), 95 (metabolismo lento), 70 (metabolismo rápido) | B42.22 | pzfans.com/zomboid_nutrition_eat_smart_or_become_zombie_chow (B42.22, atualizado 14/11/2026); nomes: arquivos do jogo B42.22 UI.json | 26 |
| fome-gasto-calorias | Gasto de calorias: fazendo exercício ~8× o normal (0,13 contra 0,016); dormindo ~5× menos (0,003) | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): Nutrition (caloriesDecreaseMaleNormal/Exercise/Sleeping) | |
