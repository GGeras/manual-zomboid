# Tempo de cada palavra medido no áudio da fala (sem modelo de IA): picos de energia na faixa das vogais = sílabas;
# a fronteira entre palavras cai no vale de energia entre a última sílaba de uma e a primeira da outra; silêncio = pausa.
# Uso: from tools.palavras_tempo import palavras(wav, texto) -> [(palavra, ini, fim, pico)] em segundos dentro do wav.
import re, subprocess, numpy as np
from scipy.signal import find_peaks

def silabas(w):
    return max(1, len(re.findall(r'[aeiouáéíóúâêôãõà]+', w.lower())))

def _env(wav):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'],
                                     capture_output=True, check=True).stdout, np.int16).astype(float) / 32768
    hop, win = 80, 400                                              # 5 ms
    fr = np.lib.stride_tricks.sliding_window_view(np.pad(x, (win // 2, win)), win)[::hop][:len(x) // hop] * np.hanning(win)
    sp = np.abs(np.fft.rfft(fr, axis=1)); f = np.fft.rfftfreq(win, 1 / 16000)
    voz = sp[:, (f > 250) & (f < 2200)].sum(1)                      # vogais
    tot = np.sqrt((fr ** 2).mean(1))                                # energia total (consoantes e silêncio)
    k = np.ones(7) / 7
    return np.convolve(voz, k, 'same') / max(1e-9, voz.max()), np.convolve(tot, k, 'same') / max(1e-9, tot.max()), hop / 16000

def palavras(wav, texto):
    ws = texto.split(); n = [silabas(w) for w in ws]; N = sum(n)
    v, e, dt = _env(wav)
    fala = np.where(e > .045)[0]
    i0, i1 = fala[0], fala[-1]                                      # começo e fim da voz no arquivo
    pk, pr = find_peaks(v, prominence=.04, distance=int(.07 / dt))
    pk = pk[(pk >= i0) & (pk <= i1)]
    if len(pk) > N:                                                 # sobrou pico: fica com os N mais fortes, em ordem
        pk = np.sort(pk[np.argsort(v[pk])[-N:]])
    if len(pk) < N:                                                 # faltou: completa espalhando nos maiores trechos sem pico
        pts = list(pk)
        while len(pts) < N:
            b = [i0] + sorted(pts) + [i1]; g = np.argmax(np.diff(b)); pts.append((b[g] + b[g + 1]) // 2)
        pk = np.array(sorted(pts))
    out = []; j = 0
    for w, k in zip(ws, n):
        p = pk[j:j + k]; j += k
        out.append({'w': w, 'p0': p[0], 'p1': p[-1], 'pico': p[np.argmax(v[p])], 'ini': i0, 'fim': i1})
    # fronteiras: vale de energia entre a última sílaba de uma palavra e a primeira da seguinte
    for a, b in zip(out, out[1:]):
        lo, hi = a['p1'], b['p0']
        vale = lo + int(np.argmin(e[lo:hi + 1])) if hi > lo else lo
        if e[vale] < .045:                                          # silêncio = pausa: a seguinte começa onde a voz volta
            fa = vale
            while fa > lo and e[fa] < .045: fa -= 1
            ib = vale
            while ib < hi and e[ib] < .045: ib += 1
        else:
            fa = ib = vale
        a['fim'], b['ini'] = fa, ib
    return [(d['w'], d['ini'] * dt, d['fim'] * dt, d['pico'] * dt) for d in out]

if __name__ == '__main__':
    import sys
    for w, a, b, p in palavras(sys.argv[1], sys.argv[2]):
        print(f'{w:14s} {a:5.2f} - {b:5.2f}   pico {p:5.2f}')
