"""tilegeometry.py (21/12, portão CAIXA FORA DO JOGO, regra V9) — caixa de profundidade de cada sprite, tirada do media/tileGeometry.txt do jogo.

O jogo (B42, zombie/tileDepth/TileGeometryFile) guarda por ladrilho as formas que dão a profundidade do desenho: box (min/max),
cylinder (radius1/radius2/height, eixo z local) e polygon (points no plano XY). Números em 1/10000 de ladrilho; rotate em 1/10000 de grau,
aplicado como TileGeometryUtils.getDepthOnBoxAt: Matrix4f.translation(t).rotateXYZ(rx, ry, rz) (ponto = T · Rx · Ry · Rz · p).
Eixos: x = leste, y = cima, z = sul (o mesmo da cena: a parede W do jogo fica em x = −0,5, a N em z = −0,5). Sprite = tileset_(y·8 + x).

Saída enxuta: projeto/assets/pz/tilegeometry.json { "_sobre": ..., "s": { sprite: [x0, y0, z0, x1, y1, z1, tampo?] } } em ladrilhos
(3 casas): a caixa alinhada que contém todas as formas do ladrilho e, se o jogo dá (properties Surface, px do desenho 1x), a altura do tampo. Só os tilesets que a cena usa (prefixo de projeto/assets/tiles/meta.js), para o
arquivo ficar pequeno; tileset novo na cena = rodar de novo.
Uso (raiz do repo): python ferramentas/dados_jogo/tilegeometry.py [<...>/ProjectZomboid/media]
"""
import json, math, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
SAIDA = os.path.join(RAIZ, 'projeto', 'assets', 'pz', 'tilegeometry.json')
META = os.path.join(RAIZ, 'projeto', 'assets', 'tiles', 'meta.js')
CANDIDATOS = [r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media',
              r'D:/SteamLibrary/steamapps/common/ProjectZomboid/media']
for L in 'CDEFGH':
    for p in ('SteamLibrary', 'Steam', 'Games/Steam'):
        CANDIDATOS.append(f'{L}:/{p}/steamapps/common/ProjectZomboid/media')


def achar_media():
    if len(sys.argv) > 1:
        return sys.argv[1]
    for c in CANDIDATOS:
        if os.path.isfile(os.path.join(c, 'tileGeometry.txt')):
            return c
    sys.exit('media/tileGeometry.txt do jogo não encontrado: passe o caminho da pasta media.')


PX = 2.4495 / 96   # Surface = altura do tampo em px do desenho 1x (andar 2,4495 ladrilho = 96 px; bancada 35 px = 0,89, cama 29 = 0,74)


def vec(s):
    return [int(v) / 10000 for v in s.strip().rstrip(',').split('x')]


def rot(p, r):
    """ponto p girado por Rx · Ry · Rz (graus), como o Matrix4f.rotateXYZ do JOML"""
    x, y, z = p
    for eixo, g in (('z', r[2]), ('y', r[1]), ('x', r[0])):   # Rx·Ry·Rz·p = Rz primeiro
        if not g:
            continue
        c, s = math.cos(math.radians(g)), math.sin(math.radians(g))
        if eixo == 'x':
            y, z = y * c - z * s, y * s + z * c
        elif eixo == 'y':
            x, z = x * c + z * s, -x * s + z * c
        else:
            x, y = x * c - y * s, x * s + y * c
    return [x, y, z]


def pontos(forma, d):
    if forma == 'box':
        a, b = vec(d['min']), vec(d['max'])
        return [[x, y, z] for x in (a[0], b[0]) for y in (a[1], b[1]) for z in (a[2], b[2])]
    if forma == 'cylinder':
        r = max(int(d.get('radius1', '0').rstrip(',')), int(d.get('radius2', '0').rstrip(','))) / 10000
        h = int(d['height'].rstrip(',')) / 10000
        return [[x, y, z] for x in (-r, r) for y in (-r, r) for z in (-h / 2, h / 2)]   # o cilindro do jogo é centrado no translate (conferido 23/12: o centro + h/2 bate com o Surface do forno e do barril)
    if forma == 'polygon':
        pl = d.get('plane', 'XY').rstrip(',').strip()
        out = []
        for par in d['points'].rstrip(',').split():
            u, v = [int(t) / 10000 for t in par.split('x')]
            out.append([u, v, 0] if pl == 'XY' else [u, 0, v] if pl == 'XZ' else [0, u, v])
        return out
    return []


def main():
    media = achar_media()
    txt = open(os.path.join(media, 'tileGeometry.txt'), encoding='utf-8', errors='replace').read()
    usados = set()
    if os.path.isfile(META):
        usados = {re.sub(r'_\d+$', '', k) for k in re.findall(r'"([^"]+)":\[', open(META, encoding='utf-8').read())}
    S = {}
    tileset, xy, forma, dados, caixa = None, None, None, {}, None
    for linha in txt.splitlines():
        t = linha.strip()
        m = re.match(r'name = (.+?),?$', t)
        if m and forma is None:
            tileset = m.group(1)
            continue
        m = re.match(r'xy = (\d+)x(\d+)', t)
        if m:
            xy = (int(m.group(1)), int(m.group(2)))
            caixa = None
            continue
        if t in ('box', 'cylinder', 'polygon'):
            forma, dados = t, {}
            continue
        m = re.match(r'Surface = (\d+)', t)
        if m and forma is None and xy is not None:
            nome = f'{tileset}_{xy[1] * 8 + xy[0]}'
            if nome in S and len(S[nome]) == 6:
                S[nome].append(round(int(m.group(1)) * PX, 3))
            continue
        if forma and '=' in t:
            k, v = t.split('=', 1)
            dados[k.strip()] = v.strip()
            continue
        if forma and t == '}':
            tr, r = vec(dados.get('translate', '0x0x0')), vec(dados.get('rotate', '0x0x0'))
            for p in pontos(forma, dados):
                q = rot(p, [g * 1 for g in r])
                q = [q[0] + tr[0], q[1] + tr[1], q[2] + tr[2]]
                caixa = q + q if caixa is None else [min(caixa[i], q[i]) for i in range(3)] + [max(caixa[3 + i], q[i]) for i in range(3)]
            nome = f'{tileset}_{xy[1] * 8 + xy[0]}'
            if caixa and (not usados or tileset in usados):
                S[nome] = [round(v, 3) for v in caixa]
            forma = None
    os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
    sobre = ('GERADO por ferramentas/dados_jogo/tilegeometry.py de ' + media.replace('\\', '/') + '/tileGeometry.txt (não editar). '
             's = { sprite: [x0, y0, z0, x1, y1, z1, tampo?] } em ladrilhos (x leste, y cima, z sul; centro do ladrilho = 0), caixa que contém '
             'todas as formas (box, cylinder, polygon) do ladrilho; tampo = Surface × 2,4495/96 quando o jogo dá; só os tilesets de projeto/assets/tiles/meta.js.')
    with open(SAIDA, 'w', encoding='utf-8', newline='\n') as f:
        json.dump({'_sobre': sobre, 's': S}, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    print(f'{len(S)} sprites ({len(usados)} tilesets usados) -> {os.path.relpath(SAIDA, RAIZ)} ({os.path.getsize(SAIDA) // 1024} KB)')


if __name__ == '__main__':
    main()
