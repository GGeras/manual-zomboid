"""malhas3d.py — peças que as caixas de moveis3d.py deixam em degraus (cone, caixas de correio, bueiro, hidrante, poste, arbustos): malha lisa
(torno, arco, disco e folhagem com relevo) com a textura tirada do próprio desenho do jogo.

Pedido (Bruno, 23/12: "faltava 3D ou o 3D estava muito ruim na aplicação da textura"). O jogo não tem malha destas peças, só o desenho.
Saída: assets/tiles/malhas3d.json = { modelos: {m: {p, u, i, tex}} }, m = o mesmo nome do modelo em moveis3d.json (que continua com as caixas:
episódio até o 62 não muda). p = posições (x, y, z em milésimos de ladrilho), u = UV (em 1/10000), i = triângulos.
Uso (pasta projeto): python pipeline/pz/malhas3d.py [--so nome,nome]
"""
import base64, io, json, math, os, sys

import numpy as np
from PIL import Image
from scipy import ndimage

import moveis3d as M

PY, TILES = M.PY, M.TILES
VER = np.array([1, 64 / PY, 1]) / np.linalg.norm([1, 64 / PY, 1])   # para a câmera do jogo
OX, OY = 64, 224   # âncora do desenho (o de vários ladrilhos muda)
DENS = 128   # texels por unidade
D = lambda n: f'street_decoration_01_{n}'


# ---------- desenho do jogo ----------
def desenho(n, simetrico=None):
    """RGB com a cor da peça estendida para fora do contorno (a borda nunca puxa transparente) + máscara. simetrico = x do eixo: média com o espelho."""
    a = np.array(n if isinstance(n, Image.Image) else Image.open(os.path.join(TILES, n + '.png')).convert('RGBA')).astype(float)
    ok = a[..., 3] >= 200
    rgb = a[..., :3]
    if simetrico is not None:
        x = np.clip(np.round(2 * simetrico - np.arange(a.shape[1])).astype(int), 0, a.shape[1] - 1)
        e, oe = rgb[:, x], ok[:, x]
        rgb = np.where((ok & oe)[..., None], (rgb + e) / 2, np.where(ok[..., None], rgb, e)); ok = ok | oe
    i = ndimage.distance_transform_edt(~ok, return_distances=False, return_indices=True)
    return rgb[i[0], i[1]], ok

def pega(rgb, x, y):
    """Cor em (x, y) do desenho: pixel nítido, só com a borda entre dois pixels suavizada (sem serrilhado e sem borrão)."""
    def n(v):
        v = v - .5; b = np.floor(v); return b + np.clip((v - b - .5) * 2.6 + .5, 0, 1) + .5
    x, y = n(x), n(y)
    return np.stack([ndimage.map_coordinates(rgb[..., c], [y - .5, x - .5], order=1, mode='nearest') for c in range(3)], -1)

def tela(p):
    return OX + (p[..., 0] - p[..., 2]) * 64, OY + (p[..., 0] + p[..., 2]) * 32 - p[..., 1] * PY


# ---------- superfícies: grade de pontos (linhas de baixo para cima, colunas da esquerda para a direita, vista de fora) ----------
def grade(P, n, m):
    """Interpola a grade P em n x m pontos (centro dos texels)."""
    r, c = P.shape[:2]
    a, b = (np.arange(n) + .5) / n * (r - 1), (np.arange(m) + .5) / m * (c - 1)
    aa, bb = np.meshgrid(a, b, indexing='ij')
    return np.stack([ndimage.map_coordinates(P[..., k], [aa, bb], order=1, mode='nearest') for k in range(3)], -1)

def tamanho(P):
    l = lambda e: float(np.linalg.norm(np.diff(P, axis=e), axis=-1).sum(axis=e).max())
    return max(3, round(l(0) * DENS)), max(3, round(l(1) * DENS))

def quad(a, b, c, d):
    """a = baixo-esquerda, b = baixo-direita, c = cima-direita, d = cima-esquerda."""
    return np.array([[a, b], [d, c]], float)

def caixa(x0, x1, y0, y1, z0, z1):
    return [quad((x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)), quad((x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)),
            quad((x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)), quad((x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)),
            quad((x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0)), quad((x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1))]

def torno(perfil, cx, cz, lados=32, de=0, ate=2 * math.pi):
    """perfil = [(raio, y)] de baixo para cima. Coluna 0 = ângulo `de` (0 = de frente para a câmera)."""
    t = np.linspace(de, ate, lados + 1) + math.pi / 4
    return np.array([[(cx + r * math.sin(a), y, cz + r * math.cos(a)) for a in t] for r, y in perfil], float)

def arco(lado, reta, altura, n=14):
    """Contorno de caixa de correio (de lado): sobe reto, meia elipse em cima, desce reto. [(s, y)] com s de -lado/2 a lado/2."""
    r = lado / 2
    return [(-r, 0)] + [(-r * math.cos(math.pi * k / n), reta + (altura - reta) * math.sin(math.pi * k / n)) for k in range(n + 1)] + [(r, 0)]


# ---------- pintura ----------
def pintar(sups, vistas, par=None):
    """Cada superfície recebe a cor do desenho que a vê mais de frente e sem nada na frente (mapa de profundidade por lado)."""
    lados = {l: desenho(n) for l, n in vistas.items()}
    # encaixe de cada desenho no modelo (o mourão e os lados de trás vêm deslocados no ladrilho)
    prof, desl = {}, {}
    for l, (_, ok) in lados.items():
        H, W = ok.shape
        z = np.full((H * 2, W * 2), -9.)
        for P in sups:
            n, m = tamanho(P); Q = M.girar(grade(P, n * 3, m * 3), l); x, y = tela(Q)
            xi, yi = np.clip((x * 2).astype(int), 0, 2 * W - 1), np.clip((y * 2).astype(int), 0, 2 * H - 1)
            np.maximum.at(z, (yi, xi), Q @ VER)
        prof[l] = z
        s = (z > -8).reshape(H, 2, W, 2).any((1, 3))
        nota = lambda d: (s & np.roll(ok, d, (0, 1))).sum() / max(1, (s | np.roll(ok, d, (0, 1))).sum())
        desl[l] = max(((a, b) for a in range(-40, 41, 2) for b in range(-48, 49, 2)), key=nota)
        desl[l] = max(((desl[l][0] + a, desl[l][1] + b) for a in (-1, 0, 1) for b in (-1, 0, 1)), key=nota)
        print(f'   lado {l}: contorno {nota(desl[l]):.2f} deslocado {desl[l]}')
    saida, cobre = [], []
    for P in sups:
        n, m = tamanho(P); G = grade(P, n, m)
        gu, gv = np.gradient(G, axis=1), np.gradient(G, axis=0)
        N = np.cross(gu, gv); N /= np.maximum(np.linalg.norm(N, axis=-1, keepdims=True), 1e-9)
        cor, melhor, resto, rm = np.zeros((n, m, 3)), np.zeros((n, m)), np.zeros((n, m, 3)), np.full((n, m), -9.)
        for l, (rgb, _) in lados.items():
            Q, f = M.girar(G, l), M.girar(N, l) @ VER
            x, y = tela(Q); H, W = rgb.shape[:2]
            z = prof[l][np.clip((y * 2).astype(int), 0, 2 * H - 1), np.clip((x * 2).astype(int), 0, 2 * W - 1)]
            c = pega(rgb, x - desl[l][1], y - desl[l][0])
            w = np.where((f > .12) & (z < Q @ VER + .05), f * (1 - .03 * l), 0)
            t = w > melhor; cor[t], melhor[t] = c[t], w[t]
            t = f > rm; resto[t], rm[t] = c[t], f[t]
        falta = melhor <= 0; cobre.append(1 - falta.mean())
        if falta.all():
            cor = resto * .8
        elif falta.any():   # canto escondido: copia o texel pintado mais perto na mesma superfície
            i = ndimage.distance_transform_edt(falta, return_distances=False, return_indices=True); cor = cor[i[0], i[1]]
        saida.append(cor)
    for k, j in enumerate(par or []):   # peça simétrica: o lado que o desenho não mostra repete o oposto
        if cobre[k] < .6 and cobre[j] > cobre[k]:
            n, m = tamanho(sups[k]); a = saida[j]; saida[k] = a[(np.arange(n) * a.shape[0] // n)][:, (np.arange(m) * a.shape[1] // m)]
    return saida

def pintar_torno(P, n, cx, cz, repete=4):
    """Peça redonda com um desenho só: usa a faixa do meio do desenho (a que olha para a câmera) e a espelha em volta — sem emenda nem borda esticada."""
    rgb, _ = desenho(n, 64 + (cx - cz) * 64)
    a, b = tamanho(P); G = grade(P, a, b)
    t = (np.arange(b) + .5) / b * repete * 2          # `repete` pares de faixas espelhadas em volta
    k = np.floor(t).astype(int); f = np.where(k % 2 == 0, t - k, 1 - (t - k)) * math.pi / repete
    r = np.hypot(G[..., 0] - cx, G[..., 2] - cz)
    ang = f[None, :] + math.pi / 4
    x, y = tela(np.stack([cx + r * np.sin(ang), G[..., 1], cz + r * np.cos(ang)], -1))
    return pega(rgb, x, y)


# ---------- montagem ----------
def pacote(sups, cores):
    """Junta tudo: vértices, UV e atlas com margem."""
    m, larg = 3, 512
    larg = max(larg, max(c.shape[1] for c in cores) + 2 * m)
    x = y = linha = 0; lugar = {}
    for k in sorted(range(len(cores)), key=lambda k: -cores[k].shape[0]):
        h, w = cores[k].shape[:2]
        if x + w + 2 * m > larg:
            x, y, linha = 0, y + linha, 0
        lugar[k] = (x + m, y + m); x, linha = x + w + 2 * m, max(linha, h + 2 * m)
    alt = y + linha; at = np.zeros((alt, larg, 3), np.uint8)
    p, u, i = [], [], []
    for k, (P, c) in enumerate(zip(sups, cores)):
        px, py = lugar[k]; h, w = c.shape[:2]; r, q = P.shape[:2]
        c = np.clip(c[::-1], 0, 255).astype(np.uint8)   # linha 0 da grade = embaixo
        at[py - m:py + h + m, px - m:px + w + m] = np.pad(c, ((m, m), (m, m), (0, 0)), mode='edge')
        b = len(p) // 3
        for a in range(r):
            for e in range(q):
                p += [round(float(v) * 1000) for v in P[a, e]]
                u += [round((px + w * e / (q - 1)) / larg * 10000), round((1 - (py + h - h * a / (r - 1)) / alt) * 10000)]
        for a in range(r - 1):
            for e in range(q - 1):
                s = b + a * q + e
                i += [s, s + 1, s + q + 1, s, s + q + 1, s + q]
    buf = io.BytesIO(); Image.fromarray(at, 'RGB').save(buf, 'PNG', optimize=True)
    return {'p': p, 'u': u, 'i': i, 'tex': 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()}


# ---------- peças ----------
def placa_quadrada(b, h, cx, cz):
    """Base de borracha com a borda chanfrada."""
    c = .012
    f = caixa(cx - b, cx + b, 0, h - c, cz - b, cz + b)[:4]
    t = lambda x, z, e, y: (cx + x * (b - e), y, cz + z * (b - e))
    for (x0, z0), (x1, z1) in (((-1, 1), (1, 1)), ((1, 1), (1, -1)), ((1, -1), (-1, -1)), ((-1, -1), (-1, 1))):
        f.append(quad(t(x0, z0, 0, h - c), t(x1, z1, 0, h - c), t(x1, z1, c, h), t(x0, z0, c, h)))
    return f + [quad(t(-1, 1, c, h), t(1, 1, c, h), t(1, -1, c, h), t(-1, -1, c, h))]

def redonda(n, cx, cz, perfil, base=None, boca=None):
    """Torno com a base quadrada opcional. boca = (raio, y do fundo): furo em cima."""
    sups, cores = [], []
    if base:
        q = placa_quadrada(*base, cx, cz); sups += q
        rgb, _ = desenho(n, 64 + (cx - cz) * 64)
        for P in q:   # um desenho só: o lado que aparece vale para o de trás; o tampo, sem o pedaço que o corpo tapa
            G = grade(P, *tamanho(P)); X, Z = G[..., 0] - cx, G[..., 2] - cz
            N = np.cross(P[0, 1] - P[0, 0], P[1, 0] - P[0, 0])
            if N[1] > .9 * np.linalg.norm(N):
                X, Z = np.maximum(np.abs(X), np.abs(Z)), np.minimum(np.abs(X), np.abs(Z)); X = np.maximum(X, base[0] * .72)
            elif abs(N[0]) > abs(N[2]): X = np.abs(X)
            else: X, Z = np.abs(Z), X
            cores.append(pega(rgb, *tela(np.stack([cx + X, G[..., 1], cz + Z], -1))))
    P = torno(perfil, cx, cz); sups.append(P); cores.append(pintar_torno(P, n, cx, cz, 9))
    if boca:
        r, fundo = boca; y = perfil[-1][1]
        P = torno([(r, y), (r * .9, fundo), (.001, fundo)], cx, cz); c = pintar_torno(torno([(r, y), (r, y)], cx, cz), n, cx, cz)
        sups.append(P); esc = c.reshape(-1, 3).mean(0) * .35; cores.append(np.tile(esc, (*tamanho(P), 1)))
    return pacote(sups, cores)

def cone():
    n, cx, cz = D(26), 0, -.02
    perfil = [(.105, .045), (.1, .07), (.093, .1), (.043, .565), (.04, .585), (.03, .59)]
    return redonda(n, cx, cz, perfil, (.18, .045), (.03, .5))

def barril():
    n, cx, cz = D(27), -.05, 0
    return redonda(n, cx, cz, [(.13, .05), (.13, .715), (.146, .725), (.146, .765), (.135, .775), (.11, .775)], (.23, .05), (.11, .66))

def hidrante():
    n, cx, cz = D(12), -.04, -.06
    a = np.array(Image.open(os.path.join(TILES, n + '.png')).convert('RGBA'))[..., 3] >= 200
    r0 = .1
    perfil = [(.15, 0), (.15, .035), (r0, .05), (r0, .42), (.128, .435), (.128, .465), (r0 * .98, .475), (.092, .53), (.07, .58), (.042, .605), (.042, .68), (.03, .69), (.001, .69)]
    sups = [torno(perfil, cx, cz)]; cores = [pintar_torno(sups[0], n, cx, cz)]
    rgb, _ = desenho(n)
    for g, r in ((0, .052), (math.pi / 2, .052), (-math.pi / 2, .052)):   # as 3 saídas de água
        dx, dz = math.sin(g), math.cos(g); y = .33
        P = np.array([[(cx + dx * d + dz * q * math.cos(t), y + q * math.sin(t), cz + dz * d - dx * q * math.cos(t)) for t in np.linspace(0, 2 * math.pi, 17)]
                      for q, d in ((r, .06), (r, .135), (r * 1.15, .137), (r * 1.15, .16), (r * .5, .162), (r * .5, .178), (.001, .179))])
        G = grade(P, *tamanho(P)); fx, fz = G[..., 0] - cx, G[..., 2] - cz
        d, q = fx * dx + fz * dz, fx * dz - fz * dx
        sups.append(P); cores.append(pega(rgb, *tela(np.stack([cx + q, G[..., 1], cz + d], -1))))
    return pacote(sups, cores)

def poste():
    m = json.load(open(os.path.join(TILES, 'moveis3d.json'), encoding='utf-8'))['modelos']['rua_poste']['caixas']
    b = [(c[0] / 2, c[4] - c[1] / 2, c[4] + c[1] / 2) for c in m[::3]]; cx, cz = m[0][3], m[0][5]   # as medidas já ajustadas das fatias
    perfil = []
    for r, y0, y1 in b[:4]:
        perfil += [(r, y0), (r, y1)]
    y, h = b[4][1], b[-1][2]; R = (h - y) / 2
    perfil += [(max(.001, R * math.sin(math.pi * k / 12)), y + R - R * math.cos(math.pi * k / 12)) for k in range(2, 13)]
    P = torno(perfil, cx, cz)
    return pacote([P], [pintar_torno(P, 'lighting_outdoor_01_1', cx, cz, 8)])

def bueiro():
    n = D(15); a = np.array(Image.open(os.path.join(TILES, n + '.png')).convert('RGBA'))[..., 3] >= 200
    ys, xs = np.nonzero(a); X, Y = (xs.min() + xs.max() + 1) / 2, (ys.min() + ys.max() + 1) / 2
    R = (xs.max() + 1 - xs.min()) / 2 / (64 * math.sqrt(2)) * .985; alto = .026
    # centro no ladrilho (a peça entra pelo centro); o tampo do desenho é esticado do olhar de cima, sem mudar o tamanho
    rgb, _ = desenho(n); cx, cz = ((X - 64) / 64 + (Y - 224) / 32) / 2, ((Y - 224) / 32 - (X - 64) / 64) / 2
    topo = torno([(R * .92, alto), (.001, alto)], cx, cz, 48); lado = torno([(R, 0), (R, alto * .55), (R * .92, alto)], cx, cz, 48)
    # tampa em quadrado (o disco polar apertaria o desenho no meio): grade quadrada levada ao círculo
    k = 16; s = np.linspace(-1, 1, k + 1); q = np.zeros((k + 1, k + 1, 3))
    for i, v in enumerate(s):
        for j, u in enumerate(s):
            q[i, j] = (cx + R * .92 * u * math.sqrt(1 - v * v / 2), alto, cz - R * .92 * v * math.sqrt(1 - u * u / 2))
    cores = []
    for P in (q, lado):
        G = grade(P, *(2 * v for v in tamanho(P))) if P is q else grade(P, *tamanho(P)); x, y = 64 + (G[..., 0] - G[..., 2]) * 64, 224 + (G[..., 0] + G[..., 2]) * 32
        cores.append(pega(rgb, x, y))
    return pacote([q, lado], cores)

def correio():
    """Caixa de poste: mourão, corpo em arco de verdade, porta na frente (+z) e a bandeirinha vermelha solta do lado."""
    a, c, y, h, cx, cz = .2, .47, .79, .2, -.02, 0
    ar = arco(a, h * .48, h, 14); z0, z1 = cz - c / 2, cz + c / 2
    corpo = np.array([[(cx - s, y + t, z) for z in (z0, z1)] for s, t in ar]).transpose(1, 0, 2)
    corpo = np.array([[(cx + s, y + t, z) for s, t in ar] for z in (z1, z0)])   # de fora: da borda da porta para o fundo
    def tampa(z, f):
        L = ar if f > 0 else ar[::-1]; n = len(L) // 2 + 1
        return np.array([[(cx + ar[k][0] * f, y + ar[k][1], z), (cx - ar[k][0] * f, y + ar[k][1], z)] for k in range(n)])
    fundo = quad((cx - a / 2, y, z0), (cx + a / 2, y, z0), (cx + a / 2, y, z1), (cx - a / 2, y, z1))
    m = .022
    sups = caixa(cx - m, cx + m, 0, y, cz - m, cz + m)[:4] + [corpo, tampa(z1, 1), tampa(z0, -1), fundo]
    lados = {0: D(19), 1: D(18), 2: D(21), 3: D(20)}
    cores = pintar(sups, lados)
    # o vermelho pintado no metal sai (a bandeira é peça solta): cinza do próprio corpo na mesma altura
    for k in range(4, 7):
        v = cores[k]; ruim = ndimage.binary_dilation((v[..., 0] > v[..., 1] + 18), iterations=5)
        if ruim.any() and not ruim.all():
            i = ndimage.distance_transform_edt(ruim, return_distances=False, return_indices=True); v[ruim] = v[i[0], i[1]][ruim]
            cores[k] = np.where(ruim[..., None], ndimage.gaussian_filter(v, (3, 3, 0)), v)
    r = desenho(D(19)); px = r[0][r[1]]; verm = np.median(px[px[:, 0] > px[:, 1] + 60], 0)
    fx = cx + a / 2 + .012; zf = cz + c * .22
    for q in (caixa(fx - .008, fx + .008, y + .05, y + .26, zf - .012, zf + .012), caixa(fx - .009, fx + .009, y + .19, y + .262, zf - .075, zf - .012)):
        for j, P in enumerate(q):
            sups.append(P); cores.append(np.tile(verm * (1, .82, .8, .9, 1.12, .7)[j], (*tamanho(P), 1)))
    return pacote(sups, cores)

def correio_azul():
    """Caixa de coleta: 4 pés, corpo com topo em arco de verdade (de lado) e a boca funda na frente."""
    x0, x1, z0, z1, hp, h = -.325, .285, -.385, .065, .16, 1.13
    c = z1 - z0; cz = (z0 + z1) / 2; reta = h - hp - c / 2
    ar = arco(c, reta, h - hp, 18)   # s = z
    # boca do correio: funda de verdade entre as duas bordas (o desenho só a pinta)
    bx, ent = .075, .2
    na = next(k for k, (s, t) in enumerate(ar) if s > -c / 2 + ent)              # onde a tampa volta a fechar
    fim = ar[na]; dentro = [ar[1], (-c / 2 + ent, ar[1][1] + .1), (fim[0], fim[1] - .012), fim]
    faixa = lambda L, a, b: np.array([[(x, hp + t, cz - s) for x in (a, b)] for s, t in L])
    xa, xb = x0 + bx, x1 - bx
    casca = [faixa(ar, x0, xa), faixa(ar, xb, x1), faixa(ar[:2], xa, xb), faixa(dentro[:2], xa, xb), faixa(dentro[1:3], xa, xb), faixa(dentro[2:], xa, xb), faixa(ar[na:], xa, xb)]
    borda = ar[1:na + 1]; q = np.linspace(0, 1, len(borda)); seg = np.array(dentro)
    L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(seg, axis=0).T))]); L /= L[-1]
    par = [(np.interp(v, L, seg[:, 0]), np.interp(v, L, seg[:, 1])) for v in q]
    for x, f in ((xa, 1), (xb, -1)):
        P = np.array([[(x, hp + t, cz - s) for s, t in (a, b)] for a, b in zip(borda, par)]); casca.append(P if f > 0 else P[:, ::-1])
    def lado(x, f):
        n = len(ar) // 2 + 1
        return np.array([[(x, hp + ar[k][1], cz - ar[k][0] * f), (x, hp + ar[k][1], cz + ar[k][0] * f)] for k in range(n)])
    l = .05
    sups = casca + [lado(x1, 1), lado(x0, -1), quad((x0, hp, z0), (x1, hp, z0), (x1, hp, z1), (x0, hp, z1))]
    for x in (x0, x1 - l):
        for z in (z0, z1 - l):
            sups += caixa(x, x + l, 0, hp, z, z + l)[:4]
    return pacote(sups, pintar(sups, {0: D(8), 1: D(9), 2: D(10), 3: D(11)}))


def piquenique():
    """Mesa de piquenique (2 x 2): tampo, dois bancos, cavaletes de pé inclinado e travessas; o desenho vem dos 4 ladrilhos já juntos (sem emenda)."""
    global OX, OY
    A = M.vistas_de(['camping_01_8@0@1+camping_01_9@0@0+camping_01_10@1@1+camping_01_11@1@0'] * 4)[0]
    B = M.vistas_de(['camping_01_15@0@0+camping_01_14@1@0+camping_01_12@0@1+camping_01_13@1@1'] * 4)[0]
    OX, OY = M.OX, M.OY
    sups = caixa(-.99, .91, .815, .892, -.334, .554) + caixa(-1, .96, .47, .54, .545, .92) + caixa(-1, .96, .47, .54, -.83, -.5)
    for x in (.885, -.885):
        for f, zp, zt in ((1, .685, .34), (-1, -.61, -.12)):   # pé: de fora, no chão, para dentro, embaixo do tampo
            b, l = .035, .05
            Q = lambda z, y: [(x - b, y, z + l), (x + b, y, z + l), (x + b, y, z - l), (x - b, y, z - l)]
            q, r = Q(zp, 0), Q(zt, .815)
            sups += [quad(q[k], q[(k + 1) % 4], r[(k + 1) % 4], r[k]) for k in range(4)]
        sups += caixa(x - .025, x + .025, .375, .47, -.78, .88) + caixa(x - .025, x + .025, .73, .815, -.3, .52)
    cx = lambda b: [b + 2, b + 3, b, b + 1, b + 4, b + 5]   # meia-volta: +z vira −z, +x vira −x; banco da frente vira o de trás, um cavalete vira o outro
    pe = lambda b: [b + 2, b + 3, b, b + 1]
    par = cx(0) + cx(12) + cx(6)
    for b in (38, 18):
        par += pe(b + 4) + pe(b) + cx(b + 8) + cx(b + 14)
    cores = pintar(sups, {0: A, 1: B}, par)
    limpa = cores[26 + 1]   # travessa de fora: metal verde bem visível nos dois desenhos
    for k in range(18, len(cores)):   # madeira do banco e do tampo que caiu no cavalete sai
        v = cores[k]; ruim = ndimage.binary_dilation(v[..., 0] > v[..., 1] + 6, iterations=3)
        if ruim.mean() > .5:
            n, m = v.shape[:2]; cores[k] = limpa[(np.arange(n) * limpa.shape[0] // n)][:, (np.arange(m) * limpa.shape[1] // m)]
        elif ruim.any():
            i = ndimage.distance_transform_edt(ruim, return_distances=False, return_indices=True); cores[k] = v[i[0], i[1]]
    r = pacote(sups, cores); OX, OY = 64, 224; return r


# ---------- arbustos ----------
def ruido(p, f, s=0):
    """Ruído suave e fixo no espaço: o mesmo ponto recebe sempre o mesmo valor (não abre fresta entre faces)."""
    x, y, z = (p[..., k] * f + s * 1.7 + k * 5.3 for k in range(3))
    return (np.sin(x * 2.1 + np.sin(z * 1.7) * 1.3) + np.sin(y * 2.7 + np.sin(x * 1.9) * 1.1) + np.sin(z * 2.3 + np.sin(y * 2.2) * 1.2)) / 3

def espelho(t, n):
    """Índice que vai e volta: repete a folhagem sem emenda."""
    t = np.mod(t, 2 * n); return np.where(t < n, t, 2 * n - t)

def sebe(n):
    """Cerca viva: faces do desenho, quina arredondada, relevo de folha e o topo na escala certa (o do desenho está achatado pela câmera)."""
    rgb, ok = desenho(n); R, G = .07, .09
    # medidas direto do contorno: ponta esquerda, ponta direita e o canto da frente no chão dizem os 4 lados; o topo diz a altura
    ys_, xs_ = np.nonzero(ok); e, f, b = (xs_.min() + 1 - 64) / 64, (xs_.max() - 64) / 64, (ys_.max() - 224) / 32
    q = (np.median(xs_[ys_ >= ys_.max() - 2]) + .5 - 64) / 64; x1, z1 = (b + q) / 2, (b - q) / 2; x0, z0 = z1 + e, x1 - f
    w, d, cx, cz = x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2; h = (224 + (x0 + z0) * 32 - ys_.min() - 2) / PY
    print(f'{n}: {w:.2f} x {d:.2f} x {h:.2f}')
    col = lambda a, b: np.linspace(a, b, max(3, round(abs(b - a) / G)) + 1)
    ys = np.concatenate([col(0, h - R), [h - R * .55, h - R * .15]])
    recuo = lambda y: 0 if y <= h - R else R * (1 - math.sqrt(max(0, 1 - ((y - h + R) / R) ** 2)))
    def infla(P):
        c = np.array([cx, 0, cz]); v = P - c; v[..., 1] = 0; v /= np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-6)
        a = ruido(P, 9)[..., None] * .022 * np.clip(P[..., 1:2] / .12, 0, 1)
        Q = P + v * a; Q[..., 1] += (ruido(P, 11, 3) * .02) * np.clip((P[..., 1] - h + R * 2) / R, 0, 1); return Q
    # quina: cada face vai até a diagonal da quina e as duas dividem os mesmos pontos
    def face(eixo, f):
        a0, a1 = (x0, x1) if eixo == 'z' else (z0, z1); us = col(a0, a1); P = np.zeros((len(ys), len(us), 3))
        for i, y in enumerate(ys):
            e = recuo(y); q = np.clip(us, a0 + e + R * .3, a1 - e - R * .3)
            for j, t in enumerate(q):
                o = R * .3 if j in (0, len(q) - 1) else 0
                P[i, j] = (t, y, (z1 - e - o if f > 0 else z0 + e + o)) if eixo == 'z' else ((x1 - e - o if f > 0 else x0 + e + o), y, t)
        return P if (eixo == 'z') == (f > 0) else P[:, ::-1]
    faces = [face('z', 1), face('x', 1), face('z', -1), face('x', -1)]
    sups, cores = [], []
    for k, P in enumerate(faces):
        a, b = tamanho(P); L = (w, d)[k % 2]
        u, v = (np.arange(b) + .5) / b, (np.arange(a) + .5) / a * h
        vv, uu = np.meshgrid(v, u, indexing='ij')
        if k % 2 == 0: X, Z = x0 + uu * w, np.full_like(uu, z1)
        else: X, Z = np.full_like(uu, x1), z1 - uu * d
        x, y = tela(np.stack([X, np.minimum(vv, h - .05), Z], -1)); sups.append(infla(P)); cores.append(pega(rgb, x, y))
    # topo: miolo do losango do desenho, na escala das faces, indo e voltando
    e = recuo(ys[-1]) + 0; us, vs = col(x0, x1), col(z1, z0); T = np.zeros((len(vs), len(us), 3))
    for i, z in enumerate(vs):
        for j, x in enumerate(us):
            T[i, j] = (np.clip(x, x0 + e + R * .3, x1 - e - R * .3), ys[-1], np.clip(z, z0 + e + R * .3, z1 - e - R * .3))
    T[0], T[-1, ::-1], T[:, -1], T[::-1, 0] = faces[0][-1], faces[2][-1], faces[1][-1], faces[3][-1]   # a borda do topo são os mesmos pontos das faces
    borda = np.zeros(T.shape[:2], bool); borda[[0, -1]] = borda[:, [0, -1]] = True
    Q = infla(T); Q[~borda, 1] += .03 + ruido(T, 7, 5)[~borda] * .02
    a, b = tamanho(T); X0, Y0 = tela(np.array([cx, h, cz])); lw, lh = w * 64 * .5, w * 32 * .5
    yy, xx = np.meshgrid(np.arange(a) * 64 / DENS, np.arange(b) * 64 / DENS, indexing='ij')
    sups.append(Q); cores.append(pega(rgb, X0 - lw / 2 + espelho(xx, lw), Y0 - lh / 2 + espelho(yy, lh)))
    return pacote(sups, cores)

def copa(n):
    """Arbusto podado redondo ou em cone: o raio de cada altura sai do contorno do próprio desenho."""
    rgb, ok = desenho(n); ys, xs = np.nonzero(ok); eixo = (xs.min() + xs.max() + 1) / 2
    larg = ok.sum(1) / 2 / (64 * math.sqrt(2)); y0, y1 = ys.min(), ys.max() + 1
    rb = larg[max(0, y1 - 12):y1].max(); cx = (eixo - 64) / 128; cz = -cx
    s = (y1 - 224) / 64 - rb / math.sqrt(2); cx += s; cz += s        # o pé do desenho é a borda da frente
    base = 224 + (cx + cz) * 32; H = (base - y0) / PY; k = 18; perfil = []; larg = ndimage.gaussian_filter1d(larg, 3)
    for i in range(k + 1):
        y = H * i / k; py = int(np.clip(base - y * PY, y0, y1 - 1)); perfil.append((max(.004, float(larg[py]) if i else rb * .8), y))
    P = torno(perfil, cx, cz, 36); cor = pintar_torno(P, n, cx, cz, 3)
    v = P - np.array([cx, 0, cz]); v[..., 1] = 0; v /= np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-6)
    a = ruido(P, 26)[..., None] * .011 * np.clip(P[..., 1:2] / .08, 0, 1); a[-1] = 0; P = P + v * a; P[:, -1] = P[:, 0]
    return pacote([P], [cor])


# ---------- porteira de ferro ----------
def tubo(pontos, r, lados=10):
    """Tubo redondo por uma linha de pontos (plano z = 0). Coluna 0 = topo; de fora."""
    p = np.array(pontos, float); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True)
    n = np.stack([-t[:, 1], t[:, 0], 0 * t[:, 0]], 1); b = np.array([0, 0, 1.])
    a = np.linspace(0, 2 * math.pi, lados + 1)
    return np.array([[q + r * (math.cos(v) * m + math.sin(v) * b) for v in a] for q, m in zip(p, n)])

def porteira(inteira=True):
    """Porteira de ferro do jogo (fixtures_doors_fences_01_114, _115, _122, _123): duas folhas de 2 ladrilhos, cada uma com 4 tubos, coluna com rodinha,
    e o mourão com as dobradiças. Origem = canto do 1º ladrilho; corre em +x, em cima da linha da cerca. Medidas tiradas do desenho."""
    F = lambda n: f'fixtures_doors_fences_01_{n}'; sups, cores = [], []
    rail, _ = desenho(F(115)); mour, okm = desenho(F(114)); r = .025; S = .08   # S: o desenho fica .1 para dentro do ladrilho
    alt = [.802, .597, .393, .189]; CIMA = np.array([0, 1, 0]) - VER[1] * VER; CIMA /= np.linalg.norm(CIMA)   # 'para cima' na tela: beirada de cima do tubo = clara, de baixo = escura
    def pinta(P, claro=1):   # cor real do tubo do desenho: a fatia do trilho de cima, do topo (clara) à barriga (escura)
        n, m = tamanho(P); m = max(m, 24); n = max(n, 4); G = grade(P, n, m); C = grade(P.mean(1, keepdims=True).repeat(2, 1), n, m); d = G - C; d /= np.maximum(np.linalg.norm(d, axis=-1, keepdims=True), 1e-6)
        lado = np.clip(d @ CIMA, -1, 1); sx = 72 + (np.abs((G[..., 0] * 64) % 96 - 48)); y = 192 + (sx - 64) / 2 - (alt[0] - S) * PY
        cores.append(np.clip(pega(rail, sx, y - lado * 2.1), 0, 255) * claro); sups.append(P)
    def folha(a, b, roda, giro):
        R = .06; topo, pe = alt[0], alt[-1]
        q = lambda cx, cy, de: [(cx + R * math.cos(math.radians(de + 15 * k)), cy + R * math.sin(math.radians(de + 15 * k)), 0) for k in range(7)]
        v = q(b - R, pe + R, -90) + q(b - R, topo - R, 0) + q(a + R, topo - R, 90) + q(a + R, pe + R, 180)
        v.append(v[0]); P = tubo(v, r); P[-1] = P[0] = (P[0] + P[-1]) / 2; pinta(P)
        for h in alt[1:3]: pinta(tubo([(a, h, 0), ((a + b) / 2, h, 0), (b, h, 0)], r))
        pinta(tubo([(roda, .05, 0), (roda, .3, 0), (roda, alt[1], 0)], .021))
        W = np.array([[(roda + .036 * math.sin(math.pi * i / 8) * math.sin(t), .037 - .036 * math.cos(math.pi * i / 8), .036 * math.sin(math.pi * i / 8) * math.cos(t)) for t in np.linspace(0, 2 * math.pi, 13)] for i in range(9)])
        sups.append(W); n, m = tamanho(W); cores.append(np.linspace(14, 52, n)[:, None, None] * np.ones((n, m, 1)) * (1, 1.08, .96))
    folha(.21, 1.96, 1.72, 0)
    if inteira: folha(2.115, 3.87, 2.36, 1)   # sem ela = a folha de 2 ladrilhos que a Sandbox coloca
    # mourão: cada face recebe a face do desenho, coluna por coluna
    m, h = .05, .985; cx = .02
    fx = caixa(cx - m, cx + m, 0, h, -m, m)
    def face(P, x0, x1):
        n, k = tamanho(P); sx = x0 + (np.arange(k) + .5) / k * (x1 - x0); v = 1 - (np.arange(n) + .5) / n
        c = np.zeros((n, k, 3))
        for j, x in enumerate(sx):
            ys = np.nonzero(okm[:, int(x)])[0]; ys = ys[ys < 206]; tampa = 6.5 * (1 - abs(x - 66) / 7.5); c[:, j] = pega(mour, np.full(n, x), ys[0] + tampa + .5 + v * (ys[-1] - ys[0] - tampa - .5))
        return c
    A, B = face(fx[0], 59.5, 65.8), face(fx[1], 66.3, 69.6)
    B = B[:, :max(2, B.shape[1])]
    for P, c in zip(fx, (A, B, A * .92, A, None, None)):
        if c is None: n, k = tamanho(P); c = pega(mour, *np.meshgrid(np.linspace(63, 69, k), np.linspace(120, 124, n)))
        sups.append(P); cores.append(c)
    for y in (.66, .303):   # dobradiça: chapa clara no mourão e o pino escuro até o tubo
        for x0, x1, a, z, c in ((cx + m - .004, cx + m + .01, .062, .034, (150, 138, 132)), (cx + m + .008, .2, .036, .02, (32, 37, 31))):
            for j, P in enumerate(caixa(x0, x1, y - a, y + a, -z, z)): sups.append(P); cores.append(np.tile(np.array(c, float) * (1, .85, .8, .9, 1.15, .7)[j], (*tamanho(P), 1)))
    return pacote(sups, cores)


PECAS = {'porteira_ferro': porteira, 'porteira_folha': lambda: porteira(False), 'rua_cone': cone, 'rua_barril': barril, 'rua_hidrante': hidrante, 'rua_poste': poste, 'rua_bueiro': bueiro, 'rua_correio': correio, 'rua_correio_azul': correio_azul,
         'camping_01_8@0@1+camping_01_9@0@0+camping_01_10@1@1+camping_01_11@1@0': piquenique}

def main():
    f = os.path.join(TILES, 'malhas3d.json'); so = sys.argv[sys.argv.index('--so') + 1].split(',') if '--so' in sys.argv else None
    d = json.load(open(f, encoding='utf-8')) if so and os.path.exists(f) else {'modelos': {}}
    tudo = dict(PECAS)
    for n, t in M.pecas_veg().items():
        if t == 'veg_sebe': tudo['veg_' + n] = lambda n=n: sebe(n)
        if t == 'veg_copa': tudo['veg_' + n] = lambda n=n: copa(n)
    for nome, fn in tudo.items():
        if so and nome not in so: continue
        d['modelos'][nome] = fn(); print(nome, len(d['modelos'][nome]['i']) // 3, 'triângulos')
    with open(f, 'w', encoding='utf-8', newline='\n') as fh: json.dump(d, fh, separators=(',', ':'))
    print(len(d['modelos']), 'malhas,', os.path.getsize(f) // 1024, 'KB')

if __name__ == '__main__':
    main()
