#!/usr/bin/env python3
"""Tempo de cada palavra dos capítulos de voz real sem marcação do ElevenLabs (Whisper local já baixado; sem rede, sem crédito).
Uso (venv .venv-qwen): python tools/alinhar_voz.py  -> completa audio/longo/palavras.json com as palavras do ROTEIRO."""
import difflib, json, os, re, subprocess, unicodedata
import numpy as np
os.environ['HF_HUB_OFFLINE'] = '1'
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from faster_whisper import WhisperModel

falas = json.load(open('audio/ns900.json', encoding='utf-8')); caps = json.load(open('longo-comida.caps.json'))
arq = 'audio/longo/palavras.json'; dadas = json.load(open(arq, encoding='utf-8'))
limpa = lambda w: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())
m = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=8)

def alinhar(c):
    texto = [t for k, f in enumerate(falas) if caps[k] == c for t in f.split() if limpa(t)]
    som = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'audio/longo/cap{c:02d}.mp3', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'],
                                        capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
    segs, _ = m.transcribe(som, language='pt', word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    ouvido = [(limpa(w.word), w.start, w.end) for s in segs for w in s.words if limpa(w.word)]
    T = [None] * len(texto)
    sm = difflib.SequenceMatcher(None, [limpa(t) for t in texto], [o[0] for o in ouvido], autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for i in range(n):
            T[a + i] = (ouvido[b + i][1], ouvido[b + i][2])
    certos = sum(t is not None for t in T)
    i = 0
    while i < len(texto):                     # o que não casou (número em algarismo, grafia): reparte o vão pelo tamanho
        if T[i] is not None:
            i += 1; continue
        j = i
        while j < len(texto) and T[j] is None:
            j += 1
        a = T[i - 1][1] if i else 0.0
        b = T[j][0] if j < len(texto) else ouvido[-1][2]
        total = sum(len(t) for t in texto[i:j]); t = a
        for k in range(i, j):
            d = (b - a) * len(texto[k]) / total; T[k] = (t, t + d); t += d
        i = j
    print(f'capítulo {c}: {certos}/{len(texto)} palavras ouvidas', flush=True)
    return [[w, round(a, 3), round(b, 3)] for w, (a, b) in zip(texto, T)]

conf = []
for c in sorted(set(caps)):
    if not os.path.exists(f'audio/longo/cap{c:02d}.mp3'):
        continue
    if str(c) not in dadas:
        dadas[str(c)] = alinhar(c)
    elif not conf:                            # confere o Whisper contra um capítulo medido pelo ElevenLabs
        w = alinhar(c); e = [x for x in dadas[str(c)] if not x[0].startswith('[') and limpa(x[0])]
        d = sorted(abs(a[1] - b[1]) for a, b in zip(w, e)); conf = d
        print(f'diferença de início contra o ElevenLabs: mediana {d[len(d) // 2]:.3f}s, p95 {d[int(len(d) * .95)]:.3f}s')
    json.dump(dadas, open(arq, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
