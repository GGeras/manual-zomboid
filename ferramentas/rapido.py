#!/usr/bin/env python3
"""Portões baratos, juntos, para acertar a cena SEM placa de vídeo (nuvem). Klistro, 29/12: separar o que é CPU do que é GPU.

Uso, da raiz:  python ferramentas/rapido.py NN
Roda saltos, cena, carga e casa (contas e raios, quase sem desenho; medido no EP70 na nuvem: 10 a 25 s cada). Não aprova nada: antes da prévia o revisar.py continua valendo,
no PC com placa (tela, quadro, luz, vivo e teste 0,8 desenham quadro a quadro).
"""
import os, sys, subprocess, time
from concurrent.futures import ThreadPoolExecutor

PORTOES = ['saltos', 'cena_portoes', 'carga', 'casa']
nn = sys.argv[1]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import severidade as SV
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'projeto'))


def roda(p):
    t = time.time()
    r = subprocess.run(['node', f'pipeline/{p}.mjs', nn], capture_output=True, text=True, encoding='utf-8', errors='replace')
    return p, r.returncode, r.stdout + r.stderr, time.time() - t


if __name__ == '__main__':
    ini, ruim = time.time(), 0
    with ThreadPoolExecutor(max(1, min(4, (os.cpu_count() or 2) - 1))) as ex:
        for p, cod, txt, s in ex.map(roda, PORTOES):
            todos = [l for l in txt.splitlines() if l.startswith('ERRO')]
            erros = [l for l in todos if SV.barra(l)]   # o resto é aviso (severidade.py)
            ruim += bool(erros or (cod and not todos))
            print(f'===== {p}: {len(erros)} erro(s), {len(todos) - len(erros)} aviso(s), {s:.0f} s')
            saida = '\n'.join(todos) if todos else (txt[-600:] if cod else '')
            print(saida, end='\n' if saida else '')
    print(f'rápido: {time.time() - ini:.0f} s (parcial: não vale como revisão)')
    sys.exit(1 if ruim else 0)
