#!/usr/bin/env python3
"""tamanho_jogo.py — tamanho do JOGO dos objetos 3D de uma cena (regra R5 de canal/qualidade-de-take.md).
maior lado (m) = malha × Lcl Scaling do FBX (.x não tem) × scale do model script × 1,94 (a escala do personagem).
Grava assets/pz/tamanho_jogo.json {modelo: maior lado}; o objeto do mapa leva o fator tamanho_jogo / (lado da malha × 1,94), porque itemModel já o põe em 1,94.
Uso (de projeto/): python -X utf8 pipeline/pz/tamanho_jogo.py assets/sandbox/horta.cena.json [modelo ...]"""
import sys, os, json, struct, io, contextlib
sys.path.insert(0, os.path.dirname(__file__)); import add_itens as A, fbxbin as F
MEDIA = os.environ.get('PZ_MEDIA', 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media')
DEST = os.path.join(A.PZ, 'tamanho_jogo.json')


def lcl(caminho):
    b = open(caminho, 'rb').read()
    if not b.startswith(b'Kaydara'): return 1.0
    ver = struct.unpack_from('<I', b, 23)[0]; top = F._nodes(b, 27, ver, len(b))
    ms = [x for x in F._find(top, 'Objects')[2] if x[0] == 'Model']
    return float(F._p70(ms[0]).get('Lcl Scaling', [1])[0]) if ms else 1.0


def maior_lado(mesh, sc):
    p = next((os.path.join(MEDIA, 'models_X', mesh + e) for e in ('.fbx', '.FBX', '.x', '.X') if os.path.exists(os.path.join(MEDIA, 'models_X', mesh + e))), None)
    if p is None: return None
    with contextlib.redirect_stdout(io.StringIO()): d = A.carrega(MEDIA, mesh)
    n = max(d['ext']) if 'ext' in d else max(max(d['pos'][i::3]) - min(d['pos'][i::3]) for i in range(3))
    return round(n * lcl(p) * sc * 1.94, 3)


if __name__ == '__main__':
    pedidos = set()
    for a in sys.argv[1:]:
        if a.endswith('.json'): pedidos |= {o['item'][7:] for o in json.load(open(a, encoding='utf8'))['objetos'] if o['item'].startswith('objeto.')}
        else: pedidos.add(a)
    MS = {k.lower(): v for k, v in A.modelos(MEDIA).items()}
    out = json.load(open(DEST, encoding='utf8')) if os.path.exists(DEST) else {}
    fora = []
    for k in sorted(pedidos):
        t = maior_lado(MS[k][0], MS[k][2]) if k in MS else None
        if t: out[k] = t
        else: fora.append(k)
    open(DEST, 'w', encoding='utf8', newline='\n').write(json.dumps(out, indent=1, sort_keys=True) + '\n')
    print('gravados', len(pedidos) - len(fora), '| sem model script (peça montada em código):', ' '.join(fora))
