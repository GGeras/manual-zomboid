"""moveis3d.py — móveis em 3D de verdade para a Sandbox: caixas no formato da peça, com a textura de cada face tirada do desenho
do jogo que a enxerga de frente (sem esticar). O que nenhum desenho mostra fica em preto e branco, não inventado.

O formato de cada tipo está em TIPOS; as medidas são ajustadas sozinhas até o contorno bater com os desenhos (os lados vêm de
assets/tiles/giros.js). Saída: assets/tiles/moveis3d.json = { itens: {sprite: {m, base, c?}}, modelos: {m: {caixas, tex, f, n, pe?}} }.
Anotações do Catálogo mudam a peça na próxima geração: catalogo/ajustes3d.json (python plataforma/scripts/catalogo_central.py --ajustes3d).
Uso (pasta projeto): python pipeline/pz/moveis3d.py [--folha out/moveis3d.png]
"""
import base64, io, json, math, os, re, sys

import numpy as np
from PIL import Image, ImageDraw

AQUI = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(os.path.dirname(AQUI))
TILES = os.path.join(PROJ, 'assets', 'tiles')

PY = 64 * math.sqrt(2) * math.sqrt(1 - (0.82 ** 2) / (2 + 0.82 ** 2))   # px por unidade de altura (mesma câmera do tiles.js)
DIR = np.array([1.0, 64 / PY, 1.0])                                        # para a câmera: não muda a posição na tela
DENS = 96                                                                  # texels por unidade
CINZA, TRACO = (205, 205, 205), (45, 45, 45)

# ---------- formatos (frente = +z; caixa = [x0, x1, y0, y1, z0, z1] em tiles, chão em y = 0) ----------
def _base(p):
    return p['cx'] - p['w'] / 2, p['cx'] + p['w'] / 2, p['cz'] - p['d'] / 2, p['cz'] + p['d'] / 2

def caixa(p):
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, p['h'], z0, z1]]

def suspensa(p):
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, p['yb'], p['yb'] + p['h'], z0, z1]]

def aereo(p):
    """Armário de parede: encostado no fundo."""
    return suspensa({**p, 'cz': -.5 + p['d'] / 2})

def fogao(p):
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, p['h'], z0, z1], [x0, x1, p['h'], p['h'] + p['hf'], z0, z0 + p['tf']]]

def poltrona(p):
    x0, x1, z0, z1 = _base(p)
    zc, a = z0 + p['te'], p['lb']
    return [[x0 + a, x1 - a, 0, p['hs'], zc, z1], [x0, x1, 0, p['he'], z0, zc],
            [x0, x0 + a, 0, p['hb'], zc, z1], [x1 - a, x1, 0, p['hb'], zc, z1]]

def cadeira(p):
    x0, x1, z0, z1 = _base(p)
    l, y = p['l'], p['hs'] - p['ta']
    pes = [[a, a + l, 0, y, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)]
    return pes + [[x0, x1, y, p['hs'], z0, z1], [x0, x1, p['hs'], p['he'], z0, z0 + p['te']]]

def mesa(p):
    """Metade de mesa de 2 ladrilhos: tampo e os 2 pés da ponta."""
    x0, x1, z0, z1 = _base(p)
    l, y = p['l'], p['h'] - p['t']
    return [[x0, x1, y, p['h'], z0, z1], [x0, x0 + l, 0, y, z0, z0 + l], [x0, x0 + l, 0, y, z1 - l, z1]]

def balcao(p):
    """Balcão de cozinha: corpo, rodapé recuado e tampo que passa um pouco da frente."""
    x0, x1, z0, z1 = _base(p)
    y, r = p['h'] - p['t'], p['r']
    return [[x0, x1, p['hr'], y, z0, z1 - p['b']], [x0 + .02, x1 - .02, 0, p['hr'], z0, z1 - p['b'] - r],
            [x0, x1, y, p['h'], z0, z1]]

def pia(p):
    x0, x1, z0, z1 = _base(p)
    y1 = p['yb'] + p['h']
    return [[x0, x1, p['yb'], y1, z0, z1], [p['cx'] - .06, p['cx'] + .06, y1, y1 + p['hf'], z0, z0 + .12]]

def mesa_inteira(p):
    """Mesa de 2+ ladrilhos: tampo e 4 pés."""
    x0, x1, z0, z1 = _base(p)
    l, y = p['l'], p['h'] - p['t']
    pes = [[a, a + l, 0, y, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)]
    return pes + [[x0, x1, y, p['h'], z0, z1]]

def micro(p):
    """Aparelho de bancada (micro-ondas): caixa apoiada na altura do balcão."""
    return suspensa(p)

def vaso(p):
    """Vaso sanitário: bacia na frente, caixa d'água atrás e mais alta."""
    x0, x1, z0, z1 = _base(p)
    zc = z0 + p['tc']
    return [[x0 + p['lb'], x1 - p['lb'], 0, p['hb'], zc, z1], [x0, x1, 0, p['hc'], z0, zc]]

def _canto(p, sinal):
    """Balcão de canto em L: faixa do fundo inteira + faixa de um lado até a frente."""
    x0, x1, z0, z1 = _base(p)
    y = p['h'] - p['t']
    fundo = [[x0, x1, 0, y, z0, z0 + p['f']], [x0, x1, y, p['h'], z0, z0 + p['f']]]
    a, b = (x0, x0 + p['l']) if sinal < 0 else (x1 - p['l'], x1)
    return fundo + [[a, b, 0, y, z0 + p['f'], z1], [a, b, y, p['h'], z0 + p['f'], z1]]

def canto_e(p): return _canto(p, -1)
def canto_d(p): return _canto(p, 1)

def cama(p):
    """Cama: estrado/colchão baixo e cabeceira no fundo."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, p['h'], z0 + p['tc'], z1], [x0, x1, 0, p['hc'], z0, z0 + p['tc']]]

def parede_o(p):
    """Placa ou armário na parede do lado esquerdo (oeste, -x): o jogo pendura nas duas paredes do fundo."""
    return [[-.5, -.5 + p['d'], p['yb'], p['yb'] + p['h'], p['cz'] - p['w'] / 2, p['cz'] + p['w'] / 2]]

def mesa_redonda(p):
    """Mesa de pé central: tampo, coluna e pé largo no chão."""
    x0, x1, z0, z1 = _base(p)
    y, l, b, cx, cz = p['h'] - p['t'], p['l'] / 2, p['b'] / 2, p['cx'], p['cz']
    return [[x0, x1, y, p['h'], z0, z1], [cx - l, cx + l, .04, y, cz - l, cz + l], [cx - b, cx + b, 0, .04, cz - b, cz + b]]

def banqueta(p):
    """Banqueta, banco: assento em 4 pés, sem encosto."""
    x0, x1, z0, z1 = _base(p)
    l, y = p['l'], p['hs'] - p['ta']
    return [[a, a + l, 0, y, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)] + [[x0, x1, y, p['hs'], z0, z1]]

def banqueta_c(p):
    """Banqueta de bar: assento numa coluna central."""
    x0, x1, z0, z1 = _base(p)
    l, y, cx, cz = p['l'] / 2, p['hs'] - p['ta'], p['cx'], p['cz']
    return [[cx - l, cx + l, 0, y, cz - l, cz + l], [x0, x1, y, p['hs'], z0, z1]]

def prateleira(p):
    """Estante aberta: 2 laterais e tábuas (o vão entre elas é vazio de verdade)."""
    x0, x1, z0, z1 = _base(p)
    l, t, n = p['l'], p['t'], 4
    tabuas = [[x0 + l, x1 - l, y, y + t, z0, z1] for y in (p['h'] * k / (n - 1) - (t if k == n - 1 else 0) for k in range(n))]
    return [[x0, x0 + l, 0, p['h'], z0, z1], [x1 - l, x1, 0, p['h'], z0, z1]] + tabuas

def cama2(p):
    """Cama com cabeceira e peseira."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, p['h'], z0 + p['tc'], z1 - p['tc']], [x0, x1, 0, p['hc'], z0, z0 + p['tc']], [x0, x1, 0, p['hp'], z1 - p['tc'], z1]]

# medida: (inicial, mínimo, máximo)
PLANTA = {'w': (.8, .3, 1.1), 'd': (.8, .2, 1.1), 'cx': (0, -.35, .35), 'cz': (0, -.35, .35)}
# ---------- moldes: forma fixa por tipo de móvel (Bruno, 14/12) ----------
# Poucas caixas retas com proporções fixas, medidas num desenho do jogo; o ajuste só mexe em largura, fundo, posição e k
# (escala todas as alturas juntas). A textura casa com as partes porque a forma não se deforma para seguir o contorno.
def molde_poltrona(p):
    """Poltrona e sofá estofados (medidas da Red Comfy Chair): 2 braços, assento e encosto entre os braços."""
    x0, x1, z0, z1 = _base(p)
    k, a, tb = p['k'], .2 * p['d'], .28 * p['d']
    return [[x0, x0 + a, 0, .55 * k, z0, z1], [x1 - a, x1, 0, .55 * k, z0, z1],
            [x0 + a, x1 - a, 0, .40 * k, z0 + tb, z1], [x0 + a, x1 - a, 0, .82 * k, z0, z0 + tb]]

def molde_cadeira(p):
    """Cadeira de jantar: 4 pés, assento fino e encosto inteiro atrás."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .07
    ys, yt = .42 * k, .48 * k
    pes = [[a, a + l, 0, ys, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)]
    return pes + [[x0, x1, ys, yt, z0, z1], [x0, x1, yt, 1.05 * k, z0, z0 + .08]]

def molde_mesa(p):
    """Mesa: tampo e 4 pés nos cantos."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .08
    y = .72 * k
    pes = [[a, a + l, 0, y, b, b + l] for a in (x0 + .04, x1 - l - .04) for b in (z0 + .04, z1 - l - .04)]
    return [[x0, x1, y, .8 * k, z0, z1]] + pes

def molde_cama(p):
    """Cama com cabeceira no fundo."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, .45 * p['k'], z0 + .1, z1], [x0, x1, 0, .85 * p['k'], z0, z0 + .1]]

def molde_cama_s(p):
    """Cama sem cabeceira: só estrado e colchão."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, .45 * p['k'], z0, z1]]

def molde_balcao(p):
    """Balcão: corpo, rodapé recuado e tampo que passa da frente."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; h, t, hr = .9 * k, .06 * k, .08 * k
    return [[x0, x1, hr, h - t, z0, z1 - .04], [x0 + .02, x1 - .02, 0, hr, z0, z1 - .08], [x0, x1, h - t, h, z0, z1]]

def molde_armario(p):
    """Armário e geladeira: corpo alto e rodapé recuado."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, .06, 1.9 * p['k'], z0, z1], [x0 + .03, x1 - .03, 0, .06, z0, z1 - .04]]

def molde_espaldar(p):
    """Poltrona de espaldar alto (Fancy): braços finos, assento e encosto alto inteiro."""
    x0, x1, z0, z1 = _base(p)
    k, a, tb = p['k'], .15 * p['d'], .2 * p['d']
    return [[x0, x0 + a, 0, .62 * k, z0 + tb, z1], [x1 - a, x1, 0, .62 * k, z0 + tb, z1],
            [x0 + a, x1 - a, 0, .45 * k, z0 + tb, z1], [x0, x1, 0, 1.12 * k, z0, z0 + tb]]

def molde_victoriana(p):
    """Poltrona vitoriana: pés à mostra, assento estofado, braços sobre o assento e encosto alto."""
    x0, x1, z0, z1 = _base(p)
    k, l, tb, a = p['k'], .08, .2 * p['d'], .14 * p['d']
    hp, hs = .16 * k, .45 * k
    pes = [[x, x + l, 0, hp, z, z + l] for x in (x0 + .03, x1 - l - .03) for z in (z0 + .03, z1 - l - .03)]
    return pes + [[x0, x1, hp, hs, z0, z1], [x0, x0 + a, hs, .66 * k, z0 + tb, z1], [x1 - a, x1, hs, .66 * k, z0 + tb, z1],
                  [x0, x1, hs, 1.05 * k, z0, z0 + tb]]

# estantes
def molde_estante(p):
    """Estante aberta alta (loja, madeira, metal): 2 laterais, fundo, rodapé, tampo e 3 tábuas (vãos vazios de verdade)."""
    x0, x1, z0, z1 = _base(p)
    k, l, f, t = p['k'], .05, .04, .04
    h = 1.8 * k
    tab = [[x0 + l, x1 - l, y * k, y * k + t, z0 + f, z1] for y in (.5, .95, 1.4)]
    return [[x0, x0 + l, 0, h, z0, z1], [x1 - l, x1, 0, h, z0, z1], [x0 + l, x1 - l, 0, h, z0, z0 + f],
            [x0 + l, x1 - l, 0, .12 * k, z0 + f, z1], [x0 + l, x1 - l, h - t, h, z0 + f, z1]] + tab

def molde_gondola(p):
    """Gôndola baixa de loja: laterais, painel de fundo, base e 2 tábuas."""
    x0, x1, z0, z1 = _base(p)
    k, l, f, t = p['k'], .04, .05, .04
    h = 1.0 * k
    tab = [[x0 + l, x1 - l, y * k, y * k + t, z0 + f, z1] for y in (.45, .8)]
    return [[x0, x0 + l, 0, h, z0, z1], [x1 - l, x1, 0, h, z0, z1], [x0 + l, x1 - l, 0, h, z0, z0 + f],
            [x0 + l, x1 - l, 0, .12 * k, z0 + f, z1]] + tab

def molde_revisteiro(p):
    """Revisteiro: 3 degraus subindo para o fundo, laterais e fundo alto."""
    x0, x1, z0, z1 = _base(p)
    k, l, d = p['k'], .04, z1 - z0
    h = 1.3 * k
    degraus = [[x0 + l, x1 - l, 0, (.35 + .3 * i) * k, z0 + d * (.75 - .25 * i), z0 + d * (1 - .25 * i)] for i in range(3)]
    return [[x0, x0 + l, 0, h, z0, z1], [x1 - l, x1, 0, h, z0, z1], [x0 + l, x1 - l, 0, h, z0, z0 + .25 * d]] + degraus

def molde_estante_caseira(p):
    """Estante de madeira caseira: laterais grossas, tampo e 3 tábuas, sem fundo."""
    x0, x1, z0, z1 = _base(p)
    k, l, t = p['k'], .07, .05
    h = 1.2 * k
    tab = [[x0 + l, x1 - l, y * k, y * k + t, z0, z1] for y in (.05, .45, .85)]
    return [[x0, x0 + l, 0, h, z0, z1], [x1 - l, x1, 0, h, z0, z1], [x0, x1, h - t, h, z0, z1]] + tab

def molde_rack(p):
    """Rack de metal: 4 colunas nos cantos e 3 tábuas, sem fundo nem laterais."""
    x0, x1, z0, z1 = _base(p)
    k, l, t = p['k'], .07, .04
    h = 1.6 * k
    col = [[a, a + l, 0, h, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)]
    return col + [[x0, x1, y * k, y * k + t, z0, z1] for y in (.05, .7, 1.35)]

# bancos e banquetas
def molde_banco_ripa(p):
    """Banco comprido sem encosto (Long Wooden, Oakwood, Log): tampo fino e cavaletes finos nas pontas."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .07
    y = .36 * k
    return [[x0, x1, y, .42 * k, z0, z1], [x0 + .08, x0 + .08 + l, 0, y, z0 + .03, z1 - .03],
            [x1 - .08 - l, x1 - .08, 0, y, z0 + .03, z1 - .03]]

def molde_banco_3pes(p):
    """Banco comprido de 3 pés de metal (Birchwood, Sports): tampo fino e 3 pés no meio do fundo."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .06
    y, zc = .36 * k, (z0 + z1) / 2
    return [[x0, x1, y, .41 * k, z0, z1]] + [[x, x + l, 0, y, zc - .1, zc + .1]
                                             for x in (x0 + .1, (x0 + x1) / 2 - l / 2, x1 - .1 - l)]

def molde_banco_praca(p):
    """Banco de praça (Park, Fancy Outdoors): pés finos nas pontas, assento de ripas e encosto atrás com vão."""
    x0, x1, z0, z1 = _base(p)
    k, l, d = p['k'], .05, p['d']
    ys, te = .4 * k, .1 * d
    pes = [[x, x + l, 0, ys, z, z + l] for x in (x0 + .06, x1 - .06 - l) for z in (z0 + .05, z1 - l - .02)]
    return pes + [[x0, x1, ys, ys + .05 * k, z0 + .12 * d, z1], [x0, x1, ys + .12 * k, .9 * k, z0, z0 + te],
                  [x0 + .06, x0 + .06 + l, ys, .9 * k, z0, z0 + te], [x1 - .06 - l, x1 - .06, ys, .9 * k, z0, z0 + te]]

def molde_banco_macico(p):
    """Banco maciço (alvenaria do shopping, caixote de madeira): bloco único com assento."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, .45 * p['k'], z0, z1]]

def molde_banco_estofado(p):
    """Banco maciço com encosto baixo (Sturdy): bloco e encosto atrás."""
    x0, x1, z0, z1 = _base(p)
    k, d = p['k'], p['d']
    return [[x0, x1, 0, .42 * k, z0 + .15 * d, z1], [x0, x1, 0, .62 * k, z0, z0 + .15 * d]]

def molde_pufe(p):
    """Pufe: 4 pezinhos e bloco estofado."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .06
    hp = .08 * k
    return [[x, x + l, 0, hp, z, z + l] for x in (x0 + .03, x1 - l - .03) for z in (z0 + .03, z1 - l - .03)] + [[x0, x1, hp, .45 * k, z0, z1]]

def molde_banq_banco(p):
    """Banco de tábuas / galho (Wooden, Branch Stool): tampo grosso e 4 pés recuados."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .07
    hs, ta, r = .5 * k, .08 * k, .05
    pes = [[a, a + l, 0, hs - ta, b, b + l] for a in (x0 + r, x1 - l - r) for b in (z0 + r, z1 - l - r)]
    return pes + [[x0, x1, hs - ta, hs, z0, z1]]

# cadeiras
def molde_cadeira_m(p):
    """Cadeira moderna ou de plástico (medidas da Modern Red Chair): 4 pés finos nos cantos, assento grosso e encosto alto."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .04
    hs, ht = .33 * k, .52 * k
    pes = [[a, a + l, 0, hs, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)]
    return pes + [[x0, x1, hs, ht, z0, z1], [x0, x1, ht, 1.08 * k, z0, z0 + .05]]

def molde_cadeira_b(p):
    """Cadeira de bistrô/plástico baixa (medidas da Pile o' Crepe Chair): 4 pés finos, assento médio e encosto mais baixo."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .04
    hs, ht = .33 * k, .45 * k
    pes = [[a, a + l, 0, hs, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)]
    return pes + [[x0, x1, hs, ht, z0, z1], [x0, x1, ht, .8 * k, z0, z0 + .07]]

def molde_cadeira_f(p):
    """Cadeira de carpintaria (medidas da Poor quality Chair): 4 pés, assento fino e encosto alto de tábuas."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .04
    hs, ht = .31 * k, .36 * k
    pes = [[a, a + l, 0, hs, b, b + l] for a in (x0, x1 - l) for b in (z0, z1 - l)]
    return pes + [[x0, x1, hs, ht, z0, z1], [x0, x1, ht, .98 * k, z0, z0 + .1]]

def molde_plastico(p):
    """Cadeira de plástico com braços (monobloco): pés largos, assento, braços e encosto."""
    x0, x1, z0, z1 = _base(p)
    k, l, a, tb = p['k'], .06, .06, .06
    hs, ht = .33 * k, .4 * k
    pes = [[x, x + l, 0, hs, z, z + l] for x in (x0, x1 - l) for z in (z0, z1 - l)]
    return pes + [[x0, x1, hs, ht, z0, z1], [x0, x0 + a, ht, .6 * k, z0 + tb, z1], [x1 - a, x1, ht, .6 * k, z0 + tb, z1],
                  [x0, x1, ht, .93 * k, z0, z0 + tb]]

def molde_teatro(p):
    """Poltrona de teatro (2 lugares): pé em T nas pontas, assento, braços (pontas e meio) e encosto alto."""
    x0, x1, z0, z1 = _base(p)
    k, a, tb, m, cz = p['k'], .05, .1, (x0 + x1) / 2, (z0 + z1) / 2
    hs, ht, hb = .32 * k, .5 * k, .66 * k
    pe = [[x, x + a, 0, hs, cz - .03, cz + .03] for x in (x0, x1 - a)] + [[x, x + a, 0, .04, z0, z1] for x in (x0, x1 - a)]
    return pe + [[x0, x1, hs, ht, z0, z1], [x0, x0 + a, ht, hb, z0 + tb, z1], [x1 - a, x1, ht, hb, z0 + tb, z1],
                 [m - a / 2, m + a / 2, ht, hb, z0 + tb, z1], [x0, x1, ht, 1.06 * k, z0, z0 + tb]]

def molde_pedestal(p):
    """Cadeira de pé central (Mall Chair): base, coluna, assento grosso e encosto."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz = p['k'], (x0 + x1) / 2, (z0 + z1) / 2
    hs, ht = .34 * k, .54 * k
    return [[x0 + .06, x1 - .06, 0, .04, z0 + .06, z1 - .06], [cx - .05, cx + .05, .04, hs, cz - .05, cz + .05],
            [x0, x1, hs, ht, z0, z1], [x0, x1, ht, .95 * k, z0, z0 + .08]]

def molde_salao(p):
    """Cadeira de salão: base, coluna, assento, braços, encosto e apoio de pé na frente."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz, a, tb = p['k'], (x0 + x1) / 2, (z0 + z1) / 2, .06, .1
    hs, ht = .36 * k, .48 * k
    return [[x0 + .08, x1 - .08, 0, .04, z0 + .08, z1 - .15], [cx - .05, cx + .05, .04, hs, cz - .1, cz],
            [x0, x1, hs, ht, z0, z1 - .15], [x0, x0 + a, ht, .6 * k, z0 + tb, z1 - .15], [x1 - a, x1, ht, .6 * k, z0 + tb, z1 - .15],
            [x0, x1, ht, .98 * k, z0, z0 + tb], [x0 + .1, x1 - .1, .12 * k, .17 * k, z1 - .18, z1]]

def molde_improvisada(p):
    """Cadeira improvisada: pilha de tábuas baixa e encosto de tábuas atrás."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']
    return [[x0, x1, 0, .35 * k, z0 + .12, z1], [x0, x1, 0, .7 * k, z0, z0 + .12]]

def _sofa_vit(p, hb):
    x0, x1, z0, z1 = _base(p)
    k, l, tb, a = p['k'], .07, .16 * p['d'], .08
    hp, hs = .14 * k, .45 * k
    pes = [[x, x + l, 0, hp, z, z + l] for x in (x0 + .03, x1 - l - .03) for z in (z0 + .03, z1 - l - .03)]
    return pes + [[x0, x1, hp, hs, z0, z1], [x0, x0 + a, hs, hb * k, z0 + tb, z1], [x1 - a, x1, hs, hb * k, z0 + tb, z1],
                  [x0, x1, hs, 1 * k, z0, z0 + tb]]

def molde_sofa_vit(p):
    """Sofá vitoriano (2 ladrilhos), encosto acima dos braços: pés à mostra, assento, braços nas pontas e encosto."""
    return _sofa_vit(p, .8)

def molde_sofa_vit_b(p):
    """Sofá vitoriano (2 ladrilhos), braços na altura do encosto (C4, C5)."""
    return _sofa_vit(p, 1)

def molde_paciente(p):
    """Poltrona de paciente (2 ladrilhos): bloco estofado comprido e encosto um pouco mais alto atrás."""
    x0, x1, z0, z1 = _base(p)
    k, tb = p['k'], .1 * p['d']
    return [[x0, x1, 0, .72 * k, z0 + tb, z1], [x0, x1, 0, .8 * k, z0, z0 + tb]]

# mesas e escrivaninhas
def molde_mesa_baixa(p):
    """Mesa baixa de centro: tampo grosso e 4 pés curtos."""
    x0, x1, z0, z1 = _base(p); k, l = p['k'], .07
    y = .32 * k
    pes = [[a, a + l, 0, y, b, b + l] for a in (x0 + .03, x1 - l - .03) for b in (z0 + .03, z1 - l - .03)]
    return [[x0, x1, y, .42 * k, z0, z1]] + pes

def molde_mesa_redonda(p):
    """Mesa redonda de pé central: tampo, coluna fina e base."""
    x0, x1, z0, z1 = _base(p); k, cx, cz = p['k'], p['cx'], p['cz']
    y, l, b = .74 * k, .05, .15 * min(p['w'], p['d'])
    return [[x0, x1, y, .8 * k, z0, z1], [cx - l, cx + l, .05 * k, y, cz - l, cz + l], [cx - b, cx + b, 0, .05 * k, cz - b, cz + b]]

def molde_piquenique(p):
    """Mesa de piquenique: tampo no meio, banco na frente e no fundo, 2 cavaletes."""
    x0, x1, z0, z1 = _base(p); k, d = p['k'], p['d']
    tb, l, e = .25 * d, .06, .1 * (x1 - x0)
    out = [[x0, x1, .66 * k, .74 * k, z0 + tb, z1 - tb],
           [x0, x1, .38 * k, .44 * k, z0, z0 + tb], [x0, x1, .38 * k, .44 * k, z1 - tb, z1]]
    return out + [[a, a + l, 0, .66 * k, z0 + .05 * d, z1 - .05 * d] for a in (x0 + e, x1 - e - l)]

def molde_necroterio(p):
    """Mesa de necrotério / lanchonete: tampo e pedestal central largo."""
    x0, x1, z0, z1 = _base(p); k, w, d = p['k'], p['w'], p['d']
    y = .78 * k
    return [[x0, x1, y, .86 * k, z0, z1], [x0 + .3 * w, x1 - .3 * w, .06 * k, y, z0 + .3 * d, z1 - .3 * d],
            [x0 + .2 * w, x1 - .2 * w, 0, .06 * k, z0 + .2 * d, z1 - .2 * d]]

def molde_escrivaninha(p):
    """Escrivaninha: tampo, gaveteiro num lado, painel no outro e painel de fundo."""
    x0, x1, z0, z1 = _base(p); k, w = p['k'], p['w']
    y, g, l = .72 * k, .42 * w, .05
    return [[x0, x1, y, .78 * k, z0, z1], [x1 - g, x1, 0, y, z0 + .03, z1 - .03], [x0, x0 + l, 0, y, z0 + .03, z1 - .03],
            [x0 + l, x1 - g, .35 * k, y, z0 + .03, z0 + .06]]

# cozinha
def molde_fogao(p):
    """Fogão: corpo e painel de trás baixo acima da chapa."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']
    return [[x0, x1, 0, .9 * k, z0, z1], [x0, x1, .9 * k, 1.05 * k, z0, z0 + .08]]

def molde_fogao_ind(p):
    """Fogão industrial: corpo e chapa alta de inox atrás."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']
    return [[x0, x1, 0, .9 * k, z0, z1], [x0, x1, .9 * k, 1.5 * k, z0, z0 + .04]]

def molde_fogao_lenha(p):
    """Fogão a lenha: corpo sobre pés curtos e chaminé atrás."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .08; hp, h = .15 * k, .8 * k
    pes = [[x, x + l, 0, hp, z, z + l] for x in (x0 + .02, x1 - l - .02) for z in (z0 + .02, z1 - l - .02)]
    c = (x0 + x1) / 2
    return pes + [[x0, x1, hp, h, z0, z1], [c - .08, c + .08, h, 1.6 * k, z0 + .04, z0 + .2]]

def molde_micro(p):
    """Micro-ondas: caixa baixa apoiada na altura do balcão."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, p['yb'], p['yb'] + .32 * p['k'], z0, z1]]

def molde_freezer(p):
    """Freezer horizontal: corpo, rodapé recuado e tampa."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; hr, h = .05 * k, .85 * k
    return [[x0, x1, hr, h - .06 * k, z0, z1], [x0 + .03, x1 - .03, 0, hr, z0 + .03, z1 - .03],
            [x0 - .01, x1 + .01, h - .06 * k, h, z0 - .01, z1 + .01]]

def molde_pia(p):
    """Pia de bancada: cuba e torneira no fundo."""
    x0, x1, z0, z1 = _base(p)
    y1 = p['yb'] + .12 * p['k']; c = (x0 + x1) / 2
    return [[x0, x1, p['yb'], y1, z0, z1], [c - .05, c + .05, y1, y1 + .18 * p['k'], z0, z0 + .1]]

def molde_pia_pe(p):
    """Pia de coluna: coluna, cuba e torneira."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; c = (x0 + x1) / 2; zc = (z0 + z1) / 2
    return [[c - .1, c + .1, 0, .7 * k, zc - .14, zc + .02], [x0, x1, .7 * k, .85 * k, z0, z1],
            [c - .04, c + .04, .85 * k, .97 * k, z0, z0 + .08]]

def molde_tanque(p):
    """Tanque industrial: 4 pés, prateleira, cuba funda e torneira alta."""
    x0, x1, z0, z1 = _base(p)
    k, l = p['k'], .05; hc, h = .5 * k, .9 * k; c = (x0 + x1) / 2
    pes = [[x, x + l, 0, hc, z, z + l] for x in (x0 + .02, x1 - l - .02) for z in (z0 + .02, z1 - l - .02)]
    return pes + [[x0 + .02, x1 - .02, .12 * k, .15 * k, z0 + .02, z1 - .02], [x0, x1, hc, h, z0, z1],
                  [c - .04, c + .04, h, 1.45 * k, z0, z0 + .08]]

# lavanderia e banheiro
def molde_eletro(p):
    """Lava-louça e lava e seca de abrir na frente: corpo com rodapé recuado."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; hr = .05 * k
    return [[x0, x1, hr, .85 * k, z0, z1], [x0 + .02, x1 - .02, 0, hr, z0, z1 - .04]]

def molde_lavadora(p):
    """Lavadora e secadora de abrir em cima: corpo, pés baixos e painel de controle no fundo."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; hr, h, tp = .04 * k, .88 * k, .14 * p['d']
    return [[x0, x1, hr, h, z0, z1], [x0 + .03, x1 - .03, 0, hr, z0 + .03, z1 - .03], [x0, x1, h, 1.0 * k, z0, z0 + tp]]

def molde_vaso(p):
    """Vaso com caixa acoplada: pé estreito, bacia na frente e caixa d'água alta atrás."""
    x0, x1, z0, z1 = _base(p)
    k, w, d = p['k'], p['w'], p['d']
    tc = .3 * d
    return [[x0 + .25 * w, x1 - .25 * w, 0, .25 * k, z0 + tc, z1 - .15 * d],
            [x0 + .1 * w, x1 - .1 * w, .25 * k, .42 * k, z0 + tc, z1],
            [x0, x1, .42 * k, .85 * k, z0, z0 + tc], [x0 + .15 * w, x1 - .15 * w, .25 * k, .42 * k, z0, z0 + tc]]

def molde_vaso_pedestal(p):
    """Vaso de exposição (galeria): pedestal quadrado e o vaso com caixa em cima."""
    x0, x1, z0, z1 = _base(p)
    k, w, d = p['k'], p['w'], p['d']
    hp = .5 * k
    a0, a1, b0, b1 = x0 + .25 * w, x1 - .25 * w, z0 + .1 * d, z1 - .25 * d
    vw, vd = a1 - a0, b1 - b0
    return [[x0, x1, 0, hp, z0, z1],
            [a0 + .2 * vw, a1 - .2 * vw, hp, hp + .25 * k, b0 + .35 * vd, b1],
            [a0, a1, hp + .25 * k, hp + .5 * k, b0, b0 + .35 * vd]]

def molde_vaso_valvula(p):
    """Vaso sem caixa (válvula de descarga): pé, bacia e cano no fundo."""
    x0, x1, z0, z1 = _base(p)
    k, w, d = p['k'], p['w'], p['d']
    return [[x0 + .2 * w, x1 - .2 * w, 0, .25 * k, z0 + .2 * d, z1 - .15 * d],
            [x0, x1, .25 * k, .42 * k, z0 + .15 * d, z1],
            [x0 + .4 * w, x1 - .4 * w, 0, .85 * k, z0, z0 + .15 * d]]

def molde_vaso_metal(p):
    """Vaso de aço (presídio): bloco de fundo e bacia na frente."""
    x0, x1, z0, z1 = _base(p)
    k, w, d = p['k'], p['w'], p['d']
    tc = .45 * d
    return [[x0, x1, 0, .5 * k, z0, z0 + tc], [x0 + .2 * w, x1 - .2 * w, 0, .4 * k, z0 + tc, z1]]

def molde_latrina(p):
    """Latrina de madeira: caixote com o assento em cima."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, .5 * p['k'], z0, z1]]

# lixo e caixotes
def molde_lixo_caixotes_caixote(p):
    """Caixote/caixa: corpo cúbico e tampa que passa 2 cm dos lados."""
    x0, x1, z0, z1 = _base(p)
    k, b = p['k'], .02
    h, t = .62 * k, .05 * k
    return [[x0 + b, x1 - b, 0, h - t, z0 + b, z1 - b], [x0, x1, h - t, h, z0, z1]]

def molde_lixo_caixotes_lixeira(p):
    """Lixeira: base recuada, corpo e tampa que passa do corpo."""
    x0, x1, z0, z1 = _base(p)
    k, b = p['k'], .04
    h, t, hb = .95 * k, .08 * k, .06 * k
    return [[x0 + 2 * b, x1 - 2 * b, 0, hb, z0 + 2 * b, z1 - 2 * b], [x0 + b, x1 - b, hb, h - t, z0 + b, z1 - b], [x0, x1, h - t, h, z0, z1]]

def molde_lixo_caixotes_cacamba(p):
    """Caçamba (2 ladrilhos): base/rodas recuada, corpo e tampa."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']
    hb, h, t = .1 * k, 1.15 * k, .06 * k
    return [[x0 + .08, x1 - .08, 0, hb, z0 + .08, z1 - .08], [x0, x1, hb, h - t, z0 + .04, z1], [x0, x1, h - t, h, z0, z1]]

# tambores
def molde_tambores_barril(p):
    """Barril/tambor: corpo redondo feito de 2 caixas em cruz (octógono)."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz = p['k'], .15 * (x1 - x0), .15 * (z1 - z0)
    h = .9 * k
    return [[x0 + cx, x1 - cx, 0, h, z0, z1], [x0, x1, 0, h, z0 + cz, z1 - cz]]

def molde_tambores_caixote(p):
    """Coletor de chuva em caixote: corpo e borda de cima um pouco mais larga."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']
    return [[x0 + .03, x1 - .03, 0, .55 * k, z0 + .03, z1 - .03], [x0, x1, .55 * k, .65 * k, z0, z1]]

def molde_tambores_botijao(p):
    """Botijão de gás: corpo em cruz e pescoço/aro em cima."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz = p['k'], .15 * (x1 - x0), .15 * (z1 - z0)
    mx, mz, a = (x0 + x1) / 2, (z0 + z1) / 2, .25 * (x1 - x0)
    return [[x0 + cx, x1 - cx, 0, .6 * k, z0, z1], [x0, x1, 0, .6 * k, z0 + cz, z1 - cz],
            [mx - a, mx + a, .6 * k, .78 * k, mz - a, mz + a]]

# luzes e plantas
MESA = .78   # altura do tampo onde o jogo pousa abajur e vaso pequeno (medida nos desenhos: base em 0,8-0,93)

def molde_luzes_plantas_abajur(p):
    """Abajur de mesa: pé, haste e cúpula, pousado no tampo (altura fixa)."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz, w, d = p['k'], p['cx'], p['cz'], p['w'], p['d']
    y = MESA
    return [[cx - .27 * w, cx + .27 * w, y, y + .05 * k, cz - .27 * d, cz + .27 * d],
            [cx - .07 * w, cx + .07 * w, y + .05 * k, y + .38 * k, cz - .07 * d, cz + .07 * d],
            [x0, x1, y + .38 * k, y + .72 * k, z0, z1]]

def molde_luzes_plantas_luminaria(p):
    """Luminária articulada de mesa: base, braço e cabeça no alto, inclinada para a frente."""
    x0, x1, z0, z1 = _base(p)
    k, w, d = p['k'], p['w'], p['d']
    y = MESA
    return [[x0, x0 + .55 * w, y, y + .06 * k, z0, z0 + .55 * d],
            [x0 + .2 * w, x0 + .32 * w, y + .06 * k, y + .62 * k, z0 + .2 * d, z0 + .32 * d],
            [x0 + .15 * w, x1, y + .45 * k, y + .72 * k, z0 + .3 * d, z1]]

def molde_luzes_plantas_coluna(p):
    """Poste/coluna de chão (luminária de pé, refletor, crânio no poste): base, haste fina e cabeça no alto."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz, w, d = p['k'], p['cx'], p['cz'], p['w'], p['d']
    return [[cx - .4 * w, cx + .4 * w, 0, .05 * k, cz - .4 * d, cz + .4 * d],
            [cx - .04, cx + .04, .05 * k, 1.7 * k, cz - .04, cz + .04],
            [x0, x1, 1.7 * k, 2.0 * k, z0, z1]]

def _arandela(p, parede):
    """Arandela: espelho na parede e corpo (cúpula, globo) saindo dela um pouco acima. parede: 0 fundo (-z), 1 oeste (-x), 2 leste (+x)."""
    k, w, d = p['k'], p['w'], p['d']
    y0 = 1.55 * k
    esp = (y0, y0 + .3 * k, 0, .04)            # espelho: altura, recuo
    cor = (y0 + .1 * k, y0 + .45 * k, .02, d)   # corpo
    def bx(yy0, yy1, r0, r1, larg):
        if parede == 0:
            return [p['cx'] - larg / 2, p['cx'] + larg / 2, yy0, yy1, -.5 + r0, -.5 + r1]
        x = (-.5 + r0, -.5 + r1) if parede == 1 else (.5 - r1, .5 - r0)
        return [x[0], x[1], yy0, yy1, p['cz'] - larg / 2, p['cz'] + larg / 2]
    return [bx(esp[0], esp[1], esp[2], esp[3], .5 * w), bx(cor[0], cor[1], cor[2], cor[3], w)]

def molde_luzes_plantas_arandela(p): return _arandela(p, 0)
def molde_luzes_plantas_arandela_o(p): return _arandela(p, 1)
def molde_luzes_plantas_arandela_l(p): return _arandela(p, 2)

def molde_luzes_plantas_tubo(p):
    """Calha fluorescente de parede: barra fina e comprida no alto da parede do fundo."""
    k, w, cx = p['k'], p['w'], p['cx']
    return [[cx - w / 2, cx + w / 2, 2.15 * k, 2.27 * k, -.5, -.38]]

def molde_luzes_plantas_tubo_o(p):
    """Calha fluorescente na parede oeste."""
    k, w, cz = p['k'], p['w'], p['cz']
    return [[-.5, -.38, 2.15 * k, 2.27 * k, cz - w / 2, cz + w / 2]]

def molde_luzes_plantas_vaso(p):
    """Planta em vaso no chão: vaso e copa mais larga em cima."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz, w, d = p['k'], p['cx'], p['cz'], p['w'], p['d']
    return [[cx - .25 * w, cx + .25 * w, 0, .3 * k, cz - .25 * d, cz + .25 * d],
            [x0, x1, .3 * k, 1.5 * k, z0, z1]]

def molde_luzes_plantas_vaso_mesa(p):
    """Vasinho de mesa (cacto, flor, bonsai): vaso e copa pousados no tampo."""
    x0, x1, z0, z1 = _base(p)
    k, cx, cz, w, d = p['k'], p['cx'], p['cz'], p['w'], p['d']
    y = MESA
    return [[cx - .3 * w, cx + .3 * w, y, y + .12 * k, cz - .3 * d, cz + .3 * d],
            [x0, x1, y + .12 * k, y + .55 * k, z0, z1]]

def molde_luzes_plantas_canteiro(p):
    """Canteiro elevado: caixa de madeira e folhagem saindo por cima."""
    x0, x1, z0, z1 = _base(p)
    k, w, d = p['k'], p['w'], p['d']
    return [[x0, x1, 0, .5 * k, z0, z1], [x0 + .1 * w, x1 - .1 * w, .5 * k, .85 * k, z0 + .1 * d, z1 - .1 * d]]

# loja e balcões
def molde_loja_balcoes_vitrine(p):
    """Balcão-vitrine de loja: base opaca com rodapé recuado, caixa de vidro em cima e tampo fino."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; hr, hb, h = .06 * k, .45 * k, .95 * k
    return [[x0 + .02, x1 - .02, 0, hr, z0, z1 - .05], [x0, x1, hr, hb, z0, z1],
            [x0, x1, hb, h - .03 * k, z0 + .02, z1 - .02], [x0, x1, h - .03 * k, h, z0, z1]]

def molde_loja_balcoes_bar(p):
    """Balcão alto (bar): corpo, rodapé recuado e tampo largo que passa da frente."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; h, t, hr = 1.05 * k, .06 * k, .1 * k
    return [[x0, x1, hr, h - t, z0, z1 - .1], [x0 + .02, x1 - .02, 0, hr, z0, z1 - .14], [x0, x1, h - t, h, z0, z1]]

def molde_loja_balcoes_gaveteiro(p):
    """Cômoda de gavetas: corpo médio, rodapé recuado e tampo que passa um pouco."""
    x0, x1, z0, z1 = _base(p)
    k = p['k']; h, t, hr = .85 * k, .04 * k, .07 * k
    return [[x0 + .01, x1 - .01, hr, h - t, z0, z1 - .02], [x0 + .03, x1 - .03, 0, hr, z0, z1 - .05], [x0, x1, h - t, h, z0, z1]]

# máquinas e diversos
def molde_maquinas_diversos_maquina(p):
    """Máquina de venda: corpo alto e rodapé recuado."""
    x0, x1, z0, z1 = _base(p); k = p['k']
    return [[x0, x1, .05, 1.8 * k, z0, z1], [x0 + .03, x1 - .03, 0, .05, z0, z1 - .04]]

def molde_maquinas_diversos_arcade(p):
    """Fliperama: gabinete alto atrás, painel de controle saliente na frente."""
    x0, x1, z0, z1 = _base(p); k = p['k']; d = z1 - z0
    return [[x0, x1, 0, 1.75 * k, z0, z1 - .25 * d], [x0, x1, 0, .95 * k, z1 - .25 * d, z1]]

def molde_maquinas_diversos_lapide(p):
    """Lápide: base baixa e pedra em pé no meio."""
    x0, x1, z0, z1 = _base(p); k = p['k']; d = z1 - z0
    return [[x0, x1, 0, .08 * k, z0, z1], [x0 + .1 * (x1 - x0), x1 - .1 * (x1 - x0), .08 * k, .75 * k, z0 + .3 * d, z1 - .3 * d]]

def molde_maquinas_diversos_estatua(p):
    """Túmulo com estátua: pedestal largo e figura estreita em cima."""
    x0, x1, z0, z1 = _base(p); k = p['k']; w = x1 - x0; d = z1 - z0
    return [[x0, x1, 0, .7 * k, z0, z1], [x0 + .2 * w, x1 - .2 * w, .7 * k, 2.2 * k, z0 + .2 * d, z1 - .2 * d]]

def molde_maquinas_diversos_box(p):
    """Banco de lanchonete (booth): base, assento estofado e encosto alto atrás."""
    x0, x1, z0, z1 = _base(p); k = p['k']; d = z1 - z0
    return [[x0 + .03, x1 - .03, 0, .25 * k, z0 + .1 * d, z1 - .1 * d], [x0, x1, .25 * k, .45 * k, z0, z1], [x0, x1, .45 * k, 1.1 * k, z0, z0 + .2 * d]]

def molde_maquinas_diversos_pequeno(p):
    """Objeto pequeno no chão (rádio de mão): caixinha em pé."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, .3 * p['k'], z0, z1]]

# arquitetura (cortina, toldo e trilho ficam na parede do fundo; _o = a mesma peça na parede oeste)
FUNDO = -.5
def _o(caixas):
    """Mesmo molde na parede oeste (-x): troca x por z."""
    return [[z0, z1, y0, y1, x0, x1] for x0, x1, y0, y1, z0, z1 in caixas]

def molde_arquitetura_cortina(p):
    """Cortina fechada: varão no alto e pano inteiro, colados na parede do fundo."""
    x0, x1, _, _ = _base(p)
    k = p['k']; yt, yb = 2.0 * k, p['yb']
    return [[x0, x1, yt - .04, yt, FUNDO + .02, FUNDO + .07], [x0 + .03, x1 - .03, yb, yt - .04, FUNDO + .03, FUNDO + .03 + p['d']]]

def molde_arquitetura_cortina_aberta(p):
    """Cortina aberta: varão e dois panos nas pontas."""
    x0, x1, _, _ = _base(p)
    k = p['k']; yt, yb, a = 2.0 * k, p['yb'], .2 * p['w']
    pano = lambda u0, u1: [u0, u1, yb, yt - .04, FUNDO + .03, FUNDO + .03 + p['d']]
    return [[x0, x1, yt - .04, yt, FUNDO + .02, FUNDO + .07], pano(x0 + .02, x0 + .02 + a), pano(x1 - .02 - a, x1 - .02)]

def molde_arquitetura_toldo(p):
    """Toldo reto: lona saindo da parede e saia na frente."""
    x0, x1, _, _ = _base(p)
    k = p['k']; yt = 2.3 * k; z1 = FUNDO + p['d']
    return [[x0, x1, yt - .05, yt, FUNDO, z1], [x0, x1, yt - .28 * k, yt - .05, z1 - .03, z1]]

def molde_arquitetura_trilho(p):
    """Trilho de cortina de hospital: barra no teto e suporte curto."""
    x0, x1, _, _ = _base(p)
    k, c = p['k'], p['cz']
    return [[x0, x1, 2.3 * k, 2.35 * k, c - .03, c + .03], [-.03, .03, 2.35 * k, 2.55 * k, c - .03, c + .03]]

def molde_arquitetura_felpudo(p):
    """Tapete felpudo: placa grossa no chão."""
    x0, x1, z0, z1 = _base(p)
    return [[x0, x1, 0, .06 * p['k'], z0, z1]]

def molde_arquitetura_cortina_o(p): return _o(molde_arquitetura_cortina(p))
def molde_arquitetura_cortina_aberta_o(p): return _o(molde_arquitetura_cortina_aberta(p))
def molde_arquitetura_toldo_o(p): return _o(molde_arquitetura_toldo(p))

# medidas das peças de parede (cortina, toldo): yb solto, centro preso na parede
PAREDE = {'yb': (.55, .1, 1.6), 'k': (1, .6, 1.3), 'd': (.06, .02, .15), 'cx': (0, -.35, .35), 'cz': (0, 0, 0)}
TIPOS = {
    'molde_victoriana': (molde_victoriana, {'k': (1, .6, 1.5)}),
    'molde_balcao': (molde_balcao, {'k': (1, .6, 1.5)}),
    'molde_armario': (molde_armario, {'k': (1, .35, 1.5)}),
    'molde_espaldar': (molde_espaldar, {'k': (1, .6, 1.5)}),
    'molde_cadeira': (molde_cadeira, {'k': (1, .6, 1.5)}),
    'molde_mesa': (molde_mesa, {'k': (1, .6, 1.5)}),
    'molde_cama': (molde_cama, {'k': (1, .6, 1.5)}),
    'molde_cama_s': (molde_cama_s, {'k': (1, .6, 1.5)}),
    'molde_poltrona': (molde_poltrona, {'k': (1, .7, 1.4)}),
    'molde_estante': (molde_estante, {'k': (1, .4, 1.6)}),
    'molde_gondola': (molde_gondola, {'k': (1, .4, 1.6)}),
    'molde_revisteiro': (molde_revisteiro, {'k': (1, .4, 1.6)}),
    'molde_estante_caseira': (molde_estante_caseira, {'k': (1, .4, 1.6)}),
    'molde_rack': (molde_rack, {'k': (1, .4, 1.6)}),
    'molde_banco_ripa': (molde_banco_ripa, {'k': (1, .5, 1.6)}),
    'molde_banco_3pes': (molde_banco_3pes, {'k': (1, .5, 1.6)}),
    'molde_banco_praca': (molde_banco_praca, {'k': (1, .5, 1.6)}),
    'molde_banco_macico': (molde_banco_macico, {'k': (1, .5, 1.6)}),
    'molde_banco_estofado': (molde_banco_estofado, {'k': (1, .5, 1.6)}),
    'molde_pufe': (molde_pufe, {'k': (1, .5, 1.6)}),
    'molde_banq_banco': (molde_banq_banco, {'k': (1, .5, 1.6)}),
    'molde_cadeira_m': (molde_cadeira_m, {'k': (1, .6, 1.5)}),
    'molde_cadeira_b': (molde_cadeira_b, {'k': (1, .6, 1.5)}),
    'molde_cadeira_f': (molde_cadeira_f, {'k': (1, .6, 1.5)}),
    'molde_plastico': (molde_plastico, {'k': (1, .6, 1.5)}),
    'molde_teatro': (molde_teatro, {'k': (1, .6, 1.5)}),
    'molde_pedestal': (molde_pedestal, {'k': (1, .6, 1.5)}),
    'molde_salao': (molde_salao, {'k': (1, .6, 1.5)}),
    'molde_improvisada': (molde_improvisada, {'k': (1, .6, 1.5)}),
    'molde_sofa_vit': (molde_sofa_vit, {'k': (1, .6, 1.5)}),
    'molde_sofa_vit_b': (molde_sofa_vit_b, {'k': (1, .6, 1.5)}),
    'molde_paciente': (molde_paciente, {'k': (1, .6, 1.5)}),
    'molde_mesa_baixa': (molde_mesa_baixa, {'k': (1, .4, 1.6)}),
    'molde_mesa_redonda': (molde_mesa_redonda, {'k': (1, .4, 1.6)}),
    'molde_piquenique': (molde_piquenique, {'k': (1, .4, 1.6)}),
    'molde_necroterio': (molde_necroterio, {'k': (1, .4, 1.6)}),
    'molde_escrivaninha': (molde_escrivaninha, {'k': (1, .4, 1.6)}),
    'molde_fogao': (molde_fogao, {'k': (1, .6, 1.4)}),
    'molde_fogao_ind': (molde_fogao_ind, {'k': (1, .6, 1.4)}),
    'molde_fogao_lenha': (molde_fogao_lenha, {'k': (1, .6, 1.4)}),
    'molde_micro': (molde_micro, {'k': (1, .5, 1.8), 'yb': (.9, .5, 1.3), 'w': (.6, .3, 1), 'd': (.4, .2, .8)}),
    'molde_freezer': (molde_freezer, {'k': (1, .6, 1.4)}),
    'molde_pia': (molde_pia, {'k': (1, .5, 2.5), 'yb': (.8, 0, 1.3)}),
    'molde_pia_pe': (molde_pia_pe, {'k': (1, .7, 1.3)}),
    'molde_tanque': (molde_tanque, {'k': (1, .6, 1.4)}),
    'molde_eletro': (molde_eletro, {'k': (1, .6, 1.5)}),
    'molde_lavadora': (molde_lavadora, {'k': (1, .6, 1.5)}),
    'molde_vaso': (molde_vaso, {'k': (1, .6, 1.5)}),
    'molde_vaso_pedestal': (molde_vaso_pedestal, {'k': (1, .6, 1.5)}),
    'molde_vaso_valvula': (molde_vaso_valvula, {'k': (1, .6, 1.5)}),
    'molde_vaso_metal': (molde_vaso_metal, {'k': (1, .6, 1.5)}),
    'molde_latrina': (molde_latrina, {'k': (1, .6, 1.5), 'w': (.9, .3, 1.1)}),
    'molde_lixo_caixotes_caixote': (molde_lixo_caixotes_caixote, {'k': (1, .4, 1.6)}),
    'molde_lixo_caixotes_lixeira': (molde_lixo_caixotes_lixeira, {'k': (1, .4, 1.6)}),
    'molde_lixo_caixotes_cacamba': (molde_lixo_caixotes_cacamba, {'k': (1, .4, 1.6)}),
    'molde_tambores_barril': (molde_tambores_barril, {'k': (1, .35, 1.5)}),
    'molde_tambores_caixote': (molde_tambores_caixote, {'k': (1, .35, 1.5)}),
    'molde_tambores_botijao': (molde_tambores_botijao, {'k': (1, .35, 1.5)}),
    'molde_luzes_plantas_abajur': (molde_luzes_plantas_abajur, {'k': (1, .5, 1.6), 'w': (.6, .15, .8), 'd': (.6, .15, .8), 'cx': (0, -.5, .5), 'cz': (0, -.5, .5)}),
    'molde_luzes_plantas_luminaria': (molde_luzes_plantas_luminaria, {'k': (1, .5, 1.6), 'w': (.6, .15, .8), 'd': (.6, .15, .8), 'cx': (0, -.5, .5), 'cz': (0, -.5, .5)}),
    'molde_luzes_plantas_coluna': (molde_luzes_plantas_coluna, {'k': (1, .4, 1.4), 'w': (.4, .1, 1), 'd': (.4, .1, 1)}),
    'molde_luzes_plantas_arandela': (molde_luzes_plantas_arandela, {'k': (1, .5, 1.5), 'w': (.5, .1, 1), 'd': (.3, .08, .6), 'cx': (0, -.5, .5), 'cz': (0, 0, 0)}),
    'molde_luzes_plantas_arandela_o': (molde_luzes_plantas_arandela_o, {'k': (1, .5, 1.5), 'w': (.5, .1, 1), 'd': (.3, .08, .6), 'cz': (0, -.5, .5), 'cx': (0, 0, 0)}),
    'molde_luzes_plantas_arandela_l': (molde_luzes_plantas_arandela_l, {'k': (1, .5, 1.5), 'w': (.5, .1, 1), 'd': (.3, .08, .6), 'cz': (0, -.5, .5), 'cx': (0, 0, 0)}),
    'molde_luzes_plantas_tubo': (molde_luzes_plantas_tubo, {'k': (1, .7, 1.2), 'w': (.8, .2, 1), 'cx': (0, -.5, .5), 'cz': (0, 0, 0)}),
    'molde_luzes_plantas_tubo_o': (molde_luzes_plantas_tubo_o, {'k': (1, .7, 1.2), 'w': (.8, .2, 1), 'cz': (0, -.5, .5), 'cx': (0, 0, 0)}),
    'molde_luzes_plantas_vaso': (molde_luzes_plantas_vaso, {'k': (1, .3, 1.8), 'w': (.6, .2, 1.1), 'd': (.6, .2, 1.1)}),
    'molde_luzes_plantas_vaso_mesa': (molde_luzes_plantas_vaso_mesa, {'k': (1, .4, 1.8), 'w': (.6, .1, .8), 'd': (.6, .1, .8), 'cx': (0, -.5, .5), 'cz': (0, -.5, .5)}),
    'molde_luzes_plantas_canteiro': (molde_luzes_plantas_canteiro, {'k': (1, .6, 1.5)}),
    'molde_loja_balcoes_vitrine': (molde_loja_balcoes_vitrine, {'k': (1, .5, 1.5)}),
    'molde_loja_balcoes_bar': (molde_loja_balcoes_bar, {'k': (1, .5, 1.5)}),
    'molde_loja_balcoes_gaveteiro': (molde_loja_balcoes_gaveteiro, {'k': (1, .5, 1.5)}),
    'molde_maquinas_diversos_maquina': (molde_maquinas_diversos_maquina, {'k': (1, .5, 1.5)}),
    'molde_maquinas_diversos_arcade': (molde_maquinas_diversos_arcade, {'k': (1, .5, 1.5)}),
    'molde_maquinas_diversos_lapide': (molde_maquinas_diversos_lapide, {'k': (1, .5, 1.5)}),
    'molde_maquinas_diversos_estatua': (molde_maquinas_diversos_estatua, {'k': (1, .5, 1.5)}),
    'molde_maquinas_diversos_box': (molde_maquinas_diversos_box, {'k': (1, .5, 1.5)}),
    'molde_maquinas_diversos_pequeno': (molde_maquinas_diversos_pequeno, {'k': (1, .5, 1.5), 'w': (.15, .05, .4), 'd': (.15, .05, .4)}),
    'molde_arquitetura_cortina': (molde_arquitetura_cortina, {**PAREDE, 'w': (.9, .4, 1.05)}),
    'molde_arquitetura_cortina_o': (molde_arquitetura_cortina_o, {**PAREDE, 'w': (.9, .4, 1.05)}),
    'molde_arquitetura_cortina_aberta': (molde_arquitetura_cortina_aberta, {**PAREDE, 'w': (.9, .4, 1.05)}),
    'molde_arquitetura_cortina_aberta_o': (molde_arquitetura_cortina_aberta_o, {**PAREDE, 'w': (.9, .4, 1.05)}),
    'molde_arquitetura_toldo': (molde_arquitetura_toldo, {'k': (1, .6, 1.3), 'd': (.6, .3, 1.1), 'w': (1, .5, 1.1), 'cz': (0, 0, 0)}),
    'molde_arquitetura_toldo_o': (molde_arquitetura_toldo_o, {'k': (1, .6, 1.3), 'd': (.6, .3, 1.1), 'w': (1, .5, 1.1), 'cz': (0, 0, 0)}),
    'molde_arquitetura_trilho': (molde_arquitetura_trilho, {'k': (1, .8, 1.2), 'w': (.9, .4, 1.05), 'cx': (0, 0, 0)}),
    'molde_arquitetura_felpudo': (molde_arquitetura_felpudo, {'k': (1, .3, 2)}),
    'caixa': (caixa, {'h': (.9, .15, 2.3)}),
    # fora do chão a altura e a posição se confundem na tela: o centro fica preso
    'tv': (suspensa, {'h': (.5, .2, 1), 'yb': (.3, 0, 1.3), 'cx': (0, 0, 0), 'cz': (0, 0, 0)}),
    'aereo': (aereo, {'h': (.7, .3, 1.2), 'yb': (1.5, .8, 2.2), 'cx': (0, 0, 0), 'cz': (0, 0, 0)}),
    'fogao': (fogao, {'h': (1, .4, 1.5), 'hf': (.2, .05, .5), 'tf': (.12, .05, .3)}),
    'poltrona': (poltrona, {'hs': (.45, .2, .8), 'he': (.9, .5, 1.4), 'hb': (.65, .3, 1), 'te': (.2, .08, .4), 'lb': (.18, .06, .3)}),
    'cadeira': (cadeira, {'hs': (.5, .25, .8), 'he': (1.2, .7, 1.7), 'ta': (.1, .05, .2), 'te': (.08, .04, .2), 'l': (.08, .04, .16)}),
    'mesa': (mesa, {'h': (.9, .4, 1.3), 't': (.1, .05, .25), 'l': (.1, .05, .2)}),
    'balcao': (balcao, {'h': (.9, .6, 1.2), 't': (.06, .03, .12), 'b': (.03, 0, .08), 'hr': (.08, 0, .15), 'r': (.04, 0, .1)}),
    'mesa_inteira': (mesa_inteira, {'h': (.8, .5, 1.1), 't': (.08, .04, .2), 'l': (.08, .04, .3)}),
    'micro': (micro, {'h': (.35, .15, .6), 'yb': (.9, .5, 1.3), 'w': (.6, .3, 1), 'd': (.4, .2, .8)}),
    'vaso': (vaso, {'hb': (.4, .25, .6), 'hc': (.8, .5, 1.1), 'tc': (.2, .1, .35), 'lb': (.05, 0, .15), 'w': (.5, .3, .8), 'd': (.7, .4, .9)}),
    'canto_e': (canto_e, {'h': (.9, .6, 1.2), 't': (.06, .03, .12), 'f': (.6, .3, .9), 'l': (.6, .3, .9), 'w': (1, .8, 1.1), 'd': (1, .8, 1.1)}),
    'canto_d': (canto_d, {'h': (.9, .6, 1.2), 't': (.06, .03, .12), 'f': (.6, .3, .9), 'l': (.6, .3, .9), 'w': (1, .8, 1.1), 'd': (1, .8, 1.1)}),
    'cama': (cama, {'h': (.5, .25, .8), 'hc': (.9, .4, 1.4), 'tc': (.1, .04, .3)}),
    'pia': (pia, {'h': (.12, .05, .35), 'yb': (.8, 0, 1.3), 'hf': (.2, .02, .45)}),
    # tapete, couro esticado no chão: placa fina deitada
    'chao': (caixa, {'h': (.015, .005, .03)}),
    # quadro, espelho, pôster: placa fina encostada na parede do fundo
    'quadro': (aereo, {'h': (.5, .1, 1.8), 'yb': (1.2, 0, 2.2), 'd': (.04, .01, .15), 'cz': (0, 0, 0)}),
    'quadro_o': (parede_o, {'h': (.5, .1, 1.8), 'yb': (1.2, 0, 2.2), 'd': (.04, .01, .15), 'cx': (0, 0, 0)}),
    'aereo_o': (parede_o, {'h': (.7, .3, 1.2), 'yb': (1.5, .8, 2.2), 'cx': (0, 0, 0)}),
    'mesa_redonda': (mesa_redonda, {'h': (.8, .4, 1.2), 't': (.06, .03, .15), 'l': (.12, .05, .3), 'b': (.4, .1, .8)}),
    'banqueta': (banqueta, {'hs': (.5, .2, 1), 'ta': (.06, .03, .2), 'l': (.06, .03, .15), 'w': (.5, .2, 1.1), 'd': (.5, .2, 1.1)}),
    'banqueta_c': (banqueta_c, {'hs': (.75, .3, 1.1), 'ta': (.06, .03, .2), 'l': (.08, .03, .3), 'w': (.4, .2, .8), 'd': (.4, .2, .8)}),
    'prateleira': (prateleira, {'h': (1.6, .5, 2.3), 't': (.04, .02, .1), 'l': (.05, .02, .12)}),
    'cama2': (cama2, {'h': (.5, .25, .8), 'hc': (.9, .4, 1.4), 'hp': (.6, .3, 1.2), 'tc': (.08, .04, .25)}),
}
# famílias que trocam o formato quando uma anotação pede (ajustes3d.json "todos"): todos os de chão
FORA_DO_CHAO = ('molde_micro', 'molde_pia', 'molde_luzes_plantas_abajur', 'molde_luzes_plantas_luminaria', 'molde_luzes_plantas_arandela',
                'molde_luzes_plantas_arandela_o', 'molde_luzes_plantas_arandela_l', 'molde_luzes_plantas_tubo', 'molde_luzes_plantas_tubo_o',
                'molde_luzes_plantas_vaso_mesa', 'molde_arquitetura_cortina', 'molde_arquitetura_cortina_o', 'molde_arquitetura_cortina_aberta',
                'molde_arquitetura_cortina_aberta_o', 'molde_arquitetura_toldo', 'molde_arquitetura_toldo_o', 'molde_arquitetura_trilho')
TODOS = [t for t in TIPOS if t not in ('chao', 'quadro', 'quadro_o', 'tv', 'aereo', 'aereo_o', 'micro', 'pia') + FORA_DO_CHAO]

def tipo_de(sprite):
    for prefixo, t in (('crafted_05_132', 'chao'), ('appliances_cooking', 'fogao'), ('fixtures_sinks', 'pia'), ('furniture_tables_high', 'mesa'),
                       ('appliances_television', 'tv'), ('fixtures_counters_01_2', 'aereo'),
                       ('furniture_seating_indoor_01_5', 'cadeira'), ('furniture_seating', 'poltrona')):
        if sprite.startswith(prefixo):
            return t
    return 'caixa'


# famílias: nome no jogo (moveis.js "n") → tipo. (inclui, exclui, tipo pelo nome). Canto, parede e peças de 2+ ladrilhos: outra família.
FAMILIAS = {
    'balcoes': (r'Counter$', r'Corner|Display|Glass|Trapezoid|Cantina|Mobile|Bank|Theater', lambda n: ['aereo', 'aereo_o'] if 'Floating' in n else molde(n) or 'balcao'),
    'geladeiras': (r'Fridge|Freezer', r'Build-in', lambda n: molde(n) or 'caixa'),
    'lavanderia': (r'Washing Machine|Clothing Dryer|Washer Dryer|Dishwasher', None, lambda n: molde(n) or 'caixa'),
    'fogoes': (r'Oven$', None, lambda n: molde(n) or 'fogao'),
    'microondas': (r'Microwave', None, lambda n: molde(n) or 'micro'),
    'armarios': (r'Wardrobe|File Cabinet|China Cabinet|Locker|Dresser', r'Wall', lambda n: molde(n) or 'caixa'),
    'estantes': (r'Shelves|Shelf', r'Wall|Corner', lambda n: molde(n) or ['caixa', 'prateleira']),
    'banheiro': (r'Toilet', r'Hanging', lambda n: molde(n) or 'vaso'),
    'cantos': (r'Corner Counter$', r'Display|Glass|Floating|Bank|Theater', lambda n: ['canto_e', 'canto_d']),
    'camas': (r'Bed$', r'Bunk', lambda n: molde(n) or ['cama', 'cama2', 'caixa']),
    'escrivaninhas': (r'Desk$', r'\bL2? Desk', lambda n: molde(n) or ['caixa', 'mesa_inteira']),
    # simétricas (*): o lado que falta no jogo é o desenho do lado oposto (mesa, tapete)
    'mesas': (r'Table$', r'Pool|Hockey|Foosball|Craps|Poker|Roulette|Blackjack|Ping|Picnic|Display|Massage|Operating|Surgical', lambda n: molde(n) or ['mesa_inteira', 'mesa_redonda', 'caixa', '*']),
    'assentos': (r'Chair$|Couch$|Sofa$|Bench$|Stool$|Ottoman$|Loveseat$|Armchair$', r'Wheelchair|Office|Electric|Dentist', lambda n: molde(n) or ['cadeira', 'poltrona', 'banqueta', 'banqueta_c', 'caixa']),
    'pias': (r'Sink$', r'Hanging', lambda n: molde(n) or 'pia'),
    'tapetes': (r'Rug$|Hide$', None, lambda n: ['chao', '*']),
    'quadros': (r'Painting|Poster|Mirror|Picture|Photo', r'Large Mirror', lambda n: ['quadro', 'quadro_o']),
    # famílias novas (14/12): lixo e caixotes, tambores, luzes e plantas, loja, máquinas e diversos, arquitetura
    'lixo_caixotes_caixotes': (r'Crate$|^Cartbox$|Cartboard Box$|^Washing Bin$', None, lambda n: molde(n) or 'caixa'),
    'lixo_caixotes_lixeiras': (r'Garbage Bin$|^Wheelie Bin$|^Recycle Bin$|^Round Bin$|Dumpster$', None, lambda n: molde(n) or 'caixa'),
    'lixo_caixotes_parede': (r'^Wall Bin$', None, lambda n: ['quadro', 'quadro_o']),
    'tambores': (r'Barrel$|^Metal Drum$|^Propane Tank$', None, lambda n: molde(n) or ['caixa', '*']),
    'luzes_plantas_luzes': (r'Lamp$|Wall Light$|^Flood Lights$|Lamp on Lights$|^Barber Pole$|on (Pole|Pillar)$',
                            r'Light (Wood|Blue|Green|School|Round|Low)|Canopy|^(Fancy Green|Black|Alluminum|Bar Wall) Lamp$|Double Fluorescent',
                            lambda n: molde(n) or ['micro', 'aereo', 'aereo_o']),
    'luzes_plantas_plantas': (r'Plant$|Tree$|Plantbed$|^Ficus$|^Chinese Evergreen$|^Cactus$|Fly Trap$|Flowers$', r'Plant Pot|Planter',
                              lambda n: molde(n) or ['caixa', 'micro']),
    'loja_balcoes_vitrines': (r'Display Counter$|Display Stand$|Candy Stand$|(Glass |Square )?Theater Counter$|Bank Counter$|Cantina Food Counter$|Mobile Tool (Counter|Cabinet)$|Trapezoid Counter$',
                              r'Corner|Rounded', lambda n: molde(n) or ['balcao', 'caixa']),
    'loja_balcoes_bares': (r'Bar Wall Bar$|^Bar Bar$', None, lambda n: molde(n) or ['balcao', 'caixa']),
    'loja_balcoes_gaveteiros': (r'Drawers$|Speaker Cabinet$', r'Mirror', lambda n: molde(n) or 'caixa'),
    'loja_balcoes_estantes_parede': (r'Wall (Shop )?Shelves$', r'Corner', lambda n: ['prateleira', 'caixa']),
    'loja_balcoes_cubiculos': (r'^(Type [AB] )?(Grey|Blue) Cubicle$', None, lambda n: 'caixa'),
    'maquinas_diversos': (r'Machine$|Ham Radio$|Walkie Talkie$|Radio$|Phone$|Seat$|Seating$|Gravestone$|Drawing$|Office Chair$|Stacked Tires$|^Tire$|Mannequin Stand$',
                          r'Washing|Sewing', lambda n: ['quadro', 'quadro_o'] if 'Drawing' in n else 'micro' if re.search(r'Radio$|Phone$|Tabletop', n)
                          else molde(n) or ['caixa', 'micro', 'banqueta', 'poltrona']),
    'arquitetura_cortinas': (r'Curtain$', r'Hospital', lambda n: molde(n) or ['quadro', 'quadro_o']),
    'arquitetura_trilhos': (r'^Blue Hospital Curtain [A-D]$', None, lambda n: molde(n) or ['tv', 'quadro']),
    'arquitetura_toldos': (r'Canopy$', r'Curved', lambda n: molde(n) or ['quadro', 'quadro_o', 'aereo', 'aereo_o']),
    'arquitetura_carpetes': (r'Shag Carpet$', None, lambda n: molde(n) or ['chao', '*']),
}

# nome no jogo → molde (vence o formato da família). Vale a 1ª regex que casa: a mais específica vem antes
MOLDES = [(r'(Comfy|Rattan|Lazy|Light Blue|Yellow Modern) (Chair|Couch)$', 'molde_poltrona'),
          (r'^(Fancy White|Black Fancy) Chair$', 'molde_espaldar'),
          (r'^Victorian \d Chair$', 'molde_victoriana'),
          (r'(Dinner|Wooden|Simple|Grey) Chair$', 'molde_cadeira'),
          # estantes
          (r'^Large Metal Shelves$', 'molde_rack'),
          (r'^(Blue|Red) Magazine Shelf$|^(Comics|Fancy Wooden|Wooden) Shop Shelves$', ['molde_revisteiro', 'molde_gondola', 'molde_estante']),
          (r"^(Beige Rack Shop|Greene's Grocery|Long|Large Rental|Small Rental|Large Shop|Generic Cooled|T all Branch|Oakwood|White Fancy|Crafted Wooden|Branch|Low|Middle|Trapzoid Shop|Fossoil Low|Gas2Go Low|Generic Shop Low) Shelves$|^Zippee Shelves Rack$",
           ['molde_estante', 'molde_gondola', 'molde_estante_caseira']),
          # bancos e banquetas
          (r'^(Long Wooden|Oakwood|Log) Bench$', 'molde_banco_ripa'),
          (r'^(Birchwood|Sports) Bench$', 'molde_banco_3pes'),
          (r'^(Park|Fancy Outdoors) Bench$', 'molde_banco_praca'),
          (r'^(Brick Mall|Wooden) Bench$', 'molde_banco_macico'),
          (r'^Sturdy Bench$', 'molde_banco_estofado'),
          (r'^Orange Ottoman$', 'molde_pufe'),
          (r'^(Branch|Wooden) Stool$', 'molde_banq_banco'),
          # cadeiras
          (r'^Makeshift Chair$', 'molde_improvisada'),
          (r'^(Poor quality|Exceptionally crafted) Chair$', 'molde_cadeira_f'),
          (r'^Plastic Chair$', 'molde_plastico'),
          (r"^(Modern Red|Darkblue Modern|Blue Plastic|Grey Plastic|Pile o' Crepe) Chair$", ['molde_cadeira_m', 'molde_cadeira_b']),
          (r'^Modern White Chair$', 'molde_poltrona'),
          (r'^(Blue|Red) Theatre Chair$', 'molde_teatro'),
          (r'^Mall Chair$', 'molde_pedestal'),
          (r'^Salon Chair$', ['molde_salao', 'molde_pedestal']),
          (r'^Victorian C\d Couch$', ['molde_sofa_vit', 'molde_sofa_vit_b']),
          (r'^Patient Chair$', 'molde_paciente'),
          # mesas e escrivaninhas
          (r'^(50s Diner|Morgue) Table$', 'molde_necroterio'),
          (r'Round Table$', 'molde_mesa_redonda'),
          (r'Picknic Table$', 'molde_piquenique'),
          (r'^(Fancy|Light|White|Long|Long Branch) Low Table$', 'molde_mesa_baixa'),
          (r'^(Lightwood|Medical|Office 2) Desk$', 'molde_escrivaninha'),
          # cozinha
          (r'^(Antique|Crafted) Oven$', 'molde_fogao_lenha'),
          (r'^Industrial Oven$', 'molde_fogao_ind'),
          (r'^Large Modern Oven$', 'molde_armario'),
          (r'^(Green|Grey|Red|Modern) Oven$', 'molde_fogao'),
          (r'^(Chrome|White) Microwave$', 'molde_micro'),
          (r'^(Chest|Popsicle) Freezer$', 'molde_freezer'),
          (r'^White Standing Sink$', 'molde_pia_pe'),
          (r'^Large Industrial Sink$', 'molde_tanque'),
          (r'^(Beige|Chrome|Dark Industrial|Industrial|White) Sink$', 'molde_pia'),
          # lavanderia e banheiro
          (r'^(Blue Combo Washer Dryer|(Brown|Metal) Dishwasher)$', 'molde_eletro'),
          (r'^White (Clothing Dryer|Washing Machine)$', 'molde_lavadora'),
          (r'^Chemical Toilet$', 'molde_vaso_metal'),
          (r'^Fancy Toilet$', 'molde_vaso'),
          (r'^Gallery Toilet$', 'molde_vaso_pedestal'),
          (r'^Low Toilet$', 'molde_vaso_valvula'),
          (r'^(Wooden )?Toilet$', 'molde_latrina'),
          # lixo e caixotes
          (r'Dumpster$', 'molde_lixo_caixotes_cacamba'),
          (r'Garbage Bin$|^Wheelie Bin$|^Recycle Bin$|^Round Bin$', 'molde_lixo_caixotes_lixeira'),
          (r'Crate$|^Cartbox$|Cartboard Box$|^Washing Bin$', 'molde_lixo_caixotes_caixote'),
          # tambores
          (r'Barrel$|^Metal Drum$', ['molde_tambores_barril', 'molde_tambores_caixote']),
          (r'^Propane Tank$', 'molde_tambores_botijao'),
          # luzes e plantas (parede antes de mesa; caveira no poste só coluna)
          (r'Fluorescent Wall Light$', ['molde_luzes_plantas_tubo', 'molde_luzes_plantas_tubo_o']),
          (r'Wall Lamp$|Outdoor Lamp$|^Barber Pole$', ['molde_luzes_plantas_arandela', 'molde_luzes_plantas_arandela_o', 'molde_luzes_plantas_arandela_l']),
          (r'on (Pole|Pillar|Lights)$|^Flood Lights$', 'molde_luzes_plantas_coluna'),
          (r'Lamp$', ['molde_luzes_plantas_abajur', 'molde_luzes_plantas_luminaria']),
          (r'Plantbed$', 'molde_luzes_plantas_canteiro'),
          (r'^(Bonsai Tree|Orange Plant|Cactus|Venus Fly Trap|Voilet Flowers)$', 'molde_luzes_plantas_vaso_mesa'),
          (r'Plant$|Tree$|^Ficus$|^Chinese Evergreen$', 'molde_luzes_plantas_vaso'),
          # loja (antes do balcão comum)
          (r'Display Counter$|Display Stand$|Candy Stand$|(Glass |Square )?Theater Counter$|Trapezoid Counter$', 'molde_loja_balcoes_vitrine'),
          (r'Bar Wall Bar$|^Bar Bar$|Bank Counter$|Mobile Tool Cabinet$', 'molde_loja_balcoes_bar'),
          (r'Drawers$|Speaker Cabinet$', 'molde_loja_balcoes_gaveteiro'),
          # máquinas e diversos
          (r'Soda Machine$|Large Machine$', 'molde_maquinas_diversos_maquina'),
          (r'Arcade Machine$', 'molde_maquinas_diversos_arcade'),
          (r'^(Round|Arched|Square|Battered) Gravestone$', 'molde_maquinas_diversos_lapide'),
          (r'^Angelic Gravestone$', 'molde_maquinas_diversos_estatua'),
          (r'Walkie Talkie$', 'molde_maquinas_diversos_pequeno'),
          (r'^(?!Hanging).*Seat$|Bar Seating$', 'molde_maquinas_diversos_box'),
          # arquitetura (trilho antes da cortina)
          (r'^Blue Hospital Curtain', 'molde_arquitetura_trilho'),
          (r'Curtain$', ['molde_arquitetura_cortina', 'molde_arquitetura_cortina_o', 'molde_arquitetura_cortina_aberta', 'molde_arquitetura_cortina_aberta_o']),
          (r'^(?!Curved).*Canopy$', ['molde_arquitetura_toldo', 'molde_arquitetura_toldo_o']),
          (r'Shag Carpet$', ['molde_arquitetura_felpudo', '*']),
          (r'Wardrobe|File Cabinet|China Cabinet|Locker|Dresser|Fridge$', 'molde_armario'),
          (r'Counter$', 'molde_balcao'),
          (r'^(?!.*(Round|Low|Picknic|Glass|Diner|Morgue)).*Table$', ['molde_mesa', '*']),
          (r'Bed$', ['molde_cama', 'molde_cama_s'])]   # cama: fica a que bate melhor (com ou sem cabeceira)
SEM_MOLDE = False   # o molde não bateu com o desenho: volta aos formatos livres da família
def molde(n):
    return None if SEM_MOLDE else next((t for r, t in MOLDES if re.search(r, n)), None)


# ---------- câmera ----------
def girar(pontos, lado):
    """Gira em torno do eixo vertical: lado 0..3 = frente em S, E, N, W."""
    c, s = round(math.cos(lado * math.pi / 2)), round(math.sin(lado * math.pi / 2))
    p = np.asarray(pontos, float)
    return np.stack([p[..., 0] * c + p[..., 2] * s, p[..., 1], -p[..., 0] * s + p[..., 2] * c], -1)

def girar_caixa(b, lado):
    v = girar([[b[0], b[2], b[4]], [b[1], b[3], b[5]]], lado)
    lo, hi = v.min(0), v.max(0)
    return [lo[0], hi[0], lo[1], hi[1], lo[2], hi[2]]

OX, OY, TAM, PE = 64, 224, (128, 256), (1, 1)
def tela(p):
    return np.stack([OX + (p[..., 0] - p[..., 2]) * 64, OY + (p[..., 0] + p[..., 2]) * 32 - p[..., 1] * PY], -1)


# ---------- ajuste das medidas ----------
def contorno(caixas, lado):
    im = Image.new('1', TAM)
    d = ImageDraw.Draw(im)
    for b in caixas:
        x0, x1, y0, y1, z0, z1 = girar_caixa(b, lado)
        for face in ([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)],
                     [(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)],
                     [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]):
            d.polygon([tuple(v) for v in tela(np.array(face))], fill=1)
    return np.array(im)

def ajustar(tipo, vistas, fixo=None):
    """fixo: medidas que uma anotação do catálogo travou (ajustes3d.json), ex. {'h': .6}."""
    forma, medidas = TIPOS[tipo]
    medidas = {**PLANTA, **medidas}
    if PE != (1, 1):   # peça de vários ladrilhos: planta do tamanho do grupo
        medidas.update({'w': (PE[0] * .95, PE[0] - .4, PE[0] + .1), 'd': (PE[1] * .95, PE[1] - .4, PE[1] + .1)})
    medidas.update({k: (float(v),) * 3 for k, v in (fixo or {}).items() if k in medidas})
    mascaras = {lado: np.array(im)[..., 3] >= 200 for lado, im in vistas.items()}
    def nota(p):
        c = forma(p)
        total = 0.0
        for lado, m in mascaras.items():
            s = contorno(c, lado)
            total += (s & m).sum() / max(1, (s | m).sum())
        return total / len(mascaras)
    p = {k: v[0] for k, v in medidas.items()}
    melhor = nota(p)
    for passo in (.16, .08, .04, .02, .01):
        mudou = True
        while mudou:
            mudou = False
            for k, (_, lo, hi) in medidas.items():
                for sinal in (passo, -passo):
                    q = {**p, k: min(hi, max(lo, p[k] + sinal))}
                    n = nota(q)
                    if n > melhor + 1e-4:
                        p, melhor, mudou = q, n, True
    return forma(p), melhor


# ---------- textura ----------
def face(b, i):
    """Pontos de uma face na ordem do BoxGeometry (+x -x +y -y +z -z): (origem, eixo u, eixo v, normal); v sobe na imagem."""
    x0, x1, y0, y1, z0, z1 = b
    X, Y, Z = np.array([x1 - x0, 0, 0]), np.array([0, y1 - y0, 0]), np.array([0, 0, z1 - z0])
    return [((x1, y0, z1), -Z, Y, (1, 0, 0)), ((x0, y0, z0), Z, Y, (-1, 0, 0)), ((x0, y1, z1), X, -Z, (0, 1, 0)),
            ((x0, y0, z0), X, Z, (0, -1, 0)), ((x0, y0, z1), X, Y, (0, 0, 1)), ((x1, y0, z0), -X, Y, (0, 0, -1))][i]

def tapado(p, caixas, propria):
    """O raio do ponto até a câmera bate em outra caixa?"""
    fora = np.zeros(p.shape[:-1], bool)
    for k, b in enumerate(caixas):
        if k == propria:
            continue
        lo = np.array([b[0], b[2], b[4]]) + .004
        hi = np.array([b[1], b[3], b[5]]) - .004
        t0, t1 = (lo - p) / DIR, (hi - p) / DIR
        entra, sai = np.minimum(t0, t1).max(-1), np.maximum(t0, t1).min(-1)
        fora |= (sai > np.maximum(entra, 0))
    return fora

def pintar(caixas, k, i, vistas):
    origem, eu, ev, normal = face(caixas[k], i)
    larg = max(3, round(float(np.linalg.norm(eu)) * DENS))
    alt = max(3, round(float(np.linalg.norm(ev)) * DENS))
    u = (np.arange(larg) + .5) / larg
    v = 1 - (np.arange(alt) + .5) / alt
    pontos = np.array(origem) + u[None, :, None] * eu + v[:, None, None] * ev
    cor = np.zeros((alt, larg, 4), np.uint8)
    pronto = np.zeros((alt, larg), bool)
    visto = np.zeros((alt, larg), bool)   # algum desenho olha para este ponto sem nada na frente
    # o desenho que olha a face mais de frente pinta primeiro (os outros só cobrem o que ele não vê)
    for lado, im in sorted(vistas.items(), key=lambda kv: -float(np.dot(girar(normal, kv[0]), DIR / np.linalg.norm(DIR)))):
        n = girar(normal, lado)
        if not (n[0] > .5 or n[1] > .5 or n[2] > .5):
            continue
        a = np.array(im)
        p = girar(pontos - np.array(normal) * .002, lado)
        giradas = [girar_caixa(b, lado) for b in caixas]
        livre = ~tapado(p, giradas, k)
        t = tela(girar(pontos, lado) - girar(np.array(normal) * .008, lado))
        # 0 primeiro; vizinhos cobrem o erro de 1 ou 2 px do ajuste na borda
        for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1), (2, 0), (-2, 0), (0, 2), (0, -2)):
            x = np.clip((t[..., 0] + dx).astype(int), 0, a.shape[1] - 1)
            y = np.clip((t[..., 1] + dy).astype(int), 0, a.shape[0] - 1)
            serve = livre & ~pronto & (a[y, x, 3] >= 200)
            cor[serve] = a[y[serve], x[serve]]
            pronto |= serve
        visto |= livre
    falta = ~pronto & ~visto               # ninguém mostra: preto e branco (transparente de verdade fica transparente)
    if i == 3 and caixas[k][2] < .02:      # fundo de peça no chão: nunca aparece e vazaria pelas quinas
        return Image.fromarray(cor, 'RGBA')
    fechar_bordas(cor, pronto)
    cor[falta] = (*media(vistas), 255)
    if falta.mean() > .5:
        borda = np.zeros_like(falta)
        borda[[0, -1], :] = borda[:, [0, -1]] = True
        cor[borda & falta] = (*TRACO, 255)
    return Image.fromarray(cor, 'RGBA')


_MEDIA = {}
def media(vistas):
    """Cor média do desenho (pixels opacos), um pouco mais escura: face que nenhum desenho mostra fica no tom da peça."""
    k = id(vistas)
    if k not in _MEDIA:
        a = np.concatenate([np.array(im).reshape(-1, 4) for im in vistas.values()])
        a = a[a[:, 3] >= 200][:, :3].astype(float)
        _MEDIA[k] = tuple(int(v) for v in (a.mean(0) * .8 if len(a) else np.array(CINZA)))
    return _MEDIA[k]


def fechar_bordas(cor, pronto, faixa=6):
    """O ajuste erra 1 ou 2 px no contorno: perto da borda da face, o vazio copia o vizinho. Vão no meio (ripas) fica aberto."""
    alt, larg = pronto.shape
    banda = np.zeros_like(pronto)
    banda[:faixa], banda[-faixa:], banda[:, :faixa], banda[:, -faixa:] = True, True, True, True
    cheio = pronto.copy()
    for _ in range(faixa):
        for eixo, passo in ((0, 1), (0, -1), (1, 1), (1, -1)):
            vizinho, cores = np.roll(cheio, passo, eixo), np.roll(cor, passo, eixo)
            borda = [slice(None), slice(None)]
            borda[eixo] = 0 if passo == 1 else -1
            vizinho[tuple(borda)] = False
            novo = banda & ~cheio & vizinho
            cor[novo] = cores[novo]
            cheio |= novo


# ---------- acabamento das juntas (12/12): peça encostada na vizinha (balcão com balcão, cama com criado) sem risco na emenda ----------
JUNTA = 3      # px da borda da face que repetem o de dentro quando a borda está no limite do ladrilho (o contorno escuro do desenho sai)
MARGEM = 2     # px de margem em volta de cada face no atlas, com a cor da borda (o filtro e o mipmap não puxam preto/transparente)

def _limite(e, n):
    """A coordenada e (x ou z) está na borda externa do grupo de n ladrilhos (centrado em 0)?"""
    return abs(abs(e) - n / 2) < .02

def juntas(img, b, i, pe=(1, 1)):
    """Repete a faixa de dentro na borda da face que encosta no ladrilho vizinho. Ordem das faces: +x -x +y -y +z -z."""
    x0, x1, y0, y1, z0, z1 = b
    nx, nz = pe
    a = np.array(img)
    if a.shape[0] <= 2 * JUNTA + 1 or a.shape[1] <= 2 * JUNTA + 1:
        return img
    # (coordenada da 1ª coluna, da última, n do eixo) ; linhas só no tampo/fundo (eixo z)
    col = {0: (z1, z0, nz), 1: (z0, z1, nz), 2: (x0, x1, nx), 3: (x0, x1, nx), 4: (x0, x1, nx), 5: (x1, x0, nx)}[i]
    lin = {2: (z0, z1), 3: (z1, z0)}.get(i)
    k = JUNTA
    if _limite(col[0], col[2]): a[:, :k] = a[:, k:k + 1]
    if _limite(col[1], col[2]): a[:, -k:] = a[:, -k - 1:-k]
    if lin and _limite(lin[0], nz): a[:k] = a[k:k + 1]
    if lin and _limite(lin[1], nz): a[-k:] = a[-k - 1:-k]
    return Image.fromarray(a, 'RGBA')

def empacotar(caixas, faces):
    """faces[k][i] (já com as juntas) → atlas de 512 px com MARGEM esticada em volta de cada face; UV = a face exata."""
    m = MARGEM
    todas = sorted(((f.height, k, i) for k, fs in enumerate(faces) for i, f in enumerate(fs)), reverse=True)
    x = y = linha = 0
    lugar = {}
    for _, k, i in todas:
        f = faces[k][i]
        if x + f.width + 2 * m > 512:
            x, y, linha = 0, y + linha, 0
        lugar[k, i] = (x + m, y + m)
        x, linha = x + f.width + 2 * m, max(linha, f.height + 2 * m)
    atlas = np.zeros((y + linha, 512, 4), np.uint8)
    for (k, i), (px, py) in lugar.items():
        f = np.array(faces[k][i])
        atlas[py - m:py + f.shape[0] + m, px - m:px + f.shape[1] + m] = np.pad(f, ((m, m), (m, m), (0, 0)), mode='edge')
    H = atlas.shape[0]
    saida = []
    for k, b in enumerate(caixas):
        uv = []
        for i in range(6):
            px, py = lugar[k, i]
            f = faces[k][i]
            uv.append([round(px / 512, 5), round(1 - (py + f.height) / H, 5), round((px + f.width) / 512, 5), round(1 - py / H, 5)])
        x0, x1, y0, y1, z0, z1 = (float(v) for v in b)
        saida.append([*[round(v, 4) for v in (x1 - x0, y1 - y0, z1 - z0, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)], uv])
    buf = io.BytesIO()
    Image.fromarray(atlas, 'RGBA').save(buf, 'PNG', optimize=True)
    return saida, 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()

def montar(caixas, vistas):
    faces = [[juntas(pintar(caixas, k, i, vistas), caixas[k], i, PE) for i in range(6)] for k in range(len(caixas))]
    return empacotar(caixas, faces)

def reacabar():
    """--reacabar: refaz só o atlas do moveis3d.json que já existe (juntas + margem), sem medir as peças de novo."""
    f = os.path.join(TILES, 'moveis3d.json')
    d = json.load(open(f, encoding='utf-8'))
    for nome, mo in d['modelos'].items():
        at = Image.open(io.BytesIO(base64.b64decode(mo['tex'].split(',', 1)[1]))).convert('RGBA')
        W, H = at.size
        caixas, faces = [], []
        for w, h, dd, cx, cy, cz, uv in mo['caixas']:
            b = [cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2, cz - dd / 2, cz + dd / 2]
            caixas.append(b)
            faces.append([juntas(at.crop((round(u0 * W), round((1 - v1) * H), round(u1 * W), round((1 - v0) * H))), b, i, tuple(mo.get('pe', (1, 1))))
                          for i, (u0, v0, u1, v1) in enumerate(uv)])
        mo['caixas'], mo['tex'] = empacotar(caixas, faces)
    with open(f, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(d, fh, separators=(',', ':'))
    print(len(d['modelos']), 'modelos com o atlas refeito;', os.path.getsize(f) // 1024, 'KB')


def vistas_de(lados):
    """Desenho de cada lado. Grupo de ladrilhos: as peças coladas numa tela só, como o jogo desenha, com a âncora no centro do grupo."""
    global OX, OY, TAM, PE
    if not any('@' in (n or '') for n in lados):
        OX, OY, TAM, PE = 64, 224, (128, 256), (1, 1)
        return {i: Image.open(os.path.join(TILES, n + '.png')).convert('RGBA') for i, n in enumerate(lados) if n}
    partes = [n and [(a, float(x), float(y)) for a, x, y in (p.split('@') for p in n.split('+'))] for n in lados]
    xs, ys = [p[1] for p in partes[0]], [p[2] for p in partes[0]]
    PE = (round(max(xs) - min(xs) + 1), round(max(ys) - min(ys) + 1))
    M = 64 * (max(PE) + 1)
    OX, OY, TAM = M, 224 + M // 2, (2 * M, 256 + M)
    vistas = {}
    for i, ps in enumerate(partes):
        if not ps:
            continue
        cx, cy = sum(p[1] for p in ps) / len(ps), sum(p[2] for p in ps) / len(ps)
        im = Image.new('RGBA', TAM, (0, 0, 0, 0))
        for a, x, y in sorted(ps, key=lambda p: p[1] + p[2]):   # de trás para a frente, como o jogo
            dx, dz = x - cx, y - cy
            im.alpha_composite(Image.open(os.path.join(TILES, a + '.png')).convert('RGBA'), (round(OX - 64 + (dx - dz) * 64), round(OY - 224 + (dx + dz) * 32)))
        vistas[i] = im
    return vistas


def main():
    giros = json.loads(open(os.path.join(TILES, 'giros.js'), encoding='utf-8').read().split('export default ')[1].rstrip().rstrip(';'))
    cat = json.load(open(os.path.join(PROJ, 'catalogo', 'catalogo.json'), encoding='utf-8'))['itens']
    moveis = [i['arquivo'].split('#')[1] for i in cat if i['categoria'] == 'movel' and 'orient.js#' in i['arquivo']]
    itens, modelos = {}, {}
    tipos, chaves_mv, familia, nomes = {}, {}, {}, {}
    # anotações do catálogo ([Forma 3D], [Face / desenho] Textura esticada): catalogo_central.py --ajustes3d
    f_aj = os.path.join(PROJ, 'catalogo', 'ajustes3d.json')
    ajustes = json.load(open(f_aj, encoding='utf-8')) if os.path.exists(f_aj) else {}
    velhos = set(moveis)   # itens antigos do catálogo (orient.js): sem família que encaixe, ficam com o formato de antes
    pedidas = sys.argv[sys.argv.index('--familia') + 1].split(',') if '--familia' in sys.argv else []
    if pedidas == ['todas']:
        pedidas = list(FAMILIAS)
    if pedidas:
        # famílias do jogo (moveis.js, peças de 1 ladrilho): lados [S, E, N, W] da definição
        mv = json.loads(re.sub(r'^//.*$', '', open(os.path.join(TILES, 'moveis.js'), encoding='utf-8').read(), flags=re.M).split('export default ')[1].rstrip().rstrip(';'))
        for k_mv, o in mv.items():
            n = o.get('n') or ''
            if o['tipo'] != 'movel':
                continue
            achou = next(((f, qual(n)) for f in pedidas for inc, exc, qual in [FAMILIAS[f]] if re.search(inc, n) and not (exc and re.search(exc, n))), None)
            if not achou:
                continue
            fam, tipo = achou
            simetrica = isinstance(tipo, list) and '*' in tipo
            if simetrica:
                tipo = [t for t in tipo if t != '*']
                tipo = tipo[0] if len(tipo) == 1 else tipo
            d = dict(o['d'])
            if '-' in d:   # desenho único (tapete, mesa redonda): igual dos 4 lados
                d = {k: d['-'] for k in 'SENW'} if simetrica else {'S': d['-']}
            if simetrica:   # o jogo só desenhou 2 lados: o oposto é o mesmo desenho
                d['S'] = d.get('S') or d.get('N'); d['N'] = d.get('N') or d.get('S')
                d['E'] = d.get('E') or d.get('W'); d['W'] = d.get('W') or d.get('E')
            vals = [d.get(k) for k in 'SENW']
            if not vals[0]:
                continue
            if all(v is None or isinstance(v, str) for v in vals):
                lados = vals
            elif isinstance(vals[0], list) and all(v is None or (isinstance(v, list) and len(v) == len(vals[0]) and all(len(q) == 3 for q in v)) for v in vals):
                lados = [v and '+'.join(f'{a}@{x}@{y}' for a, x, y in v) for v in vals]   # grupo: sprite@x@y
            else:
                continue
            if not all(os.path.exists(os.path.join(TILES, a.split('@')[0] + '.png')) for x in lados if x for a in x.split('+')) or lados[0] in tipos:
                continue
            for x in lados:
                if x:
                    giros[x] = lados
            tipos[lados[0]] = tipo
            nomes[lados[0]] = (n, fam)
            familia[lados[0]] = fam
            chaves_mv[lados[0]] = k_mv
            moveis.append(lados[0])
    da_familia = set()
    for t in dict.fromkeys(moveis):
        lados = giros.get(t) or [t, None, None, None]
        chave = next(n for n in lados if n)
        itens[t] = {'m': chave, 'base': lados.index(t)}
        if chave in modelos:
            continue
        vistas = vistas_de(lados)
        tipo = tipos.get(chave) or tipo_de(chave)
        aj = next((ajustes[a.split('@')[0]] for x in lados if x for a in x.split('+') if a.split('@')[0] in ajustes), {})
        if aj.get('tipo') in TIPOS:
            tipo = aj['tipo']
        elif aj.get('todos'):   # "formato errado" / "esticada" sem dizer qual: testa todos os formatos de chão
            tipo = list(dict.fromkeys((tipo if isinstance(tipo, list) else [tipo]) + TODOS))
        fixo = aj.get('medidas')
        if isinstance(tipo, list):   # vários formatos possíveis: fica o que melhor bate com os desenhos
            tipo, (caixas, nota) = max(((t_, ajustar(t_, vistas, fixo)) for t_ in tipo), key=lambda r: r[1][1])
        else:
            caixas, nota = ajustar(tipo, vistas, fixo)
        corte = .6 if tipo in ('chao', 'quadro', 'quadro_o') else .7 if str(tipo).startswith('molde_') else .8   # placa fina: o recorte do desenho (alfa) é que dá a forma
        if not aj and chave in nomes and str(tipo).startswith('molde_') and nota < corte:   # o molde não bate: formatos livres da família
            globals()['SEM_MOLDE'] = True
            livre = FAMILIAS[nomes[chave][1]][2](nomes[chave][0])
            globals()['SEM_MOLDE'] = False
            livre = [t_ for t_ in (livre if isinstance(livre, list) else [livre]) if t_ != '*']
            tipo, (caixas, nota) = max(((t_, ajustar(t_, vistas)) for t_ in livre), key=lambda r: r[1][1])
            corte = .8
        if aj:
            pass   # o Jose pediu esse formato/medida: fica, mesmo com o contorno abaixo do corte
        elif chave in tipos and nota < corte and t in velhos:
            tipo = tipo_de(chave)
            caixas, nota = ajustar(tipo, vistas)
        elif chave in tipos and nota < corte:   # contorno não bate (peça baixa, forma diferente): fica com a caixa projetada antiga
            print(f'{chave:36} {tipo:9} contorno={nota:.2f} FORA')
            del itens[t]
            continue
        c, tex = montar(caixas, vistas)
        # f = família (a Sandbox baixa um pacote por família); n = nota do contorno (0..1), aparece no Catálogo
        modelos[chave] = {'caixas': c, 'tex': tex, 'f': familia.get(chave, 'antigos'), 'n': round(float(nota), 2)}
        if PE != (1, 1):
            modelos[chave]['pe'] = PE   # ladrilhos do grupo; o modelo fica centrado no grupo
        if '@' in chave:
            itens.pop(t, None)
        # cada lado desenhado vira item (o 1º sprite do lado; c = centro do grupo a partir do ladrilho dele), e a chave do moveis.js
        k_mv = chaves_mv.get(chave)
        for base, x in enumerate(lados):
            if not x:
                continue
            ps = [q.split('@') for q in x.split('+')] if '@' in x else [[x, 0, 0]]
            for nome, x0, y0 in ps:
                if nome != ps[0][0] and nome != k_mv:
                    continue
                it = {'m': chave, 'base': base}
                if len(ps) > 1:
                    it['c'] = [round(sum(float(q[1]) for q in ps) / len(ps) - float(x0), 3), round(sum(float(q[2]) for q in ps) / len(ps) - float(y0), 3)]
                if nome not in da_familia or chave in tipos:
                    if nome not in da_familia:
                        itens[nome] = it
                    if chave in tipos:
                        da_familia.add(nome)
        print(f'{chave:36} {tipo:9} lados={len(vistas)} contorno={nota:.2f}')
    usados = {i['m'] for i in itens.values()}
    modelos = {m: v for m, v in modelos.items() if m in usados}
    saida = os.path.join(TILES, 'moveis3d.json')
    pecas_rua(itens, modelos)
    if '--atualizar' in sys.argv:   # refaz só as famílias pedidas; o resto do arquivo fica como está
        velho = json.load(open(saida, encoding='utf-8'))
        fica = {m: v for m, v in velho['modelos'].items() if v.get('f') not in pedidas + ['rua', 'veg3d']}
        novos = {m: v for m, v in modelos.items() if v.get('f') in pedidas + ['rua', 'veg3d']}
        itens = {**{t: i for t, i in velho['itens'].items() if i['m'] in fica}, **{t: i for t, i in itens.items() if i['m'] in novos}}
        modelos = {**fica, **novos}
    with open(saida, 'w', encoding='utf-8', newline='\n') as f:
        json.dump({'itens': itens, 'modelos': modelos}, f, separators=(',', ':'))
    print(f'{len(itens)} móveis, {len(modelos)} modelos, {os.path.getsize(saida) // 1024} KB')
    # Sandbox: altura que cada móvel ocupa [de, até] (um armário de parede divide o ladrilho com o balcão; fogão e geladeira, não)
    # e a nota do contorno (3º número): o Catálogo marca para revisão abaixo de 0,8
    faixa = {m: [round(min(c[4] - c[1] / 2 for c in v['caixas']), 2), round(max(c[4] + c[1] / 2 for c in v['caixas']), 2), v['n']] for m, v in modelos.items()}
    with open(os.path.join(PROJ, '..', 'plataforma', 'app', 'src', 'sandbox', 'faixas.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump({t: faixa[i['m']] for t, i in sorted(itens.items())}, f, separators=(',', ':'))


# ---------- peças de rua e de fazenda que entram na Sandbox como objeto.* (Jose, 16/12: "criar em 3D usando as texturas do jogo") ----------
# Não há malha no jogo (são só desenho): caixas no formato da peça com o desenho de cada lado, como os móveis (família 'rua').
def _redondo(cx, cz, r, y0, y1):
    '''Seção redonda em 3 caixas cruzadas.'''
    return [[cx - r, cx + r, y0, y1, cz - .42 * r, cz + .42 * r], [cx - .42 * r, cx + .42 * r, y0, y1, cz - r, cz + r],
            [cx - .76 * r, cx + .76 * r, y0, y1, cz - .76 * r, cz + .76 * r]]

def rua_cone(p):
    '''Cone de trânsito: placa quadrada e 6 fatias cada vez mais finas.'''
    b, h, r0, r1, cx, cz = p['b'], p['h'], p['r0'], p['r1'], p['cx'], p['cz']
    n, y0 = 6, .045
    c = [[cx - b, cx + b, 0, y0, cz - b, cz + b]]
    for i in range(n):
        c += _redondo(cx, cz, r0 + (r1 - r0) * i / (n - 1), y0 + (h - y0) * i / n, y0 + (h - y0) * (i + 1) / n)
    return c

def rua_barril(p):
    '''Balizador listrado: placa quadrada, corpo redondo e aro em cima.'''
    b, h, r, cx, cz = p['b'], p['h'], p['r0'], p['cx'], p['cz']
    return [[cx - b, cx + b, 0, .05, cz - b, cz + b]] + _redondo(cx, cz, r, .05, h - .05) + _redondo(cx, cz, r * 1.12, h - .05, h)

def rua_barreira(p):
    '''Barreira de concreto: pé largo, chanfro e parede fina.'''
    c, f, h, cz, cx = p['c'], p['f'], p['h'], p['cz'], p['cx']
    return [[cx - c / 2, cx + c / 2, y0, y1, cz - d / 2, cz + d / 2] for y0, y1, d in ((0, .13 * h, f), (.13 * h, .27 * h, .68 * f), (.27 * h, h, .36 * f))]

def rua_bueiro(p):
    '''Tampa de bueiro: placa rente ao chão; o recorte do desenho dá o círculo.'''
    r, cx, cz = p['r0'], p['cx'], p['cz']
    return [[cx - r, cx + r, 0, .012, cz - r, cz + r]]

def _correio(p, lado):
    '''Caixa de correio de poste: mourão, corpo, topo abaulado e bandeirinha num dos lados.'''
    a, c, y, h, cx, cz = p['a'], p['c'], p['y'], p['h'], p['cx'], p['cz']
    fx = cx + lado * (a / 2 + .012)
    return [[cx - .022, cx + .022, 0, y, cz - .022, cz + .022],
            [cx - a / 2, cx + a / 2, y, y + .7 * h, cz - c / 2, cz + c / 2], [cx - .38 * a, cx + .38 * a, y + .7 * h, y + h, cz - c / 2, cz + c / 2],
            [fx - .012, fx + .012, y + .45 * h, y + 1.25 * h, cz - .1 * c, cz + .12 * c]]

def rua_correio_e(p): return _correio(p, -1)
def rua_correio_d(p): return _correio(p, 1)

def rua_correio_azul(p):
    '''Caixa de coleta: 4 pés, corpo e tampa em arco (de lado).'''
    a, c, hp, h, cx, cz = p['a'], p['c'], p['hp'], p['h'], p['cx'], p['cz']
    x0, x1, z0, z1, l = cx - a / 2, cx + a / 2, cz - c / 2, cz + c / 2, .05
    pes = [[x, x + l, 0, hp, z, z + l] for x in (x0, x1 - l) for z in (z0, z1 - l)]
    y = h - .16
    topo = [[x0, x1, y + .05 * i, y + .05 * (i + 1), cz - c / 2 * f, cz + c / 2 * f] for i, f in enumerate((.94, .78))]
    return pes + [[x0, x1, hp, y, z0, z1]] + topo + [[x0, x1, y + .1, h, cz - c * .24, cz + c * .24]]

def rua_cocho(p):
    '''Cocho cheio (2 ladrilhos): 4 pés, fundo, 4 tábuas e o conteúdo do jogo por dentro.'''
    c, d, y, h, cx, cz = p['c'], p['f'], p['y'], p['h'], p['cx'], p['cz']
    x0, x1, z0, z1, l, t = cx - c / 2, cx + c / 2, cz - d / 2, cz + d / 2, .08, .045
    pes = [[x, x + l, 0, y, z, z + l] for x in (x0 + .06, x1 - l - .06) for z in (z0 + .01, z1 - l - .01)]
    return pes + [[x0, x1, y, y + t, z0, z1], [x0, x1, y + t, h, z0, z0 + t], [x0, x1, y + t, h, z1 - t, z1],
                  [x0, x0 + t, y + t, h, z0 + t, z1 - t], [x1 - t, x1, y + t, h, z0 + t, z1 - t],
                  [x0 + t, x1 - t, y + t, h - .035, z0 + t, z1 - t]]

_C = {'cx': (0, -.35, .35), 'cz': (0, -.35, .35)}
TIPOS_RUA = {
    'rua_cone': (rua_cone, {'b': (.18, .12, .25), 'h': (.55, .35, .8), 'r0': (.1, .06, .18), 'r1': (.04, .02, .07), **_C}),
    'rua_barril': (rua_barril, {'b': (.22, .15, .3), 'h': (.9, .6, 1.2), 'r0': (.11, .07, .18), **_C}),
    'rua_barreira': (rua_barreira, {'c': (.95, .7, 1.05), 'f': (.34, .2, .55), 'h': (.6, .4, .9), **_C}),
    'rua_bueiro': (rua_bueiro, {'r0': (.46, .46, .46), **_C}),
    'rua_correio_e': (rua_correio_e, {'a': (.17, .1, .3), 'c': (.32, .2, .5), 'y': (.65, .45, .9), 'h': (.2, .12, .3), **_C}),
    'rua_correio_d': (rua_correio_d, {'a': (.17, .1, .3), 'c': (.32, .2, .5), 'y': (.65, .45, .9), 'h': (.2, .12, .3), **_C}),
    'rua_correio_azul': (rua_correio_azul, {'a': (.42, .3, .65), 'c': (.4, .3, .65), 'hp': (.13, .06, .25), 'h': (.95, .7, 1.3), **_C}),
    'rua_cocho': (rua_cocho, {'c': (1.5, 1.1, 1.95), 'f': (.5, .3, .75), 'y': (.16, .08, .3), 'h': (.36, .25, .55), **_C}),
}
TIPOS.update(TIPOS_RUA)

def _cocho(agua):
    A, F = 'location_farm_accesories_01_', lambda n: f'farm_01_{n + (32 if agua else 0)}'
    s = f'{A}6@0@0+{F(30)}@0@0+{A}7@1@0+{F(31)}@1@0'
    e = f'{A}5@0@0+{F(29)}@0@0+{A}4@0@1+{F(28)}@0@1'
    return [s, e, s, e]

_D = lambda n: f'street_decoration_01_{n}'
# modelo -> (formatos, lados [S, E, N, W], nomes em itens na ordem dos lados; None = o próprio sprite)
PECAS_RUA = {
    'rua_cone': (['rua_cone'], [_D(26)] * 4, None),
    'rua_barril': (['rua_barril'], [_D(27)] * 4, None),
    'rua_bueiro': (['rua_bueiro'], [_D(15)] * 4, None),
    'rua_barreira': (['rua_barreira'], [_D(28), _D(29), _D(28), _D(29)], None),
    'rua_correio': (['rua_correio_e', 'rua_correio_d'], [_D(19), _D(18), _D(21), _D(20)], None),
    'rua_correio_azul': (['rua_correio_azul'], [_D(8), _D(9), _D(10), _D(11)], None),
    'rua_cocho_comida': (['rua_cocho'], _cocho(False), ['cocho_comida']),
    'rua_cocho_agua': (['rua_cocho'], _cocho(True), ['cocho_agua']),
}


# ---------- arbustos grandes e tocos do jogo em 3D (Jose, 16/12: "criar um modelo base e aplicar a textura"; família 'veg3d') ----------
def veg_sebe(p):
    '''Cerca viva: base quadrada, corpo reto e topo levemente recuado.'''
    w, d, h, cx, cz = p['w'], p['d'], p['h'], p['cx'], p['cz']
    return [[cx - w / 2, cx + w / 2, 0, h - .06, cz - d / 2, cz + d / 2], [cx - w / 2 + .04, cx + w / 2 - .04, h - .06, h, cz - d / 2 + .04, cz + d / 2 - .04]]

def veg_copa(p):
    '''Arbusto podado (cone ou redondo): 7 fatias com o raio indo da base (r0) ao meio (rm) e ao topo (r1).'''
    h, r0, rm, r1, cx, cz = p['h'], p['r0'], p['rm'], p['r1'], p['cx'], p['cz']
    c, n = [], 7
    for i in range(n):
        a = i / (n - 1)
        r = r0 + (rm - r0) * a * 2 if a < .5 else rm + (r1 - rm) * (a - .5) * 2
        c += _redondo(cx, cz, r, h * i / n, h * (i + 1) / n)
    return c

def veg_toco(p):
    '''Toco: raízes abertas no pé, tronco e o corte em cima.'''
    h, r0, r1, cx, cz = p['h'], p['r0'], p['r1'], p['cx'], p['cz']
    return (_redondo(cx, cz, r0, 0, .14 * h) + _redondo(cx, cz, (r0 + r1) / 2, .14 * h, .34 * h)
            + _redondo(cx, cz, r1 * 1.08, .34 * h, .62 * h) + _redondo(cx, cz, r1, .62 * h, h))

TIPOS_VEG = {
    'veg_sebe': (veg_sebe, {'w': (.85, .6, 1.05), 'd': (.85, .6, 1.05), 'h': (1.0, .4, 1.8), **_C}),
    'veg_copa': (veg_copa, {'h': (.9, .35, 1.7), 'r0': (.22, .1, .45), 'rm': (.24, .1, .45), 'r1': (.06, .02, .3), **_C}),
    'veg_toco': (veg_toco, {'h': (.4, .1, .9), 'r0': (.3, .04, .55), 'r1': (.15, .025, .3), **_C}),
}
TIPOS.update(TIPOS_VEG)

def pecas_veg():
    '''sprite -> molde. Arbustos grandes de f_bushes_2 e vegetation_ornamental_01 e todos os tocos do grupo "tocos" do vegetacao.js.'''
    B, O = 'f_bushes_2_', 'vegetation_ornamental_01_'
    saida = {B + str(n): 'veg_sebe' for n in (*range(0, 8), *range(10, 18), *range(20, 24))}
    saida.update({B + str(n): 'veg_copa' for n in (8, 9, 18, 19)})
    saida.update({O + str(n): 'veg_sebe' for n in (*range(0, 8), *range(10, 14))})
    saida.update({O + str(n): 'veg_copa' for n in (8, 9)})
    txt = open(os.path.join(TILES, 'vegetacao.js'), encoding='utf-8').read()
    tocos = json.loads(txt[txt.index('{'):txt.rindex('}') + 1])['grupos']['tocos']['sprites']
    saida.update({n: 'veg_toco' for n, _ in tocos})
    cheio = lambda n: os.path.exists(os.path.join(TILES, n + '.png')) and (np.array(Image.open(os.path.join(TILES, n + '.png')).convert('RGBA'))[..., 3] >= 200).sum() > 100
    return {n: f for n, f in saida.items() if cheio(n)}   # desenho vazio no jogo fica de fora

def _com_neve(caixas, vistas):
    '''Toco na neve: o monte de neve do desenho vira uma placa no chão (só os pixels claros).'''
    a = np.array(vistas[0])
    claro = (a[..., 3] >= 200) & (a[..., :3].astype(int).sum(-1) > 540)
    if claro.sum() < 300:
        return None
    neve = a.copy(); neve[~claro] = 0
    placa = [[-.5, .5, 0, .008, -.5, .5]]
    faces = []
    for i in range(6):
        origem, eu, ev, _ = face(placa[0], i)
        larg, alt = (max(3, round(float(np.linalg.norm(e)) * DENS)) for e in (eu, ev))
        if i != 2:
            faces.append(Image.new('RGBA', (larg, alt), (0, 0, 0, 0))); continue
        u, v = (np.arange(larg) + .5) / larg, 1 - (np.arange(alt) + .5) / alt
        q = tela(np.array(origem) + u[None, :, None] * eu + v[:, None, None] * ev)
        faces.append(Image.fromarray(neve[np.clip(q[..., 1].astype(int), 0, a.shape[0] - 1), np.clip(q[..., 0].astype(int), 0, a.shape[1] - 1)], 'RGBA'))
    return placa, faces

def _alinhar(caixas, vistas):
    '''Os lados de trás vêm deslocados no ladrilho (barreira na borda, mourão do correio): encaixa cada desenho no modelo antes de pintar.'''
    saida = {}
    for lado, im in vistas.items():
        s, a = contorno(caixas, lado), np.array(im)
        o = a[..., 3] >= 200
        nota = lambda d: (s & np.roll(o, d, (1, 0))).sum() / max(1, (s | np.roll(o, d, (1, 0))).sum())
        dx, dy = max(((x, y) for x in range(-48, 49, 3) for y in range(-32, 33, 3)), key=nota) if lado else (0, 0)
        if lado:
            dx, dy = max(((dx + x, dy + y) for x in range(-2, 3) for y in range(-2, 3)), key=nota)
        saida[lado] = Image.fromarray(np.roll(a, (dy, dx), (0, 1)), 'RGBA')
    return saida

def _chato(caixas, vistas):
    '''Peça de chão (bueiro): só o tampo, com o recorte do próprio desenho (sem fechar borda nem pintar os lados).'''
    a = np.array(vistas[0])
    def pintada(i):
        origem, eu, ev, _ = face(caixas[0], i)
        larg, alt = (max(3, round(float(np.linalg.norm(e)) * DENS)) for e in (eu, ev))
        if i != 2:
            return Image.new('RGBA', (larg, alt), (0, 0, 0, 0))
        u, v = (np.arange(larg) + .5) / larg, 1 - (np.arange(alt) + .5) / alt
        t = tela(np.array(origem) + u[None, :, None] * eu + v[:, None, None] * ev)
        cor = a[np.clip(t[..., 1].astype(int), 0, a.shape[0] - 1), np.clip(t[..., 0].astype(int), 0, a.shape[1] - 1)]
        cor[cor[..., 3] < 200] = 0
        return Image.fromarray(cor, 'RGBA')
    return empacotar(caixas, [[pintada(i) for i in range(6)]])

# ---------- peças de rua redondas, placas e fogueira (23/12, anotações do Jose: "adapte o objeto para 3D") ----------
def rua_hidrante(p):
    '''Hidrante: base larga, corpo redondo, colar, cúpula e as 3 saídas.'''
    h, r, cx, cz = p['h'], p['r0'], p['cx'], p['cz']
    c = _redondo(cx, cz, r * 1.5, 0, .05 * h) + _redondo(cx, cz, r, .05 * h, .62 * h) + _redondo(cx, cz, r * 1.25, .62 * h, .68 * h) + _redondo(cx, cz, r * .95, .68 * h, .84 * h) + _redondo(cx, cz, r * .4, .84 * h, h)
    b, y0, y1 = r * 1.45, .38 * h, .56 * h
    return c + [[cx - b, cx + b, y0, y1, cz - .35 * r, cz + .35 * r], [cx - .35 * r, cx + .35 * r, y0, y1, cz, cz + b]]

def rua_poste(p):
    '''Poste de rua: pé largo, fuste fino, colar e globo (fatias redondas).'''
    h, r, rg, cx, cz = p['h'], p['r0'], p['r1'], p['cx'], p['cz']
    y = h - 2 * rg
    c = _redondo(cx, cz, r * 2.2, 0, .05) + _redondo(cx, cz, r * 1.5, .05, .3) + _redondo(cx, cz, r, .3, y - .16) + _redondo(cx, cz, r * 1.3, y - .16, y)
    for i in range(6):
        a, b = y + 2 * rg * i / 6, y + 2 * rg * (i + 1) / 6
        c += _redondo(cx, cz, max(.02, (rg * rg - ((a + b) / 2 - y - rg) ** 2) ** .5), a, b)
    return c

def rua_placa(p):
    '''Placa de trânsito: haste e chapa fina virada para o sul; o recorte do desenho dá o octógono ou o losango.'''
    y, l, h, cx, cz = p['y'], p['l'], p['h'], p['cx'], p['cz']
    return [[cx - .02, cx + .02, 0, y + h * .5, cz - .045, cz - .012], [cx - l / 2, cx + l / 2, y, y + h, cz - .012, cz + .012]]

def rua_fogueira(p):
    '''Fogueira: 12 pedras em roda e a lenha baixa no meio (a chama é a do fogo do jogo, por cima).'''
    r, h, d, cx, cz = p['r0'], p['h'], p['d'], p['cx'], p['cz']
    c = [[cx - r * .8, cx + r * .8, 0, .02, cz - r * .8, cz + r * .8]]
    for i in range(12):
        x, z, k = cx + r * math.cos(math.pi * i / 6), cz + r * math.sin(math.pi * i / 6), .9 + .2 * (i * 7 % 5) / 4
        c.append([x - d * k, x + d * k, 0, h * k, z - d * k, z + d * k])
    q = r * .5
    return c + [[cx - q, cx + q, .02, h * .75, cz - .05, cz + .05], [cx - .05, cx + .05, .02, h * .95, cz - q, cz + q]]

TIPOS_RUA2 = {
    'rua_hidrante': (rua_hidrante, {'h': (.7, .45, 1), 'r0': (.12, .07, .2), **_C}),
    'rua_poste': (rua_poste, {'h': (2.4, 1.9, 2.8), 'r0': (.05, .03, .09), 'r1': (.13, .08, .2), **_C}),
    'rua_placa': (rua_placa, {'y': (1.15, .8, 1.6), 'l': (.5, .3, .9), 'h': (.5, .3, .9), **_C}),
    'rua_fogueira': (rua_fogueira, {'r0': (.33, .22, .42), 'h': (.12, .07, .2), 'd': (.08, .05, .12), **_C}),
}
TIPOS.update(TIPOS_RUA2)
PECAS_RUA.update({
    # 23/12: um desenho só no jogo de cada peça; redonda = o mesmo lado em volta
    'rua_hidrante': (['rua_hidrante'], [_D(12)] * 4, None),
    'rua_poste': (['rua_poste'], ['lighting_outdoor_01_1'] * 4, None),
    'rua_placa_pare': (['rua_placa'], [_D(0)] * 4, None),
    'rua_placa_curva': (['rua_placa'], ['street_roadsigns_01_9'] * 4, None),
    'rua_fogueira': (['rua_fogueira'], ['camping_01_5'] * 4, None),
    'rua_fogueira_apagada': (['rua_fogueira'], ['camping_01_6'] * 4, None),
})

def _placa(caixas, vistas):
    '''Placa de trânsito: haste com o cinza do desenho e chapa recortada pelo próprio desenho (frente pintada, verso liso de metal).'''
    a = np.array(vistas[0])
    haste, c = caixas
    c = [c[0] - .1, c[1] + .1, c[2] - .1, c[3] + .1, c[4], c[5]]   # folga: quem dá a forma é o recorte
    caixas = [haste, c]
    x0, y0 = tela(np.array([[(haste[0] + haste[1]) / 2, .2, (haste[4] + haste[5]) / 2]]))[0][:2]
    perto = a[int(y0) - 30:int(y0) + 10, int(x0) - 5:int(x0) + 6].reshape(-1, 4)
    metal = np.array([*np.median(perto[perto[:, 3] >= 200][:, :3], axis=0), 255], np.uint8)
    def pintada(k, i):
        origem, eu, ev, normal = face(caixas[k], i)
        larg, alt = (max(3, round(float(np.linalg.norm(e)) * DENS)) for e in (eu, ev))
        liso = np.tile(metal, (alt, larg, 1))
        if k == 0:
            return Image.fromarray(liso, 'RGBA')
        if abs(normal[2]) < .5:
            return Image.new('RGBA', (larg, alt), (0, 0, 0, 0))
        u, v = (np.arange(larg) + .5) / larg, 1 - (np.arange(alt) + .5) / alt
        p = np.array(origem) + u[None, :, None] * eu + v[:, None, None] * ev
        p[..., 2] = caixas[k][5]   # o verso usa o mesmo recorte da frente
        t = tela(p)
        cor = a[np.clip(t[..., 1].astype(int), 0, a.shape[0] - 1), np.clip(t[..., 0].astype(int), 0, a.shape[1] - 1)]
        fora = cor[..., 3] < 200
        cor = liso if normal[2] < 0 else cor
        cor[fora] = 0
        return Image.fromarray(cor, 'RGBA')
    return empacotar(caixas, [[pintada(k, i) for i in range(6)] for k in range(len(caixas))])

# ---------- galinheiro (23/12): 2 x 2 ladrilhos, o desenho do jogo só tem a frente com a porta; as costas saem dele sem a porta ----------
def rua_galinheiro(p):
    '''Galinheiro: 4 pés, corpo de tábua e telhado de duas águas em degraus finos (cumeeira ao longo de z).'''
    a, c, y0, y1, h, o, cx, cz = (p[k] for k in ('a', 'c', 'y0', 'y1', 'h', 'o', 'cx', 'cz'))
    x0, x1, z0, z1, l, n = cx - a / 2, cx + a / 2, cz - c / 2, cz + c / 2, .14, 14
    pes = [[x, x + l, 0, y0, z, z + l] for x in (x0, x1 - l) for z in (z0, z1 - l)]
    empena, telha = [], []
    for i in range(n):
        ya, yb, k = y1 + (h - y1) * i / n, y1 + (h - y1) * (i + 1) / n, 1 - i / n
        empena.append([cx - a / 2 * k, cx + a / 2 * k, ya, yb, z0, z1])
        e, d = (a / 2 + o) * k, max(.05, (a / 2 + o) / n * 1.6)
        telha += [[cx + e - d, cx + e, ya, yb + .035, z0 - o, z1 + o], [cx - e, cx - e + d, ya, yb + .035, z0 - o, z1 + o]]
    return pes + [[x0, x1, y0, y1, z0, z1]] + empena + telha
TIPOS['rua_galinheiro'] = (rua_galinheiro, {'a': (1.7, 1.2, 1.95), 'c': (1.8, 1.3, 2), 'y0': (.12, .05, .25), 'y1': (.85, .5, 1.3), 'h': (1.5, 1, 2.1), 'o': (.08, 0, .2), 'cx': (0, -.35, .35), 'cz': (0, -.35, .35)})
_G = '+'.join(f'location_farm_accesories_01_{n}@{x}@{y}' for n, x, y in ((41, 0, 0), (43, 1, 0), (50, 0, 1), (42, 1, 1), (46, 0, 1), (47, 1, 1)))
PECAS_RUA['rua_galinheiro'] = (['rua_galinheiro'], [_G, None, _G, None], ['galinheiro'])

def _sem_porta(im):
    '''Tapa a porta com as tábuas da ponta da mesma parede (as costas do galinheiro).'''
    a = np.array(im); b = a.copy()
    for x in range(108, 169):
        s = 85 + (x - 85) % 22
        for y in range(round(212 + (x - 115) * .5), round(303 + (x - 83) * .5)):
            q = round(y - (x - s) * .5)
            if a[q, s, 3] >= 200:
                b[y, x] = a[q, s]
    return Image.fromarray(b, 'RGBA')

def _galinheiro(caixas, vistas):
    '''A água oeste do telhado quase não aparece no desenho: é a leste espelhada.'''
    faces = [[juntas(pintar(caixas, k, i, vistas), caixas[k], i, PE) for i in range(6)] for k in range(len(caixas))]
    vira = lambda f: f.transpose(Image.FLIP_LEFT_RIGHT)
    for k in range(19, len(caixas), 2):   # depois dos 4 pés, do corpo e das 14 fatias da empena: pares (leste, oeste)
        e = faces[k]
        faces[k + 1] = [vira(e[1]), vira(e[0]), vira(e[2]), vira(e[3]), vira(e[4]), vira(e[5])]
    return empacotar(caixas, faces)

def pecas_rua(itens, modelos, so=None):
    for m, (formatos, lados, nomes) in PECAS_RUA.items():
        if so and m not in so:
            continue
        vistas = vistas_de(lados)
        if m == 'rua_galinheiro':
            vistas[2] = _sem_porta(vistas[2])
        tipo, (caixas, _) = max(((t_, ajustar(t_, {0: vistas[0]})) for t_ in formatos), key=lambda r: r[1][1])   # forma pelo lado S
        for _ in range(2):   # alinha os outros lados e mede de novo com os 4
            certas = _alinhar(caixas, vistas)
            tipo, (caixas, nota) = max(((t_, ajustar(t_, certas)) for t_ in formatos), key=lambda r: r[1][1])
        vistas = _alinhar(caixas, vistas)
        c, tex = _chato(caixas, vistas) if m == 'rua_bueiro' else _placa(caixas, vistas) if m.startswith('rua_placa') else _galinheiro(caixas, vistas) if m == 'rua_galinheiro' else montar(caixas, vistas)
        modelos[m] = {'caixas': c, 'tex': tex, 'f': 'rua', 'n': round(float(nota), 2)}
        if PE != (1, 1):
            modelos[m]['pe'] = PE
        for base, n in enumerate(nomes or lados):
            itens.setdefault(n, {'m': m, 'base': base})
        print(f'{m:36} {tipo:16} contorno={nota:.2f}')
    if so:
        return
    notas = []
    for sprite, tipo in pecas_veg().items():   # um desenho só: vale para os 4 lados (base quadrada / redonda)
        vistas = vistas_de([sprite] * 4)
        global OX, OY, TAM   # desenho JUMBO (toco grande): tela maior, âncora no meio e a 32 px de baixo, como o tiles.js
        TAM = vistas[0].size
        OX, OY = TAM[0] // 2, TAM[1] - 32
        caixas, _ = ajustar(tipo, {0: vistas[0]})
        notas.append(_)
        faces = [[juntas(pintar(caixas, k, i, vistas), caixas[k], i, PE) for i in range(6)] for k in range(len(caixas))]
        neve = _com_neve(caixas, vistas) if tipo == 'veg_toco' else None
        if neve:
            caixas, faces = caixas + neve[0], faces + [neve[1]]
        c, tex = empacotar(caixas, faces)
        modelos['veg_' + sprite] = {'caixas': c, 'tex': tex, 'f': 'veg3d', 'n': round(float(_), 2)}
        itens.setdefault(sprite, {'m': 'veg_' + sprite, 'base': 0})
    print(f'{len(notas)} arbustos e tocos, contorno médio {np.mean(notas):.2f} (menor {min(notas):.2f})')

def pecas():
    '''--pecas: refaz só as peças de rua no moveis3d.json que já existe. --so nome,nome: só esses modelos (segundos), o resto fica igual.'''
    f = os.path.join(TILES, 'moveis3d.json')
    d = json.load(open(f, encoding='utf-8'))
    if '--so' in sys.argv:
        so = sys.argv[sys.argv.index('--so') + 1].split(',')
        d['itens'] = {k: v for k, v in d['itens'].items() if v['m'] not in so}
        pecas_rua(d['itens'], d['modelos'], so)
        with open(f, 'w', encoding='utf-8', newline='\n') as fh:
            json.dump(d, fh, separators=(',', ':'))
        return
    d['itens'] = {k: v for k, v in d['itens'].items() if d['modelos'][v['m']].get('f') not in ('rua', 'veg3d')}
    d['modelos'] = {k: v for k, v in d['modelos'].items() if v.get('f') not in ('rua', 'veg3d')}
    pecas_rua(d['itens'], d['modelos'])
    with open(f, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(d, fh, separators=(',', ':'))
    print(f"{len(d['itens'])} itens, {len(d['modelos'])} modelos, {os.path.getsize(f) // 1024} KB")


if __name__ == '__main__':
    reacabar() if '--reacabar' in sys.argv else pecas() if '--pecas' in sys.argv else main()
