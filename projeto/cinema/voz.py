# Voz das falas de um plano de cinema (skill cinema-3d). PROVISÓRIA: Piper, sem custo. Definitiva: ElevenLabs Jhony Tygas (canal/vozes.json),
# em audio/<saida>/<id>.mp3 — se o mp3 existe, ele vence o Piper. Campo "tts" da fala = como pronunciar (a legenda usa "texto"); "lento" = length-scale.
# Uso (na pasta projeto/):  python cinema/voz.py epX.plano.json   -> arquivo da voz do plano (vozes.<voz>.arquivo, ex.: out/x-voz/<id>.wav)
# Igual ao epsite.voz.py, mas lê o plano pelo argumento (um script só para todo curta). vozes.<v>.tom = tom do Piper (ex.: .88 mais grave).
import json, os, re, subprocess, sys
P = json.load(open(sys.argv[1], encoding='utf-8'))
V = 'tools/voices/pt-br-edresson-low.onnx'
CADEIA = ('aresample=44100,highpass=f=80,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3200:t=q:w=1.2:g=1.5,'
          'acompressor=threshold=-22dB:ratio=3:attack=5:release=120:makeup=2,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02,adelay=120|120')
ELEVEN = 'aresample=44100,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,highpass=f=70,adelay=120|120'
QPY = os.path.abspath('../.venv-qwen/Scripts/python.exe')
if not os.path.exists(QPY): QPY = os.path.abspath('../../../../.venv-qwen/Scripts/python.exe')   # worktree: venv na raiz do repo principal
QW = {v: c for v, c in P['vozes'].items() if c.get('qwen')} if os.path.exists(QPY) else {}
if any(c.get('qwen') for c in P['vozes'].values()) and not QW: print('AVISO: sem o .venv-qwen; vozes no Piper', file=sys.stderr)
QPED = []   # vozes "qwen" (Bruno 19/12, PR #364): o Qwen gera todas de uma vez (cinema/voz_qwen.py), depois a mesma CADEIA
dur = lambda p: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
for f in P['falas']:
    out = P['vozes'][f['voz']]['arquivo'].format(id=f['id']); mp3 = f'audio/{P.get("saida", P["id"])}/{f["id"]}.mp3'
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if f.get('audio'):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f['audio'], '-map_metadata', '-1', '-af', 'aresample=44100', '-ac', '1', out], check=True)
    elif os.path.exists(mp3):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-af', ELEVEN, '-ac', '1', out], check=True)
    elif f['voz'] in QW:
        QPED.append([f['voz'], re.sub(r'\.\.\.\s*', '... ', f.get('tts', f['texto'])), out.replace('.wav', '.qwen.wav')]); continue
    else:
        bruto = out.replace('.wav', '.piper.wav')
        subprocess.run([sys.executable, '-m', 'piper', '-m', V, '--length-scale', str(f.get('lento', .84)), '--noise-scale', '0.62', '--noise-w', '0.7', '-f', bruto],
                       input=re.sub(r'\.\.\.\s*', '. ', f.get('tts', f['texto'])).encode('utf-8'), check=True, capture_output=True,
                       env={**os.environ, 'PYTHONUTF8': '1'})   # sem isso, no Windows o Piper lê os acentos em cp1252 e a fala sai arrastada
        tom = P['vozes'][f['voz']].get('tom', 1)   # rascunho com vários personagens e um Piper só: tom diferente por voz (1 = original)
        TOM = f'asetrate=16000*{tom},aresample=16000,atempo={1 / tom:.4f},' if tom != 1 else ''
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', bruto, '-af', TOM + CADEIA + ',areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', '-ac', '1', out], check=True)
        os.remove(bruto)
    print(f['id'], f['t'], round(dur(out), 2), f['texto'])
if QPED:
    json.dump({'vozes': {v: {'qwen': c['qwen'], 'semente': c.get('semente', 7), 'ref': c.get('ref', 'Alguém na escuta? Aqui é gente de verdade, ainda vivo, câmbio.')} for v, c in QW.items()}, 'falas': QPED},
              open('out/voz-qwen-pedido.json', 'w', encoding='utf-8'), ensure_ascii=False)
    subprocess.run([QPY, 'cinema/voz_qwen.py', 'out/voz-qwen-pedido.json'], check=True)
    for v, _, bruto in QPED:
        out = bruto.replace('.qwen.wav', '.wav'); ga = P['vozes'][v].get('ganho', 0)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', bruto, '-af', CADEIA + f',silenceremove=stop_periods=-1:stop_duration=0.5:stop_threshold=-40dB:stop_silence=0.42,volume={ga}dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse', '-ac', '1', out], check=True)
        os.remove(bruto); print(os.path.basename(out), round(dur(out), 2))
