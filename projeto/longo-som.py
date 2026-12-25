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
MUS = ['where_is_everyone', 'long_ambient', 'alone', 'what_was_lost', 'they_were_once_here', 'long_ambient', 'where_is_everyone', 'low', 'alone', 'long_ambient', 'what_was_lost']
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
                  (4, 'ambientOutsideDayBirds', -39), (5, 'ambientOutsideDayBirds', -39), (6, 'ambientOutsideWindyDay', -42), (7, 'ambientOutsideWindyDay', -40), (8, 'ambientOutsideDayBirds', -40), (10, 'ambientOutsideDayBirds', -42)]:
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
# sons por fala (pelo começo do texto: inserir fala não desloca nada)
def K(ini):
    k = [i for i, f in enumerate(falas) if f.startswith(ini)]; assert len(k) == 1, ini; return k[0]
for ini_ in ('A chuva rega', 'Chuva também ajuda'):
    faixa(AMB + 'rain.ogg', T[K(ini_)], fim(K(ini_)), -31, .4, .4)
for c in range(1, 10): som('player_reading_magazine_page_flip_01.ogg', caps.index(c), 0, -20)
for k in range(caps.index(10), len(falas) - 1): som('player_reading_book_page_flip_01.ogg', k, 0, -24)
S_ = lambda nome, ini_, atraso=0.0, v=-30, m=3.0: som(nome, K(ini_), atraso, v, m)
S_('player_farming_dig_furrow_throwel_01.ogg', 'Começa pela terra', .4, -18); S_('player_farming_dig_furrow_throwel_01.ogg', 'Começa pela terra', 1.9, -20)
S_('player_farming_dig_furrow_throwel_01.ogg', 'Para começar agora', .5, -20)
S_('player_farming_sow_seeds_01.ogg', 'Cada quadrado plantado', 1.6, -18)
for ini_ in ('Na colheita', 'Cada pé dá', 'Cada um devolve'): S_('player_farming_harvest_01.ogg', ini_, .8, -18)
for ini_ in ('Depois é água', 'E ele pede mais água', 'O tomate se planta'): S_('PZ_GetWater.wav', ini_, .3, -22)
S_('PZ_Hammer.wav', 'Para montar a básica', .6, -20); S_('PZ_Hammer.wav', 'Para montar a básica', 1.6, -22)
S_('PZ_Hammer.wav', 'Para montar o gancho', .6, -22)
for ini_ in ('Pescar com vara', 'No começo, a minhoca', 'A hora faz'): S_('waterSplash.ogg', ini_, .3, -24, 1.5)
S_('fishingline.ogg', 'Anzol de verdade', .5, -20); S_('fishingline.ogg', 'Para lançar', .6, -18); S_('waterSplash.ogg', 'Para lançar', 1.3, -22, 1.5)
S_('waterSplash.ogg', 'Quando o peixe puxar', .5, -20, 1.5); S_('waterSplash.ogg', 'A linha decide', 1.0, -22, 1.5)
S_('bushes1.ogg', 'Só que pescar', .6, -22); S_('bushes2.ogg', 'Então arme longe', .5, -22); S_('bushes3.ogg', 'A mata também', .5, -22)
S_('player_reading_magazine_page_flip_02.ogg', 'Vem também da profissão', .5, -20); S_('player_reading_magazine_page_flip_02.ogg', 'E a receita precisa', .5, -20)
S_('animal_cow_vocal_idle_04.ogg', 'Quando a horta começa', 1.0, -22); S_('player_pet_chicken_02.ogg', 'A vaca precisa', 1.2, -26); S_('player_pet_cow_03.ogg', 'Leite, só de vaca', .8, -22)
S_('animal_chicken_foley_idle_peck_01.ogg', 'A galinha bota', .4, -22); S_('animal_chick_vocal_idle_01.ogg', 'O ovo fecundado', 1.6, -22)
S_('object_container_fridge_door_open_01.ogg', 'A geladeira ligada', .5, -20); S_('object_container_fridge_door_open_01.ogg', 'Só não guarde', .5, -22)
S_('object_container_fridge_door_open_01.ogg', 'No freezer ligado', .5, -22); S_('object_container_fridge_transfer_items_01.ogg', 'Vai o pote', .6, -24)
if acha('fridgehum.ogg'):
    for ini_ in ('A geladeira ligada', 'No freezer ligado'): faixa(CASA + 'fridgehum.ogg', T[K(ini_)], fim(K(ini_)), -36, .3, .3)
# cozinha: fogueira acesa e panela
fogo = acha('campfire.wav')
for ini_ in ('Carne na mão', 'Sem luz, fogueira', 'O melhor aproveitamento', 'Varie:', 'Repetir o mesmo', 'E o tempero', 'Água contaminada'):
    if fogo: faixa(fogo, T[K(ini_)], fim(K(ini_)), -37, .4, .4)
S_('player_cooking_add_item_in_recipe_01.ogg', 'O melhor aproveitamento', .9, -20); S_('player_cooking_add_item_in_recipe_02.ogg', 'Varie:', 1.4, -22)
S_('player_cooking_add_item_in_recipe_01.ogg', 'E o tempero', .7, -22); S_('player_cooking_boiling.ogg', 'Água contaminada', .5, -24)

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
