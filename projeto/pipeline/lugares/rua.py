"""Rua residencial: três casas mobiliadas em corte, calçadas, faixa de pedestre, carros abandonados, quintais e praça."""
CENA = ('Rua', 'Cidade e rua', 52, 42, 14)


def monta(c):
    c.piso('grama', 0, 0, 51, 41)
    c.piso('calcada', 0, 18, 51, 19); c.piso('asfalto', 0, 20, 51, 27); c.piso('calcada', 0, 28, 51, 29)
    for x in range(52):
        if not 24 <= x <= 27:
            c.peca('faixa_rua', x, 24, x % 2)
    for z in range(20, 28):
        for x in range(24, 28):
            c.peca('faixa_rua', x, z, 5)

    def lar(x0, z0, x1, z1, fora, sala, quarto, div, cama, guarda, fogao, gelad):
        """Quarto no fundo à esquerda, sala embaixo, cozinha à direita."""
        c.casa(x0, z0, x1, z1, fora, sala, 'madeira')
        c.piso('cozinha', div, z0, x1, z1); c.piso('carpete_marrom', x0, z0, div - 1, z0 + 4)
        c.parede(quarto, x0, z0, div, z0); c.parede(quarto, x0, z0, x0, z0 + 5)
        c.divisoria(sala, div, z0, div, z0 + 5); c.divisoria(sala, x0, z0 + 5, div, z0 + 5); c.abrir(div - 1, z0 + 5, 'n', 'porta')
        c.abrir(x0 + 2, z0, 'n', 'janela'); c.abrir(div + 2, z0, 'n', 'janela'); c.abrir(x0, z0 + 7, 'o', 'janela')
        c.movel(cama, x0 + 1, z0, 'S'); c.movel('furniture_storage_01_52', x0, z0, 'S'); c.movel(guarda, div - 2, z0, 'S')
        c.movel('furniture_seating_indoor_03_33', x0 + 1, z0 + 6, 'S'); c.movel('furniture_tables_low_01_3', x0 + 2, z0 + 8); c.movel('furniture_shelving_01_40', x0, z0 + 9, 'E')
        for k, s in enumerate(('fixtures_counters_01_45', 'fixtures_counters_01_45', fogao, 'fixtures_counters_01_45', gelad)[:x1 - div + 1]):
            c.movel(s, div + k, z0, 'S')
        c.movel('fixtures_sinks_01_22', div + 1, z0, 'S', livre=True)
        c.movel('furniture_seating_indoor_03_25', x0 + 4, z0 + 8, 'W'); c.movel('furniture_storage_01_52', x0 + 1, z1, 'N'); c.movel('appliances_television_01_1', x0 + 1, z1, 'N', .13)
        c.movel('vegetation_indoor_01_9', x0, z0 + 6); c.movel('floors_rugs_02_5', x0 + 3, z0 + 3, livre=True); c.movel('furniture_storage_01_9', div, z1 - 1, 'E'); c.movel('lighting_indoor_01_37', div + 2, z0 + 4, 'S', livre=True)
        c.movel('furniture_tables_high_01_23', div + 2, z0 + 4)
        for a, b, f in ((2, 3, 'S'), (2, 5, 'N'), (3, 4, 'W')):
            c.movel('furniture_seating_indoor_02_5', div + a, z0 + b, f)
        c.obj('mugwhite', div + 2.3, z0 + 3.95, 0, .8); c.obj('bowlsoup_ground', div + 2.1, z0 + 4.25, 0, .8); c.obj('canclosedsoup', div, z0 + .1, 0, .88)
        p = div - 1; c.abrir(p, z1 + 1, 'n', 'porta'); c.piso('concreto', p, z1 + 1, p, 17)
        c.movel('trashcontainers_01_20', x1, z1)
        for x in range(x0, p - 1):
            c.veg('f_flowerbed_1', (x + x0) % 3, x, z1 + 1); c.ocupado[x, z1 + 1] = 'canteiro'
        c.peca('caixa_correio', p + 1, 17)

    lar(3, 3, 13, 13, 'siding', 'bege', 'azul_claro', 9, 'furniture_bedding_01_25', 'furniture_storage_02_42', 'appliances_cooking_01_5', 'appliances_refrigeration_01_0')
    lar(21, 3, 31, 13, 'tijolo', 'amarelo_claro', 'verde_claro', 27, 'furniture_bedding_01_45', 'furniture_storage_01_58', 'appliances_cooking_01_1', 'appliances_refrigeration_01_12')
    lar(38, 3, 48, 13, 'tabua_vermelha', 'reboco_creme', 'laranja_claro', 44, 'furniture_bedding_01_5', 'furniture_storage_01_26', 'appliances_cooking_01_9', 'appliances_refrigeration_01_32')
    # entradas de carro
    for x0, t, cor in ((15, 'carstationwagon', '#5d6f52'), (33, 'modern', '#7a2d2d')):
        c.piso('concreto', x0, 10, x0 + 2, 17); c.carro(t, x0, 11, 0, cor)
    c.parede('cerca_tabua_alta', 1, 1, 51, 1); c.parede('cerca_branca', 1, 17, 8, 17); c.parede('cerca_branca', 20, 17, 26, 17); c.parede('cerca_branca', 37, 17, 43, 17); c.parede('cerca_tabua_alta', 19, 1, 19, 10); c.parede('cerca_tabua_alta', 36, 1, 36, 10)
    c.movel('location_farm_accesories_01_9', 17, 4, 'S'); c.movel('appliances_cooking_01_35', 15, 7); c.movel('camping_01_9', 33, 4, 'S'); c.movel('crafted_05_108', 16, 2)
    # ---------- rua ----------
    for t, x, z, r, cor, g in (('taxi', 6, 25, 1, None, 0), ('carnormalsmash_front', 17, 21, 3, '#8d9196', 12), ('suv', 30, 25, 1, '#2d3a4a', 0), ('van_burnt', 38, 21, 1, None, -9), ('ambulance_burnt', 45, 25, 1, None, 0)):
        c.carro(t, x, z, r, cor, g)
    for x in (4, 19, 35, 49):
        c.peca('poste_rua', x, 18)
    for x in (11, 29, 43):
        c.peca('poste_rua', x, 29)
    c.peca('hidrante', 22, 18); c.peca('hidrante', 40, 29); c.peca('placa_pare', 23, 28); c.peca('caixa_correio_azul', 28, 18); c.peca('bueiro', 12, 23); c.peca('bueiro', 42, 23)
    for x, t in ((10, 0), (11, 16), (29, 0), (46, 0), (47, 16)):
        c.movel('trashcontainers_01_%d' % t, x, 19, 'S' if t == 0 else None)
    c.movel('furniture_seating_outdoor_01_0', 14, 28, 'N'); c.movel('furniture_seating_outdoor_01_0', 32, 28, 'N'); c.movel('trashcontainers_01_21', 17, 28)
    for x, z, n in ((9, 20, 10), (15, 23, 3), (29, 21, 0), (36, 23, 17), (44, 22, 5), (3, 28, 1), (34, 19, 14), (22, 26, 2), (48, 19, 20)):
        c.veg('d_trash_1', n, x, z)
    for x, z, n in ((5, 22, 1), (14, 26, 3), (21, 23, 6), (33, 22, 4), (41, 26, 0), (49, 21, 7), (10, 24, 5), (29, 26, 2)):
        c.veg('d_streetcracks_1', n, x, z)
    for x, z, n in ((20, 23, 1), (22, 23, 2), (37, 24, 3)):
        c.veg('blood_floor', n, x, z)
    c.obj('bighikingbag_ground', 22.4, 24.4, 30); c.obj('baseballbat', 22.8, 21.4, 70); c.obj('doll', 35.2, 22.2, 20)
    # ---------- praça do outro lado ----------
    c.caminho('calcada', [(26, 29), (26, 35), (14, 36), (0, 36)], .9); c.caminho('calcada', [(26, 35), (40, 36), (52, 35)], .9)
    c.mancha('areia', 38, 32.2, 5, 2.2, so=('grama',))
    c.movel('location_community_park_01_17', 35, 31, 'S'); c.movel('location_community_park_01_51', 38, 31, 'N')
    c.movel('furniture_seating_outdoor_01_0', 29, 33, 'S'); c.movel('furniture_seating_outdoor_01_0', 19, 33, 'S'); c.movel('camping_01_9', 9, 32, 'S'); c.movel('camping_01_9', 14, 32, 'S')
    c.movel('trashcontainers_01_21', 28, 34)
    for x in range(20, 25):
        c.veg('f_flowerbed_1', x % 3, x, 31); c.ocupado[x, 31] = 'canteiro'
    for e, x, z in (('dogwood', 2, 15), ('easternredbud', 34, 8), ('yellowwood', 18, 8), ('americanlinden', 50, 15), ('carolinasilverbell', 50, 6), ('dogwood', 22, 15)):
        c.arvore(e, x, z, 'jumbo')
    c.bosque(30, 2.8, lambda x, z: z > 29.6, em=('grama',))
    c.bicho('raccoon', 12.4, 20.4, 60); c.bicho('kitten', 20.4, 16, 30); c.bicho('rabbit', 17.5, 39, 40)
    c.mato(110, lambda x, z: True, 1.3, ('grama',), 'aaffrcc')
