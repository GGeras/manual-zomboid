# Trilha do curta "Ferro-velho" (13/12): só sons do jogo (catálogo, assets/sfx) + música do jogo, nos tempos de epferro.plano.json e epferro.js.
# Sem fala. Uso (na pasta projeto/):  python epferro.sfx.py   -> out/ferro-sfx.wav (-16 LUFS, pico -1,5 dBTP, música -33 LUFS)
import subprocess, os, re, json
PLANO = json.load(open('epferro.plano.json', encoding='utf-8'))
S = 'assets/sfx/'
F = 30
T = [p['t'] for p in PLANO['planos']]
CUT = [round((t + .3) * F) - 3 for t in T]        # quadro em que cada plano começa (ep-core: T + 0,2 s)
END = (round((PLANO['fim'] + .3) * F) + 24) / F
q = lambda plano, lf, ataque=0: round((CUT[plano] + lf) / F - ataque, 3)
g = lambda quadro, ataque=0: round(quadro / F - ataque, 3)
AT = .2                                            # áudio 0,2 s depois da imagem (doc 16)
# linha do tempo = epferro.js (linha())
UP, ALARME = CUT[3] + 20, CUT[4] + 20
WIPE, SUSTO, ALIVIO = UP + 62, ALARME + 3, CUT[6] + 30
HIT = 12
# a luta (rev. 3) vem de plano.acao, igual ao epferro.js: golpes, calma e os deslocamentos dele (passos no chão)
A = PLANO['acao']; QF = lambda s: round((s + .3) * F) - 3
KILLS = [QF(s) for s in A['golpes']]; CALMA = QF(A['calma'])
LUG = {'P0': (20.2, 12.9), 'A': (19.0, 16.0), 'B': (17.6, 17.9), 'C': (19.5, 11.3)}; VEL = {'anda': 1.4, 'corre': 3.6}; RAMPA = .2
def trap(u):
    u = min(1, max(0, u)); r = RAMPA; v = 1 / (1 - r)
    return v * u * u / (2 * r) if u < r else 1 - v * (1 - u) ** 2 / (2 * r) if u > 1 - r else v * (u - r / 2)
PASSOS = []; de = LUG['P0']
for s0, nome, tipo in A['anda']:
    b2 = LUG[nome]; d = ((b2[0] - de[0]) ** 2 + (b2[1] - de[1]) ** 2) ** .5; f0 = QF(s0); f1 = f0 + round(d / (VEL[tipo] * (1 - RAMPA)) * F)
    passo = .85 if tipo == 'anda' else 1.26; prox = passo * .5
    for f in range(f0, f1 + 1):   # um passo a cada meio ciclo do clipe (distância andada)
        if trap((f - f0) / (f1 - f0)) * d >= prox: PASSOS.append((f, tipo)); prox += passo
    de = b2
FIM = (round((PLANO['fim'] + .3) * F) - 3 - 75) / F    # o preto começa 75 quadros antes do fim
# alarme de carro do jogo (FMOD Vehicle/Alarm, ZomboidSound.bank): extraído para assets/sfx/Veiculos; sem ele, a trilha sai sem alarme e avisa
ALARME_ARQ = next((f for f in ('Veiculos/vehicle_car_alarm_01.wav', 'Veiculos/vehicle_car_alarm_01.ogg') if os.path.exists(S + f)), None)

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo em s, repetir?)
# rev. 4 ("dublagem inicial bugada"): antes eram 3 vozes diferentes do jogo (JL, BH e as genéricas) e marteladas; agora uma voz só (BH, a do
# personagem do jogo), a chave de boca do jogo (player_building_wrench) no conserto e o vento quente do jogo no lugar das cigarras (estalavam)
SONS = [
  ('Ambiente e Clima/world_ext_wind_general_hot_moderate.ogg', 0, -11, END, 0, True),
  ('Agricultura e Pesca/ambientOutsideWindyDay.ogg', 0, -17, END, 0, True),
  ('Jogo B42/world_ext_wildlife_insects_cicadas_dense_01.ogg', 0, -30, END, 0, True),
  ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 0, -22, 14, 0, False),
] + [(f'Casa e Construcao/player_building_wrench_{n}.ogg', t, db, None, 0, False) for n, t, db in [
    ('start_01', 1.2, -19), ('middle_01', 1.85, -20), ('end_01', 6.1, -19), ('start_01', 7.3, -19), ('middle_02', 7.95, -20), ('end_01', 12.2, -19)]] + [
  ('Personagem/BH_MalePlayer_ExerciseGrunts_03.ogg', g(UP + 24, -AT), -15, None, 0, False),
  ('Personagem/BH_MalePlayer_SubtleReliefSigh_03.ogg', g(WIPE + 14, -AT), -13, None, 0, False),
  ('Personagem/BH_MalePlayer_HeavyBreathingHigh_01.ogg', g(SUSTO + 8, -AT), -16, 3.2, 0, False),
  ('Personagem/BH_MalePlayer_SubtleReliefSigh_05.ogg', g(ALIVIO + 6, -AT), -12, None, 0, False),
] + [(z, g(ALARME + a, -AT), db, None, 0, False) for z, a, db in [('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', 40, -12), ('Zumbis/PZ_MaleZombie_02.wav', 90, -14),
    ('Zumbis/PZ_Female_zombie_01.wav', 150, -14), ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', 200, -12), ('Zumbis/zombierand5.wav', 250, -13)]] + [
  (f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', g(ALARME + 50 + k * 16, -AT), -21, None, 0, False) for k in range(16)]
SONS += [('Personagem/PZ_grassFoot_01.wav', g(f, -AT), -19 if t == 'anda' else -15, None, 0, False) for f, t in PASSOS]
for n, k in enumerate(KILLS):   # golpe: chiado da chave, pancada na cabeça, corpo no chão
    SONS += [(f'Personagem/BH_MalePlayer_MeleeHeavySlow_0{(1, 4, 7)[n % 3]}.ogg', g(k - HIT + 2, -AT), -14, None, 0, False),
             ('Combate/batSwing.wav', g(k - HIT + 5, -AT), -16, None, 0, False), ('Combate/PZ_HeadSmash_01.wav', g(k, -AT), -9, None, 0, False),
             (f'Zumbis/zombiehit{n + 1}.wav', g(k + 2, -AT), -13, None, 0, False), ('Combate/splat1.wav', g(k + 26, -AT), -17, None, 0, False)]
SONS += [('Personagem/BH_MalePlayer_HeavyBreathingLow_02.ogg', g(CALMA, -AT), -14, 3.4, 0, False), ('Personagem/BH_MalePlayer_SubtleReliefSigh_01.ogg', g(CALMA + 80, -AT), -13, None, 0, False)]
# a horda: gemidos que crescem na subida da câmera
SONS += [(z, round(CUT[-1] / F + 1.6 + k * .55, 3), -22 + min(k, 10) * .8, None, 0, False) for k, z in enumerate(['Zumbis/zombierand2.wav', 'Zumbis/zombierand5.wav',
    'Zumbis/zombierand7.wav', 'Zumbis/fzombierand1.wav', 'Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', 'Zumbis/PZ_MaleZombie_02.wav', 'Zumbis/zombierand2.wav',
    'Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', 'Zumbis/PZ_Female_zombie_01.wav', 'Zumbis/zombierand7.wav', 'Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', 'Zumbis/zombierand5.wav'])]
if ALARME_ARQ: SONS.append((ALARME_ARQ, g(ALARME, -AT), -10, END - ALARME / F, 0, True))
else: print('AVISO: alarme de carro do jogo ainda não extraído (assets/sfx/Veiculos/vehicle_car_alarm_01.*): trilha sem alarme')
ins, fil = [], []
for k, (f, t, db, d, ss, rep) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS)
MUS = 'assets/music/IntenseAmbient.ogg'; ins += ['-i', MUS]   # música do jogo, entra depois da buzina
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'highpass=f=35,lowpass=f=14000,acompressor=threshold=-24dB:ratio=4:attack=15:release=400:makeup=1[s]')
TM = ALARME / F + AT
fil.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={-33 - _lufs(MUS, END):.2f}dB,"
           f"volume='if(lt(t,{TM:.2f}),0,1)':eval=frame,afade=t=in:st={TM:.2f}:d=2.5,afade=t=out:st={FIM - 1:.2f}:d=2.4[m]")
fil.append(f'[s][m]amix=inputs=2:normalize=0,afade=t=out:st={FIM:.2f}:d=1.4:curve=qsin,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/ferro-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,lowpass=f=15000,alimiter=limit=0.7:attack=1:release=50:level=disabled', '-ar', '48000', 'out/ferro-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/ferro-sfx.wav ({END:.1f} s; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
