#!/usr/bin/env python3
"""Trilha do vídeo longo: narração (audio/n900.mp3, -16) + música calma do jogo por capítulo (-33 LUFS, canal/padrao-audio.md) + ambiente e sons
do jogo nos tempos das falas. Saída: out/longo/trilha.wav (-16 LUFS, pico -1,5) e out/longo/o-caminho-da-comida.srt. Uso: python longo-som.py"""
import json, os, re, subprocess
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
tempos = json.load(open('longo-comida.tempos.json')); T, END = tempos['T'], tempos['END']
caps = json.load(open('longo-comida.caps.json')); falas = json.load(open('audio/ns900.json', encoding='utf-8'))
DUR = END + 1.5
mix = np.zeros((int(DUR * SR) + SR, 2), np.float32)
def le(arq):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', arq, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def lufs(arq):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', arq, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
db = lambda d: 10 ** (d / 20)
def fade(a, ent=0.0, sai=0.0):
    n = len(a)
    if ent: k = min(n, int(ent * SR)); a[:k] *= np.linspace(0, 1, k)[:, None]
    if sai: k = min(n, int(sai * SR)); a[n - k:] *= np.linspace(1, 0, k)[:, None]
    return a
def poe(a, t):
    i = max(0, int(t * SR)); n = min(len(a), len(mix) - i)
    if n > 0: mix[i:i + n] += a[:n]
def faixa(arq, ini, fim, alvo, ent=1.5, sai=1.5):
    a = le(arq) * db(alvo - lufs(arq)); n = int((fim - ini) * SR)
    cruz = min(int(2 * SR), len(a) // 4); laco = a.copy()
    while len(laco) < n:   # repete com emenda cruzada
        r = np.linspace(0, 1, cruz)[:, None]; laco[-cruz:] = laco[-cruz:] * (1 - r) + a[:cruz] * r; laco = np.concatenate([laco, a[cruz:]])
    poe(fade(laco[:n], ent, sai), ini)

poe(le('audio/n900.mp3'), 0)
# música: uma faixa por capítulo, emendada com 1,5 s de cruzamento
MUS = ['where_is_everyone', 'long_ambient', 'alone', 'what_was_lost', 'they_were_once_here', 'long_ambient', 'where_is_everyone', 'low', 'alone', 'what_was_lost']
ini = {c: T[caps.index(c)] for c in sorted(set(caps))}
ordem = sorted(ini)
for n, c in enumerate(ordem):
    a = max(0, ini[c] - .75); b = ini[ordem[n + 1]] + .75 if n + 1 < len(ordem) else DUR
    faixa(f'assets/music/{MUS[c]}.ogg', a, b, -33)
# ambiente do lugar
S = 'assets/sfx/'
AMB, AG, IT, CASA, JB = S + 'Ambiente e Clima/', S + 'Agricultura e Pesca/', S + 'Itens e Comida/', S + 'Casa e Construcao/', S + 'Jogo B42/'
fim = lambda k: T[k + 1] if k + 1 < len(T) else DUR
def trecho(c): k = [i for i, x in enumerate(caps) if x == c]; return T[k[0]], fim(k[-1])
for c, arq, v in [(0, 'ambientOutsideDayBirds', -40), (1, 'ambientOutsideDayBirds', -40), (2, 'ambientOutsideDayBirds', -41), (3, 'ambientOutsideWindyDay', -42),
                  (4, 'ambientOutsideDayBirds', -39), (5, 'ambientOutsideDayBirds', -39), (6, 'ambientOutsideWindyDay', -42), (7, 'ambientOutsideWindyDay', -40), (9, 'ambientOutsideDayBirds', -42)]:
    a, b = trecho(c); faixa(AMB + arq + '.ogg', a, b, v, .8, .8)
def acha(nome):
    for d, _, fs in os.walk(S):
        for f in fs:
            if f == nome: return os.path.join(d, f)
    print('AVISO: sem o som', nome)
def som(nome, k, atraso=0.0, v=-30, max_s=3.0):
    p = acha(nome)
    if not p: return
    a = le(p)[:int(max_s * SR)]; pico = np.abs(a).max() or 1
    poe(fade(a * (db(v + 12) / pico), .02, .15), T[k] + atraso)
# chuva (tomadas 13 e 34)
for k in (11, 34):
    faixa(AMB + 'rain.ogg', T[k], fim(k), -31, .4, .4)
# mapas de capítulo: folha de papel
for c in range(1, 9): som('player_reading_magazine_page_flip_01.ogg', caps.index(c), 0, -20)
for k in range(79, 85): som('player_reading_book_page_flip_01.ogg', k, 0, -24)
som('player_farming_dig_furrow_throwel_01.ogg', 5, .4, -18); som('player_farming_dig_furrow_throwel_01.ogg', 5, 1.9, -20)
som('player_farming_sow_seeds_01.ogg', 7, 1.6, -18); som('player_farming_harvest_01.ogg', 13, .8, -18); som('player_farming_harvest_01.ogg', 18, .8, -18); som('player_farming_harvest_01.ogg', 20, .6, -18)
for k in (10, 17): som('PZ_GetWater.wav', k, .3, -22)
som('PZ_Hammer.wav', 25, .6, -20); som('PZ_Hammer.wav', 25, 1.6, -22)
for k in (31, 33, 34): som('waterSplash.ogg', k, .3, -24, 1.5)
som('fishingline.ogg', 37, .5, -20); som('waterSplash.ogg', 38, 1.0, -22, 1.5)
som('bushes1.ogg', 39, .6, -22); som('bushes2.ogg', 50, .5, -22); som('bushes3.ogg', 52, .5, -22)
som('player_reading_magazine_page_flip_02.ogg', 57, .5, -20)
som('animal_cow_vocal_idle_04.ogg', 59, 1.0, -22); som('player_pet_chicken_02.ogg', 61, 1.2, -26); som('player_pet_cow_03.ogg', 62, .8, -22)
som('object_container_fridge_door_open_01.ogg', 72, .5, -20); faixa(CASA + 'fridgehum.ogg', T[72], fim(72), -36, .3, .3) if acha('fridgehum.ogg') else None
som('object_container_fridge_transfer_items_01.ogg', 74, .6, -24)

mix = mix[:int(DUR * SR)]
mix = fade(mix, .3, 1.2)
os.makedirs('out/longo', exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', 'out/longo/bruto.wav'], input=mix.astype(np.float32).tobytes(), check=True)
# loudnorm em duas passagens (linear)
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'out/longo/bruto.wav', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/longo/bruto.wav', '-af', f"loudnorm=I=-16:TP=-1.5:LRA=11:linear=true:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}", '-ar', str(SR), 'out/longo/trilha.wav'], check=True)
def hms(t): ms = int(round(t * 1000)); return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'
with open('out/longo/o-caminho-da-comida.srt', 'w', encoding='utf-8') as f:
    for k, s in enumerate(falas): f.write(f'{k + 1}\n{hms(T[k])} --> {hms(min(fim(k) - .1, T[k] + 12))}\n{s}\n\n')
print('trilha', round(DUR, 1), 's;', 'LUFS', lufs('out/longo/trilha.wav'))
