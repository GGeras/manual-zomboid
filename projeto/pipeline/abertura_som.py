#!/usr/bin/env python3
"""Som da abertura nova (animacoes.js aberturaFogueira, "Noite na mata"): só ambiente do jogo, sem grito e sem susto.

Montado para OFF = 2.0 no cfg do episódio (corte dos planos em 1,03 s; o manual fecha em 1,90 s):
  o tempo todo   grilos da noite + vento + fogueira (a fogueira sobe quando a câmera chega no fogo)
  0,15 s         coruja ao longe
  0,36 s         trovão ao longe (o relâmpago do plano geral é em 0,30 s)
  0,95 s         zumbi ao longe, baixo
  1,62 / 1,88 s  o manual fecha: ar + batida (whoosh e boom da base do canal)
Saída: assets/base/abertura-fogueira.wav (48 kHz, estéreo, 2,6 s; a voz entra em 2,0 s por cima da cauda).
Uso (na pasta projeto/): python pipeline/abertura_som.py
"""
import subprocess, numpy as np, wave
SR, DUR = 48000, 2.6
def load(f, ini=0.0, dur=None):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ini), '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    x = np.frombuffer(r, np.float32).reshape(-1, 2).copy(); return x[:int(dur * SR)] if dur else x
def norm(x, pico): return x * (pico / (np.abs(x).max() + 1e-9))
def some(x, fin=.01, fout=.08):
    x = x.copy(); a, b = int(fin * SR), min(len(x), int(fout * SR)); x[:a] *= np.linspace(0, 1, a)[:, None]; x[-b:] *= np.linspace(1, 0, b)[:, None]; return x
N = int(DUR * SR); mix = np.zeros((N, 2), np.float32); T = np.arange(N) / SR
def put(x, t, g=1.0):
    s = int(t * SR); e = min(N, s + len(x)); mix[s:e] += x[:e - s] * g
A, J, Zb, P, B = 'assets/sfx/Ambiente e Clima/', 'assets/sfx/Jogo B42/', 'assets/sfx/Zumbis/', 'assets/sfx/Personagem/', 'assets/base/'
put(norm(load(A + 'ambientOutsideCricketsNight.ogg', 5.0, DUR), .22), 0)
put(norm(load(A + 'ambientOutsideWindyNight.ogg', 4.0, DUR), .14), 0)
fogo = norm(load(A + 'campfire.wav', 0.0, DUR), .55)
put(fogo * np.interp(T[:len(fogo)], [0, .95, 1.1, 1.8, DUR], [.3, .4, 1, 1, .3])[:, None], 0)
put(some(norm(load(A + 'PZ_Owl_01.wav', 0, 1.3), .26), .03, .4), .15)
put(some(norm(load(A + 'rumbleThunder1.wav', 0, 1.6), .34), .05, .7), .36)   # trovão ao longe, depois do relâmpago do plano geral
put(some(norm(load(Zb + 'zombierand2.wav', 0, .9), .15), .05, .4), .95)
put(norm(load(B + 'whoosh.wav'), .42), 1.62); put(norm(load(B + 'boom.wav'), .6), 1.88)
fo = int(.6 * SR); mix[:int(.03 * SR)] *= np.linspace(0, 1, int(.03 * SR))[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.clip(mix, -.89, .89)
with wave.open('assets/base/abertura-fogueira.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('assets/base/abertura-fogueira.wav', DUR, 's')
