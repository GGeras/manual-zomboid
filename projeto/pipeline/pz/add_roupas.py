#!/usr/bin/env python3
"""add_roupas.py — roupas e acessórios ORIGINAIS do jogo (media/clothing/clothingItems/*.xml -> m_MaleModel em models_X/Static ou Skinned
+ textureChoices/m_BaseTextures em media/textures) para o catálogo, como objeto.roupa_<item> (lote assets/pz/itens/Roupa.js).
A malha fica na pose de molde do corpo (sem o personagem), centrada e apoiada no chão. Roupa só de textura (sem malha própria) fica fora.
Uso (de projeto/): python pipeline/pz/add_roupas.py ["<...>/ProjectZomboid/media"] [--refazer]"""
import os, re
from lote3d import ESC_PERSONAGEM, Lote, ler_x, ler_fbx, args
import add_itens
# revisão 14/12 (Jose: relógio "as alças viraram um bloco inteiro"): a malha do ClothingItem é o relógio fechado em volta do pulso; solto, o jogo
# desenha o WorldStaticModel do item (WorldItems/WatchClassic, DigitalWatch: pulseira aberta). Relógio usa essa malha + textura, na escala do add_itens.
SOLTO = re.compile(r'^WristWatch_')

def modelo_solto(media):
    """item -> WorldStaticModel (scripts/generated/items), só dos SOLTO."""
    out = {}
    pasta = os.path.join(media, 'scripts', 'generated', 'items')
    for f in os.listdir(pasta):
        for n, b in re.findall(r'\bitem\s+(\w+)\s*\{(.*?)\n    \}', open(os.path.join(pasta, f), encoding='utf8', errors='ignore').read(), re.S):
            w = re.search(r'WorldStaticModel\s*=\s*(\w+)', b)
            if SOLTO.match(n) and w: out[n] = w.group(1)
    return out

def poe_solto(L, media, it, mod, MS):
    mesh, tx, sc = MS[mod]; png = add_itens.textura(media, tx, mesh); d = add_itens.carrega(media, mesh)
    if not png or not d: L.falhas.append(('roupa_' + it.lower(), 'sem malha/textura solta')); return
    if d.pop('zup', False): d['pos'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['pos'])]; d['nrm'] = [-v if i % 3 == 0 else v for i, v in enumerate(d['nrm'])]
    L.poe('Roupa', 'roupa_' + it.lower(), it, d, png, add_itens.fator(media, mesh, sc))

if __name__ == '__main__':
    media, refazer = args(); L = Lote(refazer); pasta = os.path.join(media, 'clothing', 'clothingItems')
    SOL, MS = modelo_solto(media), add_itens.modelos(media)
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
        if it in SOL:
            poe_solto(L, media, it, SOL[it], MS); continue
        L.tenta('Roupa', 'roupa_' + it.lower(), it, (lambda p=p: ler_x(p) if p.lower().endswith('.x') else ler_fbx(p)), png, ESC_PERSONAGEM)
    L.salva()
