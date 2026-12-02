#!/usr/bin/env python3
"""Escreve T e END do epNN.cfg.js a partir da saida do tts_rascunho.py (linha "T: [...] END: x"). Uso: aplicar_tempos.py NN arquivo_saida_tts.txt"""
import re, sys, os
n = int(sys.argv[1]); saida = open(sys.argv[2], encoding='utf-8').read()
m = re.search(r'T:\s*(\[[^\]]*\])\s*END:\s*([0-9.]+)', saida)
if not m: sys.exit('ERRO: nao achei "T: [...] END: x" na saida da voz')
cfg = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'projeto', f'ep{n}.cfg.js')
s = open(cfg, encoding='utf-8').read()
s2, k = re.subn(r'T:\s*\[[^\]]*\],\s*END:\s*[0-9.]+', f'T: {m.group(1)}, END: {m.group(2)}', s, count=1)
if not k: sys.exit('ERRO: nao achei "T: [...], END: x" em ' + cfg)
open(cfg, 'w', encoding='utf-8').write(s2); print('tempos aplicados em', cfg, '->', m.group(1), 'END', m.group(2))
