#!/usr/bin/env python3
"""Escreve T e END do epNN.cfg.js a partir da saida do tts_rascunho.py (linha "T: [...] END: x"). Uso: aplicar_tempos.py NN arquivo_saida_tts.txt"""
import re, sys, os
from tempos_aceitos import aceitos_seguem
n = int(sys.argv[1]); saida = open(sys.argv[2], encoding='utf-8').read()
m = re.search(r'T:\s*(\[[^\]]*\])\s*END:\s*([0-9.]+)', saida)
if not m: sys.exit('ERRO: nao achei "T: [...] END: x" na saida da voz')
cfg = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'projeto', f'ep{n}.cfg.js')
s = open(cfg, encoding='utf-8').read(); s_velho = s
# cfg com a linha "PAL: [...]" (EP51): mede no audio o segundo em que cada palavra e dita e corta o take 0,25 s antes da fala
PAL = None
if re.search(r'\bPAL: \[.*\],', s):
    import json
    proj = os.path.dirname(cfg); sys.path.insert(0, proj)
    from tools.alinhar_oracoes import alinhar
    frases = json.load(open(os.path.join(proj, 'audio', f'ns{n}.json'), encoding='utf-8'))
    T = json.loads(m.group(1)); RESPIRO = .25
    novo = [T[0]] + [round(t - RESPIRO, 2) for t in T[1:]]
    # voz reaproveitada (mesmo áudio) e tempos iguais: o PAL do cfg fica, porque pode ter palavra acertada à mão (22/12, EP61: a prévia desfazia o acerto)
    vT = re.search(r'\bT:\s*(\[[^\]]*\]),\s*END:\s*([0-9.]+)', s); vP = json.loads(re.search(r'\bPAL: (\[.*\]),', s).group(1))
    if 'reaproveitada' in saida and vT and json.loads(vT.group(1)) == novo and float(vT.group(2)) == float(m.group(2)) and [len(x) for x in vP] == [len(f.split()) for f in frases]:
        print('voz e tempos iguais: PAL do cfg mantido', cfg, '->', novo, 'END', m.group(2)); sys.exit(0)
    # mede cada fala só dentro do seu trecho (o alinhamento do áudio inteiro podia cair na fala vizinha: EP52, até 1,5 s)
    import subprocess, tempfile
    END = float(m.group(2)); PAL = []
    with tempfile.TemporaryDirectory() as tmp:
        for i, f in enumerate(frases):
            a = max(0, T[i] - .1); b = (T[i + 1] - .1) if i + 1 < len(T) else END; w = os.path.join(tmp, f'{i}.wav')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', os.path.join(proj, 'audio', f'n{n}.mp3'), w], check=True)
            _, abs_, _ = alinhar(w, [f]); PAL.append([round(x + a - novo[i], 2) for x in abs_[0]])
    s = re.sub(r'\bPAL: \[.*\],', lambda _: f'PAL: {json.dumps(PAL)},', s, count=1)
    m = re.search(r'T:\s*(\[[^\]]*\])\s*END:\s*([0-9.]+)', f'T: {json.dumps(novo)} END: {m.group(2)}')
if not PAL and n >= 71:   # sem PAL o corte também é 0,25 s antes da fala: é o que o revisar.py exige (TEMPOS DO CFG ≠ VOZ, EP71)
    import json
    T = json.loads(m.group(1)); corte = [T[0]] + [round(t - .25, 2) for t in T[1:]]
    m = re.search(r'T:\s*(\[[^\]]*\])\s*END:\s*([0-9.]+)', f'T: {json.dumps(corte)} END: {m.group(2)}')
s2, k = re.subn(r'T:\s*\[[^\]]*\],\s*END:\s*[0-9.]+', f'T: {m.group(1)}, END: {m.group(2)}', s, count=1)
if not k: sys.exit('ERRO: nao achei "T: [...], END: x" em ' + cfg)
open(cfg, 'w', encoding='utf-8').write(s2)
k = aceitos_seguem(cfg.replace('.cfg.js', '.ep.json'), s_velho, s2)
if k: print(f'{k} exceção(ões) de "aceitos" acompanharam os tempos novos (conferir o relatório dos portões)')
print('tempos aplicados em', cfg, '->', m.group(1), 'END', m.group(2))
if PAL:   # a estimativa por oração erra até 0,7 s dentro de uma fala longa (EP60): o Whisper (.venv-qwen, se houver) mede palavra a palavra
    import subprocess
    proj = os.path.dirname(cfg); d = proj; qw = os.environ.get('PZ_QWEN_PY', '')
    while not os.path.exists(qw) and os.path.dirname(d) != d: d = os.path.dirname(d); qw = os.path.join(d, '.venv-qwen', 'Scripts', 'python.exe')
    subprocess.run([qw if os.path.exists(qw) else sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'conferir_voz.py'), str(sys.argv[1]).zfill(2), '--pal'], cwd=proj, env=dict(os.environ, PYTHONUTF8='1', OMP_NUM_THREADS=os.environ.get('PZ_VOZ_THREADS', '4')))   # as mesmas threads do revisar.py: o Whisper muda de um número para outro
