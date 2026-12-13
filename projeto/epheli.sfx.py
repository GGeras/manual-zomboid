# Trilha do curta "Helicóptero" (13/12): só sons do jogo (assets/sfx) + música do jogo, nos tempos do epheli.plano.json (skill cinema-3d).
# O helicóptero é só som (como no jogo): chega de longe, no plano dele (pelos olhos do helicóptero) o rotor toma tudo, e vai embora.\n# v2 (Bruno 13/12): o som segue o corte — fogo alto nas chamas, longe no olhar do zumbi, mudo no helicóptero; os grilos param antes do mato mexer;\n# no final um coro de gemidos e passos espalhado nos dois lados cresce até o preto.
# Uso (na pasta projeto/):  python epheli.sfx.py   -> out/heli-sfx.wav (-16 LUFS, pico -1,5 dBTP, música -33 LUFS)
import subprocess, os, re, json
PLANO = json.load(open('epheli.plano.json', encoding='utf-8'))
S = 'assets/sfx/'
F = 30
T = [p['t'] for p in PLANO['planos']]
END = (round((PLANO['fim'] + .3) * F) + 24) / F
CUT = [round((t + .3) * F) - 3 for t in T]
q = lambda plano, lf, ataque=0: round((CUT[plano] + lf) / F - ataque, 3)
c = lambda t: round(t + .2, 3)   # o corte do vídeo cai 0,2 s depois do t do plano (pos.py): o som muda no mesmo quadro
CT = [c(t) for t in T]            # 0 abertura, 1 chamas, 2 rosto, 3 zumbi na mata, 4 levanta, 5 1ª pessoa, 6 grita, 7 helicóptero, 8 rosto, 9 olhos, 10 ombro, 11 medo, 12 final
# passos dele no capim (epheli.js: anda de 15,0 a 18,3 s)
PASSOS = [15.15 + n * .36 for n in range(9)]
R = lambda s: (__import__('math').sin(s * 91.7 + 17.3) * 43758.5453) % 1

# (arquivo, início s, volume dB, duração máx s ou None, início no arquivo s, repetir?, pan -1..1, passa-baixa Hz ou None)
def seg(f, a, b, db, lp=None, ss=0): return (f, a, db, b - a, ss + a, True, 0, lp)   # trecho de um som contínuo (o mesmo ponto do arquivo: sem emenda)
FOGO = 'Ambiente e Clima/campfire.wav'
SONS = [
  # a mata à noite: vento e grilos; do alto (abertura) o fogo é um estalo distante
  ('Ambiente e Clima/ambientOutsideWindyNight.ogg', 0, -15, END, 0, True, 0, None),
  seg('Ambiente e Clima/ambientOutsideCricketsNight.ogg', 0, CT[7], -9), seg('Ambiente e Clima/ambientOutsideCricketsNight.ogg', CT[8], 30.4, -10),   # no helicóptero não se ouve o chão
  ('Ambiente e Clima/PZ_WolfHowl_01.wav', 1.0, -24, None, 0, False, -.6, 2500), ('Ambiente e Clima/PZ_Owl_01.wav', 3.0, -18, None, 0, False, .5, None),
  # a fogueira: o volume segue a câmera (perto nas chamas, longe no olhar do zumbi, nada dentro do helicóptero)
  seg(FOGO, 0, CT[1], -24, 3000), seg(FOGO, CT[1], CT[2], -2), seg('Ambiente e Clima/PZ_Fire.wav', CT[1], CT[2], -12), seg(FOGO, CT[2], CT[3], -8),
  seg(FOGO, CT[3], CT[4], -21, 2200), seg(FOGO, CT[4], CT[5], -10), seg(FOGO, CT[5], CT[6], -15), seg(FOGO, CT[6], CT[7], -14),
  seg(FOGO, CT[8], CT[9], -13), seg(FOGO, CT[9], CT[12], -16), seg(FOGO, CT[12], END, -24, 2500),
  ('Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', 8.6, -13, None, 0, False, 0, None),                       # rosto: suspiro
  # pelos olhos do zumbi: a respiração dele colada na câmera, mato mexendo
  ('Zumbis/zombierand4.wav', CT[3] + .3, -22, 1.6, 0, False, .25, 1800), ('Agricultura e Pesca/bushes1.ogg', CT[3] + .9, -20, None, 0, False, .4, None),
  ('Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', 12.9, -15, 1.4, 0, False, 0, None),                      # levanta
  ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 15.4, -17, 4, 18, False, -.3, None),                         # o rotor espanta os pássaros
] + [('Personagem/PZ_grassFoot_01.wav', t, -14, None, 0, False, 0, None) for t in PASSOS] + [
  # depois do helicóptero: os grilos param (30,4), silêncio, um mato mexe atrás dele e algo bate na madeira longe
  ('Agricultura e Pesca/bushes2.ogg', 30.9, -13, None, 0, False, -.7, None), ('Portas e Janelas/Thumpdistant01.wav', 32.2, -20, None, 0, False, .6, 1500),
  ('Agricultura e Pesca/bushes1.ogg', 33.0, -15, None, 0, False, .5, None),
  # o primeiro sai da mata (ombro): gemido de frente, passos nas folhas
  ('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', CT[10] + .4, -14, None, 0, False, .1, None), ('Zumbis/zombierand5.wav', 35.6, -17, None, 0, False, -.5, None),
] + [(f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', CT[10] + .2 + k * .55, -20, None, 0, False, .1, None) for k in range(6)] + [
  # medo: coração e respiração curta; gemidos de todos os lados
  ('Personagem/male_heavybreathpanic.wav', CT[11] + .5, -13, 2.2, 0, False, 0, None),
] + [('Personagem/heart.wav', 34.2 + k * (.9 if k < 4 else .62), -12 + min(k, 5) * .5, None, 0, False, 0, None) for k in range(12)] + [
  (z, t, db, None, 0, False, pn, None) for z, t, db, pn in [('Zumbis/fzombierand2.wav', 37.4, -15, -.8), ('Zumbis/PZ_MaleZombie_02.wav', 38.3, -14, .7),
    ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', 39.2, -13, -.3), ('Zumbis/zombierand6.wav', 40.1, -14, .9)]]
# final (sobe e recua): um coro de gemidos e passos que cresce até o preto, espalhado nos dois lados (as hordas chegam de todas as trilhas)
GEM = ['Zumbis/zombierand1.wav', 'Zumbis/zombierand2.wav', 'Zumbis/zombierand3.wav', 'Zumbis/zombierand7.wav', 'Zumbis/fzombierand1.wav', 'Zumbis/fzombierand3.wav',
       'Zumbis/PZ_MaleZombie_01.wav', 'Zumbis/PZ_MaleZombie_03.wav', 'Zumbis/PZ_Female_zombie_01.wav', 'Zumbis/PZ_Female_zombie_02.wav', 'Jogo B42/zombie_vocal_B_aggro_V2_03.ogg']
for k in range(34):
    u = k / 33; t = CT[12] + .2 + (u ** .8) * 8.4 + R(k) * .3
    SONS.append((GEM[k % len(GEM)], round(t, 2), -24 + 10 * u + R(k + 40) * 3, None, 0, False, round(R(k + 80) * 2 - 1, 2), 1200 + int(5000 * u)))
for k in range(44):
    t = CT[12] + .3 + k * .19 + R(k + 120) * .1
    SONS.append((f'Zumbis/zombie_footstep_m_0{1 + k % 2}.wav', round(t, 2), -27 + 7 * k / 43, None, 0, False, round(R(k + 160) * 2 - 1, 2), None))
SONS.append(('Zumbis/zombieambient1.ogg', CT[9], -20, END - CT[9], 0, True, 0, None))

# ---- o helicóptero (chopper2 do jogo): começa longe, no plano dele fica no máximo (o chão some), depois vai embora ----
HELI = S + 'Gerador e Helicoptero/chopper2.ogg'
H0, HPICO0, HPICO1, H1 = 8.0, CT[7], CT[8], 38.0
VOL = (f"if(lt(t,{HPICO0 - H0}),pow(10,(-40+34*pow(t/{HPICO0 - H0},1.7))/20),"
       f"if(lt(t,{HPICO1 - H0}),1,pow(10,(-8-34*pow(min(1,(t-{HPICO1 - H0})/{H1 - HPICO1}),.7))/20)))")
PAN = f"min(1,max(0,(t-{HPICO0 - H0 - 2})/{HPICO1 - HPICO0 + 4}))"   # 0 = esquerda (vem), 1 = direita (vai)

FALAS = [(x['id'], x['t'], x['texto']) for x in PLANO['falas']]
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
GV = {a: (-18 if a[0] == 'a' else -21) - _lufs(f'out/heli-voz/{a}.wav') for a, *_ in FALAS}
GRITOS = {'a3', 'a4', 'a5'}   # gritos ao ar livre: eco largo da mata
FIM, FIM_D = (round((T[-1] + .3) * F) - 3 + round((PLANO['fim'] - T[-1]) * F) - 45 + 6) / F, 1.4   # fecha junto com o preto do último plano
ins, fil = [], []
for k, (f, t, db, d, ss, rep, pn, lp) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    ms = int(max(0, t) * 1000)
    pan = f',pan=stereo|c0={min(1, 1 - pn):.2f}*c0|c1={min(1, 1 + pn):.2f}*c1' if pn else ''
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{f"lowpass=f={lp}," if lp else ""}volume={db}dB{pan},adelay={ms}|{ms}[a{k}]')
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
    if a == 'a5': fil.append(f'{src},lowpass=f=1600,volume=-9dB,aecho=0.8:0.7:260|600:0.35|0.2,adelay={ms}|{ms}[v{j}]')   # ouvido lá de cima, dentro do rotor
    elif a in GRITOS: fil.append(f'{src},aecho=0.8:0.6:180|420:0.28|0.16,adelay={ms}|{ms}[v{j}]')
    elif a[0] == 'a': fil.append(f'{src},aecho=0.8:0.5:60:0.12,adelay={ms}|{ms}[v{j}]')
    else:   # a voz na cabeça: sussurro colado no ouvido, um pouco mais grave
        fil.append(f'{src},asetrate=48000*0.94,aresample=48000,atempo=1.064,pan=stereo|c0=0.55*c0|c1=1.0*c1,aecho=0.8:0.5:55|130:0.18|0.1,adelay={ms}|{ms}[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,apad=whole_dur={END},atrim=0:{END},asplit=2[v][vk]')
fil.append('[s0][vk]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=450:makeup=1[s]')   # o rotor abaixa sob a voz
fil.append(f"[{im}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={-33 - _lufs(MUS, END):.2f}dB,"
           f"volume='if(lt(t,{HPICO0}),0.55,if(lt(t,{HPICO1}),0.15,if(lt(t,{CT[12]}),0.6,1)))':eval=frame,afade=t=in:d=3,afade=t=out:st={FIM - 1:.2f}:d={FIM_D + 1:.2f}[m]")
fil.append(f'[v][s][m]amix=inputs=3:normalize=0,afade=t=out:st={FIM:.2f}:d={FIM_D:.2f}:curve=qsin,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/heli-mix-bruto.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
# 2ª passada: ganho LINEAR até -16 LUFS + limitador para o pico -1,5 dBTP
I = _lufs(TMP); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.66:attack=2:release=50:level=disabled', '-ar', '48000', 'out/heli-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/heli-sfx.wav ({END:.1f} s; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
