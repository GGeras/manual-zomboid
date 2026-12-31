# Trilha do curta do sorteio: sons e música do jogo + efeitos de edição sintetizados no ffmpeg (sem ferramenta paga).
# Tempos = segundos do VÍDEO (os mesmos de epsorteio.edicao.js). Saída: out/sorteio-sfx.wav (-16 LUFS, pico -1,5 dBTP).
import os, re, subprocess
S, END, D = 'assets/sfx/', 21.5, 'out/sorteio-fx'
os.makedirs(D, exist_ok=True)
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def sint(nome, fonte, filtro, d): ff('-f', 'lavfi', '-i', fonte, '-t', str(d), '-af', filtro, '-ar', '48000', '-ac', '2', f'{D}/{nome}.wav'); return f'{D}/{nome}.wav'
whoosh = sint('whoosh', 'anoisesrc=color=pink:r=48000:d=0.34:seed=1', 'highpass=f=500,lowpass=f=5200,afade=t=in:d=0.2:curve=cub,afade=t=out:st=0.2:d=0.14', .34)
pop = sint('pop', 'aevalsrc=sin(2*PI*(500+2600*t)*t)*exp(-38*t):s=48000:d=0.12', 'anull', .12)
boom = sint('boom', 'aevalsrc=sin(2*PI*(62-22*t)*t)*exp(-4.5*t):s=48000:d=0.9', 'anull', .9)
tique = sint('tique', 'aevalsrc=sin(2*PI*1500*t)*exp(-70*t):s=48000:d=0.07', 'anull', .07)
sobe = sint('sobe', 'aevalsrc=sin(2*PI*(160+260*t)*t)*t/1.6+(random(0)-0.5)*t*0.25:s=48000:d=1.6', 'highpass=f=120', 1.6)
tecla = sint('tecla', 'anoisesrc=color=white:r=48000:d=0.03:seed=3', 'highpass=f=2500,afade=t=out:d=0.03', .03)
rebob = sint('rebob', 'aevalsrc=sin(2*PI*(900+500*sin(2*PI*17*t))*t)*0.5+(random(0)-0.5)*0.4:s=48000:d=0.5', 'highpass=f=700,afade=t=out:st=0.4:d=0.1', .5)
def jogo(p): p = S + p; assert os.path.exists(p), p; return p
AXE, SWI, ZH, Z1 = 'Combate/melee_hit_2h_axe_heavy_0{}.ogg', 'Combate/melee_whoosh_axe_heavy_0{}.ogg', 'Zumbis/zombiehit{}.wav', 'Zumbis/zombierand{}.wav'
# (arquivo, t, dB, dur máx)
E = [(jogo('Personagem/levelup.wav'), 14.6, -13, 1.4), (boom, 14.6, -6, None), (pop, 16.3, -5, None), (pop, 16.55, -5, None), (jogo('Personagem/levelup.wav'), 16.05, -13, 1.2), (boom, 0, -3, None), (jogo(AXE.format(1)), .28, 0, None), (jogo(ZH.format(1)), .34, -6, None), (jogo('Ambiente e Clima/thunder1.wav'), .3, -12, 1.4),
     (rebob, 1.5, -10, None), (boom, 2.0, -5, None), (pop, 2.25, -8, None), (jogo(Z1.format(1)), 2.3, -12, None), (jogo('Personagem/male_heavybreathpanic.wav'), 2.2, -13, 3.2),
     (jogo('Veiculos/zb_car_idle.wav'), 3.4, -16, 2.2), (pop, 3.6, -8, None), (jogo(Z1.format(2)), 4.2, -13, None),
     (sobe, 5.55, -14, None), (tique, 5.75, -8, None), (tique, 6.13, -8, None), (tique, 6.51, -8, None), (boom, 6.75, -3, None), (pop, 6.75, -6, None),
     (jogo('Zumbis/zombie_footstep_m_01.wav'), 7.25, -9, 1.0), (jogo(SWI.format(1)), 8.72, 8, None), (jogo(AXE.format(2)), 8.95, 1, None), (jogo(ZH.format(2)), 8.99, -6, None), (boom, 8.95, -6, None), (jogo('Zumbis/zombie_footstep_m_01.wav'), 9.5, -8, .5), (jogo(SWI.format(1)), 11.3, 6, None), (jogo(ZH.format(1)), 11.45, -5, None), (boom, 11.45, -8, None),
     (jogo(SWI.format(2)), 10.08, 8, None), (jogo(AXE.format(3)), 10.32, 1, None), (jogo(ZH.format(3)), 10.36, -6, None), (boom, 10.32, -4, None),
     (jogo(Z1.format(3)), 11.25, -9, None), (jogo(Z1.format(1)), 11.7, -11, None), (jogo('Personagem/distscream1.wav'), 12.25, -14, 1.2),
     (jogo('Zumbis/zombie_footstep_m_01.wav'), 13.35, -8, 1.1), (jogo('Veiculos/vehicle_door_close.wav'), 14.3, -5, None), (jogo('Veiculos/vehicle_start.wav'), 14.5, -2, None),
     (jogo('Veiculos/vehicle_engine_1.wav'), 14.9, -9, 2.2), (jogo('Veiculos/vehicle_skid.wav'), 15.2, -10, 1.3),
     (boom, 16.0, -3, None), (pop, 17.1, -5, None), (pop, 17.8, -5, None), (pop, 19.4, -5, None), (jogo('Personagem/levelup.wav'), 20.2, -12, 1.3), (boom, 20.2, -8, None)]
E += [(jogo('Personagem/heart.wav'), 2.0 + i * .625, -7, None) for i in range(8)]                 # coração no ritmo da vinheta vermelha
E += [(whoosh, c - .2, -12, None) for c in (1.5, 3.4, 4.6, 5.6, 7.2, 9.9, 11.2, 12.2, 13.3, 14.5, 16.0)]   # passagem em cada corte
E += [(tecla, 18.3 + i / 15, -12, None) for i in range(17)]                                      # digitando o comentário
ins, fil = [], []
for k, (p, t, db, d) in enumerate(E):
    ins += ['-i', p]; d = min(d, END - t) if d else None
    cut = f'atrim=0:{d},afade=t=out:st={max(0, d - .3):.3f}:d=0.3,' if d else ''; ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}volume={db}dB,adelay={ms}|{ms},aresample=async=1:first_pts=0[a{k}]')
n = len(E); ins += ['-stream_loop', '-1', '-i', jogo('Ambiente e Clima/ambientOutsideHeavyRain.ogg')]; MUS = 'assets/music/fight_or_flight.ogg'; ins += ['-i', MUS]
def lufs(p, extra=()):
    err = subprocess.run(['ffmpeg', '-hide_banner', *extra, '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', err)[-1])
fil.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume=-19dB[chuva]')
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'[chuva]amix=inputs={n + 1}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},acompressor=threshold=-20dB:ratio=3:attack=8:release=200[s]')
mg = -31 - lufs(MUS, ['-t', str(END)])
fil.append(f'[{n + 1}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={mg:.2f}dB,afade=t=in:d=0.3[m]')
fil.append(f'[s][m]amix=inputs=2:normalize=0,afade=t=out:st={END - .25}:d=0.25,atrim=0:{END}[o]')
TMP = f'{D}/bruto.wav'
ff(*ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP)
ga = -16 - lufs(TMP)
ff('-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.77:attack=2:release=50:level=disabled', '-ar', '48000', 'out/sorteio-sfx.wav')
print(f'ok: out/sorteio-sfx.wav ({lufs("out/sorteio-sfx.wav"):.1f} LUFS)')
