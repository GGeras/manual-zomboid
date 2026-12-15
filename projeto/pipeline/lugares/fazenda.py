"""Fazenda (vários episódios): sede mobiliada, celeiro em corte, três cercados com porteira fechada e cocho cheio, galinheiro, roça e mata em volta."""
CENA = ('Fazenda', 'Fazenda e animais', 56, 46, 10)


def monta(c):
    c.piso('grama', 0, 0, 55, 45)
    for x, z, a, b in ((8, 15, 6, 3), (50, 24, 6, 4), (24, 42, 9, 3), (5, 41, 5, 4), (47, 41, 6, 4)):
        c.mancha('tx_terra_grama_0', x, z, a, b)
    # terreiro e estrada de chão
    c.mancha('terra', 25, 17.5, 11, 4.5)
    c.caminho('terra', [(24, 17), (33, 21), (42, 21.5), (56, 20)], 1.9)
    c.caminho('terra', [(10, 12), (12, 16), (20, 17)], .9)
    c.caminho('terra', [(19, 18), (19, 43)], 1.2)
    c.caminho('terra', [(20, 34.5), (44, 34.5)], 1.1)

    # ---------- sede (x 3..14, z 2..10): quarto, banheiro, sala e cozinha ----------
    c.casa(3, 2, 14, 10, 'siding', 'amarelo_claro', 'madeira')
    c.piso('cozinha', 10, 2, 14, 10)
    c.divisoria('amarelo_claro', 10, 2, 10, 11); c.abrir(10, 8, 'o', 'vao'); c.abrir(10, 7, 'o', 'vao')
    c.abrir(8, 11, 'n', 'porta'); c.abrir(5, 2, 'n', 'janela'); c.abrir(12, 2, 'n', 'janela'); c.abrir(3, 8, 'o', 'janela')
    c.movel('furniture_bedding_01_25', 4, 2, 'S')
    c.movel('furniture_storage_01_13', 3, 2, 'S'); c.movel('furniture_storage_02_42', 7, 2, 'S')
    c.movel('furniture_seating_indoor_03_33', 3, 7, 'E'); c.movel('furniture_tables_low_01_3', 5, 7)
    c.movel('furniture_storage_01_52', 9, 8, 'W'); c.movel('appliances_television_01_9', 9, 8, 'W', .55); c.movel('furniture_shelving_01_40', 9, 3, 'W')
    c.movel('furniture_seating_indoor_03_25', 5, 10, 'N')
    c.movel('fixtures_counters_01_45', 11, 2, 'S'); c.movel('fixtures_counters_01_45', 12, 2, 'S'); c.movel('fixtures_sinks_01_22', 12, 2, 'S', livre=True)
    c.movel('appliances_cooking_01_17', 13, 2, 'S'); c.movel('appliances_refrigeration_01_0', 14, 2, 'S'); c.movel('fixtures_counters_01_45', 10, 2, 'S')
    c.movel('furniture_tables_high_01_8', 12, 6, 'S')
    for x, z, f in ((12, 5, 'S'), (13, 5, 'S'), (12, 7, 'N'), (13, 7, 'N')):
        c.movel('furniture_seating_indoor_02_5', x, z, f)
    c.obj('bread', 12.1, 6, 20, .8); c.obj('mugwhite', 12.8, 6.1, 0, .8); c.obj('egg', 13.2, 5.9, 0, .8); c.obj('eggcarton', 10.1, 2.1, 0, .88)
    # frente da casa: canteiro, banco, caixa de correio, varal
    for x in (4, 5, 6, 10, 11, 12):
        c.veg('f_flowerbed_1', [0, 2, 1][x % 3], x, 11); c.ocupado[x, 11] = 'canteiro'
    c.movel('furniture_seating_outdoor_01_0', 3, 13, 'S')
    c.movel('crafted_05_108', 16, 10)
    c.movel('location_farm_accesories_01_9', 15, 12, 'E')
    c.peca('lenha_empilhada', 16, 4); c.peca('lenha_empilhada', 16, 5); c.obj('axe_old', 16.9, 6.2, 40)
    c.veg('tocos', 23, 17, 7); c.ocupado[17, 7] = 'toco'

    # ---------- celeiro (x 20..33, z 2..12) ----------
    c.casa(20, 2, 33, 12, 'tabua_vermelha', 'tabua_vermelha', 'terra_batida')
    for x in (25, 26, 27, 28):
        c.abrir(x, 13, 'n', 'vao')
    for x in (23, 30):
        c.abrir(x, 2, 'n', 'janela')
    # baias com ripas
    for x in (23, 26):
        c.parede('cerca_madeira', x, 2, x, 6)
    for x in (20, 23):
        c.parede('cerca_madeira', x, 6, x + 1, 6); c.peca('cocho_comida', x, 2, rot=0, w=2)
    for x in range(20, 26):
        for z in range(2, 6):
            c.veg('vegetation_farm_01', 10 + (x + z) % 2, x, z)
    c.bicho('calf', 21.4, 4.4, 60); c.bicho('sheep', 24.3, 4.2, -40)
    # feno empilhado no fundo
    for x, n in ((28, 8), (29, 9), (30, 8), (31, 9)):
        c.veg('vegetation_farm_01', n, x, 2); c.ocupado[x, 2] = 'feno'
    for x, n in ((29, 6), (30, 7)):
        c.veg('vegetation_farm_01', n, x, 3); c.ocupado[x, 3] = 'feno'
    for x, z, g in ((28.4, 4.3, 10), (31, 4.5, 60), (27.2, 3.6, 120), (27.6, 9, 40), (24.6, 9.2, 80)):
        c.obj('haytuft', x, z, g)
    # bancada e ferramentas
    c.movel('location_business_machinery_01_16', 20, 8, 'E'); c.movel('carpentry_02_64', 20, 11, 'E')
    c.obj('hammer', 20, 8, 30, .87); c.obj('hacksawground', 20, 9.1, 70, .87)
    for i, n in enumerate(('gardenfork', 'gardenhoe', 'broom')):
        c.obj(n, 31.2 + i * .7, 5.6, 0)
    c.movel('crafted_01_24', 32, 8); c.movel('crafted_01_24', 33, 8); c.movel('carpentry_02_52', 33, 9)
    c.obj('bucket_ground', 31.5, 10, 20); c.obj('bucket_ground', 24, 8.4, 70); c.obj('gascan_ground', 32.4, 9.3, 15)
    c.obj('compostbag', 22.2, 11.5, 12); c.obj('compostbag', 23, 11.6, -8); c.obj('fertilizer_ground', 23.8, 11.4, 30); c.obj('lantern_hurricane', 20, 9.6, 0, .87)
    c.bicho('cow', 27, 10.5, 200)

    # ---------- caminhonete e carreta de gado ----------
    c.carro('livestocktrailer', 35, 19, 1); c.carro('pickup', 41, 19, 1, '#7b2d26')
    c.movel('construction_01_5', 35, 9); c.veg('vegetation_farm_01', 8, 35, 8); c.ocupado[35, 8] = 'feno'; c.veg('vegetation_farm_01', 9, 35, 7); c.ocupado[35, 7] = 'feno'

    # ---------- cercado das vacas (x 2..16, z 20..31) ----------
    def piquete(x0, z0, x1, z1, cerca, porta, trilha):
        """Chão pisoteado, com capim só na beira da cerca; porteira de ferro de 2 ladrilhos, inteira e fechada."""
        c.mancha('terra', (x0 + x1 + 1) / 2, (z0 + z1 + 1) / 2, (x1 - x0) / 2 + .3, (z1 - z0) / 2 + .2, so=('grama', 'grama_seca', 'tx_terra_grama_0'), irregular=.25)
        c.mancha('terra_escura', *trilha, 2.2, 1.4, so=('terra',))
        px, pz, l = porta
        c.cercado(cerca, x0, z0, x1, z1, [(px, pz, l), (px + (l == 'n'), pz + (l == 'o'), l)])
        c.peca('porteira_ferro', px, pz, rot=0 if l == 'n' else 3, w=2)

    piquete(2, 20, 16, 31, 'cerca_madeira', (17, 25, 'o'), (7, 22))
    c.peca('cocho_comida', 5, 21, w=2); c.peca('cocho_comida', 8, 21, w=2); c.peca('cocho_agua', 3, 25, rot=1, w=2)
    c.movel('location_farm_accesories_01_12', 12, 21)
    for n, x, z, g in (('cow', 6, 23.3, 180), ('cow-holstein', 9.2, 24, 200), ('cow-simmental', 12.5, 27, 70), ('bull', 7, 28.5, -60), ('calf-holstein', 10.6, 25.5, 160), ('cow-holstein', 4.6, 26.6, -90)):
        c.bicho(n, x, z, g)
    c.obj('haytuft', 7.3, 22.4, 30); c.obj('haytuft', 9.8, 22.6, 80); c.obj('dung_cow', 11, 29.2); c.obj('dung_cow', 5.2, 29.8, 50); c.obj('dung_cow', 13.6, 24.4, 10)

    # ---------- ovelhas (x 22..32, z 24..32) ----------
    piquete(22, 24, 32, 32, 'cerca_arame', (26, 33, 'n'), (25, 26))
    c.peca('cocho_comida', 24, 25, w=2); c.peca('cocho_agua', 29, 25, w=2); c.peca('abrigo_animal', 31, 30)
    for n, x, z, g in (('sheep', 24.6, 26.7, 180), ('sheep-friesian', 26.5, 28.2, 100), ('ram', 29.5, 28.6, -30), ('lamb', 25.4, 29.8, 40), ('lamb-friesian', 28, 30.4, 220), ('sheared', 30, 26.8, 170)):
        c.bicho(n, x, z, g)
    c.obj('haytuft', 26.1, 26, 10); c.obj('dung_sheep', 27.4, 27); c.obj('dung_sheep', 23.8, 30.4)

    # ---------- porcos (x 22..32, z 36..42) ----------
    piquete(22, 36, 32, 42, 'cerca_ripada', (27, 36, 'n'), (30, 40.5))
    c.mancha('terra_escura', 25, 40, 3, 1.8, so=('terra',))
    c.peca('cocho_comida', 23, 37, w=2); c.peca('cocho_agua', 30, 37, w=2); c.peca('abrigo_animal', 23, 41)
    for n, x, z, g in (('pig', 24.6, 38.8, 170), ('pig-largeblack', 28.6, 39.5, 60), ('piglet', 26.6, 40.6, 10), ('piglet', 27.4, 41.1, 60), ('boar', 30.6, 40.7, -80), ('piglet-largeblack', 25.8, 39.7, 210)):
        c.bicho(n, x, z, g)

    # ---------- galinheiro (x 36..44, z 25..32) ----------
    piquete(36, 25, 44, 32, 'cerca_tela', (39, 33, 'n'), (42, 30))
    c.peca('galinheiro', 37, 26, w=2, d=2); c.peca('cocho_comida', 41, 26, w=2); c.peca('cocho_agua', 44, 29, rot=1, w=2)
    for n, x, z, g in (('hen', 40.5, 28, 30), ('hen-leghorn', 41.8, 29.2, 150), ('hen', 42.4, 27.6, 190), ('rooster', 39.4, 30.4, 70), ('chick', 40.4, 29.6, 0), ('chick', 40.9, 30, 80), ('chick', 41.2, 30.6, 200), ('hen', 37.8, 30.8, -40), ('hen-leghorn', 37.2, 29, 10), ('turkey', 43, 31, 250)):
        c.bicho(n, x, z, g)
    c.obj('egg', 39.6, 27.2); c.obj('egg', 39.9, 27.4, 40)

    # ---------- roça cercada (x 38..52, z 3..15) ----------
    c.piso('tx_terra_grama_0', 38, 3, 52, 15)
    linhas = [(4, 'Corn'), (5, 'Corn'), (7, 'Wheat'), (8, 'Wheat'), (10, 'Cabbages'), (11, 'Tomato'), (13, 'Pumpkin'), (14, 'Potatoes')]
    for z, cul in linhas:
        c.piso('terra_escura', 39, z, 51, z)
        for x in range(39, 52):
            if x != 45:
                c.planta(cul, x, z)
    c.cercado('cerca_arame', 38, 3, 52, 15, [(44, 16, 'n'), (45, 16, 'n')])
    c.movel('location_farm_accesories_01_36', 45, 6)
    c.obj('wateringcanground', 45.1, 12, 40); c.obj('gardenhoe', 45, 9, 70); c.obj('gardenbasket_ground', 45.2, 14.4, 15)
    c.movel('carpentry_02_116', 54, 12); c.movel('carpentry_02_54', 54, 8); c.movel('carpentry_02_54', 54, 9)
    c.obj('bag_gunny_ground', 46.4, 17, 20); c.obj('bag_gunny_ground', 47.1, 17.3, 80); c.obj('bucketwood', 43, 17.2, 10)

    # entrada da fazenda
    c.parede('cerca_madeira', 50, 18, 56, 18); c.parede('cerca_madeira', 50, 23, 56, 23)
    c.peca('caixa_correio', 53, 23)

    # ---------- mata em volta ----------
    borda = lambda x, z: z < 1.5 and not 2 < x < 35 or x < 1.6 and (z > 14 or z < 1) or z > 43.3 or x > 53.6 and z > 24 or (x > 46 and z > 36) or (x < 15 and z > 35)
    c.bosque(34, 2.5, borda)
    c.arvore('americanlinden', 18, 13); c.arvore('dogwood', 36, 12); c.arvore('yellowwood', 1, 12, 'jumbo')
    c.mato(70, lambda x, z: borda(x, z) or (x > 46 and z > 25) or (x < 18 and z > 32), 1.5, mix='aarrcfgps')
    c.mato(90, lambda x, z: True, 1.9, ('grama', 'tx_terra_grama_0'), 'ccrfcrp')
