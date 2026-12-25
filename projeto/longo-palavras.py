#!/usr/bin/env python3
"""Mede, no áudio da voz do vídeo longo, o tempo de cada palavra e o volume quadro a quadro -> longo-comida.voz.json.
A página usa para a modal entrar na palavra certa e reagir à fala. Sem modelo de IA (tools/palavras_tempo.py). Uso: python longo-palavras.py"""
import json, os, subprocess
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from tools.palavras_tempo import palavras
falas = json.load(open('audio/ns900.json', encoding='utf-8')); caps = json.load(open('longo-comida.caps.json'))
T = json.load(open('longo-comida.tempos.json'))['T']
dentro, saida = {}, []
for k, (f, c) in enumerate(zip(falas, caps)):
    i = dentro.get(c, 0); dentro[c] = i + 1
    wav = f'out/longo/voz/{c}/{i:02d}.wav'
    saida.append([[w, round(T[k] + a, 3), round(T[k] + b, 3)] for w, a, b, _ in palavras(wav, f)])
FPS = 30
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/n900.mp3', '-ac', '1', '-ar', '12000', '-f', 's16le', '-'], capture_output=True, check=True).stdout, np.int16).astype(float) / 32768
n = 12000 // FPS
rms = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1))
rms = np.clip(rms / np.percentile(rms, 97), 0, 1)
env = [int(round(v * 99)) for v in np.convolve(rms, [.25, .5, .25], 'same')]
json.dump({'fps': FPS, 'env': env, 'palavras': saida}, open('longo-comida.voz.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(saida), 'falas,', len(env), 'quadros')
