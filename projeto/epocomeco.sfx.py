# Trilha do curta "O começo" (v8, 22/12: a TV no 1º segundo; só sons do jogo, sem chuvisco nem tons sintetizados): vozes (out/ocomeco-voz/*.wav, Piper provisório) + sons do jogo no tempo da ação. Uso: python epocomeco.sfx.py -> out/ocomeco-sfx.wav
#   casa: geladeira + grilos o tempo todo (abaixam sob as falas; abafam no pensamento e no choque, como som "de dentro da cabeça")
#   Bruno: respiração de sono (0–1,6), sofá e suspiro ao sentar (6,6) · Geras: passos (ida e saída), mordida (31,6), respiração ofegante vindo para a sala
#   TV: a voz sai pelo alto-falante da TV (faixa estreita + eco da sala); apaga e volta com o clique do jogo (a casa fica em silêncio 2 s)
#   ALERTA: trovão distante + o bipe do jogo (multipleBeep)
#   fim: sirene ao longe e cachorro; coração (69,0→); drone (insanityambient do jogo) cresce de -34 a -14 dB até o fim
#   estados (plano.json "estados"): os mesmos do filtro da imagem (epocomeco.js)
import subprocess, os, re, json, wave
P = json.load(open('epocomeco.plano.json', encoding='utf-8')); S = 'assets/sfx/'
FIM = P['fim']; END = FIM + 1.4
def V(c):   # tempo da cena (epocomeco.js) -> tempo do vídeo (plano.json "tempo")
    T = P['tempo']; i = 1
    while i < len(T) - 1 and c > T[i][1]: i += 1
    return T[i - 1][0] + (T[i][0] - T[i - 1][0]) * (c - T[i - 1][1]) / (T[i][1] - T[i - 1][1])
T_OFF = (V(57.3), V(59.3)); T_AVISO = T_OFF[1]; T_DESL = V(73.9)   # T_DESL: a TV desliga de vez
# (arquivo, início s, dB, duração, repetir, filtro extra)
SONS = [('Ambiente e Clima/insanityambient.wav', 0, 0, END, True, ''),                       # drone: volume pela expressão abaixo
        ('Personagem/JL_MalePlayer_SleepingNoises_01.ogg', 0, -24, 1.8, False, ''),
        ('Casa e Construcao/scrapingWood.wav', V(6.8), -31, .7, False, 'lowpass=f=650,'),         # o sofá range quando ele senta
        ('Personagem/BH_MalePlayer_SubtleBoredSigh_01.ogg', V(6.7), -19, None, False, ''),
        ('Itens e Comida/PZ_Eating.wav', V(31.5), -17, 1.6, False, ''),
        ('Itens e Comida/PZ_Eating.wav', V(34.3), -4, 1.6, False, 'asetrate=48000,aresample=48000,'),   # Geras mastiga na cozinha (sem buraco de ambiente até a fala dele, regra 3D 15/12)
        ('Itens e Comida/PZ_Eating.wav', V(36.3), -4, 1.6, False, 'asetrate=46560,aresample=48000,'),   # Geras mastiga na cozinha (sem buraco de ambiente até a fala dele, regra 3D 15/12)
        ('Itens e Comida/PZ_Eating.wav', V(38.3), -4, 1.6, False, 'asetrate=49440,aresample=48000,'),   # Geras mastiga na cozinha (sem buraco de ambiente até a fala dele, regra 3D 15/12)
        ('Casa e Construcao/lightswitch.wav', T_OFF[0], -13, None, False, ''),
        ('Casa e Construcao/lightswitch.wav', T_DESL, -13, None, False, ''),   # o fim: TV desligada
        ('Casa e Construcao/PZ_Switch.wav', T_OFF[0], -6, None, False, ''),       # a TV apaga (só sons do jogo)
        ('Casa e Construcao/PZ_Switch.wav', T_AVISO, -6, None, False, ''),        # volta no AVISO
        ('Casa e Construcao/PZ_Switch.wav', T_DESL, -4, None, False, ''),
        ('Casa e Construcao/multipleBeep.ogg', T_AVISO + .02, -13, None, False, ''),   # o alerta: o bipe do jogo
        ('Jogo B42/world_ext_os_thunder_distant_01.ogg', T_AVISO - .05, -6, 4.0, False, 'lowpass=f=260,'),   # o estrondo do alerta
        ('Personagem/male_heavybreathpanic.wav', V(63.7), -31, 5.2, False, 'lowpass=f=2500,'),   # Geras ofegante vindo para a sala
        ('Veiculos/vehicle_siren_wall.wav', V(65.2), -34, 9.0, False, 'lowpass=f=900,aecho=0.8:0.6:180:0.35,'),   # sirene longe, lá fora
        ('Ambiente e Clima/dog1.wav', V(64.0), -33, 9.0, False, '')]
PASSOS = [27.8 + .5 * i for i in range(3)] + [63.5 + .48 * i for i in range(11)]   # Geras andando (ida à mesa; saída até o sofá)
CORACAO = [69.0 + .85 * i for i in range(int((END - V(69.5)) / .85))]
# som repetido varia (regra 3D, 15/12): cada passo e cada batida com tom e nível um pouco diferentes (±5%, sem sorteio: sempre o mesmo resultado)
TOM = lambda i, amp=.05: 1 + amp * ((i * 7919 % 11) / 5 - 1)
for i, t in enumerate(map(V, PASSOS)): SONS.append((f'Personagem/PZ_WoodFoot_0{1 + i % 4}.wav', t, (-24 if t < V(40) else -21) + (i % 3 - 1) * 1.2, None, False, f'asetrate={int(48000 * TOM(i))},aresample=48000,'))
for i, t in enumerate(map(V, CORACAO)): SONS.append(('Personagem/heart.wav', t, -17 + min(7, i), None, False, f'asetrate={int(48000 * TOM(i, .025))},aresample=48000,'))
import numpy as np, tempfile
SR = 48000; N = int(END * SR); TMPD = tempfile.mkdtemp(); tt = np.arange(N) / SR
def faixa(args, filtro, t=0.0):
    """uma faixa: decodifica, aplica o filtro e começa em t s (o atraso é feito aqui: loudnorm + adelay sai errado no ffmpeg 9) -> numpy estéreo 48 kHz, END s"""
    out = os.path.join(TMPD, 'f.wav')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *args, '-af', f'aresample={SR},aformat=channel_layouts=stereo,{filtro}aresample={SR}', '-t', str(END), '-ar', str(SR), '-ac', '2', out], check=True)
    w = wave.open(out); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, 2).astype(np.float64) / 32768; w.close()
    b = np.zeros((N, 2)); i = int(t * SR); k = max(0, min(len(a), N - i)); b[i:i + k] = a[:k]; return b
def janela(a, b, ent=.5, sai=.5):   # 0→1 em a, 1→0 em b (rampas suaves centradas)
    s = lambda x: (lambda c: c * c * (3 - 2 * c))(np.clip(x, 0, 1))
    return np.minimum(s((tt - a) / ent + .5), 1 - s((tt - b) / sai + .5))
db = lambda d: 10 ** (d / 20)
laco = lambda p: ['-stream_loop', '-1', '-t', str(END + 1), '-i', p]
mix = np.zeros((N, 2))
for f, t, d, dur, rep, fx in SONS:
    p = S + f; assert os.path.exists(p), p
    cut = f'atrim=0:{dur},afade=t=out:st={max(0, dur - .3):.2f}:d=0.3,' if dur else ''
    a = faixa(laco(p) if rep else ['-i', p], f'{cut}{fx}volume={d}dB,', t)
    if f.endswith('insanityambient.wav'):   # drone em dB: -34 → -14 dB; some com a TV apagada
        a *= (10 ** ((-34 + 22 * np.minimum(1, tt / FIM)) / 20) * np.where((tt >= T_OFF[0]) & (tt < T_OFF[1]), .06, 1))[:, None]
    mix += a

# ---------- vozes: duração (para baixar a casa sob elas) ----------
dur_voz = {}
for fl in P['falas']:
    w = wave.open(f"out/ocomeco-voz/{fl['id']}.wav"); dur_voz[fl['id']] = w.getnframes() / w.getframerate(); w.close()
fala = np.zeros(N)
for fl in P['falas']: fala = np.maximum(fala, janela(fl['t'] + .1, fl['t'] + dur_voz[fl['id']] - .2, .4, .6))
# estados: abafa = quanto a casa vai para "dentro da cabeça" (passa-baixa)
ABAFA = {'pensamento': .5, 'choque': .85, 'tensao': .35}   # o sono não abafa: a TV é o gancho
abafa = np.zeros(N)
for e in P.get('estados', []):
    if e['tipo'] in ABAFA: abafa = np.maximum(abafa, ABAFA[e['tipo']] * e.get('k', 1) * janela(V(e['t'][0]), V(e['t'][1]), .8, .8))

# ---------- casa: geladeira + grilos, normal e abafada; abaixam 5 dB sob as falas; silêncio com a TV apagada ----------
GEL, GRI = S + 'Casa e Construcao/fridgehum.ogg', S + 'Ambiente e Clima/ambientOutsideCricketsNight.ogg'
casa = faixa(laco(GEL), 'volume=0dB,') + faixa(laco(GRI), 'volume=-25dB,')
casa_lp = faixa(laco(GEL), 'lowpass=f=320,volume=2dB,') + faixa(laco(GRI), 'lowpass=f=420,volume=-25dB,')
silencio = 1 - .6 * janela(T_OFF[0] + .1, T_OFF[1], .15, .1)
mix += (casa * (1 - abafa)[:, None] + casa_lp * abafa[:, None]) * ((1 - fala * (1 - db(-5))) * silencio)[:, None]

# ---------- falas: TV pelo alto-falante da TV; Geras de longe (cozinha); no pensamento a voz da TV recua ----------
TV = 'highpass=f=220,lowpass=f=4300,acompressor=threshold=0.1:ratio=4:attack=5:release=80,aecho=0.8:0.55:32|61:0.28|0.16,volume=4dB,'
for fl in P['falas']:
    extra = TV if fl['voz'] == 'tv' else 'aecho=0.8:0.7:90:0.4,' if fl['id'] == 'g1' else ''
    v = faixa(['-i', f"out/ocomeco-voz/{fl['id']}.wav"], f'loudnorm=I=-16:TP=-2,{extra}', fl['t'])
    if fl['voz'] == 'tv':   # ainda dá para entender, mas fica atrás do que ele pensa
        vl = faixa(['-i', f"out/ocomeco-voz/{fl['id']}.wav"], f'loudnorm=I=-16:TP=-2,{extra}lowpass=f=1400,volume=-3dB,', fl['t'])
        k = (abafa * .7)[:, None]; v = v * (1 - k) + vl * k
    mix += v
mix *= np.minimum(1, tt / .15)[:, None] * np.clip((END - tt) / 2.0, 0, 1)[:, None]
os.makedirs('out', exist_ok=True); TMP = 'out/ocomeco-mix-bruto.wav'
w = wave.open(TMP, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
med = subprocess.run(['ffmpeg', '-hide_banner', '-i', TMP, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', med)[-1]); ga = -16 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.72:attack=2:release=50:level=disabled', '-ar', '48000', 'out/ocomeco-sfx.wav'], check=True)
os.remove(TMP); print(f'ok: out/ocomeco-sfx.wav ({END:.1f} s; {I:.1f} LUFS -> {ga:+.1f} dB)')
