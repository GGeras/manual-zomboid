#!/usr/bin/env python3
"""add_porta_dupla.py — moldura de porta DUPLA (2 ladrilhos, sem pilar no meio) com o tijolo de uma parede do jogo.
O jogo só tem as metades de porta dupla (DoubleDoor1/2) nos conjuntos walls_exterior_house_05..13; para a parede de
tijolo (walls_exterior_house_01) a peça sai do próprio desenho: parede cheia N (_5) menos o vão das duas folhas.
Uso (de projeto/): python pipeline/pz/add_porta_dupla.py
Saída: assets/tiles/walls_exterior_house_01_dd1.png (metade oeste) e _dd2.png (leste)."""
import os
from PIL import Image

T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'tiles')
CHEIA, VAO = 'walls_exterior_house_01_5', 'walls_exterior_house_01_15'
FOLHA = .783   # largura de cada folha 3D (porta_casa_e/d): as duas se encontram na divisa dos ladrilhos


def fim(col, x):
    """última linha opaca da coluna x (pé da parede)."""
    return max(y for y in range(col.height) if col.getpixel((x, y))[3] > 40)


if __name__ == '__main__':
    cheia = Image.open(os.path.join(T, CHEIA + '.png')).convert('RGBA')
    vao = Image.open(os.path.join(T, VAO + '.png')).convert('RGBA')
    # altura do vão do jogo, medida no meio do ladrilho: do pé da parede até o 1º pixel opaco acima dele
    x = 92; pe = fim(cheia, x); y = pe - 3
    while y > 0 and vao.getpixel((x, y))[3] <= 40: y -= 1
    alto = pe - y
    for lado, (u0, u1) in (('dd1', (1 - FOLHA, 1.2)), ('dd2', (-.2, FOLHA))):
        im = cheia.copy(); px = im.load()
        for x in range(im.width):
            u = (x - 60) / 64.0
            if not (u0 <= u <= u1): continue
            base = 195 + u * 32   # pé da parede N na coluna (projeção do jogo, 2:1)
            for y in range(im.height):
                if y > base - alto: px[x, y] = (0, 0, 0, 0)
                elif y > base - alto - 5 and px[x, y][3]:   # batente: a borda de cima do vão escurecida, como no desenho do jogo
                    r, g, b, a = px[x, y]; px[x, y] = (int(r * .62), int(g * .62), int(b * .62), a)
        im.save(os.path.join(T, 'walls_exterior_house_01_%s.png' % lado))
        print(lado, 'vao', alto, 'px')
