#!/usr/bin/env python3
"""glbparse.py — lê glTF 2.0 binário (.glb) do jogo (media/models_X/IsoObject: portas e portões) sem dependência.
Devolve a malha com pele e as animações, no formato de assets/pz/portas_moveis.js:
  {pos, nrm, uv, idx, j (osso de cada vértice), bones: [{n, p, t, r, s}], inv (bind inversa por osso da pele),
   anims: {Open: {dur, ch: [[osso, 'rotation'|'translation'|'scale', tempos, valores]]}, Close: ...}, img (PNG embutido, nome)}
Uso: python pipeline/pz/glbparse.py <arquivo.glb>   (imprime o resumo)"""
import struct, json, sys

CT = {5126: ('f', 4), 5123: ('H', 2), 5121: ('B', 1), 5125: ('I', 4)}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


def ler(path):
    d = open(path, 'rb').read()
    mg, ver, ln = struct.unpack_from('<4sII', d, 0)
    assert mg == b'glTF' and ver == 2, path
    o, ch = 12, {}
    while o < ln:
        cl, ct = struct.unpack_from('<I4s', d, o); ch[ct] = d[o + 8:o + 8 + cl]; o += 8 + cl
    return json.loads(ch[b'JSON']), ch.get(b'BIN\x00', b'')


def acc(j, b, i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]; f, s = CT[a['componentType']]; n = NC[a['type']]
    o = bv.get('byteOffset', 0) + a.get('byteOffset', 0); st = bv.get('byteStride', s * n)
    v = [struct.unpack_from('<%d%s' % (n, f), b, o + k * st) for k in range(a['count'])]
    if a.get('normalized') and f in 'BH':
        v = [tuple(x / (255. if f == 'B' else 65535.) for x in t) for t in v]
    return v


def r(x, n=5):
    return [round(float(v), n) for v in x]


def malha(path):
    j, b = ler(path)
    pr = j['meshes'][0]['primitives'][0]; A = pr['attributes']
    P = acc(j, b, A['POSITION']); N = acc(j, b, A['NORMAL']); U = acc(j, b, A['TEXCOORD_0']); I = acc(j, b, pr['indices'])
    sk = j['skins'][0]; ossos = sk['joints']
    J = acc(j, b, A['JOINTS_0']); W = acc(j, b, A['WEIGHTS_0'])
    jv = [int(jt[max(range(4), key=lambda k: w[k])]) for jt, w in zip(J, W)]   # 1 osso por vértice (as portas do jogo usam peso 1)
    pai = {c: k for k, n in enumerate(j['nodes']) for c in n.get('children', [])}
    nos = j['nodes']
    bones = [{'n': nos[k].get('name'), 'p': pai.get(k, -1), 't': r(nos[k].get('translation', [0, 0, 0])),
              'r': r(nos[k].get('rotation', [0, 0, 0, 1]), 7), 's': r(nos[k].get('scale', [1, 1, 1]))} for k in range(len(nos))]
    inv = [r(m, 6) for m in acc(j, b, sk['inverseBindMatrices'])] if 'inverseBindMatrices' in sk else None
    anims = {}
    for a in j.get('animations', []):
        ch = []; dur = 0
        for c in a['channels']:
            s = a['samplers'][c['sampler']]; t = [x[0] for x in acc(j, b, s['input'])]; v = acc(j, b, s['output'])
            dur = max(dur, t[-1]); ch.append([c['target']['node'], c['target']['path'], r(t, 4), [r(x, 6) for x in v]])
        anims[a['name']] = {'dur': round(dur, 4), 'ch': ch}
    img = None
    if j.get('images'):
        im = j['images'][0]; bv = j['bufferViews'][im['bufferView']]
        img = (im.get('name'), b[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']])
    malha_no = next(k for k, n in enumerate(nos) if 'mesh' in n)
    return {'pos': r(sum(P, ())), 'nrm': r(sum(N, ()), 4), 'uv': r(sum(U, ())), 'idx': [x[0] for x in I],
            'j': [ossos[x] for x in jv], 'skin': ossos, 'node': malha_no, 'bones': bones, 'inv': inv, 'anims': anims}, img


if __name__ == '__main__':
    for p in sys.argv[1:]:
        m, img = malha(p)
        print(p, len(m['pos']) // 3, 'vértices', len(m['idx']) // 3, 'triângulos', [b['n'] for b in m['bones']],
              {k: v['dur'] for k, v in m['anims'].items()}, 'textura embutida:', img and img[0])
