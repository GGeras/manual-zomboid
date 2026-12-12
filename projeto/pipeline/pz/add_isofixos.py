#!/usr/bin/env python3
"""add_isofixos.py — objetos 3D ORIGINAIS do jogo em models_X/IsoObject que o add_portas.py não cobre (rampas, escadas, cortina-porta,
portas avulsas), lidos do script do jogo (media/scripts/generated/models_isoobject.txt: mesh = IsoObject/<arq>|<nó>, texture).
Saem no catálogo como objeto.iso_<model> (lote assets/pz/itens/IsoObjeto.js). Cada model do script vira um item (ex.: cada degrau).
Uso (de projeto/): python pipeline/pz/add_isofixos.py ["<...>/ProjectZomboid/media"] [--refazer]"""
import os, re, sys
from lote3d import Lote, ler_fbx, ler_glb, args
sys.path.insert(0, os.path.dirname(__file__)); import add_portas as AP

if __name__ == '__main__':
    media, refazer = args(); L = Lote(refazer)
    cobertos = {a for a, _ in AP.PORTAS.values()} | {'fixtures_doors_fences_01_%d' % n for n in AP.CERCAS} | {a for a, _ in AP.OBJETOS.values()}
    t = open(os.path.join(media, 'scripts', 'generated', 'models_isoobject.txt'), encoding='utf8', errors='ignore').read()
    for nome, b in re.findall(r'\bmodel\s+(\w+)\s*\{(.*?)\}', t, re.S):
        m = re.search(r'mesh\s*=\s*IsoObject/([^,|\s]+)(?:\|([^,\s]+))?', b); tx = re.search(r'texture\s*=\s*([^,\s]+)', b)
        if not m or not tx: continue
        arq, no = m.group(1), m.group(2)
        if arq in cobertos or arq.endswith('_open'): continue
        base = os.path.join(media, 'models_X', 'IsoObject', arq); png = os.path.join(media, 'textures', tx.group(1) + '.png')
        if os.path.exists(base + '.glb'): car = lambda base=base, no=no: ler_glb(base + '.glb', no)
        elif os.path.exists(base + '.fbx'): car = lambda base=base, no=no: ler_fbx(base + '.fbx', no)
        else: continue
        L.tenta('IsoObjeto', 'iso_' + nome.lower(), nome, car, png)
    L.salva()
