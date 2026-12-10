"""tiles_familias.py — agrupa os sprites de assets/tiles em famílias para o catálogo (uma prévia por família, revisão 09/12).

Tipo de cada peça vem da definição do jogo (media/tile_definitions/*.tiles.txt):
  piso = solidfloor / FloorOverlay / IsFloor (ou sprite de chão: blends, floors, blood_floor, folhas no chão)
  N / W = parede, janela ou porta da borda norte / oeste (WallN, WindowN, DoorWallN, doorN, WallNW → N)
  obj = o resto (sprite em pé, como o jogo desenha).
Uso (pasta projeto): python pipeline/pz/tiles_familias.py  → assets/tiles/familias.js
"""
import os, re, glob, json
PZ = r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media/tile_definitions'
AQUI = os.path.dirname(os.path.abspath(__file__)); TILES = os.path.join(AQUI, '..', '..', 'assets', 'tiles')
# família: (nome na Central, prefixos)
FAMILIAS = {
    'paredes': ('Paredes do jogo', ('walls_',)),
    'pisos': ('Pisos e chão do jogo', ('floors_', 'blends_', 'd_floorleaves', 'blood_')),
    'portasJanelas': ('Portas e janelas do jogo', ('fixtures_doors', 'fixtures_windows')),
    'moveis': ('Móveis do jogo', ('furniture_',)),
    'casa': ('Cozinha, banheiro e eletrodomésticos do jogo', ('fixtures_', 'appliances_')),
    'arvores': ('Árvores do jogo', ('e_',)),
    'plantas': ('Plantas, arbustos e mato do jogo', ('d_', 'f_', 'e_newgrass', 'vegetation_foliage', 'vegetation_indoor')),
    'horta': ('Horta e fazenda do jogo', ('vegetation_farming', 'farm_', 'location_farm', 'location_barn')),
    'academia': ('Academia e esporte do jogo', ('recreational_',)),
    'construcao': ('Construções do jogador (carpintaria, metal, olaria)', ('crafted_', 'carpentry', 'constructedobjects')),
    'acampamento': ('Acampamento do jogo', ('camping',)),
    'rua': ('Rua, cercas, lixo e postes do jogo', ('street', 'fencing', 'trash', 'lighting')),
    'lugares': ('Lugares e indústria do jogo', ('location_', 'industry')),
}
N = ('WallN', 'WindowN', 'DoorWallN', 'doorN', 'WallNW'); W = ('WallW', 'WindowW', 'DoorWallW', 'doorW'); PISO = ('solidfloor', 'FloorOverlay', 'IsFloor')

def defs():
    d = {}
    for f in glob.glob(os.path.join(PZ, '*.tiles.txt')):
        for m in re.finditer(r'// (\S+)\s*\n\s*tile\s*\{(.*?)\n\s*\}', open(f, encoding='utf-8', errors='replace').read(), re.S):
            d.setdefault(m.group(1), set(re.findall(r'^\s*(\w+)\s*=', m.group(2), re.M)))
    return d

def tipo(n, g):
    if g & set(PISO) or n.startswith(('blends_', 'floors_', 'blood_floor', 'd_floorleaves')): return 'piso'
    if g & set(N): return 'N'
    if g & set(W): return 'W'
    return 'obj'

def main():
    D = defs(); sp = sorted(f[:-4] for f in os.listdir(TILES) if f.endswith('.png') and not f.startswith('_'))
    out = {k: [] for k in FAMILIAS}; sobra = []
    for n in sp:
        k = 'plantas' if n.startswith('e_newgrass') else next((k for k, (_, pre) in FAMILIAS.items() if n.startswith(pre)), None)
        (out[k].append([n, tipo(n, D.get(n, set()))]) if k else sobra.append(n))
    nomes = {k: v[0] for k, v in FAMILIAS.items()}
    js = '// GERADO por pipeline/pz/tiles_familias.py (não editar): sprites de assets/tiles por família, com o tipo da definição do jogo\n'
    js += 'export const NOMES = ' + json.dumps(nomes, ensure_ascii=False) + ';\n'
    js += ''.join('export const %s = %s;\n' % (k, json.dumps(v)) for k, v in out.items())
    jan = sorted(n for n in sp if D.get(n, set()) & {'WindowN', 'WindowW'})   # luzmapa.js: a luz passa pela janela
    js += 'export const JANELAS = %s;\n' % json.dumps(jan)
    open(os.path.join(TILES, 'familias.js'), 'w', encoding='utf-8', newline='\n').write(js)
    print({k: len(v) for k, v in out.items()}, 'sobra:', sobra)

if __name__ == '__main__':
    main()
