"""tiles_giros.py — acha os 4 lados de cada móvel do catálogo pela definição do jogo (Facing em media/tile_definitions),
extrai os desenhos que faltam e grava assets/tiles/giros.js: sprite → [S, E, N, W] (null = o jogo não tem esse lado).
Peça do mesmo conjunto = mesma folha, GroupName, CustomName e SpriteGridPos. A Sandbox e o cena.js trocam o desenho com o giro.
Uso (pasta projeto): python pipeline/pz/tiles_giros.py
"""
import glob, json, os, re, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(os.path.dirname(AQUI))
TILES = os.path.join(PROJ, 'assets', 'tiles')
MEDIA = r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
LADOS = 'SENW'
sys.path.insert(0, AQUI)
from unpack import run  # noqa: E402


def definicoes():
    d = {}
    for f in glob.glob(MEDIA + '/tile_definitions/*.tiles.txt'):
        for m in re.finditer(r'// (\S+)\s*\n\s*tile\s*\{(.*?)\n\s*\}', open(f, encoding='utf-8', errors='replace').read(), re.S):
            d.setdefault(m.group(1), dict(re.findall(r'^\s*(\w+)\s*=\s*(.*?)\s*,?$', m.group(2), re.M)))
    return d


def main():
    D = definicoes()
    cat = json.load(open(os.path.join(PROJ, 'catalogo', 'catalogo.json'), encoding='utf-8'))['itens']
    moveis = [i['arquivo'].split('#')[1] for i in cat if i['categoria'] == 'movel' and 'orient.js#' in i['arquivo']]
    folha = lambda n: n.rsplit('_', 1)[0]
    num = lambda n: int(n.rsplit('_', 1)[1])
    chave = lambda n: (folha(n), *(D[n].get(k) for k in ('GroupName', 'CustomName', 'SpriteGridPos')))
    giros, sem = {}, []
    for t in moveis:
        if D.get(t, {}).get('Facing') not in tuple(LADOS):
            sem.append(t)
            continue
        iguais = [n for n in D if D[n].get('Facing') in tuple(LADOS) and chave(n) == chave(t)]
        lados = []
        for lado in LADOS:
            c = sorted((n for n in iguais if D[n]['Facing'] == lado), key=lambda n: (abs(num(n) - num(t)), num(n)))
            lados.append(t if D[t]['Facing'] == lado else (c[0] if c else None))
        giros[t] = lados
    falta = {n for l in giros.values() for n in l if n and not os.path.exists(os.path.join(TILES, n + '.png'))}
    # "só lado": desenho extraído para o giro, sem item próprio no catálogo (o catalogo.py pula). A lista é guardada entre rodadas.
    saida = os.path.join(TILES, 'giros.js')
    antes = re.search(r'^// so-lado: (.*)$', open(saida, encoding='utf-8').read(), re.M) if os.path.exists(saida) else None
    if falta:
        run(MEDIA + '/texturepacks/Tiles2x.pack', TILES, lambda n: n in falta)
    ainda = sorted(n for n in falta if not os.path.exists(os.path.join(TILES, n + '.png')))
    giros = {t: [None if n in ainda else n for n in l] for t, l in giros.items()}
    so_lado = sorted(set(antes.group(1).split() if antes else []) | (falta - set(ainda)))
    with open(saida, 'w', encoding='utf-8', newline='\n') as f:
        f.write('// GERADO por pipeline/pz/tiles_giros.py (não editar): sprite do móvel → lados [S, E, N, W] pela definição do jogo\n')
        f.write('// so-lado: ' + ' '.join(so_lado) + '\n')
        f.write('export default ' + json.dumps(giros, separators=(',', ':')) + ';\n')
    subprocess.run([sys.executable, os.path.join(AQUI, 'tiles_meta.py'), TILES], check=True)
    print(f'{len(giros)} móveis; 4 lados: {sum(all(l) for l in giros.values())}; extraídos: {len(falta) - len(ainda)}')
    print('sem direção no jogo:', sem, '| não achados no pack:', ainda)
    for t, l in giros.items():
        if not all(l):
            print('  incompleto', t, l)


if __name__ == '__main__':
    main()
