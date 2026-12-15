"""Horta: casa de campo em corte, horta cercada com oito culturas, compostagem, água da chuva, galinhas e bancada de mudas."""
CENA = ('Horta', 'Plantio e agricultura', 40, 36, 9)


def monta(c):
    c.piso('grama', 0, 0, 39, 35)
    for x, z, a, b in ((34, 6, 5, 4), (6, 30, 5, 3), (30, 33, 8, 2)):
        c.mancha('tx_terra_grama_0', x, z, a, b)
    c.caminho('terra', [(10, 12), (12, 16), (15, 18), (15, 35)], 1)
    c.caminho('terra', [(12, 13), (22, 12), (39, 13)], 1)
    # ---------- casa (x 3..13, z 2..10) ----------
    c.casa(3, 2, 13, 10, 'tora', 'bege', 'madeira')
    c.divisoria('bege', 8, 2, 8, 8); c.abrir(8, 6, 'o', 'porta')
    c.abrir(10, 11, 'n', 'porta'); c.abrir(5, 2, 'n', 'janela'); c.abrir(11, 2, 'n', 'janela'); c.abrir(3, 5, 'o', 'janela')
    c.movel('furniture_bedding_01_35', 4, 2, 'S'); c.movel('furniture_storage_01_52', 3, 2, 'S'); c.movel('furniture_storage_01_47', 6, 2, 'S'); c.movel('furniture_storage_01_9', 3, 6, 'E')
    c.movel('floors_rugs_02_2', 5, 5, livre=True)
    for x in (9, 10, 12):
        c.movel('fixtures_counters_01_13', x, 2, 'S')
    c.movel('appliances_cooking_01_17', 11, 2, 'S'); c.movel('appliances_refrigeration_01_28', 13, 2, 'S'); c.movel('fixtures_sinks_01_22', 12, 2, 'S', livre=True)
    c.obj('jarfoodtomatoes_ground', 8.8, 2, 0, .88); c.obj('jarfoodcarrots_ground', 9.1, 2.1, 0, .88); c.obj('jarfoodcabbage_ground', 9.3, 1.9, 0, .88); c.obj('cuttingboard_wood_ground', 10.1, 2, 10, .88); c.obj('carrots_ground', 10.1, 2, 40, .9)
    c.movel('carpentry_01_32', 10, 6, 'S'); c.movel('carpentry_01_44', 10, 5, 'S'); c.movel('carpentry_01_44', 11, 7, 'N'); c.movel('carpentry_01_44', 12, 6, 'W')
    c.obj('cabbage_ground', 10, 6, 0, .79); c.obj('corn_ground', 10.6, 6.1, 30, .79); c.obj('lettuce_ground', 11, 5.9, 0, .79)
    c.movel('furniture_seating_indoor_03_33', 4, 10, 'N'); c.movel('carpentry_02_64', 3, 8, 'E')
    c.movel('floors_rugs_02_5', 5, 8, livre=True); c.movel('furniture_storage_01_9', 13, 8, 'W'); c.movel('vegetation_indoor_01_9', 13, 10); c.movel('furniture_tables_low_01_3', 5, 9); c.obj('lantern_hurricane', 5, 9, 0, .47); c.movel('carpentry_02_52', 13, 4); c.obj('gardenbasket_ground', 12, 9, 20); c.obj('bag_gunny_ground', 9, 9.6, 40)
    # varanda
    c.piso('tabuas_largas', 4, 11, 12, 11); c.movel('furniture_seating_outdoor_01_0', 4, 11, 'S'); c.movel('location_shop_mall_01_47', 7, 11); c.movel('location_shop_mall_01_47', 12, 11)
    # ---------- horta cercada (x 17..35, z 16..32) ----------
    c.piso('tx_terra_grama_0', 17, 16, 35, 32)
    for k, cul in enumerate(('Corn', 'Wheat', 'Tomato', 'Cabbages', 'Carrots', 'Potatoes', 'Strawberryplant', 'Pumpkin')):
        z = 17 + k * 2
        c.piso('terra_escura', 18, z, 34, z)
        for x in range(18, 35):
            if x != 26:
                c.planta(cul, x, z)
    c.cercado('cerca_ripada', 17, 16, 35, 32, [(17, 23, 'o'), (17, 24, 'o')])
    c.movel('location_farm_accesories_01_36', 26, 19)
    c.obj('wateringcanground', 26.1, 22, 40); c.obj('gardenhoe', 26, 24.3, 80); c.obj('gardenbasket_ground', 26, 27, 10); c.obj('gardenfork', 26, 30, 100); c.obj('bucket_ground', 25.9, 21, 0)
    # ---------- apoio: bancada de mudas, barris de chuva, composteiras ----------
    c.mancha('terra', 22, 8.5, 5.5, 3.2, so=('grama', 'tx_terra_grama_0'))
    c.movel('location_business_machinery_01_16', 19, 5, 'S'); c.movel('location_business_machinery_01_16', 21, 5, 'S')
    for x, n in ((19, 'bowlcraftedfired'), (19.6, 'fertilizer_ground'), (20.3, 'gardensprayground'), (21.2, 'bowlcraftedfired'), (22, 'handscythe')):
        c.obj(n, x, 5, 20, .87)
    for x in (24, 25, 26):
        c.movel('carpentry_02_54', x, 5)
    c.movel('camping_01_20', 16, 9); c.movel('carpentry_02_117', 18, 9)
    c.obj('compostbag', 20.2, 9.6, 10); c.obj('compostbag', 20.9, 9.4, 60); c.obj('dirtbag_ground', 21.6, 9.8, 30); c.obj('bag_gunny_ground', 23, 9.6, 0); c.obj('gardenhoeforged', 23.6, 7.2, 70)
    c.carro('utilitytrailer', 28, 5, 1); c.veg('vegetation_farm_01', 8, 34, 6); c.ocupado[34, 6] = 'feno'; c.veg('vegetation_farm_01', 6, 35, 6); c.ocupado[35, 6] = 'feno'
    c.peca('galinheiro', 35, 9, w=2, d=2); c.peca('cocho_comida', 32, 9, w=2)
    for n, x, z, g in (('hen', 32.4, 10.4, 180), ('hen-leghorn', 33.6, 10.8, 160), ('rooster', 30.6, 10, 80), ('chick', 33, 11.6, 20), ('chick', 33.5, 11.9, 70), ('hen', 29, 10.8, 250), ('rabbit', 14, 30, 60)):
        c.bicho(n, x, z, g)
    c.movel('crafted_05_108', 15, 4); c.peca('lenha_empilhada', 1, 5); c.peca('lenha_empilhada', 1, 6); c.veg('tocos', 23, 1, 8)
    c.movel('camping_01_9', 5, 15, 'S'); c.obj('apple_ground', 5.4, 15.4, 0, .8); c.obj('apple_ground', 5.6, 15.5, 0, .8)
    for x in (4, 5, 6):
        c.veg('f_flowerbed_1', x % 3, x, 13); c.ocupado[x, 13] = 'canteiro'
    c.arvore('dogwood', 11, 20, 'jumbo'); c.arvore('easternredbud', 5, 24, 'jumbo'); c.arvore('americanlinden', 2, 14, 'jumbo')
    c.bosque(30, 2.4, lambda x, z: z < 1.4 and x > 15 or x < 1.5 and z > 9 or (x > 37.4 and z < 15) or (z > 33.4 and x < 13) or (x < 9 and z > 26))
    c.mato(110, lambda x, z: not (17 <= x <= 35 and 16 <= z <= 32), 1.4, mix='aarrcfgpfl')
