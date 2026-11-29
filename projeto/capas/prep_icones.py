"""prep_icones.py Item_X Mood_Y ... -> capas/ic/<nome>.png"""
import sys, os
from PIL import Image
C = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(C, '..', 'assets')
for n in sys.argv[1:]:
    if n.startswith(('Mood_', 'Status_')):
        bg = Image.open(f'{A}/moodles/_Moodles_BGsolid.png').convert('RGBA'); fg = Image.open(f'{A}/moodles/{n}.png').convert('RGBA').resize(bg.size)
        bg.alpha_composite(fg); bg.save(f'{C}/ic/{n}.png')
    else:
        im = Image.open(f'{A}/items/{n}.png').convert('RGBA'); im = im.crop(im.getbbox()); im.resize((im.width * 12, im.height * 12), Image.NEAREST).save(f'{C}/ic/{n}.png')
    print('ok', n)
