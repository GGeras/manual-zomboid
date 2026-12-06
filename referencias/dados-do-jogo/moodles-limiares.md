# Moodles: em que valor cada nível aparece

GERADO por `ferramentas/dados_jogo/extrair.py` (não editar). Fonte: `projectzomboid.jar` MoodleStat.<clinit> (min, lowest, moderate, highest, maximum) + Moodle.Update (comparação). Build Steam 26486631.
Dado bruto do jogo: para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).

"sobe": nível N quando o valor passa do limiar (lowest→1, moderate→2, highest→3, maximum→4). "cai" (Vigor): nível 1 abaixo de minimum, 2 de lowest, 3 de moderate, 4 de highest. Valores na escala interna do jogo (0–1 na maioria). Moodle sem "stat" usa conta própria em Moodle.Update: conferir lá.

| moodle | nomes PT-BR (1/2/3/4) | valor medido | sentido | nível 1 | nível 2 | nível 3 | nível 4 | limiares crus |
|---|---|---|---|---|---|---|---|---|
| ENDURANCE | Sem Fôlego / Esforço Intenso / Esforço Excessivo / Exaustão | ENDURANCE | cai | ≤ 0,75 | ≤ 0,5 | ≤ 0,25 | ≤ 0,1 | 0,75 · 0,5 · 0,25 · 0,1 · 0 |
| ANGRY | Irritação / Aborrecimento / Raiva / Fúria | ANGER | sobe | > 0,1 | > 0,25 | > 0,5 | > 0,75 | 0 · 0,1 · 0,25 · 0,5 · 0,75 |
| TIRED | Sonolência / Cansaço / Cansaço Intenso / Cansaço Absurdo | FATIGUE | sobe | > 0,6 | > 0,7 | > 0,8 | > 0,9 | 0 · 0,6 · 0,7 · 0,8 · 0,9 |
| HUNGRY | Fome Leve / Fome / Fome Intensa / Morrendo de Fome | HUNGER | sobe | > 0,15 | > 0,25 | > 0,45 | > 0,7 | 0 · 0,15 · 0,25 · 0,45 · 0,7 |
| PANIC | Nervosismo / Em Alerta / Medo / Terror | PANIC | sobe | > 6 | > 30 | > 65 | > 80 | 0 · 6 · 30 · 65 · 80 |
| SICK | Mal-estar / Náusea / Doença / Febre | SICKNESS | sobe | > 0,25 | > 0,5 | > 0,75 | > 0,9 | 0 · 0,25 · 0,5 · 0,75 · 0,9 |
| BORED | Um Pouco de Tédio / Tédio / Tédio Intenso / Tédio Extremo | BOREDOM | sobe | > 25 | > 50 | > 75 | > 90 | 0 · 25 · 50 · 75 · 90 |
| UNHAPPY | Triste / Vontade de Chorar / Desolação / Sem Esperança | UNHAPPINESS | sobe | > 20 | > 45 | > 60 | > 80 | 0 · 20 · 45 · 60 · 80 |
| STRESS | Tensão / Agitação / Estresse / À Beira do Colapso |  | sobe | > 0,25 | > 0,5 | > 0,75 | > 0,9 | 0 · 0,25 · 0,5 · 0,75 · 0,9 |
| THIRST | Sede Leve / Com Sede / Sede Intensa / Morrendo de Sede | THIRST | sobe | > 0,12 | > 0,25 | > 0,7 | > 0,84 | 0 · 0,12 · 0,25 · 0,7 · 0,84 |
| PAIN | Dor Leve / Dor / Dor Intensa / Agonia | PAIN | sobe | > 10 | > 20 | > 50 | > 75 | 0 · 10 · 20 · 50 · 75 |
| WET | Úmido / Molhado / Ensopado / Encharcado | WETNESS | sobe | > 15 | > 40 | > 70 | > 90 | 0 · 15 · 40 · 70 · 90 |
| HAS_A_COLD | Nariz Escorrendo / Resfriado / Resfriado Forte / Resfriado Terrível |  | sobe | > 20 | > 40 | > 60 | > 75 | 0 · 20 · 40 · 60 · 75 |
| INJURED | Ferimentos Leves / Ferimentos / Ferimentos Graves / Ferimentos Críticos |  | sobe | > 20 | > 40 | > 60 | > 75 | 0 · 20 · 40 · 60 · 75 |
| DRUNK | Levemente Embriagado / Embriagado / Muito Bêbado / Podre de Bêbado | INTOXICATION | sobe | > 10 | > 30 | > 50 | > 70 | 0 · 10 · 30 · 50 · 70 |
| UNCOMFORTABLE | Desconforto Leve / Desconforto / Desconforto Intenso / Desconforto Extremo | DISCOMFORT | sobe | > 20 | > 40 | > 60 | > 80 | 0 · 20 · 40 · 60 · 80 |
| NOXIOUS_SMELL | Mau Cheiro / Odor Horrível / Fedor Insuportável / Vapores Mortais |  | sobe | > 0,001 | > 0,001 | > 0,002 | > 0,002 | 0 · 0,001 · 0,001 · 0,002 · 0,002 |
| HYPOTHERMIA | Um Pouco de Frio / Frio / Congelando / Hipotermia | temperatura do corpo | cai | corpo < 36,5 °C | < 35 °C | < 30 °C | < 25 °C | 0 · 30 · 70 · 9 · 100 |
| WINDCHILL | Sensação de Frio Leve / Sensação de Frio Desconfortável / Sensação de Frio Congelante / Sensação de Frio Terrível |  | sobe | > 5 | > 10 | > 15 | > 20 | 0 · 5 · 10 · 15 · 20 |
| HEAVY_LOAD | Carga Pesada / Sobrecarga / Sobrecarga Elevada / Sobrecarga Extrema |  | sobe | > 1 | > 1,25 | > 1,5 | > 1,75 | 0 · 1 · 1,25 · 1,5 · 1,75 |
