#!/usr/bin/env python3
"""pzmesh_txt.py — lê as malhas em texto do jogo (media/models/*.txt, cabeçalho '# Project Zomboid Mesh').

Formato (ex.: Vehicles_Wheel.txt, a roda dos veículos):
  '# Vertex Stride Data:' lista os elementos de cada vértice (VertexArray, NormalArray, TextureCoordArray, ...), um por linha no buffer;
  '# Vertex Count:' n; '# Vertex Buffer:' n blocos (uma linha por elemento); '# Number of Faces:' m; '# Face Data:' m linhas 'a, b, c'.
Uso: from pzmesh_txt import ler; m = ler(caminho) -> {'pos': [[x,y,z]], 'nrm': [[x,y,z]], 'uv': [[u,v]], 'tri': [[a,b,c]]}
     python pipeline/pz/pzmesh_txt.py <arquivo.txt>   (mostra contagens e extensão)"""
import re, sys


def ler(caminho):
    linhas = [l.strip() for l in open(caminho, encoding='latin1').read().splitlines()]
    assert linhas[0].startswith('# Project Zomboid Mesh'), caminho
    sec = {}
    atual = None
    for l in linhas[1:]:
        if l.startswith('# ('):   # legenda dos campos ('# (Int) Offset'), não é seção
            continue
        if l.startswith('#'):
            atual = l.lstrip('# ').rstrip(':'); sec[atual] = []
        elif l and atual:
            sec[atual].append(l)
    # elementos do vértice: pares (offset, tipo) em 'Vertex Stride Data'
    dados = sec['Vertex Stride Data']
    tipos = [dados[i + 1] for i in range(0, len(dados) - 1, 2) if re.match(r'^-?\d+$', dados[i])]
    n = int(sec['Vertex Count'][0]); buf = sec['Vertex Buffer']; k = len(tipos)
    assert len(buf) == n * k, (caminho, len(buf), n, k)
    num = lambda s: [float(x) for x in s.split(',')]
    out = {'pos': [], 'nrm': [], 'uv': []}
    for i in range(n):
        for j, t in enumerate(tipos):
            v = num(buf[i * k + j])
            if t == 'VertexArray': out['pos'].append(v)
            elif t == 'NormalArray': out['nrm'].append(v)
            elif t == 'TextureCoordArray': out['uv'].append(v)
    out['tri'] = [[int(x) for x in f.split(',')] for f in sec['Face Data']]
    assert len(out['tri']) == int(sec['Number of Faces'][0])
    return out


if __name__ == '__main__':
    for p in sys.argv[1:]:
        m = ler(p)
        xs = list(zip(*m['pos']))
        print(p, 'vértices', len(m['pos']), 'faces', len(m['tri']), 'ext', [round(max(c) - min(c), 4) for c in xs])
