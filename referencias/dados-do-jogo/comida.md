# Comida

GERADO por `ferramentas/dados_jogo/extrair.py` (não editar). Fonte: `items/food.txt` + PTBR ItemName. Build Steam 26486631.
Dado bruto do jogo: para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).

Fome/sede/infelicidade/tédio: valor do item inteiro (negativo = reduz). Dias = idade com apodrecimento normal, fora da geladeira.

| categoria | nome PT-BR | id | calorias | fome | sede | fresco (dias) | podre (dias) | infelicidade | tédio | cozinhável | min p/ cozinhar | min p/ queimar | perigoso cru | tipo | peso | ícone |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cadáver | Cadáver de Animal | Base.CorpseAnimal |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,1 | Item_CowBlack_Calf |
| Comida | Abacate | Base.Avocado | 227 | -16 | -7 | 6 | 14 |  |  | sim | 20 | 40 |  | Vegetables | 0,3 | Item_Avocado |
| Comida | Abacaxi | Base.Pineapple | 452 | -24 | -13 | 6 | 14 |  |  |  |  |  |  | Fruits | 0,3 | Item_Pineapple |
| Comida | Abobrinha | Base.Zucchini | 33 | -10 | -10 | 6 | 14 |  |  | sim | 20 | 40 |  | Vegetables | 0,3 | Item_Zucchini |
| Comida | Abóbora | Base.Pumpkin | 404 | -40 |  | 14 | 28 | 10 |  | sim | 30 | 60 |  | NoExplicit | 1 | Item_Pumpkin |
| Comida | Abóbora de Halloween | Base.HalloweenPumpkin | 404 | -40 |  | 14 | 28 | 10 |  | sim | 30 | 60 |  |  | 1 | Item_Jackolantern |
| Comida | Abóbora-manteiga | Base.Squash | 202 | -20 |  | 14 | 28 | 10 |  | sim | 30 | 60 |  | NoExplicit | 0,5 | Item_Squash |
| Comida | Achigã | Base.LargemouthBass | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_BassLargemouth |
| Comida | Achigã-boca-pequena | Base.SmallmouthBass | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_BassSmallmouth |
| Comida | Achigã-pintado | Base.SpottedBass | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_BassSpotted |
| Comida | Alcaparras | Base.Capers | 10 | -5 |  |  |  |  |  |  |  |  |  | Vegetable | 0,1 | Item_Capers |
| Comida | Alcaçuz | Base.LicoriceBlack | 22 | -2 |  |  |  | -5 |  |  |  |  |  | Candy | 0,1 | Item_LicoriceBlack |
| Comida | Alcaçuz | Base.LicoriceRed | 22 | -2 |  |  |  | -5 |  |  |  |  |  | Candy | 0,1 | Item_LicoriceRed |
| Comida | Alecrim | Base.Rosemary | 0,1 | -1 |  | 14 | 28 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbRosemary |
| Comida | Alecrim (Seco) | Base.RosemaryDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Alecrim (Seco) | Base.Seasoning_Rosemary | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Rosemary |
| Comida | Alface | Base.Lettuce | 54 | -15 | -7 | 3 | 5 |  |  |  |  |  |  | Greens | 0,2 | Item_Lettuce |
| Comida | Algas Marinhas | Base.Seaweed | 3 | -3 |  |  |  |  |  |  |  |  |  | NoExplicit | 0,2 | Item_Seaweed |
| Comida | Alho | Base.Garlic | 14 | -5 |  | 14 | 28 |  |  | sim | 30 | 60 |  | Herb | 0,2 | Item_Garlic |
| Comida | Alho (Em Pó) | Base.PowderedGarlic |  | -10 | 20 |  |  | 20 |  |  |  |  |  | NoExplicit | 0,2 | Item_PowderedGarlic |
| Comida | Alho-poró | Base.Leek | 54 | -12 | -5 | 5 | 8 | 5 |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Leek |
| Comida | Amendoins | Base.Peanuts | 161 | -8 |  |  |  |  |  |  |  |  |  | Nut | 0,2 | Item_Peanut |
| Comida | Anéis de Cebola Fritos | Base.FriedOnionRings | 200 | -10 |  | 4 | 7 |  |  |  |  |  |  | Vegetables | 0,1 | Item_OnionRings |
| Comida | Anéis de Cebola Fritos | Base.FriedOnionRingsCraft | 200 | -10 |  | 4 | 7 |  |  | sim | 10 | 30 |  | Vegetables | 0,1 | Item_OnionRings |
| Comida | Anéis de Lula | Base.SquidCalamari | 105 | -10 |  | 2 | 4 |  |  | sim | 10 | 20 |  | Seafood | 0,1 | Item_SquidCalimari |
| Comida | Arroz | Base.Rice | 2880 | -60 |  |  |  |  |  |  |  |  |  | Rice | 2 | Item_RiceRaw |
| Comida | Arroz | Base.RicePan | 720 | -10 |  | 4 | 7 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_SaucepanFilled |
| Comida | Arroz | Base.RicePanCopper | 720 | -10 |  | 4 | 7 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_CopperPot_Pasta |
| Comida | Arroz | Base.RicePot | 720 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_PotFull |
| Comida | Arroz | Base.RicePotForged | 720 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_Pot_Forged_Rice |
| Comida | Asa de Frango | Base.ChickenWings | 190 | -19 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 0,3 | Item_ChickenWing |
| Comida | Asa de Peru | Base.TurkeyWings | 200 | -30 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 0,3 | Item_TurkeyWing |
| Comida | Assadeira com Biscoitos Amanteigados | Base.CookiesShortbreadDough | 720 | -23 |  | 7 | 30 | -30 |  | sim | 30 | 60 |  |  | 1,9 | Item_BakingTray_CookiesBaked |
| Comida | Assadeira com Cookies com Gotas de Chocolate | Base.CookieChocolateChipDough | 960 | -23 |  | 7 | 30 | -30 |  | sim | 30 | 60 |  |  | 1,9 | Item_BakingTray_CookiesBaked |
| Comida | Assadeira com Cookies de Aveia | Base.CookiesOatmealDough | 660 | -23 |  | 7 | 30 |  |  | sim | 30 | 60 |  |  | 1,9 | Item_BakingTray_CookiesBaked |
| Comida | Assadeira com Cookies de Açúcar | Base.CookiesSugarDough | 720 | -23 |  | 7 | 30 | -30 |  | sim | 30 | 60 |  |  | 1,9 | Item_BakingTray_CookiesBaked |
| Comida | Assadeira com Cookies de Chocolate | Base.CookiesChocolateDough | 1020 | -23 |  | 7 | 30 | -30 |  | sim | 30 | 60 |  |  | 1,9 | Item_BakingTray_CookiesBaked |
| Comida | Assado | Base.PanFriedVegetables2 | 180 | -10 |  | 3 | 5 |  |  |  |  |  |  |  | 1,3 | Item_RoastingpanFull |
| Comida | Azeite | Base.OilOlive | 2480 | -30 |  |  |  | 50 |  |  |  |  |  | Oil | 0,2 | Item_OilOlive |
| Comida | Azeitonas | Base.Olives | 47 | -5 |  |  |  |  |  |  |  |  |  | Vegetable | 0,1 | Item_Olives |
| Comida | Açúcar Mascavo | Base.SugarBrown | 337 | -30 |  |  |  |  |  |  |  |  |  | Sugar | 0,6 | Item_SugarBrown |
| Comida | Açúcar Refinado | Base.Sugar | 387 | -30 |  |  |  |  |  |  |  |  |  | Sugar | 0,6 | Item_Sugar |
| Comida | Açúcar de Beterraba Doce | Base.SugarBeetSugarPot | 387 | -30 |  |  |  |  |  |  |  |  |  |  | 3 | Item_PotFull |
| Comida | Bacon | Base.Bacon | 160 | -12 |  | 3 | 5 |  |  | sim | 20 | 50 | sim | Bacon | 0,3 | Item_Bacon |
| Comida | Bagel | Base.BagelPlain | 177 | -10 |  | 1 | 6 |  |  | sim | 5 | 10 |  |  | 0,1 | Item_BagelPlain |
| Comida | Bagel de Gergelim | Base.BagelSesame | 177 | -10 |  | 1 | 6 |  |  | sim | 5 | 10 |  |  | 0,1 | Item_BagelSesame |
| Comida | Bagel de Papoula | Base.BagelPoppy | 177 | -10 |  | 1 | 6 |  |  | sim | 5 | 10 |  |  | 0,1 | Item_BagelPoppy |
| Comida | Bagre-americano | Base.ChannelCatfish | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_CatfishChannel |
| Comida | Bagre-azul | Base.BlueCatfish | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_CatfishBlue |
| Comida | Bagre-de-cabeça-chata | Base.FlatheadCatfish | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_CatfishFlathead |
| Comida | Baguete | Base.Baguette | 532 | -23 |  | 3 | 6 |  |  | sim | 0 | 30 |  | Bread | 0,3 | Item_Baguette |
| Comida | Baguete | Base.BaguetteDough | 532 | -15 | 15 | 3 | 6 | 10 |  | sim | 20 |  |  |  | 0,3 | Item_Doughnut_Baguette |
| Comida | Bala de Goma em Forma de Peixe | Base.CandyGummyfish | 110 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_CandyGummyfish |
| Comida | Bala de Hortelã-pimenta | Base.Peppermint | 16,6 | -2 |  |  |  | -5 |  |  |  |  |  |  | 0,1 | Item_Peppermint |
| Comida | Bala de Menta | Base.MintCandy | 60 | -2 |  |  |  | -5 |  |  |  |  |  |  | 0,1 | Item_MintCandy |
| Comida | Balas Duras | Base.HardCandies | 40 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_HardCandies |
| Comida | Balas de Caramelo | Base.CandyCaramels | 170 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_CandyCaramels |
| Comida | Balde de Ensopado | Base.BucketOfStew | 202 | -40 | -40 | 3 | 5 | -20 |  | sim | 50 | 100 |  |  | 3 | Item_MetalBucket_Soup |
| Comida | Balde de Sopa | Base.BucketOfSoup | 202 | -40 | -40 | 3 | 5 | -20 |  | sim | 50 | 100 |  |  | 3 | Item_MetalBucket_Soup |
| Comida | Banana | Base.Banana | 105 | -16 | -5 | 5 | 7 |  |  |  |  |  |  | Fruits | 0,2 | Item_Banana |
| Comida | Banha | Base.Lard | 4095 | -24 |  |  |  | 30 |  |  |  |  |  | NoExplicit | 0,3 | Item_Lard |
| Comida | Barata | Base.Cockroach | 30 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Cockroach |
| Comida | Barra Butterchunkers | Base.Chocolate_Butterchunkers | 230 | -20 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Chocolate_Butterchunkers |
| Comida | Barra Crackle | Base.Chocolate_Crackle | 230 | -20 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Chocolate_Crackle |
| Comida | Barra Deux | Base.Chocolate_Deux | 250 | -20 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Chocolate_Deux |
| Comida | Barra Galactic Dairy | Base.Chocolate_GalacticDairy | 190 | -20 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Chocolate_GalacticDairy |
| Comida | Barra Smirkers | Base.Chocolate_Smirkers | 280 | -20 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Chocolate_Smirkers |
| Comida | Barra SnikSnak | Base.Chocolate_SnikSnak | 230 | -20 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Chocolate_SnikSnak |
| Comida | Barra de Chocolate ao Leite | Base.Chocolate | 850 | -20 |  |  |  | -10 |  |  |  |  |  | NoExplicit | 0,2 | Item_Chocolate |
| Comida | Barra de Granola | Base.GranolaBar | 270 | -15 |  |  |  |  |  |  |  |  |  |  | 0,2 | Item_GranolaBar |
| Comida | Barra de Limão | Base.LemonBar | 156 | -7 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_LemonBar |
| Comida | Batata | Base.Potato | 70 | -18 | -7 | 28 | 280 | 5 |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Potato |
| Comida | Batata-doce | Base.SweetPotato | 70 | -18 | -7 | 28 | 280 | 10 |  | sim | 30 | 60 |  | Vegetables | 0,2 | Item_SweetPotato |
| Comida | Batatas Fritas | Base.FrenchFries | 203 | -10 |  | 3 | 5 | -10 |  | sim | 20 | 40 |  | Vegetable | 0,2 | Item_FrenchFries |
| Comida | Batatas Fritas | Base.Fries | 203 | -10 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,4 | Item_Fries |
| Comida | Bebida Quente | Base.HotDrink |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 |  (falta) |
| Comida | Bebida Quente | Base.HotDrinkClay |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_Ceramic_Mug_Unfired |
| Comida | Bebida Quente | Base.HotDrinkRed |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_MugRedFull |
| Comida | Bebida Quente | Base.HotDrinkSpiffo |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_MugSpiffoFull |
| Comida | Bebida Quente | Base.HotDrinkTea |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_Teacup |
| Comida | Bebida Quente | Base.HotDrinkTeaCeramic |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_Ceramic_Teacup_Fired |
| Comida | Bebida Quente | Base.HotDrinkWhite |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_MugWhite_Full |
| Comida | Bebida Quente | Base.TestHotDrink |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_MugWhiteFull |
| Comida | Bengala Doce | Base.Candycane | 16,6 | -10 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Candycane |
| Comida | Berinjela | Base.Eggplant | 114 | -16 | -9 | 5 | 8 | 10 |  | sim | 30 | 60 |  | Vegetables | 0,2 | Item_Eggplant |
| Comida | Beterraba Doce | Base.SugarBeet | 24 | -9 | -4 | 4 | 6 | 10 |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_SugarBeets |
| Comida | Bife | Base.Steak | 220 | -40 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Beef | 0,3 | Item_Steak |
| Comida | Biscoito Amanteigado | Base.CookiesShortbread | 120 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_CookiesShortbread |
| Comida | Biscoito Amanteigado de Framboesa | Base.CookieJelly | 160 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_CookieJelly |
| Comida | Biscoito de Gengibre em Forma de Boneco | Base.Gingerbreadman | 160 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_Gingerbreadman |
| Comida | Biscoitos Graham | Base.GrahamCrackers | 70 | -5 |  |  |  | -3 |  |  |  |  |  |  | 0,1 | Item_GrahamCrackers |
| Comida | Biscoitos Salgados | Base.Crackers | 70 | -5 |  |  |  |  |  |  |  |  |  | NoExplicit | 0,1 | Item_Crackers |
| Comida | Biscoitos de Escoteiro | Base.ScoutCookies | 1200 | -20 |  |  |  |  |  |  |  |  |  |  | 0,2 | Item_CookieBox |
| Comida | Bluegill | Base.Bluegill | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_Bluegill |
| Comida | Bolinho de Chocolate | Base.ChocoCakes | 200 | -10 |  |  |  | -10 |  |  |  |  |  |  | 0,2 | Item_Snackcake_Chocakes |
| Comida | Bolinho de Massa com Camarão | Base.ShrimpDumpling | 120 | -15 |  | 2 | 4 |  |  |  | 10 |  |  | Seafood | 0,1 | Item_ShrimpDumpling |
| Comida | Bolinho de Massa com Carne | Base.MeatDumpling | 28 | -10 |  | 2 | 4 |  |  |  |  |  |  | Meat | 0,1 | Item_MeatDumpling |
| Comida | Bolinhos Quagga | Base.QuaggaCakes | 200 | -10 |  |  |  | -10 |  |  |  |  |  |  | 0,2 | Item_Snackcake_QuaggaCakes |
| Comida | Bolo | Base.CakeRaw | 560 | -15 |  | 4 | 9 | -10 |  | sim | 40 | 110 |  |  | 0,5 | Item_Cake |
| Comida | Bolota | Base.Acorn | 55 | -10 |  | 180 | 365 | 10 |  | sim | 10 | 30 |  | Nut | 0,1 | Item_Acorn |
| Comida | Brócolis | Base.Broccoli | 11 | -9 | -4 | 4 | 6 |  |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Broccoli |
| Comida | Burrito | Base.Burrito | 500 | -25 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_Burrito |
| Comida | Burrito | Base.BurritoRecipe | 40 | -5 |  | 3 | 5 |  |  |  |  |  |  |  | 0,1 | Item_Burrito |
| Comida | Cacau em Pó | Base.CocoaPowder | 60 | -30 | 50 |  |  | -10 |  |  |  |  |  | Cocoa | 1 | Item_CocoaPowder |
| Comida | Cachorro-Quente | Base.Hotdog | 100 | -20 |  | 3 | 6 |  |  |  |  |  |  | Meat | 0,3 | Item_HotdogCrafted |
| Comida | Café | Base.Coffee2 | 2 | -30 | 60 |  |  | 20 |  |  |  |  |  | Coffee | 1 | Item_InstantCoffee |
| Comida | Caixa de Chocolates | Base.Chocolate_HeartBox | 1700 | -40 |  |  |  | -20 |  |  |  |  |  | NoExplicit | 0,5 | Item_Chocolate_Heartbox |
| Comida | Caixa de Ovos | Base.EggCarton |  |  |  | 14 | 21 |  |  |  |  |  |  |  | 1 | Item_EggCarton |
| Comida | Calêndula | Base.Marigold | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_Marigold |
| Comida | Calêndula (Seca) | Base.MarigoldDried | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_Marigold_Dried |
| Comida | Camarão | Base.Shrimp | 80 | -10 |  | 2 | 4 |  |  | sim | 10 | 60 | sim | Seafood | 0,1 | Item_Shrimp |
| Comida | Camarão Frito | Base.ShrimpFried | 160 | -15 |  | 2 | 4 |  |  |  |  |  |  | Seafood | 0,1 | Item_ShrimpFried |
| Comida | Camarão Frito | Base.ShrimpFriedCraft | 160 | -15 |  | 2 | 4 |  |  | sim | 10 | 30 |  | Seafood | 0,1 | Item_ShrimpFried |
| Comida | Camomila | Base.Chamomile | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_Chamomile |
| Comida | Camomila (Seca) | Base.ChamomileDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_Chamomile_Dried |
| Comida | Camundongo Esfolado (Morto) | Base.DeadMouseSkinned | 220 | -10 |  | 6 | 10 | 30 |  | sim | 15 | 50 | sim |  | 0,05 | Item_MouseSkinned |
| Comida | Camundongo Morto | Base.DeadMouse | 220 | -10 |  | 6 | 10 | 30 |  | sim | 15 | 50 | sim |  | 0,05 | Item_MouseDead |
| Comida | Canela | Base.Cinnamon | 1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_Cinnamon |
| Comida | Capim-limão | Base.LemonGrass | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_LemonGrass |
| Comida | Caracol | Base.Snail | 90 | -1 |  | 4 | 8 | 20 |  | sim | 5 | 25 | sim | Insect | 0,1 | Item_Snail |
| Comida | Cardos | Base.Thistle | 45 | -4 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_Thistle |
| Comida | Carne Bovina | Base.Beef | 440 | -80 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Beef | 0,5 | Item_BeefLoin |
| Comida | Carne Bovina Desidratada | Base.BeefJerky | 410 | -20 |  |  |  |  |  |  |  |  |  | Beef | 0,2 | Item_BeefJerky |
| Comida | Carne Moída | Base.MincedMeat | 300 | -40 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Beef | 0,3 | Item_MincedMeat |
| Comida | Carne de Coelho | Base.Rabbitmeat | 969 | -30 |  | 2 | 4 |  |  | sim | 25 | 70 | sim | Game | 0,3 | Item_Rabbitmeat |
| Comida | Carne de Porco | Base.Pork | 300 | -60 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Meat | 0,5 | Item_PorkLoin |
| Comida | Carne de Pássaro Pequeno | Base.Smallbirdmeat | 261 | -15 |  | 2 | 4 |  |  | sim | 20 | 70 | sim | Game | 0,3 | Item_Smallbirdmeat |
| Comida | Carne de Roedor | Base.Smallanimalmeat | 201 | -15 |  | 2 | 4 |  |  | sim | 20 | 70 | sim | Game | 0,3 | Item_Smallanimalmeat |
| Comida | Carne de Rã | Base.FrogMeat | 66 | -10 |  | 4 | 8 |  |  | sim | 10 | 40 | sim | Game | 0,2 | Item_Frogmeat |
| Comida | Carne de Veado | Base.Venison | 440 | -80 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Venison | 0,5 | Item_Venison |
| Comida | Casquinha de Sorvete | Base.ConeIcecream | 470 | -15 |  | 1 | 2 | -10 |  |  |  |  |  |  | 0,2 | Item_ConeIcecream |
| Comida | Casquinha de Sorvete | Base.ConeIcecreamToppings | 470 | -15 |  | 1 | 2 | -10 |  |  |  |  |  |  | 0,2 | Item_ConeIceCreamTopped |
| Comida | Cebola | Base.Onion | 28 | -10 |  | 14 | 28 |  |  | sim | 30 | 60 |  | Vegetables | 0,2 | Item_Onion |
| Comida | Cebola (Em Pó) | Base.PowderedOnion |  | -10 | 20 |  |  | 20 |  |  |  |  |  | NoExplicit | 0,2 | Item_PowderedOnion |
| Comida | Cebolinha | Base.Chives | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbChives |
| Comida | Cebolinha (Seca) | Base.ChivesDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Cebolinha (Seca) | Base.Seasoning_Chives | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Chives |
| Comida | Cebolinha Verde | Base.GreenOnions | 0,1 | -3 |  | 7 | 14 |  |  |  |  |  |  | Herb | 0,2 | Item_HerbChives |
| Comida | Cenouras | Base.Carrots | 25 | -8 | -4 | 6 | 8 |  |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Carrots |
| Comida | Centopeia | Base.Centipede | 60 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 | sim | Insect | 0,1 | Item_Insect_Centipede1 |
| Comida | Centopeia | Base.Centipede2 | 60 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 | sim | Insect | 0,1 | Item_Insect_Centipede2 |
| Comida | Cereal | Base.Cereal | 2360 | -40 |  |  |  |  |  |  |  |  |  |  | 0,2 |  (falta) |
| Comida | Cereja | Base.Cherry | 5 | -3 | -1 | 4 | 9 |  |  |  |  |  |  | Fruits | 0,1 | Item_Cherry |
| Comida | Charuto de Repolho | Base.CabbageRoll | 110 | -20 |  | 3 | 5 |  |  |  |  |  |  |  | 0,3 | Item_CabbageRoll |
| Comida | Chiclete | Base.Gum | 30 | -1 |  |  |  | -5 |  |  |  |  |  |  | 0,1 | Item_Gum |
| Comida | Chips de Tortilha | Base.TortillaChips | 420 | -15 |  |  |  |  |  |  |  |  |  |  | 0,2 | Item_CornChips |
| Comida | Chips de Tortilha | Base.TortillaChipsBaked | 120 | -15 |  | 3 | 5 |  |  | sim | 5 | 10 |  |  | 0,2 | Item_TortillaChips |
| Comida | Coelho Morto | Base.DeadRabbit | 1730 | -45 |  | 8 | 12 | 20 |  | sim | 25 | 60 | sim |  | 1 | Item_RabbitDead |
| Comida | Coentro | Base.Cilantro | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbCilantro |
| Comida | Coentro (Seco) | Base.CilantroDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Coentro (Seco) | Base.Seasoning_Cilantro | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Cilantro |
| Comida | Cogumelos | Base.MushroomGeneric1 | 30 | -13 | -1 | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomGeneric1 |
| Comida | Cogumelos | Base.MushroomGeneric2 | 30 | -13 | -1 | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomGeneric2 |
| Comida | Cogumelos | Base.MushroomGeneric3 | 32 | -15 | -1 | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomGeneric3 |
| Comida | Cogumelos | Base.MushroomGeneric4 | 30 | -13 | -1 | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomGeneric4 |
| Comida | Cogumelos | Base.MushroomGeneric5 | 32 | -15 | -1 | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomGeneric5 |
| Comida | Cogumelos | Base.MushroomGeneric6 | 30 | -13 | -1 | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomGeneric6 |
| Comida | Cogumelos | Base.MushroomGeneric7 | 32 | -13 | -1 | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomGeneric7 |
| Comida | Cogumelos | Base.MushroomsButton | 15 | -7 |  | 3 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,2 | Item_MushroomButton |
| Comida | Cone | Base.Cone | 15 | -5 |  | 15 | 20 |  |  |  |  |  |  |  | 0,1 | Item_Cone |
| Comida | Cookie com Gotas de Chocolate | Base.CookieChocolateChip | 160 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_CookieChocolateChip |
| Comida | Cookie de Aveia | Base.CookiesOatmeal | 110 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_CookiesOatmeal |
| Comida | Cookie de Açúcar | Base.CookiesSugar | 120 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_CookiesSugar |
| Comida | Cookie de Chocolate | Base.CookiesChocolate | 170 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_CookiesChocolate |
| Comida | Corn Dog | Base.Corndog | 180 | -12 |  | 3 | 6 |  |  |  |  |  |  |  | 0,1 | Item_Corndog |
| Comida | Corvina-de-água-doce | Base.FreshwaterDrum | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_DrumFreshwater |
| Comida | Costeleta de Carneiro | Base.MuttonChop | 234 | -30 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Meat | 0,3 | Item_Mutton |
| Comida | Costeleta de Porco | Base.PorkChop | 150 | -30 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Meat | 0,3 | Item_Porkchop |
| Comida | Couve | Base.Kale | 178 | -16 | -10 | 3 | 5 |  |  | sim | 5 | 20 |  | Greens | 0,2 | Item_Kale |
| Comida | Couve-de-Bruxelas | Base.BrusselSprouts | 119 | -20 | -5 | 3 | 5 | 10 |  | sim | 10 | 30 |  | Vegetables | 0,6 | Item_BrusselSprouts |
| Comida | Couve-flor | Base.Cauliflower | 24 | -9 | -4 | 4 | 6 |  |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Cauliflower |
| Comida | Coxa de Frango | Base.Chicken | 230 | -33 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 0,3 | Item_Chicken |
| Comida | Crappie-branco | Base.WhiteCrappie | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_CrappieWhite |
| Comida | Crappie-preto | Base.BlackCrappie | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_CrappieBlack |
| Comida | Creamocle | Base.Creamocle | 100 | -15 |  | 1 | 2 | -10 |  |  |  |  |  |  | 0,2 | Item_Creamocle |
| Comida | Creamocle (Derretido) | Base.Creamocle_Melted | 100 | -15 |  | 2 | 3 |  |  |  |  |  |  |  | 0,2 | Item_Puddle_Generic |
| Comida | Creme Azedo | Base.SourCream | 420 | -16 |  | 3 | 5 |  |  |  |  |  |  | NoExplicit | 0,2 | Item_SourCream |
| Comida | Croissant | Base.Croissant | 180 | -8 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_Croissant |
| Comida | Cubo de Caldo | Base.BouillonCube | 16 | -3 | 5 |  |  |  |  |  |  |  |  | Stock | 0,1 | Item_BouillionCube |
| Comida | Cubos de Açúcar | Base.SugarCubes | 44 | -4 |  |  |  |  |  |  |  |  |  | Sugar | 0,02 | Item_SugarCubes |
| Comida | Cupcake | Base.Cupcake | 305 | -20 |  | 4 | 8 | -10 |  |  |  |  |  |  | 0,2 | Item_Cupcake |
| Comida | Cupins | Base.Termites | 2,5 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,01 | Item_Insect_Termite |
| Comida | Cânhamo | Base.HempBundle |  | -5 |  | 7 | 14 |  |  |  |  |  |  |  | 1 | Item_IndustrialHemp |
| Comida | Cânhamo (Seco) | Base.HempBundleDried |  | -5 |  |  |  |  |  |  |  |  |  |  | 1 | Item_IndustrialHemp_Dried |
| Comida | Damascos (Secos) | Base.DriedApricots | 241 | -16 |  |  |  |  |  |  |  |  |  | Fruits | 0,2 | Item_DriedApricots |
| Comida | Dentes-de-leão | Base.Dandelions | 25 | -5 |  | 6 | 10 |  |  |  |  |  |  | Greens | 0,1 | Item_Dandelions |
| Comida | Discos de Pasta de Amendoim Roy's | Base.Chocolate_RoysPBPucks | 230 | -20 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Chocolate_RoysPBPucks |
| Comida | Doce Modjeska | Base.Modjeska | 60 | -10 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_Modjeska |
| Comida | Doce Novapops | Base.CandyNovapops | 120 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_CandyNovapops |
| Comida | Doce de Chocolate | Base.Chocolate_Candy | 110 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_Chocolate_Candy |
| Comida | Doce de Halloween | Base.CandyMolasses | 160 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_CandyMolasses |
| Comida | Donut | Base.DoughnutPlain | 180 | -7 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_DoughnutPlain |
| Comida | Donut com Cobertura | Base.DoughnutFrosted | 180 | -7 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_DoughnutFrosted |
| Comida | Donut de Chocolate | Base.DoughnutChocolate | 180 | -7 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_DoughnutChocolate |
| Comida | Donut de Geleia | Base.DoughnutJelly | 180 | -7 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_DoughnutJelly |
| Comida | Edamame | Base.Edamame | 25 | -5 |  | 3 | 5 |  |  |  |  |  |  | Vegetables | 0,1 | Item_Edamame |
| Comida | Ervilhas Embaladas | Base.Peas | 119 | -20 | -5 | 3 | 5 |  |  |  |  |  |  | Vegetables | 0,6 | Item_Peas |
| Comida | Ervilhas Partidas (Secas) | Base.DriedSplitPeas | 2217 | -60 |  |  |  |  |  |  |  |  |  | Vegetables | 2 | Item_DriedSplitPeas |
| Comida | Ervilhas Verdes | Base.Greenpeas | 70 | -4 | -1 | 3 | 5 |  |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Greenpeas |
| Comida | Espinafre | Base.Spinach | 24 | -5 |  | 4 | 6 |  |  | sim | 10 | 30 |  | Vegetables | 0,1 | Item_Spinach |
| Comida | Esquilo Morto | Base.DeadSquirrel | 480 | -32 |  | 8 | 12 | 20 |  | sim | 25 | 60 | sim |  | 0,4 | Item_SquirrelDead |
| Comida | Extrato de Tomate | Base.TomatoPaste | 120 | -15 |  |  |  | 20 |  |  |  |  |  | NoExplicit | 0,2 | Item_TomatoPaste |
| Comida | Farinha | Base.Flour2 | 50 | -60 |  |  |  |  |  |  |  |  |  | Thickener | 2 | Item_Flour |
| Comida | Farinha de Milho | Base.Cornflour2 |  | -60 |  |  |  |  |  |  |  |  |  | Thickener | 2 | Item_Cornflour |
| Comida | Fatia de Abóbora | Base.PumpkinSliced | 40 | -4 |  | 14 | 28 |  |  | sim | 10 | 30 |  | NoExplicit | 0,1 | Item_Pumpkin_Slice |
| Comida | Fatia de Bolo | Base.CakeSlice | 70 | -7 |  | 3 | 5 | -10 |  | sim | 20 | 50 |  |  | 0,2 | Item_CakeSlice |
| Comida | Fatia de Bolo Floresta Negra | Base.CakeBlackForest | 90 | -10 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,2 | Item_CakeBlackForest |
| Comida | Fatia de Bolo Red Velvet | Base.CakeRedVelvet | 80 | -8 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,2 | Item_CakeRedVelvet |
| Comida | Fatia de Bolo de Cenoura | Base.CakeCarrot | 70 | -7 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,2 | Item_CakeCarrot |
| Comida | Fatia de Bolo de Chocolate | Base.CakeChocolate | 90 | -10 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,2 | Item_CakeChocolate |
| Comida | Fatia de Bolo de Morango | Base.CakeStrawberryShortcake | 75 | -8 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,2 | Item_CakeStrawberryShortcake |
| Comida | Fatia de Cheesecake | Base.CakeCheeseCake | 80 | -8 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,2 | Item_CakeCheesecake |
| Comida | Fatia de Melancia | Base.WatermelonSliced | 135,5 | -6 | -20 | 3 | 4 |  |  |  |  |  |  | Fruits | 0,3 | Item_WatermelonSliced |
| Comida | Fatia de Pizza | Base.Pizza | 990 | -25 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_Pizza |
| Comida | Fatia de Presunto | Base.HamSlice | 260 | -10 |  | 3 | 6 |  |  | sim | 10 | 30 |  | Meat | 0,2 | Item_HamSlices |
| Comida | Fatia de Torta de Abóbora | Base.PiePumpkin | 404 | -30 |  | 5 | 8 | -10 |  |  |  |  |  |  | 0,5 | Item_PiePumpkin |
| Comida | Fatia de Torta de Cereja | Base.Pie | 404 | -30 |  | 5 | 8 | -10 |  | sim | 20 | 50 |  |  | 0,5 | Item_Pie |
| Comida | Fatia de Torta de Limão | Base.PieKeyLime | 404 | -30 |  | 5 | 8 | -10 |  |  |  |  |  |  | 0,5 | Item_Pie_Keylime |
| Comida | Fatia de Torta de Limão com Merengue | Base.PieLemonMeringue | 404 | -30 |  | 5 | 8 | -10 |  |  |  |  |  |  | 0,5 | Item_Pie_Lemonmeringue |
| Comida | Fatia de Torta de Maçã | Base.PieApple | 404 | -30 |  | 5 | 8 | -10 |  |  |  |  |  |  | 0,5 | Item_Pie_Apple |
| Comida | Fatia de Torta de Mirtilo | Base.PieBlueberry | 404 | -30 |  | 5 | 8 | -10 |  |  |  |  |  |  | 0,5 | Item_Pie_Blueberry |
| Comida | Fatias de Frutas Cristalizadas | Base.CandyFruitSlices | 40 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_CandyFruitSlices |
| Comida | Fatias de Mortadela | Base.BaloneySlice | 33 | -5 |  | 2 | 4 |  |  | sim | 5 | 20 |  | Sausage | 0,04 | Item_BaloneySlices |
| Comida | Fatias de Pão | Base.BreadSlices | 177 | -10 |  | 3 | 6 |  |  | sim | 4 |  |  | Bread | 0,1 | Item_BreadSlices |
| Comida | Fatias de Salame | Base.SalamiSlice | 66 | -4 |  | 10 | 15 |  |  | sim | 5 | 20 |  | Sausage | 0,02 | Item_SalamiSlices |
| Comida | Feijão Branco (Seco) | Base.DriedWhiteBeans | 2823 | -60 |  |  |  |  |  |  |  |  |  | Bean | 2 | Item_DriedWhiteBeans |
| Comida | Feijão Preto | Base.Blackbeans | 45 | -10 |  | 3 | 5 |  |  |  |  |  |  | Bean | 0,1 | Item_Blackbeans |
| Comida | Feijão Preto (Seco) | Base.DriedBlackBeans | 3084 | -60 |  |  |  |  |  |  |  |  |  | Bean | 2 | Item_DriedBlackBeans |
| Comida | Feijão Refrito | Base.RefriedBeans | 70 | -10 |  | 4 | 8 |  |  |  |  |  |  | Bean | 0,2 | Item_RefriedBeans |
| Comida | Feijão Vermelho (Seco) | Base.DriedKidneyBeans | 3265 | -60 |  |  |  |  |  |  |  |  |  | Bean | 2 | Item_DriedKidneyBeans |
| Comida | Feixe de Centeio | Base.RyeSheaf |  | -5 |  | 7 | 14 |  |  |  |  |  |  |  | 1 | Item_RyeWheat |
| Comida | Feixe de Centeio (Seco) | Base.RyeSheafDried |  | -5 |  |  |  |  |  |  |  |  |  |  | 1 | Item_RyeWheat |
| Comida | Feixe de Cevada | Base.BarleySheaf |  | -5 |  | 7 | 14 |  |  |  |  |  |  |  | 1 | Item_Barley |
| Comida | Feixe de Cevada (Seco) | Base.BarleySheafDried |  | -5 |  |  |  |  |  |  |  |  |  |  | 1 | Item_Barley |
| Comida | Feixe de Trigo | Base.WheatSheaf |  | -5 |  | 7 | 14 |  |  |  |  |  |  |  | 1 | Item_WheatBundle |
| Comida | Feixe de Trigo (Seco) | Base.WheatSheafDried |  | -5 |  |  |  |  |  |  |  |  |  |  | 1 | Item_WheatBundle |
| Comida | Feno | Base.HayTuft |  | -12 |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_Haytuft |
| Comida | Filhote de Rato (Morto) | Base.DeadRatBaby | 174,6 | -12 |  | 6 | 10 | 30 |  | sim | 20 | 60 | sim |  | 0,12 | Item_DeadRat |
| Comida | Filhote de Rato Esfolado (Morto) | Base.DeadRatBabySkinned | 174,6 | -12 |  | 6 | 10 | 30 |  | sim | 20 | 60 | sim |  | 0,12 | Item_RatSkinned |
| Comida | Filhotes de Camundongo (Mortos) | Base.DeadMousePups | 110 | -5 |  | 6 | 10 | 30 |  | sim | 15 | 50 | sim |  | 0,03 | Item_MouseDead |
| Comida | Filhotes de Camundongo Esfolados (Mortos) | Base.DeadMousePupsSkinned | 110 | -5 |  | 6 | 10 | 30 |  | sim | 15 | 50 | sim |  | 0,03 | Item_MouseSkinned |
| Comida | Filé de Frango | Base.ChickenFillet | 230 | -30 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 0,3 | Item_ChickenFilet |
| Comida | Filé de Peixe | Base.FishFillet | 205 | -25 |  | 2 | 4 |  |  | sim | 20 | 50 | sim | Fish | 0,2 | Item_FishFillet |
| Comida | Filé de Peru | Base.TurkeyFillet | 230 | -50 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 0,3 | Item_TurkeyFilet |
| Comida | Folhado Dinamarquês | Base.Danish | 263 | -7 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_Danish |
| Comida | Folhas de Uva | Base.GrapeLeaves | 73 | -4 |  | 6 | 10 |  |  |  |  |  |  | Vegetables | 0,1 | Item_GrapeLeaves |
| Comida | Frango (Inteiro) | Base.ChickenWhole | 1495 | -160 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 1,2 | Item_ChickenWhole |
| Comida | Frango Frito | Base.ChickenFried | 260 | -15 |  | 2 | 4 |  |  |  |  |  |  | NoExplicit | 0,1 | Item_ChickenFried |
| Comida | FruitSaladClay | Base.FruitSaladClay | 97 | -60 |  | 2 | 3 |  |  |  |  |  |  |  | 0,7 | Item_FruitSalad |
| Comida | Frutas Silvestres | Base.BeautyBerry | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BeautyBerries |
| Comida | Frutas Silvestres | Base.BerryBlack | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryBlack |
| Comida | Frutas Silvestres | Base.BerryBlue | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryBlue |
| Comida | Frutas Silvestres | Base.BerryGeneric1 | 12 | -5 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryGeneric1 |
| Comida | Frutas Silvestres | Base.BerryGeneric2 | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryGeneric2 |
| Comida | Frutas Silvestres | Base.BerryGeneric3 | 8 | -5 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryGeneric3 |
| Comida | Frutas Silvestres | Base.BerryGeneric4 | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryGeneric4 |
| Comida | Frutas Silvestres | Base.BerryGeneric5 | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryGeneric5 |
| Comida | Frutas Silvestres | Base.BerryPoisonIvy | 23 | -5 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_BerryPoisonIvy |
| Comida | Frutas Silvestres | Base.HollyBerry | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_HollyBerries |
| Comida | Frutas Silvestres | Base.WinterBerry | 23 | -10 | -1 | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_Winterberries |
| Comida | Frutos de Rosa-mosqueta | Base.Rosehips | 81 | -6 |  | 6 | 10 |  |  |  |  |  |  | Berry | 0,1 | Item_Rosehips |
| Comida | Fubá | Base.Cornmeal2 |  | -20 |  |  |  |  |  |  |  |  |  | Thickener | 2 | Item_Cornmeal |
| Comida | Fudgee Pop (Derretido) | Base.FudgeePop_Melted | 100 | -15 |  | 2 | 3 |  |  |  |  |  |  |  | 0,2 | Item_Puddle_Generic |
| Comida | Gafanhoto | Base.Grasshopper | 25 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Grasshopper |
| Comida | Geleia de Frutas | Base.JamFruit | 550 | -30 |  |  |  | -10 |  |  |  |  |  | NoExplicit | 0,2 | Item_JamFruit |
| Comida | Geleia de Laranja | Base.JamMarmalade | 550 | -30 |  |  |  | -10 |  |  |  |  |  | NoExplicit | 0,2 | Item_JamMarmalade |
| Comida | Gengibre | Base.GingerRoot | 46 | -5 |  | 6 | 10 |  |  |  |  |  |  |  | 0,1 | Item_RootGinger |
| Comida | Gengibre (em Conserva) | Base.GingerPickled | 23 | -5 |  | 14 | 21 |  |  |  |  |  |  | NoExplicit | 0,1 | Item_GingerPickled |
| Comida | Girino | Base.Tadpole | 90 | -1 |  | 2 | 4 | 20 |  | sim | 5 | 25 | sim |  | 0,1 | Item_frog_tadpole |
| Comida | Glacê | Base.Icing | 110 | -10 |  | 4 | 8 | -10 |  |  |  |  |  | NoExplicit | 0,1 | Item_Icing |
| Comida | Globos de Neve | Base.SnoGlobes | 200 | -10 |  |  |  | -10 |  |  |  |  |  |  | 0,2 | Item_Snackcake_SnoSpheres |
| Comida | Gotas de Chocolate | Base.ChocolateChips | 50 | -6 |  |  |  |  |  |  |  |  |  | Chocolate | 0,1 | Item_ChocolateChips |
| Comida | Grama Cortada | Base.GrassTuft |  | -7 |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_Grasstuft |
| Comida | Grilo | Base.Cricket | 20 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Cricket |
| Comida | Grão-de-Bico (Seco) | Base.DriedChickpeas | 2851 | -60 |  |  |  |  |  |  |  |  |  | Bean | 2 | Item_DriedChickpeas |
| Comida | Grãos de Café Cobertos com Chocolate | Base.ChocolateCoveredCoffeeBeans | 40 | -5 |  |  |  | -10 |  |  |  |  |  | NoExplicit | 0,1 | Item_ChocolateCoveredCoffeeBeans |
| Comida | Grãos de Soja (Secos) | Base.SoybeansSeed | 5 | -1 |  |  |  |  |  |  |  |  |  | Bean | 0,02 | Item_DriedSoyBeans |
| Comida | Guacamole | Base.Guacamole | 182 | -8 |  | 4 | 8 |  |  |  |  |  |  | NoExplicit | 0,1 | Item_Guacamole |
| Comida | Hambúrguer | Base.Burger | 440 | -25 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_Burger |
| Comida | Hambúrguer | Base.BurgerRecipe | 440 | -20 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_Burger |
| Comida | Hambúrguer de Carne | Base.MeatPatty | 612 | -40 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Beef | 0,3 | Item_MeatPatty |
| Comida | Hi His | Base.HiHis | 200 | -10 |  |  |  | -10 |  |  |  |  |  |  | 0,2 | Item_Snackcake_HiHis |
| Comida | Hortelã | Base.MintHerb | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_Mint |
| Comida | Hortelã (Seca) | Base.MintHerbDried | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_Mint |
| Comida | HotDrinkCopper | Base.HotDrinkCopper |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_Mug_Copper_Coffee |
| Comida | HotDrinkGold | Base.HotDrinkGold |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_Mug_Gold_Coffee |
| Comida | HotDrinkMetal | Base.HotDrinkMetal |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_Mug_Forged_Coffee |
| Comida | HotDrinkSilver | Base.HotDrinkSilver |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_Mug_Metal_Coffee |
| Comida | HotDrinkTumbler | Base.HotDrinkTumbler |  |  | -20 |  |  | -10 |  | sim | 10 | 50 |  |  | 0,5 | Item_GlassTumbler_Coffee |
| Comida | Iogurte | Base.Yoghurt | 30 | -10 |  | 10 | 15 |  |  |  |  |  |  | NoExplicit | 0,3 | Item_Yoghurt |
| Comida | Joaninha | Base.Ladybug | 1,5 | -1 |  | 14 | 21 | 20 |  |  |  |  |  |  | 0,01 | Item_Insect_Ladybug |
| Comida | Jujubas | Base.JellyBeans | 40 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_JellyBeans |
| Comida | Jujubas | Base.Jujubes | 40 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_Jujujubes |
| Comida | Ketchup | Base.Ketchup | 1480 | -20 |  |  |  | 30 |  |  |  |  |  | NoExplicit | 0,2 | Item_Ketchup |
| Comida | Lagarta | Base.AmericanLadyCaterpillar | 27 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Insect_AmericanLadyCaterpillar |
| Comida | Lagarta | Base.BandedWoolyBearCaterpillar | 27 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Insect_BandedWoolyBearCaterpillar |
| Comida | Lagarta | Base.MonarchCaterpillar | 27 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Insect_MonarchrCaterpillar |
| Comida | Lagarta | Base.SawflyLarva | 27 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Insect_SawflyLarva |
| Comida | Lagarta | Base.SilkMothCaterpillar | 27 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Insect_SilkMothCaterpillar |
| Comida | Lagarta | Base.SwallowtailCaterpillar | 27 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,1 | Item_Insect_SwallowtailCaterpillar |
| Comida | Lagosta | Base.Lobster | 120 | -40 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Seafood | 0,4 | Item_Lobster |
| Comida | Lagostim | Base.Crayfish | 40 | -10 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Seafood | 0,2 | Item_Crayfish |
| Comida | Laranja | Base.Orange | 65 | -12 | -8 | 6 | 9 |  |  |  |  |  |  | Fruits | 0,2 | Item_Orange |
| Comida | Larvas | Base.Maggots | 1,5 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,01 | Item_Insect_Maggots |
| Comida | Lata Amassada de Alimento sem Rótulo | Base.DentedCan |  |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedUnlabeled_Gross |
| Comida | Lata de Abacaxi | Base.CannedPineapple | 250 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedPineapple |
| Comida | Lata de Abacaxi (Aberta) | Base.CannedPineappleOpen | 250 | -15 |  | 5 | 7 | -10 |  |  |  |  |  | Fruits | 0,8 | Item_CannedPineappleOpen |
| Comida | Lata de Alimento sem Rótulo | Base.MysteryCan |  |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedUnlabeled |
| Comida | Lata de Atum | Base.TunaTin | 370 |  |  |  |  |  |  |  |  |  |  |  | 0,3 | Item_Tuna |
| Comida | Lata de Atum (Aberta) | Base.TunaTinOpen | 370 | -18 |  | 2 | 4 |  |  | sim | 10 | 30 |  | Fish | 0,3 | Item_TunaOpen |
| Comida | Lata de Aveia | Base.OatsRaw | 1500 | -50 |  | 180 | 365 |  |  |  |  |  |  |  | 0,8 | Item_OatsRaw |
| Comida | Lata de Batata | Base.CannedPotato2 | 175 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedPotato |
| Comida | Lata de Batata (Aberta) | Base.CannedPotatoOpen | 175 | -18 | -7 | 2 | 4 |  |  | sim | 10 | 30 |  | Vegetables | 0,8 | Item_CannedPotatoOpen |
| Comida | Lata de Bebida de Frutas | Base.CannedFruitBeverage | 250 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedJuice |
| Comida | Lata de Bebida de Frutas (Aberta) | Base.CannedFruitBeverageOpen | 250 | -15 | -85 | 5 | 7 | -10 |  |  |  |  |  | Juice | 0,8 | Item_CannedJuice_Open |
| Comida | Lata de Carne Bovina em Conserva | Base.CannedCornedBeef | 720 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedCornedBeef |
| Comida | Lata de Carne Bovina em Conserva (Aberta) | Base.CannedCornedBeefOpen | 720 | -24 |  | 2 | 4 |  |  | sim | 10 | 30 |  | Beef | 0,8 | Item_CannedCornedBeefOpen |
| Comida | Lata de Caviar | Base.Caviar | 150 | -10 |  | 3 | 5 | -20 |  |  |  |  |  | Roe | 0,2 | Item_Caviar |
| Comida | Lata de Cenouras | Base.CannedCarrots2 | 10,5 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedCarrots |
| Comida | Lata de Cenouras (Aberta) | Base.CannedCarrotsOpen | 10,5 | -12 | -4 | 2 | 4 |  |  | sim | 10 | 30 |  | Vegetables | 0,8 | Item_CannedCarrotsOpen |
| Comida | Lata de Chili | Base.CannedChili | 260 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedChili |
| Comida | Lata de Chili (Aberta) | Base.CannedChiliOpen | 260 | -16 |  | 3 | 5 |  |  | sim | 10 | 30 |  | Meat | 0,8 | Item_CannedChiliOpen |
| Comida | Lata de Coquetel de Frutas | Base.CannedFruitCocktail | 250 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedFruitCocktail |
| Comida | Lata de Coquetel de Frutas (Aberta) | Base.CannedFruitCocktailOpen | 250 | -15 |  | 5 | 7 | -10 |  |  |  |  |  | Fruits | 0,8 | Item_CannedFruitCocktailOpen |
| Comida | Lata de Ervilhas | Base.CannedPeas | 280 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedPeas |
| Comida | Lata de Ervilhas (Aberta) | Base.CannedPeasOpen | 280 | -16 | -3 | 2 | 4 |  |  | sim | 10 | 30 |  | Vegetables | 0,8 | Item_CannedPeasOpen |
| Comida | Lata de Espaguete à Bolonhesa | Base.CannedBolognese | 540 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedBolognese |
| Comida | Lata de Espaguete à Bolonhesa (Aberta) | Base.CannedBologneseOpen | 540 | -24 |  | 3 | 5 |  |  | sim | 10 | 30 |  | Meat | 0,8 | Item_CannedBologneseOpen |
| Comida | Lata de Feijão | Base.TinnedBeans | 170 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_Beans |
| Comida | Lata de Feijão (Aberta) | Base.OpenBeans | 170 | -24 |  | 2 | 4 | 10 |  | sim | 10 | 30 |  | Bean | 0,8 | Item_BeansOpen |
| Comida | Lata de Leite Condensado | Base.CannedMilk | 472 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedCondensedMilk |
| Comida | Lata de Leite Condensado (Aberta) | Base.CannedMilkOpen | 472 | -10 | -10 | 4 | 7 |  |  |  |  |  |  | Milk | 0,8 | Item_CannedCondensedMilk_Open |
| Comida | Lata de Milho | Base.CannedCorn | 315 |  |  |  |  |  |  | sim | 10 | 30 |  |  | 0,8 | Item_CannedCorn |
| Comida | Lata de Milho (Aberta) | Base.CannedCornOpen | 315 | -16 | -4 | 2 | 4 |  |  | sim | 10 | 30 |  | Vegetables | 0,8 | Item_CannedCornOpen |
| Comida | Lata de Pêssegos | Base.CannedPeaches | 250 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedPeaches |
| Comida | Lata de Pêssegos (Aberta) | Base.CannedPeachesOpen | 250 | -15 |  | 5 | 7 | -10 |  |  |  |  |  | Fruits | 0,8 | Item_CannedPeachesOpen |
| Comida | Lata de Ração para Cães | Base.Dogfood | 498 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_Dogfood |
| Comida | Lata de Ração para Cães (Aberta) | Base.DogfoodOpen | 498 | -30 |  | 5 | 7 | 50 |  | sim | 10 | 30 |  | DogFood | 0,8 | Item_DogfoodOpen |
| Comida | Lata de Sardinhas | Base.CannedSardines | 150 |  |  |  |  |  |  |  |  |  |  |  | 0,3 | Item_CannedSardines |
| Comida | Lata de Sardinhas (Aberta) | Base.CannedSardinesOpen | 150 | -14 |  | 2 | 4 |  |  | sim | 10 | 30 |  | Fish | 0,3 | Item_CannedSardinesOpen |
| Comida | Lata de Sopa de Cogumelos | Base.CannedMushroomSoup | 160 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedMushroomSoup |
| Comida | Lata de Sopa de Cogumelos (Aberta) | Base.CannedMushroomSoupOpen | 160 | -10 | -4 | 2 | 4 |  |  | sim | 10 | 30 |  | Mushroom | 0,8 | Item_CannedMushroomSoupOpen |
| Comida | Lata de Sopa de Legumes | Base.TinnedSoup | 125 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_Soup |
| Comida | Lata de Sopa de Legumes (Aberta) | Base.TinnedSoupOpen | 125 | -25 | -4 | 2 | 4 |  |  | sim | 10 | 30 |  | Vegetables | 0,8 | Item_SoupOpen |
| Comida | Lata de Tomate | Base.CannedTomato2 | 90 |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedTomato |
| Comida | Lata de Tomate (Aberta) | Base.CannedTomatoOpen | 90 | -12 | -8 | 2 | 4 |  |  | sim | 10 | 30 |  | Vegetables | 0,8 | Item_CannedTomatoOpen |
| Comida | Lata de Água de Emergência | Base.WaterRationCan |  |  |  |  |  |  |  |  |  |  |  |  | 0,8 | Item_CannedWater |
| Comida | Lavanda | Base.Lavender | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_Bouquet_Lavender |
| Comida | Legumes Embalados | Base.MixedVegetables | 271 | -20 | -5 | 3 | 5 |  |  |  |  |  |  | Vegetables | 0,6 | Item_Frozen_MixedVegetables |
| Comida | Legumes Salteados | Base.GriddlePanFriedVegetables | 190 | -10 |  | 3 | 5 |  |  |  |  |  |  |  | 1,5 | Item_PanFull |
| Comida | Legumes Salteados | Base.PanFriedVegetables | 516 | -10 |  | 3 | 5 |  |  |  |  |  |  |  | 1,5 | Item_PanFull |
| Comida | Legumes Salteados | Base.PanFriedVegetablesForged | 516 | -10 |  | 3 | 5 |  |  |  |  |  |  |  | 1 | Item_FryingPan_Forged_Stirfry |
| Comida | Lentilhas (Secas) | Base.DriedLentils | 3000 | -60 |  |  |  |  |  |  |  |  |  | Vegetables | 2 | Item_DriedLentils |
| Comida | Lesma | Base.Slug | 90 | -1 |  | 4 | 8 | 20 |  | sim | 5 | 25 | sim | Insect | 0,1 | Item_Slug1 |
| Comida | Lesma | Base.Slug2 | 90 | -1 |  | 4 | 8 | 20 |  | sim | 5 | 25 | sim | Insect | 0,1 | Item_Slug2 |
| Comida | Limão | Base.Lime | 17 | -10 | -5 | 7 | 9 |  |  |  |  |  |  | Citrus | 0,2 | Item_Lime |
| Comida | Limão Siciliano | Base.Lemon | 17 | -10 | -5 | 7 | 9 |  |  |  |  |  |  | Citrus | 0,2 | Item_Lemon |
| Comida | Linguiça | Base.Sausage | 180 | -20 |  | 2 | 4 |  |  | sim | 50 | 70 | sim | Sausage | 0,1 | Item_Sausage |
| Comida | Lula | Base.Squid | 205 | -30 |  | 2 | 4 |  |  |  |  |  |  | Seafood | 0,2 | Item_Squid |
| Comida | Lámen Instantâneo Seco | Base.Ramen | 52 | -10 | 40 | 365 | 730 | 20 |  |  |  |  |  | Pasta | 0,2 | Item_Ramen |
| Comida | Lúcio-almiscarado | Base.Muskellunge | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_Muskellunge |
| Comida | Lúpulo | Base.Hops |  |  |  | 7 | 14 |  |  |  |  |  |  |  | 0,3 | Item_Hops |
| Comida | Lúpulo (Seco) | Base.HopsDried |  |  |  |  |  |  |  |  |  |  |  |  | 0,3 | Item_Hops_Dried |
| Comida | Macarrão | Base.Macaroni | 3360 | -60 | 60 |  |  | 40 |  |  |  |  |  | Pasta | 2 | Item_Macaroni |
| Comida | Macarrão | Base.Pasta | 3360 | -60 | 60 |  |  | 40 |  |  |  |  |  | Pasta | 2 | Item_SpagettiRaw |
| Comida | Macarrão | Base.PastaPan | 560 | -10 |  | 4 | 7 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_SaucepanFilled |
| Comida | Macarrão | Base.PastaPanCopper | 560 | -10 |  | 4 | 7 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_CopperPot_Pasta |
| Comida | Macarrão | Base.PastaPot | 560 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_PotFull |
| Comida | Macarrão | Base.PastaPotForged | 560 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_Pot_Forged_Pasta |
| Comida | Macarrão com Queijo | Base.Macandcheese | 690 |  |  | 180 | 365 |  |  |  |  |  |  |  | 0,5 | Item_Macandcheese |
| Comida | Maionese | Base.MayonnaiseFull | 3000 | -30 |  | 10 | 13 | 5 | 10 |  |  |  |  | NoExplicit | 0,5 | Item_TZ_MayonnaiseFull |
| Comida | Maki | Base.Maki | 12 | -10 |  | 2 | 4 | -20 |  |  |  |  |  |  | 0,1 | Item_Maki |
| Comida | Manga | Base.Mango | 252 | -20 | -13 | 6 | 14 |  |  |  |  |  |  | Fruits | 0,3 | Item_Mango |
| Comida | Manjericão | Base.Basil | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbBasil |
| Comida | Manjericão (Seco) | Base.BasilDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Manjericão (Seco) | Base.Seasoning_Basil | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Basil |
| Comida | Manteiga | Base.Butter | 3200 | -24 |  |  |  | 20 |  |  |  |  |  |  | 0,3 | Item_Butter |
| Comida | Manteiga de Amendoim | Base.PeanutButter | 2660 | -25 |  |  |  | -15 |  |  |  |  |  | NoExplicit | 0,3 | Item_PeanutButter |
| Comida | Margarina | Base.Margarine | 3255 | -24 |  |  |  | 20 |  |  |  |  |  | NoExplicit | 0,3 | Item_Margerine |
| Comida | Marshmallows | Base.Marshmallows | 30 | -5 |  |  |  | -5 |  | sim | 5 | 10 |  | NoExplicit | 0,1 | Item_Marshmallows |
| Comida | Massa | Base.Dough | 532 | -15 | 20 | 3 | 6 | -20 |  | sim | 40 | 80 | sim |  | 0,3 | Item_Dough |
| Comida | Maçã | Base.Apple | 95 | -16 | -7 | 5 | 8 |  |  |  |  |  |  | Fruits | 0,2 | Item_Apple |
| Comida | Maçã do Amor | Base.CandiedApple | 250 | -18 | -4 | 5 | 8 | -10 |  |  |  |  |  | Candy | 0,2 | Item_CandiedApple |
| Comida | Mel | Base.Honey | 660 | -20 |  |  |  |  |  |  |  |  |  |  | 0,4 | Item_Honeybottle |
| Comida | Melancia | Base.Watermelon | 1355 | -60 | -140 | 6 | 8 |  |  |  |  |  |  | Fruits | 3 | Item_Watermelon |
| Comida | Mexilhões | Base.Mussels | 15 | -5 |  | 2 | 4 |  |  | sim | 10 | 25 |  |  | 0,1 | Item_Mussels |
| Comida | Milho | Base.Corn | 88 | -14 | -4 | 5 | 8 | 5 |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Corn |
| Comida | Milho Doce | Base.CandyCorn | 32 | -10 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_CandyCorn |
| Comida | Milho Embalado | Base.CornFrozen | 396 | -20 | -5 | 3 | 5 |  |  |  |  |  |  | Vegetables | 0,6 | Item_Frozen_Corn |
| Comida | Minhoca | Base.Worm | 3 | -1 |  | 4 | 8 | 20 |  | sim | 5 | 25 |  | Insect | 0,01 | Item_Worm |
| Comida | Minhocas de Goma | Base.GummyWorms | 40 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_GummyWorms |
| Comida | Molho Barbecue | Base.BBQSauce | 980 | -20 |  |  |  | 30 |  |  |  |  |  | NoExplicit | 0,2 | Item_BBQSauce |
| Comida | Molho Marinara | Base.Marinara | 350 | -10 |  |  |  |  |  |  |  |  |  | NoExplicit | 0,2 | Item_Marinarai |
| Comida | Molho Picante | Base.Hotsauce | 430 | -16 |  |  |  | 20 |  |  |  |  |  | NoExplicit | 0,2 | Item_Hotsauce |
| Comida | Molho Ranch | Base.Dip_Ranch | 867 | -16 |  | 60 | 75 |  |  |  |  |  |  | NoExplicit | 0,2 | Item_Dip_Ranch |
| Comida | Molho Remoulade | Base.RemouladeFull | 150 | -10 |  | 8 | 11 | 5 | 10 |  |  |  |  | NoExplicit | 0,5 | Item_TZ_RemouladeFull |
| Comida | Molho Shoyu | Base.Soysauce | 20 | -10 | 40 |  |  | 50 |  |  |  |  |  | NoExplicit | 0,2 | Item_Soysauce |
| Comida | Molho de Carne | Base.Gravy | 79 | -8 |  | 4 | 7 |  |  |  |  |  |  | NoExplicit | 0,2 | Item_Gravy |
| Comida | Morangos | Base.Strewberrie | 4 | -5 | -1 | 2 | 5 | -10 |  |  |  |  |  | Berry | 0,1 | Item_BerryStraw |
| Comida | Mortadela | Base.Baloney | 200 | -30 |  | 2 | 4 |  |  |  |  |  |  | Sausage | 0,2 | Item_Baloney |
| Comida | Mostarda | Base.Mustard | 510 | -20 |  |  |  | 30 |  |  |  |  |  | NoExplicit | 0,2 | Item_Mustard |
| Comida | Muffin | Base.MuffinGeneric | 120 | -7 |  | 5 | 8 | -10 |  |  |  |  |  |  | 0,1 | Item_MuffinGeneric |
| Comida | Muffin de Frutas | Base.MuffinFruit | 120 | -7 |  | 5 | 8 | -10 |  |  |  |  |  |  | 0,1 | Item_MuffinFruit |
| Comida | Muffins Simples | Base.BakingTray_Muffin | 520 | -30 |  | 3 | 10 |  |  | sim | 30 | 60 |  |  | 1,5 | Item_Muffintray_Batter |
| Comida | Muffins Simples | Base.BakingTray_Muffin_Recipe | 520 | -30 |  | 3 | 10 |  |  | sim | 30 | 60 |  |  | 1,5 | Item_Muffintray_Batter |
| Comida | Nabo | Base.Turnip | 70 | -18 | -7 | 28 | 280 |  |  | sim | 30 | 60 |  | Vegetables | 0,2 | Item_Turnip |
| Comida | Nabo-daikon | Base.Daikon | 54 | -12 | -5 | 5 | 8 |  |  |  |  |  |  | Vegetables | 0,2 | Item_Daikon |
| Comida | Nuggets de Frango | Base.ChickenNuggets | 230 | -10 |  | 3 | 5 |  |  | sim | 20 | 40 |  | Poultry | 0,2 | Item_ChickenNuggets |
| Comida | Omelete | Base.EggOmelette | 120 | -20 |  | 3 | 6 |  |  |  |  |  |  | Egg | 0,1 | Item_EggOmelette |
| Comida | Omelete | Base.OmeletteRecipe | 123 | -14 |  | 3 | 6 |  |  | sim | 10 | 30 | sim | Egg | 0,5 | Item_PanFull |
| Comida | Omelete | Base.OmeletteRecipeForged | 123 | -14 |  | 3 | 6 |  |  | sim | 10 | 30 | sim | Egg | 0,5 | Item_FryingPan_Forged_Eggs |
| Comida | Onigiri | Base.Onigiri | 25 | -12 |  | 2 | 4 | -20 |  |  |  |  |  |  | 0,1 | Item_Onigiri |
| Comida | Orégano | Base.Oregano | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbOregano |
| Comida | Orégano (Seco) | Base.OreganoDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Orégano (Seco) | Base.Seasoning_Oregano | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Oregano |
| Comida | Ostras | Base.Oysters | 15 | -5 |  | 2 | 4 |  |  | sim | 10 | 25 |  | Seafood | 0,1 | Item_Oysters |
| Comida | Ostras (Fritas) | Base.OystersFried | 25 | -6 |  | 4 | 7 |  |  |  |  |  |  | Seafood | 0,1 | Item_OystersFried |
| Comida | Ovas de Peixe | Base.FishRoe | 63 | -10 |  | 14 | 21 |  |  |  |  |  |  | Roe | 0,1 | Item_FishRoe |
| Comida | Ovo | Base.Egg | 63 | -7 |  | 14 | 21 |  |  | sim | 4 | 20 | sim | Egg | 0,1 | Item_Egg |
| Comida | Ovo (Cozido) | Base.EggBoiled | 63 | -10 |  | 3 | 6 |  |  |  |  |  |  | Egg | 0,1 | Item_EggBoiled |
| Comida | Ovo (Mexido) | Base.EggScrambled | 120 | -20 |  | 3 | 6 |  |  |  |  |  |  | Egg | 0,1 | Item_EggScrambled |
| Comida | Ovo (Pochê) | Base.EggPoached | 63 | -10 |  | 3 | 6 |  |  |  |  |  |  | Egg | 0,1 | Item_EggPoached |
| Comida | Ovo de Peru | Base.TurkeyEgg | 71 | -10 |  | 14 | 21 |  |  | sim | 4 | 20 | sim | Egg | 0,1 | Item_Egg_Turkey |
| Comida | Ovos de Ave Silvestre | Base.WildEggs | 63 | -7 |  | 14 | 21 |  |  | sim | 4 | 20 | sim | Egg | 0,1 | Item_WildEggs |
| Comida | Pacote de Doces | Base.CandyPackage | 500 |  |  |  |  |  |  |  |  |  |  |  | 0,6 | Item_CandyPackagei |
| Comida | Pacote de Pães de Cachorro-quente | Base.BunsHotdog | 532 |  |  | 3 | 6 |  |  |  |  |  |  |  | 0,3 | Item_BunsHotdog |
| Comida | Pacote de Pães de Hambúrguer | Base.BunsHamburger | 708 |  |  | 3 | 6 |  |  |  |  |  |  |  | 0,4 | Item_BunsHamburger |
| Comida | Pacote de Salsichas | Base.HotdogPack | 270 |  |  | 3 | 6 |  |  |  |  |  |  |  | 0,6 | Item_Hotdog |
| Comida | Palito de Carne Desidratada | Base.DehydratedMeatStick | 100 | -10 |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_DehydratedMeatStick |
| Comida | Palitos de Peixe | Base.FishFingers | 230 | -10 |  | 3 | 5 |  |  | sim | 20 | 40 |  | Fish | 0,2 | Item_FishFingers |
| Comida | Panela com Arroz | Base.WaterPotForgedRice | 480 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  | Rice | 3 | Item_Pot_Forged_Rice |
| Comida | Panela com Arroz | Base.WaterPotRice | 480 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  | Rice | 3 | Item_Pot_Water |
| Comida | Panela com Cabo de Cobre com Arroz | Base.WaterSaucepanRiceCopper | 480 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  | Rice | 3 | Item_CopperPot_Pasta |
| Comida | Panela com Cabo e Arroz | Base.WaterSaucepanRice | 480 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  | Rice | 3 | Item_SaucepanFilled |
| Comida | Panela com Cabo e Macarrão | Base.WaterSaucepanPasta | 560 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_SaucepanFilled |
| Comida | Panela com Macarrão | Base.WaterPotForgedPasta | 560 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_Pot_Forged_Pasta |
| Comida | Panela com Macarrão | Base.WaterPotPasta | 560 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_Pot_Water |
| Comida | Panela de Cobre com Cabo e Macarrão | Base.WaterSaucepanPastaCopper | 560 | -10 |  | 3 | 6 | 20 |  | sim | 20 | 50 |  |  | 3 | Item_CopperPot_Pasta |
| Comida | Panela de Ensopado | Base.PotForgedStew | 310 | -40 | -40 | 3 | 5 | -20 |  | sim | 70 | 140 |  |  | 3 | Item_Pot_Forged_Stew |
| Comida | Panela de Ensopado | Base.PotOfStew | 310 | -40 | -40 | 3 | 5 | -20 |  | sim | 70 | 140 |  |  | 3 | Item_PotFull |
| Comida | Panela de Sopa | Base.PotForgedSoupRecipe | 202 | -40 | -40 | 3 | 5 | -20 |  | sim | 50 | 100 |  |  | 3 | Item_Pot_Forged_Soup |
| Comida | Panela de Sopa | Base.PotOfSoup | 202 | -30 | -30 | 3 | 5 | -20 |  | sim | 50 | 100 |  |  | 3 | Item_PotFull |
| Comida | Panela de Sopa | Base.PotOfSoupRecipe | 202 | -40 | -40 | 3 | 5 | -20 |  | sim | 50 | 100 |  |  | 3 | Item_PotFull |
| Comida | Panquecas | Base.Pancakes | 210 | -16 |  | 3 | 5 | -10 |  | sim | 0 | 20 |  |  | 0,3 | Item_Pancakes |
| Comida | Panquecas | Base.PancakesCraft | 210 | -20 |  | 3 | 5 | 10 |  | sim | 10 | 30 |  |  | 0,3 | Item_Pancakes |
| Comida | Panquecas | Base.PancakesRecipe | 210 | -20 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_PancakesFruit |
| Comida | Panquecas de Batata | Base.PotatoPancakes | 268 | -15 |  | 3 | 7 |  |  |  |  |  |  |  | 0,1 | Item_PotatoPancakes |
| Comida | Papel de Arroz | Base.RicePaper | 10 | -4 |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_RicePaper |
| Comida | Pedaços de Abóbora | Base.PumpkinSmashed | 80 | -8 |  | 14 | 28 | 2 |  | sim | 10 | 30 |  | NoExplicit | 0,2 | Item_Pumpkin_Smashed |
| Comida | Pedaços de Bacon | Base.BaconBits | 10 | -1 |  | 3 | 5 |  |  | sim | 15 | 30 | sim | Bacon | 0,03 | Item_TZ_BaconBits |
| Comida | Pedaços de Melancia | Base.WatermelonSmashed | 271 | -12 | -25 | 2 | 3 |  |  |  |  |  |  | Fruits | 0,6 | Item_WatermelonSmashed |
| Comida | Peixe (Frito) | Base.FishFried | 210 | -30 |  | 4 | 7 |  |  |  |  |  |  | Fish | 0,2 | Item_FishFried |
| Comida | Peixe-espátula | Base.Paddlefish | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_Paddlefish |
| Comida | Peixe-isca Pequeno | Base.BaitFish | 30 | -3 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,1 | Item_FishMinnow |
| Comida | Peixe-jacaré | Base.AligatorGar | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_GarAlligator |
| Comida | Pepino | Base.Cucumber | 33 | -10 | -10 | 6 | 14 |  |  |  |  |  |  | Vegetables | 0,3 | Item_Cucumber |
| Comida | Pepperoni | Base.Pepperoni | 180 | -20 |  | 15 | 30 |  |  |  |  |  |  | Sausage | 0,1 | Item_Pepperoni |
| Comida | Pera | Base.Pear | 75 | -16 | -7 | 5 | 8 |  |  |  |  |  |  | Fruits | 0,2 | Item_Pear |
| Comida | Perca-amarela | Base.YellowPerch | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_PerchYellow |
| Comida | Perca-sol-de-orelha-vermelha | Base.RedearSunfish | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_SunfishRedear |
| Comida | Perca-sol-verde | Base.GreenSunfish | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_SunfishGreen |
| Comida | Perna de Peru | Base.TurkeyLegs | 230 | -42 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 0,3 | Item_TurkeyLeg |
| Comida | Peru (Inteiro) | Base.TurkeyWhole | 1821 | -224 |  | 2 | 4 |  |  | sim | 30 | 60 | sim | Poultry | 1,3 | Item_TurkeyWhole |
| Comida | Petiscos para Gatos | Base.CatTreats | 70 | -5 |  | 365 | 547 | 20 |  |  |  |  |  | NoExplicit | 0,1 | Item_CatTreats |
| Comida | Picles | Base.Pickles | 5 | -6 |  |  |  |  |  |  |  |  |  | NoExplicit | 0,1 | Item_Pickles |
| Comida | Picolé | Base.Popsicle | 80 | -15 |  | 1 | 2 | -10 |  |  |  |  |  |  | 0,2 | Item_Popsicle |
| Comida | Picolé (Derretido) | Base.Popsicle_Melted | 80 | -15 |  | 2 | 3 |  |  |  |  |  |  |  | 0,2 | Item_Puddle_Generic |
| Comida | Picolé Fudgee Pop | Base.FudgeePop | 100 | -15 |  | 1 | 2 | -10 |  |  |  |  |  |  | 0,2 | Item_FudgeePop |
| Comida | Picão-verde | Base.Walleye | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_Walleye |
| Comida | Pierogis | Base.Perogies | 160 | -7 |  | 3 | 7 |  |  |  |  |  |  |  | 0,1 | Item_Perogies |
| Comida | Pimenta | Base.Pepper |  | -10 | 20 |  |  | 20 |  |  |  |  |  | NoExplicit | 0,2 | Item_Pepper |
| Comida | Pimenta Habanero | Base.PepperHabanero | 15 | -2 |  | 5 | 8 |  |  | sim | 10 | 30 |  | HotPepper | 0,1 | Item_PepperHabanero |
| Comida | Pimenta Habanero (Seca) | Base.PepperHabaneroDried | 15 | -1 |  |  |  |  |  |  |  |  |  | HotPepper | 0,1 | Item_PepperHabanero_Dried |
| Comida | Pimenta Jalapeño | Base.PepperJalapeno | 15 | -2 |  | 5 | 8 |  |  | sim | 10 | 30 |  | HotPepper | 0,1 | Item_PepperJalapeno |
| Comida | Pimenta Jalapeño (Seca) | Base.PepperJalapenoDried | 15 | -1 |  |  |  |  |  |  |  |  |  | HotPepper | 0,1 | Item_PepperJalapeno_Dried |
| Comida | Pimentão | Base.BellPepper | 30 | -8 | -2 | 5 | 8 |  |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_BellPepper |
| Comida | Piolho-de-cobra | Base.Millipede | 60 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 | sim | Insect | 0,1 | Item_Insect_Millipede1 |
| Comida | Piolho-de-cobra | Base.Millipede2 | 60 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 | sim | Insect | 0,1 | Item_Insect_Millipede2 |
| Comida | Pipoca de Micro-ondas | Base.Popcorn | 120 | -10 | 10 |  |  |  |  | sim | 5 | 10 |  |  | 0,3 | Item_Popcorn |
| Comida | Pirulito | Base.Lollipop | 40 | -5 |  |  |  | -10 |  |  |  |  |  |  | 0,1 | Item_Lollipop |
| Comida | Pirulito de Açúcar Cristalizado | Base.RockCandy | 40 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_RockCandy |
| Comida | Pizza | Base.PizzaRecipe | 1529 | -80 |  | 3 | 5 | 10 |  | sim | 20 | 50 |  |  | 1,5 | Item_PizzaWhole |
| Comida | Pizza | Base.PizzaWhole | 5940 | -150 |  | 3 | 5 | -10 |  |  |  |  |  |  | 1,8 | Item_PizzaWhole |
| Comida | Plonkies | Base.Plonkies | 200 | -10 |  |  |  | -10 |  |  |  |  |  |  | 0,2 | Item_Snackcake_Plonkies |
| Comida | Polpa de Beterraba Doce | Base.SugarBeetPulpPot | 216 | -45 |  | 3 | 6 | 30 |  | sim | 120 | 150 |  |  | 3 | Item_PotFull |
| Comida | Pote Aberto de Ovas de Peixe | Base.CannedRoe_Open | 150 | -10 |  | 3 | 5 | -20 |  |  |  |  |  | Roe | 0,8 | Item_Jar_Roe |
| Comida | Pote de Alho-poró | Base.CannedLeek | 216 | -48 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarWhite |
| Comida | Pote de Alho-poró (Aberto) | Base.CannedLeek_Open | 216 | -48 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarWhite |
| Comida | Pote de Batatas | Base.CannedPotato | 210 | -48 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarWhite |
| Comida | Pote de Batatas (Aberto) | Base.CannedPotato_Open | 210 | -48 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarWhite |
| Comida | Pote de Berinjelas | Base.CannedEggplant | 342 | -48 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JamPurple |
| Comida | Pote de Berinjelas (Aberto) | Base.CannedEggplant_Open | 342 | -48 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JamPurple |
| Comida | Pote de Brócolis | Base.CannedBroccoli | 55 | -45 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarGreen |
| Comida | Pote de Brócolis (Aberto) | Base.CannedBroccoli_Open | 55 | -45 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarGreen |
| Comida | Pote de Cenouras | Base.CannedCarrots | 125 | -40 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarBrown |
| Comida | Pote de Cenouras (Aberto) | Base.CannedCarrots_Open | 125 | -40 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarBrown |
| Comida | Pote de Ovas de Peixe | Base.CannedRoe | 56 | -48 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_Jar_Roe |
| Comida | Pote de Pimentões | Base.CannedBellPepper | 180 | -48 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarBrown |
| Comida | Pote de Pimentões (Aberto) | Base.CannedBellPepper_Open | 180 | -48 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarBrown |
| Comida | Pote de Rabanetes | Base.CannedRedRadish | 15 | -45 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarBrown |
| Comida | Pote de Rabanetes (Aberto) | Base.CannedRedRadish_Open | 15 | -45 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarBrown |
| Comida | Pote de Repolho | Base.CannedCabbage | 360 | -48 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarGreen |
| Comida | Pote de Repolho (Aberto) | Base.CannedCabbage_Open | 360 | -48 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarGreen |
| Comida | Pote de Tomates | Base.CannedTomato | 56 | -48 |  | 30 | 60 |  |  | sim | 60 | 120 |  |  | 0,8 | Item_JarBrown |
| Comida | Pote de Tomates (Aberto) | Base.CannedTomato_Open | 56 | -48 |  | 2 | 4 |  |  |  |  |  |  | Vegetables | 0,8 | Item_JarBrown |
| Comida | Preparo de Bolo | Base.CakePrep | 800 | -30 |  | 4 | 9 | -20 |  | sim | 40 | 110 |  |  | 0,5 | Item_Cake |
| Comida | Preparo de Torta | Base.PiePrep | 189 | -15 |  | 4 | 7 | 10 |  |  |  |  |  |  | 0,5 | Item_PieWhole |
| Comida | Presunto | Base.Ham | 1560 | -60 |  | 5 | 10 |  |  | sim | 20 | 40 |  | Meat | 1 | Item_Ham |
| Comida | Pretzels | Base.Pretzel | 80 | -5 |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_Pretzel |
| Comida | Pássaro Morto | Base.DeadBird | 161 | -15 |  | 8 | 12 | 20 |  | sim | 25 | 60 | sim |  | 0,1 | Item_BirdDead |
| Comida | Pãezinhos | Base.Muffintray_Biscuit | 960 | -23 |  | 3 | 5 |  |  | sim | 30 | 60 |  |  | 1,5 | Item_Muffintray_Batter |
| Comida | Pão | Base.Bread | 532 | -30 |  | 3 | 6 |  |  |  |  |  |  | Bread | 0,3 | Item_Bread |
| Comida | Pão | Base.BreadDough | 532 | -24 | 15 | 3 | 6 | 10 |  | sim | 20 | 50 |  |  | 0,3 | Item_Dough |
| Comida | Pão Cozido no Vapor com Carne | Base.MeatSteamBun | 35 | -15 |  | 2 | 4 |  |  |  |  |  |  |  | 0,1 | Item_MeatSteamBun |
| Comida | Pão de Cachorro-quente | Base.BunsHotdog_single | 177 | -10 |  | 3 | 6 |  |  |  |  |  |  | Bread | 0,1 | Item_BunsHotdog_single |
| Comida | Pão de Chocolate | Base.Painauchocolat | 414 | -2 |  | 3 | 7 | -5 |  |  |  |  |  |  | 0,1 | Item_Painauchocolat |
| Comida | Pão de Hambúrguer | Base.BunsHamburger_single | 177 | -10 |  | 3 | 6 |  |  |  |  |  |  | Bread | 0,1 | Item_BunsHamburger_single |
| Comida | Pão de Milho | Base.Cornbread | 300 | -10 |  | 3 | 5 |  |  |  |  |  |  | NoExplicit | 0,1 | Item_Cornbread |
| Comida | Pãozinho | Base.Biscuit | 160 | -5 |  | 3 | 5 |  |  |  |  |  |  | NoExplicit | 0,1 | Item_Biscuit |
| Comida | Pé de Galinha | Base.ChickenFoot | 70 | -12 |  | 2 | 4 |  |  |  |  |  |  |  | 0,1 | Item_ChickenFoot |
| Comida | Pétalas de Lavanda (Secas) | Base.LavenderPetalsDried | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_Petals_Lavender |
| Comida | Pétalas de Rosa (Secas) | Base.RosePetalsDried | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_Petals_Rose |
| Comida | Pêssego | Base.Peach | 58 | -12 | -5 | 5 | 8 |  |  |  |  |  |  | Fruits | 0,2 | Item_Peach |
| Comida | Pó de Queijo | Base.cheese_powdered | 130 | -14 | 14 |  |  | 14 |  |  |  |  |  | Cheese | 0,1 | Item_CheesePowdered |
| Comida | Quadrado de Arroz Crocante | Base.CrispyRiceSquare | 140 | -10 |  |  |  | -10 |  |  |  |  |  |  | 0,2 | Item_CrispyRiceSquare |
| Comida | Queijo | Base.Cheese | 113 | -15 |  | 14 | 20 |  |  |  |  |  |  | Cheese | 0,2 | Item_Cheese |
| Comida | Queijo Processado | Base.Processedcheese | 70 | -5 |  | 6 | 10 |  |  |  |  |  |  | Cheese | 0,1 | Item_Processedcheese |
| Comida | Queijo para Nachos | Base.Dip_NachoCheese | 630 | -16 |  | 60 | 75 | -10 |  |  |  |  |  | NoExplicit | 0,2 | Item_Dip_NachoCheese |
| Comida | Rabanete | Base.RedRadish | 1 | -3 | -1 | 3 | 7 |  |  |  |  |  |  | Vegetables | 0,1 | Item_Radish |
| Comida | Rato Esfolado (Morto) | Base.DeadRatSkinned | 324 | -22 |  | 6 | 10 | 30 |  | sim | 20 | 60 | sim |  | 0,2 | Item_RatSkinned |
| Comida | Rato Morto | Base.DeadRat | 324 | -22 |  | 6 | 10 | 30 |  | sim | 20 | 60 | sim |  | 0,2 | Item_DeadRat |
| Comida | Ração Seca para Cães | Base.DogFoodBag |  | -60 |  | 365 | 547 | 20 |  |  |  |  |  | DogFood | 2 | Item_DogFoodBag |
| Comida | Ração Seca para Gatos | Base.CatFoodBag |  | -60 |  | 365 | 547 | 20 |  |  |  |  |  | CatFood | 2 | Item_CatFood |
| Comida | Refeição Congelada | Base.TVDinner | 670 | -23 |  | 3 | 5 | 20 |  | sim | 10 | 15 | sim |  | 0,4 | Item_TVDinner |
| Comida | Repolho | Base.Cabbage | 180 | -24 | -10 | 2 | 4 |  |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Cabbage |
| Comida | Robalo-branco | Base.WhiteBass | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_BassWhite |
| Comida | Robalo-listrado | Base.StripedBass | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_BassStriped |
| Comida | Rocambole | Base.JellyRoll | 230 | -7 |  | 3 | 5 | -15 |  |  |  |  |  |  | 0,1 | Item_JellyRoll |
| Comida | Rolinho Primavera | Base.Springroll | 180 | -20 |  | 2 | 4 |  |  |  |  |  |  |  | 0,1 | Item_Springroll |
| Comida | Rolinho de Canela | Base.CinnamonRoll | 350 | -12 |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_CinnamonRoll |
| Comida | Rosas | Base.Roses | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_Bouquet_Rose |
| Comida | Sachê de Açúcar | Base.SugarPacket | 11 | -1 |  |  |  |  |  |  |  |  |  | Sugar | 0,01 | Item_SugarPacket |
| Comida | Sachê de Chá | Base.Teabag2 |  | -5 | 10 |  |  | 10 |  |  |  |  |  | Tea | 0,1 | Item_Teabag |
| Comida | Saco de Batatas Fritas | Base.Frozen_FrenchFries |  |  |  | 3 | 5 |  |  |  |  |  |  |  | 1 | Item_Frozen_FrenchFries |
| Comida | Saco de Bolinhas de Batata | Base.Frozen_TatoDots |  |  |  | 3 | 5 |  |  |  |  |  |  |  | 1 | Item_Frozen_TatoDots |
| Comida | Saco de Nuggets de Frango | Base.Frozen_ChickenNuggets |  |  |  | 3 | 5 |  |  |  |  |  |  |  | 1 | Item_Frozen_ChickenNuggets |
| Comida | Saco de Palitos de Peixe | Base.Frozen_FishFingers |  |  |  | 3 | 5 |  |  |  |  |  |  |  | 1 | Item_Frozen_FishFingers |
| Comida | Sal | Base.Salt |  | -10 | 20 |  |  | 20 |  |  |  |  |  | NoExplicit | 0,2 | Item_Salt |
| Comida | Sal Temperado | Base.SeasoningSalt |  | -10 | 20 |  |  | 20 |  |  |  |  |  | NoExplicit | 0,2 | Item_SeasoningSalt |
| Comida | Salada | Base.FruitSalad | 97 | -60 |  | 2 | 3 |  |  |  |  |  |  |  | 0,7 | Item_FruitSalad |
| Comida | Salada | Base.Salad |  | -60 |  | 2 | 3 |  | -5 |  |  |  |  |  | 0,5 | Item_TZ_CraftSalat |
| Comida | Salada | Base.SaladClay |  | -60 |  | 2 | 3 |  | -5 |  |  |  |  |  | 0,5 | Item_TZ_CraftSalat |
| Comida | Salame | Base.Salami | 330 | -20 |  | 10 | 15 |  |  |  |  |  |  | Sausage | 0,1 | Item_Salami |
| Comida | Salgadinho - Barbecue | Base.Crisps2 | 720 | -15 |  |  |  | -5 |  |  |  |  |  |  | 0,2 | Item_Crisps2 |
| Comida | Salgadinho - Creme Azedo & Cebola | Base.Crisps4 | 720 | -15 |  |  |  | -5 |  |  |  |  |  |  | 0,2 | Item_Crisps4 |
| Comida | Salgadinho - Sal & Vinagre | Base.Crisps3 | 720 | -15 |  |  |  | -5 |  |  |  |  |  |  | 0,2 | Item_Crisps3 |
| Comida | Salgadinho - Tradicional | Base.Crisps | 720 | -15 |  |  |  | -5 |  |  |  |  |  |  | 0,2 | Item_Crisps |
| Comida | Salmão | Base.Salmon | 270 | -30 |  | 2 | 4 |  |  | sim | 20 | 60 | sim | Fish | 0,3 | Item_Salmon |
| Comida | Salsa | Base.Dip_Salsa | 140 | -16 |  | 60 | 75 |  |  |  |  |  |  | NoExplicit | 0,2 | Item_Dip_Salsa |
| Comida | Salsicha | Base.Hotdog_single | 65 | -10 |  | 3 | 6 |  |  | sim | 20 | 40 |  | Meat | 0,15 | Item_Hotdog_single |
| Comida | Salsinha | Base.Parsley | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbParsley |
| Comida | Salsinha (Seca) | Base.ParsleyDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Salsinha (Seca) | Base.Seasoning_Parsley | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Parsley |
| Comida | Sanduíche | Base.BaguetteSandwich | 360 | -10 |  | 3 | 6 |  |  | sim | 5 | 20 |  |  | 0,2 | Item_BaguetteSandwich |
| Comida | Sanduíche | Base.Sandwich | 360 | -10 |  | 3 | 6 |  |  | sim | 5 | 20 |  |  | 0,2 | Item_Sandwich |
| Comida | Sanduíche de Sorvete | Base.IcecreamSandwich | 140 | -15 |  | 1 | 2 | -10 |  |  |  |  |  |  | 0,2 | Item_IcecreamSandwich |
| Comida | Sanduíche de Sorvete (Derretido) | Base.IcecreamSandwich_Melted | 140 | -15 |  | 2 | 3 |  |  |  |  |  |  |  | 0,2 | Item_Puddle_Generic |
| Comida | Sanguessuga | Base.Leech | 90 | -1 |  | 2 | 4 | 20 |  | sim | 5 | 25 | sim |  | 0,1 | Item_leech |
| Comida | Sauger | Base.Sauger | 159 | -15 |  | 4 | 8 | 20 |  | sim | 20 | 60 | sim |  | 0,4 | Item_Fish_Sauger |
| Comida | Sementes de Abóbora | Base.PumpkinSeed | 155 | -5 |  |  |  | 5 |  | sim | 10 | 30 |  | Seed | 0,1 | Item_PumpkinSeeds |
| Comida | Sementes de Girassol | Base.SunflowerSeeds | 355 | -5 |  |  |  |  |  |  |  |  |  | Seed | 0,1 | Item_SunflowerSeeds |
| Comida | Sementes de Papoula | Base.PoppySeed | 31 | -1 |  |  |  |  |  |  |  |  |  | Seed | 0,1 | Item_PoppySeeds |
| Comida | Smore | Base.Smore | 200 | -10 |  | 10 | 15 | -10 |  | sim | 5 | 10 |  |  | 0,1 | Item_Smore |
| Comida | Soja | Base.Soybeans | 25 | -5 |  | 3 | 5 |  |  |  |  |  |  | Bean | 0,1 | Item_Soybeans |
| Comida | Sortido de Alcaçuz | Base.Allsorts | 16,6 | -10 |  |  |  | -10 |  |  |  |  |  | Candy | 0,2 | Item_Allsorts |
| Comida | Sorvete | Base.Icecream | 1680 | -30 |  | 1 | 2 | -10 |  |  |  |  |  |  | 0,2 | Item_Icecream |
| Comida | Sorvete (Derretido) | Base.IcecreamMelted | 1680 | -30 |  | 2 | 3 |  |  |  |  |  |  |  | 0,2 | Item_IcecreamMelted |
| Comida | Sorvete de Casquinha (Derretido) | Base.ConeIcecreamMelted | 470 | -15 |  | 2 | 3 |  |  |  |  |  |  |  | 0,2 | Item_ConeIcecream |
| Comida | Sushi de Ovo | Base.SushiEgg | 19 | -8 |  | 2 | 4 | -10 |  |  |  |  |  |  | 0,1 | Item_SushiEgg |
| Comida | Sushi de Peixe | Base.SushiFish | 19 | -8 |  | 2 | 4 | -10 |  |  |  |  |  |  | 0,1 | Item_SushiFish |
| Comida | Sálvia | Base.Sage | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbSage |
| Comida | Sálvia (Seca) | Base.SageDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Sálvia (Seca) | Base.Seasoning_Sage | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Sage |
| Comida | Taco | Base.Taco | 400 | -25 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_Taco |
| Comida | Taco | Base.TacoRecipe | 55 | -5 |  | 15 | 20 |  |  |  |  |  |  |  | 0,1 | Item_Taco |
| Comida | Tato Dots | Base.TatoDots | 203 | -10 |  | 3 | 5 | -10 |  | sim | 20 | 40 |  | Vegetable | 0,2 | Item_TatoDots |
| Comida | Tatuzinho-de-jardim | Base.Pillbug | 1,5 | -1 |  | 14 | 21 | 20 |  | sim | 5 | 25 |  | Insect | 0,01 | Item_Insect_Pillbug |
| Comida | Tigela de Arroz | Base.RiceBowl | 160 | -12 |  | 3 | 6 |  |  | sim | 10 | 40 |  |  | 1 | Item_FriedRice |
| Comida | Tigela de Arroz | Base.RiceBowlClay | 160 | -12 |  | 3 | 6 |  |  | sim | 10 | 40 |  |  | 1 | Item_FriedRice |
| Comida | Tigela de Cereal | Base.CerealBowl | 295 | -20 | -15 | 4 | 7 |  |  |  |  |  |  |  | 0,8 | Item_Oatmeal |
| Comida | Tigela de Ensopado | Base.StewBowl | 250 | -15 |  | 2 | 4 | -20 |  | sim | 15 | 25 |  |  | 1 | Item_BowlFull |
| Comida | Tigela de Ensopado | Base.StewBowlClay | 250 | -15 |  | 2 | 4 | -20 |  | sim | 15 | 25 |  |  | 1 | Item_BowlFull |
| Comida | Tigela de Feijão | Base.BeanBowl | 170 | -24 |  | 2 | 4 | 10 |  | sim | 20 | 40 |  | Bean | 1,5 | Item_BowlFull |
| Comida | Tigela de Lámen | Base.RamenBowl | 52 | -10 |  | 1 | 3 | -20 |  | sim | 10 | 20 |  |  | 1 | Item_BowlFull |
| Comida | Tigela de Macarrão | Base.PastaBowl | 330 | -12 |  | 3 | 6 |  |  | sim | 10 | 40 |  |  | 1 | Item_FriedRice |
| Comida | Tigela de Macarrão | Base.PastaBowlClay | 330 | -12 |  | 3 | 6 |  |  | sim | 10 | 40 |  |  | 1 | Item_FriedRice |
| Comida | Tigela de Mingau de Aveia | Base.Oatmeal | 300 | -10 |  | 1 | 2 |  |  | sim | 5 | 30 |  |  | 0,8 | Item_Oatmeal |
| Comida | Tigela de Sopa | Base.SoupBowl | 124 | -15 | -15 | 1 | 3 | -20 |  | sim | 15 | 25 |  |  | 1 | Item_BowlFull |
| Comida | Tigela de Sopa | Base.SoupBowlClay | 124 | -15 | -15 | 1 | 3 | -20 |  | sim | 15 | 25 |  |  | 1 | Item_BowlFull |
| Comida | Tigela de Sopa de Macarrão | Base.NoodleSoup | 52 | -10 |  | 1 | 3 | -20 |  |  |  |  |  |  | 1 | Item_NoodleSoup |
| Comida | Tira de Bacon | Base.BaconRashers | 40 | -4 |  | 3 | 5 |  |  | sim | 15 | 35 | sim | Bacon | 0,1 | Item_TZ_BaconRashers |
| Comida | Tofu | Base.Tofu | 30 | -10 |  | 6 | 14 |  |  | sim | 10 | 30 |  | Vegetables | 0,3 | Item_Tofu |
| Comida | Tofu (Frito) | Base.TofuFried | 35 | -15 |  | 6 | 14 |  |  |  |  |  |  | Vegetables | 0,3 | Item_TofuFried |
| Comida | Tomate | Base.Tomato | 14 | -12 | -8 | 4 | 12 |  |  | sim | 10 | 30 |  | Vegetables | 0,2 | Item_Tomato |
| Comida | Tomilho | Base.Thyme | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_HerbThyme |
| Comida | Tomilho (Seco) | Base.Seasoning_Thyme | 0,4 | -20 |  |  |  | 10 |  |  |  |  |  | Herb | 0,2 | Item_Seasoning_Thyme |
| Comida | Tomilho (Seco) | Base.ThymeDried | 0,1 | -5 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_DriedHerbs_generic |
| Comida | Toranja | Base.Grapefruit | 15 | -20 | -50 | 6 | 8 |  |  |  |  |  |  | Fruits | 0,3 | Item_Grapefruit |
| Comida | Torrada | Base.Toast | 177 | -8 |  | 3 | 6 |  |  | sim | 0 | 20 |  |  | 0,1 | Item_Toast |
| Comida | Torresmo | Base.PorkRinds | 240 | -5 |  |  |  | -2 |  |  |  |  |  |  | 0,1 | Item_PorkRinds |
| Comida | Torta | Base.PieWholeRaw | 189 | -15 |  | 4 | 9 | 10 |  | sim | 40 | 110 |  |  | 0,5 | Item_PieWhole |
| Comida | Torta | Base.PieWholeRawSweet | 189 | -15 |  | 4 | 9 | 10 |  | sim | 40 | 110 |  |  | 0,5 | Item_PieWhole |
| Comida | Tortilha | Base.Tortilla | 40 | -5 |  | 3 | 5 |  |  |  |  |  |  |  | 0,1 | Item_Tortilla |
| Comida | Tortilha para Taco | Base.TacoShell | 55 | -5 |  | 15 | 20 |  |  |  |  |  |  |  | 0,1 | Item_TacoShell |
| Comida | Trevo de Quatro Folhas | Base.FourLeafClover | 1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_FourLeafClover |
| Comida | Ursinhos de Goma | Base.GummyBears | 40 | -5 |  |  |  | -10 |  |  |  |  |  | Candy | 0,1 | Item_GummyBears |
| Comida | Urtigas | Base.Nettles | 50 | -4 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_Nettle |
| Comida | Uvas | Base.Grapes | 62 | -15 | -5 | 5 | 8 |  |  |  |  |  |  | Fruits | 0,2 | Item_Grapes |
| Comida | Vinagre Balsâmico | Base.BalsamicVinegar | 1250 | -20 |  |  |  | 50 |  |  |  |  |  | NoExplicit | 0,2 | Item_BalsamicVinegar |
| Comida | Vinagre de Arroz | Base.RiceVinegar | 20 | -20 |  |  |  | 50 |  |  |  |  |  | NoExplicit | 0,2 | Item_RiceVinegar |
| Comida | Violetas | Base.Violets | 27 | -2 |  | 6 | 10 |  |  |  |  |  |  | NoExplicit | 0,1 | Item_Violets |
| Comida | Waffles | Base.Waffles | 80 | -15 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_Waffles |
| Comida | Waffles | Base.WafflesRecipe | 80 | -15 |  | 3 | 5 | -10 |  |  |  |  |  |  | 0,3 | Item_SafflesFruit |
| Comida | Wasabi | Base.Wasabi |  | -10 | 20 | 4 | 8 |  |  |  |  |  |  | NoExplicit | 0,2 | Item_Wasabi |
| Comida | Xarope de Beterraba Doce | Base.SugarBeetSyrupPot | 387 | -30 |  | 1 | 2 | 30 |  |  |  |  |  |  | 3 | Item_PotFull |
| Comida | Xarope de Bordo | Base.MapleSyrup | 1100 | -45 |  |  |  | -20 |  |  |  |  |  | NoExplicit | 0,2 | Item_MapleSyrup |
| Comida | Óleo Vegetal | Base.OilVegetable | 2120 | -30 |  |  |  | 50 |  |  |  |  |  | Oil | 0,2 | Item_OilVegetable |
| Comida | Óleo de Gergelim | Base.SesameOil | 120 | -10 | 40 |  |  | 50 |  |  |  |  |  |  | 0,2 | Item_SesameOil |
| Ferramenta | Pasta de Sementes | Base.SeedPaste | 2120 | -30 |  | 3 | 5 | 50 |  |  |  |  |  |  | 0,2 | Item_Flax_Paste |
| Ferramenta | Tabaco | Base.Tobacco |  |  |  | 7 | 14 |  |  |  |  |  |  |  | 0,2 | Item_Tobacco |
| Ferramenta | Tigela com Pasta de Sementes | Base.SeedPasteBowl | 2120 | -30 |  | 3 | 5 | 50 |  |  |  |  |  |  | 0,3 | Item_Flax_PasteBowl |
| Jardinagem | Cabeça de Girassol | Base.SunflowerHead |  |  |  | 10 | 13 |  |  |  |  |  |  |  | 0,2 | Item_SunflowerHead |
| Jardinagem | Cabeça de Girassol (Seca) | Base.SunflowerHeadDried |  |  |  |  |  |  |  |  |  |  |  |  | 0,2 | Item_SunflowerHead_Dried |
| Jardinagem | Ervilhas Verdes (Secas) | Base.GreenpeasSeed | 17,5 | -1 |  |  |  |  |  |  |  |  |  | Vegetables | 0,02 | Item_DriedPeas |
| Jardinagem | Milho (Seco) | Base.CornSeed | 24,8 | -4 |  |  |  |  |  |  |  |  |  | Vegetables | 0,02 | Item_DriedCorn |
| Jardinagem | Papoulas | Base.Poppies | 0,1 |  |  | 6 | 10 |  |  |  |  |  |  |  | 0,1 | Item_Bouquet_Poppy |
| Jardinagem | Sementes de Centeio | Base.RyeSeed |  | -5 |  |  |  |  |  |  |  |  |  |  | 0,02 | Item_WheatGrains |
| Jardinagem | Sementes de Cevada | Base.BarleySeed |  | -5 |  |  |  |  |  |  |  |  |  |  | 0,02 | Item_WheatGrains |
| Jardinagem | Sementes de Coentro | Base.CilantroSeed | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,02 | Item_Seeds_Generic |
| Jardinagem | Sementes de Linho | Base.FlaxSeed | 71 | -1 |  |  |  |  |  |  |  |  |  | Seed | 0,02 | Item_Flax_Seeds |
| Jardinagem | Sementes de Trigo | Base.WheatSeed |  | -5 |  |  |  |  |  |  |  |  |  |  | 0,02 | Item_WheatGrains |
| Jardinagem | Vagens de Papoula | Base.PoppyPods |  |  |  | 6 | 10 |  |  |  |  |  |  |  | 0,1 | Item_PoppyPods |
| Jardinagem | Vagens de Papoula (Secas) | Base.PoppyPodsDried |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_PoppyPods |
| Lembrança | Rei dos Ratos (Morto) | Base.RatKing | 1620 | -110 |  | 0 | 0 | 150 |  | sim | 20 | 60 | sim |  | 1 | Item_RatKing |
| Material | Linho | Base.Flax |  |  |  | 7 | 14 |  |  |  |  |  |  |  | 0,2 | Item_Flax_Harvested |
| Material | Linho (Debulhado) | Base.FlaxRippled |  |  |  |  |  |  |  |  |  |  |  |  | 0,2 | Item_Flax_Rippled |
| Outros | Cachimbo com Tabaco | Base.SmokingPipe_Tobacco |  | 0 |  |  |  |  |  |  |  |  |  |  | 0,3 | Item_Ceramic_SmokingPipe_Unfired |
| Outros | Cachimbo de Lata com Tabaco | Base.CanPipe_Tobacco |  | 0 |  |  |  |  |  |  |  |  |  |  | 0,3 | Item_Pipe_BeerCan |
| Outros | Charuto | Base.Cigar |  | 0 |  |  |  | -40 | -20 |  |  |  |  |  | 0,2 | Item_Cigar |
| Outros | Cigarro | Base.CigaretteSingle |  | 0 |  |  |  |  |  |  |  |  |  |  | 0,01 | Item_Cigarette |
| Outros | Cigarro Bolado | Base.CigaretteRolled |  | 0 |  |  |  |  |  |  |  |  |  |  | 0,01 | Item_CigaretteRolled |
| Outros | Esterco de Galinha | Base.Dung_Chicken |  |  |  |  |  |  |  |  |  |  |  |  | 0,01 | Item_Dung_Chicken |
| Outros | Esterco de Ovelha | Base.Dung_Sheep |  |  |  |  |  |  |  |  |  |  |  |  | 0,5 | Item_Dung_Sheep |
| Outros | Esterco de Peru | Base.Dung_Turkey |  |  |  |  |  |  |  |  |  |  |  |  | 0,01 | Item_Dung_Turkey |
| Outros | Esterco de Porco | Base.Dung_Pig |  |  |  |  |  |  |  |  |  |  |  |  | 0,7 | Item_Dung_Pig |
| Outros | Esterco de Vaca | Base.Dung_Cow |  |  |  |  |  |  |  |  |  |  |  |  | 1 | Item_Dung_Cow |
| Outros | Fezes de Camundongo | Base.Dung_Mouse |  |  |  |  |  |  |  |  |  |  |  |  | 0,01 | Item_Dung_Mouse |
| Outros | Fezes de Coelho | Base.Dung_Rabbit |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_Dung_Rabbit |
| Outros | Fezes de Guaxinim | Base.Dung_Raccoon |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_Dung_Rabbit |
| Outros | Fezes de Rato | Base.Dung_Rat |  |  |  |  |  |  |  |  |  |  |  |  | 0,01 | Item_Dung_Rat |
| Outros | Fezes de Veado | Base.Dung_Deer |  |  |  |  |  |  |  |  |  |  |  |  | 0,5 | Item_Dung_Deer |
| Outros | Mini Charuto | Base.Cigarillo |  | 0 |  |  |  |  |  |  |  |  |  |  | 0,02 | Item_Cigarillo |
| Parte Animal | Cabeça de Bezerro | Base.Calf_Head_Angus |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,2 | Item_Head_CowCalf_Black |
| Parte Animal | Cabeça de Bezerro | Base.Calf_Head_Holstein |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,2 | Item_Head_CowCalf_BlackWhite |
| Parte Animal | Cabeça de Bezerro | Base.Calf_Head_Simmental |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,2 | Item_Head_CowCalf_Brown |
| Parte Animal | Cabeça de Carneiro | Base.Sheep_Ram_Head_Black |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,3 | Item_Head_Sheep_Black |
| Parte Animal | Cabeça de Carneiro | Base.Sheep_Ram_Head_White |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,3 | Item_Head_Sheep_White |
| Parte Animal | Cabeça de Coelho | Base.Rabbit_Head_Appalachian |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Rabbit_Brown |
| Parte Animal | Cabeça de Coelho | Base.Rabbit_Head_CottonTail |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Rabbit_Grey |
| Parte Animal | Cabeça de Coelho | Base.Rabbit_Head_Swamp |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Rabbit_Grey |
| Parte Animal | Cabeça de Cordeiro | Base.Sheep_Lamb_Head_Black |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,8 | Item_Head_SheepLamb_Black |
| Parte Animal | Cabeça de Cordeiro | Base.Sheep_Lamb_Head_White |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,8 | Item_Head_SheepLamb_White |
| Parte Animal | Cabeça de Filhote de Coelho | Base.Rabbit_Kitten_Head_Appalachian |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,5 | Item_Head_Rabbit_Brown_Kit |
| Parte Animal | Cabeça de Filhote de Coelho | Base.Rabbit_Kitten_Head_CottonTail |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,5 | Item_Head_Rabbit_Grey_Kit |
| Parte Animal | Cabeça de Filhote de Coelho | Base.Rabbit_Kitten_Head_Swamp |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,5 | Item_Head_Rabbit_Grey_Kit |
| Parte Animal | Cabeça de Filhote de Peru | Base.Turkey_Poult_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Turkey_Poult |
| Parte Animal | Cabeça de Filhote de Veado | Base.Deer_Fawn_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_DeerFawn |
| Parte Animal | Cabeça de Galinha | Base.Chicken_Hen_Brown_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,4 | Item_Head_Chicken_Hen |
| Parte Animal | Cabeça de Galinha | Base.Chicken_Hen_White_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,4 | Item_Head_ChickenWhite_Hen |
| Parte Animal | Cabeça de Galo | Base.Chicken_Rooster_Head_Brown |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,2 | Item_Head_Chicken_Rooster |
| Parte Animal | Cabeça de Galo | Base.Chicken_Rooster_Head_White |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,2 | Item_Head_ChickenWhite_Rooster |
| Parte Animal | Cabeça de Guaxinim | Base.Raccoon_Boar_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Raccoon |
| Parte Animal | Cabeça de Guaxinim | Base.Raccoon_Kit_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,5 | Item_Head_Raccoon |
| Parte Animal | Cabeça de Guaxinim | Base.Raccoon_Sow_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Raccoon |
| Parte Animal | Cabeça de Leitão | Base.Pig_Piglet_Head_Black |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,8 | Item_Head_PigPiglet_Black |
| Parte Animal | Cabeça de Leitão | Base.Pig_Piglet_Head_Pink |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,8 | Item_Head_PigPiglet_Pink |
| Parte Animal | Cabeça de Ovelha | Base.Sheep_Ewe_Head_Black |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,3 | Item_Head_Sheep_Black |
| Parte Animal | Cabeça de Ovelha | Base.Sheep_Ewe_Head_White |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,3 | Item_Head_Sheep_White |
| Parte Animal | Cabeça de Peru | Base.Turkey_Hen_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Turkey |
| Parte Animal | Cabeça de Peru Macho | Base.Turkey_Gobbler_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1 | Item_Head_Turkey |
| Parte Animal | Cabeça de Pintinho | Base.Chicken_Chick_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 0,4 | Item_Head_Chicken_Chick |
| Parte Animal | Cabeça de Porca | Base.Pig_Sow_Head_Black |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,4 | Item_Head_PigFemale_Black |
| Parte Animal | Cabeça de Porca | Base.Pig_Sow_Head_Pink |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,4 | Item_Head_PigFemale_Pink |
| Parte Animal | Cabeça de Porco | Base.Pig_Boar_Head_Black |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,4 | Item_Head_PigMale_Black |
| Parte Animal | Cabeça de Porco | Base.Pig_Boar_Head_Pink |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,4 | Item_Head_PigMale_Pink |
| Parte Animal | Cabeça de Touro | Base.Bull_Head_Angus |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 2 | Item_Head_CowMale_Black |
| Parte Animal | Cabeça de Touro | Base.Bull_Head_Holstein |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 2 | Item_Head_CowMale_BlackWhite |
| Parte Animal | Cabeça de Touro | Base.Bull_Head_Simmental |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 2 | Item_Head_CowMale_Brown |
| Parte Animal | Cabeça de Vaca | Base.Cow_Head_Angus |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 2 | Item_Head_CowFemale_Black |
| Parte Animal | Cabeça de Vaca | Base.Cow_Head_Holstein |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 2 | Item_Head_CowFemale_BlackWhite |
| Parte Animal | Cabeça de Vaca | Base.Cow_Head_Simmental |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 2 | Item_Head_CowFemale_Brown |
| Parte Animal | Cabeça de Veado Fêmea | Base.Deer_Doe_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,5 | Item_Head_DeerFemale |
| Parte Animal | Cabeça de Veado Macho | Base.Deer_Buck_Head |  |  |  | 5 | 7 |  |  |  |  |  |  |  | 1,5 | Item_Head_DeerMale |
| Parte Animal | Cérebro de Animal | Base.Animal_Brain |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_BrainLarge |
| Parte Animal | Cérebro de Animal Pequeno | Base.Animal_Brain_Small |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_BrainSmall |
| Parte Animal | Pena de Galinha | Base.ChickenFeather |  |  |  |  |  |  |  |  |  |  |  |  | 0 | Item_Feather_Chicken |
| Parte Animal | Pena de Peru | Base.TurkeyFeather |  |  |  |  |  |  |  |  |  |  |  |  | 0 | Item_Feather_Turkey |
| Pesca | Engodo | Base.Chum |  | 0 |  |  |  | 20 |  |  |  |  | sim |  | 0,5 | Item_chumball |
| Pesca | Entranhas de Peixe | Base.FishGuts |  | -5 |  | 4 | 8 | 20 |  |  |  |  | sim |  | 0,1 | Item_Fish_Guts |
| Pesca | Saco de Ovas de Peixe | Base.FishRoeSac | 56 | -5 |  | 4 | 8 | 20 |  |  |  |  | sim |  | 0,1 | Item_Fish_EggSack |
| Primeiros Socorros | Alho Selvagem | Base.WildGarlic2 | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_WildGarlic |
| Primeiros Socorros | Alho Selvagem (Seco) | Base.WildGarlicDried | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_WildGarlic |
| Primeiros Socorros | Antibióticos | Base.Antibiotics |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_Antibiotics |
| Primeiros Socorros | Confrei | Base.Comfrey |  |  |  | 6 | 10 |  |  |  |  |  |  |  | 0,1 | Item_Comfrey |
| Primeiros Socorros | Confrei (Seco) | Base.ComfreyDried |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_Comfrey_Dried |
| Primeiros Socorros | Ginseng | Base.Ginseng | 0,1 | -1 |  | 14 | 28 |  |  |  |  |  |  | NoExplicit | 0,1 | Item_Ginseng |
| Primeiros Socorros | Malva-comum | Base.CommonMallow | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_CommonMallow |
| Primeiros Socorros | Malva-comum (Seca) | Base.CommonMallowDried | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_CommonMallow_Dried |
| Primeiros Socorros | Sálvia-negra | Base.BlackSage | 0,1 | -1 |  | 6 | 10 |  |  |  |  |  |  | Herb | 0,1 | Item_BlackSage |
| Primeiros Socorros | Sálvia-negra (Seca) | Base.BlackSageDried | 0,1 | -1 |  |  |  |  |  |  |  |  |  | Herb | 0,1 | Item_BlackSage_Dried |
| Primeiros Socorros | Tanchagem | Base.Plantain |  |  |  | 6 | 10 |  |  |  |  |  |  |  | 0,1 | Item_PlantainPlantago |
| Primeiros Socorros | Tanchagem (Seca) | Base.PlantainDried |  |  |  |  |  |  |  |  |  |  |  |  | 0,1 | Item_BroadleafPlaintain_Dried |
