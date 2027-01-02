#!/usr/bin/env python3
"""Voz REAL do vídeo longo (ElevenLabs, um arquivo por capítulo em <voz_real>/capNN.mp3 + <voz_real>/palavras.json com o tempo de cada
palavra; quem gera os mp3 é uma pessoa, com o SIM do dono). Corta cada fala no silêncio, remonta com o mesmo respiro da provisória, grava a
narração, os tempos, o END do cfg e o voz.json (palavras e volume). Sem rede e sem crédito. Uso: python longo/voz_real.py <id>"""
import json, os, re, subprocess, unicodedata, wave
import numpy as np
from comum import video, falas_e_caps, gravar_tempos, ler_json, pasta

c_ = video()
SR, FPS, ALVO = 44100, 30, c_['alvo_s']          # alvo_s (manifesto): duração mínima pretendida; sem ele o respiro é o curto (0,45 s)
MASTER = 'highpass=f=70,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-1.5'
falas, caps = falas_e_caps(c_)
dadas = ler_json(c_['voz_real'] + '/palavras.json')

def limpa(w):
    return re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', w.lower()).encode('ascii', 'ignore').decode())

def ler(arq):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', arq, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                                        capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768

pecas, locais, vaos = [None] * len(falas), [None] * len(falas), []
for c in sorted(set(caps)):
    x_ = x = ler(f"{c_['voz_real']}/cap{c:02d}.mp3"); hop = SR // 200                  # 5 ms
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

# PALAVRA ONDE HÁ VOZ (31/12): o alinhador local estica a palavra por cima da pausa e a modal entrava antes da fala; começo e fim vão para a voz.
for k, (y, ws) in enumerate(zip(pecas, locais)):
    hop = SR // 200; n = len(y) // hop; e_ = np.sqrt((y[:n * hop].reshape(-1, hop) ** 2).mean(1)); v = e_ > max(.004, float(e_.max()) * .02)
    for w in ws:
        i, j = int(w[1] * 200), min(n, int(w[2] * 200) + 1); idx = np.flatnonzero(v[i:j])
        if not len(idx): continue
        if idx[0] >= 16: w[1] = (i + int(idx[0])) / 200 - .02      # 80 ms ou mais de pausa antes da voz
        if j - i - idx[-1] >= 16: w[2] = (i + int(idx[-1]) + 1) / 200 + .02

# ESPAÇO (31/12, Klistro: "a apresentação dos passos ainda está muito rápida"): manifesto "espaco": {"nº da fala": {"palavras": [...], "min": s}}
# -> entre uma palavra da lista e a seguinte passam pelo menos s segundos (silêncio posto no ponto mais quieto antes dela).
# "max": acima disso, o excesso sai do meio da maior pausa antes da palavra, deixando 80 ms (31/12, Klistro: "muito lento essa parte").
for n, e_ in c_.get('espaco', {}).items():
    k = int(n) - 1; y, ws, pos, idx = pecas[k], locais[k], 0, []
    for a in e_['palavras']:
        while pos < len(ws) and limpa(ws[pos][0]) != limpa(a): pos += 1
        assert pos < len(ws), f'espaco: palavra "{a}" não está na fala {n}'
        idx.append(pos); pos += 1
    hop = SR // 200; limiar = max(.004, float(np.sqrt((y[:len(y) // hop * hop].reshape(-1, hop) ** 2).mean(1)).max()) * .02)
    for a, b in zip(idx, idx[1:]):
        sobra = ws[b][1] - ws[a][1] - e_.get('max', 1e9)
        if sobra > 0:
            i0, i1 = int(ws[b - 1][1] * SR), int(min(len(y) / SR, ws[b][1] + .04) * SR); ini, melhor = None, (0, 0)
            for i in range(i0, i1 - hop + 1, hop):
                if np.sqrt((y[i:i + hop] ** 2).mean()) > limiar: ini = None; continue
                ini = i if ini is None else ini
                if i + hop - ini > melhor[1] - melhor[0]: melhor = (ini, i + hop)
            tira = min(int(sobra * SR), melhor[1] - melhor[0] - int(.08 * SR))
            if tira > 0:
                c0 = (melhor[0] + melhor[1] - tira) // 2; y = np.concatenate([y[:c0], y[c0 + tira:]]); d = tira / SR
                ws[b - 1][2] = min(ws[b - 1][2], c0 / SR); ws[b:] = [[w, t0 - d, t1 - d] for w, t0, t1 in ws[b:]]
        falta = e_['min'] - (ws[b][1] - ws[a][1])
        if falta <= 0: continue
        i0, i1 = int(max(0, ws[b - 1][2] - .06) * SR), int(min(len(y) / SR, ws[b][1] + .04) * SR); j = SR // 200
        corte = min(range(i0, max(i0 + 1, i1 - j), j), key=lambda i: float(np.abs(y[i:i + j]).mean())) + j // 2
        y = np.concatenate([y[:corte], np.zeros(int(falta * SR), np.float32), y[corte:]])
        ws[b:] = [[w, t0 + falta, t1 + falta] for w, t0, t1 in ws[b:]]
    pecas[k] = y

def respiro(i, curto):
    return 2.0 if i + 1 == len(caps) else 1.8 if caps[i + 1] != caps[i] else curto
fala = sum(len(y) / SR for y in pecas); dentro = sum(1 for i in range(len(caps) - 1) if caps[i + 1] == caps[i])
fixo = sum(respiro(i, 0) for i in range(len(caps)))
# respiro do manifesto (o mesmo das prévias aprovadas), dentro da faixa do LH15; sem ele, o da duração alvo
curto = min(.8, max(.45, float(c_['respiro']))) if 'respiro' in c_ else round(min(.8, max(.45, (ALVO - 1.5 - fala - fixo) / dentro)), 3) if ALVO and dentro else .45
T, t, partes, palavras = [], 0.0, [], []
for k, y in enumerate(pecas):
    T.append(round(t, 3))
    palavras.append([[w, round(t + a, 3), round(t + b, 3)] for w, a, b in locais[k]])
    s = np.zeros(int(round((respiro(k, curto) + float(c_.get('pausas', {}).get(str(k + 1), 0))) * SR)), np.float32)
    partes += [y, s]; t += (len(y) + len(s)) / SR
END = round(t, 2)
tudo = pasta(c_['saida'] + '/voz_el/tudo.wav')
with wave.open(tudo, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(np.concatenate(partes), -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tudo, '-af', MASTER, '-ar', '44100', '-b:a', '192k', pasta(c_['narracao'])], check=True)
gravar_tempos(c_, T, END)
x = ler(c_['narracao']); n = SR // FPS
rms = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1)); rms = np.clip(rms / np.percentile(rms, 97), 0, 1)
env = [int(round(v * 99)) for v in np.convolve(rms, [.25, .5, .25], 'same')]
json.dump({'fps': FPS, 'env': env, 'palavras': palavras}, open(pasta(c_['voz']), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
vaos.sort()
print('menores silêncios entre falas:', [(round(v, 2), c, w) for v, c, w, _ in vaos[:6]])
print(f'{len(falas)} falas; fala {fala:.1f}s; respiro {curto}s; vídeo {END + 1.5:.1f}s')
