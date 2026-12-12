# Trilha do curta "Perdido na mata" (12/12): só sons do jogo (catálogo, assets/sfx) + música do jogo, no tempo dos planos de epperdido.cfg.js.
# Com o pensamento dele em off (FALAS). Uso (na pasta projeto/):  python epperdido.sfx.py   -> out/perdido-sfx.wav (37 s, -16 LUFS, pico -1,5 dBTP, música -33 LUFS)
import subprocess, os, re
S = 'assets/sfx/'
F = 30
T = [0, 3.8, 7.3, 11.7, 15.6, 19.4, 22.6, 27, 31.8]   # = epperdido.cfg.js
CUT = [round((t + .3) * F) - 3 for t in T]        # quadro em que cada plano começa (ep-core: T + 0,2 s)
END = (round((35.9 + .3) * F) + 24) / F            # duração do vídeo (EP.END + cauda) = 37 s
q = lambda plano, lf, ataque=0: round((CUT[plano] + lf) / F - ataque, 3)
g = lambda quadro, ataque=0: round(quadro / F - ataque, 3)
# linha do tempo do personagem (= epperdido.js): anda de CUT[5] até CUT[7]+12 e de novo a partir de CUT[8]; s_walkslow a 60% = 35 quadros por ciclo, 2 passos
W1, DOR, W2 = CUT[5], CUT[7] + 12, CUT[8]
PP = 21 / .6 / 2
PASSOS = [W1 + 8 + n * PP for n in range(int((DOR - W1 - 8) / PP) + 1)] + [W2 + 8 + n * PP for n in range(int((END * F - W2 - 8) / PP) + 1)]
RAIO = CUT[4] + 26   # clarão (epperdido.js: RAIO0)

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo em s, repetir?)
SONS = [
  # chuva o vídeo inteiro (o arquivo tem 21 s: repete) + mata com chuva fina por baixo
  ('Ambiente e Clima/ambientOutsideHeavyRain.ogg', 0, -10, END, 0, True),
  ('Agricultura e Pesca/ambientOutsideLightRainWoods.ogg', 0, -18, END, 0, True),
  ('Jogo B42/world_ext_os_thunder_distant_01.ogg', .5, -12, 6, 2.5, False),
  # 1: sentado, cabeça baixa — suspiro triste
  ('Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', q(1, 4), -8, None, 0, False),
  # 2: olha em volta — outro suspiro, cansado
  ('Personagem/BH_MalePlayer_SubtleSadSigh_02.ogg', q(2, 118), -8, None, 0, False),
  # 3: os zumbis entre as árvores — gemidos e passos longe
  ('Zumbis/zombieambient1.ogg', q(3, 0), -16, 25, 8, False),
  ('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', q(3, 18), -11, None, 0, False),
  ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', q(3, 95), -9, None, 0, False),
] + [(f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', q(3, 6 + k * 13), -24, None, 0, False) for k in range(8)] + [
  # 4: levanta — fôlego curto; relâmpago e trovão no mesmo quadro do clarão
  ('Personagem/male_outofbreath_01.wav', q(4, 80), -10, 2.6, 0, False),
  ('Ambiente e Clima/thunder1.wav', g(RAIO, .45), -3, 8, 0, False),
  # 6: mapa — mais um deles, mais perto
  ('Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', q(6, 30), -10, None, 0, False),
  # 7: as mãos na cabeça — coração e respiração de pânico, o zumbido da loucura
  ('Ambiente e Clima/insanityambient.wav', q(7, 0), -12, 7.5, 0, False),
  ('Personagem/male_heavybreathpanic.wav', q(7, 6), -8, 1.6, 0, False),
] + [('Personagem/heart.wav', q(7, 4 + k * 22), -5, None, 0, False) for k in range(6)] + [
  # 8: some na mata — trovão rolando até o preto
  ('Ambiente e Clima/rumbleThunder1.wav', q(8, 60, .45), -6, 4.6, 0, False),
] + [('Personagem/PZ_grassFoot_01.wav', g(p), -13, None, 0, False) for p in PASSOS]

# ---- pensamento dele (voz provisória Piper em out/perdido-voz/N.wav; trocar pelo ElevenLabs = mesmo nome de arquivo) ----
FALAS = [  # (arquivo, plano, quadro do plano, texto)
  (0, 0, 22, 'Quantos dias... eu já nem sei.'),
  (1, 1, 30, 'Era só seguir a estrada.'),
  (2, 2, 14, 'Esquerda... direita... é tudo igual.'),
  (3, 3, 12, 'Eles não cansam. Eu canso.'),
  (4, 4, 4, 'Levanta. Levanta, droga.'),
  (5, 5, 20, 'Um passo. Depois outro.'),
  (6, 6, 14, 'Se eu parar... eles me alcançam.'),
  (7, 7, 22, 'Cala a boca. Cala a boca! Eu tô ficando louco...'),
  (8, 8, 14, 'Ninguém vem me buscar.'),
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
for a, *_ in FALAS: ins += ['-i', f'out/perdido-voz/{a}.wav']
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'acompressor=threshold=-20dB:ratio=3:attack=5:release=150:makeup=1,loudnorm=I=-19:TP=-3:LRA=9[s0]')
# voz: cada fala no seu quadro, -15 LUFS, um pouco de grave a menos e eco curto de mata (pensamento)
for j, (a, pl, lf, _) in enumerate(FALAS):
    ms = int(q(pl, lf) * 1000); fil.append(f'[{n + 1 + j}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90,afade=t=in:d=0.03,adelay={ms}|{ms}[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,aecho=0.8:0.5:60:0.18,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-15:TP=-2:LRA=6,asplit=2[v][vk]')
fil.append('[s0][vk]sidechaincompress=threshold=0.02:ratio=5:attack=20:release=400:makeup=1[s]')   # efeitos abaixam sob a voz
# música do jogo a -33 LUFS (nunca acima — canal/padrao-audio.md), entra e sai em fade
fil.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},loudnorm=I=-33:TP=-9,afade=t=in:d=1.5,afade=t=out:st={END - 3:.2f}:d=2.6[m]')
fil.append(f'[v][s][m]amix=inputs=3:normalize=0,afade=t=out:st={END - 1.6:.2f}:d=1.5,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/perdido-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
# 2ª passada: ganho LINEAR até -16 LUFS + limitador para o pico -1,5 dBTP
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.83:attack=2:release=50:level=disabled', '-ar', '48000', 'out/perdido-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/perdido-sfx.wav ({END:.1f} s; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
