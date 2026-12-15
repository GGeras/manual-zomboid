"""Estrada: rodovia de duas mãos cortando a mata, engavetamento, barreira policial abandonada e acostamento."""
CENA = ('Estrada', 'Estrada e viagem', 60, 30, 15)


def monta(c):
    c.piso('grama', 0, 0, 59, 29)
    for x, z, a, b in ((12, 5, 8, 3), (44, 25, 9, 3), (30, 4, 5, 2), (8, 26, 6, 2)):
        c.mancha('tx_terra_grama_0', x, z, a, b)
    c.piso('cascalho', 0, 9, 59, 20); c.piso('asfalto', 0, 11, 59, 18)
    for x in range(60):
        c.peca('faixa_rua', x, 15, x % 2); c.peca('faixa_rua', x, 11, 2); c.peca('faixa_rua', x, 18, 2)
    c.caminho('terra', [(36, 20), (38, 25), (37, 30)], 1.3, so=('grama', 'tx_terra_grama_0', 'cascalho'))
    # ---------- engavetamento ----------
    for t, x, z, r, cor, g in (('carnormalsmash_front', 17, 12, 1, '#7d2f2b', 14), ('suvcrash_rear', 22, 12, 1, '#3d4a57', -8), ('carstationwagonsmash_front', 26, 16, 1, '#8c7a55', 22), ('van_burnt', 11, 16, 1, None, 6),
                              ('pickupvancrash_left', 31, 12, 3, '#5a6b4f', 30), ('smallcar_burnt', 34, 16, 1, None, -16), ('taxi', 5, 12, 1, None, 0), ('normal', 49, 16, 3, '#9aa3ab', 0), ('pickup', 54, 12, 1, '#4b3a2c', 0)):
        c.carro(t, x, z, r, cor, g)
    for x, z, n in ((21, 14, 3), (25, 13, 1), (30, 16, 5), (16, 15, 0), (33, 13, 14), (28, 18, 2), (12, 13, 10)):
        c.veg('d_trash_1', n, x, z)
    c.obj('muffler', 20.6, 14.3, 40); c.obj('lugwrench', 25.7, 15.2, 70); c.obj('gascan_ground', 30.2, 15, 20)
    c.obj('duffelbag_ground', 24.2, 18.3, 30); c.obj('bighikingbag_ground', 29.4, 13.3, 80); c.obj('doll', 25, 18.4, 60); c.obj('firstaidkit_camping', 23, 15.8, 20)
    for x, z, n in ((19, 14, 1), (27, 14, 3), (32, 15, 2), (14, 18, 4)):
        c.veg('blood_floor', n, x, z)
    # ---------- barreira policial ----------
    c.carro('carnormallights-vehicle_carlights_police', 42, 12, 0, None, 62)
    for z in (11, 12, 17, 18):
        c.movel('construction_01_8', 40, z, 'E')
    for z in (13, 16):
        c.peca('barreira_concreto', 40, z)
    for x, z in ((38.4, 12), (38.2, 14.4), (38.6, 18), (37, 11.2), (46, 11.3), (46.4, 18)):
        c.peca('cone_transito', x, z)
    for z in (11, 18):
        c.peca('barril_transito', 47, z)
    c.movel('lighting_outdoor_01_49', 41, 10, 'S'); c.movel('lighting_outdoor_01_49', 41, 19, 'N')
    c.movel('location_military_generic_01_22', 44, 19); c.movel('furniture_storage_02_28', 45, 19); c.obj('boxofshotgunshells', 45, 19.1, 10, .4); c.obj('doublebarrelshotgun', 41.3, 16.8, 30)
    # ---------- beira da estrada ----------
    c.peca('placa_curva', 9, 20); c.peca('placa_pare', 35, 20); c.peca('bueiro', 20, 17)
    c.parede('cerca_arame', 3, 21, 8, 21); c.parede('cerca_arame', 12, 21, 34, 21); c.parede('cerca_arame', 42, 21, 60, 21)
    for x, z, n in ((6, 14, 1), (15, 17, 3), (24, 17, 6), (37, 13, 4), (45, 17, 0), (52, 14, 7), (56, 17, 2), (2, 16, 5), (47, 12, 8), (29, 12, 9)):
        c.veg('d_streetcracks_1', n, x, z)
    for x in range(2, 60, 5):
        c.veg('d_generic_1', c.sorteia(c.CAPIM), x, 10 if x % 2 else 19)
    c.bicho('deer', 48.5, 6, -120); c.bicho('doe', 50.6, 5.2, 60); c.bicho('raccoon', 28.4, 19.6, 30)
    for q in ((48, 6), (49, 6), (50, 5), (51, 5)):
        c.ocupado[q] = 'bicho'
    c.bosque(62, 2.5, lambda x, z: z < 7.6 or z > 22.4 and not (8 < x < 15 and z < 27))
    c.mato(130, lambda x, z: True, 1.25, ('grama', 'tx_terra_grama_0'), 'aarrcfgpss')
