#!/usr/bin/env python3
"""ui_folha.py — prévia do catálogo de uma família de peças da interface do jogo (assets/ui-jogo, add_ui.py): folha 1080 de largura
com as peças originais lado a lado sobre fundo escuro, cada uma com o nome do arquivo. Sem navegador e sem GPU.
Uso (de projeto/): python pipeline/pz/ui_folha.py <familia> <saida.jpg>"""
import sys, os, json
from PIL import Image, ImageDraw, ImageFont

PROJ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
W, CEL, ROT, MAXH = 1080, 120, 16, 6000


def main(fam, dst):
    idx = json.load(open(os.path.join(PROJ, 'assets', 'ui-jogo', '_index.json'), encoding='utf8'))['familias'][fam]
    itens = [i for i in idx['itens'] if os.path.exists(os.path.join(PROJ, i['arquivo']))]
    cols = W // CEL; lin = -(-len(itens) // cols); topo = 56
    H = min(MAXH, topo + lin * (CEL + ROT))
    img = Image.new('RGB', (W, H), '#1e2226'); d = ImageDraw.Draw(img)
    try: fn, ft = ImageFont.truetype('arial.ttf', 11), ImageFont.truetype('arialbd.ttf', 24)
    except OSError: fn = ft = ImageFont.load_default()
    d.text((12, 14), ('%s (%d peças)' % (idx['nome'], len(itens)))[:70], fill='#e8e8e8', font=ft)
    for k, it in enumerate(itens):
        x, y = (k % cols) * CEL, topo + (k // cols) * (CEL + ROT)
        if y + CEL > H: break
        try: p = Image.open(os.path.join(PROJ, it['arquivo'])).convert('RGBA')
        except Exception: continue
        p.thumbnail((CEL - 12, CEL - 12), Image.NEAREST if max(p.size) < 48 else Image.LANCZOS)
        if max(p.size) < 48: p = p.resize((p.width * 2, p.height * 2), Image.NEAREST)
        img.paste(p, (x + (CEL - p.width) // 2, y + (CEL - p.height) // 2), p)
        d.text((x + 4, y + CEL), it['id'].split('.', 1)[-1][:18], fill='#9aa4ae', font=fn)
    img.save(dst, quality=88)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
