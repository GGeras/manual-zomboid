"""arvores3d.py — árvore em "molde de caixas" (Bruno, 15/12): tronco + copa em caixas, pintadas com o desenho do jogo.
Só bordo (redmaple) e azevinho (americanholly); as outras espécies seguem nas placas cruzadas (vegetacao.js cruzadas()).
O jogo não tem malha de árvore (é sprite): o mesmo desenho nos 4 lados mede e pinta as caixas (moveis3d.py: ajustar/montar).
  bordo    -> molde_arvore_caixas  (tronco fino, copa larga + topo 70%)
  azevinho -> molde_pinheiro_caixas (tronco curto, cone em 3 degraus)
Silhueta fechada (alfa >= 40, MaxFilter(21) + MinFilter(21)) e pintada sobre a cor média x 0,6: copa sem buracos.
Variantes: e_redmapleJUMBOXX?L_1_N (só copa: sem os galhos sem folha _0/_6, a neve nos galhos _1/_7 e os tocos _12.._16) e
e_americanhollyJUMBOXX?L_1_N (0/6 copa, 1/7 neve). Face de baixo da copa: cor média escurecida (sem traço).
Saída: assets/tiles/arvores3d.json = { itens: {sprite: {m, base}}, modelos: {sprite: {caixas, tex, n}} } (formato do moveis3d.json).
Uso (pasta projeto): python pipeline/pz/arvores3d.py
"""
import json, os, re, sys

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import moveis3d as M  # noqa: E402

T = .25   # tronco: largura fixa (ladrilhos)

def molde_arvore_caixas(p):
    x0, x1, z0, z1 = M._base(p); k = p['k']; cx, cz = p['cx'], p['cz']; w, d = x1 - x0, z1 - z0
    return [[cx - T/2, cx + T/2, 0, .45 * k, cz - T/2, cz + T/2], [x0, x1, .3 * k, .86 * k, z0, z1],
            [cx - .35 * w, cx + .35 * w, .86 * k, k, cz - .35 * d, cz + .35 * d]]

def molde_pinheiro_caixas(p):
    x0, x1, z0, z1 = M._base(p); k = p['k']; cx, cz = p['cx'], p['cz']; w, d = x1 - x0, z1 - z0
    c = lambda f, y0, y1: [cx - f * w / 2, cx + f * w / 2, y0 * k, y1 * k, cz - f * d / 2, cz + f * d / 2]
    return [[cx - T/2, cx + T/2, 0, .2 * k, cz - T/2, cz + T/2], c(1, .12, .45), c(.68, .45, .74), c(.36, .74, 1)]

MED_ARV = {'w': (3, 1, 5.2), 'd': (3, 1, 5.2), 'cx': (0, -.3, .3), 'cz': (0, -.3, .3), 'k': (8, 3, 10)}
M.TIPOS['molde_arvore_caixas'] = (molde_arvore_caixas, MED_ARV)
M.TIPOS['molde_pinheiro_caixas'] = (molde_pinheiro_caixas, MED_ARV)
ESPECIES = {'redmaple': 'molde_arvore_caixas', 'americanholly': 'molde_pinheiro_caixas'}
FORA = {'redmaple': {0, 1, 6, 7, 12, 13, 14, 15, 16}, 'americanholly': {12, 13, 14, 15, 16}}


def cheio(im, r=21):
    """Silhueta fechada: copa sem buracos para medir e para pintar a caixa."""
    a = im.getchannel('A').point(lambda v: 255 if v >= 40 else 0)
    return a.filter(ImageFilter.MaxFilter(r)).filter(ImageFilter.MinFilter(r))


def modelo(spr, tipo):
    im = Image.open(os.path.join(M.TILES, spr + '.png')).convert('RGBA')
    # quadro do desenho, âncora no pé (largura/2, altura - 32): XL = 320, 736, (640, 768)
    M.OX, M.OY, M.TAM, M.PE = im.width // 2, im.height - 32, im.size, (1, 1)
    sil = cheio(im)
    medir = im.copy(); medir.putalpha(sil)
    px = np.array(im); op = px[px[..., 3] >= 200][:, :3].astype(float)
    fundo = Image.new('RGBA', im.size, tuple(int(v) for v in op.mean(0) * .6) + (255,)); fundo.putalpha(sil)
    pintado = Image.alpha_composite(fundo, im)
    caixas, nota = M.ajustar(tipo, {i: medir for i in range(4)})
    vistas = {i: pintado for i in range(4)}
    M.TRACO = M.media(vistas)   # face que nenhum desenho mostra (baixo da copa): só a cor média escurecida, sem o traço dos móveis
    c, tex = M.montar(caixas, vistas)
    return {'caixas': c, 'tex': tex, 'n': round(nota, 3)}


def main():
    itens, modelos = {}, {}
    for esp, tipo in ESPECIES.items():
        for f in sorted(os.listdir(M.TILES)):
            m = re.fullmatch(rf'(e_{esp}JUMBOXX?L_1_(\d+))\.png', f)
            if not m or int(m.group(2)) in FORA[esp]:
                continue
            spr = m.group(1)
            modelos[spr] = modelo(spr, tipo)
            itens[spr] = {'m': spr, 'base': 0}
            print(spr, tipo, 'contorno', modelos[spr]['n'], flush=True)
    saida = os.path.join(M.TILES, 'arvores3d.json')
    with open(saida, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump({'itens': itens, 'modelos': modelos}, fh, separators=(',', ':'))
    print(len(modelos), 'árvores em', saida, os.path.getsize(saida) // 1024, 'KB')


if __name__ == '__main__':
    main()
