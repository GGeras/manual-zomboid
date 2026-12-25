#!/usr/bin/env python3
"""Voz REAL do vídeo longo (ElevenLabs, um arquivo por capítulo em audio/longo/capNN.mp3 + audio/longo/palavras.json com o tempo
de cada palavra). Corta cada fala no silêncio, remonta com o mesmo respiro da provisória, grava audio/n900.mp3,
longo-comida.tempos.json, o END do cfg e longo-comida.voz.json (palavras e volume). Sem rede e sem crédito. Uso: python longo-voz-real.py"""
import json, os, re, subprocess, unicodedata, wave
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR, FPS, ALVO = 44100, 30, 601.0          # ALVO: o vídeo tem de passar de 10 min
MASTER = 'highpass=f=70,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-1.5'
falas = json.load(open('audio/ns900.json', encoding='utf-8')); caps = json.load(open('longo-comida.caps.json'))
dadas = json.load(open('audio/longo/palavras.json', encoding='utf-8'))

def limpa(w):
    return re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())

def ler(arq):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', arq, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                                        capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768

pecas, locais, vaos = [None] * len(falas), [None] * len(falas), []
for c in sorted(set(caps)):
    x_ = x = ler(f'audio/longo/cap{c:02d}.mp3'); hop = SR // 200                  # 5 ms
    e = np.sqrt((x[:len(x) // hop * hop].reshape(-1, hop) ** 2).mean(1)); voz = e > max(.006, e.max() * .025)
    ws = [w for w in dadas[str(c)] if not w[0].startswith('[') and limpa(w[0])]
    ks = [k for k, cc in enumerate(caps) if cc == c]; i, grupos = 0, []
    for k in ks:
        alvo = [t for t in falas[k].split() if limpa(t)]; g = ws[i:i + len(alvo)]; i += len(alvo)
        assert [limpa(a) for a in alvo] == [limpa(w[0]) for w in g], f'fala {k}: palavras não batem {alvo} x {[w[0] for w in g]}'
        grupos.append(g)
    assert i == len(ws), f'capítulo {c}: sobraram {len(ws) - i} palavras'
    def silencios(a, b):                       # trechos sem voz dentro de [a, b]: (começo, fim) em s
        i0, i1 = max(0, int(a * 200)), min(len(voz), int(b * 200))
        v = np.concatenate([[True], voz[i0:i1], [True]]); d = np.diff(v.astype(int))
        return [((i0 + x) / 200, (i0 + y) / 200) for x, y in zip(np.flatnonzero(d == -1), np.flatnonzero(d == 1))]
    ativos = np.flatnonzero(voz)
    comeco, fim = [ativos[0] / 200], []
    for g, h in zip(grupos, grupos[1:]):      # a troca de fala é o maior silêncio entre a última palavra de uma e a primeira da outra
        sil = silencios(g[-1][1] + .05, h[0][1] + .3)
        assert sil, f'capítulo {c}: sem silêncio antes de "{h[0][0]}" em {h[0][1]:.2f}s'
        x, y = max(sil, key=lambda r: r[1] - r[0]); vaos.append((y - x, c, h[0][0], round(x, 2)))
        fim.append(x); comeco.append(y)
    fim.append((ativos[-1] + 1) / 200)
    for k, g, ini, f1 in zip(ks, grupos, comeco, fim):
        p0, p1 = max(0, ini - .04), min(len(x_) / SR, f1 + .09)
        y = x_[int(p0 * SR):int(p1 * SR)].copy(); f = int(.008 * SR)
        y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
        pecas[k] = y
        locais[k], ant = [], 0.0
        for w, a, b in g:
            a = min(max(a - p0, ant), p1 - p0 - .05); b = min(p1 - p0, max(b - p0, a + .06)); ant = a
            locais[k].append([w, a, b])

def respiro(i, curto):
    return 2.0 if i + 1 == len(caps) else 1.8 if caps[i + 1] != caps[i] else curto
fala = sum(len(y) / SR for y in pecas); dentro = sum(1 for i in range(len(caps) - 1) if caps[i + 1] == caps[i])
fixo = sum(respiro(i, 0) for i in range(len(caps)))
curto = round(min(.8, max(.45, (ALVO - 1.5 - fala - fixo) / dentro)), 3)
T, t, partes, palavras = [], 0.0, [], []
for k, y in enumerate(pecas):
    T.append(round(t, 3))
    palavras.append([[w, round(t + a, 3), round(t + b, 3)] for w, a, b in locais[k]])
    s = np.zeros(int(round(respiro(k, curto) * SR)), np.float32)
    partes += [y, s]; t += (len(y) + len(s)) / SR
END = round(t, 2)
os.makedirs('out/longo/voz_el', exist_ok=True)
with wave.open('out/longo/voz_el/tudo.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(np.concatenate(partes), -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/longo/voz_el/tudo.wav', '-af', MASTER, '-ar', '44100', '-b:a', '192k', 'audio/n900.mp3'], check=True)
json.dump({'T': T, 'END': END}, open('longo-comida.tempos.json', 'w'))
cfg = open('longo-comida.cfg.js', encoding='utf-8').read()
open('longo-comida.cfg.js', 'w', encoding='utf-8').write(re.sub(r'END: [\d.]+', f'END: {round(END + 1.5, 2)}', cfg))
x = ler('audio/n900.mp3'); n = SR // FPS
rms = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1)); rms = np.clip(rms / np.percentile(rms, 97), 0, 1)
env = [int(round(v * 99)) for v in np.convolve(rms, [.25, .5, .25], 'same')]
json.dump({'fps': FPS, 'env': env, 'palavras': palavras}, open('longo-comida.voz.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
vaos.sort()
print('menores silêncios entre falas:', [(round(v, 2), c, w) for v, c, w, _ in vaos[:6]])
print(f'{len(falas)} falas; fala {fala:.1f}s; respiro {curto}s; vídeo {END + 1.5:.1f}s')
