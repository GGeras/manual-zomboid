#!/usr/bin/env python3
"""fbxbin.py — lê FBX BINÁRIO do jogo (WorldItems/*.fbx: mochilas e itens no chão) e devolve a mesma geometria do convert.fbx (ASCII).
Só lê: Vertices, PolygonVertexIndex, Normals, UV/UVIndex da primeira Geometry. Uso: from fbxbin import fbx_bin; d = fbx_bin(path, comprimento_m)
Opções (opt-in; o padrão continua igual ao de antes, para não mudar a malha dos WorldItems já importados):
  up_z='auto'  aplica (x, z, -y) quando o Model da malha tem PreRotation X ≈ -90 no Properties70 (dados com Z para cima: veículos binários)
  geom='nome'  escolhe a Geometry ligada (Connections OO) ao Model com esse nome (ex.: 'body_mesh'), não a primeira
  real=True    multiplica pelo Lcl Scaling do Model (horsebox e livestock trailer: 0.0254)
  bruto=True   devolve as coordenadas do arquivo (sem centralizar, sem apoiar no chão e sem `length`): veículos, que se montam pelo script do jogo"""
import struct, zlib, numpy as np

def _nodes(b, off, ver, end):
    out = []
    while off < end:
        if ver >= 7500: eo, np_, pl = struct.unpack_from('<QQQ', b, off); off += 24
        else: eo, np_, pl = struct.unpack_from('<III', b, off); off += 12
        nl = b[off]; off += 1
        if eo == 0: break
        name = b[off:off + nl].decode('latin1'); off += nl; props = []; p = off
        for _ in range(np_):
            t = chr(b[p]); p += 1
            if t in 'YCILFD':
                fmt = {'Y': '<h', 'C': '<?', 'I': '<i', 'L': '<q', 'F': '<f', 'D': '<d'}[t]; props.append(struct.unpack_from(fmt, b, p)[0]); p += struct.calcsize(fmt)
            elif t in 'fdlibc':
                n, enc, cl = struct.unpack_from('<III', b, p); p += 12; raw = b[p:p + cl]; p += cl
                if enc == 1: raw = zlib.decompress(raw)
                dt = {'f': '<f4', 'd': '<f8', 'l': '<i8', 'i': '<i4', 'b': '<i1', 'c': '<u1'}[t]; props.append(np.frombuffer(raw, dt, n))
            elif t in 'SR':
                n = struct.unpack_from('<I', b, p)[0]; p += 4; props.append(b[p:p + n]); p += n
            else: raise ValueError('tipo FBX ' + t)
        kids = _nodes(b, off + pl, ver, eo) if off + pl < eo else []
        out.append((name, props, kids)); off = eo
    return out

def _find(nodes, name):
    for n in nodes:
        if n[0] == name: return n
    return None

def _p70(node):
    """Properties70 de um nó -> {nome: [valores]}"""
    p = _find(node[2], 'Properties70'); out = {}
    for q in (p[2] if p else []):
        if q[0] == 'P' and q[1]: out[bytes(q[1][0]).decode('latin1')] = list(q[1][4:])
    return out

def _modelo_da_geom(top, objs, geom):
    """(Geometry, Model) ligados por Connections OO; geom = nome do Model ou da Geometry (sem o sufixo binário) ou None (a primeira)"""
    nome = lambda n: bytes(n[1][1]).split(b'\x00')[0].decode('latin1')
    G = [n for n in objs if n[0] == 'Geometry']; Md = {n[1][0]: n for n in objs if n[0] == 'Model'}
    con = _find(top, 'Connections'); liga = {}
    for c in (con[2] if con else []):
        if c[0] == 'C' and bytes(c[1][0]) == b'OO': liga.setdefault(c[1][1], c[1][2])
    for g in G:
        m = Md.get(liga.get(g[1][0]))
        if geom is None or nome(g) == geom or (m is not None and nome(m) == geom): return g, m
    raise KeyError('geometria %s' % geom)

def fbx_bin(path, length=None, up_z=None, geom=None, real=False, bruto=False):
    b = open(path, 'rb').read(); assert b[:18] == b'Kaydara FBX Binary', path
    auto = up_z == 'auto'   # revisão 09/12: o 'auto' vira True/False pela PreRotation logo abaixo e a marca 'zup' sumia do retorno (o add_itens girava de novo pelo eixo fino)
    ver = struct.unpack_from('<I', b, 23)[0]; top = _nodes(b, 27, ver, len(b))
    objs = _find(top, 'Objects')[2]
    if geom is None and up_z != 'auto' and not real: g = _find(objs, 'Geometry')[2]   # caminho de sempre (WorldItems)
    else:
        gn, mn = _modelo_da_geom(top, objs, geom); g = gn[2]; pm = _p70(mn) if mn is not None else {}
        if up_z == 'auto': up_z = abs(float((pm.get('PreRotation') or [0])[0]) + 90) < 1
        esc = [float(x) for x in pm.get('Lcl Scaling', [1, 1, 1])] if real else [1, 1, 1]
    V = _find(g, 'Vertices')[1][0].astype(float); PI = _find(g, 'PolygonVertexIndex')[1][0]
    if real: V = (V.reshape(-1, 3) * esc).flatten()
    ln = _find(g, 'LayerElementNormal'); N = _find(ln[2], 'Normals')[1][0].astype(float); nmap = bytes(_find(ln[2], 'MappingInformationType')[1][0]).decode()
    lu = _find(g, 'LayerElementUV')
    if lu is None: UV = np.zeros(2); UI = None; umap = 'sem UV'   # malha sem UV (ex.: WorldItems/String, frente mega 11/12): UV zero, a textura vira a cor do canto (0, 0)
    else:
        UV = _find(lu[2], 'UV')[1][0].astype(float); ui = _find(lu[2], 'UVIndex'); UI = ui[1][0] if ui else None
        umap = bytes(_find(lu[2], 'MappingInformationType')[1][0]).decode()
    lus = [n for n in g if n[0] == 'LayerElementUV']   # 2º canal (13/12): ferrugem e dano dos veículos (vehicle_multiuv.frag texCoords1)
    if len(lus) > 1: UV2 = _find(lus[1][2], 'UV')[1][0].astype(float); ui2 = _find(lus[1][2], 'UVIndex'); UI2 = ui2[1][0] if ui2 else None; umap2 = bytes(_find(lus[1][2], 'MappingInformationType')[1][0]).decode()
    else: UV2 = None
    # eixo: os itens do jogo vêm em Z para cima (Blender/3ds) quando a maior extensão vertical está em Z
    P0 = V.reshape(-1, 3); ext0 = P0.max(0) - P0.min(0)
    # up_z='auto' (add_itens.py, revisão 08/12): o item do jogo nasce Z-up com a BASE em z=0 e centrado em x/y (Blender) -> a base vai para o chão (y=0). Sem isso a lata, a garrafa e a abóbora giram deitadas
    mn0, mx0 = P0.min(0), P0.max(0); t0 = ext0.max(); c0 = (mn0 + mx0) / 2
    zb = abs(mn0[2]) <= .03 * t0 and abs(c0[0]) <= .1 * t0 and abs(c0[1]) <= .1 * t0; yb = abs(mn0[1]) <= .03 * t0 and abs(c0[0]) <= .1 * t0 and abs(c0[2]) <= .1 * t0
    zup = (zb and not yb) if up_z == 'auto' else (up_z if up_z is not None else False)
    fix = (lambda x, y, z: (x, z, -y)) if zup else (lambda x, y, z: (x, y, z))
    pos, nrm, uv, uv2, poly = [], [], [], [], []
    for k, i in enumerate(PI):
        i = int(i); end = i < 0; vi = -i - 1 if end else i; poly.append((vi, k))
        if end:
            for a in range(1, len(poly) - 1):
                for vi2, k2 in (poly[0], poly[a], poly[a + 1]):
                    pos += fix(*V[vi2 * 3:vi2 * 3 + 3]); nk = k2 if nmap == 'ByPolygonVertex' else vi2; nrm += fix(*N[nk * 3:nk * 3 + 3])
                    u = 0 if umap == 'sem UV' else (int(UI[k2]) if UI is not None else k2) if umap == 'ByPolygonVertex' else vi2; uv += [UV[u * 2], 1 - UV[u * 2 + 1]]
                    if UV2 is not None: u = (int(UI2[k2]) if UI2 is not None else k2) if umap2 == 'ByPolygonVertex' else vi2; uv2 += [UV2[u * 2], 1 - UV2[u * 2 + 1]]
            poly = []
    P = np.array(pos).reshape(-1, 3); mn, mx = P.min(0), P.max(0); c = (mn + mx) / 2
    if bruto: return {'pos': P, 'nrm': np.array(nrm).reshape(-1, 3), 'uv': np.array(uv).reshape(-1, 2), 'uv2': np.array(uv2).reshape(-1, 2) if uv2 else None}
    P[:, 0] -= c[0]; P[:, 2] -= c[2]; P[:, 1] -= mn[1]
    ext = mx - mn; k = (length / max(ext)) if length else 1; P *= k
    r4 = lambda a: [round(float(x), 4) for x in a]
    return {'pos': r4(P.flatten()), 'nrm': r4(nrm), 'uv': r4(uv), 'idx': list(range(len(P))), 'tex': None, 'frame': None, 'ext': r4(ext * k), **({'zup': bool(zup)} if auto else {})}

if __name__ == '__main__':
    import sys
    for p in sys.argv[1:]:
        d = fbx_bin(p); print(p.split('/')[-1], 'tris', len(d['idx']) // 3, 'ext', d['ext'])
