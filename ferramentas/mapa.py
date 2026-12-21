#!/usr/bin/env python3
"""Indice de um arquivo de codigo, para ler so o trecho necessario (economia de token).
Uso:  python ferramentas/mapa.py projeto/cenarios.js            linha e assinatura de cada definicao
      python ferramentas/mapa.py projeto/cenarios.js fazenda    so o bloco dessa definicao (ou das que contem o nome)
Definicao = function/class/const-funcao/metodo de objeto ate 4 espacos de recuo (.js, .mjs) ou def/class (.py)."""
import re, sys

JS = re.compile(r'^(?P<i> {0,4})(?:export\s+)?(?:default\s+)?(?:(?:async\s+)?function\*?\s+(?P<a>[\w$]+)|class\s+(?P<b>[\w$]+)'
                r'|(?:const|let|var)\s+(?P<c>[\w$]+)\s*=\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>|[\w$]+\s*=>)'
                r'|(?P<d>[\w$]+)\s*:\s*(?:async\s*)?(?:function\b|\([^)]*\)\s*=>)'
                r'|(?:async\s+)?(?P<e>(?!if\b|for\b|while\b|switch\b|catch\b)[\w$]+)\s*\([^)]*\)\s*\{)')
PY = re.compile(r'^(?P<i> {0,4})(?:async\s+)?(?:def|class)\s+(?P<a>\w+)')

def defs(linhas, rx):
    for n, l in enumerate(linhas):
        m = rx.match(l)
        if m: yield n, len(m['i']), next(v for k, v in m.groupdict().items() if k != 'i' and v)

def fim(linhas, n, recuo):
    for k in range(n + 1, len(linhas)):
        l = linhas[k]
        if l.strip() and len(l) - len(l.lstrip(' ')) <= recuo:
            return k + 1 if l.lstrip()[:1] in '})]' else k
    return len(linhas)

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    sys.stdout.reconfigure(encoding='utf-8')
    arq, alvo = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else None)
    linhas = open(arq, encoding='utf-8').read().split('\n')
    ds = list(defs(linhas, PY if arq.endswith('.py') else JS))
    if not alvo:
        for n, r, nome in ds: print(f'{n + 1:5} {linhas[n].strip()[:110]}')
        return
    achou = [d for d in ds if d[2] == alvo] or [d for d in ds if alvo.lower() in d[2].lower()]
    if not achou: sys.exit(f'"{alvo}" nao achado em {arq}; rode sem o nome para ver o indice')
    for n, r, nome in achou:
        f = fim(linhas, n, r)
        print(f'--- {arq}:{n + 1}-{f} ({nome})')
        print('\n'.join(linhas[n:f]))

if __name__ == '__main__': main()
