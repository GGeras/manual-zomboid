#!/usr/bin/env python3
"""add_portas.py — portas 3D ORIGINAIS do jogo (B42: media/models_X/IsoObject/*.glb, textura do jogo embutida) em assets/pz/portas.js.
Uso (de projeto/): python pipeline/pz/add_portas.py ["<...>/ProjectZomboid/media"]   [--listar]
Regra 14: no jogo a folha da porta é esta malha (gira na dobradiça = osso DoorBone); a parede/batente continuam sprites (tiles.js).
Chave no catálogo: cenario.porta_<chave>; no código: PZ.porta('<chave>') (pz.js). Unidade = mundo do projeto (1 ladrilho = 1; altura da
parede do jogo ≈ 2,45; a porta do jogo ≈ 1,96). Sem textura no arquivo do jogo = fora (door_n_sw, stairs*)."""
import base64, hashlib, json, os, struct, sys

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'assets', 'pz', 'portas.js')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
# chave: (arquivo .glb, nome curto). _open = mesma malha já aberta: fora (o PZ.porta abre girando).
PORTAS = {
    'casa_e': ('door_pair_left_n', 'porta dupla (folha esquerda)'),
    'casa_d': ('door_pair_right_n', 'porta dupla (folha direita)'),
    'casa_e_w': ('door_pair_left_w', 'porta dupla (folha esquerda, lado W)'),
    'casa_d_w': ('door_pair_right_w', 'porta dupla (folha direita, lado W)'),
    'casa_se': ('door_w_se', 'porta de casa'),
    'madeira': ('carpentry_01_48', 'porta de madeira (carpintaria)'),
    'madeira_w': ('carpentry_01_49', 'porta de madeira (carpintaria, lado W)'),
    'banheiro': ('fixtures_bathroom_01_48', 'porta de box de banheiro'),
    'banheiro_w': ('fixtures_bathroom_01_49', 'porta de box de banheiro (lado W)'),
    'baixa': ('fixtures_doors_02_18', 'portinhola baixa'),
    'baixa_w': ('fixtures_doors_02_19', 'portinhola baixa (lado W)'),
}
r4 = lambda a: [round(float(x), 4) for x in a]
FMT = {5126: 'f', 5123: 'H', 5125: 'I', 5121: 'B'}; N = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def glb(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); bin0 = 20 + n + 8

    def acc(i):
        a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]; c, k = a['count'], N[a['type']]; f = FMT[a['componentType']]
        st = bv.get('byteStride') or struct.calcsize(f) * k; o = bin0 + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
        return [v for q in range(c) for v in struct.unpack_from('<%d%s' % (k, f), b, o + q * st)]
    nodes = j['nodes']; piv = next((x.get('translation', [0, 0, 0]) for x in nodes if x.get('name') == 'DoorBone'), [0, 0, 0])
    pos, nrm, uv, idx = [], [], [], []
    for m in j['meshes']:
        for p in m['primitives']:
            a = p['attributes']; base = len(pos) // 3
            pos += acc(a['POSITION']); nrm += acc(a['NORMAL']); t = acc(a['TEXCOORD_0']); uv += [v if i % 2 == 0 else 1 - v for i, v in enumerate(t)]
            idx += [base + i for i in acc(p['indices'])]   # glTF: v de cima para baixo; o texture() do pz.js usa flipY (por isso 1 - v)
    if not j.get('images'):
        return None
    im = j['images'][0]; bv = j['bufferViews'][im['bufferView']]; o = bin0 + bv.get('byteOffset', 0); png = b[o:o + bv['byteLength']]
    xs, ys, zs = pos[0::3], pos[1::3], pos[2::3]
    ext = [max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)]
    return {'pos': r4(pos), 'nrm': r4(nrm), 'uv': r4(uv), 'idx': idx, 'ext': r4(ext), 'piv': r4(piv),
            'h': hashlib.md5(b).hexdigest()[:10]}, png


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]; media = (args[0] if args else MEDIA_PADRAO).rstrip('/\\')
    if '--listar' in sys.argv:
        for k, (arq, nome) in PORTAS.items(): print(f'{k:12s} {arq:28s} {nome}')
        sys.exit()
    M, T, nomes = {}, {}, {}
    for k, (arq, nome) in PORTAS.items():
        r = glb(os.path.join(media, 'models_X', 'IsoObject', arq + '.glb'))
        if not r: print('SEM TEXTURA (fora):', k, arq); continue
        d, png = r; d['nome'] = nome; d['arq'] = arq; M['porta_' + k] = d
        T['porta_' + k] = 'data:image/png;base64,' + base64.b64encode(png).decode()
        print(f"{k:12s} tris {len(d['idx']) // 3:4d}  tamanho {d['ext']}  dobradiça {d['piv']}")
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('// gerado por pipeline/pz/add_portas.py (não editar à mão): portas 3D originais do jogo (models_X/IsoObject)\n')
        f.write('export default ' + json.dumps({'mesh': M, 'tex': T}, separators=(',', ':'), ensure_ascii=False) + ';\n')
    print(len(M), 'porta(s) ->', os.path.relpath(OUT))
