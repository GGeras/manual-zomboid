# Curta "Ferro-velho": voz PROVISÓRIA das falas (Piper, sem custo) com o tom do personagem (rev. 10, Bruno: "pense numa voz/tom para dar identidade").
# Tom: mecânico velho do interior, grave e rouco, cansado; fala baixo, sem pressa, as reticências viram respiro.
# Cadeia: Piper pt-br-edresson (mais lento) -> rubberband 2,6 semitons abaixo (mesmo tempo) -> peito (+4 dB em 160 Hz), menos brilho
# (-3 dB em 2,8 kHz, corte em 6,5 kHz), compressão e um leve saturado (rouco). A definitiva é ElevenLabs (canal/vozes.json).
# O Piper encurta a fala com reticências (engole palavras): para ele "..." vira ponto (pausa); a legenda segue com as reticências.
# Voz DEFINITIVA (rev. 13): ElevenLabs "Guilherme Santos - Assertive" (canal/vozes.json, id ferro-mecanico) em audio/ferro/<id>.mp3.
# Se o mp3 existe, ele vence o Piper: só corta o silêncio do começo, passa a mono 44,1 kHz e mantém o mesmo atraso de 120 ms.
# Uso (na pasta projeto/):  python epferro.voz.py   -> out/ferro-voz/<id>.wav (lê as falas de epferro.plano.json)
import json, os, re, subprocess, sys
P = json.load(open('epferro.plano.json', encoding='utf-8'))
V = 'tools/voices/pt-br-edresson-low.onnx'
LENTO = {'a4': 1.22, 'a5': 1.25, 'a6': .98}   # antes da luta (firme, devagar), depois (sem fôlego) e o susto do alarme (rev. 11: mais rápido)
os.makedirs('out/ferro-voz', exist_ok=True)
CADEIA = ('aresample=44100,rubberband=pitch=0.86:pitchq=quality,highpass=f=70,equalizer=f=160:t=q:w=1:g=4,equalizer=f=2800:t=q:w=1.2:g=-3,'
          'lowpass=f=6500,acompressor=threshold=-22dB:ratio=3:attack=5:release=140:makeup=2,asoftclip=type=atan:threshold=0.6,adelay=120|120')
ELEVEN = 'aresample=44100,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,highpass=f=70,adelay=120|120'
for f in P['falas']:
    mp3 = f'audio/ferro/{f["id"]}.mp3'
    if os.path.exists(mp3):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-af', ELEVEN, '-ac', '1', f'out/ferro-voz/{f["id"]}.wav'], check=True)
        d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'out/ferro-voz/{f["id"]}.wav'], capture_output=True, text=True).stdout.strip()
        print(f['id'], f['t'], d, 'eleven', f['texto']); continue
    bruto = f'out/ferro-voz/{f["id"]}.piper.wav'
    subprocess.run([sys.executable, '-m', 'piper', '-m', V, '--length-scale', str(LENTO.get(f['id'], 1.12)), '--noise-scale', '0.6', '--noise-w', '0.6', '-f', bruto],
                   input=re.sub(r'\.\.\.\s*', '. ', f['texto']).encode(), check=True, capture_output=True)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', bruto, '-af', CADEIA, '-ac', '1', f'out/ferro-voz/{f["id"]}.wav'], check=True)
    os.remove(bruto)
    d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'out/ferro-voz/{f["id"]}.wav'], capture_output=True, text=True).stdout.strip()
    print(f['id'], f['t'], d, f['texto'])
