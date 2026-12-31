# Short v4: voz própria (falas.mp3, texto em falas.txt, palavras em falas.json); v = vídeo tirado das falas do longo; tail = respiro/contagem
import json, os
FINAL = bool(os.environ.get('FINAL'))   # FINAL=1: 1080×1920 a 60 fps
FPS, TEMPO = (60 if FINAL else 30), 1.06
D = os.environ.get('D', '/tmp/short2')
# (nome, 1ª palavra, última palavra de falas.json, vídeo = [(fala do longo, início, fim, peso)], respiro/contagem)
H = os.path.dirname(os.path.abspath(__file__)); L = os.path.join(H, '../..')
TF = json.load(open(f'{L}/longo-saque.tempos.json'))['T']; PAL = json.load(open(f'{H}/falas.json'))
SEG = [
 ('hook', 0, 6,   [(1,.21,1.51,.5),(1,1.91,3.41,.5)], .1),
 ('erro', 7, 16,  [(2,3.2,4.5,.4),(7,.1,2.2,.6)], .15),
 ('q1',   17, 25, [(7,1.9,5.15,1)], 1.6),
 ('r1',   26, 28, [(30,2.92,6.02,1)], 1.6),
 ('q2',   29, 32, [(38,.22,3.62,1)], 2.2),
 ('r2',   33, 41, [(40,.14,3.94,1)], 1.0),
 ('q3',   42, 51, [(37,.16,1.71,.4),(37,3.31,5.71,.6)], 1.8),
 ('fim',  52, 60, [(3,11.6,15.6,1)], 1.2)]
segs, src = [], []
for n, p, u, v, tail in SEG:
    x, b = max(0, PAL[p][1] - .03), min(PAL[u][2] + .06, PAL[u + 1][1] if u + 1 < len(PAL) else 99)
    voz = (b - x) / TEMPO
    nf = round((voz + tail) * FPS)
    cuts, ac = [], 0
    for j, (fl, sa, sb, w) in enumerate(v):
        sa, sb = TF[fl] + sa, TF[fl] + sb
        k = round(nf * w) if j < len(v) - 1 else nf - ac
        cuts.append(len(src) + ac)
        src += [round(sa + (sb - sa) * i / k, 4) for i in range(k)]
        ac += k
    w = [round((PAL[i][1] - x) / TEMPO, 3) for i in range(p, u + 1)]   # início de cada palavra, no tempo do trecho
    segs.append(dict(n=n, a=[(x, b)], w=w, voz=voz, t0=(len(src) - nf) / FPS, dur=nf / FPS, cuts=cuts))
json.dump(dict(fps=FPS, tempo=TEMPO, seg=segs, src=src), open(f'{D}/plan.json', 'w'))
print(len(src) / FPS, len(src))
