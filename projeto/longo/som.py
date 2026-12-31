#!/usr/bin/env python3
"""Trilha do vídeo longo: narração (-16) + música calma do jogo por capítulo (-33 LUFS, canal/padrao-audio.md) + ambiente e sons do jogo
nos tempos das falas, descritos em longo-<id>.som.json. Saída: <saida>/trilha.wav (-16 LUFS, pico -1,5) e <saida>/<nome_saida>.srt.
Uso: python longo/som.py <id>

longo-<id>.som.json (tudo opcional; sem o arquivo sai só a narração):
  "musica":   {"faixas": [arquivo de assets/music sem .ogg, um por capítulo], "db": -33}
  "ambiente": [[capítulo, som, LUFS], ...]            (laço do começo ao fim do capítulo; nome solto = "Ambiente e Clima/<nome>.ogg")
  "eventos":  [ ... ] na ordem em que são somados; cada um é um de:
      {"laco": som, "falas": [começo do texto da fala, ...], "db": LUFS, "ent": s, "sai": s}   (toca durante cada fala)
      {"som": som, "fala": começo do texto, "em": s depois do início, "db": v, "max": s}        (um golpe de som)
      {"som": som, "capitulos": [n, ...], "db": v}                                             (na 1ª fala de cada capítulo)
      {"som": som, "cada_fala_do_capitulo": n, "db": v}                                        (em cada fala dele, menos a última do vídeo)
  "som" é o nome do arquivo em assets/sfx/ (ou o caminho a partir dela). A fala é achada pelo começo do texto: inserir fala não desloca nada."""
import json, os, re, subprocess
import numpy as np
from comum import video, falas_e_caps, ler_json, pasta

c_ = video()
SR = 44100
tempos = ler_json(c_['tempos']); T, END = tempos['T'], tempos['END']
falas, caps = falas_e_caps(c_)
PLANO = ler_json(c_['som']) if os.path.exists(c_['som']) else {}
if not PLANO: print(f"AVISO: sem {c_['som']}: trilha só com a narração")
SAIDA = c_['saida']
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

poe(le(c_['narracao']), 0)
# música: uma faixa por capítulo, emendada com 1,5 s de cruzamento
ini = {c: T[caps.index(c)] for c in sorted(set(caps))}
ordem = sorted(ini)
if 'musica' in PLANO:
    MUS, vol = PLANO['musica']['faixas'], PLANO['musica'].get('db', -33)
    for n, c in enumerate(ordem):
        a = max(0, ini[c] - .75); b = ini[ordem[n + 1]] + .75 if n + 1 < len(ordem) else DUR
        faixa(f'assets/music/{MUS[c % len(MUS)]}.ogg', a, b, vol)
# ambiente do lugar
S = 'assets/sfx/'
fim = lambda k: T[k + 1] if k + 1 < len(T) else DUR
def trecho(c): k = [i for i, x in enumerate(caps) if x == c]; return T[k[0]], fim(k[-1])
for c, arq, v in PLANO.get('ambiente', []):
    if c not in ini: continue
    a, b = trecho(c); faixa(S + arq if '/' in arq else f'{S}Ambiente e Clima/{arq}.ogg', a, b, v, .8, .8)
def acha(nome):
    if '/' in nome:
        if os.path.isfile(S + nome): return S + nome
    else:
        for d, _, fs in os.walk(S):
            for f in fs:
                if f == nome: return os.path.join(d, f)
    print('AVISO: sem o som', nome)
LIDOS = {}
def golpe(p, t, v, max_s=3.0, avesso=False):
    if (p, max_s) not in LIDOS: LIDOS[p, max_s] = le(p)[:int(max_s * SR)]
    a = LIDOS[p, max_s][::-1 if avesso else 1].copy(); pico = np.abs(a).max() or 1
    # o trecho mais forte manda (som comprimido, como sirene, não estoura só porque o pico é igual ao de um golpe)
    w = int(.4 * SR); m2 = (a ** 2).mean(1)
    rms = float(np.sqrt(max((m2[i:i + w].mean() for i in range(0, max(1, len(m2) - w + 1), w // 4)), default=0))) or 1e-6
    poe(fade(a * min(db(v + 12) / pico, db(v) / rms), .02, min(.15, len(a) / SR / 2)), t)
def som(nome, k, atraso=0.0, v=-30, max_s=3.0):
    p = acha(nome)
    if p: golpe(p, T[k] + atraso, v, max_s)
# sons por fala (pelo começo do texto)
def K(comeco):
    k = [i for i, f in enumerate(falas) if f.startswith(comeco)]
    assert len(k) == 1, f'{c_["som"]}: "{comeco}" precisa bater com o começo de exatamente 1 fala (bateu com {len(k)})'
    return k[0]
for e in PLANO.get('eventos', []):
    if 'laco' in e:
        p = acha(e['laco'])
        if p:
            for comeco in e['falas']: faixa(p, T[K(comeco)], fim(K(comeco)), e['db'], e.get('ent', .4), e.get('sai', .4))
    elif 'capitulos' in e:
        for c in e['capitulos']: som(e['som'], caps.index(c), 0, e['db'])
    elif 'cada_fala_do_capitulo' in e:
        c = e['cada_fala_do_capitulo']
        for k in range(caps.index(c), len(falas) - 1):
            if caps[k] == c: som(e['som'], k, 0, e['db'])
    else:
        som(e['som'], K(e['fala']), e.get('em', 0.0), e['db'], e.get('max', 3.0))

# golpes e passos no quadro do contato (longo/golpes.mjs): sons do jogo, variando entre as tomadas do mesmo tipo
GOLPES = {'balanco': (['batSwing.wav'], -24), 'taco': (['bathit.wav'], -22), 'chao': (['bathit.wav'], -22), 'pisao': (['PZ_HeadSmash_01.wav'], -22),
          'empurrao': (['zombieImpact.wav'], -22), 'mordida': (['zombiebite.wav'], -22),
          'passo_concreto': ([f'PZ_FootSteps_Concrete_0{i}.wav' for i in range(1, 9)], -31),
          'passo_madeira': ([f'PZ_WoodFoot_0{i}.wav' for i in range(1, 4)], -31),
          'passo_grama': ([f'PZ_grassFoot_0{i}.wav' for i in range(1, 6)], -32),
          # edição: fita voltando (o som de abrir a mochila ao contrário) e o vento do chicote
          'rebobina': (['PZ_OpenBag.wav'], -20), 'chicote': (['batSwing.wav'], -35),
          # selo do item/traço (selos.js): toque baixo na palavra falada, alternando 4 sons do jogo (31/12, Klistro: "repetitivo/alto")
          'selo': (['player_reading_magazine_paper_touch_01.ogg', 'PZ_FoodSwoosh.wav', 'player_cooking_add_item_in_recipe_01.ogg', 'player_reading_magazine_paper_touch_02.ogg', 'player_cooking_add_item_in_recipe_02.ogg'], -35),
          'selo_traco': (['player_cooking_add_item_in_recipe_02.ogg', 'PZ_FoodSwoosh.wav'], -33)}
SELO_CADA = 4.0   # selo em sequência: só o primeiro soa
arq = f'{SAIDA}/golpes.json'
if os.path.exists(arq):
    n, selo = {}, -SELO_CADA
    for t, tipo in sorted(ler_json(arq)):
        if tipo not in GOLPES: continue
        if tipo.startswith('selo'):
            if t - selo < SELO_CADA: continue
            selo = t
        nomes, v = GOLPES[tipo]; k = n[tipo] = n.get(tipo, -1) + 1
        p = acha(nomes[(k * 3) % len(nomes)])
        if p: golpe(p, max(0, t), v, .9 if tipo.startswith('selo') else 3.0, avesso=tipo == 'rebobina')
else: print(f'AVISO: sem {arq} (node longo/golpes.mjs): sem som de golpe e de passo')
mix = mix[:int(DUR * SR)]
mix = fade(mix, .3, 1.2)
bruto, trilha = pasta(f'{SAIDA}/bruto.wav'), f'{SAIDA}/trilha.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', bruto], input=mix.astype(np.float32).tobytes(), check=True)
# loudnorm em duas passagens (linear)
PICOS = 'acompressor=threshold=0.22:ratio=2.5:attack=8:release=220:knee=4'   # 31/12, Klistro: "estabilização do volume total"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bruto, '-af', PICOS, pasta(f'{SAIDA}/comp.wav')], check=True); bruto = f'{SAIDA}/comp.wav'
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', bruto, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bruto, '-af', f"loudnorm=I=-16:TP=-1.5:LRA=11:linear=true:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}", '-ar', str(SR), trilha], check=True)
def hms(t): ms = int(round(t * 1000)); return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'
PAL = ler_json(c_['voz']).get('palavras', []) if os.path.exists(c_['voz']) else []      # fim real da voz: fala longa não vira buraco na legenda (31/12)
with open(f"{SAIDA}/{c_['nome_saida']}.srt", 'w', encoding='utf-8') as f:
    for k, s in enumerate(falas):
        ultima = PAL[k][-1][2] + .2 if k < len(PAL) and PAL[k] else 0
        f.write(f'{k + 1}\n{hms(T[k])} --> {hms(min(fim(k) - .1, max(T[k] + 12, ultima)))}\n{s}\n\n')
print('trilha', round(DUR, 1), 's;', 'LUFS', lufs(trilha))
