# Trilha do curta "Perdido na mata" (12/12): só sons do jogo (catálogo, assets/sfx) + música do jogo, no tempo dos planos de epperdido.cfg.js.
# Com o pensamento dele em off (FALAS): ele e a outra voz na cabeça. Uso (na pasta projeto/):  python epperdido.sfx.py   -> out/perdido-sfx.wav (37 s, -16 LUFS, pico -1,5 dBTP, música -33 LUFS)
import subprocess, os, re
S = 'assets/sfx/'
F = 30
T = [0, 3.8, 7.3, 11.7, 15.6, 19.4, 22.9, 26.1, 30.5, 35.3]   # = epperdido.cfg.js
CUT = [round((t + .3) * F) - 3 for t in T]        # quadro em que cada plano começa (ep-core: T + 0,2 s)
END = (round((39.4 + .3) * F) + 24) / F            # duração do vídeo (EP.END + cauda) = 40,5 s
q = lambda plano, lf, ataque=0: round((CUT[plano] + lf) / F - ataque, 3)
g = lambda quadro, ataque=0: round(quadro / F - ataque, 3)
# linha do tempo do personagem (= epperdido.js): anda de CUT[5] até CUT[7]+12 e de novo a partir de CUT[8]; s_walkslow a 60% = 35 quadros por ciclo, 2 passos
W1, DOR, W2 = CUT[6], CUT[8] + 12, CUT[9]
PP = 21 / .6 / 2
PASSOS = [W1 + 8 + n * PP for n in range(int((DOR - W1 - 8) / PP) + 1)] + [W2 + 8 + n * PP for n in range(int((END * F - W2 - 8) / PP) + 1)]
RAIO = CUT[4] + 26   # clarão fraco do levantar (epperdido.js: RAIO0)
RAIO2 = CUT[8] + 2   # trovão forte com clarão, no corte para as mãos na cabeça (RAIO2)

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo em s, repetir?)
SONS = [
  # base estável o vídeo inteiro: chuva forte (repete) + chuva na mata + vento nas copas, sempre no mesmo nível
  ('Ambiente e Clima/ambientOutsideHeavyRain.ogg', 0, -11, END, 0, True),
  ('Agricultura e Pesca/ambientOutsideLightRainWoods.ogg', 0, -17, END, 0, True),
  ('Ambiente e Clima/ambientOutsideWindyNight.ogg', 0, -24, END, 0, True),
  ('Zumbis/zombieambient1.ogg', 0, -27, END, 0, True),   # os grupos gemendo longe, por baixo de tudo
  ('Jogo B42/world_ext_os_thunder_distant_01.ogg', .5, -14, 6, 2.5, False),
  # 0: mapa — um zumbi de um dos grupos
  ('Zumbis/PZ_MaleZombie_02.wav', q(0, 70), -22, None, 0, False),
  # 1: sentado — tosse abafada (molhado, doente) e suspiro
  ('Personagem/JL_MalePlayer_Muffled_Cough_01.ogg', q(1, 2), -15, None, 0, False),
  ('Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', q(1, 70), -12, None, 0, False),
  # 2: 1ª pessoa — tremendo de frio na chuva
  ('Personagem/BH_MalePlayer_FreezingShivers_01.ogg', q(2, 40), -15, 2.5, 0, False),
  # 3: pelos zumbis — gemidos do grupo e passos
  ('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', q(3, 4), -14, None, 0, False),
  ('Zumbis/PZ_Female_zombie_01.wav', q(3, 60), -17, None, 0, False),
  ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', q(3, 100), -13, None, 0, False),
] + [(f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', q(3, 6 + k * 13), -25, None, 0, False) for k in range(8)] + [
  # 5: o cigarro — o Zippo acende no quadro da chama (epperdido.js: l 52), tosse abafada depois da tragada
  ('Personagem/player_use_lighter_01.ogg', q(5, 52, .05), -10, None, 0, False),
  ('Personagem/JL_MalePlayer_Muffled_Cough_02.ogg', q(5, 100), -16, None, 0, False),
  # 4: levanta — gemido de esforço, fôlego curto; relâmpago e trovão no quadro do clarão
  ('Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', q(4, 24), -14, 1.6, 0, False),
  ('Personagem/male_outofbreath_01.wav', q(4, 80), -13, 2.6, 0, False),
  ('Ambiente e Clima/thunder1.wav', g(RAIO, .45), -15, 6, 0, False),   # trovão longe (clarão fraco)
  # 5–6: andando — poça na trilha; um grito longe (outro sobrevivente?) e mais um deles, mais perto
  ('Jogo B42/ext_world_rain_puddle_moderate.ogg', q(6, 0), -20, 7, 0, False),
  ('Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', q(7, 90), -14, None, 0, False),
  ('Zumbis/zombierand3.wav', q(7, 115), -19, None, 0, False),
  # 8: trovão forte e o clarão rápido no mesmo quadro (o som 0,2 s depois, regra do doc 16)
  ('Ambiente e Clima/thunder1.wav', g(RAIO2, .25), -5, 8, 0, False),
  # 8: as mãos na cabeça — o zumbido da loucura, respiração de pânico, coração
  ('Ambiente e Clima/insanityambient.wav', q(8, 0), -14, 7.5, 0, False),
  ('Personagem/male_heavybreathpanic.wav', q(8, 30), -13, 1.6, 0, False),
] + [('Personagem/heart.wav', q(8, 4 + k * 22), -10, None, 0, False) for k in range(6)] + [
  # 8: some na mata — o grupo atrás e o trovão rolando até o preto
  ('Zumbis/PZ_MaleZombie_03.wav', q(9, 20), -18, None, 0, False),
  ('Ambiente e Clima/rumbleThunder1.wav', q(9, 60, .45), -10, 4.6, 0, False),
] + [('Personagem/PZ_grassFoot_01.wav', g(p), -15, None, 0, False) for p in PASSOS]

# ---- pensamento dele: fragmentos curtos, soltos (voz provisória Piper em out/perdido-voz/N.wav; ElevenLabs = mesmo nome de arquivo) ----
FALAS = [  # (arquivo em out/perdido-voz2/, início em s no vídeo, texto) — ElevenLabs Lax Whisper (13/12): a* = ele (Rodada A), b* = a OUTRA voz na cabeça (Rodada B)
  ('a0', .45, 'Quantos dias...?'),            ('b0', 1.7, 'Você sabe quantos.'),
  ('a1', 3.05, 'Já nem sei.'),                ('b1', 3.8, 'Sabe sim.'),
  ('a2', 4.65, 'Era só seguir a estrada.'),   ('b2', 6.0, 'E você saiu dela.'),
  ('a3', 7.65, 'Esquerda... direita...'),     ('b3', 9.55, 'Errado. Os dois.'),
  ('a4', 11.35, 'Já passei aqui.'),           ('b4', 12.2, 'Três vezes.'),
  ('a5', 13.0, 'Eles não cansam.'),           ('a6', 14.05, 'Eu canso.'),
  ('b5', 14.7, 'Então fica... descansa.'),    # a "descansa" encosta no "Levanta": ele corta a outra voz
  ('a7', 16.05, 'Levanta.'),                  ('b6', 16.75, 'Pra quê?'),
  ('a8', 17.3, 'Levanta, droga!'),            # no esforço de levantar (16,2–18,5 s)
  ('a9', 19.9, 'Último.'),                    ('b7', 22.0, 'Faz durar.'),   # depois de acender (21,4 s)
  ('a10', 23.15, 'Que se dane.'),             ('a11', 24.2, 'Um passo.'),
  ('b8', 24.9, 'Mais um.'),                   ('a12', 25.5, 'Depois outro.'),
  ('a13', 27.0, 'Se eu parar...'),            ('b9', 27.95, '...eles te alcançam.'),   # a outra termina a frase dele
  ('b10', 29.4, 'Eles tão logo ali.'),
  ('a14', 31.25, 'Cala a boca.'),             ('b11', 31.95, 'Você ouviu eles.'),   # dor de cabeça: as duas se atropelam
  ('a15', 32.65, 'Cala a boca!'),             ('b12', 33.45, 'Eu sou você.'),
  ('a16', 34.35, 'Eu tô ficando louco.'),     ('b13', 35.4, 'Ficando?'),
  ('a17', 36.3, 'Ninguém vem me buscar.'),    ('b14', 37.65, 'Eu tô aqui.'),
  ('a18', 38.55, 'Ninguém.'),                 ('b15', 39.5, '(riso baixo)'),
]
ins, fil = [], []
for k, (f, t, db, d, ss, rep) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS)
MUS = 'assets/music/CreepyAmbient.ogg'; ins += ['-i', MUS]
for a, *_ in FALAS: ins += ['-i', f'out/perdido-voz2/{a}.wav']
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'acompressor=threshold=-24dB:ratio=4:attack=10:release=300:makeup=1,loudnorm=I=-24:TP=-5:LRA=8[s0]')
# voz: cada fala no seu quadro, -15 LUFS, um pouco de grave a menos e eco curto de mata (pensamento)
for j, (a, t0, _) in enumerate(FALAS):
    ms = int(t0 * 1000); src = f'[{n + 1 + j}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90'
    if a[0] == 'a':   # ELE: seco, perto, um pouco à esquerda, eco curto de mata
        fil.append(f'{src},pan=stereo|c0=1.0*c0|c1=0.6*c1,aecho=0.8:0.4:45:0.12,adelay={ms}|{ms}[v{j}]')
    else:             # a OUTRA (Bruno 13/12: "mais nítida a loucura"): mesma voz 1,5 semitom mais grave, colada no ouvido direito,
        # com um fantasma dela mesma do outro lado (mais grave, abafado, 90 ms atrás) e cauda longa — vem de dentro da cabeça, não da mata
        fil.append(f'{src},asetrate=48000*0.917,aresample=48000,atempo=1.06,asplit=2[bx{j}][by{j}]')
        fil.append(f'[bx{j}]pan=stereo|c0=0.25*c0|c1=1.0*c1,aecho=0.8:0.5:70|160:0.2|0.12[bp{j}]')
        fil.append(f'[by{j}]asetrate=48000*0.94,aresample=48000,atempo=1.064,lowpass=f=2200,pan=stereo|c0=1.0*c0|c1=0.2*c1,volume=-11dB,adelay=90|90[bq{j}]')
        fil.append(f'[bp{j}][bq{j}]amix=inputs=2:normalize=0,volume=-1dB,adelay={ms}|{ms}[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,aecho=0.8:0.5:60:0.18,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-13:TP=-2:LRA=4,asplit=2[v][vk]')
fil.append('[s0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=700:makeup=1[s]')   # efeitos abaixam sob a voz
# música do jogo a -33 LUFS (nunca acima — canal/padrao-audio.md), entra e sai em fade
fil.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},loudnorm=I=-33:TP=-9,afade=t=in:d=1.5,afade=t=out:st={END - 3:.2f}:d=2.6[m]')
fil.append(f'[v][s][m]amix=inputs=3:normalize=0,afade=t=out:st={END - 1.6:.2f}:d=1.5,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/perdido-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
# 2ª passada: ganho LINEAR até -16 LUFS + limitador para o pico -1,5 dBTP
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]); ga = -17 - I   # -17 LUFS (mínimo da regra: Bruno 12/12 achou o vídeo alto)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.83:attack=2:release=50:level=disabled', '-ar', '48000', 'out/perdido-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/perdido-sfx.wav ({END:.1f} s; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
