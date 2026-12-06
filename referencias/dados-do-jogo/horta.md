# Horta: culturas

GERADO por `ferramentas/dados_jogo/extrair.py` (não editar). Fonte: `lua/server/Farming/farming_vegetableconf*.lua` + PTBR ItemName. Build Steam 26486631.
Dado bruto do jogo: para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).

timeToGrow = horas por fase (o jogo avança a planta de fase em fase). Colheita normal (mín–máx) e com Agricultura alta/boas condições (autorizado). Meses: plantar, melhor, risco, ruim. Confira a regra exata em `lua/server/Farming/SPlantGlobalObject.lua` antes de afirmar em vídeo.

| cultura PT-BR | id | horas por fase | água necessária | nível de água | colheita | colheita máx. | plantar | melhor mês | risco | ruim | aguenta frio | fase de colheita | fase madura | fase final | sementes | ícone |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Feixe de Cevada | Barley | 432 | 70 | 30 | 2–4 | 6–8 | ago, set, out | set | out | jun, jul | sim | 6 | 5 | 6 | Sementes de Cevada | Item_Barley |
| Manjericão | Basil | 484 | 70 | 80 | 4–6 | 9–11 | mar, abr, mai | mar | abr | ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Manjericão, Manjericão | Item_HerbBasil |
| Pimentão | BellPepper | 292 | 70 | 70 | 2–4 | 6–8 | abr, mai, jun | mai | jun | out, nov, dez, jan, fev, mar |  | 5 | 5 | 6 | Sementes de Pimentão | Item_BellPepper |
| Sálvia-negra | BlackSage | 484 | 70 | 60 | 4–6 | 9–11 | mar, abr, mai, jun, jul, ago | abr, mai | jul, ago | dez, jan, fev, out, nov |  | 3 | 3 | 4 |  | Item_BlackSage |
| Tanchagem | BroadleafPlantain | 484 | 70 | 60 | 4–6 | 9–11 | mar, abr, mai, jun, jul, ago | abr | jun, jul | dez, jan, fev, out, nov |  | 3 | 3 | 4 |  | Item_PlantainPlantago |
| Brócolis | Broccoli | 292 | 70 | 70 | 2–4 | 6–8 | fev, mar, abr, mai, jun, jul | mar, jun | jul | set, out, nov, dez, jan |  | 5 | 5 | 6 |  | Item_Broccoli |
| Repolho | Cabbages | 292 | 80 | 80 | 2–4 | 6–8 | fev, mar, abr, mai, jun, jul | mar, mai | jul | out, nov, dez, jan | sim | 5 | 5 | 6 |  | Item_Cabbage |
| Cenouras | Carrots | 432 | 70 | 30 | 3–6 | 10–15 | fev, mar, abr, mai, jun, jul | fev, jun | jul | jan, out, nov, dez |  | 5 | 5 | 6 |  | Item_Carrots |
| Couve-flor | Cauliflower | 292 | 70 | 70 | 2–4 | 6–8 | fev, mar, abr | mar | abr | set, out, nov, dez, jan |  | 5 | 5 | 6 |  | Item_Cauliflower |
| Camomila | Chamomile | 484 | 70 | 80 | 4–6 | 9–11 | mar, abr, mai | abr |  | ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Camomila, Camomila | Item_Chamomile |
| Cebolinha | Chives | 484 | 70 | 60 | 4–6 | 9–11 | mar, abr, mai, jun, jul, ago | abr | jun, jul | dez, jan, fev, out, nov |  | 3 | 3 | 4 | Sementes de Cebolinha, Cebolinha | Item_HerbChives |
| Coentro | Cilantro | 484 | 70 | 70 | 4–6 | 9–11 | mar, abr, mai | abr | mai | jul, ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Coentro, Coentro | Item_HerbCilantro |
| Confrei | Comfrey | 484 | 70 | 60 | 4–6 | 9–11 | mar, abr, mai, jun, jul, ago | mar, abr | jun, jul | dez, jan, fev, out, nov |  | 3 | 3 | 4 |  | Item_Comfrey |
| Malva-comum | CommonMallow | 484 | 70 | 60 | 4–6 | 9–11 | mar, abr, mai, jun, jul, ago | mar, abr | jun, jul | dez, jan, fev, out, nov |  | 3 | 3 | 4 |  | Item_CommonMallow |
| Milho | Corn | 432 | 70 | 30 | 2–4 | 6–8 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan, fev |  | 5 | 5 | 6 | Milho (Seco), Milho | Item_Corn |
| Pepino | Cucumber | 432 | 70 | 70 | 2–4 | 6–8 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan, fev |  | 5 | 5 | 6 | Sementes de Pepino | Item_Cucumber |
| Linho | Flax | 432 | 70 | 30 | 2–4 | 6–8 | ago, set, out | set | out | jun, jul | sim | 6 | 5 | 6 | Sementes de Linho | Item_Flax_Harvested |
| Alho | Garlic | 1152 | 70 | 30 | 2–4 | 5–8 | jul, ago, set | ago | set | jun | sim | 5 | 5 | 6 | Sementes de Alho, Alho | Item_Garlic |
| Ervilhas Verdes | Greenpeas | 292 | 80 | 70 | 2–4 | 6–8 | fev, mar, abr | mar | abr | out, nov, dez, jan |  | 5 | 5 | 6 | Ervilhas Verdes (Secas), Ervilhas Verdes | Item_Greenpeas |
| Pimenta Habanero | Habanero | 487 | 70 | 70 | 2–4 | 6–8 | abr, mai, jun | mai | jun | out, nov, dez, jan, fev, mar |  | 3 | 3 | 4 | Sementes de Habanero | Item_PepperHabanero |
| Cânhamo | Hemp | 960 | 70 | 30 | 2–4 | 6–8 | ago, set, out | set | out | jun, jul |  | 6 | 5 | 6 | Sementes de Cânhamo | Item_IndustrialHemp |
| Lúpulo | Hops | 960 | 70 | 30 | 3–4 | 5–9 | ago, set, out | set | out | jun, jul |  | 6 | 5 | 6 | Sementes de Lúpulo | Item_Hops |
| Pimenta Jalapeño | Jalapeno | 487 | 70 | 70 | 2–4 | 6–8 | abr, mai, jun | mai | jun | out, nov, dez, jan, fev, mar |  | 3 | 3 | 4 | Sementes de Jalapeño | Item_PepperJalapeno |
| Couve | Kale | 292 | 70 | 70 | 2–4 | 5–8 | fev, mar, abr, mai, jun, jul, ago | mar, jul | ago | nov, dez, jan | sim | 5 | 5 | 6 |  | Item_Kale |
| Lavanda | Lavender | 484 | 70 | 80 | 4–6 | 9–11 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Lavanda | Item_Bouquet_Lavender |
| Alho-poró | Leek | 1203 | 70 | 70 | 2–4 | 5–8 | mar, abr, mai, jun, jul, ago, set |  |  | dez, jan, out, nov | sim | 3 | 3 | 4 |  | Item_Leek |
| Capim-limão | LemonGrass | 484 | 70 | 70 | 2–4 | 5–8 | mar, abr, mai, jun, jul, ago, set |  |  | dez, jan, out, nov |  | 3 | 3 | 4 | Sementes de Capim-limão, Capim-limão | Item_LemonGrass |
| Alface | Lettuce | 292 | 80 | 70 | 2–4 | 6–8 | fev, mar, abr, jul, ago, set | mar, jul | set | out, nov, dez, jan |  | 5 | 5 | 6 |  | Item_Lettuce |
| Calêndula | Marigold | 484 | 70 | 80 | 4–6 | 9–11 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Calêndula, Calêndula | Item_Marigold |
| Hortelã | Mint | 484 | 70 | 70 | 4–6 | 9–11 | fev, mar, abr | mar |  | jun, jul, ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Hortelã, Hortelã | Item_Mint |
| Cebola | Onion | 432 | 70 | 30 | 2–4 | 5–8 | fev, mar | fev | mar | jul, ago, set, out, nov, dez, jan |  | 5 | 5 | 6 | Sementes de Cebola, Cebola | Item_Onion |
| Orégano | Oregano | 484 | 70 | 60 | 4–6 | 9–11 | fev, mar, abr | mar | abr | jul, ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Orégano, Orégano | Item_HerbOregano |
| Salsinha | Parsley | 484 | 70 | 70 | 4–6 | 9–11 | fev, mar, abr | mar | abr | jun, jul, ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Salsinha, Salsinha | Item_HerbParsley |
| Papoulas | Poppies | 484 | 70 | 80 | 4–6 | 9–11 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Papoula | Item_Bouquet_Poppy |
| Batata | Potatoes | 432 | 70 | 60 | 3–4 | 5–9 | fev, mar, abr | mar | abr | ago, set, out, nov, dez, jan |  | 5 | 5 | 6 | Sementes de Batata, Batata | Item_Potato |
| Abóbora | Pumpkin | 432 | 70 | 70 | 2–4 | 5–8 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan, fev |  | 5 | 5 | 6 | Sementes de Abóbora | Item_Pumpkin |
| Rabanete | Radishes | 144 | 70 | 40 | 4–9 | 11–15 | fev, mar, abr, mai, jun, jul, ago | mar, jul | ago | set, out, nov, dez, jan |  | 5 | 5 | 6 |  | Item_Radish |
| Alecrim | Rosemary | 1444 | 70 | 30 | 2–4 | 5–8 | mar, abr, mai, jun, jul, ago, set |  |  | dez, jan, out, nov |  | 3 | 3 | 4 | Sementes de Alecrim, Alecrim | Item_HerbRosemary |
| Rosas | Roses | 484 | 70 | 80 | 4–6 | 9–11 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Rosa | Item_Bouquet_Rose |
| Feixe de Centeio | Rye | 432 | 70 | 30 | 2–4 | 6–8 | ago, set, out | set | out | jun, jul | sim | 6 | 5 | 6 | Sementes de Centeio | Item_RyeWheat |
| Sálvia | Sage | 721 | 70 | 30 | 4–6 | 9–11 | fev, mar, abr | mar | abr | jul, ago, set, out, nov, dez |  | 3 | 3 | 4 | Sementes de Sálvia, Sálvia | Item_HerbSage |
| Soja | Soybeans | 432 | 70 | 60 | 2–4 | 6–8 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan, fev |  | 5 | 5 | 6 | Grãos de Soja (Secos), Soja | Item_Soybeans |
| Espinafre | Spinach | 292 | 70 | 70 | 2–4 | 6–8 | fev, mar, abr, mai, jun, jul | mar, jun | jul | set, out, nov, dez, jan |  | 5 | 5 | 6 |  | Item_Spinach.png |
| Morangos | Strawberryplant | 360 | 80 | 80 | 4–6 | 8–14 | fev, mar, abr | mar | abr | jul, ago, set, out, nov, dez, jan |  | 6 | 5 | 6 | Sementes de Morango | Item_BerryStraw |
| Beterraba Doce | SugarBeets | 292 | 70 | 40 | 4–9 | 11–15 | fev, mar, abr, mai, jun, jul | mar, jun | jul | set, out, nov, dez, jan |  | 5 | 5 | 6 |  | Item_SugarBeets |
| Cabeça de Girassol | Sunflower | 432 | 70 | 30 | 2–4 | 6–8 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan, fev |  | 5 | 5 | 6 |  | Item_SunflowerHead |
| Batata-doce | SweetPotato | 432 | 70 | 60 | 3–4 | 5–9 | mai, jun, jul | jun | jul | out, nov, dez, jan, fev |  | 5 | 5 | 6 | Sementes de Batata-doce, Batata-doce | Item_SweetPotato |
| Tomilho | Thyme | 484 | 70 | 30 | 4–6 | 9–11 | fev, mar, abr | mar | abr | ago, set, out, nov, dez, jan |  | 3 | 3 | 4 | Sementes de Tomilho, Tomilho | Item_HerbThyme |
| Tabaco | Tobacco | 866 | 70 | 70 | 2–4 | 6–8 | mar, abr, mai, jun, jul | mar | jul | set, out, nov, dez, jan, fev |  | 5 | 5 | 6 |  | media/textures/Item_Tobacco.png |
| Tomate | Tomato | 360 | 80 | 70 | 4–5 | 6–10 | abr, mai, jun | mai | jun | out, nov, dez, jan, fev, mar |  | 6 | 5 | 6 | Sementes de Tomate | Item_Tomato |
| Nabo | Turnip | 292 | 70 | 60 | 3–4 | 5–9 | mai, jun, jul, ago, set, out | jun, set | jul, out | nov, dez, jan, fev |  | 5 | 5 | 6 | Sementes de Nabo | Item_Turnip |
| Melancia | Watermelon | 432 | 80 | 70 | 2–4 | 5–8 | mar, abr, mai | abr | mai | out, nov, dez, jan, fev |  | 5 | 5 | 6 | Sementes de Melancia | Item_Watermelon |
| Feixe de Trigo | Wheat | 432 | 70 | 30 | 2–4 | 6–8 | ago, set, out | set | out | jun, jul | sim | 6 | 5 | 6 | Sementes de Trigo | Item_WheatBundle |
| Alho Selvagem | WildGarlic | 1152 | 70 | 30 | 2–4 | 5–8 | jul, ago, set | ago | set | jun | sim | 5 | 5 | 6 | Sementes de Alho Selvagem, Alho Selvagem | Item_WildGarlic |
| Abobrinha | Zucchini | 432 | 70 | 70 | 2–4 | 6–8 | mar, abr, mai | abr | mai | ago, set, out, nov, dez, jan, fev |  | 5 | 5 | 6 | Sementes de Abobrinha | Item_Zucchini |
