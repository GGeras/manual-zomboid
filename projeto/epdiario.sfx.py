# Trilha de efeitos do teaser "Diário de sobrevivente" (10/12): só sons do catálogo (assets/sfx), mixados no tempo dos planos de epdiario.cfg.js.
# Uso (na pasta projeto/):  python epdiario.sfx.py   -> out/teaser-sfx.wav (28,5 s, -16 LUFS, pico -1,5 dBTP como canal/padrao-audio.md)
# v7 (Jose: "melhore os efeitos e principalmente a sincronia"): cada impacto entra no QUADRO da imagem, já descontado o ataque do arquivo
# (pico medido: thump ~0,03-0,07 s, breakdoor 0,13 s, isqueiro 0,30 s, trovão 0,5 s). Pancadas na porta = thump do jogo (zumbi batendo em porta),
# não mais a tábua de barricada. Corte seco no preto do título (18,5 s): tudo do quarto termina ali e só o trovão segura o silêncio.
import subprocess, os
S = 'assets/sfx/'
F = 30   # quadros por segundo (ep3d)
T = [0, 3, 6, 9.5, 13, 16, 18.5, 20.5, 23.5]   # = epdiario.cfg.js
# v9: o ep-core começa cada plano em (T + OFF 0,3) * 30 - 3 quadros = T + 0,2 s, e o vídeo dura (END + 0,3) * 30 + 24 quadros = 29,6 s
SHIFT = .2
q = lambda plano, lf, ataque=0: round(T[plano] + SHIFT + lf / F - ataque, 3)   # instante do quadro lf do plano, adiantado pelo ataque do som
CORTE = q(6, 0)
# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo em s)
SONS = [
  # ---- quarto (0 → 18,5): chuva e trovão longe
  ('Ambiente e Clima/ambientInsideWindRain.ogg', 0, -19, CORTE, 0),
  ('Jogo B42/world_ext_os_thunder_distant_01.ogg', .6, -12, 5.5, 3.0),
  # 0: o isqueiro acende no quadro 12 (pico do arquivo em 0,30 s)
  ('Personagem/player_use_lighter_01.ogg', q(0, 12, .30), 4, None, 0),
  # 1: o diário (abre ao entrar no plano; folha virando na metade) + suspiro contido
  ('Jogo B42/player_reading_book_open_01.ogg', q(1, 4), -6, None, 0),
  ('Jogo B42/player_reading_book_page_flip_01.ogg', q(1, 30), -5, None, 0),   # v8: o chiado (0,9–1,45 s do arquivo) cai nos quadros 56–72, quando a folha vira
  ('Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', q(1, 76), -12, None, 0),
  # 2: a mochila no chão; o coração sobe e algo arrasta lá fora
  ('Personagem/heart.wav', q(2, 0), -9, 3.5, 0),
  ('Zumbis/zombierand3.wav', q(2, 30), -20, None, 0),
  ('Zumbis/zombie_footstep_m_01.wav', q(2, 52), -15, None, 0),
  ('Zumbis/zombie_footstep_m_02.wav', q(2, 66), -14, None, 0),
  ('Zumbis/zombiescratch.wav', q(2, 82, .22), -9, None, 0),
  # 3: a horda vem até a câmera — passos densos crescendo e gemidos cada vez mais perto
  ('Zumbis/zombieambient1.ogg', q(3, 0), -5, 3.5, 0),
] + [(f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', q(3, 4 + k * 6.5 + (k * 7 % 3), .06), -16 + k * .55, None, 0) for k in range(15)] + [
  ('Zumbis/PZ_MaleZombie_01.wav', q(3, 18), -8, None, 0),
  ('Zumbis/fzombierand1.wav', q(3, 44), -7, None, 0),
  ('Zumbis/PZ_Female_zombie_01.wav', q(3, 66), -5, None, 0),
  ('Zumbis/zombierand5.wav', q(3, 86), -1, 1.4, 0),
  # 4: escondido — respiração e coração; as pancadas ainda longe (mesmo quadro do tremor da câmera: 12 e 50)
  ('Personagem/male_heavybreathpanic.wav', q(4, 0), -7, 3.0, 0),
  ('Personagem/heart.wav', q(4, 0), -4, 5.5, 0),
  ('Portas e Janelas/thump1.wav', q(4, 12, .03), -9, None, 0),
  ('Portas e Janelas/thump2.wav', q(4, 50, .07), -7, None, 0),
  # 5: a porta — pancadas nos quadros 8, 22, 34; quebra no 44; eles entram andando no assoalho
  ('Portas e Janelas/thumpa1.wav', q(5, 8, .065), -2, None, 0),
  ('Portas e Janelas/thump1.wav', q(5, 22, .03), -1, None, 0),
  ('Portas e Janelas/thump2.wav', q(5, 34, .07), 0, None, 0),
  ('Portas e Janelas/breakdoor.wav', q(5, 44, .127), 1, None, 0),
  ('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', q(5, 47), -2, None, 0),
  ('Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', q(5, 58, .8), -5, None, 0),
] + [(f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', q(5, 50 + k * 8, .06), -6, None, 0) for k in range(3)] + [
  # 6: preto do título — corte seco; o trovão segura o silêncio
  ('Ambiente e Clima/rumbleThunder1.wav', q(6, 0, .45), -5, 5.0, 0),
  # 7: o quarto depois — vazio, chuva baixa, alguém comendo fora de quadro
  ('Ambiente e Clima/insanityambient.wav', q(7, 0), -15, 6.5, 0),
  ('Ambiente e Clima/ambientInsideWindRain.ogg', q(7, 0), -23, 3.0, 0),
  ('Zumbis/PZ_MaleZombieEating.wav', q(7, 12), -21, 2.8, .9),
  # 8: logo do canal — uma batida só
  ('Personagem/heart.wav', q(8, 6), -9, 3.0, 0),
]
END = 29.6
# ---- v9: VOZ (ElevenLabs, Jhony Tygas v4 s45 sim75) — o arquivo vem inteiro; cada trecho (entre silêncios, medido com silencedetect -38 dB) entra no seu tempo
VOZ = 'audio/teaser-diario-voz.mp3'
FALAS = [   # (início no arquivo, fim no arquivo, onde entra no vídeo, texto)
  (0.00, 1.46, 0.75, 'Dia trinta e quatro.'),                 # 0: logo depois da chama acender
  (2.00, 2.98, 3.30, 'Ainda escrevo...'),                     # 1: o diário
  (3.38, 4.69, 4.55, 'pra lembrar que eu sou gente.'),
  (5.31, 6.56, 6.20, 'A comida acabou ontem.'),               # 2: a mochila
  (7.19, 9.78, 7.70, 'E eles... estão cada vez mais perto.'), #    termina já na rua (a horda entra em "perto")
  (10.19, 11.69, 10.65, 'A cidade inteira acordou.'),         # 3: a horda
  (12.17, 12.94, 13.55, 'Não respira.'),                      # 4: escondido (entre as pancadas 13,4 e 14,67)
  (13.35, 14.44, 14.95, 'Não faz barulho.'),
  (15.91, 18.22, 18.65, 'Quanto tempo... você duraria?'),     # 6: título no preto
  (19.72, 20.91, 24.20, 'Novidades em breve.'),               # 8: logo do canal
  (21.47, 22.36, 25.65, 'No canal.'),
]
ins, fil = [], []
for k, (f, t, db, d, ss) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p; ins += ['-i', p]
    if t < CORTE < t + (d or 30) and 'rumbleThunder' not in f: d = min(d or 30, CORTE - t)   # nada do quarto passa do corte (exceto o trovão, que começa nele)
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35)}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS)
MUS = 'assets/music/CreepyAmbient.ogg'; ins += ['-i', MUS, '-i', VOZ]; iM, iV = n, n + 1
# efeitos: barramento comprimido (picos domados, pancadas no mesmo nível entre si) a -19 LUFS, abaixo da voz
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'acompressor=threshold=-22dB:ratio=4:attack=4:release=150:makeup=2,loudnorm=I=-19:TP=-3:LRA=8[s0]')
# voz: trechos no lugar, compressão leve de locução, -15 LUFS (a voz manda no volume do vídeo)
fil.append(f'[{iV}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=1,asplit={len(FALAS)}' + ''.join(f'[vs{j}]' for j in range(len(FALAS))))
for j, (a0, a1, t, _) in enumerate(FALAS):
    ms = int((t + SHIFT) * 1000)
    fil.append(f'[vs{j}]atrim={a0}:{a1},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={a1 - a0 - .08:.3f}:d=0.08,adelay={ms}|{ms}[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,apad=whole_dur={END},atrim=0:{END},loudnorm=I=-15:TP=-2:LRA=6,asplit=2[v][vk]')
# ducking: os efeitos abaixam ~6 dB enquanto ele fala e voltam devagar (sem "buraco")
fil.append('[s0][vk]sidechaincompress=threshold=0.02:ratio=5:attack=20:release=400:makeup=1[s]')
# música do jogo (CreepyAmbient) a -33 LUFS (nunca acima — canal/padrao-audio.md), entra e sai em fade
fil.append(f'[{iM}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},loudnorm=I=-33:TP=-9,afade=t=in:d=1.5,afade=t=out:st={END - 3.4}:d=3[m]')
fil.append('[v][s][m]amix=inputs=3:normalize=0,alimiter=limit=0.84:attack=3:release=60[o]')
TMP = 'out/teaser-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-ar', '48000', TMP], check=True)
# 2ª passada: ganho LINEAR até -16 LUFS (sem bombear como o loudnorm dinâmico) + limitador para o pico -1,5 dBTP
import re
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]); g = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={g:.2f}dB,alimiter=limit=0.83:attack=2:release=50:level=disabled', '-ar', '48000', 'out/teaser-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/teaser-sfx.wav (mix {I:.1f} LUFS -> ganho {g:+.1f} dB)')
