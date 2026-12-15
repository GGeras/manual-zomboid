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
TODOS = [t for t in TIPOS if t not in ('chao', 'quadro', 'quadro_o', 'tv', 'aereo', 'aereo_o', 'micro', 'pia')]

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
    'lavanderia': (r'Washing Machine|Clothing Dryer|Washer Dryer|Dishwasher', None, lambda n: 'caixa'),
    'fogoes': (r'Oven$', None, lambda n: 'fogao'),
    'microondas': (r'Microwave', None, lambda n: 'micro'),
    'armarios': (r'Wardrobe|File Cabinet|China Cabinet|Locker|Dresser', r'Wall', lambda n: molde(n) or 'caixa'),
    'estantes': (r'Shelves|Shelf', r'Wall|Corner', lambda n: ['caixa', 'prateleira']),
    'banheiro': (r'Toilet', r'Hanging', lambda n: 'vaso'),
    'cantos': (r'Corner Counter$', r'Display|Glass|Floating|Bank|Theater', lambda n: ['canto_e', 'canto_d']),
    'camas': (r'Bed$', r'Bunk', lambda n: molde(n) or ['cama', 'cama2', 'caixa']),
    'escrivaninhas': (r'Desk$', r'\bL2? Desk', lambda n: ['caixa', 'mesa_inteira']),
    # simétricas (*): o lado que falta no jogo é o desenho do lado oposto (mesa, tapete)
    'mesas': (r'Table$', r'Pool|Hockey|Foosball|Craps|Poker|Roulette|Blackjack|Ping|Picnic|Display|Massage|Operating|Surgical', lambda n: molde(n) or ['mesa_inteira', 'mesa_redonda', 'caixa', '*']),
    'assentos': (r'Chair$|Couch$|Sofa$|Bench$|Stool$|Ottoman$|Loveseat$|Armchair$', r'Wheelchair|Office|Electric|Dentist', lambda n: molde(n) or ['cadeira', 'poltrona', 'banqueta', 'banqueta_c', 'caixa']),
    'pias': (r'Sink$', r'Hanging', lambda n: 'pia'),
    'tapetes': (r'Rug$|Hide$', None, lambda n: ['chao', '*']),
    'quadros': (r'Painting|Poster|Mirror|Picture|Photo', r'Large Mirror', lambda n: ['quadro', 'quadro_o']),
}

# nome no jogo → molde (vence o formato da família)
MOLDES = [(r'(Comfy|Rattan|Lazy|Light Blue|Yellow Modern) (Chair|Couch)$', 'molde_poltrona'),
          (r'^(Fancy White|Black Fancy) Chair$', 'molde_espaldar'),
          (r'^Victorian \d Chair$', 'molde_victoriana'),
          (r'(Dinner|Wooden|Simple|Grey) Chair$', 'molde_cadeira'),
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
    if '--atualizar' in sys.argv:   # refaz só as famílias pedidas; o resto do arquivo fica como está
        velho = json.load(open(saida, encoding='utf-8'))
        fica = {m: v for m, v in velho['modelos'].items() if v.get('f') not in pedidas}
        novos = {m: v for m, v in modelos.items() if v.get('f') in pedidas}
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


if __name__ == '__main__':
    reacabar() if '--reacabar' in sys.argv else main()
