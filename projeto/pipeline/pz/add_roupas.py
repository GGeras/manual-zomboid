#!/usr/bin/env python3
"""add_roupas.py — roupas e acessórios ORIGINAIS do jogo (media/clothing/clothingItems/*.xml -> m_MaleModel em models_X/Static ou Skinned
+ textureChoices/m_BaseTextures em media/textures) para o catálogo, como objeto.roupa_<item> (lote assets/pz/itens/Roupa.js).
A malha fica na pose de molde do corpo (sem o personagem), centrada e apoiada no chão. Roupa só de textura (sem malha própria) fica fora.
Uso (de projeto/): python pipeline/pz/add_roupas.py ["<...>/ProjectZomboid/media"] [--refazer]"""
import os, re
from lote3d import ESC_PERSONAGEM, Lote, ler_x, ler_fbx, args

if __name__ == '__main__':
    media, refazer = args(); L = Lote(refazer); pasta = os.path.join(media, 'clothing', 'clothingItems')
    for f in sorted(os.listdir(pasta)):
        if not f.endswith('.xml'): continue
        t = open(os.path.join(pasta, f), encoding='utf-8-sig', errors='ignore').read()
        m = re.search(r'<m_MaleModel>([^<]+)<', t) or re.search(r'<m_FemaleModel>([^<]+)<', t)
        if not m: continue
        rel = m.group(1).strip().replace('\\', '/'); rel = rel[6:] if rel.lower().startswith('media/') else rel
        p = os.path.join(media, rel)
        if not os.path.splitext(p)[1]: p = next((p + e for e in ('.x', '.X', '.fbx') if os.path.exists(p + e)), p)
        if not os.path.exists(p): continue
        png = next((os.path.join(media, 'textures', c.strip().replace('\\', '/') + '.png') for c in re.findall(r'<(?:textureChoices|m_BaseTextures)>([^<]+)<', t)
                    if os.path.exists(os.path.join(media, 'textures', c.strip().replace('\\', '/') + '.png'))), None)
        it = f[:-4]
        L.tenta('Roupa', 'roupa_' + it.lower(), it, (lambda p=p: ler_x(p) if p.lower().endswith('.x') else ler_fbx(p)), png, ESC_PERSONAGEM)
    L.salva()
