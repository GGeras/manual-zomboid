# Trilha do curta "Helicóptero" (13/12): só sons do jogo (assets/sfx) + música do jogo, nos tempos do epheli.plano.json (skill cinema-3d).
# O helicóptero é só som (como no jogo): chega do lago, passa por cima dele (21–26 s, da esquerda para a direita) e some no sul.
# Uso (na pasta projeto/):  python epheli.sfx.py   -> out/heli-sfx.wav (-16 LUFS, pico -1,5 dBTP, música -33 LUFS)
import subprocess, os, re, json
PLANO = json.load(open('epheli.plano.json', encoding='utf-8'))
S = 'assets/sfx/'
F = 30
T = [p['t'] for p in PLANO['planos']]
END = (round((PLANO['fim'] + .3) * F) + 24) / F
CUT = [round((t + .3) * F) - 3 for t in T]
q = lambda plano, lf, ataque=0: round((CUT[plano] + lf) / F - ataque, 3)
# passos dele no capim (epheli.js: anda de 14,6 a 19,4 s, s_walk 21 quadros por ciclo = 2 passos)
PASSOS = [14.75 + n * .36 for n in range(13)]

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo em s, repetir?)
SONS = [
  # noite na mata: grilos, a fogueira estalando, vento leve; zumbis gemendo bem longe por baixo
  ('Ambiente e Clima/ambientOutsideCricketsNight.ogg', 0, -9, END, 0, True),
  ('Ambiente e Clima/campfire.wav', 0, -10, 19.4, 0, True),                       # perto do fogo; some quando ele sai
  ('Ambiente e Clima/campfire.wav', 19.4, -20, END - 19.4, 0, True),              # de longe, na clareira
  ('Ambiente e Clima/ambientOutsideWindyNight.ogg', 0, -16, END, 0, True),
  ('Zumbis/zombieambient1.ogg', 0, -26, END, 0, True),
  ('Ambiente e Clima/PZ_Owl_01.wav', 2.2, -17, None, 0, False),
  # sentado: suspiro cansado
  ('Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', q(1, 8), -13, None, 0, False),
  # levanta: esforço
  ('Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', 11.6, -15, 1.4, 0, False),
  # o barulho do rotor espanta os pássaros
  ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 17.5, -16, 4, 18, False),
] + [('Personagem/PZ_grassFoot_01.wav', t, -14, None, 0, False) for t in PASSOS] + [
  ('Agricultura e Pesca/bushes1.ogg', 16.2, -14, None, 0, False), ('Agricultura e Pesca/bushes2.ogg', 18.4, -15, None, 0, False),
  # a mata acorda: gemidos chegando de todos os lados depois que o helicóptero passa
] + [(z, t, db, None, 0, False) for z, t, db in [
    ('Zumbis/zombierand1.wav', 27.6, -24), ('Zumbis/fzombierand2.wav', 30.4, -21), ('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', 33.0, -18),
    ('Zumbis/zombierand5.wav', 34.6, -17), ('Zumbis/PZ_MaleZombie_02.wav', 36.0, -15), ('Zumbis/fzombierand1.wav', 37.2, -15),
    ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', 38.4, -13), ('Zumbis/zombierand6.wav', 39.4, -14), ('Zumbis/PZ_Female_zombie_01.wav', 40.6, -14),
    ('Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', 42.0, -13), ('Zumbis/zombierand7.wav', 43.2, -14), ('Zumbis/zombierand2.wav', 44.5, -13),
    ('Zumbis/PZ_MaleZombie_03.wav', 45.8, -13), ('Zumbis/fzombierand3.wav', 47.0, -14), ('Zumbis/zombierand3.wav', 48.2, -13)]] + [
  (f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', 41.2 + k * .42, -22 + (k % 3), None, 0, False) for k in range(20)] + [
  # medo: coração e respiração curta
  ('Personagem/male_heavybreathpanic.wav', q(9, 20), -14, 1.8, 0, False),
] + [('Personagem/heart.wav', q(9, 6 + k * 22), -11, None, 0, False) for k in range(6)]

# ---- o helicóptero (chopper2 do jogo): volume e lado no tempo ----
HELI = S + 'Gerador e Helicoptero/chopper2.ogg'
H0, HPICO0, HPICO1, H1 = 6.8, 22.2, 25.6, 36.0
VOL = (f"if(lt(t,{HPICO0 - H0}),pow(10,(-38+38*pow(t/{HPICO0 - H0},1.6))/20),"
       f"if(lt(t,{HPICO1 - H0}),1,pow(10,(-40*pow(min(1,(t-{HPICO1 - H0})/{H1 - HPICO1}),.8))/20)))")
PAN = f"min(1,max(0,(t-{HPICO0 - H0 - 3})/7))"   # 0 = esquerda (vem), 1 = direita (vai)

FALAS = [(x['id'], x['t'], x['texto']) for x in PLANO['falas']]
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
GV = {a: (-18 if a[0] == 'a' else -21) - _lufs(f'out/heli-voz/{a}.wav') for a, *_ in FALAS}
GRITOS = {'a3', 'a4', 'a5'}   # gritos ao ar livre: eco largo da mata
FIM, FIM_D = (round((T[-1] + .3) * F) - 3 + round((PLANO['fim'] - T[-1]) * F) - 45 + 6) / F, 1.4   # fecha junto com o preto do último plano
ins, fil = [], []
for k, (f, t, db, d, ss, rep) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}volume={db}dB,adelay={ms}|{ms}[a{k}]')
ns = len(SONS)
ins += ['-i', HELI]; ih = ns
fil.append(f"[{ih}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:{H1 - H0 + 1},asetpts=PTS-STARTPTS,volume='{VOL}':eval=frame,"
           f"asplit=2[hl][hr];[hl]volume='1-{PAN}*.75':eval=frame[hl2];[hr]volume='.25+{PAN}*.75':eval=frame[hr2];"
           f"[hl2][hr2]join=inputs=2:channel_layout=stereo,bass=g=5:f=60,volume=2dB,adelay={int(H0 * 1000)}|{int(H0 * 1000)}[heli]")
MUS = 'assets/music/the_inevitable.ogg'; ins += ['-i', MUS]; im = ns + 1
for a, *_ in FALAS: ins += ['-i', f'out/heli-voz/{a}.wav']
fil.append(''.join(f'[a{k}]' for k in range(ns)) + f'[heli]amix=inputs={ns + 1}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'acompressor=threshold=-22dB:ratio=3:attack=20:release=400:makeup=1[s0]')
for j, (a, t0, _) in enumerate(FALAS):
    ms = int(t0 * 1000); src = f'[{im + 1 + j}:a]aresample=48000,aformat=channel_layouts=stereo,volume={GV[a]:.2f}dB,highpass=f=90,lowpass=f=9500,afade=t=in:d=0.03'
    if a in GRITOS: fil.append(f'{src},aecho=0.8:0.6:180|420:0.28|0.16,adelay={ms}|{ms}[v{j}]')
    elif a[0] == 'a': fil.append(f'{src},aecho=0.8:0.5:60:0.12,adelay={ms}|{ms}[v{j}]')
    else:   # a voz na cabeça: sussurro colado no ouvido, um pouco mais grave
        fil.append(f'{src},asetrate=48000*0.94,aresample=48000,atempo=1.064,pan=stereo|c0=0.55*c0|c1=1.0*c1,aecho=0.8:0.5:55|130:0.18|0.1,adelay={ms}|{ms}[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,apad=whole_dur={END},atrim=0:{END},asplit=2[v][vk]')
fil.append('[s0][vk]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=450:makeup=1[s]')   # o rotor abaixa sob a voz
fil.append(f"[{im}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={-33 - _lufs(MUS, END):.2f}dB,"
           f"volume='if(between(t,{HPICO0 - 4},{HPICO1 + 2}),0.35,1)':eval=frame,afade=t=in:d=3,afade=t=out:st={FIM - 1:.2f}:d={FIM_D + 1:.2f}[m]")
fil.append(f'[v][s][m]amix=inputs=3:normalize=0,afade=t=out:st={FIM:.2f}:d={FIM_D:.2f}:curve=qsin,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/heli-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
# 2ª passada: ganho LINEAR até -16 LUFS + limitador para o pico -1,5 dBTP
I = _lufs(TMP); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.66:attack=2:release=50:level=disabled', '-ar', '48000', 'out/heli-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/heli-sfx.wav ({END:.1f} s; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
