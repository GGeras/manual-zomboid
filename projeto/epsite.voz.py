# Especial "Tem um lugar pra isso" (site): voz PROVISÓRIA das falas (Piper, sem custo). A definitiva é ElevenLabs Jhony Tygas
# (canal/vozes.json, id narrador; Jose 15/12), em audio/site/<id>.mp3: se o mp3 existe, ele vence o Piper.
# Tom: o sobrevivente do canal falando com quem assiste, solto e rápido (humor). Campo "tts" da fala = como pronunciar (legenda usa "texto").
# Uso (na pasta projeto/):  python epsite.voz.py   -> out/site-voz/<id>.wav (lê as falas de epsite.plano.json)
import json, os, re, subprocess, sys
P = json.load(open('epsite.plano.json', encoding='utf-8'))
V = 'tools/voices/pt-br-edresson-low.onnx'
os.makedirs('out/site-voz', exist_ok=True)
CADEIA = ('aresample=44100,highpass=f=80,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=1.5,'
          'acompressor=threshold=-22dB:ratio=3:attack=5:release=120:makeup=2,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02,adelay=120|120')
ELEVEN = 'aresample=44100,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,highpass=f=70,adelay=120|120'
dur = lambda p: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
for f in P['falas']:
    out, mp3 = f'out/site-voz/{f["id"]}.wav', f'audio/site/{f["id"]}.mp3'
    if f.get('audio'):   # áudio pronto (ex.: f09b, Chapolin enviado pelo Jose 16/12): entra inteiro, sem cortar silêncio (tempos do arquivo valem)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f['audio'], '-map_metadata', '-1', '-af', 'aresample=44100', '-ac', '1', out], check=True)
    elif os.path.exists(mp3):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-af', ELEVEN, '-ac', '1', out], check=True)
    else:
        bruto = out.replace('.wav', '.piper.wav')
        subprocess.run([sys.executable, '-m', 'piper', '-m', V, '--length-scale', str(f.get('lento', .84)), '--noise-scale', '0.62', '--noise-w', '0.7', '-f', bruto],
                       input=re.sub(r'\.\.\.\s*', '. ', f.get('tts', f['texto'])).encode(), check=True, capture_output=True)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', bruto, '-af', CADEIA + ',areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-ac', '1', out], check=True)
        os.remove(bruto)
    print(f['id'], f['t'], round(dur(out), 2), f['texto'])
