#!/usr/bin/env python3
"""Voz provisória do vídeo LONGO, um capítulo por vez (o texto inteiro de uma vez não cabe: são ~7 min). Uso: python longo-voz.py
Lê audio/ns900.json (falas) e longo-comida.caps.json (capítulo de cada fala); gera com o mesmo Qwen/Tygas dos Shorts (pipeline/tts_qwen.py),
capítulo pronto é reaproveitado (out/longo/voz/<cap>/). Escreve audio/n900.mp3, longo-comida.tempos.json e o END do longo-comida.cfg.js."""
import json, os, re, subprocess, sys, wave, hashlib
os.chdir(os.path.dirname(os.path.abspath(__file__)))
QPY = os.environ.get('PZ_QWEN_PY') or os.path.abspath('../.venv-qwen/Scripts/python.exe')
if not os.path.exists(QPY):
    com = subprocess.run(['git', 'rev-parse', '--git-common-dir'], capture_output=True, text=True).stdout.strip()
    QPY = os.path.abspath(os.path.join(com, '..', '.venv-qwen', 'Scripts', 'python.exe'))
falas = json.load(open('audio/ns900.json', encoding='utf-8')); caps = json.load(open('longo-comida.caps.json'))
trocas = json.load(open('pipeline/pronuncia.json', encoding='utf-8'))['trocas']
def falar(s):
    for a, b in trocas: s = re.sub(a, b, s)
    return s
MASTER = 'highpass=f=70,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-1.5'
partes = []
for c in sorted(set(caps)):
    ditas = [falar(f) for f, k in zip(falas, caps) if k == c]
    d = f'out/longo/voz/{c}'; os.makedirs(d, exist_ok=True)
    chave = hashlib.sha1(json.dumps(ditas, ensure_ascii=False).encode()).hexdigest()
    feito = os.path.exists(f'{d}/ok') and open(f'{d}/ok').read() == chave
    if not feito:
        json.dump(ditas, open(f'{d}/falas.json', 'w', encoding='utf-8'), ensure_ascii=False)
        print(f'capítulo {c}: {len(ditas)} falas...', flush=True)
        subprocess.run([QPY, 'pipeline/tts_qwen.py', f'{d}/falas.json', d], check=True)
        open(f'{d}/ok', 'w').write(chave)
    partes += [f'{d}/{i:02d}.wav' for i in range(len(ditas))]
    print(f'capítulo {c} pronto', flush=True)

sr = wave.open(partes[0]).getframerate(); T, t, SIL, linhas = [], 0.0, {}, []
for i, w in enumerate(partes):
    dur = wave.open(w).getnframes() / wave.open(w).getframerate()
    g = 1.8 if i + 1 < len(caps) and caps[i + 1] != caps[i] else 2.0 if i + 1 == len(caps) else .45   # respiro na troca de capítulo (mapa)
    T.append(round(t, 2)); t += dur + g
    if g not in SIL:
        SIL[g] = os.path.abspath(f'out/longo/voz/sil{len(SIL)}.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'anullsrc=r={sr}:cl=mono', '-t', str(g), SIL[g]], check=True)
    linhas += [f"file '{os.path.abspath(w)}'", f"file '{SIL[g]}'"]
open('out/longo/voz/l.txt', 'w').write('\n'.join(linhas).replace('\\', '/') + '\n')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'out/longo/voz/l.txt', '-af', MASTER, '-ar', '44100', '-b:a', '160k', 'audio/n900.mp3'], check=True)
END = round(t, 2)
json.dump({'T': T, 'END': END}, open('longo-comida.tempos.json', 'w'))
cfg = open('longo-comida.cfg.js', encoding='utf-8').read()
open('longo-comida.cfg.js', 'w', encoding='utf-8').write(re.sub(r'END: [\d.]+', f'END: {round(END + 1.5, 2)}', cfg))
print('T/END gravados; duração', END)
subprocess.run([sys.executable, 'longo-palavras.py'], check=True)   # tempo de cada palavra: a modal entra na fala
