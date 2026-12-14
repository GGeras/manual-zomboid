#!/usr/bin/env python3
"""Som da abertura nova (animacoes.js aberturaFogueira): só sons do jogo, sem susto.

  fogueira (campfire) + grilos da noite, do início ao fim, com entrada e saída suaves
  0,12 s  abrir o livro (player_reading_book_open_01)
  0,72 s  virar a página (player_reading_book_page_flip_01)
Saída: assets/base/abertura-fogueira.wav (48 kHz, estéreo, 1,7 s; a voz entra em 1,3 s por cima da cauda).
Uso (na pasta projeto/): python pipeline/abertura_som.py
"""
import subprocess, numpy as np, wave
SR, DUR = 48000, 1.7
def load(f, ini=0.0):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ini), '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()
def norm(x, pico): return x * (pico / (np.abs(x).max() + 1e-9))
N = int(DUR * SR); mix = np.zeros((N, 2), np.float32)
def put(x, t, g=1.0):
    s = int(t * SR); e = min(N, s + len(x)); mix[s:e] += x[:e - s] * g
A = 'assets/sfx/Ambiente e Clima/'; J = 'assets/sfx/Jogo B42/'
put(norm(load(A + 'campfire.wav', 1.0)[:N], .50), 0)                      # a fogueira é o som da marca
put(norm(load(A + 'ambientOutsideCricketsNight.ogg', 5.0)[:N], .16), 0)   # a noite na mata, bem baixo
put(norm(load(J + 'player_reading_book_open_01.ogg'), .42), .12)
put(norm(load(J + 'player_reading_book_page_flip_01.ogg', .9)[:int(.6 * SR)], .38), .72)   # o chiado da página fica 0,9 s dentro do arquivo
fi, fo = int(.04 * SR), int(.5 * SR); mix[:fi] *= np.linspace(0, 1, fi)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
mix = np.clip(mix, -.89, .89)
with wave.open('assets/base/abertura-fogueira.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('assets/base/abertura-fogueira.wav', DUR, 's')
