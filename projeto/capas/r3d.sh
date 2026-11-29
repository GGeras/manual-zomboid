#!/bin/bash
# r3d.sh NN -> capas/r3d/NN.png (recorte com alfa, render 2x) + capas/meta/NN.txt (cabeças)
C="$(cd "$(dirname "$0")" && pwd)"; cd "$C/.."; mkdir -p "$C/r3d" "$C/meta"
for b in 0 1; do PZ_CHROME=${PZ_CHROME:-$HOME/.cache/motionmaxxing-chrome} node pipeline/shot.mjs "capa3d.html?c=$1&bg=$b" "$C/r3d/$1_$b.png" 1080 1920 2>&1 | grep HEADS | head -1 > "$C/meta/$1.txt.tmp" || true; [ -s "$C/meta/$1.txt.tmp" ] && mv "$C/meta/$1.txt.tmp" "$C/meta/$1.txt"; rm -f "$C/meta/$1.txt.tmp"; done
python3 - "$1" "$C" <<'PY'
import sys, numpy as np; from PIL import Image
e, C = sys.argv[1], sys.argv[2]; d = C + '/r3d/'
b=np.asarray(Image.open(d+e+'_0.png').convert('RGB')).astype(float); w=np.asarray(Image.open(d+e+'_1.png').convert('RGB')).astype(float)
a=np.clip(1-(w-b).mean(2)/255,0,1); c=np.clip(np.where(a[...,None]>1e-3, b/np.maximum(a[...,None],1e-3), 0),0,255)
im=Image.fromarray(np.dstack([c,a*255]).astype('uint8'),'RGBA'); print(e, im.getbbox()); im.save(d+e+'.png')
PY
