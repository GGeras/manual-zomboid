# Trilha do especial "Ninguém viu você morrer" (18/12): sons do jogo (assets/sfx) + música do jogo nos tempos de epcomunidade.plano.json.
# Volume: filme a -16 LUFS, pico -1,5 dBTP, música -33 LUFS (canal/padrao-audio.md). Voz: cinema/voz.py → out/comunidade-voz/<id>.wav.
# Sons de desenho sintetizados (aevalsrc, nada baixado), como no curta-site: o "tum" do congela e o sino (não há som de sino nos arquivos do jogo baixados).
# Uso (na pasta projeto/):  python epcomunidade.sfx.py   -> out/comunidade-sfx.wav
import subprocess, os, re, json
P = json.load(open('epcomunidade.plano.json', encoding='utf-8'))
S, F, AT = 'assets/sfx/', 30, .2                              # áudio 0,2 s depois da imagem (doc 16)
END = (round((P['fim'] + .3) * F) + 24) / F
EF, TEL, ZP = P['atuacao']['efeitos'], P['telao'], P['atuacao']['zumbi']['pontos']
g = lambda s: round(s + AT, 3)
CORTE = {(p.get('marca') or p.get('fala')): p['t'] + .2 for p in P['planos']}   # o corte cai em t + 0,2 s

TOON = {
  'tum':  (.35, "0.9*sin(2*PI*(95*t-60*t*t))*exp(-9*t)*min(1,t*300)", 'lowpass=f=900'),
  'sino': (1.4, "(0.5*sin(2*PI*1318*t)+0.28*sin(2*PI*2637*t)+0.18*sin(2*PI*3510*t)+0.1*sin(2*PI*4980*t))*exp(-3.2*t)*min(1,t*400)", ''),
}
os.makedirs('out/comunidade-toon', exist_ok=True)
for nome, (d, ex, fx) in TOON.items():
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f"aevalsrc=exprs='{ex}':s=48000:d={d}"] + (['-af', fx] if fx else []) + [f'out/comunidade-toon/{nome}.wav'], check=True)
TS = lambda n: f'out/comunidade-toon/{n}.wav'
PIT = lambda j: f'asetrate=48000*{(1.0, .95, 1.05, .97, 1.03)[j % 5]},aresample=48000'

# (arquivo, início em s, volume dB, duração máx, início no arquivo, repetir?, filtro?)
SONS = [('Ambiente e Clima/ambientInsideWind.ogg', 0, -16, END, 0, True)]
SONS += [(TS('tum'), g(t), -7, None, 0, False) for t in EF['tum']]                                       # congela / pancada seca
SONS += [('Combate/batSwing.wav', g(TEL['desce'] - .1), -11, None, 0, False, 'asetrate=48000*.6,aresample=48000'),   # o telão cai
         ('Jogo B42/object_barricade_metal_place_01.ogg', g(TEL['pousa']), -6, None, 0, False),
         ('Portas e Janelas/thump1.wav', g(TEL['pousa']), -9, None, 0, False, 'lowpass=f=900')]
ant = None                                                                                               # clique a cada troca de tela
for p in P['planos']:
    if p.get('tela') and p['tela'][0] != ant: SONS.append(('Casa e Construcao/lightswitch.wav', g(p['t'] + .35), -14, None, 0, False)); ant = p['tela'][0]
for p in P['planos']:
    if p.get('realce'): SONS.append(('Casa e Construcao/lightswitch.wav', g(p['t'] + .5), -13, None, 0, False, 'asetrate=48000*1.4,aresample=48000'))   # o card acende
k = 0                                                                                                    # passos do zumbi (trechos em que anda)
for a, b in zip(ZP, ZP[1:]):
    if abs(b[1] - a[1]) + abs(b[2] - a[2]) < .01: continue
    t = a[0] + .2
    while t < b[0]: SONS.append(('Zumbis/zombie_footstep_m_02.wav', g(t), -15 - (k % 2) * 2.5, None, 0, False, PIT(k))); t += .62; k += 1
SONS += [('Zumbis/zombierand2.wav', g(ZP[0][0] + .4), -14, None, 0, False, 'lowpass=f=2200'),              # o zumbi chega
         ('Zumbis/fzombierand1.wav', g(26.1), -15, None, 0, False, 'lowpass=f=1800')]                      # "quer grupo?"
SONS += [('Personagem/levelup.wav', g(t), -9, .9, 0, False) for t in EF['brabo']]                           # 👊 Brabo
SONS += [(TS('sino'), g(t), -9, None, 0, False) for t in EF['sino']]                                       # o sino avisa
SONS += [('Portas e Janelas/BrokenGlass.wav', g(EF['quebra']), -8, None, 0, False, 'highpass=f=400'),        # "deslike": a tela quebra
         ('Portas e Janelas/thump2.wav', g(EF['quebra']), -8, None, 0, False, 'highpass=f=300')]
SONS += [('Jogo B42/player_reading_book_page_flip_01.ogg', g(11.7), -13, None, 0, False, PIT(1))]          # prancheta
FALAS = [(x['id'], x['t']) for x in P['falas']]
# música do jogo (cada bloco a -33 LUFS no arquivo final): tema na abertura e no fim, ritmo no meio; corta seco na tela quebrada
MUSICAS = [('PZ', 0, g(EF['quebra']) - .05, 0, 1.2, .1), ('PZ', g(EF['quebra']) + .8, END, 20, .6, 1.6)]

CAMADA = {'A': -7.0, 'B': -13.0, 'C': -19.0}
_pico = {}
def pico(p):
    if p not in _pico:
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
        _pico[p] = float(re.findall(r'max_volume: (-?[\d.]+) dB', r)[-1])
    return _pico[p]
camada = lambda db: 'A' if db >= -10 else ('B' if db >= -15 else 'C')
ins, fil = [], []
for k, (f, t, db, d, ss, rep, *fx) in enumerate(SONS):
    p = f if f.startswith('out/') else S + f; assert os.path.exists(p), p
    if not rep: db = CAMADA[camada(db)] - pico(p) + (db - round(db))
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .35):.3f}:d=0.35,' if d else ''
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{fx[0] + "," if fx else ""}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS)
for fid, _ in FALAS: ins += ['-i', f'out/comunidade-voz/{fid}.wav']
im = n + len(FALAS)
for m in MUSICAS: ins += ['-i', f'assets/music/{m[0]}.ogg']

def mixa(vg):
    F2 = list(fil) + [''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END}[s0]']
    for k, (fid, t) in enumerate(FALAS):
        ms = int((t + AT) * 1000)
        F2.append(f'[{n + k}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90,deesser=i=0.5,volume={(vg or 0):.2f}dB,adelay={ms}|{ms}[v{k}]')
    F2.append(''.join(f'[v{k}]' for k in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END},asplit=3[vz][vsc][vmu]')
    F2.append('[s0][vsc]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=600[s1];[s1][vz]amix=inputs=2:normalize=0[s]')
    return F2
def _lufs_trecho(p, ss, d):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(ss), '-t', str(d), '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
FIM = END - 1.6
def musf(mt):
    mf = []
    for j, (nm, a, b, ss, fi, fo) in enumerate(MUSICAS):
        d = b - a; lu = _lufs_trecho(f'assets/music/{nm}.ogg', ss, d); ms = int(a * 1000)
        mf.append(f"[{im + j}:a]aresample=48000,aformat=channel_layouts=stereo,atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,volume={mt - lu:.2f}dB,afade=t=in:d={fi},afade=t=out:st={max(0, d - fo):.2f}:d={fo},adelay={ms}|{ms}[m{j}]")
    return [';'.join(mf) + ';' + ''.join(f'[m{j}]' for j in range(len(MUSICAS))) + f'amix=inputs={len(MUSICAS)}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END}[m]',
            '[m][vmu]sidechaincompress=threshold=0.012:ratio=6:attack=40:release=700[md]',
            f'[md][s]amix=inputs=2:normalize=0,afade=t=out:st={FIM:.2f}:d=1.4:curve=qsin,alimiter=limit=0.84:attack=3:release=60:level=0[o]']
os.makedirs('out', exist_ok=True); TMP = 'out/comunidade-mix-bruto.wav'
def roda(vg, mt):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(mixa(vg) + musf(mt)), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
    med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1])
ALVO = -14.8   # o vídeo final mede ~1,2 dB abaixo da trilha (encerramento e codificação): trilha a -14,8 → filme a -16
MT = -33.0; I0 = roda(None, MT); G0 = -16 - I0; ga = 0
for _ in range(3):   # música a -33 LUFS no arquivo final: compensa o ganho final
    I = roda(-17 - G0, MT); ga = ALVO - I; MT = -33 - ga - .5
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,lowpass=f=15000,alimiter=limit=0.7:attack=1:release=50:level=0', '-ar', '48000', P['audio']], check=True)
os.remove(TMP); print(f'ok: {P["audio"]} ({END:.1f} s; ganho final {ga:+.1f} dB)')
