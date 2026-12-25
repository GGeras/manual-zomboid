#!/usr/bin/env python3
"""Qual cenário usar para o nicho/uso do vídeo (regra CLAUDE.md 12). Só biblioteca padrão.

  python ferramentas/cenario_para.py "Forja e metal"     # cenários marcados para esse nicho
  python ferramentas/cenario_para.py --lista              # todos os nichos e cenários
Saída 0 = há cenário adaptado. Saída 2 = SEM cenário adaptado: PERGUNTAR AO JOSE antes de criar rascunhos
(ele marca os nichos de cada cenário na Central, em Mapas; depois `python plataforma/scripts/catalogo_central.py --nichos`).
Dados: canal/cenarios-nichos.json (gerado da Central).
"""
import json, sys, unicodedata
from pathlib import Path

try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
ARQ = Path(__file__).resolve().parents[1] / 'canal' / 'cenarios-nichos.json'


def chave(s):
    return unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().strip().lower()


def carregar():
    return json.loads(ARQ.read_text(encoding='utf-8')) if ARQ.exists() else {}


def cenarios_do_nicho(nicho, mapa=None):
    mapa = carregar() if mapa is None else mapa
    return sorted(c for c, ns in mapa.items() if any(chave(n) == chave(nicho) for n in ns))


if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    mapa = carregar()
    if '--lista' in sys.argv or not a:
        if not mapa:
            sys.exit('canal/cenarios-nichos.json não existe: rode  python plataforma/scripts/catalogo_central.py --nichos')
        for c, ns in sorted(mapa.items()):
            print(f'{c}: {", ".join(ns)}')
        sys.exit(0)
    if not mapa:
        print('canal/cenarios-nichos.json não existe: rode  python plataforma/scripts/catalogo_central.py --nichos'); sys.exit(3)
    achou = cenarios_do_nicho(' '.join(a), mapa)
    if achou:
        print(f'Cenário(s) para "{" ".join(a)}": {", ".join(achou)}')
    else:
        print(f'SEM CENÁRIO ADAPTADO para "{" ".join(a)}": usar o lugar aprovado mais próximo ou montar com malha do jogo e registrar em canal/lugares-de-gravacao.md (CLAUDE.md 12; não para o vídeo).')
        sys.exit(2)
