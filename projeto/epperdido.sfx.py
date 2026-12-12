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
  ('Ambiente e Clima/ambientOutsideHeavyRain.ogg', 0, -8, END, 0, True),
  ('Agricultura e Pesca/ambientOutsideLightRainWoods.ogg', 0, -13, END, 0, True),
  ('Ambiente e Clima/ambientOutsideWindyNight.ogg', 0, -8, END, 0, True),   # v12: vento nas copas bem presente
  ('Zumbis/zombieambient1.ogg', 0, -18, END, 0, True),   # os grupos gemendo longe, por baixo de tudo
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
  # 5–6: andando — poça na trilha; um grito longe (outro sobrevivente?) e mais um deles, mais perto
  ('Jogo B42/ext_world_rain_puddle_moderate.ogg', q(6, 0), -20, 7, 0, False),
  ('Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', q(7, 90), -14, None, 0, False),
  ('Zumbis/zombierand3.wav', q(7, 115), -19, None, 0, False),
  # 8: trovão forte e o clarão rápido no mesmo quadro (o som 0,2 s depois, regra do doc 16)
  ('Jogo B42/world_ext_os_thunder_distant_01.ogg', g(RAIO2 + 40), -6, 6, 2.5, False),
  # 8: as mãos na cabeça — o zumbido da loucura, respiração de pânico, coração
  ('Ambiente e Clima/insanityambient.wav', q(8, 0), -14, 7.5, 0, False),
  ('Personagem/male_heavybreathpanic.wav', q(8, 30), -13, 1.6, 0, False),
] + [('Personagem/heart.wav', q(8, 4 + k * 22), -10, None, 0, False) for k in range(6)] + [
  # 8: some na mata — o grupo atrás e o trovão rolando até o preto
  ('Zumbis/PZ_MaleZombie_03.wav', q(9, 20), -18, None, 0, False),
  ('Ambiente e Clima/rumbleThunder1.wav', q(9, 60, .45), -10, 4.6, 0, False),
] + [('Personagem/PZ_grassFoot_01.wav', g(p), -15, None, 0, False) for p in PASSOS] + [
  # v12 (Bruno 13/12: "imersão de confusão"): galhos e moitas no vento, pássaros assustados, coruja, gemidos e rangidos dos zumbis espalhados
  ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 2.0, -21, 6, 3, False), ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 21.5, -19, 5, 12, False),
  ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 31.0, -15, 3.5, 18, False),   # revoada no mega trovão
  ('Ambiente e Clima/PZ_Owl_01.wav', 9.0, -18, None, 0, False), ('Ambiente e Clima/PZ_Owl_01.wav', 26.6, -16, None, 0, False), ('Ambiente e Clima/PZ_Owl_01.wav', 37.2, -17, None, 0, False),
  ('Ambiente e Clima/ambientInsideWindRain.ogg', 0, -15, END, 4, True),   # rajadas
] + [('Agricultura e Pesca/bushes%d.ogg' % (1 + k % 2), t, -11 + (k % 3) * 2, None, 0, False) for k, t in enumerate([3.2, 6.1, 8.4, 10.8, 12.9, 15.2, 17.8, 21.0, 24.0, 26.4, 28.6, 33.8, 36.2, 38.0])] + [
  (z, t, db, None, 0, False) for z, t, db in [('Zumbis/zombierand1.wav', 5.6, -16), ('Zumbis/fzombierand2.wav', 10.3, -18), ('Zumbis/zombierand5.wav', 14.2, -15),
    ('Zumbis/zombiescratch.wav', 18.6, -18), ('Zumbis/zombierand6.wav', 23.6, -15), ('Zumbis/fzombierand1.wav', 27.4, -16), ('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', 32.3, -13),
    ('Zumbis/zombierand7.wav', 34.6, -14), ('Zumbis/zombierand2.wav', 36.9, -15), ('Zumbis/fzombierand3.wav', 39.0, -17)]]

# ---- pensamento dele: fragmentos curtos, soltos (voz provisória Piper em out/perdido-voz/N.wav; ElevenLabs = mesmo nome de arquivo) ----
FALAS = [  # (arquivo em out/perdido-voz2/, início em s, texto) — ElevenLabs Lax Whisper: a* = ele, b* = a OUTRA voz na cabeça
  # v13 (Bruno 13/12: "estão comendo umas às outras", "parece texto lido"): menos falas, ninguém fala por cima (só no auge), resposta da outra
  # 0,6–1,0 s depois dele, silêncio de 1,2–2 s entre um pensamento e outro; o ritmo aperta perto do trovão e afrouxa no fim
  ('a0', 1.0, 'Quantos dias...?'),            ('b0', 2.95, 'Você sabe quantos.'),
  ('a1', 5.2, 'Já nem sei.'),
  ('a2', 7.6, 'Era só seguir a estrada.'),    ('b2', 9.6, 'E você saiu dela.'),
  ('a3', 12.0, 'Esquerda... direita...'),     # olhando em volta
  ('a6', 14.6, 'Eu canso.'),                  ('b5', 15.85, 'Então fica... descansa.'),
  ('a7', 18.35, 'Levanta.'),                  # já de pé
  ('a9', 20.15, 'Último.'),                   ('b7', 22.4, 'Faz durar.'),   # cigarro na mão / depois de acender (21,4 s)
  ('a11', 24.6, 'Um passo.'),                 ('b8', 25.85, 'Mais um.'),
  ('a13', 27.9, 'Se eu parar...'),            ('b9', 29.35, '...eles te alcançam.'),
  ('a14', 31.45, 'Cala a boca.'),             # depois do mega trovão (30,8 s)
  ('b11', 32.45, 'Você ouviu eles.'),         ('a15', 33.6, 'Cala a boca!'),   # aqui as duas quase se atropelam
  ('b12', 34.55, 'Eu sou você.'),
  ('a16', 36.1, 'Eu tô ficando louco.'),      ('b13', 37.55, 'Ficando?'),
  ('b14', 38.45, 'Eu tô aqui.'),
]
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
GV = {a: (-20 if a[0] == 'a' else -21.5) - _lufs(f'out/perdido-voz2/{a}.wav') for a, *_ in FALAS}   # a outra 1,5 dB abaixo
# v14 (Bruno 13/12: "trovão levemente mais alto que o restante"): canal próprio, entra DEPOIS da compressão do ambiente
TROV = [('Ambiente e Clima/thunder1.wav', g(RAIO, .45), -10, 6, 0, False, ''),                     # trovão longe do levantar (clarão fraco)
        ('Ambiente e Clima/thunder1.wav', g(RAIO2, .25), 0, 8, 0, False, 'bass=g=8:f=70,'),         # MEGA trovão: estalo 0,2 s depois do clarão
        ('Ambiente e Clima/rumbleThunder1.wav', g(RAIO2, .05), -3, 7, 0, False, 'bass=g=6:f=50,')]
FIM, FIM_D = (1170 + 6) / F, 1.3   # o vídeo escurece do q 1170 ao 1210 (epperdido.js, último plano): som e música fecham juntos (+0,2 s)
ins, fil = [], []
for k, (f, t, db, d, ss, rep, *ex) in enumerate(SONS + TROV):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{ex[0] if ex else ""}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS) + len(TROV); ns = len(SONS)
MUS = 'assets/music/wwl_tense.ogg'; ins += ['-i', MUS]   # v13 (Bruno 13/12: tensão/paranoia): faixa do jogo que cresce o tempo todo (−33 → −17 em 60 s)
for a, *_ in FALAS: ins += ['-i', f'out/perdido-voz2/{a}.wav']
fil.append(''.join(f'[a{k}]' for k in range(ns)) + f'amix=inputs={ns}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'acompressor=threshold=-26dB:ratio=5:attack=15:release=400:makeup=1,loudnorm=I=-15:TP=-3:LRA=3[s0]')   # v14: ambiente estável
fil.append(''.join(f'[a{k}]' for k in range(ns, n)) + f'amix=inputs={n - ns}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},volume=1dB[tr]')
# voz: cada fala no seu quadro, -15 LUFS, um pouco de grave a menos e eco curto de mata (pensamento)
# v12 (Bruno 13/12: "mais contínuo/coerente"): cada fala nivelada antes (mesmo volume de uma para outra, GV), mesmo filtro de voz;
# ele no centro, perto; a outra envolve (ouvido direito + fantasma abafado à esquerda); as duas dividem o MESMO espaço (eco da cabeça no bus)
for j, (a, t0, _) in enumerate(FALAS):
    ms = int(t0 * 1000); src = f'[{n + 1 + j}:a]aresample=48000,aformat=channel_layouts=stereo,volume={GV[a]:.2f}dB,highpass=f=100,lowpass=f=9000,afade=t=in:d=0.04'
    if a[0] == 'a':
        fil.append(f'{src},pan=stereo|c0=1.0*c0|c1=0.85*c1,adelay={ms}|{ms}[v{j}]')
    else:
        fil.append(f'{src},asetrate=48000*0.93,aresample=48000,atempo=1.075,asplit=2[bx{j}][by{j}]')
        fil.append(f'[bx{j}]pan=stereo|c0=0.4*c0|c1=1.0*c1[bp{j}]')
        fil.append(f'[by{j}]lowpass=f=2400,pan=stereo|c0=1.0*c0|c1=0.25*c1,volume=-12dB,adelay=70|70[bq{j}]')
        fil.append(f'[bp{j}][bq{j}]amix=inputs=2:normalize=0,adelay={ms}|{ms}[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,acompressor=threshold=-24dB:ratio=4:attack=6:release=180:makeup=2,aecho=0.8:0.55:55|130:0.18|0.1,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-13:TP=-2:LRA=2,asplit=2[v][vk]')
fil.append('[s0][vk]sidechaincompress=threshold=0.04:ratio=2.5:attack=40:release=500:makeup=1[s]')   # efeitos abaixam sob a voz
# música do jogo a -33 LUFS (nunca acima — canal/padrao-audio.md), entra e sai em fade
TR = RAIO2 / F   # mega trovão: a música corta seco no estalo e volta 2 s depois (o silêncio pesa mais que ela)
fil.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},bass=g=4:f=80,treble=g=2:f=5000,volume={-33 - _lufs(MUS, END):.2f}dB,"
           f"volume='if(between(t,{TR - .05:.2f},{TR + 2.2:.2f}),max(0,(t-{TR + 1.2:.2f})),1)':eval=frame,afade=t=in:d=2.5,afade=t=out:st={FIM - 1.2:.2f}:d={FIM_D + 1.2:.2f}:curve=qsin[m]")   # fecha junto com o preto
fil.append(f'[v][s][m][tr]amix=inputs=4:normalize=0,afade=t=out:st={FIM:.2f}:d={FIM_D:.2f}:curve=qsin,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/perdido-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
# 2ª passada: ganho LINEAR até -16 LUFS + limitador para o pico -1,5 dBTP
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]); ga = -17 - I   # -17 LUFS (mínimo da regra: Bruno 12/12 achou o vídeo alto)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.83:attack=2:release=50:level=disabled', '-ar', '48000', 'out/perdido-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/perdido-sfx.wav ({END:.1f} s; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
