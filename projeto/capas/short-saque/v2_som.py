import json, subprocess, os
D = os.environ.get('D', '/tmp/short2')
P = json.load(open(f'{D}/plan.json'))
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
S, T = P['seg'], P['tempo']; dur = len(P['src']) / P['fps']
ins, f, mix = [], [], []
def entra(arq):
    ins.extend(['-i', arq]); return len(ins) // 2 - 1
NAR = entra(os.path.join(R, 'capas/short-saque/falas.mp3')); MUS = entra(f'{R}/assets/music/chase.ogg')
FMT = 'aresample=48000,aformat=channel_layouts=stereo'
for i, s in enumerate(S):   # voz: trechos colados e acelerados
    partes = []
    for j, (a, b) in enumerate(s['a']):
        f.append(f"[{NAR}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={b-a-0.04}:d=0.04[p{i}_{j}]"); partes.append(f'[p{i}_{j}]')
    d = int(s['t0'] * 1000) + 30
    f.append(''.join(partes) + f"concat=n={len(partes)}:v=0:a=1,atempo={T},{FMT},volume=1.35,adelay={d}|{d}[v{i}]"); mix.append(f'[v{i}]')
def toca(arq, t, vol, corta=1.2):
    n, k = entra(f'{R}/assets/sfx/{arq}'), len(mix); ms = max(0, int(t * 1000))
    f.append(f"[{n}:a]atrim=0:{corta},{FMT},volume={vol},afade=t=out:st={corta*.6}:d={corta*.4},adelay={ms}|{ms}[x{k}]"); mix.append(f'[x{k}]')
def bip(t, hz, d, vol):
    k = len(mix); ms = int(t * 1000)
    f.append(f"sine=f={hz}:d={d}:r=48000,volume={vol},afade=t=out:d={d},aformat=channel_layouts=stereo,adelay={ms}|{ms}[x{k}]"); mix.append(f'[x{k}]')
by = {s['n']: s for s in S}
toca('Zumbis/PZ_MaleZombie_03.wav', 0, .5)
by = {s['n']: s for s in S}
hit = by['hook']['w'][5]   # "Você morreu"
toca('Combate/bathit.wav', hit, .8); bip(hit, 55, .7, 4)
for s in S[1:]: toca('Combate/melee_whoosh_axe_heavy_01.ogg', s['t0'] - .1, .55, .5)
toca('Personagem/PZ_OpenBag.wav' if os.path.exists(f'{R}/assets/sfx/Personagem/PZ_OpenBag.wav') else 'Itens e Comida/PZ_OpenBag.wav', by['erro']['t0'] + by['erro']['w'][5], .9)
for n in ('q1', 'q2', 'q3'):
    s = by[n]; t = s['voz'] - (.4 if n == 'q3' else .5); fim = s['dur'] - .1
    while t < fim: bip(s['t0'] + t, 1250, .05, 1.3); t += .25 if t > fim - .6 else .4
for n in ('r1', 'r2'):
    t = by[n]['t0'] + (.7 if n == 'r1' else .8); bip(t, 880, .12, 1.4); bip(t + .09, 1320, .4, 1.4)
t = by['q3']['t0'] + .2
while t < by['q3']['t0'] + by['q3']['dur'] - .3: bip(t, 62, .14, 3.2); bip(t + .17, 52, .14, 2.4); t += .75
f.append(f"[{MUS}:a]atrim=0:{dur},{FMT},volume=0.16,afade=t=out:st={dur-.6}:d=0.6[m]"); mix.append('[m]')
f.append(''.join(mix) + f"amix=inputs={len(mix)}:normalize=0,apad,atrim=0:{dur},loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[o]")
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex', ';'.join(f), '-map', '[o]', f'{D}/a.wav'], check=True)
