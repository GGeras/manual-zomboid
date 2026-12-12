---
tema: frio-e-calor
status: validado
atualizado: 2026-11-19
---
# Frio e Calor — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| temp-calor | Calor: mais sede ("Você sente mais sede") e cansaço; depois lento; hipertermia perde vida ("O calor está consumindo sua vida") | B42.22 | arquivos do jogo B42.22 do Jose: PTBR Moodles_Hyperthermia_desc_lvl1/lvl4 + pzfans 42.19 | 18 |
| temp-corpo | Moodles de frio/calor seguem a temperatura do corpo; a do ar só empurra | 42.19/B42.20 | pzfans heat moodle (42.19) + build42guide moodles (B42.20) | 18 |
| temp-frio | Frio: cura natural para; depois luta/corrida mais lentas; hipotermia: quase sem ataque, sem correr, perde vida | B42.20 | build42guide moodles (B42.20) + projectzomboid.wiki weather + PTBR Moodles_Hypothermia_desc_lvl4 | 18 |
| temp-moodles | Nomes dos níveis: Um Pouco de Frio, Frio, Congelando, Hipotermia; Calor Desconfortável, Superaquecimento, Insolação, Hipertermia; Úmido, Molhado, Ensopado, Encharcado; Sensação de Frio Leve, Sensação de Frio Desconfortável, Sensação de Frio Congelante, Sensação de Frio Terrível (vento) | B42.22 | arquivos do jogo B42.22 do Jose: lua/shared/Translate/PTBR/Moodles.json | 18 |
| temp-previsao | Rádio (AEBS) e TV dão a previsão do tempo | B42 | projectzomboid.wiki weather-systems (B42) | 18 |
| temp-roupa | Roupa isola e corta vento; molhada perde isolamento; camadas finas somam; no calor tirar camadas, sombra e água | B42 | projectzomboid.wiki clothing-weather (B42) + pzfans 42.19 | 18 |
| temp-limiar | Temperatura do corpo: sem moodle entre 36,5 e 37,5 °C; calor nível 1 acima de 37,5, 2 acima de 39, 3 acima de 40, 4 acima de 41; frio nível 3 abaixo de 30, 4 abaixo de 25 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): Moodle.Update (HYPERTHERMIA/HYPOTHERMIA) | |
| temp-esforco | Esforço (metabolismo) que aquece o corpo, por atividade: dormir 0,8; dirigir 1,4; andar devagar 1,9; andar 3,1; cavar com pá 5,5; trabalho pesado 6,0; exercício 6,0 (pesado 9,0); correr 6,9; correr rápido 9,5; cortar árvore com machado 8,0; subir corda 8,0; pular cerca 4,0 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): Metabolics.<clinit> (Sleeping, DrivingCar, Walking2kmh, Walking5kmh, DiggingSpade, HeavyWork, Fitness, FitnessHeavy, Running10kmh, Running15kmh, ForestryAxe, ClimbRope, JumpFence) + Thermoregulator.updateMetabolicRate | |
