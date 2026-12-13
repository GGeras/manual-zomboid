# Trilha do curta "Ferro-velho" (13/12): só sons do jogo (catálogo, assets/sfx) + música do jogo, nos tempos de epferro.plano.json e epferro.js.
# rev. 6: abertura com as falas dele (pensamento; voz provisória Piper em out/ferro-voz/{id}.wav) e o rotor do helicóptero longe. Uso (na pasta projeto/):  python epferro.sfx.py   -> out/ferro-sfx.wav (-16 LUFS, pico -1,5 dBTP, música -33 LUFS)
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
# linha do tempo = epferro.js (linha()); rev. 8: os cortes vêm da "marca" do plano (o pensamento é no conserto, sem abertura à parte)
CM = lambda m: CUT[next(i for i, p in enumerate(PLANO['planos']) if p.get('marca') == m)]
UP, ALARME = CM('levanta') + 20, CM('alarme') + 20
WIPE, SUSTO, ALIVIO = UP + 62, ALARME + 3, CM('anda') + 30
# a luta (rev. 3) vem de plano.acao, igual ao epferro.js: golpes, calma e os deslocamentos dele (passos no chão)
A = PLANO['acao']; QF = lambda s: round((s + .3) * F) - 3
# rev. 11: golpes = uma lista por zumbi (o último mata); clipe e quadro do impacto iguais ao epferro.js (golpeDe)
ATQ = {'s_attack1h': 12, 's_attack1h2': 9, 's_attack1h3': 8}
golpe_de = lambda z, n: (['s_attack1h3', 's_attack1h2', 's_attack1h'][n] if z == 2 else ['s_attack1h', 's_attack1h2'][z])
GOLPES = [(QF(s), z, n, n == len(g) - 1, ATQ[golpe_de(z, n)]) for z, g in enumerate(A['golpes']) for n, s in enumerate(g)]
CALMA = QF(A['calma'])
LUG = {k: tuple(v) for k, v in A['lugares'].items()}; VEL = {'anda': 1.4, 'corre': 3.6, 'cansado': 1.0}; RAMPA = .2   # rev. 11: lugares do plano
def trap(u):
    u = min(1, max(0, u)); r = RAMPA; v = 1 / (1 - r)
    return v * u * u / (2 * r) if u < r else 1 - v * (1 - u) ** 2 / (2 * r) if u > 1 - r else v * (u - r / 2)
PASSOS = []; de = LUG['P0']
for s0, nome, tipo, *ch in A['anda']:
    b2 = LUG[nome]; d = ((b2[0] - de[0]) ** 2 + (b2[1] - de[1]) ** 2) ** .5; f0 = QF(s0); f1 = QF(ch[0]) if ch else f0 + round(d / (VEL[tipo] * (1 - RAMPA)) * F)
    passo = {'anda': .68, 'cansado': .68, 'corre': 2.0}[tipo]; prox = passo * .5   # rev. 11: o passo do clipe (meio ciclo: 10 quadros × PASSO)
    for f in range(f0, f1 + 1):   # um passo a cada meio ciclo do clipe (distância andada)
        if trap((f - f0) / (f1 - f0)) * d >= prox: PASSOS.append((f, tipo)); prox += passo
    de = b2
FIM = (round((PLANO['fim'] + .3) * F) - 3 - 75) / F
DUR = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))
FIM_FALA = lambda fid: next(round(x['t'] + DUR(f'out/ferro-voz/{fid}.wav'), 3) for x in PLANO['falas'] if x['id'] == fid)    # o preto começa 75 quadros antes do fim
# alarme de carro do jogo (FMOD Vehicle/Alarm, ZomboidSound.bank): extraído para assets/sfx/Veiculos; sem ele, a trilha sai sem alarme e avisa
ALARME_ARQ = next((f for f in ('Veiculos/vehicle_car_alarm_01.wav', 'Veiculos/vehicle_car_alarm_01.ogg') if os.path.exists(S + f)), None)

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo em s, repetir?)
# rev. 4 ("dublagem inicial bugada"): uma voz só (BH, a do personagem do jogo) e a chave de boca do jogo (player_building_wrench) no conserto.
# rev. 5 ("efeitos bugados, ruídos, agudos e repetitivos"): fora o vento quente (chiado: ~70% da energia acima de 5 kHz, o filme inteiro),
# as cigarras (agudas, em loop), a catraca da chave em loop de 4 s e os 16 passos de zumbi em série; o fundo é o vento do jogo (grave)
SONS = [
  ('Agricultura e Pesca/ambientOutsideWindyDay.ogg', 0, 6, END, 0, True),
  ('Ambiente e Clima/ambientOutsideDayBirds.ogg', 0, -4, 27.5, 0, False),   # rev. 7: o arquivo tem 27,8 s (não corta seco)
] + [(f'Casa e Construcao/player_building_wrench_{n}.ogg', t, db + (14 if n == 'start_01' else 7), None, 0, False, f'asetrate=48000*{r},aresample=48000') for n, t, db, r in [   # rev. 8: a chave para enquanto ele olha o céu
    # rev. 15 (revisão de som): os arquivos do jogo são baixos (pico -18 e -8 dBFS): a -20 dB a chave sumia embaixo do vento; +14/+7 dB e
    # altura variada (o mesmo par se repetia 7 vezes igual); o último aperto (20,9 s) agora fecha antes de ele levantar
    ('start_01', 1.4, -20, 1), ('end_01', 3.3, -21, 1), ('start_01', 6.0, -21, .96), ('end_01', 9.1, -20, 1.03), ('start_01', 11.4, -22, 1.04), ('end_01', 13.6, -21, .97),
    ('start_01', 20.9, -22, .98), ('end_01', 21.8, -22, 1.02)]] + [
  # rev. 11: depois da fala do susto ("Não... agora não!"); rev. 15: entrava 0,7 s antes de a fala acabar (comia o "não!"): agora no fim do áudio dela
  ('Personagem/BH_MalePlayer_HeavyBreathingHigh_01.ogg', FIM_FALA('a6') + .1, -16, 2.6, 0, False),
  # rev. 10: sem o suspiro do começo da 1ª pessoa (00:34): ali entra a fala "Vem... um de cada vez."
] + [(z, g(ALARME + a, -AT), db, None, 0, False) for z, a, db in [('Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', 62, -12), ('Zumbis/PZ_MaleZombie_02.wav', 90, -14),
    ('Zumbis/PZ_Female_zombie_01.wav', 120, -14), ('Zumbis/zombierand5.wav', 250, -13)]]   # rev. 8: sem o de 200 (embolava com o suspiro de alívio); rev. 10: a de 150 foi para 120 (antes da fala de 00:33)
SONS += [('Personagem/PZ_grassFoot_01.wav', g(f, -AT), {'anda': -19, 'cansado': -20, 'corre': -15}[t] + (0, -2.5, -1, -3.5)[k % 4], None, 0, False) for k, (f, t) in enumerate(PASSOS)]   # rev. 5: volume variado
# rev. 15 (revisão de som: "repetição"): eram 5 golpes com o MESMO HeadSmash e o MESMO batSwing. Agora: a chave é metal, então o golpe que não
# mata é o martelo pesado do B42 (melee_hit_small_hammer_heavy) ou a pancada seca (bathit); o que mata soma o HeadSmash (osso) ao martelo; cada
# um com altura própria (±5%); a queda do corpo é o baque do zumbi no chão (zombieImpact) com o splat baixo por cima (antes só o splat, molhado)
PIT = lambda j: f'asetrate=48000*{(1.0, .95, 1.05, .97, 1.03, .93, 1.06)[j % 7]},aresample=48000'
for j, (k, z, n, ult, HIT) in enumerate(GOLPES):   # golpe: esforço, chiado da chave, pancada na cabeça; o que mata: corpo no chão (rev. 11: o 3º leva três)
    SONS += [(f'Personagem/BH_MalePlayer_MeleeHeavySlow_0{(1, 4, 7)[j % 3]}.ogg', g(k - HIT + 2, -AT), -14 + (1.5 if ult else 0), None, 0, False),
             ('Combate/batSwing.wav', g(k - HIT + 5, -AT), -17, None, 0, False, PIT(j + 3)),
             ('Jogo B42/melee_hit_small_hammer_heavy_01.ogg' if ult or j % 2 == 0 else 'Combate/bathit.wav', g(k, -AT), -12.5 if ult else -12, None, 0, False, PIT(j)),
             (f'Zumbis/zombiehit{(z + n) % 3 + 1}.wav', g(k + 2, -AT), -13, None, 0, False)]
    if ult: SONS += [('Combate/PZ_HeadSmash_01.wav', g(k, -AT), -13.5, None, 0, False, PIT(j + 1)),   # rev. 15: somado ao martelo estourava o AAC (41,7 s)
                     ('Zumbis/zombieImpact.wav', g(k + 24, -AT), -17, None, 0, False, 'lowpass=f=2500'), ('Combate/splat1.wav', g(k + 23, -AT), -25, None, 0, False)]
# rev. 10: respiração curta (1,5 s) para a fala "Eram só três... ainda bem." (47,0 s) e o suspiro depois dela
SONS += [('Personagem/BH_MalePlayer_HeavyBreathingLow_02.ogg', g(CALMA, -AT), -14, 1.5, 0, False), ('Personagem/BH_MalePlayer_SubtleReliefSigh_01.ogg', g(CALMA + 112, -AT), -13, None, 0, False)]
# rev. 15: os planos PELOS OLHOS do zumbi não tinham passo nenhum (a câmera anda e nada se ouve): o passo arrastado do jogo (zombie_footstep_m_02),
# meio ciclo de 0,6 s, altura variada, a partir do corte até o próximo
for i, p in enumerate(PLANO['planos'][:-1]):
    if p['camera'] != 'zumbi' or CUT[i + 1] - CUT[i] < F: continue   # o contraplano curto da luta (0,85 s) é o zumbi parado apanhando
    t, b, k = CUT[i] / F + AT + .25, CUT[i + 1] / F + AT - .05, 0
    while t < b:
        SONS.append(('Zumbis/zombie_footstep_m_02.wav', round(t, 3), -17 - (k % 2) * 2.5, None, 0, False, f'asetrate=48000*{(1, .94, 1.04, .97)[k % 4]},aresample=48000'))
        t += .6 + (k * 7 % 3) * .04; k += 1
# rev. 15: o coração (heart.wav do jogo, o do pânico) do susto até o 1º golpe: acelera de 0,82 s para 0,6 s entre batidas, grave e baixo
t, t1 = FIM_FALA('a6') + .5, QF(A['golpes'][0][0]) / F + AT - .5
while t < t1:
    u = (t - FIM_FALA('a6')) / (t1 - FIM_FALA('a6'))
    SONS.append(('Personagem/heart.wav', round(t, 3), -21 + 4 * u, None, 0, False, 'lowpass=f=320')); t += .82 - .22 * u
SONS += [('Personagem/BH_MalePlayer_ExerciseGrunts_03.ogg', g(QF(A['pega']) - 10, -AT), -17, None, 0, False)]   # rev. 8: o esforço de levantar a bateria (5 kg)
# a horda: gemidos que crescem na subida da câmera
# rev. 8: a horda está LONGE (12 a 60 m da cerca; rev. 12: os da frente já chegam): entra quando a câmera sobe de verdade (2º tempo da curva 'duas') e abafada
SOBE = T[-1] + .55 * PLANO['planos'][-1].get('dura', 11.6)
SONS += [(z, round(SOBE + k * .55, 3), -25 + min(k, 10) * .6, None, 0, False, 'lowpass=f=1300,lowpass=f=1800') for k, z in enumerate(['Zumbis/zombierand2.wav', 'Zumbis/zombierand5.wav',
    'Zumbis/zombierand7.wav', 'Zumbis/fzombierand1.wav', 'Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', 'Zumbis/PZ_MaleZombie_02.wav', 'Zumbis/zombierand2.wav',
    'Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', 'Zumbis/PZ_Female_zombie_01.wav', 'Zumbis/zombierand7.wav', 'Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', 'Zumbis/zombierand5.wav'])]
# rev. 12: a primeira fila da horda chega ao alambrado a partir de ~58,5 s e bate na cerca (z_doorbang): pancadas de metal do jogo, longe e
# abafadas, cada vez mais juntas (mais zumbis chegando)
BATE = ['Jogo B42/object_barricade_metal_hit_01.ogg', 'Portas e Janelas/Thumpdistant01.wav', 'Portas e Janelas/thump2.wav']
t, k = PLANO['fim'] - 7.9, 0   # rev. 16: relativo ao fim (era 58,6 com o fim em 66,5)
while t < END - .4:
    SONS.append((BATE[k % 3], round(t, 3), -27 + min(k, 12) * .35 + (k * 7 % 3) * -1.2, None, 0, False, 'lowpass=f=1500'))
    t += max(.28, .75 - k * .04) + (k * 37 % 10) * .02; k += 1
# rev. 13 (Bruno: "abaixe o alarme conforme a câmera sobe"): o alarme cai 16 dB junto da 2ª metade da subida (curva 'duas' do plano longe),
# como se a câmera se afastasse do carro; o filtro roda antes do adelay, então o tempo é contado do início do alarme
IL = max(i for i, p in enumerate(PLANO['planos']) if p['camera'] == 'longe' and 'dura' in p); LG = PLANO['planos'][IL]
SOBE0, SOBE1 = CUT[IL] / F + LG['dura'] * .55 + AT, CUT[IL] / F + LG['dura'] + AT
a0, d0 = SOBE0 - g(ALARME, -AT), SOBE1 - SOBE0
# rev. 15 (revisão de som): o alarme ficava 38 s a -10 dB, o som mais alto e repetitivo do filme, por cima das falas e da luta. Agora: o susto
# entra a -9 dB e em 2,5 s assenta 5 dB abaixo (continua lá: é o que chama a horda); a queda da subida final continua igual
ALARME_SOBE = (f"volume='pow(10,(-5*min(1,max(0,(t-2.2)/2.5))-16*(3*pow(min(1,max(0,(t-{a0:.2f})/{d0:.2f})),2)-2*pow(min(1,max(0,(t-{a0:.2f})/{d0:.2f})),3)))/20)'"
               ":eval=frame")
if ALARME_ARQ: SONS.append((ALARME_ARQ, g(ALARME, -AT), -9, END - ALARME / F, 0, True, ALARME_SOBE))
else: print('AVISO: alarme de carro do jogo ainda não extraído (assets/sfx/Veiculos/vehicle_car_alarm_01.*): trilha sem alarme')
# rev. 6: o helicóptero (o mesmo sobrevoo do jogo do curta da cabana, chopper2) passa LONGE: só a parte em que ele ainda está chegando, abafado
# (passa-baixa: a distância come os agudos); rev. 7: já audível quando ele levanta os olhos (00:10,8) e vai sumindo enquanto ele diz "é longe";
# fora do sidechain (é o som da história do momento); nunca aparece (no jogo ele é só som)
ROTOR = (S + 'Gerador e Helicoptero/chopper2.ogg', A['ceu']['rotor'] + AT, 11.5)   # rev. 8: ajoelhado no conserto
FALAS = [(x['id'], x['t']) for x in PLANO.get('falas', [])]; GANHO = [x.get('ganho', 0) for x in PLANO.get('falas', [])]
VENTO_SOBE = 13   # rev. 8: só o começo, antes da 1ª fala (o resto do conserto tem as falas)
ins, fil = [], []
for k, (f, t, db, d, ss, rep, *fx) in enumerate(SONS):   # rev. 8: 7º campo opcional = filtro (distância)
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    ms = int(max(0, t) * 1000)
    vol = f'volume={db}dB'
    if k == 0:   # rev. 7/8: o vento sobe no trabalho quieto (do início até a 1ª fala): antes o trecho ficava em ~-36 dB (padrão: janela de 3 s >= -24 LUFS)
        # rev. 15: e sobe 4 dB na subida final da câmera (lá em cima o vento é o que sobra enquanto o alarme se afasta)
        a0, b0 = -9, PLANO['falas'][0]['t'] + 1.2
        vol = (f"volume='pow(10,({db}+{VENTO_SOBE}*min(1,max(0,min((t-{a0:.2f})/2.5,({b0:.2f}-t)/1.5)))"
               f"+4*min(1,max(0,(t-{SOBE0:.2f})/{SOBE1 - SOBE0:.2f})))/20)':eval=frame")
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{fx[0] + "," if fx else ""}{vol},adelay={ms}|{ms}[a{k}]')
n = len(SONS)
ins += ['-i', ROTOR[0]]; ir = n
fil.append(f"[{ir}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=7:{7 + ROTOR[2]},asetpts=PTS-STARTPTS,lowpass=f=650,lowpass=f=900,"
           f"afade=t=in:d=1.8,afade=t=out:st=5.5:d={ROTOR[2] - 5.5}:curve=qsin,volume=0dB,adelay={int(ROTOR[1] * 1000)}|{int(ROTOR[1] * 1000)}[rot]")
VOZ = []
for k, (fid, t) in enumerate(FALAS):
    ins += ['-i', f'out/ferro-voz/{fid}.wav']; VOZ.append((ir + 1 + k, t))
MUS = 'assets/music/IntenseAmbient.ogg'; ins += ['-i', MUS]; im = ir + 1 + len(FALAS)   # música do jogo, entra depois da buzina
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'highpass=f=35,lowpass=f=14000,acompressor=threshold=-24dB:ratio=4:attack=15:release=400:makeup=1[s0]')
# vozes (rev. 7): o volume delas sai da trilha SEM voz. Antes cada fala ia a -17 LUFS antes da normalização e puxava o filme inteiro
# para baixo (de 00:22 a 00:36 ficava em ~-40 dB). Agora: 1º mix sem voz -> ganho que leva o filme a -16 LUFS; a voz entra para ficar em
# ~-17 LUFS depois desse ganho; o resto abaixa embaixo dela (sidechain); de-esser na voz provisória (sibilantes)
BASE = list(fil)
def mixa(vg):
    F2 = list(BASE)
    if vg is not None and VOZ:
        for k, (i, t) in enumerate(VOZ):
            g = vg - _lufs(f'out/ferro-voz/{FALAS[k][0]}.wav') + GANHO[k]; ms = int(t * 1000)   # rev. 15: ganho da fala no plano
            F2.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90,deesser=i=0.5,volume={g:.2f}dB,adelay={ms}|{ms}[v{k}]')
        F2.append(''.join(f'[v{k}]' for k in range(len(VOZ))) + f'amix=inputs={len(VOZ)}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},asplit=2[vz][vsc]')
        F2.append('[s0][vsc]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=600[s1];[s1][vz][rot]amix=inputs=3:normalize=0[s]')   # rotor fora do sidechain: é o som da história
    else: F2.append('[s0][rot]amix=inputs=2:normalize=0[s]')
    return F2
TM = ALARME / F + AT
MUSF = (f"[{im}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={-33 - _lufs(MUS, END):.2f}dB,"
           f"volume='if(lt(t,{TM:.2f}),0,1)':eval=frame,afade=t=in:st={TM:.2f}:d=2.5,afade=t=out:st={FIM - 1:.2f}:d=2.4[m]",
        f'[s][m]amix=inputs=2:normalize=0,afade=t=out:st={FIM:.2f}:d=1.4:curve=qsin,alimiter=limit=0.84:attack=3:release=60:level=0[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/ferro-mix-bruto.wav'
def roda(vg):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(mixa(vg) + list(MUSF)), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
    med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1])
I0 = roda(None); G0 = -16 - I0             # filme sem voz -> ganho até -16 LUFS
I = roda(-17 - G0); ga = -16 - I           # voz a ~-17 LUFS depois do ganho; ajuste fino
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,lowpass=f=15000,alimiter=limit=0.7:attack=1:release=50:level=0', '-ar', '48000', 'out/ferro-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/ferro-sfx.wav ({END:.1f} s; sem voz {I0:.1f} LUFS, com voz {I:.1f} LUFS -> ganho {ga:+.1f} dB)')
