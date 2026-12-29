#!/usr/bin/env python3
"""add_worlditems.py — junta objetos ORIGINAIS do jogo (models_X/WorldItems/*.fbx, FBX binário) em assets/pz/models.js e tex.js.
Uso (de projeto/): python pipeline/pz/add_worlditems.py "<...>/ProjectZomboid/media" [--so chave ...] [--todos]
A chave no catálogo é `objeto.<chave>`. Cada linha de ITENS = chave: (arquivo em WorldItems, maior lado em metros, textura em media/textures ou None = mesmo nome do arquivo).
Tamanhos reais aproximados (m); a textura é a do jogo. Eixo vertical: `up_z=True` na 4ª posição quando o item vem deitado."""
import sys, os, json, base64
sys.path.insert(0, os.path.dirname(__file__)); from fbxbin import fbx_bin
HERE = os.path.dirname(os.path.abspath(__file__)); PZ = os.path.join(HERE, '..', '..', 'assets', 'pz')
ITENS = {
  'generator': ('Generator', .62), 'metalbarrel': ('MetalBarrel', .9), 'crate_basic': ('Crate_Basic', .6), 'crate_low': ('Crate_Low', .5),
  'crate_high': ('Crate_High', .75), 'woodencrate_low': ('WoodenCrate_Low', .5), 'woodencrate_high': ('WoodenCrate_High', .75),
  'bucket': ('Bucket', .3), 'carbattery': ('CarBattery', .3), 'carjack': ('CarJack', .5), 'cardoor': ('CarDoor', 1.1), 'carseat': ('CarSeat', .7),
  'camera': ('Camera', .15), 'cdplayer': ('CDplayer', .2), 'candelabra': ('Candelabra', .35), 'alarmclock': ('AlarmClock', .12),
  'anvil_block': ('Anvil_Block', .35), 'bellows': ('Bellows', .5), 'basketball': ('BasketBall', .24), 'canteen_military': ('Canteen_Military_Floor', .22),
  'doctorbag': ('DoctorBag', .38), 'cow_skull': ('Cow_Skull', .5), 'deerstag_skull': ('DeerStag_Skull', .4), 'bull_skull': ('Bull_Skull', .5),
  'bottle': ('Bottle', .3), 'beerbottle': ('BeerBottle', .25), 'campfirematerials': ('CampfireMaterials', .6), 'calculator': ('Calculator', .12),
  'bell': ('Bell', .12), 'barbedwire': ('BarbedWire', .3),
  # EP43 (11/12): Mochila Grande com Armação e a Armação Grande de Mochila no chão (textura do clothingItem do jogo)
  'bag_framepack3': ('Clothing/CraftedFramepack_Lrg3_Grnd', .8, 'auto', 'Clothes/Bag/CraftedFramepack_Lrg3'), 'frame_framepack3': ('Clothing/CraftedFrame_Lrg3_Grnd', .8, 'auto', 'Clothes/Bag/CraftedFramepacl_Lrg2'),
  # EP43 v3 (11/12): rádio em pé no móvel (model Radio + RadioBlack) e livro grande de mesa (PhotoBook = Book_CoffeeTable)
  'radio_black': ('Radio', .3, 'auto', 'RadioBlack'), 'book_coffeetable': ('Book_CoffeeTable', .3),
  # EP44 (12/12): roupas no chão/cama = malha de chão do jogo (models_clothes.txt WorldStaticModel) + textura do clothingItem
  # tamanho real (Bruno 12/12 "revise o tamanho"): jaqueta aberta no chão ~1 m (mangas abertas), casaco .9, calça 1 m, botas .32, coletes .55–.6, luvas .32
  'chao_jacket_fireman': ('Clothing/Bob_Jacket_Ground', 1.0, 'auto', 'Clothes/Jacket/Jacket_Fireman'), 'chao_jacket_camogreen': ('Clothing/Bob_Jacket_Ground', 1.0, 'auto', 'Clothes/Jacket/Jacket_CamoGreen'),
  'chao_jacket_leather': ('Clothing/Bob_CoatArmy_Ground', .9, 'auto', 'Clothes/JacketLong/JacketLong_BrownLeather'), 'chao_jacket_sheepskin': ('Clothing/Bob_CoatArmy_Ground', .9, 'auto', 'Clothes/Jacket/Jacket_SheepSkin'),
  'chao_jacket_padded': ('Clothing/Bob_Hoodie_Ground', .85, 'auto', 'Clothes/JacketPadded/PaddedJacket'),
  'chao_trousers_fireman': ('Clothing/Bob_Trousers_Ground', 1.0, 'auto', 'Clothes/Trousers_Mesh/TrousersMesh_Fireman'), 'chao_trousers_leather': ('Clothing/Bob_Trousers_Ground', 1.0, 'auto', 'Clothes/Trousers_Mesh/Trousers_Leather_Black'),
  'chao_trousers_sheepskin': ('Clothing/Bob_Trousers_Ground', 1.0, 'auto', 'Clothes/SuitTrousers/SuitTrousersMesh_SheepSkin'),
  'chao_boots_army': ('Clothing/Boots_Ground', .32, 'auto', 'Clothes/Shoes_Socks_Textres/ArmyBoots'), 'chao_catchervest': ('Clothing/CatcherVest_Ground', .55, 'auto', 'Clothes/BulletVest/Vest_CatcherVest_Blue'),
  'chao_icehockeygloves': ('Clothing/IceHockeyGloves_Ground', .32, 'auto', 'Clothes/Armor/IceHockeyGloves_Black'),
  'chao_trousers_camogreen': ('Clothing/Bob_Trousers_Ground', 1.0, 'auto', 'Clothes/Trousers_Mesh/TrousersMesh_CamoGreen'),
  'chao_bulletvest': ('Clothing/BulletVest_Ground', .6, 'auto', 'Clothes/BulletVest/Vest_BulletCamoGreen'),
  # curta Helicóptero v5 (13/12): o mapa rodoviário dobrado no chão (item Map: WorldStaticModel = Map), ~25 cm dobrado
  'map': ('Map', .25),
  # curta Helicóptero v8 (13/12): o balde do jogo CHEIO D'ÁGUA (model Bucket_Ground_Fluid: mesh WorldItems/BucketFull + BucketFullWater_New), ~30 cm
  'bucketfull_water': ('BucketFull', .3, 'auto', 'BucketFullWater_New'),
  # EP71 (29/12): pele ABERTA com pelo e couro aberto sem pelo (models Pelt_Ground e Leather_Ground; a enrolada parecia cano)
  'pele_aberta': ('Pelt', .8, 'auto', 'Pelt'), 'couro_aberto': ('Leather', .8, 'auto', 'Leather'),
}
if __name__ == '__main__':
    media = sys.argv[1].rstrip('/' + chr(92)); args = sys.argv[2:]; so = args[args.index('--so') + 1:] if '--so' in args else None; todos = '--todos' in args
    load = lambda p: (lambda s: json.loads(s[s.index('{'):s.rindex('}') + 1]))(open(p, encoding='utf-8').read())
    save = lambda p, d: open(p, 'w', encoding='utf-8').write('export default ' + json.dumps(d, separators=(',', ':')) + ';\n')
    M = load(os.path.join(PZ, 'models.js')); T = load(os.path.join(PZ, 'tex.js')); falta = []
    for k, it in ITENS.items():
        if so and k not in so: continue
        if k in M['mesh'] and not todos and not so: continue
        # revisão 09/12: sem up explícito vale 'auto' (o FBX do jogo com PreRotation -90 em X nasce Z-up: a base vai para o chão). Antes era False
        # e balde, gerador, bateria, câmera, calculadora, sino... ficavam deitados ("virado para o lado errado"). Só mexe em quem for refeito (--so).
        arq, ln = it[0], it[1]; up = it[2] if len(it) > 2 else 'auto'; tx = it[3] if len(it) > 3 else arq
        p = os.path.join(media, 'models_X', 'WorldItems', arq + '.fbx'); png = next((q for q in (os.path.join(media, 'textures', 'WorldItems', tx + '.png'), os.path.join(media, 'textures', tx + '.png')) if os.path.exists(q)), '')
        if not png: falta.append((k, tx)); continue
        d = fbx_bin(p, ln, up)
        if d.pop('zup', False):   # como no add_itens.py: o render inverte o x (scale -1) -> o x entra invertido e o texto sai legível
            d['pos'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['pos'])]; d['nrm'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['nrm'])]
        M['mesh'][k] = d; T[k] = 'data:image/png;base64,' + base64.b64encode(open(png, 'rb').read()).decode()
        print(f"{k:20s} tris {len(M['mesh'][k]['idx']) // 3:5d} tamanho {M['mesh'][k]['ext']}")
    save(os.path.join(PZ, 'models.js'), M); save(os.path.join(PZ, 'tex.js'), T)
    if falta: print('SEM TEXTURA (não incluído):', falta)
