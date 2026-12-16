#!/usr/bin/env python3
"""Escreve T e END do epNN.cfg.js a partir da saida do tts_rascunho.py (linha "T: [...] END: x"). Uso: aplicar_tempos.py NN arquivo_saida_tts.txt"""
import re, sys, os
n = int(sys.argv[1]); saida = open(sys.argv[2], encoding='utf-8').read()
m = re.search(r'T:\s*(\[[^\]]*\])\s*END:\s*([0-9.]+)', saida)
if not m: sys.exit('ERRO: nao achei "T: [...] END: x" na saida da voz')
cfg = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'projeto', f'ep{n}.cfg.js')
s = open(cfg, encoding='utf-8').read()
# cfg com a linha "PAL: [...]" (EP51): mede no audio o segundo em que cada palavra e dita e corta o take 0,25 s antes da fala
PAL = None
if re.search(r'\bPAL: \[.*\],', s):
    import json
    proj = os.path.dirname(cfg); sys.path.insert(0, proj)
    from tools.alinhar_oracoes import alinhar
    frases = json.load(open(os.path.join(proj, 'audio', f'ns{n}.json'), encoding='utf-8'))
    T = json.loads(m.group(1)); RESPIRO = .25
    novo = [T[0]] + [round(t - RESPIRO, 2) for t in T[1:]]
    _, abs_, _ = alinhar(os.path.join(proj, 'audio', f'n{n}.mp3'), frases)
    PAL = [[round(x - novo[i], 2) for x in p] for i, p in enumerate(abs_)]
    s = re.sub(r'\bPAL: \[.*\],', lambda _: f'PAL: {json.dumps(PAL)},', s, count=1)
    m = re.search(r'T:\s*(\[[^\]]*\])\s*END:\s*([0-9.]+)', f'T: {json.dumps(novo)} END: {m.group(2)}')
s2, k = re.subn(r'T:\s*\[[^\]]*\],\s*END:\s*[0-9.]+', f'T: {m.group(1)}, END: {m.group(2)}', s, count=1)
if not k: sys.exit('ERRO: nao achei "T: [...], END: x" em ' + cfg)
open(cfg, 'w', encoding='utf-8').write(s2); print('tempos aplicados em', cfg, '->', m.group(1), 'END', m.group(2))
