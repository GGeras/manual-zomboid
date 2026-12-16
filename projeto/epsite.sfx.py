# Trilha do especial "Tem um lugar pra isso" (15/12): só sons do jogo (assets/sfx) + música do jogo, nos tempos de epsite.plano.json e epsite.js.
# Humor: o "level up" do jogo no 👊 Brabo, pancada seca nos congela-quadros, clique a cada troca de tela do telão, o zumbi entrando e caindo.
# Volume: filme a -16 LUFS, pico -1,5 dBTP, música -33 LUFS (canal/padrao-audio.md). Voz: out/site-voz/<id>.wav (epsite.voz.py).
# Uso (na pasta projeto/):  python epsite.sfx.py   -> out/site-sfx.wav
import subprocess, os, re, json
PLANO = json.load(open('epsite.plano.json', encoding='utf-8'))
S = 'assets/sfx/'
F = 30
PL = PLANO['planos']
CUT = [round((p['t'] + .3) * F) - 3 for p in PL]          # quadro em que cada plano começa (ep-core: T + 0,2 s)
C = {p.get('marca') or p['fala']: CUT[i] for i, p in enumerate(PL)}
END = (round((PLANO['fim'] + .3) * F) + 24) / F
AT = .2                                                    # áudio 0,2 s depois da imagem (doc 16)
g = lambda quadro: round(quadro / F + AT, 3)
# linha do tempo = epsite.js (linha())
DESCE, POUSA = C['f03'] + 6, C['f03'] + 22
ZENTRA, ZPARA = C['f08'] + 4, C['f08'] + 60
GIRA = C['chap1'] + 2; POP = GIRA + 44; CONTATO = POP + 20; BATE = CONTATO - 6; RISO = CONTATO + 28; DESVIRA = RISO + 146   # Chapolin (Jose 16/12)
LEVANTA = C['f15'] + 6; LENTE = C['f24'] + 254   # = epsite.js linha()
VINH = C['vinh']; PUXA = VINH + 24; SOLTA = VINH + 40; FECHA = VINH + 50; ARMA = LENTE - 20; SOCO = LENTE - 3   # rascunho 4 (= epsite.js)
SACA = [C['f16'] + 8, C['f18']]; TROCA = [C['f16'] + 1, C['f21'] + 1]

# ---------- sons de desenho animado SINTETIZADOS (custo zero, nada baixado; Jose 16/12: "efeitos sonoros clássicos") ----------
# aevalsrc do ffmpeg: apito que desce, boing de mola, buzina "awooga", trombone triste, chaleira, pop, tornado, zip e tadã
TOON = {
  'apito_desce': (.55, "0.45*sin(2*PI*(1900*t-1363*t*t)+1.5*sin(2*PI*7*t))*min(1,t*25)*min(1,(0.55-t)*12)", ''),
  'boing':       (.75, "(0.6*sin(2*PI*120*t+7*sin(2*PI*11*t)*exp(-3*t))+0.25*sin(2*PI*241*t+7*sin(2*PI*11*t)*exp(-3*t)))*exp(-4*t)*min(1,t*200)", ''),
  'awooga':      (.95, "(sin(F)+sin(2*F)/2+sin(3*F)/3+sin(4*F)/4+sin(5*F)/5)*0.32*min(1,t*14)*min(1,(0.95-t)*7)".replace('F', '(2*PI*(210*t+45*(1-cos(PI*t/0.95))))'), 'lowpass=f=2200'),
  'pop':         (.14, "0.8*sin(2*PI*(950*t-3100*t*t))*exp(-28*t)", ''),
  'zip':         (.28, "0.4*sin(2*PI*(260*t+4300*t*t))*sin(PI*t/0.28)", ''),
  'tornado':     (1.5, "(random(0)*2-1)*0.7*(0.55+0.45*sin(2*PI*13*t))*min(1,t*5)*min(1,(1.5-t)*5)", 'bandpass=f=700:w=900'),
  'tornado_c':   (.55, "(random(0)*2-1)*0.7*(0.55+0.45*sin(2*PI*16*t))*min(1,t*12)*min(1,(0.55-t)*9)", 'bandpass=f=800:w=900'),
  'tada':        (.8, "(lt(t,0.13)*(sin(2*PI*392*t)+sin(4*PI*392*t)/3)+gte(t,0.16)*(sin(2*PI*523*t+0.3*sin(2*PI*6*t))+sin(4*PI*523*t)/3+sin(2*PI*659*t)/2))*0.35*min(1,(0.8-t)*5)", 'lowpass=f=3500'),
  'persiana':    (.55, "(random(0)*2-1)*0.55*(0.45+0.55*abs(sin(2*PI*22*t)))*min(1,t*25)*min(1,(0.55-t)*9)", 'bandpass=f=1800:w=1600'),
  'cai':         (.32, "(random(0)*2-1)*0.6*min(1,t*30)*min(1,(0.32-t)*10)", 'highpass=f=300,lowpass=f=2600'),
  # rascunho 7: borracha do braço (estica sobe / volta desce), risco do lápis, chiado do rádio, glitch da tela voltando, tampa (capacete) chacoalhando
  'estica':      (.38, "0.35*sin(2*PI*(260*t+900*t*t)+2*sin(2*PI*28*t))*min(1,t*30)*min(1,(0.38-t)*10)", 'lowpass=f=3000'),
  'volta':       (.22, "0.4*sin(2*PI*(700*t-1200*t*t)+1.5*sin(2*PI*30*t))*min(1,t*40)*min(1,(0.22-t)*14)", 'lowpass=f=3000'),
  'risco':       (1.9, "(random(0)*2-1)*0.5*pow(abs(sin(2*PI*3.1*t)),0.6)*(0.6+0.4*sin(2*PI*0.9*t))*min(1,t*20)*min(1,(1.9-t)*8)", 'bandpass=f=3800:w=3000'),
  'radio_ch':    (.22, "(random(0)*2-1)*0.45*min(1,t*60)*min(1,(0.22-t)*12)", 'bandpass=f=2600:w=2200'),
  'glitch':      (.24, "0.35*(gt(sin(2*PI*(80+900*floor(t*40)/40)*t),0)*2-1)*gt(sin(2*PI*31*t),-0.3)*min(1,(0.24-t)*12)", 'lowpass=f=6000'),
  'tampa':       (1.2, "(0.25*sin(2*PI*1650*t)+0.18*sin(2*PI*2470*t))*pow(abs(sin(2*PI*8*t)),8)*min(1,t*10)*min(1,(1.2-t)*5)", ''),
  'chaleira':    (1.7, "(0.3*sin(2*PI*2850*t+0.8*sin(2*PI*8*t))+0.06*(random(0)*2-1))*min(1,t*1.1)*min(1,(1.7-t)*6)", ''),
}
for k, hz in enumerate((233, 220, 208, 196)):   # trombone triste: uá uá uá uááá
    d = .3 if k < 3 else .8
    TOON[f'trombone{k}'] = (d, f"(sin(F)+sin(2*F)/2+sin(3*F)/3+sin(4*F)/4)*0.3*min(1,t*20)*min(1,({d}-t)*8)".replace('F', f'(2*PI*{hz}*t+{0.9 if k == 3 else 0.2}*sin(2*PI*6*t))'), 'lowpass=f=1400')
os.makedirs('out/site-toon', exist_ok=True)
for nome, (d, ex, fx) in TOON.items():
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f"aevalsrc=exprs='{ex}':s=48000:d={d}"] + (['-af', fx] if fx else []) + [f'out/site-toon/{nome}.wav'], check=True)
TS = lambda n: f'out/site-toon/{n}.wav'
PIT = lambda j: f'asetrate=48000*{(1.0, .95, 1.05, .97, 1.03)[j % 5]},aresample=48000'

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo, repetir?, filtro?)
SONS = [('Ambiente e Clima/ambientInsideWind.ogg', 0, -12, END, 0, True)]   # fundo do vazio (grave, baixo)
SONS += [('Combate/batSwing.wav', 0, -9, None, 0, False, 'asetrate=48000*.6,aresample=48000'),   # gancho: a câmera voa até ele
         ('Portas e Janelas/thump2.wav', g(9), -7, None, 0, False, 'highpass=f=300'),
         ('Zumbis/zombierand2.wav', 0, -13, None, 0, False, 'afade=t=out:st=0.6:d=0.4')]   # rascunho 9: rosnado no 1º quadro   # chega no rosto
SONS += [('Portas e Janelas/thump1.wav', g(C['f16'] + 9), -8, None, 0, False, 'lowpass=f=900'),   # rascunho 11: o bloco do zumbi cai do céu
         ('Combate/batSwing.wav', g(C['f16']), -13, None, 0, False, 'asetrate=48000*.55,aresample=48000')]
SONS += [('audio/site/opa-meme.mp3', 0, -6, None, 0, False, "volume='1-0.7*min(t/1.4\\,1)':eval=frame")]   # rascunho 11 (Jose): meme no 1º quadro, começa mais alto e abaixa sob a voz
SONS += [('Combate/batSwing.wav', g(DESCE + 4), -8, None, 0, False, 'asetrate=48000*.7,aresample=48000'),   # o telão cai do alto
         (TS('apito_desce'), g(DESCE), -12, None, 0, False), (TS('boing'), g(POUSA + 1), -11, None, 0, False),
         ('Jogo B42/object_barricade_metal_place_01.ogg', g(POUSA), -6, None, 0, False),
         ('Portas e Janelas/thump1.wav', g(POUSA), -10, None, 0, False, 'lowpass=f=900')]
for fid in ('f20',):   # a raiva explode (cara brava): pancada seca
    SONS.append(('Portas e Janelas/thump2.wav', g(C[fid] + round(.23 * F)), -9, None, 0, False, 'lowpass=f=1400'))
ant = None   # clique a cada troca de tela do telão
for i, p in enumerate(PL):
    if p.get('tela') and p['tela'][0] != ant: SONS.append(('Casa e Construcao/lightswitch.wav', g(CUT[i] + 4), -14, None, 0, False)); ant = p['tela'][0]
for fid in ('f05', 'f07', 'f22'):   # aperta o botão do rádio
    SONS.append(('Casa e Construcao/lightswitch.wav', g(C[fid] + 14), -16, None, 0, False, 'asetrate=48000*1.3,aresample=48000'))
t, k = ZENTRA / F + AT + .2, 0   # passos arrastados do zumbi
while t < ZPARA / F + AT:
    SONS.append(('Zumbis/zombie_footstep_m_02.wav', round(t, 3), -15 - (k % 2) * 2.5, None, 0, False, PIT(k))); t += .62; k += 1
SONS += [('Zumbis/zombierand2.wav', g(ZENTRA + 20), -12, None, 0, False),
         (TS('awooga'), g(C['f02'] + 3), -13, None, 0, False), (TS('boing'), g(C['f02'] + 27), -15, None, 0, False, 'asetrate=48000*1.5,aresample=48000'),   # olhos saltam
         (TS('zip'), g(GIRA), -12, None, 0, False), (TS('tornado'), g(GIRA + 2), -10, None, 0, False),        # vira Chapolin na nuvem
         (TS('pop'), g(POP), -9, None, 0, False), (TS('tada'), g(POP + 2), -13, None, 0, False),
         ('Combate/batSwing.wav', g(BATE + 1), -11, None, 0, False, 'asetrate=48000*.85,aresample=48000'),
         ('audio/site/chapolin-pancada.mp3', round(g(CONTATO) - 1.04, 3), 0, None, 0, False),            # áudio do Jose: martelada em 1,04 s do arquivo
         (TS('boing'), g(CONTATO + 3), -16, None, 0, False, 'asetrate=48000*.8,aresample=48000'),         # zumbi sanfona
         ('Zumbis/zombiehit2.wav', g(CONTATO + 2), -15, None, 0, False),
         ('Zumbis/zombieImpact.wav', g(CONTATO + 14), -14, None, 0, False, 'lowpass=f=2500'),
         (TS('tornado_c'), g(DESVIRA), -12, None, 0, False), (TS('pop'), g(DESVIRA + 15), -11, None, 0, False),   # desvira
         ('Ambiente e Clima/PZ_Fire.wav', g(C['f20'] + 3), -13, 1.9, 0, False, 'highpass=f=150'),    # cabeça em chamas
         (TS('tampa'), g(C['f20'] + 10), -19, None, 0, False),                                       # o capacete pula como tampa de panela
         ('Portas e Janelas/BrokenGlass.wav', g(LENTE + 6), -10, None, 0, False, 'highpass=f=400'),       # a lente trinca (vidro de verdade)
         (TS('tornado_c'), g(ARMA + 4), -22, None, 0, False, 'asetrate=48000*.7,aresample=48000'),         # carrega o soco
         ('Combate/batSwing.wav', g(SOCO), -10, None, 0, False, 'asetrate=48000*.8,aresample=48000'),        # solta o soco
         ('Zumbis/zombierand2.wav', g(VINH + 6), -20, None, 0, False, 'asetrate=48000*1.25,aresample=48000'),   # o zumbi engole seco
         (TS('persiana'), g(PUXA), -16, None, 0, False), (TS('cai'), g(SOLTA), -18, None, 0, False),        # puxa a vinheta (leve)
         ('Portas e Janelas/thump1.wav', g(FECHA), -20, None, 0, False, 'lowpass=f=700'),
         ('Jogo B42/player_reading_book_page_flip_01.ogg', g(C['f10'] + 10), -12, None, 0, False),
         ('Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', g(C['f12'] + 4), -13, None, 0, False),
         ('Personagem/levelup.wav', g(C['f13'] + 60), -15, 0.9, 0, False),                     # 👊 Brabo
         ('Zumbis/zombierand5.wav', g(LEVANTA + 10), -15, None, 0, False, 'lowpass=f=1800'),
         ('Personagem/BH_MalePlayer_ExerciseGrunts_03.ogg', g(C['f16'] + 18), -14, None, 0, False),
         ('Jogo B42/BH_MalePlayer_ShoutingHey_01.ogg', g(C['f20'] + 10), -16, None, 0, False, 'asetrate=48000*.9,aresample=48000'),
         ('Portas e Janelas/thump2.wav', g(LENTE + 6), -8, None, 0, False, 'highpass=f=300'),   # bate na lente
         ('Jogo B42/player_reading_book_page_flip_01.ogg', g(C['f18'] + 6), -13, None, 0, False, PIT(1)),
         ('Zumbis/fzombierand1.wav', g(C['f23'] + 40), -17, None, 0, False, 'lowpass=f=1600')]   # rascunho 8: sai o thump no meio do pedido de like
SONS += [('Casa e Construcao/lightswitch.wav', g(q), -13, None, 0, False, 'asetrate=48000*1.6,aresample=48000') for q in SACA]   # puf: objeto do nada
SONS += [(TS('tornado_c'), g(q), -13, None, 0, False) for q in TROCA] + [(TS('pop'), g(q + 15), -12, None, 0, False) for q in TROCA]   # giro da troca de roupa
ALC = [(C['f04'] + 8, C['f05'] - 10), (C['f06'] + 12, C['f07'] - 10), (C['f11'] + 4, C['f12'] - 3), (C['f14'] + 4, C['f15'] - 4), (C['f19'] + 6, C['f20'] - 3), (C['f21'] + 18, C['f22'] - 10)]   # = alcance() do epsite.js
SONS += [(TS('estica'), g(a - 8), -15, None, 0, False, PIT(j)) for j, (a, b) in enumerate(ALC)] + [(TS('volta'), g(b), -16, None, 0, False, PIT(j + 2)) for j, (a, b) in enumerate(ALC)]
SONS += [(TS('risco'), g(C['f18'] + 14), -17, None, 0, False), (TS('risco'), g(C['f18'] + 14) + 1.9, -18, 1.4, 0, False, PIT(2))]   # lápis na prancheta
SONS += [(TS('radio_ch'), g(C[a]) - .05, -19, None, 0, False) for a in ('f06', 'f08', 'f23')]                                 # chiado ao soltar o botão
SONS += [(TS('glitch'), g(LENTE + 6) + d, -16 - 2 * k, None, 0, False, PIT(k)) for k, d in enumerate((.9, 1.5, 2.1, 2.5))]  # a tela quebrada volta com linhas de pixel
SONS += [(TS(f'trombone{k}'), g(C['f12'] + 6) + (0, .33, .66, .99)[k], -17, None, 0, False) for k in range(4)]   # "Eu conto as minhas": trombone triste
FALAS = [(x['id'], x['t'], x.get('ganho', 0)) for x in PLANO['falas']]
JANELA = {x['id']: (x.get('de', 0), x.get('ate', 1e9)) for x in PLANO['falas']}   # boca só no trecho de fala (f09b: risadas depois)
# voz no rádio (f05, f07, f22) e no megafone (f17): filtro de banda estreita, mesmo volume percebido
RADIO = 'highpass=f=350,lowpass=f=3200,acrusher=bits=10:mix=0.12,volume=3dB'
VOZFX = {'f05': RADIO, 'f07': RADIO, 'f22': RADIO, 'f17': 'highpass=f=550,lowpass=f=4200,aecho=0.8:0.5:35:0.3,volume=4dB'}
# TRILHA em blocos (rascunho 7), só músicas do jogo, cada bloco a -33 LUFS: [arquivo, de (s), até (s), início no arquivo, fade entra, fade sai]
#  tema do jogo na abertura → silêncio no Chapolin (os áudios do Jose mandam) → ritmo "trabalho" no tour do site → corta na vinheta (preto)
#  → "maybe we can win this" na briga do século → corta seco no soco (vidro) → tema volta no joinha e no logo
MUSICAS = [('PZ', 0, g(GIRA) - .2, 0, 1.5, .6),
           ('work_fast', g(DESVIRA + 10), g(VINH + 20), 0, 1.2, .8),
           ('maybe_we_can_win_this', g(C['f16']), g(SOCO), 0, .4, .15),
           ('PZ', g(LENTE + 60), END, 20, 1.0, 1.6)]
MUS = 'assets/music/PZ.ogg'

# rascunho 8 (Jose 16/12: "volume de cada efeito a partir da importância"): cada som é medido (pico do arquivo) e vai ao pico da sua camada.
#  A = batida que conta a piada (soco, vidro, Brabo, pop, pancada)  B = ação (estica, passos, giro, clique)  C = textura (risco, chiado, glitch, vento)
#  a camada sai do volume escrito na lista (>= -10 A, -11..-15 B, <= -16 C); o áudio do Jose (chapolin) fica como veio.
CAMADA = {'A': -7.0, 'B': -13.0, 'C': -19.0}
_pico = {}
def pico(p):
    if p not in _pico:
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
        _pico[p] = float(re.findall(r'max_volume: (-?[\d.]+) dB', r)[-1])
    return _pico[p]
def camada(db): return 'A' if db >= -10 else ('B' if db >= -15 else 'C')
ins, fil = [], []
for k, (f, t, db, d, ss, rep, *fx) in enumerate(SONS):
    p = f if f.startswith(('out/', 'audio/')) else S + f; assert os.path.exists(p), p
    if not f.startswith('audio/') and not rep: db = CAMADA[camada(db)] - pico(p) + (db - round(db))   # mantém a variação fina (passos alternados)
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else ''
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{fx[0] + "," if fx else ""}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS); VOZ = []
for k, (fid, t, _) in enumerate(FALAS):
    ins += ['-i', f'out/site-voz/{fid}.wav']; VOZ.append((n + k, t))
im = n + len(FALAS)
for m in MUSICAS: ins += ['-i', f'assets/music/{m[0]}.ogg']
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'highpass=f=35,lowpass=f=14000,acompressor=threshold=-24dB:ratio=4:attack=15:release=400:makeup=1[s0]')
BASE = list(fil)
def mixa(vg):
    F2 = list(BASE)
    if vg is None: F2.append(f'[s0]anull[s];anullsrc=r=48000:cl=stereo,atrim=0:{END}[vmu]'); return F2
    for k, (i, t) in enumerate(VOZ):
        gg = vg - _lufs(f'out/site-voz/{FALAS[k][0]}.wav') + FALAS[k][2]; ms = int(t * 1000)
        vf = VOZFX.get(FALAS[k][0], ''); vf = vf + ',' if vf else ''
        F2.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90,deesser=i=0.5,{vf}volume={gg:.2f}dB,adelay={ms}|{ms}[v{k}]')
    F2.append(''.join(f'[v{k}]' for k in range(len(VOZ))) + f'amix=inputs={len(VOZ)}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},asplit=3[vz][vsc][vmu]')
    F2.append('[s0][vsc]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=600[s1];[s1][vz]amix=inputs=2:normalize=0[s]')
    return F2
FIM = END - 1.6
def _lufs_trecho(p, ss, d):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(ss), '-t', str(d), '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
def musf(mt):   # mt = alvo de cada bloco ANTES do ganho final (rascunho 8: o ganho final subia a música para ~-22 LUFS)
    _mf = []
    for j, (nm, a, b, ss, fi, fo) in enumerate(MUSICAS):
        d = b - a; lu = _lufs_trecho(f'assets/music/{nm}.ogg', ss, d); ms = int(a * 1000)
        _mf.append(f"[{im + j}:a]aresample=48000,aformat=channel_layouts=stereo,atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,volume={mt - lu:.2f}dB,afade=t=in:d={fi},afade=t=out:st={max(0, d - fo):.2f}:d={fo},adelay={ms}|{ms}[m{j}]")
    return (';'.join(_mf) + ';' + ''.join(f'[m{j}]' for j in range(len(MUSICAS))) + f'amix=inputs={len(MUSICAS)}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END}[m]',
            '[m][vmu]sidechaincompress=threshold=0.012:ratio=6:attack=40:release=700[md]',   # música abaixa ~3 dB sob a voz (rascunho 8)
            f'[md][s]amix=inputs=2:normalize=0,afade=t=out:st={FIM:.2f}:d=1.4:curve=qsin,alimiter=limit=0.84:attack=3:release=60:level=0[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/site-mix-bruto.wav'
def roda(vg):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(mixa(vg) + list(musf(MT))), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
    med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1])
MT = -33.0; I0 = roda(None); G0 = -16 - I0
for _ in range(3):   # música a -33 LUFS no arquivo final: compensa o ganho final
    I = roda(-17 - G0); ga = -16 - I; MT = -33 - ga - .5
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,lowpass=f=15000,alimiter=limit=0.7:attack=1:release=50:level=0', '-ar', '48000', 'out/site-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/site-sfx.wav ({END:.1f} s; sem voz {I0:.1f} LUFS, com voz {I:.1f} LUFS -> ganho {ga:+.1f} dB; música {MT + .5 + ga - ga:.1f}→ ~{-33.5:.1f} LUFS)')

# boca do personagem (epsite.js pintaRosto): volume de cada fala a 30 quadros/s, 0..1 relativo ao topo da própria fala (topo-12 dB → 0, topo-2 dB → 1), em out/site-voz/boca.json
import array, math
BOCA = {}
for fid, _, _ in FALAS:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'out/site-voz/{fid}.wav', '-ac', '1', '-ar', '24000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    a = array.array('h', raw); h = 800; env = []
    for i in range(0, len(a), h):
        q = a[i:i + h]; env.append(20 * math.log10(math.sqrt(sum(x * x for x in q) / max(1, len(q))) / 32768 + 1e-9))
    topo = sorted(env)[int(len(env) * .9)]   # relativo à própria fala: sílaba forte abre tudo, consoante fecha
    de, ate = JANELA[fid]
    BOCA[fid] = [round(min(1, max(0, (d - topo + 12) / 10)), 2) if de <= i / 24000 <= ate else 0 for i, d in zip(range(0, len(a), h), env)]
json.dump(BOCA, open('out/site-voz/boca.json', 'w')); print('ok: out/site-voz/boca.json')
