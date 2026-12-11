#!/usr/bin/env python3
"""add_vegetacao.py — vegetação e chão do jogo (B42) para o catálogo, só com sprites ORIGINAIS dos .pack (regra 14).

Uso (de projeto/):  python pipeline/pz/add_vegetacao.py "<...>/ProjectZomboid/media"

O que faz:
  1. lê o código do jogo:
     - plantio: lua/server/Farming/farming_vegetableconf_{vegetables,herbs}_sprites.lua (sprite, unhealthySprite, dyingSprite,
       deadSprite, trampledSprite de cada cultura; farming_vegetableconf.getSpriteName escolhe o estado) e o nome PT-BR em
       lua/shared/Translate/PTBR/Farming.json (Farming_<cultura>);
     - árvores: as 11 espécies de zombie/erosion/categories/NatureTrees (projectzomboid.jar) e os tamanhos de
       lua/server/WorldGen/features/tree (muda, normal, JUMBO, JUMBOXL, JUMBOXXL);
     - o resto por tileset (texturepacks: Tiles2x, Tiles2x.floor, JumboTrees2x, JumboTreesBigs2x);
     - tile_definitions (WallOverlay = desenho preso na parede; CustomName = nome do jogo).
  2. extrai SÓ os PNG que ainda não estão em assets/tiles (não regrava os existentes);
  3. grava assets/tiles/vegetacao.js (lista de cada item) e refaz assets/tiles/meta.js (tiles_meta.py).
O catálogo (pipeline/catalogo.py) lê vegetacao.js: um item `vegetacao.*` por cultura, espécie de árvore e tileset.
"""
import sys, os, re, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import unpack

HERE = os.path.dirname(os.path.abspath(__file__))
TILES = os.path.normpath(os.path.join(HERE, '..', '..', 'assets', 'tiles'))
PACKS = ['Tiles2x.pack', 'Tiles2x.floor.pack', 'JumboTrees2x.pack', 'JumboTreesBigs2x.pack']

# NatureTrees.<init> (projectzomboid.jar): nome do jogo -> tileset; sempre-verde = sem copa por estação (o pack não tem os índices 8+)
ESPECIES = [('americanholly', 'American Holly'), ('canadianhemlock', 'Canadian Hemlock'), ('virginiapine', 'Virginia Pine'),
            ('riverbirch', 'Riverbirch'), ('cockspurhawthorn', 'Cockspur Hawthorn'), ('dogwood', 'Dogwood'),
            ('carolinasilverbell', 'Carolina Silverbell'), ('yellowwood', 'Yellowwood'), ('easternredbud', 'Eastern Redbud'),
            ('redmaple', 'Redmaple'), ('americanlinden', 'American Linden')]
ESTADOS = [('saudavel', 'sprite'), ('doente', 'unhealthySprite'), ('morrendo', 'dyingSprite'), ('morto', 'deadSprite'), ('pisoteado', 'trampledSprite')]

# grupos por tileset: id -> (nome, [tilesets], chão da prévia)
GRUPOS = {
    'f_bushes_1': ('Arbustos (f_bushes_1)', ['f_bushes_1'], 'grama'),
    'f_bushes_2': ('Arbustos de vaso/cerca viva (f_bushes_2)', ['f_bushes_2'], 'grama'),
    'f_flowerbed_1': ('Canteiros de flores (f_flowerbed_1)', ['f_flowerbed_1'], 'grama'),
    'f_wallvines_1': ('Trepadeiras de parede (f_wallvines_1)', ['f_wallvines_1'], 'grama'),
    'jardinagem': ('Jardinagem (vegetation_gardening_01, 5 estados, fora as culturas)', ['vegetation_gardening_01', 'vegetation_gardening_unhealthy_01', 'vegetation_gardening_dying_01', 'vegetation_gardening_dead_01', 'vegetation_gardening_trampled_01'], 'terra'),
    'plantio_outros': ('Plantio: sprites fora das culturas (vegetation_farming*)', [], 'terra'),
    'vegetation_farm_01': ('Fazenda: plantas e fardos (vegetation_farm_01)', ['vegetation_farm_01'], 'grama'),
    'vegetation_foliage_01': ('Folhagens (vegetation_foliage_01)', ['vegetation_foliage_01'], 'grama'),
    'vegetation_ornamental_01': ('Plantas ornamentais (vegetation_ornamental_01)', ['vegetation_ornamental_01'], 'calcada'),
    'vegetation_drying_01': ('Varais de secagem (vegetation_drying_01)', ['vegetation_drying_01'], 'grama'),
    'vegetation_drying_02': ('Varais de secagem (vegetation_drying_02)', ['vegetation_drying_02'], 'grama'),
    'crafted_skins_drying_01': ('Secagem de couro (crafted_skins_drying_01)', ['crafted_skins_drying_01'], 'grama'),
    'tocos': ('Tocos de árvore grande (e_stumps_JUMBOXL/XXL)', ['e_stumps_JUMBOXL', 'e_stumps_JUMBOXXL'], 'grama'),
    'd_floorleaves_1': ('Folhas no chão (d_floorleaves_1)', ['d_floorleaves_1'], 'grama'),
    'd_generic_1': ('Detritos: mato, galhos, pedras (d_generic_1)', ['d_generic_1'], 'grama'),
    'd_plants_1': ('Detritos: plantas baixas (d_plants_1)', ['d_plants_1'], 'grama'),
    'd_streetcracks_1': ('Rachaduras e mato no asfalto (d_streetcracks_1)', ['d_streetcracks_1'], 'asfalto'),
    'd_trash_1': ('Detritos: lixo no chão (d_trash_1)', ['d_trash_1'], 'calcada'),
    'd_wallcracks_1': ('Rachaduras na parede (d_wallcracks_1)', ['d_wallcracks_1'], 'calcada'),
    'trash_01': ('Lixo (trash_01)', ['trash_01'], 'calcada'),
    'trash_junk_01': ('Lixo e entulho (trash&junk_01)', ['trash&junk_01'], 'calcada'),
    'trash_walls_01': ('Lixo encostado na parede (trash_walls_01)', ['trash_walls_01'], 'calcada'),
    'overlay_grime_floor_01': ('Sujeira no chão (overlay_grime_floor_01)', ['overlay_grime_floor_01'], 'calcada'),
    'overlay_grime_wall_01': ('Sujeira na parede (overlay_grime_wall_01)', ['overlay_grime_wall_01'], 'calcada'),
    'overlay_messages_wall_01': ('Pichações e recados na parede (overlay_messages_wall_01)', ['overlay_messages_wall_01'], 'calcada'),
    'blood_floor': ('Sangue no chão (blood_floor_small/med/large)', ['blood_floor_small', 'blood_floor_med', 'blood_floor_large'], 'calcada'),
}


def idx(n):
    return int(re.search(r'(\d+)$', n).group(1))


def do_tileset(nomes, ts):
    rx = re.compile(re.escape(ts) + r'_?\d+$')   # blood_floor_small_01 / e_stumps_JUMBOXL_8 / f_bushes_1_3
    return sorted((n for n in nomes if rx.match(n)), key=idx)


def props(media):
    """tile_definitions: nome do sprite -> propriedades"""
    P = {}
    pasta = os.path.join(media, 'tile_definitions')
    for f in sorted(os.listdir(pasta)):
        if not f.endswith('.tiles.txt'):
            continue
        cur = None
        for line in open(os.path.join(pasta, f), encoding='utf-8', errors='replace'):
            s = line.strip()
            m = re.match(r'// (\S+)$', s)
            if m:
                cur = P.setdefault(m.group(1), {})
                continue
            if cur is not None and '=' in s and not re.match(r'(xy|size|id)\b', s):
                k, _, v = s.partition('=')
                cur[k.strip()] = v.strip()
    return P


def plantio(media):
    out = {}
    tr = json.load(open(os.path.join(media, 'lua', 'shared', 'Translate', 'PTBR', 'Farming.json'), encoding='utf-8'))
    for fn in ('farming_vegetableconf_vegetables_sprites.lua', 'farming_vegetableconf_herbs_sprites.lua'):
        t = open(os.path.join(media, 'lua', 'server', 'Farming', fn), encoding='utf-8').read()
        for m in re.finditer(r'farming_vegetableconf\.(\w+)(?:\["(\w+)"\]|\.(\w+))\s*=\s*\{(.*?)\}', t, re.S):
            c = m.group(2) or m.group(3)
            out.setdefault(c, {'nome': tr.get('Farming_' + c, c), 'estados': {}})['estados'][m.group(1)] = re.findall(r'"(\w+)"', m.group(4))
    for c, v in out.items():
        v['estados'] = {pt: v['estados'][lua] for pt, lua in ESTADOS}
    return dict(sorted(out.items()))


def main():
    media = sys.argv[1].rstrip('/\\')
    G = os.path.join(media, 'texturepacks')
    print('lendo os nomes dos .pack...')
    pack_de = {}
    for p in PACKS:
        for n in unpack.run(os.path.join(G, p), None, None, True):
            pack_de.setdefault(n, p)
    nomes = set(pack_de)
    P = props(media)
    V = {'fonte': 'pipeline/pz/add_vegetacao.py (não editar à mão)', 'plantio': plantio(media), 'arvores': {}, 'grupos': {}}
    usados = set()
    for c, v in V['plantio'].items():
        for l in v['estados'].values():
            usados.update(l)
    for esp, nome in ESPECIES:
        sp = {t: do_tileset(nomes, 'e_%s%s_1' % (esp, t)) for t in ('', 'JUMBO', 'JUMBOXL', 'JUMBOXXL')}
        V['arvores'][esp] = {'nome': nome, 'sempreVerde': not any(idx(n) >= 12 for n in sp['']), 'sprites': sp}
    for gid, (nome, tss, chao) in GRUPOS.items():
        if gid == 'plantio_outros':
            sp = [n for n in sorted(nomes) if re.match(r'vegetation_farming_(\w+_)?0\w*_\d+$', n) and n not in usados]
            sp.sort(key=lambda n: (re.sub(r'_\d+$', '', n), idx(n)))
        else:
            sp = [n for ts in tss for n in do_tileset(nomes, ts) if n not in usados]
        cn = sorted({P.get(n, {}).get('CustomName') for n in sp} - {None})
        V['grupos'][gid] = {'nome': nome, 'chao': chao, 'jogo': cn,
                            'sprites': [[n, 'parede' if 'WallOverlay' in P.get(n, {}) else 'obj'] for n in sp]}
    # todos os sprites citados: extrai só os que faltam
    todos = set()
    for v in V['plantio'].values():
        for l in v['estados'].values():
            todos.update(l)
    for v in V['arvores'].values():
        for l in v['sprites'].values():
            todos.update(l)
    for v in V['grupos'].values():
        todos.update(n for n, _ in v['sprites'])
    sem = sorted(todos - nomes)
    if sem:
        sys.exit('ERRO: sprites fora dos .pack: %s' % sem[:10])
    falta = {n for n in todos if not os.path.exists(os.path.join(TILES, n + '.png'))}
    print('%d sprites no total, %d a extrair' % (len(todos), len(falta)))
    for p in PACKS:
        s = {n for n in falta if pack_de[n] == p}
        if s:
            unpack.run(os.path.join(G, p), TILES, lambda x, s=s: x in s)
    with open(os.path.join(TILES, 'vegetacao.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('// vegetação e chão do jogo (B42): gerado por pipeline/pz/add_vegetacao.py a partir do código do jogo — não editar à mão\n')
        f.write('export default ' + json.dumps(V, ensure_ascii=False, separators=(',', ':')) + ';\n')
    subprocess.run([sys.executable, os.path.join(HERE, 'tiles_meta.py'), TILES], check=True)
    print('plantio: %d culturas · árvores: %d espécies · grupos: %d' % (len(V['plantio']), len(V['arvores']), len(V['grupos'])))


if __name__ == '__main__':
    main()
