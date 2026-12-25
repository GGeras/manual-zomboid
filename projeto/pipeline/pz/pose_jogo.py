#!/usr/bin/env python3
"""pose_jogo.py — a pose do JOGO de cada item 3D dos lotes (assets/pz/itens/*.js): no chão e na mão -> assets/pz/pose_jogo.json (lido pelo pz.js no kit).
Por que existe (22/12): o add_itens.py deitava cada malha pelo eixo mais fino (regra de olho); no jogo a pose vem do script. Garrafa ficava deitada,
garfo e ancinho de cabeça para baixo, bolsa em pé, rótulo de caixa espelhado e o item da mão a 90° do encaixe.

Contas do jogo (projectzomboid.jar, B42.20):
  chão (ItemModelRenderer.init/renderMain):  [arma sem WorldStaticModel: Rxyz(0, 180°, 90°)] · inversa(attachment world) · transform da malha · scale
  mão  (AnimatedModelInstanceRenderData.transformToParent):  osso · attachment Bip01_Prop1/2 do item · transform da malha · scale
  attachment = T(offset) · Rx · Ry · Rz · S (ModelInstanceRenderData.makeAttachmentTransform); FBX: MAKE_LEFT_HANDED (z invertido) e o transform
  dos nós (ProcessedAiScene.initMeshTransform multiplica filho · pai). Prova: 2.786 de 2.786 FBX com UpAxis Y de WorldItems ficam com a base em y = 0.
A malha do lote tem os mesmos vértices, na mesma ordem: a rotação entre as duas poses sai por mínimos quadrados (Kabsch).

chao[item] = matriz 3×3 (linhas) aplicada à malha do lote (só quem sai > 5° ou está espelhado; o giro em Y é livre: fica o mais perto do de antes)
mao[item]  = { R: 3×4, L: 3×4 } (linhas; unidades da malha do lote): vértice no espaço do osso Bip01_Prop1 / Bip01_Prop2 ÷ escala do item
Uso (de projeto/): python pipeline/pz/pose_jogo.py "<...>/ProjectZomboid/media" [--conferir]   (--conferir: só mede, não grava)"""
import sys, os, re, json, math, glob, collections, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import convert, fbxbin
PZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'pz')
LIM = 5.0   # graus


def bloco(t, i):
    d = 1; j = i
    while d and j < len(t): d += (t[j] == '{') - (t[j] == '}'); j += 1
    return t[i:j - 1]


def scripts(media):
    """model script -> malha, escala e attachments"""
    out = {}
    for r, _, fs in os.walk(os.path.join(media, 'scripts')):
        for f in sorted(fs):
            if not f.endswith('.txt'): continue
            t = re.sub(r'/\*.*?\*/', '', open(os.path.join(r, f), encoding='utf8', errors='ignore').read(), flags=re.S)
            for m in re.finditer(r'\bmodel\s+(\w+)\s*\{', t):
                b = bloco(t, m.end()); at = {}
                for a in re.finditer(r'attachment\s+(\w+)\s*\{([^}]*)\}', b):
                    g = lambda k, d: [float(x) for x in (re.search(k + r'\s*=\s*([^,\n]+)', a.group(2)) or [0, d])[1].split()]
                    at[a.group(1)] = (g('offset', '0 0 0'), g('rotate', '0 0 0'), g('scale', '1')[0])
                b0 = re.sub(r'attachment\s+\w+\s*\{[^}]*\}', '', b); g = lambda k: (re.search(r'\b' + k + r'\s*=\s*([^,\n]+)', b0) or [0, None])[1]
                if g('mesh'): out.setdefault(m.group(1).lower(), {'mesh': g('mesh').strip(), 'scale': float(g('scale') or 1), 'at': at})
    return out


def usos(media, MS):
    """(modelos que o jogo desenha no chão, dos quais são arma sem WorldStaticModel, modelos de mão)"""
    chao = set(); arma = set(); mao = set()
    for f in glob.glob(os.path.join(media, 'scripts', 'generated', 'items', '*.txt')):
        for _, b in re.findall(r'\bitem\s+(\w+)\s*\{(.*?)\n    \}', open(f, encoding='utf8', errors='ignore').read(), re.S):
            g = lambda k: [v.lower() for v in re.split(r'[;\s]+', (re.search(r'\b' + k + r'\s*=\s*([^,\n]+)', b) or [0, ''])[1].strip()) if v and v != 'null']
            w = g('WorldStaticModel') + g('WorldStaticModelsByIndex'); h = g('WeaponSprite') + g('WeaponSpritesByIndex')
            chao |= set(w); mao |= set(h + g('StaticModel') + g('StaticModelOn') + g('StaticModelsByIndex'))
            if not w: chao |= set(h); arma |= set(h)
    for c in (chao, mao):
        for m in list(c): c |= {m + s for s in ('rotten', 'cooked', 'burnt', '_fluid') if m + s in MS}
    mao |= {k for k, v in MS.items() if any(a in v['at'] for a in ('Bip01_Prop1', 'Bip01_Prop2')) or '_hand' in k}
    return chao, arma, mao


def rot(ax, a):
    c, s = math.cos(a), math.sin(a); M = np.eye(4); i, j = {'x': (1, 2), 'y': (2, 0), 'z': (0, 1)}[ax]
    M[i, i] = M[j, j] = c; M[i, j] = -s; M[j, i] = s; return M
def T(v): M = np.eye(4); M[:3, 3] = v; return M
def S(v): return np.diag([*v, 1.0] if hasattr(v, '__len__') else [v, v, v, 1.0])
def xyz(r): r = [math.radians(x) for x in r]; return rot('x', r[0]) @ rot('y', r[1]) @ rot('z', r[2])
def fbx_xyz(r): r = [math.radians(x) for x in r]; return rot('z', r[2]) @ rot('y', r[1]) @ rot('x', r[0])
def anexo(a): return T(a[0]) @ xyz(a[1]) @ S(a[2])
ZI = np.diag([1, 1, -1, 1.0])


def nos_bin(path):
    import struct
    b = open(path, 'rb').read(); top = fbxbin._nodes(b, 27, struct.unpack_from('<I', b, 23)[0], len(b)); objs = fbxbin._find(top, 'Objects')[2]
    _, m = fbxbin._modelo_da_geom(top, objs, None); con = fbxbin._find(top, 'Connections')
    liga = {}; [liga.setdefault(c[1][1], c[1][2]) for c in con[2] if bytes(c[1][0]) == b'OO']
    Md = {n[1][0]: n for n in objs if n[0] == 'Model'}; ch = []
    while m is not None: ch.append(fbxbin._p70(m)); m = Md.get(liga.get(m[1][0]))
    return ch


def nos_asc(path):
    t = open(path, encoding='latin1').read(); Md = {}; liga = {}
    def p70(b): return {m.group(1): [x.strip().strip('"') for x in m.group(2).split(',')] for m in re.finditer(r'P:\s*"([^"]+)",\s*"[^"]*",\s*"[^"]*",\s*"[^"]*"\s*,([^\n]*)', b)}
    for m in re.finditer(r'^\s*Model:\s*(\d+),[^\n{]*\{', t, re.M): Md[m.group(1)] = p70(bloco(t, m.end()))
    for m in re.finditer(r'C:\s*"OO",(\d+),(\d+)', t): liga.setdefault(m.group(1), m.group(2))
    g = re.search(r'^\s*Geometry:\s*(\d+),', t, re.M); ch = []; c = liga.get(g.group(1)) if g else None
    while c in Md: ch.append(Md[c]); c = liga.get(c)
    return ch


def matrizes(p):
    """nós que o assimp cria para um Model (pai -> filho)"""
    f = lambda k, d=(0, 0, 0): [float(x) for x in p.get(k, d)[:3]]; I = (1, 1, 1); inv = lambda v: [-x for x in v]
    t, r, s = T(f('Lcl Translation')), fbx_xyz(f('Lcl Rotation')), S(f('Lcl Scaling', I)); rp, sp = f('RotationPivot'), f('ScalingPivot')
    if not any(abs(x) > 1e-6 for k in ('RotationOffset', 'RotationPivot', 'PreRotation', 'PostRotation', 'ScalingOffset', 'ScalingPivot', 'GeometricTranslation', 'GeometricRotation') for x in f(k)) and f('GeometricScaling', I) == [1, 1, 1]: return [t @ r @ s]
    return [t, T(f('RotationOffset')), T(rp), fbx_xyz(f('PreRotation')), r, np.linalg.inv(fbx_xyz(f('PostRotation'))), T(inv(rp)), T(f('ScalingOffset')), T(sp), s, T(inv(sp)),
            T(f('GeometricTranslation')), fbx_xyz(f('GeometricRotation')), S(f('GeometricScaling', I))]


def malha(path):
    """vértices na ordem do lote e o transform da malha, no espaço do jogo (y para cima, mão esquerda)"""
    if path.lower().endswith('.x'):
        d = convert.mesh(path, static=True); d = d if isinstance(d, dict) else d[0]
        return np.array(d['pos']).reshape(-1, 3), np.array(d['frame']).reshape(4, 4).T
    if open(path, 'rb').read(18) == b'Kaydara FBX Binary': P, ch = fbxbin.fbx_bin(path, bruto=True)['pos'], nos_bin(path)
    else:
        P, ch = convert.fbx(path, None, bruto=True)['pos'], nos_asc(path); t = open(path, encoding='latin1').read()
        pre = re.search(r'"PreRotation"[^\n]*"",([-\d.e]+),', t[t.index('Model::'):])
        if pre and abs(float(pre.group(1)) + 90) < 1: P = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1)   # desfaz o "de pé" do convert.fbx
    M = np.eye(4)
    for p in reversed(ch):
        for m in matrizes(p): M = m @ M
    return np.asarray(P) @ ZI[:3, :3], ZI @ M @ ZI


def ajuste(P, V):
    """V ~ s·O·P + t; O ortogonal (det −1 = espelhada). None = malha plana ou simétrica demais para dizer"""
    p, v = P - P.mean(0), V - V.mean(0); U, sv, Wt = np.linalg.svd(p.T @ v); q = (p ** 2).sum(); L = []
    if q < 1e-12: return None
    for sinal in (1, -1):
        D = np.eye(3); D[2, 2] = sinal * np.sign(np.linalg.det(Wt.T @ U.T)); O = Wt.T @ D @ U.T; s = np.trace(O @ p.T @ v) / q
        L.append((np.linalg.norm(v - s * p @ O.T) / np.linalg.norm(v), O, s, V.mean(0) - s * O @ P.mean(0)))
    L.sort(key=lambda x: x[0]); return None if L[0][0] > .08 or L[1][0] < 1.5 * L[0][0] else L[0]


def afim(P, V, M):
    """malha com escala desigual no arquivo do jogo (FireAxe.x: lâmina a 0,68; o lote a trouxe crua, 47% mais larga): V = A·P + t exato, com a
    escala desigual dentro de A. None = escala igual nos 3 eixos, malha plana ou vértices que não casam"""
    k = np.linalg.norm(M[:3, :3], axis=0)
    if k.max() / max(k.min(), 1e-9) < 1.02: return None
    p, v = P - P.mean(0), V - V.mean(0); sv = np.linalg.svd(p, compute_uv=False)
    if sv[-1] < 1e-3 * sv[0]: return None
    A = np.linalg.lstsq(p, v, rcond=None)[0].T; r = np.linalg.norm(v - p @ A.T) / np.linalg.norm(v); c = int(np.argmax(np.ptp(P, 0))); s = np.linalg.norm(A[:, c])
    return None if r > .005 else (r, A / s, s, V.mean(0) - A @ P.mean(0))


def giro(C, P):
    """giro em Y livre: o lado comprido (ou a malha) fica virado como antes"""
    e = P.max(0) - P.min(0); a = np.eye(3)[int(np.argmax(e))]; b = C @ a; X = np.diag([-1.0, 1, 1]) if np.linalg.det(C) < 0 else np.eye(3)
    if abs(a[1]) < .5 and math.hypot(b[0], b[2]) > .5: th = math.atan2(b[2], b[0]) - math.atan2(a[2], a[0])
    else: M = C @ X; th = math.atan2(M[0, 2] - M[2, 0], M[0, 0] + M[2, 2]) * -1
    best = max((th, -th, th + math.pi, math.pi - th), key=lambda t: np.trace(rot('y', t)[:3, :3] @ C @ X) if abs(a[1]) > .5 or math.hypot(b[0], b[2]) <= .5 else (rot('y', t)[:3, :3] @ b) @ a)
    return rot('y', best)[:3, :3] @ C


def main():
    media = sys.argv[1]; MS = scripts(media); CHAO, ARMA, MAO = usos(media, MS)
    IDX = {os.path.relpath(os.path.join(r, f), os.path.join(media, 'models_X')).replace(os.sep, '/').lower(): os.path.join(r, f) for r, _, fs in os.walk(os.path.join(media, 'models_X')) for f in fs}
    acha = lambda m: next((IDX[m.split('|')[0].replace(chr(92), '/').lower() + e] for e in ('.fbx', '.x') if m.split('|')[0].replace(chr(92), '/').lower() + e in IDX), None)
    out = {'chao': {}, 'mao': {}}; n = collections.Counter(); rel = {}
    for p in sorted(glob.glob(os.path.join(PZ, 'itens', '*.js'))):
        if '_index' in p: continue
        s = open(p, encoding='utf8').read(); L = json.loads(s[s.index('{'):s.rindex('}') + 1]).get('mesh') or {}
        for k, d in L.items():
            if not isinstance(d, dict) or d.get('bones') or k not in MS: n['sem model script'] += 1; continue
            ms = MS[k]; f = acha(ms['mesh'])
            if not f: n['sem malha'] += 1; continue
            P = np.array(d['pos']).reshape(-1, 3); B, M = malha(f)
            if len(B) != len(P): n['vértices diferentes'] += 1; continue
            n['comparados'] += 1; M = M @ S(ms['scale']); V = lambda A: B @ (A @ M)[:3, :3].T + (A @ M)[:3, 3]
            A = xyz([0, 180, 90]) if k in ARMA else np.eye(4)
            if 'world' in ms['at']: A = A @ np.linalg.inv(anexo(ms['at']['world']))
            a = ajuste(P, V(A)) or afim(P, V(A), M)
            if a and k not in ('fireaxe',) and ajuste(P, V(A)) is None: n['afim (escala desigual)'] += 1; print('afim', k)
            if a is None: n['plano ou simétrico (sem prova)'] += 1; continue
            O = a[1]; inc = math.degrees(math.acos(max(-1, min(1, O[1, 1])))); esp = np.linalg.det(O) < 0
            if k in CHAO: n['de chão'] += 1
            if k in CHAO and inc > LIM: out['chao'][k] = giro(O, P); n['chão: pose'] += 1; rel[k] = (round(inc), esp)
            elif esp: out['chao'][k] = np.diag([-1.0, 1, 1]); n['só espelhado'] += 1
            if k in MAO:
                r = {}; n['de mão'] += 1
                for lado, osso in (('R', 'Bip01_Prop1'), ('L', 'Bip01_Prop2')):
                    e, O, s_, t = (lambda U: ajuste(P, U) or afim(P, U, M))(V(anexo(ms['at'][osso]) if osso in ms['at'] else np.eye(4))) or (0, None, 0, 0)
                    if O is not None: r[lado] = np.column_stack([O, t / s_])
                if any(np.abs(m - np.eye(3, 4)).max() > .02 for m in r.values()): out['mao'][k] = r; n['mão: encaixe'] += 1
    print(dict(n))
    if '--conferir' in sys.argv: [print(k, *v) for k, v in sorted(rel.items())]; return
    num = lambda m: [round(float(x), 4) + 0 for x in np.asarray(m).flatten()]
    J = {'_sobre': 'GERADO por pipeline/pz/pose_jogo.py (não editar): pose do jogo no chão (3x3) e na mão (3x4, R = Prop1, L = Prop2) sobre a malha do lote',
         'chao': {k: num(v) for k, v in sorted(out['chao'].items())}, 'mao': {k: {l: num(m) for l, m in v.items()} for k, v in sorted(out['mao'].items())}}
    q = os.path.join(PZ, 'pose_jogo.json'); open(q, 'w', encoding='utf8', newline='').write(json.dumps(J, separators=(',', ':'), ensure_ascii=False) + chr(10)); print('pose_jogo.json', os.path.getsize(q) // 1024, 'KB')


if __name__ == '__main__': main()
