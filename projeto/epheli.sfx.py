# Trilha do curta "Helicóptero" (13/12): só sons do jogo (assets/sfx) + música do jogo, nos tempos do epheli.plano.json (skill cinema-3d).
# O helicóptero é só som (como no jogo): chega de longe, no plano dele (pelos olhos do helicóptero) o rotor toma tudo, e vai embora.
# v2: o som segue o corte (fogo alto nas chamas, longe no olhar do zumbi, mudo no helicóptero); os grilos param antes do mato mexer.
# v3 (Bruno 13/12, 2ª rodada: "alguns efeitos estão muito altos e repetitivos; estabilize o volume total e defina a importância de cada um"):
#   cada som entra num BARRAMENTO (natureza, fogo, personagem, zumbi, helicóptero) com um peso fixo de importância (IMPORTANCIA) e um
#   compressor próprio que segura o nível do grupo; menos repetição (batidas do coração, gemidos e passos em menor número, nunca o mesmo
#   arquivo duas vezes seguidas, cada repetição com tom e volume levemente diferentes); passos da corrida até a cabana e piso de madeira.
# v4 (Bruno 13/12, 3ª rodada): nenhum som de zumbi antes do helicóptero ir embora (o primeiro aparece aos 31 s); zumbis em menor número e
#   mais baixos (importância -5); o helicóptero é o sobrevoo do jogo (chopper2.ogg) como ele é — chega, passa e some no próprio arquivo —, sem
#   envelope nem grave somados; fogo mais baixo (-13); a porta: passos no piso, a batida (doorclose) e a tranca (lockDoor) do jogo.
# v7 (Bruno 13/12, 5ª rodada): 5,4 s de tensão aos 29,8 s (tudo depois anda +5,4 s): os grilos calam, o mato mexe à esquerda, atrás e perto da
#   trilha (cada um de um lado, cada vez mais perto), passos dele virando, respiração presa e o coração; agachado sob o rotor, a respiração tremida
#   do jogo; a voz dele com identidade (homem de uns 45 anos, cansado, contido: um pouco mais grave, quente, sem brilho, comprimida de perto) e o
#   pensamento com a mesma cadeia, centralizado e mais íntimo.
# v8 (Bruno 13/12, 6ª rodada): o balde (2,55 s novos aos 43,5 s: tudo depois anda): passos virando para o balde, a água balançando ao pegar,
#   o esforço do arremesso, a água no fogo (waterSplash do jogo, duas camadas), o fogo cala na hora, a brasa estala baixinho, o balde cai no chão
#   (metal do jogo); o 1º zumbi geme quando ele o acha na neblina (36,5).
# Uso (na pasta projeto/):  python epheli.sfx.py   -> out/heli-sfx.wav (-16 LUFS, pico -1,5 dBTP, música -33 LUFS)
import subprocess, os, re, json, math
PLANO = json.load(open('epheli.plano.json', encoding='utf-8'))
S = 'assets/sfx/'
F = 30
T = [p['t'] for p in PLANO['planos']]
END = (round((PLANO['fim'] + .3) * F) + 24) / F
c = lambda t: round(t + .2, 3)   # o corte do vídeo cai 0,2 s depois do t do plano (pos.py): o som muda no mesmo quadro
CT = [c(t) for t in T]
# 0 abertura, 1 chamas, 2 o mapa, 3 rosto, 4 por trás de longe, 5 levanta, 6 1ª pessoa, 7 travado (de baixo), 8 por trás, 9 helicóptero,
# 10 rosto, 11–14 tensão (v7: olhos, rosto, clareira de baixo, de lado), 15 olhos (vira para a trilha), 16 por cima do ombro dele (a silhueta),
# 17 ombro do 1º zumbi, 18 medo, 19 por trás (eles saem da mata), 20 o balde (v8), 21 joga a água no fogo (v8), 22 a porta (corre, entra, fecha), 23 final
R = lambda s: (math.sin(s * 91.7 + 17.3) * 43758.5453) % 1

# importância de cada grupo (dB somados ao grupo inteiro, depois do compressor do grupo). Voz e música ficam fora (regras do canal).
IMPORTANCIA = {'heli': -1, 'personagem': -4, 'zumbi': -5, 'natureza': -9, 'fogo': -13}
# som: (grupo, arquivo, início s, volume dB, duração máx s ou None, início no arquivo s, repetir?, pan -1..1, passa-baixa Hz ou None, tom)
SONS = []
def som(g, f, t, db, d=None, ss=0, rep=False, pan=0, lp=None, tom=1.0): SONS.append((g, f, round(t, 3), db, d, ss, rep, pan, lp, tom))
def seg(g, f, a, b, db, lp=None): som(g, f, a, db, b - a, a, True, 0, lp)   # trecho de um som contínuo (o mesmo ponto do arquivo: sem emenda)
def varia(g, arqs, tempos, db, pan=0, lp=None, sd=0, dv=2.0, tv=.05):   # repetição sem cara de cópia: alterna arquivos, tom e volume
    for k, t in enumerate(tempos):
        som(g, arqs[k % len(arqs)], t, db + (R(k + sd) - .5) * dv, pan=pan if not callable(pan) else pan(k), lp=lp, tom=1 + (R(k + sd + 50) - .5) * 2 * tv)

# v5 (revisão): fora os pássaros de dia (à noite não fazia sentido) e a batida de porta distante (sem fonte)
# v5 (revisão): o adelay deste ffmpeg desloca o relógio em vez de pôr silêncio; um grupo em que tudo começa tarde adiantava inteiro
# (as falas vinham 5 s antes e o fade final caía aos 43,9 s: o fim ficava mudo). aresample=async=1:first_pts=0 depois de cada adelay põe o silêncio.
# ---- natureza: vento sempre; grilos até o helicóptero passar (no plano dele não se ouve o chão) e calam de vez em 30,4 ----
seg('natureza', 'Ambiente e Clima/ambientOutsideWindyNight.ogg', 0, END, -6)
seg('natureza', 'Ambiente e Clima/ambientOutsideCricketsNight.ogg', 0, CT[9], -3); seg('natureza', 'Ambiente e Clima/ambientOutsideCricketsNight.ogg', CT[10], 30.2, -5)   # v7: calam logo depois do helicóptero (o silêncio antes do mato)
som('natureza', 'Ambiente e Clima/PZ_WolfHowl_01.wav', 1.0, -16, pan=-.6, lp=2500); som('natureza', 'Ambiente e Clima/PZ_Owl_01.wav', 3.2, -12, pan=.5)
som('natureza', 'Ambiente e Clima/PZ_Owl_01.wav', 16.4, -17, pan=-.5, lp=2800, tom=.96)                  # v6: a mata viva: a coruja de novo, mais longe
# v7 tensão: o mato mexe à esquerda (30,5), atrás à direita (32,0 e um 2º arbusto logo depois) e longe, perto da trilha (34,2): o 1º zumbi
som('natureza', 'Agricultura e Pesca/bushes2.ogg', 30.55, -4, pan=-.7)
som('natureza', 'Agricultura e Pesca/bushes1.ogg', 32.05, -5, pan=.55, lp=3200)
som('natureza', 'Agricultura e Pesca/bushes2.ogg', 32.45, -10, pan=.35, lp=2600, tom=.93)
som('natureza', 'Agricultura e Pesca/bushes1.ogg', 34.25, -9, pan=-.35, lp=2200, tom=.9)

# ---- fogo: um só som contínuo; o volume segue a câmera (perto nas chamas, longe no zumbi, nada dentro do helicóptero) ----
FOGO = 'Ambiente e Clima/campfire.wav'
APAGA = 46.92   # v8: a primeira água chega no fogo (epheli.js: TH = JOGA_T + 11 quadros)
for a, b, db, lp in [(0, CT[1], -16, 3000), (CT[1], CT[2], -3, None), (CT[2], CT[3], -5, None), (CT[3], CT[4], -6, None), (CT[4], CT[5], -15, 2200),
                     (CT[5], CT[6], -6, None), (CT[6], CT[7], -10, None), (CT[7], CT[8], -9, None), (CT[8], CT[9], -9, None),
                     (CT[10], CT[11], -7, None), (CT[11], CT[12], -12, None), (CT[12], CT[13], -10, None), (CT[13], CT[14], -11, None), (CT[14], CT[15], -11, None),
                     (CT[15], CT[16], -11, None), (CT[16], CT[17], -10, None), (CT[17], CT[18], -12, None), (CT[18], CT[19], -9, None),
                     (CT[19], CT[20], -8, None), (CT[20], CT[21], -6, None), (CT[21], CT[22], -3, None), (CT[22], CT[23], -7, None), (CT[23], END, -16, 2400)]:
    if a >= APAGA: continue
    seg('fogo', FOGO, a, min(b, APAGA + .3), db, lp)   # v8: a água apaga o fogo: o som para junto (o fade do trecho)
seg('fogo', FOGO, APAGA + .2, END, -26, 1400)                                                          # v8: a brasa, baixinho
seg('fogo', 'Ambiente e Clima/PZ_Fire.wav', CT[1], CT[2], -12)                                            # estalos no close das chamas

# ---- personagem: suspiro, levantar, passos (andando, recuando, correndo, piso da cabana), respiração e coração ----
som('personagem', 'Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', 4.5, -9)                           # v5: a espera (antes do pensamento)
som('personagem', 'Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', 13.05, -13, 1.2)                # v6: no esforço de subir (ele levanta a partir de 12,3 s)
GRAMA = ['Personagem/PZ_grassFoot_01.wav']
varia('personagem', GRAMA, [15.2 + n * .55 for n in range(6)], -11, sd=1)                              # v5: vai devagar até o meio da clareira
som('personagem', 'Personagem/male_heavybreathpanic.wav', 18.9, -15, 2.2, lp=2600)                    # trava olhando o céu: respiração curta, contida
som('personagem', 'Personagem/BH_MalePlayer_FreezingShivers_01.ogg', 21.2, -15, 2.6, lp=3000)         # v7: se encolhe sob o rotor, a respiração tremida
som('personagem', 'Personagem/BH_MalePlayer_FreezingShivers_02.ogg', 25.9, -12, 2.4)                  # v7: levanta tremendo quando o barulho vai embora
varia('personagem', GRAMA, [30.95, 31.3], -15, sd=5, lp=3500)                                          # v7 tensão: vira para o 1º barulho em dois passos
som('personagem', 'Personagem/male_heavybreathpanic.wav', 31.15, -13, 2.6, lp=2800)                    # v7 tensão: a respiração presa no rosto
varia('personagem', GRAMA, [32.45, 32.8, 33.15], -15, sd=7, lp=3500)                                   # v7 tensão: vira para o de trás
varia('personagem', GRAMA, [37.15 + n * .62 for n in range(5)], -13, sd=20, lp=3500)                  # recua devagar, de costas
varia('personagem', GRAMA, [35.82, 36.3], -15, sd=10, lp=3500)                                          # vira para a trilha em dois passos
# v8 o balde: vira para ele em passos, pega (a água balança), anda com ele, o esforço do arremesso, a água no fogo, o balde cai
varia('personagem', GRAMA, [43.68, 44.0, 44.32], -13, sd=30, lp=3500)
som('personagem', 'Itens e Comida/PZ_GetWater.wav', 45.1, -15, .9, lp=3000)
varia('personagem', GRAMA, [45.95, 46.3], -12, sd=33, lp=3500)
som('personagem', 'Itens e Comida/PZ_GetWater.wav', 46.0, -19, .6, ss=.5, lp=2500, tom=.9)
som('personagem', 'Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', 46.6, -12, 1.0)
som('personagem', 'Agricultura e Pesca/waterSplash.ogg', APAGA - .05, -1)
som('personagem', 'Agricultura e Pesca/waterSplash.ogg', APAGA + .06, -6, lp=2200, tom=.72)
som('personagem', 'Jogo B42/object_barricade_metal_place_01.ogg', 47.45, -7, tom=1.15)
varia('personagem', GRAMA, [47.57 + n * .27 for n in range(4)], -7, sd=40, tv=.07)                     # corre para a cabana
varia('personagem', ['Personagem/PZ_WoodFoot_01.wav'], [48.81, 49.05], -8, sd=60)                       # entra: piso de madeira
som('personagem', 'Portas e Janelas/doorclose.wav', 49.81, -3)                                         # bate a porta (porta 3D fecha aos 49,85 s)
som('personagem', 'Portas e Janelas/lockDoor.ogg', 50.4, -8)                                         # e tranca
som('personagem', 'Personagem/male_heavybreathpanic.wav', CT[18] + .3, -9, 2.4)
som('personagem', 'Personagem/male_outofbreath_01.wav', 50.85, -13, 2.6, lp=1800)                       # ofegante lá dentro (abafado)
varia('personagem', ['Personagem/heart.wav'], [31.5 + k * .95 for k in range(4)], -14, sd=70, dv=1.2, tv=.02)   # v7 tensão: o coração começa baixo
varia('personagem', ['Personagem/heart.wav'], [39.8 + k * .86 for k in range(4)] + [43.3 + k * .64 for k in range(7)], -10, sd=80, dv=1.2, tv=.02)

# ---- zumbis (v4; v7 +5,4 s): nada antes de 36 s. O primeiro: um gemido longe e abafado quando ele sai da neblina, passos só no plano do ombro dele;
#      depois três gemidos espaçados de lados diferentes; o ambiente de zumbi só no fim; final: um coro de 10 que cresce, sem repetir em seguida ----
som('zumbi', 'Zumbis/zombierand5.wav', 36.5, -15, pan=.1, lp=1300)   # v8: quando o olhar dele para no zumbi da neblina
som('zumbi', 'Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', CT[17] + .6, -11, pan=.1, lp=3200)
varia('zumbi', ['Zumbis/zombie_footstep_m_01.wav', 'Zumbis/zombie_footstep_m_02.wav'], [CT[17] + .3 + k * .95 for k in range(3)], -15, pan=.1, sd=100)
for f, t, db, pn in [('Zumbis/fzombierand2.wav', 41.3, -13, -.6), ('Zumbis/PZ_MaleZombie_02.wav', 43.1, -12, .6), ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', 44.5, -12, -.3), ('Zumbis/zombierand6.wav', 46.2, -13, .5)]:
    som('zumbi', f, t, db, pan=pn)
seg('zumbi', 'Zumbis/zombieambient1.ogg', CT[19], END, -17)
GEM = ['Zumbis/zombierand1.wav', 'Zumbis/PZ_Female_zombie_01.wav', 'Zumbis/zombierand2.wav', 'Zumbis/PZ_MaleZombie_01.wav', 'Zumbis/fzombierand1.wav',
       'Zumbis/zombierand3.wav', 'Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', 'Zumbis/PZ_MaleZombie_03.wav', 'Zumbis/fzombierand3.wav', 'Zumbis/zombierand7.wav']
for k in range(10):   # final: 10 gemidos, cada arquivo uma vez, abrindo o passa-baixa conforme a câmera sobe e os vê
    u = k / 9; t = CT[23] + .5 + (u ** .9) * 5.8 + R(k) * .25
    som('zumbi', GEM[k], t, -18 + 7 * u + (R(k + 40) - .5) * 2, pan=round(R(k + 80) * 1.6 - .8, 2), lp=1300 + int(4000 * u), tom=1 + (R(k + 90) - .5) * .1)
varia('zumbi', ['Zumbis/zombie_footstep_m_01.wav', 'Zumbis/zombie_footstep_m_02.wav'], [CT[23] + .6 + k * .55 + R(k + 120) * .15 for k in range(12)], -20,
      pan=lambda k: round(R(k + 160) * 1.6 - .8, 2), sd=130, dv=3, tv=.08)
varia('zumbi', ['Agricultura e Pesca/bushes1.ogg', 'Agricultura e Pesca/bushes2.ogg'], [CT[23] + 1.0 + k * 2.2 for k in range(3)], -18,
      pan=lambda k: [-.6, .6, -.2][k], sd=170, tv=.06)                                             # a mata inteira mexendo

# ---- o helicóptero (chopper2 do jogo): começa longe, no plano dele fica no máximo (o chão some), depois vai embora ----
HELI = S + 'Gerador e Helicoptero/chopper2.ogg'
# o arquivo do jogo já é um sobrevoo inteiro (45 s: chega de longe, pico entre 18 e 24 s, vai embora); começa em H0 para o pico cair no plano
# dele. Só o ganho do grupo, uma entrada suave e +3 dB no plano pelos olhos do helicóptero (a câmera está nele).
H0, HPICO0, HPICO1 = 3.6, CT[9], CT[10]
VOL = f"if(between(t,{HPICO0 - H0},{HPICO1 - H0}),1.41,1)"
FALAS = [(x['id'], x['t'], x['texto']) for x in PLANO['falas']]
VOZ = {x['id']: x['voz'] for x in PLANO['falas']}   # v7: a cadeia sai da voz da fala (a/b), não da letra do id
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
GV = {a: (-18 if VOZ[a] == 'a' else -21) - _lufs(f'out/heli-voz/{a}.wav') for a, *_ in FALAS}
GRITOS = {'a3', 'a4', 'a5'}   # gritos ao ar livre: eco largo da mata
FIM, FIM_D = (round((T[-1] + .3) * F) - 3 + round((PLANO['fim'] - T[-1]) * F) - 45 + 6) / F, 1.4   # fecha junto com o preto do último plano
ins, fil, grupos = [], [], {g: [] for g in IMPORTANCIA}
for k, (g, f, t, db, d, ss, rep, pn, lp, tom) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    tm = f'asetrate={48000 * tom:.0f},aresample=48000,' if abs(tom - 1) > .002 else ''
    ms = int(max(0, t) * 1000)
    pan = f',pan=stereo|c0={min(1, 1 - pn):.2f}*c0|c1={min(1, 1 + pn):.2f}*c1' if pn else ''
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{tm}{f"lowpass=f={lp}," if lp else ""}volume={db}dB{pan},adelay={ms}|{ms},aresample=async=1:first_pts=0[a{k}]')
    grupos[g].append(f'[a{k}]')
ns = len(SONS)
ins += ['-i', HELI]; ih = ns
fil.append(f"[{ih}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END - H0},asetpts=PTS-STARTPTS,volume=-3dB,volume='{VOL}':eval=frame,"
           f"afade=t=in:d=2,adelay={int(H0 * 1000)}|{int(H0 * 1000)},aresample=async=1:first_pts=0,apad=whole_dur={END}[x_heli]")   # v5: o rotor dura o vídeo inteiro (silêncio depois do arquivo do jogo)
grupos['heli'].append('[x_heli]')
# cada grupo: soma, compressor do grupo (segura picos e o nível fica estável) e o peso de importância
for g, rot in grupos.items():
    fil.append(''.join(rot) + (f'amix=inputs={len(rot)}:normalize=0:duration=longest,' if len(rot) > 1 else 'anull,') +
               f'apad=whole_dur={END},atrim=0:{END},acompressor=threshold=-24dB:ratio=3:attack=15:release=350:makeup=1,volume={IMPORTANCIA[g]}dB[g_{g}]')
fil.append(''.join(f'[g_{g}]' for g in grupos) + f'amix=inputs={len(grupos)}:normalize=0,acompressor=threshold=-20dB:ratio=2.5:attack=20:release=400:makeup=1[s0]')
MUS = 'assets/music/the_inevitable.ogg'; ins += ['-i', MUS]; im = ns + 1
for a, *_ in FALAS: ins += ['-i', f'out/heli-voz/{a}.wav']
# v7 (Bruno: "pense numa voz/tom para o personagem e já aplique"): a mesma cadeia em todas as falas dele = a identidade. Homem de uns 45 anos,
# cansado e contido (ele se esconde, nunca grita): meio tom mais grave (com o tempo corrigido: a legenda medida no áudio continua valendo),
# corpo quente nos graves, sem o brilho dos agudos, comprimido de perto. O pensamento é a mesma voz, ainda mais grave, centralizada e íntima.
IDENT = 'highpass=f=85,equalizer=f=170:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1.4:g=-2.5,asetrate=48000*0.965,aresample=48000,atempo=1.0363,acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=2'
for j, (a, t0, _) in enumerate(FALAS):
    ms = int(t0 * 1000); src = f'[{im + 1 + j}:a]aresample=48000,aformat=channel_layouts=stereo,volume={GV[a]:.2f}dB,{IDENT},lowpass=f=9500,afade=t=in:d=0.03'
    if a == 'a5': fil.append(f'{src},lowpass=f=1600,volume=-9dB,aecho=0.8:0.7:260|600:0.35|0.2,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')   # ouvido lá de cima, dentro do rotor
    elif a in GRITOS: fil.append(f'{src},aecho=0.8:0.6:180|420:0.28|0.16,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')
    elif VOZ[a] == 'a': fil.append(f'{src},aecho=0.8:0.5:60:0.12,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')
    else:   # a voz na cabeça: sussurro colado no ouvido, um pouco mais grave
        fil.append(f'{src},asetrate=48000*0.975,aresample=48000,atempo=1.0256,lowpass=f=7200,aecho=0.8:0.55:45|110:0.2|0.12,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,apad=whole_dur={END},atrim=0:{END},asplit=2[v][vk]')
fil.append('[s0][vk]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=450:makeup=1[s]')   # os efeitos abaixam sob a voz
fil.append(f"[{im}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={-33 - _lufs(MUS, END):.2f}dB,"
           f"volume='if(lt(t,{HPICO0}),0.55,if(lt(t,{HPICO1}),0.15,if(lt(t,{CT[23]}),0.6,1)))':eval=frame,afade=t=in:d=3,afade=t=out:st={FIM - 1:.2f}:d={FIM_D + 1:.2f}[m]")
fil.append(f'[v][s][m]amix=inputs=3:normalize=0:duration=longest,asetpts=N/SR/TB,afade=t=out:st={FIM:.2f}:d={FIM_D:.2f}:curve=qsin,alimiter=limit=0.84:attack=3:release=60[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/heli-mix-bruto.wav'
FILTRO = 'out/heli-filtro.txt'; open(FILTRO, 'w', encoding='utf-8').write(';'.join(fil))   # v8: o filtro vai por arquivo (na linha de comando passava do limite do Windows)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-/filter_complex', FILTRO, '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
# 2ª passada: ganho LINEAR até -16 LUFS + limitador para o pico -1,5 dBTP
I = _lufs(TMP); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.66:attack=2:release=50:level=disabled', '-ar', '48000', 'out/heli-sfx.wav'], check=True)
os.remove(TMP); os.remove(FILTRO); print(f'ok: out/heli-sfx.wav ({END:.1f} s; {ns} sons em {len(grupos)} grupos; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
