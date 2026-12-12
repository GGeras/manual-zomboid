#!/usr/bin/env python3
"""add_manequins.py — manequins ORIGINAIS do jogo (media/scripts/generated/mannequins.txt: model + texture; o model vem de
models_characters.txt / animations_meshes.txt -> models_X/Skinned/<malha>.x) para o catálogo, como objeto.manequim_<model>_<textura>
(lote assets/pz/itens/Manequim.js). Uma entrada por par malha+textura (as poses do jogo ficam para o PZ, aqui é a pose de molde).
Uso (de projeto/): python pipeline/pz/add_manequins.py ["<...>/ProjectZomboid/media"] [--refazer]"""
import os, re
from lote3d import ESC_PERSONAGEM, Lote, ler_x, args

if __name__ == '__main__':
    media, refazer = args(); L = Lote(refazer); g = os.path.join(media, 'scripts', 'generated')
    malha = {}
    for f in ('models_characters.txt', 'animations_meshes.txt'):
        t = open(os.path.join(g, f), encoding='utf8', errors='ignore').read()
        for n, b in re.findall(r'\b(?:model|animationsMesh)\s+(\w+)\s*\{(.*?)\}', t, re.S):
            m = re.search(r'(?:mesh|meshFile)\s*=\s*([^,\s]+)', b)
            if m: malha.setdefault(n, m.group(1))
    t = open(os.path.join(g, 'mannequins.txt'), encoding='utf8', errors='ignore').read(); feitos = set()
    for n, b in re.findall(r'\bmannequin\s+(\w+)\s*\{(.*?)\}', t, re.S):
        mo = re.search(r'model\s*=\s*(\w+)', b); tx = re.search(r'texture\s*=\s*([^,\s]+)', b)
        if not mo or not tx or (mo.group(1), tx.group(1)) in feitos: continue
        feitos.add((mo.group(1), tx.group(1))); me = malha.get(mo.group(1))
        if not me: L.falhas.append((n, 'model sem malha: ' + mo.group(1))); continue
        p = os.path.join(media, 'models_X', me + '.x'); png = next((q for q in (os.path.join(media, 'textures', tx.group(1) + '.png'), os.path.join(media, 'textures', 'Body', tx.group(1) + '.png')) if os.path.exists(q)), None)
        L.tenta('Manequim', ('manequim_%s_%s' % (mo.group(1), tx.group(1))).lower(), '%s (%s)' % (mo.group(1), tx.group(1)), lambda p=p: ler_x(p), png, ESC_PERSONAGEM)
    L.salva()
