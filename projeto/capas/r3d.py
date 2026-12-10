"""r3d.py NN — mesmo que r3d.sh, mas roda no Windows (cmd/.bat): capas/r3d/NN.png (recorte com alfa, 1080x1920) + capas/meta/NN.txt
Usa PZ_CHROME do ambiente (o .bat já define). Rodar dentro de projeto/."""
import os, sys, subprocess, numpy as np
from PIL import Image
e = sys.argv[1]; C = os.path.dirname(os.path.abspath(__file__)); os.makedirs(f'{C}/r3d', exist_ok=True); os.makedirs(f'{C}/meta', exist_ok=True)
for b in (0, 1):
    out = subprocess.run(['node', 'pipeline/shot.mjs', f'capa3d.html?c={e}&bg={b}', f'{C}/r3d/{e}_{b}.png', '1080', '1920'], capture_output=True, text=True).stdout
    heads = [l for l in out.splitlines() if 'HEADS' in l]
    if heads: open(f'{C}/meta/{e}.txt', 'w').write(heads[0] + '\n')
b = np.asarray(Image.open(f'{C}/r3d/{e}_0.png').convert('RGB')).astype(float); w = np.asarray(Image.open(f'{C}/r3d/{e}_1.png').convert('RGB')).astype(float)
a = np.clip(1 - (w - b).mean(2) / 255, 0, 1); c = np.clip(np.where(a[..., None] > 1e-3, b / np.maximum(a[..., None], 1e-3), 0), 0, 255)
im = Image.fromarray(np.dstack([c, a * 255]).astype('uint8'), 'RGBA'); print(e, im.getbbox()); im.save(f'{C}/r3d/{e}.png')
