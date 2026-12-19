# Trilha do curta "Câmbio" (19/12): sons do jogo (assets/sfx) por lugar + vozes + música do jogo, nos tempos de epradio.plano.json.
# Volume: filme a -16 LUFS, pico -1,5 dBTP, música -33 LUFS (canal/padrao-audio.md). Voz: cinema/voz.py → out/radio-voz/<id>.wav.
# Rádio: quem fala de OUTRO lugar sai pelo alto-falante (faixa estreita, chiado); quem está no quadro fala limpo. O chiado de abrir/fechar
# o rádio é sintetizado (aevalsrc, nada baixado): não há som de rádio nos arquivos do jogo baixados.
# Uso (na pasta projeto/):  python epradio.sfx.py   -> out/radio-sfx.wav
import subprocess, os, re, json
P = json.load(open('epradio.plano.json', encoding='utf-8'))
S, F, AT = 'assets/sfx/', 30, .2                              # áudio 0,2 s depois da imagem (doc 16)
END = (round((P['fim'] + .3) * F) + 24) / F
g = lambda s: round(s + AT, 3)
PLN = P['planos']; CORTES = [p['t'] + .2 for p in PLN] + [END]
lugarEm = lambda t: next((PLN[i]['lugar'] for i in range(len(PLN)) if CORTES[i] <= t < CORTES[i + 1]), PLN[-1]['lugar'])
ATOR = {a['voz']: a for a in P['atores'].values()}

TOON = {'kssh': (.22, "0.6*(random(0)*2-1)*exp(-14*t)*min(1,t*900)", 'highpass=f=1200,lowpass=f=6500'),
        'clic': (.05, "0.8*sin(2*PI*2400*t)*exp(-90*t)", '')}
os.makedirs('out/radio-toon', exist_ok=True)
for nome, (d, ex, fx) in TOON.items():
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f"aevalsrc=exprs='{ex}':s=48000:d={d}"] + (['-af', fx] if fx else []) + [f'out/radio-toon/{nome}.wav'], check=True)
TS = lambda n: f'out/radio-toon/{n}.wav'
PIT = lambda j: f'asetrate=48000*{(1.0, .95, 1.05, .97, 1.03)[j % 5]},aresample=48000'

# (arquivo, início, volume dB, duração, início no arquivo, repetir?, filtro?)
SONS = []
# ambiente: alvo em LUFS do próprio arquivo (a voz fica em ~-19 LUFS; o fundo bem abaixo dela, nunca disputando)
AMB = {'casa': [('Ambiente e Clima/ambientInsideWind.ogg', -34)], 'forja': [('Ambiente e Clima/campfire.wav', -33), ('Ambiente e Clima/ambientOutsideWindyNight.ogg', -39)],
       'mata': [('Ambiente e Clima/campfire.wav', -31), ('Ambiente e Clima/ambientOutsideCricketsNight.ogg', -35)]}
_lu = {}
def lufs(p):
    if p not in _lu:
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
        _lu[p] = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
    return _lu[p]
for i, p in enumerate(PLN):   # ambiente do lugar em cada plano (corte seco, como o corte da imagem)
    a, b = CORTES[i] + AT, min(END, CORTES[i + 1] + AT)
    for arq, alvo in AMB[p['lugar']]: SONS.append((arq, a, alvo - lufs(S + arq), b - a, (i * 3.7) % 9, True, 'afade=t=in:d=0.04,afade=t=out:st=%.3f:d=0.04' % max(0, b - a - .04)))
for k, t in enumerate(P['tremor']):   # zumbis batendo nas tábuas da janela
    SONS += [('Jogo B42/object_fence_wood_thump_high_damage_01.ogg' if k % 2 == 0 else 'Jogo B42/object_fence_wood_thump_low_damage_02.ogg', g(t), -12, None, 0, False, PIT(k))]
for t in (.2, 9.5, 15.9, 24.8):   # gemidos de fora (abafados pela parede quando a cena não é a casa)
    SONS.append(('Zumbis/zombierand2.wav' if t < 9 else 'Zumbis/fzombierand1.wav', g(t), -20 if lugarEm(t) == 'casa' else -27, None, 0, False, 'lowpass=f=1500'))
AND = ATOR['a']['anda']; k = 0; t = AND[0][0] + .25
while t < AND[-1][0]: SONS.append(('Zumbis/zombie_footstep_m_02.wav', g(t), -18, None, 0, False, PIT(k) + ',lowpass=f=3000')); t += .42; k += 1   # os passos dele até a porta
SONS.append(('Portas e Janelas/dooropen.wav', g(29.25), -16, None, 0, False))   # ele abre a porta para sair
MART = ATOR['b']['martelo']; t = MART + .5; k = 0
while t < MART + 1.9: SONS.append(('Casa e Construcao/PZ_Hammer.wav', g(t), -10, .5, 0, False, PIT(k))); t += .75; k += 1   # martelo na bigorna
SONS += [(TS('clic'), g(ATOR['b']['semRadio']), -16, None, 0, False)]   # desliga o rádio
# rádio: chiado ao abrir e ao fechar cada fala
for x in P['falas']:
    SONS += [(TS('kssh'), g(x['t'] - .12), -21, None, 0, False, 'lowpass=f=4500'), (TS('kssh'), g(x['t'] + x['dur'] + .02), -24, None, 0, False, 'asetrate=48000*.8,aresample=48000,lowpass=f=4000')]
FALAS = [(x['id'], x['t'], lugarEm(x['t'] + .2) != ATOR[x['voz']]['lugar']) for x in P['falas']]
MUSICAS = [('alone', 0, 23.6, 0, 1.0, 1.2), ('PZ', 23.4, END, 0, 1.4, 1.6)]   # solidão até ele levantar; o tema quando ele decide ir

CAMADA = {'A': -13.0, 'B': -18.0, 'C': -24.0}   # pico de cada som solto (dBFS); voz ~-3,5 dBFS de pico: golpe forte nunca passa a voz
_pico = {}
def pico(p):
    if p not in _pico:
        r = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
        _pico[p] = float(re.findall(r'max_volume: (-?[\d.]+) dB', r)[-1])
    return _pico[p]
camada = lambda db: 'A' if db >= -12 else ('B' if db >= -16 else ('C' if db >= -20 else 'D'))
CAMADA['D'] = -28.0
ins, fil = [], []
for k, (f, t, db, d, ss, rep, *fx) in enumerate(SONS):
    p = f if f.startswith('out/') else S + f; assert os.path.exists(p), p
    if not rep: db = CAMADA[camada(db)] - pico(p) + (db - round(db))
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    cut = f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,afade=t=out:st={max(0, d - .05):.3f}:d=0.05,' if d else ''
    ms = int(max(0, t) * 1000)
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{fx[0] + "," if fx else ""}volume={db}dB,adelay={ms}|{ms}[a{k}]')
n = len(SONS)
for fid, _, _ in FALAS: ins += ['-i', f'out/radio-voz/{fid}.wav']
im = n + len(FALAS)
for m in MUSICAS: ins += ['-i', f'assets/music/{m[0]}.ogg']
RADIO = 'highpass=f=420,lowpass=f=3000,acompressor=threshold=-20dB:ratio=6:makeup=4,aecho=0.6:0.3:12:0.15,'   # a cadeia do rádio tira ~10 dB (faixa estreita + eco): volume +10,4 compensa

def mixa(vg):
    F2 = list(fil) + [''.join(f'[a{k}]' for k in range(n)) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={END},atrim=0:{END}[s0]']
    for k, (fid, t, rad) in enumerate(FALAS):
        ms = int((t + AT) * 1000)
        F2.append(f'[{n + k}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90,{RADIO if rad else ""}deesser=i=0.5,volume={(vg or 0) + (10.4 if rad else 0):.2f}dB,adelay={ms}|{ms}[v{k}]')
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
os.makedirs('out', exist_ok=True); TMP = 'out/radio-mix-bruto.wav'
def roda(vg, mt):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(mixa(vg) + musf(mt)), '-map', '[o]', '-t', str(END), '-ar', '48000', TMP], check=True)
    med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1])
ALVO = -15.0   # o vídeo final mede ~1 dB abaixo da trilha (encerramento e codificação): trilha a -15 → filme a -16
# ganho por camadas (rev. 19/12, Bruno: "efeitos estourados"): a voz entra no próprio nível (~-19 LUFS) e o ganho final fica pequeno;
# antes a voz caía 15 dB e o filme subia ~18 dB no fim, empurrando golpe e chiado contra o limitador (som esmagado)
MT = -33.0; ga = 0
for _ in range(3):   # música a -33 LUFS no arquivo final: compensa o ganho final
    I = roda(0, MT); ga = ALVO - I; MT = -33 - ga - .5
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,lowpass=f=15000,alimiter=limit=0.8:attack=5:release=80:level=0', '-ar', '48000', P['audio']], check=True)
os.remove(TMP); print(f'ok: {P["audio"]} ({END:.1f} s; ganho final {ga:+.1f} dB)')

# boca dos personagens (cinema/rosto.js): volume de cada fala a 30 quadros/s, 0..1 relativo ao topo da própria fala (topo-12 dB → 0, topo-2 dB → 1)
import array, math
BOCA = {}
for x in P['falas']:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'out/radio-voz/{x["id"]}.wav', '-ac', '1', '-ar', '24000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    a = array.array('h', raw); h = 800; env = [20 * math.log10(math.sqrt(sum(v * v for v in a[i:i + h]) / max(1, len(a[i:i + h]))) / 32768 + 1e-9) for i in range(0, len(a), h)]
    topo = sorted(env)[int(len(env) * .9)]
    BOCA[x['id']] = [round(min(1, max(0, (d - topo + 12) / 10)), 2) for d in env]
json.dump(BOCA, open('out/radio-voz/boca.json', 'w')); print('ok: out/radio-voz/boca.json')
