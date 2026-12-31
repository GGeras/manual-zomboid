# Short v2: cortes. a = trechos da narração do longo; v = [(início, fim, peso)] do longo; tail = respiro/contagem
import json, os
FINAL = bool(os.environ.get('FINAL'))   # FINAL=1: 1080×1920 a 60 fps
FPS, TEMPO = (60 if FINAL else 30), 1.12
D = os.environ.get('D', '/tmp/short2')
# trechos = (fala, 1ª palavra, última palavra) da voz do longo; vídeo = (fala, início, fim, peso) em segundos a partir da fala:
# se a voz do longo for regravada, os cortes acompanham
L = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
TF = json.load(open(f'{L}/longo-saque.tempos.json'))['T']; PAL = json.load(open(f'{L}/longo-saque.voz.json'))['palavras']
def fala(i): return PAL[i] if isinstance(PAL, list) else PAL[str(i)]
SEG = [
 ('hook', [(1,0,3),(1,4,7)],   [(1,.21,1.51,.5),(1,1.91,3.41,.5)], .15),
 ('erro', [(2,2,6),(2,7,12)],  [(2,3.77,4.47,.4),(7,.17,1.77,.6)], .1),
 ('q1',   [(7,1,3),(7,7,11)],  [(7,1.97,4.97,1)], 1.55),
 ('r1',   [(30,9,15)],         [(30,2.92,6.02,1)], 1.0),
 ('q2',   [(38,5,11)],         [(38,.22,3.22,1)], 1.75),
 ('r2',   [(40,4,11)],         [(40,.14,3.64,1)], 1.2),
 ('q3',   [(26,0,2),(26,7,13)],[(37,.16,1.71,.4),(37,3.31,5.71,.6)], 2.0),
 ('fim',  [(3,0,8)],           [(3,12.6,15.0,1)], 1.2)]
def trecho(i, p, u): w = fala(i); return (max(0, w[p][1] - .02), w[u][2] + .02)
SEG = [(n, [trecho(*x) for x in a], [(TF[f] + x, TF[f] + y, w) for f, x, y, w in v], tail) for n, a, v, tail in SEG]
segs, src = [], []
for n, a, v, tail in SEG:
    voz = sum(b - x for x, b in a) / TEMPO
    nf = round((voz + tail) * FPS)
    cuts, ac = [], 0
    for sa, sb, w in v:
        k = round(nf * w) if (sa, sb, w) != v[-1] else nf - ac
        cuts.append(len(src) + ac)
        src += [round(sa + (sb - sa) * i / k, 4) for i in range(k)]
        ac += k
    segs.append(dict(n=n, a=a, voz=voz, t0=(len(src) - nf) / FPS, dur=nf / FPS, cuts=cuts))
json.dump(dict(fps=FPS, tempo=TEMPO, seg=segs, src=src), open(f'{D}/plan.json', 'w'))
print(len(src) / FPS, len(src))
