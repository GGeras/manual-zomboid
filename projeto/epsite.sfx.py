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
C = {p['fala']: CUT[i] for i, p in enumerate(PL)}
END = (round((PLANO['fim'] + .3) * F) + 24) / F
AT = .2                                                    # áudio 0,2 s depois da imagem (doc 16)
g = lambda quadro: round(quadro / F + AT, 3)
# linha do tempo = epsite.js (linha())
DESCE, POUSA = C['f03'] + 6, C['f03'] + 22
ZENTRA, ZPARA = C['f08'] + 4, C['f08'] + 60
BATE = C['f09'] + 9; CONTATO = BATE + 9; LEVANTA = C['f15'] + 6; LENTE = C['f24'] + 40   # = epsite.js linha()
SACA = [C['f09'] + 3, CONTATO + 26, C['f16'] + 8, C['f18']]; TROCA = [C['f16'] + 1, C['f21'] + 1]
PIT = lambda j: f'asetrate=48000*{(1.0, .95, 1.05, .97, 1.03)[j % 5]},aresample=48000'

# (arquivo, início em s, volume dB, duração máx em s ou None, início dentro do arquivo, repetir?, filtro?)
SONS = [('Ambiente e Clima/ambientInsideWind.ogg', 0, -12, END, 0, True)]   # fundo do vazio (grave, baixo)
SONS += [('Combate/batSwing.wav', g(DESCE + 4), -8, None, 0, False, 'asetrate=48000*.7,aresample=48000'),   # o telão cai do alto
         ('Jogo B42/object_barricade_metal_place_01.ogg', g(POUSA), -6, None, 0, False),
         ('Portas e Janelas/thump1.wav', g(POUSA), -10, None, 0, False, 'lowpass=f=900')]
for fid in ('f02', 'f20'):   # congela-quadro: pancada seca
    SONS.append(('Portas e Janelas/thump2.wav', g(C[fid] + round([p for p in PL if p['fala'] == fid][0]['congela'] * F)), -9, None, 0, False, 'lowpass=f=1400'))
ant = None   # clique a cada troca de tela do telão
for i, p in enumerate(PL):
    if p.get('tela') and p['tela'][0] != ant: SONS.append(('Casa e Construcao/lightswitch.wav', g(CUT[i] + 4), -14, None, 0, False)); ant = p['tela'][0]
for fid in ('f05', 'f07', 'f22'):   # aperta o botão do rádio
    SONS.append(('Casa e Construcao/lightswitch.wav', g(C[fid] + 14), -16, None, 0, False, 'asetrate=48000*1.3,aresample=48000'))
t, k = ZENTRA / F + AT + .2, 0   # passos arrastados do zumbi
while t < ZPARA / F + AT:
    SONS.append(('Zumbis/zombie_footstep_m_02.wav', round(t, 3), -15 - (k % 2) * 2.5, None, 0, False, PIT(k))); t += .62; k += 1
SONS += [('Zumbis/zombierand2.wav', g(ZENTRA + 20), -12, None, 0, False),
         ('Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', g(BATE + 3), -12, None, 0, False),
         ('Combate/batSwing.wav', g(BATE + 4), -10, None, 0, False, 'asetrate=48000*1.25,aresample=48000'),
         ('Jogo B42/object_barricade_metal_hit_01.ogg', g(CONTATO), -5, None, 0, False, 'asetrate=48000*1.35,aresample=48000'),   # PÃ! frigideira
         ('Combate/bathit.wav', g(CONTATO), -11, None, 0, False, 'lowpass=f=2500'),
         ('Zumbis/zombiehit2.wav', g(CONTATO + 2), -13, None, 0, False),
         ('Zumbis/zombieImpact.wav', g(CONTATO + 26), -12, None, 0, False, 'lowpass=f=2500'),
         ('Jogo B42/player_reading_book_page_flip_01.ogg', g(C['f10'] + 10), -12, None, 0, False),
         ('Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', g(C['f12'] + 4), -13, None, 0, False),
         ('Personagem/levelup.wav', g(C['f13'] + 38), -8, None, 0, False),                     # 👊 Brabo
         ('Zumbis/zombierand5.wav', g(LEVANTA + 10), -15, None, 0, False, 'lowpass=f=1800'),
         ('Personagem/BH_MalePlayer_ExerciseGrunts_03.ogg', g(C['f16'] + 18), -14, None, 0, False),
         ('Jogo B42/BH_MalePlayer_ShoutingHey_01.ogg', g(C['f20'] + 10), -16, None, 0, False, 'asetrate=48000*.9,aresample=48000'),
         ('Personagem/male_heavybreathpanic.wav', g(C['f20'] + 14), -17, 2.2, 0, False, 'highpass=f=900'),   # vapor
         ('Portas e Janelas/thump2.wav', g(LENTE + 6), -8, None, 0, False, 'highpass=f=300'),   # bate na lente
         ('Jogo B42/player_reading_book_page_flip_01.ogg', g(C['f18'] + 6), -13, None, 0, False, PIT(1)),
         ('Zumbis/fzombierand1.wav', g(C['f23'] + 40), -17, None, 0, False, 'lowpass=f=1600'),
         ('Portas e Janelas/thump2.wav', g(C['f24'] + 30), -10, None, 0, False, 'lowpass=f=1200')]
SONS += [('Casa e Construcao/lightswitch.wav', g(q), -13, None, 0, False, 'asetrate=48000*1.6,aresample=48000') for q in SACA]   # puf: objeto do nada
SONS += [('Combate/batSwing.wav', g(q + k * 4), -13, None, 0, False, 'asetrate=48000*1.5,aresample=48000') for q in TROCA for k in range(3)]   # giro da troca de roupa
FALAS = [(x['id'], x['t'], x.get('ganho', 0)) for x in PLANO['falas']]
MUS = 'assets/music/PZ.ogg'   # tema do jogo (rascunho; música a confirmar com o Jose)

ins, fil = [], []
for k, (f, t, db, d, ss, rep, *fx) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else ''
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{fx[0] + "," if fx else ""}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS); VOZ = []
for k, (fid, t, _) in enumerate(FALAS):
    ins += ['-i', f'out/site-voz/{fid}.wav']; VOZ.append((n + k, t))
im = n + len(FALAS); ins += ['-stream_loop', '-1', '-i', MUS]
def _lufs(p, t=None):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
fil.append(''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},'
           'highpass=f=35,lowpass=f=14000,acompressor=threshold=-24dB:ratio=4:attack=15:release=400:makeup=1[s0]')
BASE = list(fil)
def mixa(vg):
    F2 = list(BASE)
    if vg is None: F2.append('[s0]anull[s]'); return F2
    for k, (i, t) in enumerate(VOZ):
        gg = vg - _lufs(f'out/site-voz/{FALAS[k][0]}.wav') + FALAS[k][2]; ms = int(t * 1000)
        F2.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90,deesser=i=0.5,volume={gg:.2f}dB,adelay={ms}|{ms}[v{k}]')
    F2.append(''.join(f'[v{k}]' for k in range(len(VOZ))) + f'amix=inputs={len(VOZ)}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},asplit=2[vz][vsc]')
    F2.append('[s0][vsc]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=600[s1];[s1][vz]amix=inputs=2:normalize=0[s]')
    return F2
FIM = END - 1.6
MUSF = (f"[{im}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END},volume={-33 - _lufs(MUS, END):.2f}dB,afade=t=in:d=1.5,afade=t=out:st={FIM - 1:.2f}:d=2.4[m]",
        f'[s][m]amix=inputs=2:normalize=0,afade=t=out:st={FIM:.2f}:d=1.4:curve=qsin,alimiter=limit=0.84:attack=3:release=60:level=0[o]')
os.makedirs('out', exist_ok=True); TMP = 'out/site-mix-bruto.wav'
def roda(vg):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(mixa(vg) + list(MUSF)), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
    med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1])
I0 = roda(None); G0 = -16 - I0
I = roda(-17 - G0); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,lowpass=f=15000,alimiter=limit=0.7:attack=1:release=50:level=0', '-ar', '48000', 'out/site-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/site-sfx.wav ({END:.1f} s; sem voz {I0:.1f} LUFS, com voz {I:.1f} LUFS -> ganho {ga:+.1f} dB)')

# boca do personagem (epsite.js pintaRosto): volume de cada fala a 30 quadros/s, 0..1 relativo ao topo da própria fala (topo-12 dB → 0, topo-2 dB → 1), em out/site-voz/boca.json
import array, math
BOCA = {}
for fid, _, _ in FALAS:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'out/site-voz/{fid}.wav', '-ac', '1', '-ar', '24000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    a = array.array('h', raw); h = 800; env = []
    for i in range(0, len(a), h):
        q = a[i:i + h]; env.append(20 * math.log10(math.sqrt(sum(x * x for x in q) / max(1, len(q))) / 32768 + 1e-9))
    topo = sorted(env)[int(len(env) * .9)]   # relativo à própria fala: sílaba forte abre tudo, consoante fecha
    BOCA[fid] = [round(min(1, max(0, (d - topo + 12) / 10)), 2) for d in env]
json.dump(BOCA, open('out/site-voz/boca.json', 'w')); print('ok: out/site-voz/boca.json')
