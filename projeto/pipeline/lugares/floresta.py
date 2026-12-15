"""Floresta: mata fechada com riacho, trilha, clareira com acampamento de caçador e bichos."""
import math

CENA = ('Floresta', 'Mata e sobrevivência', 46, 46, 10)
MATO = ('grama', 'grama_seca', 'tx_terra_grama_0')


def monta(c):
    c.piso('grama', 0, 0, 45, 45)
    for x, z, a, b in ((10, 10, 8, 6), (36, 12, 7, 6), (12, 36, 8, 5), (38, 37, 6, 6), (24, 4, 8, 3)):
        c.mancha('tx_terra_grama_0', x, z, a, b)
    # riacho com margem de areia e vau de pedras
    rio = [(46, 8), (38, 10), (33, 16), (31, 24), (35, 31), (34, 38), (29, 46)]
    c.caminho('areia', rio, 2.7); c.caminho('agua', rio, 1.5)
    c.caminho('terra', [(0, 30), (9, 28), (16, 24), (22, 23), (27, 24), (37, 24), (46, 20)], .9, so=MATO + ('areia',))
    c.mancha('terra', 18, 21, 6.5, 5.2, so=MATO)
    # ---------- acampamento do caçador ----------
    c.movel('camping_04_112', 14, 17, 'S')
    c.peca('fogueira', 19, 22); c.movel('crafted_02_58', 18, 20, 'S'); c.movel('crafted_02_58', 21, 22, 'E'); c.movel('crafted_02_92', 17, 23)
    c.movel('carpentry_01_24', 20, 17, 'S')
    for n, x, z, g in (('huntingknife', 20, 17, 30), ('beef', 20.5, 17.1, 0), ('compassdirectional', 21, 17, 0), ('mug_metal', 21.2, 16.8, 0), ('lantern_hurricane', 20.6, 16.8, 0)):
        c.obj(n, x, z, g, .78)
    c.movel('camping_03_44', 23, 18); c.movel('crafted_05_77', 24, 21)
    c.peca('lenha_empilhada', 15, 23); c.obj('axe_old', 16, 24, 40); c.obj('log', 15.2, 25.2, 10); c.obj('log', 15.6, 25.7, 25); c.veg('tocos', 22, 17, 25); c.obj('handaxe', 17, 25, 20, .42)
    c.obj('cooler_ground', 13.2, 20.6, 15); c.obj('bighikingbag_ground', 18.6, 18.4, 40); c.obj('huntingrifle', 18.5, 20, 88, .45)
    c.obj('cookingpotforgedground', 20, 22.9, 0); c.obj('deadrabbit', 22.4, 19.6, 50)
    c.movel('constructedobjects_signs_01_68', 12, 23)
    # troncos caídos e tocos
    for x, z, g in ((8.4, 24.3, 20), (27.6, 34.2, 75), (39.2, 27.1, 35), (25, 10.2, 100)):
        c.obj('log', x, z, g); c.obj('log', x + .5, z + .3, g + 12)
    for x, z, n in ((10, 19, 24), (26, 28, 22), (40, 17, 16), (6, 34, 27), (27, 14, 23), (15, 11, 2), (21, 34, 3), (41, 30, 28)):
        c.veg('tocos', n, x, z); c.ocupado[x, z] = 'toco'
    for x, z in ((29, 23.2), (30.2, 24.5), (32.6, 24.2), (33.8, 23.3)):
        c.veg('d_generic_1', 24, x, z)
    for x, z, n in ((20.4, 29, 'mushroomgeneric1'), (20.8, 29.3, 'mushroomgeneric1'), (8, 15, 'mushroomgeneric1'), (37.5, 33, 'berrygeneric1'), (26.2, 18.7, 'acorn_ground')):
        c.obj(n, x, z)
    for n, x, z, g in (('deer', 38, 21.6, 210), ('doe', 40, 22.8, 160), ('fawn', 39.4, 24.4, 190), ('rabbit', 25, 31, 60), ('rabbit-cottontail', 11, 31.4, 120), ('raccoon', 28, 21.2, -60), ('turkey', 9, 12.6, 30)):
        c.bicho(n, x, z, g); c.ocupado[int(x + .5), int(z + .5)] = 'bicho'
    # ---------- mata: fechada na borda, aberta em volta da clareira ----------
    c.bosque(210, 2.0, lambda x, z: math.hypot(x - 18.5, z - 21) > 7.4 and not (16 < x < 29 and 22 < z < 33), ('jumbo', 'xl', 'jumbo', 'jumbo', None, 'muda'), MATO)
    c.mato(270, lambda x, z: True, 1.15, MATO, 'arrcsslgpf')
    c.mato(26, lambda x, z: True, 1.6, ('areia',), 'pcp')
