#!/usr/bin/env python3
"""texturas_jogo.py [--aplicar] — busca grande de texturas de cenário nos .pack do jogo (12/12, regra 14).
Lê Tiles2x.floor.pack e Tiles2x.pack, acha toda folha de piso/parede/telhado/blend (floors_, walls_, roofs_, blends_),
pula as que o texturas.js já tem e as de decoração (detalhe, recorte, quadros), escolhe até 8 peças espalhadas
pela folha, extrai os PNG que faltam em assets/tiles e escreve um item por folha no bloco gerado do texturas.js
(categoria 'textura' do catálogo, 'a revisar' até o Jose aprovar). Sem --aplicar só lista."""
import os, re, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unpack
PROJ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
TILES = os.path.join(PROJ, 'assets', 'tiles'); TEX = os.path.join(PROJ, 'texturas.js')
CAND = [r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media/texturepacks/',
        r'D:/SteamLibrary/steamapps/common/ProjectZomboid/media/texturepacks/']
PACKS = ('Tiles2x.floor.pack', 'Tiles2x.pack')
FORA = re.compile(r'decoration|detailing|cutaways|_on$|special')
INI, FIM = '  // --- gerado por pipeline/pz/texturas_jogo.py (não editar à mão) ---', '  // --- fim do bloco gerado ---'
N = 8
# 2ª leva (12/12): texturas principais fora de floors_/walls_/roofs_/blends_
EXTRA = re.compile(r'^(street_curbs_01\w*|street_trafficlines_\w+|construction_01|carpentry_0[123]|e_newgrass_1(_depth)?|e_roof_snow_30_01|floor_carpet_motif|fixtures_stairs_01)$')

PT = {'dark_grass': 'grama escura', 'dirt': 'terra', 'gravel': 'cascalho', 'light_grass': 'grama clara', 'medium_grass': 'grama média',
      'sand': 'areia', 'street': 'asfalto', 'white_faded': 'branca apagada', 'white_full': 'branca', 'yellow_faded': 'amarela apagada', 'yellow_full': 'amarela'}
def classe(p):
    if p.startswith('street_curbs'):
        b = re.search(r'blend_(\w+)$', p); d = ' diagonal' + (' 2' if p.endswith('_2') else '') if '_diag' in p else ''
        return 'estrada', 'chao', 'Meio-fio%s%s' % (d, ' com ' + PT[b.group(1)] if b else '')
    if p.startswith('street_trafficlines'):
        return 'estrada', 'chao', 'Faixa de rua' + (' no meio-fio (%s)' % PT[p.split('curb_')[1]] if 'curb_' in p else '')
    if p.startswith('construction_01'): return 'construção', 'parede', 'Construção do jogador (tábuas)'
    if p.startswith('carpentry'): return 'construção', 'parede', 'Carpintaria do jogador (%s)' % p[-2:]
    if p.startswith('e_newgrass'): return 'grama/terra/areia/argila', 'chao', 'Grama' + (' (profundidade)' if 'depth' in p else '')
    if p.startswith('e_roof_snow_30'): return 'neve', 'telhado', 'Neve no telhado 30°'
    if p.startswith('floor_carpet_motif'): return 'piso interior', 'chao', 'Carpete estampado'
    if p.startswith('fixtures_stairs'): return 'construção', 'parede', 'Escadas'
    num = (re.search(r'_(\d+)$', p) or [None, ''])[1]; num = ' (%s)' % num if num else ''
    q = ' queimado' if 'burnt' in p else ''
    a30 = ' 30°' if '_30_' in p else ''
    if p.startswith('blends_street'): return 'estrada', 'chao', 'Asfalto e calçada (blend%s)%s' % (' por cima' if 'overlays' in p else '', num)
    if p.startswith('blends_grass'): return 'grama/terra/areia/argila', 'chao', 'Capim por cima do chão' + num
    if p.startswith('blends_natural'): return 'grama/terra/areia/argila', 'chao', 'Chão natural (blend)' + num
    if p.startswith('floors_exterior_street'): return 'estrada', 'chao', 'Piso de rua' + num
    if p.startswith('floors_exterior_tiles'): return 'piso exterior', 'chao', 'Piso exterior de ladrilho e pedra' + num
    if p.startswith('floors_exterior'): return 'piso exterior', 'chao', 'Piso exterior' + num
    if p.startswith('floors_interior_carpet'): return 'piso interior', 'chao', 'Carpete' + num
    if p.startswith('floors_interior'): return 'piso interior', 'chao', 'Piso interior de ladrilho e madeira' + num
    if p.startswith('floors_rugs'): return 'piso interior', 'chao', 'Tapetes' + num
    if p.startswith('floors_burnt'): return 'piso exterior', 'chao', 'Piso queimado' + num
    if p.startswith('roofs_accents'): return 'telhado', 'telhado', 'Acabamento de telhado%s%s' % (a30, num)
    if p.startswith('roofs_shallow'): return 'telhado', 'telhado', 'Telhado raso' + num
    if p.startswith('roofs_'): return 'telhado', 'telhado', 'Telhado%s%s%s' % (q, a30, num)
    if p.startswith('walls_burnt_roofs') or p.startswith('walls_exterior_roofs'): return 'telhado', 'parede', 'Empena do telhado%s%s%s' % (q, a30, num)
    if p.startswith('walls_interior_bathroom'): return 'parede interior', 'parede', 'Parede de banheiro' + num
    if p.startswith('walls_interior'): return 'parede interior', 'parede', 'Parede interior de casa' + num
    if p.startswith('walls_exterior_house_low'): return 'parede exterior', 'parede', 'Mureta de casa' + num
    if p.startswith('walls_exterior_house'): return 'parede exterior', 'parede', 'Parede exterior de casa' + num
    if p.startswith('walls_exterior_wooden'): return 'parede exterior', 'parede', 'Muro de tábuas' + num
    if p.startswith('walls_commercial'): return 'parede exterior', 'parede', 'Parede comercial' + num
    if p.startswith('walls_garage'): return 'parede exterior', 'parede', 'Parede de garagem' + num
    if p.startswith('walls_logs'): return 'parede exterior', 'parede', 'Parede de toras'
    if p.startswith('walls_burnt'): return 'parede exterior', 'parede', 'Parede queimada' + num
    return 'parede exterior', 'parede', p

def amostra(ids):
    ids = sorted(ids)
    if len(ids) <= N: return ids
    return sorted({ids[round(i * (len(ids) - 1) / (N - 1))] for i in range(N)})

def main(aplicar):
    base = next((c for c in CAND if os.path.isdir(c)), None)
    if not base: sys.exit('jogo não encontrado')
    txt = open(TEX, encoding='utf-8').read()
    manual = txt.split(INI)[0] if INI in txt else txt
    ja = set(re.findall(r"p: '(\w+?)_?'", manual))
    ja |= {'walls_garage_01', 'walls_garage_02'}   # revisão 14/12: unificadas no item manual walls_garage (p: 'walls_garage_')
    grp = collections.defaultdict(lambda: collections.defaultdict(set))
    for pk in PACKS:
        for n in unpack.run(base + pk, None, only_list=True):
            m = re.match(r'((?:floors|walls|roofs|blends)_\w*?)_?(\d+)$', n)
            if m and not FORA.search(m.group(1)) or (m2 := re.match(r'(.+?)_?(\d+)$', n)) and EXTRA.match(m2.group(1)) and (m := m2): grp[m.group(1)][pk].add(int(m.group(2)))
    linhas, extrair = [], collections.defaultdict(set)
    for p in sorted(grp):
        if p in ja: continue
        todos = set().union(*grp[p].values()); sel = amostra(todos)
        sep = '' if p == 'walls_logs' else '_'
        grupo, tipo, nome = classe(p)
        fontes = ' / '.join(pk for pk in PACKS if grp[p][pk] & set(sel))
        k = re.sub(r'[^a-z0-9]+', '_', p)
        linhas.append("  %s: { nome: '%s', grupo: '%s', tipo: '%s', p: '%s', ids: [%s], fonte: '%s (%d peças na folha)' }," % (
            k, nome, grupo, tipo, p + sep, ', '.join(map(str, sel)), fontes, len(todos)))
        for pk in PACKS:
            for i in sel:
                if i in grp[p][pk] and not os.path.exists(os.path.join(TILES, '%s%s%d.png' % (p, sep, i))): extrair[pk].add('%s%s%d' % (p, sep, i))
    print(len(linhas), 'texturas novas;', sum(map(len, extrair.values())), 'PNG a extrair')
    if not aplicar:
        print('\n'.join(linhas)); return
    for pk, nomes in extrair.items():
        unpack.run(base + pk, TILES, lambda n, s=nomes: n in s)
    if extrair:   # sem o meta.js dos sprites novos a prévia sai preta (tiles.js mede pelo meta)
        import subprocess; subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'tiles_meta.py'), TILES], check=True)
    corpo = '\n'.join([INI] + linhas + [FIM])
    if INI in txt: txt = re.sub(re.escape(INI) + r'.*?' + re.escape(FIM), lambda _: corpo, txt, flags=re.S)
    else: txt = txt.replace('\n};\nexport const spritesDe', '\n' + corpo + '\n};\nexport const spritesDe')
    open(TEX, 'w', encoding='utf-8', newline='\n').write(txt)
    print('texturas.js atualizado')

if __name__ == '__main__':
    main('--aplicar' in sys.argv)
