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
UP, WIPE, BUZ, BAT = CUT[3] + 6, CUT[3] + 30, CUT[4] + 24, CUT[6] - 8
ACORDA = [BUZ + 20, BUZ + 32, BUZ + 46]
FIM = (CUT[7] + (round((PLANO['fim'] + .3) * F) - 3 - CUT[7]) - 45) / F   # o preto começa 45 quadros antes do fim

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo em s, repetir?)
SONS = [
  # base: fim de tarde quente — cigarras, vento de dia, pássaros longe
  ('Jogo B42/world_ext_wildlife_insects_cicadas_dense_01.ogg', 0, -12, END, 0, True),
  ('Agricultura e Pesca/ambientOutsideWindyDay.ogg', 0, -12, END, 0, True),
  ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 0, -22, 12, 0, False),
  # 0–2: trabalho no carro — batidas de ferramenta no metal, chave de roda
] + [('Jogo B42/melee_hit_small_hammer_heavy_01.ogg', t, -24 + (k % 3) * 2, None, 0, False) for k, t in enumerate([1.6, 3.9, 6.2, 7.1, 8.8, 10.4, 11.9])] + [
  ('Casa e Construcao/scrapingWood.wav', 5.4, -22, 2.5, 0, False),
  # 3: levanta, suspiro de alívio
  ('Personagem/JL_MalePlayer_ExerciseGrunts_02.ogg', g(UP + 4, -AT), -17, 1.4, 0, False),
  ('Personagem/BH_MalePlayer_SubtleReliefSigh_01.ogg', g(WIPE + 10, -AT), -13, None, 0, False),
  # 4: a buzina dispara (fio em curto) e fica presa ~11 s; o susto dele
  ('Veiculos/vehicle_horn.wav', g(BUZ, -AT), -6, 11, 0, True),
  ('Personagem/male_heavybreathpanic.wav', g(BUZ + 14, -AT), -15, 1.8, 0, False),
  # 5: os vultos acordam — gemidos e passos
] + [(z, g(a, -AT), db, None, 0, False) for z, a, db in [('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', ACORDA[0], -11), ('Zumbis/PZ_MaleZombie_02.wav', ACORDA[1], -14),
    ('Zumbis/PZ_Female_zombie_01.wav', ACORDA[2], -15), ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', ACORDA[0] + 120, -12), ('Zumbis/zombierand5.wav', ACORDA[1] + 150, -14),
    ('Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', ACORDA[2] + 200, -11), ('Zumbis/zombierand2.wav', ACORDA[0] + 260, -13)]] + [
  (f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', g(ACORDA[0] + 10 + k * 17, -AT), -20, None, 0, False) for k in range(22)] + [
  # 6: pé de cabra na mão, coração e respiração
  ('Combate/batSwing.wav', g(BAT + 6, -AT), -20, None, 0, False),
] + [('Personagem/heart.wav', q(6, 6 + k * 20), -11, None, 0, False) for k in range(7)] + [
  ('Personagem/male_outofbreath_01.wav', q(6, 40), -15, 2.4, 0, False),
  # 7: a buzina já parou; os da estrada e o cerco
  ('Zumbis/zombierand7.wav', q(7, 30), -13, None, 0, False), ('Zumbis/fzombierand1.wav', q(7, 70), -14, None, 0, False),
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
MUS = 'assets/music/IntenseAmbient.ogg'; ins += ['-i', MUS]   # música do jogo, entra depois da buzina
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'highpass=f=35,lowpass=f=14000,acompressor=threshold=-24dB:ratio=4:attack=15:release=400:makeup=1[s]')
TM = BUZ / F + AT
fil.append(f"[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={-33 - _lufs(MUS, END):.2f}dB,"
           f"volume='if(lt(t,{TM:.2f}),0,1)':eval=frame,afade=t=in:st={TM:.2f}:d=2.5,afade=t=out:st={FIM - 1:.2f}:d=2.4[m]")
fil.append(f'[s][m]amix=inputs=2:normalize=0,afade=t=out:st={FIM:.2f}:d=1.4:curve=qsin,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/ferro-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,lowpass=f=15000,alimiter=limit=0.7:attack=1:release=50:level=disabled', '-ar', '48000', 'out/ferro-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/ferro-sfx.wav ({END:.1f} s; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
