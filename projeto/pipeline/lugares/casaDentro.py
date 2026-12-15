"""Casa por dentro: sala, cozinha, quarto, banheiro e canto de suprimentos de um sobrevivente, com quintal."""
CENA = ('Casa por dentro', 'Interior da casa', 30, 28, 14)


def monta(c):
    c.piso('grama', 0, 0, 29, 27)
    c.piso('calcada', 0, 25, 29, 25); c.piso('asfalto', 0, 26, 29, 27); c.piso('concreto', 13, 19, 14, 24); c.piso('concreto', 23, 18, 26, 24)
    c.casa(4, 3, 21, 17, 'siding', 'bege', 'madeira')
    # quarto x 4..10 z 3..9; banheiro x 11..14 z 3..7; cozinha x 15..21 z 3..9; sala embaixo
    c.piso('azulejo_branco', 11, 3, 14, 7); c.piso('cozinha', 15, 3, 21, 9); c.piso('carpete_marrom', 4, 3, 10, 9)
    c.parede('azul_claro', 4, 3, 11, 3); c.parede('azul_claro', 4, 3, 4, 10); c.parede('tx_parede_banheiro_0', 11, 3, 15, 3); c.parede('verde_claro', 15, 3, 22, 3)
    c.divisoria('bege', 11, 3, 11, 10); c.divisoria('bege', 15, 3, 15, 8)
    c.divisoria('bege', 4, 10, 11, 10); c.divisoria('bege', 11, 8, 15, 8)
    c.abrir(9, 10, 'n', 'porta'); c.abrir(13, 8, 'n', 'porta')
    for x, z, l in ((6, 3, 'n'), (4, 6, 'o'), (18, 3, 'n'), (4, 13, 'o')):
        c.abrir(x, z, l, 'janela')
    c.abrir(13, 18, 'n', 'porta')
    # quarto
    c.movel('furniture_bedding_01_25', 6, 4, 'S'); c.movel('furniture_storage_01_52', 5, 4, 'S'); c.movel('furniture_storage_01_52', 8, 4, 'S')
    c.movel('lighting_indoor_02_31', 5, 4, y=-.3, livre=True); c.movel('furniture_storage_02_42', 9, 3, 'S'); c.movel('furniture_storage_01_13', 4, 8, 'E')
    c.movel('floors_rugs_02_5', 7, 7, livre=True); c.movel('fixtures_windows_curtains_01_54', 6, 3, 'S', livre=True)
    c.obj('baseballbat_nails', 8.6, 7, 35); c.obj('bighikingbag_ground', 10, 6.2, 20); c.obj('flashlightground', 8, 4, 40, .55)
    # banheiro
    c.movel('fixtures_bathroom_01_25', 11, 3, 'S'); c.movel('fixtures_bathroom_01_0', 13, 3, 'S'); c.movel('fixtures_sinks_01_12', 14, 3, 'S')
    c.movel('fixtures_bathroom_01_28', 14, 3, 'S', livre=True); c.movel('floors_rugs_01_52', 12, 6, 'N', livre=True); c.obj('bathtowel', 14, 6.4, 20); c.obj('bandage', 12, 5.1, 10)
    # cozinha
    c.movel('fixtures_counters_01_44', 15, 3)
    for x in (16, 17, 18, 19):
        c.movel('fixtures_counters_01_45', x, 3, 'S')
    c.movel('fixtures_sinks_01_22', 18, 3, 'S', livre=True)
    c.movel('appliances_cooking_01_5', 20, 3, 'S'); c.movel('appliances_refrigeration_01_0', 21, 3, 'S')
    for x in (16, 17, 19):
        c.movel('fixtures_counters_01_26', x, 3, 'S', livre=True)
    c.movel('fixtures_counters_01_45', 15, 4, 'E'); c.movel('appliances_cooking_01_25', 15, 4, 'E', livre=True); c.movel('appliances_cooking_01_56', 16, 3, 'S', livre=True)
    c.obj('cookingpotground', 20, 3, 20, .98); c.obj('knife', 17, 3.1, 50, .88); c.obj('cabbage_ground', 17.3, 3, 0, .88); c.obj('bread', 19, 3, 15, .88)
    c.movel('furniture_tables_high_01_8', 18, 6, 'S')
    for x, z, f in ((18, 5, 'S'), (19, 5, 'S'), (18, 7, 'N'), (19, 7, 'N')):
        c.movel('furniture_seating_indoor_02_5', x, z, f)
    for n, x, z in (('canclosedbolognese', 17.8, 6), ('canclosedcorn', 18.05, 6.2), ('canclosedpeas', 18, 5.85), ('mugred', 18.8, 6.1), ('canteenclay_ground', 19.1, 5.9), ('bowlsoup_ground', 19.2, 6.2)):
        c.obj(n, x, z, 0, .8)
    c.movel('trashcontainers_01_20', 21, 5); c.movel('furniture_storage_02_24', 21, 8); c.movel('furniture_storage_02_24', 21, 9); c.movel('furniture_storage_02_24', 21, 9, y=.6, livre=True)
    # sala
    c.movel('floors_rugs_01_16', 5, 12, livre=True)
    c.movel('furniture_seating_indoor_03_33', 6, 11, 'S'); c.movel('furniture_seating_indoor_03_25', 4, 14, 'E'); c.movel('furniture_seating_indoor_03_25', 9, 14, 'W')
    c.movel('furniture_tables_low_01_13', 6, 13); c.obj('lantern_hurricane', 6, 13, 0, .46); c.obj('handgun', 6.3, 13.2, 60, .46)
    c.movel('furniture_storage_01_52', 6, 17, 'N'); c.movel('appliances_television_01_1', 6, 17, 'N', .13)
    c.movel('furniture_shelving_01_40', 4, 11, 'E'); c.movel('furniture_shelving_01_40', 4, 12, 'E'); c.movel('vegetation_indoor_01_9', 4, 17)
    c.movel('lighting_indoor_01_37', 12, 11, 'S', livre=True)
    # canto de suprimentos e bancada
    c.movel('carpentry_02_5', 16, 10, 'S'); c.movel('carpentry_02_5', 17, 10, 'S'); c.obj('hammer', 16, 10, 40, .8); c.obj('ducttape', 16.4, 10.1, 0, .8); c.obj('screwdriver', 17, 10.1, 70, .8); c.obj('axe_old', 17.2, 9.9, 10, .8)
    c.movel('furniture_shelving_01_26', 19, 10, 'S')
    for x, z, n in ((20, 14, 'gascan_ground'), (20.6, 14.5, 'gascan_ground'), (21, 13, 'cooler_ground'), (19.4, 15.4, 'bucket_ground')):
        c.obj(n, x, z, 25)
    c.movel('furniture_tables_high_01_26', 12, 11, 'S'); c.movel('furniture_seating_indoor_02_5', 12, 12, 'N'); c.obj('clipboard', 12.6, 11, 20, .8); c.obj('manpackradio_ground', 13, 11, 0, .8)
    c.movel('floors_rugs_02_2', 13, 16, livre=True); c.movel('furniture_storage_01_9', 10, 17, 'N'); c.movel('vegetation_indoor_01_17', 11, 17)
    for x, n in ((18.8, 'canclosedsoup'), (19.2, 'canclosedpeas'), (19.6, 'canclosedcorn'), (20, 'canclosedtomatoes'), (20.3, 'canclosedchilli')):
        c.obj(n, x, 10, 0, 1.0)
    c.obj('duffelbag_ground', 18.6, 12.4, 30); c.obj('firstaidkit_camping', 17, 13.2, 10)
    c.movel('furniture_storage_02_25', 21, 16); c.movel('furniture_storage_02_26', 20, 16); c.movel('furniture_bedding_01_57', 17, 14, 'S')
    c.movel('furniture_storage_01_9', 12, 8, 'S'); c.movel('walls_decoration_01_42', 4, 15, 'E', livre=True)
    # quintal
    c.carro('carstationwagon', 24, 18, 0, '#6b4a2f')
    c.movel('location_farm_accesories_01_9', 26, 4, 'S'); c.movel('carpentry_02_54', 23, 5); c.movel('carpentry_02_54', 23, 6); c.movel('appliances_cooking_01_35', 25, 9); c.movel('camping_01_9', 26, 12, 'S')
    c.movel('crafted_05_108', 25, 2)
    for x in range(5, 12):
        c.veg('vegetation_ornamental_01', 14 + x % 3, x, 18); c.ocupado[x, 18] = 'canteiro'
    c.movel('trashcontainers_01_0', 22, 19, 'S'); c.movel('trashcontainers_01_16', 22, 20); c.peca('caixa_correio', 12, 24); c.peca('poste_rua', 18, 24); c.peca('hidrante', 5, 24)
    c.parede('cerca_tabua_alta', 1, 1, 29, 1); c.parede('cerca_tabua_alta', 1, 1, 1, 18); c.parede('cerca_branca', 1, 24, 13, 24); c.parede('cerca_branca', 15, 24, 23, 24)
    c.arvore('dogwood', 2, 20, 'jumbo'); c.arvore('easternredbud', 28, 16, 'jumbo'); c.arvore('yellowwood', 17, 21, 'jumbo'); c.arvore('virginiapine', 2, 3, 'jumbo'); c.arvore('americanlinden', 28, 21)
    c.mato(46, lambda x, z: z < 24, 1.4, mix='aafrrcc')
