# Alinha a voz por oração (pontuação) às pausas do áudio, sem modelo de IA, e mede cada palavra dentro do trecho (palavras_tempo).
# Uso: python tools/alinhar_oracoes.py audio/nNN.mp3 audio/nsNN.json  -> mostra as orações e grava audio/nNN.tempos.txt
import json, math, os, re, subprocess, sys, tempfile
if __package__: from .palavras_tempo import palavras, silabas
else: from palavras_tempo import palavras, silabas

def pausas(mp3):
    r = subprocess.run(['ffmpeg', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    ev = [(k, float(v)) for k, v in re.findall(r'silence_(start|end): ([\d.]+)', r)]
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
    seg, t0 = [], 0.0
    for k, v in ev:
        if k == 'start':
            if v - t0 > .06: seg.append((t0, v))
        else: t0 = v
    if dur - t0 > .2: seg.append((t0, dur))
    return seg, dur

def alinhar(mp3, frases):
    """-> (frases [(ini, fim)], palavras por frase [[segundo absoluto]], orações [(ini, fim, frase, texto)])"""
    seg, dur = pausas(mp3)
    U = [(i, c) for i, f in enumerate(frases) for c in re.findall(r'[^.,:?!]+[.,:?!]*', f) if c.strip()]
    peso = [sum(silabas(w) for w in c.split()) for _, c in U]
    n, m = len(U), len(seg)
    vao = [seg[j + 1][0] - seg[j][1] for j in range(m - 1)] + [1.0]
    taxa = sum(b - a for a, b in seg) / sum(peso)                    # segundos por sílaba
    DS = 4 if m <= 4 * n else min(m, 8)   # oração longa sem vírgula (só ';') com a voz real picada em 5+ trechos: sem isso o alinhamento não fecha
    INF = 1e18; D = [[INF] * (m + 1) for _ in range(n + 1)]; B = {}; D[0][0] = 0
    for i in range(n + 1):
        for j in range(m + 1):
            if D[i][j] >= INF: continue
            for du in range(1, (3 if m * 3 >= n else n) + 1):   # fala medida sozinha e sem pausas: um trecho leva todas as orações
                for ds in range(1, DS + 1):
                    a, b = i + du, j + ds
                    if a > n or b > m: continue
                    d = seg[b - 1][1] - seg[j][0]
                    c = 3 * math.log(d / (sum(peso[i:a]) * taxa)) ** 2 * math.sqrt(sum(peso[i:a]) / 6)
                    c += .25 * (du - 1) + sum(vao[j:b - 1]) * 1.5                      # pausa longa no meio de um grupo custa
                    c += sum(.6 for k in range(i, a - 1) if U[k][0] != U[k + 1][0])    # duas falas sem pausa entre elas
                    if a < n: c -= vao[b - 1] * (2.0 if U[a - 1][0] != U[a][0] else .8)  # limite de fala cai na pausa longa
                    if D[i][j] + c < D[a][b]: D[a][b] = D[i][j] + c; B[a, b] = (i, j)
    grupos, p = [], (n, m)
    while p != (0, 0): q = B[p]; grupos.append((q, p)); p = q
    PAL = [[] for _ in frases]; F = [[None, None] for _ in frases]; O = []
    with tempfile.TemporaryDirectory() as tmp:
        for k, ((i, j), (a, b)) in enumerate(grupos[::-1]):
            t0, t1 = seg[j][0], seg[b - 1][1]; w = os.path.join(tmp, f'{k}.wav')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(max(0, t0 - .04)), '-t', str(t1 - t0 + .08), '-i', mp3, w], check=True)
            med = palavras(w, ' '.join(c.strip() for _, c in U[i:a])); x = 0
            for fi, c in U[i:a]:
                nw = len(c.split()); ini, fim = max(0, t0 - .04) + med[x][1], max(0, t0 - .04) + med[x + nw - 1][2]; x += nw
                PAL[fi] += [round(float(max(0, t0 - .04) + med[x - nw + y][1]), 2) for y in range(nw)]
                if F[fi][0] is None: F[fi][0] = round(float(ini), 2)
                F[fi][1] = round(float(fim), 2); O.append((float(ini), float(fim), fi, c.strip()))
    return F, PAL, O

if __name__ == '__main__':
    mp3, ns = sys.argv[1], sys.argv[2]
    F, PAL, O = alinhar(mp3, json.load(open(ns, encoding='utf-8')))
    for a, b, i, c in O: print(f'{a:6.2f}-{b:6.2f}  {i:2d}  {c}')
    dur = pausas(mp3)[1]; out = re.sub(r'(_elevenlabs)?\.mp3$', '.tempos.txt', mp3)
    open(out, 'w').write(f'T: {json.dumps([0.0] + [f[0] for f in F[1:]])} END: {round(dur, 2)}\n'); print(open(out).read())
