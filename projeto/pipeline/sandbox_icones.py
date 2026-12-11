"""sandbox_icones.py — ícones padronizados dos grupos e subgrupos do painel da Sandbox (Central).
Cada grupo/subgrupo ganha 1 ícone do próprio jogo (assets/items/Item_*.png; móveis: sprite do jogo em assets/tiles),
recortado e centrado num quadro de 64×64, sempre do mesmo tamanho. Saída: plataforma/app/src/sandbox/icones.json
({ "Grupo": dataURL, "Grupo›Subgrupo": dataURL }), sem PNG solto (não entra no LFS).
Uso (pasta projeto): python pipeline/sandbox_icones.py
"""
import base64, io, json, os
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(AQUI)
SAIDA = os.path.join(PROJ, '..', 'plataforma', 'app', 'src', 'sandbox', 'icones.json')
T = 'tile:'   # prefixo: sprite de móvel em assets/tiles

ICONES = {
    'Móveis': T + 'furniture_seating_indoor_01_57', 'Construção': 'Item_Hammer', 'Natureza': T + 'f_bushes_1_64',
    'Comida e bebida': 'Item_Apple', 'Ferramentas e materiais': 'Item_Wrench', 'Armas': 'Item_Shotgun', 'Casa e pessoal': 'Item_Lamp',
    'Veículos': 'Item_CarTire', 'Animais': 'Item_Chicken', 'Pessoas': 'Item_HoodieWhite', 'Outros': 'Item_Crate',
    'Animais›Porcos': 'Item_Porkchop', 'Animais›Gado': 'Item_Steak', 'Animais›Aves': 'Item_Chicken', 'Animais›Cervos': 'Item_Venison',
    'Animais›Pequenos': 'Item_Rabbit', 'Animais›Ovelhas': 'Item_Mutton', 'Animais›Partes de animal': 'Item_Bone', 'Animais›Insetos': 'Item_Cricket',
    'Construção›Portas': 'Item_Door', 'Construção›Cercas e portões': 'Item_BarbedWire',
    'Pessoas›Corpo': 'Item_Bandage', 'Pessoas›Cabelos': 'Item_HairDye', 'Pessoas›Mochilas': 'Item_Backpack', 'Pessoas›Roupas': 'Item_HoodieWhite',
    'Pessoas›Sobrevivente e zumbis': 'Item_DeadPerson_MaleZombie',
    'Ferramentas e materiais›Ferramentas': 'Item_Hammer', 'Ferramentas e materiais›Materiais': 'Item_Plank', 'Ferramentas e materiais›Mecânica': 'Item_Wrench',
    'Ferramentas e materiais›Acampamento e luz': 'Item_Flashlight', 'Ferramentas e materiais›Pesca': 'Item_FishingRod', 'Ferramentas e materiais›Horta': 'Item_Shovel',
    'Ferramentas e materiais›Pintura': 'Item_Paintbrush',
    'Casa e pessoal›Outros objetos': 'Item_Crate', 'Casa e pessoal›Utilidades da casa': 'Item_Mop', 'Casa e pessoal›Primeiros socorros': 'Item_Bandage',
    'Casa e pessoal›Lembranças': 'Item_Locket', 'Casa e pessoal›Bolsas': 'Item_Purse', 'Casa e pessoal›Eletrônicos': 'Item_Radio', 'Casa e pessoal›Tralha': 'Item_Garbagebag',
    'Casa e pessoal›Caixas e recipientes': 'Item_Crate', 'Casa e pessoal›Lazer': 'Item_Book', 'Casa e pessoal›Chaves e segurança': 'Item_Padlock',
    'Casa e pessoal›Brinquedos e enfeites': 'Item_TeddyBear_Crafted',
    'Comida e bebida›Garrafas e recipientes': 'Item_WaterBottle', 'Comida e bebida›Doces': 'Item_Chocolate', 'Comida e bebida›Carnes, peixes e ovos': 'Item_Steak',
    'Comida e bebida›Insetos': 'Item_Cricket', 'Comida e bebida›Frutas': 'Item_Apple', 'Comida e bebida›Verduras e legumes': 'Item_Cabbage',
    'Comida e bebida›Pães, massas e grãos': 'Item_Bread', 'Comida e bebida›Pratos prontos': 'Item_Pizza', 'Comida e bebida›Utensílios de cozinha': 'Item_Pot',
    'Comida e bebida›Ervas e temperos': 'Item_Salt', 'Comida e bebida›Plantas e feixes': 'Item_Wheat', 'Comida e bebida›Bebidas': 'Item_Pop',
    'Comida e bebida›Enlatados e conservas': 'Item_TinCan', 'Comida e bebida›Ração de bicho': 'Item_Dogfood', 'Comida e bebida›Laticínios': 'Item_Milk',
    'Comida e bebida›Lanches': 'Item_Crisps', 'Comida e bebida›Outras comidas': 'Item_Soup', 'Comida e bebida›Caça e bichos mortos': 'Item_DeadRat',
    'Móveis›Eletrônicos': T + 'appliances_television_01_1', 'Móveis›Cozinha e banheiro': T + 'appliances_cooking_01_13', 'Móveis›Outros móveis': T + 'furniture_shelving_01_40',
    'Móveis›Assentos': T + 'furniture_seating_indoor_01_57', 'Móveis›Armários e prateleiras': T + 'furniture_storage_01_13', 'Móveis›Mesas': T + 'furniture_tables_high_01_8',
    'Armas›Munição': 'Item_ShotgunAmmoBox', 'Armas›Explosivos': 'Item_PipeBomb', 'Armas›Armas': 'Item_Shotgun', 'Armas›Peças de arma': 'Item_RedDot',
    'Natureza›Árvores e arbustos': T + 'f_bushes_1_64',
    'Veículos›Reboques': 'Item_CarTrunk', 'Veículos›Carros': 'Item_CarKey', 'Veículos›SUV e off-road': 'Item_CarTire', 'Veículos›Picapes': 'Item_Petrol',
    'Veículos›Vans': 'Item_CarDoorRear', 'Veículos›Furgões': 'Item_EngineParts',
}

def icone(nome, lado=64, miolo=52):
    if nome.startswith(T):
        im = Image.open(os.path.join(PROJ, 'assets', 'tiles', nome[len(T):] + '.png')).convert('RGBA')
        suave = True
    else:
        im = Image.open(os.path.join(PROJ, 'assets', 'items', nome + '.png')).convert('RGBA')
        suave = False   # ícone do jogo é pixel art: aumenta sem borrar
    im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox())
    k = miolo / max(im.size)
    if not suave:
        k = max(1, int(lado / max(im.size)))   # múltiplo inteiro que cabe no quadro: pixel nítido
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS if suave else Image.NEAREST)
    q = Image.new('RGBA', (lado, lado))
    q.alpha_composite(im, ((lado - im.width) // 2, (lado - im.height) // 2))
    b = io.BytesIO(); q.save(b, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

def main():
    falta = []
    out = {}
    for k, n in ICONES.items():
        try:
            out[k] = icone(n)
        except FileNotFoundError:
            falta.append(f'{k} ({n})')
    with open(SAIDA, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print(f'{len(out)} ícones, {os.path.getsize(SAIDA) // 1024} KB', '· faltando: ' + ', '.join(falta) if falta else '')

if __name__ == '__main__':
    main()
