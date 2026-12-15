"""Academia: salão de musculação com espelho, esteiras, ringue, recepção, vestiário com chuveiros, calçada e estacionamento."""
CENA = ('Academia', 'Academia e treino', 34, 30, 13)


def monta(c):
    c.piso('grama', 0, 0, 33, 29)
    c.piso('calcada', 2, 19, 31, 20); c.piso('asfalto', 0, 21, 33, 28); c.piso('calcada', 0, 29, 33, 29)
    # salão x 9..29, vestiário x 4..8 (z 3..17)
    c.casa(4, 3, 29, 17, 'tijolo', 'reboco_cinza', 'concreto_escuro')
    c.piso('azulejo_branco', 4, 3, 8, 17); c.piso('granito', 23, 11, 29, 17)
    c.parede('tx_parede_banheiro_0', 4, 3, 9, 3); c.parede('tx_parede_banheiro_0', 4, 3, 4, 18)
    c.divisoria('reboco_cinza', 9, 3, 9, 18); c.abrir(9, 12, 'o', 'porta')
    c.divisoria('tx_parede_banheiro_0', 4, 9, 9, 9); c.abrir(7, 9, 'n', 'porta')
    for x in (25, 26):
        c.abrir(x, 18, 'n', 'vao')
    # ---------- espelhos e pesos livres no fundo ----------
    for k, x in enumerate(range(10, 22)):
        c.movel('recreational_sports_01_%d' % (74, 76, 75)[k % 3], x, 3, 'S', livre=True)
    for x in (10, 12, 14, 16, 18, 20):   # halteres nos apoios baixos
        c.movel('furniture_tables_low_01_3', x, 4)
        for dx in (-.2, .02, .24):
            c.obj('dumbbell', x + dx, 4, 0, .47)
    for x in (10, 13, 16, 19):   # banco com a barra no apoio
        c.movel('recreational_sports_01_41', x, 6, 'S'); c.obj('barbell', x, 6.05, 0, .38)
    for x, z, g in ((11.6, 6.6, 12), (14.5, 7, 70), (17.6, 6.4, -20), (20.9, 7.2, 40), (20.5, 5.6, 0)):
        c.obj('dumbbell', x, z, g)
    c.obj('barbell', 22.2, 5.4, 90); c.obj('barbell', 22.9, 5.4, 90)
    # ---------- esteiras ----------
    for z in (4, 6, 8):
        c.movel('recreational_sports_01_39', 27, z, 'E')
    c.movel('location_community_medical_01_9', 23, 3, 'S'); c.movel('location_business_office_generic_01_49', 25, 3, 'S')
    c.movel('vegetation_indoor_01_9', 29, 3)
    for z in (10, 11):
        c.movel('furniture_storage_02_0', 10, z, 'E')
    c.movel('location_restaurant_bar_01_25', 16, 10); c.obj('canteenclay_ground', 24.2, 4, 0); c.obj('dumbbell', 25, 8.6, 30); c.obj('dumbbell', 23.6, 9.4, 70); c.movel('walls_decoration_01_42', 27, 3, 'S', livre=True)
    # ---------- colchonetes ----------
    for x in (18, 20, 22):
        c.movel('recreational_sports_01_35', x, 9, 'N')
    c.obj('soccerball', 19.1, 10.6); c.obj('bathtowel', 21, 9.4, 30)
    # ---------- ringue ----------
    c.piso('carpete_azul', 11, 12, 15, 16); c.cercado('cordas_ringue', 11, 12, 15, 16)
    c.movel('location_restaurant_bar_01_25', 12, 13); c.obj('bucket_ground', 14.9, 12.2, 20); c.obj('bathtowel', 13.2, 15.1, 30)
    for z in (12, 14):
        c.movel('furniture_seating_indoor_03_65', 17, z, 'W')
    c.obj('duffelbag_ground', 18.2, 13.6, 20); c.obj('bag_gunny_ground', 18.1, 15.6, 70)
    # ---------- recepção ----------
    for x in (25, 26, 27):
        c.movel('fixtures_counters_01_37', x, 13, 'S')
    c.movel('location_shop_accessories_01_1', 25, 13, 'S', livre=True); c.obj('clipboard', 26.2, 13, 15, .88); c.obj('bathtowel', 27, 13, 0, .88)
    c.movel('furniture_seating_indoor_02_5', 26, 12, 'S')
    c.movel('location_shop_accessories_01_17', 23, 12, 'E'); c.movel('location_shop_accessories_01_19', 23, 13, 'E')
    c.movel('furniture_seating_indoor_03_25', 23, 15, 'E'); c.movel('furniture_seating_indoor_03_25', 23, 17, 'E'); c.movel('furniture_tables_low_01_3', 24, 16)
    c.movel('vegetation_indoor_01_17', 29, 12); c.movel('trashcontainers_01_20', 29, 17)
    # ---------- vestiário ----------
    for x in (4, 5, 6):
        c.movel('fixtures_bathroom_01_32', x, 3, 'S')
    c.movel('fixtures_bathroom_01_0', 8, 4, 'W'); c.movel('fixtures_bathroom_01_0', 8, 6, 'W')
    c.movel('fixtures_sinks_01_14', 4, 6, 'E'); c.movel('fixtures_sinks_01_14', 4, 7, 'E')
    for x in (4, 5, 6):
        c.movel('furniture_storage_02_0', x, 9, 'S')
    for z in (11, 12, 13, 14, 15, 16):
        c.movel('furniture_storage_02_0', 4, z, 'E')
    for z in (11, 14):
        c.movel('furniture_seating_indoor_03_65', 6, z, 'W')
    c.obj('bathtowel', 6, 11.3, 20, .45); c.obj('bathtowel', 7.4, 16.6, 60); c.obj('duffelbag_ground', 6.9, 14.2, -30); c.movel('trashcontainers_01_20', 8, 17)
    # ---------- fora: calçada, vagas, carros ----------
    for x in (3, 7, 11, 15, 19):
        for z in (21, 22, 23, 24, 25):
            c.peca('faixa_rua', x, z, 3)
    c.carro('smallcar', 4, 21, 0, '#3c5a7d'); c.carro('carnormalsmash_front', 8, 21, 2, '#8a8f94'); c.carro('suv', 16, 21, 0, '#2f3b33'); c.carro('van', 25, 26, 1, '#b9b3a4')
    c.movel('furniture_seating_outdoor_01_0', 20, 19, 'S'); c.movel('trashcontainers_01_21', 22, 19); c.movel('trashcontainers_01_10', 30, 19, 'S')
    c.peca('poste_rua', 13, 20); c.peca('poste_rua', 28, 20); c.peca('hidrante', 2, 20); c.peca('bueiro', 24, 24)
    for x, z, n in ((23, 22, 3), (30, 22, 10), (12, 20, 0), (5, 26, 15)):
        c.veg('d_trash_1', n, x, z)
    for x, z, n in ((10, 24, 2), (20, 27, 5), (27, 23, 1), (2, 24, 6)):
        c.veg('d_streetcracks_1', n, x, z)
    for x in (5, 7, 9, 11, 13, 15, 17):
        c.veg('vegetation_ornamental_01', 9, x, 18); c.ocupado[x, 18] = 'arbusto'
    c.bosque(13, 2.4, lambda x, z: z < 2 or x < 3 or (x > 30.6 and z < 9))
    c.mato(40, lambda x, z: True, 1.3)
