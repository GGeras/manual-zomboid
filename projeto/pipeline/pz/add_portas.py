#!/usr/bin/env python3
"""add_portas.py — portas, portões e objetos 3D ORIGINAIS do jogo (B42: media/models_X/IsoObject) para o projeto (regra 14).
Uso (de projeto/): python pipeline/pz/add_portas.py ["<...>/ProjectZomboid/media"]   [--listar]

Saída:
  assets/pz/portas.js      portas de casa (11, .glb): carregadas sempre, PZ.porta('<chave>')
  assets/pz/isoobjetos.js  portões de cerca (36, .glb) + lavanderia (.fbx): carregar antes com await PZ.loadIso();
                           PZ.porta('cerca_<n>') e PZ.objetoIso('lavanderia')
Textura = a do script do jogo (media/scripts/generated/models_isoobject.txt, campo texture), em media/textures ou
media/textures/IsoObject; sem ela, a embutida no .glb. Os 36 portões usam UMA textura (guardada uma vez).
Porta/portão: a folha gira na dobradiça (osso DoorBone); o poste (osso PostBone) fica parado (malha '<chave>__fixo').
Unidade = mundo do projeto (1 ladrilho = 1; parede do jogo ≈ 2,45; porta do jogo ≈ 1,96). Sem textura nenhuma = fora."""
import base64, hashlib, json, os, re, struct, sys

HERE = os.path.dirname(os.path.abspath(__file__)); PZ = os.path.join(HERE, '..', '..', 'assets', 'pz')
MEDIA_PADRAO = 'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
# chave: (arquivo .glb, nome curto). *_open = mesma malha já aberta: fora (o PZ.porta abre girando).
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
# portões de cerca: todos os fixtures_doors_fences_01_<n>.glb do script do jogo (n par/ímpar = lados N/W do mesmo portão)
CERCAS = [0, 1, 4, 5, 8, 9, 12, 13, 16, 17, 20, 21, 24, 25, 28, 29, 33, 34, 40, 43, 49, 50, 56, 59, 65, 66, 72, 75, 81, 82, 88, 91, 97, 98, 104, 107, 128, 129]
# objetos 3D parados (.fbx): chave: (arquivo, nome)
OBJETOS = {'lavanderia': ('appliances_laundry_P1_00', 'máquina da lavanderia (appliances_laundry_P1_00)')}
r4 = lambda a: [round(float(x), 4) for x in a]
FMT = {5126: 'f', 5123: 'H', 5125: 'I', 5121: 'B'}; N = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def textura_script(media):
    """modelo do jogo -> png da textura (campo texture de models_isoobject.txt)."""
    s = open(os.path.join(media, 'scripts', 'generated', 'models_isoobject.txt'), encoding='utf-8').read(); out = {}
    for nome, corpo in re.findall(r'model\s+(\S+)\s*\{(.*?)\n\s*\}', s, re.S):
        t = (re.search(r'texture\s*=\s*([^,\n]+)', corpo) or [None, ''])[1].strip()
        p = next((q for q in (os.path.join(media, 'textures', t + '.png'), os.path.join(media, 'textures', 'IsoObject', t + '.png')) if t and os.path.exists(q)), None)
        if p: out[nome] = p
    return out


def glb(path):
    """malha do .glb dividida em folha (osso DoorBone, gira) e fixo (demais ossos); textura embutida; dobradiça."""
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); bin0 = 20 + n + 8

    def acc(i):
        a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]; c, k = a['count'], N[a['type']]; f = FMT[a['componentType']]
        st = bv.get('byteStride') or struct.calcsize(f) * k; o = bin0 + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
        return [v for q in range(c) for v in struct.unpack_from('<%d%s' % (k, f), b, o + q * st)]
    nodes = j['nodes']; piv = next((x.get('translation', [0, 0, 0]) for x in nodes if x.get('name') == 'DoorBone'), [0, 0, 0])
    juntas = [nodes[i].get('name') for i in j['skins'][0]['joints']] if j.get('skins') else []
    partes = {'folha': ([], [], [], []), 'fixo': ([], [], [], [])}
    for m in j['meshes']:
        for p in m['primitives']:
            a = p['attributes']; P, Nn, T = acc(a['POSITION']), acc(a['NORMAL']), acc(a['TEXCOORD_0'])
            if 'JOINTS_0' in a and juntas:
                J, W = acc(a['JOINTS_0']), acc(a['WEIGHTS_0'])
                osso = [juntas[J[4 * v + max(range(4), key=lambda q: W[4 * v + q])]] for v in range(len(P) // 3)]
            else:
                osso = ['DoorBone'] * (len(P) // 3)
            for tri in zip(*[iter(acc(p['indices']))] * 3):
                lado = 'folha' if sum(osso[v] == 'DoorBone' for v in tri) >= 2 else 'fixo'
                pos, nrm, uv, idx = partes[lado]
                for v in tri:
                    idx.append(len(pos) // 3); pos += P[3 * v:3 * v + 3]; nrm += Nn[3 * v:3 * v + 3]
                    uv += [T[2 * v], T[2 * v + 1]]   # glTF já tem v de cima para baixo, igual ao texture() do pz.js (flipY falso)
    png = None
    if j.get('images'):
        bv = j['bufferViews'][j['images'][0]['bufferView']]; o = bin0 + bv.get('byteOffset', 0); png = b[o:o + bv['byteLength']]
    out = {}
    for lado, (pos, nrm, uv, idx) in partes.items():
        if not idx: continue
        xs, ys, zs = pos[0::3], pos[1::3], pos[2::3]
        out[lado] = {'pos': r4(pos), 'nrm': r4(nrm), 'uv': r4(uv), 'idx': idx, 'ext': r4([max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)])}
    return out, r4(piv), png, hashlib.md5(b).hexdigest()[:10]


def data_png(p_ou_bytes):
    b = open(p_ou_bytes, 'rb').read() if isinstance(p_ou_bytes, str) else p_ou_bytes
    return 'data:image/png;base64,' + base64.b64encode(b).decode(), hashlib.md5(b).hexdigest()[:10]


def porta_glb(media, TS, M, T, chave, arq, nome, tex_comum):
    """converte um .glb de porta/portão para M (malhas) e T (texturas)."""
    partes, piv, emb, h = glb(os.path.join(media, 'models_X', 'IsoObject', arq + '.glb'))
    k = 'porta_' + chave; tp = TS.get(arq)
    if tp:   # textura do script do jogo; portões compartilham a mesma (guardada uma vez)
        tk = tex_comum.setdefault(tp, 'tex_' + os.path.splitext(os.path.basename(tp))[0])
        if tk not in T: T[tk], th = data_png(tp); tex_comum[tp + '#h'] = th
        th = tex_comum[tp + '#h']
    elif emb:
        tk = k; T[tk], th = data_png(emb)
    else:
        print('SEM TEXTURA (fora):', chave, arq); return
    for lado, d in partes.items():
        d.update({'tex': tk, 'piv': piv})
        M[k if lado == 'folha' else k + '__fixo'] = d
    M.setdefault(k, {'pos': [], 'nrm': [], 'uv': [], 'idx': [], 'ext': [0, 0, 0], 'tex': tk, 'piv': piv})   # portão só de poste: folha vazia
    M[k].update({'nome': nome, 'arq': arq, 'h': h + th, 'fixo': (k + '__fixo') in M})
    f = M[k]; print(f"{chave:14s} folha {len(f['idx']) // 3:5d} tris  fixo {len(M.get(k + '__fixo', {}).get('idx', [])) // 3:5d}  tex {tk}")


def salvar(arq, d, nota):
    with open(os.path.join(PZ, arq), 'w', encoding='utf-8', newline='\n') as f:
        f.write('// gerado por pipeline/pz/add_portas.py (não editar à mão): %s\n' % nota)
        f.write('export default ' + json.dumps(d, separators=(',', ':'), ensure_ascii=False) + ';\n')


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]; media = (args[0] if args else MEDIA_PADRAO).rstrip('/\\')
    if '--listar' in sys.argv:
        for k, (arq, nome) in PORTAS.items(): print(f'{k:12s} {arq:28s} {nome}')
        for n in CERCAS: print(f'cerca_{n:<6d} fixtures_doors_fences_01_{n}')
        for k, (arq, nome) in OBJETOS.items(): print(f'{k:12s} {arq:28s} {nome}')
        sys.exit()
    TS = textura_script(media); comum = {}
    M, T = {}, {}
    for k, (arq, nome) in PORTAS.items(): porta_glb(media, TS, M, T, k, arq, nome, comum)
    salvar('portas.js', {'mesh': M, 'tex': T}, 'portas 3D originais do jogo (models_X/IsoObject)')
    M2, T2 = {}, {}
    for n in CERCAS:
        porta_glb(media, TS, M2, T2, 'cerca_%d' % n, 'fixtures_doors_fences_01_%d' % n, 'portão de cerca (fixtures_doors_fences_01_%d)' % n, comum)
    sys.path.insert(0, HERE); from fbxbin import fbx_bin
    for k, (arq, nome) in OBJETOS.items():
        d = fbx_bin(os.path.join(media, 'models_X', 'IsoObject', arq + '.fbx'), None, 'auto')
        if d.pop('zup', False):   # como no add_worlditems.py: o itemModel inverte o x (escala -1)
            d['pos'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['pos'])]; d['nrm'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['nrm'])]
        tp = TS.get(arq); assert tp, 'sem textura no script: ' + arq
        n = 'iso_' + k; T2[n], th = data_png(tp); d.update({'nome': nome, 'arq': arq, 'h': hashlib.md5(open(os.path.join(media, 'models_X', 'IsoObject', arq + '.fbx'), 'rb').read()).hexdigest()[:10] + th})
        M2[n] = d; print(f"{k:14s} tris {len(d['idx']) // 3:5d}  tamanho {d['ext']}")
    salvar('isoobjetos.js', {'mesh': M2, 'tex': T2}, 'portões e objetos 3D originais do jogo (models_X/IsoObject); carregar com PZ.loadIso()')
    print(len(M), 'malha(s) em portas.js ·', len(M2), 'em isoobjetos.js')
