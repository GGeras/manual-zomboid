#!/usr/bin/env python3
"""Sincronia palavra x voz (EP50, 16/12). Uso, na pasta projeto/:  python pipeline/ancoras.py NN [--tempos]
Mede as pausas do audio/nNN.mp3 (voz provisoria OU a final) e grava epNN.voz.js: para cada fala, pontos [posicao no texto,
segundos desde T[i]], presos nas pausas que caem na pontuacao. Modais e cortes leem isso (window.VOZ) em vez de estimar por letras.
O build.py roda sozinho quando o epNN.html carrega o epNN.voz.js. --tempos: gera tambem audio/nNN.tempos.txt (T/END) a partir do audio,
para o aplicar_tempos.py (usar quando chegar a voz final)."""
import sys, os, re, json, subprocess
sys.path.insert(0, 'tools')
from align import align, syl
n = int(sys.argv[1]); mp3 = f'audio/n{n}.mp3'
if '--tempos' in sys.argv and os.path.exists(f'audio/n{n}_elevenlabs.mp3'): mp3 = f'audio/n{n}_elevenlabs.mp3'   # voz final, se já chegou
frases = json.load(open(f'audio/ns{n}.json', encoding='utf-8'))
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
if '--tempos' in sys.argv:
    r = align(mp3, frases); T = [0.0] + [round(s - .1, 2) for s in r['starts'][1:]]
    if any(y <= x for x, y in zip(T, T[1:])): sys.exit(f'ERRO: {mp3} ({dur:.1f} s) nao bate com as {len(frases)} falas do ns{n}.json (audio incompleto ou de outro roteiro)')
    open(f'audio/n{n}.tempos.txt', 'w').write(f"T: {json.dumps(T)} END: {round(dur, 2)}\n"); print('tempos:', T, 'END', round(dur, 2))
else:
    cfg = open(f'ep{n}.cfg.js', encoding='utf-8').read()
    m = re.search(r'T:\s*(\[[^\]]*\]),\s*END:\s*([0-9.]+)', cfg); T = json.loads(m[1])
log = subprocess.run(['ffmpeg', '-i', mp3, '-af', 'silencedetect=n=-38dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
ini = [float(v) for v in re.findall(r'silence_start: (-?[\d.]+)', log)]; fim = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', log)]
SIL = list(zip(ini, fim + [dur] * (len(ini) - len(fim))))
saida = []
for i, txt in enumerate(frases):
    a, b = T[i], T[i + 1] if i + 1 < len(T) else dur
    s, e = a, b
    for x, y in SIL:
        if x <= s + .15 and y > s: s = min(y, b)
    for x, y in SIL:
        if x < e and y >= e - .15: e = max(x, s)
    pausas = [(x, y) for x, y in SIL if x > s + .05 and y < e - .05]
    total = syl(txt); pts = [(0, s)]; usado = 0
    for q in re.finditer(r'[.,:;!?]\s+', txt):
        alvo = s + (e - s) * syl(txt[:q.start()]) / total
        cand = [(abs((x + y) / 2 - alvo) - (y - x), k) for k, (x, y) in enumerate(pausas) if k >= usado and abs((x + y) / 2 - alvo) < .9]
        if cand:
            k = min(cand)[1]; usado = k + 1; pts += [(q.start(), pausas[k][0]), (q.end(), pausas[k][1])]
    pts.append((len(txt), e))
    saida.append([[p, round(t - a, 2)] for p, t in pts])
if '--tempos' in sys.argv: sys.exit(0)   # o voz.js sai no build, já com a voz no lugar
open(f'ep{n}.voz.js', 'w', encoding='utf-8').write(f'// gerado por pipeline/ancoras.py a partir de {mp3}; nao editar\nwindow.VOZ = {json.dumps(saida)};\n')
print(f'ep{n}.voz.js:', len(saida), 'falas,', sum((len(f) - 2) // 2 for f in saida), 'pausas ancoradas')
