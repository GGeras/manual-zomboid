#!/usr/bin/env python3
"""Refaz os tempos de um plano de cinema quando as vozes mudam de duração (texto novo, voz nova). Uso (na pasta projeto/):
  python cinema/retempo.py epX.plano.json
Mede cada fala (vozes.<v>.arquivo), mantém as PAUSAS de antes entre uma fala e a seguinte e leva todo o resto junto por um mapa
contínuo (tempo antigo -> novo, linear entre início e fim de cada fala): planos, clipes, caminhos, rosto, acenos, sons, tremor, legenda, efeitos, fim.
Imprime o antes/depois das falas. Rodar uma vez depois de gerar as vozes (cinema/voz.py)."""
import json, subprocess, sys, bisect
p = sys.argv[1]; P = json.load(open(p, encoding='utf-8'))
dur = lambda w: round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', w], capture_output=True, text=True).stdout), 2)
F = P['falas']; velho, novo = [], []
t = F[0]['t']
for i, f in enumerate(F):
    d = dur(P['vozes'][f['voz']]['arquivo'].format(id=f['id']))
    if i: t = novo[-1][1] + max(.15, f['t'] - (F[i - 1]['t'] + F[i - 1]['dur']))
    velho += [(f['t'], f['t'] + f['dur'])]; novo += [(round(t, 2), round(t + d, 2))]
A = [0.0] + [x for v in velho for x in v]; B = [0.0] + [x for v in novo for x in v]
def M(x):
    if x >= A[-1]: return round(x - A[-1] + B[-1], 2)
    i = max(0, bisect.bisect_right(A, x) - 1); a0, a1, b0, b1 = A[i], A[i + 1], B[i], B[i + 1]
    return round(b0 + (x - a0) * (b1 - b0) / (a1 - a0) if a1 > a0 else b0, 2)
for f, (a, b) in zip(F, novo): print(f"{f['id']}: {f['t']:.2f}+{f['dur']:.2f} -> {a:.2f}+{b - a:.2f}"); f['t'], f['dur'] = a, round(b - a, 2)
for x in P['planos']: x['t'] = M(x['t'])
for r in P['atores'].values():
    for c in r.get('clipes', []): c[0] = M(c[0])
    for c in r.get('anda', []): c[0] = M(c[0])
    for c in r.get('rosto', []): c[0] = M(c[0])
    for k in ('acenos', 'olhaJanela'): r[k] = [M(x) for x in r.get(k, [])] if k in r else r.get(k)
    for k in ('semRadio', 'martelo', 'sai'):
        if r.get(k) is not None: r[k] = M(r[k])
    for k in ('acenos', 'olhaJanela'):
        if r.get(k) is None: r.pop(k, None)
P['tremor'] = [M(x) for x in P.get('tremor', [])]
for s in P.get('sons', []): s[1] = M(s[1])
for k in ('porta',):
    if k in P: P[k] = M(P[k])
for x in P.get('legenda', {}).get('textos', []): x['de'], x['ate'] = M(x['de']), M(x['ate'])
for e in P.get('efeitos', []): e['ate'] = M(e['ate'])
P['fim'] = M(P['fim'])
json.dump(P, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('fim', P['fim'])
