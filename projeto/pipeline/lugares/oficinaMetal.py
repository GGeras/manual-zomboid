"""Oficina de metal: forja, bigorna, bancadas, solda, prateleiras, estoque e pátio com carvão e sucata."""
CENA = ('Oficina de metal', 'Metalurgia e ferraria', 34, 28, 16)


def monta(c):
    c.piso('grama', 0, 0, 33, 27)
    c.mancha('cascalho', 16, 21, 17, 5.5, irregular=.2); c.piso('concreto', 3, 2, 25, 17)
    c.casa(4, 3, 23, 15, 'bloco_bege', 'bloco_pintado', 'concreto_escuro')
    c.divisoria('bloco_pintado', 17, 3, 17, 10); c.abrir(17, 8, 'o', 'vao')
    for x in (10, 11, 12, 13):
        c.abrir(x, 16, 'n', 'vao')
    for x, z, l in ((7, 3, 'n'), (12, 3, 'n'), (20, 3, 'n'), (4, 12, 'o')):
        c.abrir(x, z, l, 'janela')
    # ---------- forja no centro, com a bigorna no toco e o balde de têmpera ----------
    c.piso('concreto', 8, 6, 13, 10)
    c.movel('crafted_02_52', 10, 7); c.obj('charcoal_ground', 8.2, 8.4, 20); c.obj('charcoal_ground', 8.7, 8.7, 60)
    c.veg('tocos', 25, 12, 8); c.ocupado[12, 8] = 'toco'; c.obj('blacksmithanvil', 12, 8, 90, .55)
    c.obj('hammerforged', 11.2, 8.8, 40); c.obj('metalworkingpliers', 11.7, 9.3, 80); c.obj('bucketforged', 13.2, 7.2); c.obj('ironbarstock', 13.1, 9, 10); c.obj('ironbarstock', 13.2, 9.3, 14)
    # ---------- bancada e painel de ferramentas no fundo ----------
    for x in (5, 7, 9):
        c.movel('location_business_machinery_01_16', x, 3, 'S')
    for x in (5, 9):
        c.movel('location_business_machinery_01_24', x, 3, 'S', livre=True)
    c.movel('industry_04_20', 5, 3, 'S', livre=True)
    for n, x, g in (('ballpeenhammer', 6, 30), ('metalworkingfile', 6.6, 80), ('metalworkingchisel', 7.1, 20), ('calipers', 7.7, 50), ('hacksawground', 8.5, 10), ('ironingot', 9.2, 0), ('ironingot', 9.4, 30)):
        c.obj(n, x, 3.05, g, .88)
    c.obj('crudebenchvise', 10, 3, 0, .88)
    c.movel('crafted_01_72', 12, 3, 'S'); c.movel('location_business_machinery_01_32', 14, 3, 'S'); c.movel('location_business_machinery_01_32', 15, 3, 'S')
    # segunda bancada, bigorna de bancada e peças prontas
    c.movel('location_business_machinery_01_16', 4, 5, 'E'); c.obj('benchanvil', 4, 5.2, 30, .88); c.obj('crowbarforged', 4, 6.2, 80, .88)
    c.movel('crafted_04_96', 14, 12, 'S'); c.movel('location_business_machinery_01_32', 13, 14, 'N'); c.movel('crafted_02_95', 14, 10)
    c.movel('furniture_shelving_01_26', 9, 14, 'S'); c.movel('crafted_01_24', 16, 6); c.movel('crafted_01_25', 16, 5); c.movel('carpentry_02_52', 8, 6)
    for n, x, g in (('hammerforged', 14, 20), ('axe_old', 14.9, 60)):
        c.obj(n, x, 12, g, .8)
    for k, (n, x, yy) in enumerate((('ironingot', 17.1, 1.0), ('ironingot', 17.6, 1.0), ('copperingot', 18, 1.0), ('ironscrap', 19.2, 1.0), ('gascan_ground', 20, 1.0), ('bucketforged', 21.3, 1.0), ('heavychain', 22, 1.0))):
        c.obj(n, x, 3, k * 30, yy)
    # ---------- solda ----------
    c.movel('furniture_tables_high_01_50', 6, 12, 'S'); c.obj('metalsheet', 6.2, 12, 0, .8); c.obj('blowtorchground', 7, 12.1, 40, .8); c.obj('weldingrods', 6.9, 11.8, 10, .8)
    c.movel('industry_03_65', 4, 10); c.movel('industry_03_105', 4, 12); c.movel('industry_03_107', 4, 13); c.movel('industry_03_22', 4, 8, livre=True)
    c.movel('location_restaurant_bar_01_25', 7, 13)
    # ---------- estoque (x 17..23) ----------
    for x in (17, 19, 21):
        c.movel('furniture_shelving_01_26', x, 3, 'S')
    c.movel('construction_01_5', 22, 6); c.movel('construction_01_5', 22, 8)
    for k in range(5):
        c.obj('metalsheet', 22, 6, k * 4, .16 + k * .03); c.obj('ironbarstock', 21.8 + k * .12, 8, 90, .16)
    c.movel('crafted_01_24', 18, 10); c.movel('crafted_01_24', 19, 10); c.movel('crafted_01_25', 18, 11); c.movel('furniture_storage_02_24', 22, 10); c.movel('furniture_storage_02_26', 23, 11)
    c.obj('ironscrap', 20.4, 7.2); c.obj('ironore', 20.9, 7.6, 30); c.obj('ironchunk', 20.3, 8, 60); c.obj('copperscrap', 19.4, 8.6, 10)
    # balcão de atendimento
    for x in (20, 21, 22):
        c.movel('fixtures_counters_01_37', x, 13, 'S')
    c.movel('location_shop_accessories_01_1', 20, 13, 'S', livre=True); c.obj('clipboard', 21.2, 13, 20, .88); c.movel('location_business_office_generic_01_16', 23, 13, 'W')
    c.obj('broom', 16.2, 14.6, 60); c.veg('overlay_grime_floor_01', 2, 11, 10); c.veg('overlay_grime_floor_01', 5, 7, 9); c.veg('overlay_grime_floor_01', 8, 15, 12)
    # ---------- pátio ----------
    c.carro('pickup', 25, 18, 0, '#54606b'); c.carro('carnormalsmash_front', 29, 18, 2, '#7a4a35', ferrugem=.7); c.carro('utilitytrailer', 18, 20, 1)
    c.movel('crafted_02_48', 3, 19); c.movel('crafted_02_49', 5, 19); c.peca('lenha_empilhada', 1, 18); c.peca('lenha_empilhada', 1, 19); c.peca('lenha_empilhada', 1, 20)
    c.movel('location_business_machinery_01_52', 26, 11); c.movel('location_business_machinery_01_51', 26, 12); c.movel('location_business_machinery_01_41', 27, 12)
    c.movel('construction_01_4', 28, 9); c.movel('construction_01_5', 30, 9); c.movel('trashcontainers_01_14', 27, 5, 'S'); c.movel('crafted_01_24', 27, 8)
    for n, x, z, g in (('muffler', 28.6, 13.4, 60), ('ironscrap', 29.4, 14.2, 0), ('heavychain', 13.8, 18.4, 0), ('gascan_ground', 24, 20, 20), ('log', 6.8, 21, 20), ('charcoal_ground', 4.1, 20.6, 0)):
        c.obj(n, x, z, g)
    c.movel('lighting_outdoor_01_49', 15, 18, 'S'); c.movel('furniture_seating_outdoor_01_0', 6, 17, 'S')
    c.parede('cerca_tela_alta', 1, 1, 33, 1); c.parede('cerca_tela_alta', 1, 1, 1, 26); c.parede('cerca_tela_alta', 33, 1, 33, 26)
    c.veg('d_trash_1', 14, 26, 15); c.veg('d_trash_1', 17, 24, 7)
    c.arvore('virginiapine', 2, 24, 'jumbo'); c.arvore('dogwood', 31, 4, 'jumbo'); c.arvore('riverbirch', 8, 25, 'jumbo'); c.arvore('yellowwood', 30, 25, 'jumbo')
    c.mato(50, lambda x, z: True, 1.2, ('grama',), 'arccrpgf'); c.mato(18, lambda x, z: True, 2, ('cascalho',), 'cpg')
