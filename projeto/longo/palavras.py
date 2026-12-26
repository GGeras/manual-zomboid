#!/usr/bin/env python3
"""Mede, no áudio da voz PROVISÓRIA, o tempo de cada palavra e o volume quadro a quadro -> voz.json (a modal entra na palavra certa e reage à
fala). Sem modelo de IA (tools/palavras_tempo.py). Uso: python longo/palavras.py <id>   (o voz.py já chama)"""
import json, os, subprocess, sys
import numpy as np
from comum import video, falas_e_caps, ler_json, pasta, PROJETO

c_ = video()
sys.path.insert(0, PROJETO)
from tools.palavras_tempo import palavras
falas, caps = falas_e_caps(c_)
T = ler_json(c_['tempos'])['T']
dentro, saida = {}, []
for k, (f, c) in enumerate(zip(falas, caps)):
    i = dentro.get(c, 0); dentro[c] = i + 1
    wav = f"{c_['saida']}/voz/{c}/{i:02d}.wav"
    saida.append([[w, round(T[k] + a, 3), round(T[k] + b, 3)] for w, a, b, _ in palavras(wav, f)])
FPS = 30
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', c_['narracao'], '-ac', '1', '-ar', '12000', '-f', 's16le', '-'], capture_output=True, check=True).stdout, np.int16).astype(float) / 32768
n = 12000 // FPS
rms = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1))
rms = np.clip(rms / np.percentile(rms, 97), 0, 1)
env = [int(round(v * 99)) for v in np.convolve(rms, [.25, .5, .25], 'same')]
json.dump({'fps': FPS, 'env': env, 'palavras': saida}, open(pasta(c_['voz']), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(saida), 'falas,', len(env), 'quadros')
