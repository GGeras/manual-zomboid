"""Lago: água com margem de areia, píer de madeira, cabana de toras vista de fora (com telhado), pesca, acampamento e mata."""
CENA = ('Lago', 'Pesca e lago', 48, 44, 16.5)
MATO = ('grama', 'tx_terra_grama_0')


def monta(c):
    c.piso('grama', 0, 0, 47, 43)
    for x, z, a, b in ((8, 8, 6, 4), (40, 6, 6, 4), (6, 36, 5, 5)):
        c.mancha('tx_terra_grama_0', x, z, a, b)
    e = c.R.getstate(); c.mancha('areia', 30, 28, 16, 12.5, irregular=.3); c.R.setstate(e); c.mancha('agua', 30, 28, 14, 10.6, irregular=.3)
    c.caminho('terra', [(0, 14), (8, 14), (14, 16), (17, 20)], 1, so=MATO)
    c.mancha('terra', 14, 16, 5.5, 3.6, so=MATO)
    # ---------- píer (x 23..24) com a ponta larga ----------
    c.piso('tabuas_largas', 23, 14, 24, 28); c.piso('tabuas_largas', 22, 26, 26, 29)
    c.movel('furniture_seating_outdoor_01_25', 22, 27); c.movel('carpentry_02_52', 26, 26)
    for n, x, z, g in (('fishingrod_modern', 25, 29, 160), ('fishingrod_crafted', 24.2, 28.7, 190), ('fishingtackle', 23.2, 28.6, 20), ('bucket_ground', 25.4, 27.6, 0), ('largemouthbass_ground', 25.4, 28.2, 40), ('bluegill_ground', 25.1, 28.1, 80),
                       ('cooler_ground', 22.3, 26.2, 10), ('fishingnet', 26, 28.6, 0), ('lantern_hurricane', 22.2, 29, 0), ('canoepadel', 23, 24.6, 85), ('beerbottleground', 23.2, 27.7, 0)):
        c.obj(n, x, z, g)
    # ---------- cabana artesanal, de fora e com telhado (x 8..12, z 8..12) ----------
    c.casa(8, 8, 12, 12, 'tora', 'tora', 'tabuas_largas', teto='tabuas_largas')
    c.abrir(10, 13, 'n', 'porta'); c.movel('walls_logs_40', 10, 13, 'N', livre=True); c.abrir(12, 13, 'n', 'janela'); c.abrir(13, 10, 'o', 'janela')
    c.piso('tabuas_largas', 8, 13, 12, 14)
    c.movel('furniture_seating_outdoor_01_0', 11, 13, 'S'); c.movel('carpentry_02_54', 8, 13); c.peca('lenha_empilhada', 14, 9); c.peca('lenha_empilhada', 14, 10); c.peca('lenha_empilhada', 14, 11)
    c.movel('constructedobjects_signs_01_68', 7, 14); c.obj('axe_old', 15.2, 11.8, 30); c.veg('tocos', 23, 16, 11); c.ocupado[16, 11] = 'toco'
    # ---------- acampamento na margem ----------
    c.peca('fogueira', 15, 17); c.movel('crafted_02_58', 14, 15, 'S'); c.movel('crafted_02_58', 17, 17, 'E'); c.movel('crafted_02_92', 13, 17)
    c.obj('fryingpan', 14.2, 17.9, 20); c.obj('fishfried_ground', 14, 15, 30, .45); c.obj('mug_metal', 15, 15.1, 0, .45); c.obj('fishingtackle', 17, 17.3, 70, .45)
    c.movel('camping_04_48', 4, 18, 'S'); c.movel('furniture_tables_high_01_52', 10, 18, 'S'); c.obj('bluecatfish_ground', 10, 18, 20, .79); c.obj('knifefillet', 10.6, 18.1, 60, .79); c.obj('boxoffishinghooks', 11, 18.1, 0, .79); c.obj('fishingline', 11.2, 17.9, 0, .79)
    c.obj('bighikingbag_ground', 8.2, 19.4, 30); c.movel('crafted_05_74', 5, 24)
    c.obj('log', 13.6, 20.2, 15); c.obj('log', 13.9, 20.8, 30)
    c.carro('offroad', 1, 14, 1, '#3f5540')

    # margem: pedras, juncos, galhos
    def agua(x, z):
        return any(c.tex(x + a, z + b) == 'agua' for a in (-1, 0, 1, 2) for b in (-1, 0, 1, 2) if x + a >= 0 and z + b >= 0)
    c.mato(70, agua, 1.05, ('areia',), 'pccps')
    c.mato(24, lambda x, z: True, 1.8, ('areia',), 'pcg')
    for n, x, z, g in (('deer', 40, 10, 170), ('doe', 42, 11.4, 150), ('rabbit', 17.6, 9.6, 80), ('raccoon', 19, 13, 120)):
        c.bicho(n, x, z, g); c.ocupado[int(x + .5), int(z + .5)] = 'bicho'
    c.bosque(84, 2.45, lambda x, z: not (6 < x < 26 and 6 < z < 23) and not (2 < x < 13 and 10 < z < 26) and z < 42.6, em=MATO)
    c.mato(130, lambda x, z: not (8 <= x <= 13 and 8 <= z <= 15), 1.25, MATO, 'arrcsfgplf')
