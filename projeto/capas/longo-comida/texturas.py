"""Texturas em alta da capa (mesmo item, mesma malha e mesmo desenho do jogo, sem os blocos): python capas/longo-comida/texturas.py
A partir da textura original (64/128 px em assets/pz/itens/Food.js) gera tex/pote.png (folhas nítidas e brilho de vidro) e
tex/repolho_podre.png (manchas marrons e mofo por cima do repolho podre do jogo)."""
import re, io, base64, math, random, os
from PIL import Image, ImageDraw, ImageFilter, ImageChops
AQUI = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.join(AQUI, '..', '..'); S = 1024
FOOD = open(os.path.join(PROJ, 'assets', 'pz', 'itens', 'Food.js'), encoding='utf8').read()

def original(n):
    b = re.search('"' + n + '"\\s*:\\s*"data:image/png;base64,([^"]+)"', FOOD).group(1)
    return Image.open(io.BytesIO(base64.b64decode(b))).convert('RGB')

def ruido(cel, seed):
    r = random.Random(seed); im = Image.new('L', (cel, cel)); im.putdata([r.randrange(256) for _ in range(cel * cel)])
    return im.resize((S, S), Image.BICUBIC)

def folha(d, x, y, ang, comp, larg, cor, veio):
    pts, a, b = [], math.cos(ang), math.sin(ang); curva = random.uniform(-.45, .45) * comp
    lado = lambda s: [(x + a * comp * (t - .5) - b * (curva * math.sin(math.pi * t) + s * larg * math.sin(math.pi * t) ** .7),
                       y + b * comp * (t - .5) + a * (curva * math.sin(math.pi * t) + s * larg * math.sin(math.pi * t) ** .7)) for t in [i / 14 for i in range(15)]]
    pts = lado(1) + lado(-1)[::-1]
    d.polygon(pts, fill=cor, outline=tuple(int(c * .55) for c in cor))
    d.line(lado(0), fill=veio, width=max(3, int(larg * .16)), joint='curve')

def pote():
    o = original('jarfoodcabbage_ground'); random.seed(11)
    base = o.resize((S, S), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
    # conteúdo: repolho picado desenhado folha a folha, na faixa de baixo da textura (a mesma do item)
    y0 = 432; cont = Image.new('RGB', (S, S), (52, 74, 30)); d = ImageDraw.Draw(cont)
    cores = [(96, 134, 44), (128, 168, 60), (166, 198, 86), (196, 218, 118), (222, 234, 160), (110, 150, 52)]
    for i in range(430):
        x, y = random.uniform(-20, S + 20), random.uniform(y0 + 25, S - 20); k = i / 430
        cor = random.choice(cores[:3] if k < .4 else cores); folha(d, x, y, random.uniform(0, math.pi), random.uniform(90, 190), random.uniform(16, 38), cor, (238, 244, 198))
    sombra = Image.new('L', (S, S), 255); ds = ImageDraw.Draw(sombra)
    for y in range(y0, S):
        t = (y - y0) / (S - y0); ds.line([(0, y), (S, y)], fill=int(255 - 120 * max(0, .16 - t) / .16 - 110 * max(0, t - .82) / .18))
    cont = ImageChops.multiply(cont, Image.merge('RGB', [sombra] * 3))
    base.paste(cont.crop((0, y0, S, S)), (0, y0))
    # tampa (metal dourado) e a faixa rosqueada, nítidas
    d = ImageDraw.Draw(base)
    d.rectangle([0, 0, 511, y0 - 1], fill=(196, 160, 88)); d.ellipse([70, 66, 442, 366], outline=(250, 232, 178), width=18); d.ellipse([100, 92, 412, 340], outline=(150, 118, 58), width=8)
    d.rectangle([512, 0, S, 223], fill=(236, 240, 236)); d.rectangle([512, 224, S, y0 - 1], fill=(206, 170, 96))
    for x in range(530, S, 34): d.rounded_rectangle([x, 250, x + 16, 326], 7, fill=(128, 100, 50))
    d.rectangle([512, 352, S, 372], fill=(250, 232, 178)); d.rectangle([512, 398, S, 416], fill=(150, 118, 58))
    # vidro: borda clara em cima e embaixo, e reflexos verticais
    d.rectangle([0, y0, S, y0 + 22], fill=(214, 236, 226)); d.rectangle([0, S - 26, S, S], fill=(150, 180, 160))
    luz = Image.new('L', (S, S), 0); dl = ImageDraw.Draw(luz)
    for x in range(40, S, 256): dl.rounded_rectangle([x, y0 + 40, x + 26, S - 70], 13, fill=170); dl.rounded_rectangle([x + 44, y0 + 90, x + 54, S - 200], 5, fill=130)
    base = Image.composite(Image.new('RGB', (S, S), (255, 255, 250)), base, luz.filter(ImageFilter.GaussianBlur(4)))
    base.save(os.path.join(AQUI, 'tex', 'pote.png'))

def podre():
    o = original('cabbage_groundrotten'); random.seed(5)
    liso = o.resize((S, S), Image.BICUBIC).filter(ImageFilter.UnsharpMask(radius=5, percent=140, threshold=2))
    veios = liso.convert('L').point(lambda v: 255 if v > 212 else 0).filter(ImageFilter.GaussianBlur(1.5))   # as nervuras do próprio jogo
    b = ImageChops.multiply(liso, Image.new('RGB', (S, S), (170, 176, 100)))
    def mancha(cel, seed, limiar, cor, forca=1.0, borda=2):
        nonlocal b
        m = ImageChops.add(ruido(cel, seed), ruido(cel * 4, seed + 50), 2.0).point(lambda v: 255 if v > limiar else 0).filter(ImageFilter.GaussianBlur(borda))
        b = Image.composite(Image.new('RGB', (S, S), cor), b, m.point(lambda v: int(v * forca)))
    mancha(8, 3, 138, (112, 76, 20), .88, 7)     # podridão marrom larga
    mancha(11, 8, 156, (54, 34, 8), .92, 6)      # miolo escuro
    b = Image.composite(Image.new('RGB', (S, S), (176, 168, 96)), b, veios.point(lambda v: int(v * .6)))
    mancha(26, 21, 188, (22, 17, 6), .9, 2)      # pintas pretas
    # mofo: poucas placas felpudas cinza-esverdeadas, sem miolo claro (flor não)
    camada = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(camada)
    for _ in range(17):
        x, y, r = random.uniform(0, S), random.uniform(0, S), random.uniform(34, 80)
        for _ in range(520):
            a, q = random.uniform(0, 6.3), abs(random.gauss(0, r * .5)); px, py, pr = x + math.cos(a) * q, y + math.sin(a) * q * .75, random.uniform(2, 6)
            v = random.randrange(-34, 34); d.ellipse([px - pr, py - pr, px + pr, py + pr], fill=(150 + v, 172 + v, 142 + v, 150))
    b.paste(camada, (0, 0), camada)
    b.save(os.path.join(AQUI, 'tex', 'repolho_podre.png'))

pote(); podre(); print('ok')
